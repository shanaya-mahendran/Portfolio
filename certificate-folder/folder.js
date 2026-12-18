(() => {
  const $ = (id) => document.getElementById(id);
  const root = document.documentElement;
  const embedded = window.self !== window.top;
  if (embedded) root.classList.add('embedded');

  /* Follow the portfolio theme when embedded; otherwise use the system setting. */
  function syncTheme() {
    let theme = null;
    if (embedded) {
      try { theme = window.parent.document.documentElement.getAttribute('data-theme'); }
      catch (_) { /* cross-origin parent */ }
    }
    if (theme === 'light' || theme === 'dark') root.dataset.theme = theme;
    else root.removeAttribute('data-theme');
  }
  syncTheme();
  if (embedded) {
    try {
      new MutationObserver(syncTheme).observe(window.parent.document.documentElement, {
        attributes: true, attributeFilter: ['data-theme']
      });
    } catch (_) { /* cross-origin parent */ }
  }

  const stage = $('stage'), folder = $('folder'), viewer = $('viewer');
  const narrow = matchMedia('(max-width: 699px)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const OWNER = 'Shanaya Mahendran';
  const describe = (c) => `${c.title}, ${c.issuer}, ${c.date}`;

  /* ---------- 1. Build the DOM from data ---------- */
  function el(tag, className, parent) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (parent) parent.append(node);
    return node;
  }

  function sleeveFace(side, cert) {
    const face = el('div', `face ${side}`);
    if (!cert) return face;                      // nothing here: blank lining
    const sleeve = el('div', 'sleeve', face);
    el('div', 'insert', sleeve);
    const paper = el('button', 'paper', sleeve);
    paper.type = 'button';
    paper.setAttribute('aria-label', `Enlarge ${cert.title}`);
    const img = el('img', '', paper);
    img.dataset.src = cert.src;
    img.alt = describe(cert);
    img.draggable = false;
    img.decoding = 'async';
    paper.addEventListener('click', () => enlarge(cert));
    el('div', 'plastic', sleeve);
    return face;
  }

  function coverFace() {
    const face = el('div', 'face front');
    const button = el('button', 'title-page', face);
    button.type = 'button';
    button.setAttribute('aria-label', 'Open the certificate folder');
    el('strong', '', button).textContent = 'Certificates';
    el('span', 'owner', button).textContent = OWNER;
    button.addEventListener('click', () => go(1));
    return face;
  }

  /* Cover = sheet 0. Each later sheet holds two certificates.
     The last certificate is fixed to the back board. */
  const certs = CERTIFICATES;
  const rest = certs.slice(1);
  const onBoard = rest.length % 2 ? rest.pop() : null;
  const pairs = [];
  for (let i = 0; i < rest.length; i += 2) pairs.push([rest[i], rest[i + 1]]);

  const board = el('div', 'board', folder);
  const boardFace = sleeveFace('front', onBoard);
  board.append(boardFace);
  el('div', 'cast', folder);

  const sheets = [[null, certs[0]], ...pairs].map(([front, back], i) => {
    const node = el('div', 'sheet', folder);
    const faces = [i === 0 ? coverFace() : sleeveFace('front', front),
                   sleeveFace('back', back)];
    node.append(...faces);
    return { node, faces, p: 0 };                // p: 0 = right, 1 = left
  });
  const N = sheets.length;

  /* ---------- 2. State and rendering ---------- */
  let turned = 0;          // 0 = closed, 1..N = open spread number
  let side = 0;            // phones only: 0 = left page, 1 = right page
  let shift = -25;         // folder offset, % of its own width
  let tilt = 0;            // closed-cover angle, 1 = closed, 0 = open
  let active = null;       // the running tween, if any
  let fade = null;         // reduced-motion cross-fade, if any

  const shiftFor = (t, s) => t === 0 ? -25 : narrow.matches ? (s ? -25 : 25) : 0;
  const tiltFor = (t) => t === 0 ? (narrow.matches ? .35 : 1) : 0;

  function drawShift(x, tl = tilt) {
    shift = x;
    tilt = tl;
    folder.style.transform =
      `translateX(${x}%) perspective(2400px) rotateY(${-3.5 * tl}deg) rotateX(${1.5 * tl}deg)`;
  }

  function drawSheet(i, p) {
    const sheet = sheets[i];
    sheet.p = p;
    const lift = Math.sin(p * Math.PI);
    sheet.node.style.transform = `rotateY(${-180 * p}deg)`;
    sheet.node.style.setProperty('--p', p);
    sheet.node.style.setProperty('--lift', lift);
    folder.style.setProperty('--lift', lift);
  }

  function lift(i) { sheets[i].node.style.zIndex = 100; }

  /* Put everything exactly where the state says it belongs. */
  function settle() {
    sheets.forEach((s, i) => {
      drawSheet(i, i < turned ? 1 : 0);
      s.node.style.zIndex = i < turned ? i + 1 : N - i;
    });
    folder.style.setProperty('--lift', 0);
    folder.style.setProperty('--left-page', turned >= 1 ? 1 : 0);
    folder.dataset.state = turned === 0 ? 'closed' : 'open';
    drawShift(shiftFor(turned, side), tiltFor(turned));
    updateAccess();
    loadNearby();
    updateControls();
  }

  /* ---------- 3. Animation ---------- */
  function bezier(x1, y1, x2, y2) {
    const at = (a, b, t) => 3 * a * t * (1 - t) ** 2 + 3 * b * t * t * (1 - t) + t ** 3;
    return (x) => {
      let lo = 0, hi = 1;
      for (let n = 0; n < 20; n++) {
        const mid = (lo + hi) / 2;
        if (at(x1, x2, mid) < x) lo = mid; else hi = mid;
      }
      return at(y1, y2, lo);
    };
  }
  const EASE = {
    cover: bezier(.65, 0, .25, 1),
    leaf: bezier(.45, .05, .2, 1),
    out: bezier(0, 0, .58, 1)
  };

  function tween(ms, ease, draw, done, kind = 'go') {
    const job = { done, draw, kind };
    const start = performance.now();
    const frame = (now) => {
      const k = Math.min(1, Math.max(0, (now - start) / ms));
      draw(k === 1 ? 1 : ease(k));
      if (k < 1) job.id = requestAnimationFrame(frame);
      else { active = null; done(); }
    };
    active = job;
    job.id = requestAnimationFrame(frame);
  }

  /* Jump a running animation to its end, so fast input never overlaps. */
  function finish() {
    if (!active) return;
    const job = active;
    active = null;
    cancelAnimationFrame(job.id);
    job.draw(1);
    job.done();
  }

  /* Move to a neighbouring spread (or page), from wherever the sheet is now. */
  function go(target, targetSide = 0) {
    finish();
    if (target < 0 || target > N) return;
    const i = target > turned ? turned : target < turned ? target : null;
    const x0 = shift, x1 = shiftFor(target, targetSide);
    const t0 = tilt, t1 = tiltFor(target);
    const p0 = i === null ? 0 : sheets[i].p;
    const p1 = i === null ? 0 : target > turned ? 1 : 0;
    turned = target;
    side = targetSide;
    if (i === 0) folder.style.setProperty('--left-page', 0);

    if (reduced.matches) {
      settle();
      if (fade) fade.cancel();
      fade = folder.animate(
        [{ opacity: .35 }, { opacity: 1 }],
        { duration: 180, easing: 'ease-out' }
      );
      return;
    }
    if (i !== null) {
      lift(i);
      // The back of the turning leaf is visible mid-turn, so load it now.
      loadFace(sheets[i].faces[0]);
      loadFace(sheets[i].faces[1]);
    }
    const isCover = i === 0;
    const full = i === null ? 350 : isCover ? 1000 : 750;
    const ms = i === null ? full : Math.max(150, full * Math.abs(p1 - p0));
    tween(ms, i === null ? EASE.out : isCover ? EASE.cover : EASE.leaf, (k) => {
      if (i !== null) drawSheet(i, p0 + (p1 - p0) * k);
      drawShift(x0 + (x1 - x0) * k, t0 + (t1 - t0) * k);
    }, settle);
  }

  /* One step forward (+1) or back (-1). Phones step page by page. */
  function step(dir) {
    finish();
    if (!narrow.matches) return go(turned + dir);
    const last = certs.length;
    const page = turned === 0 ? 0 : (turned - 1) * 2 + side + 1;
    const next = page + dir;
    if (next < 0 || next > last) return;
    if (next === 0) return go(0);
    go(Math.ceil(next / 2), (next - 1) % 2);
  }

  /* ---------- 4. Accessibility, loading, controls ---------- */
  function visibleFaces() {
    const right = turned === N ? boardFace : sheets[turned].faces[0];
    if (turned === 0) return [right];
    const left = sheets[turned - 1].faces[1];
    return narrow.matches ? [side ? right : left] : [left, right];
  }

  function updateAccess() {
    const shown = visibleFaces();
    const focused = document.activeElement;
    const lost = folder.contains(focused) && !shown.some((f) => f.contains(focused));
    [boardFace, ...sheets.flatMap((s) => s.faces)]
      .forEach((face) => { face.inert = !shown.includes(face); });
    if (lost) {
      const target = shown.map((f) => f.querySelector('.paper')).find(Boolean);
      (target || stage).focus({ preventScroll: true });
    }
  }

  function loadFace(face) {
    face.querySelectorAll('img[data-src]').forEach((img) => {
      img.src = img.dataset.src;
      delete img.dataset.src;
    });
  }

  /* Load only the current spread and its neighbours. */
  function loadNearby() {
    for (let t = Math.max(0, turned - 1); t <= Math.min(N, turned + 1); t++) {
      if (t === 0) continue;
      loadFace(sheets[t - 1].faces[1]);
      loadFace(t === N ? boardFace : sheets[t].faces[0]);
    }
  }

  function updateControls() {
    const page = (turned - 1) * 2 + side + 1;
    const atStart = turned === 0;
    const atEnd = turned === N && (!narrow.matches || page >= certs.length);
    $('prev').disabled = atStart;
    $('next').disabled = atEnd;
    $('prev').textContent = turned === 1 && (!narrow.matches || side === 0)
      ? 'Close folder' : 'Previous';
    $('next').textContent = atStart ? 'Open folder' : 'Next';
    $('status').textContent = atStart ? 'Folder closed'
      : narrow.matches ? `Certificate ${page} of ${certs.length}`
      : `Spread ${turned} of ${N}`;
    const hint = $('hint');
    const hintText = atStart
      ? 'Click the cover to open the folder.'
      : 'Drag, swipe or use the arrow keys to turn pages. Select a certificate to enlarge it.';
    if (hint.textContent !== hintText) hint.textContent = hintText;
  }

  /* ---------- 5. Enlarge view and list ---------- */
  function enlarge(cert) {
    finish();
    $('viewer-img').src = cert.src;
    $('viewer-img').alt = describe(cert);
    $('viewer-caption').textContent = describe(cert);
    viewer.showModal();   // Esc closes and focus returns automatically
  }
  viewer.addEventListener('click', (e) => { if (e.target === viewer) viewer.close(); });

  /* ---------- 6. Input ---------- */
  $('prev').addEventListener('click', () => step(-1));
  $('next').addEventListener('click', () => step(1));

  document.addEventListener('keydown', (e) => {
    if (viewer.open || e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); step(1); return; }
    if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); return; }
    if (e.key === 'Enter' &&
        (document.activeElement === stage || document.activeElement === document.body)) {
      e.preventDefault();
      if (turned === 0) { go(1); return; }
      const paper = visibleFaces().map((f) => f.querySelector('.paper')).find(Boolean);
      if (paper) paper.click();
    }
  });

  let drag = null;
  let swallowClick = false;
  let swallowUntil = 0;

  stage.addEventListener('pointerdown', (e) => {
    if (!e.isPrimary || e.button !== 0) return;
    finish();
    swallowClick = false;
    drag = { x: e.clientX, y: e.clientY, dx: 0, i: null, moved: false, dir: 0, travel: 0, id: e.pointerId };
  });

  stage.addEventListener('pointermove', (e) => {
    if (!drag || !e.isPrimary || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (!drag.moved) {
      if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(dy)) return;
      drag.moved = true;
      drag.dir = dx < 0 ? 1 : -1;
      try { stage.setPointerCapture(e.pointerId); } catch (_) { /* ignore */ }
      if (reduced.matches) return;              // swipe still steps on release
      // On phones, moving between the two pages of a spread turns no sheet.
      const turnsSheet = !narrow.matches || turned === 0 ||
                         (drag.dir > 0 ? side === 1 : side === 0);
      const i = drag.dir > 0 ? turned : turned - 1;
      if (turnsSheet && i >= 0 && i < N) {
        drag.i = i;
        lift(i);
        folder.style.setProperty('--left-page', i === 0 ? 0 : 1);
      }
    }
    drag.dx = dx;
    if (drag.i === null) return;
    const travel = Math.min(1, Math.max(0, -dx * drag.dir / (folder.offsetWidth / 2)));
    drag.travel = travel;
    const p = drag.dir > 0 ? travel : 1 - travel;
    drawSheet(drag.i, p);
    if (drag.i === 0) {
      const openX = shiftFor(1, drag.dir > 0 ? 0 : side);
      drawShift(-25 + (openX + 25) * p, tiltFor(0) * (1 - p));
    }
  });

  function release(e) {
    if (!drag || !e.isPrimary || e.pointerId !== drag.id) return;
    const d = drag;
    drag = null;
    if (!d.moved) return;
    swallowClick = true;
    swallowUntil = performance.now() + 400;
    const cancelled = e.type === 'pointercancel';
    if (d.i === null) {                          // simple swipe
      if (!cancelled && Math.abs(d.dx) > 40 && -d.dx * d.dir > 0) step(d.dir);
      return;
    }
    if (!cancelled && d.travel > .5) {           // past halfway: complete
      if (narrow.matches) step(d.dir); else go(turned + d.dir);
    } else {                                     // otherwise fall back
      const p0 = sheets[d.i].p, p1 = d.dir > 0 ? 0 : 1;
      const x0 = shift, x1 = shiftFor(turned, side);
      const t0 = tilt, t1 = tiltFor(turned);
      tween(250, EASE.out, (k) => {
        drawSheet(d.i, p0 + (p1 - p0) * k);
        drawShift(x0 + (x1 - x0) * k, t0 + (t1 - t0) * k);
      }, settle, 'fallback');
    }
  }
  stage.addEventListener('pointerup', release);
  stage.addEventListener('pointercancel', release);

  /* A drag must not also count as a click. */
  stage.addEventListener('click', (e) => {
    if (swallowClick) {
      swallowClick = false;
      if (performance.now() < swallowUntil) {
        e.stopPropagation();
        e.preventDefault();
        return;
      }
    }
    if (e.target.closest('button') || turned === 0) return;
    const box = stage.getBoundingClientRect();   // click on a margin turns
    step(e.clientX > box.left + box.width / 2 ? 1 : -1);
  }, true);

  /* Hover: the closed cover lifts 6 degrees. */
  function hover(to) {
    if (turned !== 0 || drag || reduced.matches) return;
    if (active && active.kind !== 'hover') return;
    finish();
    const from = sheets[0].p;
    lift(0);
    tween(200, EASE.out, (k) => drawSheet(0, from + (to - from) * k), () => {}, 'hover');
  }
  sheets[0].faces[0].addEventListener('pointerenter', (e) => {
    if (e.pointerType === 'mouse') hover(6 / 180);
  });
  sheets[0].faces[0].addEventListener('pointerleave', (e) => {
    if (e.pointerType === 'mouse') hover(0);
  });

  const onModeChange = () => { finish(); side = 0; settle(); };
  if (narrow.addEventListener) narrow.addEventListener('change', onModeChange);
  else if (narrow.addListener) narrow.addListener(onModeChange);

  settle();
})();
