/* Scene 6: Recap & Exam Traps ("Save yourself some marks", short: "★").
   3 Official Memory Hooks from guide.ts + 6 numbered Edexcel 4SP1 Exam Trap cards
   covering all examMistakes & misconceptions + ¡GRADE 9 READY! stamp. */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = es11Director(S);

  d.add('stage', es11StageBg(d.bg));
  d.add('room', es11Room(d.bg));
  d.who('vega'); d.who('idiom'); d.who('acento'); d.who('tiempo'); d.who('leo');

  const introCard = es11Card(d.fg,
    '**SAVE YOURSELF SOME MARKS!**\n**3** official Area D memory hooks\n**6** classic Edexcel **4SP1** traps to dodge every exam!',
    { w: 690, size: 27, tab: 'RECAP · ★', tabCol: '#B45309', stroke: ES11.gold, boldFill: '#FFE45C' });

  /* 3 Official Memory Hooks Stack ('hooks') */
  const hookG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES11.gold, 'stroke-width': 4 }, hookG);
  T(hookG, 0, -184, '3 MEMORY HOOKS — AREA D WORLD AROUND US', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const hRows = [
    ['1. EL PLANETA TIE-MA (MASCULINE!)', 'Greek -ma nouns (el problema, el clima, el sistema, el ecosistema, el tema) + el planeta & el mapa = MASCULINE!', ES11.sky],
    ['2. THREE MEANINGS OF “TO SAVE”', 'Ahorrar = Allowance/Amps (water/energy) · Guardar = Google Doc (files) · Salvar = Superhero (lives/planet)!', ES11.gold],
    ['3. SIN QUE, SIN CAMBIO; CON QUE, CAMBIA LA VOCAL', 'Hay que / Se debería + INFINITIVE (no que) · Es urgente / imprescindible QUE + PRESENT SUBJUNCTIVE!', ES11.good],
  ].map(([hd, bd, col], i) => {
    const r = G(hookG); tr(r, 0, -96 + i * 116);
    E('rect', { x: -325, y: -44, width: 650, height: 92, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, r);
    T(r, -304, -12, hd, { size: 19, weight: 800, fill: col });
    const lns = es11Wrap(bd, 16.5, 608, FB, 700);
    lns.forEach((ln, k) => T(r, -304, 15 + k * 22, ln, { size: 16.5, weight: 700, fill: '#F1F5F9', font: FB }));
    return r;
  });

  /* 6 Numbered Edexcel 4SP1 Exam Trap Cards */
  const mkTrap = (num, wrong, fix, col) => es11Card(d.fg,
    `**AVOID:** ${wrong}\n**FIX:** ${fix}`,
    { w: 706, size: 23, tab: 'EXAM TRAP ' + num, tabCol: '#DC2626', stroke: col || ES11.gold, boldFill: '#FFE45C' });

  const cT1 = mkTrap(1, '**la problema, la planeta, la agua**, or **el agua contaminado**.', '**el problema grave · nuestro planeta · el agua limpia / contaminada · mucha hambre**!', ES11.sky);
  const cT2 = mkTrap(2, '**se debería reciclamos · por proteger · antes de subiendo · protegamos / apagé / organizé**.', '**se debería reciclar · para proteger · antes de subir · protejamos · reduzcamos · apagué · organicé**!', ES11.accent);
  const cT3 = mkTrap(3, 'Mixing up **ahorrar / guardar / salvar**, or using **actualmente** for “actually”.', '**ahorrar** (energy) · **guardar** (files) · **salvar** (planet) · **actualmente** = currently (**en realidad** = actually)!', ES11.gold);
  const cT4 = mkTrap(4, '**Me preocupa los sin techos**, **hayan pobreza**, or **ayudé los necesitados**.', '**Me preocupan los sin techo** (invariable!) · singular **haya** · personal **a** (**ayudar a los necesitados**)!', ES11.violet);
  const cT5 = mkTrap(5, 'Writing a **140-word** Paper 2 Q7 essay purely in the present tense.', 'Blend **Past (Pret. + Imp.)**, **Present (suelo + inf)**, and **Future (cuando + subj)** or **Si + -ra → -ía**!', ES11.teal);
  const cT6 = mkTrap(6, 'Falling for Paper 1/2 pivots (**antes… pero ahora…**) or 1-word Paper 3 answers.', 'Verify **who / what / when** after pivots · Expand Paper 3 with **cause + example + subjunctive advice**!', ES11.good);

  const readyStamp = es11Stamp(d.fg, '¡GRADE 9 READY!', '#22C55E');

  /* Shots */
  d.shot(0, { set: 'stage', cast: { vega: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'stage', cast: { idiom: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'acento', cast: { acento: { x: 255, y: 450, s: 1.02, mood: 'shock' } } })
    .shot(at('t2') - 0.05, { conf: 'acento', cast: { acento: { x: 255, y: 450, s: 1.02, mood: 'smug' } } })
    .shot(at('t3') - 0.05, { set: 'stage', cast: { idiom: { x: 205, y: 470, s: 0.95, mood: 'annoyed' } } })
    .shot(at('t4') - 0.05, { set: 'stage', cast: { tiempo: { x: 205, y: 470, s: 0.96, mood: 'shock' } } })
    .shot(at('t5') - 0.05, { set: 'stage', cast: { tiempo: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('t6') - 0.05, { set: 'room', cast: { leo: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(introCard, at('intro') + 0.06, end('intro') + 0.2, 775, 365);
  d.pop(hookG, at('hooks') + 0.06, end('hooks') + 0.2, 775, 385);
  d.pop(cT1, at('t1') + 0.06, end('t1') + 0.2, 780, 365);
  d.pop(cT2, at('t2') + 0.06, end('t2') + 0.2, 780, 365);
  d.pop(cT3, at('t3') + 0.06, end('t3') + 0.2, 775, 365);
  d.pop(cT4, at('t4') + 0.06, end('t4') + 0.2, 775, 365);
  d.pop(cT5, at('t5') + 0.06, end('t5') + 0.2, 775, 365);
  d.pop(cT6, at('t6') + 0.06, end('t6') + 0.25, 775, 330);

  return t => {
    d.upd(t);
    hRows.forEach((r, i) => op(r, P(t, mid('hooks', 0.06 + i * 0.26), 0.24, pop)));
    const stOn = t >= mid('t6', 0.45);
    op(readyStamp, stOn ? 1 : 0);
    if (stOn) { tr(readyStamp, 775, 578, 0.85); readyStamp.set(P(t, mid('t6', 0.45), 0.38, linear)); }
  };
});
