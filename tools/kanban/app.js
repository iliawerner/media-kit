const board = document.querySelector('#board');
const reader = document.querySelector('#reader');
const article = document.querySelector('#document');
const hosted = !['127.0.0.1', 'localhost'].includes(location.hostname);
const basePath = location.pathname;
const localOrigin = 'http://127.0.0.1:4317';
const credentialName = 'design-lovers-mac-connection';
let connectionKey = hosted ? localStorage.getItem(credentialName) || '' : '';
let pairingWindow, pairingNonce;
const imageUrls = new Set();
let state = null, dragging = null, saving = false, noticeTimer, documentRequest = 0, returnFocus, readerCard = null;
function viewParams(url = new URL(location.href)) { return new URLSearchParams(hosted ? url.hash.slice(1) : url.search); }
function fileURL(path, heading = '') {
  const params = new URLSearchParams({ file: path });
  if (heading) params.set('heading', heading);
  return basePath + (hosted ? '#' : '?') + params;
}

async function request(url, options = {}) {
  const headers = new Headers(options.headers);
  if (hosted) headers.set('X-Board-Token', connectionKey);
  const response = await fetch((hosted ? localOrigin : '') + url, { ...options, headers, cache: 'no-store', credentials: 'omit', signal: AbortSignal.timeout(15000) });
  if (hosted && response.status === 401) {
    connectionKey = ''; localStorage.removeItem(credentialName);
  }
  return response;
}
async function api(url, options) {
  const response = await request(url, options);
  const result = await response.json();
  if (!response.ok) throw new Error(result.error || 'Не удалось выполнить действие.');
  return result;
}
function showConnection(message = '') {
  if (reader.open) reader.close();
  state = null;
  const panel = document.createElement('section'); panel.className = 'connection-panel';
  const title = document.createElement('h1'); title.textContent = 'Твоя доска на этом Mac';
  const detail = document.createElement('p'); detail.textContent = 'Открой Start Kanban на Mac, затем подключи базу.';
  const button = document.createElement('button'); button.className = 'primary-button'; button.textContent = 'Подключить Mac';
  button.addEventListener('click', () => {
    pairingNonce = crypto.randomUUID();
    pairingWindow = window.open(localOrigin + '/connect?origin=' + encodeURIComponent(location.origin) + '&nonce=' + encodeURIComponent(pairingNonce), 'design-lovers-connect', 'width=540,height=380');
    if (!pairingWindow) notice('Разреши открыть окно подключения в браузере.');
  });
  const retry = document.createElement('button'); retry.className = 'retry-button'; retry.textContent = 'Повторить'; retry.addEventListener('click', start);
  const status = document.createElement('p'); status.setAttribute('role', 'status'); status.textContent = message;
  panel.append(title, detail, button, ...(connectionKey ? [retry] : []), status);
  board.replaceChildren(panel);
  document.querySelector('#total').textContent = 'Mac не подключён';
}
function connectionFailed(error) {
  if (hosted) showConnection(connectionKey ? 'Mac недоступен. Проверь, что доска запущена, и разреши сайту доступ к локальной сети.' : '');
  else notice(error.message);
}
window.addEventListener('message', async event => {
  if (event.origin !== localOrigin || event.source !== pairingWindow || event.data?.type !== 'design-lovers-connected' || event.data.nonce !== pairingNonce || typeof event.data.key !== 'string') return;
  connectionKey = event.data.key; localStorage.setItem(credentialName, connectionKey);
  pairingNonce = null; pairingWindow = null;
  await start();
});
function releaseImages() { for (const url of imageUrls) URL.revokeObjectURL(url); imageUrls.clear(); }
async function loadImages(version) {
  if (!hosted) return;
  for (const image of article.querySelectorAll('img')) {
    const source = image.dataset.localSource;
    image.removeAttribute('src');
    if (!source?.startsWith('/api/asset?')) continue;
    request(source).then(async response => {
      if (!response.ok) return;
      const blob = await response.blob();
      if (version !== documentRequest) return;
      const url = URL.createObjectURL(blob); imageUrls.add(url); image.src = url;
    }).catch(() => {});
  }
}
function notice(message) {
  const element = document.querySelector('#notice');
  element.textContent = message;
  element.hidden = false;
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => { element.hidden = true; }, 5500);
}
function dateControl(card) {
  const row = document.createElement('div'); row.className = 'date-control';
  const label = document.createElement('label');
  const caption = document.createElement('span'); caption.textContent = 'Дата';
  const input = document.createElement('input'); input.type = 'date'; input.value = card.deadline || ''; input.max = '9999-12-31';
  input.setAttribute('aria-label', 'Дата — ' + card.title);
  input.disabled = saving || !state;
  label.append(caption, input);
  const clear = document.createElement('button'); clear.type = 'button'; clear.className = 'clear-date'; clear.textContent = '×'; clear.setAttribute('aria-label', 'Очистить дату'); clear.hidden = !card.deadline; clear.disabled = saving;
  input.addEventListener('change', () => { if (input.validity.valid) saveDate(card, input.value); });
  clear.addEventListener('click', () => saveDate(card, ''));
  row.addEventListener('pointerdown', event => event.stopPropagation());
  row.addEventListener('dragstart', event => { event.preventDefault(); event.stopPropagation(); });
  row.append(label, clear); return row;
}
function renderReaderProperties() {
  const properties = document.querySelector('#reader-properties');
  properties.hidden = !readerCard;
  properties.replaceChildren(...(readerCard ? [dateControl(readerCard)] : []));
}
async function saveDate(card, deadline) {
  if (saving) return;
  saving = true;
  document.querySelectorAll('.date-control input,.clear-date').forEach(el => { el.disabled = true; });
  try {
    const updated = await api('/api/date', { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Board-Token': state?.token || '' }, body: JSON.stringify({ path: card.path, deadline, revision: card.revision }) });
    const current = state?.cards.find(item => item.path === card.path);
    if (current) Object.assign(current, updated);
    if (readerCard?.path === card.path) readerCard = updated;
    notice('Сохранено');
  } catch (error) { notice(error.message); }
  finally {
    saving = false;
    await refresh(true).catch(() => {});
    if (readerCard && state) readerCard = state.cards.find(item => item.path === readerCard.path) || null;
    if (state) render();
    renderReaderProperties();
  }
}
function render() {
  const fragment = document.createDocumentFragment();
  for (const stage of state.stages) {
    const cards = state.cards.filter(card => card.stage === stage.id);
    const column = document.createElement('section');
    column.className = 'column';
    column.dataset.stage = stage.id;
    const header = document.createElement('div'); header.className = 'column-header';
    const title = document.createElement('h2'); title.textContent = stage.label;
    const count = document.createElement('span'); count.className = 'count'; count.textContent = cards.length;
    header.append(title, count); column.append(header);
    const stack = document.createElement('div'); stack.className = 'cards';
    for (const card of cards) {
      const item = document.createElement('div'); item.className = 'card'; item.draggable = true; item.dataset.path = card.path;
      const link = document.createElement('a'); link.className = 'card-link'; link.href = fileURL(card.path); link.draggable = false;
      const number = document.createElement('span'); number.className = 'card-number'; number.textContent = '#' + card.number;
      const text = document.createElement('span'); text.className = 'card-title'; text.textContent = card.title;
      link.append(number, text); item.append(link, dateControl(card));
      const label = document.createElement('label'); label.className = 'move-control';
      const select = document.createElement('select'); select.setAttribute('aria-label', 'Переместить «' + card.title + '»');
      select.append(new Option('↔', '', true, true));
      select.options[0].disabled = true;
      for (const target of state.stages) if (target.id !== stage.id) select.append(new Option(target.label, target.id));
      select.addEventListener('change', () => { move(card.path, select.value); select.value = ''; });
      select.addEventListener('pointerdown', e => e.stopPropagation());
      label.append(select); item.append(label);
      item.addEventListener('dragstart', event => {
        if (saving || event.target.closest('select,input,button,.date-control')) { event.preventDefault(); return; }
        dragging = card.path; event.dataTransfer.setData('text/plain', card.path); event.dataTransfer.effectAllowed = 'move'; item.classList.add('dragging');
      });
      item.addEventListener('dragend', () => { dragging = null; item.classList.remove('dragging'); document.querySelectorAll('.over').forEach(el => el.classList.remove('over')); });
      stack.append(item);
    }
    if (!cards.length) { const empty = document.createElement('p'); empty.className = 'empty'; empty.textContent = 'Пока пусто'; stack.append(empty); }
    column.addEventListener('dragover', event => { if (dragging && !saving) { event.preventDefault(); event.dataTransfer.dropEffect = 'move'; column.classList.add('over'); } });
    column.addEventListener('dragleave', event => { if (!column.contains(event.relatedTarget)) column.classList.remove('over'); });
    column.addEventListener('drop', event => { event.preventDefault(); column.classList.remove('over'); if (dragging) { const path = dragging; dragging = null; move(path, stage.id); } });
    column.append(stack); fragment.append(column);
  }
  board.replaceChildren(fragment);
  document.querySelector('#total').textContent = state.cards.length + ' в работе';
}
async function refresh(force = false) {
  if (hosted && !connectionKey) return;
  if (saving || dragging || (!force && document.activeElement?.matches('input[type="date"]'))) return;
  const next = await api('/api/board');
  if (saving || dragging) return;
  if (!state || JSON.stringify(next) !== JSON.stringify(state)) {
    state = next; render();
    if (readerCard) { readerCard = state.cards.find(item => item.path === readerCard.path) || null; renderReaderProperties(); }
  }
}
async function move(path, stage) {
  if (saving) throw new Error('Дождись сохранения предыдущего перемещения.');
  const card = state.cards.find(item => item.path === path);
  if (!card || !state.stages.some(item => item.id === stage)) throw new Error('Карточка или этап не найдены.');
  if (card.stage === stage) return card;
  saving = true;
  const previous = card.stage;
  card.stage = stage; render();
  let error;
  try {
    const updated = await api('/api/move', { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Board-Token': state.token }, body: JSON.stringify({ path, stage, revision: card.revision }) });
    Object.assign(card, updated);
    notice('Сохранено');
  } catch (failure) { card.stage = previous; error = failure; notice(failure.message); }
  finally { saving = false; render(); await refresh().catch(() => {}); }
  if (error) return { error: error.message };
  return { path: card.path, stage: card.stage };
}
async function openFile(path) {
  const request = ++documentRequest;
  releaseImages();
  if (!reader.open) { returnFocus = document.activeElement; reader.showModal(); }
  document.querySelector('#reader-title').textContent = 'Загрузка…';
  document.querySelector('#reader-path').textContent = path;
  readerCard = null; renderReaderProperties();
  article.replaceChildren();
  try {
    const doc = await api('/api/document?path=' + encodeURIComponent(path));
    if (request !== documentRequest) return;
    document.querySelector('#reader-title').textContent = doc.title;
    readerCard = doc.card; renderReaderProperties();
    const template = document.createElement('template');
    template.innerHTML = doc.html;
    if (hosted) {
      for (const image of template.content.querySelectorAll('img')) { image.dataset.localSource = image.getAttribute('src') || ''; image.removeAttribute('src'); }
      for (const link of template.content.querySelectorAll('a[href^="?file="]')) {
        const url = new URL(link.getAttribute('href'), location.href);
        link.href = fileURL(url.searchParams.get('file'), decodeURIComponent(url.hash.slice(1)));
      }
    }
    article.replaceChildren(template.content);
    loadImages(request);
    document.querySelector('#reader-scroll').scrollTop = 0;
    const heading = viewParams().get('heading') || (!hosted ? decodeURIComponent(location.hash.slice(1)) : '');
    if (heading) document.getElementById(heading)?.scrollIntoView();
  } catch (error) { if (request === documentRequest) { document.querySelector('#reader-title').textContent = 'Не удалось открыть файл'; article.textContent = error.message; } }
}
function route() {
  const path = viewParams().get('file');
  if (path) openFile(path);
  else { ++documentRequest; releaseImages(); if (reader.open) reader.close(); returnFocus?.focus(); }
}
function closeReader() { history.pushState({}, '', basePath); route(); }
document.querySelector('#close').addEventListener('click', closeReader);
reader.addEventListener('cancel', event => { event.preventDefault(); closeReader(); });
reader.addEventListener('click', event => { if (event.target === reader) { const box = reader.getBoundingClientRect(); if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) closeReader(); } });
document.addEventListener('click', event => {
  const link = event.target.closest('a');
  if (!link || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  if (hosted && article.contains(link) && link.getAttribute('href')?.startsWith('#') && !link.getAttribute('href').startsWith('#file=')) {
    event.preventDefault(); document.getElementById(decodeURIComponent(link.getAttribute('href').slice(1)))?.scrollIntoView(); return;
  }
  const url = new URL(link.href, location.href);
  if (url.origin !== location.origin) return;
  if (viewParams(url).has('file') && (hosted || url.search !== location.search || !url.hash)) { event.preventDefault(); history.pushState({}, '', url); route(); }
});
window.addEventListener('popstate', route);
window.addEventListener('focus', () => { if (state) refresh().catch(connectionFailed); });
setInterval(() => { if (!document.hidden && state) refresh().catch(connectionFailed); }, 5000);
async function start() {
  if (hosted && !connectionKey) { showConnection(); return; }
  try { await refresh(true); route(); } catch (error) { connectionFailed(error); }
}
start();

// Progressive enhancement for agent-enabled browsers; the same actions as the UI.
const context = document.modelContext;
if (context?.registerTool) {
  const lifecycle = new AbortController();
  for (const tool of [
    { name: 'list_video_cards', description: 'List current video cards and production stages.', inputSchema: { type: 'object', properties: {}, additionalProperties: false }, annotations: { readOnlyHint: true, untrustedContentHint: true }, execute: async () => { await refresh(); return { cards: state.cards, stages: state.stages }; } },
    { name: 'move_video_card', description: 'Move a video to a stage and save the project file and corresponding wiki production status.', inputSchema: { type: 'object', properties: { path: { type: 'string' }, stage: { type: 'string', enum: ['backlog','packaging','materials','script','shooting','editing','publishing'] } }, required: ['path','stage'], additionalProperties: false }, annotations: { readOnlyHint: false, untrustedContentHint: true }, execute: async input => { if (!input || typeof input.path !== 'string' || typeof input.stage !== 'string') throw new Error('Неверный запрос.'); await refresh(); return move(input.path, input.stage); } }
  ]) { try { Promise.resolve(context.registerTool(tool, { signal: lifecycle.signal })).catch(() => {}); } catch {} }
  window.addEventListener('pagehide', () => lifecycle.abort(), { once: true });
}
