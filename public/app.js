// Auth check
if (!localStorage.getItem('token') && !location.pathname.includes('login')) {
  location.href = '/login.html';
}

// i18n
let lang = localStorage.getItem('lang') || 'zh';
const T = {
  zh: {
    subtitle: '房产配对跟进簿',
    'nav.dashboard': '总览', 'nav.properties': '房源', 'nav.clients': '客户',
    'nav.matching': '配对', 'nav.content': '内容管理', 'nav.settings': '设定',
    logout: '登出', cancel: '取消', save: '储存', delete: '删除', edit: '编辑',
    'add.property': '＋ 新增房源', 'add.client': '＋ 新增客户', 'add.content': '＋ 新增内容',
    search: '搜寻...', all: '全部',
    'import': '汇入 Excel', 'export': '汇出 CSV',
    'import.title': '汇入资料', 'import.drop': '点击选择档案，或拖曳到这里\n支援 .xlsx, .xls, .csv', 'import.confirm': '确认汇入',
    'stat.properties': '在售房源', 'stat.clients': '活跃客户',
    'stat.closed': '已成交', 'stat.followup': '需要跟进',
    'stat.content': '待发布内容',
    'prop.name': '房产名称', 'prop.area': '地区', 'prop.price': '价格 (RM)',
    'prop.size': '面积 (sqft)', 'prop.rooms': '几房', 'prop.bathrooms': '几卫',
    'prop.facing': '朝向', 'prop.type': '类型', 'prop.highlights': '卖点',
    'prop.status': '状态', 'prop.developer': '开发商',
    'prop.units': '户型', 'prop.unitName': '户型名称', 'prop.priceRange': '价格范围',
    'prop.floorPlan': '平面图', 'prop.videoUrl': '视频链接',
    'prop.coverImage': '封面照片', 'prop.uploadCover': '上传封面照片',
    'prop.uploadFloorPlan': '上传平面图', 'prop.back': '← 返回房源列表',
    'prop.unitNotes': '户型备注', 'add.unit': '＋ 新增户型',
    'empty.units': '还没有户型资料',
    'filter.area': '地区', 'filter.price': '价格范围', 'filter.type': '类型',
    'filter.rooms': '几房', 'filter.allAreas': '所有地区', 'filter.allTypes': '所有类型',
    'filter.allRooms': '不限', 'filter.allPrices': '所有价格',
    'price.under500': '50万以下', 'price.500to800': '50万 - 80万',
    'price.800to1m': '80万 - 100万', 'price.1mto1.5m': '100万 - 150万', 'price.above1.5m': '150万以上',
    'type.new-launch': '新盘', 'type.subsale': '二手',
    'status.available': '在售', 'status.sold': '已售', 'status.reserved': '已预留',
    'client.name': '称呼', 'client.contact': '联系方式', 'client.source': '来源',
    'client.purpose': '需求', 'client.budgetMin': '预算下限 (RM)', 'client.budgetMax': '预算上限 (RM)',
    'client.area': '想要地区', 'client.rooms': '几房', 'client.status': '进度',
    'client.notes': '备注',
    'source.video': '视频', 'source.referral': '朋友介绍', 'source.platform': '平台', 'source.walk-in': 'Walk-in',
    'purpose.own-stay': '自住', 'purpose.investment': '投资',
    'cs.new': '新询问', 'cs.sent-info': '已发资料', 'cs.viewed': '已看房',
    'cs.considering': '考虑中', 'cs.closed': '已成交', 'cs.lost': '放弃',
    'tab.info': '资料', 'tab.followup': '跟进记录',
    'followup.date': '日期', 'followup.action': '做了什么', 'followup.next': '下次跟进',
    'followup.add': '＋ 新增跟进', 'followup.placeholder': '例如：打了电话，客户说下星期来看房',
    'match.select': '选择客户', 'match.result': '符合的房源', 'match.score': '匹配度',
    'match.empty': '没有符合的房源', 'match.hint': '选一个客户，系统会按他的预算、地区、几房筛出符合的房产。',
    'content.title': '标题', 'content.type': '类型', 'content.status': '状态',
    'content.date': '排程日期', 'content.script': '文案', 'content.platform': '平台',
    'content.notes': '备注',
    'ctype.property': '房产介绍', 'ctype.knowledge': '知识分享', 'ctype.news': '新闻',
    'cstatus.idea': '构想', 'cstatus.scripting': '写文案', 'cstatus.filming': '拍摄中',
    'cstatus.editing': '剪辑中', 'cstatus.published': '已发布',
    'settings.statuses': '客户进度选项', 'settings.sources': '客户来源选项',
    'settings.areas': '地区选项', 'settings.add': '新增', 'settings.persons': '负责人',
    'confirm.delete': '确定要删除吗？删除后无法恢复。',
    'empty.properties': '还没有房源资料', 'empty.clients': '还没有客户资料',
    'empty.content': '还没有内容排程',
    'dash.recent': '最近新增的客户', 'dash.needFollow': '今天要跟进',
    'dash.pipeline': '客户进度分布', 'bulk.selected': '已选', 'bulk.changeStatus': '改进度',
    required: '必填',
    'lead.temperature': '客户热度', 'lead.hot': '🔥 Hot', 'lead.warm': '🌤 Warm', 'lead.cold': '❄️ Cold',
    'lead.allTemps': '所有热度',
    'filter.source': '来源', 'filter.allSources': '所有来源', 'filter.allStatuses': '所有进度',
    'filter.purpose': '需求', 'filter.allPurposes': '所有需求',
    'client.lastContact': '最后联系',
    'settings.account': '帐号设定', 'settings.currentUser': '目前用户名',
    'settings.newUsername': '新用户名', 'settings.currentPw': '目前密码',
    'settings.newPw': '新密码', 'settings.confirmPw': '确认新密码',
    'settings.changePw': '更新帐号', 'settings.pwChanged': '帐号已更新，请重新登入',
    'client.byProperty': '按房产分组', 'client.allClients': '全部客户', 'client.backToProperties': '← 返回房产列表',
    'client.uncategorized': '未分类', 'client.property': '所属房产', 'client.clientCount': '个客户',
    'client.selectProperty': '选择房产',
    'client.deleteProperty': '删除这个房产', 'client.deletePropertyConfirm': '删除这个房产后，里面的客户会变成「未分类」。确定要删除吗？',
    'client.whatsapp': 'WhatsApp 聊天',
    'todo.title': '待办事项', 'todo.add': '新增任务...', 'todo.empty': '没有待办事项，加一个吧 ✌️',
    'cal.title': '日历', 'cal.today': '今天',
    'cal.mon': '一', 'cal.tue': '二', 'cal.wed': '三', 'cal.thu': '四', 'cal.fri': '五', 'cal.sat': '六', 'cal.sun': '日',
    'cal.addEvent': '新增事项...', 'cal.noEvents': '这天没有事项'
  },
  en: {
    subtitle: 'Property Match & Follow-up',
    'nav.dashboard': 'Dashboard', 'nav.properties': 'Properties', 'nav.clients': 'Clients',
    'nav.matching': 'Matching', 'nav.content': 'Content', 'nav.settings': 'Settings',
    logout: 'Logout', cancel: 'Cancel', save: 'Save', delete: 'Delete', edit: 'Edit',
    'add.property': '+ New Property', 'add.client': '+ New Client', 'add.content': '+ New Content',
    search: 'Search...', all: 'All',
    'import': 'Import Excel', 'export': 'Export CSV',
    'import.title': 'Import Data', 'import.drop': 'Click to select file, or drag & drop here\nSupports .xlsx, .xls, .csv', 'import.confirm': 'Confirm Import',
    'stat.properties': 'Available', 'stat.clients': 'Active Clients',
    'stat.closed': 'Closed Deals', 'stat.followup': 'Need Follow-up',
    'stat.content': 'Unpublished Content',
    'prop.name': 'Property Name', 'prop.area': 'Area', 'prop.price': 'Price (RM)',
    'prop.size': 'Size (sqft)', 'prop.rooms': 'Rooms', 'prop.bathrooms': 'Bathrooms',
    'prop.facing': 'Facing', 'prop.type': 'Type', 'prop.highlights': 'Highlights',
    'prop.status': 'Status', 'prop.developer': 'Developer',
    'prop.units': 'Unit Types', 'prop.unitName': 'Unit Type', 'prop.priceRange': 'Price Range',
    'prop.floorPlan': 'Floor Plan', 'prop.videoUrl': 'Video URL',
    'prop.coverImage': 'Cover Photo', 'prop.uploadCover': 'Upload Cover Photo',
    'prop.uploadFloorPlan': 'Upload Floor Plan', 'prop.back': '← Back to Properties',
    'prop.unitNotes': 'Unit Notes', 'add.unit': '+ Add Unit Type',
    'empty.units': 'No unit types yet',
    'filter.area': 'Area', 'filter.price': 'Price Range', 'filter.type': 'Type',
    'filter.rooms': 'Rooms', 'filter.allAreas': 'All Areas', 'filter.allTypes': 'All Types',
    'filter.allRooms': 'Any', 'filter.allPrices': 'All Prices',
    'price.under500': 'Below 500K', 'price.500to800': '500K - 800K',
    'price.800to1m': '800K - 1M', 'price.1mto1.5m': '1M - 1.5M', 'price.above1.5m': 'Above 1.5M',
    'type.new-launch': 'New Launch', 'type.subsale': 'Subsale',
    'status.available': 'Available', 'status.sold': 'Sold', 'status.reserved': 'Reserved',
    'client.name': 'Name', 'client.contact': 'Contact', 'client.source': 'Source',
    'client.purpose': 'Purpose', 'client.budgetMin': 'Min Budget (RM)', 'client.budgetMax': 'Max Budget (RM)',
    'client.area': 'Preferred Area', 'client.rooms': 'Rooms', 'client.status': 'Status',
    'client.notes': 'Notes',
    'source.video': 'Video', 'source.referral': 'Referral', 'source.platform': 'Platform', 'source.walk-in': 'Walk-in',
    'purpose.own-stay': 'Own Stay', 'purpose.investment': 'Investment',
    'cs.new': 'New', 'cs.sent-info': 'Info Sent', 'cs.viewed': 'Viewed',
    'cs.considering': 'Considering', 'cs.closed': 'Closed', 'cs.lost': 'Lost',
    'tab.info': 'Details', 'tab.followup': 'Follow-up',
    'followup.date': 'Date', 'followup.action': 'Action', 'followup.next': 'Next Follow-up',
    'followup.add': '+ Add Follow-up', 'followup.placeholder': 'e.g. Called client, will visit next week',
    'match.select': 'Select Client', 'match.result': 'Matching Properties', 'match.score': 'Match',
    'match.empty': 'No matching properties', 'match.hint': 'Select a client to find properties matching their budget, area, and room preferences.',
    'content.title': 'Title', 'content.type': 'Type', 'content.status': 'Status',
    'content.date': 'Scheduled Date', 'content.script': 'Script', 'content.platform': 'Platform',
    'content.notes': 'Notes',
    'ctype.property': 'Property Tour', 'ctype.knowledge': 'Knowledge', 'ctype.news': 'News',
    'cstatus.idea': 'Idea', 'cstatus.scripting': 'Scripting', 'cstatus.filming': 'Filming',
    'cstatus.editing': 'Editing', 'cstatus.published': 'Published',
    'settings.statuses': 'Client Status Options', 'settings.sources': 'Client Source Options',
    'settings.areas': 'Area Options', 'settings.add': 'Add', 'settings.persons': 'Team Members',
    'confirm.delete': 'Are you sure you want to delete? This cannot be undone.',
    'empty.properties': 'No properties yet', 'empty.clients': 'No clients yet',
    'empty.content': 'No content scheduled yet',
    'dash.recent': 'Recent Clients', 'dash.needFollow': 'Follow-up Today',
    'dash.pipeline': 'Client Pipeline', 'bulk.selected': 'selected', 'bulk.changeStatus': 'Change Status',
    required: 'Required',
    'lead.temperature': 'Lead Temp', 'lead.hot': '🔥 Hot', 'lead.warm': '🌤 Warm', 'lead.cold': '❄️ Cold',
    'lead.allTemps': 'All Temps',
    'filter.source': 'Source', 'filter.allSources': 'All Sources', 'filter.allStatuses': 'All Statuses',
    'filter.purpose': 'Purpose', 'filter.allPurposes': 'All Purposes',
    'client.lastContact': 'Last Contact',
    'settings.account': 'Account Settings', 'settings.currentUser': 'Current Username',
    'settings.newUsername': 'New Username', 'settings.currentPw': 'Current Password',
    'settings.newPw': 'New Password', 'settings.confirmPw': 'Confirm New Password',
    'settings.changePw': 'Update Account', 'settings.pwChanged': 'Account updated, please login again',
    'client.byProperty': 'By Property', 'client.allClients': 'All Clients', 'client.backToProperties': '← Back to Properties',
    'client.uncategorized': 'Uncategorized', 'client.property': 'Property', 'client.clientCount': 'client(s)',
    'client.selectProperty': 'Select Property',
    'client.deleteProperty': 'Delete this property', 'client.deletePropertyConfirm': 'Clients under this property will become uncategorized. Delete anyway?',
    'client.whatsapp': 'WhatsApp Chat',
    'todo.title': 'To-Do List', 'todo.add': 'Add a task...', 'todo.empty': 'No tasks yet, add one ✌️',
    'cal.title': 'Calendar', 'cal.today': 'Today',
    'cal.mon': 'Mon', 'cal.tue': 'Tue', 'cal.wed': 'Wed', 'cal.thu': 'Thu', 'cal.fri': 'Fri', 'cal.sat': 'Sat', 'cal.sun': 'Sun',
    'cal.addEvent': 'Add event...', 'cal.noEvents': 'No events on this day'
  }
};

function t(key) { return (T[lang] && T[lang][key]) || key; }

function updateI18n() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (el.tagName === 'INPUT') el.placeholder = t(key);
    else el.textContent = t(key);
  });
  document.getElementById('langBtn').textContent = lang === 'zh' ? '中 / EN' : 'EN / 中';
}

function toggleLang() {
  lang = lang === 'zh' ? 'en' : 'zh';
  localStorage.setItem('lang', lang);
  updateI18n();
  renderCurrentPage();
}

// API helpers
async function api(url, opts = {}) {
  const r = await fetch(url, {
    ...opts,
    headers: { 'Content-Type': 'application/json', ...opts.headers },
    body: opts.body ? JSON.stringify(opts.body) : undefined
  });
  return r.json();
}

// State
let properties = [], clients = [], settings = {}, contentItems = [];
let currentPage = 'dashboard';
let selectedItems = new Set();

// Data loading
async function loadData() {
  [properties, clients, settings, contentItems] = await Promise.all([
    api('/api/properties'),
    api('/api/clients'),
    api('/api/settings'),
    api('/api/content')
  ]);
}

// Navigation
document.querySelectorAll('.nav-item').forEach(item => {
  item.addEventListener('click', () => {
    const page = item.dataset.page;
    navigateTo(page);
    if (window.innerWidth <= 768) toggleSidebar();
  });
});

function navigateTo(page) {
  currentPage = page;
  if (page !== 'properties') currentPropertyId = null;
  if (page !== 'clients') currentClientPropertyId = null;
  document.querySelectorAll('.nav-item').forEach(n => n.classList.toggle('active', n.dataset.page === page));
  document.querySelectorAll('.page').forEach(p => p.style.display = 'none');
  document.getElementById('page-' + page).style.display = '';
  document.getElementById('pageTitle').textContent = t('nav.' + page);
  selectedItems.clear();
  renderCurrentPage();
  updateTopbarActions();
}

function updateTopbarActions() {
  const actions = document.getElementById('topbarActions');
  const langBtn = `<button class="lang-toggle" onclick="toggleLang()" id="langBtn">${lang === 'zh' ? '中 / EN' : 'EN / 中'}</button>`;
  if (currentPage === 'properties' && !currentPropertyId) {
    actions.innerHTML = `
      <button class="btn-secondary btn-sm" onclick="openImport('properties')">${t('import')}</button>
      <button class="btn-secondary btn-sm" onclick="exportData('properties')">${t('export')}</button>
      <button class="btn-primary" onclick="openProjectPanel()">${t('add.property')}</button>
      ${langBtn}`;
  } else if (currentPage === 'properties' && currentPropertyId) {
    actions.innerHTML = langBtn;
  } else if (currentPage === 'clients' && currentClientPropertyId !== null) {
    actions.innerHTML = `
      <button class="btn-secondary btn-sm" onclick="openImport('clients')">${t('import')}</button>
      <button class="btn-secondary btn-sm" onclick="exportData('clients')">${t('export')}</button>
      <button class="btn-primary" onclick="openClientPanel()">${t('add.client')}</button>
      ${langBtn}`;
  } else if (currentPage === 'clients') {
    actions.innerHTML = langBtn;
  } else if (currentPage === 'content') {
    actions.innerHTML = `
      <button class="btn-primary" onclick="openContentPanel()">${t('add.content')}</button>
      ${langBtn}`;
  } else {
    actions.innerHTML = langBtn;
  }
}

function renderCurrentPage() {
  switch (currentPage) {
    case 'dashboard': renderDashboard(); break;
    case 'properties': renderProperties(); break;
    case 'clients': renderClients(); break;
    case 'matching': renderMatching(); break;
    case 'content': renderContent(); break;
    case 'settings': renderSettings(); break;
  }
}

// Format helpers
function fmtPrice(v) { return 'RM ' + Number(v || 0).toLocaleString('en-MY', { minimumFractionDigits: 0 }); }
function fmtDate(d) { if (!d) return '-'; const dt = new Date(d); return dt.toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' }); }
function statusTag(s, type = 'cs') { return `<span class="tag tag-${s}">${t(type + '.' + s)}</span>`; }
function typeTag(s, prefix) { return `<span class="tag tag-${s}">${t(prefix + '.' + s)}</span>`; }

// =================== DASHBOARD ===================
let calYear, calMonth, calEvents = [];
function initCalDate() {
  const now = new Date();
  if (calYear === undefined) { calYear = now.getFullYear(); calMonth = now.getMonth(); }
}

async function renderDashboard() {
  const stats = await api('/api/stats');
  const el = document.getElementById('page-dashboard');
  const badge = document.getElementById('followupBadge');
  if (stats.needFollowUp > 0) { badge.textContent = stats.needFollowUp; badge.style.display = ''; }
  else { badge.style.display = 'none'; }

  const [todos, events] = await Promise.all([api('/api/todos'), api('/api/calendar')]);
  calEvents = events;
  initCalDate();

  const calHtml = buildCalendar(calYear, calMonth, calEvents);

  el.innerHTML = `
    <div class="stats">
      <div class="stat-card clickable" onclick="navigateTo('properties')"><div class="stat-icon">🏡</div><div class="stat-info"><div class="label">${t('stat.properties')}</div><div class="value">${stats.totalProperties}</div></div></div>
      <div class="stat-card clickable" onclick="navigateTo('clients')"><div class="stat-icon">💜</div><div class="stat-info"><div class="label">${t('stat.clients')}</div><div class="value">${stats.activeClients}</div></div></div>
      <div class="stat-card clickable" onclick="navigateTo('clients')"><div class="stat-icon">🎉</div><div class="stat-info"><div class="label">${t('stat.closed')}</div><div class="value success">${stats.closedClients}</div></div></div>
      <div class="stat-card clickable" onclick="navigateTo('clients')"><div class="stat-icon">🔔</div><div class="stat-info"><div class="label">${t('stat.followup')}</div><div class="value ${stats.needFollowUp > 0 ? 'danger' : ''}">${stats.needFollowUp}</div></div></div>
      <div class="stat-card clickable" onclick="navigateTo('content')"><div class="stat-icon">🎬</div><div class="stat-info"><div class="label">${t('stat.content')}</div><div class="value warning">${stats.contentDraft}</div></div></div>
    </div>
    <div class="chart-section cal-section">
      ${calHtml}
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px">
      <div class="chart-section">
        <h3>📝 ${t('todo.title')}</h3>
        <div class="todo-input-row">
          <input type="text" id="todoInput" placeholder="${t('todo.add')}" onkeydown="if(event.key==='Enter')addTodo()">
          <button class="todo-add-btn" onclick="addTodo()">+</button>
        </div>
        <div id="todoList">
          ${todos.length === 0 ? `<p class="todo-empty">${t('todo.empty')}</p>` :
          todos.map(td => `<div class="todo-item ${td.done ? 'done' : ''}" data-id="${td.id}">
            <input type="checkbox" ${td.done ? 'checked' : ''} onchange="toggleTodo('${td.id}', this.checked)">
            <span class="todo-text" contenteditable="true" onblur="editTodo('${td.id}', this.textContent)">${td.text}</span>
            <button class="todo-delete" onclick="deleteTodo('${td.id}')">&times;</button>
          </div>`).join('')}
        </div>
      </div>
      <div class="chart-section">
        <h3>⏰ ${t('dash.needFollow')}</h3>
        ${stats.needFollowUpList.length === 0 ? `<p style="color:var(--text-light);font-size:13px;padding:16px 0">${lang === 'zh' ? '今天没有需要跟进的客户 👍' : 'No follow-ups needed today 👍'}</p>` :
        `<ul class="dash-list">${stats.needFollowUpList.map(c => `<li class="clickable" onclick="navigateTo('clients')"><span>${c.name}</span>${statusTag(c.status)}</li>`).join('')}</ul>`}
      </div>
    </div>`;
}

async function addTodo() {
  const input = document.getElementById('todoInput');
  const text = input.value.trim();
  if (!text) return;
  await api('/api/todos', { method: 'POST', body: { text } });
  input.value = '';
  renderDashboard();
}

async function toggleTodo(id, done) {
  await api('/api/todos/' + id, { method: 'PUT', body: { done } });
  renderDashboard();
}

async function editTodo(id, text) {
  if (!text.trim()) return deleteTodo(id);
  await api('/api/todos/' + id, { method: 'PUT', body: { text: text.trim() } });
}

async function deleteTodo(id) {
  await api('/api/todos/' + id, { method: 'DELETE' });
  renderDashboard();
}

// =================== CALENDAR ===================
function buildCalendar(year, month, events) {
  const today = new Date();
  const todayStr = `${today.getFullYear()}-${String(today.getMonth()+1).padStart(2,'0')}-${String(today.getDate()).padStart(2,'0')}`;
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const startOffset = (firstDay === 0 ? 6 : firstDay - 1);

  const monthNames = lang === 'zh'
    ? ['一月','二月','三月','四月','五月','六月','七月','八月','九月','十月','十一月','十二月']
    : ['January','February','March','April','May','June','July','August','September','October','November','December'];

  const days = [t('cal.mon'), t('cal.tue'), t('cal.wed'), t('cal.thu'), t('cal.fri'), t('cal.sat'), t('cal.sun')];

  let cells = '';
  for (let i = 0; i < startOffset; i++) cells += '<div class="cal-cell empty"></div>';
  for (let d = 1; d <= daysInMonth; d++) {
    const dateStr = `${year}-${String(month+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
    const dayEvents = events.filter(e => e.date === dateStr);
    const isToday = dateStr === todayStr;
    const hasEvents = dayEvents.length > 0;
    cells += `<div class="cal-cell${isToday ? ' today' : ''}${hasEvents ? ' has-events' : ''}" onclick="openCalDay('${dateStr}')">
      <span class="cal-day">${d}</span>
      ${hasEvents ? `<div class="cal-dots">${dayEvents.slice(0,3).map(() => '<span class="cal-dot"></span>').join('')}</div>` : ''}
    </div>`;
  }

  return `<div class="cal-header">
    <h3>📅 ${t('cal.title')}</h3>
    <div class="cal-nav">
      <button class="cal-nav-btn" onclick="calPrev()">‹</button>
      <span class="cal-month">${monthNames[month]} ${year}</span>
      <button class="cal-nav-btn" onclick="calNext()">›</button>
      <button class="cal-today-btn" onclick="calToday()">${t('cal.today')}</button>
    </div>
  </div>
  <div class="cal-grid">
    ${days.map(d => `<div class="cal-weekday">${d}</div>`).join('')}
    ${cells}
  </div>
  <div id="calDayPanel"></div>`;
}

function calPrev() { calMonth--; if (calMonth < 0) { calMonth = 11; calYear--; } renderCalOnly(); }
function calNext() { calMonth++; if (calMonth > 11) { calMonth = 0; calYear++; } renderCalOnly(); }
function calToday() { const now = new Date(); calYear = now.getFullYear(); calMonth = now.getMonth(); renderCalOnly(); }

async function renderCalOnly() {
  calEvents = await api('/api/calendar');
  const section = document.querySelector('.cal-section');
  if (section) section.innerHTML = buildCalendar(calYear, calMonth, calEvents);
}

function openCalDay(dateStr) {
  const dayEvents = calEvents.filter(e => e.date === dateStr);
  const panel = document.getElementById('calDayPanel');
  const parts = dateStr.split('-');
  const displayDate = lang === 'zh' ? `${parts[0]}年${parseInt(parts[1])}月${parseInt(parts[2])}日` : `${parseInt(parts[2])}/${parseInt(parts[1])}/${parts[0]}`;

  panel.innerHTML = `<div class="cal-day-panel">
    <div class="cal-day-header">
      <h4>${displayDate}</h4>
      <button class="cal-day-close" onclick="document.getElementById('calDayPanel').innerHTML=''">&times;</button>
    </div>
    <div class="cal-day-input-row">
      <input type="text" id="calEventInput" placeholder="${t('cal.addEvent')}" onkeydown="if(event.key==='Enter')addCalEvent('${dateStr}')">
      <button class="todo-add-btn" onclick="addCalEvent('${dateStr}')">+</button>
    </div>
    <div class="cal-day-events">
      ${dayEvents.length === 0 ? `<p class="todo-empty">${t('cal.noEvents')}</p>` :
      dayEvents.map(ev => `<div class="cal-event-item">
        <span class="cal-event-text" contenteditable="true" onblur="editCalEvent('${ev.id}', this.textContent)">${ev.text}</span>
        <button class="todo-delete" onclick="deleteCalEvent('${ev.id}', '${dateStr}')">&times;</button>
      </div>`).join('')}
    </div>
  </div>`;
  setTimeout(() => document.getElementById('calEventInput')?.focus(), 50);
}

async function addCalEvent(dateStr) {
  const input = document.getElementById('calEventInput');
  const text = input.value.trim();
  if (!text) return;
  await api('/api/calendar', { method: 'POST', body: { date: dateStr, text } });
  calEvents = await api('/api/calendar');
  openCalDay(dateStr);
  renderCalOnly();
}

async function editCalEvent(id, text) {
  if (!text.trim()) return deleteCalEvent(id);
  await api('/api/calendar/' + id, { method: 'PUT', body: { text: text.trim() } });
  calEvents = await api('/api/calendar');
}

async function deleteCalEvent(id, dateStr) {
  await api('/api/calendar/' + id, { method: 'DELETE' });
  calEvents = await api('/api/calendar');
  if (dateStr) openCalDay(dateStr);
  renderCalOnly();
}

// =================== PROPERTIES ===================
let propSearch = '', propFilter = '', propAreaFilter = '', propTypeFilter = '', propPriceFilter = '', propRoomsFilter = '', currentPropertyId = null;

function renderProperties() {
  if (currentPropertyId) { renderPropertyDetail(currentPropertyId); return; }
  const el = document.getElementById('page-properties');
  let items = [...properties];

  // Search
  if (propSearch) items = items.filter(p => (p.name || '').toLowerCase().includes(propSearch.toLowerCase()) || (p.area || '').toLowerCase().includes(propSearch.toLowerCase()) || (p.developer || '').toLowerCase().includes(propSearch.toLowerCase()));
  // Status filter
  if (propFilter) items = items.filter(p => p.status === propFilter);
  // Area filter
  if (propAreaFilter) items = items.filter(p => p.area === propAreaFilter);
  // Type filter
  if (propTypeFilter) items = items.filter(p => p.type === propTypeFilter);
  // Price filter
  if (propPriceFilter) {
    items = items.filter(p => {
      const prices = (p.units || []).map(u => u.price).filter(Boolean);
      if (!prices.length) return false;
      const minP = Math.min(...prices);
      const maxP = Math.max(...prices);
      switch (propPriceFilter) {
        case 'under500': return minP < 500000;
        case '500to800': return maxP >= 500000 && minP <= 800000;
        case '800to1m': return maxP >= 800000 && minP <= 1000000;
        case '1mto1.5m': return maxP >= 1000000 && minP <= 1500000;
        case 'above1.5m': return maxP > 1500000;
        default: return true;
      }
    });
  }
  // Rooms filter
  if (propRoomsFilter) {
    const rr = parseInt(propRoomsFilter);
    items = items.filter(p => (p.units || []).some(u => rr >= 4 ? u.rooms >= 4 : u.rooms === rr));
  }

  // Get unique areas from data
  const areas = [...new Set(properties.map(p => p.area).filter(Boolean))].sort();

  if (properties.length === 0) {
    el.innerHTML = `<div class="empty"><div class="icon">🏠</div><p>${t('empty.properties')}</p><button class="btn-primary" onclick="openProjectPanel()">${t('add.property')}</button></div>`;
    return;
  }

  el.innerHTML = `
    <div class="filters">
      <div class="search-box"><input placeholder="${t('search')}" value="${propSearch}" oninput="propSearch=this.value;renderProperties()"></div>
      <select class="filter-select" onchange="propAreaFilter=this.value;renderProperties()">
        <option value="">${t('filter.allAreas')}</option>
        ${areas.map(a => `<option value="${a}" ${propAreaFilter===a?'selected':''}>${a}</option>`).join('')}
      </select>
      <select class="filter-select" onchange="propPriceFilter=this.value;renderProperties()">
        <option value="">${t('filter.allPrices')}</option>
        <option value="under500" ${propPriceFilter==='under500'?'selected':''}>${t('price.under500')}</option>
        <option value="500to800" ${propPriceFilter==='500to800'?'selected':''}>${t('price.500to800')}</option>
        <option value="800to1m" ${propPriceFilter==='800to1m'?'selected':''}>${t('price.800to1m')}</option>
        <option value="1mto1.5m" ${propPriceFilter==='1mto1.5m'?'selected':''}>${t('price.1mto1.5m')}</option>
        <option value="above1.5m" ${propPriceFilter==='above1.5m'?'selected':''}>${t('price.above1.5m')}</option>
      </select>
      <select class="filter-select" onchange="propRoomsFilter=this.value;renderProperties()">
        <option value="">${t('filter.allRooms')}</option>
        <option value="1" ${propRoomsFilter==='1'?'selected':''}>1${lang==='zh'?'房':' Room'}</option>
        <option value="2" ${propRoomsFilter==='2'?'selected':''}>2${lang==='zh'?'房':' Rooms'}</option>
        <option value="3" ${propRoomsFilter==='3'?'selected':''}>3${lang==='zh'?'房':' Rooms'}</option>
        <option value="4" ${propRoomsFilter==='4'?'selected':''}>4+${lang==='zh'?'房':' Rooms'}</option>
      </select>
      <select class="filter-select" onchange="propTypeFilter=this.value;renderProperties()">
        <option value="">${t('filter.allTypes')}</option>
        <option value="new-launch" ${propTypeFilter==='new-launch'?'selected':''}>${t('type.new-launch')}</option>
        <option value="subsale" ${propTypeFilter==='subsale'?'selected':''}>${t('type.subsale')}</option>
      </select>
      <select class="filter-select" onchange="propFilter=this.value;renderProperties()">
        <option value="">${t('all')}</option>
        <option value="available" ${propFilter==='available'?'selected':''}>${t('status.available')}</option>
        <option value="sold" ${propFilter==='sold'?'selected':''}>${t('status.sold')}</option>
      </select>
    </div>
    ${items.length === 0 ? `<div class="empty" style="padding:40px 0"><p style="color:var(--text-light)">${lang === 'zh' ? '没有符合条件的房源' : 'No matching properties'}</p></div>` : `
    <div class="filter-summary" style="font-size:12px;color:var(--text-light);margin-bottom:8px">${lang === 'zh' ? `共 ${items.length} 个项目` : `${items.length} project(s)`}</div>
    <div class="prop-grid">${items.map(p => {
        const units = p.units || [];
        const prices = units.map(u => u.price).filter(Boolean);
        const minP = prices.length ? Math.min(...prices) : 0;
        const maxP = prices.length ? Math.max(...prices) : 0;
        const priceStr = minP === maxP ? fmtPrice(minP) : fmtPrice(minP) + ' - ' + fmtPrice(maxP);
        const coverSrc = p.coverImage || (units.find(u => u.floorPlan)?.floorPlan) || '';
        return `<div class="prop-card" onclick="viewProperty('${p.id}')">
        <div class="prop-card-img">${coverSrc ? `<img src="${coverSrc}" alt="${p.name}">` : `<div class="prop-card-placeholder">🏠</div>`}</div>
        <div class="prop-card-body">
          <div class="prop-card-name">${p.name || ''}</div>
          <div class="prop-card-meta">📍 ${p.area || ''} · ${p.developer || ''}</div>
          <div class="prop-card-price">${priceStr}</div>
          <div class="prop-card-tags">
            ${typeTag(p.type || 'new-launch', 'type')}
            ${statusTag(p.status || 'available', 'status')}
            <span class="prop-card-units">${units.length} ${lang === 'zh' ? '个户型' : 'unit(s)'}</span>
          </div>
        </div>
      </div>`;
      }).join('')}</div>`}`;
}

function viewProperty(id) {
  currentPropertyId = id;
  renderProperties();
  updateTopbarActions();
}

function backToPropertyList() {
  currentPropertyId = null;
  renderProperties();
  updateTopbarActions();
}

function renderPropertyDetail(id) {
  const proj = properties.find(p => p.id === id);
  if (!proj) { backToPropertyList(); return; }
  const el = document.getElementById('page-properties');
  const units = proj.units || [];

  el.innerHTML = `
    <div style="margin-bottom:16px">
      <button class="btn-secondary btn-sm" onclick="backToPropertyList()">${t('prop.back')}</button>
    </div>
    <div class="project-header">
      <div style="flex:1">
        <h2 style="font-size:20px;margin-bottom:4px">${proj.name}</h2>
        <div style="color:var(--text-light);font-size:13px">
          ${proj.area} · ${proj.developer || ''} · ${typeTag(proj.type || 'new-launch', 'type')} ${statusTag(proj.status || 'available', 'status')}
        </div>
        ${proj.highlights ? `<p style="margin-top:8px;font-size:13px;color:var(--text);line-height:1.6">${proj.highlights}</p>` : ''}
      </div>
      <button class="btn-secondary btn-sm" onclick="openProjectPanel('${proj.id}')" style="align-self:flex-start">${t('edit')}</button>
    </div>
    <div style="display:flex;justify-content:space-between;align-items:center;margin:20px 0 12px">
      <h3 style="font-size:16px">${t('prop.units')} (${units.length})</h3>
      <button class="btn-primary btn-sm" onclick="openUnitPanel('${proj.id}')">${t('add.unit')}</button>
    </div>
    ${units.length === 0 ? `<div class="empty" style="padding:30px"><div class="icon">📐</div><p>${t('empty.units')}</p></div>` :
    `<div class="unit-grid">${units.map(u => `
      <div class="unit-card" onclick="openUnitPanel('${proj.id}','${u.id}')">
        <div class="unit-card-img">${u.floorPlan ? `<img src="${u.floorPlan}" alt="Floor plan">` : `<div class="unit-card-placeholder">📐</div>`}</div>
        <div class="unit-card-body">
          <div class="unit-card-name">${u.typeName || ''}</div>
          <div class="unit-card-info">${u.size || ''}sqft · ${u.rooms}B${u.bathrooms}B · ${u.facing || ''}</div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-top:6px">
            <span class="unit-card-price">${fmtPrice(u.price)}</span>
            ${statusTag(u.status || 'available', 'status')}
          </div>
          ${u.videoUrl ? '<div style="margin-top:4px;font-size:11px;color:var(--info)">🎥 ' + (lang === 'zh' ? '有视频' : 'Has video') + '</div>' : ''}
        </div>
      </div>`).join('')}</div>`}`;
}

function openProjectPanel(id) {
  const item = id ? properties.find(p => p.id === id) : null;
  const title = item ? item.name : t('add.property');
  const areas = settings.areas || [];

  document.getElementById('panelTitle').textContent = title;
  document.getElementById('panelTabsContainer').innerHTML = '';
  document.getElementById('panelBody').innerHTML = `
    <div class="form-group"><label>${t('prop.name')} <span class="required">*</span></label><input id="f-name" value="${item?.name || ''}"></div>
    <div class="form-row">
      <div class="form-group"><label>${t('prop.area')} <span class="required">*</span></label>
        <select id="f-area">${areas.map(a => `<option ${item?.area === a ? 'selected' : ''}>${a}</option>`).join('')}<option value="__other">${lang === 'zh' ? '其他...' : 'Other...'}</option></select></div>
      <div class="form-group"><label>${t('prop.developer')}</label><input id="f-developer" value="${item?.developer || ''}"></div>
    </div>
    <div class="form-row">
      <div class="form-group"><label>${t('prop.type')}</label>
        <select id="f-type"><option value="new-launch" ${item?.type==='new-launch'?'selected':''}>${t('type.new-launch')}</option><option value="subsale" ${item?.type==='subsale'?'selected':''}>${t('type.subsale')}</option></select></div>
      <div class="form-group"><label>${t('prop.status')}</label>
        <select id="f-status"><option value="available" ${item?.status==='available'?'selected':''}>${t('status.available')}</option><option value="reserved" ${item?.status==='reserved'?'selected':''}>${t('status.reserved')}</option><option value="sold" ${item?.status==='sold'?'selected':''}>${t('status.sold')}</option></select></div>
    </div>
    <div class="form-group"><label>${t('prop.highlights')}</label><textarea id="f-highlights" rows="4">${item?.highlights || ''}</textarea></div>
    <div class="form-group">
      <label>${t('prop.coverImage')}</label>
      <div id="coverImgBox">
        ${item?.coverImage ? `<img src="${item.coverImage}" style="max-width:100%;border-radius:6px;margin-bottom:8px">
          <button class="btn-secondary btn-sm" onclick="document.getElementById('coverInput').click()">${lang === 'zh' ? '换一张' : 'Replace'}</button>` :
          `<div class="upload-zone" onclick="document.getElementById('coverInput').click()">
            <p>📷 ${t('prop.uploadCover')}</p>
            <p style="font-size:11px;color:var(--text-light)">${lang === 'zh' ? '点击选择图片' : 'Click to select image'}</p>
          </div>`}
      </div>
      <input type="file" id="coverInput" accept="image/*" style="display:none" onchange="uploadCoverImage(this)">
      <input type="hidden" id="f-coverImage" value="${item?.coverImage || ''}">
    </div>`;

  document.getElementById('panelFooter').innerHTML = `
    ${item ? `<button class="btn-danger" onclick="deleteProperty('${item.id}')">${t('delete')}</button>` : ''}
    <button class="btn-secondary" onclick="closePanel()">${t('cancel')}</button>
    <button class="btn-primary" onclick="saveProject('${id || ''}')">${t('save')}</button>`;
  openPanel();
}

async function uploadCoverImage(input) {
  if (!input.files[0]) return;
  const formData = new FormData();
  formData.append('file', input.files[0]);
  const r = await fetch('/api/upload', { method: 'POST', body: formData });
  const result = await r.json();
  if (result.url) {
    document.getElementById('f-coverImage').value = result.url;
    document.getElementById('coverImgBox').innerHTML = `
      <img src="${result.url}" style="max-width:100%;border-radius:6px;margin-bottom:8px">
      <button class="btn-secondary btn-sm" onclick="document.getElementById('coverInput').click()">${lang === 'zh' ? '换一张' : 'Replace'}</button>`;
    showToast(lang === 'zh' ? '封面照片已上传' : 'Cover photo uploaded');
  }
}

async function saveProject(id) {
  const areaVal = document.getElementById('f-area').value;
  const data = {
    name: document.getElementById('f-name').value.trim(),
    area: areaVal === '__other' ? prompt(lang === 'zh' ? '请输入地区名称：' : 'Enter area name:') : areaVal,
    developer: document.getElementById('f-developer').value.trim(),
    type: document.getElementById('f-type').value,
    status: document.getElementById('f-status').value,
    highlights: document.getElementById('f-highlights').value.trim(),
    coverImage: document.getElementById('f-coverImage').value
  };
  if (!data.name) { document.getElementById('f-name').classList.add('form-error'); return; }

  if (id) {
    await api('/api/properties/' + id, { method: 'PUT', body: data });
  } else {
    data.units = [];
    await api('/api/properties', { method: 'POST', body: data });
  }
  await loadData();
  closePanel();
  if (currentPropertyId) {
    const proj = properties.find(p => p.name === data.name);
    if (proj && !id) currentPropertyId = proj.id;
  }
  if (currentPage === 'clients') {
    renderClients();
  } else {
    renderProperties();
  }
  showToast(lang === 'zh' ? '储存成功' : 'Saved successfully');
}

function openUnitPanel(projectId, unitId) {
  const proj = properties.find(p => p.id === projectId);
  if (!proj) return;
  const unit = unitId ? (proj.units || []).find(u => u.id === unitId) : null;
  const title = unit ? unit.typeName : t('add.unit');

  document.getElementById('panelTitle').textContent = proj.name + ' - ' + title;
  document.getElementById('panelTabsContainer').innerHTML = '';
  document.getElementById('panelBody').innerHTML = `
    <div class="form-group"><label>${t('prop.unitName')} <span class="required">*</span></label><input id="f-uname" value="${unit?.typeName || ''}" placeholder="${lang === 'zh' ? '例如：Type A · 3房2卫' : 'e.g. Type A · 3BR2BA'}"></div>
    <div class="form-row">
      <div class="form-group"><label>${t('prop.price')} <span class="required">*</span></label><input id="f-uprice" type="number" value="${unit?.price || ''}"></div>
      <div class="form-group"><label>${t('prop.size')}</label><input id="f-usize" type="number" value="${unit?.size || ''}"></div>
    </div>
    <div class="form-row">
      <div class="form-group"><label>${t('prop.rooms')}</label><input id="f-urooms" type="number" value="${unit?.rooms || ''}"></div>
      <div class="form-group"><label>${t('prop.bathrooms')}</label><input id="f-ubath" type="number" value="${unit?.bathrooms || ''}"></div>
    </div>
    <div class="form-row">
      <div class="form-group"><label>${t('prop.facing')}</label><input id="f-ufacing" value="${unit?.facing || ''}"></div>
      <div class="form-group"><label>${t('prop.status')}</label>
        <select id="f-ustatus"><option value="available" ${unit?.status==='available'?'selected':''}>${t('status.available')}</option><option value="reserved" ${unit?.status==='reserved'?'selected':''}>${t('status.reserved')}</option><option value="sold" ${unit?.status==='sold'?'selected':''}>${t('status.sold')}</option></select></div>
    </div>
    <div class="form-group"><label>${t('prop.unitNotes')}</label><textarea id="f-unotes" rows="2">${unit?.notes || ''}</textarea></div>
    <div class="form-group">
      <label>${t('prop.floorPlan')}</label>
      <div class="floor-plan-box" id="floorPlanBox">
        ${unit?.floorPlan ? `<img src="${unit.floorPlan}" style="max-width:100%;border-radius:6px;cursor:pointer" onclick="window.open('${unit.floorPlan}','_blank')">
          <button class="btn-secondary btn-sm" style="margin-top:8px" onclick="document.getElementById('fpInput').click()">${lang === 'zh' ? '换一张' : 'Replace'}</button>` :
          `<div class="upload-zone" onclick="document.getElementById('fpInput').click()">
            <p>📐 ${t('prop.uploadFloorPlan')}</p>
            <p style="font-size:11px;color:var(--text-light)">${lang === 'zh' ? '点击选择图片' : 'Click to select image'}</p>
          </div>`}
      </div>
      <input type="file" id="fpInput" accept="image/*" style="display:none" onchange="uploadFloorPlan(this)">
      <input type="hidden" id="f-floorPlan" value="${unit?.floorPlan || ''}">
    </div>
    <div class="form-group"><label>${t('prop.videoUrl')}</label><input id="f-videoUrl" value="${unit?.videoUrl || ''}" placeholder="${lang === 'zh' ? '贴上 YouTube / TikTok 链接' : 'Paste YouTube / TikTok URL'}"></div>`;

  document.getElementById('panelFooter').innerHTML = `
    ${unit ? `<button class="btn-danger" onclick="deleteUnit('${projectId}','${unitId}')">${t('delete')}</button>` : ''}
    <button class="btn-secondary" onclick="closePanel()">${t('cancel')}</button>
    <button class="btn-primary" onclick="saveUnit('${projectId}','${unitId || ''}')">${t('save')}</button>`;
  openPanel();
}

async function uploadFloorPlan(input) {
  if (!input.files[0]) return;
  const formData = new FormData();
  formData.append('file', input.files[0]);
  const r = await fetch('/api/upload', { method: 'POST', body: formData });
  const result = await r.json();
  if (result.url) {
    document.getElementById('f-floorPlan').value = result.url;
    document.getElementById('floorPlanBox').innerHTML = `
      <img src="${result.url}" style="max-width:100%;border-radius:6px">
      <button class="btn-secondary btn-sm" style="margin-top:8px" onclick="document.getElementById('fpInput').click()">${lang === 'zh' ? '换一张' : 'Replace'}</button>`;
    showToast(lang === 'zh' ? '平面图已上传' : 'Floor plan uploaded');
  }
}

async function saveUnit(projectId, unitId) {
  const data = {
    typeName: document.getElementById('f-uname').value.trim(),
    price: parseFloat(document.getElementById('f-uprice').value) || 0,
    size: parseFloat(document.getElementById('f-usize').value) || 0,
    rooms: parseInt(document.getElementById('f-urooms').value) || 0,
    bathrooms: parseInt(document.getElementById('f-ubath').value) || 0,
    facing: document.getElementById('f-ufacing').value.trim(),
    status: document.getElementById('f-ustatus').value,
    notes: document.getElementById('f-unotes').value.trim(),
    floorPlan: document.getElementById('f-floorPlan').value,
    videoUrl: document.getElementById('f-videoUrl').value.trim()
  };
  if (!data.typeName) { document.getElementById('f-uname').classList.add('form-error'); return; }
  if (!data.price) { document.getElementById('f-uprice').classList.add('form-error'); return; }

  const proj = properties.find(p => p.id === projectId);
  if (!proj) return;
  if (!proj.units) proj.units = [];

  if (unitId) {
    const idx = proj.units.findIndex(u => u.id === unitId);
    if (idx !== -1) proj.units[idx] = { ...proj.units[idx], ...data };
  } else {
    proj.units.push({ id: Date.now().toString(36) + Math.random().toString(36).slice(2,5), ...data });
  }

  await api('/api/properties/' + projectId, { method: 'PUT', body: { units: proj.units } });
  await loadData();
  closePanel();
  renderProperties();
  showToast(lang === 'zh' ? '储存成功' : 'Saved successfully');
}

async function deleteUnit(projectId, unitId) {
  showConfirm(async () => {
    const proj = properties.find(p => p.id === projectId);
    if (!proj) return;
    proj.units = (proj.units || []).filter(u => u.id !== unitId);
    await api('/api/properties/' + projectId, { method: 'PUT', body: { units: proj.units } });
    await loadData();
    closePanel();
    renderProperties();
    showToast(lang === 'zh' ? '已删除' : 'Deleted');
  });
}

async function deleteProperty(id) {
  showConfirm(async () => {
    await api('/api/properties/' + id, { method: 'DELETE' });
    await loadData();
    closePanel();
    currentPropertyId = null;
    renderProperties();
    showToast(lang === 'zh' ? '已删除' : 'Deleted');
  });
}

// =================== CLIENTS ===================
let clientSearch = '', clientFilter = '', clientSourceFilter = '', clientTempFilter = '', clientPurposeFilter = '', clientAreaFilter = '';
let currentClientPropertyId = null;

function leadTempTag(temp) {
  if (!temp) return '';
  const labels = { hot: t('lead.hot'), warm: t('lead.warm'), cold: t('lead.cold') };
  return `<span class="tag tag-lead-${temp}">${labels[temp] || temp}</span>`;
}

function waLink(contact) {
  if (!contact) return '';
  const num = contact.replace(/[\s\-()]/g, '').replace(/^0/, '60');
  return `<a href="https://wa.me/${num}" target="_blank" onclick="event.stopPropagation()" title="${t('client.whatsapp')}" class="wa-btn">💬</a>`;
}

async function deletePropertyFromClients(propId, e) {
  e.stopPropagation();
  showConfirm(async () => {
    for (const c of clients.filter(c => c.propertyId === propId)) {
      await api('/api/clients/' + c.id, { method: 'PUT', body: { ...c, propertyId: '' } });
    }
    await api('/api/properties/' + propId, { method: 'DELETE' });
    await loadData();
    renderClients();
    showToast(lang === 'zh' ? '已删除' : 'Deleted');
  }, t('client.deletePropertyConfirm'));
}

function renderClients() {
  const el = document.getElementById('page-clients');

  if (clients.length === 0) {
    el.innerHTML = `<div class="empty"><div class="icon">👤</div><p>${t('empty.clients')}</p><button class="btn-primary" onclick="openClientPanel()">${t('add.client')}</button></div>`;
    updateTopbarActions();
    return;
  }

  if (currentClientPropertyId === null) {
    renderClientPropertyCards(el);
  } else {
    renderClientList(el);
  }
  updateTopbarActions();
}

function renderClientPropertyCards(el) {
  const grouped = {};
  clients.forEach(c => {
    const pid = c.propertyId || '__none';
    if (!grouped[pid]) grouped[pid] = [];
    grouped[pid].push(c);
  });

  const rows = [];

  // "All Clients" row
  rows.push(`<div class="client-group-row" onclick="currentClientPropertyId='__all';renderClients()">
    <div class="client-group-icon">👥</div>
    <div class="client-group-info">
      <div class="client-group-name">${t('client.allClients')}</div>
    </div>
    <div class="client-group-count">${clients.length}</div>
  </div>`);

  // Property rows
  properties.forEach(p => {
    const list = grouped[p.id] || [];
    const hotCount = list.filter(c => c.leadTemp === 'hot').length;
    rows.push(`<div class="swipe-wrapper" data-pid="${p.id}">
      <div class="client-group-row">
        <div class="client-group-icon">🏢</div>
        <div class="client-group-info">
          <div class="client-group-name">${p.name}</div>
          <div class="client-group-meta">${p.area}${p.developer ? ' · ' + p.developer : ''}</div>
        </div>
        <div class="client-group-tags">
          ${hotCount > 0 ? `<span class="tag tag-lead-hot" style="font-size:10px">${hotCount} Hot</span>` : ''}
        </div>
        <div class="client-group-count">${list.length}</div>
        <button class="swipe-hint">◀</button>
      </div>
      <button class="swipe-delete" onclick="deletePropertyFromClients('${p.id}', event)">${t('delete')}</button>
    </div>`);
  });

  // Uncategorized row
  if (grouped['__none'] && grouped['__none'].length > 0) {
    rows.push(`<div class="client-group-row" onclick="currentClientPropertyId='__none';renderClients()">
      <div class="client-group-icon">📋</div>
      <div class="client-group-info">
        <div class="client-group-name">${t('client.uncategorized')}</div>
      </div>
      <div class="client-group-count">${grouped['__none'].length}</div>
    </div>`);
  }

  el.innerHTML = `
    <div style="margin-bottom:12px;display:flex;gap:10px">
      <button class="btn-primary" onclick="openProjectPanel();currentPage='clients'">${t('add.property')}</button>
    </div>
    <div class="client-group-list">${rows.join('')}</div>`;
  // Click & touch swipe support
  document.querySelectorAll('.swipe-wrapper').forEach(wrapper => {
    const row = wrapper.querySelector('.client-group-row');
    const hint = wrapper.querySelector('.swipe-hint');
    const pid = wrapper.dataset.pid;
    // Row click navigates into property (but not if hint was clicked)
    row.addEventListener('click', (e) => {
      if (e.target.closest('.swipe-hint')) return;
      currentClientPropertyId = pid;
      renderClients();
    });
    // Hint click toggles swipe
    if (hint) hint.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleSwipe(wrapper);
    });
    // Touch swipe
    let startX = 0, currentX = 0, swiping = false;
    row.addEventListener('touchstart', e => { startX = e.touches[0].clientX; currentX = startX; swiping = true; }, { passive: true });
    row.addEventListener('touchmove', e => { if (!swiping) return; currentX = e.touches[0].clientX; const dx = currentX - startX; if (dx < -10) row.style.transform = `translateX(${Math.max(dx, -70)}px)`; }, { passive: true });
    row.addEventListener('touchend', () => { if (!swiping) return; swiping = false; if (currentX - startX < -35) { toggleSwipe(wrapper, true); } else { toggleSwipe(wrapper, false); } currentX = 0; });
  });
}

function toggleSwipe(wrapper, forceOpen) {
  const row = wrapper.querySelector('.client-group-row');
  const isOpen = wrapper.classList.contains('swiped');
  // Close all others first
  document.querySelectorAll('.swipe-wrapper.swiped').forEach(w => {
    if (w !== wrapper) { w.classList.remove('swiped'); w.querySelector('.client-group-row').style.transform = ''; }
  });
  if (forceOpen === true || (forceOpen === undefined && !isOpen)) {
    wrapper.classList.add('swiped'); row.style.transform = 'translateX(-70px)';
  } else {
    wrapper.classList.remove('swiped'); row.style.transform = '';
  }
}

function renderClientList(el) {
  let items = [...clients];

  // Filter by selected property
  if (currentClientPropertyId === '__none') {
    items = items.filter(c => !c.propertyId);
  } else if (currentClientPropertyId !== '__all') {
    items = items.filter(c => c.propertyId === currentClientPropertyId);
  }

  // Apply other filters
  if (clientSearch) items = items.filter(c => (c.name || '').toLowerCase().includes(clientSearch.toLowerCase()) || (c.contact || '').toLowerCase().includes(clientSearch.toLowerCase()));
  if (clientFilter) items = items.filter(c => c.status === clientFilter);
  if (clientSourceFilter) items = items.filter(c => c.source === clientSourceFilter);
  if (clientTempFilter) items = items.filter(c => (c.leadTemp || 'warm') === clientTempFilter);
  if (clientPurposeFilter) items = items.filter(c => c.purpose === clientPurposeFilter);
  if (clientAreaFilter) items = items.filter(c => c.preferredArea === clientAreaFilter);

  const propName = currentClientPropertyId === '__all' ? t('client.allClients')
    : currentClientPropertyId === '__none' ? t('client.uncategorized')
    : (properties.find(p => p.id === currentClientPropertyId)?.name || '');

  const statuses = settings.statuses || [];
  const sources = settings.sources || [];
  const areas = settings.areas || [];

  el.innerHTML = `
    <div style="margin-bottom:16px">
      <button class="btn-secondary" onclick="currentClientPropertyId=null;clientSearch='';clientFilter='';clientSourceFilter='';clientTempFilter='';clientPurposeFilter='';clientAreaFilter='';renderClients()">${t('client.backToProperties')}</button>
      <span style="font-size:16px;font-weight:600;margin-left:12px">${propName}</span>
    </div>
    <div class="bulk-bar ${selectedItems.size > 0 ? 'show' : ''}" id="bulkBar">
      <span>${selectedItems.size} ${t('bulk.selected')}</span>
      <select onchange="bulkChangeStatus(this.value);this.value=''">
        <option value="">${t('bulk.changeStatus')}</option>
        ${statuses.map(s => `<option value="${s}">${t('cs.' + s)}</option>`).join('')}
      </select>
    </div>
    <div class="filters">
      <div class="search-box"><input placeholder="${t('search')}" value="${clientSearch}" oninput="clientSearch=this.value;renderClients()"></div>
      <select class="filter-select" onchange="clientFilter=this.value;renderClients()">
        <option value="">${t('filter.allStatuses')}</option>
        ${statuses.map(s => `<option value="${s}" ${clientFilter===s?'selected':''}>${t('cs.' + s)}</option>`).join('')}
      </select>
      <select class="filter-select" onchange="clientTempFilter=this.value;renderClients()">
        <option value="">${t('lead.allTemps')}</option>
        <option value="hot" ${clientTempFilter==='hot'?'selected':''}>${t('lead.hot')}</option>
        <option value="warm" ${clientTempFilter==='warm'?'selected':''}>${t('lead.warm')}</option>
        <option value="cold" ${clientTempFilter==='cold'?'selected':''}>${t('lead.cold')}</option>
      </select>
      <select class="filter-select" onchange="clientSourceFilter=this.value;renderClients()">
        <option value="">${t('filter.allSources')}</option>
        ${sources.map(s => `<option value="${s}" ${clientSourceFilter===s?'selected':''}>${t('source.' + s)}</option>`).join('')}
      </select>
      <select class="filter-select" onchange="clientAreaFilter=this.value;renderClients()">
        <option value="">${t('filter.allAreas')}</option>
        ${areas.map(a => `<option value="${a}" ${clientAreaFilter===a?'selected':''}>${a}</option>`).join('')}
      </select>
    </div>
    <div class="filter-summary" style="font-size:12px;color:var(--text-light);margin-bottom:8px">${lang === 'zh' ? `共 ${items.length} 个客户` : `${items.length} client(s)`}</div>
    <div class="table-wrap"><table>
      <thead><tr>
        <th class="checkbox-cell"><input type="checkbox" onchange="toggleAllClients(this.checked)"></th>
        <th>${t('client.name')}</th><th>${t('lead.temperature')}</th><th>${t('client.contact')}</th>
        <th>${t('client.source')}</th><th>${t('client.area')}</th>
        <th>${t('prop.price')}</th><th>${t('client.status')}</th>
      </tr></thead>
      <tbody>${items.map(c => `<tr class="client-row ${selectedItems.has(c.id) ? 'selected' : ''}" onclick="openClientPanel('${c.id}')" style="cursor:pointer">
        <td class="checkbox-cell" onclick="event.stopPropagation()"><input type="checkbox" ${selectedItems.has(c.id) ? 'checked' : ''} onchange="toggleSelectClient('${c.id}', this.checked)"></td>
        <td><strong>${c.name || ''}</strong></td>
        <td>${leadTempTag(c.leadTemp || 'warm')}</td>
        <td>${c.contact || ''} ${waLink(c.contact)}</td>
        <td>${t('source.' + (c.source || 'video'))}</td>
        <td>${c.preferredArea || ''}</td>
        <td class="amount">${c.budgetMin || c.budgetMax ? fmtPrice(c.budgetMin) + ' - ' + fmtPrice(c.budgetMax) : '-'}</td>
        <td>${statusTag(c.status || 'new')}</td>
      </tr>`).join('')}</tbody>
    </table></div>`;
}

function toggleSelectClient(id, checked) {
  if (checked) selectedItems.add(id); else selectedItems.delete(id);
  renderClients();
}
function toggleAllClients(checked) {
  if (checked) clients.forEach(c => selectedItems.add(c.id)); else selectedItems.clear();
  renderClients();
}
async function bulkChangeStatus(status) {
  if (!status || selectedItems.size === 0) return;
  for (const id of selectedItems) {
    await api('/api/clients/' + id, { method: 'PUT', body: { status } });
  }
  selectedItems.clear();
  await loadData();
  renderClients();
  showToast(lang === 'zh' ? '批量更新成功' : 'Bulk update done');
}

async function openClientPanel(id) {
  const item = id ? clients.find(c => c.id === id) : null;
  const title = item ? (item.name || t('edit')) : t('add.client');
  const areas = settings.areas || [];
  const sources = settings.sources || [];
  const statuses = settings.statuses || [];

  document.getElementById('panelTitle').textContent = title;

  if (item) {
    // Tabs: info + followup
    document.getElementById('panelTabsContainer').innerHTML = `
      <div class="panel-tabs">
        <div class="panel-tab active" onclick="switchTab('info')" data-tab="info">${t('tab.info')}</div>
        <div class="panel-tab" onclick="switchTab('followup')" data-tab="followup">${t('tab.followup')}</div>
      </div>`;

    const followups = await api('/api/followups/' + id);

    document.getElementById('panelBody').innerHTML = `
      <div class="tab-content active" id="tabInfo">
        ${clientFormHTML(item, areas, sources, statuses)}
      </div>
      <div class="tab-content" id="tabFollowup">
        <div style="margin-bottom:16px">
          <div class="form-group"><label>${t('followup.action')}</label><textarea id="f-fuAction" rows="2" placeholder="${t('followup.placeholder')}"></textarea></div>
          <div class="form-row">
            <div class="form-group"><label>${t('followup.next')}</label><input id="f-fuNext" type="date"></div>
            <div style="display:flex;align-items:flex-end"><button class="btn-primary btn-sm" onclick="addFollowup('${id}')">${t('followup.add')}</button></div>
          </div>
        </div>
        <div class="timeline" id="followupTimeline">
          ${followups.map(f => `
            <div class="timeline-item ${f.auto ? 'auto' : ''}">
              <div class="timeline-date">${fmtDate(f.date)}</div>
              <div class="timeline-action">${f.action}</div>
              ${f.nextFollowUp ? `<div class="timeline-next">⏰ ${t('followup.next')}: ${fmtDate(f.nextFollowUp)}</div>` : ''}
            </div>`).join('') || `<p style="color:var(--text-light);font-size:13px">${lang === 'zh' ? '还没有跟进记录' : 'No follow-up records yet'}</p>`}
        </div>
      </div>`;
  } else {
    document.getElementById('panelTabsContainer').innerHTML = '';
    document.getElementById('panelBody').innerHTML = clientFormHTML(null, areas, sources, statuses);
    // Pre-select property if adding from a property view
    if (currentClientPropertyId && currentClientPropertyId !== '__all' && currentClientPropertyId !== '__none') {
      const propSelect = document.getElementById('f-propertyId');
      if (propSelect) propSelect.value = currentClientPropertyId;
    }
  }

  document.getElementById('panelFooter').innerHTML = `
    ${item ? `<button class="btn-danger" onclick="deleteClient('${item.id}')">${t('delete')}</button>` : ''}
    <button class="btn-secondary" onclick="closePanel()">${t('cancel')}</button>
    <button class="btn-primary" onclick="saveClient('${id || ''}')">${t('save')}</button>`;
  openPanel();
}

function clientFormHTML(item, areas, sources, statuses) {
  return `
    <div class="form-group"><label>${t('client.property')}</label>
      <select id="f-propertyId">
        <option value="">${t('client.selectProperty')}</option>
        ${properties.map(p => `<option value="${p.id}" ${item?.propertyId===p.id?'selected':''}>${p.name} (${p.area})</option>`).join('')}
      </select></div>
    <div class="form-group"><label>${t('client.name')} <span class="required">*</span></label><input id="f-cname" value="${item?.name || ''}"></div>
    <div class="form-group"><label>${t('client.contact')} <span class="required">*</span></label><input id="f-contact" value="${item?.contact || ''}"></div>
    <div class="form-row">
      <div class="form-group"><label>${t('client.source')}</label>
        <select id="f-source">${sources.map(s => `<option value="${s}" ${item?.source===s?'selected':''}>${t('source.' + s)}</option>`).join('')}</select></div>
      <div class="form-group"><label>${t('client.purpose')}</label>
        <select id="f-purpose"><option value="own-stay" ${item?.purpose==='own-stay'?'selected':''}>${t('purpose.own-stay')}</option><option value="investment" ${item?.purpose==='investment'?'selected':''}>${t('purpose.investment')}</option></select></div>
    </div>
    <div class="form-row">
      <div class="form-group"><label>${t('lead.temperature')}</label>
        <select id="f-leadTemp">
          <option value="hot" ${item?.leadTemp==='hot'?'selected':''}>${t('lead.hot')}</option>
          <option value="warm" ${!item?.leadTemp||item?.leadTemp==='warm'?'selected':''}>${t('lead.warm')}</option>
          <option value="cold" ${item?.leadTemp==='cold'?'selected':''}>${t('lead.cold')}</option>
        </select></div>
      <div class="form-group"><label>${t('client.status')}</label>
        <select id="f-cstatus">${statuses.map(s => `<option value="${s}" ${item?.status===s?'selected':''}>${t('cs.' + s)}</option>`).join('')}</select></div>
    </div>
    <div class="form-row">
      <div class="form-group"><label>${t('client.budgetMin')}</label><input id="f-budgetMin" type="number" value="${item?.budgetMin || ''}"></div>
      <div class="form-group"><label>${t('client.budgetMax')}</label><input id="f-budgetMax" type="number" value="${item?.budgetMax || ''}"></div>
    </div>
    <div class="form-row">
      <div class="form-group"><label>${t('client.area')}</label>
        <select id="f-carea">${areas.map(a => `<option ${item?.preferredArea===a?'selected':''}>${a}</option>`).join('')}<option value="__other">${lang === 'zh' ? '其他...' : 'Other...'}</option></select></div>
      <div class="form-group"><label>${t('client.rooms')}</label><input id="f-crooms" type="number" value="${item?.preferredRooms || ''}"></div>
    </div>
    <div class="form-group"><label>${t('client.notes')}</label><textarea id="f-cnotes" rows="3">${item?.notes || ''}</textarea></div>`;
}

function switchTab(tab) {
  document.querySelectorAll('.panel-tab').forEach(t => t.classList.toggle('active', t.dataset.tab === tab));
  document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
  document.getElementById(tab === 'info' ? 'tabInfo' : 'tabFollowup').classList.add('active');
}

async function saveClient(id) {
  const areaVal = document.getElementById('f-carea').value;
  const data = {
    propertyId: document.getElementById('f-propertyId').value || '',
    name: document.getElementById('f-cname').value.trim(),
    contact: document.getElementById('f-contact').value.trim(),
    source: document.getElementById('f-source').value,
    purpose: document.getElementById('f-purpose').value,
    leadTemp: document.getElementById('f-leadTemp').value,
    budgetMin: parseFloat(document.getElementById('f-budgetMin').value) || 0,
    budgetMax: parseFloat(document.getElementById('f-budgetMax').value) || 0,
    preferredArea: areaVal === '__other' ? prompt(lang === 'zh' ? '请输入地区：' : 'Enter area:') : areaVal,
    preferredRooms: parseInt(document.getElementById('f-crooms').value) || 0,
    status: document.getElementById('f-cstatus').value,
    notes: document.getElementById('f-cnotes').value.trim()
  };
  if (!data.name) { document.getElementById('f-cname').classList.add('form-error'); return; }
  if (!data.contact) { document.getElementById('f-contact').classList.add('form-error'); return; }

  if (id) {
    await api('/api/clients/' + id, { method: 'PUT', body: data });
  } else {
    await api('/api/clients', { method: 'POST', body: data });
  }
  await loadData();
  closePanel();
  renderClients();
  showToast(lang === 'zh' ? '储存成功' : 'Saved successfully');
}

async function addFollowup(clientId) {
  const action = document.getElementById('f-fuAction').value.trim();
  if (!action) { document.getElementById('f-fuAction').classList.add('form-error'); return; }
  const nextDate = document.getElementById('f-fuNext').value;
  await api('/api/followups', { method: 'POST', body: { clientId, date: new Date().toISOString().slice(0, 10), action, nextFollowUp: nextDate } });
  openClientPanel(clientId);
  setTimeout(() => switchTab('followup'), 100);
  showToast(lang === 'zh' ? '跟进记录已新增' : 'Follow-up added');
}

async function deleteClient(id) {
  showConfirm(async () => {
    await api('/api/clients/' + id, { method: 'DELETE' });
    await loadData();
    closePanel();
    renderClients();
    showToast(lang === 'zh' ? '已删除' : 'Deleted');
  });
}

// =================== MATCHING ===================
let matchClientId = '';
function renderMatching() {
  const el = document.getElementById('page-matching');
  el.innerHTML = `
    <div class="filters">
      <select class="filter-select" style="min-width:240px" onchange="matchClientId=this.value;doMatch()" id="matchClientSelect">
        <option value="">${t('match.select')}</option>
        ${clients.filter(c => !['closed','lost'].includes(c.status)).map(c => `<option value="${c.id}" ${matchClientId===c.id?'selected':''}>${c.name} · ${c.preferredArea || ''} · ${fmtPrice(c.budgetMax)}</option>`).join('')}
      </select>
    </div>
    <div id="matchResults">
      <div class="empty"><div class="icon">🔗</div><p>${t('match.hint')}</p></div>
    </div>`;
  if (matchClientId) doMatch();
}

async function doMatch() {
  if (!matchClientId) return;
  const result = await api('/api/match/' + matchClientId);
  const el = document.getElementById('matchResults');
  const c = result.client;
  const matches = result.matches || [];

  if (matches.length === 0) {
    el.innerHTML = `<div style="margin-top:16px;padding:12px 16px;background:#fff;border-radius:8px;border:1px solid var(--border)">
      <p style="margin-bottom:8px"><strong>${c.name}</strong> · ${t('purpose.' + c.purpose)} · ${fmtPrice(c.budgetMin)} - ${fmtPrice(c.budgetMax)} · ${c.preferredArea || ''} · ${c.preferredRooms || '?'}${lang === 'zh' ? '房' : 'R'}</p>
      <p style="color:var(--text-light)">${t('match.empty')}</p></div>`;
    return;
  }

  el.innerHTML = `
    <div style="margin:16px 0 12px;padding:12px 16px;background:#fff;border-radius:8px;border:1px solid var(--border)">
      <p><strong>${c.name}</strong> · ${t('purpose.' + c.purpose)} · ${fmtPrice(c.budgetMin)} - ${fmtPrice(c.budgetMax)} · ${c.preferredArea || ''} · ${c.preferredRooms || '?'}${lang === 'zh' ? '房' : 'R'}</p>
    </div>
    <h3 style="margin-bottom:12px">${t('match.result')} (${matches.length})</h3>
    ${matches.map(m => `
      <div class="match-card" onclick="currentPropertyId='${m.projectId}';navigateTo('properties')">
        <div style="display:flex;justify-content:space-between;align-items:center">
          <h4>${m.projectName} <span style="font-weight:400;font-size:12px;color:var(--text-light)">— ${m.unit.typeName || ''}</span></h4>
          <span class="match-score">${t('match.score')} ${m._matchScore || 0}/6</span>
        </div>
        <div class="details">
          ${m.area} · ${fmtPrice(m.unit.price)} · ${m.unit.size}sqft · ${m.unit.rooms}B${m.unit.bathrooms}B · ${m.unit.facing || ''}<br>
          ${m.highlights ? m.highlights.substring(0, 100) + (m.highlights.length > 100 ? '...' : '') : ''}
        </div>
      </div>`).join('')}`;
}

// =================== CONTENT ===================
let contentSearch = '', contentFilter = '';
function renderContent() {
  const el = document.getElementById('page-content');
  let items = [...contentItems];
  if (contentSearch) items = items.filter(c => (c.title || '').toLowerCase().includes(contentSearch.toLowerCase()));
  if (contentFilter) items = items.filter(c => c.status === contentFilter);
  items.sort((a, b) => (a.scheduledDate || '').localeCompare(b.scheduledDate || ''));

  if (contentItems.length === 0) {
    el.innerHTML = `<div class="empty"><div class="icon">📹</div><p>${t('empty.content')}</p><button class="btn-primary" onclick="openContentPanel()">${t('add.content')}</button></div>`;
    return;
  }

  el.innerHTML = `
    <div class="filters">
      <div class="search-box"><input placeholder="${t('search')}" value="${contentSearch}" oninput="contentSearch=this.value;renderContent()"></div>
      <select class="filter-select" onchange="contentFilter=this.value;renderContent()">
        <option value="">${t('all')}</option>
        <option value="idea" ${contentFilter==='idea'?'selected':''}>${t('cstatus.idea')}</option>
        <option value="scripting" ${contentFilter==='scripting'?'selected':''}>${t('cstatus.scripting')}</option>
        <option value="filming" ${contentFilter==='filming'?'selected':''}>${t('cstatus.filming')}</option>
        <option value="editing" ${contentFilter==='editing'?'selected':''}>${t('cstatus.editing')}</option>
        <option value="published" ${contentFilter==='published'?'selected':''}>${t('cstatus.published')}</option>
      </select>
    </div>
    <div class="table-wrap"><table>
      <thead><tr>
        <th>${t('content.title')}</th><th>${t('content.type')}</th><th>${t('content.date')}</th>
        <th>${t('content.platform')}</th><th>${t('content.status')}</th>
      </tr></thead>
      <tbody>${items.map(c => `<tr onclick="openContentPanel('${c.id}')" style="cursor:pointer">
        <td><strong>${c.title || ''}</strong></td>
        <td>${typeTag(c.type || 'property', 'ctype')}</td>
        <td>${fmtDate(c.scheduledDate)}</td>
        <td>${c.platform || ''}</td>
        <td>${typeTag(c.status || 'idea', 'cstatus')}</td>
      </tr>`).join('')}</tbody>
    </table></div>`;
}

function openContentPanel(id) {
  const item = id ? contentItems.find(c => c.id === id) : null;
  const title = item ? (item.title || t('edit')) : t('add.content');

  document.getElementById('panelTitle').textContent = title;
  document.getElementById('panelTabsContainer').innerHTML = '';
  document.getElementById('panelBody').innerHTML = `
    <div class="form-group"><label>${t('content.title')} <span class="required">*</span></label><input id="f-ctitle" value="${item?.title || ''}"></div>
    <div class="form-row">
      <div class="form-group"><label>${t('content.type')}</label>
        <select id="f-ctype"><option value="property" ${item?.type==='property'?'selected':''}>${t('ctype.property')}</option><option value="knowledge" ${item?.type==='knowledge'?'selected':''}>${t('ctype.knowledge')}</option><option value="news" ${item?.type==='news'?'selected':''}>${t('ctype.news')}</option></select></div>
      <div class="form-group"><label>${t('content.status')}</label>
        <select id="f-ctstatus"><option value="idea" ${item?.status==='idea'?'selected':''}>${t('cstatus.idea')}</option><option value="scripting" ${item?.status==='scripting'?'selected':''}>${t('cstatus.scripting')}</option><option value="filming" ${item?.status==='filming'?'selected':''}>${t('cstatus.filming')}</option><option value="editing" ${item?.status==='editing'?'selected':''}>${t('cstatus.editing')}</option><option value="published" ${item?.status==='published'?'selected':''}>${t('cstatus.published')}</option></select></div>
    </div>
    <div class="form-row">
      <div class="form-group"><label>${t('content.date')}</label><input id="f-ctdate" type="date" value="${item?.scheduledDate || ''}"></div>
      <div class="form-group"><label>${t('content.platform')}</label><input id="f-ctplatform" value="${item?.platform || ''}" placeholder="e.g. 小红书, YouTube, TikTok"></div>
    </div>
    <div class="form-group"><label>${t('content.script')}</label><textarea id="f-ctscript" rows="6">${item?.script || ''}</textarea></div>
    <div class="form-group"><label>${t('content.notes')}</label><textarea id="f-ctnotes" rows="3">${item?.notes || ''}</textarea></div>`;

  document.getElementById('panelFooter').innerHTML = `
    ${item ? `<button class="btn-danger" onclick="deleteContent('${item.id}')">${t('delete')}</button>` : ''}
    <button class="btn-secondary" onclick="closePanel()">${t('cancel')}</button>
    <button class="btn-primary" onclick="saveContent('${id || ''}')">${t('save')}</button>`;
  openPanel();
}

async function saveContent(id) {
  const data = {
    title: document.getElementById('f-ctitle').value.trim(),
    type: document.getElementById('f-ctype').value,
    status: document.getElementById('f-ctstatus').value,
    scheduledDate: document.getElementById('f-ctdate').value,
    platform: document.getElementById('f-ctplatform').value.trim(),
    script: document.getElementById('f-ctscript').value.trim(),
    notes: document.getElementById('f-ctnotes').value.trim()
  };
  if (!data.title) { document.getElementById('f-ctitle').classList.add('form-error'); return; }

  if (id) {
    await api('/api/content/' + id, { method: 'PUT', body: data });
  } else {
    await api('/api/content', { method: 'POST', body: data });
  }
  await loadData();
  closePanel();
  renderContent();
  showToast(lang === 'zh' ? '储存成功' : 'Saved successfully');
}

async function deleteContent(id) {
  showConfirm(async () => {
    await api('/api/content/' + id, { method: 'DELETE' });
    await loadData();
    closePanel();
    renderContent();
    showToast(lang === 'zh' ? '已删除' : 'Deleted');
  });
}

// =================== SETTINGS ===================
function renderSettings() {
  const el = document.getElementById('page-settings');
  const sections = [
    { key: 'statuses', label: t('settings.statuses'), prefix: 'cs' },
    { key: 'sources', label: t('settings.sources'), prefix: 'source' },
    { key: 'areas', label: t('settings.areas'), prefix: null },
    { key: 'persons', label: t('settings.persons'), prefix: null }
  ];

  const currentUser = localStorage.getItem('username') || 'demo';
  el.innerHTML = `
    <div class="settings-section" style="border:2px solid var(--primary);border-radius:var(--radius);padding:20px;margin-bottom:24px;background:#f8faff">
      <h3>🔐 ${t('settings.account')}</h3>
      <div style="margin-top:12px;display:grid;gap:12px;max-width:400px">
        <div class="form-group"><label>${t('settings.currentUser')}</label><input id="f-curUser" value="${currentUser}"></div>
        <div class="form-group"><label>${t('settings.currentPw')} <span class="required">*</span></label><input id="f-curPw" type="password" placeholder="${lang==='zh'?'输入目前密码':'Enter current password'}"></div>
        <div class="form-group"><label>${t('settings.newUsername')}</label><input id="f-newUser" value="${currentUser}"></div>
        <div class="form-group"><label>${t('settings.newPw')} <span class="required">*</span></label><input id="f-newPw" type="password" placeholder="${lang==='zh'?'输入新密码':'Enter new password'}"></div>
        <div class="form-group"><label>${t('settings.confirmPw')}</label><input id="f-confirmPw" type="password" placeholder="${lang==='zh'?'再输入一次新密码':'Confirm new password'}"></div>
        <div id="pwMsg" style="font-size:13px;display:none"></div>
        <button class="btn-primary" onclick="changeCredentials()" style="justify-self:start">${t('settings.changePw')}</button>
      </div>
    </div>` +
    sections.map(s => `
    <div class="settings-section">
      <h3>${s.label}</h3>
      <div class="tag-list">${(settings[s.key] || []).map(v => `
        <span class="tag tag-${v}">${s.prefix ? t(s.prefix + '.' + v) : v}<span class="remove" onclick="removeSetting('${s.key}','${v}')">&times;</span></span>`).join('')}
      </div>
      <div class="add-tag">
        <input id="add-${s.key}" placeholder="${t('settings.add')}..." onkeydown="if(event.key==='Enter')addSetting('${s.key}')">
        <button class="btn-secondary btn-sm" onclick="addSetting('${s.key}')">${t('settings.add')}</button>
      </div>
    </div>`).join('');
}

async function addSetting(key) {
  const input = document.getElementById('add-' + key);
  const val = input.value.trim();
  if (!val) return;
  if (!settings[key]) settings[key] = [];
  if (settings[key].includes(val)) return;
  settings[key].push(val);
  await api('/api/settings', { method: 'PUT', body: settings });
  input.value = '';
  renderSettings();
}

async function removeSetting(key, val) {
  settings[key] = settings[key].filter(v => v !== val);
  await api('/api/settings', { method: 'PUT', body: settings });
  renderSettings();
}

async function changeCredentials() {
  const curUser = document.getElementById('f-curUser').value.trim();
  const curPw = document.getElementById('f-curPw').value;
  const newUser = document.getElementById('f-newUser').value.trim();
  const newPw = document.getElementById('f-newPw').value;
  const confirmPw = document.getElementById('f-confirmPw').value;
  const msgEl = document.getElementById('pwMsg');

  if (!curPw) { msgEl.style.display='block'; msgEl.style.color='var(--danger)'; msgEl.textContent=lang==='zh'?'请输入目前密码':'Enter current password'; return; }
  if (!newPw) { msgEl.style.display='block'; msgEl.style.color='var(--danger)'; msgEl.textContent=lang==='zh'?'请输入新密码':'Enter new password'; return; }
  if (newPw !== confirmPw) { msgEl.style.display='block'; msgEl.style.color='var(--danger)'; msgEl.textContent=lang==='zh'?'新密码不一致':'Passwords do not match'; return; }

  const r = await api('/api/change-credentials', { method: 'POST', body: { currentUsername: curUser, currentPassword: curPw, newUsername: newUser, newPassword: newPw } });
  if (r.error) {
    msgEl.style.display='block'; msgEl.style.color='var(--danger)';
    msgEl.textContent = r.error === 'Current password is wrong' ? (lang==='zh'?'目前密码错误':'Current password is wrong') : (r.error === 'Username already exists' ? (lang==='zh'?'用户名已存在':'Username already exists') : r.error);
  } else {
    msgEl.style.display='block'; msgEl.style.color='var(--success)'; msgEl.textContent=t('settings.pwChanged');
    setTimeout(() => { localStorage.removeItem('token'); localStorage.removeItem('username'); location.href='/login.html'; }, 2000);
  }
}

// =================== IMPORT / EXPORT ===================
let importType = 'properties';
let importFile = null;

function openImport(type) {
  importType = type;
  importFile = null;
  document.getElementById('importPreview').style.display = 'none';
  document.getElementById('importBtn').style.display = 'none';
  document.getElementById('importOverlay').classList.add('show');
}

function closeImport() {
  document.getElementById('importOverlay').classList.remove('show');
  document.getElementById('fileInput').value = '';
}

document.getElementById('fileInput').addEventListener('change', e => {
  if (e.target.files[0]) handleImportFile(e.target.files[0]);
});

const dropZone = document.getElementById('dropZone');
dropZone.addEventListener('dragover', e => { e.preventDefault(); dropZone.classList.add('dragover'); });
dropZone.addEventListener('dragleave', () => dropZone.classList.remove('dragover'));
dropZone.addEventListener('drop', e => {
  e.preventDefault();
  dropZone.classList.remove('dragover');
  if (e.dataTransfer.files[0]) handleImportFile(e.dataTransfer.files[0]);
});

function handleImportFile(file) {
  importFile = file;
  dropZone.innerHTML = `<p>📄 ${file.name}</p>`;
  document.getElementById('importBtn').style.display = '';
}

async function doImport() {
  if (!importFile) return;
  const formData = new FormData();
  formData.append('file', importFile);
  formData.append('type', importType);
  const r = await fetch('/api/import', { method: 'POST', body: formData });
  const result = await r.json();
  if (result.error) { alert(result.error); return; }
  await loadData();
  closeImport();
  renderCurrentPage();
  showToast(`${lang === 'zh' ? '汇入成功：' : 'Imported: '}${result.imported} ${lang === 'zh' ? '笔' : 'records'}`);
}

function exportData(type) {
  window.open('/api/export?type=' + type, '_blank');
}

// =================== PANEL ===================
function openPanel() {
  document.getElementById('panel').classList.add('show');
  document.getElementById('panelOverlay').classList.add('show');
}

function closePanel() {
  document.getElementById('panel').classList.remove('show');
  document.getElementById('panelOverlay').classList.remove('show');
}

// ESC to close
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closePanel();
  if (e.key === 'Enter' && e.target.closest('.panel')) {
    const saveBtn = document.querySelector('.panel-footer .btn-primary');
    if (saveBtn && !e.target.matches('textarea')) saveBtn.click();
  }
});

// =================== UI HELPERS ===================
function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  setTimeout(() => el.classList.remove('show'), 3000);
}

let confirmCallback = null;
function showConfirm(callback, msg) {
  confirmCallback = callback;
  document.getElementById('confirmMsg').textContent = msg || t('confirm.delete');
  document.getElementById('confirmOverlay').classList.add('show');
}
function closeConfirm() {
  document.getElementById('confirmOverlay').classList.remove('show');
  confirmCallback = null;
}
document.getElementById('confirmBtn').addEventListener('click', () => {
  if (confirmCallback) confirmCallback();
  closeConfirm();
});

function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('open');
  document.getElementById('mobileOverlay').classList.toggle('show');
}

function logout() {
  localStorage.removeItem('token');
  localStorage.removeItem('username');
  location.href = '/login.html';
}

// =================== INIT ===================
async function init() {
  await loadData();
  updateI18n();
  renderDashboard();
}

init();
