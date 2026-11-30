import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  {
    id: "education-and-employment-p3",
    title: "Written Paper 3 — School Life, Rules & Post-16 (Edexcel 4SP1 Paper 2 & 3)",
    questions: [
      {
        id: "education-and-employment-p3-q01",
        kind: "written",
        difficulty: "warmup",
        marks: 3,
        guideRef: "school-life-and-facilities",
        question:
          "Translation into Spanish (Paper 2 accuracy practice): Translate these three short sentences into accurate Spanish, avoiding every C-A-L-A false friend:\n1. I attend a demanding mixed secondary school.\n2. Every afternoon I revise in the library to pass my exams.\n3. Physics is the hardest subject in my school.",
        modelAnswer:
          "1. Asisto a un instituto mixto muy exigente. 2. Todas las tardes repaso en la biblioteca para aprobar mis exámenes. 3. La física es la asignatura más difícil de mi instituto.",
        markScheme: [
          {
            point: "Uses asistir a ('to attend' with mandatory a) + secondary school noun",
            keywords: [
              "asisto a",
              "instituto",
              "colegio mixto",
            ],
          },
          {
            point: "Translates library accurately (biblioteca, not librería) + aprobar + exámenes",
            keywords: [
              "biblioteca",
              "aprobar",
              "examenes",
            ],
          },
          {
            point: "Forms the relative superlative with de (never en): la asignatura más difícil de mi instituto",
            keywords: [
              "mas dificil de",
              "mas dura de",
              "de mi instituto",
              "del instituto",
              "de mi colegio",
            ],
          },
        ],
        hints: [
          "Check C-A-L-A: *asistir a* (mandatory *a*!), *la biblioteca* (not *la librería*), and *aprobar* (not *pasar*).",
          "After a Spanish superlative ('the hardest subject in…'), translate 'in' with **de**, never *en*.",
        ],
        commonError:
          "Dropping *a* after *asisto*, writing *la librería* instead of *la biblioteca*, using *pasar* instead of *aprobar*, or putting *en* after a superlative.",
      },
      {
        id: "education-and-employment-p3-q02",
        kind: "written",
        difficulty: "warmup",
        marks: 3,
        guideRef: "school-life-and-facilities",
        question:
          "Subject Comparisons & Aptitude (Spanish Short Response): Write 3–4 sentences in Spanish comparing your school subjects. You MUST include:\n1. One comparison of inequality (*más / menos … que* or irregular *mejor / peor que*).\n2. One comparison of equality (*tan … como*).\n3. One aptitude phrase (*se me da(n) bien / mejor / fatal*) with accurate singular or plural agreement.",
        modelAnswer:
          "En mi opinión, la química es más exigente que la geografía, pero los idiomas son tan útiles como las matemáticas para el futuro. Aunque se me dan muy bien las ciencias porque me encantan los experimentos, se me da fatal el dibujo. En general, se me da mejor la historia que la informática.",
        markScheme: [
          {
            point: "Uses an accurate comparison of inequality with que (más/menos… que or mejor/peor que)",
            keywords: [
              "mas exigente que",
              "mas dificil que",
              "mas facil que",
              "mas util que",
              "mas practica que",
              "menos interesante que",
              "mejor que",
              "peor que",
              "mejores que",
              "peores que",
            ],
          },
          {
            point: "Uses an accurate comparison of equality (tan + adjective + como)",
            keywords: [
              "tan util como",
              "tan utiles como",
              "tan interesante como",
              "tan importante como",
              "tan dificil como",
              "tan facil como",
              "tan practica como",
              "tan fascinante como",
            ],
          },
          {
            point: "Uses se me da / se me dan with matching singular/plural subject",
            keywords: [
              "se me dan",
              "se me da",
            ],
          },
        ],
        hints: [
          "Keep *que* for inequalities (*más exigente que…*) and *tan + adj + como* for equalities (*tan útil como…*).",
          "Remember: singular noun or infinitive takes *se me da*, while plural subjects (*las ciencias, las matemáticas*) take *se me dan*!",
        ],
        commonError:
          "Writing *tan … que* instead of *tan … como*, or using singular *se me da* before plural subjects like *las matemáticas*.",
      },
      {
        id: "education-and-employment-p3-q03",
        kind: "written",
        difficulty: "core",
        marks: 4,
        guideRef: "school-life-and-facilities",
        question:
          "Error-Spotting & Correction (Spanish): The short student draft below contains **six** classic Edexcel IGCSE mistakes (preposition, noun/adjective gender, two false friends, plural agreement and a missing accent). Rewrite the entire paragraph in 100% accurate Spanish:\n*«Mi colegio cuenta en un aula moderno. Me gusta mucho las matemáticas y voy a la librería para repasar, aunque temo no pasar mis examenes.»*",
        modelAnswer:
          "Mi colegio cuenta con un aula moderna. Me gustan mucho las matemáticas y voy a la biblioteca para repasar, aunque temo no aprobar mis exámenes.",
        markScheme: [
          {
            point: "Fixes facility preposition (cuenta con) and feminine adjective agreement for el/un aula (moderna)",
            keywords: [
              "cuenta con",
              "aula moderna",
            ],
          },
          {
            point: "Replaces the false friend librería ('bookshop') with biblioteca ('library')",
            keywords: [
              "biblioteca",
            ],
          },
          {
            point: "Fixes plural verb agreement with las matemáticas (me gustan)",
            keywords: [
              "me gustan",
              "gustan",
            ],
          },
          {
            point: "Replaces pasar with aprobar and restores the mandatory plural accent on exámenes",
            keywords: [
              "aprobar",
            ],
          },
        ],
        hints: [
          "Check every preposition and gender in clause 1: *contar ___*, and remember *aula* is a **feminine** noun taking *un* before stressed *a-*!",
          "Spot the two C-A-L-A false friends (*librería* vs *biblioteca*; *pasar* vs *aprobar*) plus plural *me gustan* and the accent on *exámenes*.",
        ],
        commonError:
          "Making the adjective masculine (*un aula moderno*) because of the article *un*, or forgetting the acute accent on plural *exámenes*.",
      },
      {
        id: "education-and-employment-p3-q04",
        kind: "written",
        difficulty: "core",
        marks: 4,
        guideRef: "school-rules-and-pressure",
        question:
          "Grammar Transformation — Infinitive Rules to WEIRDO Subjunctive (Spanish): Rewrite each of these four general impersonal rules as a specific obligation or complaint using **que + present subjunctive** for the subject given in brackets:\n1. *Hay que llevar corbata.* (subject: *nosotros*)\n2. *No se permite usar el móvil.* (subject: *nosotros*)\n3. *Se debe llegar puntual a clase.* (subject: *los alumnos*)\n4. *Está prohibido comer chicle.* (subject: *nosotros*)",
        modelAnswer:
          "1. Es obligatorio que nosotros llevemos corbata. 2. Es injusto que los profesores no permitan que usemos el móvil. 3. El director exige que los alumnos lleguen puntuales a clase. 4. En mi instituto no permiten que comamos chicle en el aula.",
        markScheme: [
          {
            point: "Transforms llevar into nosotros present subjunctive (llevemos) after a que trigger",
            keywords: [
              "llevemos",
            ],
          },
          {
            point: "Transforms usar into nosotros present subjunctive (usemos) after a que trigger",
            keywords: [
              "usemos",
            ],
          },
          {
            point: "Transforms llegar into ellos present subjunctive with g → gu spelling shift (lleguen)",
            keywords: [
              "lleguen",
            ],
          },
          {
            point: "Transforms comer into nosotros present subjunctive (comamos) after a que trigger",
            keywords: [
              "comamos",
            ],
          },
        ],
        hints: [
          "Open each sentence with a WEIRDO trigger + *que*: *Es obligatorio que…*, *Es injusto que…*, *El director exige que…*, *No permiten que…*.",
          "Swap *-ar* endings to *-emos / -en*, *-er* endings to *-amos*, and remember *-gar* verbs change **g → gu** before *-e* (*lleguen*)!",
        ],
        commonError:
          "Leaving the verb in the indicative (*llevamos, comemos*) or forgetting the *u* in *-gar* subjunctive *lleguen* (writing *llegen*).",
      },
      {
        id: "education-and-employment-p3-q05",
        kind: "written",
        difficulty: "core",
        marks: 4,
        guideRef: "school-rules-and-pressure",
        question:
          "Edexcel Paper 1/2 Reading Analysis (Answer in English): Read this extract from a Spanish school magazine and answer all four questions in English:\n*«En mi colegio concertado de Sevilla el reglamento es muy estricto: está prohibido llevar maquillaje o joyas, y si alguien hace novillos recibe un castigo inmediato. Aunque el uniforme evita las burlas por la ropa de marca, en mayo hace demasiado calor para llevar chaqueta y corbata. Además, muchos compañeros están agobiados por la EBAU y temen decepcionar a sus familias.»*\n1. Name **two** items banned by the school rulebook.\n2. What happens if a pupil skips lessons?\n3. What contrast does the writer give regarding school uniform?\n4. Why are many classmates feeling overwhelmed?",
        modelAnswer:
          "1. Wearing make-up and jewellery are banned. 2. Anyone who plays truant receives an immediate punishment or detention. 3. On one hand the uniform prevents teasing over designer clothes, but on the other hand in May it is far too hot to wear a blazer and tie. 4. They feel overwhelmed by the EBAU university entrance exams and are afraid of disappointing their families.",
        markScheme: [
          {
            point: "Identifies make-up (maquillaje) and jewellery (joyas) as banned items",
            keywords: [
              "make-up",
              "makeup",
              "jewellery",
              "jewelry",
            ],
          },
          {
            point: "Explains that truancy (hacer novillos) results in immediate punishment / detention",
            keywords: [
              "punishment",
              "detention",
              "punished",
            ],
          },
          {
            point: "Gives the uniform contrast: prevents teasing/bullying over branded clothes vs too hot in May for blazer and tie",
            keywords: [
              "hot",
              "blazer",
              "tie",
              "designer",
              "branded",
            ],
          },
          {
            point: "Explains classmates feel overwhelmed by EBAU exams and fear disappointing their families",
            keywords: [
              "disappoint",
              "disappointing",
              "ebau",
              "entrance exam",
              "families",
            ],
          },
        ],
        hints: [
          "Look closely at key Area B vocabulary: *maquillaje*, *joyas*, *hacer novillos*, *castigo*, and *chaqueta y corbata*.",
          "Remember *decepcionar* is a false friend meaning 'to disappoint' (not 'to deceive'), and *la EBAU* is Spain's university entrance exam.",
        ],
        commonError:
          "Mistranslating *decepcionar* as 'deceive', or only giving one side of the uniform contrast in Question 3.",
      },
      {
        id: "education-and-employment-p3-q06",
        kind: "written",
        difficulty: "core",
        marks: 4,
        guideRef: "school-rules-and-pressure",
        question:
          "Edexcel Paper 3 Conversation Practice — Academic Pressure & Wellbeing (Spanish): Prepare a developed response in Spanish addressing student wellbeing at school. You MUST cover:\n1. Why teenagers feel overwhelmed (*agobiados*) during exam periods.\n2. How schools should tackle school bullying (*el acoso escolar*).\n3. One school rule you think is fair (*justa*) and why.\n4. What psychological or academic support you would introduce if you were the headteacher (*Si fuera…*).",
        modelAnswer:
          "Hoy en día muchos estudiantes se sienten muy agobiados durante los exámenes porque hay demasiada presión académica y temen decepcionar a sus padres. Para combatir el acoso escolar, es imprescindible que los profesores escuchen a las víctimas y actúen enseguida. En cuanto al reglamento, creo que es justo que haya que respetar a todos los compañeros para crear un ambiente seguro. Si yo fuera la directora de mi instituto, daría más apoyo psicológico gratuito y reduciría el número de pruebas semanales.",
        markScheme: [
          {
            point: "Explains exam stress / feeling overwhelmed using accurate Spanish wellbeing vocabulary",
            keywords: [
              "agobiados",
              "agobiado",
              "agobiada",
              "presion academica",
              "estres",
              "decepcionar",
            ],
          },
          {
            point: "Addresses tackling school bullying (el acoso escolar) with a concrete measure",
            keywords: [
              "acoso escolar",
              "acoso",
              "victimas",
              "respetar",
            ],
          },
          {
            point: "Identifies one fair school rule with justification",
            keywords: [
              "justo",
              "justa",
              "ambiente",
              "reglamento",
              "norma",
              "seguro",
            ],
          },
          {
            point: "Uses Grade-9 hypothetical Si fuera + conditional to propose wellbeing or study support",
            keywords: [
              "fuera",
              "fuese",
              "daria",
              "reduciria",
              "ofreceria",
              "apoyo psicologico",
            ],
          },
        ],
        hints: [
          "Include high-band wellbeing terms from the guide: *agobiados*, *presión académica*, *el acoso escolar*, and *apoyo psicológico*.",
          "Finish with *Si fuera el director / la directora, daría… y reduciría…* (never *Si sería*!).",
        ],
        commonError:
          "Writing *Si sería el director* instead of imperfect subjunctive *Si fuera*, or giving a short unexpanded answer without reasons.",
      },
      {
        id: "education-and-employment-p3-q07",
        kind: "written",
        difficulty: "core",
        marks: 4,
        guideRef: "post-16-and-university",
        question:
          "Translation into Spanish — Future Pathways (Paper 2 accuracy practice): Translate this paragraph into accurate Spanish:\n*When I pass my exams next summer, I will do the International Baccalaureate. I intend to carry on studying foreign languages. My parents hope that I study law, and I hope to win a scholarship to go to university.*",
        modelAnswer:
          "Cuando apruebe mis exámenes el verano que viene, haré el Bachillerato Internacional. Tengo la intención de seguir estudiando idiomas extranjeros. Mis padres esperan que yo estudie derecho, y espero conseguir una beca para ir a la universidad.",
        markScheme: [
          {
            point: "Uses future cuando + present subjunctive (apruebe) + irregular simple future (haré)",
            keywords: [
              "cuando apruebe",
              "hare",
            ],
          },
          {
            point: "Uses intention frame (tengo la intención de / pienso) + seguir + gerund (estudiando)",
            keywords: [
              "seguir estudiando",
              "continuar estudiando",
            ],
          },
          {
            point: "Applies change-of-subject subjunctive: mis padres esperan que estudie derecho",
            keywords: [
              "esperan que",
              "estudie derecho",
            ],
          },
          {
            point: "Applies same-subject infinitive (espero conseguir/ganar una beca) + la universidad (never colegio)",
            keywords: [
              "espero conseguir",
              "espero ganar",
              "espero obtener",
              "beca",
              "universidad",
            ],
          },
        ],
        hints: [
          "Check FOUR high-tariff traps: (1) *cuando + present subjunctive* (*apruebe*, never *aprobaré*); (2) *seguir + gerund* (*estudiando*, never *estudiar*!).",
          "(3) Different subject (*mis padres esperan que yo estudie*) takes subjunctive, whereas same subject (*espero conseguir una beca*) takes the bare infinitive!",
        ],
        commonError:
          "Writing *cuando aprobaré*, *seguir estudiar*, *espero que consiga* (same subject!), or translating 'university' as *el colegio*.",
      },
      {
        id: "education-and-employment-p3-q08",
        kind: "written",
        difficulty: "challenge",
        marks: 5,
        guideRef: "post-16-and-university",
        question:
          "Edexcel Paper 2 Q7 Essay — Academic Route vs Vocational Training (Spanish, 100–130 words): Write a balanced article for a student website comparing Sixth Form / university (*el bachillerato / la universidad*) with vocational training (*la formación profesional / un aprendizaje*). You MUST include:\n1. One advantage of taking *el bachillerato* and university.\n2. One advantage of *la formación profesional* or an apprenticeship.\n3. One drawback of either route.\n4. What a friend or family member chose in the past (Preterite / Imperfect).\n5. Your own future decision using *cuando / en cuanto + present subjunctive + simple future*.",
        modelAnswer:
          "Al terminar la educación secundaria, los jóvenes deben decidir su futuro con cuidado. Por un lado, cursar el bachillerato e ir a la universidad abre las puertas a carreras como la medicina o el derecho y permite obtener un título reconocido internacionalmente. Por otro lado, la formación profesional y el aprendizaje son ideales para aprender un oficio práctico y entrar antes en el mundo laboral. Sin embargo, los estudios universitarios suelen ser muy caros y generan mucha presión académica. El año pasado mi primo eligió la formación profesional porque quería ser electricista y ahora le encanta su trabajo. En mi caso, en cuanto termine mis exámenes IGCSE, haré el bachillerato y solicitaré una plaza en la facultad de ciencias.",
        markScheme: [
          {
            point: "States a clear advantage of el bachillerato / university education",
            keywords: [
              "bachillerato",
              "universidad",
              "titulo",
              "carrera",
              "facultad",
            ],
          },
          {
            point: "States a clear advantage of vocational training (formación profesional) or apprenticeships",
            keywords: [
              "formacion profesional",
              "aprendizaje",
              "oficio",
              "practico",
              "practica",
            ],
          },
          {
            point: "Evaluates a clear drawback (cost, academic stress, or competition for places)",
            keywords: [
              "caros",
              "caro",
              "cara",
              "presion",
              "estres",
              "dificil",
              "sueldo",
              "deuda",
            ],
          },
          {
            point: "Narrates a friend or relative's past choice using past tenses (Preterite / Imperfect)",
            keywords: [
              "eligio",
              "hizo",
              "estudio",
              "fue",
              "queria",
              "era",
              "decidio",
            ],
          },
          {
            point: "Expresses personal future pathway with future cuando/en cuanto + present subjunctive + simple future",
            keywords: [
              "en cuanto termine",
              "cuando termine",
              "cuando apruebe",
              "cuando acabe",
              "hare",
              "estudiare",
              "solicitare",
            ],
          },
        ],
        hints: [
          "Structure cleanly with *Por un lado… Por otro lado… Sin embargo…* so the examiner sees balanced evaluation immediately.",
          "Include all three time frames: present comparison, a relative's past choice (*eligió / hizo… quería*), and your own future plan (*En cuanto termine…, haré / solicitaré…*).",
          "Remember *solicitar una plaza* takes NO preposition and *el colegio* never means university!",
        ],
        commonError:
          "Missing the past time frame completely (capping Paper 2 Q7 grammar marks), or writing *cuando terminaré* instead of *cuando termine*.",
      },
      {
        id: "education-and-employment-p3-q09",
        kind: "written",
        difficulty: "challenge",
        marks: 4,
        guideRef: "school-life-and-facilities",
        question:
          "Cultural Email — Comparing Your School with Spanish Secondary Schools (Spanish, 80–100 words): Write an email to your Spanish exchange partner in Madrid comparing school life in your country and in Spain. Include:\n1. One reference to Spain's system (*la ESO*, *el Bachillerato*, or 0–10 grading such as *sobresaliente*).\n2. A comparison of how students address teachers (*tutear* vs formal titles) with your opinion.\n3. One facility comparison using *cuenta con / dispone de* AND a superlative with **de**.\n4. Something memorable you did at school recently (Preterite).",
        modelAnswer:
          "¡Hola, Lucía! Me fascinó leer sobre tu instituto en Madrid. Aquí no tenemos la ESO ni notas sobre diez como el sobresaliente, pero también tenemos exámenes muy exigentes a los dieciséis años. Me sorprende muchísimo que en España los alumnos tuteen a los profesores por su nombre; en mi colegio siempre usamos un trato más formal, aunque creo que tutear crea un ambiente más cercano. Nuestro centro dispone de laboratorios excelentes y tenemos la biblioteca más moderna de la ciudad. La semana pasada participé en un debate en el salón de actos y aprendí muchísimo.",
        markScheme: [
          {
            point: "References Spain's school stages (la ESO / Bachillerato) or 0–10 grading scale (sobresaliente / aprobado / notable)",
            keywords: [
              "eso",
              "sobresaliente",
              "notable",
              "matricula de honor",
              "ebau",
              "notas sobre diez",
            ],
          },
          {
            point: "Compares informal tutear vs formal teacher address with a clear personal opinion",
            keywords: [
              "tuteen",
              "tutear",
              "tutean",
              "usted",
              "formal",
              "nombre",
            ],
          },
          {
            point: "Uses cuenta con or dispone de AND a superlative with de/del",
            keywords: [
              "dispone de",
              "cuenta con",
              "mas moderna de",
              "mas moderno de",
              "mas grande de",
              "mejor de",
              "del instituto",
            ],
          },
          {
            point: "Narrates a recent memorable school event in the Preterite",
            keywords: [
              "participe",
              "aprendi",
              "hice",
              "ganamos",
              "fui",
              "asisti",
              "escribi",
            ],
          },
        ],
        hints: [
          "Draw directly on the cultural facts in the guide: *la ESO* (ages 12–16), *sobresaliente* (9–10/10), and *tutear a los profesores* in Spain.",
          "Include *cuenta con* or *dispone de* alongside a superlative ending in **de** (*la biblioteca más moderna de la ciudad*), plus a past-tense verb for recent school life.",
        ],
        commonError:
          "Writing *dispone con* or *cuenta de* (mixing up the two facility prepositions), or using *en* instead of *de* after the superlative.",
      },
      {
        id: "education-and-employment-p3-q10",
        kind: "written",
        difficulty: "challenge",
        marks: 5,
        guideRef: "post-16-and-university",
        question:
          "Edexcel Paper 2 Q7 Extended Essay — The Gap Year Debate (Spanish, 110–140 words): Write a blog post debating whether students should take a gap year (*un año sabático*) before university. You MUST cover:\n1. Two valuable activities students can do during a gap year.\n2. One argument against taking a gap year.\n3. What someone you know did during a gap year or summer break in the past (Preterite + Imperfect).\n4. Your personal intention using *tener la intención de* or *me encantaría* + reflexive verb (*tomarme / independizarme*).\n5. A Grade-9 subjunctive clause (*para que + subjunctive* or *cuando / en cuanto + present subjunctive*).",
        modelAnswer:
          "Cada vez más jóvenes deciden tomarse un año sabático antes de empezar una carrera universitaria. Por un lado, es una oportunidad magnífica para viajar por Sudamérica, hacer voluntariado y adquirir experiencia laboral muy valiosa. Por otro lado, algunos padres temen que sus hijos pierdan el hábito de estudiar o que el viaje resulte demasiado caro. Hace dos años mi hermana mayor pasó seis meses en Perú donde ayudó a niños en un colegio local; al principio tenía miedo, pero volvió mucho más madura. En mi caso, tengo la intención de tomarme un año sabático y trabajar de camarera para ahorrar dinero. Mis padres me apoyan para que yo pueda independizarme y ampliar mis horizontes antes de licenciarme en historia.",
        markScheme: [
          {
            point: "Gives two worthwhile gap-year activities (travelling, volunteering, or gaining work experience)",
            keywords: [
              "voluntariado",
              "viajar",
              "experiencia laboral",
              "trabajar",
              "idiomas",
            ],
          },
          {
            point: "Presents a clear counter-argument against taking a gap year",
            keywords: [
              "habito",
              "caro",
              "costoso",
              "dinero",
              "dificil volver",
              "perder tiempo",
              "pierdan",
            ],
          },
          {
            point: "Narrates a past break/gap-year experience blending Preterite and Imperfect",
            keywords: [
              "paso",
              "ayudo",
              "volvio",
              "hizo",
              "viajo",
              "tenia",
              "era",
              "estaba",
            ],
          },
          {
            point: "Expresses personal decision with tener la intención de / me encantaría + reflexive infinitive (tomarme / independizarme)",
            keywords: [
              "tengo la intencion de",
              "me encantaria",
              "tomarme",
              "independizarme",
            ],
          },
          {
            point: "Includes an accurate Grade-9 subjunctive trigger (para que + subjunctive or future cuando/en cuanto + subjunctive)",
            keywords: [
              "para que",
              "pueda",
              "cuando termine",
              "en cuanto termine",
              "cuando apruebe",
            ],
          },
        ],
        hints: [
          "Recall the guide's exact gap-year verbs: *tomarse un año sabático*, *hacer voluntariado*, *adquirir experiencia laboral*, and *independizarme*.",
          "Include BOTH past tenses in your anecdote (*pasó / ayudó* + *tenía / era*) so you demonstrate full aspect control.",
          "Boost your grammar band with *para que yo pueda…* or *en cuanto termine mis exámenes…*.",
        ],
        commonError:
          "Forgetting to match the reflexive pronoun (*tomarse* vs *tomarme*), or putting indicative *puedo* after *para que*.",
      },
    ],
  },
  {
    id: "education-and-employment-p4",
    title: "Written Paper 4 — Part-Time Jobs, Work Experience & Careers (Edexcel 4SP1 Paper 2 & 3)",
    questions: [
      {
        id: "education-and-employment-p4-q01",
        kind: "written",
        difficulty: "warmup",
        marks: 3,
        guideRef: "part-time-jobs-and-work-experience",
        question:
          "Translation into Spanish — Weekend Jobs & Money Verbs: Translate these three sentences into accurate Spanish:\n1. On Saturdays I work as a cashier in a bookshop.\n2. I do not want to spend all my salary on clothes; I prefer to save money.\n3. Last weekend I spent four hours delivering newspapers.",
        modelAnswer:
          "1. Los sábados trabajo de cajera en una librería. 2. No quiero gastar todo mi sueldo en ropa; prefiero ahorrar dinero. 3. El fin de semana pasado pasé cuatro horas repartiendo periódicos.",
        markScheme: [
          {
            point: "Uses trabajar de + bare job noun (cajero/cajera, no article) + librería ('bookshop')",
            keywords: [
              "trabajo de cajera",
              "trabajo de cajero",
              "libreria",
            ],
          },
          {
            point: "Distinguishes gastar ('spend money') + sueldo/salario + ahorrar ('save')",
            keywords: [
              "gastar",
              "sueldo",
              "salario",
              "ahorrar",
            ],
          },
          {
            point: "Uses preterite pasé ('spent time', not gasté!) + repartiendo/repartir periódicos",
            keywords: [
              "pase",
              "repartiendo periodicos",
              "repartir periodicos",
            ],
          },
        ],
        hints: [
          "Remember bare *trabajo de cajero/a* (no *un/una*) and check which false friend actually means 'bookshop' (*librería*)!",
          "Separate *gastar dinero* ('spend money') from *pasar tiempo* ('spend time': preterite *pasé*).",
        ],
        commonError:
          "Writing *trabajo como una cajera*, confusing *biblioteca* with *librería*, or writing *gasté cuatro horas* instead of *pasé cuatro horas*.",
      },
      {
        id: "education-and-employment-p4-q02",
        kind: "written",
        difficulty: "warmup",
        marks: 3,
        guideRef: "careers-and-interviews",
        question:
          "Profession Article Rule & Gender Precision (Spanish): Translate these three sentences accurately, applying the unmodified vs modified profession rule and exact gender endings:\n1. My older brother wants to be a lifeguard, and he is a reliable lifeguard.\n2. My aunt is a lawyer, and she is an excellent lawyer.\n3. My cousin (female) is a translator, and she is a very hard-working translator.",
        modelAnswer:
          "1. Mi hermano mayor quiere ser socorrista, y es un socorrista fiable. 2. Mi tía es abogada, y es una abogada excelente. 3. Mi prima es traductora, y es una traductora muy trabajadora.",
        markScheme: [
          {
            point: "Omits un before unmodified socorrista (keeping -ista for masculine!) and restores un with fiable",
            keywords: [
              "ser socorrista",
              "un socorrista fiable",
            ],
          },
          {
            point: "Omits una before unmodified abogada and restores una before modified abogada excelente",
            keywords: [
              "es abogada",
              "una abogada excelente",
            ],
          },
          {
            point: "Uses feminine traductora without una, then restores una + feminine trabajadora",
            keywords: [
              "es traductora",
              "una traductora muy trabajadora",
              "una traductora trabajadora",
            ],
          },
        ],
        hints: [
          "Every sentence contrasts an **unmodified** profession (NO *un/una*) against a **modified** profession (KEEP *un/una*!).",
          "Watch out for invariable **-ista** (*socorrista*, never *socorristo*) and feminine **-ora** (*traductora, trabajadora*).",
        ],
        commonError:
          "Writing *quiere ser un socorrista* / *un socorristo*, or forgetting the feminine *-a* in *traductora* and *trabajadora*.",
      },
      {
        id: "education-and-employment-p4-q03",
        kind: "written",
        difficulty: "core",
        marks: 4,
        guideRef: "part-time-jobs-and-work-experience",
        question:
          "Preterite vs Imperfect Narrative Builder (Spanish): Use these diary notes to write a coherent 4–5 sentence paragraph in Spanish about a work-experience week, blending **Imperfect** descriptions with **Preterite** completed actions:\n- Workplace & colleagues: office in the city centre; welcoming colleagues.\n- Daily routine & initial feeling: started at 9:00 every day; felt nervous / afraid of making mistakes at first.\n- Completed duties: met the manager; served customers and filed documents.\n- Overall verdict: learnt a great deal and it was very useful.",
        modelAnswer:
          "El mes pasado hice mis prácticas en una oficina que estaba en el centro, donde mis compañeros eran muy acogedores. Todos los días empezaba a las nueve y al principio tenía miedo de equivocarme. Sin embargo, el primer día conocí al gerente, atendí a los clientes y archivé documentos importantes. En resumen, aprendí muchísimo y la semana fue muy útil para mi futuro.",
        markScheme: [
          {
            point: "Sets the workplace scene with Imperfect estaba (location) and eran (colleagues' trait)",
            keywords: [
              "estaba",
              "eran",
            ],
          },
          {
            point: "Uses Imperfect for daily routine and initial feelings (empezaba / trabajaba / tenía miedo)",
            keywords: [
              "empezaba",
              "tenia miedo",
              "estaba nervioso",
              "estaba nerviosa",
              "trabajaba",
            ],
          },
          {
            point: "Narrates completed duties in the Preterite with accurate personal a before people",
            keywords: [
              "conoci al",
              "conoci a",
              "atendi a los clientes",
              "archive",
            ],
          },
          {
            point: "Closes with a Preterite summary verdict (aprendí / fue muy útil)",
            keywords: [
              "aprendi",
              "fue",
            ],
          },
        ],
        hints: [
          "Imperfect = wavy background (*estaba en el centro, eran acogedores, empezaba a las nueve, tenía miedo*).",
          "Preterite = completed events + verdict (*conocí al gerente, atendí a los clientes, archivé documentos, aprendí, fue útil*) — don't forget personal *a*!",
        ],
        commonError:
          "Using *era* instead of *estaba* for location, dropping the personal *a* in *atendí a los clientes*, or writing *era muy útil* instead of *fue muy útil* for the overall verdict.",
      },
      {
        id: "education-and-employment-p4-q04",
        kind: "written",
        difficulty: "core",
        marks: 4,
        guideRef: "part-time-jobs-and-work-experience",
        question:
          "Edexcel Paper 1/2 Reading Comprehension — Holiday Job Interview (Answer in English): Read this account from a Spanish teenager and answer all four questions in English:\n*«Durante las vacaciones de Semana Santa trabajé de dependienta a tiempo parcial en una librería del centro. Al principio tenía miedo de atender a los clientes extranjeros y estar de pie seis horas resultaba agotador. Sin embargo, el horario era flexible, mis compañeros eran acogedores y logré ahorrar suficiente dinero para viajar con mi instituto en julio.»*\n1. What part-time job did she do during the Easter holidays, and in what kind of shop?\n2. Give **two** difficulties she faced in this job.\n3. Mention **two** positive features of the workplace or colleagues.\n4. What did she manage to save enough money for?",
        modelAnswer:
          "1. She worked part-time as a shop assistant in a town-centre bookshop. 2. At first she was afraid of serving foreign customers, and standing up for six hours was exhausting. 3. The working hours were flexible and her colleagues were welcoming. 4. She managed to save enough money to travel with her school in July.",
        markScheme: [
          {
            point: "Identifies shop assistant (dependienta) in a bookshop (librería — NOT library!)",
            keywords: [
              "bookshop",
              "book shop",
              "bookstore",
              "shop assistant",
            ],
          },
          {
            point: "Names both difficulties: fear of serving foreign customers and tiring six-hour standing shifts",
            keywords: [
              "foreign",
              "customers",
              "exhausting",
              "tiring",
              "six hours",
            ],
          },
          {
            point: "Identifies flexible working hours and welcoming / friendly colleagues",
            keywords: [
              "flexible",
              "welcoming",
              "friendly",
              "colleagues",
            ],
          },
          {
            point: "States she saved money to travel with her secondary school in July",
            keywords: [
              "travel",
              "trip",
              "school",
              "july",
            ],
          },
        ],
        hints: [
          "Spot the Area B false friend in sentence 1: *una librería* is a **bookshop**, NOT a library!",
          "Look at *dependienta* ('shop assistant'), *agotador* ('exhausting'), *acogedores* ('welcoming'), and *logré ahorrar* ('I managed to save').",
        ],
        commonError:
          "Translating *librería* as 'library' instead of 'bookshop', or missing one of the two difficulties in Question 2.",
      },
      {
        id: "education-and-employment-p4-q05",
        kind: "written",
        difficulty: "core",
        marks: 4,
        guideRef: "careers-and-interviews",
        question:
          "Error-Spotting & Correction — Formal Job Email (Spanish): A candidate drafted this short formal message containing **four** classic IGCSE mistakes (register, verb choice, profession grammar, and subjunctive relative clause). Rewrite the message in 100% accurate formal Spanish:\n*«Estimada señora: Te escribo para aplicar para el puesto de recepcionisto en tu clínica. Además quiero ser un médico, y busco un empleo que es bien pagado.»*",
        modelAnswer:
          "Estimada señora: Le escribo para solicitar el puesto de recepcionista en su clínica. Además quiero ser médico, y busco un empleo que esté bien pagado.",
        markScheme: [
          {
            point: "Fixes formal usted pronouns and possessives throughout (Le escribo … su clínica)",
            keywords: [
              "le escribo",
              "su clinica",
            ],
          },
          {
            point: "Replaces Anglicism aplicar para with solicitar + zero preposition (solicitar el puesto)",
            keywords: [
              "solicitar el puesto",
              "solicitar",
            ],
          },
          {
            point: "Fixes invariable -ista ending (recepcionista) AND drops un before unmodified profession (ser médico/médica)",
            keywords: [
              "recepcionista",
              "ser medico",
              "ser medica",
            ],
          },
          {
            point: "Fixes the hypothetical dream-job clause to estar in the present subjunctive (que esté bien pagado)",
            keywords: [
              "que este bien pagado",
              "este bien pagado",
            ],
          },
        ],
        hints: [
          "Check register first: *Estimada señora* demands formal **usted** (*Le escribo*, *su clínica*), never *te* or *tu*!",
          "Fix the Anglicism *aplicar para* → **solicitar Ø**, keep *-ista* invariable (*recepcionista*), drop *un* after *ser*, and switch *que es bien pagado* to subjunctive *estar* (**que esté**)!",
        ],
        commonError:
          "Fixing *Le escribo* while leaving informal *tu clínica*, or correcting *es* to *sea* instead of subjunctive *esté* with *bien pagado*.",
      },
      {
        id: "education-and-employment-p4-q06",
        kind: "written",
        difficulty: "core",
        marks: 4,
        guideRef: "careers-and-interviews",
        question:
          "Edexcel Paper 3 Speaking — Formal Job Interview Pitch (Spanish): Imagine you are being interviewed in Spanish for a bilingual assistant role at an international firm (*la entrevista de trabajo*). Give a formal (*usted*) answer covering:\n1. Three personal qualities (*trabajador/a, puntual, organizado/a, fiable, ambicioso/a*) with accurate agreement.\n2. Your language skills using *bilingüe* or *dominar* + *lo cual es imprescindible*.\n3. One relevant past experience from school or part-time work (Preterite).\n4. Why you want to join an international company (*ampliar mis horizontes / ganarme la vida*).",
        modelAnswer:
          "Buenos días y muchas gracias por recibirme. Me considero una persona trabajadora, organizada, puntual y muy fiable. Además, soy bilingüe y domino el inglés y el español, lo cual es imprescindible en una empresa internacional como la suya. El verano pasado trabajé de recepcionista a tiempo parcial en un hotel donde atendí a clientes de muchos países. Quisiera trabajar con ustedes para ampliar mis horizontes y ganarme la vida usando idiomas extranjeros cada día.",
        markScheme: [
          {
            point: "Lists relevant personal qualities with accurate gender agreement (matching una persona = feminine!)",
            keywords: [
              "trabajadora",
              "trabajador",
              "organizada",
              "organizado",
              "puntual",
              "fiable",
              "ambiciosa",
              "ambicioso",
            ],
          },
          {
            point: "Highlights bilingual fluency using bilingüe / domino + lo cual es imprescindible",
            keywords: [
              "bilingue",
              "domino",
              "lo cual es imprescindible",
              "idiomas",
            ],
          },
          {
            point: "Provides one concrete past work or school experience in the Preterite",
            keywords: [
              "trabaje",
              "hice",
              "atendi",
              "ayude",
              "organice",
              "aprendi",
            ],
          },
          {
            point: "Explains international motivation using quisiera / me gustaría + ampliar mis horizontes or ganarme la vida",
            keywords: [
              "ampliar mis horizontes",
              "ganarme la vida",
              "quisiera",
              "me gustaria",
              "empresa internacional",
            ],
          },
        ],
        hints: [
          "Remember that if you say *una persona*, every variable adjective must be **feminine** (*trabajadora, organizada, ambiciosa*) regardless of your gender!",
          "Include *domino el inglés y el español, lo cual es imprescindible…*, one past-tense example (*trabajé / hice*), and *ampliar mis horizontes* or *ganarme la vida*.",
        ],
        commonError:
          "Writing *bilingue* without the dieresis (**ü**), or using masculine adjectives after feminine *una persona*.",
      },
      {
        id: "education-and-employment-p4-q07",
        kind: "written",
        difficulty: "core",
        marks: 4,
        guideRef: "careers-and-interviews",
        question:
          "Dream Career Paragraph — Subjunctive Relative Clauses (Spanish, 50–70 words): Write a short paragraph in Spanish describing your ideal future job. You MUST include:\n1. Your dream profession using *quisiera* or *me gustaría* (following the exact *un/una* article rule).\n2. One subjunctive relative clause describing the job itself (*Busco un puesto / empleo que sea / esté / ofrezca…*).\n3. A second subjunctive relative clause saying what it lets you do (*…y que me permita…* or *que me apasione*).\n4. One comment weighing salary (*el sueldo*) against job satisfaction, helping others, or travel.",
        modelAnswer:
          "En el futuro quisiera ser ingeniera ambiental porque me preocupa el planeta. Busco un puesto de trabajo que sea creativo, que esté bien pagado y que ofrezca formación continua. Sobre todo, quiero un empleo que me permita viajar por el extranjero y hacer algo que me apasione cada mañana. Aunque el sueldo es importante para vivir bien, para mí ayudar a los demás vale mucho más.",
        markScheme: [
          {
            point: "States career ambition with polite quisiera/me gustaría + ser + accurate article rule",
            keywords: [
              "quisiera ser",
              "me gustaria ser",
              "me encantaria ser",
            ],
          },
          {
            point: "Uses a present subjunctive relative clause for the hypothetical job (que sea / esté / ofrezca)",
            keywords: [
              "que sea",
              "que este",
              "que ofrezca",
              "que tenga",
            ],
          },
          {
            point: "Uses a second subjunctive relative clause for personal fulfilment (que me permita / que me apasione)",
            keywords: [
              "que me permita",
              "me permita",
              "que me apasione",
              "me apasione",
            ],
          },
          {
            point: "Balances el sueldo against helping others, travel, or job satisfaction",
            keywords: [
              "sueldo",
              "salario",
              "ayudar",
              "viajar",
              "feliz",
              "satisfaccion",
            ],
          },
        ],
        hints: [
          "Omit *un/una* after *ser* if unmodified (*quisiera ser médico*), or include *un/una* if you add an adjective (*una médica innovadora*).",
          "Because your dream job is hypothetical (*Busco un puesto que…*), flip every verb inside the relative clause to the **present subjunctive** (*sea, esté, ofrezca, permita, apasione*)!",
        ],
        commonError:
          "Reverting to the indicative (*que es creativo y me permite viajar*) after *Busco un puesto que…*, or inserting *un/una* before an unmodified profession.",
      },
      {
        id: "education-and-employment-p4-q08",
        kind: "written",
        difficulty: "challenge",
        marks: 5,
        guideRef: "part-time-jobs-and-work-experience",
        question:
          "Edexcel Paper 2 Q7 Evaluative Essay — Should Work Experience Be Compulsory? (Spanish, 110–140 words): Write an article for your school newsletter debating whether *las prácticas laborales* should be compulsory for all 16-year-olds. You MUST include:\n1. Two clear benefits of completing a work-experience placement.\n2. One limitation or criticism of work experience.\n3. A brief anecdote from your own or a friend's past placement blending **Imperfect** and **Preterite** (including personal *a* before people if relevant).\n4. A subjunctive recommendation (*Es imprescindible / necesario que los colegios ofrezcan…*).\n5. A balanced conclusion (*Por un lado… por otro lado… / En resumen…*).",
        modelAnswer:
          "Hoy en día se debate mucho si las prácticas laborales deberían ser obligatorias a los dieciséis años. Por un lado, permiten adquirir experiencia laboral real, ganar confianza y descubrir cómo funciona una empresa antes de elegir una carrera. Por otro lado, a veces la semana resulta demasiado corta y algunos alumnos solo archivan documentos repetitivos mientras pierden clases importantes. El trimestre pasado mi amigo hizo prácticas en una clínica veterinaria donde el equipo era muy paciente; todos los días limpiaba las salas, pero el jueves ayudó a los veterinarios durante una consulta inolvidable. Por eso, es imprescindible que los institutos ofrezcan plazas variadas y bien organizadas. En resumen, aunque tienen pequeños defectos, las prácticas laborales son una oportunidad utilísima para cualquier joven.",
        markScheme: [
          {
            point: "Explains two clear benefits of work experience (gaining experience, confidence, or insight into careers)",
            keywords: [
              "experiencia laboral",
              "confianza",
              "empresa",
              "mundo laboral",
              "carrera",
            ],
          },
          {
            point: "Includes one realistic limitation or criticism (short duration, repetitive filing, or missed classes)",
            keywords: [
              "corta",
              "archivan",
              "documentos",
              "repetitivos",
              "aburrido",
              "pierden clases",
              "mal pagado",
              "sin sueldo",
            ],
          },
          {
            point: "Provides a past placement anecdote blending Imperfect (era / limpiaba / estaba) and Preterite (hizo / ayudó / fue)",
            keywords: [
              "hizo",
              "hice",
              "ayudo",
              "ayude",
              "atendi",
              "era",
              "estaba",
              "limpiaba",
              "trabajaba",
            ],
          },
          {
            point: "Uses a WEIRDO recommendation trigger + present subjunctive (es imprescindible/necesario que… ofrezcan)",
            keywords: [
              "es imprescindible que",
              "es necesario que",
              "es importante que",
              "ofrezcan",
              "organicen",
              "tengan",
            ],
          },
          {
            point: "Concludes with a balanced connective and verdict (Por un lado… por otro lado / En resumen)",
            keywords: [
              "en resumen",
              "en conclusion",
              "en conjunto",
              "por un lado",
              "por otro lado",
            ],
          },
        ],
        hints: [
          "Use exact Area B vocabulary: *las prácticas laborales*, *adquirir experiencia laboral*, *archivar documentos*, and *el mundo laboral*.",
          "In your past anecdote, pair at least one Imperfect verb (*era / trabajaba / limpiaba*) with Preterite actions (*hizo / ayudó a los veterinarios*).",
          "Trigger the present subjunctive cleanly with *Es imprescindible que los institutos ofrezcan…* (*ofrecer → ofrezco → ofrezcan*!).",
        ],
        commonError:
          "Using only Preterite verbs in the anecdote without Imperfect scene-setting, or forgetting the *-zc-* stem in *ofrezcan*.",
      },
      {
        id: "education-and-employment-p4-q09",
        kind: "written",
        difficulty: "challenge",
        marks: 5,
        guideRef: "careers-and-interviews",
        question:
          "Edexcel Paper 2 Q7 Essay — Youth Unemployment & Foreign Languages (Spanish, 110–140 words): Write an article for a youth blog in Spain discussing youth unemployment (*el paro juvenil*) and the career value of learning languages. Cover:\n1. Why youth unemployment (*estar en paro / el desempleo*) worries young graduates.\n2. How being bilingual (*bilingüe / dominar idiomas*) strengthens a CV (*el currículum*).\n3. One past occasion when you or someone else used a foreign language in a school or work context (Preterite).\n4. What companies or governments should/would do (*Es necesario que las empresas…* or *Si yo fuera…*).\n5. Your own future ambition using *cuando + present subjunctive + simple future*.",
        modelAnswer:
          "Actualmente el paro juvenil es uno de los mayores problemas para los licenciados en España, ya que muchos jóvenes temen estar en paro después de años de esfuerzo en la universidad. Sin embargo, ser bilingüe y dominar idiomas extranjeros como el inglés o el español mejora enormemente cualquier currículum porque abre oportunidades en empresas internacionales. El verano pasado trabajé de camarera en un restaurante turístico donde atendí a clientes franceses y alemanes, lo cual me dio mucha seguridad. Si yo fuera presidente, reduciría los impuestos a las empresas que contraten a becarios jóvenes con un contrato justo. En mi futuro, cuando termine mi carrera universitaria, solicitaré un puesto en el extranjero para ganarme la vida viajando.",
        markScheme: [
          {
            point: "Discusses youth unemployment accurately using el paro / estar en paro / el desempleo",
            keywords: [
              "paro juvenil",
              "estar en paro",
              "desempleo",
              "paro",
            ],
          },
          {
            point: "Explains the CV advantage of languages (bilingüe / dominar idiomas / el currículum)",
            keywords: [
              "bilingue",
              "dominar",
              "domino",
              "curriculum",
              "empresa internacional",
              "empresas internacionales",
            ],
          },
          {
            point: "Gives a concrete past example of using languages (Preterite)",
            keywords: [
              "trabaje",
              "atendi",
              "hable",
              "ayude",
              "traduje",
              "use",
              "participe",
            ],
          },
          {
            point: "Includes a hypothetical Type-2 si clause or subjunctive policy recommendation",
            keywords: [
              "fuera",
              "fuese",
              "reduciria",
              "crearia",
              "ofreceria",
              "es necesario que",
              "contraten",
              "ofrezcan",
            ],
          },
          {
            point: "States personal future ambition using cuando + present subjunctive + simple future",
            keywords: [
              "cuando termine",
              "cuando acabe",
              "cuando me licencie",
              "solicitare",
              "buscare",
              "trabajare",
            ],
          },
        ],
        hints: [
          "Remember *estar en paro* uses **estar** (temporary state under PLACE!), and spell *bilingüe* (**ü**) and *currículum* (**í**) accurately.",
          "Include all three time frames: present issue (*el paro juvenil*), a past experience (*trabajé / atendí a clientes*), and future plans (*cuando termine…, solicitaré…*).",
          "Add a Grade-9 conditional reform (*Si yo fuera…, reduciría / crearía…*) or subjunctive trigger (*Es necesario que las empresas ofrezcan…*).",
        ],
        commonError:
          "Writing *ser en paro* instead of *estar en paro*, or placing simple future *terminaré* immediately after *cuando*.",
      },
      {
        id: "education-and-employment-p4-q10",
        kind: "written",
        difficulty: "challenge",
        marks: 6,
        guideRef: "careers-and-interviews",
        question:
          "Edexcel Paper 2 Q7 Grade-9 Capstone Essay — From School to Dream Career (Spanish, 130–150 words): Write a comprehensive three-time-frame essay tracing your journey from current IGCSE studies to your future career. You MUST hit all six Grade-9 pillars:\n1. **Present school life:** Your strongest subjects (*se me da(n) bien*) and a superlative with **de**.\n2. **Past achievement or work experience:** Blending **Preterite** and **Imperfect** cleanly.\n3. **Post-16 future time clause:** *Cuando / En cuanto + present subjunctive + simple future*.\n4. **University / vocational step:** Using *solicitar* (no preposition!) or *licenciarse / graduarse en*.\n5. **Dream career + subjunctive relative clause:** Accurate profession article rule + *que sea / esté / me permita*.\n6. **Hypothetical reflection:** Type-2 *Si + imperfect subjunctive + conditional*.",
        modelAnswer:
          "Actualmente asisto a un colegio exigente donde se me dan muy bien las ciencias y el español; para mí, la biología es la asignatura más fascinante de mi instituto. El año pasado hice mis prácticas laborales en una clínica moderna donde el ambiente era muy acogedor y todos los días ayudaba en recepción, pero el último día conocí a una médica brillante y supe que quería seguir ese camino. En cuanto termine mis exámenes IGCSE este verano, haré el Bachillerato Internacional. Más adelante solicitaré una plaza en la universidad para licenciarme en medicina y espero conseguir una beca. En el futuro quisiera ser médica y busco un empleo que esté bien pagado y que me permita ayudar a los demás. Si tuviera la oportunidad, trabajaría también unos años en Latinoamérica para ampliar mis horizontes.",
        markScheme: [
          {
            point: "Present school life: uses se me da(n) bien + a relative superlative with de/del",
            keywords: [
              "se me dan",
              "se me da",
              "mas fascinante de",
              "mas interesante de",
              "mas util de",
              "mas dificil de",
              "mejor de",
              "de mi instituto",
              "del colegio",
            ],
          },
          {
            point: "Past narrative blends Imperfect background (era/estaba/ayudaba) with Preterite events (hice/conocí/supe)",
            keywords: [
              "hice",
              "conoci",
              "supe",
              "aprendi",
              "fue",
              "era",
              "estaba",
              "ayudaba",
              "trabajaba",
            ],
          },
          {
            point: "Post-16 future time clause uses cuando/en cuanto + present subjunctive + simple future",
            keywords: [
              "en cuanto termine",
              "cuando termine",
              "cuando apruebe",
              "hare",
              "estudiare",
              "ire",
            ],
          },
          {
            point: "University/vocational step uses solicitar (zero preposition) or licenciarse/graduarse en",
            keywords: [
              "solicitare una plaza",
              "solicitar una plaza",
              "licenciarme en",
              "graduarme en",
              "formacion profesional",
            ],
          },
          {
            point: "Dream career applies profession article rule + subjunctive relative clause (que sea / esté / permita)",
            keywords: [
              "quisiera ser",
              "me gustaria ser",
              "que este bien pagado",
              "que sea",
              "que me permita",
            ],
          },
          {
            point: "Closes with a Type-2 hypothetical clause (Si + imperfect subjunctive + conditional)",
            keywords: [
              "si tuviera",
              "si pudiera",
              "si fuera",
              "trabajaria",
              "estudiaria",
              "viajaria",
              "viviria",
            ],
          },
        ],
        hints: [
          "Plan one crisp sentence per bullet point so your essay stays focused (130–150 words) and hits all 6 Grade-9 structures.",
          "Double-check the biggest mark-losers: *de* after superlatives, *en cuanto + subjunctive* (*termine*, not *terminaré*), *solicitar Ø una plaza*, and bare profession after *ser* (*quisiera ser médica* vs modified *una médica brillante*).",
          "Finish with *Si tuviera / Si pudiera / Si fuera… + conditional* (*trabajaría / viajaría*).",
        ],
        commonError:
          "Dropping one of the three time frames, putting conditional after *si*, or adding *un/una* before an unmodified dream profession.",
      },
    ],
  },
];
