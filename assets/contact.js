/* Formulario de contacto → Web3Forms (reenvía el mensaje por email) */
(() => {
  const KEY = '0870beb9-2f25-4869-a48a-12dd95870c8b';
  const ENDPOINT = 'https://api.web3forms.com/submit';

  document.querySelectorAll('form.contact').forEach(form => {
    const status = form.querySelector('.status');
    const btn = form.querySelector('[type=submit]');
    const say = (msg, err) => { status.textContent = msg; status.classList.toggle('err', !!err); };

    form.addEventListener('submit', async e => {
      e.preventDefault();
      const f = form.elements;
      if (f.botcheck.checked) return;                       // bot

      const missing = ['name', 'contacto', 'message'].find(n => !f[n].value.trim());
      if (missing) { f[missing].focus(); return say('Completa los campos obligatorios.', true); }
      if (!f.consent.checked) { f.consent.focus(); return say('Acepta el uso de los datos para poder responderte.', true); }

      const contacto = f.contacto.value.trim();
      const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contacto);
      const isPhone = /^[+\d][\d\s().-]{7,}$/.test(contacto);
      if (!isEmail && !isPhone) { f.contacto.focus(); return say('Indica un email o un teléfono válido.', true); }

      const data = {
        access_key: KEY,
        subject: form.dataset.subject + (f.empresa.value.trim() ? ' · ' + f.empresa.value.trim() : ''),
        from_name: 'andreidev · ' + f.name.value.trim(),
        nombre: f.name.value.trim(),
        empresa: f.empresa.value.trim() || '—',
        contacto,
        mensaje: f.message.value.trim(),
        pagina: location.href,
      };
      if (isEmail) data.replyto = contacto;                  // "Responder" va directo al cliente

      btn.disabled = true; say('Enviando…');
      try {
        const r = await fetch(ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(data),
        });
        const res = await r.json().catch(() => ({}));
        if (!r.ok || !res.success) throw new Error(res.message || r.status);
        form.reset(); say('');
        form.classList.add('sent');
        if (window.goatcounter?.count) goatcounter.count({ path: 'contacto-enviado', title: form.dataset.subject, event: true });
      } catch {
        say('No se ha podido enviar. Inténtalo de nuevo en unos minutos.', true);
      } finally {
        btn.disabled = false;
      }
    });
  });
})();
