export const STATUSES = {
  pending: { label: '待推进', hint: '有可执行的下一步' },
  recurring: { label: '循环', hint: '按周期执行' },
  waiting: { label: '等待', hint: '依赖外部条件或回复' },
  winding: { label: '拟结束', hint: '观察一段时间后归档' },
  done: { label: '结束', hint: '已完成归档' },
};

export const IMPORTANCE = {
  high: { label: '高', points: 24 },
  normal: { label: '中', points: 12 },
  low: { label: '低', points: 0 },
};

export const STORAGE_KEY = 'daily-workbench:v1';
export const FIELDS = ['title', 'status', 'importance', 'start', 'due', 'followUp', 'repeatDays', 'summary', 'progress'];
const MIN_DATE = '0001-01-01';
const MAX_DATE = '9999-12-31';
const DAY = 86_400_000;

export function todayKey(now = new Date()) {
  const year = String(now.getFullYear()).padStart(4, '0');
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function dayTime(date) {
  return Date.parse(`${date}T00:00:00Z`);
}

export function validDate(date) {
  if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date) || date < MIN_DATE) return false;
  const timestamp = dayTime(date);
  return Number.isFinite(timestamp) && new Date(timestamp).toISOString().slice(0, 10) === date;
}

export function addDays(date, days) {
  const timestamp = dayTime(date) + days * DAY;
  const bounded = Math.min(dayTime(MAX_DATE), Math.max(dayTime(MIN_DATE), timestamp));
  return new Date(bounded).toISOString().slice(0, 10);
}

export function daysBetween(start, end) {
  return (dayTime(end) - dayTime(start)) / DAY;
}

export function blankTask() {
  return { title: '', status: 'pending', importance: 'normal', start: '', due: '', followUp: '', repeatDays: '', summary: '', progress: '' };
}

export function formValues(task) {
  return Object.fromEntries(FIELDS.map(field => [field, String(task[field] ?? '')]));
}

export function validate(fields) {
  const task = formValues(fields);
  task.title = task.title.trim();
  task.summary = task.summary.trim();
  task.progress = task.progress.trim();
  if (!task.title || !task.summary || !task.progress) throw new Error('请填写标题、摘要和最新进展。');
  if (task.title.length > 120 || task.summary.length > 1000 || task.progress.length > 6000) throw new Error('标题最多 120 字，摘要最多 1000 字，进展最多 6000 字。');
  if (!Object.hasOwn(STATUSES, task.status) || !Object.hasOwn(IMPORTANCE, task.importance)) throw new Error('状态或重要程度无效。');
  if (['start', 'due', 'followUp'].some(field => task[field] && !validDate(task[field]))) throw new Error('请填写有效日期。');
  if (task.start && task.due && task.start > task.due) throw new Error('截止日期必须等于或晚于开始日期。');
  if (task.repeatDays && (!/^\d+$/.test(task.repeatDays) || Number(task.repeatDays) < 1 || Number(task.repeatDays) > 365)) {
    throw new Error('重复间隔请输入 1 到 365 之间的整数。');
  }
  return task;
}

function taskId() {
  return globalThis.crypto.randomUUID?.() ?? Array.from(globalThis.crypto.getRandomValues(new Uint32Array(4)), part => part.toString(36)).join('-');
}

export function saveTask(fields, previous, { timestamp = new Date().toISOString(), cycle = false, today = todayKey() } = {}) {
  const values = validate(fields);
  let action = previous ? '' : '创建事项';
  if (previous && previous.status !== values.status) action = `${STATUSES[previous.status].label} → ${STATUSES[values.status].label}`;
  if (cycle) {
    if (values.status !== 'recurring' || !values.due || !values.repeatDays) throw new Error('请先设置循环事项的截止日期和重复间隔。');
    const interval = Number(values.repeatDays);
    const cycles = Math.max(1, Math.floor(daysBetween(values.due, today) / interval) + 1);
    const nextDue = addDays(values.due, interval * cycles);
    if (nextDue === values.due || nextDue <= today) throw new Error('下一轮日期超出可用范围。');
    if (values.start) values.start = addDays(values.start, daysBetween(values.due, nextDue));
    values.due = nextDue;
    action = `完成本轮，下次截止 ${nextDue}`;
  }
  const history = [...(previous?.history ?? [])];
  if (action || values.progress !== previous?.progress) history.unshift({ at: timestamp, action, text: values.progress });
  return { ...values, id: previous?.id ?? taskId(), createdAt: previous?.createdAt ?? timestamp, updatedAt: timestamp, demo: false, history };
}

export function dueLabel(due, today) {
  if (!due) return '无截止日期';
  const days = daysBetween(today, due);
  if (days < 0) return `逾期 ${-days} 天`;
  if (days === 0) return '今天截止';
  if (days === 1) return '明天截止';
  return `${days} 天后截止`;
}

export function urgency(task, today) {
  const days = task.due ? daysBetween(today, task.due) : Infinity;
  const rules = [[0, 90], [1, 75], [3, 55], [7, 35], [14, 18]];
  const timePoints = days < 0 ? 100 + Math.min(-days, 14) : (rules.find(([limit]) => days <= limit)?.[1] ?? 0);
  const statusPoints = { pending: 10, recurring: 6 }[task.status] ?? 0;
  return timePoints + statusPoints + IMPORTANCE[task.importance].points;
}

export function rankTasks(tasks, today) {
  return [...tasks].sort((a, b) => urgency(b, today) - urgency(a, today)
    || (a.due || '9999-12-31').localeCompare(b.due || '9999-12-31')
    || b.updatedAt.localeCompare(a.updatedAt)
    || a.id.localeCompare(b.id));
}

export function nextActions(tasks, today) {
  const ready = tasks.filter(task => !['waiting', 'done'].includes(task.status)
    && (!task.start || task.start <= today || (task.due && daysBetween(today, task.due) <= 3)));
  const followUp = tasks.filter(task => task.status === 'waiting'
    && ((task.followUp && task.followUp <= today) || (task.due && daysBetween(today, task.due) <= 3)));
  return { ready: rankTasks(ready, today), followUp: rankTasks(followUp, today) };
}

export function filterTasks(tasks, filters, today) {
  const query = (filters.query ?? '').trim().toLocaleLowerCase();
  const dueRules = {
    soon: days => days >= 0 && days <= 3,
    week: days => days >= 0 && days <= 7,
    overdue: days => days < 0,
    undated: days => days === Infinity,
  };
  return tasks.filter(task => {
    const days = task.due ? daysBetween(today, task.due) : Infinity;
    return (!query || [task.title, task.summary, task.progress].some(value => value.toLocaleLowerCase().includes(query)))
      && (!filters.status || task.status === filters.status)
      && (!filters.importance || task.importance === filters.importance)
      && (!filters.due || (filters.due === 'undated' || task.status !== 'done') && dueRules[filters.due](days));
  });
}

export function visibleSchedule(task, firstDay, lastDay) {
  const start = task.start || task.due;
  const end = task.due || task.start;
  if (!start || start > lastDay || end < firstDay) return null;
  return {
    offset: Math.max(0, daysBetween(firstDay, start)),
    length: daysBetween(start < firstDay ? firstDay : start, end > lastDay ? lastDay : end) + 1,
    start,
    end,
  };
}

export function makeDemo(today = todayKey()) {
  const tasks = [
    ['提交项目评审材料', 'pending', 'high', -4, 0, '汇总评审所需材料与关键结论。', '已收齐各方意见，补完预算表后提交评审。'],
    ['核对本月数据报表', 'pending', 'high', -3, -1, '确认月度报表口径一致。', '发现两处口径差异，待与数据团队确认。'],
    ['更新每周工作简报', 'recurring', 'normal', -1, 1, '汇总每周里程碑与风险。', '已整理团队更新，下一步压缩成一页摘要。', '', '7'],
    ['验收新版本关键流程', 'pending', 'normal', 2, 6, '验证上线前的关键用户路径。', '验收清单已准备，测试环境周四开放。'],
    ['等待测试环境开通', 'waiting', 'normal', -2, 4, '等测试环境开放后验证权限。', '申请已提交，今天和管理员确认开放时间。', 0],
    ['确认会议室预订', 'waiting', 'low', -2, 12, '确认培训场地和设备。', '预订已提交，等待行政确认。', 5],
    ['整理交接文档', 'winding', 'low', -6, 7, '留存交接清单与关键联系人。', '文档已交接，观察一周再归档。'],
    ['完成月度复盘', 'done', 'normal', -9, -3, '总结本月进展与改进项。', '复盘材料已确认，改进项已分配。'],
    ['维护团队资料索引', 'recurring', 'low', null, null, '定期整理常用文档链接。', '已清理失效链接，待约定下一轮日期。'],
  ];
  return tasks.map(([title, status, importance, start, due, summary, progress, followUp = '', repeatDays = ''], index) => {
    const values = { title, status, importance, summary, progress, repeatDays,
      start: start === null ? '' : addDays(today, start), due: due === null ? '' : addDays(today, due),
      followUp: followUp === '' ? '' : addDays(today, followUp) };
    const task = saveTask(values, null, { timestamp: new Date().toISOString() });
    return { ...task, id: `demo-${index + 1}`, demo: true };
  });
}

export function parseMarkdown(source) {
  const statusesByLabel = Object.fromEntries(Object.entries(STATUSES).map(([key, value]) => [value.label, key]));
  statusesByLabel.完成 = 'done';
  const statusHeading = /^(?:#{1,6}\s+)?(?:\d+[.)、]\s*)?(.+?)\s*[（(](待推进|循环|等待|拟结束|结束|完成)[）)]\s*$/;
  const listHeading = /^\d+[.)、]\s*(\S.*)$/;
  const entries = [];
  let current;
  for (const line of source.replace(/^\uFEFF/, '').split(/\r?\n/)) {
    const match = line.match(statusHeading);
    const plain = line.match(listHeading);
    if (match || plain) {
      current = { title: (match?.[1] ?? plain[1]).trim(), status: match ? statusesByLabel[match[2]] : 'pending', notes: [] };
      entries.push(current);
    } else if (current && line.trim()) {
      current.notes.push(line.trim());
    }
  }
  if (!entries.length) throw new Error('未识别到事项。请使用“1. 标题（待推进）”或普通的编号列表。');
  const timestamp = new Date().toISOString();
  return entries.map(({ title, status, notes }, index) => {
    const history = notes.map(note => {
      const dated = note.match(/^(\d{4})-?(\d{2})-?(\d{2})\s+(.+)$/);
      const date = dated ? `${dated[1]}-${dated[2]}-${dated[3]}` : '';
      return validDate(date) ? { at: date, text: dated[4], action: '' } : { at: '', text: note, action: '' };
    });
    const summary = history[0]?.text || title;
    const progress = history.at(-1)?.text || '待补充进展。';
    const task = saveTask({ ...blankTask(), title, status, summary, progress }, null, { timestamp });
    return { ...task, updatedAt: new Date(Date.parse(timestamp) - index).toISOString(), history: history.length ? history.reverse() : task.history };
  });
}

export function readBackup(source) {
  const data = JSON.parse(source);
  if (data?.version !== 1 || !Array.isArray(data.tasks)) throw new Error('请选择 Daily 导出的 JSON 备份。');
  return data.tasks.map(task => {
    if (!task || typeof task.id !== 'string' || !task.id || typeof task.updatedAt !== 'string'
      || !Array.isArray(task.history) || task.history.some(entry => !entry || typeof entry.text !== 'string')) throw new Error('备份中的事项格式有误。');
    const history = task.history.map(entry => ({ at: String(entry.at ?? ''), text: entry.text, action: String(entry.action ?? '') }));
    return { ...validate(task), id: task.id, createdAt: String(task.createdAt ?? task.updatedAt), updatedAt: task.updatedAt, demo: task.demo === true, history };
  });
}
