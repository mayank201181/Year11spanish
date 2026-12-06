/* Scene 4: Childhood memories & generation gap (childhood).
   Showpieces:
   1. Imperfect Toolkit & S·I·V Sieve (regular -aba / -ía + ONLY 3 irregulars)
   2. Animated Childhood Imperfect vs Present Comparison Timeline (La brecha generacional). */
scene('childhood', S => {
  const { at, end, mid } = S;
  const d = es11Director(S);

  d.add('stage', es11StageBg(d.bg));
  d.add('room', es11Room(d.bg));
  d.who('leo'); d.who('tiempo'); d.who('idiom'); d.who('vega'); d.who('acento');

  /* 1. Discovery: Imperfect Video Camera vs Preterite Shutter Click ('discovery') */
  const discCmp = es11Compare(d.fg,
    { title: 'IMPERFECT = VIDEO CAMERA', col: ES11.gold, body: '**Cuando era pequeña, vivía en el campo y jugaba todos los días…**\n\nOngoing childhood stage &\nrepeated habits (**cuando era joven**)' },
    { title: 'PRETERITE = SHUTTER CLICK', col: ES11.accent, body: '**…pero a los diez años nos mudamos a la capital.**\n\nSingle completed life change\n(**cuando cumplí quince años**)' },
    { w: 730 });

  /* 2. Showpiece 1: Imperfect Toolkit & S·I·V Sieve ('imperfect') */
  const impG = G(d.fg);
  E('rect', { x: -358, y: -242, width: 716, height: 484, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES11.violet, 'stroke-width': 4 }, impG);
  T(impG, 0, -198, 'THE IMPERFECT TOOLKIT — REGULARS + S · I · V SIEVE', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top: Regular endings
  const regBox = G(impG); tr(regBox, 0, -124);
  E('rect', { x: -334, y: -44, width: 324, height: 88, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: ES11.sky, 'stroke-width': 2.5 }, regBox);
  T(regBox, -172, -12, '-AR VERBS (jugar)', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(regBox, -172, 16, '-aba, -abas, -aba,', { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(regBox, -172, 36, '**-ábamos**, -abais, -aban', { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  E('rect', { x: 10, y: -44, width: 324, height: 88, rx: 14, fill: 'rgba(20,184,166,0.14)', stroke: ES11.teal, 'stroke-width': 2.5 }, regBox);
  T(regBox, 172, -12, '-ER / -IR VERBS (vivir)', { size: 18, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  T(regBox, 172, 16, '**-ía, -ías, -ía,**', { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  T(regBox, 172, 36, '**-íamos, -íais, -ían** (every í!)', { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // Middle: ONLY 3 IRREGULARS (S · I · V)
  const sivRows = [
    ['S', 'ser (to be)', 'era, eras, era, **éramos**, erais, eran', ES11.gold],
    ['I', 'ir (to go)', 'iba, ibas, iba, **íbamos**, ibais, iban', ES11.accent],
    ['V', 'ver (to see)', 'veía, veías, veía, **veíamos**, veíais, veían (keeps e!)', ES11.good],
  ].map(([ltr, inf, forms, col], i) => {
    const r = G(impG); tr(r, 0, -24 + i * 64);
    E('rect', { x: -334, y: -25, width: 668, height: 52, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
    E('circle', { cx: -302, cy: 1, r: 19, fill: col }, r);
    T(r, -302, 8, ltr, { size: 22, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(r, -268, 7, inf, { size: 17.5, weight: 800, fill: col });
    T(r, -142, 7, forms, { size: 15.8, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
    return r;
  });

  // Footer note
  E('rect', { x: -334, y: 172, width: 668, height: 52, rx: 12, fill: 'rgba(245,183,49,0.16)', stroke: ES11.gold, 'stroke-width': 2 }, impG);
  T(impG, 0, 204, 'Watch out: **yo** and **él/ella** match (**era, iba, jugaba**) — name the subject if unclear!', { size: 17, weight: 700, anchor: 'middle', fill: '#FEF3C7', boldFill: '#FFE45C', font: FB });

  /* 3. Grade-9 Habitual Idiom: solía + infinitive ('solia') */
  const solCard = es11Card(d.fg,
    '**GRADE-9 HABITUAL IDIOM: SOLÍA + INFINITIVE (“USED TO”)**\n• **Imperfect habits:** **De pequeña, solía jugar al escondite** en la calle\n  y **solíamos visitar** a mis abuelos cada domingo.\n• **Present contrast:** **suelo + infinitive** (**Ahora suelo repasar**).\n\n**EXAMINER TRAP:** NEVER pair **soler** with **ayer** or Preterite!\n✗ Ayer solía estudiar tres horas → ✓ **Ayer estudié durante tres horas.**',
    { w: 718, size: 20.5, tab: 'SOLÍA + INFINITIVE', tabCol: '#B45309', stroke: ES11.gold, boldFill: '#FFE45C' });

  /* 4. Showpiece 2: Animated Childhood Imperfect vs Present Timeline ('timeline') */
  const tlG = G(d.fg);
  E('rect', { x: -358, y: -242, width: 716, height: 484, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES11.gold, 'stroke-width': 4 }, tlG);
  T(tlG, 0, -198, 'LA BRECHA GENERACIONAL — IMPERFECT vs PRESENT', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Horizontal timeline spine
  E('line', { x1: -324, y1: -154, x2: 324, y2: -154, stroke: '#475569', 'stroke-width': 5, 'stroke-linecap': 'round' }, tlG);
  const tlDotL = E('circle', { cx: -210, cy: -154, r: 10, fill: '#FB923C', stroke: '#FFFFFF', 'stroke-width': 3 }, tlG);
  const tlDotM = E('circle', { cx: 0, cy: -154, r: 10, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 3 }, tlG);
  const tlDotR = E('circle', { cx: 210, cy: -154, r: 10, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 3 }, tlG);

  // Left card: ANTES / IMPERFECT
  const pastB = G(tlG); tr(pastB, -184, 4);
  E('rect', { x: -150, y: -132, width: 300, height: 268, rx: 16, fill: 'rgba(234,88,12,0.16)', stroke: '#FB923C', 'stroke-width': 3 }, pastB);
  T(pastB, 0, -100, 'ANTES · IMPERFECT', { size: 19, weight: 800, anchor: 'middle', fill: '#FDBA74' });
  T(pastB, -132, -62, '• Cuando **era** niña, **vivía** allí', { size: 16.5, weight: 700, fill: '#F8FAFC', boldFill: '#FDBA74', font: FB });
  T(pastB, -132, -26, '• **Solíamos jugar** al aire libre', { size: 16.5, weight: 700, fill: '#F8FAFC', boldFill: '#FDBA74', font: FB });
  T(pastB, -132, 10, '• **Íbamos** al parque y **veíamos** dibujos', { size: 16, weight: 700, fill: '#F8FAFC', boldFill: '#FDBA74', font: FB });
  T(pastB, -132, 46, '• Abuelos **pasaban** la tarde charlando', { size: 16, weight: 700, fill: '#F8FAFC', boldFill: '#FDBA74', font: FB });
  E('rect', { x: -134, y: 74, width: 268, height: 44, rx: 10, fill: 'rgba(239,68,68,0.22)', stroke: '#F87171', 'stroke-width': 2 }, pastB);
  T(pastB, 0, 102, 'Single event = Preterite: me caí', { size: 15, weight: 800, anchor: 'middle', fill: '#FECACA', font: FB });

  // Center bridge badge
  const bridge = G(tlG); tr(bridge, 0, 4);
  E('rect', { x: -24, y: -56, width: 48, height: 112, rx: 14, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 3 }, bridge);
  T(bridge, 0, 10, '⇄', { size: 32, weight: 800, anchor: 'middle', fill: '#0F172A' });

  // Right card: HOY EN DÍA / PRESENT
  const nowB = G(tlG); tr(nowB, 184, 4);
  E('rect', { x: -150, y: -132, width: 300, height: 268, rx: 16, fill: 'rgba(37,99,235,0.18)', stroke: ES11.sky, 'stroke-width': 3 }, nowB);
  T(nowB, 0, -100, 'HOY EN DÍA · PRESENT', { size: 19, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(nowB, -132, -62, '• Ahora **tengo** más deberes', { size: 16.5, weight: 700, fill: '#F8FAFC', boldFill: '#7DD3FC', font: FB });
  T(nowB, -132, -26, '• **Suelo repasar** para exámenes', { size: 16.5, weight: 700, fill: '#F8FAFC', boldFill: '#7DD3FC', font: FB });
  T(nowB, -132, 10, '• Jóvenes **se comunican** por móvil', { size: 16, weight: 700, fill: '#F8FAFC', boldFill: '#7DD3FC', font: FB });
  T(nowB, -132, 46, '• **Están** pegados a las pantallas', { size: 16, weight: 700, fill: '#F8FAFC', boldFill: '#7DD3FC', font: FB });
  E('rect', { x: -134, y: 74, width: 268, height: 44, rx: 10, fill: 'rgba(34,197,94,0.2)', stroke: ES11.good, 'stroke-width': 2 }, nowB);
  T(nowB, 0, 102, 'mientras que / en cambio', { size: 15.5, weight: 800, anchor: 'middle', fill: '#BBF7D0', font: FB });

  // Bottom 3-time-frame Q7 tip
  E('rect', { x: -334, y: 164, width: 668, height: 58, rx: 12, fill: 'rgba(20,184,166,0.16)', stroke: ES11.teal, 'stroke-width': 2.5 }, tlG);
  T(tlG, 0, 190, '**Paper 2 Q7 Time-Frame Formula:**', { size: 16.5, weight: 800, anchor: 'middle', fill: '#5EEAD4', boldFill: '#FFE45C', font: FB });
  T(tlG, 0, 212, '**Antes** (Imperfect) + **ahora** (Present) + **en el futuro** (Future) = full range marks!', { size: 16, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  /* 5. Worked Imperfect Irregulars ('worked') */
  const workCard = es11Card(d.fg,
    '**WORKED IMPERFECT IRREGULARS (NOSOTROS)**\nCuando nosotros _______ (**ser**) pequeños, _______ (**ir**) todos los veranos al pueblo de mis abuelos y _______ (**ver**) las estrellas.\n\n• **ser** → **éramos** (accent on **é**!) · **ir** → **íbamos** (accent on **í**!)\n• **ver** → **veíamos** (keeps **e** + accent **í** — NEVER **víamos**!)',
    { w: 718, size: 20.5, tab: 'WORKED EXAMPLE', tabCol: '#0F766E', stroke: ES11.good, boldFill: '#FFE45C' });

  d.shot(0, { conf: 'leo', cast: { leo: { x: 255, y: 465, s: 1.02, mood: 'neutral' } } })
    .shot(at('imperfect') - 0.05, { set: 'stage', cast: { tiempo: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('solia') - 0.05, { set: 'room', cast: { idiom: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('timeline') - 0.05, { set: 'stage', cast: { vega: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('worked') - 0.05, { conf: 'acento', cast: { acento: { x: 255, y: 450, s: 1.02, mood: 'smug' } } });

  d.pop(discCmp, at('discovery') + 0.06, end('discovery') + 0.2, 780, 375);
  d.pop(impG, at('imperfect') + 0.06, end('imperfect') + 0.2, 775, 385);
  d.pop(solCard, at('solia') + 0.06, end('solia') + 0.2, 775, 375);
  d.pop(tlG, at('timeline') + 0.06, end('timeline') + 0.2, 775, 385);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.25, 780, 375);

  return t => {
    d.upd(t);
    sivRows.forEach((r, i) => op(r, P(t, mid('imperfect', 0.34 + i * 0.16), 0.24, pop)));
    op(pastB, P(t, mid('timeline', 0.06), 0.25, pop));
    op(nowB, P(t, mid('timeline', 0.38), 0.25, pop));
    const pulse = S.reduce ? 1 : 1 + 0.07 * Math.sin((t - at('timeline')) * 4);
    tr(bridge, 0, 4, pulse);
    op(tlDotL, 1); op(tlDotM, 1); op(tlDotR, 1);
  };
});
