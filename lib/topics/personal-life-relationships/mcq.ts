import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  {
    id: "personal-life-relationships-m1",
    title: "MCQ Paper 1 — Family Dynamics, Descriptions & Partnerships",
    questions: [
      {
        id: "personal-life-relationships-m1-q01",
        kind: "mcq",
        question:
          "Choose the grammatically accurate Spanish sentence for **'I am sixteen years old and I am an only child (girl).'**",
        options: [
          "Tengo dieciséis años y soy hija única.",
          "Soy dieciséis años y soy una hija única.",
          "Tengo dieciséis años y estoy hijo único.",
          "Estoy dieciséis años y tengo hija única.",
        ],
        answerIndex: 0,
        difficulty: "warmup",
        guideRef: "family-and-descriptions",
        strategy: "Use tener for age and ser without un/una for identity labels",
        hints: [
          "Spanish expresses age with *tener*, never *ser* or *estar*.",
          "Identity roles like *hija única* take *ser* and match the feminine gender (*-a*).",
        ],
        explanation:
          "**Tengo dieciséis años y soy hija única** is right: Spanish uses *tener* for age and *ser* for family status/identity with feminine agreement (*hija única*). *Soy dieciséis años* and *Estoy dieciséis años* wrongly translate English 'am' literally.",
      },
      {
        id: "personal-life-relationships-m1-q02",
        kind: "mcq",
        question:
          "Complete the sentence accurately: *En casa, **mi familia** _______, así que me llevo de maravilla con todos.*",
        options: [
          "son muy comprensivos",
          "es muy comprensiva y unida",
          "están muy comprensivas",
          "es muy comprensivos",
        ],
        answerIndex: 1,
        difficulty: "core",
        guideRef: "family-and-descriptions",
        strategy: "Match collective singular nouns in gender and number",
        hints: [
          "Check the grammatical number and gender of *mi familia* in Spanish.",
          "Even though a family contains several people, *la familia* is singular and feminine!",
        ],
        explanation:
          "**es muy comprensiva y unida** is correct because *la familia* is a singular feminine noun in Spanish, requiring 3rd-person singular *es* and feminine singular adjectives (*comprensiva*, *unida*). *son muy comprensivos* would only be grammatical after a plural subject like *mis padres*.",
      },
      {
        id: "personal-life-relationships-m1-q03",
        kind: "mcq",
        question:
          "Which verb form correctly completes the gap? *Físicamente, yo _______ mucho a mi madre porque las dos tenemos el pelo rizado.*",
        options: [
          "parezco",
          "me pareces",
          "me parezco",
          "se parece",
        ],
        answerIndex: 2,
        difficulty: "core",
        guideRef: "family-and-descriptions",
        strategy: "Combine reflexive pronoun + -zco yo shift",
        hints: [
          "'To look like / resemble someone' is the reflexive idiom *parecerse a*.",
          "For *yo*, *parecer* inserts *-zc-* before *-o* and needs the *yo* reflexive pronoun.",
        ],
        explanation:
          "**me parezco** combines the mandatory *yo* reflexive pronoun *me* (from *parecerse a*) with the irregular *-zco* first-person stem *parezco*. Bare *parezco* without *me* means 'I seem' rather than 'I resemble'.",
      },
      {
        id: "personal-life-relationships-m1-q04",
        kind: "mcq",
        question:
          "Read Lucía's comment: *«Mi hermano mayor es muy **sensato**, aunque a veces es un poco **egoísta**.»* What is she saying about her older brother?",
        options: [
          "He is very sensitive, although sometimes he is a bit stubborn.",
          "He is very talkative, although sometimes he is a bit jealous.",
          "He is very sensible, although sometimes he is a bit lazy.",
          "He is very sensible, although sometimes he is a bit selfish.",
        ],
        answerIndex: 3,
        difficulty: "warmup",
        guideRef: "family-and-descriptions",
        strategy: "Spot the sensible vs sensato false friend",
        hints: [
          "Beware the Spanish false friend: *sensible* means 'sensitive', whereas *sensato* means something else!",
          "*Egoísta* (ending in *-a* even for masculine *mi hermano*) means 'selfish'.",
        ],
        explanation:
          "**He is very sensible, although sometimes he is a bit selfish** is accurate: *sensato* means level-headed/sensible (whereas *sensible* = sensitive), and *egoísta* means selfish (invariable *-a* for both masculine and feminine).",
      },
      {
        id: "personal-life-relationships-m1-q05",
        kind: "mcq",
        question:
          "Select the correct preposition and verb form: *Siempre _______ mi hermana mayor porque nunca cuenta mis secretos.*",
        options: [
          "confío en",
          "confío a",
          "confio de",
          "me confío con",
        ],
        answerIndex: 0,
        difficulty: "core",
        guideRef: "family-and-descriptions",
        strategy: "Memorise verb + fixed preposition + hiatus accent",
        hints: [
          "Which preposition always follows *confiar* to mean 'to trust (in)'?",
          "Check the written accent on *yo* present of *confiar* (*-iar* hiatus verb like *enviar*).",
        ],
        explanation:
          "**confío en** is right: *confiar* takes an acute accent on the *í* in boot forms (*confío, confías, confía, confían*) and always governs the preposition **en** (never *confío a*).",
      },
      {
        id: "personal-life-relationships-m1-q06",
        kind: "mcq",
        question:
          "What does **los parientes** mean in *«Durante las fiestas navideñas visitamos a todos nuestros parientes»*?",
        options: [
          "parents",
          "relatives",
          "partners",
          "stepbrothers",
        ],
        answerIndex: 1,
        difficulty: "warmup",
        guideRef: "family-and-descriptions",
        strategy: "Distinguish los parientes from los padres",
        hints: [
          "*Los padres* means 'parents' — don't fall for the English lookalike!",
          "Think of extended family members (aunts, uncles, cousins).",
        ],
        explanation:
          "**relatives** is right: *los parientes* is a classic Edexcel Paper 1/2 false friend meaning extended relatives, whereas 'parents' is *los padres*.",
      },
      {
        id: "personal-life-relationships-m1-q07",
        kind: "mcq",
        question:
          "Choose the accurate Spanish translation for **'My cousin wants to marry her partner next year.'**",
        options: [
          "Mi prima quiere casar a su pareja el año que viene.",
          "Mi prima quiere se casar de su pareja el año que viene.",
          "Mi prima quiere casarse con su pareja el año que viene.",
          "Mi prima quiere casarse a su pareja el año que viene.",
        ],
        answerIndex: 2,
        difficulty: "core",
        guideRef: "marriage-and-partnerships",
        strategy: "Use reflexive casarse + con",
        hints: [
          "'To get married to someone' requires reflexive *casarse* plus a fixed preposition.",
          "Attach the matching 3rd-person reflexive pronoun *-se* onto the infinitive *casar*, followed by *con*.",
        ],
        explanation:
          "**Mi prima quiere casarse con su pareja el año que viene** is correct: 'to marry someone' in Spanish is always reflexive **casarse con** (*casar a alguien* means to officiate someone's wedding!).",
      },
      {
        id: "personal-life-relationships-m1-q08",
        kind: "mcq",
        question:
          "Complete the sentence with the grammatically correct phrase: *En mi opinión, es mejor _______ antes de formar una familia.*",
        options: [
          "independizando económicamente",
          "me independizo económicamente",
          "independizar económicamente",
          "independizarse económicamente",
        ],
        answerIndex: 3,
        difficulty: "core",
        guideRef: "marriage-and-partnerships",
        strategy: "Use impersonal es mejor + reflexive infinitive",
        hints: [
          "After an impersonal expression (*es mejor*) with no `que`, Spanish uses an infinitive.",
          "'To become independent' is reflexive *independizarse* (unlike transitive *independizar*).",
        ],
        explanation:
          "**independizarse económicamente** is correct: impersonal *es mejor* (without *que*) takes the infinitive, and 'to become independent / move out' requires reflexive **independizarse** rather than bare *independizar* or the gerund *independizando*.",
      },
      {
        id: "personal-life-relationships-m1-q09",
        kind: "mcq",
        question:
          "Which word accurately completes: *La ceremonia fue preciosa: hubo más de cien invitados en _______ de mi tía.*",
        options: [
          "la boda",
          "el matrimonio",
          "el estado civil",
          "la luna de miel",
        ],
        answerIndex: 0,
        difficulty: "warmup",
        guideRef: "marriage-and-partnerships",
        strategy: "Distinguish wedding ceremony (la boda) from marriage (el matrimonio)",
        hints: [
          "Over 100 guests attended a specific one-day ceremony.",
          "*El matrimonio* is the legal/social institution; which feminine noun means the wedding ceremony itself?",
        ],
        explanation:
          "**la boda** means the wedding ceremony/reception that guests attend, whereas *el matrimonio* refers to the state or institution of marriage and *la luna de miel* is the honeymoon.",
      },
      {
        id: "personal-life-relationships-m1-q10",
        kind: "mcq",
        question:
          "Complete the sentence with the correct form after **antes de**: *Prefiero ahorrar suficiente dinero antes de _______.*",
        options: [
          "casándome",
          "casarme",
          "me caso",
          "casarse",
        ],
        answerIndex: 1,
        difficulty: "core",
        guideRef: "marriage-and-partnerships",
        strategy: "Preposition + infinitive with person-matched reflexive pronoun",
        hints: [
          "After any Spanish preposition (*antes de*, *después de*, *sin*), you must use an infinitive, never a gerund (*-ando*).",
          "Who prefers to save money? *Prefiero* = *yo*, so match the attached reflexive pronoun to *yo*!",
        ],
        explanation:
          "**casarme** is right: *antes de* must be followed by an infinitive (*casar-*), and because the subject of *prefiero* is *yo*, the reflexive pronoun adjusts from *-se* to **-me** (*casarme*).",
      },
      {
        id: "personal-life-relationships-m1-q11",
        kind: "mcq",
        question:
          "Read the survey excerpt: *«Hoy en día, cada vez más jóvenes españoles eligen **convivir** con su novio o novia porque los alquileres son carísimos y consideran que un papel legal no cambia el amor.»* According to the text, what are more young Spaniards choosing to do?",
        options: [
          "Get divorced early because rent is too expensive.",
          "Have a huge traditional church wedding.",
          "Live together with their partner without getting married.",
          "Stay living with their grandparents until age forty.",
        ],
        answerIndex: 2,
        difficulty: "core",
        guideRef: "marriage-and-partnerships",
        strategy: "Decode convivir + context clue un papel legal",
        hints: [
          "*Con-* (together) + *vivir* (to live) gives the core meaning of *convivir*.",
          "*Un papel legal no cambia el amor* confirms they are skipping formal marriage.",
        ],
        explanation:
          "**Live together with their partner without getting married** matches *convivir con su novio o novia* and their belief that *un papel legal* (a marriage certificate) does not change love.",
      },
      {
        id: "personal-life-relationships-m1-q12",
        kind: "mcq",
        question:
          "Choose the sentence with **100% accurate adjective agreement**:",
        options: [
          "Mis hermanas menores son muy habladores y cariñosas.",
          "Mi padre es una persona muy comprensivo y trabajadora.",
          "Mi hermano gemelo es egoísto pero muy leal.",
          "Mis abuelas son mujeres muy habladoras y generosas.",
        ],
        answerIndex: 3,
        difficulty: "core",
        guideRef: "family-and-descriptions",
        strategy: "Check -or → -ora/-oras, la persona agreement, and invariable -ista",
        hints: [
          "Adjectives ending in *-dor* (*hablador*, *trabajador*) add *-a* / *-as* in the feminine!",
          "Remember *egoísta* never becomes *-isto*, and after *una persona* adjectives agree with feminine *persona* (*comprensiva*).",
        ],
        explanation:
          "**Mis abuelas son mujeres muy habladoras y generosas** is completely accurate. *Habladores* fails feminine *hermanas*; *comprensivo* fails feminine noun *una persona*; and *egoísto* does not exist (*egoísta* is invariable for gender).",
      },
      {
        id: "personal-life-relationships-m1-q13",
        kind: "mcq",
        question:
          "Which phrase correctly completes: *Mi hermana y yo tenemos caracteres opuestos, así que a veces _______ por tonterías, pero enseguida hacemos las paces.*",
        options: [
          "nos peleamos",
          "se pelean",
          "me peleo",
          "nos pelearon",
        ],
        answerIndex: 0,
        difficulty: "warmup",
        guideRef: "family-and-descriptions",
        strategy: "Match reciprocal nosotros in the habitual present",
        hints: [
          "*Mi hermana y yo* = *nosotros/nosotras*.",
          "*A veces* + *hacemos las paces* signals habitual present tense.",
        ],
        explanation:
          "**nos peleamos** matches the compound subject *mi hermana y yo* (*nosotros*) in the habitual present tense ('we quarrel with each other').",
      },
      {
        id: "personal-life-relationships-m1-q14",
        kind: "mcq",
        question:
          "What is **una familia monoparental**?",
        options: [
          "A family where grandparents, parents and cousins share one house.",
          "A single-parent family where one parent raises the children.",
          "A family with only one child and no siblings.",
          "A blended family with stepbrothers and stepsisters.",
        ],
        answerIndex: 1,
        difficulty: "warmup",
        guideRef: "marriage-and-partnerships",
        strategy: "Break down mono- (one) + parental",
        hints: [
          "Prefix *mono-* means 'one / single'.",
          "Don't confuse *monoparental* (one parent) with *hijo único* (only child)!",
        ],
        explanation:
          "**A single-parent family where one parent raises the children** is the exact meaning of *una familia monoparental* (an only child is *hijo/a único/a*, and a blended stepfamily is *una familia reconstituida*).",
      },
      {
        id: "personal-life-relationships-m1-q15",
        kind: "mcq",
        question:
          "Select the correct Spanish pronoun contraction: *Mi prima mayor es súper leal; sé que siempre puedo contar _______.*",
        options: [
          "con ella y ella cuenta con mí",
          "con ella y ella cuenta conmigo",
          "en ella y ella cuenta con yo",
          "a ella y ella cuenta conmigo",
        ],
        answerIndex: 1,
        difficulty: "challenge",
        guideRef: "family-and-descriptions",
        strategy: "Apply contar con + con mí → conmigo",
        hints: [
          "'To count on someone' is *contar con alguien*.",
          "In Spanish, *con + mí* NEVER stays two words — it fuses into a special single form!",
          "Check *conmigo* ('with me') vs invalid *con mí* or *con yo*.",
        ],
        explanation:
          "**con ella y ella cuenta conmigo** is right: *contar con* takes regular *con ella* in the 3rd person, while *con + mí* obligatorily contracts to **conmigo** (just as *con + ti* becomes *contigo*).",
      },
      {
        id: "personal-life-relationships-m1-q16",
        kind: "mcq",
        question:
          "Complete the sentence accurately: *En mi barrio, **la gente** _______ muy amable con las familias recién llegadas.*",
        options: [
          "son siempre",
          "están siempre",
          "es siempre",
          "fueron siempre",
        ],
        answerIndex: 2,
        difficulty: "core",
        guideRef: "family-and-descriptions",
        strategy: "Treat collective noun la gente as singular feminine",
        hints: [
          "Check whether *la gente* ('people') is singular or plural in Spanish grammar.",
          "Just like *la familia*, *la gente* takes 3rd-person singular verbs!",
        ],
        explanation:
          "**es siempre** is right because *la gente* is grammatically singular feminine in Spanish, taking singular *es* for an enduring trait. A very common student trap is translating English 'people are' literally as plural *son siempre* or *están siempre*.",
      },
      {
        id: "personal-life-relationships-m1-q17",
        kind: "mcq",
        question:
          "Read Tomás's note: *«Mi madre volvió a casarse hace cinco años; ahora vivo con mi **padrastro** y mi **hermanastro menor**, y nos llevamos fenomenal.»* Who now lives with Tomás?",
        options: [
          "His maternal grandfather and his older twin brother.",
          "His godfather and his younger male cousin.",
          "His maternal uncle and his older stepsister.",
          "His stepfather and his younger stepbrother.",
        ],
        answerIndex: 3,
        difficulty: "warmup",
        guideRef: "family-and-descriptions",
        strategy: "Recognise -astro/-astra stepfamily suffixes and menor = younger",
        hints: [
          "The suffix *-astro* signals a step-relative (*padrastro*, *hermanastro*).",
          "Remember *menor* means 'younger', whereas *mayor* means 'older'.",
        ],
        explanation:
          "**His stepfather and his younger stepbrother** accurately translates *padrastro* and *hermanastro menor*. Students often fall into the trap of confusing *padrastro* with *padrino* (godfather) or mixing up *menor* (younger) with *mayor* (older).",
      },
      {
        id: "personal-life-relationships-m1-q18",
        kind: "mcq",
        question:
          "Choose the grammatically accurate Spanish sentence for **'My aunt divorced her husband two years ago, and now she is happily single.'**",
        options: [
          "Mi tía se divorció de su marido hace dos años y ahora está felizmente soltera.",
          "Mi tía divorció a su marido hace dos años y ahora tiene felizmente soltera.",
          "Mi tía se divorció con su marido hace dos años y ahora está felizmente soltero.",
          "Mi tía se divorciaba de su marido hace dos años y ahora hace felizmente soltera.",
        ],
        answerIndex: 0,
        difficulty: "core",
        guideRef: "marriage-and-partnerships",
        strategy: "Pair divorciarse de + preterite + estar soltera",
        hints: [
          "'To divorce someone' in Spanish is reflexive **divorciarse de** (unlike *casarse con*!).",
          "*Hace dos años* marks a completed past event (Preterite), and marital status here uses **estar** with feminine agreement for *mi tía*.",
        ],
        explanation:
          "**Mi tía se divorció de su marido hace dos años y ahora está felizmente soltera** combines reflexive preterite *se divorció* + fixed preposition **de** + *está soltera*. A frequent trap is copying *con* from *casarse con* (*se divorció con*) or dropping the reflexive pronoun (*divorció a*).",
      },
      {
        id: "personal-life-relationships-m1-q19",
        kind: "mcq",
        question:
          "Check noun gender agreement carefully: *Mi tío Carlos está feliz con su novio; dice que **su pareja** es muy _______.*",
        options: [
          "cariñoso y trabajador",
          "cariñosos y trabajadores",
          "cariñosa y trabajadora",
          "cariñosas y trabajadoras",
        ],
        answerIndex: 2,
        difficulty: "core",
        guideRef: "marriage-and-partnerships",
        strategy: "Agree adjectives with feminine singular la pareja regardless of the partner's gender",
        hints: [
          "Look at the grammatical gender and number of the noun *la pareja* ('partner').",
          "Even when referring to a man, *la pareja* stays singular feminine, and *-dor* adds *-a* in the feminine!",
        ],
        explanation:
          "**cariñosa y trabajadora** agrees with the singular feminine noun *la pareja*. Many candidates fall into the trap of writing masculine *cariñoso y trabajador* because Carlos's partner is male, forgetting that Spanish adjectives agree with the grammatical gender of *la pareja*.",
      },
      {
        id: "personal-life-relationships-m1-q20",
        kind: "mcq",
        question:
          "Read Nora's description of her little brother: *«Hugo llora fácilmente con las películas tristes y se preocupa mucho por los animales; es un niño muy **sensible**.»* Why is **sensible** the right word here?",
        options: [
          "Because sensible means stubborn and reluctant to compromise.",
          "Because sensible means practical and careful with money.",
          "Because sensible means talkative and eager to chat with strangers.",
          "Because sensible means emotionally sensitive and easily moved.",
        ],
        answerIndex: 3,
        difficulty: "challenge",
        guideRef: "family-and-descriptions",
        strategy: "Distinguish emotional sensible from practical sensato",
        hints: [
          "Look at the context clues: *llora fácilmente con las películas tristes* and *se preocupa mucho por los animales*.",
          "Don't confuse Spanish *sensible* with English 'sensible' (*sensato/a*)!",
        ],
        explanation:
          "**Because sensible means emotionally sensitive and easily moved** fits Hugo crying at sad films and caring deeply about animals. Students often misread *sensible* as English 'sensible/practical', which is actually **sensato/a** in Spanish.",
      },
    ],
  },
  {
    id: "personal-life-relationships-m2",
    title: "MCQ Paper 2 — Friendship, Peer Pressure & Childhood Imperfect",
    questions: [
      {
        id: "personal-life-relationships-m2-q01",
        kind: "mcq",
        question:
          "Complete this Grade-9 sentence about an ideal friend: *Para mí, es fundamental encontrar un amigo sincero que _______ guardar un secreto.*",
        options: [
          "sabe",
          "sabría",
          "sepa",
          "supo",
        ],
        answerIndex: 2,
        difficulty: "challenge",
        guideRef: "friends-and-peer-pressure",
        strategy: "Use present subjunctive after an indefinite/hypothetical antecedent",
        hints: [
          "*Encontrar un amigo que…* describes a hypothetical, desired friend rather than one known individual.",
          "Unknown/ideal relative clauses trigger the **present subjunctive**.",
          "*Saber* is one of the 6 DISHES irregulars in the present subjunctive!",
        ],
        explanation:
          "**sepa** is the present subjunctive of *saber*, required because *encontrar un amigo sincero que…* refers to a hypothetical ideal friend rather than a specific person you already have (*tengo un amigo que sabe…*).",
      },
      {
        id: "personal-life-relationships-m2-q02",
        kind: "mcq",
        question:
          "Contrast with Q01 — choose the right verb when the friend IS real and known: *Tengo una mejor amiga que se llama Sofía y que siempre me _______ la verdad.*",
        options: [
          "diga",
          "digas",
          "decir",
          "dice",
        ],
        answerIndex: 3,
        difficulty: "core",
        guideRef: "friends-and-peer-pressure",
        strategy: "Use present indicative for a specific known antecedent",
        hints: [
          "Sofía is a named, real person (*Tengo una mejor amiga que se llama Sofía*).",
          "Known facts about an existing person take the **present indicative** of *decir* (*e → i*).",
        ],
        explanation:
          "**dice** (present indicative of *decir*) is correct because Sofía is a specific, existing friend. The subjunctive *diga* would only be used for an unknown or sought-after friend (*busco una amiga que me diga la verdad*).",
      },
      {
        id: "personal-life-relationships-m2-q03",
        kind: "mcq",
        question:
          "Which phrase accurately translates **'peer pressure influences young people'**?",
        options: [
          "La presión del grupo influye en los jóvenes.",
          "La presión del grupo influyen en los jóvenes.",
          "El grupo de presión influya de los jóvenes.",
          "La presión de amigos influyen sobre el joven.",
        ],
        answerIndex: 0,
        difficulty: "core",
        guideRef: "friends-and-peer-pressure",
        strategy: "Pair influir (-uir → -uye) with preposition en",
        hints: [
          "Singular subject *la presión del grupo* requires 3rd-person singular verb *influye* (verbs in *-uir* insert *y*).",
          "'To influence someone' in Spanish is *influir **en** alguien*.",
        ],
        explanation:
          "**La presión del grupo influye en los jóvenes** uses the standard IGCSE collocation *la presión del grupo*, the *-uir* spelling change *influye*, and the fixed preposition **en**.",
      },
      {
        id: "personal-life-relationships-m2-q04",
        kind: "mcq",
        question:
          "Choose the natural Spanish way to say **'My grandfather always gives me very good advice.'**",
        options: [
          "Mi abuelo siempre me da muy buen consejo.",
          "Mi abuelo siempre me da muy buenos consejos.",
          "Mi abuelo siempre me pide muy buenas consejas.",
          "Mi abuelo siempre me hace muy buen aviso.",
        ],
        answerIndex: 1,
        difficulty: "core",
        guideRef: "friends-and-peer-pressure",
        strategy: "Use countable plural buenos consejos for general advice",
        hints: [
          "English 'advice' is uncountable singular, but Spanish treats pieces of advice as a countable masculine plural noun!",
          "Watch false friend *aviso* (= warning/notice, not advice).",
        ],
        explanation:
          "**Mi abuelo siempre me da muy buenos consejos** is idiomatic Spanish: *dar buenos consejos* uses masculine plural *consejos* where English uses uncountable singular 'good advice'.",
      },
      {
        id: "personal-life-relationships-m2-q05",
        kind: "mcq",
        question:
          "Complete the WEIRDO advice clause: *Cuando tengo problemas en el instituto, mi madre me aconseja que _______ con mi tutor.*",
        options: [
          "hablo",
          "hablaré",
          "hable",
          "hablando",
        ],
        answerIndex: 2,
        difficulty: "core",
        guideRef: "friends-and-peer-pressure",
        strategy: "Trigger present subjunctive after aconsejar que",
        hints: [
          "*Me aconseja que…* is a WEIRDO recommendation verb with a change of subject (*mi madre → yo*).",
          "Flip regular *-ar* verb *hablar* to its *yo* present subjunctive ending!",
        ],
        explanation:
          "**hable** is the *yo* present subjunctive of *hablar*, triggered by the recommendation structure *me aconseja que…* ('she advises me to speak'). Indicative *hablo* or future *hablaré* is ungrammatical after *aconsejar que*.",
      },
      {
        id: "personal-life-relationships-m2-q06",
        kind: "mcq",
        question:
          "Read Diego's message: *«Cambié de colegio en septiembre y durante el primer mes **me sentía aislado** porque algunos compañeros **se burlaban de** mi acento.»* How did Diego feel during the first month?",
        options: [
          "Excited because his classmates admired his accent.",
          "Proud because he fitted in straight away.",
          "Relieved because nobody noticed his accent.",
          "Isolated because some classmates made fun of his accent.",
        ],
        answerIndex: 3,
        difficulty: "warmup",
        guideRef: "friends-and-peer-pressure",
        strategy: "Link sentirse aislado + burlarse de",
        hints: [
          "*Sentirse aislado* = to feel isolated/left out.",
          "*Burlarse de* = to mock / make fun of.",
        ],
        explanation:
          "**Isolated because some classmates made fun of his accent** translates *me sentía aislado* and *se burlaban de mi acento* accurately.",
      },
      {
        id: "personal-life-relationships-m2-q07",
        kind: "mcq",
        question:
          "Which three verbs are the **ONLY irregular verbs** in the entire Spanish Imperfect tense?",
        options: [
          "ser (era), ir (iba), ver (veía)",
          "ser (fue), ir (iba), tener (tenía)",
          "hacer (hacía), ver (veía), dar (daba)",
          "estar (estaba), ir (iba), saber (sabía)",
        ],
        answerIndex: 0,
        difficulty: "warmup",
        guideRef: "childhood-memories-imperfect",
        strategy: "Recall the S-I-V Imperfect trio",
        hints: [
          "Think of the mnemonic **S · I · V**.",
          "*Hacía*, *tenía*, *daba*, *estaba*, and *sabía* all follow standard *-aba* / *-ía* rules!",
        ],
        explanation:
          "**ser (era), ir (iba), ver (veía)** are the only three irregular verbs in the Spanish Imperfect. Notice *ver* keeps its stem *e* (*veía*), while *hacer → hacía* and *tener → tenía* are completely regular *-er* verbs!",
      },
      {
        id: "personal-life-relationships-m2-q08",
        kind: "mcq",
        question:
          "Select the exact **nosotros** Imperfect forms with correct accents: *Cuando _______ niños, _______ al parque cada tarde.*",
        options: [
          "eramos / ibamos",
          "éramos / íbamos",
          "fuimos / íbamos",
          "éramos / fuimos",
        ],
        answerIndex: 1,
        difficulty: "core",
        guideRef: "childhood-memories-imperfect",
        strategy: "Check esdrújula accents on nosotros imperfect forms",
        hints: [
          "*Cuando… niños* + *cada tarde* describes an ongoing childhood stage and repeated habit → Imperfect in both gaps!",
          "Both *nosotros* forms are stressed on the third-from-last syllable and require written accents.",
        ],
        explanation:
          "**éramos / íbamos** uses the Imperfect for both ongoing childhood age (*cuando éramos niños*) and habitual action (*cada tarde*), including the mandatory written accents on *é* and *í*.",
      },
      {
        id: "personal-life-relationships-m2-q09",
        kind: "mcq",
        question:
          "Which sentence uses **soler** accurately to describe a childhood habit?",
        options: [
          "De pequeña, solí jugar al escondite con mis vecinos.",
          "De pequeña, suelo jugar al escondite ayer por la tarde.",
          "De pequeña, solía jugar al escondite con mis vecinos.",
          "De pequeña, solía jugaba al escondite con mis vecinos.",
        ],
        answerIndex: 2,
        difficulty: "core",
        guideRef: "childhood-memories-imperfect",
        strategy: "Use imperfect solía + infinitive (never preterite or two conjugated verbs)",
        hints: [
          "'Used to do' in Spanish is the **imperfect** of *soler* (*solía*) followed directly by an **infinitive**.",
          "*Soler* is never used in the preterite (*solí*), and you cannot put two conjugated verbs (*solía jugaba*) side by side!",
        ],
        explanation:
          "**De pequeña, solía jugar al escondite con mis vecinos** pairs *solía* (imperfect of *soler*) with the infinitive *jugar*. *Solí* is invalid preterite, *suelo* is present tense, and *solía jugaba* wrongly conjugates both verbs.",
      },
      {
        id: "personal-life-relationships-m2-q10",
        kind: "mcq",
        question:
          "Choose the best Imperfect vs Preterite combination: *Cuando _______ ocho años, mi familia y yo _______ a vivir a Valencia.*",
        options: [
          "tuve / nos mudábamos",
          "tenía / nos mudábamos",
          "tuve / nos mudamos",
          "tenía / nos mudamos",
        ],
        answerIndex: 3,
        difficulty: "challenge",
        guideRef: "childhood-memories-imperfect",
        strategy: "Imperfect for background age + Preterite for single life move",
        hints: [
          "Background age in the past ('when I was eight') always takes the **Imperfect** of *tener*.",
          "Moving house to Valencia is a single completed change of residence → **Preterite**!",
        ],
        explanation:
          "**tenía / nos mudamos** sets the background age in the Imperfect (*cuando tenía ocho años*) and narrates the single completed move in the Preterite (*nos mudamos*).",
      },
      {
        id: "personal-life-relationships-m2-q11",
        kind: "mcq",
        question:
          "Complete the generation-gap contrast: *En aquella época mis abuelos escribían cartas a mano, _______ hoy en día enviamos mensajes instantáneos.*",
        options: [
          "mientras que",
          "por lo tanto",
          "ya que",
          "para que",
        ],
        answerIndex: 0,
        difficulty: "warmup",
        guideRef: "childhood-memories-imperfect",
        strategy: "Select contrast connectives over causal or purpose ones",
        hints: [
          "The sentence contrasts how grandparents communicated then vs how we communicate today.",
          "Which connector means 'whereas / while'?",
        ],
        explanation:
          "**mientras que** ('whereas') cleanly contrasts past habits (*escribían cartas*) with present habits (*enviamos mensajes*). *Por lo tanto* = therefore, *ya que* = since/because, and *para que* = so that (+ subjunctive).",
      },
      {
        id: "personal-life-relationships-m2-q12",
        kind: "mcq",
        question:
          "Check the spelling of **ver** in the Imperfect: *De niños, mis primos y yo siempre _______ dibujos animados los sábados por la mañana.*",
        options: [
          "víamos",
          "veíamos",
          "vimos",
          "veamos",
        ],
        answerIndex: 1,
        difficulty: "core",
        guideRef: "childhood-memories-imperfect",
        strategy: "Keep the stem 'e' in ver imperfect (veía, veíamos)",
        hints: [
          "*Siempre… los sábados por la mañana* signals a repeated childhood habit (Imperfect).",
          "*Ver* is irregular in the Imperfect precisely because it retains the **e** before *-íamos*!",
        ],
        explanation:
          "**veíamos** is the *nosotros* imperfect of *ver*. Dropping the *e* (*víamos*) is a classic spelling trap, *vimos* is preterite, and *veamos* is present subjunctive.",
      },
      {
        id: "personal-life-relationships-m2-q13",
        kind: "mcq",
        question:
          "Which verb form completes this negative relative clause? *En mi clase no hay nadie que _______ de los alumnos nuevos.*",
        options: [
          "se burla",
          "burlarse",
          "se burle",
          "se burló",
        ],
        answerIndex: 2,
        difficulty: "challenge",
        guideRef: "friends-and-peer-pressure",
        strategy: "Use present subjunctive after non-existent nadie que",
        hints: [
          "Look at the antecedent: *no hay nadie que…* ('there is nobody who…').",
          "Denying the existence of such a person ALWAYS triggers the **present subjunctive**!",
          "Flip regular *-ar* reflexive *burlarse* from indicative *se burla* to subjunctive.",
        ],
        explanation:
          "**se burle** is the 3rd-person singular present subjunctive of *burlarse*, mandatory after negative existential clauses like *no hay nadie que…* or *no conozco a nadie que…*.",
      },
      {
        id: "personal-life-relationships-m2-q14",
        kind: "mcq",
        question:
          "What does **la brecha generacional** refer to in Area C?",
        options: [
          "A traditional golden wedding anniversary celebration shared by extended families.",
          "A secondary-school language exchange programme organised with a partner town abroad.",
          "A traditional outdoor childhood game played by families in Spanish town squares.",
          "The generation gap in values and habits between young and older people.",
        ],
        answerIndex: 3,
        difficulty: "warmup",
        guideRef: "childhood-memories-imperfect",
        strategy: "Connect brecha (gap/divide) + generacional",
        hints: [
          "*Una brecha* means a gap or divide (just like *la brecha digital* in Area D).",
          "*Generacional* relates to different generations (*jóvenes* vs *abuelos/padres*).",
        ],
        explanation:
          "**The generation gap in values and habits between young and older people** is the exact meaning of *la brecha generacional*.",
      },
      {
        id: "personal-life-relationships-m2-q15",
        kind: "mcq",
        question:
          "Complete the sentence accurately: *Un verdadero amigo nunca te critica a tus espaldas; al contrario, te ayuda _______ tus problemas.*",
        options: [
          "a superar",
          "superando",
          "de superar",
          "en superas",
        ],
        answerIndex: 0,
        difficulty: "core",
        guideRef: "friends-and-peer-pressure",
        strategy: "Remember ayudar + a + infinitive",
        hints: [
          "Which preposition connects the verb *ayudar* (like *empezar* and *aprender*) to a following infinitive?",
          "'Helps you to overcome' = *te ayuda ___ superar*.",
        ],
        explanation:
          "**a superar** is correct because **ayudar** always requires the preposition **a** before an infinitive (*ayudar a hacer algo*).",
      },
      {
        id: "personal-life-relationships-m2-q16",
        kind: "mcq",
        question:
          "Complete the sentence with the **preterite** of **sentirse** (*ella*) and accurate adjective agreement: *Al cambiar de instituto en septiembre, Lucía _______ muy _______ durante la primera semana.*",
        options: [
          "sintió / aislado",
          "se sintió / aislada",
          "se sentió / aislada",
          "se sintió / aislados",
        ],
        answerIndex: 1,
        difficulty: "core",
        guideRef: "friends-and-peer-pressure",
        strategy: "Apply reflexive se + e → i preterite sandal shift + feminine agreement",
        hints: [
          "*Sentirse* is a reflexive *-ir* stem-changing verb: in 3rd-person preterite, stem **e** shifts to **i**!",
          "Make sure the adjective *aislado/a* agrees with feminine singular *Lucía*.",
        ],
        explanation:
          "**se sintió / aislada** combines reflexive pronoun *se*, the *-ir* sandal vowel shift (*e → i* in 3rd-person preterite *sintió*), and feminine singular *aislada* for Lucía. Common student traps are forgetting the *e → i* shift (*se sentió*) or omitting reflexive *se* (*sintió*).",
      },
      {
        id: "personal-life-relationships-m2-q17",
        kind: "mcq",
        question:
          "Read Mateo's forum reply: *«Muchos adolescentes cambian su forma de vestir solo para **encajar** en la **pandilla**, pero a largo plazo eso daña su **autoestima**.»* According to Mateo, what harms teenagers' self-esteem in the long run?",
        options: [
          "Wearing a school uniform instead of casual weekend clothes.",
          "Refusing to join any after-school sports or drama club.",
          "Spending too much pocket money on gifts for their cousins.",
          "Changing how they dress purely to fit in with a friendship group.",
        ],
        answerIndex: 3,
        difficulty: "core",
        guideRef: "friends-and-peer-pressure",
        strategy: "Link encajar (fit in) + la pandilla (friendship group) + autoestima",
        hints: [
          "*Su forma de vestir* = the way they dress; *para encajar* = in order to fit in.",
          "*La pandilla* refers to a group/gang of friends, and *a largo plazo* means 'in the long run'.",
        ],
        explanation:
          "**Changing how they dress purely to fit in with a friendship group** accurately matches *cambian su forma de vestir solo para encajar en la pandilla*. A common trap is misreading *la pandilla* or missing *encajar* ('to fit in').",
      },
      {
        id: "personal-life-relationships-m2-q18",
        kind: "mcq",
        question:
          "Choose the sentence that accurately contrasts a **childhood habit** with a **current routine** using **soler**:",
        options: [
          "De niño solía leer cómics, mientras que ahora suelo leer novelas históricas.",
          "De niño suelo leer cómics, mientras que ahora solía leer novelas históricas.",
          "De niño solí leer cómics, mientras que ahora suelo leyendo novelas históricas.",
          "De niño solía leyendo cómics, mientras que ahora solía leer novelas históricas.",
        ],
        answerIndex: 0,
        difficulty: "core",
        guideRef: "childhood-memories-imperfect",
        strategy: "Pair imperfect solía + inf (past) with present suelo + inf (now)",
        hints: [
          "For 'used to' in childhood, use the **Imperfect** of *soler* (*solía*) + **infinitive**.",
          "For a current habit ('usually'), use the **Present** boot-changed form (*suelo*) + **infinitive**.",
        ],
        explanation:
          "**De niño solía leer cómics, mientras que ahora suelo leer novelas históricas** pairs Imperfect *solía + infinitive* with Present *suelo + infinitive*. Students often swap the two tenses, invent an invalid preterite *solí*, or wrongly attach a gerund (*leyendo*) after *soler*.",
      },
      {
        id: "personal-life-relationships-m2-q19",
        kind: "mcq",
        question:
          "Select the accurately conjugated **nosotros** Imperfect forms: *Todos los veranos en el pueblo, mis primos y yo _______ horas en la plaza y _______ al escondite hasta el anochecer.*",
        options: [
          "pasabamos / juegábamos",
          "pasábamos / jugábamos",
          "pasábamos / jugamos",
          "pasamos / juegabamos",
        ],
        answerIndex: 1,
        difficulty: "core",
        guideRef: "childhood-memories-imperfect",
        strategy: "Add esdrújula accent on -ábamos and keep stem unchanged in Imperfect",
        hints: [
          "Every *-ar* verb in the *nosotros* Imperfect takes a written accent on **-ábamos**.",
          "Remember: present boot stem-changes like *jugar (u → ue)* NEVER happen in the Imperfect!",
        ],
        explanation:
          "**pasábamos / jugábamos** includes the mandatory esdrújula accent on both *-ábamos* endings and keeps *jug-* unchanged. Classic traps include dropping the tilde (*pasabamos*), applying a false stem change (*juegábamos*), or switching into *jugamos*.",
      },
      {
        id: "personal-life-relationships-m2-q20",
        kind: "mcq",
        question:
          "Complete this Grade-9 advice clause with the **present subjunctive** of **elegir** (*yo*): *Mis padres siempre me aconsejan que _______ bien a mis amistades y no me deje influir.*",
        options: [
          "eligo",
          "eliga",
          "elija",
          "elegí",
        ],
        answerIndex: 2,
        difficulty: "challenge",
        guideRef: "friends-and-peer-pressure",
        strategy: "Build present subjunctive from yo elijo (e → i + g → j)",
        hints: [
          "*Me aconsejan que…* is a WEIRDO advice trigger requiring the **present subjunctive**.",
          "Start from the *yo* present indicative of *elegir* (**elijo** — notice both *e → i* and *g → j* before *-o*!), drop *-o*, and add *-a*.",
        ],
        explanation:
          "**elija** preserves both the *e → i* stem change and the *g → j* spelling shift from *yo elijo* to keep the soft Spanish /x/ sound before *-a*. Writing *eliga* (hard /g/) or non-existent *eligo* is a very frequent exam mistake on *-gir* verbs.",
      },
    ],
  },
  {
    id: "personal-life-relationships-m3",
    title: "MCQ Paper 3 — Role Models, Reading Inference & Grade-9 Structures",
    questions: [
      {
        id: "personal-life-relationships-m3-q01",
        kind: "mcq",
        question:
          "Choose the sentence that applies the Spanish **personal *a*** with 100% accuracy:",
        options: [
          "Admiro mucho mi tía porque superó a muchos obstáculos.",
          "Admiro mucho a mi tía porque superó muchos obstáculos.",
          "Admiro mucho a su valentía porque ayudó los enfermos.",
          "Tengo a dos hermanos mayores y respeto sus opiniones.",
        ],
        answerIndex: 1,
        difficulty: "core",
        guideRef: "role-models",
        strategy: "Insert personal 'a' before specific people, never before inanimate nouns",
        hints: [
          "*Mi tía* is a specific person (direct object of *admiro*), whereas *muchos obstáculos* are inanimate things!",
          "Standard possession with *tener* (*tengo dos hermanos*) omits personal *a*.",
        ],
        explanation:
          "**Admiro mucho a mi tía porque superó muchos obstáculos** puts the personal *a* before the person (*a mi tía*) and omits it before things (*muchos obstáculos*). The other options omit *a* before people (*mi tía*, *los enfermos*) or wrongly add it before things/numbers (*a muchos obstáculos*, *a su valentía*, *tengo a dos hermanos*).",
      },
      {
        id: "personal-life-relationships-m3-q02",
        kind: "mcq",
        question:
          "Fill in the gap accurately: *Desde joven, mi prima sueña _______ trabajar como cirujana sin fronteras.*",
        options: [
          "de",
          "en",
          "con",
          "sobre",
        ],
        answerIndex: 2,
        difficulty: "warmup",
        guideRef: "role-models",
        strategy: "Lock in soñar con (never de)",
        hints: [
          "English says 'dream of / about', which tempts students to write *de* — resist it!",
          "Spanish pairs *soñar* with the same preposition used in *casarse ___*.",
        ],
        explanation:
          "**con** is right: 'to dream of / about' in Spanish is always **soñar con** (+ noun or infinitive), never *soñar de*.",
      },
      {
        id: "personal-life-relationships-m3-q03",
        kind: "mcq",
        question:
          "Select the accurate noun phrase for **'she is a very good role model / good example'**:",
        options: [
          "es una modelo seguir muy bueno",
          "es un bueno ejemplo para mí",
          "es un ejemplo buen para todos",
          "es un buen ejemplo y un gran modelo a seguir",
        ],
        answerIndex: 3,
        difficulty: "core",
        guideRef: "role-models",
        strategy: "Apocopate bueno → buen and grande → gran before singular nouns",
        hints: [
          "Before a masculine singular noun (*ejemplo*), *bueno* drops its final *-o*!",
          "Similarly, *grande* shortens to *gran* ('great') before any singular noun (*un gran modelo a seguir*).",
        ],
        explanation:
          "**es un buen ejemplo y un gran modelo a seguir** applies Spanish apocopation (*bueno → buen* before masculine singular *ejemplo*; *grande → gran* before singular *modelo*) and includes the preposition *a* in *un modelo a seguir*.",
      },
      {
        id: "personal-life-relationships-m3-q04",
        kind: "mcq",
        question:
          "Complete the role-model sentence with the **preterite** of **conseguir** (*ella*): *A pesar de su origen humilde, _______ una beca universitaria y cambió su comunidad.*",
        options: [
          "consiguió",
          "conseguió",
          "consigo",
          "conseguía",
        ],
        answerIndex: 0,
        difficulty: "challenge",
        guideRef: "role-models",
        strategy: "Apply -ir sandal shift e → i + preterite accent -ió",
        hints: [
          "*Conseguir* is a stem-changing *-ir* verb (*e → i*), just like *pedir* and *seguir*.",
          "In the preterite, *-ir* stem-changers shift **e → i** in 3rd-person singular and plural (*él/ella*, *ellos/ellas*) and keep *gu* before *i*!",
        ],
        explanation:
          "**consiguió** shifts stem vowel *e → i* in the 3rd-person singular preterite of *-ir* verb *conseguir* and carries the final accent *-ió*. *Conseguió* forgets the sandal vowel change, *consigo* is *yo* present, and *conseguía* is imperfect.",
      },
      {
        id: "personal-life-relationships-m3-q05",
        kind: "mcq",
        question:
          "Choose the correct contraction and preposition: *Los voluntarios apoyan _______ director de la fundación porque lucha _______ los derechos humanos.*",
        options: [
          "a el / para",
          "al / por",
          "el / por",
          "al / con",
        ],
        answerIndex: 1,
        difficulty: "core",
        guideRef: "role-models",
        strategy: "Contract personal a + el → al and pair luchar por + cause",
        hints: [
          "*El director* is a specific person receiving the action of *apoyan* → personal *a* + *el* contracts!",
          "'To fight / campaign for a cause' uses *luchar ___*.",
        ],
        explanation:
          "**al / por** contracts mandatory personal *a + el* into **al** (*apoyan al director*) and uses **luchar por** for campaigning/fighting on behalf of a cause (*por los derechos humanos*).",
      },
      {
        id: "personal-life-relationships-m3-q06",
        kind: "mcq",
        question:
          "Read this Paper 2 passage about Lucía's grandmother:\n*«La persona a quien más admiro es mi abuela materna. Cuando era joven, tuvo que dejar los estudios para cuidar a sus cinco hermanos menores. Sin embargo, a los cuarenta años volvió a estudiar por las noches y se licenció en enfermería.»*\nWhich statement is **TRUE** according to the text?",
        options: [
          "She qualified as a nurse when she was a teenager.",
          "She was an only child with plenty of free time to study.",
          "She left school young to care for her siblings, then earned a nursing degree at forty.",
          "She worked as a night-shift doctor until she retired at forty.",
        ],
        answerIndex: 2,
        difficulty: "core",
        guideRef: "role-models",
        strategy: "Track time markers: cuando era joven vs a los cuarenta años",
        hints: [
          "Check why she had to leave school (*tuvo que dejar los estudios*) when young.",
          "Then check what *a los cuarenta años volvió a estudiar… y se licenció en enfermería* means.",
        ],
        explanation:
          "**She left school young to care for her siblings, then earned a nursing degree at forty** matches *tuvo que dejar los estudios para cuidar a sus cinco hermanos menores* followed by *a los cuarenta años… se licenció en enfermería*.",
      },
      {
        id: "personal-life-relationships-m3-q07",
        kind: "mcq",
        question:
          "Look carefully at the accent in: *«Mi deportista favorito **superó** una enfermedad grave en 2023.»* What would happen to the meaning if you forgot the accent and wrote **supero**?",
        options: [
          "It would become the future tense ('he will overcome').",
          "It would become the present subjunctive ('that he overcome').",
          "It would become the plural preterite ('they overcame').",
          "It would become the yo present tense ('I overcome').",
        ],
        answerIndex: 3,
        difficulty: "core",
        guideRef: "role-models",
        strategy: "Distinguish él preterite -ó from yo present -o",
        hints: [
          "Compare *hablo* vs *habló* or *trabajo* vs *trabajó*.",
          "Without the acute accent, *-o* is the standard 1st-person singular ending in the present indicative!",
        ],
        explanation:
          "**It would become the yo present tense ('I overcome')** — in regular *-ar* verbs, only the written accent distinguishes *yo supero* (present) from *él/ella superó* (preterite), which is why Edexcel penalises missing preterite accents heavily.",
      },
      {
        id: "personal-life-relationships-m3-q08",
        kind: "mcq",
        question:
          "Complete the relative pronoun after a preposition for a person: *La científica _______ más admiro ganó el Premio Nobel por sus investigaciones.*",
        options: [
          "a quien",
          "que la",
          "cuyo",
          "donde",
        ],
        answerIndex: 0,
        difficulty: "challenge",
        guideRef: "role-models",
        strategy: "Use personal a + quien for 'whom' in relative clauses",
        hints: [
          "*Admirar* requires the personal *a* before a person (*admiro a la científica*).",
          "When turning that person into a relative clause ('the scientist **whom** I admire most'), keep **a** + the person-relative pronoun!",
        ],
        explanation:
          "**a quien** ('whom', also *a la que*) preserves the personal *a* required by *admirar* before the human relative pronoun *quien*. *Cuyo* means 'whose' and *donde* means 'where'.",
      },
      {
        id: "personal-life-relationships-m3-q09",
        kind: "mcq",
        question:
          "Read Marcos's opinion:\n*«Aunque mis padres llevan veinticinco años felizmente casados, yo no tengo prisa por pasar por el altar. Primero quiero viajar por Sudamérica y ahorrar para mi propio piso.»*\nWhat is Marcos's attitude towards marriage?",
        options: [
          "He refuses ever to get married because his parents are divorced.",
          "He respects his parents' happy marriage, but wants to travel and save for a flat before marrying.",
          "He plans to get married immediately so he can travel with his wife.",
          "He wants his parents to pay for his wedding in South America.",
        ],
        answerIndex: 1,
        difficulty: "core",
        guideRef: "marriage-and-partnerships",
        strategy: "Unpack idiom no tener prisa por pasar por el altar",
        hints: [
          "*Llevan veinticinco años felizmente casados* = his parents have been happily married for 25 years.",
          "*No tengo prisa por pasar por el altar* = I'm in no rush to walk down the aisle; *primero quiero viajar… y ahorrar* gives his priority.",
        ],
        explanation:
          "**He respects his parents' happy marriage, but wants to travel and save for a flat before marrying** captures both the *aunque* concession about his parents and *no tengo prisa por pasar por el altar; primero quiero viajar… y ahorrar*.",
      },
      {
        id: "personal-life-relationships-m3-q10",
        kind: "mcq",
        question:
          "Which verb form completes this Grade-9 *si*-clause on family harmony? *Si las familias _______ más durante la cena sin mirar el móvil, habría menos malentendidos.*",
        options: [
          "hablarán",
          "hablan",
          "hablaran",
          "hablarían",
        ],
        answerIndex: 2,
        difficulty: "challenge",
        guideRef: "family-and-descriptions",
        strategy: "Pair conditional habría with si + imperfect subjunctive (-ran)",
        hints: [
          "Look at the main clause: *habría menos malentendidos* uses the **conditional** ('there would be').",
          "A hypothetical conditional main clause requires **si + imperfect subjunctive** (never future *hablarán* with an accent or conditional *hablarían* after *si*!).",
        ],
        explanation:
          "**hablaran** (imperfect subjunctive, no accent — distinct from future *hablarán*!) pairs with conditional *habría* in a Type-2 hypothetical *si* clause ('If families talked more…, there would be fewer misunderstandings').",
      },
      {
        id: "personal-life-relationships-m3-q11",
        kind: "mcq",
        question:
          "Choose the correct form of **caer bien** in: *Los nuevos amigos de mi hermana me _______ muy bien porque tienen mucho sentido del humor.*",
        options: [
          "cae",
          "caigo",
          "caemos",
          "caen",
        ],
        answerIndex: 3,
        difficulty: "core",
        guideRef: "friends-and-peer-pressure",
        strategy: "Conjugate caer bien like gustar — agree with the people making the impression",
        hints: [
          "*Caer bien* works grammatically just like *gustar*: the indirect object *me* shows who likes them, while the verb agrees with the subject!",
          "Who makes a good impression on me? *Los nuevos amigos* (3rd-person plural *ellos*).",
        ],
        explanation:
          "**caen** agrees with the plural grammatical subject *los nuevos amigos* ('My sister's new friends make a great impression on me / I really like them'), just like *me gustan*.",
      },
      {
        id: "personal-life-relationships-m3-q12",
        kind: "mcq",
        question:
          "Which time phrase signals a **single completed Preterite** action rather than an Imperfect childhood habit?",
        options: [
          "el verano en que cumplí doce años",
          "todos los domingos de mi infancia",
          "cuando era pequeño",
          "siempre que íbamos al pueblo",
        ],
        answerIndex: 0,
        difficulty: "core",
        guideRef: "childhood-memories-imperfect",
        strategy: "Spot bounded one-off past milestones vs habitual markers",
        hints: [
          "Three options describe repeated routines or ongoing childhood background.",
          "Turning twelve (*cumplí doce años*) happened once in one specific summer!",
        ],
        explanation:
          "**el verano en que cumplí doce años** ('the summer I turned twelve') pins down one specific, completed milestone (*cumplí*), whereas *todos los domingos*, *cuando era pequeño*, and *siempre que íbamos* trigger the Imperfect.",
      },
      {
        id: "personal-life-relationships-m3-q13",
        kind: "mcq",
        question:
          "Complete the sentence with the correct **preterite** form of **independizarse** (*yo*): *Después de encontrar mi primer empleo fijo, _______ a los veintitrés años.*",
        options: [
          "me independizé",
          "me independicé",
          "independicé",
          "me independizaba",
        ],
        answerIndex: 1,
        difficulty: "challenge",
        guideRef: "marriage-and-partnerships",
        strategy: "Apply -zar → -cé spelling shift in yo preterite + reflexive me",
        hints: [
          "Moving out at age twenty-three is a single completed milestone → *yo* preterite of reflexive *independizarse*.",
          "Verbs ending in **-zar** (*empezar, organizar, independizarse*) change **z → c** before *-é* in the *yo* preterite!",
        ],
        explanation:
          "**me independicé** combines reflexive pronoun *me* with the mandatory *-zar → -cé* spelling shift before *é* (Spanish avoids writing *ze*). *Me independizé* has a spelling error and *independicé* drops the reflexive pronoun.",
      },
      {
        id: "personal-life-relationships-m3-q14",
        kind: "mcq",
        question:
          "Read Elena's reflection:\n*«Antes me importaba demasiado caerles bien a todos en las redes sociales; sin embargo, aprendí que más vale tener tres amigos leales en la vida real que mil seguidores desconocidos.»*\nWhat lesson did Elena learn?",
        options: [
          "Having a thousand followers online guarantees career success.",
          "Real-life friends are less trustworthy than online followers.",
          "Having three loyal friends in real life is worth far more than a thousand unknown followers.",
          "She needs to delete her three friends on social media.",
        ],
        answerIndex: 2,
        difficulty: "warmup",
        guideRef: "friends-and-peer-pressure",
        strategy: "Decode idiom más vale X que Y ('better X than Y')",
        hints: [
          "*Más vale… que…* means 'it is worth more / it is better to… than…'.",
          "Compare *tres amigos leales en la vida real* with *mil seguidores desconocidos*.",
        ],
        explanation:
          "**Having three loyal friends in real life is worth far more than a thousand unknown followers** translates *más vale tener tres amigos leales en la vida real que mil seguidores desconocidos*.",
      },
      {
        id: "personal-life-relationships-m3-q15",
        kind: "mcq",
        question:
          "Which sentence seamlessly combines **three distinct time frames** (Past + Present + Future/Conditional) to hit Band 5 in Edexcel Paper 2 Q7?",
        options: [
          "Admiro a mi madre porque es médica, trabaja mucho y ayuda a los pacientes cada día.",
          "Cuando era niña jugaba con mi abuelo, íbamos al parque y veíamos películas antiguas.",
          "En el futuro me casaré, tendré dos hijos y viviré cerca de mis padres.",
          "Admiro a mi abuelo porque fundó un comedor social hace diez años y en el futuro me gustaría seguir su ejemplo.",
        ],
        answerIndex: 3,
        difficulty: "core",
        guideRef: "role-models",
        strategy: "Audit finite verbs for Present + Past + Conditional/Future",
        hints: [
          "Check the tense of every verb in each option — three options stay locked inside a single time frame!",
          "Look for Present (*admiro*) + Preterite (*fundó*) + Conditional future wish (*en el futuro me gustaría seguir*).",
        ],
        explanation:
          "**Admiro a mi abuelo porque fundó un comedor social hace diez años y en el futuro me gustaría seguir su ejemplo** spans Present (*admiro*), Preterite (*fundó*), and Conditional future intent (*me gustaría seguir*), whereas the other three options each remain in only one time frame.",
      },
      {
        id: "personal-life-relationships-m3-q16",
        kind: "mcq",
        question:
          "Complete the biography of a Paralympic swimmer with the **preterite** of **rendirse** (*ella*): *Aunque perdió la movilidad de las piernas a los diecinueve años, Teresa nunca _______ y ganó veintiocho medallas.*",
        options: [
          "se rindió",
          "se rendió",
          "rindió",
          "se rendía",
        ],
        answerIndex: 0,
        difficulty: "core",
        guideRef: "role-models",
        strategy: "Apply reflexive se + e → i sandal shift in 3rd-person preterite",
        hints: [
          "'To give up' is reflexive **rendirse**, a stem-changing *-ir* verb (*e → i*).",
          "In 3rd-person singular preterite, *-ir* stem-changers shift **e → i** and keep the reflexive pronoun *se*!",
        ],
        explanation:
          "**se rindió** includes both reflexive *se* and the *-ir* sandal vowel change *e → i* (*rendir → rindió*) for a decisive completed refusal. Common traps are forgetting the vowel shift (*se rendió*) or dropping the reflexive pronoun (*rindió*).",
      },
      {
        id: "personal-life-relationships-m3-q17",
        kind: "mcq",
        question:
          "Read this Spanish magazine note: *«La cantante colombiana Shakira creó la **Fundación Pies Descalzos** para construir colegios y mejorar la educación de miles de niños con pocos recursos.»* Why does the article praise Shakira as a role model?",
        options: [
          "Because she won a Nobel Peace Prize for indigenous rights in Guatemala.",
          "Because she trained Paralympic swimmers in her hometown sports centre.",
          "Because she set up a foundation to build schools for disadvantaged children.",
          "Because she retired from music to teach Spanish in secondary schools.",
        ],
        answerIndex: 2,
        difficulty: "warmup",
        guideRef: "role-models",
        strategy: "Match creó la fundación + construir colegios + niños con pocos recursos",
        hints: [
          "*Construir colegios* = to build schools.",
          "*Niños con pocos recursos* = children with few resources / disadvantaged children.",
        ],
        explanation:
          "**Because she set up a foundation to build schools for disadvantaged children** accurately summarises *creó la Fundación Pies Descalzos para construir colegios y mejorar la educación de miles de niños con pocos recursos*. A common trap is confusing Shakira's education foundation with Rigoberta Menchú's Nobel Peace Prize or Teresa Perales's Paralympic swimming career.",
      },
      {
        id: "personal-life-relationships-m3-q18",
        kind: "mcq",
        question:
          "Compare these sentences about family and choose the **ONLY** one that uses or omits the **personal *a*** accurately in BOTH clauses:",
        options: [
          "Tengo a dos sobrinos pequeños y quiero mucho mis sobrinos.",
          "Tengo dos sobrinos pequeños y quiero mucho a mis sobrinos.",
          "Tengo a dos sobrinos pequeños y quiero mucho a mis sobrinos.",
          "Tengo dos sobrinos pequeños y quiero mucho mis sobrinos.",
        ],
        answerIndex: 1,
        difficulty: "core",
        guideRef: "role-models",
        strategy: "Omit personal a with basic tener possession; insert it with querer a",
        hints: [
          "Basic possession with **tener** ('I have two nephews') does NOT take the personal *a*.",
          "Emotional verbs directed at people (**querer a**, **admirar a**, **cuidar a**) DO require the personal *a*!",
        ],
        explanation:
          "**Tengo dos sobrinos pequeños y quiero mucho a mis sobrinos** omits the personal *a* after basic possession *tener* while keeping it before people after *querer*. Students frequently make the trap of either inserting *a* after *tener* (*tengo a dos sobrinos*) or omitting it before *mis sobrinos* after *querer*.",
      },
      {
        id: "personal-life-relationships-m3-q19",
        kind: "mcq",
        question:
          "An examiner underlined **«Ayer solía charlar con mi abuela durante una hora»** as inaccurate. Why is **solía** wrong in this sentence?",
        options: [
          "Soler only expresses repeated habits, so a single dated event (ayer) requires the preterite charlé.",
          "Soler must always be conjugated in the preterite (solí) whenever a past time phrase appears.",
          "Soler cannot take an infinitive and must always be followed by a gerund like charlando.",
          "Soler is restricted to negative memories and cannot be used for positive family habits.",
        ],
        answerIndex: 0,
        difficulty: "challenge",
        guideRef: "childhood-memories-imperfect",
        strategy: "Reserve solía + infinitive strictly for repeated past habits",
        hints: [
          "Check the time marker *ayer* ('yesterday') and bounded length *durante una hora*.",
          "**Soler** inherently means 'to be in the habit of doing something regularly' — can it describe one single occasion yesterday?",
        ],
        explanation:
          "**Soler only expresses repeated habits, so a single dated event (ayer) requires the preterite charlé** pinpoints the aspect clash. Many candidates overuse *solía* as a universal past marker once they learn it, forgetting that bounded one-off events (*ayer*) must use the Preterite.",
      },
      {
        id: "personal-life-relationships-m3-q20",
        kind: "mcq",
        question:
          "Read this cultural extract: *«En España, cada persona lleva **dos apellidos**: tradicionalmente el primero del padre seguido del primero de la madre, aunque desde 1999 los padres pueden acordar el orden; además, al casarse nadie pierde sus apellidos.»* Which statement is **TRUE** according to the text?",
        options: [
          "In Spain, women are legally required to adopt their husband's surname after the wedding.",
          "Since 2017, Spanish children are only allowed to inherit one surname from their father.",
          "Spanish law forces parents to place the mother's surname first on every birth certificate.",
          "Parents can agree the order of their children's two surnames, and spouses keep their own surnames.",
        ],
        answerIndex: 3,
        difficulty: "challenge",
        guideRef: "marriage-and-partnerships",
        strategy: "Track acordar el orden + al casarse nadie pierde sus apellidos",
        hints: [
          "*Pueden acordar el orden* = they can agree on the order.",
          "*Al casarse nadie pierde sus apellidos* = upon marrying, nobody loses their surnames.",
        ],
        explanation:
          "**Parents can agree the order of their children's two surnames, and spouses keep their own surnames** accurately reflects *los padres pueden acordar el orden* and *al casarse nadie pierde sus apellidos*. A common trap is assuming English naming customs (taking a husband's surname) apply in Spain.",
      },
    ],
  },
  {
    id: "personal-life-relationships-m4",
    title: "MCQ Paper 4 — Family Roles, Character Precision & Modern Partnerships",
    questions: [
      {
        id: "personal-life-relationships-m4-q01",
        kind: "mcq",
        question:
          "Which phrase is the natural Spanish translation for **'my older brother and my younger sister'**?",
        options: [
          "mi hermano más viejo y mi hermana más corta",
          "mi hermano mayor y mi hermana menor",
          "mi hermano mayora y mi hermana menora",
          "mi más mayor hermano y mi más menor hermana",
        ],
        answerIndex: 1,
        difficulty: "warmup",
        guideRef: "family-and-descriptions",
        strategy: "Use invariable mayor and menor after sibling nouns",
        hints: [
          "Spanish uses special irregular comparatives for sibling order rather than *más viejo*.",
          "Remember *mayor* and *menor* do NOT add *-a* for feminine singular!",
        ],
        explanation:
          "**mi hermano mayor y mi hermana menor** uses the standard invariable comparatives *mayor* ('older') and *menor* ('younger'). Common student traps are adding *más* in front (*más mayor*) or trying to make *mayor/menor* feminine (*mayora/menora*).",
      },
      {
        id: "personal-life-relationships-m4-q02",
        kind: "mcq",
        question:
          "Complete the family-tree clue: *El hijo de mi hermana mayor es mi _______, y para mis padres ese niño es su _______.*",
        options: [
          "primo / tío",
          "nieto / sobrino",
          "hermanastro / primo",
          "sobrino / nieto",
        ],
        answerIndex: 3,
        difficulty: "warmup",
        guideRef: "family-and-descriptions",
        strategy: "Trace extended-family relationships carefully",
        hints: [
          "Your sister's son is your nephew — which Spanish word means 'nephew'?",
          "To your parents, their daughter's son is their grandson (*el n_____*).",
        ],
        explanation:
          "**sobrino / nieto** accurately translates 'nephew' and 'grandson'. Students frequently mix up *sobrino* (nephew) with *primo* (cousin) or reverse *nieto* and *sobrino*.",
      },
      {
        id: "personal-life-relationships-m4-q03",
        kind: "mcq",
        question:
          "Choose the accurate Spanish completion: *Mis abuelas siempre dicen que están muy _______ sus nietos.*",
        options: [
          "orgullosas de",
          "orgullosos en",
          "orgullosa por",
          "orgullosas a",
        ],
        answerIndex: 0,
        difficulty: "core",
        guideRef: "family-and-descriptions",
        strategy: "Match feminine plural agreement with estar orgulloso/a de",
        hints: [
          "Check the subject: *mis abuelas* is feminine and plural!",
          "'To be proud of' pairs *estar orgulloso/a* with the fixed preposition **de**.",
        ],
        explanation:
          "**orgullosas de** agrees in gender and number with feminine plural *mis abuelas* and uses the fixed preposition **de** (*estar orgulloso de*). Traps include using masculine *orgullosos* or wrong prepositions like *en*, *por*, or *a*.",
      },
      {
        id: "personal-life-relationships-m4-q04",
        kind: "mcq",
        question:
          "Select the grammatically accurate plural description: *Tengo dos primas muy _______ que nunca me fallan.*",
        options: [
          "fielas y pacientes",
          "fiels y pacientos",
          "fieles y pacientes",
          "fielos y pacientas",
        ],
        answerIndex: 2,
        difficulty: "core",
        guideRef: "family-and-descriptions",
        strategy: "Pluralise consonant-ending adjectives with -es and -e adjectives with -s",
        hints: [
          "Adjectives ending in a consonant like *fiel* and *leal* are invariable for gender and add **-es** in the plural.",
          "Adjectives ending in *-e* like *paciente* also stay invariable for gender and simply add **-s**.",
        ],
        explanation:
          "**fieles y pacientes** correctly pluralises consonant-ending *fiel → fieles* and *-e* adjective *paciente → pacientes* without inventing feminine *-a* endings. A classic error is writing *fielas* or *pacientas* when describing female relatives (*dos primas*).",
      },
      {
        id: "personal-life-relationships-m4-q05",
        kind: "mcq",
        question:
          "Complete the family story with the **preterite** and right preposition: *Mis padres se conocieron en Granada y mi padre _______ mi madre casi al instante.*",
        options: [
          "se enamoró de",
          "enamoró a",
          "se enamoraba con",
          "se enamoró en",
        ],
        answerIndex: 0,
        difficulty: "core",
        guideRef: "family-and-descriptions",
        strategy: "Use reflexive enamorarse + de in the Preterite for falling in love",
        hints: [
          "'To fall in love with someone' is the reflexive idiom **enamorarse de** (NEVER *con*!).",
          "*Casi al instante* ('almost instantly') marks a sudden completed moment → Preterite!",
        ],
        explanation:
          "**se enamoró de** combines reflexive *se*, 3rd-person singular preterite *enamoró*, and the fixed preposition **de**. English 'fall in love with' often traps learners into writing *se enamoró con* or dropping the reflexive pronoun (*enamoró a*).",
      },
      {
        id: "personal-life-relationships-m4-q06",
        kind: "mcq",
        question:
          "Read Clara's description: *«A diferencia de mi hermana, que tiene el **pelo liso**, yo tengo el **pelo ondulado**, **pecas** en la nariz y **llevo gafas** desde los diez años.»* Which detail describes Clara?",
        options: [
          "She has straight hair and started wearing glasses at age ten.",
          "She has curly hair and never wears glasses at school.",
          "She has straight hair, dark eyes, and a scar on her nose.",
          "She has wavy hair, freckles on her nose, and wears glasses.",
        ],
        answerIndex: 3,
        difficulty: "core",
        guideRef: "family-and-descriptions",
        strategy: "Separate sister's traits (a diferencia de) from Clara's (yo tengo)",
        hints: [
          "Notice *a diferencia de mi hermana* ('unlike my sister') — *pelo liso* belongs to the sister, NOT Clara!",
          "Match *ondulado* (wavy), *pecas* (freckles), and *llevo gafas* (I wear glasses).",
        ],
        explanation:
          "**She has wavy hair, freckles on her nose, and wears glasses** matches *pelo ondulado*, *pecas en la nariz*, and *llevo gafas*. A classic Paper 1/2 trap is attributing the sister's *pelo liso* ('straight hair') to Clara by skipping *a diferencia de*.",
      },
      {
        id: "personal-life-relationships-m4-q07",
        kind: "mcq",
        question:
          "Choose the correct Spanish verb phrase to complete: *Aunque mis padres y yo discutimos a veces sobre la hora de volver a casa, al final siempre conseguimos _______.*",
        options: [
          "ponerse de acuerdo",
          "ponernos de acuerdo",
          "poniendo de acuerdo",
          "nos ponemos acuerdo",
        ],
        answerIndex: 1,
        difficulty: "core",
        guideRef: "family-and-descriptions",
        strategy: "Follow conseguir with an infinitive and match reflexive pronoun to nosotros",
        hints: [
          "*Conseguimos* ('we manage to') is followed directly by an **infinitive** (*poner-*).",
          "Who reaches an agreement? *Mis padres y yo* = **nosotros**, so adjust *-se* to **-nos**!",
        ],
        explanation:
          "**ponernos de acuerdo** follows *conseguimos* with the infinitive and matches the attached reciprocal pronoun to *nosotros* (**-nos**). Leaving the dictionary pronoun *-se* unchanged (*ponerse de acuerdo*) is a very common accuracy error.",
      },
      {
        id: "personal-life-relationships-m4-q08",
        kind: "mcq",
        question:
          "Check Spanish plural spelling rules: *Para mejorar _______ familiares, es vital evitar _______ inútiles por el móvil.*",
        options: [
          "las relaciónes / las discusiónes",
          "los relaciones / los discusiones",
          "las relaciones / las discusiones",
          "las relación / las discusión",
        ],
        answerIndex: 2,
        difficulty: "core",
        guideRef: "family-and-descriptions",
        strategy: "Keep -ción/-sión nouns feminine and drop their accent in the plural",
        hints: [
          "Nouns ending in *-ción* and *-sión* (*la relación*, *la discusión*) are always **feminine**.",
          "When you add *-es*, the natural stress falls on the second-to-last syllable (*re-la-CIO-nes*), so the written accent disappears!",
        ],
        explanation:
          "**las relaciones / las discusiones** keeps feminine *las* and drops the written accent in the plural because words ending in *-s* are naturally stressed on the penultimate syllable. Keeping the accent (*relaciónes*) or switching to masculine *los* loses accuracy marks in Paper 2.",
      },
      {
        id: "personal-life-relationships-m4-q09",
        kind: "mcq",
        question:
          "Read the invitation note: *«Después de anunciar su **compromiso** en mayo, celebrarán una ceremonia civil sencilla y viajarán a Costa Rica para su **luna de miel**.»* What are the couple doing in Costa Rica?",
        options: [
          "Hosting their engagement dinner with extended relatives.",
          "Renting their first apartment before signing a legal contract.",
          "Holding a huge traditional church wedding for two hundred guests.",
          "Going on their honeymoon after a simple civil wedding ceremony.",
        ],
        answerIndex: 3,
        difficulty: "warmup",
        guideRef: "marriage-and-partnerships",
        strategy: "Decode el compromiso (engagement) and la luna de miel (honeymoon)",
        hints: [
          "*Su compromiso* = their engagement (announced earlier in May).",
          "Literally 'moon of honey', *la luna de miel* is the trip taken right after a wedding!",
        ],
        explanation:
          "**Going on their honeymoon after a simple civil wedding ceremony** accurately translates *celebrarán una ceremonia civil sencilla y viajarán a Costa Rica para su luna de miel*. A frequent trap is confusing *compromiso* (engagement/commitment) with English 'compromise' or mixing up the engagement and honeymoon.",
      },
      {
        id: "personal-life-relationships-m4-q10",
        kind: "mcq",
        question:
          "Complete the sentence accurately: *Mi novia y yo queremos comprar un piso pequeño después de _______ el próximo año.*",
        options: [
          "casarnos",
          "casándonos",
          "nos casamos",
          "casarse",
        ],
        answerIndex: 0,
        difficulty: "core",
        guideRef: "marriage-and-partnerships",
        strategy: "Use infinitive + -nos after después de for compound subject nosotros",
        hints: [
          "After preposition *después de*, Spanish ALWAYS requires an **infinitive**, never a gerund (*-ando*).",
          "*Mi novia y yo* = **nosotros**, so attach **-nos** onto *casar*!",
        ],
        explanation:
          "**casarnos** places the infinitive after *después de* and adjusts the reflexive pronoun to match *mi novia y yo* (**-nos**). English 'after getting married' frequently misleads candidates into choosing the gerund *casándonos* or leaving *casarse* unchanged.",
      },
      {
        id: "personal-life-relationships-m4-q11",
        kind: "mcq",
        question:
          "Choose the accurate Spanish sentence for **'Nowadays, getting married young is no longer the only option for couples.'**",
        options: [
          "Hoy en día, casarse joven no más es la única opción para las parejas.",
          "Hoy en día, casarse joven ya no es la única opción para las parejas.",
          "Hoy en día, casando joven todavía no es la única opción para las parejas.",
          "Hoy en día, casar joven nunca más está la única opción para las parejas.",
        ],
        answerIndex: 1,
        difficulty: "core",
        guideRef: "marriage-and-partnerships",
        strategy: "Use ya no ('no longer') + infinitive subject casarse + ser",
        hints: [
          "Which concise two-word Spanish adverbial phrase means **'no longer'**?",
          "Remember Spanish uses the reflexive infinitive (*casarse*) as a verbal noun ('getting married') and **ser** before *la única opción*.",
        ],
        explanation:
          "**Hoy en día, casarse joven ya no es la única opción para las parejas** uses the analytical phrase **ya no** ('no longer') and infinitive *casarse*. Students often fall into the trap of writing *no más* (English calque of 'no more') or *todavía no* ('not yet').",
      },
      {
        id: "personal-life-relationships-m4-q12",
        kind: "mcq",
        question:
          "Why does Spanish use **ser** in *«Elena **es** una mujer casada»* yet **estar** in *«Elena **está** casada»*?",
        options: [
          "Because ser is only used for women while estar is only used for men.",
          "Because estar describes permanent identity while ser describes changeable location.",
          "Because adding the noun una mujer classifies her (ser), while bare casada states civil status (estar).",
          "Because casada changes meaning from 'married' to 'tired' when paired with estar.",
        ],
        answerIndex: 2,
        difficulty: "core",
        guideRef: "marriage-and-partnerships",
        strategy: "Distinguish ser + noun phrase from estar + bare marital-status adjective",
        hints: [
          "Notice the extra noun phrase *una mujer* right after *es* in the first sentence.",
          "Don't confuse *casada* (married) with *cansada* (tired)!",
        ],
        explanation:
          "**Because adding the noun una mujer classifies her (ser), while bare casada states civil status (estar)** explains the exact grammatical shift. A frequent misconception is confusing *casada* ('married') with *cansada* ('tired') or assuming *ser* can never appear anywhere near *casada*.",
      },
      {
        id: "personal-life-relationships-m4-q13",
        kind: "mcq",
        question:
          "Read this sociology report: *«Debido al precio elevado de la vivienda en ciudades como Madrid o Barcelona, muchos adultos jóvenes retrasan el momento de **independizarse** hasta casi los treinta años, y las **parejas de hecho** son cada vez más habituales.»* According to the report, what is a key factor behind delayed independence in Spain?",
        options: [
          "High housing costs in major cities lead many young adults to delay moving out.",
          "Young Spaniards refuse to work full-time until after they reach the age of thirty.",
          "Spanish law forbids unmarried couples from renting flats in Madrid or Barcelona.",
          "Parents require all adult children to hold a church wedding before leaving home.",
        ],
        answerIndex: 0,
        difficulty: "core",
        guideRef: "marriage-and-partnerships",
        strategy: "Connect debido al precio elevado de la vivienda + retrasan independizarse",
        hints: [
          "*Debido al precio elevado de la vivienda* = due to the high cost of housing.",
          "*Retrasan el momento de independizarse* = they delay the moment of becoming independent / moving out.",
        ],
        explanation:
          "**High housing costs in major cities lead many young adults to delay moving out** directly matches *debido al precio elevado de la vivienda… retrasan el momento de independizarse*. A trap is misreading *parejas de hecho* (civil partnerships) as meaning unmarried couples are banned from renting.",
      },
      {
        id: "personal-life-relationships-m4-q14",
        kind: "mcq",
        question:
          "Select the grammatically accurate translation of **'Instead of moving out straight after school, I prefer to study at university.'**",
        options: [
          "En vez de independizándome justo después del colegio, prefiero estudiar en la universidad.",
          "En vez de me independizo justo después del colegio, prefiero estudiar en la universidad.",
          "En vez de independizar justo después del colegio, prefiero estudiar en la universidad.",
          "En vez de independizarme justo después del colegio, prefiero estudiar en la universidad.",
        ],
        answerIndex: 3,
        difficulty: "core",
        guideRef: "marriage-and-partnerships",
        strategy: "Use en vez de + reflexive infinitive matched to yo (-me)",
        hints: [
          "*En vez de* ('instead of') ends in a preposition, so it MUST be followed by an **infinitive**.",
          "'To move out / become independent' is reflexive *independizarse*, matching *prefiero* (*yo* → **-me**)!",
        ],
        explanation:
          "**En vez de independizarme justo después del colegio, prefiero estudiar en la universidad** pairs preposition *en vez de* with the reflexive infinitive matched to *yo* (**-me**). Common student traps are writing a gerund (*independizándome*), a finite verb (*me independizo*), or dropping the reflexive pronoun (*independizar*).",
      },
      {
        id: "personal-life-relationships-m4-q15",
        kind: "mcq",
        question:
          "Complete the dialogue with the accurate pronoun form: *—Perdona por la discusión de ayer, Dani. —Tranquila, nunca puedo estar enfadado _______ mucho tiempo.*",
        options: [
          "con ti",
          "contigo",
          "con tú",
          "conmigo",
        ],
        answerIndex: 1,
        difficulty: "core",
        guideRef: "family-and-descriptions",
        strategy: "Contract con + ti obligatorily to contigo ('with you')",
        hints: [
          "Dani is reassuring the girl directly: 'I can never stay angry **with you** for long.'",
          "In Spanish, *con + ti* NEVER stays two separate words — it contracts just like *con + mí → conmigo*!",
        ],
        explanation:
          "**contigo** is the mandatory Spanish contraction of *con + ti* ('with you'). Learners frequently write invalid *con ti* or *con tú*, or accidentally pick *conmigo* ('with me'), which reverses who Dani is angry with.",
      },
      {
        id: "personal-life-relationships-m4-q16",
        kind: "mcq",
        question:
          "Read Álvaro's blog entry: *«Lo que más disfruto los domingos es **la sobremesa**: después del postre, mis abuelos, mis padres y mis primos nos quedamos dos horas alrededor de la mesa charlando y debatiendo sobre todo.»* What is **la sobremesa**?",
        options: [
          "The custom of helping grandparents set the table before Sunday lunch.",
          "A traditional Spanish dessert served exclusively at family weddings.",
          "Lingering at the dining table after a meal to talk and spend time together.",
          "Taking a short afternoon nap before eating dinner with extended relatives.",
        ],
        answerIndex: 2,
        difficulty: "challenge",
        guideRef: "family-and-descriptions",
        strategy: "Use context clues después del postre + nos quedamos dos horas charlando",
        hints: [
          "Look at the timing: *después del postre* ('after dessert').",
          "*Nos quedamos dos horas alrededor de la mesa charlando* defines the cultural custom directly!",
        ],
        explanation:
          "**Lingering at the dining table after a meal to talk and spend time together** captures the exact Hispanic tradition of *la sobremesa* described in the passage. A common trap is breaking *sobre + mesa* literally into 'setting the table' or confusing it with *la siesta* (afternoon nap).",
      },
      {
        id: "personal-life-relationships-m4-q17",
        kind: "mcq",
        question:
          "Read Sara's interview: *«De pequeños, mi hermano y yo **nos llevábamos fatal** y peleábamos por cualquier juguete; sin embargo, **hoy en día** es mi mejor confidente.»* How does Sara get along with her brother **now**?",
        options: [
          "They still quarrel constantly over small things every day.",
          "They get along badly because they no longer share a bedroom.",
          "They rarely speak to each other except at family birthdays.",
          "They get along closely and he is now her closest confidant.",
        ],
        answerIndex: 3,
        difficulty: "core",
        guideRef: "family-and-descriptions",
        strategy: "Spot the time-frame pivot: de pequeños (Imperfect) vs hoy en día (Present)",
        hints: [
          "Check which time frame the question asks about: **now** (*hoy en día*)!",
          "*Nos llevábamos fatal* was in the Imperfect (*de pequeños*); look right after *sin embargo*.",
        ],
        explanation:
          "**They get along closely and he is now her closest confidant** tracks the shift after *sin embargo, hoy en día es mi mejor confidente*. In Edexcel Paper 1 Listening and Paper 2 Reading, candidates often fall for the early past distractor (*nos llevábamos fatal*) and miss the present-tense pivot.",
      },
      {
        id: "personal-life-relationships-m4-q18",
        kind: "mcq",
        question:
          "Complete this future-plan sentence accurately: *Cuando _______ veinticinco años, espero tener un empleo estable y alquilar mi propio apartamento.*",
        options: [
          "tendré",
          "tenga",
          "tenía",
          "tengo",
        ],
        answerIndex: 1,
        difficulty: "challenge",
        guideRef: "marriage-and-partnerships",
        strategy: "Use cuando + present subjunctive for an unrealized future age",
        hints: [
          "Turning twenty-five has NOT happened yet — it is a future milestone.",
          "In Spanish, future-referring *cuando* NEVER takes the future tense (*tendré*) or indicative (*tengo*) — flip *yo tengo* into the present subjunctive!",
        ],
        explanation:
          "**tenga** (present subjunctive of *tener*, built from *yo tengo*) is mandatory after future-referring *cuando* ('When I am twenty-five…'). Using simple future *tendré* or present indicative *tengo* after future *cuando* is one of the top Grade-8/9 error traps.",
      },
      {
        id: "personal-life-relationships-m4-q19",
        kind: "mcq",
        question:
          "Read Inés's description: *«Mi abuelo es bastante **callado** en las reuniones grandes y a veces un poco **terco** cuando decide algo, pero en el fondo es súper **cariñoso** con sus nietos.»* Which three English adjectives match the bold Spanish words in order?",
        options: [
          "quiet, stubborn, affectionate",
          "talkative, jealous, strict",
          "shy, selfish, sensible",
          "strict, mature, loyal",
        ],
        answerIndex: 0,
        difficulty: "core",
        guideRef: "family-and-descriptions",
        strategy: "Pair character adjectives with their exact meanings",
        hints: [
          "*Callado* is the opposite of *hablador* (talkative).",
          "*Terco* (synonym *cabezota*) means unwilling to change one's mind, and *cariñoso* comes from *el cariño* (affection).",
        ],
        explanation:
          "**quiet, stubborn, affectionate** accurately matches *callado*, *terco*, and *cariñoso*. Students often confuse *callado* with *hablador* or guess *celoso* ('jealous') or *estricto* ('strict') for *terco*.",
      },
      {
        id: "personal-life-relationships-m4-q20",
        kind: "mcq",
        question:
          "Complete this hypothetical partnership sentence: *Yo solo _______ si encontrara a alguien que compartiera mis valores y respetara mi independencia.*",
        options: [
          "me casaré",
          "me casara",
          "me casaría",
          "casaría",
        ],
        answerIndex: 2,
        difficulty: "challenge",
        guideRef: "marriage-and-partnerships",
        strategy: "Pair si + imperfect subjunctive (encontrara) with reflexive conditional (me casaría)",
        hints: [
          "Look at the *si* clause: *si encontrara* is in the **imperfect subjunctive** ('if I were to find').",
          "The main clause needs the **conditional** ('I would get married'), AND don't drop reflexive *me*!",
        ],
        explanation:
          "**me casaría** pairs reflexive pronoun *me* with the conditional (*casar + -ía*) to balance the Type-2 *si* clause *si encontrara*. Classic student traps are mixing in simple future *me casaré*, putting imperfect subjunctive *me casara* in the main clause, or omitting *me* (*casaría*).",
      },
    ],
  },
  {
    id: "personal-life-relationships-m5",
    title: "MCQ Paper 5 — Peer Pressure, Subjunctive Clauses & Generation Gap",
    questions: [
      {
        id: "personal-life-relationships-m5-q01",
        kind: "mcq",
        question:
          "Complete the sentence accurately: *Un amigo verdadero debe escuchar a los demás sin _______.*",
        options: [
          "juzgando",
          "juzga",
          "juzgar",
          "juzgado",
        ],
        answerIndex: 2,
        difficulty: "warmup",
        guideRef: "friends-and-peer-pressure",
        strategy: "Always follow preposition sin with an infinitive",
        hints: [
          "*Sin* ('without') is a preposition — which non-finite verb form MUST follow Spanish prepositions?",
          "Avoid translating English '-ing' (*without judging*) with a Spanish *-ando* gerund!",
        ],
        explanation:
          "**juzgar** (infinitive) is mandatory after the preposition **sin** ('without judging'). English speakers frequently fall into the trap of choosing the gerund *juzgando*, which is ungrammatical after Spanish prepositions.",
      },
      {
        id: "personal-life-relationships-m5-q02",
        kind: "mcq",
        question:
          "Complete this Grade-9 friendship sentence: *Para mí, es esencial encontrar una amiga en quien _______ confiar plenamente.*",
        options: [
          "pueda",
          "puedo",
          "podré",
          "pudo",
        ],
        answerIndex: 0,
        difficulty: "core",
        guideRef: "friends-and-peer-pressure",
        strategy: "Use present subjunctive pueda after hypothetical una amiga en quien",
        hints: [
          "*Encontrar una amiga en quien…* refers to a sought-after, hypothetical friend rather than a named person.",
          "Flip *yo puedo* (*o → ue*) into the **present subjunctive**!",
        ],
        explanation:
          "**pueda** is the *yo* present subjunctive of *poder*, required because *encontrar una amiga en quien…* describes a hypothetical ideal friend. A common student mistake is reverting to present indicative *puedo* or simple future *podré*.",
      },
      {
        id: "personal-life-relationships-m5-q03",
        kind: "mcq",
        question:
          "Choose the accurate verb and preposition: *Según muchos psicólogos, las redes sociales _______ enormemente _______ la autoestima de los adolescentes.*",
        options: [
          "influye / a",
          "influen / en",
          "influyen / a",
          "influyen / en",
        ],
        answerIndex: 3,
        difficulty: "core",
        guideRef: "friends-and-peer-pressure",
        strategy: "Conjugate -uir verb influir (-uyen) for plural subject + fixed preposition en",
        hints: [
          "The subject *las redes sociales* is plural (*ellas*), and *-uir* verbs insert **y** before *-en*!",
          "Which fixed preposition always follows *influir* in Spanish?",
        ],
        explanation:
          "**influyen / en** applies the *-uir → -uyen* spelling shift for plural *las redes sociales* and pairs it with fixed preposition **en** (*influir en*). Common traps include forgetting the *y* (*influen*), using singular *influye*, or writing *a* instead of *en*.",
      },
      {
        id: "personal-life-relationships-m5-q04",
        kind: "mcq",
        question:
          "Complete the ideal-friend sentence with the **present subjunctive** of **juzgar** (*él/ella*): *Necesito un compañero leal que me acepte tal como soy y que no me _______ por mi apariencia.*",
        options: [
          "juzga",
          "juzgue",
          "juzge",
          "juzguía",
        ],
        answerIndex: 1,
        difficulty: "core",
        guideRef: "friends-and-peer-pressure",
        strategy: "Apply -gar → -gue spelling shift in hypothetical-relative subjunctive",
        hints: [
          "*Necesito un compañero que…* describes an ideal hypothetical friend → **present subjunctive**.",
          "To keep the hard /g/ sound before *-e*, verbs ending in **-gar** (*juzgar, llegar, pagar*) change **g → gu**!",
        ],
        explanation:
          "**juzgue** flips *-ar* verb *juzgar* to the present subjunctive and inserts **u** (*g → gu*) before *-e* to preserve the hard /g/ sound. Students often slip back into indicative *juzga* or forget the silent *u* (*juzge*).",
      },
      {
        id: "personal-life-relationships-m5-q05",
        kind: "mcq",
        question:
          "Read Leo's story: *«Al principio me costaba mucho **hacer amigos** en el club de teatro, pero gracias a Marta ahora formo parte de una **pandilla** estupenda.»* What happened to Leo at the drama club?",
        options: [
          "He quit the drama club after having a heated argument with Marta.",
          "He immediately became leader of the club and stopped talking to Marta.",
          "He struggled to make friends at first, but now belongs to a great group of friends.",
          "He preferred practising alone at the club because he disliked acting in groups.",
        ],
        answerIndex: 2,
        difficulty: "warmup",
        guideRef: "friends-and-peer-pressure",
        strategy: "Decode me costaba hacerme amigos + formo parte de una pandilla",
        hints: [
          "*Me costaba mucho* = I found it really hard / struggled.",
          "*Hacer amigos* = to make friends, and *una pandilla* = a friendship group.",
        ],
        explanation:
          "**He struggled to make friends at first, but now belongs to a great group of friends** translates *al principio me costaba mucho hacer amigos… ahora formo parte de una pandilla estupenda*. A frequent trap is misreading *me costaba* as meaning the club cost too much money.",
      },
      {
        id: "personal-life-relationships-m5-q06",
        kind: "mcq",
        question:
          "Compare these two structures and choose the grammatically accurate pair: *Para resistir la presión del grupo, es importante _______ confianza en uno mismo, y es fundamental que los colegios _______ el acoso escolar.*",
        options: [
          "tener / combatan",
          "tenga / combaten",
          "teniendo / combatan",
          "tener / combaten",
        ],
        answerIndex: 0,
        difficulty: "core",
        guideRef: "friends-and-peer-pressure",
        strategy: "Use infinitive after bare es importante vs subjunctive after es fundamental que",
        hints: [
          "Gap 1 has **es importante** with NO *que* and no specific subject → use an **infinitive**!",
          "Gap 2 has **es fundamental que** + a specific subject (*los colegios*) → use the **present subjunctive** of *-ir* verb *combatir*!",
        ],
        explanation:
          "**tener / combatan** uses the infinitive after general *es importante* (no *que*) and flips *-ir* verb *combatir* to present subjunctive **combatan** after *es fundamental que + subject*. Learners often forget to switch *combaten* to subjunctive *combatan* after *que*.",
      },
      {
        id: "personal-life-relationships-m5-q07",
        kind: "mcq",
        question:
          "Choose the ONLY sentence that uses **escuchar** with 100% grammatical accuracy:",
        options: [
          "Siempre escucho a la música con mi amigo y escucho mis padres cuando me dan consejos.",
          "Siempre escucho la música con mi amigo y escucho mis padres cuando me dan consejos.",
          "Siempre escucho a la música con mi amigo y escucho a mis padres cuando me dan consejos.",
          "Siempre escucho la música con mi amigo y escucho a mis padres cuando me dan consejos.",
        ],
        answerIndex: 3,
        difficulty: "core",
        guideRef: "friends-and-peer-pressure",
        strategy: "Omit 'to' after escuchar before things; keep personal a before people",
        hints: [
          "*Escuchar* already means 'to listen **to**' — NEVER add *a* before an inanimate thing like *la música*!",
          "When the direct object is a specific person or group (*mis padres*), Spanish inserts the **personal *a***!",
        ],
        explanation:
          "**Siempre escucho la música con mi amigo y escucho a mis padres cuando me dan consejos** omits *a* before the inanimate noun *la música* while including the mandatory personal *a* before *mis padres*. English 'listen to music' regularly traps students into writing *escucho a la música*.",
      },
      {
        id: "personal-life-relationships-m5-q08",
        kind: "mcq",
        question:
          "Check the indirect object pronoun to choose the right person and mood: *Nuestros tutores siempre **nos** aconsejan que _______ con un adulto si presenciamos acoso.*",
        options: [
          "hablamos",
          "hablemos",
          "hablen",
          "hablar",
        ],
        answerIndex: 1,
        difficulty: "challenge",
        guideRef: "friends-and-peer-pressure",
        strategy: "Match indirect object nos → nosotros present subjunctive after aconsejar que",
        hints: [
          "*Nos aconsejan que…* means 'they advise **us** (*nosotros*) that **we**…'.",
          "*Aconsejar que* is a WEIRDO trigger — flip regular *-ar* verb *hablar* to the *nosotros* present subjunctive!",
        ],
        explanation:
          "**hablemos** matches both the *nosotros* person signalled by **nos** and the present subjunctive mood triggered by *aconsejan que*. Students often choose indicative *hablamos* or pick 3rd-person *hablen* by accidentally matching *nuestros tutores* instead of *nos*.",
      },
      {
        id: "personal-life-relationships-m5-q09",
        kind: "mcq",
        question:
          "Complete the apology with the **preterite** of **criticar** (*yo*): *El mes pasado cometí un error y _______ a mi compañero sin saber toda la historia, así que luego le pedí perdón.*",
        options: [
          "critiqué",
          "criticé",
          "critico",
          "criticaba",
        ],
        answerIndex: 0,
        difficulty: "core",
        guideRef: "friends-and-peer-pressure",
        strategy: "Apply -car → -qué spelling change in yo preterite",
        hints: [
          "*El mes pasado cometí un error* marks a single completed past action → *yo* **Preterite**.",
          "Verbs ending in **-car** (*criticar, buscar, practicar*) change **c → qu** before *-é* to preserve the hard /k/ sound!",
        ],
        explanation:
          "**critiqué** applies the mandatory *-car → -qué* spelling change in the *yo* preterite. Writing *criticé* (which softens the *c* before *e*) or falling back to imperfect *criticaba* for a single past incident are classic Paper 2 mistakes.",
      },
      {
        id: "personal-life-relationships-m5-q10",
        kind: "mcq",
        question:
          "Read what Marta's parents told her: *«Te pedimos que **no te dejes llevar por la presión del grupo** aunque otros compañeros te critiquen.»* What are her parents asking her to do?",
        options: [
          "To join a larger peer group so she never feels lonely at school.",
          "To avoid giving advice to classmates who are being criticised.",
          "Not to let herself be swept along by peer pressure even if others criticise her.",
          "To complain to her teachers whenever her friends disagree with her.",
        ],
        answerIndex: 2,
        difficulty: "challenge",
        guideRef: "friends-and-peer-pressure",
        strategy: "Unpack idiom dejarse llevar por ('let oneself be swept along by')",
        hints: [
          "*Dejarse llevar por…* means 'to let yourself get carried away / swept along by…'.",
          "Notice the negative subjunctive after *te pedimos que*: *no te dejes llevar*!",
        ],
        explanation:
          "**Not to let herself be swept along by peer pressure even if others criticise her** accurately decodes *no te dejes llevar por la presión del grupo aunque otros compañeros te critiquen*. A common trap is misreading *dejarse llevar* as literally 'leave' or 'carry'.",
      },
      {
        id: "personal-life-relationships-m5-q11",
        kind: "mcq",
        question:
          "What does **«Guardo recuerdos inolvidables de mi niñez en el pueblo»** mean?",
        options: [
          "I keep old vinyl records from my grandparents' village.",
          "I recorded unforgettable videos of my school trip to the village.",
          "I forgot almost everything about my early childhood in the village.",
          "I cherish unforgettable memories of my childhood in the village.",
        ],
        answerIndex: 3,
        difficulty: "warmup",
        guideRef: "childhood-memories-imperfect",
        strategy: "Guard against false friend los recuerdos (= memories, not records)",
        hints: [
          "*Los recuerdos* comes from *recordar* ('to remember') — don't confuse it with English 'records'!",
          "*La niñez* = childhood, and *inolvidables* = unforgettable.",
        ],
        explanation:
          "**I cherish unforgettable memories of my childhood in the village** accurately translates *guardo recuerdos inolvidables de mi niñez en el pueblo*. Students regularly stumble over the false friend *recuerdos* by translating it as 'records' or 'recordings'.",
      },
      {
        id: "personal-life-relationships-m5-q12",
        kind: "mcq",
        question:
          "Look at the sentence: *«Cuando **vivía** en Bilbao, **iba** a ver a mis primos cada sábado.»* Why might a writer insert **yo** or **mi padre** before **vivía**?",
        options: [
          "Because Spanish forbids omitting subject pronouns in every past-tense verb.",
          "Because the yo and él/ella Imperfect forms are identical, so adding the subject removes ambiguity.",
          "Because irregular verbs like ir always require an explicit subject pronoun before them.",
          "Because vivía is only used for él/ella unless yo is placed directly in front.",
        ],
        answerIndex: 1,
        difficulty: "core",
        guideRef: "childhood-memories-imperfect",
        strategy: "Use subject pronouns strategically to clarify identical yo / él Imperfect forms",
        hints: [
          "Compare *yo vivía* with *él/ella vivía*, and *yo iba* with *él/ella iba*.",
          "Without context, can a reader tell whether *vivía* means 'I lived' or 'he/she lived'?",
        ],
        explanation:
          "**Because the yo and él/ella Imperfect forms are identical, so adding the subject removes ambiguity** states the exact exam reason highlighted in the guide. Spanish normally drops subject pronouns, so assuming they are always mandatory in the past is a misconception.",
      },
      {
        id: "personal-life-relationships-m5-q13",
        kind: "mcq",
        question:
          "Spot the sentence where **ALL** Imperfect verb forms have accurate Spanish accents and spelling:",
        options: [
          "Cuando teniamos siete años, compartiamos habitación y leiamos cuentos antes de dormir.",
          "Cuando teniámos siete años, compartíamos habitación y leiamos cuentos antes de dormir.",
          "Cuando teníamos siete años, compartíamos habitación y leíamos cuentos antes de dormir.",
          "Cuando tuvimos siete años, compartíamos habitación y leimos cuentos antes de dormir.",
        ],
        answerIndex: 2,
        difficulty: "core",
        guideRef: "childhood-memories-imperfect",
        strategy: "Place the acute accent on í in every -er/-ir Imperfect ending",
        hints: [
          "In the Imperfect tense, EVERY *-er* and *-ir* ending (*-ía, -ías, -ía, -íamos, -íais, -ían*) carries an acute accent on the **í**!",
          "Check *teníamos*, *compartíamos*, and *leíamos* carefully — watch for misplaced accents like *teniámos*.",
        ],
        explanation:
          "**Cuando teníamos siete años, compartíamos habitación y leíamos cuentos antes de dormir** places the accent on **í** in all three *-er/-ir* Imperfect forms (*teníamos, compartíamos, leíamos*). Dropping the tilde (*teniamos*) or putting it on the *a* (*teniámos*) costs accuracy marks in Paper 2.",
      },
      {
        id: "personal-life-relationships-m5-q14",
        kind: "mcq",
        question:
          "Complete the generation-gap comparison: *De joven, mi abuela apenas tenía tiempo libre porque ayudaba en el campo; _______, hoy en día los jóvenes disponen de muchas actividades extraescolares.*",
        options: [
          "en cambio",
          "por eso",
          "además",
          "es decir",
        ],
        answerIndex: 0,
        difficulty: "core",
        guideRef: "childhood-memories-imperfect",
        strategy: "Select contrast connective en cambio ('by contrast / on the other hand')",
        hints: [
          "The first clause says the grandmother barely had free time; the second says modern teenagers have lots of activities.",
          "Which connector introduces a direct **contrast** rather than a cause (*por eso*) or addition (*además*)?",
        ],
        explanation:
          "**en cambio** ('by contrast / on the other hand') directly signals the generation-gap contrast between then and now. Picking *por eso* ('therefore'), *además* ('moreover'), or *es decir* ('that is to say') breaks the logical relationship between the two clauses.",
      },
      {
        id: "personal-life-relationships-m5-q15",
        kind: "mcq",
        question:
          "Complete the childhood memory accurately: *Un domingo de agosto, mi hermano y yo _______ en el parque cuando yo _______ de la bicicleta y me rompí el brazo.*",
        options: [
          "jugamos / me caía",
          "jugábamos / me caí",
          "jugábamos / me caía",
          "juegábamos / me caí",
        ],
        answerIndex: 1,
        difficulty: "core",
        guideRef: "childhood-memories-imperfect",
        strategy: "Pair ongoing Imperfect background (jugábamos) with interrupting Preterite (me caí)",
        hints: [
          "Playing in the park was the ongoing background action ('we were playing') → **Imperfect** (remember: NO stem change in *jugar*!).",
          "Falling off the bike (*caerse*) was the sudden interrupting event → *yo* **Preterite** (*me caí*)!",
        ],
        explanation:
          "**jugábamos / me caí** sets the ongoing scene in the Imperfect (*jugábamos*, accented on *á* with no stem change) and marks the sudden fall in the Preterite (*me caí*). Students frequently put both verbs in the Imperfect (*me caía*) or wrongly apply *u → ue* (*juegábamos*).",
      },
      {
        id: "personal-life-relationships-m5-q16",
        kind: "mcq",
        question:
          "Read Doña Carmen's remark: *«Cuando yo era joven, pasábamos las tardes de verano charlando en la acera con las vecinas; **en cambio**, cuando vienen mis nietos, a veces están **pegados a las pantallas** durante horas.»* What frustrates Doña Carmen about her grandchildren's visits?",
        options: [
          "They insist on playing noisy street games with the neighbours.",
          "They refuse to visit her house during the summer school holidays.",
          "They ask her to repair their broken smartphones and tablets.",
          "They sometimes stay glued to their screens for hours instead of chatting.",
        ],
        answerIndex: 3,
        difficulty: "core",
        guideRef: "childhood-memories-imperfect",
        strategy: "Decode idiom estar pegados a las pantallas ('glued to screens')",
        hints: [
          "*En cambio* signals the contrast with her own youth spent chatting outside.",
          "*Pegados a las pantallas durante horas* literally means 'stuck/glued to screens for hours'!",
        ],
        explanation:
          "**They sometimes stay glued to their screens for hours instead of chatting** accurately unpacks *a veces están pegados a las pantallas durante horas*. A common listening/reading distractor trap is confusing her own past (*charlando en la acera con las vecinas*) with what her grandchildren do today.",
      },
      {
        id: "personal-life-relationships-m5-q17",
        kind: "mcq",
        question:
          "Compare these two sentences about Sofía's grandparents:\n1. *Mi abuelo ya **conocía** a mi abuela desde niños.*\n2. *Mi abuelo **conoció** a mi abuela en una fiesta en 1978.*\nWhat is the exact difference in meaning?",
        options: [
          "Sentence 1 means he already knew her (state), whereas Sentence 2 means he met her for the first time.",
          "Sentence 1 means he met her for the first time, whereas Sentence 2 means he forgot who she was.",
          "Sentence 1 refers to a future plan, whereas Sentence 2 describes a repeated childhood holiday habit.",
          "Both sentences mean he met her for the first time, and the two past tenses are freely interchangeable.",
        ],
        answerIndex: 0,
        difficulty: "challenge",
        guideRef: "childhood-memories-imperfect",
        strategy: "Distinguish imperfect conocía ('knew') from preterite conoció ('met')",
        hints: [
          "The **Imperfect** (*conocía*) paints an ongoing state of acquaintance ('already knew').",
          "The **Preterite** (*conoció*) pins down the exact starting moment of acquaintance ('met for the first time')!",
        ],
        explanation:
          "**Sentence 1 means he already knew her (state), whereas Sentence 2 means he met her for the first time** captures the classic aspect shift of *conocer*. Many learners mistakenly treat *conocía* and *conoció* as interchangeable translations of English 'met'.",
      },
      {
        id: "personal-life-relationships-m5-q18",
        kind: "mcq",
        question:
          "Complete the paragraph about grandparents' youth with the **Imperfect** of **ser**, **ir**, and **ver** (*ellos*): *En aquella época, las familias _______ más numerosas, los niños _______ andando al colegio y rara vez _______ la televisión.*",
        options: [
          "fueron / iban / vieron",
          "erán / ibán / vían",
          "eran / iban / veían",
          "eran / van / venían",
        ],
        answerIndex: 2,
        difficulty: "core",
        guideRef: "childhood-memories-imperfect",
        strategy: "Conjugate the 3 Imperfect irregulars (ser, ir, ver) accurately for ellos",
        hints: [
          "All three verbs are the ONLY irregulars in the Imperfect (*ser, ir, ver*) for *ellos/ellas*.",
          "Check accents: *eran* and *iban* have NO written accent, whereas *veían* keeps its stem **e** and accents the **í**!",
        ],
        explanation:
          "**eran / iban / veían** conjugates all three irregular Imperfect verbs accurately for *ellos/ellas*. Common student traps include inventing accents on *erán / ibán*, dropping the *e* in *veían* (*vían*), confusing *ver* (*veían*) with *venir* (*venían*), or mixing in Preterite *fueron / vieron*.",
      },
      {
        id: "personal-life-relationships-m5-q19",
        kind: "mcq",
        question:
          "Complete the sentence with accurate apocopation and mood: *Al llegar a una ciudad nueva, temo no encontrar _______ amigo que _______ mis aficiones.*",
        options: [
          "ninguno / comparte",
          "ningún / comparta",
          "ningún / comparte",
          "ninguna / comparta",
        ],
        answerIndex: 1,
        difficulty: "challenge",
        guideRef: "friends-and-peer-pressure",
        strategy: "Apocopate ninguno → ningún before masculine singular noun + trigger subjunctive",
        hints: [
          "Before a masculine singular noun (*amigo*), *ninguno* shortens to **ningún** (with a written accent!).",
          "After a negative/non-existent antecedent (*no encontrar ningún amigo que…*), which mood must *compartir* take?",
        ],
        explanation:
          "**ningún / comparta** combines apocopated *ningún* (before masculine singular *amigo*) with the present subjunctive *comparta* required after a negative antecedent. Leaving *ninguno* unshortened or keeping indicative *comparte* are two classic Grade-8/9 errors.",
      },
      {
        id: "personal-life-relationships-m5-q20",
        kind: "mcq",
        question:
          "Choose the grammatically accurate Spanish translation for **'When I was nine years old, we lived in a village, and the day I turned ten we moved to Madrid.'**",
        options: [
          "Cuando tuve nueve años, vivíamos en un pueblo, y el día que cumplía diez nos mudamos a Madrid.",
          "Cuando era nueve años, vivíamos en un pueblo, y el día que cumplí diez nos mudamos a Madrid.",
          "Cuando tenía nueve años, vivimos en un pueblo, y el día que cumplía diez nos mudábamos a Madrid.",
          "Cuando tenía nueve años, vivíamos en un pueblo, y el día que cumplí diez nos mudamos a Madrid.",
        ],
        answerIndex: 3,
        difficulty: "challenge",
        guideRef: "childhood-memories-imperfect",
        strategy: "Use Imperfect (tenía / vivíamos) for background state and Preterite (cumplí / nos mudamos) for milestones",
        hints: [
          "Age in the past takes the **Imperfect of *tener*** (*tenía nueve años*, NEVER *era* or *tuve*!), and ongoing residence takes Imperfect *vivíamos*.",
          "Turning ten on a specific day (*el día que cumplí diez*) and moving house (*nos mudamos*) are completed milestones → **Preterite**!",
        ],
        explanation:
          "**Cuando tenía nueve años, vivíamos en un pueblo, y el día que cumplí diez nos mudamos a Madrid** separates ongoing background (*tenía*, *vivíamos*) from single completed milestones (*cumplí*, *nos mudamos*). Common student traps are writing *cuando era nueve años* (calquing English 'was') or reversing Imperfect and Preterite.",
      },
    ],
  },
  {
    id: "personal-life-relationships-m6",
    title: "MCQ Paper 6 — Inspiring Role Models, Cultural Context & Mixed Exam Skills",
    questions: [
      {
        id: "personal-life-relationships-m6-q01",
        kind: "mcq",
        question:
          "Complete the tribute accurately: *Mi abuelo dedicó su jubilación a ayudar _______ ancianos del barrio y a cuidar _______ sus nietos.*",
        options: [
          "los / de",
          "en los / por",
          "con los / sin",
          "a los / a",
        ],
        answerIndex: 3,
        difficulty: "warmup",
        guideRef: "role-models",
        strategy: "Insert personal a before specific groups of people after ayudar and cuidar",
        hints: [
          "Both *los ancianos del barrio* and *sus nietos* are specific people acting as direct objects.",
          "Which preposition does Spanish insert before people after verbs like *ayudar* and *cuidar*?",
        ],
        explanation:
          "**a los / a** inserts the mandatory personal *a* before both human direct objects (*ayudar a los ancianos* and *cuidar a sus nietos*). Omitting the personal *a* (*ayudar los ancianos*) under English influence is one of the most penalised errors in Area C.",
      },
      {
        id: "personal-life-relationships-m6-q02",
        kind: "mcq",
        question:
          "Which sentence correctly avoids overusing the **personal *a*** before inanimate qualities?",
        options: [
          "Admiro mucho a su paciencia y respeto a los derechos humanos.",
          "Admiro mucho su paciencia y respeto los derechos humanos.",
          "Admiro mucho a su paciencia y respeto los derechos humanos.",
          "Admiro mucho su paciencia y respeto a los derechos humanos.",
        ],
        answerIndex: 1,
        difficulty: "core",
        guideRef: "role-models",
        strategy: "Omit personal a before abstract qualities and inanimate concepts",
        hints: [
          "Check what is being admired and respected: *su paciencia* (an abstract quality) and *los derechos humanos* (a concept).",
          "Only **specific people** trigger the personal *a* — NEVER abstract qualities or things!",
        ],
        explanation:
          "**Admiro mucho su paciencia y respeto los derechos humanos** omits the personal *a* before both inanimate nouns. Once students learn *admiro a mi madre*, a classic overcorrection trap is inserting *a* before abstract traits too (*admiro a su paciencia*).",
      },
      {
        id: "personal-life-relationships-m6-q03",
        kind: "mcq",
        question:
          "Complete both gaps accurately with the **present indicative** of **soñar** + the required preposition: *Mi hermana _______ ser científica, y juntos nosotros _______ un mundo más justo.*",
        options: [
          "soña de / sueñamos con",
          "sueña de / soñamos de",
          "sueña con / soñamos con",
          "sueña con / sueñamos con",
        ],
        answerIndex: 2,
        difficulty: "core",
        guideRef: "role-models",
        strategy: "Apply o → ue boot change (sueña vs soñamos) + fixed preposition con",
        hints: [
          "'To dream of / about' ALWAYS uses **soñar con** (never *de*!).",
          "*Soñar* is an *o → ue* boot verb: it stem-changes in *él/ella* (**sueña**), but stays **o** outside the boot in *nosotros* (**soñamos**)!",
        ],
        explanation:
          "**sueña con / soñamos con** keeps the fixed preposition **con** in both clauses and applies the boot stem-change only inside the boot (*sueña*), NOT in *nosotros* (*soñamos*). Learners regularly fall into the twin traps of writing *soñar de* or over-stem-changing *nosotros* to *sueñamos*.",
      },
      {
        id: "personal-life-relationships-m6-q04",
        kind: "mcq",
        question:
          "Complete the sentence about a female Nobel laureate accurately: *Rigoberta Menchú es _______ muy inspirador porque luchó sin descanso por los derechos indígenas.*",
        options: [
          "un modelo a seguir",
          "una modela para seguir",
          "un modelo de siguiendo",
          "una modelo por seguir",
        ],
        answerIndex: 0,
        difficulty: "core",
        guideRef: "role-models",
        strategy: "Keep fixed idiom un modelo a seguir masculine even for a woman",
        hints: [
          "Check the fixed IGCSE collocation for 'a role model' (*modelo* + *a* + *seguir*).",
          "Notice the masculine adjective *inspirador* right after the gap — *un modelo a seguir* stays masculine even when describing a woman!",
        ],
        explanation:
          "**un modelo a seguir** is a fixed masculine expression used for role models of any gender (hence *inspirador*). Common traps include changing it to *una modela* (which does not exist) or swapping *a* for *para* or *por*.",
      },
      {
        id: "personal-life-relationships-m6-q05",
        kind: "mcq",
        question:
          "Read this biographical note: *«La activista guatemalteca Rigoberta Menchú creció en una familia indígena humilde, defendió los **derechos humanos** frente a enormes injusticias y **ganó el Premio Nobel de la Paz** en 1992.»* What achievement is highlighted in the note?",
        options: [
          "She built a chain of free secondary schools across rural Colombia.",
          "She championed human rights despite humble origins and won the Nobel Peace Prize.",
          "She became Guatemala's first Paralympic gold medallist in swimming.",
          "She wrote bestselling novels about the generation gap in Spanish cities.",
        ],
        answerIndex: 1,
        difficulty: "warmup",
        guideRef: "role-models",
        strategy: "Match defendió los derechos humanos + ganó el Premio Nobel de la Paz",
        hints: [
          "*Los derechos humanos* = human rights; *el Premio Nobel de la Paz* = the Nobel Peace Prize.",
          "*Familia humilde* = humble family background.",
        ],
        explanation:
          "**She championed human rights despite humble origins and won the Nobel Peace Prize** summarises *creció en una familia indígena humilde, defendió los derechos humanos… y ganó el Premio Nobel de la Paz*. A common trap is confusing Rigoberta Menchú's biography with Shakira's schools foundation or Teresa Perales's Paralympic career.",
      },
      {
        id: "personal-life-relationships-m6-q06",
        kind: "mcq",
        question:
          "Complete the role-model sentence in the **Preterite** (*él*): *A pesar de crecer sin recursos, mi tío _______ una beca, _______ su propia empresa y _______ el éxito con esfuerzo.*",
        options: [
          "gano / fundo / logro",
          "ganó / fundaba / logró",
          "ganaba / fundó / logré",
          "ganó / fundó / logró",
        ],
        answerIndex: 3,
        difficulty: "core",
        guideRef: "role-models",
        strategy: "Place the acute accent on -ó in all 3rd-person singular -ar preterite milestones",
        hints: [
          "All three actions are sequential completed milestones achieved by *mi tío* (*él*) → **Preterite**!",
          "Every regular *-ar* verb in 3rd-person singular preterite ends in accented **-ó**.",
        ],
        explanation:
          "**ganó / fundó / logró** marks all three completed achievements in the 3rd-person singular Preterite with mandatory accents on **-ó**. Omitting the accents (*gano / fundo / logro*) changes the meaning to 1st-person present ('I win / I found / I achieve'), and *logré* is *yo* preterite instead of *él*.",
      },
      {
        id: "personal-life-relationships-m6-q07",
        kind: "mcq",
        question:
          "Choose the pair of tenses that accurately contrasts **past background hardship** with a **completed achievement**: *Aunque su familia no _______ dinero para libros, Elena _______ estudiar medicina gracias a una beca.*",
        options: [
          "tenía / consiguió",
          "tuvo / conseguía",
          "tenía / conseguía",
          "tiene / consiguió",
        ],
        answerIndex: 0,
        difficulty: "core",
        guideRef: "role-models",
        strategy: "Imperfect background adversity (no tenía) + Preterite breakthrough (consiguió)",
        hints: [
          "Ongoing lack of money while growing up is background description → **Imperfect** (*tenía*).",
          "Managing to study medicine through a scholarship is a completed breakthrough → **Preterite** (*consiguió*, *e → i*!)!",
        ],
        explanation:
          "**tenía / consiguió** contrasts ongoing Imperfect background hardship (*no tenía dinero*) with a single completed Preterite breakthrough (*consiguió*). Reversing the tenses (*tuvo / conseguía*) or keeping both in the Imperfect (*tenía / conseguía*) destroys the Band-5 narrative contrast.",
      },
      {
        id: "personal-life-relationships-m6-q08",
        kind: "mcq",
        question:
          "Select the ONLY phrase where Spanish **adjective shortening (apocopation)** is 100% accurate:",
        options: [
          "Mi entrenadora es un bueno ejemplo y una grande persona.",
          "Mi entrenadora es una buena ejemplo y un grande modelo.",
          "Mi entrenadora es un buen ejemplo y una gran persona.",
          "Mi entrenadora es un buen ejemplos y una gran personas.",
        ],
        answerIndex: 2,
        difficulty: "core",
        guideRef: "role-models",
        strategy: "Apocopate bueno → buen (before masc. sg.) and grande → gran (before any sg. noun)",
        hints: [
          "*Bueno* shortens to **buen** before a masculine singular noun (*un buen ejemplo*).",
          "*Grande* shortens to **gran** ('great') before ANY singular noun — masculine OR feminine (*una gran persona*)!",
        ],
        explanation:
          "**Mi entrenadora es un buen ejemplo y una gran persona** applies both apocopation rules accurately while keeping masculine *el ejemplo* and feminine *la persona*. Writing *un bueno ejemplo* or *una grande persona* (or pairing singular *buen/gran* with plural nouns) is a common Paper 2 accuracy slip.",
      },
      {
        id: "personal-life-relationships-m6-q09",
        kind: "mcq",
        question:
          "Choose the accurate preposition pair: *Muchos voluntarios luchan _______ la igualdad _______ construir una sociedad más solidaria.*",
        options: [
          "para / por",
          "por / para",
          "con / de",
          "en / por",
        ],
        answerIndex: 1,
        difficulty: "challenge",
        guideRef: "role-models",
        strategy: "Use luchar por (campaign for a cause) and para + infinitive (in order to)",
        hints: [
          "Gap 1: 'to fight / campaign on behalf of a cause' is the fixed chunk **luchar ___**.",
          "Gap 2: 'in order to build' uses **___ + infinitive** to express purpose!",
        ],
        explanation:
          "**por / para** distinguishes **luchar por** (fighting on behalf of a cause: *por la igualdad*) from **para + infinitive** (purpose: *para construir*). Swapping *por* and *para* (*luchan para la igualdad por construir*) is one of the classic Edexcel Higher traps.",
      },
      {
        id: "personal-life-relationships-m6-q10",
        kind: "mcq",
        question:
          "What does the reciprocal expression **«Mi hermana y yo confiamos el uno en el otro»** mean?",
        options: [
          "My sister trusts my parents more than me.",
          "Neither of us trusts people outside home.",
          "My sister and I argue with each other.",
          "My sister and I trust each other.",
        ],
        answerIndex: 3,
        difficulty: "core",
        guideRef: "family-and-descriptions",
        strategy: "Recognise reciprocal phrase el uno en el otro ('in each other')",
        hints: [
          "*Confiar en* = to trust (in).",
          "*El uno en el otro* explicitly reinforces reciprocal 'each other'!",
        ],
        explanation:
          "**My sister and I trust each other** translates *confiamos el uno en el otro* accurately. Learners sometimes misread *el uno en el otro* as 'one more than the other' rather than Spanish's standard reciprocal reinforcement for 'each other'.",
      },
      {
        id: "personal-life-relationships-m6-q11",
        kind: "mcq",
        question:
          "Read Pablo's diary: *«Ayer discutí con mi mejor amigo por un **malentendido** tonto, pero esta mañana le pedí disculpas, me **perdonó** y **nos reconciliamos** enseguida.»* What happened this morning?",
        options: [
          "Pablo apologised, his friend forgave him, and they made up straight away.",
          "Pablo realised the argument was serious and decided to end their friendship.",
          "Pablo's friend refused to speak to him until the misunderstanding was forgotten.",
          "They argued again about the same misunderstanding on the way to school.",
        ],
        answerIndex: 0,
        difficulty: "core",
        guideRef: "family-and-descriptions",
        strategy: "Link pedir disculpas + perdonar + reconciliarse enseguida",
        hints: [
          "*Pedir disculpas* = to apologise; *me perdonó* = he forgave me.",
          "*Nos reconciliamos enseguida* = we made up / reconciled straight away!",
        ],
        explanation:
          "**Pablo apologised, his friend forgave him, and they made up straight away** accurately translates *le pedí disculpas, me perdonó y nos reconciliamos enseguida*. A frequent trap is stopping at *discutí* ('I argued') from yesterday and missing the positive resolution after *pero esta mañana*.",
      },
      {
        id: "personal-life-relationships-m6-q12",
        kind: "mcq",
        question:
          "Check adjective pluralisation for adjectives ending in *-l*: *Hoy en día existen muchas _______ felices y cada vez más parejas deciden _______ sin casarse.*",
        options: [
          "familias monoparentals / conviviendo",
          "familias monoparentalas / convivir",
          "familias monoparentales / convivir",
          "familias monoparental / conviven",
        ],
        answerIndex: 2,
        difficulty: "core",
        guideRef: "marriage-and-partnerships",
        strategy: "Add -es to -al adjectives in the plural and follow decidir with an infinitive",
        hints: [
          "Adjectives ending in *-al* (*monoparental, leal, tradicional*) are invariable for gender and add **-es** in the plural.",
          "After *deciden* (same subject), always use an **infinitive** (*convivir*)!",
        ],
        explanation:
          "**familias monoparentales / convivir** adds *-es* to consonant-ending *monoparental* and follows *deciden* with the infinitive *convivir*. Common errors are adding a fake feminine *-a* (*monoparentalas*), leaving it singular (*monoparental*), or writing English-style *-s* (*monoparentals*) and gerund *conviviendo*.",
      },
      {
        id: "personal-life-relationships-m6-q13",
        kind: "mcq",
        question:
          "In Paper 3 Speaking, the examiner asks: *«¿Qué cualidades debe tener un buen amigo?»* Which answer best showcases **Grade-9 grammar** rather than a Band-3 list?",
        options: [
          "Un buen amigo es simpático, divertido, bueno y también muy guay en el recreo.",
          "Mi mejor amigo es leal y paciente porque jugamos al fútbol juntos cada tarde.",
          "Un buen amigo debe ser bueno, simpático, gracioso y muy trabajador en clase.",
          "Es imprescindible tener un amigo que sea leal, que sepa escuchar y que no juzgue.",
        ],
        answerIndex: 3,
        difficulty: "challenge",
        guideRef: "friends-and-peer-pressure",
        strategy: "Upgrade bare adjective lists into hypothetical-relative subjunctive clauses",
        hints: [
          "Edexcel Paper 3 awards top marks for complex grammar such as impersonal opinion frames + **present subjunctive**.",
          "Look for the response that uses *es imprescindible* + hypothetical ideal-friend subjunctive verbs (*sea, sepa, juzgue*)!",
        ],
        explanation:
          "**Es imprescindible tener un amigo que sea leal, que sepa escuchar y que no juzgue** showcases three accurate present subjunctives (*sea, sepa, juzgue*) in a hypothetical relative clause. Simply listing basic adjectives (*simpático, divertido, bueno*) caps grammatical complexity around Band 3.",
      },
      {
        id: "personal-life-relationships-m6-q14",
        kind: "mcq",
        question:
          "Complete the sentence with the **preterite** of **conseguir** (*ellos*): *A pesar de las dificultades económicas, mis abuelos _______ ahorrar lo suficiente para dar estudios a todos sus hijos.*",
        options: [
          "consiguieron",
          "conseguieron",
          "consigueron",
          "conseguían",
        ],
        answerIndex: 0,
        difficulty: "challenge",
        guideRef: "role-models",
        strategy: "Apply -ir sandal shift e → i in 3rd-person plural preterite (-ieron)",
        hints: [
          "*Conseguir* is a stem-changing *-ir* verb (*e → i*): remember the 'sandal' affects BOTH 3rd-person singular (*consiguió*) AND 3rd-person plural!",
          "Keep *gu* before *-ieron* → *consigu-* + *-ieron*!",
        ],
        explanation:
          "**consiguieron** shifts *e → i* in the 3rd-person plural preterite sandal and retains *-ieron*. Students frequently forget the stem change (*conseguieron*), accidentally drop the *i* (*consigueron*), or choose imperfect *conseguían* for a completed achievement.",
      },
      {
        id: "personal-life-relationships-m6-q15",
        kind: "mcq",
        question:
          "Read Miguel's comment: *«Cuando era niño, era extremadamente **callado** y me daba vergüenza hablar en clase; **sin embargo**, en secundaria conocí a un profesor que me dio confianza y hoy soy muy **hablador**.»* How has Miguel's personality changed?",
        options: [
          "He used to be very chatty as a child, but now he prefers staying quiet in class.",
          "He has always been confident and talkative ever since starting primary school.",
          "He used to be very quiet and shy as a child, but now he is very talkative.",
          "He became much shyer at secondary school after disagreeing with his teacher.",
        ],
        answerIndex: 2,
        difficulty: "core",
        guideRef: "childhood-memories-imperfect",
        strategy: "Contrast childhood Imperfect (era callado) with Present (hoy soy hablador)",
        hints: [
          "*Callado* = quiet; *me daba vergüenza* = I felt embarrassed/shy.",
          "After *sin embargo*, *hoy soy muy hablador* tells you what he is like now!",
        ],
        explanation:
          "**He used to be very quiet and shy as a child, but now he is very talkative** tracks the exact contrast from *era extremadamente callado y me daba vergüenza* to *hoy soy muy hablador*. Reversing the meanings of *callado* and *hablador* is a classic exam pitfall.",
      },
      {
        id: "personal-life-relationships-m6-q16",
        kind: "mcq",
        question:
          "Select the ONLY completely accurate sentence about future independence:",
        options: [
          "Me gustaría independizarme antes de cumplir veinticinco años sin dependiendo de mis padres.",
          "Me gustaría independizarme antes de cumplir veinticinco años sin depender de mis padres.",
          "Me gustaría independizarse antes de cumpliendo veinticinco años sin depender de mis padres.",
          "Me gustaría me independizar antes de cumplir veinticinco años sin dependo de mis padres.",
        ],
        answerIndex: 1,
        difficulty: "challenge",
        guideRef: "marriage-and-partnerships",
        strategy: "Use infinitives after me gustaría, antes de, and sin — with -me matched to yo",
        hints: [
          "Check ALL three verb slots: *me gustaría + inf* (matched to *yo* → **-me**), *antes de + inf*, and *sin + inf*!",
          "Eliminate any option that uses a gerund (*dependiendo / cumpliendo*) or a conjugated verb (*dependo*) after a preposition.",
        ],
        explanation:
          "**Me gustaría independizarme antes de cumplir veinticinco años sin depender de mis padres** uses infinitives accurately in all three positions and attaches **-me** to match *me gustaría*. Using gerunds after *antes de / sin* or putting *me* in front of a bare infinitive (*me independizar*) are frequent errors.",
      },
      {
        id: "personal-life-relationships-m6-q17",
        kind: "mcq",
        question:
          "Complete this role-model sentence accurately: *Mi entrenadora organiza talleres gratuitos en el barrio **para que** todos los niños _______ practicar deporte sin barreras.*",
        options: [
          "pueden",
          "podrán",
          "puedan",
          "podían",
        ],
        answerIndex: 2,
        difficulty: "challenge",
        guideRef: "role-models",
        strategy: "Always trigger the subjunctive after purpose conjunction para que",
        hints: [
          "*Para que* ('so that / in order that') is a mandatory subjunctive conjunction whenever there is a change of subject!",
          "Flip *ellos pueden* (*o → ue*) into the **present subjunctive**!",
        ],
        explanation:
          "**puedan** (3rd-person plural present subjunctive of *poder*) is obligatory after **para que** following a present-tense main verb (*organiza*). Students often mistakenly choose indicative *pueden* or future *podrán* after *para que*.",
      },
      {
        id: "personal-life-relationships-m6-q18",
        kind: "mcq",
        question:
          "Identify the **ONLY** sentence with ZERO errors in age, collective agreement, and prepositions:",
        options: [
          "Tengo quince años, mi familia es muy unida y siempre confío en mi madre.",
          "Soy quince años, mi familia es muy unida y siempre confío en mi madre.",
          "Tengo quince años, mi familia son muy unidos y siempre confío en mi madre.",
          "Tengo quince años, mi familia es muy unida y siempre confío a mi madre.",
        ],
        answerIndex: 0,
        difficulty: "core",
        guideRef: "family-and-descriptions",
        strategy: "Audit the Big Three Area C traps: tener age + singular la familia + confiar en",
        hints: [
          "Check 1: Age uses **tener**, never *ser*.",
          "Check 2: *Mi familia* is singular feminine (*es muy unida*), and 'to trust' is **confiar en**!",
        ],
        explanation:
          "**Tengo quince años, mi familia es muy unida y siempre confío en mi madre** avoids all three classic Area C traps simultaneously. Each distractor breaks one exact rule: *Soy quince años*, plural *mi familia son muy unidos*, or wrong preposition *confío a*.",
      },
      {
        id: "personal-life-relationships-m6-q19",
        kind: "mcq",
        question:
          "Complete this hypothetical loyalty sentence accurately: *Si algún compañero _______ de mi mejor amigo en clase, yo lo _______ inmediatamente.*",
        options: [
          "se burlaría / defendería",
          "se burla / defendería",
          "se burlará / defendería",
          "se burlara / defendería",
        ],
        answerIndex: 3,
        difficulty: "challenge",
        guideRef: "friends-and-peer-pressure",
        strategy: "Pair si + imperfect subjunctive (se burlara) with conditional (defendería)",
        hints: [
          "In a hypothetical 'If someone were to mock…, I would defend him' sentence, NEVER put conditional (*se burlaría*) or future (*se burlará*) right after *si*!",
          "Build the **imperfect subjunctive** from 3rd-person plural preterite *se burlaron* → drop *-ron* and add **-ra**!",
        ],
        explanation:
          "**se burlara / defendería** follows the exact Type-2 hypothetical *si*-clause architecture (*si* + imperfect subjunctive, conditional). Writing *si se burlaría* or *si se burlará* after *si* is one of the most frequent Grade-9 grammar errors.",
      },
      {
        id: "personal-life-relationships-m6-q20",
        kind: "mcq",
        question:
          "Read this candidate's sentence from Paper 2 Q7: *«La persona **a quien** más admiro es mi tía Sofía porque, aunque su familia **era** humilde, **fundó** una asociación y ahora **sueño con** seguir su buen ejemplo.»* Which combination of high-scoring grammatical features does this single sentence demonstrate?",
        options: [
          "Passive voice, pluperfect tense, informal imperative, and direct object pronouns.",
          "Personal a + relative quien, Imperfect vs Preterite contrast, soñar con + infinitive, and apocopated buen.",
          "Present continuous, future perfect, negative commands, and comparative superlatives.",
          "Imperfect subjunctive, Type-2 conditional si-clause, passive se, and possessive pronouns.",
        ],
        answerIndex: 1,
        difficulty: "challenge",
        guideRef: "role-models",
        strategy: "Identify exact grammar components: a quien, era vs fundó, sueño con, buen ejemplo",
        hints: [
          "Spot each bolded feature in turn: *a quien* (personal *a* + human relative), *era* vs *fundó* (two past tenses!), *sueño con seguir*, and *buen ejemplo*.",
          "Eliminate any option listing tenses or structures that never appear in the sentence (like passive voice or imperfect subjunctive).",
        ],
        explanation:
          "**Personal a + relative quien, Imperfect vs Preterite contrast, soñar con + infinitive, and apocopated buen** accurately inventories every Grade-9 feature in the sentence. A common student mistake when analysing grammar is confusing *era* (Imperfect indicative) with the imperfect subjunctive or pluperfect.",
      },
    ],
  },
];
