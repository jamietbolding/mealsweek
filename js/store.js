// Shared state (localStorage), language, currency, A/B assignment and analytics.
window.MW = (() => {
  const KEY = 'mw_state_v1';
  const C = window.MW_CONFIG;
  let state = {};
  try { state = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
  const save = () => localStorage.setItem(KEY, JSON.stringify(state));
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g,
    c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // ── language ──
  const LANGS = [['en', 'English', '🇬🇧', 'en'], ['de', 'Deutsch', '🇩🇪', 'de'], ['sv', 'Svenska', '🇸🇪', 'sv'], ['nl', 'Nederlands', '🇳🇱', 'nl'],
    ['pt', 'Português', '🇵🇹', 'pt-PT'], ['es', 'Español', '🇪🇸', 'es'], ['fr', 'Français', '🇫🇷', 'fr']];
  function lang() {
    if (state.lang) return state.lang;
    const nav = (navigator.language || 'en').slice(0, 2).toLowerCase();   // first visit: follow the browser
    return LANGS.some(l => l[0] === nav) ? nav : 'en';
  }
  const locale = () => LANGS.find(l => l[0] === lang())[3];
  function setLang(code) { state.lang = code; save(); track('language_changed', { language: code }); }

  // ── currency ──
  const CURRENCIES = Object.keys(C.prices);
  const COUNTRY_CUR = { us: 'USD', eu: 'EUR', uk: 'GBP', au: 'AUD', ca: 'CAD', nz: 'NZD', br: 'BRL', row: 'USD' };
  // An explicit choice wins, then the country picked in onboarding, then a guess from the language.
  const currency = () => state.currency || COUNTRY_CUR[(state.answers || {}).country] || (lang() === 'en' ? 'USD' : 'EUR');
  function setCurrency(code) { state.currency = code; save(); track('currency_changed', { currency: code }); }
  const fmt = (amount, dp = 2) => new Intl.NumberFormat(locale(), { style: 'currency', currency: currency(), minimumFractionDigits: dp, maximumFractionDigits: dp }).format(amount);
  const fx = () => C.fx[currency()] || 1;
  const money = (usd, dp = 2) => fmt(usd * fx(), dp);          // recipe costs are stored in USD
  function price() {
    const amount = C.prices[currency()];
    return { amount, currency: currency(), label: fmt(amount), perMonth: fmt(amount / 12), perWeek: fmt(amount / 52) };
  }
  const date = ts => new Date(ts).toLocaleDateString(locale(), { day: 'numeric', month: 'long', year: 'numeric' });

  // ── analytics ──
  // Every event carries the paywall variant, language and currency so funnels can be split by them.
  // Events go to window.dataLayer (GTM/GA4) and Mixpanel if its snippet is on the page.
  function track(event, props = {}) {
    const p = { ...props, ...(state.creator ? { creator: true } : {}), variant: state.variant, language: lang(), currency: currency(), ts: Date.now() };
    (window.dataLayer = window.dataLayer || []).push({ event, ...p });
    if (window.mixpanel && window.mixpanel.track) window.mixpanel.track(event, p);
    try {
      const log = JSON.parse(localStorage.getItem('mw_events') || '[]');
      log.push({ event, ...p });
      localStorage.setItem('mw_events', JSON.stringify(log.slice(-300)));
    } catch (e) {}
  }

  function variant() {
    const q = new URLSearchParams(location.search).get('variant');
    if (q === 'trial' || q === 'paynow') { state.variant = q; save(); }
    if (!state.variant) {
      state.variant = Math.random() < C.abSplit ? 'trial' : 'paynow';
      save();
      track('experiment_assigned', { experiment: 'paywall_trial_vs_paynow' });
    }
    return state.variant;
  }

  function activate(email) {
    const now = Date.now(), trial = state.variant === 'trial';
    const firstCharge = trial ? now + C.trialDays * 864e5 : now;
    state.member = { email, variant: state.variant, startedAt: now,
      trialEnds: trial ? firstCharge : null, renews: trial ? firstCharge : now + 365 * 864e5 };
    delete state.pendingEmail;
    save();
    track(trial ? 'trial_started' : 'purchase_completed', { value: price().amount });
  }

  return { state, save, esc, track, variant, activate, config: C,
    LANGS, lang, locale, setLang, CURRENCIES, currency, setCurrency, fmt, fx, money, price, date,
    reset() { localStorage.removeItem(KEY); } };
})();
