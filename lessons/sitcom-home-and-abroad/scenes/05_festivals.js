/* Scene 5: Festivals, passive se & Grade-9 upgrade (festivals).
   Showpieces: Las Fallas Passive 'se' Discovery, Passive 'se' Agreement Board, Bespoke
   animated SVG 5 Hispanic Festivals Cultural Passport, Paper 2 Q8 Worked Example +
   3 False-Friend Danger Bar, and Bespoke animated SVG Grade-6 → Grade-9 Multi-Tense
   Upgrade Transformation (including Hypothetical 'Si tuviera… viajaría…' Clause). */
scene('festivals', S => {
  const { at, end, mid } = S;
  const d = es11Director(S);

  d.add('stage', es11StageBg(d.bg));
  d.add('room', es11Room(d.bg));
  d.who('vega'); d.who('tiempo'); d.who('idiom'); d.who('acento'); d.who('leo');

  /* 1. Las Fallas Passive 'se' Discovery ('discovery') */
  const discCmp = es11Compare(d.fg,
    { title: 'SINGULAR NOUN → 3rd SG.', col: ES11.sky, body: '**La fiesta se celebra en marzo.**\n(The festival is celebrated in March.)\n\nSubject = **la fiesta** (singular) → **celebra**!' },
    { title: 'PLURAL NOUN → 3rd PL.', col: ES11.gold, body: '**Se queman enormes monumentos.**\n(Huge monuments are burned.)\n\nSubject = **monumentos** (plural) → **queman**!' },
    { w: 730 });

  /* 2. Passive 'se' Rule Card ('passivese') */
  const pasCard = es11Card(d.fg,
    '**PASSIVE SE (PASIVA REFLEJA)**\nNative Spanish prefers crisp **se + verb** over heavy **son quemados**:\n\n• **se** + 3rd singular + singular noun / infinitive:\n  **En mi país se come muy bien · Se celebra una fiesta increíble.**\n• **se** + 3rd plural + plural noun:\n  **Se cantan canciones tradicionales · Se lanzan tomates.**',
    { w: 715, size: 21, tab: 'GRAMMAR SWITCH', tabCol: '#7C3AED', stroke: ES11.violet, boldFill: '#FFE45C' });

  /* 3. Showpiece: Bespoke SVG 5 Hispanic Festivals Cultural Passport ('fivefest') */
  const festG = G(d.fg);
  E('rect', { x: -355, y: -245, width: 710, height: 490, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES11.gold, 'stroke-width': 4 }, festG);
  T(festG, 0, -204, '5 HISPANIC FESTIVALS — EDEXCEL 4SP1 PASSPORT', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const fRows = [
    ['Las Fallas', 'Valencia · 15–19 Mar', '**Se construyen** ninots, 2 p.m. mascletà, **se queman** (la Cremà)', '#F97316'],
    ['La Tomatina', 'Buñol · Last Wed Aug', 'Participants **se reúnen** y **se lanzan** 100+ tonnes of tomatoes', '#EF4444'],
    ['Sanfermines', 'Pamplona · 6–14 Jul', 'White clothes + red scarf · cada mañana **se corre** el encierro', '#EC4899'],
    ['Semana Santa', 'Seville / Málaga · Mar/Apr', '**Se organizan** procesiones solemnes con pasos y tambores', '#A78BFA'],
    ['Día de los Muertos', 'Mexico · 1–2 Nov', '**Se montan** altares (ofrendas), marigolds & calaveras de azúcar', '#22C55E'],
  ].map(([name, when, desc, col], i) => {
    const r = G(festG); tr(r, 0, -142 + i * 82);
    E('rect', { x: -326, y: -33, width: 652, height: 68, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
    E('rect', { x: -326, y: -33, width: 10, height: 68, rx: 5, fill: col }, r);
    T(r, -304, -5, name, { size: 20, weight: 800, fill: col });
    T(r, 310, -5, when, { size: 15, weight: 700, anchor: 'end', fill: '#CBD5E1', font: FB });
    T(r, -304, 21, desc, { size: 16, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
    return r;
  });

  /* 4. Worked Q8 + 3 False Friends ('worked') */
  const wfG = G(d.fg);
  const q8Card = es11Card(wfG,
    '**WORKED PAPER 2 Q8:** En Buñol se **lanzan** miles de tomates.\n(Plural **miles de tomates** → 3rd-person plural **lanzan**!)',
    { w: 715, size: 22, tab: 'WORKED Q8', tabCol: '#0F766E', stroke: ES11.good, boldFill: '#FFE45C' });
  tr(q8Card, 0, -124);

  const ffBox = G(wfG); tr(ffBox, 0, 88);
  E('rect', { x: -357, y: -112, width: 714, height: 226, rx: 20, fill: 'rgba(15,23,42,0.97)', stroke: ES11.bad, 'stroke-width': 3.5 }, ffBox);
  T(ffBox, 0, -76, '3 HIGH-TRAP FALSE FRIENDS (PAPER 1 & 2)', { size: 21, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  [
    ['asistir a', '= to attend (needs **a**! NOT to help = ayudar)'],
    ['la costumbre', '= custom / tradition (fancy dress = **el disfraz**)'],
    ['largo', '= long (**el largo viaje** · NOT large!)'],
  ].forEach(([w, mean], i) => {
    const y = -34 + i * 50;
    E('rect', { x: -334, y: y - 20, width: 146, height: 38, rx: 9, fill: 'rgba(239,68,68,0.2)', stroke: '#EF4444', 'stroke-width': 2 }, ffBox);
    T(ffBox, -261, y + 6, w, { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(ffBox, -174, y + 6, mean, { size: 16, weight: 700, fill: '#F8FAFC', boldFill: '#56D69B', font: FB });
  });

  /* 5. Showpiece: Grade-6 Present Draft → Grade-9 Multi-Tense Upgrade ('upgrade') */
  const upG = G(d.fg);
  E('rect', { x: -355, y: -245, width: 710, height: 490, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES11.good, 'stroke-width': 4 }, upG);
  T(upG, 0, -204, 'GRADE-6 DRAFT → GRADE-9 MULTI-TENSE UPGRADE', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Grade-6 crossed bar
  const g6 = G(upG); tr(g6, 0, -142);
  E('rect', { x: -326, y: -28, width: 652, height: 56, rx: 12, fill: 'rgba(239,68,68,0.16)', stroke: '#EF4444', 'stroke-width': 2.5 }, g6);
  T(g6, -304, 6, 'GRADE 6: Me gusta Las Fallas. Hay fuego y es divertido.', { size: 19, weight: 700, fill: '#FCA5A5', font: FB });
  const g6Strike = strike(g6, -308, 0, 295, '#EF4444');

  // 3 Grade-9 Time-Frame Tiers
  const tiers = [
    ['PAST (Pret + Imp)', 'El año pasado **asistí a** Las Fallas; el ambiente **era** inolvidable y **vi** cómo **se quemaron** los monumentos. **¡Valió la pena!**', ES11.violet],
    ['PRESENT (Pros/Cons)', 'Hoy en día atrae a millones; **por un lado** genera empleo y turismo, **sin embargo** produce mucha basura y ruido.', ES11.sky],
    ['FUTURE / COND.', 'En el futuro **me encantaría** ir a México para **vivir** el Día de los Muertos en persona.', ES11.gold],
  ].map(([tag, text, col], i) => {
    const r = G(upG); tr(r, 0, -40 + i * 102);
    E('rect', { x: -326, y: -42, width: 652, height: 86, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -304, -14, tag, { size: 17, weight: 800, fill: col });
    const lns = es11Wrap(text, 17, 610, FB, 700);
    lns.forEach((ln, k) => T(r, -304, 12 + k * 23, ln, { size: 17, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB }));
    return r;
  });

  /* 6. Hypothetical Si Clause Crown Card ('siclause') */
  const siG = G(d.fg);
  const siCard = es11Card(siG,
    '**GRADE-9 HYPOTHETICAL SI CLAUSE**\n**Imperfect Subjunctive (-ra)** + **Conditional (-ía = would)**\n\n**Si tuviera** más tiempo y dinero,\n**viajaría** por Sudamérica y **me alojaría** en un parador.\n\nRULE: NEVER put the conditional right after **si** (NOT Si tendría)!',
    { w: 715, size: 22, tab: 'GRADE-9 CLINCHER', tabCol: '#B45309', stroke: ES11.gold, boldFill: '#FFE45C' });
  tr(siCard, 0, -24);
  const g9Stamp = es11Stamp(siG, 'GRADE 9 CLINCHER!', '#22C55E');

  /* Shots */
  d.shot(0, { set: 'stage', cast: { vega: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('passivese') - 0.05, { set: 'stage', cast: { tiempo: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('fivefest') - 0.05, { set: 'stage', cast: { idiom: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('worked') - 0.05, { conf: 'acento', cast: { acento: { x: 255, y: 450, s: 1.02, mood: 'shock' } } })
    .shot(at('upgrade') - 0.05, { set: 'room', cast: { vega: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('siclause') - 0.05, { conf: 'idiom', cast: { idiom: { x: 255, y: 450, s: 1.02, mood: 'smug' } } });

  d.pop(discCmp, at('discovery') + 0.06, end('discovery') + 0.2, 775, 375);
  d.pop(pasCard, at('passivese') + 0.06, end('passivese') + 0.2, 775, 375);
  d.pop(festG, at('fivefest') + 0.06, end('fivefest') + 0.2, 775, 385);
  d.pop(wfG, at('worked') + 0.06, end('worked') + 0.2, 780, 385);
  d.pop(upG, at('upgrade') + 0.06, end('upgrade') + 0.2, 775, 385);
  d.pop(siG, at('siclause') + 0.06, end('siclause') + 0.25, 780, 365);

  return t => {
    d.upd(t);
    fRows.forEach((r, i) => op(r, P(t, mid('fivefest', 0.03 + i * 0.14), 0.22, pop)));
    g6Strike.set(P(t, mid('upgrade', 0.06), 0.32, ease));
    tiers.forEach((r, i) => op(r, P(t, mid('upgrade', 0.12 + i * 0.22), 0.25, pop)));
    const stOn = t >= mid('siclause', 0.55);
    op(g9Stamp, stOn ? 1 : 0);
    if (stOn) { tr(g9Stamp, 0, 198, 0.78); g9Stamp.set(P(t, mid('siclause', 0.55), 0.38, linear)); }
  };
});
