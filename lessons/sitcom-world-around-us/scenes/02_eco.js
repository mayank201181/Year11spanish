/* Scene 2: Eco-solutions & subjunctive trigger (eco).
   Showpieces:
   - Bespoke Visual 2: 'es imprescindible que + subjunctive' Trigger Machine
     (animated mechanical lever flipping between NO QUE → Infinitive & QUE → Subjunctive)
   - Bespoke Visual 3: Environmental Problems → Personal Solutions → Global Actions
     3-Tier Eco Pyramid
   - 5 Eco-Verb Spelling/Stem Shifts, Worked Upgrade, Hypothetical Si-Clause Blueprint,
     Costa Rica & Madrid/Barcelona Real-World Panel, and 3-Way 'Save' Split Panel. */
scene('eco', S => {
  const { at, end, mid } = S;
  const d = es11Director(S);

  d.add('stage', es11StageBg(d.bg));
  d.add('room', es11Room(d.bg));
  d.who('leo'); d.who('acento'); d.who('vega'); d.who('idiom'); d.who('tiempo');

  /* 1. Discovery 3-Way Comparison ('discovery') */
  const discCard = es11Card(d.fg,
    '**THREE WAYS TO SAY “RECYCLE GLASS”**\n**A)** **Hay que reciclar** vidrio.  (infinitive)\n**B)** **Se debería reciclar** vidrio.  (infinitive)\n**C)** **Es imprescindible que reciclemos** vidrio.  (SUBJUNCTIVE!)\n\nWhy do **A** and **B** stay **reciclar**, while **C** flips to **reciclemos**?',
    { w: 710, size: 22.5, tab: 'DISCOVERY PUZZLE', tabCol: '#B45309', stroke: ES11.gold, boldFill: '#FFE45C' });

  /* 2. BESPOKE VISUAL 2: 'es imprescindible que + subjunctive' Trigger Machine ('switchboard') */
  const trigG = G(d.fg);
  E('rect', { x: -356, y: -244, width: 712, height: 488, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES11.gold, 'stroke-width': 4 }, trigG);
  T(trigG, 0, -202, 'THE SUBJUNCTIVE TRIGGER MACHINE', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Central mechanical switch housing + rotating lever
  const mech = G(trigG); tr(mech, 0, -134);
  E('rect', { x: -64, y: -28, width: 128, height: 56, rx: 14, fill: '#1E293B', stroke: '#94A3B8', 'stroke-width': 3 }, mech);
  const lever = G(mech);
  E('line', { x1: 0, y1: 12, x2: 0, y2: -36, stroke: '#FFE45C', 'stroke-width': 7, 'stroke-linecap': 'round' }, lever);
  E('circle', { cx: 0, cy: -38, r: 10, fill: '#EF4444', stroke: '#FFFFFF', 'stroke-width': 2.5 }, lever);
  E('circle', { cx: 0, cy: 12, r: 9, fill: '#CBD5E1', stroke: '#0F172A', 'stroke-width': 2.5 }, mech);
  T(mech, -108, 6, 'NO QUE', { size: 16, weight: 800, anchor: 'end', fill: ES11.good });
  T(mech, 108, 6, '+ QUE', { size: 16, weight: 800, anchor: 'start', fill: '#F59E0B' });

  // Left Track: NO QUE -> Infinitive
  const leftTr = G(trigG); tr(leftTr, -172, 26);
  E('rect', { x: -160, y: -116, width: 320, height: 242, rx: 18, fill: 'rgba(16,185,129,0.16)', stroke: ES11.good, 'stroke-width': 3.5 }, leftTr);
  E('rect', { x: -144, y: -102, width: 288, height: 36, rx: 10, fill: '#047857' }, leftTr);
  T(leftTr, 0, -78, 'NO “QUE” → + INFINITIVE', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(leftTr, 0, -40, '• **Hay que / Se debe** + inf.', { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });
  T(leftTr, 0, -10, '• **Se debería / Habría que** + inf.', { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });
  T(leftTr, 0, 20, '• **Deberíamos / Podríamos** + inf.', { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });
  E('rect', { x: -144, y: 42, width: 288, height: 68, rx: 12, fill: 'rgba(6,95,70,0.65)', stroke: '#56D69B', 'stroke-width': 2 }, leftTr);
  T(leftTr, 0, 70, '**Se debería invertir** en', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(leftTr, 0, 96, 'las energías renovables.', { size: 16.5, weight: 700, anchor: 'middle', fill: '#D1FAE5', font: FB });

  // Right Track: URGENCY + QUE -> Present Subjunctive
  const rightTr = G(trigG); tr(rightTr, 172, 26);
  E('rect', { x: -160, y: -116, width: 320, height: 242, rx: 18, fill: 'rgba(245,158,11,0.18)', stroke: '#F59E0B', 'stroke-width': 3.5 }, rightTr);
  E('rect', { x: -144, y: -102, width: 288, height: 36, rx: 10, fill: '#B45309' }, rightTr);
  T(rightTr, 0, -78, 'TRIGGER + “QUE” → SUBJUNCTIVE', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(rightTr, 0, -40, '• **Es imprescindible que** + subj.', { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  T(rightTr, 0, -10, '• **Es urgente / esencial que** + subj.', { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  T(rightTr, 0, 20, '• **WEIRDO**: flip **-ar→-e · -er/-ir→-a**!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FDE68A', font: FB });
  E('rect', { x: -144, y: 42, width: 288, height: 68, rx: 12, fill: 'rgba(146,64,14,0.65)', stroke: '#FFE45C', 'stroke-width': 2 }, rightTr);
  T(rightTr, 0, 70, '**Es imprescindible que**', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(rightTr, 0, 96, '**reciclemos** vidrio y papel.', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  // Bottom Mnemonic Bar
  E('rect', { x: -332, y: 172, width: 664, height: 52, rx: 14, fill: 'rgba(124,58,237,0.3)', stroke: ES11.violet, 'stroke-width': 2.5 }, trigG);
  T(trigG, 0, 205, 'Hook: «Sin QUE, sin cambio; con QUE, cambia la vocal!»', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  /* 3. BESPOKE VISUAL 3: 3-Tier Eco Pyramid ('pyramid') */
  const pyrG = G(d.fg);
  E('rect', { x: -356, y: -244, width: 712, height: 488, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES11.teal, 'stroke-width': 4 }, pyrG);
  T(pyrG, 0, -200, '3-TIER ECO PYRAMID: PROBLEMS → PERSONAL → GLOBAL', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Tier 3 (Apex): Global Actions (truncated-top pyramid so text fits comfortably inside!)
  const t3 = G(pyrG);
  E('polygon', { points: '-128,-168 128,-168 206,-46 -206,-46', fill: 'rgba(245,183,49,0.24)', stroke: ES11.gold, 'stroke-width': 3.5 }, t3);
  T(t3, 0, -134, 'TIER 3: GLOBAL ACTIONS', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(t3, 0, -104, '**Es urgente que** el gobierno', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(t3, 0, -76, '**reduzca** emisiones · **para que** + subj.', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FDE68A', boldFill: '#56D69B', font: FB });

  // Tier 2 (Middle): Personal Solutions
  const t2 = G(pyrG);
  E('polygon', { points: '-212,-38 212,-38 282,84 -282,84', fill: 'rgba(20,184,166,0.22)', stroke: ES11.teal, 'stroke-width': 3.5 }, t2);
  T(t2, 0, -8, 'TIER 2: PERSONAL (PARA + INF · EN VEZ DE)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(t2, 0, 24, '**Para ahorrar agua**, me ducho **en vez de bañarme**', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(t2, 0, 54, '**apagar luces** · **desenchufar** · **reutilizar bolsas**', { size: 15, weight: 700, anchor: 'middle', fill: '#CCFBF1', boldFill: '#FFE45C', font: FB });

  // Tier 1 (Base): Environmental Problems
  const t1 = G(pyrG);
  E('polygon', { points: '-288,92 288,92 338,206 -338,206', fill: 'rgba(239,68,68,0.20)', stroke: ES11.bad, 'stroke-width': 3.5 }, t1);
  T(t1, 0, 126, 'TIER 1: ENVIRONMENTAL PROBLEMS (THE BASE)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(t1, 0, 156, '**combustibles fósiles** · **contaminación** · **plásticos de un solo uso**', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(t1, 0, 184, 'Climb base → apex in Paper 2 Q7 & Paper 3 for top marks!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FECDD3', font: FB });

  /* 4. Five Eco-Verb Spelling/Stem Shifts ('shifts') */
  const shiftSteps = es11Steps(d.fg, '5 ECO-VERB SPELLING & STEM SHIFTS', [
    ['proteger', '**g → j**: **protejo → protejamos / protejan**'],
    ['reducir', '**-zco → -zca**: **reduzcamos** (pret. **reduje**)'],
    ['apagar', '**-gar → -gu-**: **apagué / apaguemos**'],
    ['reutilizar', '**-zar → -c-**: **reutilicé / organicé**'],
    ['destruir', '**i → y**: **destruyó / destruyan**'],
  ], { w: 724, stroke: ES11.accent });

  /* 5. Worked Subjunctive Upgrade ('worked') */
  const workCard = es11Card(d.fg,
    '**WORKED GRADE-9 SUBJUNCTIVE UPGRADE**\nInfinitive: **Deberíamos proteger el planeta y apagar las luces.**\n\nTrigger: **Es imprescindible que nosotros…**\n• **proteger** (**g → j**) → **protejamos**\n• **apagar** (**g → gu**) → **apaguemos**\n→ **Es imprescindible que protejamos el planeta y apaguemos las luces.**',
    { w: 716, size: 21, tab: 'WORKED EXAMPLE', tabCol: '#0F766E', stroke: ES11.good, boldFill: '#FFE45C' });

  /* 6. Hypothetical Grade-9 Si-Clause Blueprint ('siclause') */
  const siG = G(d.fg);
  E('rect', { x: -356, y: -220, width: 712, height: 440, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES11.gold, 'stroke-width': 4 }, siG);
  T(siG, 0, -174, 'HYPOTHETICAL GRADE-9 “SI” CLAUSE', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -326, y: -136, width: 288, height: 92, rx: 16, fill: 'rgba(139,92,246,0.24)', stroke: ES11.violet, 'stroke-width': 3 }, siG);
  T(siG, -182, -100, 'SI + IMPERFECT SUBJ.', { size: 18, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  T(siG, -182, -66, '**(-ra)** = unreal “if”', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  const siArr = arrow(siG, -32, -90, 32, -90, { color: '#FFE45C', width: 6 });

  E('rect', { x: 38, y: -136, width: 288, height: 92, rx: 16, fill: 'rgba(20,184,166,0.24)', stroke: ES11.teal, 'stroke-width': 3 }, siG);
  T(siG, 182, -100, 'CONDITIONAL', { size: 18, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  T(siG, 182, -66, '**(-ía)** = “would”', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  E('rect', { x: -326, y: -16, width: 652, height: 74, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: ES11.gold, 'stroke-width': 2.5 }, siG);
  T(siG, 0, 14, '• **Si** todo el mundo **reciclara**, **habría** menos basura.', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(siG, 0, 44, '• **Si** todo el mundo **usara** el transporte público, **habría** menos contaminación.', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#56D69B', font: FB });

  E('rect', { x: -290, y: 84, width: 580, height: 54, rx: 14, fill: 'rgba(239,68,68,0.22)', stroke: ES11.bad, 'stroke-width': 3 }, siG);
  T(siG, 0, 118, 'NEVER put conditional (-ía) right after SI! (NOT Si reciclaría)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  /* 7. Real-World Speaking Case Studies ('realworld') */
  const rwCmp = es11Compare(d.fg,
    { title: 'COSTA RICA (~98% RENEWABLE)', col: ES11.good, body: '• Reversed deforestation via\n  **el pago por servicios ambientales**\n• Hydro, geothermal, **energía eólica**\n  (wind) & **energía solar**\n• Paper 3 Speaking gold!' },
    { title: 'MADRID & BARCELONA (ZBE)', col: ES11.sky, body: '• **Zonas de Bajas Emisiones**\n  restrict high-polluting cars\n• Electric buses + bike-sharing:\n  **BiciMAD** & **Bicing**\n• Cuts **la contaminación del aire**!' },
    { w: 730 });

  /* 8. Three-Way 'Save' Split Panel ('savetrio') */
  const saveG = G(d.fg);
  E('rect', { x: -356, y: -214, width: 712, height: 428, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES11.gold, 'stroke-width': 4 }, saveG);
  T(saveG, 0, -168, 'THREE MEANINGS OF ENGLISH “TO SAVE”', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const saveCols = [
    ['AHORRAR', 'Allowance & Amps', 'money, water,\nelectricity', '**ahorrar agua**\n**ahorrar energía**', ES11.good],
    ['GUARDAR', 'Google Doc', 'computer files,\nsecrets', '**guardar el archivo**\n**guardar un secreto**', ES11.sky],
    ['SALVAR', 'Superhero', 'rescue lives,\nthe planet', '**salvar el planeta**\n**salvar vidas**', ES11.accent],
  ].map(([verb, hook, desc, ex, col], i) => {
    const r = G(saveG); tr(r, -226 + i * 226, 20);
    E('rect', { x: -104, y: -148, width: 208, height: 296, rx: 16, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, r);
    E('rect', { x: -90, y: -134, width: 180, height: 40, rx: 10, fill: col }, r);
    T(r, 0, -106, verb, { size: 22, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(r, 0, -64, hook, { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(r, 0, -24, desc, { size: 16, weight: 600, anchor: 'middle', fill: '#CBD5E1', font: FB, lh: 22 });
    E('rect', { x: -92, y: 42, width: 184, height: 84, rx: 10, fill: 'rgba(15,23,42,0.75)', stroke: col, 'stroke-width': 1.8 }, r);
    T(r, 0, 74, ex, { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB, lh: 26 });
    return r;
  });

  /* Shots */
  d.shot(0, { set: 'room', cast: { leo: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('switchboard') - 0.05, { conf: 'acento', cast: { acento: { x: 255, y: 450, s: 1.02, mood: 'smug' } } })
    .shot(at('pyramid') - 0.05, { set: 'stage', cast: { vega: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('shifts') - 0.05, { conf: 'acento', cast: { acento: { x: 255, y: 450, s: 1.02, mood: 'shock' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { vega: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('siclause') - 0.05, { set: 'stage', cast: { idiom: { x: 205, y: 470, s: 0.95, mood: 'smug' } } })
    .shot(at('realworld') - 0.05, { set: 'stage', cast: { tiempo: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('savetrio') - 0.05, { set: 'stage', cast: { idiom: { x: 205, y: 470, s: 0.95, mood: 'happy' } } });

  d.pop(discCard, at('discovery') + 0.06, end('discovery') + 0.2, 775, 375);
  d.pop(trigG, at('switchboard') + 0.06, end('switchboard') + 0.2, 778, 385);
  d.pop(pyrG, at('pyramid') + 0.06, end('pyramid') + 0.2, 775, 385);
  d.pop(shiftSteps, at('shifts') + 0.06, end('shifts') + 0.2, 778, 385);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.2, 775, 375);
  d.pop(siG, at('siclause') + 0.06, end('siclause') + 0.2, 775, 380);
  d.pop(rwCmp, at('realworld') + 0.06, end('realworld') + 0.2, 775, 375);
  d.pop(saveG, at('savetrio') + 0.06, end('savetrio') + 0.25, 775, 382);

  return t => {
    d.upd(t);

    // Trigger Machine lever flips left (-42 deg) -> right (+42 deg) halfway through 'switchboard'
    const flipP = P(t, mid('switchboard', 0.48), 0.55, ease);
    tr(lever, 0, 0, 1, lerp(-42, 42, flipP));
    op(leftTr, lerp(1, 0.52, flipP));
    op(rightTr, lerp(0.45, 1, flipP));

    // Pyramid builds bottom -> middle -> apex during 'pyramid'
    op(t1, P(t, at('pyramid') + 0.12, 0.35, pop));
    op(t2, P(t, mid('pyramid', 0.26), 0.35, pop));
    op(t3, P(t, mid('pyramid', 0.62), 0.35, pop));

    // Eco-verb steps progressive reveal (all 5 visible cleanly by 65%)
    shiftSteps.step(1 + 4 * P(t, at('shifts') + 0.1, Math.max(0.8, (end('shifts') - at('shifts')) * 0.62), linear));

    // Si-clause arrow
    siArr.set(P(t, mid('siclause', 0.18), 0.4, linear));

    // Save trio columns pop sequentially
    saveCols.forEach((c, i) => op(c, P(t, mid('savetrio', 0.10 + i * 0.26), 0.25, pop)));
  };
});
