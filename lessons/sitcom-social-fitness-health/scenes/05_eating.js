/* Scene 5: Eating out, ordering & restaurant complaints (eating).
   Showpieces:
   1. PEDIR vs PREGUNTAR Restaurant Inspector Board (stamping ZERO POR AFTER PEDIR! +
      3rd-person -ir sandal preterites pidió, pidieron, durmió, prefirió),
   2. SER = Menu Category · ESTAR = Plate Today Animated Dinner Table (cold soup + dirty fork
      + es rico vs está rico meaning flip!),
   3. El Menú del Día & Polite usted Ordering Menu + Worked Past Restaurant Disaster. */
scene('eating', S => {
  const { at, end, mid } = S;
  const d = es11Director(S);

  d.add('stage', es11StageBg(d.bg));
  d.add('room', es11Room(d.bg));
  d.who('leo'); d.who('acento'); d.who('tiempo'); d.who('idiom'); d.who('vega');

  /* 1. Discovery puzzle ('discovery') */
  const discCmp = es11Compare(d.fg,
    { title: '3 SEVILLE ERRORS ✗', col: ES11.bad, body: '**Pregunté por** la cuenta\nporque mi sopa **es** fría\ny mi tenedor **es** sucio.\n\nWaiter understands —\nexaminer deducts 3 marks!' },
    { title: 'GRADE-9 PRECISION ✓', col: ES11.good, body: '**Pedí** la cuenta (no **por**!)\nporque mi sopa **está** fría\ny mi tenedor **está** sucio.\n\n**Pedir** + temporary **estar**!' },
    { w: 730 });

  /* 2. Showpiece 1: PEDIR vs PREGUNTAR Inspector Board ('pedir') */
  const pedG = G(d.fg);
  E('rect', { x: -358, y: -236, width: 716, height: 472, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES11.sky, 'stroke-width': 4 }, pedG);
  T(pedG, 0, -194, 'RESTAURANT INSPECTOR — PEDIR vs PREGUNTAR', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: PEDIR
  E('rect', { x: -330, y: -162, width: 320, height: 240, rx: 16, fill: 'rgba(56,189,248,0.16)', stroke: ES11.sky, 'stroke-width': 3 }, pedG);
  T(pedG, -170, -126, 'PEDIR (e → i)', { size: 23, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(pedG, -170, -96, 'Order / ask FOR an object', { size: 16, weight: 700, anchor: 'middle', fill: '#E0F2FE', font: FB });
  T(pedG, -170, -56, '**Yo pedí la cuenta.**', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(pedG, -170, -22, '**Mi madre pidió merluza.**', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(pedG, -170, 14, '“for” is ALREADY built in!', { size: 16, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });
  T(pedG, -170, 50, 'NEVER write: pedir por ✗', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // Right: PREGUNTAR
  E('rect', { x: 10, y: -162, width: 320, height: 240, rx: 16, fill: 'rgba(245,183,49,0.14)', stroke: ES11.gold, 'stroke-width': 3 }, pedG);
  T(pedG, 170, -126, 'PREGUNTAR (-ar)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(pedG, 170, -96, 'Ask a question / information', { size: 16, weight: 700, anchor: 'middle', fill: '#FEF3C7', font: FB });
  T(pedG, 170, -56, '**Pregunté si llevaba**', { size: 18.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(pedG, 170, -24, '**cacahuetes / frutos secos.**', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(pedG, 170, 14, 'Use with si, qué, dónde…', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(pedG, 170, 50, 'NEVER: preguntar la cuenta ✗', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // Bottom: 3rd-person -ir sandal preterite strip
  const sandBar = G(pedG); tr(sandBar, 0, 146);
  E('rect', { x: -330, y: -52, width: 660, height: 108, rx: 16, fill: 'rgba(167,139,250,0.16)', stroke: ES11.violet, 'stroke-width': 3 }, sandBar);
  T(sandBar, 0, -20, 'Q8 SANDAL PRETERITE ALERT (3rd person -IR verbs ONLY!)', { size: 18, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  T(sandBar, 0, 14, 'pedir → **pidió / pidieron**  ·  dormir → **durmió**  ·  preferir → **prefirió**', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(sandBar, 0, 42, 'Never forget e→i or o→u in él / ella / ellos!', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  /* 3. Showpiece 2: SER = Menu Category · ESTAR = Plate Today Dinner Table ('serestar') */
  const tabG = G(d.fg);
  E('rect', { x: -358, y: -244, width: 716, height: 488, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES11.good, 'stroke-width': 4 }, tabG);
  T(tabG, 0, -202, 'SER = MENU CATEGORY  ·  ESTAR = PLATE TODAY', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: SER Menu card
  E('rect', { x: -332, y: -172, width: 318, height: 248, rx: 16, fill: 'rgba(56,189,248,0.14)', stroke: ES11.sky, 'stroke-width': 3 }, tabG);
  T(tabG, -173, -138, 'SER (Inherent Trait)', { size: 20, weight: 800, anchor: 'middle', fill: ES11.sky });
  ['• El gazpacho **es** frío.', '• El pescado **es** sano.', '• El chile **es** picante.', '• **Soy** alérgico a los', '  frutos secos.'].forEach((s, i) => {
    T(tabG, -312, -98 + i * 33, s, { size: 17, weight: 700, fill: '#F8FAFC', boldFill: '#7DD3FC', font: FB });
  });

  // Right: ESTAR Plate Today (with custom illustrated bowl + fork!)
  E('rect', { x: 14, y: -172, width: 318, height: 248, rx: 16, fill: 'rgba(34,197,94,0.15)', stroke: ES11.good, 'stroke-width': 3 }, tabG);
  T(tabG, 173, -138, 'ESTAR (Right Now!)', { size: 20, weight: 800, anchor: 'middle', fill: ES11.good });

  // Illustrated soup bowl + chill wavy lines
  const bowl = G(tabG); tr(bowl, 173, -64);
  E('ellipse', { cx: 0, cy: 14, rx: 56, ry: 22, fill: '#E2E8F0', stroke: '#475569', 'stroke-width': 3 }, bowl);
  E('ellipse', { cx: 0, cy: 10, rx: 44, ry: 14, fill: '#38BDF8', stroke: '#0284C7', 'stroke-width': 2 }, bowl);
  const chillLines = G(bowl);
  [-18, 0, 18].forEach(cx => {
    E('path', { d: `M${cx},-8 Q${cx - 5},-20 ${cx},-32`, fill: 'none', stroke: '#7DD3FC', 'stroke-width': 3, 'stroke-linecap': 'round' }, chillLines);
  });

  ['• ¡La sopa **está** fría! (accent!)', '• El tenedor **está** sucio.', '• ¡La tortilla **está** riquísima!'].forEach((s, i) => {
    T(tabG, 32, -8 + i * 31, s, { size: 16.5, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  });

  // Bottom: SER RICO vs ESTAR RICO Meaning Flip!
  const ricoFlip = G(tabG); tr(ricoFlip, 0, 152);
  E('rect', { x: -332, y: -56, width: 664, height: 112, rx: 16, fill: 'rgba(245,183,49,0.16)', stroke: ES11.gold, 'stroke-width': 3 }, ricoFlip);
  T(ricoFlip, 0, -24, 'MEANING FLIP ALERT — SER RICO vs ESTAR RICO!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ricoFlip, -162, 14, 'El dueño **es** muy rico.', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#7DD3FC', font: FB });
  T(ricoFlip, -162, 40, '= wealthy / rich', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  E('line', { x1: 0, y1: -4, x2: 0, y2: 46, stroke: ES11.gold, 'stroke-width': 2.5 }, ricoFlip);
  T(ricoFlip, 162, 14, '¡El postre **está** muy rico!', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(ricoFlip, 162, 40, '= delicious / tasty!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#86EFAC', font: FB });

  /* 4. El Menú del Día & Polite usted Ordering ('menu') */
  const menuCard = es11Card(d.fg,
    '**EL MENÚ DEL DÍA & POLITE USTED REGISTER**\nSpain weekday lunch: **14:00–16:00** (dinner **la cena** after **21:00**)!\n• Courses take **de**: **De primer plato** (sopa), **de segundo plato** (pollo asado), **de postre** (flan casero).\n• Formal **usted** (NEVER **tú** with waiters!): **Perdone, ¿me puede traer un tenedor limpio, por favor? Quisiera…**\n• Paying: **¿Nos trae la cuenta?** + **una propina** (tip)!',
    { w: 715, size: 20, tab: 'ORDERING LIKE A LOCAL', tabCol: '#B45309', stroke: ES11.gold, boldFill: '#FFE45C' });

  /* 5. Worked Past Restaurant Disaster + Q7 3 Time Frames ('worked') */
  const workCard = es11Card(d.fg,
    '**WORKED PAST DISASTER + Q7 3-TIME-FRAME CHECK**\n**Mi hermano pidió** pollo asado, pero la carne **estaba** fría y el tenedor **estaba** sucio, así que **nos quejamos** al camarero.\n(Preterite events **pidió / nos quejamos** + Imperfect states **estaba**!)\n\n**Paper 2 Q7 (130–150 words):** Balance **Past** (meal/match) + **Present** (habits) + **Future** (**A partir de mañana voy a reducir…**)!',
    { w: 720, size: 20, tab: 'WORKED DISASTER & Q7', tabCol: '#0F766E', stroke: ES11.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { leo: { x: 205, y: 495, s: 0.94, mood: 'annoyed' } } })
    .shot(at('pedir') - 0.05, { conf: 'acento', cast: { acento: { x: 255, y: 450, s: 1.02, mood: 'smug' } } })
    .shot(at('serestar') - 0.05, { set: 'stage', cast: { tiempo: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('menu') - 0.05, { set: 'room', cast: { idiom: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('worked') - 0.05, { set: 'stage', cast: { vega: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(discCmp, at('discovery') + 0.06, end('discovery') + 0.2, 775, 375);
  d.pop(pedG, at('pedir') + 0.06, end('pedir') + 0.2, 780, 385);
  d.pop(tabG, at('serestar') + 0.06, end('serestar') + 0.2, 775, 388);
  d.pop(menuCard, at('menu') + 0.06, end('menu') + 0.2, 775, 375);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    op(sandBar, P(t, mid('pedir', 0.50), 0.28, pop));
    if (!S.reduce) tr(chillLines, 0, Math.sin(t * 4) * 3);
    op(ricoFlip, P(t, mid('serestar', 0.62), 0.28, pop));
  };
});
