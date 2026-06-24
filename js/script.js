/* =========================================================
   ถึงชีส 🧀💗 — script.js
   ลอจิกทั้งหมด: My Melody SVG, เพลง, กล่องของขวัญ, จดหมาย,
   แกลเลอรี, เกมเก็บหัวใจ, พลุ/คอนเฟตติ, เอฟเฟกต์ต่าง ๆ
   ========================================================= */
(() => {
  'use strict';
  const $  = (s, p = document) => p.querySelector(s);
  const $$ = (s, p = document) => [...p.querySelectorAll(s)];
  const rand = (a, b) => a + Math.random() * (b - a);
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ====== ข้อความที่นัทแก้ได้ง่าย ๆ ====== */
  const LETTER_TEXT =
`สวัสดีจ้ะ คนน่ารักของนัท 💗

นัทแอบทำเว็บนี้ขึ้นมา เพราะอยากให้ชีสยิ้มทุกครั้งที่เปิดมันขึ้นมาดู
ทุก ๆ วันที่มีชีสอยู่ข้าง ๆ มันคือวันที่ดีที่สุดของนัทเลยนะ

ขอบคุณที่คอยอยู่ด้วยกัน คอยเข้าใจ และคอยเป็นชีสที่น่ารักแบบนี้
ไม่ว่าจะเหนื่อยแค่ไหน แค่เห็นหน้าชีสก็หายเหนื่อยหมดแล้ว

รักนะ รักมาก ๆ รักที่สุดในโลกเลย 🧀✨`;
  const LETTER_SIGN = 'รักชีสที่สุด — นัท 💕';

  /* =========================================================
     1) My Melody SVG (วาดเอง ไม่ใช้รูปลิขสิทธิ์)
     ========================================================= */
  function melodySVG(wave = false) {
    const paw = wave
      ? `<g class="m-wave"><ellipse cx="158" cy="150" rx="15" ry="13" fill="#fff" stroke="#f4a6cb" stroke-width="3"/></g>`
      : '';
    return `
    <svg class="melody" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <!-- หู -->
      <ellipse cx="73" cy="60" rx="19" ry="40" fill="#fff" stroke="#f4a6cb" stroke-width="3"/>
      <ellipse cx="127" cy="60" rx="19" ry="40" fill="#fff" stroke="#f4a6cb" stroke-width="3"/>
      <ellipse cx="73" cy="64" rx="8" ry="26" fill="#ffd1e3"/>
      <ellipse cx="127" cy="64" rx="8" ry="26" fill="#ffd1e3"/>
      <!-- ฮู้ดชมพู -->
      <path d="M100 30 C150 30 174 66 172 108 C172 150 140 172 100 172 C60 172 28 150 28 108 C26 66 50 30 100 30 Z" fill="#ff9ecb"/>
      <path d="M88 36 Q100 14 112 36 Z" fill="#ff9ecb"/>
      <!-- หน้าขาว -->
      <ellipse cx="100" cy="120" rx="56" ry="52" fill="#fff" stroke="#f4a6cb" stroke-width="2.5"/>
      <!-- โบว์แดง -->
      <g transform="translate(48 122)">
        <path d="M0 0 L-20 -12 L-20 12 Z" fill="#ff4d6d"/>
        <path d="M0 0 L20 -12 L20 12 Z" fill="#ff5d7a"/>
        <circle cx="0" cy="0" r="7" fill="#ff6b85"/>
      </g>
      <!-- ตา -->
      <ellipse cx="82" cy="116" rx="4.5" ry="7" fill="#5b3147"/>
      <ellipse cx="118" cy="116" rx="4.5" ry="7" fill="#5b3147"/>
      <circle cx="83.5" cy="113" r="1.6" fill="#fff"/>
      <circle cx="119.5" cy="113" r="1.6" fill="#fff"/>
      <!-- แก้ม -->
      <ellipse cx="70" cy="134" rx="9" ry="6" fill="#ffc2da" opacity=".85"/>
      <ellipse cx="130" cy="134" rx="9" ry="6" fill="#ffc2da" opacity=".85"/>
      <!-- จมูก + ปาก -->
      <ellipse cx="100" cy="130" rx="5" ry="3.6" fill="#ffae57"/>
      <path d="M100 134 Q100 142 93 144 M100 134 Q100 142 107 144" fill="none" stroke="#b06a86" stroke-width="2" stroke-linecap="round"/>
      ${paw}
    </svg>`;
  }
  $$('[data-melody]').forEach((el, i) => { el.innerHTML = melodySVG(el.closest('.melody-big') && i === 0); });
  // ให้ Hero My Melody โบกมือ
  const heroMelody = $('#hero .melody-big[data-melody]');
  if (heroMelody) heroMelody.innerHTML = melodySVG(true);

  /* =========================================================
     2) พื้นหลัง: ดาว + สิ่งของลอย
     ========================================================= */
  (function buildSky() {
    const stars = $('#stars');
    const ST = ['✦', '✧', '⭐', '✩'];
    for (let i = 0; i < 26; i++) {
      const s = document.createElement('span');
      s.className = 'star';
      s.textContent = ST[(Math.random() * ST.length) | 0];
      s.style.left = rand(0, 100) + '%';
      s.style.top = rand(0, 92) + '%';
      s.style.fontSize = rand(8, 20) + 'px';
      s.style.animationDelay = rand(0, 3) + 's';
      stars.appendChild(s);
    }
    const fl = $('#floaties');
    const EM = ['💗', '💕', '🌸', '🎀', '💖', '🧀', '⭐', '🩷'];
    for (let i = 0; i < 18; i++) {
      const f = document.createElement('span');
      f.className = 'floatie';
      f.textContent = EM[(Math.random() * EM.length) | 0];
      f.style.left = rand(0, 100) + '%';
      f.style.fontSize = rand(14, 34) + 'px';
      f.style.animationDuration = rand(9, 20) + 's';
      f.style.animationDelay = rand(0, 14) + 's';
      fl.appendChild(f);
    }
  })();

  /* =========================================================
     3) เคอร์เซอร์ + ประกาย
     ========================================================= */
  (function cursor() {
    const dot = $('#cursor-dot');
    if (!window.matchMedia('(hover:hover) and (pointer:fine)').matches) return;
    let last = 0;
    window.addEventListener('pointermove', (e) => {
      dot.style.transform = `translate(${e.clientX}px,${e.clientY}px)`;
      const now = performance.now();
      if (now - last > 60) {
        last = now;
        const s = document.createElement('span');
        s.className = 'spark';
        s.textContent = Math.random() < .5 ? '✨' : '💗';
        s.style.left = e.clientX + 'px';
        s.style.top = e.clientY + 'px';
        document.body.appendChild(s);
        setTimeout(() => s.remove(), 800);
      }
    });
    window.addEventListener('pointerdown', () => dot.classList.add('click'));
    window.addEventListener('pointerup', () => dot.classList.remove('click'));
  })();

  /* =========================================================
     4) เครื่องเสียง (Web Audio) — เมโลดี้ + เอฟเฟกต์
     ========================================================= */
  const Audio_ = (function () {
    let ctx, master, musicGain, playing = false, muted = false, loopTimer = null;
    const N = { C4:261.63,D4:293.66,E4:329.63,F4:349.23,G4:392.00,A4:440.00,B4:493.88,
                C5:523.25,D5:587.33,E5:659.25,F5:698.46,G5:783.99,A5:880.00 };
    // เมโลดี้น่ารักวนลูป (โน้ต, จังหวะเป็นบีต)
    const MELODY = [
      ['G4',1],['C5',1],['E5',1],['D5',1], ['C5',1],['E5',1],['G5',2],
      ['A4',1],['F5',1],['E5',1],['D5',1], ['C5',2],['G4',1],['E4',1],
      ['F4',1],['A4',1],['C5',1],['A4',1], ['G4',1],['E4',1],['C4',2],
      ['G4',1],['C5',1],['E5',1],['G5',1], ['F5',1],['D5',1],['C5',2],
    ];
    const BASS = [['C4',2],['G4',2],['A4',2],['F4',2],['C4',2],['F4',2],['G4',2],['C4',2]];
    const BEAT = 0.34;

    function ensure() {
      if (ctx) return;
      const AC = window.AudioContext || window.webkitAudioContext;
      ctx = new AC();
      master = ctx.createGain(); master.gain.value = 0.9; master.connect(ctx.destination);
      musicGain = ctx.createGain(); musicGain.gain.value = 0.22; musicGain.connect(master);
    }
    function tone(freq, t, dur, gainNode, type = 'sine', vol = 0.3) {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = type; o.frequency.value = freq;
      o.connect(g); g.connect(gainNode);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(vol, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.start(t); o.stop(t + dur + 0.05);
    }
    function scheduleLoop() {
      if (!playing) return;
      const t0 = ctx.currentTime + 0.06;
      let t = t0;
      MELODY.forEach(([n, b]) => {
        const d = b * BEAT;
        tone(N[n], t, d * 0.92, musicGain, 'triangle', 0.34);
        tone(N[n] * 2, t, d * 0.5, musicGain, 'sine', 0.10); // ประกายเสียง
        t += d;
      });
      const total = MELODY.reduce((s, [, b]) => s + b, 0) * BEAT;
      let bt = t0;
      BASS.forEach(([n, b]) => { tone(N[n] / 2, bt, b * BEAT * 0.96, musicGain, 'sine', 0.22); bt += b * BEAT; });
      loopTimer = setTimeout(scheduleLoop, total * 1000);
    }
    return {
      start() {
        ensure();
        if (ctx.state === 'suspended') ctx.resume();
        if (playing) return;
        playing = true; muted = false;
        musicGain.gain.setTargetAtTime(0.22, ctx.currentTime, 0.3);
        scheduleLoop();
      },
      toggleMute() {
        if (!ctx) { this.start(); return false; }
        muted = !muted;
        musicGain.gain.setTargetAtTime(muted ? 0 : 0.22, ctx.currentTime, 0.1);
        if (!muted && ctx.state === 'suspended') ctx.resume();
        return muted;
      },
      isMuted() { return muted; },
      sfx(kind) {
        if (!ctx || muted) return;
        const t = ctx.currentTime;
        if (kind === 'tick') { tone(880, t, 0.05, master, 'square', 0.05); }
        else if (kind === 'pop') {
          tone(523, t, 0.12, master, 'triangle', 0.3);
          tone(784, t + 0.05, 0.16, master, 'triangle', 0.28);
        } else if (kind === 'sparkle') {
          [659, 880, 1047, 1319].forEach((f, i) => tone(f, t + i * 0.04, 0.14, master, 'sine', 0.22));
        } else if (kind === 'fanfare') {
          [523, 659, 784, 1047].forEach((f, i) => tone(f, t + i * 0.12, 0.4, master, 'triangle', 0.3));
        }
      }
    };
  })();

  // ปุ่มเพลง
  const musicBtn = $('#musicBtn');
  musicBtn.addEventListener('click', () => {
    const muted = Audio_.toggleMute();
    musicBtn.classList.toggle('muted', muted);
    musicBtn.classList.toggle('playing', !muted);
  });

  /* =========================================================
     5) ระบบอนุภาค (คอนเฟตติ / หัวใจ / พลุ)
     ========================================================= */
  const FX = (function () {
    const cv = $('#fxCanvas'), c = cv.getContext('2d');
    let parts = [], raf = null, W, H, dpr;
    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = cv.width = innerWidth * dpr; H = cv.height = innerHeight * dpr;
      cv.style.width = innerWidth + 'px'; cv.style.height = innerHeight + 'px';
    }
    resize(); addEventListener('resize', resize);
    const COLORS = ['#ff5fa2','#ff8ec5','#ffd1e3','#ff4d6d','#fff0a8','#b9f0ff','#ffffff'];
    const EMO = ['💗','💕','🎀','🌸','⭐','🧀'];
    function add(p) { parts.push(p); if (!raf) raf = requestAnimationFrame(loop); }
    function loop() {
      c.clearRect(0, 0, W, H);
      parts = parts.filter(p => p.life > 0);
      for (const p of parts) {
        p.vy += p.g; p.x += p.vx; p.y += p.vy; p.life--; p.rot += p.vr;
        const a = Math.min(1, p.life / 30);
        c.save(); c.globalAlpha = a; c.translate(p.x, p.y); c.rotate(p.rot);
        if (p.emo) { c.font = `${p.size}px serif`; c.textAlign = 'center'; c.fillText(p.emo, 0, 0); }
        else { c.fillStyle = p.color; c.fillRect(-p.size/2, -p.size/2, p.size, p.size*1.6); }
        c.restore();
      }
      if (parts.length) raf = requestAnimationFrame(loop);
      else { raf = null; c.clearRect(0, 0, W, H); }
    }
    return {
      burst(x, y, n = 90) {
        x *= dpr; y *= dpr;
        for (let i = 0; i < n; i++) {
          const useEmo = Math.random() < 0.4;
          const ang = rand(0, Math.PI * 2), sp = rand(4, 15) * dpr;
          add({ x, y, vx: Math.cos(ang)*sp, vy: Math.sin(ang)*sp - 4*dpr, g: 0.18*dpr,
                life: rand(60, 110), rot: rand(0, 6), vr: rand(-0.2, 0.2),
                size: useEmo ? rand(16,30)*dpr : rand(7,13)*dpr,
                color: COLORS[(Math.random()*COLORS.length)|0], emo: useEmo ? EMO[(Math.random()*EMO.length)|0] : null });
        }
      },
      rain(n = 120) {
        for (let i = 0; i < n; i++) {
          const useEmo = Math.random() < 0.3;
          add({ x: rand(0, W), y: rand(-H*0.3, 0), vx: rand(-1,1)*dpr, vy: rand(2,6)*dpr, g: 0.04*dpr,
                life: rand(120, 220), rot: rand(0,6), vr: rand(-0.15,0.15),
                size: useEmo ? rand(16,28)*dpr : rand(6,12)*dpr,
                color: COLORS[(Math.random()*COLORS.length)|0], emo: useEmo ? EMO[(Math.random()*EMO.length)|0] : null });
        }
      },
      firework() {
        const x = rand(W*0.15, W*0.85), y = rand(H*0.15, H*0.5);
        const col = COLORS[(Math.random()*COLORS.length)|0], n = 40;
        for (let i = 0; i < n; i++) {
          const ang = (Math.PI*2/n)*i, sp = rand(3,7)*dpr;
          add({ x, y, vx: Math.cos(ang)*sp, vy: Math.sin(ang)*sp, g: 0.05*dpr,
                life: rand(50,80), rot: 0, vr: 0, size: rand(4,8)*dpr, color: col, emo: null });
        }
      }
    };
  })();

  /* =========================================================
     6) ฉาก 1 : เปิดกล่องของขวัญ
     ========================================================= */
  (function gift() {
    const gate = $('#gate'), box = $('#giftbox');
    let done = false;
    function open() {
      if (done) return; done = true;
      box.classList.add('shake');
      Audio_.start();
      Audio_.sfx('pop');
      musicBtn.classList.add('playing');
      setTimeout(() => {
        box.classList.remove('shake');
        box.classList.add('open');
        const r = box.getBoundingClientRect();
        FX.burst(r.left + r.width/2, r.top + r.height/2, 120);
        Audio_.sfx('sparkle');
      }, 480);
      setTimeout(() => {
        gate.classList.add('opened');
        document.body.classList.remove('locked');
        setTimeout(() => { gate.style.display = 'none'; }, 850);
        // เผยฉากแรก ๆ
        revealNow();
      }, 1250);
    }
    box.addEventListener('click', open);
    box.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
  })();

  /* =========================================================
     7) reveal on scroll + dot nav + hero counter
     ========================================================= */
  const sections = $$('.section');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(en => { if (en.isIntersecting) {
      en.target.classList.add('in');
      if (en.target.id === 'hero') runCounter();
      if (en.target.id === 'letter') startLetter();
      if (en.target.id === 'gallery') buildGallery();
      if (en.target.id === 'finale') startFinale();
    }});
  }, { threshold: 0.18 });
  sections.forEach(s => io.observe(s));
  function revealNow() {
    const h = $('#hero'); if (h) { h.classList.add('in'); runCounter(); }
  }

  // dot nav
  (function dotNav() {
    const nav = $('#dotnav');
    sections.forEach((s, i) => {
      const b = document.createElement('button');
      b.title = s.id;
      b.addEventListener('click', () => s.scrollIntoView({ behavior: 'smooth' }));
      nav.appendChild(b);
    });
    const dots = $$('#dotnav button');
    const nio = new IntersectionObserver((ents) => {
      ents.forEach(en => { if (en.isIntersecting) {
        const idx = sections.indexOf(en.target);
        dots.forEach((d, i) => d.classList.toggle('active', i === idx));
      }});
    }, { threshold: 0.5 });
    sections.forEach(s => nio.observe(s));
  })();

  let counterDone = false;
  function runCounter() {
    if (counterDone) return; counterDone = true;
    const el = $('#missCounter'); if (!el) return;
    const target = 9999; let cur = 0;
    const step = () => {
      cur += Math.ceil((target - cur) / 12);
      if (cur >= target) { cur = target; el.textContent = '∞'; return; }
      el.textContent = cur.toLocaleString();
      requestAnimationFrame(step);
    };
    step();
  }

  /* =========================================================
     8) ฉาก 3 : จดหมายพิมพ์ทีละตัว
     ========================================================= */
  let letterStarted = false;
  function startLetter() {
    if (letterStarted) return; letterStarted = true;
    const box = $('#typedLetter'), sign = $('#letterSign');
    const caret = document.createElement('span'); caret.className = 'caret';
    box.appendChild(caret);
    let i = 0;
    const speed = reduceMotion ? 0 : 38;
    function type() {
      if (i <= LETTER_TEXT.length) {
        box.textContent = LETTER_TEXT.slice(0, i);
        box.appendChild(caret);
        const ch = LETTER_TEXT[i - 1];
        if (ch && ch.trim() && i % 2 === 0) Audio_.sfx('tick');
        i++;
        setTimeout(type, ch === '\n' ? speed * 6 : speed + Math.random() * 30);
      } else {
        caret.remove();
        sign.textContent = LETTER_SIGN;
        sign.classList.add('show');
      }
    }
    if (speed === 0) { box.textContent = LETTER_TEXT; caret.remove(); sign.textContent = LETTER_SIGN; sign.classList.add('show'); }
    else type();
  }

  /* =========================================================
     9) ฉาก 4 : แกลเลอรี (coverflow + ผนัง + lightbox)
     ========================================================= */
  let galleryBuilt = false;
  const PHOTOS = (typeof CHEESE_PHOTOS !== 'undefined') ? CHEESE_PHOTOS : [];
  function buildGallery() {
    if (galleryBuilt || !PHOTOS.length) return; galleryBuilt = true;
    buildCoverflow();
    buildWall();
  }

  // -- coverflow --
  function buildCoverflow() {
    const stage = $('#cfStage');
    const items = PHOTOS.slice(0, 14); // ใช้ชุดแรกในวงล้อ 3D
    let active = Math.floor(items.length / 2);
    const cards = items.map((src, i) => {
      const card = document.createElement('figure');
      card.className = 'cf-card';
      const img = document.createElement('img');
      img.loading = 'lazy'; img.src = src; img.alt = 'รูปชีส';
      card.appendChild(img);
      card.addEventListener('click', () => {
        if (i === active) openLightbox(PHOTOS.indexOf(src));
        else { active = i; layout(); }
      });
      stage.appendChild(card);
      return card;
    });
    function layout() {
      cards.forEach((card, i) => {
        const off = i - active;
        const abs = Math.abs(off);
        const tx = off * (innerWidth < 600 ? 56 : 120);
        const tz = -abs * 140;
        const ry = off * -22;
        const sc = Math.max(0.55, 1 - abs * 0.12);
        card.style.transform = `translate(-50%,-50%) translateX(${tx}px) translateZ(${tz}px) rotateY(${ry}deg) scale(${sc})`;
        card.style.zIndex = 100 - abs;
        card.style.opacity = abs > 3 ? 0 : 1;
        card.style.filter = off === 0 ? 'none' : 'brightness(.82)';
        card.style.pointerEvents = abs > 3 ? 'none' : 'auto';
      });
    }
    layout();
    $('.cf-prev').addEventListener('click', () => { active = (active - 1 + cards.length) % cards.length; layout(); });
    $('.cf-next').addEventListener('click', () => { active = (active + 1) % cards.length; layout(); });
    // swipe
    let sx = null;
    stage.addEventListener('pointerdown', e => sx = e.clientX);
    stage.addEventListener('pointerup', e => {
      if (sx === null) return; const dx = e.clientX - sx; sx = null;
      if (dx > 40) { active = (active - 1 + cards.length) % cards.length; layout(); }
      else if (dx < -40) { active = (active + 1) % cards.length; layout(); }
    });
  }

  // -- ผนังรูป masonry --
  function buildWall() {
    const wall = $('#photoWall');
    const wio = new IntersectionObserver((ents, obs) => {
      ents.forEach(en => { if (en.isIntersecting) {
        const img = en.target.querySelector('img');
        if (img && img.dataset.src) { img.src = img.dataset.src; img.removeAttribute('data-src'); }
        en.target.classList.add('in');
        obs.unobserve(en.target);
      }});
    }, { rootMargin: '120px' });
    PHOTOS.forEach((src, i) => {
      const fig = document.createElement('figure');
      fig.className = 'pw-item';
      fig.style.transitionDelay = (i % 6) * 60 + 'ms';
      const img = document.createElement('img');
      img.dataset.src = src; img.alt = 'รูปชีส'; img.loading = 'lazy';
      fig.appendChild(img);
      fig.addEventListener('click', () => openLightbox(i));
      wall.appendChild(fig);
      wio.observe(fig);
    });
  }

  // -- lightbox --
  const lb = $('#lightbox'), lbImg = $('#lbImg'), lbCount = $('#lbCount');
  let lbIndex = 0;
  function openLightbox(i) {
    lbIndex = i; showLb();
    lb.classList.add('show'); lb.setAttribute('aria-hidden', 'false');
  }
  function showLb() {
    lbImg.src = PHOTOS[lbIndex];
    lbCount.textContent = `${lbIndex + 1} / ${PHOTOS.length}`;
  }
  function closeLb() { lb.classList.remove('show'); lb.setAttribute('aria-hidden', 'true'); }
  function navLb(d) { lbIndex = (lbIndex + d + PHOTOS.length) % PHOTOS.length; showLb(); }
  $('#lbClose').addEventListener('click', closeLb);
  $('#lbPrev').addEventListener('click', () => navLb(-1));
  $('#lbNext').addEventListener('click', () => navLb(1));
  lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });
  document.addEventListener('keydown', e => {
    if (!lb.classList.contains('show')) return;
    if (e.key === 'Escape') closeLb();
    else if (e.key === 'ArrowLeft') navLb(-1);
    else if (e.key === 'ArrowRight') navLb(1);
  });
  // swipe lightbox
  let lsx = null;
  lb.addEventListener('pointerdown', e => lsx = e.clientX);
  lb.addEventListener('pointerup', e => {
    if (lsx === null) return; const dx = e.clientX - lsx; lsx = null;
    if (Math.abs(dx) > 50) navLb(dx > 0 ? -1 : 1);
  });

  /* =========================================================
     10) ฉาก 5 : เกมเก็บหัวใจ
     ========================================================= */
  (function game() {
    const area = $('#gameArea'), startBtn = $('#startGame');
    const scoreEl = $('#score'), timeEl = $('#time'), bestEl = $('#best'), goalText = $('#goalText');
    const GOAL = 20, DURATION = 30;
    const FACES = ['💗','💕','💖','🩷','🧀','🎀','💝'];
    let score = 0, time = DURATION, spawnTimer = null, tickTimer = null, running = false;
    let best = +(localStorage.getItem('cheese_best') || 0);
    bestEl.textContent = best; goalText.textContent = GOAL;

    function spawnHeart() {
      const h = document.createElement('span');
      h.className = 'fall';
      h.textContent = FACES[(Math.random()*FACES.length)|0];
      const size = rand(26, 46);
      h.style.fontSize = size + 'px';
      const x = rand(2, 88);
      h.style.left = x + '%';
      area.appendChild(h);
      const dur = rand(2600, 4200);
      const start = performance.now();
      const drift = rand(-30, 30);
      function fall(now) {
        const p = (now - start) / dur;
        if (p >= 1 || !h.isConnected) { h.remove(); return; }
        h.style.transform = `translate(${drift * p}px, ${p * (area.clientHeight + 60)}px) rotate(${p*120}deg)`;
        requestAnimationFrame(fall);
      }
      requestAnimationFrame(fall);
      const collect = (e) => {
        e.stopPropagation();
        if (!running) return;
        h.classList.add('pop');
        Audio_.sfx('sparkle');
        score++; scoreEl.textContent = score;
        const r = h.getBoundingClientRect();
        FX.burst(r.left + r.width/2, r.top + r.height/2, 14);
        setTimeout(() => h.remove(), 350);
        if (score >= GOAL) win();
      };
      h.addEventListener('click', collect);
    }

    function clearHearts() { $$('.fall', area).forEach(h => h.remove()); }
    function stopTimers() { clearInterval(spawnTimer); clearInterval(tickTimer); }

    function startGame() {
      running = true; score = 0; time = DURATION;
      scoreEl.textContent = 0; timeEl.textContent = time;
      area.innerHTML = '';
      spawnTimer = setInterval(spawnHeart, 520);
      tickTimer = setInterval(() => {
        time--; timeEl.textContent = time;
        if (time <= 0) end(false);
      }, 1000);
    }
    function finishCommon() { running = false; stopTimers(); clearHearts(); saveBest(); }
    function saveBest() { if (score > best) { best = score; localStorage.setItem('cheese_best', best); bestEl.textContent = best; } }

    function win() {
      finishCommon();
      Audio_.sfx('fanfare');
      FX.rain(140);
      reward(true);
    }
    function end(won) {
      finishCommon();
      reward(score >= GOAL);
    }
    function reward(won) {
      const box = document.createElement('div');
      box.className = 'game-reward';
      box.innerHTML = won
        ? `<div class="melody-big" style="margin:0">${melodySVG(true)}</div>
           <h3>เก่งที่สุดเลยชีส! 🏆</h3>
           <p>เก็บหัวใจครบแล้ว! นี่คือของขวัญลับ 💌<br/>
           “ไม่ว่าชีสจะอยู่ไหน หัวใจนัทก็เก็บไว้ให้ชีสคนเดียวเสมอนะ”</p>
           <button class="big-cute-btn" id="againBtn">เล่นอีกครั้ง ↺</button>`
        : `<h3>เก็บได้ ${score} ดวง! 💗</h3>
           <p>เกือบแล้ว ชีสน่ารักจะตาย ลองอีกรอบน้า~</p>
           <button class="big-cute-btn" id="againBtn">เล่นอีกครั้ง ↺</button>`;
      area.appendChild(box);
      $('#againBtn').addEventListener('click', () => { box.remove(); startGame(); });
    }

    startBtn.addEventListener('click', () => { startBtn.remove(); startGame(); });
  })();

  /* =========================================================
     11) ฉาก 6 : Finale พลุ
     ========================================================= */
  let finaleStarted = false;
  function startFinale() {
    if (finaleStarted) return; finaleStarted = true;
    if (reduceMotion) { FX.rain(60); return; }
    Audio_.sfx('fanfare');
    let count = 0;
    const iv = setInterval(() => { FX.firework(); if (++count > 10) clearInterval(iv); }, 600);
    FX.rain(80);
  }
  $('#replayBtn').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    FX.rain(60);
  });

})();
