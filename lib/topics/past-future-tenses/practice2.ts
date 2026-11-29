import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  {
    id: "past-future-tenses-p3",
    title: "Written Paper 3 — Guided Translations, Tense Transformations & Short Writing",
    questions: [
      {
        id: "past-future-tenses-p3-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "preterite-irregs-and-accents",
        marks: 3,
        question:
          "Translation Practice — Preterite Accents & *-gar* Spelling Shifts.\nTranslate these three sentences into accurate **Spanish**:\n1. Yesterday I played tennis and paid for the court.\n2. My father spoke with the coach after the match.\n3. Last night I arrived home at nine o'clock.",
        hints: [
          "Sentence 1 & 3: Verbs ending in *-gar* (*jugar, pagar, llegar*) insert a silent *u* before *-é* in the *yo* Preterite (**-gué**).",
          "Sentence 2: Regular 3rd-person singular *-ar* Preterite requires a written accent on **-ó** (*habló*, NOT *hablo*!).",
        ],
        modelAnswer:
          "1. Ayer jugué al tenis y pagué la pista.\n2. Mi padre habló con el entrenador después del partido.\n3. Anoche llegué a casa a las nueve.",
        markScheme: [
          {
            point: "Accurately forms yo Preterite *-gar* shifts jugué (al tenis) and pagué.",
            keywords: ["jugue", "pague"],
          },
          {
            point: "Uses accented 3rd-person singular Preterite habló with con el entrenador.",
            keywords: ["hablo con el entrenador", "mi padre hablo"],
          },
          {
            point: "Uses yo Preterite llegué a casa with anoche and a las nueve.",
            keywords: ["llegue a casa", "anoche llegue"],
          },
        ],
        commonError:
          "Writing *jugé / pagé / llegé* (forgetting *g → gu* before *-é*) or dropping the accent in *hablo* ('I speak' instead of 'he spoke').",
      },
      {
        id: "past-future-tenses-p3-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "imperfect-and-contrast",
        marks: 3,
        question:
          "Translation Practice — The Only Three Irregular Imperfect Verbs (*ser, ir, ver*).\nTranslate these three childhood memories into accurate **Spanish**:\n1. When I was young, my town was very peaceful.\n2. Every Saturday my siblings and I went to the library.\n3. We always watched documentaries together in the evening.",
        hints: [
          "Remember the **SIV** mnemonic for the ONLY three irregular Imperfect verbs: *ser → era*, *ir → iba*, *ver → veía*.",
          "Check the mandatory written accents in *nosotros*: **íbamos** and **veíamos** (keeping the *-e-* in *ver*!).",
        ],
        modelAnswer:
          "1. Cuando era joven, mi pueblo era muy tranquilo.\n2. Todos los sábados mis hermanos y yo íbamos a la biblioteca.\n3. Siempre veíamos documentales juntos por la tarde.",
        markScheme: [
          {
            point: "Uses irregular Imperfect era accurately for childhood background and town description.",
            keywords: ["cuando era", "mi pueblo era", "mi ciudad era"],
          },
          {
            point: "Uses accented nosotros Imperfect of ir (íbamos a la biblioteca).",
            keywords: ["ibamos a la biblioteca", "ibamos"],
          },
          {
            point: "Uses irregular nosotros Imperfect of ver keeping the -e- (veíamos).",
            keywords: ["veiamos documentales", "veiamos"],
          },
        ],
        commonError:
          "Using Preterite *fuimos / vimos* for repeated childhood habits, omitting the accent on *íbamos*, or dropping the *-e-* to write *víamos*.",
      },
      {
        id: "past-future-tenses-p3-q03",
        kind: "written",
        difficulty: "warmup",
        guideRef: "perfect-and-pluperfect",
        marks: 3,
        question:
          "Translation Practice — Present Perfect & Irregular Past Participles.\nTranslate these three sentences into accurate **Spanish**:\n1. Today I have written two essays for school.\n2. My sister has opened all the windows in the flat.\n3. Have you ever seen a flamenco show in Seville? (*tú*)",
        hints: [
          "Always use auxiliary **haber** (*he, has, ha*), NEVER *tener* ('to own'), and keep every participle invariable in **-o**.",
          "Recall *REVV MAC PHDD* irregular participles: *escribir → escrito*, *abrir → abierto*, *ver → visto*.",
        ],
        modelAnswer:
          "1. Hoy he escrito dos redacciones para el instituto.\n2. Mi hermana ha abierto todas las ventanas del piso.\n3. ¿Alguna vez has visto un espectáculo de flamenco en Sevilla?",
        markScheme: [
          {
            point: "Combines yo Present of haber (he) with irregular participle escrito.",
            keywords: ["he escrito"],
          },
          {
            point: "Combines ha with invariable irregular participle abierto (never abierta / abiertas).",
            keywords: ["ha abierto"],
          },
          {
            point: "Forms the tú question with ¿Alguna vez…? and has visto.",
            keywords: ["has visto"],
          },
        ],
        commonError:
          "Regularising participles (*escribido, abrido, vido*), writing *tengo escrito*, or adding feminine plural agreement (*ha abiertas*).",
      },
      {
        id: "past-future-tenses-p3-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "preterite-irregs-and-accents",
        marks: 4,
        question:
          "Edexcel Paper 2 Q8 Manipulation — Strong Stems & Sandal Shifts.\nRewrite each Present-tense sentence in the **Preterite** (keeping the exact same subject and replacing the time marker):\n1. *Hoy hago los deberes antes de cenar.* → **Ayer…**\n2. *Mi primo tiene un accidente en bicicleta.* → **El domingo pasado…**\n3. *Mis padres traen fruta fresca del mercado.* → **Anoche…**\n4. *El camarero sirve la sopa muy caliente.* → **En la cena de ayer…**",
        hints: [
          "Sentences 1–3 use unaccented strong stems: *hacer → hic-*, *tener → tuv-*, *traer → traj-* (remember *j*-stems drop the *i* in **-eron**!).",
          "Sentence 4 (*servir*) is an *-ir* sandal stem-changer: shift *e → i* in 3rd-person singular and keep the accent on **-ió**!",
        ],
        modelAnswer:
          "1. Ayer hice los deberes antes de cenar.\n2. El domingo pasado mi primo tuvo un accidente en bicicleta.\n3. Anoche mis padres trajeron fruta fresca del mercado.\n4. En la cena de ayer el camarero sirvió la sopa muy caliente.",
        markScheme: [
          {
            point: "Transforms hago into unaccented strong i-stem hice.",
            keywords: ["hice"],
          },
          {
            point: "Transforms tiene into unaccented strong u-stem tuvo.",
            keywords: ["tuvo"],
          },
          {
            point: "Transforms traen into j-stem trajeron (dropping i in -eron).",
            keywords: ["trajeron"],
          },
          {
            point: "Transforms sirve into accented *-ir* sandal Preterite sirvió.",
            keywords: ["sirvio"],
          },
        ],
        commonError:
          "Adding false accents to strong preterites (*hicé, tuvó*), writing *trajieron* with an extra *i*, or forgetting the *e → i* sandal shift in *servió*.",
      },
      {
        id: "past-future-tenses-p3-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "simple-future-and-conditional",
        marks: 4,
        question:
          "Translation Practice — Shared Irregular Stems in Simple Future & Conditional.\nTranslate these four sentences into accurate **Spanish**:\n1. In three years' time I will have my driving licence.\n2. Next summer there will be more concerts in the park.\n3. We would leave early if there were less traffic.\n4. My cousins would tell the truth immediately.",
        hints: [
          "Sentence 1 & 2: Use **dentro de tres años** (never *en tres años*), irregular stem *tendr-* (*tendré*), and invariable singular **habrá** ('there will be').",
          "Sentence 3 & 4: Use shared irregular stems *saldr-* (**saldríamos**) and *dir-* (**dirían**) with accented Conditional endings.",
        ],
        modelAnswer:
          "1. Dentro de tres años tendré el carné de conducir.\n2. El verano que viene habrá más conciertos en el parque.\n3. Saldríamos temprano si hubiera menos tráfico.\n4. Mis primos dirían la verdad inmediatamente.",
        markScheme: [
          {
            point: "Uses dentro de tres años and irregular Simple Future tendré.",
            keywords: ["dentro de tres anos tendre", "tendre"],
          },
          {
            point: "Uses invariable singular impersonal Future habrá (never habrán).",
            keywords: ["habra mas conciertos", "habra"],
          },
          {
            point: "Uses Cushion-d irregular Conditional saldríamos.",
            keywords: ["saldriamos"],
          },
          {
            point: "Uses short-stem irregular Conditional dirían.",
            keywords: ["dirian"],
          },
        ],
        commonError:
          "Regularising irregular stems (*teneré, haberán, saliríamos, decirían*), pluralising *habrá* before *conciertos*, or writing *en tres años* instead of *dentro de tres años*.",
      },
      {
        id: "past-future-tenses-p3-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "grade9-verbal-idioms",
        marks: 4,
        question:
          "Grade-9 Verbal Idiom Upgrade — Rewrite each everyday Spanish sentence using the high-scoring idiom specified in brackets:\n1. *He terminado mi proyecto hace un momento.* (**acabar de** + infinitive)\n2. *Normalmente estudio en mi dormitorio por la tarde.* (**soler** + infinitive)\n3. *Practico la natación desde el año 2022 — hace cuatro años.* (**llevar** + time + gerund)\n4. *Visitaré Granada otra vez el próximo verano.* (**volver a** + infinitive in Simple Future)",
        hints: [
          "Check every helper formula carefully: **acabo de + inf.**, **suelo + inf.** (*o → ue*), **llevo + time + gerund**, **volveré a + inf.**",
          "Keep *terminar*, *estudiar*, and *visitar* in the infinitive, and turn *practicar* into its *-ando* gerund!",
        ],
        modelAnswer:
          "1. Acabo de terminar mi proyecto.\n2. Suelo estudiar en mi dormitorio por la tarde.\n3. Llevo cuatro años practicando la natación.\n4. El próximo verano volveré a visitar Granada.",
        markScheme: [
          {
            point: "Rewrites item 1 accurately using acabo de + infinitive terminar.",
            keywords: ["acabo de terminar"],
          },
          {
            point: "Rewrites item 2 accurately using stem-changed suelo + infinitive estudiar.",
            keywords: ["suelo estudiar"],
          },
          {
            point: "Rewrites item 3 accurately using llevo cuatro años + gerund practicando / nadando.",
            keywords: ["llevo cuatro anos practicando", "llevo cuatro anos nadando"],
          },
          {
            point: "Rewrites item 4 accurately using Simple Future volveré a + infinitive visitar.",
            keywords: ["volvere a visitar"],
          },
        ],
        commonError:
          "Forgetting mandatory prepositions (*acabo terminar* or *volveré visitar*) or writing a bare infinitive after *llevar + time* (*llevo cuatro años practicar*).",
      },
      {
        id: "past-future-tenses-p3-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "imperfect-and-contrast",
        marks: 4,
        question:
          "Edexcel Paper 2 Q6 Short Narrative (60–75 words in **Spanish**) — An Unexpected Incident on a School Trip.\nWrite 4–5 sentences in **Spanish** narrating a surprising incident during a class excursion last month. Cover all four elements:\n- set the clock time and background weather in the **Imperfect**\n- describe what your class was doing (**mientras** + **Imperfect**)\n- narrate the sudden interruption (**de repente** + **Preterite**, e.g. *hubo*, *empezó*, or a strong preterite)\n- explain how your teacher solved the situation and how everyone reacted (**Preterite**)",
        hints: [
          "Background video: *Eran las diez de la mañana y hacía mucho viento… Mientras nuestra clase sacaba fotos…*",
          "Interrupting snapshot + resolution: *…de repente hubo una tormenta y empezó a llover. Por suerte, nuestra profesora encontró… y todos lo pasamos genial.*",
        ],
        modelAnswer:
          "El mes pasado fuimos de excursión a Segovia con el instituto. Eran las diez de la mañana y hacía bastante viento en la plaza. Mientras nuestra clase sacaba fotos delante del acueducto, de repente hubo un chaparrón fuerte y empezó a granizar. Por suerte, nuestra profesora encontró un café acogedor, nos invitó a un chocolate caliente y todos nos reímos mucho de la aventura.",
        markScheme: [
          {
            point: "Sets past clock time and weather scenery accurately in the Imperfect.",
            keywords: ["eran las", "era la una", "hacia", "llovia", "habia"],
          },
          {
            point: "Describes the ongoing background action using mientras + Imperfect.",
            keywords: ["sacaba", "caminaba", "visitaba", "escuchaba", "estaba", "paseaba", "hablaba"],
          },
          {
            point: "Introduces the sudden interruption in the Preterite (e.g. hubo, empezó, sonó, se rompió, perdí).",
            keywords: ["hubo", "empezo", "sono", "perdi", "se rompio", "cayo", "aparecio"],
          },
          {
            point: "Narrates the resolution and group reaction accurately in the Preterite.",
            keywords: ["encontro", "ayudo", "invito", "decidio", "volvimos", "reimos", "pasamos", "fue"],
          },
        ],
        commonError:
          "Writing *fueron las diez* instead of **eran las diez**, or using Preterite after *mientras* (*mientras sacó fotos*).",
      },
      {
        id: "past-future-tenses-p3-q08",
        kind: "written",
        difficulty: "core",
        guideRef: "perfect-and-pluperfect",
        marks: 4,
        question:
          "Edexcel Paper 3 Speaking Follow-Up (Spanish) — Recent School Achievements.\nAn examiner asks what you have accomplished this academic year. Write 4 sentences in **Spanish** covering:\n- two concrete achievements using the **Present Perfect** (including at least one irregular participle)\n- one negative Perfect statement using **todavía no** + direct object pronoun placed before *haber*\n- one past-before-past contrast using the **Pluperfect** (*nunca había + participle*)\n- a proud personal evaluation of this school year",
        hints: [
          "Combine *este curso / este trimestre* with irregular participles (*he hecho, hemos escrito, he descubierto*) and keep *todavía no lo he…* strictly unsplit!",
          "Add a past flash for top marks: *…ganamos un concurso que nunca habíamos ganado antes.*",
        ],
        modelAnswer:
          "Este curso escolar he trabajado muchísimo y he hecho un proyecto científico sobre energías limpias con mi equipo. Además, hemos escrito varios artículos para la revista del instituto. Todavía no lo he terminado todo, pero el mes pasado ganamos un premio que nunca habíamos ganado antes. Estoy muy orgulloso porque este año ha sido sumamente gratificante.",
        markScheme: [
          {
            point: "Uses Present Perfect with at least one accurate irregular participle.",
            keywords: ["he hecho", "he escrito", "he visto", "he puesto", "he descubierto", "he vuelto", "hemos hecho", "hemos escrito"],
          },
          {
            point: "Places todavía no and object pronoun before haber without splitting the compound verb.",
            keywords: ["todavia no lo he", "todavia no la he", "todavia no los he", "todavia no he", "todavia no hemos"],
          },
          {
            point: "Includes an accurate Pluperfect past-before-past clause.",
            keywords: ["nunca habia", "ya habia", "habiamos"],
          },
          {
            point: "Concludes with a clear personal evaluation of the year.",
            keywords: ["orgulloso", "orgullosa", "gratificante", "contento", "contenta", "satisfecho", "ha sido"],
          },
        ],
        commonError:
          "Splitting *haber* and the participle (*he todavía no terminado* or *he lo hecho*) or slipping into Present Perfect (*nunca he ganado*) after a Preterite verb.",
      },
      {
        id: "past-future-tenses-p3-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "simple-future-and-conditional",
        marks: 4,
        question:
          "Written Advice Practice (Spanish) — Helping an Overwhelmed Friend.\nYour Spanish penfriend writes that they feel stressed about upcoming exams and unsure about next year. Write 4–5 sentences in **Spanish** giving encouraging, structured advice:\n- open with a polite Conditional advice frame (**En tu lugar** or **Yo que tú** + Conditional)\n- suggest two practical actions using irregular-stem Conditionals (**podrías / tendrías que / harías / pondrías**)\n- reassure them about next summer using at least two **Simple Future** verbs (at least one irregular stem!)\n- include an accurate future time expression (**dentro de + time** or **el año que viene**)",
        hints: [
          "Open with *En tu lugar, yo organizaría…* and include Cushion-*-d-* / drop-*-e-* Conditionals (*podrías repasar…, tendrías que dormir…*).",
          "Keep *tú* Simple Future endings accented on **-ás**: *aprobarás, tendrás, podrás, harás*.",
          "Remember 'in a few months' time' is **dentro de unos meses** — NEVER *en unos meses*!",
        ],
        modelAnswer:
          "En tu lugar, yo organizaría un horario realista con descansos cortos para no agobiarme tanto. Además, podrías repasar en grupo con tus compañeros y tendrías que dormir ocho horas cada noche. No te preocupes: dentro de unos meses aprobarás todos los exámenes, tendrás mucha más libertad y podrás elegir las asignaturas que te apasionen. ¡Estoy seguro de que harás un trabajo magnífico!",
        markScheme: [
          {
            point: "Opens with En tu lugar / Yo que tú followed by an accurate Conditional verb.",
            keywords: ["organizaria", "hablaria", "estudiaria", "haria", "planificaria", "descansaria"],
          },
          {
            point: "Uses irregular-stem Conditionals accurately to give advice.",
            keywords: ["podrias", "tendrias", "harias", "pondrias", "sabrias", "saldrias"],
          },
          {
            point: "Reassures with Simple Future verbs including an irregular stem.",
            keywords: ["tendras", "podras", "haras", "habra", "sabras", "saldras", "vendras"],
          },
          {
            point: "Includes an idiomatic future time marker (dentro de… / el año que viene).",
            keywords: ["dentro de", "el ano que viene", "el proximo verano", "en el futuro"],
          },
        ],
        commonError:
          "Regularising irregular stems (*poderías, tenerías, hacerás*), dropping the accent on *tú* Future *-ás*, or translating 'in a few months' literally as *en unos meses*.",
      },
      {
        id: "past-future-tenses-p3-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "grade9-verbal-idioms",
        marks: 5,
        question:
          "Edexcel Paper 2 Q7 Mini-Essay (85–110 words in **Spanish**) — Learning Languages Across Time.\nWrite a blog post for your school website about learning a foreign language. Address all five elements in **Spanish**:\n- when you started learning and what early lessons **used to be like** (**Preterite + Imperfect**)\n- **how long you have been learning** it (**llevar + time + gerund** OR **Present + desde hace**)\n- something you **have just discovered** or **keep on doing** (**acabar de + inf.** or **seguir + gerund**)\n- one accurate **preposition + infinitive** phrase (**antes de / después de / al / sin + inf.**)\n- your future language ambitions pairing **Simple Future** with **Conditional**",
        hints: [
          "Past opening: *Hace cinco años empecé a estudiar español; al principio las clases eran difíciles y yo solía cometer errores.*",
          "Present idioms: *Llevo cinco años aprendiendo…, sigo viendo películas… y acabo de descubrir…*",
          "Check that *antes de / después de / sin* takes an **infinitive** (*antes de acostarme*), then finish with *viajaré / estudiaré* + *me encantaría*.",
        ],
        modelAnswer:
          "Hace cinco años empecé a estudiar español en el instituto; al principio las clases eran exigentes porque había mucho vocabulario nuevo y yo solía equivocarme con los acentos. Sin embargo, hoy llevo cinco años aprendiendo el idioma y sigo viendo películas hispanas cada semana para mejorar mi pronunciación. Además, acabo de descubrir un pódcast juvenil fascinante. Antes de acostarme, repaso diez verbos nuevos cada noche. Dentro de dos años viajaré a Andalucía para practicar con hablantes nativos y me encantaría estudiar traducción en la universidad.",
        markScheme: [
          {
            point: "Combines Preterite starting point with Imperfect description or past habit.",
            keywords: ["empece", "comence", "eran", "habia", "solia", "estudiaba"],
          },
          {
            point: "States ongoing duration idiomatically with llevar + gerund or Present + desde hace.",
            keywords: ["llevo", "desde hace"],
          },
          {
            point: "Deploys acabar de + infinitive or seguir + gerund accurately.",
            keywords: ["acabo de", "sigo viendo", "sigo estudiando", "sigo aprendiendo", "sigo practicando", "sigo leyendo"],
          },
          {
            point: "Follows a preposition strictly with an infinitive (never a gerund).",
            keywords: ["antes de acostarme", "antes de dormir", "despues de cenar", "al escuchar", "sin mirar", "para mejorar", "para practicar"],
          },
          {
            point: "Combines Simple Future and Conditional for future ambitions.",
            keywords: ["viajare", "estudiare", "hablare", "ire", "hare", "me encantaria", "me gustaria", "querria"],
          },
        ],
        commonError:
          "Writing *he estado estudiando por cinco años*, placing a gerund after a preposition (*antes de acostándome*), or writing an infinitive after *seguir* (*sigo ver*).",
      },
    ],
  },
  {
    id: "past-future-tenses-p4",
    title: "Written Paper 4 — Error Auditing, Aspect Contrasts & Grade-9 Extended Writing",
    questions: [
      {
        id: "past-future-tenses-p4-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "preterite-irregs-and-accents",
        marks: 3,
        question:
          "Examiner Proofreading Audit (Paper 2 Q8) — Preterite Spelling, Sandal & Strong Stems.\nA Year 11 student made Preterite spelling/stem mistakes in each sentence below. Rewrite all three sentences in **100% accurate Spanish**:\n1. *Ayer yo buscé mis apuntes por toda la casa.*\n2. *Anoche los niños dormieron nueve horas seguidas.*\n3. *El lunes mis amigos dijieron que Elena hico la cena.*",
        hints: [
          "Sentence 1: *-car* verbs change *c → qu* before *-é* in *yo* Preterite; Sentence 2: *-ir* verb *dormir* shifts *o → u* in 3rd-person Preterite.",
          "Sentence 3: *J*-stems (*dij-*) drop the *i* in **-eron**, and *hacer* shifts *c → z* before *-o* with ZERO accents!",
        ],
        modelAnswer:
          "1. Ayer yo busqué mis apuntes por toda la casa.\n2. Anoche los niños durmieron nueve horas seguidas.\n3. El lunes mis amigos dijeron que Elena hizo la cena.",
        markScheme: [
          {
            point: "Corrects buscé to busqué (*c → qu* before *-é*).",
            keywords: ["busque"],
          },
          {
            point: "Corrects dormieron to durmieron (*o → u* sandal shift).",
            keywords: ["durmieron"],
          },
          {
            point: "Corrects dijieron → dijeron and hico → hizo (zero accents!).",
            keywords: ["dijeron", "hizo"],
          },
        ],
        commonError:
          "Leaving *dijieron* with an extra *i*, writing *hizó* with an illegal accent, or forgetting that *dormir* is an *-ir* sandal verb.",
      },
      {
        id: "past-future-tenses-p4-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "perfect-and-pluperfect",
        marks: 3,
        question:
          "Examiner Proofreading Audit — Compound Tenses & Unbreakable Glue Rule.\nEach sentence below contains an error in its Present Perfect verb phrase. Write ONLY the **corrected Spanish verb phrase** (including *no* where needed) for each sentence and add a brief reason:\n1. *Esta semana tengo escribido dos cartas formales.*\n2. *He no visto nunca esa obra de teatro.*\n3. *Mis hermanas han vueltos temprano del viaje.*",
        hints: [
          "Never use *tener* as the Perfect auxiliary, and check irregular participles (*escribir*, *volver*).",
          "Keep *haber* + past participle glued together (*no* goes strictly BEFORE *he*), and keep participles after *haber* invariable in **-o**!",
        ],
        modelAnswer:
          "1. he escrito — use auxiliary haber (never tener) plus the irregular participle escrito.\n2. no he visto — place no before haber so auxiliary and participle stay unsplit.\n3. han vuelto — past participles after haber are always invariable (-o).",
        markScheme: [
          {
            point: "Replaces tengo escribido with auxiliary he + irregular participle escrito.",
            keywords: ["he escrito"],
          },
          {
            point: "Places no strictly before he visto without splitting the compound verb.",
            keywords: ["no he visto"],
          },
          {
            point: "Keeps irregular participle vuelto invariable in -o after han.",
            keywords: ["han vuelto"],
          },
        ],
        commonError:
          "Keeping *he no visto* (English word order) or changing *vuelto* to *vueltas* to match feminine plural *mis hermanas*.",
      },
      {
        id: "past-future-tenses-p4-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "simple-future-and-conditional",
        marks: 4,
        question:
          "Examiner Proofreading Audit — Irregular Future & Conditional Stems + Time Markers.\nSpot every tense-stem or time-marker mistake below and write ONLY the **corrected Spanish phrase(s)** for each item:\n1. *En cinco años teneré mi propio taller de diseño.*\n2. *Mañana haberán tormentas fuertes en la costa.*\n3. *Si pudiera, yo hacería voluntariado en Perú.*\n4. *El sábado mis tíos venirán y nosotros poderemos cenar juntos.*",
        hints: [
          "Fix the future-time Anglicism *en cinco años* → **dentro de cinco años**, and keep impersonal *haber* singular (**habrá**).",
          "Apply the 12 shared irregular stems: *tendr-*, *habr-*, *har-*, *vendr-*, and *podr-* (remember *nosotros* Future has NO accent!).",
        ],
        modelAnswer:
          "1. Dentro de cinco años tendré\n2. habrá\n3. haría\n4. vendrán … podremos",
        markScheme: [
          {
            point: "Replaces en cinco años with dentro de cinco años and regularised teneré with tendré.",
            keywords: ["dentro de cinco anos tendre", "tendre"],
          },
          {
            point: "Replaces plural regularised haberán with invariable singular habrá.",
            keywords: ["habra"],
          },
          {
            point: "Replaces regularised hacería with ultra-short irregular Conditional haría.",
            keywords: ["haria"],
          },
          {
            point: "Corrects venirán → vendrán and poderemos → podremos (zero accent on nosotros Future!).",
            keywords: ["vendran", "podremos"],
          },
        ],
        commonError:
          "Forgetting to change *en cinco años* to *dentro de cinco años*, pluralising *habrán*, or adding an illegal accent on *podrémos*.",
      },
      {
        id: "past-future-tenses-p4-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "grade9-verbal-idioms",
        marks: 4,
        question:
          "Examiner Proofreading Audit — Verbal Periphrases & Prepositions.\nEach sentence contains an Anglicism or verb-form error. Write the **corrected Spanish verbal idiom phrase** for each item:\n1. *He estado tocando la guitarra por seis años.* (use **llevar**)\n2. *Después de cenando, sigo estudiar historia.*\n3. *Acabamos a llegar del aeropuerto.*\n4. *Llevo dos semanas no comiendo chocolate.*",
        hints: [
          "Item 1 & 4: Positive ongoing duration uses **llevar + time + gerund**; negative duration swaps the gerund for **sin + infinitive**!",
          "Item 2 & 3: Prepositions (*después de*) ALWAYS take the **infinitive**, *seguir* ALWAYS takes the **gerund**, and *acabar* takes **de**!",
        ],
        modelAnswer:
          "1. Llevo seis años tocando la guitarra.\n2. Después de cenar, sigo estudiando.\n3. Acabamos de llegar.\n4. Llevo dos semanas sin comer chocolate.",
        markScheme: [
          {
            point: "Replaces literal calque with llevo seis años tocando.",
            keywords: ["llevo seis anos tocando"],
          },
          {
            point: "Pairs preposition + infinitive (después de cenar) with seguir + gerund (sigo estudiando).",
            keywords: ["despues de cenar", "sigo estudiando"],
          },
          {
            point: "Uses exact preposition de in acabamos de llegar.",
            keywords: ["acabamos de llegar"],
          },
          {
            point: "Uses negative duration pattern sin comer (sin + infinitive).",
            keywords: ["sin comer"],
          },
        ],
        commonError:
          "Writing *llevo dos semanas sin comiendo* (gerund after preposition *sin*) or leaving *sigo estudiar* instead of *sigo estudiando*.",
      },
      {
        id: "past-future-tenses-p4-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "imperfect-and-contrast",
        marks: 4,
        question:
          "Aspect & Meaning Contrast (Translation + Grammar Analysis).\nTranslate ALL FOUR Spanish sentences into **English** and explain briefly how the switch from Imperfect to Preterite changes the meaning in each pair:\n- **Pair A**: (1) *Cuando llegué, había mucha gente en la plaza.* vs (2) *De repente hubo un incendio en el edificio.*\n- **Pair B**: (1) *Yo sabía la respuesta durante todo el examen.* vs (2) *Ayer por la tarde supe la verdad.*",
        hints: [
          "Pair A contrasts static background scenery (*había* = 'there were') with a sudden bounded occurrence (*hubo* = 'there was / broke out').",
          "Pair B contrasts an ongoing mental state of knowledge (*sabía* = 'I knew') with the exact instant discovery occurred (*supe* = 'I found out').",
        ],
        modelAnswer:
          "Pair A: (1) 'When I arrived, there were lots of people in the square' — había (Imperfect) describes ongoing background scenery. (2) 'Suddenly there was a fire in the building' — hubo (Preterite) reports a single sudden event.\nPair B: (1) 'I knew the answer throughout the whole exam' — sabía (Imperfect) expresses an ongoing state of knowledge. (2) 'Yesterday afternoon I found out the truth' — supe (Preterite) marks the exact completed moment knowledge began.",
        markScheme: [
          {
            point: "Translates había accurately and identifies its background/scenery function.",
            keywords: ["background", "scenery", "description", "scene"],
          },
          {
            point: "Translates hubo accurately and identifies its sudden/completed event function.",
            keywords: ["event", "sudden", "occurred", "broke out"],
          },
          {
            point: "Translates sabía as 'knew' and links it to an ongoing mental state.",
            keywords: ["knew", "state"],
          },
          {
            point: "Translates supe as 'found out / learned' and links it to the moment of discovery.",
            keywords: ["found out", "discovered", "learned"],
          },
        ],
        commonError:
          "Translating both *sabía* and *supe* identically as 'knew' or claiming *había* and *hubo* are completely interchangeable.",
      },
      {
        id: "past-future-tenses-p4-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "perfect-and-pluperfect",
        marks: 4,
        question:
          "Edexcel Paper 2 Q6 Timeline Narrative (60–75 words in **Spanish**) — Missing a Coach and Saving the Trip.\nWrite 4–5 sentences in **Spanish** about a travel hiccup linking three past layers and a future plan:\n- explain what **had already happened** before you arrived at the station (**Pluperfect**, e.g. *ya había salido / cerrado*)\n- narrate what you **did next** using at least two **Preterite** verbs (including one strong stem like *pude, tuve, fui, puse*)\n- state what you **have done since** arriving at your destination (**Present Perfect** with an irregular participle)\n- say what you **will do** next time to avoid delays (**Simple Future**)",
        hints: [
          "Layer 1 & 2: *Cuando llegué a la estación, el autocar ya había salido… Al principio me puse nervioso, pero fui a la taquilla y pude…*",
          "Layer 3 & 4: *Por suerte, ya he escrito a mi familia / he hecho el registro… La próxima vez saldré antes y no tendré problemas.*",
        ],
        modelAnswer:
          "Ayer por la mañana llegué a la estación de autobuses cinco minutos tarde y el autocar ya había salido hacia Córdoba. Al principio me puse muy nervioso, pero fui corriendo a la taquilla y pude cambiar mi billete para el servicio siguiente. Por suerte, ya he llegado al hotel y he escrito un mensaje a mi familia para tranquilizarlos. La próxima vez saldré de casa media hora antes y no tendré ningún retraso.",
        markScheme: [
          {
            point: "Uses an accurate Pluperfect clause for the event that occurred earlier.",
            keywords: ["habia salido", "habia cerrado", "habia partido", "habia empezado", "habian"],
          },
          {
            point: "Uses unaccented strong-stem Preterite verbs to narrate the response.",
            keywords: ["puse", "fui", "pude", "tuve", "dije", "hice", "estuve"],
          },
          {
            point: "Uses Present Perfect with an accurate (ideally irregular) past participle.",
            keywords: ["he escrito", "he hecho", "he visto", "he puesto", "he vuelto", "he llegado", "he conseguido"],
          },
          {
            point: "Concludes with a Simple Future plan for next time.",
            keywords: ["saldre", "tendre", "llegare", "comprare", "ire", "hare", "volvere"],
          },
        ],
        commonError:
          "Using Present Perfect (*ya ha salido*) instead of Pluperfect (*ya había salido*) inside a past narrative, or putting accents on *fuí / pudé*.",
      },
      {
        id: "past-future-tenses-p4-q07",
        kind: "written",
        difficulty: "challenge",
        guideRef: "simple-future-and-conditional",
        marks: 4,
        question:
          "Grade-9 Reported Speech Backshift & Compound Stems.\nTranslate these four high-level sentences into accurate **Spanish**:\n1. Yesterday Lucía promised that she would come to the festival.\n2. My teacher said that we would know the results on Friday.\n3. If I won a scholarship, I would maintain my Spanish every day.\n4. It would be worth visiting the museum before leaving the city.",
        hints: [
          "Sentences 1 & 2: Past reported speech (*prometió que…, dijo que…*) shifts Future → **Conditional** (*vendría*, *sabríamos*).",
          "Sentence 3: Compound verb *mantener* inherits *tener*'s stem (**mantendría**) after *Si ganara…*.",
          "Sentence 4: Use the guide's Cushion-*-d-* idiom **valdría la pena** + infinitive, and remember **antes de** ALWAYS takes the **infinitive**!",
        ],
        modelAnswer:
          "1. Ayer Lucía prometió que vendría al festival.\n2. Mi profesor dijo que sabríamos los resultados el viernes.\n3. Si ganara una beca, mantendría mi español todos los días.\n4. Valdría la pena visitar el museo antes de salir de la ciudad.",
        markScheme: [
          {
            point: "Backshifts Future → Conditional using irregular stem vendría.",
            keywords: ["prometio que vendria", "vendria"],
          },
          {
            point: "Backshifts Future → Conditional using irregular stem sabríamos.",
            keywords: ["dijo que sabriamos", "sabriamos"],
          },
          {
            point: "Applies compound-verb irregular stem mantendría in Conditional.",
            keywords: ["mantendria"],
          },
          {
            point: "Uses valdría la pena and preposition + infinitive (antes de salir / dejar).",
            keywords: ["valdria la pena", "antes de salir", "antes de dejar"],
          },
        ],
        commonError:
          "Failing to backshift into Conditional (*prometió que vendrá*), regularising compound stems (*mantenería*), or writing *antes de saliendo*.",
      },
      {
        id: "past-future-tenses-p4-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "imperfect-and-contrast",
        marks: 5,
        question:
          "Edexcel Paper 2 Q7 Contrast Article (95–120 words in **Spanish**) — How My Neighbourhood Has Changed.\nWrite a magazine article in **Spanish** contrasting your neighbourhood ten years ago with today and the future. Cover all five points:\n- what your neighbourhood **used to look like** ten years ago (at least 3 **Imperfect** verbs, including *era* and *había*)\n- one major development project completed recently (**Preterite**, e.g. *construyeron, abrieron, hicieron*)\n- what local residents **have done** this year to improve green spaces (**Present Perfect**)\n- how neighbours **continue enjoying** or **have been organising** community life today (**seguir / llevar + gerund**)\n- what your neighbourhood **will be like** in ten years' time (**dentro de diez años** + **Simple Future** including **habrá**)",
        hints: [
          "Paragraph 1: Contrast static past scenery (*era pequeño, había pocos edificios, jugábamos*) with a bounded Preterite milestone (*en 2023 construyeron… y abrieron…*).",
          "Paragraph 2: Connect recent Present Perfect action (*este año hemos plantado / hemos puesto*) with ongoing periphrases (*siguen disfrutando, llevan meses organizando*).",
          "Paragraph 3: Close with *Dentro de diez años mi barrio será… y habrá…* (never *en diez años* or *habrán*!).",
        ],
        modelAnswer:
          "Hace diez años mi barrio era mucho más pequeño y tranquilo: había pocos bloques de pisos, las calles estaban casi vacías y los niños jugábamos en la plaza cada tarde. Sin embargo, en 2023 las autoridades construyeron una línea nueva de tranvía y abrieron un centro cultural moderno que transformó toda la zona. Este año los vecinos hemos plantado cien árboles y hemos puesto bancos reciclados en el parque. Hoy muchas familias siguen disfrutando de los jardines y llevan meses organizando mercados ecológicos. Dentro de diez años el barrio será aún más sostenible y habrá carriles bici seguros en cada avenida.",
        markScheme: [
          {
            point: "Sets past neighbourhood scenery with accurate Imperfect verbs (including era / había).",
            keywords: ["era", "habia", "estaban", "jugabamos", "viviamos", "tenia"],
          },
          {
            point: "Narrates a completed modern change in the Preterite (e.g. construyeron, abrieron, hicieron).",
            keywords: ["construyeron", "abrieron", "transformo", "crearon", "hicieron", "pusieron", "cambio"],
          },
          {
            point: "Reports recent local improvements using Present Perfect (hemos / han + participle).",
            keywords: ["hemos plantado", "hemos puesto", "hemos hecho", "han creado", "han abierto", "han construido", "hemos"],
          },
          {
            point: "Deploys a continuity or duration idiom (seguir / llevar + gerund).",
            keywords: ["siguen", "sigo", "seguimos", "llevan", "llevo", "llevamos"],
          },
          {
            point: "Predicts the future using dentro de diez años and Simple Future (será / habrá).",
            keywords: ["dentro de diez anos", "habra", "sera"],
          },
        ],
        commonError:
          "Writing *construieron* instead of vowel-bridge **construyeron**, pluralising *habrán carriles*, or writing *en diez años* instead of *dentro de diez años*.",
      },
      {
        id: "past-future-tenses-p4-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "grade9-verbal-idioms",
        marks: 5,
        question:
          "Edexcel Paper 2 Q7 Extended Writing (110–135 words in **Spanish**) — Healthy Habits Across Three Time Frames.\nWrite an article for a youth health magazine covering all five points in **Spanish**:\n- unhealthy routines you **used to have** when you were younger (**solía + inf.** + **Imperfect**)\n- a turning-point moment that made you change (**Preterite** paired with **al + infinitive** or **mientras + Imperfect**)\n- **how long you have been following** a healthier routine AND one bad habit you **have gone without** (**llevar + time + gerund** + **llevar + time + sin + inf.**)\n- a recent fitness or cooking milestone (**acabar de + inf.** or **Present Perfect**)\n- a future goal combining **volver a + inf.** (Simple Future) with a **Conditional** wish",
        hints: [
          "Open with *Cuando tenía trece años, solía acostarme tarde y comía…*; pivot sharply with *Todo cambió cuando… / Al participar en… decidí…*.",
          "Contrast positive and negative *llevar* side by side: *Llevo diez meses entrenando y llevo seis meses sin beber refrescos.*",
          "End with *El año que viene volveré a participar… y me encantaría mejorar…* (don't drop the **a** in *volveré a*!).",
        ],
        modelAnswer:
          "Cuando tenía trece años, solía acostarme muy tarde, comía demasiada comida rápida y nunca hacía deporte entre semana. Todo cambió el verano pasado: al participar en una carrera benéfica con mi instituto, me di cuenta de que estaba sin energía y decidí transformar mis hábitos. Desde entonces llevo diez meses entrenando tres veces por semana y llevo seis meses sin beber refrescos azucarados. Además, acabo de aprender a preparar cenas mediterráneas saludables y esta semana he corrido diez kilómetros por primera vez. Ahora me siento mucho más fuerte, duermo mejor y tengo más ganas de estudiar. El año que viene volveré a participar en la carrera anual y me encantaría mejorar mi marca personal.",
        markScheme: [
          {
            point: "Uses solía + infinitive and Imperfect to describe former unhealthy habits.",
            keywords: ["solia"],
          },
          {
            point: "Uses al + infinitive or mientras + Imperfect paired with a Preterite turning point.",
            keywords: ["al participar", "al ver", "al correr", "al llegar", "mientras"],
          },
          {
            point: "Uses negative duration idiom llevar + time + sin + infinitive alongside positive llevar + gerund.",
            keywords: ["sin beber", "sin comer", "sin tomar", "sin probar", "sin consumir"],
          },
          {
            point: "Includes acabar de + infinitive or Present Perfect for a recent healthy achievement.",
            keywords: ["acabo de", "he corrido", "he aprendido", "he hecho", "he ganado", "he dejado"],
          },
          {
            point: "Combines Simple Future volveré a + infinitive with a Conditional reflection.",
            keywords: ["volvere a", "volveremos a"],
          },
        ],
        commonError:
          "Writing *llevo seis meses sin bebiendo* (gerund after *sin*), omitting *a* in *volveré a participar*, or putting *soler* into the Preterite (*solí*).",
      },
      {
        id: "past-future-tenses-p4-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "grade9-verbal-idioms",
        marks: 6,
        question:
          "Edexcel Paper 2 Q7 Grade-9 Capstone Essay (130–155 words in **Spanish**) — All Six Indicative Tenses + Verbal Idioms.\nWrite a four-paragraph magazine essay in **Spanish** about a memorable exchange trip or holiday and your future ambitions. You MUST include all six elements:\n- **Paragraph 1 (Imperfect + Preterite)**: Set the scene/weather and narrate an unforgettable interrupting event\n- **Paragraph 1 (Pluperfect)**: Add a past-before-past highlight explaining something you **had never experienced before**\n- **Paragraph 2 (Present + Ongoing Duration)**: Show how that experience shapes your routine today using **llevar + time + gerund** OR **Present + desde hace**\n- **Paragraph 3 (Present Perfect + Balanced View)**: Weigh a challenge against a reward you **have gained** recently (**por un lado… sin embargo…** + **Present Perfect** with an irregular participle)\n- **Paragraph 4 (Simple Future)**: State concrete plans for next year using at least two **Simple Future** verbs (including an irregular stem!)\n- **Paragraph 4 (Conditional)**: Conclude with a hypothetical wish or reflection using accurate **Conditional** forms (e.g. *me encantaría, valdría la pena, viviría*)",
        hints: [
          "Follow the 4-Pillar Q7 Blueprint from the guide: Past Anchor (Imperfect + Preterite + Pluperfect) → Present + Idiom → Balanced View + Perfect → Future + Conditional.",
          "Include high-yield irregulars accurately across tenses: *nunca había visto*, *he hecho / he descubierto*, *haré / tendré*, and *valdría la pena / me encantaría*.",
          "Audit every single accent before finishing: *hacía, empezó, había, volveré, haré, tendré, encantaría, valdría*!",
        ],
        modelAnswer:
          "El verano pasado participé en un intercambio escolar en Salamanca. El primer día hacía mucho sol y había un ambiente increíble en la Plaza Mayor; mientras paseaba con mi familia anfitriona, de repente empezó un espectáculo tradicional de música y baile. Fue mágico porque nunca había visto una plaza histórica tan llena de vida. Desde aquel viaje, llevo nueve meses estudiando cultura española por mi cuenta y suelo leer noticias hispanas antes de desayunar. Por un lado, aprender un idioma exige constancia; sin embargo, este año he hecho amistades verdaderas y he descubierto una confianza nueva al hablar en público. Dentro de un año volveré a visitar Castilla, haré un curso intensivo y tendré la oportunidad de practicar cada día. Sin duda, me encantaría estudiar un año universitario en España porque valdría muchísimo la pena.",
        markScheme: [
          {
            point: "Pairs Imperfect background scenery/ongoing action with a Preterite event in Paragraph 1.",
            keywords: ["hacia", "habia", "paseaba", "llovia", "empezo", "participe"],
          },
          {
            point: "Includes an accurate Pluperfect past-before-past clause (e.g. nunca había visto / estado).",
            keywords: ["nunca habia visto", "nunca habia estado", "nunca habia ido", "nunca habia probado", "ya habia", "habiamos"],
          },
          {
            point: "Uses an idiomatic present-time duration structure (llevar + gerund or Present + desde hace).",
            keywords: ["llevo", "llevamos", "desde hace"],
          },
          {
            point: "Balances pros and cons with an accurate Present Perfect irregular participle.",
            keywords: ["he hecho", "he descubierto", "he escrito", "he visto", "he puesto", "he vuelto", "hemos hecho"],
          },
          {
            point: "States concrete future plans using Simple Future with at least one irregular stem.",
            keywords: ["hare", "tendre", "podre", "sabre", "habra", "saldre", "vendre", "dire"],
          },
          {
            point: "Concludes with accurate Conditional forms (e.g. me encantaría, valdría la pena, viviría, podría).",
            keywords: ["me encantaria", "me gustaria", "valdria", "viviria", "podria", "seria", "haria"],
          },
        ],
        commonError:
          "Relying only on *voy a + infinitive* in Paragraph 4, dropping accents on Future/Conditional endings, or slipping into literal English calques (*he estado estudiando por*).",
      },
    ],
  },
];
