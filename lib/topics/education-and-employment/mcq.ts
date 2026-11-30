import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  {
    id: "education-and-employment-m1",
    title: "Paper 1 — School Life, Facilities & Rules (Core → Advanced)",
    questions: [
      {
        id: "education-and-employment-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "school-life-and-facilities",
        question:
          "Which sentence accurately says **'I hope to pass all my exams in June'** in Spanish?",
        options: [
          "Espero aprobar todos mis exámenes en junio.",
          "Espero suspender todos mis exámenes en junio.",
          "Espero pasar a todos mis exámenes en junio.",
          "Espero asistir todos mis exámenes en junio.",
        ],
        answerIndex: 0,
        hints: [
          "Watch out for the false friend *pasar*: Spanish uses a specific *-ar* verb (*o → ue*) for passing an exam.",
          "*Suspender* means to fail, whereas *aprobar* means to pass.",
        ],
        explanation:
          "**Espero aprobar todos mis exámenes en junio** is correct: **aprobar** means 'to pass (an exam)', whereas *suspender* means 'to fail', *pasar* is an Anglicism here, and *asistir* requires *a* and means 'to attend'.",
      },
      {
        id: "education-and-employment-m1-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "school-life-and-facilities",
        question:
          "Complete the sentence: *Todas las tardes voy a _______ del instituto para pedir prestada una novela y repasar en silencio.*",
        options: [
          "la librería",
          "la biblioteca",
          "la carpeta",
          "la asignatura",
        ],
        answerIndex: 1,
        hints: [
          "You are borrowing (*pedir prestada*) a novel at school, not buying one in a shop.",
          "Mind the false friend between *la librería* (bookshop) and the word for library.",
        ],
        explanation:
          "**la biblioteca** means 'the library' (where you borrow books and study quietly). *La librería* is a classic false friend meaning 'bookshop', *la carpeta* means 'folder', and *la asignatura* means 'school subject'.",
      },
      {
        id: "education-and-employment-m1-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-life-and-facilities",
        question:
          "Choose the grammatically accurate superlative for: **'Chemistry is the hardest subject in my school.'**",
        options: [
          "La química es la asignatura la más difícil de mi instituto.",
          "La química es la asignatura más difícil que mi instituto.",
          "La química es la asignatura más difícil de mi instituto.",
          "La química es más difícil asignatura de mi instituto.",
        ],
        answerIndex: 2,
        hints: [
          "In a Spanish superlative, the noun comes before *más + adjective*: *la asignatura más difícil*.",
          "How does Spanish translate 'in' after a superlative — *en*, *que*, or *de*?",
        ],
        explanation:
          "**La química es la asignatura más difícil de mi instituto** is right: Spanish places *más difícil* after *la asignatura* and uses **de** (never *que*, and with only one article before the noun) for 'in' after a superlative.",
      },
      {
        id: "education-and-employment-m1-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-life-and-facilities",
        question:
          "Complete the sentence accurately: *A Lucía _______ muchísimo las ciencias porque hace experimentos en el laboratorio.*",
        options: [
          "le gusta",
          "se gustan",
          "les gusta",
          "le encantan",
        ],
        answerIndex: 3,
        hints: [
          "With *gustar / encantar*, the verb agrees with the thing liked (*las ciencias* — plural!), while the indirect object pronoun matches Lucía (singular).",
          "Singular person = *le*; plural subject *las ciencias* = *-an*.",
        ],
        explanation:
          "**le encantan** is correct: *le* refers to one person (*a Lucía*), while plural *encantan* agrees with the plural grammatical subject *las ciencias*. *Le gusta* fails plural agreement, *les* would mean 'to them', and *se gustan* is reflexive.",
      },
      {
        id: "education-and-employment-m1-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-life-and-facilities",
        question:
          "Which phrase correctly completes: *En mi colegio tenemos _______ con pizarras interactivas*?",
        options: [
          "un aula muy espaciosa",
          "una aula muy espacioso",
          "un aula muy espacioso",
          "el aulas muy espaciosas",
        ],
        answerIndex: 0,
        hints: [
          "*Aula* starts with a stressed /a/ sound, so singular *la/una* switches to *el/un* immediately in front of it.",
          "However, *aula* is still a **feminine** noun — what ending must the adjective *espacioso/a* take?",
        ],
        explanation:
          "**un aula muy espaciosa** is correct: feminine nouns beginning with stressed *a-* (*aula, agua*) take *el/un* right before the singular noun to avoid a vowel clash, while any modifying adjective stays feminine (*espaciosa*).",
      },
      {
        id: "education-and-employment-m1-q06",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "school-life-and-facilities",
        question:
          "Complete the sentence: *Todos los días _______ un instituto mixto en las afueras de la ciudad.*",
        options: [
          "asisto en",
          "asisto a",
          "atiendo a",
          "asisto",
        ],
        answerIndex: 1,
        hints: [
          "'To attend' a school or lesson uses *asistir*, whereas *atender* means to serve customers.",
          "Which preposition is mandatory after *asistir* when it means 'to attend'?",
        ],
        explanation:
          "**asisto a** is correct: **asistir a** ('to attend') ALWAYS takes the preposition **a** (*asisto a un instituto*). Bare *asisto* without *a* is ungrammatical, *asisto en* uses the wrong preposition, and *atiendo a* means 'I serve / attend to'.",
      },
      {
        id: "education-and-employment-m1-q07",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "school-rules-and-pressure",
        question:
          "Choose the grammatically correct school rule: **'Chewing gum in class is forbidden.'**",
        options: [
          "Está prohibido para comer chicle en clase.",
          "Está prohibido comiendo chicle en clase.",
          "Está prohibido comer chicle en clase.",
          "Está prohibido que comer chicle en clase.",
        ],
        answerIndex: 2,
        hints: [
          "Never translate an English *-ing* verbal noun ('chewing') with a Spanish *-ndo* gerund.",
          "Impersonal rule expressions like *está prohibido* take the bare infinitive with no preposition.",
        ],
        explanation:
          "**Está prohibido comer chicle en clase** is correct: impersonal obligation and prohibition phrases (*está prohibido, no se permite, se debe, hay que*) are followed directly by the **bare infinitive** — never *para*, *que + infinitive*, or a gerund.",
      },
      {
        id: "education-and-employment-m1-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-rules-and-pressure",
        question:
          "Complete the sentence with the correct verb form: *En nuestro instituto no _______ pendientes largos ni joyas caras.*",
        options: [
          "se permite",
          "se permiten",
          "permite",
          "hay que permitir",
        ],
        answerIndex: 1,
        hints: [
          "Look at the noun following the gap: *pendientes largos ni joyas caras* is **plural**.",
          "In a passive *se* rule (*no se permite / no se permiten*), the verb agrees in number with the noun permitted or banned!",
        ],
        explanation:
          "**se permiten** is correct because the grammatical subject (*pendientes largos ni joyas caras*) is plural. Singular *se permite* is used before an infinitive (*no se permite llevar joyas*) or a singular noun.",
      },
      {
        id: "education-and-employment-m1-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-rules-and-pressure",
        question:
          "Complete the complaint: *Me parece totalmente injusto que los profesores nos _______ tantos deberes cada fin de semana.*",
        options: [
          "mandan",
          "mandar",
          "mandarán",
          "manden",
        ],
        answerIndex: 3,
        hints: [
          "Spot the trigger *Me parece totalmente injusto que…* + a new subject (*los profesores*).",
          "Value judgements with *que* trigger the **present subjunctive** of *mandar* (*ellos*).",
        ],
        explanation:
          "**manden** (3rd person plural present subjunctive of *mandar*) is required after the WEIRDO value-judgement trigger *me parece injusto que*. *Mandan* is indicative, *mandar* is an unconjugated infinitive, and *mandarán* is simple future.",
      },
      {
        id: "education-and-employment-m1-q10",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "school-rules-and-pressure",
        question:
          "Complete the Grade-9 hypothetical sentence: *Si yo _______ la directora de mi colegio, eliminaría la corbata en verano.*",
        options: [
          "fuera",
          "sería",
          "soy",
          "sea",
        ],
        answerIndex: 0,
        hints: [
          "Look at the main clause: *eliminaría* is in the **conditional** ('would abolish').",
          "In a hypothetical Type-2 *si* clause, NEVER put the conditional or present subjunctive after *si*!",
          "Use the **imperfect subjunctive** of *ser* (*yo*).",
        ],
        explanation:
          "**fuera** (imperfect subjunctive of *ser*) pairs with the conditional *eliminaría* in *Si fuera la directora, eliminaría…*. Spanish NEVER allows conditional (*sería*) or present subjunctive (*sea*) directly after *si*, and *soy* would require indicative future/present.",
      },
      {
        id: "education-and-employment-m1-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-life-and-facilities",
        question:
          "Read the extract: *«Aunque se me da bastante bien el dibujo, prefiero la informática porque es más práctica que la historia.»* Which statement is true?",
        options: [
          "The speaker is bad at art.",
          "The speaker finds history more practical than computing.",
          "The speaker is fairly good at art, yet prefers computing.",
          "The speaker thinks art and computing are equally practical.",
        ],
        answerIndex: 2,
        hints: [
          "*Se me da bastante bien* is an idiom for ability/aptitude.",
          "*Aunque* means 'although', contrasting art with the speaker's preference for computing (*la informática*).",
        ],
        explanation:
          "*Se me da bastante bien el dibujo* means 'I am fairly good at art', and *prefiero la informática porque es más práctica que la historia* means 'I prefer computing because it is more practical than history'.",
      },
      {
        id: "education-and-employment-m1-q12",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "school-rules-and-pressure",
        question:
          "What does the Spanish school idiom **hacer novillos** mean?",
        options: [
          "to do extra homework",
          "to bully younger pupils",
          "to revise for mock exams",
          "to skip school / play truant",
        ],
        answerIndex: 3,
        hints: [
          "It is a serious breach of school attendance rules (*las normas de asistencia*).",
          "Compare *faltar a clase sin permiso*.",
        ],
        explanation:
          "**hacer novillos** is the classic idiomatic expression for playing truant / skipping lessons without permission. Bullying is *el acoso escolar*, revising is *repasar*, and doing homework is *hacer los deberes*.",
      },
      {
        id: "education-and-employment-m1-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "post-16-and-university",
        question:
          "Choose the correct form to complete: *El año que viene quiero seguir _______ ciencias porque me apasiona la biología.*",
        options: [
          "estudiar",
          "estudiando",
          "estudio",
          "estudiado",
        ],
        answerIndex: 1,
        hints: [
          "How does Spanish express 'to keep on / carry on doing something' with *seguir*?",
          "*Seguir* (and *continuar*) takes the **gerund** (*-ando / -iendo*), never the infinitive!",
        ],
        explanation:
          "**estudiando** is correct: **seguir + gerund** (*seguir estudiando*) means 'to continue / carry on studying'. *Seguir estudiar* is an English calque, *estudio* is finite present, and *estudiado* is the past participle.",
      },
      {
        id: "education-and-employment-m1-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "part-time-jobs-and-work-experience",
        question:
          "Complete the sentence: *Los sábados trabajo _______ camarero en una cafetería para ahorrar dinero.*",
        options: [
          "de",
          "por un",
          "como un",
          "a",
        ],
        answerIndex: 0,
        hints: [
          "Spanish uses a two-letter preposition after *trabajar* before an unmodified job title.",
          "Remember: drop *un/una* before the job noun!",
        ],
        explanation:
          "**de** is the idiomatic Spanish choice in **trabajar de camarero** ('to work as a waiter'), with NO indefinite article *un*. *Como un camarero* literally means 'like a waiter' (simile) rather than holding the job!",
      },
      {
        id: "education-and-employment-m1-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "careers-and-interviews",
        question:
          "Which sentence about career ambitions is 100% grammatically accurate?",
        options: [
          "Mi hermana mayor quiere ser una ingeniera.",
          "Mi hermana mayor quiere ser un ingeniero.",
          "Mi hermana mayor quiere ser ingeniera.",
          "Mi hermana mayor quiere estar ingeniera.",
        ],
        answerIndex: 2,
        hints: [
          "Professions take **ser** (never *estar*), and match the gender of *mi hermana*.",
          "Do we include *una* before an unmodified profession after *ser*?",
        ],
        explanation:
          "**Mi hermana mayor quiere ser ingeniera** is right: professions take **ser**, agree in gender (*ingeniera*), and omit *un/una* when unmodified.",
      },
      {
        id: "education-and-employment-m1-q16",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "school-life-and-facilities",
        question:
          "Complete the high-scoring school facilities phrase: *Mi instituto _______ instalaciones de primera clase, como laboratorios modernos y un gimnasio.*",
        options: [
          "cuenta a",
          "cuenta de",
          "cuenta en",
          "cuenta con",
        ],
        answerIndex: 3,
        hints: [
          "The Grade-9 verb phrase meaning 'to boast / to have (facilities)' is *contar + preposition*.",
          "Think of English 'to count **with**' (*contar ___*).",
        ],
        explanation:
          "**cuenta con** (*contar con* = 'to boast / have') always takes the preposition **con**. A common trap is confusing *contar con* with *disponer de* and writing *cuenta de*, or inserting *en* / *a*.",
      },
      {
        id: "education-and-employment-m1-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-life-and-facilities",
        question:
          "Choose the accurate aptitude idiom to complete: *Aunque la física es exigente, a mí _______ los idiomas extranjeros.*",
        options: [
          "se me dan muy bien",
          "se me da muy bien",
          "me dan muy bien",
          "se nos da muy bien",
        ],
        answerIndex: 0,
        hints: [
          "Check the grammatical subject following the gap: *los idiomas extranjeros* is **plural**.",
          "Remember the full reflexive idiom for 'I am good at…': *se me da / se me dan bien*.",
        ],
        explanation:
          "**se me dan muy bien** is correct because *los idiomas extranjeros* is plural (pulling the verb to **dan**) and *se me* is required for 'I am good at'. Students often fall into the trap of leaving singular *se me da* before a plural subject or dropping *se*.",
      },
      {
        id: "education-and-employment-m1-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-rules-and-pressure",
        question:
          "Which Spanish sentence accurately translates **'Running in the corridors is forbidden'**?",
        options: [
          "Está prohibido corriendo en los pasillos.",
          "Está prohibido correr en los pasillos.",
          "Está prohibido que correr en los pasillos.",
          "Está prohibido para correr en los pasillos.",
        ],
        answerIndex: 1,
        hints: [
          "Spanish never uses the *-ndo* gerund as a verbal noun for English '-ing' actions.",
          "Impersonal rule phrases like *está prohibido* take the bare infinitive directly.",
        ],
        explanation:
          "**Está prohibido correr en los pasillos** uses the **bare infinitive** *correr* directly as a verbal noun. A classic English-speaker trap is translating 'running' as gerund *corriendo* or inserting *para* / *que* before the infinitive.",
      },
      {
        id: "education-and-employment-m1-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-life-and-facilities",
        question:
          "A Year 11 student writes: *«Después del bachillerato quiero ir al colegio para estudiar medicina».* Why does **el colegio** lose a communication mark here?",
        options: [
          "Because el colegio is a feminine noun that should take la.",
          "Because el colegio means a bookshop rather than a place of study.",
          "Because el colegio only refers to sports facilities and playing fields.",
          "Because el colegio means a primary or private school, never university.",
        ],
        answerIndex: 3,
        hints: [
          "Think of the C-A-L-A false-friend list (*Colegio · Asistir a · Librería · Aprobar*).",
          "What word MUST you use in Spanish when talking about going to university at age 18?",
        ],
        explanation:
          "**el colegio** is a notorious false friend meaning a **primary or private/all-through school**, NEVER a university college (which must be **la universidad**). Mistaking *colegio* for English 'college' is one of the most frequent Edexcel Area B traps.",
      },
      {
        id: "education-and-employment-m1-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "school-rules-and-pressure",
        question:
          "Complete the WEIRDO subjunctive sentence with the **present subjunctive** of **dar** (*él*): *Los estudiantes piden que el instituto _______ más apoyo psicológico antes de los exámenes.*",
        options: [
          "da",
          "de",
          "dé",
          "dará",
        ],
        answerIndex: 2,
        hints: [
          "*Piden que* ('they ask that') is a Request trigger requiring the **present subjunctive**.",
          "*Dar* is one of the six DISHES irregular subjunctives — and watch the written accent that distinguishes it from the preposition *de*!",
        ],
        explanation:
          "**dé** (3rd person singular present subjunctive of *dar*) requires a written accent to distinguish it from the preposition *de*. Writing unaccented *de* is a classic accuracy trap, while *da* (indicative) and *dará* (future) ignore the subjunctive trigger *piden que*.",
      },
    ],
  },
  {
    id: "education-and-employment-m2",
    title: "Paper 2 — Post-16, University & Work Experience (Advanced)",
    questions: [
      {
        id: "education-and-employment-m2-q01",
        kind: "mcq",
        difficulty: "core",
        guideRef: "post-16-and-university",
        question:
          "Complete the future time clause accurately: *Cuando _______ mis exámenes en junio, viajaré por España con mis amigos.*",
        options: [
          "terminaré",
          "termino",
          "termine",
          "terminaba",
        ],
        answerIndex: 2,
        hints: [
          "Notice *viajaré* (future) — the exams have NOT finished yet!",
          "Future *cuando* ('when I finish') MUST be followed by the **present subjunctive**, never the future tense.",
        ],
        explanation:
          "**termine** (1st person singular present subjunctive) is mandatory after future **cuando**. Putting future *terminaré* after *cuando* is one of the biggest mark-losers in Edexcel Paper 2, while *termino* is habitual present.",
      },
      {
        id: "education-and-employment-m2-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "post-16-and-university",
        question:
          "Which sentence accurately translates: **'I am going to apply for a place at university'**?",
        options: [
          "Voy a aplicar para una plaza en el colegio.",
          "Voy a solicitar una plaza en la universidad.",
          "Voy a solicitar para una plaza en la universidad.",
          "Voy a pedir por una plaza en el colegio.",
        ],
        answerIndex: 1,
        hints: [
          "Eliminate two classic traps: *el colegio* is NOT university, and *aplicar* is an Anglicism!",
          "Does **solicitar** need *para*, or does it take a direct object directly?",
        ],
        explanation:
          "**Voy a solicitar una plaza en la universidad** is correct: **solicitar** ('to apply for') takes a direct object with NO preposition, and 'university' is **la universidad** (never *el colegio*).",
      },
      {
        id: "education-and-employment-m2-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "post-16-and-university",
        question:
          "Complete: *Después de cinco años en la facultad, mi primo acaba de licenciarse _______ medicina.*",
        options: [
          "de",
          "por",
          "con",
          "en",
        ],
        answerIndex: 3,
        hints: [
          "Think of the English equivalent 'to graduate **in** medicine'.",
          "Both *licenciarse* and *graduarse* take the same preposition before the academic field.",
        ],
        explanation:
          "**en** is required: **licenciarse en** / **graduarse en** + degree subject (*licenciarse en medicina / derecho*). Note also the Grade-9 idiom *acaba de + infinitive* ('has just graduated')!",
      },
      {
        id: "education-and-employment-m2-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "post-16-and-university",
        question:
          "Choose the grammatically correct sentence when **'I'** is the subject of both 'hope' and 'get a scholarship':",
        options: [
          "Espero conseguir una beca el año que viene.",
          "Espero que consigo una beca el año que viene.",
          "Espero consiguiendo una beca el año que viene.",
          "Espero a consigo una beca el año que viene.",
        ],
        answerIndex: 0,
        hints: [
          "Does the subject change between 'I hope' and '(I) get a scholarship'?",
          "Same subject = *esperar + bare infinitive* (only use *espero que + subjunctive* when the subject changes!).",
        ],
        explanation:
          "**Espero conseguir una beca el año que viene** is right: when there is **no change of subject**, *esperar* takes the **infinitive** directly (*espero conseguir*), not *que* + a conjugated verb.",
      },
      {
        id: "education-and-employment-m2-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "post-16-and-university",
        question:
          "Read: *«No quiero ir directamente a la universidad; prefiero hacer formación profesional porque quiero aprender un oficio práctico como electricista.»* Why does the speaker reject going straight to university?",
        options: [
          "University tuition fees are too expensive.",
          "They failed their secondary school exams.",
          "They want to take a gap year travelling abroad.",
          "They prefer vocational training to learn a practical trade.",
        ],
        answerIndex: 3,
        hints: [
          "Translate *la formación profesional* and *un oficio práctico*.",
          "Look at *como electricista* ('such as electrician').",
        ],
        explanation:
          "*Hacer formación profesional* means 'to do vocational training' and *aprender un oficio práctico* means 'to learn a practical trade'. Fees, failed exams, and travel are not mentioned.",
      },
      {
        id: "education-and-employment-m2-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "part-time-jobs-and-work-experience",
        question:
          "Choose the best pair of verbs to complete this work-experience narrative: *El trimestre pasado (1) _______ mis prácticas en una tienda donde el jefe (2) _______ muy paciente.*",
        options: [
          "(1) hacía — (2) fue",
          "(1) hice — (2) era",
          "(1) hago — (2) estaba",
          "(1) haré — (2) era",
        ],
        answerIndex: 1,
        hints: [
          "*El trimestre pasado* ('last term') frames doing the placement as a completed past event → Preterite for (1).",
          "Describing the boss's ongoing personality (*muy paciente*) uses Imperfect of *ser* for (2).",
        ],
        explanation:
          "**(1) hice — (2) era** combines the **preterite** *hice* (completed placement last term) with the **imperfect** *era* (ongoing character description of the boss). *Hacía / fue* flips the aspect backwards.",
      },
      {
        id: "education-and-employment-m2-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "part-time-jobs-and-work-experience",
        question:
          "Complete the sentence accurately: *Durante mis prácticas en el hotel, aprendí a atender _______ con una sonrisa.*",
        options: [
          "los clientes",
          "para los clientes",
          "a los clientes",
          "de los clientes",
        ],
        answerIndex: 2,
        hints: [
          "*Los clientes* are human beings acting as the direct object of *atender*.",
          "Remember Spanish's **personal *a*** rule before specific or general people as direct objects here!",
        ],
        explanation:
          "**a los clientes** is correct: **atender a los clientes** ('to serve/attend to customers') requires the **personal *a*** because the direct object refers to people.",
      },
      {
        id: "education-and-employment-m2-q08",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "part-time-jobs-and-work-experience",
        question:
          "Which verb accurately completes: *No quiero _______ todo mi sueldo en ropa; prefiero ahorrar para la universidad*?",
        options: [
          "pasar",
          "gastar",
          "asistir",
          "aprobar",
        ],
        answerIndex: 1,
        hints: [
          "Mind the difference between 'spending time' and 'spending money' in Spanish!",
          "*Pasar* = spend time; which verb means to spend money (*mi sueldo*)?",
        ],
        explanation:
          "**gastar** means 'to spend (money)' (*gastar todo mi sueldo*), whereas *pasar* is used for spending time (*pasar dos semanas*), *asistir* = attend, and *aprobar* = pass.",
      },
      {
        id: "education-and-employment-m2-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "part-time-jobs-and-work-experience",
        question:
          "Choose the right verb to give a final overall verdict on a completed work-experience week: *En resumen, la semana de prácticas _______ una experiencia inolvidable.*",
        options: [
          "fue",
          "era",
          "estuvo",
          "estaba",
        ],
        answerIndex: 0,
        hints: [
          "*Ser* (not *estar*) links a subject to a noun phrase (*una experiencia inolvidable*).",
          "A summary verdict on a finished, bounded week takes the **preterite**, not the imperfect!",
        ],
        explanation:
          "**fue** (preterite of *ser*) is used for overall summary evaluations of completed past events (*fue una experiencia inolvidable*), whereas *era* describes ongoing background states and *estuvo/estaba* cannot link to a noun phrase.",
      },
      {
        id: "education-and-employment-m2-q10",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "part-time-jobs-and-work-experience",
        question:
          "What does *El primer día conocí a la directora* mean in English?",
        options: [
          "On the first day I already knew the headteacher well.",
          "On the first day I recognised the school building.",
          "On the first day I found out the headteacher's rules.",
          "On the first day I met the headteacher (for the first time).",
        ],
        answerIndex: 3,
        hints: [
          "*Conocer* in the Imperfect (*conocía*) means 'knew'.",
          "What happens to the meaning of *conocer* when put into the **Preterite** (*conocí*)?",
        ],
        explanation:
          "In the **preterite**, *conocer* shifts meaning to the moment acquaintance begins: **conocí a la directora** = 'I **met** the headteacher (for the first time)'. ('Found out' would be *supe*, preterite of *saber*!)",
      },
      {
        id: "education-and-employment-m2-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "careers-and-interviews",
        question:
          "Which sentence correctly uses an indefinite article with a profession?",
        options: [
          "Mi tío es un médico.",
          "Mi tío quiere ser un cirujano.",
          "Mi tío trabaja de un médico.",
          "Mi tío es un médico muy respetado.",
        ],
        answerIndex: 3,
        hints: [
          "Normally Spanish drops *un/una* after *ser* and *trabajar de*.",
          "When MUST *un/una* be restored in front of a profession?",
        ],
        explanation:
          "**Mi tío es un médico muy respetado** is right because the profession *médico* is **modified by the adjective phrase** *muy respetado*, which restores *un*. Without an adjective (*es médico, ser cirujano, trabaja de médico*), *un* must be omitted.",
      },
      {
        id: "education-and-employment-m2-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "careers-and-interviews",
        question:
          "How do you refer to a **male journalist** in Spanish?",
        options: [
          "el periodista",
          "el periodisto",
          "la periodista",
          "un periodiste",
        ],
        answerIndex: 0,
        hints: [
          "Think about Spanish nouns ending in the suffix **-ista** (*dentista, recepcionista, socorrista, artista*).",
          "Does *-ista* ever change to *-isto*, or does only the article (*el / la*) change?",
        ],
        explanation:
          "**el periodista** is correct: all **-ista** profession nouns keep *-ista* for both genders and distinguish male vs female solely via the article/adjectives (*el periodista talentoso* vs *la periodista talentosa*).",
      },
      {
        id: "education-and-employment-m2-q13",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "careers-and-interviews",
        question:
          "Which word is spelled accurately for **'bilingual'** ('I am bilingual in English and Spanish')?",
        options: [
          "bilingue",
          "bilingüe",
          "bilengüe",
          "bilingúo",
        ],
        answerIndex: 1,
        hints: [
          "In Spanish, *gue* normally has a silent *u* (as in *guerra*).",
          "Which diacritic above the *u* signals that the *u* IS pronounced before *e*?",
        ],
        explanation:
          "**bilingüe** requires the dieresis (**ü**) so that the *u* is pronounced before *-e*, and ends in *-e* for both masculine and feminine singular (*un candidato bilingüe / una candidata bilingüe*).",
      },
      {
        id: "education-and-employment-m2-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "careers-and-interviews",
        question:
          "Complete the Grade-9 job-search sentence: *En el futuro busco un puesto de trabajo que _______ creativo y me permita viajar.*",
        options: [
          "es",
          "está",
          "sea",
          "esté",
        ],
        answerIndex: 2,
        hints: [
          "First decide between *ser* and *estar*: *creativo* is an inherent trait of the job → *ser*.",
          "Second, *busco un puesto que…* describes an **unfound, hypothetical** job (notice *permita* is already subjunctive!).",
          "Choose the 3rd person singular present subjunctive of *ser*.",
        ],
        explanation:
          "**sea** (present subjunctive of *ser*) is required because *creativo* is an inherent characteristic (*ser*, not *estar*) AND the antecedent *un puesto de trabajo* is hypothetical/not yet found, triggering the subjunctive.",
      },
      {
        id: "education-and-employment-m2-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-life-and-facilities",
        question:
          "Which plural form of **el examen** is spelled with 100% accuracy?",
        options: [
          "los examenes",
          "los exámenes",
          "los examénes",
          "las exámenes",
        ],
        answerIndex: 1,
        hints: [
          "Singular *examen* stresses the syllable *xa* naturally without an accent.",
          "When adding *-es* adds an extra syllable (*e-xa-me-nes*), it becomes an *esdrújula* word stressed three syllables from the end!",
        ],
        explanation:
          "**los exámenes** is masculine plural and gains a written accent on **á** because all *esdrújula* words (stressed on the third-to-last syllable) require an accent mark in Spanish.",
      },
      {
        id: "education-and-employment-m2-q16",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "post-16-and-university",
        question:
          "Complete the future intention frame: *Después del bachillerato, tengo la intención _______ una carrera científica en Madrid.*",
        options: [
          "de estudiar",
          "a estudiar",
          "para estudiando",
          "estudiando",
        ],
        answerIndex: 0,
        hints: [
          "Recall the exact three-word intention frame from the guide: *tener la intención ___ + infinitive*.",
          "It uses the preposition meaning 'of' followed by the infinitive.",
        ],
        explanation:
          "**de estudiar** completes **tener la intención de + infinitive** ('to intend to study'). A common student trap is using the wrong preposition (*a*) or translating English 'of studying' with the gerund *estudiando*.",
      },
      {
        id: "education-and-employment-m2-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "post-16-and-university",
        question:
          "Complete the sentence where the **subject changes** between clauses: *Mis padres esperan que yo _______ medicina, pero prefiero el periodismo.*",
        options: [
          "estudiar",
          "estudio",
          "estudie",
          "estudiaré",
        ],
        answerIndex: 2,
        hints: [
          "Compare the two subjects: *mis padres* ('they hope') vs *yo* ('I study') — the subject changes!",
          "With a change of subject, *esperar que* triggers the **present subjunctive**.",
        ],
        explanation:
          "**estudie** (1st person singular present subjunctive) is required because *mis padres esperan que yo…* involves a **change of subject**. Unlike same-subject *Espero estudiar*, inserting indicative *estudio*, infinitive *estudiar*, or future *estudiaré* after *esperan que* is a classic subjunctive trap.",
      },
      {
        id: "education-and-employment-m2-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "part-time-jobs-and-work-experience",
        question:
          "Which work-experience sentence applies the **personal *a*** accurately before people and omits it before inanimate objects?",
        options: [
          "Ayudé los pacientes y archivé a los documentos.",
          "Ayudé los pacientes y archivé los documentos.",
          "Ayudé a los pacientes y archivé a los documentos.",
          "Ayudé a los pacientes y archivé los documentos.",
        ],
        answerIndex: 3,
        hints: [
          "Ask which direct object consists of people (*los pacientes*) and which is inanimate (*los documentos*).",
          "Only human direct objects take the **personal *a***!",
        ],
        explanation:
          "**Ayudé a los pacientes y archivé los documentos** correctly places the **personal *a*** before people (*a los pacientes*) and omits it before inanimate things (*los documentos*). Dropping *a* before people or over-applying it to objects (*a los documentos*) are classic accuracy traps.",
      },
      {
        id: "education-and-employment-m2-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "part-time-jobs-and-work-experience",
        question:
          "Choose the accurate verb pair to complete: *El verano pasado _______ dos semanas en una oficina para _______ dinero para la universidad.*",
        options: [
          "pasé … ahorrar",
          "gasté … pasar",
          "ahorré … gastar",
          "asistí … ahorrar",
        ],
        answerIndex: 0,
        hints: [
          "Gap 1 talks about spending **time** (*dos semanas*), not spending money!",
          "Gap 2 means 'to save money' for university.",
        ],
        explanation:
          "**pasé … ahorrar** is right: **pasar** means 'to spend (time)' (*pasé dos semanas*) and **ahorrar** means 'to save (money)'. A classic student trap is confusing *gastar* ('spend money') with *pasar* ('spend time'), or writing *asistí* without *a*.",
      },
      {
        id: "education-and-employment-m2-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "careers-and-interviews",
        question:
          "Complete the Grade-9 dream-job sentence: *Cuando termine la universidad, buscaré un empleo que _______ bien pagado y cerca de mi familia.*",
        options: [
          "está",
          "sea",
          "esté",
          "es",
        ],
        answerIndex: 2,
        hints: [
          "First pick *ser* vs *estar*: both *bien pagado* and location (*cerca de mi familia*) use **estar**.",
          "Second, *buscaré un empleo que…* refers to a hypothetical, unfound job → **present subjunctive**!",
        ],
        explanation:
          "**esté** (3rd person singular present subjunctive of *estar*) is required because *bien pagado* and location (*cerca de mi familia*) take **estar**, AND the unfound ideal job triggers the subjunctive. Choosing indicative *está* misses the hypothetical mood, while *sea* / *es* misuse *ser*.",
      },
    ],
  },
  {
    id: "education-and-employment-m3",
    title: "Paper 3 — Exam Traps, Reading Inference & Grade-9 Stretch",
    questions: [
      {
        id: "education-and-employment-m3-q01",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-life-and-facilities",
        question:
          "Complete the comparison of equality: *Para mí, la geografía no es _______ fascinante _______ la historia.*",
        options: [
          "tanto … como",
          "tan … que",
          "tan … como",
          "más … como",
        ],
        answerIndex: 2,
        hints: [
          "*Fascinante* is an **adjective** (not a noun or verb).",
          "How do you say 'as + adjective + as' in Spanish?",
        ],
        explanation:
          "**tan … como** is used around adjectives and adverbs (*tan fascinante como*). *Tanto/a/os/as … como* is used before nouns, while *que* belongs with *más / menos*, never *tan*.",
      },
      {
        id: "education-and-employment-m3-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-life-and-facilities",
        question:
          "Choose the ONLY grammatically correct comparative sentence:",
        options: [
          "Las instalaciones de mi colegio son más buenas que las tuyas.",
          "Las instalaciones de mi colegio son mejor que las tuyas.",
          "Las instalaciones de mi colegio son mejores de las tuyas.",
          "Las instalaciones de mi colegio son mejores que las tuyas.",
        ],
        answerIndex: 3,
        hints: [
          "Never write *más bueno/a* in standard comparative Spanish — use the irregular comparative!",
          "*Las instalaciones* is plural, so the comparative adjective must also be plural, followed by *que*.",
        ],
        explanation:
          "**Las instalaciones de mi colegio son mejores que las tuyas** is right: the plural of irregular comparative *mejor* is **mejores** (agreeing with *las instalaciones*), followed by **que** ('than').",
      },
      {
        id: "education-and-employment-m3-q03",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "school-rules-and-pressure",
        question:
          "Read: *«Aunque el uniforme escolar fomenta la igualdad, me molesta que tengamos que llevar americana incluso cuando hace treinta grados.»* What is the student's exact complaint?",
        options: [
          "Uniform destroys equality among students.",
          "Having to wear a blazer even in 30-degree heat is annoying.",
          "Students are forbidden from wearing blazers in winter.",
          "Uniform is far too expensive for families.",
        ],
        answerIndex: 1,
        hints: [
          "Break down *me molesta que tengamos que llevar americana*.",
          "*La americana* = blazer/jacket; *incluso cuando hace treinta grados* = even when it's 30 degrees.",
        ],
        explanation:
          "The student concedes that uniform promotes equality (*aunque… fomenta la igualdad*), and specifically complains (*me molesta que…*) about having to wear a blazer (*americana*) even in 30-degree heat.",
      },
      {
        id: "education-and-employment-m3-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-rules-and-pressure",
        question:
          "Complete the Paper 2 Q8 gap: *Para aprobar todos los exámenes sin estrés, es imprescindible que tú _______ un horario de estudio realista.*",
        options: [
          "organizas",
          "organizarás",
          "organices",
          "organizes",
        ],
        answerIndex: 2,
        hints: [
          "*Es imprescindible que* ('it is essential that') triggers the **present subjunctive**.",
          "*Organizar* ends in **-zar**: what spelling shift happens to *z* before *-es*?",
        ],
        explanation:
          "**organices** is the *tú* present subjunctive of *organizar*: *-zar* verbs change **z → c** before *-e* across ALL persons of the present subjunctive (*organice, organices…*). Spanish never writes *ze* in native words like *organizes*!",
      },
      {
        id: "education-and-employment-m3-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "post-16-and-university",
        question:
          "Complete with the irregular **simple future** of **hacer** (*yo*): *Si saco buenas notas este verano, el año que viene _______ el Bachillerato Internacional.*",
        options: [
          "haré",
          "haceré",
          "hago",
          "hiciera",
        ],
        answerIndex: 0,
        hints: [
          "Type-1 real condition: *Si + present indicative (saco)* pairs with the **simple future** for *el año que viene*.",
          "Remember the irregular future stem of *hacer* (it is NOT *hacer-*!).",
        ],
        explanation:
          "**haré** uses the irregular future stem **har-** + **-é**. *Haceré* is a classic regularised stem error, *hago* clashes with *el año que viene* here when simple future is asked, and *hiciera* is imperfect subjunctive.",
      },
      {
        id: "education-and-employment-m3-q06",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "post-16-and-university",
        question:
          "Contrast the two *cuando* clauses and pick the pair that makes **100% grammatical sense**:\n*(1) Normalmente, cuando _______ exámenes, repaso en la biblioteca.*\n*(2) El mes próximo, en cuanto _______ los exámenes, iré a la playa.*",
        options: [
          "(1) tenga — (2) termino",
          "(1) tengo — (2) terminaré",
          "(1) tengo — (2) termine",
          "(1) tendré — (2) termine",
        ],
        answerIndex: 2,
        hints: [
          "Sentence (1) has *Normalmente* (habitual routine every term) → **present indicative**.",
          "Sentence (2) has *El mes próximo* + *iré* (unfulfilled future event) → **present subjunctive**!",
        ],
        explanation:
          "**(1) tengo — (2) termine** nails the contrast: habitual *cuando* takes the **present indicative** (*tengo*), whereas future-referring *en cuanto / cuando* MUST take the **present subjunctive** (*termine*).",
      },
      {
        id: "education-and-employment-m3-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "post-16-and-university",
        question:
          "What does **tomarse un año sabático** mean, and which reason fits it logically?",
        options: [
          "To repeat a school year because of poor marks.",
          "To take a gap year, for example to volunteer or travel before university.",
          "To drop out of school permanently at age sixteen.",
          "To study only on Saturdays at a vocational college.",
        ],
        answerIndex: 1,
        hints: [
          "Do not be tricked by the lookalike *sábado* ('Saturday')!",
          "In education contexts, *un año sabático* happens between Sixth Form and university.",
        ],
        explanation:
          "**tomarse un año sabático** means **to take a gap year** (often to travel, work, or do volunteering before starting university). Repeating a year is *repetir curso*, and dropping out is *dejar los estudios*.",
      },
      {
        id: "education-and-employment-m3-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "part-time-jobs-and-work-experience",
        question:
          "Complete the sentence with the correct **preterite** form of **llegar** (*yo*): *El primer día de mis prácticas laborales me puse nervioso, pero _______ diez minutos antes.*",
        options: [
          "llegé",
          "llegó",
          "llegaba",
          "llegué",
        ],
        answerIndex: 3,
        hints: [
          "*El primer día* is a single completed past action (*yo*).",
          "*Llegar* is a **-gar** verb: how do you keep the hard /g/ sound before *-é* in *yo* preterite?",
        ],
        explanation:
          "**llegué** is the *yo* preterite of *llegar*: *-gar* verbs insert **u** (**g → gu**) before *-é* to preserve the hard /g/ sound (*llegé* would sound like /x/!). *Llegó* is 3rd person, and *llegaba* is imperfect.",
      },
      {
        id: "education-and-employment-m3-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "part-time-jobs-and-work-experience",
        question:
          "Read: *«Trabajar de canguro los viernes por la noche no está muy bien pagado; sin embargo, como los niños se acuestan a las ocho, aprovecho para hacer mis deberes.»* Why does the speaker like babysitting?",
        options: [
          "It pays an unusually high hourly wage.",
          "They only work on Sunday mornings.",
          "Once the children go to bed at 8 p.m., they can get their homework done.",
          "They do not get any homework from school on Fridays.",
        ],
        answerIndex: 2,
        hints: [
          "*No está muy bien pagado* rules out high pay!",
          "Look at *como los niños se acuestan a las ocho, aprovecho para hacer mis deberes*.",
        ],
        explanation:
          "Although babysitting (*trabajar de canguro*) isn't very well paid, the children go to bed (*se acuestan*) at eight, so the speaker takes advantage (*aprovecho*) of the quiet time to do homework.",
      },
      {
        id: "education-and-employment-m3-q10",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "part-time-jobs-and-work-experience",
        question:
          "Complete the sentence where an ongoing background action is interrupted: *Mientras _______ documentos en la oficina, sonó la alarma de incendios.*",
        options: [
          "archivé",
          "archivaba",
          "he archivado",
          "archivaré",
        ],
        answerIndex: 1,
        hints: [
          "Notice *Mientras* ('while') + an interrupting Preterite event (*sonó la alarma*).",
          "Which past tense expresses 'was filing' (ongoing action in progress when interrupted)?",
        ],
        explanation:
          "**archivaba** (imperfect) expresses the ongoing background action ('while I was filing documents') interrupted by the sudden preterite event *sonó la alarma*.",
      },
      {
        id: "education-and-employment-m3-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "careers-and-interviews",
        question:
          "In a formal cover letter (*carta de presentación*), which opening is polite, idiomatic Grade-9 Spanish?",
        options: [
          "Quiero el trabajo en tu empresa ahora.",
          "Dudo que me das el puesto de contable.",
          "Le escribo para solicitar el puesto de recepcionista publicado en su página web.",
          "Te escribo para aplicar por el trabajo en tu tienda.",
        ],
        answerIndex: 2,
        hints: [
          "A formal cover letter uses **usted** pronouns/possessives (*le, su*), never informal *tú/tu/te*!",
          "Use *solicitar el puesto de…*, never *aplicar por*.",
        ],
        explanation:
          "**Le escribo para solicitar el puesto de recepcionista publicado en su página web** uses polite formal *usted* (*le, su*) and idiomatic *solicitar el puesto de*.",
      },
      {
        id: "education-and-employment-m3-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "careers-and-interviews",
        question:
          "Which adjective agreement is 100% accurate when **Elena** describes herself in a job interview?",
        options: [
          "Me considero una joven trabajador, puntual y ambicioso.",
          "Me considero una joven trabajadora, puntuala y bilingüa.",
          "Me considero una joven trabajadora, puntual y ambiciosa.",
          "Me considero un joven trabajadora, puntual y ambiciosa.",
        ],
        answerIndex: 2,
        hints: [
          "*Trabajador* (ending in *-or*) adds **-a** in the feminine (*trabajadora*), and *ambicioso → ambiciosa*.",
          "Do *puntual* (ends in *-l*) or *bilingüe* (ends in *-e*) change for feminine?",
        ],
        explanation:
          "**Me considero una joven trabajadora, puntual y ambiciosa** is right: nationality/trait adjectives in *-or* add *-a* (*trabajadora*), *-o → -a* (*ambiciosa*), while *-l* (*puntual*) and *-e* (*bilingüe*) are invariable for gender (*puntuala* and *bilingüa* do not exist!).",
      },
      {
        id: "education-and-employment-m3-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "careers-and-interviews",
        question:
          "Why does **estar en paro** use **estar** rather than *ser*?",
        options: [
          "Because all jobs and professions in Spanish use estar.",
          "Because unemployment is a temporary state/situation (PLACE), not a permanent identity.",
          "Because paro is a feminine plural noun.",
          "Because estar en paro means to stand up in an interview.",
        ],
        answerIndex: 1,
        hints: [
          "Recall *ser* (DOCTOR: permanent occupation *es contable*) vs *estar* (PLACE: Condition / State).",
          "Is being unemployed (*en paro*) a permanent profession or a changeable employment state?",
        ],
        explanation:
          "**estar en paro** ('to be unemployed') describes a temporary state/condition (**estar** under PLACE), whereas actual professions classify identity and take **ser** (*es contable*).",
      },
      {
        id: "education-and-employment-m3-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-life-and-facilities",
        question:
          "Check the noun genders: which option pairs **ONLY correct masculine/feminine articles**?",
        options: [
          "la idioma · la diploma · la problema",
          "el idioma · el diploma · el horario",
          "la horario · el asignatura · la recreo",
          "el biblioteca · el beca · el empresa",
        ],
        answerIndex: 1,
        hints: [
          "Greek-origin nouns ending in **-ma** (*idioma, diploma, programa, problema, sistema*) are a famous gender trap!",
          "Are Greek *-ma* nouns masculine (*el*) or feminine (*la*)?",
        ],
        explanation:
          "**el idioma · el diploma · el horario** are all masculine! *El idioma* ('language') and *el diploma* ('diploma') belong to the Greek-origin *-ma* masculine group despite ending in *-a*.",
      },
      {
        id: "education-and-employment-m3-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "careers-and-interviews",
        question:
          "Complete the polite Grade-9 ambition: *En el futuro _______ trabajar en una empresa internacional para practicar idiomas y ganarme la vida.*",
        options: [
          "quisiera",
          "querré que",
          "gustaría",
          "quiero que",
        ],
        answerIndex: 0,
        hints: [
          "*Gustaría* cannot stand alone without the indirect object pronoun *me* (*me gustaría*)!",
          "*Quiero que* would require a change of subject + subjunctive, not an infinitive (*trabajar*).",
          "Which single verb form means 'I would like (to)' politely before an infinitive?",
        ],
        explanation:
          "**quisiera** (polite imperfect subjunctive of *querer*, 'I would like to') is followed directly by the infinitive *trabajar*. *Gustaría* lacks *me*, and *quiero que / querré que* cannot precede an infinitive.",
      },
      {
        id: "education-and-employment-m3-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-life-and-facilities",
        question:
          "Complete with the **present indicative** form of **aprobar** (*nosotros*): *Si repasamos en equipo cada tarde, nosotros siempre _______ los exámenes de química.*",
        options: [
          "apruebemos",
          "apruebamos",
          "aprobemos",
          "aprobamos",
        ],
        answerIndex: 3,
        hints: [
          "This is a habitual fact (*siempre* + *Si repasamos*), so stay in the **present indicative**.",
          "*Aprobar* is an *o → ue* boot verb (*apruebo, apruebas, aprueba, aprueban*), but what happens in **nosotros**?",
        ],
        explanation:
          "**aprobamos** is correct: *nosotros* sits outside the stem-changing boot, so **aprobar** keeps its original **o** (*aprobamos*). Writing *apruebamos* over-generalises the *o → ue* change, while *aprobemos* wrongly shifts to the subjunctive.",
      },
      {
        id: "education-and-employment-m3-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "school-rules-and-pressure",
        question:
          "Complete with the **present subjunctive** of **poder** (*nosotros*): *Es absurdo que nosotros no _______ llevar zapatillas cómodas durante el recreo.*",
        options: [
          "podamos",
          "puedamos",
          "podemos",
          "podremos",
        ],
        answerIndex: 0,
        hints: [
          "*Es absurdo que* is a value-judgement trigger requiring the **present subjunctive**.",
          "Careful: *poder* is an *-er* *o → ue* boot verb, so does *nosotros* keep *o* or change to *ue* in the present subjunctive?",
        ],
        explanation:
          "**podamos** is the *nosotros* present subjunctive of *poder*: unlike *-ir* boot verbs, *-ar* and *-er* stem-changers do **NOT** stem-change in *nosotros*. Writing *puedamos* is a super tempting stem-change trap, while *podemos* stays in the indicative.",
      },
      {
        id: "education-and-employment-m3-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "post-16-and-university",
        question:
          "What exact difference in meaning separates **«Pienso estudiar biología»** from **«Pienso en estudiar biología»**?",
        options: [
          "The first means 'I plan/intend to study biology'; the second means 'I am thinking about studying biology'.",
          "The first refers to the past tense; the second refers to a completed university degree.",
          "The first means 'I am thinking about studying biology'; the second means 'I refuse to study biology'.",
          "Both phrases are ungrammatical because pensar always requires the preposition de.",
        ],
        answerIndex: 0,
        hints: [
          "Check the future intention structures in the guide: *pensar + infinitive* (no preposition!).",
          "What does adding the preposition *en* after *pensar* shift the verb back to?",
        ],
        explanation:
          "**pensar + infinitive** (zero preposition) means **'to intend / plan to'**, whereas **pensar en** means **'to think about'**. Confusing the two or inserting *de* is a common student trap in post-16 writing tasks.",
      },
      {
        id: "education-and-employment-m3-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "part-time-jobs-and-work-experience",
        question:
          "In a work-experience narrative, you read: *«El viernes **supe** que la empresa me ofrecía un contrato de verano».* What does **supe** mean here?",
        options: [
          "I already knew throughout the whole week",
          "I used to know the manager personally",
          "I hoped to receive an offer eventually",
          "I found out / learnt on Friday",
        ],
        answerIndex: 3,
        hints: [
          "*Saber* in the Imperfect (*sabía*) means 'knew' (ongoing state of knowledge).",
          "What happens to the meaning of state verbs like *saber* when put into the **Preterite** (*supe*)?",
        ],
        explanation:
          "In the **preterite**, **supe** marks the exact moment knowledge began: **'I found out / learnt'**. Translating *supe* as 'I already knew' confuses preterite *supe* with imperfect *sabía*.",
      },
      {
        id: "education-and-employment-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "careers-and-interviews",
        question:
          "Choose the ONLY 100% accurate Spanish translation of **'I want to be a journalist who travels all over the world'**.",
        options: [
          "Quiero estar un periodista que viaje por todo el mundo.",
          "Quiero ser un periodisto que viaje por todo el mundo.",
          "Quiero ser una periodista que viajas por todo el mundo.",
          "Quiero ser un periodista que viaje por todo el mundo.",
        ],
        answerIndex: 3,
        hints: [
          "Check three rules at once: *ser* vs *estar*, invariable **-ista** endings, and 3rd-person singular subjunctive (*viaje*).",
          "Because *periodista* is modified by a relative clause (*que viaje…*), *un/una* is restored!",
        ],
        explanation:
          "**Quiero ser un periodista que viaje por todo el mundo** gets every detail right: **ser** for professions, restored **un** before a relative clause, invariable **-ista** (never *periodisto*), and 3rd-person singular subjunctive **viaje** (never 2nd-person *viajas* or *estar*).",
      },
    ],
  },
  {
    id: "education-and-employment-m4",
    title: "MCQ Paper 4 — School Systems, Facilities & Uniform Debates",
    questions: [
      {
        id: "education-and-employment-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "school-life-and-facilities",
        question:
          "Complete the Grade-9 facility sentence with the right preposition: *Lo que más me gusta de mi colegio es que _______ pistas deportivas excelentes.*",
        options: [
          "dispone con",
          "dispone de",
          "dispone en",
          "dispone a",
        ],
        answerIndex: 1,
        hints: [
          "Remember the two facility upgrades in the guide: *contar con* and *disponer ___*.",
          "Which two-letter preposition always pairs with *disponer*?",
        ],
        explanation:
          "**dispone de** (*disponer de* = 'to have / have access to') always takes **de**. A common student trap is mixing up *contar con* and *disponer de* and accidentally writing *dispone con*.",
      },
      {
        id: "education-and-employment-m4-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "school-life-and-facilities",
        question:
          "Which Spanish school facility means **'assembly hall / auditorium'**?",
        options: [
          "el comedor escolar",
          "el campo de deportes",
          "la biblioteca central",
          "el salón de actos",
        ],
        answerIndex: 3,
        hints: [
          "Rule out the dining hall (*comedor*), playing field (*campo de deportes*), and library (*biblioteca*).",
          "Literally 'the hall of events/ceremonies'.",
        ],
        explanation:
          "**el salón de actos** means 'assembly hall / auditorium'. *El comedor escolar* is the canteen, *el campo de deportes* is the playing field, and *la biblioteca* is the library.",
      },
      {
        id: "education-and-employment-m4-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "school-life-and-facilities",
        question:
          "Complete the sentence accurately: *En mi instituto la historia es _______, pero puedo elegir la música como optativa.*",
        options: [
          "una asignatura obligatoria",
          "una asignatura optativa",
          "un horario flexible",
          "un recreo obligatorio",
        ],
        answerIndex: 0,
        hints: [
          "*Pero* ('but') contrasts *historia* with *optativa* ('optional').",
          "What is the exact Spanish term for a 'compulsory subject'?",
        ],
        explanation:
          "**una asignatura obligatoria** ('a compulsory subject') contrasts logically with *optativa* ('optional subject'). Confusing *obligatoria* with *optativa* reverses the meaning, while *horario* ('timetable') and *recreo* ('break time') do not fit a subject.",
      },
      {
        id: "education-and-employment-m4-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-life-and-facilities",
        question:
          "Complete the sentence meaning **'This summer I am going to sit ten IGCSE exams in the school gym'**: *Este verano voy a _______ diez exámenes IGCSE en el gimnasio del colegio.*",
        options: [
          "presentarme en",
          "asistir por",
          "presentarme a",
          "aprobar a",
        ],
        answerIndex: 2,
        hints: [
          "Recall the exact reflexive verb phrase for 'to sit / take an exam'.",
          "Which preposition follows *presentarse* before *un examen / diez exámenes*?",
        ],
        explanation:
          "**presentarme a** (*presentarse a un examen* = 'to sit / take an exam') always requires the preposition **a**. Writing *presentarme en* uses the wrong preposition, *aprobar* means 'to pass' (and takes no *a*), and *asistir* requires *a*, not *por*.",
      },
      {
        id: "education-and-employment-m4-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-life-and-facilities",
        question:
          "Complete the irregular comparative sentence accurately: *Este trimestre mis notas en física son _______ las del trimestre pasado.*",
        options: [
          "más malas que",
          "peores que",
          "peor de",
          "peores de",
        ],
        answerIndex: 1,
        hints: [
          "Just like *bueno → mejor*, avoid *más malo/a* and use the irregular comparative **peor / peores**.",
          "Check TWO things: plural agreement with *mis notas* AND the comparative word for 'than' (*que*, not *de*!).",
        ],
        explanation:
          "**peores que** uses the plural irregular comparative **peores** (agreeing with *mis notas*) plus **que** ('than'). Common traps are regularising to *más malas*, forgetting plural *-es*, or mixing up *de* (superlatives) with *que* (comparatives).",
      },
      {
        id: "education-and-employment-m4-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-life-and-facilities",
        question:
          "Complete the superlative with the correct form of **de + el**: *El laboratorio de química es la instalación más moderna _______ colegio.*",
        options: [
          "del",
          "en el",
          "de el",
          "al",
        ],
        answerIndex: 0,
        hints: [
          "After a Spanish superlative, 'in' is normally translated by **de**.",
          "What mandatory contraction happens when **de** sits immediately before masculine singular **el**?",
        ],
        explanation:
          "**del** is required because Spanish superlatives normally take **de**, and **de + el** MUST contract to **del** (*del colegio*). Writing uncontracted *de el* or Anglicised *en el* are classic Paper 2 writing mark-losers.",
      },
      {
        id: "education-and-employment-m4-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-life-and-facilities",
        question:
          "In a Paper 1 Listening clip, a teacher advises: *«Guarda tus apuntes en la **carpeta** azul si quieres tener **éxito** en los exámenes».* What do the two bold words mean?",
        options: [
          "carpet … exit",
          "notebook … stress",
          "backpack … prize",
          "folder … success",
        ],
        answerIndex: 3,
        hints: [
          "Both **carpeta** and **éxito** are famous Paper 1 false friends!",
          "You would not put revision notes (*apuntes*) inside a carpet, nor hope for an 'exit' in exams.",
        ],
        explanation:
          "**carpeta** means **folder** (never 'carpet') and **éxito** means **success** (never 'exit'). Falling for English lookalikes (*carpet / exit*) is one of the highest-frequency Edexcel Paper 1 Listening traps.",
      },
      {
        id: "education-and-employment-m4-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-life-and-facilities",
        question:
          "In Spain's 0–10 school grading system, what does earning a **sobresaliente** (9–10) signify?",
        options: [
          "The student failed the subject and must repeat the school year.",
          "The student achieved the bare minimum pass mark of 5 out of 10.",
          "The student achieved an outstanding top-band distinction grade.",
          "The student only sat optional arts subjects rather than sciences.",
        ],
        answerIndex: 2,
        hints: [
          "In Spain, below 5 is *suspenso*, 5 is *aprobado*, 7–8 is *notable*, and 9–10 is *sobresaliente*.",
          "Top 5% *sobresaliente* achievers can even earn *Matrícula de Honor* (free first-year public university tuition).",
        ],
        explanation:
          "**sobresaliente** (9–10 out of 10) is the highest distinction band in Spain's grading system. Confusing it with a bare pass (*suficiente / aprobado* = 5) or a fail (*suspenso* < 5) misreads authentic Spanish school reports.",
      },
      {
        id: "education-and-employment-m4-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-life-and-facilities",
        question:
          "How do secondary-school students typically address teachers in Spain compared with most of Latin America?",
        options: [
          "In Spain students commonly use tú and first names; in most of Latin America they use formal usted and Profesor/a.",
          "In Spain students always use formal usted; in Latin America teachers forbid titles like Profesor or Profesora.",
          "In both Spain and Latin America students are forbidden from addressing teachers directly during class.",
          "In Spain students use vosotros to address one individual teacher; in Latin America they only use tú.",
        ],
        answerIndex: 0,
        hints: [
          "Recall the cultural note on **tutear a los profesores** ('using *tú* with teachers').",
          "Which region favours first-name *tú*, and which favours formal *usted* + title?",
        ],
        explanation:
          "In Spain, secondary students routinely **tutean** teachers by their first name (*Hola, Carmen*), whereas in most of Latin America students use formal **usted** and **Profesor / Profesora** as a mark of respect. Assuming formal *usted* applies identically everywhere in Spain is a common cultural misconception.",
      },
      {
        id: "education-and-employment-m4-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-life-and-facilities",
        question:
          "Read this Paper 1-style extract carefully: *«Este trimestre aprobé casi todas las asignaturas salvo la física, que suspendí porque me puse muy nervioso en el examen».* Which statement is accurate?",
        options: [
          "The student failed almost every subject apart from physics.",
          "The student passed almost every subject, but failed physics.",
          "The student passed physics easily by staying calm in the exam.",
          "The student dropped physics before sitting the exam.",
        ],
        answerIndex: 1,
        hints: [
          "Pay attention to the exception word **salvo** ('except / apart from') right after *aprobé casi todas*.",
          "Check *que suspendí* at the end of the clause!",
        ],
        explanation:
          "*Aprobé casi todas las asignaturas salvo la física, que suspendí* means the student **passed almost all subjects except physics, which they failed**. Paper 1 listening traps catch students who hear *aprobé* early and stop listening before *salvo… suspendí*.",
      },
      {
        id: "education-and-employment-m4-q11",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "school-rules-and-pressure",
        question:
          "Complete the general school rule: *Para mantener un buen ambiente en clase, _______ respetar a todos los compañeros.*",
        options: [
          "hay que que",
          "hay para",
          "hay que respetando",
          "hay que",
        ],
        answerIndex: 3,
        hints: [
          "The impersonal obligation expression 'one must / it is necessary to' is two short words + bare infinitive.",
          "Never duplicate *que*, insert *para*, or switch to a gerund!",
        ],
        explanation:
          "**hay que** + bare infinitive (*hay que respetar*) expresses an impersonal general rule. Adding a second *que*, substituting *para*, or using a gerund (*respetando*) are classic structural errors.",
      },
      {
        id: "education-and-employment-m4-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-rules-and-pressure",
        question:
          "Contrast the two school-rule structures and pick the ONLY accurate verb pair:\n*(1) En mi colegio se debe _______ puntual a primera hora.*\n*(2) Es obligatorio que los alumnos _______ uniforme escolar.*",
        options: [
          "(1) llegando — (2) llevan",
          "(1) llegar — (2) llevar",
          "(1) llegar — (2) lleven",
          "(1) llegue — (2) lleven",
        ],
        answerIndex: 2,
        hints: [
          "Sentence (1) has *se debe* with NO *que* → bare **infinitive**.",
          "Sentence (2) has *Es obligatorio que* + specific subject (*los alumnos*) → **present subjunctive**!",
        ],
        explanation:
          "**(1) llegar — (2) lleven** nails the infinitive-vs-subjunctive switchboard: impersonal *se debe* (no *que*) takes the bare infinitive **llegar**, whereas *es obligatorio que + los alumnos* triggers the present subjunctive **lleven**. Using *llevan* (indicative) or *llevar* (infinitive) after *que* loses key grammar marks.",
      },
      {
        id: "education-and-employment-m4-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-rules-and-pressure",
        question:
          "Complete the specific prohibition with the **present subjunctive**: *Las normas son muy estrictas: los profesores no permiten que nosotros _______ chicle en el aula.*",
        options: [
          "comemos",
          "comamos",
          "comer",
          "comeremos",
        ],
        answerIndex: 1,
        hints: [
          "*No permiten que* ('they do not allow that') introduces a new subject (*nosotros*) → WEIRDO **present subjunctive**.",
          "For *-er* verbs like *comer*, swap the vowel to **-amos** in *nosotros* subjunctive.",
        ],
        explanation:
          "**comamos** (*nosotros* present subjunctive of *comer*) is triggered by *no permiten que*. A common trap is reverting to indicative *comemos* or leaving infinitive *comer* (which only works without *que*: *no se permite comer*).",
      },
      {
        id: "education-and-employment-m4-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-rules-and-pressure",
        question:
          "Read the uniform debate extract: *«El uniforme ahorra tiempo por la mañana y evita el acoso por la ropa de marca; sin embargo, no mejora las notas y limita la personalidad individual».* What advantages does the writer mention?",
        options: [
          "It saves time in the morning and prevents bullying over designer clothes.",
          "It boosts students' academic grades and feels very comfortable in summer.",
          "It lets students express their individuality and costs very little.",
          "It removes the need for ties and blazers during hot weather.",
        ],
        answerIndex: 0,
        hints: [
          "Read the clause BEFORE *sin embargo* ('however') for the pros.",
          "*Ahorra tiempo* = saves time; *evita el acoso por la ropa de marca* = avoids bullying over branded clothes.",
        ],
        explanation:
          "Before *sin embargo*, the writer states that uniform **saves time in the morning** (*ahorra tiempo por la mañana*) and **prevents bullying over designer clothes** (*evita el acoso por la ropa de marca*). The clause after *sin embargo* explicitly denies that it improves grades (*no mejora las notas*).",
      },
      {
        id: "education-and-employment-m4-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-rules-and-pressure",
        question:
          "Which cultural statement about school uniform in the Spanish-speaking world is accurate?",
        options: [
          "All Spanish state institutos enforce compulsory blazers and ties throughout secondary school.",
          "Neither private schools in Spain nor secondary schools in Latin America require uniforms.",
          "Spanish state institutos rarely require uniform, unlike private/concertado and many Latin American schools.",
          "Argentina's traditional white guardapolvo is worn exclusively by university professors during exams.",
        ],
        answerIndex: 2,
        hints: [
          "Think about the contrast between Spanish state *institutos públicos* and *colegios privados / concertados*.",
          "Also recall school uniforms across Mexico, Colombia, Peru, and Argentina's white *guardapolvo*.",
        ],
        explanation:
          "Unlike the UK, almost no Spanish state *institutos públicos* require uniform, whereas private/state-subsidised *colegios privados / concertados* and many schools across Latin America (including Argentina's white *guardapolvo*) do. Assuming Spanish state high schools mandate blazers and ties is a common cultural misconception.",
      },
      {
        id: "education-and-employment-m4-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-rules-and-pressure",
        question:
          "Read: *«Muchos adolescentes se sienten **agobiados** por la cantidad de pruebas y **temen decepcionar** a sus padres».* How are these teenagers feeling?",
        options: [
          "Bored with easy lessons and confident about exam results.",
          "Excited about university and proud of their strict teachers.",
          "Unconcerned about school marks and keen to skip classes.",
          "Overwhelmed by the amount of exams and afraid of letting their parents down.",
        ],
        answerIndex: 3,
        hints: [
          "*Agobiado/a* is a key Grade-9 adjective for exam stress ('overwhelmed').",
          "*Temer* = to fear; *decepcionar* = to disappoint (not 'deceive'!).",
        ],
        explanation:
          "*Agobiados por la cantidad de pruebas* means **overwhelmed by the number of tests**, and *temen decepcionar a sus padres* means **afraid of disappointing their parents**. Watch out for the false friend *decepcionar* ('to disappoint', not 'to deceive').",
      },
      {
        id: "education-and-employment-m4-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "school-rules-and-pressure",
        question:
          "Complete the headteacher's past account with the **preterite** (*yo*) of **castigar**: *«Como dos alumnos rompieron el reglamento, ayer los _______ sin recreo».*",
        options: [
          "castigué",
          "castigé",
          "castigue",
          "castigaba",
        ],
        answerIndex: 0,
        hints: [
          "*Ayer* signals a single completed past action (*yo* preterite).",
          "*Castigar* ends in **-gar**: insert **u** before **-é** to keep the hard /g/ sound (and keep the accent!).",
        ],
        explanation:
          "**castigué** is the *yo* preterite of *-gar* verb *castigar* (**g → gu** before *-é*, with accent). Writing *castigé* loses the hard /g/ sound, unaccented *castigue* is present subjunctive, and *castigaba* is imperfect rather than a single action yesterday.",
      },
      {
        id: "education-and-employment-m4-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "school-rules-and-pressure",
        question:
          "Complete with the **present subjunctive** of **haber**: *A los padres les preocupa que _______ demasiado acoso escolar en las redes sociales.*",
        options: [
          "hay",
          "había",
          "haya",
          "habrá",
        ],
        answerIndex: 2,
        hints: [
          "*Les preocupa que* ('it worries them that') is an Emotion WEIRDO trigger → **present subjunctive**.",
          "What is the DISHES present subjunctive equivalent of impersonal *hay* ('there is / there are')?",
        ],
        explanation:
          "**haya** is the present subjunctive of impersonal *haber* ('there is/are'), triggered by the emotion phrase *les preocupa que*. Leaving indicative *hay* after an emotion trigger with *que* is a classic missed subjunctive.",
      },
      {
        id: "education-and-employment-m4-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "school-rules-and-pressure",
        question:
          "Complete the Grade-9 hypothetical sentence: *Si _______ menos deberes cada noche, podríamos dormir ocho horas y rendir mejor.*",
        options: [
          "tendríamos",
          "tuviéramos",
          "tenemos",
          "tengamos",
        ],
        answerIndex: 1,
        hints: [
          "Notice *podríamos* ('we could / would be able to') in the conditional main clause.",
          "Type-2 hypothetical *si* clauses require the **imperfect subjunctive** of *tener* (*nosotros*) — never conditional or present subjunctive after *si*!",
        ],
        explanation:
          "**tuviéramos** (*nosotros* imperfect subjunctive of *tener*, from preterite *tuvieron*) pairs with conditional *podríamos*. Putting conditional *tendríamos* or present subjunctive *tengamos* immediately after *si* is a notorious Grade-9 trap.",
      },
      {
        id: "education-and-employment-m4-q20",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-life-and-facilities",
        question:
          "Complete the sentence accurately: *Todos los viernes mis compañeros y yo _______ instituto temprano para repasar en la biblioteca.*",
        options: [
          "asistimos a el",
          "atendemos al",
          "asistimos en el",
          "asistimos al",
        ],
        answerIndex: 3,
        hints: [
          "'To attend' is **asistir a** (never *atender*, which means 'to serve').",
          "Remember the mandatory contraction of **a + el** before masculine singular *instituto*!",
        ],
        explanation:
          "**asistimos al** combines **asistir a** ('to attend') with the mandatory contraction **a + el = al**. Writing uncontracted *a el*, wrong preposition *en el*, or false friend *atendemos* ('we serve') are classic Edexcel traps.",
      },
    ],
  },
  {
    id: "education-and-employment-m5",
    title: "MCQ Paper 5 — Post-16 Pathways, Part-Time Jobs & Work Experience",
    questions: [
      {
        id: "education-and-employment-m5-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "post-16-and-university",
        question:
          "In Spain's education system, what is the four-year compulsory secondary education stage for ages 12–16 called?",
        options: [
          "el Bachillerato",
          "la EBAU",
          "la ESO",
          "la facultad",
        ],
        answerIndex: 2,
        hints: [
          "It stands for *Educación Secundaria Obligatoria* and is roughly equivalent to IGCSE.",
          "*El Bachillerato* comes AFTER age 16, and *la EBAU* is the university entrance exam.",
        ],
        explanation:
          "**la ESO** (*Educación Secundaria Obligatoria*) covers compulsory secondary schooling in Spain from ages 12 to 16. Students often confuse it with *el Bachillerato* (post-16 Sixth Form, ages 16–18) or *la EBAU* (university entrance exam).",
      },
      {
        id: "education-and-employment-m5-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "post-16-and-university",
        question:
          "What is **la EBAU** (formerly known as *la Selectividad*) in Spain?",
        options: [
          "The university entrance examination taken after finishing el Bachillerato.",
          "A compulsory weekend apprenticeship certificate for sixteen-year-olds.",
          "A national scholarship awarded only to students taking a gap year.",
          "The school rulebook governing uniform standards in private colleges.",
        ],
        answerIndex: 0,
        hints: [
          "Spanish students take *la EBAU* at age 18 at the end of *el Bachillerato*.",
          "Universities combine *Bachillerato* grades with this exam to allocate places.",
        ],
        explanation:
          "**la EBAU** (*Selectividad*) is Spain's **university entrance exam** (officially renamed *la PAU* from 2025) taken after completing *el Bachillerato*. Confusing it with a scholarship (*una beca*) or vocational apprenticeship (*un aprendizaje*) misinterprets Spanish education texts.",
      },
      {
        id: "education-and-employment-m5-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "post-16-and-university",
        question:
          "Complete the university ambition: *El año que viene me encantaría _______ y vivir en una residencia de estudiantes cerca de la facultad.*",
        options: [
          "dejar los estudios",
          "hacer novillos",
          "suspender la carrera",
          "independizarme",
        ],
        answerIndex: 3,
        hints: [
          "Moving into student halls (*una residencia de estudiantes*) is about living on your own for the first time.",
          "Which reflexive verb means 'to become independent / move out'?",
        ],
        explanation:
          "**independizarme** means 'to become independent / move out' (with *-me* matching *me encantaría*). *Dejar los estudios* means to drop out, *hacer novillos* means to skip school, and *suspender* means to fail.",
      },
      {
        id: "education-and-employment-m5-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "post-16-and-university",
        question:
          "Complete the future time clause with **salir** (*yo*): *Tan pronto como _______ del instituto a los dieciocho años, buscaré un aprendizaje en ingeniería.*",
        options: [
          "saldré",
          "salga",
          "salgo",
          "salí",
        ],
        answerIndex: 1,
        hints: [
          "*Tan pronto como* ('as soon as') pointing to age 18 + future *buscaré* triggers the **present subjunctive** (C-E-T-D rule!).",
          "Build from the irregular *yo* present indicative **salgo** → drop *-o* → add **-a**.",
        ],
        explanation:
          "**salga** (*yo* present subjunctive of *salir*, from *salgo*) is mandatory after future **tan pronto como**. Putting simple future *saldré* or indicative *salgo* after a future time conjunction is a classic Edexcel grammar trap.",
      },
      {
        id: "education-and-employment-m5-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "post-16-and-university",
        question:
          "Complete the future time clause with **aprobar** (*yo*): *Cuando _______ mis exámenes de bachillerato, solicitaré una beca para estudiar en Salamanca.*",
        options: [
          "aprobaré",
          "aprobe",
          "apruebe",
          "apruebo",
        ],
        answerIndex: 2,
        hints: [
          "Future *cuando* + future *solicitaré* requires the **present subjunctive**.",
          "Start from *yo* present indicative **apruebo** (*o → ue* boot stem change!) and flip *-o → -e*.",
        ],
        explanation:
          "**apruebe** combines the *o → ue* stem change (*apruebo*) with the present subjunctive *-e* ending triggered by future *cuando*. Forgetting the stem change (*aprobe*) or inserting future *aprobaré* are classic traps.",
      },
      {
        id: "education-and-employment-m5-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "post-16-and-university",
        question:
          "Complete with the irregular **simple future** of **poder** (*yo*): *Si consigo una buena beca, el próximo otoño _______ estudiar literatura en la universidad de Granada.*",
        options: [
          "poderé",
          "pueda",
          "podía",
          "podré",
        ],
        answerIndex: 3,
        hints: [
          "*Si + present indicative (consigo)* + *el próximo otoño* takes the **simple future**.",
          "*Poder* drops the *e* of its infinitive to form the irregular future stem **podr-**.",
        ],
        explanation:
          "**podré** uses the irregular simple future stem **podr-** + **-é**. Regularising to *poderé* is one of the most frequent irregular-future errors, while *pueda* (subjunctive) and *podía* (imperfect) clash with *el próximo otoño*.",
      },
      {
        id: "education-and-employment-m5-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "post-16-and-university",
        question:
          "Complete with the irregular **simple future** of **saber** (*yo*): *En agosto _______ si mis notas son suficientes para entrar en la facultad de medicina.*",
        options: [
          "sabré",
          "saberé",
          "sepa",
          "supe",
        ],
        answerIndex: 0,
        hints: [
          "This is a direct future statement (*En agosto…*), NOT a *cuando* time clause.",
          "*Saber* drops the *e* from its infinitive to form the irregular future stem **sabr-**.",
        ],
        explanation:
          "**sabré** uses the irregular future stem **sabr-** + **-é**. Students frequently invent non-existent *saberé*, or confuse future *sabré* with subjunctive *sepa* (needed only after triggers like *en cuanto*) or preterite *supe*.",
      },
      {
        id: "education-and-employment-m5-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "post-16-and-university",
        question:
          "Apply the zero-preposition **B-S** rule (*buscar* and *solicitar*): which sentence is 100% grammatically accurate?",
        options: [
          "Voy a buscar para un piso y solicitar por una beca.",
          "Voy a buscar un piso y solicitar una beca.",
          "Voy a buscar por un piso y aplicar para una beca.",
          "Voy a buscar a un piso y solicitar de una beca.",
        ],
        answerIndex: 1,
        hints: [
          "In Spanish, 'for' is already built into both **buscar** ('to look for') and **solicitar** ('to apply for').",
          "Eliminate any option that inserts *para*, *por*, *a*, or *de* after these verbs — or uses the Anglicism *aplicar*!",
        ],
        explanation:
          "**Voy a buscar un piso y solicitar una beca** takes direct objects with zero extra prepositions. Inserting *para* / *por* by translating English 'look for' / 'apply for' literally, or using *aplicar*, loses accuracy marks.",
      },
      {
        id: "education-and-employment-m5-q09",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "post-16-and-university",
        question:
          "Which sentence accurately translates **'Before graduating in law, my sister intends to take a gap year'**?",
        options: [
          "Antes de graduarse de derecho, mi hermana piensa tomarme un año sabático.",
          "Antes de graduar en derecho, mi hermana piensa tomarse un año sabático.",
          "Antes de graduarse por derecho, mi hermana piensa se tomar un año sabático.",
          "Antes de graduarse en derecho, mi hermana piensa tomarse un año sabático.",
        ],
        answerIndex: 3,
        hints: [
          "Check three details: reflexive **graduarse** + preposition **en** (*en derecho*), plus matching 3rd-person pronoun **tomarse** (not *tomarme*!).",
          "Also remember reflexive pronouns attach to the END of an infinitive (*tomarse*), never in front of it (*se tomar*).",
        ],
        explanation:
          "**Antes de graduarse en derecho, mi hermana piensa tomarse un año sabático** gets all three rules right: reflexive **graduarse en**, attached 3rd-person reflexive **tomarse**, and *pensar + infinitive* ('intends to'). Writing *tomarme* (1st person), *graduarse de/por*, or *se tomar* are common exam traps.",
      },
      {
        id: "education-and-employment-m5-q10",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "post-16-and-university",
        question:
          "Complete the future time clause (C-E-T-D rule): *El verano próximo, después de que mis amigos y yo _______ el curso, haremos voluntariado en Costa Rica.*",
        options: [
          "acabaremos",
          "acabar",
          "acabemos",
          "acabamos",
        ],
        answerIndex: 2,
        hints: [
          "*Después de que* + a new clause pointing to next summer (*El verano próximo… haremos*) requires the **present subjunctive**!",
          "Subject *mis amigos y yo* = **nosotros** → *-ar* subjunctive ending **-emos**.",
        ],
        explanation:
          "**acabemos** (*nosotros* present subjunctive of *acabar*) is required after future **después de que**. Students often fall into the trap of putting simple future *acabaremos* or bare infinitive *acabar* (which only follows *después de* WITHOUT *que*).",
      },
      {
        id: "education-and-employment-m5-q11",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "part-time-jobs-and-work-experience",
        question:
          "Complete the part-time job sentence: *Para ganar un poco de dinero antes de clase, mi hermano menor _______ todas las mañanas.*",
        options: [
          "reparte periódicos",
          "archiva exámenes",
          "aprueba periódicos",
          "solicita clientes",
        ],
        answerIndex: 0,
        hints: [
          "What classic morning teenage job involves newspapers (*periódicos*)?",
          "Recall the verb **repartir** ('to deliver / hand out').",
        ],
        explanation:
          "**reparte periódicos** (*repartir periódicos* = 'to deliver newspapers') is the exact Grade-9 phrase for a paper round. *Aprobar* means 'to pass an exam', *archivar* means 'to file', and *solicitar* means 'to apply for'.",
      },
      {
        id: "education-and-employment-m5-q12",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "part-time-jobs-and-work-experience",
        question:
          "Read: *«Como todavía estudio el bachillerato, solo busco un empleo **a tiempo parcial** los fines de semana».* What kind of hours is the student seeking?",
        options: [
          "Full-time Monday to Friday shifts",
          "Part-time weekend hours",
          "An unpaid school work-experience week",
          "Overnight hospital shifts during term",
        ],
        answerIndex: 1,
        hints: [
          "Contrast *a tiempo parcial* with *a jornada completa* ('full-time').",
          "*Los fines de semana* = at weekends.",
        ],
        explanation:
          "**a tiempo parcial** means **part-time** (contrasting with *a jornada completa* = full-time), and *los fines de semana* confirms weekend hours only.",
      },
      {
        id: "education-and-employment-m5-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "part-time-jobs-and-work-experience",
        question:
          "Complete with the **present indicative** (*yo*) of **adquirir** (*i → ie*): *Gracias a mi trabajo los sábados en la panadería, _______ experiencia laboral y gano mi propio dinero.*",
        options: [
          "adquiero",
          "adquiro",
          "adquero",
          "adquirio",
        ],
        answerIndex: 0,
        hints: [
          "*Adquirir* ('to acquire / gain') has an unusual **i → ie** boot stem change in the present tense!",
          "Change the stressed *i* in *adquir-* to *ie* and add the *yo* ending **-o**.",
        ],
        explanation:
          "**adquiero** is the *yo* present indicative of *adquirir*, which undergoes an **i → ie** stem change in boot forms (*adquiero, adquieres, adquiere, adquieren*). Writing regularised *adquiro* is a common stem-change trap.",
      },
      {
        id: "education-and-employment-m5-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "part-time-jobs-and-work-experience",
        question:
          "Complete the idiomatic babysitting phrase: *Los viernes por la noche _______ para los vecinos y me pagan diez euros la hora.*",
        options: [
          "trabajo un canguro",
          "soy un canguro",
          "estoy un canguro",
          "hago de canguro",
        ],
        answerIndex: 3,
        hints: [
          "Spanish uses an idiomatic verb + *de* + *canguro* (with NO indefinite article *un*!) for 'to babysit'.",
          "Recall *hacer ___ canguro* from the guide!",
        ],
        explanation:
          "**hago de canguro** (*hacer de canguro* = 'to babysit') is the standard idiomatic phrase, dropping *un*. Saying *soy un canguro* literally means 'I am a kangaroo' — a memorable false-literal trap!",
      },
      {
        id: "education-and-employment-m5-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "part-time-jobs-and-work-experience",
        question:
          "Choose the accurate **Imperfect** scene-setting pair for a work-experience narrative: *La oficina _______ en el centro y mis compañeros _______ muy acogedores.*",
        options: [
          "estuvo … fueron",
          "estaba … eran",
          "era … estaban",
          "estaba … estuvieron",
        ],
        answerIndex: 1,
        hints: [
          "Location (*en el centro*) ALWAYS uses **estar**; ongoing personality (*acogedores* = welcoming) uses **ser**.",
          "Both verbs set the ongoing background scene of the placement → **Imperfect**!",
        ],
        explanation:
          "**estaba … eran** combines **estar** in the imperfect for ongoing location (*estaba en el centro*) with **ser** in the imperfect for ongoing character (*eran muy acogedores*). Swapping *ser* and *estar* (*era … estaban*) or using preterite (*estuvo … fueron*) breaks scene-setting accuracy.",
      },
      {
        id: "education-and-employment-m5-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "part-time-jobs-and-work-experience",
        question:
          "Complete the past-tense contrast: *Al principio _______ miedo de equivocarme, pero al final _______ muchísimo sobre el mundo laboral.*",
        options: [
          "tuve … aprendía",
          "tengo … aprendí",
          "tenía … aprendí",
          "tenía … aprendía",
        ],
        answerIndex: 2,
        hints: [
          "Gap 1 (*Al principio… miedo*) describes an ongoing background emotion/state → **Imperfect**.",
          "Gap 2 (*al final… muchísimo*) sums up a completed outcome of the placement → **Preterite**!",
        ],
        explanation:
          "**tenía … aprendí** pairs imperfect **tenía** (ongoing initial fear) with preterite **aprendí** (completed overall outcome). Reversing the tenses (*tuve … aprendía*) or staying in the imperfect for both (*tenía … aprendía*) loses aspect precision.",
      },
      {
        id: "education-and-employment-m5-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "part-time-jobs-and-work-experience",
        question:
          "Read: *«Trabajar de dependiente los domingos me permite ahorrar para un portátil nuevo, aunque está bastante mal pagado y me quita tiempo para repasar».* Which two drawbacks does the teenager mention?",
        options: [
          "Rude customers and a stressful commute into town.",
          "Working late on school nights and wearing an uncomfortable tie.",
          "Unpaid shifts and filing boring office paperwork.",
          "Poor pay and losing time to revise.",
        ],
        answerIndex: 3,
        hints: [
          "Focus on everything following *aunque* ('although').",
          "*Mal pagado* = badly paid; *me quita tiempo para repasar* = takes away time to revise.",
        ],
        explanation:
          "After *aunque*, the speaker states two drawbacks: the job is **badly paid** (*mal pagado*) and **takes away revision time** (*me quita tiempo para repasar*). Saving for a laptop (*portátil*) is the advantage mentioned before *aunque*.",
      },
      {
        id: "education-and-employment-m5-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "part-time-jobs-and-work-experience",
        question:
          "In a work-experience diary you read: *«Aunque la impresora se estropeó, al final **pude** resolver el problema antes de la reunión».* What exact nuance does preterite **pude** express?",
        options: [
          "I managed to / succeeded in solving the problem.",
          "I used to fix printers every week during the placement.",
          "I might be able to fix the problem after the meeting.",
          "I tried to fix the printer, but failed to do so.",
        ],
        answerIndex: 0,
        hints: [
          "Imperfect *podía* means 'was able to / could' (general ability).",
          "In the **Preterite**, *pude* focuses on successful completion of a single attempt!",
        ],
        explanation:
          "Preterite **pude** means **'I managed to / succeeded in'** (marking completed achievement), whereas imperfect *podía* describes general ongoing ability without confirming completion. Confusing *pude* with a failed attempt (*no pude*) reverses the sense.",
      },
      {
        id: "education-and-employment-m5-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "part-time-jobs-and-work-experience",
        question:
          "Complete with the **preterite** (*yo*) of **resolver**: *Durante mis prácticas en recepción, _______ muchas dudas de los turistas extranjeros.*",
        options: [
          "resuelví",
          "resuelvo",
          "resolví",
          "resolvió",
        ],
        answerIndex: 2,
        hints: [
          "*Durante mis prácticas* refers to a completed past period (*yo* preterite).",
          "Careful: *resolver* is an *-er* verb (*o → ue* in present *resuelvo*), so does it stem-change in the **preterite**?",
        ],
        explanation:
          "**resolví** is correct: *-ar* and *-er* stem-changing verbs NEVER stem-change in the preterite! Writing *resuelví* is a classic over-generalisation trap, *resuelvo* is present tense, and *resolvió* is 3rd-person singular.",
      },
      {
        id: "education-and-employment-m5-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "part-time-jobs-and-work-experience",
        question:
          "Complete accurately for **'On the first day of work experience I met the boss in his office'**: *El primer día de prácticas _______ en su despacho y me explicó todas mis tareas.*",
        options: [
          "conocí el jefe",
          "conocí al jefe",
          "conocía a el jefe",
          "supe al jefe",
        ],
        answerIndex: 1,
        hints: [
          "Meeting someone for the first time uses preterite **conocí** (not *conocía* or *supe*!).",
          "Include the **personal *a*** before *el jefe* and apply the mandatory contraction **a + el = al**.",
        ],
        explanation:
          "**conocí al jefe** uses preterite *conocí* ('met for the first time') plus the personal *a* contracted with *el* (**al**). Omitting the personal *a* (*conocí el jefe*), failing to contract *a el*, or using *supe* ('found out') are all classic exam traps.",
      },
    ],
  },
  {
    id: "education-and-employment-m6",
    title: "MCQ Paper 6 — Careers, Interviews & Grade-9 Synthesis",
    questions: [
      {
        id: "education-and-employment-m6-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "careers-and-interviews",
        question:
          "In a formal job application email, how do you write **'I attach my CV'** accurately in Spanish?",
        options: [
          "Adjunto mi currículum.",
          "Asisto mi currículum.",
          "Apruebo mi currículum.",
          "Reparto mi currículum.",
        ],
        answerIndex: 0,
        hints: [
          "Look for the formal email verb meaning 'I enclose / attach' from the CV section of the guide.",
          "Remember *asistir* = attend, *aprobar* = pass, and *repartir* = deliver/hand out.",
        ],
        explanation:
          "**Adjunto mi currículum** (*adjuntar* = 'to attach') is the authentic formal email phrase (note the written accent on **í** in *currículum*). *Asisto*, *apruebo*, and *reparto* carry completely different meanings.",
      },
      {
        id: "education-and-employment-m6-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "careers-and-interviews",
        question:
          "Complete the career ambition accurately: *Mi hermano mayor estudia odontología porque quiere ser _______.*",
        options: [
          "un dentisto",
          "una dentista",
          "dentista",
          "un dentista",
        ],
        answerIndex: 2,
        hints: [
          "Check TWO profession rules: (1) drop *un/una* after *ser* for an unmodified profession; (2) **-ista** nouns never change to *-isto*!",
          "No article is needed because there is no adjective modifying the profession.",
        ],
        explanation:
          "**dentista** (bare noun, no *un*, invariable *-ista*) follows both golden profession rules. Adding *un* (*un dentista*) is the classic English calque, *una dentista* mismatches *mi hermano*, and *dentisto* does not exist.",
      },
      {
        id: "education-and-employment-m6-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "careers-and-interviews",
        question:
          "Which option gives the accurate **feminine singular** forms of **el traductor** ('translator') and **el contable** ('accountant')?",
        options: [
          "la traductor · la contabla",
          "la traductora · la contable",
          "la traductore · la contablo",
          "el traductora · el contable",
        ],
        answerIndex: 1,
        hints: [
          "Professions ending in **-or** (*traductor, director, profesor*) add **-a** in the feminine.",
          "Professions ending in **-e** (*contable, estudiante, gerente*) keep *-e* and change ONLY the article!",
        ],
        explanation:
          "**la traductora · la contable** is right: **-or** nouns add **-a** (*traductora*), while **-e** nouns remain invariable (*contable*) and signal gender via **la**. Inventing *la contabla* or dropping *-a* from *traductora* are classic gender errors.",
      },
      {
        id: "education-and-employment-m6-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "careers-and-interviews",
        question:
          "In a job interview, **Carlos** says: *«Me considero **una persona** _______ y muy _______».* Which adjective pair agrees 100% accurately?",
        options: [
          "organizado … ambicioso",
          "trabajador … fiable",
          "puntual … organizado",
          "organizada … ambiciosa",
        ],
        answerIndex: 3,
        hints: [
          "Look closely at the noun the adjectives directly modify: **una persona**!",
          "Even when a male candidate speaks, *una persona* is ALWAYS grammatically **feminine singular**.",
        ],
        explanation:
          "**organizada … ambiciosa** agrees with the feminine noun **una persona** regardless of the speaker's own gender. A classic GCSE/IGCSE trap is making adjectives masculine (*organizado, trabajador, ambicioso*) to match Carlos instead of matching *una persona*.",
      },
      {
        id: "education-and-employment-m6-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "careers-and-interviews",
        question:
          "Complete this Grade-9 interview strength: *Además de ser bilingüe, _______ el inglés y el español, lo cual es imprescindible en una empresa internacional.*",
        options: [
          "atiendo",
          "gasto",
          "domino",
          "apruebo",
        ],
        answerIndex: 2,
        hints: [
          "Which verb means 'to master / have fluent command of' a language or skill?",
          "Compare *dominar un idioma* in the CV & interviews section of the guide.",
        ],
        explanation:
          "**domino** (*dominar* = 'to master / speak fluently') is the exact Grade-9 verb for language proficiency (*domino el inglés y el español*). *Atiendo* means 'I serve', *gasto* means 'I spend money', and *apruebo* means 'I pass an exam'.",
      },
      {
        id: "education-and-employment-m6-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "careers-and-interviews",
        question:
          "Complete the Grade-9 career idiom for **'to earn a living'**: *En el futuro quisiera _______ haciendo un trabajo creativo que ayude a los demás.*",
        options: [
          "ganar la vida",
          "ganarme la vida",
          "gastarme la vida",
          "pasarme la vida",
        ],
        answerIndex: 1,
        hints: [
          "The Spanish idiom 'to earn a living' is **reflexive** (*ganarse la vida*).",
          "Attach the 1st-person reflexive pronoun *-me* to match *quisiera* ('I would like').",
        ],
        explanation:
          "**ganarme la vida** (*ganarse la vida* = 'to earn a living') requires the reflexive pronoun *-me* matching *yo*. Dropping *-me* (*ganar la vida*) loses the idiomatic reflexive, while *gastar* ('spend') and *pasar* ('pass/spend time') change the meaning.",
      },
      {
        id: "education-and-employment-m6-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "careers-and-interviews",
        question:
          "In a Paper 1 Listening clip, a student says: *«Antes quería ser veterinaria, pero tras suspender biología ahora pienso estudiar informática».* What does she plan to study now?",
        options: [
          "Veterinary medicine",
          "Biology",
          "Journalism",
          "Computer science",
        ],
        answerIndex: 3,
        hints: [
          "Watch out for the past-vs-present time trap: *Antes quería…* is her OLD dream!",
          "Focus on what follows *pero… ahora pienso estudiar…*.",
        ],
        explanation:
          "*Ahora pienso estudiar informática* means she now plans to study **computer science**. Paper 1 listening traps catch candidates who tick *veterinary medicine* as soon as they hear *veterinaria*, missing the time contrast *Antes… pero ahora*.",
      },
      {
        id: "education-and-employment-m6-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "careers-and-interviews",
        question:
          "Choose the accurate Grade-9 translation of **'I would love to work abroad to broaden my horizons'**.",
        options: [
          "Me encantaría trabajar en el extranjero para ampliar mis horizontes.",
          "Me encanta trabajar en el extranjero por ampliar mis horizontes.",
          "Me gustaría trabajando en el extranjero para ampliar mis horizontes.",
          "Quisiera que trabajar en el extranjero para ampliar mis horizontes.",
        ],
        answerIndex: 0,
        hints: [
          "'I would love to' uses the conditional **Me encantaría** + bare infinitive (never a gerund or *que + infinitive*!).",
          "'In order to broaden' takes the purpose preposition **para** + infinitive.",
        ],
        explanation:
          "**Me encantaría trabajar en el extranjero para ampliar mis horizontes** uses conditional *me encantaría* + infinitive and purpose **para**. Common traps are using present *me encanta* + *por*, gerund *trabajando*, or inserting *que* before an infinitive.",
      },
      {
        id: "education-and-employment-m6-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "careers-and-interviews",
        question:
          "In Spanish articles on youth employment, why are foreign languages (*dominar idiomas*) and company internships (*prácticas en empresas*) so highly prized on a graduate's CV?",
        options: [
          "Because Spanish universities rarely award recognised degree qualifications to young graduates.",
          "Because high youth unemployment (el paro juvenil) makes competition fierce, so extra skills help graduates stand out.",
          "Because Spanish labour law forbids full-time employment contracts for anyone under age thirty.",
          "Because every company intern automatically receives a senior director's full salary from day one.",
        ],
        answerIndex: 1,
        hints: [
          "Recall the real-world cultural note on **el paro juvenil** and **becarios** (interns).",
          "How do internships and languages help young job-seekers in a competitive labour market?",
        ],
        explanation:
          "Because **youth unemployment (*el paro juvenil*)** has historically been a major challenge in Spain, practical internships (*prácticas en empresas*) and fluent foreign languages (*dominar idiomas extranjeros*) give graduates a decisive edge on their *currículum*.",
      },
      {
        id: "education-and-employment-m6-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "careers-and-interviews",
        question:
          "Which sentence applies the **unmodified vs modified profession rule** accurately in both clauses?",
        options: [
          "Mi primo es enfermero, y todos dicen que es un enfermero muy paciente.",
          "Mi primo es un enfermero, y todos dicen que es enfermero muy paciente.",
          "Mi primo está enfermero, y todos dicen que está un enfermero muy paciente.",
          "Mi primo es un enfermero, y todos dicen que es un enfermero muy paciente.",
        ],
        answerIndex: 0,
        hints: [
          "Clause 1 has unmodified *enfermero* after *es* → omit *un*!",
          "Clause 2 adds the adjective phrase *muy paciente* → restore *un*! (And always use *ser*, never *estar*.)",
        ],
        explanation:
          "**Mi primo es enfermero, y todos dicen que es un enfermero muy paciente** drops *un* before unmodified *enfermero* and restores *un* once *muy paciente* modifies it. Keeping *un* in both clauses or using *estar* are classic Area B accuracy traps.",
      },
      {
        id: "education-and-employment-m6-q11",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "careers-and-interviews",
        question:
          "Contrast a **real current job** with an **unfound ideal job** and select the ONLY accurate pair:\n*(1) Actualmente tengo un empleo que _______ muy bien pagado.*\n*(2) Ojalá encuentre un empleo que _______ muy bien pagado.*",
        options: [
          "(1) esté — (2) está",
          "(1) es — (2) sea",
          "(1) está — (2) esté",
          "(1) está — (2) estará",
        ],
        answerIndex: 2,
        hints: [
          "Remember that *bien pagado / mal pagado* takes **estar** (not *ser*).",
          "Sentence (1) describes a job you ALREADY have → **indicative**; Sentence (2) seeks a hypothetical job → **present subjunctive**!",
        ],
        explanation:
          "**(1) está — (2) esté** nails the exact indicative-vs-subjunctive distinction from the guide: a known, existing job takes indicative **está**, while an unfound hypothetical job takes present subjunctive **esté**. Swapping the moods or using *ser* (*es / sea*) loses the mark.",
      },
      {
        id: "education-and-employment-m6-q12",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "careers-and-interviews",
        question:
          "Complete the Grade-9 subjunctive relative clause: *Quisiera ganarme la vida haciendo algo que me _______ de verdad.*",
        options: [
          "apasiona",
          "apasionó",
          "apasionará",
          "apasione",
        ],
        answerIndex: 3,
        hints: [
          "*Algo que…* ('something that passionately excites me') is indefinite and hypothetical — you have not found this dream role yet!",
          "Flip *-ar* verb *apasionar* (3rd person singular) into the **present subjunctive**.",
        ],
        explanation:
          "**apasione** (3rd person singular present subjunctive of *apasionar*) is triggered by the indefinite hypothetical antecedent *algo que…* ('something that truly inspires me'). Choosing indicative *apasiona* or future *apasionará* misses the hypothetical subjunctive.",
      },
      {
        id: "education-and-employment-m6-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "careers-and-interviews",
        question:
          "Which closing sentence for a formal cover letter maintains **usted** register with 100% consistency?",
        options: [
          "Espero tener noticias tuyas pronto y agradezco tu tiempo.",
          "Espero tener noticias vuestras pronto y le agradezco tu tiempo.",
          "Te agradezco su atención y espero noticias tuyas muy pronto.",
          "Le agradezco de antemano su atención y espero tener noticias suyas pronto.",
        ],
        answerIndex: 3,
        hints: [
          "Every pronoun and possessive referring to the employer must belong to **usted**: *le, su, suyas*.",
          "Eliminate any option that slips into informal *tú* (*te, tu, tuyas*) or *vosotros* (*vuestras*)!",
        ],
        explanation:
          "**Le agradezco de antemano su atención y espero tener noticias suyas pronto** keeps formal **usted** pronouns and possessives (*le, su, suyas*) consistent throughout. Mixing *le* with informal *tu / tuyas* is one of the commonest Paper 2 Q7 register traps.",
      },
      {
        id: "education-and-employment-m6-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "post-16-and-university",
        question:
          "Complete with the irregular **simple future** of **salir** (*yo*): *En julio _______ de viaje con mis compañeros justo después de la EBAU.*",
        options: [
          "saliré",
          "saldré",
          "salga",
          "salía",
        ],
        answerIndex: 1,
        hints: [
          "*En julio* signals a straightforward future plan (*yo* simple future).",
          "Like *tener → tendr-* and *poner → pondr-*, *salir* replaces *i* with **d** in the future stem!",
        ],
        explanation:
          "**saldré** uses the irregular simple future stem **saldr-** + **-é**. Regularising to *saliré* is a frequent Edexcel error, while *salga* is present subjunctive and *salía* is imperfect.",
      },
      {
        id: "education-and-employment-m6-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "post-16-and-university",
        question:
          "Complete with the **preterite** (*yo*) of **independizarse**: *Cuando cumplí diecinueve años, _______ y me mudé a una residencia en Bilbao.*",
        options: [
          "me independicé",
          "me independizé",
          "me independice",
          "me independizaba",
        ],
        answerIndex: 0,
        hints: [
          "*Cuando cumplí diecinueve años* ('when I turned 19') is a single completed milestone → **preterite**.",
          "*-zar* verbs change **z → c** before *-é* in the *yo* preterite (and keep the written accent!).",
        ],
        explanation:
          "**me independicé** applies the mandatory **z → c** spelling shift before *-é* in the *yo* preterite of *-zar* verbs. Writing *independizé* breaks Spanish spelling rules, unaccented *independice* is present subjunctive, and *independizaba* is imperfect.",
      },
      {
        id: "education-and-employment-m6-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-rules-and-pressure",
        question:
          "Complete the laboratory rule accurately with a passive *se* structure: *En los laboratorios de ciencias no _______ comer ni beber durante los experimentos.*",
        options: [
          "se permiten",
          "permiten",
          "se permite",
          "están permitidos",
        ],
        answerIndex: 2,
        hints: [
          "What follows the gap — a plural noun, or **infinitives** (*comer ni beber*)?",
          "Infinitives act as a singular verbal subject in passive *se* rules (*no se permite + infinitive*)!",
        ],
        explanation:
          "**se permite** (singular) is required before infinitives (*no se permite comer ni beber*). A classic Paper 2 Q8 trap is seeing two infinitives and wrongly pluralising to *se permiten* (which only applies before plural nouns like *joyas* or *móviles*).",
      },
      {
        id: "education-and-employment-m6-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-life-and-facilities",
        question:
          "Complete the Grade-9 aptitude phrase before an **infinitive**: *Aunque escribo buenos ensayos, _______ hablar en público delante de toda la clase.*",
        options: [
          "se me dan fatal",
          "se me da fatal",
          "me dan fatal",
          "se me doy fatal",
        ],
        answerIndex: 1,
        hints: [
          "Look at what follows the gap: the infinitive **hablar** (not a plural noun!).",
          "Just like *me gusta hablar*, an infinitive always takes the **3rd-person singular** verb (**da**).",
        ],
        explanation:
          "**se me da fatal** uses singular **da** because the grammatical subject is an infinitive (*hablar en público*). Writing *se me dan* (only for plural nouns like *las ciencias*), dropping *se*, or conjugating *dar* in *yo* (*doy*) are classic aptitude-idiom traps.",
      },
      {
        id: "education-and-employment-m6-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "school-rules-and-pressure",
        question:
          "Complete with the **present subjunctive** of **reducir** (*él*): *Para combatir la presión académica, es necesario que el ministerio _______ la carga de exámenes en junio.*",
        options: [
          "reduce",
          "reduca",
          "reducirá",
          "reduzca",
        ],
        answerIndex: 3,
        hints: [
          "*Es necesario que* + specific subject (*el ministerio*) triggers the **present subjunctive**.",
          "Apply the Yo-Flip rule: verbs ending in **-cir** like *reducir* have *yo* present **reduzco**!",
        ],
        explanation:
          "**reduzca** builds from irregular *yo* present **reduzco** (*reduzc-* + *-a*) after *es necesario que*. Forgetting the *-zc-* stem (*reduca*) or staying in the indicative (*reduce*) / future (*reducirá*) are frequent Grade-9 subjunctive traps.",
      },
      {
        id: "education-and-employment-m6-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "part-time-jobs-and-work-experience",
        question:
          "Complete with the **preterite** (*yo*) of **atender** plus any required preposition: *Durante mis prácticas en el hotel, el lunes _______ los veinte turistas del grupo internacional.*",
        options: [
          "atendí a",
          "atiendí a",
          "asistí",
          "atendí",
        ],
        answerIndex: 0,
        hints: [
          "Two traps to avoid: (1) *-er* verb *atender* does NOT stem-change (*e → ie*) in the preterite; (2) *veinte turistas* are people!",
          "Include the **personal *a*** after *atendí*.",
        ],
        explanation:
          "**atendí a** avoids both traps: *-er* verb *atender* stays regular in the preterite (**atendí**, never *atiendí*), AND human direct objects (*veinte turistas*) require the **personal *a***. *Asistí* without *a* is wrong and means 'attended', not 'served'.",
      },
      {
        id: "education-and-employment-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "school-life-and-facilities",
        question:
          "Only ONE of these four Area B sentences is 100% free of false friends and grammar errors. Which one is it?",
        options: [
          "Después del bachillerato voy a asistir el colegio para estudiar medicina.",
          "Espero pasar todos mis exámenes estudiando en la librería del instituto.",
          "Asisto a un instituto exigente y repaso en la biblioteca para aprobar mis exámenes.",
          "La biología es la asignatura más fascinante en mi colegio y se me dan muy bien.",
        ],
        answerIndex: 2,
        hints: [
          "Run the C-A-L-A checklist on each option: **asistir a**, **colegio** vs **universidad**, **biblioteca** vs **librería**, **aprobar** vs **pasar**.",
          "Also check superlative **de** (not *en*) and singular *se me da* for *la biología*!",
        ],
        explanation:
          "**Asisto a un instituto exigente y repaso en la biblioteca para aprobar mis exámenes** nails every C-A-L-A rule (*asistir a*, *biblioteca*, *aprobar*). The distractors fall into classic Area B traps: *asistir* without *a* + *colegio* for university; *pasar* + *librería* (bookshop); and *en* after a superlative + plural *se me dan* for singular *biología*.",
      },
    ],
  },
];
