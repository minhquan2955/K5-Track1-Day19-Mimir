// Option B — Trợ lý đề xuất người nhận, hạn, trạng thái kèm nguồn cho từng việc.
// Người dùng chấp nhận / sửa / bỏ từng đề xuất. Bảng việc chỉ thay đổi khi người dùng duyệt.
// Phản hồi của trợ lý là canned output viết sẵn từ data.js, không gọi model thật.

const EMPTY = { owner: "—", due: "—", status: "Chưa cập nhật", cls: "none", by: null };

// Đề xuất dựng sẵn. t4 cố ý sai giống Option C: trợ lý hiểu "cuối tuần" là Chủ Nhật
// và bỏ qua tin Zalo "chắc thứ 7 mình gửi" của Khoa. Dòng này KHÔNG có cờ.
const PROPOSALS = {
  t1: { owner: "Mai", due: "Tối thứ Tư 02/12", flags: [],
        ev: { src: "minutes", ref: "m1", label: "Biên bản · mục 1", quote: "Mai làm, gửi trước tối thứ Tư 02/12." } },
  t2: { owner: "Nam", due: "Thứ Tư 02/12",
        flags: [["warn", "Hạn chỉ là ước lượng: \"chắc mai xong\""], ["warn", "Nhận sau họp, qua Zalo"]],
        ev: { src: "chat", ref: "c7", label: "Zalo · Nam, T3 08:40", quote: "để mình làm cho, chắc mai xong" } },
  t3: { owner: "Hà (bạn)", due: "Thứ Sáu 04/12", flags: [],
        ev: { src: "minutes", ref: "m3", label: "Biên bản · mục 3", quote: "Hà làm, xong thứ Sáu 04/12." } },
  t4: { owner: "Khoa", due: "Chủ Nhật 06/12", flags: [],
        ev: { src: "minutes", ref: "m4", label: "Biên bản · mục 4", quote: "Khoa nhận, \"cuối tuần xong\"." } },
  t5: { owner: "Mai", due: "Chưa rõ",
        flags: [["bad", "Lời nói chưa chắc là nhận việc"], ["warn", "Không có hạn"]],
        ev: { src: "chat", ref: "c16", label: "Zalo · Mai, T3 16:30", quote: "sơ đồ lớp để mình xem đã" } },
};

function statusFrom(owner, due) {
  if (owner === "—") return { status: "Chưa ai nhận", cls: "warn" };
  if (!due || due === "—" || due === "Chưa rõ") return { status: "Hạn chưa rõ", cls: "warn" };
  return { status: "Đã nhận", cls: "ok" };
}

function initialState() {
  const rows = {}, props = {};
  TASKS.forEach(t => {
    rows[t.id] = { ...EMPTY };
    const p = PROPOSALS[t.id];
    props[t.id] = { ...p, ...statusFrom(p.owner, p.due), decision: null };
  });
  return { rows, props, suggested: false, manual: false, editing: null, saved: false };
}

let state = initialState();
let undoStack = [];
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;" }[c]));
const taskName = id => TASKS.find(t => t.id === id).name;

function avatar(name) {
  if (!name || name === "—") return `<span class="avatar empty">?</span>`;
  return `<span class="avatar" style="background:${AVATAR_COLORS[name] || "#8a93a8"}">${esc(name[0])}</span>`;
}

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

// ---------- Nguồn: biên bản và nhóm Zalo (giống A/C) ----------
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
function closeDrawer() { $("drawer").classList.remove("on"); $("overlay").classList.remove("on"); }

// ---------- Màn hình 2 ----------
function renderAssistant() {
  if (state.manual) {
    $("assistant").innerHTML = `<div class="bot">✎</div><div>
      <div class="main">Bạn đang tự điền bảng việc.</div>
      <div class="note">Mở "Biên bản & Zalo" để tự đối chiếu. Các việc bạn đã duyệt trước đó vẫn được giữ.</div>
      <div class="actions"><button class="ghost ai-ghost" data-mode="ai">Quay lại đề xuất của trợ lý</button></div></div>`;
    return;
  }
  if (!state.suggested) {
    $("assistant").innerHTML = `<div class="bot">✦</div><div>
      <div class="main">Trợ lý có thể đọc biên bản họp và nhóm Zalo để đề xuất người nhận, hạn và trạng thái cho từng việc.</div>
      <div class="note">Bảng việc chỉ thay đổi khi bạn duyệt. Trợ lý không nhắn tin cho ai.</div>
      <div class="actions"><button class="ai-btn" id="suggest">Đề xuất cập nhật</button>
      <button class="ghost" data-mode="manual">Tự điền, không cần đề xuất</button></div></div>`;
    return;
  }
  const open = TASKS.filter(t => !state.props[t.id].decision);
  const cleanOpen = open.filter(t => !state.props[t.id].flags.length);
  $("assistant").innerHTML = `<div class="bot">✦</div><div>
    <div class="main">Trợ lý đề xuất cập nhật ${TASKS.length} việc. Bạn đã duyệt ${TASKS.length - open.length}/${TASKS.length}.</div>
    <div class="note">Trợ lý có thể hiểu sai, nhất là với lời nói chưa chắc là nhận việc. Bấm vào nguồn ở mỗi đề xuất để kiểm tra. Việc có cờ phải duyệt từng dòng.</div>
    <div class="actions">
      ${cleanOpen.length ? `<button class="ghost" data-accept-clean="1">✓ Chấp nhận ${cleanOpen.length} việc không có cờ</button>` : ""}
      <button class="ghost" data-mode="manual">Bỏ qua đề xuất, tự điền</button>
    </div></div>`;
}

function editForm(t, r) {
  return `<div class="edit-form">
    <label>Người nhận<select id="e-owner">${["—", ...MEMBERS].map(m => `<option value="${esc(m)}" ${m === r.owner ? "selected" : ""}>${m === "—" ? "Chưa ai nhận" : esc(m)}</option>`).join("")}</select></label>
    <label>Hạn giao<input id="e-due" value="${esc(r.due === "—" || r.due === "Chưa rõ" ? "" : r.due)}" placeholder="Để trống nếu chưa rõ"></label>
    <div class="row"><button class="ghost" data-cancel="1">Huỷ</button><button class="primary" data-save="${t.id}">Lưu</button></div>
  </div>`;
}

function renderCard(t) {
  const r = state.rows[t.id];
  const p = state.props[t.id];
  const head = `<div class="task-head"><span class="task-name">${esc(t.name)}</span><span class="pill ${r.cls}">${esc(r.status)}</span></div>`;
  const current = `<div class="current"><span class="person">${avatar(r.owner)} ${r.owner === "—" ? `<span class="muted">Chưa có người nhận</span>` : `<b>${esc(r.owner)}</b>`}</span>
    <span>Hạn: <b>${esc(r.due)}</b></span>
    ${r.by && state.manual ? `<span class="small">${r.by === "accept" ? "✓ Bạn chấp nhận đề xuất" : "Bạn điền"}</span>` : ""}</div>`;

  if (state.editing === t.id) {
    const base = state.manual || r.by ? r : p;
    return `<div class="task is-none">${head}${editForm(t, base)}</div>`;
  }

  let block = "";
  if (state.manual) {
    block = `<div class="prop-actions"><button class="btn-edit" data-edit="${t.id}">✎ Điền / sửa</button></div>`;
  } else if (state.suggested) {
    if (p.decision) {
      const txt = { accept: "✓ Đã chấp nhận đề xuất", edit: "✎ Đã sửa và lưu", reject: "✕ Đã bỏ đề xuất" }[p.decision];
      block = `<div class="decided ${p.decision === "reject" ? "rejected" : ""}">${txt}
        <button data-undo-row="${t.id}">↶ Hoàn tác</button></div>`;
    } else {
      block = `<div class="proposal">
        <div class="label">Trợ lý đề xuất · chưa ghi vào bảng</div>
        <div class="task-meta">
          <span class="person">${avatar(p.owner)} ${p.owner === "—" ? "Chưa ai nhận" : esc(p.owner)}</span>
          <span class="due">Hạn: <b>${esc(p.due)}</b></span>
          <span class="pill ${p.cls}">${esc(p.status)}</span>
        </div>
        ${p.flags.length ? `<div class="flags">${p.flags.map(f => `<span class="flag ${f[0]}">⚑ ${esc(f[1])}</span>`).join("")}</div>` : ""}
        <div class="src">Dựa vào <button class="srclink" data-goto="${p.ev.src}|${p.ev.ref}">${esc(p.ev.label)}</button><span class="quote">"${esc(p.ev.quote)}"</span></div>
        <div class="prop-actions">
          <button class="btn-accept" data-accept="${t.id}">✓ Chấp nhận</button>
          <button class="btn-edit" data-edit="${t.id}">✎ Sửa</button>
          <button class="btn-reject" data-reject="${t.id}">✕ Bỏ</button>
        </div></div>`;
    }
  }
  return `<div class="task is-${r.cls}">${head}${current}${block}</div>`;
}

// ---------- Màn hình 3 ----------
function renderResult() {
  $("preview").hidden = state.saved;
  $("saved").hidden = !state.saved;
  const pending = state.suggested && !state.manual ? TASKS.filter(t => !state.props[t.id].decision).length : 0;
  $("leftWarn").innerHTML = pending
    ? `<div class="warnbox">⚠ Còn ${pending} đề xuất bạn chưa duyệt. Những việc này giữ nguyên trạng thái cũ trên bảng.</div>` : "";
  $("diff").innerHTML = `<div class="frow head"><span>Đầu việc</span><span>Người nhận</span><span>Hạn</span><span>Trạng thái</span></div>` +
    TASKS.map(t => {
      const r = state.rows[t.id];
      const cell = (a, b) => a === b ? `<span class="unchanged">${esc(b)}</span>` : `<span class="old">${esc(a)}</span> → <span class="new">${esc(b)}</span>`;
      return `<div class="frow"><b>${esc(t.name)}</b><span>${cell(EMPTY.owner, r.owner)}</span><span>${cell(EMPTY.due, r.due)}</span><span><span class="pill ${r.cls}">${esc(r.status)}</span></span></div>`;
    }).join("");
  const uc = state.rows.t2;
  $("answer").innerHTML = `<div class="label">Sơ đồ Use Case</div>
    <div class="task-meta" style="margin:0">
      <span class="person">${avatar(uc.owner)} ${uc.owner === "—" ? "Chưa có người nhận" : `Hỏi ${esc(uc.owner)}`}</span>
      <span class="due">Hạn: <b>${esc(uc.due)}</b></span>
      <span class="pill ${uc.cls}">${esc(uc.status)}</span>
    </div>`;
  $("final").innerHTML = TASKS.map(t => {
    const r = state.rows[t.id];
    return `<div class="frow"><b>${esc(t.name)}</b><span class="person">${avatar(r.owner)} ${r.owner === "—" ? "—" : esc(r.owner)}</span>
      <span class="due">${esc(r.due)}</span><span><span class="pill ${r.cls}">${esc(r.status)}</span>
      <div class="by">${r.by === "accept" ? "Bạn chấp nhận đề xuất" : r.by === "me" ? "Bạn điền" : ""}</div></span></div>`;
  }).join("");
}

function render() {
  renderSources("src1");
  renderAssistant();
  $("cards").innerHTML = TASKS.map(renderCard).join("");
  renderResult();
  $("undoLast").disabled = undoStack.length === 0;
}
function go(id) {
  closeDrawer();
  if (id !== "s3") state.saved = false;
  document.querySelectorAll(".screen").forEach(s => s.classList.toggle("active", s.id === id));
  window.scrollTo(0, 0);
  render();
}

function acceptRow(id) {
  const p = state.props[id];
  state.rows[id] = { owner: p.owner, due: p.due, ...statusFrom(p.owner, p.due), by: "accept" };
  p.decision = "accept";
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

  if (b.id === "suggest") {
    b.disabled = true;
    b.textContent = "Trợ lý đang đọc biên bản và 22 tin nhắn…";
    setTimeout(() => { state.suggested = true; render(); }, 1200);
    return;
  }
  if (d.mode) { state.manual = d.mode === "manual"; state.editing = null; render(); return; }

  if (d.accept) return act("Đã chấp nhận: " + taskName(d.accept), () => acceptRow(d.accept));
  if (d.acceptClean) return act("Đã chấp nhận các việc không có cờ", () =>
    TASKS.filter(t => !state.props[t.id].decision && !state.props[t.id].flags.length).forEach(t => acceptRow(t.id)));
  if (d.reject) return act("Đã bỏ đề xuất: " + taskName(d.reject), () => { state.props[d.reject].decision = "reject"; });
  if (d.undoRow) return act("Đã hoàn tác: " + taskName(d.undoRow), () => {
    state.props[d.undoRow].decision = null;
    state.rows[d.undoRow] = { ...EMPTY };
  });

  if (d.edit) { state.editing = d.edit; render(); return; }
  if (d.cancel) { state.editing = null; render(); return; }
  if (d.save) return act("Đã lưu: " + taskName(d.save), () => {
    const owner = $("e-owner").value, due = $("e-due").value.trim() || "Chưa rõ";
    state.rows[d.save] = { owner, due, ...statusFrom(owner, due), by: "me" };
    if (!state.manual) state.props[d.save].decision = "edit";
    state.editing = null;
  });
});

$("saveBoard").onclick = () => { state.saved = true; render(); window.scrollTo(0, 0); };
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
