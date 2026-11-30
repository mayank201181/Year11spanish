import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  {
    id: "subjunctive-grade9-m1",
    title: "MCQ Paper 1 — Present Subjunctive, DISHES & WEIRDO Foundations",
    questions: [
      {
        id: "subjunctive-grade9-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "forming-present-subjunctive",
        question:
          "Which verb form is the **present subjunctive** of **hablar** for *tú*?",
        options: ["hables", "hablas", "hablarás", "hablaste"],
        answerIndex: 0,
        hints: [
          "Take present *yo* (**hablo**), drop *-o*, and add the opposite *-e* ending for *tú*.",
        ],
        explanation:
          "**hables** swaps the *-ar* vowel *a* to *e* (*hablo → habl- + -es*). *hablas* is present indicative, *hablarás* is future, and *hablaste* is preterite.",
      },
      {
        id: "subjunctive-grade9-m1-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "forming-present-subjunctive",
        question:
          "Complete the sentence with the **present subjunctive** of **comer** (*nosotros*): *Es importante que _______ más verdura fresca.*",
        options: ["comemos", "comamos", "comeremos", "comíamos"],
        answerIndex: 1,
        hints: [
          "*-er* verbs switch to **-a** endings in the present subjunctive.",
        ],
        explanation:
          "**comamos** applies the opposite *-a* ending to *com-* (*como → comamos*). *comemos* is the present indicative.",
      },
      {
        id: "subjunctive-grade9-m1-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "forming-present-subjunctive",
        question:
          "Choose the correct **present subjunctive** of **tener** (*yo*): *Espero que no _______ problemas en la aduana.*",
        options: ["tengo", "tienes", "tenga", "tendré"],
        answerIndex: 2,
        hints: [
          "Never build from the infinitive *ten-* — start from present *yo* (**tengo**).",
          "Drop *-o* from *tengo* and add the *-er* opposite ending **-a**.",
        ],
        explanation:
          "**tenga** comes from *yo tengo* minus *-o* + *-a*. *tengo* is present indicative and *tendré* is simple future.",
      },
      {
        id: "subjunctive-grade9-m1-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "forming-present-subjunctive",
        question:
          "Which option gives the **present subjunctive** of **buscar** (*tú*) in *Recomiendo que _______ un trabajo a tiempo parcial*?",
        options: ["buscas", "busces", "buscaste", "busques"],
        answerIndex: 3,
        hints: [
          "*-car* verbs must keep the hard /k/ sound before the *-e* subjunctive ending.",
          "Change **c → qu** before *-es*.",
        ],
        explanation:
          "**busques** changes *c → qu* before *e* to preserve the hard /k/ sound (*busco → busques*). *busces* would change the pronunciation to /θ/ or /s/.",
      },
      {
        id: "subjunctive-grade9-m1-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "forming-present-subjunctive",
        question:
          "Complete with the **DISHES** present subjunctive of **ir** (*ellos*): *Dudo que mis primos _______ al festival este año.*",
        options: ["vayan", "van", "irán", "iban"],
        answerIndex: 0,
        hints: [
          "**ir** is one of the 6 DISHES irregulars because *yo voy* does not end in *-o*.",
          "The present subjunctive stem of *ir* is **vay-**.",
        ],
        explanation:
          "**vayan** is the 3rd-person plural present subjunctive of *ir* (*vaya, vayas, vaya, vayamos, vayáis, vayan*). *van* is indicative.",
      },
      {
        id: "subjunctive-grade9-m1-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "forming-present-subjunctive",
        question:
          "Look closely at accents! Which form correctly completes *Espero que mi profesor me _______ (dar) una buena nota*?",
        options: ["da", "dé", "de", "dio"],
        answerIndex: 1,
        hints: [
          "*Espero que* + new subject triggers the DISHES present subjunctive of **dar**.",
          "How does Spanish distinguish the subjunctive of *dar* from the preposition *de* ('of/from')?",
        ],
        explanation:
          "**dé** carries a mandatory diacritical accent in *yo* and *él/ella* present subjunctive so it is never confused with the preposition *de*.",
      },
      {
        id: "subjunctive-grade9-m1-q07",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "weirdo-and-impersonal",
        question:
          "Choose the accurate verb for *Creo que el transporte público en mi ciudad _______ muy eficiente.*",
        options: ["sea", "esté", "es", "vaya"],
        answerIndex: 2,
        hints: [
          "Does affirmative **creo que** declare belief/certainty (indicative) or doubt (subjunctive)?",
        ],
        explanation:
          "**es** (present indicative of *ser*) is required because affirmative *creo que* states an opinion as a declared fact, and *eficiente* is an inherent characteristic.",
      },
      {
        id: "subjunctive-grade9-m1-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "weirdo-and-impersonal",
        question:
          "Now negate the opinion: *No creo que el uniforme escolar _______ muy cómodo.*",
        options: ["es", "está", "será", "sea"],
        answerIndex: 3,
        hints: [
          "Compare affirmative *creo que* with negated **no creo que**.",
          "Negating belief opens up doubt, flipping the verb to the DISHES subjunctive of *ser*.",
        ],
        explanation:
          "**sea** is the present subjunctive of *ser*, triggered by negated belief (*no creo que*). *es* would only be valid after affirmative *creo que*.",
      },
      {
        id: "subjunctive-grade9-m1-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "weirdo-and-impersonal",
        question:
          "Both clauses have the **exact same subject** (*yo*): how do you say *'I want to study medicine at university'*?",
        options: [
          "Quiero estudiar medicina en la universidad.",
          "Quiero que estudio medicina en la universidad.",
          "Quiero que estudie medicina en la universidad.",
          "Quiero estudiando medicina en la universidad.",
        ],
        answerIndex: 0,
        hints: [
          "Check whether the subject changes between 'I want' and 'to study'.",
          "When there is NO change of subject, drop *que* and use the infinitive!",
        ],
        explanation:
          "**Quiero estudiar medicina en la universidad** uses **quiero + infinitive** because *yo* both wants and studies. *Quiero que estudie* means 'I want him/her/you(formal) to study'.",
      },
      {
        id: "subjunctive-grade9-m1-q10",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "cuando-and-time-clauses",
        question:
          "Complete this classic Paper 2 future sentence: *Cuando _______ dieciocho años, aprenderé a conducir.*",
        options: ["tendré", "tenga", "tengo", "tenía"],
        answerIndex: 1,
        hints: [
          "*Aprenderé* shows that turning eighteen is still in the **future** — never put future tense after future *cuando*!",
        ],
        explanation:
          "**tenga** (present subjunctive) is mandatory after *cuando* when referring to an unrealised future event. *tendré* after *cuando* is an English-interference error.",
      },
      {
        id: "subjunctive-grade9-m1-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cuando-and-time-clauses",
        question:
          "Contrast with a habitual routine: *Todos los días, cuando _______ del instituto, meriendo fruta.*",
        options: ["salga", "saldré", "salgo", "salía"],
        answerIndex: 2,
        hints: [
          "Look at *todos los días* and *meriendo* — is this a pending future event or a regular present habit?",
          "Habitual actions after *cuando* keep the present indicative!",
        ],
        explanation:
          "**salgo** (present indicative) is used because *todos los días… meriendo* describes a repeated present habit rather than a future event.",
      },
      {
        id: "subjunctive-grade9-m1-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "si-clauses-and-imperfect-subj",
        question:
          "Complete this Grade-9 hypothetical *si* clause: *Si yo _______ más tiempo libre, haría trabajo voluntario.*",
        options: ["tendría", "tenga", "tengo", "tuviera"],
        answerIndex: 3,
        hints: [
          "Notice the conditional main verb **haría** ('I would do').",
          "Pair the conditional with **si + imperfect subjunctive** — never conditional right after *si*!",
        ],
        explanation:
          "**tuviera** (imperfect subjunctive of *tener*, from *tuvieron*) pairs with conditional *haría*. *tendría* after *si* is ungrammatical in conditional clauses, and *tenga* never follows conditional *si*.",
      },
      {
        id: "subjunctive-grade9-m1-q13",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "pronouns-por-para-ser-estar",
        question:
          "Choose the accurate preposition: *¡Muchas gracias _______ tu regalo de cumpleaños!*",
        options: ["por", "para", "de", "a"],
        answerIndex: 0,
        hints: [
          "Gratitude looks back at the **cause / reason** for saying thank you.",
        ],
        explanation:
          "**por** expresses the cause or reason behind gratitude (*gracias por*). *gracias para* is one of the most common IGCSE errors.",
      },
      {
        id: "subjunctive-grade9-m1-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "pronouns-por-para-ser-estar",
        question:
          "Replace *el libro* and *a mi hermana* with double object pronouns: *Compré el libro y _______ di.*",
        options: ["le lo", "se lo", "lo se", "se la"],
        answerIndex: 1,
        hints: [
          "Put the indirect pronoun (*a mi hermana → le*) before the direct pronoun (*el libro → lo*).",
          "What happens whenever *le* or *les* meets *lo / la / los / las*?",
        ],
        explanation:
          "**se lo** applies ID order plus the Double-L rule: *le* mutates to **se** before masculine singular *lo* (*el libro*). *le lo* is impossible in Spanish.",
      },
      {
        id: "subjunctive-grade9-m1-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "forming-present-subjunctive",
        question:
          "Watch *-ir* stem-changing verbs in *nosotros*! Which verb accurately completes *Es aconsejable que nosotros _______ (dormir) al menos ocho horas*?",
        options: ["dormamos", "duermamos", "durmamos", "dormimos"],
        answerIndex: 2,
        hints: [
          "After *es aconsejable que*, you need the **present subjunctive** of *dormir* for *nosotros*.",
          "Unlike *-ar/-er* boot verbs, *-ir* stem-changers (*o→ue* and *e→ie*) keep a reduced single-vowel shift (**o→u** or **e→i**) in *nosotros* and *vosotros* of the present subjunctive!",
        ],
        explanation:
          "**durmamos** reflects the *-ir* stem-change rule in *nosotros/vosotros* present subjunctive (*o → u*: *duerma, duermas, duerma, durmamos, durmáis, duerman*). *dormimos* is indicative.",
      },
      {
        id: "subjunctive-grade9-m1-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "forming-present-subjunctive",
        question:
          "Watch the **-gar** spelling shift! Complete with the **present subjunctive** of **pagar** (*yo*): *Mi padre espera que yo _______ mi propia entrada.*",
        options: ["pago", "page", "pagaré", "pague"],
        answerIndex: 3,
        hints: [
          "*-gar* verbs must preserve the hard /g/ sound before the *-e* subjunctive ending.",
          "Insert **u** after *g* (*g → gu*) before adding *-e*!",
        ],
        explanation:
          "**pague** applies the mandatory *-gar → -gu* spelling shift before *-e* (*pago → pague*). A common trap is writing *page*, which changes the pronunciation to a soft /x/ sound, or keeping indicative *pago*.",
      },
      {
        id: "subjunctive-grade9-m1-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "forming-present-subjunctive",
        question:
          "Complete with the **DISHES** present subjunctive of **saber** (*tú*): *Dudo que tú _______ la dirección exacta del albergue.*",
        options: ["sabes", "sepas", "sabas", "sabrás"],
        answerIndex: 1,
        hints: [
          "*Dudo que* triggers the present subjunctive, and **saber** is a DISHES irregular (*yo sé* does not end in *-o*).",
          "Build all six present subjunctive persons of *saber* from the irregular stem **sep-**.",
        ],
        explanation:
          "**sepas** is the *tú* present subjunctive of *saber* (*sepa, sepas, sepa, sepamos, sepáis, sepan*). Students often fall into the trap of trying to regularise the stem as *sabas* or leaving indicative *sabes* after *dudo que*.",
      },
      {
        id: "subjunctive-grade9-m1-q18",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "weirdo-and-impersonal",
        question:
          "Complete this WEIRDO emotion clause with **venir** (*tú*): *¡Me alegra muchísimo que tú _______ a nuestra fiesta este sábado!*",
        options: ["vengas", "vienes", "vendrás", "venías"],
        answerIndex: 0,
        hints: [
          "*Me alegra que* is an emotion trigger, so start from *yo-go* present indicative **vengo** and add the opposite *-as* ending.",
        ],
        explanation:
          "**vengas** is built from *yo vengo* minus *-o* + *-as*, triggered by the emotion phrase *me alegra que*. A frequent mistake is writing future *vendrás* because of *este sábado* or keeping present indicative *vienes*.",
      },
      {
        id: "subjunctive-grade9-m1-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "weirdo-and-impersonal",
        question:
          "Check certainty versus doubt! Which form of **abrir** accurately completes *Está claro que aprender idiomas _______ muchas puertas profesionales*?",
        options: ["abra", "abriera", "abrir", "abre"],
        answerIndex: 3,
        hints: [
          "Does **está claro que** ('it is clear that') express doubt/wish or declared certainty?",
          "Expressions of certainty take the **indicative**, not the subjunctive!",
        ],
        explanation:
          "**abre** (present indicative) is required because *está claro que* states an obvious, declared fact. Over-applying the subjunctive (*abra*) after every impersonal *que* expression is a classic Paper 2 trap.",
      },
      {
        id: "subjunctive-grade9-m1-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "forming-present-subjunctive",
        question:
          "Watch **-ar** boot verbs in *nosotros*! Complete with the **present subjunctive** of **pensar** (*nosotros*): *Es lógico que nosotros _______ en el futuro antes de elegir asignaturas.*",
        options: ["piensemos", "pensamos", "pensemos", "pensaremos"],
        answerIndex: 2,
        hints: [
          "*-ar* and *-er* stem-changing boot verbs ONLY diphthongise inside the boot (*yo, tú, él, ellos*).",
          "In *nosotros* and *vosotros*, revert to the plain infinitive vowel **e** and add the opposite *-ar* subjunctive ending **-emos**!",
        ],
        explanation:
          "**pensemos** drops the *e→ie* boot change in *nosotros* while still flipping the ending to *-emos* (*piense, pienses, piense, pensemos, penséis, piensen*). Writing *piensemos* wrongly drags the boot vowel into *nosotros*, while *pensamos* is indicative.",
      },
    ],
  },
  {
    id: "subjunctive-grade9-m2",
    title: "MCQ Paper 2 — ESCAPA Conjunctions, Imperfect Subjunctive & Confusables",
    questions: [
      {
        id: "subjunctive-grade9-m2-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "weirdo-and-impersonal",
        question:
          "Complete the exclamation: *¡Ojalá _______ buen tiempo durante nuestra excursión mañana!*",
        options: ["hace", "hará", "hacer", "haga"],
        answerIndex: 3,
        hints: [
          "**Ojalá** ALWAYS triggers the subjunctive!",
        ],
        explanation:
          "**haga** (present subjunctive of *hacer*, from *yo hago*) is required because *ojalá* always triggers the subjunctive.",
      },
      {
        id: "subjunctive-grade9-m2-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "forming-present-subjunctive",
        question:
          "Complete with the **present subjunctive** of **conocer** (*tú*): *Espero que _______ muchos lugares fascinantes en Perú.*",
        options: ["conozcas", "conoces", "conocerás", "conociste"],
        answerIndex: 0,
        hints: [
          "Start from present *yo* of *conocer*: **conozco**.",
          "Drop *-o* (*conozc-*) and add the *-er* opposite ending **-as**.",
        ],
        explanation:
          "**conozcas** preserves the *-zc-* stem from *yo conozco* across the entire present subjunctive (*conozca, conozcas, conozca, conozcamos…*).",
      },
      {
        id: "subjunctive-grade9-m2-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "weirdo-and-impersonal",
        question:
          "Which verb completes *Es urgente que _______ más papeleras de reciclaje en el patio* ('that there be…')?",
        options: ["hay", "haya", "habrá", "tiene"],
        answerIndex: 1,
        hints: [
          "In the indicative, 'there is / there are' is *hay* (from **haber**).",
          "After *es urgente que*, switch *hay* to its DISHES present subjunctive form!",
        ],
        explanation:
          "**haya** is the impersonal present subjunctive of *haber* ('that there be'), triggered by *es urgente que*. *hay* is indicative.",
      },
      {
        id: "subjunctive-grade9-m2-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cuando-and-time-clauses",
        question:
          "Choose the right verb after **para que**: *Mis padres me dan una paga semanal para que yo _______ a ahorrar.*",
        options: ["aprendo", "aprenderé", "aprenda", "aprender"],
        answerIndex: 2,
        hints: [
          "**Para que** ('so that') introduces a new subject (*yo*) and belongs to the ESCAPA group.",
          "ESCAPA conjunctions ALWAYS trigger the subjunctive!",
        ],
        explanation:
          "**aprenda** (present subjunctive of *aprender*) is required because *para que* + conjugated clause always takes the subjunctive.",
      },
      {
        id: "subjunctive-grade9-m2-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cuando-and-time-clauses",
        question:
          "Complete: *Limpio mi dormitorio antes de que _______ mis abuelos.*",
        options: ["llegan", "llegarán", "llegaron", "lleguen"],
        answerIndex: 3,
        hints: [
          "**Antes de que** ('before') ALWAYS triggers the subjunctive.",
          "Remember the *-gar → -gu* spelling shift before *-en*!",
        ],
        explanation:
          "**lleguen** combines the mandatory subjunctive after *antes de que* with the *g → gu* spelling shift of *llegar*.",
      },
      {
        id: "subjunctive-grade9-m2-q06",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "cuando-and-time-clauses",
        question:
          "Compare *aunque* + fact vs *aunque* + hypothetical! Which sentence accurately says *'Even if it rains tomorrow, we will play the match'*?",
        options: [
          "Aunque llueva mañana, jugaremos el partido.",
          "Aunque llueve mañana, jugaremos el partido.",
          "Aunque lloverá mañana, jugaremos el partido.",
          "Aunque llovió mañana, jugaremos el partido.",
        ],
        answerIndex: 0,
        hints: [
          "Tomorrow's rain is hypothetical ('even if'), not an established fact happening right now.",
          "*Aunque* + **present subjunctive** means 'even if' for uncertain future events!",
        ],
        explanation:
          "**Aunque llueva mañana, jugaremos el partido** uses *aunque + subjunctive* (*llueva*) to express hypothetical 'even if'. *Aunque llueve* (indicative) means 'Although it IS raining right now'.",
      },
      {
        id: "subjunctive-grade9-m2-q07",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "si-clauses-and-imperfect-subj",
        question:
          "Complete this Type 1 likely condition: *Si _______ buen tiempo este sábado, iremos a la costa.*",
        options: ["haga", "hace", "hará", "haría"],
        answerIndex: 1,
        hints: [
          "Notice future *iremos* in the main clause — Type 1 real *si* clauses use **present indicative** (NEVER present subjunctive!) after *si*.",
        ],
        explanation:
          "**hace** (present indicative) is required in a Type 1 *si* clause (*Si hace…, iremos…*). Conditional *si* never takes the present subjunctive *haga*.",
      },
      {
        id: "subjunctive-grade9-m2-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "si-clauses-and-imperfect-subj",
        question:
          "Complete this Grade-9 Area B sentence: *Si yo _______ la directora de mi instituto, modernizaría los laboratorios.*",
        options: ["sería", "sea", "fuera", "soy"],
        answerIndex: 2,
        hints: [
          "The consequence verb **modernizaría** is conditional ('I would modernise').",
          "Form the imperfect subjunctive of *ser* from *ellos fueron* minus *-ron* + *-ra*.",
        ],
        explanation:
          "**fuera** (imperfect subjunctive of *ser*) pairs with conditional *modernizaría*. *sería* is banned right after conditional *si*.",
      },
      {
        id: "subjunctive-grade9-m2-q09",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "si-clauses-and-imperfect-subj",
        question:
          "Check the written accent on *nosotros* in the imperfect subjunctive! Which form completes *Si nosotros _______ (poder) elegir, estudiaríamos menos asignaturas*?",
        options: ["pudieramos", "podríamos", "podamos", "pudiéramos"],
        answerIndex: 3,
        hints: [
          "*Ellos pudieron* minus *-ron* gives *pudie-* + *-ramos*.",
          "Every *nosotros* imperfect subjunctive carries a written accent on the vowel immediately before *-ramos*!",
        ],
        explanation:
          "**pudiéramos** places the required written accent on the *é* before *-ramos* (*pudiéramos*). *pudieramos* lacks the accent, and *podríamos* is conditional.",
      },
      {
        id: "subjunctive-grade9-m2-q10",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "pronouns-por-para-ser-estar",
        question:
          "Which sentence translates *'I am looking for my keys'* with **100% accuracy**?",
        options: [
          "Busco mis llaves.",
          "Busco para mis llaves.",
          "Busco por mis llaves.",
          "Busco a mis llaves.",
        ],
        answerIndex: 0,
        hints: [
          "Remember zero-preposition verbs: **buscar** already contains 'for' inside its meaning, and *mis llaves* is an inanimate object (no personal *a*).",
        ],
        explanation:
          "**Busco mis llaves** is right because *buscar* already means 'to look for' and takes a direct object with no preposition.",
      },
      {
        id: "subjunctive-grade9-m2-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "pronouns-por-para-ser-estar",
        question:
          "Choose the accurate pair of prepositions: *Salimos _______ Valencia mañana y viajaremos _______ tren.*",
        options: ["por … para", "para … por", "para … para", "por … por"],
        answerIndex: 1,
        hints: [
          "Valencia is the **final destination** ('bound for Valencia').",
          "Train is the **means of transport**.",
        ],
        explanation:
          "**para … por**: destination takes **para** (*salimos para Valencia*), while means of transport takes **por** (*por tren* / *en tren*).",
      },
      {
        id: "subjunctive-grade9-m2-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "pronouns-por-para-ser-estar",
        question:
          "Watch the Grade-9 *ser vs estar* trap! Which sentence accurately says *'The graduation ceremony is in the assembly hall'*?",
        options: [
          "La ceremonia de graduación está en el salón de actos.",
          "La ceremonia de graduación hay en el salón de actos.",
          "La ceremonia de graduación es en el salón de actos.",
          "La ceremonia de graduación tiene en el salón de actos.",
        ],
        answerIndex: 2,
        hints: [
          "*La ceremonia* is an **event** ('takes place in'), NOT a physical object or person!",
          "Where an **event** takes place uses **ser**, whereas physical objects/people use *estar*.",
        ],
        explanation:
          "**La ceremonia de graduación es en el salón de actos** uses **es** because Spanish uses *ser* for the venue where an event takes place (*es = se celebra*).",
      },
      {
        id: "subjunctive-grade9-m2-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "pronouns-por-para-ser-estar",
        question:
          "Select the accurate single-word verb for *¿Tú _______ nadar en el mar, o prefieres la piscina?*",
        options: ["conoces", "sabes cómo", "pides", "sabes"],
        answerIndex: 3,
        hints: [
          "How does Spanish express 'know how to + verb'?",
          "Use **saber + infinitive** directly — no *cómo* is needed for a skill, and never use *conocer*!",
        ],
        explanation:
          "**sabes** (*¿Tú sabes nadar…?*) uses *saber + infinitive* to express a learned skill. *sabes cómo nadar* would ask about the method rather than the skill, and *conoces* is only for people/places.",
      },
      {
        id: "subjunctive-grade9-m2-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "pronouns-por-para-ser-estar",
        question:
          "Choose the right verb: *Al final de la cena, mi padre _______ la cuenta al camarero.*",
        options: ["pidió", "preguntó", "buscó", "supo"],
        answerIndex: 0,
        hints: [
          "Did the father ask a question (*preguntar*) or request/order an item (*pedir*)?",
          "Check the 3rd-person preterite *e→i* sandal change of *pedir*!",
        ],
        explanation:
          "**pidió** (preterite of *pedir*, with *e→i* change in 3rd person) means 'asked for / requested' an item (*la cuenta*). *preguntó* is only for asking questions.",
      },
      {
        id: "subjunctive-grade9-m2-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "pronouns-por-para-ser-estar",
        question:
          "Which option accurately attaches BOTH pronouns (*a mí* + *las entradas*) onto *voy a comprar*?",
        options: [
          "Voy a comprarmelas.",
          "Voy a comprármelas.",
          "Voy a las comprarme.",
          "Voy a melas comprar.",
        ],
        answerIndex: 1,
        hints: [
          "Attach Indirect (**me**) then Direct (**las**) directly to the infinitive *comprar*.",
          "Count back three syllables (*com-PRÁR-me-las*) — you need a written accent on **á** to keep the original stress on *-prar*!",
        ],
        explanation:
          "**Voy a comprármelas** joins *comprar + me + las* in ID order and adds the required written accent on *á* so the spoken stress does not shift.",
      },
      {
        id: "subjunctive-grade9-m2-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cuando-and-time-clauses",
        question:
          "Complete this ESCAPA conjunction clause with **llover**: *Llevo un chubasquero en la mochila en caso de que _______ durante la excursión.*",
        options: ["llueve", "lloverá", "llueva", "llovió"],
        answerIndex: 2,
        hints: [
          "**En caso de que** ('in case') is the **E** in the ESCAPA acronym.",
          "ESCAPA conjunctions ALWAYS trigger the subjunctive — watch the *o→ue* boot change in *llover*!",
        ],
        explanation:
          "**llueva** (present subjunctive of *llover*) is mandatory after *en caso de que*, which always triggers the subjunctive. Students often mistakenly pick indicative *llueve* or future *lloverá* by translating English 'in case it rains / will rain' literally.",
      },
      {
        id: "subjunctive-grade9-m2-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cuando-and-time-clauses",
        question:
          "Complete with the accurate form of **ayudar** (*tú*): *Te prestaré mi bicicleta mañana con tal de que me _______ con los deberes.*",
        options: ["ayudes", "ayudas", "ayudarás", "ayudaste"],
        answerIndex: 0,
        hints: [
          "**Con tal de que** ('provided that') is the **C** in ESCAPA.",
          "Flip the *-ar* vowel to *-es* for *tú* in the present subjunctive.",
        ],
        explanation:
          "**ayudes** is required because *con tal de que* ('provided that') always triggers the subjunctive. Writing indicative *ayudas* or future *ayudarás* misses the ESCAPA rule.",
      },
      {
        id: "subjunctive-grade9-m2-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "si-clauses-and-imperfect-subj",
        question:
          "Complete this high-value Grade-9 advice frame with **estar** (*yo*): *Si yo _______ en tu lugar, hablaría con el tutor hoy mismo.*",
        options: ["estaría", "esté", "estaba", "estuviera"],
        answerIndex: 3,
        hints: [
          "Conditional *hablaría* ('I would speak') signals a Type 2 hypothetical *si* clause.",
          "Build the imperfect subjunctive from *ellos* preterite **estuvieron** minus *-ron* + *-ra*!",
        ],
        explanation:
          "**estuviera** comes from *ellos estuvieron* and pairs with conditional *hablaría* (*Si estuviera en tu lugar…*). Writing *estaría* right after conditional *si* or using present subjunctive *esté* are the two deadliest *si*-clause traps.",
      },
      {
        id: "subjunctive-grade9-m2-q19",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "pronouns-por-para-ser-estar",
        question:
          "Watch zero-preposition verbs! Which sentence translates *'We are waiting for the bus in front of the station'* with **100% accuracy**?",
        options: [
          "Esperamos por el autobús delante de la estación.",
          "Esperamos para el autobús delante de la estación.",
          "Esperamos el autobús delante de la estación.",
          "Esperamos en el autobús delante de la estación.",
        ],
        answerIndex: 2,
        hints: [
          "**Esperar** ('to wait for') already contains 'for' inside the verb, and *el autobús* is an inanimate object (no personal *a*).",
        ],
        explanation:
          "**Esperamos el autobús delante de la estación** is accurate because *esperar* takes a direct object with NO *por* or *para*; *Esperamos en el autobús* would mean 'We wait on the bus'. Adding *por* or *para* is direct English interference.",
      },
      {
        id: "subjunctive-grade9-m2-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "pronouns-por-para-ser-estar",
        question:
          "Watch the direct-object gender trap! Replace *la fotografía* and *a mi abuelo* with double object pronouns: *Imprimí la fotografía y _______ mandé por correo.*",
        options: ["se lo", "se la", "le la", "la se"],
        answerIndex: 1,
        hints: [
          "Indirect *a mi abuelo* (*le*) mutates to **se** before a 3rd-person direct pronoun.",
          "Check the gender of the **thing being sent** (*la fotografía*), NOT the gender of the recipient (*mi abuelo*)!",
        ],
        explanation:
          "**se la** mutates indirect *le* (*a mi abuelo*) to **se** and matches direct **la** to feminine singular *la fotografía*. A classic exam slip is writing *se lo* by accidentally agreeing with masculine *mi abuelo*, or failing to mutate *le la*.",
      },
    ],
  },
  {
    id: "subjunctive-grade9-m3",
    title: "MCQ Paper 3 — Advanced Paper 2 Q8 & Grade-9 Discourse Mastery",
    questions: [
      {
        id: "subjunctive-grade9-m3-q01",
        kind: "mcq",
        difficulty: "core",
        guideRef: "forming-present-subjunctive",
        question:
          "Complete with the **present subjunctive** of **empezar** (*nosotros*): *Es mejor que _______ el proyecto hoy mismo.*",
        options: ["empiezamos", "empezamos", "empecemos", "empiecemos"],
        answerIndex: 2,
        hints: [
          "Watch TWO rules at once on *empezar* (*e→ie* boot verb + *-zar* spelling shift)!",
          "In *nosotros*, *-ar* boot verbs do NOT diphthongise (*e* stays *e*), whereas **z → c** before *-emos* STILL applies!",
        ],
        explanation:
          "**empecemos** drops the boot change outside the boot (*nosotros*) while keeping the mandatory *z → c* consonant spelling shift before *e*.",
      },
      {
        id: "subjunctive-grade9-m3-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "forming-present-subjunctive",
        question:
          "Complete with the **present subjunctive** of **estar** (*ellos*): *Me preocupa que tantos ríos _______ contaminados.*",
        options: ["están", "esten", "sean", "estén"],
        answerIndex: 3,
        hints: [
          "Pollution is a **state/result** (*estar*), and *me preocupa que* triggers the DISHES subjunctive.",
          "Don't miss the written accent on the final syllable of *estar* in the subjunctive!",
        ],
        explanation:
          "**estén** carries a written accent (*esté, estés, esté, estemos, estéis, estén*) and expresses the resulting state after *me preocupa que*.",
      },
      {
        id: "subjunctive-grade9-m3-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "weirdo-and-impersonal",
        question:
          "Which verb accurately completes *Es evidente que las energías renovables _______ el futuro del planeta*?",
        options: ["son", "sean", "estén", "fueran"],
        answerIndex: 0,
        hints: [
          "Does **es evidente que** ('it is obvious that') express doubt/WEIRDO or declared certainty?",
          "Impersonal expressions of certainty take the **indicative**!",
        ],
        explanation:
          "**son** (present indicative) is required because *es evidente que* declares an obvious fact, unlike *es importante que* or *es dudoso que*.",
      },
      {
        id: "subjunctive-grade9-m3-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "weirdo-and-impersonal",
        question:
          "Complete: *Puede que mañana _______ chubascos en el norte de España, así que lleva paraguas.*",
        options: ["hay", "haya", "había", "hubo"],
        answerIndex: 1,
        hints: [
          "**Puede que** ('maybe / it may be that') ALWAYS triggers the present subjunctive!",
          "Choose the impersonal subjunctive of *haber*.",
        ],
        explanation:
          "**haya** follows *puede que*, which invariably triggers the subjunctive (unlike *a lo mejor*, which takes the indicative).",
      },
      {
        id: "subjunctive-grade9-m3-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cuando-and-time-clauses",
        question:
          "Which sentence translates *'We will go to the beach unless it is cold'*?",
        options: [
          "Iremos a la playa a menos que hace frío.",
          "Iremos a la playa a menos que hará frío.",
          "Iremos a la playa a menos que haga frío.",
          "Iremos a la playa para que haga frío.",
        ],
        answerIndex: 2,
        hints: [
          "'Unless' is **a menos que** (part of ESCAPA).",
          "**A menos que** ALWAYS triggers the present subjunctive (*hacer → haga*).",
        ],
        explanation:
          "**Iremos a la playa a menos que haga frío** pairs *a menos que* ('unless') with the present subjunctive *haga*. *para que* means 'so that'.",
      },
      {
        id: "subjunctive-grade9-m3-q06",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "cuando-and-time-clauses",
        question:
          "Spot the difference between **sin + infinitive** and **sin que + subjunctive**: which option completes *Lucía aprobó todo sin que nadie le _______ (ayudar)*?",
        options: ["ayuda", "ayudar", "ayudará", "ayudara"],
        answerIndex: 3,
        hints: [
          "**Sin que** introduces a new subject (*nadie*) and ALWAYS requires the subjunctive!",
          "Because the main verb *aprobó* is in the **past** (preterite), sequence of tenses uses the **imperfect subjunctive**!",
        ],
        explanation:
          "**ayudara** (imperfect subjunctive) is required because *sin que* always triggers the subjunctive and the main clause (*aprobó*) is in the past.",
      },
      {
        id: "subjunctive-grade9-m3-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "si-clauses-and-imperfect-subj",
        question:
          "Complete BOTH halves of this Grade-9 sentence: *Si _______ menos coches en el centro, el aire _______ mucho más limpio.*",
        options: [
          "hubiera … sería",
          "habría … sería",
          "haya … será",
          "hubiera … será",
        ],
        answerIndex: 0,
        hints: [
          "'If there were fewer cars' needs the impersonal **imperfect subjunctive** of *haber*.",
          "'the air would be cleaner' needs the **conditional** of *ser*.",
        ],
        explanation:
          "**hubiera … sería** follows the Type 2 hypothetical formula: *Si + imperfect subjunctive (hubiera), + conditional (sería)*. *habría* cannot follow conditional *si*.",
      },
      {
        id: "subjunctive-grade9-m3-q08",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "si-clauses-and-imperfect-subj",
        question:
          "Complete the idiom **como si** ('as if'): *Mi hermano pequeño habla como si _______ veinte años.*",
        options: ["tiene", "tuviera", "tenga", "tendría"],
        answerIndex: 1,
        hints: [
          "**Como si** ('as if') describes a counterfactual comparison — even when the main verb (*habla*) is in the present!",
          "**Como si** ALWAYS takes the **imperfect subjunctive**.",
        ],
        explanation:
          "**tuviera** is mandatory because *como si* ('as if') ALWAYS takes the imperfect subjunctive (*tuviera / tuviese*), never present indicative or present subjunctive.",
      },
      {
        id: "subjunctive-grade9-m3-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "si-clauses-and-imperfect-subj",
        question:
          "Which verb completes the main clause of *Si ganara un millón de euros, _______ una parte a una ONG*?",
        options: ["doné", "done", "donaría", "donaré"],
        answerIndex: 2,
        hints: [
          "Look at the *si* clause: *Si ganara* uses the **imperfect subjunctive**.",
          "Match *Si + imperfect subjunctive* with the **conditional** (*-ía*).",
        ],
        explanation:
          "**donaría** (conditional) completes the Type 2 hypothetical pair *Si ganara…, donaría…*. *donaré* (simple future) belongs with Type 1 *Si gano…*.",
      },
      {
        id: "subjunctive-grade9-m3-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "pronouns-por-para-ser-estar",
        question:
          "What does the idiomatic verb phrase **estar para** mean in *Estábamos para salir cuando empezó a llover a cántaros*?",
        options: [
          "We were in favour of going out",
          "We had just gone out",
          "We used to go out",
          "We were about to go out",
        ],
        answerIndex: 3,
        hints: [
          "Contrast *estar por* ('to be in favour of') with **estar para + infinitive**.",
          "Think of *para* pointing right at the verge of the immediate next action!",
        ],
        explanation:
          "**We were about to go out**: **estar para + infinitive** is a classic Grade-9 idiom meaning 'to be just about to do something'.",
      },
      {
        id: "subjunctive-grade9-m3-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "pronouns-por-para-ser-estar",
        question:
          "Choose the accurate high-tariff connector for *Las redes sociales conectan a la gente; _______, pueden provocar adicción si no tenemos cuidado.*",
        options: ["sin embargo", "dado que", "puesto que", "para que"],
        answerIndex: 0,
        hints: [
          "Clause 1 states a benefit; Clause 2 introduces an opposing risk.",
          "Pick the contrast connector meaning **'however / nevertheless'**.",
        ],
        explanation:
          "**sin embargo** ('however') introduces a contrast. *dado que* and *puesto que* mean 'since/given that' (cause), and *para que* means 'so that'.",
      },
      {
        id: "subjunctive-grade9-m3-q12",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "pronouns-por-para-ser-estar",
        question:
          "Look carefully at negative commands with double pronouns! Which sentence accurately translates *'Don't tell it (la respuesta) to them!'* (*tú* negative command)?",
        options: [
          "¡No dísela!",
          "¡No se la digas!",
          "¡No les la digas!",
          "¡No dígasela!",
        ],
        answerIndex: 1,
        hints: [
          "Negative *tú* commands use **no + present subjunctive** (*decir → digas*), and pronouns MUST go **before** a negative command (never attached)!",
          "Apply ID order + Double-L mutation: *les + la → se la*.",
        ],
        explanation:
          "**¡No se la digas!** places the mutated pronouns *se la* BEFORE the negative *tú* subjunctive command *digas*. Pronouns only attach to *affirmative* commands (*¡Dísela!*).",
      },
      {
        id: "subjunctive-grade9-m3-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "forming-present-subjunctive",
        question:
          "Complete with the **present subjunctive** of **proteger** (*nosotros*): *Es vital que _______ las especies en peligro de extinción.*",
        options: ["protegamos", "proteguemos", "protejamos", "protegemos"],
        answerIndex: 2,
        hints: [
          "Start from present *yo* of *proteger*: **protejo** (with **j** to keep the /x/ sound before *o*).",
          "Keep that *j* stem before the *-er* subjunctive ending **-amos**!",
        ],
        explanation:
          "**protejamos** comes directly from *yo protejo → protej- + -amos*, preserving the consonant sound before *a*. *protegemos* is indicative.",
      },
      {
        id: "subjunctive-grade9-m3-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "weirdo-and-impersonal",
        question:
          "Choose the accurate connector + mood: *_______ el alquiler es muy caro en Madrid, muchos jóvenes siguen viviendo con sus padres.*",
        options: [
          "Para que",
          "A menos que",
          "Sin que",
          "Dado que",
        ],
        answerIndex: 3,
        hints: [
          "Look at the indicative verb **es** ('the rent IS very expensive') — this states the **cause/reason**.",
          "Which Grade-9 causal connector means **'Given that / Since'** and takes the indicative?",
        ],
        explanation:
          "**Dado que** ('Given that / Since') introduces a factual cause with the indicative (*es*). *Para que*, *a menos que*, and *sin que* all require the subjunctive.",
      },
      {
        id: "subjunctive-grade9-m3-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "si-clauses-and-imperfect-subj",
        question:
          "Which sentence combines **three** genuine Grade-9 structures with **zero** grammatical errors?",
        options: [
          "Cuando termine el colegio, viajaré por Chile; además, si tuviera tiempo, haría voluntariado para que los niños aprendieran inglés.",
          "Cuando terminaré el colegio, viajaré por Chile; además, si tendría tiempo, haría voluntariado para que los niños aprenden inglés.",
          "Cuando termine el colegio, viajaré para Chile; además, si tenga tiempo, haría voluntariado para que los niños aprendan inglés.",
          "Cuando termino el colegio mañana, viajaría por Chile; además, si tuviera tiempo, haré voluntariado para que los niños aprendan inglés.",
        ],
        answerIndex: 0,
        hints: [
          "Check all three complex checkpoints: (1) future *cuando* + present subjunctive, (2) *si* + imperfect subjunctive + conditional, and (3) *para que* + imperfect subjunctive after a conditional.",
          "Also check **por** Chile ('travelling through/around Chile')!",
        ],
        explanation:
          "**Cuando termine el colegio, viajaré por Chile; además, si tuviera tiempo, haría voluntariado para que los niños aprendieran inglés** nails future *cuando + termine*, *por* for travelling around a country, *si tuviera + haría*, and *para que + aprendieran* (imperfect subjunctive after conditional *haría*).",
      },
      {
        id: "subjunctive-grade9-m3-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "forming-present-subjunctive",
        question:
          "Apply TWO rules at once on **jugar** (*nosotros*): *Es saludable que nosotros _______ al baloncesto dos veces por semana.*",
        options: ["jueguemos", "juguemos", "jugemos", "jugamos"],
        answerIndex: 1,
        hints: [
          "Check BOTH rules: *-ar* boot verbs drop the *u→ue* change in *nosotros*, AND *-gar* verbs change **g → gu** before *e*!",
          "Keep plain **u** in the stem, then insert **u** after *g* before *-emos*.",
        ],
        explanation:
          "**juguemos** drops the *u→ue* boot change in *nosotros* while keeping the mandatory *-gar → -gu* shift before *-emos*. Tempting traps are writing *jueguemos* (keeping the boot change) or *jugemos* (forgetting the hard /g/ spelling shift).",
      },
      {
        id: "subjunctive-grade9-m3-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cuando-and-time-clauses",
        question:
          "Complete this future time clause with **terminar** (*yo*): *No saldré con mis amigos hasta que _______ el ensayo de historia.*",
        options: ["termino", "terminaré", "terminé", "termine"],
        answerIndex: 3,
        hints: [
          "Future *No saldré* shows that finishing the essay has not happened yet!",
          "Future **hasta que** ('until') works just like future *cuando*: use the **present subjunctive** (never future tense or preterite!).",
        ],
        explanation:
          "**termine** (present subjunctive) is required after *hasta que* when waiting for an unrealised future event. Writing future *terminaré* copies English word-for-word, while accented *terminé* is the completed preterite.",
      },
      {
        id: "subjunctive-grade9-m3-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "si-clauses-and-imperfect-subj",
        question:
          "Watch the reversed clause order! Complete with **saber** (*yo*): *Te ayudaría con ese problema de matemáticas si _______ la fórmula.*",
        options: ["supiera", "sabría", "sepa", "sabía"],
        answerIndex: 0,
        hints: [
          "Even when conditional *Te ayudaría* comes FIRST, the clause starting with **si** still takes the **imperfect subjunctive**!",
          "Build the imperfect subjunctive of *saber* from *ellos* preterite **supieron**.",
        ],
        explanation:
          "**supiera** (imperfect subjunctive from *ellos supieron*) stays locked to the *si* clause regardless of clause order. Writing conditional *sabría* or present subjunctive *sepa* directly after conditional *si* is always wrong.",
      },
      {
        id: "subjunctive-grade9-m3-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "pronouns-por-para-ser-estar",
        question:
          "Which fixed Spanish idiom accurately means **'Unfortunately'** in *_______, cada año desaparecen miles de hectáreas de bosque tropical*?",
        options: [
          "Para desgracia",
          "Por supuesto",
          "Por desgracia",
          "Por fin",
        ],
        answerIndex: 2,
        hints: [
          "This high-tariff Paper 2 idiom uses **por** (never *para*) plus the noun meaning 'misfortune'.",
          "Check the meanings: *por supuesto* = 'of course', and *por fin* = 'at last'.",
        ],
        explanation:
          "**Por desgracia** is the fixed *por* idiom meaning 'unfortunately'. Using *para desgracia* mixes up the fixed preposition, while *por supuesto* ('of course') and *por fin* ('finally') have completely different meanings.",
      },
      {
        id: "subjunctive-grade9-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "cuando-and-time-clauses",
        question:
          "What does the high-tariff idiomatic subjunctive phrase **pase lo que pase** mean in *Seguiré practicando español todos los días, pase lo que pase*?",
        options: [
          "whenever it finishes",
          "whatever happens",
          "even though it happened",
          "as soon as I pass",
        ],
        answerIndex: 1,
        hints: [
          "*Pasar* here means 'to happen', and Spanish repeats the present subjunctive around *lo que* ('that which') for indefinite outcomes.",
          "Think of an idiomatic English phrase meaning 'come what may'!",
        ],
        explanation:
          "**whatever happens** (or 'come what may') is the exact meaning of *pase lo que pase* (using reduplicated subjunctive of *pasar*, 'to happen'). A common reading trap is confusing *pasar* ('to happen') with *aprobar* ('to pass an exam') or thinking it refers to a past event.",
      },
    ],
  },
  {
    id: "subjunctive-grade9-m4",
    title: "MCQ Paper 4 — Present Subjunctive Mechanics, DISHES Accents & WEIRDO Triggers",
    questions: [
      {
        id: "subjunctive-grade9-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "forming-present-subjunctive",
        question:
          "Complete with the **present subjunctive** of **vivir** (*ellos*): *Espero que mis abuelos _______ muchos años más con buena salud.*",
        options: ["viven", "vivirán", "vivan", "vivieron"],
        answerIndex: 2,
        hints: [
          "*-er* and *-ir* verbs swap to **-a** endings in the present subjunctive (*yo vivo → viv- + -an*).",
        ],
        explanation:
          "**vivan** adds the opposite *-an* ending to the *yo*-stem *viv-* after the wish trigger *espero que*. Students often slip into future *vivirán* because of *muchos años más* or leave present indicative *viven*.",
      },
      {
        id: "subjunctive-grade9-m4-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "forming-present-subjunctive",
        question:
          "Choose the accurate **present subjunctive** of **poner** (*tú*): *Aconsejo que _______ el móvil en modo avión durante el estudio.*",
        options: ["pongas", "pones", "pondrás", "ponas"],
        answerIndex: 0,
        hints: [
          "Start from the *yo-go* present indicative **pongo**, drop *-o*, and add *-as*.",
        ],
        explanation:
          "**pongas** preserves the irregular *-g-* from *yo pongo* (*pong- + -as*). Building straight from the infinitive *pon-* produces the non-existent trap form *ponas*, while *pones* is indicative.",
      },
      {
        id: "subjunctive-grade9-m4-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "forming-present-subjunctive",
        question:
          "Complete with the **present subjunctive** of **traer** (*ellos*): *El profesor pide que todos los alumnos _______ un diccionario bilingüe mañana.*",
        options: ["traen", "traien", "traerán", "traigan"],
        answerIndex: 3,
        hints: [
          "First find the irregular present indicative *yo* form of *traer*: **traigo**.",
          "Drop *-o* from *traigo* and add the *-er* opposite ending **-an**!",
        ],
        explanation:
          "**traigan** derives directly from *yo traigo* minus *-o* + *-an*. Learners who skip the *yo*-flip rule often invent *traien* or write future *traerán* because of *mañana*.",
      },
      {
        id: "subjunctive-grade9-m4-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "forming-present-subjunctive",
        question:
          "Complete with the **present subjunctive** of **ofrecer** (*él/ella*): *Es imprescindible que el colegio _______ más actividades deportivas gratuitas.*",
        options: ["ofrece", "ofrezca", "ofreca", "ofrecerá"],
        answerIndex: 1,
        hints: [
          "Verbs ending in *-cer* after a vowel take **-zco** in present *yo*: **ofrezco**.",
          "Drop *-o* (*ofrezc-*) and add the *-er* opposite ending **-a**.",
        ],
        explanation:
          "**ofrezca** carries the *-zc-* stem from *yo ofrezco* into the present subjunctive after *es imprescindible que*. Dropping the *z* (*ofreca*) or leaving indicative *ofrece* loses accuracy marks in Paper 2 Q8.",
      },
      {
        id: "subjunctive-grade9-m4-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "forming-present-subjunctive",
        question:
          "Apply the **-zar** spelling shift! Complete with **organizar** (*nosotros*): *Sugiero que _______ una campaña benéfica para recoger alimentos.*",
        options: ["organicemos", "organizemos", "organizamos", "organizaremos"],
        answerIndex: 0,
        hints: [
          "*Sugiero que* is a WEIRDO recommendation trigger → present subjunctive.",
          "In Spanish spelling, **z** always turns into **c** before *e* across all six subjunctive persons!",
        ],
        explanation:
          "**organicemos** applies *z → c* before the *-emos* subjunctive ending. Writing *organizemos* breaks Spanish orthography (never *ze* in conjugated verb endings), and *organizamos* is indicative.",
      },
      {
        id: "subjunctive-grade9-m4-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "forming-present-subjunctive",
        question:
          "Watch the **-ger** consonant shift! Complete with **recoger** (*tú*): *Tu madre prefiere que _______ tu habitación antes de cenar.*",
        options: ["recoges", "recogas", "recojas", "recogerás"],
        answerIndex: 2,
        hints: [
          "Start from present *yo* of *recoger*: **recojo** (with **j** to keep the /x/ sound before *o*).",
          "Keep that *j* stem before the *-er* subjunctive ending **-as**!",
        ],
        explanation:
          "**recojas** comes straight from *yo recojo* (*recoj- + -as*), preserving the /x/ sound before *a*. Writing *recogas* turns the consonant into a hard /g/, while *recoges* is indicative.",
      },
      {
        id: "subjunctive-grade9-m4-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "forming-present-subjunctive",
        question:
          "Watch **-er** boot verbs in *nosotros*! Complete with **volver** (*nosotros*): *Mis padres quieren que _______ a casa antes de medianoche.*",
        options: ["vuelvamos", "volvamos", "volvemos", "volveremos"],
        answerIndex: 1,
        hints: [
          "Remember the boot-verb split: *-ar* and *-er* stem-changers revert to the plain infinitive vowel in *nosotros* and *vosotros*!",
          "Keep plain **o** in the stem and add the *-er* opposite ending **-amos**.",
        ],
        explanation:
          "**volvamos** reverts to plain *o* in *nosotros* (*vuelva, vuelvas, vuelva, volvamos, volváis, vuelvan*). Writing *vuelvamos* wrongly pushes the boot diphthong outside the boot, whereas *volvemos* is indicative.",
      },
      {
        id: "subjunctive-grade9-m4-q08",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "forming-present-subjunctive",
        question:
          "Watch **-ir** stem-changers in *nosotros*! Complete with **sentirse** (*nosotros*): *Es importante que todos nos _______ seguros en el instituto.*",
        options: ["sentamos", "sientamos", "sentimos", "sintamos"],
        answerIndex: 3,
        hints: [
          "*Sentirse* is an **-ir** boot verb (*e→ie* inside the boot: *me siento*).",
          "In *nosotros/vosotros* present subjunctive, **-ir** stem-changers keep a reduced single-vowel shift (**e → i**)!",
        ],
        explanation:
          "**sintamos** applies the special *-ir* stem-changer rule (*e → i* in *nosotros/vosotros*: *sienta, sientas, sienta, sintamos*). Writing *sentamos* treats it like an *-er* verb (and actually means 'we sit'), while *sientamos* keeps the full diphthong by mistake.",
      },
      {
        id: "subjunctive-grade9-m4-q09",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "forming-present-subjunctive",
        question:
          "Combine *e→i* stem change AND *g→j* spelling shift on **elegir** (*ellos*): *Espero que los jóvenes _______ una carrera que les apasione.*",
        options: ["elejan", "eligen", "elijan", "eligan"],
        answerIndex: 2,
        hints: [
          "The *yo*-flip machine solves BOTH changes at once: what is present indicative *yo* of *elegir*?",
          "*Yo* **elijo** → drop *-o* (*elij-*) → add *-an*!",
        ],
        explanation:
          "**elijan** flows effortlessly from *yo elijo* (*elij- + -an*), capturing both the *e→i* shift and the *g→j* spelling change. Tempting distractors *elejan* (misses *e→i*) and *eligan* (misses *g→j*) fail one of the two shifts.",
      },
      {
        id: "subjunctive-grade9-m4-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "forming-present-subjunctive",
        question:
          "Check written accents on **DISHES**! Complete with **estar** (*nosotros*): *Temo que nosotros no _______ listos para la prueba oral de mañana.*",
        options: ["estemos", "estémos", "estamos", "estaremos"],
        answerIndex: 0,
        hints: [
          "*Temo que* (emotion/fear) triggers the DISHES present subjunctive of *estar*.",
          "Remember the accent watchpoint: *esté, estés, esté, estéis, estén* carry an accent — which ONE person of *estar* does NOT?",
        ],
        explanation:
          "**estemos** is the ONLY present subjunctive form of *estar* with NO written accent, because words ending in *-s* naturally stress the penultimate syllable (*es-TE-mos*). Adding an accent (*estémos*) is an over-correction trap.",
      },
      {
        id: "subjunctive-grade9-m4-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "forming-present-subjunctive",
        question:
          "Check accents on **dar**! Complete with the **present subjunctive** of **dar** (*tú*): *Te pido que no le _______ demasiados dulces al perro.*",
        options: ["das", "dés", "darás", "des"],
        answerIndex: 3,
        hints: [
          "*Te pido que* triggers the DISHES subjunctive of *dar* (*dé, des, dé, demos, deis, den*).",
          "Only *dé* (*yo / él*) carries a diacritical accent to separate it from preposition *de* — *tú* has no twin word to confuse it with!",
        ],
        explanation:
          "**des** needs NO written accent because it is a one-syllable word with no homonym to distinguish (*dé* needs an accent only because of preposition *de*). Writing *dés* over-extends the accent rule from *dé*, while *das* is indicative.",
      },
      {
        id: "subjunctive-grade9-m4-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "forming-present-subjunctive",
        question:
          "Complete with the **DISHES** present subjunctive of **ser** (*nosotros*): *Es fundamental que _______ puntuales en las entrevistas de trabajo.*",
        options: ["somos", "seamos", "seremos", "siamos"],
        answerIndex: 1,
        hints: [
          "*Es fundamental que* is an impersonal WEIRDO trigger.",
          "Recall the *ser* subjunctive set: *sea, seas, sea, …, seáis, sean*.",
        ],
        explanation:
          "**seamos** is the *nosotros* DISHES present subjunctive of *ser*. Leaving indicative *somos* misses the WEIRDO trigger, while *siamos* is an invented cross-language interference form.",
      },
      {
        id: "subjunctive-grade9-m4-q13",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "weirdo-and-impersonal",
        question:
          "Check certainty versus doubt! Complete with the accurate form of **ganar**: *Estoy seguro de que mi equipo _______ el torneo escolar el próximo sábado.*",
        options: ["ganará", "gane", "ganara", "ganar"],
        answerIndex: 0,
        hints: [
          "Affirmative **estoy seguro de que** ('I am sure that') declares certainty → use the **indicative** (simple future for *el próximo sábado*), NOT the subjunctive!",
        ],
        explanation:
          "**ganará** (future indicative) is required because affirmative *estoy seguro de que* expresses certainty. Students often mistakenly pick present subjunctive *gane* by treating every *que* clause as a subjunctive trigger.",
      },
      {
        id: "subjunctive-grade9-m4-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "weirdo-and-impersonal",
        question:
          "Now negate certainty! Complete with **abrir** (*él/ella*): *No estoy segura de que el museo de arte moderno _______ los lunes.*",
        options: ["abre", "abrirá", "abrió", "abra"],
        answerIndex: 3,
        hints: [
          "Negating *estoy segura de que* turns certainty into **doubt**!",
          "Doubt flips the subordinate verb to the **present subjunctive** (*yo abro → abra*).",
        ],
        explanation:
          "**abra** (present subjunctive) is triggered by negated certainty (*no estoy segura de que*). Indicative *abre* would only be accurate after affirmative *estoy segura de que*.",
      },
      {
        id: "subjunctive-grade9-m4-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "weirdo-and-impersonal",
        question:
          "Complete this negated denial clause with **usar** (*ellos*): *No es verdad que los adolescentes solo _______ el móvil para jugar.*",
        options: ["usan", "usarán", "usen", "usaron"],
        answerIndex: 2,
        hints: [
          "Compare affirmative *es verdad que* (indicative) with negated **no es verdad que** (denial).",
          "Denial belongs to the **D** of WEIRDO → present subjunctive!",
        ],
        explanation:
          "**usen** (present subjunctive of *usar*) is mandatory after negated *no es verdad que*. Writing *usan* forgets that adding *no* flips *es verdad que* from declared reality into denial.",
      },
      {
        id: "subjunctive-grade9-m4-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "weirdo-and-impersonal",
        question:
          "There is **no specific new subject**! Which sentence accurately translates the general statement *'It is necessary to protect the oceans'*?",
        options: [
          "Es necesario que proteger los océanos.",
          "Es necesario proteger los océanos.",
          "Es necesario que protegen los océanos.",
          "Es necesario protegiendo los océanos.",
        ],
        answerIndex: 1,
        hints: [
          "When an impersonal expression states a general truth with NO named subject, drop *que* completely!",
          "Pair *es necesario* directly with the **infinitive**.",
        ],
        explanation:
          "**Es necesario proteger los océanos** drops *que* and uses the infinitive because no specific person or group is named as subject. Writing *es necesario que proteger* is a classic Grade-7 structural slip (mixing *que* with an infinitive).",
      },
      {
        id: "subjunctive-grade9-m4-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "weirdo-and-impersonal",
        question:
          "Complete this emotion expression with **haber**: *Es una lástima que no _______ un polideportivo público en nuestro pueblo.*",
        options: ["hay", "había", "habrá", "haya"],
        answerIndex: 3,
        hints: [
          "**Es una lástima que** ('It is a shame that') expresses an emotional value judgement (WEIRDO).",
          "Replace indicative *hay* ('there is') with its DISHES present subjunctive form!",
        ],
        explanation:
          "**haya** is the impersonal present subjunctive of *haber* triggered by *es una lástima que*. Keeping indicative *hay* after an emotional impersonal expression is one of the most frequent Paper 2 accuracy losses.",
      },
      {
        id: "subjunctive-grade9-m4-q18",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "weirdo-and-impersonal",
        question:
          "Complete with the accurate mood of **ser**: *Opino que las lenguas extranjeras _______ esenciales en el mercado laboral.*",
        options: ["son", "sean", "estén", "fueran"],
        answerIndex: 0,
        hints: [
          "Affirmative **opino que** works exactly like *creo que* and *pienso que* — declared opinion takes the **indicative**!",
        ],
        explanation:
          "**son** (present indicative of *ser*) is required after affirmative *opino que*, which states the speaker's belief as reality. Choosing *sean* wrongly treats affirmative opinion verbs as subjunctive triggers.",
      },
      {
        id: "subjunctive-grade9-m4-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "weirdo-and-impersonal",
        question:
          "Watch non-existent antecedents! Complete with **hablar** (*él/ella*): *En esta aldea remota no hay nadie que _______ alemán con fluidez.*",
        options: ["habla", "hable", "hablará", "habló"],
        answerIndex: 1,
        hints: [
          "Look at **no hay nadie que…** ('there is nobody who…') — the person described does NOT exist!",
          "Relative clauses referring to a non-existent or negative antecedent ALWAYS trigger the **subjunctive**.",
        ],
        explanation:
          "**hable** (present subjunctive) is required after *no hay nadie que* because the antecedent does not exist in reality. Indicative *habla* would only work for a known, existing person (*Hay un vecino que habla alemán*).",
      },
      {
        id: "subjunctive-grade9-m4-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "weirdo-and-impersonal",
        question:
          "Which sentence accurately expresses the wistful wish *'If only there were fewer exams in June!'* using **ojalá**?",
        options: [
          "¡Ojalá habría menos exámenes en junio!",
          "¡Ojalá hay menos exámenes en junio!",
          "¡Ojalá hubiera menos exámenes en junio!",
          "¡Ojalá había menos exámenes en junio!",
        ],
        answerIndex: 2,
        hints: [
          "**Ojalá** ALWAYS triggers the subjunctive — NEVER indicative (*hay, había*) and NEVER conditional (*habría*)!",
          "For an unlikely or wistful 'if only there were', pair *ojalá* with the impersonal **imperfect subjunctive** of *haber*.",
        ],
        explanation:
          "**¡Ojalá hubiera menos exámenes en junio!** pairs *ojalá* with the imperfect subjunctive *hubiera* ('if only there were'). A very common trap is writing conditional *habría* or imperfect indicative *había* after *ojalá*.",
      },
    ],
  },
  {
    id: "subjunctive-grade9-m5",
    title: "MCQ Paper 5 — Time Clauses, ESCAPA Conjunctions & Hypothetical 'Si' Clauses",
    questions: [
      {
        id: "subjunctive-grade9-m5-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "cuando-and-time-clauses",
        question:
          "Complete this future time clause with **terminar** (*nosotros*): *Cuando _______ el partido, vamos a cenar pizza juntos.*",
        options: ["terminamos", "terminemos", "terminaremos", "terminábamos"],
        answerIndex: 1,
        hints: [
          "Near-future *vamos a cenar* proves the match has NOT finished yet — future *cuando* takes the **present subjunctive**!",
        ],
        explanation:
          "**terminemos** (present subjunctive) is mandatory after *cuando* paired with a near-future main clause (*vamos a cenar*). Students frequently write future *terminaremos* or indicative *terminamos* by translating English 'when we finish' directly.",
      },
      {
        id: "subjunctive-grade9-m5-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cuando-and-time-clauses",
        question:
          "Complete this *cuando* + imperative sentence with **llegar** (*tú*): *Cuando _______ al aeropuerto de Barajas, mándame un mensaje.*",
        options: ["llegas", "llegarás", "lleges", "llegues"],
        answerIndex: 3,
        hints: [
          "An imperative main verb (*mándame*) refers to a future arrival → present subjunctive after *cuando*!",
          "Apply the *-gar → -gu* spelling shift before *-es*.",
        ],
        explanation:
          "**llegues** combines the future-time subjunctive after *cuando* (paired with imperative *mándame*) and the *g → gu* spelling shift. Writing *lleges* omits the *u* and ruins the hard /g/ sound, while *llegarás* misuses the future tense.",
      },
      {
        id: "subjunctive-grade9-m5-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cuando-and-time-clauses",
        question:
          "Complete with **poder** (*yo*): *Tan pronto como _______ ahorrar suficiente dinero, compraré una guitarra eléctrica.*",
        options: ["pueda", "puedo", "podré", "podía"],
        answerIndex: 0,
        hints: [
          "**Tan pronto como** ('just as soon as') behaves identically to *cuando* and *en cuanto*.",
          "Future *compraré* places the saving in the future → present subjunctive of *poder*!",
        ],
        explanation:
          "**pueda** (present subjunctive of *poder*) is required after future *tan pronto como* (*compraré*). Using future *podré* directly after a future time conjunction is the #1 Paper 2 tense-mood trap.",
      },
      {
        id: "subjunctive-grade9-m5-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cuando-and-time-clauses",
        question:
          "Watch the **completed past** time frame! Complete with **sonar** (*él/ella*): *Ayer, en cuanto _______ el despertador, me levanté para ir a correr.*",
        options: ["suene", "sonará", "sonó", "sonara"],
        answerIndex: 2,
        hints: [
          "Check the time clues: *Ayer* ('yesterday') and *me levanté* (completed preterite)!",
          "Time conjunctions (*cuando, en cuanto*) only take the subjunctive for **future** actions — completed past events take the **preterite indicative**.",
        ],
        explanation:
          "**sonó** (preterite indicative) is required because *ayer… me levanté* describes a completed past event. Blindly putting the subjunctive (*suene* or *sonara*) after every *en cuanto* ignores the time-frame test.",
      },
      {
        id: "subjunctive-grade9-m5-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cuando-and-time-clauses",
        question:
          "Watch **past habits** after *cuando*! Complete with **ser** (*yo*): *Cuando yo _______ niño, siempre pasaba agosto en el pueblo de mis abuelos.*",
        options: ["sea", "seré", "fuera", "era"],
        answerIndex: 3,
        hints: [
          "*Siempre pasaba* describes a repeated childhood memory in the past — NOT an unrealised future!",
          "Use the **imperfect indicative** of *ser*.",
        ],
        explanation:
          "**era** (imperfect indicative of *ser*) matches the habitual past background (*siempre pasaba*). Writing subjunctive *sea* or *fuera* after *cuando* here mistakenly applies the future-time rule to a past fact.",
      },
      {
        id: "subjunctive-grade9-m5-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cuando-and-time-clauses",
        question:
          "Complete this future sequence with **acabar** (*él/ella*): *Saldremos a celebrar después de que _______ la ceremonia de entrega de premios.*",
        options: ["acaba", "acabe", "acabará", "acabó"],
        answerIndex: 1,
        hints: [
          "Future *Saldremos* shows the ceremony has not finished yet.",
          "Future **después de que** ('after') requires the **present subjunctive**!",
        ],
        explanation:
          "**acabe** (present subjunctive) follows *después de que* because *saldremos* places the action in the pending future. Students often mistakenly pick indicative *acaba* or future *acabará*.",
      },
      {
        id: "subjunctive-grade9-m5-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cuando-and-time-clauses",
        question:
          "Check the **same-subject** rule! Which sentence accurately translates *'I always warm up before running'*?",
        options: [
          "Siempre caliento antes de correr.",
          "Siempre caliento antes de que corra.",
          "Siempre caliento antes de que corro.",
          "Siempre caliento antes corriendo.",
        ],
        answerIndex: 0,
        hints: [
          "The exact same person (*yo*) both warms up and runs — there is NO change of subject!",
          "Drop *que* and use the shortcut **antes de + infinitive**.",
        ],
        explanation:
          "**Siempre caliento antes de correr** uses *antes de + infinitive* because the subject does not change. Adding *que* (*antes de que corra*) implies a different person running, and *antes de que corro* also breaks the ESCAPA mood rule.",
      },
      {
        id: "subjunctive-grade9-m5-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cuando-and-time-clauses",
        question:
          "Same subject again! Choose the accurate ending for *Entreno cuatro días a la semana _______ mis marcas personales* ('in order to improve my personal bests').",
        options: [
          "para que mejore",
          "para que mejoro",
          "para mejorar",
          "por mejorar",
        ],
        answerIndex: 2,
        hints: [
          "Who trains (*yo*) and who wants to improve those personal bests (*yo*)? Same subject!",
          "Purpose ('in order to') with the same subject uses **para + infinitive** (never *para que* and never *por + inf*!).",
        ],
        explanation:
          "**para mejorar** expresses same-subject purpose ('in order to improve'). Using *para que mejore* wrongly inserts *que* when there is no subject change, while *por mejorar* confuses *por* with forward-purpose *para*.",
      },
      {
        id: "subjunctive-grade9-m5-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cuando-and-time-clauses",
        question:
          "Complete this formal ESCAPA clause with **conocer** (*ellos*): *El ayuntamiento organiza talleres gratuitos a fin de que los vecinos _______ las normas de reciclaje.*",
        options: ["conozcan", "conocen", "conocerán", "conocieron"],
        answerIndex: 0,
        hints: [
          "**A fin de que** is the formal Band-5 equivalent of *para que* ('so that / in order that') and ALWAYS triggers the subjunctive!",
          "Start from present *yo* **conozco** and add *-an* for *los vecinos*.",
        ],
        explanation:
          "**conozcan** (from *yo conozco → conozc- + -an*) is mandatory after *a fin de que*, which belongs to ESCAPA. Failing to recognise *a fin de que* as a purpose trigger leads students into indicative *conocen* or future *conocerán*.",
      },
      {
        id: "subjunctive-grade9-m5-q10",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "cuando-and-time-clauses",
        question:
          "Watch **aunque** with a **known present fact**! Which sentence accurately translates *'Although it is freezing cold today, we are going out for a walk'*?",
        options: [
          "Aunque haría muchísimo frío hoy, salimos a pasear.",
          "Aunque hará muchísimo frío hoy, salimos a pasear.",
          "Aunque hiciera muchísimo frío hoy, salimos a pasear.",
          "Aunque hace muchísimo frío hoy, salimos a pasear.",
        ],
        answerIndex: 3,
        hints: [
          "It IS freezing cold right now (*hoy*) — this is an established fact ('although'), NOT a hypothetical 'even if'!",
          "Factual *aunque* ('although') takes the **indicative**!",
        ],
        explanation:
          "**Aunque hace muchísimo frío hoy, salimos a pasear** uses indicative *hace* because the freezing cold today is a known fact ('although'). Subjunctive *haga* is the usual choice for hypothetical 'even if it should be cold'.",
      },
      {
        id: "subjunctive-grade9-m5-q11",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "si-clauses-and-imperfect-subj",
        question:
          "Complete this Type 1 **real/likely** *si* clause with **estudiar** (*tú*): *Si _______ un poco cada tarde, aprobarás todos los exámenes sin estrés.*",
        options: ["estudies", "estudias", "estudiarás", "estudiarías"],
        answerIndex: 1,
        hints: [
          "Future *aprobarás* signals a Type 1 likely condition: **Si + Present Indicative** (NEVER present subjunctive or future after conditional *si*!).",
        ],
        explanation:
          "**estudias** (present indicative) completes the Type 1 formula *Si + present indicative, + future*. Conditional *si* NEVER takes present subjunctive *estudies* or future *estudiarás*.",
      },
      {
        id: "subjunctive-grade9-m5-q12",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "si-clauses-and-imperfect-subj",
        question:
          "Complete this Type 2 hypothetical sentence with **vivir** (*yo*): *Si yo _______ en Andalucía, aprendería a bailar flamenco.*",
        options: ["viviría", "viva", "viviera", "vivo"],
        answerIndex: 2,
        hints: [
          "Conditional *aprendería* ('I would learn') requires **si + imperfect subjunctive** (*ellos vivieron* − *-ron* + *-ra*).",
        ],
        explanation:
          "**viviera** (imperfect subjunctive from *ellos vivieron*) pairs with conditional *aprendería*. Putting conditional *viviría* right after *si* is one of the deadliest IGCSE grammar traps.",
      },
      {
        id: "subjunctive-grade9-m5-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "si-clauses-and-imperfect-subj",
        question:
          "Build from the irregular *ellos* preterite! Complete with **querer** (*tú*): *Si tú _______ mejorar tu pronunciación, escucharías pódcasts en español todos los días.*",
        options: ["querrías", "quieras", "querieras", "quisieras"],
        answerIndex: 3,
        hints: [
          "Conditional *escucharías* signals Type 2 *si* + **imperfect subjunctive**.",
          "Check the irregular *ellos* preterite of *querer* (**quisieron**), drop *-ron*, and add *-ras*!",
        ],
        explanation:
          "**quisieras** derives mechanically from *ellos quisieron* minus *-ron* + *-ras*. Students who forget the irregular preterite stem invent *querieras*, while *querrías* illegally puts conditional after *si*.",
      },
      {
        id: "subjunctive-grade9-m5-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "si-clauses-and-imperfect-subj",
        question:
          "Complete with the **imperfect subjunctive** of **venir** (*ellos*): *Si tus primos _______ en julio, los llevaríamos a conocer Toledo.*",
        options: ["vinieran", "vendrían", "vengan", "venieran"],
        answerIndex: 0,
        hints: [
          "Main clause *llevaríamos* is conditional → Type 2 *si* clause!",
          "What is the irregular *ellos* preterite of *venir*? **vinieron** → drop *-ron* + *-ran*!",
        ],
        explanation:
          "**vinieran** comes from *ellos vinieron* minus *-ron* + *-ran*. Learners who build from the infinitive write non-existent *venieran*, and *vendrían* breaks the rule banning conditional after *si*.",
      },
      {
        id: "subjunctive-grade9-m5-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "si-clauses-and-imperfect-subj",
        question:
          "Watch *-ir* sandal preterites! Complete with **dormir** (*tú*): *Si _______ más horas entre semana, te concentrarías mejor en clase.*",
        options: ["dormirías", "durmieras", "dormieras", "duermas"],
        answerIndex: 1,
        hints: [
          "Remember the zero-exception rule: ALWAYS build the imperfect subjunctive from **ellos preterite**!",
          "*Ellos* preterite of *dormir* has the *o→u* sandal shift: **durmieron** → drop *-ron* + *-ras*!",
        ],
        explanation:
          "**durmieras** inherits the *o→u* vowel from *ellos durmieron* across ALL six persons of the imperfect subjunctive. Writing *dormieras* misses the 3rd-person preterite shift, and *dormirías* misuses the conditional after *si*.",
      },
      {
        id: "subjunctive-grade9-m5-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "si-clauses-and-imperfect-subj",
        question:
          "Which verb form is a **100% accepted Edexcel alternative** to *tuviera* in *Si tuviera un coche eléctrico, contaminaría menos*?",
        options: ["tendría", "tenga", "tuviese", "tenía"],
        answerIndex: 2,
        hints: [
          "Every imperfect subjunctive in Spanish has a valid **-se** twin alongside the **-ra** set!",
          "Replace *-ra* on *tuviera* with its twin imperfect subjunctive ending.",
        ],
        explanation:
          "**tuviese** is the valid *-se* imperfect subjunctive twin of *tuviera* (both are 100% accepted in Edexcel 4SP1). *tendría* (conditional), *tenga* (present subjunctive), and *tenía* (imperfect indicative) are all ungrammatical here.",
      },
      {
        id: "subjunctive-grade9-m5-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "si-clauses-and-imperfect-subj",
        question:
          "Check the *nosotros* accent in the imperfect subjunctive! Complete with **hablar** (*nosotros*): *Si nosotros _______ tres idiomas, encontraríamos trabajo en el extranjero fácilmente.*",
        options: ["habláramos", "hablaramos", "hablaríamos", "hablemos"],
        answerIndex: 0,
        hints: [
          "*Ellos hablaron* minus *-ron* + *-ramos* gives the *nosotros* imperfect subjunctive.",
          "Every *nosotros* imperfect subjunctive requires a written accent on the vowel right before *-ramos*!",
        ],
        explanation:
          "**habláramos** carries the mandatory written accent on the *á* before *-ramos*. Omitting the accent (*hablaramos*) loses accuracy marks, while *hablaríamos* wrongly places a conditional after *si*.",
      },
      {
        id: "subjunctive-grade9-m5-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "si-clauses-and-imperfect-subj",
        question:
          "Complete this counterfactual **como si** ('as if') idiom with **ser**: *Aquel turista gasta dinero como si _______ millonario.*",
        options: ["es", "sea", "sería", "fuera"],
        answerIndex: 3,
        hints: [
          "**Como si** ('as if') ALWAYS describes an unreal comparison — even when the first verb (*gasta*) is in the present tense!",
          "**Como si** invariably takes the **imperfect subjunctive**.",
        ],
        explanation:
          "**fuera** (imperfect subjunctive of *ser*) is mandatory after *como si*. Students frequently fall into the trap of matching present *gasta* with present subjunctive *sea* or present indicative *es*.",
      },
      {
        id: "subjunctive-grade9-m5-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "si-clauses-and-imperfect-subj",
        question:
          "Watch **past sequence of tenses**! Complete with **entrenar** (*yo*): *El año pasado mis entrenadores querían que yo _______ seis días a la semana.*",
        options: ["entreno", "entrenaría", "entrenara", "entrené"],
        answerIndex: 2,
        hints: [
          "*Querían que* is a WEIRDO wish trigger already set in the **past** (*El año pasado*).",
          "When a WEIRDO trigger is in the past, the subordinate clause shifts to the **imperfect subjunctive**!",
        ],
        explanation:
          "**entrenara** (imperfect subjunctive) matches the past WEIRDO trigger *querían que*. Choosing preterite indicative *entrené* ignores the WEIRDO subjunctive rule, and *entrenaría* confuses conditional with subjunctive.",
      },
      {
        id: "subjunctive-grade9-m5-q20",
        kind: "mcq",
        difficulty: "core",
        guideRef: "si-clauses-and-imperfect-subj",
        question:
          "What does the polite imperfect subjunctive **quisiera** mean in *«Buenas tardes, quisiera reservar una habitación doble para dos noches»*?",
        options: [
          "Good afternoon, I wanted to cancel a double room for two nights.",
          "Good afternoon, I would like to book a double room for two nights.",
          "Good afternoon, I tried to reserve a double room for two nights.",
          "Good afternoon, I will ask to share a double room for two nights.",
        ],
        answerIndex: 1,
        hints: [
          "*Quisiera* is the imperfect subjunctive of *querer*, used in Spanish as an extra-polite alternative to *quiero* in shops, hotels, and restaurants!",
          "Translate *reservar una habitación doble* carefully.",
        ],
        explanation:
          "**Good afternoon, I would like to book a double room for two nights** captures the polite softening function of **quisiera** (used like 'I would like' in polite requests). Translating *quisiera* as past 'I wanted' or 'I tried' misreads this polite idiom.",
      },
    ],
  },
  {
    id: "subjunctive-grade9-m6",
    title: "MCQ Paper 6 — Por vs Para, Confusable Verbs, Double Pronouns & Grade-9 Synthesis",
    questions: [
      {
        id: "subjunctive-grade9-m6-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "pronouns-por-para-ser-estar",
        question:
          "Choose the accurate pair of prepositions: *_______ mí, comprar un regalo artesanal _______ mi abuela fue una gran idea.*",
        options: ["Para … para", "Por … para", "Para … por", "Por … por"],
        answerIndex: 0,
        hints: [
          "BOTH personal opinion ('in my opinion') and recipient ('for my grandmother') are forward-target uses of **para**!",
        ],
        explanation:
          "**Para … para** is right because personal viewpoint (*para mí*) and recipient (*para mi abuela*) both take **para**. Students often wrongly use *por* in one half thinking they cannot repeat the same preposition twice.",
      },
      {
        id: "subjunctive-grade9-m6-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "pronouns-por-para-ser-estar",
        question:
          "Choose the accurate pair of prepositions: *Nos encanta pasear _______ el casco antiguo de Salamanca _______ la tarde.*",
        options: ["para … por", "por … para", "por … por", "para … para"],
        answerIndex: 2,
        hints: [
          "Movement **through/around** an area (*el casco antiguo*) and **time of day** (*la tarde*) both belong to **por**!",
        ],
        explanation:
          "**por … por** is accurate because strolling *through/around* a neighbourhood (*pasear por*) and general time of day (*por la tarde*) both require **por**. Using *para* before *la tarde* would mean a strict deadline rather than 'in the afternoon'.",
      },
      {
        id: "subjunctive-grade9-m6-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "pronouns-por-para-ser-estar",
        question:
          "Contrast backward **cause** with forward **purpose**: *Cancelaron el concierto al aire libre _______ la tormenta y entramos en un café _______ secarnos.*",
        options: ["para … por", "por … para", "por … por", "para … para"],
        answerIndex: 1,
        hints: [
          "The storm was the **cause/reason** behind the cancellation.",
          "Drying off (*secarnos*) was the forward **purpose** ('in order to dry off') for entering the café.",
        ],
        explanation:
          "**por … para**: *por la tormenta* names the backward cause ('because of the storm'), whereas *para secarnos* expresses forward purpose (*para + infinitive* = 'in order to'). Swapping them reverses cause and goal.",
      },
      {
        id: "subjunctive-grade9-m6-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "pronouns-por-para-ser-estar",
        question:
          "Complete BOTH idioms accurately ('At last… by email'): *_______ me llegó la confirmación de la beca _______ correo electrónico.*",
        options: [
          "Para fin … para",
          "Por fin … para",
          "Para siempre … por",
          "Por fin … por",
        ],
        answerIndex: 3,
        hints: [
          "'At last / finally' is the fixed idiom **por fin** (never *para fin*!).",
          "Means of communication ('by email / by phone') also uses **por**.",
        ],
        explanation:
          "**Por fin … por** combines the fixed idiom *por fin* ('at last') with *por correo electrónico* (means of communication). Writing *para fin* or *para correo* misapplies *para* to fixed *por* expressions, while *para siempre* means 'forever'.",
      },
      {
        id: "subjunctive-grade9-m6-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "pronouns-por-para-ser-estar",
        question:
          "Watch zero-preposition verbs! Which sentence accurately translates *'I asked for help and then I paid for the dinner'*?",
        options: [
          "Pedí por ayuda y luego pagué para la cena.",
          "Pedí para ayuda y luego pagué por la cena.",
          "Pedí ayuda y luego pagué la cena.",
          "Pregunté ayuda y luego pagué la cena.",
        ],
        answerIndex: 2,
        hints: [
          "**Pedir** ('to ask for') and **pagar + direct item** ('to pay for the bill/dinner') already contain 'for' inside the verb!",
          "Remember also the contrast between *pedir* (requesting something) and *preguntar* (asking a question).",
        ],
        explanation:
          "**Pedí ayuda y luego pagué la cena** omits *por/para* after both *pedir* and *pagar* + direct item (*pagar por* also exists, e.g. *pagué 20 € por la cena*, but *pedir por* and *pagar para* do not). Adding *por/para* translates English 'for' literally, and *preguntar* cannot mean 'to request'.",
      },
      {
        id: "subjunctive-grade9-m6-q06",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "pronouns-por-para-ser-estar",
        question:
          "Contrast **ser** (DOCTOR) and **estar** (PLACE): *Granada _______ en el sur de España y la Alhambra _______ famosa en todo el mundo.*",
        options: ["está … es", "es … está", "está … está", "es … es"],
        answerIndex: 0,
        hints: [
          "Geographical location of cities/buildings ALWAYS uses **estar** (even though a city never moves!), while a defining characteristic (*famosa*) uses **ser**.",
        ],
        explanation:
          "**está … es**: physical/geographical location always takes **estar** (*Granada está en el sur*), whereas an inherent description/characteristic takes **ser** (*es famosa*). Many students mistakenly write *es en el sur* thinking cities are 'permanent'.",
      },
      {
        id: "subjunctive-grade9-m6-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "pronouns-por-para-ser-estar",
        question:
          "Choose the accurate pair of **ser / estar**: *El gazpacho _______ muy sano, pero esta sopa de verduras _______ demasiado fría hoy.*",
        options: ["está … es", "es … es", "está … está", "es … está"],
        answerIndex: 3,
        hints: [
          "Being healthy (*sano*) is an inherent characteristic of gazpacho → DOCTOR (**ser**).",
          "This particular bowl of soup being cold today (*fría hoy*) is a temporary physical condition → PLACE (**estar**).",
        ],
        explanation:
          "**es … está** contrasts a defining characteristic (*el gazpacho es sano*) with a temporary state/condition (*esta sopa está fría hoy*). Using *es fría* would describe an inherently cold food rather than soup that has cooled down.",
      },
      {
        id: "subjunctive-grade9-m6-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "pronouns-por-para-ser-estar",
        question:
          "Watch adjectives that change meaning with **ser** vs **estar**! What does *Mi compañero **está** malo hoy y se quedó en casa, pero su madre le hizo una sopa que **está** riquísima* mean?",
        options: [
          "My classmate is badly behaved today and stayed at home, but his mother made him a very expensive soup.",
          "My classmate is ill today and stayed at home, but his mother made him a soup that tastes delicious.",
          "My classmate is ill today and stayed at home, but his mother made him a soup that is cold and salty.",
          "My classmate is badly behaved today and stayed at home, but his mother made him a soup that tastes delicious.",
        ],
        answerIndex: 1,
        hints: [
          "Contrast *ser malo* ('to be bad/naughty') with **estar malo** ('to be ill/unwell').",
          "Contrast *ser rico* ('to be wealthy') with **estar rico / riquísimo** with food ('to taste delicious')!",
        ],
        explanation:
          "**My classmate is ill today and stayed at home, but his mother made him a soup that tastes delicious**: *estar malo* means 'to be ill' (not naughty, which is *ser malo*) and *estar rico/riquísimo* for food means 'to taste delicious' (not wealthy/expensive).",
      },
      {
        id: "subjunctive-grade9-m6-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "pronouns-por-para-ser-estar",
        question:
          "Check **saber vs conocer** AND **personal a**! Which question accurately translates *'Do you know my Spanish teacher?'* (*tú*)?",
        options: [
          "¿Sabes mi profesora de español?",
          "¿Sabes a mi profesora de español?",
          "¿Conoces mi profesora de español?",
          "¿Conoces a mi profesora de español?",
        ],
        answerIndex: 3,
        hints: [
          "Being acquainted with a **person** ALWAYS uses **conocer** (never *saber*!).",
          "Whenever the direct object is a specific person, Spanish requires **personal a** right before them.",
        ],
        explanation:
          "**¿Conoces a mi profesora de español?** uses *conocer* for knowing people AND includes mandatory personal *a*. Dropping personal *a* (*¿Conoces mi profesora?*) is a very common accuracy error, while *saber* is only for facts or skills.",
      },
      {
        id: "subjunctive-grade9-m6-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "pronouns-por-para-ser-estar",
        question:
          "Complete this polite station enquiry with **saber** or **conocer** (*usted*): *Perdone, ¿_______ usted a qué hora sale el último autobús para Segovia?*",
        options: ["conoce", "conozca", "sabe", "sepa"],
        answerIndex: 2,
        hints: [
          "Asking for a piece of **factual information** (*a qué hora sale…*) uses **saber**, NOT *conocer*!",
          "This is a straightforward direct question (indicative mood, *usted*).",
        ],
        explanation:
          "**sabe** (present indicative of *saber* for *usted*) is required for knowing facts or information (*a qué hora sale…*). Using *conoce* confuses familiarity with places/people with factual knowledge, and there is no subjunctive trigger here.",
      },
      {
        id: "subjunctive-grade9-m6-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "pronouns-por-para-ser-estar",
        question:
          "Choose the accurate verb: *El turista se acercó a la recepcionista y le _______ dónde estaba la farmacia más cercana.*",
        options: ["preguntó", "pidió", "buscó", "supo"],
        answerIndex: 0,
        hints: [
          "Did the tourist request a physical object or ask a **question** (*dónde estaba…*)?",
          "Asking a question ALWAYS uses **preguntar**!",
        ],
        explanation:
          "**preguntó** (preterite of *preguntar*) is required for asking a question (*dónde estaba…*). Students frequently confuse *preguntar* ('to ask a question') with *pedir* ('to ask for / request an item').",
      },
      {
        id: "subjunctive-grade9-m6-q12",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "pronouns-por-para-ser-estar",
        question:
          "Apply **ID order**! Replace *el ejercicio* and *a mí* with double object pronouns: *La profesora me explicó el ejercicio a mí → La profesora _______ explicó.*",
        options: ["lo me", "me lo", "se lo", "me la"],
        answerIndex: 1,
        hints: [
          "Indirect (**me**) ALWAYS comes BEFORE direct (**lo** for masculine singular *el ejercicio*) — and *me* never mutates to *se*!",
        ],
        explanation:
          "**me lo** follows ID order (Indirect *me* + masculine singular Direct *lo*). Reversing them to *lo me* copies English word order ('it to me'), and *se lo* is only for 3rd-person indirect *le/les*.",
      },
      {
        id: "subjunctive-grade9-m6-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "pronouns-por-para-ser-estar",
        question:
          "Replace *los billetes de tren* and *para nosotros* with double object pronouns: *Nuestro tío compró los billetes de tren para nosotros y _______ entregó en la estación.*",
        options: ["los nos", "se los", "nos los", "nos las"],
        answerIndex: 2,
        hints: [
          "Put indirect *a/para nosotros* (**nos**) before direct *los billetes* (**los**, masculine plural).",
          "Does **nos** mutate to *se*? NO — only *le* and *les* mutate to *se*!",
        ],
        explanation:
          "**nos los** places indirect *nos* before masculine plural direct *los* (*los billetes*). Writing *se los* wrongly mutates *nos* (only *le/les* change to *se*), while *los nos* breaks ID order.",
      },
      {
        id: "subjunctive-grade9-m6-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "pronouns-por-para-ser-estar",
        question:
          "Apply BOTH the Double-L mutation AND gender agreement! Replace *la verdad* and *a sus padres*: *Carlos no quería ocultar la verdad a sus padres, así que _______ dijo inmediatamente.*",
        options: ["les la", "se lo", "la se", "se la"],
        answerIndex: 3,
        hints: [
          "Indirect *a sus padres* (*les*) mutates to **se** before a 3rd-person direct pronoun.",
          "Match the direct pronoun to feminine singular **la verdad** (**la**)!",
        ],
        explanation:
          "**se la** turns *les* into **se** before feminine singular **la** (*la verdad*). Leaving *les la* breaks the Double-L rule, and writing *se lo* mistakenly agrees with masculine *padres* instead of feminine *la verdad*.",
      },
      {
        id: "subjunctive-grade9-m6-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "pronouns-por-para-ser-estar",
        question:
          "Watch affirmative commands + double pronouns + accents! Which single word accurately translates *'Tell it (el secreto) to her!'* (*tú* affirmative command of *decir*: *di + le + lo*)?",
        options: ["¡Díselo!", "¡Diselo!", "¡Dílelo!", "¡Selo di!"],
        answerIndex: 0,
        hints: [
          "With an **affirmative** command, attach both pronouns to the end in ID order and mutate *le + lo → se lo*!",
          "Count back three syllables (*DÍ-se-lo*): add a written accent on **í** so the stress stays on *di*!",
        ],
        explanation:
          "**¡Díselo!** attaches mutated *se + lo* to affirmative *tú* command *di* and adds the written accent on *í* to keep stress on the command stem. *¡Diselo!* misses the required accent, *¡Dílelo!* forgets *le → se*, and placing pronouns before an affirmative command (*¡Selo di!*) is ungrammatical.",
      },
      {
        id: "subjunctive-grade9-m6-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "pronouns-por-para-ser-estar",
        question:
          "Attach BOTH pronouns (*a ti* + *la carta*) onto the gerund in *Estoy _______ ahora mismo* (*escribiendo + te + la*):",
        options: [
          "escribiendotela",
          "escribiéndotela",
          "escribiéndolate",
          "escribiéndosela",
        ],
        answerIndex: 1,
        hints: [
          "Attach Indirect (**te**) then feminine singular Direct (**la**) onto *escribiendo*.",
          "Place a written accent on the originally stressed vowel **é** (*es-cri-BIÉN-do-te-la*)!",
        ],
        explanation:
          "**escribiéndotela** combines *escribiendo + te + la* in ID order with the mandatory written accent on *é* to preserve the original stress of *escribiendo*. Omitting the accent (*escribiendotela*) or reversing the pronouns (*escribiéndolate*) loses marks.",
      },
      {
        id: "subjunctive-grade9-m6-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "pronouns-por-para-ser-estar",
        question:
          "Choose the accurate high-tariff connector before a noun phrase: *_______ las fuertes lluvias de ayer, celebramos el partido benéfico en el pabellón cubierto.*",
        options: [
          "Por consiguiente",
          "Por lo tanto",
          "Dado que",
          "A pesar de",
        ],
        answerIndex: 3,
        hints: [
          "Holding the match indoors happened **in spite of** the heavy rain — AND notice it is followed directly by a noun (*las fuertes lluvias*), not a conjugated verb!",
          "Pick the concession connector meaning **'Despite / In spite of'**.",
        ],
        explanation:
          "**A pesar de** ('Despite / In spite of') links directly to a noun phrase (*las fuertes lluvias*) to express concession. *Por consiguiente* and *por lo tanto* mean 'therefore', while *dado que* ('since/given that') requires a full conjugated clause.",
      },
      {
        id: "subjunctive-grade9-m6-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "pronouns-por-para-ser-estar",
        question:
          "Complete BOTH high-value Paper 2 idioms ('I realised that it is worth…'): *Me _______ de que _______ la pena dedicar veinte minutos diarios a repasar el vocabulario.*",
        options: [
          "di cuenta … vale",
          "hice cuenta … cuesta",
          "tuve cuenta … vale",
          "di cuenta … valga",
        ],
        answerIndex: 0,
        hints: [
          "'To realise' is the reflexive idiom **darse cuenta de** (preterite *yo*: *me di cuenta de*).",
          "Affirmative *me di cuenta de que* declares a discovered fact → **indicative** (*vale la pena*, 'it is worth it')!",
        ],
        explanation:
          "**di cuenta … vale** nails both idioms: *darse cuenta de* ('to realise', using *dar*, never *hacer* or *tener*) + indicative *vale la pena* ('it is worth it') because realising a truth declares certainty rather than doubt (*valga*).",
      },
      {
        id: "subjunctive-grade9-m6-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "si-clauses-and-imperfect-subj",
        question:
          "Proof-read like an Edexcel senior examiner! Which sentence is the **ONLY 100% grammatically accurate** Grade-9 Area D statement?",
        options: [
          "Si habría menos contaminación, las ciudades serían más saludables y la gente viviría mejor.",
          "Es imprescindible que el gobierno invierte en trenes rápidos para que viajamos por toda España.",
          "Es imprescindible que el gobierno invierta en trenes rápidos para que viajemos por toda España.",
          "Es imprescindible que el gobierno invierta en trenes rápidos para viajaríamos por toda España.",
        ],
        answerIndex: 2,
        hints: [
          "Test EVERY clause for fatal Grade-9 traps: conditional after *si* (*si habría*), indicative after *es imprescindible que* / *para que*, or conjugated verbs after bare *para*!",
          "Check BOTH *invertir* (*invierta*) and *viajar* (*viajemos*) in the present subjunctive.",
        ],
        explanation:
          "**Es imprescindible que el gobierno invierta en trenes rápidos para que viajemos por toda España** accurately applies the present subjunctive after BOTH *es imprescindible que* (*invierta*) and *para que* (*viajemos*), plus *por* for travelling around Spain. *Si habría* breaks the *si*-clause rule, *invierte / viajamos* are indicative, and *para viajaríamos* mixes *para* with a conditional.",
      },
      {
        id: "subjunctive-grade9-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "cuando-and-time-clauses",
        question:
          "**Reading & Grammar Inference (Area E — Sport & Wellbeing):**\n\n> *«A pesar de que antes entrenaba poco, ahora corro cuatro veces por semana para mantenerme en forma. En cuanto cumpla dieciocho años participaré en una media maratón, a menos que tenga alguna lesión. Si pudiera entrenar con un club profesional, lo haría sin dudarlo.»* — **Sofía**\n\nWhich statement is **accurately supported** by Sofía's comment?",
        options: [
          "She has already completed a half-marathon with a professional club since turning eighteen earlier this year.",
          "She intends to run a half-marathon once she turns eighteen unless injured, and would train with a professional club if she could.",
          "She still trains very little each week because she fears that running regularly causes serious sports injuries.",
          "She is currently training four times a week with a professional club even though she is recovering from an injury.",
        ],
        answerIndex: 1,
        hints: [
          "Decode the three Grade-9 structures: *En cuanto cumpla dieciocho años participaré* (future plan!), *a menos que tenga alguna lesión* ('unless I have an injury'), and *Si pudiera… lo haría* (hypothetical!).",
          "Check whether she has already turned eighteen or currently belongs to a professional club.",
        ],
        explanation:
          "**She intends to run a half-marathon once she turns eighteen unless injured, and would train with a professional club if she could** accurately decodes future *en cuanto cumpla… participaré*, *a menos que tenga* ('unless'), and hypothetical *si pudiera… lo haría*. Distractors misread the future-time subjunctive clause as a completed past event or ignore *a menos que* and *si pudiera*.",
      },
    ],
  },
];
