/* Scene 6: Recap & Exam Traps ("Save yourself some marks", short: "★").
   4 Official Memory Hooks from guide.ts (SIV, WATERS, REVV MAC PHDD, Ten-Pon-Sal-Ven-Val)
   + 6 numbered Edexcel 4SP1 Exam Trap cards covering all examMistakes & misconceptions
   + animated ¡GRADE 9 READY! stamp. */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = es11Director(S);

  d.add('stage', es11StageBg(d.bg));
  d.add('room', es11Room(d.bg));
  d.who('vega'); d.who('tiempo'); d.who('acento'); d.who('idiom');

  const introCard = es11Card(d.fg,
    '**SAVE YOURSELF SOME MARKS!**\n**4** official Tense Mastery memory hooks\n**6** classic Edexcel **4SP1** traps to dodge in Papers 1, 2 & 3!',
    { w: 700, size: 26, tab: 'RECAP · ★', tabCol: '#B45309', stroke: ES11.gold, boldFill: '#FFE45C' });

  /* 4 Official Memory Hooks Stack ('hooks') */
  const hookG = G(d.fg);
  E('rect', { x: -360, y: -244, width: 720, height: 488, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES11.gold, 'stroke-width': 4 }, hookG);
  T(hookG, 0, -200, '4 OFFICIAL MEMORY HOOKS — IGCSE TENSE MASTERY', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const hRows = [
    ['1. SIV → era, iba, veía', 'Ser, Ir, Ver — the ONLY 3 irregular verbs in the entire Imperfect tense!', ES11.sky],
    ['2. W·A·T·E·R·S (Imperfect)', 'Weather · Age · Time · Emotion · Repeated habit · Setting / ongoing action!', ES11.violet],
    ['3. REVV MAC PHDD (Participles)', 'Roto, Escrito, Visto, Vuelto · Muerto, Abierto, Cubierto · Puesto, Hecho, Dicho, Devuelto!', ES11.gold],
    ['4. Ten-Pon-Sal-Ven-Val → add D!', 'tendr-, pondr-, saldr-, vendr-, valdr- power BOTH Future & Conditional!', ES11.good],
  ].map(([hd, bd, col], i) => {
    const r = G(hookG); tr(r, 0, -124 + i * 98);
    E('rect', { x: -332, y: -38, width: 664, height: 80, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -310, -8, hd, { size: 19, weight: 800, fill: col });
    T(r, -310, 22, bd, { size: 14.2, weight: 700, fill: '#F1F5F9', font: FB });
    return r;
  });

  const mkTrap = (num, wrong, fix, col) => es11Card(d.fg,
    `**AVOID:** ${wrong}\n**FIX:** ${fix}`,
    { w: 715, size: 22, tab: 'EXAM TRAP ' + num, tabCol: '#DC2626', stroke: col || ES11.gold, boldFill: '#FFE45C' });

  const cT1 = mkTrap(1, 'Dropping regular accents (**hablo** for **habló**) or adding accents to irregulars (**fuí, ví, tuvó**).', 'Regular **-é/-ó/-í/-ió** ALWAYS wear accents; **fui, fue, vi, tuve, hizo** take **ZERO**!', ES11.accent);
  const cT2 = mkTrap(2, '**hico**, **dijieron**, **buscé / llegé / empezé**, **hablastes**, or **comemos** for past **nosotros**.', '**hizo** (**c→z**), **dijeron / trajeron**, **yo** **busqué/llegué/empecé**, **comimos**, NEVER **-s** on **tú**!', ES11.gold);
  const cT3 = mkTrap(3, '**Mientras caminé…**, writing a single holiday bullet all in Imperfect, or mixing **había / hubo**.', '**Mientras** + Imperfect · Single trip = Preterite · **había** (background) vs **hubo** (sudden event)!', ES11.sky);
  const cT4 = mkTrap(4, '**tengo comido**, **he hablo**, **habemos**, or splitting **He no visto / Hemos ya cenado**.', 'Always **haber + -ado/-ido/irregular** (**he hablado**) — NEVER wedge **no**, pronouns, or **ya** inside!', ES11.violet);
  const cT5 = mkTrap(5, '**teneré / haceré**, accenting **hablarémos**, confusing **quería / querría**, or writing **en 5 años**.', '12 shared stems (**tendré, haré**), ZERO accent on **nosotros**, double **rr** **querría**, **dentro de**!', ES11.teal);
  const cT6 = mkTrap(6, '**He estado jugando por 4 años** or putting a gerund after prepositions (**después de comiendo**).', '**Llevo 4 años jugando** / **Juego desde hace 4 años** · Preposition + **INFINITIVE** (**Después de comer**)!', ES11.good);

  const readyStamp = es11Stamp(d.fg, '¡GRADE 9 READY!', '#22C55E');

  d.shot(0, { set: 'stage', cast: { vega: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'stage', cast: { tiempo: { x: 205, y: 470, s: 0.98, mood: 'smug' } } })
    .shot(at('t1') - 0.05, { conf: 'acento', cast: { acento: { x: 255, y: 450, s: 1.02, mood: 'shock' } } })
    .shot(at('t2') - 0.05, { conf: 'acento', cast: { acento: { x: 255, y: 450, s: 1.02, mood: 'smug' } } })
    .shot(at('t3') - 0.05, { set: 'stage', cast: { tiempo: { x: 205, y: 470, s: 0.96, mood: 'annoyed' } } })
    .shot(at('t4') - 0.05, { set: 'stage', cast: { tiempo: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('t5') - 0.05, { set: 'room', cast: { vega: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('t6') - 0.05, { set: 'stage', cast: { idiom: { x: 205, y: 470, s: 0.95, mood: 'happy' } } });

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
    hRows.forEach((r, i) => op(r, P(t, mid('hooks', 0.04 + i * 0.21), 0.22, pop)));
    const stOn = t >= mid('t6', 0.45);
    op(readyStamp, stOn ? 1 : 0);
    if (stOn) { tr(readyStamp, 775, 578, 0.85); readyStamp.set(P(t, mid('t6', 0.45), 0.38, linear)); }
  };
});
