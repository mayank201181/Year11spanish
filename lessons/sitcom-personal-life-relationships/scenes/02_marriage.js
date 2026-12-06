/* Scene 2: Marriage & modern family structures (marriage).
   Showpiece: Modern Partnerships Grid + Preposition-Infinitive Pronoun Attachment
   Builder (antes de casar + me → antes de casarme), plus estar vs ser civil status,
   la emancipación tardía, and Future / Preterite worked Q8 gaps. */
scene('marriage', S => {
  const { at, end, mid } = S;
  const d = es11Director(S);

  d.add('stage', es11StageBg(d.bg));
  d.add('room', es11Room(d.bg));
  d.who('leo'); d.who('idiom'); d.who('tiempo'); d.who('vega'); d.who('acento');

  /* 1. Discovery: casar a vs casarse con ('discovery') */
  const discCmp = es11Compare(d.fg,
    { title: 'CASAR A ALGUIEN ✗', col: ES11.bad, body: '**Quiero casar a mi pareja.**\n\nMeans: “I want to **officiate**\nmy partner’s wedding”\n(like a priest or registrar!)' },
    { title: 'CASARSE CON ✓', col: ES11.good, body: '**Quiero casarme con mi pareja.**\n(or **Me quiero casar con…**)\n\nAlways reflexive **-se + con**!\nDivorce: **divorciarse de**' },
    { w: 730 });

  /* 2. Modern Family & Partnerships Vocab Board ('vocab') */
  const vocG = G(d.fg);
  E('rect', { x: -358, y: -236, width: 716, height: 472, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES11.gold, 'stroke-width': 4 }, vocG);
  T(vocG, 0, -192, 'BAND-5 MARRIAGE & MODERN HOUSEHOLD VOCABULARY', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const vocCards = [
    [-170, -96, 'el matrimonio vs la boda', 'institution of marriage vs wedding day', ES11.gold],
    [170,  -96, 'convivir / vivir juntos', 'to cohabit before or instead of marrying', ES11.sky],
    [-170,  22, 'una familia monoparental', 'single-parent household (pl. -ales)', ES11.teal],
    [170,   22, 'la pareja (ALWAYS fem.!)', 'even for a man: una pareja feliz', ES11.accent],
    [0,    142, 'independizarse (-zar → -c-)', 'Preterite yo: me independicé · Subjunctive: me independice', ES11.violet],
  ].map(([x, y, hd, bd, col], i) => {
    const w = i === 4 ? 660 : 320;
    const r = G(vocG); tr(r, x, y);
    E('rect', { x: -w / 2, y: -46, width: w, height: 92, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.8 }, r);
    T(r, 0, -10, hd, { size: 19, weight: 800, anchor: 'middle', fill: col });
    T(r, 0, 22, bd, { size: 16, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    return r;
  });

  /* 3. Civil Status (estar vs ser) + Late Emancipation ('estatus') */
  const estCard = es11Card(d.fg,
    '**CIVIL STATUS: ESTAR vs SER + REAL SPAIN**\n• **estar soltero/a, casado/a, divorciado/a** (changeable state!)\n• Add a noun → **ser**: **Es una mujer casada** (classification)\n\n**La emancipación tardía (Cultural Context):**\nHigh housing costs (Madrid, Barcelona, Ciudad de México) keep many young adults home into their late 20s. Spain’s average first marriage age is **35–37**, with **convivir** & **parejas de hecho** normalised!',
    { w: 715, size: 20.5, tab: 'ESTAR & SOCIETY', tabCol: '#7C3AED', stroke: ES11.violet, boldFill: '#FFE45C' });

  /* 4. Showpiece: Preposition + Infinitive Pronoun Attachment Builder ('prepinf') */
  const prepG = G(d.fg);
  E('rect', { x: -358, y: -238, width: 716, height: 476, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES11.teal, 'stroke-width': 4 }, prepG);
  T(prepG, 0, -194, 'PREPOSITION + INFINITIVE (NEVER -ANDO / -IENDO!)', { size: 22, weight: 800, anchor: 'middle', fill: '#5EEAD4' });

  // Equation track 1
  const eq1 = G(prepG); tr(eq1, 0, -102);
  E('rect', { x: -332, y: -42, width: 174, height: 80, rx: 14, fill: 'rgba(245,183,49,0.18)', stroke: ES11.gold, 'stroke-width': 2.5 }, eq1);
  T(eq1, -245, -8, 'antes de', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(eq1, -245, 20, 'después de · sin', { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(eq1, -134, 8, '+', { size: 30, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: -110, y: -42, width: 186, height: 80, rx: 14, fill: 'rgba(56,189,248,0.18)', stroke: ES11.sky, 'stroke-width': 2.5 }, eq1);
  T(eq1, -17, -8, 'casar + me', { size: 21, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(eq1, -17, 20, 'infinitive + pronoun', { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(eq1, 102, 8, '→', { size: 30, weight: 800, anchor: 'middle', fill: ES11.good });
  E('rect', { x: 128, y: -42, width: 204, height: 80, rx: 14, fill: 'rgba(34,197,94,0.2)', stroke: ES11.good, 'stroke-width': 3 }, eq1);
  T(eq1, 230, -8, 'antes de casarme', { size: 20, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  T(eq1, 230, 20, 'before getting married', { size: 15, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });

  // Match-the-person examples
  const eq2 = G(prepG); tr(eq2, 0, 12);
  E('rect', { x: -332, y: -46, width: 664, height: 94, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: ES11.sky, 'stroke-width': 2.5 }, eq2);
  T(eq2, -310, -14, 'Match the attached pronoun to the real person:', { size: 18, weight: 800, fill: '#38BDF8' });
  T(eq2, -310, 18, '• **Yo:** Prefiero **independizarme** **antes de formar** una familia.', { size: 17.5, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  T(eq2, -310, 42, '• **Ellos:** Quieren **independizarse** · **después de independizarme**', { size: 17.5, weight: 700, fill: '#F8FAFC', boldFill: '#56D69B', font: FB });

  // Q7 Balanced Essay Frame
  const eq3 = G(prepG); tr(eq3, 0, 146);
  E('rect', { x: -332, y: -62, width: 664, height: 128, rx: 16, fill: 'rgba(251,113,133,0.14)', stroke: ES11.accent, 'stroke-width': 2.5 }, eq3);
  T(eq3, 0, -32, 'PAPER 2 Q7 ANALYTICAL FRAME (130–150 WORDS)', { size: 18, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  T(eq3, 0, 2, '**Por un lado**, el matrimonio ofrece estabilidad y compromiso;', { size: 17.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  T(eq3, 0, 28, '**sin embargo**, hoy en día el matrimonio tradicional **ya no** es la única opción.', { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });
  T(eq3, 0, 52, '(ya no = no longer · avoids one-sided Band-3 essays!)', { size: 15, weight: 600, anchor: 'middle', fill: '#CBD5E1', font: FB });

  /* 5. Worked Q8: Future & Preterite casarse ('worked') */
  const workCard = es11Card(d.fg,
    '**WORKED Q8 — FUTURE & PRETERITE OF CASARSE**\n**1. Simple Future (yo):** Algún día _______ si encuentro a la persona adecuada.\n→ infinitive + accented **-é** (**casaré**) + **me** BEFORE finite verb → **me casaré**\n\n**2. Preterite (ellos):** Mis tíos _______ en Sevilla hace diez años.\n→ regular **-ar** preterite (**casaron**) + **se** → **se casaron** (NEVER drop **se**!)',
    { w: 718, size: 20.5, tab: 'WORKED EXAMPLE', tabCol: '#0F766E', stroke: ES11.good, boldFill: '#FFE45C' });

  d.shot(0, { conf: 'leo', cast: { leo: { x: 255, y: 465, s: 1.02, mood: 'shock' } } })
    .shot(at('vocab') - 0.05, { set: 'stage', cast: { idiom: { x: 205, y: 470, s: 0.95, mood: 'smug' } } })
    .shot(at('estatus') - 0.05, { set: 'room', cast: { tiempo: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('prepinf') - 0.05, { set: 'stage', cast: { vega: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('worked') - 0.05, { conf: 'acento', cast: { acento: { x: 255, y: 450, s: 1.02, mood: 'smug' } } });

  d.pop(discCmp, at('discovery') + 0.06, end('discovery') + 0.2, 780, 375);
  d.pop(vocG, at('vocab') + 0.06, end('vocab') + 0.2, 775, 385);
  d.pop(estCard, at('estatus') + 0.06, end('estatus') + 0.2, 775, 375);
  d.pop(prepG, at('prepinf') + 0.06, end('prepinf') + 0.2, 775, 385);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.25, 780, 375);

  return t => {
    d.upd(t);
    vocCards.forEach((c, i) => op(c, P(t, mid('vocab', 0.04 + i * 0.12), 0.20, pop)));
    op(eq1, P(t, mid('prepinf', 0.05), 0.24, pop));
    op(eq2, P(t, mid('prepinf', 0.36), 0.24, pop));
    op(eq3, P(t, mid('prepinf', 0.68), 0.26, pop));
  };
});
