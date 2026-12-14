/* Demo navegable: capturas con zonas clicables.
   Uso: <button data-demo="projekt" data-screen="ordenes" data-role="tecnico"> o openDemo('projekt', { screen, role }) */
(() => {
  const ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
  document.body.insertAdjacentHTML('beforeend', `
  <dialog class="demo" id="demo" aria-labelledby="d-title">
    <div class="d-bar"><img id="d-logo" alt=""><b id="d-title"></b><small>Demo · datos ficticios</small>
      <div class="d-view" id="d-view" role="group" aria-label="Vista"></div>
      <button class="d-close" type="button" aria-label="Cerrar demo">${ARROW}<path d="M18 6 6 18M6 6l12 12"/></svg></button></div>
    <div class="d-main"><div class="d-stage" id="d-stage"><img id="d-img" alt=""></div><p class="d-hint" id="d-hint" hidden>Gira el móvil para verla más grande</p></div>
    <nav class="d-tabs" id="d-tabs" aria-label="Pantallas"></nav>
  </dialog>`);

  const $ = id => document.getElementById(id);
  const dlg = $('demo'), stage = $('d-stage'), dImg = $('d-img'), dTabs = $('d-tabs'), dView = $('d-view');
  const mq = matchMedia('(max-width:860px)');
  let fresh = false, cur = null, idx = 0, part = 0, view = null, role = null;   /* view: null = según el dispositivo */

  const isMobile = () => !!cur.demo.both && (view ? view === 'movil' : mq.matches);
  const mobileFor = s => s.only === 'm' || (s.only !== 'web' && isMobile());
  const layout = s => mobileFor(s) ? { ...cur.demo.m, dir:`img/demo/${cur.id}/m/` } : { ...cur.demo, dir:`img/demo/${cur.id}/` };
  const roleOf = s => s.role || cur.demo.roles?.[0].id;
  const partsOf = s => s && ((mobileFor(s) && s.mparts) || s.parts);   /* mparts: tramos propios de la versión móvil */
  const screens = () => cur.demo.screens.filter(s => (!cur.demo.roles || roleOf(s) === role) && !(s.only === 'web' && isMobile()));
  const keep = () => { const id = screens()[idx]?.id; return () => Math.max(0, screens().findIndex(s => s.id === id)); };

  function controls(){
    const d = cur.demo;
    const opts = d.roles ? d.roles.map(r => [r.id, r.label]) : d.both ? [['web', 'Web'], ['movil', 'Móvil']] : [];
    dView.hidden = !opts.length;
    dView.innerHTML = opts.map(([v, l]) => `<button type="button" data-v="${v}">${l}</button>`).join('');
  }
  function pressed(){
    dView.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed',
      cur.demo.roles ? b.dataset.v === role : (b.dataset.v === 'movil') === isMobile()));
  }

  function openDemo(id, o = {}){
    cur = APPS.find(a => a.id === id);
    if (!cur?.demo) return;
    role = o.role || cur.demo.roles?.[0].id || null;
    $('d-logo').src = cur.logo;
    $('d-title').textContent = cur.name;
    controls();
    document.documentElement.style.overflow = 'hidden';
    if (!dlg.open) { fresh = true; dlg.showModal(); }
    show(Math.max(0, screens().findIndex(s => s.id === o.screen)), true);
  }

  function show(k, first, p = 0){
    const d = cur.demo, S = screens(), prev = idx, s = S[idx = (k + S.length) % S.length], L = layout(s);
    if (first) {
      dTabs.innerHTML = S.map((t, j) => `<button type="button" data-k="${j}">${t.label}</button>`).join('');
      S.flatMap(t => (partsOf(t) || [t.id]).map(id => src(layout(t), id))).forEach(u => { new Image().src = u; });
    }
    const scroll = !first && prev === idx && p !== part ? (p > part ? 'down' : 'up') : null;
    const P = partsOf(s);
    part = P ? Math.max(0, Math.min(p, P.length - 1)) : 0;
    const img = P ? P[part] : s.id, mob = mobileFor(s);
    if (first || prev !== idx) document.dispatchEvent(new CustomEvent('demo:screen', { detail: { app: cur.id, screen: s.id, label: s.label, mobile: mob, first: fresh } })); fresh = false;


    pressed();
    stage.classList.toggle('phone', mob && !mq.matches);
    stage.style.setProperty('--ar', `${L.w}/${L.h}`); stage.style.setProperty('--arn', L.w / L.h);
    $('d-hint').hidden = !(mq.matches && !mob && innerHeight > innerWidth);

    dImg.className = 'swap' + (scroll ? ' ' + scroll : '');
    const done = () => { dImg.className = ''; };
    setTimeout(() => { dImg.src = src(L, img); dImg.alt = `${cur.name}: ${s.label}`; dImg.decode ? dImg.decode().then(done, done) : done(); }, first ? 0 : 120);

    stage.querySelectorAll('.hot, .d-more').forEach(h => h.remove());
    L.hot.filter(h => (!h.on || h.on.includes(img)) && !h.not?.includes(img)).forEach(h => {
      const [x, y, w, hh] = h.r, b = document.createElement('button'), t = d.screens.find(t => t.id === h.to);
      Object.assign(b, { type:'button', className:'hot' + (first ? ' pulse' : ''), title:t.label });
      b.setAttribute('aria-label', `Ir a ${t.label}`);
      b.style.cssText = `left:${x / L.w * 100}%;top:${y / L.h * 100}%;width:${w / L.w * 100}%;height:${hh / L.h * 100}%`;
      b.onclick = () => {
        if (d.roles && roleOf(t) !== role) { role = roleOf(t); show(screens().findIndex(x => x.id === t.id), true); }
        else show(S.findIndex(x => x.id === t.id));
      };
      stage.appendChild(b);
    });
    if (P) {
      const last = part === P.length - 1, m = document.createElement('button');
      m.type = 'button'; m.className = 'd-more';
      m.innerHTML = `${ARROW}<path d="${last ? 'm18 15-6-6-6 6' : 'm6 9 6 6 6-6'}"/></svg>${last ? 'Volver arriba' : 'Desplazar'} <span>${part + 1}/${P.length}</span>`;
      m.onclick = () => show(idx, false, last ? 0 : part + 1);
      stage.appendChild(m);
    }
    dTabs.querySelectorAll('button').forEach((b, j) => b.setAttribute('aria-current', j === idx));
    dTabs.children[idx].scrollIntoView({ block:'nearest', inline:'center', behavior: first ? 'auto' : 'smooth' });
  }
  const src = (L, id) => `${L.dir}${id}.webp`;

  dView.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (cur.demo.roles) { if (b.dataset.v !== role) { role = b.dataset.v; show(0, true); } }
    else { const at = keep(); view = b.dataset.v; show(at(), true); }
  });
  mq.addEventListener('change', () => { if (dlg.open && !view) { const at = keep(); show(at(), true); } });

  /* Rueda: recorre las pantallas largas por tramos */
  let wheelLock = 0;
  stage.addEventListener('wheel', e => {
    const s = cur && screens()[idx], P = partsOf(s); if (!P) return;
    e.preventDefault();
    if (Date.now() < wheelLock || Math.abs(e.deltaY) < 20) return;
    const p = part + (e.deltaY > 0 ? 1 : -1);
    if (p < 0 || p >= P.length) return;
    wheelLock = Date.now() + 600; show(idx, false, p);
  }, { passive:false });

  /* Deslizar: horizontal cambia de pantalla, vertical recorre tramos */
  let t0 = null;
  stage.addEventListener('touchstart', e => { t0 = e.touches[0]; }, { passive:true });
  stage.addEventListener('touchend', e => {
    if (!t0) return; const t = e.changedTouches[0], dx = t.clientX - t0.clientX, dy = t.clientY - t0.clientY; t0 = null;
    const sp = partsOf(screens()[idx]);
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) show(idx + (dx < 0 ? 1 : -1));
    else if (sp && Math.abs(dy) > 50) { const p = part + (dy < 0 ? 1 : -1); if (p >= 0 && p < sp.length) show(idx, false, p); }
  });

  document.addEventListener('click', e => {
    const t = e.target.closest('[data-demo]'); if (!t || dlg.contains(t)) return;
    e.preventDefault(); openDemo(t.dataset.demo, { screen:t.dataset.screen, role:t.dataset.role });
  });
  dTabs.addEventListener('click', e => { const b = e.target.closest('button'); if (b) show(+b.dataset.k); });
  dlg.querySelector('.d-close').onclick = () => dlg.close();
  dlg.addEventListener('click', e => { if (e.target === dlg || e.target.classList.contains('d-main')) dlg.close(); });
  dlg.addEventListener('close', () => { document.documentElement.style.overflow = ''; });
  document.addEventListener('keydown', e => {
    if (!dlg.open) return;
    if (e.key === 'ArrowRight') show(idx + 1);
    if (e.key === 'ArrowLeft') show(idx - 1);
    const sp = partsOf(screens()[idx]);
    if (sp && e.key === 'ArrowDown' && part < sp.length - 1) { e.preventDefault(); show(idx, false, part + 1); }
    if (sp && e.key === 'ArrowUp' && part > 0) { e.preventDefault(); show(idx, false, part - 1); }
  });

  window.openDemo = openDemo;
})();

/* Aparición al hacer scroll y año del pie */
(() => {
  const io = 'IntersectionObserver' in window && new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { rootMargin:'0px 0px -8% 0px' });
  document.querySelectorAll('.reveal').forEach(el => io ? io.observe(el) : el.classList.add('in'));
  document.querySelectorAll('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });
})();
