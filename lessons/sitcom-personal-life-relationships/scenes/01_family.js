/* Scene 1: Family, character & reciprocal verbs (family).
   Showpieces:
   1. Animated Relationship & Reciprocal Reflexive Matrix (me llevo / nos llevamos)
   2. False-Friend Alert Board (sensible vs sensato/a, los parientes vs los padres,
      plus la sobremesa & los dos apellidos). */
scene('family', S => {
  const { at, end, mid } = S;
  const d = es11Director(S);

  d.add('stage', es11StageBg(d.bg));
  d.add('room', es11Room(d.bg));
  d.who('vega'); d.who('tiempo'); d.who('idiom'); d.who('acento'); d.who('leo');

  /* 1. Discovery: 3 hidden traps ('discovery') */
  const discCmp = es11Compare(d.fg,
    { title: '3 EXAMINER TRAPS ✗', col: ES11.bad, body: '**Soy dieciséis años**\n(NEVER ser for age!)\n**mi familia son comprensivos**\n(la familia = singular fem.!)\n**confío a ellos** (wrong prep.!)' },
    { title: 'GRADE-9 FIXES ✓', col: ES11.good, body: '**Tengo dieciséis años**\n(tener: tenía / cumplí diez)\n**mi familia es muy unida**\n(plural: **mis padres son…**)\n**confío en ellos** (accent **í**!)' },
    { w: 730 });

  /* 2. Showpiece 1: Relationship & Reciprocal Reflexive Matrix ('reflexives') */
  const matG = G(d.fg);
  E('rect', { x: -358, y: -242, width: 716, height: 484, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES11.gold, 'stroke-width': 4 }, matG);
  T(matG, 0, -198, 'RELATIONSHIP & RECIPROCAL REFLEXIVE MATRIX', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Column headers
  E('rect', { x: -334, y: -176, width: 668, height: 38, rx: 10, fill: 'rgba(245,183,49,0.18)', stroke: ES11.gold, 'stroke-width': 2 }, matG);
  T(matG, -318, -151, 'VERB + PREP', { size: 16, weight: 800, fill: '#FFE45C' });
  T(matG, -102, -151, 'YO (REFLEXIVE)', { size: 16, weight: 800, fill: '#38BDF8' });
  T(matG, 114, -151, 'NOSOTROS (EACH OTHER)', { size: 16, weight: 800, fill: '#56D69B' });

  const matRows = [
    ['llevarse bien CON', 'me llevo bien con…', 'nos llevamos genial', ES11.good],
    ['parecerse A', 'me parezco (-zco!)', 'nos parecemos mucho', ES11.sky],
    ['pelearse CON / POR', 'me peleo con él', 'nos peleamos por tonterías', ES11.accent],
    ['confiar EN', 'confío en mi amiga', 'confiamos el uno en el otro', ES11.gold],
    ['apoyar A (pers. a)', 'apoyo a mis primos', 'nos apoyamos siempre', ES11.violet],
  ].map(([v, yo, nos, col], i) => {
    const r = G(matG); tr(r, 0, -104 + i * 62);
    E('rect', { x: -334, y: -24, width: 668, height: 52, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.2 }, r);
    T(r, -320, 6, v, { size: 16.5, weight: 800, fill: col });
    T(r, -102, 6, yo, { size: 16.5, weight: 700, fill: '#F8FAFC', font: FB });
    T(r, 114, 6, nos, { size: 16.5, weight: 700, fill: '#D1FAE5', font: FB });
    return r;
  });

  E('rect', { x: -334, y: 184, width: 668, height: 42, rx: 10, fill: 'rgba(56,189,248,0.16)', stroke: ES11.sky, 'stroke-width': 2 }, matG);
  T(matG, 0, 211, 'Plural nos / os / se = “each other” · Transitive: llevo una mochila ≠ nos llevamos bien!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E0F2FE', font: FB });

  /* 3. Fixed Prepositions Steps ('preps') */
  const prepSteps = es11Steps(d.fg, 'LOCK IN FIXED VERB PREPOSITIONS (NEVER GUESS!)', [
    ['CON (+ mí/ti)', '**llevarse bien con** · **conmigo / contigo**'],
    ['CON / POR', '**pelearse con** (person) · **por** (topic)'],
    ['A / EN / DE', '**parecerse a · confiar en · enamorarse de**'],
    ['CAER BIEN', '1: **me cae bien** · plural: **me caen bien**'],
  ], { w: 735, stroke: ES11.gold });

  /* 4. Precision Character Adjectives ('adjectives') */
  const adjCard = es11Card(d.fg,
    '**DITCH TIRED “BUENO / SIMPÁTICO” — CHECK AGREEMENT!**\n• **-o / -a**: **comprensivo/a, cariñoso/a, terco/a, maduro/a, orgulloso/a, celoso/a, sensato/a**\n• **-or → -ora**: **hablador → habladora**, **trabajador → trabajadora**\n• **Invariable (-e / -ista / cons.)**: **paciente, independiente, fiel (fieles)**,\n  **egoísta** (el hermano **egoísta** — NEVER **egoísto**!)\n• **Nuance:** **Aunque** mi hermano es terco, siempre puedo contar con él.',
    { w: 718, size: 20.5, tab: 'GRADE-9 CHARACTER', tabCol: '#B91C1C', stroke: ES11.accent, boldFill: '#FFE45C' });

  /* 5. Showpiece 2: False-Friend Alert Board + Hispanic Culture ('falsefriends') */
  const ffG = G(d.fg);
  E('rect', { x: -358, y: -242, width: 716, height: 484, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: '#EF4444', 'stroke-width': 4 }, ffG);
  E('rect', { x: -338, y: -222, width: 676, height: 46, rx: 12, fill: '#991B1B' }, ffG);
  T(ffG, 0, -191, 'FALSE-FRIEND ALERT BOARD (STRICTLY FROM AREA C)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Card 1: sensible vs sensato
  const ff1 = G(ffG); tr(ff1, -172, -62);
  E('rect', { x: -162, y: -96, width: 324, height: 192, rx: 16, fill: 'rgba(245,183,49,0.12)', stroke: ES11.gold, 'stroke-width': 3 }, ff1);
  T(ff1, 0, -64, 'SENSIBLE vs SENSATO/A', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ff1, 0, -26, '✗ **sensible** = emotionally **sensitive**', { size: 17, weight: 700, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FFFFFF', font: FB });
  T(ff1, 0, 12, '✓ **sensato/a** = **sensible**, wise', { size: 17, weight: 700, anchor: 'middle', fill: '#86EFAC', boldFill: '#FFFFFF', font: FB });
  E('rect', { x: -144, y: 36, width: 288, height: 42, rx: 10, fill: 'rgba(34,197,94,0.22)', stroke: ES11.good, 'stroke-width': 2 }, ff1);
  T(ff1, 0, 62, 'sensaTo = T for Thoughtful!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Card 2: los parientes vs los padres
  const ff2 = G(ffG); tr(ff2, 172, -62);
  E('rect', { x: -162, y: -96, width: 324, height: 192, rx: 16, fill: 'rgba(167,139,250,0.14)', stroke: ES11.violet, 'stroke-width': 3 }, ff2);
  T(ff2, 0, -64, 'PARIENTES vs PADRES', { size: 20, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  T(ff2, 0, -26, '✗ **los parientes** = **relatives**', { size: 17, weight: 700, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FFFFFF', font: FB });
  T(ff2, 0, 12, '✓ **los padres** = **parents**', { size: 17, weight: 700, anchor: 'middle', fill: '#86EFAC', boldFill: '#FFFFFF', font: FB });
  E('rect', { x: -144, y: 36, width: 288, height: 42, rx: 10, fill: 'rgba(167,139,250,0.2)', stroke: ES11.violet, 'stroke-width': 2 }, ff2);
  T(ff2, 0, 62, 'Never mix relatives & parents!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#F8FAFC' });

  // Bottom Culture Strip: la sobremesa + los dos apellidos
  const cult = G(ffG); tr(cult, 0, 134);
  E('rect', { x: -334, y: -74, width: 668, height: 158, rx: 16, fill: 'rgba(20,184,166,0.16)', stroke: ES11.teal, 'stroke-width': 2.5 }, cult);
  T(cult, 0, -40, 'HISPANIC FAMILY CULTURE — PAPER 2 & 3 GOLD', { size: 19, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  T(cult, 0, -4, '**La sobremesa:** Lingering 1–2 hrs after Sunday lunch across 3 generations!', { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  T(cult, 0, 30, '**Los dos apellidos:** Two surnames (father + mother; free order in Spain since 2017).', { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  T(cult, 0, 62, 'Spouses keep their own surnames on marriage — celebrating both families!', { size: 16, weight: 600, anchor: 'middle', fill: '#CBD5E1', font: FB });

  /* 6. Worked Example ('worked') */
  const workCard = es11Card(d.fg,
    '**WORKED PAPER 2 Q8 — PRESENT INDICATIVE**\n**1.** Yo _______ (**parecerse**) mucho a mi abuelo paterno.\n→ vowel + **-cer** adds **-zc-** (**parezco**) + **me** → **me parezco**\n\n**2.** Mi hermano menor y yo _______ (**llevarse**) fenomenal aunque a veces discutimos.\n→ **nosotros** reciprocal (**nos** + **llevamos**) → **nos llevamos**',
    { w: 718, size: 21, tab: 'WORKED EXAMPLE', tabCol: '#0F766E', stroke: ES11.good, boldFill: '#FFE45C' });

  d.shot(0, { set: 'stage', cast: { vega: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('reflexives') - 0.05, { set: 'stage', cast: { tiempo: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('preps') - 0.05, { set: 'room', cast: { idiom: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('adjectives') - 0.05, { conf: 'acento', cast: { acento: { x: 255, y: 450, s: 1.02, mood: 'happy' } } })
    .shot(at('falsefriends') - 0.05, { set: 'stage', cast: { idiom: { x: 205, y: 470, s: 0.95, mood: 'shock' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { vega: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(discCmp, at('discovery') + 0.06, end('discovery') + 0.2, 775, 375);
  d.pop(matG, at('reflexives') + 0.06, end('reflexives') + 0.2, 775, 385);
  d.pop(prepSteps, at('preps') + 0.06, end('preps') + 0.2, 775, 380);
  d.pop(adjCard, at('adjectives') + 0.06, end('adjectives') + 0.2, 780, 380);
  d.pop(ffG, at('falsefriends') + 0.06, end('falsefriends') + 0.2, 775, 385);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    matRows.forEach((r, i) => op(r, P(t, mid('reflexives', 0.05 + i * 0.14), 0.22, pop)));
    prepSteps.step(1 + 3 * P(t, at('preps') + 0.2, Math.max(1, end('preps') - at('preps') - 0.8), linear));
    op(ff1, P(t, mid('falsefriends', 0.06), 0.24, pop));
    op(ff2, P(t, mid('falsefriends', 0.34), 0.24, pop));
    op(cult, P(t, mid('falsefriends', 0.62), 0.26, pop));
  };
});
