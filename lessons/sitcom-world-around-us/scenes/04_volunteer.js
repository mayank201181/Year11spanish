/* Scene 4: Volunteering & 3-time-frame action (volunteer).
   Showpieces:
   - Personal 'a' People-vs-Things Scanner (including a + el = al & hypothetical subjunctive bonus)
   - Volunteering Toolkit & Grade-9 Idioms (aportar mi granito de arena, vale la pena)
   - Spain Culture Case Study (La Gran Recogida de Alimentos — November)
   - 3-Time-Frame Volunteering Timeline (Past Preterite+Imperfect → Present → Future+Subjunctive)
   - Worked Q7/Q8 Charity Run Translation (-zar → -cé + personal 'a'). */
scene('volunteer', S => {
  const { at, end, mid } = S;
  const d = es11Director(S);

  d.add('stage', es11StageBg(d.bg));
  d.add('room', es11Room(d.bg));
  d.who('vega'); d.who('acento'); d.who('idiom'); d.who('tiempo');

  /* 1. Discovery puzzle ('discovery') */
  const discCmp = es11Compare(d.fg,
    { title: 'PEOPLE → PERSONAL “A” ✓', col: ES11.good, body: '• Ayudamos **a** los necesitados.\n• Apadrinamos **a** una niña.\n\nDirect object = specific PEOPLE!' },
    { title: 'THINGS → ZERO “A” ✓', col: ES11.gold, body: '• Recaudamos fondos.\n• Donamos ropa y juguetes.\n\nDirect object = inanimate THINGS!' },
    { w: 726 });

  /* 2. Showpiece: Personal 'a' People-vs-Things Scanner ('personala') */
  const scanG = G(d.fg);
  E('rect', { x: -356, y: -236, width: 712, height: 472, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES11.accent, 'stroke-width': 4 }, scanG);
  T(scanG, 0, -194, 'PERSONAL “A” SCANNER: PEOPLE vs THINGS', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const sRows = [
    ['SPECIFIC PEOPLE → ADD “A”', '**ayudar a** los necesitados · **apoyar a** los sin techo · **ayudar al** prójimo (**a+el=al**)', ES11.good, true],
    ['INANIMATE THINGS → ZERO “A”', '**recaudar fondos** · **donar ropa** · **repartir alimentos** (NO “a”!)', ES11.sky, true],
    ['HYPOTHETICAL PERSON → DROP “A” + SUBJ.', '**Busco un voluntario que hable árabe** (not pinned down yet → subjunctive!)', ES11.gold, false],
  ].map(([hd, body, col, isMain], i) => {
    const r = G(scanG); tr(r, 0, -110 + i * 116);
    E('rect', { x: -328, y: -46, width: 656, height: 96, rx: 14, fill: isMain ? 'rgba(255,255,255,0.06)' : 'rgba(245,183,49,0.14)', stroke: col, 'stroke-width': 3 }, r);
    T(r, -306, -14, hd, { size: 18.5, weight: 800, fill: col });
    const lns = es11Wrap(body, 17, 610, FB, 700);
    lns.forEach((l, k) => T(r, -306, 14 + k * 23, l, { size: 17, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB }));
    return r;
  });

  /* 3. Volunteering Toolkit & Grade-9 Idioms ('toolkit') */
  const toolCard = es11Card(d.fg,
    '**VOLUNTEERING & CHARITY TOOLKIT**\n• **Places:** **una organización benéfica · una ONG · un comedor social**\n  **un banco de alimentos · una tienda solidaria · una residencia de ancianos**\n• **Actions:** **hacer voluntariado · recaudar fondos · repartir comida caliente**\n• **Grade-9 Idioms:** **aportar mi granito de arena** (“do my bit”) · **vale la pena**!',
    { w: 716, size: 21, tab: 'CHARITY TOOLKIT', tabCol: '#B45309', stroke: ES11.gold, boldFill: '#FFE45C' });

  /* 4. Real-World Spain Culture: La Gran Recogida ('recogida') */
  const recCard = es11Card(d.fg,
    '**LOS BANCOS DE ALIMENTOS & LA GRAN RECOGIDA**\nEvery **November** across Spain, thousands of **voluntarios**\nstand outside supermarkets collecting millions of kilos of\n**alimentos no perecederos** (non-perishable food)\nfor families in need — a top cultural reference for Paper 3!',
    { w: 708, size: 22.5, tab: 'SPAIN CULTURE · PAPER 3', tabCol: '#0F766E', stroke: ES11.teal, boldFill: '#FFE45C' });

  /* 5. Showpiece: 3-Time-Frame Volunteering Timeline ('threeframes') */
  const tlG = G(d.fg);
  E('rect', { x: -356, y: -236, width: 712, height: 472, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES11.gold, 'stroke-width': 4 }, tlG);
  T(tlG, 0, -192, '3-TIME-FRAME VOLUNTEERING TIMELINE', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Horizontal timeline spine
  E('line', { x1: -280, y1: -124, x2: 280, y2: -124, stroke: '#475569', 'stroke-width': 6, 'stroke-linecap': 'round' }, tlG);
  const tlProg = E('line', { x1: -280, y1: -124, x2: -280, y2: -124, stroke: ES11.gold, 'stroke-width': 6, 'stroke-linecap': 'round' }, tlG);

  const cols = [
    ['1. PAST (PRET + IMP)', 'El trimestre pasado…', '**organizamos** una carrera;\n**fue** agotadora pero\n**recaudamos** mil euros;\ntodo el mundo **era** generoso.', ES11.violet],
    ['2. PRESENT (SUELO)', 'Todos los sábados…', '**Suelo colaborar** de\nvoluntaria en una\n**tienda solidaria**\ncerca de mi casa.', ES11.sky],
    ['3. FUTURE + SUBJ.', 'Cuando termine…', '**Cuando termine** mis\nexámenes, **trabajaré** en\nun **comedor social** para\nayudar a los necesitados.', ES11.good],
  ].map(([hd, cue, body, col], i) => {
    const cx = -226 + i * 226;
    const r = G(tlG); tr(r, cx, 0);
    E('circle', { cx: 0, cy: -124, r: 16, fill: col, stroke: '#FFFFFF', 'stroke-width': 3 }, r);
    T(r, 0, -118, String(i + 1), { size: 17, weight: 800, anchor: 'middle', fill: '#0F172A' });
    E('rect', { x: -104, y: -88, width: 208, height: 278, rx: 16, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, r);
    E('rect', { x: -94, y: -76, width: 188, height: 34, rx: 9, fill: col }, r);
    T(r, 0, -53, hd, { size: 14.5, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(r, 0, -16, cue, { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
    T(r, 0, 20, body, { size: 15, weight: 700, anchor: 'middle', fill: '#F1F5F9', boldFill: '#FFE45C', font: FB, lh: 26 });
    return r;
  });
  T(tlG, 0, 214, 'Blend Preterite + Imperfect in Past and cuando + subjunctive in Future!', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  /* 6. Worked Translation ('worked') */
  const workCard = es11Card(d.fg,
    '**WORKED TRANSLATION — PRETERITE + PERSONAL “A”**\n“Last Sunday I organised a charity run to help homeless people.”\n\n• **-zar → -cé** (yo preterite): **organicé** (like **-gar → -gué**: **entregué**)\n• Purpose + personal **a**: **para ayudar a los sin techo**\n→ **El domingo pasado organicé una carrera benéfica para ayudar a los sin techo.**',
    { w: 718, size: 21, tab: 'WORKED EXAMPLE', tabCol: '#0F766E', stroke: ES11.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { vega: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('personala') - 0.05, { conf: 'acento', cast: { acento: { x: 255, y: 450, s: 1.02, mood: 'smug' } } })
    .shot(at('toolkit') - 0.05, { set: 'stage', cast: { idiom: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('recogida') - 0.05, { set: 'stage', cast: { tiempo: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('threeframes') - 0.05, { set: 'stage', cast: { tiempo: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { vega: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(discCmp, at('discovery') + 0.06, end('discovery') + 0.2, 775, 375);
  d.pop(scanG, at('personala') + 0.06, end('personala') + 0.2, 778, 384);
  d.pop(toolCard, at('toolkit') + 0.06, end('toolkit') + 0.2, 775, 375);
  d.pop(recCard, at('recogida') + 0.06, end('recogida') + 0.2, 775, 375);
  d.pop(tlG, at('threeframes') + 0.06, end('threeframes') + 0.2, 775, 384);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    sRows.forEach((r, i) => op(r, P(t, mid('personala', 0.06 + i * 0.28), 0.24, pop)));

    const prog = P(t, at('threeframes') + 0.2, Math.max(1.2, end('threeframes') - at('threeframes') - 1.0), ease);
    attr(tlProg, 'x2', lerp(-280, 280, prog));
    cols.forEach((c, i) => op(c, P(t, mid('threeframes', 0.06 + i * 0.30), 0.26, pop)));
  };
});
