const DAYS = ['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
const WEEK_DAYS = ['١','٢','٣','٤','٥','٦','٧'];

const SECTIONS = [
  {
    title: 'الحفظ',
    icon: `<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><rect x="2" y="2" width="12" height="12" rx="2" fill="none" stroke="white" stroke-width="1.4"/><line x1="4" y1="5.5" x2="12" y2="5.5" stroke="white" stroke-width="1.2"/><line x1="4" y1="8" x2="12" y2="8" stroke="rgba(255,255,255,0.7)" stroke-width="1"/><line x1="4" y1="10.5" x2="9" y2="10.5" stroke="rgba(255,255,255,0.5)" stroke-width="1"/></svg>`,
    tasks: [
      { id: 't1', label: 'حفظ النّصاب عن ظهر قلب', icon: 'book' },
      { id: 't2', label: 'سماع النصاب يومياً من الشيخ إبراهيم الأخضر والمنشاوي', icon: 'ear' },
      { id: 't3', label: 'تكرار سماع النصاب ١٠ مرات فأكثر من الشيخ إبراهيم الأخضر يومياً', icon: 'repeat' },
      { id: 't4', label: 'تكرار تسميع النصاب غيباً ١٠ مرات', icon: 'mic' },
    ]
  },
  {
    title: 'المراجعة',
    icon: `<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="6" stroke="white" stroke-width="1.4" fill="none"/><path d="M5 7 Q8 4 11 7" stroke="white" stroke-width="1.3" fill="none" stroke-linecap="round"/><path d="M11 9 Q8 12 5 9" stroke="white" stroke-width="1.3" fill="none" stroke-linecap="round"/><polyline points="10,5 11,7 9,7" fill="white"/><polyline points="6,11 5,9 7,9" fill="white"/></svg>`,
    tasks: [
      { id: 't5', label: 'التسميع والمراجعة مع الرفيقة يومياً', icon: 'people' },
      { id: 't6', label: 'تسميع النّصاب مرة واحدة بطريقة متقنة على المسجّل', icon: 'rec' },
      { id: 't7', label: 'تسميع المراجعة غيباً على رفيقة بطريقة متقنة', icon: 'check2' },
      { id: 't8', label: 'الصلاة بالمحفوظ', icon: 'pray' },
      { id: 't9', label: 'مُراجعة ورد الحفظ السّابق يومياً', icon: 'clock' },
    ]
  },
  {
    title: 'التفسير',
    icon: `<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M2 3 Q8 1 14 3 L14 13 Q8 11 2 13 Z" stroke="white" stroke-width="1.4" fill="none"/><line x1="8" y1="2" x2="8" y2="12" stroke="rgba(255,255,255,0.5)" stroke-width="0.8"/></svg>`,
    tasks: [
      { id: 't10', label: 'سماع تربيط الربع من أ. أمل ثابت', icon: 'listen' },
      { id: 't11', label: 'قراءة التفسير من تفسير ابن عثيمين / أو سماع دروس الشيخ عثمان الخميس', icon: 'book2' },
      { id: 't12', label: 'تدوين فوائد التفسير', icon: 'pen' }, // تم ربط هذه المهمة بخانة الكتابة
    ]
  },
  {
    title: 'التجويد',
    icon: `<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="6" stroke="white" stroke-width="1.4" fill="none"/><text x="8" y="12" text-anchor="middle" font-size="8" fill="white" font-family="Tajawal" font-weight="700">ت</text></svg>`,
    tasks: [
      { id: 't14', label: 'دروس التجويد', icon: 'tajwid' },
      { id: 't15', label: 'سؤال الحلقة', icon: 'q' },
      { id: 't16', label: 'تقييم التجويد / ١٠', icon: 'grade' },
      { id: 't17', label: 'ملاحظات التجويد', icon: 'note' },
    ]
  }
];

const ICONS = {
  book:   `<svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="2" width="14" height="14" rx="2.5" stroke="#4a7c59" stroke-width="1.3" fill="none"/><line x1="5" y1="6" x2="13" y2="6" stroke="#7ab87e" stroke-width="1.2"/><line x1="5" y1="9" x2="13" y2="9" stroke="#9dcb8e" stroke-width="1"/><line x1="5" y1="12" x2="10" y2="12" stroke="#c5e8b0" stroke-width="1"/></svg>`,
  ear:    `<svg width="18" height="18" viewBox="0 0 18 18" fill="none"><circle cx="9" cy="9" r="7" stroke="#4a7c59" stroke-width="1.2" fill="none"/><path d="M6 7.5 Q9 4 12 7.5 Q12 11 9 11 Q9 13 7 14" stroke="#4a7c59" stroke-width="1.2" fill="none" stroke-linecap="round"/><circle cx="8" cy="12" r="1" fill="#7ab87e"/></svg>`,
  repeat: `<svg width="18" height="18" viewBox="0 0 18 18" fill="none"><circle cx="9" cy="9" r="7" stroke="#4a7c59" stroke-width="1.2" fill="none"/><path d="M6 7 Q9 4 12 7" stroke="#4a7c59" stroke-width="1.3" fill="none" stroke-linecap="round"/><path d="M12 11 Q9 14 6 11" stroke="#4a7c59" stroke-width="1.3" fill="none" stroke-linecap="round"/><polygon points="11,5 12,7 10,7" fill="#4a7c59"/><polygon points="7,13 6,11 8,11" fill="#4a7c59"/></svg>`,
  mic:    `<svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="6" y="2" width="6" height="8" rx="3" stroke="#4a7c59" stroke-width="1.3" fill="none"/><path d="M4 9.5 Q4 14 9 14 Q14 14 14 9.5" stroke="#4a7c59" stroke-width="1.2" fill="none" stroke-linecap="round"/><line x1="9" y1="14" x2="9" y2="16" stroke="#7ab87e" stroke-width="1.2"/><line x1="6" y1="16" x2="12" y2="16" stroke="#7ab87e" stroke-width="1.2"/></svg>`,
  people: `<svg width="18" height="18" viewBox="0 0 18 18" fill="none"><circle cx="6" cy="6" r="3" stroke="#4a7c59" stroke-width="1.3" fill="none"/><circle cx="12" cy="6" r="3" stroke="#7ab87e" stroke-width="1.2" fill="none"/><path d="M1 16 Q1 12 6 12 Q11 12 11 16" stroke="#4a7c59" stroke-width="1.2" fill="none"/><path d="M11 13 Q13 12 17 16" stroke="#9dcb8e" stroke-width="1.2" fill="none"/></svg>`,
  rec:    `<svg width="18" height="18" viewBox="0 0 18 18" fill="none"><circle cx="9" cy="9" r="7" stroke="#4a7c59" stroke-width="1.2" fill="none"/><circle cx="9" cy="9" r="4" fill="#eaf5e4" stroke="#7ab87e" stroke-width="1"/><circle cx="9" cy="9" r="2" fill="#4a7c59"/></svg>`,
  check2: `<svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="2" width="14" height="14" rx="3" stroke="#4a7c59" stroke-width="1.3" fill="none"/><polyline points="5,9 8,12 13,6" stroke="#4a7c59" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  pray:   `<svg width="18" height="18" viewBox="0 0 18 18" fill="none"><circle cx="9" cy="4" r="2.5" stroke="#4a7c59" stroke-width="1.2" fill="none"/><path d="M9 7 L7 13 L9 12 L11 13 L9 7Z" stroke="#7ab87e" stroke-width="1" fill="none"/><path d="M7 9.5 L5 12 M11 9.5 L13 12" stroke="#9dcb8e" stroke-width="1" stroke-linecap="round"/></svg>`,
  clock:  `<svg width="18" height="18" viewBox="0 0 18 18" fill="none"><circle cx="9" cy="9" r="7" stroke="#4a7c59" stroke-width="1.2" fill="none"/><polyline points="9,5 9,9 12,11" stroke="#4a7c59" stroke-width="1.5" fill="none" stroke-linecap="round"/></svg>`,
  listen: `<svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M2 6 L2 12 L6 12 L11 16 L11 2 L6 6 Z" stroke="#4a7c59" stroke-width="1.2" fill="none"/><path d="M14 6.5 Q16 9 14 11.5" stroke="#4a7c59" stroke-width="1.3" fill="none" stroke-linecap="round"/></svg>`,
  book2:  `<svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M3 3 Q9 1 15 3 L15 15 Q9 13 3 15 Z" stroke="#4a7c59" stroke-width="1.2" fill="none"/><line x1="9" y1="2" x2="9" y2="14" stroke="#9dcb8e" stroke-width="0.8"/></svg>`,
  pen:    `<svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M12 3 L15 6 L7 14 L3 15 L4 11 Z" stroke="#4a7c59" stroke-width="1.2" fill="none"/><line x1="10" y1="5" x2="13" y2="8" stroke="#7ab87e" stroke-width="1"/></svg>`,
  star:   `<svg width="18" height="18" viewBox="0 0 18 18" fill="none"><polygon points="9,2 11,7 16,7 12,10.5 14,16 9,12.5 4,16 6,10.5 2,7 7,7" stroke="#4a7c59" stroke-width="1.2" fill="none"/></svg>`,
  tajwid: `<svg width="18" height="18" viewBox="0 0 18 18" fill="none"><circle cx="9" cy="9" r="7" stroke="#4a7c59" stroke-width="1.2" fill="none"/><text x="9" y="13" text-anchor="middle" font-size="9" fill="#4a7c59" font-family="Tajawal" font-weight="700">ت</text></svg>`,
  q:      `<svg width="18" height="18" viewBox="0 0 18 18" fill="none"><circle cx="9" cy="9" r="7" stroke="#4a7c59" stroke-width="1.2" fill="none"/><text x="9" y="13" text-anchor="middle" font-size="10" fill="#4a7c59" font-family="Tajawal" font-weight="700">؟</text></svg>`,
  grade:  `<svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="4" width="14" height="11" rx="2" stroke="#4a7c59" stroke-width="1.2" fill="none"/><text x="9" y="13" text-anchor="middle" font-size="7.5" fill="#4a7c59" font-family="Tajawal" font-weight="700">١٠/</text></svg>`,
  note:   `<svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="3" y="2" width="12" height="14" rx="2" stroke="#4a7c59" stroke-width="1.2" fill="none"/><line x1="6" y1="6" x2="12" y2="6" stroke="#7ab87e" stroke-width="1"/><line x1="6" y1="9" x2="12" y2="9" stroke="#9dcb8e" stroke-width="1"/><line x1="6" y1="12" x2="9" y2="12" stroke="#c5e8b0" stroke-width="1"/></svg>`,
};

let currentWeek = 1;
let currentDay = 1;
let state = {};

function loadState() {
  try { const s = localStorage.getItem('nassab_state'); if(s) state = JSON.parse(s); } catch(e) {}
}
function saveState() {
  try { localStorage.setItem('nassab_state', JSON.stringify(state)); } catch(e) {}
}

function isChecked(week, day, taskId) {
  return !!(state[`w${week}_d${day}_${taskId}`]);
}

function setChecked(week, day, taskId, val) {
  state[`w${week}_d${day}_${taskId}`] = val;
  saveState();
}

function getDayProgress(week, day) {
  // لا نحسب خانات الكتابة ضمن شريط الإنجاز
  const total = SECTIONS.reduce((s, sec) => s + sec.tasks.filter(t => t.id !== 't12' && t.id !== 't17').length, 0);
  let done = 0;
  SECTIONS.forEach(sec => sec.tasks.forEach(t => { 
    if(t.id !== 't12' && t.id !== 't17' && isChecked(week, day, t.id)) done++; 
  }));
  return { done, total };
}

function renderDayTabs() {
  const wrap = document.getElementById('dayTabs');
  wrap.innerHTML = '';
  const dayNames = ['أحد','اثنين','ثلاثاء','أربعاء','خميس','جمعة','سبت'];
  for(let d=1; d<=7; d++) {
    const tab = document.createElement('div');
    tab.className = 'day-tab' + (d === currentDay ? ' active' : '');
    const { done, total } = getDayProgress(currentWeek, d);
    if(done === total && d !== currentDay) tab.classList.add('done');
    tab.innerHTML = `<span class="d-num">${WEEK_DAYS[d-1]}</span><span class="d-name">${dayNames[d-1]}</span>`;
    tab.onclick = () => { currentDay = d; renderAll(); scrollToTab(tab); };
    wrap.appendChild(tab);
  }
}

function scrollToTab(el) {
  el.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
}

function renderSections() {
  const wrap = document.getElementById('sectionsWrap');
  wrap.innerHTML = '';
  SECTIONS.forEach(sec => {
    const card = document.createElement('div');
    card.className = 'section-card';
    const totalTasks = sec.tasks.filter(t => t.id !== 't12' && t.id !== 't17').length;
    const doneTasks = sec.tasks.filter(t => t.id !== 't12' && t.id !== 't17' && isChecked(currentWeek, currentDay, t.id)).length;
    
    card.innerHTML = `
      <div class="section-head">
        <div class="section-head-icon">${sec.icon}</div>
        <span class="section-title">${sec.title}</span>
        <span class="section-prog">${doneTasks}/${totalTasks}</span>
      </div>
    `;

    sec.tasks.forEach(task => {
      // خانة كتابة فوائد التفسير
      if (task.id === 't12') {
        renderTextArea(card, 'دوني فوائدك من التفسير هنا...', `note_tafsir_w${currentWeek}_d${currentDay}`);
        return;
      }

      // خانة كتابة ملاحظات التجويد
      if (task.id === 't17') {
        renderTextArea(card, 'اكتبي ملاحظات التجويد هنا...', `note_tajwid_w${currentWeek}_d${currentDay}`);
        return;
      }

      // المهام العادية
      const row = document.createElement('div');
      row.className = 'task-row' + (isChecked(currentWeek, currentDay, task.id) ? ' checked' : '');
      row.innerHTML = `
        <div class="task-check"></div>
        <div class="task-text">${task.label}</div>
        <div class="task-icon-wrap">${ICONS[task.icon] || ''}</div>
      `;
      row.onclick = () => {
        const nowChecked = !isChecked(currentWeek, currentDay, task.id);
        setChecked(currentWeek, currentDay, task.id, nowChecked);
        row.classList.toggle('checked', nowChecked);
        updateProgress();
        updateSectionProg(card, sec);
        renderDayTabs();
        if(nowChecked) checkAllDone();
      };
      card.appendChild(row);
    });
    wrap.appendChild(card);
  });
}

function renderTextArea(parentCard, placeholder, storageKey) {
  const noteWrap = document.createElement('div');
  noteWrap.className = 'tajweed-note-wrap';
  const savedNote = state[storageKey] || '';
  noteWrap.innerHTML = `
    <textarea class="tajweed-textarea" placeholder="${placeholder}">${savedNote}</textarea>
  `;
  const ta = noteWrap.querySelector('textarea');
  ta.addEventListener('input', () => {
    state[storageKey] = ta.value;
    saveState();
  });
  parentCard.appendChild(noteWrap);
}

function updateSectionProg(card, sec) {
  const total = sec.tasks.filter(t => t.id !== 't12' && t.id !== 't17').length;
  const done = sec.tasks.filter(t => t.id !== 't12' && t.id !== 't17' && isChecked(currentWeek, currentDay, t.id)).length;
  card.querySelector('.section-prog').textContent = `${done}/${total}`;
}

function updateProgress() {
  const { done, total } = getDayProgress(currentWeek, currentDay);
  document.getElementById('progressFill').style.width = total ? `${(done/total)*100}%` : '0%';
  document.getElementById('progressCount').textContent = `${done} / ${total}`;
}

function checkAllDone() {
  const { done, total } = getDayProgress(currentWeek, currentDay);
  if(done === total) showToast('أحسنتِ! أنجزتِ كل مهام اليوم 🌿');
}

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3000);
}

function changeWeek(delta) {
  const next = currentWeek + delta;
  if(next < 1) { showToast('هذا هو الأسبوع الأول'); return; }
  if(next > 52) { showToast('انتهت الأسابيع'); return; }
  currentWeek = next;
  renderAll();
}

function resetDay() {
  if(!confirm('مسح إنجازات اليوم؟')) return;
  SECTIONS.forEach(sec => sec.tasks.forEach(t => {
    if(t.id !== 't12' && t.id !== 't17') setChecked(currentWeek, currentDay, t.id, false);
    else {
      const key = t.id === 't12' ? `note_tafsir_w${currentWeek}_d${currentDay}` : `note_tajwid_w${currentWeek}_d${currentDay}`;
      state[key] = '';
    }
  }));
  saveState();
  renderAll();
}

function renderAll() {
  document.getElementById('weekLabel').textContent = `الأسبوع ${currentWeek}`;
  renderDayTabs();
  renderSections();
  updateProgress();
}

loadState();
renderAll();
setTimeout(() => {
  const tabs = document.querySelectorAll('.day-tab');
  if(tabs[currentDay-1]) scrollToTab(tabs[currentDay-1]);
}, 100);