/* Scene 1: Regions, towns & comparisons (regions).
   Showpieces: SER vs ESTAR Map-Pin Board, custom SVG Animated Compass & Urban Geography
   Map (Singapore vs Spain contrast), Town Pros & Cons Evaluation Balance Scale
   (comparisons + Lo mejor / Lo peor), Valencia Worked Gap, and Personal 'a' Trap. */
scene('regions', S => {
  const { at, end, mid } = S;
  const d = es11Director(S);

  d.add('stage', es11StageBg(d.bg));
  d.add('room', es11Room(d.bg));
  d.who('vega'); d.who('tiempo'); d.who('acento'); d.who('idiom'); d.who('leo');

  /* 1. Discovery puzzle ('discovery') */
  const discCmp = es11Compare(d.fg,
    { title: 'LINE 1 — FULL MARKS ✓', col: ES11.good, body: '**Sevilla es una ciudad histórica**\n(inherent character → **ser**)\n\n**y está en el sur de España.**\n(map location → **estar**)' },
    { title: 'LINE 2 — SWAPPED ✗', col: ES11.bad, body: '**Sevilla es en el sur**\n(NEVER **ser** for map position!)\n\n**y está una ciudad histórica.**\n(NEVER **estar** for identity!)' },
    { w: 730 });

  /* 2. SER vs ESTAR Rule + Map-Pin Stamp ('serestar') */
  const serCard = es11Card(d.fg,
    '**SER (DOCTOR) vs ESTAR (PLACE)**\n**Ser** (**es**, Latin **esse**): identity & permanent traits\n→ **Es una metrópoli moderna, cosmopolita y segura.**\n**Estar** (**está**, Latin **stare**): map location & states\n→ **Está situada en la costa** / **Hoy está llena de turistas.**\nAlso **encontrarse**: **Se encuentra en el sur.**',
    { w: 710, size: 22, tab: 'MAP-PIN TEST', tabCol: '#7C3AED', stroke: ES11.violet, boldFill: '#FFE45C' });
  const pinStamp = es11Stamp(d.fg, 'MAP PIN = ESTAR!', '#F5B731');

  /* 3. Agreement + subtle es vs está contrast ('agreement') */
  const agrCard = es11Card(d.fg,
    '**AGREE SITUADO/A/OS/AS + SUBTLE CONTRAST**\n• **el pueblo está situado**  ·  **la ciudad está situada**\n• **las islas están situadas**  ·  Existence: **hay / había**\n\n**Mi barrio es tranquilo** = peaceful by nature\n**Hoy mi barrio está tranquilo** = unusually quiet right now!',
    { w: 710, size: 23, tab: 'AGREEMENT & NUANCE', tabCol: '#B91C1C', stroke: ES11.accent, boldFill: '#FFE45C' });

  /* 4. Showpiece: Custom SVG Animated Compass & Urban Geography Map ('compass') */
  const compG = G(d.fg);
  E('rect', { x: -355, y: -242, width: 710, height: 484, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES11.gold, 'stroke-width': 4 }, compG);
  T(compG, 0, -198, 'COMPASS POINTS & URBAN GEOGRAPHY', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Compass Rose
  const rose = G(compG); tr(rose, -198, -16);
  E('circle', { r: 84, fill: '#1E293B', stroke: ES11.sky, 'stroke-width': 3.5 }, rose);
  E('circle', { r: 70, fill: 'none', stroke: 'rgba(56,189,248,0.3)', 'stroke-width': 2, 'stroke-dasharray': '5 5' }, rose);
  E('line', { x1: 0, y1: -74, x2: 0, y2: 74, stroke: ES11.sky, 'stroke-width': 3 }, rose);
  E('line', { x1: -74, y1: 0, x2: 74, y2: 0, stroke: ES11.sky, 'stroke-width': 3 }, rose);
  const needle = G(rose);
  E('polygon', { points: '0,-54 10,0 0,-10 -10,0', fill: '#EF4444' }, needle);
  E('polygon', { points: '0,54 10,0 0,10 -10,0', fill: '#E2E8F0' }, needle);
  E('circle', { r: 7, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2 }, rose);
  T(rose, 0, -98, 'el norte', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(rose, 0, 110, 'el sur', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(rose, -92, 6, 'oeste', { size: 17, weight: 800, anchor: 'end', fill: '#38BDF8' });
  T(rose, 92, 6, 'este', { size: 17, weight: 800, anchor: 'start', fill: '#38BDF8' });
  T(rose, 0, 28, 'el centro', { size: 15, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });

  // Right: 4 Urban Area Chips + Singapore vs Spain Paper 3 Box
  const areaPins = [
    ['en las afueras', 'outskirts (ALWAYS plural!)', '#D97706'],
    ['en el casco antiguo', 'in the old quarter', '#7C3AED'],
    ['en el campo', 'in the countryside', '#15803D'],
    ['en la sierra', 'in the mountains', '#0284C7'],
  ].map(([sp, en, col], i) => {
    const r = G(compG); tr(r, 154, -118 + i * 64);
    E('rect', { x: -168, y: -24, width: 336, height: 50, rx: 12, fill: 'rgba(255,255,255,0.07)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -150, -1, sp, { size: 19, weight: 800, fill: '#FFFFFF' });
    T(r, -150, 19, en, { size: 15, weight: 600, fill: '#CBD5E1', font: FB });
    return r;
  });

  // Bottom Singapore vs Spain contrast bar
  E('rect', { x: -326, y: 142, width: 652, height: 78, rx: 14, fill: 'rgba(20,184,166,0.16)', stroke: ES11.teal, 'stroke-width': 2.5 }, compG);
  T(compG, 0, 170, '**Paper 3 Gold:** Tropical **Singapur** (metro limpísimo y puntual)', { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  T(compG, 0, 198, 'vs historic Spanish cities (**casco antiguo, plazas peatonales, 4 estaciones**)!', { size: 16, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });

  /* 5. Comparisons Ladder ('compare') */
  const cmpSteps = es11Steps(d.fg, 'GRADE-9 COMPARISONS — MOVE BEYOND FLAT OPINIONS', [
    ['más / menos', '**más moderno que** · **menos tranquilo que**'],
    ['Irregular', '**mejor que** · **peor que** (never más bueno!)'],
    ['tan + adj', '**tan eficiente como** en Tokio (adjectives)'],
    ['tanto + noun', '**tantos rascacielos como** parques (nouns)'],
  ], { w: 720, stroke: ES11.sky });

  /* 6. Showpiece: Town Pros & Cons Animated Balance Scale ('eval') */
  const balG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES11.gold, 'stroke-width': 4 }, balG);
  T(balG, 0, -190, 'BALANCED EVALUATION — TOWN PROS & CONS', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Scale stand
  E('polygon', { points: '-36,156 36,156 0,92', fill: ES11.gold, stroke: '#0F172A', 'stroke-width': 3 }, balG);
  E('rect', { x: -90, y: 156, width: 180, height: 18, rx: 9, fill: '#94A3B8' }, balG);

  // Tilting beam
  const beam = G(balG); tr(beam, 0, 92);
  E('line', { x1: -245, y1: 0, x2: 245, y2: 0, stroke: '#FFE45C', 'stroke-width': 8, 'stroke-linecap': 'round' }, beam);
  E('circle', { r: 12, fill: '#FFFFFF', stroke: '#0F172A', 'stroke-width': 3 }, beam);

  // Left pan (Lo mejor)
  const panL = G(balG); tr(panL, -172, -32);
  E('rect', { x: -158, y: -112, width: 316, height: 174, rx: 16, fill: 'rgba(34,197,94,0.16)', stroke: ES11.good, 'stroke-width': 3 }, panL);
  T(panL, 0, -76, 'PROS · LO MEJOR', { size: 22, weight: 800, anchor: 'middle', fill: ES11.good });
  T(panL, 0, -36, '**Lo mejor de mi región es que…**', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(panL, 0, 2, '• hay espacios verdes y zona peatonal', { size: 17, weight: 600, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(panL, 0, 32, '• es tan segura como moderna', { size: 17, weight: 600, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // Right pan (Lo peor)
  const panR = G(balG); tr(panR, 172, -32);
  E('rect', { x: -158, y: -112, width: 316, height: 174, rx: 16, fill: 'rgba(255,107,107,0.16)', stroke: ES11.bad, 'stroke-width': 3 }, panR);
  T(panR, 0, -76, 'CONS · SIN EMBARGO', { size: 22, weight: 800, anchor: 'middle', fill: ES11.bad });
  T(panR, 0, -36, '**sin embargo, lo peor es que…**', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FCA5A5', font: FB });
  T(panR, 0, 2, '• el alquiler es carísimo', { size: 17, weight: 600, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(panR, 0, 32, '• hay mucho tráfico en el centro', { size: 17, weight: 600, anchor: 'middle', fill: '#E2E8F0', font: FB });

  T(balG, 0, 206, 'Balance pros + cons in Paper 2 Q7 & Paper 3 for top evaluation bands!', { size: 19, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  /* 7. Worked Example: Valencia ('worked') */
  const workCard = es11Card(d.fg,
    '**WORKED PAPER 2 GAP — SER vs ESTAR**\n**Valencia _______ situada en la costa este de España**\n**y _______ famosa por su arquitectura moderna.**\n\n1. Map location + fem. agreement → **está** (accent! NOT **esta** “this”)\n2. Inherent defining trait → **es**   ·   Answer: **está … es**',
    { w: 710, size: 22, tab: 'WORKED EXAMPLE', tabCol: '#0F766E', stroke: ES11.good, boldFill: '#FFE45C' });

  /* 8. Personal 'a' Trap ('personala') */
  const persCmp = es11Compare(d.fg,
    { title: 'PEOPLE & PETS → “A” ✓', col: ES11.good, body: '**Visité a mis abuelos.**\n(I visited my grandparents.)\n\n**Visité a mis primos.**\n(Personal **a** = specific people!)' },
    { title: 'PLACES → NO “A” ✓', col: ES11.gold, body: '**Visité Madrid.** (NOT a Madrid)\n**Conozco España.** (NOT a España)\n\nNEVER use personal **a** before places!' },
    { w: 730 });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { vega: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('serestar') - 0.05, { set: 'stage', cast: { tiempo: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('agreement') - 0.05, { conf: 'acento', cast: { acento: { x: 255, y: 450, s: 1.02, mood: 'happy' } } })
    .shot(at('compass') - 0.05, { set: 'stage', cast: { idiom: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('compare') - 0.05, { set: 'room', cast: { vega: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('eval') - 0.05, { set: 'stage', cast: { idiom: { x: 205, y: 470, s: 0.95, mood: 'smug' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { vega: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('personala') - 0.05, { conf: 'acento', cast: { acento: { x: 255, y: 450, s: 1.02, mood: 'shock' } } });

  d.pop(discCmp, at('discovery') + 0.06, end('discovery') + 0.2, 775, 375);
  d.pop(serCard, at('serestar') + 0.06, end('serestar') + 0.2, 775, 335);
  d.pop(agrCard, at('agreement') + 0.06, end('agreement') + 0.2, 780, 375);
  d.pop(compG, at('compass') + 0.06, end('compass') + 0.2, 775, 385);
  d.pop(cmpSteps, at('compare') + 0.06, end('compare') + 0.2, 775, 380);
  d.pop(balG, at('eval') + 0.06, end('eval') + 0.2, 775, 382);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.2, 775, 375);
  d.pop(persCmp, at('personala') + 0.06, end('personala') + 0.25, 780, 375);

  return t => {
    d.upd(t);
    const stOn = t >= mid('serestar', 0.45) && t <= end('serestar') + 0.2;
    op(pinStamp, stOn ? 1 : 0);
    if (stOn) { tr(pinStamp, 775, 588, 0.85); pinStamp.set(P(t, mid('serestar', 0.45), 0.38, linear)); }

    const ang = S.reduce ? 0 : Math.sin(t * 2.2) * 14;
    tr(needle, 0, 0, 1, ang);
    areaPins.forEach((p, i) => op(p, P(t, mid('compass', 0.08 + i * 0.14), 0.24, pop)));

    cmpSteps.step(1 + 3 * P(t, at('compare') + 0.2, Math.max(1, end('compare') - at('compare') - 0.8), linear));

    const tilt = S.reduce ? 0 : Math.sin((t - at('eval')) * 2.4) * 5;
    tr(beam, 0, 92, 1, tilt);
    tr(panL, -172, -32 - tilt * 2.2);
    tr(panR, 172, -32 + tilt * 2.2);
  };
});
