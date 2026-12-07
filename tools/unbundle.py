"""Convert a bundled single-file page into index.html + assets/ (no blob: URLs)."""
import re,json,sys,base64,gzip,os,hashlib
src,out=sys.argv[1],sys.argv[2]
s=open(src,encoding='utf-8').read()
def blk(t):
    m=re.search(r'<script type="%s">(.*?)</script>'%re.escape(t),s,re.S); return m.group(1) if m else None
man=json.loads(blk('__bundler/manifest')); tpl=json.loads(blk('__bundler/template'))
ext=json.loads(blk('__bundler/ext_resources') or '[]')
assert json.loads(blk('__bundler/page_order') or '[]')==[], 'nested pages unsupported'
EXT={'text/css':'css','application/javascript':'js','text/javascript':'js','text/html':'html','image/jpeg':'jpg','image/png':'png','image/webp':'webp','image/svg+xml':'svg','font/woff2':'woff2','font/woff':'woff'}
os.makedirs(out+'/assets',exist_ok=True)
paths={}; rel={}
for u,e in man.items():
    b=base64.b64decode(e['data'])
    if e.get('compressed'): b=gzip.decompress(b)
    # content hash in the name so browsers never reuse a stale cached copy
    p='assets/%s.%s.%s'%(u,hashlib.sha256(b).hexdigest()[:8],EXT.get(e['mime'],'bin')); rel[u]='./'+p
    open(out+'/'+p,'wb').write(b); paths[u]=p
res={x['id']:rel[x['uuid']] for x in ext if x['uuid'] in paths}
for u,p in rel.items(): tpl=tpl.replace(u,p)
tpl=re.sub(r'\s+integrity="[^"]*"','',tpl,flags=re.I); tpl=re.sub(r'\s+crossorigin="[^"]*"','',tpl,flags=re.I)
# The page template lives in <x-dc> as live HTML, so the browser would fetch every bound URL ("{{ it.src }}") before
# the runtime renders. Bound src/poster attributes are parked as data-dc-* and handed back to the runtime, which reads
# the template through x-dc.innerHTML, by the small script right after </x-dc> (no request for a placeholder URL).
xa,xb=tpl.find('<x-dc>'),tpl.rfind('</x-dc>')
if xa>=0 and xb>xa:
    body=re.sub(r'(\s)(src|poster)="\{\{',r'\1data-dc-\2="{{',tpl[xa:xb])
    fix='</x-dc><script>(function(){var x=document.querySelector("x-dc");if(!x)return;var h=x.innerHTML.replace(/(\\s)data-dc-(src|poster)="\\{\\{/g,\'$1$2="{{\');Object.defineProperty(x,"innerHTML",{configurable:true,get:function(){return h}});})();</script>'
    tpl=tpl[:xa]+body+fix+tpl[xb+len('</x-dc>'):]
inject='<script>window.__resources = (function (r) { for (var k in r) r[k] = new URL(r[k], document.baseURI).href; return r; })('+json.dumps(res).replace('</','<\\/')+');</script>'
m=re.search(r'<head[^>]*>',tpl,re.I); assert m
tpl=tpl[:m.end()]+inject+tpl[m.end():]
open(out+'/index.html','w',encoding='utf-8').write(tpl)
print(len(paths),'assets; index.html',len(tpl),'bytes; resources',len(res))

# --- Patch dc-runtime so logic classes can come from a precompiled script (no eval needed) ---
OLD='''  function evalDcLogic(src) {
'''
NEW='''  function evalDcLogic(src) {
    const pre = window.__dcLogic && window.__dcLogic.get(src);
    if (pre) return pre(StreamableLogic, StreamableLogic, getReact());
    (window.__dcSrcs = window.__dcSrcs || []).push(src);
'''
n=0
for u,p in paths.items():
    if p.endswith('.js'):
        t=open(out+'/'+p,encoding='utf-8').read()
        if OLD in t:
            open(out+'/'+p,'w',encoding='utf-8').write(t.replace(OLD,NEW,1)); n+=1
assert n==1, n
srcs_file=sys.argv[3] if len(sys.argv)>3 else None
lines=['window.__dcLogic = new Map();']
if srcs_file:
    for src in json.load(open(srcs_file)):
        lines.append('window.__dcLogic.set(%s, function (DCLogic, StreamableLogic, React) {\n%s\n;return (typeof Component!=="undefined"&&Component)||undefined;\n});'%(json.dumps(src).replace('</','<\\/'),src))
logic_js='\n'.join(lines)+'\n'
import hashlib
# Content-hashed name so browsers never pair a new page with a stale cached logic file
logic_name='assets/dc-logic.%s.js'%hashlib.sha256(logic_js.encode('utf-8')).hexdigest()[:10]
open(out+'/'+logic_name,'w',encoding='utf-8').write(logic_js)
# Site scripts (vendored libs + data layer), content-hashed like the rest, loaded before the page logic
here=os.path.dirname(os.path.abspath(__file__))
import glob
# i18n core first, then every dictionary file (tools/src/i18n/<area>.<lang>.js), before any page script
extra=[os.path.join(here,'src','i18n.js')]+sorted(glob.glob(os.path.join(here,'src','i18n','*.js')))+[os.path.join(here,'vendor','supabase-js-2.103.0.umd.js'),os.path.join(here,'vendor','qrcode-generator-1.4.4.js'),os.path.join(here,'src','cafe-api.js'),os.path.join(here,'src','order-notify.js'),os.path.join(here,'src','track.js'),os.path.join(here,'src','story-config.js'),os.path.join(here,'src','backdrops-config.js'),os.path.join(here,'src','campaign.js')]
tags=''
for pth in extra:
    if not os.path.exists(pth): continue
    b=open(pth,'rb').read(); base=os.path.basename(pth)[:-3]
    name='assets/%s.%s.js'%(base,hashlib.sha256(b).hexdigest()[:10])
    open(out+'/'+name,'wb').write(b); tags+='<script src="'+name+'"></script>'
t=open(out+'/index.html',encoding='utf-8').read()
m=re.search(r'<head[^>]*>',t,re.I)
t=t[:m.end()]+tags+'<script src="'+logic_name+'"></script>'+t[m.end():]
# Loading skeleton right after <body> (shows before any script runs) and site-wide head tags (tracker)
boot=os.path.join(here,'src','boot.html')
if os.path.exists(boot):
    mb=re.search(r'<body[^>]*>',t,re.I); assert mb
    t=t[:mb.end()]+'\n'+open(boot,encoding='utf-8').read()+t[mb.end():]
# 20FIT first-party tracker (pageviews + CTA clicks, no PII) -- kept here so rebuilds never drop it
HEAD_EXTRA='<script async src="https://admin.20fit.id/api/t/js" data-unit="cafe"></script>\n'
# open the connections the first screen needs (menu API, Instagram embeds, three.js CDN) while the page loads
PRECONNECT=''.join('<link rel="preconnect" href="%s" crossorigin>'%h for h in ['https://cpvzwqptzcxnwzfzgrmt.supabase.co','https://www.instagram.com','https://static.cdninstagram.com','https://scontent.cdninstagram.com','https://cdn.jsdelivr.net'])
if 'rel="preconnect" href="https://www.instagram.com"' not in t:
    mh=re.search(r'<meta name="viewport"[^>]*>',t); t=t[:mh.end()]+PRECONNECT+t[mh.end():]
if 'admin.20fit.id/api/t/js' not in t:
    t=t.replace('</head>',HEAD_EXTRA+'</head>',1)
# Static head (English, the default language): link previews (WhatsApp, IG…) and crawlers read these as they are;
# the page itself updates document.title and <html lang> when the visitor switches language (src/i18n.js).
# Never put template bindings ({{ … }}) in <head>: it is outside <x-dc> and is never rendered.
SITE='https://cafe.20fit.id/'
TITLE='20FIT Cafe — Order Online'
DESC='Coffee, protein drinks and pastries made by hand at 20FIT Arena, Jakarta. Order and pay online, we call your name when it is ready.'
HEAD_META=('<meta name="description" content="%s">'
    '<meta name="theme-color" content="#e30a2e">'
    '<link rel="icon" href="/favicon.ico" sizes="any"><link rel="icon" type="image/svg+xml" href="/icons/favicon.svg">'
    '<link rel="icon" type="image/png" sizes="32x32" href="/icons/favicon-32.png"><link rel="icon" type="image/png" sizes="16x16" href="/icons/favicon-16.png">'
    '<link rel="apple-touch-icon" sizes="180x180" href="/icons/apple-touch-icon.png">'
    # iPhone: "your order is ready" Web Push only reaches a site added to the Home Screen as an app (needs the manifest)
    '<link rel="manifest" href="/manifest.json"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes">'
    '<meta name="apple-mobile-web-app-title" content="20FIT Cafe"><meta name="apple-mobile-web-app-status-bar-style" content="default">'
    '<meta property="og:type" content="website"><meta property="og:site_name" content="20FIT Cafe">'
    '<meta property="og:title" content="%s"><meta property="og:description" content="%s">'
    '<meta property="og:url" content="%s"><meta property="og:image" content="%sicons/og-image.png">'
    '<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:locale" content="en_US">'
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="%s">'
    '<meta name="twitter:description" content="%s"><meta name="twitter:image" content="%sicons/og-image.png">'
    # cloak: the raw template in <x-dc> is never painted (the runtime reads it and replaces it with #dc-root)
    '<style>x-dc{display:none!important}</style>') % (DESC, TITLE, DESC, SITE, SITE, TITLE, DESC, SITE)
if 'property="og:title"' not in t:
    mt2=re.search(r'</title>',t); t=t[:mt2.end()]+HEAD_META+t[mt2.end():]
# 20FIT logo lock (developer 2026-11-30: "logo di hardcode … logo enggak akan berubah"): the header logo is always the
# plain 2●FIT mark on the glass header, never a box, whatever other styles say (a checkout rule once gave it a white box).
LOGO_LOCK='<style id="fx-logo-lock">.fx-header .fx-logo{background:transparent!important;border:0!important;padding:0!important;box-shadow:none!important;border-radius:0!important;width:auto!important;height:auto!important;outline:0!important}</style>'
mh=re.search(r'</head>',t,re.I); assert mh, 'no </head>'
t=t[:mh.start()]+LOGO_LOCK+t[mh.start():]
t=re.sub(r'<html(?![^>]*\blang=)([^>]*)>',r'<html lang="en"\1>',t,count=1)
assert not re.search(r'\{\{', t[:t.find('<x-dc>')].split('<body')[0].replace('data-dc-','')), 'template binding in <head>'
# First paint: charset/viewport first, and external scripts deferred (same order, run after parsing) so the
# skeleton above paints immediately instead of waiting for ~1MB of JavaScript to download.
metas=''
for pat in (r'<meta charset="utf-8">\s*', r'<meta name="viewport"[^>]*>\s*'):
    mm2=re.search(pat,t,re.I)
    if mm2: metas+=mm2.group(0).strip()+'\n'; t=t[:mm2.start()]+t[mm2.end():]
m=re.search(r'<head[^>]*>',t,re.I); t=t[:m.end()]+metas+t[m.end():]
t=re.sub(r'<script src="(\.?/?assets/[^"]+\.js)"></script>',r'<script defer src="\1"></script>',t)
open(out+'/index.html','w',encoding='utf-8').write(t)
print('patched runtime; precompiled logic blocks:',len(lines)-1)
