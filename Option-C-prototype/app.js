// Option C — AI tự cập nhật mục có bằng chứng rõ, chuyển mục mơ hồ cho người dùng, mọi thay đổi có lịch sử và hoàn tác.
// Phản hồi của trợ lý là canned output viết sẵn từ data.js, không gọi model thật.

const ICON = {
  check: '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  doc: '<svg viewBox="0 0 24 24"><path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/></svg>',
  chat: '<svg viewBox="0 0 24 24"><path d="M4 5h16v11H9l-5 4z"/></svg>',
  undo: '<svg viewBox="0 0 24 24"><path d="M9 14L4 9l5-5"/><path d="M4 9h10a6 6 0 010 12h-3"/></svg>',
  spark: '<svg viewBox="0 0 24 24"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z"/></svg>',
  x: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>',
};

const EMPTY = { owner: "—", due: "—", status: "Chưa cập nhật", cls: "none", by: null, ev: null };

function initialState() {
  const rows = {};
  TASKS.forEach(t => (rows[t.id] = { ...EMPTY }));

  // Kết quả trợ lý đã tự điền trước khi người dùng mở bảng.
  // t4 cố ý sai: trợ lý hiểu "cuối tuần" trong biên bản là Chủ Nhật và bỏ qua tin Zalo "thứ 7" của Khoa.
  const aiWrites = [
    { id: "L1", when: "T2 20:45", task: "t1",
      row: { owner: "Mai", due: "Tối T4 02/12", status: "Đã nhận", cls: "ok",
             ev: { src: "minutes", ref: "m1", label: "Biên bản · mục 1", quote: "Mai làm, gửi trước tối thứ Tư 02/12." } } },
    { id: "L2", when: "T2 20:45", task: "t3",
      row: { owner: "Hà (bạn)", due: "T6 04/12", status: "Đã nhận", cls: "ok",
             ev: { src: "minutes", ref: "m3", label: "Biên bản · mục 3", quote: "Hà làm, xong thứ Sáu 04/12." } } },
    { id: "L3", when: "T2 20:45", task: "t4",
      row: { owner: "Khoa", due: "CN 06/12", status: "Đã nhận", cls: "ok",
             ev: { src: "minutes", ref: "m4", label: "Biên bản · mục 4", quote: "Khoa nhận, \"cuối tuần xong\"." } } },
    { id: "L4", when: "T3 08:41", task: "t2",
      row: { owner: "Nam", due: "—", status: "Hạn chưa rõ", cls: "warn",
             ev: { src: "chat", ref: "c7", label: "Zalo · Nam, T3 08:40", quote: "để mình làm cho, chắc mai xong" } } },
  ];
  const log = aiWrites.map(w => {
    rows[w.task] = { ...w.row, by: "ai" };
    return { id: w.id, by: "ai", when: w.when, task: w.task, text: describe(w.task, w.row), before: { ...EMPTY }, undone: false };
  });
  rows.t5 = { ...EMPTY, status: "Chờ bạn", cls: "warn" };

  const queue = [
    { id: "q1", task: "t2", title: "Sơ đồ Use Case · hạn khi nào?", resolved: false, draft: null,
      ref: { src: "chat", id: "c7", who: "Nam, T3 08:40", quote: "để mình làm cho, chắc mai xong" },
      ask: "Nam ơi, sơ đồ Use Case khi nào bạn gửi được nhỉ? Mình cần để viết tiếp đặc tả.", askTo: "Nam",
      options: [
        { label: "Hạn T4 02/12", set: { due: "T4 02/12" } },
        { label: "Hạn chưa rõ", set: { due: "Chưa rõ" } },
      ] },
    { id: "q2", task: "t5", title: "Sơ đồ lớp · ai nhận?", resolved: false, draft: null,
      ref: { src: "chat", id: "c16", who: "Mai, T3 16:30", quote: "sơ đồ lớp để mình xem đã" },
      ask: "Mọi người ơi, sơ đồ lớp mình chốt ai làm nhé? Mai ơi bạn nhận luôn được không?", askTo: "nhóm",
      options: [
        { label: "Giao cho Mai", set: { owner: "Mai", due: "Chưa rõ" } },
        { label: "Chưa ai nhận", set: { owner: "—", due: "—" } },
      ] },
  ];
  return { rows, log, queue, editing: null };
}

function taskName(id) { return TASKS.find(t => t.id === id).name; }
function describe(task, r) {
  const due = r.due && r.due !== "—" ? ` · ${r.due}` : "";
  return `${taskName(task)} → ${r.owner}${due}`;
}
function nowLabel() { return "T4 " + new Date().toTimeString().slice(0, 5); }
function statusFrom(owner, due) {
  if (owner === "—") return { status: "Chưa ai nhận", cls: "warn" };
  if (!due || due === "—" || due === "Chưa rõ") return { status: "Hạn chưa rõ", cls: "warn" };
  return { status: "Đã nhận", cls: "ok" };
}

let state = initialState();
let undoStack = [];
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;" }[c]));

function avatar(name) {
  if (!name || name === "—") return `<span class="avatar empty">?</span>`;
  return `<span class="avatar" style="background:${AVATAR_COLORS[name] || "#a1a1aa"}">${esc(name[0])}</span>`;
}
function person(name) {
  return `<span class="person">${avatar(name)}${name === "—" ? `<span class="empty-text">Chưa có</span>` : esc(name)}</span>`;
}
function pill(r) { return `<span class="pill ${r.cls}">${esc(r.status)}</span>`; }

// Mỗi thao tác của người dùng lưu lại trạng thái trước đó để hoàn tác.
function act(message, fn) {
  undoStack.push(JSON.stringify(state));
  fn();
  render();
  toast(message);
}

let toastTimer;
function toast(message) {
  $("toast").innerHTML = `<span>${esc(message)}</span><button class="btn" data-undo-last="1">Hoàn tác</button>`;
  $("toast").classList.add("on");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $("toast").classList.remove("on"), 5000);
}

function undoLast() {
  if (!undoStack.length) return;
  state = JSON.parse(undoStack.pop());
  state.editing = null;
  $("toast").classList.remove("on");
  render();
}

// ---------- Nguồn: biên bản và nhóm Zalo ----------
const tabOf = { src1: "minutes", src2: "minutes" };

function renderSources(boxId) {
  document.querySelectorAll(`.tabs[data-target="${boxId}"] button`).forEach(b => b.classList.toggle("on", b.dataset.tab === tabOf[boxId]));
  const box = $(boxId);
  if (tabOf[boxId] === "minutes") {
    box.innerHTML = `<div class="doc"><h3>${esc(MINUTES.title)}</h3><div class="meta">${esc(MINUTES.meta)}</div><p>${esc(MINUTES.attendees)}</p>
      <ol>${MINUTES.items.map(i => `<li id="${boxId}-${i.id}">${esc(i.text)}</li>`).join("")}</ol><p class="muted">${esc(MINUTES.footer)}</p></div>`;
  } else {
    box.innerHTML = `<div class="chat">${CHAT.days.map(d => `<div class="day">${esc(d.day)}</div>` +
      d.messages.map(m => `<div class="msg" id="${boxId}-${m.id}">${avatar(m.from)}
        <div><span class="who">${esc(m.from)}</span><span class="time">${m.time}</span><div>${esc(m.text)}</div></div></div>`).join("")).join("")}</div>`;
  }
}

function openDrawer(src, ref) {
  tabOf.src2 = src;
  renderSources("src2");
  $("drawer").classList.add("on");
  $("overlay").classList.add("on");
  const el = ref && $(`src2-${ref}`);
  if (el) {
    setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "center" }), 150);
    el.classList.add("flash");
  }
}
function closeDrawer() {
  $("drawer").classList.remove("on");
  $("overlay").classList.remove("on");
}

// ---------- Màn hình 2 ----------
function renderAssistant() {
  const aiCount = state.log.filter(l => l.by === "ai" && !l.undone).length;
  $("assistant").innerHTML = `${ICON.spark}<span>Trợ lý đã điền <b>${aiCount} việc</b> từ biên bản và Zalo</span>
    <span class="note">Chỉ điền khi rõ ràng · không tự nhắn ai · có thể sai</span>`;
}

function renderRow(t) {
  const r = state.rows[t.id];
  if (state.editing === t.id) {
    return `<div class="lrow editing"><span class="tname">${esc(t.name)}</span>
      <select id="e-owner">${["—", ...MEMBERS].map(m => `<option value="${esc(m)}" ${m === r.owner ? "selected" : ""}>${m === "—" ? "Chưa ai nhận" : esc(m)}</option>`).join("")}</select>
      <input id="e-due" value="${esc(r.due === "—" || r.due === "Chưa rõ" ? "" : r.due)}" placeholder="Chưa rõ">
      <span></span><span></span>
      <span class="actions"><button class="btn" data-cancel="1">Huỷ</button><button class="btn" data-save="${t.id}"><b>Lưu</b></button></span></div>`;
  }
  const src = r.by === "ai" && r.ev
    ? `<button class="srcchip ai" data-goto="${r.ev.src}|${r.ev.ref}" title="&quot;${esc(r.ev.quote)}&quot;">${ICON.spark}${esc(r.ev.label)}</button>`
    : r.by === "me" ? `<span class="srcchip me">Bạn</span>` : `<span class="empty-text">—</span>`;
  const aiEntry = r.by === "ai" && state.log.find(l => l.by === "ai" && l.task === t.id && !l.undone);
  return `<div class="lrow"><span class="tname">${esc(t.name)}</span>${person(r.owner)}
    <span>${r.due === "—" ? `<span class="empty-text">—</span>` : esc(r.due)}</span>${pill(r)}<span>${src}</span>
    <span class="actions"><button class="btn" data-edit="${t.id}">Sửa</button>
      ${aiEntry ? `<button class="btn" data-undoai="${aiEntry.id}" title="Bỏ phần trợ lý điền">${ICON.undo}</button>` : ""}</span></div>`;
}

function renderQueue() {
  const open = state.queue.filter(q => !q.resolved);
  $("qcount").textContent = open.length || "";
  $("queue").innerHTML = open.map(q => `
    <div class="qitem"><div class="qtitle">${esc(q.title)}</div>
      <button class="qquote" data-goto="${q.ref.src}|${q.ref.id}">${ICON.chat}<span>${esc(q.ref.who)}: <i>"${esc(q.ref.quote)}"</i></span></button>
      ${q.draft !== null
        ? `<div class="draft"><textarea id="d-${q.id}">${esc(q.draft)}</textarea>
            <div class="row"><button class="btn ghost sm" data-cancel-draft="${q.id}">Huỷ</button><button class="btn primary sm" data-send="${q.id}">Gửi vào Zalo</button></div></div>`
        : `<div class="choices">${q.options.map((o, i) => `<button class="btn" data-opt="${q.id}|${i}">${esc(o.label)}</button>`).join("")}
            <button class="btn ask" data-draft="${q.id}">Nhắn hỏi ${esc(q.askTo)}</button></div>`}
    </div>`).join("") || `<div class="qdone">${ICON.check}Đã xử lý hết</div>`;
}

function renderLog() {
  $("logCount").textContent = `(${state.log.length})`;
  $("log").innerHTML = state.log.slice().reverse().map(l =>
    `<li class="${l.undone ? "undone" : ""}"><span class="who">${l.by === "ai" ? "Trợ lý" : "Bạn"}</span><span class="text">${esc(l.text)}</span><span class="when">${esc(l.when)}</span></li>`).join("");
}

// ---------- Màn hình 3 ----------
function renderResult() {
  const pending = state.queue.filter(q => !q.resolved).length;
  $("leftWarn").innerHTML = pending ? `<div class="warnbox">Còn ${pending} việc chưa quyết định</div>` : "";
  const uc = state.rows.t2;
  $("answer").innerHTML = `<span class="label">Sơ đồ Use Case</span>${person(uc.owner)}<span>Hạn: <b>${esc(uc.due)}</b></span>${pill(uc)}`;
  $("final").innerHTML = `<div class="lrow lhead"><span>Việc</span><span>Người nhận</span><span>Hạn</span><span>Trạng thái</span><span>Điền bởi</span></div>` +
    TASKS.map(t => {
      const r = state.rows[t.id];
      return `<div class="lrow"><span class="tname">${esc(t.name)}</span>${person(r.owner)}<span>${esc(r.due)}</span>${pill(r)}
        <span class="byline">${r.by === "ai" ? "Trợ lý" : r.by === "me" ? "Bạn" : "—"}</span></div>`;
    }).join("");
}

function render() {
  renderSources("src1");
  renderAssistant();
  $("rows").innerHTML = TASKS.map(renderRow).join("");
  renderQueue();
  renderLog();
  renderResult();
  $("undoLast").disabled = undoStack.length === 0;
}

function go(id) {
  closeDrawer();
  document.querySelectorAll(".screen").forEach(s => s.classList.toggle("active", s.id === id));
  window.scrollTo(0, 0);
  render();
}

// ---------- Xử lý thao tác ----------
document.addEventListener("click", e => {
  const b = e.target.closest("button");
  if (!b) return;
  const d = b.dataset;
  const tabs = b.closest(".tabs");
  if (tabs && d.tab) { tabOf[tabs.dataset.target] = d.tab; renderSources(tabs.dataset.target); return; }
  if (d.go) return go(d.go);
  if (d.drawer) return openDrawer(d.drawer);
  if (d.goto) { const [src, ref] = d.goto.split("|"); return openDrawer(src, ref); }
  if (d.undoLast) return undoLast();
  if (d.edit) { state.editing = d.edit; render(); return; }
  if (d.cancel) { state.editing = null; render(); return; }

  if (d.save) return act("Đã lưu", () => {
    const owner = $("e-owner").value, due = $("e-due").value.trim() || "Chưa rõ";
    const r = state.rows[d.save];
    Object.assign(r, { owner, due, ...statusFrom(owner, due), by: "me" });
    state.log.push({ by: "me", when: nowLabel(), task: d.save, text: "Sửa " + describe(d.save, r) });
    state.queue.forEach(q => { if (q.task === d.save) q.resolved = true; });
    state.editing = null;
  });

  if (d.undoai) return act("Đã bỏ phần trợ lý điền", () => {
    const l = state.log.find(x => x.id === d.undoai);
    l.undone = true;
    const waiting = state.queue.some(q => q.task === l.task && !q.resolved);
    state.rows[l.task] = { ...l.before, ...(waiting ? { status: "Chờ bạn", cls: "warn" } : {}) };
    state.log.push({ by: "me", when: nowLabel(), task: l.task, text: "Bỏ phần trợ lý điền: " + taskName(l.task) });
  });

  if (d.opt) {
    const [qid, i] = d.opt.split("|");
    return act("Đã cập nhật", () => {
      const q = state.queue.find(x => x.id === qid);
      const r = state.rows[q.task];
      Object.assign(r, q.options[i].set, { by: "me" });
      Object.assign(r, statusFrom(r.owner, r.due));
      q.resolved = true;
      state.log.push({ by: "me", when: nowLabel(), task: q.task, text: `${taskName(q.task)}: ${q.options[i].label}` });
    });
  }

  if (d.draft) { const q = state.queue.find(x => x.id === d.draft); q.draft = q.ask; render(); return; }
  if (d.cancelDraft) { state.queue.find(x => x.id === d.cancelDraft).draft = null; render(); return; }

  if (d.send) {
    const text = $("d-" + d.send).value;
    return act("Đã gửi vào nhóm Zalo", () => {
      const q = state.queue.find(x => x.id === d.send);
      const r = state.rows[q.task];
      Object.assign(r, { status: `Đã hỏi ${q.askTo}`, cls: "warn", by: "me" });
      if (r.due === "—") r.due = "Chưa rõ";
      q.resolved = true;
      q.draft = null;
      state.log.push({ by: "me", when: nowLabel(), task: q.task, text: `Nhắn Zalo: "${text}"` });
    });
  }
});

$("undoLast").onclick = undoLast;
$("overlay").onclick = closeDrawer;
$("closeDrawer").onclick = closeDrawer;
document.addEventListener("keydown", e => { if (e.key === "Escape") closeDrawer(); });
$("reset").onclick = () => {
  if (!confirm("Đưa prototype về trạng thái ban đầu?")) return;
  state = initialState();
  undoStack = [];
  tabOf.src1 = tabOf.src2 = "minutes";
  go("s1");
};

document.querySelectorAll("[data-icon]").forEach(el => (el.innerHTML = ICON[el.dataset.icon]));
$("today").textContent = SCENARIO.today;
$("role").textContent = SCENARIO.role;
$("situation").textContent = SCENARIO.situation;
$("task").textContent = SCENARIO.task;
render();
