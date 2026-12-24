// Knowledge-base evaluation: question catalog, document previews and recorded model answers.
(() => {
  'use strict';

  const section = document.getElementById('evaluation');
  if (!section) return;
  const byId = id => document.getElementById(id);

  function setupTheme() {
    const button = byId('theme');
    if (!button) return;
    const key = 'workbench.hub.v1';
    let saved = {};
    try { saved = JSON.parse(localStorage.getItem(key)) || {}; } catch {}
    let dark = typeof saved.dark === 'boolean' ? saved.dark : matchMedia('(prefers-color-scheme:dark)').matches;
    const apply = () => {
      document.documentElement.classList.toggle('dark', dark);
      const use = button.querySelector('use');
      if (use) use.setAttribute('href', dark ? '#sun' : '#moon');
      button.title = button.ariaLabel = dark ? '切换至浅色模式' : '切换至深色模式';
    };
    apply();
    button.onclick = () => {
      dark = !dark;
      apply();
      try {
        const latest = JSON.parse(localStorage.getItem(key)) || {};
        latest.dark = dark;
        localStorage.setItem(key, JSON.stringify(latest));
      } catch {}
    };
  }

  setupTheme();
  section.hidden = false;

  const SVG = 'http://www.w3.org/2000/svg';
  const VERDICTS = Object.freeze({
    correct: { label: '正确', cls: 'good' },
    partial: { label: '部分正确', cls: 'partial' },
    incorrect: { label: '错误', cls: 'bad' },
    unrated: { label: '未评', cls: 'neutral' }
  });
  const state = {
    catalog: null,
    questions: [],
    questionById: new Map(),
    questionDocId: new Map(),
    previewManifest: null,
    previewError: '',
    previewDocId: '',
    previewPage: 0,
    runs: [],
    recordsError: '',
    selectedRun: '',
    openDocs: new Set(),
    tab: 'catalog'
  };
  let loadTicket = 0;

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function icon(name, className) {
    const svg = document.createElementNS(SVG, 'svg');
    svg.setAttribute('class', 'i' + (className ? ' ' + className : ''));
    svg.setAttribute('aria-hidden', 'true');
    const use = document.createElementNS(SVG, 'use');
    use.setAttribute('href', '#' + name);
    svg.append(use);
    return svg;
  }

  function chevron() {
    return icon('down', 'eval-chevron');
  }

  function normalize(text) {
    return String(text).normalize('NFKC').toLowerCase().replace(/\s+/g, '');
  }

  function errorMessage(error) {
    return error instanceof Error ? error.message : String(error);
  }

  async function requestJson(path) {
    const response = await fetch(path, {
      cache: 'no-store',
      credentials: 'omit',
      headers: { Accept: 'application/json' }
    });
    if (!response.ok) {
      let detail = '';
      try {
        const body = await response.json();
        if (body && typeof body.error === 'string') detail = body.error;
      } catch {}
      throw new Error(detail || `请求失败（HTTP ${response.status}）`);
    }
    try {
      return await response.json();
    } catch {
      throw new Error('返回的内容不是有效 JSON');
    }
  }

  function requiredText(value, message) {
    if (typeof value !== 'string' || !value.trim()) throw new Error(message);
    return value.trim();
  }

  function validateCatalog(data) {
    if (!data || data.schemaVersion !== 1) throw new Error('题目目录版本不受支持');
    requiredText(data.title, '题目目录缺少标题');
    requiredText(data.date, '题目目录缺少日期');
    if (!Array.isArray(data.documents) || !data.documents.length) {
      throw new Error('题目目录中没有文档');
    }
    const docIds = new Set();
    const questionIds = new Set();
    for (const doc of data.documents) {
      if (!doc || typeof doc !== 'object') throw new Error('题目目录中文档格式有误');
      const docId = requiredText(doc.id, '题目目录中文档编号为空');
      requiredText(doc.title, `文档 ${docId} 缺少标题`);
      if (docIds.has(docId)) throw new Error(`文档编号重复：${docId}`);
      docIds.add(docId);
      if (!Array.isArray(doc.questions) || !doc.questions.length) {
        throw new Error(`文档 ${docId} 下没有题目`);
      }
      for (const question of doc.questions) {
        if (!question || typeof question !== 'object') throw new Error(`文档 ${docId} 中有格式错误的题目`);
        const qid = requiredText(question.id, `文档 ${docId} 中有题目缺少编号`);
        if (questionIds.has(qid)) throw new Error(`题目编号重复：${qid}`);
        questionIds.add(qid);
        requiredText(question.question, `题目 ${qid} 缺少问题`);
        requiredText(question.answer, `题目 ${qid} 缺少参考答案`);
        requiredText(question.evidence, `题目 ${qid} 缺少依据位置`);
        if (question.quote != null && typeof question.quote !== 'string') {
          throw new Error(`题目 ${qid} 的原文摘录应为文本`);
        }
        if (question.extras != null && !Array.isArray(question.extras)) {
          throw new Error(`题目 ${qid} 的补充字段应为列表`);
        }
      }
    }
    return data;
  }

  function displayTitle(title) {
    return String(title).replace(/\s*Bench(?:[\s-]*v?\d+(?:\.\d+)?)?\s*$/i, '').trim() || String(title);
  }

  function validatePreviews(data) {
    if (!data || data.schemaVersion !== 1 ||
        !data.documents || typeof data.documents !== 'object' || Array.isArray(data.documents)) {
      throw new Error('文档预览清单格式有误');
    }
    for (const [docId, document] of Object.entries(data.documents)) {
      if (!document || !Array.isArray(document.pages) || !document.pages.length) {
        throw new Error(`文档 ${docId} 的预览清单格式有误`);
      }
      for (const page of document.pages) {
        if (!page || typeof page.file !== 'string' ||
            !/^[A-Za-z0-9_-]+\/page-\d{3}\.jpg$/.test(page.file)) {
          throw new Error(`文档 ${docId} 的预览文件路径有误`);
        }
        if (!Number.isFinite(page.width) || !Number.isFinite(page.height)) {
          throw new Error(`文档 ${docId} 的预览图片尺寸有误`);
        }
      }
    }
    return data;
  }

  function validateRecords(data) {
    if (!data || data.schemaVersion !== 1 || !Array.isArray(data.runs)) {
      throw new Error('评测记录需要 schemaVersion: 1 和 runs 数组');
    }
    const runIds = new Set();
    return data.runs.map((run, index) => {
      const prefix = `第 ${index + 1} 轮记录：`;
      if (!run || typeof run !== 'object' || Array.isArray(run)) throw new Error(prefix + '格式有误');
      const id = requiredText(run.id, prefix + '缺少 id');
      if (runIds.has(id)) throw new Error(prefix + 'id 重复：' + id);
      runIds.add(id);
      const model = requiredText(run.model, prefix + '缺少 model');
      if (typeof run.date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(run.date)) {
        throw new Error(prefix + 'date 应为 YYYY-MM-DD');
      }
      for (const key of ['name', 'note', 'summary']) {
        if (run[key] != null && typeof run[key] !== 'string') {
          throw new Error(prefix + key + ' 应为文本');
        }
      }
      let metrics = [];
      if (run.metrics != null) {
        if (!Array.isArray(run.metrics)) throw new Error(prefix + 'metrics 应为数组');
        metrics = run.metrics.map((metric, metricIndex) => {
          const where = prefix + `metrics 第 ${metricIndex + 1} 项：`;
          if (!metric || typeof metric !== 'object' || Array.isArray(metric)) {
            throw new Error(where + '格式有误');
          }
          const label = requiredText(metric.label, where + '缺少 label');
          if (typeof metric.value !== 'string' && typeof metric.value !== 'number') {
            throw new Error(where + 'value 应为文本或数字');
          }
          const value = String(metric.value).trim();
          if (!value) throw new Error(where + 'value 为空');
          return { label, value };
        });
      }
      const rawAnswers = run.answers == null ? {} : run.answers;
      if (typeof rawAnswers !== 'object' || Array.isArray(rawAnswers)) {
        throw new Error(prefix + 'answers 应为以题号为键的对象');
      }
      const answers = {};
      for (const [qid, entry] of Object.entries(rawAnswers)) {
        const where = prefix + qid + '：';
        if (!entry || typeof entry !== 'object' || Array.isArray(entry)) {
          throw new Error(where + '格式有误');
        }
        if (typeof entry.answer !== 'string' || !entry.answer.trim()) {
          throw new Error(where + '缺少 answer');
        }
        const verdict = entry.verdict == null || entry.verdict === '' ? 'unrated' : entry.verdict;
        if (!Object.prototype.hasOwnProperty.call(VERDICTS, verdict)) {
          throw new Error(where + 'verdict 不受支持');
        }
        if (entry.comment != null && typeof entry.comment !== 'string') {
          throw new Error(where + 'comment 应为文本');
        }
        answers[qid] = {
          answer: entry.answer,
          verdict,
          comment: entry.comment || ''
        };
      }
      return {
        id,
        name: run.name || '',
        model,
        date: run.date,
        note: run.note || '',
        summary: run.summary || '',
        metrics,
        answers
      };
    });
  }

  function setLoading() {
    byId('evalLoading').hidden = false;
    byId('evalFailure').hidden = true;
    byId('evalContent').hidden = true;
    byId('evalPanel').setAttribute('aria-busy', 'true');
  }

  function showFailure(error) {
    byId('evalLoading').hidden = true;
    byId('evalContent').hidden = true;
    byId('evalFailure').hidden = false;
    byId('evalFailureText').textContent = errorMessage(error);
    byId('evalPanel').setAttribute('aria-busy', 'false');
  }

  async function loadEvaluation() {
    const ticket = ++loadTicket;
    setLoading();
    let catalog;
    try {
      catalog = validateCatalog(await requestJson('./evaluation/catalog.json'));
    } catch (error) {
      if (ticket === loadTicket) showFailure(error);
      return;
    }
    if (ticket !== loadTicket) return;

    state.catalog = catalog;
    state.questions = [];
    state.questionById = new Map();
    state.questionDocId = new Map();
    for (const doc of catalog.documents) {
      for (const question of doc.questions) {
        state.questions.push(question);
        state.questionById.set(question.id, question);
        state.questionDocId.set(question.id, doc.id);
      }
    }
    state.openDocs = new Set(catalog.documents.length ? [catalog.documents[0].id] : []);

    let runs = [];
    let recordsError = '';
    try {
      runs = validateRecords(await requestJson('./evaluation/records.json'));
    } catch (error) {
      recordsError = errorMessage(error);
    }

    let previewManifest = null;
    let previewError = '';
    try {
      previewManifest = validatePreviews(await requestJson('./evaluation/previews/manifest.json'));
    } catch (error) {
      previewError = errorMessage(error);
    }
    if (ticket !== loadTicket) return;

    state.runs = runs;
    state.recordsError = recordsError;
    state.selectedRun = runs.length ? runs[0].id : '';
    state.previewManifest = previewManifest;
    state.previewError = previewError;
    state.previewDocId = catalog.documents[0]?.id || '';
    state.previewPage = 0;
    byId('evalLoading').hidden = true;
    byId('evalFailure').hidden = true;
    byId('evalContent').hidden = false;
    byId('evalPanel').setAttribute('aria-busy', 'false');
    byId('evalSearch').disabled = false;
    renderSummary();
    renderCatalog();
    renderRuns();
    renderPreview();
    selectTab(state.tab, false);
  }

  function renderSummary() {
    const catalog = state.catalog;
    const answerCount = state.runs.reduce(
      (count, run) => count + Object.keys(run.answers).filter(qid => state.questionById.has(qid)).length,
      0
    );
    byId('evalUpdated').textContent = '题目更新于 ' + catalog.date;
    byId('evalCatalogTitle').textContent = displayTitle(catalog.title);
    byId('evalCatalogCount').textContent = String(state.questions.length);
    byId('evalRunsCount').textContent = String(state.runs.length);

    const status = byId('evalStatus');
    if (state.recordsError) {
      status.textContent = '上次评测时间：读取失败';
      status.className = 'eval-status';
    } else {
      const dates = state.runs.map(run => run.date).sort();
      status.textContent = '上次评测时间：' + (dates.length ? dates[dates.length - 1] : '暂无记录');
      status.className = 'eval-status' + (dates.length ? ' ready' : '');
    }

    const stats = byId('evalStats');
    stats.replaceChildren();
    for (const [value, label] of [
      [state.questions.length, '题目'],
      [catalog.documents.length, '来源文档'],
      [state.runs.length, '评测轮次'],
      [answerCount, '已录入回答']
    ]) {
      const item = el('div', 'eval-stat');
      item.append(el('strong', '', String(value)), el('span', '', label));
      stats.append(item);
    }
  }

  function fieldBlock(label, text, className) {
    const block = el('div', className || 'eval-point');
    block.append(el('span', 'eval-label', label), el('p', '', text));
    return block;
  }

  function questionMatches(doc, question, query) {
    const extras = (question.extras || []).map(extra => `${extra.label} ${extra.text}`).join(' ');
    return normalize([
      doc.id, doc.title, question.id, question.question, question.answer,
      question.evidence, question.quote || '', extras
    ].join(' ')).includes(query);
  }

  function renderQuestion(question, query, docId) {
    const item = el('details', 'eval-question');
    item.open = Boolean(query);
    const head = el('summary', 'eval-q-head');
    head.append(
      el('span', 'eval-question-text', question.question),
      chevron()
    );
    head.addEventListener('click', () => setPreviewDoc(docId));
    const body = el('div', 'eval-q-body');
    body.append(
      fieldBlock('参考答案', question.answer),
      fieldBlock('依据位置', question.evidence)
    );
    for (const extra of question.extras || []) {
      body.append(fieldBlock(extra.label, extra.text));
    }
    if (question.quote) {
      const quote = el('blockquote', 'eval-quote');
      quote.append(el('span', 'eval-label', '原文摘录'), el('p', '', question.quote));
      body.append(quote);
    }
    item.append(head, body);
    return item;
  }

  function renderCatalog() {
    if (!state.catalog) return;
    const search = byId('evalSearch');
    const query = normalize(search.value);
    const docsRoot = byId('evalDocs');
    const fragment = document.createDocumentFragment();
    let shown = 0;
    const visibleDocs = new Set();
    let firstVisible = '';

    for (const doc of state.catalog.documents) {
      const questions = query
        ? doc.questions.filter(question => questionMatches(doc, question, query))
        : doc.questions;
      if (!questions.length) continue;
      shown += questions.length;
      visibleDocs.add(doc.id);
      if (!firstVisible) firstVisible = doc.id;

      const wrapper = el('section', 'eval-doc');
      const card = el('details', 'eval-doc-card');
      card.open = query ? true : state.openDocs.has(doc.id);
      card.addEventListener('toggle', () => {
        if (query) return;
        if (card.open) state.openDocs.add(doc.id);
        else state.openDocs.delete(doc.id);
      });
      const head = el('summary', 'eval-doc-head');
      head.addEventListener('click', () => setPreviewDoc(doc.id));
      const count = questions.length === doc.questions.length
        ? `${doc.questions.length} 题`
        : `${questions.length} / ${doc.questions.length} 题`;
      head.append(
        el('span', 'eval-doc-title', doc.title),
        el('span', 'eval-doc-count', count),
        chevron()
      );
      const list = el('div', 'eval-question-list');
      for (const question of questions) list.append(renderQuestion(question, query, doc.id));
      card.append(head, list);
      wrapper.append(card);
      fragment.append(wrapper);
    }

    docsRoot.replaceChildren();
    docsRoot.append(fragment);
    byId('evalNoResults').hidden = shown !== 0;
    byId('evalSearchCount').textContent = query
      ? `找到 ${shown} / ${state.questions.length} 道题`
      : `共 ${state.questions.length} 道题`;
    if (query && firstVisible && !visibleDocs.has(state.previewDocId)) {
      state.previewDocId = firstVisible;
      state.previewPage = 0;
      renderPreview();
    }
  }

  function runCoverage(run) {
    return state.questions.reduce(
      (count, question) => count + (run.answers[question.id] ? 1 : 0),
      0
    );
  }

  function renderRuns() {
    const root = byId('evalRuns');
    root.replaceChildren();
    if (state.recordsError) {
      const box = el('div', 'eval-empty');
      const badge = el('div', 'eval-empty-icon');
      badge.append(icon('checklist'));
      box.append(
        badge,
        el('strong', '', '评测记录读取失败'),
        el('p', '', state.recordsError),
        el('small', '', '请检查 evaluation/records.json 后刷新页面。')
      );
      root.append(box);
      return;
    }
    if (!state.runs.length) {
      const box = el('div', 'eval-empty');
      const badge = el('div', 'eval-empty-icon');
      badge.append(icon('checklist'));
      box.append(
        badge,
        el('strong', '', '还没有实测记录'),
        el('p', '', `当前 ${state.questions.length} 道题尚未录入模型回答。`),
        el('small', '', '后续评测结果会按模型与评测轮次在这里留档，并与参考答案逐题对照。')
      );
      root.append(box);
      return;
    }

    if (!state.runs.some(run => run.id === state.selectedRun)) state.selectedRun = state.runs[0].id;
    const bar = el('div', 'eval-runbar');
    const label = el('label', '', '评测轮次');
    label.htmlFor = 'evalRunSelect';
    const select = el('select');
    select.id = 'evalRunSelect';
    for (const run of state.runs) {
      const title = run.name || run.model;
      select.add(new Option(`${title} · ${run.date}（已记录 ${runCoverage(run)} / ${state.questions.length} 题）`, run.id));
    }
    select.value = state.selectedRun;
    select.onchange = () => {
      state.selectedRun = select.value;
      renderRunDetail();
    };
    bar.append(label, select);
    const detail = el('div');
    detail.id = 'evalRunDetail';
    root.append(bar, detail);
    renderRunDetail();
  }

  function renderRunDetail() {
    const host = byId('evalRunDetail');
    if (!host) return;
    host.replaceChildren();
    const run = state.runs.find(item => item.id === state.selectedRun);
    if (!run) return;

    const entries = [];
    let unknownIds = [];
    for (const question of state.questions) {
      const entry = run.answers[question.id];
      if (entry) entries.push({ question, entry });
    }
    unknownIds = Object.keys(run.answers).filter(qid => !state.questionById.has(qid));
    const counts = { correct: 0, partial: 0, incorrect: 0, unrated: 0 };
    for (const { entry } of entries) counts[entry.verdict]++;
    const evaluatedCount = counts.correct + counts.partial + counts.incorrect;

    const card = el('article', 'eval-run-card');
    const head = el('div', 'eval-run-head');
    const identity = el('div', 'eval-run-ident');
    identity.append(
      el('span', 'eval-kicker', '评测轮次'),
      el('h3', 'eval-run-name', run.name || run.model),
      el('p', 'eval-run-model', `模型：${run.model} · 评测日期：${run.date}`)
    );
    if (run.note) identity.append(el('p', 'eval-run-note', run.note));

    const metrics = el('div', 'eval-metrics');
    const addMetric = (label, value) => {
      const item = el('div', 'eval-metric');
      item.append(el('span', '', label), el('strong', '', value));
      metrics.append(item);
    };
    addMetric('已记录题目', `${entries.length} / ${state.questions.length}`);
    for (const metric of run.metrics) addMetric(metric.label, metric.value);
    head.append(identity, metrics);
    card.append(head);

    if (run.summary) {
      const summary = el('p', 'eval-run-summary');
      summary.append(el('strong', '', '结果说明：'), document.createTextNode(run.summary));
      card.append(summary);
    }

    if (entries.length || unknownIds.length) {
      const tools = el('div', 'eval-run-tools');
      if (evaluatedCount) {
        for (const [key, label] of [['correct', '正确'], ['partial', '部分正确'], ['incorrect', '错误']]) {
          if (counts[key]) tools.append(el('span', 'eval-chip ' + VERDICTS[key].cls, `${label} ${counts[key]}`));
        }
        if (counts.unrated) tools.append(el('span', 'eval-chip', `未评 ${counts.unrated}`));
      } else if (entries.length) {
        tools.append(el('span', 'eval-chip', '尚未人工判定'));
      }
      if (unknownIds.length) {
        const warning = el('span', 'eval-chip warn', `${unknownIds.length} 条记录不在当前目录`);
        warning.title = '目录中不存在：' + unknownIds.join('、');
        tools.append(warning);
      }
      if (tools.childNodes.length) card.append(tools);
    }

    if (!entries.length) {
      const box = el('div', 'eval-empty compact');
      box.append(
        el('strong', '', '这一轮还没有模型回答'),
        el('p', '', '记录中暂时没有能对应到当前题目目录的回答。')
      );
      card.append(box);
    } else {
      const list = el('div', 'eval-record-list');
      for (const { question, entry } of entries) {
        const item = el('details', 'eval-record');
        const itemHead = el('summary', 'eval-record-head');
        const verdict = VERDICTS[entry.verdict];
        itemHead.append(
          el('span', 'eval-record-question', question.question),
          el('span', 'eval-verdict ' + verdict.cls, verdict.label),
          chevron()
        );
        const questionDocId = state.questionDocId.get(question.id);
        if (questionDocId) itemHead.addEventListener('click', () => setPreviewDoc(questionDocId));
        const body = el('div', 'eval-record-body');
        const modelBlock = el('div', 'eval-record-block eval-model-answer');
        modelBlock.append(
          el('span', 'eval-label', '模型回答'),
          el('div', 'eval-model-text', entry.answer)
        );
        if (entry.comment) {
          const comment = el('p', 'eval-comment');
          comment.append(el('strong', '', '评语：'), document.createTextNode(entry.comment));
          modelBlock.append(comment);
        }
        const reference = el('div', 'eval-record-block eval-reference');
        reference.append(
          el('span', 'eval-label', '参考答案'),
          el('p', '', question.answer)
        );
        if (question.evidence) {
          const evidence = el('p', 'eval-evidence-note');
          evidence.append(el('strong', '', '依据位置：'), document.createTextNode(question.evidence));
          reference.append(evidence);
        }
        body.append(modelBlock, reference);
        item.append(itemHead, body);
        list.append(item);
      }
      card.append(list);
    }
    host.append(card);
  }

  function previewDocument() {
    return state.previewManifest?.documents?.[state.previewDocId] || null;
  }

  function setPreviewDoc(docId) {
    if (!docId || state.previewDocId === docId) return;
    state.previewDocId = docId;
    state.previewPage = 0;
    renderPreview();
  }

  function setPreviewPage(page) {
    const total = previewDocument()?.pages?.length || 0;
    if (!total) return;
    const next = Math.max(0, Math.min(total - 1, page));
    if (next === state.previewPage) return;
    state.previewPage = next;
    renderPreview();
    const stage = byId('evalPreviewStage');
    stage.scrollTop = 0;
    stage.scrollLeft = 0;
  }

  function renderPreview() {
    const doc = state.catalog?.documents.find(item => item.id === state.previewDocId);
    const preview = doc ? previewDocument() : null;
    const title = byId('evalPreviewTitle');
    const image = byId('evalPreviewImage');
    const empty = byId('evalPreviewEmpty');
    const previous = byId('evalPreviewPrev');
    const next = byId('evalPreviewNext');
    const pageInput = byId('evalPreviewPage');
    const total = byId('evalPreviewTotal');
    const open = byId('evalPreviewOpen');
    const stage = byId('evalPreviewStage');
    title.textContent = doc ? doc.title : '文档预览';

    if (!preview || !preview.pages.length) {
      title.removeAttribute('title');
      image.hidden = true;
      image.removeAttribute('src');
      image.dataset.url = '';
      image.alt = '';
      delete image.onload;
      delete image.onerror;
      image.removeAttribute('title');
      stage.classList.remove('landscape');
      empty.hidden = false;
      empty.textContent = state.previewError
        ? '文档预览暂不可用：' + state.previewError
        : '这份文档暂无预览';
      previous.disabled = true;
      next.disabled = true;
      pageInput.disabled = true;
      pageInput.value = '1';
      pageInput.removeAttribute('max');
      total.textContent = '0';
      open.hidden = true;
      open.removeAttribute('href');
      return;
    }

    const count = preview.pages.length;
    state.previewPage = Math.max(0, Math.min(state.previewPage, count - 1));
    const page = preview.pages[state.previewPage];
    const number = state.previewPage + 1;
    const url = './evaluation/previews/' + page.file;
    title.title = doc.title;
    previous.disabled = state.previewPage === 0;
    next.disabled = state.previewPage === count - 1;
    pageInput.disabled = count <= 1;
    pageInput.max = String(count);
    pageInput.value = String(number);
    total.textContent = String(count);
    open.hidden = false;
    open.href = url;
    open.title = `在新窗口查看「${doc.title}」第 ${number} 页`;
    stage.classList.toggle('landscape', page.width > page.height * 1.15);
    image.alt = `${doc.title} 第 ${number} 页`;
    image.title = '点击查看大图';

    if (image.dataset.url !== url) {
      image.dataset.url = url;
      image.hidden = true;
      empty.hidden = false;
      empty.textContent = '正在载入文档预览…';
      image.onload = () => {
        if (image.dataset.url !== url) return;
        image.hidden = false;
        empty.hidden = true;
      };
      image.onerror = () => {
        if (image.dataset.url !== url) return;
        image.hidden = true;
        empty.hidden = false;
        empty.textContent = '这一页的预览加载失败，请稍后重试';
      };
      image.src = url;
    }
  }

  function selectTab(tab, focus) {
    state.tab = tab;
    for (const name of ['catalog', 'runs']) {
      const button = byId(name === 'catalog' ? 'evalTabCatalog' : 'evalTabRuns');
      const selected = name === tab;
      button.setAttribute('aria-selected', String(selected));
      button.tabIndex = selected ? 0 : -1;
      byId(name === 'catalog' ? 'evalCatalog' : 'evalRuns').hidden = !selected;
      if (selected && focus) button.focus();
    }
  }

  function setup() {
    byId('evalRetry').onclick = loadEvaluation;
    byId('evalTabCatalog').onclick = () => selectTab('catalog', false);
    byId('evalTabRuns').onclick = () => selectTab('runs', false);
    const tabs = document.querySelector('.eval-tabs');
    tabs.addEventListener('keydown', event => {
      const ids = ['evalTabCatalog', 'evalTabRuns'];
      const current = ids.indexOf(event.target.id);
      if (current < 0) return;
      let next = null;
      if (event.key === 'ArrowRight') next = (current + 1) % ids.length;
      else if (event.key === 'ArrowLeft') next = (current - 1 + ids.length) % ids.length;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = ids.length - 1;
      if (next === null) return;
      event.preventDefault();
      selectTab(next === 0 ? 'catalog' : 'runs', true);
    });
    byId('evalSearch').addEventListener('input', renderCatalog);
    byId('evalPreviewImage').addEventListener('click', () => byId('evalPreviewOpen').click());
    byId('evalPreviewPrev').onclick = () => setPreviewPage(state.previewPage - 1);
    byId('evalPreviewNext').onclick = () => setPreviewPage(state.previewPage + 1);
    const pageInput = byId('evalPreviewPage');
    const jumpToPage = () => {
      const total = previewDocument()?.pages?.length || 0;
      if (!total) return;
      const value = Number(pageInput.value);
      if (!Number.isInteger(value) || value < 1 || value > total) {
        pageInput.value = String(state.previewPage + 1);
        return;
      }
      if (value - 1 !== state.previewPage) setPreviewPage(value - 1);
    };
    pageInput.addEventListener('change', jumpToPage);
    pageInput.addEventListener('keydown', event => {
      if (event.key !== 'Enter') return;
      event.preventDefault();
      jumpToPage();
      pageInput.blur();
    });
  }

  setup();
  loadEvaluation();
})();
