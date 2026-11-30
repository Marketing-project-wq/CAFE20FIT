"""Fails (exit 1) when a text key used by the site is missing in English or Indonesian, when the two dictionaries do
not have the same keys, or when the built index.html has a template binding ({{ … }}) outside <x-dc> (e.g. <title>).

python3 tools/i18n_check.py        (also run at the end of tools/build.py)
Keys built at run time (T(s.k + '_short'), 'api_m_' + method, …) cannot be seen here; they are covered by the
browser check tools/tests/no_raw_template.js.
"""
import re, json, os, sys, glob, base64, gzip
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'tools', 'src')
problems = []

import subprocess
# load the real dictionaries with node (same code the browser runs)
NODE = r"""
global.window = {}; global.document = { documentElement: {}, readyState: 'complete', addEventListener() {} };
global.localStorage = { getItem: () => null, setItem() {} }; global.CustomEvent = function () {}; window.dispatchEvent = () => {};
require(process.argv[1] + '/i18n.js'); global.I18N = window.I18N;
for (const f of require('fs').readdirSync(process.argv[1] + '/i18n')) require(process.argv[1] + '/i18n/' + f);
console.log(JSON.stringify({ en: Object.keys(I18N.dict.en), id: Object.keys(I18N.dict.id) }));
"""
d = json.loads(subprocess.check_output(['node', '-e', NODE, SRC], text=True))
en, idk = set(d['en']), set(d['id'])
for k in sorted(en - idk): problems.append('missing in ID: ' + k)
for k in sorted(idk - en): problems.append('missing in EN: ' + k)

used = {}
for f in glob.glob(os.path.join(SRC, '*.js')):
    if f.endswith('i18n.js'): continue
    txt = open(f, encoding='utf-8').read()
    for m in re.finditer(r"\b(?:T|tr|I18N\.t)\(\s*'([a-z][a-z0-9_]*)'", txt):
        used.setdefault(m.group(1), os.path.basename(f))
bundle = open(os.path.join(ROOT, 'tools', '20FIT-Cafe-bundle.html'), encoding='utf-8').read()
tpl = json.loads(re.search(r'<script type="__bundler/template">(.*?)</script>', bundle, re.S).group(1))
man = json.loads(re.search(r'<script type="__bundler/manifest">(.*?)</script>', bundle, re.S).group(1))
pages = {'root template': tpl}
for name, uuid in (('checkout template', '042ca1c9-d52e-4324-9a9e-b33919cf41db'), ('story template', 'f9c07b6f-1eb2-4851-9a6c-c682ea4b1f75')):
    e = man[uuid]; b = base64.b64decode(e['data']); pages[name] = (gzip.decompress(b) if e.get('compressed') else b).decode('utf-8')
for name, html in pages.items():
    for m in re.finditer(r'\{\{\s*t\.([a-z][a-z0-9_]*)\s*\}\}', html):
        used.setdefault(m.group(1), name)
for k, where in sorted(used.items()):
    if k.endswith('_'):   # prefix of keys built at run time ('api_k_' + type): at least one key must exist
        if not any(x.startswith(k) for x in en): problems.append('no key with prefix %s (%s)' % (k, where))
        continue
    if k not in en: problems.append('used but not in EN: %s (%s)' % (k, where))
    if k not in idk: problems.append('used but not in ID: %s (%s)' % (k, where))

# head of the template and of the built page: never a binding outside <x-dc>
for name, html in (('template', tpl), ('index.html', open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read())):
    a, b = html.find('<x-dc>'), html.rfind('</x-dc>')
    outside = (html[:a] + html[b:]) if a >= 0 else html
    outside = re.sub(r'<script\b.*?</script>', '', outside, flags=re.S | re.I)
    for m in re.findall(r'\{\{[^}]*\}\}', outside): problems.append('%s: binding outside <x-dc>: %s' % (name, m))
    if not re.search(r'<title>[^<{]+</title>', html): problems.append('%s: no static <title>' % name)

print('i18n check: %d EN keys, %d ID keys, %d keys used statically' % (len(en), len(idk), len(used)))
if problems:
    print('\n'.join('  ✗ ' + p for p in problems)); sys.exit(1)
print('  ✓ no missing keys, no bindings outside <x-dc>')
