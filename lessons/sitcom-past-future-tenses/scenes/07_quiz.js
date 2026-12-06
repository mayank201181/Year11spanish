/* Scene 7: Quick-fire quiz + callback stinger (quiz).
   Uses es11QuizScene (which automatically hides outroC before sting1), then unveils
   Leo's SPOTLESS Draft 2.0 Paper 2 Mock Card (every Cold Open tense disaster fixed!)
   stamped ¡GRADE 9! with Tiempo's salute banner. */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);

  // Leo's FIXED Draft 2.0 Card (sits cleanly below small QUICK-FIRE QUIZ header at y=140)
  E('rect', { x: -350, y: -206, width: 700, height: 412, rx: 24, fill: '#FFFDF5', stroke: ES11.gold, 'stroke-width': 5 }, panel);
  E('rect', { x: -330, y: -188, width: 660, height: 48, rx: 12, fill: '#14532D' }, panel);
  T(panel, 0, -155, 'LEO’S PAPER 2 MOCK DRAFT 2.0 (GRADE 9!)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const fixRows = [
    ['1. Ayer habló, fui, tuvo éxito, hizo deberes y dijeron la verdad.', 'Regular accent · zero-accent strong stems · c→z · j-stem -eron!', '#DCFCE7', '#15803D'],
    ['2. Mientras caminaba, empezó a llover.', 'Imperfect background wave interrupted by Preterite bolt!', '#E0F2FE', '#0369A1'],
    ['3. No he visto esa película · Llevo cuatro años jugando.', 'Unbreakable haber glue + Present duration idiom!', '#FEF3C7', '#B45309'],
    ['4. Tendré 17, haré voluntariado · Después de comer, sigo estudiando!', 'Shared Future stems + preposition infinitive + seguir gerund!', '#EDE9FE', '#6D28D9'],
  ].map(([sp, note, bg, bd], i) => {
    const r = G(panel); tr(r, 0, -96 + i * 74);
    E('rect', { x: -322, y: -30, width: 644, height: 62, rx: 12, fill: bg, stroke: bd, 'stroke-width': 2.5 }, r);
    T(r, -300, -4, sp, { size: 15.8, weight: 800, fill: '#0F172A' });
    T(r, -300, 21, note, { size: 14.5, weight: 700, fill: bd, font: FB });
    tr(tick(r, 12, '#15803D'), 298, 0);
    return r;
  });

  // Tiempo Grade-9 banner at bottom
  const g9Bar = G(panel); tr(g9Bar, 0, 174);
  E('rect', { x: -322, y: -20, width: 644, height: 40, rx: 10, fill: '#FEF08A', stroke: '#B45309', 'stroke-width': 2.5 }, g9Bar);
  T(g9Bar, 0, 7, '¡Magnífico, Leo! All 6 indicative tenses + spotless idioms = Grade 9!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#78350F', font: FB });

  const gradeStamp = es11Stamp(stg, '¡GRADE 9!', '#22C55E');

  const base = es11QuizScene(S, {
    accent: ES11.gold,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      es11Pop(panel, t, at('sting1'), 760, 445);
      fixRows.forEach((r, i) => op(r, P(t, mid('sting1', 0.08 + i * 0.20), 0.22, pop)));
      op(g9Bar, P(t, mid('sting2', 0.45), 0.28, pop));
      const st2 = t >= mid('sting2', 0.10);
      op(gradeStamp, st2 ? 1 : 0);
      if (st2) { tr(gradeStamp, 1005, 178, 0.58); gradeStamp.set(P(t, mid('sting2', 0.10), 0.38, linear)); }
    },
  });
  return base;
});
