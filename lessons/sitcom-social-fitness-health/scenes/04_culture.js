/* Scene 4: Cinema, music & reading reviews (culture).
   Showpieces:
   1. Animated Film Clapperboard (3-Tense Review Discipline: Preterite Viewing + zero accents
      on vi/vio, Present Plot tratar de, Imperfect Background),
   2. Grade-9 Cultural Review Lexicon & Gender-Trap Deck (el/la protagonista, C1 cognates),
   3. Print vs Digital Reading, papel double meaning, false friend la lectura, Hispanic cinema. */
scene('culture', S => {
  const { at, end, mid } = S;
  const d = es11Director(S);

  d.add('stage', es11StageBg(d.bg));
  d.add('room', es11Room(d.bg));
  d.who('acento'); d.who('tiempo'); d.who('idiom'); d.who('leo'); d.who('vega');

  /* 1. Discovery puzzle ('discovery') */
  const discCmp = es11Compare(d.fg,
    { title: 'GRADE-6 REVIEW ✗', col: ES11.bad, body: 'Ayer vi una película.\n**La película es sobre** un robot\ny **fue muy bueno**.\n\nWrong gender + literal “es sobre”!' },
    { title: 'GRADE-9 REVIEW ✓', col: ES11.good, body: 'Ayer vi una película.\n**Trata de** un robot\ny **fue inolvidable / entretenida**.\n\nIdiomatic **tratar de** + agreement!' },
    { w: 730 });

  /* 2. Showpiece: Animated Film Clapperboard — 3-Tense Review Discipline ('clapper') */
  const clapG = G(d.fg);
  // Main slate body
  E('rect', { x: -348, y: -178, width: 696, height: 422, rx: 18, fill: '#0F172A', stroke: '#CBD5E1', 'stroke-width': 4 }, clapG);
  // Lower fixed striped strip
  E('rect', { x: -348, y: -178, width: 696, height: 34, rx: 4, fill: '#1E293B', stroke: '#CBD5E1', 'stroke-width': 3 }, clapG);
  for (let i = 0; i < 8; i++) {
    const sx = -325 + i * 86;
    E('polygon', { points: `${sx},-178 ${sx + 34},-178 ${sx + 20},-144 ${sx - 14},-144`, fill: '#F8FAFC' }, clapG);
  }
  // Hinged top clapper arm (rotates open -> snaps shut!)
  const arm = G(clapG); tr(arm, -348, -178);
  E('rect', { x: 0, y: -36, width: 696, height: 36, rx: 6, fill: '#0F172A', stroke: '#FFE45C', 'stroke-width': 3 }, arm);
  for (let i = 0; i < 8; i++) {
    const sx = 22 + i * 86;
    E('polygon', { points: `${sx},-36 ${sx + 34},-36 ${sx + 48},0 ${sx + 14},0`, fill: '#FFE45C' }, arm);
  }

  T(clapG, 0, -110, '3-TENSE REVIEW DISCIPLINE — CINEMA & MUSIC', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const strips = [
    ['PRETERITE', 'Viewing event & verdict · ZERO accents on vi / vio!', '**Fui** al cine, **vimos** un documental, me **impresionó** muchísimo.', ES11.gold],
    ['PRESENT', 'Plot summary (tratar de = be about; + inf = try to!)', 'La historia **trata de** una científica que **descubre** un secreto.', ES11.good],
    ['IMPERFECT', 'Background description & atmosphere', 'El cine **estaba** lleno y la música **sonaba** altísima.', ES11.sky],
  ].map(([tag, sub, ex, col], i) => {
    const r = G(clapG); tr(r, 0, -40 + i * 110);
    E('rect', { x: -322, y: -44, width: 644, height: 92, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, r);
    E('rect', { x: -308, y: -32, width: 132, height: 34, rx: 8, fill: col }, r);
    T(r, -242, -9, tag, { size: 17, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(r, -162, -9, sub, { size: 15.5, weight: 700, fill: col, font: FB });
    T(r, -304, 28, ex, { size: 17.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    return r;
  });

  /* 3. Grade-9 Review Lexicon Grid ('lexicon') */
  const lexG = G(d.fg);
  E('rect', { x: -358, y: -236, width: 716, height: 472, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES11.gold, 'stroke-width': 4 }, lexG);
  T(lexG, 0, -194, 'GRADE-9 CULTURAL LEXICON (DITCH BUENO / ABURRIDO!)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const lexRows = [
    ['Plot / storyline', '**la trama / el argumento**', '**apasionante · predecible · compleja**', ES11.sky],
    ['Lead character', '**el / la protagonista** (-a both!)', '**creíble · carismático/a · conmovedor(a)**', ES11.accent],
    ['Soundtrack / lyrics', '**la banda sonora / la letra**', '**pegadiza · emotiva · inolvidable**', ES11.good],
    ['Special effects', '**los efectos especiales**', '**espectaculares · decepcionantes** (disappointing!)', ES11.violet],
  ].map(([en, es, adj, col], i) => {
    const r = G(lexG); tr(r, 0, -116 + i * 94);
    E('rect', { x: -330, y: -38, width: 660, height: 78, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -310, -8, `${en}:`, { size: 15, weight: 700, fill: '#94A3B8', font: FB });
    T(r, -155, -7, es, { size: 18, weight: 700, fill: '#FFFFFF', boldFill: col, font: FB });
    T(r, -310, 23, `Adjectives: ${adj}`, { size: 16, weight: 700, fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });
    return r;
  });

  /* 4. Reading Habits + False Friends + Hispanic Directors ('reading') */
  const readCard = es11Card(d.fg,
    '**READING HABITS, FALSE FRIENDS & REAL DIRECTORS**\n**Print vs e-books:** Prefiero leer **novelas en papel** para desconectar de las pantallas, **aunque** los **libros electrónicos** son más prácticos.\n\n• **papel** = “paper” OR “acting role” (**el papel principal**)\n• **la lectura** = reading (NOT lecture = **la conferencia**!)\n• Paper 3 gems: **Pedro Almodóvar** (Spain), **Guillermo del Toro** & **Alfonso Cuarón** (Mexico)!',
    { w: 715, size: 20, tab: 'READING & HISPANIC CINEMA', tabCol: '#7C3AED', stroke: ES11.violet, boldFill: '#FFE45C' });

  /* 5. Worked Horror-Film Review ('worked') */
  const workCard = es11Card(d.fg,
    '**WORKED BALANCED HORROR-FILM REVIEW**\n**Anoche vi** una película de terror que **trata de** una casa abandonada; **aunque** la banda sonora **era apasionante**, el final **fue bastante predecible**.\n\n• **vi** (Preterite, zero accent!) · **trata de** (Present plot)\n• **aunque** concession = instant justified-opinion credit!',
    { w: 715, size: 21, tab: 'WORKED REVIEW', tabCol: '#0F766E', stroke: ES11.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { conf: 'acento', cast: { acento: { x: 255, y: 450, s: 1.02, mood: 'annoyed' } } })
    .shot(at('clapper') - 0.05, { set: 'stage', cast: { tiempo: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('lexicon') - 0.05, { set: 'stage', cast: { idiom: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('reading') - 0.05, { set: 'room', cast: { leo: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { vega: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(discCmp, at('discovery') + 0.06, end('discovery') + 0.2, 780, 375);
  d.pop(clapG, at('clapper') + 0.06, end('clapper') + 0.2, 775, 405);
  d.pop(lexG, at('lexicon') + 0.06, end('lexicon') + 0.2, 775, 385);
  d.pop(readCard, at('reading') + 0.06, end('reading') + 0.2, 775, 375);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    const clapP = P(t, at('clapper') + 0.15, 0.55, easeOut);
    const armDeg = S.reduce ? 0 : lerp(-11, 0, clapP);
    tr(arm, -348, -178, 1, armDeg);
    strips.forEach((r, i) => op(r, P(t, mid('clapper', 0.08 + i * 0.28), 0.25, pop)));
    lexRows.forEach((r, i) => op(r, P(t, mid('lexicon', 0.08 + i * 0.20), 0.24, pop)));
  };
});
