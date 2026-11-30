import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  {
    id: "social-fitness-health-p3",
    title: "Area E Written Paper 3 — Guided Translation, Transactional Situations & Short Writing",
    questions: [
      {
        id: "social-fitness-health-p3-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "healthy-living-and-diet",
        marks: 3,
        question:
          "Translation Practice (Paper 2 accuracy) — Translate these three sentences into accurate **Spanish**:\n1. In order to keep fit, I try to follow a balanced diet and drink two litres of water a day.\n2. Instead of eating junk food, I usually have fresh fruit and wholemeal cereals for breakfast.\n3. Before going to bed, I avoid looking at my mobile phone.",
        hints: [
          "Sentence 1 & 2: Use **para mantenerme en forma** (never *por* or *-ndo*), **en vez de comer**, and stem-changing **suelo desayunar**.",
          "Sentence 3: Attach the *yo* reflexive pronoun to the infinitive after *antes de* (**antes de acostarme**) and follow *evito* with the infinitive **mirar**.",
        ],
        modelAnswer:
          "1. Para mantenerme en forma, intento seguir una dieta equilibrada y beber dos litros de agua al día.\n2. En vez de comer comida basura, suelo desayunar fruta fresca y cereales integrales.\n3. Antes de acostarme, evito mirar el móvil.",
        markScheme: [
          {
            point: "Uses para + reflexive infinitive (mantenerme), seguir una dieta equilibrada, and beber dos litros de agua.",
            keywords: ["para mantenerme", "dieta equilibrada", "litros de agua"],
          },
          {
            point: "Uses en vez de + infinitive (comer comida basura) and suelo desayunar + fruta fresca / cereales integrales.",
            keywords: ["en vez de comer", "comida basura", "suelo desayunar", "fruta fresca", "cereales integrales"],
          },
          {
            point: "Uses antes de acostarme (attached -me) and evito + infinitive (mirar el móvil).",
            keywords: ["antes de acostarme", "evito mirar", "movil"],
          },
        ],
        commonError:
          "Translating English *-ing* as gerunds (*para manteniendo, en vez de comiendo, evito mirando*) or forgetting *-me* on *mantenerme / acostarme*.",
      },
      {
        id: "social-fitness-health-p3-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "sports-and-events",
        marks: 3,
        question:
          "Translation Practice (Paper 2 accuracy) — Translate these three sentences into idiomatic **Spanish**:\n1. I have been playing tennis for five years, and my sister has been doing swimming for three years.\n2. Yesterday I played basketball at the sports centre, and I also played the guitar at home.\n3. I haven't trained for two weeks because I injured my leg.",
        hints: [
          "Sentence 1: Use **llevo cinco años jugando al tenis** and **hace natación desde hace tres años** (never *he estado… por*!).",
          "Sentence 2 & 3: Watch *-gar/-car* preterites (**jugué al baloncesto**, **toqué la guitarra**) and negative duration **llevo dos semanas sin entrenar**.",
        ],
        modelAnswer:
          "1. Llevo cinco años jugando al tenis y mi hermana hace natación desde hace tres años.\n2. Ayer jugué al baloncesto en el polideportivo y también toqué la guitarra en casa.\n3. Llevo dos semanas sin entrenar porque me lesioné la pierna.",
        markScheme: [
          {
            point: "Accurately expresses ongoing duration with llevar + gerund (jugando al tenis) and present + desde hace (hace natación).",
            keywords: ["llevo cinco anos jugando", "jugando al tenis", "hace natacion desde hace", "practica natacion desde hace"],
          },
          {
            point: "Distinguishes jugar al vs tocar with accurate yo preterite spelling (jugué al baloncesto, toqué la guitarra).",
            keywords: ["jugue al baloncesto", "toque la guitarra", "polideportivo"],
          },
          {
            point: "Uses negative duration llevar + time + sin + infinitive (sin entrenar) and reflexive preterite me lesioné la pierna.",
            keywords: ["sin entrenar", "me lesione", "la pierna"],
          },
        ],
        commonError:
          "Writing English calque *he estado jugando por cinco años*, misspelling *jugé / tocé*, or writing *sin entrenando* instead of **sin entrenar**.",
      },
      {
        id: "social-fitness-health-p3-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "smoking-alcohol-stress",
        marks: 4,
        question:
          "Transactional Speaking Practice — At the Pharmacy in Madrid (in **Spanish**, formal **usted**).\nYou walk into a chemist's feeling unwell during a school trip. Write four clear sentences in **Spanish** covering:\n- a polite greeting and TWO aches using **doler** (one singular body part and one plural body part, with definite articles)\n- TWO additional symptoms using **tener** and **estar** (e.g. fever/cough + having a cold/dizzy/exhausted)\n- how long you have felt unwell\n- a polite formal **usted** request asking the pharmacist to recommend medicine or advice",
        hints: [
          "Match *doler* to each body part: **me duele la garganta / la cabeza** (singular) and **me duelen los oídos / las muelas / las piernas** (plural), using *el/la/los/las*, never *mi/mis*.",
          "Pair **tengo fiebre / tos** with **estoy resfriado/a / mareado/a / agotado/a**, and close with formal **¿Me puede recomendar…?** or **¿Qué me aconseja?**",
        ],
        modelAnswer:
          "Buenos días, perdone; me duele muchísimo la garganta y también me duelen los oídos. Además, tengo fiebre y tos, y hoy estoy bastante resfriado y agotado. Me siento mal desde hace tres días y apenas puedo dormir. ¿Me puede recomendar algún medicamento o jarabe, por favor?",
        markScheme: [
          {
            point: "Includes a polite greeting and uses doler accurately with BOTH a singular (duele) and a plural (duelen) body part plus definite articles.",
            keywords: ["me duele la", "me duele el", "me duelen las", "me duelen los"],
          },
          {
            point: "Combines a tener illness noun (fiebre / tos / dolor) with an estar physical state (resfriado/a, mareado/a, agotado/a).",
            keywords: ["tengo fiebre", "tengo tos", "estoy resfriad", "estoy maread", "estoy agotad"],
          },
          {
            point: "States duration of the illness idiomatically (desde ayer / desde hace X días / llevo X días).",
            keywords: ["desde hace", "desde ayer", "llevo dos", "llevo tres"],
          },
          {
            point: "Uses a polite formal usted question asking for advice or medicine (¿Me puede… / ¿Qué me aconseja?).",
            keywords: ["me puede recomendar", "me puede dar", "que me aconseja", "por favor"],
          },
        ],
        commonError:
          "Writing *me duele mi garganta* or *me duele los oídos*, using *soy resfriado*, or slipping into informal *tú* (*¿Me puedes…?*) with the pharmacist.",
      },
      {
        id: "social-fitness-health-p3-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "cinema-music-reading",
        marks: 4,
        question:
          "Error-Correction & Grade-9 Upgrade — Fixing a Draft Film Review.\nA Year 11 student wrote this flawed draft:\n*«Ayer ví una película de terror muy bueno. La película es sobre una casa antigua y la protagonista era carismático. Aunque el final fue engañoso, la música fue buena.»*\n\nRewrite the full review in **Spanish** fixing ALL grammar, false-friend, and gender errors while upgrading the review vocabulary:\n- fix the preterite of **ver** and feminine agreement on *película* using a Band-5 adjective\n- replace literal *es sobre* with the idiomatic plot verb in the present tense\n- fix gender agreement on *la protagonista*\n- replace false friend *engañoso* with the exact Spanish word for 'disappointing' (or 'predictable') and upgrade *la música* to 'the soundtrack' with a nuanced adjective",
        hints: [
          "Remember monosyllabic preterite **vi** has NO accent, and *una película* is feminine (*entretenida / apasionante / conmovedora*).",
          "Use **trata de** for 'is about', match **la protagonista carismática / creíble**, and swap *engañoso* ('deceptive') for **decepcionante** ('disappointing')!",
          "Upgrade *la música* to **la banda sonora** with **inolvidable**, **emotiva**, or **apasionante**.",
        ],
        modelAnswer:
          "Ayer vi una película de terror apasionante. La trama trata de una casa antigua y la protagonista era muy carismática y creíble. Aunque el final fue bastante decepcionante y predecible, la banda sonora resultó inolvidable.",
        markScheme: [
          {
            point: "Uses unaccented preterite vi and feminine adjective agreement with una película de terror.",
            keywords: ["vi una pelicula", "apasionante", "entretenida", "conmovedora", "inolvidable"],
          },
          {
            point: "Replaces literal es sobre with idiomatic present-tense trata de.",
            keywords: ["trata de"],
          },
          {
            point: "Fixes feminine agreement on la protagonista (e.g. carismática, creíble, conmovedora).",
            keywords: ["protagonista era muy carismatica", "protagonista era carismatica", "carismatica", "creible"],
          },
          {
            point: "Replaces false friend engañoso with decepcionante/predecible and upgrades to la banda sonora + Grade-9 adjective.",
            keywords: ["decepcionante", "predecible", "banda sonora"],
          },
        ],
        commonError:
          "Leaving an accent on *ví*, keeping masculine *carismático* with *la protagonista*, or confusing false friend *engañoso* ('deceptive') with **decepcionante** ('disappointing').",
      },
      {
        id: "social-fitness-health-p3-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "eating-out-and-complaints",
        marks: 4,
        question:
          "Transactional Speaking Practice — Polite Restaurant Order & Complaint (in **Spanish**, formal **usted**).\nYou are eating at a tapas restaurant in Seville. Write four clear turns in **Spanish** addressed politely to the waiter (**usted**):\n- ask a question about an ingredient or allergy before ordering (**preguntar** / **lleva…?**)\n- order a starter and a main course using idiomatic course prepositions and a polite verb\n- report TWO problems when the meal arrives (one missing item with **faltar** AND one food/cutlery complaint with **estar**)\n- ask politely for a replacement and later request the bill",
        hints: [
          "Use **de primer plato** and **de segundo plato** (never *por/para*) with polite **quisiera** or **voy a tomar**.",
          "Match **falta / faltan** to the missing item(s) and use accented **está / están** for cold soup, salty rice, or a dirty fork (*está fría, está sucio*).",
          "Keep formal **usted** throughout: **Perdone, ¿me puede traer…?** and **¿Nos trae la cuenta, por favor?**",
        ],
        modelAnswer:
          "Buenas tardes; antes de elegir, quería preguntarle si la salsa lleva frutos secos porque soy alérgica. De primer plato voy a tomar la ensalada mixta y de segundo plato quisiera el pollo asado. Perdone, nos falta un cuchillo limpio y además la sopa está fría. ¿Me puede traer otro cuchillo y calentar la sopa, por favor? Luego, cuando terminemos, ¿me trae la cuenta?",
        markScheme: [
          {
            point: "Asks an ingredient/allergy question appropriately (e.g. preguntarle si lleva, soy alérgico/a).",
            keywords: ["preguntarle", "lleva", "alergica", "alergico", "frutos secos", "marisco", "cebolla"],
          },
          {
            point: "Orders two courses using idiomatic de primer plato / de segundo plato and polite quisiera / voy a tomar / me gustaría.",
            keywords: ["de primer plato", "de segundo plato", "quisiera", "voy a tomar", "me gustaria"],
          },
          {
            point: "Reports a missing utensil with faltar and a food/cutlery condition accurately using estar.",
            keywords: ["falta un", "faltan", "esta fria", "esta frio", "esta sucio", "esta salada", "esta cruda"],
          },
          {
            point: "Makes a polite usted replacement request and asks for the bill (la cuenta).",
            keywords: ["me puede traer", "me trae la cuenta", "la cuenta"],
          },
        ],
        commonError:
          "Using *pedir* to ask an allergy question, writing *es fría / es sucio* instead of **está**, or switching to informal *tú* (*¿Me traes…?*).",
      },
      {
        id: "social-fitness-health-p3-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "healthy-living-and-diet",
        marks: 4,
        question:
          "Edexcel Paper 2 Q6 Short Writing — Improving Our School Canteen (60–80 words in **Spanish**).\nWrite a polite proposal to your headteacher suggesting healthier school lunches. Address ALL four bullet points in **Spanish**:\n1. Two unhealthy items currently sold in the canteen (using accurate gender/quantifier agreement).\n2. Two Mediterranean-diet foods to introduce instead.\n3. Why a balanced diet benefits students' concentration and mental wellbeing in the long term.\n4. One formal recommendation triggered by **Es imprescindible que** or **Recomiendo que** (+ Present Subjunctive).",
        hints: [
          "Check nutrition noun genders: **demasiado azúcar** (masc.) vs **la sal / demasiadas grasas saturadas / bebidas azucaradas** (fem.).",
          "Highlight Mediterranean staples: **el aceite de oliva, las legumbres, las verduras, la fruta fresca, la comida casera**.",
          "Close with a clean subjunctive clause: *Es imprescindible que el comedor ofrezca… / elimine…*.",
        ],
        modelAnswer:
          "Estimado director: actualmente en el comedor escolar se venden demasiadas grasas saturadas, comida rápida y refrescos con demasiado azúcar. En vez de ofrecer comida basura, deberíamos añadir platos caseros de la dieta mediterránea, como legumbres, verduras cocinadas con aceite de oliva y fruta fresca. Seguir una dieta equilibrada mejora la concentración en clase y protege el bienestar mental a largo plazo. Por eso, es imprescindible que el instituto reduzca la sal y ofrezca opciones más saludables.",
        markScheme: [
          {
            point: "Identifies two unhealthy canteen items with accurate nutrition vocabulary and agreement.",
            keywords: ["grasas saturadas", "demasiado azucar", "bebidas azucaradas", "comida basura", "comida rapida", "refrescos"],
          },
          {
            point: "Suggests two Mediterranean/healthy alternatives (e.g. legumbres, verduras, fruta fresca, aceite de oliva, comida casera).",
            keywords: ["dieta mediterranea", "legumbres", "verduras", "fruta fresca", "aceite de oliva", "caseros", "casera"],
          },
          {
            point: "Explains benefits for school concentration or long-term mental wellbeing.",
            keywords: ["concentracion", "bienestar mental", "a largo plazo", "energia", "rendimiento"],
          },
          {
            point: "Uses an accurate present subjunctive verb after es imprescindible que / recomiendo que / es aconsejable que.",
            keywords: ["es imprescindible que", "recomiendo que", "es aconsejable que", "reduzca", "ofrezca", "elimine", "sirva"],
          },
        ],
        commonError:
          "Writing *demasiada azúcar* or *demasiados grasas*, or forgetting to shift the verb into the **present subjunctive** after *es imprescindible que*.",
      },
      {
        id: "social-fitness-health-p3-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "sports-and-events",
        marks: 4,
        question:
          "Edexcel Paper 2 Q6 Short Writing — Joining a Spanish Sports Centre (60–80 words in **Spanish**).\nWrite an email to a *polideportivo* in Zaragoza about joining their athletics or swimming group. Cover ALL four bullet points in **Spanish**:\n1. State which non-ball sport you want to practise and how long you have been doing it (using **llevar + gerund** or **desde hace**).\n2. Describe one past match, race, or training session you enjoyed.\n3. Explain how regular sport helps you switch off from studies and recharge.\n4. Ask TWO practical questions about training times or membership fees.",
        hints: [
          "Non-ball sports take **hacer / practicar** (never *jugar a*!): *Llevo cuatro años haciendo natación / practicando atletismo*.",
          "Include Grade-9 idioms: **lo pasé bomba**, **gané una medalla**, **desconectar de los estudios**, **recargar las pilas**.",
          "Use inverted question marks **¿ … ?** for your two polite enquiries.",
        ],
        modelAnswer:
          "Hola: me gustaría apuntarme al club de atletismo de su polideportivo porque llevo cuatro años haciendo atletismo en mi ciudad. El verano pasado participé en un campeonato regional donde lo pasé bomba y batí mi récord personal en los cien metros. Para mí, entrenar al aire libre es fundamental para desconectar de los estudios y recargar las pilas. Antes de inscribirme, quería preguntarles dos cosas: ¿qué horario tienen los entrenamientos juveniles y cuánto cuesta la cuota mensual?",
        markScheme: [
          {
            point: "Selects hacer/practicar for a non-ball sport and uses llevar + gerund or present + desde hace accurately.",
            keywords: ["llevo", "desde hace", "haciendo atletismo", "haciendo natacion", "practicando atletismo", "practicando natacion", "ciclismo"],
          },
          {
            point: "Narrates a specific past sporting event or achievement in the preterite.",
            keywords: ["participe", "gane", "bati", "lo pase bomba", "campeonato", "torneo", "carrera"],
          },
          {
            point: "Explains the wellbeing benefit of sport idiomatically (desconectar / recargar las pilas / aliviar el estrés).",
            keywords: ["desconectar", "recargar las pilas", "aliviar el estres", "relajarme", "en forma"],
          },
          {
            point: "Asks two clear practical questions about schedule, facilities, or cost (with ¿…?).",
            keywords: ["¿", "horario", "cuanto cuesta", "precio", "cuota", "preguntarles"],
          },
        ],
        commonError:
          "Writing *jugar al atletismo / a la natación* instead of **hacer / practicar**, or translating 'have been doing' as *he estado haciendo por…*.",
      },
      {
        id: "social-fitness-health-p3-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "smoking-alcohol-stress",
        marks: 5,
        question:
          "Edexcel Paper 2 Q7 Style — Anti-Smoking & Anti-Vaping Awareness Leaflet (85–110 words in **Spanish**).\nWrite a persuasive health leaflet aimed at Spanish teenagers. Cover ALL five elements in **Spanish**:\n- explain why many teenagers start smoking or vaping (using **empezar a + infinitive**)\n- outline TWO concrete medical consequences of tobacco or vaping\n- include a short real-life recovery example using **dejar de + infinitive** AND negative **llevar + time + sin + infinitive**\n- suggest one positive habit to relieve stress instead\n- finish with a persuasive subjunctive call to action (**Es imprescindible que / Aconsejo que…**)",
        hints: [
          "Pair *empiezan a vapear por la presión del grupo y los sabores dulces* with concrete harms (*daña los pulmones, mancha los dientes, crea una adicción peligrosa, provoca enfermedades graves*).",
          "Recovery formula: *Mi primo **dejó de fumar** el año pasado y ya **lleva ocho meses sin probar** un cigarrillo.*",
          "End strongly: *Aconsejo que los jóvenes eviten el tabaco y cuiden su salud.*",
        ],
        modelAnswer:
          "Hoy en día muchos adolescentes empiezan a vapear o a fumar por la presión del grupo, la curiosidad y los sabores dulces. Sin embargo, tanto el tabaco como el vapeo son muy perjudiciales para la salud porque dañan los pulmones, manchan los dientes, crean una adicción fuerte y provocan enfermedades graves. Por suerte, siempre se puede cambiar: mi primo dejó de fumar el verano pasado y ya lleva diez meses sin tocar un cigarrillo. En vez de depender de la nicotina, hacer deporte ayuda a aliviar el estrés de forma sana. Por eso, aconsejo que todos los jóvenes eviten estos vicios y protejan su futuro.",
        markScheme: [
          {
            point: "Explains teenage triggers using empezar a + infinitive (e.g. presión del grupo, curiosidad, sabores dulces).",
            keywords: ["empiezan a vapear", "empiezan a fumar", "presion del grupo", "curiosidad", "sabores dulces"],
          },
          {
            point: "States two concrete medical harms using Area E collocations (pulmones, dientes, adicción, enfermedades, perjudicial).",
            keywords: ["pulmones", "manchan los dientes", "adiccion", "enfermedades", "perjudicial"],
          },
          {
            point: "Uses BOTH dejar de + infinitive and negative llevar + time + sin + infinitive accurately.",
            keywords: ["dejo de fumar", "dejo de vapear", "sin tocar", "sin fumar", "sin probar", "sin vapear"],
          },
          {
            point: "Recommends a healthy alternative to manage stress (e.g. hacer deporte, aliviar el estrés, dormir bien).",
            keywords: ["aliviar el estres", "hacer deporte", "en vez de", "dormir", "relajarse"],
          },
          {
            point: "Closes with an accurate present subjunctive call to action after aconsejo que / es imprescindible que.",
            keywords: ["aconsejo que", "es imprescindible que", "recomiendo que", "eviten", "dejen", "cuiden", "protejan"],
          },
        ],
        commonError:
          "Writing *dejó fumando* or *lleva meses sin fumando* instead of **dejó de fumar** and **lleva meses sin fumar**.",
      },
      {
        id: "social-fitness-health-p3-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "cinema-music-reading",
        marks: 5,
        question:
          "Edexcel Paper 3 Speaking Follow-Up — Print vs Digital Reading & Live vs Recorded Music (90–115 words in **Spanish**).\nRespond thoroughly **in Spanish** to an examiner comparing physical and digital leisure:\n- give ONE clear advantage of reading printed books on paper\n- give ONE clear advantage of digital e-books when travelling\n- explain why live concerts are worth attending compared to listening with headphones\n- narrate ONE past concert or reading experience using accurate Preterite forms (**fui / leí / leyó / oí / oyeron / toqué**)\n- state a future cultural plan or conditional preference",
        hints: [
          "Contrast *leer novelas en papel para desconectar de las pantallas / sin notificaciones* against *descargar libros electrónicos en una tableta es práctico y económico cuando viajo*.",
          "Use the idiomatic expression **el ambiente vale mucho la pena** for *conciertos en directo* vs *auriculares*.",
          "Watch preterite spelling: **leí, leyó, oyeron, toqué** (and never put accents on *vi / vio*!).",
        ],
        modelAnswer:
          "En mi día a día prefiero leer novelas policíacas en papel porque así desconecto de las pantallas y no me distraigo con las notificaciones del móvil. No obstante, cuando viajo en avión reconozco que descargar libros electrónicos en una tableta es mucho más práctico y económico. En cuanto a la música, aunque escucho canciones con auriculares en el autobús, prefiero los conciertos en directo porque el ambiente vale muchísimo la pena. El mes pasado fui a un concierto acústico donde oí a mi banda favorita y lo pasé bomba. El verano que viene asistiré a un festival de música en Madrid.",
        markScheme: [
          {
            point: "Gives a clear benefit of printed books (en papel, desconectar de las pantallas, sin notificaciones, biblioteca).",
            keywords: ["en papel", "desconecto de las pantallas", "desconectar de las pantallas", "notificaciones", "biblioteca"],
          },
          {
            point: "Balances with a clear benefit of e-books for travel (libros electrónicos, tableta, práctico, económico, espacio).",
            keywords: ["libros electronicos", "tableta", "practico", "economico", "menos espacio"],
          },
          {
            point: "Compares live concerts with headphones idiomatically (conciertos en directo, auriculares, ambiente, vale la pena).",
            keywords: ["conciertos en directo", "auriculares", "ambiente", "vale", "la pena"],
          },
          {
            point: "Narrates a specific past concert or reading event with accurate preterite verbs.",
            keywords: ["fui a un concierto", "oi", "oyeron", "lei", "leyo", "toque", "lo pase bomba"],
          },
          {
            point: "Includes an accurate future plan or conditional cultural preference.",
            keywords: ["asistire", "ire", "voy a ir", "preferiria", "me gustaria", "descargare"],
          },
        ],
        commonError:
          "Confusing *el ambiente* (atmosphere) with *el medio ambiente* (natural environment), or writing *leió / oió* instead of **leyó / oyó**.",
      },
      {
        id: "social-fitness-health-p3-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "eating-out-and-complaints",
        marks: 5,
        question:
          "Online Restaurant Review — Mixed Experience in Valencia (95–120 words in **Spanish**).\nWrite a balanced Spanish restaurant review that shows total mastery of **ser vs estar** and **pedir vs preguntar**:\n- state when you booked/visited and what TWO people ordered using accurate preterite forms of **pedir**\n- mention ONE inherent positive quality of the restaurant or menu using **ser**\n- describe TWO temporary faults with the meal or table using **estar** in the Imperfect\n- explain what you asked the waiter (**preguntar**) or how you complained to the manager (**quejarse al encargado**)\n- end with a Conditional verdict on tipping or returning (or a Type-2 **si** clause)",
        hints: [
          "Recall preterite sandal forms of *pedir*: **pedí**, **pidió**, **pedimos**, **pidieron** — with ZERO *por*!",
          "Contrast **ser** (inherent quality: *el restaurante es tradicional / la cocina mediterránea es muy sana*) with **estar** (temporary state that evening: *la paella estaba demasiado salada / el vaso estaba roto*).",
          "Close with a Band-5 conditional or *si* clause: *Si mejoraran el servicio, volvería sin dudarlo.*",
        ],
        modelAnswer:
          "El sábado pasado reservamos una mesa en un restaurante cerca del puerto de Valencia. De primer plato yo pedí gazpacho y mis padres pidieron arroz con verduras. Aunque el local es muy acogedor y su carta vegetariana es saludable, aquella noche tuvimos varios problemas: los vasos estaban sucios y el arroz estaba tan salado que apenas pudimos comerlo. Primero le pregunté al camarero si podían cambiar los platos y después nos quejamos al encargado, quien nos trajo comida recién hecha. No dejamos propina por la tardanza, pero si mejoraran la rapidez del servicio, volvería el año que viene.",
        markScheme: [
          {
            point: "Uses accurate preterite forms of pedir (pedí / pidió / pedimos / pidieron) with no por, plus booking context.",
            keywords: ["reservamos", "pedi", "pidio", "pidieron", "pedimos"],
          },
          {
            point: "Uses ser accurately for an inherent quality of the restaurant or menu.",
            keywords: ["es muy acogedor", "es saludable", "es tradicional", "es vegetariano", "es barato", "es bonito"],
          },
          {
            point: "Uses imperfect estar accurately for two temporary complaints about food or tableware.",
            keywords: ["estaban sucios", "estaba sucio", "estaba salado", "estaba salada", "estaba fria", "estaba frio", "estaba roto"],
          },
          {
            point: "Uses preguntar for asking information and/or describes complaining to the manager (quejarse al encargado, trajo).",
            keywords: ["pregunte", "preguntamos", "quejamos al encargado", "encargado", "trajo"],
          },
          {
            point: "Concludes with a conditional verdict on tipping/returning or an accurate Type-2 si clause.",
            keywords: ["volveria", "recomendaria", "dejaria propina", "propina", "si mejoraran"],
          },
        ],
        commonError:
          "Writing *pedí por*, mixing up *preguntar* and *pedir*, or using *era salado / eran sucios* instead of **estaba salado / estaban sucios**.",
      },
    ],
  },
  {
    id: "social-fitness-health-p4",
    title: "Area E Written Paper 4 — Extended Essays, Debates & Grade-9 Mastery",
    questions: [
      {
        id: "social-fitness-health-p4-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "smoking-alcohol-stress",
        marks: 3,
        question:
          "Translation Practice (Paper 2 accuracy) — Translate these three sentences into accurate **Spanish**:\n1. My granddad quit smoking ten years ago and now he feels much healthier.\n2. Drinking too much alcohol damages the liver and causes serious illnesses.\n3. Yesterday I did not go to school because I had a fever and my ears hurt a lot.",
        hints: [
          "Sentence 1: Use preterite **dejó de fumar hace diez años** (watch the accent on *dejó* and the preposition *de*!).",
          "Sentence 2 & 3: Start with infinitive **Beber demasiado alcohol** (never *Bebiendo*), use **el hígado**, and match imperfect plural **me dolían los oídos**.",
        ],
        modelAnswer:
          "1. Mi abuelo dejó de fumar hace diez años y ahora se siente mucho más sano.\n2. Beber demasiado alcohol daña el hígado y provoca enfermedades graves.\n3. Ayer no fui al instituto porque tenía fiebre y me dolían muchísimo los oídos.",
        markScheme: [
          {
            point: "Translates quitting smoking accurately with dejó de fumar hace diez años and se siente más sano/saludable.",
            keywords: ["dejo de fumar", "hace diez anos", "mas sano", "mas saludable"],
          },
          {
            point: "Uses infinitive beber as subject + daña el hígado + provoca enfermedades graves.",
            keywords: ["beber demasiado alcohol", "higado", "enfermedades graves"],
          },
          {
            point: "Combines preterite no fui with imperfect background tenía fiebre and plural me dolían los oídos.",
            keywords: ["no fui", "tenia fiebre", "me dolian", "los oidos"],
          },
        ],
        commonError:
          "Writing *Bebiendo demasiado alcohol* as the subject, confusing *el hígado* with *los pulmones*, or using singular *me dolía los oídos*.",
      },
      {
        id: "social-fitness-health-p4-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "eating-out-and-complaints",
        marks: 3,
        question:
          "Translation Practice (Paper 2 accuracy) — Translate these three sentences into accurate **Spanish**:\n1. Normally Andalusian gazpacho is cold, but tonight my seafood soup is cold too.\n2. I asked the waiter if the sauce contained nuts, and then I ordered roast chicken.\n3. Excuse me, this knife is dirty — could you bring me a clean one, please?",
        hints: [
          "Sentence 1: Contrast inherent nature (**el gazpacho es frío**) with tonight's unwanted temperature (**mi sopa está fría**).",
          "Sentence 2 & 3: Contrast **pregunté** vs **pedí**, keep formal **usted** (**Perdone, ¿me puede traer…?**), and use **está sucio**.",
        ],
        modelAnswer:
          "1. Normalmente el gazpacho andaluz es frío, pero esta noche mi sopa de marisco también está fría.\n2. Le pregunté al camarero si la salsa llevaba frutos secos y luego pedí pollo asado.\n3. Perdone, este cuchillo está sucio; ¿me puede traer uno limpio, por favor?",
        markScheme: [
          {
            point: "Contrasts ser (es frío) for gazpacho with accented estar (está fría) for tonight's soup.",
            keywords: ["es frio", "sopa de marisco", "esta fria"],
          },
          {
            point: "Distinguishes le pregunté (asking if it contained nuts) from pedí (ordering roast chicken, no por).",
            keywords: ["pregunte al camarero", "frutos secos", "cacahuetes", "pedi pollo asado"],
          },
          {
            point: "Uses formal usted Perdone + está sucio (knife = cuchillo) + ¿me puede traer uno limpio, por favor?",
            keywords: ["perdone", "cuchillo esta sucio", "me puede traer", "limpio"],
          },
        ],
        commonError:
          "Using *es* for both soups, confusing *cuchillo* (knife) with *cuchara* (spoon), or writing *pedí por pollo asado*.",
      },
      {
        id: "social-fitness-health-p4-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "healthy-living-and-diet",
        marks: 4,
        question:
          "Before & After Lifestyle Blog Post (70–90 words in **Spanish**).\nWrite a blog entry describing how your health habits transformed over the last year. Cover ALL four points in **Spanish**:\n1. Two unhealthy habits you **used to** have (using the Imperfect and **solía**).\n2. The turning point when you decided to change (using the Preterite).\n3. Two current healthy habits using **para + infinitive** and **en vez de + infinitive**.\n4. How you feel now and one future health goal.",
        hints: [
          "Imperfect past habits: *Antes llevaba un estilo de vida sedentario y solía saltarme el desayuno / acostarme tarde pegado a la pantalla.*",
          "Preterite turning point: *El enero pasado decidí cambiar, dejé de beber refrescos azucarados y empecé a cocinar platos caseros.*",
          "Present + future: *Ahora, para mantenerme en forma, bebo agua en vez de refrescos… El mes que viene voy a correr una carrera de cinco kilómetros.*",
        ],
        modelAnswer:
          "Hace un año yo llevaba un estilo de vida muy sedentario: solía saltarme el desayuno y me acostaba tarde pegado a la pantalla. Sin embargo, el verano pasado decidí cambiar de rumbo, dejé de consumir bebidas azucaradas y empecé a cocinar comida casera. Hoy, para mantenerme en forma, duermo ocho horas diarias y como legumbres y verduras en vez de pedir comida rápida. Ahora me siento con mucha más energía y el próximo mes voy a apuntarme a clases de natación.",
        markScheme: [
          {
            point: "Describes two past unhealthy habits using Imperfect (e.g. llevaba, solía, saltarme el desayuno, me acostaba tarde).",
            keywords: ["llevaba", "solia", "sedentario", "saltarme el desayuno", "acostaba tarde", "pantalla"],
          },
          {
            point: "Narrates the decision/turning point cleanly in the Preterite (e.g. decidí, dejé de, empecé a).",
            keywords: ["decidi", "deje de", "empece a", "cambie"],
          },
          {
            point: "States current healthy habits accurately using para + infinitive and en vez de + infinitive.",
            keywords: ["para mantenerme", "para estar", "en vez de", "ocho horas", "verduras", "legumbres"],
          },
          {
            point: "Describes current improved feeling and sets a clear future health goal.",
            keywords: ["energia", "siento", "voy a", "proximo mes", "apuntarme", "correre", "hare"],
          },
        ],
        commonError:
          "Using *solí* (non-existent preterite of *soler*), putting a gerund after *para / en vez de*, or forgetting to shift into a future time frame at the end.",
      },
      {
        id: "social-fitness-health-p4-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "cinema-music-reading",
        marks: 4,
        question:
          "Edexcel Paper 2 Q6 Short Writing — Recommending a Spanish-Language Film or Documentary (65–85 words in **Spanish**).\nWrite an email to your penfriend recommending a Spanish-language film, series, or documentary you watched recently:\n1. Say when and with whom you watched it (using accurate preterite of **ver**) and name its genre.\n2. Summarise the plot in the **present tense** using **tratar de** and mentioning **el / la protagonista**.\n3. Evaluate TWO technical or artistic elements using Band-5 adjectives.\n4. End with an enthusiastic recommendation.",
        hints: [
          "Remember **vi / vimos** NEVER take accents! You can mention a real director like Pedro Almodóvar, Alfonso Cuarón, or Guillermo del Toro.",
          "Plot in Present: *La historia trata de una joven que descubre…* (*la protagonista es muy creíble y carismática*).",
          "Use top-band review lexicon: *la banda sonora emotiva, los efectos especiales espectaculares, te la recomiendo encarecidamente, vale la pena verla*.",
        ],
        modelAnswer:
          "¡Hola, Clara! El domingo pasado vi con mi hermano un drama conmovedor de Guillermo del Toro y nos encantó. La película trata de una niña valiente que descubre un mundo mágico durante la posguerra, y la protagonista joven interpreta el papel principal con una naturalidad creíble. Además, la banda sonora es sumamente emotiva y los efectos especiales fueron verdaderamente impresionantes. Te la recomiendo encarecidamente porque vale muchísimo la pena verla en versión original.",
        markScheme: [
          {
            point: "Uses unaccented preterite vi/vimos and specifies the film/documentary genre.",
            keywords: ["vi con", "vimos", "drama", "documental", "ciencia ficcion", "comedia", "terror"],
          },
          {
            point: "Summarises the plot in the present with trata de and mentions el/la protagonista accurately.",
            keywords: ["trata de", "protagonista"],
          },
          {
            point: "Evaluates two film elements (banda sonora, efectos especiales, trama, papel) with Band-5 review adjectives.",
            keywords: ["banda sonora", "efectos especiales", "conmovedor", "emotiva", "impresionantes", "creible", "inolvidable"],
          },
          {
            point: "Closes with a strong idiomatic recommendation (recomiendo encarecidamente / vale la pena).",
            keywords: ["recomiendo encarecidamente", "te la recomiendo", "vale", "la pena"],
          },
        ],
        commonError:
          "Putting an accent on *ví*, shifting the plot summary into the wrong tense, or over-relying on A1 adjectives like *bueno / interesante*.",
      },
      {
        id: "social-fitness-health-p4-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "sports-and-events",
        marks: 4,
        question:
          "Past Sports Injury & Comeback Diary (75–95 words in **Spanish**).\nWrite a short diary entry about recovering from a sports injury, demonstrating confident past-tense duration:\n1. Explain how long you **had been** doing the sport before the injury (using **llevaba + time + gerund** OR **Imperfect + desde hacía**).\n2. Narrate the sudden injury moment in the Preterite (including sudden pain with **doler**).\n3. Explain how long you went without training and how you felt during recovery.\n4. Describe your comeback and a future sporting target.",
        hints: [
          "Past ongoing duration: *Llevaba tres años jugando al tenis / Hacía ciclismo desde hacía tres años cuando…*",
          "Sudden preterite pain: **me lesioné la rodilla / el tobillo** and **me dolió muchísimo** (note: *doler* is *-er*, so NO stem change in preterite *dolió*!).",
          "Recovery + future: *Estuve dos meses sin entrenar… pero el próximo verano participaré en el campeonato.*",
        ],
        modelAnswer:
          "El otoño pasado llevaba tres años jugando al fútbol en el equipo escolar cuando sufrí mi peor lesión. Durante un partido decisivo en una cancha mojada, me torcí la rodilla y de repente me dolió muchísimo la pierna. Por culpa de la lesión, estuve dos meses sin entrenar y al principio estaba harto de quedarme en casa viendo partidos por televisión. Por suerte, ya he vuelto a los entrenamientos y el año que viene espero ganar una medalla en el torneo regional.",
        markScheme: [
          {
            point: "Uses past ongoing duration accurately (llevaba + time + gerund OR imperfect + desde hacía).",
            keywords: ["llevaba tres anos jugando", "llevaba", "desde hacia"],
          },
          {
            point: "Narrates the sudden injury in the preterite including accurate preterite dolió/dolieron (no o→u shift).",
            keywords: ["me lesione", "me torci", "me dolio", "me dolieron", "rodilla", "tobillo", "pierna"],
          },
          {
            point: "Explains the period without training (sin entrenar) and emotional reaction during recovery.",
            keywords: ["sin entrenar", "sin jugar", "harto", "agotado", "frustrado", "quedarse", "quedarme"],
          },
          {
            point: "Describes returning to sport and states a clear future sporting goal.",
            keywords: ["he vuelto", "volvi", "ganar una medalla", "participare", "torneo", "campeonato", "ano que viene"],
          },
        ],
        commonError:
          "Writing *llevo tres años jugando cuando me lesioné* (mixing present *llevo* with past *lesioné*) or misspelling preterite *dolió* as *duelió / dulió*.",
      },
      {
        id: "social-fitness-health-p4-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "eating-out-and-complaints",
        marks: 4,
        question:
          "Cultural Feature — Spanish Dining Customs & *El Menú del Día* (75–95 words in **Spanish**).\nWrite an informative article in **Spanish** for your school language magazine comparing Spanish eating habits with your own country:\n1. Explain typical Spanish meal times (*el almuerzo* vs late *la cena*).\n2. Explain what a weekday *menú del día* typically includes for a fixed price.\n3. Describe why traditional Spanish cuisine is healthy using **ser** and Mediterranean diet vocabulary.\n4. Add a brief personal memory of enjoying a meal in a Spanish restaurant or tapas bar using **estar** for taste.",
        hints: [
          "Reference *el almuerzo / la comida* between 14:00 and 16:00 as the main meal, and *la cena* often after 21:00.",
          "List the classic *menú del día* elements: *primer plato, segundo plato, pan, bebida y postre o café*.",
          "Contrast *La dieta mediterránea **es** muy sana* (**ser**) with *¡La paella **estaba** riquísima!* (**estar** for how that dish tasted).",
        ],
        modelAnswer:
          "En España los horarios de las comidas son mucho más tardíos que en mi país: el almuerzo es la comida principal del día entre las dos y las cuatro de la tarde, y la cena suele empezar después de las nueve. De lunes a viernes, muchos restaurantes ofrecen el menú del día, que incluye primer plato, segundo plato, pan, bebida y postre o café por un precio fijo. Además, la dieta mediterránea es muy sana porque usa aceite de oliva, pescado fresco y legumbres. El verano pasado pedimos tortilla española en Granada y estaba riquísima.",
        markScheme: [
          {
            point: "Accurately describes Spanish meal times (afternoon almuerzo/comida 14:00–16:00 and late cena after 21:00).",
            keywords: ["almuerzo", "comida principal", "dos y las cuatro", "cena", "despues de las nueve"],
          },
          {
            point: "Explains el menú del día accurately (primer plato, segundo plato, pan, bebida, postre/café, precio fijo).",
            keywords: ["menu del dia", "primer plato", "segundo plato", "postre", "precio fijo"],
          },
          {
            point: "Uses ser for inherent healthiness of the Mediterranean diet and names typical ingredients.",
            keywords: ["dieta mediterranea es", "es muy sana", "aceite de oliva", "pescado", "legumbres", "verduras"],
          },
          {
            point: "Includes a past dining memory using pedir and estar (estaba riquísima/sabrosa) for taste.",
            keywords: ["pedimos", "pedi", "estaba", "riquisima", "riquisimo", "sabrosa", "deliciosa"],
          },
        ],
        commonError:
          "Writing *la tortilla era riquísima* instead of **estaba riquísima** for a specific meal's taste, or confusing *el almuerzo* with breakfast.",
      },
      {
        id: "social-fitness-health-p4-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "healthy-living-and-diet",
        marks: 5,
        question:
          "Edexcel Paper 2 Q7 Extended Writing — Are Teenagers Today Less Healthy Than Previous Generations? (95–120 words in **Spanish**).\nWrite a balanced opinion column for your school website covering ALL five points in **Spanish**:\n- two reasons why modern teenage lifestyles can be unhealthy\n- two signs that many young people today actively protect their health\n- a past-tense comparison with how previous generations lived or ate\n- at least ONE accurate **para / en vez de / sin + infinitive** frame\n- a Grade-9 conclusion using a Type-2 **si** clause OR a Present Subjunctive recommendation",
        hints: [
          "Balance *Por un lado, el estilo de vida sedentario, las pantallas y la comida rápida…* against *Por otro lado, cada vez más jóvenes van al polideportivo y cuidan su bienestar mental…*",
          "Use Imperfect for previous generations: *Hace treinta años los adolescentes caminaban más y comían comida casera.*",
          "Finish with *Si los institutos ofrecieran más deporte gratuito, los jóvenes llevarían una vida más activa* OR *Es aconsejable que…*.",
        ],
        modelAnswer:
          "Es evidente que muchos adolescentes actuales corren el riesgo de llevar un estilo de vida sedentario. Por un lado, pasamos demasiadas horas pegados a las pantallas y algunos jóvenes se saltan el desayuno o consumen demasiadas bebidas azucaradas. Hace cuarenta años, nuestros abuelos caminaban mucho más y solían comer comida casera sin tantos productos procesados. Sin embargo, hoy también existe mayor conciencia sobre el bienestar mental y miles de estudiantes entrenan en polideportivos en vez de quedarse en casa. Si los ayuntamientos financiaran instalaciones deportivas gratuitas para que los jóvenes se mantuvieran en forma, nuestra generación sería aún más saludable.",
        markScheme: [
          {
            point: "Presents two concrete unhealthy trends among modern teenagers (sedentario, pantallas, saltarse el desayuno, comida rápida, bebidas azucaradas).",
            keywords: ["sedentario", "pantallas", "saltan el desayuno", "bebidas azucaradas", "comida rapida", "comida basura"],
          },
          {
            point: "Presents two positive modern health trends (bienestar mental, polideportivos, dieta equilibrada, entrenar, conciencia).",
            keywords: ["bienestar mental", "polideportivos", "entrenan", "dieta equilibrada", "conciencia", "saludable"],
          },
          {
            point: "Contrasts today with previous generations using Imperfect verbs (caminaban, solían comer, llevaban).",
            keywords: ["caminaban", "solian", "comian", "abuelos", "padres", "hace treinta", "hace cuarenta"],
          },
          {
            point: "Includes an accurate preposition + infinitive frame (en vez de quedarse / para mantenerse / sin comer).",
            keywords: ["en vez de quedarse", "para mantenerse", "para estar", "sin mirar", "en vez de comer"],
          },
          {
            point: "Concludes with a Grade-9 Type-2 si clause (Si + imp. subj. → conditional) OR a present subjunctive recommendation.",
            keywords: ["si los ayuntamientos", "financiaran", "ofrecieran", "seria", "llevarian", "es aconsejable que", "es imprescindible que"],
          },
        ],
        commonError:
          "Using *Si ofrecerían…* instead of **Si ofrecieran…**, or writing a one-sided rant that forgets to balance modern positives with past comparisons.",
      },
      {
        id: "social-fitness-health-p4-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "smoking-alcohol-stress",
        marks: 5,
        question:
          "Edexcel Paper 2 Q7 Extended Essay — Managing Exam Stress & Protecting Mental Wellbeing (105–135 words in **Spanish**).\nWrite an advice essay for Year 11 students preparing for their IGCSE exams. Cover ALL five elements in **Spanish**:\n- explain the causes of *el estrés escolar* and TWO physical symptoms (including **doler**)\n- warn against TWO unhealthy coping traps (such as energy drinks, vaping, alcohol, or junk food)\n- propose TWO healthy daily strategies to unwind and recharge\n- recount ONE past occasion when exam pressure overwhelmed you and how you recovered\n- deploy at least TWO accurate **Present Subjunctive** recommendations (**Te aconsejo que… / Es imprescindible que… / Recomiendo que…**)",
        hints: [
          "Physical symptoms: *el dolor de cabeza, me duelen los ojos y la espalda, estar agotado/a*.",
          "Past anecdote: *El trimestre pasado estuve completamente agotado y me dolía la cabeza cada noche, así que decidí cambiar mi horario.*",
          "Two subjunctives: *Te aconsejo que **duermas** ocho horas y **desconectes** de las redes sociales; además, es imprescindible que **hagas** ejercicio.*",
        ],
        modelAnswer:
          "Durante el año de los exámenes IGCSE, el estrés escolar afecta muchísimo a los estudiantes. Cuando repasamos sin parar, es común estar agotado y sufrir síntomas físicos: a menudo me duele la cabeza y me duelen los ojos por mirar la pantalla. Desafortunadamente, algunos alumnos intentan aguantar tomando demasiadas bebidas energéticas, comiendo comida basura o incluso empezando a vapear, lo cual es perjudicial a largo plazo. El trimestre pasado estuve agobiadísima y apenas dormía cinco horas, pero decidí reorganizarme y volver a nadar para recargar las pilas. Por experiencia, te aconsejo que desconectes de las redes sociales por la noche y es imprescindible que duermas ocho horas diarias.",
        markScheme: [
          {
            point: "Identifies exam-stress causes and two physical symptoms using accurate doler agreement and estar agotado/a.",
            keywords: ["estres escolar", "agotado", "agotada", "me duele", "me duelen", "dolor de cabeza"],
          },
          {
            point: "Warns against two unhealthy coping mechanisms (bebidas energéticas, vapear, fumar, alcohol, comida basura, perjudicial).",
            keywords: ["bebidas energeticas", "vapear", "fumar", "alcohol", "comida basura", "perjudicial"],
          },
          {
            point: "Recommends healthy stress-relief habits (deporte, nadar, recargar las pilas, desconectar, ocho horas).",
            keywords: ["recargar las pilas", "desconectes", "desconectar", "redes sociales", "ocho horas", "nadar", "deporte"],
          },
          {
            point: "Narrates a specific past exam-stress moment combining Imperfect/Preterite accurately.",
            keywords: ["trimestre pasado", "estuve", "dormia", "dolia", "decidi"],
          },
          {
            point: "Uses two accurate present subjunctive forms triggered by aconsejo que / es imprescindible que / recomiendo que.",
            keywords: ["te aconsejo que", "es imprescindible que", "recomiendo que", "duermas", "desconectes", "hagas", "descanses"],
          },
        ],
        commonError:
          "Using indicative verbs (*duermes / desconectas*) after *aconsejo que*, or forgetting *-n* in *me duelen los ojos*.",
      },
      {
        id: "social-fitness-health-p4-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "sports-and-events",
        marks: 6,
        question:
          "Edexcel Paper 2 Q7 Essay — Should Cities Host Major International Sporting Events? (120–150 words in **Spanish**).\nWrite a Grade-9 argumentative essay on hosting *los Juegos Olímpicos* or *el Mundial*:\n1. Introduce the debate and reference a real Spanish-speaking sporting example (such as Barcelona 1992 or Spanish tennis/football).\n2. Develop TWO clear benefits of hosting major tournaments.\n3. Develop TWO clear drawbacks of hosting major tournaments.\n4. Include your own ongoing connection to sport using **llevar + gerund** or **desde hace**.\n5. Include an accurate Type-2 **si** clause (*Si mi ciudad organizara… / Si yo fuera alcalde…*).\n6. Deliver a balanced, reasoned conclusion.",
        hints: [
          "Benefits: *fomentan el espíritu deportivo, unen a la gente, inspiran a los jóvenes, atraen turismo, crean empleos, modernizan el transporte* (e.g. Barcelona 1992).",
          "Drawbacks: *cuestan millones, provocan atascos enormes, ruido nocturno, subida de precios, escándalos de dopaje*.",
          "Type-2 *si* clause: **Si mi ciudad organizara los Juegos, yo invertiría…** (never conditional right after *si*!).",
        ],
        modelAnswer:
          "Debatir si conviene organizar los Juegos Olímpicos o el Mundial es complejo. Como demostró la transformación de Barcelona en 1992, por un lado estos torneos internacionales fomentan el espíritu deportivo, unen a la gente e inspiran a los jóvenes; además, atraen turismo y modernizan el transporte público. Sin embargo, por otro lado cuestan millones de euros, provocan atascos diarios y generan quejas vecinales por el ruido nocturno, la subida de los precios y los escándalos de dopaje. Personalmente, llevo seis años jugando al tenis en un club local y sé cuánto motivan estos eventos. Si yo fuera alcalde de mi ciudad, solo aceptaría ser sede si las instalaciones sirvieran para los vecinos después del torneo. En conclusión, creo que valen la pena únicamente con una inversión responsable.",
        markScheme: [
          {
            point: "Frames the debate and cites a real Spanish-speaking sporting reference (e.g. Barcelona 1992, Nadal, Alcaraz, Mundial).",
            keywords: ["barcelona", "1992", "juegos olimpicos", "mundial", "nadal", "alcaraz"],
          },
          {
            point: "Develops two clear benefits of hosting major sporting events (fomentan, unen, inspiran, turismo, empleos, transporte).",
            keywords: ["fomentan", "unen", "inspiran", "turismo", "empleos", "transporte"],
          },
          {
            point: "Develops two clear drawbacks (cuestan millones, atascos, ruido nocturno, subida de precios, dopaje).",
            keywords: ["cuestan millones", "atascos", "ruido nocturno", "precios", "dopaje"],
          },
          {
            point: "Connects personally to sport using accurate ongoing duration (llevo + gerund OR present + desde hace).",
            keywords: ["llevo", "desde hace", "jugando al", "haciendo", "practicando"],
          },
          {
            point: "Deploys an accurate Type-2 si clause (Si + imperfect subjunctive → conditional).",
            keywords: ["si yo fuera", "si mi ciudad organizara", "aceptaria", "invertiria", "asistiria", "sirvieran"],
          },
          {
            point: "Provides a balanced, reasoned conclusion weighing both sides (En conclusión, vale la pena solo si…).",
            keywords: ["en conclusion", "valen la pena", "vale la pena", "responsable", "equilibrio", "sin embargo"],
          },
        ],
        commonError:
          "Writing *Si sería alcalde* or *Si organizaría* instead of **Si fuera / organizara**, or listing only advantages without balancing drawbacks.",
      },
      {
        id: "social-fitness-health-p4-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "cinema-music-reading",
        marks: 6,
        question:
          "Edexcel Paper 2 Q7 Essay — The Role of Cinema, Music and Reading in My Life (120–150 words in **Spanish**).\nWrite a cohesive Grade-9 essay spanning Past, Present, and Future:\n1. Explain how music or playing an instrument helps you relax in daily life (**tocar** + instrument, lyrics/melody).\n2. Compare reading printed books with digital e-books.\n3. Review a recent film, novel, or live concert in the past tense (using **tratar de** in the present for the plot and **el / la protagonista**).\n4. Give a balanced judgement using at least TWO contrasting Band-5 adjectives.\n5. Include at least ONE accurate **Present Subjunctive** clause (e.g. **No creo que…** or **Es importante que…**).\n6. Finish with a specific cultural plan for next month or next summer.",
        hints: [
          "Keep *tocar* strictly for musical instruments (*toco el piano / la guitarra*, preterite *toqué*), never *jugar*!",
          "Keep plot summary in Present (*trata de…*) while putting your viewing event and reaction in Preterite (*vi, fui, me impresionó*) and atmosphere in Imperfect (*el cine estaba lleno*).",
          "Use negative belief + subjunctive: *No creo que los libros electrónicos eliminen nunca las librerías tradicionales.*",
        ],
        modelAnswer:
          "La cultura ocupa un lugar esencial en mi tiempo libre. Cada tarde toco la guitarra durante media hora y escucho canciones con letras pegadizas para desconectar de los deberes. También me apasiona la lectura: suelo sacar novelas policíacas en papel de la biblioteca, aunque cuando viajo descargo libros electrónicos porque son más prácticos. El sábado pasado fui al cine con mis amigos y vi un documental impresionante que trata de una deportista paralímpica. Aunque la trama era compleja y el ritmo parecía un poco lento al principio, la protagonista resultó conmovedora y la banda sonora fue inolvidable. No creo que las plataformas digitales reemplacen jamás la magia del cine ni de las librerías. El próximo mes asistiré a un concierto en directo en el centro.",
        markScheme: [
          {
            point: "Describes daily music/instrument habits accurately using tocar (for instruments) and music vocabulary.",
            keywords: ["toco la guitarra", "toco el piano", "toco la bateria", "canciones", "pegadizas", "desconectar"],
          },
          {
            point: "Compares printed books (en papel / novelas) with digital e-books (libros electrónicos / tableta).",
            keywords: ["en papel", "novelas", "libros electronicos", "practicos", "tableta", "biblioteca"],
          },
          {
            point: "Reviews a recent film/book/concert accurately using preterite (vi/fui/leí), present trata de, and protagonista.",
            keywords: ["fui al cine", "vi un", "vi una", "trata de", "protagonista"],
          },
          {
            point: "Gives a nuanced balanced opinion using contrasting Band-5 review adjectives (e.g. conmovedora/inolvidable vs lento/predecible/decepcionante).",
            keywords: ["conmovedora", "conmovedor", "inolvidable", "apasionante", "predecible", "decepcionante", "impresionante"],
          },
          {
            point: "Uses an accurate present subjunctive verb after no creo que / es importante que / recomiendo que.",
            keywords: ["no creo que", "es importante que", "reemplacen", "eliminen", "sustituyan", "lean", "vean"],
          },
          {
            point: "Closes with a specific future cultural plan (asistiré / iré / leeré / voy a).",
            keywords: ["asistire", "ire", "leere", "vere", "voy a", "concierto en directo"],
          },
        ],
        commonError:
          "Using *jugar la guitarra*, adding an accent to *ví*, or using present indicative (*reemplazan*) after negative opinion *No creo que…*.",
      },
    ],
  },
];
