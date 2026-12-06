/* Scene 5: Precision Mark-Savers — Por/Para, Verbs & Se lo Pronouns (precision).
   Showpieces: Bespoke animated SVG Por (Tunnel/Swap) vs Para (Forward Arrow Target) Board,
   Zero-Preposition Trap, 3 Confusable Verb Pairs Matrix (Ser DOCTOR+events vs Estar PLACE,
   Saber+inf vs Conocer a, Pedir vs Preguntar), Object Pronoun ID-Order Rail, Bespoke
   animated SVG Double-L Alarm Morph (le+lo -> SE LO), Bespoke animated SVG Object Pronoun
   Placement Slider (Se lo voy a comprar <-> Voy a comprárselo + Madrid tapas), and Worked
   Paper 2 Q7 Grade-9 Upgrade Checklist. */
scene('precision', S => {
  const { at, end, mid } = S;
  const d = es11Director(S);

  d.add('stage', es11StageBg(d.bg));
  d.add('room', es11Room(d.bg));
  d.who('idiom'); d.who('tiempo'); d.who('acento'); d.who('vega'); d.who('leo');

  /* 1. SHOWPIECE 1: Animated Por vs Para Board ('porpara1' & 'porpara2') */
  const ppG = G(d.fg);
  E('rect', { x: -360, y: -248, width: 720, height: 496, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES11.gold, 'stroke-width': 4 }, ppG);
  T(ppG, 0, -206, 'POR (CAUSE / TUNNEL / SWAP) vs PARA (FORWARD TARGET)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Right Box: PARA (Forward Target Arrow) — lights first in porpara1
  const paraB = G(ppG); tr(paraB, 174, 10);
  E('rect', { x: -162, y: -186, width: 324, height: 394, rx: 16, fill: 'rgba(34,197,94,0.14)', stroke: ES11.good, 'stroke-width': 3.5 }, paraB);
  T(paraB, 0, -152, 'PARA — FORWARD TARGET', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Animated arrow hitting bullseye
  E('circle', { cx: 88, cy: -104, r: 24, fill: 'none', stroke: '#56D69B', 'stroke-width': 3 }, paraB);
  E('circle', { cx: 88, cy: -104, r: 10, fill: '#56D69B' }, paraB);
  const paraArr = arrow(paraB, -104, -104, 62, -104, { color: '#56D69B', width: 5, head: 14 });
  [
    ['Purpose (“in order to”)', 'Estudio **para** sacar un nueve.'],
    ['Recipient',               'Flores **para** mi abuela.'],
    ['Destination',             'El tren sale **para** Sevilla.'],
    ['Deadline',                'El ensayo es **para** el viernes.'],
    ['Personal opinion',        '**Para** mí, el deporte es vital.'],
  ].forEach(([hd, ex], i) => {
    const y = -52 + i * 50;
    T(paraB, -144, y, hd, { size: 14.5, weight: 800, fill: '#86EFAC', font: FB });
    T(paraB, -144, y + 21, ex, { size: 16, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  });

  // Left Box: POR (Tunnel, Cause & Exchange) — lights in porpara2
  const porB = G(ppG); tr(porB, -174, 10);
  E('rect', { x: -162, y: -186, width: 324, height: 394, rx: 16, fill: 'rgba(245,183,49,0.14)', stroke: ES11.gold, 'stroke-width': 3.5 }, porB);
  T(porB, 0, -152, 'POR — CAUSE & TUNNEL', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Animated arrow passing through tunnel ring
  E('circle', { cx: 0, cy: -104, r: 24, fill: 'none', stroke: '#F5B731', 'stroke-width': 3, 'stroke-dasharray': '5 4' }, porB);
  const porArr = arrow(porB, -100, -104, 100, -104, { color: '#FFE45C', width: 5, head: 14 });
  [
    ['Cause / Thanks',         'Gracias **por** tu ayuda (NOT para!).'],
    ['Exchange / Money',       'Pagué 20 € **por** la camiseta.'],
    ['Through / Along',        'Paseamos **por** el casco antiguo.'],
    ['Duration / Time',        '**Por** dos horas · **por** la mañana.'],
    ['Means & Idioms',         '**Por** teléfono · **por** desgracia / fin'],
  ].forEach(([hd, ex], i) => {
    const y = -52 + i * 50;
    T(porB, -144, y, hd, { size: 14.5, weight: 800, fill: '#FDE68A', font: FB });
    T(porB, -144, y + 21, ex, { size: 15.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  });

  /* 2. Zero-Preposition Trap Card ('zeroprep') */
  const zpSteps = es11Steps(d.fg, 'ZERO-PREPOSITION VERBS — ALREADY CONTAIN “FOR”!', [
    ['buscar',  '**Busco mis llaves**  (NEVER busco para!)'],
    ['pedir',   '**Pido ayuda**  (NEVER pido para ayuda!)'],
    ['esperar', '**Espero el autobús**  (NEVER espero por!)'],
    ['pagar',   '**Pago la cuenta**  (pay for — no para!)'],
  ], { w: 720, stroke: ES11.accent });

  /* 3. Three Confusable Verb Pairs Matrix ('verbs') */
  const verbG = G(d.fg);
  E('rect', { x: -360, y: -245, width: 720, height: 490, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES11.teal, 'stroke-width': 4 }, verbG);
  T(verbG, 0, -204, '3 HIGH-FREQUENCY CONFUSABLE VERB PAIRS', { size: 22.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const vBoxes = [
    ['SER (DOCTOR + EVENT LOCATION) vs ESTAR (PLACE)',
     '• **Ser:** traits, job, time + **EVENTS** (**El concierto es en el estadio!**)\n• **Estar:** map location (**Madrid está…**), action, state\n• Contrast: **La manzana es verde** (trait) vs **está verde** (unripe!)', ES11.teal],
    ['SABER vs CONOCER',
     '• **Saber:** facts or **saber + inf** (“know how”: **sé nadar** — NO **cómo**!)\n• **Conocer:** places & people + personal **a** (**conozco a tu primo, Sevilla**)', ES11.sky],
    ['PEDIR vs PREGUNTAR',
     '• **Pedir:** request / order an item (**pedir la cuenta, pedir perdón**)\n• **Preguntar:** ask a question (**preguntar la hora, preguntar si…**)', ES11.gold],
  ].map(([hd, bd, col], i) => {
    const r = G(verbG);
    const y = i === 0 ? -102 : (i === 1 ? 48 : 166);
    const h = i === 0 ? 150 : 108;
    tr(r, 0, y);
    E('rect', { x: -332, y: -h / 2, width: 664, height: h, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.8 }, r);
    T(r, -310, -h / 2 + 28, hd, { size: 17, weight: 800, fill: col });
    bd.split('\n').forEach((ln, k) => T(r, -310, -h / 2 + 58 + k * 32, ln, { size: 16.5, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB }));
    return r;
  });

  /* 4. Object Pronouns ID-Order Rail ('pronouns') */
  const idCard = es11Card(d.fg,
    '**DIRECT & INDIRECT OBJECT PRONOUNS (ID ORDER)**\n• **Direct** (whom? / what?): **me, te, lo / la, nos, os, los / las**\n• **Indirect** (to/for whom?): **me, te, le, nos, os, les**\n\n**ID ORDER:** Always put **INDIRECT** before **DIRECT**!\n→ **Me** (to me) + **lo** (it) + **explicó** = **Me lo explicó.**',
    { w: 715, size: 22, tab: 'ID ORDER RULE', tabCol: '#6D28D9', stroke: ES11.violet, boldFill: '#FFE45C' });

  /* 5. SHOWPIECE 2A: Double-L Alarm Morph ('selo') */
  const seloG = G(d.fg);
  E('rect', { x: -358, y: -232, width: 716, height: 464, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES11.accent, 'stroke-width': 4 }, seloG);
  T(seloG, 0, -188, 'THE DOUBLE-L ALARM: LE / LES → SE!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left red forbidden box
  const badL = G(seloG); tr(badL, -188, -56);
  E('rect', { x: -136, y: -64, width: 272, height: 128, rx: 16, fill: 'rgba(239,68,68,0.18)', stroke: '#EF4444', 'stroke-width': 3.5 }, badL);
  T(badL, 0, -24, 'FORBIDDEN DOUBLE-L ✗', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(badL, 0, 24, 'le lo   /   les las', { size: 30, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const badStrike = strike(badL, -104, 14, 104, '#EF4444');

  // Morph arrow
  const morphArr = arrow(seloG, -42, -56, 42, -56, { color: '#FFE45C', width: 6, head: 16 });

  // Right emerald fixed box
  const goodS = G(seloG); tr(goodS, 188, -56);
  E('rect', { x: -136, y: -64, width: 272, height: 128, rx: 16, fill: 'rgba(34,197,94,0.20)', stroke: ES11.good, 'stroke-width': 3.5 }, goodS);
  T(goodS, 0, -24, 'GRADE-9 MUTATION ✓', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(goodS, 0, 24, 'se lo   /   se las', { size: 30, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Examples below
  E('rect', { x: -328, y: 42, width: 656, height: 158, rx: 16, fill: 'rgba(255,255,255,0.06)', stroke: ES11.gold, 'stroke-width': 2.5 }, seloG);
  T(seloG, -304, 82, '• Le di el libro  →  **Se lo di.**   (I gave it to him/her)', { size: 20, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(seloG, -304, 126, '• Les envié las fotos  →  **Se las envié.**   (I sent them to them)', { size: 20, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(seloG, -304, 170, 'Rule: **le / les** ALWAYS turn into **se** before **lo / la / los / las**!', { size: 18, weight: 800, fill: '#FFE45C', boldFill: '#FFE45C', font: FB });

  /* 6. SHOWPIECE 2B: Animated Object Pronoun Placement Slider ('placement') */
  const sldG = G(d.fg);
  E('rect', { x: -360, y: -245, width: 720, height: 490, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES11.gold, 'stroke-width': 4 }, sldG);
  T(sldG, 0, -204, 'OBJECT PRONOUN PLACEMENT SLIDER', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top: Two valid landing zones + sliding "se lo" capsule
  E('rect', { x: -332, y: -162, width: 664, height: 176, rx: 16, fill: 'rgba(255,255,255,0.06)', stroke: ES11.sky, 'stroke-width': 2.5 }, sldG);
  T(sldG, -175, -126, 'BEFORE FINITE VERB', { size: 16.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(sldG, 175,  -126, 'ATTACHED TO INFINITIVE', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('line', { x1: -215, y1: -80, x2: 215, y2: -80, stroke: '#475569', 'stroke-width': 8, 'stroke-linecap': 'round' }, sldG);

  const capSlide = G(sldG);
  E('rect', { x: -58, y: -24, width: 116, height: 48, rx: 24, fill: ES11.gold, stroke: '#FFFFFF', 'stroke-width': 3 }, capSlide);
  T(capSlide, 0, 9, 'se lo', { size: 24, weight: 800, anchor: 'middle', fill: '#0F172A' });

  T(sldG, -175, -24, '**Se lo** voy a comprar.', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#38BDF8', font: FB });
  T(sldG, 175,  -24, 'Voy a compr**árselo**.', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(sldG, 0, 2, '(Add a written stress accent when attaching 2 pronouns!)', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Bottom: Commands & Madrid Tapas Bar Real-World Box
  E('rect', { x: -332, y: 34, width: 664, height: 186, rx: 16, fill: 'rgba(245,183,49,0.13)', stroke: ES11.gold, 'stroke-width': 2.8 }, sldG);
  T(sldG, -308, 68, 'COMMANDS, GERUNDS (-ando/-iendo) & MADRID TAPAS BAR!', { size: 17, weight: 800, fill: '#FFE45C' });
  T(sldG, -308, 106, '• Before verb / neg. command: **Se lo digo · ¡No me lo digas!**', { size: 16.5, weight: 700, fill: '#FFFFFF', boldFill: '#38BDF8', font: FB });
  T(sldG, -308, 144, '• Attached (command / gerund): **¡Dámelo! · comprándoselo**', { size: 16.5, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(sldG, -308, 184, '• Tapas bar favourites: **¡Tráigamela, por favor!**  ·  **¡Pásamelo!**', { size: 18, weight: 800, fill: '#FFE45C', boldFill: '#FFE45C', font: FB });

  /* 7. Worked Polish & Q7 Top-Band Checklist ('worked') */
  const workCard = es11Card(d.fg,
    '**WORKED POLISH & PAPER 2 Q7 GRADE-9 CHECKLIST**\n• Compré la revista para mi madre y **se la di**.  (**le + la → se la**)\n• Compré el regalo a mis abuelos → **se lo di**.  (**les + lo → se lo**)\n\n**Upgrade Paper 2 Q7 (130–150 words):**\nSwap **porque → dado que** · **pero → sin embargo** ·\nadd **Es imprescindible que + subjunctive** & **Si pudiera… + conditional**!',
    { w: 715, size: 20, tab: 'GRADE-9 CHECKLIST', tabCol: '#0F766E', stroke: ES11.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { idiom: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('porpara2') - 0.05, { set: 'stage', cast: { tiempo: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('zeroprep') - 0.05, { conf: 'acento', cast: { acento: { x: 255, y: 450, s: 1.02, mood: 'shock' } } })
    .shot(at('verbs') - 0.05, { set: 'room', cast: { vega: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('pronouns') - 0.05, { set: 'stage', cast: { tiempo: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('selo') - 0.05, { conf: 'acento', cast: { acento: { x: 255, y: 450, s: 1.02, mood: 'smug' } } })
    .shot(at('placement') - 0.05, { set: 'stage', cast: { idiom: { x: 205, y: 470, s: 0.95, mood: 'smug' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { vega: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(ppG, at('porpara1') + 0.06, end('porpara2') + 0.2, 775, 385);
  d.pop(zpSteps, at('zeroprep') + 0.06, end('zeroprep') + 0.2, 780, 380);
  d.pop(verbG, at('verbs') + 0.06, end('verbs') + 0.2, 775, 385);
  d.pop(idCard, at('pronouns') + 0.06, end('pronouns') + 0.2, 775, 375);
  d.pop(seloG, at('selo') + 0.06, end('selo') + 0.2, 780, 380);
  d.pop(sldG, at('placement') + 0.06, end('placement') + 0.2, 775, 385);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    op(paraB, P(t, at('porpara1') + 0.06, 0.28, pop));
    paraArr.set(P(t, mid('porpara1', 0.14), 0.45, ease));
    op(porB, P(t, at('porpara2') + 0.06, 0.28, pop));
    porArr.set(P(t, mid('porpara2', 0.14), 0.45, ease));

    zpSteps.step(1 + 3 * P(t, at('zeroprep') + 0.15, Math.max(1, end('zeroprep') - at('zeroprep') - 0.6), linear));
    vBoxes.forEach((b, i) => op(b, P(t, mid('verbs', 0.04 + i * 0.28), 0.25, pop)));

    badStrike.set(P(t, mid('selo', 0.22), 0.30, ease));
    morphArr.set(P(t, mid('selo', 0.36), 0.35, ease));
    op(goodS, P(t, mid('selo', 0.48), 0.25, pop));

    const slideP = P(t, mid('placement', 0.36), 0.65, ease);
    tr(capSlide, lerp(-175, 175, slideP), -80);
  };
});
