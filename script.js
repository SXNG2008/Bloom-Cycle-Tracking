<div class="toast" id="toast">✿ Saved! ✿</div>

<div class="app-wrapper">

  <!-- HOME VIEW -->
  <div class="view active" id="view-home">

    <div class="header">
      <div class="header-title">✿ BLOOM CYCLE ✿</div>
      <div class="header-sub">your pixel period pal</div>
      <div class="pixel-stars">
        <span class="star">☆</span>
        <span class="star">★</span>
        <span class="star">✿</span>
        <span class="star">★</span>
        <span class="star">☆</span>
      </div>
    </div>

    <!-- Current phase -->
    <div class="pixel-card">
      <div class="card-label">✿ TODAY</div>
      <div class="phase-banner">
        <svg class="sprite-flower phase-svg" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg">
          <!-- Pixel flower sprite -->
          <rect x="7" y="0" width="2" height="2" fill="#f4a7be"/>
          <rect x="5" y="1" width="2" height="2" fill="#f4a7be"/>
          <rect x="9" y="1" width="2" height="2" fill="#f4a7be"/>
          <rect x="3" y="3" width="2" height="2" fill="#f4a7be"/>
          <rect x="11" y="3" width="2" height="2" fill="#f4a7be"/>
          <rect x="5" y="3" width="6" height="6" fill="#e07898"/>
          <rect x="6" y="2" width="4" height="2" fill="#e07898"/>
          <rect x="6" y="9" width="4" height="2" fill="#e07898"/>
          <rect x="3" y="5" width="2" height="4" fill="#e07898"/>
          <rect x="11" y="5" width="2" height="4" fill="#e07898"/>
          <rect x="7" y="5" width="2" height="2" fill="#fff5f8"/>
          <rect x="4" y="11" width="8" height="2" fill="#7ac09a"/>
          <rect x="6" y="13" width="2" height="2" fill="#7ac09a"/>
          <rect x="8" y="13" width="2" height="2" fill="#7ac09a"/>
          <rect x="5" y="14" width="2" height="2" fill="#b8e8d0"/>
          <rect x="9" y="14" width="2" height="2" fill="#b8e8d0"/>
        </svg>
        <div class="phase-info">
          <div class="phase-name" id="phase-name">FOLLICULAR</div>
          <div class="phase-desc" id="phase-desc">Energy rising ✨<br>Great time to start new things!</div>
        </div>
        <div class="day-counter">
          <div class="day-num" id="cycle-day">12</div>
          <div class="day-label">cycle day</div>
        </div>
      </div>

      <div class="pixel-progress">
        <div class="progress-label">CYCLE PROGRESS (28 DAYS)</div>
        <div class="progress-track" id="progress-track"></div>
      </div>
    </div>

    <!-- Quick predictions -->
    <div class="pixel-card">
      <div class="card-label">✿ UPCOMING</div>
      <div class="prediction-row">
        <div class="prediction-box">
          <div class="pred-icon">🌸</div>
          <div class="pred-value" id="days-to-period">16</div>
          <div class="pred-label">DAYS TO<br>NEXT PERIOD</div>
        </div>
        <div class="prediction-box">
          <div class="pred-icon">🥚</div>
          <div class="pred-value" id="days-to-ovulation">2</div>
          <div class="pred-label">DAYS TO<br>OVULATION</div>
        </div>
        <div class="prediction-box">
          <div class="pred-icon">💜</div>
          <div class="pred-value" id="cycle-length">28</div>
          <div class="pred-label">AVG CYCLE<br>LENGTH</div>
        </div>
      </div>
    </div>

    <!-- Log today -->
    <div class="pixel-card">
      <div class="card-label">✿ LOG TODAY</div>
      <div style="margin-bottom:10px;">
        <div class="progress-label" style="margin-bottom:8px;">FLOW INTENSITY</div>
        <div class="flow-row">
          <button class="flow-btn" onclick="setFlow(this,'none')"><div class="flow-drops">○</div>NONE</button>
          <button class="flow-btn" onclick="setFlow(this,'light')"><div class="flow-drops">💧</div>LIGHT</button>
          <button class="flow-btn active" onclick="setFlow(this,'medium')"><div class="flow-drops">💧💧</div>MED</button>
          <button class="flow-btn" onclick="setFlow(this,'heavy')"><div class="flow-drops">💧💧💧</div>HEAVY</button>
        </div>
      </div>

      <div class="progress-label" style="margin-bottom:8px;">SYMPTOMS</div>
      <div class="symptom-grid">
        <button class="symptom-btn" onclick="toggleSymptom(this)">
          <span class="sym-icon">🤕</span><span class="sym-label">CRAMPS</span>
        </button>
        <button class="symptom-btn active" onclick="toggleSymptom(this)">
          <span class="sym-icon">😴</span><span class="sym-label">FATIGUE</span>
        </button>
        <button class="symptom-btn" onclick="toggleSymptom(this)">
          <span class="sym-icon">🤢</span><span class="sym-label">NAUSEA</span>
        </button>
        <button class="symptom-btn" onclick="toggleSymptom(this)">
          <span class="sym-icon">🍫</span><span class="sym-label">CRAVINGS</span>
        </button>
        <button class="symptom-btn" onclick="toggleSymptom(this)">
          <span class="sym-icon">💢</span><span class="sym-label">HEADACHE</span>
        </button>
        <button class="symptom-btn active" onclick="toggleSymptom(this)">
          <span class="sym-icon">🌊</span><span class="sym-label">BLOATING</span>
        </button>
      </div>

      <div class="progress-label" style="margin-top:12px; margin-bottom:10px;">MOOD</div>
      <div class="mood-row">
        <button class="mood-btn" onclick="setMood(this)">😊<span class="mood-label">HAPPY</span></button>
        <button class="mood-btn active" onclick="setMood(this)">😴<span class="mood-label">TIRED</span></button>
        <button class="mood-btn" onclick="setMood(this)">😤<span class="mood-label">IRRITABLE</span></button>
        <button class="mood-btn" onclick="setMood(this)">😢<span class="mood-label">SAD</span></button>
        <button class="mood-btn" onclick="setMood(this)">😌<span class="mood-label">CALM</span></button>
        <button class="mood-btn" onclick="setMood(this)">🥰<span class="mood-label">LOVED</span></button>
      </div>

      <button onclick="saveLog()" style="width:100%; margin-top:20px; padding:12px; background:var(--pink-hot); border:3px solid #c05070; color:white; font-family:var(--font-pixel); font-size:8px; cursor:pointer; box-shadow:4px 4px 0 #c05070; letter-spacing:1px; transition:all 0.1s;" onmousedown="this.style.transform='translate(2px,2px)';this.style.boxShadow='2px 2px 0 #c05070'" onmouseup="this.style.transform='';this.style.boxShadow='4px 4px 0 #c05070'">
        ✿ SAVE LOG ✿
      </button>
    </div>

  </div>

  <!-- CALENDAR VIEW -->
  <div class="view" id="view-calendar">

    <div class="header">
      <div class="header-title">✿ CALENDAR ✿</div>
      <div class="header-sub">track your flow</div>
      <div class="pixel-stars">
        <span class="star">☆</span><span class="star">✿</span><span class="star">☆</span>
      </div>
    </div>

    <div class="pixel-card">
      <div class="calendar-nav">
        <button class="cal-btn" onclick="changeMonth(-1)">◄ PREV</button>
        <div class="cal-month" id="cal-month-label">MARCH 2026</div>
        <button class="cal-btn" onclick="changeMonth(1)">NEXT ►</button>
      </div>

      <div class="cal-grid" id="cal-grid"></div>

      <div class="legend">
        <div class="legend-item"><div class="legend-box" style="background:#e07898;border-color:#c05070;"></div>PERIOD</div>
        <div class="legend-item"><div class="legend-box" style="background:#b8e8d0;border-color:#7ac09a;"></div>FERTILE</div>
        <div class="legend-item"><div class="legend-box" style="background:#f0d080;border-color:#c0a040;"></div>OVULATION</div>
        <div class="legend-item"><div class="legend-box" style="background:var(--lavender);border-color:#c0a0d0;"></div>PMS</div>
        <div class="legend-item"><div class="legend-box" style="background:var(--pink-light);border-color:var(--pink-mid);"></div>PREDICTED</div>
        <div class="legend-item"><div class="legend-box" style="background:var(--pink-blush);border-color:var(--pink-deep);"></div>TODAY</div>
      </div>
    </div>

  </div>

  <!-- INSIGHTS VIEW -->
  <div class="view" id="view-insights">

    <div class="header">
      <div class="header-title">✿ INSIGHTS ✿</div>
      <div class="header-sub">know your body</div>
      <div class="pixel-stars">
        <span class="star">★</span><span class="star">✿</span><span class="star">★</span>
      </div>
    </div>

    <div class="pixel-card">
      <div class="card-label">✿ CYCLE OVERVIEW</div>
      <div class="cycle-ring-container">
        <svg viewBox="0 0 160 160" width="160" height="160" style="image-rendering:pixelated;">
          <!-- Pixel-style ring (octagonal) -->
          <defs>
            <style>
              .ring-seg { transition: opacity 0.3s; }
            </style>
          </defs>
          <!-- Background ring -->
          <circle cx="80" cy="80" r="60" fill="none" stroke="#fde8f0" stroke-width="18"/>
          <!-- Period arc (days 1-5) red -->
          <circle cx="80" cy="80" r="60" fill="none" stroke="#e07898" stroke-width="18"
            stroke-dasharray="67.5 310.5" stroke-dashoffset="94.2" stroke-linecap="butt"/>
          <!-- Follicular (6-12) pink -->
          <circle cx="80" cy="80" r="60" fill="none" stroke="#f4a7be" stroke-width="18"
            stroke-dasharray="94.2 283.8" stroke-dashoffset="21.2"/>
          <!-- Ovulation (13-16) yellow -->
          <circle cx="80" cy="80" r="60" fill="none" stroke="#f0d080" stroke-width="18"
            stroke-dasharray="54 324" stroke-dashoffset="-73"/>
          <!-- Luteal (17-24) lavender -->
          <circle cx="80" cy="80" r="60" fill="none" stroke="#d4b0e8" stroke-width="18"
            stroke-dasharray="108 270" stroke-dashoffset="-127"/>
          <!-- PMS (25-28) deep lavender -->
          <circle cx="80" cy="80" r="60" fill="none" stroke="#b890d0" stroke-width="18"
            stroke-dasharray="54 324" stroke-dashoffset="-235"/>
          <!-- Current day marker -->
          <circle cx="80" cy="20" r="5" fill="#e07898" stroke="white" stroke-width="2"
            style="transform:rotate(152deg);transform-origin:80px 80px;"/>
          <!-- Center -->
          <circle cx="80" cy="80" r="40" fill="var(--cream)"/>
          <text x="80" y="74" text-anchor="middle" font-family="'Press Start 2P'" font-size="14" fill="#e07898">12</text>
          <text x="80" y="92" text-anchor="middle" font-family="'VT323'" font-size="14" fill="#e8a0b4">CYCLE DAY</text>
        </svg>
      </div>

      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px;">
        <div style="background:var(--pink-pale);border:2px solid var(--pink-blush);padding:8px;text-align:center;">
          <div style="font-family:var(--font-pixel);font-size:16px;color:var(--pink-hot);">5</div>
          <div style="font-family:var(--font-pixel);font-size:5px;color:var(--pink-deep);margin-top:4px;">AVG PERIOD<br>LENGTH</div>
        </div>
        <div style="background:var(--pink-pale);border:2px solid var(--pink-blush);padding:8px;text-align:center;">
          <div style="font-family:var(--font-pixel);font-size:16px;color:var(--pink-hot);">28</div>
          <div style="font-family:var(--font-pixel);font-size:5px;color:var(--pink-deep);margin-top:4px;">AVG CYCLE<br>LENGTH</div>
        </div>
      </div>
    </div>

    <div class="pixel-card">
      <div class="card-label">✿ TOP SYMPTOMS</div>
      <div style="display:flex;flex-direction:column;gap:8px;">
        <div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
            <span style="font-family:var(--font-pixel);font-size:6px;color:var(--pink-deep);">😴 FATIGUE</span>
            <span style="font-family:var(--font-pixel);font-size:6px;color:var(--pink-hot);">80%</span>
          </div>
          <div style="display:flex;gap:2px;height:8px;">
            ${Array.from({length:28},(_,i)=>`<div style="flex:1;background:${i<22?'var(--pink-hot)':'var(--pink-blush)'};border:1px solid ${i<22?'#c05070':'var(--pink-mid)'};"></div>`).join('')}
          </div>
        </div>
        <div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
            <span style="font-family:var(--font-pixel);font-size:6px;color:var(--pink-deep);">🤕 CRAMPS</span>
            <span style="font-family:var(--font-pixel);font-size:6px;color:var(--pink-hot);">60%</span>
          </div>
          <div style="display:flex;gap:2px;height:8px;">
            ${Array.from({length:28},(_,i)=>`<div style="flex:1;background:${i<17?'var(--pink-rose)':'var(--pink-blush)'};border:1px solid ${i<17?'#e8a0b4':'var(--pink-mid)'};"></div>`).join('')}
          </div>
        </div>
        <div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
            <span style="font-family:var(--font-pixel);font-size:6px;color:var(--pink-deep);">🌊 BLOATING</span>
            <span style="font-family:var(--font-pixel);font-size:6px;color:var(--pink-hot);">40%</span>
          </div>
          <div style="display:flex;gap:2px;height:8px;">
            ${Array.from({length:28},(_,i)=>`<div style="flex:1;background:${i<11?'var(--lavender)':'var(--pink-blush)'};border:1px solid ${i<11?'#c0a0d0':'var(--pink-mid)'};"></div>`).join('')}
          </div>
        </div>
      </div>
    </div>

    <div class="pixel-card">
      <div class="card-label">✿ TIPS FOR YOU</div>
      <div class="insight-item">
        <div class="insight-icon">💪</div>
        <div>
          <div class="insight-title">FOLLICULAR ENERGY</div>
          <div class="insight-text">Your estrogen is rising! Great time for high-intensity workouts and creative projects.</div>
        </div>
      </div>
      <div class="insight-item">
        <div class="insight-icon">🥗</div>
        <div>
          <div class="insight-title">NUTRITION TIP</div>
          <div class="insight-text">Eat iron-rich foods post-period. Spinach, lentils, and dark chocolate help replenish!</div>
        </div>
      </div>
      <div class="insight-item">
        <div class="insight-icon">😴</div>
        <div>
          <div class="insight-title">SLEEP INSIGHT</div>
          <div class="insight-text">You logged fatigue 5 days in a row. Try magnesium before bed during your luteal phase!</div>
        </div>
      </div>
    </div>

  </div>

  <!-- SETTINGS VIEW -->
  <div class="view" id="view-settings">

    <div class="header">
      <div class="header-title">✿ SETTINGS ✿</div>
      <div class="header-sub">customize bloom</div>
      <div class="pixel-stars">
        <span class="star">☆</span><span class="star">★</span><span class="star">☆</span>
      </div>
    </div>

    <div class="pixel-card">
      <div class="card-label">✿ CYCLE SETTINGS</div>
      <div class="settings-row">
        <span class="settings-label">CYCLE LENGTH</span>
        <input class="input-pixel" type="number" value="28" min="21" max="40" id="cycle-len-input" onchange="updateCycleSettings()"/>
      </div>
      <div class="settings-row">
        <span class="settings-label">PERIOD LENGTH</span>
        <input class="input-pixel" type="number" value="5" min="2" max="10" id="period-len-input" onchange="updateCycleSettings()"/>
      </div>
      <div class="settings-row">
        <span class="settings-label">LAST PERIOD START</span>
        <input class="input-pixel" type="date" id="last-period-input" style="width:auto;font-size:6px;" onchange="updateCycleSettings()"/>
      </div>
    </div>

    <div class="pixel-card">
      <div class="card-label">✿ NOTIFICATIONS</div>
      <div class="settings-row">
        <span class="settings-label">PERIOD REMINDER</span>
        <div class="pixel-toggle" onclick="toggleSetting(this)">
          <div class="toggle-block on"></div>
          <div class="toggle-block on"></div>
          <div class="toggle-block"></div>
        </div>
      </div>
      <div class="settings-row">
        <span class="settings-label">OVULATION ALERT</span>
        <div class="pixel-toggle" onclick="toggleSetting(this)">
          <div class="toggle-block on"></div>
          <div class="toggle-block on"></div>
          <div class="toggle-block on"></div>
        </div>
      </div>
      <div class="settings-row">
        <span class="settings-label">LOG REMINDER</span>
        <div class="pixel-toggle" onclick="toggleSetting(this)">
          <div class="toggle-block on"></div>
          <div class="toggle-block"></div>
          <div class="toggle-block"></div>
        </div>
      </div>
    </div>

    <div class="pixel-card">
      <div class="card-label">✿ ABOUT</div>
      <div style="text-align:center;padding:16px 0;">
        <div style="font-size:32px;margin-bottom:8px;">🌸</div>
        <div style="font-family:var(--font-pixel);font-size:8px;color:var(--pink-hot);margin-bottom:8px;">BLOOM CYCLE v1.0</div>
        <div style="font-family:var(--font-retro);font-size:16px;color:var(--pink-deep);line-height:1.5;">
          made with ♡ for<br>every body, every cycle<br>you are valid + loved ✿
        </div>
      </div>
    </div>

  </div>

</div><!-- end app-wrapper -->

<!-- Bottom Nav -->
<div class="bottom-nav">
  <button class="nav-btn active" onclick="switchView('home',this)">
    <span class="nav-icon">🌸</span>
    <span class="nav-label">HOME</span>
  </button>
  <button class="nav-btn" onclick="switchView('calendar',this)">
    <span class="nav-icon">📅</span>
    <span class="nav-label">CALENDAR</span>
  </button>
  <button class="nav-btn" onclick="switchView('insights',this)">
    <span class="nav-icon">✨</span>
    <span class="nav-label">INSIGHTS</span>
  </button>
  <button class="nav-btn" onclick="switchView('settings',this)">
    <span class="nav-icon">⚙️</span>
    <span class="nav-label">SETTINGS</span>
  </button>
</div>

<script>
  // State
  const state = {
    cycleDay: 12,
    cycleLength: 28,
    periodLength: 5,
    lastPeriodStart: new Date(2026, 2, 14), // March 14
    calViewDate: new Date(2026, 2, 1),
    today: new Date(2026, 2, 26)
  };

  const phases = [
    { name: 'MENSTRUAL', days: [1,5], desc: 'Rest & recharge 🌙\nBe gentle with yourself', color: '#e07898' },
    { name: 'FOLLICULAR', days: [6,12], desc: 'Energy rising ✨\nGreat time to start new things!', color: '#f4a7be' },
    { name: 'OVULATION', days: [13,16], desc: 'Peak energy & glow 🌟\nYou are MAGNETIC right now!', color: '#f0d080' },
    { name: 'LUTEAL', days: [17,24], desc: 'Nesting mode 🌿\nFocus on cozy & self-care', color: '#d4b0e8' },
    { name: 'PMS', days: [25,28], desc: 'Feels all the feelings 💜\nExtra kindness for yourself!', color: '#b890d0' },
  ];

  function getPhase(day) {
    for (const p of phases) {
      if (day >= p.days[0] && day <= p.days[1]) return p;
    }
    return phases[1];
  }

  // Init progress bar
  function initProgress() {
    const track = document.getElementById('progress-track');
    track.innerHTML = '';
    for (let i = 0; i < state.cycleLength; i++) {
      const b = document.createElement('div');
      b.className = 'progress-block' + (i < state.cycleDay ? ' filled' : '');
      track.appendChild(b);
    }
  }

  function updateHome() {
    const phase = getPhase(state.cycleDay);
    document.getElementById('phase-name').textContent = phase.name;
    document.getElementById('phase-desc').innerHTML = phase.desc.replace('\n','<br>');
    document.getElementById('cycle-day').textContent = state.cycleDay;

    const daysLeft = state.cycleLength - state.cycleDay;
    document.getElementById('days-to-period').textContent = daysLeft;
    const ovDay = 14;
    const daysOv = state.cycleDay < ovDay ? ovDay - state.cycleDay : state.cycleLength - state.cycleDay + ovDay;
    document.getElementById('days-to-ovulation').textContent = daysOv;
    document.getElementById('cycle-length').textContent = state.cycleLength;

    initProgress();
  }

  // Calendar
  const months = ['JANUARY','FEBRUARY','MARCH','APRIL','MAY','JUNE','JULY','AUGUST','SEPTEMBER','OCTOBER','NOVEMBER','DECEMBER'];
  const days = ['SU','MO','TU','WE','TH','FR','SA'];

  function getDayType(date) {
    const diff = Math.floor((date - state.lastPeriodStart) / 86400000);
    if (diff < 0) {
      // check previous cycle
      const prevDiff = diff + state.cycleLength;
      if (prevDiff >= 0 && prevDiff < state.periodLength) return 'period';
      return '';
    }
    const cycleDay = (diff % state.cycleLength) + 1;
    if (cycleDay <= state.periodLength) return 'period';
    if (cycleDay >= 12 && cycleDay <= 16) return cycleDay === 14 ? 'ovulation' : 'fertile';
    if (cycleDay >= state.cycleLength - 4) return 'pms';
    // predicted future periods
    if (diff > 28 && cycleDay <= state.periodLength) return 'predicted';
    return '';
  }

  function buildCalendar() {
    const d = state.calViewDate;
    document.getElementById('cal-month-label').textContent = `${months[d.getMonth()]} ${d.getFullYear()}`;

    const grid = document.getElementById('cal-grid');
    grid.innerHTML = '';

    // Headers
    days.forEach(day => {
      const h = document.createElement('div');
      h.className = 'cal-header';
      h.textContent = day;
      grid.appendChild(h);
    });

    const firstDay = new Date(d.getFullYear(), d.getMonth(), 1).getDay();
    const daysInMonth = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
    const prevDays = new Date(d.getFullYear(), d.getMonth(), 0).getDate();

    // Prev month filler
    for (let i = firstDay - 1; i >= 0; i--) {
      const cell = document.createElement('div');
      cell.className = 'cal-day other-month';
      cell.textContent = prevDays - i;
      grid.appendChild(cell);
    }

    // Current month
    for (let day = 1; day <= daysInMonth; day++) {
      const cell = document.createElement('div');
      const cellDate = new Date(d.getFullYear(), d.getMonth(), day);
      const type = getDayType(cellDate);
      const isToday = cellDate.toDateString() === state.today.toDateString();

      cell.className = 'cal-day';
      if (type) cell.classList.add(type);
      if (isToday) cell.classList.add('today');
      cell.textContent = day;

      cell.addEventListener('click', () => {
        showToast(`Day ${day} ✿`);
      });

      grid.appendChild(cell);
    }

    // Next month filler
    const remaining = 42 - (firstDay + daysInMonth);
    for (let i = 1; i <= remaining; i++) {
      const cell = document.createElement('div');
      cell.className = 'cal-day other-month';
      cell.textContent = i;
      grid.appendChild(cell);
    }
  }

  function changeMonth(dir) {
    state.calViewDate.setMonth(state.calViewDate.getMonth() + dir);
    buildCalendar();
  }

  // Nav
  function switchView(name, btn) {
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    document.getElementById('view-' + name).classList.add('active');
    btn.classList.add('active');
    if (name === 'calendar') buildCalendar();
    window.scrollTo(0, 0);
  }

  // Interactions
  function toggleSymptom(btn) {
    btn.classList.toggle('active');
  }

  function setMood(btn) {
    document.querySelectorAll('.mood-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  }

  function setFlow(btn, val) {
    document.querySelectorAll('.flow-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  }

  function toggleSetting(el) {
    const blocks = el.querySelectorAll('.toggle-block');
    const onCount = [...blocks].filter(b => b.classList.contains('on')).length;
    if (onCount === blocks.length) {
      blocks.forEach(b => b.classList.remove('on'));
    } else {
      blocks.forEach(b => b.classList.add('on'));
    }
  }

  function saveLog() {
    showToast('✿ Logged! Keep shining ✿');
  }

  function showToast(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 2000);
  }

  function updateCycleSettings() {
    const cl = parseInt(document.getElementById('cycle-len-input').value) || 28;
    const pl = parseInt(document.getElementById('period-len-input').value) || 5;
    const lp = document.getElementById('last-period-input').value;
    state.cycleLength = cl;
    state.periodLength = pl;
    if (lp) state.lastPeriodStart = new Date(lp);
    updateHome();
    showToast('✿ Settings saved! ✿');
  }

  // Set default date input
  document.getElementById('last-period-input').value = '2026-03-14';

  // Init
  updateHome();
  buildCalendar();

