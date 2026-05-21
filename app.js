// ---- NAVIGATION ----
const pageTitles = {
  dashboard: 'Grant Management',
  funders: 'Funders',
  'funder-detail': 'Funder Detail',
  contacts: 'Grant Contacts',
  opportunities: 'Grant Opportunities',
  'opp-detail': 'Opportunity Detail',
  applications: 'Grant Applications',
  awards: 'Awarded Grants',
  'award-detail': 'Award Detail',
  budget: 'Budget Tracker',
  reports: 'Grant Reports',
  deliverables: 'Deliverables & Milestones',
  documents: 'Documents',
  activities: 'Activities & Notes',
};

const navMap = {
  dashboard: 'nav-dashboard',
  funders: 'nav-funders',
  'funder-detail': 'nav-funders',
  contacts: 'nav-contacts',
  opportunities: 'nav-opportunities',
  'opp-detail': 'nav-opportunities',
  applications: 'nav-applications',
  awards: 'nav-awards',
  'award-detail': 'nav-awards',
  budget: 'nav-budget',
  reports: 'nav-reports',
  deliverables: 'nav-deliverables',
  documents: 'nav-documents',
  activities: 'nav-activities',
};

function navigate(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  const target = document.getElementById('page-' + page);
  if (target) target.classList.add('active');
  document.getElementById('header-module-name').textContent = pageTitles[page] || page;
  const navId = navMap[page];
  if (navId) {
    const navEl = document.getElementById(navId);
    if (navEl) navEl.classList.add('active');
  }
  window.scrollTo(0, 0);
}

// ---- SIDEBAR SECTIONS ----
function toggleSection(id) {
  const sec = document.getElementById(id);
  const chev = document.getElementById('chev-' + id);
  if (!sec) return;
  sec.classList.toggle('collapsed');
  if (chev) chev.textContent = sec.classList.contains('collapsed') ? '∨' : '∧';
}

function toggleSidebar() {
  const sb = document.getElementById('sidebar');
  sb.style.display = sb.style.display === 'none' ? '' : 'none';
}

// ---- MODALS ----
function openModal(id) { document.getElementById(id).classList.add('open'); }
function closeModal(id) { document.getElementById(id).classList.remove('open'); }
document.querySelectorAll('.modal-overlay').forEach(overlay => {
  overlay.addEventListener('click', function(e) {
    if (e.target === this) this.classList.remove('open');
  });
});

// ---- TABS ----
function switchTab(el, targetId) {
  const tabsBar = el.closest('.tabs-bar');
  tabsBar.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
  const page = el.closest('.page');
  const prefix = targetId.split('-')[0];
  page.querySelectorAll(`[id^="${prefix}-"]`).forEach(c => c.style.display = 'none');
  const target = document.getElementById(targetId);
  if (target) target.style.display = 'block';
}

// ---- FUNDER DATA ----
const funders = {
  f1: { name: 'Sunrise Foundation', sub: 'Foundation · Education, Youth · USA', status: 'Active', statusClass: 'badge-green', type: 'Foundation', country: 'USA', focus: 'Education, Youth', cycle: 'Annual', min: '$50,000', max: '$200,000', web: 'sunrisefoundation.org', email: 'grants@sunrisefoundation.org', rel: 'Active', notes: 'Sunrise Foundation prefers detailed impact metrics. Program officer Sarah Johnson is responsive via email. Annual deadline is typically in June. They favour multi-year applications.' },
  f2: { name: 'Meridian Trust', sub: 'Trust · Health, Community · USA', status: 'Prospect', statusClass: 'badge-orange', type: 'Trust', country: 'USA', focus: 'Health, Community', cycle: 'Rolling', min: '$25,000', max: '$250,000', web: 'meridiantrust.org', email: 'grants@meridiantrust.org', rel: 'Prospect', notes: 'Meridian Trust runs rolling applications. Strong interest in community health programs. Has funded Rural Health Access previously.' },
  f3: { name: 'Lakewood Foundation', sub: 'Foundation · Women, Empowerment · Canada', status: 'Active', statusClass: 'badge-green', type: 'Foundation', country: 'Canada', focus: 'Women, Empowerment', cycle: 'Bi-Annual', min: '$30,000', max: '$100,000', web: 'lakewoodfdn.ca', email: 'info@lakewoodfdn.ca', rel: 'Active', notes: 'Lakewood Foundation focuses on women-led programs in underserved communities. Bi-annual deadlines in Jan and Jul.' },
  f4: { name: 'TechBridge Grants', sub: 'Corporate · Digital, Technology · USA', status: 'Active', statusClass: 'badge-green', type: 'Corporate', country: 'USA', focus: 'Digital, Technology', cycle: 'Annual', min: '$50,000', max: '$150,000', web: 'techbridgegrants.org', email: 'grants@techbridge.org', rel: 'Active', notes: 'TechBridge Grants focuses on digital inclusion and technology access for underserved communities.' },
  f5: { name: 'Harvest Foundation', sub: 'Foundation · Food Security, Agriculture · USA', status: 'Active', statusClass: 'badge-green', type: 'Foundation', country: 'USA', focus: 'Food Security, Agriculture', cycle: 'Annual', min: '$40,000', max: '$120,000', web: 'harvestfdn.org', email: 'r.osei@harvestfdn.org', rel: 'Active', notes: 'Harvest Foundation funds food security and agricultural sustainability programs. Robert Osei is the program officer.' },
  f6: { name: 'Pinnacle Social Fund', sub: 'Government · Social Services · India', status: 'Lapsed', statusClass: 'badge-gray', type: 'Government', country: 'India', focus: 'Social Services', cycle: 'Annual', min: '$10,000', max: '$80,000', web: 'pinnaclesocialfund.in', email: 'grants@psf.in', rel: 'Lapsed', notes: 'Previously funded a social services program in 2024. Last grant period has ended. Renewal pending review.' },
};

function showFunderDetail(id) {
  const d = funders[id];
  if (!d) return;
  document.getElementById('fd-breadcrumb').textContent = d.name;
  document.getElementById('fd-name').textContent = d.name;
  document.getElementById('fd-name2').textContent = d.name;
  document.getElementById('fd-sub').textContent = d.sub;
  document.getElementById('fd-status-badge').textContent = d.status;
  document.getElementById('fd-status-badge').className = 'badge ' + d.statusClass;
  document.getElementById('fd-type').textContent = d.type;
  document.getElementById('fd-country').textContent = d.country;
  document.getElementById('fd-focus').textContent = d.focus;
  document.getElementById('fd-cycle').textContent = d.cycle;
  document.getElementById('fd-min').textContent = d.min;
  document.getElementById('fd-max').textContent = d.max;
  document.getElementById('fd-web').textContent = d.web;
  document.getElementById('fd-email').textContent = d.email;
  document.getElementById('fd-rel').textContent = d.rel;
  document.getElementById('fd-notes').textContent = d.notes;
  // Reset tabs
  const tabsBar = document.querySelector('#page-funder-detail .tabs-bar');
  tabsBar.querySelectorAll('.tab').forEach((t, i) => { t.classList.toggle('active', i === 0); });
  ['fdt-summary','fdt-grants','fdt-contacts','fdt-activity'].forEach((id, i) => {
    const el = document.getElementById(id);
    if (el) el.style.display = i === 0 ? 'block' : 'none';
  });
  navigate('funder-detail');
}

// ---- OPPORTUNITY DATA ----
const stages = ['Prospect','LOI Submitted','Full Proposal','Submitted','Decision Pending','Awarded','Declined'];
const stageClasses = { 'Prospect':'badge-gray','LOI Submitted':'badge-orange','Full Proposal':'badge-blue','Submitted':'badge-teal','Decision Pending':'badge-yellow','Awarded':'badge-green','Declined':'badge-red' };

const opportunities = {
  opp1: { title: 'Youth Education Initiative', funder: 'Sunrise Foundation', funderKey: 'f1', type: 'Project Grant', amount: '$150,000', loi: 'May 1, 2026', deadline: 'Jun 15, 2026', staff: 'Arjun Kumar', prob: '65%', stage: 'Full Proposal', stageIdx: 2, awardKey: null },
  opp2: { title: 'Community Health Program', funder: 'Meridian Trust', funderKey: 'f2', type: 'Program Grant', amount: '$200,000', loi: 'May 5, 2026', deadline: 'Jul 1, 2026', staff: 'Riya Sharma', prob: '50%', stage: 'LOI Submitted', stageIdx: 1, awardKey: null },
  opp3: { title: 'Women Empowerment Fund', funder: 'Lakewood Foundation', funderKey: 'f3', type: 'Project Grant', amount: '$75,000', loi: 'Mar 10, 2026', deadline: 'May 30, 2026', staff: 'Neha Patel', prob: '70%', stage: 'Decision Pending', stageIdx: 4, awardKey: 'aw3' },
  opp4: { title: 'Digital Literacy Project', funder: 'TechBridge Grants', funderKey: 'f4', type: 'Capacity Building', amount: '$120,000', loi: '—', deadline: 'Aug 10, 2026', staff: 'Arjun Kumar', prob: '40%', stage: 'Prospect', stageIdx: 0, awardKey: null },
  opp5: { title: 'Food Security Grant', funder: 'Harvest Foundation', funderKey: 'f5', type: 'Program Grant', amount: '$90,000', loi: 'Jan 20, 2026', deadline: '—', staff: 'Riya Sharma', prob: '100%', stage: 'Awarded', stageIdx: 5, awardKey: 'aw1' },
  opp6: { title: 'Rural Health Access', funder: 'Meridian Trust', funderKey: 'f2', type: 'Project Grant', amount: '$65,000', loi: 'Dec 15, 2025', deadline: '—', staff: 'Neha Patel', prob: '100%', stage: 'Awarded', stageIdx: 5, awardKey: 'aw2' },
};

let currentOpp = null;

function showOppDetail(id) {
  const d = opportunities[id];
  if (!d) return;
  currentOpp = { id, ...d };
  document.getElementById('od-breadcrumb').textContent = d.title;
  document.getElementById('od-title').textContent = d.title;
  document.getElementById('od-funder-link').textContent = d.funder;
  document.getElementById('od-funder-link').onclick = () => showFunderDetail(d.funderKey);
  document.getElementById('od-stage-badge').textContent = d.stage;
  document.getElementById('od-stage-badge').className = 'badge ' + (stageClasses[d.stage] || 'badge-gray');
  document.getElementById('od-amount').textContent = d.amount;
  document.getElementById('od-type').textContent = d.type;
  document.getElementById('od-loi').textContent = d.loi;
  document.getElementById('od-deadline').textContent = d.deadline;
  document.getElementById('od-staff').textContent = d.staff;
  document.getElementById('od-prob').textContent = d.prob;
  buildTimeline(d.stageIdx);
  // If awarded, show link to award
  const advBtn = document.getElementById('od-advance-btn');
  if (d.stage === 'Awarded' && d.awardKey) {
    advBtn.textContent = '→ View Award';
    advBtn.onclick = () => showAwardDetail(d.awardKey);
  } else {
    advBtn.textContent = '→ Advance Stage';
    advBtn.onclick = advanceStage;
  }
  // Reset tabs
  const tabsBar = document.querySelector('#page-opp-detail .tabs-bar');
  tabsBar.querySelectorAll('.tab').forEach((t, i) => t.classList.toggle('active', i === 0));
  ['odt-summary','odt-application','odt-documents','odt-activity'].forEach((tid, i) => {
    const el = document.getElementById(tid);
    if (el) el.style.display = i === 0 ? 'block' : 'none';
  });
  navigate('opp-detail');
}

function buildTimeline(currentIdx) {
  const container = document.getElementById('od-timeline');
  container.innerHTML = '';
  stages.slice(0, 6).forEach((s, i) => {
    const item = document.createElement('div');
    item.className = 'stage-item';
    const isDone = i < currentIdx;
    const isCurrent = i === currentIdx;
    const dotClass = isDone ? 'done' : isCurrent ? 'current' : '';
    const icon = isDone ? '✅' : isCurrent ? '🔵' : '⬜';
    item.innerHTML = `
      <div class="stage-line">
        <div class="stage-dot ${dotClass}"></div>
        ${i < 5 ? '<div class="stage-vline"></div>' : ''}
      </div>
      <div class="stage-content">
        <div class="stage-title">${icon} ${s}</div>
        <div class="stage-date">${isDone ? 'Completed' : isCurrent ? 'Current' : 'Pending'}</div>
      </div>`;
    container.appendChild(item);
  });
}

function advanceStage() {
  if (!currentOpp) return;
  const nextIdx = Math.min(currentOpp.stageIdx + 1, stages.length - 1);
  currentOpp.stageIdx = nextIdx;
  currentOpp.stage = stages[nextIdx];
  opportunities[currentOpp.id].stageIdx = nextIdx;
  opportunities[currentOpp.id].stage = stages[nextIdx];
  document.getElementById('od-stage-badge').textContent = stages[nextIdx];
  document.getElementById('od-stage-badge').className = 'badge ' + (stageClasses[stages[nextIdx]] || 'badge-gray');
  buildTimeline(nextIdx);
  if (stages[nextIdx] === 'Awarded') {
    const advBtn = document.getElementById('od-advance-btn');
    advBtn.textContent = '→ View Award';
    advBtn.onclick = () => alert('Create award record to link here.');
  }
}

// ---- AWARD DATA ----
const awards = {
  aw1: { title: 'Food Security Grant', funder: 'Harvest Foundation', funderKey: 'f5', sub: 'Harvest Foundation · Restricted · Apr 2026 – Mar 2027', status: 'Active', statusClass: 'badge-green', hasAlert: true },
  aw2: { title: 'Rural Health Access', funder: 'Meridian Trust', funderKey: 'f2', sub: 'Meridian Trust · Unrestricted · Mar 2026 – Feb 2027', status: 'Active', statusClass: 'badge-green', hasAlert: false },
  aw3: { title: 'Women Empowerment Fund', funder: 'Lakewood Foundation', funderKey: 'f3', sub: 'Lakewood Foundation · Restricted · Jan 2026 – Dec 2026', status: 'Active', statusClass: 'badge-green', hasAlert: false },
  aw4: { title: 'After School Program', funder: 'Sunrise Foundation', funderKey: 'f1', sub: 'Sunrise Foundation · Restricted · Jan 2025 – Dec 2025', status: 'Completed', statusClass: 'badge-gray', hasAlert: false },
};

function showAwardDetail(id) {
  const d = awards[id];
  if (!d) return;
  document.getElementById('awd-breadcrumb').textContent = d.title;
  document.getElementById('awd-title').textContent = d.title;
  document.getElementById('awd-funder-link').textContent = d.funder;
  document.getElementById('awd-funder-link').onclick = () => showFunderDetail(d.funderKey);
  document.getElementById('awd-status-badge').textContent = d.status;
  document.getElementById('awd-status-badge').className = 'badge ' + d.statusClass;
  const alert = document.getElementById('awd-alert');
  alert.style.display = d.hasAlert ? 'flex' : 'none';
  // sub title
  document.querySelector('#page-award-detail .detail-sub-title').innerHTML =
    `<span class="link-cell" id="awd-funder-link" onclick="showFunderDetail('${d.funderKey}')">${d.funder}</span> · ${d.sub.replace(d.funder + ' · ', '')}`;
  // Reset tabs
  const tabsBar = document.querySelector('#page-award-detail .tabs-bar');
  tabsBar.querySelectorAll('.tab').forEach((t, i) => t.classList.toggle('active', i === 0));
  ['awt-summary','awt-budget','awt-reports','awt-deliverables','awt-documents','awt-activity'].forEach((tid, i) => {
    const el = document.getElementById(tid);
    if (el) el.style.display = i === 0 ? 'block' : 'none';
  });
  navigate('award-detail');
}

// ---- TABLE FILTER ----
function filterTable(input, tableId) {
  const q = input.value.toLowerCase();
  const rows = document.querySelectorAll('#' + tableId + ' tbody tr');
  rows.forEach(row => {
    row.style.display = row.textContent.toLowerCase().includes(q) ? '' : 'none';
  });
}

// ---- KANBAN TOGGLE ----
let kanbanVisible = false;
function toggleKanban() {
  kanbanVisible = !kanbanVisible;
  document.getElementById('opp-list-view').style.display = kanbanVisible ? 'none' : '';
  document.getElementById('opp-kanban-view').style.display = kanbanVisible ? '' : 'none';
}

// ---- INIT ----
navigate('dashboard');
