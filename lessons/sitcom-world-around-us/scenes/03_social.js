/* Scene 3: Poverty, homelessness & global inequality (social).
   Showpieces:
   - Gustar-Type Subject Agreement Matcher (me preocupa vs me preocupan)
   - High-Impact Social Issues Lexicon Board (including invariable los sin techo & paro/desempleo)
   - Glowing 4-Letter HAYA (DISHES) Subjunctive Powerhouse Panel
   - Paper 3 Neuter Lo + Adjective Openers & Worked Grade-9 Social Opinion. */
scene('social', S => {
  const { at, end, mid } = S;
  const d = es11Director(S);

  d.add('stage', es11StageBg(d.bg));
  d.add('room', es11Room(d.bg));
  d.who('leo'); d.who('tiempo'); d.who('idiom'); d.who('acento'); d.who('vega');

  /* 1. Discovery Comparison ('discovery') */
  const discCmp = es11Compare(d.fg,
    { title: 'SINGULAR → PREOCUPA', col: ES11.sky, body: '**Me preocupa** el paro juvenil.\n\nOne singular issue:\nverb ends in **-a**!' },
    { title: 'PLURAL → PREOCUPAN', col: ES11.gold, body: '**Me preocupan** los derechos humanos y los sin techo.\n\nPlural / combined issues:\nverb ends in **-an**!' },
    { w: 726 });

  /* 2. Gustar-Type Agreement Matcher ('preocupar') */
  const preoG = G(d.fg);
  E('rect', { x: -356, y: -222, width: 712, height: 444, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES11.violet, 'stroke-width': 4 }, preoG);
  T(preoG, 0, -176, 'GUSTAR-TYPE AGREEMENT: PREOCUPAR', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(preoG, 0, -142, 'The issue causing worry is the GRAMMATICAL SUBJECT!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Row 1: Singular
  const pRow1 = G(preoG); tr(pRow1, 0, -56);
  E('rect', { x: -326, y: -46, width: 220, height: 92, rx: 14, fill: 'rgba(56,189,248,0.2)', stroke: ES11.sky, 'stroke-width': 3 }, pRow1);
  T(pRow1, -216, -8, 'Me preocup**a**', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(pRow1, -216, 24, '(singular / clause)', { size: 15, weight: 700, anchor: 'middle', fill: '#7DD3FC', font: FB });
  const a1 = arrow(pRow1, -34, 0, -96, 0, { color: ES11.sky, width: 5 });
  E('rect', { x: -24, y: -46, width: 350, height: 92, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: ES11.sky, 'stroke-width': 2.5 }, pRow1);
  T(pRow1, 151, -8, '**la pobreza** / **el paro**', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(pRow1, 151, 22, '**que haya tanta desigualdad**', { size: 17, weight: 700, anchor: 'middle', fill: '#BAE6FD', boldFill: '#56D69B', font: FB });

  // Row 2: Plural
  const pRow2 = G(preoG); tr(pRow2, 0, 86);
  E('rect', { x: -326, y: -46, width: 220, height: 92, rx: 14, fill: 'rgba(245,183,49,0.2)', stroke: ES11.gold, 'stroke-width': 3 }, pRow2);
  T(pRow2, -216, -8, 'Me preocup**an**', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(pRow2, -216, 24, '(plural nouns)', { size: 15, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });
  const a2 = arrow(pRow2, -34, 0, -96, 0, { color: ES11.gold, width: 5 });
  E('rect', { x: -24, y: -46, width: 350, height: 92, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: ES11.gold, 'stroke-width': 2.5 }, pRow2);
  T(pRow2, 151, -8, '**las guerras** y **los sin techo**', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(pRow2, 151, 22, '**los derechos humanos**', { size: 17, weight: 700, anchor: 'middle', fill: '#FDE68A', boldFill: '#56D69B', font: FB });

  T(preoG, 0, 184, 'Always check singular vs plural BEFORE picking -a or -an!', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  /* 3. Social Issues 6-Row Vocabulary Bank ('vocab') */
  const vocG = G(d.fg);
  E('rect', { x: -356, y: -240, width: 712, height: 480, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES11.gold, 'stroke-width': 4 }, vocG);
  T(vocG, 0, -198, 'HIGH-IMPACT SOCIAL ISSUES VOCABULARY', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const vRows = [
    ['la pobreza y el hambre', 'por debajo del umbral de la pobreza', ES11.accent],
    ['los sin techo (INVARIABLE!)', 'homeless people — NEVER write techos!', ES11.bad],
    ['el paro / el desempleo', 'unemployment — know BOTH synonyms!', ES11.gold],
    ['la desigualdad social', 'la brecha entre los ricos y los pobres', ES11.violet],
    ['la delincuencia', 'el vandalismo y la violencia callejera', '#F97316'],
    ['el comercio justo · derechos humanos', 'sueldo digno · luchar contra el racismo', ES11.good],
  ].map(([sp, ctx, col], i) => {
    const r = G(vocG); tr(r, 0, -138 + i * 66);
    E('rect', { x: -328, y: -26, width: 656, height: 54, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -308, -2, sp, { size: 18, weight: 800, fill: '#FFFFFF' });
    T(r, -308, 19, ctx, { size: 14.5, weight: 600, fill: '#CBD5E1', font: FB });
    return r;
  });

  /* 4. Showpiece: Glowing 4-Letter HAYA Powerhouse ('haya') */
  const hayaG = G(d.fg);
  E('rect', { x: -356, y: -236, width: 712, height: 472, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES11.accent, 'stroke-width': 4 }, hayaG);
  T(hayaG, 0, -192, '4-LETTER GRADE-9 WEAPON: HAYA (DISHES)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const halo = E('circle', { cx: 0, cy: 0, r: 92, fill: glow('#FFE45C') }, hayaG); tr(halo, 0, -86);
  E('rect', { x: -120, y: -136, width: 240, height: 96, rx: 20, fill: '#9F1239', stroke: '#FFE45C', 'stroke-width': 4 }, hayaG);
  T(hayaG, 0, -82, 'HAYA', { size: 54, weight: 800, anchor: 'middle', fill: '#FFE45C', ls: 4 });
  T(hayaG, 0, -52, 'present subj. of hay (haber)', { size: 15, weight: 700, anchor: 'middle', fill: '#FECDD3', font: FB });

  const hArrL = arrow(hayaG, -70, -34, -162, 26, { color: '#56D69B', width: 5 });
  const hArrR = arrow(hayaG, 70, -34, 162, 26, { color: '#38BDF8', width: 5 });

  E('rect', { x: -328, y: 34, width: 314, height: 94, rx: 14, fill: 'rgba(34,197,94,0.16)', stroke: ES11.good, 'stroke-width': 2.5 }, hayaG);
  T(hayaG, -171, 64, 'WITH SINGULAR ✓', { size: 17, weight: 800, anchor: 'middle', fill: ES11.good });
  T(hayaG, -171, 92, 'Es injusto que **haya**', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(hayaG, -171, 114, '**tanta pobreza / desigualdad**', { size: 16, weight: 700, anchor: 'middle', fill: '#D1FAE5', font: FB });

  E('rect', { x: 14, y: 34, width: 314, height: 94, rx: 14, fill: 'rgba(56,189,248,0.16)', stroke: ES11.sky, 'stroke-width': 2.5 }, hayaG);
  T(hayaG, 171, 64, 'WITH PLURAL ✓', { size: 17, weight: 800, anchor: 'middle', fill: ES11.sky });
  T(hayaG, 171, 92, 'Es una lástima que **haya**', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(hayaG, 171, 114, '**tantos sin techo** (NEVER hayan!)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  E('rect', { x: -328, y: 146, width: 656, height: 64, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: ES11.gold, 'stroke-width': 2 }, hayaG);
  T(hayaG, 0, 174, 'Also pair emotion + subjunctive:', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(hayaG, 0, 198, '**Me entristece que muchas familias no tengan acceso al agua potable.**', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  /* 5. Neuter Lo + Adjective Paper 3 Openers ('neuterlo') */
  const loCard = es11Card(d.fg,
    '**NEUTER “LO” + ADJECTIVE (PAPER 3 GOLD)**\nTurns an adjective into “the most… thing”:\n• **Lo más preocupante** de mi ciudad es el coste de la vida.\n• **Lo que más me preocupa es…**\n• **Lo que más me indigna es…**',
    { w: 705, size: 23, tab: 'SPEAKING OPENERS', tabCol: '#0F766E', stroke: ES11.teal, boldFill: '#FFE45C' });

  /* 6. Worked Grade-9 Social Opinion ('worked') */
  const workCard = es11Card(d.fg,
    '**WORKED GRADE-9 OPINION**\n“What worries me most is unemployment, and it is unfair that there are so many homeless people.”\n\n**1.** Neuter opener → **Lo que más me preocupa es el paro**\n**2.** Value trigger + **haya** → **y es injusto que haya tantos sin techo.**',
    { w: 714, size: 22, tab: 'WORKED EXAMPLE', tabCol: '#0F766E', stroke: ES11.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { leo: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('preocupar') - 0.05, { set: 'stage', cast: { tiempo: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('vocab') - 0.05, { set: 'stage', cast: { idiom: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('haya') - 0.05, { conf: 'acento', cast: { acento: { x: 255, y: 450, s: 1.02, mood: 'smug' } } })
    .shot(at('neuterlo') - 0.05, { set: 'room', cast: { vega: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { vega: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(discCmp, at('discovery') + 0.06, end('discovery') + 0.2, 775, 375);
  d.pop(preoG, at('preocupar') + 0.06, end('preocupar') + 0.2, 775, 382);
  d.pop(vocG, at('vocab') + 0.06, end('vocab') + 0.2, 775, 385);
  d.pop(hayaG, at('haya') + 0.06, end('haya') + 0.2, 778, 384);
  d.pop(loCard, at('neuterlo') + 0.06, end('neuterlo') + 0.2, 775, 375);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    a1.set(P(t, mid('preocupar', 0.22), 0.35, linear));
    a2.set(P(t, mid('preocupar', 0.56), 0.35, linear));
    vRows.forEach((r, i) => op(r, P(t, mid('vocab', 0.04 + i * 0.11), 0.22, pop)));
    if (!S.reduce) tr(halo, 0, -86, 0.92 + 0.12 * wave(t, 1.5));
    hArrL.set(P(t, mid('haya', 0.28), 0.32, linear));
    hArrR.set(P(t, mid('haya', 0.45), 0.32, linear));
  };
});
