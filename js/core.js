/* =========================================================
   ITRVC Algorithm Lab — core
   - DOM helpers (el, svg)
   - Stepper: เครื่องเล่นแอนิเมชันทีละขั้น (เล่น/หยุด/ย้อน/เลื่อน)
   - Quiz: แบบทดสอบพร้อมเฉลย
   - Router: สลับหน้าด้วย #hash
   ========================================================= */
'use strict';

const DSA = (() => {
  const SVGNS = 'http://www.w3.org/2000/svg';

  function el(tag, attrs, ...kids) {
    const n = document.createElement(tag);
    setAttrs(n, attrs);
    append(n, kids);
    return n;
  }
  function svg(tag, attrs, ...kids) {
    const n = document.createElementNS(SVGNS, tag);
    setAttrs(n, attrs, true);
    append(n, kids);
    return n;
  }
  function setAttrs(n, attrs, isSvg) {
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v == null || v === false) continue;
      if (k === 'class') isSvg ? n.setAttribute('class', v) : (n.className = v);
      else if (k === 'html') n.innerHTML = v;
      else if (k === 'text') n.textContent = v;
      else if (k.startsWith('on') && typeof v === 'function') n.addEventListener(k.slice(2), v);
      else if (k === 'style' && typeof v === 'object') Object.assign(n.style, v);
      else n.setAttribute(k, v === true ? '' : v);
    }
  }
  function append(n, kids) {
    for (const kid of kids.flat(Infinity)) {
      if (kid == null || kid === false) continue;
      n.append(kid.nodeType ? kid : document.createTextNode(String(kid)));
    }
  }

  const ICON = {
    reset: '<svg viewBox="0 0 24 24"><path d="M3.5 12a8.5 8.5 0 1 0 2.6-6.1"/><path d="M3.5 4v5h5"/></svg>',
    prev: '<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',
    next: '<svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>',
    play: '<svg viewBox="0 0 24 24"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.4-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z"/></svg>',
    pause: '<svg viewBox="0 0 24 24"><rect x="6.5" y="5" width="4" height="14" rx="1"/><rect x="13.5" y="5" width="4" height="14" rx="1"/></svg>',
  };

  /**
   * Stepper — สร้างเฟรมทั้งหมดล่วงหน้า (build) แล้ววาดเฟรมใดก็ได้ (render)
   * ทำให้ย้อนกลับ/เลื่อนไปขั้นใดก็ได้ทันที
   */
  /* ---------- ความคืบหน้าของผู้เรียน (เก็บในเบราว์เซอร์เครื่องนี้) ---------- */
  const STORE_KEY = 'itrvc-dsa-progress-v1';
  const progress = {
    load() {
      try { return JSON.parse(localStorage.getItem(STORE_KEY)) || {}; } catch (e) { return {}; }
    },
    save(p) {
      try { localStorage.setItem(STORE_KEY, JSON.stringify(p)); } catch (e) { /* โหมดส่วนตัว: ไม่บันทึก */ }
      document.dispatchEvent(new CustomEvent('dsa:progress'));
    },
    /* บันทึกคะแนนแบบทดสอบ เก็บค่าที่ดีที่สุด */
    quiz(unit, right, total) {
      const p = this.load(); p.quiz = p.quiz || {};
      const old = p.quiz[unit];
      if (!old || right / total > old.right / old.total) p.quiz[unit] = { right, total };
      this.save(p);
    },
    /* ดาวจากการทายก่อนดู: เก็บแยกตามแอนิเมชัน (ค่าที่ดีที่สุด) */
    star(unit, demo, right, total) {
      const p = this.load(); p.stars = p.stars || {};
      const key = unit + ':' + demo;
      const old = p.stars[key];
      if (!old || right > old.right) p.stars[key] = { right, total };
      this.save(p);
    },
    summary(unit) {
      const p = this.load();
      const q = (p.quiz || {})[unit];
      let stars = 0;
      for (const [k, v] of Object.entries(p.stars || {})) if (k.startsWith(unit + ':')) stars += v.right;
      return { quiz: q, passed: !!q && q.right / q.total >= 0.7, stars };
    },
    reset() { try { localStorage.removeItem(STORE_KEY); } catch (e) { /* ignore */ } document.dispatchEvent(new CustomEvent('dsa:progress')); },
  };

  /* พลุเล็ก ๆ ตอนผ่านแบบทดสอบ (ปิดเองถ้าผู้ใช้ตั้งค่าลดการเคลื่อนไหว) */
  function celebrate(anchor) {
    if (!anchor || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
    const box = el('div', { class: 'confetti', 'aria-hidden': 'true' });
    const colors = ['var(--hl)', 'var(--ok)', 'var(--accent)', 'var(--c3)', 'var(--c6)'];
    for (let k = 0; k < 28; k++) {
      box.append(el('i', { style: {
        left: (10 + Math.random() * 80) + '%', background: colors[k % colors.length],
        animationDelay: (Math.random() * 0.25) + 's', '--dx': (Math.random() * 160 - 80) + 'px', '--rot': (Math.random() * 720 - 360) + 'deg',
      } }));
    }
    anchor.append(box);
    setTimeout(() => box.remove(), 1800);
  }

  const registry = [];

  class Stepper {
    constructor(host, { build, render, interval = 1100, onFrame } = {}) {
      this.host = typeof host === 'string' ? document.querySelector(host) : host;
      this.build = build;
      this.render = render;
      this.onFrame = onFrame;
      this.base = interval;
      this.speed = 1;
      this.timer = null;
      this.i = 0;
      this.frames = [];
      this.answered = new Map();
      this.askOn = true;
      const view = this.host.closest('.view');
      this.unit = view ? view.id.replace('unit-', 'u') : 'x';
      this.makeUI();
      this.rebuild();
      registry.push(this);
    }
    makeUI() {
      const id = this.host.id || ('st' + Math.random().toString(36).slice(2, 7));
      const btn = (name, label, fn, extra = '') =>
        el('button', { type: 'button', class: 'tbtn ' + extra, title: label, 'aria-label': label, html: ICON[name], onclick: fn });
      this.cap = el('div', { class: 'caption', 'aria-live': 'polite' });
      this.bReset = btn('reset', 'เริ่มใหม่', () => { this.pause(); this.go(0); });
      this.bPrev = btn('prev', 'ย้อนกลับ 1 ขั้น', () => { this.pause(); this.go(this.i - 1); });
      this.bPlay = btn('play', 'เล่นอัตโนมัติ', () => this.toggle(), 'tbtn-play');
      this.bNext = btn('next', 'ขั้นถัดไป', () => { this.pause(); this.forward(); });
      this.range = el('input', {
        type: 'range', class: 'scrub', min: 0, max: 0, value: 0, id: id + '-scrub', 'aria-label': 'เลื่อนไปยังขั้นที่ต้องการ',
        oninput: (e) => { this.pause(); this.go(+e.target.value); },
      });
      this.count = el('span', { class: 'tcount' });
      this.speedSel = el('select', {
        class: 'tspeed', id: id + '-speed', 'aria-label': 'ความเร็วการเล่น',
        onchange: (e) => { this.speed = +e.target.value; if (this.timer) { this.pause(); this.play(); } },
      },
      el('option', { value: '0.5' }, 'ช้า'),
      el('option', { value: '1', selected: true }, 'ปกติ'),
      el('option', { value: '2' }, 'เร็ว'),
      el('option', { value: '4' }, 'เร็วมาก'));
      /* โหมด "ทายก่อนดู": เฟรมที่มี ask จะถามก่อนแสดงผล */
      this.askBox = el('div', { class: 'askbox', hidden: true, 'aria-live': 'polite' });
      this.askToggle = el('input', { type: 'checkbox', checked: true, onchange: (e) => { this.askOn = e.target.checked; this.hideAsk(); } });
      this.starChip = el('span', { class: 'starchip', title: 'จำนวนครั้งที่ทายถูกในแอนิเมชันนี้' });
      this.askWrap = el('label', { class: 'asktoggle', title: 'ให้ทายผลก่อนดูขั้นสำคัญ' }, this.askToggle, 'ทายก่อนดู', this.starChip);
      const bar = el('div', { class: 'transport' }, this.bReset, this.bPrev, this.bPlay, this.bNext, this.range, this.count, this.speedSel, this.askWrap);
      const slot = this.host.querySelector('[data-transport]') || this.host;
      slot.append(this.cap, this.askBox, bar);
      this.host.addEventListener('keydown', (e) => {
        if (e.target.matches('input[type="number"], input[type="text"], select, textarea')) return;
        if (e.key === 'ArrowRight') { this.pause(); this.forward(); e.preventDefault(); }
        if (e.key === 'ArrowLeft') { this.pause(); this.go(this.i - 1); e.preventDefault(); }
      });
    }
    rebuild() {
      this.pause();
      this.hideAsk();
      this.frames = this.build();
      this.answered = new Map();
      this.range.max = Math.max(0, this.frames.length - 1);
      this.askWrap.hidden = !this.frames.some((f) => f.ask);
      this.updateStars();
      this.go(0);
    }
    /* เดินหน้า 1 ขั้น ถ้าขั้นถัดไปมีคำถามและยังไม่ได้ตอบ ให้ถามก่อน */
    forward() {
      const j = this.i + 1;
      const f = this.frames[j];
      if (!f) return false;
      if (f.ask && this.askOn && !this.answered.has(j)) {
        const wasPlaying = !!this.timer;
        this.pause();
        this.showAsk(j, wasPlaying);
        return false;
      }
      this.go(j);
      return true;
    }
    showAsk(j, resume) {
      const a = this.frames[j].ask;
      const box = this.askBox;
      const opts = el('div', { class: 'ask-opts' });
      const fb = el('div', { class: 'ask-fb', hidden: true });
      box.replaceChildren(
        el('div', { class: 'ask-q' }, el('span', { class: 'ask-k' }, 'ทายก่อนดู'), el('span', { html: a.q })),
        opts, fb);
      a.options.forEach((t, k) => {
        opts.append(el('button', { type: 'button', class: 'ask-opt', html: String(t), onclick: (e) => {
          const ok = k === a.answer;
          this.answered.set(j, ok);
          opts.querySelectorAll('button').forEach((b, bk) => {
            b.disabled = true;
            if (bk === a.answer) b.classList.add('is-right');
            else if (b === e.currentTarget) b.classList.add('is-wrong');
          });
          fb.hidden = false;
          fb.replaceChildren(
            el('span', { class: ok ? 'ok' : 'no', html: (ok ? 'ถูกต้อง ได้ 1 ดาว' : 'ยังไม่ถูก') + (a.explain ? ' · ' + a.explain : '') }),
            el('button', { type: 'button', class: 'btn btn-sm btn-primary', onclick: () => { this.hideAsk(); this.go(j); if (resume) this.play(); } }, 'ดูผล →'));
          this.updateStars(true);
          fb.querySelector('button').focus();
        } }));
      });
      box.hidden = false;
      this.host.classList.add('is-asking');
      const first = opts.querySelector('button');
      if (first) first.focus({ preventScroll: true });
    }
    hideAsk() {
      if (!this.askBox) return;
      this.askBox.hidden = true;
      this.askBox.replaceChildren();
      this.host.classList.remove('is-asking');
    }
    updateStars(save) {
      const total = this.frames.filter((f) => f.ask).length;
      const right = [...this.answered.values()].filter(Boolean).length;
      this.starChip.textContent = total ? `★ ${right}/${total}` : '';
      this.starChip.classList.toggle('is-full', total > 0 && right === total);
      if (save && this.host.id) progress.star(this.unit, this.host.id, right, total);
    }
    go(i) {
      const n = this.frames.length;
      if (!n) return;
      if (this.askBox && !this.askBox.hidden) this.hideAsk();
      this.i = Math.max(0, Math.min(n - 1, i));
      const f = this.frames[this.i];
      this.render(f, this.i, this.frames);
      this.cap.innerHTML = `<span class="cap-step">ขั้นที่ ${this.i + 1}</span>${f.caption || ''}`;
      this.count.textContent = `${this.i + 1} / ${n}`;
      this.range.value = this.i;
      this.bPrev.disabled = this.i === 0;
      this.bReset.disabled = this.i === 0;
      this.bNext.disabled = this.i === n - 1;
      if (this.onFrame) this.onFrame(f, this.i);
    }
    play() {
      if (this.i >= this.frames.length - 1) this.go(0);
      this.bPlay.innerHTML = ICON.pause;
      this.bPlay.setAttribute('aria-label', 'หยุดชั่วคราว');
      this.bPlay.title = 'หยุดชั่วคราว';
      this.timer = setInterval(() => {
        if (this.i >= this.frames.length - 1) { this.pause(); return; }
        this.forward();
      }, this.base / this.speed);
    }
    pause() {
      clearInterval(this.timer);
      this.timer = null;
      if (this.bPlay) {
        this.bPlay.innerHTML = ICON.play;
        this.bPlay.setAttribute('aria-label', 'เล่นอัตโนมัติ');
        this.bPlay.title = 'เล่นอัตโนมัติ';
      }
    }
    toggle() { this.timer ? this.pause() : this.play(); }
  }

  /* ---------- Quiz ---------- */
  function shuffle(a) {
    const b = a.slice();
    for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; }
    return b;
  }
  function quiz(host, questions) {
    host = typeof host === 'string' ? document.querySelector(host) : host;
    if (!host) return;
    const list = el('div', { class: 'quiz' });
    const scoreB = el('b');
    const bar = el('i');
    const msg = el('span', { class: 'small' });
    const retry = el('button', { class: 'btn btn-sm', type: 'button', onclick: () => draw(true) }, 'ทำใหม่');
    const score = el('div', { class: 'qscore' }, el('span', {}, 'คะแนน'), scoreB, el('div', { class: 'qbar' }, bar), msg, retry);
    host.append(list, score);
    const unitKey = (host.id || '').replace('quiz-', '');
    const best = el('span', { class: 'qbest' });
    score.insertBefore(best, retry);
    const showBest = () => {
      const s = progress.summary(unitKey);
      best.textContent = s.quiz ? `สถิติดีที่สุด ${s.quiz.right}/${s.quiz.total}${s.passed ? ' · ผ่านแล้ว' : ''}` : '';
    };
    let right = 0, done = 0;
    function update() {
      scoreB.textContent = `${right} / ${questions.length}`;
      bar.style.width = (right / questions.length * 100) + '%';
      if (done < questions.length) msg.textContent = `ตอบแล้ว ${done} ข้อ`;
      else {
        const pass = right / questions.length >= 0.7;
        msg.textContent = pass ? 'ผ่านเกณฑ์ 70% พร้อมไปหน่วยถัดไป' : 'ยังไม่ถึง 70% ลองทบทวนบทเรียนแล้วทำใหม่';
        if (unitKey) progress.quiz(unitKey, right, questions.length);
        if (pass) celebrate(score);
      }
      showBest();
    }
    function draw(reshuffle) {
      right = 0; done = 0;
      list.replaceChildren();
      questions.forEach((q, qi) => {
        const opts = reshuffle ? shuffle(q.options.map((t, k) => ({ t, k }))) : q.options.map((t, k) => ({ t, k }));
        const exp = el('div', { class: 'qexp', hidden: true });
        const box = el('div', { class: 'qopts' });
        const card = el('article', { class: 'qcard' }, el('h4', {}, el('span', {}, String(qi + 1).padStart(2, '0')), el('div', { html: q.q })), box, exp);
        opts.forEach(({ t, k }) => {
          const b = el('button', { type: 'button', class: 'qopt', html: t, onclick: () => {
            const ok = k === q.answer;
            box.querySelectorAll('.qopt').forEach((x) => {
              x.disabled = true;
              const xk = +x.dataset.k;
              if (xk === q.answer) x.classList.add('is-right');
              else if (x !== b) x.classList.add('is-faded');
            });
            if (!ok) b.classList.add('is-wrong');
            exp.innerHTML = (ok ? '<b class="ok">ถูกต้อง</b> · ' : '<b class="no">ยังไม่ถูก</b> · ') + q.explain;
            exp.hidden = false;
            done++; if (ok) right++;
            update();
          } });
          b.dataset.k = k;
          box.append(b);
        });
        list.append(card);
      });
      update();
    }
    draw(false);
  }

  /* ---------- copy buttons for code blocks ---------- */
  function initCopy(root = document) {
    root.querySelectorAll('.codeblock').forEach((cb) => {
      if (cb.querySelector('.copybtn')) return;
      const pre = cb.querySelector('pre');
      const b = el('button', { type: 'button', class: 'copybtn' }, 'คัดลอก');
      b.addEventListener('click', () => {
        const text = pre.innerText;
        const done = () => { b.textContent = 'คัดลอกแล้ว'; setTimeout(() => (b.textContent = 'คัดลอก'), 1600); };
        const fallback = () => {
          const r = document.createRange(); r.selectNodeContents(pre);
          const s = getSelection(); s.removeAllRanges(); s.addRange(r);
          b.textContent = 'กด Ctrl+C';
        };
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, fallback);
          else fallback();
        } catch (e) { fallback(); }
      });
      cb.append(b);
    });
  }

  /* ---------- router: #home, #unit-1, #u1-3 ... ---------- */
  function initRouter() {
    const views = [...document.querySelectorAll('.view')];
    const navLinks = [...document.querySelectorAll('.topnav a')];
    function route() {
      const id = decodeURIComponent(location.hash.slice(1)) || 'home';
      let target = document.getElementById(id);
      if (!target) target = document.getElementById('home');
      const view = target.closest('.view') || document.getElementById('home');
      views.forEach((v) => { v.hidden = v !== view; });
      navLinks.forEach((a) => {
        if (a.getAttribute('href') === '#' + view.id) a.setAttribute('aria-current', 'page');
        else a.removeAttribute('aria-current');
      });
      document.title = view.dataset.title || document.title;
      if (target === view) window.scrollTo({ top: 0, behavior: 'instant' in document.documentElement.style ? 'instant' : 'auto' });
      else requestAnimationFrame(() => target.scrollIntoView({ block: 'start' }));
    }
    window.addEventListener('hashchange', route);
    route();
  }

  /* highlight the lesson chip that is on screen */
  function initLessonNav(nav) {
    if (!nav || !('IntersectionObserver' in window)) return;
    const links = [...nav.querySelectorAll('a')];
    const map = new Map(links.map((a) => [a.getAttribute('href').slice(1), a]));
    const io = new IntersectionObserver((ents) => {
      ents.forEach((en) => {
        if (!en.isIntersecting) return;
        links.forEach((a) => a.classList.remove('is-on'));
        const a = map.get(en.target.id);
        if (a) {
          a.classList.add('is-on');
          const strip = a.parentElement;
          strip.scrollLeft = a.offsetLeft - strip.offsetLeft - 16;
        }
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    map.forEach((_, id) => { const s = document.getElementById(id); if (s) io.observe(s); });
  }

  const reduceMotion = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rand = (a, b) => a + Math.floor(Math.random() * (b - a + 1));

  /* =========================================================
     ส่วนประกอบที่ใช้ร่วมกันในหน่วยที่ 3 เป็นต้นไป
     ========================================================= */

  /* ใส่เนื้อหาของหน่วยลงใน <main id="unit-N"> แล้วคืนค่า element นั้น */
  /* ---------- เฉลยใบงาน: ต้องเขียนคำตอบของตัวเองก่อนจึงเปิดได้ ----------
     เนื้อหาเฉลยอยู่ใน DSA.answers['เลขใบงาน'] (js/answers.js) แล้วแนบท้ายใบงานที่เลขตรงกัน */
  const ANS_KEY = 'itrvc-dsa-answers-v1';
  const ANS_MIN = 40;
  const answers = {};
  function initAnswers(root = document) {
    let store = {};
    try { store = JSON.parse(localStorage.getItem(ANS_KEY)) || {}; } catch (e) { store = {}; }
    const save = () => { try { localStorage.setItem(ANS_KEY, JSON.stringify(store)); } catch (e) { /* ไม่บันทึก */ } };
    root.querySelectorAll('details.lab').forEach((lab) => {
      const no = (lab.querySelector('.lab-no') || {}).textContent;
      const body = lab.querySelector('.lab-body');
      if (!no || !body || !answers[no] || body.querySelector('.ans')) return;
      const st = store[no] || (store[no] = { text: '', open: false });
      const content = el('div', { class: 'ans-body', html: answers[no], hidden: true });
      const ta = el('textarea', { rows: 4, 'aria-label': `คำตอบของฉัน ใบงาน ${no}`,
        placeholder: 'เขียนผลที่ได้จากการรัน โค้ดที่แก้ และคำตอบของแต่ละข้อด้วยคำพูดของตัวเอง' });
      ta.value = st.text || '';
      const count = el('span', { class: 'ans-count' });
      const btn = el('button', { type: 'button', class: 'btn btn-sm btn-primary' });
      const lock = el('span', { class: 'ans-lock' });
      const len = () => ta.value.replace(/\s+/g, '').length;
      function draw() {
        const n = len(), ok = n >= ANS_MIN;
        count.textContent = st.open ? `เขียนไว้ ${n} ตัวอักษร` : `${Math.min(n, ANS_MIN)}/${ANS_MIN} ตัวอักษร`;
        count.classList.toggle('ok', ok);
        btn.disabled = !ok && !st.open;
        btn.textContent = st.open ? (content.hidden ? 'แสดงเฉลย' : 'ซ่อนเฉลย') : 'เปิดเฉลย';
        lock.textContent = st.open ? 'เปิดเฉลยแล้ว: เทียบกับคำตอบของตัวเองทีละข้อ' : ok ? 'พร้อมแล้ว กดเปิดเฉลยได้' : 'ลองทำทุกข้อก่อน แล้วเขียนคำตอบของตัวเองให้ครบจึงจะเปิดเฉลยได้';
      }
      ta.addEventListener('input', () => { st.text = ta.value; save(); draw(); });
      btn.addEventListener('click', () => {
        if (!st.open) { if (len() < ANS_MIN) return; st.open = true; save(); content.hidden = false; initCopy(content); }
        else content.hidden = !content.hidden;
        draw();
      });
      if (st.open) { content.hidden = true; }
      const box = el('section', { class: 'ans', 'aria-label': `เฉลยใบงาน ${no}` },
        el('div', { class: 'ans-head' }, el('b', {}, `เฉลยใบงาน ${no}`), lock),
        ta, el('div', { class: 'ans-bar' }, count, btn), content);
      body.append(box);
      draw();
    });
  }

  function mount(id, html) {
    const root = document.getElementById(id);
    if (!root) return null;
    root.innerHTML = html;
    return root;
  }

  /* สูตรที่ค่อย ๆ ปรากฏทีละบรรทัด */
  function formulaBox() {
    const box = el('div', { class: 'formula', 'aria-live': 'off' });
    return {
      box,
      show(lines, upto) {
        box.replaceChildren(...lines.map((t, k) => el('div', {
          class: 'fl' + (k < upto ? '' : ' is-hidden') + (k === upto - 1 ? ' on' : ''), html: t,
        })));
      },
    };
  }

  /* กล่องโค้ดที่ไฮไลต์บรรทัดที่กำลังทำงาน (line เริ่มที่ 1, 0 = ไม่ไฮไลต์) */
  function codeView(lines, title) {
    const box = el('div', { class: 'codebox' });
    const wrap = el('div', { class: 'codewrap' }, title ? el('div', { class: 'memhead' }, el('span', {}, title)) : null, box);
    let cur = lines;
    return {
      el: wrap,
      set(line, newLines) {
        if (newLines) cur = newLines;
        box.replaceChildren(...cur.map((t, k) => el('span', { class: 'ln' + (k === line - 1 ? ' on' : ''), 'data-n': k + 1, html: t || ' ' })));
      },
    };
  }

  /* แผงตัวแปร: names = [['key', 'ป้ายชื่อ'], ...] */
  function varPanel(names) {
    const box = el('div', { class: 'vars' });
    const map = {};
    names.forEach(([k, label]) => {
      const b = el('b');
      const v = el('div', { class: 'var' }, el('small', {}, label), b);
      map[k] = { v, b };
      box.append(v);
    });
    return {
      el: box,
      set(vals, changed = []) {
        for (const [k, o] of Object.entries(map)) {
          o.b.textContent = vals[k] == null ? '—' : vals[k];
          o.v.classList.toggle('is-chg', changed.includes(k));
        }
      },
    };
  }

  /* ไฮไลต์ไวยากรณ์ Python แบบง่ายสำหรับ codeView */
  function py(src) {
    const KW = /\b(def|return|if|elif|else|for|while|in|not|and|or|is|None|True|False|class|import|from|break|continue|pass|lambda|self|with|as|raise|try|except|yield|global)\b/g;
    return src.split('\n').map((line) => {
      const esc = line.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
      const hash = esc.indexOf('#');
      const code = hash >= 0 ? esc.slice(0, hash) : esc;
      const com = hash >= 0 ? `<span class="c">${esc.slice(hash)}</span>` : '';
      /* แยกสตริงออกก่อน แล้วค่อยไฮไลต์คำสงวนเฉพาะส่วนที่ไม่ใช่สตริง */
      return code.split(/("[^"]*"|'[^']*')/).map((part, k) => (k % 2
        ? `<span class="s">${part}</span>`
        : part.replace(KW, '<span class="k">$1</span>'))).join('') + com;
    });
  }

  /**
   * graphView — วาดโหนดและเส้นเชื่อมด้วย SVG ใช้กับทรีและกราฟ
   * nodes: [{ id, x, y, label }] · edges: [{ a, b, w?, dir? }]
   * set({ node: {id: 'is-cur'}, edge: {'a-b': 'is-path'}, sub: {id: 'ข้อความใต้โหนด'}, badge: {id: 'ป้าย'} })
   */
  let gvSeq = 0;
  function graphView({ w = 600, h = 320, nodes, edges = [], r = 20, cls = '', label = 'แผนภาพ' }) {
    const id = 'gv' + (++gvSeq);
    const s = svg('svg', { class: 'gv ' + cls, viewBox: `0 0 ${w} ${h}`, role: 'img', 'aria-label': label });
    s.append(svg('defs', {},
      svg('marker', { id: id + '-ah', viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: 11, markerHeight: 11, markerUnits: 'userSpaceOnUse', orient: 'auto-start-reverse' }, svg('path', { d: 'M0,0 L10,5 L0,10 z', class: 'gv-ah' }))));
    const gE = svg('g', { class: 'gv-edges' });
    const gN = svg('g', { class: 'gv-nodes' });
    s.append(gE, gN);
    let N = nodes, E = edges;
    const key = (a, b) => a + '-' + b;
    function draw(state = {}) {
      const byId = new Map(N.map((n) => [n.id, n]));
      gE.replaceChildren();
      E.forEach((e) => {
        const A = byId.get(e.a), B = byId.get(e.b);
        if (!A || !B) return;
        const dx = B.x - A.x, dy = B.y - A.y, L = Math.hypot(dx, dy) || 1;
        const ux = dx / L, uy = dy / L;
        const rb = r + (e.dir ? 3 : 0);
        const ecls = (state.edge && (state.edge[key(e.a, e.b)] || (!e.dir && state.edge[key(e.b, e.a)]))) || '';
        const line = svg('line', { class: 'gv-e ' + ecls, x1: A.x + ux * r, y1: A.y + uy * r, x2: B.x - ux * rb, y2: B.y - uy * rb, 'marker-end': e.dir ? `url(#${id}-ah)` : null });
        gE.append(line);
        if (e.w != null) {
          const mx = (A.x + B.x) / 2 - uy * 11, my = (A.y + B.y) / 2 + ux * 11;
          gE.append(svg('g', { class: 'gv-w ' + ecls }, svg('rect', { x: mx - 13, y: my - 10, width: 26, height: 20, rx: 6 }), svg('text', { x: mx, y: my }, e.w)));
        }
      });
      gN.replaceChildren();
      N.forEach((n) => {
        const ncls = (state.node && state.node[n.id]) || '';
        const g = svg('g', { class: 'gv-n ' + ncls, 'data-id': n.id });
        g.append(svg('circle', { cx: n.x, cy: n.y, r }), svg('text', { x: n.x, y: n.y, class: 'gv-t' }, n.label != null ? n.label : n.id));
        const sub = state.sub && state.sub[n.id];
        if (sub != null && sub !== '') g.append(svg('text', { x: n.x + (n.sdx || 0), y: n.y + (n.sdy != null ? n.sdy : r + 13), class: 'gv-sub' }, sub));
        const badge = state.badge && state.badge[n.id];
        if (badge != null && badge !== '') {
          g.append(svg('g', { class: 'gv-badge' }, svg('rect', { x: n.x + r - 6, y: n.y - r - 12, width: String(badge).length * 7.5 + 10, height: 18, rx: 9 }), svg('text', { x: n.x + r - 1, y: n.y - r - 3 }, badge)));
        }
        gN.append(g);
      });
    }
    draw();
    return {
      el: s,
      set: draw,
      setGraph(nodes2, edges2, state) { N = nodes2; E = edges2; draw(state); },
    };
  }

  /**
   * barsView — แท่งข้อมูลที่เลื่อนตำแหน่งได้อย่างนุ่มนวล (ใช้ในการจัดเรียง)
   * items: [{ id, v }] · set(order = [id...], cls = {id: 'is-cmp'}, extra)
   */
  function barsView(items, { max, height = 220 } = {}) {
    const box = el('div', { class: 'bars', style: { height: height + 'px' } });
    const mx = max || Math.max(...items.map((x) => x.v));
    const els = new Map();
    items.forEach((it) => {
      const b = el('div', { class: 'bar' }, el('span', { class: 'bar-v' }, it.v));
      b.style.height = Math.max(8, (it.v / mx) * (height - 30)) + 'px';
      els.set(it.id, b);
      box.append(b);
    });
    const n = items.length;
    return {
      el: box,
      set(order, cls = {}) {
        const w = 100 / n;
        order.forEach((id, k) => {
          const b = els.get(id);
          b.style.left = (k * w + w * 0.08) + '%';
          b.style.width = (w * 0.84) + '%';
          b.className = 'bar ' + (cls[id] || '');
        });
      },
    };
  }

  return {
    el, svg, Stepper, quiz, initCopy, initAnswers, answers, initRouter, initLessonNav, reduceMotion, rand, shuffle,
    progress, celebrate, registry, mount, formulaBox, codeView, varPanel, py, graphView, barsView,
  };
})();
