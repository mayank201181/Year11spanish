import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  {
    id: "social-fitness-health-m1",
    title: "Area E MCQ Paper 1 — Diet, Health & Addictions",
    questions: [
      {
        id: "social-fitness-health-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "healthy-living-and-diet",
        question: "Which phrase correctly means **'to follow a balanced diet'** in Spanish?",
        options: [
          "seguir una dieta equilibrada",
          "llevar una comida basura",
          "hacer una grasa saturada",
          "tomar un estilo sedentario",
        ],
        answerIndex: 0,
        hints: [
          "Look for the noun *la dieta* paired with an adjective meaning 'balanced'.",
          "*Equilibrada* comes from *el equilibrio* (balance).",
        ],
        explanation:
          "**Seguir una dieta equilibrada** (or *llevar una dieta sana*) means 'to follow a balanced diet'; *la comida basura* means 'junk food' and *sedentario* means 'inactive'.",
      },
      {
        id: "social-fitness-health-m1-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "healthy-living-and-diet",
        question:
          "Complete the sentence accurately: *Para _______ en forma, voy al polideportivo tres veces por semana.*",
        options: ["manteniendo", "mantenerme", "me mantengo", "mantuve"],
        answerIndex: 1,
        hints: [
          "Look at the word right before the gap: *para* is a preposition ('in order to').",
          "After any preposition in Spanish, use the infinitive with the *yo* reflexive pronoun attached to the end.",
        ],
        explanation:
          "After the preposition **para**, Spanish strictly requires the **infinitive** (*mantener*) with the reflexive pronoun matching *voy* (*yo → me*) attached: **mantenerme**. *Manteniendo* is an English-interference gerund error.",
      },
      {
        id: "social-fitness-health-m1-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "healthy-living-and-diet",
        question:
          "Choose the grammatically accurate sentence to express **'Instead of eating fast food, I prefer homemade food.'**",
        options: [
          "En vez de comiendo comida rápida, prefiero la comida casera.",
          "En vez de como comida rápida, prefiero la comida casera.",
          "En vez de comer comida rápida, prefiero la comida casera.",
          "Por comer comida rápida, prefiero la comida casera.",
        ],
        answerIndex: 2,
        hints: [
          "*En vez de* ('instead of') ends in the preposition *de*.",
          "What verb form must always follow a Spanish preposition?",
        ],
        explanation:
          "**En vez de comer...** is right because prepositional phrases ending in *de* (*en vez de, antes de, después de*) always take the **infinitive** (*comer*), never the gerund (*comiendo*) or a conjugated verb (*como*).",
      },
      {
        id: "social-fitness-health-m1-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "healthy-living-and-diet",
        question: "Which quantifier + noun pair uses **100% accurate gender and number agreement**?",
        options: [
          "muchos azúcar",
          "demasiadas azúcar",
          "demasiado azúcar",
          "las azúcares saturadas",
        ],
        answerIndex: 2,
        hints: [
          "*Azúcar* here is uncountable singular — eliminate plural quantifiers (*muchos, demasiadas, las*).",
          "Match singular masculine quantifier *demasiado* to singular *azúcar*.",
        ],
        explanation:
          "**Demasiado azúcar** is accurate because uncountable singular *azúcar* cannot take plural determiners (*muchos*, *demasiadas*, *las*).",
      },
      {
        id: "social-fitness-health-m1-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "healthy-living-and-diet",
        question:
          "Complete the sentence: *A mi hermana menor le encanta _______ verduras frescas, pero evita _______ bebidas azucaradas.*",
        options: [
          "comiendo … bebiendo",
          "come … bebe",
          "comer … bebiendo",
          "comer … beber",
        ],
        answerIndex: 3,
        hints: [
          "Both *encantar* ('to love doing') and *evitar* ('to avoid doing') take a non-finite verb in Spanish.",
          "Unlike English ('loves eating / avoids drinking'), Spanish never uses the gerund as the object of *encantar* or *evitar*.",
        ],
        explanation:
          "Both *encantar* and *evitar* must be followed by the **infinitive**: **comer … beber**. Spanish never uses *-ndo* as a verbal noun.",
      },
      {
        id: "social-fitness-health-m1-q06",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "smoking-alcohol-stress",
        question:
          "At the pharmacy you want to say **'My throat hurts.'** Which Spanish sentence is accurate?",
        options: [
          "Me duele la garganta.",
          "Me duelen la garganta.",
          "Yo duelo mi garganta.",
          "Me duele mi garganta.",
        ],
        answerIndex: 0,
        hints: [
          "*La garganta* is singular, so pick the 3rd person singular form of *doler (o→ue)*.",
          "With body parts and *me/te/le*, Spanish uses the definite article (*la*), not the possessive *mi*.",
        ],
        explanation:
          "**Me duele la garganta** matches singular *duele* to singular *la garganta* and uses the definite article *la* rather than redundant *mi*.",
      },
      {
        id: "social-fitness-health-m1-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "smoking-alcohol-stress",
        question:
          "Complete the gap accurately: *Después de correr el maratón, a nosotros nos _______ muchísimo las piernas.*",
        options: ["duele", "duelen", "dolemos", "dueles"],
        answerIndex: 1,
        hints: [
          "With reverse verb *doler*, ignore *nosotros* when choosing the verb ending — *nos* already represents 'us'!",
          "Look to the right of the gap: *las piernas* is 3rd person plural.",
        ],
        explanation:
          "*Doler* agrees with the body part that hurts (*las piernas*, plural), NOT with *nosotros*. Therefore 3rd person plural **duelen** (*nos duelen las piernas*) is required; *dolemos* would mean 'we cause pain'!",
      },
      {
        id: "social-fitness-health-m1-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "smoking-alcohol-stress",
        question:
          "How do you say **'My uncle quit smoking two years ago'** in idiomatic Spanish?",
        options: [
          "Mi tío paró fumando hace dos años.",
          "Mi tío dejó fumando dos años atrás.",
          "Mi tío dejó de fumar hace dos años.",
          "Mi tío salió de fumar por dos años.",
        ],
        answerIndex: 2,
        hints: [
          "Which verbal idiom with *de* + infinitive means 'to stop / quit a habit'?",
          "For 'two years ago' with a preterite verb, Spanish uses *hace + time*.",
        ],
        explanation:
          "**Dejar de + infinitive** means 'to quit / stop doing something' (*dejó de fumar*), and *hace dos años* with the preterite means 'two years ago'.",
      },
      {
        id: "social-fitness-health-m1-q09",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "smoking-alcohol-stress",
        question:
          "Read the warning on a health poster: *«El tabaco es muy perjudicial para los pulmones y crea una fuerte adicción.»* What does **perjudicial** mean?",
        options: ["beneficial", "expensive", "illegal", "harmful"],
        answerIndex: 3,
        hints: [
          "Read the context: tobacco affects *los pulmones* (lungs) and creates *una fuerte adicción*.",
          "Think of English 'prejudicial / damaging' — *perjudicial para la salud* is the classic Area E phrase.",
        ],
        explanation:
          "**Perjudicial** means **harmful / damaging** (*ser perjudicial para la salud* = to be harmful to health). *Beneficioso* is its antonym.",
      },
      {
        id: "social-fitness-health-m1-q10",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "smoking-alcohol-stress",
        question:
          "Complete the doctor's Grade-9 advice: *Para aliviar el estrés escolar, te aconsejo que _______ al menos ocho horas y no _______ bebidas energéticas.*",
        options: [
          "duermas … tomes",
          "duermes … tomas",
          "dormir … tomar",
          "durmiendo … tomando",
        ],
        answerIndex: 0,
        hints: [
          "*Te aconsejo que...* ('I advise you that...') is a WEIRDO recommendation trigger with a change of subject (*yo → tú*).",
          "Choose the *tú* present subjunctive forms of *dormir (o→ue)* and *tomar*.",
        ],
        explanation:
          "After **te aconsejo que**, Spanish requires the **present subjunctive**: *dormir → duermas* (*o→ue* boot + opposite ending *-as*) and *tomar → tomes* (*-ar* opposite ending *-es*).",
      },
      {
        id: "social-fitness-health-m1-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sports-and-events",
        question:
          "Which sentence uses **jugar**, **hacer** and **tocar** with 100% accuracy?",
        options: [
          "Juego la natación, hago la flauta y toco al rugby.",
          "Hago natación, toco la flauta y juego al rugby.",
          "Toco natación, juego la flauta y hago al rugby.",
          "Juego a la natación, toco al rugby y hago la flauta.",
        ],
        answerIndex: 1,
        hints: [
          "Recall B-A-M: Ball/team game → *jugar a*; solo fitness Activity → *hacer*; Musical instrument → *tocar*.",
          "Check *a + el = al* before masculine *el rugby*.",
        ],
        explanation:
          "**Hago natación** (non-ball sport → *hacer*), **toco la flauta** (musical instrument → *tocar*), and **juego al rugby** (ball sport → *jugar a + el*). Mixing these up is a frequent English-interference error.",
      },
      {
        id: "social-fitness-health-m1-q12",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "cinema-music-reading",
        question: "What does **la banda sonora** mean in a cinema review?",
        options: [
          "the box office",
          "the special effects",
          "the soundtrack",
          "the plot twist",
        ],
        answerIndex: 2,
        hints: [
          "Connect *sonora* with *el sonido* (sound).",
          "*Los efectos especiales* = special effects; *la trama* = the plot.",
        ],
        explanation:
          "**La banda sonora** means **the soundtrack** of a film; *la taquilla* is the box office, *los efectos especiales* are special effects, and *la trama* is the plot.",
      },
      {
        id: "social-fitness-health-m1-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "eating-out-and-complaints",
        question:
          "At the end of dinner, how do you say **'My father asked for the bill'**?",
        options: [
          "Mi padre preguntó la cuenta.",
          "Mi padre pidió por la cuenta.",
          "Mi padre preguntó por la propina.",
          "Mi padre pidió la cuenta.",
        ],
        answerIndex: 3,
        hints: [
          "Requesting an item/object uses *pedir*, whereas *preguntar* is only for asking questions.",
          "Remember two traps: *pedir* shifts *e→i* in 3rd-person preterite (*pidió*), and NEVER takes *por*!",
        ],
        explanation:
          "**Mi padre pidió la cuenta** uses *pedir* (*e→i* preterite *pidió*) directly with no *por*. *Preguntar* means 'to enquire/ask a question', and *pedir por* is an Anglicism.",
      },
      {
        id: "social-fitness-health-m1-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "smoking-alcohol-stress",
        question:
          "Read Lucia's comment: *«Llevo seis meses sin probar una gota de alcohol y duermo mucho mejor.»* Which statement is TRUE?",
        options: [
          "Lucia has not drunk any alcohol for six months.",
          "Lucia started drinking alcohol six months ago.",
          "Lucia drinks alcohol once every six months.",
          "Lucia plans to give up alcohol in six months' time.",
        ],
        answerIndex: 0,
        hints: [
          "Look closely at the negative duration pattern: *llevar + [time] + **sin** + infinitive*.",
          "*Sin probar* means 'without tasting/trying'.",
        ],
        explanation:
          "**Llevar + time + sin + infinitive** means 'to have NOT done something for [time]': Lucia has gone six months without touching a drop of alcohol.",
      },
      {
        id: "social-fitness-health-m1-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "healthy-living-and-diet",
        question:
          "Which sentence accurately translates **'Before going to bed, my parents avoid drinking coffee'**?",
        options: [
          "Antes de acostarse, mis padres evitan bebiendo café.",
          "Antes de acostarse, mis padres evitan beber café.",
          "Antes de se acuestan, mis padres evitan beber café.",
          "Antes de acostarme, mis padres evitan beber café.",
        ],
        answerIndex: 1,
        hints: [
          "Check the reflexive pronoun on *acostarse* for *mis padres* (*ellos → se*), attached to the infinitive after *antes de*.",
          "Check the verb after *evitan*: infinitive (*beber*) or gerund (*bebiendo*)?",
        ],
        explanation:
          "**Antes de acostarse, mis padres evitan beber café** matches the 3rd-person reflexive pronoun *se* to *mis padres* on the infinitive *acostarse*, and follows *evitan* with the infinitive *beber*.",
      },
      {
        id: "social-fitness-health-m1-q16",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "healthy-living-and-diet",
        question:
          "Read Diego's confession about his weekday routine: *«Entre semana me acuesto muy tarde pegado a la pantalla y por la mañana casi siempre me salto el desayuno.»* Which TWO unhealthy habits does Diego admit to?",
        options: [
          "Eating too much junk food and drinking sugary soft drinks",
          "Skipping dinner every evening and avoiding all outdoor sport",
          "Sleeping over ten hours a day and snacking on salty crisps",
          "Going to bed late glued to a screen and skipping breakfast",
        ],
        answerIndex: 3,
        hints: [
          "*Pegado a la pantalla* literally means 'glued to the screen'.",
          "*Saltarse una comida* means 'to skip a meal' (*el desayuno* = breakfast).",
        ],
        explanation:
          "**Me acuesto muy tarde pegado a la pantalla** means going to bed late glued to a screen, and **me salto el desayuno** means skipping breakfast. A common reading trap is confusing *el desayuno* (breakfast) with *la cena* (dinner) or assuming *saltarse* means 'jumping' literally.",
      },
      {
        id: "social-fitness-health-m1-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "healthy-living-and-diet",
        question:
          "Choose the nutrition advice where **ALL** articles and quantifiers agree accurately with their Spanish nouns:",
        options: [
          "Debemos reducir la sal y evitar demasiadas grasas saturadas en la dieta.",
          "Debemos reducir el sal y evitar demasiados grasas saturadas en la dieta.",
          "Debemos reducir la sal y evitar demasiado grasas saturadas en la dieta.",
          "Debemos reducir los sal y evitar demasiada grasas saturadas en la dieta.",
        ],
        answerIndex: 0,
        hints: [
          "Check the gender of *la sal* (feminine singular) and *las grasas* (feminine plural).",
          "Quantifiers like *demasiado/a/os/as* must match BOTH gender and number before a noun.",
        ],
        explanation:
          "**La sal** is feminine singular and **las grasas saturadas** is feminine plural, so **demasiadas grasas saturadas** is required. Students often misremember *sal* as masculine (*el sal*) by analogy with *el azúcar*, or leave *demasiado* invariable before a plural noun.",
      },
      {
        id: "social-fitness-health-m1-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "smoking-alcohol-stress",
        question:
          "At a Spanish health centre, Sofía wants to say **'I have a cough and I feel dizzy.'** Which sentence is grammatically accurate?",
        options: [
          "Estoy tos y tengo mareada.",
          "Tengo tos y soy mareada.",
          "Tengo tos y estoy mareada.",
          "Hago tos y estoy mareado.",
        ],
        answerIndex: 2,
        hints: [
          "In Spanish, *tos* ('cough') and *fiebre* ('fever') pair with **tener**, not *estar* or *hacer*.",
          "Temporary physical states like *mareada* ('dizzy') take **estar** and agree with feminine Sofía.",
        ],
        explanation:
          "**Tengo tos y estoy mareada** pairs the noun *tos* with **tener** and the temporary physical state *mareada* with **estar** (agreeing with feminine Sofía). The classic trap is using *ser* (*soy mareada*) for a temporary illness state or swapping *tener* and *estar*.",
      },
      {
        id: "social-fitness-health-m1-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "smoking-alcohol-stress",
        question:
          "Complete the patient's consultation accurately: *«Doctor, desde anoche me _______ mucho _______ y apenas puedo comer.»* ('it hurts me a lot to swallow')",
        options: [
          "duelen … tragando",
          "duele … tragando",
          "duelen … tragar",
          "duele … tragar",
        ],
        answerIndex: 3,
        hints: [
          "When *doler* is followed by an action ('to swallow'), Spanish uses the **infinitive**, never the gerund (*-ando*).",
          "An infinitive acting as the subject of *doler* or *gustar* ALWAYS takes the 3rd-person singular verb.",
        ],
        explanation:
          "**Duele … tragar** uses singular **duele** because the infinitive **tragar** ('to swallow') is grammatically singular, and Spanish never uses a gerund (*tragando*) as the subject of *doler*. Many learners mistakenly pick *duelen* or translate English 'swallowing' as *tragando*.",
      },
      {
        id: "social-fitness-health-m1-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "healthy-living-and-diet",
        question:
          "Which sentence accurately says **'After training, we drink two litres of water without getting stressed'**?",
        options: [
          "Después de entrenando, bebemos dos litros de agua sin estresarnos.",
          "Después de entrenar, bebemos dos litros de agua sin estresarnos.",
          "Después de entrenar, bebemos dos litros de agua sin estresarse.",
          "Después de entrenamos, bebemos dos litros de agua sin nos estresamos.",
        ],
        answerIndex: 1,
        hints: [
          "Both *después de* and *sin* are prepositions, so both MUST be followed by an infinitive.",
          "Match the reflexive pronoun attached to *estresarse* to the subject of *bebemos* (*nosotros*).",
        ],
        explanation:
          "**Después de entrenar, bebemos dos litros de agua sin estresarnos** keeps the infinitive after both prepositions (*después de entrenar*, *sin estresar-*) and matches the attached reflexive pronoun **-nos** to *nosotros*. A frequent Grade-9 trap is leaving the dictionary ending *-se* (*sin estresarse*) when the subject is *nosotros*.",
      },
    ],
  },
  {
    id: "social-fitness-health-m2",
    title: "Area E MCQ Paper 2 — Sports, Duration & Cultural Reviews",
    questions: [
      {
        id: "social-fitness-health-m2-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "sports-and-events",
        question:
          "Complete the sentence with the accurate present-tense form of **jugar**: *Mis primos y yo _______ al voleibol en la playa los sábados.*",
        options: ["juegamos", "jugamos", "jugemos", "juegan"],
        answerIndex: 1,
        hints: [
          "*Mis primos y yo* = *nosotros* ('we').",
          "Remember boot verbs (*jugar: u→ue*) do NOT stem-change outside the boot in *nosotros* or *vosotros*!",
        ],
        explanation:
          "**Jugamos** is the *nosotros* present indicative of *jugar*. Stem-changing verbs keep their regular stem vowel (*u*) in *nosotros* (*jugamos*, never *juegamos*), while *-emos* belongs to the subjunctive (*juguemos*).",
      },
      {
        id: "social-fitness-health-m2-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sports-and-events",
        question:
          "Which sentence expresses **'I have been swimming for eight years'** (and I still swim now) in natural Grade-9 Spanish?",
        options: [
          "He estado nadar por ocho años.",
          "Nadé desde hace ocho años.",
          "Llevo ocho años haciendo natación.",
          "Llevo ocho años hacer natación.",
        ],
        answerIndex: 2,
        hints: [
          "The most idiomatic structure is built on *llevar*, not on *haber estado*.",
          "Check the exact formula after *llevar + time*: does it take an infinitive or a gerund (*-ando / -iendo*)?",
        ],
        explanation:
          "**Llevo ocho años haciendo natación** uses **llevar (present) + time + gerund** accurately. *Nadé* is preterite (clashing with *desde hace*), and *he estado nadar* wrongly puts an infinitive after *estar*.",
      },
      {
        id: "social-fitness-health-m2-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sports-and-events",
        question:
          "Choose the exact equivalent of *«Lleva tres años tocando el violín»* using **desde hace**:",
        options: [
          "Tocó el violín desde hace tres años.",
          "Ha tocado el violín por tres años.",
          "Tocando el violín desde hace tres años.",
          "Toca el violín desde hace tres años.",
        ],
        answerIndex: 3,
        hints: [
          "*Lleva* is 3rd person singular present (*él / ella*).",
          "Pair **desde hace + time** with the **present indicative** of *tocar*.",
        ],
        explanation:
          "**Toca el violín desde hace tres años** pairs the 3rd-person singular **present tense** (*toca*) with **desde hace tres años** to express an action continuing into the present.",
      },
      {
        id: "social-fitness-health-m2-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sports-and-events",
        question:
          "Complete the Paper 2 Q8 preterite gap: *El sábado pasado yo _______ (jugar) en la final del campeonato regional.*",
        options: ["jugué", "jugé", "jugó", "juguaste"],
        answerIndex: 0,
        hints: [
          "Look at the subject *yo* + time marker *el sábado pasado* (preterite).",
          "Verbs ending in *-gar* change *g → gu* before *-é* in the *yo* preterite to keep the hard 'g' sound!",
        ],
        explanation:
          "**Jugué** applies the mandatory *-gar → -gué* spelling shift in the *yo* preterite (with the acute accent on *-é*). *Jugé* would change the pronunciation of *g* to a throat 'j' sound!",
      },
      {
        id: "social-fitness-health-m2-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sports-and-events",
        question:
          "In a reading passage on the Olympics you see: *«El atleta español batió el récord mundial tras lesionarse el invierno anterior.»* What happened to the athlete?",
        options: [
          "He missed the tournament because of a current injury.",
          "He broke the world record after getting injured the previous winter.",
          "He failed a doping test despite winning a gold medal.",
          "He retired from athletics after losing his world record.",
        ],
        answerIndex: 1,
        hints: [
          "*Batir un récord* = to break/beat a record.",
          "*Tras + infinitive* = 'after -ing' (*lesionarse* = to get injured).",
        ],
        explanation:
          "*Batió el récord mundial* means **he broke the world record**, and *tras lesionarse el invierno anterior* means **after getting injured the previous winter**.",
      },
      {
        id: "social-fitness-health-m2-q06",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "cinema-music-reading",
        question:
          "Complete the plot summary naturally: *La última novela policíaca que leí _______ un robo misterioso en Madrid.*",
        options: ["es acerca", "habla sobre de", "trata de", "trata a"],
        answerIndex: 2,
        hints: [
          "Which two-word verb with *de* means 'is about' for films and books?",
          "Avoid literal *es acerca* or *trata a*.",
        ],
        explanation:
          "**Trata de** (*tratar de + noun*) is the idiomatic Spanish expression for 'is about' when describing the plot of a book, play or film.",
      },
      {
        id: "social-fitness-health-m2-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cinema-music-reading",
        question:
          "Read Álvaro's cinema review: *«Aunque los efectos especiales eran impresionantes, el final me pareció decepcionante y demasiado predecible.»* What is Álvaro's opinion?",
        options: [
          "Both the special effects and the ending were unforgettable.",
          "The special effects were poor, though the ending surprised him.",
          "He thought the ending was deceptive and confusing.",
          "The special effects were impressive, but the ending was disappointing and predictable.",
        ],
        answerIndex: 3,
        hints: [
          "Beware the false friend! *Decepcionante* comes from *la decepción* (disappointment), NOT English 'deceptive'.",
          "*Aunque* ('although') contrasts positive *impresionantes* with two criticisms.",
        ],
        explanation:
          "**Decepcionante** is a classic IGCSE false friend meaning **disappointing** (not 'deceptive' = *engañoso*), so Álvaro admired the special effects but found the ending disappointing and predictable.",
      },
      {
        id: "social-fitness-health-m2-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cinema-music-reading",
        question:
          "Which phrase has **100% accurate gender and number agreement**?",
        options: [
          "el protagonista carismático",
          "el protagonista carismática",
          "la protagonista carismático",
          "un novela conmovedor",
        ],
        answerIndex: 0,
        hints: [
          "Nouns ending in *-ista* or *protagonista* keep *-a* for both male and female, so the article (*el* vs *la*) and adjective must match the person's gender!",
          "Check *la novela* (feminine) → *una novela conmovedora*.",
        ],
        explanation:
          "**El protagonista carismático** matches masculine *el* with masculine adjective *carismático* (*protagonista* itself never changes to *-o*!). For a female lead, you write *la protagonista carismática*.",
      },
      {
        id: "social-fitness-health-m2-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cinema-music-reading",
        question:
          "Complete the preterite sentence accurately: *Anoche mis amigos y yo fuimos a un concierto en directo y yo _______ (tocar) la guitarra en el escenario.*",
        options: ["tocé", "toqué", "tocó", "toco"],
        answerIndex: 1,
        hints: [
          "*Anoche* ('last night') requires the preterite tense, and the subject is *yo*.",
          "Verbs ending in *-car* change *c → qu* before *-é*.",
        ],
        explanation:
          "**Toqué** is the *yo* preterite of *tocar*: *c → qu* preserves the hard 'k' sound before *-é* (*tocé* would sound like 'th'/'s').",
      },
      {
        id: "social-fitness-health-m2-q10",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "cinema-music-reading",
        question:
          "Which adjective best describes an emotional drama that moved the audience to tears?",
        options: ["asqueroso", "salado", "conmovedor", "sedentario"],
        answerIndex: 2,
        hints: [
          "Eliminate food/health words (*asqueroso* = disgusting, *salado* = salty, *sedentario* = inactive).",
          "*Conmover* means 'to move emotionally'.",
        ],
        explanation:
          "**Conmovedor** (fem. *conmovedora*) means **moving / touching**, an A*-level review adjective for emotional films and novels.",
      },
      {
        id: "social-fitness-health-m2-q11",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "sports-and-events",
        question:
          "Complete the past narrative: *_______ dos años jugando en el equipo juvenil cuando me _______ la rodilla.*",
        options: [
          "Llevo … lesionaba",
          "Llevé … lesionaba",
          "He llevado … lesiono",
          "Llevaba … lesioné",
        ],
        answerIndex: 3,
        hints: [
          "This is the past-tense version of *llevar + gerund*: 'I **had been** playing for two years when I **injured** my knee.'",
          "Ongoing background duration in the past = Imperfect (*llevaba*); sudden interrupting injury = Preterite (*me lesioné*).",
        ],
        explanation:
          "**Llevaba … lesioné** pairs the **Imperfect** (*llevaba dos años jugando* = 'had been playing for two years') with the interrupting **Preterite** event (*me lesioné* = 'I injured').",
      },
      {
        id: "social-fitness-health-m2-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cinema-music-reading",
        question:
          "Spot the ONLY accurate preterite form of **ver** in: *El domingo pasado mi hermana _______ un documental apasionante.*",
        options: ["vio", "vió", "veió", "viste"],
        answerIndex: 0,
        hints: [
          "*Mi hermana* is 3rd person singular (*ella*).",
          "Does RAE spelling put written accents on one-syllable preterite words like *vi, vio, di, dio, fui, fue*?",
        ],
        explanation:
          "**Vio** has **NO written accent** because it is a single syllable (*i + o* form a diphthong). Writing *vió* is an orthographic error in Spanish.",
      },
      {
        id: "social-fitness-health-m2-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "eating-out-and-complaints",
        question:
          "How do you say **'For main course I ordered roast fish'** in a restaurant narrative?",
        options: [
          "Por segundo plato pregunté el pescado asado.",
          "De segundo plato pedí el pescado asado.",
          "Para segundo plato pedí por el pescado asado.",
          "En segundo plato pregunté por el pescado asado.",
        ],
        answerIndex: 1,
        hints: [
          "Spanish uses the preposition **de** before courses (*de primer plato, de segundo plato, de postre*).",
          "Use *pedí* (no *por*!) for 'I ordered'.",
        ],
        explanation:
          "**De segundo plato pedí el pescado asado** uses idiomatic **de** for meal courses and **pedí** (1st-person preterite of *pedir*) for ordering.",
      },
      {
        id: "social-fitness-health-m2-q14",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "healthy-living-and-diet",
        question:
          "What does the leisure idiom **recargar las pilas** literally and idiomatically mean?",
        options: [
          "to waste electricity",
          "to buy new sports shoes",
          "to recharge one's batteries",
          "to download music onto a phone",
        ],
        answerIndex: 2,
        hints: [
          "*Las pilas* means 'batteries'.",
          "Students use it in Area E to explain why hobbies and sleep matter: *Hago deporte para desconectar y recargar las pilas*.",
        ],
        explanation:
          "**Recargar las pilas** means **to recharge one's batteries** — a top-scoring Area E idiom for relaxing and recovering from academic stress.",
      },
      {
        id: "social-fitness-health-m2-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "cinema-music-reading",
        question:
          "Complete the Paper 2 Q8 gap with the **preterite** of **leer**: *Durante las vacaciones de verano, mis hermanos _______ tres novelas históricas.*",
        options: ["leieron", "leyían", "leeron", "leyeron"],
        answerIndex: 3,
        hints: [
          "*Mis hermanos* is 3rd person plural (*ellos*) in the preterite.",
          "Between two vowels (*le + ieron*), unstressed *i* turns into **y**!",
        ],
        explanation:
          "**Leyeron** applies the mandatory *i → y* spelling rule in 3rd-person preterite of vowel-stem *-er/-ir* verbs (*leer → leyó, leyeron*; *oír → oyó, oyeron*).",
      },
      {
        id: "social-fitness-health-m2-q16",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "sports-and-events",
        question:
          "In a Spanish sports report you read: *«En el último minuto nuestra capitana marcó un gol decisivo y el equipo ganó el campeonato.»* What happened?",
        options: [
          "Their captain scored a decisive goal in the final minute and the team won the championship.",
          "Their captain broke a world record in the first minute and won an Olympic gold medal.",
          "Their captain got injured near the end and the team lost the local sports tournament.",
          "Their captain missed a late shot and the angry fans left the sports centre immediately.",
        ],
        answerIndex: 0,
        hints: [
          "*Marcar un gol* means 'to score a goal', and *ganar* means 'to win'.",
          "*El campeonato* is a close cognate of 'the championship'.",
        ],
        explanation:
          "**Marcó un gol decisivo** means she scored a decisive goal and **ganó el campeonato** means the team won the championship. Students sometimes confuse *marcar* with *perder* or misread *el último minuto* ('the final minute') as the start of the match.",
      },
      {
        id: "social-fitness-health-m2-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sports-and-events",
        question:
          "You want to ask a Spanish friend **'How long have you been doing athletics?'** Which question is grammatically accurate?",
        options: [
          "¿Por cuánto tiempo has estado hacer atletismo?",
          "¿Desde hace cuánto tiempo hiciste atletismo?",
          "¿Desde hace cuánto tiempo haces atletismo?",
          "¿Cuánto tiempo llevas hacer atletismo?",
        ],
        answerIndex: 2,
        hints: [
          "For an activity that started in the past and is still continuing now, Spanish uses the **present tense** with *desde hace*.",
          "Remember *llevar* takes a gerund (*haciendo*), never an infinitive (*hacer*), and *estar* is never followed by an infinitive (*has estado hacer*).",
        ],
        explanation:
          "**¿Desde hace cuánto tiempo haces atletismo?** pairs **desde hace cuánto tiempo** with the **present indicative** (*haces*) for an ongoing habit. Learners commonly put an infinitive after *estar* (*has estado hacer*) or clash preterite *hiciste* with *desde hace*.",
      },
      {
        id: "social-fitness-health-m2-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cinema-music-reading",
        question:
          "Read Elena's comment on evening routines: *«La lectura en papel me ayuda a desconectar de las pantallas antes de dormir.»* What is Elena referring to?",
        options: [
          "Attending an evening university lecture with printed notes",
          "Reading printed books on paper to switch off from screens",
          "Downloading free digital e-books onto a tablet before bed",
          "Writing a film review on paper instead of using a laptop",
        ],
        answerIndex: 1,
        hints: [
          "Watch out for the false friend: *la lectura* does NOT mean 'a lecture' (*la conferencia*)!",
          "Connect *la lectura* to the verb *leer* ('to read') and *en papel* ('in print / on paper').",
        ],
        explanation:
          "**La lectura** means **reading** (connected to *leer*), so *la lectura en papel* refers to reading printed books on paper to switch off from screens. The classic false-friend trap is translating *la lectura* as 'a lecture' (*la conferencia*).",
      },
      {
        id: "social-fitness-health-m2-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cinema-music-reading",
        question:
          "Read this theatre critic's verdict: *«La actriz joven interpretó el papel principal con una emoción increíble.»* What does **el papel principal** mean in this context?",
        options: [
          "the leading acting role",
          "the printed theatre ticket",
          "the handwritten stage script",
          "the front-page press review",
        ],
        answerIndex: 0,
        hints: [
          "Look at the verb *interpretó* ('performed / played') paired with *la actriz joven*.",
          "*El papel* has two key Area E meanings: 'paper' and a dramatic part played by an actor.",
        ],
        explanation:
          "Alongside *interpretar* and *actriz*, **el papel principal** means **the leading acting role** (whereas *leer en papel* means reading on paper). Candidates who only know the 'paper' meaning of *papel* get caught by distractors about printed tickets or handwritten scripts.",
      },
      {
        id: "social-fitness-health-m2-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "sports-and-events",
        question:
          "Complete the past sports biography: *Nadia _______ natación _______ cuatro años cuando participó en su primer torneo nacional.* ('had been swimming for four years when she competed...')",
        options: [
          "hizo … desde hace",
          "hace … desde hacía",
          "hacía … desde hace",
          "hacía … desde hacía",
        ],
        answerIndex: 3,
        hints: [
          "Check the time frame of the whole sentence: *participó* is in the past, so Nadia **had been** swimming before that moment.",
          "To shift *present + desde hace* into the past ('had been doing for...'), BOTH *hacer* and *hace* shift into the **imperfect**.",
        ],
        explanation:
          "**Hacía … desde hacía** shifts the entire ongoing duration formula into the **imperfect** (*hacía natación desde hacía cuatro años* = 'she had been swimming for four years') to anchor it before preterite *participó*. A very common Grade-9 error is leaving *desde hace* in the present tense (*hacía … desde hace*).",
      },
    ],
  },
  {
    id: "social-fitness-health-m3",
    title: "Area E MCQ Paper 3 — Eating Out, Complaints & Mixed Grade-9 Mastery",
    questions: [
      {
        id: "social-fitness-health-m3-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "eating-out-and-complaints",
        question:
          "You need a clean knife and napkin at a café in Valencia. Which vocabulary pair do you ask for?",
        options: [
          "una cuchara y la propina",
          "un cuchillo y una servilleta",
          "un tenedor y la cuenta",
          "un vaso y el postre",
        ],
        answerIndex: 1,
        hints: [
          "*El tenedor* = fork, *la cuchara* = spoon — so which word means 'knife'?",
          "*La servilleta* = napkin (*la cuenta* = bill, *la propina* = tip).",
        ],
        explanation:
          "**Un cuchillo y una servilleta** means **a knife and a napkin**.",
      },
      {
        id: "social-fitness-health-m3-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "eating-out-and-complaints",
        question:
          "Choose the accurate pair of verbs (*ser* vs *estar*) in: *Normalmente el gazpacho andaluz _______ frío, pero hoy mi sopa de pollo también _______ fría.*",
        options: [
          "está … es",
          "es … es",
          "es … está",
          "está … está",
        ],
        answerIndex: 2,
        hints: [
          "Gazpacho is a cold tomato soup **by definition/nature** → *ser* or *estar*?",
          "Chicken soup is supposed to be hot, so being cold today is an unwanted **temporary state** → *ser* or *estar*?",
        ],
        explanation:
          "**Es … está**: *el gazpacho **es** frío* describes an inherent characteristic of gazpacho (**ser**), whereas *mi sopa de pollo **está** fría* complains about its temporary temperature right now (**estar**).",
      },
      {
        id: "social-fitness-health-m3-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "eating-out-and-complaints",
        question:
          "What is the difference between *«El dueño del restaurante es muy rico»* and *«¡El postre está muy rico!»*?",
        options: [
          "Both sentences mean the food is expensive.",
          "The first means the owner is friendly; the second means the dessert is sweet.",
          "The first means the owner is famous; the second means the dessert is rich in fat.",
          "The first means the owner is wealthy; the second means the dessert tastes delicious.",
        ],
        answerIndex: 3,
        hints: [
          "*Rico* is a classic meaning-shifter between *ser* and *estar*.",
          "Think of *ser rico* (money/wealth) vs *¡Qué rico está!* at the dinner table.",
        ],
        explanation:
          "With **ser**, *rico* means **wealthy/rich** (*el dueño es muy rico*); with **estar**, *rico* means **tasty/delicious** (*el postre está muy rico*).",
      },
      {
        id: "social-fitness-health-m3-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "eating-out-and-complaints",
        question:
          "Complete the preterite sentence accurately: *Como soy alérgica a los mariscos, le _______ al camarero qué ingredientes llevaba la salsa y luego _______ la ensalada.*",
        options: [
          "pregunté … pedí",
          "pedí … pregunté",
          "pregunté … pedí por",
          "pedí por … pregunté",
        ],
        answerIndex: 0,
        hints: [
          "Clause 1 asks a **question** (*qué ingredientes llevaba...*) → *pedir* or *preguntar*?",
          "Clause 2 **orders** a dish (*la ensalada*) → *pedir* (with no *por*!).",
        ],
        explanation:
          "**Pregunté … pedí**: you **ask** a question about ingredients with *preguntar* (*le pregunté qué llevaba*), and **order** the salad with *pedir* (*pedí la ensalada*).",
      },
      {
        id: "social-fitness-health-m3-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "eating-out-and-complaints",
        question:
          "Complete the preterite 3rd-person plural gap: *Mis abuelos _______ (pedir) el menú del día porque incluía bebida y postre.*",
        options: ["pedieron", "pidieron", "pediron", "pidió"],
        answerIndex: 1,
        hints: [
          "*Mis abuelos* is 3rd person plural (*ellos*).",
          "*Pedir* is an *-ir* sandal verb in the preterite: *e → i* in the 3rd person singular and plural!",
        ],
        explanation:
          "**Pidieron** shows the mandatory *-ir* preterite sandal change *e → i* in 3rd person (*él pidió, ellos pidieron*, whereas *yo pedí / nosotros pedimos* keep *e*).",
      },
      {
        id: "social-fitness-health-m3-q06",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "eating-out-and-complaints",
        question:
          "In a speaking practice scene with a waiter (formal *usted*), which is the most polite and accurate way to complain that a glass is missing?",
        options: [
          "¡Oye, tú! Dame un vaso ahora mismo.",
          "Perdona, ¿me puedes traer un vaso?",
          "Perdone, falta un vaso; ¿me puede traer uno, por favor?",
          "Perdone, pregunta un vaso; ¿puedes traerme uno?",
        ],
        answerIndex: 2,
        hints: [
          "Check formal *usted* consistency across both verbs (*perdone* + *puede*, not informal *perdona / puedes*!).",
          "*Falta un vaso* = a glass is missing.",
        ],
        explanation:
          "**Perdone, falta un vaso; ¿me puede traer uno, por favor?** keeps formal *usted* consistently (*perdone … puede*) and uses *faltar* naturally.",
      },
      {
        id: "social-fitness-health-m3-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "smoking-alcohol-stress",
        question:
          "Complete the sentence with the correct verb forms: *A mis amigos les _______ mucho los deportes acuáticos, pero a mí me _______ más el ciclismo.*",
        options: [
          "gusta … gustan",
          "gustan … gustan",
          "gusta … gusta",
          "gustan … gusta",
        ],
        answerIndex: 3,
        hints: [
          "First gap: look right to *los deportes acuáticos* (plural).",
          "Second gap: look right to *el ciclismo* (singular).",
        ],
        explanation:
          "**Gustan … gusta**: *los deportes acuáticos* is plural (*les **gustan***), whereas *el ciclismo* is singular (*me **gusta***).",
      },
      {
        id: "social-fitness-health-m3-q08",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "eating-out-and-complaints",
        question:
          "Read this online restaurant review: *«Teníamos una reserva a las nueve, pero tardaron casi una hora en servirnos y el arroz estaba tan salado que no pudimos comerlo.»* Why was the reviewer unhappy?",
        options: [
          "Despite booking for 9:00, service took nearly an hour and the rice was too salty to eat.",
          "They had no reservation, so they waited an hour and were served cold rice.",
          "They arrived an hour late for their 9:00 booking and the restaurant had run out of rice.",
          "The waiter forgot their starter and overcharged them on the bill.",
        ],
        answerIndex: 0,
        hints: [
          "*Tardar [tiempo] en + infinitive* means 'to take [time] to do something'.",
          "*Tan salado que...* means 'so salty that...'.",
        ],
        explanation:
          "*Teníamos una reserva a las nueve* = they had a 9 o'clock booking; *tardaron casi una hora en servirnos* = they took nearly an hour to serve us; *el arroz estaba tan salado que no pudimos comerlo* = the rice was so salty we couldn't eat it.",
      },
      {
        id: "social-fitness-health-m3-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "healthy-living-and-diet",
        question:
          "Complete the habit verb (**soler**, present tense): *Entre semana yo _______ acostarme antes de las diez y media para rendir bien en clase.*",
        options: ["solo", "suelo", "solío", "suele"],
        answerIndex: 1,
        hints: [
          "*Soler* ('to usually do') is an *o → ue* stem-changing *-er* verb in the present tense.",
          "Do NOT confuse *suelo* ('I usually...') with the adjective/adverb *solo* ('alone / only')!",
        ],
        explanation:
          "**Suelo** is the *yo* present indicative of *soler (o→ue)*: *suelo acostarme* = 'I usually go to bed'. Writing *solo* is a classic stem-change slip!",
      },
      {
        id: "social-fitness-health-m3-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sports-and-events",
        question:
          "Which preposition completes *«Los Juegos Olímpicos sirven _______ fomentar el espíritu deportivo entre países»*?",
        options: ["por", "en", "para", "con"],
        answerIndex: 2,
        hints: [
          "The phrase expresses **purpose / goal** ('serve in order to promote...').",
          "*Servir para + infinitive* = to be useful for / serve to.",
        ],
        explanation:
          "**Para** expresses purpose or intended function (**servir para + infinitive** = 'to serve to / be used for promoting').",
      },
      {
        id: "social-fitness-health-m3-q11",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "smoking-alcohol-stress",
        question:
          "Complete the past pharmacy narrative accurately: *Ayer no fui al instituto porque tenía fiebre y me _______ muchísimo los oídos.*",
        options: ["dolió", "duele", "dolían", "dolieronse"],
        answerIndex: 2,
        hints: [
          "Check the time frame (*ayer … tenía fiebre* = ongoing background symptom in the past) AND the number of *los oídos* (plural!).",
          "Pick the 3rd-person plural **imperfect** of *doler*.",
        ],
        explanation:
          "**Dolían** matches BOTH the ongoing past symptom time frame (*tenía fiebre* → imperfect) and the plural grammatical subject *los oídos* (*me dolían los oídos*).",
      },
      {
        id: "social-fitness-health-m3-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cinema-music-reading",
        question:
          "Read Clara's podcast quote: *«Prefiero ir a conciertos en directo antes que escuchar música con auriculares, porque el ambiente vale mucho la pena.»* Why does Clara prefer live concerts?",
        options: [
          "Headphones hurt her ears after an hour.",
          "Live concert tickets are cheaper than streaming subscriptions.",
          "Her favourite band never releases recorded songs.",
          "The live atmosphere is really worth it.",
        ],
        answerIndex: 3,
        hints: [
          "*El ambiente* means 'the atmosphere' (NOT 'the environment' = *el medio ambiente*!).",
          "*Valer la pena* means 'to be worth it'.",
        ],
        explanation:
          "**El ambiente vale mucho la pena** means **the atmosphere is really worth it** — watch out for the classic partial false friend *el ambiente* (atmosphere/vibe) vs *el medio ambiente* (natural environment)!",
      },
      {
        id: "social-fitness-health-m3-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "healthy-living-and-diet",
        question:
          "Which Grade-9 conditional sentence has **100% accurate grammar** for an Area E essay?",
        options: [
          "Si tendría más tiempo libre, haría artes marciales y cocinaría platos más sanos.",
          "Si tuviera más tiempo libre, haría artes marciales y cocinaría platos más sanos.",
          "Si tenga más tiempo libre, haría artes marciales y cocinaría platos más sanos.",
          "Si tuviera más tiempo libre, hice artes marciales y cociné platos más sanos.",
        ],
        answerIndex: 1,
        hints: [
          "Recall the golden *si*-clause law: NEVER put conditional (*tendría*) or present subjunctive (*tenga*) right after *si*!",
          "Pair *Si + imperfect subjunctive (-ra)* with *conditional (-ía)*.",
        ],
        explanation:
          "**Si tuviera más tiempo libre, haría… y cocinaría…** follows the classic Grade-9 hypothetical formula (*Si + imperfect subjunctive → conditional*).",
      },
      {
        id: "social-fitness-health-m3-q14",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "smoking-alcohol-stress",
        question:
          "Which Spanish verb specifically means **'to get drunk'**?",
        options: [
          "emborracharse",
          "entrenarse",
          "equivocarse",
          "enamorarse",
        ],
        answerIndex: 0,
        hints: [
          "Connect it to the adjective *borracho/a* (drunk).",
          "*Equivocarse* = to make a mistake; *enamorarse* = to fall in love.",
        ],
        explanation:
          "**Emborracharse** means **to get drunk**; *equivocarse* means 'to make a mistake' and *enamorarse* means 'to fall in love'.",
      },
      {
        id: "social-fitness-health-m3-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "eating-out-and-complaints",
        question:
          "Choose the sentence that combines **acabar de + infinitive** accurately in a restaurant setting:",
        options: [
          "El camarero acaba trayendo el primer plato.",
          "Acabamos de pedir la cuenta porque tenemos prisa.",
          "Acabo pedir el menú del día sin pan.",
          "Ellos acaban de pidieron dos postres caseros.",
        ],
        answerIndex: 1,
        hints: [
          "The idiom meaning 'to have just done something' requires THREE parts: conjugated *acabar* + **de** + **infinitive**.",
          "Check that *de* is present and followed by *pedir* (not *pidieron* or *trayendo*).",
        ],
        explanation:
          "**Acabamos de pedir la cuenta** ('We have just asked for the bill') follows **acabar (present) + de + infinitive** cleanly.",
      },
      {
        id: "social-fitness-health-m3-q16",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "eating-out-and-complaints",
        question:
          "At a grill restaurant in Madrid, you tell the waiter: *«Perdone, pero la carne está cruda.»* What is wrong with the meat?",
        options: [
          "It is completely overcooked and burnt.",
          "It is far too spicy for you to eat.",
          "It is excessively salty and lukewarm.",
          "It is raw and undercooked inside.",
        ],
        answerIndex: 3,
        hints: [
          "*Crudo/a* is the exact opposite of *demasiado hecho/a* ('overcooked').",
          "Connect *cruda* to English 'crude / uncooked'.",
        ],
        explanation:
          "**Está cruda** means the meat is **raw / undercooked** (using *estar* for its temporary cooked state). Students often confuse *cruda* with *demasiado hecha* (overcooked) or *picante* (spicy).",
      },
      {
        id: "social-fitness-health-m3-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "eating-out-and-complaints",
        question:
          "At the end of an enjoyable dinner in Bilbao, your parents say: *«Como el servicio fue excelente, vamos a dejar una buena _______ además de pagar la cuenta.»* Which noun completes the sentence?",
        options: ["propina", "carta", "servilleta", "cuchara"],
        answerIndex: 0,
        hints: [
          "They are leaving something extra **in addition to** paying the bill (*la cuenta*) because the service was excellent.",
          "Eliminate *la carta* (menu), *la servilleta* (napkin), and *la cuchara* (spoon).",
        ],
        explanation:
          "**Una propina** means **a tip / gratuity** (*dejar una propina* = to leave a tip). A common Area E vocabulary trap is mixing up *la cuenta* (the bill), *la carta* (the menu), and *la propina* (the tip).",
      },
      {
        id: "social-fitness-health-m3-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "eating-out-and-complaints",
        question:
          "Read this restaurant sign in Seville: *«Menú del día (lunes a viernes, 13:30–16:00): primer plato, segundo plato, pan, bebida y postre casero o café por 14 euros.»* Which statement is TRUE?",
        options: [
          "The set menu is served only at weekends for late evening dinners.",
          "Bread and drinks are charged separately on top of the 14 euros.",
          "On weekdays at lunchtime, two courses, bread, a drink, and dessert or coffee are included.",
          "Diners have to pick either a starter or a main course, but never both.",
        ],
        answerIndex: 2,
        hints: [
          "Check *lunes a viernes* (Monday to Friday) and the hours *13:30–16:00* (Spanish lunchtime).",
          "Check the list: *primer plato, segundo plato, pan, bebida y postre casero o café*.",
        ],
        explanation:
          "**El menú del día** runs Monday to Friday at lunchtime (13:30–16:00) and includes starter, main course, bread, drink, and homemade dessert or coffee for one fixed price. Students sometimes misread *lunes a viernes* as weekends or overlook that *pan* and *bebida* are already included.",
      },
      {
        id: "social-fitness-health-m3-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "eating-out-and-complaints",
        question:
          "Spot the sentence that uses **esta** ('this') and **está** ('is') with **100% accurate accents**:",
        options: [
          "Está tortilla española esta riquísima hoy.",
          "Esta tortilla española esta riquísima hoy.",
          "Está tortilla española está riquísima hoy.",
          "Esta tortilla española está riquísima hoy.",
        ],
        answerIndex: 3,
        hints: [
          "The feminine demonstrative adjective *esta* ('this') NEVER carries a written accent.",
          "The 3rd-person singular present tense of *estar* (**está**) ALWAYS carries an acute accent on the final **-á**.",
        ],
        explanation:
          "**Esta tortilla española está riquísima hoy** puts NO accent on demonstrative **esta** ('this') and puts the mandatory acute accent on verb **está** ('is'). Dropping the accent on *está* in Paper 2 Q8 turns the verb 'is' into 'this' and loses the grammar mark.",
      },
      {
        id: "social-fitness-health-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "eating-out-and-complaints",
        question:
          "Complete the restaurant narrative using the **preterite** of **pedir** in all three gaps: *Ayer mis padres y yo _______ el menú del día; mi madre _______ merluza y yo _______ pollo asado.*",
        options: [
          "pedimos … pidió … pedí",
          "pidimos … pidió … pidí",
          "pedimos … pedió … pedí",
          "pidieron … pidió … pedí",
        ],
        answerIndex: 0,
        hints: [
          "*Pedir* is an *-ir* sandal verb in the preterite: the *e → i* stem change happens ONLY in 3rd person (*él/ella/usted* and *ellos/ellas/ustedes*).",
          "Keep the regular *e* stem for *yo* (*pedí*) and *nosotros* (*pedimos*)!",
        ],
        explanation:
          "**Pedimos … pidió … pedí** follows the exact *-ir* preterite sandal pattern: *nosotros* (**pedimos**) and *yo* (**pedí**) keep *e*, while 3rd-person singular *mi madre* shifts *e → i* (**pidió**). Students often over-apply the stem change (*pidimos / pidí*) or forget it in 3rd person (*pedió*).",
      },
    ],
  },
  {
    id: "social-fitness-health-m4",
    title: "Area E MCQ Paper 4 — Healthy Living, Listening Traps & Grammar Precision",
    questions: [
      {
        id: "social-fitness-health-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "healthy-living-and-diet",
        question:
          "Read this slogan from a Spanish health campaign: *«Caminar media hora diaria es un hábito muy sano para cualquier edad.»* What does **sano** mean here?",
        options: [
          "sane and calm",
          "expensive and rare",
          "healthy and wholesome",
          "tiring and stressful",
        ],
        answerIndex: 2,
        hints: [
          "Watch out for a classic Area E false friend — *sano* does NOT mean English 'sane' (*cuerdo*).",
          "Think of *llevar una vida sana* ('to lead a ... life').",
        ],
        explanation:
          "**Sano** means **healthy / wholesome** (*un hábito muy sano* = a very healthy habit). Translating *sano* as 'sane' (*cuerdo*) is a classic Edexcel false-friend trap.",
      },
      {
        id: "social-fitness-health-m4-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "healthy-living-and-diet",
        question:
          "According to a leaflet on the Mediterranean diet, *«conviene comer legumbres tres veces por semana y cocinar con aceite de oliva.»* What are **las legumbres**?",
        options: [
          "pulses such as beans and lentils",
          "dairy products such as cheese and milk",
          "salty processed crisps and snacks",
          "sugary fizzy drinks and energy shots",
        ],
        answerIndex: 0,
        hints: [
          "*Las legumbres* are a cornerstone of Spain's Mediterranean diet alongside fresh vegetables and olive oil.",
          "Do NOT confuse Spanish *las legumbres* with French *les légumes* ('vegetables' = *las verduras* in Spanish) — in Spanish it refers specifically to pulses!",
        ],
        explanation:
          "**Las legumbres** means **pulses (beans, lentils, chickpeas)** — a staple of *la dieta mediterránea* alongside *el aceite de oliva*. Students often confuse *las legumbres* with dairy products (*los productos lácteos*) or general snacks.",
      },
      {
        id: "social-fitness-health-m4-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "healthy-living-and-diet",
        question:
          "Complete the coach's advice to a teenager (*tú*): *«Si quieres rendir mejor, intenta _______ antes de las diez y evita _______ el móvil en la cama.»*",
        options: [
          "acostarse … mirando",
          "acostando … mirar",
          "te acuestas … mirar",
          "acostarte … mirar",
        ],
        answerIndex: 3,
        hints: [
          "Both *intenta* ('try') and *evita* ('avoid') must be followed directly by an **infinitive**, never a gerund or conjugated verb.",
          "Match the attached reflexive pronoun on *acostarse* to the subject **tú** (*intenta acostar-_ _*).",
        ],
        explanation:
          "**Acostarte … mirar** uses infinitives after both *intentar* and *evitar*, attaching **-te** to match *tú* (*intenta acostarte*). Common student traps are leaving *-se* unchanged (*acostarse*) when speaking to *tú*, or translating English 'avoid looking' as gerund *evita mirando*.",
      },
      {
        id: "social-fitness-health-m4-q04",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "healthy-living-and-diet",
        question:
          "Spot the **ONLY** sentence that uses **para** and **por** with 100% accuracy to say 'To keep fit, I run three times a week and drink lots of water':",
        options: [
          "Por estar en forma, corro tres veces para semana y bebo mucha agua.",
          "Para estar en forma, corro tres veces por semana y bebo mucha agua.",
          "Por estar en forma, corro tres veces por semana y bebo mucha agua.",
          "Para estando en forma, corro tres veces por semana y bebo mucha agua.",
        ],
        answerIndex: 1,
        hints: [
          "'In order to + verb' (purpose) ALWAYS requires **para + infinitive**, never *por* and never a gerund (*-ando*).",
          "Frequency ('three times per week') uses **por** (*tres veces por semana*).",
        ],
        explanation:
          "**Para estar en forma, corro tres veces por semana** correctly uses **para + infinitive** for purpose ('in order to keep fit') and **por** for rate/frequency ('per week'). Writing *por estar en forma* or *para estando en forma* are two of the top Paper 2 Q6/Q7 mark-losers.",
      },
      {
        id: "social-fitness-health-m4-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "smoking-alcohol-stress",
        question:
          "In a Spanish health lesson on alcohol abuse, the teacher warns: *«El consumo excesivo de alcohol daña gravemente el hígado.»* Which organ is **el hígado**?",
        options: ["the liver", "the lungs", "the stomach", "the throat"],
        answerIndex: 0,
        hints: [
          "Think of the organ most directly harmed by excessive alcohol consumption.",
          "*Los pulmones* = the lungs; *el estómago* = the stomach; *la garganta* = the throat.",
        ],
        explanation:
          "**El hígado** means **the liver** (stressed on the first syllable, hence the accent on *í*). Learners frequently mix it up with *los pulmones* (lungs, damaged by smoking) or *el estómago* (stomach).",
      },
      {
        id: "social-fitness-health-m4-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "smoking-alcohol-stress",
        question:
          "Read Javier's radio interview extract: *«Antes fumaba casi un paquete al día por el estrés laboral, pero lo dejé hace tres años y ahora corro maratones.»* What is Javier's current smoking status?",
        options: [
          "He still smokes almost a packet a day because of work stress.",
          "He started smoking three years ago when he began running marathons.",
          "He used to smoke heavily, but he quit three years ago and no longer smokes.",
          "He plans to stop smoking in three years' time after his next marathon.",
        ],
        answerIndex: 2,
        hints: [
          "*Antes fumaba* is in the **imperfect** ('used to smoke'), whereas *pero lo dejé hace tres años* is in the **preterite** ('but I quit it three years ago').",
          "Watch the time-frame shift between *antes* (past) and *ahora* (present)!",
        ],
        explanation:
          "**Antes fumaba… pero lo dejé hace tres años** shows a past habit that has ended: Javier used to smoke heavily but no longer does. A classic Paper 1 listening trap is spotting the word *fumaba* and assuming the speaker still smokes now.",
      },
      {
        id: "social-fitness-health-m4-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "smoking-alcohol-stress",
        question:
          "Complete the youth health report with the exact Spanish prepositions: *«Muchos adolescentes empiezan _______ vapear por curiosidad, pero luego les cuesta dejar _______ hacerlo.»*",
        options: ["de … a", "en … de", "a … en", "a … de"],
        answerIndex: 3,
        hints: [
          "'To start doing' is **empezar + [preposition] + infinitive**.",
          "'To quit / stop doing' is **dejar + [preposition] + infinitive**.",
        ],
        explanation:
          "**Empezar a + infinitive** means 'to start doing' (*empiezan a vapear*) and **dejar de + infinitive** means 'to quit / stop doing' (*dejar de hacerlo*). Swapping the two prepositions (*de … a*) is a common Paper 2 writing error.",
      },
      {
        id: "social-fitness-health-m4-q08",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "smoking-alcohol-stress",
        question:
          "Complete the description of a recurring past symptom: *«Cada invierno, a mis abuelos _______ _______ muchísimo las rodillas por el frío.»*",
        options: [
          "le … dolía",
          "les … dolían",
          "los … dolían",
          "les … duelen",
        ],
        answerIndex: 1,
        hints: [
          "*A mis abuelos* (plural) requires the plural **indirect object pronoun** (*les*, never direct *los* or singular *le*).",
          "*Cada invierno* with past-narrative options signals the **imperfect**, and *las rodillas* is plural!",
        ],
        explanation:
          "**Les … dolían** uses plural indirect pronoun **les** (matching *a mis abuelos*) and plural imperfect **dolían** (matching plural subject *las rodillas* for a habitual past winter symptom). Students often pick direct pronoun *los* or forget the plural *-n* on *dolían*.",
      },
      {
        id: "social-fitness-health-m4-q09",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "sports-and-events",
        question:
          "Which Spanish noun specifically means **'a sports fan / supporter'**?",
        options: [
          "el campeonato",
          "el entrenamiento",
          "el aficionado",
          "el polideportivo",
        ],
        answerIndex: 2,
        hints: [
          "Eliminate *el campeonato* (championship), *el entrenamiento* (training session), and *el polideportivo* (sports centre).",
          "It comes from *la afición* ('enthusiasm / fan base').",
        ],
        explanation:
          "**El aficionado** (fem. *la aficionada*) means **a sports fan / supporter** (borrowed into English as 'aficionado'). Learners sometimes confuse it with *el entrenamiento* (training) or *el campeonato* (championship).",
      },
      {
        id: "social-fitness-health-m4-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sports-and-events",
        question:
          "Complete the rainy-day leisure sentence accurately: *«Cuando llueve, mis hermanos juegan _______ ajedrez o _______ cartas en el salón.»*",
        options: ["al … a las", "a el … a las", "al … en las", "el … las"],
        answerIndex: 0,
        hints: [
          "*Jugar* takes the preposition **a** before board and card games (never *en* or omitting *a*!).",
          "Contract **a + el → al** before masculine singular *el ajedrez*, and keep **a las** before feminine plural *las cartas*.",
        ],
        explanation:
          "**Al … a las** applies the mandatory contraction *a + el → al* before *ajedrez* and pairs *jugar* with **a las** before feminine plural *cartas*. Writing uncontracted *a el*, swapping *a* for *en*, or omitting *a* (*el … las*) are frequent grammar slips.",
      },
      {
        id: "social-fitness-health-m4-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sports-and-events",
        question:
          "Read Carmen's opinion on hosting the World Cup: *«Es verdad que atrae turismo e inspira a los jóvenes, pero me preocupan los atascos diarios y los escándalos de dopaje.»* Which TWO drawbacks worry Carmen?",
        options: [
          "Expensive stadium tickets and unpredictable winter weather",
          "Daily traffic jams and doping scandals",
          "A shortage of tourist hotels and noisy opening ceremonies",
          "Poor public transport and falling youth participation",
        ],
        answerIndex: 1,
        hints: [
          "Look directly after *pero me preocupan...* ('but I am worried about...').",
          "Translate *los atascos diarios* and *los escándalos de dopaje*.",
        ],
        explanation:
          "**Los atascos diarios** means daily traffic jams and **los escándalos de dopaje** means doping scandals. A common reading trap is confusing the positive clause (*atrae turismo*) with a complaint about hotels or missing *atascos* ('traffic jams').",
      },
      {
        id: "social-fitness-health-m4-q12",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "sports-and-events",
        question:
          "How do you say **'We haven't trained for three weeks because of exams'** using the **llevar** idiom?",
        options: [
          "Llevamos tres semanas no entrenando por los exámenes.",
          "Llevamos tres semanas sin entrenando por los exámenes.",
          "No llevamos tres semanas entrenando por los exámenes.",
          "Llevamos tres semanas sin entrenar por los exámenes.",
        ],
        answerIndex: 3,
        hints: [
          "To negate *llevar + time + gerund*, Spanish drops the gerund and uses **sin + infinitive**.",
          "Remember: NEVER put a gerund (*entrenando*) after the preposition *sin*!",
        ],
        explanation:
          "**Llevamos tres semanas sin entrenar por los exámenes** uses the negative duration formula **llevar + time + sin + infinitive**. Students frequently try to negate the affirmative pattern with *no entrenando* or keep the gerund after *sin* (*sin entrenando*).",
      },
      {
        id: "social-fitness-health-m4-q13",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "cinema-music-reading",
        question:
          "In a music review, Pablo writes: *«La melodía es muy pegadiza, aunque la letra me parece demasiado repetitiva.»* What is Pablo criticising?",
        options: [
          "the song lyrics",
          "the concert hall",
          "the special effects",
          "the lead singer",
        ],
        answerIndex: 0,
        hints: [
          "Look at the clause introduced by *aunque* ('although'): *la letra me parece demasiado repetitiva*.",
          "In a musical context, *la letra* does NOT mean a single letter of the alphabet — it means the words of a song.",
        ],
        explanation:
          "In music reviews, **la letra** means **the song lyrics** (*pegadiza* means 'catchy', which Pablo actually praised). Learners sometimes misread *la letra* as 'the letter' or confuse it with *la trama* (plot).",
      },
      {
        id: "social-fitness-health-m4-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cinema-music-reading",
        question:
          "Complete this cinema review respecting Spanish tense rules: *«Anoche _______ (ver) una comedia muy divertida; el cine _______ (estar) lleno y la película _______ (tratar) de dos hermanos en Málaga.»*",
        options: [
          "ví … estuvo … trató",
          "veía … estaba … trataba",
          "vi … estaba … trata",
          "vi … era … trata",
        ],
        answerIndex: 2,
        hints: [
          "Viewing event (*anoche*) → Preterite of *ver* (remember: NO accent on *vi*!).",
          "Background cinema state ('was full') → Imperfect of *estar*; plot summary ('is about') → **Present** tense (*trata*).",
        ],
        explanation:
          "**Vi … estaba … trata** applies all three review tense rules: unaccented preterite **vi** for last night's viewing, imperfect **estaba** for the temporary state of the packed cinema (never *era*), and present **trata** for the plot summary. Writing *ví* with an accent or using *era* for *lleno* are classic traps.",
      },
      {
        id: "social-fitness-health-m4-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cinema-music-reading",
        question:
          "Complete this book-club recommendation describing feminine **una novela**: *«Recomendamos leer esta novela _______, aunque algunos críticos dijeron que era demasiado _______.»*",
        options: [
          "conmovedor … predecibla",
          "conmovedora … predecible",
          "conmovedora … predecibla",
          "conmovedor … predecible",
        ],
        answerIndex: 1,
        hints: [
          "Adjectives ending in **-or** (*conmovedor*) add **-a** in the feminine (*conmovedora*).",
          "Adjectives ending in **-e** (*predecible, inolvidable, decepcionante*) stay invariable in both masculine and feminine!",
        ],
        explanation:
          "**Conmovedora … predecible** correctly adds *-a* to *-or* adjective *conmovedor* for feminine *novela*, while keeping *-e* adjective *predecible* unchanged. Students often invent non-existent feminine forms like *predecibla* or forget *-a* on *conmovedora*.",
      },
      {
        id: "social-fitness-health-m4-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "cinema-music-reading",
        question:
          "Read this line from a thriller review: *«La novela trata de una periodista que trata de resolver un crimen antiguo.»* What do the TWO uses of **trata de** mean in order?",
        options: [
          "tries to … is about",
          "treats medically … is about",
          "is about … complains about",
          "is about … tries to",
        ],
        answerIndex: 3,
        hints: [
          "Look at what follows each *trata de*: first a **noun** (*una periodista*), then an **infinitive verb** (*resolver*).",
          "*Tratar de + noun* = 'to be about'; *tratar de + infinitive* = 'to try to'.",
        ],
        explanation:
          "**Tratar de + noun** (*trata de una periodista*) means **is about**, whereas **tratar de + infinitive** (*trata de resolver*) means **tries to**. Confusing the two meanings or translating *tratar* literally as 'to treat' causes comprehension mistakes in Paper 2 reading.",
      },
      {
        id: "social-fitness-health-m4-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "eating-out-and-complaints",
        question:
          "Which polite Spanish sentence accurately says **'For dessert I would like the homemade flan, please'**?",
        options: [
          "Por postre quiero pedir por el flan casero, por favor.",
          "Para postre quisiera preguntar el flan casero, por favor.",
          "De postre quisiera el flan casero, por favor.",
          "En postre me gustaría pedir por el flan casero, por favor.",
        ],
        answerIndex: 2,
        hints: [
          "Meal courses in Spanish ALWAYS take the preposition **de** (*de primer plato, de segundo plato, de postre*).",
          "Avoid *pedir por* (Anglicism) and *preguntar* (which only means asking a question!).",
        ],
        explanation:
          "**De postre quisiera el flan casero, por favor** pairs idiomatic **de postre** with polite **quisiera** ('I would like'). Using *por/para/en postre*, adding *por* after *pedir*, or using *preguntar* to order food are classic restaurant-scene traps.",
      },
      {
        id: "social-fitness-health-m4-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "eating-out-and-complaints",
        question:
          "Complete the diner's sentence accurately with **ser** and **estar**: *«_______ alérgico a los frutos secos, pero además mi sopa de verduras _______ demasiado salada hoy.»*",
        options: [
          "Estoy … es",
          "Soy … está",
          "Estoy … está",
          "Soy … es",
        ],
        answerIndex: 1,
        hints: [
          "A permanent medical allergy (*alérgico a los frutos secos*) is an inherent trait → **ser**.",
          "How today's bowl of soup tastes right now (*demasiado salada hoy*) is a temporary state → **estar**.",
        ],
        explanation:
          "**Soy … está** uses **ser** (*soy alérgico*) for a permanent dietary trait and **estar** (*está demasiado salada hoy*) for how this specific bowl of soup turned out today. Using *estoy alérgico* or *la sopa es salada hoy* confuses essence with temporary plate state.",
      },
      {
        id: "social-fitness-health-m4-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "eating-out-and-complaints",
        question:
          "At a family dinner table, two forks are missing. What do you say politely to the waiter (*usted*)?",
        options: [
          "Perdone, nos faltan dos tenedores.",
          "Perdone, nos falta dos tenedores.",
          "Perdone, faltamos dos tenedores.",
          "Perdone, nos faltan dos cuchillos.",
        ],
        answerIndex: 0,
        hints: [
          "*Faltar* works backwards like *doler* and *gustar*: match the verb to the missing items (*dos tenedores*, plural!).",
          "Double-check cutlery nouns: *tenedor* = fork, *cuchillo* = knife.",
        ],
        explanation:
          "**Perdone, nos faltan dos tenedores** keeps formal *usted* (*perdone*) and agrees plural **faltan** with plural **dos tenedores** ('two forks'). Common errors are conjugating *faltar* to *nosotros* (*faltamos*), forgetting the *-n* (*falta dos tenedores*), or confusing *tenedores* (forks) with *cuchillos* (knives).",
      },
      {
        id: "social-fitness-health-m4-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "eating-out-and-complaints",
        question:
          "Read this restaurant complaint: *«Le preguntamos al camarero si el arroz era vegetariano; nos aseguró que sí, pero al llegar tenía gambas, así que nos quejamos al encargado.»* Why did the diners complain to the manager?",
        options: [
          "The waiter forgot to bring their drinks and miscalculated the final bill.",
          "The manager refused to seat them even though they had booked a table.",
          "The vegetarian rice arrived completely cold and far too salty to eat.",
          "They were assured the rice was vegetarian, yet it arrived with prawns inside.",
        ],
        answerIndex: 3,
        hints: [
          "*Nos aseguró que sí* = 'he assured us that it was'.",
          "Look at *pero al llegar tenía gambas* (*las gambas* = prawns/shrimp).",
        ],
        explanation:
          "The diners asked if the rice was vegetarian, the waiter assured them it was (**nos aseguró que sí**), yet when it arrived it contained prawns (**tenía gambas**), prompting them to complain to the manager (*el encargado*). Readers who miss *gambas* often guess generic temperature or bill complaints.",
      },
    ],
  },
  {
    id: "social-fitness-health-m5",
    title: "Area E MCQ Paper 5 — Verb Mastery, Cultural Reviews & Restaurant Situations",
    questions: [
      {
        id: "social-fitness-health-m5-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "healthy-living-and-diet",
        question:
          "In a nutrition interview, Alba says: *«Prefiero evitar los platos precocinados malsanos y cocinar comida casera.»* What does **malsano** mean?",
        options: ["homemade", "unhealthy", "delicious", "vegetarian"],
        answerIndex: 1,
        hints: [
          "Break the word into two parts: *mal* ('bad') + *sano* ('healthy').",
          "*Casero* means 'homemade', which Alba contrasts with *malsano*.",
        ],
        explanation:
          "**Malsano** (*mal + sano*) means **unhealthy**, contrasting directly with *saludable / sano* and *comida casera* ('homemade food'). A common trap is confusing *malsano* with *casero* or misreading *sano* as 'sane'.",
      },
      {
        id: "social-fitness-health-m5-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "healthy-living-and-diet",
        question:
          "Complete this contrast between past and present breakfast habits: *«Antes yo _______ saltarme el desayuno todos los días, pero ahora siempre _______ fruta y cereales.»*",
        options: [
          "suelo … desayunaba",
          "solí … desayuno",
          "solía … desayunando",
          "solía … desayuno",
        ],
        answerIndex: 3,
        hints: [
          "*Antes … todos los días* describes a past habitual routine → **imperfect** of *soler* (*solía*, NEVER preterite *solí*!).",
          "*Pero ahora siempre* shifts to a current routine → **present indicative** (*desayuno*).",
        ],
        explanation:
          "**Solía … desayuno** pairs imperfect **solía** ('I used to') with present indicative **desayuno** ('I have breakfast'). Students often invent preterite *solí* (*soler* is not used in the preterite!) or accidentally reverse the past and present tenses (*suelo … desayunaba*).",
      },
      {
        id: "social-fitness-health-m5-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "healthy-living-and-diet",
        question:
          "Complete the sentence with the accurate **present-tense** forms of **acostarse**: *«Mis hermanos pequeños _______ a las nueve, pero mis padres y yo _______ a las once.»*",
        options: [
          "se acuestan … nos acostamos",
          "se acostan … nos acuestamos",
          "se acuestan … nos acuestamos",
          "acuestan … acostamos",
        ],
        answerIndex: 0,
        hints: [
          "*Acostarse* is BOTH reflexive (*me/te/se/nos/os/se*) and an *o → ue* boot verb.",
          "Remember the boot rule: *ellos* sits INSIDE the boot (*o → ue*), whereas *nosotros* sits OUTSIDE the boot (keep *o*!).",
        ],
        explanation:
          "**Se acuestan … nos acostamos** includes both reflexive pronouns (*se*, *nos*) and applies the *o → ue* stem change inside the boot (*acuestan*) while keeping regular *o* in *nosotros* (*acostamos*). Over-stem-changing *nosotros* to *nos acuestamos* or dropping reflexive pronouns are classic traps.",
      },
      {
        id: "social-fitness-health-m5-q04",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "healthy-living-and-diet",
        question:
          "Complete the nutritionist's Grade-9 advice (*nosotros*): *«Para mejorar nuestra concentración, es aconsejable que _______ dos litros de agua y _______ la comida basura.»*",
        options: [
          "bebemos … evitamos",
          "bebimos … evitamos",
          "bebamos … evitemos",
          "beber … evitar",
        ],
        answerIndex: 2,
        hints: [
          "*Es aconsejable que…* ('It is advisable that…') is an impersonal WEIRDO trigger requiring the **present subjunctive**.",
          "Swap vowels for the *nosotros* subjunctive: *-er* verb *beber → -amos*; *-ar* verb *evitar → -emos*!",
        ],
        explanation:
          "**Bebamos … evitemos** uses the *nosotros* **present subjunctive** after **es aconsejable que** (*beber → bebamos*, *evitar → evitemos*). Learners often default to present indicative (*bebemos … evitamos*) or drop into the infinitive (*beber … evitar*) after *que*.",
      },
      {
        id: "social-fitness-health-m5-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "smoking-alcohol-stress",
        question:
          "Read Mateo's message after mock exam week: *«Estoy harto de estudiar diez horas al día y estoy completamente agotado.»* How does Mateo feel?",
        options: [
          "He has a heavy cold and a painful sore throat.",
          "He is fed up with studying and completely exhausted.",
          "He feels dizzy because he skipped breakfast today.",
          "He is proud of his revision timetable and full of energy.",
        ],
        answerIndex: 1,
        hints: [
          "*Estar harto/a de* means 'to be fed up with / sick of'.",
          "*Estar agotado/a* is an Area E state meaning 'to be exhausted'.",
        ],
        explanation:
          "**Estoy harto de estudiar** means Mateo is fed up with studying and **estoy completamente agotado** means he is completely exhausted. Students sometimes confuse *agotado* (exhausted) with *resfriado* (having a cold) or *mareado* (dizzy).",
      },
      {
        id: "social-fitness-health-m5-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "smoking-alcohol-stress",
        question:
          "Which pair of Spanish sentences BOTH accurately express **'I have a stomach ache'**?",
        options: [
          "Me duele el estómago. / Tengo dolor de estómago.",
          "Me duelen el estómago. / Estoy dolor de estómago.",
          "Me duele mi estómago. / Tengo un dolor del estómago.",
          "Yo duelo el estómago. / Hago dolor de estómago.",
        ],
        answerIndex: 0,
        hints: [
          "With *doler*, match singular **duele** to singular *el estómago* and use definite article **el** (never *mi*!).",
          "The alternative idiom uses **tener dolor de + body part** (with NO article between *de* and *estómago*!).",
        ],
        explanation:
          "**Me duele el estómago** (reverse verb *doler* + definite article *el*) and **Tengo dolor de estómago** (*tener dolor de* without an article) are both idiomatic Spanish. Common traps are using possessive *mi estómago*, conjugating *doler* as *yo duelo*, or writing *estoy dolor*.",
      },
      {
        id: "social-fitness-health-m5-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "smoking-alcohol-stress",
        question:
          "Read the dentist's warning: *«Fumar no solo daña los pulmones, sino que también mancha los dientes y provoca enfermedades graves.»* Besides lung damage, what does smoking do?",
        options: [
          "It relieves academic stress and helps students sleep deeply.",
          "It causes immediate dizziness and painful ear infections.",
          "It lowers blood pressure and strengthens tooth enamel.",
          "It stains teeth and causes serious illnesses.",
        ],
        answerIndex: 3,
        hints: [
          "Look at the second half after *sino que también* ('but also'): *mancha los dientes y provoca enfermedades graves*.",
          "*Los dientes* = teeth; *provocar enfermedades graves* = to cause serious illnesses.",
        ],
        explanation:
          "**Mancha los dientes** means it stains teeth and **provoca enfermedades graves** means it causes serious illnesses — both key Area E health collocations. Readers who overlook *sino que también* ('but also') often miss the second clause.",
      },
      {
        id: "social-fitness-health-m5-q08",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "smoking-alcohol-stress",
        question:
          "Complete this Grade-9 essay sentence on vaping: *«Para proteger a los menores, es imprescindible que el gobierno _______ los vapeadores desechables y _______ campañas educativas.»*",
        options: [
          "prohíbe … financia",
          "prohibir … financiar",
          "prohíba … financie",
          "prohibió … financió",
        ],
        answerIndex: 2,
        hints: [
          "*Es imprescindible que…* ('It is essential that…') triggers the **present subjunctive** for *el gobierno* (3rd person singular).",
          "Swap vowels: *-ir* verb *prohibir → -a* (keeping the accent on *í*: *prohíba*); *-ar* verb *financiar → -e* (*financie*).",
        ],
        explanation:
          "**Prohíba … financie** applies the 3rd-person singular **present subjunctive** after **es imprescindible que** (*prohibir → prohíba*, *financiar → financie*). Using indicative *prohíbe … financia* or infinitives after *que* loses top-band grammar credit in Paper 2 Q7.",
      },
      {
        id: "social-fitness-health-m5-q09",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "sports-and-events",
        question:
          "Complete the Paper 2 Q8 preterite gap: *«El verano pasado yo _______ ciclismo en los Pirineos y mi hermana _______ piragüismo en un lago.»*",
        options: [
          "hice … hizo",
          "hací … hació",
          "hicé … hizó",
          "hago … hace",
        ],
        answerIndex: 0,
        hints: [
          "*El verano pasado* requires the **preterite** of irregular verb *hacer* (*hic-* stem, with *c → z* in 3rd person singular!).",
          "Strong irregular preterites (*hice, hizo, tuve, pude, trajo*) NEVER carry written accents!",
        ],
        explanation:
          "**Hice … hizo** are the exact *yo* and *ella* preterite forms of *hacer* (note *c → z* in *hizo* to keep the soft sound before *o*, and NO accents!). Adding fake accents (*hicé / hizó*) or regularising to *hací / hació* are classic Paper 2 Q8 traps.",
      },
      {
        id: "social-fitness-health-m5-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sports-and-events",
        question:
          "Which sentence describes yesterday's leisure activities with **100% accurate verb choice and preterite spelling**?",
        options: [
          "Ayer jugé al bádminton, practicé atletismo y tocé el piano.",
          "Ayer jugué al bádminton, practiqué atletismo y toqué el piano.",
          "Ayer toqué al bádminton, jugué atletismo y practiqué el piano.",
          "Ayer jugué bádminton, hice el piano y toqué atletismo.",
        ],
        answerIndex: 1,
        hints: [
          "Check BOTH domain selection (racket sport → *jugar al*; solo track sport → *practicar*; instrument → *tocar*) AND *-gar / -car* preterite *yo* spelling!",
          "Before *-é*, *g → gu* (*jugué*) and *c → qu* (*practiqué, toqué*).",
        ],
        explanation:
          "**Ayer jugué al bádminton, practiqué atletismo y toqué el piano** gets all three verbs AND all three *-gar/-car* spelling shifts right (*g→gu*, *c→qu* before *-é*). Forgetting *u* in *jugé* or *qu* in *practicé/tocé*, or dropping *al* before *bádminton*, immediately costs marks in Paper 2.",
      },
      {
        id: "social-fitness-health-m5-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sports-and-events",
        question:
          "Read Raúl's message after a football match: *«Ayer lo pasamos bomba en el estadio y ya tengo ganas de volver al próximo partido.»* How does Raúl feel?",
        options: [
          "He was bored during the match and refuses to return to the stadium.",
          "He injured his ankle at the stadium and wants to rest for a month.",
          "He had a great time at the stadium and is looking forward to going back.",
          "He missed kick-off because of traffic jams and felt very frustrated.",
        ],
        answerIndex: 2,
        hints: [
          "*Pasarlo bomba* is a Grade-9 leisure idiom meaning 'to have a fantastic / great time'.",
          "*Tener ganas de + infinitive* means 'to feel like / look forward to doing'.",
        ],
        explanation:
          "**Lo pasamos bomba** means 'we had a great time' and **tengo ganas de volver** means 'I feel like / look forward to going back'. Learners who read *bomba* literally or do not recognise *tener ganas de* often misinterpret the upbeat tone.",
      },
      {
        id: "social-fitness-health-m5-q12",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "sports-and-events",
        question:
          "Complete the ongoing-duration sentence with the accurate **gerund** of **seguir** (*e → i*): *«Desde la lesión, el corredor lleva seis meses _______ un plan de entrenamiento muy estricto.»*",
        options: ["seguir", "seguiendo", "sigue", "siguiendo"],
        answerIndex: 3,
        hints: [
          "Affirmative *llevar + time* MUST be followed by the **gerund** (*-ando / -iendo*), never an infinitive or conjugated verb.",
          "*Seguir* is an *-ir* stem-changing verb (*e → i*), so its gerund changes *e → i* just like *pedir → pidiendo* (compare *dormir → durmiendo*, where *o → u*)!",
        ],
        explanation:
          "**Siguiendo** combines **llevar + time + gerund** with the mandatory *-ir* stem-changing gerund shift *e → i* (*seguir → siguiendo*). Students frequently regularise the stem (*seguiendo*) or use the infinitive (*seguir*) after *lleva seis meses*.",
      },
      {
        id: "social-fitness-health-m5-q13",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "cinema-music-reading",
        question:
          "Marta loves detective stories about mysteries and criminal investigations. Which Spanish genre should she pick at the bookshop?",
        options: [
          "una comedia romántica",
          "una novela policíaca",
          "un documental deportivo",
          "una película de terror",
        ],
        answerIndex: 1,
        hints: [
          "She is shopping for a **book** at a bookshop (*una novela*), not a film or documentary.",
          "Look for the adjective connected to *la policía* (crime / detective fiction).",
        ],
        explanation:
          "**Una novela policíaca** means **a crime / detective novel**. Choosing *una película de terror* (horror film) or *un documental deportivo* (sports documentary) misses both the mystery genre and the book format.",
      },
      {
        id: "social-fitness-health-m5-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cinema-music-reading",
        question:
          "Read this blog conclusion: *«Recomiendo encarecidamente esta película de Guillermo del Toro porque el argumento es apasionante y los actores actúan de maravilla.»* What does the blogger mean?",
        options: [
          "They strongly recommend the film because the plot is gripping and the acting is superb.",
          "They advise against watching the film because the plot is predictable and slow.",
          "They praised the soundtrack even though the actors seemed unconvincing on screen.",
          "They thought the cinema tickets were overpriced despite impressive special effects.",
        ],
        answerIndex: 0,
        hints: [
          "*Recomendar encarecidamente* = 'to strongly recommend'; *el argumento* = 'the plot / storyline' (a synonym of *la trama*!).",
          "*Apasionante* = 'gripping / thrilling'; *actuar de maravilla* = 'to act wonderfully'.",
        ],
        explanation:
          "**Recomiendo encarecidamente** means 'I strongly recommend', **el argumento es apasionante** means 'the plot is gripping', and **actúan de maravilla** means 'they act superbly'. A frequent trap is confusing *el argumento* (storyline) with English 'an argument / quarrel' (*una discusión*).",
      },
      {
        id: "social-fitness-health-m5-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cinema-music-reading",
        question:
          "Read Lucía's opinion on reading formats: *«Aunque me encanta el olor de los libros impresos, cuando viajo en avión prefiero descargar libros electrónicos porque ocupan menos espacio y suelen ser más económicos.»* Why does Lucía choose e-books when flying?",
        options: [
          "Because printed novels are banned in airport cabin luggage.",
          "Because her tablet battery lasts longer than any long-haul flight.",
          "Because she dislikes the smell and feel of printed paper pages.",
          "Because e-books take up less space and are usually cheaper.",
        ],
        answerIndex: 3,
        hints: [
          "Read the reason clause right after *porque*: *ocupan menos espacio y suelen ser más económicos*.",
          "Notice *aunque me encanta el olor de los libros impresos* means she actually LIKES printed books!",
        ],
        explanation:
          "Lucía downloads e-books when flying because **ocupan menos espacio** (they take up less space) and **suelen ser más económicos** (they are usually cheaper). Distractors often twist the concession (*aunque me encanta el olor...*) into a dislike of paper.",
      },
      {
        id: "social-fitness-health-m5-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "cinema-music-reading",
        question:
          "Complete this weekend summary in the **preterite** (*yo* and *mi hermana*): *«El sábado yo _______ (ver) una obra conmovedora, y mi hermana _______ (leer) un artículo sobre el director y _______ (oír) su entrevista en la radio.»*",
        options: [
          "ví … leió … oió",
          "vi … leyo … oyo",
          "vi … leyó … oyó",
          "veía … leyó … oía",
        ],
        answerIndex: 2,
        hints: [
          "One-syllable preterite **vi** NEVER takes a written accent.",
          "Vowel-stem *-er/-ir* verbs (*leer, oír*) change unstressed *i → y* in 3rd-person preterite AND keep the written accent on final **-ó**!",
        ],
        explanation:
          "**Vi … leyó … oyó** combines unaccented monosyllabic **vi** with the mandatory *i → y* spelling shift plus acute accent on **-ó** for 3rd-person singular preterite of *leer* (**leyó**) and *oír* (**oyó**). Adding an accent to *vi* (*ví*), omitting *y* (*leió/oió*), or dropping *-ó* accents (*leyo/oyo*) all lose Q8 marks.",
      },
      {
        id: "social-fitness-health-m5-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "eating-out-and-complaints",
        question:
          "If a waiter cannot resolve a serious error on your restaurant bill, who do you ask to complain to (*quejarse al _______*)?",
        options: [
          "encargado",
          "aficionado",
          "protagonista",
          "entrenador",
        ],
        answerIndex: 0,
        hints: [
          "Look for the Spanish noun meaning 'the person in charge / restaurant manager'.",
          "Eliminate sports and cinema roles (*aficionado* = fan, *protagonista* = lead character, *entrenador* = coach).",
        ],
        explanation:
          "**El encargado** (fem. *la encargada*) means **the manager / person in charge** (*quejarse al encargado* = to complain to the manager). Learners sometimes forget this transactional noun or guess unrelated Area E roles.",
      },
      {
        id: "social-fitness-health-m5-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "eating-out-and-complaints",
        question:
          "Complete this dining routine in the **present tense**: *«Siempre que voy a ese restaurante japonés, primero _______ al camarero cuál es la especialidad del día y después _______ sopa de verduras.»*",
        options: [
          "pido … pregunto",
          "pregunto … piedo",
          "pregunto … pido por",
          "pregunto … pido",
        ],
        answerIndex: 3,
        hints: [
          "Asking a question (*cuál es la especialidad*) uses **preguntar**; ordering a dish (*sopa de verduras*) uses **pedir** (*e → i* in *yo*, with NO *por*!).",
          "Check the exact present-tense *yo* boot stem of *pedir*: *e → i* (NOT *e → ie*!).",
        ],
        explanation:
          "**Pregunto … pido** uses *preguntar* to ask for information and *pedir* (*e → i* → **pido**, with no *por*) to order soup. Common traps are swapping *pedir* and *preguntar*, adding an English calque *por* (*pido por*), or using the wrong stem change (*piedo*).",
      },
      {
        id: "social-fitness-health-m5-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "eating-out-and-complaints",
        question:
          "Compare these two sentences: (1) *«El pescado azul **es** muy bueno para el corazón.»* (2) *«¡Prueba esta merluza, **está** buenísima!»* Why does Spanish switch from **es** to **está**?",
        options: [
          "Sentence 1 is in the past tense while Sentence 2 is in the future tense.",
          "Sentence 1 describes an inherent nutritional quality, while Sentence 2 praises how this dish tastes right now.",
          "Sentence 1 uses a masculine noun while Sentence 2 uses a feminine noun.",
          "Sentence 1 is formal polite register while Sentence 2 is informal street slang.",
        ],
        answerIndex: 1,
        hints: [
          "Think of the mnemonic: **SER = Menu / general essence · ESTAR = Plate tonight**.",
          "*Ser bueno para la salud* = healthy/beneficial in general; *estar buenísimo* = tasting delicious right now!",
        ],
        explanation:
          "With food, **ser bueno** describes an inherent general property (oily fish is healthy for the heart), whereas **estar buenísimo/rico** reacts to how this specific plate tastes right now. A classic misunderstanding is thinking the choice depends on noun gender or formality rather than essence vs immediate taste.",
      },
      {
        id: "social-fitness-health-m5-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "eating-out-and-complaints",
        question:
          "Which polite *usted* complaint accurately says **'Excuse me, could you change this glass? It is broken.'**?",
        options: [
          "Perdona, ¿me puedes cambiar este vaso? Es roto.",
          "Perdone, ¿me puede cambiar este vaso? Es roto.",
          "Perdone, ¿me puede cambiar este vaso? Está roto.",
          "Perdone, ¿me puedes cambiar este vaso? Esta roto.",
        ],
        answerIndex: 2,
        hints: [
          "Keep formal **usted** consistent in BOTH *Perdone* and *puede* (not informal *perdona / puedes*).",
          "Being broken (*roto*) is a resulting physical condition → **estar** (with its mandatory acute accent on **á**!).",
        ],
        explanation:
          "**Perdone, ¿me puede cambiar este vaso? Está roto** maintains polite *usted* throughout (*perdone … puede*) and uses accented **está** for the physical state of a broken glass. Mixing *tú* and *usted* (*Perdone … puedes*), using *es roto*, or dropping the accent (*esta roto*) all cost marks.",
      },
    ],
  },
  {
    id: "social-fitness-health-m6",
    title: "Area E MCQ Paper 6 — Grade-9 Area E Mixed Exam Simulator",
    questions: [
      {
        id: "social-fitness-health-m6-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "healthy-living-and-diet",
        question:
          "In a Spanish wellbeing article you read: *«Dormir bien y hacer deporte protegen el bienestar mental a largo plazo.»* What does **a largo plazo** mean?",
        options: [
          "at first glance",
          "for a brief moment",
          "by pure coincidence",
          "in the long term",
        ],
        answerIndex: 3,
        hints: [
          "*Largo* means 'long' (NOT 'large'!), and *el plazo* means 'term / timeframe'.",
          "Think of how sleep and sport protect mental wellbeing over many years.",
        ],
        explanation:
          "**A largo plazo** means **in the long term** (its opposite is *a corto plazo*, 'in the short term'), a Grade-9 phrase for health essays. Learners sometimes misread *largo* as English 'large' or confuse *plazo* with *plaza* ('town square').",
      },
      {
        id: "social-fitness-health-m6-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "healthy-living-and-diet",
        question:
          "Choose the grammatically accurate sentence to say **'Instead of staying at home, I feel like going for a walk.'**",
        options: [
          "En vez de quedándome en casa, tengo ganas de dar un paseo.",
          "En vez de quedarme en casa, tengo ganas de dar un paseo.",
          "En vez de quedarse en casa, tengo ganas de dando un paseo.",
          "En vez de me quedo en casa, tengo ganas dar un paseo.",
        ],
        answerIndex: 1,
        hints: [
          "Both *en vez de* and *tener ganas de* end in the preposition **de**, which ALWAYS requires an **infinitive**.",
          "Attach the *yo* reflexive pronoun **-me** to *quedar* to match *tengo* (*quedarme*)!",
        ],
        explanation:
          "**En vez de quedarme en casa, tengo ganas de dar un paseo** uses infinitives after both *de* prepositions and matches *-me* to *yo* (*tengo ganas de*). Common errors include using a gerund (*quedándome / dando*), leaving *-se* mismatched (*quedarse*), or dropping *de* before *dar*.",
      },
      {
        id: "social-fitness-health-m6-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "healthy-living-and-diet",
        question:
          "Read this school canteen leaflet: *«Nuestro nuevo menú escolar incluye productos lácteos como yogur y queso, además de pan integral rico en fibra y fruta rica en vitaminas.»* Which nutritional benefit is linked specifically to wholemeal bread (*el pan integral*)?",
        options: [
          "saturated fats",
          "dairy calcium",
          "dietary fibre",
          "added proteins",
        ],
        answerIndex: 2,
        hints: [
          "Find *pan integral* in the sentence and read the two words right after it.",
          "*Rico en fibra* = 'rich in ...'.",
        ],
        explanation:
          "The leaflet describes wholemeal bread as **pan integral rico en fibra** (rich in dietary fibre), whereas *productos lácteos* refers to yoghurt and cheese, and *vitaminas* refers to fruit. Skimming quickly often causes students to match the wrong nutrient to the wrong food.",
      },
      {
        id: "social-fitness-health-m6-q04",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "healthy-living-and-diet",
        question:
          "An examiner is marking four Paper 2 drafts about keeping active and cutting down on sugar. Which student draft is **100% error-free**?",
        options: [
          "Para mantenerme activa, suelo desayunar fruta fresca y evito consumir demasiado azúcar.",
          "Por mantenerme activa, solo desayunar fruta fresca y evito consumiendo demasiado azúcar.",
          "Para mantener activa, suelo desayunando fruta fresca y evito consumir demasiada azúcar.",
          "Para manteniéndome activa, suelo desayunar fruta fresca y evito consumir muchos azúcar.",
        ],
        answerIndex: 0,
        hints: [
          "Check four Area E rules at once: *para + reflexive infinitive*, stem-changed *suelo + inf*, *evito + inf*, and singular masculine *demasiado azúcar*.",
          "Eliminate any option with *por* for purpose, *solo* instead of *suelo*, or *-ndo* after *para / suelo / evito*!",
        ],
        explanation:
          "**Para mantenerme activa, suelo desayunar fruta fresca y evito consumir demasiado azúcar** applies every Area E rule cleanly: *para + reflexive infinitive*, *o→ue* **suelo + infinitive**, **evito + infinitive**, and singular masculine **demasiado azúcar**. Distractors catch the top traps: *por*, *solo*, missing *-me*, *manteniéndome*, and *muchos azúcar*.",
      },
      {
        id: "social-fitness-health-m6-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "smoking-alcohol-stress",
        question:
          "Read this youth counselling poster: *«No cedas ante la presión del grupo: tanto las drogas blandas como las drogas duras crean dependencia.»* What does **la presión del grupo** mean?",
        options: [
          "exam anxiety",
          "medical advice",
          "family discipline",
          "peer pressure",
        ],
        answerIndex: 3,
        hints: [
          "Translate *la presión* ('pressure') + *del grupo* ('of the group / peers').",
          "This phrase frequently explains why teenagers start vaping, smoking, or drinking.",
        ],
        explanation:
          "**La presión del grupo** means **peer pressure** (pressure from friends or one's social group). Students occasionally confuse *la presión del grupo* with *el estrés escolar* (exam/school stress).",
      },
      {
        id: "social-fitness-health-m6-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "smoking-alcohol-stress",
        question:
          "A Spanish pharmacist speaks politely to an adult patient (formal *usted*): *«¿Desde cuándo _______ _______ los oídos y _______ fiebre?»*",
        options: [
          "te … duele … tienes",
          "le … duele … tiene",
          "le … duelen … tiene",
          "les … duelen … tienen",
        ],
        answerIndex: 2,
        hints: [
          "Formal singular **usted** uses the 3rd-person singular pronoun **le** and verb **tiene** (NOT informal *te/tienes* or plural *les/tienen*!).",
          "Look right of the second gap: *los oídos* ('ears') is plural, so *doler* needs **-n**!",
        ],
        explanation:
          "**Le … duelen … tiene** maintains polite singular *usted* (**le**, **tiene**) while agreeing plural **duelen** with plural **los oídos**. Learners often mix *tú* (*te/tienes*) into formal service dialogues or pick singular *duele* because there is only one patient.",
      },
      {
        id: "social-fitness-health-m6-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "smoking-alcohol-stress",
        question:
          "Read Dr Navarro's advice for Year 11 students: *«Para aliviar el estrés antes de los exámenes, lo más eficaz no es estudiar hasta medianoche, sino desconectar de las redes sociales una hora antes de acostarse.»* What does Dr Navarro say is MOST effective?",
        options: [
          "Switching off from social media an hour before going to bed",
          "Revising late until midnight on the night before each exam",
          "Drinking energy drinks to boost late-evening concentration",
          "Giving up all outdoor sport until the exam term finishes",
        ],
        answerIndex: 0,
        hints: [
          "Look at the contrast *no es … sino …* ('it is not … but rather …').",
          "Translate *desconectar de las redes sociales una hora antes de acostarse*.",
        ],
        explanation:
          "**No es estudiar hasta medianoche, sino desconectar de las redes sociales una hora antes de acostarse** explicitly rejects midnight cramming and recommends switching off from social media an hour before bed. A classic listening/reading trap is picking the rejected idea right after *no es*.",
      },
      {
        id: "social-fitness-health-m6-q08",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "smoking-alcohol-stress",
        question:
          "Complete this Grade-9 health essay sentence: *«Los médicos recomiendan que los jóvenes _______ de vapear cuanto antes y _______ una vida más activa.»*",
        options: [
          "dejan … llevan",
          "dejen … lleven",
          "dejar … llevar",
          "dejaron … llevaron",
        ],
        answerIndex: 1,
        hints: [
          "*Recomiendan que…* with a change of subject (*los médicos → los jóvenes*) triggers the **present subjunctive**.",
          "Both *dejar* and *llevar* are regular *-ar* verbs, so in 3rd-person plural subjunctive they take the opposite ending **-en**!",
        ],
        explanation:
          "**Dejen … lleven** uses the 3rd-person plural **present subjunctive** (*-ar → -en*) after the recommendation trigger **recomiendan que**. Writing indicative *dejan … llevan* or infinitives *dejar … llevar* after *que* misses the subjunctive rule.",
      },
      {
        id: "social-fitness-health-m6-q09",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "sports-and-events",
        question:
          "Before a tennis tournament in Buenos Aires, the coach tells the players: *«Nos vemos en la cancha número dos a las cinco.»* Where should the players meet?",
        options: [
          "at the indoor swimming pool",
          "outside the stadium ticket office",
          "inside the main changing room",
          "on court number two",
        ],
        answerIndex: 3,
        hints: [
          "*La cancha* is a key sports venue noun in Area E (used for tennis, basketball, and similar games).",
          "Eliminate swimming pool (*la piscina*), ticket office (*la taquilla*), and changing room (*el vestuario*).",
        ],
        explanation:
          "**La cancha** means **the sports court / pitch** (*la cancha número dos* = court number two). Students who do not revise sports facility vocabulary often guess *la taquilla* (ticket office) or *la piscina* (swimming pool).",
      },
      {
        id: "social-fitness-health-m6-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sports-and-events",
        question:
          "Read Inés's voice note: *«Acabo de terminar un entrenamiento durísimo de atletismo y me duelen las piernas.»* When did Inés finish her athletics session?",
        options: [
          "She is planning to train tomorrow morning.",
          "She used to train last year before an injury.",
          "She has just finished training right now.",
          "She has not trained for a whole month.",
        ],
        answerIndex: 2,
        hints: [
          "Identify the verbal idiom **acabar (present) + de + infinitive**.",
          "*Acabo de terminar* translates as 'I have ... finished'.",
        ],
        explanation:
          "**Acabar de + infinitive** (*acabo de terminar*) means **to have just done something**, so Inés has just finished a tough athletics session right now. A common listening trap is confusing *acabo de* ('I have just') with future plans (*voy a*) or past habits (*solía*).",
      },
      {
        id: "social-fitness-health-m6-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sports-and-events",
        question:
          "Choose the exact equivalent of *«Llevamos seis años haciendo artes marciales»* using **desde hace**:",
        options: [
          "Hicimos artes marciales desde hace seis años.",
          "Hacemos artes marciales desde hace seis años.",
          "Hemos hecho artes marciales por seis años.",
          "Haciendo artes marciales desde hace seis años.",
        ],
        answerIndex: 1,
        hints: [
          "*Llevamos* is 1st-person plural **present** (*nosotros*), meaning the action is still continuing today.",
          "Pair **desde hace + time** with the **present indicative** of *hacer* (*hacemos*), never preterite *hicimos* or a standalone gerund!",
        ],
        explanation:
          "**Hacemos artes marciales desde hace seis años** pairs the *nosotros* **present indicative** (*hacemos*) with **desde hace seis años** to express an ongoing activity. Learners often clash preterite *hicimos* with *desde hace* or fall back on English calque *hemos hecho … por*.",
      },
      {
        id: "social-fitness-health-m6-q12",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "sports-and-events",
        question:
          "Read this sports editorial: *«A pesar de que organizar los Juegos Olímpicos en Barcelona en 1992 modernizó la ciudad y atrajo a millones de visitantes, hoy muchas ciudades renuncian a ser sede por el coste astronómico.»* Why do many cities now decline to host the Olympics?",
        options: [
          "Because of the enormous financial cost of hosting the event",
          "Because international tourists have lost interest in live sport",
          "Because local athletes refuse to compete in modernised venues",
          "Because hosting prevented Barcelona from attracting visitors",
        ],
        answerIndex: 0,
        hints: [
          "Find the verb *renuncian a ser sede* ('give up / decline to be the host city').",
          "Read the exact reason right after *por*: *por el coste astronómico*.",
        ],
        explanation:
          "**Renuncian a ser sede por el coste astronómico** means cities decline to host **because of the enormous financial cost**. The opening *a pesar de que…* ('despite the fact that…') describes Barcelona's 1992 success, which traps readers who skim without tracking the contrast.",
      },
      {
        id: "social-fitness-health-m6-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cinema-music-reading",
        question:
          "In a cinema review, Hugo writes: *«El protagonista no me pareció nada creíble, aunque la música era muy pegadiza.»* Which summary is accurate?",
        options: [
          "The lead actor was very believable, while the music was dull.",
          "Both the lead actor and the soundtrack disappointed Hugo deeply.",
          "The lead actor was not believable at all, though the music was very catchy.",
          "The lead actor won praise for singing a catchy song on screen.",
        ],
        answerIndex: 2,
        hints: [
          "*No … nada creíble* means 'not believable at all'.",
          "*Pegadiza* is a key music-review adjective meaning 'catchy' (literally 'sticky').",
        ],
        explanation:
          "**No me pareció nada creíble** means Hugo found the lead actor not believable at all, while **la música era muy pegadiza** means the music was very catchy. Missing the negation *no … nada* or not knowing *pegadiza* leads learners to reverse Hugo's opinion.",
      },
      {
        id: "social-fitness-health-m6-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cinema-music-reading",
        question:
          "Complete this past-tense film verdict accurately: *«La trama me _______ muchísimo, pero los efectos especiales no me _______ nada.»*",
        options: [
          "encantaron … gustó",
          "encantó … gustó",
          "encantaron … gustaron",
          "encantó … gustaron",
        ],
        answerIndex: 3,
        hints: [
          "Reverse verbs *encantar* and *gustar* agree with the **noun** (NOT with *me*!).",
          "*La trama* ('the plot') is singular → 3rd-person singular preterite; *los efectos especiales* is plural → 3rd-person plural preterite!",
        ],
        explanation:
          "**Encantó … gustaron** matches singular **encantó** to singular *la trama* and plural **gustaron** to plural *los efectos especiales*. A common mistake is leaving *gustó* singular before plural *los efectos especiales* because students think only of *me* (*yo*).",
      },
      {
        id: "social-fitness-health-m6-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cinema-music-reading",
        question:
          "Complete the live concert review with **100% accurate gender and number agreement**: *«_______ cantante y guitarrista colombiana ofreció un concierto _______ ante diez mil espectadores.»*",
        options: [
          "La … inolvidable",
          "El … inolvidable",
          "La … inolvidabla",
          "Las … inolvidables",
        ],
        answerIndex: 0,
        hints: [
          "Look at feminine singular *colombiana* and singular verb *ofreció*: nouns ending in *-ante / -ista* (*cantante, guitarrista*) show gender through the **article** (*el* vs *la*)!",
          "Check *un concierto* (masculine singular) + adjective *inolvidable* (ends in *-e*, never changes to *-a*!).",
        ],
        explanation:
          "**La … inolvidable** matches feminine singular **la** to *colombiana* and *ofreció* (for one artist who is both singer and guitarist), and keeps *-e* adjective **inolvidable** invariable for masculine singular *un concierto*. Writing *El* clashes with *colombiana*, and *inolvidabla* does not exist in Spanish.",
      },
      {
        id: "social-fitness-health-m6-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "cinema-music-reading",
        question:
          "Complete this Grade-9 reading debate sentence accurately: *«No creo que los libros electrónicos _______ las novelas en papel, porque leer en papel _______ mejor para la vista.»*",
        options: [
          "eliminan … es",
          "eliminen … es",
          "eliminen … sea",
          "eliminar … es",
        ],
        answerIndex: 1,
        hints: [
          "*No creo que…* expresses negative belief/doubt, so its verb MUST be in the **present subjunctive** (*eliminar → -en*).",
          "After *porque* ('because'), stating a direct factual reason takes the **indicative** (*es*), NOT the subjunctive!",
        ],
        explanation:
          "**Eliminen … es** triggers the **present subjunctive** (**eliminen**) after negative opinion **no creo que**, then returns to the **indicative** (**es**) for the factual explanation after **porque**. Over-using subjunctive after *porque* (*sea*) or forgetting subjunctive after *no creo que* (*eliminan*) are classic Grade-9 traps.",
      },
      {
        id: "social-fitness-health-m6-q17",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "eating-out-and-complaints",
        question:
          "The waiter serves you hot seafood soup, but forgets the utensil you need to eat soup. Which item do you politely ask for?",
        options: [
          "una servilleta",
          "un cuchillo",
          "un tenedor",
          "una cuchara",
        ],
        answerIndex: 3,
        hints: [
          "Review the three cutlery items: *el tenedor* = fork, *el cuchillo* = knife, *la cuchara* = spoon.",
          "*La servilleta* means 'napkin'.",
        ],
        explanation:
          "**Una cuchara** means **a spoon**, which you need for soup (*la sopa*). Learners regularly swap *la cuchara* (spoon) and *el cuchillo* (knife) because both start with *cuch-*!",
      },
      {
        id: "social-fitness-health-m6-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "eating-out-and-complaints",
        question:
          "Complete the restaurant complaint in the **preterite** (*ellos*): *«Cuando nos quejamos al encargado, los camareros nos _______ otros platos calientes y no nos cobraron el postre.»*",
        options: ["trajeron", "trajieron", "traieron", "trajerón"],
        answerIndex: 0,
        hints: [
          "*Traer* has an irregular **j-stem** (*traj-*) in the preterite.",
          "After a *j*-stem (*dije, traje, conduje*), the 3rd-person plural ending drops the *i* (**-eron**, never *-ieron*) and takes NO written accent!",
        ],
        explanation:
          "**Trajeron** follows the mandatory *j*-stem preterite rule: stem *traj-* + **-eron** (no *i* and no accent!). Writing *trajieron*, *traieron*, or adding an accent (*trajerón*) are the most frequent Paper 2 Q8 spelling errors on *traer*.",
      },
      {
        id: "social-fitness-health-m6-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "eating-out-and-complaints",
        question:
          "Read this telephone booking in Valencia: *«Buenas tardes, quisiera reservar una mesa para cuatro personas a las nueve y media; por cierto, una de nosotros es vegetariana y otro es alérgico al marisco.»* What does the caller tell the restaurant?",
        options: [
          "They want to cancel their 9:30 booking for four guests.",
          "Everyone in the party eats exclusively seafood and vegetarian tapas.",
          "One guest is vegetarian and another is allergic to seafood.",
          "They will arrive late at 9:30 and want the weekday lunch menu.",
        ],
        answerIndex: 2,
        hints: [
          "*Quisiera reservar una mesa* = 'I would like to book a table' (not cancel!).",
          "Read the dietary note after *por cierto* ('by the way'): *una de nosotros es vegetariana y otro es alérgico al marisco*.",
        ],
        explanation:
          "The caller books a table for four at 9:30 and explains that **one guest is vegetarian** (*una de nosotros es vegetariana*) and **another is allergic to seafood** (*otro es alérgico al marisco*). A common comprehension trap is misreading *alérgico al marisco* as liking seafood.",
      },
      {
        id: "social-fitness-health-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "eating-out-and-complaints",
        question:
          "Complete this Grade-9 restaurant blog conclusion accurately: *«Si _______ a esa ciudad el próximo verano, sin duda _______ otra vez la paella de verduras.»*",
        options: [
          "volvería … pediría",
          "volviera … pediría",
          "vuelva … pediría",
          "volviera … pedí",
        ],
        answerIndex: 1,
        hints: [
          "Hypothetical Type-2 *si* clause: NEVER place the conditional (*volvería*) or present subjunctive (*vuelva*) right after **si**!",
          "Pair **Si + imperfect subjunctive (-ra)** with **conditional (-ía)**.",
        ],
        explanation:
          "**Volviera … pediría** follows the exact Grade-9 Type-2 *si*-clause law (**Si + imperfect subjunctive → conditional**: 'If I returned…, I would order…'). Putting conditional right after *si* (*Si volvería…*) or mixing imperfect subjunctive with preterite (*pedí*) breaks tense harmony.",
      },
    ],
  },
];
