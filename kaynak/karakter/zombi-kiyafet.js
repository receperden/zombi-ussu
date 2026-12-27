/* KONU: Zombilerin kıyafet, ten, saç, yara ve boy çeşitleri; mesleğe göre giyinenler */
/* Kıyafet ayrı parça değildir: aynı modelin üstüne boyanır, çizilen parça sayısı artmaz.
   uH üst, uZP pantolon, uZT ten, uZS saç, uZA aksesuar rengi; uZK: x kıyafet, y kol (0 kısa, 1 uzun), z yaranın yeri, w saç gürlüğü */
const zkU = () => ({uH: {value: new V3(1, 1, 1)}, uZP: {value: new V3(1, 1, 1)}, uZT: {value: new V3(1, 1, 1)},
  uZS: {value: new V3(.02, .015, .01)}, uZA: {value: new V3(.3, .02, .02)},
  uZK: {value: new THREE.Vector4(0, 0, 0, 0)}}),
  ZKF = 'uniform vec3 uH,uZP,uZT,uZS,uZA;uniform vec4 uZK;\n' +
    'float zb(float a,float b,float x){return smoothstep(a-.004,a+.004,x)*(1.-smoothstep(b-.004,b+.004,x));}\n',
  /* yürüyen: üst, kol, pantolon, ten, saç; sonra mesleğin parçaları */
  ZKN = `float ax=abs(vR.x),on=step(.0,vR.z),ka=1.-smoothstep(.02,.06,c.r-c.g*1.15);
  float sh=smoothstep(.93,.97,vR.y)*(1.-smoothstep(1.5,1.54,vR.y))*smoothstep(-.004,.02,c.b-c.r+.012);
  float kl=smoothstep(.2,.23,ax)*(1.-smoothstep(.555,.57,ax))*step(.9,vR.y)*uZK.y;sh=max(sh,kl*max(ka,.75));
  float pn=smoothstep(.1,.13,vR.y)*(1.-smoothstep(.92,.95,vR.y))*(1.-smoothstep(.24,.27,ax));
  float te=(1.-sh)*(1.-pn)*step(.14,vR.y);
  c=mix(c,c*uZT,te*ka);c=mix(c,vec3(l)*uZP*1.35+uZP*.006,pn*ka);
  c=mix(c,(vec3(l)*1.5+.012+kl*.03)*uH,sh);
  float sc=smoothstep(1.69,1.72,vR.y+(n3(vR*60.)-.5)*.05+max(0.,.045-vR.z)*1.2-max(0.,vR.z-.07)*.5)*step(1.57,vR.y);c=mix(c,uZS*(.55+.9*n3(vR*vec3(150.,30.,150.))),sc*uZK.w);
  float tb=zb(.95,1.5,vR.y)*(1.-smoothstep(.2,.215,ax)),k=uZK.x,w=0.;vec3 q=c;
  if(k>.5&&k<1.5){q=mix(q,vec3(.012,.012,.014)*(1.+n3(vR*50.)),on*zb(1.08,1.5,vR.y)*(1.-smoothstep(.013+.02*(1.5-vR.y)*.6,.017+.02*(1.5-vR.y)*.6,ax)));
    q=mix(q,vec3(.42,.3,.05),on*(1.-smoothstep(.016,.021,length(vec2(vR.x-.085,(vR.y-1.345)*.8)))));q=mix(q,uZA,(1.-on)*zb(1.3,1.375,vR.y)*zb(-.11,.11,vR.x));
    q=mix(q,uZA*.8,zb(1.35,1.4,vR.y)*zb(.24,.3,ax));q=mix(q,vec3(.01),zb(.925,.975,vR.y)*(1.-smoothstep(.24,.26,ax)));q=mix(q,vec3(.35),on*zb(.93,.97,vR.y)*zb(-.022,.022,vR.x));}
  else if(k<2.5&&k>1.5){float v=on*smoothstep(0.,.008,(vR.y-1.17)*.34-ax);q=mix(q,vec3(.014,.013,.015)*(1.+n3(vR*40.)),tb*(1.-v)*(1.-smoothstep(.155,.165,ax)));
    q=mix(q,uZA,on*zb(1.465,1.5,vR.y)*(1.-smoothstep(.035,.04,ax))*step(.006,ax-.0));q=mix(q,vec3(.25),on*(1.-smoothstep(.005,.008,length(vec2(vR.x,mod(vR.y,.055)-.027))))*zb(.97,1.16,vR.y));
    q=mix(q,vec3(.16,.15,.14)*(.6+.6*n3(vR*12.)),on*zb(.58,.95,vR.y)*(1.-smoothstep(.17,.18,ax)));}
  else if(k<3.5&&k>2.5){float a=on*max(zb(.62,1.3,vR.y)*(1.-smoothstep(.15,.16,ax)),zb(1.29,1.52,vR.y)*zb(.07,.1,ax));q=mix(q,uZA*(.7+.6*n3(vR*14.)),a);
    q=mix(q,uZA*.45,on*zb(.93,.95,vR.y)*(1.-smoothstep(.15,.16,ax)));q=mix(q,uZA*.45,on*zb(1.0,1.008,vR.y)*zb(-.09,.09,vR.x));q=mix(q,vec3(.5),on*zb(1.23,1.262,vR.y)*zb(.035,.105,vR.x));q=mix(q,vec3(.03),on*zb(1.24,1.25,vR.y)*zb(.045,.092,vR.x));}
  else if(k<4.5&&k>3.5){float y=tb*(1.-on*(1.-smoothstep(.008,.014,ax)));q=mix(q,uZA*(.55+.7*n3(vR*10.)),y);float r=max(zb(1.03,1.075,vR.y),max(zb(1.17,1.215,vR.y),zb(1.215,1.5,vR.y)*zb(.085,.125,ax)));q=mix(q,vec3(.5,.52,.48)*(.6+.6*n3(vR*30.)),r*y);}
  else if(k<5.5&&k>4.5){float o=on*(1.-smoothstep(.026+.05*max(0.,vR.y-1.2),.032+.05*max(0.,vR.y-1.2),ax)),b=max(zb(.62,1.5,vR.y)*(1.-smoothstep(.24,.26,ax)),kl);q=mix(q,vec3(.42,.42,.38)*(.62+.5*n3(vR*9.)),b*(1.-o));
    q=mix(q,uZA,(1.-smoothstep(.25,.26,ax))*zb(.95,1.52,vR.y)*o);q=mix(q,vec3(.12,.13,.13),on*zb(.96,.968,vR.y)*zb(.06,.15,ax));q=mix(q,vec3(.45,.02,.02),on*max(zb(1.29,1.34,vR.y)*zb(.082,.098,vR.x),zb(1.307,1.323,vR.y)*zb(.065,.115,vR.x)));}
  else if(k<6.5&&k>5.5){float v=on*smoothstep(0.,.008,(vR.y-1.14)*.26-ax);q=mix(q,vec3(.36,.36,.34)*(.7+.4*n3(vR*20.)),v*tb);q=mix(q,uZA,v*tb*(1.-smoothstep(.016,.02,ax)));q=mix(q,uH*.05,on*tb*(1.-v)*(1.-smoothstep(.012,.018,abs((vR.y-1.14)*.26+.022-ax)))*step(1.16,vR.y));q=mix(q,vec3(.01),on*(1.-smoothstep(.006,.009,length(vec2(vR.x-.012,mod(vR.y,.08)-.04))))*zb(.98,1.13,vR.y));}
  else if(k>6.5&&k<7.5){q=mix(q,uZA*(.5+.9*l*4.),step(.5,fract(vR.y*11.))*max(tb,kl)*sh);}
  else if(k>7.5){q=mix(q,uZA*(.6+l*3.),on*zb(1.2,1.33,vR.y)*(1.-smoothstep(.1,.105,ax))*sh);}
  c=q*mix(1.,.72+.5*n3(vR*6.+uZK.z),step(.5,k));vec3 vY=vR+uZK.z;
`;
{
  /* şapkalar: başın duruş ölçüsünde, tek kemiğe bağlı, az yüzlü */
  const Z0 = .03, yer = (y, z, x, h, d, a = 0) =>
    new THREE.Matrix4().makeRotationX(a).setPosition(0, y, z).multiply(new THREE.Matrix4().makeScale(x, h, d)),
    kub = (y, h, x, z) => [new THREE.SphereGeometry(1, 12, 4, 0, 6.2832, 0, 1.5708), yer(y, Z0, x, h, z)],
    boru = (y, h, r0, r1, k) => [new THREE.CylinderGeometry(r1, r0, 1, 12, 1), yer(y, Z0, 1, h, k)],
    /* siperlik: önde yarım daire */
    sip = (y, z, x, d, a) => [new THREE.CylinderGeometry(1, 1, 1, 8, 1, 0, 6.2832), yer(y, z, x, .009, d, a)];
  const M = (c, r = .85) => MS({color: hx(c), roughness: r, side: 2});
  LIB.zkGuv = [{g: merge([boru(1.752, .035, .104, .104, 1.2), boru(1.785, .032, .104, .132, 1.17),
    kub(1.8, .022, .132, .154)]), m: M('#1f2a40')},
    {g: merge([sip(1.738, .15, .088, .07, .35)]), m: M('#0b0c0e', .3)},
    {g: merge([[new THREE.BoxGeometry(.034, .036, .01), yer(1.782, .173, 1, 1, 1, -.35)]]), m: M('#a98a3a', .35)}];
  LIB.zkBar = [{g: merge([kub(1.748, .088, .114, .134), boru(1.748, .009, .132, .13, 1.17),
    sip(1.746, .15, .09, .07, .15), [new THREE.BoxGeometry(.03, .02, .2), yer(1.832, Z0, 1, 1, 1)]]), m: M('#c08f16', .5)}];
  LIB.zkSap = [{g: merge([kub(1.742, .082, .105, .124), sip(1.744, .165, .075, .085, .22)]), m: M('#245a35')}]
}
/* üst, pantolon, ten, saç renkleri */
const ZKR = {
  u: [[.55, .75, 1.3], [1.25, .8, .55], [.75, 1.05, .6], [1.2, 1.15, 1.05], [.62, .62, .66], [1.3, .45, .4],
    [1.15, .95, .35], [.5, 1, 1], [.85, .6, 1.05], [.35, .36, .4]],
  p: [[.75, .95, 1.25], [.4, .42, .46], [1.15, .95, .65], [.7, .75, .5], [.55, .42, .32], [1, 1, 1.02]],
  t: [[1, 1, 1], [1.12, .98, .88], [.72, .62, .52], [.62, .5, .4], [.85, .98, .8], [1.05, .92, .98]],
  s: [[.018, .013, .009], [.05, .026, .012], [.12, .075, .03], [.13, .125, .115], [.075, .02, .008]],
  a: [[.32, .3, .26], [.05, .09, .2], [.28, .05, .04], [.24, .17, .04], [.03, .03, .035]]
},
  /* iş: [kıyafet, kol, üst, pantolon, aksesuar, şapka] */
  ZKI = {guvenlik: [1, 1, [.42, .52, .78], [.3, .33, .42], [.42, .3, .04], 'zkGuv'],
    garson: [2, 1, [2.1, 2.05, 1.95], [.28, .28, .3], [.3, .02, .02]],
    market: [3, 0, [1.7, 1.65, 1.5], [.5, .55, .65], [.03, .17, .06], 'zkSap'],
    isci: [4, 1, [.6, .7, .95], [.45, .55, .8], [.62, .17, .02], 'zkBar'],
    saglik: [5, 1, [.8, 1.2, 1.2], [.7, 1.1, 1.1], [.05, .2, .2]],
    takim: [6, 1, [.42, .43, .5], [.42, .43, .5], [.2, .02, .03]]};
/* AVM'de zombi doğduğu yerin işini giyer; başka haritalarda meslek seyrektir */
function zkIs(u) {
  if (G.sg) return sgIs(u);
  const q = R();
  if (G.avm) {
    const o = avOda(u.x / T, u.y / T), t = o && o.tip, k = o && o.k;
    if (q < .6) {
      if (/kafe|lokanta/.test(t) || k == 'yemek' || k == 'mutfak') return 'garson';
      if (t == 'market') return 'market';
      if (t == 'eczane') return 'saglik';
      if (t == 'yapi' || k == 'teknik') return 'isci';
      if (k == 'ofis') return /üvenlik/.test(o.ad) ? 'guvenlik': 'takim';
      if (t == 'kuyum') return q < .3 ? 'guvenlik': 'takim'
    }
    return q > .92 ? 'guvenlik': q > .88 ? 'isci': q > .85 ? 'takim': ''
  }
  return q < .05 ? 'isci': q < .08 ? 'takim': q < .1 ? 'saglik': q < .115 ? 'guvenlik': ''
}
/* zombinin kılığı bir kez seçilir, gözden kaybolup dönünce değişmez */
function zkSec(u) {
  if (u.kiy) return u.kiy;
  const s = l => l[R() * l.length | 0], is = u.type == 'walker' ? zkIs(u): '', i = ZKI[is];
  return u.kiy = {k: i ? i[0]: R() < .6 ? 0: R() < .55 ? 7: 8, y: i ? i[1]: R() < .4 ? 1: 0,
    h: i ? i[2]: s(ZKR.u), p: i ? i[3]: s(ZKR.p), a: i ? i[4]: s(ZKR.a), sp: i && R() < .75 ? i[5]: 0, t: s(ZKR.t),
    s: s(ZKR.s), g: R() < .22 ? 0: 1, z: R() * 9}
}
function zkGiy(u, U) {
  const q = zkSec(u);
  U.uH.value.set(...q.h);
  U.uZP.value.set(...q.p);
  U.uZT.value.set(...q.t);
  U.uZS.value.set(...q.s);
  U.uZA.value.set(...q.a);
  U.uZK.value.set(q.k, q.y, q.z, q.g)
}
