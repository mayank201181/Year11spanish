/* Scene 1: Present Subjunctive: Yo-Flip & DISHES (yoflip).
   Showpieces: Subjunctive Mood Discovery, Bespoke animated SVG 3-Step Yo-Flip Subjunctive
   Factory (1. Present YO -> 2. Drop -o & Fix Spell -> 3. Opposite Vowel!), -car/-gar/-zar
   All-6-Persons Shield, Boot-Verb Split (-ar/-er vs -ir), Bespoke animated SVG 6-Door
   DISHES Vault (with glowing accent rings on dé and esté), Worked Q8 & Leo's Hagan Win. */
scene('yoflip', S => {
  const { at, end, mid } = S;
  const d = es11Director(S);

  d.add('stage', es11StageBg(d.bg));
  d.add('room', es11Room(d.bg));
  d.who('acento'); d.who('vega'); d.who('tiempo'); d.who('leo'); d.who('idiom');

  /* 1. Discovery: Mood vs Tense + tenga / conozca / busque ('discovery') */
  const discCard = es11Card(d.fg,
    '**SUBJUNCTIVE = A MOOD (NOT A TENSE!)**\nA **tense** tells WHEN · A **mood** shows wishes, doubts & unrealised futures.\n\nSpot the hidden **yo** stem in three Grade-9 verbs:\n• **tener** → yo **teng**o → **tenga**   (keeps the **-g-**!)\n• **conocer** → yo **conozc**o → **conozca**\n• **buscar** → yo **busc**o → **busque**   (**c → qu** before **e**!)',
    { w: 715, size: 21.5, tab: 'DISCOVERY · MOOD', tabCol: '#BE123C', stroke: ES11.accent, boldFill: '#FFE45C' });

  /* 2. SHOWPIECE 1: Animated 3-Step Yo-Flip Subjunctive Factory ('machine') */
  const facG = G(d.fg);
  E('rect', { x: -360, y: -245, width: 720, height: 490, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES11.gold, 'stroke-width': 4 }, facG);
  T(facG, 0, -204, 'THE 3-STEP YO-FLIP SUBJUNCTIVE FACTORY', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Three chambers
  const chambers = [
    [-228, '1. PRESENT YO', '#38BDF8', 'rgba(56,189,248,0.14)'],
    [0,    '2. DROP -O',    '#F5B731', 'rgba(245,183,49,0.14)'],
    [228,  '3. SWAP VOWEL', '#22C55E', 'rgba(34,197,94,0.14)'],
  ].map(([cx, lbl, col, bg]) => {
    const ch = G(facG); tr(ch, cx, -15);
    E('rect', { x: -96, y: -158, width: 192, height: 286, rx: 14, fill: bg, stroke: col, 'stroke-width': 3 }, ch);
    E('rect', { x: -96, y: -158, width: 192, height: 38, rx: 12, fill: col }, ch);
    T(ch, 0, -132, lbl, { size: 16.5, weight: 800, anchor: 'middle', fill: '#0F172A' });
    return ch;
  });

  // Arrows between chambers
  const arr1 = arrow(facG, -128, -15, -100, -15, { color: '#FFE45C', width: 5, head: 14 });
  const arr2 = arrow(facG, 100, -15, 128, -15, { color: '#56D69B', width: 5, head: 14 });

  // 5 Verb rows running through the 3 chambers
  const facRows = [
    ['hablo',   'habl-',   'hable / hablen',   '#38BDF8'],
    ['como',    'com-',    'coma / coman',     '#A78BFA'],
    ['tengo',   'teng-',   'tenga / tengan',   '#FFE45C'],
    ['conozco', 'conozc-', 'conozca',          '#F472B6'],
    ['pido',    'pid-',    'pida / pidan',     '#56D69B'],
  ].map(([c1, c2, c3, col], i) => {
    const r = G(facG); tr(r, 0, -110 + i * 48);
    T(r, -228, 6, c1, { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(r, 0,    6, c2, { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(r, 228,  6, c3, { size: 18, weight: 800, anchor: 'middle', fill: col });
    return r;
  });

  // Bottom Opposite-Vowel Legend Bar
  E('rect', { x: -334, y: 140, width: 668, height: 84, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: ES11.gold, 'stroke-width': 2.5 }, facG);
  T(facG, 0, 172, '**-AR verbs** flip a → **e**:  **-e, -es, -e, -emos, -éis, -en**', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#38BDF8', font: FB });
  T(facG, 0, 206, '**-ER / -IR verbs** flip e/i → **a**:  **-a, -as, -a, -amos, -áis, -an**', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  /* 3. -car/-gar/-zar All-6-Persons Shield ('spelling') */
  const spellSteps = es11Steps(d.fg, '-CAR / -GAR / -ZAR — ALL SIX PERSONS BEFORE -E!', [
    ['-car → -qu', '**buscar** → **busque, busques, busquemos…**'],
    ['-gar → -gu', '**llegar** → **llegue, llegues, lleguemos…**'],
    ['-zar → -c',  '**empezar** → **empiece, empieces, empecemos…**'],
  ], { w: 720, stroke: ES11.teal });

  /* 4. Boot-Verb Split ('boots') */
  const bootCmp = es11Compare(d.fg,
    { title: '-AR / -ER BOOTS', col: ES11.sky, body: 'Revert to plain vowel in **nosotros / vosotros**:\n\n• **pensar**: piense → **pensemos**\n• **poder**: pueda → **podamos**\n• **empezar**: empiece → **empecemos** (keeps **z→c**!)' },
    { title: '-IR BOOTS (1-VOWEL SHIFT)', col: ES11.gold, body: 'Keep **e→i** or **o→u** in **nosotros / vosotros**:\n\n• **dormir**: duerma → **durmamos**\n• **preferir**: prefiera → **prefiramos**\n• **pedir**: pida → **pidamos**' },
    { w: 730 });

  /* 5. SHOWPIECE 2: Animated 6-Door DISHES Vault ('dishes1' & 'dishes2') */
  const vaultG = G(d.fg);
  E('rect', { x: -360, y: -245, width: 720, height: 490, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES11.accent, 'stroke-width': 4 }, vaultG);
  T(vaultG, 0, -204, 'THE 6 DISHES IRREGULARS (YO DOES NOT END IN -O!)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const doors = [
    ['D', 'dar (doy)',     'dé, des, dé, demos, den',         'Accent on dé (vs de!)',   '#F43F5E', true],
    ['I', 'ir (voy)',      'vaya, vayas, vayamos, vayan',     'cuando vaya a la uni',    '#F59E0B', false],
    ['S', 'ser (soy)',     'sea, seas, seamos, sean',         'cuando sea mayor',        '#10B981', false],
    ['H', 'haber (hay)',   'haya, hayas, hayamos, hayan',     'espero que haya…',        '#38BDF8', false],
    ['E', 'estar (estoy)', 'esté, estés, estemos, estén',     'Accents (NOT estemos!)',  '#A78BFA', true],
    ['S', 'saber (sé)',    'sepa, sepas, sepamos, sepan',     'No creo que sepa…',       '#FB7185', false],
  ].map(([ltr, inf, forms, tip, col, acc], i) => {
    const colIdx = i % 2, rowIdx = Math.floor(i / 2);
    const cx = colIdx === 0 ? -172 : 172, cy = -114 + rowIdx * 134;
    const g = G(vaultG); tr(g, cx, cy);
    E('rect', { x: -162, y: -56, width: 324, height: 112, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, g);
    E('circle', { cx: -124, cy: -18, r: 22, fill: col }, g);
    T(g, -124, -10, ltr, { size: 24, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(g, -92, -16, inf, { size: 17, weight: 800, fill: '#CBD5E1', font: FB });
    T(g, -148, 18, forms, { size: 16.5, weight: 800, fill: '#FFFFFF' });
    T(g, -148, 43, tip, { size: 14.5, weight: 700, fill: '#FFE45C', font: FB });
    const ringEl = acc ? E('rect', { x: -165, y: -59, width: 330, height: 118, rx: 16, fill: 'none', stroke: '#FFE45C', 'stroke-width': 3.5, 'stroke-dasharray': '8 5' }, g) : null;
    return { g, ringEl };
  });

  /* 6. Worked Paper 2 Q8 Card ('worked') */
  const workCard = es11Card(d.fg,
    '**WORKED PAPER 2 Q8 — YO-GO & SPELLING SHIFT**\n(a) Es importante que tú _______ (**salir**) temprano.\n→ yo **salgo** → **salg-** + **-as** = **salgas**\n\n(b) Espero que nosotros _______ (**llegar**) a tiempo.\n→ yo **llego** → **g → gu** (**llegu-**) + **-emos** = **lleguemos**',
    { w: 715, size: 21.5, tab: 'WORKED Q8', tabCol: '#0F766E', stroke: ES11.good, boldFill: '#FFE45C' });

  /* 7. Leo's Your-Turn Triumph ('yourturn') */
  const ytCard = es11Card(d.fg,
    '**LEO SOLVES IT LIVE (HACER · ELLOS)**\nEs imprescindible que los gobiernos **hagan** más por el planeta.\n\n1. Present **yo**: **hago**   →   2. Drop **-o**: **hag-**\n3. Opposite **-er** ending (**ellos** = **-an**) → **hagan**!',
    { w: 705, size: 22.5, icon: 'tick', tab: 'YO-FLIP UNLOCKED!', tabCol: '#15803D', stroke: ES11.good, boldFill: '#56D69B' });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { acento: { x: 205, y: 465, s: 0.98, mood: 'happy' } } })
    .shot(at('machine') - 0.05, { set: 'stage', cast: { acento: { x: 205, y: 465, s: 0.98, mood: 'smug' } } })
    .shot(at('spelling') - 0.05, { set: 'room', cast: { vega: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('boots') - 0.05, { set: 'stage', cast: { tiempo: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('dishes1') - 0.05, { conf: 'acento', cast: { acento: { x: 255, y: 450, s: 1.02, mood: 'smug' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { vega: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('yourturn') - 0.05, { conf: 'leo', cast: { leo: { x: 255, y: 465, s: 1.02, mood: 'happy' } } });

  d.pop(discCard, at('discovery') + 0.06, end('discovery') + 0.2, 775, 375);
  d.pop(facG, at('machine') + 0.06, end('machine') + 0.2, 775, 385);
  d.pop(spellSteps, at('spelling') + 0.06, end('spelling') + 0.2, 775, 380);
  d.pop(bootCmp, at('boots') + 0.06, end('boots') + 0.2, 775, 375);
  d.pop(vaultG, at('dishes1') + 0.06, end('dishes2') + 0.2, 780, 385);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.2, 775, 375);
  d.pop(ytCard, at('yourturn') + 0.06, end('yourturn') + 0.25, 780, 375);

  return t => {
    d.upd(t);
    arr1.set(P(t, mid('machine', 0.18), 0.35, ease));
    arr2.set(P(t, mid('machine', 0.42), 0.35, ease));
    facRows.forEach((r, i) => op(r, P(t, mid('machine', 0.08 + i * 0.14), 0.22, pop)));
    spellSteps.step(1 + 2 * P(t, at('spelling') + 0.2, Math.max(1, end('spelling') - at('spelling') - 0.6), linear));

    // DISHES Vault doors 0..2 in dishes1, doors 3..5 in dishes2
    doors.forEach(({ g, ringEl }, i) => {
      const cue = i < 3 ? mid('dishes1', 0.22 + i * 0.22) : mid('dishes2', 0.14 + (i - 3) * 0.24);
      op(g, P(t, cue, 0.24, pop));
      if (ringEl) op(ringEl, S.reduce ? 0.9 : 0.45 + 0.55 * wave(t, 1.1, i * 0.3));
    });
  };
});
