/* Scene 6: Recap & Exam Traps ("Save yourself some marks", short: "★").
   4 Official Memory Hooks from guide.ts (WEIRDO, DISHES, ESCAPA, DOCTOR vs PLACE & ID -> SE LO)
   + 6 numbered Edexcel 4SP1 Exam Trap cards covering all 8 misconceptions & 6 examMistakes
   + ¡GRADE 9 READY! stamp. */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = es11Director(S);

  d.add('stage', es11StageBg(d.bg));
  d.add('room', es11Room(d.bg));
  d.who('vega'); d.who('idiom'); d.who('acento'); d.who('tiempo'); d.who('leo');

  const introCard = es11Card(d.fg,
    '**SAVE YOURSELF SOME MARKS!**\n**4** official Grade-9 memory hooks\n**6** classic Edexcel **4SP1** traps to crush every exam!',
    { w: 690, size: 27, tab: 'FINALE RECAP · ★', tabCol: '#B45309', stroke: ES11.gold, boldFill: '#FFE45C' });

  /* 4 Official Memory Hooks Stack ('hooks') */
  const hookG = G(d.fg);
  E('rect', { x: -360, y: -245, width: 720, height: 490, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES11.gold, 'stroke-width': 4 }, hookG);
  T(hookG, 0, -204, '4 OFFICIAL MEMORY HOOKS — GRADE-9 STRUCTURES', { size: 22.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const hRows = [
    ['1. W · E · I · R · D · O', 'Wishes · Emotions · Impersonal · Recommendations · Doubt · Ojalá!', ES11.accent],
    ['2. D · I · S · H · E · S', 'Dar (dé) · Ir (vaya) · Ser (sea) · Haber (haya) · Estar (esté) · Saber (sepa)', ES11.gold],
    ['3. E · S · C · A · P · A', 'En caso de · Sin · Con tal de · Antes de · Para · A menos (+ que = subj.)', ES11.violet],
    ['4. DOCTOR vs PLACE & ID → SE LO', 'Ser (traits/events) vs Estar (maps/states) · Indirect+Direct · le/les → se', ES11.teal],
  ].map(([hd, bd, col], i) => {
    const r = G(hookG); tr(r, 0, -128 + i * 102);
    E('rect', { x: -332, y: -42, width: 664, height: 84, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.8 }, r);
    T(r, -310, -10, hd, { size: 19.5, weight: 800, fill: col });
    T(r, -310, 21, bd, { size: 15, weight: 700, fill: '#F1F5F9', font: FB });
    return r;
  });

  /* 6 Numbered Edexcel 4SP1 Exam Trap Cards */
  const mkTrap = (num, wrong, fix, col) => es11Card(d.fg,
    `**AVOID:** ${wrong}\n**FIX:** ${fix}`,
    { w: 710, size: 22.5, tab: 'EXAM TRAP ' + num, tabCol: '#DC2626', stroke: col || ES11.gold, boldFill: '#FFE45C' });

  const cT1 = mkTrap(1, '**Cuando tendré dieciocho años, iré a la universidad.**', '**Cuando tenga dieciocho años, iré…** (future **cuando** = subjunctive; habits = **tengo**)!', ES11.violet);
  const cT2 = mkTrap(2, '**Si tendría más dinero, viajaría** or **Si tenga tiempo, llamaré**.', '**Si tengo… llamaré** (Type 1) · **Si tuviera / tuviese… viajaría** (Type 2 — NO conditional after **si**)!', ES11.accent);
  const cT3 = mkTrap(3, '**Creo que sea verdad**, **No pienso que son**, or missing **dé / esté** accents.', '**Creo que es** (fact) vs **No pienso que sean** (doubt + plural!) · Keep **dé & esté** accents!', ES11.gold);
  const cT4 = mkTrap(4, '**Quiero que voy** (same subject with **que**) or forgetting **que** on new subjects.', 'Same subject → **Quiero ir / Es importante reciclar** · New subject → **Quieren que vaya**!', ES11.sky);
  const cT5 = mkTrap(5, '**Gracias para**, **busco para**, **espero por**, **sé cómo nadar**, **le lo di**.', '**Gracias por** · **busco / espero / pido** (no prep!) · **sé nadar** · **se lo di**!', ES11.teal);
  const cT6 = mkTrap(6, 'Missing **no creo / a menos que** in P1, or plain **porque / pero** in Q7.', 'Catch **a menos que** (“unless”) in P1 · Use **dado que / sin embargo / si pudiera** · Echo P3 frames!', ES11.good);

  const readyStamp = es11Stamp(d.fg, '¡GRADE 9 READY!', '#22C55E');

  /* Shots */
  d.shot(0, { set: 'stage', cast: { vega: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'stage', cast: { idiom: { x: 205, y: 470, s: 0.95, mood: 'smug' } } })
    .shot(at('t1') - 0.05, { conf: 'acento', cast: { acento: { x: 255, y: 450, s: 1.02, mood: 'shock' } } })
    .shot(at('t2') - 0.05, { set: 'stage', cast: { tiempo: { x: 205, y: 470, s: 0.96, mood: 'shock' } } })
    .shot(at('t3') - 0.05, { set: 'room', cast: { vega: { x: 205, y: 495, s: 0.94, mood: 'annoyed' } } })
    .shot(at('t4') - 0.05, { conf: 'acento', cast: { acento: { x: 255, y: 450, s: 1.02, mood: 'smug' } } })
    .shot(at('t5') - 0.05, { set: 'stage', cast: { idiom: { x: 205, y: 470, s: 0.95, mood: 'smug' } } })
    .shot(at('t6') - 0.05, { set: 'room', cast: { leo: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(introCard, at('intro') + 0.06, end('intro') + 0.2, 775, 365);
  d.pop(hookG, at('hooks') + 0.06, end('hooks') + 0.2, 775, 385);
  d.pop(cT1, at('t1') + 0.06, end('t1') + 0.2, 780, 365);
  d.pop(cT2, at('t2') + 0.06, end('t2') + 0.2, 775, 365);
  d.pop(cT3, at('t3') + 0.06, end('t3') + 0.2, 775, 365);
  d.pop(cT4, at('t4') + 0.06, end('t4') + 0.2, 780, 365);
  d.pop(cT5, at('t5') + 0.06, end('t5') + 0.2, 775, 365);
  d.pop(cT6, at('t6') + 0.06, end('t6') + 0.25, 775, 330);

  return t => {
    d.upd(t);
    hRows.forEach((r, i) => op(r, P(t, mid('hooks', 0.04 + i * 0.20), 0.22, pop)));
    const stOn = t >= mid('t6', 0.45);
    op(readyStamp, stOn ? 1 : 0);
    if (stOn) { tr(readyStamp, 775, 576, 0.85); readyStamp.set(P(t, mid('t6', 0.45), 0.38, linear)); }
  };
});
