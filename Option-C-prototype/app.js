// Option C — AI tự cập nhật mục có bằng chứng rõ, chuyển mục mơ hồ cho người dùng, mọi thay đổi có lịch sử và hoàn tác.
// Phản hồi của trợ lý là canned output viết sẵn từ data.js, không gọi model thật.

const EMPTY = { owner: "—", due: "—", status: "Chưa cập nhật", cls: "none", by: null, ev: null };

function initialState() {
  const rows = {};
  TASKS.forEach(t => (rows[t.id] = { ...EMPTY }));

  // Kết quả trợ lý đã tự điền trước khi người dùng mở bảng.
  // t4 cố ý sai: trợ lý hiểu "cuối tuần" trong biên bản là Chủ Nhật và bỏ qua tin Zalo "thứ 7" của Khoa.
  const aiWrites = [
    { id: "L1", when: "T2 30/11 · 20:45", task: "t1",
      row: { owner: "Mai", due: "Tối thứ Tư 02/12", status: "Đã nhận", cls: "ok",
             ev: { src: "minutes", ref: "m1", label: "Biên bản · mục 1", quote: "Mai làm, gửi trước tối thứ Tư 02/12." } } },
    { id: "L2", when: "T2 30/11 · 20:45", task: "t3",
      row: { owner: "Hà (bạn)", due: "Thứ Sáu 04/12", status: "Đã nhận", cls: "ok",
             ev: { src: "minutes", ref: "m3", label: "Biên bản · mục 3", quote: "Hà làm, xong thứ Sáu 04/12." } } },
    { id: "L3", when: "T2 30/11 · 20:45", task: "t4",
      row: { owner: "Khoa", due: "Chủ Nhật 06/12", status: "Đã nhận", cls: "ok",
             ev: { src: "minutes", ref: "m4", label: "Biên bản · mục 4", quote: "Khoa nhận, \"cuối tuần xong\"." } } },
    { id: "L4", when: "T3 01/12 · 08:41", task: "t2",
      row: { owner: "Nam", due: "—", status: "Hạn chưa rõ", cls: "warn",
             ev: { src: "chat", ref: "c7", label: "Zalo · Nam, T3 08:40", quote: "để mình làm cho, chắc mai xong" } } },
  ];
  const log = aiWrites.map(w => {
    rows[w.task] = { ...w.row, by: "ai" };
    return { id: w.id, by: "ai", when: w.when, task: w.task, text: "Điền " + describe(w.task, w.row), before: { ...EMPTY }, undone: false };
  });
  rows.t5 = { ...EMPTY, status: "Chờ bạn quyết định", cls: "warn" };

  const queue = [
    { id: "q1", task: "t2", resolved: false, draft: null,
      title: "Sơ đồ Use Case: hạn giao là khi nào?",
      why: "Nam đã nhận việc, nhưng chỉ nói \"chắc mai xong\" chứ không hẹn ngày cụ thể.",
      ref: { src: "chat", id: "c7", label: "Nam · T3 08:40", quote: "để mình làm cho, chắc mai xong" },
      ask: "Nam ơi, sơ đồ Use Case khi nào bạn gửi được nhỉ? Mình cần để viết tiếp đặc tả.", askTo: "Nam",
      options: [
        { label: "Ghi hạn là thứ Tư 02/12", set: { due: "Thứ Tư 02/12" } },
        { label: "Ghi là \"Hạn chưa rõ\"", set: { due: "Chưa rõ" } },
      ] },
    { id: "q2", task: "t5", resolved: false, draft: null,
      title: "Sơ đồ lớp: ai nhận?",
      why: "Trong họp chưa ai nhận. Sau đó Mai có nhắn một câu, nhưng chưa chắc là đã nhận việc.",
      ref: { src: "chat", id: "c16", label: "Mai · T3 16:30", quote: "sơ đồ lớp để mình xem đã" },
      ask: "Mọi người ơi, sơ đồ lớp mình chốt ai làm nhé? Mai ơi bạn nhận luôn được không?", askTo: "cả nhóm",
      options: [
        { label: "Giao cho Mai", set: { owner: "Mai", due: "Chưa rõ" } },
        { label: "Ghi là \"Chưa ai nhận\"", set: { owner: "—", due: "—" } },
      ] },
  ];
  return { rows, log, queue, editing: null };
}

function taskName(id) { return TASKS.find(t => t.id === id).name; }
function describe(task, r) {
  const due = r.due && r.due !== "—" ? `, hạn ${r.due}` : "";
  return `${taskName(task)} → ${r.owner}${due}`;
}
function nowLabel() { return "T4 02/12 · " + new Date().toTimeString().slice(0, 5); }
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
  return `<span class="avatar" style="background:${AVATAR_COLORS[name] || "#8a93a8"}">${esc(name[0])}</span>`;
}

// Mỗi thao tác của người dùng lưu lại trạng thái trước đó để hoàn tác.
function act(message, fn) {
  undoStack.push(JSON.stringify(state));
  fn();
  render();
  toast(message);
}

let toastTimer;
function toast(message) {
  $("toast").innerHTML = `<span>${esc(message)}</span><button data-undo-last="1">Hoàn tác</button>`;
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
    box.innerHTML = `<div class="doc"><h3>${esc(MINUTES.title)}</h3><p class="muted small">${esc(MINUTES.meta)}</p><p>${esc(MINUTES.attendees)}</p>
      <ol>${MINUTES.items.map(i => `<li id="${boxId}-${i.id}">${esc(i.text)}</li>`).join("")}</ol><p class="muted small">${esc(MINUTES.footer)}</p></div>`;
  } else {
    box.innerHTML = `<div class="chat">${CHAT.days.map(d => `<div class="day"><span>${esc(d.day)}</span></div>` +
      d.messages.map(m => `<div class="msg" id="${boxId}-${m.id}">${avatar(m.from)}
        <div class="bubble"><div><span class="who" style="color:${AVATAR_COLORS[m.from]}">${esc(m.from)}</span><span class="time">${m.time}</span></div>${esc(m.text)}</div></div>`).join("")).join("")}</div>`;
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
  const pending = state.queue.filter(q => !q.resolved).length;
  const aiCount = state.log.filter(l => l.by === "ai" && !l.undone).length;
  $("assistant").innerHTML = `<div class="bot">✨</div><div>
    <div class="main">Trợ lý đã điền sẵn ${aiCount} việc từ biên bản họp và nhóm Zalo.${pending ? ` ${pending} việc chưa rõ đang chờ bạn quyết định.` : ""}</div>
    <div class="note">Trợ lý chỉ tự điền khi thấy có người nhận việc rõ ràng. Trợ lý không nhắn tin cho ai và có thể hiểu sai, hãy bấm vào nguồn để kiểm tra.</div></div>`;
}

function renderCard(t) {
  const r = state.rows[t.id];
  if (state.editing === t.id) {
    return `<div class="task is-none"><div class="task-name">${esc(t.name)}</div>
      <div class="edit-form">
        <label>Người nhận<select id="e-owner">${["—", ...MEMBERS].map(m => `<option value="${esc(m)}" ${m === r.owner ? "selected" : ""}>${m === "—" ? "Chưa ai nhận" : esc(m)}</option>`).join("")}</select></label>
        <label>Hạn giao<input id="e-due" value="${esc(r.due === "—" || r.due === "Chưa rõ" ? "" : r.due)}" placeholder="Để trống nếu chưa rõ"></label>
        <div class="row"><button class="ghost" data-cancel="1">Huỷ</button><button class="primary" data-save="${t.id}">Lưu</button></div>
      </div></div>`;
  }
  const by = r.by === "ai" ? `<span class="by-ai">✨ Trợ lý điền</span>` : r.by === "me" ? `<span class="by-me">Bạn điền</span>` : "";
  const src = r.ev
    ? `<div class="src">${by} theo <button class="srclink" data-goto="${r.ev.src}|${r.ev.ref}">${esc(r.ev.label)}</button><span class="quote">"${esc(r.ev.quote)}"</span></div>`
    : by ? `<div class="src">${by}</div>` : "";
  const canUndoAi = r.by === "ai" && state.log.find(l => l.by === "ai" && l.task === t.id && !l.undone);
  return `<div class="task is-${r.cls}">
    <div class="task-head"><span class="task-name">${esc(t.name)}</span><span class="pill ${r.cls}">${esc(r.status)}</span></div>
    <div class="task-meta">
      <span class="person">${avatar(r.owner)} ${r.owner === "—" ? `<span class="muted">Chưa có người nhận</span>` : esc(r.owner)}</span>
      <span class="due">📅 Hạn: <b>${r.due === "—" ? "—" : esc(r.due)}</b></span>
    </div>
    ${src}
    <div class="task-actions">
      <button data-edit="${t.id}">✎ Sửa</button>
      ${canUndoAi ? `<button data-undoai="${canUndoAi.id}">↶ Bỏ phần trợ lý điền</button>` : ""}
    </div></div>`;
}

function renderQueue() {
  const open = state.queue.filter(q => !q.resolved);
  $("qcount").textContent = open.length || "";
  $("queue").innerHTML = open.map(q => `
    <div class="qitem"><h3>${esc(q.title)}</h3>
      <div class="why">${esc(q.why)}</div>
      <button class="quote-chip" data-goto="${q.ref.src}|${q.ref.id}">💬 <b>${esc(q.ref.label)}:</b> "${esc(q.ref.quote)}" <span class="muted">· xem tin gốc</span></button>
      ${q.draft !== null
        ? `<div class="draft"><textarea id="d-${q.id}">${esc(q.draft)}</textarea>
            <div class="row"><button class="ghost" data-cancel-draft="${q.id}">Huỷ</button><button class="primary" data-send="${q.id}">Gửi vào nhóm Zalo</button></div></div>`
        : q.options.map((o, i) => `<button class="choice" data-opt="${q.id}|${i}">${esc(o.label)}</button>`).join("") +
          `<button class="choice ask" data-draft="${q.id}">✉ Nhắn hỏi ${esc(q.askTo)}</button>`}
    </div>`).join("") || `<div class="empty-q"><div class="big">✓</div>Bạn đã xử lý hết các việc chưa rõ.</div>`;
}

function renderLog() {
  $("logCount").textContent = `(${state.log.length})`;
  $("log").innerHTML = state.log.slice().reverse().map(l =>
    `<li class="${l.undone ? "undone" : ""}"><span>${l.by === "ai" ? "✨" : "👤"}</span><span class="text">${esc(l.text)}</span><span class="when">${esc(l.when)}</span></li>`).join("");
}

// ---------- Màn hình 3 ----------
function renderResult() {
  const pending = state.queue.filter(q => !q.resolved).length;
  $("leftWarn").innerHTML = pending ? `<div class="warnbox">⚠ Còn ${pending} việc bạn chưa quyết định. Cả nhóm sẽ thấy các việc này là "Chờ bạn quyết định".</div>` : "";
  const uc = state.rows.t2;
  $("answer").innerHTML = `<div class="label">Sơ đồ Use Case</div>
    <div class="task-meta" style="margin:0">
      <span class="person">${avatar(uc.owner)} ${uc.owner === "—" ? "Chưa có người nhận" : `Hỏi ${esc(uc.owner)}`}</span>
      <span class="due">📅 Hạn: <b>${esc(uc.due)}</b></span>
      <span class="pill ${uc.cls}">${esc(uc.status)}</span>
    </div>`;
  $("final").innerHTML = TASKS.map(t => {
    const r = state.rows[t.id];
    return `<div class="frow"><b>${esc(t.name)}</b><span class="person">${avatar(r.owner)} ${r.owner === "—" ? "—" : esc(r.owner)}</span>
      <span class="due">${esc(r.due)}</span><span><span class="pill ${r.cls}">${esc(r.status)}</span>
      <div class="by">${r.by === "ai" ? "Trợ lý điền" : r.by === "me" ? "Bạn điền" : ""}</div></span></div>`;
  }).join("");
}

function render() {
  renderSources("src1");
  renderAssistant();
  $("cards").innerHTML = TASKS.map(renderCard).join("");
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

  if (d.save) return act("Đã lưu thay đổi", () => {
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
    state.rows[l.task] = { ...l.before, ...(waiting ? { status: "Chờ bạn quyết định", cls: "warn" } : {}) };
    state.log.push({ by: "me", when: nowLabel(), task: l.task, text: "Bỏ phần trợ lý điền ở " + taskName(l.task) });
  });

  if (d.opt) {
    const [qid, i] = d.opt.split("|");
    const q = state.queue.find(x => x.id === qid);
    return act("Đã cập nhật " + taskName(q.task), () => {
      const qs = state.queue.find(x => x.id === qid);
      const r = state.rows[qs.task];
      Object.assign(r, qs.options[i].set, { by: "me" });
      Object.assign(r, statusFrom(r.owner, r.due));
      qs.resolved = true;
      state.log.push({ by: "me", when: nowLabel(), task: qs.task, text: `${qs.options[i].label} (${taskName(qs.task)})` });
    });
  }

  if (d.draft) { const q = state.queue.find(x => x.id === d.draft); q.draft = q.ask; render(); return; }
  if (d.cancelDraft) { state.queue.find(x => x.id === d.cancelDraft).draft = null; render(); return; }

  if (d.send) {
    const text = $("d-" + d.send).value;
    return act("Đã gửi tin vào nhóm Zalo", () => {
      const q = state.queue.find(x => x.id === d.send);
      const r = state.rows[q.task];
      Object.assign(r, { status: `Đã hỏi ${q.askTo}, chờ trả lời`, cls: "warn", by: "me" });
      if (r.due === "—") r.due = "Chưa rõ";
      q.resolved = true;
      q.draft = null;
      state.log.push({ by: "me", when: nowLabel(), task: q.task, text: `Gửi vào nhóm Zalo: "${text}"` });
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

$("today").textContent = SCENARIO.today;
$("role").textContent = SCENARIO.role;
$("situation").textContent = SCENARIO.situation;
$("task").textContent = SCENARIO.task;
render();
