import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  {
    id: "world-around-us-m1",
    title: "Area D MCQ Paper 1 — Climate, Gender Traps & Eco-Action",
    questions: [
      {
        id: "world-around-us-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "climate-and-pollution",
        question:
          "Choose the grammatically accurate phrase to complete the sentence: *«El cambio climático es _______ para toda la humanidad.»*",
        options: [
          "un problema muy serio",
          "una problema muy seria",
          "un problema muy seria",
          "una problema muy serio",
        ],
        answerIndex: 0,
        hints: [
          "Check the gender of Greek-origin nouns ending in *-ma* such as *problema*, *clima*, and *sistema*.",
          "Because *problema* is masculine, both the indefinite article and the adjective must be masculine singular.",
        ],
        explanation:
          "**un problema muy serio** is right because *problema* is a Greek-origin masculine *-ma* noun, requiring masculine *un* and *serio* (not feminine *una* or *seria*).",
      },
      {
        id: "world-around-us-m1-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "climate-and-pollution",
        question:
          "Select the ONLY grammatically accurate phrase for *'clean drinking water'* in Spanish:",
        options: [
          "la agua limpia y potable",
          "el agua limpia y potable",
          "el agua limpio y potable",
          "un agua limpio y potable",
        ],
        answerIndex: 1,
        hints: [
          "What gender is the noun *agua*, and what happens to singular *la* immediately before a stressed initial *a-*?",
          "Singular *la* becomes *el* before stressed *a-*, yet *agua* stays feminine so any adjective modifying it must stay feminine!",
        ],
        explanation:
          "**el agua limpia y potable** is correct: *agua* is feminine (requiring feminine *limpia*), while singular *la* changes to *el* directly before stressed *a-* to avoid the double-*a* sound (*la agua* and masculine *limpio* are both wrong).",
      },
      {
        id: "world-around-us-m1-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "climate-and-pollution",
        question:
          "Which Spanish term means **'the greenhouse effect'**?",
        options: [
          "la capa de ozono",
          "la lluvia ácida",
          "el efecto invernadero",
          "la marea negra",
        ],
        answerIndex: 2,
        hints: [
          "*Un invernadero* is a glasshouse where plants trap heat.",
          "Eliminate *la capa de ozono* (ozone layer), *la lluvia ácida* (acid rain), and *la marea negra* (oil spill).",
        ],
        explanation:
          "**el efecto invernadero** means 'the greenhouse effect'. *La capa de ozono* is the ozone layer, *la lluvia ácida* is acid rain, and *la marea negra* is an oil spill.",
      },
      {
        id: "world-around-us-m1-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "climate-and-pollution",
        question:
          "Read the headline: *«La prolongada falta de lluvia en el sur de España ha provocado una grave _______ este verano.»* Which noun fits the gap?",
        options: [
          "inundación",
          "basura",
          "huella",
          "sequía",
        ],
        answerIndex: 3,
        hints: [
          "Look at the clue *la prolongada falta de lluvia* ('prolonged lack of rain').",
          "Contrast *inundación* (flood) with the word related to *seco* (dry).",
        ],
        explanation:
          "**sequía** ('drought') is caused by a prolonged lack of rain (*falta de lluvia*), whereas *inundación* means 'flood' (the exact opposite).",
      },
      {
        id: "world-around-us-m1-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "sustainability-and-action",
        question:
          "Complete the impersonal eco-advice: *«En casa, se debería _______ los aparatos eléctricos por la noche.»*",
        options: [
          "desenchufar",
          "desenchufamos",
          "desenchufando",
          "desenchufado",
        ],
        answerIndex: 0,
        hints: [
          "What verb form always follows modal and impersonal obligation structures like *se debe*, *se debería*, and *hay que*?",
          "Never put a conjugated verb or gerund directly after *se debería*.",
        ],
        explanation:
          "**desenchufar** (infinitive) is required directly after *se debería* ('one/people should unplug'); *desenchufamos* conjugates two verbs in a row.",
      },
      {
        id: "world-around-us-m1-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sustainability-and-action",
        question:
          "Which sentence accurately expresses **'In order to protect the planet, I use public transport'**?",
        options: [
          "Por proteger la planeta, uso el transporte público.",
          "Para proteger el planeta, uso el transporte público.",
          "Para protegiendo el planeta, uso el transporte público.",
          "Por proteger el planeta, uso el transporte público.",
        ],
        answerIndex: 1,
        hints: [
          "Check two traps at once: *por* vs *para* for purpose ('in order to'), and the gender of *planeta*.",
          "Purpose takes *para + infinitive* (never *por* and never the *-ndo* gerund), and *planeta* is masculine (*el planeta*).",
        ],
        explanation:
          "**Para proteger el planeta, uso el transporte público.** is right: *para + infinitive* expresses 'in order to', and *el planeta* is masculine (*por proteger* expresses cause/reason rather than purpose, and *protegiendo* misuses the gerund after a preposition).",
      },
      {
        id: "world-around-us-m1-q07",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "sustainability-and-action",
        question:
          "Complete the Grade-9 WEIRDO subjunctive sentence: *«Es imprescindible que todos nosotros _______ el medio ambiente.»*",
        options: [
          "protegemos",
          "protegamos",
          "protejamos",
          "protegeremos",
        ],
        answerIndex: 2,
        hints: [
          "*Es imprescindible que* triggers the present subjunctive.",
          "Start from present *yo* of *proteger* (*protejo*), drop *-o*, and keep the consonant shift that preserves the /x/ sound before *-a*!",
          "Writing *g* before *a* (*protegamos*) would change the pronunciation to a hard /g/.",
        ],
        explanation:
          "**protejamos** is the *nosotros* present subjunctive of *proteger* (from *yo protejo*, keeping **j** before *-amos*). *Protegemos* is present indicative, and *protegamos* misses the mandatory *g → j* spelling shift.",
      },
      {
        id: "world-around-us-m1-q08",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "sustainability-and-action",
        question:
          "In Spain, what should you throw into **el contenedor verde (el iglú)**?",
        options: [
          "Las cajas de cartón y los periódicos",
          "Las bolsas de plástico y las latas",
          "Las pilas usadas y los móviles viejos",
          "Las botellas y los tarros de vidrio",
        ],
        answerIndex: 3,
        hints: [
          "Recall Spain's street container colours: *azul* = paper/cardboard, *amarillo* = plastic packaging & cans, *verde* = ?",
          "Glass bottles and jars belong in the green igloo bin.",
        ],
        explanation:
          "**Las botellas y los tarros de vidrio** go into *el contenedor verde*. Cardboard/newspapers go into *el contenedor azul*, and plastic packaging/cans go into *el contenedor amarillo*.",
      },
      {
        id: "world-around-us-m1-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "global-and-social-issues",
        question:
          "Complete the sentence accurately: *«En mi ciudad, me _______ muchísimo el paro juvenil y la falta de vivienda.»*",
        options: [
          "preocupan",
          "preocupa",
          "preocupo",
          "preocupas",
        ],
        answerIndex: 0,
        hints: [
          "*Preocupar* works like *gustar*: the verb agrees with the things causing worry.",
          "Look at the compound subject *el paro juvenil y la falta de vivienda* — two things together make a plural subject!",
        ],
        explanation:
          "**preocupan** agrees with the plural compound subject (*el paro juvenil y la falta de vivienda*). *Preocupa* is only for a single noun or clause, and *preocupo* would make *yo* the subject (*me preocupo* = 'I get worried', which needs *por*).",
      },
      {
        id: "world-around-us-m1-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "global-and-social-issues",
        question:
          "Which word is an exact Edexcel 4SP1 synonym for **el desempleo**?",
        options: [
          "el desarrollo",
          "el paro",
          "el delito",
          "el vertedero",
        ],
        answerIndex: 1,
        hints: [
          "Both words mean 'unemployment' (*estar sin trabajo*).",
          "Eliminate *el desarrollo* (development), *el delito* (crime/offence), and *el vertedero* (landfill).",
        ],
        explanation:
          "**el paro** and **el desempleo** both mean 'unemployment'. *El desarrollo* means development, *el delito* means crime/offence, and *el vertedero* means landfill site.",
      },
      {
        id: "world-around-us-m1-q11",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "global-and-social-issues",
        question:
          "Complete the Grade-9 social-justice sentence: *«Es una vergüenza que todavía _______ tantos niños pasando hambre.»*",
        options: [
          "hay",
          "son",
          "haya",
          "hayan",
        ],
        answerIndex: 2,
        hints: [
          "*Es una vergüenza que* ('It is a disgrace that') is an emotional/impersonal judgement that triggers the present subjunctive.",
          "What is the present subjunctive of impersonal existential *hay* ('there are')?",
          "Existential *haber* ('there is / there are') NEVER takes a plural *-n*!",
        ],
        explanation:
          "**haya** is the 3rd-person singular present subjunctive of impersonal *haber* ('that there is/are'). *Hay* fails to use the subjunctive, and *hayan* is wrong because existential *haber* stays invariable in the singular even before plural *tantos niños*.",
      },
      {
        id: "world-around-us-m1-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "charity-and-volunteering",
        question:
          "Choose the grammatically accurate sentence about volunteering:",
        options: [
          "Los sábados ayudo los sin techo en un comedor social.",
          "Los sábados ayudo para los sin techo en un comedor social.",
          "Los sábados ayudo a los sin techos en un comedor social.",
          "Los sábados ayudo a los sin techo en un comedor social.",
        ],
        answerIndex: 3,
        hints: [
          "Check two rules: 1) Do human direct objects after *ayudar* need the personal *a*? 2) Does *los sin techo* add an *-s* to *techo*?",
          "*Los sin techo* literally means 'those without a roof', so *techo* stays singular, and *ayudar* requires personal *a* before people.",
        ],
        explanation:
          "**Los sábados ayudo a los sin techo en un comedor social.** includes the mandatory personal *a* before a human group (*a los sin techo*) and keeps *sin techo* invariable (never *sin techos*).",
      },
      {
        id: "world-around-us-m1-q13",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "charity-and-volunteering",
        question:
          "What does the charity phrase **recaudar fondos** mean in English?",
        options: [
          "to raise funds",
          "to waste money",
          "to sponsor a child",
          "to recycle cardboard",
        ],
        answerIndex: 0,
        hints: [
          "*Los fondos* = funds; *recaudar* = to collect/raise for a cause.",
          "Remember: 'to waste' is *malgastar* and 'to sponsor' is *apadrinar*.",
        ],
        explanation:
          "**to raise funds** is the meaning of *recaudar fondos* (e.g. *recaudamos quinientos euros para una ONG*).",
      },
      {
        id: "world-around-us-m1-q14",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "digital-media-and-tech",
        question:
          "Which Spanish noun phrase refers to **'fake news'** on social media?",
        options: [
          "las redes inalámbricas",
          "las noticias falsas",
          "las contraseñas seguras",
          "las aplicaciones gratuitas",
        ],
        answerIndex: 1,
        hints: [
          "*Una noticia* is a piece of news (NOT 'a notice'!).",
          "Combine *noticias* with the feminine plural adjective *falsas*.",
        ],
        explanation:
          "**las noticias falsas** means 'fake news'. Watch the false friend: *noticias* = news, whereas 'notices/ads' = *anuncios / avisos*.",
      },
      {
        id: "world-around-us-m1-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "digital-media-and-tech",
        question:
          "Complete the online-safety sentence: *«Piensa dos veces antes de _______ tu ubicación en las redes sociales.»*",
        options: [
          "compartes",
          "compartiendo",
          "compartir",
          "compartido",
        ],
        answerIndex: 2,
        hints: [
          "Look at the preposition *antes de* ('before -ing') right before the gap.",
          "In Spanish, every verb directly after a preposition (*antes de, después de, sin, para*) must be in the infinitive!",
        ],
        explanation:
          "**compartir** (infinitive) is required after the preposition *antes de*. English uses '-ing' ('before sharing'), which tempts learners into the trap *compartiendo*, but Spanish strictly requires the infinitive after prepositions.",
      },
      {
        id: "world-around-us-m1-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "climate-and-pollution",
        question:
          "Choose the grammatically accurate plural phrase to complete the sentence: *«Por culpa de los residuos industriales, _______ dañan gravemente la fauna marina.»*",
        options: [
          "los aguas contaminados",
          "el aguas contaminadas",
          "los aguas contaminadas",
          "las aguas contaminadas",
        ],
        answerIndex: 3,
        hints: [
          "Remember the true grammatical gender of *agua*: singular *el* only appears directly before stressed *a-* to avoid the double-*a* sound.",
          "In the plural, *las* ends in *-s*, so there is no vowel clash — both the article and the adjective show feminine plural agreement!",
        ],
        explanation:
          "**las aguas contaminadas** is correct because *agua* is a feminine noun: in the plural, the *-s* of *las* prevents a vowel clash, so both article (*las*) and adjective (*contaminadas*) stay feminine plural. Students often fall into the trap of writing *los aguas contaminados* by assuming singular *el agua* makes the noun masculine.",
      },
      {
        id: "world-around-us-m1-q17",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "sustainability-and-action",
        question:
          "In Spain, what should you place inside **el contenedor azul**?",
        options: [
          "Las botellas y los tarros de vidrio",
          "El papel, los periódicos y las cajas de cartón",
          "Las latas de refresco y los envases de plástico",
          "Las pilas gastadas y los aparatos electrónicos",
        ],
        answerIndex: 1,
        hints: [
          "Recall Spain's colour-coded recycling bins: green (*verde*) is glass, yellow (*amarillo*) is plastic packaging and cans, and blue (*azul*) is…?",
          "Look for the materials made from trees (*papel* and *cartón*).",
        ],
        explanation:
          "**El papel, los periódicos y las cajas de cartón** belong in *el contenedor azul*. A common exam trap is confusing *el contenedor azul* with *el contenedor verde* (glass bottles and jars) or *el contenedor amarillo* (plastic packaging and tin cans).",
      },
      {
        id: "world-around-us-m1-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "global-and-social-issues",
        question:
          "Complete the Grade-9 opinion opener accurately: *«_______ de mi ciudad es el aumento del coste de la vida para las familias jóvenes.»*",
        options: [
          "Lo más preocupante",
          "La más preocupante",
          "Lo más preocupantes",
          "El más preocupantes",
        ],
        answerIndex: 0,
        hints: [
          "Use the neuter article for abstract ideas ('The most worrying thing').",
          "After neuter *lo*, the adjective always remains in the singular form (*-e* or *-o*), never plural!",
        ],
        explanation:
          "**Lo más preocupante** uses neuter *lo* + singular adjective to express 'the most worrying thing'. Learners often mistakenly write feminine *La más preocupante* (trying to match an implied 'thing' / *cosa*) or add a plural *-s* (*preocupantes*), which clashes with neuter *lo*.",
      },
      {
        id: "world-around-us-m1-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "charity-and-volunteering",
        question:
          "Which volunteering sentence uses the **personal *a*** accurately — inserting it before people while omitting it before inanimate objects?",
        options: [
          "Donamos a ropa de segunda mano y apoyamos los refugiados.",
          "Donamos ropa de segunda mano y apoyamos los refugiados.",
          "Donamos a ropa de segunda mano y apoyamos a los refugiados.",
          "Donamos ropa de segunda mano y apoyamos a los refugiados.",
        ],
        answerIndex: 3,
        hints: [
          "Check each direct object separately: is *ropa de segunda mano* (clothes) a person or a thing? What about *los refugiados* (refugees)?",
          "Only human direct objects take the personal *a*; inanimate objects like *ropa* or *fondos* take zero *a*.",
        ],
        explanation:
          "**Donamos ropa de segunda mano y apoyamos a los refugiados.** correctly omits *a* before the inanimate object *ropa* and inserts personal *a* before the human group *los refugiados*. Common student traps are either forgetting personal *a* (*apoyamos los refugiados*) or overusing it before things (*donamos a ropa*).",
      },
      {
        id: "world-around-us-m1-q20",
        kind: "mcq",
        difficulty: "core",
        guideRef: "digital-media-and-tech",
        question:
          "Complete the balanced opinion with accurate gender and number agreement: *«En mi opinión, las redes sociales _______ pero también pueden _______ .»*",
        options: [
          "son útil … ser peligroso",
          "es útil … ser peligrosas",
          "son útiles … ser peligrosas",
          "son útiles … ser peligrosos",
        ],
        answerIndex: 2,
        hints: [
          "Check the gender and number of the subject *las redes sociales* (*las* = feminine plural!).",
          "Both the verb *ser* and both adjectives (*útil → útiles*, *peligroso → peligrosas*) must match feminine plural *las redes sociales*.",
        ],
        explanation:
          "**son útiles … ser peligrosas** matches feminine plural *las redes sociales* in both number and gender. A frequent error is leaving the second adjective in masculine plural (*peligrosos*) or forgetting to pluralise *útil* to *útiles*.",
      },
    ],
  },
  {
    id: "world-around-us-m2",
    title: "Area D MCQ Paper 2 — Reading Inference, Preterite Shifts & Social Action",
    questions: [
      {
        id: "world-around-us-m2-q01",
        kind: "mcq",
        difficulty: "core",
        guideRef: "climate-and-pollution",
        question:
          "Read Elena's blog post: *«Antes iba al instituto en el coche de mi padre todos los días, pero desde que vimos un documental sobre el deshielo ártico, voy en bicicleta salvo cuando llueve a cántaros.»* How does Elena travel to school **most days now**?",
        options: [
          "By car with her father every day",
          "On foot through the park",
          "By public bus",
          "By bicycle (except in heavy rain)",
        ],
        answerIndex: 3,
        hints: [
          "Distinguish imperfect habitual past (*Antes iba… en el coche*) from present tense (*voy…*).",
          "*Salvo cuando llueve a cántaros* means 'except when it pours with rain'.",
        ],
        explanation:
          "**By bicycle (except in heavy rain)** matches *voy en bicicleta salvo cuando llueve a cántaros*. *Iba en el coche* is Imperfect ('used to go by car'), describing only her past habit.",
      },
      {
        id: "world-around-us-m2-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "climate-and-pollution",
        question:
          "Choose the correct plural phrase for *'all the ecosystems of our planet'*:",
        options: [
          "todos los ecosistemas de nuestro planeta",
          "todas las ecosistemas de nuestra planeta",
          "todos los ecosistemas de nuestra planeta",
          "todas las ecosistemas de nuestro planeta",
        ],
        answerIndex: 0,
        hints: [
          "Check the gender of BOTH nouns: *ecosistema* (Greek *-ma*) and *planeta*.",
          "Both *el ecosistema* and *el planeta* are masculine!",
        ],
        explanation:
          "**todos los ecosistemas de nuestro planeta** is right because both *ecosistema* (Greek *-ma* noun) and *planeta* are masculine, requiring *todos los* and *nuestro*.",
      },
      {
        id: "world-around-us-m2-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "climate-and-pollution",
        question:
          "Which verb means **'to waste'** in *«No debemos _______ ni una gota de agua durante la sequía»*?",
        options: [
          "ahorrar",
          "malgastar",
          "reutilizar",
          "proteger",
        ],
        answerIndex: 1,
        hints: [
          "Look at *No debemos… ni una gota de agua* ('We must not… even a drop of water').",
          "*Gastar* = spend + *mal-* = badly → to waste (the antonym of *ahorrar*).",
        ],
        explanation:
          "**malgastar** means 'to waste' (water, electricity, money). *Ahorrar* means 'to save', which would contradict *No debemos*.",
      },
      {
        id: "world-around-us-m2-q04",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "sustainability-and-action",
        question:
          "Complete the Grade-9 *si*-clause: *«Si el ayuntamiento _______ más carriles bici, habría menos atascos en el centro.»*",
        options: [
          "construirá",
          "construiría",
          "construyera",
          "construye",
        ],
        answerIndex: 2,
        hints: [
          "Look at the main clause verb *habría* (conditional: 'there would be').",
          "A hypothetical conditional main clause requires **Si + imperfect subjunctive** (*-ra / -se*) — NEVER future or conditional right after *si*!",
          "*Construir* inserts *y* in the 3rd-person preterite (*construyeron*), giving the imperfect subjunctive stem *construyer-*.",
        ],
        explanation:
          "**construyera** (imperfect subjunctive of *construir*, from *ellos construyeron*) pairs with conditional *habría*. Spanish never allows the conditional (*construiría*) or future (*construirá*) immediately after conditional *si*.",
      },
      {
        id: "world-around-us-m2-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sustainability-and-action",
        question:
          "Complete the *yo* preterite sentence: *«Anoche _______ todas las luces y el ordenador antes de acostarme.»*",
        options: [
          "apago",
          "apagé",
          "apaguó",
          "apagué",
        ],
        answerIndex: 3,
        hints: [
          "*Anoche* ('last night') requires the preterite tense in the *yo* form.",
          "Verbs ending in *-gar* (*apagar*) insert **u** before *-é* so the hard /g/ sound isn't lost!",
        ],
        explanation:
          "**apagué** is the *yo* preterite of *apagar* (*-gar → -gué*). *Apagé* forgets the silent *u*, *apago* is present tense, and *apaguó* mixes up persons and stems.",
      },
      {
        id: "world-around-us-m2-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sustainability-and-action",
        question:
          "What is **la energía eólica**?",
        options: [
          "Wind energy",
          "Solar energy",
          "Coal power",
          "Nuclear energy",
        ],
        answerIndex: 0,
        hints: [
          "Named after Aeolus (*Eolo*), the ancient Greek keeper of the winds!",
          "Think of giant white turbines (*aerogeneradores*) spinning on Spanish hills in Castilla-La Mancha.",
        ],
        explanation:
          "**Wind energy** is *la energía eólica* (generated by wind turbines). Solar energy is *la energía solar*, coal is *el carbón*, and nuclear is *la energía nuclear*.",
      },
      {
        id: "world-around-us-m2-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "global-and-social-issues",
        question:
          "Read Mateo's comment: *«Compro café y chocolate de comercio justo porque garantiza un sueldo digno a los agricultores en los países en vías de desarrollo, aunque cueste un poco más.»* What downside of fair-trade products does Mateo mention?",
        options: [
          "They taste worse than normal brands",
          "They cost slightly more",
          "They are impossible to find in supermarkets",
          "They harm local farmers",
        ],
        answerIndex: 1,
        hints: [
          "Look at the concession clause introduced by *aunque* at the end of the sentence.",
          "*Cueste* comes from *costar* ('to cost'), and *un poco más* = 'a little more'.",
        ],
        explanation:
          "**They cost slightly more** matches *aunque cueste un poco más* ('even if / although it costs a little more'). Its positive benefit is guaranteeing a fair wage (*un sueldo digno*) to farmers in developing countries.",
      },
      {
        id: "world-around-us-m2-q08",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "global-and-social-issues",
        question:
          "Which phrase correctly translates **'extreme hunger'** in Spanish?",
        options: [
          "un hambre extremo",
          "el hambre extremo",
          "un hambre extrema",
          "mucho hambre extremo",
        ],
        answerIndex: 2,
        hints: [
          "Like *agua*, *hambre* starts with a stressed *a-* sound (the *h* is silent!) and is a **feminine** noun.",
          "Singular *una* shortens to *un* before *hambre*, while the adjective after *hambre* MUST stay feminine (*-a*)!",
        ],
        explanation:
          "**un hambre extrema** is right: *hambre* is feminine (so feminine *extrema* and *mucha hambre*), taking *el/un* only directly before its stressed initial *ha-*.",
      },
      {
        id: "world-around-us-m2-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "global-and-social-issues",
        question:
          "What does **el analfabetismo** mean in an Area D reading text on global inequality?",
        options: [
          "Homelessness",
          "Global warming",
          "Cyberbullying",
          "Illiteracy",
        ],
        answerIndex: 3,
        hints: [
          "Spot the root *alfabeto* ('alphabet') with the negative prefix *an-*.",
          "Being unable to read and write (*no saber leer ni escribir*).",
        ],
        explanation:
          "**Illiteracy** is *el analfabetismo* (from *an-* + *alfabeto*). Homelessness is *la falta de vivienda*, global warming is *el calentamiento global*, and cyberbullying is *el ciberacoso*.",
      },
      {
        id: "world-around-us-m2-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "charity-and-volunteering",
        question:
          "Complete the preterite volunteering narrative: *«El sábado pasado yo _______ un mercadillo solidario y mis amigos _______ ropa de segunda mano.»*",
        options: [
          "organicé … donaron",
          "organizé … donaron",
          "organizo … donaban",
          "organicé … donan",
        ],
        answerIndex: 0,
        hints: [
          "*El sábado pasado* ('last Saturday') places both completed event verbs in the preterite.",
          "Remember the *-zar → -cé* spelling change for *organizar* in the *yo* preterite!",
        ],
        explanation:
          "**organicé … donaron** puts both completed actions in the preterite and applies the mandatory *z → c* shift before *-é* in *organicé* (*organizé* is a classic spelling error).",
      },
      {
        id: "world-around-us-m2-q11",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "charity-and-volunteering",
        question:
          "Complete the future volunteering time clause: *«Cuando _______ dieciocho años, trabajaré de voluntaria para una ONG en Perú.»*",
        options: [
          "tendré",
          "tenga",
          "tengo",
          "tenía",
        ],
        answerIndex: 1,
        hints: [
          "Look at the main verb *trabajaré* (future tense!).",
          "Whenever *cuando* refers to a **future** action that has not happened yet, Spanish forbids the future tense after *cuando* and triggers the **present subjunctive**!",
          "Form the *yo* present subjunctive of *tener* from *tengo* → *tenga*.",
        ],
        explanation:
          "**tenga** (present subjunctive) is mandatory after *cuando* referring to the future (*Cuando tenga dieciocho años, trabajaré…*). Writing future *tendré* right after *cuando* is one of the biggest IGCSE tense traps!",
      },
      {
        id: "world-around-us-m2-q12",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "charity-and-volunteering",
        question:
          "Where do volunteers prepare and serve free hot meals to people in need?",
        options: [
          "En un vertedero municipal",
          "En un atasco de tráfico",
          "En un comedor social",
          "En una placa solar",
        ],
        answerIndex: 2,
        hints: [
          "*Comedor* comes from *comer* ('to eat' / 'dining room').",
          "A community dining hall / soup kitchen is *un comedor social*.",
        ],
        explanation:
          "**En un comedor social** ('in a soup kitchen / community dining room') is where volunteers serve meals. *Un vertedero* is a landfill site, *un atasco* is a traffic jam, and *una placa solar* is a solar panel.",
      },
      {
        id: "world-around-us-m2-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "digital-media-and-tech",
        question:
          "Complete the sentence describing phone addiction for **Lucía** (feminine singular): *«Mi hermana menor _______ al móvil; mira la pantalla cada dos minutos.»*",
        options: [
          "es enganchado",
          "está enganchado",
          "es enganchada",
          "está enganchada",
        ],
        answerIndex: 3,
        hints: [
          "Check both *ser* vs *estar* for states resulting from a participle AND feminine agreement with *mi hermana menor*.",
          "The idiom 'to be hooked on' is *estar enganchado/a a*.",
        ],
        explanation:
          "**está enganchada** uses *estar* (temporary/acquired state with past participle) and feminine *-a* to agree with *mi hermana menor*.",
      },
      {
        id: "world-around-us-m2-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "digital-media-and-tech",
        question:
          "What does **la brecha digital** refer to?",
        options: [
          "Inequality between those with and without reliable access to internet and digital devices",
          "Physical damage such as a cracked smartphone screen or broken tablet charger in schools",
          "A high-speed wireless fibre-optic network installed across rural mountain communities",
          "A viral video-sharing platform used mainly by teenagers to follow online influencers",
        ],
        answerIndex: 0,
        hints: [
          "*Una brecha* is a gap or divide.",
          "Think about rural or low-income households lacking broadband or computers.",
        ],
        explanation:
          "**Inequality between those with and without reliable access to internet and digital devices** is *la brecha digital* ('the digital divide').",
      },
      {
        id: "world-around-us-m2-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "digital-media-and-tech",
        question:
          "Choose the Grade-9 safety recommendation with accurate WEIRDO subjunctive:",
        options: [
          "Mis padres me aconsejan que configuro mi perfil en privado.",
          "Mis padres me aconsejan que configure mi perfil en privado.",
          "Mis padres me aconsejan que configuraré mi perfil en privado.",
          "Mis padres me aconsejan que configurando mi perfil en privado.",
        ],
        answerIndex: 1,
        hints: [
          "*Aconsejar que* ('to advise that') is a WEIRDO recommendation trigger with a change of subject (*mis padres* → *yo*).",
          "*Configurar* is an *-ar* verb, so its *yo* present subjunctive flips the ending to *-e*!",
        ],
        explanation:
          "**Mis padres me aconsejan que configure mi perfil en privado.** correctly triggers the *yo* present subjunctive **configure** after *aconsejar que* (*configuro* is indicative and *configuraré* is future).",
      },
      {
        id: "world-around-us-m2-q16",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "climate-and-pollution",
        question:
          "Which Spanish noun phrase means **'the ozone layer'**?",
        options: [
          "la lluvia ácida",
          "la marea negra",
          "la capa de ozono",
          "la selva tropical",
        ],
        answerIndex: 2,
        hints: [
          "*Una capa* means 'a layer' (or cloak).",
          "Eliminate *la lluvia ácida* (acid rain), *la marea negra* (oil spill), and *la selva tropical* (tropical rainforest).",
        ],
        explanation:
          "**la capa de ozono** means 'the ozone layer' (e.g. *dañar la capa de ozono*). Students sometimes confuse environmental feminine phrases like *la marea negra* ('oil spill') or *la lluvia ácida* ('acid rain') with the ozone layer.",
      },
      {
        id: "world-around-us-m2-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sustainability-and-action",
        question:
          "Complete the impersonal conditional policy recommendation: *«En las grandes ciudades, habría que _______ el uso del transporte público.»*",
        options: [
          "fomentar",
          "fomentamos",
          "fomentando",
          "fomentaría",
        ],
        answerIndex: 0,
        hints: [
          "*Habría que* ('one/people ought to') is the conditional equivalent of *hay que*.",
          "Because there is no new subject clause after *habría que*, what non-conjugated verb form must follow directly?",
        ],
        explanation:
          "**fomentar** (infinitive) must follow *habría que* directly ('one ought to promote'). Conjugating a second verb (*fomentamos* or *fomentaría*) or using a gerund (*fomentando*) after an impersonal modal frame is a classic accuracy trap.",
      },
      {
        id: "world-around-us-m2-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "global-and-social-issues",
        question:
          "Complete the social-concern sentence accurately: *«En los países en vías de desarrollo, me _______ que muchas aldeas todavía no tengan agua potable.»*",
        options: [
          "preocupan",
          "preocupo",
          "preocupas",
          "preocupa",
        ],
        answerIndex: 3,
        hints: [
          "Look carefully at what directly follows the gap: is it a plural noun, or an entire *que*-clause (*que muchas aldeas no tengan…*)?",
          "With *gustar*-type verbs like *preocupar*, any *que*-clause or infinitive counts as a **singular** grammatical subject!",
        ],
        explanation:
          "**preocupa** (3rd-person singular) is required because the grammatical subject is the entire clause *que muchas aldeas todavía no tengan agua potable*. Many learners fall into the trap of writing plural *preocupan* just because the plural noun *muchas aldeas* appears inside the clause.",
      },
      {
        id: "world-around-us-m2-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "charity-and-volunteering",
        question:
          "Complete the *yo* **preterite** volunteering sentence (verb: *entregar*): *«El domingo pasado _______ tres cajas de alimentos no perecederos en el banco de alimentos.»*",
        options: [
          "entregé",
          "entrego",
          "entregué",
          "entregó",
        ],
        answerIndex: 2,
        hints: [
          "*El domingo pasado* + 1st person singular (*yo*) requires the *yo* preterite of *entregar*.",
          "Verbs ending in *-gar* (*entregar, apagar, descargar*) insert a silent **u** before *-é* to preserve the hard /g/ sound!",
        ],
        explanation:
          "**entregué** is the *yo* preterite of *entregar*, applying the mandatory *-gar → -gué* orthographic shift. The most frequent student trap is writing *entregé* without the *u* (which would sound like a soft /x/), while *entregó* is 3rd-person singular (*él/ella*).",
      },
      {
        id: "world-around-us-m2-q20",
        kind: "mcq",
        difficulty: "core",
        guideRef: "digital-media-and-tech",
        question:
          "Complete the healthy screen-habit sentence: *«Para dormir mejor por la noche, intento evitar _______ la pantalla del móvil en la cama.»*",
        options: [
          "mirando",
          "mirar",
          "miro",
          "mirado",
        ],
        answerIndex: 1,
        hints: [
          "In English we say 'avoid looking at', which tempts learners into a *-ndo* gerund.",
          "In Spanish, *evitar* ('to avoid -ing') is always followed directly by the **infinitive**!",
        ],
        explanation:
          "**mirar** (infinitive) is required directly after *evitar* (*evitar pasar / evitar mirar*). English speakers frequently fall into the trap of writing the gerund *mirando* by translating 'avoid looking' word-for-word.",
      },
    ],
  },
  {
    id: "world-around-us-m3",
    title: "Area D MCQ Paper 3 — Advanced Grammar Precision & Exam Distractors",
    questions: [
      {
        id: "world-around-us-m3-q01",
        kind: "mcq",
        difficulty: "core",
        guideRef: "climate-and-pollution",
        question:
          "Watch the false friend! What does *«Actualmente, muchas ciudades españolas restringen los coches más contaminantes»* mean?",
        options: [
          "Actually, no Spanish cities restrict polluting cars.",
          "Eventually, Spanish cities might restrict polluting cars.",
          "Currently / Nowadays, many Spanish cities restrict the most polluting cars.",
          "In the past, many Spanish cities restricted polluting cars.",
        ],
        answerIndex: 2,
        hints: [
          "*Actual* = current/present, so *actualmente* does NOT mean 'actually'!",
          "'Actually / in fact' in Spanish is *en realidad* or *de hecho*.",
        ],
        explanation:
          "**Currently / Nowadays, many Spanish cities restrict the most polluting cars.** *Actualmente* is a classic IGCSE false friend meaning 'currently / nowadays' (*hoy en día*), never 'actually'.",
      },
      {
        id: "world-around-us-m3-q02",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "climate-and-pollution",
        question:
          "Complete the preterite report on forest fires: *«El verano pasado, el incendio forestal _______ miles de hectáreas de bosque.»*",
        options: [
          "destruió",
          "destruyé",
          "destruiste",
          "destruyó",
        ],
        answerIndex: 3,
        hints: [
          "*El verano pasado* + singular subject *el incendio forestal* requires 3rd-person singular preterite.",
          "In verbs ending in *-uir* (*destruir, construir*), unstressed *i* between two vowels turns into **y** (*-ió → -yó*)!",
        ],
        explanation:
          "**destruyó** is the 3rd-person singular preterite of *destruir* (with *i → y* between vowels and an accent on *-ó*). *Destruió* violates Spanish orthography.",
      },
      {
        id: "world-around-us-m3-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sustainability-and-action",
        question:
          "Which verb means **'to save'** specifically when talking about **saving a document on your computer** (as opposed to saving water or rescuing wildlife)?",
        options: [
          "guardar",
          "ahorrar",
          "salvar",
          "malgastar",
        ],
        answerIndex: 0,
        hints: [
          "Recall the 3 ways Spanish splits English 'to save': *ahorrar* (water/energy/money), *salvar* (rescue from danger), and ? (files/secrets).",
          "On a Spanish keyboard menu, 'Ctrl + S' says *Guardar archivo*.",
        ],
        explanation:
          "**guardar** means to save a computer file (*guardar un archivo*) or keep a secret. *Ahorrar* is for resources/money (*ahorrar electricidad*), and *salvar* means to rescue (*salvar las ballenas*).",
      },
      {
        id: "world-around-us-m3-q04",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "sustainability-and-action",
        question:
          "Complete the WEIRDO subjunctive sentence: *«Es esencial que las fábricas _______ las emisiones de dióxido de carbono.»*",
        options: [
          "reducen",
          "reduzcan",
          "redujeron",
          "reducirán",
        ],
        answerIndex: 1,
        hints: [
          "*Es esencial que* triggers the present subjunctive for plural *las fábricas*.",
          "Start from present *yo* of *reducir*: *reduzco* → drop *-o* → add *-an*!",
        ],
        explanation:
          "**reduzcan** is the 3rd-person plural present subjunctive of *reducir* (built from *yo reduzco*). *Reducen* is present indicative, *redujeron* is preterite, and *reducirán* is future.",
      },
      {
        id: "world-around-us-m3-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sustainability-and-action",
        question:
          "Choose the sentence that accurately uses **en vez de** ('instead of'):",
        options: [
          "Llevo una botella reutilizable en vez de compro botellas de plástico.",
          "Llevo una botella reutilizable en vez de comprando botellas de plástico.",
          "Llevo una botella reutilizable en vez de comprar botellas de plástico.",
          "Llevo una botella reutilizable en vez que comprar botellas de plástico.",
        ],
        answerIndex: 2,
        hints: [
          "The preposition phrase is *en vez de* (never *en vez que*).",
          "After *de*, Spanish requires the **infinitive** (*comprar*), never the *-ndo* gerund or conjugated verb!",
        ],
        explanation:
          "**Llevo una botella reutilizable en vez de comprar botellas de plástico.** follows *en vez de* directly with the infinitive *comprar*.",
      },
      {
        id: "world-around-us-m3-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "global-and-social-issues",
        question:
          "Read the radio excerpt: *«Aunque la tasa de paro ha bajado un poco este año, el alquiler sigue subiendo y cada vez más jóvenes no pueden independizarse.»* Why can young people still not move out on their own?",
        options: [
          "Unemployment has doubled this year",
          "Public transport has been cancelled",
          "Universities have closed down",
          "Rent keeps rising despite slightly lower unemployment",
        ],
        answerIndex: 3,
        hints: [
          "Look at both halves: *la tasa de paro ha bajado un poco* (unemployment has fallen slightly) + *el alquiler sigue subiendo*.",
          "*El alquiler* = rent; *seguir + gerund* (*sigue subiendo*) = keeps going up.",
        ],
        explanation:
          "**Rent keeps rising despite slightly lower unemployment** matches *Aunque la tasa de paro ha bajado un poco… el alquiler sigue subiendo*.",
      },
      {
        id: "world-around-us-m3-q07",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "global-and-social-issues",
        question:
          "Which Spanish noun means **'inequality'**?",
        options: [
          "la desigualdad",
          "la delincuencia",
          "la sequía",
          "la contraseña",
        ],
        answerIndex: 0,
        hints: [
          "*Igual* = equal → *igualdad* = equality → add negative prefix *des-*.",
          "Eliminate *la delincuencia* (crime), *la sequía* (drought), and *la contraseña* (password).",
        ],
        explanation:
          "**la desigualdad** means 'inequality' (*des-* + *igualdad*). *La delincuencia* is crime, *la sequía* is drought, and *la contraseña* is password.",
      },
      {
        id: "world-around-us-m3-q08",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "global-and-social-issues",
        question:
          "Complete the sentence with the accurate subjunctive form: *«Me entristece que muchas familias refugiadas no _______ acceso al agua potable.»*",
        options: [
          "tienen",
          "tengan",
          "tuvieron",
          "tendrán",
        ],
        answerIndex: 1,
        hints: [
          "*Me entristece que* ('It saddens me that') is a WEIRDO emotion trigger!",
          "Form the *ellas* present subjunctive of *tener* from *yo tengo* → drop *-o* → add *-an*.",
        ],
        explanation:
          "**tengan** is the 3rd-person plural present subjunctive of *tener*, triggered by the emotion clause *Me entristece que…* (*tienen* stays in the indicative).",
      },
      {
        id: "world-around-us-m3-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "charity-and-volunteering",
        question:
          "What does the idiomatic Volunteering/Eco expression **aportar mi granito de arena** mean?",
        options: [
          "to clean sandy beaches every weekend",
          "to build houses out of brick and sand",
          "to do my bit / make my small contribution",
          "to waste time on small details",
        ],
        answerIndex: 2,
        hints: [
          "Literally 'to contribute my tiny grain of sand' toward a bigger collective effort.",
          "Think of how many tiny grains build something worthwhile when volunteers work together.",
        ],
        explanation:
          "**to do my bit / make my small contribution** is the idiomatic meaning of *aportar mi granito de arena* — a top-band phrase for Paper 2 Q7 and Paper 3!",
      },
      {
        id: "world-around-us-m3-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "charity-and-volunteering",
        question:
          "Read Sofía's reflection: *«El año pasado colaboré en un banco de alimentos; clasificábamos latas y arroz mientras charlábamos, y aprendí a valorar lo que tenemos.»* Why are *clasificábamos* and *charlábamos* in the **imperfect**, whereas *aprendí* is in the **preterite**?",
        options: [
          "Because regular -ar verbs like *clasificar* and *charlar* never take preterite endings in standard Spanish",
          "Because Sofía is describing hypothetical volunteering plans she hopes to complete sometime next summer",
          "Because *aprendí* expresses a repeated weekly habit in the past ('I used to learn every single week')",
          "Because ongoing background tasks take the imperfect, while the overall lesson learnt is a completed takeaway in the preterite",
        ],
        answerIndex: 3,
        hints: [
          "Notice *mientras* ('while'): two ongoing background actions happening together take the Imperfect (*-ábamos*).",
          "Summing up the overall realisation (*aprendí a valorar*) frames it as a completed takeaway in the Preterite.",
        ],
        explanation:
          "**Because ongoing background tasks take the imperfect, while the overall lesson learnt is a completed takeaway in the preterite** — blending Imperfect + Preterite like this is hallmark Grade-9 past narration.",
      },
      {
        id: "world-around-us-m3-q11",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "charity-and-volunteering",
        question:
          "Look closely at personal *a* and the subjunctive! Which sentence means *'Our NGO is looking for a volunteer (any suitable person) who speaks Arabic'*?",
        options: [
          "Nuestra ONG busca un voluntario que hable árabe.",
          "Nuestra ONG busca a un voluntario que habla árabe.",
          "Nuestra ONG busca por un voluntario que hable árabe.",
          "Nuestra ONG busca para un voluntario que habla árabe.",
        ],
        answerIndex: 0,
        hints: [
          "First: *buscar* already includes 'for' ('to look for'), so NEVER add *por* or *para* after *buscar*!",
          "Second: when the person sought is hypothetical/unspecified ('any volunteer who might speak Arabic'), Spanish drops personal *a* AND puts the relative clause in the present subjunctive (*hable*)!",
        ],
        explanation:
          "**Nuestra ONG busca un voluntario que hable árabe.** omits personal *a* and uses subjunctive *hable* because the volunteer is hypothetical/not yet identified (whereas *busca a un voluntario que habla árabe* would refer to a specific volunteer they already know!). Also, *buscar* never takes *por/para*.",
      },
      {
        id: "world-around-us-m3-q12",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "digital-media-and-tech",
        question:
          "Which pair gives BOTH valid Spanish words (Castilian & Latin American) for **'computer'**?",
        options: [
          "el teclado / la pantalla",
          "el ordenador / la computadora",
          "el enlace / el archivo",
          "el seguidor / el perfil",
        ],
        answerIndex: 1,
        hints: [
          "Spain typically uses a masculine noun starting with *o-*; Latin America uses a feminine noun starting with *c-*.",
          "*El teclado* is keyboard and *la pantalla* is screen.",
        ],
        explanation:
          "**el ordenador / la computadora** both mean 'computer' and are equally accepted in Pearson Edexcel 4SP1.",
      },
      {
        id: "world-around-us-m3-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "digital-media-and-tech",
        question:
          "What online danger is described here: *«Un desconocido usó los datos bancarios y las fotos de mi tío para hacerse pasar por él en Internet»*?",
        options: [
          "el comercio justo",
          "el desarrollo sostenible",
          "el robo de identidad",
          "la conexión inalámbrica",
        ],
        answerIndex: 2,
        hints: [
          "*Hacerse pasar por él* = 'to impersonate him / pass oneself off as him' using his bank details and photos.",
          "Match this to the Spanish phrase for 'identity theft'.",
        ],
        explanation:
          "**el robo de identidad** ('identity theft') matches stealing someone's personal/banking details to impersonate them online.",
      },
      {
        id: "world-around-us-m3-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "digital-media-and-tech",
        question:
          "Choose the connector pair that cleanly introduces **two contrasting sides** of a technology debate:",
        options: [
          "Primero… y además, también cabe añadir…",
          "Porque… puesto que, dado que es obvio…",
          "Así que… por lo tanto, en consecuencia…",
          "Por un lado… sin embargo, por otro lado…",
        ],
        answerIndex: 3,
        hints: [
          "You want 'On the one hand… however, on the other hand…'.",
          "*Además* adds another point on the same side; *puesto que* gives a reason; *por lo tanto* gives a result.",
        ],
        explanation:
          "**Por un lado… sin embargo, por otro lado…** structures a balanced evaluation (*ventajas vs peligros*), whereas the other pairs express addition, cause, or consequence.",
      },
      {
        id: "world-around-us-m3-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "digital-media-and-tech",
        question:
          "Complete the purpose-with-subject-change sentence: *«El instituto organiza talleres sobre seguridad digital _______ los alumnos sepan detectar las noticias falsas.»*",
        options: [
          "para",
          "por que",
          "para que",
          "antes de",
        ],
        answerIndex: 2,
        hints: [
          "Look after the gap: there is a new subject (*los alumnos*) + a present subjunctive verb (*sepan* from DISHES *saber*)!",
          "Bare *para* and *antes de* require an infinitive, whereas 'in order that / so that' + a new subject + subjunctive requires a two-word conjunction.",
        ],
        explanation:
          "**para que** ('so that / in order that') introduces a purpose clause with a new subject (*los alumnos*) and ALWAYS triggers the present subjunctive (*sepan*). Bare *para* can only precede an infinitive or noun.",
      },
      {
        id: "world-around-us-m3-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "climate-and-pollution",
        question:
          "Which verb accurately translates **'to save'** in the sentence *'We must save endangered species in the tropical rainforest'*?",
        options: [
          "salvar",
          "ahorrar",
          "guardar",
          "quemar",
        ],
        answerIndex: 0,
        hints: [
          "English 'to save' splits three ways in Spanish: resources/money (*ahorrar*), files/secrets (*guardar*), and rescuing lives or nature from danger (?).",
          "Think of 'salvage / saviour' — rescuing wildlife from extinction.",
        ],
        explanation:
          "**salvar** means to rescue from danger (*salvar especies en peligro de extinción / salvar el planeta*). A classic IGCSE trap is using *ahorrar* (only for saving water, energy, or money) or *guardar* (saving a computer file or keeping something safe).",
      },
      {
        id: "world-around-us-m3-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "sustainability-and-action",
        question:
          "Complete the **preterite** report with the accurate 3rd-person plural form of **reducir**: *«El año pasado, las nuevas medidas de tráfico _______ las emisiones tóxicas en el centro.»*",
        options: [
          "reducieron",
          "redujieron",
          "redujimos",
          "redujeron",
        ],
        answerIndex: 3,
        hints: [
          "Verbs ending in *-ducir* (*reducir, producir, conducir*) use the strong preterite stem **-duj-**.",
          "After a preterite stem ending in **-j-**, the 3rd-person plural ending drops the *i* (*-eron*, NEVER *-ieron*)!",
        ],
        explanation:
          "**redujeron** is the 3rd-person plural preterite of *reducir* (strong stem *reduj-* + *-eron*). Common traps are regularising to *reducieron* or keeping the *i* to write *redujieron*, while *redujimos* is the *nosotros* form.",
      },
      {
        id: "world-around-us-m3-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "global-and-social-issues",
        question:
          "Read the news extract: *«En esta región, muchas familias viven por debajo del umbral de la pobreza debido a la subida de los precios y la falta de empleo estable.»* What situation are these families facing?",
        options: [
          "They have recently relocated to major cities to attend university",
          "They live below the poverty line because of rising prices and unstable work",
          "They receive generous municipal grants to launch small family shops",
          "They have seen their living costs fall thanks to new local factories",
        ],
        answerIndex: 1,
        hints: [
          "Decode *por debajo del umbral de la pobreza* ('below the poverty threshold/line').",
          "Match *la subida de los precios* ('rising prices') and *la falta de empleo estable* ('lack of stable employment').",
        ],
        explanation:
          "**They live below the poverty line because of rising prices and unstable work** accurately translates *viven por debajo del umbral de la pobreza debido a la subida de los precios y la falta de empleo estable*. Learners who misread *subida* ('rise') as 'fall' or miss *falta de* ('lack of') are easily misled by positive-sounding distractors.",
      },
      {
        id: "world-around-us-m3-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "charity-and-volunteering",
        question:
          "Complete the future volunteering time clause accurately: *«Cuando _______ mis exámenes en junio, trabajaré en un comedor social para ayudar a los necesitados.»*",
        options: [
          "termine",
          "terminaré",
          "termino",
          "terminaría",
        ],
        answerIndex: 0,
        hints: [
          "Check the tense of the main clause (*trabajaré* = future) — the event after *cuando* has not happened yet!",
          "In Spanish, *cuando* referring to a **future** action NEVER takes the future tense; it triggers the **present subjunctive** (*-ar* verb *terminar* → *-e*).",
        ],
        explanation:
          "**termine** (present subjunctive) is mandatory after *cuando* pointing to a future event (*trabajaré*). Writing future *terminaré* or indicative *termino* directly after future *cuando* is one of the highest-frequency Grade-9 grammar traps.",
      },
      {
        id: "world-around-us-m3-q20",
        kind: "mcq",
        difficulty: "core",
        guideRef: "digital-media-and-tech",
        question:
          "Read the Latin American news report: *«En varias aldeas andinas de Perú y Colombia, una ONG instala puntos de conexión inalámbrica con energía solar y reparte computadoras portátiles para que los escolares estudien en línea.»* Which Area D issue does this project directly tackle?",
        options: [
          "La deforestación ilegal en la selva amazónica",
          "La brecha digital en las comunidades rurales",
          "Los atascos de tráfico en las grandes capitales",
          "El ciberacoso laboral en las oficinas urbanas",
        ],
        answerIndex: 1,
        hints: [
          "Look at the two things being supplied: *conexión inalámbrica* (wireless internet) and *computadoras portátiles* (laptops) in rural Andean villages.",
          "Which Spanish phrase refers to unequal access to the internet and digital devices?",
        ],
        explanation:
          "**La brecha digital en las comunidades rurales** ('the digital divide in rural communities') matches providing solar Wi-Fi hubs and laptops so rural pupils can study online. Mentioning *energía solar* tempts careless readers toward purely environmental answers like *la deforestación*, missing the core educational-access focus.",
      },
    ],
  },
  {
    id: "world-around-us-m4",
    title: "Area D MCQ Paper 4 — Climate Chains, Renewables & Community Action",
    questions: [
      {
        id: "world-around-us-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "climate-and-pollution",
        question:
          "Complete the climate definition: *«Quemar petróleo, gas natural y carbón para generar electricidad supone depender de _______ .»*",
        options: [
          "las energías renovables",
          "los combustibles fósiles",
          "las placas solares",
          "los contenedores verdes",
        ],
        answerIndex: 1,
        hints: [
          "*Petróleo* (oil), *gas*, and *carbón* (coal) are all non-renewable fuels formed underground over millions of years.",
          "Look for the masculine plural term meaning 'fossil fuels'.",
        ],
        explanation:
          "**los combustibles fósiles** ('fossil fuels') covers oil (*petróleo*), gas, and coal (*carbón*). Confusing non-renewable fossil fuels with *las energías renovables* ('renewable energies') or *las placas solares* ('solar panels') reverses the environmental meaning.",
      },
      {
        id: "world-around-us-m4-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "climate-and-pollution",
        question:
          "Choose the grammatically accurate phrase to complete the sentence: *«En clase de geografía analizamos _______ sobre la tala de árboles en la selva tropical.»*",
        options: [
          "una tema muy compleja",
          "un tema muy compleja",
          "una tema muy complejo",
          "un tema muy complejo",
        ],
        answerIndex: 3,
        hints: [
          "*Tema* ('topic/theme') belongs to the Greek-origin *-ma* group alongside *el problema*, *el clima*, and *el sistema*.",
          "Because *el tema* is masculine, both the article (*un*) and the adjective (*complejo*) must be masculine singular.",
        ],
        explanation:
          "**un tema muy complejo** is accurate because *tema* is a Greek-origin masculine *-ma* noun requiring masculine *un* and *complejo*. Learners routinely fall for the *-a* ending trap and write feminine *una tema* or *compleja*.",
      },
      {
        id: "world-around-us-m4-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "climate-and-pollution",
        question:
          "Watch the near-identical nouns! Complete the sentence accurately: *«Para frenar el calentamiento global, debemos quemar menos _______ y reducir nuestra huella de _______ .»*",
        options: [
          "carbón … carbono",
          "carbono … carbón",
          "carbón … carbón",
          "carbono … carbono",
        ],
        answerIndex: 0,
        hints: [
          "One noun (with a written accent on *-ón*) means the fossil fuel **coal**; the other (ending in *-o*) is the chemical element **carbon**.",
          "You burn *coal* in power stations, and you shrink your *carbon* footprint!",
        ],
        explanation:
          "**carbón … carbono** correctly distinguishes **el carbón** ('coal', burned as a fossil fuel) from **el carbono** ('carbon', in *la huella de carbono* and *dióxido de carbono*). Swapping them (*la huella de carbón*) is a classic vocabulary trap in Edexcel writing.",
      },
      {
        id: "world-around-us-m4-q04",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "climate-and-pollution",
        question:
          "Read the scientific summary: *«El calentamiento global acelera el deshielo de los polos, lo que hace subir el nivel del mar y amenaza directamente a muchas ciudades costeras.»* According to the text, what directly threatens coastal cities?",
        options: [
          "The rapid expansion of offshore wind farms along the coast",
          "A nationwide ban on diesel lorries during summer heatwaves",
          "Rising sea levels triggered by the melting of polar ice caps",
          "A shortage of glass recycling bins on popular tourist beaches",
        ],
        answerIndex: 2,
        hints: [
          "Trace the cause-and-effect chain: *el deshielo de los polos* (polar ice melt) → *hace subir el nivel del mar* (makes sea level rise) → *amenaza…* (threatens…).",
          "*Lo que* ('which') links the polar ice melt directly to the rising sea level.",
        ],
        explanation:
          "**Rising sea levels triggered by the melting of polar ice caps** matches *el deshielo de los polos, lo que hace subir el nivel del mar y amenaza directamente a muchas ciudades costeras*. Students who guess without decoding *deshielo* ('melting of ice') and *nivel del mar* ('sea level') get caught by unrelated coastal distractors.",
      },
      {
        id: "world-around-us-m4-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "sustainability-and-action",
        question:
          "In Spain, what type of household waste belongs in **el contenedor amarillo**?",
        options: [
          "Los periódicos, las revistas y las cajas de cartón",
          "Las botellas de vidrio y los frascos de mermelada",
          "Los muebles viejos, los libros usados y la ropa rota",
          "Los envases de plástico, las latas y los briks",
        ],
        answerIndex: 3,
        hints: [
          "Match the three iconic Spanish street bins: blue (*azul*) = paper/cardboard, green (*verde*) = glass, yellow (*amarillo*) = ?",
          "Look for plastic packaging (*envases de plástico*) and metal cans (*latas*).",
        ],
        explanation:
          "**Los envases de plástico, las latas y los briks** belong in *el contenedor amarillo*. Mixing up *amarillo* (plastic packaging & cans) with *azul* (paper/cardboard) or *verde* (glass) is a common cultural-context mistake in Listening and Reading papers.",
      },
      {
        id: "world-around-us-m4-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sustainability-and-action",
        question:
          "Complete the daily eco-rule: *«En el supermercado, hay que _______ las bolsas de tela y evitar los plásticos de un solo uso.»*",
        options: [
          "reutilizamos",
          "reutilizar",
          "reutilicemos",
          "reutilizando",
        ],
        answerIndex: 1,
        hints: [
          "Look at the obligation frame *hay que* ('one must / it is necessary to').",
          "Does *hay que* have a personal subject after *que*, or does it function as a fixed impersonal phrase taking an **infinitive**?",
        ],
        explanation:
          "**reutilizar** (infinitive) must follow *hay que* directly. A frequent student trap is seeing the word *que* inside *hay que* and mistakenly inserting the present subjunctive (*reutilicemos*) or a conjugated verb (*reutilizamos*), even though *hay que* is an impersonal infinitive trigger.",
      },
      {
        id: "world-around-us-m4-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sustainability-and-action",
        question:
          "Complete the WEIRDO subjunctive sentence with the accurate spelling of **reutilizar** (*nosotros*): *«Es necesario que todos _______ los tarros de vidrio siempre que sea posible.»*",
        options: [
          "reutilizamos",
          "reutilizemos",
          "reutilicemos",
          "reutilizaremos",
        ],
        answerIndex: 2,
        hints: [
          "*Es necesario que* triggers the present subjunctive for *nosotros* (*-ar* verb → *-emos*).",
          "In Spanish spelling, **z** NEVER appears before **e**: apply the *-zar → -c-* shift!",
        ],
        explanation:
          "**reutilicemos** is the *nosotros* present subjunctive of *reutilizar*, changing *z → c* before *-emos*. Students commonly lose accuracy marks by writing indicative *reutilizamos* or keeping the *z* to spell *reutilizemos*.",
      },
      {
        id: "world-around-us-m4-q08",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "sustainability-and-action",
        question:
          "Read the sustainability case study: *«Gracias al pago por servicios ambientales, Costa Rica frenó la deforestación y hoy genera alrededor del noventa y ocho por ciento de su electricidad con energías renovables como la hidráulica, la geotérmica, la eólica y la solar.»* What has Costa Rica achieved according to the passage?",
        options: [
          "It halted deforestation and produces around 98% of its electricity from renewables",
          "It replaced all wind and solar farms with imported coal and natural gas stations",
          "It banned hydroelectric power in order to expand timber exports abroad",
          "It cut its renewable electricity share down to 8% over the past decade",
        ],
        answerIndex: 0,
        hints: [
          "Decode *frenó la deforestación* ('halted/slowed deforestation') and *alrededor del noventa y ocho por ciento* ('around 98%').",
          "Check the list of sources: *hidráulica, geotérmica, eólica y solar* — all clean renewable sources!",
        ],
        explanation:
          "**It halted deforestation and produces around 98% of its electricity from renewables** matches *frenó la deforestación* and *genera alrededor del noventa y ocho por ciento de su electricidad con energías renovables*. Misreading *noventa y ocho* (98) as *ocho* (8) or missing *frenó* causes number and polarity traps.",
      },
      {
        id: "world-around-us-m4-q09",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "global-and-social-issues",
        question:
          "Which Spanish phrase translates **'human rights'**?",
        options: [
          "los derechos humanos",
          "los gastos domésticos",
          "los servicios locales",
          "los impuestos públicos",
        ],
        answerIndex: 0,
        hints: [
          "*Un derecho* means 'a right' (as well as 'law'), so plural 'rights' is *los derechos*.",
          "Pair *los derechos* with masculine plural *humanos*.",
        ],
        explanation:
          "**los derechos humanos** means 'human rights' (e.g. *luchar por los derechos humanos*). Distractors such as *los gastos domésticos* ('household expenses') and *los impuestos públicos* ('public taxes') test whether you know the exact Area D social-justice noun *derechos*.",
      },
      {
        id: "world-around-us-m4-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "global-and-social-issues",
        question:
          "Read Diego's comment: *«Desde que cerró la fábrica local hace seis meses, mi hermano mayor está en el paro y envía currículums todas las mañanas.»* What is Diego's older brother's current situation?",
        options: [
          "He recently opened a new family factory in his hometown",
          "He works part-time shifts at the factory every morning",
          "He has been unemployed since the local factory shut down",
          "He retired six months ago to travel around South America",
        ],
        answerIndex: 2,
        hints: [
          "Recognise the key Area D idiom *estar en el paro* ('to be unemployed / out of work').",
          "Confirm with the context clue *envía currículums todas las mañanas* ('he sends out CVs every morning').",
        ],
        explanation:
          "**He has been unemployed since the local factory shut down** translates *Desde que cerró la fábrica local… está en el paro*. Learners who confuse *el paro* ('unemployment') with the verb *parar* ('to stop' / 'take a short break') often misinterpret his employment status.",
      },
      {
        id: "world-around-us-m4-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "global-and-social-issues",
        question:
          "Complete the social-issue opinion with accurate *gustar*-type agreement: *«En nuestra sociedad, me _______ muchísimo el racismo y la discriminación.»*",
        options: [
          "molesto",
          "molestas",
          "molesta",
          "molestan",
        ],
        answerIndex: 3,
        hints: [
          "*Molestar* ('to bother/annoy') behaves exactly like *gustar* and *preocupar*: the verb agrees with the things causing annoyance.",
          "Count the items in the subject: *el racismo* **y** *la discriminación* — two singular nouns joined by *y* form a **plural** subject!",
        ],
        explanation:
          "**molestan** (3rd-person plural) agrees with the compound subject *el racismo y la discriminación*. Writing singular *molesta* (focusing only on the first noun *el racismo*) or *yo* form *molesto* (which would make *yo* the subject: 'I annoy') are the two classic exam errors.",
      },
      {
        id: "world-around-us-m4-q12",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "global-and-social-issues",
        question:
          "Complete the past social comparison accurately: *«Hace veinte años _______ menos bancos de alimentos en mi región, pero también los alquileres eran más asequibles.»*",
        options: [
          "habían",
          "había",
          "haya",
          "hubieron",
        ],
        answerIndex: 1,
        hints: [
          "You need the **imperfect** of existential *haber* ('there used to be / there were') to match background description *eran más asequibles*.",
          "Remember the golden rule of existential *haber*: just like *hay* and *haya*, imperfect existential *haber* NEVER adds *-n* before plural nouns!",
        ],
        explanation:
          "**había** is the invariable 3rd-person singular imperfect of existential *haber* ('there were / there used to be'). Even before plural *menos bancos de alimentos*, adding *-n* (*habían* or *hubieron*) is a common error, and *haya* is present subjunctive.",
      },
      {
        id: "world-around-us-m4-q13",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "charity-and-volunteering",
        question:
          "Where can you donate second-hand clothes and buy affordable used books to raise money for a charity?",
        options: [
          "En un vertedero municipal",
          "En un atasco de tráfico",
          "En una tienda solidaria",
          "En una central nuclear",
        ],
        answerIndex: 2,
        hints: [
          "*Una tienda* is a shop, and *solidario/a* means 'charitable / community-minded'.",
          "Eliminate *vertedero* (landfill), *atasco* (traffic jam), and *central nuclear* (nuclear power plant).",
        ],
        explanation:
          "**En una tienda solidaria** means 'in a charity shop'. Learning the exact places in the charity toolkit (*tienda solidaria*, *comedor social*, *banco de alimentos*, *residencia de ancianos*) prevents confusion with environmental nouns like *vertedero* ('landfill').",
      },
      {
        id: "world-around-us-m4-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "charity-and-volunteering",
        question:
          "Complete the habitual present volunteering sentence: *«Todos los domingos por la mañana _______ comida caliente en el comedor social del barrio.»*",
        options: [
          "suelo repartir",
          "suelo reparto",
          "suelo repartiendo",
          "suelo repartido",
        ],
        answerIndex: 0,
        hints: [
          "*Soler* (*suelo, sueles, suele…*) means 'to usually do something'.",
          "Like *poder* or *deber*, *suelo* is a modal verb and must be followed directly by an **infinitive**!",
        ],
        explanation:
          "**suelo repartir** ('I usually hand out') pairs conjugated *suelo* with the infinitive *repartir*. Conjugating both verbs (*suelo reparto*) or attaching a gerund (*suelo repartiendo*) breaks the Spanish modal-plus-infinitive rule.",
      },
      {
        id: "world-around-us-m4-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "charity-and-volunteering",
        question:
          "Complete the idiomatic volunteering opinion: *«Aunque madrugar el sábado cuesta un poco, _______ en la campaña solidaria del colegio.»*",
        options: [
          "vale la pena participando",
          "vale la pena participar",
          "vale la pena participamos",
          "vale la pena participado",
        ],
        answerIndex: 1,
        hints: [
          "The idiom *vale la pena* means 'it is worth (-ing)'.",
          "English says 'worth participating', which tempts learners into a gerund, whereas Spanish follows *vale la pena* directly with an **infinitive**!",
        ],
        explanation:
          "**vale la pena participar** ('it is worth taking part') follows *vale la pena* directly with the infinitive *participar*. English '-ing' phrasing tricks many candidates into the gerund trap *vale la pena participando*.",
      },
      {
        id: "world-around-us-m4-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "charity-and-volunteering",
        question:
          "Complete the community-action sentence with the exact contraction of personal *a*: *«Nuestra campaña escolar anima a los jóvenes a ayudar _______ y a acompañar a las personas mayores.»*",
        options: [
          "a el prójimo",
          "el prójimo",
          "para el prójimo",
          "al prójimo",
        ],
        answerIndex: 3,
        hints: [
          "*El prójimo* ('one's fellow human being / neighbour') is a human direct object after *ayudar*, so it requires personal **a**.",
          "What mandatory contraction happens whenever **a** meets masculine singular definite article **el**?",
        ],
        explanation:
          "**al prójimo** combines the mandatory personal *a* (before a human direct object) with masculine singular *el* into the obligatory contraction **al** (*a + el = al*). Writing uncontracted *a el prójimo* or omitting personal *a* (*el prójimo*) both lose accuracy marks.",
      },
      {
        id: "world-around-us-m4-q17",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "digital-media-and-tech",
        question:
          "A teenager in Madrid says *«He olvidado mi móvil en casa»*, while a teenager in Mexico expresses the exact same thing as *«He olvidado mi _______ en casa»*. Which noun completes the Mexican sentence?",
        options: [
          "celular",
          "ordenador",
          "archivo",
          "enlace",
        ],
        answerIndex: 0,
        hints: [
          "Both Spain and Latin America have their own everyday word for 'mobile phone', and both are valid in Edexcel 4SP1.",
          "Eliminate *ordenador* (Castilian for computer), *archivo* (file), and *enlace* (link).",
        ],
        explanation:
          "**celular** (*el celular*) is the standard Latin American synonym for Castilian *el móvil* ('mobile phone'), and both are 100% accepted in Edexcel 4SP1. Confusing *el celular* with *el ordenador* ('computer' in Spain) or *el archivo* ('file') is a common regional-vocabulary slip in Paper 1 Listening.",
      },
      {
        id: "world-around-us-m4-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "digital-media-and-tech",
        question:
          "Complete the sentence describing phone addiction with accurate verb and agreement: *«Por desgracia, muchos adolescentes _______ a sus teléfonos y duermen menos horas.»*",
        options: [
          "son enganchados",
          "están enganchadas",
          "están enganchados",
          "están enganchado",
        ],
        answerIndex: 2,
        hints: [
          "The expression 'to be hooked/addicted to' uses **estar** (acquired state with past participle), not *ser*.",
          "Match the past participle ending to masculine plural *muchos adolescentes*!",
        ],
        explanation:
          "**están enganchados** uses *estar* for an acquired state and masculine plural *-os* to agree with *muchos adolescentes*. Common traps are choosing *ser* (*son enganchados*) or failing to match gender/number (*están enganchado* / *están enganchadas*).",
      },
      {
        id: "world-around-us-m4-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "digital-media-and-tech",
        question:
          "Complete the online-literacy rule accurately: *«Nunca reenvíes una noticia alarmante en tus redes sin _______ primero si la fuente es fiable.»*",
        options: [
          "comprobando",
          "comprobar",
          "compruebas",
          "comprobado",
        ],
        answerIndex: 1,
        hints: [
          "Look directly before the gap: the Spanish preposition *sin* ('without -ing').",
          "Every Spanish preposition (*sin, para, antes de, después de, en vez de*) must be followed directly by the **infinitive**!",
        ],
        explanation:
          "**comprobar** (infinitive) is required directly after the preposition *sin* ('without checking'). English 'without checking' misleads many students into the gerund trap *sin comprobando*.",
      },
      {
        id: "world-around-us-m4-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "digital-media-and-tech",
        question:
          "Read Raúl's opinion: *«Las redes sociales son utilísimas para concienciar sobre causas ecológicas; no obstante, desconfío de los perfiles anónimos porque difunden mucha desinformación.»* Which connector marks his contrast pivot, and what is his criticism?",
        options: [
          "*para* — he argues that environmental campaigns cost too much money",
          "*porque* — he complains that social networks spread news too slowly",
          "*utilísimas* — he criticises schools for banning online learning apps",
          "*no obstante* — he distrusts anonymous accounts that spread misinformation",
        ],
        answerIndex: 3,
        hints: [
          "*No obstante* is a high-register synonym for *sin embargo* ('however / nevertheless').",
          "Translate *desconfío de los perfiles anónimos* ('I distrust anonymous profiles') and *difunden mucha desinformación* ('they spread a lot of misinformation').",
        ],
        explanation:
          "***no obstante* — he distrusts anonymous accounts that spread misinformation** identifies both the high-register contrast marker (*no obstante* = 'however') and his negative point (*desconfío de los perfiles anónimos porque difunden mucha desinformación*). Readers who stop after *utilísimas* miss the crucial Paper 1/2 attitude pivot.",
      },
    ],
  },
  {
    id: "world-around-us-m5",
    title: "Area D MCQ Paper 5 — Subjunctive Shifts, Pivot Traps & Social Justice",
    questions: [
      {
        id: "world-around-us-m5-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "climate-and-pollution",
        question:
          "Complete the environmental cause-and-effect statement: *«En la selva tropical, la tala masiva de árboles provoca directamente _______ .»*",
        options: [
          "el comercio justo",
          "la conexión inalámbrica",
          "la deforestación",
          "el trabajo voluntario",
        ],
        answerIndex: 2,
        hints: [
          "*La tala de árboles* means 'the felling / cutting down of trees'.",
          "Choose the cognate noun describing the clearing of forests.",
        ],
        explanation:
          "**la deforestación** ('deforestation') is the direct result of *la tala de árboles en la selva tropical*. Learners unfamiliar with *la tala* ('felling/logging') sometimes miss the link to *la deforestación*.",
      },
      {
        id: "world-around-us-m5-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "climate-and-pollution",
        question:
          "Choose the ONLY grammatically accurate phrase to complete the conservation report: *«El gobierno ha declarado este bosque _______ para salvar la fauna local.»*",
        options: [
          "un área protegida",
          "una área protegido",
          "un área protegido",
          "el área protegido",
        ],
        answerIndex: 0,
        hints: [
          "Like *agua* and *hambre*, *área* is a **feminine** noun beginning with a stressed initial *á-* sound!",
          "Directly before stressed *á-*, singular *una* shortens to *un*, while the adjective after *área* MUST stay feminine singular (*-a*)!",
        ],
        explanation:
          "**un área protegida** is correct because *área* is feminine (requiring feminine *protegida*), while singular *una* shortens to *un* directly before stressed *á-* for smooth pronunciation. Standard usage shortens *una* to *un* before stressed *á-* (*un área*), and *protegido* wrongly treats *área* as masculine.",
      },
      {
        id: "world-around-us-m5-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "climate-and-pollution",
        question:
          "Read Clara's household update: *«Antes mi familia tiraba toda la basura al mismo cubo, pero ahora mis padres y yo separamos el vidrio y el cartón; en cambio, mi primo Marcos sigue usando botellas de plástico desechables.»* Who has **NOT** improved their recycling habits?",
        options: [
          "Clara",
          "Clara's parents",
          "Clara's whole household",
          "Clara's cousin Marcos",
        ],
        answerIndex: 3,
        hints: [
          "Track the time and contrast pivots: *Antes…* (past) → *pero ahora mis padres y yo…* (changed now) → *en cambio… sigue usando…* ('on the other hand… keeps using…').",
          "Verify **who** is the subject of *sigue usando botellas de plástico desechables*!",
        ],
        explanation:
          "**Clara's cousin Marcos** is the subject of *en cambio, mi primo Marcos sigue usando botellas de plástico desechables* ('keeps using disposable plastic bottles'). A classic Paper 1/2 Listening & Reading pivot trap is picking *Clara's whole household* from the past-tense opener *Antes mi familia tiraba…* without checking who actually changed.",
      },
      {
        id: "world-around-us-m5-q04",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "climate-and-pollution",
        question:
          "Complete the WEIRDO subjunctive sentence with the accurate form of **destruir** (*ellos*): *«Es fundamental que los residuos tóxicos no _______ la biodiversidad marina.»*",
        options: [
          "destruyen",
          "destruyan",
          "destruían",
          "destruyeron",
        ],
        answerIndex: 1,
        hints: [
          "*Es fundamental que* triggers the **present subjunctive** for plural *los residuos tóxicos*.",
          "Start from present *yo* of *destruir* (*destruyo* — with **y**!), drop *-o*, and add the *-ir* subjunctive ending *-an*.",
        ],
        explanation:
          "**destruyan** is the 3rd-person plural present subjunctive of *destruir* (built from *yo destruyo*, keeping the *y*). Learners often forget the subjunctive trigger and pick present indicative *destruyen*, or confuse the *y* with preterite *destruyeron*.",
      },
      {
        id: "world-around-us-m5-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "sustainability-and-action",
        question:
          "Choose the grammatically accurate way to finish this water-saving habit: *«Para ahorrar agua cada mañana, _______ .»*",
        options: [
          "me ducho en cinco minutos en vez de bañarme",
          "me ducho en cinco minutos en vez de bañándome",
          "me ducho en cinco minutos en vez que bañarme",
          "me ducho en cinco minutos en vez de me baño",
        ],
        answerIndex: 0,
        hints: [
          "The substitution phrase 'instead of -ing' is **en vez de** (never *en vez que*).",
          "After the preposition *de*, Spanish requires an **infinitive** (*bañarme*), never a gerund (*-ndo*) or conjugated verb!",
        ],
        explanation:
          "**me ducho en cinco minutos en vez de bañarme** correctly pairs the preposition phrase *en vez de* with the reflexive infinitive *bañarme*. English 'instead of having a bath' tempts many candidates into the gerund trap *en vez de bañándome* or conjugated *en vez de me baño*.",
      },
      {
        id: "world-around-us-m5-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sustainability-and-action",
        question:
          "Complete the Grade-9 WEIRDO call to action with the **present subjunctive** of **reducir** (*nosotros*): *«Es imprescindible que _______ nuestra huella de carbono usando más el tren.»*",
        options: [
          "reducimos",
          "reducamos",
          "reduzcamos",
          "redujimos",
        ],
        answerIndex: 2,
        hints: [
          "*Es imprescindible que* requires the *nosotros* present subjunctive of *reducir*.",
          "Start from the irregular present *yo* form (**reduzco**), drop *-o*, and add *-amos* — keep the **-zc-** stem!",
        ],
        explanation:
          "**reduzcamos** is the *nosotros* present subjunctive of *reducir*, built from *yo reduzco* (*-zc-* carries through all six subjunctive forms). Classic traps are omitting the *z* (*reducamos*), staying in indicative (*reducimos*), or writing preterite (*redujimos*).",
      },
      {
        id: "world-around-us-m5-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sustainability-and-action",
        question:
          "Read the Spanish city-transport report: *«Tanto Madrid como Barcelona han creado Zonas de Bajas Emisiones que limitan la entrada de los coches más contaminantes al centro, al mismo tiempo que amplían los autobuses eléctricos y las bicicletas públicas.»* What two-part strategy are these cities using?",
        options: [
          "Building extra central motorways while closing municipal cycle lanes",
          "Restricting high-polluting cars while expanding electric buses and public bikes",
          "Banning all public buses in favour of private diesel commuter taxis",
          "Expanding city-centre car parks while cutting electric rail services",
        ],
        answerIndex: 1,
        hints: [
          "Look at the two actions linked by *al mismo tiempo que* ('at the same time as'): *limitan la entrada de los coches más contaminantes* + *amplían los autobuses eléctricos y las bicicletas públicas*.",
          "*Ampliar* means 'to expand / enlarge', NOT 'to reduce'!",
        ],
        explanation:
          "**Restricting high-polluting cars while expanding electric buses and public bikes** accurately translates *limitan la entrada de los coches más contaminantes… al mismo tiempo que amplían los autobuses eléctricos y las bicicletas públicas*. Distractors reverse *limitar* and *ampliar* to catch hasty skimming.",
      },
      {
        id: "world-around-us-m5-q08",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "sustainability-and-action",
        question:
          "Complete the purpose clause with a **change of subject**: *«El ayuntamiento instala contenedores nuevos en cada barrio _______ los vecinos _______ reciclar mejor.»*",
        options: [
          "para … puedan",
          "para que … poder",
          "por que … puedan",
          "para que … puedan",
        ],
        answerIndex: 3,
        hints: [
          "Notice that the subject changes from *el ayuntamiento* ('the council') to *los vecinos* ('the residents').",
          "Purpose with a new subject ('so that / in order that') requires **para que** + **present subjunctive** (never bare *para* or an infinitive after *para que*!).",
        ],
        explanation:
          "**para que … puedan** accurately pairs the two-word purpose conjunction *para que* with the *ellos* present subjunctive *puedan* because the subject switches from the council to the residents. Bare *para* only works before an infinitive with the same subject, and *para que poder* mismatches conjunction and verb form.",
      },
      {
        id: "world-around-us-m5-q09",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "global-and-social-issues",
        question:
          "In debates about urban safety, **el vandalismo y la violencia callejera** are direct examples of which Area D social issue?",
        options: [
          "la sequía",
          "la biodiversidad",
          "la delincuencia",
          "la privacidad",
        ],
        answerIndex: 2,
        hints: [
          "*El vandalismo* (vandalism) and *la violencia callejera* (street violence) are both forms of crime.",
          "Match this to the Spanish noun for 'crime / delinquency'.",
        ],
        explanation:
          "**la delincuencia** means 'crime' (encompassing *el vandalismo y la violencia callejera*). Distractors come from other Area D sub-topics: *la sequía* ('drought'), *la biodiversidad* ('biodiversity'), and *la privacidad* ('privacy').",
      },
      {
        id: "world-around-us-m5-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "global-and-social-issues",
        question:
          "Choose the grammatically accurate phrase to complete the housing report: *«El estudio advierte que este invierno hay _______ durmiendo en las calles de la capital.»*",
        options: [
          "muchos sin techos",
          "muchos sin techo",
          "muchas sin techos",
          "mucho sin techo",
        ],
        answerIndex: 1,
        hints: [
          "*Los sin techo* literally means 'those without a roof' — does *techo* ever take a plural *-s*?",
          "Match the quantifier *muchos* (masculine plural for people) with invariable **sin techo**!",
        ],
        explanation:
          "**muchos sin techo** keeps *sin techo* strictly invariable (singular *techo*, never *techos*) while agreeing plural *muchos* with the people described. Adding *-s* to write *muchos sin techos* is a high-frequency accuracy mistake.",
      },
      {
        id: "world-around-us-m5-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "global-and-social-issues",
        question:
          "Complete the social-justice judgement with the accurate verb form: *«Es injusto que millones de personas _______ todavía sin acceso a una vivienda digna.»*",
        options: [
          "vivan",
          "viven",
          "vivirán",
          "vivían",
        ],
        answerIndex: 0,
        hints: [
          "*Es injusto que* ('It is unfair that') is an impersonal value judgement triggering the **present subjunctive**.",
          "*Vivir* is a regular *-ir* verb: swap *-en* to the opposite subjunctive ending **-an**!",
        ],
        explanation:
          "**vivan** is the 3rd-person plural present subjunctive of *vivir*, triggered by *Es injusto que*. Leaving the verb in present indicative (*viven*) or switching to future (*vivirán*) misses the mandatory WEIRDO subjunctive trigger.",
      },
      {
        id: "world-around-us-m5-q12",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "global-and-social-issues",
        question:
          "Double feminine agreement check! Complete the flood report: *«Tras las lluvias torrenciales, las inundaciones dejaron _______ en las calles del pueblo.»*",
        options: [
          "mucho agua sucio",
          "mucho agua sucia",
          "mucha agua sucio",
          "mucha agua sucia",
        ],
        answerIndex: 3,
        hints: [
          "Remember: *agua* is **feminine**, and ONLY the singular articles *el / un* switch immediately before stressed *a-*.",
          "Does the quantifier *mucha* ever change to *mucho* before *agua*, or do BOTH *mucha* and the adjective *sucia* stay feminine?",
        ],
        explanation:
          "**mucha agua sucia** is accurate because *agua* is 100% feminine: adjectives and quantifiers like *mucha* never switch to masculine (unlike singular articles *el/un*), so both *mucha* and *sucia* stay feminine. Writing *mucho agua* by false analogy with *el agua* is one of the sneakiest gender traps.",
      },
      {
        id: "world-around-us-m5-q13",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "charity-and-volunteering",
        question:
          "Every November across Spain, thousands of volunteers stand outside supermarkets during **La Gran Recogida** to collect what?",
        options: [
          "Old laptops and used phone batteries for recycling plants",
          "Non-perishable food for families in need via food banks",
          "Discount train tickets for teenagers studying abroad",
          "Second-hand bicycles to build new municipal bike lanes",
        ],
        answerIndex: 1,
        hints: [
          "*La Gran Recogida de Alimentos* is run by *los Bancos de Alimentos* ('food banks').",
          "*Alimentos no perecederos* = non-perishable food (tins, rice, pasta, oil).",
        ],
        explanation:
          "**Non-perishable food for families in need via food banks** describes *La Gran Recogida de Alimentos* organised by Spanish *Bancos de Alimentos* each November. Knowing *recogida* ('collection drive') and *alimentos* ('food') prevents confusion with e-waste or transport schemes.",
      },
      {
        id: "world-around-us-m5-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "charity-and-volunteering",
        question:
          "Which Spanish sentence accurately translates **'My family sponsors a girl in Colombia'**?",
        options: [
          "Mi familia apadrina una niña en Colombia.",
          "Mi familia apadrina para una niña en Colombia.",
          "Mi familia recauda a una niña en Colombia.",
          "Mi familia apadrina a una niña en Colombia.",
        ],
        answerIndex: 3,
        hints: [
          "First check the exact charity verb: *apadrinar* = 'to sponsor (a child)', whereas *recaudar* = 'to raise (funds)'.",
          "Second check the direct object *una niña*: because she is a specific person, *apadrinar* MUST be followed by the **personal *a***!",
        ],
        explanation:
          "**Mi familia apadrina a una niña en Colombia.** combines the exact verb *apadrinar* ('to sponsor') with the mandatory personal *a* before a human direct object (*a una niña*). Dropping *a* (*apadrina una niña*) or inserting *para* (*apadrina para*) are common translation errors, while *recaudar* is for raising money, not sponsoring a child.",
      },
      {
        id: "world-around-us-m5-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "charity-and-volunteering",
        question:
          "Complete the present-tense volunteering sentence with the accurate spelling of **contribuir** (*él*): *«Hoy en día, mi hermano _______ al banco de alimentos donando arroz y pasta cada semana.»*",
        options: [
          "contribuie",
          "contribue",
          "contribuye",
          "contribuge",
        ],
        answerIndex: 2,
        hints: [
          "Verbs ending in *-uir* (*contribuir, destruir, construir*) insert a **y** before the ending in all present-tense forms except *nosotros/vosotros*!",
          "Pattern: *yo contribuyo, tú contribuyes, él/ella…*",
        ],
        explanation:
          "**contribuye** inserts **y** into the present-tense stem of *-uir* verb *contribuir* (*contribuyo, contribuyes, contribuye*). Omitting the *y* (*contribue*) or spelling it with *i* (*contribuie*) violates Spanish *-uir* conjugation rules.",
      },
      {
        id: "world-around-us-m5-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "charity-and-volunteering",
        question:
          "Complete the Grade-9 past volunteering narrative blending **Imperfect** (background) and **Preterite** (completed result): *«El sábado pasado _______ mucho frío, pero todo el mundo _______ entusiasmado y _______ novecientos euros.»*",
        options: [
          "hacía … estaba … recaudamos",
          "hizo … estuve … recaudábamos",
          "hacía … estuvo … recaudábamos",
          "hace … estaba … recaudaremos",
        ],
        answerIndex: 0,
        hints: [
          "Weather (*mucho frío*) and ongoing crowd mood (*todo el mundo… entusiasmado*) are background descriptions → **Imperfect** (*hacía*, *estaba*).",
          "Raising an exact completed total (*novecientos euros*) on *el sábado pasado* is a single finished achievement → **Preterite** (*recaudamos*)!",
        ],
        explanation:
          "**hacía … estaba … recaudamos** blends Imperfect scene-setting (weather *hacía frío* and mood *estaba entusiasmado*) with a Preterite completed fundraising total (*recaudamos novecientos euros*). Putting the final total into Imperfect (*recaudábamos*) or mismatching person (*estuve* with *todo el mundo*) breaks tense and agreement accuracy.",
      },
      {
        id: "world-around-us-m5-q17",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "digital-media-and-tech",
        question:
          "Which educational benefit of digital technology is expressed by **facilitar el aprendizaje en línea**?",
        options: [
          "Blocking unknown users on messaging applications",
          "Sharing private passwords safely among classmates",
          "Replacing school classrooms completely with robots",
          "Making online learning easier and more accessible",
        ],
        answerIndex: 3,
        hints: [
          "*Facilitar* is related to *fácil* ('easy') → 'to facilitate / make easier'.",
          "*El aprendizaje* comes from *aprender* ('to learn'), and *en línea* = 'online'.",
        ],
        explanation:
          "**Making online learning easier and more accessible** translates *facilitar el aprendizaje en línea*. Candidates who do not link *aprendizaje* to the verb *aprender* often miss this high-scoring Area D advantage phrase.",
      },
      {
        id: "world-around-us-m5-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "digital-media-and-tech",
        question:
          "Complete the online-safety advice with the accurate present subjunctive of **bloquear** (*ellos*): *«Ante el ciberacoso, es aconsejable que los jóvenes _______ inmediatamente a los desconocidos.»*",
        options: [
          "bloquean",
          "bloqueen",
          "bloquearán",
          "bloqueando",
        ],
        answerIndex: 1,
        hints: [
          "*Es aconsejable que* ('It is advisable that') is a WEIRDO recommendation trigger → **present subjunctive**.",
          "Watch the double *e*! The stem of *bloquear* ends in *-e-* (*bloque-*), and the *-ar* subjunctive *ellos* ending is *-en* → *bloque + en*!",
        ],
        explanation:
          "**bloqueen** is the 3rd-person plural present subjunctive of *bloquear* (stem *bloque-* + subjunctive *-en*), triggered by *es aconsejable que*. Staying in present indicative (*bloquean*) or using future (*bloquearán*) misses the mandatory subjunctive.",
      },
      {
        id: "world-around-us-m5-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "digital-media-and-tech",
        question:
          "Read Nuria's message: *«El ordenador me resulta imprescindible para buscar información y practicar idiomas; sin embargo, cuando estudio con el móvil al lado, las notificaciones me distraen cada cinco minutos.»* Why does Nuria get distracted while studying?",
        options: [
          "Because notifications from her nearby phone interrupt her every five minutes",
          "Because her home computer lacks a wireless connection for language apps",
          "Because her younger brother refuses to share the family laptop in the evening",
          "Because online language websites are full of fake news and pop-up scams",
        ],
        answerIndex: 0,
        hints: [
          "Look right after the pivot *sin embargo* ('however'): *cuando estudio con el móvil al lado…*.",
          "Translate *las notificaciones me distraen cada cinco minutos*.",
        ],
        explanation:
          "**Because notifications from her nearby phone interrupt her every five minutes** matches *cuando estudio con el móvil al lado, las notificaciones me distraen cada cinco minutos*. Notice the classic Edexcel structure: she praises *el ordenador* first, then introduces her phone distraction after *sin embargo*.",
      },
      {
        id: "world-around-us-m5-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "digital-media-and-tech",
        question:
          "Complete the computer-safety instruction accurately: *«En la biblioteca pública, cierra siempre tu sesión después de _______ tu trabajo.»*",
        options: [
          "guardando",
          "guardas",
          "guardar",
          "guardaste",
        ],
        answerIndex: 2,
        hints: [
          "Look at the preposition phrase *después de* ('after -ing') right before the gap.",
          "Spanish prepositions (*antes de, después de, sin, para*) ALWAYS take the **infinitive** — and remember *guardar* means 'to save a computer file'!",
        ],
        explanation:
          "**guardar** (infinitive) is required directly after the preposition *después de* ('after saving'). English 'after saving' leads many learners into the gerund trap *después de guardando* or conjugated past *después de guardaste*.",
      },
    ],
  },
  {
    id: "world-around-us-m6",
    title: "Area D MCQ Paper 6 — Grade-9 Synthesis, Idioms & Advanced Reading",
    questions: [
      {
        id: "world-around-us-m6-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "climate-and-pollution",
        question:
          "Which Spanish environmental disaster occurs when an oil tanker leaks crude oil and severely pollutes the sea?",
        options: [
          "la lluvia ácida",
          "la sequía extrema",
          "la capa de ozono",
          "la marea negra",
        ],
        answerIndex: 3,
        hints: [
          "*La marea* means 'tide' and *negra* means 'black' — literally 'the black tide'.",
          "Eliminate *la lluvia ácida* (acid rain), *la sequía* (drought), and *la capa de ozono* (ozone layer).",
        ],
        explanation:
          "**la marea negra** literally means 'black tide' and is the standard Edexcel Spanish term for an oil spill at sea. Students often guess *la lluvia ácida* ('acid rain') when they forget the literal image behind *marea negra*.",
      },
      {
        id: "world-around-us-m6-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "climate-and-pollution",
        question:
          "Complete the municipal announcement with accurate Greek *-ma* gender agreement: *«El ayuntamiento ha lanzado _______ para modernizar _______ de transporte público.»*",
        options: [
          "una programa ambiciosa … la sistema",
          "un programa ambicioso … el sistema",
          "un programa ambiciosa … el sistema",
          "una programa ambicioso … la sistema",
        ],
        answerIndex: 1,
        hints: [
          "Check BOTH nouns: *programa* and *sistema* both belong to the Greek-origin *-ma* group!",
          "Because both *el programa* and *el sistema* are masculine, every article and adjective pairing with them must be masculine singular.",
        ],
        explanation:
          "**un programa ambicioso … el sistema** treats both Greek-origin *-ma* nouns (*el programa*, *el sistema*) as masculine with masculine *un/el* and *ambicioso*. Treating either noun as feminine (*una programa* or *la sistema*) because of its *-a* ending is a top-frequency Paper 2 trap.",
      },
      {
        id: "world-around-us-m6-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "climate-and-pollution",
        question:
          "Which verb accurately translates **'to save'** in the water-conservation advice *«Cerrar el grifo al cepillarte los dientes ayuda a _______ agua»*?",
        options: [
          "guardar",
          "salvar",
          "ahorrar",
          "tirar",
        ],
        answerIndex: 2,
        hints: [
          "Recall how English 'to save' divides three ways in Spanish: files/secrets (*guardar*), rescuing lives (*salvar*), and conserving resources/money (?).",
          "Which verb pairs with *agua*, *electricidad*, *energía*, and *dinero*?",
        ],
        explanation:
          "**ahorrar** is the exact verb for saving/conserving resources such as water, electricity, energy, or money (*ahorrar agua*). Using *guardar* (saving computer files) or *salvar* (rescuing lives or wildlife) is a classic false-equivalent error for English speakers.",
      },
      {
        id: "world-around-us-m6-q04",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "climate-and-pollution",
        question:
          "Read the Spanish news bulletin: *«Tras tres inviernos casi sin precipitaciones en Andalucía, los embalses están bajo mínimos; por ello, las autoridades han restringido el riego agrícola y piden a los ciudadanos ducharse más rápido.»* What two immediate measures have authorities introduced?",
        options: [
          "Restricting farm irrigation and asking citizens to take shorter showers",
          "Closing regional wind farms and banning electric buses during summer",
          "Opening new coal power stations and lowering household water prices",
          "Evacuating coastal villages due to severe winter floods and storms",
        ],
        answerIndex: 0,
        hints: [
          "Decode the crisis first: *casi sin precipitaciones* ('almost without rainfall') + *los embalses están bajo mínimos* ('reservoirs are at record lows').",
          "Look right after *por ello* ('therefore'): *han restringido el riego agrícola* + *piden… ducharse más rápido*.",
        ],
        explanation:
          "**Restricting farm irrigation and asking citizens to take shorter showers** translates *han restringido el riego agrícola y piden a los ciudadanos ducharse más rápido*. Learners who overlook *casi sin precipitaciones* ('almost no rainfall') get caught by the opposite-weather distractor about winter floods.",
      },
      {
        id: "world-around-us-m6-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "sustainability-and-action",
        question:
          "Which Spanish noun phrase means **'sustainable development'**?",
        options: [
          "el cambio climático",
          "el comercio justo",
          "el desarrollo sostenible",
          "el efecto invernadero",
        ],
        answerIndex: 2,
        hints: [
          "*El desarrollo* = development (as in *países en vías de desarrollo*).",
          "Pair *el desarrollo* with the cognate adjective *sostenible* ('sustainable').",
        ],
        explanation:
          "**el desarrollo sostenible** means 'sustainable development'. Students sometimes confuse *el desarrollo sostenible* with *el comercio justo* ('fair trade') because both appear in positive global-solutions discussions.",
      },
      {
        id: "world-around-us-m6-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sustainability-and-action",
        question:
          "Complete BOTH gaps with accurate *g → j* spelling forms of **proteger**: *«Yo siempre _______ los parques naturales, pero es esencial que el gobierno también los _______ .»*",
        options: [
          "protejo … proteja",
          "protego … protega",
          "protejo … protega",
          "protego … proteja",
        ],
        answerIndex: 0,
        hints: [
          "In Spanish, *g* before *o* or *a* sounds hard (like 'go'), so *-ger* verbs change **g → j** before *o* (present *yo*) and before *a* (all present subjunctive forms)!",
          "Apply the *g → j* shift to BOTH *yo* present indicative and *él* present subjunctive after *es esencial que*.",
        ],
        explanation:
          "**protejo … proteja** preserves the soft /x/ sound of *proteger* before *-o* and *-a* by shifting *g → j* in both verbs. Writing *protego* or *protega* drops the consonant shift and loses easy Paper 2 Q8 grammar marks.",
      },
      {
        id: "world-around-us-m6-q07",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "sustainability-and-action",
        question:
          "Complete the sentence with the **preterite** (*yo*) form of **reducir**: *«El año pasado _______ mi consumo eléctrico instalando bombillas de bajo consumo.»*",
        options: [
          "reducí",
          "redujé",
          "reduzco",
          "reduje",
        ],
        answerIndex: 3,
        hints: [
          "All *-ducir* verbs (*reducir, producir, conducir*) form irregular strong preterites with the stem **-duj-**.",
          "Remember the golden rule for strong preterite stems (*tuve, hice, pude, reduje*): the *yo* ending is **-e** with **NO written accent**!",
        ],
        explanation:
          "**reduje** is the *yo* preterite of *reducir* (strong stem *reduj-* + unaccented *-e*). Two classic traps are regularising to *reducí* or putting an incorrect accent on *redujé* (strong preterites never carry accents on *-e / -o*).",
      },
      {
        id: "world-around-us-m6-q08",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "sustainability-and-action",
        question:
          "Complete the Grade-9 Type-2 hypothetical *si*-clause accurately (verb: *invertir*, *ellos*): *«Si los líderes mundiales _______ más en energías renovables, viviríamos en un planeta mucho más limpio.»*",
        options: [
          "invertirían",
          "invirtieran",
          "invierten",
          "invirtieron",
        ],
        answerIndex: 1,
        hints: [
          "Look at the conditional main clause *viviríamos* ('we would live'): a hypothetical *si*-clause requires the **imperfect subjunctive** (*-ra / -se*), NEVER the conditional!",
          "Build from 3rd-person plural preterite of stem-changing *invertir* (*invirtieron*) → drop *-ron* → add *-ran*!",
        ],
        explanation:
          "**invirtieran** is the 3rd-person plural imperfect subjunctive of *invertir* (derived from preterite *invirtieron*), accurately paired with conditional *viviríamos*. Putting conditional *invertirían* right after *si* or keeping indicative preterite *invirtieron* are the top Grade-9 *si*-clause traps.",
      },
      {
        id: "world-around-us-m6-q09",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "global-and-social-issues",
        question:
          "In Area D essays on social inequality, what does the phrase **la brecha entre los ricos y los pobres** mean?",
        options: [
          "A guaranteed fair wage for agricultural workers",
          "The gap between the rich and the poor",
          "A municipal shelter providing winter accommodation",
          "A charity campaign organised by local students",
        ],
        answerIndex: 1,
        hints: [
          "Remember *la brecha* from *la brecha digital* — it means 'gap' or 'divide'.",
          "Combine *la brecha* with *entre los ricos y los pobres* ('between the rich and the poor').",
        ],
        explanation:
          "**The gap between the rich and the poor** translates *la brecha entre los ricos y los pobres*, a high-impact Grade-9 collocation for *la desigualdad social*. Knowing *la brecha* ('gap/divide') unlocks both social inequality and *la brecha digital*.",
      },
      {
        id: "world-around-us-m6-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "global-and-social-issues",
        question:
          "Complete the emotional social-justice statement with the accurate form of **sufrir**: *«Es una vergüenza que tantos niños todavía _______ el hambre y la pobreza extrema.»*",
        options: [
          "sufren",
          "sufrirán",
          "sufrieron",
          "sufran",
        ],
        answerIndex: 3,
        hints: [
          "*Es una vergüenza que* ('It is a disgrace that') is a WEIRDO emotional judgement triggering the **present subjunctive**.",
          "*Sufrir* is a regular *-ir* verb: drop *-o* from *sufro* and add opposite 3rd-person plural ending **-an**!",
        ],
        explanation:
          "**sufran** is the 3rd-person plural present subjunctive of *sufrir*, triggered by *Es una vergüenza que*. Candidates frequently slip back into present indicative (*sufren*) or future (*sufrirán*) after an emotional trigger.",
      },
      {
        id: "world-around-us-m6-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "global-and-social-issues",
        question:
          "Read Elena's commentary: *«A pesar de los avances económicos recientes, en muchas regiones en vías de desarrollo las niñas siguen teniendo menos oportunidades escolares que los niños, lo que perpetúa la desigualdad.»* What problem persists despite economic progress?",
        options: [
          "Girls now receive far more university scholarships than boys",
          "Economic growth has completely wiped out rural illiteracy",
          "Girls still have fewer school opportunities than boys, prolonging inequality",
          "Rural primary schools have replaced all paper textbooks with free tablets",
        ],
        answerIndex: 2,
        hints: [
          "Look past the concession *A pesar de los avances económicos recientes* ('Despite recent economic advances').",
          "Focus on *siguen teniendo menos oportunidades escolares* ('continue having fewer school opportunities') + *lo que perpetúa la desigualdad*.",
        ],
        explanation:
          "**Girls still have fewer school opportunities than boys, prolonging inequality** matches *las niñas siguen teniendo menos oportunidades escolares que los niños, lo que perpetúa la desigualdad*. Distractors invert *menos* ('fewer') into 'more' or overstate *avances económicos*.",
      },
      {
        id: "world-around-us-m6-q12",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "global-and-social-issues",
        question:
          "Complete BOTH gaps with accurate neuter *lo* and existential subjunctive: *«_______ es que todavía _______ tanta discriminación contra los refugiados.»*",
        options: [
          "Lo más triste … haya",
          "La más triste … haya",
          "Lo más triste … hay",
          "El más triste … hayan",
        ],
        answerIndex: 0,
        hints: [
          "'The saddest thing' uses neuter **lo** + singular adjective (*Lo más triste*).",
          "After *Lo más triste es que* (an emotional evaluation), the task asks for the existential present subjunctive, which is always singular: **haya**!",
        ],
        explanation:
          "**Lo más triste … haya** pairs neuter *lo* ('the saddest thing') with the invariable existential subjunctive *haya* ('that there is'). Indicative *hay* is also heard after *lo más triste es que*, but the task asks for the subjunctive; the other traps are using *La más triste* instead of neuter *Lo*, or pluralising existential *haber* to *hayan*.",
      },
      {
        id: "world-around-us-m6-q13",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "charity-and-volunteering",
        question:
          "In essays about charity and volunteering, what does the idiom **marcar la diferencia** mean?",
        options: [
          "To calculate a charity's annual budget",
          "To organise a competitive sports tournament",
          "To complain about local social problems",
          "To make a difference",
        ],
        answerIndex: 3,
        hints: [
          "Literally 'to mark the difference' — an authentic high-scoring cognate idiom paired with *aportar mi granito de arena*.",
          "Think of how volunteers feel their efforts positively impact their community.",
        ],
        explanation:
          "**To make a difference** translates *marcar la diferencia* (e.g. *el voluntariado nos permite marcar la diferencia*). Translating English 'make a difference' literally as *hacer una diferencia* sounds unnatural compared to authentic *marcar la diferencia*.",
      },
      {
        id: "world-around-us-m6-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "charity-and-volunteering",
        question:
          "Complete the school-charity suggestion with the accurate **present subjunctive** of **organizar** (*nosotros*): *«Nuestra profesora sugiere que _______ una venta de pasteles para apoyar al comedor social.»*",
        options: [
          "organizamos",
          "organizemos",
          "organicemos",
          "organizaríamos",
        ],
        answerIndex: 2,
        hints: [
          "*Sugiere que* ('suggests that') is a WEIRDO recommendation trigger → *nosotros* present subjunctive (*-emos*).",
          "Remember the *-zar → -c-* spelling rule before **e** (*organizar* → *organic-* + *-emos*)!",
        ],
        explanation:
          "**organicemos** is the *nosotros* present subjunctive of *organizar*, shifting *z → c* before *-emos*. Students frequently drop easy accuracy marks by spelling *organizemos* with *z* before *e*, or staying in present indicative *organizamos*.",
      },
      {
        id: "world-around-us-m6-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "charity-and-volunteering",
        question:
          "Read the school newsletter: *«El trimestre pasado cincuenta alumnos corrieron cinco kilómetros en nuestra carrera benéfica; aunque esperábamos reunir seiscientos euros, al final recaudamos novecientos cincuenta para la residencia de ancianos.»* How much money did they **actually** raise?",
        options: [
          "950 euros",
          "600 euros",
          "500 euros",
          "550 euros",
        ],
        answerIndex: 0,
        hints: [
          "Watch the classic Edexcel number trap: distinguish what they **expected** (*esperábamos reunir seiscientos euros*) from what they **actually raised** (*al final recaudamos…*)!",
          "Decode *novecientos cincuenta* (*novecientos* = 900 + *cincuenta* = 50).",
        ],
        explanation:
          "**950 euros** translates *al final recaudamos novecientos cincuenta*. Examiners deliberately place the expected target (*seiscientos* = 600) right before the real total to catch listeners and readers who stop at the first euro figure they see.",
      },
      {
        id: "world-around-us-m6-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "charity-and-volunteering",
        question:
          "Which Paper 3 Speaking response on volunteering successfully combines **all three time frames** (Past, Present, and Future)?",
        options: [
          "Todos los sábados colaboro en una tienda solidaria, dono ropa usada y apoyo a los necesitados.",
          "El mes pasado recaudamos fondos, ahora colaboro en un banco de alimentos y el año próximo trabajaré en una ONG.",
          "El verano pasado organicé una carrera benéfica, doné juguetes y repartí comida caliente en el barrio.",
          "En el futuro haré trabajo voluntario, ayudaré a los refugiados y aportaré mi granito de arena.",
        ],
        answerIndex: 1,
        hints: [
          "Scan the verbs in each response to verify **three distinct time frames**: Preterite (past), Present, AND Future!",
          "Look for *El mes pasado + preterite*, *ahora + present*, and *el año próximo + future* in a single answer.",
        ],
        explanation:
          "**El mes pasado recaudamos fondos, ahora colaboro en un banco de alimentos y el año próximo trabajaré en una ONG.** hits all three time frames (Past *recaudamos*, Present *colaboro*, Future *trabajaré*). Each distractor stays locked inside a single time frame (all present, all past, or all future), which caps Linguistic Knowledge marks in Paper 2 Q7 and Paper 3.",
      },
      {
        id: "world-around-us-m6-q17",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "digital-media-and-tech",
        question:
          "Before logging out of a school computer, your teacher says: *«Asegúrate de guardar el archivo antes de apagar el ordenador.»* What does **el archivo** mean?",
        options: [
          "the password",
          "the web link",
          "the file / document",
          "the wireless router",
        ],
        answerIndex: 2,
        hints: [
          "On a Spanish computer menu, 'Save file' is *Guardar archivo*.",
          "Eliminate *la contraseña* (password), *el enlace* (web link), and *la conexión inalámbrica* (wireless connection).",
        ],
        explanation:
          "**the file / document** is the meaning of *el archivo* (paired with *guardar* = 'to save a file'). Learners sometimes confuse *el archivo* with *el enlace* ('link') or *la contraseña* ('password') in tech instructions.",
      },
      {
        id: "world-around-us-m6-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "digital-media-and-tech",
        question:
          "Choose the connector that accurately precedes a **noun phrase** to introduce a balanced contrast: *«_______ sus indudables ventajas educativas, las redes sociales pueden provocar adicción si no ponemos límites.»*",
        options: [
          "Sin embargo",
          "Además",
          "Por lo tanto",
          "A pesar de",
        ],
        answerIndex: 3,
        hints: [
          "Look right after the gap: *sus indudables ventajas educativas* is a **noun phrase**, NOT a full clause with a verb!",
          "Which Spanish expression means 'Despite / In spite of' and goes directly before a noun or infinitive?",
        ],
        explanation:
          "**A pesar de** ('Despite / In spite of') directly precedes a noun phrase (*A pesar de sus indudables ventajas*). *Sin embargo* ('however') introduces a full clause rather than a bare noun phrase, *Además* needs *de* before a noun and adds rather than contrasts, and *Por lo tanto* means 'therefore' (consequence, not contrast).",
      },
      {
        id: "world-around-us-m6-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "digital-media-and-tech",
        question:
          "Complete the family screen-time sentence with the accurate structure after **seguir**: *«Aunque mis padres pusieron un límite de una hora al día, mi hermano menor _______ demasiado tiempo frente a la pantalla.»*",
        options: [
          "sigue pasar",
          "sigue pasando",
          "sigue pasado",
          "sigue pasa",
        ],
        answerIndex: 1,
        hints: [
          "To say someone 'keeps / carries on doing something', Spanish uses **seguir + gerund (-ando / -iendo)**!",
          "Form the gerund of *-ar* verb *pasar* (*-ando*).",
        ],
        explanation:
          "**sigue pasando** ('keeps spending') uses the Grade-9 idiom *seguir + gerund (-ando / -iendo)* to express a continuing action. Unlike *soler* or *evitar*, *seguir* ('to keep on -ing') takes the gerund rather than the infinitive (*sigue pasar*) or past participle (*sigue pasado*).",
      },
      {
        id: "world-around-us-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "digital-media-and-tech",
        question:
          "Complete the Grade-9 online-privacy rule with BOTH accurate *nosotros* present subjunctive forms (*compartir* and *cambiar*): *«Para proteger nuestra privacidad, es aconsejable que no _______ datos personales y que _______ nuestras contraseñas con frecuencia.»*",
        options: [
          "compartamos … cambiemos",
          "compartimos … cambiamos",
          "compartemos … cambiamos",
          "compartamos … cambiamos",
        ],
        answerIndex: 0,
        hints: [
          "*Es aconsejable que* triggers the **present subjunctive** in BOTH clauses joined by *y que*!",
          "Swap the theme vowels for *nosotros*: *-ir* verb *compartir* → **-amos** (*compartamos*); *-ar* verb *cambiar* → **-emos** (*cambiemos*)!",
        ],
        explanation:
          "**compartamos … cambiemos** puts BOTH verbs into the *nosotros* present subjunctive after *es aconsejable que… y que…*. A very common Grade-9 pitfall is putting the first verb into the subjunctive (*compartamos*) and forgetting to keep the second verb in the subjunctive (*cambiamos* instead of *cambiemos*).",
      },
    ],
  },
];
