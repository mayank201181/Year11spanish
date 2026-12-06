/* Scene 3: Post-16 choices, gap years & university (future).
   Showpieces: 3-Trap Discovery Audit, Bespoke animated SVG Future Career & University
   'cuando + subjunctive' Bridge (C-E-T-D), Habitual vs Future 'cuando' Mood Contrast,
   Spain's ESO/Bachillerato/FP/EBAU & 0-10 Grading Board, B-S Zero-Preposition Card,
   5 Future Frames + Same-Subject 'espero', & Worked Q8 'termine / tenga'. */
scene('future', S => {
  const { at, end, mid } = S;
  const d = es11Director(S);

  d.add('stage', es11StageBg(d.bg));
  d.add('room', es11Room(d.bg));
  d.who('vega'); d.who('acento'); d.who('tiempo'); d.who('idiom'); d.who('leo');

  /* 1. Discovery 3-Trap Sentence ('discovery') */
  const discCard = es11Card(d.fg,
    '**SPOT ALL 3 TRAPS IN ONE POST-16 SENTENCE**\n“**Cuando terminaré** mis exámenes en junio, estudiaré el bachillerato internacional y **aplicaré para** una plaza en la universidad.”\n\n• Trap 1: **Cuando terminaré** (NEVER future after future **cuando**!)\n• Trap 2: **aplicaré** (Anglicism → **solicitaré**!)\n• Trap 3: extra **para** (**solicitar** takes ZERO preposition!)',
    { w: 715, size: 21.5, tab: '3-TRAP CHALLENGE', tabCol: '#B91C1C', stroke: ES11.bad, boldFill: '#FFE45C' });

  /* 2. Showpiece: Bespoke animated SVG Future Career & University 'cuando + subjunctive' Bridge ('bridge') */
  const brG = G(d.fg);
  E('rect', { x: -355, y: -245, width: 710, height: 490, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES11.violet, 'stroke-width': 4 }, brG);
  T(brG, 0, -204, 'FUTURE “CUANDO + SUBJUNCTIVE” UNIVERSITY BRIDGE', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Water / chasm beneath bridge
  E('rect', { x: -332, y: 112, width: 664, height: 108, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: '#EF4444', 'stroke-width': 2, 'stroke-dasharray': '6 5' }, brG);
  T(brG, 0, 146, '✗ DANGER ZONE: NEVER FUTURE AFTER CUANDO! ✗', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(brG, 0, 174, 'Cuando terminaré ✗   ·   Cuando tendré 18 años ✗', { size: 16, weight: 700, anchor: 'middle', fill: '#FECDD3', font: FB });
  T(brG, 0, 202, 'C-E-T-D: Cuando · En cuanto · Tan pronto como · Después de que', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Left Pier: HOY (Year 11)
  E('rect', { x: -332, y: -30, width: 170, height: 122, rx: 14, fill: 'rgba(56,189,248,0.18)', stroke: ES11.sky, 'stroke-width': 3 }, brG);
  T(brG, -247, 4, 'HOY (Year 11)', { size: 18, weight: 800, anchor: 'middle', fill: ES11.sky });
  T(brG, -247, 34, 'Repaso para', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(brG, -247, 58, 'los exámenes', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // Right Pier: SIMPLE FUTURE (University)
  E('rect', { x: 162, y: -30, width: 170, height: 122, rx: 14, fill: 'rgba(34,197,94,0.18)', stroke: ES11.good, 'stroke-width': 3 }, brG);
  T(brG, 247, 4, 'SIMPLE FUTURE', { size: 18, weight: 800, anchor: 'middle', fill: ES11.good });
  T(brG, 247, 34, 'haré el IB /', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(brG, 247, 58, 'solicitaré plaza', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // Glowing Violet Bridge Arch connecting Left (-162, 16) to Right (162, 16)
  E('path', { d: 'M-162,16 Q0,-108 162,16', fill: 'none', stroke: '#A78BFA', 'stroke-width': 12, 'stroke-linecap': 'round' }, brG);
  E('path', { d: 'M-162,16 Q0,-108 162,16', fill: 'none', stroke: '#FFE45C', 'stroke-width': 3.5, 'stroke-dasharray': '8 8' }, brG);
  // Bridge pillars
  E('line', { x1: -110, y1: -24, x2: -110, y2: 92, stroke: '#8B5CF6', 'stroke-width': 5 }, brG);
  E('line', { x1: 110, y1: -24, x2: 110, y2: 92, stroke: '#8B5CF6', 'stroke-width': 5 }, brG);

  // Arch label card
  E('rect', { x: -168, y: -162, width: 336, height: 84, rx: 14, fill: '#2E1065', stroke: '#C4B5FD', 'stroke-width': 3 }, brG);
  T(brG, 0, -130, 'PRESENT SUBJUNCTIVE ARCH', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(brG, 0, -96, '**Cuando termine** / **Cuando tenga 18 años**', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  // Animated glowing orb crossing the bridge arch
  const orb = G(brG);
  E('circle', { r: 22, fill: glow('#FFE45C') }, orb);
  E('circle', { r: 10, fill: '#FFE45C', stroke: '#1E1B4B', 'stroke-width': 2.5 }, orb);

  /* 3. Habitual vs Future 'cuando' Contrast ('habitual') */
  const habCmp = es11Compare(d.fg,
    { title: 'HABITUAL FACT → INDICATIVE', col: ES11.sky, body: '**Cuando tengo exámenes, repaso en la biblioteca.**\n(Whenever I have exams — verified routine!)\n\nUse **Present Indicative** (**tengo**).' },
    { title: 'FUTURE EVENT → SUBJUNCTIVE', col: ES11.violet, body: '**Cuando termine mis exámenes en junio, viajaré.**\n(Has NOT happened yet — anticipation!)\n\nUse **Present Subjunctive** (**termine**).' },
    { w: 730 });

  /* 4. Custom SVG Spain Pathways & 0-10 Grading Board ('pathways') */
  const pathG = G(d.fg);
  E('rect', { x: -355, y: -245, width: 710, height: 490, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES11.gold, 'stroke-width': 4 }, pathG);
  T(pathG, 0, -204, 'HISPANIC POST-16 PATHWAYS & 0–10 GRADING', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top: La ESO box
  E('rect', { x: -240, y: -172, width: 480, height: 52, rx: 12, fill: 'rgba(56,189,248,0.2)', stroke: ES11.sky, 'stroke-width': 2.5 }, pathG);
  T(pathG, 0, -138, 'La ESO (Compulsory Secondary, ages 12–16 ≈ IGCSE)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // 3 Post-16 Branches
  const pCols = [
    ['El Bachillerato', 'Ages 16–18 (A-Levels / IB)\n→ **La EBAU** (uni entry)', '#A78BFA'],
    ['La FP / Aprendizaje', 'Practical vocational\nqualifications & trades', '#14B8A6'],
    ['Un año sabático', 'Gap year: viajar, hacer\nvoluntariado, experiencia', '#F59E0B'],
  ].map(([hd, sub, col], i) => {
    const c = G(pathG); tr(c, -220 + i * 220, -32);
    E('rect', { x: -102, y: -62, width: 204, height: 126, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, c);
    T(c, 0, -30, hd, { size: 17, weight: 800, anchor: 'middle', fill: col });
    sub.split('\n').forEach((ln, k) => T(c, 0, 8 + k * 26, ln, { size: 14.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB }));
    return c;
  });

  // Bottom: 0-10 Spanish Grade Scale
  E('rect', { x: -326, y: 54, width: 652, height: 164, rx: 16, fill: 'rgba(255,255,255,0.05)', stroke: ES11.gold, 'stroke-width': 2.5 }, pathG);
  T(pathG, 0, 84, 'SPAIN’S 0–10 GRADING SCALE', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const gradeTiers = [
    ['< 5', 'Suspenso', '#EF4444'],
    ['5–6', 'Aprobado', '#F59E0B'],
    ['7–8', 'Notable', '#38BDF8'],
    ['9–10', 'Sobresaliente', '#22C55E'],
  ].map(([sc, lb, col], i) => {
    const g = G(pathG); tr(g, -234 + i * 156, 134);
    E('rect', { x: -72, y: -32, width: 144, height: 62, rx: 10, fill: 'rgba(15,23,42,0.85)', stroke: col, 'stroke-width': 2.5 }, g);
    T(g, 0, -6, sc, { size: 19, weight: 800, anchor: 'middle', fill: col });
    T(g, 0, 18, lb, { size: 14, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
    return g;
  });
  T(pathG, 0, 198, '**Top 5%:** **Matrícula de Honor** → FREE first-year public university tuition!', { size: 16, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  /* 5. Hook B-S Zero-Preposition + Licenciarse + Seguir ('solicitar') */
  const solCard = es11Card(d.fg,
    '**HOOK B-S — ZERO PREPOSITION DIRECT-OBJECT VERBS**\n• **Buscar Ø un empleo**  ·  **Solicitar Ø una plaza / una beca**\n  (NEVER **aplicar para**! The “for” is already baked inside!)\n\n• **licenciarse en** / **graduarse en** + subject (**licenciarme en derecho**)\n• **seguir + gerund**: **seguir estudiando** (NEVER **seguir estudiar**!)',
    { w: 715, size: 21.5, tab: 'B-S ZERO PREP', tabCol: '#B91C1C', stroke: ES11.accent, boldFill: '#FFE45C' });

  /* 6. Five High-Scoring Future Structures + Same-Subject 'espero' ('fivefuture') */
  const futSteps = es11Steps(d.fg, '5 FUTURE FRAMES (BEYOND “VOY A…”)', [
    ['Cuando + subj', '**Cuando apruebe**, **estudiaré** ciencias.'],
    ['Intention', '**Pienso / Tengo la intención de** estudiar.'],
    ['Irreg. future', '**tendré, haré, podré, sabré, saldré, habré**'],
    ['Cond. dream', '**Me encantaría / Quisiera** vivir en Madrid.'],
    ['Espero rule', 'Same: **Espero aprobar** · Switch: **que estudie**'],
  ], { w: 735, stroke: ES11.gold });

  /* 7. Worked Q8 Gaps ('worked') */
  const workCard = es11Card(d.fg,
    '**WORKED PAPER 2 Q8 — FUTURE TIME CLAUSES**\n1. **El verano que viene, en cuanto _____ (terminar) mis exámenes IGCSE, me tomaré un descanso.**\n   → Unfulfilled future + **en cuanto** → **termine**\n\n2. **Cuando _____ (tener) dieciocho años, solicitaré una plaza.**\n   → **tengo → teng- + -a** → **tenga** (NEVER **tendré** or **tengo**!)',
    { w: 715, size: 21, tab: 'WORKED Q8', tabCol: '#0F766E', stroke: ES11.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { vega: { x: 205, y: 495, s: 0.94, mood: 'annoyed' } } })
    .shot(at('bridge') - 0.05, { set: 'stage', cast: { acento: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('habitual') - 0.05, { set: 'stage', cast: { tiempo: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('pathways') - 0.05, { set: 'stage', cast: { idiom: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('solicitar') - 0.05, { conf: 'acento', cast: { acento: { x: 255, y: 450, s: 1.02, mood: 'shock' } } })
    .shot(at('fivefuture') - 0.05, { set: 'stage', cast: { tiempo: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { vega: { x: 205, y: 495, s: 0.94, mood: 'smug' } } });

  d.pop(discCard, at('discovery') + 0.06, end('discovery') + 0.2, 775, 375);
  d.pop(brG, at('bridge') + 0.06, end('bridge') + 0.2, 775, 385);
  d.pop(habCmp, at('habitual') + 0.06, end('habitual') + 0.2, 775, 375);
  d.pop(pathG, at('pathways') + 0.06, end('pathways') + 0.2, 775, 385);
  d.pop(solCard, at('solicitar') + 0.06, end('solicitar') + 0.2, 780, 375);
  d.pop(futSteps, at('fivefuture') + 0.06, end('fivefuture') + 0.2, 775, 385);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    // Animated glowing orb travelling along the quadratic Bezier bridge arch M(-162,16) Q(0,-108) (162,16)
    const u = S.reduce ? 0.5 : P(t, at('bridge') + 0.4, Math.max(1.8, end('bridge') - at('bridge') - 0.8), ease);
    const omt = 1 - u;
    const ox = omt * omt * (-162) + 2 * omt * u * 0 + u * u * 162;
    const oy = omt * omt * 16 + 2 * omt * u * (-108) + u * u * 16;
    tr(orb, ox, oy);

    pCols.forEach((c, i) => op(c, P(t, mid('pathways', 0.06 + i * 0.11), 0.22, pop)));
    gradeTiers.forEach((g, i) => op(g, P(t, mid('pathways', 0.36 + i * 0.08), 0.22, pop)));
    futSteps.step(1 + 4 * P(t, at('fivefuture') + 0.15, Math.max(1, end('fivefuture') - at('fivefuture') - 0.6), linear));
  };
});
