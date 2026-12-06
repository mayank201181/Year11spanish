/* Scene 3: Future Cuando, ESCAPA & Aunque (cuando).
   Showpieces: 3-Way Cuando Discovery, Bespoke animated SVG Cuando Time-Frame Switchboard
   (Habitual Indicative / Past Preterite / Pending Future Subjunctive + NO FUTURE AFTER CUANDO!
   stamp), Bespoke animated SVG 6-Gate ESCAPA Vault + Same-Subject Infinitive Bar, Aunque
   Nuance Split, Worked Paper 2 Gaps, and Question-Word Cuándo Bonus. */
scene('cuando', S => {
  const { at, end, mid } = S;
  const d = es11Director(S);

  d.add('stage', es11StageBg(d.bg));
  d.add('room', es11Room(d.bg));
  d.who('leo'); d.who('acento'); d.who('idiom'); d.who('vega'); d.who('tiempo');

  /* 1. 3-Way Cuando Discovery ('discovery') */
  const discCard = es11Card(d.fg,
    '**THE MILLION-DOLLAR CUANDO PUZZLE**\n• **Cuando tenga** dieciocho años, estudiaré medicina.   (**GRADE 9 ✓**)\n• **Cuando tendré** dieciocho años, estudiaré medicina.   (**ERROR ✗**)\n• **Cuando tengo** tiempo libre, escucho música.   (**RIGHT ✓**)\n\nWhy does **cuando** flip mood only in sentence 1?',
    { w: 715, size: 21.5, tab: 'CUANDO PUZZLE', tabCol: '#6D28D9', stroke: ES11.violet, boldFill: '#FFE45C' });

  /* 2. SHOWPIECE 1: Animated Cuando Time-Frame Switchboard ('switch') */
  const cuG = G(d.fg);
  E('rect', { x: -360, y: -245, width: 720, height: 490, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES11.gold, 'stroke-width': 4 }, cuG);
  T(cuG, 0, -204, 'CUANDO / EN CUANTO / HASTA QUE — TIME SWITCHBOARD', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const tracks = [
    ['HABITUAL PRESENT → Present Indicative', 'Cuando **llego** a casa todos los días, descanso media hora.', '#38BDF8', 'rgba(56,189,248,0.12)'],
    ['COMPLETED PAST → Preterite Indicative', 'Ayer, en cuanto **terminé** mis deberes, cené.', '#14B8A6', 'rgba(20,184,166,0.12)'],
    ['PENDING FUTURE → PRESENT SUBJUNCTIVE!', 'Cuando **termine** mis exámenes, **viajaré** a España.\nEn cuanto **sea** mayor, **me independizaré**.', '#C084FC', 'rgba(168,85,247,0.20)'],
  ].map(([hd, ex, col, bg], i) => {
    const r = G(cuG);
    const y = i < 2 ? -128 + i * 110 : 114;
    const h = i < 2 ? 92 : 132;
    tr(r, 0, y);
    E('rect', { x: -332, y: -h / 2, width: 664, height: h, rx: 14, fill: bg, stroke: col, 'stroke-width': i === 2 ? 4 : 2.5 }, r);
    T(r, -308, -h / 2 + 30, hd, { size: 17.5, weight: 800, fill: col });
    const lns = ex.split('\n');
    lns.forEach((ln, k) => T(r, -308, -h / 2 + 64 + k * 34, ln, { size: 18.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB }));
    return r;
  });

  const noFutStamp = es11Stamp(cuG, 'NO FUTURE AFTER CUANDO!', '#EF4444');

  /* 3. SHOWPIECE 2: Animated 6-Gate ESCAPA Vault ('escapa1' & 'escapa2') */
  const escG = G(d.fg);
  E('rect', { x: -360, y: -250, width: 720, height: 500, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES11.gold, 'stroke-width': 4 }, escG);
  T(escG, 0, -210, 'E · S · C · A · P · A — ALWAYS SUBJUNCTIVE AFTER QUE!', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const gates = [
    ['E', 'en caso de que (in case)',       'Llevo paraguas **en caso de que llueva**.', '#38BDF8'],
    ['S', 'sin que (without)',              'Salió **sin que** sus padres lo **supieran**.', '#A78BFA'],
    ['C', 'con tal de que (provided that)', 'Iré **con tal de que vengas** conmigo.', '#14B8A6'],
    ['A', 'antes de que (before)',          'Repaso **antes de que empiece** la clase.', '#F59E0B'],
    ['P', 'para que (so that)',             'Trabajan duro **para que** yo **tenga** futuro.', '#22C55E'],
    ['A', 'a menos que (unless · P1 trap!)', 'Iremos **a menos que haga** mal tiempo.', '#FB7185'],
  ].map(([ltr, conj, ex, col], i) => {
    const r = G(escG); tr(r, 0, -162 + i * 58);
    E('rect', { x: -334, y: -24, width: 668, height: 50, rx: 10, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.2 }, r);
    E('rect', { x: -334, y: -24, width: 42, height: 50, rx: 8, fill: col }, r);
    T(r, -313, 9, ltr, { size: 22, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(r, -280, -3, conj, { size: 14.5, weight: 800, fill: col, font: FB });
    T(r, -280, 18, ex, { size: 16.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    return r;
  });

  // Same-subject infinitive shortcut bar at bottom of ESCAPA
  const infBar = G(escG); tr(infBar, 0, 206);
  E('rect', { x: -334, y: -28, width: 668, height: 54, rx: 12, fill: 'rgba(34,197,94,0.16)', stroke: ES11.good, 'stroke-width': 2.5 }, infBar);
  T(infBar, 0, 7, 'Same subject? Drop **que**: **para aprobar · antes de salir · sin decir nada**', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  /* 4. Aunque Nuance Split ('aunque') */
  const aunqCmp = es11Compare(d.fg,
    { title: 'AUNQUE + INDICATIVE', col: ES11.sky, body: '= **“although”** (a known fact!)\n\n**Aunque llueve hoy, salgo a correr.**\n(It IS raining right now, yet I go running.)' },
    { title: 'AUNQUE + SUBJUNCTIVE', col: ES11.violet, body: '= **“even if”** (hypothetical!)\n\n**Aunque llueva mañana, saldré a correr.**\n(Uncertain tomorrow → subjunctive **llueva**!)' },
    { w: 730 });

  /* 5. Worked Paper 2 Gaps ('worked') */
  const workCard = es11Card(d.fg,
    '**WORKED PAPER 2 GAPS — FUTURE CUANDO & PARA QUE**\n(a) **Cuando vaya** a la universidad el año que viene, estudiaré informática.\n     (Future main verb → DISHES **vaya**, NEVER **iré / voy**!)\n(b) Ahorro dinero **para que** mi hermano **pueda** comprar un portátil.\n     (New subject after **para que** → **pueda**!)\n(c) **En cuanto termine** mis exámenes en junio, iré a la playa.',
    { w: 715, size: 20, tab: 'WORKED EXAMPLES', tabCol: '#0F766E', stroke: ES11.good, boldFill: '#FFE45C' });

  /* 6. Question-Word Cuándo Bonus ('questiontrap') */
  const qCard = es11Card(d.fg,
    '**SHARP-EYE BONUS: CUANDO vs CUÁNDO?**\n**No sé cuándo vendrá el tren.** (“I don’t know **when** the train will come.”)\n\nHere accented **cuándo** is an indirect **question word**, NOT a time clause —\nso it keeps the **future indicative** (**vendrá**)!',
    { w: 705, size: 22, tab: 'THINK DEEPER', tabCol: '#BE123C', stroke: ES11.accent, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { leo: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('switch') - 0.05, { set: 'stage', cast: { acento: { x: 205, y: 465, s: 0.98, mood: 'smug' } } })
    .shot(at('escapa1') - 0.05, { set: 'stage', cast: { idiom: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('aunque') - 0.05, { set: 'room', cast: { vega: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { vega: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('questiontrap') - 0.05, { conf: 'acento', cast: { acento: { x: 255, y: 450, s: 1.02, mood: 'smug' } } });

  d.pop(discCard, at('discovery') + 0.06, end('discovery') + 0.2, 775, 375);
  d.pop(cuG, at('switch') + 0.06, end('switch') + 0.2, 775, 385);
  d.pop(escG, at('escapa1') + 0.06, end('escapa2') + 0.2, 775, 385);
  d.pop(aunqCmp, at('aunque') + 0.06, end('aunque') + 0.2, 775, 375);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.2, 775, 375);
  d.pop(qCard, at('questiontrap') + 0.06, end('questiontrap') + 0.25, 780, 375);

  return t => {
    d.upd(t);
    tracks.forEach((r, i) => op(r, P(t, mid('switch', 0.14 + i * 0.24), 0.25, pop)));
    const stOn = t >= mid('switch', 0.78) && t <= end('switch') + 0.2;
    op(noFutStamp, stOn ? 1 : 0);
    if (stOn) { tr(noFutStamp, 0, 207, 0.49); noFutStamp.set(P(t, mid('switch', 0.78), 0.35, linear)); }

    gates.forEach((r, i) => {
      const cue = i < 3 ? mid('escapa1', 0.12 + i * 0.26) : mid('escapa2', 0.08 + (i - 3) * 0.20);
      op(r, P(t, cue, 0.22, pop));
    });
    op(infBar, P(t, mid('escapa2', 0.68), 0.25, pop));
  };
});
