// Option C — AI tự cập nhật mục có bằng chứng rõ, chuyển mục mơ hồ cho người dùng, mọi thay đổi có nhật ký và hoàn tác.
// Phản hồi của trợ lý là canned output viết sẵn từ data.js, không gọi model thật.

const EMPTY = { owner: "—", due: "—", status: "Chưa cập nhật", cls: "none", by: null, ev: null };

function initialState() {
  const rows = {};
  TASKS.forEach(t => (rows[t.id] = { ...EMPTY }));

  // Kết quả trợ lý đã tự ghi trước khi người dùng mở bảng.
  // t4 cố ý sai: trợ lý hiểu "cuối tuần" trong biên bản là Chủ Nhật và bỏ qua tin Zalo "thứ 7" của Khoa.
  const aiWrites = [
    { id: "L1", when: "T2 30/11 · 20:45", task: "t1",
      row: { owner: "Mai", due: "Tối thứ Tư 02/12", status: "Đã nhận", cls: "ok",
             ev: { src: "minutes", ref: "m1", quote: "Chương 1 Giới thiệu: Mai làm, gửi trước tối thứ Tư 02/12." } } },
    { id: "L2", when: "T2 30/11 · 20:45", task: "t3",
      row: { owner: "Hà (bạn)", due: "Thứ Sáu 04/12", status: "Đã nhận", cls: "ok",
             ev: { src: "minutes", ref: "m3", quote: "Đặc tả Use Case: Hà làm, xong thứ Sáu 04/12." } } },
    { id: "L3", when: "T2 30/11 · 20:45", task: "t4",
      row: { owner: "Khoa", due: "Chủ Nhật 06/12", status: "Đã nhận", cls: "ok",
             ev: { src: "minutes", ref: "m4", quote: "Slide thuyết trình: Khoa nhận, \"cuối tuần xong\"." } } },
    { id: "L4", when: "T3 01/12 · 08:41", task: "t2",
      row: { owner: "Nam", due: "—", status: "Chờ bạn xử lý hạn", cls: "warn",
             ev: { src: "chat", ref: "c7", quote: "Nam (T3 08:40): \"để mình làm cho, chắc mai xong\"" } } },
  ];
  const log = aiWrites.map(w => {
    rows[w.task] = { ...w.row, by: "ai" };
    return { id: w.id, by: "ai", when: w.when, task: w.task, text: describe(w.task, w.row), before: { ...EMPTY }, undone: false };
  });
  rows.t5 = { ...EMPTY, status: "Chờ bạn xử lý", cls: "warn" };

  const queue = [
    { id: "q1", task: "t2", title: "Sơ đồ Use Case · hạn giao", resolved: false, draft: null,
      why: "Nam đã nhận qua Zalo nhưng hạn chỉ nói \"chắc mai xong\", không phải một ngày cụ thể.", ref: { src: "chat", id: "c7" },
      ask: "Nam ơi, sơ đồ Use Case khi nào bạn gửi được nhỉ? Mình cần để viết tiếp đặc tả.", askTo: "Nam",
      options: [
        { label: "Ghi hạn: Thứ Tư 02/12 (hiểu \"mai\" là hôm nay)", set: { due: "Thứ Tư 02/12", status: "Đã nhận", cls: "ok" } },
        { label: "Ghi \"Hạn chưa rõ\"", set: { due: "Chưa rõ", status: "Hạn chưa rõ", cls: "warn" } },
      ] },
    { id: "q2", task: "t5", title: "Sơ đồ lớp · người nhận", resolved: false, draft: null,
      why: "Biên bản ghi chưa ai nhận. Mai nhắn \"sơ đồ lớp để mình xem đã\", câu này chưa chắc là lời nhận việc.", ref: { src: "chat", id: "c16" },
      ask: "Mọi người ơi, sơ đồ lớp mình chốt ai làm nhé? Mai ơi bạn nhận luôn được không?", askTo: "nhóm",
      options: [
        { label: "Gán cho Mai", set: { owner: "Mai", due: "Chưa rõ", status: "Hạn chưa rõ", cls: "warn" } },
        { label: "Ghi \"Chưa ai nhận\"", set: { owner: "—", due: "—", status: "Chưa ai nhận", cls: "warn" } },
      ] },
  ];
  return { rows, log, queue, open: {}, editing: null };
}

function taskName(id) { return TASKS.find(t => t.id === id).name; }
function describe(task, r) {
  const due = r.due && r.due !== "—" ? `, hạn ${r.due}` : "";
  return `${taskName(task)} → ${r.owner}${due}`;
}
function nowLabel() { return "T4 02/12 · " + new Date().toTimeString().slice(0, 5); }

let state = initialState();
let undoStack = [];
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;" }[c]));

function act(fn) {
  undoStack.push(JSON.stringify(state));
  fn();
  render();
}

// ---------- Nguồn: biên bản và nhóm Zalo ----------
const tabOf = { src1: "minutes", src2: "minutes" };

function renderSources(boxId) {
  const box = $(boxId);
  document.querySelectorAll(`.tabs[data-target="${boxId}"] button`).forEach(b => b.classList.toggle("on", b.dataset.tab === tabOf[boxId]));
  if (tabOf[boxId] === "minutes") {
    box.innerHTML = `<div class="doc"><h2>${esc(MINUTES.title)}</h2><p class="muted small">${esc(MINUTES.meta)}</p><p>${esc(MINUTES.attendees)}</p>
      <ol>${MINUTES.items.map(i => `<li id="${boxId}-${i.id}">${esc(i.text)}</li>`).join("")}</ol><p class="muted">${esc(MINUTES.footer)}</p></div>`;
  } else {
    box.innerHTML = `<div class="chat"><h2>${esc(CHAT.title)}</h2>${CHAT.days.map(d => `<div class="day">${esc(d.day)}</div>` +
      d.messages.map(m => `<div class="msg" id="${boxId}-${m.id}"><span class="t">${m.time}</span><span class="f">${esc(m.from)}</span><span>${esc(m.text)}</span></div>`).join("")).join("")}</div>`;
  }
}

function showSource(src, ref) {
  tabOf.src2 = src;
  renderSources("src2");
  const el = $(`src2-${ref}`);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "center" });
    el.classList.add("flash");
  }
}

document.querySelectorAll(".tabs").forEach(t => t.addEventListener("click", e => {
  if (!e.target.dataset.tab) return;
  tabOf[t.dataset.target] = e.target.dataset.tab;
  renderSources(t.dataset.target);
}));

// ---------- Màn hình 2 ----------
function statusFrom(owner, due) {
  if (owner === "—") return { status: "Chưa ai nhận", cls: "warn" };
  if (!due || due === "—" || due === "Chưa rõ") return { status: "Hạn chưa rõ", cls: "warn" };
  return { status: "Đã nhận", cls: "ok" };
}

function resolveQueueFor(task) {
  state.queue.forEach(q => { if (q.task === task) q.resolved = true; });
}

function renderBoard() {
  const pending = state.queue.filter(q => !q.resolved).length;
  const aiCount = state.log.filter(l => l.by === "ai" && !l.undone).length;
  $("banner").innerHTML = `<b>Trợ lý bảng việc</b> đã tự cập nhật ${aiCount} mục từ biên bản và nhóm Zalo · ${pending ? `<b>${pending} mục cần bạn xử lý</b>` : "không còn mục nào cần bạn xử lý"}.<br>
    <span class="small">Trợ lý chỉ tự ghi khi thấy lời nhận việc trực tiếp và hạn cụ thể; chỗ chưa rõ được chuyển cho bạn. Trợ lý không nhắn tin cho ai và có thể hiểu sai. Bấm "Nguồn" để xem trợ lý dựa vào đâu, "Hoàn tác" để bỏ thay đổi của trợ lý.</span>`;

  $("board").innerHTML = TASKS.map(t => {
    const r = state.rows[t.id];
    if (state.editing === t.id) {
      return `<tr class="row-edit"><td><b>${esc(t.name)}</b></td>
        <td><select id="e-owner">${["—", ...MEMBERS].map(m => `<option ${m === r.owner ? "selected" : ""}>${esc(m)}</option>`).join("")}</select></td>
        <td><input id="e-due" value="${esc(r.due === "—" ? "" : r.due)}" placeholder="VD: Thứ Tư 02/12"></td>
        <td class="muted small">Chọn "—" nếu chưa ai nhận. Để trống hạn nếu chưa rõ.</td>
        <td><button class="link" data-save="${t.id}">Lưu</button><button class="link" data-cancel="1">Huỷ</button></td></tr>`;
    }
    const tag = r.by === "ai" ? `<span class="tag ai">Trợ lý ghi</span>` : r.by === "me" ? `<span class="tag me">Bạn ghi</span>` : "";
    const aiEntry = r.by === "ai" && state.log.find(l => l.by === "ai" && l.task === t.id && !l.undone);
    const ev = state.open[t.id] && r.ev
      ? `<div class="evidence">Nguồn (${r.ev.src === "minutes" ? "Biên bản" : "Nhóm Zalo"}): <q>${esc(r.ev.quote)}</q> <button class="link" data-goto="${r.ev.src}|${r.ev.ref}">Mở trong nguồn</button></div>` : "";
    return `<tr><td><b>${esc(t.name)}</b><br>${tag}${ev}</td><td>${esc(r.owner)}</td><td>${esc(r.due)}</td>
      <td><span class="st ${r.cls}">${esc(r.status)}</span></td>
      <td>${r.ev ? `<button class="link" data-ev="${t.id}">${state.open[t.id] ? "Ẩn nguồn" : "Nguồn"}</button><br>` : ""}
        <button class="link" data-edit="${t.id}">Sửa</button><br>
        ${aiEntry ? `<button class="link" data-undoai="${aiEntry.id}">Hoàn tác</button>` : ""}</td></tr>`;
  }).join("");

  $("log").innerHTML = state.log.slice().reverse().map(l =>
    `<li class="${l.undone ? "undone" : ""}">${l.by === "ai" ? "🤖 Trợ lý" : "👤 Bạn"} · <span class="muted">${esc(l.when)}</span> · ${esc(l.text)}
      ${l.by === "ai" && !l.undone && state.rows[l.task].by === "ai" ? `<button class="link" data-undoai="${l.id}">Hoàn tác</button>` : ""}</li>`).join("");

  $("qcount").textContent = pending ? `(${pending})` : "";
  $("queue").innerHTML = state.queue.filter(q => !q.resolved).map(q => `
    <div class="item"><h3>${esc(q.title)}</h3>
      <div class="why">${esc(q.why)} <button class="link" data-goto="${q.ref.src}|${q.ref.id}">Xem tin gốc</button></div>
      ${q.draft !== null ? `<div class="draft"><textarea id="d-${q.id}">${esc(q.draft)}</textarea>
          <div class="bar"><button data-cancel-draft="${q.id}">Huỷ</button><button class="primary" data-send="${q.id}">Gửi vào nhóm Zalo</button></div></div>`
        : `<div class="actions">${q.options.map((o, i) => `<button data-opt="${q.id}|${i}">${esc(o.label)}</button>`).join("")}
          <button data-draft="${q.id}">✉ Soạn tin hỏi ${esc(q.askTo)}</button></div>`}
    </div>`).join("") || `<p class="empty">✓ Không còn mục nào cần xử lý.</p>`;

  $("undoLast").disabled = undoStack.length === 0;
}

document.getElementById("s2").addEventListener("click", e => {
  const d = e.target.dataset;
  if (d.ev) { state.open[d.ev] = !state.open[d.ev]; renderBoard(); return; }
  if (d.goto) { const [src, ref] = d.goto.split("|"); showSource(src, ref); return; }
  if (d.edit) { state.editing = d.edit; renderBoard(); return; }
  if (d.cancel) { state.editing = null; renderBoard(); return; }
  if (d.save) return act(() => {
    const owner = $("e-owner").value, due = $("e-due").value.trim() || "Chưa rõ";
    const r = state.rows[d.save];
    Object.assign(r, { owner, due, ...statusFrom(owner, due), by: "me" });
    state.log.push({ id: "U" + state.log.length, by: "me", when: nowLabel(), task: d.save, text: `Sửa ${describe(d.save, r)}` });
    resolveQueueFor(d.save);
    state.editing = null;
  });
  if (d.undoai) return act(() => {
    const l = state.log.find(x => x.id === d.undoai);
    l.undone = true;
    const hasQueue = state.queue.some(q => q.task === l.task && !q.resolved);
    state.rows[l.task] = { ...l.before, ...(hasQueue ? { status: "Chờ bạn xử lý", cls: "warn" } : {}) };
    state.log.push({ id: "U" + state.log.length, by: "me", when: nowLabel(), task: l.task, text: `Hoàn tác thay đổi của trợ lý ở ${taskName(l.task)}` });
  });
  if (d.opt) return act(() => {
    const [qid, i] = d.opt.split("|");
    const q = state.queue.find(x => x.id === qid);
    const r = state.rows[q.task];
    Object.assign(r, q.options[i].set, { by: "me" });
    Object.assign(r, statusFrom(r.owner, r.due));
    q.resolved = true;
    state.log.push({ id: "U" + state.log.length, by: "me", when: nowLabel(), task: q.task, text: `${q.options[i].label} (${taskName(q.task)})` });
  });
  if (d.draft) { state.queue.find(x => x.id === d.draft).draft = state.queue.find(x => x.id === d.draft).ask; renderBoard(); return; }
  if (d.cancelDraft) { state.queue.find(x => x.id === d.cancelDraft).draft = null; renderBoard(); return; }
  if (d.send) return act(() => {
    const q = state.queue.find(x => x.id === d.send);
    const text = $("d-" + q.id).value;
    const r = state.rows[q.task];
    Object.assign(r, { status: `Đã hỏi ${q.askTo} · chờ trả lời`, cls: "warn", by: "me" });
    if (r.due === "—") r.due = "Chưa rõ";
    q.resolved = true;
    q.draft = null;
    state.log.push({ id: "U" + state.log.length, by: "me", when: nowLabel(), task: q.task, text: `Gửi vào nhóm Zalo: "${text}"` });
  });
});

$("undoLast").addEventListener("click", () => {
  if (!undoStack.length) return;
  state = JSON.parse(undoStack.pop());
  state.editing = null;
  render();
});

// ---------- Màn hình 3 ----------
function renderResult() {
  const pending = state.queue.filter(q => !q.resolved).length;
  $("leftWarn").innerHTML = pending ? `<div class="warnbox">Còn ${pending} mục chưa xử lý. Các mục này sẽ hiện "Chờ bạn xử lý" với cả nhóm.</div>` : "";
  const uc = state.rows.t2;
  const who = uc.owner === "—" ? "chưa ai nhận" : `hỏi <b>${esc(uc.owner)}</b>`;
  $("answer").innerHTML = `<h2>Sơ đồ Use Case</h2><p>${who} · hạn giao: <b>${esc(uc.due)}</b> · trạng thái: <span class="st ${uc.cls}">${esc(uc.status)}</span></p>`;
  $("final").innerHTML = TASKS.map(t => {
    const r = state.rows[t.id];
    return `<tr><td>${esc(t.name)}</td><td>${esc(r.owner)}</td><td>${esc(r.due)}</td><td><span class="st ${r.cls}">${esc(r.status)}</span></td>
      <td>${r.by === "ai" ? "Trợ lý" : r.by === "me" ? "Bạn" : "—"}</td></tr>`;
  }).join("");
}

// ---------- Điều hướng ----------
function go(id) {
  document.querySelectorAll(".screen").forEach(s => s.classList.toggle("active", s.id === id));
  window.scrollTo(0, 0);
  render();
}
function render() {
  renderSources("src1");
  renderSources("src2");
  renderBoard();
  renderResult();
}

$("go2").onclick = () => go("s2");
$("back1").onclick = () => go("s1");
$("go3").onclick = () => go("s3");
$("back2").onclick = () => go("s2");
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
