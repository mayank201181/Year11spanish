/* Scene 0: Cold open (no card). Room S6 (IGCSE Spanish Studio, Edexcel 4SP1, Singapore).
   Leo unveils Draft 1 of his chaotic Area B school-and-careers essay packed with 8 classic
   Edexcel traps; Acento, Tiempo, and Idiom flag every error; Profe Vega frames Area B across
   Papers 1-3; Leo previews 5 upgrades; SUBJUNTIVO SQUAD Ep 2 Title Card with full 5-cast lineup. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = es11Director(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 24, fill: o.fill || 'rgba(15,23,42,0.95)', stroke: o.stroke || ES11.gold, sw: 3, color: o.color || '#FFFFFF' });
  };

  d.add('room', es11Room(d.bg));
  d.add('title', es11Title(d.bg, 'Ep 2: Area B — Education & Employment'), (t, g) => g.set(clamp((t - at('title')) / 1.6)));

  d.who('leo'); d.who('vega'); d.who('acento'); d.who('tiempo'); d.who('idiom');

  /* Location chip */
  const loc = pill('Room S6 · IGCSE Spanish Studio · Edexcel 4SP1 · Singapore', { stroke: ES11.gold });

  /* Showpiece: Leo's Paper 2 Q7 Area B Draft 1 (Grade 6 Disaster Card) */
  const draftG = G(d.fg);
  E('rect', { x: -350, y: -245, width: 700, height: 490, rx: 22, fill: '#FFFDF5', stroke: '#991B1B', 'stroke-width': 6 }, draftG);
  E('rect', { x: -330, y: -225, width: 660, height: 52, rx: 12, fill: '#991B1B' }, draftG);
  T(draftG, 0, -190, 'LEO’S PAPER 2 Q7 AREA B ESSAY (DRAFT 1)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const mkRow = (y, num, sp, hint, bg, bd, tx) => {
    const r = G(draftG); tr(r, 0, y);
    E('rect', { x: -320, y: -42, width: 640, height: 84, rx: 14, fill: bg, stroke: bd, 'stroke-width': 3 }, r);
    T(r, -300, -8, `${num}. ${sp}`, { size: 19, weight: 800, fill: '#0F172A' });
    T(r, -300, 22, hint, { size: 15.5, weight: 700, fill: tx, font: FB });
    const x = cross(r, 17, '#DC2626'); tr(x, 286, 0);
    return { r, x };
  };

  const r1 = mkRow(-116, 1, 'Espero pasar mis exámenes… más difícil en mi instituto.', 'pasar instead of aprobar + en instead of superlative de!', '#FEF3C7', '#D97706', '#92400E');
  const r2 = mkRow(-20,  2, 'Está prohibido para usar el móvil; es injusto que tenemos…', 'extra para before infinitive + indicative instead of tengamos!', '#FFE4E6', '#E11D48', '#9F1239');
  const r3 = mkRow(76,   3, 'Cuando terminaré, aplicaré para el colegio.', 'future after cuando + aplicar para + colegio for uni!', '#EDE9FE', '#7C3AED', '#5B21B6');
  const r4 = mkRow(172,  4, 'El año pasado hacía prácticas de un camarero — ser un médico!', 'wrong past tense + extra un after trabajar de & ser!', '#E0F2FE', '#0284C7', '#075985');

  const alertStamp = es11Stamp(d.fg, '¡EXAMINER ALERT!', '#EF4444');

  /* Profe Vega Edexcel 4SP1 Three-Paper Card */
  const vegaCard = es11Card(d.fg,
    '**AREA B — LA EDUCACIÓN Y EL TRABAJO**\nHigh-yield across ALL three Edexcel **4SP1** papers:\n**Paper 1:** Negation switches & school/career false friends\n**Paper 2:** Q6/Q8 verb gaps & **130–150 word** Q7 essay\n**Paper 3:** Uniform debates, work experience & future plans',
    { w: 695, size: 23, tab: 'EDEXCEL IGCSE 4SP1', tabCol: '#0F766E', stroke: ES11.teal, boldFill: '#FFE45C' });

  /* Roadmap card */
  const roadCard = es11Card(d.fg,
    '**5 UPGRADES: GRADE 6 → GRADE 9**\n**1.** Subjects, facilities & superlatives (**aprobar · más… de · el aula**)\n**2.** Rules, uniform & pressure (**infinitive vs que + subjunctive**)\n**3.** Post-16 & university (**cuando + subjunctive · solicitar Ø**)\n**4.** Part-time jobs & work experience (**Preterite + Imperfect**)\n**5.** Careers, CVs & Grade-9 upgrade (**ser médico ✓ · busco que…**)',
    { w: 705, size: 22, tab: 'EPISODE ROADMAP', tabCol: '#B45309', stroke: ES11.gold, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cam: [1, 1.05, 600, 355] })
    .shot(at('draft') - 0.05, { set: 'room', cast: { leo: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('acento') - 0.05, { conf: 'acento', cast: { acento: { x: 255, y: 450, s: 1.02, mood: 'shock', sweat: 1 } } })
    .shot(at('tiempo') - 0.05, { conf: 'tiempo', cast: { tiempo: { x: 255, y: 450, s: 1.02, mood: 'shock', sweat: 1 } } })
    .shot(at('idiom') - 0.05, { set: 'room', cast: { idiom: { x: 210, y: 470, s: 0.95, mood: 'annoyed' } } })
    .shot(at('vega') - 0.05, { set: 'room', cast: { vega: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('roadmap') - 0.05, { conf: 'leo', cast: { leo: { x: 255, y: 465, s: 1.02, mood: 'happy' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      leo:    { x: 185, y: 635, s: 0.44, mood: 'happy' },
      vega:   { x: 392, y: 635, s: 0.44, mood: 'happy' },
      acento: { x: 600, y: 635, s: 0.44, mood: 'happy' },
      tiempo: { x: 808, y: 635, s: 0.44, mood: 'smug' },
      idiom:  { x: 1015, y: 635, s: 0.44, mood: 'happy' },
    } });

  d.lower('leo', at('draft') + 0.1, 2.8);
  d.lower('acento', at('acento') + 0.1, 2.8);
  d.lower('tiempo', at('tiempo') + 0.1, 2.8);
  d.lower('idiom', at('idiom') + 0.1, 2.8);
  d.lower('vega', at('vega') + 0.1, 3.0);

  d.shake(at('acento') + 0.08, 9);
  d.shake(at('tiempo') + 0.08, 9);
  d.shake(at('idiom') + 0.10, 8);

  d.pop(loc, at('open') + 0.1, end('open') + 0.25, 600, 565);
  d.pop(vegaCard, at('vega') + 0.08, end('vega') + 0.2, 775, 375);
  d.pop(roadCard, at('roadmap') + 0.08, end('roadmap') + 0.2, 780, 382);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));

    const drVis = win(t, at('draft') - 0.05, end('idiom') + 0.22, 0.22);
    op(draftG, drVis);
    if (drVis > 0) {
      tr(draftG, 780, 412, 0.90);
      op(r1.x, P(t, mid('acento', 0.15), 0.25, pop));
      op(r2.x, P(t, mid('acento', 0.55), 0.25, pop));
      op(r3.x, P(t, mid('tiempo', 0.18), 0.25, pop));
      op(r4.x, P(t, mid('tiempo', 0.58), 0.25, pop));
    }

    const stOn = t >= mid('idiom', 0.32) && t <= end('idiom') + 0.22;
    op(alertStamp, stOn ? 1 : 0);
    if (stOn) { tr(alertStamp, 705, 118, 0.70); alertStamp.set(P(t, mid('idiom', 0.32), 0.38, linear)); }
  };
});
