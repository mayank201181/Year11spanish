/* Scene 3: Perfect (he hecho) & Pluperfect (había hecho) (perfect).
   Showpieces: Bespoke animated SVG HABER + Participle Builder with glowing weld lock,
   Irregular Participles Vault (REVV MAC PHDD), Unbreakable Glue Rule board, and
   worked Pluperfect/Perfect examples. */
scene('perfect', S => {
  const { at, end, mid } = S;
  const d = es11Director(S);

  d.add('stage', es11StageBg(d.bg));
  d.add('room', es11Room(d.bg));
  d.who('acento'); d.who('tiempo'); d.who('idiom'); d.who('vega');

  /* 1. Discovery puzzle ('discovery') */
  const discCard = es11Card(d.fg,
    '**COMPOUND TENSES — PRESENT PERFECT & PLUPERFECT**\n• Mi hermana **ha roto** su móvil. (Present Perfect: has broken)\n• Mis padres ya **habían abierto** las ventanas. (Pluperfect: had opened)\n\nDoes **roto** or **abierto** change to **-a** or **-os**?\n**NEVER!** After **haber**, the past participle is **100% invariable (-o)**!',
    { w: 715, size: 22, tab: 'DISCOVERY PUZZLE', tabCol: '#9F1239', stroke: ES11.accent, boldFill: '#FFE45C' });

  /* 2. Showpiece: HABER + Participle Builder ('builder') */
  const bldG = G(d.fg);
  E('rect', { x: -362, y: -244, width: 724, height: 488, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES11.gold, 'stroke-width': 4 }, bldG);
  T(bldG, 0, -200, 'HABER + PAST PARTICIPLE BUILDER (UNBREAKABLE WELD!)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left tank: HABER auxiliaries
  const leftBox = G(bldG); tr(leftBox, -188, -16);
  E('rect', { x: -154, y: -154, width: 308, height: 308, rx: 16, fill: 'rgba(139,92,246,0.16)', stroke: ES11.violet, 'stroke-width': 3 }, leftBox);
  T(leftBox, 0, -122, '1. HELPER VERB HABER', { size: 17.5, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  T(leftBox, -74, -92, 'PERFECT', { size: 15, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(leftBox, 64, -92, 'PLUPERFECT', { size: 15, weight: 800, anchor: 'middle', fill: '#F5B731' });

  const habRows = [
    ['yo: **he**', '**había**'],
    ['tú: **has**', '**habías**'],
    ['él/ella: **ha**', '**había**'],
    ['nos.: **hemos**', '**habíamos**'],
    ['vos.: **habéis**', '**habíais**'],
    ['ellos: **han**', '**habían**'],
  ];
  habRows.forEach(([pr, pl], i) => {
    const y = -58 + i * 33;
    T(leftBox, -74, y, pr, { size: 15.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#38BDF8', font: FB });
    T(leftBox, 64, y, pl, { size: 15.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  });

  // Glowing centre weld "+" badge
  const weldG = G(bldG); tr(weldG, 0, -16);
  E('circle', { r: 23, fill: '#F59E0B', stroke: '#FFFFFF', 'stroke-width': 3 }, weldG);
  T(weldG, 0, 9, '+', { size: 32, weight: 800, anchor: 'middle', fill: '#0F172A' });

  // Right tank: Participles
  const rightBox = G(bldG); tr(rightBox, 188, -16);
  E('rect', { x: -154, y: -154, width: 308, height: 308, rx: 16, fill: 'rgba(34,197,94,0.14)', stroke: ES11.good, 'stroke-width': 3 }, rightBox);
  T(rightBox, 0, -122, '2. INVARIABLE PARTICIPLE', { size: 17.5, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  const partLines = [
    ['-AR → **-ado**', 'hablar → **hablado**'],
    ['-ER → **-ido**', 'comer → **comido**'],
    ['-IR → **-ido**', 'vivir → **vivido**'],
    ['VOWEL STEM → **-ído**', 'leer → **leído** · oír → **oído**'],
    ['', 'traer → **traído** · caído'],
  ];
  partLines.forEach(([a, b], i) => {
    const y = -76 + i * 44;
    if (a) T(rightBox, 0, y, a, { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
    T(rightBox, 0, y + 20, b, { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  });

  // Bottom danger bar
  const bldWarn = G(bldG); tr(bldWarn, 0, 186);
  E('rect', { x: -340, y: -32, width: 680, height: 64, rx: 14, fill: 'rgba(225,29,72,0.22)', stroke: '#FB7185', 'stroke-width': 2.5 }, bldWarn);
  T(bldWarn, 0, -4, 'NEVER **tengo comido** (use **he comido**!)  ·  NEVER **habemos** (**hemos**!)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(bldWarn, 0, 20, 'NEVER **he hablo** → ALWAYS **he hablado** (-ado / -ido / irregular)!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FECDD3', boldFill: '#56D69B', font: FB });

  /* 3. Showpiece: Irregular Participles Vault REVV MAC PHDD ('vault') */
  const vltG = G(d.fg);
  E('rect', { x: -362, y: -244, width: 724, height: 488, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES11.gold, 'stroke-width': 4 }, vltG);
  T(vltG, 0, -200, 'IRREGULAR PARTICIPLES VAULT — REVV MAC PHDD', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const vItems = [
    ['R · romper', 'roto', '#FB7185'],
    ['E · escribir', 'escrito', '#38BDF8'],
    ['V · ver', 'visto', '#A78BFA'],
    ['V · volver', 'vuelto', '#F5B731'],
    ['M · morir', 'muerto', '#FB7185'],
    ['A · abrir', 'abierto', '#38BDF8'],
    ['C · cubrir', 'cubierto', '#56D69B'],
    ['C · descubrir', 'descubierto', '#56D69B'],
    ['P · poner', 'puesto', '#F5B731'],
    ['H · hacer', 'hecho', '#FFE45C'],
    ['D · decir', 'dicho', '#FFE45C'],
    ['D · devolver', 'devuelto', '#A78BFA'],
  ].map(([inf, pp, col], i) => {
    const colIdx = i % 3, rowIdx = Math.floor(i / 3);
    const tile = G(vltG); tr(tile, -224 + colIdx * 224, -124 + rowIdx * 82);
    E('rect', { x: -102, y: -32, width: 204, height: 66, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, tile);
    T(tile, 0, -6, inf, { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    T(tile, 0, 21, pp, { size: 20, weight: 800, anchor: 'middle', fill: col });
    return tile;
  });

  T(vltG, 0, 206, '+ resolver → **resuelto**  ·  Always invariable **-o** after **haber**!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  /* 4. Unbreakable Glue Rule ('glue') */
  const glueG = G(d.fg);
  const glueCmp = es11Compare(glueG,
    { title: 'SPLIT AUXILIARY (WRONG!)', col: ES11.bad, body: '**He no visto** esa película.\n**He me levantado** temprano.\n**Hemos ya cenado.**\nNEVER wedge words inside!' },
    { title: 'UNBREAKABLE GLUE (RIGHT!)', col: ES11.good, body: '**No lo he visto** nunca.\n**Me he levantado** temprano.\n**Ya hemos cenado** / **Hemos cenado ya**.\nPronouns & **no** go BEFORE **haber**!' },
    { w: 720 });
  tr(glueCmp, 0, -90);
  const regNote = es11Card(glueG,
    '**MADRID vs LATIN AMERICA:** Today (**hoy**) is unfinished in Spain (**hoy he desayunado**), while Latin America uses Preterite (**hoy desayuné**) — both accepted!',
    { w: 720, size: 19, tab: 'REAL-WORLD SPANISH', tabCol: '#0F766E', stroke: ES11.teal, boldFill: '#FFE45C' });
  tr(regNote, 0, 174);

  /* 5. Worked Perfect & Pluperfect Card ('worked') */
  const workCard = es11Card(d.fg,
    '**WORKED PERFECT & PLUPERFECT EXAMPLES**\n**1.** Cuando el profesor **entró**, yo **ya había escrito** el ensayo.\n   (Past before the past → Pluperfect **había escrito**; **ya** stays outside!)\n**2.** Este trimestre **hemos hecho** un proyecto ecológico.\n   (Present **haber** **hemos** + irregular **hecho**!)\n**3.** Grade-9 Q7 flash: Fue inolvidable porque **nunca había visitado** Madrid antes.',
    { w: 720, size: 21, tab: 'WORKED EXAMPLES', tabCol: '#B91C1C', stroke: ES11.accent, boldFill: '#FFE45C' });

  d.shot(0, { conf: 'acento', cast: { acento: { x: 255, y: 450, s: 1.02, mood: 'happy' } } })
    .shot(at('builder') - 0.05, { set: 'stage', cast: { tiempo: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('vault') - 0.05, { set: 'stage', cast: { idiom: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('glue') - 0.05, { conf: 'acento', cast: { acento: { x: 255, y: 450, s: 1.02, mood: 'annoyed' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { vega: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(discCard, at('discovery') + 0.06, end('discovery') + 0.2, 780, 375);
  d.pop(bldG, at('builder') + 0.06, end('builder') + 0.2, 775, 385);
  d.pop(vltG, at('vault') + 0.06, end('vault') + 0.2, 775, 385);
  d.pop(glueG, at('glue') + 0.06, end('glue') + 0.2, 780, 380);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    const pulse = S.reduce ? 1 : 1 + 0.08 * Math.sin(t * 5);
    tr(weldG, 0, -16, pulse);
    op(bldWarn, P(t, mid('builder', 0.50), 0.25, pop));
    vItems.forEach((tile, i) => op(tile, P(t, mid('vault', 0.05 + i * 0.055), 0.2, pop)));
  };
});
