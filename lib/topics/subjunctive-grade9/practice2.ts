import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  {
    id: "subjunctive-grade9-p3",
    title: "Written Paper 3 — Guided Translation, Error Diagnosis & Short Writing",
    questions: [
      {
        id: "subjunctive-grade9-p3-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "forming-present-subjunctive",
        marks: 3,
        question:
          "**Guided Translation (Present Subjunctive & DISHES):** Translate these three sentences into accurate **Spanish**:\n1. I hope that you (*tú*) have a great trip. (*tener*)\n2. It is important that we arrive on time. (*llegar*)\n3. I doubt that he knows the answer. (*saber*)",
        hints: [
          "Sentence 1: Build *tener* from present *yo* (**tengo**) → **tengas** after *espero que*.",
          "Sentences 2 & 3: Remember the *-gar → -gu* shift on *llegar* (**lleguemos**) and the DISHES stem **sep-** for *saber* (**sepa**).",
        ],
        modelAnswer:
          "1. Espero que tengas un gran viaje.\n2. Es importante que lleguemos a tiempo.\n3. Dudo que sepa la respuesta.",
        markScheme: [
          {
            point: "Uses espero que + accurate present subjunctive tengas (from yo tengo) with un gran viaje / un buen viaje.",
            keywords: ["espero que tengas", "tengas un buen viaje", "tengas un gran viaje"],
          },
          {
            point: "Uses es importante que + lleguemos (applying -gar → -gu spelling shift) + a tiempo.",
            keywords: ["lleguemos", "es importante que lleguemos", "a tiempo"],
          },
          {
            point: "Uses dudo que + DISHES present subjunctive sepa + la respuesta.",
            keywords: ["dudo que sepa", "dudo que él sepa", "sepa la respuesta"],
          },
        ],
        commonError:
          "Writing *tienes* or *tenas* instead of **tengas**, forgetting the *u* in *llegemos* instead of **lleguemos**, or writing indicative *sabe* instead of DISHES **sepa**.",
      },
      {
        id: "subjunctive-grade9-p3-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "weirdo-and-impersonal",
        marks: 3,
        question:
          "**Guided Translation (Certainty vs Doubt & Same-Subject Rule):** Translate these three sentences into **Spanish**:\n1. I believe that recycling is essential.\n2. I do not think that the exam is difficult.\n3. I prefer to study in the library.",
        hints: [
          "Sentence 1 vs 2: Affirmative **creo que** takes the **indicative** (*es*), whereas negated **no pienso que / no creo que** flips to the **subjunctive** (*sea*)!",
          "Sentence 3: Both actions have the exact same subject (*yo*) — drop *que* and use **preferir + infinitive**.",
        ],
        modelAnswer:
          "1. Creo que reciclar es imprescindible.\n2. No pienso que el examen sea difícil.\n3. Prefiero estudiar en la biblioteca.",
        markScheme: [
          {
            point: "Uses affirmative creo que / pienso que + present indicative es (certainty = indicative).",
            keywords: ["creo que reciclar es", "creo que el reciclaje es", "pienso que reciclar es", "es imprescindible", "es esencial"],
          },
          {
            point: "Uses negated no pienso que / no creo que + DISHES present subjunctive sea + difícil.",
            keywords: ["no pienso que", "no creo que", "sea difícil", "sea dificil"],
          },
          {
            point: "Uses same-subject prefiero + infinitive estudiar (NO que!) + en la biblioteca.",
            keywords: ["prefiero estudiar", "en la biblioteca"],
          },
        ],
        commonError:
          "Putting the subjunctive after affirmative *creo que* (*creo que sea* ❌), leaving indicative *es* after *no pienso que* (*no pienso que es* ❌), or writing *prefiero que estudio* instead of **prefiero estudiar**.",
      },
      {
        id: "subjunctive-grade9-p3-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "cuando-and-time-clauses",
        marks: 4,
        question:
          "**Guided Translation (Future *Cuando* & ESCAPA Conjunctions):** Translate these four sentences into accurate **Spanish**:\n1. When I finish university, I will work abroad.\n2. I am saving money so that my sister can visit Madrid.\n3. We will leave before the rain starts.\n4. Take (*tú*) an umbrella in case it rains.",
        hints: [
          "Sentence 1: Future *cuando* takes the **present subjunctive** (*termine / acabe*), while the main clause takes the **simple future** (*trabajaré*).",
          "Sentences 2–4: **Para que**, **antes de que**, and **en caso de que** all belong to ESCAPA and ALWAYS trigger the present subjunctive (*pueda*, *empiece*, *llueva*).",
        ],
        modelAnswer:
          "1. Cuando termine la universidad, trabajaré en el extranjero.\n2. Ahorro dinero para que mi hermana pueda visitar Madrid.\n3. Saldremos antes de que empiece la lluvia.\n4. Lleva un paraguas en caso de que llueva.",
        markScheme: [
          {
            point: "Uses future cuando + present subjunctive (termine / acabe) paired with simple future trabajaré + en el extranjero.",
            keywords: ["cuando termine", "cuando acabe", "trabajaré", "extranjero"],
          },
          {
            point: "Uses para que / a fin de que + new subject + present subjunctive pueda (poder).",
            keywords: ["para que mi hermana pueda", "a fin de que mi hermana pueda", "para que", "pueda visitar"],
          },
          {
            point: "Uses future saldremos / nos iremos + antes de que + present subjunctive empiece / comience (z→c shift).",
            keywords: ["antes de que empiece", "antes de que comience", "saldremos"],
          },
          {
            point: "Uses imperative lleva / coge + en caso de que + present subjunctive llueva.",
            keywords: ["en caso de que llueva", "paraguas"],
          },
        ],
        commonError:
          "Writing future tense after *cuando* (*cuando terminaré* ❌), leaving indicative *puede / empieza / llueve* after ESCAPA conjunctions, or omitting the *z→c* shift in *empiece*.",
      },
      {
        id: "subjunctive-grade9-p3-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "si-clauses-and-imperfect-subj",
        marks: 4,
        question:
          "**Guided Translation (Type 1 vs Type 2 *Si* Clauses & *Como si*):** Translate these four sentences into accurate **Spanish**:\n1. If it is sunny tomorrow, we will go to the beach.\n2. If I had more free time, I would learn Italian.\n3. If there were fewer cars, the city would be quieter.\n4. He talks as if he knew everything.",
        hints: [
          "Sentence 1 is a Type 1 **likely** condition → **Si + Present Indicative** (*hace sol*), + Future (*iremos*).",
          "Sentences 2 & 3 are Type 2 **hypothetical** conditions → **Si + Imperfect Subjunctive** (*tuviera*, *hubiera*), + Conditional (*aprendería*, *sería*). Sentence 4 uses **como si + Imperfect Subjunctive** (*supiera*).",
        ],
        modelAnswer:
          "1. Si hace sol mañana, iremos a la playa.\n2. Si tuviera más tiempo libre, aprendería italiano.\n3. Si hubiera menos coches, la ciudad sería más tranquila.\n4. Habla como si supiera todo.",
        markScheme: [
          {
            point: "Uses Type 1 Si + present indicative hace sol (NEVER haga!) paired with future iremos a la playa.",
            keywords: ["si hace sol", "iremos a la playa"],
          },
          {
            point: "Uses Type 2 Si + imperfect subjunctive tuviera/tuviese paired with conditional aprendería.",
            keywords: ["si tuviera", "si tuviese", "aprendería"],
          },
          {
            point: "Uses impersonal imperfect subjunctive si hubiera/hubiese menos coches paired with conditional sería más tranquila.",
            keywords: ["si hubiera menos coches", "si hubiese menos coches", "sería más tranquila"],
          },
          {
            point: "Uses habla como si + imperfect subjunctive supiera/supiese (from ellos supieron) + todo.",
            keywords: ["como si supiera", "como si supiese", "como si lo supiera", "como si lo supiese"],
          },
        ],
        commonError:
          "Writing present subjunctive *si haga sol* in Type 1, or writing conditional *si tendría / si habría* after *si* in Type 2.",
      },
      {
        id: "subjunctive-grade9-p3-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "pronouns-por-para-ser-estar",
        marks: 4,
        question:
          "**Guided Translation (*Por vs Para* & Zero-Preposition Verbs):** Translate these four sentences into accurate **Spanish**:\n1. Thank you very much for your help.\n2. This project is for Monday, and I am studying in order to pass.\n3. I paid thirty euros for the train ticket.\n4. I am waiting for the bus and looking for my phone.",
        hints: [
          "Check backward cause/exchange (**por**: *gracias por*, *treinta euros por*) vs forward deadline/purpose (**para**: *para el lunes*, *para aprobar*).",
          "In sentence 4, both **esperar** and **buscar** take NO preposition before the noun!",
        ],
        modelAnswer:
          "1. Muchas gracias por tu ayuda.\n2. Este proyecto es para el lunes, y estudio para aprobar.\n3. Pagué treinta euros por el billete de tren.\n4. Espero el autobús y busco mi móvil.",
        markScheme: [
          {
            point: "Uses gracias por (backward cause of gratitude) + tu ayuda / su ayuda.",
            keywords: ["gracias por tu ayuda", "gracias por su ayuda", "gracias por la ayuda"],
          },
          {
            point: "Uses para for BOTH the deadline (para el lunes) and forward purpose (para aprobar).",
            keywords: ["para el lunes", "para aprobar"],
          },
          {
            point: "Uses accurate yo preterite pagué (-gar→-gué) + por for money exchange (treinta euros por el billete).",
            keywords: ["pagué treinta euros por", "pagué 30 euros por", "euros por el billete"],
          },
          {
            point: "Uses zero-preposition esperar el autobús (or estoy esperando el autobús) AND buscar mi móvil (no por/para!).",
            keywords: ["espero el autobús", "esperando el autobús", "busco mi móvil", "buscando mi móvil", "busco mi teléfono"],
          },
        ],
        commonError:
          "Writing *gracias para*, translating 'for thirty euros' with *para*, or inserting English 'for' (*espero por el autobús*, *busco para mi móvil*).",
      },
      {
        id: "subjunctive-grade9-p3-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "pronouns-por-para-ser-estar",
        marks: 4,
        question:
          "**Grammar Manipulation (Double Object Pronouns & Commands):** Write the accurate **Spanish** expression for each of the four prompts below:\n1. Replace *el regalo* and *a mi padre*: *Compré el regalo y _______ _______ di.* ('I gave it to him.')\n2. Replace *las postales* and *a mis amigos*: *Escribí las postales y _______ _______ envié.* ('I sent them to them.')\n3. Attach BOTH pronouns (*a ti* + *las entradas*) to the infinitive in *Voy a comprar* ('I am going to buy them for you' — watch the accent!).\n4. Negative *tú* command of *decir*: *'Don't tell it (la verdad) to me!'*",
        hints: [
          "In 1 & 2, apply ID order and the Double-L rule (*le/les → se* before *lo/la/los/las*), matching direct pronoun gender/number to the object (*el regalo → lo*, *las postales → las*).",
          "In 3, attach *te + las* directly to *comprar* and add the written accent on *á* (**comprártelas**). In 4, place *me la* BEFORE the negative *tú* subjunctive command **digas**!",
        ],
        modelAnswer:
          "1. Se lo di.\n2. Se las envié.\n3. Voy a comprártelas.\n4. ¡No me la digas!",
        markScheme: [
          {
            point: "Mutates le + lo into se lo before finite verb di (se lo di).",
            keywords: ["se lo di", "se lo"],
          },
          {
            point: "Mutates les + las into feminine plural se las before envié (se las envié).",
            keywords: ["se las envié", "se las"],
          },
          {
            point: "Attaches te + las to infinitive comprar with mandatory written accent on á (voy a comprártelas).",
            keywords: ["comprártelas", "voy a comprártelas"],
          },
          {
            point: "Places me la BEFORE negative tú subjunctive command digas (¡No me la digas!).",
            keywords: ["no me la digas", "me la digas"],
          },
        ],
        commonError:
          "Writing *le lo di* / *les las envié*, forgetting the accent on **comprártelas**, or attaching pronouns to a negative command (*¡No dígamela!* ❌).",
      },
      {
        id: "subjunctive-grade9-p3-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "forming-present-subjunctive",
        marks: 4,
        question:
          "**Examiner Proof-Reading Challenge (Paper 2 Accuracy Rescue):**\nEach sentence below contains ONE classic Edexcel IGCSE grammar mistake. Rewrite all **four** sentences in **100% accurate Spanish**:\n1. *❌ Cuando tendré dieciocho años, iré a Sevilla.*\n2. *❌ Si tendría más dinero, compraría una casa cerca del mar.*\n3. *❌ Es aconsejable que nosotros dormimos ocho horas cada noche.*\n4. *❌ Me preocupa mucho que hay demasiada contaminación en la ciudad.*",
        hints: [
          "Check sentence 1 (future *cuando* takes present subjunctive!) and sentence 2 (conditional *si* never takes *-ía*!).",
          "Check sentence 3 (*-ir* stem-changer *dormir* in *nosotros* present subjunctive: *o→u*!) and sentence 4 (emotion WEIRDO trigger + DISHES impersonal *haber*!).",
        ],
        modelAnswer:
          "1. Cuando tenga dieciocho años, iré a Sevilla.\n2. Si tuviera más dinero, compraría una casa cerca del mar.\n3. Es aconsejable que nosotros durmamos ocho horas cada noche.\n4. Me preocupa mucho que haya demasiada contaminación en la ciudad.",
        markScheme: [
          {
            point: "Replaces future tendré with present subjunctive tenga after future cuando.",
            keywords: ["tenga"],
          },
          {
            point: "Replaces conditional tendría with imperfect subjunctive tuviera (or tuviese) after si.",
            keywords: ["tuviera", "tuviese"],
          },
          {
            point: "Replaces indicative dormimos with -ir stem-changing nosotros present subjunctive durmamos.",
            keywords: ["durmamos"],
          },
          {
            point: "Replaces indicative hay with DISHES impersonal present subjunctive haya after me preocupa que.",
            keywords: ["haya"],
          },
        ],
        commonError:
          "Changing *dormimos* to *dormamos* or *duermamos* instead of **durmamos**, or leaving indicative *hay* instead of DISHES **haya** after *me preocupa mucho que*.",
      },
      {
        id: "subjunctive-grade9-p3-q08",
        kind: "written",
        difficulty: "core",
        guideRef: "weirdo-and-impersonal",
        marks: 4,
        question:
          "**Edexcel Paper 2 Q6 Short Writing (Area A — Recommending a Town or City, 55–75 words in Spanish):**\nWrite a short travel-blog post recommending your town or a Spanish city to visitors. You MUST include:\n1. A recommendation using `recomiendo que` or `aconsejo que` + present subjunctive.\n2. An emotion or impersonal WEIRDO trigger (`me alegra que`, `es imprescindible que`, or `ojalá`) + present subjunctive.\n3. Accurate contrast of `estar` (geographical location) AND `ser` (characteristic or event location).\n4. At least one accurate `por` or `para` phrase (e.g. `pasear por`, `para disfrutar`, `por suerte`).",
        hints: [
          "Open by locating the city with **estar** (*Granada está en el sur…*) and describing it or a local festival with **ser** (*es muy animada / el festival es en la plaza*).",
          "Add *Recomiendo que visites…* and *Es imprescindible que pruebes… para disfrutar de la cultura* or *pasear por el centro*.",
        ],
        modelAnswer:
          "Granada está en el sur de España y es una ciudad histórica fascinante. Por suerte, el festival de música es en el centro cada verano. Recomiendo que los turistas visiten la Alhambra temprano para evitar las colas y paseen por el barrio del Albaicín por la tarde. Además, es imprescindible que prueben las tapas locales. ¡Ojalá puedan quedarse al menos tres días!",
        markScheme: [
          {
            point: "Uses a WEIRDO recommendation verb (recomiendo que / aconsejo que / sugiero que) + accurate present subjunctive.",
            keywords: ["recomiendo que", "aconsejo que", "sugiero que"],
          },
          {
            point: "Uses an emotion, impersonal WEIRDO, or ojalá trigger + present subjunctive (es imprescindible que, es importante que, me alegra que, ojalá).",
            keywords: ["es imprescindible que", "es importante que", "es aconsejable que", "me alegra que", "ojalá"],
          },
          {
            point: "Contrasts estar for geographical location (está en) with ser for characteristic or event venue (es una ciudad / es en).",
            keywords: ["está en", "es una", "es muy", "es en"],
          },
          {
            point: "Integrates accurate por/para usage in context (por suerte, para evitar, para disfrutar, por el centro, por la tarde).",
            keywords: ["por suerte", "para evitar", "para disfrutar", "pasear por", "paseen por", "por la tarde", "por el"],
          },
        ],
        commonError:
          "Using *es en el sur* instead of **está en el sur** for city location, or forgetting to conjugate the verb after *recomiendo que* into the subjunctive.",
      },
      {
        id: "subjunctive-grade9-p3-q09",
        kind: "written",
        difficulty: "core",
        guideRef: "cuando-and-time-clauses",
        marks: 4,
        question:
          "**Edexcel Paper 2 Q6 Short Writing (Area B — Future Study & Ambitions, 55–75 words in Spanish):**\nWrite an email to your Spanish pen-friend about your plans after your IGCSEs. You MUST include:\n1. A future time clause with `cuando` or `en cuanto` + present subjunctive + simple future.\n2. A purpose clause with `para que` or `a fin de que` + present subjunctive (different subject).\n3. An ESCAPA condition (`a menos que` or `con tal de que`) + present subjunctive.\n4. A Band-5 discourse connector (`sin embargo`, `por lo tanto`, `además`, or `dado que`).",
        hints: [
          "Open with *Cuando termine mis exámenes, estudiaré…* (future *cuando* + subjunctive + simple future).",
          "Add *…con tal de que saque buenas notas* or *…a menos que cambie de opinión*, plus *para que mis padres estén orgullosos* linked with *sin embargo* or *por lo tanto*.",
        ],
        modelAnswer:
          "¡Hola, Javier! Cuando termine mis exámenes en junio, estudiaré español y economía en el bachillerato. Sin embargo, buscaré también un trabajo de verano a menos que haga un curso intensivo en Valencia. Ahorraré la mitad de mi sueldo para que mi familia y yo podamos viajar juntos; además, mis padres me apoyarán con tal de que saque buenas notas este curso.",
        markScheme: [
          {
            point: "Future time conjunction (cuando / en cuanto / tan pronto como) + present subjunctive paired with simple future verb.",
            keywords: ["cuando termine", "cuando acabe", "en cuanto termine", "cuando tenga", "estudiaré", "iré", "trabajaré", "buscaré"],
          },
          {
            point: "Purpose conjunction para que / a fin de que + new subject + present subjunctive.",
            keywords: ["para que", "a fin de que"],
          },
          {
            point: "ESCAPA condition a menos que / con tal de que + present subjunctive.",
            keywords: ["a menos que", "con tal de que"],
          },
          {
            point: "Includes a high-tariff connector (sin embargo, por lo tanto, además, dado que, no obstante).",
            keywords: ["sin embargo", "por lo tanto", "además", "dado que", "no obstante", "por consiguiente"],
          },
        ],
        commonError:
          "Putting the future tense immediately after *cuando* (*cuando terminaré* ❌) or keeping the indicative after *a menos que / con tal de que*.",
      },
      {
        id: "subjunctive-grade9-p3-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "si-clauses-and-imperfect-subj",
        marks: 5,
        question:
          "**Edexcel Paper 2 Q6/Q7 Bridge (Area C — Changing Teenage Daily Life, 65–85 words in Spanish):**\nWrite a short magazine article explaining how you would improve teenage life today. You MUST include:\n1. A Type 2 hypothetical `si` clause (`Si tuviera…` / `Si fuera…` / `Si pudiera…`) + conditional.\n2. A second conditional verb expanding your idea.\n3. A wistful `¡Ojalá + imperfect subjunctive!` OR `como si + imperfect subjunctive`.\n4. A negated opinion (`no creo que` / `no pienso que`) + present subjunctive.\n5. One Grade-9 idiom or high-tariff connector (`por desgracia`, `no obstante`, `vale la pena`, `pase lo que pase`).",
        hints: [
          "Start with a negated opinion (*No creo que los jóvenes tengan suficiente tiempo libre*) and link with *por desgracia* or *no obstante*.",
          "Build your hypothetical reform with *Si pudiera cambiar nuestro horario, reduciría… y añadiría…*, and close with *¡Ojalá hubiera más espacios deportivos!*.",
        ],
        modelAnswer:
          "Hoy en día, por desgracia, muchos adultos hablan como si los adolescentes no tuvieran responsabilidades. No obstante, yo no creo que nuestra generación sea perezosa: al contrario, sufrimos mucha presión académica. Si pudiera cambiar la rutina diaria, empezaría las clases a las diez y ofrecería actividades artísticas gratuitas por la tarde. ¡Ojalá hubiera más equilibrio entre los estudios y el descanso, porque vale la pena cuidar la salud mental!",
        markScheme: [
          {
            point: "Type 2 hypothetical si + imperfect subjunctive paired accurately with a conditional verb.",
            keywords: ["si pudiera", "si pudiese", "si fuera", "si fuese", "si tuviera", "si tuviese", "si hubiera"],
          },
          {
            point: "Uses at least two conditional verbs to develop the hypothetical scenario (e.g. empezaría, ofrecería, cambiaría, reduciría, daría).",
            keywords: ["empezaría", "ofrecería", "cambiaría", "reduciría", "daría", "añadiría", "crearía", "tendría", "haría"],
          },
          {
            point: "Uses wistful ¡Ojalá + imperfect subjunctive! OR como si + imperfect subjunctive accurately.",
            keywords: ["ojalá hubiera", "ojalá hubiese", "ojalá pudiera", "ojalá tuviéramos", "como si", "no tuvieran", "fuera"],
          },
          {
            point: "Includes a negated opinion (no creo que / no pienso que / no me parece que) + present subjunctive.",
            keywords: ["no creo que", "no pienso que", "no me parece que", "dudo que"],
          },
          {
            point: "Deploys a high-tariff connector or idiom (por desgracia, no obstante, sin embargo, vale la pena, pase lo que pase).",
            keywords: ["por desgracia", "no obstante", "sin embargo", "vale la pena", "pase lo que pase"],
          },
        ],
        commonError:
          "Using conditional inside the *si* clause (*si podría* ❌), or using present indicative after *ojalá* or *como si*.",
      },
    ],
  },
  {
    id: "subjunctive-grade9-p4",
    title: "Written Paper 4 — Extended Writing (Paper 2 Q7), Transactional Situations & Paper 3 Speaking",
    questions: [
      {
        id: "subjunctive-grade9-p4-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "pronouns-por-para-ser-estar",
        marks: 3,
        question:
          "**Confusable Verb Precision (*Saber vs Conocer* & *Pedir vs Preguntar*):** Translate these three sentences into **Spanish**:\n1. My sister knows how to play the piano very well.\n2. Do you (*tú*) know my cousin Sofía? She knows Barcelona well.\n3. I asked the waiter for water and asked what time the restaurant closed.",
        hints: [
          "Sentence 1: 'Know how to + verb' is **saber + infinitive** directly — drop *cómo*!",
          "Sentence 2: Use **conocer** for both people (WITH personal *a*!) and cities (WITHOUT personal *a*!). Sentence 3: contrast **pedir** (requesting water) with **preguntar** (asking a question).",
        ],
        modelAnswer:
          "1. Mi hermana sabe tocar el piano muy bien.\n2. ¿Conoces a mi prima Sofía? Ella conoce bien Barcelona.\n3. Pedí agua al camarero y pregunté a qué hora cerraba el restaurante.",
        markScheme: [
          {
            point: "Uses saber + infinitive (sabe tocar el piano) with NO cómo.",
            keywords: ["sabe tocar el piano", "sabe tocar"],
          },
          {
            point: "Uses conocer WITH personal a for a person (¿Conoces a mi prima…?) and WITHOUT personal a for a city (conoce bien Barcelona / conoce Barcelona).",
            keywords: ["conoces a mi prima", "conoce bien barcelona", "conoce barcelona"],
          },
          {
            point: "Contrasts pedir (pedí agua) for requesting an item with preguntar (pregunté a qué hora) for asking a question.",
            keywords: ["pedí agua", "le pedí agua", "pregunté a qué hora"],
          },
        ],
        commonError:
          "Writing *sabe cómo tocar* (anglicism), omitting personal *a* before *mi prima*, adding personal *a* before *Barcelona*, or swapping *pedir* and *preguntar*.",
      },
      {
        id: "subjunctive-grade9-p4-q02",
        kind: "written",
        difficulty: "core",
        guideRef: "forming-present-subjunctive",
        marks: 4,
        question:
          "**Paper 2 Q8 *Nosotros* Subjunctive Master Drill:** Write four complete **Spanish** sentences completing each prompt with the accurate *nosotros* **present subjunctive**:\n1. *Es mejor que nosotros* + **empezar** (the revision early).\n2. *Es necesario que nosotros* + **jugar** (more sport outdoors).\n3. *Es lógico que nosotros* + **preferir** (healthy food).\n4. *Dudo que nosotros* + **estar** (tired after the holiday).",
        hints: [
          "Sentences 1 & 2 (*-ar* boot + spelling shift): DROP the boot diphthong in *nosotros*, but KEEP **z → c** (*empecemos*) and **g → gu** (*juguemos*)!",
          "Sentence 3 (*-ir* stem-changer): KEEP the reduced single-vowel shift **e → i** (*prefiramos*)! Sentence 4 (DISHES *estar*): NO written accent on *nosotros* (**estemos**)!",
        ],
        modelAnswer:
          "1. Es mejor que nosotros empecemos el repaso temprano.\n2. Es necesario que nosotros juguemos más deporte al aire libre.\n3. Es lógico que nosotros prefiramos la comida sana.\n4. Dudo que nosotros estemos cansados después de las vacaciones.",
        markScheme: [
          {
            point: "Forms empecemos accurately (drops e→ie boot change in nosotros, keeps z→c before -emos).",
            keywords: ["empecemos"],
          },
          {
            point: "Forms juguemos accurately (drops u→ue boot change in nosotros, keeps g→gu before -emos).",
            keywords: ["juguemos"],
          },
          {
            point: "Forms prefiramos accurately (applies -ir stem-changer e→i shift in nosotros).",
            keywords: ["prefiramos"],
          },
          {
            point: "Forms estemos accurately with NO written accent on the penultimate syllable.",
            keywords: ["estemos"],
          },
        ],
        commonError:
          "Writing *empiecemos / jueguemos* (dragging boot vowels into *nosotros*), writing *preferamos* instead of **prefiramos**, or adding a false accent (*estémos* ❌).",
      },
      {
        id: "subjunctive-grade9-p4-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "weirdo-and-impersonal",
        marks: 4,
        question:
          "**Transactional Speaking Practice (Area A — Hotel Reception in Granada):**\nYou are checking into a hotel in Granada. Write four polite sentences in **Spanish** (formal *usted* register) covering:\n1. Politely stating you would like (`quisiera`) a quiet double room for three nights.\n2. Asking whether they know (`saber`) where tonight's concert takes place (`ser` for events!).\n3. Requesting (`le pido que` / `espero que`) that they give (`dar` — DISHES with accent!) you a city map.\n4. Thanking them warmly for their help (`gracias por`).",
        hints: [
          "Prompt 1 & 2: Use polite **quisiera** + *para tres noches* (or *por tres noches* — duration), and **¿Sabe usted dónde es el concierto?** (*ser* for event venue!).",
          "Prompt 3 & 4: Remember the mandatory accent on DISHES **dé** (*me dé un plano de la ciudad*) and backward-cause **gracias por su ayuda**!",
        ],
        modelAnswer:
          "1. Buenas tardes, quisiera reservar una habitación doble tranquila por tres noches.\n2. Disculpe, ¿sabe usted dónde es el concierto de esta noche?\n3. Le pido por favor que me dé un plano de la ciudad.\n4. Muchas gracias por su ayuda y amabilidad.",
        markScheme: [
          {
            point: "Uses polite imperfect subjunctive quisiera to request a quiet double room for three nights.",
            keywords: ["quisiera", "habitación doble", "tres noches"],
          },
          {
            point: "Uses saber (sabe usted) for factual info AND ser (es el concierto) for the location of an event.",
            keywords: ["sabe usted", "sabe dónde es", "dónde es el concierto"],
          },
          {
            point: "Uses a WEIRDO request/wish trigger + accented DISHES present subjunctive dé (me dé) + un plano / un mapa.",
            keywords: ["me dé", "plano", "mapa"],
          },
          {
            point: "Uses gracias por (NEVER para!) with formal possessive su ayuda.",
            keywords: ["gracias por su ayuda", "gracias por"],
          },
        ],
        commonError:
          "Writing *dónde está el concierto* instead of **es** (events take *ser*!), forgetting the accent on **dé**, or saying *gracias para su ayuda*.",
      },
      {
        id: "subjunctive-grade9-p4-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "cuando-and-time-clauses",
        marks: 4,
        question:
          "**Contrastive Mood Mastery (*Aunque* & *Cuando*):**\nDemonstrate that you control mood switches in **Spanish** by writing **four** original Spanish sentences (1 mark each):\n1. **Aunque + Indicative** ('although' — stating a known present fact).\n2. **Aunque + Present Subjunctive** ('even if' — an uncertain future condition + future main verb).\n3. **Cuando + Present Indicative** (a habitual present routine).\n4. **Cuando + Present Subjunctive** + simple future (an unrealised future plan).",
        hints: [
          "For 1 & 2, compare *Aunque llueve hoy, salgo a correr* (fact) with *Aunque llueva mañana, saldré a correr* (hypothetical 'even if').",
          "For 3 & 4, compare *Todos los días, cuando llego a casa, meriendo* (habit) with *Cuando termine el colegio, iré a la universidad* (future plan).",
        ],
        modelAnswer:
          "1. Aunque hace frío hoy, voy al instituto en bicicleta.\n2. Aunque haga frío mañana, iremos a la montaña.\n3. Todos los días, cuando vuelvo del colegio, paseo a mi perro.\n4. Cuando vaya a la universidad, compartiré piso con mis amigos.",
        markScheme: [
          {
            point: "Sentence 1: Aunque + present indicative for a known present fact (e.g. aunque hace frío / aunque llueve / aunque tengo deberes).",
            keywords: ["aunque hace", "aunque llueve", "aunque tengo", "aunque es", "aunque estoy"],
          },
          {
            point: "Sentence 2: Aunque + present subjunctive paired with a future/near-future verb for uncertain 'even if' (e.g. aunque haga / aunque llueva / aunque sea).",
            keywords: ["aunque haga", "aunque llueva", "aunque sea", "aunque tenga", "aunque cueste"],
          },
          {
            point: "Sentence 3: Cuando + present indicative describing a regular present routine (e.g. todos los días / siempre + present indicative).",
            keywords: ["cuando vuelvo", "cuando llego", "cuando salgo", "cuando tengo", "cuando termino", "todos los días", "siempre"],
          },
          {
            point: "Sentence 4: Cuando + present subjunctive paired with simple future for a pending future event (e.g. cuando vaya / cuando termine / cuando sea + future).",
            keywords: ["cuando vaya", "cuando termine", "cuando sea", "cuando tenga", "cuando acabe"],
          },
        ],
        commonError:
          "Using the same mood in both *aunque* sentences, or slipping a future verb (*cuando iré*) into sentence 4.",
      },
      {
        id: "subjunctive-grade9-p4-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "pronouns-por-para-ser-estar",
        marks: 4,
        question:
          "**Reading & Grade-9 Grammar Inference (Area E — Sport & Nutrition Forum):**\nRead Diego's post carefully and answer the four questions below in **English**:\n\n> *«Para mí, desayunar bien es vital antes de entrenar. Por desgracia, muchos compañeros salen de casa sin comer nada. Aunque el entrenador está por aumentar las sesiones a cinco por semana, yo no creo que sea sano si dormimos menos. En cuanto reciba el nuevo plan de dieta, se lo pasaré a mi equipo para que todos mejoremos nuestro rendimiento.»* — **Diego**\n\n1. What does Diego say is vital before training, and what do many teammates unfortunately do?\n2. What is the coach in favour of doing (*está por*)?\n3. Why does Diego disagree with that plan?\n4. What will Diego do as soon as he receives the new diet plan, and for what purpose?",
        hints: [
          "Watch the subtle structures: *sin comer nada* = 'without eating anything'; **está por aumentar** = 'is in favour of increasing' (NOT 'about to'!).",
          "Decode **no creo que sea sano si dormimos menos**, **en cuanto reciba… se lo pasaré** ('I will pass it to them'), and **para que todos mejoremos nuestro rendimiento** ('so that we all improve our performance').",
        ],
        modelAnswer:
          "1. He says having a good breakfast is vital before training, whereas unfortunately many teammates leave home without eating anything.\n2. The coach is in favour of increasing training sessions to five times per week.\n3. He does not think it is healthy if they get less sleep.\n4. As soon as he receives the new diet plan, he will pass/send it on to his team so that they can all improve their performance.",
        markScheme: [
          {
            point: "Identifies eating a good breakfast as vital before training AND teammates leaving home without eating anything.",
            keywords: ["breakfast", "without eating"],
          },
          {
            point: "Accurately translates está por as being in favour of increasing sessions to five per week.",
            keywords: ["in favour", "favor", "five", "increasing", "increase"],
          },
          {
            point: "Identifies that Diego does not think it is healthy if they sleep less.",
            keywords: ["healthy", "sleep less", "less sleep"],
          },
          {
            point: "States he will pass/share the diet plan with his team so that they all improve their performance.",
            keywords: ["team", "performance", "improve"],
          },
        ],
        commonError:
          "Confusing *está por* ('in favour of') with *está para* ('about to'), or misreading future *en cuanto reciba… se lo pasaré* as if Diego has already sent the plan.",
      },
      {
        id: "subjunctive-grade9-p4-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "si-clauses-and-imperfect-subj",
        marks: 4,
        question:
          "**Edexcel Paper 3 Speaking Follow-Up (Area B — School Reform, 50–70 words in Spanish):**\nThe examiner asks you: *«Si fueras el director o la directora de tu colegio, ¿qué cambiarías y por qué?»*\nWrite a fluent Grade-9 response in **Spanish** covering all four points:\n1. Echo the examiner's hypothetical frame (`Si fuera el director / la directora…`) + conditional verb.\n2. Add a second Type 2 hypothetical clause (`si hubiera` / `si tuviéramos`) + conditional verb.\n3. Include a purpose clause (`para que` + present subjunctive).\n4. Justify one opinion using a Band-5 causal connector (`dado que`, `ya que`, or `puesto que`).",
        hints: [
          "Echo the examiner directly: *Si fuera la directora de mi colegio, quitaría los deberes los fines de semana…*.",
          "Add *Además, si tuviéramos más laboratorios modernos, los alumnos aprenderían más, dado que la práctica es esencial para que comprendan las ciencias.*.",
        ],
        modelAnswer:
          "Si yo fuera el director de mi colegio, reduciría la jornada escolar y eliminaría los deberes los viernes, dado que los estudiantes necesitan descansar. Además, si tuviéramos un presupuesto más alto, construiría pistas deportivas cubiertas. Por eso, pido al ayuntamiento más fondos para que todos practiquen ejercicio incluso en invierno. Así mejoraríamos tanto los resultados académicos como el bienestar.",
        markScheme: [
          {
            point: "Echoes Si (yo) fuera/fuese el director/la directora + accurate conditional verb (e.g. reduciría, cambiaría, quitaría, prohibiría, permitiría).",
            keywords: ["si fuera", "si yo fuera", "si fuese", "reduciría", "cambiaría", "quitaría", "eliminaría", "permitiría"],
          },
          {
            point: "Includes a second Type 2 si + imperfect subjunctive (si tuviéramos / si hubiera / si pudiéramos) paired with conditional.",
            keywords: ["si tuviéramos", "si hubiera", "si pudiéramos", "si hubiera más", "construiría", "invertiría", "mejoraría", "compraría"],
          },
          {
            point: "Uses ESCAPA purpose clause para que / a fin de que + present subjunctive.",
            keywords: ["para que", "a fin de que"],
          },
          {
            point: "Justifies an argument with a high-tariff causal connector (dado que, ya que, puesto que).",
            keywords: ["dado que", "ya que", "puesto que"],
          },
        ],
        commonError:
          "Answering *Si sería el director…* (conditional after *si*) or switching back to future tense (*construiré*) instead of conditional (*construiría*).",
      },
      {
        id: "subjunctive-grade9-p4-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "pronouns-por-para-ser-estar",
        marks: 4,
        question:
          "**Edexcel Paper 3 Speaking Follow-Up (Area C — Advice to a Friend on Social Media, 50–70 words in Spanish):**\nThe examiner asks: *«¿Qué consejos darías a un amigo que pasa demasiado tiempo en las redes sociales?»*\nWrite a structured response in **Spanish** that includes:\n1. Direct advice using `te aconsejo que` / `le recomiendo que` / `sugiero que` + present subjunctive.\n2. At least one accurate double object pronoun (`se lo`, `se la`, `me lo`, `te lo`, or an attached command like `dímelo` / `apágalo`).\n3. An accurate `por` AND `para` contrast (e.g. `por la noche` / `por desgracia` AND `para descansar` / `para mí`).\n4. A `si` clause (Type 1 or Type 2) showing the benefit of following your advice.",
        hints: [
          "Open with *Para mí, es vital desconectar por la noche; por eso le aconsejo que apague el móvil para descansar bien*.",
          "Weave in a double pronoun naturally (*Si tiene un problema, siempre me lo puede contar* or *Cuando encuentro buenos consejos, se los envío*) plus a Type 1 or Type 2 *si* clause!",
        ],
        modelAnswer:
          "Para mí, por desgracia, las redes sociales causan mucho estrés por la noche. Por lo tanto, le aconsejo que deje el móvil fuera del dormitorio para dormir mejor. Cuando encuentro consejos útiles sobre el bienestar digital, siempre se los envío por mensaje. Si pasara menos tiempo frente a la pantalla, tendría más tiempo libre para quedar con sus amigos.",
        markScheme: [
          {
            point: "Uses a WEIRDO advice verb (aconsejo que / recomiendo que / sugiero que) + present subjunctive.",
            keywords: ["aconsejo que", "recomiendo que", "sugiero que"],
          },
          {
            point: "Integrates an accurate double object pronoun (se lo, se la, se los, se las, me lo, te lo, nos lo).",
            keywords: ["se lo", "se la", "se los", "se las", "me lo", "te lo", "nos lo"],
          },
          {
            point: "Contrasts por (por desgracia, por la noche, por mensaje) with para (para mí, para dormir, para descansar, para quedar).",
            keywords: ["para mí", "para dormir", "para descansar", "por la noche", "por desgracia", "por mensaje"],
          },
          {
            point: "Includes an accurate Type 1 (Si + present → future) or Type 2 (Si + imperfect subjunctive → conditional) si clause.",
            keywords: ["si pasara", "si dejara", "si apagara", "si tuviera", "si deja", "si apaga", "tendría", "tendrá", "estaría"],
          },
        ],
        commonError:
          "Writing *le los envío* without applying the Double-L *se* mutation, or using *para la noche* instead of **por la noche**.",
      },
      {
        id: "subjunctive-grade9-p4-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "cuando-and-time-clauses",
        marks: 5,
        question:
          "**Edexcel Paper 2 Q7 Extended Writing (Area A — Holidays & Future Travel, 90–120 words in Spanish):**\nWrite an extended Spanish article comparing your past holidays with your future travel dreams. You MUST demonstrate all five Grade-9 targets:\n1. Contrast a past/habitual `cuando` clause (indicative) with a future `cuando` / `en cuanto` clause (+ present subjunctive + simple future).\n2. An ESCAPA conjunction (`antes de que`, `sin que`, `a menos que`, `con tal de que`, or `en caso de que`) + subjunctive.\n3. A Type 2 hypothetical `si` clause (`si tuviera…` / `si pudiera…` + conditional).\n4. Accurate travel uses of BOTH `por` (e.g. `viajar por`, `por la costa`, `por fin`) AND `para` (e.g. `salir para`, `para descansar`).\n5. Balanced essay connectors (`por un lado… por otro lado`, `sin embargo`, `además`, `en conclusión`).",
        hints: [
          "Paragraph 1 (Past vs Future): Contrast *Cuando era pequeño, íbamos…* with *Sin embargo, en cuanto termine mis exámenes, saldré para México…*.",
          "Paragraph 2 (ESCAPA + Hypothetical): Add *Llevaré una guía en caso de que necesite…* or *Iré a menos que los vuelos sean demasiado caros*, and finish with *Si tuviera un año sabático, viajaría por toda Sudamérica…*.",
        ],
        modelAnswer:
          "Cuando era pequeño, siempre pasaba las vacaciones en la costa con mi familia. Por un lado me encantaba ir a la playa para descansar; por otro lado, ahora quiero descubrir culturas nuevas. En cuanto termine mis exámenes IGCSE, saldré para Andalucía con mis amigos, a menos que los billetes de tren sean demasiado caros. Reservaremos el albergue antes de que suban los precios y llevaremos una cámara para sacar fotos memorables. Además, si tuviera suficiente dinero, viajaría por todo Perú en avión y visitaría Machu Picchu. En conclusión, aunque viajar cuesta dinero, creo que por fin ha llegado el momento de vivir grandes aventuras.",
        markScheme: [
          {
            point: "Contrasts past/habitual cuando + indicative (cuando era / cuando iba / cuando viajo) with future cuando / en cuanto + present subjunctive + simple future.",
            keywords: ["cuando era", "cuando iba", "en cuanto termine", "cuando termine", "cuando acabe", "saldré", "iré", "viajaré"],
          },
          {
            point: "Uses an ESCAPA conjunction (a menos que, antes de que, en caso de que, con tal de que, sin que) + present subjunctive.",
            keywords: ["a menos que", "antes de que", "en caso de que", "con tal de que", "sin que"],
          },
          {
            point: "Builds an accurate Type 2 si + imperfect subjunctive + conditional sentence.",
            keywords: ["si tuviera", "si tuviese", "si pudiera", "si pudiese", "viajaría", "visitaría", "iría"],
          },
          {
            point: "Uses accurate travel por (viajar por, por la costa, por fin, por el centro) AND para (salir para, para descansar, para sacar).",
            keywords: ["saldré para", "para descansar", "para sacar", "viajaría por", "por todo", "por fin"],
          },
          {
            point: "Frames the article with balanced Band-5 connectors (por un lado, por otro lado, sin embargo, además, en conclusión).",
            keywords: ["por un lado", "por otro lado", "sin embargo", "además", "en conclusión"],
          },
        ],
        commonError:
          "Using *viajar para Perú* when meaning 'travelling around/through Peru' (**por**), or putting future tense after *en cuanto / antes de que*.",
      },
      {
        id: "subjunctive-grade9-p4-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "weirdo-and-impersonal",
        marks: 5,
        question:
          "**Edexcel Paper 2 Q7 Extended Writing (Area D — Environment & Community Action, 90–120 words in Spanish):**\nWrite a persuasive Spanish essay on how governments and young people should protect the planet. You MUST include all five features:\n1. An emotion or urgency WEIRDO trigger + one of the 6 **DISHES** present subjunctives (`haya`, `sea`, `estén`, `vayan`, `sepan`, `dé`).\n2. A negated opinion (`no creo que` / `no pienso que` / `no es verdad que`) + present subjunctive.\n3. A purpose clause (`para que` / `a fin de que`) + present subjunctive.\n4. A Type 2 hypothetical `si` clause (imperfect subjunctive + conditional).\n5. At least two high-tariff connectors (`sin embargo`, `por consiguiente`, `por lo tanto`, `dado que`, `a pesar de`).",
        hints: [
          "Open with *Me preocupa mucho que haya tanta contaminación…* (DISHES *haya*!) and *No creo que sea demasiado tarde…* (negated opinion + DISHES *sea*!).",
          "Develop with *Por consiguiente, es imprescindible que… para que las futuras generaciones vivan…*, and conclude with *Si los gobiernos invirtieran más en energías renovables, reduciríamos…*.",
        ],
        modelAnswer:
          "En primer lugar, me preocupa muchísimo que haya tanta contaminación por culpa de los combustibles fósiles y que nuestros océanos estén llenos de plástico. Sin embargo, no creo que sea demasiado tarde para cambiar la situación si actuamos juntos. Dado que el transporte produce millones de toneladas de dióxido de carbono, los ayuntamientos deben abaratar los autobuses eléctricos a fin de que los ciudadanos dejen el coche en casa. Por consiguiente, si los gobiernos invirtieran más en energías renovables y prohibieran los envases innecesarios, reduciríamos el calentamiento global antes de que empeorara. A pesar de los obstáculos, cada pequeño gesto cuenta.",
        markScheme: [
          {
            point: "Uses an emotion/urgency WEIRDO trigger + accurate DISHES present subjunctive (haya, sea, estén, vayan, sepan, dé).",
            keywords: ["me preocupa", "es urgente que", "temo que", "haya", "estén", "sea", "sepan"],
          },
          {
            point: "Uses a negated opinion (no creo que / no pienso que / no es verdad que) + present subjunctive.",
            keywords: ["no creo que", "no pienso que", "no es verdad que"],
          },
          {
            point: "Includes an ESCAPA purpose clause (para que / a fin de que) + present subjunctive.",
            keywords: ["para que", "a fin de que"],
          },
          {
            point: "Constructs an accurate Type 2 hypothetical si clause (imperfect subjunctive + conditional).",
            keywords: ["si los gobiernos invirtieran", "si hubiera", "si tuviéramos", "si fuera", "reduciríamos", "invertiría", "sería", "habría"],
          },
          {
            point: "Deploys at least two high-tariff connectors (sin embargo, por consiguiente, por lo tanto, dado que, a pesar de).",
            keywords: ["sin embargo", "por consiguiente", "por lo tanto", "dado que", "a pesar de"],
          },
        ],
        commonError:
          "Writing *me preocupa que hay* or *no creo que es* (indicative instead of DISHES *haya / sea*), or omitting the accent on **estén**.",
      },
      {
        id: "subjunctive-grade9-p4-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "si-clauses-and-imperfect-subj",
        marks: 6,
        question:
          "**Grade-9 Capstone Synthesis (Edexcel Paper 2 Q7 Full Masterpiece, 110–140 words in Spanish):**\nWrite a complete, top-band Spanish essay titled *«El futuro de los jóvenes: educación, salud y vida moderna»*. Demonstrate **ALL SIX** Grade-9 pillars seamlessly:\n1. A negated opinion or impersonal WEIRDO clause + accurate present subjunctive (spelling-shift, boot, or DISHES verb).\n2. A future time clause (`cuando` / `en cuanto` / `tan pronto como`) + present subjunctive + simple future.\n3. An ESCAPA purpose or condition clause (`para que`, `a fin de que`, `a menos que`, or `antes de que`) + subjunctive.\n4. A Type 2 hypothetical `si` clause (imperfect subjunctive + conditional) AND/OR `¡Ojalá!` / `como si` + imperfect subjunctive.\n5. Accurate double object pronoun (`se lo / se la / se los / se las / me lo / nos lo`) OR accurate `por` vs `para` + `ser` vs `estar` contrast.\n6. Cohesive Band-5 essay architecture (`en primer lugar`, `por un lado… por otro lado`, `sin embargo` / `no obstante`, `en conclusión`, `pase lo que pase` / `vale la pena`).",
        hints: [
          "Structure into three tight blocks: (1) *En primer lugar* + negated opinion/WEIRDO + DISHES/boot subjunctive; (2) *Por otro lado* + future *cuando* + ESCAPA + double pronoun or *por/para* contrast.",
          "(3) *En conclusión* + Type 2 *Si pudiera / Si hubiera…* + conditional + *pase lo que pase* or *vale la pena* — then proof-read every accent (*esté, dé, tuviéramos, además, sin embargo*)!",
        ],
        modelAnswer:
          "En primer lugar, hoy en día los jóvenes afrontamos retos complejos; sin embargo, no creo que nuestra generación esté menos preparada que las anteriores. Es imprescindible que los colegios ofrezcan una educación equilibrada y que nosotros durmamos ocho horas para cuidar la salud mental. Por un lado, cuando termine el bachillerato, estudiaré medicina en Madrid para ayudar a los demás; por otro lado, mis profesores siempre me dan excelentes consejos y yo se los agradezco muchísimo por su paciencia. Además, debemos reducir el uso de las pantallas antes de que afecte a nuestra concentración, a menos que las usemos para aprender. Si yo pudiera diseñar la sociedad del futuro, invertiría en transporte público gratuito para que todos vivieran en ciudades más limpias. En conclusión, pase lo que pase, vale la pena esforzarse cada día.",
        markScheme: [
          {
            point: "WEIRDO or negated opinion + accurate spelling-shift, boot, or DISHES present subjunctive (e.g. esté, sea, haya, ofrezcan, durmamos, empecemos, lleguemos).",
            keywords: ["no creo que", "es imprescindible que", "esté", "ofrezcan", "durmamos", "sea", "haya"],
          },
          {
            point: "Future time clause (cuando / en cuanto / tan pronto como + present subjunctive) paired with simple future verb.",
            keywords: ["cuando termine", "en cuanto termine", "cuando vaya", "cuando sea", "estudiaré", "iré", "trabajaré"],
          },
          {
            point: "ESCAPA conjunction (para que / a fin de que / antes de que / a menos que) + accurate present subjunctive.",
            keywords: ["para que", "a fin de que", "antes de que", "a menos que"],
          },
          {
            point: "Type 2 hypothetical si + imperfect subjunctive paired with conditional (and/or ojalá / como si + imperfect subjunctive).",
            keywords: ["si yo pudiera", "si pudiera", "si tuviera", "si fuera", "si hubiera", "invertiría", "cambiaría", "haría", "mejoraría"],
          },
          {
            point: "Precision double object pronoun (se lo / se la / se los / se las / me lo) AND/OR accurate por vs para + ser vs estar contrast.",
            keywords: ["se los", "se lo", "se la", "se las", "me lo", "por su paciencia", "para cuidar", "para ayudar", "para aprender"],
          },
          {
            point: "Cohesive Band-5 framing using multiple high-tariff discourse markers or idioms (en primer lugar, sin embargo, por un lado, por otro lado, en conclusión, pase lo que pase, vale la pena).",
            keywords: ["en primer lugar", "sin embargo", "por un lado", "por otro lado", "en conclusión", "pase lo que pase", "vale la pena"],
          },
        ],
        commonError:
          "Writing *cuando terminaré* instead of **cuando termine**, pairing *si pudiera* with future instead of conditional, forgetting the accent on **esté**, or writing *le los agradezco* instead of **se los agradezco**.",
      },
    ],
  },
];
