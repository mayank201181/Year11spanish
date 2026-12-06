/* Scene 2: Imperfect vs Preterite: camera photo vs video clip (imperfect).
   Tiempo's showcase! Bespoke animated SVG Imperfect Formation + SIV 3 Irregulars,
   Imperfect Background Wave pierced by Preterite Lightning Bolt + WATERS mnemonic +
   había vs hubo split, Mientras + Radio Marca commentary, and worked holiday combos. */
scene('imperfect', S => {
  const { at, end, mid } = S;
  const d = es11Director(S);

  d.add('stage', es11StageBg(d.bg));
  d.add('room', es11Room(d.bg));
  d.who('leo'); d.who('tiempo'); d.who('idiom'); d.who('vega');

  /* 1. Discovery contrast ('discovery') */
  const discCmp = es11Compare(d.fg,
    { title: 'A. IMPERFECT (VIDEO)', col: ES11.sky, body: 'Cuando **tenía** diez años,\n**jugaba** al tenis todos los sábados.\n\nOngoing age & repeated **used to** habit!' },
    { title: 'B. PRETERITE (PHOTO)', col: ES11.bad, body: 'El sábado pasado **jugué** un partido y **gané**.\n\nBounded, completed events that moved the plot!' },
    { w: 720 });

  /* 2. Imperfect Formation + SIV ('forms') */
  const formG = G(d.fg);
  E('rect', { x: -360, y: -242, width: 720, height: 484, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES11.sky, 'stroke-width': 4 }, formG);
  T(formG, 0, -198, 'THE IMPERFECT: 99.9% REGULAR + ONLY 3 IRREGULARS!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Regular boxes
  const regL = G(formG); tr(regL, -172, -88);
  E('rect', { x: -162, y: -74, width: 324, height: 148, rx: 16, fill: 'rgba(56,189,248,0.14)', stroke: ES11.sky, 'stroke-width': 3 }, regL);
  T(regL, 0, -40, '-AR VERBS (hablar)', { size: 19, weight: 800, anchor: 'middle', fill: ES11.sky });
  T(regL, 0, -6, 'habl**aba** · habl**abas** · habl**aba**', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(regL, 0, 24, 'habl**ábamos** · hablabais · hablaban', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(regL, 0, 56, 'Accent ONLY on nosotros (-ábamos)!', { size: 15, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  const regR = G(formG); tr(regR, 172, -88);
  E('rect', { x: -162, y: -74, width: 324, height: 148, rx: 16, fill: 'rgba(34,197,94,0.14)', stroke: ES11.good, 'stroke-width': 3 }, regR);
  T(regR, 0, -40, '-ER / -IR VERBS (comer / vivir)', { size: 19, weight: 800, anchor: 'middle', fill: ES11.good });
  T(regR, 0, -6, 'com**ía** · com**ías** · com**ía**', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(regR, 0, 24, 'com**íamos** · com**íais** · com**ían**', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(regR, 0, 56, 'Written accent on í in ALL SIX forms!', { size: 15, weight: 700, anchor: 'middle', fill: '#BBF7D0', font: FB });

  // SIV Vault box
  const sivBox = G(formG); tr(sivBox, 0, 118);
  E('rect', { x: -334, y: -96, width: 668, height: 194, rx: 16, fill: 'rgba(139,92,246,0.18)', stroke: ES11.violet, 'stroke-width': 3 }, sivBox);
  T(sivBox, 0, -60, 'THE ONLY 3 IRREGULARS IN THE ENTIRE TENSE — SIV!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const sivCards = [
    [-214, 'S · SER', 'era, eras, era', '**éramos**, erais, eran', '#38BDF8'],
    [0,    'I · IR', 'iba, ibas, iba', '**íbamos**, ibais, iban', '#A78BFA'],
    [214,  'V · VER', 'veía, veías, veía', '**veíamos**, veíais, veían', '#FB7185'],
  ].map(([cx, hd, l1, l2, col]) => {
    const c = G(sivBox); tr(c, cx, 18);
    E('rect', { x: -98, y: -52, width: 196, height: 112, rx: 14, fill: 'rgba(15,23,42,0.85)', stroke: col, 'stroke-width': 2.5 }, c);
    T(c, 0, -22, hd, { size: 19, weight: 800, anchor: 'middle', fill: col });
    T(c, 0, 8, l1, { size: 15.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
    T(c, 0, 36, l2, { size: 15.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
    return c;
  });

  /* 3. Showpiece: Imperfect Background Wave vs Preterite Lightning Bolt + WATERS ('split') */
  const splitG = G(d.fg);
  E('rect', { x: -362, y: -246, width: 724, height: 492, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES11.violet, 'stroke-width': 4 }, splitG);
  T(splitG, 0, -204, 'IMPERFECT WAVE vs PRETERITE LIGHTNING BOLT', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Animated wave canvas
  E('rect', { x: -336, y: -182, width: 672, height: 212, rx: 16, fill: 'rgba(30,41,59,0.92)', stroke: 'rgba(148,163,184,0.35)', 'stroke-width': 2 }, splitG);
  // Timeline baseline
  E('line', { x1: -312, y1: -50, x2: 312, y2: -50, stroke: '#64748B', 'stroke-width': 3 }, splitG);
  E('polygon', { points: '316,-50 302,-58 302,-42', fill: '#64748B' }, splitG);
  T(splitG, 308, -24, 'Past Timeline →', { size: 14, weight: 700, anchor: 'end', fill: '#94A3B8', font: FB });

  // Continuous sine wave (Imperfect)
  const wavePath = E('path', { d: '', fill: 'none', stroke: '#38BDF8', 'stroke-width': 6, 'stroke-linecap': 'round' }, splitG);
  const impTag = G(splitG); tr(impTag, -148, -146);
  E('rect', { x: -170, y: -22, width: 340, height: 42, rx: 10, fill: 'rgba(56,189,248,0.22)', stroke: '#38BDF8', 'stroke-width': 2.5 }, impTag);
  T(impTag, 0, 7, 'IMPERFECTO: Mientras estudiaba…', { size: 17.5, weight: 800, anchor: 'middle', fill: '#BAE6FD' });
  T(splitG, -148, -2, 'hacía frío · eran las ocho · estaba cansada', { size: 15.5, weight: 700, anchor: 'middle', fill: '#7DD3FC', font: FB });

  // Interrupting Preterite Lightning Bolt
  const boltG = G(splitG); tr(boltG, 130, -82);
  E('line', { x1: 0, y1: -42, x2: 0, y2: 74, stroke: '#EF4444', 'stroke-width': 4, 'stroke-dasharray': '7 5' }, boltG);
  const strikeBolt = bolt(boltG, 0.58, '#EF4444'); tr(strikeBolt, 0, -8, 0.58);
  E('circle', { cx: 0, cy: 32, r: 12, fill: '#EF4444', stroke: '#FFFFFF', 'stroke-width': 3 }, boltG);
  const pretTag = G(splitG); tr(pretTag, 178, -148);
  E('rect', { x: -140, y: -22, width: 280, height: 42, rx: 10, fill: 'rgba(239,68,68,0.25)', stroke: '#EF4444', 'stroke-width': 2.5 }, pretTag);
  T(pretTag, 0, 7, 'PRETÉRITO: …sonó mi móvil!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FECACA' });
  T(splitG, 168, 12, 'Single completed interruption!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // WATERS 6-pill grid
  T(splitG, 0, 62, 'IMPERFECT SCENE-SETTING MNEMONIC: W·A·T·E·R·S', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const wItems = [
    ['W', 'Weather · llovía'], ['A', 'Age · tenía 10 años'], ['T', 'Time · eran las 6'],
    ['E', 'Emotion · estaba feliz'], ['R', 'Repeated · iba cada día'], ['S', 'Setting · mientras leía'],
  ].map(([let_, txt], i) => {
    const col = i % 3, row = Math.floor(i / 3);
    const g = G(splitG); tr(g, -220 + col * 220, 96 + row * 48);
    E('rect', { x: -102, y: -18, width: 204, height: 38, rx: 10, fill: 'rgba(56,189,248,0.14)', stroke: ES11.sky, 'stroke-width': 2 }, g);
    T(g, -88, 7, let_, { size: 18, weight: 800, fill: '#FFE45C' });
    T(g, -64, 6, txt, { size: 14, weight: 700, fill: '#F8FAFC', font: FB });
    return g;
  });

  // Había vs Hubo footer
  const habBar = G(splitG); tr(habBar, 0, 206);
  E('rect', { x: -336, y: -24, width: 672, height: 48, rx: 12, fill: 'rgba(245,183,49,0.16)', stroke: ES11.gold, 'stroke-width': 2.5 }, habBar);
  T(habBar, 0, 7, '**había** = background (**había cola**)  vs  **hubo** = sudden event (**hubo tormenta**)!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 4. Side-by-Side Contrast + Football Commentary ('contrast') */
  const conG = G(d.fg);
  const conCmp = es11Compare(conG,
    { title: 'MIENTRAS = IMPERFECT', col: ES11.sky, body: '**Mientras caminaba** al colegio, empezó a llover.\n(NEVER Mientras caminé!)\nSimultaneous: **Mientras yo cocinaba, mi madre leía.**' },
    { title: 'PLOT CHAIN = PRETERITE', col: ES11.gold, body: 'Sequence of completed steps:\nPrimero **desayuné**, luego **salí** y **cogí** el autobús.\nFinished one after another!' },
    { w: 720 });
  tr(conCmp, 0, -90);
  const footBar = es11Card(conG,
    '**RADIO MARCA FOOTBALL COMMENTARY:**\n**Controlaba** el balón en el área (Imperfect build-up)…\n¡**disparó** y **marcó** un golazo! (Preterite strike!)',
    { w: 720, size: 20, tab: 'REAL-WORLD SPANISH', tabCol: '#0F766E', stroke: ES11.teal, boldFill: '#FFE45C' });
  tr(footBar, 0, 162);

  /* 5. Worked Holiday Combos ('worked') */
  const workCard = es11Card(d.fg,
    '**WORKED IMPERFECT + PRETERITE COMBOS**\n**1.** El domingo pasado **hacía** mucho sol cuando **salimos** del hotel.\n   (Weather background → **hacía** · Completed exit → **salimos**)\n**2.** Cuando **íbamos** al cine, **vimos** un accidente.\n   (Ongoing action in progress → **íbamos**, keep accent on **í**!)\n**3.** Paper 2 Q7 pair: **Aunque llovía, decidimos salir.**',
    { w: 715, size: 21, tab: 'WORKED EXAMPLES', tabCol: '#5B21B6', stroke: ES11.violet, boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { leo: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('forms') - 0.05, { conf: 'tiempo', cast: { tiempo: { x: 255, y: 450, s: 1.04, mood: 'smug' } } })
    .shot(at('split') - 0.05, { set: 'stage', cast: { tiempo: { x: 205, y: 470, s: 0.98, mood: 'happy' } } })
    .shot(at('contrast') - 0.05, { set: 'stage', cast: { idiom: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { vega: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(discCmp, at('discovery') + 0.06, end('discovery') + 0.2, 775, 375);
  d.pop(formG, at('forms') + 0.06, end('forms') + 0.2, 780, 385);
  d.pop(splitG, at('split') + 0.06, end('split') + 0.2, 775, 385);
  d.pop(conG, at('contrast') + 0.06, end('contrast') + 0.2, 775, 380);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    sivCards.forEach((c, i) => op(c, P(t, mid('forms', 0.45 + i * 0.14), 0.24, pop)));

    // Animate Imperfect sine wave smoothly
    const ph = S.reduce ? 0 : t * 2.2;
    const pts = [];
    for (let x = -304; x <= 284; x += 28) {
      pts.push([x, -82 + Math.sin(x * 0.036 - ph) * 18]);
    }
    attr(wavePath, 'd', openPath(pts));

    op(boltG, P(t, mid('split', 0.48), 0.25, pop));
    op(pretTag, P(t, mid('split', 0.50), 0.25, pop));
    wItems.forEach((w, i) => op(w, P(t, mid('split', 0.10 + i * 0.07), 0.2, pop)));
    op(habBar, P(t, mid('split', 0.72), 0.26, pop));
  };
});
