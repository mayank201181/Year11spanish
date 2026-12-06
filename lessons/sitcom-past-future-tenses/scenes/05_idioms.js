/* Scene 5: Grade-9 verbal idioms & 3-time-frame architecture (idioms).
   Showpieces: Ongoing Duration Contrast (llevar + gerund / desde hace), 5 Grade-9 Verbal
   Idioms Ladder, Gerund Precision + Preposition Infinitive Trap, and Bespoke animated SVG
   5-Tense Master Timeline (Imperfect Wave + Preterite Bolt + Perfect Bridge + Future &
   Conditional Wings) over the Paper 2 Q7 4-Pillar Grade-9 Blueprint! */
scene('idioms', S => {
  const { at, end, mid } = S;
  const d = es11Director(S);

  d.add('stage', es11StageBg(d.bg));
  d.add('room', es11Room(d.bg));
  d.who('idiom'); d.who('acento'); d.who('tiempo'); d.who('vega');

  /* 1. Discovery contrast: Ongoing Duration ('discovery') */
  const discCmp = es11Compare(d.fg,
    { title: 'ENGLISH WORD-FOR-WORD (NO!)', col: ES11.bad, body: '**He estado estudiando** español **por** tres años.\n\nClunky literal translation — action is STILL happening now!' },
    { title: 'NATIVE GRADE-9 PRESENT (YES!)', col: ES11.good, body: '**Llevo tres años estudiando** español.\n**Estudio** español **desde hace** tres años.\nNegated: **Llevo dos días sin dormir.**' },
    { w: 720 });

  /* 2. Five Grade-9 Verbal Idioms Ladder ('idioms') */
  const idSteps = es11Steps(d.fg, '5 HIGH-SCORING GRADE-9 VERBAL IDIOMS', [
    ['acabar de', '**Acabo de** (have just) · **Acababa de** (had just)'],
    ['soler o→ue', '**Suelo repasar** (usually) · **Solía leer** (used to)'],
    ['seguir', '**Sigo aprendiendo** (+ GERUND: keep doing)'],
    ['volver a', '**Volveré a visitar** (+ INF.: do again!)'],
    ['al / antes de', '**Al llegar / Antes de cenar** (+ INFINITIVE!)'],
  ], { w: 730, stroke: ES11.gold });

  /* 3. Gerund Precision + Critical Preposition Trap ('gerund') */
  const gerG = G(d.fg);
  E('rect', { x: -360, y: -242, width: 720, height: 484, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES11.accent, 'stroke-width': 4 }, gerG);
  T(gerG, 0, -198, 'GERUND (-ANDO / -IENDO) + CRITICAL PREPOSITION TRAP', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const gBoxes = [
    ['1. REGULAR GERUND (-ing)', '-ar → **-ando** (**hablando**)  ·  -er/-ir → **-iendo** (**comiendo, viviendo**)', ES11.sky, -124],
    ['2. VOWEL-BRIDGE i → y', 'leer → **leyendo** · oír → **oyendo** · ir → **yendo** · **trayendo · construyendo**', ES11.gold, -38],
    ['3. -IR STEM-CHANGERS (e→i / o→u)', 'pedir → **pidiendo** · **prefiriendo** · **siguiendo** · **durmiendo** · **vistiéndose**', ES11.violet, 48],
  ].map(([hd, bd, col, cy]) => {
    const r = G(gerG); tr(r, 0, cy);
    E('rect', { x: -332, y: -34, width: 664, height: 70, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -310, -8, hd, { size: 17, weight: 800, fill: col });
    T(r, -310, 20, bd, { size: 16.5, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
    return r;
  });

  const prepTrap = G(gerG); tr(prepTrap, 0, 162);
  E('rect', { x: -332, y: -56, width: 664, height: 112, rx: 16, fill: 'rgba(225,29,72,0.22)', stroke: '#FB7185', 'stroke-width': 3 }, prepTrap);
  T(prepTrap, 0, -24, 'CRITICAL TRAP: PREPOSITIONS ALWAYS TAKE THE INFINITIVE!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(prepTrap, 0, 6, 'para · sin · antes de · después de · en vez de · al  +  **INFINITIVE**', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(prepTrap, 0, 36, '**Después de comer** ✓  (NEVER Después de comiendo ✗!)', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B', boldFill: '#56D69B', font: FB });

  /* 4. Showpiece: 5-Tense Master Timeline + Paper 2 Q7 4-Pillar Blueprint ('blueprint') */
  const bpG = G(d.fg);
  E('rect', { x: -366, y: -248, width: 732, height: 496, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES11.gold, 'stroke-width': 4 }, bpG);
  T(bpG, 0, -206, '5-TENSE MASTER TIMELINE & PAPER 2 Q7 BLUEPRINT', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Upper band: 5-Tense Master Timeline (Imperfect Wave + Preterite Bolt + Perfect Bridge + Future & Conditional Wings)
  const tlG = G(bpG); tr(tlG, 0, -96);
  E('rect', { x: -344, y: -82, width: 688, height: 164, rx: 16, fill: 'rgba(30,41,59,0.92)', stroke: 'rgba(148,163,184,0.35)', 'stroke-width': 2 }, tlG);
  E('line', { x1: -320, y1: 18, x2: 320, y2: 18, stroke: '#64748B', 'stroke-width': 3 }, tlG);
  E('polygon', { points: '324,18 310,11 310,25', fill: '#64748B' }, tlG);

  // 1) Imperfect Wave (left)
  const mWave = E('path', { d: '', fill: 'none', stroke: '#38BDF8', 'stroke-width': 5, 'stroke-linecap': 'round' }, tlG);
  T(tlG, -264, -54, 'IMPERFECT WAVE', { size: 12.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(tlG, -264, 46, 'llovía · solía', { size: 13.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // 2) Preterite Lightning Bolt interrupting the wave
  const mBolt = G(tlG); tr(mBolt, -132, -2);
  const mb = bolt(mBolt, 0.56, '#EF4444'); tr(mb, 0, -14, 0.56);
  E('circle', { cx: 0, cy: 20, r: 8, fill: '#EF4444', stroke: '#FFFFFF', 'stroke-width': 2 }, mBolt);
  T(mBolt, 0, -54, 'PRETERITE BOLT', { size: 12.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(mBolt, 0, 48, 'fuimos · hice', { size: 13.5, weight: 700, anchor: 'middle', fill: '#FECACA', font: FB });

  // 3) Perfect Bridge arching into Present
  const mBridge = G(tlG); tr(mBridge, 12, 0);
  E('path', { d: 'M-68,16 Q0,-56 68,16', fill: 'none', stroke: '#F5B731', 'stroke-width': 5, 'stroke-linecap': 'round' }, mBridge);
  E('circle', { cx: 68, cy: 18, r: 8, fill: '#F5B731', stroke: '#FFFFFF', 'stroke-width': 2 }, mBridge);
  T(mBridge, 0, -54, 'PERFECT BRIDGE', { size: 12.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(mBridge, 0, 48, 'he pensado · llevo', { size: 13.5, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  // 4) Future & Conditional Wings (right)
  const mWings = G(tlG); tr(mWings, 198, 16);
  const fuWing = arrow(mWings, -118, 0, 108, -44, { color: ES11.good, width: 5 });
  const coWing = arrow(mWings, -118, 0, 108, 36, { color: ES11.violet, width: 5 });
  T(mWings, 12, -56, 'FUTURE WING (haré)', { size: 13.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(mWings, 12, 54, 'COND. WING (encantaría)', { size: 13.5, weight: 800, anchor: 'middle', fill: '#C4B5FD' });

  // Lower band: 4 Paper 2 Q7 Pillars (130-150w)
  const pillars = [
    [-258, '1. PAST ANCHOR', '#38BDF8', ['Imperfect + Pret.', '+ Pluperfect:', '**Aunque llovía,**', '**fuimos… nunca**', '**había visto…**']],
    [-86,  '2. PRESENT+IDIOM', '#22C55E', ['Routine + duration', 'periphrasis:', '**Hoy suelo…**', '**Llevo 3 años…**', '**Acabo de…**']],
    [86,   '3. VIEW+PERFECT', '#F5B731', ['Balanced pros/cons', '+ Perfect:', '**Por un lado…**', '**sin embargo…**', '**Siempre he…**']],
    [258,  '4. FUTURE+COND.', '#A78BFA', ['Simple Future +', 'Conditional:', '**El próximo año**', '**haré… Volveré…**', '**Me encantaría**']],
  ].map(([cx, hd, col, lns]) => {
    const p = G(bpG); tr(p, cx, 114);
    E('rect', { x: -80, y: -102, width: 160, height: 212, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, p);
    T(p, 0, -72, hd, { size: 13.5, weight: 800, anchor: 'middle', fill: col });
    E('line', { x1: -66, y1: -58, x2: 66, y2: -58, stroke: col, 'stroke-width': 2, opacity: 0.5 }, p);
    lns.forEach((ln, k) => T(p, 0, -30 + k * 28, ln, { size: 13.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB }));
    return p;
  });

  /* 5. Worked Idioms & Speaking Tip ('worked') */
  const workCard = es11Card(d.fg,
    '**WORKED IDIOMS & PAPER 3 SPEAKING TIP**\n**1.** I have just finished the book → **Acabo de terminar el libro.**\n**2.** We have been living here for 5 years → **Llevamos cinco años viviendo aquí.**\n**3.** My dog has been sleeping 3 hours → **Mi perro lleva tres horas durmiendo.** (**o→u**!)\n**4.** Paper 3 Speaking: mirror the examiner’s tense in your **very first verb**!',
    { w: 720, size: 20.5, tab: 'WORKED + SPEAKING', tabCol: '#0F766E', stroke: ES11.teal, boldFill: '#FFE45C' });

  d.shot(0, { set: 'stage', cast: { idiom: { x: 205, y: 470, s: 0.95, mood: 'annoyed' } } })
    .shot(at('idioms') - 0.05, { conf: 'idiom', cast: { idiom: { x: 255, y: 450, s: 1.02, mood: 'happy' } } })
    .shot(at('gerund') - 0.05, { conf: 'acento', cast: { acento: { x: 255, y: 450, s: 1.02, mood: 'smug' } } })
    .shot(at('blueprint') - 0.05, { set: 'stage', cast: { tiempo: { x: 205, y: 470, s: 0.98, mood: 'smug' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { vega: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(discCmp, at('discovery') + 0.06, end('discovery') + 0.2, 775, 375);
  d.pop(idSteps, at('idioms') + 0.06, end('idioms') + 0.2, 780, 385);
  d.pop(gerG, at('gerund') + 0.06, end('gerund') + 0.2, 780, 385);
  d.pop(bpG, at('blueprint') + 0.06, end('blueprint') + 0.2, 780, 385);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    idSteps.step(1 + 4 * P(t, at('idioms') + 0.2, Math.max(1, end('idioms') - at('idioms') - 0.8), linear));
    gBoxes.forEach((b, i) => op(b, P(t, mid('gerund', 0.05 + i * 0.16), 0.22, pop)));
    op(prepTrap, P(t, mid('gerund', 0.52), 0.26, pop));

    // Animate Master Timeline wave + elements
    const ph = S.reduce ? 0 : t * 2.4;
    const pts = [];
    for (let x = -318; x <= -156; x += 18) pts.push([x, -4 + Math.sin(x * 0.06 - ph) * 14]);
    attr(mWave, 'd', openPath(pts));

    op(mBolt, P(t, mid('blueprint', 0.14), 0.24, pop));
    op(mBridge, P(t, mid('blueprint', 0.34), 0.24, pop));
    fuWing.set(P(t, mid('blueprint', 0.52), 0.4, ease));
    coWing.set(P(t, mid('blueprint', 0.60), 0.4, ease));
    pillars.forEach((p, i) => op(p, P(t, mid('blueprint', 0.10 + i * 0.18), 0.24, pop)));
  };
});
