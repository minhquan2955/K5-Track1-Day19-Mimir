'use strict';

const byId = (id) => document.getElementById(id);
const taskNames = TASKS.map(({ name }) => name);
const minutes = [...MINUTES.items, { id: 'minutes-footer', text: MINUTES.footer }];
const chat = CHAT.days.flatMap(({ day, messages }) => messages.map((message) => ({ ...message, day })));
const relatedChat = {
  m1: ['c11'],
  m2: ['c6', 'c7'],
  m4: ['c12'],
  m5: ['c15', 'c16'],
};
const citedMessageIds = new Set(Object.values(relatedChat).flat());
const minutesList = byId('minutes-list');
const chatList = byId('chat-list');
const sourceList = byId('source-list');
const queryInput = byId('query');
const board = byId('board');
const resultRows = byId('result-rows');
let records = new Map();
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

function sourceLink(id, label, className) {
  const link = element('button', label, className);
  link.type = 'button';
  link.addEventListener('click', () => {
    document.querySelector('.source-target')?.classList.remove('source-target');
    const target = byId('source-' + id);
    target.classList.add('source-target');
    target.scrollIntoView({ block: 'nearest' });
    target.focus({ preventScroll: true });
  });
  return link;
}

function sourceItem(entry, searchResult = false) {
  const { id, day, time, from, text } = entry;
  const item = element('li', '');
  const cited = !searchResult && citedMessageIds.has(id);
  if (!searchResult) {
    item.id = 'source-' + id;
    item.tabIndex = -1;
  }
  if (cited) item.classList.add('cited-message');
  if (from || searchResult) {
    const meta = element('div', '', 'source-meta');
    if (from) meta.append(element('strong', from), element('span', day + ' · ' + time));
    if (cited) meta.append(element('span', 'Được trích dẫn', 'citation-badge'));
    if (searchResult) meta.append(sourceLink(id, from ? 'Xem trong chat nhóm' : 'Xem trong biên bản', 'source-link'));
    item.append(meta);
  }
  item.append(element('p', text));
  return item;
}

function renderMinutesItem(entry) {
  const item = sourceItem(entry);
  const citations = relatedChat[entry.id];
  if (!citations) return item;

  const block = element('div', '', 'citations');
  block.append(element('p', 'Chat sau họp', 'source-meta'));
  for (const id of citations) {
    const { from, day, time, text } = chat.find((message) => message.id === id);
    block.append(sourceLink(id, from + ' · ' + day + ' · ' + time + ' · “' + text + '”', 'citation'));
  }
  item.append(block);
  return item;
}

function renderSearch(query = '') {
  const keyword = normalize(query);
  byId('search-results').hidden = !keyword;
  const matches = keyword ? [...minutes, ...chat].filter(({ text }) => normalize(text).includes(keyword)) : [];
  byId('source-summary').textContent = matches.length
    ? matches.length + ' kết quả cho “' + query + '”'
    : 'Không tìm thấy đoạn khớp.';
  sourceList.replaceChildren(...matches.map((entry) => sourceItem(entry, true)));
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
  for (const name of [...MEMBERS, 'Chưa ai nhận', 'Người nhận chưa rõ']) {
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
  board.querySelector('[data-task="' + taskNames.indexOf(task) + '"] button').focus();
}

function renderBoard() {
  byId('board-status').textContent = records.size + '/' + taskNames.length + ' đầu việc đã cập nhật';
  board.replaceChildren();
  taskNames.forEach((task, index) => {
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
  byId('result-status').textContent = records.size + '/' + taskNames.length + ' đầu việc đã cập nhật';
  resultRows.replaceChildren();
  for (const task of taskNames) {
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

byId('today').textContent = SCENARIO.today;
byId('role').textContent = SCENARIO.role;
byId('situation').textContent = SCENARIO.situation;
byId('task-copy').textContent = SCENARIO.task;
byId('task-reminder').textContent = SCENARIO.task;
byId('minutes-title').textContent = MINUTES.title;
byId('minutes-details').textContent = MINUTES.meta + ' · ' + MINUTES.attendees;
byId('chat-details').textContent = CHAT.title + ' · ' + chat.length + ' tin nhắn';
minutesList.replaceChildren(...minutes.map(renderMinutesItem));
chatList.replaceChildren(...chat.map((entry) => sourceItem(entry)));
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
  byId('task-reminder').parentElement.open = false;
  queryInput.value = '';
  renderSearch();
  document.querySelector('.source-target')?.classList.remove('source-target');
  minutesList.parentElement.scrollTop = 0;
  chatList.parentElement.scrollTop = 0;
  renderBoard();
  renderResult();
  show('context');
});
byId('search-form').addEventListener('submit', (event) => {
  event.preventDefault();
  renderSearch(queryInput.value.trim());
});
queryInput.addEventListener('input', () => {
  if (!queryInput.value.trim()) renderSearch();
});

renderBoard();
