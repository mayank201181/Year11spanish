/* Scene 0: Cold open (no card). Room S6 (IGCSE Spanish Studio, Edexcel 4SP1, Singapore).
   Season Finale! Leo retires his all-present-tense drafts with a Grade-9 mock essay packed
   with classic guide.ts traps; Acento (shining star) and Idiom (co-star) flag every error;
   Tiempo salutes Leo's ambition; Profe Vega frames Grade 7 -> Grade 9 in Edexcel 4SP1;
   SUBJUNTIVO SQUAD Ep 7 Season Finale Title Card with full 5-cast lineup. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = es11Director(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 23, fill: o.fill || 'rgba(15,23,42,0.95)', stroke: o.stroke || ES11.gold, sw: 3, color: o.color || '#FFFFFF' });
  };

  d.add('room', es11Room(d.bg));
  d.add('title', es11Title(d.bg, 'Season Finale · Ep 7: Grade-9 Structures'), (t, g) => g.set(clamp((t - at('title')) / 1.6)));

  d.who('leo'); d.who('vega'); d.who('acento'); d.who('tiempo'); d.who('idiom');

  /* Location chip */
  const loc = pill('Room S6 · IGCSE Spanish Studio · Season Finale · Edexcel 4SP1', { stroke: ES11.gold });

  /* Showpiece: Leo's Final Mock Essay (Draft 1 Disaster Card) */
  const draftG = G(d.fg);
  E('rect', { x: -350, y: -245, width: 700, height: 490, rx: 22, fill: '#FFFDF5', stroke: '#991B1B', 'stroke-width': 6 }, draftG);
  E('rect', { x: -330, y: -225, width: 660, height: 52, rx: 12, fill: '#991B1B' }, draftG);
  T(draftG, 0, -190, 'LEO’S GRADE-9 FINAL MOCK (DRAFT 1)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const mkRow = (y, num, sp, hint, bg, bd, tx) => {
    const r = G(draftG); tr(r, 0, y);
    E('rect', { x: -320, y: -42, width: 640, height: 84, rx: 14, fill: bg, stroke: bd, 'stroke-width': 3 }, r);
    T(r, -300, -8, `${num}. ${sp}`, { size: 17, weight: 800, fill: '#0F172A' });
    T(r, -300, 22, hint, { size: 15.5, weight: 700, fill: tx, font: FB });
    const x = cross(r, 17, '#DC2626'); tr(x, 288, 0);
    return { r, x };
  };

  const r1 = mkRow(-116, 1, 'Creo que el examen sea fácil; no creo que es verdad.', 'Flipped certainty (indicative) & doubt (subjunctive)!', '#FEF3C7', '#D97706', '#92400E');
  const r2 = mkRow(-20,  2, 'Cuando tendré dieciocho años, iré a la universidad.', 'NEVER future tense right after future cuando!', '#EDE9FE', '#7C3AED', '#5B21B6');
  const r3 = mkRow(76,   3, 'Si tendría más dinero, viajaría por Latinoamérica.', 'NEVER conditional (-ía) right after conditional si!', '#FFE4E6', '#E11D48', '#9F1239');
  const r4 = mkRow(172,  4, 'Gracias para… · Busco para… · Sé cómo nadar · Le lo di.', 'por not para · no prep · drop cómo · se lo not le lo!', '#E0F2FE', '#0284C7', '#075985');

  const alertStamp = es11Stamp(d.fg, '¡MOOD ALERT!', '#EF4444');

  /* Tiempo salute card */
  const tiemCard = es11Card(d.fg,
    '**PRESENT-TENSE PANIC OFFICIALLY RETIRED!**\nLeo finally stepped up to Grade-9 grammar!\nNow let’s wire the **subjunctive mood**, **si clauses**,\n**por vs para**, and **se lo** with 100% precision.',
    { w: 690, size: 24, tab: 'SEASON FINALE MISSION', tabCol: '#6D28D9', stroke: ES11.violet, boldFill: '#FFE45C' });

  /* Profe Vega Edexcel 4SP1 Grade 7 -> Grade 9 Card */
  const vegaCard = es11Card(d.fg,
    '**GRADE 7 → UNMISTAKABLE GRADE 9 (EDEXCEL 4SP1)**\nExaminers hunt for **mood control** & **precision**:\n• **Paper 2 Q8:** Verb & mood manipulation gaps\n• **Paper 2 Q7:** 130–150 word extended writing\n• **Paper 3 Speaking:** Spontaneous follow-up frames',
    { w: 695, size: 23, tab: 'EDEXCEL IGCSE 4SP1', tabCol: '#0F766E', stroke: ES11.teal, boldFill: '#FFE45C' });

  /* Roadmap card */
  const roadCard = es11Card(d.fg,
    '**5 GRADE-9 BREAKTHROUGHS (FINALE ROADMAP)**\n**1.** Present Subjunctive: **Yo-Flip** & **DISHES**\n**2.** **WEIRDO** triggers, **¡Ojalá!** & Certainty vs Doubt\n**3.** Future **cuando**, **ESCAPA** & **aunque**\n**4.** Imperfect Subjunctive & **Si tuviera… haría…**\n**5.** **Por / Para**, confusable verbs & **se lo** pronouns',
    { w: 700, size: 22.5, tab: 'EPISODE ROADMAP', tabCol: '#B45309', stroke: ES11.gold, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cam: [1, 1.05, 600, 355] })
    .shot(at('draft') - 0.05, { set: 'room', cast: { leo: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('acento') - 0.05, { conf: 'acento', cast: { acento: { x: 255, y: 450, s: 1.02, mood: 'shock', sweat: 1 } } })
    .shot(at('idiom') - 0.05, { conf: 'idiom', cast: { idiom: { x: 255, y: 450, s: 1.02, mood: 'annoyed', sweat: 1 } } })
    .shot(at('tiempo') - 0.05, { set: 'room', cast: { tiempo: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('vega') - 0.05, { set: 'room', cast: { vega: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('roadmap') - 0.05, { conf: 'leo', cast: { leo: { x: 255, y: 465, s: 1.02, mood: 'happy' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      leo:    { x: 185, y: 635, s: 0.44, mood: 'happy' },
      vega:   { x: 392, y: 635, s: 0.44, mood: 'happy' },
      acento: { x: 600, y: 635, s: 0.44, mood: 'smug' },
      tiempo: { x: 808, y: 635, s: 0.44, mood: 'happy' },
      idiom:  { x: 1015, y: 635, s: 0.44, mood: 'smug' },
    } });

  d.lower('leo', at('draft') + 0.1, 2.8);
  d.lower('acento', at('acento') + 0.1, 2.8);
  d.lower('idiom', at('idiom') + 0.1, 2.8);
  d.lower('tiempo', at('tiempo') + 0.1, 2.8);
  d.lower('vega', at('vega') + 0.1, 3.0);

  d.shake(at('acento') + 0.08, 9);
  d.shake(at('idiom') + 0.08, 9);

  d.pop(loc, at('open') + 0.1, end('open') + 0.25, 600, 565);
  d.pop(tiemCard, at('tiempo') + 0.08, end('tiempo') + 0.2, 775, 370);
  d.pop(vegaCard, at('vega') + 0.08, end('vega') + 0.2, 775, 370);
  d.pop(roadCard, at('roadmap') + 0.08, end('roadmap') + 0.2, 780, 380);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));

    const drVis = win(t, at('draft') - 0.05, end('idiom') + 0.22, 0.22);
    op(draftG, drVis);
    if (drVis > 0) {
      tr(draftG, 780, 412, 0.90);
      op(r1.x, P(t, mid('acento', 0.15), 0.22, pop));
      op(r2.x, P(t, mid('acento', 0.45), 0.22, pop));
      op(r3.x, P(t, mid('acento', 0.72), 0.22, pop));
      op(r4.x, P(t, mid('idiom', 0.28), 0.22, pop));
    }

    const stOn = t >= mid('idiom', 0.42) && t <= end('idiom') + 0.22;
    op(alertStamp, stOn ? 1 : 0);
    if (stOn) { tr(alertStamp, 720, 120, 0.68); alertStamp.set(P(t, mid('idiom', 0.42), 0.36, linear)); }
  };
});
