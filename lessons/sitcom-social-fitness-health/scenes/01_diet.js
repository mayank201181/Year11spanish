/* Scene 1: Healthy living, diet & infinitives (diet).
   Showpieces:
   1. Healthy vs Unhealthy Lifestyle Balance Meter (animated balance beam + wellness meter),
   2. Golden Infinitive Rule Flowchart (preposition/control verb → INFINITIVE, banning -ndo),
   3. Grade-6 vs Grade-9 Healthy Living Paragraph Upgrade board! */
scene('diet', S => {
  const { at, end, mid } = S;
  const d = es11Director(S);

  d.add('stage', es11StageBg(d.bg));
  d.add('room', es11Room(d.bg));
  d.who('vega'); d.who('idiom'); d.who('tiempo'); d.who('acento'); d.who('leo');

  /* 1. Discovery puzzle ('discovery') */
  const discCmp = es11Compare(d.fg,
    { title: 'ENGLISH GERUND TRAP ✗', col: ES11.bad, body: '**Para manteniendo** en forma,\n**evito comiendo** comida basura\ny **me gusta corriendo**.\n\nThree illegal **-ndo** forms!' },
    { title: 'GRADE-9 INFINITIVES ✓', col: ES11.good, body: '**Para mantenerme** en forma,\n**evito comer** comida basura\ny **me gusta correr**.\n\nAlways **-AR / -ER / -IR**!' },
    { w: 730 });

  /* 2. Showpiece 1: Healthy vs Unhealthy Lifestyle Balance Meter ('balance') */
  const balG = G(d.fg);
  E('rect', { x: -358, y: -245, width: 716, height: 490, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES11.gold, 'stroke-width': 4 }, balG);
  T(balG, 0, -202, 'HEALTHY vs UNHEALTHY LIFESTYLE BALANCE METER', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Animated wellness bar meter at top
  E('rect', { x: -310, y: -178, width: 620, height: 24, rx: 12, fill: '#1E293B', stroke: '#475569', 'stroke-width': 2 }, balG);
  const meterFill = E('rect', { x: -308, y: -176, width: 120, height: 20, rx: 10, fill: ES11.good }, balG);
  const meterKnob = E('circle', { cx: 0, cy: -166, r: 14, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 3 }, balG);
  T(balG, -308, -138, 'SEDENTARIO', { size: 14, weight: 800, fill: '#FCA5A5' });
  T(balG, 308, -138, '¡VIDA SANA!', { size: 14, weight: 800, anchor: 'end', fill: '#56D69B' });

  // Balance fulcrum + beam
  E('polygon', { points: '-28,215 28,215 0,168', fill: ES11.gold, stroke: '#0F172A', 'stroke-width': 3 }, balG);
  E('rect', { x: -85, y: 215, width: 170, height: 14, rx: 7, fill: '#94A3B8' }, balG);
  const beam = G(balG); tr(beam, 0, 168);
  E('line', { x1: -240, y1: 0, x2: 240, y2: 0, stroke: '#FFE45C', 'stroke-width': 7, 'stroke-linecap': 'round' }, beam);
  E('circle', { r: 10, fill: '#FFFFFF', stroke: '#0F172A', 'stroke-width': 3 }, beam);

  // Left card: Healthy habits
  const goodPan = G(balG); tr(goodPan, -172, 16);
  E('rect', { x: -160, y: -136, width: 320, height: 256, rx: 16, fill: 'rgba(34,197,94,0.14)', stroke: ES11.good, 'stroke-width': 3 }, goodPan);
  T(goodPan, 0, -104, 'HÁBITOS SALUDABLES ✓', { size: 20, weight: 800, anchor: 'middle', fill: ES11.good });
  const goodItems = [
    '• **llevar una vida sana / activa**',
    '• **seguir una dieta equilibrada**',
    '• **fruta fresca, verduras, legumbres**',
    '• **beber 2 litros de agua al día**',
    '• **dormir 8 horas diarias**',
  ];
  goodItems.forEach((txt, i) => T(goodPan, -148, -62 + i * 38, txt, { size: 15.2, weight: 700, fill: '#F1F5F9', boldFill: '#86EFAC', font: FB }));

  // Right card: Unhealthy traps
  const badPan = G(balG); tr(badPan, 172, 16);
  E('rect', { x: -160, y: -136, width: 320, height: 256, rx: 16, fill: 'rgba(255,107,107,0.14)', stroke: ES11.bad, 'stroke-width': 3 }, badPan);
  T(badPan, 0, -104, 'MALOS HÁBITOS ✗', { size: 20, weight: 800, anchor: 'middle', fill: ES11.bad });
  const badItems = [
    '• **estilo de vida sedentario**',
    '• **comer comida basura / rápida**',
    '• **grasas saturadas y refrescos**',
    '• **saltarse el desayuno**',
    '• **acostarse pegado a la pantalla**',
  ];
  badItems.forEach((txt, i) => T(badPan, -148, -62 + i * 38, txt, { size: 15.2, weight: 700, fill: '#F1F5F9', boldFill: '#FCA5A5', font: FB }));

  /* 3. Showpiece 2: Golden Infinitive Rule Flowchart ('infinitive') */
  const infG = G(d.fg);
  E('rect', { x: -358, y: -232, width: 716, height: 464, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES11.sky, 'stroke-width': 4 }, infG);
  T(infG, 0, -188, 'THE GOLDEN INFINITIVE RULE (ZERO UNAUTHORISED -NDO!)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Col 1: Triggers
  const col1 = G(infG); tr(col1, -234, -4);
  E('rect', { x: -106, y: -146, width: 212, height: 274, rx: 16, fill: 'rgba(56,189,248,0.15)', stroke: ES11.sky, 'stroke-width': 3 }, col1);
  T(col1, 0, -112, '1. TRIGGER', { size: 19, weight: 800, anchor: 'middle', fill: ES11.sky });
  ['**para** (in order to)', '**en vez de** (instead of)', '**antes de / después de**', '**sin** (without)', '**evitar / intentar**', '**gustar / soler**'].forEach((s, i) => {
    T(col1, 0, -72 + i * 33, s, { size: 15.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#7DD3FC', font: FB });
  });

  // Animated arrow 1 -> 2
  const infArr = arrow(infG, -122, -4, -92, -4, { color: ES11.gold, width: 5 });

  // Col 2: Always Infinitive
  const col2 = G(infG); tr(col2, 16, -4);
  E('rect', { x: -102, y: -146, width: 204, height: 274, rx: 16, fill: 'rgba(34,197,94,0.16)', stroke: ES11.good, 'stroke-width': 3 }, col2);
  T(col2, 0, -112, '2. INFINITIVE ✓', { size: 19, weight: 800, anchor: 'middle', fill: ES11.good });
  T(col2, 0, -82, 'Base -AR / -ER / -IR', { size: 15, weight: 700, anchor: 'middle', fill: '#86EFAC', font: FB });
  ['**mantenerme** en forma', '**comer** comida basura', '**beber** agua mineral', '**desayunar** bien', '**dormir** ocho horas'].forEach((s, i) => {
    T(col2, 0, -42 + i * 34, s, { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  });

  // Col 3: Gerund Ban
  const col3 = G(infG); tr(col3, 240, -4);
  E('rect', { x: -102, y: -146, width: 204, height: 274, rx: 16, fill: 'rgba(239,68,68,0.16)', stroke: ES11.bad, 'stroke-width': 3 }, col3);
  T(col3, 0, -112, 'GERUND TRAP ✗', { size: 19, weight: 800, anchor: 'middle', fill: ES11.bad });
  ['sin desayunando ✗', 'evito comiendo ✗', 'me gusta corriendo ✗'].forEach((s, i) => {
    T(col3, 0, -64 + i * 36, s, { size: 15.5, weight: 700, anchor: 'middle', fill: '#FECACA', font: FB });
  });
  E('rect', { x: -88, y: 46, width: 176, height: 64, rx: 10, fill: 'rgba(15,23,42,0.85)', stroke: ES11.gold, 'stroke-width': 2 }, col3);
  T(col3, 0, 72, 'Gerund (-ndo) ONLY:', { size: 14, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(col3, 0, 96, '**estar · llevar · seguir**', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  T(infG, 0, 178, 'Scan every -ndo in Paper 2: if not after estar, llevar, or seguir → flip to infinitive!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  /* 4. Reflexive Attachment + el azúcar Gender Card ('reflexive') */
  const refCard = es11Card(d.fg,
    '**REFLEXIVE INFINITIVES + NUTRIENT GENDERS**\nAttach **me / te / se / nos** straight onto the infinitive:\n• **para mantenerme** en forma · **para mantenernos** en forma\n• **antes de acostarme** (leo 20 min **sin mirar** el móvil) · **sin estresarse**\n\n**Gender trap:** **el azúcar** = masculine (**demasiado azúcar**)\nFeminine: **la sal, la fibra, las grasas, las proteínas**!',
    { w: 715, size: 21, tab: 'REFLEXIVES & GENDER', tabCol: '#B91C1C', stroke: ES11.accent, boldFill: '#FFE45C' });

  /* 5. La Dieta Mediterránea + para vs por ('mediterranean') */
  const medCard = es11Card(d.fg,
    '**LA DIETA MEDITERRÁNEA (UNESCO HERITAGE)**\nBuilt on **el aceite de oliva**, fresh veg, **las legumbres**, and fish —\none of the highest life expectancies in the world!\n\n**Purpose rule:** **para + infinitive** = “in order to”\n**Para estar en forma, entreno tres veces por semana.**\nNEVER write **por estar en forma**!',
    { w: 710, size: 22, tab: 'REAL-WORLD GOLD', tabCol: '#0F766E', stroke: ES11.teal, boldFill: '#FFE45C' });
  const paraStamp = es11Stamp(d.fg, 'PARA = IN ORDER TO!', '#22C55E');

  /* 6. Showpiece 3: Grade-6 vs Grade-9 Healthy Living Paragraph Upgrade ('upgrade') */
  const upgG = G(d.fg);
  E('rect', { x: -358, y: -242, width: 716, height: 484, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES11.gold, 'stroke-width': 4 }, upgG);
  T(upgG, 0, -200, 'GRADE-6 → GRADE-9 HEALTHY LIVING UPGRADE', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Before (Grade 6) box
  E('rect', { x: -326, y: -172, width: 652, height: 92, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: ES11.bad, 'stroke-width': 3 }, upgG);
  T(upgG, -304, -142, 'BEFORE · FLAT GRADE-6 DRAFT:', { size: 17, weight: 800, fill: '#FCA5A5' });
  T(upgG, -304, -106, '«Como verdura. No como comida rápida. Quiero estar sano.»', { size: 21, weight: 700, fill: '#FFFFFF', font: FB });

  // 3 Upgrade pills in middle
  const upgPills = [
    ['1. para + inf', 'Para mantenerme…', ES11.sky],
    ['2. soler (o→ue)', 'suelo seguir…', ES11.violet],
    ['3. en vez de + inf', 'en vez de consumir…', ES11.gold],
  ].map(([k, v, col], i) => {
    const p = G(upgG); tr(p, -214 + i * 214, -28);
    E('rect', { x: -98, y: -36, width: 196, height: 72, rx: 14, fill: 'rgba(255,255,255,0.07)', stroke: col, 'stroke-width': 2.5 }, p);
    T(p, 0, -8, k, { size: 17, weight: 800, anchor: 'middle', fill: col });
    T(p, 0, 20, v, { size: 15, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
    return p;
  });

  // Downward upgrade arrow
  const upgArr = arrow(upgG, 0, 14, 0, 52, { color: ES11.good, width: 6 });

  // After (Grade 9) box
  const afterBox = G(upgG); tr(afterBox, 0, 144);
  E('rect', { x: -326, y: -76, width: 652, height: 156, rx: 16, fill: 'rgba(34,197,94,0.18)', stroke: ES11.good, 'stroke-width': 3.5 }, afterBox);
  T(afterBox, -304, -46, 'AFTER · BAND-5 GRADE-9 SPANISH ✓', { size: 18, weight: 800, fill: ES11.good });
  const g9Lines = es11Wrap('**Para mantenerme** en forma, **suelo seguir** una dieta equilibrada rica en verduras **en vez de consumir** comida basura llena de grasas saturadas.', 21, 610, FB, 700);
  g9Lines.forEach((ln, k) => T(afterBox, -304, -10 + k * 31, ln, { size: 21, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB }));

  /* Shots */
  d.shot(0, { set: 'stage', cast: { vega: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('balance') - 0.05, { set: 'stage', cast: { idiom: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('infinitive') - 0.05, { set: 'stage', cast: { tiempo: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('reflexive') - 0.05, { conf: 'acento', cast: { acento: { x: 255, y: 450, s: 1.02, mood: 'happy' } } })
    .shot(at('mediterranean') - 0.05, { set: 'room', cast: { idiom: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('upgrade') - 0.05, { set: 'stage', cast: { vega: { x: 205, y: 495, s: 0.94, mood: 'smug' } } });

  d.pop(discCmp, at('discovery') + 0.06, end('discovery') + 0.2, 775, 375);
  d.pop(balG, at('balance') + 0.06, end('balance') + 0.2, 775, 388);
  d.pop(infG, at('infinitive') + 0.06, end('infinitive') + 0.2, 775, 385);
  d.pop(refCard, at('reflexive') + 0.06, end('reflexive') + 0.2, 780, 375);
  d.pop(medCard, at('mediterranean') + 0.06, end('mediterranean') + 0.2, 775, 335);
  d.pop(upgG, at('upgrade') + 0.06, end('upgrade') + 0.25, 775, 388);

  return t => {
    d.upd(t);

    // Balance meter shifts from red sedentary to green healthy
    const bp = P(t, at('balance') + 0.2, Math.max(1.5, end('balance') - at('balance') - 0.6), ease);
    const meterVal = lerp(0.22, 0.88, bp);
    attr(meterFill, 'width', Math.round(616 * meterVal));
    attr(meterFill, 'fill', bp < 0.45 ? '#EF4444' : '#22C55E');
    attr(meterKnob, 'cx', (-308 + 616 * meterVal).toFixed(1));
    const tilt = S.reduce ? -4 : lerp(7, -6, bp) + Math.sin(t * 2.2) * 1.5;
    tr(beam, 0, 168, 1, tilt);
    tr(goodPan, -172, 16 + tilt * 1.4);
    tr(badPan, 172, 16 - tilt * 1.4);

    // Infinitive flow progressive reveal
    infArr.set(P(t, mid('infinitive', 0.25), 0.35, ease));
    op(col2, P(t, mid('infinitive', 0.28), 0.28, pop));
    op(col3, P(t, mid('infinitive', 0.56), 0.28, pop));

    // Para stamp
    const stOn = t >= mid('mediterranean', 0.50) && t <= end('mediterranean') + 0.2;
    op(paraStamp, stOn ? 1 : 0);
    if (stOn) { tr(paraStamp, 775, 588, 0.78); paraStamp.set(P(t, mid('mediterranean', 0.50), 0.38, linear)); }

    // Grade-6 -> Grade-9 sequential pills & reveal
    upgPills.forEach((p, i) => op(p, P(t, mid('upgrade', 0.10 + i * 0.16), 0.25, pop)));
    upgArr.set(P(t, mid('upgrade', 0.48), 0.28, ease));
    op(afterBox, P(t, mid('upgrade', 0.52), 0.30, pop));
  };
});
