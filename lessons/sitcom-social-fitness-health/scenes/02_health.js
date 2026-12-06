/* Scene 2: Smoking, alcohol, stress & doler (health).
   Showpiece: 'Me duele' Singular vs 'Me duelen' Plural Body-Parts Clinic Board
   with Arrow-Right agreement arrows AND 'LA cabeza ✓ vs MI cabeza ✗' stamp!
   Also covers tener/estar illness, Preterite vs Imperfect doler, dejar de + inf,
   subjunctive stress advice, and worked Q8 gaps. */
scene('health', S => {
  const { at, end, mid } = S;
  const d = es11Director(S);

  d.add('stage', es11StageBg(d.bg));
  d.add('room', es11Room(d.bg));
  d.who('leo'); d.who('vega'); d.who('tiempo'); d.who('idiom'); d.who('acento');

  /* 1. Discovery puzzle ('discovery') */
  const discCmp = es11Compare(d.fg,
    { title: 'SINGULAR BODY PART', col: ES11.sky, body: '**Me duele la garganta.**\n("The throat hurts to me.")\n\nSubject: **la garganta** (1)\n→ verb ends in **-e** (**duele**)' },
    { title: 'PLURAL BODY PARTS', col: ES11.gold, body: '**Me duelen los pulmones.**\n("The lungs hurt to me.")\n\nSubject: **los pulmones** (2+)\n→ verb gains **-n** (**duelen**)' },
    { w: 730 });

  /* 2. Showpiece: Me duele vs Me duelen Body-Parts Clinic Board ('clinic') */
  const clinG = G(d.fg);
  E('rect', { x: -358, y: -246, width: 716, height: 492, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES11.teal, 'stroke-width': 4 }, clinG);
  // Clinic cross icon top left
  E('rect', { x: -332, y: -222, width: 32, height: 32, rx: 6, fill: '#DC2626' }, clinG);
  E('rect', { x: -320, y: -216, width: 8, height: 20, fill: '#FFFFFF' }, clinG);
  E('rect', { x: -326, y: -210, width: 20, height: 8, fill: '#FFFFFF' }, clinG);
  T(clinG, 14, -198, 'DOLER CLINIC BOARD — REVERSE-VERB AGREEMENT', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Indirect Object Pronoun column
  E('rect', { x: -334, y: -164, width: 170, height: 266, rx: 14, fill: 'rgba(167,139,250,0.16)', stroke: ES11.violet, 'stroke-width': 3 }, clinG);
  T(clinG, -249, -132, 'WHO HURTS?', { size: 17, weight: 800, anchor: 'middle', fill: ES11.violet });
  T(clinG, -249, -108, 'Indirect Pronoun', { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  ['(a mí) **me**', '(a ti) **te**', '(a él/ella) **le**', '(a nosotros) **nos**', '(a vosotros) **os**', '(a ellos) **les**'].forEach((s, i) => {
    T(clinG, -249, -70 + i * 32, s, { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  });

  // Middle Top: SINGULAR duele
  E('rect', { x: -146, y: -164, width: 196, height: 122, rx: 14, fill: 'rgba(56,189,248,0.18)', stroke: ES11.sky, 'stroke-width': 3 }, clinG);
  T(clinG, -48, -118, 'duele / gusta', { size: 24, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(clinG, -48, -86, '3rd pers. SINGULAR', { size: 15, weight: 700, anchor: 'middle', fill: '#E0F2FE', font: FB });
  T(clinG, -48, -60, '(doler: o → ue)', { size: 14, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });

  // Middle Bottom: PLURAL duelen
  E('rect', { x: -146, y: -20, width: 196, height: 122, rx: 14, fill: 'rgba(245,183,49,0.18)', stroke: ES11.gold, 'stroke-width': 3 }, clinG);
  T(clinG, -48, 26, 'duelen / gustan', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(clinG, -48, 58, '3rd pers. PLURAL (-n)', { size: 15, weight: 700, anchor: 'middle', fill: '#FEF3C7', font: FB });
  T(clinG, -48, 84, 'plural drives the -n!', { size: 14, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  // Right Top: Singular body parts + infinitive
  E('rect', { x: 92, y: -164, width: 242, height: 122, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: ES11.sky, 'stroke-width': 3 }, clinG);
  T(clinG, 213, -132, '**la cabeza / la garganta**', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#7DD3FC', font: FB });
  T(clinG, 213, -100, '**el estómago / la espalda**', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#7DD3FC', font: FB });
  T(clinG, 213, -68, 'or inf.: **mucho tragar**', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#56D69B', font: FB });

  // Right Bottom: Plural body parts
  E('rect', { x: 92, y: -20, width: 242, height: 122, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: ES11.gold, 'stroke-width': 3 }, clinG);
  T(clinG, 213, 12, '**las muelas / los ojos**', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(clinG, 213, 44, '**las piernas / los pulmones**', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(clinG, 213, 76, '**los oídos / las rodillas**', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // Agreement arrows pointing RIGHT -> LEFT (body part drives verb!)
  const arrSing = arrow(clinG, 90, -103, 54, -103, { color: ES11.sky, width: 5 });
  const arrPlur = arrow(clinG, 90, 41, 54, 41, { color: ES11.gold, width: 5 });

  // Bottom Definite Article Rule Banner + Stamp
  const artBanner = G(clinG); tr(artBanner, 0, 174);
  E('rect', { x: -334, y: -48, width: 668, height: 96, rx: 16, fill: 'rgba(15,23,42,0.92)', stroke: ES11.good, 'stroke-width': 3.5 }, artBanner);
  T(artBanner, 0, -16, 'DEFINITE ARTICLE RULE — NEVER USE MI / MIS!', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(artBanner, -150, 24, 'LA cabeza ✓', { size: 28, weight: 800, anchor: 'middle', fill: ES11.good });
  T(artBanner, 0, 22, 'vs', { size: 20, weight: 700, anchor: 'middle', fill: '#94A3B8' });
  T(artBanner, 150, 24, 'MI cabeza ✗', { size: 28, weight: 800, anchor: 'middle', fill: ES11.bad });

  /* 3. Illness expressions & Past doler ('illness') */
  const illSteps = es11Steps(d.fg, 'ILLNESS EXPRESSIONS + PAST DOLER CONTRAST', [
    ['tener', '**dolor de cabeza · fiebre · tos** (cough)'],
    ['estar', '**resfriado/a · mareado/a · agotado/a**'],
    ['Preterite', '**Ayer me dolió** el estómago (sudden, no o→u!)'],
    ['Imperfect', '**Antes me dolía** la cabeza todos los días'],
  ], { w: 725, stroke: ES11.sky });

  /* 4. Addictions: Smoking, Vaping & Alcohol ('addictions') */
  const addG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES11.bad, 'stroke-width': 4 }, addG);
  T(addG, 0, -188, 'SMOKING, VAPING & ALCOHOL — KEY AREA E CHUNKS', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top split: dejar de vs empezar a
  E('rect', { x: -326, y: -156, width: 316, height: 132, rx: 14, fill: 'rgba(34,197,94,0.14)', stroke: ES11.good, 'stroke-width': 3 }, addG);
  T(addG, -168, -124, 'QUIT: DEJAR DE + INF', { size: 19, weight: 800, anchor: 'middle', fill: ES11.good });
  T(addG, -168, -88, '**Mi tío dejó de fumar**', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(addG, -168, -58, 'hace dos años. (NEVER fumando!)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#86EFAC', font: FB });

  E('rect', { x: 10, y: -156, width: 316, height: 132, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: ES11.gold, 'stroke-width': 3 }, addG);
  T(addG, 168, -124, 'START: EMPEZAR A + INF', { size: 19, weight: 800, anchor: 'middle', fill: ES11.gold });
  T(addG, 168, -88, '**empiezan a vapear**', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(addG, 168, -58, 'o a emborracharse (presión del grupo)', { size: 15, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  // Bottom collocations
  E('rect', { x: -326, y: -2, width: 652, height: 204, rx: 16, fill: 'rgba(255,255,255,0.05)', stroke: ES11.accent, 'stroke-width': 2.5 }, addG);
  T(addG, 0, 32, 'HIGH-IMPACT HEALTH COLLOCATIONS', { size: 19, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  const cols = [
    '• **ser muy perjudicial para la salud** (harmful for health)',
    '• **daña los pulmones** y **mancha los dientes**',
    '• **provoca enfermedades graves** (causes serious illness)',
    '• **crea una adicción peligrosa** (creates dangerous addiction)',
  ];
  cols.forEach((c, i) => T(addG, -300, 72 + i * 33, c, { size: 17.5, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB }));

  /* 5. Stress & Present Subjunctive Recommendation ('stress') */
  const strCard = es11Card(d.fg,
    '**MANAGING STRESS + PRESENT SUBJUNCTIVE**\nUse the **subjunctive** (mood for advice, not facts) for instant Grade 9:\n• **Para aliviar el estrés**, **aconsejo que descanses** bien\n  y **que desconectes** de las redes sociales.\n• **Aconsejo que duermas** ocho horas diarias.\n• **Es imprescindible que** el gobierno **prohíba**…',
    { w: 715, size: 21, tab: 'GRADE-9 SUBJUNCTIVE', tabCol: '#9F1239', stroke: ES11.accent, boldFill: '#FFE45C' });

  /* 6. Worked Paper 2 Q8 Gaps ('worked') */
  const workCard = es11Card(d.fg,
    '**WORKED PAPER 2 Q8 GAPS — DOLER & DEJAR DE**\n**1.** A mi abuelo le **duelen** las rodillas.\n   (Plural subject **las rodillas** + o→ue → **duelen**!)\n**2.** El médico recomienda **dejar de fumar**.\n   (Preposition **de** → always infinitive **fumar**!)\n**3.** Después de estudiar diez horas, me **duelen** los ojos.',
    { w: 715, size: 22, tab: 'WORKED Q8 GAPS', tabCol: '#0F766E', stroke: ES11.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { leo: { x: 205, y: 495, s: 0.94, mood: 'annoyed' } } })
    .shot(at('clinic') - 0.05, { set: 'stage', cast: { vega: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('illness') - 0.05, { set: 'stage', cast: { tiempo: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('addictions') - 0.05, { set: 'stage', cast: { idiom: { x: 205, y: 470, s: 0.95, mood: 'annoyed' } } })
    .shot(at('stress') - 0.05, { conf: 'acento', cast: { acento: { x: 255, y: 450, s: 1.02, mood: 'smug' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { vega: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(discCmp, at('discovery') + 0.06, end('discovery') + 0.2, 775, 375);
  d.pop(clinG, at('clinic') + 0.06, end('clinic') + 0.2, 775, 388);
  d.pop(illSteps, at('illness') + 0.06, end('illness') + 0.2, 775, 380);
  d.pop(addG, at('addictions') + 0.06, end('addictions') + 0.2, 775, 385);
  d.pop(strCard, at('stress') + 0.06, end('stress') + 0.2, 780, 375);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    arrSing.set(P(t, mid('clinic', 0.22), 0.30, ease));
    arrPlur.set(P(t, mid('clinic', 0.42), 0.30, ease));
    const abP = P(t, mid('clinic', 0.62), 0.32, pop);
    op(artBanner, clamp(abP * 2));
    if (abP > 0) tr(artBanner, 0, 174, 0.72 + 0.28 * abP);

    illSteps.step(1 + 3 * P(t, at('illness') + 0.2, Math.max(1, (end('illness') - at('illness')) * 0.62), linear));
  };
});
