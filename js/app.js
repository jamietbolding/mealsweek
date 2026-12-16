// Members area: weekly plan, recipe library, grocery list, settings.
(() => {
  const S = MW.state, esc = MW.esc, PL = MW.planner, t = MW.t;
  const qs = new URLSearchParams(location.search);
  MW.variant();

  // Returning from Stripe Checkout. NOTE: this trusts the URL; before launch,
  // confirm the payment server-side (Stripe webhook) and gate on a real account.
  if (!S.member && qs.get('checkout') === 'success' && S.pendingEmail) MW.activate(S.pendingEmail);
  if (!S.member) { location.replace('start.html'); return; }

  MW.applyI18n();
  document.title = t('tab.plan') + ' — MealsWeek.com';
  const A = S.answers || (S.answers = {});
  if (!S.plan) { S.plan = PL.generate(A); MW.save(); }
  S.favs = S.favs || []; S.checked = S.checked || {};
  const people = () => A.people || 2;
  const main = document.getElementById('main'), overlay = document.getElementById('overlay');
  const TAGS = ['speedy', 'lowcal', 'family', 'comfort', 'fakeaway', 'gut', 'protein'];
  const pill = r => { const g = r.tg.find(x => (A.mood || []).includes(x)) || r.tg[0]; return `<span class="pill ${g}">${t('tag.' + g)}</span>`; };
  const rn = r => esc(MW.rn(r));
  let tab = 'plan', filter = 'all', query = '', welcome = qs.has('welcome') || qs.has('checkout');

  function toast(msg) { const el = document.createElement('div'); el.className = 'toast'; el.textContent = msg; document.body.appendChild(el); setTimeout(() => el.remove(), 1800); }

  function qty(q, u, forShop) {
    if (u === 'g' || u === 'ml') { q = Math.max(5, Math.round(q / 5) * 5); return q >= 1000 ? (q / 1000).toLocaleString(MW.locale(), { maximumFractionDigits: 1 }) + (u === 'g' ? ' kg' : ' l') : q + ' ' + u; }
    q = forShop ? Math.ceil(q - 1e-9) : Math.max(.5, Math.round(q * 2) / 2);
    const n = String(q).replace(/\.5$/, '½').replace(/^0½/, '½');
    if (!u) return n;
    return n + ' ' + (u === 'clove' || u === 'stick' ? t('u.' + u + (q > 1 ? 's' : '')) : t('u.' + u));
  }

  // Aisles are worked out from the English ingredient name, then shown in the visitor's language.
  const AISLES = [['cupboard', /chickpea|chopped tomatoes|tinned|dried|sun-dried|paste|purée|powder|peanut|coconut|pineapple chunks|black pepper|ground |stock|noodles|pouch/],
    ['frozen', /frozen/], ['meat', /chicken|beef|pork|bacon|sausage|chorizo|salmon|cod|fish|prawn|tuna|mackerel|steak/],
    ['dairy', /milk|cream|butter$|cheddar|parmesan|mozzarella|feta|halloumi|paneer|ricotta|yogurt|egg$/],
    ['veg', /onion|garlic|pepper$|tomato(es)?$|spinach|broccoli|carrot|potato|courgette|lemon|lime|avocado|cucumber|lettuce|cabbage|mushroom|celery|ginger|pak choi|beansprout|green beans|cauliflower|squash|apple|orange|parsley|coriander|basil|mint|sweetcorn|peas/]];
  const aisle = n => (AISLES.find(([, re]) => re.test(n)) || ['cupboard'])[0];

  function groceries() {
    const m = {};
    S.plan.days.forEach(d => { const r = PL.byId(S.plan.meals[d]); if (!r) return;
      r.ing.forEach(i => { const k = i.name + '|' + i.u; (m[k] = m[k] || { k, name: i.name, label: MW.ing(i.name), u: i.u, q: 0 }).q += i.q * people(); }); });
    return Object.values(m).sort((a, b) => a.label.localeCompare(b.label, MW.locale()));
  }
  const planCost = () => S.plan.days.reduce((s, d) => { const r = PL.byId(S.plan.meals[d]); return s + (r ? r.c * people() : 0); }, 0);

  // ── views ──
  function planView() {
    const h = new Date().getHours(), g = groceries(), bought = g.filter(i => S.checked[i.k]).length;
    const cost = planCost() * MW.fx(), budget = A.budget || 0, pct = budget ? Math.min(100, cost / budget * 100) : 0;
    return `${welcome ? `<div class="banner">${t('a.welcome')}</div>` : ''}
      <div class="greet"><small>${t('greet.' + (h < 12 ? 'morning' : h < 18 ? 'afternoon' : 'evening'))}</small><h1>${esc(A.name || t('chef'))}!</h1></div>
      <div class="stat-row">
        <div class="stat-card"><small>${t('a.cost')}</small><b>${MW.fmt(cost)} ${budget ? `<span>/ ${budget}</span>` : ''}</b>${budget ? `<div class="meter"><i class="${cost > budget ? 'over' : ''}" style="width:${pct}%"></i></div>` : ''}</div>
        <button class="stat-card blue" data-go="grocery"><small>${t('a.tap')}</small><b>${t('a.grocery')}</b>${t('a.bought', { a: bought, b: g.length })}</button>
      </div>
      ${S.plan.days.map(d => { const r = PL.byId(S.plan.meals[d]);
        return `<div class="dlabel">${t('day.' + d)}</div>` + (r
          ? `<div class="meal" data-open="${r.id}"><div class="thumb">${r.e}</div><div class="info"><b>${rn(r)}</b><div class="meta">${pill(r)}<span>⏱ ${r.t}m</span><span>👤 ${people()}</span></div></div><button class="icon-btn" data-swap="${d}" title="${esc(t('a.swap'))}" aria-label="${esc(t('a.swap'))}">↻</button></div>`
          : `<div class="meal" data-go="recipes"><div class="thumb">➕</div><div class="info"><b>${t('a.none.h')}</b><div class="meta">${t('a.none.p')}</div></div></div>`);
      }).join('')}
      <div style="text-align:center;margin-top:1.6rem"><button class="btn ghost small" id="regen">${t('a.regen')}</button></div>`;
  }

  function recipesView() {
    const chips = [['all', t('a.f.all')], ['mine', t('a.f.mine')], ['fav', t('a.f.fav')], ...TAGS.map(g => [g, t('tag.' + g)]), ['veg', t('diet.vegetarian')], ['vegan', t('diet.vegan')]];
    return `<h1 class="h2">${t('a.lib.title')}</h1><p class="muted" style="margin-bottom:1rem">${t('a.lib.sub')}</p>
      <div class="toolbar"><input class="search" id="q" placeholder="${esc(t('a.lib.search'))}" value="${esc(query)}"></div>
      <div class="filters">${chips.map(([k, l]) => `<button class="chip ${filter === k ? 'on' : ''}" data-f="${k}">${l}</button>`).join('')}</div>
      <div class="rgrid" id="grid"></div>`;
  }
  function paintGrid() {
    const q = query.toLowerCase();
    const list = PL.ALL.filter(r => {
      if (q && !PL.hay(r).includes(q)) return false;
      if (filter === 'all') return true;
      if (filter === 'mine') return PL.fits(r, A);
      if (filter === 'fav') return S.favs.includes(r.id);
      if (filter === 'veg') return !!r.d;
      if (filter === 'vegan') return r.d === 'vegan';
      return r.tg.includes(filter);
    });
    document.getElementById('grid').innerHTML = list.length ? list.map(r =>
      `<button class="rcard" data-open="${r.id}"><div class="top">${r.e}${S.favs.includes(r.id) ? '<span class="fav">♥</span>' : ''}</div>
       <div class="bd"><b>${rn(r)}</b><div class="meta"><span>⏱ ${r.t}m</span><span>${r.k} kcal</span></div><div style="margin-top:.4rem">${pill(r)}</div></div></button>`).join('')
      : `<p class="muted">${t('a.lib.empty')}</p>`;
  }

  function groceryView() {
    const g = groceries(), bought = g.filter(i => S.checked[i.k]).length;
    if (!g.length) return `<h1 class="h2">${t('a.g.title')}</h1><p class="muted">${t('a.g.empty')}</p>`;
    const groups = {}; g.forEach(i => (groups[aisle(i.name)] = groups[aisle(i.name)] || []).push(i));
    return `<h1 class="h2">${t('a.g.title')}</h1><p class="muted" style="margin-bottom:1rem">${t('a.g.sub', { a: bought, b: g.length, people: people(), days: S.plan.days.length })}${A.shop && A.shop !== t('o.shop.other') ? ' · ' + esc(A.shop) : ''}</p>
      ${['veg', 'meat', 'dairy', 'frozen', 'cupboard'].filter(a => groups[a]).map(a => `<div class="glist"><h3>${t('aisle.' + a)}</h3>${groups[a].map(i =>
        `<label class="gitem ${S.checked[i.k] ? 'done' : ''}"><input type="checkbox" data-k="${esc(i.k)}" ${S.checked[i.k] ? 'checked' : ''}><span>${esc(i.label)}</span><em>${qty(i.q, i.u, true)}</em></label>`).join('')}</div>`).join('')}
      <p class="muted" style="font-size:.82rem">${t('a.g.note')}</p>`;
  }

  function settingsView() {
    const m = S.member;
    const list = (a, label) => { const v = (a || []).filter(x => x !== 'none').map(label); return v.length ? esc(v.join(', ')) : t('none'); };
    const dislike = d => { const k = 'dl.' + d.toLowerCase(), v = t(k); return v === k ? d : v; };
    const onTrial = m.trialEnds && Date.now() < m.trialEnds;
    return `<h1 class="h2">${t('a.s.title')}</h1>
      <div class="set"><h3>${t('a.s.member')}</h3><dl>
        <dt>${t('a.s.account')}</dt><dd>${esc(m.email)}</dd>
        <dt>${t('a.s.plan')}</dt><dd>${t('a.s.planv')}</dd>
        <dt>${t('a.s.status')}</dt><dd>${onTrial ? t('a.s.trial', { date: MW.date(m.trialEnds) }) : t('a.s.active', { date: MW.date(m.renews) })}</dd></dl>
        <div class="row"><button class="btn ghost small" id="cancel">${t('a.s.cancel')}</button></div></div>
      <div class="set"><h3>${t('a.s.prefs')}</h3><dl>
        <dt>${t('a.s.for')}</dt><dd>${people()}</dd>
        <dt>${t('a.s.days')}</dt><dd>${S.plan.days.map(d => new Date(2024, 0, 1 + PL.ALL_DAYS.indexOf(d)).toLocaleDateString(MW.locale(), { weekday: 'short' })).join(', ')}</dd>
        <dt>${t('a.s.budget')}</dt><dd>${A.budget ? MW.fmt(A.budget, 0) : '–'}</dd>
        <dt>${t('a.s.shop')}</dt><dd>${esc(A.shop || '–')}</dd>
        <dt>${t('a.s.diet')}</dt><dd>${A.diet && A.diet !== 'none' ? t('diet.' + A.diet) : t('none')}</dd>
        <dt>${t('a.s.allergies')}</dt><dd>${list(A.allergies, x => t('al.' + x))}</dd>
        <dt>${t('a.s.dislikes')}</dt><dd>${list(A.dislikes, dislike)}</dd>
        <dt>${t('a.s.appliances')}</dt><dd>${list(A.appliances, x => t('ap.' + x))}</dd></dl>
        <div class="row"><a class="btn small" href="start.html?retake=1">${t('a.s.update')}</a></div></div>
      <div class="set"><h3>${t('a.s.region')}</h3>${MW.switcher()}</div>
      <div class="set"><h3>${t('a.s.demo')}</h3><p class="muted" style="font-size:.88rem">${t('a.s.demop')}</p>
        <div class="row"><button class="btn ghost small" id="reset">${t('a.s.reset')}</button></div></div>`;
  }

  function openRecipe(id) {
    const r = PL.byId(id); if (!r) return;
    const fav = S.favs.includes(id), ok = PL.safe(r, A);
    MW.track('recipe_viewed', { recipe: id });
    overlay.innerHTML = `<div class="modal-bg"><div class="modal" role="dialog" aria-label="${rn(r)}">
      <div class="hero-e">${r.e}<button class="icon-btn close" aria-label="${esc(t('r.close'))}">✕</button></div>
      <div class="in"><h2>${rn(r)}</h2>
        <div class="meta">${pill(r)}<span>⏱ ${t(r.ap.includes('slow') ? 'r.slow' : 'r.min', { t: r.t })}</span><span>${r.k} kcal</span><span>${t('r.perserving', { cost: MW.money(r.c) })}</span></div>
        ${ok ? '' : `<p class="demo-note">${t('r.warn')}</p>`}
        <h3>${t('r.ing', { people: people() })}</h3><ul>${r.ing.map(i => `<li>${esc(MW.ing(i.name))} <span class="muted">· ${qty(i.q * people(), i.u)}</span></li>`).join('')}</ul>
        <h3>${t('r.method')}</h3><ol>${MW.rst(r).map(s => `<li>${esc(s)}</li>`).join('')}</ol>
        <p class="muted" style="font-size:.82rem;margin-top:1rem">${t('r.contains', { list: r.al.length ? r.al.map(x => t('alc.' + x)).join(', ') : t('r.noalg') })}</p>
        <div class="actions"><button class="btn ghost small" id="fav">${t(fav ? 'r.saved' : 'r.save')}</button>
          <select id="day" aria-label="${esc(t('a.s.days'))}">${S.plan.days.map(d => `<option value="${d}">${t('day.' + d)}</option>`).join('')}</select>
          <button class="btn small" id="add">${t('r.add')}</button></div>
      </div></div></div>`;
    const close = () => { overlay.innerHTML = ''; };
    overlay.querySelector('.close').onclick = close;
    overlay.querySelector('.modal-bg').onclick = e => { if (e.target.classList.contains('modal-bg')) close(); };
    overlay.querySelector('#fav').onclick = () => { S.favs = fav ? S.favs.filter(x => x !== id) : [...S.favs, id]; MW.save(); openRecipe(id); if (tab === 'recipes') paintGrid(); };
    overlay.querySelector('#add').onclick = () => { const d = overlay.querySelector('#day').value; S.plan.meals[d] = id; MW.save(); close(); toast(t('a.toast.added', { day: t('day.' + d) })); render(); };
  }

  function render() {
    document.querySelectorAll('.tab').forEach(b => b.classList.toggle('on', b.dataset.tab === tab));
    main.innerHTML = { plan: planView, recipes: recipesView, grocery: groceryView, settings: settingsView }[tab]();
    if (tab === 'recipes') { paintGrid(); const q = document.getElementById('q'); q.oninput = () => { query = q.value; paintGrid(); }; }
  }
  function go(name) { tab = name; welcome = false; MW.track('app_tab_viewed', { tab: name }); render(); window.scrollTo(0, 0); }

  document.querySelectorAll('.tab').forEach(b => b.onclick = () => go(b.dataset.tab));
  main.addEventListener('click', e => {
    const el = e.target.closest('[data-swap],[data-open],[data-go],[data-f],#regen,#reset,#cancel'); if (!el) return;
    if (el.dataset.swap) { if (PL.swap(A, S.plan, el.dataset.swap)) { MW.save(); MW.track('meal_swapped'); render(); } else toast(t('a.toast.noswap')); }
    else if (el.dataset.open) openRecipe(el.dataset.open);
    else if (el.dataset.go) go(el.dataset.go);
    else if (el.dataset.f) { filter = el.dataset.f; render(); }
    else if (el.id === 'regen') { S.plan = PL.generate(A); MW.save(); MW.track('plan_regenerated'); render(); toast(t('a.toast.regen')); }
    else if (el.id === 'reset') { if (confirm(t('a.s.resetq'))) { MW.reset(); location.href = 'index.html'; } }
    else if (el.id === 'cancel') { if (confirm(t('a.s.cancelq'))) { MW.track('membership_cancelled'); delete S.member; MW.save(); location.href = 'index.html'; } }
  });
  main.addEventListener('change', e => { const k = e.target.dataset && e.target.dataset.k; if (!k) return; S.checked[k] = e.target.checked; MW.save(); e.target.closest('.gitem').classList.toggle('done', e.target.checked); });

  MW.track('app_opened');
  render();
})();
