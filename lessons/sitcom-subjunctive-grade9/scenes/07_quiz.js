/* Scene 7: Quick-fire quiz + Season Finale callback stinger (quiz).
   Uses es11QuizScene (which automatically hides outroC before sting1), then unveils
   Leo's SPOTLESS Draft 2.0 Final Mock Essay Card (retiring all-present-tense panic forever!)
   with all 4 Cold Open errors upgraded to Grade 9 + ¡GRADE 9! stamp. */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);

  // Leo's FIXED Draft 2.0 Card (sits cleanly below small QUICK-FIRE QUIZ header at y=140)
  E('rect', { x: -348, y: -206, width: 696, height: 412, rx: 24, fill: '#FFFDF5', stroke: ES11.gold, 'stroke-width': 5 }, panel);
  E('rect', { x: -328, y: -188, width: 656, height: 48, rx: 12, fill: '#14532D' }, panel);
  T(panel, 0, -155, 'LEO’S FINAL MOCK ESSAY (GRADE-9 DRAFT 2.0)', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const fixRows = [
    ['1. Creo que el examen es difícil, pero no creo que sea imposible.', 'Certainty → indicative (es) · Negated doubt → subjunctive (sea)!', '#DCFCE7', '#15803D'],
    ['2. Cuando tenga dieciocho años, iré a la universidad.', 'Future cuando → Present Subjunctive (tenga) + Simple Future (iré)!', '#E0F2FE', '#0369A1'],
    ['3. Si tuviera más dinero, viajaría por Latinoamérica.', 'Type 2 Si Clause → Imperfect Subjunctive (-ra) + Conditional (-ía)!', '#FEF3C7', '#B45309'],
    ['4. Gracias por tu ayuda; busco mi móvil, sé nadar, ¡y se lo di!', 'por (cause) · no prep on buscar · saber + inf · Double-L → se lo!', '#EDE9FE', '#6D28D9'],
  ].map(([sp, note, bg, bd], i) => {
    const r = G(panel); tr(r, 0, -96 + i * 74);
    E('rect', { x: -320, y: -30, width: 640, height: 62, rx: 12, fill: bg, stroke: bd, 'stroke-width': 2.5 }, r);
    T(r, -298, -4, sp, { size: 15.5, weight: 800, fill: '#0F172A' });
    T(r, -298, 21, note, { size: 14, weight: 700, fill: bd, font: FB });
    tr(tick(r, 12, '#15803D'), 296, 0);
    return r;
  });

  // Season Finale Grade-9 banner at bottom
  const g9Bar = G(panel); tr(g9Bar, 0, 174);
  E('rect', { x: -320, y: -20, width: 640, height: 40, rx: 10, fill: '#FEF08A', stroke: '#B45309', 'stroke-width': 2.5 }, g9Bar);
  T(g9Bar, 0, 7, '¡Magnífico, Leo! Present-tense panic retired — ¡Ojalá saques un nueve!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#78350F', font: FB });

  // Giant GRADE 9 stamp!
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
