/* Scene 1: Climate threats & gender traps (climate).
   Showpieces:
   - Bespoke Visual 1: IGCSE Gender Radar — Masculine '-ma' Trap Alert (el problema /
     el clima / el planeta) vs Feminine Stressed 'a-' (el agua limpia / mucha hambre)
   - Core 8-Tile Climate & Pollution Lexicon Grid
   - Cause → Mechanism → Consequence Band-5 Chain
   - Worked Paper 2 Q8 Agreement & Mini-Adjective Lock Strategy. */
scene('climate', S => {
  const { at, end, mid } = S;
  const d = es11Director(S);

  d.add('stage', es11StageBg(d.bg));
  d.add('room', es11Room(d.bg));
  d.who('vega'); d.who('acento'); d.who('idiom'); d.who('tiempo'); d.who('leo');

  /* 1. Discovery puzzle ('discovery') */
  const discCmp = es11Compare(d.fg,
    { title: 'LEO’S DRAFT — 3 TRAPS ✗', col: ES11.bad, body: '**La problema** más grande\nde **nuestra planeta**\nes **la agua contaminado**.\n\nEvery noun sets a gender trap!' },
    { title: 'GRADE-9 FIX — SPOTLESS ✓', col: ES11.good, body: '**El problema** más grande\nde **nuestro planeta**\nes **el agua contaminada**.\n\nMasc. -ma/planeta · Fem. agua!' },
    { w: 726 });

  /* 2 & 3. BESPOKE VISUAL 1: Masculine -MA Trap Alert Radar vs Stressed A- Feminines ('malrule' & 'aguarule') */
  const radarG = G(d.fg);
  E('rect', { x: -356, y: -244, width: 712, height: 488, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES11.gold, 'stroke-width': 4 }, radarG);
  T(radarG, 0, -200, 'IGCSE GENDER RADAR: -MA TRAP ALERT vs STRESSED A-', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Mini animated radar dial top-center
  const dial = G(radarG); tr(dial, 0, -142);
  E('circle', { r: 30, fill: '#0F172A', stroke: ES11.teal, 'stroke-width': 2.5 }, dial);
  E('circle', { r: 19, fill: 'none', stroke: 'rgba(20,184,166,0.35)', 'stroke-width': 1.5 }, dial);
  const sweep = E('line', { x1: 0, y1: 0, x2: 0, y2: -26, stroke: '#56D69B', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, dial);
  E('circle', { r: 4, fill: '#FFE45C' }, dial);

  // Left Shield: Masculine -ma & planeta
  const mascBox = G(radarG); tr(mascBox, -172, 26);
  E('rect', { x: -162, y: -148, width: 324, height: 302, rx: 18, fill: 'rgba(30,58,138,0.42)', stroke: ES11.sky, 'stroke-width': 3.5 }, mascBox);
  E('rect', { x: -146, y: -134, width: 292, height: 38, rx: 10, fill: '#1D4ED8' }, mascBox);
  T(mascBox, 0, -108, '1. MASCULINE (-MA & PLANETA)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(mascBox, 0, -68, '**el problema · el clima · el planeta**', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#38BDF8', font: FB });
  T(mascBox, 0, -38, 'el sistema · el ecosistema · el tema', { size: 16, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(mascBox, 0, -12, 'el programa · el idioma · el mapa', { size: 16, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  E('rect', { x: -148, y: 12, width: 296, height: 64, rx: 12, fill: 'rgba(56,189,248,0.16)', stroke: '#38BDF8', 'stroke-width': 2 }, mascBox);
  T(mascBox, 0, 36, 'Adjective = MASCULINE (-o)', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(mascBox, 0, 60, '**un problema serio · nuestro planeta**', { size: 14, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#7DD3FC', font: FB });
  E('rect', { x: -148, y: 90, width: 296, height: 48, rx: 10, fill: 'rgba(245,183,49,0.18)', stroke: ES11.gold, 'stroke-width': 2 }, mascBox);
  T(mascBox, 0, 120, 'Hook: «EL Planeta tie-MA!»', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Right Shield: Feminine stressed a- / ha-
  const femBox = G(radarG); tr(femBox, 172, 26);
  E('rect', { x: -162, y: -148, width: 324, height: 302, rx: 18, fill: 'rgba(131,24,67,0.42)', stroke: ES11.accent, 'stroke-width': 3.5 }, femBox);
  E('rect', { x: -146, y: -134, width: 292, height: 38, rx: 10, fill: '#BE185D' }, femBox);
  T(femBox, 0, -108, '2. FEMININE (STRESSED A-/HA-)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(femBox, 0, -68, '**el agua · el hambre · el área**', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FDA4AF', font: FB });
  T(femBox, 0, -38, 'Singular la/una → el/un ONLY', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });
  T(femBox, 0, -12, 'for smooth sound (euphony)!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  E('rect', { x: -148, y: 12, width: 296, height: 64, rx: 12, fill: 'rgba(251,113,133,0.16)', stroke: '#FB7185', 'stroke-width': 2 }, femBox);
  T(femBox, 0, 36, 'Adjective = FEMININE (-a)!', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(femBox, 0, 60, '**el agua limpia · un área protegida**', { size: 14, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FDA4AF', font: FB });
  E('rect', { x: -148, y: 90, width: 296, height: 48, rx: 10, fill: 'rgba(255,255,255,0.08)', stroke: '#FDA4AF', 'stroke-width': 2 }, femBox);
  T(femBox, 0, 120, '**las aguas sucias · mucha hambre**', { size: 14, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  const trapBanner = chip(radarG, 'ALERT: LOOK PAST THE FINAL -A!', { size: 19, fill: '#991B1B', stroke: '#FFE45C', sw: 2.5, color: '#FFE45C' });
  tr(trapBanner, 0, 212);

  /* 4. Core Climate & Pollution 8-Tile Lexicon Grid ('lexicon') */
  const lexG = G(d.fg);
  E('rect', { x: -356, y: -236, width: 712, height: 472, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES11.teal, 'stroke-width': 4 }, lexG);
  T(lexG, 0, -194, 'CORE 4SP1 CLIMATE & POLLUTION LEXICON', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const lexTiles = [
    ['el cambio climático', 'combatir / frenar climate change', ES11.sky],
    ['el calentamiento global', 'provoca el deshielo de los polos', ES11.accent],
    ['el efecto invernadero', 'los gases de efecto invernadero', ES11.gold],
    ['la capa de ozono', 'dañar / destruir the ozone layer', ES11.violet],
    ['la huella de carbono', 'reducir nuestra carbon footprint', ES11.teal],
    ['la deforestación', 'tala de árboles en la selva tropical', ES11.good],
    ['la sequía / inundaciones', 'sufrir droughts & floods', '#F97316'],
    ['los combustibles fósiles', 'quemar petróleo, gas y carbón', '#EF4444'],
  ].map(([sp, sub, col], i) => {
    const colIdx = i % 2, rowIdx = Math.floor(i / 2);
    const r = G(lexG); tr(r, colIdx === 0 ? -172 : 172, -124 + rowIdx * 92);
    E('rect', { x: -160, y: -36, width: 320, height: 74, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -142, -5, sp, { size: 18.5, weight: 800, fill: '#FFFFFF' });
    T(r, -142, 20, sub, { size: 14.5, weight: 600, fill: '#CBD5E1', font: FB });
    return r;
  });

  /* 5. Cause → Mechanism → Consequence Band-5 Chain ('chain') */
  const chainG = G(d.fg);
  E('rect', { x: -356, y: -222, width: 712, height: 444, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES11.violet, 'stroke-width': 4 }, chainG);
  T(chainG, 0, -176, 'BAND-5 CAUSE-AND-EFFECT CHAIN', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const mkStage = (y, tag, sp, col) => {
    const r = G(chainG); tr(r, 0, y);
    E('rect', { x: -322, y: -42, width: 644, height: 84, rx: 16, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, r);
    const tg = chip(r, tag, { size: 17, fill: col, color: '#0F172A', w: 160, h: 36 }); tr(tg, -228, 0);
    const lns = es11Wrap(sp, 18.5, 430, FB, 700);
    lns.forEach((l, k) => T(r, -134, (lns.length === 1 ? 6 : -6 + k * 25), l, { size: 18.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB }));
    return r;
  };
  const ch1 = mkStage(-92, 'CAUSE', '**El uso excesivo de combustibles fósiles** (petróleo, gas, carbón)', ES11.gold);
  const ch2 = mkStage(26,  'MECHANISM', '**aumenta el efecto invernadero**, lo que **provoca**…', ES11.accent);
  const ch3 = mkStage(144, 'CONSEQUENCE', '**sequías extremas**, **amenaza** vidas y **destruye la biodiversidad**!', ES11.teal);
  const arr12 = arrow(chainG, 0, -48, 0, -18, { color: '#FFE45C', width: 5 });
  const arr23 = arrow(chainG, 0, 70, 0, 100, { color: '#FB7185', width: 5 });

  /* 6. Worked Paper 2 Q8 Example ('worked') */
  const workCard = es11Card(d.fg,
    '**WORKED PAPER 2 Q8 CHAIN**\n“Climate change is a very serious problem because it pollutes clean water.”\n\n**1.** Climate change → **el cambio climático** (masc.)\n**2.** Very serious problem → **un problema muy grave** (masc. -ma!)\n**3.** Clean water → **el agua limpia** (fem.!) · Polluted → **el agua contaminada**',
    { w: 714, size: 21.5, tab: 'WORKED EXAMPLE', tabCol: '#0F766E', stroke: ES11.good, boldFill: '#FFE45C' });

  /* 7. Strategy Mini-Adjective Lock ('strategy') */
  const stratCard = es11Card(d.fg,
    '**MINI-ADJECTIVE LOCK STRATEGY**\nGlue every deceptive noun to an adjective partner:\n• **el problema serio**  ·  **el clima extremo**\n• **el planeta entero**  ·  **el agua limpia**\nYour ear rejects **la problema** and **el agua contaminado** instantly!',
    { w: 700, size: 23, tab: 'EXAM HACK', tabCol: '#B45309', stroke: ES11.gold, boldFill: '#FFE45C' });
  const okStamp = es11Stamp(d.fg, '¡SIN ERRORES!', '#22C55E');

  /* Shots */
  d.shot(0, { set: 'stage', cast: { vega: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('malrule') - 0.05, { conf: 'acento', cast: { acento: { x: 255, y: 450, s: 1.02, mood: 'shock' } } })
    .shot(at('aguarule') - 0.05, { conf: 'acento', cast: { acento: { x: 255, y: 450, s: 1.02, mood: 'smug' } } })
    .shot(at('lexicon') - 0.05, { set: 'stage', cast: { idiom: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('chain') - 0.05, { set: 'stage', cast: { tiempo: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { vega: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('strategy') - 0.05, { set: 'room', cast: { leo: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(discCmp, at('discovery') + 0.06, end('discovery') + 0.2, 775, 375);
  d.pop(radarG, at('malrule') + 0.06, end('aguarule') + 0.2, 778, 385);
  d.pop(lexG, at('lexicon') + 0.06, end('lexicon') + 0.2, 775, 384);
  d.pop(chainG, at('chain') + 0.06, end('chain') + 0.2, 775, 382);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.2, 775, 375);
  d.pop(stratCard, at('strategy') + 0.06, end('strategy') + 0.25, 775, 338);

  return t => {
    d.upd(t);

    // Radar sweep + shield focus between malrule (left) and aguarule (right)
    const onAgua = t >= at('aguarule') - 0.05;
    if (!S.reduce) tr(sweep, 0, 0, 1, (t * 110) % 360);
    op(mascBox, onAgua ? 0.45 : 1);
    op(femBox, onAgua ? 1 : 0.35);

    // Sequential climate tiles
    lexTiles.forEach((tile, i) => op(tile, P(t, mid('lexicon', 0.03 + i * 0.08), 0.22, pop)));

    // Cause-effect chain reveal
    op(ch1, P(t, at('chain') + 0.15, 0.3, pop));
    arr12.set(P(t, mid('chain', 0.28), 0.35, linear));
    op(ch2, P(t, mid('chain', 0.35), 0.3, pop));
    arr23.set(P(t, mid('chain', 0.58), 0.35, linear));
    op(ch3, P(t, mid('chain', 0.65), 0.3, pop));

    // Stamp on strategy
    const stOn = t >= mid('strategy', 0.45);
    op(okStamp, stOn ? 1 : 0);
    if (stOn) { tr(okStamp, 775, 582, 0.84); okStamp.set(P(t, mid('strategy', 0.45), 0.38, linear)); }
  };
});
