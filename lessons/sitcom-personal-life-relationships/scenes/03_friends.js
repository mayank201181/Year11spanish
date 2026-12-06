/* Scene 3: Friendship, loyalty & peer pressure (friends).
   Showpiece: Animated Relative-Clause Mood Switchboard (Known Real Friend = Indicative
   vs Hypothetical Ideal Friend / Nobody = Present Subjunctive), plus Obligation Frames,
   Peer Pressure (la presión del grupo), WEIRDO aconsejar que, and Worked Subjunctive Gaps. */
scene('friends', S => {
  const { at, end, mid } = S;
  const d = es11Director(S);

  d.add('stage', es11StageBg(d.bg));
  d.add('room', es11Room(d.bg));
  d.who('vega'); d.who('acento'); d.who('idiom'); d.who('tiempo'); d.who('leo');

  /* 1. Discovery: 1-letter jump apoya -> apoye ('discovery') */
  const discCmp = es11Compare(d.fg,
    { title: 'LINE 1 — KNOWN FRIEND', col: ES11.good, body: '**Tengo un mejor amigo**\n**que siempre me apoya.**\n\nReal person you already know\n→ **Present Indicative** (**-a**)' },
    { title: 'LINE 2 — IDEAL FRIEND', col: ES11.violet, body: '**Busco un amigo leal**\n**que siempre me apoye.**\n\nHypothetical / desired friend\n→ **Present Subjunctive** (**-e**!)' },
    { w: 730 });

  /* 2. Showpiece: Animated Relative-Clause Mood Switchboard ('moodswitch') */
  const swG = G(d.fg);
  E('rect', { x: -358, y: -242, width: 716, height: 484, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES11.violet, 'stroke-width': 4 }, swG);
  T(swG, 0, -198, 'RELATIVE CLAUSE MOOD SWITCHBOARD', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Indicative box
  const leftB = G(swG); tr(leftB, -176, -34);
  E('rect', { x: -158, y: -128, width: 316, height: 244, rx: 16, fill: 'rgba(34,197,94,0.14)', stroke: ES11.good, 'stroke-width': 3 }, leftB);
  T(leftB, 0, -96, 'KNOWN & REAL → INDICATIVE', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(leftB, 0, -60, 'Tengo una amiga que…', { size: 18, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(leftB, -138, -20, '• me **apoya** en todo', { size: 17.5, weight: 700, fill: '#E2E8F0', boldFill: '#56D69B', font: FB });
  T(leftB, -138, 16, '• **sabe** guardar secretos', { size: 17.5, weight: 700, fill: '#E2E8F0', boldFill: '#56D69B', font: FB });
  T(leftB, -138, 52, '• **dice** siempre la verdad', { size: 17.5, weight: 700, fill: '#E2E8F0', boldFill: '#56D69B', font: FB });
  T(leftB, 0, 96, 'Certain existence = fact!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#86EFAC', font: FB });

  // Right: Subjunctive box
  const rightB = G(swG); tr(rightB, 176, -34);
  E('rect', { x: -158, y: -128, width: 316, height: 244, rx: 16, fill: 'rgba(139,92,246,0.18)', stroke: ES11.violet, 'stroke-width': 3.5 }, rightB);
  T(rightB, 0, -96, 'IDEAL / SOUGHT → SUBJUNCTIVE', { size: 17.5, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  T(rightB, 0, -60, 'Busco / Quiero un amigo que…', { size: 18, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(rightB, -138, -20, '• me **apoye** (-ar → -e)', { size: 17.5, weight: 700, fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });
  T(rightB, -138, 16, '• **sepa** secretos (DISHES)', { size: 17.5, weight: 700, fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });
  T(rightB, -138, 52, '• **diga** verdad · **pueda** confiar', { size: 17.5, weight: 700, fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });
  T(rightB, 0, 96, 'Unknown criteria = Grade 9!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  // Animated Toggle Switch in the middle
  const togTrack = G(swG); tr(togTrack, 0, 128);
  E('rect', { x: -64, y: -22, width: 128, height: 44, rx: 22, fill: '#1E293B', stroke: '#FFE45C', 'stroke-width': 3 }, togTrack);
  const knob = E('circle', { cx: -38, cy: 0, r: 16, fill: ES11.good, stroke: '#FFFFFF', 'stroke-width': 2.5 }, togTrack);
  T(togTrack, -78, 6, 'REAL', { size: 16, weight: 800, anchor: 'end', fill: ES11.good });
  T(togTrack, 78, 6, 'IDEAL', { size: 16, weight: 800, anchor: 'start', fill: '#DDD6FE' });

  // Negation footer bar
  E('rect', { x: -334, y: 174, width: 668, height: 50, rx: 12, fill: 'rgba(251,113,133,0.18)', stroke: ES11.accent, 'stroke-width': 2.5 }, swG);
  T(swG, 0, 206, 'Negation ALWAYS triggers subjunctive: **No conozco a nadie que sea perfecto!**', { size: 18, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  /* 3. Qualities & Paper 3 Speaking Upgrade ('qualities') */
  const qualCard = es11Card(d.fg,
    '**UN BUEN AMIGO — OBLIGATION + PAPER 3 SPEAKING**\n• **debe** escuchar sin juzgar · **tiene que** ser sincero\n• **sabe** guardar un secreto (**saber** + inf. = know how to)\n\n**Paper 3 Speaking Warning:**\n✗ Don’t list bare adjectives (**simpático, leal**)\n✓ Frame a Grade-9 clause: **Para mí, es imprescindible tener un amigo que sea leal y que sepa escuchar.**',
    { w: 715, size: 21, tab: 'PAPER 3 SPEAKING', tabCol: '#B45309', stroke: ES11.gold, boldFill: '#FFE45C' });

  /* 4. Peer Pressure Steps ('peer') */
  const peerSteps = es11Steps(d.fg, 'LA PRESIÓN DEL GRUPO — PEER PRESSURE VOCABULARY', [
    ['influir en', 'Las redes **influyen en** la autoestima (**y**!)'],
    ['encajar', 'Cambian para **encajar** en un grupo'],
    ['sentirse', '**e→ie**: **se siente** / pret. **se sintió** aislada'],
    ['burlarse de', '**burlarse de** otros · plural **buenos consejos**'],
  ], { w: 735, stroke: ES11.sky });

  /* 5. WEIRDO Advice Trigger ('weirdo') */
  const weirdoCard = es11Card(d.fg,
    '**WEIRDO ADVICE TRIGGER: ACONSEJAR QUE + SUBJUNCTIVE**\nSubject change (**padres → yo**) demands the **present subjunctive**:\n**Mis padres me aconsejan que elija bien a mis amistades y que no me deje llevar por la presión del grupo.**\n\n• Match indirect object: **me** aconsejan → **yo** (**estudie**) · **le** aconsejo → **él** (**hable**)\n• Solution: **Para superar esto, es importante tener confianza en uno mismo.**',
    { w: 718, size: 20.5, tab: 'WEIRDO SUBJUNCTIVE', tabCol: '#7C3AED', stroke: ES11.violet, boldFill: '#FFE45C' });

  /* 6. Worked Subjunctive Gaps ('worked') */
  const workCard = es11Card(d.fg,
    '**WORKED PAPER 2 — PRESENT SUBJUNCTIVE**\n**1.** Es esencial tener un amigo que _______ (**saber**) escuchar.\n→ Hypothetical ideal friend + DISHES irregular → **sepa**\n\n**2.** Mi hermana mayor me aconseja que no me _______ (**preocuparse**) por las críticas.\n→ **aconsejar que** + **yo** (**preocupo** → drop **-o**, flip **-ar → -e**) → **preocupe**',
    { w: 718, size: 20.5, tab: 'WORKED EXAMPLE', tabCol: '#0F766E', stroke: ES11.good, boldFill: '#FFE45C' });

  d.shot(0, { set: 'stage', cast: { vega: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('moodswitch') - 0.05, { conf: 'acento', cast: { acento: { x: 255, y: 450, s: 1.02, mood: 'smug' } } })
    .shot(at('qualities') - 0.05, { set: 'room', cast: { idiom: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('peer') - 0.05, { set: 'stage', cast: { tiempo: { x: 205, y: 470, s: 0.96, mood: 'neutral' } } })
    .shot(at('weirdo') - 0.05, { conf: 'acento', cast: { acento: { x: 255, y: 450, s: 1.02, mood: 'happy' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { vega: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(discCmp, at('discovery') + 0.06, end('discovery') + 0.2, 775, 375);
  d.pop(swG, at('moodswitch') + 0.06, end('moodswitch') + 0.2, 780, 385);
  d.pop(qualCard, at('qualities') + 0.06, end('qualities') + 0.2, 775, 375);
  d.pop(peerSteps, at('peer') + 0.06, end('peer') + 0.2, 775, 380);
  d.pop(weirdoCard, at('weirdo') + 0.06, end('weirdo') + 0.2, 780, 378);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    const sw = P(t, mid('moodswitch', 0.36), 0.55, ease);
    attr(knob, 'cx', lerp(-38, 38, sw));
    attr(knob, 'fill', sw > 0.5 ? '#A78BFA' : '#56D69B');
    peerSteps.step(1 + 3 * P(t, at('peer') + 0.2, Math.max(1, end('peer') - at('peer') - 0.8), linear));
  };
});
