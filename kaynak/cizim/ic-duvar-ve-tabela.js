/* KONU: İç duvar malzemeleri, oda zeminleri, afiş ve tabelalar */
/* ---- duvarlar: oyuncunun arkasındaki yüksek, önündeki alçak kalır ---- */
const ALC = 1.22, YUK = 2.35, KAL = .32, uOy = {value: new THREE.Vector2()}, icM = (o) => {
  const m = MS(o);
  m.onBeforeCompile = s => {
    s.uniforms.uOy = uOy;
    s.vertexShader = 'attribute vec3 aC;uniform vec2 uOy;\n' +
      s.vertexShader.replace('#include <begin_vertex>',
        `#include <begin_vertex>\n{float kr=step(1.5,aC.z),d=aC.z-2.*kr>.5?aC.x-uOy.x:aC.y-uOy.y,ky=1.-smoothstep(-.6,-.3,d);if(kr>.5){if(ky<.9)transformed=vec3(0.,-9.,0.);}else if(transformed.y>${ALC})transformed.y=mix(${ALC},transformed.y,ky);}`)
  };
  m.customProgramCacheKey = () => 'ic';
  MATS.add(m);
  return bakM(m)
};
const DOK = {siva: [512, (g, n) => {
  g.fillStyle = '#efece4';
  g.fillRect(0, 0, n, n);
  kir(g, n, 26, .07);
  cizik(g, n, 60)
}, .22], fayans: [256, (g, n) => {
  const k = n / 8;
  g.fillStyle = '#a9a69c';
  g.fillRect(0, 0, n, n);
  for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) {
    const v = 232 + R() * 20 | 0;
    g.fillStyle = `rgb(${v},${v},${v-4})`;
    g.fillRect(i * k + 1.5, j * k + 1.5, k - 3, k - 3)
  }
  kir(g, n, 26, .14)
}, .75], tahta: [256, (g, n) => {
  const k = n / 8;
  for (let i = 0; i < 8; i++) {
    const v = 205 + R() * 40 | 0;
    g.fillStyle = `rgb(${v},${v-6},${v-14})`;
    g.fillRect(i * k, 0, k, n);
    g.fillStyle = '#2a1d1299';
    g.fillRect(i * k, 0, 2.5, n);
    for (let j = 0; j < 9; j++) {g.fillStyle = '#3a281814'; g.fillRect(i * k + R() * k, 0, rnd(1, 4), n)}
  }
  kir(g, n, 22, .12)
}, .9], blok: [256, (g, n) => {
  g.fillStyle = '#b5b2a8';
  g.fillRect(0, 0, n, n);
  for (let j = 0; j < 6; j++) for (let i = -1; i < 4; i++) {
    const v = 214 + R() * 26 | 0;
    g.fillStyle = `rgb(${v},${v},${v-6})`;
    g.fillRect(i * n / 3 + (j % 2 ? n / 6: 0) + 2, j * n / 6 + 2, n / 3 - 4, n / 6 - 4)
  }
  kir(g, n, 40, .15)
}, .8]}, DVM = {};
for (const k in DOK)
  DVM[k] = icM({vertexColors: true, map: dokT(DOK[k][0], DOK[k][1], DOK[k][2]), roughness: k == 'fayans' ? .4: .9,
    color: new THREE.Color(.56, .55, .53)});
const icBoya = icM({vertexColors: true, map: kirT, roughness: .7, color: new THREE.Color(.62, .61, .59)}),
  icCam = icM({color: hx('#8fb4bb'), transparent: true, opacity: .24, roughness: .08, depthWrite: false});
/* zeminler: 4 metrelik doku */
const ZM = {}, zemin = (t, a, b) => {
  const id = [t, a, b].join();
  if (ZM[id]) return ZM[id];
  const T0 = dokT(512, (g, n) => {
    const c = (h, v) => {
      const q = new THREE.Color(h);
      q.multiplyScalar(v);
      return '#' + q.getHexString()
    };
    if (t == 'dama' || t == 'karo') {
      const N = t == 'dama' ? 8: 12, k = n / N;
      g.fillStyle = t == 'dama' ? '#4a463c': c(b || a, .6);
      g.fillRect(0, 0, n, n);
      for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
        if (R() < .012) continue;
        g.fillStyle = c(t == 'dama' && (i + j) % 2 ? b: a, .88 + R() * .16);
        g.fillRect(i * k + .8, j * k + .8, k - 1.6, k - 1.6)
      }
    } else if (t == 'parke') {
      const N = 14, k = n / N;
      for (let j = 0; j < N; j++) {
        let x = -R() * 180;
        while (x < n) {
          const w = 120 + R() * 150;
          g.fillStyle = c(a, .74 + R() * .38);
          g.fillRect(x, j * k, w, k);
          for (let i = 0; i <
            6; i++) {g.fillStyle = '#1c100814'; g.fillRect(x + R() * w * .6, j * k + R() * k, w * .4 * R() + 20, 1.4)}
          g.fillStyle = '#160d06aa';
          g.fillRect(x, j * k, 1.8, k);
          x += w
        }
        g.fillStyle = '#160d06aa';
        g.fillRect(0, j * k, n, 1.8)
      }
    } else if (t == 'hali') {
      g.fillStyle = a;
      g.fillRect(0, 0, n, n);
      for (let i = 0; i <
        26000; i++) {g.fillStyle = R() < .5 ? '#00000022': '#ffffff14'; g.fillRect(R() * n, R() * n, 2, 2)}
      if (b) {
        g.fillStyle = b;
        for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) if ((i + j) % 2) {
          g.save();
          g.translate((i + .5) * 64, (j + .5) * 64);
          g.rotate(.785);
          g.fillRect(-7, -7, 14, 14);
          g.restore()
        }
      }
    } else {
      g.fillStyle = a;
      g.fillRect(0, 0, n, n);
      for (let i = 0; i <
        9000; i++) {g.fillStyle = R() < .5 ? '#0000001c': '#ffffff18'; g.fillRect(R() * n, R() * n, 2, 2)}
      g.strokeStyle = '#00000055';
      g.lineWidth = 2;
      g.strokeRect(0, 0, n, n)
    }
    kir(g, n, t == 'hali' ? 30: 44, .17);
    cizik(g, n, t == 'hali' ? 0: 50)
  }, .25);
  const m = MS({map: T0, roughness: t == 'hali' ? 1: t == 'parke' ? .6: .55});
  m.color.setScalar({dama: .34, karo: .36, parke: .62, hali: .75, beton: .55}[t]);
  MATS.add(m);
  return ZM[id] = m
};
/* oda görünüşü: zemin, üst duvar, alt duvar, şerit */
const S0 = 'siva',
  GOR = {salon2: [['parke', '#6a4428'], [S0, '#8a3f44'], [S0, '#8a3f44'], '#e6e0d0'],
    salon3: [['parke', '#a87a48'], [S0, '#d9c890'], ['tahta', '#d8d1bd'], '#e6e0d0'],
    salon4: [['parke', '#7a5434'], [S0, '#8fa39a'], ['tahta', '#7a5636'], '#4a3322'],
    yatak2: [['parke', '#8a5f3a'], [S0, '#8a4f74'], [S0, '#8a4f74'], '#e0d9c6'],
    yatak3: [['hali', '#4f6a58'], [S0, '#b9c4a6'], ['tahta', '#cfc8b4'], '#e6e0d0'],
    yatak4: [['hali', '#8a4a44'], [S0, '#d8cba6'], [S0, '#b9a27a'], '#6a4a30'],
    mutfak2: [['dama', '#d8d4c8', '#2a2c2c'], [S0, '#9fb3a2'], ['fayans', '#e6e2d4'], '#3f5a48'],
    mutfak3: [['karo', '#a8653f', '#6a3f2a'], [S0, '#e0d4b0'], ['fayans', '#d8c9a0'], '#6a4a30'],
    banyo2: [['karo', '#cfa9a4', '#8f6f6a'], [S0, '#e0d2cb'], ['fayans', '#d0a09a'], '#e6e4da'],
    banyo3: [['dama', '#dcdad0', '#50585c'], [S0, '#a9b9c4'], ['fayans', '#dfe2de'], '#50687a'],
    cocuk2: [['hali', '#5a7a96', '#d8c46a'], [S0, '#d8a9a4'], ['tahta', '#e4dccb'], '#e6e0d0'],
    camasir: [['karo', '#b9b5a8', '#7d796e'], [S0, '#c4ccc0'], ['fayans', '#dcdad0'], '#8f9a94'],
    garaj: [['beton', '#77736a'], ['blok', '#9a968c'], ['blok', '#86827a'], '#6a675f'],
    salon: [['parke', '#94683f'], [S0, ['#c7bb98', '#a9b59c', '#b9a58c', '#9db0b2']],
      [S0, ['#c7bb98', '#a9b59c', '#b9a58c', '#9db0b2']], '#e0d9c6'],
    yatak: [['hali', '#7a6a5c'], [S0, ['#a3b2bb', '#bfa19a', '#b4ae8e']], [S0, ['#a3b2bb', '#bfa19a', '#b4ae8e']],
      '#e0d9c6'],
    cocuk: [['parke', '#a57a4c'], [S0, '#8fb0c8'], ['tahta', '#ddd6c4'], '#c9a13a'],
    mutfak: [['dama', '#d0c8ae', '#6f8a72'], [S0, '#d3c48e'], ['fayans', '#e6e2d4'], '#8a5a3c'],
    banyo: [['karo', '#b9cccb', '#7f9092'], [S0, '#d6dad2'], ['fayans', '#8fbcbf'], '#e6e4da'],
    hol: [['karo', '#a39e90', '#6d695e'], [S0, '#b9b49e'], [S0, '#5c7463'], '#3a463c'],
    market: [['dama', '#d3cdb6', '#7f9482'], [S0, '#d8cfae'], ['tahta', '#a97c52'], '#5d8748'],
    depo: [['beton', '#827e74'], ['blok', '#a3a097'], ['blok', '#8f8d85'], '#77756c'],
    wc: [['karo', '#c9c7bb', '#85837a'], [S0, '#cfd3c8'], ['fayans', '#e4e4dc'], '#6f9aa0'],
    ofis: [['hali', '#56625a'], [S0, '#bcae84'], ['tahta', '#8a6440'], '#5b4029'],
    eczane: [['karo', '#dfe2d8', '#a2ab9f'], [S0, '#dde4d8'], [S0, '#85bd9d'], '#f0efe6'],
    silah: [['parke', '#6a472c'], ['tahta', '#8f6b45'], ['tahta', '#5e432b'], '#33261a'],
    giyim: [['parke', '#b08a60'], [S0, '#a5527a'], [S0, '#e0d6c4'], '#3a2430'],
    kabin: [['hali', '#6b2f3f'], [S0, '#cfc0a8'], [S0, '#a5527a'], '#3a2430'],
    avm: [['karo', '#c4beae', '#8d887b'], [S0, '#d5cebb'], [S0, '#a9a592'], '#2f7f76'],
    moda: [['parke', '#b98f60'], [S0, '#3c4048'], [S0, '#d9d1bf'], '#c9a13a'],
    elektronik: [['karo', '#7f868c', '#4c5257'], [S0, '#3a5f80'], [S0, '#cfd2cf'], '#c9a13a'],
    kitap: [['parke', '#7d5232'], [S0, '#55714c'], ['tahta', '#7a5233'], '#3b2718'],
    kafe: [['dama', '#d8d3c4', '#26282a'], [S0, '#3b8b90'], ['fayans', '#e2dcc8'], '#a8322c'],
    oyuncak: [['hali', '#3f6f4c', '#c9a13a'], [S0, '#3d73a6'], [S0, '#d8b84a'], '#a8322c'],
    fuaye: [['hali', '#6e2426', '#b08a3f'], [S0, '#8a3230'], ['tahta', '#5e3b26'], '#c9a13a'],
    salonS: [['hali', '#2b3040'], [S0, '#2c3d5e'], ['tahta', '#3a2c28'], '#8a6a3a'],
    oyun: [['hali', '#35285a', '#4d9471'], [S0, '#43336b'], [S0, '#2a2340'], '#c9962f']};
/* afişler ve tablolar: tek resimde 16 kare */
const AF = (() => {
  const n = 256, yz = (g, t, x, y, s, c) => {
    g.fillStyle = c;
    g.font = `700 ${s}px "Barlow Condensed",sans-serif`;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(t, x, y)
  }, z = (g, c) => {g.fillStyle = c; g.fillRect(0, 0, n, n)}, mz = (a, b, c) => g => {
    const q = g.createLinearGradient(0, 0, 0, n);
    q.addColorStop(0, a);
    q.addColorStop(1, b);
    g.fillStyle = q;
    g.fillRect(0, 0, n, n);
    g.fillStyle = c;
    g.beginPath();
    g.moveTo(0, n);
    g.lineTo(0, 170);
    for (let i = 0; i <= 8; i++) g.lineTo(i * 32, 150 + Math.sin(i * 1.7) * 38);
    g.lineTo(n, n);
    g.fill();
    g.fillStyle = '#e9dfb8';
    g.beginPath();
    g.arc(190, 60, 20, 0, 7);
    g.fill();
    g.strokeStyle = '#6a4a2a';
    g.lineWidth = 20;
    g.strokeRect(6, 6, n - 12, n - 12)
  };
  const F = [mz('#86a8b8', '#d9b98a', '#4c6a45'), mz('#d9a06a', '#7a3b3a', '#33403c'),
    mz('#a8b8b0', '#dcd6bc', '#6d7f5a'), g => {
    z(g, '#e8e4d8');
    g.strokeStyle = '#26282a';
    g.lineWidth = 16;
    g.beginPath();
    g.arc(128, 128, 108, 0, 7);
    g.stroke();
    g.lineWidth = 9;
    for (let i = 0; i < 12; i++) {
      g.save();
      g.translate(128, 128);
      g.rotate(i * .5236);
      g.fillStyle = '#26282a';
      g.fillRect(-4, -94, 8, i % 3 ? 14: 24);
      g.restore()
    }
    g.beginPath();
    g.moveTo(128, 128);
    g.lineTo(128, 54);
    g.moveTo(128, 128);
    g.lineTo(178, 156);
    g.stroke()
  }, g => {
    z(g, '#b0332a');
    yz(g, 'İNDİRİM', 128, 86, 66, '#f6ecd0');
    yz(g, '%50', 128, 172, 100, '#f2cf4e')
  }, g => {
    z(g, '#e9e1c6');
    yz(g, 'TAZE', 128, 76, 72, '#3f6f3a');
    yz(g, 'EKMEK', 128, 146, 72, '#8a4f25');
    yz(g, 'her sabah', 128, 208, 40, '#5a4a36')
  }, g => {
    z(g, '#1f4f8a');
    yz(g, 'SOĞUK', 128, 84, 74, '#fff');
    yz(g, 'İÇECEK', 128, 164, 70, '#bfe0f0')
  }, g => {
    z(g, '#e4ece4');
    g.fillStyle = '#2f8a56';
    g.fillRect(98, 30, 60, 130);
    g.fillRect(63, 65, 130, 60);
    yz(g, 'SAĞLIK', 128, 208, 56, '#2f8a56')
  }, g => {
    z(g, '#d9cfae');
    g.strokeStyle = '#6a7a5a';
    g.lineWidth = 7;
    for (let i = 0; i < 7; i++) {
      g.beginPath();
      g.moveTo(R() * 256, 0);
      g.lineTo(R() * 256, 256);
      g.moveTo(0, R() * 256);
      g.lineTo(256, R() * 256);
      g.stroke()
    }
    g.fillStyle = '#7fa9b8';
    g.fillRect(150, 120, 70, 60);
    g.fillStyle = '#a8322c';
    g.beginPath();
    g.arc(90, 100, 10, 0, 7);
    g.fill()
  }, g => {
    z(g, '#14161c');
    yz(g, 'GECE', 128, 78, 82, '#c23a2e');
    yz(g, 'YOLU', 128, 152, 82, '#c23a2e');
    yz(g, 'yakında', 128, 220, 34, '#c9c4b4')
  }, g => {
    z(g, '#2a4f5c');
    g.fillStyle = '#e0a83c';
    g.beginPath();
    g.arc(128, 96, 56, 0, 7);
    g.fill();
    yz(g, 'SON SAHİL', 128, 196, 58, '#f0e6cc')
  }, g => {
    z(g, '#e6e2d6');
    g.strokeStyle = '#b0332a';
    g.lineWidth = 18;
    g.beginPath();
    g.arc(128, 112, 76, 0, 7);
    g.moveTo(74, 58);
    g.lineTo(182, 166);
    g.stroke();
    g.fillStyle = '#26282a';
    g.fillRect(74, 104, 94, 18);
    yz(g, 'SİGARA İÇİLMEZ', 128, 226, 38, '#26282a')
  }, g => {
    z(g, '#9a7a50');
    for (let i = 0; i < 9; i++) {
      g.fillStyle = ['#e8e2cc', '#d9c46a', '#cfd8dc', '#e0b0a0'][i % 4];
      g.save();
      g.translate(40 + i % 3 * 82, 44 + (i / 3 | 0) * 80);
      g.rotate((R() - .5) * .3);
      g.fillRect(-28, -26, 56, 54);
      g.fillStyle = '#33333366';
      for (let k = 0; k < 4; k++) g.fillRect(-20, -16 + k * 10, 40, 3);
      g.restore()
    }
  }, g => {z(g, '#1d7a48'); yz(g, 'ÇIKIŞ', 128, 128, 92, '#f0fff0')}, g => {
    z(g, '#20262a');
    yz(g, 'MENÜ', 128, 40, 52, '#e0c04a');
    for (let i = 0; i < 5; i++) {
      g.fillStyle = '#cfc8b4';
      g.fillRect(34, 84 + i * 30, 110 + i * 7 % 40, 10);
      g.fillStyle = '#e0c04a';
      g.fillRect(196, 84 + i * 30, 30, 10)
    }
  }, g => {
    z(g, '#cfd6d6');
    const q = g.createLinearGradient(0, 0, n, n);
    q.addColorStop(.2, '#7e9498');
    q.addColorStop(.5, '#dfe8e8');
    q.addColorStop(.8, '#7e9498');
    g.fillStyle = q;
    g.fillRect(12, 12, 232, 232)
  }];
  return ctex(cv2(1024, 1024, g => F.forEach((f, i) => {
    g.save();
    g.translate(i % 4 * n, (i / 4 | 0) * n);
    g.beginPath();
    g.rect(0, 0, n, n);
    g.clip();
    f(g);
    g.restore()
  })))
})(), icAf = icM({map: AF, roughness: .6, color: new THREE.Color(.72, .71, .68)});
const KLMM = [], KLM = i => {
  i %= 5;
  if (KLMM[i]) return KLMM[i];
  const [a, b2,
    c2] = [['#7a2f2c', '#c9a45c', '#2c3a4a'], ['#3f5a6b', '#d8cba6', '#7a3a30'], ['#4f6245', '#cfc096', '#5a3a2a'],
      ['#8a6a45', '#3a2a22', '#d8c9a0'], ['#5a3f5c', '#c9b08a', '#2f2a3a']][i];
  const m = MS({roughness: 1, map: ctex(cv2(384, 256, g => {
    g.fillStyle = a;
    g.fillRect(0, 0, 384, 256);
    g.strokeStyle = b2;
    g.lineWidth = 7;
    g.strokeRect(14, 14, 356, 228);
    g.strokeStyle = c2;
    g.lineWidth = 16;
    g.strokeRect(32, 32, 320, 192);
    g.fillStyle = b2;
    for (let k = 0; k < 20; k++) {g.fillRect(28 + k * 17, 29, 8, 6); g.fillRect(28 + k * 17, 221, 8, 6)}
    for (const [x, s]of[[192, 62], [104, 34], [280, 34]]) {
      for (const [q, w]of[[c2, 1], [b2, .74], [a, .45], [b2, .2]]) {
        g.save();
        g.translate(x, 128);
        g.rotate(.785);
        g.fillStyle = q;
        const z = s * w;
        g.fillRect(-z, -z, z * 2, z * 2);
        g.restore()
      }
    }
    for (let k = 0; k <
      9000; k++) {g.fillStyle = R() < .5 ? '#0000001c': '#ffffff12'; g.fillRect(R() * 384, R() * 256, 2, 2)}
    kir(g, 384, 16, .16)
  })), color: new THREE.Color(.72, .72, .72), polygonOffset: true, polygonOffsetFactor: -2});
  MATS.add(m);
  return KLMM[i] = m
};
const icG = new Map;
