/* KONU: Çanta simgeleri ve eşya resimleri */
/* eşya çizimleri: bir kare 40 birim */
const INK = 'stroke="#14110c" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"',
  DRAW = {wood: `<g ${INK}><path d="M9 21h50l8 7-8 8H9z" fill="#7a5230"/><ellipse cx="10" cy="28.500" rx="5" ry="7.500" fill="#d3a873"/><path d="M18 5h50l5 7-5 8H18z" fill="#8f6238"/><ellipse cx="19" cy="12.500" rx="5" ry="7.500" fill="#dfb680"/></g><g stroke="#4a2f19" stroke-width="1.400" fill="none"><path d="M27 10h20M34 15h26M20 26h22M30 31h24"/><circle cx="19" cy="12.500" r="2"/><circle cx="10" cy="28.500" r="2"/></g>`,
    stone: `<g ${INK}><path d="M5 27l5-14 10-7 11 4 5 12-4 11-16 2z" fill="#8b8b83"/><path d="M10 13l10-7 11 4-9 7z" fill="#b5b4a8"/><path d="M22 17l9-7 5 12-4 11z" fill="#6c6c66"/></g><path d="M12 24l4 4M17 21l2 3" stroke="#55554f" stroke-width="1.500"/>`,
    metal: `<g ${INK}><path d="M5 25l20-7 10 6-20 9z" fill="#6d7a80"/><path d="M5 19l20-7 10 6-20 9z" fill="#8d9ba1"/><path d="M5 13l20-7 10 6-20 9z" fill="#b4c0c4"/></g><path d="M13 13l9-3M17 16l5-2" stroke="#e8eef0" stroke-width="1.500"/><path d="M27 11l4 2-3 2z" fill="#a65a2c"/>`,
    cloth: `<g ${INK}><path d="M7 12c6-5 20-6 26-2v18c-6-3-20-2-26 3z" fill="#a44a3c"/><path d="M7 12c5 2 7 5 6 9s-2 8-6 10c-3-5-3-14 0-19z" fill="#c9705c"/></g><path d="M17 12v15M22 11v15M27 11v15" stroke="#7c3229" stroke-width="1.500"/><path d="M8 19c2 0 2 4 0 5" stroke="#14110c" stroke-width="1.400" fill="none"/>`,
    food: `<g ${INK}><path d="M9 9v22c0 5 22 5 22 0V9z" fill="#c9b98a"/><path d="M9 14v12c0 4 22 4 22 0V14c0 4-22 4-22 0z" fill="#b5442f"/><ellipse cx="20" cy="9" rx="11" ry="4" fill="#d9d9cf"/></g><path d="M14 22c3 1 9 1 12 0" stroke="#f0dcae" stroke-width="2.500" stroke-linecap="round"/><path d="M12 12v18" stroke="#fff6" stroke-width="2"/><circle cx="22" cy="9" r="2" fill="none" stroke="#6d6d66"/>`,
    band: `<g ${INK}><path d="M6 14h22c5 0 6 14 0 14H6z" fill="#ece3cc"/><ellipse cx="8" cy="21" rx="5" ry="7.500" fill="#d8cdb0"/><path d="M28 28c3 0 6 2 8 6H19c-2-2-2-6 0-6z" fill="#f5eedb"/></g><path d="M8 17c3 1 3 7 0 8" fill="none" stroke="#8d8367" stroke-width="1.500"/><path d="M21 16v9M16.500 20.500h9" stroke="#3f8f4a" stroke-width="3.500"/>`,
    meat: `<g ${INK}><path d="M7 22c-3-9 6-17 16-16 9 1 13 8 10 14-3 7-9 6-13 10-5 4-11 1-13-8z" fill="#a8362c"/><path d="M24 28l6 6c1 3 5 2 5-1 3 0 4-4 1-5l-6-5z" fill="#e6dcc2"/></g><path d="M11 21c-1-6 5-11 12-10" stroke="#e9a08c" stroke-width="2.500" fill="none" stroke-linecap="round"/><path d="M16 23c1-4 6-6 11-5" stroke="#6f1c18" stroke-width="1.500" fill="none"/>`,
    water: `<g ${INK}><path d="M16 5h8v5h-8z" fill="#3f7fae"/><path d="M16 10h8c0 4 5 5 5 10v13c0 4-18 4-18 0V20c0-5 5-6 5-10z" fill="#a9d3e6"/><path d="M11 20h18v7H11z" fill="#3f7fae"/></g><path d="M14 29v3M14 17v2" stroke="#f4fbff" stroke-width="2" stroke-linecap="round"/><path d="M20 21c2 2 2 4 0 4s-2-2 0-4z" fill="#e9f6fc"/>`,
    ammo: `<g ${INK}>${[7,17,27].map((x,i)=>`<path d="M${x-1} ${18-i%2*3}c0-6 2-9 4-12 2 3 4 6 4 12z" fill="#c07a45"/><path d="M${x-1} ${18-i%2*3}h8v14h-8z" fill="#d9b04a"/><path d="M${x-2} ${32-i%2*3}h10v3h-10z" fill="#a8822f"/>`).join('')}</g>${[7,17,27].map((x,i)=>`<path d="M${x+1} ${20-i%2*3}v10" stroke="#f6e2a0" stroke-width="1.500"/>`).join('')}`,
    pick: `<g fill="none" stroke-linecap="round"><path d="M7 33L27 9l6 1" stroke="#14110c" stroke-width="6"/><path d="M7 33L27 9l6 1" stroke="#aab4b8" stroke-width="2.600"/><path d="M14 35l19-15-1-5" stroke="#14110c" stroke-width="6"/><path d="M14 35l19-15-1-5" stroke="#87949a" stroke-width="2.600"/><path d="M6 34l7-8M13 36l8-6" stroke="#14110c" stroke-width="8"/><path d="M6 34l7-8" stroke="#a83f30" stroke-width="4.600"/><path d="M13 36l8-6" stroke="#a83f30" stroke-width="4.600"/></g>`,
    axe: `<g ${INK}><path d="M17 12h7l2 98c0 5-9 5-9 0z" fill="#8f6238"/><path d="M15 10c-2-5 11-7 12-1l1 5c5-1 8 1 9 6 0 8-2 13-6 17-2-5-6-8-15-7z" fill="#8d9ba1"/><path d="M31 37c4-4 6-9 6-17-1-5-4-7-9-6 3 8 4 16 3 23z" fill="#cdd6d8"/><path d="M16.500 84h9l.5 24c0 5-9 5-9 0z" fill="#3d3a30"/></g><path d="M20 38l1 42" stroke="#5f3f22" stroke-width="1.500"/><path d="M17 90h9M17 96h9M17 102h9" stroke="#14110c" stroke-width="1.300"/>`,
    bat: `<g ${INK}><path d="M10 14c0-12 20-12 20 0 0 24-4 46-6 66l-1 30c0 5-6 5-6 0l-1-30c-2-20-6-42-6-66z" fill="#a06f3f"/><path d="M16 82h8l-1 27c0 5-6 5-6 0z" fill="#d4c8aa"/><path d="M6 16l28 7M7 32l25-8M9 44l22 6" stroke="#14110c" stroke-width="5"/></g><path d="M6 16l28 7M7 32l25-8M9 44l22 6" stroke="#b9c3c6" stroke-width="2"/><path d="M15 12c-1 18 2 40 4 62" stroke="#c99a63" stroke-width="2" fill="none"/><path d="M16 90l8-3M16 97l8-3M17 104l7-3" stroke="#8b7f60" stroke-width="1.500"/>`,
    pistol: `<g ${INK}><path d="M9 9h57v11H9z" fill="#4a5054"/><path d="M12 20h36v5H12z" fill="#33383b"/><path d="M11 20h15l-5 17H7z" fill="#6b4529"/><path d="M27 25c0 7 11 7 12-1" fill="none"/></g><path d="M12 12h44" stroke="#8a9397" stroke-width="1.700"/><path d="M14 13v5M17 13v5M20 13v5" stroke="#14110c" stroke-width="1.300"/><path d="M14 25l-3 9M18 24l-3 10" stroke="#a5764a" stroke-width="1.500"/><path d="M62 6v3" stroke="#14110c" stroke-width="3"/>`,
    smg: `<g ${INK}><path d="M76 13h40v4H76z" fill="#3a3f42"/><path d="M110 8v6" stroke-width="3"/><path d="M3 15l30-3v10L5 30z" fill="#8a5a31"/><path d="M32 9h42v13H32z" fill="#454b4f"/><path d="M73 10h22v9H73z" fill="#97653a"/><path d="M56 22h10c0 7 3 11 6 15l-9 2c-5-5-7-10-7-17z" fill="#33383b"/><path d="M37 22h9l-4 13h-8z" fill="#6b4529"/></g><path d="M35 12h36" stroke="#8a9397" stroke-width="1.600"/><path d="M76 14h16M8 18l22-3" stroke="#c4935d" stroke-width="1.600"/><path d="M59 26l9-1M60 30l9-2" stroke="#6d777c" stroke-width="1.300"/>`,
    helmet: `<g ${INK}><path d="M12 50C8 20 26 9 42 9s32 12 29 38l3 7H50c-3-6-8-8-14-8-8 0-12 4-14 12H12z" fill="#5d6747"/><path d="M17 40c0-18 12-26 25-27" fill="none" stroke="#8a966c" stroke-width="3"/><path d="M50 54h24l1 5H49z" fill="#454d35"/><path d="M23 56c0 10 6 15 18 15M50 58c0 8-3 13-9 13" fill="none" stroke-width="3.500"/><circle cx="33" cy="38" r="2.500" fill="#2f3425"/><circle cx="55" cy="35" r="2.500" fill="#2f3425"/></g>`,
    pickaxe: `<g ${INK}><path d="M36 14h8l2 98c0 5-12 5-12 0z" fill="#8f6238"/><path d="M4 40C10 20 24 9 40 9s30 11 36 31C66 28 54 23 40 23S14 28 4 40z" fill="#8d9ba1"/><path d="M32 6h16v20H32z" fill="#6f7c82"/><path d="M34 86h11l1 26c0 5-12 5-12 0z" fill="#3d3a30"/></g><path d="M39 30l1 52" stroke="#5f3f22" stroke-width="1.500"/><path d="M12 27c8-8 17-12 27-12" stroke="#cdd6d8" stroke-width="2" fill="none"/><path d="M35 92h10M35 98h10M35 104h10" stroke="#14110c" stroke-width="1.300"/>`,
    vest: `<g ${INK}><path d="M15 12l14-6c2 12 20 12 22 0l14 6c0 14 2 22 9 28v62c-14 8-54 8-68 0V40c7-6 9-14 9-28z" fill="#4a5140"/><path d="M20 44h40v34H20z" fill="#5c654e"/><path d="M12 84h17v20H12zM32 84h17v22H32zM52 84h16v20H52z" fill="#39402f"/></g><path d="M20 53h40M20 61h40M20 69h40" stroke="#333a2a" stroke-width="2"/><path d="M28 53v8M40 53v8M52 53v8M34 61v8M46 61v8M12 91h17M32 91h17M52 91h16" stroke="#262b1f" stroke-width="1.800"/><path d="M20 15c1 9 0 17-3 23M60 15c-1 9 0 17 3 23" stroke="#7d8869" stroke-width="2.500" fill="none"/>`,
    pants: `<g ${INK}><path d="M18 6h44l7 66H48l-7-42-9 42H11z" fill="#5a563f"/><path d="M18 6h44l1 8H17z" fill="#3d3a2b"/><path d="M15 40h17l-3 15H13zM48 40h17l2 15H51z" fill="#2c2d26"/></g><path d="M41 14v14M24 18l-3 18M57 18l3 18" stroke="#3a3728" stroke-width="1.800"/><path d="M18 45h11M51 45h12M17 50h11M53 50h11" stroke="#55574b" stroke-width="1.800"/>`,
    pack0: `<g ${INK}><path d="M32 12c0-9 16-9 16 0" fill="none" stroke-width="4"/><path d="M16 22c2-14 46-14 48 0l4 46H12z" fill="#7a6a4a"/><path d="M16 22c6 14 42 14 48 0-2-14-46-14-48 0z" fill="#9b885f"/><path d="M24 44h32v22H24z" fill="#5f5238"/></g><path d="M37 30h6v12h-6z" fill="#c9a24a" stroke="#14110c" stroke-width="2"/><path d="M27 49h26" stroke="#8d7b55" stroke-width="2"/>`,
    pack1: `<g ${INK}><path d="M30 14c0-10 20-10 20 0" fill="none" stroke-width="4"/><path d="M8 14h64v14H8z" fill="#b1a27c"/><path d="M14 28h52l6 78c-12 8-52 8-64 0z" fill="#5d6b45"/><path d="M14 28h52l2 26c-14 9-42 9-56 0z" fill="#7d8c5f"/><path d="M20 68h40v32H20z" fill="#4b5738"/><path d="M4 64h8v32H3zM68 64h8l1 32h-8z" fill="#4b5738"/></g><path d="M22 14v14M58 14v14" stroke="#5b4a2c" stroke-width="4"/><path d="M24 52v18M56 52v18" stroke="#c9a24a" stroke-width="4"/><path d="M24 76h32" stroke="#7d8c5f" stroke-width="2"/>`,
    pack2: `<g ${INK}><path d="M42 16c0-14 36-14 36 0" fill="none" stroke-width="5"/><path d="M12 14h96v18H12z" fill="#b1a27c"/><path d="M22 32h76l6 74c-16 10-72 10-88 0z" fill="#47513c"/><path d="M22 32h76l2 28c-20 11-60 11-80 0z" fill="#66724f"/><path d="M32 72h56v34H32z" fill="#39412f"/><path d="M4 56h14v46H4zM102 56h14v46h-14z" fill="#39412f"/></g><path d="M30 14v18M90 14v18" stroke="#5b4a2c" stroke-width="5"/><path d="M38 58v20M82 58v20" stroke="#c9a24a" stroke-width="5"/><path d="M36 82h48M36 92h48M6 66h10M104 66h10" stroke="#66724f" stroke-width="2.500"/>`,
    belt: `<g ${INK}><path d="M2 14h76v8H2z" fill="#3d3a2b"/><path d="M16 10h48c5 0 7 4 6 9l-3 12c-1 4-4 6-8 6H21c-4 0-7-2-8-6l-3-12c-1-5 1-9 6-9z" fill="#6d5f41"/><path d="M12 19h56" stroke-width="4"/></g><path d="M12 19h56" stroke="#c9ae5a" stroke-width="1.800" stroke-dasharray="2.500 2.500"/><path d="M26 26h28v7H26z" fill="#554a32" stroke="#14110c" stroke-width="1.500"/>`,
    pack: `<g ${INK}><path d="M14 9c0-6 12-6 12 0" fill="none" stroke-width="3"/><path d="M8 14c1-6 23-6 24 0l2 20H6z" fill="#5d6b45"/><path d="M8 14c3 8 21 8 24 0-1-6-23-6-24 0z" fill="#7d8c5f"/><path d="M12 24h16v10H12z" fill="#4b5738"/></g><path d="M18 19h4v7h-4z" fill="#c9a24a" stroke="#14110c" stroke-width="1.500"/>`};
/* ikonlar: assets/ikon.webp içindeki yerleri [x, y, en, boy] */
const IKO = {"w": 1880, "h": 1172,
  "k": {"pack2": [0, 0, 312, 312], "pack1": [316, 0, 208, 312], "pickaxe": [528, 0, 208, 312],
    "sledge": [740, 0, 208, 312], "vest": [952, 0, 208, 312], "axe": [1164, 0, 104, 312], "bat": [1272, 0, 104, 312],
    "bbat": [1380, 0, 104, 312], "crowbar": [1488, 0, 104, 312], "machete": [1596, 0, 104, 312],
    "benzin": [0, 316, 208, 208], "helmet": [212, 316, 208, 208], "pack0": [424, 316, 208, 208],
    "pants": [636, 316, 208, 208], "knife": [848, 316, 104, 208], "pan": [956, 316, 104, 208],
    "rifle": [1064, 316, 416, 104], "shotgun": [0, 528, 416, 104], "sniper": [420, 528, 416, 104],
    "kalas": [840, 528, 312, 104], "smg": [1156, 528, 312, 104], "belt": [1472, 528, 208, 104],
    "ekmek": [0, 636, 208, 104], "ilkyardim": [212, 636, 208, 104], "pistol": [424, 636, 208, 104],
    "wood": [636, 636, 208, 104], "adrenalin": [848, 636, 104, 104], "agizlik": [956, 636, 104, 104],
    "agri": [1064, 636, 104, 104], "ammo": [1172, 636, 104, 104], "antib": [1280, 636, 104, 104],
    "band": [1388, 636, 104, 104], "bant": [1496, 636, 104, 104], "barut": [1604, 636, 104, 104],
    "carsaf": [1712, 636, 104, 104], "cikolata": [0, 744, 104, 104], "cips": [108, 744, 104, 104],
    "civi": [216, 744, 104, 104], "civik": [324, 744, 104, 104], "cloth": [432, 744, 104, 104],
    "dal": [540, 744, 104, 104], "deri": [648, 744, 104, 104], "dtel": [756, 744, 104, 104],
    "durbun": [864, 744, 104, 104], "elek": [972, 744, 104, 104], "enerji": [1080, 744, 104, 104],
    "fasulye": [1188, 744, 104, 104], "food": [1296, 744, 104, 104], "gazoz": [1404, 744, 104, 104],
    "halat": [1512, 744, 104, 104], "hip": [1620, 744, 104, 104], "hurda": [1728, 744, 104, 104],
    "ip": [0, 852, 104, 104], "iplik": [108, 852, 104, 104], "koli": [216, 852, 104, 104],
    "kolye": [324, 852, 104, 104], "kulce": [432, 852, 104, 104], "lazer": [540, 852, 104, 104],
    "makarna": [648, 852, 104, 104], "meat": [756, 852, 104, 104], "metal": [864, 852, 104, 104],
    "meyve": [972, 852, 104, 104], "nokta": [1080, 852, 104, 104], "para": [1188, 852, 104, 104],
    "pick": [1296, 852, 104, 104], "saat": [1404, 852, 104, 104], "sacma": [1512, 852, 104, 104],
    "silahp": [1620, 852, 104, 104], "stone": [1728, 852, 104, 104], "susturucu": [0, 960, 104, 104],
    "tel": [108, 960, 104, 104], "telefon": [216, 960, 104, 104], "ton": [324, 960, 104, 104],
    "tufek": [432, 960, 104, 104], "tutamak": [540, 960, 104, 104], "tutkal": [648, 960, 104, 104],
    "uzsarjor": [756, 960, 104, 104], "vida": [864, 960, 104, 104], "vidak": [972, 960, 104, 104],
    "vitamin": [1080, 960, 104, 104], "water0": [1188, 960, 104, 104], "water1": [1296, 960, 104, 104],
    "water2": [1404, 960, 104, 104], "water3": [1512, 960, 104, 104], "water4": [1620, 960, 104, 104],
    "yapis": [1728, 960, 104, 104], "yuzuk": [0, 1068, 104, 104]}};
IKO.k.pack = IKO.k.pack1;
IKO.k.water = IKO.k.ksu = IKO.k.water3;
let IKU = 'assets/ikon.webp';
const IKP = {}; /* büyük resim geç çözülüp boş görünmesin diye her ikon küçük resim olarak hazır tutulur */
async function ikonKes() {
  const c = document.createElement('canvas'), g = c.getContext('2d'), L = [];
  for (const k in IKO.k) {
    const [x, y, w, h] = IKO.k[k];
    c.width = w;
    c.height = h;
    g.drawImage(ikonR, x, y, w, h, 0, 0, w, h);
    const i = IKP[k] = new Image();
    L.push(new Promise(z => {i.onload = i.onerror = z}));
    i.src = c.toDataURL()
  }
  for (const k in AVIK) {
    const i = IKP[k] = new Image();
    L.push(new Promise(z => {i.onload = i.onerror = z}));
    i.src = AVIK[k]
  }
  await Promise.race([Promise.all(L), new Promise(z => setTimeout(z, 3000))])
}
const ikonR = new Image();
ikonR.style.cssText = 'position:fixed;left:0;top:0;width:1px;height:1px;opacity:.01;pointer-events:none';
document.body.append(ikonR);
const icon = (k, r) => {
  const [x, y, w, h] = IKO.k[k] || IKO.k.metal,
    g = `<svg width="${w}" height="${h}" style="width:${w}px;height:${h}px;filter:none;opacity:1"><image href="${(IKP[k]||IKP.metal||{}).src||''}" width="${w}" height="${h}"/></svg>`;
  return `<svg viewBox="0 0 ${r?h:w} ${r?w:h}" aria-hidden="true">${r?`<g transform="translate(${h} 0) rotate(90)">${g}</g>`:g}</svg>`
};
