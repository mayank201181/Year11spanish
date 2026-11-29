import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  {
    id: "personal-life-relationships-p3",
    title: "Written Paper 3 — Family Dynamics, Modern Partnerships & Peer Pressure",
    questions: [
      {
        id: "personal-life-relationships-p3-q01",
        kind: "written",
        marks: 2,
        question:
          "Edexcel Translation into Spanish (2 marks) — Translate both sentences accurately, watching age with *tener*, reflexive verbs, and pronoun contractions:\n*\"I am fifteen years old and I look a lot like my maternal grandfather. Although he is a bit stubborn, he is very affectionate with me.\"*",
        modelAnswer:
          "Tengo quince años y me parezco mucho a mi abuelo materno. Aunque es un poco terco, es muy cariñoso conmigo.",
        markScheme: [
          {
            point: "Uses tener for age and reflexive parecerse a with yo -zco shift (Tengo quince años y me parezco mucho a mi abuelo materno)",
            keywords: ["tengo quince", "me parezco a", "parezco mucho a"],
          },
          {
            point: "Accurately translates stubborn, affectionate, and the contraction conmigo (Aunque es un poco terco/cabezota, es muy cariñoso conmigo)",
            keywords: ["terco", "cabezota", "carinoso", "conmigo"],
          },
        ],
        difficulty: "warmup",
        guideRef: "family-and-descriptions",
        strategy: "Apply tener for age, me parezco a, and con + mí → conmigo",
        hints: [
          "Remember age uses *tener* (*tengo quince años*) and 'I look like' is reflexive *me parezco a*.",
          "Contract *con + mí* into **conmigo** and check vocabulary for 'stubborn' (*terco / cabezota*) and 'affectionate' (*cariñoso*).",
        ],
        commonError: "Writing *Soy quince años*, dropping reflexive *me* before *parezco*, or writing *con mí* instead of *conmigo*.",
      },
      {
        id: "personal-life-relationships-p3-q02",
        kind: "written",
        marks: 3,
        question:
          "Examiner Error Hunt (3 marks) — A candidate wrote this inaccurate sentence about their family:\n*«Me llevo bien con mi familia porque son muy divertidos, mi hermano es egoísto y siempre confío a mi prima.»*\nRewrite the **entire sentence** in accurate Spanish, fixing all **three** grammatical errors.",
        modelAnswer:
          "Me llevo bien con mi familia porque es muy divertida, mi hermano es egoísta y siempre confío en mi prima.",
        markScheme: [
          {
            point: "Corrects collective singular feminine agreement for la familia (es muy divertida / es muy unida)",
            keywords: ["es muy divertida", "es divertida", "es muy unida", "es unida"],
          },
          {
            point: "Keeps invariable -ista ending on egoísta for masculine mi hermano (mi hermano es egoísta)",
            keywords: ["egoista"],
          },
          {
            point: "Uses fixed preposition en after confiar with the acute accent on í (confío en mi prima)",
            keywords: ["confio en"],
          },
        ],
        difficulty: "warmup",
        guideRef: "family-and-descriptions",
        strategy: "Audit collective nouns, invariable -ista adjectives, and fixed prepositions",
        hints: [
          "Trap 1: *La familia* is singular and feminine — fix both the verb (*son*) and the adjective (*divertidos*)!",
          "Trap 2 & 3: Check the ending of *-ista* adjectives (*egoísta*) and the fixed preposition after *confiar*.",
        ],
        commonError: "Leaving plural *son divertidos* for *mi familia*, writing non-existent *egoísto*, or keeping *confío a* instead of *confío en*.",
      },
      {
        id: "personal-life-relationships-p3-q03",
        kind: "written",
        marks: 3,
        question:
          "Edexcel Paper 1/2 Reading Comprehension (3 marks) — Read Elena's article about Sunday lunches in Spain:\n*«En casa de mis abuelos, los domingos siempre celebramos una larga sobremesa con tres generaciones alrededor de la mesa. Aunque mi padrastro y mi abuelo no siempre se ponen de acuerdo sobre el fútbol, se escuchan con respeto y nunca dejan que una discusión estropee el cariño familiar.»*\nAnswer all three parts in **English**:\n- (a) Who gathers around the table at her grandparents' house on Sundays? (1 mark)\n- (b) What topic do Elena's stepfather and grandfather sometimes disagree about? (1 mark)\n- (c) How do they prevent disagreements from harming family warmth? (1 mark)",
        modelAnswer:
          "(a) Three generations gather around the table at her grandparents' house for a long post-meal chat (la sobremesa). (b) Her stepfather and grandfather sometimes disagree about football. (c) They listen to each other with respect and never let an argument spoil the family's affection.",
        markScheme: [
          {
            point: "Identifies three generations gathering at her grandparents' house (for la sobremesa / Sunday lunch)",
            keywords: ["three generations", "3 generations", "grandparents"],
          },
          {
            point: "Identifies football as the topic of disagreement between her stepfather and grandfather",
            keywords: ["football", "soccer"],
          },
          {
            point: "Explains they listen respectfully and never let an argument spoil family affection/warmth",
            keywords: ["respect", "spoil", "ruin", "affection", "warmth"],
          },
        ],
        difficulty: "core",
        guideRef: "family-and-descriptions",
        strategy: "Decode stepfamily vocabulary (padrastro), reciprocal ponerse de acuerdo, and cariño",
        hints: [
          "Look at *tres generaciones* and *sobre el fútbol* for parts (a) and (b).",
          "In part (c), decode *se escuchan con respeto* and *nunca dejan que una discusión estropee el cariño familiar*.",
        ],
        commonError: "Misreading *padrastro* as 'godfather' or confusing *discusión* ('argument') with a friendly chat.",
      },
      {
        id: "personal-life-relationships-p3-q04",
        kind: "written",
        marks: 3,
        question:
          "Edexcel Translation into Spanish (3 marks) — Translate accurately, distinguishing *el matrimonio* from *la boda* and using *antes de + infinitive*:\n*\"In my opinion, marriage offers commitment, but a huge wedding is too expensive. Therefore, I prefer to become independent before getting married to my partner.\"*",
        modelAnswer:
          "En mi opinión, el matrimonio ofrece compromiso, pero una boda enorme es demasiado cara. Por eso, prefiero independizarme antes de casarme con mi pareja.",
        markScheme: [
          {
            point: "Uses el matrimonio for the institution of marriage alongside compromiso (el matrimonio ofrece compromiso)",
            keywords: ["matrimonio", "compromiso"],
          },
          {
            point: "Uses la boda for the wedding ceremony with feminine agreement (una boda enorme es demasiado cara/costosa)",
            keywords: ["boda", "cara", "costosa"],
          },
          {
            point: "Uses reflexive independizarme and antes de casarme con mi pareja (infinitives with yo -me attached)",
            keywords: ["independizarme", "antes de casarme", "casarme con"],
          },
        ],
        difficulty: "core",
        guideRef: "marriage-and-partnerships",
        strategy: "Separate el matrimonio vs la boda and use preposition + reflexive infinitive",
        hints: [
          "Remember: *el matrimonio* = marriage as an institution; *la boda* = the wedding ceremony itself.",
          "After *prefiero* and *antes de*, use infinitives with **-me** attached (*independizarme*, *casarme con*) — never the gerund *casándome*!",
        ],
        commonError: "Swapping *el matrimonio* and *la boda*, writing *antes de casándome*, or writing *casar a* instead of *casarse con*.",
      },
      {
        id: "personal-life-relationships-p3-q05",
        kind: "written",
        marks: 3,
        question:
          "Edexcel Paper 3 Speaking Follow-Up (3 marks — 40–55 words) — The examiner asks: *«¿Cómo ha cambiado la estructura familiar en los últimos treinta años?»* Write a mature Spanish response that addresses all three points:\n- mention one modern household structure (e.g. single-parent families or unmarried couples living together)\n- contrast past and present using *ya no*, *mientras que*, or *en cambio*\n- give one economic or social reason why young people delay moving out or marrying",
        modelAnswer:
          "En las últimas décadas la estructura familiar ha cambiado mucho: hoy en día hay más familias monoparentales y muchas parejas eligen convivir sin casarse. El matrimonio tradicional ya no es la única opción, mientras que antes era casi obligatorio. Además, muchos jóvenes retrasan el momento de independizarse porque los alquileres son carísimos.",
        markScheme: [
          {
            point: "Names a modern family or partnership structure accurately (familias monoparentales, convivir, parejas de hecho, vivir juntos)",
            keywords: ["monoparental", "convivir", "parejas de hecho", "vivir juntos", "reconstituida"],
          },
          {
            point: "Contrasts past and present using an analytical connective (ya no, mientras que, en cambio, antes)",
            keywords: ["ya no", "mientras que", "en cambio", "antes"],
          },
          {
            point: "Explains a realistic reason for delaying independence or marriage (high rent/housing costs, university studies, stable career)",
            keywords: ["alquiler", "vivienda", "carisimos", "caros", "caro", "carrera", "estudios", "dinero"],
          },
        ],
        difficulty: "core",
        guideRef: "marriage-and-partnerships",
        strategy: "Combine sociological Area C vocabulary with ya no and cause connectives",
        hints: [
          "Use high-scoring terms like *familias monoparentales* (plural *-es*!), *convivir*, and *parejas de hecho*.",
          "Include *ya no es la única opción* or *mientras que antes…*, then explain the impact of housing costs (*los alquileres / la vivienda*) or careers.",
        ],
        commonError: "Writing *familias monoparentalas* (adjectives in *-al* pluralise to *-ales*) or listing opinions without contrasting past and present.",
      },
      {
        id: "personal-life-relationships-p3-q06",
        kind: "written",
        marks: 4,
        question:
          "Edexcel Paper 2 Functional Writing — School Advice Column (*Consultorio juvenil*, 4 marks — 60–75 words): A student writes: *«Acabo de cambiar de instituto, me siento muy solo y unos chicos se burlan de mí porque no llevo ropa de marca. ¿Qué debo hacer?»* Write a supportive Spanish reply addressing all four bullet points:\n- show empathy and reassure them about their self-esteem (*autoestima*)\n- explain why changing yourself to fit in (*encajar*) under peer pressure is harmful\n- give clear advice using **te aconsejo que + present subjunctive**\n- describe one quality of a loyal friend they should look for (ideally with subjunctive)",
        modelAnswer:
          "Siento mucho que estés pasando un mal momento, pero recuerda que tu autoestima no depende de la ropa de marca. Cambiar tu personalidad solo para encajar por la presión del grupo nunca trae felicidad. Te aconsejo que hables con tu tutor y que te apuntes a un club donde conozcas a personas con tus aficiones. Busca un amigo leal que sea sincero y que te acepte tal como eres.",
        markScheme: [
          {
            point: "Expresses empathy and protects the student's self-esteem (siento mucho, ánimo, autoestima, confianza en uno mismo)",
            keywords: ["autoestima", "confianza", "siento mucho", "animo", "no depende"],
          },
          {
            point: "Explains the harm of peer pressure and trying to fit in (encajar, presión del grupo, burlarse)",
            keywords: ["encajar", "presion del grupo", "presion", "burlarse", "burlan"],
          },
          {
            point: "Gives advice with a WEIRDO subjunctive trigger (te aconsejo que / te recomiendo que + tú subjunctive: hables, busques, apuntes, ignores)",
            keywords: ["aconsejo que", "recomiendo que", "sugiero que", "hables", "busques", "apuntes", "ignores"],
          },
          {
            point: "Describes a desired friend quality (que sea leal/sincero, que acepte, que respete, que apoye, que sepa escuchar)",
            keywords: ["que sea", "acepte", "respete", "apoye", "sepa", "leal", "sincer"],
          },
        ],
        difficulty: "core",
        guideRef: "friends-and-peer-pressure",
        strategy: "Combine WEIRDO advice subjunctive (te aconsejo que) with ideal-friend subjunctive",
        hints: [
          "Match your advice verb to *tú* (*te aconsejo que hables / te apuntes / busques*) in the present subjunctive!",
          "Close with a hypothetical relative clause (*Busca un amigo que sea leal y que te acepte tal como eres*) for top-band grammar.",
        ],
        commonError: "Using present indicative after *te aconsejo que* (*te aconsejo que hablas*) instead of subjunctive *hables*.",
      },
      {
        id: "personal-life-relationships-p3-q07",
        kind: "written",
        marks: 4,
        question:
          "Edexcel Paper 2 Question 6 (Short Writing — Email to an Exchange Partner, 4 marks — 60–75 words): Write an email in Spanish to your Spanish exchange partner about a sibling or cousin. You MUST address all four bullet points:\n- describe their physical appearance and personality (watch gender agreement and false friends!)\n- explain why you usually get along well (*tener mucho en común / apoyarse*)\n- narrate a small disagreement you had recently and how you reconciled (*discutir / malentendido / hacer las paces*)\n- say what you would like to do together with your partner and family next summer",
        modelAnswer:
          "¡Hola, Mateo! Quiero hablarte de mi hermana mayor, Clara: tiene el pelo rizado y pecas, y es muy sensata y habladora. Normalmente nos llevamos de maravilla porque tenemos mucho en común y nos apoyamos siempre. La semana pasada discutimos por un malentendido tonto sobre el ordenador, pero enseguida nos perdonamos e hicimos las paces. El próximo verano me gustaría visitar la costa contigo y mi familia.",
        markScheme: [
          {
            point: "Describes physical appearance and personality accurately (pelo rizado/liso/ondulado, pecas, gafas, sensata, habladora, cariñoso, comprensivo)",
            keywords: ["pelo", "pecas", "gafas", "sensat", "hablador", "carinos", "comprensiv", "madur"],
          },
          {
            point: "Explains positive bond using reciprocal verbs or relationship idioms (nos llevamos, tenemos mucho en común, nos apoyamos, confío en)",
            keywords: ["nos llevamos", "en comun", "nos apoyamos", "confio en", "me llevo"],
          },
          {
            point: "Narrates a recent argument and making up in the Preterite (discutimos, nos peleamos, malentendido, nos perdonamos, hicimos las paces, nos reconciliamos)",
            keywords: ["discutimos", "peleamos", "malentendido", "paces", "reconciliamos", "perdon"],
          },
          {
            point: "States a future or conditional plan with the exchange partner (me gustaría, vamos a, iremos, contigo, próximo verano)",
            keywords: ["gustaria", "vamos a", "iremos", "contigo", "verano", "proximo"],
          },
        ],
        difficulty: "core",
        guideRef: "family-and-descriptions",
        strategy: "Balance Present description, Preterite reconciliation, and Conditional future wish",
        hints: [
          "Check adjectives carefully: *sensato/a* = sensible (not *sensible*!), and *-dor* adds *-a* in the feminine (*habladora*, *trabajadora*).",
          "For bullet 3, use Preterite *discutimos / nos peleamos* + *hicimos las paces* or *nos reconciliamos*, and use **contigo** in bullet 4!",
        ],
        commonError: "Writing *sensible* for 'sensible', writing masculine *habladores* for a sister, or writing *con ti* instead of *contigo*.",
      },
      {
        id: "personal-life-relationships-p3-q08",
        kind: "written",
        marks: 4,
        question:
          "Edexcel Translation into Spanish (4 marks — Subjunctive & Preposition Precision): Translate this paragraph into accurate Grade-9 Spanish:\n*\"Peer pressure influences many young people, and sometimes a student feels isolated when classmates make fun of them. However, my parents always give me good advice and tell me to choose loyal friends who know how to keep a secret.\"*",
        modelAnswer:
          "La presión del grupo influye en muchos jóvenes, y a veces un alumno se siente aislado cuando sus compañeros se burlan de él. Sin embargo, mis padres siempre me dan buenos consejos y me dicen que elija amigos leales que sepan guardar un secreto.",
        markScheme: [
          {
            point: "Translates peer pressure and influir en accurately (La presión del grupo influye en muchos jóvenes)",
            keywords: ["presion del grupo", "influye en"],
          },
          {
            point: "Uses reflexive stem-changer sentirse aislado and burlarse de (se siente aislado, se burlan de)",
            keywords: ["se siente aislado", "se sienten aislados", "se burlan de"],
          },
          {
            point: "Uses countable plural buenos consejos for general advice (me dan buenos consejos)",
            keywords: ["buenos consejos"],
          },
          {
            point: "Applies present subjunctive after telling/advising and hypothetical relative (que elija/escoja + que sepan guardar un secreto)",
            keywords: ["elija", "escoja", "sepan guardar"],
          },
        ],
        difficulty: "challenge",
        guideRef: "friends-and-peer-pressure",
        strategy: "Lock in influir en, plural consejos, and dual present subjunctives (elija / sepan)",
        hints: [
          "Check fixed prepositions: *influir **en*** and *burlarse **de***, plus countable plural **buenos consejos**.",
          "Both *me dicen que* (indirect command) and *amigos leales que…* (hypothetical ideal friends) trigger the **present subjunctive** (*elija* with *g → j*, and DISHES *sepan*)!",
        ],
        commonError: "Writing *influye a*, singular *buen consejo*, misspelled *eliga*, or indicative *saben guardar*.",
      },
      {
        id: "personal-life-relationships-p3-q09",
        kind: "written",
        marks: 5,
        question:
          "Edexcel Paper 2 Question 7 (Extended Essay — 130–150 words, 5 marks): Write a balanced Spanish essay debating modern partnerships and late independence (*la emancipación tardía*). To earn all **5 marks**, include:\n- why young adults in countries like Spain delay moving out and often choose to cohabit (*convivir*)\n- one counterargument supporting formal marriage (*el matrimonio*)\n- one authentic Hispanic cultural reference (e.g. *los dos apellidos* or *parejas de hecho*)\n- a future time clause using **cuando + present subjunctive** (*cuando me independice / cuando termine*)\n- a hypothetical **si + imperfect subjunctive + conditional** sentence about your ideal partner or family",
        modelAnswer:
          "Hoy en día, en países como España, muchos adultos jóvenes retrasan el momento de independizarse hasta casi los treinta años debido a los alquileres elevados y prefieren convivir sin celebrar una boda costosa. Por otro lado, muchas personas valoran el matrimonio porque aporta compromiso, seguridad legal y estabilidad emocional para criar a los hijos. Me llama mucho la atención la costumbre hispana de llevar dos apellidos y conservar el propio apellido al casarse, lo cual refleja la igualdad en la pareja, al igual que el reconocimiento de las parejas de hecho. En cuanto a mi futuro, cuando me independice y tenga un empleo estable, ahorraré antes de formar una familia. Además, si encontrara a una pareja sensata y comprensiva que compartiera mis valores, me casaría en una ceremonia íntima con mis seres queridos.",
        markScheme: [
          {
            point: "Explains delayed independence and cohabitation with socio-economic reasons (independizarse, alquileres/vivienda, convivir, boda costosa)",
            keywords: ["independizarse", "alquiler", "vivienda", "convivir", "emancipacion"],
          },
          {
            point: "Gives a balanced counterargument supporting formal marriage (por otro lado, sin embargo, estabilidad, compromiso, seguridad)",
            keywords: ["por otro lado", "sin embargo", "estabilidad", "compromiso", "seguridad"],
          },
          {
            point: "Integrates a Hispanic cultural insight (dos apellidos, parejas de hecho, igualdad, conservar el apellido)",
            keywords: ["dos apellidos", "apellidos", "parejas de hecho", "igualdad"],
          },
          {
            point: "Uses future cuando + present subjunctive accurately (cuando me independice, cuando termine, cuando tenga, cuando encuentre)",
            keywords: ["cuando me independice", "cuando termine", "cuando tenga", "cuando acabe", "cuando encuentre"],
          },
          {
            point: "Uses a Type-2 hypothetical si-clause (si encontrara/tuviera/pudiera + conditional me casaría/formaría/viviría)",
            keywords: ["encontrara", "tuviera", "pudiera", "casaria", "formaria", "viviria"],
          },
        ],
        difficulty: "challenge",
        guideRef: "marriage-and-partnerships",
        strategy: "Weave cultural context, balanced connectives, future cuando + subjunctive, and Type-2 si-clause",
        hints: [
          "Structure cleanly: paragraph 1 = *convivir / alquileres* vs *por otro lado, el matrimonio*; paragraph 2 = Hispanic culture (*dos apellidos* / *parejas de hecho*); paragraph 3 = personal future.",
          "Double-check the *-zar → -ce* shift in *cuando me independice* and remember NEVER to put the conditional right after *si* (*si encontrara… me casaría*)!",
        ],
        commonError: "Writing future tense after *cuando* (*cuando me independizaré*) or conditional after *si* (*si encontraría*).",
      },
      {
        id: "personal-life-relationships-p3-q10",
        kind: "written",
        marks: 6,
        question:
          "Edexcel Paper 2 Question 7 (Extended Article — 130–150 words, 6 marks): Write an article for a Spanish youth website entitled *«Amistades reales frente a las redes sociales»*. To earn all **6 marks**, include:\n- how social media increases peer pressure and damages teenagers' self-esteem\n- a contrast between online followers and real-life loyal friends (*más vale… que…* or *mientras que*)\n- an ideal-friend description using **present subjunctive** (*que sea / que sepa / que no juzgue*)\n- a negative existential subjunctive clause (*no hay nadie que…* or *no conozco a nadie que…*)\n- a past anecdote combining **Imperfect + Preterite** about how real friends helped you\n- constructive advice using **aconsejar / recomendar que + subjunctive** or a **si + imperfect subjunctive** clause",
        modelAnswer:
          "En la actualidad, las redes sociales influyen enormemente en la autoestima juvenil porque la presión del grupo empuja a muchos adolescentes a aparentar una vida perfecta para encajar. Sin embargo, más vale tener tres amigos leales en la vida real que mil seguidores desconocidos, mientras que detrás de una pantalla es fácil criticar sin empatía. Para mí, es imprescindible encontrar un amigo verdadero que sea sincero, que sepa guardar secretos y que no me juzgue por mis errores. De hecho, no hay nadie que se sienta feliz cuando otros se burlan de él por internet. Antes me importaba demasiado el número de «me gusta», pero el curso pasado atravesé una etapa complicada y mis amigos reales me escucharon y me apoyaron sin condiciones. Por eso, aconsejo a todos los jóvenes que valoren la lealtad auténtica; si pudieran pasar menos horas conectados, disfrutarían mucho más de sus amistades.",
        markScheme: [
          {
            point: "Explains how social media fuels peer pressure and affects self-esteem (redes sociales, influyen en, autoestima, presión del grupo, encajar)",
            keywords: ["redes sociales", "influyen", "autoestima", "presion del grupo", "encajar"],
          },
          {
            point: "Contrasts online followers with real-life loyal friends (más vale, seguidores, vida real, mientras que, en cambio)",
            keywords: ["mas vale", "seguidores", "vida real", "mientras que", "en cambio"],
          },
          {
            point: "Uses hypothetical ideal-friend subjunctive accurately (que sea, que sepa, que no juzgue, que apoye, que acepte)",
            keywords: ["que sea", "que sepa", "juzgue", "apoye", "acepte"],
          },
          {
            point: "Uses negative existential subjunctive accurately (no hay nadie que, no conozco a nadie que, se sienta)",
            keywords: ["no hay nadie que", "no conozco a nadie que", "ningun amigo que", "se sienta"],
          },
          {
            point: "Contrasts past Imperfect background with a specific Preterite episode (antes me importaba / era + el curso/año pasado + escucharon / apoyaron / ayudó)",
            keywords: ["antes", "importaba", "era", "curso pasado", "ano pasado", "escucharon", "apoyaron", "ayudo"],
          },
          {
            point: "Provides forward-looking advice using WEIRDO subjunctive or Type-2 si-clause (aconsejo que, recomiendo que, valoren, elijan, pudieran, disfrutarían)",
            keywords: ["aconsejo", "recomiendo", "valoren", "elijan", "pudieran", "disfrutarian"],
          },
        ],
        difficulty: "challenge",
        guideRef: "friends-and-peer-pressure",
        strategy: "Layer three subjunctive triggers (ideal relative, negative existential, advice) plus Imperfect/Preterite contrast",
        hints: [
          "Use *influyen en la autoestima*, *más vale… que…*, and *un amigo que sea… que sepa… y que no me juzgue* (*g → gu*!).",
          "Include *no hay nadie que se sienta feliz…*, a brief *antes… pero el curso pasado…* story, and finish with *aconsejo que valoren…* or *si pudieran… disfrutarían*.",
        ],
        commonError: "Using indicative *se siente* after *no hay nadie que* or misspelling subjunctive *juzgue* as *juzge*.",
      },
    ],
  },
  {
    id: "personal-life-relationships-p4",
    title: "Written Paper 4 — Childhood Memories, Generation Gap & Inspiring Role Models",
    questions: [
      {
        id: "personal-life-relationships-p4-q01",
        kind: "written",
        marks: 2,
        question:
          "Edexcel Translation into Spanish (2 marks) — Translate this childhood memory accurately using the **Imperfect** and **solía + infinitive**:\n*\"When I was little, I used to play hide-and-seek in the square, and every Sunday my cousins and I went to the beach and watched cartoons together.\"*",
        modelAnswer:
          "Cuando era pequeño, solía jugar al escondite en la plaza, y todos los domingos mis primos y yo íbamos a la playa y veíamos dibujos animados juntos.",
        markScheme: [
          {
            point: "Uses Imperfect era and solía jugar al escondite for childhood stage and habit (Cuando era pequeño/a, solía jugar al escondite)",
            keywords: ["cuando era", "solia jugar", "escondite"],
          },
          {
            point: "Uses accented nosotros Imperfect irregulars íbamos and veíamos alongside dibujos animados",
            keywords: ["ibamos", "veiamos", "dibujos animados"],
          },
        ],
        difficulty: "warmup",
        guideRef: "childhood-memories-imperfect",
        strategy: "Combine SIV irregulars (era, íbamos, veíamos) with solía + infinitive",
        hints: [
          "Both *cuando era pequeño/a* and *solía jugar al escondite* use the **Imperfect** (never Preterite *fui* or *solí*!).",
          "Check accents on the *nosotros* Imperfect forms of *ir* (**íbamos**) and *ver* (**veíamos** — keep the stem *e*!).",
        ],
        commonError: "Using Preterite *fui / fuimos*, omitting accents on *íbamos* / *veíamos*, or dropping the *e* to write *víamos*.",
      },
      {
        id: "personal-life-relationships-p4-q02",
        kind: "written",
        marks: 3,
        question:
          "Examiner Error Hunt (3 marks) — A Year 11 student wrote this role-model sentence containing **three** classic IGCSE mistakes:\n*«Siempre admiro mi tía: da bueno ejemplo y sueña de inspirar.»*\nRewrite the **entire sentence** in accurate Spanish, fixing all three errors.",
        modelAnswer:
          "Siempre admiro a mi tía: da buen ejemplo y sueña con inspirar.",
        markScheme: [
          {
            point: "Inserts mandatory personal a before specific person mi tía (admiro a mi tía)",
            keywords: ["admiro a mi tia", "a mi tia"],
          },
          {
            point: "Applies apocopation bueno → buen before masculine singular ejemplo (buen ejemplo)",
            keywords: ["buen ejemplo"],
          },
          {
            point: "Uses fixed preposition con after soñar (sueña con inspirar)",
            keywords: ["suena con"],
          },
        ],
        difficulty: "warmup",
        guideRef: "role-models",
        strategy: "Fix personal a, apocopated buen, and fixed preposition soñar con",
        hints: [
          "Check 1 & 2: *Mi tía* is a specific person receiving the action of *admiro*, and *bueno* shortens before a masculine singular noun (*ejemplo*)!",
          "Check 3: Never translate 'dreams of' with *de* — Spanish always pairs *soñar* with **con**.",
        ],
        commonError: "Omitting personal *a* (*admiro mi tía*), leaving *bueno ejemplo* unshortened, or writing *sueña de*.",
      },
      {
        id: "personal-life-relationships-p4-q03",
        kind: "written",
        marks: 3,
        question:
          "Edexcel Paper 1/2 Reading Comprehension (3 marks) — Read this dialogue between Diego and his father about the generation gap:\n*«—Papá, en mi opinión eres demasiado estricto con la hora de volver los sábados; todos mis amigos llegan a medianoche.*\n*—Diego, cuando yo tenía tu edad, llegaba a casa a las diez y durante la cena nadie miraba el móvil porque valorábamos el diálogo en familia. No quiero discutir contigo, solo me preocupo por tu seguridad y por que pasemos tiempo juntos.»*\nAnswer all three parts in **English**:\n- (a) Why is Diego complaining to his father? (1 mark)\n- (b) Give **two** things Diego's father says were different when he was Diego's age. (1 mark)\n- (c) What two reasons does the father give for his attitude? (1 mark)",
        modelAnswer:
          "(a) Diego thinks his father is too strict about his Saturday curfew because all his friends get home at midnight. (b) When his father was Diego's age, he got home at ten o'clock and nobody looked at a mobile phone during dinner. (c) He says he worries about Diego's safety and wants them to spend time together.",
        markScheme: [
          {
            point: "Explains Diego thinks his father is too strict about his Saturday curfew / return time compared to friends coming home at midnight",
            keywords: ["strict", "curfew", "midnight", "saturday"],
          },
          {
            point: "Identifies two past habits: returning home at ten o'clock and nobody checking phones during dinner / valuing family conversation",
            keywords: ["ten", "10", "phone", "mobile", "dinner"],
          },
          {
            point: "Identifies the father's two motives: worrying about Diego's safety and wanting them to spend time together",
            keywords: ["safety", "safe", "time together", "spend time"],
          },
        ],
        difficulty: "core",
        guideRef: "childhood-memories-imperfect",
        strategy: "Track Imperfect past habits (llegaba, nadie miraba) and present motives (seguridad, tiempo juntos)",
        hints: [
          "Look at *demasiado estricto* and *medianoche* for part (a), then *a las diez* and *durante la cena nadie miraba el móvil* for part (b).",
          "In part (c), decode *me preocupo por tu seguridad* ('safety') and *pasemos tiempo juntos*.",
        ],
        commonError: "Confusing *medianoche* ('midnight') with 'midday' (*mediodía*) or overlooking the second detail required in parts (b) and (c).",
      },
      {
        id: "personal-life-relationships-p4-q04",
        kind: "written",
        marks: 3,
        question:
          "Edexcel Paper 2 Reading Comprehension (3 marks) — Read this Spanish magazine profile of Spanish Paralympic legend Teresa Perales:\n*«A los diecinueve años, Teresa Perales perdió la movilidad en las piernas por una enfermedad nerviosa. Lejos de rendirse, aprendió a nadar con ayuda de su entrenador, superó enormes obstáculos y logró convertirse en una de las deportistas paralímpicas más premiadas de la historia. Hoy inspira a miles de jóvenes a luchar por sus sueños.»*\nAnswer all three parts in **English**:\n- (a) What happened to Teresa Perales at age nineteen? (1 mark)\n- (b) How did she respond instead of giving up? (1 mark)\n- (c) What impact does she have on young people today? (1 mark)",
        modelAnswer:
          "(a) At nineteen, she lost mobility in her legs because of a nerve illness. (b) Far from giving up, she learned to swim with her coach's help, overcame huge obstacles, and became one of the most decorated Paralympic athletes in history. (c) Today she inspires thousands of young people to fight for their dreams.",
        markScheme: [
          {
            point: "States she lost mobility in her legs due to a nerve illness/disease at nineteen",
            keywords: ["mobility", "legs", "illness", "disease"],
          },
          {
            point: "Explains she learned to swim, overcame huge obstacles, and became one of the most decorated/awarded Paralympic athletes",
            keywords: ["swim", "obstacles", "paralympic", "decorated", "awarded", "medals"],
          },
          {
            point: "States she inspires thousands of young people to fight for their dreams",
            keywords: ["inspires", "thousands", "fight for", "dreams"],
          },
        ],
        difficulty: "core",
        guideRef: "role-models",
        strategy: "Decode lejos de rendirse ('far from giving up') and Preterite achievement sequence",
        hints: [
          "*Perdió la movilidad en las piernas* = lost mobility in her legs; *lejos de rendirse* = far from giving up.",
          "*Más premiadas* comes from *premio* ('award/prize'), meaning 'most awarded/decorated'.",
        ],
        commonError: "Misreading *lejos de rendirse* as saying she gave up, or guessing *premiadas* means 'wealthy'.",
      },
      {
        id: "personal-life-relationships-p4-q05",
        kind: "written",
        marks: 3,
        question:
          "Edexcel Translation into Spanish (3 marks — Imperfect vs Preterite Precision): Translate into Spanish, checking accents and aspect shifts carefully:\n*\"When I was seven years old, we used to spend every August in my grandparents' village and we watched the stars at night. However, the year I turned eleven, my grandparents moved to the city.\"*",
        modelAnswer:
          "Cuando tenía siete años, solíamos pasar todos los agostos en el pueblo de mis abuelos y veíamos las estrellas por la noche. Sin embargo, el año en que cumplí once años, mis abuelos se mudaron a la ciudad.",
        markScheme: [
          {
            point: "Expresses past background age accurately with Imperfect tener (Cuando tenía siete años)",
            keywords: ["tenia siete", "tenia 7"],
          },
          {
            point: "Uses Imperfect solíamos and accented irregular veíamos for repeated childhood habits (solíamos pasar, veíamos las estrellas)",
            keywords: ["soliamos", "veiamos"],
          },
          {
            point: "Switches to Preterite for single completed milestones (cumplí once años, se mudaron a la ciudad)",
            keywords: ["cumpli", "se mudaron"],
          },
        ],
        difficulty: "core",
        guideRef: "childhood-memories-imperfect",
        strategy: "Separate Imperfect childhood background (tenía, solíamos, veíamos) from Preterite milestones (cumplí, se mudaron)",
        hints: [
          "Past age takes Imperfect **tenía** (never *era*!), and repeated childhood routines take **solíamos pasar** and **veíamos**.",
          "Turning eleven (*cumplí once años*) and moving house (*se mudaron*) happened once → switch cleanly to the **Preterite**!",
        ],
        commonError: "Writing *Cuando era siete años* or leaving *cumplí* and *se mudaron* in the Imperfect.",
      },
      {
        id: "personal-life-relationships-p4-q06",
        kind: "written",
        marks: 4,
        question:
          "Edexcel Paper 3 Speaking Presentation (4 marks — 60–75 words): Prepare a Spanish presentation describing a public figure who serves as a role model for young people (e.g. Rigoberta Menchú, Shakira, Teresa Perales, or another inspiring figure). You MUST include:\n- who the person is and why you admire them (applying the personal *a* or relative *a quien*)\n- two precise character adjectives (checking gender agreement)\n- two completed achievements in the **Preterite** (check accents!)\n- why they are an inspiring role model or good example for today's youth",
        modelAnswer:
          "La persona a quien más admiro en el mundo público es Rigoberta Menchú, una activista guatemalteca incansable y valiente. Aunque creció en una familia indígena con pocos recursos, nunca se rindió: defendió los derechos humanos y ganó el Premio Nobel de la Paz en 1992. Para mí, es un gran modelo a seguir y un buen ejemplo porque enseña a los jóvenes a luchar por la igualdad y la justicia.",
        markScheme: [
          {
            point: "Introduces the role model with personal a / a quien (la persona a quien más admiro, admiro a/al, respeto a)",
            keywords: ["a quien", "admiro a", "admiro al", "respeto a"],
          },
          {
            point: "Uses precise character adjectives with accurate gender agreement (incansable, valiente, generosa, trabajadora, decidida, solidaria)",
            keywords: ["incansable", "valiente", "generos", "trabajador", "decidid", "solidari", "sensat"],
          },
          {
            point: "Narrates completed milestones in the Preterite with accurate accents/stems (ganó, fundó, defendió, superó, consiguió, logró, ayudó, se rindió)",
            keywords: ["gano", "fundo", "defendio", "supero", "consiguio", "logro", "ayudo", "rindio"],
          },
          {
            point: "Explains their positive influence using un modelo a seguir / un buen ejemplo and luchar por / inspirar",
            keywords: ["modelo a seguir", "buen ejemplo", "luchar por", "inspira", "igualdad"],
          },
        ],
        difficulty: "core",
        guideRef: "role-models",
        strategy: "Pair a quien más admiro with Preterite milestones and masculine un modelo a seguir",
        hints: [
          "Remember *un modelo a seguir* and *un buen ejemplo* stay **masculine** even when talking about an inspiring woman!",
          "Double-check accents on 3rd-person singular preterite verbs (*ganó, fundó, defendió, superó, logró*) so they aren't confused with *yo* present.",
        ],
        commonError: "Writing *una modela a seguir*, omitting *a* before *quien*, or dropping final preterite accents (*gano*, *fundo*).",
      },
      {
        id: "personal-life-relationships-p4-q07",
        kind: "written",
        marks: 4,
        question:
          "Edexcel Paper 2 Question 6 (Short Writing — School Magazine Column, 4 marks — 60–75 words): Write a short Spanish column comparing your childhood with your life as a Year 11 student today. Address all four bullet points:\n- what you were like and where you lived as a child (Imperfect)\n- two hobbies or games you used to enjoy (*solía + infinitive* or Imperfect)\n- how your daily routine and responsibilities have changed today (*en cambio / mientras que hoy en día*)\n- one childhood habit or value you hope to keep in the future",
        modelAnswer:
          "Cuando era niña, vivía en un pueblo tranquilo y era bastante callada. De pequeña solía jugar al escondite con mis vecinos y todos los sábados veía dibujos animados con mi abuelo. En cambio, hoy en día tengo muchas responsabilidades académicas y suelo repasar cada tarde para mis exámenes. En el futuro espero conservar la curiosidad de mi niñez y pasar siempre tiempo al aire libre con mi familia.",
        markScheme: [
          {
            point: "Describes childhood background and character in the Imperfect (cuando era niño/a, vivía, tenía, era callado/hablador)",
            keywords: ["cuando era", "vivia", "tenia", "callad", "pequen"],
          },
          {
            point: "Narrates two childhood pastimes using solía + infinitive or Imperfect (solía jugar, escondite, dibujos animados, veía, íbamos, jugaba)",
            keywords: ["solia", "soliamos", "escondite", "dibujos animados", "veia", "jugaba", "ibamos"],
          },
          {
            point: "Contrasts childhood with present routine using a contrast connective and Present tense (en cambio, mientras que, hoy en día, suelo, ahora)",
            keywords: ["en cambio", "mientras que", "hoy en dia", "suelo", "ahora"],
          },
          {
            point: "States a future hope or plan to retain a childhood habit/value (en el futuro, espero, me gustaría, conservar, mantener, seguiré)",
            keywords: ["futuro", "espero", "gustaria", "conservar", "mantener", "seguire"],
          },
        ],
        difficulty: "core",
        guideRef: "childhood-memories-imperfect",
        strategy: "Span Imperfect (solía), Present contrast (en cambio, suelo), and Future intent (en el futuro)",
        hints: [
          "Pair *De pequeño/a solía…* (Imperfect) with *En cambio, hoy en día suelo…* (Present) for an instant Grade-9 parallel contrast!",
          "Keep your final bullet clearly future-focused (*En el futuro espero conservar…* or *Me gustaría mantener…*).",
        ],
        commonError: "Using Preterite *cuando fui niño* for childhood background or repeating *solía* for present habits instead of switching to *suelo*.",
      },
      {
        id: "personal-life-relationships-p4-q08",
        kind: "written",
        marks: 4,
        question:
          "Edexcel Translation into Spanish (4 marks — Three-Tense Role-Model Tribute): Translate into accurate Grade-9 Spanish:\n*\"The person whom I admire most is my coach because, although he did not have many resources when he was young, he overcame a serious injury and founded a free club. In the future I dream of following his good example.\"*",
        modelAnswer:
          "La persona a quien más admiro es mi entrenador porque, aunque no tenía muchos recursos cuando era joven, superó una lesión grave y fundó un club gratuito. En el futuro sueño con seguir su buen ejemplo.",
        markScheme: [
          {
            point: "Preserves personal a before human relative pronoun quien (La persona a quien más admiro)",
            keywords: ["a quien mas admiro", "a la que mas admiro"],
          },
          {
            point: "Uses Imperfect for past background adversity (aunque no tenía muchos recursos cuando era joven)",
            keywords: ["no tenia", "era joven", "recursos"],
          },
          {
            point: "Uses accented 3rd-person singular Preterite for completed achievements (superó una lesión grave y fundó un club)",
            keywords: ["supero", "fundo", "creo"],
          },
          {
            point: "Combines soñar con + infinitive and apocopated buen ejemplo (sueño con seguir su buen ejemplo)",
            keywords: ["sueno con", "buen ejemplo"],
          },
        ],
        difficulty: "challenge",
        guideRef: "role-models",
        strategy: "Unite a quien, Imperfect vs Preterite contrast, soñar con, and apocopated buen",
        hints: [
          "Don't drop the personal *a* in *La persona **a quien** más admiro*!",
          "Check accents on *tenía*, *superó*, and *fundó*, use *soñar **con***, and shorten *bueno → **buen*** before *ejemplo*.",
        ],
        commonError: "Omitting *a* in *a quien más admiro*, dropping accents on *superó / fundó*, or writing *sueño de seguir*.",
      },
      {
        id: "personal-life-relationships-p4-q09",
        kind: "written",
        marks: 5,
        question:
          "Edexcel Paper 2 Question 7 (Extended Essay — 130–150 words, 5 marks): Write a balanced Spanish essay entitled *«La brecha generacional: ¿vivían mejor nuestros abuelos?»*. To earn all **5 marks**, include:\n- two aspects of your grandparents' youth narrated in the **Imperfect** (*en aquella época*, *solían*, *eran*, *iban*)\n- a balanced contrast with modern teenage life (*mientras que hoy en día*, *en cambio* — both advantages and drawbacks)\n- one specific past interaction (**Preterite**) when you learned something valuable from an older relative\n- a **Type-2 *si* clause** (*si + imperfect subjunctive + conditional*) on how families could bridge the generation gap\n- a **present subjunctive** conclusion (*es fundamental que…* / *espero que…*) on respecting older generations",
        modelAnswer:
          "La brecha generacional es un tema muy actual porque la juventud de nuestros abuelos era muy diferente a la nuestra. En aquella época no tenían teléfonos inteligentes ni internet, pero solían pasar horas charlando en la plaza con los vecinos y todos los niños iban andando al colegio. En cambio, hoy en día los adolescentes tenemos mejores oportunidades educativas y acceso inmediato a la información, mientras que muchos jóvenes están demasiado pegados a las pantallas. El verano pasado entrevisté a mi abuelo para un proyecto escolar y me contó cómo superó la falta de recursos en su pueblo; esa charla me enseñó a valorar su sacrificio. Si las familias hablaran más durante la sobremesa sin mirar el móvil, habría menos malentendidos entre generaciones. En conclusión, es fundamental que los jóvenes escuchemos a nuestros mayores y aprendamos de su experiencia.",
        markScheme: [
          {
            point: "Describes grandparents' youth accurately in the Imperfect (en aquella época, tenían, solían, pasaban, eran, iban)",
            keywords: ["aquella epoca", "solian", "tenian", "pasaban", "eran", "iban"],
          },
          {
            point: "Balances advantages and drawbacks of modern youth with contrast connectives (en cambio, mientras que, hoy en día, pantallas, oportunidades)",
            keywords: ["en cambio", "mientras que", "hoy en dia", "pantallas", "oportunidades", "tecnologia"],
          },
          {
            point: "Narrates a specific past episode with an older relative in the Preterite (el verano/año pasado, entrevisté, me contó, aprendí, enseñó, superó)",
            keywords: ["pasado", "entreviste", "conto", "aprendi", "enseno", "supero", "hizo"],
          },
          {
            point: "Constructs an accurate Type-2 si-clause (si… hablaran/pasaran/escucharan + habría/existiría/sería)",
            keywords: ["hablaran", "pasaran", "escucharan", "dejaran", "habria", "existiria", "seria"],
          },
          {
            point: "Concludes with a present subjunctive recommendation (es fundamental/importante que, espero que + escuchemos/aprendamos/valoremos/respeten)",
            keywords: ["es fundamental que", "es importante que", "espero que", "escuchemos", "aprendamos", "valoremos", "respeten"],
          },
        ],
        difficulty: "challenge",
        guideRef: "childhood-memories-imperfect",
        strategy: "Blend Imperfect nostalgia, Present contrast, Preterite anecdote, Type-2 si-clause, and subjunctive finale",
        hints: [
          "Use *En aquella época… solían… iban…* alongside *En cambio, hoy en día… pegados a las pantallas* for crisp contrast.",
          "Check your two complex structures: unaccented *-ran* in *si las familias hablaran… habría*, and *es fundamental que escuchemos / aprendamos*!",
        ],
        commonError: "Writing accented future *hablarán* inside the *si* clause instead of imperfect subjunctive *hablaran*, or using indicative *escuchamos* after *es fundamental que*.",
      },
      {
        id: "personal-life-relationships-p4-q10",
        kind: "written",
        marks: 6,
        question:
          "Edexcel Paper 2 Question 7 (Extended Letter — 130–150 words, 6 marks): Write a Spanish letter to a person who has been a role model in your life (a relative, teacher, or coach). To earn all **6 marks**, include:\n- an appropriate letter greeting and clear explanation of why you admire them (applying personal *a* or *admirar su…* accurately)\n- **Imperfect** background describing the challenges they faced earlier in life\n- two completed achievements in the **Preterite** (check accents and stem changes!)\n- a **para que + present subjunctive** clause explaining how their example motivates others\n- a **si + imperfect subjunctive + conditional** sentence expressing what you would do if you could follow in their footsteps\n- your own future dreams using **soñar con + infinitive** and **luchar por**",
        modelAnswer:
          "Querido tío Javier: Te escribo esta carta para darte las gracias por ser mi mayor modelo a seguir. Admiro tu paciencia incansable y siempre cuento a mis amigos cuánto respeto a mi tío por su generosidad. Cuando eras joven, tu familia era muy humilde y no tenías recursos ni libros suficientes para preparar tus exámenes. Sin embargo, nunca te rendiste: trabajaste por las tardes, conseguiste una beca de ingeniería y fundaste un centro gratuito de estudio en el barrio. Siempre organizas talleres solidarios para que todos los jóvenes podamos aprender y sigamos adelante sin miedo. Si pudiera heredar la mitad de tu valentía y tu buen ejemplo, sería una persona mucho más sensata. En el futuro sueño con estudiar arquitectura y luchar por viviendas accesibles para las familias necesitadas. Con muchísimo cariño, tu sobrino.",
        markScheme: [
          {
            point: "Uses letter conventions and expresses admiration with accurate personal a / non-personal direct object (querido/a, modelo a seguir, admiro, respeto a)",
            keywords: ["querid", "modelo a seguir", "admiro", "respeto a"],
          },
          {
            point: "Describes past background hardship in the Imperfect (cuando eras/era, vivías/vivía, no tenías/tenía, era humilde)",
            keywords: ["cuando eras", "cuando era", "tenias", "tenia", "vivias", "vivia", "humilde"],
          },
          {
            point: "Narrates two completed achievements in the Preterite (rendiste, trabajaste, conseguiste, fundaste, superaste, ganaste, superó, consiguió, fundó)",
            keywords: ["rendiste", "trabajaste", "conseguiste", "fundaste", "superaste", "ganaste", "supero", "consiguio", "fundo"],
          },
          {
            point: "Uses para que + present subjunctive accurately (para que… podamos/sigamos/aprendamos/luchemos)",
            keywords: ["para que", "podamos", "sigamos", "aprendamos", "luchemos", "crean"],
          },
          {
            point: "Includes a Type-2 si + imperfect subjunctive + conditional sentence (si pudiera/tuviera… sería/daría/seguiría/haría)",
            keywords: ["si pudiera", "si tuviera", "seria", "daria", "seguiria", "haria"],
          },
          {
            point: "Expresses future dreams using soñar con and luchar por (en el futuro, sueño con, luchar por)",
            keywords: ["sueno con", "luchar por", "en el futuro"],
          },
        ],
        difficulty: "challenge",
        guideRef: "role-models",
        strategy: "Maintain consistent tú/usted letter register across all 4 time frames plus para que + subjunctive and si-clause",
        hints: [
          "If addressing a relative in *tú*, keep your past verbs consistent (*cuando eras joven… no tenías… nunca te rendiste… conseguiste… fundaste*!).",
          "Include *para que podamos / sigamos* (remember *gu → g* in *sigamos*!), *si pudiera… sería*, and *en el futuro sueño con… y luchar por…*.",
        ],
        commonError: "Mixing *tú* and *él/ella* inconsistently within a direct letter, writing *siguamos* instead of *sigamos*, or writing *sueño de* instead of *sueño con*.",
      },
    ],
  },
];
