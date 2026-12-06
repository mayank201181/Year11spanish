/* Scene 2: WEIRDO Triggers, Ojalá & Doubt (weirdo).
   Showpieces: Creo que vs No creo que Discovery, Two-Subject Blueprint Bridge, Bespoke
   animated SVG 6-Tile WEIRDO Control Board, ¡Ojalá! & Everyday Wishes Cultural Card,
   Bespoke animated SVG Mood Switchboard (Blue Certainty -> Purple Subjunctive lever),
   and Worked Paper 2 Choice (es / sean / sea). */
scene('weirdo', S => {
  const { at, end, mid } = S;
  const d = es11Director(S);

  d.add('stage', es11StageBg(d.bg));
  d.add('room', es11Room(d.bg));
  d.who('vega'); d.who('acento'); d.who('idiom'); d.who('tiempo'); d.who('leo');

  /* 1. Discovery: Creo que es vs No creo que sea ('discovery') */
  const discCmp = es11Compare(d.fg,
    { title: 'DECLARED FACT → INDICATIVE', col: ES11.sky, body: '**Creo que el examen es fácil.**\n\nAffirmative **creo que** declares what the speaker treats as TRUE → **indicative (es)**!' },
    { title: 'DOUBT / DENIAL → SUBJUNCTIVE', col: ES11.violet, body: '**No creo que el examen sea fácil.**\n\nAdding **no** opens doubt or denial → flips to **subjunctive (sea)**!' },
    { w: 730 });

  /* 2. Two-Subject Blueprint ('twosubj') */
  const twoG = G(d.fg);
  E('rect', { x: -358, y: -228, width: 716, height: 456, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES11.gold, 'stroke-width': 4 }, twoG);
  T(twoG, 0, -184, 'THE TWO-SUBJECT BLUEPRINT', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top highway: Same subject -> Infinitive
  const sameRow = G(twoG); tr(sameRow, 0, -76);
  E('rect', { x: -328, y: -62, width: 656, height: 124, rx: 16, fill: 'rgba(56,189,248,0.14)', stroke: ES11.sky, 'stroke-width': 3 }, sameRow);
  T(sameRow, -304, -26, 'SAME SUBJECT (OR GENERAL RULE) → INFINITIVE (NO QUE!)', { size: 17.5, weight: 800, fill: '#38BDF8' });
  T(sameRow, -304, 12, '**Espero aprobar** todos mis exámenes.  ·  **Quiero viajar.**', { size: 20, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(sameRow, -304, 44, '**Es importante reciclar.**   (1 subject → drop **que** + infinitive!)', { size: 17.5, weight: 700, fill: '#CBD5E1', boldFill: '#56D69B', font: FB });

  // Bottom bridge: Different subjects -> que + Subjunctive
  const diffRow = G(twoG); tr(diffRow, 0, 96);
  E('rect', { x: -328, y: -74, width: 656, height: 152, rx: 16, fill: 'rgba(167,139,250,0.16)', stroke: ES11.violet, 'stroke-width': 3 }, diffRow);
  T(diffRow, -304, -38, 'CHANGE OF SUBJECT → QUE + PRESENT SUBJUNCTIVE!', { size: 17.5, weight: 800, fill: '#C4B5FD' });
  T(diffRow, -304, 2, '[Clause 1 Trigger]  +  **que**  +  [New Subject + **Subjunctive**]', { size: 19, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(diffRow, -304, 42, '**Mis padres** esperan **que yo apruebe** todos mis exámenes.', { size: 20, weight: 800, fill: '#56D69B', boldFill: '#FFE45C' });

  /* 3. SHOWPIECE 1: Animated 6-Tile WEIRDO Control Board ('weirdo1' & 'weirdo2') */
  const weirdoG = G(d.fg);
  E('rect', { x: -360, y: -250, width: 720, height: 500, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES11.accent, 'stroke-width': 4 }, weirdoG);
  T(weirdoG, 0, -210, 'W · E · I · R · D · O — SUBJUNCTIVE TRIGGER BOARD', { size: 22.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const wRows = [
    ['W', 'Wishes & Will',     'quiero / espero / pido que',         'Quieren que **saquemos** buenas notas.', '#F43F5E'],
    ['E', 'Emotions',          'me alegra / preocupa / temo que',    'Me preocupa que **haya** contaminación.', '#FB923C'],
    ['I', 'Impersonal',        'es imprescindible / puede que',      'Es imprescindible que **duerman** 8 horas.', '#F5B731'],
    ['R', 'Recommendations',   'recomiendo / aconsejo / sugiero que','Recomiendo que **visites** Valencia.', '#22C55E'],
    ['D', 'Doubt & Denial',    'dudo / no creo / no es verdad que',  'No creo que el uniforme **sea** incómodo.', '#38BDF8'],
    ['O', 'Ojalá',             'ojalá (que) — ALWAYS subjunctive!',  '¡Ojalá **haga** buen tiempo!', '#A78BFA'],
  ].map(([ltr, name, st, ex, col], i) => {
    const r = G(weirdoG); tr(r, 0, -158 + i * 70);
    E('rect', { x: -334, y: -28, width: 668, height: 58, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
    E('rect', { x: -334, y: -28, width: 46, height: 58, rx: 10, fill: col }, r);
    T(r, -311, 10, ltr, { size: 25, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(r, -274, -4, `${name}:  ${st}`, { size: 15.5, weight: 700, fill: '#CBD5E1', font: FB });
    T(r, -274, 21, ex, { size: 17.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    return r;
  });

  /* 4. ¡Ojalá! & Everyday Wishes Cultural Card ('ojala') */
  const ojCard = es11Card(d.fg,
    '**¡OJALÁ! & STANDALONE EVERYDAY WISHES**\nFrom Arabic **Inshallah** (medieval Al-Andalus) → ALWAYS subjunctive:\n• Realistic hope (Present Subj.): **¡Ojalá apruebe! · ¡Ojalá no llueva!**\n• Wistful wish (Imperfect Subj.): **¡Ojalá pudiera!**\n\nEveryday wishes drop **[Espero]**:\n**¡Que tengas buen viaje!  ·  ¡Que te mejores!  ·  ¡Que aproveche!**',
    { w: 715, size: 20.5, tab: 'REAL-WORLD SPANISH', tabCol: '#B45309', stroke: ES11.gold, boldFill: '#FFE45C' });

  /* 5. SHOWPIECE 2: Animated Mood Switchboard ('switchboard') */
  const swG = G(d.fg);
  E('rect', { x: -360, y: -242, width: 720, height: 484, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES11.violet, 'stroke-width': 4 }, swG);
  T(swG, 0, -200, 'THE MOOD SWITCHBOARD: CERTAINTY vs DOUBT', { size: 22.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left Blue Track (Certainty)
  E('rect', { x: -334, y: -168, width: 310, height: 288, rx: 14, fill: 'rgba(37,99,235,0.16)', stroke: '#38BDF8', 'stroke-width': 3 }, swG);
  T(swG, -179, -134, 'CERTAINTY → INDICATIVE', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  [
    '• Creo que **es** buena idea.',
    '• Pienso que **tienen** razón.',
    '• Es verdad que **hay** tráfico.',
    '• Está claro que **sabe** nadar.',
    '• Estoy seguro/a de que…',
  ].forEach((ln, i) => T(swG, -318, -94 + i * 38, ln, { size: 17, weight: 700, fill: '#F8FAFC', boldFill: '#38BDF8', font: FB }));
  T(swG, -179, 102, 'Speaker declares it as TRUE', { size: 15, weight: 800, anchor: 'middle', fill: '#93C5FD', font: FB });

  // Right Purple Track (Doubt / WEIRDO)
  E('rect', { x: 24, y: -168, width: 310, height: 288, rx: 14, fill: 'rgba(168,85,247,0.18)', stroke: '#C084FC', 'stroke-width': 3 }, swG);
  T(swG, 179, -134, 'DOUBT / NO CREO → SUBJ.', { size: 18, weight: 800, anchor: 'middle', fill: '#C084FC' });
  [
    '• No creo que **sea** buena idea.',
    '• Dudo que **tengan** razón.',
    '• No es verdad que **haya**…',
    '• Puede que **sea** difícil.',
    '• No está claro que **vaya**.',
  ].forEach((ln, i) => T(swG, 40, -94 + i * 38, ln, { size: 17, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB }));
  T(swG, 179, 102, 'Wish, Emotion, Judgment or Doubt', { size: 15, weight: 800, anchor: 'middle', fill: '#E9D5FF', font: FB });

  // Bottom Animated Lever Track
  E('rect', { x: -264, y: 146, width: 528, height: 64, rx: 32, fill: '#0F172A', stroke: ES11.gold, 'stroke-width': 3 }, swG);
  T(swG, -176, 185, 'INDICATIVE', { size: 17, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(swG, 176,  185, 'SUBJUNCTIVE', { size: 17, weight: 800, anchor: 'middle', fill: '#C084FC' });
  const knob = G(swG);
  E('circle', { r: 24, fill: ES11.gold, stroke: '#FFFFFF', 'stroke-width': 3 }, knob);
  T(knob, 0, 7, 'NO', { size: 16, weight: 800, anchor: 'middle', fill: '#0F172A' });

  /* 6. Worked Paper 2 Choice ('worked') */
  const workCard = es11Card(d.fg,
    '**WORKED PAPER 2 CHOICE — INDICATIVE vs SUBJUNCTIVE**\n(a) **Pienso que** el cambio climático **es** grave.\n     (Affirmative belief → **indicative** singular **es**!)\n(b) **No pienso que** las redes sociales **sean** malas.\n     (Negated belief + plural → **subjunctive sean**!)\n(c) **No creo que** la película **sea** aburrida. → **sea**!',
    { w: 715, size: 21, tab: 'WORKED EXAMPLE', tabCol: '#0F766E', stroke: ES11.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { vega: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('twosubj') - 0.05, { set: 'stage', cast: { acento: { x: 205, y: 465, s: 0.98, mood: 'happy' } } })
    .shot(at('weirdo1') - 0.05, { conf: 'acento', cast: { acento: { x: 255, y: 450, s: 1.02, mood: 'smug' } } })
    .shot(at('weirdo2') - 0.05, { conf: 'idiom', cast: { idiom: { x: 255, y: 450, s: 1.02, mood: 'happy' } } })
    .shot(at('ojala') - 0.05, { set: 'stage', cast: { idiom: { x: 205, y: 470, s: 0.95, mood: 'smug' } } })
    .shot(at('switchboard') - 0.05, { set: 'stage', cast: { tiempo: { x: 205, y: 470, s: 0.96, mood: 'shock' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { vega: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(discCmp, at('discovery') + 0.06, end('discovery') + 0.2, 775, 375);
  d.pop(twoG, at('twosubj') + 0.06, end('twosubj') + 0.2, 775, 380);
  d.pop(weirdoG, at('weirdo1') + 0.06, end('weirdo2') + 0.2, 780, 385);
  d.pop(ojCard, at('ojala') + 0.06, end('ojala') + 0.2, 775, 375);
  d.pop(swG, at('switchboard') + 0.06, end('switchboard') + 0.2, 775, 385);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    op(diffRow, P(t, mid('twosubj', 0.06), 0.25, pop));
    op(sameRow, P(t, mid('twosubj', 0.45), 0.25, pop));

    wRows.forEach((r, i) => {
      const cue = i < 3 ? mid('weirdo1', 0.08 + i * 0.26) : mid('weirdo2', 0.08 + (i - 3) * 0.26);
      op(r, P(t, cue, 0.24, pop));
    });

    const swP = P(t, mid('switchboard', 0.48), 0.55, ease);
    tr(knob, lerp(-68, 68, swP), 178);
  };
});
