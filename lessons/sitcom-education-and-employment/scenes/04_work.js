/* Scene 4: Part-time jobs & narrating work experience (work).
   Showpieces: Vet-Clinic Discovery Card, Bespoke animated SVG Preterite vs Imperfect
   Work Experience Filmstrip, Part-Time Jobs & Spend/Save Trio Board, Personal 'a'
   Compare Card, Preterite Verdict 'fue' & State-Verb Flips, & Worked Gap-Fill. */
scene('work', S => {
  const { at, end, mid } = S;
  const d = es11Director(S);

  d.add('stage', es11StageBg(d.bg));
  d.add('room', es11Room(d.bg));
  d.who('leo'); d.who('tiempo'); d.who('idiom'); d.who('acento'); d.who('vega');

  /* 1. Discovery Vet-Clinic Work Experience ('discovery') */
  const discCard = es11Card(d.fg,
    '**LAS PRÁCTICAS LABORALES — TWO PAST TENSES**\n“El año pasado **hice** prácticas en una clínica veterinaria.\nMi jefa **era** simpática y **trabajaba** seis horas al día,\npero el último día **ocurrió** algo inolvidable: **ayudé** en una operación.”\n\n• **era, trabajaba** = Imperfect (scenery & routine)\n• **hice, ocurrió, ayudé** = Preterite (completed plot events!)',
    { w: 715, size: 21, tab: 'TWO PAST TENSES', tabCol: '#7C3AED', stroke: ES11.violet, boldFill: '#FFE45C' });

  /* 2. Showpiece: Bespoke animated SVG Preterite vs Imperfect Filmstrip ('filmstrip') */
  const filmG = G(d.fg);
  E('rect', { x: -355, y: -245, width: 710, height: 490, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES11.gold, 'stroke-width': 4 }, filmG);
  T(filmG, 0, -204, 'LAS PRÁCTICAS LABORALES — TWO-TENSE FILMSTRIP', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top Track: IMPERFECT wavy backdrop ribbon
  E('rect', { x: -330, y: -168, width: 660, height: 148, rx: 16, fill: 'rgba(56,189,248,0.14)', stroke: ES11.sky, 'stroke-width': 3, 'stroke-dasharray': '7 4' }, filmG);
  T(filmG, -308, -138, 'IMPERFECT = Ongoing Backdrop, Traits & Routine (-aba / -ía, era, iba)', { size: 17, weight: 800, fill: ES11.sky });
  const wavePath = E('path', { d: '', fill: 'none', stroke: ES11.sky, 'stroke-width': 4, opacity: 0.7 }, filmG);
  T(filmG, 0, -80, '**La oficina estaba en el centro · Eran acogedores**', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(filmG, 0, -48, '**Empezaba a las nueve · Al principio tenía miedo**', { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#7DD3FC', font: FB });

  // Bottom Track: PRETERITE filmstrip with sprocket holes + 3 crisp snapshot frames
  E('rect', { x: -330, y: 2, width: 660, height: 214, rx: 16, fill: 'rgba(244,63,94,0.13)', stroke: ES11.accent, 'stroke-width': 3 }, filmG);
  T(filmG, -308, 32, 'PRETERITE = Single Completed Actions, Bounded Period & Verdict', { size: 17, weight: 800, fill: ES11.accent });

  // Filmstrip sprocket holes
  for (let i = 0; i < 12; i++) {
    E('rect', { x: -312 + i * 54, y: 46, width: 22, height: 10, rx: 3, fill: '#475569' }, filmG);
    E('rect', { x: -312 + i * 54, y: 196, width: 22, height: 10, rx: 3, fill: '#475569' }, filmG);
  }

  const snaps = [
    ['DÍA 1', '**Hice prácticas**\ndurante una semana.\n**Conocí** al director.', '#F43F5E'],
    ['TAREAS', '**Escribí** informes,\n**atendí a** los clientes\ny **resolví** dudas.', '#F59E0B'],
    ['VERDICT', '**Aprendí** muchísimo\ny **¡fue inolvidable!**\n(**fue**, NOT era!)', '#22C55E'],
  ].map(([hd, bd, col], i) => {
    const f = G(filmG); tr(f, -214 + i * 214, 126);
    E('rect', { x: -96, y: -58, width: 192, height: 118, rx: 12, fill: 'rgba(15,23,42,0.9)', stroke: col, 'stroke-width': 2.5 }, f);
    T(f, 0, -34, hd, { size: 16, weight: 800, anchor: 'middle', fill: col });
    bd.split('\n').forEach((ln, k) => T(f, 0, -8 + k * 24, ln, { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB }));
    return f;
  });

  /* 3. Custom SVG Part-Time Jobs & Spend/Save Trio Board ('parttime') */
  const ptG = G(d.fg);
  E('rect', { x: -355, y: -245, width: 710, height: 490, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES11.gold, 'stroke-width': 4 }, ptG);
  T(ptG, 0, -204, 'PART-TIME JOBS (A TIEMPO PARCIAL) & MONEY TRIO', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top strip: trabajar de + bare noun
  E('rect', { x: -328, y: -174, width: 656, height: 92, rx: 14, fill: 'rgba(245,183,49,0.15)', stroke: ES11.gold, 'stroke-width': 2.5 }, ptG);
  T(ptG, 0, -142, '**trabajar de** + BARE job noun (NO un/una! NEVER “como una camarera”)', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(ptG, 0, -108, '**de camarero / socorrista** · **hacer de canguro** · **repartir periódicos**', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  // Middle Pros vs Cons
  E('rect', { x: -328, y: -64, width: 318, height: 158, rx: 14, fill: 'rgba(34,197,94,0.14)', stroke: ES11.good, 'stroke-width': 2.5 }, ptG);
  T(ptG, -169, -32, 'PROS (VENTAJAS)', { size: 18, weight: 800, anchor: 'middle', fill: ES11.good });
  ['• ganar mi propio dinero', '• ahorrar para el futuro', '• adquirir experiencia laboral', '• ser más independiente'].forEach((s, i) =>
    T(ptG, -310, 0 + i * 26, s, { size: 15.5, weight: 700, fill: '#F8FAFC', font: FB }));

  E('rect', { x: 10, y: -64, width: 318, height: 158, rx: 14, fill: 'rgba(255,107,107,0.14)', stroke: ES11.bad, 'stroke-width': 2.5 }, ptG);
  T(ptG, 169, -32, 'CONS (DESVENTAJAS)', { size: 18, weight: 800, anchor: 'middle', fill: ES11.bad });
  ['• a veces está mal pagado', '• puede ser agotador', '• me quita tiempo para repasar', '• horarios difíciles los sábados'].forEach((s, i) =>
    T(ptG, 28, 0 + i * 26, s, { size: 15.5, weight: 700, fill: '#F8FAFC', font: FB }));

  // Bottom Spend/Save Trio
  const trio = [
    ['pasar tiempo', 'spend TIME', ES11.sky],
    ['gastar dinero', 'spend MONEY', ES11.accent],
    ['ahorrar dinero', 'SAVE money', ES11.good],
  ].map(([sp, en, col], i) => {
    const b = G(ptG); tr(b, -220 + i * 220, 164);
    E('rect', { x: -102, y: -44, width: 204, height: 88, rx: 14, fill: 'rgba(255,255,255,0.07)', stroke: col, 'stroke-width': 3 }, b);
    T(b, 0, -8, sp, { size: 19, weight: 800, anchor: 'middle', fill: col });
    T(b, 0, 22, en, { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
    return b;
  });

  /* 4. Personal 'a' Spotlight ('personala') */
  const persCmp = es11Compare(d.fg,
    { title: 'PEOPLE → PERSONAL “A” ✓', col: ES11.good, body: '**Atendí a los clientes.**\n**Ayudé a los niños / pacientes.**\n**Conocí al jefe.** (**a + el = al**)\n\nDirect object is a person → add **a**!' },
    { title: 'THINGS → ZERO “A” ✓', col: ES11.gold, body: '**Archivé los documentos.**\n**Escribí informes.**\n**Contesté correos.**\n\nInanimate objects → NO personal **a**!' },
    { w: 730 });

  /* 5. Closing Verdict 'fue' + Preterite State Verbs ('verdict') */
  const verdCard = es11Card(d.fg,
    '**CLOSING VERDICT + PRETERITE STATE-VERB FLIPS**\n• Overall verdict on a finished placement → ALWAYS **fue** (NOT **era**!):\n  **En conjunto, fue una experiencia enriquecedora e inolvidable.**\n\n• State verbs snap to the moment they began in Preterite:\n  **conocí** = met (vs conocía = knew) · **supe** = found out · **pude** = managed to',
    { w: 715, size: 21, tab: 'ASPECT MASTERY', tabCol: '#7C3AED', stroke: ES11.violet, boldFill: '#FFE45C' });

  /* 6. Worked Gap-Fill ('worked') */
  const workCard = es11Card(d.fg,
    '**WORKED PAPER 2 GAP-FILL — PRETERITE vs IMPERFECT**\n**El mes pasado (1) _____ prácticas en un hotel donde el gerente (2) _____ muy comprensivo.**\n• (1) Bounded completed event → Preterite: **hice**\n• (2) Ongoing character trait → Imperfect: **era**\n\n**Durante mis prácticas en el periódico, _____ a escribir artículos.**\n• Bounded completed period → **aprendí** (keep the accent on **-í**!)',
    { w: 715, size: 20.5, tab: 'WORKED EXAMPLE', tabCol: '#0F766E', stroke: ES11.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { leo: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('filmstrip') - 0.05, { set: 'stage', cast: { tiempo: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('parttime') - 0.05, { set: 'stage', cast: { idiom: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('personala') - 0.05, { conf: 'acento', cast: { acento: { x: 255, y: 450, s: 1.02, mood: 'shock' } } })
    .shot(at('verdict') - 0.05, { set: 'stage', cast: { tiempo: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { vega: { x: 205, y: 495, s: 0.94, mood: 'smug' } } });

  d.pop(discCard, at('discovery') + 0.06, end('discovery') + 0.2, 775, 375);
  d.pop(filmG, at('filmstrip') + 0.06, end('filmstrip') + 0.2, 775, 385);
  d.pop(ptG, at('parttime') + 0.06, end('parttime') + 0.2, 775, 385);
  d.pop(persCmp, at('personala') + 0.06, end('personala') + 0.2, 780, 375);
  d.pop(verdCard, at('verdict') + 0.06, end('verdict') + 0.2, 775, 375);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.25, 775, 378);

  return t => {
    d.upd(t);
    // Animated scrolling sine wave inside Imperfect backdrop track
    const ph = S.reduce ? 0 : t * 2.4;
    let wd = 'M-304,-114';
    for (let x = -304; x <= 304; x += 16) {
      const y = -114 + Math.sin(x * 0.045 + ph) * 7;
      wd += ` L${x},${y.toFixed(1)}`;
    }
    attr(wavePath, 'd', wd);

    snaps.forEach((f, i) => op(f, P(t, mid('filmstrip', 0.30 + i * 0.14), 0.24, pop)));
    trio.forEach((b, i) => op(b, P(t, mid('parttime', 0.42 + i * 0.09), 0.22, pop)));
  };
});
