/* Scene 7: Quick-fire quiz + callback stinger (quiz).
   Uses es11QuizScene (which automatically hides outroC before sting1), then unveils
   Leo's SPOTLESS Draft 2.0 Area E Essay Card (every Cold Open disaster fixed
   + duration idiom & subjunctive advice clincher!) stamped ¡GRADE 9! */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);

  // Leo's FIXED Draft 2.0 Card (sits cleanly below small QUICK-FIRE QUIZ header at y=140)
  E('rect', { x: -348, y: -206, width: 696, height: 412, rx: 24, fill: '#FFFDF5', stroke: ES11.gold, 'stroke-width': 5 }, panel);
  E('rect', { x: -328, y: -188, width: 656, height: 48, rx: 12, fill: '#14532D' }, panel);
  T(panel, 0, -155, 'LEO’S PAPER 2 Q7 AREA E ESSAY (DRAFT 2.0)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const fixRows = [
    ['1. Para mantenerme en forma, evito comer comida basura.', 'Always infinitive after para & evitar + reflexive me!', '#DCFCE7', '#15803D'],
    ['2. Me duele la cabeza y me duelen las piernas.', 'Definite articles la/las + plural duelen for legs!', '#E0F2FE', '#0369A1'],
    ['3. Llevo cuatro años jugando al baloncesto y toco la guitarra.', 'Llevar + time + gerund + B-A-M tocar for instruments!', '#FEF3C7', '#B45309'],
    ['4. Pedí la cuenta; estaba fría — ¡aconsejo que duermas 8 h!', 'Pedir (no por!) + Imperfect estar + Present Subjunctive!', '#EDE9FE', '#6D28D9'],
  ].map(([sp, note, bg, bd], i) => {
    const r = G(panel); tr(r, 0, -96 + i * 74);
    E('rect', { x: -320, y: -30, width: 640, height: 62, rx: 12, fill: bg, stroke: bd, 'stroke-width': 2.5 }, r);
    T(r, -298, -4, sp, { size: 15.5, weight: 800, fill: '#0F172A' });
    T(r, -298, 21, note, { size: 14.5, weight: 700, fill: bd, font: FB });
    tr(tick(r, 12, '#15803D'), 296, 0);
    return r;
  });

  // Grade-9 banner at bottom
  const g9Bar = G(panel); tr(g9Bar, 0, 174);
  E('rect', { x: -320, y: -20, width: 640, height: 40, rx: 10, fill: '#FEF08A', stroke: '#B45309', 'stroke-width': 2.5 }, g9Bar);
  T(g9Bar, 0, 7, '¡Sobresaliente, Leo! Duration idiom + spotless subjunctive = Grade 9!', { size: 18, weight: 800, anchor: 'middle', fill: '#78350F', font: FB });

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
