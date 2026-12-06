/* Scene 1: School subjects, facilities & superlatives (school).
   Showpieces: Discovery Comparison, Exam Verbs & Accent Shift, Bespoke SVG 3-Rung
   Comparison & Superlative Ladder (tan… como / más… que / el más… de), Se me da/dan bien,
   C-A-L-A False Friends Board, Feminine 'el aula' Trap, High-Scoring Facilities, & Worked Gap. */
scene('school', S => {
  const { at, end, mid } = S;
  const d = es11Director(S);

  d.add('stage', es11StageBg(d.bg));
  d.add('room', es11Room(d.bg));
  d.who('vega'); d.who('acento'); d.who('tiempo'); d.who('idiom'); d.who('leo');

  /* 1. Discovery puzzle ('discovery') */
  const discCmp = es11Compare(d.fg,
    { title: 'SENTENCE 1 — FALSE FRIEND ✗', col: ES11.bad, body: '**Espero pasar mis exámenes.**\n**pasar** = spend time / sit through\n\nFIX: **Espero aprobar mis exámenes.**\n(**aprobar** = pass an exam!)' },
    { title: 'SENTENCE 2 — PREPOSITION ✗', col: ES11.gold, body: '**más difícil de la biología**\nComparisons take **QUE**, not **de**!\n\nFIX: **más difícil que la biología**\n(Save **de** for superlatives!)' },
    { w: 730 });

  /* 2. Exam Verbs & Accent Shift ('exams') */
  const examCard = es11Card(d.fg,
    '**EXAM VERBS & PLURAL ACCENT SHIFT**\n• **aprobar** (boot verb **o → ue**: **yo apruebo**) = to pass\n• **suspender** = to fail   ·   **presentarse a** = to sit\n• **pasar** = spend time (NOT pass an exam!)\n\n**el examen** (no accent) → **los exámenes** (accent on **á**!)',
    { w: 710, size: 22, tab: 'EXAMS & ACCENTS', tabCol: '#B91C1C', stroke: ES11.accent, boldFill: '#FFE45C' });

  /* 3. Showpiece: Bespoke SVG 3-Rung Comparison & Superlative Ladder ('ladder') */
  const ladG = G(d.fg);
  E('rect', { x: -355, y: -242, width: 710, height: 484, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES11.gold, 'stroke-width': 4 }, ladG);
  T(ladG, 0, -198, 'GRADE-9 COMPARISON & SUPERLATIVE LADDER', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Vertical side rails
  E('line', { x1: -292, y1: -148, x2: -292, y2: 192, stroke: '#475569', 'stroke-width': 6, 'stroke-linecap': 'round' }, ladG);
  E('line', { x1: 292, y1: -148, x2: 292, y2: 192, stroke: '#475569', 'stroke-width': 6, 'stroke-linecap': 'round' }, ladG);

  const rungs = [
    ['1. EQUALITY (=)', 'tan + adj + como', 'El español es **tan útil como** las matemáticas.', ES11.sky, 'rgba(56,189,248,0.14)'],
    ['2. INEQUALITY (+ / −)', 'más / menos + adj + QUE', '**La física es más exigente que el dibujo** · **mejor / peor que**', ES11.gold, 'rgba(245,183,49,0.14)'],
    ['3. SUPERLATIVE (TOP!)', 'el / la más + adj + DE (NEVER en!)', 'Es **el instituto más moderno de** la región.', ES11.good, 'rgba(34,197,94,0.16)'],
  ].map(([tag, pat, ex, col, fill], i) => {
    const r = G(ladG); tr(r, 0, 126 - i * 124);
    E('rect', { x: -278, y: -48, width: 556, height: 96, rx: 14, fill, stroke: col, 'stroke-width': 3 }, r);
    T(r, -256, -18, tag, { size: 18, weight: 800, fill: col });
    T(r, 258, -18, pat, { size: 17, weight: 800, anchor: 'end', fill: '#FFE45C' });
    T(r, -256, 22, ex, { size: 17.5, weight: 700, fill: '#F8FAFC', boldFill: col, font: FB });
    return r;
  });

  const climbArr = arrow(ladG, -324, 150, -324, -148, { color: ES11.gold, width: 6, head: 18 });

  /* 4. Se me da bien vs Se me dan bien ('semeda') */
  const daCmp = es11Compare(d.fg,
    { title: 'SINGULAR / INFINITIVE → DA', col: ES11.sky, body: '**Se me da bien el dibujo.**\n**Se me da fatal la informática.**\n\n**Se me da mejor la química que la historia.**' },
    { title: 'PLURAL NOUNS → DAN', col: ES11.good, body: '**Se me dan muy bien las ciencias.**\n**Se me dan bien los idiomas.**\n\nAlso plural: **Me encantan las matemáticas!**' },
    { w: 730 });

  /* 5. Showpiece: C-A-L-A False Friends Board ('falsefriends') */
  const calaG = G(d.fg);
  E('rect', { x: -355, y: -242, width: 710, height: 484, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES11.bad, 'stroke-width': 4 }, calaG);
  T(calaG, 0, -198, 'HOOK C-A-L-A — 4 SCHOOL FALSE FRIENDS', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const cRows = [
    ['C', 'el colegio', '= school (primary / all-through) · University = **la universidad**!', '#F59E0B'],
    ['A', 'asistir a', '= to attend (needs **a**!) · To serve = **atender a**!', '#EC4899'],
    ['L', 'la librería', '= bookshop (buy books) · Library = **la biblioteca**!', '#38BDF8'],
    ['A', 'aprobar', '= to pass an exam (**apruebo**) · NOT **pasar**!', '#22C55E'],
  ].map(([let_, sp, desc, col], i) => {
    const r = G(calaG); tr(r, 0, -118 + i * 94);
    E('rect', { x: -326, y: -36, width: 652, height: 74, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
    E('rect', { x: -312, y: -24, width: 48, height: 48, rx: 10, fill: col }, r);
    T(r, -288, 9, let_, { size: 28, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(r, -248, -4, sp, { size: 21, weight: 800, fill: col });
    T(r, -248, 22, desc, { size: 16.5, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
    return r;
  });

  /* 6. Feminine 'el aula' Trap ('aula') */
  const aulaCard = es11Card(d.fg,
    '**THE “EL AULA” FEMININE TRAP**\n**aula** (classroom) is **FEMININE** — like **el agua, el águila, el hambre**!\n\n• Singular right before stressed **a-**: swap **la → el** to avoid **la aula**:\n  **el aula espaciosa**  ·  **un aula bien equipada** (fem. adj!)\n• Plural returns to **las**: **las aulas modernas**!',
    { w: 710, size: 22, tab: 'GENDER EXCEPTION', tabCol: '#7C3AED', stroke: ES11.violet, boldFill: '#FFE45C' });

  /* 7. High-Scoring Facilities ('facilities') */
  const facSteps = es11Steps(d.fg, 'HIGH-SCORING SCHOOL FACILITIES PHRASES', [
    ['cuenta con', '**cuenta con** laboratorios y salón de actos'],
    ['dispone de', '**dispone de** pistas deportivas excelentes'],
    ['asisto a', '**Asisto a** un colegio mixto (needs **a**!)'],
    ['repaso en', '**Repaso en la biblioteca** (NOT librería!)'],
  ], { w: 730, stroke: ES11.teal });

  /* 8. Worked Paper 2 Gap ('worked') */
  const workCard = es11Card(d.fg,
    '**WORKED PAPER 2 GAP — SUPERLATIVE + BOOT VERB**\n**La química es la asignatura más difícil _____ mi instituto.**\n• Superlative “in” is ALWAYS **de** (never **en**!)\n• No **del** here because **mi** replaces **el** → Answer: **de**\n\n**Si repaso todos los días, siempre _____ mis exámenes.**\n• **aprobar** (boot verb **o → ue**) → Answer: **apruebo**',
    { w: 715, size: 21, tab: 'WORKED EXAMPLE', tabCol: '#0F766E', stroke: ES11.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { vega: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('exams') - 0.05, { conf: 'acento', cast: { acento: { x: 255, y: 450, s: 1.02, mood: 'smug' } } })
    .shot(at('ladder') - 0.05, { set: 'stage', cast: { tiempo: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('semeda') - 0.05, { set: 'room', cast: { idiom: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('falsefriends') - 0.05, { set: 'stage', cast: { acento: { x: 205, y: 470, s: 0.96, mood: 'shock' } } })
    .shot(at('aula') - 0.05, { conf: 'acento', cast: { acento: { x: 255, y: 450, s: 1.02, mood: 'smug' } } })
    .shot(at('facilities') - 0.05, { set: 'room', cast: { vega: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { vega: { x: 205, y: 495, s: 0.94, mood: 'smug' } } });

  d.pop(discCmp, at('discovery') + 0.06, end('discovery') + 0.2, 775, 375);
  d.pop(examCard, at('exams') + 0.06, end('exams') + 0.2, 780, 375);
  d.pop(ladG, at('ladder') + 0.06, end('ladder') + 0.2, 775, 385);
  d.pop(daCmp, at('semeda') + 0.06, end('semeda') + 0.2, 775, 375);
  d.pop(calaG, at('falsefriends') + 0.06, end('falsefriends') + 0.2, 775, 385);
  d.pop(aulaCard, at('aula') + 0.06, end('aula') + 0.2, 780, 375);
  d.pop(facSteps, at('facilities') + 0.06, end('facilities') + 0.2, 775, 380);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.25, 775, 378);

  return t => {
    d.upd(t);
    rungs.forEach((r, i) => op(r, P(t, mid('ladder', 0.06 + i * 0.24), 0.24, pop)));
    climbArr.set(P(t, mid('ladder', 0.10), 1.4, ease));
    cRows.forEach((r, i) => op(r, P(t, mid('falsefriends', 0.06 + i * 0.18), 0.24, pop)));
    facSteps.step(1 + 3 * P(t, at('facilities') + 0.15, Math.max(1, end('facilities') - at('facilities') - 0.6), linear));
  };
});
