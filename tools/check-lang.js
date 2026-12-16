// Usage: node tools/check-lang.js [de sv ...]   — verifies each js/lang/<code>.js is complete.
// Also (re)writes tools/source.json, the English source that translators work from.
const fs = require('fs'), path = require('path'), root = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(root, f), 'utf8');
global.window = global; global.document = { addEventListener() {}, documentElement: {} };
global.localStorage = { getItem: () => null, setItem() {}, removeItem() {} };
global.location = { search: '' }; global.navigator = { language: 'en' };
(0, eval)(read('js/config.js')); (0, eval)(read('js/store.js')); (0, eval)(read('js/i18n.js')); (0, eval)(read('js/recipes.js'));
const EN = MW.EN, R = MW_RECIPES;
const ings = [...new Set(R.flatMap(r => r.ing.map(i => i.name)))].sort();
const rec = Object.fromEntries(R.map(r => [r.id, [r.n, r.st.join('|')]]));
fs.writeFileSync(path.join(__dirname, 'source.json'), JSON.stringify({ ui: EN, ing: ings, rec }, null, 1));
const packs = {}; MW.addLang = (c, p) => { packs[c] = p; };
const tokens = s => (s.match(/\{\w+\}|<[^>]+>/g) || []).sort().join(' ');
let bad = 0;
for (const code of process.argv.slice(2)) {
  const errs = [];
  try { (0, eval)(read(`js/lang/${code}.js`)); } catch (e) { console.log(`${code}: FAILED TO LOAD — ${e.message}`); bad++; continue; }
  const p = packs[code]; if (!p) { console.log(`${code}: file did not call MW.addLang('${code}', …)`); bad++; continue; }
  for (const k in EN) {
    if (typeof (p.ui || {})[k] !== 'string' || !p.ui[k].trim()) errs.push(`ui missing: ${k}`);
    else if (tokens(p.ui[k]) !== tokens(EN[k])) errs.push(`ui placeholders/tags differ: ${k}`);
  }
  for (const k in p.ui || {}) if (!(k in EN)) errs.push(`ui unknown key: ${k}`);
  for (const i of ings) if (!(p.ing || {})[i]) errs.push(`ing missing: ${i}`);
  for (const r of R) {
    const t = (p.rec || {})[r.id];
    if (!Array.isArray(t) || !t[0] || !t[1]) errs.push(`rec missing: ${r.id}`);
    else if (t[1].split('|').length !== r.st.length) errs.push(`rec step count differs: ${r.id}`);
  }
  if (/mealsweek/i.test(JSON.stringify(p).replace(/MealsWeek\.com/g, ''))) errs.push('brand must always be written exactly "MealsWeek.com"');
  console.log(`${code}: ${errs.length ? errs.length + ' problem(s)\n  ' + errs.slice(0, 40).join('\n  ') : 'OK'}`);
  bad += errs.length;
}
process.exit(bad ? 1 : 0);
