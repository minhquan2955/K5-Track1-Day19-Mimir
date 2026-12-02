'use strict';

const byId = (id) => document.getElementById(id);
const sources = {
  minutes: { name: 'Biên bản', entries: fixture.minutes },
  messages: { name: 'Chat nhóm', entries: fixture.messages },
};
const sourceButtons = document.querySelectorAll('[data-source]');
const sourceList = byId('source-list');
const queryInput = byId('query');
const board = byId('board');
const resultRows = byId('result-rows');
let records = new Map();
let selectedSource = 'minutes';
let editing = null;

function element(tag, content, className) {
  const node = document.createElement(tag);
  node.textContent = content;
  if (className) node.className = className;
  return node;
}

function show(screen) {
  for (const id of ['context', 'workspace', 'result']) {
    byId(id).hidden = id !== screen;
  }
  byId('reset').hidden = screen === 'context';
  byId(screen + '-title').focus();
  window.scrollTo(0, 0);
}

function normalize(text) {
  return text.toLocaleLowerCase('vi').normalize('NFD')
    .replace(/\p{Diacritic}/gu, '').replaceAll('đ', 'd').trim();
}

function renderSources(query = '') {
  const keyword = normalize(query);
  for (const button of sourceButtons) {
    button.setAttribute('aria-pressed', !keyword && button.dataset.source === selectedSource);
  }

  // The fixture stores the meeting and subsequent chat in chronological order.
  const activeSources = keyword ? Object.values(sources) : [sources[selectedSource]];
  const items = [];
  for (const source of activeSources) {
    for (const [time, name, quote] of source.entries) {
      if (keyword && !normalize(quote).includes(keyword)) continue;
      const item = element('li', '');
      const meta = element('div', '', 'source-meta');
      meta.append(element('strong', name), element('span', time), element('span', source.name));
      item.append(meta, element('p', quote));
      items.push(item);
    }
  }

  byId('source-summary').textContent = keyword
    ? (items.length ? items.length + ' kết quả cho “' + query + '”' : 'Không tìm thấy đoạn khớp. Thử từ khóa khác hoặc mở một nguồn.')
    : sources[selectedSource].name + ' · ' + items.length + ' mục';
  sourceList.replaceChildren(...items);
  sourceList.parentElement.scrollTop = 0;
}

function editButton(task, label) {
  const button = element('button', label, 'outline');
  button.type = 'button';
  button.setAttribute('aria-label', label + ' ' + task);
  button.addEventListener('click', () => {
    if (editing && !window.confirm('Bỏ thay đổi chưa lưu và mở đầu việc khác?')) return;
    editing = task;
    renderBoard();
    show('workspace');
    byId('owner').focus();
  });
  return button;
}

function statusOf(record) {
  if (!record) return 'Chưa cập nhật';
  if (record.owner === 'Chưa ai nhận') return 'Chưa ai nhận';
  if (record.owner === 'Người nhận chưa rõ') return 'Người nhận chưa rõ';
  return 'Đã có người nhận';
}

function formFor(task, record) {
  const form = element('form', '', 'edit-form');
  const fields = element('div', '', 'edit-fields');
  const ownerLabel = element('label', 'Người nhận');
  const owner = element('select', '');
  owner.id = 'owner';
  owner.required = true;
  const placeholder = element('option', 'Chọn người hoặc trạng thái');
  placeholder.value = '';
  placeholder.disabled = true;
  owner.append(placeholder);
  for (const name of [...fixture.people, 'Chưa ai nhận', 'Người nhận chưa rõ']) {
    owner.append(element('option', name));
  }
  owner.value = record?.owner ?? '';
  ownerLabel.append(owner);

  const deadlineLabel = element('label', 'Hạn bàn giao');
  const deadline = element('input', '');
  deadline.type = 'text';
  deadline.placeholder = 'Để trống nếu hạn chưa rõ';
  deadline.maxLength = 80;
  deadline.value = record?.deadline ?? '';
  deadlineLabel.append(deadline);
  fields.append(ownerLabel, deadlineLabel);

  const actions = element('div', '', 'edit-actions');
  const save = element('button', 'Lưu cập nhật', 'primary');
  save.type = 'submit';
  const cancel = element('button', 'Hủy', 'quiet');
  cancel.type = 'button';
  cancel.addEventListener('click', () => closeEditor(task));
  actions.append(save, cancel);
  form.append(fields, actions);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    records.set(task, { owner: owner.value, deadline: deadline.value.trim() });
    closeEditor(task);
  });
  return form;
}

function closeEditor(task) {
  editing = null;
  renderBoard();
  board.querySelector('[data-task="' + fixture.tasks.indexOf(task) + '"] button').focus();
}

function renderBoard() {
  byId('board-status').textContent = records.size + '/' + fixture.tasks.length + ' đầu việc đã cập nhật';
  board.replaceChildren();
  fixture.tasks.forEach((task, index) => {
    const record = records.get(task);
    const row = element('article', '', 'job');
    row.dataset.task = index;
    const heading = element('div', '', 'job-heading');
    const details = element('div', '');
    details.append(element('h3', task));
    if (record) {
      details.append(element('p', record.owner + ' · ' + (record.deadline || 'Hạn chưa rõ'), 'small muted'));
    } else {
      details.append(element('span', statusOf(record), 'badge'));
    }
    heading.append(details);
    if (editing !== task) heading.append(editButton(task, record ? 'Sửa' : 'Cập nhật'));
    row.append(heading);
    if (editing === task) row.append(formFor(task, record));
    board.append(row);
  });
}

function renderResult() {
  byId('result-status').textContent = records.size + '/' + fixture.tasks.length + ' đầu việc đã cập nhật';
  resultRows.replaceChildren();
  for (const task of fixture.tasks) {
    const record = records.get(task);
    const row = element('tr', '');
    const title = element('th', task);
    title.scope = 'row';
    const state = element('td', '');
    state.append(element('span', statusOf(record), record ? 'badge recorded' : 'badge'));
    const action = element('td', '');
    action.append(editButton(task, record ? 'Sửa' : 'Cập nhật'));
    row.append(title, element('td', record?.owner ?? '—'),
      element('td', record ? (record.deadline || 'Hạn chưa rõ') : '—'), state, action);
    resultRows.append(row);
  }
}

byId('task-copy').textContent = fixture.task;
byId('task-reminder').textContent = fixture.task;
byId('start').addEventListener('click', () => show('workspace'));
byId('back').addEventListener('click', () => show('workspace'));
byId('review').addEventListener('click', () => {
  if (editing && !window.confirm('Bỏ thay đổi chưa lưu và xem kết quả?')) return;
  editing = null;
  renderBoard();
  renderResult();
  show('result');
});
byId('reset').addEventListener('click', () => {
  if ((records.size || editing) && !window.confirm('Xóa các cập nhật trong lượt này và bắt đầu lại?')) return;
  records = new Map();
  editing = null;
  selectedSource = 'minutes';
  queryInput.value = '';
  byId('task-reminder').parentElement.open = false;
  renderSources();
  renderBoard();
  renderResult();
  show('context');
});
byId('search-form').addEventListener('submit', (event) => {
  event.preventDefault();
  renderSources(queryInput.value.trim());
});
queryInput.addEventListener('input', () => {
  if (!queryInput.value.trim()) renderSources();
});
for (const button of sourceButtons) {
  button.addEventListener('click', () => {
    selectedSource = button.dataset.source;
    queryInput.value = '';
    renderSources();
  });
}

renderSources();
renderBoard();
