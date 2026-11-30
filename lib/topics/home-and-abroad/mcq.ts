import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  {
    id: "home-and-abroad-m1",
    title: "Home & Abroad — MCQ Paper 1: Foundations & Core Traps",
    questions: [
      {
        id: "home-and-abroad-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "regions-and-towns",
        question:
          "Choose the grammatically correct sentence to say **'Málaga is located on the south coast of Spain'**.",
        options: [
          "Málaga está situada en la costa sur de España.",
          "Málaga es situada en la costa sur de España.",
          "Málaga está situado en la costa sur de España.",
          "Málaga tiene situada en la costa sur de España.",
        ],
        answerIndex: 0,
        hints: [
          "Geographical location on a map always uses **estar**, never *ser*.",
          "Make the participle agree with feminine *Málaga* (*la ciudad*).",
        ],
        explanation:
          "Geographical location requires **está** (from *estar*), and *situada* takes feminine *-a* to agree with the city *Málaga*; *es situada* wrongly uses *ser*, and *situado* misses feminine agreement.",
      },
      {
        id: "home-and-abroad-m1-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "holidays-and-accommodation",
        question:
          "How do you say **'Last summer I went on holiday to Greece'** in idiomatic Spanish?",
        options: [
          "El verano pasado fui en vacaciones a Grecia.",
          "El verano pasado fui de vacaciones a Grecia.",
          "El verano pasado iba en vacación a Grecia.",
          "El verano pasado fui por vacaciones a Grecia.",
        ],
        answerIndex: 1,
        hints: [
          "Think of the fixed preposition in the idiom *ir ___ vacaciones*.",
          "*Las vacaciones* is always plural and never uses *en*.",
        ],
        explanation:
          "The fixed Spanish idiom for 'to go on holiday' is **ir de vacaciones** (*fui de vacaciones*). Writing *en vacaciones* or singular *vacación* is an Anglicism that loses marks.",
      },
      {
        id: "home-and-abroad-m1-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "holidays-and-accommodation",
        question:
          "Complete the sentence correctly: *El año pasado _______ Madrid y Toledo con mi familia.*",
        options: [
          "visité a",
          "visito a",
          "visité",
          "visitaré",
        ],
        answerIndex: 2,
        hints: [
          "*El año pasado* ('last year') triggers the Preterite tense.",
          "Does Spanish use the personal *a* before cities?",
        ],
        explanation:
          "**Visité** is the *yo* preterite of *visitar*, and Spanish NEVER uses the personal *a* before cities or countries (*visité Madrid*, NOT *visité a Madrid*).",
      },
      {
        id: "home-and-abroad-m1-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "transport-and-directions",
        question:
          "Which phrase correctly completes: *Salimos a las siete _______ para ir al aeropuerto ___ autocar*?",
        options: [
          "en la mañana … por el",
          "por la mañana … por el",
          "de la mañana … por",
          "de la mañana … en",
        ],
        answerIndex: 3,
        hints: [
          "After a specific clock time (*a las siete*), Spanish uses **de** for a.m./p.m.",
          "Means of transport take **en** with NO definite article.",
        ],
        explanation:
          "Specific clock hours take **de la mañana** (*a las siete de la mañana*, whereas general 'in the morning' is *por la mañana*), and transport takes **en** without an article (**en autocar**).",
      },
      {
        id: "home-and-abroad-m1-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "weather-and-climate",
        question:
          "Which sentence correctly expresses **'In August it is very hot on the island'**?",
        options: [
          "En agosto hace mucho calor en la isla.",
          "En agosto hace muy calor en la isla.",
          "En agosto está mucho calor en la isla.",
          "En agosto es muy caliente en la isla.",
        ],
        answerIndex: 0,
        hints: [
          "Weather heat uses *hacer* + the masculine noun *calor*.",
          "Nouns are modified by *mucho*, never the adverb *muy*.",
        ],
        explanation:
          "**Hace mucho calor** is right because *calor* is a masculine singular noun ('it makes much heat'). *Hace muy calor* and *es muy caliente* are classic Anglicisms.",
      },
      {
        id: "home-and-abroad-m1-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "regions-and-towns",
        question:
          "Complete the comparison of equality: *En mi barrio hay _______ espacios verdes _______ en el centro.*",
        options: [
          "tan … como",
          "tantos … como",
          "tantas … como",
          "tanto … que",
        ],
        answerIndex: 1,
        hints: [
          "Look at what follows the first blank: *espacios verdes* is a masculine plural noun.",
          "Adjectives take *tan … como*, whereas nouns take *tanto/a/os/as … como*.",
        ],
        explanation:
          "Before a masculine plural noun (*espacios verdes*), 'as many … as' requires **tantos … como**. *Tan … como* is only used before adjectives or adverbs.",
      },
      {
        id: "home-and-abroad-m1-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "holidays-and-accommodation",
        question:
          "Which option accurately completes the past-tense hotel complaint: *Cuando abrimos la puerta, la habitación _______ sucia y no _______ toallas*?",
        options: [
          "fue … hubo",
          "era … habían",
          "estaba … había",
          "estuvo … habían",
        ],
        answerIndex: 2,
        hints: [
          "Being dirty is a temporary ongoing background state when you opened the door → Imperfect of *estar*.",
          "Impersonal 'there were' in the past background is ALWAYS singular!",
        ],
        explanation:
          "Ongoing room cleanliness takes **estaba** (Imperfect of *estar*), and impersonal 'there was/were' is strictly singular **había** (never plural *habían*).",
      },
      {
        id: "home-and-abroad-m1-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "holidays-and-accommodation",
        question:
          "Choose the correct *yo* Preterite sentence for **'I looked for a cheap guesthouse online'**.",
        options: [
          "Buscé para una pensión barata en línea.",
          "Busqué para una pensión barata en línea.",
          "Buscé una pensión barata en línea.",
          "Busqué una pensión barata en línea.",
        ],
        answerIndex: 3,
        hints: [
          "Verbs ending in *-car* change *c → qu* before *-é* in the *yo* Preterite.",
          "Remember that *buscar* already includes 'for' in its meaning!",
        ],
        explanation:
          "**Busqué una pensión barata en línea** applies the *-car → -qué* spelling shift and avoids the incorrect preposition *para* after *buscar*.",
      },
      {
        id: "home-and-abroad-m1-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "transport-and-directions",
        question:
          "At Madrid-Barajas airport you hear: *«El vuelo IB342 con destino a Bogotá lleva cuarenta minutos de retraso.»* What is happening?",
        options: [
          "The flight to Bogotá is delayed by forty minutes.",
          "The flight to Bogotá leaves from Gate 40.",
          "The flight to Bogotá has been cancelled.",
          "Boarding closes in forty minutes.",
        ],
        answerIndex: 0,
        hints: [
          "Focus on the idiom *llevar … de retraso*.",
          "*Cuarenta minutos* tells you the length of that delay.",
        ],
        explanation:
          "**Llevar cuarenta minutos de retraso** means to be forty minutes delayed. 'Cancelled' would be *cancelado*, and 'boarding gate' would be *puerta de embarque*.",
      },
      {
        id: "home-and-abroad-m1-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "transport-and-directions",
        question:
          "A polite elderly stranger asks *«Perdone, ¿dónde está el ayuntamiento?»* Which reply keeps the correct **usted** register throughout?",
        options: [
          "Sigue todo recto y cruza la plaza.",
          "Siga todo recto y cruce la plaza.",
          "Siga todo recto y cruza la plaza.",
          "Sigues todo recto y cruces la plaza.",
        ],
        answerIndex: 1,
        hints: [
          "Because the stranger used *Perdone* (*usted*), both imperatives must be formal **usted** forms.",
          "Check the *-zar → -ce* spelling change in *cruzar*.",
        ],
        explanation:
          "**Siga todo recto y cruce la plaza** keeps both verbs in the polite *usted* imperative (*seguir → siga*, *cruzar → cruce*). *Sigue/cruza* are informal *tú* commands.",
      },
      {
        id: "home-and-abroad-m1-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "weather-and-climate",
        question:
          "Complete the weather forecast for tomorrow: *Mañana en el norte _______ lluvias fuertes y _______ mucho viento.*",
        options: [
          "habrán … hace",
          "hubo … hará",
          "habrá … hará",
          "habría … hizo",
        ],
        answerIndex: 2,
        hints: [
          "*Mañana* triggers the Simple Future tense.",
          "Impersonal *haber* stays singular even before plural *lluvias fuertes*!",
        ],
        explanation:
          "Simple Future of impersonal *haber* is strictly singular **habrá** (*habrá lluvias fuertes*), and Simple Future of *hacer* is **hará** (*hará mucho viento*).",
      },
      {
        id: "home-and-abroad-m1-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "festivals-and-customs",
        question:
          "Complete the sentence about *Las Fallas* using passive *se*: *En marzo se _______ enormes estatuas de madera en las calles de Valencia.*",
        options: [
          "construye",
          "construyó",
          "construir",
          "construyen",
        ],
        answerIndex: 3,
        hints: [
          "*En marzo* indicates a habitual present custom.",
          "In passive *se*, the verb agrees in number with *enormes estatuas* (plural!).",
        ],
        explanation:
          "Because *enormes estatuas* is plural and the sentence describes an annual tradition in the present, passive *se* requires 3rd-person plural **construyen** (*se construyen*).",
      },
      {
        id: "home-and-abroad-m1-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "festivals-and-customs",
        question:
          "Read: *«El año pasado asistí a la Semana Santa en Sevilla; es una costumbre muy antigua.»* Which English translation is completely accurate?",
        options: [
          "Last year I attended Holy Week in Seville; it is a very old custom.",
          "Last year I assisted at Holy Week in Seville; it is a very old costume.",
          "Last year I attended Holy Week in Seville; it is a very old costume.",
          "Last year I helped with Holy Week in Seville; it is a very old habit.",
        ],
        answerIndex: 0,
        hints: [
          "Watch out for TWO classic IGCSE false friends: *asistir a* and *la costumbre*!",
          "'Costume' in Spanish is *el disfraz* or *el traje*, NOT *la costumbre*.",
        ],
        explanation:
          "**Asistir a** means 'to attend' (not 'assist/help', which is *ayudar*), and **la costumbre** means 'custom/tradition' (not 'costume', which is *el disfraz*).",
      },
      {
        id: "home-and-abroad-m1-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "weather-and-climate",
        question:
          "How do you say **'While we were walking through the old quarter, it suddenly started to pour with rain'**?",
        options: [
          "Mientras caminábamos por el casco antiguo, empezará a llover a cántaros de repente.",
          "Mientras caminábamos por el casco antiguo, de repente empezó a llover a cántaros.",
          "Mientras caminamos ayer por el casco antiguo, de repente empezaba a llover a cántaros.",
          "Mientras caminábamos por el casco antiguo, de repente hizo lloviendo a cántaros.",
        ],
        answerIndex: 1,
        hints: [
          "*Mientras* ('while') introduces the ongoing action in progress → Imperfect (*caminábamos*).",
          "The sudden start of heavy rain (*de repente*) interrupts that walk → Preterite (*empezó*).",
          "Eliminate future *empezará*, inverted *caminamos … empezaba*, and ungrammatical *hizo lloviendo*.",
        ],
        explanation:
          "**Mientras caminábamos … de repente empezó a llover a cántaros** sets the ongoing walk in the Imperfect (*caminábamos*) and marks the sudden interruption with the Preterite (*empezó*).",
      },
      {
        id: "home-and-abroad-m1-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "regions-and-towns",
        question:
          "Spot the ONLY noun phrase below where the article and adjective agreement are **100% correct**:",
        options: [
          "una mapa turística muy útil",
          "la clima mediterránea agradable",
          "un paisaje pintoresco e inolvidable",
          "una viaje larga y cara",
        ],
        answerIndex: 2,
        hints: [
          "Check the gender of *mapa*, *clima*, *paisaje*, and *viaje*.",
          "Remember *-aje* nouns (*viaje, paisaje*), *el mapa*, and Greek *-ma* nouns (*el clima*) are ALL masculine!",
          "Also check *y → e* before *in-* in *pintoresco e inolvidable*.",
        ],
        explanation:
          "**Un paisaje pintoresco e inolvidable** is completely accurate: *el paisaje* is masculine and *y* becomes *e* before *i-*, whereas *el mapa*, *el clima*, and *el viaje* are all masculine (making *una mapa*, *la clima*, and *una viaje* wrong).",
      },
      {
        id: "home-and-abroad-m1-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "regions-and-towns",
        question:
          "Complete the sentence about the Canary Islands with 100% accurate verbs and adjective agreement: *Las islas Canarias _______ en el océano Atlántico y _______ famosas por sus playas volcánicas.*",
        options: [
          "son situadas … están",
          "están situados … son",
          "está situada … es",
          "están situadas … son",
        ],
        answerIndex: 3,
        hints: [
          "Geographical location ALWAYS uses **estar**, while permanent fame/character uses **ser**.",
          "Check both number and gender: *Las islas Canarias* is feminine plural!",
        ],
        explanation:
          "**Están situadas … son** pairs plural **estar** + feminine plural *situadas* for map location with plural **ser** (*son*) for an enduring trait. Students often fall into the trap of using *ser* (*son situadas*) for fixed geography or defaulting to masculine *situados*.",
      },
      {
        id: "home-and-abroad-m1-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "holidays-and-accommodation",
        question:
          "Choose the ONLY grammatically accurate Spanish sentence for **'We waited for the coach and paid for the double room at reception'**.",
        options: [
          "Esperamos el autocar y pagamos la habitación doble en recepción.",
          "Esperamos por el autocar y pagamos para la habitación doble en recepción.",
          "Esperamos para el autocar y pagamos por la habitación doble en recepción.",
          "Esperamos al autocar y pagamos de la habitación doble en recepción.",
        ],
        answerIndex: 0,
        hints: [
          "Like *buscar*, the verbs **esperar** ('to wait for') and **pagar** ('to pay for') already include 'for' inside the verb.",
          "Check every preposition: *pagar* takes the thing paid for as a direct object, with no *de* or *para* (*pagar por* also exists, but the direct object is the safe exam choice).",
        ],
        explanation:
          "**Esperamos el autocar y pagamos la habitación doble en recepción** takes direct objects with no extra preposition. A very common IGCSE trap is inserting English-style *por* or *para* after *esperar* and *pagar* (*esperamos por / pagamos para*).",
      },
      {
        id: "home-and-abroad-m1-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "transport-and-directions",
        question:
          "Read this station diary note: *«Cuando llegamos al andén dos, el tren regional acababa de salir.»* What does **acababa de salir** mean in this context?",
        options: [
          "was scheduled to leave in two minutes",
          "has just departed right this moment",
          "had just left moments earlier",
          "was cancelled before reaching the platform",
        ],
        answerIndex: 2,
        hints: [
          "Recall the travel idiom **acabar de + infinitive** ('to have just…').",
          "Notice the tense of *acababa*: it is in the **Imperfect**, shifting 'has just' one step further into the past!",
        ],
        explanation:
          "In the Imperfect, **acabar de + infinitive** (*acababa de salir*) translates as **'had just left'**. Confusing it with Present *acaba de salir* ('has just left') is a frequent Edexcel Paper 2 Reading time-frame trap.",
      },
      {
        id: "home-and-abroad-m1-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "weather-and-climate",
        question:
          "Select the ONLY sentence that applies the **mucho vs muy** weather rule with 100% accuracy in the Imperfect tense:",
        options: [
          "En invierno en Burgos hacía muy viento y estaba mucho nublado.",
          "En invierno en Burgos hacía mucho viento y estaba muy nublado.",
          "En invierno en Burgos estaba mucho viento y hacía muy nublado.",
          "En invierno en Burgos era mucho viento y había muy nublado.",
        ],
        answerIndex: 1,
        hints: [
          "*El viento* is a masculine noun after *hacer*, so which intensifier modifies a noun?",
          "*Nublado* is a true adjective paired with *estar*, so it requires an adverb (*muy*).",
          "Check that each weather word sits inside its own verb pillar (*hacer + noun*, *estar + adjective*).",
        ],
        explanation:
          "**Hacía mucho viento y estaba muy nublado** uses **mucho** before the noun *viento* (with *hacer*) and **muy** before the adjective *nublado* (with *estar*). Swapping them (*hacía muy viento* or *estaba mucho nublado*) is one of the top Paper 2 Q7 weather traps.",
      },
      {
        id: "home-and-abroad-m1-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "festivals-and-customs",
        question:
          "Complete this description of *Semana Santa* with accurate **passive `se`** agreement: *En primavera se _______ la Semana Santa en toda Andalucía y se _______ procesiones solemnes con tambores.*",
        options: [
          "celebran … organiza",
          "celebran … organizan",
          "celebra … organiza",
          "celebra … organizan",
        ],
        answerIndex: 3,
        hints: [
          "In passive *se*, each verb must match the number of its own grammatical subject.",
          "Check *la Semana Santa* (singular) versus *procesiones solemnes* (plural).",
          "Use the Present tense because *En primavera* describes a recurring annual custom.",
        ],
        explanation:
          "**Celebra … organizan** matches singular **la Semana Santa** with 3rd-person singular *se celebra* and plural **procesiones solemnes** with 3rd-person plural *se organizan*. Candidates frequently freeze passive *se* in the singular (*se organiza procesiones*), dropping grammar accuracy marks.",
      },
    ],
  },
  {
    id: "home-and-abroad-m2",
    title: "Home & Abroad — MCQ Paper 2: Reading Brochures, Announcements & Grammar",
    questions: [
      {
        id: "home-and-abroad-m2-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "transport-and-directions",
        question:
          "You want to travel from Madrid to Valencia and come back two days later. What ticket do you ask for at *la taquilla*?",
        options: [
          "un billete sencillo",
          "una tarjeta de embarque",
          "un folleto turístico",
          "un billete de ida y vuelta",
        ],
        answerIndex: 3,
        hints: [
          "*Ida* = outward journey; *vuelta* = return journey.",
          "*Un billete sencillo* is only one-way.",
        ],
        explanation:
          "**Un billete de ida y vuelta** is a return (round-trip) ticket. *Un billete sencillo* is a single one-way ticket, and *una tarjeta de embarque* is a flight boarding pass.",
      },
      {
        id: "home-and-abroad-m2-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "holidays-and-accommodation",
        question:
          "Read the hotel brochure extract: *«El precio incluye alojamiento con media pensión y acceso gratuito a la piscina climatizada.»* What meals are included?",
        options: [
          "Breakfast and one main meal (usually dinner)",
          "Breakfast, lunch, dinner, and snacks",
          "Room only with no meals included",
          "Breakfast only alongside outdoor pool entry",
        ],
        answerIndex: 0,
        hints: [
          "Contrast *pensión completa* (all three meals) with *media pensión* (*media* = half).",
          "*Alojamiento y desayuno* would be B&B.",
        ],
        explanation:
          "**Media pensión** ('half board') includes breakfast plus one main meal (typically dinner), whereas *pensión completa* ('full board') covers all meals.",
      },
      {
        id: "home-and-abroad-m2-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "regions-and-towns",
        question:
          "What does *«Mis tíos viven en las afueras porque es menos ruidoso que el centro»* tell us?",
        options: [
          "They live abroad because the city centre is too expensive.",
          "They live on the outskirts because it is less noisy than the centre.",
          "They live in the countryside because it is noisier than the centre.",
          "They live in the old town because it is quieter than the suburbs.",
        ],
        answerIndex: 1,
        hints: [
          "Don't confuse *las afueras* ('the outskirts/suburbs') with *el extranjero* ('abroad')!",
          "*Menos ruidoso que* = less noisy than.",
        ],
        explanation:
          "**En las afueras** means 'on the outskirts / in the suburbs' (whereas 'abroad' is *en el extranjero*), and *menos ruidoso que* means 'less noisy than'.",
      },
      {
        id: "home-and-abroad-m2-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "transport-and-directions",
        question:
          "What is the exact meaning of: *«Acabamos de facturar las maletas y ahora vamos al control de seguridad»*?",
        options: [
          "We finished packing our suitcases and are waiting at customs.",
          "We are going to check in our suitcases after security.",
          "We have just checked in our suitcases and now we are going to security.",
          "We usually check in our luggage before buying our boarding pass.",
        ],
        answerIndex: 2,
        hints: [
          "Recall the verbal idiom **acabar de + infinitive** in the Present tense.",
          "*Facturar las maletas* = to check in suitcases (packing is *hacer la maleta*).",
        ],
        explanation:
          "Present-tense **acabamos de facturar** means 'we have just checked in', and *el control de seguridad* is the airport security check.",
      },
      {
        id: "home-and-abroad-m2-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "transport-and-directions",
        question:
          "Choose the grammatically accurate phrase for **'take the first street on the left and cross at the third crossroads'** (informal *tú*):",
        options: [
          "toma la primer calle a la izquierda y cruza en el tercero cruce",
          "tome la primera calle a la izquierda y cruce en el tercer cruce",
          "toma la primera calle en la izquierda y cruza al tercero cruce",
          "toma la primera calle a la izquierda y cruza en el tercer cruce",
        ],
        answerIndex: 3,
        hints: [
          "Informal *tú* imperatives of *tomar* and *cruzar* are *toma* and *cruza*.",
          "*Primero* and *tercero* drop *-o* ONLY before masculine singular nouns (*el tercer cruce*, NOT feminine *la primera calle*!).",
        ],
        explanation:
          "Feminine *calle* keeps full **la primera calle**, while masculine singular *cruce* triggers apocopation to **el tercer cruce**, paired with *tú* commands *toma* and *cruza*.",
      },
      {
        id: "home-and-abroad-m2-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "weather-and-climate",
        question:
          "Select the sentence that uses **estar**, **hacer**, and **haber** completely accurately for today's weather:",
        options: [
          "Hoy el cielo está despejado, aunque hay viento suave y hace fresco.",
          "Hoy el cielo es despejado, aunque hace niebla y está fresco.",
          "Hoy el cielo está despejado, aunque está viento suave y hay fresco.",
          "Hoy el cielo hay despejado, aunque hace mucho nublado.",
        ],
        answerIndex: 0,
        hints: [
          "Sky condition (*despejado* = clear) is a temporary state → *estar*.",
          "*Fresco* ('cool weather') pairs with *hacer* (*hace fresco*), and *viento* can follow *hay* or *hace* (never *está viento*!).",
        ],
        explanation:
          "**El cielo está despejado** (adjective state with *estar*), **hay viento suave** (noun with *hay*), and **hace fresco** (weather expression with *hacer*) follow all Spanish weather rules.",
      },
      {
        id: "home-and-abroad-m2-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "holidays-and-accommodation",
        question:
          "Read Lucas's review: *«Nos alojamos en un parador precioso, aunque el ascensor estaba averiado y tuvimos que subir las maletas a pie.»* What was the downside?",
        options: [
          "The air conditioning was noisy so they asked for a refund.",
          "The lift was out of order so they had to carry their suitcases up on foot.",
          "The hotel was too far from the station so they walked into town.",
          "The room had no view of the castle and the stairs were dirty.",
        ],
        answerIndex: 1,
        hints: [
          "Key vocabulary: *el ascensor* (lift) + *averiado* (broken down / out of order).",
          "*Tuvimos que subir … a pie* = we had to go up / carry up … on foot.",
        ],
        explanation:
          "**El ascensor estaba averiado** means the lift was broken down, forcing them (*tuvimos que*, preterite of *tener que*) to carry their suitcases upstairs on foot (*a pie*).",
      },
      {
        id: "home-and-abroad-m2-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "festivals-and-customs",
        question:
          "Which festival matches this description: *«Cada noviembre en México las familias decoran altares con velas, flores naranjas y fotos para recordar con alegría a sus seres queridos»*?",
        options: [
          "Las Fallas de Valencia",
          "Los Sanfermines de Pamplona",
          "El Día de los Muertos",
          "La Tomatina de Buñol",
        ],
        answerIndex: 2,
        hints: [
          "Spot the country (*México*), month (*noviembre*), and *altares con velas y flores*.",
          "*Recordar a sus seres queridos* = to remember their loved ones.",
        ],
        explanation:
          "**El Día de los Muertos** takes place on 1–2 November in Mexico with home *altares* (*ofrendas*), candles, marigolds, and photographs honouring departed relatives.",
      },
      {
        id: "home-and-abroad-m2-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "regions-and-towns",
        question:
          "Complete with the correct comparative: *El tren de alta velocidad es mucho _______ rápido y cómodo _______ el autocar, así que es _______ opción para viajar lejos.*",
        options: [
          "más … como … la más buena",
          "tan … que … la mejor",
          "más … de … la mejor",
          "más … que … la mejor",
        ],
        answerIndex: 3,
        hints: [
          "Inequality comparisons use *más + adjective + que*.",
          "Never write *más buena* — use the irregular comparative/superlative **mejor**!",
        ],
        explanation:
          "Comparisons of superiority take **más … que**, and the irregular superlative of *buena* is **la mejor opción** (never *la más buena*).",
      },
      {
        id: "home-and-abroad-m2-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "holidays-and-accommodation",
        question:
          "Read the receptionist's reply: *«Lo siento muchísimo, señora; ahora mismo le doy la llave de otra habitación doble en la cuarta planta, más tranquila.»* How does the hotel solve the problem?",
        options: [
          "By immediately giving her the key to a quieter double room on the fourth floor.",
          "By repairing the lock on her fourth-floor single room straight away.",
          "By offering her a discount on her room bill when she checks out tomorrow.",
          "By moving her to a twin room on the ground floor near reception.",
        ],
        answerIndex: 0,
        hints: [
          "*Ahora mismo le doy la llave* = right now I'll give you the key.",
          "*Cuarta planta, más tranquila* = fourth floor, quieter.",
        ],
        explanation:
          "*Otra habitación doble en la cuarta planta, más tranquila* means another, quieter double room on the fourth floor.",
      },
      {
        id: "home-and-abroad-m2-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "weather-and-climate",
        question:
          "Choose the correct Preterite forms to complete: *El sábado en la sierra _______ muchísimo y por la noche _______ cinco grados bajo cero.*",
        options: [
          "nieva … hace",
          "nevó … hizo",
          "nevaba … hará",
          "nevaron … hicieron",
        ],
        answerIndex: 1,
        hints: [
          "The sentence narrates completed weather events last Saturday (*El sábado…*).",
          "Weather verbs *nevar* and *hacer* stay in the 3rd-person singular (*nevó*, *hizo*)!",
        ],
        explanation:
          "Single-day completed past weather uses 3rd-person singular Preterite: **nevó** (it snowed) and **hizo** (*hizo cinco grados bajo cero* — never plural *hicieron* for temperature!).",
      },
      {
        id: "home-and-abroad-m2-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "festivals-and-customs",
        question:
          "In *Los Sanfermines* in Pamplona, what does *«La gente se viste de blanco y lleva un pañuelo rojo al cuello antes del encierro»* describe?",
        options: [
          "Spectators throwing red paint before the evening fireworks.",
          "Dancers wearing red dresses around a midnight bonfire.",
          "People dressing in white with a red neckerchief before the bull run.",
          "Musicians marching through the cathedral square in white cloaks.",
        ],
        answerIndex: 2,
        hints: [
          "*Vestirse de blanco* = to dress in white (*vestirse* is an *e → i* stem-changer: *se viste*).",
          "*Un pañuelo rojo* = red neckerchief/scarf; *el encierro* = running of the bulls.",
        ],
        explanation:
          "During *San Fermín* in Pamplona, participants dress in white (*se viste de blanco*) with a red kerchief (*pañuelo rojo*) before the morning running of the bulls (*el encierro*).",
      },
      {
        id: "home-and-abroad-m2-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "transport-and-directions",
        question:
          "Station announcement: *«Atención, pasajeros del tren AVE a Sevilla de las diez y cuarto: debido a una avería en la vía tres, la salida se efectuará desde el andén ocho en vez del andén cinco; además, será necesario hacer transbordo en Córdoba.»* Which statement is TRUE?",
        options: [
          "The train leaves from Platform 5 and runs non-stop to Seville.",
          "The train is delayed until 10:45 and leaves from Track 3.",
          "Passengers must change trains at Platform 5 before reaching Madrid.",
          "Instead of Platform 5, the train departs from Platform 8 and requires a transfer in Córdoba.",
        ],
        answerIndex: 3,
        hints: [
          "Look carefully at the connector **en vez de** ('instead of')!",
          "*Desde el andén ocho en vez del andén cinco* flips the platform number.",
          "*Será necesario hacer transbordo en Córdoba* = passengers will need to change trains in Córdoba.",
        ],
        explanation:
          "**En vez del andén cinco** means 'instead of Platform 5', so departure is from **Platform 8** (*el andén ocho*), and *hacer transbordo en Córdoba* means changing trains in Córdoba.",
      },
      {
        id: "home-and-abroad-m2-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "holidays-and-accommodation",
        question:
          "Identify the sentence that correctly distinguishes **el guía** from **la guía**:",
        options: [
          "Compramos una guía turística de Perú y contratamos a un guía muy simpático en Cuzco.",
          "Compramos un guía turístico de Perú y contratamos a una guía muy simpático en Cuzco.",
          "Compramos la guía turístico de Perú y hablamos con el guía artística.",
          "Compramos una guía turístico de Perú y visitamos un guía antiguo.",
        ],
        answerIndex: 0,
        hints: [
          "Which gender means the printed **guidebook** that you buy (*comprar*)?",
          "Which form means the **person** you hire (*contratar a* — with personal *a*!)?",
          "Check adjective agreement on *turística* and *simpático*.",
        ],
        explanation:
          "**Una guía turística** (feminine) is a printed guidebook, whereas **un guía muy simpático** (masculine — or *una guía muy simpática* for a woman) is the human tour guide, preceded by personal **a** after *contratamos*.",
      },
      {
        id: "home-and-abroad-m2-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "festivals-and-customs",
        question:
          "Which Grade-9 sentence correctly uses a **purpose conjunction + Present Subjunctive** to explain why you want to visit Valencia?",
        options: [
          "Quiero ir a Valencia el año que viene para que puedo ver Las Fallas.",
          "Quiero ir a Valencia el año que viene para que mis padres puedan ver Las Fallas.",
          "Quiero ir a Valencia el año que viene para mis padres pueden ver Las Fallas.",
          "Quiero ir a Valencia el año que viene para que podré ver Las Fallas.",
        ],
        answerIndex: 1,
        hints: [
          "Same-subject 'in order to' uses *para + infinitive* (*Quiero ir … para ver*).",
          "When the subject changes ('so that my parents can see'), Spanish uses **para que + Present Subjunctive**!",
          "Check the 3rd-person plural Present Subjunctive of *poder* (*puedan*).",
        ],
        explanation:
          "**Para que** ('so that', with a change of subject to *mis padres*) ALWAYS triggers the Present Subjunctive: **puedan** (never indicative *puedo*/*pueden* or future *podré*).",
      },
      {
        id: "home-and-abroad-m2-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "regions-and-towns",
        question:
          "Read Pablo's comparison of two Spanish cities: *«Bilbao no es tan grande como Madrid, pero sus calles son igual de limpias y el alquiler es mucho más barato.»* Which statement is TRUE?",
        options: [
          "Madrid has cheaper rent and noticeably cleaner streets than Bilbao.",
          "Bilbao is larger than Madrid and has far more expensive housing.",
          "Bilbao is smaller than Madrid, equally clean, and has much cheaper rent.",
          "Both cities are the exact same size, though Madrid offers cheaper rent.",
        ],
        answerIndex: 2,
        hints: [
          "Decode the negative equality comparison: **no es tan grande como** ('is not as big as').",
          "Check *igual de limpias* ('equally clean') and *el alquiler es mucho más barato* ('rent is much cheaper').",
        ],
        explanation:
          "**No es tan grande como Madrid** means Bilbao is smaller than Madrid, while *igual de limpias* ('equally clean') and *el alquiler es mucho más barato* ('rent is much cheaper') confirm all three facts. A common reading trap is ignoring *no* before *tan grande como* and assuming both cities are the same size.",
      },
      {
        id: "home-and-abroad-m2-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "holidays-and-accommodation",
        question:
          "Read this youth hostel notice: *«En temporada alta es necesario reservar con antelación si quieres una habitación individual con baño privado.»* What advice does the notice give?",
        options: [
          "Guests can only sleep in shared dormitories during the quiet off-season.",
          "Private bathrooms remain closed whenever the youth hostel is fully booked.",
          "Prices drop automatically if you request a double room on arrival day.",
          "In peak season you must book in advance for a single room with a private bathroom.",
        ],
        answerIndex: 3,
        hints: [
          "*Temporada alta* = peak/high season; *reservar con antelación* = to book in advance.",
          "*Una habitación individual* = a single room (contrast *habitación doble*).",
        ],
        explanation:
          "**En temporada alta es necesario reservar con antelación** means it is necessary to book ahead during peak season to secure a single room (*habitación individual*) with an en-suite bathroom. Candidates sometimes misread *con antelación* as 'on arrival' or confuse *individual* with *doble*.",
      },
      {
        id: "home-and-abroad-m2-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "transport-and-directions",
        question:
          "Past security at Barcelona airport, you hear: *«Última llamada para los pasajeros del vuelo a Lima: diríjanse inmediatamente a la puerta de embarque B14 con su tarjeta de embarque y pasaporte.»* What must passengers do?",
        options: [
          "Go straight to boarding gate B14 with their boarding pass and passport.",
          "Return to check-in desk B14 to weigh and drop off their heavy luggage.",
          "Wait at customs desk B14 to purchase a return train ticket into Lima.",
          "Walk down to railway platform B14 to catch the connecting shuttle train.",
        ],
        answerIndex: 0,
        hints: [
          "Distinguish **la puerta de embarque** ('boarding gate') from *el andén* ('train platform') and *la aduana* ('customs').",
          "*La tarjeta de embarque* = boarding pass; *última llamada* = final call.",
        ],
        explanation:
          "**Diríjanse a la puerta de embarque B14 con su tarjeta de embarque** instructs passengers to go straight to boarding gate B14 with their boarding pass and passport. A classic Paper 1 Listening trap is confusing *puerta de embarque* with check-in (*facturar el equipaje*) or customs (*la aduana*).",
      },
      {
        id: "home-and-abroad-m2-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "weather-and-climate",
        question:
          "Read Nuria's holiday diary: *«Al principio de la excursión el cielo estaba despejado, pero a mediodía hubo una tormenta con relámpagos y tuvimos que volver al hotel.»* What happened?",
        options: [
          "The sky stayed clear and sunny all afternoon until they returned at midnight.",
          "Thick fog covered the coastal trail at dawn, so they cancelled early.",
          "The sky started out clear, yet at midday a lightning storm forced them back.",
          "Heavy snow fell across the valley all morning before clearing at midday.",
        ],
        answerIndex: 2,
        hints: [
          "*El cielo estaba despejado* = the sky was clear (Imperfect background at the start).",
          "*A mediodía* = at midday (NOT midnight, which is *a medianoche*!).",
          "*Una tormenta con relámpagos* = a storm with lightning.",
        ],
        explanation:
          "The diary contrasts a clear start (*estaba despejado*) with a midday storm featuring lightning (*a mediodía hubo una tormenta con relámpagos*) that forced them back (*tuvimos que volver*). Students frequently confuse *mediodía* ('midday') with *medianoche* ('midnight') or misread *despejado* as cloudy.",
      },
      {
        id: "home-and-abroad-m2-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "festivals-and-customs",
        question:
          "Read this text about Carnival in Cádiz: *«Después de un largo viaje en autocar, llegamos a Cádiz, donde es costumbre disfrazarse de personajes históricos durante los desfiles.»* What do **un largo viaje** and **disfrazarse** mean?",
        options: [
          "a huge coach trip … to respect ancient village traditions",
          "a long journey … to dress up in fancy-dress costumes",
          "a wide coastal road … to attend a solemn drum procession",
          "a large luxury hotel … to watch colourful evening fireworks",
        ],
        answerIndex: 1,
        hints: [
          "Watch out for the false friend **largo**: it does NOT mean 'large' (*grande*)!",
          "Remember **el disfraz** ('fancy-dress costume') versus **la costumbre** ('custom/tradition').",
          "*Disfrazarse de…* is the reflexive verb derived from *el disfraz*.",
        ],
        explanation:
          "**Un largo viaje** means 'a long journey' (*largo* = long, NOT large), and **disfrazarse** means 'to dress up in fancy dress' (from *el disfraz*). Mixing up the false friends *largo/large* and *costumbre/costume* is an infamous Edexcel Paper 2 Reading trap.",
      },
    ],
  },
  {
    id: "home-and-abroad-m3",
    title: "Home & Abroad — MCQ Paper 3: Grade-9 Nuance, Idioms & Subjunctive Stretch",
    questions: [
      {
        id: "home-and-abroad-m3-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "regions-and-towns",
        question:
          "How do you say **'The worst thing about living in the historic centre is that there is too much noise'**?",
        options: [
          "El más malo de vivir en el centro histórico es que hay demasiado ruido.",
          "La peor de vivir en el centro histórico es que hay demasiado ruido.",
          "Lo peor de vivir en el centro histórico es que hay demasiado ruido.",
          "Lo menos malo de vivir en el centro histórico es que hay muy ruido.",
        ],
        answerIndex: 2,
        hints: [
          "Abstract 'the best thing / the worst thing' uses the neuter article **lo**.",
          "The irregular superlative of *malo* is *peor* (never *más malo*).",
        ],
        explanation:
          "Neuter **lo peor de + infinitive** expresses 'the worst thing about -ing…'. Feminine *la peor* needs a feminine noun, and *más malo* is ungrammatical here.",
      },
      {
        id: "home-and-abroad-m3-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "transport-and-directions",
        question:
          "Complete the sentence in the Preterite: *Ayer me levanté tarde y por desgracia _______ el último tren a Barcelona.*",
        options: [
          "extrañé",
          "eché de menos",
          "falté",
          "perdí",
        ],
        answerIndex: 3,
        hints: [
          "In English we 'miss' a train, emotional 'miss' (*echar de menos*) and 'be absent from' (*faltar a*) are different verbs in Spanish!",
          "Spanish says 'I lost the train'.",
        ],
        explanation:
          "To miss a train, bus, or flight in Spanish is ALWAYS **perder** (**perdí el último tren**). *Echar de menos* / *extrañar* means missing a person or home emotionally!",
      },
      {
        id: "home-and-abroad-m3-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "festivals-and-customs",
        question:
          "Which festival takes place on the **last Wednesday of August in Buñol** and involves throwing overripe tomatoes?",
        options: [
          "La Tomatina",
          "Las Fallas",
          "La Feria de Abril",
          "Los Sanfermines",
        ],
        answerIndex: 0,
        hints: [
          "Look at the town (*Buñol*, near Valencia) and the main ingredient (*tomates*).",
          "*Las Fallas* burns sculptures in March; *Sanfermines* has bull runs in July.",
        ],
        explanation:
          "**La Tomatina** is held on the last Wednesday of August in Buñol, where participants throw tonnes of squashed tomatoes (*se lanzan tomates*).",
      },
      {
        id: "home-and-abroad-m3-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "holidays-and-accommodation",
        question:
          "Complete the sentence with the correct Preterite form of **llegar** (*yo*) and **alojarse** (*nosotros*): *Anoche _______ a Granada a medianoche y _______ en una pensión céntrica.*",
        options: [
          "llegé … alojamos",
          "llegué … nos alojamos",
          "llegué … se alojamos",
          "llegó … nos alojábamos",
        ],
        answerIndex: 1,
        hints: [
          "*Llegar* ends in *-gar*, so *yo* in the Preterite changes *g → gu* before *-é*.",
          "*Alojarse* is reflexive, so *nosotros* requires the reflexive pronoun **nos**!",
        ],
        explanation:
          "**Llegué** preserves the hard /g/ sound before *-é* (*-gar → -gué*), and reflexive *alojarse* in *nosotros* Preterite is **nos alojamos**.",
      },
      {
        id: "home-and-abroad-m3-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "weather-and-climate",
        question:
          "Why did Sofia cancel her boat excursion in this text? *«Tuvimos que cancelar el paseo en barco porque había una niebla espesísima y el mar estaba muy agitado.»*",
        options: [
          "Because there was a thunderstorm and freezing snow.",
          "Because the boat engine broke down in the harbour.",
          "Because there was thick fog and the sea was very rough.",
          "Because it was boiling hot and there was no wind at all.",
        ],
        answerIndex: 2,
        hints: [
          "*La niebla* = fog (*espesísima* = extremely thick).",
          "*El mar estaba muy agitado* = the sea was very rough/choppy.",
        ],
        explanation:
          "**Había una niebla espesísima** means there was extremely thick fog, and **el mar estaba muy agitado** means the sea was very rough.",
      },
      {
        id: "home-and-abroad-m3-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "regions-and-towns",
        question:
          "Look at the contrast between **ser** and **estar** with *tranquilo*: Which sentence specifically means **'My village is normally lively, yet today the main square is unusually quiet'**?",
        options: [
          "Mi pueblo está normalmente animado, pero hoy la plaza mayor es inusualmente tranquila.",
          "Mi pueblo es normalmente animado, pero hoy la plaza mayor es inusualmente tranquila.",
          "Mi pueblo es normalmente animada, pero hoy la plaza mayor está inusualmente tranquilo.",
          "Mi pueblo es normalmente animado, pero hoy la plaza mayor está inusualmente tranquila.",
        ],
        answerIndex: 3,
        hints: [
          "A village's normal defining character uses **ser** (*es animado*).",
          "A temporary or unusual state right now (*hoy … inusualmente*) uses **estar** (*está tranquila*).",
        ],
        explanation:
          "**Es normalmente animado** uses *ser* for the village's usual character, while **hoy … está inusualmente tranquila** switches to *estar* for a temporary state that differs from the norm.",
      },
      {
        id: "home-and-abroad-m3-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "transport-and-directions",
        question:
          "Choose the polite **usted** imperative of **coger** ('to take') and **torcer** ('to turn', *o → ue*) to complete: *_______ el autobús número diez y luego _______ a la derecha.*",
        options: [
          "Coja … tuerza",
          "Coge … tuerce",
          "Coje … torza",
          "Coga … tuerce",
        ],
        answerIndex: 0,
        hints: [
          "*Coger* has *yo cojo* (*g → j* before *o/a* to keep the /x/ sound) → *usted* imperative **coja**.",
          "*Torcer* is a boot stem-changer (*yo tuerzo*) → *usted* imperative **tuerza**.",
        ],
        explanation:
          "Polite *usted* imperatives derive from the *yo* present stem: *cojo → **coja*** and *tuerzo → **tuerza***. *Coge … tuerce* is informal *tú*.",
      },
      {
        id: "home-and-abroad-m3-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "holidays-and-accommodation",
        question:
          "In a speaking practice scene at a tourist office, your task is: **'Ask politely if there is a map of the city.'** Which question is completely accurate in the formal **usted** register?",
        options: [
          "¿Tienes una mapa de la ciudad, por favor?",
          "¿Tiene un mapa de la ciudad, por favor?",
          "¿Hay una mapa de la ciudad, por favor?",
          "¿Puedo preguntar por la mapa de la ciudad?",
        ],
        answerIndex: 1,
        hints: [
          "Check BOTH the polite *usted* verb (*tiene* or *hay*) AND the gender of *mapa*!",
          "Remember: *el mapa* is masculine despite ending in *-a*!",
        ],
        explanation:
          "**¿Tiene un mapa de la ciudad, por favor?** uses polite *usted* (*tiene*) AND the correct masculine article **un mapa** (all other options wrongly treat *mapa* as feminine!).",
      },
      {
        id: "home-and-abroad-m3-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "weather-and-climate",
        question:
          "Choose the sentence with **100% accurate spelling** for **'Yesterday it rained heavily and was cold'**.",
        options: [
          "Ayer llovió mucho y hizo frío.",
          "Ayer llueve mucho e hizo frío.",
          "Ayer llovió mucho e hizo frío.",
          "Ayer lluvío mucho e hizo frío.",
        ],
        answerIndex: 2,
        hints: [
          "Preterite of *llover* (regular *-er* in the preterite — stem-change *o → ue* is Present only!) is *llovió*.",
          "What happens to the conjunction *y* ('and') immediately before *hizo* (which starts with the /i/ sound)?",
        ],
        explanation:
          "**Ayer llovió mucho e hizo frío** conjugates *llover* accurately in the Preterite (**llovió**) and changes *y → **e*** before the /i/ sound of *hizo*.",
      },
      {
        id: "home-and-abroad-m3-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "festivals-and-customs",
        question:
          "Read: *«Aunque las fiestas populares atraen a miles de turistas y crean empleo, algunos vecinos se quejan de la basura y del ruido nocturno.»* What is the author doing?",
        options: [
          "Arguing that traditional festivals should be banned completely.",
          "Explaining why tourists refuse to visit noisy Spanish neighbourhoods.",
          "Describing how local residents clean the streets before parades start.",
          "Weighing economic benefits of festivals against local noise and litter drawbacks.",
        ],
        answerIndex: 3,
        hints: [
          "*Aunque* ('although') balances two sides of an argument.",
          "Positive side: *atraen a miles de turistas y crean empleo*; negative side: *se quejan de la basura y del ruido*.",
        ],
        explanation:
          "The sentence balances tourism and job creation (*atraen a miles de turistas y crean empleo*) against residents' complaints about litter and night-time noise (*la basura y el ruido nocturno*).",
      },
      {
        id: "home-and-abroad-m3-q11",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "holidays-and-accommodation",
        question:
          "Select the Grade-9 **Type-2 hypothetical `si` clause** meaning **'If I had more money, I would travel around South America'**.",
        options: [
          "Si tuviera más dinero, viajaría por Sudamérica.",
          "Si tendría más dinero, viajaría por Sudamérica.",
          "Si tengo más dinero, viajaría por Sudamérica.",
          "Si tuviera más dinero, viajaré por Sudamérica.",
        ],
        answerIndex: 0,
        hints: [
          "NEVER put the Conditional (*tendría*) directly after *si* ('if')!",
          "Hypothetical Type-2 *si* clauses follow: **Si + Imperfect Subjunctive (-ra/-se) → Conditional (-ía)**.",
          "Check both halves: *tuviera* + *viajaría*.",
        ],
        explanation:
          "**Si tuviera más dinero, viajaría por Sudamérica** pairs the Imperfect Subjunctive (*tuviera*) in the *si*-clause with the Conditional (*viajaría*) in the main clause.",
      },
      {
        id: "home-and-abroad-m3-q12",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "transport-and-directions",
        question:
          "Choose the grammatically flawless future time-clause sentence for **'As soon as we arrive at the hotel, we will unpack our suitcases'**.",
        options: [
          "En cuanto llegaremos al hotel, desharemos las maletas.",
          "En cuanto lleguemos al hotel, desharemos las maletas.",
          "En cuanto llegamos al hotel, desharíamos las maletas.",
          "En cuanto llegáramos al hotel, desharemos las maletas.",
        ],
        answerIndex: 1,
        hints: [
          "Time conjunctions like **cuando** and **en cuanto** ('as soon as') referring to a **future** action ALWAYS take the **Present Subjunctive**!",
          "Never use Simple Future (*llegaremos*) right after *en cuanto*.",
          "Check the *-gar → -guemos* spelling shift in *llegar*.",
        ],
        explanation:
          "Future-referring **en cuanto** triggers the Present Subjunctive (**lleguemos**, with *g → gu* before *-e*), followed by the Simple Future (**desharemos**) in the main clause.",
      },
      {
        id: "home-and-abroad-m3-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "regions-and-towns",
        question:
          "Complete the WEIRDO impersonal recommendation about sustainable tourism: *Es imprescindible que el ayuntamiento _______ el casco antiguo y _______ más carriles bici.*",
        options: [
          "protege … construye",
          "protegerá … construirá",
          "proteja … construya",
          "protega … construya",
        ],
        answerIndex: 2,
        hints: [
          "**Es imprescindible que** ('It is essential that') triggers the **Present Subjunctive** in both verbs.",
          "*Proteger* changes *g → j* before *-a* (*yo protejo → proteja*).",
          "*Construir* inserts *-y-* (*yo construyo → construya*).",
        ],
        explanation:
          "After **Es imprescindible que**, both verbs must be Present Subjunctive: *proteger → **proteja*** (*g → j* to keep the /x/ sound, NEVER *protega*) and *construir → **construya***.",
      },
      {
        id: "home-and-abroad-m3-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "weather-and-climate",
        question:
          "Which sentence uses **por** and **para** completely accurately in a holiday context?",
        options: [
          "El vuelo fue cancelado para la niebla, así que salimos por Madrid al día siguiente.",
          "Gracias para tu postal; estuvimos en Mallorca para dos semanas.",
          "Compramos recuerdos por mis abuelos y paseamos para la playa.",
          "El vuelo fue cancelado por la niebla, así que salimos para Madrid al día siguiente.",
        ],
        answerIndex: 3,
        hints: [
          "Cause / 'because of' the fog takes **por** (*por la niebla*).",
          "Destination ('setting off for Madrid') takes **para** (*salir para Madrid*).",
          "Check the distractors: *gracias por*, *por/durante dos semanas*, *para mis abuelos* (recipient), *por la playa* (along/through).",
        ],
        explanation:
          "**Por la niebla** expresses cause ('because of the fog') and **salimos para Madrid** expresses destination ('left for Madrid').",
      },
      {
        id: "home-and-abroad-m3-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "festivals-and-customs",
        question:
          "Read: *«Lo que más me impresionó de Las Fallas fue ver cómo los artistas llevaban doce meses trabajando en monumentos que luego ardieron en pocos minutos.»* What impressed the writer most?",
        options: [
          "Seeing that artists had spent twelve months working on monuments that then burned in minutes.",
          "Learning that the monuments would be preserved in a museum for twelve months.",
          "Watching tourists build wooden statues in just a few minutes before the parade.",
          "Hearing that the festival had been celebrated in Valencia for twelve centuries.",
        ],
        answerIndex: 0,
        hints: [
          "Recall the duration idiom in the Imperfect: **llevaban doce meses trabajando** ('they had been working for twelve months').",
          "*Que luego ardieron en pocos minutos* = which then burned (*arder* in Preterite) in a few minutes.",
          "Match both halves carefully.",
        ],
        explanation:
          "**Llevaban doce meses trabajando** ('had spent twelve months working') + **ardieron en pocos minutos** ('burned in a few minutes') captures the bittersweet magic of *Las Fallas*.",
      },
      {
        id: "home-and-abroad-m3-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "regions-and-towns",
        question:
          "Choose the ONLY sentence with **100% accurate gender and plural spelling** for urban geography nouns:",
        options: [
          "En estas regiónes hay muchos rascacielo y un problema grave con el tráfico.",
          "En estas regiones hay muchos rascacielos y un problema grave con el tráfico.",
          "En estas regiones hay muchos rascacielos y una problema grave con el tráfico.",
          "En estas regiónes hay muchas rascacielos y un problema grave con el tráfico.",
        ],
        answerIndex: 1,
        hints: [
          "When *la región* becomes plural (*las regiones*), does it keep or drop the written accent?",
          "Remember **el rascacielos** is invariable masculine (*los rascacielos*) and **el problema** is a masculine Greek *-ma* noun!",
        ],
        explanation:
          "**En estas regiones hay muchos rascacielos y un problema grave** drops the accent in plural *regiones*, keeps masculine plural *muchos rascacielos* (invariable ending *-s*), and uses masculine *un problema*. Common traps are keeping the accent (*regiónes*) or writing feminine *una problema*.",
      },
      {
        id: "home-and-abroad-m3-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "holidays-and-accommodation",
        question:
          "Complete the holiday narrative with accurate reflexive Preterite verbs: *El año pasado mis primos _______ una semana en un apartamento turístico y no _______ de nada.*",
        options: [
          "quedaron … quejaron",
          "se quedaban … se quejaron",
          "nos quedamos … se quejaron",
          "se quedaron … se quejaron",
        ],
        answerIndex: 3,
        hints: [
          "Both **quedarse** ('to stay') and **quejarse** ('to complain') are reflexive verbs requiring the 3rd-person plural pronoun **se** for *mis primos*.",
          "*Una semana* is a completed bounded duration last year → Preterite!",
        ],
        explanation:
          "**Se quedaron … se quejaron** correctly includes reflexive **se** for *mis primos* (*ellos*) and uses the Preterite for a completed one-week stay. Dropping the reflexive pronoun (*quedaron / quejaron*) or using Imperfect *se quedaban* with a fixed bounded length of time is a classic error.",
      },
      {
        id: "home-and-abroad-m3-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "transport-and-directions",
        question:
          "A visitor addresses you formally asking how to reach the tourist office. Which **usted** direction sequence is 100% error-free?",
        options: [
          "Pasa la rotonda, siga todo recto y gire a la izquierda en la esquina.",
          "Pase la rotonda, sigue todo recto y gire a la izquierda en la esquina.",
          "Pase la rotonda, siga todo recto y gire a la izquierda en la esquina.",
          "Pase la rotonda, sigua todo recto y gira a la izquierda en la esquina.",
        ],
        answerIndex: 2,
        hints: [
          "Every verb in a formal reply must stay in the **usted** imperative (*-ar → -e*, *-er/-ir → -a*).",
          "Check the spelling of **seguir** in the *usted* imperative: build it from *yo sigo* (no *u*!).",
          "Spot any informal *tú* forms (*pasa, sigue, gira*) sneaking into the distractors.",
        ],
        explanation:
          "**Pase la rotonda, siga todo recto y gire a la izquierda en la esquina** keeps all three commands consistently in the polite *usted* register (*pasar → pase*, *seguir → siga*, *girar → gire*). Students often slip mid-sentence back into informal *tú* (*pasa/sigue/gira*) or wrongly keep the *u* in *sigua*.",
      },
      {
        id: "home-and-abroad-m3-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "weather-and-climate",
        question:
          "Choose the grammatically flawless **Type-1 real `si` clause** about tomorrow's mountain excursion:",
        options: [
          "Si nieva mañana en la sierra, visitaremos el museo en vez de esquiar.",
          "Si nevará mañana en la sierra, visitaremos el museo en vez de esquiar.",
          "Si neva mañana en la sierra, visitaremos el museo en vez de esquiar.",
          "Si nieve mañana en la sierra, visitaremos el museo en vez de esquiar.",
        ],
        answerIndex: 0,
        hints: [
          "A real future condition (**Type-1 `si` clause**) ALWAYS uses **Si + Present Indicative → Simple Future**.",
          "NEVER place the Simple Future or Present Subjunctive directly after *si* ('if')!",
          "Remember *nevar* is an *e → ie* boot stem-changer in the Present Indicative.",
        ],
        explanation:
          "**Si nieva mañana en la sierra, visitaremos…** pairs Present Indicative **nieva** (*nevar*, *e → ie*) after *si* with Simple Future *visitaremos*. Tempting traps are putting Future (*si nevará*) or Present Subjunctive (*si nieve*) right after *si*, or forgetting the stem change (*neva*).",
      },
      {
        id: "home-and-abroad-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "festivals-and-customs",
        question:
          "Which Grade-9 sentence combines **lo que más me gustó fue** and **valió la pena** with 100% accurate grammar?",
        options: [
          "Lo que más me gustó fueron ver los altares de Oaxaca; el viaje valía la pena.",
          "Lo que más me gustó fue ver los altares de Oaxaca; el largo viaje valió la pena.",
          "El que más me gustó fue ver los altares de Oaxaca; el largo viaje valió la pena.",
          "Lo que más me gustó fue viendo los altares de Oaxaca; el largo viaje valió la pena.",
        ],
        answerIndex: 1,
        hints: [
          "Abstract 'what I liked most' requires neuter **lo que**, never masculine *el que*.",
          "Before an infinitive (*ver*), the verb *ser* stays singular (**fue**), and Spanish uses the infinitive (not the gerund *-iendo*) as a noun.",
          "A completed verdict on the whole trip uses Preterite **valió la pena**.",
        ],
        explanation:
          "**Lo que más me gustó fue ver los altares de Oaxaca; el largo viaje valió la pena** uses neuter *lo que*, singular *fue* + infinitive *ver*, and Preterite *valió la pena*. Common traps are agreeing *fueron* with *altares*, writing gerund *viendo* (an English calque), or replacing *lo que* with *el que*.",
      },
    ],
  },
  {
    id: "home-and-abroad-m4",
    title: "Home & Abroad — MCQ Paper 4: Towns, Accommodation & Travel Precision",
    questions: [
      {
        id: "home-and-abroad-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "regions-and-towns",
        question:
          "How do you say **'Santiago de Compostela is located in the northwest of Spain'** with accurate verb and compass vocabulary?",
        options: [
          "Santiago de Compostela es en el suroeste de España.",
          "Santiago de Compostela está en el noreste de España.",
          "Santiago de Compostela está en el noroeste de España.",
          "Santiago de Compostela es situado en el noroeste de España.",
        ],
        answerIndex: 2,
        hints: [
          "Map location ALWAYS takes **estar**, never *ser*.",
          "Check the compass compound: *norte + oeste* = **noroeste** (northwest).",
        ],
        explanation:
          "**Santiago de Compostela está en el noroeste de España** uses **está** for map coordinates and **el noroeste** for northwest. Confusing *noroeste* with *noreste* (northeast) or *suroeste* (southwest), or writing *es* for location, loses easy Paper 2 marks.",
      },
      {
        id: "home-and-abroad-m4-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "holidays-and-accommodation",
        question:
          "Complete this sentence about exploring a mountain village: *Como el hotel estaba cerca de la plaza, fuimos _______ y luego hicimos una excursión _______.*",
        options: [
          "a pie … a caballo",
          "en pie … en caballo",
          "por pie … por caballo",
          "en el pie … a el caballo",
        ],
        answerIndex: 0,
        hints: [
          "Most vehicles take *en* (*en tren, en barco*), but two traditional ways of moving are famous **a** exceptions!",
          "Recall 'on foot' (**___ pie**) and 'on horseback' (**___ caballo**).",
        ],
        explanation:
          "While wheeled/motor transport takes *en* without an article, 'on foot' (**a pie**) and 'on horseback' (**a caballo**) are fixed **a** exceptions. Writing *en pie* (which actually means 'standing up') or *en caballo* is a classic Anglicism.",
      },
      {
        id: "home-and-abroad-m4-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "transport-and-directions",
        question:
          "Which Spanish phrase accurately means **'to check in the luggage at the airport'**?",
        options: [
          "pasar la aduana en el aeropuerto",
          "facturar la equipaje en el aeropuerto",
          "reservar los equipajes en el aeropuerto",
          "facturar el equipaje en el aeropuerto",
        ],
        answerIndex: 3,
        hints: [
          "The airport verb for checking in bags is **facturar**.",
          "Remember all *-aje* nouns (*el viaje, el paisaje, el equipaje*) are masculine singular!",
        ],
        explanation:
          "**Facturar el equipaje** means 'to check in luggage', using masculine singular **el equipaje** (an *-aje* uncountable noun). Traps include writing feminine *la equipaje*, pluralising *los equipajes*, or confusing check-in with customs (*la aduana*).",
      },
      {
        id: "home-and-abroad-m4-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "weather-and-climate",
        question:
          "How do you say **'Today it is snowing in the mountains and it is cloudy on the coast'** in accurate Spanish?",
        options: [
          "Hoy neva en la sierra y hace nublado en la costa.",
          "Hoy nieva en la sierra y está nublado en la costa.",
          "Hoy llueve en la sierra y es nublado en la costa.",
          "Hoy nieva en la sierra y hay nublado en la costa.",
        ],
        answerIndex: 1,
        hints: [
          "*Nevar* ('to snow') is an *e → ie* stem-changing verb in the Present tense.",
          "*Nublado* ('cloudy') is an adjective describing sky state, so it pairs with **estar**, never *hacer* or *ser*!",
        ],
        explanation:
          "**Hoy nieva en la sierra y está nublado en la costa** applies the *e → ie* stem change in *nieva* and puts the adjective *nublado* in the **estar** pillar. Writing *neva* (missing stem change) or *hace/hay nublado* mixes weather pillars and drops marks.",
      },
      {
        id: "home-and-abroad-m4-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "festivals-and-customs",
        question:
          "During *Las Fallas* in Valencia, what happens on the night of 19 March (*la Cremà*)?",
        options: [
          "Families place marigolds and candles on home altars for departed relatives.",
          "The giant satirical statues are burned in huge bonfires across the city.",
          "Crowds throw over a hundred tonnes of ripe tomatoes in the main square.",
          "Runners dressed in white dash through narrow streets ahead of the bulls.",
        ],
        answerIndex: 1,
        hints: [
          "Think of the Catalan/Spanish name *la Cremà* (related to *cremar / quemar*, 'to burn').",
          "Remember the signature custom of *Las Fallas*: *se queman en grandes hogueras*.",
        ],
        explanation:
          "On 19 March (*la Cremà*), Valencia burns its giant satirical *ninot* statues in huge bonfires (**se queman en grandes hogueras**). Do not confuse *Las Fallas* with *El Día de los Muertos* (altars), *La Tomatina* (tomatoes), or *Los Sanfermines* (bull runs).",
      },
      {
        id: "home-and-abroad-m4-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "regions-and-towns",
        question:
          "Read Marta's description of her neighbourhood: *«Lo que más me gusta de mi barrio es la zona peatonal frente al ayuntamiento, donde no pasan coches y hay muchos árboles.»* Why does Marta like that area?",
        options: [
          "Because there is a cheap multi-storey car park beside the sports centre.",
          "Because the fast motorway passes directly in front of the town hall.",
          "Because modern skyscrapers surround the central railway station nearby.",
          "Because there is a tree-lined pedestrian zone without cars by the town hall.",
        ],
        answerIndex: 3,
        hints: [
          "Break down the key urban terms: *la zona peatonal* (pedestrian zone) and *el ayuntamiento* (town hall).",
          "*Donde no pasan coches y hay muchos árboles* = where no cars pass and there are many trees.",
        ],
        explanation:
          "Marta praises **la zona peatonal frente al ayuntamiento** ('the pedestrian zone opposite the town hall'), where there is no car traffic (*no pasan coches*) and plenty of trees. A common listening/reading trap is misreading *no pasan coches* as 'cars pass quickly'.",
      },
      {
        id: "home-and-abroad-m4-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "holidays-and-accommodation",
        question:
          "Read this travel agency offer: *«Hotel Solymar ofrece pensión completa en una habitación doble con vistas al mar por noventa euros la noche.»* What does this deal include?",
        options: [
          "A double room with a sea view and all daily meals included.",
          "A single inland room with breakfast only and free bike hire.",
          "A double room with a sea view and breakfast plus dinner only.",
          "A self-catering tourist flat ninety metres from the beach.",
        ],
        answerIndex: 0,
        hints: [
          "Contrast **pensión completa** ('full board') with *media pensión* ('half board').",
          "Check the room details: *habitación doble con vistas al mar*.",
        ],
        explanation:
          "**Pensión completa** means full board (breakfast, lunch, and dinner included) in a double room overlooking the sea (*habitación doble con vistas al mar*). Candidates frequently mix up *pensión completa* with *media pensión* (breakfast and dinner only).",
      },
      {
        id: "home-and-abroad-m4-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "transport-and-directions",
        question:
          "Choose the ONLY sentence that uses Spanish transport prepositions with **zero errors**:",
        options: [
          "Fuimos a Ibiza por el barco y luego exploramos el casco antiguo en pie.",
          "Fuimos a Ibiza en el barco y luego exploramos el casco antiguo por pie.",
          "Fuimos a Ibiza en barco y luego exploramos el casco antiguo a pie.",
          "Fuimos a Ibiza por barco y luego exploramos el casco antiguo al pie.",
        ],
        answerIndex: 2,
        hints: [
          "Travelling 'by boat/train/plane' uses **en** with **NO definite article**.",
          "'On foot' is the fixed exception **a pie** (never *en pie* or *al pie*).",
        ],
        explanation:
          "**En barco** (no article!) and **a pie** follow both Spanish transport rules cleanly. Inserting *el* (*en el barco*) or using *por* / *en pie* are top Paper 2 Q6/Q7 preposition traps.",
      },
      {
        id: "home-and-abroad-m4-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "weather-and-climate",
        question:
          "Complete tomorrow's Spanish weather forecast in the Simple Future: *Mañana por la mañana el cielo _______ despejado, pero por la noche _______ en toda Galicia.*",
        options: [
          "será … llueve",
          "hará … lloverá",
          "estará … llueve",
          "estará … lloverá",
        ],
        answerIndex: 3,
        hints: [
          "Sky states (*despejado, nublado*) always use **estar** → Simple Future **estará**.",
          "Both clauses describe tomorrow (*Mañana*), so *llover* must also be in the Simple Future (*infinitive + -á*).",
        ],
        explanation:
          "**Estará … lloverá** keeps *despejado* in the **estar** pillar (*estará despejado*) and conjugates *llover* in the Simple Future (**lloverá**). Students often wrongly pair *despejado* with *hará* or *será*, or slip back into present *llueve* in the second clause.",
      },
      {
        id: "home-and-abroad-m4-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "festivals-and-customs",
        question:
          "Read this cultural extract: *«Durante la Semana Santa en Málaga se organizan procesiones solemnes por el centro histórico con música de tambores y trajes tradicionales.»* What does it describe?",
        options: [
          "A noisy summer tomato fight held in a small plaza every August.",
          "Solemn street processions featuring drum music and traditional robes.",
          "A wild midnight bonfire burning painted political caricatures in March.",
          "A lively family altar exhibition with candles and sugar skulls in November.",
        ],
        answerIndex: 1,
        hints: [
          "Spot the key nouns: *procesiones solemnes*, *música de tambores* (drums), and *trajes tradicionales*.",
          "Recall the distinctive mood of *Semana Santa* in Andalusia.",
        ],
        explanation:
          "**Semana Santa** in Málaga and Seville is marked by solemn street processions (*procesiones solemnes*), drum music (*tambores*), and traditional robes (*trajes tradicionales*). Confusing Spain's four main IGCSE festivals costs easy Paper 2 Reading marks.",
      },
      {
        id: "home-and-abroad-m4-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "regions-and-towns",
        question:
          "Complete the comparison of equality accurately: *En el pueblo de mis abuelos no hay _______ tiendas _______ en el centro comercial de mi ciudad.*",
        options: [
          "tan … como",
          "tantos … como",
          "tantas … como",
          "tantas … que",
        ],
        answerIndex: 2,
        hints: [
          "Look at the word right after the first blank: *tiendas* is a **feminine plural noun**.",
          "Nouns require **tanto/a/os/as … como** (never *tan* and never *que*!).",
        ],
        explanation:
          "Before feminine plural **tiendas**, 'as many … as' requires **tantas … como**. Common errors include using invariant *tan* (for adjectives only), masculine *tantos*, or replacing *como* with *que*.",
      },
      {
        id: "home-and-abroad-m4-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "holidays-and-accommodation",
        question:
          "Read Diego's hotel complaint: *«La calefacción estaba apagada y hacía un frío terrible, así que pedí dos mantas extra en recepción.»* What did Diego do?",
        options: [
          "He asked reception for two extra blankets because the heating was off.",
          "He switched off the air conditioning and requested clean bath towels.",
          "He cancelled his hotel reservation and moved to a hostel near the station.",
          "He complained about noisy neighbours and asked for a full cash refund.",
        ],
        answerIndex: 0,
        hints: [
          "Vocabulary check: *la calefacción* = central heating; *la manta* = blanket.",
          "*Pedí* (Preterite of *pedir*) = I asked for / requested.",
        ],
        explanation:
          "Because the heating was off (*la calefacción estaba apagada*) and it was freezing (*hacía un frío terrible*), Diego asked reception for two extra blankets (*pedí dos mantas extra*). Mixing up *calefacción* (heating) with *aire acondicionado* (AC) or *mantas* (blankets) with *toallas* (towels) is a classic listening/reading trap.",
      },
      {
        id: "home-and-abroad-m4-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "transport-and-directions",
        question:
          "Your best friend texts you asking how to walk from the metro to your flat. Which informal **tú** reply is 100% grammatically accurate?",
        options: [
          "Sigue todo recto, pasa el primer semáforo y gira a la derecha.",
          "Siga todo recto, pasa el primer semáforo y gire a la derecha.",
          "Sigue todo recto, pase el primero semáforo y gira a la derecha.",
          "Sigues todo recto, pasas el primero semáforo y giras a la derecha.",
        ],
        answerIndex: 0,
        hints: [
          "Affirmative **tú** commands use the 3rd-person singular Present Indicative form (*sigue, pasa, gira*), NOT the *-s* present form!",
          "Check ordinal apocopation before masculine singular *semáforo*: **el primer semáforo** (drops *-o*).",
        ],
        explanation:
          "**Sigue todo recto, pasa el primer semáforo y gira a la derecha** keeps all three verbs in the informal *tú* imperative and drops *-o* on **primer** before masculine singular *semáforo*. Adding *-s* (*sigues/pasas/giras* = statements, not commands) or keeping *primero semáforo* are classic grammar errors.",
      },
      {
        id: "home-and-abroad-m4-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "weather-and-climate",
        question:
          "Read this climate summary: *«En el sur de España el clima es mediterráneo: los inviernos son suaves y en verano las temperaturas superan los treinta y cinco grados.»* Which detail is TRUE?",
        options: [
          "Southern Spain has freezing snowy winters and cool rainy summers.",
          "Summer temperatures in southern Spain rarely rise above twenty-five degrees.",
          "Heavy rainstorms fall non-stop throughout July and August in southern Spain.",
          "Southern Spain has mild winters and summer temperatures exceeding 35 °C.",
        ],
        answerIndex: 3,
        hints: [
          "*Los inviernos son suaves* = winters are mild.",
          "*Superan los treinta y cinco grados* = exceed / go above 35 degrees.",
        ],
        explanation:
          "**Inviernos suaves** means mild winters and **superan los treinta y cinco grados** means summer temperatures go above 35 °C. Watch out for misreading *suaves* ('mild') as severe or confusing *treinta y cinco* (35) with *veinticinco* (25).",
      },
      {
        id: "home-and-abroad-m4-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "festivals-and-customs",
        question:
          "Complete the past-tense festival report with accurate **Preterite passive `se`** agreement: *El año pasado en Valencia se _______ miles de fuegos artificiales y se _______ los monumentos la última noche.*",
        options: [
          "tiró … quemó",
          "tiraron … quemaron",
          "tiraban … quemó",
          "tiraron … quemó",
        ],
        answerIndex: 1,
        hints: [
          "*El año pasado* + *la última noche* signal completed past events → Preterite.",
          "Check the number of both nouns: *miles de fuegos artificiales* (plural) and *los monumentos* (plural)!",
        ],
        explanation:
          "Because both **miles de fuegos artificiales** and **los monumentos** are plural and occurred during last year's festival, passive *se* requires 3rd-person plural Preterite **tiraron … quemaron**. Using singular *tiró / quemó* ignores passive *se* subject agreement.",
      },
      {
        id: "home-and-abroad-m4-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "regions-and-towns",
        question:
          "Complete this paragraph accurately with **ser**, **estar**, and **haber**: *Toledo _______ una ciudad medieval preciosa; hoy el casco antiguo _______ lleno de visitantes porque _______ un mercado tradicional.*",
        options: [
          "está … es … está",
          "es … es … hay",
          "es … está … hay",
          "está … está … es",
        ],
        answerIndex: 2,
        hints: [
          "Gap 1 defines Toledo's permanent identity ('a lovely medieval city') → **ser**.",
          "Gap 2 describes a temporary crowd condition right now (*hoy … lleno*) → **estar**.",
          "Gap 3 states existence ('there is a traditional market') → impersonal **hay**.",
        ],
        explanation:
          "**Es … está … hay** nails all three core existential/copula verbs in one sentence: *es* for enduring identity, *está* for today's temporary state (*lleno*), and *hay* for existence ('there is'). Treating *lleno* as permanent (*es lleno*) or confusing *está* with *hay* is a classic Paper 2 writing trap.",
      },
      {
        id: "home-and-abroad-m4-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "holidays-and-accommodation",
        question:
          "Spot the ONLY sentence that handles both the **personal `a`** and **Preterite `-car` spelling** with zero errors:",
        options: [
          "En julio visité a Córdoba, vi mis tíos y sacé muchas fotos de la Mezquita.",
          "En julio visité Córdoba, vi a mis tíos y saqué muchas fotos de la Mezquita.",
          "En julio visité a Córdoba, vi a mis tíos y saqué muchas fotos de la Mezquita.",
          "En julio visité Córdoba, vi mis tíos y sacé muchas fotos de la Mezquita.",
        ],
        answerIndex: 1,
        hints: [
          "Never use personal **a** before a city (*visité Córdoba*), yet DO use personal **a** before people (*vi a mis tíos*)!",
          "Check *yo* Preterite of **sacar** (*-car → -qué* before *-é*).",
          "Eliminate any sentence containing *visité a Córdoba*, *vi mis tíos*, or *sacé*.",
        ],
        explanation:
          "**Visité Córdoba, vi a mis tíos y saqué muchas fotos** applies all three rules accurately: no personal *a* before cities, mandatory personal *a* before relatives (*a mis tíos*), and *-car → -qué* in **saqué**. Putting personal *a* in front of cities (*visité a Córdoba*) or dropping it before people (*vi mis tíos*) are twin Grade-8/9 traps.",
      },
      {
        id: "home-and-abroad-m4-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "transport-and-directions",
        question:
          "Train announcement: *«El tren de media distancia a Salamanca de las catorce veinte no saldrá hoy de la vía dos, sino de la vía seis, con quince minutos de retraso.»* When and from which track will the train actually depart?",
        options: [
          "At 14:35 from Track 6",
          "At 14:20 from Track 2",
          "At 14:05 from Track 6",
          "At 14:35 from Track 2",
        ],
        answerIndex: 0,
        hints: [
          "Look closely at **no saldrá de la vía dos, sino de la vía seis** ('will NOT leave from Track 2, but rather Track 6').",
          "Add *quince minutos de retraso* (15 minutes delay) to *las catorce veinte* (14:20).",
          "Check the arithmetic carefully: 14:20 + 15 minutes.",
        ],
        explanation:
          "**No… sino de la vía seis** switches departure to **Track 6**, and adding **quince minutos de retraso** to 14:20 gives **14:35**. Paper 1 Listening regularly catches candidates who tick the first track number mentioned (*vía dos*) or subtract the delay instead of adding it.",
      },
      {
        id: "home-and-abroad-m4-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "weather-and-climate",
        question:
          "In Spanish, *y* ('and') changes to **e** before words starting with the /i/ sound (*i-* / *hi-*), EXCEPT before the diphthong *hie-*. Which weather sentence applies this rule with 100% accuracy?",
        options: [
          "Anoche nevó y hizo frío, así que hoy hay escarcha e hielo en la carretera.",
          "Anoche nevó e hizo frío, así que hoy hay escarcha e hielo en la carretera.",
          "Anoche nevó e hizo frío, así que hoy hay escarcha y hielo en la carretera.",
          "Anoche nevó y hizo frío, así que hoy hay escarcha y hielo en la carretera.",
        ],
        answerIndex: 2,
        hints: [
          "*Hizo* starts with the pure vowel sound /i/ (silent *h*) → change *y* to **e** (*e hizo*).",
          "*Hielo* starts with the diphthong /je/ (*hie-*) → keep **y** (*y hielo*)!",
          "Verify both conjunctions in the sentence.",
        ],
        explanation:
          "**Nevó e hizo frío … escarcha y hielo** changes *y → e* before the /i/ sound of *hizo*, yet correctly keeps **y** before the diphthong *hie-* in *hielo*. Over-applying the rule to write *e hielo* or forgetting *e hizo* are subtle Grade-9 spelling traps.",
      },
      {
        id: "home-and-abroad-m4-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "festivals-and-customs",
        question:
          "Choose the Grade-9 sentence that accurately uses **asistir a**, **sin embargo**, and the **Present Subjunctive** after *espero que*:",
        options: [
          "Quiero asistir un desfile en Sevilla; sin embargo, espero que no hace demasiado calor.",
          "Quiero asistir a un desfile en Sevilla; sin embargo, espero que no hará demasiado calor.",
          "Quiero asistir en un desfile en Sevilla; sin embargo, espero que no haga demasiado calor.",
          "Quiero asistir a un desfile en Sevilla; sin embargo, espero que no haga demasiado calor.",
        ],
        answerIndex: 3,
        hints: [
          "**Asistir** ('to attend') ALWAYS requires the preposition **a** before the event.",
          "**Espero que** ('I hope that') is a WEIRDO Wish trigger requiring the **Present Subjunctive** (*hacer → haga*).",
          "Eliminate any option using *asistir en*, dropping *a*, or putting Indicative/Future after *espero que*.",
        ],
        explanation:
          "**Asistir a un desfile … espero que no haga demasiado calor** pairs mandatory **a** after *asistir* with Present Subjunctive **haga** after *espero que*. Common mistakes are omitting *a* (*asistir un desfile*), writing *asistir en*, or using Indicative/Future (*hace/hará*) after *espero que*.",
      },
    ],
  },
  {
    id: "home-and-abroad-m5",
    title: "Home & Abroad — MCQ Paper 5: Real-World Reading, Prepositions & Past Narrative",
    questions: [
      {
        id: "home-and-abroad-m5-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "regions-and-towns",
        question:
          "Read: *«Prefiero vivir en el campo porque el aire es puro y puedo pasear por la naturaleza cada tarde.»* Where does the speaker prefer to live?",
        options: [
          "In the historic old quarter",
          "In the countryside",
          "On the Mediterranean coast",
          "On the city outskirts",
        ],
        answerIndex: 1,
        hints: [
          "Check the key location noun: **el campo** (accompanied by *aire puro* and *la naturaleza*).",
          "Distinguish *el campo* from *las afueras* ('the outskirts') and *el casco antiguo* ('the old quarter').",
        ],
        explanation:
          "**En el campo** means 'in the countryside'. Candidates sometimes confuse *el campo* with *las afueras* ('outskirts/suburbs') or misread it as a campsite (*el camping*).",
      },
      {
        id: "home-and-abroad-m5-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "holidays-and-accommodation",
        question:
          "Which type of Spanish accommodation lets travellers sleep inside a restored historic castle, palace, or monastery?",
        options: [
          "un albergue juvenil",
          "un camping municipal",
          "una pensión familiar",
          "un parador",
        ],
        answerIndex: 3,
        hints: [
          "Think of Spain's famous state-run network of historic heritage hotels (e.g. inside the Alhambra grounds in Granada).",
          "*Un albergue juvenil* is a budget youth hostel and *una pensión* is a small guesthouse.",
        ],
        explanation:
          "**Un parador** is a state-run luxury hotel housed in a historic Spanish castle, palace, convent, or monastery. Confusing *parador* with a youth hostel (*albergue juvenil*) or guesthouse (*pensión*) is a frequent accommodation-vocab slip.",
      },
      {
        id: "home-and-abroad-m5-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "transport-and-directions",
        question:
          "Complete both time-of-day expressions accurately: *El barco sale a las nueve _______, aunque preferimos pasear por el puerto _______.*",
        options: [
          "de la noche … por la tarde",
          "por la noche … en la tarde",
          "en la noche … de la tarde",
          "de la noche … de la tarde",
        ],
        answerIndex: 0,
        hints: [
          "After a specific clock hour (*a las nueve*), Spanish uses **de** (*de la noche*).",
          "For a general part of the day with no clock hour, standard Edexcel Spanish uses **por** (*por la tarde*), never *de*!",
        ],
        explanation:
          "**A las nueve de la noche** uses **de** after a specific hour, while **por la tarde** uses **por** for a general part of the day. Latin American Spanish also says *en la tarde*, but *de la tarde* is only possible straight after a clock hour.",
      },
      {
        id: "home-and-abroad-m5-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "weather-and-climate",
        question:
          "In a holiday postcard, your penpal writes: *«Ayer no pudimos ir a la playa porque llovió a cántaros todo el día.»* What does **llovió a cántaros** mean?",
        options: [
          "It drizzled lightly for a few minutes.",
          "It hailed and froze overnight.",
          "It poured down with heavy rain.",
          "It cleared up into bright sunshine.",
        ],
        answerIndex: 2,
        hints: [
          "Focus on the verb *llovió* (Preterite of *llover*, 'to rain') plus the idiom *a cántaros* ('by the pitcher-load').",
          "Think of the English idiom 'to rain cats and dogs / pour down'.",
        ],
        explanation:
          "**Llover a cántaros** is the high-scoring Spanish idiom meaning 'to pour down / rain cats and dogs' (literally 'by the jugful'). Guessing 'light drizzle' misses the emphatic strength of the idiom.",
      },
      {
        id: "home-and-abroad-m5-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "festivals-and-customs",
        question:
          "Which Spanish noun phrase accurately means **'parades and fireworks'** during a festival?",
        options: [
          "los disfraces y las velas",
          "las costumbres y los altares",
          "los desfiles y los fuegos artificiales",
          "los encierros y las hogueras",
        ],
        answerIndex: 2,
        hints: [
          "*El desfile* = parade; *los fuegos artificiales* = fireworks.",
          "Check the distractors: *las velas* = candles, *las hogueras* = bonfires, *los disfraces* = costumes.",
        ],
        explanation:
          "**Los desfiles y los fuegos artificiales** translates 'parades and fireworks' accurately. Confusing *fuegos artificiales* ('fireworks') with *hogueras* ('bonfires') or *velas* ('candles') is a common Paper 1/2 festival-vocab slip.",
      },
      {
        id: "home-and-abroad-m5-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "regions-and-towns",
        question:
          "Choose the grammatically accurate translation of **'The traffic in my city is worse than before, and the air is less clean than in the mountains'**.",
        options: [
          "El tráfico en mi ciudad es peor que antes y el aire es menos limpio que en la sierra.",
          "El tráfico en mi ciudad es más malo que antes y el aire es menos limpio de en la sierra.",
          "El tráfico en mi ciudad es peor como antes y el aire es tan limpio que en la sierra.",
          "El tráfico en mi ciudad es el más malo que antes y el aire es menor limpio que en la sierra.",
        ],
        answerIndex: 0,
        hints: [
          "What is the irregular comparative of *malo*? (NEVER write *más malo*!)",
          "Comparisons of inequality ('worse than', 'less clean than') always link with **que**, not *como* or *de*.",
        ],
        explanation:
          "**Peor que antes** uses the irregular comparative *peor* + *que*, and **menos limpio que** expresses inferiority cleanly. Writing *más malo que*, linking inequality with *como*, or using *menor* before an adjective (*menor limpio*) are classic grammar errors.",
      },
      {
        id: "home-and-abroad-m5-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "holidays-and-accommodation",
        question:
          "Read Clara's review: *«Por la mañana hacíamos turismo por el centro y por la tarde tomábamos el sol junto a la piscina climatizada; además compré muchos recuerdos para mis abuelos.»* Which activity is NOT mentioned?",
        options: [
          "Going sightseeing around the town centre in the mornings",
          "Sunbathing next to the heated pool during the afternoons",
          "Buying souvenirs to take home for her grandparents",
          "Renting mountain bikes to cycle along the coastal trails",
        ],
        answerIndex: 3,
        hints: [
          "Match each Spanish phrase: *hacíamos turismo* (sightseeing), *tomábamos el sol* (sunbathing), *compré recuerdos* (bought souvenirs).",
          "Spot the single activity that never appears anywhere in Clara's review!",
        ],
        explanation:
          "Clara mentions sightseeing (*hacíamos turismo*), sunbathing by the heated pool (*tomábamos el sol junto a la piscina climatizada*), and buying souvenirs (*compré muchos recuerdos*), so **renting mountain bikes** is never mentioned. Watch out for *recuerdos* ('souvenirs/memories'), which candidates sometimes misread as 'records'.",
      },
      {
        id: "home-and-abroad-m5-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "transport-and-directions",
        question:
          "Read this transport article extract: *«El tren de alta velocidad AVE alcanza hasta trescientos diez kilómetros por hora y contamina mucho menos que los vuelos cortos entre Madrid y Barcelona.»* What advantage is highlighted?",
        options: [
          "High-speed train tickets are always cheaper than local city buses.",
          "The high-speed train runs very fast while polluting far less than short flights.",
          "The AVE network connects exclusively small coastal holiday villages.",
          "Passengers can board the AVE without buying a ticket or checking schedules.",
        ],
        answerIndex: 1,
        hints: [
          "*Alcanza hasta trescientos diez kilómetros por hora* = reaches up to 310 km/h.",
          "*Contamina mucho menos que los vuelos cortos* = pollutes far less than short flights.",
        ],
        explanation:
          "The extract highlights both speed (**310 km/h**) and lower environmental impact (**contamina mucho menos que los vuelos cortos**). A classic Paper 2 Reading trap is choosing a plausible real-world claim (like ticket prices) that is not actually stated in the Spanish text.",
      },
      {
        id: "home-and-abroad-m5-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "weather-and-climate",
        question:
          "Complete this contrast between last summer and this Sunday: *El año pasado _______ mal tiempo casi toda la semana, pero el pronóstico dice que este domingo _______ sol.*",
        options: [
          "hizo … hará",
          "hacía … hacerá",
          "hico … hará",
          "hizo … estará",
        ],
        answerIndex: 0,
        hints: [
          "Both *mal tiempo* and *sol* belong to the **hacer** weather pillar!",
          "Check spelling: 3rd-person singular Preterite of *hacer* changes *c → z* (**hizo**), and its irregular Simple Future stem is **har-** (**hará**).",
        ],
        explanation:
          "**Hizo … hará** uses the accurate *c → z* Preterite of *hacer* (*hizo mal tiempo*) and its irregular Simple Future (*hará sol*). Common traps are writing *hico*, regularising the future as *hacerá*, or putting *sol* with *estar* (*estará sol*).",
      },
      {
        id: "home-and-abroad-m5-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "festivals-and-customs",
        question:
          "Read this cultural note: *«En Oaxaca las familias preparan ofrendas con flores de cempasúchil, velas, papel picado y calaveras de azúcar, y celebran con alegría la memoria de sus difuntos.»* What is the tone of this festival?",
        options: [
          "A spooky costume night designed to frighten strangers in the dark.",
          "A competitive cooking contest held in the central market of Oaxaca.",
          "A joyful, colourful remembrance honouring deceased family members.",
          "A silent week-long fast when families extinguish every candle at home.",
        ],
        answerIndex: 2,
        hints: [
          "Look closely at **con alegría** ('with joy') and **la memoria de sus difuntos** ('the memory of their deceased relatives').",
          "*Ofrendas* = decorated home altars; *calaveras de azúcar* = sugar skulls.",
        ],
        explanation:
          "**Celebran con alegría la memoria de sus difuntos** describes a joyful, colourful tribute to deceased loved ones during *El Día de los Muertos*. A frequent cultural misconception is equating *El Día de los Muertos* with spooky Halloween frights.",
      },
      {
        id: "home-and-abroad-m5-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "regions-and-towns",
        question:
          "Read Amir's Paper 3 Speaking answer: *«A diferencia de Madrid, donde hay cuatro estaciones bien marcadas, en Singapur hace calor y humedad todo el año, pero el metro es limpísimo y muy puntual.»* What contrast does Amir draw?",
        options: [
          "Madrid has year-round tropical humidity while Singapore has four clear seasons.",
          "Singapore's metro suffers constant delays whenever tropical storms arrive.",
          "Both cities share identical crisp autumn weather and medieval pedestrian plazas.",
          "Madrid has four distinct seasons, whereas Singapore stays hot and humid all year.",
        ],
        answerIndex: 3,
        hints: [
          "**A diferencia de Madrid** = 'Unlike Madrid' (signals a direct contrast!).",
          "*Cuatro estaciones bien marcadas* = four distinct seasons; *todo el año* = all year round.",
        ],
        explanation:
          "Amir contrasts Madrid's four distinct seasons (*cuatro estaciones bien marcadas*) with Singapore's year-round heat and humidity (*calor y humedad todo el año*), while praising Singapore's super-clean, punctual metro. Reversing which city matches which feature is a classic comprehension slip.",
      },
      {
        id: "home-and-abroad-m5-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "holidays-and-accommodation",
        question:
          "In a speaking practice scene you are phoning a hotel in Seville to book a stay. Which pair of questions keeps accurate **usted** register and gender agreement?",
        options: [
          "¿Tienes una habitación doble libre? ¿Está incluida el desayuno?",
          "¿Tiene una habitación doble libre? ¿Está incluido el desayuno?",
          "¿Tiene un habitación doble libre? ¿Es incluido el desayuno?",
          "¿Tienes una habitación doble libre? ¿Está incluido la desayuno?",
        ],
        answerIndex: 1,
        hints: [
          "In formal **usted** hotel situations, use 3rd-person singular **¿Tiene…?** (not *tú* *¿Tienes…?*).",
          "Check gender: *la habitación* is feminine (**una habitación**), while *el desayuno* is masculine (**está incluido**).",
        ],
        explanation:
          "**¿Tiene una habitación doble libre? ¿Está incluido el desayuno?** maintains formal *usted* (*tiene*), feminine *una habitación*, and masculine *está incluido* agreeing with *el desayuno*. Slipping into *tú* (*¿Tienes…?*), writing *un habitación*, or using *es incluido* all cost Paper 3 marks.",
      },
      {
        id: "home-and-abroad-m5-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "transport-and-directions",
        question:
          "Follow these spoken directions from the railway station: *«Salga de la estación, cruce el puente, siga todo recto hasta la rotonda y tome la segunda calle a la derecha; el museo está en la esquina.»* Which landmark do you cross immediately after leaving the station?",
        options: [
          "The large roundabout",
          "The second street corner",
          "The main traffic lights",
          "The bridge",
        ],
        answerIndex: 3,
        hints: [
          "Track the exact order of verbs: *Salga de la estación* → *cruce el puente* → *siga hasta la rotonda*.",
          "What does **el puente** mean in English?",
        ],
        explanation:
          "Right after leaving the station (*salga de la estación*), the very next instruction is **cruce el puente** ('cross the bridge'). Confusing *el puente* ('bridge') with *la rotonda* ('roundabout') or *la esquina* ('corner') causes wrong-turn answers in Paper 1 Listening.",
      },
      {
        id: "home-and-abroad-m5-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "weather-and-climate",
        question:
          "Which sentence keeps impersonal **haber** accurately frozen in the 3rd-person singular across BOTH clauses?",
        options: [
          "Ayer hubo chubascos por la tarde y mañana habrá tormentas en la costa.",
          "Ayer hubieron chubascos por la tarde y mañana habrán tormentas en la costa.",
          "Ayer habían chubascos por la tarde y mañana habrá tormentas en la costa.",
          "Ayer hubo chubascos por la tarde y mañana habrán tormentas en la costa.",
        ],
        answerIndex: 0,
        hints: [
          "Impersonal *haber* ('there was/were', 'there will be') NEVER takes a plural *-n* ending!",
          "Eliminate any option containing *hubieron*, *habían*, or *habrán* before plural weather nouns.",
        ],
        explanation:
          "**Ayer hubo chubascos … mañana habrá tormentas** keeps impersonal *haber* strictly in the 3rd-person singular (**hubo**, **habrá**) even before plural nouns. Pluralising it to *hubieron*, *habían*, or *habrán* is one of the highest-frequency grammar errors at IGCSE.",
      },
      {
        id: "home-and-abroad-m5-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "festivals-and-customs",
        question:
          "Complete this sentence about *Los Sanfermines* accurately: *Cada mes de julio en Pamplona la gente _______ de blanco y _______ al encierro muy temprano.*",
        options: [
          "se visten … asisten",
          "se veste … asiste",
          "se viste … asiste",
          "se visten … asiste",
        ],
        answerIndex: 2,
        hints: [
          "Although *la gente* means 'people', grammatically it is **feminine singular** → 3rd-person singular verbs!",
          "Remember *vestirse* is an *e → i* boot stem-changer in the Present tense.",
        ],
        explanation:
          "Because **la gente** is grammatically singular, both verbs must be 3rd-person singular: **se viste** (*vestirse*, *e → i*) and **asiste**. English speakers are constantly tempted to write plural *la gente se visten / asisten* or forget the stem change (*se veste*).",
      },
      {
        id: "home-and-abroad-m5-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "regions-and-towns",
        question:
          "Which sentence accurately uses **Lo mejor / Lo peor** and the absolute superlative **-ísimo** to evaluate a city?",
        options: [
          "Lo mejor de mi ciudad es que es segurísima, aunque el peor es que el alquiler es carísima.",
          "Lo mejor de mi ciudad es que es segurísima, aunque lo peor es que el alquiler es carísimo.",
          "La mejor de mi ciudad es que es segurísimo, aunque lo peor es que el alquiler es carísimo.",
          "Lo mejor de mi ciudad es que está segurísima, aunque lo peor es que la alquiler es carísima.",
        ],
        answerIndex: 1,
        hints: [
          "Both 'the best thing' and 'the worst thing' take neuter **lo** (*lo mejor … lo peor*).",
          "Match superlative endings to their nouns: feminine *la ciudad* → **segurísima**; masculine *el alquiler* ('rent') → **carísimo**!",
          "Inherent safety of a city takes **ser** (*es segurísima*), not *estar*.",
        ],
        explanation:
          "**Lo mejor … es segurísima … lo peor … el alquiler es carísimo** pairs neuter *lo mejor/lo peor* with accurate adjective agreement (*ciudad → segurísima*, masculine *el alquiler → carísimo*). Writing *el peor*, *la mejor*, or feminine *la alquiler / carísima* undermines an otherwise Grade-9 frame.",
      },
      {
        id: "home-and-abroad-m5-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "holidays-and-accommodation",
        question:
          "Complete this Band-5 hotel complaint with the exact Imperfect/Preterite contrast: *Como el ascensor no _______ y no _______ agua caliente, _______ al recepcionista y nos _______ otra habitación.*",
        options: [
          "funcionó … hubo … me quejaba … daban",
          "funcionaba … habían … me quejé … dieron",
          "funcionaba … había … me quejé … dieron",
          "funcionaba … había … quejé … dimos",
        ],
        answerIndex: 2,
        hints: [
          "The broken lift and missing hot water are ongoing background faults → Imperfect (**funcionaba**, singular **había**).",
          "Complaining and being given a new room are completed plot events → Preterite (**me quejé**, **dieron**).",
          "Check reflexive **me** on *quejarse* and the subject of the final verb (*they* gave us → *dieron*, not *dimos*!).",
        ],
        explanation:
          "**Funcionaba … había … me quejé … dieron** nails the Imperfect-background vs Preterite-action contrast while keeping singular *había*, reflexive *me quejé*, and 3rd-person plural *dieron*. Inverting the tenses, pluralising *habían*, or dropping *me* are classic hotel-essay traps.",
      },
      {
        id: "home-and-abroad-m5-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "transport-and-directions",
        question:
          "Compare how **cuando** works across time frames. Which sentence correctly uses the **Indicative** for a completed past arrival and the **Present Subjunctive** for a future arrival?",
        options: [
          "Cuando lleguemos ayer a Bilbao llovía, pero cuando llegamos mañana hará sol.",
          "Cuando llegamos ayer a Bilbao llovía, pero cuando llegaremos mañana hará sol.",
          "Cuando llegáramos ayer a Bilbao llovía, pero cuando llegamos mañana hará sol.",
          "Cuando llegamos ayer a Bilbao llovía, pero cuando lleguemos mañana hará sol.",
        ],
        answerIndex: 3,
        hints: [
          "*Ayer* refers to a completed past fact → Preterite Indicative (*llegamos*).",
          "*Mañana* after *cuando* refers to an unfulfilled future event → **Present Subjunctive** (*lleguemos*, with *-gar → -gu*!).",
          "Remember: NEVER put the Simple Future (*llegaremos*) directly after *cuando*!",
        ],
        explanation:
          "**Cuando llegamos ayer … cuando lleguemos mañana** contrasts Preterite Indicative *llegamos* for a past fact with Present Subjunctive *lleguemos* for a future event. Putting Simple Future (*cuando llegaremos*) or Present Indicative (*cuando llegamos mañana*) after future *cuando* is a signature Grade-8/9 error.",
      },
      {
        id: "home-and-abroad-m5-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "weather-and-climate",
        question:
          "Your class is leaving for a coastal trip tomorrow. Which sentence expresses **'Hopefully it will be sunny and won't rain tomorrow'** with 100% accurate Subjunctive after **Ojalá**?",
        options: [
          "¡Ojalá hará sol y no lloverá mañana en la playa!",
          "¡Ojalá haga sol y no llueva mañana en la playa!",
          "¡Ojalá hace sol y no llueve mañana en la playa!",
          "¡Ojalá haga sol y no llova mañana en la playa!",
        ],
        answerIndex: 1,
        hints: [
          "**Ojalá** ('hopefully / I wish') ALWAYS triggers the **Subjunctive**, never Future or Present Indicative!",
          "Check irregular *yo hago → **haga*** and stem-changing *llover* (*o → ue*) → **llueva**.",
          "Verify both verbs carry the correct subjunctive endings and stems.",
        ],
        explanation:
          "**¡Ojalá haga sol y no llueva mañana!** uses Present Subjunctive **haga** (*hacer*) and **llueva** (*llover*, *o → ue*) after *Ojalá*. Using Simple Future (*hará / lloverá*), Present Indicative (*hace / llueve*), or dropping the boot stem change (*llova*) loses Subjunctive credit.",
      },
      {
        id: "home-and-abroad-m5-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "festivals-and-customs",
        question:
          "Read this debate comment on *La Tomatina*: *«Aunque algunos critican que se desperdicie comida, el ayuntamiento explica que solo se utilizan tomates demasiado maduros que no se pueden vender y que la fiesta aporta ingresos esenciales al pueblo.»* How does the council defend the event?",
        options: [
          "It uses only overripe, unsellable tomatoes and brings vital income to the town.",
          "It donates half the harvested tomatoes to local food banks before the plaza fight.",
          "It has replaced ripe tomatoes with biodegradable water balloons since last summer.",
          "It prohibits foreign visitors from entering the main square so food is never wasted.",
        ],
        answerIndex: 0,
        hints: [
          "Decode the two counter-arguments after *el ayuntamiento explica que…*.",
          "*Tomates demasiado maduros que no se pueden vender* = overripe tomatoes that cannot be sold; *aporta ingresos esenciales* = brings essential revenue.",
          "Ignore *critican que se desperdicie comida* — that is the critics' claim, not the council's defence!",
        ],
        explanation:
          "The town council (*el ayuntamiento*) explains that only unsellable overripe tomatoes are used (*tomates demasiado maduros que no se pueden vender*) and that the festival brings essential income (*ingresos esenciales*). Confusing the critics' point with the council's defence is a classic advanced reading trap.",
      },
    ],
  },
  {
    id: "home-and-abroad-m6",
    title: "Home & Abroad — MCQ Paper 6: Exam-Speed Synthesis & Grade-9 Mastery",
    questions: [
      {
        id: "home-and-abroad-m6-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "regions-and-towns",
        question:
          "Which Spanish sentence accurately means **'My village has few inhabitants, yet its scenery is picturesque'**?",
        options: [
          "Mi pueblo tiene pocos barrios, pero su ayuntamiento es pintoresco.",
          "Mi pueblo tiene pocas habitantes, pero su paisaje es pintoresca.",
          "Mi pueblo es pocos habitantes, pero la paisaje está pintoresco.",
          "Mi pueblo tiene pocos habitantes, pero su paisaje es pintoresco.",
        ],
        answerIndex: 3,
        hints: [
          "Vocabulary check: *los habitantes* (inhabitants) and *el paisaje* (scenery/landscape — masculine *-aje* noun!).",
          "Make sure *pintoresco* agrees with masculine *el paisaje* and *pocos* agrees with masculine plural *habitantes*.",
        ],
        explanation:
          "**Mi pueblo tiene pocos habitantes, pero su paisaje es pintoresco** uses masculine plural *pocos habitantes* and masculine *el paisaje … pintoresco* with *ser*. Treating *-aje* noun *paisaje* as feminine (*la paisaje / pintoresca*) is a classic gender trap.",
      },
      {
        id: "home-and-abroad-m6-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "holidays-and-accommodation",
        question:
          "At a Spanish tourist information office, what should you ask for if you want a **printed leaflet / brochure** about local excursions?",
        options: [
          "la cuenta de las excursiones locales",
          "un folleto sobre las excursiones locales",
          "la tarjeta de embarque de las excursiones locales",
          "el equipaje sobre las excursiones locales",
        ],
        answerIndex: 1,
        hints: [
          "Recall the Area A noun for 'brochure / leaflet' starting with *f-*.",
          "Rule out *la cuenta* (bill), *la tarjeta de embarque* (boarding pass), and *el equipaje* (luggage).",
        ],
        explanation:
          "**Un folleto** means a printed brochure or leaflet. Candidates occasionally confuse *folleto* with *cuenta* ('bill') or *tarjeta de embarque* ('boarding pass') in tourist-office situations.",
      },
      {
        id: "home-and-abroad-m6-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "transport-and-directions",
        question:
          "You are moving permanently to Granada and only need a one-way train ticket. What should you ask for at *la taquilla*?",
        options: [
          "Quisiera un billete de ida y vuelta para Granada, por favor.",
          "Quisiera hacer transbordo para Granada, por favor.",
          "Quisiera un billete sencillo para Granada, por favor.",
          "Quisiera facturar un andén para Granada, por favor.",
        ],
        answerIndex: 2,
        hints: [
          "Contrast *un billete de ida y vuelta* (return) with a single one-way ticket.",
          "Look for the adjective meaning 'single / simple' after *billete*.",
        ],
        explanation:
          "**Un billete sencillo** is a single (one-way) ticket. Asking for *un billete de ida y vuelta* buys a return ticket instead, while *hacer transbordo* means changing trains.",
      },
      {
        id: "home-and-abroad-m6-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "weather-and-climate",
        question:
          "What does *«Según el pronóstico del tiempo, esta madrugada bajará la temperatura a tres grados bajo cero»* warn about?",
        options: [
          "Early-morning temperatures will drop to minus three degrees Celsius.",
          "Afternoon temperatures will climb to thirty degrees with clear skies.",
          "Heavy rain showers will begin at three o'clock in the afternoon.",
          "Strong coastal winds will clear away the thick fog before sunrise.",
        ],
        answerIndex: 0,
        hints: [
          "*Bajará la temperatura* = the temperature will drop/fall.",
          "*Tres grados bajo cero* = three degrees below zero (−3 °C).",
        ],
        explanation:
          "**Bajará la temperatura a tres grados bajo cero** warns that early-morning (*madrugada*) temperatures will drop to −3 °C. Confusing *bajar* ('to drop') with *subir* ('to rise') or misreading *tres* as *treinta* flips the entire forecast.",
      },
      {
        id: "home-and-abroad-m6-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "festivals-and-customs",
        question:
          "Read this note about *Las Fallas*: *«En Valencia, además de quemar los monumentos el diecinueve de marzo, cada día a las dos de la tarde se dispara la mascletà, un espectáculo ruidoso de petardos y pólvora.»* When does *la mascletà* happen?",
        options: [
          "Only at midnight on the final evening of the festival",
          "Every Sunday morning throughout Holy Week in April",
          "Once a year on the last Wednesday afternoon of August",
          "Every day of the festival at two o'clock in the afternoon",
        ],
        answerIndex: 3,
        hints: [
          "Look past *el diecinueve de marzo* (which belongs to burning the monuments!) and focus on the clause describing *la mascletà*.",
          "Decode **cada día a las dos de la tarde**.",
        ],
        explanation:
          "**Cada día a las dos de la tarde** states that *la mascletà* (daily gunpowder firework symphony) takes place every day at 2 p.m. A common reading trap is picking 19 March at midnight (*la Cremà*), which refers to burning the monuments rather than *la mascletà*.",
      },
      {
        id: "home-and-abroad-m6-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "regions-and-towns",
        question:
          "Choose the ONLY sentence that applies Spanish ordinal-number rules (**primer/primera**, **tercer/tercera**) with zero errors:",
        options: [
          "El primero día visitamos la tercer iglesia del casco antiguo.",
          "El primer día visitamos la tercer iglesia del casco antiguo.",
          "El primer día visitamos la tercera iglesia del casco antiguo.",
          "La primer día visitamos el tercero iglesia del casco antiguo.",
        ],
        answerIndex: 2,
        hints: [
          "*Primero* and *tercero* drop *-o* ONLY before **masculine singular** nouns (*el primer día*).",
          "Feminine singular nouns (*la iglesia*) ALWAYS keep the full *-a* ending (**la tercera iglesia**)!",
        ],
        explanation:
          "**El primer día** drops *-o* before masculine singular *día*, while **la tercera iglesia** keeps feminine *-a* before *iglesia*. Shortening feminine *tercera* to *tercer* or forgetting to shorten masculine *primero* to *primer* are twin exam pitfalls.",
      },
      {
        id: "home-and-abroad-m6-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "holidays-and-accommodation",
        question:
          "Read this booking confirmation: *«Reserva confirmada: habitación individual del doce al quince de julio con desayuno incluido; cancelación gratuita hasta cuarenta y ocho horas antes de la llegada.»* Which statement is TRUE?",
        options: [
          "The guest reserved a double room with full board for five consecutive nights.",
          "The guest booked a single room for three nights with breakfast and free 48-hour cancellation.",
          "The reservation cannot be cancelled without charge once the email is sent.",
          "Breakfast costs an extra fee payable at reception on the morning of 15 July.",
        ],
        answerIndex: 1,
        hints: [
          "Count the nights from 12 July to 15 July (*del doce al quince* = 12th, 13th, 14th → 3 nights!).",
          "Check *habitación individual* (single room), *desayuno incluido*, and *cancelación gratuita hasta 48 horas antes*.",
        ],
        explanation:
          "From 12 to 15 July is **three nights** in a **single room** (*habitación individual*) with breakfast included and free cancellation up to 48 hours before arrival (*antes de la llegada*). Miscounting dates or misreading *gratuita* ('free of charge') costs easy reading marks.",
      },
      {
        id: "home-and-abroad-m6-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "transport-and-directions",
        question:
          "When you fly from Madrid back to Singapore and border officers inspect the goods in your luggage, which airport area are you passing through?",
        options: [
          "la aduana",
          "la taquilla",
          "el andén",
          "la rotonda",
        ],
        answerIndex: 0,
        hints: [
          "Think of the Spanish word for **customs** (border goods control).",
          "Eliminate *la taquilla* (ticket office), *el andén* (train platform), and *la rotonda* (roundabout).",
        ],
        explanation:
          "**La aduana** is customs (border inspection of luggage and goods). Students sometimes confuse *la aduana* with *la taquilla* ('ticket office') or *la puerta de embarque* ('boarding gate').",
      },
      {
        id: "home-and-abroad-m6-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "weather-and-climate",
        question:
          "Complete this ski-trip narrative accurately: *Cuando salimos del hotel _______ mucho frío y el cielo _______ nublado, y media hora después _______ a nevar.*",
        options: [
          "hizo … estuvo … empezaba",
          "hacía … era … empezó",
          "hacía … estaba … empezó",
          "estaba … hacía … empezó",
        ],
        answerIndex: 2,
        hints: [
          "The first two blanks paint the ongoing weather scene when you stepped outside (*salimos*) → Imperfect (*hacía*, *estaba*).",
          "Half an hour later, snow suddenly began to fall → completed Preterite event (*empezó*).",
        ],
        explanation:
          "**Hacía … estaba … empezó** sets the background scene with Imperfect **hacía mucho frío** (*hacer* pillar) and **estaba nublado** (*estar* pillar), then narrates the new event with Preterite **empezó**. Using *era nublado* or swapping *hacer* and *estar* breaks the weather-pillar rules.",
      },
      {
        id: "home-and-abroad-m6-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "festivals-and-customs",
        question:
          "Complete this description of a Spanish village fiesta with accurate present-tense verbs: *En agosto los vecinos _______ en la plaza mayor, donde se _______ canciones tradicionales y se _______ paella para todos.*",
        options: [
          "se reúne … canta … preparan",
          "se reúnen … canta … prepara",
          "se reúnen … cantan … preparan",
          "se reúnen … cantan … prepara",
        ],
        answerIndex: 3,
        hints: [
          "Check each subject individually: *los vecinos* (plural), *canciones tradicionales* (plural), and uncountable *paella* (singular!).",
          "Match reflexive *reunirse* and passive *se* verbs carefully to each noun's number.",
        ],
        explanation:
          "**Se reúnen … cantan … prepara** agrees plural *se reúnen* with *los vecinos*, plural passive *se cantan* with *canciones tradicionales*, and singular passive *se prepara* with singular *paella*. Over-correcting by making *preparan* plural after two plural verbs is a classic Q8 trap.",
      },
      {
        id: "home-and-abroad-m6-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "regions-and-towns",
        question:
          "Which sentence accurately uses **encontrarse** as a Grade-9 alternative to *estar situado/a* for geographical location?",
        options: [
          "El pueblo de Ronda se encuentra en una zona montañosa del sur de España.",
          "El pueblo de Ronda encuentra en una zona montañosa del sur de España.",
          "El pueblo de Ronda se encuentran en una zona montañosa del sur de España.",
          "El pueblo de Ronda es encontrado en una zona montañosa del sur de España.",
        ],
        answerIndex: 0,
        hints: [
          "To mean 'is located / sits', **encontrarse** MUST be reflexive (**se encuentra**).",
          "Check subject-verb agreement with singular *El pueblo de Ronda*.",
        ],
        explanation:
          "**Se encuentra** (reflexive 3rd-person singular of *encontrarse*) is an elegant Grade-9 synonym for *está situado/a*. Omitting reflexive **se** changes the meaning to 'finds', and literal passive *es encontrado* sounds unnatural in Spanish.",
      },
      {
        id: "home-and-abroad-m6-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "holidays-and-accommodation",
        question:
          "Choose the sentence with **100% accurate gender agreement** for `-ista` travel nouns:",
        options: [
          "La recepcionista era muy amable, pero el turista canadiensa perdió su llave.",
          "El recepcionista era muy amable y ayudó a una turista canadiense preocupada.",
          "El recepcionisto era muy amable y ayudó a un turista canadiense preocupada.",
          "La recepcionisto era muy amable y ayudó a una turista canadienso preocupado.",
        ],
        answerIndex: 1,
        hints: [
          "Nouns ending in **-ista** (*el/la recepcionista, el/la turista*) NEVER change to *-isto* — only the article and accompanying adjectives show gender!",
          "Also check nationality adjective *canadiense*: adjectives ending in *-e* stay invariable for masculine and feminine!",
        ],
        explanation:
          "**El recepcionista … una turista canadiense preocupada** keeps *-ista* invariable on both nouns and agrees *preocupada* with feminine *una turista*, while *canadiense* stays unchanged. Inventing *recepcionisto* or *canadiensa* is a classic IGCSE error.",
      },
      {
        id: "home-and-abroad-m6-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "transport-and-directions",
        question:
          "Read this departure board notice: *«El autobús con destino a Segovia sale cada media hora desde el andén cuatro; el trayecto dura una hora y cuarto.»* If you catch the 09:30 coach, when do you arrive in Segovia?",
        options: [
          "At 10:15",
          "At 10:45",
          "At 11:00",
          "At 10:30",
        ],
        answerIndex: 1,
        hints: [
          "*El trayecto dura una hora y cuarto* = the journey lasts one hour and a quarter (1 hour 15 minutes).",
          "Add 1 hour 15 minutes to the 09:30 departure time!",
        ],
        explanation:
          "Starting at 09:30 and adding **una hora y cuarto** (1 hour 15 minutes) gives an arrival time of **10:45**. Candidates frequently mix up *y cuarto* (15 minutes) with *y media* (30 minutes) or confuse *cuarto* (quarter) with *cuatro* (Platform 4).",
      },
      {
        id: "home-and-abroad-m6-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "weather-and-climate",
        question:
          "Read the weekend forecast for Asturias: *«El viernes habrá niebla espesa; el sábado lloverá a cántaros con viento fuerte; el domingo el cielo estará despejado y hará veinte grados.»* Which day is best for a mountain hike?",
        options: [
          "Friday, because bright sunshine and dry clear skies are predicted.",
          "Saturday, because mild twenty-degree warmth will arrive with calm winds.",
          "Sunday, because the sky will be clear with pleasant twenty-degree warmth.",
          "Friday and Saturday, since heavy rain will not begin until Sunday night.",
        ],
        answerIndex: 2,
        hints: [
          "Check each day's forecast: *viernes* = thick fog (*niebla espesa*); *sábado* = pouring rain + strong wind.",
          "Look at *domingo*: *cielo despejado* ('clear sky') + *veinte grados* (20 °C).",
        ],
        explanation:
          "**El domingo el cielo estará despejado y hará veinte grados** clearly makes Sunday the ideal hiking day, whereas Friday has thick fog and Saturday has pouring rain and strong winds. Misreading *despejado* as overcast or mixing up days of the week is a classic Paper 1/2 trap.",
      },
      {
        id: "home-and-abroad-m6-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "festivals-and-customs",
        question:
          "Which sentence accurately uses **aunque + Present Subjunctive** to mean **'Even if it rains next week, we will attend the parade'**?",
        options: [
          "Aunque llueva la semana que viene, asistiremos al desfile.",
          "Aunque lloverá la semana que viene, asistiremos al desfile.",
          "Aunque llueve la semana que viene, asistiremos el desfile.",
          "Aunque llova la semana que viene, asistiremos al desfile.",
        ],
        answerIndex: 0,
        hints: [
          "When **aunque** means 'even if' about an uncertain future weather event, it triggers the **Present Subjunctive**!",
          "Remember *llover* is an *o → ue* boot verb (**llueva**), and *asistir* requires **a** (*a + el = al desfile*).",
          "Eliminate Simple Future after *aunque*, missing *a* after *asistir*, and un-diphthongised *llova*.",
        ],
        explanation:
          "**Aunque llueva … asistiremos al desfile** uses Present Subjunctive **llueva** (*o → ue*) after hypothetical *aunque* ('even if') and mandatory **al** (*a + el*) after *asistir*. Writing future *aunque lloverá*, forgetting *a* (*asistiremos el desfile*), or spelling *llova* all lose top-band grammar marks.",
      },
      {
        id: "home-and-abroad-m6-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "regions-and-towns",
        question:
          "Complete this Grade-9 urban recommendation with accurate **Present Subjunctive** forms: *Es una lástima que no _______ más zonas peatonales, así que recomiendo que el ayuntamiento _______ los carriles bici.*",
        options: [
          "hay … mejora",
          "hayan … mejore",
          "habrá … mejorará",
          "haya … mejore",
        ],
        answerIndex: 3,
        hints: [
          "Both *Es una lástima que* (Emotion) and *recomiendo que* (Wish/Recommendation) are WEIRDO triggers requiring **Present Subjunctive**.",
          "Impersonal *haber* in the Present Subjunctive is ALWAYS singular **haya** — even before plural *zonas peatonales*!",
          "Regular *-ar* verb *mejorar* flips *-a → -e* (**mejore**).",
        ],
        explanation:
          "**Haya … mejore** combines impersonal singular Present Subjunctive **haya** (from *haber*) with **mejore** (from *mejorar*). A classic Grade-9 trap is pluralising *haya* to *hayan* before plural *zonas peatonales*, or slipping into Indicative *hay / mejora*.",
      },
      {
        id: "home-and-abroad-m6-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "holidays-and-accommodation",
        question:
          "Choose the grammatically flawless **Grade-9 Type-2 `si` clause** meaning **'If I could choose any hotel in Spain, I would stay in the Parador in Granada'**.",
        options: [
          "Si pudiera elegir cualquier hotel en España, me alojaría en el Parador de Granada.",
          "Si podría elegir cualquier hotel en España, me alojaría en el Parador de Granada.",
          "Si pueda elegir cualquier hotel en España, me alojaré en el Parador de Granada.",
          "Si pudiera elegir cualquier hotel en España, me alojaré en el Parador de Granada.",
        ],
        answerIndex: 0,
        hints: [
          "Type-2 hypothetical *si* clauses require **Si + Imperfect Subjunctive** (*pudiera*) → **Conditional** (*alojaría*).",
          "NEVER put Conditional (*podría*) or Present Subjunctive (*pueda*) right after *si*!",
          "Don't forget that **alojarse** ('to stay') is reflexive and needs **me**!",
        ],
        explanation:
          "**Si pudiera … me alojaría** pairs Imperfect Subjunctive *pudiera* with reflexive Conditional *me alojaría*. Candidates frequently write *Si podría…* (English calque) or slip into the Future (*me alojaré*) in the main clause.",
      },
      {
        id: "home-and-abroad-m6-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "transport-and-directions",
        question:
          "Complete this airport advice accurately: *Debemos llegar dos horas antes de que _______ el vuelo para no _______ las maletas ni el embarque.*",
        options: [
          "sale … perdemos",
          "salga … perder",
          "saldrá … perder",
          "salga … perdamos",
        ],
        answerIndex: 1,
        hints: [
          "**Antes de que** ('before') ALWAYS triggers the **Present Subjunctive** (*salir → yo salgo → salga*)!",
          "Look at the second blank: **para no** (with NO *que*, same subject *nosotros*) takes the **infinitive**!",
          "Check why *perdamos* would only work if *que* were present (*para que no perdamos*).",
        ],
        explanation:
          "**Antes de que salga** uses the mandatory Present Subjunctive of *salir*, while **para no perder** uses the infinitive because there is no *que* and no subject change. Putting Future *saldrá* after *antes de que* or conjugating *perdamos* directly after *para no* are subtle Grade-9 traps.",
      },
      {
        id: "home-and-abroad-m6-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "weather-and-climate",
        question:
          "Read: *«Cuando nos despertamos el domingo, había nevado toda la noche y las autoridades ya habían cerrado la carretera de la sierra.»* What happened FIRST chronologically?",
        options: [
          "The travellers woke up early and drove down the open mountain road.",
          "The hotel staff cleared all snow from the mountain highway after breakfast.",
          "A heavy snowstorm began suddenly moments after they woke up on Sunday.",
          "It had snowed overnight and authorities had closed the road before they woke up.",
        ],
        answerIndex: 3,
        hints: [
          "Identify the two past tenses: Preterite *nos despertamos* ('we woke up') vs Pluperfect **había nevado / habían cerrado** ('had snowed / had closed').",
          "The Pluperfect (*había/habían + participio*) ALWAYS marks actions completed **before** the Preterite event!",
          "Notice *ya* ('already') reinforces that the road was closed prior to waking up.",
        ],
        explanation:
          "The Pluperfect verbs **había nevado** ('had snowed') and **ya habían cerrado** ('had already closed') took place BEFORE the Preterite **nos despertamos** ('we woke up'). Misreading Pluperfect as simultaneous or later reverses the timeline in advanced reading texts.",
      },
      {
        id: "home-and-abroad-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "festivals-and-customs",
        question:
          "An Edexcel examiner is grading four Paper 2 Q7 sentences about visiting Valencia. Which candidate's sentence earns full accuracy credit with no Area A mistakes?",
        options: [
          "El año pasado fui en vacaciones a Valencia, que es situada en el este, y asistí a Las Fallas.",
          "El año pasado fui de vacaciones a Valencia, que está situada en el este, donde hacía muy calor.",
          "El año pasado fui de vacaciones a Valencia, que está situada en el este, donde se queman monumentos.",
          "El año pasado fui de vacaciones a Valencia, visité a sus museos famosos y se quema monumentos.",
        ],
        answerIndex: 2,
        hints: [
          "Audit every single Area A trap: **ir de vacaciones**, **estar situada**, **mucho calor**, NO personal *a* before places, and plural passive **se queman**!",
          "Each wrong option fails at least one core Area A rule.",
          "Check the final verb agreement with plural *monumentos*.",
        ],
        explanation:
          "**Fui de vacaciones a Valencia, que está situada en el este, donde se queman monumentos** passes every single Area A checkpoint: *de vacaciones*, *está situada*, and plural passive *se queman*. The distractors break core rules with *en vacaciones*, *es situada*, *muy calor*, *visité a sus museos*, and singular *se quema monumentos*.",
      },
    ],
  },
];
