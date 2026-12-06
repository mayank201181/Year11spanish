/* Scene 2: School rules, uniform debates & academic pressure (rules).
   Showpieces: Bespoke animated SVG School Rules Switchboard (Track A Bare Infinitive vs
   Track B QUE + Present Subjunctive), Anti-Gerund & Passive 'se' Board, Worked Q8 'usemos',
   Bespoke animated SVG School Rules & Uniform Opinion Board (Pros vs Cons), Hispanic School
   Culture, and Academic Pressure + Grade-9 'Si fuera el director…' Hypothetical. */
scene('rules', S => {
  const { at, end, mid } = S;
  const d = es11Director(S);

  d.add('stage', es11StageBg(d.bg));
  d.add('room', es11Room(d.bg));
  d.who('leo'); d.who('tiempo'); d.who('acento'); d.who('vega'); d.who('idiom');

  /* 1. Discovery puzzle ('discovery') */
  const discCmp = es11Compare(d.fg,
    { title: 'ERROR 1 — EXTRA “PARA” ✗', col: ES11.bad, body: '**Está prohibido para usar el móvil.**\nImpersonal rule expressions NEVER take **para**!\n\nFIX: **Está prohibido usar el móvil.**' },
    { title: 'ERROR 2 — MOOD FLIP ✗', col: ES11.gold, body: '**Es injusto que tenemos deberes.**\n**Es injusto que** = WEIRDO judgement + subject!\n\nFIX: **Es injusto que tengamos deberes.**' },
    { w: 730 });

  /* 2. Showpiece 1: Bespoke animated SVG School Rules Switchboard ('switchboard') */
  const swG = G(d.fg);
  E('rect', { x: -355, y: -245, width: 710, height: 490, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES11.gold, 'stroke-width': 4 }, swG);
  T(swG, 0, -204, 'SCHOOL RULES SWITCHBOARD: INFINITIVE vs SUBJUNCTIVE', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Animated central toggle bar
  E('rect', { x: -130, y: -178, width: 260, height: 34, rx: 17, fill: '#1E293B', stroke: '#64748B', 'stroke-width': 2.5 }, swG);
  T(swG, -68, -155, 'NO “QUE”', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(swG, 68, -155, '+ “QUE”', { size: 15, weight: 800, anchor: 'middle', fill: '#A78BFA' });
  const knob = E('rect', { x: -124, y: -173, width: 120, height: 24, rx: 12, fill: 'rgba(86,214,155,0.28)', stroke: '#56D69B', 'stroke-width': 2.5 }, swG);

  // Track A panel (Left)
  const trA = G(swG); tr(trA, -172, 42);
  E('rect', { x: -162, y: -168, width: 324, height: 336, rx: 16, fill: 'rgba(16,185,129,0.14)', stroke: ES11.good, 'stroke-width': 3 }, trA);
  T(trA, 0, -132, 'TRACK A: GENERAL RULE', { size: 18, weight: 800, anchor: 'middle', fill: ES11.good });
  T(trA, 0, -104, 'NO “que” → BARE INFINITIVE', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  [
    '**Hay que** llevar uniforme.',
    '**Se debe** llegar puntual.',
    '**No se permite** comer chicle.',
    '**Está prohibido** usar el móvil.',
  ].forEach((ln, i) => {
    E('rect', { x: -146, y: -82 + i * 58, width: 292, height: 46, rx: 10, fill: 'rgba(15,23,42,0.75)' }, trA);
    T(trA, -134, -52 + i * 58, ln, { size: 16, weight: 700, fill: '#F8FAFC', boldFill: '#56D69B', font: FB });
  });

  // Track B panel (Right)
  const trB = G(swG); tr(trB, 172, 42);
  E('rect', { x: -162, y: -168, width: 324, height: 336, rx: 16, fill: 'rgba(139,92,246,0.15)', stroke: ES11.violet, 'stroke-width': 3 }, trB);
  T(trB, 0, -132, 'TRACK B: SPECIFIC SUBJECT', { size: 18, weight: 800, anchor: 'middle', fill: ES11.violet });
  T(trB, 0, -104, '“que” → PRESENT SUBJUNCTIVE', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  [
    '**Es obligatorio que** lleven…',
    '**El director exige que** lleguemos.',
    '**No permiten que** comamos…',
    '**Es injusto que** tengamos…',
  ].forEach((ln, i) => {
    E('rect', { x: -146, y: -82 + i * 58, width: 292, height: 46, rx: 10, fill: 'rgba(15,23,42,0.75)' }, trB);
    T(trB, -134, -52 + i * 58, ln, { size: 16, weight: 700, fill: '#F8FAFC', boldFill: '#C4B5FD', font: FB });
  });

  /* 3. Anti-Gerund & Passive 'se' Agreement ('gerund') */
  const gerCmp = es11Compare(d.fg,
    { title: 'NO GERUND AS SUBJECT!', col: ES11.bad, body: '✗ **Está prohibido corriendo.**\n✓ **Está prohibido correr** en los pasillos.\n\nSpanish uses the **infinitive** as a verbal noun!' },
    { title: 'PASSIVE “SE” AGREEMENT', col: ES11.good, body: 'Singular / Infinitive:\n**No se permite usar el móvil.**\n\nPlural noun subject:\n**No se permiten teléfonos móviles / joyas.**' },
    { w: 730 });

  /* 4. Worked Paper 2 Q8 ('worked') */
  const workCard = es11Card(d.fg,
    '**WORKED PAPER 2 Q8 — RULES SWITCHBOARD**\n**…que los profesores no permitan que nosotros _____ el móvil.**\n1. **no permitan que** + new subject → **Present Subjunctive**\n2. Present **yo** (**uso**) → drop **-o** (**us-**) + opposite **-emos** = **usemos**\n\n**En mi instituto está prohibido _____ maquillaje.** (No **que**!)\n→ Bare infinitive: **llevar**',
    { w: 715, size: 21, tab: 'WORKED Q8', tabCol: '#0F766E', stroke: ES11.good, boldFill: '#FFE45C' });

  /* 5. Showpiece 2: Bespoke animated SVG School Rules & Uniform Opinion Board ('uniform') */
  const uniG = G(d.fg);
  E('rect', { x: -355, y: -245, width: 710, height: 490, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES11.gold, 'stroke-width': 4 }, uniG);
  T(uniG, 0, -204, 'EL UNIFORME ESCOLAR — BALANCED OPINION BOARD', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left Pros Column
  const proCol = G(uniG); tr(proCol, -172, -16);
  E('rect', { x: -162, y: -154, width: 324, height: 298, rx: 16, fill: 'rgba(34,197,94,0.14)', stroke: ES11.good, 'stroke-width': 3 }, proCol);
  T(proCol, 0, -120, 'POR UN LADO · A FAVOR', { size: 19, weight: 800, anchor: 'middle', fill: ES11.good });
  const proItems = [
    ['Fomenta la igualdad social', 'promotes equality among pupils'],
    ['Ahorra tiempo por la mañana', 'saves time getting ready'],
    ['Evita el acoso escolar', 'stops designer-brand bullying'],
  ].map(([sp, en], i) => {
    const r = G(proCol); tr(r, 0, -64 + i * 76);
    E('rect', { x: -146, y: -28, width: 292, height: 60, rx: 10, fill: 'rgba(15,23,42,0.75)' }, r);
    tr(tick(r, 9, '#56D69B'), -126, 0);
    T(r, -106, -4, sp, { size: 15.5, weight: 800, fill: '#FFFFFF' });
    T(r, -106, 18, en, { size: 13.5, weight: 600, fill: '#CBD5E1', font: FB });
    return r;
  });

  // Right Cons Column
  const conCol = G(uniG); tr(conCol, 172, -16);
  E('rect', { x: -162, y: -154, width: 324, height: 298, rx: 16, fill: 'rgba(255,107,107,0.14)', stroke: ES11.bad, 'stroke-width': 3 }, conCol);
  T(conCol, 0, -120, 'POR OTRO LADO · EN CONTRA', { size: 18, weight: 800, anchor: 'middle', fill: ES11.bad });
  const conItems = [
    ['Limita la personalidad', 'restricts individual expression'],
    ['Es caro e incómodo', 'especially ties in hot weather!'],
    ['No mejora las notas', 'does not improve exam grades'],
  ].map(([sp, en], i) => {
    const r = G(conCol); tr(r, 0, -64 + i * 76);
    E('rect', { x: -146, y: -28, width: 292, height: 60, rx: 10, fill: 'rgba(15,23,42,0.75)' }, r);
    tr(cross(r, 8, '#FF6B6B'), -126, 0);
    T(r, -106, -4, sp, { size: 15.5, weight: 800, fill: '#FFFFFF' });
    T(r, -106, 18, en, { size: 13.5, weight: 600, fill: '#CBD5E1', font: FB });
    return r;
  });

  // Bottom verdict strip
  const uniBar = G(uniG); tr(uniBar, 0, 184);
  E('rect', { x: -334, y: -32, width: 668, height: 64, rx: 14, fill: 'rgba(245,183,49,0.18)', stroke: ES11.gold, 'stroke-width': 2.5 }, uniBar);
  T(uniBar, 0, -4, '**Paper 2 Q7 & Paper 3 Strategy:** Give **1 pro + 1 con** before your justified verdict!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(uniBar, 0, 20, 'Never stop at “Sí, llevo uniforme” — expand with opinion + reason + hypothetical!', { size: 15, weight: 600, anchor: 'middle', fill: '#E2E8F0', font: FB });

  /* 6. Cultural Contrast ('culture') */
  const cultCard = es11Card(d.fg,
    '**HISPANIC SCHOOL CULTURE (REAL-WORLD EDGE)**\n• **Spanish state institutos públicos:** almost NEVER require uniform!\n• **Colegios privados / concertados & Latin America:** often wear uniform (e.g. Argentina’s white **guardapolvo**).\n• **Teachers:** teens in Spain often **tutear** (**tú** + first name), while Latin America uses respectful formal **usted**!',
    { w: 710, size: 21, tab: 'CULTURAL CONTEXT', tabCol: '#B45309', stroke: ES11.gold, boldFill: '#FFE45C' });

  /* 7. Academic Pressure & Hypothetical Reform ('pressure') */
  const presG = G(d.fg);
  const presCard = es11Card(presG,
    '**ACADEMIC PRESSURE & HYPOTHETICAL REFORM**\n• **La presión académica** · **El acoso escolar** · sentirse **agobiados**\n\n**Grade-9 Si Clause (Imperfect Subjunctive + Conditional):**\n**Si fuera el director / la directora de mi instituto,**\n**reduciría los deberes y daría más apoyo psicológico.**',
    { w: 715, size: 21.5, tab: 'GRADE-9 REFORM', tabCol: '#7C3AED', stroke: ES11.violet, boldFill: '#FFE45C' });
  tr(presCard, 0, -24);
  const siStamp = es11Stamp(presG, 'SI FUERA + -ÍA!', '#22C55E');

  /* Shots */
  d.shot(0, { set: 'room', cast: { leo: { x: 205, y: 495, s: 0.94, mood: 'annoyed' } } })
    .shot(at('switchboard') - 0.05, { set: 'stage', cast: { tiempo: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('gerund') - 0.05, { conf: 'acento', cast: { acento: { x: 255, y: 450, s: 1.02, mood: 'shock' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { vega: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('uniform') - 0.05, { set: 'stage', cast: { idiom: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('culture') - 0.05, { conf: 'idiom', cast: { idiom: { x: 255, y: 450, s: 1.02, mood: 'smug' } } })
    .shot(at('pressure') - 0.05, { set: 'stage', cast: { vega: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(discCmp, at('discovery') + 0.06, end('discovery') + 0.2, 775, 375);
  d.pop(swG, at('switchboard') + 0.06, end('switchboard') + 0.2, 775, 385);
  d.pop(gerCmp, at('gerund') + 0.06, end('gerund') + 0.2, 780, 375);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.2, 775, 375);
  d.pop(uniG, at('uniform') + 0.06, end('uniform') + 0.2, 775, 385);
  d.pop(cultCard, at('culture') + 0.06, end('culture') + 0.2, 780, 375);
  d.pop(presG, at('pressure') + 0.06, end('pressure') + 0.25, 775, 365);

  return t => {
    d.upd(t);
    // Switchboard animated toggle from Track A (left) to Track B (right) halfway through 'switchboard'
    const swP = P(t, mid('switchboard', 0.48), 0.45, ease);
    attr(knob, 'x', lerp(-124, 4, swP));
    attr(knob, 'stroke', swP < 0.5 ? '#56D69B' : '#A78BFA');
    attr(knob, 'fill', swP < 0.5 ? 'rgba(86,214,155,0.28)' : 'rgba(167,139,250,0.32)');
    op(trA, 0.55 + 0.45 * (1 - swP * 0.45));
    op(trB, 0.55 + 0.45 * (0.55 + swP * 0.45));

    // Uniform opinion board staggered pros & cons reveal
    proItems.forEach((r, i) => op(r, P(t, mid('uniform', 0.06 + i * 0.10), 0.22, pop)));
    conItems.forEach((r, i) => op(r, P(t, mid('uniform', 0.36 + i * 0.10), 0.22, pop)));
    op(uniBar, P(t, mid('uniform', 0.62), 0.25, pop));

    // Grade-9 Si stamp on 'pressure'
    const stOn = t >= mid('pressure', 0.52);
    op(siStamp, stOn ? 1 : 0);
    if (stOn) { tr(siStamp, 0, 194, 0.80); siStamp.set(P(t, mid('pressure', 0.52), 0.38, linear)); }
  };
});
