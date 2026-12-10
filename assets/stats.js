/* Estadísticas con GoatCounter: visitas + eventos (demos, enlaces, formulario).
   Panel: https://adreidev.goatcounter.com  ·  No cuenta visitas desde localhost. */
(() => {
  const CODE = 'adreidev';

  // Carga el contador (una sola vez aunque el script esté repetido)
  if (!document.querySelector('script[data-goatcounter]')) {
    const s = document.createElement('script');
    s.async = true;
    s.src = 'https://gc.zgo.at/count.js';
    s.dataset.goatcounter = `https://${CODE}.goatcounter.com/count`;
    document.head.appendChild(s);
  }

  // Cola hasta que count.js esté listo
  const queue = [];
  const flush = () => { while (queue.length && window.goatcounter?.count) window.goatcounter.count(queue.shift()); };
  const ev = (path, title) => {
    queue.push({ path, title: title || path, event: true });
    flush();
    if (queue.length) { let n = 0; const t = setInterval(() => { flush(); if (!queue.length || ++n > 40) clearInterval(t); }, 250); }
  };
  const page = (location.pathname.split('/').pop() || 'index.html').replace('.html', '');

  // Demos: apertura y pantallas vistas
  document.addEventListener('demo:screen', ({ detail: d }) => {
    if (d.first) ev(`demo-${d.app}`, `Abre demo · ${d.app} (desde ${page})`);
    ev(`demo-${d.app}-${d.screen}${d.mobile ? '-movil' : ''}`, `Demo ${d.app} · ${d.label}${d.mobile ? ' (móvil)' : ''}`);
  });

  // Formulario enviado
  document.addEventListener('contact:sent', ({ detail: d }) => ev(`contacto-${page}`, `Formulario enviado · ${d.subject}`));

  // Enlaces
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]');
    if (!a) return;
    const href = a.getAttribute('href');
    if (/github\.com/.test(href)) ev(`clic-github-${page}`, `GitHub (desde ${page})`);
    else if (/^[\w-]+\.html/.test(href) && href.replace(/#.*/, '') !== location.pathname.split('/').pop())
      ev(`clic-${href.replace(/\.html.*/, '')}-desde-${page}`, `${a.textContent.trim()} → ${href}`);
  }, true);
})();
