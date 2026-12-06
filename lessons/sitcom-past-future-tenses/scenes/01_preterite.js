/* Scene 1: Preterite mastery: accents, spelling shifts & strong stems (preterite).
   Showpieces: Regular Preterite Accent Board (hablo vs habló), 3 Predictable Preterite
   Shifts Panel (-car/-gar/-zar, i→y vowel-bridge, -ir sandal), and Strong-Stem & Short
   Irregular Vault (ZERO accents!). */
scene('preterite', S => {
  const { at, end, mid } = S;
  const d = es11Director(S);

  d.add('stage', es11StageBg(d.bg));
  d.add('room', es11Room(d.bg));
  d.who('tiempo'); d.who('acento'); d.who('vega');

  /* 1. Discovery puzzle ('discovery') */
  const discG = G(d.fg);
  const discTop = es11Card(discG,
    '**PRETERITE (PRETÉRITO INDEFINIDO)**\nSingle, completed past actions (**ayer, anoche, hace dos semanas, una vez**).',
    { w: 710, size: 22, tab: 'DISCOVERY PUZZLE', tabCol: '#5B21B6', stroke: ES11.violet, boldFill: '#FFE45C' });
  tr(discTop, 0, -135);
  const discCmp = es11Compare(discG,
    { title: 'ACCENTED ENDINGS', col: ES11.sky, body: '(1) **hablé / habló**\n(2) **comí / comió**\nStress hits the **ending**!' },
    { title: 'ZERO ACCENTS!', col: ES11.bad, body: '(3) **tuve / tuvo**\n(4) **fui / fue**\nStress hits the **root** (or 1 beat)!' },
    { w: 710 });
  tr(discCmp, 0, 88);

  /* 2. Regular Preterite Accent Table ('regulars') */
  const regG = G(d.fg);
  E('rect', { x: -358, y: -242, width: 716, height: 484, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES11.gold, 'stroke-width': 4 }, regG);
  T(regG, 0, -198, 'REGULAR PRETERITE ENDINGS (MIND YO & ÉL/ELLA!)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const cols = [
    ['PERSON', -290, '#94A3B8'],
    ['-AR (hablar)', -90, '#38BDF8'],
    ['-ER / -IR (comer / vivir)', 165, '#56D69B'],
  ];
  cols.forEach(([txt, cx, col]) => T(regG, cx, -158, txt, { size: 17, weight: 800, anchor: 'middle', fill: col }));
  E('line', { x1: -332, y1: -145, x2: 332, y2: -145, stroke: 'rgba(255,255,255,0.2)', 'stroke-width': 2 }, regG);

  const regRows = [
    ['yo', 'habl**é**', 'com**í** / viv**í**', true],
    ['tú', 'hablaste (NO -s!)', 'comiste / viviste', false],
    ['él / ella', 'habl**ó**', 'com**ió** / viv**ió**', true],
    ['nosotros', 'hablamos (context!)', 'com**imos** / vivimos', false],
    ['vosotros', 'hablasteis', 'comisteis / vivisteis', false],
    ['ellos / as', 'hablaron', 'comieron / vivieron', false],
  ].map(([p, ar, er, hi], i) => {
    const r = G(regG); tr(r, 0, -112 + i * 42);
    if (hi) E('rect', { x: -332, y: -22, width: 664, height: 36, rx: 8, fill: 'rgba(245,183,49,0.16)', stroke: 'rgba(245,183,49,0.55)', 'stroke-width': 1.5 }, r);
    T(r, -290, 4, p, { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    T(r, -90, 4, ar, { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    T(r, 165, 4, er, { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
    return r;
  });

  // Accent life-saver bottom strip
  const spotBar = G(regG); tr(spotBar, 0, 178);
  E('rect', { x: -332, y: -38, width: 664, height: 76, rx: 14, fill: 'rgba(225,29,72,0.2)', stroke: '#FB7185', 'stroke-width': 3 }, spotBar);
  T(spotBar, 0, -6, '**hablo** (HA-blo = I speak)  ≠  **habló** (ha-BLÓ = he/she spoke)!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(spotBar, 0, 24, 'NEVER hablastes  ·  comemos (Present) ≠ comimos (Preterite)!', { size: 17, weight: 700, anchor: 'middle', fill: '#FECDD3', font: FB });

  /* 3. Showpiece: 3 Predictable Preterite Shifts Panel ('shifts') */
  const shG = G(d.fg);
  E('rect', { x: -362, y: -242, width: 724, height: 484, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES11.teal, 'stroke-width': 4 }, shG);
  T(shG, 0, -198, '3 PREDICTABLE PRETERITE SPELLING & SANDAL SHIFTS', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const shPanels = [
    [-232, '1. YO -CAR/-GAR/-ZAR', '#38BDF8', [
      'Before -é (yo ONLY!):',
      'buscar → **busqué**',
      'llegar → **llegué**',
      'pagar → **pagué**',
      'jugar → **jugué**',
      'empezar → **empecé**',
      'organizar → **organicé**',
      'Others normal (buscó)!',
    ]],
    [0, '2. VOWEL-BRIDGE i→y', '#F5B731', [
      '3rd person él / ellos:',
      'leer → **leyó / leyeron**',
      'oír → **oyó / oyeron**',
      'construir → **construyó**',
      '**construyeron**',
      'Accent í on tú / nos.:',
      'leí, **leíste**, **leímos**',
      'No 3 vowels in a row!',
    ]],
    [232, '3. -IR SANDAL VERBS', '#FB7185', [
      'Bottom row ONLY:',
      'e→i · o→u (él / ellos):',
      'pedir → **pidió / pidieron**',
      'preferir → **prefirió**',
      'dormir → **durmió**',
      '**durmieron**',
      'NEVER -ar or -er',
      '(pensar, volver, jugar)!',
    ]],
  ].map(([cx, title, col, lns]) => {
    const p = G(shG); tr(p, cx, 18);
    E('rect', { x: -108, y: -186, width: 216, height: 372, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, p);
    T(p, 0, -152, title, { size: 15.5, weight: 800, anchor: 'middle', fill: col });
    E('line', { x1: -92, y1: -136, x2: 92, y2: -136, stroke: col, 'stroke-width': 2, opacity: 0.5 }, p);
    lns.forEach((ln, k) => T(p, 0, -106 + k * 38, ln, { size: 15, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB }));
    return p;
  });

  /* 4. Showpiece: Strong-Stem & Short Irregular Vault ('strong') */
  const stG = G(d.fg);
  E('rect', { x: -362, y: -244, width: 724, height: 488, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: '#EF4444', 'stroke-width': 4 }, stG);
  T(stG, -334, -200, 'STRONG STEMS & SHORT IRREGULARS', { size: 22, weight: 800, anchor: 'start', fill: '#FFE45C' });
  T(stG, -334, -168, 'Endings: -e, -iste, -o, -imos, -isteis, -ieron (-eron after j)', { size: 16.5, weight: 700, anchor: 'start', fill: '#CBD5E1', font: FB });

  const stRows = [
    ['U-STEMS', 'tuv- · estuv- · pud- · pus- · sup- · anduv-', '**tuve, estuve, pude, puse, supe · tuvo · tuvieron**', ES11.sky],
    ['I-STEMS', 'hic- (c→z!) · quis- · vin-', '**hice → hizo** (NOT hico!), **quise, vine · hicieron**', ES11.gold],
    ['J-STEMS', 'dij- · traj- · conduj- · produj-', '**dije, dijo → dijeron · trajeron · condujeron** (-eron!)', ES11.violet],
    ['TWINS & SHORT', 'ir / ser · dar · ver (1 beat!)', '**fui, fuiste, fue, fueron · di / dio · vi / vio**', '#FB7185'],
  ].map(([tag, stems, ex, col], i) => {
    const r = G(stG); tr(r, 0, -108 + i * 92);
    E('rect', { x: -334, y: -38, width: 668, height: 78, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
    E('rect', { x: -322, y: -24, width: 152, height: 48, rx: 10, fill: 'rgba(0,0,0,0.45)', stroke: col, 'stroke-width': 2 }, r);
    T(r, -246, 6, tag, { size: 16, weight: 800, anchor: 'middle', fill: col });
    T(r, -154, -8, stems, { size: 16.5, weight: 700, fill: '#CBD5E1', font: FB });
    T(r, -154, 21, ex, { size: 17, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    return r;
  });

  const zeroStamp = es11Stamp(d.fg, 'ZERO ACCENTS!', '#EF4444');

  /* 5. Worked Paper 2 Q8 Card ('worked') */
  const workCard = es11Card(d.fg,
    '**EDEXCEL PAPER 2 Q8 — WORKED EXAMPLES**\n**1.** Ayer yo **llegué** tarde al instituto.\n   (**-gar → -gué** in **yo** + keep the accent on **-é**!)\n**2.** Mi hermano **hizo** la cena anoche.\n   (Strong stem **hic-**, **c → z** before **-o**, **ZERO** accent!)\n**3.** Anoche mis padres **pidieron** paella en el restaurante.\n   (**-ir** sandal verb **e → i** in 3rd-person plural!)',
    { w: 715, size: 21, tab: 'WORKED PAPER 2 Q8', tabCol: '#B91C1C', stroke: ES11.accent, boldFill: '#FFE45C' });

  d.shot(0, { set: 'stage', cast: { tiempo: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('regulars') - 0.05, { conf: 'acento', cast: { acento: { x: 255, y: 450, s: 1.02, mood: 'smug' } } })
    .shot(at('shifts') - 0.05, { set: 'room', cast: { vega: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('strong') - 0.05, { set: 'stage', cast: { tiempo: { x: 205, y: 470, s: 0.98, mood: 'smug' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { vega: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(discG, at('discovery') + 0.06, end('discovery') + 0.2, 775, 380);
  d.pop(regG, at('regulars') + 0.06, end('regulars') + 0.2, 780, 385);
  d.pop(shG, at('shifts') + 0.06, end('shifts') + 0.2, 775, 385);
  d.pop(stG, at('strong') + 0.06, end('strong') + 0.2, 775, 385);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    regRows.forEach((r, i) => op(r, P(t, mid('regulars', 0.04 + i * 0.07), 0.2, pop)));
    op(spotBar, P(t, mid('regulars', 0.52), 0.28, pop));
    shPanels.forEach((p, i) => op(p, P(t, mid('shifts', 0.04 + i * 0.28), 0.26, pop)));
    stRows.forEach((r, i) => op(r, P(t, mid('strong', 0.08 + i * 0.20), 0.24, pop)));
    const zOn = t >= mid('strong', 0.72) && t <= end('strong') + 0.22;
    op(zeroStamp, zOn ? 1 : 0);
    if (zOn) { tr(zeroStamp, 1005, 130, 0.58); zeroStamp.set(P(t, mid('strong', 0.72), 0.35, linear)); }
  };
});
