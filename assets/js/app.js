/* ArrivalMates — shared behaviour. Accounts and bookings are stored in Supabase. */
(function () {
  const DV = window.DV;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  DV.$ = $; DV.$$ = $$;

  DV.money = n => 'NZ$' + Number(n).toLocaleString('en-NZ');
  DV.fmtDate = (iso, opts) => iso ? new Date(iso).toLocaleDateString('en-NZ', opts || { day: 'numeric', month: 'short', year: 'numeric' }) : '—';
  DV.fmtDateTime = iso => iso ? new Date(iso).toLocaleString('en-NZ', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : '—';
  DV.pkg = id => DV.packages.find(p => p.id === id);
  DV.addon = id => DV.addons.find(a => a.id === id);
  DV.qs = k => new URLSearchParams(location.search).get(k);
  DV.rel = () => (document.body.dataset.root || './');
  DV.wa = (text) => `https://wa.me/${DV.config.whatsapp}?text=${encodeURIComponent(text || 'Hi ArrivalMates, I have a question about arriving in Auckland.')}`;

  DV.esc = v => String(v == null ? '' : v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---- Supabase: accounts and data ---- */
  DV.sb = window.supabase.createClient(DV.config.supabaseUrl, DV.config.supabaseKey, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } });
  DV.user = async () => { const { data } = await DV.sb.auth.getSession(); return data.session ? data.session.user : null; };
  DV.displayName = u => u ? ((u.user_metadata && (u.user_metadata.full_name || u.user_metadata.name)) || (u.email || '').split('@')[0]) : '';
  DV.safeNext = n => (n && /^[a-z0-9\-]+\.html([?#].*)?$/i.test(n)) ? n : null;
  DV.isStaff = async () => { const { data, error } = await DV.sb.rpc('is_staff'); return !error && data === true; };
  const must = r => { if (r.error) throw r.error; return r.data; };
  DV.db = {
    mine: async () => must(await DV.sb.from('bookings').select('*').order('created', { ascending: false })),
    all: async () => must(await DV.sb.from('bookings').select('*').order('created', { ascending: false })),
    get: async ref => { const r = await DV.sb.from('bookings').select('*').eq('ref', ref).maybeSingle(); return must(r); },
    create: async b => must(await DV.sb.from('bookings').insert(b).select('*').single()),
    update: async (ref, patch) => must(await DV.sb.from('bookings').update(patch).eq('ref', ref).select('*').single()),
    pay: async (ref, method) => must(await DV.sb.rpc('record_test_payment', { p_ref: ref, p_method: method })),
    flight: async (ref, flight) => must(await DV.sb.rpc('update_my_flight', { p_ref: ref, p_flight: flight })),
    enquire: async e => { const r = await DV.sb.from('enquiries').insert(e); if (r.error) throw r.error; },
    enquiries: async () => must(await DV.sb.from('enquiries').select('*').order('created_at', { ascending: false }))
  };
  DV.requireStaff = async () => { const u = await DV.user(); if (!u || !(await DV.isStaff())) { location.replace('login.html'); return null; } DV.$$('[data-staff-name]').forEach(el => el.textContent = DV.displayName(u)); return u; };
  DV.payLabel = p => !p ? '—' : p.status === 'test' ? 'Test payment — no money taken' : p.status === 'succeeded' ? (p.method || 'Paid') : p.status;

  DV.calcTotal = (pkgId, addons) => (DV.pkg(pkgId)?.price || 0) + (addons || []).reduce((s, a) => s + (DV.addon(a)?.price || 0), 0);
  DV.setStatus = (b, status, by, notify) => { b.status = status; b.history = b.history || []; b.history.push([new Date().toISOString(), status, by || 'system']); if (notify) { b.emails = b.emails || []; b.emails.push([new Date().toISOString(), notify]); } return b; };

  DV.toast = msg => { let t = $('.toast'); if (!t) { t = document.createElement('div'); t.className = 'toast'; document.body.appendChild(t); } t.textContent = msg; t.classList.add('show'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 2600); };

  /* ---- header behaviour ---- */
  document.addEventListener('DOMContentLoaded', () => {
    const tog = $('.nav-toggle'); const nav = $('.nav');
    if (tog && nav) tog.addEventListener('click', () => { const open = nav.classList.toggle('open'); tog.setAttribute('aria-expanded', open); });
    // current page highlight
    const here = location.pathname.split('/').pop() || 'index.html';
    $$('.nav-links a').forEach(a => { if ((a.getAttribute('href') || '').split('/').pop() === here) a.setAttribute('aria-current', 'page'); });
    // WhatsApp links
    $$('[data-wa]').forEach(a => { a.href = DV.wa(a.dataset.wa || undefined); a.target = '_blank'; a.rel = 'noopener'; });
    // origin chips
    const saved = localStorage.getItem('dv_origin');
    $$('.chip[data-origin]').forEach(c => {
      if (saved && c.dataset.origin === saved) c.setAttribute('aria-pressed', 'true');
      c.addEventListener('click', () => { $$('.chip[data-origin]').forEach(x => x.setAttribute('aria-pressed', 'false')); c.setAttribute('aria-pressed', 'true'); localStorage.setItem('dv_origin', c.dataset.origin); DV.personalise(c.dataset.origin); });
    });
    if (saved) DV.personalise(saved);
    // package grids
    $$('[data-packages]').forEach(el => DV.renderPackages(el, el.dataset.packages));
    // FAQ
    $$('[data-faqs]').forEach(el => { el.innerHTML = DV.faqs.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join(''); });
    // account link in header
    DV.user().then(me => {
      if (!me) return;
      $$('[data-account-link]').forEach(a => { (a.querySelector('[data-account-text]') || a).textContent = 'My journey'; a.href = DV.rel() + 'journey.html'; });
      $$('[data-account-link-keep]').forEach(a => { a.textContent = 'Open my journey'; a.href = DV.rel() + 'journey.html'; });
    });
    // year
    $$('[data-year]').forEach(el => el.textContent = new Date().getFullYear());
  });

  DV.personalise = origin => {
    const o = DV.origins.find(x => x.id === origin); if (!o) return;
    const msg = (DV.originNotes || {})[origin] || (DV.originNotes || {}).OTH || '';
    $$('[data-personal]').forEach(el => { el.textContent = msg; el.hidden = !msg; });
  };

  const ICON_CHECK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>';
  const ICON_X = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>';
  DV.renderPackages = (el, mode) => {
    const root = DV.rel();
    el.innerHTML = DV.packages.map(p => `
      <article class="pkg ${p.featured ? 'featured' : ''}">
        ${p.featured ? '<span class="pkg-tag">Most chosen</span>' : ''}
        <h3>${p.name}</h3>
        <p class="for">${p.for}</p>
        <div class="price">${DV.money(p.price)}</div>
        <div class="per">${p.days} · per person, incl. GST</div>
        <ul>${p.includes.slice(0, mode === 'compact' ? 4 : 99).map(i => `<li>${ICON_CHECK}<span>${i}</span></li>`).join('')}${mode === 'compact' ? '' : p.excludes.map(i => `<li class="no">${ICON_X}<span>${i}</span></li>`).join('')}</ul>
        <a class="btn ${p.featured ? 'btn-primary' : 'btn-outline'} btn-block" href="${root}book.html?package=${p.id}" aria-label="Book ${p.name}">Book now</a>
      </article>`).join('');
  };
})();
