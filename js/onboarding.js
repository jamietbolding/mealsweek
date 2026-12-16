// Onboarding quiz → plan building → paywall (A/B) → checkout.
(() => {
  const S = MW.state, A = S.answers || (S.answers = {});
  const V = MW.variant();               // 'trial' | 'paynow'
  const C = MW.config, esc = MW.esc, t = MW.t;
  const root = document.getElementById('flow');
  const retake = new URLSearchParams(location.search).has('retake');
  if (S.member && !retake) { location.replace('app.html'); return; }
  document.title = t('nav.cta') + ' — MealsWeek.com';
  const LOGO = '<span class="logo">meals<b>week</b><i>.com</i></span>';
  let idx = 0;

  const COUNTRIES = [['us', '🇺🇸', 'USD'], ['eu', '🇪🇺', 'EUR'], ['uk', '🇬🇧', 'GBP'], ['au', '🇦🇺', 'AUD'], ['ca', '🇨🇦', 'CAD'], ['nz', '🇳🇿', 'NZD'], ['br', '🇧🇷', 'BRL'], ['row', '🌍', '–']]
    .map(([v, e, c]) => [v, t('o.country.' + v), e, c]);
  const SHOPS = {
    us: ['Walmart', 'Kroger', 'Aldi', 'Lidl', 'Target', "Trader Joe's", 'Costco', 'Whole Foods', 'Wegmans'],
    uk: ['Tesco', "Sainsbury's", 'Asda', 'Aldi', 'Lidl', 'Morrisons', 'Waitrose', 'M&S', 'Co-op'],
    eu: ['Lidl', 'Aldi', 'Carrefour', 'Albert Heijn', 'Rewe', 'Edeka', 'Mercadona', 'ICA', 'Jumbo'],
    au: ['Woolworths', 'Coles', 'Aldi', 'IGA', 'Costco', 'Harris Farm'],
    ca: ['Loblaws', 'Walmart', 'Sobeys', 'Metro', 'Costco', 'No Frills'],
    nz: ['Woolworths', 'New World', "Pak'nSave", 'Four Square'],
    br: ['Carrefour', 'Pão de Açúcar', 'Assaí', 'Extra'],
    row: [1, 2, 3, 4].map(i => t('o.shop.row' + i))
  };
  const APPLIANCES = [['hob', '🍳'], ['oven', '♨️'], ['microwave', '📟'], ['airfryer', '🍟'], ['slow', '🍲']];
  const COMMON_DISLIKES = ['Vegetarian meals', 'Vegan meals', 'Mushrooms', 'Chicken', 'Fish', 'Beef', 'Pork', 'Prawns', 'Tomatoes', 'Cheese', 'Eggs', 'Rice', 'Pasta', 'Onions', 'Garlic', 'Chilli', 'Cream', 'Tofu', 'Olives', 'Coriander', 'Nuts'];

  // Illustrated kitchen: each appliance is a tappable group, data-v is the appliance id.
  const INK = 'stroke="#17130f" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"';
  const tick = (x, y) => `<g class="tick"><circle cx="${x}" cy="${y}" r="11" fill="#ff4f7b" ${INK}/><path d="M${x - 5} ${y}l4 4 6-8" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  const appl = (v, inner) => `<g class="appl" data-v="${v}" tabindex="0" role="button" aria-label="${esc(t('ap.' + v))}">${inner}</g>`;
  const KITCHEN = `<svg class="kitchen" viewBox="0 0 360 300" xmlns="http://www.w3.org/2000/svg">
    <rect x="1.5" y="1.5" width="357" height="297" rx="18" fill="#ffe1e8" ${INK}/>
    <rect x="3" y="92" width="354" height="76" fill="#fff"/>
    <path d="M3 92h354M3 117h354M3 142h354M40 92v76M80 92v76M120 92v76M160 92v76M200 92v76M240 92v76M280 92v76M320 92v76" stroke="#17130f" stroke-width="1" opacity=".18"/>
    <rect x="16" y="14" width="96" height="62" rx="6" fill="#ffd43b" ${INK}/><path d="M64 14v62M56 44v8M72 44v8" ${INK}/>
    <rect x="248" y="14" width="96" height="62" rx="6" fill="#ffd43b" ${INK}/><path d="M296 14v62M288 44v8M304 44v8" ${INK}/>
    <rect x="132" y="12" width="96" height="68" rx="6" fill="#cdeeff" ${INK}/><path d="M180 12v68M132 46h96" ${INK}/>
    <path d="M150 80c-6-14 2-22 8-24M158 80c0-12 4-18 10-20" fill="none" stroke="#2f8f1f" stroke-width="3" stroke-linecap="round"/>
    <rect x="144" y="78" width="26" height="14" rx="3" fill="#ff4f7b" ${INK}/>
    <rect x="3" y="280" width="354" height="17" fill="#f3cfa0"/><path d="M3 280h354" ${INK}/>
    <rect x="8" y="176" width="344" height="104" rx="5" fill="#cdbfff" ${INK}/>
    <path d="M58 176v104M108 176v104M216 176v104M284 176v104M44 222v10M72 222v10M270 222v10M298 222v10" ${INK}/>
    <rect x="4" y="164" width="352" height="13" rx="4" fill="#fff" ${INK}/>
    ${appl('oven', `<rect class="body" x="112" y="180" width="100" height="98" rx="7" ${INK}/><rect x="124" y="208" width="76" height="54" rx="6" fill="#17130f" opacity=".85"/>
      <path d="M130 198h64" ${INK}/><circle cx="128" cy="189" r="2.5" fill="#17130f"/><circle cx="140" cy="189" r="2.5" fill="#17130f"/><circle cx="184" cy="189" r="2.5" fill="#17130f"/><circle cx="196" cy="189" r="2.5" fill="#17130f"/>
      <path d="M136 248h52M142 238h40" stroke="#ffd43b" stroke-width="2.5" stroke-linecap="round"/>${tick(206, 186)}`)}
    ${appl('hob', `<rect class="body" x="112" y="156" width="100" height="10" rx="3" ${INK}/><ellipse class="body" cx="138" cy="156" rx="17" ry="4.5" ${INK}/><ellipse class="body" cx="186" cy="156" rx="17" ry="4.5" ${INK}/>
      <rect x="170" y="136" width="32" height="18" rx="4" fill="#ff4f7b" ${INK}/><path d="M202 142h16" ${INK}/><path d="M178 130c-3-5 3-6 0-11M190 130c-3-5 3-6 0-11" fill="none" stroke="#17130f" stroke-width="2" stroke-linecap="round" opacity=".5"/>${tick(118, 142)}`)}
    ${appl('microwave', `<rect class="body" x="14" y="114" width="84" height="50" rx="7" ${INK}/><rect x="21" y="121" width="52" height="36" rx="4" fill="#17130f" opacity=".85"/>
      <circle cx="85" cy="127" r="3" fill="#17130f"/><circle cx="85" cy="139" r="3" fill="#17130f"/><path d="M80 152h10" ${INK}/>${tick(94, 116)}`)}
    ${appl('slow', `<rect class="body" x="228" y="130" width="56" height="34" rx="12" ${INK}/><path class="body" d="M232 130q24-24 48 0z" ${INK}/><circle cx="256" cy="115" r="4" fill="#17130f"/>
      <path d="M228 142h-6M284 142h6" ${INK}/><circle cx="256" cy="149" r="5" fill="#ffd43b" ${INK}/>${tick(282, 120)}`)}
    ${appl('airfryer', `<rect class="body" x="298" y="102" width="50" height="62" rx="15" ${INK}/><rect x="304" y="130" width="38" height="28" rx="7" fill="#17130f" opacity=".85"/>
      <rect x="317" y="138" width="12" height="15" rx="4" fill="#fff" ${INK}/><circle cx="323" cy="116" r="6" fill="#ffd43b" ${INK}/>${tick(344, 106)}`)}
  </svg>`;

  // ── generic option step (single or multi select) ──
  function choice(id, title, sub, opts, o = {}) {
    return { id, skip: o.skip, view() {
      let sel = o.multi ? new Set(A[id] || []) : A[id];
      return { title, sub, foot: o.foot || t('o.continue'),
        html: (o.before || '') + `<div class="opts ${o.grid ? 'grid' : ''}">` + opts.map(([v, l, e, s]) =>
          `<button class="opt" data-v="${v}">${e ? `<span class="em">${e}</span>` : ''}<span class="lb">${l}${s && !o.badge ? `<small>${s}</small>` : ''}</span>${s && o.badge ? `<span class="bdg">${s}</span>` : ''}</button>`).join('') + '</div>',
        init(el, ok) {
          const btns = [...el.querySelectorAll('.opt, .appl')];
          const paint = () => {
            btns.forEach(b => { const on = o.multi ? sel.has(b.dataset.v) : sel === b.dataset.v; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
            ok(o.multi ? sel.size >= 1 : !!sel);
          };
          const pick = v => {
            if (!o.multi) { sel = v; A[id] = v; }
            else {
              if (v === 'none') sel = new Set(sel.has('none') ? [] : ['none']);
              else { sel.delete('none'); if (sel.has(v)) sel.delete(v); else if (!o.max || sel.size < o.max) sel.add(v); }
              A[id] = [...sel];
            }
            MW.save(); paint();
          };
          btns.forEach(b => { b.onclick = () => pick(b.dataset.v);
            b.onkeydown = e => { if (b.classList.contains('appl') && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); pick(b.dataset.v); } }; });
          paint();
        } };
    } };
  }
  const info = (id, title, emoji, text, extra) => ({ id, view: () => ({ title, cls: 'center', foot: t('o.continue'),
    html: `<div class="big-emoji">${emoji}</div><p class="infotext reveal">${text}</p>${extra || ''}`,
    init(el, ok) { setTimeout(() => { el.querySelectorAll('.reveal').forEach(x => x.classList.add('in')); el.querySelectorAll('[data-h]').forEach(x => x.style.height = x.dataset.h); ok(true); }, 500); } }) });

  const mini = (r, sub) => `<div class="mini"><div class="th">${r.e}</div><div><b>${esc(MW.rn(r))}</b><small>${sub}</small></div></div>`;
  const planPreview = n => (S.plan ? S.plan.days.slice(0, n).map(d => MW.planner.byId(S.plan.meals[d])).filter(Boolean) : [])
    .map(r => mini(r, `⏱ ${r.t}m · 👤 ${A.people || 2}`)).join('');
  const name = () => esc(A.name || t('chef'));
  const enter = (f, el) => { f.onkeydown = e => { if (e.key === 'Enter') el.querySelector('.cta').click(); }; };

  const steps = [
    { id: 'language', view: () => ({ title: t('o.lang.title'), noBack: true,
      html: '<div class="opts">' + MW.LANGS.map(([c, n, f]) => `<button class="opt ${c === MW.lang() ? 'on' : ''}" data-v="${c}"><span class="em">${f}</span><span class="lb">${n}</span></button>`).join('') + '</div>',
      init(el, ok, next) { el.querySelectorAll('.opt').forEach(b => b.onclick = () => {
        const changed = b.dataset.v !== MW.lang();
        MW.setLang(b.dataset.v);
        if (changed) { S.step = 'intro'; MW.save(); location.reload(); } else next();   // reload to pull in the new language file
      }); } }) },

    { id: 'intro', view: () => ({ cls: 'center', foot: t('o.intro.cta'),
      html: `<div style="text-align:center;margin-top:.5rem">${LOGO.replace('class="logo"', 'class="logo" style="font-size:2.2rem"')}</div>
        <p class="infotext" style="margin-top:1rem">${t('o.intro.tag')}</p>
        <div class="intro-card">${[['spaghetti-bolognese', 'family'], ['crispy-pork-noodles', 'speedy'], ['pan-fried-teriyaki-salmon', 'speedy'], ['butter-bean-carbonara', 'protein']]
          .map(([id, tag]) => { const r = MW.planner.byId(id); return mini(r, `⏱ ${r.t}m · ${t('tag.' + tag)}`); }).join('')}</div>`,
      init(el, ok) { ok(true); } }) },

    { id: 'name', view: () => ({ title: t('o.name.title'), foot: t('o.continue'),
      html: `<input class="field" id="f" placeholder="${esc(t('o.name.ph'))}" maxlength="30" autocomplete="given-name" value="${esc(A.name || '')}">`,
      init(el, ok) { const f = el.querySelector('#f'); const u = () => { A.name = f.value.trim(); MW.save(); ok(!!A.name); }; f.oninput = u; enter(f, el); u(); f.focus(); } }) },

    choice('age', t('o.age.title'), '', [['u24', t('o.age.u24')], ['25-34', '25-34'], ['35-44', '35-44'], ['45-54', '45-54'], ['55+', '55+']]),
    choice('goal', t('o.goal.title'), '', [['prep', t('o.goal.prep'), '📅'], ['simple', t('o.goal.simple'), '✨'], ['self', t('o.goal.self'), '🍽️'], ['family', t('o.goal.family'), '👨‍👩‍👧']]),
    choice('blocker', t('o.blocker.title'), '', [['time', t('o.blocker.time'), '⏱️'], ['tired', t('o.blocker.tired'), '😴'], ['hard', t('o.blocker.hard'), '🤔'], ['ideas', t('o.blocker.ideas'), '💭']]),
    info('info1', t('o.info1.title'), '🧑‍🍳', t('o.info1.text')),
    choice('cooktime', t('o.cooktime.title'), t('o.cooktime.sub'), [['15-30', '15–30 min'], ['30-45', '30–45 min'], ['45-60', '45–60 min'], ['60+', '60+ min']]),
    choice('source', t('o.source.title'), '', [['instagram', 'Instagram', '📸'], ['tiktok', 'TikTok', '🎵'], ['facebook', 'Facebook', '👍'], ['friend', t('o.source.friend'), '💬'], ['search', t('o.source.search'), '🔎']]),
    info('info2', t('o.info2.title'), '⏱️', t('o.info2.text'),
      `<div class="bars"><i class="g" data-h="14px"></i><i data-h="150px"></i></div>
       <div class="barlabels"><div class="g"><b>5m</b>${t('o.info2.with')}</div><div><b>60m</b>${t('o.info2.without')}</div></div>`),

    choice('country', t('o.country.title'), '', COUNTRIES, { badge: true }),
    { id: 'zip', view: () => ({ title: t(A.country === 'us' ? 'o.zip.title.us' : 'o.zip.title'), sub: t('o.zip.sub'), foot: t('o.continue'),
      html: `<input class="zip" id="f" maxlength="9" autocomplete="postal-code" value="${esc(A.zip || '')}">`,
      init(el, ok) { const f = el.querySelector('#f'); const u = () => { A.zip = f.value.trim().toUpperCase(); MW.save(); ok(A.zip.length >= 3); }; f.oninput = u; enter(f, el); u(); f.focus(); } }) },
    { id: 'searching', auto: true, view: () => ({ noBack: true, noBar: true, cls: 'center',
      html: `<div class="globe">🌎</div><p class="save-h" style="font-size:1.3rem;margin-top:1.5rem">${t('o.searching')}</p>`,
      init(el, ok, next) { setTimeout(next, 2000); } }) },
    { id: 'shop', view: () => ({ title: t('o.shop.title'), sub: t('o.shop.sub'), foot: t('o.continue'),
      html: `<p class="near">${t('o.shop.near', { zip: esc(A.zip || '') })}</p><input class="field" id="q" placeholder="${esc(t('o.shop.search'))}" style="margin-top:.6rem;font-size:.95rem;padding:.7rem 1rem"><div class="shops"></div>`,
      init(el, ok) {
        const list = [...(SHOPS[A.country] || SHOPS.row), t('o.shop.other')], box = el.querySelector('.shops'), q = el.querySelector('#q');
        const paint = () => { box.innerHTML = list.filter(s => s.toLowerCase().includes(q.value.toLowerCase()))
          .map(s => `<button class="shop ${A.shop === s ? 'on' : ''}">${esc(s)}</button>`).join('');
          box.querySelectorAll('.shop').forEach(b => b.onclick = () => { A.shop = b.textContent; MW.save(); paint(); }); ok(list.includes(A.shop)); };
        q.oninput = paint; paint();
      } }) },

    { id: 'people', view: () => ({ title: t('o.people.title'), sub: t('o.people.sub'), foot: t('o.continue'),
      html: '<div class="stepper"><button id="m">−</button><b id="n"></b><button id="p">+</button></div><p class="unit" id="u"></p>',
      init(el, ok) { A.people = A.people || 2; const paint = () => { el.querySelector('#n').textContent = A.people; el.querySelector('#u').textContent = t(A.people === 1 ? 'o.people.one' : 'o.people.many');
          el.querySelector('#m').disabled = A.people <= 1; el.querySelector('#p').disabled = A.people >= 8; MW.save(); };
        el.querySelector('#m').onclick = () => { A.people--; paint(); }; el.querySelector('#p').onclick = () => { A.people++; paint(); }; paint(); ok(true); } }) },
    { id: 'days', view: () => ({ title: t('o.days.title'), sub: t('o.days.sub'), foot: t('o.continue'),
      html: '<div class="days">' + MW.planner.ALL_DAYS.map(d => `<button class="day" data-d="${d}" aria-label="${esc(t('day.' + d))}">${t('day.' + d)[0].toUpperCase()}</button>`).join('') + '</div>',
      init(el, ok) { A.days = A.days || ['mon', 'tue', 'wed', 'thu', 'fri'];
        const paint = () => { el.querySelectorAll('.day').forEach(b => b.classList.toggle('on', A.days.includes(b.dataset.d))); ok(A.days.length > 0); MW.save(); };
        el.querySelectorAll('.day').forEach(b => b.onclick = () => { const d = b.dataset.d; A.days = A.days.includes(d) ? A.days.filter(x => x !== d) : [...A.days, d]; paint(); }); paint(); } }) },
    { id: 'budget', view: () => { const fx = MW.fx(), r5 = x => Math.max(5, Math.round(x * fx / 5) * 5), ppl = A.people || 2;
      const min = r5(20), max = r5(50 + 60 * ppl); if (!A.budget || A.budget < min || A.budget > max) A.budget = r5(30 + 30 * ppl);
      return { title: t('o.budget.title'), foot: t('o.continue'),
        html: `<div class="budget"><b id="b"></b><p class="unit">${t('o.budget.week')}</p><input type="range" id="r" min="${min}" max="${max}" step="5" value="${A.budget}" aria-label="${esc(t('o.budget.title'))}"><p class="unit" style="text-align:right">${MW.fmt(max, 0)}</p></div>`,
        init(el, ok) { const r = el.querySelector('#r'); const u = () => { A.budget = +r.value; el.querySelector('#b').textContent = MW.fmt(A.budget, 0); MW.save(); }; r.oninput = u; u(); ok(true); } }; } },
    { id: 'saving', view: () => { const s = Math.round((A.budget || 60) / 3);
      return { cls: 'center', foot: t('o.continue'),
        html: `<div class="big-emoji" style="margin-top:1rem">🤯</div><p class="save-h">${t('o.saving.h')}</p>
          <div class="reveal"><p class="save-n">${MW.fmt(s, 0)}</p><p class="unit">${t('o.saving.sub')}</p><p class="save-h" style="margin-top:1.6rem">${t('o.saving.year', { amount: MW.fmt(s * 52, 0) })}</p></div>`,
        init(el, ok) { setTimeout(() => { el.querySelector('.reveal').classList.add('in'); ok(true); }, 700); } }; } },
    choice('mood', t('o.mood.title'), t('o.mood.sub'), [['speedy', '⚡'], ['lowcal', '⚖️'], ['family', '👨‍👩‍👧'], ['comfort', '🥘'], ['fakeaway', '🥡'], ['gut', '🥦'], ['protein', '💪']]
      .map(([v, e]) => [v, t('tag.' + v), e]), { grid: true, multi: true, max: 3 }),
    choice('diet', t('o.diet.title'), t('o.diet.sub'), [['none', t('none'), '🚫'], ['vegetarian', t('diet.vegetarian'), '🥕'], ['vegan', t('diet.vegan'), '🌱'], ['pescatarian', t('diet.pescatarian'), '🐟']], { grid: true }),
    choice('allergies', t('o.allergy.title'), t('o.allergy.sub'), [['none', t('none'), '🚫'], ...[['gluten', '🌾'], ['dairy', '🥛'], ['nuts', '🥜'], ['egg', '🥚'], ['shellfish', '🦐'], ['sesame', '🟫'], ['soy', '🫘']]
      .map(([v, e]) => [v, t('al.' + v), e])], { grid: true, multi: true }),
    choice('proteins', t('o.protein.title'), t('o.protein.sub'), [['beef', '🥩'], ['pork', '🥓'], ['chicken', '🍗'], ['fish', '🐟']].map(([v, e]) => [v, t('p.' + v), e]),
      { grid: true, multi: true, skip: () => A.diet && A.diet !== 'none' }),
    { id: 'dislikes', view: () => ({ title: t('o.dislike.title'), sub: t('o.dislike.sub'), foot: t('o.continue'),
      html: `<div class="addrow"><input class="field" id="f" placeholder="${esc(t('o.dislike.ph'))}"><button id="add" aria-label="+">+</button></div>
        <div class="chips-h">${t('o.dislike.common')}</div><div class="chips"></div>`,
      init(el, ok) {
        // Common picks are stored by their English name so the planner can match them in any language.
        A.dislikes = A.dislikes || []; const box = el.querySelector('.chips'), f = el.querySelector('#f');
        const label = c => COMMON_DISLIKES.includes(c) ? t('dl.' + c.toLowerCase()) : c;
        const paint = () => { const all = [...COMMON_DISLIKES, ...A.dislikes.filter(d => !COMMON_DISLIKES.includes(d))];
          box.innerHTML = all.map(c => `<button class="chip ${A.dislikes.includes(c) ? 'on' : ''}" data-c="${esc(c)}">${esc(label(c))}</button>`).join('');
          box.querySelectorAll('.chip').forEach(b => b.onclick = () => { const c = b.dataset.c; A.dislikes = A.dislikes.includes(c) ? A.dislikes.filter(x => x !== c) : [...A.dislikes, c]; MW.save(); paint(); }); };
        const add = () => { const v = f.value.trim(); if (v && !A.dislikes.includes(v)) { A.dislikes.push(v); MW.save(); } f.value = ''; paint(); };
        el.querySelector('#add').onclick = add; f.onkeydown = e => { if (e.key === 'Enter') add(); }; paint(); ok(true);
      } }) },
    choice('appliances', t('o.appl.title'), t('o.appl.sub'), APPLIANCES.map(([v, e]) => [v, t('ap.' + v), e]),
      { grid: true, multi: true, foot: t('o.appl.cta'), before: KITCHEN }),

    { id: 'building', auto: true, view: () => ({ title: t('o.build.title', { name: name() }), noBack: true, noBar: true,
      html: `<div class="orbit">${[['🍋', 28, 8], ['🥑', 52, 2], ['🍒', 74, 12], ['🥒', 8, 26], ['🫑', 84, 28], ['🌽', 12, 68], ['🥬', 80, 70], ['🧄', 36, 84], ['🍆', 58, 86]]
        .map(([e, x, y], i) => `<span style="left:${x}%;top:${y}%;animation-delay:${i * .25}s">${e}</span>`).join('')}${LOGO}</div>
        <div class="checks"><div>${t('o.build.1')}</div><div>${t('o.build.2')}</div><div>${t('o.build.3')}</div></div>`,
      init(el, ok, next) {
        el.querySelectorAll('.checks div').forEach((r, i) => setTimeout(() => r.classList.add('done'), 900 * (i + 1)));
        setTimeout(() => {
          S.plan = MW.planner.generate(A); S.checked = {}; MW.save();
          MW.track('plan_generated', { meals: S.plan.days.length });
          if (S.member) location.replace('app.html'); else next();
        }, 3500);
      } }) },

    { id: 'teaser', view: () => ({ noBack: true, noBar: true, foot: t('o.continue'),
      html: `<h1 class="teaser-h">${V === 'trial' ? t('o.teaser.trial') : t('o.teaser.now', { name: name() })}</h1><div class="blurbox">${planPreview(4)}</div>`,
      init(el, ok) { ok(true); } }) },

    { id: 'reminder', skip: () => V !== 'trial', view: () => ({ cls: 'center', noBar: true, foot: t('o.continue'),
      under: `<p class="under">${t('o.rem.under')}</p>`,
      html: `<h1 class="pw-h">${t('o.rem.title')}</h1><p class="infotext" style="font-size:.9rem;margin-top:.6rem">${t('o.rem.text')}</p>
        <div class="big-emoji">🔔</div>
        <div class="opts"><button class="opt" data-v="1"><span class="lb">${t('o.rem.1')}<small>${t('o.rem.1s')}</small></span></button>
        <button class="opt" data-v="2"><span class="lb">${t('o.rem.2')}<small>${t('o.rem.2s')}</small></span></button></div>`,
      init(el, ok) { A.reminder = A.reminder || '1'; const b = [...el.querySelectorAll('.opt')];
        const paint = () => b.forEach(x => x.classList.toggle('on', x.dataset.v === A.reminder));
        b.forEach(x => x.onclick = () => { A.reminder = x.dataset.v; MW.save(); paint(); }); paint(); ok(true); } }) },

    { id: 'paywall', view: () => {
      const trial = V === 'trial', k = trial ? 'pw.trial.' : 'pw.now.';
      const row = (e, html) => `<div><span>${e}</span><p>${html}</p></div>`;
      const benefits = `<div class="pw-list">
        ${row('📅', `<b>${t('pw.b1h')}</b>${t('pw.b1p', { days: S.plan ? S.plan.days.length : 5 })}`)}
        ${row('🛒', `<b>${t('pw.b2h')}</b>${t('pw.b2p', { people: A.people || 2 })}`)}
        ${row('📚', `<b>${t('pw.b3h')}</b>${t('pw.b3p')}`)}</div>`;
      return { noBar: true, cls: 'center', foot: t(k + 'cta'), under: `<p class="under">${t(k + 'under')}</p>`,
        html: `<h1 class="pw-h">${t(k + 'h')}</h1><p class="pw-price">${t(k + 'price')}</p><p class="pw-fine">${t(k + 'fine')}</p>${benefits}` + (trial
          ? `<div class="timeline">${row('🔓', t('pw.trial.t1'))}${row('🔔', t('pw.trial.t2', { d: C.trialDays - (+A.reminder || 1) }))}${row('💳', t('pw.trial.t3', { d: C.trialDays }))}</div>
             <p class="nopay" style="margin-top:1.4rem">${t('pw.trial.nopay')}</p>`
          : `<div class="timeline">${row('🔓', t('pw.now.t1'))}${row('💸', t('pw.now.t2'))}${row('👋', t('pw.now.t3'))}</div>`),
        init(el, ok) { ok(true); MW.track('paywall_viewed', { paywall: V });
          el.querySelector('.cta').addEventListener('click', () => MW.track('paywall_cta_clicked', { paywall: V })); } }; } },

    { id: 'checkout', view: () => {
      const trial = V === 'trial', link = C.stripeLinks[V], P = MW.price();
      return { title: t(trial ? 'co.trial.title' : 'co.now.title'), sub: t('co.sub'), noBar: true,
        foot: link ? t('co.cta.link') : t(trial ? 'co.cta.trial' : 'co.cta.now'),
        html: `<input class="field" id="f" type="email" placeholder="you@example.com" autocomplete="email" value="${esc(S.pendingEmail || '')}">
          <div class="summary"><div><b>${t('co.product')}</b><b>${P.label}</b></div>
          ${trial ? `<div class="muted"><span>${t('co.trialrow')}</span><span>${t('co.first', { date: MW.date(Date.now() + C.trialDays * 864e5) })}</span></div><div><b>${t('co.due')}</b><b>${MW.fmt(0)}</b></div>`
                  : `<div><b>${t('co.due')}</b><b>${P.label}</b></div>`}</div>
          ${link ? '' : `<p class="demo-note">${t('co.demo')}</p>`}`,
        submit() {
          const email = root.querySelector('#f').value.trim();
          MW.track('checkout_submitted', { paywall: V });
          if (link) { S.pendingEmail = email; MW.save(); location.href = link + (link.includes('?') ? '&' : '?') + 'prefilled_email=' + encodeURIComponent(email); }
          else { MW.activate(email); location.href = 'app.html?welcome=1'; }
          return false;
        },
        init(el, ok) { const f = el.querySelector('#f'); const u = () => ok(/^\S+@\S+\.\S+$/.test(f.value.trim())); f.oninput = u; enter(f, el); u(); MW.track('checkout_viewed', { paywall: V }); } }; } }
  ];

  const skipped = s => s.skip && s.skip();
  function next() { let j = idx + 1; while (steps[j] && skipped(steps[j])) j++; if (steps[j]) show(j); }
  function prev() { let j = idx - 1; while (j >= 0 && (skipped(steps[j]) || steps[j].auto)) j--; if (j < 0) location.href = 'index.html'; else show(j); }

  const iName = steps.findIndex(s => s.id === 'name'), iBuild = steps.findIndex(s => s.id === 'building');
  function show(i) {
    idx = i; const st = steps[i], v = st.view();
    S.step = st.id; MW.save();
    MW.track('onboarding_step_viewed', { step: st.id, position: i });
    const pct = Math.min(100, (i - iName + 1) / (iBuild - iName) * 100);
    root.className = 'flow ' + (v.cls || '');
    root.innerHTML = `<header class="flow-top">${v.noBack ? '' : '<button class="back" aria-label="←">←</button>'}${v.noBar || i < iName ? '' : `<div class="bar"><i style="width:${pct}%"></i></div>`}</header>
      <main class="flow-body">${v.title ? `<h1>${v.title}</h1>` : ''}${v.sub ? `<p class="sub">${v.sub}</p>` : ''}${v.html || ''}</main>
      ${v.foot ? `<footer class="flow-foot"><button class="btn cta" disabled>${v.foot}</button>${v.under || ''}</footer>` : ''}`;
    const cta = root.querySelector('.cta');
    if (cta) cta.onclick = () => { if (v.submit && v.submit() === false) return; next(); };
    const back = root.querySelector('.back'); if (back) back.onclick = prev;
    if (v.init) v.init(root, b => { if (cta) cta.disabled = !b; }, next);
    window.scrollTo(0, 0);
  }

  let start = 0;
  if (retake) start = iName;
  else if (S.step) { const j = steps.findIndex(s => s.id === S.step); if (j > 0 && (j < iBuild || S.plan)) start = j; }
  if (start === 0) MW.track('onboarding_started');
  show(start);
})();
