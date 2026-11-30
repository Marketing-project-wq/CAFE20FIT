/*
 * 20FIT Cafe website — language (EN default, ID on request).
 *
 * - The visitor's choice is kept in localStorage '20fit-lang' and used on every page; there is no detection from the
 *   browser language: English until the visitor taps ID.
 * - Texts live in tools/src/i18n/<area>.<lang>.js (I18N.add('en', {...})). Templates bind {{ t.key }} (renderVals
 *   returns t: I18N.table()); logic calls T('key', { var: value }) with {var} placeholders. A key missing in ID falls back
 *   to EN, a key missing everywhere renders empty with a console warning (never the key or {{ }} on screen; tools/i18n_check.py catches it before deploy).
 * - Product names are never translated (they follow the POS); category names go through 'cat.<POS name>' keys.
 * - Changing the language fires window event '20fit-lang'; the page components re-render on it.
 */
(function () {
  var KEY = '20fit-lang';
  var dict = { en: {}, id: {} };
  var cache = {};
  function read() { try { return localStorage.getItem(KEY) === 'id' ? 'id' : 'en'; } catch (e) { return 'en'; } }
  var cur = read();
  function fill(s, vars) { return vars ? String(s).replace(/\{(\w+)\}/g, function (m, k) { return vars[k] != null ? vars[k] : m; }) : s; }
  var warned = {};
  // Missing in ID → English; missing everywhere → empty text + one console warning (never the key or {{ }} on screen).
  function t(key, vars, lang) {
    var L = lang === 'id' || lang === 'en' ? lang : cur;
    var s = dict[L][key]; if (s == null) s = dict.en[key];
    if (s == null) { if (!warned[key]) { warned[key] = 1; try { console.warn('[i18n] missing text: ' + key); } catch (e) {} } return ''; }
    return fill(s, vars);
  }
  function table(lang) {
    var L = lang === 'id' || lang === 'en' ? lang : cur;
    if (cache[L]) return cache[L];
    var o = {}; for (var k in dict.en) o[k] = t(k, null, L); for (var j in dict[L]) if (!(j in o)) o[j] = dict[L][j];
    // a template key that is not in any dictionary renders empty (and warns), never as {{ t.key }}
    if (typeof Proxy === 'function') o = new Proxy(o, { get: function (tg, k) { return typeof k !== 'string' || k in tg || !/^[a-z]+_[a-z0-9_]+$/.test(k) ? tg[k] : t(k, null, L); } });
    return (cache[L] = o);
  }
  function set(l) {
    var n = l === 'id' ? 'id' : 'en'; if (n === cur) return;
    cur = n; try { localStorage.setItem(KEY, n); } catch (e) {}
    head();
    try { window.dispatchEvent(new CustomEvent('20fit-lang', { detail: n })); } catch (e) {}
  }
  function add(lang, entries) { var d = dict[lang] || (dict[lang] = {}); for (var k in entries) d[k] = entries[k]; cache = {}; if ('meta_title' in entries) head(); }
  // Category label: POS category names stay as they are unless a translation exists ('cat.Food' → MAKANAN).
  function cat(name, lang) { var k = 'cat.' + name; var L = lang || cur; return dict[L][k] != null ? dict[L][k] : (dict.en[k] != null ? dict.en[k] : name); }
  // Add-on group / option names come from the backend (some in Indonesian): 'addon.<name>' keys, else unchanged.
  function addon(name, lang) { var k = 'addon.' + name; var L = lang || cur; return dict[L][k] != null ? dict[L][k] : (dict.en[k] != null ? dict.en[k] : name); }
  window.I18N = { lang: function () { return cur; }, set: set, t: t, table: table, add: add, cat: cat, addon: addon, dict: dict };
  window.T = t;
  // <html lang> + tab title follow the language (the static <title> in index.html is the English one)
  function head() {
    try { document.documentElement.lang = cur; } catch (e) {}
    try { var tt = t('meta_title'); if (tt) document.title = tt; } catch (e) {}
  }
  window.I18N.head = head;
  // dictionaries load after this file: the title is set when the file with meta_title is added (see add) and again
  // once the page has loaded
  try { window.addEventListener('load', head); } catch (e) {}
  try { document.documentElement.lang = cur; } catch (e) {}
})();
