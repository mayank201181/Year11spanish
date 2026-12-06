/* Scene 4: Simple Future (hablaré) & Conditional (hablaría) (futurecond).
   Showpieces: Whole-Infinitive Dual Endings Table, Bespoke animated SVG Shared Future &
   Conditional Irregular Stems Twin Engine (all 12 stems powering both green Future and
   violet Conditional turbines), Near Future vs Simple Future vs Conditional 3-way guide,
   and worked tenemos tiempo / haré transformations. */
scene('futurecond', S => {
  const { at, end, mid } = S;
  const d = es11Director(S);

  d.add('stage', es11StageBg(d.bg));
  d.add('room', es11Room(d.bg));
  d.who('leo'); d.who('tiempo'); d.who('idiom'); d.who('vega');

  /* 1. Discovery puzzle ('discovery') */
  const discCmp = es11Compare(d.fg,
    { title: 'SIMPLE FUTURE (WILL)', col: ES11.good, body: '**hablar** + **é** → **hablaré**\n**comer** + **é** → **comeré**\n**vivir** + **é** → **viviré**\nSame endings for -ar, -er, -ir!' },
    { title: 'CONDITIONAL (WOULD)', col: ES11.violet, body: '**hablar** + **ía** → **hablaría**\n**comer** + **ía** → **comería**\n**vivir** + **ía** → **viviría**\nBolt onto the WHOLE infinitive!' },
    { w: 720 });

  /* 2. Endings Table ('endings') */
  const endG = G(d.fg);
  E('rect', { x: -360, y: -242, width: 720, height: 484, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES11.good, 'stroke-width': 4 }, endG);
  T(endG, 0, -198, 'WHOLE INFINITIVE + ONE SET OF ENDINGS!', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  T(endG, -278, -158, 'PERSON', { size: 17, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  T(endG, -68, -158, 'SIMPLE FUTURE (will)', { size: 17, weight: 800, anchor: 'middle', fill: ES11.good });
  T(endG, 188, -158, 'CONDITIONAL (would)', { size: 17, weight: 800, anchor: 'middle', fill: ES11.violet });
  E('line', { x1: -332, y1: -145, x2: 332, y2: -145, stroke: 'rgba(255,255,255,0.2)', 'stroke-width': 2 }, endG);

  const eRows = [
    ['yo', 'hablar**é**', 'hablar**ía**', false],
    ['tú', 'hablar**ás**', 'hablar**ías**', false],
    ['él / ella', 'hablar**á**', 'hablar**ía**', false],
    ['nosotros', 'hablar**emos** (NO ´!)', 'hablar**íamos**', true],
    ['vosotros', 'hablar**éis**', 'hablar**íais**', false],
    ['ellos / as', 'hablar**án**', 'hablar**ían**', false],
  ].map(([p, fu, co, hi], i) => {
    const r = G(endG); tr(r, 0, -112 + i * 43);
    if (hi) E('rect', { x: -332, y: -22, width: 664, height: 37, rx: 8, fill: 'rgba(245,183,49,0.18)', stroke: ES11.gold, 'stroke-width': 2 }, r);
    T(r, -278, 4, p, { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    T(r, -68, 4, fu, { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
    T(r, 188, 4, co, { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#C4B5FD', font: FB });
    return r;
  });

  const endNote = G(endG); tr(endNote, 0, 182);
  E('rect', { x: -332, y: -32, width: 664, height: 64, rx: 14, fill: 'rgba(56,189,248,0.15)', stroke: ES11.sky, 'stroke-width': 2.5 }, endNote);
  T(endNote, 0, -4, 'Future: accent ALL forms EXCEPT **nosotros** (**hablaremos, tendremos**)!', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(endNote, 0, 22, 'Conditional: ALL six wear **-ía-** (never chop -ar / -er / -ir first!)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', boldFill: '#C4B5FD', font: FB });

  /* 3. Showpiece: Shared Future & Conditional Irregular Stems Twin Engine ('engine') */
  const engG = G(d.fg);
  E('rect', { x: -366, y: -246, width: 732, height: 492, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES11.gold, 'stroke-width': 4 }, engG);
  T(engG, 0, -204, '12 SHARED IRREGULAR STEMS → TWIN TENSE ENGINE', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left engine core: 3 stem groups
  const coreG = G(engG); tr(coreG, -158, 12);
  E('rect', { x: -192, y: -196, width: 384, height: 392, rx: 16, fill: 'rgba(30,41,59,0.92)', stroke: ES11.teal, 'stroke-width': 3 }, coreG);
  T(coreG, 0, -162, 'SHARED STEMS (ALL END IN -R)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#5EEAD4' });

  const sGroups = [
    ['1. DROP -E- (5)', 'podr- · sabr- · habr-\nquerr- (double rr!) · cabr-', '#38BDF8', -100],
    ['2. CUSHION -D- (Ten-Pon-Sal-Ven-Val)', 'tendr- · pondr- · saldr-\nvendr- · valdr- (valdría la pena)', '#F5B731', 12],
    ['3. ULTRA-SHORT (2)', 'hacer → har- · decir → dir-\nCompounds: mantendr- · supondr-', '#FB7185', 124],
  ].map(([hd, bd, col, cy]) => {
    const b = G(coreG); tr(b, 0, cy);
    E('rect', { x: -176, y: -44, width: 352, height: 92, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, b);
    T(b, 0, -18, hd, { size: 14.5, weight: 800, anchor: 'middle', fill: col });
    bd.split('\n').forEach((ln, k) => T(b, 0, 8 + k * 23, ln, { size: 15.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB }));
    return b;
  });

  // Animated arrows into dual turbines
  const arrFu = arrow(engG, 36, -68, 96, -68, { color: ES11.good, width: 6 });
  const arrCo = arrow(engG, 36, 114, 96, 114, { color: ES11.violet, width: 6 });

  // Top right turbine: SIMPLE FUTURE
  const fuTurb = G(engG); tr(fuTurb, 224, -68);
  E('rect', { x: -124, y: -88, width: 248, height: 176, rx: 16, fill: 'rgba(34,197,94,0.16)', stroke: ES11.good, 'stroke-width': 3 }, fuTurb);
  T(fuTurb, 0, -54, '+ FUTURE (will)', { size: 20, weight: 800, anchor: 'middle', fill: ES11.good });
  T(fuTurb, 0, -20, '-é · -ás · -á', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(fuTurb, 0, 6, '-emos · -éis · -án', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(fuTurb, 0, 44, '**tendré · harás**', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', boldFill: '#FFE45C', font: FB });
  T(fuTurb, 0, 68, '**habrá · podré**', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', boldFill: '#FFE45C', font: FB });

  // Bottom right turbine: CONDITIONAL
  const coTurb = G(engG); tr(coTurb, 224, 114);
  E('rect', { x: -124, y: -86, width: 248, height: 172, rx: 16, fill: 'rgba(139,92,246,0.18)', stroke: ES11.violet, 'stroke-width': 3 }, coTurb);
  T(coTurb, 0, -52, '+ CONDITIONAL (would)', { size: 18, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  T(coTurb, 0, -18, '-ía · -ías · -ía', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(coTurb, 0, 8, '-íamos · -íais · -ían', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(coTurb, 0, 44, '**tendría · harías**', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', boldFill: '#FFE45C', font: FB });
  T(coTurb, 0, 68, '**habría · podría**', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', boldFill: '#FFE45C', font: FB });

  /* 4. Three-way Mix ('threeway') */
  const mixSteps = es11Steps(d.fg, 'MIX ALL 3 IN PAPER 2 Q7 & PAPER 3 SPEAKING', [
    ['Near Future', '**voy a estudiar / relajarme** (immediate)'],
    ['Simple Future', '**habrá sol y hará calor** · **dentro de 5 años**'],
    ['Conditional', '**¿Podría traerme…?** · **querría** ≠ **quería**'],
  ], { w: 730, stroke: ES11.gold });

  /* 5. Worked Transformations ('worked') */
  const workCard = es11Card(d.fg,
    '**WORKED FUTURE & CONDITIONAL CHECK**\n**1.** Rewrite **tenemos tiempo** (**tener → tendr-**):\n   • Simple Future: **tendremos tiempo** (**ZERO** accent on **nosotros**!)\n   • Conditional: **tendríamos tiempo** (written accent on **í**!)\n**2.** El verano que viene **haré** un curso de buceo.\n   (Short stem **har-** + **-é** — NEVER regularised **haceré**!)',
    { w: 720, size: 21, tab: 'WORKED EXAMPLES', tabCol: '#0F766E', stroke: ES11.teal, boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { leo: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('endings') - 0.05, { set: 'stage', cast: { tiempo: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('engine') - 0.05, { conf: 'tiempo', cast: { tiempo: { x: 255, y: 450, s: 1.04, mood: 'smug' } } })
    .shot(at('threeway') - 0.05, { set: 'stage', cast: { idiom: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { vega: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(discCmp, at('discovery') + 0.06, end('discovery') + 0.2, 775, 375);
  d.pop(endG, at('endings') + 0.06, end('endings') + 0.2, 775, 385);
  d.pop(engG, at('engine') + 0.06, end('engine') + 0.2, 780, 385);
  d.pop(mixSteps, at('threeway') + 0.06, end('threeway') + 0.2, 775, 375);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    eRows.forEach((r, i) => op(r, P(t, mid('endings', 0.05 + i * 0.08), 0.2, pop)));
    op(endNote, P(t, mid('endings', 0.55), 0.25, pop));

    sGroups.forEach((b, i) => op(b, P(t, mid('engine', 0.06 + i * 0.22), 0.24, pop)));
    arrFu.set(P(t, mid('engine', 0.35), 0.5, ease));
    arrCo.set(P(t, mid('engine', 0.55), 0.5, ease));
    op(fuTurb, P(t, mid('engine', 0.42), 0.26, pop));
    op(coTurb, P(t, mid('engine', 0.62), 0.26, pop));

    mixSteps.step(1 + 2 * P(t, at('threeway') + 0.2, Math.max(1, end('threeway') - at('threeway') - 0.8), linear));
  };
});
