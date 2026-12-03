
const U = n => (window.__resources && window.__resources['img_' + n]) || ('src/' + n + '.jpg');
const NO_PHOTO = 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6f4f1"/><stop offset="1" stop-color="#ebe8e3"/></linearGradient></defs><rect width="400" height="500" fill="url(#g)"/><circle cx="200" cy="218" r="46" fill="none" stroke="#e30a2e" stroke-width="10"/><circle cx="200" cy="218" r="18" fill="#e30a2e"/><text x="200" y="318" text-anchor="middle" font-family="Barlow Condensed,Arial Narrow,Arial,sans-serif" font-weight="800" font-size="34" letter-spacing="3" fill="#0d0d0d">20FIT CAFE</text><text x="200" y="350" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="15" letter-spacing="3" fill="#9a978f">PHOTO SOON</text></svg>');
// Official 20FIT logo (public/brand/logo-20fit-black-trim.png of the POS, resized to 180 px) for the cup label.
const ART_LOGO = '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';
// ── 20FIT product illustration (flat 2D SVG, 1:1) ─────────────────────────────────────────────
// Shown for a product that has no photo in the POS. Drink = 20FIT takeaway cup (small cup for
// espresso / piccolo, paper cup for hot drinks) with the official 20FIT logo (embedded PNG, not
// redrawn); food = pastry on the red checkered paper of the product photos. Colours come from
// the product name (keywords) or else the category. One-shot animation (~1.6 s, never loops),
// off with prefers-reduced-motion.
const ART_BG = '#f4ebe7';
const ART_RULES = [
  // [regex on name, kind, layers bottom→top [colour, share], extras]
  [/espresso/i, 'small', [['#3b2416', 1]], { crema: '#b9844f' }],
  [/piccolo|cortado/i, 'small', [['#6b4226', .45], ['#e8d3b8', .55]], { foam: '#f6eee3' }],
  [/hot|panas/i, 'hot', [['#6b4226', 1]], {}],
  [/berry americano|strawberry americano/i, 'iced', [['#b3263e', .4], ['#3a2416', .6]], { ice: true }],
  [/orange americano/i, 'iced', [['#f29a2e', .45], ['#3a2416', .55]], { ice: true }],
  [/double load|ristretto/i, 'iced', [['#2f1c11', 1]], { crema: '#a8743f', ice: true }],
  [/cold brew|long black|americano/i, 'iced', [['#3a2416', 1]], { ice: true }],
  [/shakerato/i, 'iced', [['#5b3a24', .78]], { foam: '#caa27a', foamH: .22, ice: true }],
  [/strawberry latte/i, 'iced', [['#e46a86', .35], ['#efe3d3', .4], ['#8a5a36', .25]], { ice: true }],
  [/latte|cappuccino|magic|aren|cloud|oat/i, 'iced', [['#8a5a36', .38], ['#e7d0b1', .62]], { foam: '#f6eee3', ice: true }],
  [/matcha|green/i, 'iced', [['#7fae4f', 1]], { ice: true }],
  [/chocolate|choco|coklat/i, 'iced', [['#5a3523', 1]], { foam: '#8b5a3c', ice: true }],
  [/lemon|lemonade/i, 'iced', [['#f3d35b', 1]], { ice: true }],
  [/strawberry|berry|bana/i, 'iced', [['#e0496a', 1]], { ice: true }],
  [/mango|tropical|orange/i, 'iced', [['#f5a623', 1]], { ice: true }],
  [/coconut|hydrate|coco/i, 'iced', [['#f1ead8', 1]], { ice: true }],
  [/tea|teh/i, 'iced', [['#d98a2b', 1]], { ice: true }],
  [/protein|endurance|almond|nutrition|peanut/i, 'iced', [['#b98a62', 1]], { foam: '#e6d2bd' }],
  [/chia|pudding/i, 'cup', [['#efe7f2', .55], ['#c9b8d6', .45]], {}],
  [/croissant|danish|nutella|sausage|cake|bread|toast|sandwich|pastry|bun/i, 'food', [], {}],
];
const ART_CAT = { coffee: [['#8a5a36', .38], ['#e7d0b1', .62]], tea: [['#d98a2b', 1]], smoothies: [['#e0496a', 1]],
  signature: [['#b98a62', 1]], hybrid: [['#7b4a2e', 1]], chocolate: [['#5a3523', 1]], chia: [['#efe7f2', .55], ['#c9b8d6', .45]] };
const artCache = {};
function artSpec(name, category) {
  const n = String(name || ''), c = String(category || '').toLowerCase();
  if (/food|makanan|pastry|bakery/.test(c)) { const r = ART_RULES.find(x => x[1] === 'food' && x[0].test(n)); return { kind: 'food', layers: [], x: {}, food: n }; }
  const r = ART_RULES.find(x => x[0].test(n));
  if (r) return { kind: r[1], layers: r[2], x: r[3], food: n };
  if (c === 'chia') return { kind: 'cup', layers: ART_CAT.chia, x: {}, food: n };
  return { kind: 'iced', layers: ART_CAT[c] || ART_CAT.coffee, x: { ice: c !== 'signature' && c !== 'hybrid' }, food: n, fallback: true };
}
function artLogo(cx, cy, w) { const h = w * 53 / 180; return `<image href="data:image/png;base64,${ART_LOGO}" x="${cx - w / 2}" y="${cy - h / 2}" width="${w}" height="${h}"/>`; }
function artLayers(layers, top, bottom, xl, xr) { // stacked rectangles, clipped to the cup body
  let y = bottom, out = ''; const H = bottom - top;
  for (const [col, share] of layers) { const h = H * share; out += `<rect x="${xl}" y="${(y - h).toFixed(1)}" width="${xr - xl}" height="${(h + 1).toFixed(1)}" fill="${col}"/>`; y -= h; }
  return out;
}
function artCupBody(t, b, tl, tr, bl, br) { return `M${tl} ${t} L${tr} ${t} L${br} ${b - 10} Q${br - 2} ${b} ${br - 12} ${b} L${bl + 12} ${b} Q${bl + 2} ${b} ${bl} ${b - 10} Z`; }
function productArt(name, category) {
  const key = String(name) + '|' + String(category || '');
  if (artCache[key]) return artCache[key];
  const s = artSpec(name, category); const x = s.x || {};
  const css = '<style>.p{animation:pop .9s cubic-bezier(.2,.8,.25,1.15) 1 both;transform-origin:200px 352px}.i{animation:bob 1.6s ease-out 1 both}.i2{animation-delay:.12s}.i3{animation-delay:.24s}.b{animation:rise 1.7s ease-out 1 both;opacity:0}.st{animation:steam 1.8s ease-out 1 both;opacity:0}'
    + '@keyframes pop{0%{transform:scale(.93)}100%{transform:scale(1)}}@keyframes bob{0%{transform:translateY(-14px);opacity:0}60%{transform:translateY(2px);opacity:1}100%{transform:translateY(0);opacity:1}}'
    + '@keyframes rise{0%{transform:translateY(16px);opacity:0}30%{opacity:.85}100%{transform:translateY(-70px);opacity:0}}@keyframes steam{0%{transform:translateY(8px);opacity:0}40%{opacity:.7}100%{transform:translateY(-26px);opacity:0}}'
    + '@media (prefers-reduced-motion:reduce){.p,.i,.b,.st{animation:none!important}.b,.st{opacity:0}.i{opacity:1}}</style>';
  let g = '';
  const shadow = '<ellipse cx="200" cy="356" rx="92" ry="11" fill="#0d0d0d" opacity=".10"/>';
  if (s.kind === 'iced' || s.kind === 'cup') {
    const T = 118, B = 350, TL = 116, TR = 284, BL = 142, BR = 258, liq = 136;
    const body = artCupBody(T, B, TL, TR, BL, BR);
    let fill = artLayers(s.layers, liq, B, 100, 300);
    if (x.foam) fill += `<rect x="100" y="${liq}" width="200" height="${((B - liq) * (x.foamH || .1)).toFixed(1)}" fill="${x.foam}"/>`;
    if (x.crema) fill += `<rect x="100" y="${liq}" width="200" height="9" fill="${x.crema}"/>`;
    if (s.kind === 'cup') fill += '<g fill="#3a2a3f" opacity=".55"><circle cx="160" cy="300" r="2.4"/><circle cx="185" cy="318" r="2"/><circle cx="215" cy="290" r="2.4"/><circle cx="238" cy="312" r="2"/><circle cx="200" cy="335" r="2.2"/><circle cx="172" cy="270" r="2"/><circle cx="228" cy="262" r="2"/></g>';
    const ice = x.ice ? '<g fill="#ffffff" fill-opacity=".38" stroke="#ffffff" stroke-opacity=".75" stroke-width="2">'
      + '<rect class="i" x="138" y="140" width="40" height="38" rx="8" transform="rotate(-8 158 159)"/>'
      + '<rect class="i i2" x="186" y="146" width="38" height="36" rx="8" transform="rotate(10 205 164)"/>'
      + '<rect class="i i3" x="226" y="138" width="36" height="35" rx="8" transform="rotate(-4 244 156)"/></g>' : '';
    const bub = '<g fill="#ffffff" opacity=".7"><circle class="b" cx="165" cy="320" r="4"/><circle class="b i2" cx="232" cy="300" r="3"/><circle class="b i3" cx="200" cy="330" r="3.5"/></g>';
    const straw = s.kind === 'iced' ? '<rect x="226" y="36" width="12" height="96" rx="6" fill="#0d0d0d" transform="rotate(14 232 120)"/>' : '';
    const lid = s.kind === 'iced'
      ? `<path d="M120 112 Q200 70 280 112 Z" fill="#ffffff" fill-opacity=".55" stroke="#0d0d0d" stroke-opacity=".12" stroke-width="2"/><rect x="106" y="106" width="188" height="16" rx="8" fill="#ffffff" fill-opacity=".85" stroke="#0d0d0d" stroke-opacity=".12" stroke-width="2"/>`
      : '<rect x="106" y="106" width="188" height="16" rx="8" fill="#ffffff" fill-opacity=".9" stroke="#0d0d0d" stroke-opacity=".12" stroke-width="2"/>';
    g = `<defs><clipPath id="c"><path d="${body}"/></clipPath></defs>${shadow}<g class="p">${straw}<g clip-path="url(#c)">${fill}${ice}${bub}`
      + `<rect x="${TL + 12}" y="${T}" width="10" height="${B - T}" fill="#ffffff" opacity=".28"/></g>`
      + `<path d="${body}" fill="none" stroke="#0d0d0d" stroke-opacity=".14" stroke-width="2.5"/>${lid}`
      + `<rect x="140" y="214" width="120" height="58" rx="12" fill="#ffffff"/>${artLogo(200, 236, 92)}`
      + `<text x="200" y="262" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="11" letter-spacing="2.5" fill="#e30a2e">CAFE</text></g>`;
  } else if (s.kind === 'small') {
    const T = 214, B = 350, TL = 134, TR = 266, BL = 152, BR = 248, liq = 226;
    const body = artCupBody(T, B, TL, TR, BL, BR);
    let fill = artLayers(s.layers, liq, B, 120, 280);
    if (x.foam) fill += `<rect x="120" y="${liq}" width="160" height="14" fill="${x.foam}"/>`;
    if (x.crema) fill += `<rect x="120" y="${liq}" width="160" height="12" fill="${x.crema}"/>`;
    g = `<defs><clipPath id="c"><path d="${body}"/></clipPath></defs>${shadow.replace('rx="92"', 'rx="72"')}<g class="p"><g clip-path="url(#c)">${fill}`
      + `<rect x="${TL + 10}" y="${T}" width="8" height="${B - T}" fill="#ffffff" opacity=".28"/></g>`
      + `<path d="${body}" fill="none" stroke="#0d0d0d" stroke-opacity=".14" stroke-width="2.5"/>`
      + `<ellipse cx="200" cy="${T}" rx="66" ry="6" fill="${x.crema || x.foam || s.layers[s.layers.length - 1][0]}" stroke="#0d0d0d" stroke-opacity=".12" stroke-width="2"/>`
      + `<rect x="152" y="270" width="96" height="44" rx="10" fill="#ffffff"/>${artLogo(200, 287, 72)}`
      + `<text x="200" y="306" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="9" letter-spacing="2" fill="#e30a2e">CAFE</text>`
      + `<g class="st" stroke="#ffffff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".0"><path d="M182 196 q-8 -14 0 -26 q8 -12 0 -24"/><path d="M216 196 q-8 -14 0 -26 q8 -12 0 -24"/></g></g>`;
  } else if (s.kind === 'hot') {
    const T = 132, B = 350, TL = 126, TR = 274, BL = 148, BR = 252;
    const body = artCupBody(T, B, TL, TR, BL, BR); const col = s.layers[0][0];
    g = `${shadow}<g class="p"><path d="${body}" fill="#ffffff" stroke="#0d0d0d" stroke-opacity=".12" stroke-width="2.5"/>`
      + `<path d="M${TL + 9} 196 L${TR - 9} 196 L${TR - 19} 292 L${TL + 19} 292 Z" fill="${col}"/>`
      + `<rect x="140" y="214" width="120" height="58" rx="12" fill="#ffffff"/>${artLogo(200, 236, 92)}`
      + `<text x="200" y="262" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="11" letter-spacing="2.5" fill="#e30a2e">CAFE</text>`
      + '<rect x="114" y="112" width="172" height="24" rx="9" fill="#f7f4f0" stroke="#0d0d0d" stroke-opacity=".12" stroke-width="2"/><path d="M128 112 Q200 88 272 112 Z" fill="#f7f4f0" stroke="#0d0d0d" stroke-opacity=".12" stroke-width="2"/>'
      + '<g class="st" stroke="#c9bdb3" stroke-width="5" stroke-linecap="round" fill="none"><path d="M180 84 q-9 -14 0 -26 q9 -12 0 -24"/><path d="M220 84 q-9 -14 0 -26 q9 -12 0 -24"/></g></g>';
  } else { // food: pastry on red checkered paper
    const n = s.food.toLowerCase(); let pastry;
    if (/danish|cake|cheese/.test(n)) pastry = '<ellipse cx="200" cy="236" rx="86" ry="56" fill="#d9963e"/><ellipse cx="200" cy="228" rx="74" ry="46" fill="#efb85c"/><ellipse cx="200" cy="226" rx="38" ry="24" fill="#fbe7a6"/><ellipse cx="192" cy="220" rx="14" ry="7" fill="#fff6cf" opacity=".8"/>';
    else {
      pastry = '<g stroke="#b97526" stroke-width="2.5">'
        + '<ellipse cx="120" cy="250" rx="34" ry="24" transform="rotate(-35 120 250)" fill="#d99a3d"/><ellipse cx="280" cy="250" rx="34" ry="24" transform="rotate(35 280 250)" fill="#d99a3d"/>'
        + '<ellipse cx="152" cy="226" rx="40" ry="34" transform="rotate(-18 152 226)" fill="#e9ad4f"/><ellipse cx="248" cy="226" rx="40" ry="34" transform="rotate(18 248 226)" fill="#e9ad4f"/>'
        + '<ellipse cx="200" cy="214" rx="46" ry="40" fill="#f2bd5f"/></g><path d="M176 196 q24 -12 48 0" stroke="#fff1c7" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/>';
      if (/sausage/.test(n)) pastry += '<rect x="132" y="224" width="136" height="26" rx="13" fill="#a8452c" stroke="#7e2f1c" stroke-width="2.5"/>';
      if (/almond/.test(n)) pastry += '<g fill="#f6e2b8"><ellipse cx="180" cy="206" rx="9" ry="4" transform="rotate(-20 180 206)"/><ellipse cx="206" cy="198" rx="9" ry="4" transform="rotate(15 206 198)"/><ellipse cx="226" cy="212" rx="9" ry="4" transform="rotate(-10 226 212)"/><ellipse cx="162" cy="226" rx="8" ry="4" transform="rotate(25 162 226)"/></g>';
      if (/nutella|choco/.test(n)) pastry += '<path d="M150 210 q50 -24 100 0" stroke="#4a2a1a" stroke-width="9" fill="none" stroke-linecap="round"/>';
    }
    g = '<defs><pattern id="ck" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="40" height="40" fill="#ffffff"/><rect width="20" height="20" fill="#ec5a63"/><rect x="20" y="20" width="20" height="20" fill="#ec5a63"/></pattern></defs>'
      + '<g class="p"><path d="M200 120 L330 240 L200 360 L70 240 Z" fill="url(#ck)" transform="rotate(8 200 240)" opacity=".95"/>'
      + `<ellipse cx="200" cy="262" rx="104" ry="18" fill="#0d0d0d" opacity=".10"/>${pastry}`
      + `<g transform="rotate(-8 300 330)"><rect x="252" y="314" width="96" height="34" rx="8" fill="#ffffff"/>${artLogo(300, 331, 74)}</g></g>`;
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="400" height="400">${css}<rect width="400" height="400" fill="${ART_BG}"/><circle cx="200" cy="190" r="150" fill="#ffffff" opacity=".35"/>${g}</svg>`;
  return (artCache[key] = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg));
}
window.CafeArt = productArt;
// ── Order status illustration (flat 2D SVG + CSS, same style as productArt) ─────────────────────────────
// mode 'making': a 20FIT cup slowly filling (the colour of the order's first drink), ice moving, bubbles rising;
// 'queue': the calmer version, an empty cup with loading dots. food: a croissant next to it (warm steam while being
// made). Smooth CSS loops, no GIF / video; prefers-reduced-motion → a still picture.
const FOOD_RE = /croissant|danish|nutella|sausage|cake|bread|toast|sandwich|pastry|bun|cookie|muffin|bagel|roti|kue|pudding/i;
function orderArt(mode, opts) {
  const o = opts || {}, making = mode === 'making', food = !!o.food;
  const sp = artSpec(o.drink || 'Latte', 'coffee'), layers = sp.kind === 'food' || !sp.layers || !sp.layers.length ? ART_CAT.coffee : sp.layers;
  const T = 118, B = 350, TL = 116, TR = 284, BL = 142, BR = 258, LV = 152, dx = food ? -40 : 0;
  const body = artCupBody(T, B, TL, TR, BL, BR), top = layers[layers.length - 1][0];
  const css = '<style>.osa{overflow:visible}.osa-liq{animation:osaFill 7.5s ease-in-out infinite}.osa-wave{animation:osaWave 2.4s linear infinite}'
    + '.osa-ice{transform-box:fill-box;transform-origin:center;animation:osaIce 2.8s ease-in-out infinite}.osa-ice2{animation-delay:-.9s}.osa-ice3{animation-delay:-1.7s}'
    + '.osa-bub{animation:osaBub 3.2s ease-in infinite;opacity:0}.osa-b2{animation-delay:-1.1s;animation-duration:3.6s}.osa-b3{animation-delay:-2.2s;animation-duration:2.8s}.osa-b4{animation-delay:-.5s;animation-duration:4s}'
    + '.osa-steam{animation:osaSteam 2.6s ease-out infinite;opacity:0}.osa-s2{animation-delay:-.9s}.osa-s3{animation-delay:-1.7s}'
    + '.osa-dot{transform-box:fill-box;transform-origin:center;animation:osaDot 1.2s ease-in-out infinite}.osa-d2{animation-delay:.18s}.osa-d3{animation-delay:.36s}'
    + '.osa-breathe{transform-box:fill-box;transform-origin:50% 100%;animation:osaBreathe 3.6s ease-in-out infinite}.osa-halo{transform-box:fill-box;transform-origin:center;animation:osaHalo 4s ease-in-out infinite}'
    + '@keyframes osaFill{0%{transform:translateY(205px);opacity:0}6%{opacity:1}72%{transform:translateY(0)}92%{transform:translateY(0);opacity:1}100%{transform:translateY(0);opacity:0}}'
    + '@keyframes osaWave{to{transform:translateX(-100px)}}@keyframes osaIce{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-6px) rotate(4deg)}}'
    + '@keyframes osaBub{0%{transform:translateY(0);opacity:0}15%{opacity:.85}100%{transform:translateY(-150px);opacity:0}}'
    + '@keyframes osaSteam{0%{transform:translateY(8px);opacity:0}40%{opacity:.8}100%{transform:translateY(-20px);opacity:0}}'
    + '@keyframes osaDot{0%,100%{transform:translateY(0);opacity:.35}50%{transform:translateY(-8px);opacity:1}}@keyframes osaBreathe{0%,100%{transform:scale(1)}50%{transform:scale(1.02)}}'
    + '@keyframes osaHalo{0%,100%{transform:scale(1);opacity:.5}50%{transform:scale(1.04);opacity:.7}}'
    + '@media (prefers-reduced-motion:reduce){.osa *{animation:none!important}.osa-bub{opacity:.6}.osa-steam{opacity:.6}.osa-dot{opacity:.75}}</style>';
  let wave = 'M-10 ' + LV; for (let x = -10; x < 520; x += 50) wave += ' q25 -10 50 0';
  wave += ' L540 ' + (B + 10) + ' L-10 ' + (B + 10) + ' Z';
  const liquid = making ? '<g class="osa-liq"><path class="osa-wave" d="' + wave + '" fill="' + top + '"/>' + artLayers(layers.slice(0, -1), LV, B, 100, 300)
    + '<g fill="#ffffff" fill-opacity=".4" stroke="#ffffff" stroke-opacity=".8" stroke-width="2">'
    + '<g class="osa-ice"><rect x="140" y="160" width="38" height="36" rx="8" transform="rotate(-8 159 178)"/></g>'
    + '<g class="osa-ice osa-ice2"><rect x="186" y="166" width="36" height="34" rx="8" transform="rotate(10 204 183)"/></g>'
    + '<g class="osa-ice osa-ice3"><rect x="226" y="158" width="34" height="33" rx="8" transform="rotate(-4 243 174)"/></g></g>'
    + '<g fill="#ffffff"><circle class="osa-bub" cx="162" cy="330" r="4.5"/><circle class="osa-bub osa-b2" cx="232" cy="318" r="3.5"/><circle class="osa-bub osa-b3" cx="200" cy="336" r="4"/><circle class="osa-bub osa-b4" cx="182" cy="300" r="3"/></g></g>' : '';
  const cup = '<g transform="translate(' + dx + ' 0)"><g class="' + (making ? '' : 'osa-breathe') + '">'
    + '<rect x="226" y="36" width="12" height="96" rx="6" fill="#0d0d0d" transform="rotate(14 232 120)"/>'
    + '<g clip-path="url(#osa-clip)"><rect x="100" y="' + T + '" width="200" height="' + (B - T) + '" fill="#ffffff" fill-opacity=".55"/>' + liquid
    + '<rect x="' + (TL + 12) + '" y="' + T + '" width="10" height="' + (B - T) + '" fill="#ffffff" opacity=".3"/></g>'
    + '<path d="' + body + '" fill="none" stroke="#0d0d0d" stroke-opacity=".16" stroke-width="2.5"/>'
    + '<path d="M120 112 Q200 70 280 112 Z" fill="#ffffff" fill-opacity=".6" stroke="#0d0d0d" stroke-opacity=".12" stroke-width="2"/><rect x="106" y="106" width="188" height="16" rx="8" fill="#ffffff" fill-opacity=".9" stroke="#0d0d0d" stroke-opacity=".12" stroke-width="2"/>'
    + '<rect x="140" y="214" width="120" height="58" rx="12" fill="#ffffff"/>' + artLogo(200, 236, 92)
    + '<text x="200" y="262" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="11" letter-spacing="2.5" fill="#e30a2e">CAFE</text></g></g>';
  const croissant = !food ? '' : '<g transform="translate(320 330) scale(.4) translate(-200 -224)"><ellipse cx="200" cy="268" rx="120" ry="16" fill="#0d0d0d" opacity=".1"/><g stroke="#b97526" stroke-width="3">'
    + '<ellipse cx="120" cy="250" rx="34" ry="24" transform="rotate(-35 120 250)" fill="#d99a3d"/><ellipse cx="280" cy="250" rx="34" ry="24" transform="rotate(35 280 250)" fill="#d99a3d"/>'
    + '<ellipse cx="152" cy="226" rx="40" ry="34" transform="rotate(-18 152 226)" fill="#e9ad4f"/><ellipse cx="248" cy="226" rx="40" ry="34" transform="rotate(18 248 226)" fill="#e9ad4f"/>'
    + '<ellipse cx="200" cy="214" rx="46" ry="40" fill="#f2bd5f"/></g><path d="M176 196 q24 -12 48 0" stroke="#fff1c7" stroke-width="6" fill="none" stroke-linecap="round" opacity=".85"/></g>'
    + (making ? '<g stroke="#c9bdb3" stroke-width="4" stroke-linecap="round" fill="none"><path class="osa-steam" d="M304 300 q-7 -10 0 -20 q7 -10 0 -20"/><path class="osa-steam osa-s2" d="M321 296 q-7 -10 0 -20 q7 -10 0 -20"/><path class="osa-steam osa-s3" d="M338 300 q-7 -10 0 -20 q7 -10 0 -20"/></g>' : '');
  const dots = making ? '' : '<g fill="#e30a2e"><circle class="osa-dot" cx="' + (180 + dx) + '" cy="382" r="6"/><circle class="osa-dot osa-d2" cx="' + (200 + dx) + '" cy="382" r="6"/><circle class="osa-dot osa-d3" cx="' + (220 + dx) + '" cy="382" r="6"/></g>';
  return '<svg class="osa" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="100%" height="100%" aria-hidden="true" focusable="false">' + css
    + '<defs><clipPath id="osa-clip"><path d="' + body + '"/></clipPath></defs>'
    + '<circle class="' + (making ? 'osa-halo' : '') + '" cx="200" cy="200" r="168" fill="#ffffff" opacity=".5"/>'
    + '<ellipse cx="' + (200 + dx) + '" cy="356" rx="92" ry="11" fill="#0d0d0d" opacity=".10"/>' + cup + croissant + dots + '</svg>';
}
// ── READY scene (brief 2026-12-02): the 20FIT counter, the barista puts the order down, the customer comes and takes it,
// a green tick. Flat 2D SVG + CSS like orderArt; generic figures. Hands, arms and the cup are computed per keyframe
// (every 2 %) from the same hand path, so the hand always holds the cup. still = the picture for prefers-reduced-motion:
// the customer holding the order + the tick.
const RA_MS = 6400, RA_SB = [176, 124], RA_SC = [276, 146];  // loop length, barista / customer shoulder
// [pct, x, y, opacity]: the cup's bottom centre and the two hands (grip point = cup bottom - 20)
const RA_CUP = [[0, 196, 182, 0], [4, 196, 182, 1], [20, 214, 190, 1], [27, 222, 198, 1], [56, 222, 198, 1], [68, 238, 178, 1], [90, 238, 178, 1], [96, 238, 178, 0], [100, 196, 182, 0]];
const RA_HB = [[0, 196, 162, 1], [20, 214, 170, 1], [27, 222, 178, 1], [31, 222, 178, 1], [42, 186, 194, 1], [94, 186, 194, 1], [100, 196, 162, 1]];
const RA_HC = [[0, 272, 204, 0], [40, 272, 204, 0], [41, 272, 204, 1], [50, 222, 178, 1], [56, 222, 178, 1], [68, 238, 158, 1], [92, 238, 158, 1], [97, 238, 158, 0], [100, 272, 204, 0]];
function raAt(keys, p) {
  for (let i = 0; i < keys.length - 1; i++) {
    const a = keys[i], b = keys[i + 1];
    if (p >= a[0] && p <= b[0]) { let t = b[0] === a[0] ? 1 : (p - a[0]) / (b[0] - a[0]); t = t * t * (3 - 2 * t); return a.slice(1).map((v, k) => v + (b[k + 1] - v) * t); }
  }
  return keys[keys.length - 1].slice(1);
}
const raArm = (S, h) => { const dx = h[0] - S[0], dy = h[1] - S[1]; return [Math.atan2(dy, dx) * 180 / Math.PI, Math.hypot(dx, dy) / 100]; };
const raN = v => Math.round(v * 100) / 100;
const raCache = {};
function readyArt(still) {
  const key = still ? 's' : 'a'; if (raCache[key]) return raCache[key];
  const SKIN_B = '#c68863', SKIN_C = '#e3a77f';
  const cupSvg = '<path d="M-15 -40 L15 -40 L11 0 L-11 0 Z" fill="#ffffff" stroke="#0d0d0d" stroke-opacity=".18" stroke-width="1.5"/>'
    + '<path d="M-13.6 -30 L13.6 -30 L11.6 -6 L-11.6 -6 Z" fill="#f2a23a"/><rect x="-17" y="-44" width="34" height="6" rx="3" fill="#ffffff" stroke="#0d0d0d" stroke-opacity=".18" stroke-width="1.5"/>'
    + '<rect x="4" y="-62" width="3.5" height="20" rx="1.7" fill="#0d0d0d" transform="rotate(12 6 -44)"/><rect x="-10" y="-24" width="20" height="10" rx="3" fill="#ffffff"/>' + artLogo(0, -19, 17);
  const arm = (cls, S, h, skin, sleeve) => {
    const [a, d] = raArm(S, h), line = '<line x1="' + S[0] + '" y1="' + S[1] + '" x2="' + (S[0] + 100) + '" y2="' + S[1] + '" stroke="' + skin + '" stroke-width="10"/>';
    return (still ? '<g transform="rotate(' + raN(a) + ' ' + S[0] + ' ' + S[1] + ') translate(' + S[0] + ' ' + S[1] + ') scale(' + raN(d) + ' 1) translate(' + (-S[0]) + ' ' + (-S[1]) + ')">' + line + '</g>' : '<g class="' + cls + '">' + line + '</g>')
      + '<circle cx="' + S[0] + '" cy="' + S[1] + '" r="8" fill="' + sleeve + '"/>';
  };
  const hand = (cls, h, skin) => '<g class="' + cls + '"' + (still ? ' transform="translate(' + h[0] + ' ' + h[1] + ')"' : '') + '><circle r="7" fill="' + skin + '"/></g>';
  const P = 80, cup = raAt(RA_CUP, P), hb = raAt(RA_HB, P), hc = raAt(RA_HC, P);
  let css = '';
  if (!still) {
    const frames = (name, fn) => { let k = '@keyframes ' + name + '{'; for (let p = 0; p <= 100; p += 2) k += p + '%{' + fn(p) + '}'; return k + '}'; };
    const tr = (keys, p) => { const v = raAt(keys, p); return 'transform:translate(' + raN(v[0]) + 'px,' + raN(v[1]) + 'px);opacity:' + raN(v[2]); };
    const ar = (S, keys, p) => { const v = raAt(keys, p), [a, d] = raArm(S, v); return 'transform:rotate(' + raN(a) + 'deg) scaleX(' + raN(d) + ');opacity:' + raN(v[2]); };
    const an = n => 'animation:' + n + ' ' + RA_MS + 'ms linear infinite';
    css = '<style>.ra *{transform-box:view-box}'
      + '.ra-cup{transform-origin:0 0;' + an('raCup') + '}.ra-hb{transform-origin:0 0;' + an('raHb') + '}.ra-hc{transform-origin:0 0;' + an('raHc') + '}'
      + '.ra-ab{transform-origin:' + RA_SB[0] + 'px ' + RA_SB[1] + 'px;' + an('raAb') + '}.ra-ac{transform-origin:' + RA_SC[0] + 'px ' + RA_SC[1] + 'px;' + an('raAc') + '}'
      + '.ra-cust{' + an('raCust') + '}.ra-bob{animation:raBob .5s ease-in-out infinite alternate}.ra-rest{' + an('raRest') + '}.ra-ok{transform-origin:288px 54px;' + an('raOk') + '}'
      + frames('raCup', p => tr(RA_CUP, p)) + frames('raHb', p => tr(RA_HB, p)) + frames('raHc', p => tr(RA_HC, p))
      + frames('raAb', p => ar(RA_SB, RA_HB, p)) + frames('raAc', p => ar(RA_SC, RA_HC, p))
      + '@keyframes raCust{0%,10%{transform:translateX(130px);opacity:0}16%{opacity:1}40%{transform:translateX(0)}92%{transform:translateX(0);opacity:1}98%{transform:translateX(0);opacity:0}100%{transform:translateX(130px);opacity:0}}'
      + '@keyframes raBob{to{transform:translateY(-3px)}}@keyframes raRest{0%,40%{opacity:1}41%,99%{opacity:0}100%{opacity:1}}'
      + '@keyframes raOk{0%,66%{transform:scale(0);opacity:0}72%{transform:scale(1.15);opacity:1}76%,90%{transform:scale(1);opacity:1}96%,100%{transform:scale(1);opacity:0}}'
      + '@media (prefers-reduced-motion:reduce){.ra *{animation:none!important}}</style>';
  }
  const barista = '<g><circle cx="166" cy="92" r="20" fill="' + SKIN_B + '"/><path d="M146 88 a20 20 0 0 1 40 0 Z" fill="#0d0d0d"/><rect x="176" y="84" width="20" height="5" rx="2.5" fill="#0d0d0d"/>'
    + '<path d="M140 128 q0 -16 16 -16 h20 q16 0 16 16 v76 h-52 Z" fill="#ffffff" stroke="#0d0d0d" stroke-opacity=".1" stroke-width="1.5"/><path d="M150 140 h32 v64 h-32 Z" fill="#e30a2e"/>'
    + '<circle cx="166" cy="154" r="5" fill="#ffffff"/></g>';
  const counter = '<rect x="36" y="198" width="218" height="12" rx="4" fill="#e30a2e"/><rect x="42" y="210" width="206" height="80" fill="#0d0d0d"/>'
    + '<rect x="95" y="232" width="100" height="36" rx="10" fill="#ffffff"/>' + artLogo(145, 250, 80);
  const custBody = '<g class="' + (still ? '' : 'ra-bob') + '"><rect x="268" y="204" width="12" height="80" rx="5" fill="#3a3a3a"/><rect x="286" y="204" width="12" height="80" rx="5" fill="#3a3a3a"/>'
    + '<rect x="262" y="280" width="22" height="9" rx="4" fill="#0d0d0d"/><rect x="284" y="280" width="22" height="9" rx="4" fill="#0d0d0d"/>'
    + '<path d="M262 152 q0 -18 18 -18 h8 q18 0 18 18 v56 h-44 Z" fill="#0d0d0d"/><circle cx="284" cy="112" r="20" fill="' + SKIN_C + '"/>'
    + '<path d="M264 110 q0 -24 22 -22 q18 2 18 18 q-10 -8 -22 -6 q-10 2 -18 10 Z" fill="#3a2a20"/>'
    + (still ? '' : '<g class="ra-rest"><line x1="' + RA_SC[0] + '" y1="' + RA_SC[1] + '" x2="272" y2="204" stroke="' + SKIN_C + '" stroke-width="10"/><circle cx="272" cy="204" r="7" fill="' + SKIN_C + '"/></g>') + '</g>';
  const tick = '<g class="' + (still ? '' : 'ra-ok') + '"><circle cx="288" cy="54" r="22" fill="#128c4a"/><path d="M277 54 l8 8 l15 -16" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g>';
  const svg = '<svg class="ra" xmlns="http://www.w3.org/2000/svg" viewBox="20 20 330 280" width="100%" height="100%" aria-hidden="true" focusable="false">' + css
    + '<circle cx="190" cy="170" r="128" fill="#ffffff" opacity=".55"/><ellipse cx="190" cy="292" rx="150" ry="7" fill="#0d0d0d" opacity=".08"/>'
    + barista + counter
    + '<g class="' + (still ? '' : 'ra-cup') + '"' + (still ? ' transform="translate(' + cup[0] + ' ' + cup[1] + ')"' : '') + '><g transform="scale(1.25)">' + cupSvg + '</g></g>'
    + arm('ra-ab', RA_SB, hb, SKIN_B, '#ffffff') + hand('ra-hb', hb, SKIN_B)
    + '<g class="' + (still ? '' : 'ra-cust') + '">' + custBody + '</g>'
    + (still ? arm('', RA_SC, hc, SKIN_C, '#0d0d0d') + hand('', hc, SKIN_C) : '<g>' + arm('ra-ac', RA_SC, hc, SKIN_C, '#0d0d0d').replace('<circle', '<circle class="ra-cust"') + hand('ra-hc', hc, SKIN_C) + '</g>')
    + tick + '</svg>';
  return (raCache[key] = svg);
}
// Every product photo on the site (landing sections, FULL MENU, product view, checkout) is the POS photo; a POS product
// without a photo shows its 2D 20FIT illustration. The site keeps no menu photos of its own.
const photosFor = it => (it.image_url ? [it.image_url] : [productArt(it.name, it.category)]);
// Server menu item -> view model used by this page and the checkout
// Display category: a POS category can be shown under another one (StoryConfig.menu.merge, e.g. Chia → Food).
const catOf = c => { const mg = ((window.StoryConfig || {}).menu || {}).merge || {}; return mg[c] || c; };
// Group order from StoryConfig.menu.order ('*' = any category not listed); drinks first, food last.
const catRank = c => { const o = ((window.StoryConfig || {}).menu || {}).order || ['*']; const i = o.indexOf(c); return i >= 0 ? i : (o.indexOf('*') >= 0 ? o.indexOf('*') : o.length); };
const toItem = it => ({ id: it.id, name: it.name, cat: catOf(it.category), price: Number(it.price_display) || 0, base: Number(it.price) || 0, description: it.description || '', descEn: it.description_en || it.description || '', descId: it.description_id || '', available: it.available !== false, addons: it.addons || [], pos_options: !!it.pos_options, imgs: photosFor(it) });
// Customize options (spec 2026-11-30 opsi customize per produk). m.addons = groups { group, options [{ id, label, price,
// default }], show_if: { group, label } | null, optional }. One option per group; a group with show_if only counts while its
// condition holds (Ice Level only when Temperature = Iced); an optional group (Extra Shot) has no default.
const grpOn = (m, g, opts) => { if (!g.show_if) return true; const c = (m.addons || []).find(x => x.group === g.show_if.group); if (!c) return false; const o = (c.options || []).find(x => (opts || []).includes(x.id)) || (c.options || []).find(x => x.default); return !!o && o.label === g.show_if.label; };
// Valid, complete selection: unknown ids dropped, missing single-choice groups get their default, hidden groups emptied.
const normOpts = (m, opts) => { const want = opts || [], out = []; (m.addons || []).forEach(g => { const ok = (g.options || []).filter(x => !x.sold_out); const o = ok.find(x => want.includes(x.id)) || ok.find(x => x.default); if (o) out.push(o.id); });
  return out.filter(id => { const g = (m.addons || []).find(x => (x.options || []).some(o => o.id === id)); return g && grpOn(m, g, out); }).sort(); };
const defaultOpts = m => normOpts(m, []);
const lineKey = (id, opts, note) => id + (opts && opts.length ? '~' + opts.slice().sort().join(',') : '') + (note ? '~n:' + String(note).trim().toLowerCase() : '');
const optsPrice = (m, opts) => (m.addons || []).reduce((a, g) => a + (g.options || []).filter(o => (opts || []).includes(o.id)).reduce((b, o) => b + (Number(o.price) || 0), 0), 0);
// Words of the till (POS names, website language): the chip ("Sedikit") and the cart / receipt line ("Es sedikit").
const optName = (g, o) => (g.names && g.names[o.label] ? g.names[o.label][I18N.lang()] || g.names[o.label].en || o.label : I18N.addon(o.label));
const optLine = (g, o) => (g.names && g.names[o.label] ? g.names[o.label][I18N.lang() + '_line'] || g.names[o.label].en_line || o.label : I18N.addon(o.label));
// Regular milk is no add-on at the till (not stored, not on its label); everything else chosen is, like a till sale.
const isPlainMilk = (g, o) => g.kind === 'milk' && o.default;
// Cart / confirm / order line: the till's label words, paid options with their price ("Dingin · Es sedikit · Susu: Oat
// Milk (+Rp13.200) · +Extra Shot (+Rp11.000)"). Products not managed by the POS: non-default labels as before.
const optsLabel = (m, opts) => (m.addons || []).map(g => { const o = (g.options || []).find(x => (opts || []).includes(x.id)); if (!o) return null;
  if (m.pos_options) return isPlainMilk(g, o) ? null : optLine(g, o) + (Number(o.price) ? ' (+' + rp(o.price) + ')' : '');
  return !o.default ? I18N.addon(o.label) + (Number(o.price) ? ' (+' + rp(o.price) + ')' : '') : null; }).filter(Boolean).join(' · ');
// What goes to the server: every choice the till would store (POS products: all but Regular milk), so a web sale reads
// exactly like a till sale in the POS, on the kitchen ticket and the receipts.
const sendOpts = (m, opts) => (m.addons || []).map(g => { const o = (g.options || []).find(x => (opts || []).includes(x.id)); return o && !(m.pos_options && isPlainMilk(g, o)) ? o.id : null; }).filter(Boolean);
// Hero chips (StoryConfig.needs): switch the hero video and the menu recommendation next to the campaign card
// (StoryConfig.heroPicks, by web menu id). The card hangs off the card's left edge on a wide screen and sits under the
// card on a phone, so it never covers the campaign or the FOR EVERY SET badge (developer 2026-12-03).
const NEEDS = () => (window.StoryConfig || {}).needs || ['Fresh', 'Fueling', 'Light energy'];
// v2 (2026-12-01): copies saved before the POS sent its options (old add-on groups) are not used any more
const MENU_CACHE = '20fit-menu-cache-v2';
// An unpaid web order is cancelled automatically this many minutes after it was made (admin.20fit.id CAFE_PAY_WINDOW_MIN).
const PAY_WINDOW_MIN = 10;
// Neutral grey placeholder shown under each Instagram slide only until its embed loads — never a product
// photo, so the hero only ever shows real Instagram content (and the box is never empty while loading).
const IG_PH = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAIAAACQd1PeAAAADElEQVR4nGN4/uwxAAVoArHU0TkJAAAAAElFTkSuQmCC';
const IG_DEFAULT = 'https://www.instagram.com/reel/DZMf2F3y_6X/';
const IG_POSTS = ['p/DcTitnFEhQo', 'p/DeG5fVWyR1C', 'p/DY1wzVJSFAU'];
const IG_POSTERS = ['DSC3568', 'DSC3733', 'DSC3737-1'];  // real cafe photos shown instantly behind each hero IG embed (so the hero never sits on a grey skeleton)
const IG_CROP = { p: { left: '-2px', top: '-55px', width: 'calc(100% + 4px)', height: 'calc(100% + 55px + 480px)' }, reel: { left: '-21.1%', top: 'calc(-58px - 21.2%)', width: '142.2%', height: 'calc(160% + 58px + 480px)' } };
const IG_MS = 7000;
const igId = u => { const m = /instagram\.com\/(p|reel|reels|tv)\/([\w-]+)/.exec(u || ''); return m ? (m[1] === 'reels' ? 'reel' : m[1]) + '/' + m[2] : ''; };
// "Meja 7" from the backend reads "Table 7" in English
// Story copy: { en, id } objects in story-config.js (a plain string = both languages). Need ids stay English (matching).
const L = v => (v && typeof v === 'object' && !Array.isArray(v) ? (v[I18N.lang()] || v.en || '') : (v == null ? '' : v));
const needText = n => ({ Fresh: T('home_fresh'), Fueling: T('home_fueling'), 'Light energy': T('home_light_energy') })[n] || n;
const tableName = l => (I18N.lang() === 'en' ? String(l || '').replace(/^meja\b/i, 'Table') : String(l || ''));
const tableIn = (l, lang) => ((lang || I18N.lang()) === 'en' ? String(l || '').replace(/^meja\b/i, 'Table') : String(l || ''));
// Stage of an order on the status page (one block + one step per stage).
function osStage(o) {
  if (!o) return 'loading';
  const s = o.status || '', ps = o.payment_status;
  if (s === 'pending_payment') return ps === 'expired' || ps === 'failed' ? 'payfail' : 'pay';
  return ({ received: 'paid', waiting_claim: 'claim', accepted: 'queue', preparing: 'making', ready: 'ready', completed: 'done', unclaimed: 'unclaimed', expired: 'payfail', failed: 'payfail' })[s] || (/^cancel|rejected/.test(s) ? 'cancelled' : 'other');
}
const OS_CSS = '@keyframes fxOsPulse{0%,100%{opacity:1}50%{opacity:.35}}.fx-os-pulse{animation:fxOsPulse 1.4s ease-in-out infinite}'
  + '@keyframes fxOsNow{0%{box-shadow:0 0 0 0 rgba(13,13,13,.35)}100%{box-shadow:0 0 0 10px rgba(13,13,13,0)}}.fx-os-now{animation:fxOsNow 1.6s ease-out infinite}'
  + '@keyframes fxOsPop{0%{transform:scale(.4);opacity:0}60%{transform:scale(1.08);opacity:1}100%{transform:scale(1);opacity:1}}.fx-os-tick{animation:fxOsPop .5s cubic-bezier(.2,.8,.2,1) both}'
  + '@keyframes fxOsRing{0%{box-shadow:0 0 0 0 rgba(18,140,74,.45),0 18px 44px rgba(18,140,74,.35)}100%{box-shadow:0 0 0 26px rgba(18,140,74,0),0 18px 44px rgba(18,140,74,.35)}}'
  + '.fx-os-ready{animation:fxOsPop .6s cubic-bezier(.2,.8,.2,1) both,fxOsRing 1.8s ease-out .6s infinite}'
  + '@keyframes fxOsSk{0%,100%{opacity:.55}50%{opacity:1}}.fx-os-sk{animation:fxOsSk 1.2s ease-in-out infinite}.fx-os-btn:hover{filter:brightness(.94)}'
  + '@keyframes fxOsIn{from{opacity:0;transform:translateY(12px) scale(.96)}to{opacity:1;transform:none}}.fx-os-in{animation:fxOsIn .6s cubic-bezier(.2,.8,.2,1) both}'
  + '@keyframes fxOsBell{0%,100%{transform:rotate(0)}20%{transform:rotate(-14deg)}40%{transform:rotate(12deg)}60%{transform:rotate(-8deg)}80%{transform:rotate(5deg)}}.fx-os-bell{animation:fxOsBell 1.2s ease-in-out infinite;transform-origin:50% 10%}'
  + '@media (max-width:420px){.fx-os-code{font-size:84px!important}}'
  + '@media (prefers-reduced-motion:reduce){.fx-os *{animation:none!important;transition:none!important}}';
const rp = n => 'Rp' + Math.round(Number(n) || 0).toLocaleString('id-ID');
const API = () => window.CafeApi;
// Story config; stops of "A day, fueled" without any product on the menu are left out (never shown empty).
let stopsVisible = null; // set by the page once the menu is known: stop -> boolean
const SC = () => { const c = window.StoryConfig || { chapters: [], stops: [], needs: ['Fresh', 'Fueling', 'Light energy'], sky: [], teasers: {} };
  return stopsVisible ? { ...c, stops: (c.stops || []).filter(stopsVisible) } : c; };
const TRACK = (e, p) => { try { window.track && window.track(e, p); } catch (x) {} };
const clamp01 = x => Math.max(0, Math.min(1, x));
const reduceMotionNow = () => !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
const hexToRgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const mixRgb = (a, b, k) => a.map((v, i) => Math.round(v + (b[i] - v) * k));
// Story layout: horizontal pinned day on wide screens; vertical list on phones or with reduced motion
const storyFlat = () => !!(window.matchMedia && window.matchMedia('(max-width: 767px), (prefers-reduced-motion: reduce)').matches);
// Phone width only: the day section falls back to a vertical scroll list here; wider screens auto-advance the carousel.
const dayMobile = () => !!(window.matchMedia && window.matchMedia('(max-width: 767px)').matches);
// Transparent cut-outs (PNG) are shown whole; the SVG product illustrations fill the photo box like a photo.
const isCut = src => !/^data:image\/svg/i.test(src) && /^data:|\.png($|\?)/i.test(src);

class Component extends DCLogic {
  vid = React.createRef();
  state = { igI: 0, igHold: true, hy: 0, hx: 0, hyM: 0, hon: false, need: 1, heroIn: false, sound: false, tab: 'All', sel: null, cart: (window.CafeApi && window.CafeApi.cartGet ? window.CafeApi.cartGet() : {}), checkout: false, resume: null, full: false, hist: false,
    menu: null, menuErr: '', refs: [], hList: null, hErr: '', hLoading: false, hOpen: {}, hFlash: {}, hDot: false, rates: {}, findCode: '', findPhone: '', findMsg: '', findBusy: false, toast: null, pick: {}, pickNote: {}, optEdit: null, vAdd: {}, vAddBusy: {} };
  rail = React.createRef();
  careVid = React.createRef();
  day = React.createRef(); dayStage = React.createRef(); dayTrack = React.createRef(); dayHand = React.createRef(); dayMin = React.createRef(); dayTime = React.createRef(); dayTime2 = React.createRef(); progBar = React.createRef();
  // ---- landing story (CH 03 'A day, fueled' + chapter navigation) ----
  storyTick() {
    const cfg = SC(), stops = cfg.stops, n = stops.length;
    const H = document.documentElement, max = Math.max(1, H.scrollHeight - innerHeight);
    if (this.progBar.current) this.progBar.current.style.transform = 'scaleX(' + clamp01(scrollY / max) + ')';
    // active chapter + one 'story_chapter_view' per chapter per session (>= 50% on screen)
    let ch = 0;
    (this._chs || []).forEach((c, i) => {
      const el = document.getElementById(c.el); if (!el) return;
      const r = el.getBoundingClientRect();
      if (r.top <= innerHeight * 0.45) ch = i;
      const vis = Math.min(r.bottom, innerHeight) - Math.max(r.top, 0);
      if (vis >= Math.min(r.height, innerHeight) * 0.5) { window.trackOnce && window.trackOnce('ch:' + c.id, 'story_chapter_view', { chapter: c.id, index: cfg.chapters.indexOf(c) + 1 }); if (c.el === 'finale') window.trackOnce && window.trackOnce('finale', 'story_finale_view', {}); }
    });
    if (ch !== this.state.ch) this.setState({ ch });
    // CH 05: headline reveals word by word with the scroll; the polaroids close up
    const head = document.querySelector('#care [data-head]');
    if (head) {
      const r = head.getBoundingClientRect(), pr = reduceMotionNow() ? 1 : clamp01((innerHeight * 0.9 - r.top) / (r.height + innerHeight * 0.45));
      const ws = head.querySelectorAll('[data-w]'), n = ws.length;
      ws.forEach((w, i) => { const o = 0.15 + 0.85 * clamp01(pr * (n + 2) - i); if (w._o !== o) { w._o = o; w.style.opacity = o.toFixed(3); } });
    }
    const pol = document.querySelector('#care [data-pol]');
    if (pol) {
      const r = pol.getBoundingClientRect(), pr = reduceMotionNow() ? 1 : clamp01((innerHeight - r.top) / (innerHeight * 0.85));
      [...pol.children].forEach((c, i) => { const d = i - 1; c.style.transform = 'translateX(' + (d * (1 - pr) * 38) + '%) rotate(' + (d * (4 + 10 * (1 - pr))) + 'deg) translateY(' + (Math.abs(d) * 14 * pr) + 'px)'; });
    }
    // CH 03 — a native horizontal scroll carousel on every width (swipe / trackpad / drag / arrows / dots); the
    // clock, sky and active stop follow its scroll position (see daySync).
    const el = this.day.current, stage = this.dayStage.current, track = this.dayTrack.current; if (!el || !stage || !track || !n) return;
    this.daySync();
  }
  // Day carousel: native horizontal scroll drives position on every width. Each stop has a scroll target (its card's
  // left edge at the track's left padding, clamped to the end of the row); the float position between two targets
  // drives the clock / sky / active stop, so a swipe moves the time of day smoothly.
  dayTargets() {
    const track = this.dayTrack.current; if (!track) return [];
    const cards = track.querySelectorAll('[data-stop]'), padL = parseFloat(getComputedStyle(track).paddingLeft) || 0;
    const max = Math.max(0, track.scrollWidth - track.clientWidth);
    return [...cards].map(c => Math.max(0, Math.min(max, c.offsetLeft - padL)));
  }
  daySync() {
    const track = this.dayTrack.current; if (!track) return;
    if (track.style.transform) track.style.transform = '';
    const t = this.dayTargets(), n = t.length; if (!n) return;
    const sl = track.scrollLeft; let pos = 0;
    if (sl >= t[n - 1] - 1) pos = n - 1;
    else for (let i = 0; i < n - 1; i++) { if (sl < t[i + 1]) { const span = t[i + 1] - t[i]; pos = i + (span > 0 ? clamp01((sl - t[i]) / span) : 1); break; } }
    this.applyDay(pos);
  }
  // Scroll the carousel so stop i snaps into view (dots, arrows, keyboard, auto-advance).
  scrollDayTo(i, user) {
    const track = this.dayTrack.current; if (!track) return;
    const t = this.dayTargets(), n = t.length; if (!n) return;
    i = Math.max(0, Math.min(n - 1, i));
    if (user) this._dayUserT = performance.now();
    this._dayAcc = 0;
    track.scrollTo({ left: t[i], behavior: reduceMotionNow() ? 'auto' : 'smooth' });
  }
  dayStep(d) { const n = SC().stops.length, i = this.state.dayI || 0; this.scrollDayTo(Math.max(0, Math.min(n - 1, i + d)), true); }
  // Mouse drag-to-scroll (touch and trackpads scroll natively). Snap is suspended while dragging, then the row
  // settles on the stop in the direction of the drag; a drag never fires the click of the card it started on.
  setupDayDrag() {
    const track = this.dayTrack.current, el = this.day.current; if (!track || !el) return;
    let d = null;
    const down = e => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      d = { x: e.clientX, sl: track.scrollLeft, moved: false, id: e.pointerId, i: this.state.dayI || 0 };
    };
    const move = e => {
      if (!d || e.pointerId !== d.id) return;
      const dx = e.clientX - d.x;
      if (!d.moved && Math.abs(dx) < 6) return;
      if (!d.moved) { d.moved = true; track.style.scrollSnapType = 'none'; track.style.scrollBehavior = 'auto'; track.classList.add('is-drag'); try { track.setPointerCapture(d.id); } catch (er) {} }
      track.scrollLeft = d.sl - dx; e.preventDefault();
    };
    const up = e => {
      if (!d || e.pointerId !== d.id) return;
      const dd = d; d = null;
      if (!dd.moved) return;
      try { track.releasePointerCapture(dd.id); } catch (er) {}
      track.classList.remove('is-drag'); track.style.scrollBehavior = '';
      const dx = e.clientX - dd.x, n = SC().stops.length;
      const to = Math.abs(dx) > 50 ? Math.max(0, Math.min(n - 1, dd.i + (dx < 0 ? 1 : -1))) : dd.i;
      this.scrollDayTo(to, true);
      setTimeout(() => { track.style.scrollSnapType = ''; }, reduceMotionNow() ? 0 : 520);
      this._dayNoClick = performance.now();
    };
    track.addEventListener('pointerdown', down);
    track.addEventListener('pointermove', move);
    track.addEventListener('pointerup', up);
    track.addEventListener('pointercancel', up);
    track.addEventListener('click', e => { if (this._dayNoClick && performance.now() - this._dayNoClick < 80) { e.preventDefault(); e.stopPropagation(); } }, true);
    track.addEventListener('dragstart', e => e.preventDefault());
    // any manual scroll (trackpad swipe, shift+wheel, touch) counts as the visitor taking over from auto-advance
    track.addEventListener('wheel', e => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.shiftKey) this._dayUserT = performance.now(); }, { passive: true });
    track.addEventListener('touchstart', () => { this._dayUserT = performance.now(); }, { passive: true });
    // ← → while focus is inside the section
    el.addEventListener('keydown', e => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      if (e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
      e.preventDefault(); this.dayStep(e.key === 'ArrowRight' ? 1 : -1);
    });
  }
  // Apply one point on the day timeline (pos is a float across the stops): clock, sky, photo parallax, active stop.
  applyDay(pos) {
    const cfg = SC(), stops = cfg.stops, n = stops.length; const stage = this.dayStage.current, track = this.dayTrack.current;
    if (!stage || !track || !n) return;
    track.style.setProperty('--dp', (n > 1 ? pos / (n - 1) : 0).toFixed(4));
    const i = Math.min(n - 2, Math.floor(pos)), f = pos - i, a = stops[Math.max(0, i)], b = stops[Math.min(n - 1, i + 1)] || a;
    const hour = a.hour + (b.hour - a.hour) * (n > 1 ? f : 0);
    const hh = Math.floor(hour), mm = Math.round((hour - hh) * 60 / 5) * 5 % 60;
    const tt = String(hh).padStart(2, '0') + ':' + String(mm).padStart(2, '0');
    if (this.dayTime.current) this.dayTime.current.textContent = tt;
    if (this.dayTime2.current) this.dayTime2.current.textContent = tt;
    if (this.dayHand.current) this.dayHand.current.style.transform = 'rotate(' + ((hour % 12) * 30) + 'deg)';
    if (this.dayMin.current) this.dayMin.current.style.transform = 'rotate(' + ((hour % 1) * 360) + 'deg)';
    const sky = cfg.sky.length ? cfg.sky : ['#f4f4f2'], si = Math.min(sky.length - 2, Math.floor(pos)), sf = pos - si;
    const c = sky.length > 1 ? mixRgb(hexToRgb(sky[Math.max(0, si)]), hexToRgb(sky[Math.max(0, si) + 1]), clamp01(sf)) : hexToRgb(sky[0]);
    stage.style.backgroundColor = 'rgb(' + c.join(',') + ')';
    const dark = (c[0] * 0.3 + c[1] * 0.59 + c[2] * 0.11) < 110;
    if (stage.dataset.dark !== String(dark)) stage.dataset.dark = String(dark);
    const di = Math.round(pos); if (di !== this.state.dayI) this.setState({ dayI: di });
  }
  // Auto-advance on wider screens: each stop dwells, then the row scrolls to the next one and loops back to the
  // morning after the evening stop. It waits while the pointer is over the section, an overlay is open, the tab is
  // hidden, or the visitor scrolled / dragged / tapped the carousel in the last few seconds. Phones never auto-advance.
  dayAutoTick(now) {
    const dt = now - (this._dayPrev || now); this._dayPrev = now;
    const el = this.day.current; if (!el) return;
    if (dayMobile() || reduceMotionNow()) { this._dayAcc = 0; return; }
    const r = el.getBoundingClientRect(), inView = r.top < innerHeight * 0.85 && r.bottom > innerHeight * 0.15;
    if (!inView || this._dayPaused || this.overlayOpen() || document.visibilityState !== 'visible') return;
    if (this._dayUserT && now - this._dayUserT < 12000) { this._dayAcc = 0; return; }
    const n = SC().stops.length; if (n < 2) return;
    this._dayAcc = (this._dayAcc || 0) + dt;
    if (this._dayAcc >= 4200) { const i = this.state.dayI || 0; this.scrollDayTo(i >= n - 1 ? 0 : i + 1, false); }
  }
  // '+ Add' from the story: same cart as the menu, with the product thumbnail flying to the cart bar
  // + Add anywhere (FULL MENU card, story picks, product view): a product with add-ons opens the add-on sheet first
  // (developer 2026-11-30: customize from the menu page too); without add-ons it goes straight into the cup.
  addFlow(m, then) {
    if (!m || !m.available) return;
    // the sheet opens with the defaults chosen: "Add to cart" right away is fine
    if (m.addons && m.addons.length) { this._optThen = then || null; this.setState(s => ({ optFor: m.id, optEdit: null, pick: { ...s.pick, [m.id]: undefined }, pickNote: { ...(s.pickNote || {}), [m.id]: '' } })); return; }
    this.add(m.id, defaultOpts(m)); if (then) then();
  }
  storyAdd(m, chapter, e) {
    if (!m || !m.available) return;
    if (m.addons && m.addons.length) { this.addFlow(m, () => { TRACK('story_add_to_cart', { chapter, item_name: m.name, price: m.price }); this.bumpCart(); }); return; }
    const from = e && e.currentTarget && e.currentTarget.closest('[data-fly]'), img = from && from.querySelector('img');
    this.add(m.id);
    TRACK('story_add_to_cart', { chapter, item_name: m.name, price: m.price });
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const bump = () => this.bumpCart();
    if (!img || reduce || !img.animate) { setTimeout(bump, 60); return; }
    const r = img.getBoundingClientRect(), ghost = img.cloneNode();
    Object.assign(ghost.style, { position: 'fixed', left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px', margin: 0, zIndex: 90, borderRadius: '16px', objectFit: 'cover', pointerEvents: 'none', boxShadow: '0 16px 40px rgba(13,13,13,.25)' });
    document.body.appendChild(ghost);
    requestAnimationFrame(() => {
      const bar = document.querySelector('[data-cartbar]'), t = bar ? bar.getBoundingClientRect() : { left: innerWidth / 2 - 20, top: innerHeight - 60, width: 40, height: 40 };
      const dx = t.left + t.width * 0.18 - r.left - r.width / 2, dy = t.top + t.height / 2 - r.top - r.height / 2;
      ghost.animate([{ transform: 'translate(0,0) scale(1)', opacity: 1 }, { transform: 'translate(' + dx * 0.5 + 'px,' + (dy * 0.5 - 80) + 'px) scale(.6)', opacity: 1, offset: 0.5 }, { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(.18)', opacity: 0.2 }], { duration: 720, easing: 'cubic-bezier(.5,0,.3,1)' }).onfinish = () => { ghost.remove(); bump(); };
    });
  }
  // ---- CH 05 video = the site's music: starts muted, sound on at the first tap/click/key, keeps playing while the
  // visitor scrolls, pauses only while an overlay (menu / order / checkout / history / product) is open or the tab is hidden.
  overlayOpen() { const st = this.state; return !!(st.checkout || st.full || st.hist || st.sel || st.cl || st.os); }
  cVidLive() { return !this.overlayOpen() && document.visibilityState === 'visible'; }
  ctlCareVid() {
    const v = this.careVid.current; if (!v) return;
    if (!v.loop) { v.loop = true; v.playsInline = true; v.setAttribute('playsinline', ''); }
    v.muted = !this.state.cSound;
    if (this.cVidLive()) { if (v.paused) v.play().catch(() => { if (!v.muted) { v.muted = true; this.setState({ cSound: false }); v.play().catch(() => {}); } }); }
    else if (!v.paused) v.pause();
  }
  setupCareVid() { /* Music removed for load performance: the care-section video no longer loads or plays, so no sound/unmute machinery is wired up. */ }
  // ---- CH 04 quiz ----
  quizAnswer(qid, val) {
    const qs = SC().quiz.questions, i = this.state.qi || 0;
    if (this.state.qPick) return;
    if (i === 0) TRACK('quiz_start', {});
    this.setState({ qPick: val });
    setTimeout(() => {
      const qa = { ...(this.state.qa || {}), [qid]: val }, next = i + 1;
      if (next < qs.length) { this.setState({ qa, qi: next, qPick: null }); return; }
      const r = this.quizResult(qa); const ni = SC().needs.indexOf(r.need);
      this.setState({ qa, qi: next, qPick: null, ...(ni >= 0 ? { need: ni } : {}) });
      TRACK('quiz_complete', { result_item: r.items[0] ? r.items[0].name : '' });
    }, reduceMotionNow() ? 0 : 280);
  }
  quizResult(qa) {
    const Q = SC().quiz, ok = x => x && x.available;
    const rule = (Q.rules || []).find(r => Object.keys(r.when || {}).every(k => qa[k] === r.when[k]));
    let items = rule ? this.pickItems(rule.items) : [];
    if (!items.length) items = this.menuAll().filter(m => ok(m) && m.cat === Q.fallbackCategory).slice(0, 3);
    if (!items.length) items = this.menuAll().filter(ok).slice(0, 3);
    return { items: items.slice(0, 3), reason: L(rule && items.length ? rule.reason : Q.fallbackReason), need: rule ? rule.need : null };
  }
  goTo(elId) { const el = document.getElementById(elId); if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - (elId === 'order' ? 90 : 0), behavior: 'smooth' }); }
  // ---- menu (from POS via cafe_get_web_menu) ----
  // Menu is cached in the browser: repeat visits show it (and its photos) instantly, then refresh from the server.
  loadMenu(refresh) {
    this._menuAt = Date.now();
    if (refresh) { API().getMenu(true).then(res => { this.setState({ menu: (res.items || []).map(toItem) }, () => this.cleanCartOptions()); try { localStorage.setItem(MENU_CACHE, JSON.stringify({ at: Date.now(), items: res.items || [] })); } catch (e) {} }).catch(() => {}); return; }
    this.setState({ menuErr: '' });
    if (this.state.menu === null) { try { const c = JSON.parse(localStorage.getItem(MENU_CACHE) || 'null'); if (c && Array.isArray(c.items) && Date.now() - c.at < 7 * 864e5) this.setState({ menu: c.items.map(toItem) }); } catch (e) {} }
    API().getMenu().then(res => { this.setState({ menu: (res.items || []).map(toItem) }, () => this.cleanCartOptions()); try { localStorage.setItem(MENU_CACHE, JSON.stringify({ at: Date.now(), items: res.items || [] })); } catch (e) {} })
      .catch(e => this.setState(s => (s.menu ? {} : { menuErr: e.message || T('home_menu_unavailable') })));
  }
  // Which "A day, fueled" stops have products (recomputed when the menu changes); empty stops are hidden.
  syncStops() {
    const menu = this.state.menu; if (!menu || menu === this._stopsMenu) return; this._stopsMenu = menu;
    const keep = new Set(((window.StoryConfig || {}).stops || []).filter(st => this.pickItems(st.items, 3, st.categories).length > 0));
    stopsVisible = st => keep.has(st);
  }
  // Menu in group order (drinks first); the original order is kept inside a group.
  menuAll() {
    const m = this.state.menu || [];
    if (this._sortedFor !== m) { this._sortedFor = m; this._sorted = m.map((x, i) => [x, i]).sort((a, b) => (catRank(a[0].cat) - catRank(b[0].cat)) || (a[0].cat < b[0].cat ? -1 : a[0].cat > b[0].cat ? 1 : 0) || (a[1] - b[1])).map(p => p[0]); }
    return this._sorted;
  }
  byId(id) { return this.menuAll().find(x => x.id === id); }
  // Landing products are referenced by web menu id ({ id, name } in StoryConfig; name is only a note for editors).
  byRef(r) { const id = r && typeof r === 'object' ? r.id : r; return id ? this.byId(String(id)) || null : null; }
  // Story picks: the products named in the config (by id, in config order), topped up with available products of the
  // section's POS categories (`categories`, POS order). Missing / hidden / sold out products are left out.
  pickItems(refs, n = 3, cats) {
    const got = (refs || []).map(r => this.byRef(r)).filter(x => x && x.available);
    for (const c of cats || []) for (const m of this.menuAll()) { if (got.length >= n) break; if (m.available && m.cat === catOf(c) && !got.includes(m)) got.push(m); }
    return got.slice(0, n);
  }
  price(m) { return m ? m.price : 0; }
  // One product card of the FULL MENU (price, add / stepper, photo).
  card(x) {
    return ({ ...x, cat: I18N.cat(x.cat), nameWrap: String(x.name).replace(/\//g, '/\u200b'), priceFmt: rp(this.price(x)), add: () => this.addFlow(x), soldOut: !x.available, addLabel: !x.available ? T('home_sold_out') : T('home_add'),
        // card stepper: [ − ] qty [ + ] once the item is in the cart (qty = all its lines), "+ Add" otherwise
        qty: this.qtyOf(x.id), noQty: !x.available || !this.qtyOf(x.id), hasQty: !!x.available && this.qtyOf(x.id) > 0, dec: () => this.dec(x.id),
        decLabel: T('home_remove_one', { name: x.name }), incLabel: T('home_add_one', { name: x.name }),
        addStyle: this.addStyle(x.available, false), addStyleSm: this.addStyle(x.available, true), src: this.src(x.imgs[0]), imgStyle: this.imgStyle(this.src(x.imgs[0]), 'cover'), open: () => this.setState({ sel: x.id }) });
  }
  // cart: { [lineKey]: { id, opts, qty } }
  // Every change goes through CafeApi.cartSet (localStorage + 'cart' event); the subscription in componentDidMount
  // puts it back in state, so the menu, story, pop-up and checkout always show the same cart.
  setCart(next) { const c = API().cartSet(next); this.setState({ cart: c }); }
  add(id, opts, note) {
    const m = this.byId(id); if (!m || !m.available) return;
    const o = normOpts(m, opts || []), n = String(note || '').trim().slice(0, 100), k = lineKey(id, o, n), c = this.state.cart;
    this.setCart({ ...c, [k]: { id, opts: o, qty: ((c[k] || {}).qty || 0) + 1, ...(n ? { note: n } : {}) } });
  }
  // − on a menu card: with one line of that item it takes one off; with several customized lines the cart opens so the
  // customer picks which one (spec 2026-11-30 opsi customize per produk).
  dec(id) {
    const c = this.state.cart, keys = Object.keys(c).filter(k => c[k].id === id); if (!keys.length) return;
    if (keys.length > 1) { this.setState(s => ({ checkout: true, sel: null, full: false, optFor: null, mode: s.mode === 'venue' ? null : s.mode })); return; }
    const k = keys[0];
    this.setCart({ ...c, [k]: { ...c[k], qty: c[k].qty - 1 } });
  }
  // A cart line edited from the cart / checkout ("Customize"): same sheet, the line's choices filled in; Save replaces the
  // line, and merges it with an identical one (qty added).
  editLine(key) {
    const l = this.state.cart[key], m = l && this.byId(l.id); if (!m) return;
    this._optThen = null;
    this.setState(s => ({ optFor: m.id, optEdit: key, pick: { ...s.pick, [m.id]: l.opts || [] }, pickNote: { ...(s.pickNote || {}), [m.id]: l.note || '' } }));
  }
  saveLine(key, m) {
    const c = { ...this.state.cart }, old = c[key]; if (!old) return;
    const o = this.selOpts(m), n = String((this.state.pickNote || {})[m.id] || '').trim().slice(0, 100), k = lineKey(m.id, o, n);
    delete c[key];
    c[k] = { id: m.id, opts: o, qty: ((c[k] || {}).qty || 0) + old.qty, ...(n ? { note: n } : {}) };
    this.setCart(c);
  }
  // Cart saved before the options changed (e.g. a smoothie with "less ice"): options the product no longer offers are
  // dropped (lines that become identical merge) and the customer is told once.
  cleanCartOptions() {
    const menu = this.state.menu, c = this.state.cart; if (!menu || !menu.length || !c) return;
    let dropped = false; const next = {};
    Object.keys(c).forEach(k => {
      const l = c[k], m = this.byId(l.id);
      if (!m) { next[k] = l; return; }
      const valid = new Set((m.addons || []).flatMap(g => (g.options || []).filter(o => !o.sold_out).map(o => o.id)));
      const kept = (l.opts || []).filter(id => valid.has(id));
      const o = normOpts(m, kept);
      if (kept.length < (l.opts || []).length || kept.some(id => !o.includes(id))) dropped = true;
      const nk = lineKey(l.id, o, l.note);
      next[nk] = { ...l, opts: o, qty: ((next[nk] || {}).qty || 0) + l.qty };
    });
    if (JSON.stringify(next) !== JSON.stringify(c)) this.setCart(next);
    if (dropped) this.showToast(T('home_cart_opts_updated'));
  }
  // Table QR scanned: remember the table, open FULL MENU right away (never a blank page), then let the backend
  // confirm the token. Invalid → "QR meja tidak valid" and the visitor simply continues as Grab n Go.
  tableScan(token) {
    const A = API(), hours = 4;
    A.tableSessionSet({ token, at: Date.now(), until: Date.now() + hours * 36e5 });
    try { history.replaceState(null, '', '/#menu'); } catch (e) {}
    this.openFullMenu();
    A.tableResolve(token).then(r => {
      if (r && r.ok) {
        const h = Number(r.session_hours) || hours;
        A.tableSessionSet({ token, table_id: r.table_id, code: r.code, label: r.label, at: Date.now(), until: Date.now() + h * 36e5 });
        // the FULL MENU banner "DINE-IN · MEJA 7" shows it (no toast: it would cover the cart / confirm modal)
      } else if (r && r.ok === false) {
        A.tableSessionClear();
        this.showToast(r.error || T('home_table_qr_invalid'));
      }
    }).catch(() => {});  // backend not updated yet: keep the remembered table, the menu still works
  }
  // Fase 3 · counter "QR Claim Order" (#claim/{token}): this phone's paid Grab n Go orders of today, CLAIM sends one to
  // the barista queue. Ordered on another phone → find it by order / queue code + name or WhatsApp number.
  openClaim(token) {
    API().claimPointSet(token);
    this.setState({ cl: { token, phase: 'loading', orders: [], close: '21:00', busy: null, msg: {}, done: null, fCode: '', fWho: '', fBusy: false, fMsg: '', more: false }, full: false, hist: false, sel: null, checkout: false });
    this.loadClaim();
  }
  clSet(patch) { this.setState(s => (s.cl ? { cl: { ...s.cl, ...(typeof patch === 'function' ? patch(s.cl) : patch) } } : null)); }
  loadClaim() {
    const c = this.state.cl; if (!c) return;
    this.clSet({ phase: 'loading', err: '' });
    API().claimMine(c.token, API().getRefs()).then(r => {
      if (!r || r.ok === false) { this.clSet({ phase: 'invalid', err: (r && r.error) || T('home_claim_qr_invalid') }); return; }
      const orders = r.orders || [];
      this.clSet({ phase: 'ok', orders, close: r.close_time || '21:00', more: !orders.length });
    }).catch(() => this.clSet({ phase: 'error', err: T('home_err_load_orders') }));
  }
  claimIt(o) {
    const c = this.state.cl; if (!c || c.busy) return;
    this.clSet(x => ({ busy: o.code, msg: { ...x.msg, [o.code]: '' } }));
    API().claimOrder(c.token, o.code).then(r => {
      if (r && r.ok) { this.clSet({ busy: null, done: r.order }); this.refreshHist(false); return; }
      this.clSet(x => ({ busy: null, msg: { ...x.msg, [o.code]: (r && r.error) || T('home_err_claim') } }));
    }).catch(() => this.clSet(x => ({ busy: null, msg: { ...x.msg, [o.code]: T('home_err_claim_net') } })));
  }
  claimFind() {
    const c = this.state.cl; if (!c || c.fBusy) return;
    if ((c.fCode || '').trim().length < 2 || (c.fWho || '').trim().length < 2) { this.clSet({ fMsg: T('home_claim_fill') }); return; }
    this.clSet({ fBusy: true, fMsg: '' });
    API().claimFind(c.token, c.fCode.trim(), c.fWho.trim()).then(r => {
      if (r && r.ok) { API().addRef({ code: r.code, token: r.token, kind: 'order' }); this.clSet({ fBusy: false, done: r.order }); return; }
      this.clSet({ fBusy: false, fMsg: (r && r.error) || T('home_order_not_found') });
    }).catch(() => this.clSet({ fBusy: false, fMsg: T('home_err_find') }));
  }
  closeClaim(toHist) {
    try { history.replaceState(null, '', location.pathname); } catch (e) {}
    this.setState({ cl: null });
    if (toHist) this.openHist();
  }
  claimVals() {
    const c = this.state.cl, rp = n => 'Rp' + Math.round(Number(n) || 0).toLocaleString('id-ID');
    if (!c) return { clOpen: false };
    const items = o => (o.items || []).map(i => i.qty + '× ' + i.name).join(', ');
    const d = c.done;
    return {
      clOpen: true, clLoading: c.phase === 'loading', clBad: c.phase === 'invalid' || c.phase === 'error', clErr: c.err || '',
      clRetry: c.phase === 'error', clReload: () => this.loadClaim(),
      clOk: c.phase === 'ok' && !d, clDone: !!d,
      clClose: () => this.closeClaim(false), clToHist: () => this.closeClaim(true),
      clUntil: T('home_claim_until', { time: c.close || '21:00' }),
      clHasOrders: !!(c.orders || []).length, clNone: !(c.orders || []).length,
      clOrders: (c.orders || []).map(o => {
        const busy = c.busy === o.code, can = !!o.claimable;
        return { key: o.code, code: o.queue_code ? '#' + o.queue_code : o.code, sub: o.queue_code ? o.code : '', name: o.customer_name || '-', items: items(o), total: rp(o.total),
          can, reason: can ? '' : (o.reason || ''), msg: (c.msg || {})[o.code] || '', hasMsg: !!(c.msg || {})[o.code],
          btn: busy ? T('home_processing') : T('home_claim_btn', { code: o.queue_code ? '#' + o.queue_code : '' }).trim(), go: () => this.claimIt(o),
          btnStyle: { all: 'unset', cursor: can && !busy ? 'pointer' : 'default', boxSizing: 'border-box', width: '100%', minHeight: 52, padding: '0 18px', borderRadius: 999, display: 'flex', alignItems: 'center', justifyContent: 'center', background: can ? '#e30a2e' : 'rgba(13,13,13,.12)', color: can ? '#fff' : 'rgba(13,13,13,.45)', fontFamily: "'Barlow Condensed',sans-serif", fontWeight: 800, fontSize: 20, textTransform: 'uppercase', letterSpacing: '.03em', opacity: busy ? .7 : 1 } };
      }),
      clMore: !!c.more, clToggleMore: () => this.clSet(x => ({ more: !x.more })), clMoreLabel: c.more ? T('home_close_lc') : T('home_claim_other_phone'),
      clFCode: c.fCode || '', clFWho: c.fWho || '', clFMsg: c.fMsg || '', clFBusy: !!c.fBusy,
      clSetFCode: e => this.clSet({ fCode: e.target.value }), clSetFWho: e => this.clSet({ fWho: e.target.value }),
      clFind: () => this.claimFind(), clFindLabel: c.fBusy ? T('home_searching') : T('home_find_claim'),
      clDoneCode: d ? (d.queue_code ? '#' + d.queue_code : d.code) : '', clDoneSub: d && d.queue_code ? d.code : '',
      clDoneName: d ? d.customer_name || '' : '', clDoneItems: d ? items(d) : '',
    };
  }
  // FULL MENU: View Menu / Full menu / #menu / #order all open it on the "All" tab.
  openFullMenu() { this.setState({ full: true, hist: false, sel: null, tab: 'All' }); setTimeout(() => this.hintTabs(true), 450); }
  // Category chips are one scrollable row: fade + "›" while more chips are to the right, hidden at the end / when all fit.
  // nudge = a one-time small slide when the FULL MENU opens, so it reads as scrollable.
  // Chip rows wider than the screen (homepage, FULL MENU, product viewer): fade + › button while chips sit off screen.
  hintTabs(nudge, scope) {
    document.querySelectorAll(scope || '.fx-tabs-wrap').forEach(w => {
      const row = w.querySelector('.fx-tabs, .fx-vtabs'); if (!row) return;
      const update = () => { w.classList.toggle('fx-no-more', row.scrollLeft + row.clientWidth >= row.scrollWidth - 48); w.classList.toggle('fx-scrolled', row.scrollLeft > 8); };
      if (!row.__fxHint) { row.__fxHint = true; row.addEventListener('scroll', update, { passive: true }); window.addEventListener('resize', update); }
      update();
      if (nudge && !w.classList.contains('fx-no-more') && !reduceMotionNow()) { row.classList.remove('fx-nudge'); void row.offsetWidth; row.classList.add('fx-nudge'); setTimeout(() => row.classList.remove('fx-nudge'), 1000); }
    });
  }
  qtyOf(id) { return Object.values(this.state.cart).filter(l => l.id === id).reduce((a, l) => a + l.qty, 0); }
  selOpts(m) { const p = this.state.pick[m.id]; return normOpts(m, p || []); }
  // One option per group; tapping the chosen option of an optional group (Extra Shot) removes it again.
  pickOpt(m, g, optId) {
    const sel = this.selOpts(m), cur = sel.filter(id => !(g.options || []).some(o => o.id === id));
    const next = g.optional && sel.includes(optId) ? cur : cur.concat([optId]);
    this.setState(s => ({ pick: { ...s.pick, [m.id]: normOpts(m, next) } }));
  }
  // ---------- order status page (#order/{CODE}) ----------
  // Full-screen page per order, opened after payment, from History / the active-order bar, a notification or the QR on
  // the customer receipt (cafe.20fit.id/#order/{CODE}). Data only with the order's token saved on this phone (refs).
  osToken(code) { const open = API().payOpenGet(); return API().tokenFor(code) || (open && open.code === code ? open.token : null); }
  openStatus(code, paid) {
    code = String(code || '').toUpperCase(); if (!code) return;
    const same = this.state.os && this.state.os.code === code;
    const h = this.state.hList || [], known = h.find(x => x.code === code) || null;
    // the History entry (if any) shows at once while the live order loads; never a stale "waiting for payment" one
    const show = known && known.kind !== 'venue' && !paid && known.status !== 'pending_payment' ? known : null;
    this.setState(s => ({ os: same ? { ...s.os, paid: s.os.paid || !!paid } : { code, o: show, loading: true, paid: !!paid }, checkout: false, resume: null, full: false, sel: null, optFor: null, cl: null, findCode: same ? s.findCode : code, findMsg: '' }));
    this.osLive(code);
  }
  osLive(code) {
    this.osStop();
    const token = this.osToken(code);
    if (!token) { this.setState(s => (s.os && s.os.code === code ? { os: { ...s.os, loading: false, missing: true } } : null)); return; }
    // notifications already allowed: "ready" also as Web Push for this order (tab / browser closed)
    if (window.OrderNotify && window.OrderNotify.pushSubscribe) window.OrderNotify.pushSubscribe(code, token, API().orderLang({ code }));
    this.setState(s => (s.os && s.os.code === code ? { os: { ...s.os, missing: false } } : null));
    // realtime per order (shared channel, CafeApi.watch) + polling: every 5 s while the tab is visible, every 15 s
    // while hidden (READY still arrives in the background); right away when the tab comes back or the connection returns.
    this._osUnwatch = API().watch(token, () => this.osFetch());
    let n = 0;
    this._osPoll = setInterval(() => {
      n++; const os = this.state.os; if (!os) return;
      const fin = !!os.o && !API().isCurrent(os.o);
      if (document.visibilityState === 'visible') { if (!fin || n % 6 === 0) this.osFetch(); }
      else if (!fin && n % 3 === 0) this.osFetch();
    }, 5000);
    this._osVis = () => { if (document.visibilityState === 'visible') this.osFetch(); };
    this._osOnline = () => this.osFetch();
    document.addEventListener('visibilitychange', this._osVis); window.addEventListener('online', this._osOnline); window.addEventListener('focus', this._osVis);
    this.osFetch();
  }
  osStop() {
    this._osUnwatch && this._osUnwatch(); this._osUnwatch = null; clearInterval(this._osPoll);
    if (this._osVis) { document.removeEventListener('visibilitychange', this._osVis); window.removeEventListener('online', this._osOnline); window.removeEventListener('focus', this._osVis); this._osVis = null; }
  }
  osFetch() {
    const os = this.state.os; if (!os) return;
    if (os.demo) { this.seeOrder(os.o); return; }  // the pretend order: same READY handling as a fetched one
    const code = os.code, token = this.osToken(code); if (!token) return;
    if (this._osBusy) { this._osAgain = true; return; }
    this._osBusy = true;
    API().getOrderFull(code, token).then(o => {
      this._osBusy = false;
      if (!this.state.os || this.state.os.code !== code) return;
      if (o && o.kind !== 'venue') {
        this.setState(s => ({ os: { ...s.os, o, loading: false, offline: false, notFound: false, at: Date.now() } }));
        this.patchHist(o); this.seeOrder(o);
      } else if (o) { this.closeStatus(false, true); this.openHist(); return; }  // a venue booking: History shows it
      else this.setState(s => ({ os: { ...s.os, loading: false, notFound: true } }));
      if (this._osAgain) { this._osAgain = false; this.osFetch(); }
    }).catch(e => {
      this._osBusy = false; this._osAgain = false;
      if (!this.state.os || this.state.os.code !== code) return;
      const nf = /tidak ditemukan|not found/i.test((e && e.message) || '');
      this.setState(s => ({ os: { ...s.os, loading: false, notFound: nf && !s.os.o, offline: !nf } }));
    });
  }
  // ✕ / Back to home: back in the browser history when the page put #order/{CODE} there (the entry below is the site),
  // else just clean the URL. noBack: replace the URL instead (a new overlay opens right after).
  closeStatus(home, noBack) {
    this.osStop(); clearTimeout(this._demoT);
    if (window.OrderNotify) { window.OrderNotify.blinkStop(); window.OrderNotify.stopRing(); }
    if (/^#ready-demo/.test(location.hash || '')) { try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {} this._lastHash = ''; }
    this.setState(s => ({ os: null, ...(home ? { hist: false, full: false } : {}) }));
    if (!/^#order\//.test(location.hash || '')) return;
    if (!noBack && this._osBack && history.length > 1) { this._osBack = false; try { history.back(); } catch (e) {} return; }
    this._osBack = false; this._lastHash = '';
    try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {}
  }
  // From the checkout once the payment is received: close FULL MENU, cart and checkout, empty the cart and show the
  // order status page. replaceState keeps the history at [page before the cart, #order/{CODE}]: Back → homepage.
  orderPaid(p) {
    if (!p || !p.code) return;
    if (p.token) API().addRef({ code: p.code, token: p.token });
    API().cartSet({}); API().payOpenClear(p.code);
    try { history.replaceState(null, '', location.pathname + location.search + '#order/' + p.code); } catch (e) {}
    this._lastHash = '#order/' + p.code; this._osBack = true;
    this.setState({ checkout: false, resume: null, full: false, hist: false, sel: null, optFor: null, cl: null, cart: {} });
    this.openStatus(p.code, true);
    this.refreshHist(false);
  }
  goStatus(code) { if (!code) return; this._osBack = true; location.hash = '#order/' + code; }
  // keep Purchase History / the active-order bar in step with what the status page just fetched
  patchHist(o) {
    const h = this.state.hList; if (!h || !o) return;
    const i = h.findIndex(x => x.code === o.code); if (i < 0) return;
    const prev = h[i]; if (prev.status === o.status && prev.queue_code === o.queue_code && prev.updated_at === o.updated_at) return;
    const next = h.slice(); next[i] = { ...prev, ...o }; this.setState({ hList: next });
  }
  // READY (brief 2026-12-02 + developer "looping sampai customer benar-benar ambil"): the phone rings — a ding with a
  // vibration (Android), again every few seconds — as long as the order is READY; it stops when the order is picked up
  // (completed) or cancelled. "Got it" pauses it for a minute. The browser notification and the blinking tab title only
  // once per order (OrderNotify.markNotified). Orders that were ready hours ago are only marked.
  seeOrder(o) {
    const N = window.OrderNotify; if (!N || !o || o.kind === 'venue') return;
    if (o.status !== 'ready') { if (N.ringing() === o.code) N.stopRing(); return; }  // picked up / cancelled → quiet
    // when it became READY: the timeline entry (the barista's READY step does not touch updated_at, so an order placed
    // hours earlier looked "old" and never rang — developer 2026-12-02), else ready_at / status_changed_at / updated_at
    const rt = (o.timeline || []).filter(t => t && t.to === 'ready').pop();
    const at = Date.parse((rt && rt.at) || o.ready_at || o.status_changed_at || o.updated_at || o.created_at || '') || Date.now(), fresh = Date.now() - at <= 3 * 36e5;
    const L = API().orderLang(o), code = o.queue_code ? '#' + o.queue_code : o.code;
    if (!N.isNotified(o.code)) {
      N.markNotified(o.code);
      if (fresh) { if (N.hidden()) N.blinkStart(T('os_title_ready', null, L)); N.showReady(o.code, T('os_notif_title', { code }, L), T('os_notif_body', null, L)); }
    }
    this._rang = this._rang || {};
    if (!fresh || N.isAcked(o.code) || N.ringing() === o.code) return;
    // the READY block (animation, text, Got it) into view on the status page of this order (once per visit of the tab)
    if (!this._rang[o.code] && this.state.os && this.state.os.code === o.code) setTimeout(() => { const el = document.querySelector('.fx-os-stage'); if (el && el.scrollIntoView) el.scrollIntoView({ block: 'start', behavior: reduceMotionNow() ? 'auto' : 'smooth' }); }, 120);
    this._rang[o.code] = true;
    N.ring(o.code).then(r => { if (r && r.sound === 'blocked') this.setState({ osBlocked: o.code }); });
  }
  // Got it / I'm on my way: dings + vibration stop and never come back for this order.
  osAck(code) { const N = window.OrderNotify; if (N) { N.ack(code); N.blinkStop(); } this.setState({ osAcked: code, osBlocked: null }); }
  // "Tap to turn on sound": the tap unlocks the audio, then the ding plays (READY not acknowledged yet) or a short test ding.
  osTapSound(o) {
    const N = window.OrderNotify; if (!N) return;
    const ready = o && o.status === 'ready' && !N.isAcked(o.code);
    (ready ? N.tapSound(o.code) : N.unlock().then(ok => { if (ok && !N.muted()) N.chime(); return { sound: ok ? 'played' : 'blocked' }; }))
      .then(r => this.setState({ osBlocked: r && r.sound === 'blocked' ? (o ? o.code : null) : null, osSnd: Date.now() }));
  }
  // Screen Wake Lock while the customer waits on the status page (paid … ready until "Got it"); released otherwise.
  osWake() {
    const N = window.OrderNotify; if (!N) return;
    const os = this.state.os, o = os && os.o, g = o ? osStage(o) : '';
    const want = !!(o && document.visibilityState === 'visible' && ['paid', 'claim', 'queue', 'making', 'ready'].includes(g));
    if (want !== !!this._wl) { this._wl = want; if (want) N.wakeOn(); else N.wakeOff(); }
  }
  // cafe.20fit.id/#ready-demo (or #ready-demo/{seconds}/{pickup seconds}): the status page with a pretend order (nothing
  // is ordered, no server call) that turns READY after 12 s and is picked up 60 s later, to check the sound, vibration,
  // notification and animation on a real phone.
  openReadyDemo(sec, pickupSec) {
    const now = new Date().toISOString(), code = 'DEMO-' + Math.random().toString(36).slice(2, 7).toUpperCase();
    const o = { kind: 'order', code, demo: true, type: 'pickup', order_origin: 'grab', status: 'preparing', payment_status: 'paid', payment_method: 'qris', is_open: true, queue_code: 'A23',
      customer_name: 'Demo', created_at: now, updated_at: now, paid_at: now, queued_at: now, total: 38000, items: [{ name: 'Iced Latte', qty: 1, price: 38000, subtotal: 38000, options: null }], timeline: [{ to: 'received', at: now }, { to: 'preparing', at: now }] };
    this.osStop(); clearTimeout(this._demoT);
    this.setState({ os: { code, o, demo: true, loading: false, at: Date.now() }, checkout: false, full: false, hist: false, sel: null, optFor: null, cl: null });
    this._demoT = setTimeout(() => {
      const os = this.state.os; if (!os || os.code !== code) return;
      const r = { ...os.o, status: 'ready', updated_at: new Date().toISOString(), timeline: os.o.timeline.concat([{ to: 'ready', at: new Date().toISOString() }]) };
      this.setState({ os: { ...os, o: r, at: Date.now() } }); this.seeOrder(r);
      // the pretend barista hands it over (COMPLETE) after pickupSec: the ringing stops
      this._demoT = setTimeout(() => {
        const cur = this.state.os; if (!cur || cur.code !== code) return;
        const d = { ...cur.o, status: 'completed', updated_at: new Date().toISOString(), timeline: cur.o.timeline.concat([{ to: 'completed', at: new Date().toISOString() }]) };
        this.setState({ os: { ...cur, o: d, at: Date.now() } }); this.seeOrder(d);
      }, (pickupSec || 60) * 1000);
    }, (sec || 12) * 1000);
  }
  // "Order again": the same items (and add-ons when they still exist) at the CURRENT web menu prices; items no longer
  // on the menu or sold out are skipped with a short note. Then the cart opens.
  reorder(o) {
    if (!o) return;
    const byName = n => this.menuAll().find(m => String(m.name).trim().toLowerCase() === String(n || '').trim().toLowerCase()) || null;
    const c = { ...this.state.cart }; let added = 0; const skipped = [];
    (o.items || []).forEach(it => {
      const m = byName(it.name);
      if (!m || !m.available) { skipped.push(it.name); return; }
      const opts = defaultOpts(m), want = it.options || {};
      (m.addons || []).forEach(g => { const v = want[g.group]; const op = v != null ? (g.options || []).find(x => x.label === v) : null;
        if (op) { const keep = opts.filter(id => !(g.options || []).some(x => x.id === id)); opts.length = 0; keep.concat([op.id]).forEach(id => opts.push(id)); } });
      const o = normOpts(m, opts), note = String(want.Note || '').trim().slice(0, 100), k = lineKey(m.id, o, note), q = Math.max(1, Number(it.qty) || 1);
      c[k] = { id: m.id, opts: o, qty: ((c[k] || {}).qty || 0) + q, ...(note ? { note } : {}) }; added += q;
    });
    if (!added) { this.showToast(T('os_reorder_none')); return; }
    this.setCart(c);
    if (skipped.length) this.showToast(T('os_reorder_skipped', { items: skipped.join(', ') }));
    if (this.state.os) this.closeStatus(false, true);
    this.setState({ hist: false, full: false, sel: null, checkout: true, mode: 'grab', resume: null });
  }
  // unpaid order, payment still open → its payment page again
  osPay(code, token) { API().payOpenSet({ code, token }); this.closeStatus(false, true); this.setState({ resume: { code, token }, checkout: true, mode: 'grab' }); }
  osLang(o) { return this._osLangPicked ? I18N.lang() : API().orderLang(o || { code: this.state.os && this.state.os.code }); }
  // DINE-IN · TABLE 7 / PICKUP (table label from the backend is "Meja 7": "Table 7" in English)
  typeLabel(o, L) {
    if (!o) return '';
    if (o.kind === 'venue') return T('home_kind_venue', null, L);
    if (o.type === 'pickup' && o.order_origin === 'table') return o.table_label ? T('os_type_table', { table: tableIn(o.table_label, L) }, L) : T('os_type_dine', null, L);
    if (o.type === 'pickup') return T('os_type_pickup', null, L);
    return API().KIND[o.type] || '';
  }
  osStageLabel(o, L) { const g = osStage(o); return g === 'pay' ? T('api_wait_pay', null, L) : T('os_step_' + ({ paid: 'paid', claim: 'claim', queue: 'queue', making: 'making', ready: 'ready', done: 'done' }[g] || 'paid'), null, L); }
  osView() {
    const os = this.state.os; if (!os) return null;
    const h = React.createElement, A = API(), N = window.OrderNotify, o = os.o, L = this.osLang(o), x = (k, v) => T(k, v, L);
    const mono = { fontFamily: "'JetBrains Mono',monospace" }, cond = { fontFamily: "'Barlow Condensed',sans-serif", fontWeight: 800, textTransform: 'uppercase' };
    const card = { boxSizing: 'border-box', background: '#fff', borderRadius: 24, border: '1px solid rgba(13,13,13,.08)', padding: 18, display: 'flex', flexDirection: 'column', gap: 12, minWidth: 0 };
    const btn = (label, onClick, kind, key) => h('button', { key: key || label, type: 'button', onClick, className: 'fx-os-btn', style: { all: 'unset', boxSizing: 'border-box', cursor: 'pointer', flex: '1 1 160px', minHeight: 50, padding: '0 20px', borderRadius: 999, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', ...cond, fontSize: 18, letterSpacing: '.04em',
      background: kind === 'ghost' ? '#fff' : kind === 'dark' ? '#0d0d0d' : '#e30a2e', color: kind === 'ghost' ? '#0d0d0d' : '#fff', border: kind === 'ghost' ? '1px solid rgba(13,13,13,.2)' : 'none', boxShadow: kind ? 'none' : '0 10px 24px rgba(227,10,46,.28)' } }, label);
    const home = () => this.closeStatus(true);
    const langB = on => ({ ...this.langBtn(on), height: 32, minWidth: 36 });
    const pickLang = l => { this._osLangPicked = true; I18N.set(l); this.setState({ lang: l }); };
    const top = h('div', { key: 'top', style: { position: 'sticky', top: 0, zIndex: 3, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, padding: '12px 16px', background: 'rgba(244,244,242,.9)', backdropFilter: 'blur(18px) saturate(180%)', WebkitBackdropFilter: 'blur(18px) saturate(180%)', borderBottom: '1px solid rgba(13,13,13,.06)' } },
      h('button', { type: 'button', onClick: home, 'aria-label': x('os_back_home'), style: { all: 'unset', cursor: 'pointer', boxSizing: 'border-box', minHeight: 44, padding: '0 16px 0 12px', borderRadius: 999, display: 'inline-flex', alignItems: 'center', gap: 6, background: '#0d0d0d', color: '#fff', ...cond, fontSize: 16, letterSpacing: '.04em', flexShrink: 0 } }, h('span', { 'aria-hidden': true, style: { fontSize: 20, lineHeight: 1 } }, '‹'), x('os_home')),
      h('div', { style: { ...mono, fontSize: 11, letterSpacing: '.16em', textTransform: 'uppercase', color: '#5a5a5a', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', minWidth: 0 } }, x('os_kicker')),
      h('div', { role: 'group', 'aria-label': x('home_language'), style: { display: 'inline-flex', alignItems: 'center', gap: 2, padding: 3, borderRadius: 999, background: 'rgba(13,13,13,.07)', flexShrink: 0 } },
        h('button', { type: 'button', onClick: () => pickLang('en'), 'aria-pressed': L === 'en', 'aria-label': 'English', style: langB(L === 'en') }, 'EN'),
        h('button', { type: 'button', onClick: () => pickLang('id'), 'aria-pressed': L === 'id', 'aria-label': 'Bahasa Indonesia', style: langB(L === 'id') }, 'ID')));
    const wrap = kids => h('div', { 'data-screen-label': 'Order status', role: 'dialog', 'aria-modal': 'true', 'aria-label': x('os_kicker'), className: 'fx-os', style: { position: 'fixed', inset: 0, zIndex: 82, overflowY: 'auto', WebkitOverflowScrolling: 'touch', background: 'radial-gradient(900px 600px at 90% 0%, rgba(227,10,46,.14), transparent 60%), #f4f4f2', fontFamily: 'Manrope,sans-serif', color: '#0d0d0d', animation: 'pFade .25s ease' } },
      h('style', { key: 'css' }, OS_CSS), top,
      h('div', { key: 'body', style: { boxSizing: 'border-box', maxWidth: 560, margin: '0 auto', padding: '16px 16px calc(48px + env(safe-area-inset-bottom))', display: 'flex', flexDirection: 'column', gap: 14 } }, kids));

    // ---- no token on this phone / unknown order: never any order data ----
    if (os.missing || (os.notFound && !o)) {
      const inp = (val, on, ph, extra) => h('input', { value: val, onChange: on, placeholder: ph, style: { font: 'inherit', fontSize: 16, padding: 14, borderRadius: 16, border: '1px solid rgba(13,13,13,.14)', background: '#fff', outlineColor: '#e30a2e', minWidth: 0, boxSizing: 'border-box', width: '100%' }, ...(extra || {}) });
      return wrap([h('div', { key: 'nf', role: 'alert', style: { ...card, alignItems: 'stretch', textAlign: 'center', padding: 24 } },
        h('div', { 'aria-hidden': true, style: { alignSelf: 'center', width: 64, height: 64, borderRadius: '50%', background: '#f1f0ed', display: 'grid', placeItems: 'center', ...cond, fontSize: 34, color: '#8a8a8a' } }, '?'),
        h('div', { style: { ...cond, fontSize: 30, lineHeight: 1 } }, x('os_nf_title')),
        h('div', { style: { fontSize: 15, lineHeight: 1.5, color: '#3a3a3a' } }, x('os_nf_body', { code: os.code })),
        h('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))', gap: 10, textAlign: 'left' } },
          inp(this.state.findCode, e => this.setState({ findCode: e.target.value }), x('home_order_code_e_g_20f'), { autoCapitalize: 'characters', 'aria-label': x('co_order_code') }),
          inp(this.state.findPhone, e => this.setState({ findPhone: e.target.value }), x('home_whatsapp_number'), { type: 'tel', inputMode: 'tel', 'aria-label': x('home_whatsapp_number') })),
        this.state.findMsg ? h('div', { style: { fontSize: 13, color: '#e30a2e' } }, this.state.findMsg) : null,
        h('div', { style: { display: 'flex', gap: 10, flexWrap: 'wrap' } },
          btn(this.state.findBusy ? x('home_searching') : x('os_find'), () => !this.state.findBusy && this.findOrder(), '', 'f'),
          btn(x('os_view_menu'), () => { this.closeStatus(false, true); this.openFullMenu(); }, 'ghost', 'm')))]);
    }
    if (!o) return wrap([h('div', { key: 's1', className: 'fx-os-sk', style: { height: 190, borderRadius: 28, background: '#e7e6e3' } }), h('div', { key: 's2', className: 'fx-os-sk', style: { height: 260, borderRadius: 24, background: '#ecebe8' } })]);

    const st = A.status({ ...o, language: L }), g = osStage(o), table = o.order_origin === 'table', cur = A.isCurrent(o);
    const qcode = o.queue_code ? '#' + o.queue_code : o.code, paidOk = o.payment_status === 'paid';
    const items = o.items || [], nItems = items.reduce((a, i) => a + (Number(i.qty) || 0), 0);
    const menu = this.state.menu || [], isFood = n => FOOD_RE.test(n || '') || menu.some(m => m.name === n && /food|makanan|pastry|bakery/i.test(m.cat || ''));
    const food = items.some(i => isFood(i.name)), drink = (items.find(i => !isFood(i.name)) || {}).name || 'Latte';
    const art = mode => h('div', { key: 'art', role: 'img', 'aria-label': mode === 'making' ? x('os_making_t') : x('os_queue_t'), className: 'fx-os-art', style: { width: 'min(240px, 64vw)', aspectRatio: '1', alignSelf: 'center' }, dangerouslySetInnerHTML: { __html: orderArt(mode, { food, drink }) } });
    const head = (title, sub, color) => [h('div', { key: 'ht', role: 'status', 'aria-live': 'polite', style: { ...cond, fontSize: 34, lineHeight: .95, textAlign: 'center', color: color || '#0d0d0d' } }, title), sub ? h('div', { key: 'hs', style: { fontSize: 15, lineHeight: 1.5, textAlign: 'center', color: '#3a3a3a' } }, sub) : null];
    const muted = N ? N.muted() : true;
    const soundBtn = N && cur && g !== 'pay' ? h('button', { key: 'snd', type: 'button', onClick: () => { N.setMuted(!muted); this.setState({ osMute: !muted }); }, 'aria-pressed': !muted, 'aria-label': muted ? x('os_sound_off') : x('os_sound_on'),
      style: { all: 'unset', cursor: 'pointer', alignSelf: 'flex-end', minHeight: 36, padding: '0 12px', borderRadius: 999, display: 'inline-flex', alignItems: 'center', gap: 6, background: muted ? '#f1f0ed' : '#0d0d0d', color: muted ? '#5a5a5a' : '#fff', ...mono, fontSize: 11, letterSpacing: '.08em', textTransform: 'uppercase' } },
      h('svg', { width: 14, height: 14, viewBox: '0 0 24 24', 'aria-hidden': true, fill: 'none', stroke: 'currentColor', strokeWidth: 2.2, strokeLinecap: 'round', strokeLinejoin: 'round' }, h('path', { d: 'M4 9h4l5-4v14l-5-4H4z' }), muted ? h('path', { d: 'M17 9l5 6M22 9l-5 6' }) : h('path', { d: 'M17 8a5 5 0 0 1 0 8M19.5 5.5a8.5 8.5 0 0 1 0 13' })),
      muted ? x('os_sound_off') : x('os_sound_on')) : null;
    // "Tap to turn on sound": the browser has not allowed sound on this page yet (no tap yet, or the iPhone suspended it in
    // the background). big = the READY version (red, ringing bell); otherwise a compact dark one while waiting.
    const soundTap = big => {
      if (!N || !cur || N.muted() || (big && N.isAcked(o.code))) return null;
      if (N.soundReady() && !(big && this.state.osBlocked === o.code)) return null;
      return h('button', { key: 'tap', type: 'button', onClick: () => this.osTapSound(o), className: 'fx-os-btn fx-os-tap', style: { all: 'unset', boxSizing: 'border-box', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 14, width: '100%', padding: big ? '18px' : '12px 14px', borderRadius: big ? 22 : 16, background: big ? '#e30a2e' : '#0d0d0d', color: '#fff', boxShadow: big ? '0 14px 30px rgba(227,10,46,.3)' : 'none' } },
        h('span', { 'aria-hidden': true, className: big ? 'fx-os-bell' : '', style: { flex: 'none', width: big ? 46 : 34, height: big ? 46 : 34, borderRadius: 14, background: big ? 'rgba(255,255,255,.18)' : '#e30a2e', display: 'grid', placeItems: 'center' } },
          h('svg', { width: big ? 24 : 18, height: big ? 24 : 18, viewBox: '0 0 24 24', fill: 'none', stroke: '#fff', strokeWidth: 2.2, strokeLinecap: 'round', strokeLinejoin: 'round' }, h('path', { d: 'M4 9h4l5-4v14l-5-4H4z' }), h('path', { d: 'M17 8a5 5 0 0 1 0 8M19.5 5.5a8.5 8.5 0 0 1 0 13' }))),
        h('span', { style: { display: 'flex', flexDirection: 'column', gap: 3, minWidth: 0 } },
          h('span', { style: { ...cond, fontSize: big ? 24 : 17, lineHeight: 1, letterSpacing: '.03em' } }, x('os_sound_tap')),
          h('span', { style: { fontSize: big ? 13 : 12, lineHeight: 1.4, color: big ? '#ffe3e7' : '#cfcfcf' } }, x(big ? 'os_sound_tap_ready' : 'os_sound_tap_d'))));
    };
    const rates = (() => { const r = this.state.rates[o.code] || { food: o.rating_food || 0, service: o.rating_service || 0 };
      const row = (key, label) => h('div', { key, style: { display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' } }, h('span', { style: { fontSize: 13, fontWeight: 600, minWidth: 110 } }, label),
        [1, 2, 3, 4, 5].map(n => h('button', { key: n, type: 'button', onClick: () => this.rateOrder(o, key, n), 'aria-label': x('home_rate') + ' ' + n, style: { all: 'unset', cursor: 'pointer', fontSize: 26, lineHeight: 1, padding: '2px', color: n <= (r[key] || 0) ? '#e30a2e' : 'rgba(13,13,13,.18)' } }, '★')));
      return h('div', { key: 'rate', style: { display: 'flex', flexDirection: 'column', gap: 6, paddingTop: 12, borderTop: '1px dashed rgba(13,13,13,.15)' } }, h('div', { style: { ...cond, fontSize: 18 } }, x('os_rate_title')), row('food', x('home_rate_food')), row('service', x('home_rate_service')),
        h('div', { style: { fontSize: 12, color: '#5a5a5a', minHeight: 16 } }, r.err ? r.err : r.saved ? x('home_rate_saved') : (r.food && !r.service) || (!r.food && r.service) ? x('home_rate_both') : '')); })();
    const again = () => this.reorder(o);

    // ---- what happens now (one block per status) ----
    let stage = [];
    if (g === 'claim') {
      stage = [h('div', { key: 'wc', style: { display: 'flex', flexDirection: 'column', gap: 10, padding: 16, borderRadius: 18, background: '#0d0d0d', color: '#fff' } },
        h('div', { style: { display: 'flex', alignItems: 'center', gap: 10 } }, h('span', { className: 'fx-os-pulse', style: { flex: 'none', width: 9, height: 9, borderRadius: '50%', background: '#f5c542', boxShadow: '0 0 0 4px rgba(245,197,66,.3)' } }), h('span', { role: 'status', style: { ...cond, fontSize: 20, letterSpacing: '.03em' } }, x('co_wc_title'))),
        h('ol', { style: { margin: 0, paddingLeft: 20, fontSize: 14, lineHeight: 1.6 } },
          h('li', null, x('co_sudah_sampai_di_20fit_cafe')),
          h('li', null, x('co_scan') + ' ', h('b', null, x('co_qr_claim_order')), ' ' + x('co_di_kasir_dengan_kamera_hp') + ' ', h('b', null, x('co_claim')), '.'),
          h('li', null, x('co_atau_tunjukkan_kode') + ' ', h('b', null, qcode), ' ' + x('co_ke_kasir'))),
        h('div', { style: { ...mono, fontSize: 11, letterSpacing: '.1em', textTransform: 'uppercase', color: '#f5c542' } }, x('co_wc_until', { time: o.close_time || '21:00' }) + ' ' + x('co_pesanan_mulai_dibuat_setelah_claim')))];
    } else if (g === 'queue') {
      const lines = [];
      if (o.orders_ahead != null) lines.push(o.orders_ahead > 0 ? x(o.orders_ahead === 1 ? 'os_ahead_one' : 'os_ahead', { n: o.orders_ahead }) : x('os_ahead_none'));
      if (o.eta_minutes != null && o.eta_minutes > 0) lines.push(x('os_eta', { min: Math.round(o.eta_minutes) }));
      if (!lines.length && o.queued_at) lines.push(x('os_queued_since', { time: A.time(o.queued_at, L) }));
      stage = [art('queue'), ...head(x('os_queue_t'), st.sub), lines.length ? h('div', { key: 'ql', style: { alignSelf: 'center', padding: '8px 14px', borderRadius: 999, background: '#f1f0ed', ...mono, fontSize: 12, letterSpacing: '.06em', textAlign: 'center' } }, lines.join(' · ')) : null, soundTap(false)].filter(Boolean);
    } else if (g === 'making') {
      stage = [art('making'), ...head(x('os_making_t'), x('os_making_d')), soundTap(false)].filter(Boolean);
    } else if (g === 'ready') {
      // READY: the pickup animation + text; the phone says "Pick up your 20FIT order" 3× with the vibration, again every
      // 30 s until the barista hands it over (COMPLETE) — no "Got it" button (developer 2026-12-02)
      stage = [soundTap(true),
        h('div', { key: 'ra', role: 'img', 'aria-label': x('os_ready_art'), className: 'fx-os-in fx-os-ra', style: { width: 'min(300px, 74vw)', aspectRatio: '330 / 280', alignSelf: 'center' }, dangerouslySetInnerHTML: { __html: readyArt(reduceMotionNow()) } }),
        ...head(x('os_ready_t'), x('os_ready_d', { code: qcode }), '#128c4a')
      ].filter(Boolean);
    } else if (g === 'done') {
      stage = [h('div', { key: 'ok', 'aria-hidden': true, style: { alignSelf: 'center', width: 84, height: 84, borderRadius: '50%', background: '#0d0d0d', color: '#fff', display: 'grid', placeItems: 'center', fontSize: 40 } }, '✓'),
        ...head(x('os_done_t'), x('os_done_d')),
        h('div', { key: 'act', style: { display: 'flex', gap: 10, flexWrap: 'wrap' } }, btn(x('co_order_again'), again, '', 'a'), btn(x('os_back_home'), home, 'ghost', 'h'))];
    } else if (g === 'pay') {
      // payment window (admin.20fit.id: unpaid after PAY_WINDOW_MIN = 10 min → cancelled automatically)
      const due = o.created_at ? Date.parse(o.created_at) + PAY_WINDOW_MIN * 60e3 : 0, left = due ? Math.max(0, Math.ceil((due - Date.now()) / 60e3)) : null;
      const dueLine = due ? h('div', { key: 'due', role: 'note', style: { alignSelf: 'center', textAlign: 'center', padding: '8px 14px', borderRadius: 999, background: '#fff6dc', border: '1px solid rgba(245,197,66,.6)', ...mono, fontSize: 12, letterSpacing: '.04em', color: '#6b5200' } },
        left > 0 ? x('os_pay_due', { time: A.time(new Date(due).toISOString(), L), min: left }) : x('os_pay_due_over')) : null;
      stage = [h('div', { key: 'ic', 'aria-hidden': true, style: { alignSelf: 'center', width: 72, height: 72, borderRadius: '50%', background: '#f5c542', display: 'grid', placeItems: 'center', ...cond, fontSize: 30 } }, '…'),
        ...head(st.pill, st.sub), dueLine, left === 0 ? null : h('div', { key: 'act', style: { display: 'flex', gap: 10, flexWrap: 'wrap' } }, btn(x('os_complete_pay'), () => this.osPay(o.code, this.osToken(o.code)), '', 'p'))].filter(Boolean);
    } else if (g === 'paid') {
      stage = [h('div', { key: 'ok', 'aria-hidden': true, className: 'fx-os-tick', style: { alignSelf: 'center', width: 72, height: 72, borderRadius: '50%', background: '#128c4a', color: '#fff', display: 'grid', placeItems: 'center', fontSize: 34 } }, '✓'),
        ...head(st.pill, st.sub)];
    } else {  // cancelled / not claimed / expired / payment failed (texts of the status labels)
      stage = [h('div', { key: 'x', 'aria-hidden': true, style: { alignSelf: 'center', width: 72, height: 72, borderRadius: '50%', background: '#d9d7d2', color: '#3a3a3a', display: 'grid', placeItems: 'center', fontSize: 32 } }, '✕'),
        ...head(st.pill, st.sub || (g === 'payfail' ? x('api_not_paid') : '')),
        h('div', { key: 'act', style: { display: 'flex', gap: 10, flexWrap: 'wrap' } }, btn(x('co_order_again'), again, '', 'a'), btn(x('os_back_home'), home, 'ghost', 'h'))];
    }
    if ((g === 'done' || g === 'ready') && paidOk) stage.push(rates);

    // ---- progress: DINE-IN Paid → In queue → Being made → Ready → Completed; PICKUP adds Waiting for claim ----
    const flow = table ? ['paid', 'queue', 'making', 'ready', 'done'] : ['paid', 'claim', 'queue', 'making', 'ready', 'done'];
    const idx = flow.indexOf(g), tl = o.timeline || [];
    const at = k => { const want = { paid: 'received', making: 'preparing', ready: 'ready', done: 'completed' }[k]; const e = want ? tl.filter(t => t.to === want).pop() : null;
      const iso = e ? e.at : k === 'paid' ? o.paid_at : k === 'queue' ? o.queued_at : null; return iso ? A.time(iso, L) : ''; };
    const stepper = idx < 0 ? null : h('ol', { key: 'steps', 'aria-label': x('os_progress'), style: { ...card, listStyle: 'none', margin: 0, gap: 0, padding: '14px 18px' } }, flow.map((k, i) => {
      const done = i < idx || g === 'done', active = i === idx && g !== 'done', ready = active && k === 'ready', last = i === flow.length - 1;
      return h('li', { key: k, 'aria-current': active ? 'step' : undefined, style: { display: 'flex', gap: 12, alignItems: 'stretch' } },
        h('div', { style: { display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 'none', width: 28 } },
          h('span', { className: active ? 'fx-os-now' : '', style: { width: 28, height: 28, borderRadius: '50%', display: 'grid', placeItems: 'center', fontSize: 13, fontWeight: 700, background: done ? '#e30a2e' : ready ? '#128c4a' : active ? '#0d0d0d' : '#f1f0ed', color: done || active ? '#fff' : '#8a8a8a' } }, done || ready ? '✓' : String(i + 1)),
          last ? null : h('span', { style: { flex: 1, width: 2, minHeight: 12, background: done ? '#e30a2e' : 'rgba(13,13,13,.1)' } })),
        h('div', { style: { display: 'flex', justifyContent: 'space-between', gap: 10, flex: 1, minWidth: 0, padding: '4px 0 ' + (last ? 0 : 12) + 'px' } },
          h('span', { style: { fontWeight: active || done ? 700 : 500, fontSize: 15, color: active ? (ready ? '#128c4a' : '#0d0d0d') : done ? '#0d0d0d' : '#8a8a8a' } }, x('os_step_' + k)),
          h('span', { style: { ...mono, fontSize: 12, color: '#8a8a8a', flex: 'none' } }, done || active ? at(k) : '')));
    }));

    // ---- notifications opt-in (only on that tap: Notification.requestPermission) ----
    const perm = N ? N.permission() : 'unsupported';
    const optIn = N && cur && g !== 'pay' && g !== 'ready' && N.canAsk() ? h('div', { key: 'opt', style: { ...card, flexDirection: 'row', alignItems: 'center', gap: 14, background: '#0d0d0d', color: '#fff', border: 'none' } },
      h('div', { 'aria-hidden': true, style: { flex: 'none', width: 42, height: 42, borderRadius: 14, background: '#e30a2e', display: 'grid', placeItems: 'center' } }, h('svg', { width: 22, height: 22, viewBox: '0 0 24 24', fill: 'none', stroke: '#fff', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' }, h('path', { d: 'M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8' }), h('path', { d: 'M10.3 20a1.9 1.9 0 0 0 3.4 0' }))),
      h('div', { style: { flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 8 } },
        h('div', { style: { ...cond, fontSize: 19, lineHeight: 1.05 } }, x('os_notify_t')),
        h('div', { style: { fontSize: 13, lineHeight: 1.45, color: '#cfcfcf' } }, x('os_notify_d')),
        h('div', { style: { display: 'flex', gap: 8, flexWrap: 'wrap' } },
          h('button', { type: 'button', onClick: () => N.ask().then(() => { this.setState({ osPerm: N.permission() }); if (N.permission() === 'granted' && N.pushSubscribe && !o.demo) N.pushSubscribe(o.code, this.osToken(o.code), API().orderLang({ code: o.code })); }), style: { all: 'unset', cursor: 'pointer', minHeight: 40, padding: '0 16px', borderRadius: 999, display: 'inline-flex', alignItems: 'center', background: '#e30a2e', ...cond, fontSize: 16, letterSpacing: '.04em' } }, x('os_notify_on')),
          h('button', { type: 'button', onClick: () => { N.dismissAsk(); this.setState({ osPerm: 'no' }); }, style: { all: 'unset', cursor: 'pointer', minHeight: 40, padding: '0 12px', display: 'inline-flex', alignItems: 'center', fontSize: 13, color: '#cfcfcf', textDecoration: 'underline' } }, x('os_notify_later'))))) 
      : (N && cur && perm === 'granted' && g !== 'done') ? h('div', { key: 'opt', style: { ...mono, fontSize: 11, letterSpacing: '.08em', textTransform: 'uppercase', color: '#128c4a', textAlign: 'center' } }, '✓ ' + x('os_notify_active')) : null;

    const self = paidOk && cur ? h('div', { key: 'self', role: 'note', style: { display: 'flex', flexDirection: 'column', gap: 6, padding: '16px 18px', borderRadius: 20, background: '#fff4f5', border: '1px solid rgba(227,10,46,.22)', boxSizing: 'border-box', minWidth: 0 } },
      h('div', { style: { ...cond, fontSize: 22, letterSpacing: '.04em', lineHeight: 1, color: '#e30a2e' } }, x('co_self_title')), h('div', { style: { fontSize: 14, lineHeight: 1.5, overflowWrap: 'anywhere' } }, x('co_self_body'))) : null;

    const list = h('div', { key: 'items', style: card },
      h('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 10 } }, h('span', { style: { ...cond, fontSize: 20 } }, x('os_your_order')), h('span', { style: { ...mono, fontSize: 12, color: '#5a5a5a' } }, x(nItems === 1 ? 'os_n_item' : 'os_n_items', { n: nItems }))),
      items.map((i, k) => h('div', { key: k, style: { display: 'flex', justifyContent: 'space-between', gap: 12, fontSize: 14 } }, h('span', { style: { minWidth: 0, overflowWrap: 'anywhere' } }, i.qty + '× ' + i.name, i.options ? h('span', { style: { display: 'block', fontSize: 12, color: '#5a5a5a' } }, A.optionsText(i.options)) : null), h('span', { style: { ...mono, whiteSpace: 'nowrap' } }, rp(i.subtotal)))),
      h('div', { style: { display: 'flex', justifyContent: 'space-between', gap: 12, paddingTop: 12, borderTop: '1px dashed rgba(13,13,13,.15)', alignItems: 'baseline' } },
        h('span', { style: { fontSize: 14, color: '#5a5a5a' } }, x('co_total') + (o.payment_method ? ' · ' + A.methodLabel(o.payment_method, L) : '')), h('span', { style: { ...mono, fontWeight: 700, fontSize: 18 } }, rp(o.total))));

    const live = h('div', { key: 'live', style: { display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, ...mono, fontSize: 11, letterSpacing: '.08em', textTransform: 'uppercase', color: os.offline ? '#e30a2e' : '#8a8a8a' } },
      h('span', { className: os.offline ? '' : 'fx-os-pulse', style: { width: 7, height: 7, borderRadius: '50%', background: os.offline ? '#e30a2e' : cur ? '#128c4a' : '#c9c7c2' } }),
      os.offline ? x('os_offline') : cur ? x('os_live', { time: os.at ? new Date(os.at).toLocaleTimeString(L === 'id' ? 'id-ID' : 'en-GB', { timeZone: 'Asia/Jakarta', hour: '2-digit', minute: '2-digit', second: '2-digit' }) : '' }) : x('os_updated', { time: A.dateTime(o.updated_at, L) }));

    const hero = h('div', { key: 'hero', style: { boxSizing: 'border-box', borderRadius: 28, padding: '20px 20px 22px', background: g === 'ready' ? '#128c4a' : '#0d0d0d', color: '#fff', display: 'flex', flexDirection: 'column', gap: 6, position: 'relative', overflow: 'hidden', transition: 'background .4s' } },
      h('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap' } },
        h('span', { style: { ...mono, fontSize: 12, letterSpacing: '.14em', textTransform: 'uppercase', color: g === 'ready' ? '#fff' : '#ff4d6a', fontWeight: 600 } }, (o.demo ? 'DEMO · ' : '') + this.typeLabel(o, L)),
        h('span', { style: { ...A.pillStyle(st), ...(g === 'ready' ? { background: '#fff', color: '#128c4a' } : {}) } }, st.pill)),
      h('div', { style: { ...mono, fontSize: 11, letterSpacing: '.14em', textTransform: 'uppercase', color: 'rgba(255,255,255,.6)', marginTop: 8 } }, o.queue_code ? x('co_queue_code') : x('co_order_code')),
      h('div', { className: o.queue_code ? 'fx-os-code' : '', style: { ...cond, fontSize: o.queue_code ? 96 : 52, lineHeight: .9, letterSpacing: '.02em', overflowWrap: 'anywhere' } }, qcode),
      h('div', { style: { display: 'flex', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap', fontSize: 14, color: 'rgba(255,255,255,.8)', marginTop: 4 } }, h('span', { style: { fontWeight: 700, color: '#fff', overflowWrap: 'anywhere' } }, o.customer_name || ''), o.queue_code ? h('span', { style: { ...mono, fontSize: 12 } }, o.code) : null));

    return wrap([hero, h('div', { key: 'stage', className: 'fx-os-stage', style: { ...card, padding: '20px 18px', gap: 14, scrollMarginTop: 76 } }, soundBtn, ...stage), optIn, stepper, self, list, live,
      g !== 'done' && !['cancelled', 'unclaimed', 'payfail', 'expired'].includes(g) ? h('button', { key: 'home', type: 'button', onClick: home, style: { all: 'unset', cursor: 'pointer', alignSelf: 'center', minHeight: 44, padding: '0 16px', display: 'inline-flex', alignItems: 'center', fontSize: 14, fontWeight: 700, color: '#5a5a5a', textDecoration: 'underline', textUnderlineOffset: 4 } }, x('os_back_home')) : null]);
  }
  // ---- purchase history (cafe_get_my_orders) ----
  refreshHist(first) {
    const refs = API().getRefs(); this.setState({ refs });
    if (!refs.length) { this.setState({ hList: [], hErr: '', hLoading: false, hDot: false }); this.syncWatch([]); return; }
    if (first) this.setState({ hLoading: true });
    const seq = this._hSeq = (this._hSeq || 0) + 1;
    API().getMyOrders().then(list => {
      if (seq !== this._hSeq) return;
      // queue code (#A23), table / pickup and the table label are not in cafe_get_my_orders: cafe_order_queue_info per
      // order (current orders on every refresh, past orders once per visit).
      const qi = this._qinfo = this._qinfo || {};
      const withQ = () => list.map(o => (qi[o.code] ? API().mergeQueue(o, qi[o.code]) : o));
      const need = list.filter(o => o.kind !== 'venue' && API().tokenFor(o.code) && (API().isCurrent(o) || !qi[o.code])).slice(0, 30);
      this.applyHist(withQ(), !need.length);
      if (need.length) Promise.all(need.map(o => API().queueInfo(o.code, API().tokenFor(o.code)).then(q => { if (q && q.ok) qi[o.code] = q; }).catch(() => {})))
        .then(() => { if (seq === this._hSeq) this.applyHist(withQ(), true); });
    }).catch(e => this.setState({ hErr: e.message || 'error', hLoading: false }));
  }
  applyHist(list, notify) {
    {
      const prev = this.state.hList || [];
      const flash = {};
      list.forEach(o => {
        const p = prev.find(x => x.code === o.code);
        if (p && p.status !== o.status) {
          flash[o.code] = Date.now();
          if (this.state.os && this.state.os.code === o.code) return;  // the status page shows it already
          if (o.status === 'accepted' && o.type === 'pickup') this.showToast(T('home_toast_accepted', { code: o.code }));
          if (o.status === 'ready') this.showToast(T('home_toast_ready', { code: o.code }));
          if (o.status === 'checked_in') this.showToast(T('home_toast_checked_in', { code: o.code }) + (o.checked_in_by ? T('home_by', { name: o.checked_in_by }) : ''));
        }
      });
      if (this.state.hist) API().markSeen(list);
      this.setState(s => ({ hList: list, hErr: '', hLoading: false, hFlash: { ...s.hFlash, ...flash }, hDot: !s.hist && API().hasUnseen(list) }));
      this.syncWatch(list);
      if (notify) list.forEach(o => this.seeOrder(o));
    }
  }
  // realtime per open order (max 20 newest); unsubscribe when closed
  syncWatch(list) {
    this._w = this._w || {};
    const want = {};
    list.filter(o => o.is_open).slice(0, 20).forEach(o => { const t = API().tokenFor(o.code); if (t) want[t] = true; });
    Object.keys(this._w).forEach(t => { if (!want[t]) { this._w[t](); delete this._w[t]; } });
    Object.keys(want).forEach(t => { if (!this._w[t]) this._w[t] = API().watch(t, () => this.queueRefresh()); });
  }
  queueRefresh() { clearTimeout(this._rq); this._rq = setTimeout(() => this.refreshHist(false), 300); }
  showToast(text) { clearTimeout(this._tt); this.setState({ toast: text }); this._tt = setTimeout(() => this.setState({ toast: null }), 6000); }
  openHist(tab) { this.setState({ hist: true, hTab: tab || null, full: false, sel: null, hDot: false }); this.refreshHist(!this.state.hList); }
  rateOrder(o, key, n) {
    const r = { ...(this.state.rates[o.code] || { food: o.rating_food || 0, service: o.rating_service || 0, comment: o.rating_comment || '' }), [key]: n };
    this.setState(s => ({ rates: { ...s.rates, [o.code]: { ...r, saved: false, err: '' } } }));
    if (r.food && r.service) API().rate(o.code, r.food, r.service, r.comment).then(() => this.setState(s => ({ rates: { ...s.rates, [o.code]: { ...r, saved: true } } }))).catch(e => this.setState(s => ({ rates: { ...s.rates, [o.code]: { ...r, err: e.message } } })));
  }
  imAtCafe(o) { API().arrived(o.code).then(() => this.refreshHist(false)).catch(e => this.showToast(e.message)); }
  vAddInc(code, id) { this.setState(s => { const c = { ...(s.vAdd[code] || {}) }; c[id] = (c[id] || 0) + 1; return { vAdd: { ...s.vAdd, [code]: c } }; }); }
  vAddDec(code, id) { this.setState(s => { const c = { ...(s.vAdd[code] || {}) }; c[id] = Math.max(0, (c[id] || 0) - 1); return { vAdd: { ...s.vAdd, [code]: c } }; }); }
  vAddSubmit(o) {
    const cart = this.state.vAdd[o.code] || {};
    const items = Object.keys(cart).filter(id => cart[id] > 0).map(id => ({ menu_id: id, qty: cart[id] }));
    if (!items.length || this.state.vAddBusy[o.code]) return;
    this.setState(s => ({ vAddBusy: { ...s.vAddBusy, [o.code]: true } }));
    const w = window.open('', '_blank'); // open now (user gesture) → point at WhatsApp after
    API().addVenueRefreshment(o.code, null, items).then(res => {
      this.setState(s => ({ vAdd: { ...s.vAdd, [o.code]: {} }, vAddBusy: { ...s.vAddBusy, [o.code]: false } }));
      this.refreshHist(false);
      this.showToast(T('home_addon_sent'));
      const wa = 'https://wa.me/' + String(this.props.waNumber || '6285284200036').replace(/\D/g, '') + '?text=' + encodeURIComponent(T('home_wa_addon', { code: o.code, ref: (res && res.addendum_code) || '' }));
      if (w) w.location.href = wa; else window.open(wa, '_blank', 'noopener');
    }).catch(e => { if (w) w.close(); this.setState(s => ({ vAddBusy: { ...s.vAddBusy, [o.code]: false } })); this.showToast((e && e.message) || T('home_err_addon')); });
  }
  findOrder() {
    this.setState({ findBusy: true, findMsg: '' });
    API().findOrder(this.state.findCode, this.state.findPhone).then(res => {
      if (res && res.error) { this.setState({ findBusy: false, findMsg: res.error }); return; }
      this.setState({ findBusy: false, findCode: '', findPhone: '', findMsg: T('home_order_added') }); this.refreshHist(false);
      if (this.state.os && res && res.code) {
        const c = String(res.code).toUpperCase();
        if (c !== this.state.os.code) { try { history.replaceState(null, '', location.pathname + location.search + '#order/' + c); } catch (e) {} this._lastHash = '#order/' + c; this.openStatus(c); }
        else this.osLive(c);
      }
    }).catch(e => this.setState({ findBusy: false, findMsg: e.message }));
  }
  scrollRail(d) { const r = this.rail.current; if (r) r.scrollBy({ left: d * Math.min(r.clientWidth * 0.8, 600), behavior: 'smooth' }); }

  imgStyle(src, fit) {
    const s = { width: '100%', height: '100%', objectFit: fit, display: 'block', pointerEvents: 'none', userSelect: 'none' };
    if (isCut(src)) { s.objectFit = 'contain'; s.filter = 'drop-shadow(0 24px 30px rgba(13,13,13,.22))'; }
    else { s.objectFit = 'cover'; s.borderRadius = fit === 'contain' ? 28 : 20; if (fit === 'contain') s.boxShadow = '0 24px 50px rgba(13,13,13,.18)'; }
    return s;
  }
  list() { return this.menuAll().filter(m => this.state.tab === 'All' || m.cat === this.state.tab); }
  step(d) { const l = this.list(); if (!l.length) return; const i = l.findIndex(m => m.id === this.state.sel); this.setState({ sel: l[(i + d + l.length) % l.length].id }); }
  scrollMenu(tab) { if (tab) this.setState({ tab }); const el = document.getElementById('menu'); if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 90, behavior: 'smooth' }); }

  src(u) { const n = u.split('/').pop().replace('-scaled.jpg', ''); return (this.state.cut || {})[n] || u; }
  heroSrc() { return this.props.heroVideo || ''; }
  syncVid() {
    const v = this.vid.current, s = this.heroSrc(); if (!v || !s) return;
    if (v.getAttribute('src') !== s) { v.src = s; v.loop = true; v.playsInline = true; v.muted = !this.state.sound; }
    if (v !== this._vEl) { this._vEl = v; if (this._io) this._io.disconnect(); this._io = new IntersectionObserver(es => { this.vidSeen = es[es.length - 1].intersectionRatio >= 0.25; this.ctlVid(); }, { threshold: [0, 0.25, 0.6] }); this._io.observe(v); }
    this.ctlVid();
  }
  // The hero video only plays while it is on screen and nothing (menu, order, checkout, history) covers it,
  // so its music never runs underneath the ordering flow or while scrolling through the menu.
  vidLive() { const st = this.state; return !!this.vidSeen && !st.checkout && !st.full && !st.hist && !st.sel && !st.cl && !st.os && document.visibilityState === 'visible'; }
  ctlVid() { const v = this.vid.current; if (!v) return; v.muted = !this.state.sound; if (this.vidLive()) { if (v.paused) v.play().catch(() => { if (!v.muted) { v.muted = true; this.setState({ sound: false }); v.play().catch(() => {}); } }); } else if (!v.paused) v.pause(); }
  componentDidUpdate() { this.syncVid(); const ov = this.overlayOpen(); if (ov !== this._ov) { this._ov = ov; this.ctlCareVid(); } this.viewTabs(); this.osWake(); }
  // Product viewer filter: on open nudge the chips once (more categories to the right), and keep the chosen chip in view.
  viewTabs() {
    const open = !!this.state.sel, tab = this.state.tab;
    if (!open) { this._vOpen = false; this._vTab = null; return; }
    const first = !this._vOpen; this._vOpen = true;
    if (!first && tab === this._vTab) return;
    this._vTab = tab;
    requestAnimationFrame(() => {
      const row = document.querySelector('.fx-vtabs'), on = row && row.querySelector('[aria-selected="true"]');
      if (row && on && row.scrollWidth > row.clientWidth) {
        const rr = row.getBoundingClientRect(), cr = on.getBoundingClientRect();
        const left = Math.max(0, row.scrollLeft + (cr.left - rr.left) - (rr.width - cr.width) / 2);
        if (Math.abs(left - row.scrollLeft) > 4) row.scrollTo({ left, behavior: first || reduceMotionNow() ? 'auto' : 'smooth' });
      }
      this.hintTabs(false, '.fx-vwrap');
      if (first) setTimeout(() => this.hintTabs(true, '.fx-vwrap'), 600);
    });
  }
  componentDidMount() {
    // EN | ID switch (tools/src/i18n.js): re-render every text on change
    this._onLang = () => this.setState({ lang: I18N.lang() }); window.addEventListener('20fit-lang', this._onLang);
    // back on the tab: a READY order that was not acknowledged rings again (seeOrder on the next fetch); wake lock again
    this._osRe = () => { if (document.visibilityState === 'visible') { this._rang = {}; if (this.state.os && this.state.os.demo) this.osFetch(); } this.osWake(); };
    document.addEventListener('visibilitychange', this._osRe);
    // a tap anywhere unlocked the sound after READY was blocked → ring now (until "Got it")
    this._osSnd = () => {
      const N = window.OrderNotify, b = this.state.osBlocked;
      if (b && N && N.soundReady() && !N.ringing() && !N.isAcked(b)) { this.setState({ osBlocked: null }); N.ring(b); return; }
      this.setState({ osSnd: Date.now() });
    };
    ['20fit-order-sound', '20fit-order-ring', '20fit-order-ack'].forEach(ev => window.addEventListener(ev, this._osSnd));
    // "Got it" pause over: still READY (not picked up) → rings again
    this._osSnooze = () => { if (this.state.os) this.osFetch(); else this.refreshHist(false); };
    window.addEventListener('20fit-order-snooze-end', this._osSnooze);
    // The 3D story's ORDER NOW on a drink opens that product (story.logic.js; id = web menu id)
    this._openProduct = e => { const id = e && e.detail; if (id && (this.state.menu || []).some(x => x.id === id)) this.setState({ sel: id, tab: 'All' }); };
    window.addEventListener('20fit-open-product', this._openProduct);
    this._tabsHintT = setInterval(() => this.hintTabs(false), 1500);
    // A product photo that fails to load (e.g. a POS upload that no longer exists) shows the neutral
    // 20FIT CAFE placeholder instead of a broken-image icon. Capture phase: image errors do not bubble.
    if (!window.__cafeImgFallback) {
      window.__cafeImgFallback = true;
      document.addEventListener('error', e => { const t = e.target; if (t && t.tagName === 'IMG' && !t.dataset.fb && /^https?:/.test(t.currentSrc || t.src || '')) { t.dataset.fb = '1'; t.src = t.alt ? productArt(t.alt, '') : NO_PHOTO; } }, true);
    }
    this.loadMenu();
    // Nothing floats under a fixed bar (developer 2026-12-01: "enggak boleh ada yang stuck kayak begini lagi"): a card marked
    // data-avoid-bar (hero product card, hero badges) fades out while the cart bar / active-order bar covers it, and comes
    // back when there is room. Checked on scroll / resize and a few times a second (bars appear with the cart).
    this._guard = () => {
      if (this._guardRaf) return;
      this._guardRaf = requestAnimationFrame(() => {
        this._guardRaf = 0;
        const bars = [].slice.call(document.querySelectorAll('[data-cartbar],[data-orderbar]')).map(e => e.getBoundingClientRect()).filter(r => r.width > 0 && r.height > 0);
        [].slice.call(document.querySelectorAll('[data-avoid-bar]')).forEach(el => {
          const r = el.getBoundingClientRect(), pad = 12;
          const hit = r.width > 0 && bars.some(b => r.left < b.right + pad && r.right > b.left - pad && r.top < b.bottom + pad && r.bottom > b.top - pad);
          if (el.classList.contains('fx-under-bar') !== hit) el.classList.toggle('fx-under-bar', hit);
        });
      });
    };
    window.addEventListener('scroll', this._guard, { passive: true }); window.addEventListener('resize', this._guard);
    this._guardT = setInterval(this._guard, 400);
    // Changes at the POS (prices, add-ons, Habis) reach an open page without a reload: the menu is fetched again every
    // 5 minutes while the page is visible, and when it comes back after 2 minutes or more in the background.
    this._menuT = setInterval(() => { if (document.visibilityState === 'visible') this.loadMenu(true); }, 5 * 60e3);
    this._menuVis = () => { if (document.visibilityState === 'visible' && Date.now() - (this._menuAt || 0) > 2 * 60e3) this.loadMenu(true); };
    document.addEventListener('visibilitychange', this._menuVis);
    // "Customize" on a cart line in the checkout: the same add-on sheet, opened over the checkout
    this._custom = e => { if (e && e.detail && e.detail.key) this.editLine(e.detail.key); }; window.addEventListener('cafe:customize', this._custom);
    // WhatsApp number for CH 07 comes from the POS web config (same source as checkout)
    setTimeout(() => { const A = API(); A && A.getConfig && A.getConfig().then(c => { if (c && c.wa_number) this.setState({ waCfg: String(c.wa_number) }); }).catch(() => {}); }, 1500);
    this.refreshHist(false);
    // Back from Xendit's payment page (?paid=CODE / ?order=CODE): show the order in Purchase History.
    try {
      const q = new URLSearchParams(location.search), back = q.get('paid') || q.get('order');
      if (back) { history.replaceState(null, '', location.pathname + location.hash); setTimeout(() => this.openHist(), 300); if (q.get('paid')) this.showToast(T('home_toast_paid', { code: back })); }
    } catch (e) {}
    this._offRefs = API().on('refs', () => this.refreshHist(false));
    this._offCart = API().on('cart', c => this.setState({ cart: c }));
    // Table session (from a table QR): FULL MENU shows "DINE-IN · MEJA 7" while it lasts.
    this._offTable = API().on('table', t => this.setState({ table: t || null }));
    this.setState({ table: API().tableSessionGet() });
    // Deep links: #menu / #order open FULL MENU; #order/CAFE-XXXXX opens that order's status page (the QR on the customer
    // receipt, History, notifications), or its payment page again while it is the unpaid order being paid on this phone.
    this._hash = () => {
      let h = decodeURIComponent(location.hash || '');
      // Link in the purchase email: #order/{CODE}/{TOKEN} → the order is remembered on this device (like after paying
      // here), then the token leaves the address bar (#order/{CODE}) so it is never shared by copying the URL.
      const em = h.match(/^#order\/([A-Za-z0-9-]+)\/([A-Za-z0-9_-]{8,128})$/);
      if (em) {
        API().addRef({ code: em[1].toUpperCase(), token: em[2], kind: 'order' });
        h = '#order/' + em[1].toUpperCase();
        try { history.replaceState(null, '', location.pathname + location.search + h); } catch (e) {}
      }
      const mm = h.match(/^#order\/([A-Za-z0-9-]+)$/);
      const prev = this._lastHash || ''; this._lastHash = h;
      // Table QR: #t/{token} (or /t/{token}) → FULL MENU, the table is remembered for the order (Fase 2 labels it).
      const tq = h.match(/^#t\/([A-Za-z0-9_-]{8,64})$/) || (location.pathname || '').match(/^\/t\/([A-Za-z0-9_-]{8,64})\/?$/);
      if (tq) { this.tableScan(tq[1]); return; }
      // Counter Claim QR: #claim/{token} (or /claim/{token}) → Claim Order screen (Fase 3).
      const cq = h.match(/^#claim\/([A-Za-z0-9_-]{8,64})$/) || (location.pathname || '').match(/^\/claim\/([A-Za-z0-9_-]{8,64})\/?$/);
      if (cq) { this.openClaim(cq[1]); return; }
      const dq = h.match(/^#ready-demo(?:\/(\d{1,2}))?(?:\/(\d{1,3}))?$/);
      if (dq) { this.openReadyDemo(dq[1] ? Number(dq[1]) : 12, dq[2] ? Number(dq[2]) : 60); return; }
      const open = API().payOpenGet();
      if (mm) {
        const code = mm[1].toUpperCase();
        if (open && open.code === code && open.token) { if (this.state.os) this.osStop(); this.setState({ os: null, resume: { code, token: open.token }, checkout: true, full: false, sel: null, mode: 'grab' }); return; }
        this.openStatus(code); return;
      }
      if (this.state.os) { this.osStop(); this.setState({ os: null }); if (window.OrderNotify) { window.OrderNotify.blinkStop(); window.OrderNotify.stopRing(); } }
      // Back from the status page lands on the page under it: the homepage, never FULL MENU again (#menu of a table QR).
      if (/^#order\//.test(prev) && (h === '#menu' || h === '#order')) { try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {} this._lastHash = ''; return; }
      if (h === '#menu' || h === '#order') { if (!this.state.checkout) this.openFullMenu(); }
    };
    // Opened straight on #order/{CODE} (receipt QR, notification, reload): the homepage goes under it, so Back → homepage.
    if (/^#order\/[A-Za-z0-9-]+$/.test(decodeURIComponent(location.hash || ''))) {
      try { const hh = location.hash; history.replaceState(null, '', location.pathname + location.search); history.pushState(null, '', location.pathname + location.search + hh); this._osBack = true; } catch (e) {}
    }
    this._hash();
    window.addEventListener('hashchange', this._hash);
    this._poll = setInterval(() => { if (API().getRefs().length && (this.state.hist || (this.state.hList || []).some(o => o.is_open))) this.refreshHist(false); }, 20000);
    this._focus = () => { if (document.visibilityState === 'visible') this.refreshHist(false); };
    document.addEventListener('visibilitychange', this._focus); window.addEventListener('focus', this._focus);
    this._ig = setInterval(() => { this.setState(s => ({ igI: ((s.igI || 0) + 1) % IG_POSTS.length, igHold: true }), () => requestAnimationFrame(() => this.setState({ igHold: false }))); }, IG_MS);
    requestAnimationFrame(() => this.setState({ igHold: false }));
    this.syncVid();
    // Browsers only allow sound after a real tap/click/key, so the video starts muted and turns its sound on at
    // the visitor's first interaction (unless they pressed Mute). Scrolling is not an interaction, so keep listening.
    const UNMUTE_EVS = ['pointerdown', 'pointerup', 'keydown', 'touchend', 'click'];
    const stopUnmute = () => UNMUTE_EVS.forEach(ev => window.removeEventListener(ev, this._unmute, true));
    this._unmute = e => {
      if (e && e.target && e.target.closest && e.target.closest('[aria-label="' + T('home_toggle_sound') + '"]')) return;
      const v = this.vid.current; if (this.state.userMuted || this.state.sound) return stopUnmute(); if (!v || this._unmuting) return;
      this._unmuting = true; v.muted = false;
      v.play().then(() => { this._unmuting = false; stopUnmute(); this.setState({ sound: true }, () => this.ctlVid()); }).catch(() => { this._unmuting = false; v.muted = true; if (this.vidLive()) v.play().catch(() => {}); });
    };
    UNMUTE_EVS.forEach(ev => window.addEventListener(ev, this._unmute, { capture: true, passive: true }));
    this._vVis = () => this.ctlVid(); document.addEventListener('visibilitychange', this._vVis);
    this._hs = () => { const y = Math.min(window.scrollY, 1200); if (Math.abs(y - this.state.hy) > 2) this.setState({ hy: y }); }; window.addEventListener('scroll', this._hs, { passive: true }); setTimeout(() => this.setState({ heroIn: true }), 120);
    
    // landing story: chapters on this page, scroll-driven CH 03, chapter rail / progress bar
    this.setupCareVid();
    // CH 05 pillars + CH 06 cards animate in once they are on screen
    this._reveal = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; const k = e.target.dataset.reveal; if (k && !this.state[k]) this.setState({ [k]: true }); this._reveal.unobserve(e.target); }), { threshold: 0.25 });
    setTimeout(() => document.querySelectorAll('[data-reveal]').forEach(el => this._reveal.observe(el)), 700);
    this._chs = SC().chapters.filter(c => document.getElementById(c.el));
    this._sraf = 0; this._story = () => { if (this._sraf) return; this._sraf = requestAnimationFrame(() => { this._sraf = 0; this.storyTick(); }); };
    window.addEventListener('scroll', this._story, { passive: true }); window.addEventListener('resize', this._story);
    setTimeout(() => { this._chs = SC().chapters.filter(c => document.getElementById(c.el)); this.storyTick(); }, 600);
    // CH 03 day carousel auto-advance (wider screens) — pauses while the pointer is over the section
    this._dayAcc = 0; this._dayPrev = 0; this._dayPaused = false; this._dayUserT = 0;
    setTimeout(() => { const de = this.day.current; if (de) { de.addEventListener('pointerenter', () => { this._dayPaused = true; }); de.addEventListener('pointerleave', () => { this._dayPaused = false; }); } }, 600);
    // the day timeline is a horizontal swipe / scroll carousel — keep the clock / sky / active stop in sync with its scroll
    setTimeout(() => { const dt = this.dayTrack.current; if (dt) { this._dayScroll = () => { if (this._dayScrollRaf) return; this._dayScrollRaf = requestAnimationFrame(() => { this._dayScrollRaf = 0; this.daySync(); }); }; dt.addEventListener('scroll', this._dayScroll, { passive: true }); this.setupDayDrag(); this.daySync(); } }, 600);
    this._dayTimer = setInterval(() => { try { this.dayAutoTick(performance.now()); } catch (e) {} }, 33);
    this._key = e => {
      if (this.state.optFor) { if (e.key === 'Escape') { this._optThen = null; this.setState({ optFor: null, optEdit: null }); } return; }
      if (e.key === 'Escape' && this.state.cl) { this.closeClaim(false); return; }
      if (!this.state.sel) { if (e.key === 'Escape' && this.state.full && !this.state.checkout) this.setState({ full: false }); return; }
      if (e.key === 'Escape') this.setState({ sel: null }); if (e.key === 'ArrowRight') this.step(1); if (e.key === 'ArrowLeft') this.step(-1); };
    window.addEventListener('keydown', this._key);
    const loop = () => {
      const t = performance.now() / 1000;
      document.querySelectorAll('[data-spin]').forEach(el => {
        const s = el._s || (el._s = { rot: 0, drag: false });
        if (!s.drag) s.rot += (Math.sin(t * 0.7) * (this.props.idleSwing ?? 35) - s.rot) * 0.04;
        const r = Math.max(-90, Math.min(90, s.rot));
        const card = el.querySelector('[data-card]'); if (card) card.style.transform = `translateX(${r / 90 * 14}%) rotate(${r / 90 * 4}deg)`;
        const v = el.querySelectorAll('[data-view]');
        if (v.length > 1) { const b = Math.max(0, Math.min(1, (r + 15) / 30)); v[0].style.opacity = 1 - b; v[1].style.opacity = b; }
        const sh = el.querySelector('[data-shadow]'); if (sh) sh.style.transform = `translateX(-50%) scaleX(${1 - Math.abs(r) / 90 * 0.45})`;
      });
      this._raf = requestAnimationFrame(loop);
    };
    this._raf = requestAnimationFrame(loop);
  }
  componentWillUnmount() { window.removeEventListener("20fit-lang", this._onLang); window.removeEventListener('20fit-open-product', this._openProduct); window.removeEventListener('cafe:customize', this._custom); window.removeEventListener('scroll', this._guard); window.removeEventListener('resize', this._guard); clearInterval(this._guardT); clearInterval(this._menuT); document.removeEventListener('visibilitychange', this._menuVis); clearInterval(this._tabsHintT); clearInterval(this._cWatch); if (this._cStop) this._cStop(); document.removeEventListener('visibilitychange', this._cVis); if (this._reveal) this._reveal.disconnect(); window.removeEventListener('scroll', this._story); window.removeEventListener('resize', this._story); if (this._io) this._io.disconnect(); document.removeEventListener('visibilitychange', this._vVis); ['pointerdown', 'pointerup', 'keydown', 'touchend', 'click'].forEach(ev => window.removeEventListener(ev, this._unmute, true)); clearInterval(this._ig); clearInterval(this._poll); this._offRefs && this._offRefs(); document.removeEventListener('visibilitychange', this._focus); window.removeEventListener('focus', this._focus); Object.values(this._w || {}).forEach(f => f()); ['pointerdown', 'keydown', 'touchstart', 'wheel'].forEach(ev => window.removeEventListener(ev, this._unmute)); window.removeEventListener('scroll', this._hs); window.removeEventListener('keydown', this._key); window.removeEventListener('hashchange', this._hash); this.osStop(); this._offCart && this._offCart(); this._offTable && this._offTable(); cancelAnimationFrame(this._raf); }

  viewer(m, key) {
    const h = React.createElement;
    const down = e => {
      const el = e.currentTarget; const s = el._s || (el._s = { rot: 0 });
      s.drag = true; const x0 = e.clientX, r0 = s.rot; el.setPointerCapture(e.pointerId);
      const mv = ev => { s.rot = Math.max(-90, Math.min(90, r0 + (ev.clientX - x0) * 0.6)); };
      const up = () => { s.drag = false; el.removeEventListener('pointermove', mv); el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up); };
      el.addEventListener('pointermove', mv); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
    };
    return h('div', { key: key + m.id, 'data-spin': m.cat === 'Food' ? 'slide' : '', onPointerDown: down, style: { position: 'absolute', inset: 0, perspective: 1100, cursor: 'grab', touchAction: 'pan-y', animation: key === 'pop' ? 'pPop .65s cubic-bezier(.2,.8,.2,1) both' : 'none' } },
      h('div', { style: { position: 'absolute', left: '8%', right: '8%', bottom: '2%', aspectRatio: '1', borderRadius: '50%', background: 'rgba(255,255,255,.4)', backdropFilter: 'blur(20px) saturate(170%)', WebkitBackdropFilter: 'blur(20px) saturate(170%)', border: '1px solid rgba(255,255,255,.9)', boxShadow: 'inset 0 1px 0 #fff, inset 0 -20px 40px rgba(227,10,46,.08), 0 30px 60px rgba(13,13,13,.1)' } }),
      h('div', { 'data-shadow': '', style: { position: 'absolute', left: '50%', bottom: '6%', width: '52%', height: '5%', borderRadius: '50%', background: 'radial-gradient(closest-side, rgba(13,13,13,.35), transparent)' } }),
      h('div', { style: { position: 'absolute', inset: '0 0 8% 0', animation: 'pBob 4s ease-in-out infinite' } },
        h('div', { 'data-card': '', style: { position: 'absolute', inset: 0, transformStyle: 'preserve-3d', willChange: 'transform' } },
          m.imgs.map(u => this.src(u)).map((src, i) => h('img', { key: i, 'data-view': '', src, alt: m.name, draggable: false, style: { ...this.imgStyle(src, 'contain'), position: 'absolute', inset: 0, opacity: i ? 0 : 1 } }))
        )
      )
    );
  }

  optVals() {
    const o = this.state.optFor ? this.byId(this.state.optFor) : null, edit = this.state.optEdit && this.state.cart[this.state.optEdit] ? this.state.optEdit : null;
    const close = () => { this._optThen = null; this.setState({ optFor: null, optEdit: null }); };
    const sel = o ? this.selOpts(o) : [], note = o ? String((this.state.pickNote || {})[o.id] || '') : '';
    const desc = o ? (I18N.lang() === 'id' ? (o.descId || o.descEn) : (o.descEn || o.descId)) || '' : '';
    const groups = o ? (o.addons || []).filter(g => grpOn(o, g, sel)) : [];
    // Sections as on the till (MenuOptionsModal): one per group, all add-ons (kind addon) together as tick boxes.
    const sections = [];
    groups.forEach(g => { if (g.kind === 'addon') { let sec = sections.find(x => x.addon); if (!sec) sections.push(sec = { addon: true, items: [] }); sec.items.push(g); } else sections.push({ items: [g] }); });
    const secTitle = sec => { const g = sec.items[0]; return g.title ? (g.title[I18N.lang()] || g.title.en) : I18N.addon(g.group); };
    const secReq = sec => (o && o.pos_options ? sec.items[0].required : !sec.items[0].optional && !sec.addon);
    const missing = sections.some(sec => secReq(sec) && !sec.items.some(g => (g.options || []).some(op => sel.includes(op.id))));
    // small facts from the POS data only (never guessed): coffee category, a milk choice
    const tags = o ? [/coffee/i.test(o.cat) ? T('home_tag_coffee') : null, groups.some(g => g.group === 'Milk') ? T('home_tag_milk') : null].filter(Boolean) : [];
    return {
      optOpen: !!o, optClose: close, optStop: e => e.stopPropagation(),
      optMissing: missing,
      optConfirm: () => {
        if (!o || missing) return;
        if (edit) { this.saveLine(edit, o); close(); return; }
        this.add(o.id, sel, note); this.setState(s => ({ pickNote: { ...(s.pickNote || {}), [o.id]: '' } }));
        const then = this._optThen; close(); if (then) then();
      },
      optTitle: o ? o.name : '', optBasePrice: o ? rp(o.price) : '',
      optDesc: desc, optHasDesc: !!desc, optTags: tags.map(t => ({ label: t })), optHasTags: tags.length > 0,
      optNote: note, optNoteSet: e => { const v = String(e.target.value || '').slice(0, 100); this.setState(s => ({ pickNote: { ...(s.pickNote || {}), [o.id]: v } })); },
      optNoteCount: note.length + '/100',
      // over the checkout when a cart line is edited there
      optBgStyle: { position: 'fixed', inset: 0, zIndex: edit ? 140 : 72, background: 'rgba(13,13,13,.45)', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', animation: 'pFade .2s ease' },
      optConfirmLabel: !o ? '' : missing ? T('home_choose_required') : T(edit ? 'home_save_changes_price' : 'home_add_to_cart_price', { price: rp(o.price + optsPrice(o, sel)) }),
      optConfirmStyle: { all: 'unset', cursor: missing ? 'not-allowed' : 'pointer', boxSizing: 'border-box', width: '100%', minHeight: 54, padding: '0 20px', borderRadius: 999, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', background: missing ? '#c9c7c2' : '#e30a2e', color: '#fff', fontFamily: "'Barlow Condensed',sans-serif", fontWeight: 800, fontSize: 19, letterSpacing: '.04em', textTransform: 'uppercase' },
      optImgStyle: { flexShrink: 0, width: 64, height: 64, borderRadius: 16, backgroundColor: '#f1f0ed', backgroundImage: o ? 'url("' + this.src(o.imgs[0]) + '")' : 'none', backgroundSize: 'cover', backgroundPosition: 'center' },
      // badge: the till window's own ("Wajib, pilih 1" / "Tidak wajib") when the POS sends it
      optGroups: sections.map(sec => ({ group: secTitle(sec) + ' · ' + (sec.items[0].badge ? (sec.items[0].badge[I18N.lang()] || sec.items[0].badge.en) : T(secReq(sec) ? 'home_required' : 'home_optional')), options: sec.items.flatMap(g => (g.options || []).map(op => { const on = sel.includes(op.id), off = !!op.sold_out;
        return { label: optName(g, op) + (off ? ' · ' + T('home_sold_out') : Number(op.price) ? ' +' + rp(op.price) : ''), on, off, pick: () => { if (!off) this.pickOpt(o, g, op.id); },
          style: { all: 'unset', cursor: off ? 'not-allowed' : 'pointer', boxSizing: 'border-box', minHeight: 44, padding: '8px 14px', display: 'inline-flex', alignItems: 'center', borderRadius: 999, fontSize: 14, fontWeight: 600, lineHeight: 1.2, background: off ? '#f1f0ed' : on ? '#0d0d0d' : '#fff', color: off ? '#9a9893' : on ? '#fff' : '#0d0d0d', textDecoration: off ? 'line-through' : 'none', border: '1px solid ' + (off ? 'rgba(13,13,13,.06)' : on ? '#0d0d0d' : 'rgba(13,13,13,.14)') } }; })) })),
    };
  }
  bumpCart() {
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setTimeout(() => { const bar = document.querySelector('[data-cartbar]'); if (bar && bar.animate && !reduce) bar.animate([{ transform: 'translateX(-50%) scale(1)' }, { transform: 'translateX(-50%) scale(1.08)' }, { transform: 'translateX(-50%) scale(1)' }], { duration: 380, easing: 'ease-out' }); }, 60);
  }
  langBtn(on) { return { all: 'unset', cursor: 'pointer', boxSizing: 'border-box', minWidth: 40, height: 36, padding: '0 10px', borderRadius: 999, display: 'grid', placeItems: 'center', fontFamily: "'JetBrains Mono',monospace", fontSize: 12, fontWeight: on ? 700 : 500, letterSpacing: '.08em', background: on ? '#0d0d0d' : 'transparent', color: on ? '#fff' : '#6a6a6a', transition: 'background .2s, color .2s' }; }
  addStyle(ok, small) {
    return small
      ? { all: 'unset', cursor: ok ? 'pointer' : 'not-allowed', whiteSpace: 'nowrap', padding: '8px 14px', borderRadius: 999, background: ok ? '#0d0d0d' : '#c9c7c2', color: '#fff', fontFamily: "'Barlow Condensed',sans-serif", fontWeight: 800, fontSize: 15, letterSpacing: '.04em', textTransform: 'uppercase' }
      : { all: 'unset', cursor: ok ? 'pointer' : 'not-allowed', boxSizing: 'border-box', textAlign: 'center', padding: 12, borderRadius: 999, background: ok ? '#0d0d0d' : '#c9c7c2', color: '#fff', fontFamily: "'Barlow Condensed',sans-serif", fontWeight: 800, fontSize: 17, letterSpacing: '.04em', textTransform: 'uppercase' };
  }
  histCard(o, active) {
    const A = API(), st = A.status(o), open = !!this.state.hOpen[o.code], venue = o.kind === 'venue';
    const r = this.state.rates[o.code] || { food: o.rating_food || 0, service: o.rating_service || 0, comment: o.rating_comment || '' };
    const paid = !venue && o.payment_status === 'paid';
    const stars = key => [1, 2, 3, 4, 5].map(n => ({ pick: () => this.rateOrder(o, key, n), style: { all: 'unset', cursor: 'pointer', fontSize: 20, lineHeight: 1, color: n <= (r[key] || 0) ? '#e30a2e' : 'rgba(13,13,13,.18)' } }));
    const flash = this.state.hFlash[o.code] && Date.now() - this.state.hFlash[o.code] < 2000;
    const addCart = this.state.vAdd[o.code] || {}, addCount = Object.values(addCart).reduce((a, n) => a + n, 0), addBusy = !!this.state.vAddBusy[o.code];
    const addSub = Object.keys(addCart).reduce((a, id) => { const mm = this.byId(id); return a + (mm ? mm.price : 0) * (addCart[id] || 0); }, 0);
    const cur = A.isCurrent(o), nItems = (o.items || []).reduce((a, i) => a + (Number(i.qty) || 0), 0);
    const price = venue ? [] : [['sub', o.subtotal], ['svc', o.service_charge], ['tax', o.ppn], ['del', o.delivery_fee]].filter(([k, v]) => k === 'sub' || Number(v) > 0).map(([k, v]) => ({ k: T('home_price_' + k), v: rp(v) }));
    return {
      code: (!venue && o.queue_code ? '#' + o.queue_code + ' · ' : '') + o.code, kind: venue ? T('home_kind_venue') : (this.typeLabel(o) || A.KIND[o.type]), dateFmt: A.dateTime(o.created_at), pill: st.pill, pillStyle: A.pillStyle(st), sub: st.sub, hasSub: !!st.sub,
      summary: venue ? (o.package === 'with_refreshments' ? T('home_pkg_refresh') : T('home_pkg_venue')) + (Number(o.total) > 0 ? ' · ' + rp(o.total) : T('home_est', { price: rp(o.est_price) })) : ((nItems ? T(nItems === 1 ? 'os_n_item' : 'os_n_items', { n: nItems }) + ' · ' : '') + (o.items || []).map(i => i.qty + '× ' + i.name).join(', ')) || T('home_no_items'),
      // current order → its status page; past order → details + Order again (current menu prices)
      canTrack: !venue && cur, track: () => this.goStatus(o.code), trackLabel: o.status === 'ready' ? T('os_view_ready') : T('os_view_status'),
      trackStyle: { all: 'unset', boxSizing: 'border-box', cursor: 'pointer', textAlign: 'center', minHeight: 48, padding: '12px 18px', borderRadius: 999, background: o.status === 'ready' ? '#128c4a' : '#e30a2e', color: '#fff', fontFamily: "'Barlow Condensed',sans-serif", fontWeight: 800, fontSize: 18, letterSpacing: '.04em', textTransform: 'uppercase' },
      canReorder: !venue && !cur && (o.items || []).length > 0, reorder: () => this.reorder(o),
      method: venue ? (o.payment_status === 'paid' ? T('home_paid') : T('home_pay_at_cafe')) : A.methodLabel(o.payment_method), totalFmt: venue ? (Number(o.total) > 0 ? rp(o.total) : '') : rp(o.total),
      cardStyle: { display: 'flex', flexDirection: 'column', gap: 12, padding: 20, borderRadius: 24, background: active ? '#fff' : 'rgba(255,255,255,.75)', border: active ? '2px solid #0d0d0d' : '1px solid rgba(255,255,255,.95)', boxShadow: active ? '0 16px 40px rgba(13,13,13,.10)' : 'inset 0 1px 0 #fff, 0 10px 30px rgba(13,13,13,.05)', animation: flash ? 'cafeFlash 1s ease 1' : 'none' },
      toggle: () => this.setState(s => ({ hOpen: { ...s.hOpen, [o.code]: !s.hOpen[o.code] } })), isOpen: open, moreLabel: open ? T('home_hide_details') : T('home_details'),
      // Venue requests: show the request itself (it has no menu items, prices or payment timeline)
      lines: venue ? (function () {
        var hm = t => (t ? String(t).slice(0, 5) : '-');
        var addSt = s => ({ pending_confirmation: 'menunggu', accepted: 'diterima', rejected: 'ditolak', cancelled_by_user: 'dibatalkan' })[s] || s;
        var L = [
          [T('home_v_event'), String(o.event_type || '-').replace(/_/g, ' ').replace(/^\w/, c => c.toUpperCase())],
          [T('home_v_date'), A.dayLabel(o.event_date)],
          [T('home_v_time'), hm(o.start_time) + '–' + hm(o.end_time)],
          [T('home_v_guests'), T('home_people', { n: o.guests || 0 })],
          [T('home_v_package'), o.package === 'with_refreshments' ? T('home_pkg_refresh') : T('home_pkg_venue')]
        ];
        if (o.serve_time) L.push([T('home_v_serve'), hm(o.serve_time)]);
        (o.items || []).forEach(i => L.push([i.qty + '× ' + i.name, rp(i.subtotal)]));
        (o.addendums || []).forEach(a => L.push(['+ ' + a.code + ' (' + addSt(a.status) + ')', rp(a.subtotal)]));
        L.push([Number(o.total) > 0 ? T('home_total_lbl') : T('home_est_price'), rp(Number(o.total) > 0 ? o.total : o.est_price)]);
        return L.map(([label, value]) => ({ label, opts: '', value }));
      })() : (o.items || []).map(i => ({ label: i.qty + '× ' + i.name, opts: A.optionsText(i.options), value: rp(i.subtotal) })),
      venueNote: venue ? (o.can_add ? T('home_venue_add_note') : o.status === 'new' ? T('home_venue_new_note') : o.status === 'confirmed' ? T('home_venue_ok_note') : '') : '',
      venueWa: venue && o.is_open !== false,
      venueWaLabel: venue && o.can_add ? T('home_venue_add_wa') : T('home_chat_wa'),
      venueWaUrl: venue ? 'https://wa.me/' + String(this.props.waNumber ?? '6285284200036').replace(/\D/g, '') + '?text=' + encodeURIComponent(T('home_wa_venue', { code: o.code, date: A.dayLabel(o.event_date), n: o.guests || 0 })) : '',
      canAddRefresh: venue && !!o.can_add,
      addMenu: (venue && o.can_add) ? this.menuAll().filter(m => m.available !== false).map(m => ({ name: m.name, priceFmt: rp(m.price), qty: addCart[m.id] || 0, inc: () => this.vAddInc(o.code, m.id), dec: () => this.vAddDec(o.code, m.id), rowStyle: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, padding: '8px 0', borderBottom: '1px solid rgba(13,13,13,.06)' } })) : [],
      addSubFmt: rp(addSub),
      addSubmit: () => this.vAddSubmit(o),
      addBtnLabel: addBusy ? T('home_sending') : addCount > 0 ? T('home_send_addon', { price: rp(addSub) }) : T('home_pick_first'),
      addBtnStyle: { all: 'unset', boxSizing: 'border-box', width: '100%', cursor: (addCount > 0 && !addBusy) ? 'pointer' : 'not-allowed', textAlign: 'center', padding: 11, borderRadius: 999, background: (addCount > 0 && !addBusy) ? '#0d0d0d' : '#c9c7c2', color: '#fff', fontFamily: "'Barlow Condensed',sans-serif", fontWeight: 800, fontSize: 15, letterSpacing: '.04em', textTransform: 'uppercase' },
      price, hasPrice: price.length > 0,
      timeline: (o.timeline || []).map(t => ({ text: A.status({ ...o, status: t.to }).pill + ' · ' + A.time(t.at) + (t.by ? ' · ' + t.by : '') })), hasTimeline: !!(o.timeline && o.timeline.length),
      showQr: !venue && o.type === 'dine_in' && o.status === 'booked', qr: !venue && o.type === 'dine_in' && o.status === 'booked' && open ? React.createElement('div', { style: { width: 140, height: 140 }, dangerouslySetInnerHTML: { __html: A.qrSvg(o.code, 140) } }) : null,
      canArrive: false, arrive: () => {},  // guests are checked in by the barista only
      arrivedNote: false,
      canRate: paid, rates: [{ label: T('home_rate_food'), stars: stars('food') }, { label: T('home_rate_service'), stars: stars('service') }],
      rateMsg: r.err ? r.err : r.saved ? T('home_rate_saved') : (r.food && !r.service) || (!r.food && r.service) ? T('home_rate_both') : ''
    };
  }
  renderVals() {
    this.syncStops();
    const { tab, sel } = this.state;
    const l = this.list();
    const m = this.byId(sel);
    const H = this.state.hList || [];
    const cfg = SC(), needLabel = cfg.needs[this.state.need] || 'Fueling', overlay = !!(this.state.checkout || this.state.full || this.state.hist || this.state.cl || this.state.os || m);
    const cartN = Object.values(this.state.cart).reduce((a, l) => a + l.qty, 0);
    const cartSum = Object.values(this.state.cart).reduce((a, l) => { const x = this.byId(l.id); return a + (x ? (x.price + optsPrice(x, l.opts)) * l.qty : 0); }, 0);
    const words = (t, on) => String(t).split(' ').map((w, k) => ({ w, style: { display: 'inline-block', marginRight: '.22em', opacity: on ? 1 : 0.12, transform: on ? 'none' : 'translateY(18px)', transition: 'opacity .5s ease ' + (k * 70) + 'ms, transform .6s cubic-bezier(.2,.8,.2,1) ' + (k * 70) + 'ms' } }));
    const story = {
      // CH 01 — scroll cue (hidden once the visitor starts scrolling)
      showCue: this.state.hy <= 80,
      // CH 03 — A day, fueled
      dayRef: this.day, dayStageRef: this.dayStage, dayTrackRef: this.dayTrack, dayHandRef: this.dayHand, dayMinRef: this.dayMin, dayTimeRef: this.dayTime, dayTime2Ref: this.dayTime2,
      dayStart: (cfg.stops[0] || {}).time || '06:00',
      dayStops: cfg.stops.map((st, i) => {
        const on = storyFlat() || i === (this.state.dayI || 0), pick = st.need === needLabel;
        const items = this.pickItems(st.items, 3, st.categories).map((x, k) => ({
          name: x.name, priceFmt: rp(x.price), src: this.src(x.imgs[0]), open: () => this.setState({ sel: x.id, tab: 'All' }),
          add: e => this.storyAdd(x, '03_day', e), addLabel: this.qtyOf(x.id) ? T('home_in_cart', { n: this.qtyOf(x.id) }) : T('home_add'),
          tileStyle: { position: 'relative', display: 'flex', flexDirection: 'column', gap: 8, minWidth: 0, opacity: on ? 1 : 0.35, transform: on ? 'translateY(0)' : 'translateY(24px)', transition: 'opacity .6s ease ' + (120 + k * 90) + 'ms, transform .7s cubic-bezier(.2,.8,.2,1) ' + (120 + k * 90) + 'ms' },
          photoStyle: { '--pi': i, display: 'block', width: '100%', aspectRatio: '1', objectFit: 'cover', borderRadius: 18, background: '#e8e6e1', boxShadow: '0 14px 34px rgba(13,13,13,.14)' } }));
        return { time: st.time, kicker: L(st.kicker), title: words(L(st.title), on), copy: L(st.copy), items, hasItems: items.length > 0, pick, need: needText(st.need),
          cardStyle: { boxSizing: 'border-box', flex: '0 0 auto', display: 'grid', gap: 24, padding: 28, borderRadius: 32, background: 'rgba(255,255,255,.72)', backdropFilter: 'blur(26px) saturate(170%)', WebkitBackdropFilter: 'blur(26px) saturate(170%)', border: '1px solid rgba(255,255,255,.9)',
            boxShadow: pick ? '0 0 0 2px #e30a2e, 0 24px 70px rgba(227,10,46,.22)' : 'inset 0 1px 0 #fff, 0 24px 60px rgba(13,13,13,.10)', color: '#0d0d0d', transition: 'box-shadow .4s' } };
      }),
      dayCartText: cartN ? T('home_cup_n', { n: cartN, price: rp(cartSum) }) : T('home_cup_empty'),
      dayCartOn: cartN > 0, openCart: () => cartN && this.setState(s => ({ checkout: true, sel: null, full: false, mode: s.mode === 'venue' ? null : s.mode })),
      // CH 03 position dots + prev/next arrows; active follows the scroll carousel.
      dayPrev: () => this.dayStep(-1), dayNext: () => this.dayStep(1),
      dayPrevStyle: (() => { const off = (this.state.dayI || 0) <= 0; return { all: 'unset', cursor: off ? 'default' : 'pointer', boxSizing: 'border-box', width: 34, height: 34, borderRadius: 999, display: 'grid', placeItems: 'center', background: off ? 'rgba(13,13,13,.08)' : '#0d0d0d', color: off ? 'rgba(13,13,13,.3)' : '#fff', fontSize: 16, lineHeight: 1, transition: 'background .2s, color .2s' }; })(),
      dayNextStyle: (() => { const off = (this.state.dayI || 0) >= (cfg.stops || []).length - 1; return { all: 'unset', cursor: off ? 'default' : 'pointer', boxSizing: 'border-box', width: 34, height: 34, borderRadius: 999, display: 'grid', placeItems: 'center', background: off ? 'rgba(13,13,13,.08)' : '#0d0d0d', color: off ? 'rgba(13,13,13,.3)' : '#fff', fontSize: 16, lineHeight: 1, transition: 'background .2s, color .2s' }; })(),
      dayDots: (cfg.stops || []).map((st, i) => { const on = i === (this.state.dayI || 0);
        return { label: T('home_go_to', { what: st.time || String(i + 1) }), go: () => this.scrollDayTo(i, true),
          style: { all: 'unset', cursor: 'pointer', boxSizing: 'border-box', width: on ? 22 : 8, height: 8, borderRadius: 999, background: on ? '#e30a2e' : 'rgba(140,140,140,.55)', transition: 'width .3s, background .3s' } }; }),
      // CH 04 — Find your fuel
      quizQ: (() => { const Q = cfg.quiz, i = this.state.qi || 0; if (!Q || i >= Q.questions.length) return null; return Q.questions[i]; })() ? 1 : 0,
      quizIsQ: !!(cfg.quiz && (this.state.qi || 0) < cfg.quiz.questions.length), quizIsResult: !!(cfg.quiz && (this.state.qi || 0) >= cfg.quiz.questions.length),
      quizNum: String(Math.min((this.state.qi || 0) + 1, 3)).padStart(2, '0') + ' / 03',
      quizTitle: cfg.quiz && cfg.quiz.questions[this.state.qi || 0] ? L(cfg.quiz.questions[this.state.qi || 0].q) : '',
      quizBars: (cfg.quiz ? cfg.quiz.questions : []).map((_, i) => ({ style: { flex: 1, height: 4, borderRadius: 4, background: i < (this.state.qi || 0) ? '#e30a2e' : i === (this.state.qi || 0) ? 'rgba(227,10,46,.45)' : 'rgba(13,13,13,.12)', transition: 'background .3s' } })),
      quizOpts: (() => { const Q = cfg.quiz, i = this.state.qi || 0; if (!Q || i >= Q.questions.length) return []; const q = Q.questions[i];
        return q.options.map(([val, lbl]) => { const on = this.state.qPick === val, label = L(lbl); return { label, pick: () => this.quizAnswer(q.id, val),
          style: { all: 'unset', cursor: 'pointer', boxSizing: 'border-box', padding: '18px 26px', borderRadius: 999, border: '2px solid ' + (on ? '#e30a2e' : 'rgba(13,13,13,.14)'), background: on ? '#e30a2e' : 'rgba(255,255,255,.8)', color: on ? '#fff' : '#0d0d0d', fontFamily: "'Barlow Condensed',sans-serif", fontWeight: 800, fontSize: 24, letterSpacing: '.02em', textTransform: 'uppercase', transition: 'background .2s, border-color .2s, transform .2s', transform: on ? 'scale(1.04)' : 'none' } }; }); })(),
      quizRes: (() => { if (!cfg.quiz || (this.state.qi || 0) < cfg.quiz.questions.length) return { name: '', priceFmt: '', src: NO_PHOTO, reason: '' };
        const r = this.quizResult(this.state.qa || {}), m = r.items[0];
        return m ? { name: m.name, priceFmt: rp(m.price), src: this.src(m.imgs[0]), reason: r.reason, add: e => this.storyAdd(m, '04_quiz', e), open: () => this.setState({ sel: m.id, tab: 'All' }), addLabel: this.qtyOf(m.id) ? T('home_in_order', { n: this.qtyOf(m.id) }) : T('home_add_to_order') } : { name: T('home_loading_menu'), priceFmt: '', src: NO_PHOTO, reason: '' }; })(),
      quizAlts: (() => { if (!cfg.quiz || (this.state.qi || 0) < cfg.quiz.questions.length) return []; return this.quizResult(this.state.qa || {}).items.slice(1).map(x => ({ name: x.name, priceFmt: rp(x.price), src: this.src(x.imgs[0]), add: e => this.storyAdd(x, '04_quiz', e), open: () => this.setState({ sel: x.id, tab: 'All' }), addLabel: this.qtyOf(x.id) ? 'In cart · ' + this.qtyOf(x.id) : '+ Add' })); })(),
      quizAgain: () => this.setState({ qi: 0, qa: {}, qPick: null }),
      quizTeaser: L(cfg.teasers.quiz), toCare: () => this.goTo('care'),
      // CH 05 — Made with care
      careWords: (() => { const C = cfg.care || { headline: '', headlineRed: '' }; return String(L(C.headline)).split(' ').map(w => ({ w, style: { opacity: 0.15, color: 'inherit', transition: 'opacity .25s linear' } }))
        .concat(String(L(C.headlineRed)).split(' ').map(w => ({ w, style: { opacity: 0.15, color: '#e30a2e', transition: 'opacity .25s linear' } }))); })(),
      pillars: [],   // drink pillar cards removed — the care section now focuses on the autoplay video
      igPol: IG_POSTS.map((id, k) => ({ embed: 'https://www.instagram.com/' + id + '/embed/', poster: IG_PH,
        loaded: () => !(this.state.polOk || {})[k] && this.setState(s => ({ polOk: { ...(s.polOk || {}), [k]: true } })),
        frameStyle: { position: 'absolute', border: 0, opacity: (this.state.polOk || {})[k] ? 1 : 0, transition: 'opacity .6s', pointerEvents: 'none', ...IG_CROP[id.split('/')[0]] } })),
      careVidRef: this.careVid, careVidSrc: (cfg.care || {}).video || '',
      cSoundLabel: this.state.cSound ? T('home_mute') : T('home_sound_on'),
      cToggle: e => { if (e && e.stopPropagation) e.stopPropagation(); const v = this.careVid.current; if (!v) return; const on = !this.state.cSound; v.muted = !on; if (on && this.cVidLive()) v.play().catch(() => {}); this.setState({ cSound: on, cUserMuted: !on }); },
      showMusic: false,
      careTeaser: L(cfg.teasers.care), toOrderSec: () => this.goTo('order'),
      turnTeaser: L(cfg.teasers.turn), toFinale: () => this.goTo('finale'),
      // CH 07 — See you at the bar (details from config; 'TODO…' values stay hidden)
      fin: (() => { const F = cfg.finale || {}, real = v => v && !/^TODO/i.test(String(v));
        const wa = String(this.state.waCfg || this.props.waNumber || '6285284200036').replace(/\D/g, '');
        return { place: L(F.place) || '20FIT', address: real(F.address) ? F.address : '', hours: real(F.hours) ? F.hours : '', hasAddress: real(F.address), hasHours: real(F.hours),
          ig: '@' + (F.instagram || '20fit.cafe'), igUrl: 'https://www.instagram.com/' + (F.instagram || '20fit.cafe') + '/',
          wa: '+' + wa.replace(/^(\d{2})(\d{3})(\d{4})(\d+)$/, '$1 $2-$3-$4'), waUrl: 'https://wa.me/' + wa + '?text=' + encodeURIComponent('Hi 20FIT Cafe!') }; })(),
      // CH 06 — Your turn
      orderHasCart: cartN > 0, orderCartText: T(cartN > 1 ? 'home_cart_items' : 'home_cart_item', { n: cartN, price: rp(cartSum) }),
      modesStyle: { '--deal': this.state.orderIn || reduceMotionNow() ? 1 : 0, '--cart': cartN > 0 ? 1 : 0 },
      dayTeaser: document.getElementById('quiz') ? L(cfg.teasers.day) : L(cfg.teasers.dayFallback),
      toAfterDay: () => this.goTo(document.getElementById('quiz') ? 'quiz' : 'order'),
      // Story navigation (rail on desktop, progress bar on phones); hidden while an overlay is open
      showStoryNav: !overlay,
      progRef: this.progBar,
      chapterLabel: L(((this._chs || [])[this.state.ch || 0] || {}).label),
      chapters: (this._chs || []).map((c, i) => { const on = i === (this.state.ch || 0); return { label: String(cfg.chapters.indexOf(c) + 1).padStart(2, '0') + ' ' + L(c.label), go: () => this.goTo(c.el),
        dotStyle: { display: 'block', width: on ? 12 : 8, height: on ? 12 : 8, borderRadius: '50%', background: on ? '#e30a2e' : 'rgba(13,13,13,.28)', boxShadow: on ? '0 0 0 4px rgba(227,10,46,.18)' : 'none', transition: 'all .25s' } }; })
    };
    // ---- this phone's orders: History tabs (CURRENT / PAST) + the floating active-order bar on the homepage ----
    const curList = H.filter(o => API().isCurrent(o)), pastList = H.filter(o => !API().isCurrent(o));
    const act = curList.filter(o => o.kind !== 'venue'), actN = act.length;
    const hTab = this.state.hTab || (curList.length || !pastList.length ? 'current' : 'past');
    const hasCartBar = !this.state.checkout && Object.keys(this.state.cart).length > 0;
    const abReady = act.some(o => o.status === 'ready'), qc = o => (o.queue_code ? '#' + o.queue_code : o.code);
    const ordersVals = {
      osOpen: !!this.state.os, osView: this.state.os ? this.osView() : null,
      hShowTabs: H.length > 0,
      hTabs: [['current', T('os_tab_current'), curList.length], ['past', T('os_tab_past'), pastList.length]].map(([k, label, n]) => { const on = hTab === k;
        return { label: label + (n ? ' · ' + n : ''), on, pick: () => this.setState({ hTab: k }),
          style: { all: 'unset', cursor: 'pointer', boxSizing: 'border-box', flex: '1 1 0', minHeight: 44, padding: '0 14px', borderRadius: 999, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', whiteSpace: 'nowrap', fontFamily: "'Barlow Condensed',sans-serif", fontWeight: 800, fontSize: 17, letterSpacing: '.04em', textTransform: 'uppercase', background: on ? '#0d0d0d' : 'transparent', color: on ? '#fff' : '#5a5a5a', transition: 'background .2s, color .2s' } }; }),
      hEmptyCur: H.length > 0 && hTab === 'current' && !curList.length, hEmptyPast: H.length > 0 && hTab === 'past' && !pastList.length,
      abShow: actN > 0 && !overlay && !this.state.optFor,
      abTop: actN === 1 ? T('os_bar_one', { code: qc(act[0]) }) : act.slice(0, 3).map(o => qc(o) + ' ' + this.osStageLabel(o)).join(' · '),
      abMain: actN === 1 ? this.osStageLabel(act[0]) : T('os_bar_many', { n: actN }),
      abGo: () => (actN === 1 ? this.goStatus(act[0].code) : this.openHist('current')),
      abStyle: { all: 'unset', cursor: 'pointer', boxSizing: 'border-box', position: 'fixed', left: 0, right: 0, margin: '0 auto', bottom: hasCartBar ? 'calc(92px + env(safe-area-inset-bottom))' : 'calc(20px + env(safe-area-inset-bottom))', zIndex: 60, width: 'min(calc(100% - 32px), 460px)', display: 'flex', alignItems: 'center', gap: 12, padding: '10px 10px 10px 18px', borderRadius: 22, background: abReady ? '#128c4a' : 'rgba(13,13,13,.9)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)', color: '#fff', boxShadow: '0 16px 40px rgba(13,13,13,.3)', animation: 'pFade .35s ease both' },
      abDotStyle: { flex: 'none', width: 10, height: 10, borderRadius: '50%', background: abReady ? '#fff' : '#e30a2e', boxShadow: '0 0 0 4px ' + (abReady ? 'rgba(255,255,255,.3)' : 'rgba(227,10,46,.3)'), animation: 'cafePulse 1.4s ease-in-out infinite' },
      abAria: (actN === 1 ? T('os_bar_one', { code: qc(act[0]) }) + ' · ' + this.osStageLabel(act[0]) : T('os_bar_many', { n: actN })) + ' · ' + T('os_view'),
      fmOrdersLabel: T('os_my_orders') + (actN ? ' · ' + actN : ''), fmOrders: () => this.openHist(actN ? 'current' : null)
    };
    return {
      ...story,
      ...ordersVals,
      t: I18N.table(), lang: I18N.lang(), isEn: I18N.lang() === 'en', isId: I18N.lang() === 'id',
      setEn: () => I18N.set('en'), setId: () => I18N.set('id'),
      // EN | ID switch (header + FULL MENU): the active language is dark, the other muted
      langWrap: { display: 'inline-flex', alignItems: 'center', gap: 2, padding: 3, borderRadius: 999, background: 'rgba(13,13,13,.07)', flexShrink: 0 },
      langEn: this.langBtn(I18N.lang() === 'en'), langId: this.langBtn(I18N.lang() === 'id'),
      navs: [
        { label: T('home_nav_full_menu'), short: T('home_nav_menu'), go: () => this.setState({ full: true, hist: false, sel: null }) },
        { label: T('home_nav_book_venue'), short: T('home_nav_venue'), go: () => this.setState({ mode: 'venue', checkout: true, sel: null, full: false, hist: false }) },
        { label: T('home_nav_history') + (actN ? ' (' + actN + ')' : ''), short: T('home_nav_history_short') + (actN ? ' (' + actN + ')' : ''), go: () => this.openHist(), dot: this.state.hDot }
      ],
      heroVideo: this.heroSrc(), hasVideo: !!this.heroSrc(), vidRef: this.vid,
      vidMeta: e => { const v = e.target; if (v.videoWidth) this.setState({ vAR: v.videoWidth + '/' + v.videoHeight }); },
      soundLabel: this.state.sound ? T('home_mute') : T('home_sound_on'),
      toggleSound: e => { if (e && e.stopPropagation) e.stopPropagation(); const v = this.vid.current; if (!v) return; const on = !this.state.sound; v.muted = !on; if (on) v.play().catch(() => {}); this.setState({ sound: on, userMuted: !on }); },
      hasIg: !this.heroSrc() && !!igId(this.props.instagramUrl ?? IG_DEFAULT), igEmbed: igId(this.props.instagramUrl ?? IG_DEFAULT) ? 'https://www.instagram.com/' + igId(this.props.instagramUrl ?? IG_DEFAULT) + '/embed/' : '',
      igPosts: IG_POSTS.map((id, k) => ({ embed: 'https://www.instagram.com/' + id + '/embed/', poster: IG_POSTERS[k] ? U(IG_POSTERS[k]) : IG_PH, loaded: () => !(this.state.igOk || {})[k] && this.setState(s => ({ igOk: { ...(s.igOk || {}), [k]: true } })), style: { opacity: (this.state.igOk || {})[k] ? 1 : 0, transition: 'opacity .6s ease', position: 'absolute', border: 0, background: 'transparent', pointerEvents: 'none', ...IG_CROP[id.split('/')[0]] } })),
      igTrack: { position: 'absolute', inset: 0, display: 'flex', transform: 'translateX(' + (-100 * (this.state.igI || 0)) + '%)', transition: 'transform .9s cubic-bezier(.7,0,.2,1)' },
      igDots: IG_POSTS.map((_, i) => ({ style: { position: 'relative', width: 28, height: 3, borderRadius: 2, overflow: 'hidden', background: 'rgba(255,255,255,.35)' }, fill: { position: 'absolute', left: 0, top: 0, bottom: 0, background: '#fff', width: i < (this.state.igI || 0) ? '100%' : i === (this.state.igI || 0) ? (this.state.igHold ? '0%' : '100%') : '0%', transition: i === (this.state.igI || 0) && !this.state.igHold ? 'width ' + IG_MS + 'ms linear' : 'none' } })),
      noMedia: !this.heroSrc() && !igId(this.props.instagramUrl ?? IG_DEFAULT),
      heroMove: e => { const r = e.currentTarget.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5; cancelAnimationFrame(this._mr); this._mr = requestAnimationFrame(() => this.setState({ hx: x, hyM: y, hon: true, px: e.clientX - r.left, py: e.clientY - r.top })); },
      heroLeave: () => this.setState({ hx: 0, hyM: 0, hon: false }),
      spotStyle: { position: 'absolute', left: (this.state.px || 0) - 260, top: (this.state.py || 0) - 260, width: 520, height: 520, borderRadius: '50%', pointerEvents: 'none', background: 'radial-gradient(circle, rgba(227,10,46,.16), rgba(227,10,46,0) 65%)', opacity: this.state.hon ? 1 : 0, transition: 'opacity .4s' },
      tiltStyle: { position: 'relative', zIndex: 1, transform: 'perspective(1000px) rotateY(' + (this.state.hx * 14) + 'deg) rotateX(' + (-this.state.hyM * 12) + 'deg)', transition: 'transform .25s ease-out', transformStyle: 'preserve-3d' },
      glareStyle: { position: 'absolute', inset: 0, pointerEvents: 'none', background: 'radial-gradient(400px circle at ' + (50 + this.state.hx * 100) + '% ' + (50 + this.state.hyM * 100) + '%, rgba(255,255,255,.22), transparent 55%)', opacity: this.state.hon ? 1 : 0, transition: 'opacity .3s', mixBlendMode: 'soft-light' },
      badgeA: { position: 'absolute', left: 0, top: '18%', zIndex: 2, transform: 'translate(' + (this.state.hx * -36) + 'px,' + (this.state.hyM * -28) + 'px)', transition: 'transform .3s ease-out' },
      badgeB: { position: 'absolute', right: 0, bottom: '16%', zIndex: 2, transform: 'translate(' + (this.state.hx * 30) + 'px,' + (this.state.hyM * 24) + 'px)', transition: 'transform .3s ease-out' },
      needs: NEEDS().map((n, i) => { const on = this.state.need === i, label = needText(n); return { label, pick: () => this.state.need !== i && this.setState({ need: i }), style: { all: 'unset', cursor: 'pointer', padding: '9px 16px', borderRadius: 999, whiteSpace: 'nowrap', fontFamily: "'Barlow Condensed',sans-serif", fontWeight: 700, fontSize: 17, letterSpacing: '.04em', textTransform: 'uppercase', border: '1px solid ' + (on ? '#0d0d0d' : 'rgba(13,13,13,.18)'), background: on ? '#0d0d0d' : 'rgba(255,255,255,.6)', color: on ? '#fff' : '#0d0d0d', transition: 'all .2s' } }; }),
      // Menu recommendation of the chosen chip (photo / name / price from the POS menu); none while the menu loads or
      // when no product of that chip is on the menu / available.
      need: (() => { const m = this.pickItems([].concat((cfg.heroPicks || [])[this.state.need] || []), 1)[0], src = m ? this.src(m.imgs[0]) : '';
        return { kind: needText(NEEDS()[this.state.need] || ''), name: m ? m.name : '', price: m ? rp(m.price) : '', open: () => m && this.setState({ sel: m.id }), has: !!m,
          imgStyle: { width: 64, height: 64, flexShrink: 0, borderRadius: 14, backgroundColor: '#e8e6e1', backgroundImage: src ? 'url("' + src + '")' : 'none', backgroundSize: 'cover', backgroundPosition: 'center' } }; })(),
      needCardStyle: { all: 'unset', boxSizing: 'border-box', cursor: 'pointer', position: 'absolute', left: '-27%', bottom: '15%', zIndex: 3, display: 'flex', alignItems: 'center', gap: 12, padding: 10, paddingRight: 18, borderRadius: 20, background: 'rgba(255,255,255,.88)', backdropFilter: 'blur(16px)', border: '1px solid rgba(255,255,255,.95)', boxShadow: '0 20px 50px rgba(13,13,13,.18)', maxWidth: 290, transform: 'translate(' + (this.state.hx * -22) + 'px,' + (this.state.hyM * -18) + 'px)', transition: 'transform .3s ease-out' },
      heroMediaStyle: { position: 'relative', zIndex: 1, height: 'clamp(520px, 74vh, 720px)', aspectRatio: this.props.heroVideo ? (this.state.vAR || '9/16') : '4/5', maxWidth: '100%', borderRadius: 28, overflow: 'hidden', background: 'linear-gradient(90deg,#e7e6e3 0%,#f3f2f0 45%,#e7e6e3 90%) 0 0/220% 100%', animation: 'skMove 1.25s ease-in-out infinite', boxShadow: '0 40px 90px rgba(13,13,13,.28), 0 0 0 1px rgba(255,255,255,.6) inset', transform: 'translateY(' + (this.state.hy * -0.1) + 'px)', willChange: 'transform' },
      // Pauses the About-section video (site music) while the menu / order / checkout / history / product view is open
      mediaHold: !!(this.state.checkout || this.state.full || this.state.hist || this.state.sel || this.state.os),
      // Fase 2: dine-in banner while a confirmed table session lasts ("Bukan di meja?" leaves table mode).
      ...this.claimVals(),
      hasTable: !!(this.state.table && this.state.table.label && (!this.state.table.until || Date.now() < this.state.table.until)),
      tableBanner: this.state.table && this.state.table.label ? T('home_dine_in_table', { table: tableName(this.state.table.label) }) : '',
      leaveTable: () => { API().tableSessionClear(); this.showToast(T('home_table_off')); },
      showFull: this.state.full, openFull: () => this.openFullMenu(), closeFull: () => this.setState({ full: false }), fullBackdrop: e => { if (e.target === e.currentTarget) this.setState({ full: false }); },
      showHist: this.state.hist, closeHist: () => this.setState({ hist: false }),
      sub: this.state.sub || 'table',
      hLoading: this.state.hLoading && !H.length, hError: !!this.state.hErr && !H.length, retryHist: () => this.refreshHist(true),
      noOrders: !this.state.hLoading && !this.state.hErr && this.state.hList !== null && H.length === 0,
      hasActive: H.some(o => o.is_open), hasPast: H.some(o => !o.is_open),
      activeOrders: hTab === 'current' ? curList.map(o => this.histCard(o, true)) : [],
      pastOrders: hTab === 'past' ? pastList.map(o => this.histCard(o, false)) : [],
      hasToast: !!this.state.toast, toast: this.state.toast || '', closeToast: () => this.setState({ toast: null }),
      savePaid: () => this.refreshHist(false),  // the checkout empties the cart itself once the payment is received
      toMenu: () => this.openFullMenu(),
      openHero: () => this.setState({ sel: 'aren' }),
      toOrder: () => this.setState({ mode: null, checkout: true, sel: null, full: false }),
      waNumber: this.props.waNumber ?? '6285284200036',
      menuLite: this.menuAll().map(m => ({ id: m.id, name: m.name, cat: m.cat, price: m.price, base: m.base, src: this.src(m.imgs[0]), available: m.available, addons: m.addons, pos_options: m.pos_options })),
      tabsNext: e => { const w = e && e.currentTarget && e.currentTarget.closest('.fx-tabs-wrap'); const row = w && w.querySelector('.fx-tabs, .fx-vtabs'); if (row) row.scrollBy({ left: Math.max(120, row.clientWidth * 0.6), behavior: 'smooth' }); },
      tabs: ['All'].concat([...new Set(this.menuAll().map(x => x.cat))]).map(t => ({ label: t === 'All' ? T('home_all') : I18N.cat(t), pick: () => this.setState({ tab: t }),
        style: { all: 'unset', cursor: 'pointer', padding: '9px 18px', borderRadius: 999, whiteSpace: 'nowrap', fontFamily: "'Barlow Condensed',sans-serif", fontWeight: 700, fontSize: 17, letterSpacing: '.03em', textTransform: 'uppercase',
          background: t === tab ? '#e30a2e' : 'transparent', color: t === tab ? '#fff' : '#3a3a3a', transition: 'background .2s' } })),
      mode: this.state.mode || null,
      modeLabel: ({ dine: T('home_mode_dine'), take: T('home_mode_take') })[this.state.mode] || '',
      // Cafe is Grab & Go + Book Venue only. "Order" always opens the Grab & Go flow (checkout maps it to mode 'grab').
      pickGrab: () => this.setState({ mode: 'grab', checkout: true, sel: null, full: false }),
      pickVenue: () => this.setState({ mode: 'venue', checkout: true, sel: null, full: false }),
      railRef: this.rail, scrollPrev: () => this.scrollRail(-1), scrollNext: () => this.scrollRail(1),
      hasCart: !this.state.checkout && Object.keys(this.state.cart).length > 0,
      cartCount: Object.values(this.state.cart).reduce((a, l) => a + l.qty, 0),
      cartTotal: rp(Object.values(this.state.cart).reduce((a, l) => { const x = this.byId(l.id); return a + (x ? (x.price + optsPrice(x, l.opts)) * l.qty : 0); }, 0)),
      cartItems: Object.entries(this.state.cart).filter(([, l]) => this.byId(l.id)).map(([key, l]) => { const x = this.byId(l.id); return { key, id: l.id, opts: l.opts, name: x.name, optLabel: optsLabel(x, l.opts), price: x.price + optsPrice(x, l.opts), qty: l.qty }; }),
      showCheckout: this.state.checkout,
      openCheckout: () => this.setState(s => ({ checkout: true, sel: null, full: false, mode: s.mode === 'venue' ? null : s.mode })),
      closeCheckout: () => this.setState({ checkout: false, resume: null }),
      orderPaid: p => this.orderPaid(p),
      backToMenu: () => this.setState({ checkout: false, resume: null, full: true, hist: false, sel: null, tab: 'All' }),
      resume: this.state.resume,
      clearCart: () => this.setCart({}),
      // + Order: a product with add-ons opens the add-on sheet first (pick, then "Add to cart"); without add-ons it goes
      // straight into the cup (developer 2026-11-30: "setelah click add baru pilih add-on nya").
      addSel: () => this.addFlow(m),
      // add-on sheet (page level: product view, FULL MENU, story picks) for the product in state.optFor
      ...this.optVals(),   // feedback = the button (Add another (n)) + the cart bar, no toast over the filter
      // category filter on top of the product view (same groups as FULL MENU); picking one jumps to its first product
      vtabs: ['All'].concat([...new Set(this.menuAll().map(x => x.cat))]).map(c => { const on = c === tab;
        return { label: c === 'All' ? T('home_all') : I18N.cat(c), on,
          pick: () => { const first = this.menuAll().find(x => c === 'All' || x.cat === c); const keep = m && (c === 'All' || m.cat === c); this.setState({ tab: c, optFor: null, sel: keep ? m.id : (first ? first.id : null) }); },
          style: { all: 'unset', cursor: 'pointer', flexShrink: 0, whiteSpace: 'nowrap', minHeight: 36, padding: '0 14px', display: 'inline-flex', alignItems: 'center', borderRadius: 999,
            fontFamily: "'Barlow Condensed',sans-serif", fontWeight: 700, fontSize: 15, letterSpacing: '.04em', textTransform: 'uppercase',
            background: on ? '#e30a2e' : 'transparent', color: on ? '#fff' : '#3a3a3a', transition: 'background .2s, color .2s' } }; }),
      addSelLabel: !m ? '' : !m.available ? T('home_sold_out') : (this.qtyOf(m.id) ? T('home_add_another', { n: this.qtyOf(m.id) }) : T('home_order_plus')) + ' · ' + rp(m.price + optsPrice(m, this.selOpts(m))),
      hasAddons: !!(m && m.available && m.addons && m.addons.length),
      addonGroups: m ? (m.addons || []).map(g => ({ group: g.group, options: (g.options || []).map(o => { const on = this.selOpts(m).includes(o.id); return { label: o.label + (Number(o.price) ? ' +' + rp(o.price) : ''), pick: () => this.pickOpt(m, g, o.id),
        on, style: { all: 'unset', cursor: 'pointer', boxSizing: 'border-box', minHeight: 40, padding: '8px 14px', display: 'inline-flex', alignItems: 'center', borderRadius: 999, fontSize: 14, fontWeight: 600, lineHeight: 1.2, background: on ? '#0d0d0d' : '#fff', color: on ? '#fff' : '#0d0d0d', border: '1px solid ' + (on ? '#0d0d0d' : 'rgba(13,13,13,.14)') } }; }) })) : [],
      menuLoading: this.state.menu === null && !this.state.menuErr, menuError: !!this.state.menuErr, retryMenu: () => this.loadMenu(),
      // FULL MENU in groups: on "All" one titled group per category (drinks first), otherwise one untitled group.
      menuGroups: (() => { const by = []; for (const x of l) { const k = tab === 'All' ? x.cat : ''; let g = by.find(z => z.key === k); if (!g) by.push(g = { key: k, label: I18N.cat(k), showHead: tab === 'All', items: [] }); g.items.push(this.card(x)); } return by; })(),
      items: l.map(x => this.card(x)),
      hasSel: !!m, sel: m || {},
      // Product description from the POS: Indonesian when the visitor reads ID and it is filled in, else English.
      selDesc: m ? ((I18N.lang() === 'id' && m.descId) || m.descEn || '') : '', hasSelDesc: !!(m && ((I18N.lang() === 'id' && m.descId) || m.descEn)),
      counter: m ? I18N.cat(m.cat) + ' · ' + String(l.findIndex(x => x.id === sel) + 1).padStart(2, '0') + ' / ' + String(l.length).padStart(2, '0') : '',
      popView: m ? this.viewer(m, 'pop') : null,
      tiles: m ? (() => {
        const n = l.length, s = l.findIndex(x => x.id === sel);
        return l.map((x, j) => {
          let d = ((j - s) % n + n) % n; if (d > n / 2) d -= n;
          const th = d * 31, show = d !== 0 && Math.abs(d) <= 2;   // wider spacing: side products never cover the main photo
          return { name: x.name, src: this.src(x.imgs[0]), pick: () => this.setState({ sel: x.id }),
            imgStyle: { display: 'block', width: '100%', height: '100%', backgroundImage: `url("${this.src(x.imgs[0])}")`, backgroundSize: 'cover', borderRadius: '22%', backgroundPosition: 'center', backgroundRepeat: 'no-repeat', pointerEvents: 'none' },
            style: { all: 'unset', cursor: 'pointer', position: 'absolute', left: '50%', top: 'calc(44% + 71vmin)', zIndex: 1, boxSizing: 'border-box',
              width: '18vmin', height: '18vmin', padding: '1.4vmin', borderRadius: '28%',
              background: 'rgba(255,255,255,.6)', backdropFilter: 'blur(18px) saturate(180%)', WebkitBackdropFilter: 'blur(18px) saturate(180%)',
              border: '1px solid rgba(255,255,255,.95)', boxShadow: 'inset 0 1px 0 #fff, 0 16px 36px rgba(13,13,13,.12)',
              transform: `translate(-50%,-50%) rotate(${th}deg) translateY(-76vmin)`,
              opacity: show ? 1 : 0, pointerEvents: show ? 'auto' : 'none',
              transition: 'transform .8s cubic-bezier(.2,.8,.2,1), opacity .4s' } };
        });
      })() : [],
      hint: m && m.imgs.length > 1 ? T('home_drag_side') : T('home_drag_move'),
      close: () => this.setState({ sel: null, optFor: null }), stop: e => e.stopPropagation(),
      prev: () => this.step(-1), next: () => this.step(1)
    };
  }
}
