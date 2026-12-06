/* Scene 3: Sports, duration idioms & major sporting events (sports).
   Showpieces:
   1. Leisure jugar al / hacer / tocar 3-Lane Selector (B-A-M) with custom sport/music icons
      & Preterite yo spelling badges (jugué / hice / toqué),
   2. Ongoing Duration Timeline Engine (Llevo + tiempo + gerundio vs presente + desde hace),
   3. Major Sporting Events Pros vs Cons Arena (Juegos Olímpicos, Barcelona 1992, Nadal/Alcaraz). */
scene('sports', S => {
  const { at, end, mid } = S;
  const d = es11Director(S);

  d.add('stage', es11StageBg(d.bg));
  d.add('room', es11Room(d.bg));
  d.who('tiempo'); d.who('idiom'); d.who('vega'); d.who('leo'); d.who('acento');

  /* 1. Discovery puzzle ('discovery') */
  const discCmp = es11Compare(d.fg,
    { title: 'LITERAL ENGLISH ✗', col: ES11.bad, body: '**He estado jugando** al baloncesto\n**por** cuatro años.\n\nExaminers flag this as\nunnatural literal translation!' },
    { title: 'AUTHENTIC PRESENT ✓', col: ES11.good, body: '1) **Llevo cuatro años jugando**\nal baloncesto.\n2) **Juego** al baloncesto\n**desde hace** cuatro años.' },
    { w: 730 });

  /* 2. Showpiece 1: Leisure jugar al / hacer / tocar 3-Lane Selector (B-A-M) ('bam') */
  const bamG = G(d.fg);
  E('rect', { x: -358, y: -246, width: 716, height: 492, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES11.gold, 'stroke-width': 4 }, bamG);
  T(bamG, 0, -204, 'B-A-M — 3-LANE LEISURE & SPORT SELECTOR', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const mkLane = (cx, letter, verb, sub, ex1, ex2, pret, col, bg, drawIcon) => {
    const ln = G(bamG); tr(ln, cx, 16);
    E('rect', { x: -108, y: -186, width: 216, height: 396, rx: 18, fill: bg, stroke: col, 'stroke-width': 3.5 }, ln);
    // Top badge
    E('circle', { cx: 0, cy: -146, r: 26, fill: col, stroke: '#0F172A', 'stroke-width': 3 }, ln);
    T(ln, 0, -137, letter, { size: 28, weight: 800, anchor: 'middle', fill: '#0F172A' });
    // Custom vector icon
    const ic = G(ln); tr(ic, 0, -82);
    drawIcon(ic);
    T(ln, 0, -24, verb, { size: 22, weight: 800, anchor: 'middle', fill: col });
    T(ln, 0, 2, sub, { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    E('line', { x1: -86, y1: 18, x2: 86, y2: 18, stroke: col, 'stroke-width': 2, opacity: 0.45 }, ln);
    T(ln, 0, 50, ex1, { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    T(ln, 0, 82, ex2, { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    // Preterite yo badge at bottom
    E('rect', { x: -92, y: 120, width: 184, height: 68, rx: 12, fill: 'rgba(15,23,42,0.88)', stroke: col, 'stroke-width': 2 }, ln);
    T(ln, 0, 146, 'Preterite yo:', { size: 13.5, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
    T(ln, 0, 172, pret, { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    return ln;
  };

  const laneB = mkLane(-226, 'B', 'JUGAR A', 'Ball / racket / board', '**juego al** tenis / fútbol', '**a los** videojuegos (u→ue)', 'jugué (g→gu)', ES11.good, 'rgba(34,197,94,0.14)', ic => {
    E('circle', { r: 22, fill: '#F97316', stroke: '#0F172A', 'stroke-width': 3 }, ic);
    E('path', { d: 'M-22,0 L22,0 M0,-22 L0,22 M-15,-15 Q0,0 -15,15 M15,-15 Q0,0 15,15', fill: 'none', stroke: '#0F172A', 'stroke-width': 2 }, ic);
  });
  const laneA = mkLane(0, 'A', 'HACER', 'Solo activity (no ball)', '**hago** natación / ciclismo', '**practico** artes marciales', 'hice · practiqué', ES11.sky, 'rgba(56,189,248,0.14)', ic => {
    E('path', { d: 'M-26,6 Q-13,-8 0,6 Q13,20 26,6', fill: 'none', stroke: '#38BDF8', 'stroke-width': 4, 'stroke-linecap': 'round' }, ic);
    E('path', { d: 'M-26,18 Q-13,4 0,18 Q13,32 26,18', fill: 'none', stroke: '#7DD3FC', 'stroke-width': 3, 'stroke-linecap': 'round' }, ic);
    E('circle', { cx: 0, cy: -12, r: 9, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2.5 }, ic);
  });
  const laneM = mkLane(226, 'M', 'TOCAR', 'Music instruments ONLY', '**toco** la guitarra', '**toca** el piano / batería', 'toqué (c→qu)', ES11.violet, 'rgba(167,139,250,0.15)', ic => {
    E('ellipse', { cx: -10, cy: 14, rx: 10, ry: 7, fill: '#A78BFA', stroke: '#FFFFFF', 'stroke-width': 2 }, ic);
    E('ellipse', { cx: 14, cy: 8, rx: 10, ry: 7, fill: '#A78BFA', stroke: '#FFFFFF', 'stroke-width': 2 }, ic);
    E('path', { d: 'M-2,14 L-2,-16 L22,-22 L22,8', fill: 'none', stroke: '#FFFFFF', 'stroke-width': 3.5, 'stroke-linejoin': 'round' }, ic);
  });

  /* 3. Showpiece 2: Ongoing Duration Timeline Engine ('duration') */
  const durG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES11.gold, 'stroke-width': 4 }, durG);
  T(durG, 0, -188, 'ONGOING DURATION — PAST START → STILL TRUE NOW!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Animated timeline bar
  E('rect', { x: -290, y: -140, width: 580, height: 18, rx: 9, fill: '#1E293B', stroke: '#475569', 'stroke-width': 2 }, durG);
  const tlFill = E('rect', { x: -288, y: -138, width: 40, height: 14, rx: 7, fill: ES11.teal }, durG);
  E('circle', { cx: -288, cy: -131, r: 12, fill: ES11.sky, stroke: '#0F172A', 'stroke-width': 3 }, durG);
  E('circle', { cx: 288, cy: -131, r: 12, fill: ES11.good, stroke: '#0F172A', 'stroke-width': 3 }, durG);
  const carryDot = E('circle', { cx: -288, cy: -131, r: 15, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 3 }, durG);
  T(durG, -288, -100, '6 YEARS AGO', { size: 15, weight: 800, anchor: 'start', fill: ES11.sky });
  T(durG, 0, -100, 'STILL CONTINUING TODAY → PRESENT TENSE!', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(durG, 288, -100, 'NOW', { size: 15, weight: 800, anchor: 'end', fill: ES11.good });

  // Formula A card
  const fA = G(durG); tr(fA, 0, -12);
  E('rect', { x: -322, y: -56, width: 644, height: 112, rx: 16, fill: 'rgba(20,184,166,0.16)', stroke: ES11.teal, 'stroke-width': 3 }, fA);
  T(fA, -300, -24, 'FORMULA 1 · LLEVAR (“to carry”) + TIME + GERUND (-ando/-iendo)', { size: 17.5, weight: 800, fill: '#5EEAD4' });
  T(fA, -300, 14, '**Llevo seis años haciendo natación.**', { size: 22, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(fA, -300, 42, 'Mi hermana lleva tres meses entrenando para el maratón.', { size: 15.5, weight: 600, fill: '#CBD5E1', font: FB });

  // Formula B card
  const fB = G(durG); tr(fB, 0, 126);
  E('rect', { x: -322, y: -56, width: 644, height: 112, rx: 16, fill: 'rgba(245,183,49,0.16)', stroke: ES11.gold, 'stroke-width': 3 }, fB);
  T(fB, -300, -24, 'FORMULA 2 · PRESENT TENSE + DESDE HACE + TIME', { size: 17.5, weight: 800, fill: '#FFE45C' });
  T(fB, -300, 14, '**Hago natación desde hace seis años.**', { size: 22, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(fB, -300, 42, '¿Desde hace cuánto tiempo juegas al bádminton?', { size: 15.5, weight: 600, fill: '#CBD5E1', font: FB });

  /* 4. Negative & Past Imperfect Twists ('negpast') */
  const negCmp = es11Compare(d.fg,
    { title: 'NEGATIVE · SIN + INF', col: ES11.accent, body: '**Llevo una semana sin entrenar.**\n(Haven’t trained for a week!)\n\n**Paper 1 Listening Trap:**\n**Llevo 3 meses sin comer carne**\n= **NOT** eaten meat for 3 months!' },
    { title: 'PAST · IMPERFECT SHIFT', col: ES11.violet, body: '“I **had been** playing 5 years\nwhen I got injured:”\n\n**Llevaba cinco años jugando**\nal fútbol cuando me lesioné!\n(Or **Jugaba desde hacía 5 años**)' },
    { w: 735 });

  /* 5. Major Sporting Events Pros vs Cons Arena ('events') */
  const evG = G(d.fg);
  E('rect', { x: -355, y: -236, width: 710, height: 472, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES11.gold, 'stroke-width': 4 }, evG);
  // Stylized 5 sporting rings at top
  const ringCols = ['#38BDF8', '#FACC15', '#E2E8F0', '#22C55E', '#EF4444'];
  ringCols.forEach((c, i) => {
    const rx = -52 + i * 26, ry = i % 2 === 0 ? -194 : -180;
    E('circle', { cx: rx, cy: ry, r: 15, fill: 'none', stroke: c, 'stroke-width': 3.5 }, evG);
  });
  T(evG, 0, -142, 'LOS JUEGOS OLÍMPICOS & EL MUNDIAL', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(evG, 0, -114, 'Barcelona 1992 · Rafa Nadal & Carlos Alcaraz (pistas de tierra batida)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });

  // Pros box
  E('rect', { x: -328, y: -92, width: 316, height: 296, rx: 16, fill: 'rgba(34,197,94,0.14)', stroke: ES11.good, 'stroke-width': 3 }, evG);
  T(evG, -170, -56, 'VENTAJAS (PROS) ✓', { size: 20, weight: 800, anchor: 'middle', fill: ES11.good });
  ['• **fomentan el espíritu deportivo**', '• **unen a la gente**', '• **inspiran a los jóvenes**', '• **atraen turismo e inversión**'].forEach((s, i) => {
    T(evG, -312, -10 + i * 48, s, { size: 15.8, weight: 700, fill: '#F8FAFC', boldFill: '#86EFAC', font: FB });
  });

  // Cons box
  E('rect', { x: 12, y: -92, width: 316, height: 296, rx: 16, fill: 'rgba(255,107,107,0.14)', stroke: ES11.bad, 'stroke-width': 3 }, evG);
  T(evG, 170, -56, 'INCONVENIENTES ✗', { size: 19, weight: 800, anchor: 'middle', fill: ES11.bad });
  ['• **cuestan millones de euros**', '• **provocan atascos y ruido**', '• **escándalos de dopaje**', '• **Por otro lado…** (balancer!)'].forEach((s, i) => {
    T(evG, 28, -10 + i * 48, s, { size: 15.8, weight: 700, fill: '#F8FAFC', boldFill: '#FCA5A5', font: FB });
  });

  /* 6. Worked Conversion Card ('worked') */
  const workCard = es11Card(d.fg,
    '**WORKED CONVERSION — DESDE HACE → LLEVAR**\n**Prompt:** Practicamos atletismo desde hace tres años.\n**1.** Match **nosotros** → **llevamos**\n**2.** Add time (ZERO **por** or **desde**!) → **tres años**\n**3.** Gerund (-ar → -ando) → **practicando atletismo**\n**✓ Llevamos tres años practicando atletismo.**\n**✓ Mi hermano lleva cinco años jugando al tenis.**',
    { w: 715, size: 21, tab: 'WORKED EXAMPLE', tabCol: '#0F766E', stroke: ES11.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { tiempo: { x: 205, y: 470, s: 0.96, mood: 'shock' } } })
    .shot(at('bam') - 0.05, { set: 'stage', cast: { idiom: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('duration') - 0.05, { set: 'stage', cast: { vega: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('negpast') - 0.05, { conf: 'tiempo', cast: { tiempo: { x: 255, y: 450, s: 1.02, mood: 'smug' } } })
    .shot(at('events') - 0.05, { set: 'stage', cast: { leo: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { vega: { x: 205, y: 495, s: 0.94, mood: 'smug' } } });

  d.pop(discCmp, at('discovery') + 0.06, end('discovery') + 0.2, 775, 375);
  d.pop(bamG, at('bam') + 0.06, end('bam') + 0.2, 775, 388);
  d.pop(durG, at('duration') + 0.06, end('duration') + 0.2, 775, 385);
  d.pop(negCmp, at('negpast') + 0.06, end('negpast') + 0.2, 780, 375);
  d.pop(evG, at('events') + 0.06, end('events') + 0.2, 775, 385);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    op(laneB, P(t, mid('bam', 0.08), 0.25, pop));
    op(laneA, P(t, mid('bam', 0.38), 0.25, pop));
    op(laneM, P(t, mid('bam', 0.68), 0.25, pop));

    const dp = P(t, at('duration') + 0.2, Math.max(1.2, end('duration') - at('duration') - 0.7), ease);
    attr(tlFill, 'width', Math.round(576 * dp));
    attr(carryDot, 'cx', (-288 + 576 * dp).toFixed(1));
    op(fA, P(t, mid('duration', 0.16), 0.28, pop));
    op(fB, P(t, mid('duration', 0.52), 0.28, pop));
  };
});
