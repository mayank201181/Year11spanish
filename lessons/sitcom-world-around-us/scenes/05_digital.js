/* Scene 5: Digital media & Grade-9 upgrade (digital).
   Showpieces:
   - Animated Balanced Digital Media Debate Scale (Por un lado vs Sin embargo + safety synthesis)
   - La Brecha Digital Bridge & Castilian / Latin American Synonyms Card
   - Safety Subjunctive & Preposition + Infinitive Guard
   - Paper 1/2 Pivot & False Friend Alert ('actualmente')
   - Bespoke Visual 4: Grade-6 vs Grade-9 Area D Eco-Essay Upgrade Panel. */
scene('digital', S => {
  const { at, end, mid } = S;
  const d = es11Director(S);

  d.add('stage', es11StageBg(d.bg));
  d.add('room', es11Room(d.bg));
  d.who('leo'); d.who('idiom'); d.who('tiempo'); d.who('acento'); d.who('vega');

  /* 1. Discovery flat vs balanced ('discovery') */
  const discCard = es11Card(d.fg,
    '**HOW TO ESCAPE FLAT GRADE-5 LINES**\nFlat: **«Las redes sociales son útiles. También son peligrosas.»**\n\nUpgrade with the 3-step Band-5 debate formula:\n**Por un lado** (benefit) → **Sin embargo** (risk) → **Es aconsejable que** (solution)!',
    { w: 710, size: 22.5, tab: 'EVALUATION UPGRADE', tabCol: '#B45309', stroke: ES11.gold, boldFill: '#FFE45C' });

  /* 2. Showpiece: Animated Balanced Digital Debate Scale ('debate') */
  const balG = G(d.fg);
  E('rect', { x: -356, y: -242, width: 712, height: 484, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES11.gold, 'stroke-width': 4 }, balG);
  T(balG, 0, -198, 'BALANCED DIGITAL DEBATE: POR UN LADO… SIN EMBARGO…', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Scale stand
  E('polygon', { points: '-34,136 34,136 0,76', fill: ES11.gold, stroke: '#0F172A', 'stroke-width': 3 }, balG);
  E('rect', { x: -84, y: 136, width: 168, height: 14, rx: 7, fill: '#94A3B8' }, balG);

  // Tilting beam
  const beam = G(balG); tr(beam, 0, 76);
  E('line', { x1: -246, y1: 0, x2: 246, y2: 0, stroke: '#FFE45C', 'stroke-width': 7, 'stroke-linecap': 'round' }, beam);
  E('circle', { r: 11, fill: '#FFFFFF', stroke: '#0F172A', 'stroke-width': 3 }, beam);

  // Left pan: Ventajas
  const panL = G(balG); tr(panL, -172, -48);
  E('rect', { x: -158, y: -116, width: 316, height: 184, rx: 16, fill: 'rgba(34,197,94,0.16)', stroke: ES11.good, 'stroke-width': 3 }, panL);
  T(panL, 0, -82, 'POR UN LADO (VENTAJAS ✓)', { size: 19, weight: 800, anchor: 'middle', fill: ES11.good });
  T(panL, 0, -44, '• **mantenerse en contacto** al instante', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(panL, 0, -12, '• **descargar aplicaciones** educativas', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(panL, 0, 20, '• **concienciar** sobre causas solidarias', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(panL, 0, 50, '• **facilitar el aprendizaje en línea**', { size: 15.5, weight: 700, anchor: 'middle', fill: '#D1FAE5', boldFill: '#56D69B', font: FB });

  // Right pan: Peligros
  const panR = G(balG); tr(panR, 172, -48);
  E('rect', { x: -158, y: -116, width: 316, height: 184, rx: 16, fill: 'rgba(255,107,107,0.16)', stroke: ES11.bad, 'stroke-width': 3 }, panR);
  T(panR, 0, -82, 'SIN EMBARGO (PELIGROS!)', { size: 19, weight: 800, anchor: 'middle', fill: ES11.bad });
  T(panR, 0, -44, '• **estar enganchado/a** al móvil', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FCA5A5', font: FB });
  T(panR, 0, -12, '• **el ciberacoso** y **el robo de identidad**', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FCA5A5', font: FB });
  T(panR, 0, 20, '• **las noticias falsas** (desinformación)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FCA5A5', font: FB });
  T(panR, 0, 50, '• **la brecha digital** (digital divide)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FECDD3', boldFill: '#FFE45C', font: FB });

  E('rect', { x: -332, y: 164, width: 664, height: 54, rx: 14, fill: 'rgba(99,102,241,0.28)', stroke: '#818CF8', 'stroke-width': 2.5 }, balG);
  T(balG, 0, 198, '**Synthesis:** Es aconsejable que configuremos la privacidad y no compartamos datos.', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 3. La Brecha Digital & Castilian/LatAm Synonyms ('brecha') */
  const brCard = es11Card(d.fg,
    '**LA BRECHA DIGITAL & REGIONAL SYNONYMS**\n• Solar Wi-Fi hubs & **computadoras portátiles** in rural **Colombia, Perú y México** narrow educational inequality!\n• Both Spain & Latin American tech words earn full **4SP1** marks:\n  **el ordenador / la computadora** · **el móvil / el celular**\n  **la aplicación · el archivo · la contraseña**',
    { w: 714, size: 21.5, tab: 'GLOBAL TECH & VOCAB', tabCol: '#0F766E', stroke: ES11.teal, boldFill: '#FFE45C' });

  /* 4. Safety Subjunctive & Preposition + Infinitive Guard ('safety') */
  const safeCmp = es11Compare(d.fg,
    { title: 'SAFETY SUBJUNCTIVE ✓', col: ES11.good, body: '**Recomiendo que nunca compartas** tu contraseña.\n\n**Es aconsejable que** + present subjunctive!' },
    { title: 'PREPOSITION + INFINITIVE ✓', col: ES11.gold, body: '**antes de subir** fotos\n(NEVER **antes de subiendo**!)\n\n**después de / sin / para / en vez de** + infinitive!' },
    { w: 726 });

  /* 5. Worked Safety Rule ('worked') */
  const workCard = es11Card(d.fg,
    '**WORKED GRADE-9 SAFETY RULE**\n“To avoid identity theft, it is advisable that young people do not share personal data online.”\n\n• Purpose: **Para evitar el robo de identidad**\n• WEIRDO trigger + **compartir** (ellos): **es aconsejable que los jóvenes no compartan datos personales en línea.**',
    { w: 716, size: 21.5, tab: 'WORKED EXAMPLE', tabCol: '#0F766E', stroke: ES11.good, boldFill: '#FFE45C' });

  /* 6. Pivot Words & False Friend Alert ('pivot') */
  const pivCard = es11Card(d.fg,
    '**PAPER 1 & 2 RADAR: PIVOTS & FALSE FRIEND**\n• Listen PAST the first positive clause for pivots:\n  **pero · sin embargo · aunque · no obstante · por desgracia**\n• **FALSE FRIEND:** **actualmente** = **currently / nowadays** (**hoy en día**)\n  NEVER “actually” (say **en realidad** or **de hecho**)!',
    { w: 714, size: 22, tab: 'LISTENING & READING TRAP', tabCol: '#B91C1C', stroke: ES11.accent, boldFill: '#FFE45C' });

  /* 7. BESPOKE VISUAL 4: Grade-6 vs Grade-9 Area D Eco-Essay Upgrade ('upgrade') */
  const upgG = G(d.fg);
  E('rect', { x: -356, y: -242, width: 712, height: 484, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES11.gold, 'stroke-width': 4 }, upgG);
  T(upgG, 0, -198, 'GRADE-6 vs GRADE-9 AREA D ECO-ESSAY UPGRADE', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Column headers
  E('rect', { x: -336, y: -168, width: 242, height: 40, rx: 10, fill: '#991B1B' }, upgG);
  T(upgG, -215, -141, 'FLAT GRADE-6 DRAFT', { size: 17, weight: 800, anchor: 'middle', fill: '#FECDD3' });
  E('rect', { x: -58, y: -168, width: 394, height: 40, rx: 10, fill: '#15803D' }, upgG);
  T(upgG, 139, -141, 'BAND-5 GRADE-9 UPGRADE', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const uRows = [
    ['La contaminación es mala.', '**Se debería invertir** en **energías renovables**.', ES11.teal],
    ['Debemos reciclar más.', '**Es imprescindible que protejamos** el planeta.', ES11.gold],
    ['Hay mucha pobreza.', '**Es injusto que haya** pobreza y **sin techo**.', ES11.accent],
    ['Las redes son peligrosas.', '**Por un lado…; sin embargo,** **es aconsejable que…**', ES11.sky],
    ['Solo presente (1 tense).', '**3 time frames** + **Si reciclara, habría menos…**', ES11.violet],
  ].map(([g6, g9, col], i) => {
    const y = -94 + i * 68;
    const r = G(upgG); tr(r, 0, y);
    E('rect', { x: -336, y: -26, width: 242, height: 54, rx: 12, fill: 'rgba(239,68,68,0.14)', stroke: '#EF4444', 'stroke-width': 2 }, r);
    T(r, -215, 6, g6, { size: 15, weight: 700, anchor: 'middle', fill: '#FECDD3', font: FB });
    arrow(r, -90, 0, -62, 0, { color: '#FFE45C', width: 4, head: 10 });
    E('rect', { x: -58, y: -26, width: 394, height: 54, rx: 12, fill: 'rgba(34,197,94,0.16)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, 139, 6, g9, { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    return r;
  });

  /* Shots */
  d.shot(0, { set: 'room', cast: { leo: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('debate') - 0.05, { set: 'stage', cast: { idiom: { x: 205, y: 470, s: 0.95, mood: 'smug' } } })
    .shot(at('brecha') - 0.05, { set: 'stage', cast: { tiempo: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('safety') - 0.05, { conf: 'acento', cast: { acento: { x: 255, y: 450, s: 1.02, mood: 'shock' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { vega: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('pivot') - 0.05, { conf: 'leo', cast: { leo: { x: 255, y: 465, s: 1.02, mood: 'shock' } } })
    .shot(at('upgrade') - 0.05, { set: 'stage', cast: { vega: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(discCard, at('discovery') + 0.06, end('discovery') + 0.2, 775, 375);
  d.pop(balG, at('debate') + 0.06, end('debate') + 0.2, 775, 384);
  d.pop(brCard, at('brecha') + 0.06, end('brecha') + 0.2, 775, 375);
  d.pop(safeCmp, at('safety') + 0.06, end('safety') + 0.2, 778, 375);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.2, 775, 375);
  d.pop(pivCard, at('pivot') + 0.06, end('pivot') + 0.2, 780, 375);
  d.pop(upgG, at('upgrade') + 0.06, end('upgrade') + 0.25, 775, 384);

  return t => {
    d.upd(t);
    const tilt = S.reduce ? 0 : Math.sin((t - at('debate')) * 2.4) * 4.5;
    tr(beam, 0, 76, 1, tilt);
    tr(panL, -172, -48 - tilt * 2.0);
    tr(panR, 172, -48 + tilt * 2.0);
    uRows.forEach((r, i) => op(r, P(t, mid('upgrade', 0.04 + i * 0.13), 0.24, pop)));
  };
});
