/* Scene 2: Holidays & hotel disasters (holidays).
   Showpieces: Bespoke animated SVG Preterite-Action vs Imperfect-Background Split Board
   & Timeline (guide.ts hotel complaint), 3 Preposition Traps Ladder, Reflexive Accommodation
   & Parador Card, Polite Hotel Request + el/la guía Distractor, and -car/-gar/-zar +
   Frozen Singular 'había' Worked Example. */
scene('holidays', S => {
  const { at, end, mid } = S;
  const d = es11Director(S);

  d.add('stage', es11StageBg(d.bg));
  d.add('room', es11Room(d.bg));
  d.who('leo'); d.who('tiempo'); d.who('idiom'); d.who('vega'); d.who('acento');

  /* 1. Discovery hotel complaint card ('discovery') */
  const discCard = es11Card(d.fg,
    '**PAPER 2 Q7 HOTEL COMPLAINT PUZZLE**\nCuando **llegamos** al albergue juvenil,\nla habitación **estaba** sucia y el aire acondicionado\nno **funcionaba**, así que **hablé** con el recepcionista.\n\nWhy **llegamos / hablé** (Preterite) beside **estaba / funcionaba** (Imperfect)?',
    { w: 710, size: 22, tab: 'DISCOVERY PUZZLE', tabCol: '#B45309', stroke: ES11.gold, boldFill: '#FFE45C' });

  /* 2. Showpiece: Preterite-Action vs Imperfect-Background Split Board ('split') */
  const splitG = G(d.fg);
  E('rect', { x: -355, y: -242, width: 710, height: 484, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES11.violet, 'stroke-width': 4 }, splitG);
  T(splitG, 0, -198, 'PRETERITE PLOT vs IMPERFECT BACKGROUND', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Upper band: IMPERFECTO (Camera Photo)
  const impBox = G(splitG); tr(impBox, 0, -88);
  E('rect', { x: -325, y: -74, width: 650, height: 148, rx: 16, fill: 'rgba(139,92,246,0.22)', stroke: '#A78BFA', 'stroke-width': 3 }, impBox);
  T(impBox, -300, -40, 'IMPERFECTO = Ongoing Background Scene (Camera Photo)', { size: 20, weight: 800, fill: '#DDD6FE' });
  const impLines = [
    '• La habitación **estaba** sucia y **había** muchísimo ruido.',
    '• El aire acondicionado no **funcionaba** / ascensor **estaba** averiado.',
    '• No **había** toallas ni jabón cuando entramos.',
  ].map((s, i) => T(impBox, -300, -4 + i * 31, s, { size: 18, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB }));

  // Lower band: PRETÉRITO Timeline
  const pretBox = G(splitG); tr(pretBox, 0, 110);
  E('rect', { x: -325, y: -96, width: 650, height: 196, rx: 16, fill: 'rgba(245,158,11,0.12)', stroke: ES11.gold, 'stroke-width': 3 }, pretBox);
  T(pretBox, -300, -62, 'PRETÉRITO = Completed Plot Events Along the Timeline', { size: 20, weight: 800, fill: '#FFE45C' });

  const tlLine = arrow(pretBox, -280, 12, 285, 12, { color: '#F8FAFC', width: 5 });
  const nodes = [
    [-205, '1. Llegamos', 'we arrived', '#EF4444'],
    [0,    '2. Me quejé', 'I complained', '#F59E0B'],
    [200,  '3. Nos dieron', 'free new room!', '#22C55E'],
  ].map(([nx, sp, en, col]) => {
    const n = G(pretBox); tr(n, nx, 12);
    E('circle', { r: 14, fill: col, stroke: '#FFFFFF', 'stroke-width': 3 }, n);
    T(n, 0, -26, sp, { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(n, 0, 42, en, { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return n;
  });
  T(pretBox, 0, 82, 'Plant one 2-sentence mini-disaster + resolution in Paper 2 Q7!', { size: 17, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  /* 3. Three Preposition Traps ('preps') */
  const prepSteps = es11Steps(d.fg, '3 TINY PREPOSITION TRAPS THAT DROP EASY MARKS', [
    ['1. Holiday', '**ir de vacaciones** (plural — NEVER en!)'],
    ['2. Transport', '**en avión / tren / barco** · **a pie / a caballo**'],
    ['3. No para!', '**buscar / pagar / esperar** → **busqué un hotel**'],
  ], { w: 725, stroke: ES11.gold });

  /* 4. Reflexive Accommodation & Parador Card ('accom') */
  const accCard = es11Card(d.fg,
    '**ACCOMMODATION & REFLEXIVE VERBS (me / nos)**\n• **alojarse en / quedarse en** (action on oneself!)\n  **Nos alojamos en un parador** (castle/palace hotel — Granada!)\n  **Me quedé** en **una pensión** / **un albergue juvenil** / **un camping**\n• **reservar con antelación** · **habitación doble con vistas al mar**\n• **pensión completa** (all meals) vs **media pensión** (breakfast + dinner)',
    { w: 715, size: 21, tab: 'STAYING ABROAD', tabCol: '#0F766E', stroke: ES11.teal, boldFill: '#FFE45C' });

  /* 5. Polite Request + el/la guía Distractor ('polite') */
  const polG = G(d.fg);
  const polTop = es11Card(polG,
    '**POLITE HOTEL SPEAKING REQUEST:**\n**¿Podría cambiarme de habitación, por favor?**\n(Could you move me to another room, please?)',
    { w: 710, size: 23, tab: 'POLITE USTED', tabCol: '#0284C7', stroke: ES11.sky, boldFill: '#FFE45C' });
  tr(polTop, 0, -108);
  const guiaCmp = es11Compare(polG,
    { title: 'EL / LA GUÍA TURÍSTICO/A', col: ES11.good, body: 'The **human tour guide**!\n(Person leading the tour)' },
    { title: 'LA GUÍA TURÍSTICA', col: ES11.gold, body: 'The **printed guidebook**!\n(Classic Paper 1 & 2 distractor)' },
    { w: 710 });
  tr(guiaCmp, 0, 118);

  /* 6. Worked Q8 Gap: -car/-gar/-zar + Frozen Singular había ('worked') */
  const workCard = es11Card(d.fg,
    '**WORKED PAPER 2 Q8 — PRETERITE + HABÍA**\nEl verano pasado **busqué** una pensión barata,\npero por desgracia no **había** toallas limpias.\n\n• **yo** preterite shifts: **-car → -qué** (**busqué, saqué**),\n  **-gar → -gué** (**llegué**), **-zar → -cé** (**empecé**)\n• Impersonal **haber** stays SINGULAR: **hay, había, hubo, habrá**!',
    { w: 715, size: 21, tab: 'WORKED EXAMPLE', tabCol: '#B91C1C', stroke: ES11.accent, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { leo: { x: 205, y: 495, s: 0.94, mood: 'shock' } } })
    .shot(at('split') - 0.05, { set: 'stage', cast: { tiempo: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('preps') - 0.05, { set: 'stage', cast: { idiom: { x: 205, y: 470, s: 0.95, mood: 'annoyed' } } })
    .shot(at('accom') - 0.05, { set: 'room', cast: { vega: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('polite') - 0.05, { set: 'stage', cast: { idiom: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('worked') - 0.05, { conf: 'acento', cast: { acento: { x: 255, y: 450, s: 1.02, mood: 'smug' } } });

  d.pop(discCard, at('discovery') + 0.06, end('discovery') + 0.2, 775, 375);
  d.pop(splitG, at('split') + 0.06, end('split') + 0.2, 775, 385);
  d.pop(prepSteps, at('preps') + 0.06, end('preps') + 0.2, 775, 375);
  d.pop(accCard, at('accom') + 0.06, end('accom') + 0.2, 775, 375);
  d.pop(polG, at('polite') + 0.06, end('polite') + 0.2, 775, 380);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.25, 780, 380);

  return t => {
    d.upd(t);
    tlLine.set(P(t, mid('split', 0.05), 0.7, ease));
    nodes.forEach((n, i) => op(n, P(t, mid('split', 0.08 + i * 0.14), 0.25, pop)));
    impLines.forEach((l, i) => op(l, P(t, mid('split', 0.34 + i * 0.12), 0.25, linear)));
    prepSteps.step(1 + 2 * P(t, at('preps') + 0.2, Math.max(1, end('preps') - at('preps') - 0.8), linear));
  };
});
