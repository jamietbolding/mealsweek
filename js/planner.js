// Turns onboarding answers into a week of dinners.
MW.planner = (() => {
  const ALL = window.MW_RECIPES;
  const byId = id => ALL.find(r => r.id === id);
  const ALL_DAYS = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];
  const MAX_TIME = { '15-30': 30, '30-45': 45, '45-60': 60, '60+': 999 };

  const singular = t => t.replace(/oes$/, 'o').replace(/s$/, '');

  // Everything searchable about a recipe, in English and in the visitor's language,
  // so dislikes and search work whichever language they are typed in.
  const hay = r => (r.n + ' ' + r.p + ' ' + r.ing.map(i => i.name + ' ' + MW.ing(i.name)).join(' ') + ' ' + MW.rn(r)).toLowerCase();

  // Diet and allergies are hard rules and are never relaxed.
  function safe(r, a) {
    const diet = a.diet || 'none';
    if (diet === 'vegan' && r.d !== 'vegan') return false;
    if (diet === 'vegetarian' && !r.d) return false;
    if (diet === 'pescatarian' && !r.d && r.p !== 'fish') return false;
    const al = (a.allergies || []).filter(x => x !== 'none');
    return !al.some(x => r.al.includes(x));
  }

  function fits(r, a, relaxed) {
    if (!safe(r, a)) return false;
    if (a.proteins && a.proteins.length && r.p !== 'veg' && !a.proteins.includes(r.p)) return false;
    const h = hay(r);
    for (const raw of a.dislikes || []) {
      const t = raw.toLowerCase().trim();
      if (t === 'vegetarian meals') { if (r.d) return false; continue; }
      if (t === 'vegan meals') { if (r.d === 'vegan') return false; continue; }
      if (t && (h.includes(singular(t)) || h.includes(t))) return false;
    }
    if (!relaxed && a.appliances && a.appliances.length && !r.ap.every(x => a.appliances.includes(x))) return false;
    return true;
  }

  function ranked(a) {
    let pool = ALL.filter(r => fits(r, a));
    if (!pool.length) pool = ALL.filter(r => fits(r, a, true));
    if (!pool.length) pool = ALL.filter(r => safe(r, a));
    const days = (a.days || ALL_DAYS).length, people = a.people || 2;
    const perServing = a.budget ? a.budget / (days * people) / MW.fx() : 99;
    const maxT = MAX_TIME[a.cooktime] || 45;
    const mood = a.mood || [];
    return pool.map(r => {
      let s = Math.random() * 2;
      s += r.tg.filter(t => mood.includes(t)).length * 3;
      s += r.t <= maxT ? 2 : -3;
      s += r.c <= perServing ? 2 : -(r.c - perServing) * 2;
      return { r, s };
    }).sort((x, y) => y.s - x.s);
  }

  function generate(a) {
    const days = ALL_DAYS.filter(d => (a.days || ALL_DAYS).includes(d));
    const pool = ranked(a), picked = [], seen = {};
    while (picked.length < days.length && pool.length) {
      let best = 0, bs = -1e9;
      pool.forEach((x, i) => { const s = x.s - (seen[x.r.p] || 0) * 2; if (s > bs) { bs = s; best = i; } });
      const r = pool.splice(best, 1)[0].r;
      picked.push(r); seen[r.p] = (seen[r.p] || 0) + 1;
    }
    // Too few exact matches to fill the week: top up with the nearest safe recipes
    // (ignoring appliances, then other preferences) rather than repeating one meal.
    for (const test of [r => fits(r, a, true), r => safe(r, a)]) {
      for (const r of ALL) if (picked.length < days.length && !picked.includes(r) && test(r)) picked.push(r);
    }
    const meals = {};
    days.forEach((d, i) => { if (picked.length) meals[d] = picked[i % picked.length].id; });
    return { days, meals, generatedAt: Date.now() };
  }

  function swap(a, plan, day) {
    const used = Object.values(plan.meals);
    const next = ranked(a).map(x => x.r).find(r => !used.includes(r.id));
    if (next) plan.meals[day] = next.id;
    return !!next;
  }

  return { ALL, byId, ALL_DAYS, hay, safe, fits, generate, swap };
})();
