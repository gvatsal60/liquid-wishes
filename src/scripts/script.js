(() => {
  'use strict';

  const QUOTES = [
    ['The best way to predict the future is to create it.', 'Peter Drucker'],
    ['For last year’s words belong to last year’s language, and next year’s words await another voice.', 'T. S. Eliot'],
    ['Write it on your heart that every day is the best day in the year.', 'Ralph Waldo Emerson'],
    ['Cheers to a new year and another chance for us to get it right.', 'Oprah Winfrey'],
    ['What lies behind us and what lies before us are tiny matters compared to what lies within us.', 'Ralph Waldo Emerson'],
    ['The only impossible journey is the one you never begin.', 'Tony Robbins'],
    ['Little by little, one travels far.', 'J. R. R. Tolkien'],
    ['Be at war with your vices, at peace with your neighbors, and let every new year find you a better person.', 'Benjamin Franklin'],
    ['Hope is being able to see that there is light despite all of the darkness.', 'Desmond Tutu'],
    ['May your 2027 be brighter than every star you wished on.', 'A wish for you'],
  ];

  const $ = (id) => document.getElementById(id);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Personalisation: ?name=Asha ---------- */
  const name = new URLSearchParams(location.search).get('name');
  if (name) {
    const el = $('name');
    el.textContent = `Wishing you the very best, ${name.slice(0, 40)}`; // textContent: no HTML injection
    el.hidden = false;
  }

  /* ---------- Quote carousel ---------- */
  const q = $('quote'), a = $('author'), box = q.parentElement, dots = $('dots');
  QUOTES.forEach(() => dots.appendChild(document.createElement('i')));
  let idx = 0, timer;

  function show(i) {
    idx = (i + QUOTES.length) % QUOTES.length;
    box.classList.add('out');
    setTimeout(() => {
      q.textContent = QUOTES[idx][0];
      a.textContent = QUOTES[idx][1];
      [...dots.children].forEach((d, n) => d.classList.toggle('on', n === idx));
      box.classList.remove('out');
    }, reduce ? 0 : 450);
    restart();
  }
  function restart() { clearTimeout(timer); timer = setTimeout(() => show(idx + 1), 7000); }

  $('prev').onclick = (e) => { e.stopPropagation(); show(idx - 1); };
  $('next').onclick = (e) => { e.stopPropagation(); show(idx + 1); };
  show(Math.floor(Math.random() * QUOTES.length));

  /* ---------- Specular highlight follows pointer ---------- */
  const card = $('card');
  card.addEventListener('pointermove', (e) => {
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - r.left}px`);
    card.style.setProperty('--my', `${e.clientY - r.top}px`);
  });

  /* ---------- Fireworks ---------- */
  const cv = $('fx'), ctx = cv.getContext('2d');
  let W, H, dpr;
  function resize() {
    dpr = Math.min(devicePixelRatio || 1, 2);
    W = cv.width = innerWidth * dpr; H = cv.height = innerHeight * dpr;
  }
  addEventListener('resize', resize); resize();

  const parts = [];
  const HUES = [280, 320, 190, 45, 340, 160];
  function burst(x, y) {
    const hue = HUES[Math.random() * HUES.length | 0];
    const n = 70;
    for (let i = 0; i < n; i++) {
      const ang = (Math.PI * 2 * i) / n, sp = (2 + Math.random() * 4) * dpr;
      parts.push({ x: x * dpr, y: y * dpr, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp,
        life: 1, hue: hue + Math.random() * 30 });
    }
    loop();
  }
  let running = false;
  function loop() {
    if (running) return; running = true;
    (function frame() {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = 'rgba(0,0,0,0.18)'; ctx.fillRect(0, 0, W, H);
      ctx.globalCompositeOperation = 'lighter';
      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i];
        p.vy += 0.045 * dpr; p.vx *= 0.985; p.vy *= 0.985;
        p.x += p.vx; p.y += p.vy; p.life -= 0.012;
        if (p.life <= 0) { parts.splice(i, 1); continue; }
        ctx.beginPath();
        ctx.fillStyle = `hsla(${p.hue},100%,65%,${p.life})`;
        ctx.arc(p.x, p.y, 2.2 * dpr * p.life + .5, 0, 6.283); ctx.fill();
      }
      if (parts.length) requestAnimationFrame(frame);
      else { running = false; ctx.clearRect(0, 0, W, H); }
    })();
  }
  function celebrate(n = 5) {
    if (reduce) return;
    for (let i = 0; i < n; i++)
      setTimeout(() => burst(innerWidth * (.15 + Math.random() * .7), innerHeight * (.15 + Math.random() * .45)), i * 250);
  }

  addEventListener('pointerdown', (e) => { if (!e.target.closest('button')) burst(e.clientX, e.clientY); });
  $('celebrate').onclick = () => celebrate(7);
  setTimeout(() => celebrate(4), 900);

  /* ---------- Share ---------- */
  $('share').onclick = async () => {
    const data = { title: 'Happy New Year 2027', text: 'Wishing you a wonderful 2027 ✨', url: location.href };
    try {
      if (navigator.share) await navigator.share(data);
      else { await navigator.clipboard.writeText(location.href); $('share').textContent = 'Link copied ✓'; }
    } catch { /* user cancelled */ }
  };
})();
