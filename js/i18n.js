// Translation system. English lives here; every other language is one file in js/lang/
// that calls MW.addLang(code, { ui, ing, rec }).
//   ui  — same keys as EN below. {curly} placeholders and HTML tags must be kept as they are.
//   ing — English ingredient name → translated name
//   rec — recipe id → [translated name, 'step one|step two|step three']
(() => {
  const EN = {
    // ── landing page ──
    'meta.title': 'MealsWeek.com — your whole week of dinners, planned for 2027',
    'meta.desc': 'MealsWeek.com plans your entire week of dinners around your budget, your tastes and your kitchen. Save time, save money and eat well in 2027.',
    'nav.how': 'How it works', 'nav.why': 'Why it works', 'nav.faq': 'FAQ', 'nav.login': 'Log in', 'nav.cta': 'build my week',
    'hero.badge': '🎉 new year, new dinner routine',
    'hero.h1': 'dinner, sorted.<br>every week of <em>2027.</em>',
    'hero.lead': 'MealsWeek.com plans your entire week of dinners around your budget, your cravings and the kitchen you actually have, then writes the grocery list for you. Less scrolling, less waste, better food.',
    'hero.cta': 'build my January plan →',
    'hero.fine': 'Takes about 5 minutes. No cooking skills required.',
    'phone.cost': 'EST. COST', 'phone.list': 'GROCERY LIST',
    'mq.1': 'SAVE TIME', 'mq.2': 'SAVE MONEY', 'mq.3': 'EAT WELL', 'mq.4': 'LIVE YOUR BEST 2027',
    'why.h': 'the resolution that <span class="hl pink">actually sticks</span>',
    'why.k': 'Most January plans fall over by week three because they ask for willpower at 6pm. MealsWeek.com makes the decision for you before the week starts.',
    'why.1h': 'save time', 'why.1p': 'No more "what\'s for dinner?" Your week is picked, scheduled and listed in about five minutes.',
    'why.2h': 'save money', 'why.2p': 'Set a weekly budget and we plan to it. One list, one shop, far fewer impulse buys and binned leftovers.',
    'why.3h': 'eat healthy', 'why.3p': 'Real dinners built around your dietary needs and allergies, with calories shown on every recipe.',
    'why.4h': 'live your best 2027', 'why.4p': 'Evenings back, less stress, food you look forward to. Small habit, big year.',
    'how.h': 'your week in <span class="hl">three steps</span>', 'how.k': "Tell us how you eat. We'll do the rest.",
    'how.1h': 'answer a few quick questions', 'how.1p': 'Budget, household size, cooking days, allergies, dislikes and the appliances in your kitchen.',
    'how.2h': 'get your week of dinners', 'how.2p': "A plan matched to you. Don't fancy something? Swap it with one tap.",
    'how.3h': 'shop once, cook all week', 'how.3p': 'Your grocery list is scaled to your household and ready to tick off in the aisle.',
    'band.h': 'plan your week in minutes', 'band.p': 'Less time choosing recipes, checking cupboards and wandering the supermarket.',
    'cmp.with': 'with MealsWeek.com', 'cmp.without': 'without',
    'lib.h': '{n} dinners. <span class="hl yellow">zero boring ones.</span>',
    'lib.k': 'Members get the full recipe library as well as their weekly plan: speedy meals, fakeaways, family favourites, slow cooker and air fryer dinners, veggie and vegan.',
    'faq.h': 'questions, answered',
    'faq.q1': 'What do I get?', 'faq.a1': 'A personalised week of dinners, a grocery list scaled to your household, and full access to the MealsWeek.com recipe library. You can swap meals and regenerate your week whenever you like.',
    'faq.q2': 'How much does it cost?', 'faq.a2': 'MealsWeek.com is {price} a year, which works out at {perMonth} a month. You can cancel any time from your settings.',
    'faq.q3': 'Can it handle allergies and dietary needs?', 'faq.a3': "Yes. Tell us about vegetarian, vegan or pescatarian diets and common allergies and we'll only plan meals that fit. Always check product labels yourself, as ingredients vary by brand.",
    'faq.q4': 'I only have an air fryer and a microwave. Will it work?', 'faq.a4': 'Yes. We ask which appliances you have and only pick recipes you can actually cook.',
    'faq.q5': 'Do I need to be a good cook?', 'faq.a5': 'No. Every recipe is three simple steps with everyday ingredients.',
    'cta.h': 'make 2027 the year dinner plans itself', 'cta.p': 'Build your first week now and start January ahead.',
    'foot.terms': 'Terms', 'foot.privacy': 'Privacy', 'foot.contact': 'Contact',
    'sw.lang': 'Language', 'sw.cur': 'Currency',

    // ── shared ──
    'chef': 'Chef',
    'day.mon': 'Monday', 'day.tue': 'Tuesday', 'day.wed': 'Wednesday', 'day.thu': 'Thursday', 'day.fri': 'Friday', 'day.sat': 'Saturday', 'day.sun': 'Sunday',
    'greet.morning': 'good morning', 'greet.afternoon': 'good afternoon', 'greet.evening': 'good evening',
    'tag.speedy': 'Speedy Meals', 'tag.lowcal': 'Low Calorie', 'tag.family': 'Family Favs', 'tag.comfort': 'Healthy Comfort', 'tag.fakeaway': 'Fakeaway', 'tag.gut': 'Gut Friendly', 'tag.protein': 'Protein Packed',
    'u.tbsp': 'tbsp', 'u.tsp': 'tsp', 'u.clove': 'clove', 'u.cloves': 'cloves', 'u.stick': 'stick', 'u.sticks': 'sticks',
    'none': 'None',
    'diet.vegetarian': 'Vegetarian', 'diet.vegan': 'Vegan', 'diet.pescatarian': 'Pescatarian',
    'al.gluten': 'Gluten free', 'al.dairy': 'Dairy free', 'al.nuts': 'Nut free', 'al.egg': 'Egg free', 'al.shellfish': 'Shellfish free', 'al.sesame': 'Sesame free', 'al.soy': 'Soy free',
    'alc.gluten': 'gluten', 'alc.dairy': 'dairy', 'alc.nuts': 'nuts', 'alc.egg': 'egg', 'alc.shellfish': 'shellfish', 'alc.sesame': 'sesame', 'alc.soy': 'soy',
    'ap.hob': 'Hob / stovetop', 'ap.oven': 'Oven', 'ap.microwave': 'Microwave', 'ap.airfryer': 'Air fryer', 'ap.slow': 'Slow cooker', 'ap.toaster': 'Toaster', 'ap.blender': 'Blender', 'ap.grill': 'Grill',

    // ── onboarding ──
    'o.continue': 'continue',
    'o.lang.title': 'choose your language',
    'o.intro.tag': "plan dinners around your budget, your cravings and what's in your kitchen",
    'o.intro.cta': 'get started →',
    'o.name.title': "what's your name?", 'o.name.ph': 'enter here',
    'o.age.title': 'how old are you?', 'o.age.u24': '24 and under',
    'o.goal.title': 'what are you trying to achieve?', 'o.goal.prep': 'Meal prep for the week', 'o.goal.simple': 'Find super simple recipes', 'o.goal.self': 'Feed myself', 'o.goal.family': 'Feed my family',
    'o.blocker.title': 'what prevents you from doing that?', 'o.blocker.time': 'Lack of time', 'o.blocker.tired': 'Too tired after work', 'o.blocker.hard': 'I find cooking difficult', 'o.blocker.ideas': 'I struggle for inspiration',
    'o.info1.title': 'planning for meals is time-consuming…', 'o.info1.text': 'we take away that stress and give you delicious meals to cook and enjoy',
    'o.cooktime.title': 'how long do you spend cooking each day?', 'o.cooktime.sub': "we'll match recipes to your routine",
    'o.source.title': 'where did you hear about us?', 'o.source.friend': 'Word of mouth', 'o.source.search': 'Google search',
    'o.info2.title': 'plan your week in minutes', 'o.info2.text': 'less time choosing recipes, checking cupboards and wandering the supermarket', 'o.info2.with': 'with us', 'o.info2.without': 'without us',
    'o.country.title': 'where are you from?',
    'o.country.us': 'United States', 'o.country.eu': 'Europe', 'o.country.uk': 'United Kingdom', 'o.country.au': 'Australia', 'o.country.ca': 'Canada', 'o.country.nz': 'New Zealand', 'o.country.br': 'Brazil', 'o.country.row': 'Rest of the world',
    'o.zip.title.us': "what's your zip?", 'o.zip.title': "what's your postcode?", 'o.zip.sub': 'this helps us tailor your plan to where you shop.',
    'o.searching': 'searching stores nearby',
    'o.shop.title': 'choose your shop', 'o.shop.sub': "we'll plan your weekly shop around it", 'o.shop.near': 'near {zip}', 'o.shop.search': 'Search supermarkets', 'o.shop.other': 'Other',
    'o.shop.row1': 'Local supermarket', 'o.shop.row2': 'Discount store', 'o.shop.row3': 'Online delivery', 'o.shop.row4': 'Local market',
    'o.people.title': 'how many people are you cooking for?', 'o.people.sub': "we'll scale your meals and budget", 'o.people.one': 'person', 'o.people.many': 'people',
    'o.days.title': 'which days will you be cooking?', 'o.days.sub': 'pick the days you want meals planned for',
    'o.budget.title': "what's your weekly budget?", 'o.budget.week': 'this week',
    'o.saving.h': 'you could save an<br>average of', 'o.saving.sub': 'on your shopping every week', 'o.saving.year': "that's {amount} a year!",
    'o.mood.title': 'what are you in the mood for?', 'o.mood.sub': 'pick up to 3',
    'o.diet.title': 'any dietary needs?', 'o.diet.sub': 'pick one',
    'o.allergy.title': 'any allergies?', 'o.allergy.sub': 'pick all that apply',
    'o.protein.title': 'what do you like?', 'o.protein.sub': 'pick the proteins you enjoy',
    'p.beef': 'Beef', 'p.pork': 'Pork', 'p.chicken': 'Chicken', 'p.fish': 'Fish',
    'o.dislike.title': 'do you have any dislikes?', 'o.dislike.sub': "we won't recommend any meals with this in it", 'o.dislike.ph': 'e.g. mushrooms, olives', 'o.dislike.common': 'COMMON PICKS',
    'dl.vegetarian meals': 'Vegetarian meals', 'dl.vegan meals': 'Vegan meals', 'dl.mushrooms': 'Mushrooms', 'dl.chicken': 'Chicken', 'dl.fish': 'Fish', 'dl.beef': 'Beef', 'dl.pork': 'Pork',
    'dl.prawns': 'Prawns', 'dl.tomatoes': 'Tomatoes', 'dl.cheese': 'Cheese', 'dl.eggs': 'Eggs', 'dl.rice': 'Rice', 'dl.pasta': 'Pasta', 'dl.onions': 'Onions', 'dl.garlic': 'Garlic',
    'dl.chilli': 'Chilli', 'dl.cream': 'Cream', 'dl.tofu': 'Tofu', 'dl.olives': 'Olives', 'dl.coriander': 'Coriander', 'dl.nuts': 'Nuts',
    'o.appl.title': 'what appliances do you have?', 'o.appl.sub': 'select at least one', 'o.appl.cta': 'generate plan',
    'o.build.title': "{name}, we're building your week…", 'o.build.1': 'matching meals to your shop + budget', 'o.build.2': 'lining up dinners for the week', 'o.build.3': 'putting together your grocery list',
    'o.teaser.trial': 'we want you to<br>try MealsWeek.com for free!', 'o.teaser.now': 'your week is ready,<br>{name}!',
    'o.rem.title': "We'll remind you before your trial ends", 'o.rem.text': "We'll email you a heads-up before your free trial ends, so there are no surprises.",
    'o.rem.1': '1 day before', 'o.rem.1s': 'Recommended: time to plan ahead', 'o.rem.2': '2 days before', 'o.rem.2s': 'Extra peace of mind', 'o.rem.under': 'Easy to cancel. No penalties. No surprises.',
    'pw.b1h': 'Your personalised week', 'pw.b1p': '{days} dinners matched to your budget, tastes and kitchen',
    'pw.b2h': 'Grocery list, done', 'pw.b2p': 'Scaled for {people}, ready to tick off in store',
    'pw.b3h': '{n} recipes to explore', 'pw.b3p': 'Swap any meal, save favourites, regenerate any time',
    'pw.trial.h': '{trialDays} Days for Free', 'pw.trial.price': 'then {perMonth} / month', 'pw.trial.fine': '({price} billed yearly after trial)',
    'pw.trial.t1': '<b>Today</b> · full access to your plan and every recipe', 'pw.trial.t2': '<b>Day {d}</b> · we email you a reminder', 'pw.trial.t3': '<b>Day {d}</b> · your yearly membership starts, unless you cancel',
    'pw.trial.nopay': 'No payment due now', 'pw.trial.cta': 'Start my FREE trial', 'pw.trial.under': '{trialDays} days free, then {price}/year. Cancel anytime.',
    'pw.now.h': 'Unlock your week', 'pw.now.price': '{perMonth} / month', 'pw.now.fine': '({price} billed yearly)',
    'pw.now.t1': '<b>Instant access</b> to your plan and every recipe', 'pw.now.t2': 'That works out at about <b>{perWeek} a week</b>', 'pw.now.t3': '<b>Cancel anytime</b> from your settings',
    'pw.now.cta': 'Get my plan · {price}', 'pw.now.under': '{price} billed today, then yearly. Cancel anytime.',
    'co.trial.title': 'start your free trial', 'co.now.title': 'create your account', 'co.sub': 'where should we send your plan?',
    'co.product': 'MealsWeek.com yearly', 'co.trialrow': '{trialDays}-day free trial', 'co.first': 'first payment {date}', 'co.due': 'Due today',
    'co.demo': '<b>Demo mode.</b> Payments are not connected yet, so no card is requested and nothing is charged.',
    'co.cta.link': 'continue to secure payment', 'co.cta.trial': 'start free trial', 'co.cta.now': 'pay {price}',

    // ── members area ──
    'tab.plan': 'plan', 'tab.recipes': 'recipes', 'tab.grocery': 'groceries', 'tab.settings': 'settings',
    'a.welcome': '🎉 Welcome to MealsWeek.com! Your week is ready.',
    'a.cost': 'Est. cost', 'a.tap': 'Tap to view', 'a.grocery': 'Grocery list', 'a.bought': '{a}/{b} items bought',
    'a.swap': 'Swap this meal', 'a.none.h': 'Nothing planned', 'a.none.p': 'Pick something from the recipe library',
    'a.regen': '↻ regenerate my week', 'a.toast.regen': 'Fresh week, coming up', 'a.toast.noswap': 'No other matches for your preferences', 'a.toast.added': 'Added to {day}',
    'a.lib.title': 'recipe library', 'a.lib.sub': '{n} dinners. Tap one to see it or add it to your week.', 'a.lib.search': 'Search recipes or ingredients',
    'a.f.all': 'All', 'a.f.mine': 'Fits my preferences', 'a.f.fav': '♥ Favourites', 'a.lib.empty': 'No recipes match that yet. Try a different filter.',
    'a.g.title': 'grocery list', 'a.g.sub': '{a}/{b} items bought · serves {people} · {days} dinners', 'a.g.empty': 'Add some meals to your week and your list will appear here.',
    'a.g.note': 'Oil, salt and pepper are assumed. Costs are estimates, not live store prices.',
    'aisle.veg': 'Fruit & veg', 'aisle.meat': 'Meat & fish', 'aisle.dairy': 'Dairy & eggs', 'aisle.frozen': 'Frozen', 'aisle.cupboard': 'Cupboard',
    'a.s.title': 'settings', 'a.s.member': 'membership', 'a.s.account': 'Account', 'a.s.plan': 'Plan', 'a.s.planv': 'MealsWeek.com yearly · {price}/year', 'a.s.status': 'Status',
    'a.s.trial': 'Free trial · first payment on {date}', 'a.s.active': 'Active · renews {date}', 'a.s.cancel': 'cancel membership', 'a.s.cancelq': 'Cancel your membership? You will lose access to your plan.',
    'a.s.prefs': 'your preferences', 'a.s.for': 'Cooking for', 'a.s.days': 'Days', 'a.s.budget': 'Weekly budget', 'a.s.shop': 'Shop', 'a.s.diet': 'Diet', 'a.s.allergies': 'Allergies', 'a.s.dislikes': 'Dislikes', 'a.s.appliances': 'Appliances',
    'a.s.update': 'update my preferences', 'a.s.region': 'language & currency',
    'a.s.demo': 'demo tools', 'a.s.demop': 'Clears everything saved in this browser so you can run the flow again.', 'a.s.reset': 'reset & start over', 'a.s.resetq': 'Clear everything saved in this browser and start again?',
    'r.min': '{t} min', 'r.slow': '{t} min prep + slow cook', 'r.perserving': '~{cost} / serving',
    'r.warn': 'Heads up: this recipe does not match the diet or allergies in your preferences.',
    'r.ing': 'Ingredients · serves {people}', 'r.method': 'Method',
    'r.contains': 'Contains: {list}. Always check your own product labels.', 'r.noalg': 'none of the allergens we track',
    'r.save': '♡ save', 'r.saved': '♥ saved', 'r.add': 'add to my week', 'r.close': 'Close'
  };

  const PACKS = { en: { ui: EN, ing: {}, rec: {} } };
  const pack = () => PACKS[MW.lang()] || PACKS.en;

  MW.addLang = (code, p) => { PACKS[code] = p; };

  // Called inline from each page, right after this file, so the language file
  // is loaded and run before any script that needs it.
  MW.loadLang = () => {
    const l = MW.lang();
    document.documentElement.lang = MW.locale();
    if (l !== 'en') document.write('<script src="js/lang/' + l + '.js"><\/script>');
  };

  MW.t = (key, vars) => {
    let s = pack().ui[key]; if (s == null) s = EN[key]; if (s == null) return key;
    if (s.indexOf('{') < 0) return s;
    const p = MW.price();
    const all = { price: p.label, perMonth: p.perMonth, perWeek: p.perWeek, trialDays: MW.config.trialDays, n: (window.MW_RECIPES || []).length || 70, ...vars };
    return s.replace(/\{(\w+)\}/g, (m, k) => (all[k] == null ? m : all[k]));
  };
  MW.ing = name => pack().ing[name] || name;
  MW.rn = r => (pack().rec[r.id] || [])[0] || r.n;
  MW.rst = r => { const s = (pack().rec[r.id] || [])[1]; return s ? s.split('|') : r.st; };

  // Fill static HTML: data-i18n="key" (inner HTML), data-i18n-ph (placeholder), data-i18n-aria (aria-label).
  MW.applyI18n = (root = document) => {
    root.querySelectorAll('[data-i18n]').forEach(el => { el.innerHTML = MW.t(el.dataset.i18n); });
    root.querySelectorAll('[data-i18n-ph]').forEach(el => { el.placeholder = MW.t(el.dataset.i18nPh); });
    root.querySelectorAll('[data-i18n-aria]').forEach(el => { el.setAttribute('aria-label', MW.t(el.dataset.i18nAria)); });
  };

  // Language + currency pickers. Changing either saves the choice and reloads the page.
  MW.switcher = () => `<span class="switcher">
    <select data-sw="lang" aria-label="${MW.t('sw.lang')}">${MW.LANGS.map(([c, n, f]) => `<option value="${c}" ${c === MW.lang() ? 'selected' : ''}>${f} ${n}</option>`).join('')}</select>
    <select data-sw="cur" aria-label="${MW.t('sw.cur')}">${MW.CURRENCIES.map(c => `<option ${c === MW.currency() ? 'selected' : ''}>${c}</option>`).join('')}</select></span>`;
  document.addEventListener('change', e => {
    const k = e.target.dataset && e.target.dataset.sw; if (!k) return;
    if (k === 'lang') MW.setLang(e.target.value); else MW.setCurrency(e.target.value);
    location.reload();
  });

  MW.EN = EN;
})();
