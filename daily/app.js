import {
  STATUSES, IMPORTANCE, STORAGE_KEY, FIELDS, todayKey, validDate, addDays, daysBetween,
  blankTask, formValues, saveTask, dueLabel, urgency, rankTasks, nextActions, filterTasks,
  visibleSchedule, makeDemo, parseMarkdown, readBackup,
} from './model.js';

const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const escape = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const dayFormat = new Intl.DateTimeFormat('zh-CN', { month: 'numeric', day: 'numeric', timeZone: 'UTC' });
const fullDate = new Intl.DateTimeFormat('zh-CN', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long', timeZone: 'UTC' });
const timestampFormat = new Intl.DateTimeFormat('zh-CN', { dateStyle: 'medium', timeStyle: 'short' });
const asDate = key => new Date(`${key}T00:00:00Z`);
const shortDate = key => dayFormat.format(asDate(key));
const form = $('#item-form');
const filters = $('#filters');
const drafts = new Map();
const NEW = Symbol('new');
let tasks = [];
let activeKey = null;
let view = '';
let planning = 'board';
let expanded = false;
let today = todayKey();
let timelineStart = addDays(today, -5);
let timelineDays = 14;
let draggedId = '';
let toastTimer;

function readStorage() {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored === null ? null : readBackup(stored);
}

function writeStorage(next) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ version: 1, tasks: next }));
}

function changeTasks(update) {
  const latest = readStorage() ?? tasks;
  const next = update(latest);
  writeStorage(next);
  tasks = next;
}

function initializeStorage() {
  try {
    const saved = readStorage();
    if (saved) {
      tasks = saved;
    } else {
      tasks = makeDemo(today);
      writeStorage(tasks);
    }
  } catch {
    toast('读取本地数据失败，请检查浏览器存储权限。', true);
  }
}

function toast(message, error = false) {
  const node = $('#toast');
  node.textContent = message;
  node.classList.toggle('toast-error', error);
  node.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => node.classList.remove('visible'), 3600);
}

async function confirmAction(title, message, label) {
  const dialog = $('#confirm-dialog');
  $('#confirm-title').textContent = title;
  $('#confirm-message').textContent = message;
  $('#confirm-action').textContent = label;
  dialog.returnValue = '';
  dialog.showModal();
  await new Promise(resolve => dialog.addEventListener('close', resolve, { once: true }));
  return dialog.returnValue === 'confirm';
}

function statusOptions(includeAll) {
  const options = Object.entries(STATUSES).map(([key, item]) => `<option value="${key}">${item.label}</option>`);
  if (includeAll) options.unshift('<option value="">全部状态</option>');
  return options.join('');
}

function statusChip(status) {
  return `<span class="status-chip ${status}"><span class="status-dot"></span>${STATUSES[status].label}</span>`;
}

function dueTone(task) {
  if (!task.due || task.status === 'done') return '';
  const days = daysBetween(today, task.due);
  if (days < 0) return 'late';
  return days <= 3 ? 'soon' : '';
}

function showRoute() {
  const next = location.hash === '#editor' ? 'editor' : 'dashboard';
  if (view === next) return;
  const previous = view;
  view = next;
  for (const page of ['dashboard', 'editor']) {
    $(`#${page}`).hidden = page !== view;
    if (page === view) $(`#nav-${page}`).setAttribute('aria-current', 'page');
    else $(`#nav-${page}`).removeAttribute('aria-current');
  }
  if (view === 'dashboard') renderDashboard();
  else {
    activeKey ??= sortedEditorTasks()[0]?.id ?? null;
    renderEditor();
  }
  if (previous) {
    $(`#${view}`).focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
}

function openEditor(key, focus = false) {
  activeKey = key;
  if (view !== 'editor') {
    location.hash = 'editor';
    showRoute();
  } else {
    renderEditor();
  }
  if (focus) form.elements.title.focus();
  else if (matchMedia('(max-width: 680px)').matches) $('#editor-paper').scrollIntoView({ block: 'nearest' });
}

function renderDataMenu() {
  $('#remove-demo').hidden = !tasks.some(task => task.demo);
  $('#load-demo').hidden = tasks.length > 0;
  $('#demo-badge').hidden = !tasks.length || tasks.some(task => !task.demo);
}

function renderDashboard() {
  renderDataMenu();
  const date = $('#today-label');
  date.dateTime = today;
  date.textContent = fullDate.format(asDate(today));

  const active = tasks.filter(task => task.status !== 'done');
  const urgent = active.filter(task => task.due && daysBetween(today, task.due) <= 3);
  const rows = [
    ['待处理', active.length, '未结束的事项', 'all', 'note'],
    ['临近截止', urgent.length, '逾期或三天内到期', 'urgent', 'clock'],
    ['等待中', active.filter(task => task.status === 'waiting').length, '等待回复或条件具备', 'wait', 'pause'],
    ['已结束', tasks.length - active.length, '已完成归档', 'done', 'check'],
  ];
  $('#stats').innerHTML = rows.map(([label, count, hint, color, icon]) => `<div class="stat ${color}">
    <span class="stat-icon" aria-hidden="true"><i class="icon icon-${icon}"></i></span>
    <div><div class="stat-label">${label}</div><strong>${count}</strong><div class="stat-hint">${hint}</div></div>
  </div>`).join('');
  renderPriority();
  renderPlanning();
}

function renderPriority() {
  const { ready, followUp } = nextActions(tasks, today);
  const toggle = $('#toggle-ranking');
  toggle.hidden = ready.length <= 3;
  toggle.setAttribute('aria-expanded', String(expanded && ready.length > 3));
  toggle.textContent = expanded ? '收起排序' : '查看完整排序';
  const cards = $('#priority-cards');
  cards.innerHTML = ready.length ? ready.slice(0, expanded ? ready.length : 3).map((task, index) => `
    <button type="button" class="priority-card" data-edit="${escape(task.id)}">
      <span class="priority-card-top"><span class="rank-number${index === 0 ? ' first' : ''}">${String(index + 1).padStart(2, '0')}</span>
        <span class="due-text ${dueTone(task)}"><i class="icon icon-clock" aria-hidden="true"></i>${dueLabel(task.due, today)}</span></span>
      <strong class="priority-card-title">${escape(task.title)}</strong>
      <span class="priority-card-note">${escape(task.progress)}</span>
      <span class="priority-card-bottom"><span>${statusChip(task.status)} <span class="importance-label">重要程度${IMPORTANCE[task.importance].label}</span></span><span class="priority-score" title="排序分数">${urgency(task, today)} 分</span></span>
    </button>`).join('') : '<div class="empty-message">当前没有可以推进的事项。</div>';

  const follow = $('#follow-up');
  follow.hidden = !followUp.length;
  follow.innerHTML = followUp.length ? `<div class="follow-title"><i class="icon icon-pause" aria-hidden="true"></i><strong>等待跟进</strong><span class="counter">${followUp.length}</span></div>
    <div class="follow-items">${followUp.map(task => {
      const reason = task.followUp && task.followUp <= today ? (task.followUp === today ? '今天跟进' : '跟进已到期') : dueLabel(task.due, today);
      return `<button type="button" data-edit="${escape(task.id)}"><span>${escape(task.title)}</span><small>${reason}</small></button>`;
    }).join('')}</div>` : '';
}

function renderPlanning() {
  const values = Object.fromEntries(new FormData(filters));
  const listed = filterTasks(tasks, values, today);
  $('#clear-filters').hidden = !Object.values(values).some(value => value);
  $('#filter-count').textContent = `显示 ${listed.length} / ${tasks.length} 项`;
  for (const button of $$('[data-planning]')) button.setAttribute('aria-pressed', String(button.dataset.planning === planning));
  $('#board').hidden = planning !== 'board';
  $('#gantt').hidden = planning !== 'gantt';
  if (planning === 'board') renderBoard(listed, values.status);
  else renderGantt(listed);
}

function renderBoard(listed, statusFilter) {
  const board = $('#board');
  if (!listed.length && (!tasks.length || Object.values(Object.fromEntries(new FormData(filters))).some(Boolean))) {
    board.innerHTML = '<div class="empty-message">没有符合条件的事项。</div>';
    return;
  }
  const ordered = rankTasks(listed, today);
  const lanes = Object.entries(STATUSES).filter(([status]) => !statusFilter || statusFilter === status);
  board.innerHTML = lanes.map(([status, info]) => {
    const items = ordered.filter(task => task.status === status);
    return `<section class="lane ${status}" data-lane="${status}" aria-label="${info.label}">
      <header class="lane-heading"><h3><span class="status-dot"></span>${info.label}</h3><span class="counter">${items.length}</span></header>
      <div class="lane-cards">${items.map(task => `<button type="button" class="board-card" data-edit="${escape(task.id)}" draggable="true">
        <strong>${escape(task.title)}</strong><span class="board-summary">${escape(task.summary)}</span>
        <span class="board-card-meta"><span class="due-text ${dueTone(task)}">${task.due ? shortDate(task.due) : '未排期'}</span>${task.importance === 'high' ? '<span class="high-importance">高重要</span>' : ''}</span>
      </button>`).join('') || '<p class="lane-empty">暂无事项</p>'}</div>
    </section>`;
  }).join('');
}

function renderGantt(listed) {
  const end = addDays(timelineStart, timelineDays - 1);
  const span = daysBetween(timelineStart, end) + 1;
  const current = daysBetween(timelineStart, today);
  const tickStep = timelineDays === 14 ? 1 : timelineDays === 30 ? 3 : 7;
  const tickSize = timelineDays === 14 ? 39 : timelineDays === 30 ? 22 : 11;
  const todayLine = current >= 0 && current < span ? `<span class="today-line" style="--offset:${current}"></span>` : '';
  const entries = listed.map(task => ({ task, schedule: visibleSchedule(task, timelineStart, end) }));
  const visible = entries.filter(({ schedule }) => schedule).sort((a, b) => a.schedule.start.localeCompare(b.schedule.start));
  const unscheduled = entries.filter(({ task }) => !task.start && !task.due);
  const outside = entries.length - visible.length - unscheduled.length;
  const gantt = $('#gantt');
  const focused = gantt.contains(document.activeElement) ? document.activeElement.dataset.gantt : '';
  gantt.innerHTML = `<div class="gantt-toolbar">
    <strong>${timelineStart} 至 ${end}</strong>
    <div><button type="button" class="button button-secondary" data-gantt="prev"${timelineStart === '0001-01-01' ? ' disabled' : ''}>上个周期</button>
      <button type="button" class="button button-secondary" data-gantt="today">今天</button>
      <button type="button" class="button button-secondary" data-gantt="next"${end === '9999-12-31' ? ' disabled' : ''}>下个周期</button>
      <input type="date" data-gantt="date" aria-label="跳至日期" value="${timelineStart}" max="9999-12-31">
      <select data-gantt="span" aria-label="甘特图时间跨度">${[14, 30, 90].map(number => `<option value="${number}"${number === timelineDays ? ' selected' : ''}>${number} 天</option>`).join('')}</select></div>
    </div>
    ${visible.length ? `<div class="gantt-scroll" tabindex="0" aria-label="可横向滚动的事项时间线"><div class="gantt-grid" style="--days:${span};--tick-size:${tickSize}px;--tick-step:${tickStep}">
      <div class="gantt-label gantt-caption">事项</div><div class="gantt-track gantt-caption">${todayLine}${Array.from({ length: Math.ceil(span / tickStep) }, (_, index) => {
        const offset = index * tickStep;
        const key = addDays(timelineStart, offset);
        const [, month, day] = key.split('-');
        return `<time class="gantt-tick${key === today ? ' is-today' : ''}" datetime="${key}" style="--offset:${offset}">${Number(month)}/${Number(day)}</time>`;
      }).join('')}</div>
      ${visible.map(({ task, schedule }) => {
        const range = schedule.start === schedule.end ? shortDate(schedule.start) : `${shortDate(schedule.start)}–${shortDate(schedule.end)}`;
        return `<div class="gantt-label"><button type="button" data-edit="${escape(task.id)}" title="${escape(task.title)}"><span class="status-dot ${task.status}"></span>${escape(task.title)}</button></div>
          <div class="gantt-track">${todayLine}<button type="button" class="gantt-bar ${task.status}" data-edit="${escape(task.id)}" aria-label="${escape(`${task.title}，${range}`)}" title="${escape(`${task.title} · ${schedule.start} 至 ${schedule.end}`)}" style="--offset:${schedule.offset};--length:${schedule.length}">${range}</button></div>`;
      }).join('')}
    </div></div>` : '<div class="empty-message">这个时间段暂无排期事项。</div>'}
    ${outside ? `<p class="gantt-outside muted">另有 ${outside} 项排期在当前时间段之外。</p>` : ''}
    ${unscheduled.length ? `<div class="gantt-unscheduled"><strong>未排期 <span class="counter">${unscheduled.length}</span></strong><div>${unscheduled.map(({ task }) => `<button type="button" data-edit="${escape(task.id)}">${escape(task.title)}</button>`).join('')}</div></div>` : ''}`;
  if (focused) gantt.querySelector(`[data-gantt="${focused}"]`)?.focus({ preventScroll: true });
}

function sortedEditorTasks() {
  return [...tasks].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt) || a.id.localeCompare(b.id));
}

function renderEditorList() {
  const matches = filterTasks(sortedEditorTasks(), { query: $('#editor-search').value, status: $('#editor-status').value }, today);
  $('#list-count').textContent = matches.length;
  $('#item-list').innerHTML = matches.map(task => `<button type="button" class="editor-list-item" data-edit="${escape(task.id)}"${activeKey === task.id ? ' aria-current="true"' : ''}>
    <strong>${escape(task.title)}</strong><span class="editor-list-meta">${statusChip(task.status)}<span class="due-text ${dueTone(task)}">${task.due ? shortDate(task.due) : ''}</span></span>
  </button>`).join('') || '<p class="lane-empty">暂无匹配事项</p>';
}

function renderEditor() {
  renderDataMenu();
  renderEditorList();
  const task = tasks.find(item => item.id === activeKey);
  const draft = drafts.get(activeKey);
  const hasForm = task || draft || activeKey === NEW;
  $('#editor-empty').hidden = Boolean(hasForm);
  form.hidden = !hasForm;
  $('#history').hidden = !task?.history.length;
  if (!hasForm) return;
  const values = draft?.values ?? formValues(task ?? blankTask());
  for (const field of FIELDS) form.elements[field].value = values[field];
  $('#editor-title').textContent = task?.title ?? (activeKey === NEW ? '新建事项' : '已被删除的事项');
  $('#editor-meta').textContent = task ? `更新于 ${formatTimestamp(task.updatedAt)}` : '';
  $('#delete-item').hidden = !task;
  $('#form-error').hidden = true;
  updateEditorControls();
  $('#history-list').innerHTML = (task?.history ?? []).map(entry => `<li><div class="history-meta">
    <span>${escape(entry.at ? formatTimestamp(entry.at) : '历史记录')}</span>${entry.action ? `<strong>${escape(entry.action)}</strong>` : ''}</div>
    <p>${escape(entry.text)}</p></li>`).join('');
}

function formatTimestamp(value) {
  if (validDate(value)) return value;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? '日期未知' : timestampFormat.format(date);
}

function updateEditorControls() {
  const isWaiting = form.elements.status.value === 'waiting';
  const isRecurring = form.elements.status.value === 'recurring';
  $('#waiting-fields').hidden = !isWaiting;
  form.elements.followUp.disabled = !isWaiting;
  $('#recurring-fields').hidden = !isRecurring;
  form.elements.repeatDays.disabled = !isRecurring;
  $('#complete-cycle').hidden = !isRecurring || !form.elements.due.value || !form.elements.repeatDays.value;
  const dirty = drafts.has(activeKey);
  $('#editor-state').textContent = dirty ? '未保存' : activeKey === NEW ? '草稿' : '已保存';
  $('#editor-state').classList.toggle('unsaved', dirty);
  $('#discard-draft').hidden = !dirty;
}

function readEditor() {
  return Object.fromEntries(FIELDS.map(field => [field, form.elements[field].disabled ? '' : form.elements[field].value]));
}

function updateDraft() {
  const task = tasks.find(item => item.id === activeKey);
  const draft = drafts.get(activeKey);
  updateEditorControls();
  const values = readEditor();
  const baseline = draft?.baseline ?? formValues(task ?? blankTask());
  if (FIELDS.some(field => values[field] !== baseline[field])) {
    drafts.set(activeKey, { values, baseline, baseVersion: draft?.baseVersion ?? task?.updatedAt });
  } else {
    drafts.delete(activeKey);
  }
  $('#form-error').hidden = true;
  updateEditorControls();
}

function submitEditor(event) {
  event.preventDefault();
  const key = activeKey;
  const values = readEditor();
  const baseVersion = drafts.get(key)?.baseVersion ?? tasks.find(item => item.id === key)?.updatedAt;
  try {
    let saved;
    changeTasks(latest => {
      const previous = latest.find(item => item.id === key);
      if (key !== NEW && (!previous || previous.updatedAt !== baseVersion)) throw new Error('另一个标签页已修改此事项。请先复制未保存内容，再取消修改以读取最新版本。');
      saved = saveTask(values, previous, { cycle: event.submitter?.value === 'cycle', today });
      return previous ? latest.map(item => item.id === key ? saved : item) : [saved, ...latest];
    });
    drafts.delete(key);
    activeKey = saved.id;
    renderEditor();
    toast(event.submitter?.value === 'cycle' ? `已完成本轮，下次截止 ${saved.due}` : '事项已保存');
  } catch (error) {
    const message = $('#form-error');
    message.textContent = error.message || '保存失败，请检查浏览器存储。';
    message.hidden = false;
  }
}

async function deleteItem() {
  const task = tasks.find(item => item.id === activeKey);
  if (!task || !await confirmAction('删除事项', `将删除「${task.title}」及其进展记录。`, '删除事项')) return;
  try {
    changeTasks(latest => {
      const current = latest.find(item => item.id === task.id);
      if (current && current.updatedAt !== task.updatedAt) throw new Error('事项已在其他标签页更新，请重新查看。');
      return latest.filter(item => item.id !== task.id);
    });
    drafts.delete(task.id);
    activeKey = sortedEditorTasks()[0]?.id ?? null;
    renderEditor();
    toast('事项已删除');
  } catch (error) {
    toast(error.message || '删除失败', true);
  }
}

async function importFile(file) {
  if (!file) return;
  try {
    if (file.size > 5_000_000) throw new Error('导入文件不能超过 5 MB。');
    const source = await file.text();
    const isBackup = /\.json$/i.test(file.name);
    const incoming = isBackup ? readBackup(source.replace(/^\uFEFF/, '')) : parseMarkdown(source);
    let added = 0;
    changeTasks(latest => {
      const ids = new Set(latest.map(task => task.id));
      const titles = new Set(latest.filter(task => !task.demo).map(task => task.title.toLocaleLowerCase()));
      const merged = [...latest];
      for (const task of incoming) {
        const title = task.title.toLocaleLowerCase();
        if (ids.has(task.id) || (!isBackup && titles.has(title))) continue;
        merged.push(task);
        ids.add(task.id);
        titles.add(title);
        added++;
      }
      return merged;
    });
    if (view === 'editor') {
      activeKey ??= sortedEditorTasks()[0]?.id ?? null;
      renderEditor();
    } else renderDashboard();
    const skipped = incoming.length - added;
    toast(`已导入 ${added} 项${skipped ? `，跳过 ${skipped} 项重复记录` : ''}`);
  } catch (error) {
    toast(error instanceof SyntaxError ? 'JSON 格式有误，请检查备份文件。' : error.message, true);
  } finally {
    $('#import-file').value = '';
  }
}

function exportBackup() {
  const payload = JSON.stringify({ version: 1, tasks }, null, 2);
  const url = URL.createObjectURL(new Blob([payload], { type: 'application/json' }));
  const download = document.createElement('a');
  download.href = url;
  download.download = `daily-backup-${today}.json`;
  download.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function updateVisibleView() {
  if (view === 'dashboard') renderDashboard();
  else renderEditor();
}

function refreshToday() {
  const current = todayKey();
  if (current === today) return;
  if (timelineStart === addDays(today, -5)) timelineStart = addDays(current, -5);
  today = current;
  if (view === 'dashboard') renderDashboard();
  else renderEditorList();
}

$('#board-status').innerHTML = statusOptions(true);
$('#editor-status').innerHTML = statusOptions(true);
$('#item-status').innerHTML = statusOptions(false);
initializeStorage();
showRoute();

window.addEventListener('hashchange', showRoute);
window.addEventListener('focus', refreshToday);
window.addEventListener('storage', event => {
  if (event.key !== STORAGE_KEY) return;
  try {
    tasks = readStorage() ?? [];
    if (activeKey !== NEW && !drafts.has(activeKey) && !tasks.some(task => task.id === activeKey)) activeKey = sortedEditorTasks()[0]?.id ?? null;
    updateVisibleView();
  } catch {
    toast('无法读取另一个标签页的更新。', true);
  }
});
window.addEventListener('beforeunload', event => {
  if (drafts.size) {
    event.preventDefault();
    event.returnValue = '';
  }
});
setInterval(refreshToday, 60_000);

document.addEventListener('click', event => {
  const edit = event.target.closest('[data-edit]');
  if (edit) openEditor(edit.dataset.edit);
  if (event.target.closest('[data-new]')) openEditor(NEW, true);
  if (!event.target.closest('#data-menu')) $('#data-menu').open = false;
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') $('#data-menu').open = false;
  if (view === 'editor' && !form.hidden && !$('#confirm-dialog').open && (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 's') {
    event.preventDefault();
    form.requestSubmit(form.querySelector('[value="save"]'));
  }
});

$('#toggle-ranking').addEventListener('click', () => { expanded = !expanded; renderPriority(); });
for (const button of $$('[data-planning]')) button.addEventListener('click', () => { planning = button.dataset.planning; renderPlanning(); });
filters.addEventListener('input', renderPlanning);
filters.addEventListener('submit', event => event.preventDefault());
filters.addEventListener('reset', () => requestAnimationFrame(renderPlanning));
$('#editor-search').addEventListener('input', renderEditorList);
$('#editor-status').addEventListener('change', renderEditorList);
form.addEventListener('input', updateDraft);
form.addEventListener('submit', submitEditor);
$('#delete-item').addEventListener('click', deleteItem);
$('#discard-draft').addEventListener('click', () => { drafts.delete(activeKey); renderEditor(); });

$('#gantt').addEventListener('click', event => {
  const action = event.target.closest('button[data-gantt]')?.dataset.gantt;
  if (!action) return;
  if (action === 'today') timelineStart = addDays(today, -5);
  else timelineStart = addDays(timelineStart, timelineDays * (action === 'prev' ? -1 : 1));
  renderPlanning();
});
$('#gantt').addEventListener('change', event => {
  const { value, dataset: { gantt } } = event.target;
  if (gantt === 'date' && validDate(value)) timelineStart = value;
  if (gantt === 'span') timelineDays = Number(value);
  renderPlanning();
});

const board = $('#board');
board.addEventListener('dragstart', event => {
  const card = event.target.closest('.board-card');
  if (!card) return;
  draggedId = card.dataset.edit;
  event.dataTransfer.setData('text/plain', 'daily-task');
  event.dataTransfer.effectAllowed = 'move';
});
board.addEventListener('dragover', event => {
  const lane = event.target.closest('[data-lane]');
  if (!draggedId || !lane) return;
  event.preventDefault();
  event.dataTransfer.dropEffect = 'move';
  for (const item of $$('.lane')) item.classList.toggle('drop-ready', lane === item);
});
board.addEventListener('dragleave', event => {
  const lane = event.target.closest('[data-lane]');
  if (lane && !lane.contains(event.relatedTarget)) lane.classList.remove('drop-ready');
});
board.addEventListener('dragend', clearDrag);
board.addEventListener('drop', event => {
  const lane = event.target.closest('[data-lane]');
  if (!draggedId || !lane) return;
  event.preventDefault();
  const id = draggedId;
  clearDrag();
  const status = lane.dataset.lane;
  if (tasks.find(task => task.id === id)?.status === status) return;
  try {
    changeTasks(latest => latest.map(task => task.id === id ? saveTask({ ...task, status,
      followUp: status === 'waiting' ? task.followUp : '', repeatDays: status === 'recurring' ? task.repeatDays : '',
    }, task) : task));
    renderDashboard();
    toast(`已移到「${STATUSES[status].label}」`);
  } catch (error) {
    toast(error.message || '状态变更失败', true);
  }
});

function clearDrag() {
  draggedId = '';
  for (const lane of $$('.drop-ready')) lane.classList.remove('drop-ready');
}

function beginImport() {
  $('#data-menu').open = false;
  $('#import-file').click();
}

$('#import-button').addEventListener('click', beginImport);
$('#demo-badge').addEventListener('click', beginImport);
$('#import-file').addEventListener('change', event => importFile(event.target.files[0]));
$('#export-button').addEventListener('click', () => { $('#data-menu').open = false; exportBackup(); });
$('#remove-demo').addEventListener('click', async () => {
  $('#data-menu').open = false;
  if (!await confirmAction('移除演示事项', '将删除尚未编辑的演示事项。', '移除演示')) return;
  try {
    changeTasks(latest => latest.filter(task => !task.demo));
    if (activeKey !== NEW && !drafts.has(activeKey) && !tasks.some(task => task.id === activeKey)) activeKey = sortedEditorTasks()[0]?.id ?? null;
    updateVisibleView();
    toast('已移除演示事项');
  } catch (error) {
    toast(error.message || '移除失败', true);
  }
});
$('#load-demo').addEventListener('click', () => {
  $('#data-menu').open = false;
  try {
    changeTasks(latest => latest.length ? latest : makeDemo(today));
    updateVisibleView();
    toast('已载入演示事项');
  } catch (error) {
    toast(error.message || '载入失败', true);
  }
});
