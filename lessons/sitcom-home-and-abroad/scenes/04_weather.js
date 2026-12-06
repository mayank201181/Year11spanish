/* Scene 4: Weather across three time frames (weather).
   Showpieces: Two-Sentence Error Diagnosis, Bespoke animated SVG Four-Pillar Weather
   Matrix (H-E-H-V across Present / Imperfect / Preterite / Simple Future), Mucho vs Muy
   Comparison, Simple Future Forecast Worked Example (hará / habrá), and Past Weather +
   y→e + llover a cántaros + el clima Grade-9 Flair Card. */
scene('weather', S => {
  const { at, end, mid } = S;
  const d = es11Director(S);

  d.add('stage', es11StageBg(d.bg));
  d.add('room', es11Room(d.bg));
  d.who('leo'); d.who('tiempo'); d.who('acento'); d.who('vega'); d.who('idiom');

  /* 1. Discovery error diagnosis ('discovery') */
  const discG = G(d.fg);
  E('rect', { x: -348, y: -190, width: 696, height: 380, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES11.bad, 'stroke-width': 4 }, discG);
  T(discG, 0, -142, 'WHY ARE BOTH OF LEO’S WEATHER LINES WRONG?', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const err1 = G(discG); tr(err1, 0, -48);
  E('rect', { x: -316, y: -42, width: 632, height: 84, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: '#EF4444', 'stroke-width': 3 }, err1);
  T(err1, -294, -6, '1. En verano en Singapur hace muy calor.', { size: 22, weight: 800, fill: '#FFFFFF' });
  T(err1, -294, 24, 'Fix: hace MUCHO calor (calor is a noun!)', { size: 17, weight: 700, fill: '#FCA5A5', font: FB });
  const x1 = cross(err1, 18, '#EF4444'); tr(x1, 282, 0);

  const err2 = G(discG); tr(err2, 0, 74);
  E('rect', { x: -316, y: -42, width: 632, height: 84, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: '#EF4444', 'stroke-width': 3 }, err2);
  T(err2, -294, -6, '2. Ayer estuvo calor y hizo lluvioso.', { size: 22, weight: 800, fill: '#FFFFFF' });
  T(err2, -294, 24, 'Fix: mixed verb pillars! → hizo calor y llovió / estuvo lluvioso', { size: 17, weight: 700, fill: '#FCA5A5', font: FB });
  const x2 = cross(err2, 18, '#EF4444'); tr(x2, 282, 0);

  /* 2. Showpiece: Bespoke SVG Four-Pillar Weather Matrix H-E-H-V ('pillars') */
  const matG = G(d.fg);
  E('rect', { x: -355, y: -242, width: 710, height: 484, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES11.gold, 'stroke-width': 4 }, matG);
  T(matG, 0, -198, 'THE 4 WEATHER PILLARS (H-E-H-V) · 3 TIME FRAMES', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const mkQuad = (cx, cy, title, tenses, words, fill, stroke, tcol) => {
    const q = G(matG); tr(q, cx, cy);
    E('rect', { x: -162, y: -86, width: 324, height: 172, rx: 16, fill, stroke, 'stroke-width': 3 }, q);
    T(q, -144, -52, title, { size: 19, weight: 800, fill: tcol });
    T(q, -144, -14, tenses, { size: 17, weight: 800, fill: '#FFFFFF', font: FB });
    T(q, -144, 22, words, { size: 16, weight: 700, fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });
    return q;
  };

  const q1 = mkQuad(-168, -76, '1. HACER + NOUN (MUCHO)', 'hace · hacía · hizo · hará', '+ **mucho calor**, frío,\n  sol, viento, buen tiempo', 'rgba(245,158,11,0.16)', '#F59E0B', '#FCD34D');
  const q2 = mkQuad(168,  -76, '2. ESTAR + ADJ (MUY)', 'está · estaba · estuvo · estará', '+ **muy nublado**, despejado,\n  lluvioso, tormentoso', 'rgba(56,189,248,0.16)', '#38BDF8', '#7DD3FC');
  const q3 = mkQuad(-168, 114, '3. HABER + NOUN (3rd SG.)', 'hay · había · hubo · habrá', '+ **tormenta**, mucha niebla,\n  chubascos, relámpagos', 'rgba(167,139,250,0.16)', '#A78BFA', '#DDD6FE');
  const q4 = mkQuad(168,  114, '4. PURE VERBS', 'llueve · llovía · llovió · lloverá', 'nieva · nevaba · nevó · nevará\n(o→ue / e→ie stem change!)', 'rgba(34,197,94,0.16)', '#22C55E', '#86EFAC');
  const quads = [q1, q2, q3, q4];

  // Decorative animated mini sun in Q1 corner
  const miniSun = sun(q1, 16); tr(miniSun, 126, -54, 0.72);

  T(matG, 0, 224, 'NEVER mix pillars: check H-E-H-V before choosing your verb!', { size: 18, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  /* 3. Mucho vs Muy Comparison ('muchomuy') */
  const mmCmp = es11Compare(d.fg,
    { title: 'HACER / HABER + NOUN → MUCHO', col: ES11.gold, body: '**calor, frío, viento, niebla** are NOUNS!\n(“the sky makes **much** heat”)\n\n• **Hace mucho calor / mucho viento**\n• **Hay mucha niebla** (fem. noun!)' },
    { title: 'ESTAR + ADJECTIVE → MUY', col: ES11.sky, body: '**nublado, despejado** are ADJECTIVES!\n\n• **Está muy nublado**\n• **Estaba muy tormentoso**\n\nNEVER write hace muy calor!' },
    { w: 730 });

  /* 4. Worked Future Forecast ('future') */
  const futCard = es11Card(d.fg,
    '**WORKED SIMPLE FUTURE WEATHER FORECAST**\nSegún el pronóstico, mañana **hará** sol por la mañana,\npero por la tarde **habrá** tormentas.\n\n• Irregular future stems: **hacer → har-** · **haber → habr-**\n• Add accented 3rd sg. **-á**: **hará** · **habrá**\n• **Habrá tormentas** stays SINGULAR even with plural storms!',
    { w: 715, size: 21, tab: 'WORKED EXAMPLE', tabCol: '#0F766E', stroke: ES11.good, boldFill: '#FFE45C' });

  /* 5. Past Weather + y→e + Idioms + Si Clause ('pastidiom') */
  const flairCard = es11Card(d.fg,
    '**PAST WEATHER & GRADE-9 FLAIR**\n• Background (Imperfect): **Cuando llegamos, nevaba y hacía frío.**\n• Whole-day summary (Preterite): **Llovió todo el día e hizo mal tiempo.**\n  (**y → e** before **/i/** sound of **hizo**, except **y hielo**!)\n• Idiom: **llover a cántaros** (pour down) · Masc. **el clima** (Greek **-ma**)\n• Si clause: **Si hace buen tiempo mañana, iremos a la playa.**',
    { w: 720, size: 20, tab: 'GRADE-9 UPGRADE', tabCol: '#B45309', stroke: ES11.gold, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { leo: { x: 205, y: 495, s: 0.94, mood: 'shock' } } })
    .shot(at('pillars') - 0.05, { set: 'stage', cast: { tiempo: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('muchomuy') - 0.05, { conf: 'acento', cast: { acento: { x: 255, y: 450, s: 1.02, mood: 'happy' } } })
    .shot(at('future') - 0.05, { set: 'room', cast: { vega: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('pastidiom') - 0.05, { set: 'stage', cast: { idiom: { x: 205, y: 470, s: 0.95, mood: 'smug' } } });

  d.pop(discG, at('discovery') + 0.06, end('discovery') + 0.2, 775, 375);
  d.pop(matG, at('pillars') + 0.06, end('pillars') + 0.2, 775, 385);
  d.pop(mmCmp, at('muchomuy') + 0.06, end('muchomuy') + 0.2, 780, 375);
  d.pop(futCard, at('future') + 0.06, end('future') + 0.2, 775, 375);
  d.pop(flairCard, at('pastidiom') + 0.06, end('pastidiom') + 0.25, 775, 380);

  return t => {
    d.upd(t);
    op(x1, P(t, mid('discovery', 0.28), 0.25, pop));
    op(x2, P(t, mid('discovery', 0.62), 0.25, pop));
    quads.forEach((q, i) => op(q, P(t, mid('pillars', 0.06 + i * 0.21), 0.26, pop)));
    if (!S.reduce) miniSun.upd(t);
  };
});
