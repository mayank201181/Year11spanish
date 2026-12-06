/* Scene 4: Si Clauses & Imperfect Subjunctive (siclause).
   Showpieces: Zero-Exceptions Discovery, Bespoke animated SVG Ellos-Preterite '-ron' Chopper
   (-ra vs -se + nosotros accent), Bespoke animated SVG Two-Part Si-Clause Lock (Type 1 Real
   vs Type 2 Grade-9 Hypothetical + Big 5 Starters), Deadly Trap Card stamped
   NO CONDITIONAL AFTER SI!, Como si / Ojalá / Paper 3 Echo, and Worked Q7 Gems. */
scene('siclause', S => {
  const { at, end, mid } = S;
  const d = es11Director(S);

  d.add('stage', es11StageBg(d.bg));
  d.add('room', es11Room(d.bg));
  d.who('tiempo'); d.who('vega'); d.who('idiom'); d.who('acento'); d.who('leo');

  /* 1. Zero-Exceptions Discovery ('discovery') */
  const discSteps = es11Steps(d.fg, 'IMPERFECT SUBJUNCTIVE — ZERO EXCEPTIONS IN SPANISH!', [
    ['tener',     'ellos **tuvieron**  →  si yo **tuviera**'],
    ['hacer',     'ellos **hicieron**  →  si yo **hiciera**'],
    ['poder',     'ellos **pudieron**  →  si yo **pudiera**'],
    ['ser / ir',  'ellos **fueron**    →  si yo **fuera**'],
  ], { w: 720, stroke: ES11.violet });

  /* 2. SHOWPIECE 1: Animated Ellos-Preterite '-ron' Chopper ('recipe') */
  const chopG = G(d.fg);
  E('rect', { x: -360, y: -245, width: 720, height: 490, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES11.gold, 'stroke-width': 4 }, chopG);
  T(chopG, 0, -204, '2-STEP GENERATOR: ELLOS PRETERITE − RON + -RA / -SE', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const chopRows = [
    ['hablaron', 'habla', 'hablara  /  hablase',  'habláramos', '#38BDF8'],
    ['tuvieron', 'tuvie', 'tuviera  /  tuviese',  'tuviéramos', '#22C55E'],
    ['fueron',   'fue',   'fuera  /  fuese',      'fuéramos',   '#F59E0B'],
    ['pudieron', 'pudie', 'pudiera  /  pudiese',  'pudiéramos', '#A78BFA'],
    ['hubieron', 'hubie', 'hubiera  /  hubiese',  'hubiéramos', '#FB7185'],
  ].map(([pret, stem, twin, nos, col], i) => {
    const r = G(chopG); tr(r, 0, -142 + i * 62);
    E('rect', { x: -332, y: -24, width: 664, height: 50, rx: 11, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.2 }, r);
    // Step 1: stem + crossed-out -ron
    T(r, -306, 8, stem, { size: 19, weight: 800, fill: '#FFFFFF' });
    const ronX = -306 + textWidth(stem, 19, FD, 800) + 2;
    const ronT = T(r, ronX, 8, 'ron', { size: 19, weight: 800, fill: '#FCA5A5' });
    const ronS = strike(r, ronX - 2, 2, ronX + 34, '#EF4444');
    // Arrow
    T(r, -162, 8, '→', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    // Step 2: -ra / -se twin
    T(r, -126, 8, twin, { size: 18.5, weight: 800, fill: col });
    // Nosotros accent pill
    E('rect', { x: 162, y: -17, width: 158, height: 34, rx: 9, fill: 'rgba(245,183,49,0.18)', stroke: ES11.gold, 'stroke-width': 1.8 }, r);
    T(r, 241, 6, nos, { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    return { r, ronS, ronT };
  });

  // Footer note on -ra vs -se and nosotros accent
  E('rect', { x: -332, y: 158, width: 664, height: 68, rx: 13, fill: 'rgba(167,139,250,0.16)', stroke: ES11.violet, 'stroke-width': 2.5 }, chopG);
  T(chopG, 0, 186, '**-ra** = 85–90% of speech · **-se** = literary polish (Edexcel accepts **BOTH**!)', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(chopG, 0, 214, 'Accent before **-ramos**: **habláramos · tuviéramos · fuéramos · hubiéramos**!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E9D5FF', boldFill: '#56D69B', font: FB });

  /* 3. SHOWPIECE 2: Two-Part Si-Clause Lock ('type1' & 'type2') */
  const lockG = G(d.fg);
  E('rect', { x: -360, y: -248, width: 720, height: 496, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES11.good, 'stroke-width': 4 }, lockG);
  T(lockG, 0, -206, 'THE TWO GOLDEN SI-CLAUSE BRIDGES', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top Bridge: Type 1 (Real / Likely)
  const t1Box = G(lockG); tr(t1Box, 0, -110);
  E('rect', { x: -334, y: -66, width: 668, height: 132, rx: 16, fill: 'rgba(56,189,248,0.14)', stroke: ES11.sky, 'stroke-width': 3 }, t1Box);
  T(t1Box, -310, -34, 'TYPE 1 (REAL):  SI + Present Indicative  →  Future / Imperative', { size: 16.5, weight: 800, fill: '#38BDF8' });
  T(t1Box, -310, 4, '✓  **Si tengo** tiempo este fin de semana, **iré** al cine.', { size: 19, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(t1Box, -310, 42, '✗  NEVER write present subjunctive (**si tenga**) after conditional **si**!', { size: 17, weight: 700, fill: '#FCA5A5', boldFill: '#EF4444', font: FB });

  // Bottom Interlocking Bridge: Type 2 (Grade-9 Hypothetical)
  const t2Box = G(lockG); tr(t2Box, 0, 96);
  E('rect', { x: -334, y: -120, width: 668, height: 244, rx: 16, fill: 'rgba(34,197,94,0.15)', stroke: ES11.good, 'stroke-width': 3.5 }, t2Box);
  T(t2Box, -310, -86, 'TYPE 2 (GRADE-9):  SI + Imperfect Subjunctive  →  Conditional (-ía)', { size: 16.5, weight: 800, fill: '#56D69B' });

  // Two interlocking lock halves
  const halfL = G(t2Box), halfR = G(t2Box);
  E('rect', { x: -310, y: -66, width: 296, height: 68, rx: 12, fill: 'rgba(245,183,49,0.22)', stroke: ES11.gold, 'stroke-width': 3 }, halfL);
  T(halfL, -162, -38, 'SI SIDE (-RA / -SE)', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(halfL, -162, -11, 'Si tuviera / Si fuera / Si pudiera', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  E('rect', { x: 14, y: -66, width: 296, height: 68, rx: 12, fill: 'rgba(56,189,248,0.22)', stroke: ES11.sky, 'stroke-width': 3 }, halfR);
  T(halfR, 162, -38, 'RESULT SIDE (-ÍA = WOULD)', { size: 15, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(halfR, 162, -11, 'viajaría / quitaría / viviría', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  const lockArr = T(t2Box, 0, -24, '⇄', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Big 5 Examples inside Type 2
  const big5 = [
    '• **Si tuviera** más dinero, **viajaría** por Latinoamérica.',
    '• **Si fuera** el director, **quitaría** los deberes los viernes.',
    '• **Si hubiera** más carriles bici, menos gente **usaría** el coche.',
  ].map((ln, i) => T(t2Box, -310, 32 + i * 34, ln, { size: 17.5, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB }));

  /* 4. Deadly Trap Card + Giant Stamp ('trap') */
  const trapG = G(d.fg);
  const trapCard = es11Card(trapG,
    '**DEADLY SI-CLAUSE TRAPS — PROTECT YOUR GRADE 9!**\n• ✗ **Si tendría más dinero…**  →  ✓ **Si tuviera más dinero…**\n• ✗ **Si sería el director…**  →  ✓ **Si fuera el director…**\n• ✗ **Si tenga tiempo mañana…**  →  ✓ **Si tengo tiempo mañana…**\n\nException: **si** meaning **whether** allows conditional:\n**No sé si iría sola.** (“I don’t know whether I would go alone.”)',
    { w: 715, size: 20.5, tab: 'DEADLY TRAP', tabCol: '#DC2626', stroke: ES11.bad, boldFill: '#FFE45C' });
  tr(trapCard, 0, -34);
  const noCondStamp = es11Stamp(trapG, 'NO CONDITIONAL AFTER SI!', '#EF4444');

  /* 5. Bonus Triggers & Paper 3 Speaking Echo ('extras') */
  const extCard = es11Card(d.fg,
    '**BONUS IMPERFECT SUBJUNCTIVE & PAPER 3 ECHO**\n• **como si** (“as if”): **Habla como si fuera experto.**\n• Wistful **¡Ojalá!**: **¡Ojalá pudiera ir!**\n\n**Paper 3 Speaking Trick — Echo the Examiner’s Frame!**\nExaminer: **¿Qué harías si ganaras mucho dinero?**\nYou: **Si ganara mucho dinero, compraría…**',
    { w: 715, size: 21, tab: 'GRADE-9 BONUS', tabCol: '#B45309', stroke: ES11.gold, boldFill: '#FFE45C' });

  /* 6. Worked Paper 2 Q7 Gems ('worked') */
  const workCard = es11Card(d.fg,
    '**WORKED PAPER 2 Q7 — TOP-BAND SI SENTENCES**\n(1) **Si yo fuera** (or **fuese**) el director de mi colegio,\n     **permitiría** el uso responsable del móvil.\n\n(2) **Si tuviera** (or **tuviese**) más tiempo libre,\n     **aprendería** a tocar la guitarra.\nCheck both halves: **-ra / -se** on **si** side · **-ía** on result side!',
    { w: 715, size: 21, tab: 'WORKED Q7 GEMS', tabCol: '#0F766E', stroke: ES11.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { tiempo: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('recipe') - 0.05, { set: 'stage', cast: { tiempo: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('type1') - 0.05, { set: 'room', cast: { vega: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('type2') - 0.05, { set: 'stage', cast: { idiom: { x: 205, y: 470, s: 0.95, mood: 'smug' } } })
    .shot(at('trap') - 0.05, { conf: 'acento', cast: { acento: { x: 255, y: 450, s: 1.02, mood: 'shock', sweat: 1 } } })
    .shot(at('extras') - 0.05, { conf: 'idiom', cast: { idiom: { x: 255, y: 450, s: 1.02, mood: 'happy' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { vega: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.shake(at('trap') + 0.08, 8);

  d.pop(discSteps, at('discovery') + 0.06, end('discovery') + 0.2, 775, 380);
  d.pop(chopG, at('recipe') + 0.06, end('recipe') + 0.2, 775, 385);
  d.pop(lockG, at('type1') + 0.06, end('type2') + 0.2, 775, 385);
  d.pop(trapG, at('trap') + 0.06, end('trap') + 0.2, 780, 380);
  d.pop(extCard, at('extras') + 0.06, end('extras') + 0.2, 780, 375);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    discSteps.step(1 + 3 * P(t, at('discovery') + 0.2, Math.max(1, end('discovery') - at('discovery') - 0.6), linear));

    chopRows.forEach(({ r, ronS }, i) => {
      op(r, P(t, mid('recipe', 0.05 + i * 0.12), 0.22, pop));
      ronS.set(P(t, mid('recipe', 0.18 + i * 0.10), 0.28, ease));
    });

    op(t1Box, P(t, at('type1') + 0.08, 0.28, pop));
    const t2p = P(t, at('type2') + 0.06, 0.35, pop);
    op(t2Box, t2p);
    if (t2p > 0) {
      const snap = P(t, mid('type2', 0.10), 0.45, ease);
      tr(halfL, lerp(-26, 0, snap), 0);
      tr(halfR, lerp(26, 0, snap), 0);
      op(lockArr, snap);
      big5.forEach((b, i) => op(b, P(t, mid('type2', 0.32 + i * 0.18), 0.22, pop)));
    }

    const stOn = t >= mid('trap', 0.18) && t <= end('trap') + 0.2;
    op(noCondStamp, stOn ? 1 : 0);
    if (stOn) { tr(noCondStamp, 0, 194, 0.72); noCondStamp.set(P(t, mid('trap', 0.18), 0.38, linear)); }
  };
});
