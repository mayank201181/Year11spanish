/* Scene 5: Future careers, CVs, interviews & Grade-9 upgrade (careers).
   Showpieces: Discovery Profession Contrast, Bespoke animated SVG Zero-Article Profession
   Trap Stamp Board ('ser médico ✓ vs ser un médico ✗' + -ista Shield), Worked Checks,
   CV & 'bilingüe' (ü) Toolkit, Subjunctive Relative Clause ('está' vs 'esté'),
   Bespoke animated SVG Grade-6 vs Grade-9 Career Essay Upgrade, & Grade-9 Clincher. */
scene('careers', S => {
  const { at, end, mid } = S;
  const d = es11Director(S);

  d.add('stage', es11StageBg(d.bg));
  d.add('room', es11Room(d.bg));
  d.who('vega'); d.who('acento'); d.who('idiom'); d.who('tiempo'); d.who('leo');

  /* 1. Discovery Profession Contrast ('discovery') */
  const discCmp = es11Compare(d.fg,
    { title: 'SENTENCE A — NO “UNA” ✓', col: ES11.good, body: '**En el futuro quiero ser médica.**\n(Unmodified profession after **ser**)\n\nDROP **un / una**!' },
    { title: 'SENTENCE B — KEEP “UNA” ✓', col: ES11.gold, body: '**En el futuro quiero ser una médica muy famosa.**\n(Modified by adjective **muy famosa**!)\n\n**un / una** comes back!' },
    { w: 730 });

  /* 2. Showpiece 1: Bespoke animated SVG Zero-Article Profession Trap Stamp Board ('zeroart') */
  const profG = G(d.fg);
  E('rect', { x: -355, y: -245, width: 710, height: 490, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES11.gold, 'stroke-width': 4 }, profG);
  T(profG, 0, -204, 'ZERO-ARTICLE PROFESSION TRAP (EDEXCEL FAVOURITE!)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top-left GREEN box: ser médico ✓
  E('rect', { x: -330, y: -176, width: 318, height: 136, rx: 16, fill: 'rgba(34,197,94,0.16)', stroke: ES11.good, 'stroke-width': 3.5 }, profG);
  T(profG, -171, -142, 'UNMODIFIED = NO un/una', { size: 17, weight: 800, anchor: 'middle', fill: ES11.good });
  T(profG, -171, -96, 'ser médico ✓', { size: 34, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(profG, -171, -58, 'Soy estudiante · Es arquitecta', { size: 15.5, weight: 700, anchor: 'middle', fill: '#BBF7D0', font: FB });

  // Top-right RED box: ser un médico ✗ + animated strike
  E('rect', { x: 12, y: -176, width: 318, height: 136, rx: 16, fill: 'rgba(239,68,68,0.16)', stroke: ES11.bad, 'stroke-width': 3.5 }, profG);
  T(profG, 171, -142, 'ENGLISH WORD-FOR-WORD', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(profG, 171, -96, 'ser un médico ✗', { size: 34, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const trapStrike = strike(profG, 40, -106, 300, '#EF4444');
  T(profG, 171, -58, 'Loses an accuracy mark instantly!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FECDD3', font: FB });

  // Bottom-left: Modified exception
  const modBox = G(profG); tr(modBox, -171, 128);
  E('rect', { x: -159, y: -82, width: 318, height: 166, rx: 16, fill: 'rgba(245,183,49,0.14)', stroke: ES11.gold, 'stroke-width': 3 }, modBox);
  T(modBox, 0, -50, '+ ADJECTIVE → KEEP un/una!', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(modBox, 0, -12, '**una arquitecta brillante**', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(modBox, 0, 20, '**un enfermero muy paciente**', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(modBox, 0, 52, '**un ingeniero innovador**', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // Bottom-right: -ista Gender Shield
  const istaBox = G(profG); tr(istaBox, 171, 128);
  E('rect', { x: -159, y: -82, width: 318, height: 166, rx: 16, fill: 'rgba(139,92,246,0.16)', stroke: ES11.violet, 'stroke-width': 3 }, istaBox);
  T(istaBox, 0, -50, '-ISTA GENDER SHIELD', { size: 17, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  T(istaBox, 0, -12, '**el / la periodista** · **dentista**', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(istaBox, 0, 20, '**recepcionista** · **socorrista**', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(istaBox, 0, 52, 'NEVER change -ista to -isto! ✗', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  const zeroStamp = es11Stamp(profG, 'DROP UN / UNA!', '#22C55E');

  /* 3. Worked Profession Checks ('worked') */
  const workCard = es11Card(d.fg,
    '**WORKED PROFESSION CHECKS (PAPER 2 & PAPER 3)**\n1. “My older brother wants to be a journalist”\n   → **Mi hermano mayor quiere ser periodista.**\n   (Permanent occupation → **ser**; no adjective → drop **un**; keep **-ista**!)\n\n2. “My sister wants to be a lawyer”\n   → **Mi hermana quiere ser abogada.** (Feminine, zero **una**!)',
    { w: 715, size: 21, tab: 'WORKED EXAMPLES', tabCol: '#0F766E', stroke: ES11.good, boldFill: '#FFE45C' });

  /* 4. CV, Qualities & Bilingüe Toolkit ('cv') */
  const cvCard = es11Card(d.fg,
    '**CVS, QUALITIES & JOB INTERVIEWS (LA ENTREVISTA)**\n• **Le escribo para solicitar el puesto de recepcionista. Adjunto mi currículum.**\n• Agree qualities: **trabajadora, organizada, puntual, fiable, ambiciosa**\n• Polite ambitions: **Quisiera / Me encantaría** + infinitive\n• Languages vs youth unemployment (**el paro juvenil**): **Soy bilingüe**\n  (Dieresis **ü** = pronounce the **u**! **domino** el inglés y el español)',
    { w: 715, size: 20.5, tab: 'CV & INTERVIEW', tabCol: '#B45309', stroke: ES11.gold, boldFill: '#FFE45C' });

  /* 5. Subjunctive Relative Clause ('relative') */
  const relCmp = es11Compare(d.fg,
    { title: 'REAL JOB → INDICATIVE', col: ES11.sky, body: '**Tengo un trabajo que está bien pagado.**\n\nI ALREADY have this job!\nReal fact → indicative (**está**).' },
    { title: 'DREAM JOB → SUBJUNCTIVE', col: ES11.violet, body: '**Busco un empleo que esté bien pagado y que sea variado.**\n\nHypothetical job not found yet!\n→ Present Subjunctive (**esté, sea**).' },
    { w: 730 });

  /* 6. Showpiece 2: Bespoke animated SVG Grade-6 vs Grade-9 Career Essay Upgrade ('upgrade') */
  const upG = G(d.fg);
  E('rect', { x: -355, y: -245, width: 710, height: 490, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES11.good, 'stroke-width': 4 }, upG);
  T(upG, 0, -204, 'GRADE-6 DRAFT → GRADE-9 CAREER ESSAY UPGRADE', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Grade-6 crossed bar
  const g6 = G(upG); tr(g6, 0, -142);
  E('rect', { x: -326, y: -28, width: 652, height: 56, rx: 12, fill: 'rgba(239,68,68,0.16)', stroke: '#EF4444', 'stroke-width': 2.5 }, g6);
  T(g6, -304, 6, 'GRADE 6: Estudio ciencias. Quiero ser un médico en el futuro.', { size: 18.5, weight: 700, fill: '#FCA5A5', font: FB });
  const g6Strike = strike(g6, -308, 0, 298, '#EF4444');

  // 3 Grade-9 Time-Frame Tiers
  const tiers = [
    ['PAST (Pret + Imp)', 'El año pasado **hice prácticas**; mi jefa **era** muy simpática, **atendí a** los pacientes y **fue** inolvidable.', ES11.violet],
    ['PRESENT (Balanced)', 'Actualmente **se me dan bien** las ciencias; **por un lado** el uniforme es práctico, **sin embargo** es incómodo.', ES11.sky],
    ['FUTURE & SUBJUNCTIVE', '**Cuando termine** mis exámenes, **solicitaré** plaza en la universidad porque **quiero ser médico** (no **un**!).', ES11.gold],
  ].map(([tag, text, col], i) => {
    const r = G(upG); tr(r, 0, -40 + i * 102);
    E('rect', { x: -326, y: -42, width: 652, height: 86, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -304, -14, tag, { size: 17, weight: 800, fill: col });
    const lns = es11Wrap(text, 16.5, 610, FB, 700);
    lns.forEach((ln, k) => T(r, -304, 12 + k * 23, ln, { size: 16.5, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB }));
    return r;
  });

  /* 7. Clincher Card ('clincher') */
  const clG = G(d.fg);
  const clCard = es11Card(clG,
    '**GRADE-9 AREA B CLINCHERS (WRITING & SPEAKING)**\n• **Busco un puesto que sea variado y que ofrezca buen sueldo.**\n  (Subjunctive relative clause for your dream career!)\n\n• **Si fuera el director / la directora, cambiaría las reglas.**\n  (Imperfect subjunctive + conditional for school reform!)',
    { w: 715, size: 21.5, tab: 'GRADE-9 CLINCHER', tabCol: '#B45309', stroke: ES11.gold, boldFill: '#FFE45C' });
  tr(clCard, 0, -24);
  const g9Stamp = es11Stamp(clG, 'GRADE 9 CLINCHER!', '#22C55E');

  /* Shots */
  d.shot(0, { set: 'stage', cast: { vega: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('zeroart') - 0.05, { set: 'stage', cast: { acento: { x: 205, y: 470, s: 0.96, mood: 'shock' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { vega: { x: 205, y: 495, s: 0.94, mood: 'smug' } } })
    .shot(at('cv') - 0.05, { set: 'stage', cast: { idiom: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('relative') - 0.05, { conf: 'acento', cast: { acento: { x: 255, y: 450, s: 1.02, mood: 'smug' } } })
    .shot(at('upgrade') - 0.05, { set: 'room', cast: { vega: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('clincher') - 0.05, { conf: 'idiom', cast: { idiom: { x: 255, y: 450, s: 1.02, mood: 'smug' } } });

  d.pop(discCmp, at('discovery') + 0.06, end('discovery') + 0.2, 775, 375);
  d.pop(profG, at('zeroart') + 0.06, end('zeroart') + 0.2, 775, 385);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.2, 775, 375);
  d.pop(cvCard, at('cv') + 0.06, end('cv') + 0.2, 775, 375);
  d.pop(relCmp, at('relative') + 0.06, end('relative') + 0.2, 780, 375);
  d.pop(upG, at('upgrade') + 0.06, end('upgrade') + 0.2, 775, 385);
  d.pop(clG, at('clincher') + 0.06, end('clincher') + 0.25, 780, 365);

  return t => {
    d.upd(t);
    trapStrike.set(P(t, mid('zeroart', 0.22), 0.35, ease));
    op(modBox, P(t, mid('zeroart', 0.36), 0.24, pop));
    op(istaBox, P(t, mid('zeroart', 0.56), 0.24, pop));
    const zsOn = t >= mid('zeroart', 0.28) && t <= end('zeroart') + 0.2;
    op(zeroStamp, zsOn ? 1 : 0);
    if (zsOn) { tr(zeroStamp, 0, 4, 0.58); zeroStamp.set(P(t, mid('zeroart', 0.28), 0.38, linear)); }

    g6Strike.set(P(t, mid('upgrade', 0.06), 0.32, ease));
    tiers.forEach((r, i) => op(r, P(t, mid('upgrade', 0.14 + i * 0.22), 0.25, pop)));

    const stOn = t >= mid('clincher', 0.48);
    op(g9Stamp, stOn ? 1 : 0);
    if (stOn) { tr(g9Stamp, 0, 198, 0.78); g9Stamp.set(P(t, mid('clincher', 0.48), 0.38, linear)); }
  };
});
