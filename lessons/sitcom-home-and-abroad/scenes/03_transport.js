/* Scene 3: Transport & polite directions (transport).
   Showpieces: Bespoke animated SVG Madrid Street Map (Estación → el puente → semáforo →
   Museo del Prado) + Formal Usted Command Matrix (YO → DROP -O → FLIP THE VOWEL),
   Paper 1 Station/Airport PA Survival Kit (310 km/h AVE + platform switch alert),
   acabar de + infinitive Idiom Card, and Parts of the Day + Primer/Tercer Ordinals. */
scene('transport', S => {
  const { at, end, mid } = S;
  const d = es11Director(S);

  d.add('stage', es11StageBg(d.bg));
  d.add('room', es11Room(d.bg));
  d.who('vega'); d.who('acento'); d.who('tiempo'); d.who('leo'); d.who('idiom');

  /* 1. Discovery Atocha Station dialogue ('discovery') */
  const discCmp = es11Compare(d.fg,
    { title: 'FORMAL USTED ✓ (STRANGER)', col: ES11.good, body: 'Stranger: **«Perdone, ¿para ir al Museo del Prado?»**\n\n**Siga** todo recto, **cruce** la plaza y **gire** a la derecha.' },
    { title: 'INFORMAL TÚ ✗ (TOO CASUAL)', col: ES11.bad, body: 'Do NOT answer a polite **usted** stranger with:\n\n**Sigue**, **cruza**, **gira**!\nKeep formal register consistent!' },
    { w: 730 });

  /* 2. Showpiece: Madrid Street Map + Formal Usted Command Matrix ('usted') */
  const mapG = G(d.fg);
  E('rect', { x: -355, y: -245, width: 710, height: 490, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES11.gold, 'stroke-width': 4 }, mapG);
  T(mapG, 0, -204, 'USTED DIRECTIONS: YO → DROP -O → FLIP THE VOWEL', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Upper street map canvas (650 x 195)
  const st = G(mapG); tr(st, -325, -180);
  E('rect', { x: 0, y: 0, width: 650, height: 196, rx: 14, fill: '#F8FAFC', stroke: '#334155', 'stroke-width': 3 }, st);
  // Roads
  E('rect', { x: 26, y: 86, width: 598, height: 36, fill: '#CBD5E1' }, st);
  E('rect', { x: 300, y: 14, width: 38, height: 168, fill: '#CBD5E1' }, st);
  // Bridge
  E('rect', { x: 148, y: 78, width: 68, height: 52, rx: 6, fill: '#BAE6FD', stroke: '#0284C7', 'stroke-width': 2 }, st);
  T(st, 182, 70, 'el puente', { size: 15, weight: 800, anchor: 'middle', fill: '#0369A1' });
  // Start pin
  E('circle', { cx: 64, cy: 104, r: 12, fill: '#DC2626', stroke: '#FFFFFF', 'stroke-width': 2.5 }, st);
  T(st, 64, 142, 'Atocha', { size: 15, weight: 800, anchor: 'middle', fill: '#991B1B' });
  // Traffic light
  E('rect', { x: 274, y: 126, width: 16, height: 34, rx: 4, fill: '#1E293B' }, st);
  E('circle', { cx: 282, cy: 135, r: 3.5, fill: '#EF4444' }, st);
  E('circle', { cx: 282, cy: 143, r: 3.5, fill: '#F59E0B' }, st);
  E('circle', { cx: 282, cy: 151, r: 3.5, fill: '#22C55E' }, st);
  T(st, 232, 152, 'semáforo', { size: 14, weight: 700, anchor: 'end', fill: '#334155', font: FB });
  // Destination Museo del Prado
  E('rect', { x: 364, y: 18, width: 170, height: 48, rx: 10, fill: '#DCFCE7', stroke: '#16A34A', 'stroke-width': 2.5 }, st);
  T(st, 449, 48, 'Museo del Prado', { size: 17, weight: 800, anchor: 'middle', fill: '#14532D' });
  // Animated dashed route
  const route = E('path', { d: 'M 80 104 L 319 104 L 319 42 L 360 42', fill: 'none', stroke: '#2563EB', 'stroke-width': 5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, st);
  const dot = E('circle', { cx: 80, cy: 104, r: 8, fill: '#2563EB', stroke: '#FFFFFF', 'stroke-width': 2.5 }, st);
  // Route labels
  T(st, 495, 154, '1. Siga todo recto y cruce el puente.', { size: 15, weight: 800, anchor: 'middle', fill: '#0F172A', font: FB });
  T(st, 495, 176, '2. En el semáforo, gire a la izquierda.', { size: 15, weight: 800, anchor: 'middle', fill: '#0F172A', font: FB });

  // Lower Command Matrix (650 x 195)
  const cmdRows = [
    ['-ar → -e', 'girar → **gire** · pasar → **pase** · tomar → **tome** · cruzar → **cruce** (z→c)', ES11.gold],
    ['-er/-ir → -a', 'seguir → **siga** · torcer → **tuerza** · coger → **coja** (g→j)', ES11.sky],
    ['Edexcel Note', 'Both Spain’s **coger** & LatAm **tomar el autobús** get full credit!', ES11.good],
  ].map(([tag, desc, col], i) => {
    const r = G(mapG); tr(r, 0, 56 + i * 58);
    E('rect', { x: -325, y: -23, width: 650, height: 48, rx: 10, fill: 'rgba(255,255,255,0.07)', stroke: col, 'stroke-width': 2 }, r);
    T(r, -308, 6, tag, { size: 16, weight: 800, fill: col });
    T(r, -190, 6, desc, { size: 15, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
    return r;
  });

  /* 3. Station & Airport PA Survival Kit ('station') */
  const staCard = es11Card(d.fg,
    '**STATION & AIRPORT SURVIVAL KIT (PAPER 1)**\n• Tickets: **billete sencillo** (single) vs **de ida y vuelta** (return)\n• Trains: **el andén** (platform), **la vía** (track), **hacer transbordo**\n• Spain’s **AVE** high-speed rail (up to **310 km/h** — eco-friendly!)\n• Flights: **facturar el equipaje**, **tarjeta / puerta de embarque**\n• Disruptions: **lleva retraso** (delayed), **perdí el tren** (missed!)',
    { w: 715, size: 21, tab: 'PAPER 1 LISTENING', tabCol: '#7C3AED', stroke: ES11.violet, boldFill: '#FFE45C' });

  /* 4. Mid-Sentence Platform Switch Alert ('switch') */
  const swG = G(d.fg);
  E('rect', { x: -345, y: -175, width: 690, height: 350, rx: 22, fill: '#0F172A', stroke: ES11.gold, 'stroke-width': 4 }, swG);
  E('rect', { x: -325, y: -155, width: 650, height: 48, rx: 10, fill: '#1E293B' }, swG);
  T(swG, 0, -124, 'RENFE ESTACIÓN — DEPARTURE BOARD (PAPER 1 TRAP)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(swG, -305, -54, 'AVE 0214 → VALENCIA', { size: 24, weight: 800, fill: '#38BDF8' });
  const platOld = T(swG, -305, 8, 'Saldrá del ANDÉN 6', { size: 25, weight: 800, fill: '#FCA5A5' });
  const platStrike = strike(swG, -310, 0, -56, '#EF4444');
  const platNew = chip(swG, 'CAMBIO: ¡ANDÉN 9!', { size: 25, fill: '#15803D', stroke: '#86EFAC', sw: 3, color: '#FFFFFF' });
  tr(platNew, 142, 0);
  T(swG, 0, 102, 'ALWAYS wait until the end of the announcement before ticking!', { size: 20, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  /* 5. Idiom Spotlight: acabar de + infinitive ('acabar') */
  const acabCard = es11Card(d.fg,
    '**IDIOM: ACABAR DE + INFINITIVE**\n(An **idiom** = fixed expression beyond literal word-for-word meaning)\n\n• Present = **“to have just…”**:\n  **El vuelo acaba de aterrizar.** (The flight has just landed.)\n  **Acabo de facturar el equipaje.** (I’ve just checked in luggage.)\n• Imperfect = **“had just…”**: **El tren acababa de salir.**',
    { w: 715, size: 21, tab: 'GRADE-9 IDIOM', tabCol: '#B45309', stroke: ES11.gold, boldFill: '#FFE45C' });

  /* 6. Parts of the Day & Ordinals ('dayord') */
  const dayCmp = es11Compare(d.fg,
    { title: 'DAY PARTS: POR vs DE', col: ES11.sky, body: 'General → **por**:\n**por la mañana / tarde / noche**\n(NEVER en la mañana!)\n\nClock hour → **de**:\n**a las ocho de la mañana**' },
    { title: 'ORDINALS: PRIMER / TERCER', col: ES11.gold, body: 'Masc. singular → drop **-o**:\n**el primer semáforo**\n**el tercer cruce · el primer día**\n\nFem. singular → keep **-a**:\n**la primera calle a la izquierda**' },
    { w: 730 });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { vega: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('usted') - 0.05, { conf: 'acento', cast: { acento: { x: 255, y: 450, s: 1.02, mood: 'smug' } } })
    .shot(at('station') - 0.05, { set: 'stage', cast: { tiempo: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('switch') - 0.05, { set: 'room', cast: { leo: { x: 205, y: 495, s: 0.94, mood: 'shock' } } })
    .shot(at('acabar') - 0.05, { set: 'stage', cast: { idiom: { x: 205, y: 470, s: 0.95, mood: 'smug' } } })
    .shot(at('dayord') - 0.05, { set: 'room', cast: { vega: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(discCmp, at('discovery') + 0.06, end('discovery') + 0.2, 775, 375);
  d.pop(mapG, at('usted') + 0.06, end('usted') + 0.2, 780, 385);
  d.pop(staCard, at('station') + 0.06, end('station') + 0.2, 775, 375);
  d.pop(swG, at('switch') + 0.06, end('switch') + 0.2, 775, 375);
  d.pop(acabCard, at('acabar') + 0.06, end('acabar') + 0.2, 775, 375);
  d.pop(dayCmp, at('dayord') + 0.06, end('dayord') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    const rp = P(t, at('usted') + 0.3, 2.2, ease);
    route.setAttribute('stroke-dashoffset', (1 - rp).toFixed(4));
    // move dot along 3 segments (80->319 = 239, 104->42 = 62, 319->360 = 41; total = 342)
    const dist = rp * 342;
    let dx = 80, dy = 104;
    if (dist <= 239) { dx = 80 + dist; dy = 104; }
    else if (dist <= 301) { dx = 319; dy = 104 - (dist - 239); }
    else { dx = 319 + (dist - 301); dy = 42; }
    attr(dot, 'cx', dx); attr(dot, 'cy', dy);

    cmdRows.forEach((r, i) => op(r, P(t, mid('usted', 0.12 + i * 0.24), 0.25, pop)));

    platStrike.set(P(t, mid('switch', 0.35), 0.35, ease));
    op(platNew, P(t, mid('switch', 0.45), 0.3, pop));
    op(platOld, 1);
  };
});
