import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  {
    id: "home-and-abroad-p3",
    title: "Home & Abroad — Written Paper 3: Guided Translation, Transactional Situations & Short Writing",
    questions: [
      {
        id: "home-and-abroad-p3-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "regions-and-towns",
        marks: 3,
        question:
          "Translation Practice (Paper 2 accuracy) — Translate these three sentences into accurate **Spanish**:\n1. My village is located in the north of Spain, in the mountains.\n2. It is very peaceful and picturesque.\n3. There are not as many skyscrapers as in the capital.",
        hints: [
          "Sentence 1: Geographical location always uses **estar** (*está situado en…*), never *ser*.",
          "Sentence 2 & 3: Use **ser** for inherent character (*es*) and **tantos + masc. plural noun + como** for equality with nouns.",
        ],
        modelAnswer:
          "1. Mi pueblo está situado en el norte de España, en la sierra.\n2. Es muy tranquilo y pintoresco.\n3. No hay tantos rascacielos como en la capital.",
        markScheme: [
          {
            point: "Accurately locates the village using estar/encontrarse + el norte + la sierra/montaña.",
            keywords: ["esta situad", "se encuentra", "norte", "sierra", "montana"],
          },
          {
            point: "Uses ser (es) with peaceful and picturesque agreeing with masculine el pueblo.",
            keywords: ["es muy tranquil", "tranquilo", "pintoresco"],
          },
          {
            point: "Builds the negative equality comparison with masculine plural tantos rascacielos como.",
            keywords: ["tantos rascacielos como", "no hay tantos"],
          },
        ],
        commonError:
          "Writing *es situado* instead of **está situado**, or using *tan rascacielos como* instead of **tantos rascacielos como**.",
      },
      {
        id: "home-and-abroad-p3-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "holidays-and-accommodation",
        marks: 3,
        question:
          "Translation Practice (Paper 2 accuracy) — Translate these three sentences into idiomatic **Spanish**:\n1. Every August my family goes on holiday to the coast by train.\n2. We always stay in a small family guesthouse near the sea.\n3. Yesterday I looked for a cheap youth hostel online.",
        hints: [
          "Sentence 1: Remember **ir de vacaciones** (never *en vacaciones*) and **en tren** with NO definite article.",
          "Sentence 2 & 3: Use reflexive **nos alojamos** / **nos quedamos**, and *-car → -qué* in **busqué** with NO *para*!",
        ],
        modelAnswer:
          "1. Cada agosto mi familia va de vacaciones a la costa en tren.\n2. Siempre nos alojamos en una pensión familiar pequeña cerca del mar.\n3. Ayer busqué un albergue juvenil barato en Internet.",
        markScheme: [
          {
            point: "Uses the fixed idiom de vacaciones and article-free transport en tren.",
            keywords: ["de vacaciones", "en tren"],
          },
          {
            point: "Uses reflexive alojarse/quedarse (nos alojamos / nos quedamos) and una pensión.",
            keywords: ["nos alojamos", "nos quedamos", "pension"],
          },
          {
            point: "Uses accurate yo Preterite busqué (no para!) with un albergue juvenil.",
            keywords: ["busque un albergue", "albergue juvenil"],
          },
        ],
        commonError:
          "Writing *en vacaciones*, adding an article (*en el tren*), or writing *buscé para un albergue* instead of **busqué un albergue**.",
      },
      {
        id: "home-and-abroad-p3-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "transport-and-directions",
        marks: 4,
        question:
          "Transactional Speaking Practice — Giving Polite Directions (in **Spanish**, formal **usted**).\nA polite elderly visitor stops you outside Toledo station asking the way to the cathedral. Write four clear sentences in **Spanish** covering:\n- a polite greeting and telling them to go straight ahead\n- telling them to cross the bridge and go past the first traffic lights\n- telling them to turn left at the third crossroads\n- explaining that the cathedral is on the corner, opposite the main square",
        hints: [
          "Keep every command strictly in the **usted** imperative: **siga**, **cruce** (*-zar → -ce*), **pase**, **gire** / **tuerza**.",
          "Drop *-o* before masculine singular nouns: **el primer semáforo** and **el tercer cruce**.",
        ],
        modelAnswer:
          "Buenos días, señor; para llegar a la catedral, siga todo recto por esta avenida. Después, cruce el puente y pase el primer semáforo. Luego, gire a la izquierda en el tercer cruce. La catedral está en la esquina, enfrente de la plaza mayor.",
        markScheme: [
          {
            point: "Includes a polite greeting and the formal usted command siga todo recto.",
            keywords: ["siga todo recto", "buenos dias", "buenas tardes", "senor", "senora"],
          },
          {
            point: "Uses polite cruce el puente and pase el primer semáforo (with apocopated primer).",
            keywords: ["cruce el puente", "primer semaforo", "pase"],
          },
          {
            point: "Uses polite gire/tuerza a la izquierda and apocopated el tercer cruce.",
            keywords: ["gire a la izquierda", "tuerza a la izquierda", "tercer cruce"],
          },
          {
            point: "States the cathedral's location with está + en la esquina / plaza mayor.",
            keywords: ["esta en la esquina", "plaza mayor", "enfrente"],
          },
        ],
        commonError:
          "Slipping into informal *tú* commands (*sigue, cruza, gira*) or forgetting to shorten masculine ordinals (*primero semáforo / tercero cruce*).",
      },
      {
        id: "home-and-abroad-p3-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "weather-and-climate",
        marks: 4,
        question:
          "Edexcel Paper 2 Q6 Short Writing — TV Weather Forecast (55–75 words in **Spanish**).\nWrite tomorrow's weather forecast for a Spanish news website. You MUST cover all four bullet points in **Spanish**:\n- bright sunshine and intense heat in the south\n- cloudy skies and rain showers in the north\n- strong wind and thick fog in the mountain areas\n- one practical tip for travellers using a Type-1 **si** clause",
        hints: [
          "Use Simple Future across all four weather pillars: **hará sol / mucho calor**, **estará nublado**, **habrá chubascos / niebla**.",
          "Never write *muy calor* or plural *habrán*! In your Type-1 *si* clause, pair **Si + Present Indicative → Simple Future / Imperative**.",
        ],
        modelAnswer:
          "¡Buenas noches! Según el pronóstico del tiempo, mañana hará sol y mucho calor en el sur de España, con temperaturas de treinta y cuatro grados. En cambio, en el norte el cielo estará muy nublado y habrá chubascos por la tarde. Además, en la sierra hará mucho viento y habrá niebla espesa por la mañana. Si viajan en coche por la montaña, deberán conducir con cuidado.",
        markScheme: [
          {
            point: "Forecasts sunshine and heat in the south using Simple Future hará + mucho calor.",
            keywords: ["hara sol", "mucho calor", "en el sur"],
          },
          {
            point: "Forecasts cloudy skies and showers/rain in the north using estará nublado and habrá/lloverá.",
            keywords: ["estara", "nublado", "habra chubascos", "llovera", "en el norte"],
          },
          {
            point: "Forecasts wind and fog in the mountains using hará viento and singular habrá niebla.",
            keywords: ["viento", "niebla", "sierra", "montana"],
          },
          {
            point: "Includes a Type-1 si clause giving practical advice (Si + Present Indicative).",
            keywords: ["si viaja", "si sale", "si conduce", "si va", "si llueve", "paraguas", "cuidado"],
          },
        ],
        commonError:
          "Writing *hará muy calor*, pluralising impersonal *haber* (*habrán chubascos*), or putting Future tense directly after *si* (*Si viajarán…*).",
      },
      {
        id: "home-and-abroad-p3-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "festivals-and-customs",
        marks: 4,
        question:
          "Cultural Fact File (55–75 words in **Spanish**).\nWrite an informative Spanish card for your school's Hispanic Culture Week about **El Día de los Muertos**, addressing all four points:\n- when and where the festival is celebrated (using passive **se**)\n- two traditional items families prepare (using passive **se** or present tense)\n- the meaning and joyful tone of the custom\n- why you would like to visit Mexico to experience it one day",
        hints: [
          "Open with singular passive *se*: **El Día de los Muertos se celebra el uno y el dos de noviembre en México.**",
          "Add plural passive *se*: **Se montan altares coloridos con flores, velas y calaveras de azúcar**, and finish with **Me encantaría…**",
        ],
        modelAnswer:
          "El Día de los Muertos se celebra cada uno y dos de noviembre en México. Durante esta fiesta tradicional se montan altares coloridos en casa con velas, fotos, flores naranjas y calaveras de azúcar. Lejos de ser una noche triste, es una costumbre alegre para honrar y recordar a los seres queridos difuntos. En el futuro me encantaría viajar a Oaxaca para vivir esta tradición inolvidable en persona.",
        markScheme: [
          {
            point: "States when and where using passive se celebra + noviembre + México.",
            keywords: ["se celebra", "noviembre", "mexico"],
          },
          {
            point: "Describes at least two authentic traditions/items (altars, candles, flowers, photos, sugar skulls).",
            keywords: ["altares", "ofrendas", "velas", "flores", "calaveras", "fotos"],
          },
          {
            point: "Explains the joyful remembrance of deceased loved ones.",
            keywords: ["honrar", "recordar", "difuntos", "alegre", "alegria", "seres queridos"],
          },
          {
            point: "Expresses a future/conditional personal wish to experience it in Mexico.",
            keywords: ["me encantaria", "me gustaria", "viajaria", "espero ir", "en el futuro"],
          },
        ],
        commonError:
          "Writing singular *se monta altares* instead of plural **se montan altares**, or confusing *la costumbre* with *el disfraz*.",
      },
      {
        id: "home-and-abroad-p3-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "transport-and-directions",
        marks: 4,
        question:
          "Transactional Speaking Practice — At the Railway Ticket Office (*la taquilla*, formal **usted**).\nWrite four polite turns in **Spanish** that you would say to the clerk at Madrid's Atocha station:\n- ask politely for a return ticket to Seville leaving in the morning\n- ask which platform the high-speed train departs from\n- ask whether you have to change trains on the journey\n- thank the clerk and ask if the train is currently delayed",
        hints: [
          "Use polite frames: **Quisiera un billete de ida y vuelta…** and formal *usted* verbs (**¿Tiene…?**, **¿Sabe…?**).",
          "Recall key railway terms: **por la mañana**, **el andén**, **hacer transbordo**, and **llevar retraso**.",
        ],
        modelAnswer:
          "Buenos días: quisiera un billete de ida y vuelta para Sevilla para salir por la mañana, por favor. Perdone, ¿de qué andén sale el tren de alta velocidad? Además, ¿hay que hacer transbordo en Córdoba o es directo? Muchas gracias; por último, ¿el tren lleva retraso hoy?",
        markScheme: [
          {
            point: "Politely requests a return ticket (billete de ida y vuelta) for the morning (por la mañana).",
            keywords: ["ida y vuelta", "por la manana", "quisiera", "por favor"],
          },
          {
            point: "Asks cleanly which platform/track the train departs from (¿de qué andén / vía?).",
            keywords: ["anden", "via", "sale", "¿"],
          },
          {
            point: "Asks whether passengers must transfer/change trains using hacer transbordo.",
            keywords: ["transbordo", "trasbordo", "directo"],
          },
          {
            point: "Thanks the clerk and asks whether the train is delayed (llevar retraso).",
            keywords: ["gracias", "retraso", "lleva"],
          },
        ],
        commonError:
          "Writing *en la mañana* instead of **por la mañana**, or translating 'change trains' literally as *cambiar trenes* instead of **hacer transbordo**.",
      },
      {
        id: "home-and-abroad-p3-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "holidays-and-accommodation",
        marks: 4,
        question:
          "Edexcel Paper 2 Q6 Short Writing — Hotel Booking Email (60–75 words in **Spanish**, formal **usted**).\nWrite an email to the *Parador de Granada* to book a stay next month. Address all four bullets in **Spanish**:\n- the dates you wish to stay and the room type (with a view)\n- whether you want half board or full board\n- a polite question asking if there is a heated pool and air conditioning\n- how you will travel there and what time of day you will arrive",
        hints: [
          "Open formally (*Estimado/a recepcionista:*) and use **Quisiera reservar con antelación…**",
          "Include **media pensión / pensión completa**, **piscina climatizada**, **aire acondicionado**, and article-free **en tren / en avión**.",
        ],
        modelAnswer:
          "Estimado recepcionista: Quisiera reservar con antelación una habitación doble con vistas a la sierra del diez al catorce de julio. Preferimos media pensión porque comeremos fuera al mediodía. ¿Dispone el parador de piscina climatizada y aire acondicionado en todas las habitaciones? Llegaremos desde Madrid en tren el día diez por la tarde, hacia las seis. Muchas gracias de antemano por su confirmación.",
        markScheme: [
          {
            point: "Politely requests a booking specifying dates, room type, and a view.",
            keywords: ["reservar", "habitacion doble", "habitacion individual", "vistas"],
          },
          {
            point: "Clearly states half board (media pensión) or full board (pensión completa).",
            keywords: ["media pension", "pension completa"],
          },
          {
            point: "Asks politely in usted/impersonal register about a heated pool and air conditioning.",
            keywords: ["piscina climatizada", "aire acondicionado", "¿"],
          },
          {
            point: "States future transport (no article after en) and arrival time of day (por la mañana/tarde/noche).",
            keywords: ["en tren", "en avion", "en autocar", "por la tarde", "por la manana", "llegaremos", "llegare"],
          },
        ],
        commonError:
          "Forgetting formal *usted* tone (*¿Tienes…?*), adding an article to transport (*en el tren*), or writing *en la tarde* instead of **por la tarde**.",
      },
      {
        id: "home-and-abroad-p3-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "regions-and-towns",
        marks: 5,
        question:
          "Edexcel Paper 3 Speaking / Extended Paragraph (85–110 words in **Spanish**).\nCompare living in a bustling modern city with living in a peaceful rural village. Include all five elements in **Spanish**:\n- two advantages of modern city life\n- one drawback of city life framed with **Lo peor es que…**\n- at least TWO different comparative structures (**más/menos… que**, **tan… como**, or **mejor/peor que**)\n- a past-tense reference to where you lived or stayed previously\n- where you would prefer to live as an adult using the Conditional or a Type-2 **si** clause",
        hints: [
          "Showcase rich urban vocab: *el transporte público*, *los espacios verdes*, *las afueras*, *el alquiler carísimo*.",
          "Include **mejor que** / **peor que** (never *más bueno/malo*) and **tan + adj + como** or **menos + adj + que**.",
          "Close with **Si pudiera elegir en el futuro, viviría en…**",
        ],
        modelAnswer:
          "Una metrópoli moderna ofrece transporte público puntual, muchos centros culturales y excelentes oportunidades laborales. Sin embargo, lo peor es que el alquiler es carísimo y hay demasiado ruido nocturno. En mi opinión, una ciudad es mucho más animada que un pueblo, aunque el aire urbano es peor que el del campo y el centro no es tan tranquilo como las afueras. Hace tres años me alojé dos semanas en un pueblo de la sierra y disfruté muchísimo de la paz. Si pudiera elegir de adulto, viviría en las afueras de una ciudad costera.",
        markScheme: [
          {
            point: "Gives two clear advantages of modern city life in Spanish.",
            keywords: ["transporte", "oportunidades", "espacios verdes", "tiendas", "cultura", "segur", "modern"],
          },
          {
            point: "Introduces a city drawback with neuter lo peor es que…",
            keywords: ["lo peor", "alquiler", "ruido", "trafico", "contaminacion", "caro", "carisimo"],
          },
          {
            point: "Uses accurate Spanish comparatives (más/menos… que, tan… como, mejor/peor que).",
            keywords: ["mas animada que", "peor que", "mejor que", "tan tranquilo como", "menos tranquilo que", "tan segura como"],
          },
          {
            point: "Includes an accurate past-tense reference (Preterite or Imperfect) to living or staying somewhere.",
            keywords: ["vivia", "vivi", "me aloje", "me quede", "pasamos", "disfrute"],
          },
          {
            point: "States future/adult preference using Conditional or Type-2 si clause (Si pudiera… viviría…).",
            keywords: ["viviria", "preferiria", "me gustaria vivir", "si pudiera", "si tuviera"],
          },
        ],
        commonError:
          "Writing *más bueno / más malo* instead of **mejor / peor**, or putting Conditional right after *si* (*Si podría vivir…*).",
      },
      {
        id: "home-and-abroad-p3-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "weather-and-climate",
        marks: 4,
        question:
          "Three-Time-Frame Weather Travel Log (80–105 words in **Spanish**).\nWrite a short diary from a trip in the Pyrenees demonstrating smooth control across **Past, Present, and Future**:\n- what the weather was like when you arrived AND a sudden weather event (Imperfect + Preterite)\n- today's current weather using at least TWO distinct weather pillars (**hacer**, **estar**, **haber**, or **llover/nevar**)\n- tomorrow's forecast in the Simple Future (**hará / habrá / estará / nevará**)\n- an idiomatic weather expression or personal evaluation of how it affected your plans",
        hints: [
          "Past contrast: *Cuando llegamos a los Pirineos, nevaba y hacía mucho frío; el martes llovió a cántaros e hizo un tiempo horrible.*",
          "Present: *Hoy está despejado y hace fresco.* Future: *Mañana hará sol y no habrá tormentas.*",
          "Remember *y → e* before *hizo*, and never mix *muy* with nouns like *calor/frío/viento*!",
        ],
        modelAnswer:
          "Cuando llegamos a los Pirineos el lunes, hacía mucho frío y había niebla en el valle, y al día siguiente llovió a cántaros e hizo un viento terrible. Por suerte, hoy el cielo está despejado, hace sol y no nieva, así que podemos caminar por la montaña. Según el pronóstico, mañana hará buen tiempo por la mañana, pero por la tarde estará nublado y habrá chubascos. Aunque tuvimos que cambiar nuestros planes el martes y quedarnos en el hotel, el viaje valió la pena.",
        markScheme: [
          {
            point: "Contrasts past Imperfect background weather with a Preterite completed weather event.",
            keywords: ["hacia mucho frio", "habia niebla", "nevaba", "llovio", "hizo", "nevo"],
          },
          {
            point: "Describes today's weather accurately in the Present using two distinct pillars.",
            keywords: ["esta despejado", "esta nublado", "hace sol", "hace fresco", "hace frio", "nieva", "llueve"],
          },
          {
            point: "Forecasts tomorrow's weather using accurate Simple Future forms (hará / habrá / estará / lloverá / nevará).",
            keywords: ["hara", "habra", "estara", "llovera", "nevara"],
          },
          {
            point: "Uses a weather idiom or justified evaluation of how weather shaped the trip.",
            keywords: ["llovio a cantaros", "a cantaros", "valio la pena", "planes", "cancelar"],
          },
        ],
        commonError:
          "Mixing weather pillars (*hace nublado* or *estaba viento*), writing *y hizo* instead of **e hizo**, or regularising future stems (*hacerá / haberá*).",
      },
      {
        id: "home-and-abroad-p3-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "festivals-and-customs",
        marks: 5,
        question:
          "Grade-9 Cultural Debate Mini-Essay — *Los Sanfermines* (95–125 words in **Spanish**).\nWrite a balanced opinion column for your school Spanish magazine about *Los Sanfermines* in Pamplona:\n- explain when it is held and two iconic customs (white/red dress, *el encierro*)\n- explain why supporters defend the festival (heritage, tourism, local jobs)\n- explain why critics raise concerns (safety, animal welfare, noise or litter)\n- deploy at least ONE accurate **Subjunctive** trigger (**por mucho que**, **dudo que**, **es imprescindible que**, or **aunque**)\n- finish with your own reasoned conclusion",
        hints: [
          "Remember **la gente** takes singular verbs (*la gente se viste de blanco con un pañuelo rojo*) and **se corre el encierro**.",
          "Contrast both sides with **Por un lado… sin embargo / por otro lado…**",
          "Grade-9 subjunctive frame: *Por mucho que sea una tradición centenaria, es imprescindible que el ayuntamiento proteja el bienestar animal y reduzca la basura.*",
        ],
        modelAnswer:
          "Los Sanfermines se celebran cada julio en Pamplona. Durante nueve días la gente se viste de blanco con un pañuelo rojo y cada mañana a las ocho se corre el famoso encierro delante de los toros. Por un lado, sus defensores destacan que esta costumbre centenaria atrae a miles de turistas extranjeros y genera mucho empleo local. Sin embargo, muchos críticos se quejan del peligro físico, del ruido constante y del trato a los animales. Por mucho que sea una fiesta famosa, dudo que el encierro respete el bienestar animal; en conclusión, creo que deberían mantener la música y los desfiles sin correr delante de toros.",
        markScheme: [
          {
            point: "Identifies July, Pamplona, and two signature Sanfermines customs (white/red clothes, bull run).",
            keywords: ["julio", "pamplona", "blanco", "panuelo rojo", "encierro", "toros"],
          },
          {
            point: "Presents clear pro-festival arguments (tradition, tourism, revenue, employment).",
            keywords: ["turistas", "turismo", "empleo", "tradicion", "costumbre", "economia", "ingresos"],
          },
          {
            point: "Presents balanced criticisms (danger, animal welfare, noise, litter).",
            keywords: ["peligro", "animales", "animal", "ruido", "basura", "criticos", "quejan"],
          },
          {
            point: "Accurately triggers and conjugates at least one Present Subjunctive verb.",
            keywords: ["por mucho que sea", "dudo que", "respete", "proteja", "es imprescindible que", "aunque sea", "haya"],
          },
          {
            point: "Provides a clear personal conclusion weighing the debate.",
            keywords: ["en conclusion", "en mi opinion", "creo que", "pienso que", "deberian"],
          },
        ],
        commonError:
          "Using plural verbs with *la gente* (*la gente se visten*), or forgetting to switch to the Subjunctive after *dudo que / por mucho que / es imprescindible que*.",
      },
    ],
  },

  {
    id: "home-and-abroad-p4",
    title: "Home & Abroad — Written Paper 4: Grade-9 Narratives, Forecasts & Cultural Evaluation",
    questions: [
      {
        id: "home-and-abroad-p4-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "transport-and-directions",
        marks: 3,
        question:
          "Translation Practice (Paper 2 accuracy) — Translate these three airport and travel updates into accurate **Spanish**:\n1. We have just checked in our luggage and now we are going to security.\n2. Unluckily, the flight to Buenos Aires is forty minutes delayed.\n3. Yesterday I missed the bus because I arrived late at the station.",
        hints: [
          "Sentence 1: Use Present **acabamos de + infinitive** (*facturar el equipaje*) and *el control de seguridad*.",
          "Sentence 2 & 3: Use **llevar retraso**, **perder** ('to miss transport'), and *-gar → -gué* in *yo* Preterite **llegué**.",
        ],
        modelAnswer:
          "1. Acabamos de facturar el equipaje y ahora vamos al control de seguridad.\n2. Por desgracia, el vuelo con destino a Buenos Aires lleva cuarenta minutos de retraso.\n3. Ayer perdí el autobús porque llegué tarde a la estación.",
        markScheme: [
          {
            point: "Uses acabamos de facturar (el equipaje / las maletas) and control de seguridad.",
            keywords: ["acabamos de facturar", "control de seguridad"],
          },
          {
            point: "Uses el vuelo + lleva … de retraso for flight delay.",
            keywords: ["vuelo", "lleva", "retraso"],
          },
          {
            point: "Uses Preterite perdí el autobús and -gar → -gué llegué accurately.",
            keywords: ["perdi el autobus", "llegue tarde"],
          },
        ],
        commonError:
          "Writing *extrañé el autobús* instead of **perdí el autobús**, *llegé* without *u*, or *es retrasado* instead of **lleva retraso**.",
      },
      {
        id: "home-and-abroad-p4-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "weather-and-climate",
        marks: 3,
        question:
          "Grammar Diagnostic & Rewrite — Each flawed sentence below contains TWO Area A exam mistakes (weather pillars, *y → e*, noun gender, or impersonal *haber*). Rewrite ALL THREE sentences in 100% accurate **Spanish**:\n1. ❌ *En julio en Sevilla hace muy calor y hace despejado.*\n2. ❌ *Ayer llovió mucho y hizo viento en la clima mediterránea.*\n3. ❌ *Mañana habrán tormentas fuertes y hacerá mal tiempo.*",
        hints: [
          "Fix 1: *calor* is a noun (**mucho**), and *despejado* is an adjective (**está**).",
          "Fix 2 & 3: Change *y → e* before *hizo*, make Greek *-ma* noun *clima* masculine (**el clima mediterráneo**), keep impersonal **habrá** singular, and use irregular **hará**.",
        ],
        modelAnswer:
          "1. Durante julio hace mucho calor y está despejado en Sevilla.\n2. Ayer llovió e hizo viento en el clima mediterráneo.\n3. Mañana habrá tormentas fuertes y hará mal tiempo.",
        markScheme: [
          {
            point: "Corrects both errors in Sentence 1: mucho calor and está despejado.",
            keywords: ["mucho calor", "esta despejado"],
          },
          {
            point: "Corrects both errors in Sentence 2: e hizo and masculine el clima mediterráneo.",
            keywords: ["e hizo", "el clima mediterraneo"],
          },
          {
            point: "Corrects both errors in Sentence 3: singular habrá and irregular hará.",
            keywords: ["manana habra", "y hara"],
          },
        ],
        commonError:
          "Spotting only one of the two traps in each sentence (for instance fixing *mucho calor* while leaving *hace despejado* or *hacerá*).",
      },
      {
        id: "home-and-abroad-p4-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "regions-and-towns",
        marks: 4,
        question:
          "Paragraph Translation (Paper 2 accuracy) — Translate this short passage into 100% accurate **Spanish**, watching out for personal *a*, *ser/estar*, noun gender, equality comparisons, and irregular comparatives:\n*«Last summer I visited Valencia, which is located on the east coast. I bought a tourist map and saw that there are as many parks as museums. Also, the metro is much better than in my village.»*",
        hints: [
          "Drop personal *a* before cities (**visité Valencia**) and use **estar** for location (**está situada**).",
          "Check masculine **un mapa turístico**, noun equality **tantos parques como**, and irregular **mejor que** (never *más bueno que*).",
        ],
        modelAnswer:
          "El verano pasado visité Valencia, que está situada en la costa este. Compré un mapa turístico y vi que hay tantos parques como museos. Además, el metro es mucho mejor que en mi pueblo.",
        markScheme: [
          {
            point: "Accurately translates 'visited Valencia, which is located' without personal a and using estar (visité Valencia … está situada).",
            keywords: ["visite valencia", "esta situada", "se encuentra"],
          },
          {
            point: "Uses correct masculine gender and agreement for 'a tourist map' (un mapa turístico).",
            keywords: ["un mapa turistico", "el mapa turistico"],
          },
          {
            point: "Builds the noun equality comparison accurately (tantos parques como museos).",
            keywords: ["tantos parques como"],
          },
          {
            point: "Uses the irregular comparative mejor que (never más bueno que).",
            keywords: ["mejor que"],
          },
        ],
        commonError:
          "Adding personal *a* (*visité a Valencia*), writing feminine *una mapa turística*, using *tan parques como*, or writing *más bueno que*.",
      },
      {
        id: "home-and-abroad-p4-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "holidays-and-accommodation",
        marks: 4,
        question:
          "Edexcel Paper 2 Q6 Short Writing — Balanced Online Hotel Review (65–85 words in **Spanish**).\nWrite a review of a coastal Spanish hotel where you stayed last month. Address all four bullets in **Spanish**:\n- where the hotel is located and the type of room you booked\n- two positive features you enjoyed (facilities, food, or staff)\n- one specific room fault and how staff resolved it (combining Imperfect + Preterite)\n- whether you recommend the hotel and would stay there again",
        hints: [
          "Combine **está situado cerca de la playa**, **habitación doble con vistas al mar**, and **media pensión**.",
          "Plant a clean Imperfect + Preterite complaint: *El aire acondicionado no funcionaba y no había toallas, así que me quejé en recepción y nos cambiaron de habitación.*",
        ],
        modelAnswer:
          "El mes pasado me alojé cuatro noches en el Hotel Brisa, que está situado en la costa de Alicante. Reservé una habitación doble con vistas al mar y media pensión. Me encantaron la piscina climatizada y el personal amable de recepción. Sin embargo, el primer día el ascensor estaba averiado y no había jabón en el baño, así que me quejé y nos dieron una habitación mejor gratis. A pesar del problema, recomiendo este hotel y volvería sin dudarlo.",
        markScheme: [
          {
            point: "States hotel location with estar/encontrarse and specifies room or board details.",
            keywords: ["esta situad", "se encuentra", "habitacion doble", "habitacion individual", "vistas", "media pension", "pension completa"],
          },
          {
            point: "Praises two positive hotel features (pool, food, views, cleanliness, friendly staff).",
            keywords: ["piscina", "personal", "amable", "comida", "desayuno", "limpi", "playa", "encant"],
          },
          {
            point: "Narrates a room fault and resolution contrasting Imperfect state with Preterite action.",
            keywords: ["averiad", "no funcionaba", "no habia", "estaba suci", "me queje", "dieron", "cambiaron"],
          },
          {
            point: "Gives a clear recommendation or conditional verdict on returning.",
            keywords: ["recomiendo", "volveria", "vale la pena", "merece la pena", "alojaria"],
          },
        ],
        commonError:
          "Using plural *no habían toallas/jabón* instead of singular **no había**, or narrating the entire complaint in only one past tense.",
      },
      {
        id: "home-and-abroad-p4-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "festivals-and-customs",
        marks: 4,
        question:
          "Festival Diary Entry — *La Tomatina* (65–85 words in **Spanish**).\nWrite a lively Spanish diary entry describing your day at *La Tomatina* in Buñol:\n- explain when and where the festival takes place (using passive **se**)\n- describe the signature custom in the plaza using reflexive/passive **se** (**se reúnen**, **se lanzan**)\n- narrate two actions you did in the Preterite (e.g. attended, dressed, took photos, had fun)\n- finish with a verdict (**valió la pena**) and one practical tip for future visitors",
        hints: [
          "Recall exact facts: last Wednesday of August in Buñol (near Valencia), over 100 tonnes of ripe tomatoes.",
          "Include **asistí a** (with **a**!), **saqué fotos** (*-car → -qué*), and plural passive **se lanzan tomates**.",
        ],
        modelAnswer:
          "¡Qué día tan increíble! Hoy asistí a La Tomatina, que se celebra el último miércoles de agosto en Buñol, cerca de Valencia. Miles de participantes se reúnen en la plaza y durante una hora se lanzan más de cien toneladas de tomates maduros. Me vestí con ropa vieja, saqué muchísimas fotos antes de empezar y me divertí muchísimo con mis amigos. Aunque terminamos cubiertos de rojo, valió la pena; recomiendo llevar gafas protectoras y zapatillas cerradas.",
        markScheme: [
          {
            point: "Accurately gives time and place using passive se celebra + agosto + Buñol.",
            keywords: ["se celebra", "agosto", "bunol", "miercoles"],
          },
          {
            point: "Describes the plaza custom with accurate plural se reúnen and se lanzan tomates.",
            keywords: ["se reunen", "se lanzan", "tomates"],
          },
          {
            point: "Narrates personal actions in the Preterite (asistí a, saqué, me vestí, me divertí, vi).",
            keywords: ["asisti a", "saque", "me vesti", "me diverti", "fui", "vi"],
          },
          {
            point: "Includes an evaluation phrase and a practical tip for future participants.",
            keywords: ["valio la pena", "inolvidable", "recomiendo", "ropa vieja", "gafas", "zapatillas"],
          },
        ],
        commonError:
          "Writing singular *se lanza tomates* instead of **se lanzan tomates**, omitting **a** after *asistí*, or spelling *sacé fotos* instead of **saqué fotos**.",
      },
      {
        id: "home-and-abroad-p4-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "transport-and-directions",
        marks: 4,
        question:
          "Edexcel Paper 2 Q7 Narrative Paragraph — A Stressful Journey (75–95 words in **Spanish**).\nWrite a short narrative about a train or flight journey that went wrong before ending happily:\n- state your destination, departure time of day (**por / de la mañana**), and means of transport (no article after **en**)\n- narrate an unexpected travel disruption (platform change, delay, missed transport, or forgotten passport)\n- include **acabar de + infinitive** (in the Imperfect: *acababa de…*) OR the **Pluperfect** (*había salido / había dejado*)\n- explain how you solved the crisis and reached your destination",
        hints: [
          "Check time and transport precision: *Salimos a las siete de la mañana en tren* / *viajábamos por la mañana en avión*.",
          "Great Grade-9 timeline phrase: *Cuando llegué al andén cinco, el tren acababa de salir* OR *Me di cuenta de que había dejado mi pasaporte en casa.*",
        ],
        modelAnswer:
          "El sábado pasado salimos a las ocho de la mañana rumbo a Sevilla en tren. Al entrar en la estación escuchamos un cambio de vía, así que corrimos rápidamente hacia el andén nueve. Por desgracia, cuando llegamos allí, el tren acababa de salir y además yo había dejado mi billete en la mochila equivocada. Menos mal que en la taquilla compré otro billete sencillo para el siguiente AVE, que llevaba diez minutos de retraso, y finalmente llegamos a tiempo para cenar.",
        markScheme: [
          {
            point: "States destination, accurate time-of-day preposition (de/por), and article-free transport (en tren/avión/autocar).",
            keywords: ["de la manana", "por la manana", "de la tarde", "en tren", "en avion", "en autocar", "en barco"],
          },
          {
            point: "Uses specific transport disruption vocabulary (retraso, andén, vía, perdí, cancelado, pasaporte, transbordo).",
            keywords: ["anden", "via", "retraso", "perdi", "perdimos", "cancelado", "pasaporte", "transbordo"],
          },
          {
            point: "Accurately deploys Imperfect acabar de (acababa/acababan de) or Pluperfect (había + participio).",
            keywords: ["acababa de", "acababan de", "habia dejado", "habia salido", "habia olvidado", "habia perdido"],
          },
          {
            point: "Narrates the resolution and safe arrival in the Preterite.",
            keywords: ["compre", "cogi", "tome", "llegamos", "llegue", "conseguimos", "resolvimos"],
          },
        ],
        commonError:
          "Confusing Present *acaba de salir* ('has just left') with Imperfect **acababa de salir** ('had just left'), or writing *en el tren* instead of **en tren**.",
      },
      {
        id: "home-and-abroad-p4-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "weather-and-climate",
        marks: 4,
        question:
          "Edexcel Paper 3 Topic Conversation — Comparing Climates (75–95 words in **Spanish**).\nAnswer this examiner question in full, structured **Spanish**: *«¿Cómo es el clima de tu país y qué tipo de tiempo prefieres durante las vacaciones?»*\nAddress all four bullet points:\n- describe your home country's climate accurately (remember masculine **el clima**!)\n- contrast it with a Spanish-speaking region's seasons or climate\n- explain what holiday weather you prefer and why (using at least TWO weather pillars)\n- add a Type-1 **si** clause explaining what you do or will do if it rains on holiday",
        hints: [
          "Remember **el clima tropical / mediterráneo** is masculine (Greek *-ma* noun!).",
          "Contrast *hace mucho calor y humedad todo el año* with *las cuatro estaciones* in Spain, and add *Si llueve durante mis vacaciones, visitaré museos.*",
        ],
        modelAnswer:
          "En mi país el clima es tropical, por lo que hace mucho calor y humedad todo el año, y a menudo hay chubascos cortos por la tarde. En cambio, en muchas regiones de España hay cuatro estaciones muy distintas, con inviernos fríos en la sierra y veranos secos. Durante las vacaciones prefiero cuando el cielo está despejado y hace buen tiempo, aunque sin calor extremo, porque me encanta pasear y hacer turismo. Si llueve mañana en nuestro viaje, visitaremos los museos y probaremos tapas locales.",
        markScheme: [
          {
            point: "Accurately describes home climate using masculine el clima and correct weather verb pillars.",
            keywords: ["el clima", "tropical", "humedad", "mucho calor", "chubascos", "todo el ano"],
          },
          {
            point: "Contrasts home climate with Spain/Hispanic seasonal climate.",
            keywords: ["en cambio", "a diferencia", "cuatro estaciones", "inviernos", "veranos", "mediterraneo", "sierra"],
          },
          {
            point: "States personal weather preference and reason using at least two pillars (estar/hacer/llover).",
            keywords: ["prefiero", "esta despejado", "hace buen tiempo", "hace sol", "pasear", "playa", "turismo"],
          },
          {
            point: "Uses a grammatically accurate Type-1 si clause (Si + Present Indicative → Present/Future).",
            keywords: ["si llueve", "si hace mal tiempo", "visitaremos", "visitare", "iremos", "ire", "voy"],
          },
        ],
        commonError:
          "Writing feminine *la clima tropical* instead of masculine **el clima tropical**, or using Future tense after *si* (*Si lloverá…*).",
      },
      {
        id: "home-and-abroad-p4-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "regions-and-towns",
        marks: 5,
        question:
          "Edexcel Paper 2 Q7 Extended Writing — Letter to the Town Hall (120–145 words in **Spanish**).\nWrite a formal letter to *el ayuntamiento* about tourism in your town or city. Address all five elements in **Spanish**:\n- describe your city's geographical location (**estar situada / encontrarse**) and inherent character (**ser**)\n- explain two ways tourism benefits local residents and businesses\n- explain two problems caused by mass tourism (e.g. rising rent, crowded streets, litter, noise)\n- make TWO policy proposals using WEIRDO **Present Subjunctive** triggers (**es imprescindible que**, **recomiendo que**, **es necesario que**)\n- predict the future outcome using a Type-1 **si** clause",
        hints: [
          "Pair **Mi ciudad está situada en… y es…** with balanced discourse markers (*Por un lado… sin embargo…*).",
          "Use Grade-9 subjunctive verbs: *Es imprescindible que el ayuntamiento **proteja** el casco antiguo y **limite** los pisos turísticos, y recomiendo que **construya** más carriles bici.*",
          "Close with a Type-1 warning/promise: *Si el ayuntamiento actúa pronto, nuestra ciudad será más sostenible.*",
        ],
        modelAnswer:
          "Estimado alcalde: Le escribo sobre el turismo en nuestra ciudad, que está situada en la costa sur y es histórica, animada y muy segura. Por un lado, los visitantes internacionales aportan ingresos esenciales, crean empleo en hoteles y restaurantes y financian la conservación de nuestros monumentos. Sin embargo, el turismo masivo encarece muchísimo el alquiler en el casco antiguo, genera demasiado ruido nocturno y deja mucha basura en las plazas peatonales. Por eso, es imprescindible que el ayuntamiento limite los pisos turísticos y proteja los barrios tradicionales; además, recomiendo que construya más carriles bici y mejore el transporte público. Si el gobierno local toma estas medidas hoy, los jóvenes podrán seguir viviendo aquí y la ciudad conservará su identidad. Le saluda atentamente, un vecino preocupado.",
        markScheme: [
          {
            point: "Accurately pairs estar/encontrarse (location) with ser (inherent character) for the town/city.",
            keywords: ["esta situad", "se encuentra", "costa", "norte", "sur", "este", "oeste", "es historic", "es modern", "es animad"],
          },
          {
            point: "Explains two concrete economic or cultural benefits of tourism.",
            keywords: ["ingresos", "empleo", "economia", "restaurantes", "hoteles", "monumentos", "cultura"],
          },
          {
            point: "Explains two problems caused by mass tourism (rent, noise, litter, crowds, tourist flats).",
            keywords: ["alquiler", "ruido", "basura", "pisos turisticos", "llenas", "contaminacion", "masivo"],
          },
          {
            point: "Uses WEIRDO triggers with accurate Present Subjunctive verbs (limite, proteja, construya, mejore, haya).",
            keywords: ["es imprescindible que", "recomiendo que", "es necesario que", "limite", "proteja", "construya", "mejore", "haya"],
          },
          {
            point: "Concludes with a Type-1 si clause (Si + Present Indicative → Simple Future).",
            keywords: ["si el gobierno", "si el ayuntamiento", "podran", "conservara", "sera", "perderan", "mejorara"],
          },
        ],
        commonError:
          "Using Indicative after *es imprescindible que* (*protege / construye*), misspelling *protega* instead of **proteja**, or putting Future after *si*.",
      },
      {
        id: "home-and-abroad-p4-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "holidays-and-accommodation",
        marks: 5,
        question:
          "Edexcel Paper 2 Q7 Extended Writing — Past Reality vs Dream Hispanic Holiday (130–150 words in **Spanish**).\nWrite an article for an international student website contrasting a recent trip with your dream Hispanic journey. Address all five elements in **Spanish**:\n- where you went on holiday last year, how you got there, and where you stayed (**ir de vacaciones**, **alojarse / quedarse**)\n- one minor setback (hotel or weather) and how you resolved it (Imperfect + Preterite)\n- what you normally like doing on holiday today (Present tense)\n- your dream future Hispanic trip using a Grade-9 Type-2 **si** clause (**Si tuviera / pudiera… viajaría / me alojaría…**)\n- a future time clause (**cuando / en cuanto + Present Subjunctive**) OR a purpose clause (**para que + Present Subjunctive**)",
        hints: [
          "Past: *El año pasado fui de vacaciones a Cádiz en tren y me alojé en una pensión…*",
          "Dream trip: *Si tuviera más tiempo y ahorros, viajaría a Perú y me alojaría en un hotel histórico…*",
          "Subjunctive upgrade: *En cuanto ahorre suficiente dinero, compraré el billete* OR *…para que mi hermana pueda conocer Latinoamérica.*",
        ],
        modelAnswer:
          "El año pasado fui de vacaciones a Mallorca en avión con mis padres y nos alojamos en una pensión familiar cerca del mar. Aunque el paisaje era precioso, la primera noche el aire acondicionado no funcionaba y hacía mucho calor, así que me quejé en recepción y nos cambiaron a una habitación más fresca. Hoy en día, cuando viajo en verano, suelo hacer turismo por la mañana, sacar muchas fotos y tomar el sol por la tarde porque me permite relajarme y ampliar horizontes. Sin embargo, si tuviera suficientes ahorros el próximo año, viajaría por Argentina y Perú y me alojaría en hoteles rurales con encanto porque me fascinan los paisajes andinos. En cuanto termine mis exámenes de IGCSE, empezaré a ahorrar para que toda mi familia pueda hacer ese viaje inolvidable.",
        markScheme: [
          {
            point: "Narrates past holiday accurately with ir de vacaciones, article-free transport, and reflexive alojarse/quedarse.",
            keywords: ["fui de vacaciones", "fuimos de vacaciones", "en avion", "en tren", "en autocar", "nos alojamos", "me aloje", "me quede"],
          },
          {
            point: "Combines Imperfect background fault/weather with a Preterite resolution.",
            keywords: ["no funcionaba", "estaba", "no habia", "hacia mucho calor", "llovia", "me queje", "cambiaron", "dieron", "decidimos"],
          },
          {
            point: "Describes current holiday habits and opinions in the Present tense.",
            keywords: ["suelo", "hacer turismo", "sacar", "tomar el sol", "ampliar horizontes", "hoy en dia", "me encanta"],
          },
          {
            point: "Deploys a Grade-9 Type-2 si clause (Si + Imperfect Subjunctive → Conditional).",
            keywords: ["si tuviera", "si pudiera", "viajaria", "me alojaria", "iria", "visitaria"],
          },
          {
            point: "Includes an accurate Present Subjunctive after en cuanto / cuando (future) or para que.",
            keywords: ["en cuanto termine", "cuando termine", "en cuanto llegue", "para que", "pueda", "puedan", "conozca"],
          },
        ],
        commonError:
          "Writing *fui en vacaciones*, putting Conditional after *si* (*Si tendría…*), or using Future Indicative after *en cuanto* (*En cuanto terminaré…*).",
      },
      {
        id: "home-and-abroad-p4-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "festivals-and-customs",
        marks: 6,
        question:
          "Grade-9 Cultural Synthesis Essay — Comparing *Las Fallas* and *Semana Santa* (130–155 words in **Spanish**).\nWrite an article for your school's languages journal comparing **Las Fallas** (Valencia) and **Semana Santa** (Seville/Málaga). Include all six elements in **Spanish**:\n- when and where BOTH festivals are celebrated using accurate passive **se**\n- a clear contrast between their signature customs and atmosphere\n- a past experience of attending one of them (using **asistí a** + Imperfect/Preterite)\n- a balanced evaluation weighing benefits and drawbacks of major street festivals\n- a future wish or recommendation using **ojalá** or **para que** + Present Subjunctive\n- a Grade-9 evaluative clincher (**lo que más me impresionó fue…** or **valió la pena**)",
        hints: [
          "Watch singular vs plural passive *se*: **Las Fallas se celebran en marzo en Valencia**, **se queman estatuas**, whereas **la Semana Santa se celebra en marzo o abril** and **se organizan procesiones**.",
          "Contrast loud gunpowder fireworks/bonfires (*fuegos artificiales, hogueras*) with solemn drums and religious floats (*procesiones solemnes, tambores*).",
          "Include **asistí a**, **por un lado… sin embargo…**, **ojalá / para que + Subjunctive**, and **lo que más me impresionó fue… / valió la pena**.",
        ],
        modelAnswer:
          "En España dos fiestas primaverales muestran caras muy distintas de la cultura hispana. Las Fallas se celebran en marzo en Valencia, donde se construyen enormes estatuas satíricas, se tiran fuegos artificiales ruidosos y el día diecinueve se queman los monumentos en hogueras. En cambio, la Semana Santa se celebra en marzo o abril en Sevilla y Málaga, donde se organizan procesiones solemnes con música de tambores y trajes tradicionales. Hace dos años asistí a Las Fallas con mi familia; el ambiente era eléctrico y lo que más me impresionó fue ver cómo ardían las esculturas en pocos minutos. Por un lado, estas costumbres generan turismo y orgullo cultural; sin embargo, producen mucha basura y ruido nocturno. ¡Ojalá más jóvenes viajen a España para que puedan conocer ambas tradiciones! Sin duda, mi viaje valió la pena.",
        markScheme: [
          {
            point: "Uses accurate passive se agreement for both plural Las Fallas (se celebran) and singular Semana Santa (se celebra) with dates/cities.",
            keywords: ["se celebran", "se celebra", "valencia", "sevilla", "malaga", "marzo", "abril"],
          },
          {
            point: "Contrasts signature customs of both festivals (statues/fireworks/bonfires vs solemn processions/drums).",
            keywords: ["estatuas", "monumentos", "queman", "fuegos artificiales", "hogueras", "procesiones", "tambores", "solemnes"],
          },
          {
            point: "Narrates a past attendance using asistí a + Imperfect/Preterite narrative.",
            keywords: ["asisti a", "asistimos a", "el ambiente era", "vi", "vimos", "ardian"],
          },
          {
            point: "Balances pros and cons of mass festivals with clear discourse markers.",
            keywords: ["por un lado", "sin embargo", "turismo", "empleo", "basura", "ruido"],
          },
          {
            point: "Deploys ojalá or para que with accurate Present Subjunctive.",
            keywords: ["ojala", "para que", "viajen", "puedan", "conozcan", "disfruten", "mantengan"],
          },
          {
            point: "Uses a Grade-9 evaluative clincher (lo que más me impresionó fue / valió la pena).",
            keywords: ["lo que mas me impresiono fue", "lo que mas me gusto fue", "valio la pena", "merece la pena"],
          },
        ],
        commonError:
          "Mismatching plural *Las Fallas* with singular *se celebra*, forgetting **a** after *asistí*, or slipping back into Indicative after *ojalá / para que*.",
      },
    ],
  },
];
