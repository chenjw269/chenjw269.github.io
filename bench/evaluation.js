// Knowledge-base evaluation: question catalog, document previews and recorded model answers.
(() => {
  'use strict';

  const section = document.getElementById('evaluation');
  if (!section) return;
  const byId = id => document.getElementById(id);
  const isPoc = new URLSearchParams(location.search).get('dataset') === 'poc';
  byId(isPoc ? 'datasetPoc' : 'datasetOffice').setAttribute('aria-current', 'page');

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
  const state = {
    catalog: null,
    questions: [],
    questionById: new Map(),
    questionDocId: new Map(),
    previewManifest: null,
    previewError: '',
    previewDocId: '',
    previewTargets: [],
    previewPage: 0,
    data: null,
    recordsError: '',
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
        if (isPoc) {
          if (typeof question.answer !== 'string' || typeof question.evidence !== 'string' ||
              !Array.isArray(question.origins) || !question.origins.length || !Array.isArray(question.scenes)) {
            throw new Error(`题目 ${qid} 的 POC 字段不完整`);
          }
        } else {
          requiredText(question.answer, `题目 ${qid} 缺少参考答案`);
          requiredText(question.evidence, `题目 ${qid} 缺少依据位置`);
        }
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
      catalog = validateCatalog(await requestJson(isPoc ? './evaluation/poc.json' : './evaluation/catalog.json'));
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
        const extras = question.extras || [];
        // Number in catalog order before filtering. Keep IDs stable for retrieval and deep links.
        question.number = String(state.questions.length + 1).padStart(2, '0');
        question.embeddedFigure = extras.some(x => x.label === '难度' && x.text.includes('插图'));
        question.pages = (extras.find(x => x.label === '预览页')?.text || '1').split('、').map(Number);
        state.questions.push(question);
        state.questionById.set(question.id, question);
        state.questionDocId.set(question.id, doc.id);
      }
    }
    state.openDocs = new Set(catalog.documents.length ? [catalog.documents[0].id] : []);

    let previewManifest = null;
    let previewError = '';
    if (isPoc) {
      try {
        state.data = await loadPocResults(review.model);
        state.recordsError = '';
      } catch (error) {
        state.data = null;
        state.recordsError = errorMessage(error);
      }
    } else {
      try {
        const data = (await requestJson('./evaluation/records.json?v=5')).retrieval;
        if (!data || data.scoring !== 'evidence-points-v5' || data.source !== catalog.sourceSha256 ||
            state.questions.some(q => !Array.isArray(data.results?.[q.id]?.hits))) {
          throw new Error('题库与评测结果版本不一致，请刷新后重试。');
        }
        state.data = data;
        state.recordsError = '';
      } catch (error) {
        state.data = null;
        state.recordsError = errorMessage(error);
      }
    }
    try {
      previewManifest = validatePreviews(await requestJson('./evaluation/previews/manifest.json?v=807c3d78a370'));
    } catch (error) {
      previewError = errorMessage(error);
    }
    if (ticket !== loadTicket) return;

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
    if (!isPoc) renderPreview();
    const [view, qid] = location.hash.slice(1).split('/');
    selectTab(view === 'results' ? 'runs' : 'catalog', false);
    if (view === 'results' && qid) requestReview(qid);
  }

  function renderSummary() {
    const catalog=state.catalog;
    const n=state.questions.length;
    byId('evalUpdated').textContent='题目更新于 '+catalog.date;
    byId('evalCatalogTitle').textContent=displayTitle(catalog.title);
    byId('evalCatalogCount').textContent=String(n);
    byId('evalRunsCount').textContent=state.data?String(n):'0';
    const stats=byId('evalStats');
    stats.replaceChildren();
    for (const [value,label] of [[n,'题目'],[catalog.corpusDocumentCount ?? catalog.documentCount,'文档总数'],
        [state.data?Object.keys(state.data.results).length:0,'已测题目']]) {
      const item=el('div','eval-stat');
      item.append(el('strong','',String(value)),el('span','',label));
      stats.append(item);
    }
  }

  function fieldBlock(label, text, className) {
    const block = el('div', className || 'eval-point');
    block.append(el('span', 'eval-label', label), el('p', '', text));
    return block;
  }

  function pageRanges(pages) {
    const sorted = [...new Set(pages)].sort((a, b) => a - b);
    const ranges = [];
    for (let i = 0; i < sorted.length; i++) {
      const first = sorted[i];
      while (sorted[i + 1] === sorted[i] + 1) i++;
      ranges.push(first === sorted[i] ? first : first + '–' + sorted[i]);
    }
    return '第 ' + ranges.join('、') + ' 页';
  }

  function pocSources(question) {
    const targets = state.previewManifest?.pocTargets?.[question.id];
    if (!targets) return question.evidence || '未核实';
    const lines = question.evidence.split('\n');
    return Object.entries(targets).map(([id, pages]) => {
      const doc = state.previewManifest.documents[id];
      const file = (doc.title || docBy(id).title) + '.' + doc.sourceFormat;
      // Use the same page numbers as the preview. Keep spreadsheet rows and figure captions.
      const details = lines.filter(line => line.startsWith(file + ' · '))
        .map(line => line.slice(file.length + 3).trim())
        .filter(text => !/^第[\d、]+(?:段（含表格）|页)$/.test(text));
      return [file, pageRanges(pages), ...details].join(' · ');
    }).join('\n');
  }

  function questionMatches(doc, question, query) {
    if (query === normalize(question.id)) return true;
    const extras = (question.extras || []).map(extra => `${extra.label} ${extra.text}`).join(' ');
    return normalize([
      doc.id, doc.title, question.number, question.question, question.answer,
      question.evidence, question.quote || '', extras, ...(question.origins || []),
      ...(question.scenes || []), question.answer || question.originalAnswer ? '' : '缺答案', question.evidence ? '' : '缺来源',
      question.originalAnswer || '', question.mode === 'positive' ? '可测所有指标' : question.evidenceStatus || '', question.evidenceNote || '', question.answerSource === 'document' ? '原文补录' : ''
    ].join(' ')).includes(query);
  }

  function renderQuestion(question, query, docId) {
    const item = el('details', 'eval-question');
    item.open = Boolean(query);
    const head = el('summary', 'eval-q-head');
    head.append(
      el('span', 'eval-question-text', question.number+'　'+question.question),
      ...(question.embeddedFigure ? [chip('插图','warn')] : []),
      ...(!question.answer && !question.mode ? [chip('缺答案','warn')] : []),
      ...(!question.evidence && !question.mode ? [chip('缺来源','warn')] : []),
      ...(question.evidenceStatus ? [chip(question.evidenceStatus, 'warn')] : []),
      chevron()
    );
    head.addEventListener('click', () => previewQuestion(docId, question));
    const body = el('div', 'eval-q-body');
    if (isPoc) {
      if (question.mode === 'negative') {
        body.append(fieldBlock('预期结果', '本批材料中未核实到作答依据，不应将无关段落当作依据。'));
        if (question.originalAnswer) body.append(fieldBlock('原表答案（未核实，不计分）', question.originalAnswer));
      } else {
        body.append(fieldBlock('参考答案', question.answer || '未提供'));
      }
      if (question.scenes.length) body.append(fieldBlock('正确场景', question.scenes.join('、')));
      const source = question.mode === 'negative'
        ? fieldBlock('判断依据', question.evidenceNote, 'eval-point eval-evidence')
        : fieldBlock('来源文档', pocSources(question), 'eval-point eval-evidence');
      if (question.evidence && question.evidenceNote) source.append(el('p', '', question.evidenceNote));
      body.append(source);
      item.append(head, body);
      return item;
    }
    const evidence = fieldBlock('原文依据', question.evidence, 'eval-point eval-evidence');
    if (question.quote) {
      evidence.append(el('blockquote', 'eval-quote', question.quote));
    }
    for (const extra of question.extras || []) {
      if (!['难度', '预览页'].includes(extra.label)) evidence.append(el('p', '', extra.text));
    }
    body.append(fieldBlock('参考答案', question.answer), evidence);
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
      const questions = query ? doc.questions.filter(q => questionMatches(doc, q, query)) : doc.questions;
      if (!questions.length) continue;
      shown += questions.length;
      visibleDocs.add(doc.id);
      if (!firstVisible) {
        firstVisible=doc.id;
        if (query || isPoc) previewQuestion(doc.id, questions[0]);
      }

      const wrapper = el('section', 'eval-doc');
      const card = el('details', 'eval-doc-card');
      card.open = !!query || state.openDocs.has(doc.id);
      card.addEventListener('toggle', () => {
        if (query || !card.isConnected) return;
        if (card.open) state.openDocs.add(doc.id);
        else state.openDocs.delete(doc.id);
      });
      const head = el('summary', 'eval-doc-head');
      head.addEventListener('click', () => previewQuestion(doc.id, questions[0]));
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
      : isPoc ? `共 ${state.questions.length} 题` : `共 ${state.questions.length} 道题`;
    if (isPoc && !firstVisible) previewQuestion('');
    if (!isPoc && firstVisible && !visibleDocs.has(state.previewDocId)) {
      state.previewDocId = firstVisible;
      state.previewPage = 0;
      renderPreview();
    }
  }

  const pocModels = {
    small: {name:'BGE-small-zh-v1.5', url:'./evaluation/poc-results.json?v=ba64c8a7948b'},
    base: {name:'BGE-base-zh-v1.5', url:'./evaluation/poc-results-base.json?v=bdeb196c3613'}
  };
  const resultCache = new Map();
  async function loadPocResults(key) {
    if (resultCache.has(key)) return resultCache.get(key);
    const model = pocModels[key];
    const data = await requestJson(model.url);
    if (data.scoring !== 'poc-retrieval-v1' || !Array.isArray(data.texts) ||
        (key !== 'small' && data.model !== model.name) ||
        Object.keys(data.results).length !== state.questions.length ||
        state.questions.some(q => !Array.isArray(data.results[q.id]?.hits))) {
      throw new Error('题库与评测结果版本不一致，请刷新后重试。');
    }
    for (const row of Object.values(data.results)) {
      row.hits.forEach((hit, i) => {
        hit.before = i + 1;
        hit.excerpt = hit.text == null ? '〔涉及凭据或内部地址，已省略正文〕' : data.texts[hit.text];
      });
    }
    resultCache.set(key,data);
    return data;
  }

  const review = {k:5, model:'small', order:isPoc?'after':'before', group:'', status:'', query:'', current:''};
  const docBy = id => state.catalog.documents.find(d => d.id === id);
  const pct = value => (100 * value).toFixed(2) + '%';
  const chip = (text, cls) => el('span', 'eval-chip '+cls, text);
  function control(text, action, cls='review-link') {
    const b = el('button',cls,text);
    b.type='button';
    b.onclick=action;
    return b;
  }

  function previewQuestion(docId, question) {
    if (!isPoc) return showDoc(docId, question.pages[0]);
    const sources = state.previewManifest?.pocTargets?.[question?.id] || {};
    state.previewTargets = Object.entries(sources).flatMap(([id, pages]) => {
      const doc = state.previewManifest.documents[id];
      if (!doc || !Array.isArray(pages)) return [];
      const title = docBy(id)?.title || doc.title || id;
      return pages.filter(page => Number.isInteger(page) && doc.pages[page - 1])
        .map(page => ({id, title, page}));
    });
    state.previewMessage = !question ? '没有匹配的题目'
      : question.mode === 'negative' ? '本题未核实到来源文档' : '这份文档暂无预览';
    showTarget(state.previewTargets[0]);
  }

  function showTarget(target) {
    state.previewDocId = target?.id || '';
    state.previewPage = (target?.page || 1) - 1;
    renderPreview();
  }

  function showDoc(id, page, scroll=false) {
    if (isPoc) return;
    setPreviewDoc(id);
    setPreviewPage((page || 1)-1);
    byId('evalPreviewStage').scrollTop = 0;
    if (scroll && matchMedia('(max-width:1000px)').matches) byId('evalPreview').scrollIntoView();
  }

  function pageLinks(id, pages) {
    const row=el('div','review-pages');
    for (const p of pages) row.append(control('第 '+p+' 页',()=>showDoc(id,p,true)));
    return row;
  }

  function requestReview(qid) {
    const q=state.questionById.get(qid);
    if(!q || !state.data) return;
    Object.assign(review,{current:qid,status:'',group:'',query:''});
    selectTab('runs',false);
    renderRuns();
    previewQuestion(state.questionDocId.get(qid),q);
    byId('review-'+qid)?.scrollIntoView({block:'start'});
  }

  function score(q) {
    const doc=state.questionDocId.get(q.id), row=state.data.results[q.id];
    if (isPoc) {
      const ranked = review.order==='after' ? [...row.hits].sort((a,b)=>a.after-b.after) : row.hits;
      const hits = ranked.slice(0, review.k);
      const files = new Set(hits.map(h=>h.doc));
      const tp = row.sources.filter(id=>files.has(id)).length;
      const negative = q.mode==='negative';
      // Coverage is frozen per ranking and K. A point may require several fragments together.
      const covered = row[review.order][review.k];
      const missing = row.points.filter((_,i)=>!covered.includes(i));
      return {q, doc, row, ranked, hits, tp, negative, fp:files.size-tp,
              recall:negative ? null : tp/row.sources.length, precision:tp/(files.size||1),
              n:covered.length, missing, complete:!negative && !missing.length,
              fraction:negative ? null : covered.length/row.points.length};
    }
    const hits=row.hits.slice(0,review.k);
    const files=new Set(hits.map(h=>h.doc));
    const tp=Number(files.has(doc));
    const matched=new Set(hits.flatMap(h=>h.matched));
    const n=matched.size;
    const missing=row.points.filter((_,i)=>!matched.has(i));
    return {q,doc,row,hits,tp,fp:files.size-tp,precision:tp/(files.size||1),
            fraction:n/row.total,n,missing,complete:n===row.total};
  }

  function options(label,pairs,init,onChange) {
    const s=el('select','review-select');
    s.setAttribute('aria-label',label);
    for(const [key,text] of pairs) s.add(new Option(text,key));
    s.value=init;
    s.onchange=()=>onChange(s.value);
    return s;
  }

  function reviewEntry(s) {
    const {q,doc,row,hits,tp,complete}=s;
    const card=el('details','review-item');
    card.id='review-'+q.id;
    const head=el('summary','eval-record-head');
    const text=el('div','eval-record-question');
    const meta=el('div','review-meta');
    meta.append(el('span','',q.number),el('span','',docBy(doc).title));
    if(q.embeddedFigure) meta.append(chip('插图','warn'));
    text.append(meta,el('span','',q.question));
    const tag=s.negative ? (hits.length ? chip('有返回','warn') : chip('无返回','good')) : complete ? chip('要点齐全','good') : tp ? chip('要点未齐','warn') : chip('未命中文档','bad');
    head.append(text,tag,chevron());
    card.append(head);
    const body=el('div','eval-q-body');
    function expand() {
      if(body.childElementCount)return;
      if (isPoc) {
        const total = row.hits.length;
        if (s.negative) {
          body.append(el('p','review-sub','未核实到作答依据，仅测误召回。实际返回 '+total+' 条。'));
        } else {
          const ref=el('div','eval-reference');
          ref.append(fieldBlock('参考答案',q.answer),fieldBlock('原文依据',pocSources(q)));
          body.append(ref,el('strong','review-detail','Top '+review.k+' · 命中文档 '+tp+'/'+row.sources.length+
            ' · 覆盖要点 '+s.n+'/'+row.points.length+' · 文档查准率 '+pct(s.precision)+' · 实际返回 '+total+' 条'));
          if (s.n) body.append(el('p','review-sub','已覆盖　'+row[review.order][review.k].map(i=>row.points[i]).join('、')));
          if (s.missing.length) body.append(el('p','review-sub','未覆盖　'+s.missing.join('、')));
        }
      } else {
        const ref=el('div','eval-reference');
        ref.append(fieldBlock('参考答案',q.answer),fieldBlock('原文依据',q.evidence),pageLinks(doc,q.pages));
        const rank=row.hits.findIndex(h=>h.doc===doc)+1;
        const first=row.hits.findIndex(h=>h.matched.length)+1;
        body.append(ref,el('strong','review-detail','Top '+review.k+' · 覆盖 '+s.n+'/'+row.total+' 个要点 · 文档查准率 '+pct(s.precision)+' · '+row.ms+' ms'),
          el('p','review-sub','正确文件'+(rank?'排第 '+rank:'未召回')+'，相关依据'+(first?'首次出现在第 '+first+' 条':'未召回')+'。实际返回 '+row.hits.length+' 条。'));
        if(s.n && s.missing.length) body.append(el('p','review-sub','未覆盖的要点　'+s.missing.join('、')));
      }
      const list=el('div','review-hits');
      function renderHits(all) {
        list.replaceChildren();
        for (const [i,h] of (all?(s.ranked || row.hits):hits).entries()) {
          if(i===review.k) list.append(el('div','review-sub','以下结果不计入当前 Top '+review.k));
          const item=el('article','review-hit');
          const title=el('div','review-meta');
          if (isPoc) {
            title.append(el('strong','','#'+(i+1)), el('span','',
              (review.order==='after' ? '原第 '+h.before+' 名' : '重排后第 '+h.after+' 名')+
              ' · 向量分 '+h.score.toFixed(4)+' · 重排分 '+h.rerank.toFixed(4)));
            if (!s.negative) title.append(h.matched.length ? chip('关联依据','good')
              : row.sources.includes(h.doc) ? chip('同文件其他位置','warn') : chip('非目标文件','bad'));
            const loc=h.units.length ? ' · 分块 '+h.units.join('、') : '';
            item.append(title,el('strong','review-title',state.data.documents[h.doc]+loc));
            const excerpt=el('p','poc-text',h.excerpt);
            if (h.excerpt.length>260) {
              excerpt.textContent=h.excerpt.slice(0,260)+'…';
              const more=control('展开原文',()=>{
                const expand=more.textContent==='展开原文';
                excerpt.textContent=expand ? h.excerpt : h.excerpt.slice(0,260)+'…';
                more.textContent=expand ? '收起原文' : '展开原文';
              });
              item.append(excerpt,more);
            } else item.append(excerpt);
            if (h.matched.length) item.append(el('p','review-sub','关联要点　'+h.matched.map(m=>row.points[m]).join('、')));
            const preview=state.previewManifest?.documents[h.doc];
            if (preview) {
              const links=el('div','review-pages');
              for (const page of h.pages.length ? h.pages : [1]) {
                links.append(control(h.pages.length ? '第 '+page+' 页' : '查看该文档',()=>{
                  if (!state.previewTargets.some(t=>t.id===h.doc && t.page===page)) {
                    previewQuestion(doc,q);
                    state.previewTargets.push({id:h.doc,title:state.data.documents[h.doc],page});
                  }
                  showTarget({id:h.doc,page});
                  if (matchMedia('(max-width:1000px)').matches) byId('evalPreview').scrollIntoView();
                }));
              }
              item.append(links);
            }
            list.append(item);
            continue;
          }
          title.append(el('strong','','#'+(i+1)),el('span','',h.score.toFixed(4)),
            h.matched.length ? chip('命中依据','good') : h.doc===doc ? chip('同文件其他位置','warn') : chip('非目标文件','bad'));
          item.append(title,el('strong','review-title',docBy(h.doc).title+' · '+h.location),el('p','',h.excerpt));
          if(h.matched.length && h.matched.length<row.total)
            item.append(el('p','review-sub','支持要点　'+h.matched.map(m=>row.points[m]).join('、')));
          if(h.pages.length) item.append(pageLinks(h.doc,h.pages));
          else item.append(control('查看该文档',()=>showDoc(h.doc,1,true)));
          list.append(item);
        }
        if(row.hits.length>hits.length) list.append(control(all?'收起其余结果':'展开其余 '+(row.hits.length-hits.length)+' 条召回',()=>renderHits(!all)));
      }
      renderHits(false);
      body.append(list);
      card.append(body);
    }
    card.ontoggle=()=>{
      if(!card.isConnected || state.tab!=='runs')return;
      if(card.open) {
        expand();
        review.current=q.id;
        previewQuestion(doc,q);
        history.replaceState(null,'','#results/'+q.id);
      } else if(review.current===q.id){
        review.current='';
        history.replaceState(null,'','#results');
      }
    };
    if(review.current===q.id) {expand();card.open=true;}
    return card;
  }

  function setupReviewOptions() {
    const dialog=byId('evalOptions');
    const form=byId('evalOptionsForm');
    const {model,order,k}=form.elements;
    const apply=byId('evalOptionsApply');
    const error=byId('evalOptionsError');
    const models=isPoc ? Object.entries(pocModels) : [['small',{name:state.data.model}]];
    for(const [id,m] of models) model.add(new Option(m.name,id));
    order.add(new Option('无重排','before'));
    if(isPoc) order.add(new Option('BGE-reranker-base','after'));
    model.disabled=model.length===1;
    order.disabled=order.length===1;
    let ticket=0;
    function busy(value) {
      for (const el of [model,order]) el.disabled=value || el.length===1;
      for (const radio of k) radio.disabled=value;
      apply.disabled=value;
      apply.textContent=value?'加载中…':'应用';
    }
    const cancel=()=>{++ticket;dialog.close();};
    byId('evalOptionsCancel').onclick=cancel;
    byId('evalOptionsClose').onclick=cancel;
    dialog.oncancel=()=>{++ticket;};
    dialog.onclick=event=>{if(event.target===dialog)cancel();};
    form.onsubmit=async event=>{
      event.preventDefault();
      if (apply.disabled) return;
      const request=++ticket;
      const choice={model:model.value,order:order.value,k:Number(k.value)};
      if (Object.keys(choice).every(key=>choice[key]===review[key])) return cancel();
      busy(true);
      error.hidden=true;
      try {
        const data=isPoc ? await loadPocResults(choice.model) : state.data;
        if (request!==ticket || !dialog.open) return;
        state.data=data;
        Object.assign(review,choice);
        dialog.close();
        renderRuns();
        byId('evalOptionsButton').focus({preventScroll:true});
      } catch (err) {
        if (request!==ticket || !dialog.open) return;
        error.textContent='未能加载所选评测结果，请重试。';
        error.hidden=false;
      } finally {
        if(request===ticket) busy(false);
      }
    };
    return ()=>{
      busy(false);
      model.value=review.model;
      order.value=review.order;
      k.value=String(review.k);
      error.hidden=true;
      dialog.showModal();
      form.querySelector('select:enabled, input:checked')?.focus();
    };
  }

  let openReviewOptions;
  function renderRuns() {
    const root=byId('evalRuns');
    root.replaceChildren();
    if(!state.data){
      root.append(el('p','empty',state.recordsError || '暂无检索结果'));
      return;
    }
    const bar=el('div','review-bar');
    const groups=isPoc ? [['','全部题目'],['unlinked','仅测误召回'],
      ...Object.entries(state.data.documents).filter(([id])=>Object.values(state.data.results).some(row=>row.sources.includes(id)))]
      : [['','全部题目'],['embeddedFigure','文档+插图题目'],
      ...state.catalog.documents.map(d=>[d.id,d.title])];
    const scope=el('div','review-scope');
    scope.append(options('评测范围',groups,review.group,v=>{review.group=v;review.current='';if(isPoc){review.status='';review.query='';history.replaceState(null,'','#results')}renderRuns()}),chevron());
    bar.append(scope);
    openReviewOptions ??= setupReviewOptions();
    const button=control('评测选项',openReviewOptions,'btn eval-options-button');
    button.id='evalOptionsButton';
    button.setAttribute('aria-haspopup','dialog');
    button.setAttribute('aria-controls','evalOptions');
    const modelName=isPoc?pocModels[review.model].name:state.data.model;
    button.title=[modelName,review.order==='after'?'BGE-reranker-base':'无重排','Top '+review.k].join(' · ');
    button.prepend(icon('eval-sliders'));
    bar.append(button);
    const rows=state.questions.filter(q=>{
      if (!review.group) return true;
      if (isPoc) return review.group==='unlinked' ? q.mode==='negative'
        : state.data.results[q.id].sources.includes(review.group);
      return review.group==='embeddedFigure' ? q.embeddedFigure : state.questionDocId.get(q.id)===review.group;
    }).map(score);
    const positives=rows.filter(s=>!s.negative), unlinked=rows.filter(s=>s.negative);
    const sum=key=>positives.reduce((n,x)=>n+Number(x[key]),0);
    const n=positives.length, found=positives.filter(s=>s.tp>0).length, fp=sum('fp');
    const negatives=isPoc ? positives.reduce((n,s)=>n+state.catalog.documentCount-s.row.sources.length,0)
      : n*(state.catalog.documents.length-1);
    const grid=el('div','review-grid');
    const returned=unlinked.filter(s=>s.hits.length).length;
    const metrics=n ? [
      [isPoc?'文档召回率 / 查全率':'召回率 / 查全率',isPoc?sum('recall')/n:found/n,
       isPoc?'逐题平均 · '+n+' 题':found+' / '+n+' 题找对文件'],
      ['文档查准率',sum('precision')/n,'逐题去重后取平均'],
      ['假阳性率',fp/negatives,fp+' / '+negatives+(isPoc?' 对无关文档':' 个负例')],
      ['要点召回率',sum('fraction')/n,sum('complete')+' / '+n+' 题要点齐全']
    ] : [['仅测误召回题有返回的比例',returned/unlinked.length,returned+' / '+unlinked.length+' 题有返回']];
    if(!n) grid.style.gridTemplateColumns='1fr';
    for(const [name,value,desc] of metrics) {
      const tile=el('div','review-tile');
      tile.append(el('span','',name),el('strong','',pct(value)),el('small','',desc));
      grid.append(tile);
    }
    const tools=el('div','review-bar');
    const search=el('input','review-query');
    search.type='search';search.placeholder='搜索题号、问题、文档或召回摘录';search.value=review.query;
    search.setAttribute('aria-label','搜索评测结果');
    const list=el('div','review-list');
    const count=el('small','review-sub');
    function update() {
      review.query=search.value;
      const query=normalize(review.query);
      const visible=rows.filter(s=>{
        if (review.status==='miss' && (s.negative || s.tp)) return false;
        if (review.status==='incomplete' && (s.negative || s.complete)) return false;
        if (review.status==='false' && !s.fp) return false;
        if (review.status==='complete' && !s.complete) return false;
        return !query || questionMatches(docBy(s.doc),s.q,query) ||
          s.hits.some(h=>normalize(h.excerpt).includes(query) ||
            (isPoc && normalize(state.data.documents[h.doc]).includes(query)));
      });
      count.textContent='明细 '+visible.length+' / '+rows.length+
        (n && unlinked.length ? ' · 仅测误召回 '+returned+'/'+unlinked.length+' 题有返回' : '');
      if (isPoc) {
        const active=visible.find(s=>s.q.id===review.current);
        if (review.current && !active) {
          review.current='';
          if (state.tab==='runs') history.replaceState(null,'','#results');
        }
        const first=active || visible[0];
        if(state.tab==='runs') previewQuestion(first?.doc,first?.q);
      }
      list.replaceChildren(...visible.map(reviewEntry));
      if(!visible.length) list.append(el('p','empty','没有符合条件的题目'));
    }
    search.oninput=update;
    const statuses=[['','全部明细'],['incomplete','要点未齐（含漏召回）'],['miss','未命中文档'],['false','有误召回'],['complete','要点齐全']];
    tools.append(search);
    if(n) tools.append(options('筛选明细',statuses,review.status,v=>{review.status=v;update()}));
    tools.append(count);
    root.append(bar,grid,tools,list);
    update();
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
    // A secondary source can be absent from the catalog's question groups.
    const doc = docBy(state.previewDocId) || previewDocument();
    const preview = previewDocument();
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
    pageInput.closest('.eval-preview-bar').hidden = isPoc && !preview;

    if (!preview || !preview.pages.length) {
      title.removeAttribute('title');
      image.hidden = true;
      image.removeAttribute('src');
      image.dataset.url = '';
      image.alt = '';
      image.onload = image.onerror = null;
      image.removeAttribute('title');
      stage.classList.remove('landscape');
      empty.hidden = false;
      empty.textContent = state.previewError
        ? '文档预览暂不可用：' + state.previewError
        : state.previewMessage || '这份文档暂无预览';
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
    if (isPoc && state.previewTargets.length > 1) {
      const select = el('select', 'eval-preview-select');
      select.setAttribute('aria-label', '切换来源文档和依据页');
      for (const target of state.previewTargets) {
        select.add(new Option(target.title + ' · 第 ' + target.page + ' 页', target.id + ':' + target.page));
      }
      select.value = state.previewDocId + ':' + number;
      select.onchange = () => {
        showTarget(state.previewTargets[select.selectedIndex]);
        title.querySelector('select')?.focus({preventScroll:true});
      };
      title.append(chevron(), select);
    }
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
    if (isPoc && state.data) {
      const target = tab==='runs' ? byId('evalRuns').querySelector('.review-item') : null;
      if (tab==='runs') {
        const qid=review.current || target?.id.slice(7);
        previewQuestion(state.questionDocId.get(qid),state.questionById.get(qid));
      } else if (review.current || review.group || review.query || review.status) renderCatalog();
    }
    history.replaceState(null,'',tab==='runs'?'#results'+(review.current?'/'+review.current:''):'#catalog');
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
    if (isPoc) byId('evalSearch').placeholder = '搜索问题、答案、文档或评测类别';
    const current = byId(isPoc ? 'datasetPoc' : 'datasetOffice');
    current.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      selectTab('catalog', false);
    });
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
