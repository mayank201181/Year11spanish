import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  {
    id: "world-around-us-p3",
    title: "Area D Written Paper 3 — Grammar Diagnostics, Reading Analysis & Guided Writing",
    questions: [
      {
        id: "world-around-us-p3-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "climate-and-pollution",
        marks: 3,
        question:
          "Grammar Diagnosis & Correction — A Year 11 student wrote: *«La problema más grande de nuestra planeta es la agua sucio.»*\n1. Rewrite the complete sentence in accurate **Spanish**, correcting every gender error.\n2. Briefly explain in **English** why *agua* takes its singular article while keeping a feminine adjective.",
        modelAnswer:
          "El problema más grande de nuestro planeta es el agua sucia. Both *el problema* (Greek *-ma* noun) and *el planeta* are masculine. *Agua* is feminine, so its adjective stays feminine (*sucia*), while singular *la* shifts to *el* directly before the stressed initial *a-* sound to avoid a double-vowel clash.",
        markScheme: [
          {
            point: "Corrects Greek *-ma* noun and *planeta* to masculine agreement (*El problema… de nuestro planeta*).",
            keywords: ["el problema", "nuestro planeta"],
          },
          {
            point: "Corrects *la agua sucio* to *el agua sucia* (singular *el* + feminine adjective *sucia*).",
            keywords: ["el agua sucia", "agua sucia"],
          },
          {
            point: "Explains in English that *agua* is feminine and uses *el* before stressed initial *a-* purely for pronunciation/euphony.",
            keywords: ["stressed", "feminine", "euphony", "pronunciation", "clash", "double"],
          },
        ],
        hints: [
          "Check all three nouns: *problema* (Greek *-ma*), *planeta*, and *agua* (stressed initial *a-*).",
          "Remember: *el* before *agua* does NOT change the noun's feminine gender, so *sucio* must flip to *-a*!",
        ],
        commonError:
          "Fixing *la agua* to *el agua* while leaving masculine *sucio*, or leaving *la problema* / *nuestra planeta* feminine because they end in *-a*.",
      },
      {
        id: "world-around-us-p3-q02",
        kind: "written",
        difficulty: "core",
        guideRef: "climate-and-pollution",
        marks: 4,
        question:
          "Guided Translation (English → Spanish) — Translate this climate cause-and-effect sentence accurately into **Spanish**:\n*'Global warming is a serious problem because burning fossil fuels increases greenhouse gases and causes polar ice melt.'*",
        modelAnswer:
          "El calentamiento global es un problema grave porque quemar combustibles fósiles aumenta los gases de efecto invernadero y provoca el deshielo de los polos.",
        markScheme: [
          {
            point: "Translates 'Global warming is a serious problem' with masculine agreement (*El calentamiento global es un problema grave / serio*).",
            keywords: ["calentamiento global", "problema grave", "problema serio"],
          },
          {
            point: "Translates 'burning fossil fuels' using infinitive *quemar* + *combustibles fósiles*.",
            keywords: ["quemar", "combustibles fosiles", "fosiles"],
          },
          {
            point: "Translates 'increases greenhouse gases' accurately (*aumenta los gases de efecto invernadero*).",
            keywords: ["aumenta", "efecto invernadero", "invernadero"],
          },
          {
            point: "Translates 'and causes polar ice melt' using *provoca / causa* + *el deshielo de los polos*.",
            keywords: ["provoca", "deshielo", "polos"],
          },
        ],
        hints: [
          "Use the infinitive *quemar* ('burning') as the subject of *aumenta* — never a gerund *quemando*!",
          "Recall the exact Area D collocations: *el calentamiento global*, *los combustibles fósiles*, *los gases de efecto invernadero*, and *provoca el deshielo de los polos*.",
        ],
        commonError:
          "Translating 'burning' as the gerund *quemando* instead of infinitive *quemar*, or writing feminine *una problema seria*.",
      },
      {
        id: "world-around-us-p3-q03",
        kind: "written",
        difficulty: "warmup",
        guideRef: "sustainability-and-action",
        marks: 3,
        question:
          "Eco-Action Switchboard — Express these three environmental habits in accurate **Spanish**, using a DIFFERENT infinitive structure for each (*hay que*, *se debería*, and *para… en vez de*):\n1. One must separate glass and cardboard.\n2. People should invest more in solar and wind energy.\n3. In order to save water, I take a quick shower instead of having a bath.",
        modelAnswer:
          "1. Hay que separar el vidrio y el cartón.\n2. Se debería invertir más en la energía solar y la energía eólica.\n3. Para ahorrar agua, me ducho rápidamente en vez de bañarme.",
        markScheme: [
          {
            point: "Uses *Hay que + infinitive* (*separar / reciclar*) with *el vidrio* and *el cartón*.",
            keywords: ["hay que separar", "hay que reciclar", "vidrio", "carton"],
          },
          {
            point: "Uses *Se debería + infinitive* (*invertir*) with *energía solar* and *energía eólica*.",
            keywords: ["se deberia invertir", "eolica", "energias renovables"],
          },
          {
            point: "Uses *Para ahorrar agua* + *me ducho* + *en vez de bañarme* (infinitives after *para* and *en vez de*).",
            keywords: ["para ahorrar", "en vez de banarme", "me ducho"],
          },
        ],
        hints: [
          "Never conjugate a verb right after *hay que*, *se debería*, *para*, or *en vez de* — every single one takes the **infinitive**!",
          "Remember *la energía eólica* for wind energy and reflexive infinitive *bañarme* for 'having a bath'.",
        ],
        commonError:
          "Conjugating two verbs side-by-side (*se debería invertimos*) or writing *por ahorrar* / *en vez de bañándome* instead of infinitives.",
      },
      {
        id: "world-around-us-p3-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "sustainability-and-action",
        marks: 4,
        question:
          "Grade-9 Subjunctive & Spelling-Shift Upgrade — Rewrite each basic *nosotros* statement into a WEIRDO present-subjunctive call to action in **Spanish** using the trigger given in brackets:\n1. *Protegemos la selva tropical.* [Es urgente que…]\n2. *Reducimos nuestra huella de carbono.* [Es imprescindible que…]\n3. *Apagamos los aparatos por la noche.* [Es esencial que…]\n4. *Reutilizamos las bolsas de tela.* [Es necesario que…]",
        modelAnswer:
          "1. Es urgente que protejamos la selva tropical.\n2. Es imprescindible que reduzcamos nuestra huella de carbono.\n3. Es esencial que apaguemos los aparatos por la noche.\n4. Es necesario que reutilicemos las bolsas de tela.",
        markScheme: [
          {
            point: "Correctly forms *nosotros* present subjunctive of *proteger* with *g → j* shift: *protejamos*.",
            keywords: ["protejamos"],
          },
          {
            point: "Correctly forms *nosotros* present subjunctive of *reducir* from *yo reduzco*: *reduzcamos*.",
            keywords: ["reduzcamos"],
          },
          {
            point: "Correctly forms *nosotros* present subjunctive of *apagar* with *-gar → -gu-* shift: *apaguemos*.",
            keywords: ["apaguemos"],
          },
          {
            point: "Correctly forms *nosotros* present subjunctive of *reutilizar* with *-zar → -c-* shift: *reutilicemos*.",
            keywords: ["reutilicemos"],
          },
        ],
        hints: [
          "Step 1: Start from present *yo* (*protejo, reduzco*) for *-er/-ir* verbs, then flip to *-amos*.",
          "Step 2: For *-ar* verbs (*apagar, reutilizar*), flip to *-emos* and apply the consonant-preserving spelling shifts (*-gu-*, *-c-*) before *e*!",
        ],
        commonError:
          "Dropping mandatory orthographic shifts and writing *protegamos*, *reducamos*, *apagemos*, or *reutilizemos*.",
      },
      {
        id: "world-around-us-p3-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "global-and-social-issues",
        marks: 3,
        question:
          "Edexcel Paper 2 Reading Comprehension (Answer in **English**) — Read this Spanish editorial extract:\n*«En las grandes capitales de nuestro país, el desempleo ha bajado ligeramente este año; no obstante, el coste de la vida sigue disparándose y muchas familias viven por debajo del umbral de la pobreza. Lo más preocupante es la enorme brecha entre los barrios ricos y los periféricos, donde crece la delincuencia juvenil por falta de oportunidades.»*\n1. What positive economic trend has occurred in major cities this year?\n2. Why are many households still living below the poverty line?\n3. What worries the writer most, and what problem is growing in outer districts as a result?",
        modelAnswer:
          "1. Unemployment has fallen slightly this year.\n2. The cost of living keeps skyrocketing / rising sharply.\n3. The huge gap between wealthy districts and outer/suburban neighbourhoods worries the writer most, causing youth crime to rise there due to a lack of opportunities.",
        markScheme: [
          {
            point: "Identifies that unemployment has decreased/fallen slightly (*el desempleo ha bajado ligeramente*).",
            keywords: ["unemployment", "fallen", "decreased", "dropped", "lower"],
          },
          {
            point: "Identifies that the cost of living keeps rising sharply / skyrocketing (*el coste de la vida sigue disparándose*).",
            keywords: ["cost of living", "rising", "skyrocketing", "increasing", "soaring"],
          },
          {
            point: "Mentions the gap/inequality between rich and outer neighbourhoods AND rising youth crime (*brecha*, *delincuencia juvenil*).",
            keywords: ["gap", "divide", "crime", "delinquency", "youth crime"],
          },
        ],
        hints: [
          "Watch the contrast pivot *no obstante* ('however'): the positive point comes BEFORE it, and the ongoing problem comes AFTER it.",
          "Decode *el desempleo* ('unemployment'), *disparándose* ('shooting up / skyrocketing'), *la brecha* ('gap'), and *la delincuencia juvenil* ('youth crime').",
        ],
        commonError:
          "Missing the qualifier *ligeramente* ('slightly') or confusing *la delincuencia* ('crime') with unemployment.",
      },
      {
        id: "world-around-us-p3-q06",
        kind: "written",
        difficulty: "challenge",
        guideRef: "global-and-social-issues",
        marks: 4,
        question:
          "Guided Extended Paragraph (Spanish) — Write a 4-sentence Grade-9 paragraph in **Spanish** on **global inequality and social justice**. You MUST include:\n- a concern frame (*Lo que más me preocupa / Me preocupan…*) with accurate verb agreement\n- an injustice clause (*Es injusto que haya…*) mentioning poverty, hunger, or homeless people\n- one reason why fair trade (*el comercio justo*) helps farmers in developing countries\n- one action needed to combat discrimination and defend human rights",
        modelAnswer:
          "Lo que más me preocupa hoy en día son la desigualdad social y la falta de vivienda. Es injusto que todavía haya tanta pobreza y tantos sin techo en el siglo veintiuno. Por eso compro productos de comercio justo, ya que garantizan un sueldo digno a los agricultores en los países en vías de desarrollo. Además, es imprescindible que los gobiernos luchen contra el racismo y protejan los derechos humanos.",
        markScheme: [
          {
            point: "Opens with *Lo que más me preocupa* or *Me preocupa(n)* with accurate singular/plural verb agreement.",
            keywords: ["preocupa", "preocupan", "desigualdad", "paro", "desempleo", "vivienda"],
          },
          {
            point: "Uses *Es injusto / una vergüenza que haya* + social issue (*pobreza, hambre, sin techo*).",
            keywords: ["haya", "pobreza", "hambre", "sin techo"],
          },
          {
            point: "Explains how fair trade (*comercio justo*) supports fair wages/farmers in developing countries (*sueldo digno, países en vías de desarrollo*).",
            keywords: ["sueldo digno", "salario", "agricultores", "vias de desarrollo", "productores"],
          },
          {
            point: "Includes an action to fight discrimination/racism or defend human rights (*luchar contra, racismo, derechos humanos*).",
            keywords: ["derechos humanos", "racismo", "discriminacion", "luchen", "luchar"],
          },
        ],
        hints: [
          "Remember that existential *haya* stays singular for both *tanta pobreza* and *tantos sin techo* — and never pluralise *techo* to *techos*!",
          "Pair *el comercio justo* with *garantiza un sueldo digno* ('guarantees a fair wage') for authentic Edexcel Band-5 phrasing.",
        ],
        commonError:
          "Writing *es injusto que hay* (indicative instead of *haya*) or *tantos sin techos* (wrongly adding *-s* to *techo*).",
      },
      {
        id: "world-around-us-p3-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "charity-and-volunteering",
        marks: 4,
        question:
          "Edexcel Paper 2 Reading Analysis (Answer in **English**) — Read Mateo's volunteering diary across three time frames:\n*«Antes pensaba que el trabajo voluntario era solo para jubilados, pero el invierno pasado mi instituto colaboró con La Gran Recogida de Alimentos. Hacía muchísimo frío fuera del supermercado, aunque los clientes eran generosísimos y reunimos más de cuatrocientos kilos de comida no perecedera. Ahora reparto cenas calientes los sábados en un comedor social y, en cuanto termine mis exámenes, apadrinaré a una niña en Ecuador.»*\n1. What mistaken assumption did Mateo previously hold?\n2. Give the weather condition AND the quantity of food gathered last winter.\n3. What voluntary task does he currently perform on Saturdays?\n4. What commitment will he make right after his exams?",
        modelAnswer:
          "1. He used to believe voluntary work was only for retired people / pensioners.\n2. It was freezing cold outside the supermarket, and they collected over 400 kilos of non-perishable food.\n3. He hands out hot dinners / meals at a soup kitchen.\n4. He will sponsor a girl in Ecuador.",
        markScheme: [
          {
            point: "Identifies his past belief that volunteering was only for retired people / pensioners (*jubilados*).",
            keywords: ["retired", "pensioners", "elderly", "retirees"],
          },
          {
            point: "Gives freezing/very cold weather (*hacía muchísimo frío*) AND over 400 kilos (*más de cuatrocientos kilos*).",
            keywords: ["400", "four hundred", "cold", "freezing"],
          },
          {
            point: "Identifies handing out hot meals/dinners at a soup kitchen (*reparto cenas calientes… comedor social*).",
            keywords: ["soup kitchen", "hot", "dinners", "meals"],
          },
          {
            point: "Identifies sponsoring a girl in Ecuador (*apadrinaré a una niña en Ecuador*).",
            keywords: ["sponsor", "ecuador", "girl"],
          },
        ],
        hints: [
          "Track all three time markers: *Antes* (Imperfect past opinion), *el invierno pasado* (Preterite + Imperfect event), *Ahora* (Present), and *en cuanto termine* (Future).",
          "Recall *jubilados* ('retired people'), *cuatrocientos* (400), *comedor social* ('soup kitchen'), and *apadrinar* ('to sponsor').",
        ],
        commonError:
          "Misreading *cuatrocientos* (400) as 40 or 14, or translating *apadrinaré* as 'adopt' instead of 'sponsor'.",
      },
      {
        id: "world-around-us-p3-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "charity-and-volunteering",
        marks: 4,
        question:
          "Guided Past Fundraising Account (60–75 words in **Spanish**) — Narrate a school charity event you helped organise last term. Hit all four grammar and content targets in **Spanish**:\n- state what you organised or delivered using *yo* preterite with a spelling shift (*organicé* or *entregué*)\n- describe the weather or atmosphere using the **imperfect** tense (*hacía / era / estaba*)\n- report how much money or what supplies your group raised or donated (*recaudamos / donamos*)\n- explain who benefited, accurately inserting the **personal *a*** (*ayudar a… / apoyar a…*)",
        modelAnswer:
          "El trimestre pasado organicé una venta de pasteles en el patio del colegio para una organización benéfica local. Aunque hacía bastante viento esa mañana, el ambiente era fantástico y todos los alumnos estaban muy entusiasmados. Al final recaudamos quinientos euros y también donamos ropa de segunda mano. Usamos todo el dinero para apoyar a los sin techo y ayudar a los necesitados de nuestro barrio.",
        markScheme: [
          {
            point: "Uses *yo* preterite with accurate spelling shift (*organicé* or *entregué*) to introduce the charity event.",
            keywords: ["organice", "entregue", "carrera", "venta", "concierto", "mercadillo"],
          },
          {
            point: "Blends Imperfect background description (weather, mood, or people: *hacía, era, estaban, había*).",
            keywords: ["hacia", "era", "eran", "estaba", "estaban", "habia"],
          },
          {
            point: "Reports concrete fundraising total or donations in the Preterite (*recaudamos, donamos, recogimos*).",
            keywords: ["recaudamos", "recaude", "donamos", "recogimos", "euros", "ropa", "alimentos"],
          },
          {
            point: "Names human beneficiaries using accurate personal *a* (*ayudar a, apoyar a, al prójimo*).",
            keywords: ["ayudar a", "apoyar a", "al projimo", "a los sin techo", "a los necesitados", "a los refugiados"],
          },
        ],
        hints: [
          "Blend Preterite for completed milestones (*organicé*, *recaudamos*, *donamos*) with Imperfect for setting the scene (*hacía frío/viento*, *el ambiente era…*).",
          "Double-check the *z → c* shift in *organicé* (never *organizé*) and insert personal *a* before human groups (*apoyar a los sin techo*).",
        ],
        commonError:
          "Writing *organizé* without the *z → c* shift, narrating purely in the Preterite with no Imperfect description, or omitting personal *a* (*ayudar los necesitados*).",
      },
      {
        id: "world-around-us-p3-q09",
        kind: "written",
        difficulty: "core",
        guideRef: "digital-media-and-tech",
        marks: 3,
        question:
          "Edexcel Paper 2 Reading Comprehension (Answer in **English**) — Read this technology report from Latin America:\n*«Aunque millones de adolescentes en México y Perú emplean el celular para descargar aplicaciones educativas e informarse al instante, persiste una marcada brecha digital en las comunidades rurales. Para reducir esa desigualdad, varias ONG instalan puntos de conexión inalámbrica alimentados con energía solar y reparten computadoras portátiles en las escuelas de montaña.»*\n1. Give TWO constructive uses of mobile phones among teenagers mentioned in the text.\n2. Where does a noticeable digital divide still persist?\n3. Mention TWO practical steps NGOs are taking to narrow this gap.",
        modelAnswer:
          "1. Downloading educational apps and getting news/information instantly.\n2. In rural communities.\n3. Installing solar-powered wireless/Wi-Fi connection hubs and distributing laptops to mountain schools.",
        markScheme: [
          {
            point: "Gives both teen uses: downloading educational apps (*descargar aplicaciones educativas*) and getting instant news/information (*informarse al instante*).",
            keywords: ["educational apps", "download", "instantly", "news", "information"],
          },
          {
            point: "Identifies rural communities (*en las comunidades rurales*).",
            keywords: ["rural", "villages", "countryside", "mountain"],
          },
          {
            point: "Identifies BOTH NGO actions: solar-powered wireless/Wi-Fi hubs AND distributing laptops (*conexión inalámbrica… energía solar*, *computadoras portátiles*).",
            keywords: ["solar", "wireless", "wi-fi", "wifi", "laptops", "computers"],
          },
        ],
        hints: [
          "Recognise the Latin American vocabulary: *el celular* ('mobile phone') and *computadoras portátiles* ('laptops').",
          "Decode *conexión inalámbrica* ('wireless connection') and *alimentados con energía solar* ('powered by solar energy').",
        ],
        commonError:
          "Failing to recognise Latin American *celular* / *computadoras portátiles*, or giving only one NGO action when the question asks for two.",
      },
      {
        id: "world-around-us-p3-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "digital-media-and-tech",
        marks: 4,
        question:
          "Edexcel Paper 2 Q6 Style (60–75 words in **Spanish**) — Write a short online-safety guide for younger students at your partner school in Spain. Address all four bullets in **Spanish**:\n- one educational or social advantage of using the internet\n- two serious online risks that young users face\n- one practical precaution using *antes de + infinitive* or *evitar + infinitive*\n- one top-band rule using *es aconsejable que* or *recomiendo que* + **present subjunctive**",
        modelAnswer:
          "Internet facilita el aprendizaje en línea y nos permite mantenernos en contacto con amigos en el extranjero. Sin embargo, existen riesgos serios como el ciberacoso, el robo de identidad y las noticias falsas. Por eso, piensa dos veces antes de subir fotos privadas y evita pasar demasiadas horas frente a la pantalla. Además, recomiendo que nunca compartas tu contraseña con desconocidos y que bloquees perfiles sospechosos.",
        markScheme: [
          {
            point: "States a concrete benefit of the internet (*facilitar el aprendizaje, mantenerse en contacto, informarse, descargar aplicaciones*).",
            keywords: ["aprendizaje", "contacto", "informarse", "aplicaciones", "ventaja", "util"],
          },
          {
            point: "Names two serious digital risks (*el ciberacoso, el robo de identidad, las noticias falsas, la desinformación, la privacidad*).",
            keywords: ["ciberacoso", "robo de identidad", "noticias falsas", "desinformacion", "privacidad"],
          },
          {
            point: "Uses *antes de + infinitive* or *evitar + infinitive* accurately (*antes de subir / compartir, evita pasar*).",
            keywords: ["antes de subir", "antes de compartir", "antes de publicar", "evita pasar", "evitar pasar"],
          },
          {
            point: "Gives safety advice with WEIRDO trigger + present subjunctive (*compartas, compartan, bloquees, bloqueen, configures*).",
            keywords: ["compartas", "compartan", "compartamos", "bloquees", "bloqueen", "configures", "subas"],
          },
        ],
        hints: [
          "Link bullet 1 and bullet 2 smoothly with *Sin embargo* or *No obstante* to create balanced evaluation.",
          "Check your verb forms: *antes de* / *evitar* take the **infinitive**, whereas *recomiendo que* / *es aconsejable que* flip to the **present subjunctive**!",
        ],
        commonError:
          "Writing *antes de subiendo* (gerund after preposition) or leaving indicative *compartes* after *recomiendo que*.",
      },
    ],
  },

  {
    id: "world-around-us-p4",
    title: "Area D Written Paper 4 — Translation, Extended Essays & Paper 3 Speaking Synthesis",
    questions: [
      {
        id: "world-around-us-p4-q01",
        kind: "written",
        difficulty: "core",
        guideRef: "climate-and-pollution",
        marks: 4,
        question:
          "Edexcel Paper 2 Reading Comprehension (Answer in **English**) — Read this Spanish urban-ecology report:\n*«Actualmente, ciudades como Madrid y Barcelona mantienen Zonas de Bajas Emisiones para reducir la contaminación del aire. En lugar de permitir todos los vehículos antiguos en el centro, los ayuntamientos fomentan los autobuses eléctricos y los servicios de bicicletas públicas como BiciMAD y Bicing. No obstante, algunos comerciantes temen perder clientes si resulta difícil aparcar.»*\n1. Translate the false friend *Actualmente* accurately, and state the main aim of Low Emission Zones.\n2. Which vehicles are no longer freely allowed into city centres?\n3. Name TWO greener transport options promoted by city councils.\n4. What worry do certain shopkeepers express?",
        modelAnswer:
          "1. *Actualmente* means 'currently / nowadays'; the aim is to cut air pollution.\n2. Older / high-polluting vehicles.\n3. Electric buses and public bike-sharing schemes (such as BiciMAD and Bicing).\n4. They fear losing customers if parking becomes difficult.",
        markScheme: [
          {
            point: "Correctly translates *Actualmente* as 'currently / nowadays' (NOT 'actually') AND identifies reducing air pollution.",
            keywords: ["currently", "nowadays", "air pollution"],
          },
          {
            point: "Identifies old/older vehicles (*vehículos antiguos*) being restricted from city centres.",
            keywords: ["old", "older", "ancient", "polluting"],
          },
          {
            point: "Names both alternatives: electric buses (*autobuses eléctricos*) and public bikes / bike-sharing (*bicicletas públicas*).",
            keywords: ["electric buses", "public bike", "bicycles", "bike-sharing", "bicimad"],
          },
          {
            point: "Explains shopkeepers' fear of losing customers if it is hard to park (*perder clientes*, *difícil aparcar*).",
            keywords: ["losing customers", "lose customers", "park", "parking"],
          },
        ],
        hints: [
          "Watch the classic false friend right at the start: *actualmente* = *hoy en día* ('currently / nowadays'), NEVER 'actually'!",
          "Read past *No obstante* ('however') to catch the shopkeepers' (*comerciantes*) concern about *aparcar* ('parking').",
        ],
        commonError:
          "Translating *Actualmente* as 'Actually' or misreading *comerciantes* ('shopkeepers / traders') as 'commuters'.",
      },
      {
        id: "world-around-us-p4-q02",
        kind: "written",
        difficulty: "challenge",
        guideRef: "climate-and-pollution",
        marks: 4,
        question:
          "Guided Translation (English → Spanish) — Translate this paragraph into accurate **Spanish**, watching deceptive noun genders and the exact verb for 'to save':\n*'Nowadays the most serious climate problem on our planet is drought. In order to save water and rescue endangered species, we must protect clean water and stop destroying the ecosystems of the rainforest.'*",
        modelAnswer:
          "Actualmente, el problema climático más serio de nuestro planeta es la sequía. Para ahorrar agua y salvar especies en peligro de extinción, debemos proteger el agua limpia y dejar de destruir los ecosistemas de la selva tropical.",
        markScheme: [
          {
            point: "Uses *Actualmente / Hoy en día* + masculine *el problema climático más serio* + *nuestro planeta* + *la sequía*.",
            keywords: ["el problema", "nuestro planeta", "sequia"],
          },
          {
            point: "Distinguishes *Para ahorrar agua* ('save water') from *salvar especies en peligro* ('rescue endangered species').",
            keywords: ["ahorrar agua", "salvar", "peligro de extincion"],
          },
          {
            point: "Uses *el agua limpia* (masculine article *el* before stressed *a-* + feminine adjective *limpia*).",
            keywords: ["el agua limpia", "agua limpia"],
          },
          {
            point: "Uses masculine plural *los ecosistemas* + *la selva tropical* with *destruir*.",
            keywords: ["los ecosistemas", "selva tropical", "destruir"],
          },
        ],
        hints: [
          "Check every gender trap: *el problema*, *nuestro planeta*, *los ecosistemas* (all masculine!) vs *el agua limpia* (feminine adjective!).",
          "Split English 'save/rescue' accurately: *ahorrar* for water, *salvar* for endangered species (*especies en peligro de extinción*).",
        ],
        commonError:
          "Writing *guardar agua* instead of *ahorrar agua*, *el agua limpio* instead of *el agua limpia*, or feminine *las ecosistemas*.",
      },
      {
        id: "world-around-us-p4-q03",
        kind: "written",
        difficulty: "warmup",
        guideRef: "sustainability-and-action",
        marks: 3,
        question:
          "Lexical Precision (*Ahorrar* vs *Guardar* vs *Salvar*) — Translate these three English sentences into accurate **Spanish**, choosing the exact Spanish verb for **'to save'** in every case:\n1. We should save electricity by switching off the lights.\n2. Remember to save the file before turning off the computer.\n3. Renewable energies can help save the planet.",
        modelAnswer:
          "1. Deberíamos ahorrar electricidad apagando las luces.\n2. Recuerda guardar el archivo antes de apagar el ordenador.\n3. Las energías renovables pueden ayudar a salvar el planeta.",
        markScheme: [
          {
            point: "Uses **ahorrar** for saving electricity (*Deberíamos ahorrar electricidad… apagar las luces*).",
            keywords: ["ahorrar", "electricidad", "luces"],
          },
          {
            point: "Uses **guardar** for saving a computer file (*guardar el archivo… antes de apagar el ordenador / la computadora*).",
            keywords: ["guardar", "archivo", "ordenador", "computadora"],
          },
          {
            point: "Uses **salvar** for rescuing the planet (*salvar el planeta* with *las energías renovables*).",
            keywords: ["salvar", "el planeta", "energias renovables"],
          },
        ],
        hints: [
          "Use the memory hook: **Ahorrar** = Amps/water/money, **Guardar** = Google Doc/file, **Salvar** = Superhero rescue!",
          "Also check gender and preposition traps: *antes de apagar* (infinitive!) and masculine *el planeta*.",
        ],
        commonError:
          "Using *salvar electricidad* or *ahorrar el archivo* by treating English 'save' as a single Spanish verb.",
      },
      {
        id: "world-around-us-p4-q04",
        kind: "written",
        difficulty: "challenge",
        guideRef: "sustainability-and-action",
        marks: 5,
        question:
          "Edexcel Paper 2 Q7 Extended Essay (130–150 words in **Spanish**) — Write an article for a Spanish youth magazine titled **«¿Cómo pueden los jóvenes frenar el cambio climático?»**. You MUST cover all five bullet points in **Spanish**:\n- describe two serious environmental threats facing the planet today\n- explain your personal eco-habits using *para + infinitive* and *en vez de + infinitive*\n- recount a green project you took part in last year using the **preterite**\n- propose government action using *se debería + infinitive* AND *es imprescindible que + present subjunctive*\n- finish with a hypothetical *si + imperfect subjunctive → conditional* vision of a cleaner future",
        modelAnswer:
          "Hoy en día, nuestro planeta sufre dos amenazas gravísimas: el calentamiento global y la deforestación en la selva tropical, que destruyen la biodiversidad y provocan sequías extremas. En mi vida diaria, para ahorrar agua me ducho en cinco minutos en vez de bañarme, y voy al instituto a pie en vez de ir en coche. Además, el año pasado participé en una campaña ecológica escolar donde plantamos cien árboles y reduje mi consumo eléctrico desenchufando los aparatos por la noche. Sin embargo, los esfuerzos individuales no bastan: se debería invertir mucho más en las energías renovables y es imprescindible que el gobierno reduzca las emisiones de los combustibles fósiles y proteja los espacios naturales. Si todo el mundo reciclara correctamente y usara el transporte público, habría mucha menos contaminación y viviríamos en un mundo sostenible.",
        markScheme: [
          {
            point: "Names and explains two environmental threats (*calentamiento global, deforestación, sequías, contaminación, combustibles fósiles*).",
            keywords: ["calentamiento", "deforestacion", "sequias", "contaminacion", "biodiversidad", "deshielo"],
          },
          {
            point: "Describes daily eco-habits accurately using *para + infinitive* and *en vez de + infinitive*.",
            keywords: ["para ahorrar", "para proteger", "para reducir", "en vez de"],
          },
          {
            point: "Recounts a past green initiative in the Preterite (*participé, plantamos, reduje, reciclamos, recogimos*).",
            keywords: ["participe", "plantamos", "plante", "reduje", "organice", "pasado"],
          },
          {
            point: "Combines *se debería + infinitive* AND *es imprescindible / urgente que + present subjunctive* (*reduzca, proteja, invierta*).",
            keywords: ["se deberia", "reduzca", "reduzcamos", "proteja", "protejamos", "invierta", "renovables"],
          },
          {
            point: "Concludes with a Grade-9 Type-2 *si + imperfect subjunctive + conditional* clause (*reciclara, usara, invirtieran + habría, viviríamos, sería*).",
            keywords: ["reciclara", "usara", "invirtieran", "habria", "viviriamos", "seria"],
          },
        ],
        hints: [
          "Structure your 130–150 word article into four crisp paragraphs so every bullet point stands out clearly to the examiner.",
          "Double-check all Grade-9 grammar anchors: masculine *nuestro planeta*, strong preterite *reduje*, subjunctive *reduzca / proteja*, and *si + -ra → -ía*.",
        ],
        commonError:
          "Writing purely in the present tense (missing the required Preterite bullet), or putting conditional *-ía* right after *si* (*Si reciclaría*).",
      },
      {
        id: "world-around-us-p4-q05",
        kind: "written",
        difficulty: "warmup",
        guideRef: "global-and-social-issues",
        marks: 3,
        question:
          "Error-Spotting & Correction (Social Issues) — Rewrite these three flawed student sentences in 100% accurate **Spanish**:\n1. *Me preocupa mucho los sin techos y las guerras.*\n2. *Es una vergüenza que hay tanta desigualdad en el mundo.*\n3. *Por desgracia, muchas familias pasan mucho hambre.*",
        modelAnswer:
          "1. Me preocupan mucho los sin techo y las guerras.\n2. Es una vergüenza que haya tanta desigualdad en el mundo.\n3. Por desgracia, muchas familias pasan mucha hambre.",
        markScheme: [
          {
            point: "Fixes plural agreement *Me preocupan* AND removes the erroneous *-s* from invariable *los sin techo*.",
            keywords: ["preocupan", "sin techo"],
          },
          {
            point: "Replaces indicative *hay* with present subjunctive *haya* after *Es una vergüenza que*.",
            keywords: ["haya"],
          },
          {
            point: "Changes masculine *mucho* to feminine *mucha* before feminine noun *hambre* (*mucha hambre*).",
            keywords: ["mucha hambre"],
          },
        ],
        hints: [
          "Sentence 1 hides TWO errors: *gustar*-type agreement with a plural subject AND the invariable phrase for homeless people.",
          "Sentence 2 triggers DISHES existential subjunctive, and Sentence 3 tests the true feminine gender of *hambre*!",
        ],
        commonError:
          "Fixing *preocupa* to *preocupan* while forgetting to drop the *-s* in *los sin techos*, or leaving *mucho hambre* by false analogy with *el hambre*.",
      },
      {
        id: "world-around-us-p4-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "global-and-social-issues",
        marks: 4,
        question:
          "Edexcel Paper 3 Speaking Preparation (Spanish) — Your examiner asks: *«¿Qué podemos hacer para combatir la pobreza y la desigualdad en el mundo?»* Write a structured 4-part Grade-9 answer in **Spanish** covering:\n- why global poverty and hunger outrage or sadden you (*me indigna / me entristece que + subjunctive*)\n- how buying fair-trade products (*el comercio justo*) supports workers in developing countries\n- one local economic challenge in your own city (*el paro / el desempleo* or *el coste de la vida*)\n- what wealthy nations ought to do (*se debería / habría que + infinitive*)",
        modelAnswer:
          "En primer lugar, me indigna que todavía haya tanta pobreza y que millones de niños no tengan acceso al agua potable. Como consumidores, podemos comprar café y ropa de comercio justo porque garantiza un sueldo digno a los trabajadores en los países en vías de desarrollo. En mi propia ciudad, lo más preocupante es el paro juvenil y el alto coste de la vida. Finalmente, creo que los países ricos deberían cancelar deudas y habría que invertir más en educación y sanidad públicas.",
        markScheme: [
          {
            point: "Uses an emotional subjunctive trigger (*me indigna / me entristece / me molesta que*) + subjunctive (*haya, tengan, sufran, vivan*).",
            keywords: ["indigna", "entristece", "haya", "tengan", "sufran", "pobreza"],
          },
          {
            point: "Explains how fair trade (*comercio justo*) ensures a fair wage for farmers/workers in developing countries.",
            keywords: ["sueldo digno", "agricultores", "trabajadores", "vias de desarrollo", "salario"],
          },
          {
            point: "Mentions a local economic problem accurately (*el paro, el desempleo, el coste de la vida, la falta de vivienda*).",
            keywords: ["paro", "desempleo", "coste de la vida", "alquiler", "vivienda"],
          },
          {
            point: "Proposes action by wealthy countries using conditional/impersonal obligation + infinitive (*se debería, habría que, deberían + inf*).",
            keywords: ["se deberia", "habria que", "deberian", "invertir", "educacion", "ayudar"],
          },
        ],
        hints: [
          "Vary your sentence openers (*En primer lugar…*, *Como consumidores…*, *En mi propia ciudad…*, *Finalmente…*) just as you would in Paper 3 Speaking.",
          "Make sure *me indigna que* is followed by **subjunctive** (*haya / tengan*), whereas *habría que* / *se debería* is followed by an **infinitive**!",
        ],
        commonError:
          "Giving a one-sentence monosyllabic answer or conjugating a second verb after *habría que* (*habría que invertimos*).",
      },
      {
        id: "world-around-us-p4-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "charity-and-volunteering",
        marks: 4,
        question:
          "Three-Time-Frame Translation (English → Spanish) — Translate this volunteering paragraph accurately into **Spanish**:\n*'Every Saturday I usually collaborate at a local charity shop. Last autumn we organised a bake sale and raised seven hundred euros to support refugees; everyone was very generous. When I finish my exams next summer, I will do voluntary work for an NGO in order to do my bit.'*",
        modelAnswer:
          "Todos los sábados suelo colaborar en una tienda solidaria local. El otoño pasado organizamos una venta de pasteles y recaudamos setecientos euros para apoyar a los refugiados; todo el mundo era muy generoso. Cuando termine mis exámenes el verano que viene, haré trabajo voluntario para una ONG para aportar mi granito de arena.",
        markScheme: [
          {
            point: "Translates habitual present accurately (*Todos los sábados suelo colaborar / ayudar en una tienda solidaria*).",
            keywords: ["suelo colaborar", "suelo ayudar", "tienda solidaria"],
          },
          {
            point: "Uses Preterite *organizamos* + *recaudamos setecientos euros* + *para apoyar a los refugiados* (including personal *a*!).",
            keywords: ["organizamos", "recaudamos", "setecientos", "apoyar a los refugiados"],
          },
          {
            point: "Translates background description in the Imperfect (*todo el mundo era muy generoso*).",
            keywords: ["todo el mundo era", "generoso", "eran muy generosos"],
          },
          {
            point: "Uses *Cuando termine* (present subjunctive!) + irregular future *haré* (*trabajo voluntario / voluntariado*) + idiom *aportar mi granito de arena*.",
            keywords: ["cuando termine", "hare", "ong", "granito de arena"],
          },
        ],
        hints: [
          "Check four exam hotspots: 1) *suelo + infinitive*, 2) personal *a* in *apoyar a los refugiados*, 3) Imperfect *era* for background character, 4) *Cuando termine* (present subjunctive!) + irregular future *haré*.",
          "Remember the spelling of 700 (*setecientos*, not *sietecientos*) and the idiom *aportar mi granito de arena*.",
        ],
        commonError:
          "Writing future *Cuando terminaré* instead of subjunctive *Cuando termine*, omitting personal *a* before *los refugiados*, or regularising *hacer* to *haceré*.",
      },
      {
        id: "world-around-us-p4-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "charity-and-volunteering",
        marks: 5,
        question:
          "Edexcel Paper 2 Q7 Extended Essay (130–150 words in **Spanish**) — Write a letter to your Spanish exchange partner explaining **how young people can make a difference in their community**. Address all five bullet points in **Spanish**:\n- which vulnerable group or community cause matters most to you and why\n- what you habitually do to support charities (*suelo + infinitive*)\n- a charity event you took part in last year, blending **preterite** actions with **imperfect** description\n- why volunteering is worthwhile (*vale la pena + infinitive* and *marcar la diferencia*)\n- your future volunteering plans using *cuando / en cuanto + present subjunctive* + **future tense**",
        modelAnswer:
          "¡Hola, Lucía! Te escribo para contarte por qué el voluntariado es tan importante para mí. Me preocupan muchísimo los ancianos que viven solos y los sin techo, ya que es injusto que haya tanta soledad y pobreza en nuestras ciudades. Hoy en día suelo colaborar en una tienda solidaria los fines de semana y dono ropa de segunda mano y libros usados. El noviembre pasado participé en La Gran Recogida de Alimentos con mi instituto; hacía mucho frío frente al supermercado, pero los clientes eran muy solidarios y recogimos seiscientos kilos de comida para el banco de alimentos. Aunque requiere tiempo, creo que vale la pena ayudar a los necesitados porque todos podemos marcar la diferencia. En cuanto cumpla dieciocho años, trabajaré en una residencia de ancianos y haré voluntariado en una ONG internacional para aportar mi granito de arena. ¡Un abrazo!",
        markScheme: [
          {
            point: "Identifies a vulnerable group/cause and justifies concern (*los ancianos, los sin techo, los refugiados, es injusto que haya*).",
            keywords: ["ancianos", "sin techo", "refugiados", "pobreza", "injusto", "haya"],
          },
          {
            point: "Describes habitual charity support with *suelo + infinitive* (*suelo colaborar / ayudar / donar, tienda solidaria*).",
            keywords: ["suelo colaborar", "suelo ayudar", "suelo donar", "dono", "tienda solidaria"],
          },
          {
            point: "Narrates a past charity event blending Preterite (*participé, recogimos, recaudamos, organicé*) and Imperfect (*hacía, era, eran, estaban*).",
            keywords: ["participe", "recogimos", "recaudamos", "organice", "hacia", "eran", "era"],
          },
          {
            point: "Evaluates why volunteering matters using *vale la pena + infinitive* and *marcar la diferencia* (with personal *a* before people).",
            keywords: ["vale la pena", "marcar la diferencia", "ayudar a"],
          },
          {
            point: "States future plans combining *cuando / en cuanto + present subjunctive* (*cumpla, termine, tenga*) + future tense (*trabajaré, haré, ayudaré*).",
            keywords: ["cumpla", "termine", "tenga", "trabajare", "hare", "ayudare", "granito"],
          },
        ],
        hints: [
          "Open and close like an authentic letter to a Spanish exchange partner (*¡Hola…!* … *¡Un abrazo!*).",
          "Verify your three time frames: Present (*suelo colaborar*), Past blend (*participé / recogimos* + *hacía frío / eran solidarios*), and Future + Subjunctive (*En cuanto cumpla… trabajaré / haré*).",
        ],
        commonError:
          "Writing *vale la pena ayudando* instead of infinitive *vale la pena ayudar*, or slipping into future tense right after *cuando / en cuanto*.",
      },
      {
        id: "world-around-us-p4-q09",
        kind: "written",
        difficulty: "core",
        guideRef: "digital-media-and-tech",
        marks: 4,
        question:
          "Error-Spotting & Register Upgrade (Digital Media) — Each sentence below contains classic Area D accuracy mistakes. Rewrite all four sentences accurately in **Spanish**:\n1. *Mis primas son enganchado al móvil.*\n2. *Piensa antes de subiendo tus fotos.*\n3. *Las redes sociales son muy útil pero peligroso.*\n4. *Te aconsejo que no compartes tu contraseña.*",
        modelAnswer:
          "1. Mis primas están enganchadas al móvil.\n2. Piensa antes de subir tus fotos.\n3. Las redes sociales son muy útiles pero peligrosas.\n4. Te aconsejo que no compartas tu contraseña.",
        markScheme: [
          {
            point: "Corrects *ser* to *estar* AND agrees the participle with feminine plural *mis primas*: *están enganchadas*.",
            keywords: ["estan enganchadas"],
          },
          {
            point: "Replaces gerund *subiendo* with infinitive *subir* directly after preposition *antes de*.",
            keywords: ["antes de subir", "subir"],
          },
          {
            point: "Agrees both adjectives with feminine plural *las redes sociales*: *útiles* and *peligrosas*.",
            keywords: ["utiles", "peligrosas"],
          },
          {
            point: "Changes indicative *compartes* to *tú* present subjunctive *compartas* after *Te aconsejo que*.",
            keywords: ["compartas"],
          },
        ],
        hints: [
          "Check these four rules in order: 1) *ser* vs *estar* + gender/number agreement with *enganchado/a*, 2) verb form after prepositions (*antes de*), 3) feminine plural agreement with *las redes sociales*, 4) WEIRDO recommendation subjunctive (*aconsejar que*).",
          "Watch the written accents on *están* and *útiles*!",
        ],
        commonError:
          "Fixing *son* to *están* while leaving masculine singular *enganchado*, or forgetting to swap *-es* to *-as* in *-ir* verb *compartas*.",
      },
      {
        id: "world-around-us-p4-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "digital-media-and-tech",
        marks: 5,
        question:
          "Edexcel Paper 2 Q7 / Paper 3 Debate Essay (130–150 words in **Spanish**) — Write a balanced evaluative essay answering **«¿Son los teléfonos inteligentes y las redes sociales positivos o negativos para los jóvenes?»**. Hit all five targets in **Spanish**:\n- describe how you currently use digital devices (*ordenador / computadora*, *móvil / celular*) for study or free time\n- present two advantages using *Por un lado…*\n- contrast two serious dangers using *Sin embargo / No obstante, por otro lado…*\n- recount one screen-habit change you made recently in the **preterite**\n- close with a subjunctive safety recommendation (*es aconsejable / imprescindible que…*) AND a future commitment",
        modelAnswer:
          "Hoy en día uso mi móvil y mi ordenador todos los días para hacer los deberes, practicar español y chatear con mis amigos. Por un lado, las ventajas son enormes: la tecnología facilita el aprendizaje en línea y nos permite mantenernos en contacto al instante con familiares en el extranjero, además de concienciar sobre causas solidarias. No obstante, por otro lado, existen peligros graves como el ciberacoso, las noticias falsas y el robo de identidad; además, muchos adolescentes están enganchados a la pantalla y duermen mal. El mes pasado me di cuenta de que perdía demasiado tiempo, así que desinstalé dos aplicaciones adictivas y reduje mi uso diario a una hora. En conclusión, para navegar con seguridad, es aconsejable que los jóvenes configuren su privacidad y no compartan datos personales, y el trimestre que viene apagaré mi celular antes de las diez cada noche.",
        markScheme: [
          {
            point: "Describes current digital routine in the present tense (*uso mi móvil / celular / ordenador / computadora, hacer los deberes, aplicaciones*).",
            keywords: ["movil", "celular", "ordenador", "computadora", "aplicaciones", "uso"],
          },
          {
            point: "Presents two concrete benefits introduced by *Por un lado* (*aprendizaje en línea, mantenerse en contacto, informarse, concienciar*).",
            keywords: ["por un lado", "aprendizaje", "contacto", "informarse", "concienciar"],
          },
          {
            point: "Contrasts two serious risks using *Sin embargo / No obstante, por otro lado* (*ciberacoso, noticias falsas, robo de identidad, enganchados, privacidad*).",
            keywords: ["no obstante", "sin embargo", "ciberacoso", "noticias falsas", "robo de identidad", "enganchados"],
          },
          {
            point: "Narrates a recent past change to screen habits in the Preterite (*desinstalé, reduje, apagué, limité, borré*).",
            keywords: ["desinstale", "reduje", "apague", "limite", "borre", "el mes pasado"],
          },
          {
            point: "Closes with WEIRDO subjunctive safety advice (*configuren, compartan, bloqueen, compartamos*) AND a clear future commitment (*apagaré, pasaré, usaré*).",
            keywords: ["configuren", "compartan", "bloqueen", "compartamos", "apagare", "pasare", "usare"],
          },
        ],
        hints: [
          "Use the 3-step debate architecture from the guide: **Por un lado…** → **No obstante, por otro lado…** → **Es aconsejable que + subjunctive**.",
          "Include a crisp Preterite action (*desinstalé / reduje / apagué*) and a clear Future verb (*apagaré / pasaré*) so you lock in all three time frames!",
        ],
        commonError:
          "Writing a one-sided essay with no contrast connectors, missing the recent past time frame, or using indicative verbs after *es aconsejable que*.",
      },
    ],
  },
];
