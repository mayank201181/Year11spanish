/* Scene 5: Role models & people who inspire us (rolemodels).
   Showpieces:
   1. Animated Personal 'a' Gatekeeper Flowchart (Specific Person → a / al vs Thing / tener → NO a)
   2. Animated Grade-6 (Band 3) → Grade-9 Role-Model Paragraph Upgrade! */
scene('rolemodels', S => {
  const { at, end, mid } = S;
  const d = es11Director(S);

  d.add('stage', es11StageBg(d.bg));
  d.add('room', es11Room(d.bg));
  d.who('leo'); d.who('acento'); d.who('tiempo'); d.who('idiom'); d.who('vega');

  /* 1. Discovery: 2 subtle grammar traps ('discovery') */
  const discCmp = es11Compare(d.fg,
    { title: 'LEO’S TRIBUTE — ERRORS ✗', col: ES11.bad, body: '**Admiro mucho mi abuela**\n(dropped personal **a**!)\n**sueña de ayudar los demás**\n(wrong prep. + missing **a**!)\n**luchó para la igualdad**' },
    { title: 'GRADE-9 FIXES ✓', col: ES11.good, body: '**Admiro mucho a mi abuela**\n(personal **a** before people!)\n**sueña con ayudar a los demás**\n(**soñar con** + personal **a**!)\n**luchó por la igualdad**' },
    { w: 730 });

  /* 2. Showpiece 1: Personal 'a' Gatekeeper Flowchart ('personala') */
  const paG = G(d.fg);
  E('rect', { x: -358, y: -236, width: 716, height: 472, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES11.accent, 'stroke-width': 4 }, paG);
  T(paG, 0, -192, 'THE PERSONAL “A” GATEKEEPER (LA «A» PERSONAL)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Transitive verb node
  E('rect', { x: -334, y: -116, width: 196, height: 212, rx: 16, fill: 'rgba(56,189,248,0.16)', stroke: ES11.sky, 'stroke-width': 3 }, paG);
  T(paG, -236, -78, 'TRANSITIVE VERB', { size: 17, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  ['admirar', 'apoyar · ayudar', 'conocer', 'respetar · cuidar', 'querer'].forEach((v, i) => {
    T(paG, -236, -38 + i * 30, v, { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  });

  // Animated arrows
  const arrTop = arrow(paG, -132, -52, -74, -76, { color: ES11.good, width: 5 });
  const arrBot = arrow(paG, -132, 34, -74, 58, { color: '#94A3B8', width: 5 });

  // Top right: Specific Person -> INSERT A / AL
  const gateYes = G(paG); tr(gateYes, 130, -82);
  E('rect', { x: -198, y: -64, width: 400, height: 128, rx: 16, fill: 'rgba(34,197,94,0.18)', stroke: ES11.good, 'stroke-width': 3 }, gateYes);
  T(gateYes, 2, -32, 'SPECIFIC PERSON? → INSERT “A” (a + el = al)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  T(gateYes, -182, 4, '✓ Admiro **a** mi abuela · Apoyo **a** mis amigos', { size: 16.5, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  T(gateYes, -182, 36, '✓ Admiro **al** entrenador · Ayuda **al** prójimo', { size: 16.5, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // Bottom right: Thing / Quality / tener -> NO A
  const gateNo = G(paG); tr(gateNo, 130, 68);
  E('rect', { x: -198, y: -60, width: 400, height: 120, rx: 16, fill: 'rgba(148,163,184,0.14)', stroke: '#94A3B8', 'stroke-width': 2.5 }, gateNo);
  T(gateNo, 2, -28, 'THING / QUALITY / BASIC TENER? → NO “A”', { size: 16.5, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(gateNo, -182, 8, '✓ Admiro su valentía · Superó obstáculos', { size: 16.5, weight: 700, fill: '#F8FAFC', font: FB });
  T(gateNo, -182, 38, '✓ **Tengo** dos hermanos (vs Quiero **a** mis hermanos!)', { size: 15.5, weight: 700, fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });

  // Bottom reminder
  E('rect', { x: -334, y: 156, width: 668, height: 56, rx: 12, fill: 'rgba(245,183,49,0.16)', stroke: ES11.gold, 'stroke-width': 2 }, paG);
  T(paG, 0, 191, 'Untranslated in English — yet mandatory for Edexcel Grade-9 accuracy!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  /* 3. Four-Time-Frame Architecture + Hispanic Role Models ('tenses') */
  const tenG = G(d.fg);
  E('rect', { x: -358, y: -242, width: 716, height: 484, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES11.sky, 'stroke-width': 4 }, tenG);
  T(tenG, 0, -198, '4-TIME-FRAME ROLE-MODEL ARCHITECTURE', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const tenRows = [
    ['PRESENT', 'La persona **a quien más admiro es**… **lucha por** igualdad', ES11.good],
    ['IMPERFECT', 'Aunque su familia **era** humilde y no **tenía** recursos…', '#FB923C'],
    ['PRETERITE', 'Nunca **se rindió**, **superó**, **fundó**, **ganó**, **consiguió** el éxito', ES11.accent],
    ['COND / FUT', 'Me gustaría seguir su **buen ejemplo** y **sueño con ayudar**', ES11.violet],
  ].map(([tag, ex, col], i) => {
    const r = G(tenG); tr(r, 0, -134 + i * 68);
    E('rect', { x: -334, y: -26, width: 136, height: 52, rx: 12, fill: 'rgba(255,255,255,0.08)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -266, 7, tag, { size: 16.5, weight: 800, anchor: 'middle', fill: col });
    E('rect', { x: -186, y: -26, width: 520, height: 52, rx: 12, fill: 'rgba(255,255,255,0.05)', stroke: 'rgba(255,255,255,0.18)', 'stroke-width': 2 }, r);
    T(r, -170, 7, ex, { size: 15.8, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
    return r;
  });

  // Real-world Hispanic Role Models Strip
  const modBox = G(tenG); tr(modBox, 0, 168);
  E('rect', { x: -334, y: -52, width: 668, height: 106, rx: 14, fill: 'rgba(20,184,166,0.16)', stroke: ES11.teal, 'stroke-width': 2.5 }, modBox);
  T(modBox, 0, -22, 'HISPANIC MODELOS A SEGUIR (PAPER 2 & 3 EXAMPLES)', { size: 17, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  T(modBox, 0, 10, '**Rigoberta Menchú** (Nobel Peace Prize) · **Shakira** (Fundación Pies Descalzos)', { size: 16, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  T(modBox, 0, 38, '**Teresa Perales** (Paralympic legend) · **Rafael Nadal** (Foundation) · **un buen ejemplo**!', { size: 16, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  /* 4. Showpiece 2: Band-3 vs Grade-9 Role-Model Paragraph Upgrade ('upgrade') */
  const upG = G(d.fg);
  E('rect', { x: -358, y: -242, width: 716, height: 484, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES11.gold, 'stroke-width': 4 }, upG);
  T(upG, 0, -198, 'GRADE-6 / BAND-3 → GRADE-9 PARAGRAPH UPGRADE', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top: Band 3 Draft
  const b3 = G(upG); tr(b3, 0, -118);
  E('rect', { x: -334, y: -48, width: 668, height: 96, rx: 14, fill: 'rgba(239,68,68,0.15)', stroke: ES11.bad, 'stroke-width': 3 }, b3);
  T(b3, -312, -16, 'BAND 3 / GRADE 6 DRAFT (1 TENSE, FLAT ADJECTIVES):', { size: 16.5, weight: 800, fill: '#FCA5A5' });
  T(b3, -312, 20, '“Mi abuela es simpática y ayuda a personas. Quiero ser como ella.”', { size: 19, weight: 700, fill: '#F8FAFC', font: FB });

  // Upgrade arrow
  const upArr = arrow(upG, 0, -64, 0, -20, { color: ES11.gold, width: 7 });

  // Bottom: Grade 9 Masterpiece
  const g9 = G(upG); tr(g9, 0, 74);
  E('rect', { x: -334, y: -88, width: 668, height: 178, rx: 16, fill: 'rgba(34,197,94,0.16)', stroke: ES11.good, 'stroke-width': 3.5 }, g9);
  T(g9, -312, -56, 'GRADE-9 MASTERPIECE (4 TIME FRAMES + GRADE-9 GRAMMAR):', { size: 16.5, weight: 800, fill: '#56D69B' });
  T(g9, -312, -20, '“La persona **a quien más admiro** es mi abuela: aunque su familia', { size: 18, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(g9, -312, 12, '**era** humilde, **superó** mil obstáculos y **logró el éxito**, así que', { size: 18, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(g9, -312, 44, '**sueño con seguir su buen ejemplo** y ayudar **a los demás**!”', { size: 18, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  // 4 mini checklist badges along bottom
  const badges = [
    [-248, '4 Tenses ✓', ES11.gold],
    [-84,  'Personal a ✓', ES11.good],
    [82,   'soñar con ✓', ES11.sky],
    [248,  'buen ejemplo ✓', ES11.violet],
  ].map(([bx, txt, col]) => {
    const b = chip(upG, txt, { size: 16, fill: 'rgba(15,23,42,0.95)', stroke: col, sw: 2.5, color: col, padX: 12 });
    tr(b, bx, 206);
    return b;
  });

  /* 5. Worked Tribute Gaps ('worked') */
  const workCard = es11Card(d.fg,
    '**WORKED ROLE-MODEL TRIBUTE GAPS**\n**1.** La deportista a quien más admiro _______ (**superar**, preterite) una lesión.\n→ 3rd-person preterite accent: **superó** (NOT **supero** “I overcome”!)\n**2.** Además, siempre sueña _______ inspirar a las niñas → **con** (**soñar con**)\n**3.** Admiro mucho _______ profesor de ciencias → personal **a + el** = **al**',
    { w: 718, size: 20.5, tab: 'WORKED EXAMPLE', tabCol: '#0F766E', stroke: ES11.good, boldFill: '#FFE45C' });

  d.shot(0, { conf: 'leo', cast: { leo: { x: 255, y: 465, s: 1.02, mood: 'sad' } } })
    .shot(at('personala') - 0.05, { conf: 'acento', cast: { acento: { x: 255, y: 450, s: 1.02, mood: 'smug' } } })
    .shot(at('tenses') - 0.05, { set: 'stage', cast: { tiempo: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('upgrade') - 0.05, { set: 'stage', cast: { idiom: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { vega: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(discCmp, at('discovery') + 0.06, end('discovery') + 0.2, 780, 375);
  d.pop(paG, at('personala') + 0.06, end('personala') + 0.2, 780, 382);
  d.pop(tenG, at('tenses') + 0.06, end('tenses') + 0.2, 775, 385);
  d.pop(upG, at('upgrade') + 0.06, end('upgrade') + 0.2, 775, 385);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    arrTop.set(P(t, mid('personala', 0.14), 0.35, ease));
    arrBot.set(P(t, mid('personala', 0.56), 0.35, ease));
    op(gateYes, P(t, mid('personala', 0.18), 0.24, pop));
    op(gateNo, P(t, mid('personala', 0.60), 0.24, pop));

    tenRows.forEach((r, i) => op(r, P(t, mid('tenses', 0.04 + i * 0.12), 0.20, pop)));
    op(modBox, P(t, mid('tenses', 0.50), 0.24, pop));

    upArr.set(P(t, mid('upgrade', 0.22), 0.30, ease));
    op(g9, P(t, mid('upgrade', 0.26), 0.24, pop));
    badges.forEach((b, i) => op(b, P(t, mid('upgrade', 0.36 + i * 0.07), 0.18, pop)));
  };
});
