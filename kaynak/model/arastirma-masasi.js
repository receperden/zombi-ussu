/* KONU: Araştırma masasının modeli */
/* ==== araştırma masası: iki kare, arkasında pano ==== */
{
  const {ub, cyl, MT, fu, fu2, w2b, wm, plainT} = EVM, G2 = (l, m, o) => geoM(merge(l), m, o), PI = Math.PI,
    rn = TOH(404), mm = (c, r = .5, m = .55) => MS({map: plainT, color: hx(c), roughness: r, metalness: m}),
    pl = (w, h, x, y, z, rx = 0, ry = 0, rz = 0) =>
      [new THREE.PlaneGeometry(w, h),
        new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, ry, rz)).setPosition(x, y, z)],
    tex = (w, h, f) => {
    const t = ctex(cv2(w, h, f));
    t.anisotropy = aniso;
    return t
  }, kir = (g, w, h, n = 900) => {
    for (let i = 0; i < n; i++) {
      g.fillStyle = rn() < .5 ? '#3a281414': '#ffffff10';
      g.fillRect(rn() * w, rn() * h, 1 + rn() * 14, 1 + rn() * 4)
    }
  }, ln = (g, ...p) => {
    g.beginPath();
    p.forEach(([x, y], i) => i ? g.lineTo(x, y): g.moveTo(x, y));
    g.stroke()
  };
  /* mavi plan: ev kesiti ve ölçüler */
  const plan0 = tex(768, 512, g => {
    g.fillStyle = '#1f4a78';
    g.fillRect(0, 0, 768, 512);
    kir(g, 768, 512, 1600);
    g.strokeStyle = '#ffffff1e';
    g.lineWidth = 1;
    for (let i = 0; i < 768; i += 24) ln(g, [i, 0], [i, 512]);
    for (let i = 0; i < 512; i += 24) ln(g, [0, i], [768, i]);
    g.strokeStyle = '#e4eef8';
    g.lineWidth = 3;
    g.strokeRect(18, 18, 732, 476);
    g.lineWidth = 5;
    ln(g, [70, 330], [70, 90], [360, 90], [360, 210]);
    ln(g, [360, 260], [360, 330], [210, 330]);
    ln(g, [150, 330], [70, 330]);
    ln(g, [220, 90], [220, 190]);
    ln(g, [220, 240], [220, 330]);
    g.lineWidth = 2;
    g.beginPath();
    g.arc(360, 260, 50, -PI / 2, 0);
    g.stroke();
    g.beginPath();
    g.arc(150, 330, 60, -PI / 2, 0);
    g.stroke();
    g.strokeRect(84, 104, 60, 34);
    g.strokeRect(250, 104, 90, 40);
    for (let i = 0; i < 5; i++) ln(g, [84 + i * 12, 300], [84 + i * 12, 322]);
    g.lineWidth = 1.6;
    ln(g, [70, 360], [360, 360]);
    for (const x of[70, 215, 360]) ln(g, [x - 6, 366], [x + 6, 354]);
    ln(g, [40, 90], [40, 330]);
    for (const y of[90, 330]) ln(g, [34, y + 6], [46, y - 6]);
    g.lineWidth = 2.4;
    const cx0 = 560, cy0 = 170;
    for (const r of[96, 70, 26])(g.beginPath(), g.arc(cx0, cy0, r, 0, 7), g.stroke());
    for (let i = 0; i < 12; i++) {
      const a = i * PI / 6;
      ln(g, [cx0 + Math.cos(a - .09) * 96, cy0 + Math.sin(a - .09) * 96],
        [cx0 + Math.cos(a - .06) * 112, cy0 + Math.sin(a - .06) * 112],
        [cx0 + Math.cos(a + .06) * 112, cy0 + Math.sin(a + .06) * 112],
        [cx0 + Math.cos(a + .09) * 96, cy0 + Math.sin(a + .09) * 96])
    }
    g.setLineDash([12, 6, 3, 6]);
    ln(g, [430, 170], [690, 170]);
    ln(g, [560, 46], [560, 300]);
    g.setLineDash([]);
    g.strokeRect(440, 330, 150, 70);
    for (let i = 0; i < 6; i++) ln(g, [440 + i * 25, 400], [465 + i * 25, 330]);
    g.strokeRect(610, 330, 110, 140);
    for (let i = 1; i < 5; i++) ln(g, [610, 330 + i * 28], [720, 330 + i * 28]);
    g.fillStyle = '#e4eef8';
    for (let i = 0; i < 4; i++) g.fillRect(620, 340 + i * 28, 40 + rn() * 50, 5);
    for (let i = 0; i < 5; i++) g.fillRect(60, 398 + i * 16, 120 + rn() * 180, 4)
  });
  /* kâğıt atlası: 4x2 göz */
  const kag = tex(1024, 512, g => {
    const B = ['#d9ceb0', '#cfc6ae', '#e0d8c2', '#c9b88f', '#dcd4bd', '#d2c39c', '#e2dccb', '#cabf9f'];
    for (let k = 0; k < 8; k++) {
      const x = k % 4 * 256, y = (k >> 2) * 256;
      g.save();
      g.translate(x, y);
      g.beginPath();
      g.rect(0, 0, 256, 256);
      g.clip();
      g.fillStyle = B[k];
      g.fillRect(0, 0, 256, 256);
      kir(g, 256, 256, 320);
      g.strokeStyle = '#3b332a';
      g.fillStyle = '#3b332acc';
      g.lineWidth = 3;
      const yz = (x, y, n, w) => {
        for (let i = 0; i < n; i++) g.fillRect(x, y + i * 13, w * (.55 + rn() * .45), 4)
      };
      if (k == 0) {
        g.strokeRect(40, 30, 176, 110);
        ln(g, [40, 60], [216, 60]);
        for (const q of[84, 128, 172]) ln(g, [q, 60], [q, 140]);
        yz(40, 160, 6, 176)
      }
      if (k == 1) {
        g.beginPath();
        g.arc(128, 96, 62, 0, 7);
        g.arc(128, 96, 22, 0, 7);
        g.stroke();
        ln(g, [50, 96], [206, 96]);
        ln(g, [128, 20], [128, 172]);
        yz(44, 186, 4, 170)
      }
      if (k == 2) yz(28, 28, 16, 200);
      if (k == 3) {
        /* arazi haritası */
        g.lineWidth = 2;
        g.strokeStyle = '#6b5a34';
        for (let r = 0; r < 6; r++) {
          g.beginPath();
          for (let a = 0; a <= 6.4; a += .2) {
            const R0 = 22 + r * 19 + Math.sin(a * 3 + r * .4) * 8;
            g.lineTo(120 + Math.cos(a) * R0 * 1.1, 128 + Math.sin(a) * R0)
          }
          g.stroke()
        }
        g.strokeStyle = '#3d6a86';
        g.lineWidth = 6;
        g.beginPath();
        g.moveTo(0, 190);
        g.bezierCurveTo(80, 150, 150, 240, 256, 170);
        g.stroke();
        g.strokeStyle = '#a5301f';
        g.lineWidth = 5;
        ln(g, [150, 80], [176, 106]);
        ln(g, [176, 80], [150, 106])
      }
      if (k == 4) {
        g.lineWidth = 2.5;
        const N0 = [[60, 60], [190, 50], [130, 120], [60, 190], [200, 180]];
        for (const [a, b]of[[0, 2], [1, 2], [2, 3], [2, 4], [0, 3]]) ln(g, N0[a], N0[b]);
        for (const [a, b]of N0) {
          g.fillStyle = '#dcd4bd';
          g.beginPath();
          g.arc(a, b, 18, 0, 7);
          g.fill();
          g.stroke()
        }
      }
      if (k == 5) {
        ln(g, [34, 20], [34, 210], [230, 210]);
        g.strokeStyle = '#a5301f';
        g.lineWidth = 4;
        ln(g, [36, 196], [80, 170], [120, 178], [160, 110], [196, 84], [226, 34]);
        g.fillStyle = '#3b332acc';
        yz(40, 224, 2, 170)
      }
      if (k == 6) {
        /* fide çizimi */
        g.strokeStyle = '#4c6a35';
        g.lineWidth = 5;
        ln(g, [128, 220], [124, 150], [130, 60]);
        for (const [a, b, s]of[[126, 170, 1], [126, 140, -1], [128, 105, 1], [128, 80, -1]]) {
          g.beginPath();
          g.moveTo(a, b);
          g.quadraticCurveTo(a + s * 40, b - 46, a + s * 78, b - 22);
          g.quadraticCurveTo(a + s * 40, b + 4, a, b);
          g.stroke()
        }
        g.fillStyle = '#3b332acc';
        yz(18, 30, 5, 60)
      }
      if (k == 7) {
        g.strokeRect(50, 70, 156, 110);
        ln(g, [50, 70], [90, 36], [240, 36], [206, 70]);
        ln(g, [240, 36], [240, 146], [206, 180]);
        g.strokeRect(112, 100, 34, 30);
        yz(50, 204, 3, 150)
      }
      g.restore()
    }
  });
  const kp = (k, w, h, x, y, z, rx, ry, rz) => {
    const p = pl(w, h, x, y, z, rx, ry, rz), u = p[0].attributes.uv;
    for (let i = 0; i < 4; i++)
      u.setXY(i, (k % 4 + .02 + u.getX(i) * .96) / 4, (1 - (k >> 2) + .02 + u.getY(i) * .96) / 2);
    return p
  };
  const mant = tex(512, 256, g => {
    g.fillStyle = '#8f6a41';
    g.fillRect(0, 0, 512, 256);
    for (let i = 0; i < 9000; i++) {
      g.fillStyle = ['#5b3f2140', '#c0935c40', '#3a281430', '#a87b4a40'][rn() * 4 | 0];
      g.beginPath();
      g.arc(rn() * 512, rn() * 256, .6 + rn() * 2.2, 0, 7);
      g.fill()
    }
    for (let i = 0; i < 8; i++) {
      const x = rn() * 512, y = rn() * 256, r = 30 + rn() * 60, q = g.createRadialGradient(x, y, 0, x, y, r);
      q.addColorStop(0, '#2a1a0c44');
      q.addColorStop(1, '#2a1a0c00');
      g.fillStyle = q;
      g.fillRect(x - r, y - r, 2 * r, 2 * r)
    }
  });
  const ekr = tex(384, 288, g => {
    g.fillStyle = '#06140c';
    g.fillRect(0, 0, 384, 288);
    g.strokeStyle = g.fillStyle = '#6dff9a';
    g.lineWidth = 2.5;
    g.globalAlpha = .9;
    g.strokeRect(14, 14, 356, 260);
    for (let i = 0; i < 9; i++) g.fillRect(30, 34 + i * 16, 50 + rn() * 90, 6);
    g.beginPath();
    for (let i = 0; i <= 170; i += 2) g.lineTo(186 + i, 90 + Math.sin(i * .12) * 26 * Math.sin(i * .02));
    g.stroke();
    g.strokeRect(184, 40, 172, 100);
    for (let i = 0; i < 11; i++) {const h = 12 + rn() * 70; g.fillRect(186 + i * 15.5, 256 - h, 10, h)}
    for (let i = 0; i < 4; i++) g.fillRect(30, 196 + i * 18, 30 + rn() * 110, 6);
    g.globalAlpha = .25;
    g.fillStyle = '#000';
    for (let y = 0; y < 288; y += 4) g.fillRect(0, y, 384, 1.6)
  });
  const isik = ctex(cv2(128, 128, g => {
    const q = g.createRadialGradient(64, 64, 4, 64, 64, 62);
    q.addColorStop(0, '#ffcf86');
    q.addColorStop(.45, '#8a5a22');
    q.addColorStop(1, '#000');
    g.fillStyle = q;
    g.fillRect(0, 0, 128, 128)
  }));
  const cel = mm('#4c5a58', .5, .5), celA = mm('#5f6f6a', .45, .5), kro = mm('#b3b8b6', .32, .8),
    kagM = MS({map: kag, roughness: .95, side: 2});
  const L = LIB.arma = [ /* kalın tabla ve ahşap çerçeve */ G2([...[0, 1, 2, 3, 4].map(i =>
    ub(1.94, .055, .179, 0, .735 + (i % 2) * .002, -.341 + i * .182, 0, 0, 0, 1))],
    wm(1.35, 1.02, .7)),
    G2([ub(1.98, .07, .035, 0, .73, .485, 0, 0, 0, 1), ub(1.98, .07, .035, 0, .73, -.445, 0, 0, 0, 1),
      ub(.035, .07, .95, -.985, .73, .015), ub(.035, .07, .95, .985, .73, .015),
      ub(1.9, .05, .05, 0, .1, -.38, 0, 0, 0, 1), ub(.86, .04, .06, -.01, .16, .3, 0, 0, 0, 1)],
      fu2),
    /* sol: çekmeceli çelik dolap, sağ: açık raflı ayak */
    G2([ub(.5, .68, .78, -.69, .36, 0),
      ub(.035, .68, .78, .95, .36, 0), ub(.035, .68, .78, .42, .36, 0), ub(.5, .03, .78, .685, .06, 0),
      ub(.5, .025, .76, .685, .38, 0), ub(.5, .66, .02, .685, .37, -.38)],
      cel),
    G2([...[0, 1, 2, 3].map(i => ub(.45, [.13, .13, .13, .2][i], .02, -.69, [.62, .475, .33, .15][i], .395)),
      ub(1.86, .05, .03, 0, 1.16, -.43), ...[-.94, .94].map(x => ub(.05, 1.06, .05, x, 1.26, -.42)),
      ub(1.93, .05, .05, 0, 1.79, -.42)],
      celA),
    G2([...[.62, .475, .33, .17].flatMap(y =>
      [ub(.15, .016, .018, -.69, y - .012, .425), ub(.016, .016, .03, -.757, y - .012, .412),
        ub(.016, .016, .03, -.623, y - .012, .412), ub(.1, .035, .006, -.69, y + .03, .407)]),
      ...[-1, 1].flatMap(a => [ub(.06, .08, .012, a * .965, .73, .496), ub(.012, .08, .06, a * 1.005, .73, .45)])],
      kro),
    /* pano */
    G2([ub(1.84, .6, .02, 0, 1.475, -.425)], MS({map: mant, roughness: 1})),
    G2([ub(1.88, .035, .045, 0, 1.185, -.41, 0, 0, 0, 1), ub(1.88, .035, .045, 0, 1.765, -.41, 0, 0, 0, 1),
      ub(.035, .6, .045, -.92, 1.475, -.41), ub(.035, .6, .045, .92, 1.475, -.41)],
      fu),
    G2([pl(.5, .34, -.12, 1.5, -.405, 0, 0, .02), pl(.62, .42, .0, .7665, .16, -PI / 2, 0, -.05)],
      MS({map: plan0, roughness: .9, side: 2})),
    G2([kp(3, .3, .3, -.72, 1.55, -.408, 0, 0, .05), kp(0, .17, .2, -.5, 1.38, -.402, -.08, 0, -.07),
      kp(6, .18, .23, -.74, 1.32, -.4, -.1, 0, .02), kp(1, .19, .2, .27, 1.6, -.406, 0, 0, -.05),
      kp(4, .2, .2, .52, 1.55, -.405, 0, 0, .07), kp(5, .19, .17, .32, 1.35, -.401, -.09, 0, .03),
      kp(2, .16, .22, .76, 1.5, -.403, -.05, 0, -.06), kp(7, .18, .16, .57, 1.32, -.402, -.08, 0, -.03),
      kp(2, .17, .23, -.4, .767, .24, -PI / 2, 0, .3), kp(5, .17, .2, -.33, .7685, .31, -PI / 2, 0, -.12),
      kp(0, .16, .21, .42, .767, .33, -PI / 2, 0, -.35), kp(1, .15, .15, .36, .768, .0, -PI / 2, 0, .5)],
      kagM),
    /* ekran ve lamba ışığı */
    G2([pl(.25, .185, .68, .985, -.007, -.1, -.22, 0)],
      MS({color: hx('#000000'), emissive: hx('#ffffff'), emissiveMap: ekr, emissiveIntensity: 1.25, roughness: .3})),
    G2([[new THREE.CircleGeometry(.062, 18),
      new THREE.Matrix4().makeRotationX(PI / 2 + .25).setPosition(-.3, 1.128, .055)],
      [new THREE.SphereGeometry(.03, 10, 8), new THREE.Matrix4().setPosition(-.3, 1.13, .055)]],
      MS({color: hx('#ffdca0'), emissive: hx('#ffb958'), emissiveIntensity: 2.2, side: 2})),
    G2([pl(.95, .72, -.22, .7715, .12, -PI / 2, 0, 0)],
      new THREE.MeshBasicMaterial({map: isik, transparent: true, opacity: .3, blending: THREE.AdditiveBlending,
        depthWrite: false}),
      {cast: 0})];
  yap('_g', q => {
    const rod = (r, a, b, c, s = 8) => {
      const d = b.map((v, i) => v - a[i]), l = Math.hypot(...d);
      q.s(r, r, l, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2, c, s, Math.atan2(d[2], d[1]),
        -Math.asin(d[0] / l))
    }, Y = .765, KR = '#a9aeac', KY = '#1f2224';
    /* mafsallı lamba */
    q.s(.075, .085, .025, -.52, Y + .012, -.24, '#7a2a1e', 18);
    rod(.009, [-.52, Y + .02, -.24], [-.6, 1.06, -.2], KR);
    rod(.009, [-.6, 1.06, -.2], [-.34, 1.2, .0], KR);
    q.t(.02, -.6, 1.06, -.2, KY);
    q.t(.018, -.34, 1.2, .0, KY);
    q.s(.028, .085, .1, -.3, 1.175, .045, '#8f3324', 18, -.25);
    q.s(.02, .028, .03, -.303, 1.235, .03, '#7a2a1e', 12, -.25);
    /* mikroskop */
    {
      const x = -.74, z = .1;
      q.k(.15, .03, .2, x, Y + .015, z, '#2b3033', .25);
      q.k(.045, .24, .05, x - .02, Y + .15, z - .07, '#d3d0c4', .25);
      q.k(.05, .05, .13, x - .008, Y + .27, z - .02, '#d3d0c4', .25);
      q.k(.12, .014, .11, x + .004, Y + .12, z + .03, KY, .25);
      q.k(.05, .004, .022, x + .004, Y + .13, z + .03, '#a8d4d8', .25);
      rod(.024, [x - .002, Y + .24, z + .02], [x - .03, Y + .4, z - .09], '#d3d0c4', 14);
      rod(.017, [x - .03, Y + .4, z - .09], [x - .038, Y + .445, z - .12], KY, 12);
      q.s(.032, .028, .03, x + .004, Y + .235, z + .028, KY, 14);
      for (const [a, b]of[[0, .0], [.018, -.012], [-.018, -.01]])
        q.s(.009, .007, .06, x + .004 + a, Y + .19, z + .03 + b, KR, 10);
      for (const s of[-1, 1]) q.s(.022, .022, .02, x - .02 + s * .035, Y + .1, z - .07 - s * .009, KY, 14, 0, 1.57);
      q.t(.018, x + .004, Y + .05, z + .03, '#e8e2c8')
    }
    /* saha bilgisayarı: kasa, çerçeve, klavye */
    {
      const x = .7, z = -.13, r = -.22;
      q.k(.4, .3, .24, x, Y + .2, z - .02, '#6d7460', r);
      q.k(.36, .05, .26, x, Y + .025, z, '#4d5344', r);
      for (let i = 0; i < 6; i++)
        q.k(.012, .18, .005, x + .215 * Math.cos(r) + .002, Y + .2, z - .1 + i * .03, '#3c4136', r);
      for (const s of[-1, 1]) {
        q.k(.3, .02, .02, .68, .985 + s * .103, -.004, '#33382e', r, -.1);
        q.k(.02, .226, .02, .68 + s * .14 * Math.cos(r), .985, -.004 - s * .14 * Math.sin(r), '#33382e', r, -.1)
      }
      q.k(.16, .018, .03, x, Y + .36, z - .03, KY, r);
      for (let i = 0; i < 3; i++)
        q.s(.011, .011, .014, .62 + i * .03, Y + .075, .012 + i * .007, ['#c23a28', '#d6a52c', '#4f9a4a'][i], 10,
          1.57);
      q.k(.36, .022, .15, .64, Y + .012, .17, '#55594c', r);
      for (let a = 0; a < 4; a++) for (let b = 0; b < 11; b++) {
        if (a == 3 && (b < 2 || b > 8)) continue;
        const u = -.15 + b * .03, v = -.045 + a * .03;
        q.k(.024, .012, .024, .64 + u * Math.cos(r) + v * Math.sin(r), Y + .028,
          .17 - u * Math.sin(r) + v * Math.cos(r), (a + b) % 7 ? '#d2cdb8': '#a8563a', r)
      }
      rod(.006, [.84, Y + .02, .12], [.88, Y + .04, .0], KY)
    }
    /* deney şişeleri ve tüplük */
    for (const [x, z, c, s]of[[-.86, -.26, '#5fae3c', 1], [-.71, -.3, '#d58a26', .8]]) {
      q.s(.022 * s, .062 * s, .1 * s, x, Y + .055 * s, z, c, 18);
      q.s(.018 * s, .022 * s, .07 * s, x, Y + .14 * s, z, '#b9cfcc', 14);
      q.s(.024 * s, .024 * s, .01, x, Y + .178 * s, z, '#d9e4e0', 14);
      q.s(.016 * s, .013 * s, .025, x, Y + .19 * s, z, '#7a5533', 10)
    }
    q.k(.26, .014, .07, .2, Y + .075, -.32, '#8a6238');
    q.k(.26, .014, .07, .2, Y + .012, -.32, '#8a6238');
    for (const s of[-1, 1]) q.k(.014, .09, .07, .2 + s * .125, Y + .045, -.32, '#6f4c2a');
    for (let i = 0; i < 5; i++) {
      const x = .105 + i * .048;
      q.s(.013, .013, .085, x, Y + .06, -.32, ['#3f8fb5', '#b23a2a', '#5fae3c', '#d6a52c', '#7a4f9a'][i], 10);
      q.s(.013, .013, .05, x, Y + .127, -.32, '#c4d6d3', 10)
    }
    /* kitaplar, kupa, kalemler, büyüteç, devre, bant */
    for (let i = 0; i < 4; i++)
      q.k(.21 - i * .012, .034, .155, -.14, Y + .018 + i * .035, -.3, KTP[(i * 3 + 1) % KTP.length], (i - 1.5) * .13);
    q.k(.1, .012, .07, -.14, Y + .147, -.3, '#d8cfb4', .3);
    q.s(.036, .032, .085, .45, Y + .043, .2, '#cfc8b4', 16);
    q.s(.03, .03, .004, .45, Y + .083, .2, '#2c1a10', 14);
    q.k(.012, .045, .03, .49, Y + .045, .2, '#cfc8b4');
    q.s(.034, .034, .1, .42, Y + .05, -.29, '#4d5b45', 14);
    for (let i = 0; i < 6; i++)
      rod(.0045, [.42 + Math.sin(i) * .012, Y + .05, -.29 + Math.cos(i) * .012],
        [.42 + Math.sin(i) * .032, Y + .175 + i % 3 * .012, -.29 + Math.cos(i) * .03],
        ['#d6a52c', '#b23a2a', '#2f4a6a', '#d6a52c', '#22201c', '#8a6238'][i], 6);
    for (let i = 0; i < 18; i++) {
      const a = i / 18 * 6.283;
      rod(.0055, [.17 + Math.cos(a) * .048, Y + .013, .29 + Math.sin(a) * .048],
        [.17 + Math.cos(a + .37) * .048, Y + .013, .29 + Math.sin(a + .37) * .048], KR, 6)
    }
    rod(.009, [.21, Y + .012, .32], [.3, Y + .012, .385], '#3a2416', 8);
    rod(.005, [-.2, Y + .008, .36], [-.05, Y + .008, .31], '#d6a52c', 6);
    rod(.005, [-.05, Y + .008, .31], [-.035, Y + .008, .305], '#3a2a1a', 6);
    q.k(.3, .004, .03, .05, Y + .005, .0, '#b9bbb8', .12);
    q.s(.03, .03, .028, -.26, Y + .016, .06, '#26282a', 16);
    q.s(.013, .013, .029, -.26, Y + .016, .06, '#c9a86a', 12);
    q.k(.15, .006, .11, -.55, Y + .006, .27, '#2b6a43', .35);
    for (let i = 0; i < 9; i++)
      q.k(.018 + i % 3 * .01, .012, .016, -.6 + i % 3 * .045, Y + .014, .235 + (i / 3 | 0) * .032,
        ['#1c1e1f', '#c9ccc8', '#3a5a8a'][i % 3], .35);
    q.s(.009, .009, .022, -.5, Y + .02, .3, '#c9a03a', 10);
    rod(.003, [-.49, Y + .01, .25], [-.42, Y + .012, .16], '#b23a2a', 5);
    rod(.003, [-.42, Y + .012, .16], [-.45, Y + .01, .06], '#b23a2a', 5);
    /* pano iğneleri ve kırmızı ip */
    const ig = [[-.72, 1.68], [-.5, 1.47], [-.35, 1.64], [.12, 1.64],
      [.27, 1.68], [.52, 1.63], [.76, 1.6], [.32, 1.42], [-.74, 1.42], [.57, 1.385]];
    for (const [x, y]of ig) {q.t(.013, x, y, -.392, '#c23a28'); }
    for (const [a, b]of[[0, 2], [2, 3], [4, 5], [5, 6], [1, 2], [5, 7]])
      rod(.0028, [...ig[a], -.39], [...ig[b], -.39], '#b3281c', 5);
    /* pano üstü: rulo planlar ve küçük kutu */
    for (const [x, y, z, c, l]of[[-.45, 1.843, -.42, '#d9ceb0', .52],
      [-.42, 1.843, -.37, '#2b5a8c', .46], [-.44, 1.893, -.395, '#cfc6ae', .48]]) {
      q.s(.026, .026, l, x, y, z, c, 14, 0, 1.57);
      for (const s of[-1, 1]) q.s(.016, .016, .004, x + s * (l / 2 + .001), y, z, '#4a3c28', 10, 0, 1.57);
      q.s(.0275, .0275, .02, x + .05, y, z, '#8a2f22', 12, 0, 1.57)
    }
    q.k(.3, .13, .14, .6, 1.88, -.41, '#94724a', .06);
    q.k(.31, .012, .05, .6, 1.948, -.41, '#cbb583', .06);
    /* sağ raf: klasörler, akü; dolap altı ayaklar */
    for (let i = 0; i < 6; i++) {
      q.k(.055, .26, .3, .48 + i * .062, .525, .12 - i % 2 * .02,
        ['#7a2f25', '#3f5668', '#5b6440', '#8a6a3a', '#3d3f41', '#6a4230'][i]);
      q.k(.035, .07, .004, .48 + i * .062, .56, .273 - i % 2 * .02, '#ded6c0')
    }
    q.k(.24, .2, .2, .62, .175, .2, '#26292b');
    q.k(.25, .025, .21, .62, .285, .2, '#3a3e40');
    for (const [s, c]of[[-1, '#b23a2a'], [1, '#2a2c2d']]) {
      q.s(.017, .017, .035, .62 + s * .07, .31, .24, KR, 10);
      rod(.007, [.62 + s * .07, .325, .24], [.62 + s * .09, .36, .05], c, 6)
    }
    q.k(.13, .09, .004, .62, .185, .302, '#d6a52c');
    q.k(.13, .2, .2, .82, .175, .18, '#94724a', .1);
    /* pas ve boya kalkmaları */
    for (let i = 0; i < 16; i++)
      q.k(.02 + rn() * .07, .006 + rn() * .02, .003, -.9 + rn() * .42, .05 + rn() * .62, .4055,
        rn() < .6 ? '#6b3f24': '#38423f')
  });
  L.push(...LIB._g);
  delete LIB._g
}
