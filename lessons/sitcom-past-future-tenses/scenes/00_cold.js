/* Scene 0: Cold open (no card). Room S6 (IGCSE Spanish Studio, Edexcel 4SP1, Singapore).
   Leo reads Draft 1 of his time-warped Paper 2 mock packed with classic tense traps from
   guide.ts; Tiempo (episode star), Acento, and Idiom sound the alarm; Profe Vega highlights
   Edexcel 4SP1 payoff; SUBJUNTIVO SQUAD Ep 6 Title Card with full 5-cast lineup. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = es11Director(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 24, fill: o.fill || 'rgba(15,23,42,0.95)', stroke: o.stroke || ES11.gold, sw: 3, color: o.color || '#FFFFFF' });
  };

  d.add('room', es11Room(d.bg));
  d.add('title', es11Title(d.bg, 'Ep 6: IGCSE Tense Mastery'), (t, g) => g.set(clamp((t - at('title')) / 1.6)));

  d.who('leo'); d.who('vega'); d.who('acento'); d.who('tiempo'); d.who('idiom');

  const loc = pill('Room S6 · IGCSE Spanish Studio · Edexcel 4SP1 · Singapore', { stroke: ES11.gold });

  /* Showpiece: Leo's Time-Warped Paper 2 Mock Draft 1 */
  const draftG = G(d.fg);
  E('rect', { x: -355, y: -248, width: 710, height: 496, rx: 22, fill: '#FFFDF5', stroke: '#991B1B', 'stroke-width': 6 }, draftG);
  E('rect', { x: -335, y: -228, width: 670, height: 50, rx: 12, fill: '#991B1B' }, draftG);
  T(draftG, 0, -195, 'LEO’S PAPER 2 MOCK DRAFT 1 (TIME-WARPED!)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const mkRow = (y, num, sp, hint, bg, bd, tx) => {
    const r = G(draftG); tr(r, 0, y);
    E('rect', { x: -325, y: -42, width: 650, height: 84, rx: 14, fill: bg, stroke: bd, 'stroke-width': 3 }, r);
    T(r, -305, -8, `${num}. ${sp}`, { size: 19, weight: 800, fill: '#0F172A' });
    T(r, -305, 22, hint, { size: 15.5, weight: 700, fill: tx, font: FB });
    const x = cross(r, 17, '#DC2626'); tr(x, 292, 0);
    return { r, x };
  };

  const r1 = mkRow(-118, 1, 'Ayer hablo, fuí, tuvó éxito, hico y dijieron.', 'Missing habló accent · illegal fuí/tuvó · hizo · dijeron!', '#FFE4E6', '#E11D48', '#9F1239');
  const r2 = mkRow(-22,  2, 'Mientras caminé al colegio, llovió.', 'Mientras needs Imperfect background (caminaba)!', '#EDE9FE', '#7C3AED', '#5B21B6');
  const r3 = mkRow(74,   3, 'He no visto… he estado jugando por 4 años.', 'Split haber + participle · literal English duration!', '#FEF3C7', '#D97706', '#92400E');
  const r4 = mkRow(170,  4, 'Teneré 17, haceré… después de comiendo sigo estudiar.', 'Regularised future stems · gerund after preposition!', '#E0F2FE', '#0284C7', '#075985');

  const alertStamp = es11Stamp(d.fg, '¡TENSE EMERGENCY!', '#EF4444');

  /* Profe Vega Edexcel 4SP1 Multiplier Card */
  const vegaCard = es11Card(d.fg,
    '**EDEXCEL 4SP1 — THE TENSE MULTIPLIER**\n**Paper 1 Listening:** Final stress separates **trabajo / trabajó / trabajará**\n**Paper 2 Q8:** One missing accent or bad stem loses an instant mark!\n**Paper 2 Q7 (130–150w) & Paper 3:** Past + Present + Future/Cond.\nplus idioms (**acabo de, solía, llevo…**) unlock **Grade 9**!',
    { w: 710, size: 22, tab: 'EDEXCEL IGCSE 4SP1', tabCol: '#0F766E', stroke: ES11.teal, boldFill: '#FFE45C' });

  /* Roadmap card */
  const roadCard = es11Card(d.fg,
    '**5 SCENES TO TENSE MASTERY**\n**1.** Preterite accents, **-car/-gar/-zar**, sandals & strong stems\n**2.** Imperfect (**SIV · WATERS**) vs Preterite (**video vs photo**)\n**3.** Perfect & Pluperfect (**haber + REVV MAC PHDD** glue)\n**4.** Simple Future & Conditional (**12 shared stems twin engine**)\n**5.** Grade-9 verbal idioms & **4-pillar Q7 essay blueprint**',
    { w: 710, size: 22, tab: 'EPISODE ROADMAP', tabCol: '#5B21B6', stroke: ES11.violet, boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 600, 355] })
    .shot(at('draft') - 0.05, { set: 'room', cast: { leo: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('tiempo') - 0.05, { conf: 'tiempo', cast: { tiempo: { x: 255, y: 450, s: 1.04, mood: 'shock', sweat: 1 } } })
    .shot(at('acento') - 0.05, { conf: 'acento', cast: { acento: { x: 255, y: 450, s: 1.02, mood: 'shock', sweat: 1 } } })
    .shot(at('idiom') - 0.05, { set: 'room', cast: { idiom: { x: 210, y: 470, s: 0.95, mood: 'annoyed' } } })
    .shot(at('vega') - 0.05, { set: 'room', cast: { vega: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('roadmap') - 0.05, { conf: 'leo', cast: { leo: { x: 255, y: 465, s: 1.02, mood: 'happy' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      leo:    { x: 185, y: 635, s: 0.44, mood: 'happy' },
      vega:   { x: 392, y: 635, s: 0.44, mood: 'happy' },
      tiempo: { x: 600, y: 630, s: 0.48, mood: 'smug' },
      acento: { x: 808, y: 635, s: 0.44, mood: 'happy' },
      idiom:  { x: 1015, y: 635, s: 0.44, mood: 'happy' },
    } });

  d.lower('leo', at('draft') + 0.1, 2.8);
  d.lower('tiempo', at('tiempo') + 0.1, 2.8);
  d.lower('acento', at('acento') + 0.1, 2.8);
  d.lower('idiom', at('idiom') + 0.1, 2.8);
  d.lower('vega', at('vega') + 0.1, 3.0);

  d.shake(at('tiempo') + 0.08, 10);
  d.shake(at('acento') + 0.08, 9);
  d.shake(at('idiom') + 0.10, 8);

  d.pop(loc, at('open') + 0.1, end('open') + 0.25, 600, 565);
  d.pop(vegaCard, at('vega') + 0.08, end('vega') + 0.2, 775, 375);
  d.pop(roadCard, at('roadmap') + 0.08, end('roadmap') + 0.2, 780, 380);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));

    const drVis = win(t, at('draft') - 0.05, end('idiom') + 0.22, 0.22);
    op(draftG, drVis);
    if (drVis > 0) {
      tr(draftG, 780, 412, 0.90);
      op(r2.x, P(t, mid('tiempo', 0.12), 0.24, pop));
      op(r4.x, P(t, mid('tiempo', 0.55), 0.24, pop));
      op(r1.x, P(t, mid('acento', 0.18), 0.24, pop));
      op(r3.x, P(t, mid('idiom', 0.18), 0.24, pop));
    }

    const stOn = t >= mid('idiom', 0.35) && t <= end('idiom') + 0.22;
    op(alertStamp, stOn ? 1 : 0);
    if (stOn) { tr(alertStamp, 705, 118, 0.68); alertStamp.set(P(t, mid('idiom', 0.35), 0.38, linear)); }
  };
});
