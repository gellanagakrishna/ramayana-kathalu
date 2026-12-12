// Story content for the app. Each part follows the same shape:
// listen (Telugu paragraphs + English), little (3-year-old), big (8-year-old),
// india (Discover India), activity (quiz, craft, dinner question).
// Text in [square brackets] inside listen.te is a voice cue: shown on screen, skipped when read aloud.

window.STORIES = [
  {
    id: 1,
    book: "వాల్మీకి రామాయణం · బాలకాండ",
    title: "రామాయణం ఎలా పుట్టింది?",
    titleEn: "How the Ramayana Began",
    sargas: "Sargas 1–4",
    emoji: "🕊️",
    listen: {
      te: [
        "అనగనగా… చాలా చాలా కాలం క్రితం… తమసా అనే ఒక అందమైన నది ఉండేది… ఆ నది ఒడ్డున ఒక చిన్న ఆశ్రమం… అక్కడ ఒక గొప్ప ముని ఉండేవారు… ఆయన పేరు… వాల్మీకి.",
        "ఆశ్రమం చుట్టూ పచ్చని చెట్లు… పక్షుల కిల కిల… నది నీళ్ళ గల గల…",
        "ఒక రోజు ఉదయం… ఆకాశంలో నుంచి ఒక తియ్యని శబ్దం వినిపించింది… టింగ్… టింగ్… వీణ మోగుతోంది! \"నారాయణ… నారాయణ…\" అంటూ ఎవరు వచ్చారో తెలుసా?… నారద మహర్షి! నారదుడు ఎప్పుడూ లోకాలన్నీ తిరుగుతూ ఉంటారు… అందరికీ మంచి విషయాలు చెబుతూ ఉంటారు.",
        "వాల్మీకి ఆయనకు చేతులు జోడించి నమస్కారం చేశారు. తర్వాత ఒక పెద్ద ప్రశ్న అడిగారు…",
        "[వాల్మీకి మెల్లగా, ఆసక్తిగా] \"స్వామీ… ఈ లోకంలో ఇప్పుడు… మంచి గుణాలు ఉన్నవాడు… ధైర్యం ఉన్నవాడు… ఎప్పుడూ నిజమే చెప్పేవాడు… ఇచ్చిన మాట తప్పనివాడు… అలాంటి గొప్ప మనిషి ఎవరైనా ఉన్నారా?\"",
        "నారదుడు చిరునవ్వు నవ్వారు…",
        "[నారదుడు సంతోషంగా] \"ఉన్నాడు వాల్మీకీ… ఉన్నాడు! ఆయన పేరు… శ్రీరాముడు!\"",
        "ఆ తర్వాత నారదుడు రాముడి కథ మొత్తం చిన్నగా చెప్పారు… అయోధ్య అనే అందమైన నగరం… అక్కడ దశరథ మహారాజు… ఆయన పెద్ద కొడుకు రాముడు… రాముడు సీతమ్మను పెళ్ళి చేసుకున్నాడు… తండ్రి మాట నిలబెట్టడానికి అడవికి వెళ్ళాడు… తమ్ముడు లక్ష్మణుడు కూడా తోడుగా వెళ్ళాడు… అడవిలో హనుమంతుడు, వానరులు మంచి స్నేహితులయ్యారు… చివరికి సీతమ్మను తిరిగి తీసుకొచ్చి… అయోధ్యలో మంచి రాజుగా అందరినీ సంతోషంగా చూసుకున్నాడు…",
        "[నారదుడు గర్వంగా] \"రాముడు సముద్రం అంత లోతైన మనసు ఉన్నవాడు… హిమాలయ పర్వతం అంత ధైర్యం ఉన్నవాడు… భూమి అంత ఓర్పు ఉన్నవాడు!\"",
        "వాల్మీకి మనసు ఆనందంతో నిండిపోయింది. నారదుడు మళ్ళీ \"నారాయణ… నారాయణ…\" అంటూ ఆకాశంలోకి ఎగిరిపోయారు… టింగ్… టింగ్…",
        "కొంచెం సేపటి తర్వాత… వాల్మీకి తన శిష్యుడు భరద్వాజుడితో కలిసి తమసా నదికి స్నానానికి వెళ్ళారు.",
        "[వాల్మీకి ప్రశాంతంగా] \"చూడు భరద్వాజా… ఈ నీళ్ళు ఎంత స్వచ్ఛంగా ఉన్నాయో… మంచి మనిషి మనసు లాగా!\"",
        "దగ్గరలో ఒక చెట్టు మీద… రెండు క్రౌంచ పక్షులు… ఒక జంట… సంతోషంగా కలిసి పాడుకుంటున్నాయి… కూ… కూ…",
        "అప్పుడు అనుకోకుండా… ఒక వేటగాడు బాణం వేశాడు… ఒక పక్షి కిందకు పడిపోయింది… రెండో పక్షి చాలా బాధతో పిలుస్తూ ఉంది… కూ… కూ…",
        "వాల్మీకి గుండె కరిగిపోయింది… \"అయ్యో… పాపం పక్షి…\" ఆయన కళ్ళలో నీళ్ళు వచ్చాయి… ఆ బాధలో… ఆ దయలో… ఆయన నోటి నుంచి కొన్ని మాటలు వచ్చాయి… మామూలు మాటలు కాదు… పాటలాగా… లయతో… \"మా నిషాద…\" అంటే… \"ఓ వేటగాడా… ఇలా చేయడం తప్పు!\"",
        "వాల్మీకి ఆశ్చర్యపోయారు…",
        "[వాల్మీకి ఆలోచిస్తూ] \"నా బాధ… ఒక అందమైన పాటలా వచ్చిందే! ఇది శోకం నుంచి పుట్టింది… అందుకే దీని పేరు… శ్లోకం!\"",
        "ఆశ్రమానికి తిరిగి వచ్చాక… ఒక పెద్ద వెలుగు కనిపించింది!… నాలుగు ముఖాల బ్రహ్మదేవుడే స్వయంగా వచ్చారు!",
        "[బ్రహ్మ ప్రేమగా] \"వాల్మీకీ… బాధపడకు. నీ నోటి నుంచి వచ్చిన ఆ శ్లోకం నా సంకల్పం వల్లే వచ్చింది. ఇదే లయలో… శ్రీరాముడి కథ మొత్తం రాయి. ఈ భూమి మీద కొండలు, నదులు ఉన్నంత కాలం… ప్రజలు రామాయణ కథ చెప్పుకుంటూనే ఉంటారు!\"",
        "అలా… వాల్మీకి మహర్షి రామాయణం రాశారు… ఇరవై నాలుగు వేల శ్లోకాలు! అదే మొదటి కావ్యం… అందుకే వాల్మీకిని \"ఆదికవి\" అంటారు… అంటే మొదటి కవి!",
        "ఆ తర్వాత… ఆశ్రమంలో ఇద్దరు చిన్న అన్నదమ్ములు ఉండేవారు… లవుడు… కుశుడు… వాల్మీకి వాళ్ళకు ఈ కథ మొత్తం నేర్పించారు. వాళ్ళు తియ్యని గొంతుతో… వీణ వాయిస్తూ… ఊరూరా పాడారు… అందరూ విని ఆనందించారు… చివరికి శ్రీరాముడి సభలోనే పాడారు! ఆ పిల్లలు ఎవరో తెలుసా?… అది తర్వాత కథల్లో తెలుస్తుంది…",
        "ఈ రోజు కథ ఇంతే… ఒక చిన్న పక్షి మీద దయ… ప్రపంచంలో మొదటి కావ్యం అయ్యింది!",
        "రేపు ఏమి జరిగిందో వినుదాం!"
      ],
      en: [
        "Once upon a time, the sage Valmiki lived in a small ashram by the Tamasa river. One morning, Narada Muni came down from the sky playing his veena and singing \"Narayana, Narayana.\"",
        "Valmiki asked him, \"Is there anyone in the world today who is good, brave, always truthful, and always keeps his promises?\" Narada smiled and said, \"Yes. His name is Sri Rama.\" Then he told Rama's whole story in short: a prince as deep as the ocean, as steady as the Himalayas, and as patient as the Earth.",
        "Later, Valmiki went to bathe in the river with his student Bharadvaja. He saw two krauncha birds singing together. A hunter's arrow hit one of them, and the other bird cried out.",
        "Valmiki's heart filled with sorrow, and words came out of his mouth with a beautiful rhythm. Because it was born from shoka, sorrow, he called it a shloka.",
        "Then Lord Brahma appeared and said, \"Tell the story of Rama in this same rhythm. People will tell it as long as mountains and rivers stand on Earth.\" So Valmiki wrote the Ramayana, twenty-four thousand verses long, and became the Adi Kavi, the first poet.",
        "Two boys, Lava and Kusha, learned it and sang it everywhere, even in Rama's own court. Who were they? We'll find out later!"
      ]
    },
    little: {
      lines: [
        "ఒక తాతగారు ఉన్నారు… పేరు వాల్మీకి.",
        "నారద తాత వచ్చారు… టింగ్ టింగ్ టింగ్!",
        "\"మంచి వాడు ఎవరు?\" … \"రాముడు!\"",
        "చెట్టు మీద రెండు పక్షులు… కూ కూ కూ!",
        "ఒక పక్షికి దెబ్బ తగిలింది… తాతగారు బాధపడ్డారు.",
        "తాతగారు రాముడి పాట రాశారు… లా లా లా!"
      ],
      chant: "జై శ్రీరామ్!",
      chantHint: "Clap and say it together after every line.",
      lesson: "పక్షుల్ని, జంతువుల్ని ప్రేమగా చూడాలి.",
      lessonEn: "Be gentle with birds and animals."
    },
    big: {
      summary: "వాల్మీకి మహర్షి తమసా నది ఒడ్డున ఉన్న ఆశ్రమంలో ఉండేవారు. నారదుడు వచ్చినప్పుడు, లోకంలో అన్ని మంచి గుణాలు ఉన్న మనిషి ఎవరని అడిగారు. నారదుడు శ్రీరాముడి గురించి చెప్పి, ఆయన కథ మొత్తం క్లుప్తంగా వినిపించారు. తర్వాత నది దగ్గర ఒక వేటగాడు క్రౌంచ పక్షిని బాణంతో కొట్టడం వాల్మీకి చూశారు. ఆ బాధలో ఆయన నోటి నుంచి మొదటి శ్లోకం వచ్చింది. బ్రహ్మదేవుడు వచ్చి అదే లయలో రామకథ రాయమని ఆశీర్వదించారు. వాల్మీకి 24,000 శ్లోకాల రామాయణం రాసి లవకుశులకు నేర్పించారు.",
      summaryEn: "Valmiki asked Narada who the most virtuous person was, and Narada told him Rama's story. Seeing a hurt bird, Valmiki spoke the first shloka out of compassion. Brahma blessed him to write the whole Ramayana, which he taught to Lava and Kusha.",
      characters: [
        ["వాల్మీకి", "ఆదికవి. ఆయన మనసు చాలా మెత్తనిది; ఒక చిన్న పక్షి కోసం కూడా ఏడ్చారు.", "The first poet, with a super-soft heart."],
        ["నారదుడు", "వీణతో లోకాలన్నీ తిరిగే ముని.", "The \"news reporter of the universe\" 🎶"],
        ["భరద్వాజుడు", "వాల్మీకి శిష్యుడు. గురువుగారికి సహాయం చేసే మంచి విద్యార్థి.", "Valmiki's helpful student."],
        ["బ్రహ్మదేవుడు", "నాలుగు ముఖాల సృష్టికర్త.", "He can look four ways at once! 👀"],
        ["శ్రీరాముడు", "ఈ కథకు హీరో. నిజం చెప్పడంలో, మాట నిలబెట్టుకోవడంలో నంబర్ 1.", "The hero: always truthful, always keeps his word."],
        ["లవకుశులు", "రామాయణాన్ని పాటగా పాడిన ఇద్దరు చిన్న గాయకులు.", "Two little singers 🎤"]
      ],
      verse: {
        source: "వాల్మీకి రామాయణం 1.1.2: వాల్మీకి నారదుడిని అడిగిన ప్రశ్న",
        text: "కో న్వస్మిన్ సాంప్రతం లోకే గుణవాన్ కశ్చ వీర్యవాన్ ।\nధర్మజ్ఞశ్చ కృతజ్ఞశ్చ సత్యవాక్యో దృఢవ్రతః ॥",
        meaning: "ఇప్పుడు ఈ లోకంలో మంచి గుణాలు ఉన్నవాడు, వీరుడు, ధర్మం తెలిసినవాడు, చేసిన మేలు మరచిపోనివాడు, నిజమే మాట్లాడేవాడు, పట్టుదల ఉన్నవాడు ఎవరు?",
        meaningEn: "Who in this world today is good, brave, knows what is right, is grateful, always truthful, and firm in his promises?",
        note: "ఈ ప్రశ్నకు జవాబే మొత్తం రామాయణం! The whole Ramayana is the answer to this one question."
      },
      lesson: {
        title: "దయ (Compassion)",
        te: "వాల్మీకికి ఒక చిన్న పక్షి మీద వచ్చిన దయ ప్రపంచంలోనే గొప్ప కావ్యాన్ని పుట్టించింది. మన మంచి మనసు కూడా గొప్ప పనులకు మొదలు అవుతుంది.",
        en: "Kindness, even toward a tiny bird, can start something great.",
        today: "🏫 స్కూల్లో ఎవరైనా ఒంటరిగా బాధగా కూర్చుంటే, \"నాతో ఆడుకుంటావా?\" అని అడగండి. 🏠 ఇంట్లో బయట పక్షుల కోసం ఒక గిన్నెలో నీళ్ళు పెట్టండి."
      }
    },
    india: {
      places: [
        ["తమసా నది (Tamasa / Tons river)", "Uttar Pradesh", "వాల్మీకి ఆశ్రమం ఉన్న నది. ఇప్పుడు కూడా ప్రశాంతమైన పల్లెటూళ్ళ మధ్యగా ప్రవహిస్తుంది."],
        ["బిఠూర్ (Bithoor), near Kanpur", "Uttar Pradesh", "వాల్మీకి ఆశ్రమం ఇక్కడే ఉండేదని, లవకుశులు ఇక్కడే పెరిగారని సంప్రదాయ నమ్మకం. ఆశ్రమం, గంగా ఘాట్లు చూడవచ్చు. (Tradition; the text itself doesn't name this place.)"],
        ["అయోధ్య (Ayodhya)", "Uttar Pradesh", "రాముడి జన్మస్థలం, సరయూ నది ఒడ్డున. కొత్త రామ మందిరం, సాయంత్రం సరయూ హారతి."],
        ["భద్రాచలం (Bhadrachalam)", "Telangana", "గోదావరి ఒడ్డున ఉన్న ప్రసిద్ధ సీతారామ ఆలయం."],
        ["ఒంటిమిట్ట (Vontimitta), Kadapa", "Andhra Pradesh", "అందమైన కోదండరామ ఆలయం. ఆంధ్రప్రదేశ్ అధికారిక శ్రీరామనవమి కల్యాణం వెన్నెల రాత్రిలో ఇక్కడ జరుగుతుంది."]
      ],
      festivals: [
        "<b>శ్రీరామనవమి</b>: భద్రాచలంలో సీతారామ కల్యాణం, ముత్యాల తలంబ్రాలు. ఇళ్ళలో పానకం, వడపప్పు!",
        "<b>వాల్మీకి జయంతి</b>: ఆశ్వయుజ పౌర్ణమి రోజు ఆదికవిని గుర్తు చేసుకుంటారు.",
        "<b>రామాయణ పారాయణం</b>: చాలా తెలుగు కుటుంబాలు రోజూ కొంచెం చదువుతారు. కొందరు ప్రత్యేకంగా సుందరకాండ చదువుతారు."
      ],
      culture: [
        "<b>బుర్రకథ</b>: తంబుర పట్టుకొని, \"తందానా తాన\" అంటూ రామకథ చెబుతారు.",
        "<b>తోలుబొమ్మలాట</b>: రంగు రంగుల తోలు బొమ్మలతో దీపం వెలుగులో రామాయణం. అనంతపురం జిల్లా నిమ్మలకుంట ఈ బొమ్మలకు ప్రసిద్ధి.",
        "<b>కూచిపూడి</b>: సీతా కల్యాణం వంటి ఘట్టాలు నాట్యంగా.",
        "<b>భక్త రామదాసు</b> (కంచెర్ల గోపన్న) భద్రాచలం ఆలయం కట్టించి కీర్తనలు రాశారు. <b>త్యాగరాజు</b> రాముడి మీద వందలాది కీర్తనలు రాశారు."
      ],
      versions: [
        "<b>Telugu:</b> రంగనాథ రామాయణం (ద్విపద), మొల్ల రామాయణం (16th-century poet Atukuri Molla)",
        "<b>Tamil:</b> కంబ రామాయణం · <b>Hindi/Awadhi:</b> తులసీదాసు రామచరితమానస్",
        "<b>Thailand:</b> Ramakien · <b>Indonesia:</b> Kakawin Ramayana and shadow puppets"
      ],
      original: "Narada's visit and his short telling of Rama's story, the river compared to a good person's mind, the krauncha birds, the first shloka, Brahma's blessing, and Lava and Kusha singing the Ramayana.",
      later: "The popular story that Valmiki was once a robber named Ratnakara who chanted \"మరా మరా\" (which turns into \"రామ\") comes from later Puranic and folk retellings. Valmiki's Ramayana itself doesn't tell it."
    },
    activity: {
      quiz: [
        ["Easy", "వీణ వాయిస్తూ \"నారాయణ నారాయణ\" అనేది ఎవరు?", "నారదుడు (Narada)"],
        ["Medium", "నది దగ్గర వాల్మీకి ఏ పక్షులను చూశారు?", "క్రౌంచ పక్షులు (Krauncha birds)"],
        ["Harder", "\"శ్లోకం\" అనే పేరు ఎలా వచ్చింది?", "శోకం (బాధ) నుంచి పుట్టింది కాబట్టి. It was born from shoka, sorrow."]
      ],
      craft: {
        title: "Two Krauncha Birds: paper-plate art",
        text: "Fold a paper plate in half to make a bird's body. Add paper feathers and googly eyes, and make two of them, a pair. Paint a blue river (Tamasa) on a big sheet and stick the birds on a tree beside it. The 3-year-old paints; the 8-year-old writes \"మా నిషాద\" or \"Adi Kavi\" at the top."
      },
      dinner: {
        te: "వాల్మీకి ఒక పక్షి కోసం బాధపడ్డారు. ఈ రోజు నువ్వు ఎవరి మీద, లేదా దేని మీద దయ చూపించావు?",
        en: "Valmiki felt sad for a little bird. Who or what were you kind to today?"
      }
    },
    next: "Next: Ayodhya, King Dasharatha, the Putrakameshti yagna, and the birth of four princes!"
  },

  {
    id: 2,
    book: "వాల్మీకి రామాయణం · బాలకాండ",
    title: "నలుగురు రాకుమారుల జననం",
    titleEn: "Birth of the Four Princes",
    sargas: "Sargas 5–18",
    emoji: "👶",
    listen: {
      te: [
        "అనగనగా… సరయూ అనే నది ఒడ్డున… ఒక పెద్ద, అందమైన నగరం ఉండేది… దాని పేరు… అయోధ్య!",
        "అయోధ్యలో వెడల్పాటి వీధులు… ప్రతి వీధిలో పూలు… నీళ్ళు చల్లి శుభ్రంగా… ఎత్తైన మేడలు… గుర్రాల టక టక… ఏనుగుల ఘీంకారం… ఢమ ఢమ ఢమ డోళ్ళు… అక్కడ ఎవరూ పేదవాళ్ళు లేరు… ఎవరూ అబద్ధం చెప్పరు… అందరూ సంతోషంగా ఉండేవారు.",
        "ఆ నగరానికి రాజు… దశరథ మహారాజు. చాలా మంచి రాజు… ప్రజలను తన పిల్లల్లా చూసుకునేవాడు. ఆయనకు ముగ్గురు రాణులు… కౌసల్య… సుమిత్ర… కైకేయి.",
        "కానీ… దశరథుడికి ఒక చిన్న బాధ ఉండేది… [దశరథుడు నిట్టూరుస్తూ] \"నాకు అన్నీ ఉన్నాయి… కానీ ఇంట్లో ఆడుకునే పిల్లలు లేరే…\"",
        "అప్పుడు ఆయన ఒక నిర్ణయం తీసుకున్నారు… \"దేవుళ్ళను ప్రార్థిస్తూ ఒక గొప్ప యజ్ఞం చేస్తాను!\"",
        "ఆయన మంత్రి సుమంత్రుడు ఒక రహస్యం చెప్పాడు… [సుమంత్రుడు మెల్లగా] \"మహారాజా… చాలా కాలం క్రితం సనత్కుమార మహర్షి ఒక మాట చెప్పారు. ఋష్యశృంగుడు అనే ముని వచ్చి యజ్ఞం చేస్తే… మీకు పిల్లలు పుడతారు అని!\"",
        "ఋష్యశృంగుడు ఎవరో తెలుసా?… అడవిలో పెరిగిన ఒక ముని… ఆయన ఎక్కడికి వెళ్తే అక్కడ వర్షం కురుస్తుంది! టప టప టప…",
        "దశరథుడు స్వయంగా వెళ్ళి… ఋష్యశృంగుడిని గౌరవంగా అయోధ్యకు తీసుకొచ్చారు.",
        "ముందు ఒక పెద్ద అశ్వమేధ యజ్ఞం జరిగింది… తర్వాత పిల్లల కోసం ప్రత్యేకమైన యజ్ఞం… పుత్రకామేష్టి! అగ్ని గుండంలో మంటలు… భగ భగ… మంత్రాలు… ఓం… ఓం… స్వాహా!",
        "అదే సమయంలో… పైన స్వర్గంలో… దేవతలందరూ బ్రహ్మదేవుడి దగ్గరికి వెళ్ళారు.",
        "[దేవతలు దిగులుగా] \"స్వామీ… రావణుడు అనే రాక్షసరాజు అందరినీ భయపెడుతున్నాడు. మీరు ఇచ్చిన వరం వల్ల దేవతలు అతన్ని గెలవలేరు!\"",
        "బ్రహ్మ ఆలోచించారు… \"రావణుడు మనుషులను చిన్నవాళ్ళు అనుకున్నాడు… మనుషుల నుంచి రక్షణ అడగలేదు!\"",
        "అప్పుడు… శంఖం, చక్రం పట్టుకొని… పసుపు పట్టు బట్టలతో… గరుడ వాహనం మీద… శ్రీమహావిష్ణువు వచ్చారు!",
        "[విష్ణువు ప్రశాంతంగా, ధైర్యంగా] \"భయపడకండి… నేను భూమి మీద మనిషిగా పుడతాను… దశరథ మహారాజు కొడుకుగా!\"",
        "దేవతలు సంతోషంగా చప్పట్లు కొట్టారు!… బ్రహ్మ మరో మాట చెప్పారు… \"విష్ణువుకు సహాయంగా… మీరందరూ బలమైన వానరుల రూపంలో పుట్టండి!\" అలా వాయుదేవుడి అంశతో… హనుమంతుడు పుట్టాడు!",
        "ఇప్పుడు మళ్ళీ అయోధ్యకు వద్దాం… యజ్ఞ గుండంలో నుంచి… ఒక పెద్ద వెలుగు! మెరిసే దివ్య పురుషుడు బయటకు వచ్చాడు… చేతిలో బంగారు పాత్ర… అందులో… పాయసం!",
        "[దివ్య పురుషుడు గంభీరంగా] \"రాజా… దేవతలు పంపిన ఈ పాయసం మీ రాణులకు ఇవ్వండి. మీకు పిల్లలు పుడతారు!\"",
        "దశరథుడు చాలా సంతోషంగా… కౌసల్యకు సగం ఇచ్చారు… మిగిలినదాంట్లో సుమిత్రకు కొంత… కైకేయికి కొంత… మళ్ళీ సుమిత్రకు ఇంకొంత ఇచ్చారు.",
        "కొన్ని నెలలు గడిచాయి… వసంత కాలం… చైత్ర మాసం… నవమి తిథి… ఆ రోజు…",
        "కౌసల్యకు ఒక చక్కని బాబు పుట్టాడు… శ్రీరాముడు! కైకేయికి… భరతుడు! సుమిత్రకు… ఇద్దరు కవలలు… లక్ష్మణుడు, శత్రుఘ్నుడు!",
        "అయోధ్య అంతా పండుగ! డోళ్ళు ఢమ ఢమ… సన్నాయి… ప్రజలు నాట్యం చేశారు… ఆకాశం నుంచి దేవతలు పూల వర్షం కురిపించారు…",
        "కులగురువు వసిష్ఠ మహర్షి నలుగురికీ పేర్లు పెట్టారు… రామ… లక్ష్మణ… భరత… శత్రుఘ్న…",
        "నలుగురు అన్నదమ్ములు కలిసి పెరిగారు… చదువు నేర్చుకున్నారు… గుర్రపు స్వారీ… విల్లు, బాణాలు… రాముడు పెద్దవాడు… అందరినీ ప్రేమగా చూసుకునేవాడు. లక్ష్మణుడు ఎప్పుడూ రాముడి వెనకే… నీడలా! భరతుడితో ఎప్పుడూ శత్రుఘ్నుడు…",
        "ఒక రోజు… రాజభవనం గుమ్మం దగ్గర… ఒక గొప్ప, తేజస్సుగల ముని వచ్చి నిలబడ్డారు… ఆయన పేరు… విశ్వామిత్రుడు!… ఆయన ఎందుకు వచ్చారు?…",
        "ఈ రోజు కథ ఇంతే… ఒక యజ్ఞం, ఒక పాయసం… నలుగురు బంగారు రాకుమారులు!",
        "రేపు ఏమి జరిగిందో వినుదాం!"
      ],
      en: [
        "On the banks of the Sarayu river stood Ayodhya, a beautiful city with flower-lined streets, tall palaces and happy people. Its kind king, Dasharatha, had three queens: Kausalya, Sumitra and Kaikeyi. But he was sad because he had no children.",
        "His minister Sumantra remembered an old prophecy: if the sage Rishyashringa, who brought rain wherever he went, performed a yagna, the king would have sons. Dasharatha invited him, and they performed the Ashvamedha and then the Putrakameshti yagna.",
        "Meanwhile, the gods went to Brahma, worried about Ravana. Because of Brahma's boon, no god could defeat him, but Ravana had thought humans too weak to bother asking protection from. So Lord Vishnu promised to be born as a human, Dasharatha's son. The gods were also born as mighty vanaras to help him, and Hanuman was born from Vayu, the wind god.",
        "From the sacred fire, a shining being rose with a golden bowl of payasam for the queens. In the month of Chaitra, on the ninth day, Navami, Rama was born to Kausalya, Bharata to Kaikeyi, and twins Lakshmana and Shatrughna to Sumitra.",
        "Ayodhya celebrated, the gods showered flowers, and sage Vasishtha named the boys. Lakshmana followed Rama like a shadow, and Shatrughna stayed close to Bharata.",
        "Then one day, a great sage arrived at the palace door. It was Vishwamitra! Why had he come?"
      ]
    },
    little: {
      lines: [
        "దశరథ తాతకి పిల్లలు లేరు… బాధ.",
        "పెద్ద మంట… భగ భగ… యజ్ఞం!",
        "మంటలోంచి పాయసం వచ్చింది… యమ్ యమ్!",
        "ఒకరు… ఇద్దరు… ముగ్గురు… నలుగురు బాబులు! 👶👶👶👶",
        "రాముడు… లక్ష్మణుడు… భరతుడు… శత్రుఘ్నుడు!",
        "ఢమ ఢమ డోళ్ళు… అందరూ డాన్స్! 💃"
      ],
      chant: "రామ లక్ష్మణ భరత శత్రుఘ్న… జై శ్రీరామ్!",
      chantHint: "Count the four princes on four fingers!",
      lesson: "అన్నదమ్ములు, అక్కచెల్లెళ్ళు ప్రేమగా కలిసి ఆడుకోవాలి.",
      lessonEn: "Brothers and sisters love and share."
    },
    big: {
      summary: "అయోధ్య రాజు దశరథుడు చాలా మంచి రాజు, కానీ ఆయనకు పిల్లలు లేరు. మంత్రి సుమంత్రుడి సలహాతో ఋష్యశృంగ మహర్షిని పిలిచి అశ్వమేధ యజ్ఞం, తర్వాత పుత్రకామేష్టి యజ్ఞం చేశారు. అదే సమయంలో రావణుడి బాధ నుంచి కాపాడమని దేవతలు బ్రహ్మను ప్రార్థించారు. విష్ణువు మనిషిగా పుడతానని మాట ఇచ్చారు; దేవతలు వానరులుగా పుట్టారు. యజ్ఞ అగ్నిలో నుంచి దివ్య పురుషుడు వచ్చి పాయసం ఇచ్చాడు. చైత్ర శుద్ధ నవమి నాడు రాముడు, తర్వాత భరత, లక్ష్మణ, శత్రుఘ్నులు పుట్టారు. చివర్లో విశ్వామిత్ర మహర్షి అయోధ్యకు వచ్చారు.",
      summaryEn: "King Dasharatha performed a great yagna for children. Vishnu agreed to be born as a human to stop Ravana. The payasam from the sacred fire led to the birth of four princes, and Rama was born on Chaitra Navami.",
      characters: [
        ["దశరథుడు", "అయోధ్య రాజు. \"దశ రథ\" అంటే పది దిక్కులకూ రథం నడపగలవాడు!", "King of Ayodhya 🏇"],
        ["కౌసల్య, సుమిత్ర, కైకేయి", "ముగ్గురు రాణులు. సుమిత్రకు కవల పిల్లలు!", "The three queens 👯"],
        ["సుమంత్రుడు", "పాత కథలన్నీ గుర్తుంచుకునే తెలివైన మంత్రి.", "The \"memory master\" 🧠"],
        ["ఋష్యశృంగుడు", "ఆయన వెళ్ళిన చోటల్లా వర్షం!", "The rain-bringing sage 🌧️"],
        ["వసిష్ఠుడు", "రాజ కుటుంబ గురువు, నలుగురికీ పేర్లు పెట్టారు.", "The family guru"],
        ["రామ, లక్ష్మణ, భరత, శత్రుఘ్న", "రాముడు అందరి మనసు గెలిచేవాడు; లక్ష్మణుడు రాముడి నీడ; భరతుడు మంచి మనసున్నవాడు; శత్రుఘ్నుడు భరతుడి తోడు.", "The four princes"],
        ["విశ్వామిత్రుడు", "తేజస్సుతో వెలిగే గొప్ప ముని.", "Next part's surprise guest ✨"]
      ],
      verse: {
        source: "వాల్మీకి రామాయణం 1.18.8: రాముడు పుట్టిన రోజు",
        text: "తతో యజ్ఞే సమాప్తే తు ఋతూనాం షట్ సమత్యయుః ।\nతతశ్చ ద్వాదశే మాసే చైత్రే నావమికే తిథౌ ॥",
        meaning: "యజ్ఞం పూర్తయ్యాక ఆరు ఋతువులు గడిచాయి. ఆ తర్వాత పన్నెండో నెలలో, చైత్ర మాసంలో, నవమి తిథి నాడు (శ్రీరాముడు పుట్టాడు).",
        meaningEn: "After the yagna ended, six seasons passed. Then, in the twelfth month, Chaitra, on the ninth day (Navami), Rama was born.",
        note: "అందుకే మనం శ్రీరామనవమి జరుపుకుంటాం! That's why we celebrate Sri Rama Navami."
      },
      lesson: {
        title: "ఓపిక, కుటుంబ ప్రేమ (Patience and family)",
        te: "దశరథుడు బాధపడి కూర్చోలేదు. పెద్దల సలహా విని, ఓపికగా ప్రయత్నించారు. నలుగురు అన్నదమ్ములు ఒకరికొకరు తోడుగా ఉన్నారు.",
        en: "Don't give up: listen to wise people and keep trying. And stick by your family.",
        today: "🏠 లక్ష్మణుడిలా ఇంట్లో తమ్ముడికి/చెల్లికి ఒక పనిలో సహాయం చేయండి (shoes వేసుకోవడం, toys సర్దడం). 🏫 స్కూల్లో ఏదైనా కష్టంగా అనిపిస్తే, teacher సలహా అడిగి మళ్ళీ ప్రయత్నించండి."
      }
    },
    india: {
      places: [
        ["అయోధ్య (Ayodhya)", "Uttar Pradesh", "సరయూ నది ఒడ్డున. రామ మందిరం, కనక భవనం, హనుమాన్ గఢీ, సరయూ హారతి. దీపావళికి లక్షల దీపాలు! 🪔"],
        ["మఖౌడా (Makhauda), Basti district", "Uttar Pradesh", "పుత్రకామేష్టి యజ్ఞం ఇక్కడే జరిగిందని స్థానిక సంప్రదాయం. (Tradition, not stated in the text.)"],
        ["శృంగేరి / కిగ్గ (Sringeri / Kigga)", "Karnataka", "ఋష్యశృంగుడి పేరుతో అనుబంధం ఉందని నమ్మకం; కిగ్గలో ఋష్యశృంగేశ్వర ఆలయం. పచ్చని కొండలు, తుంగ నది. (Tradition.)"],
        ["భద్రాచలం & ఒంటిమిట్ట", "Telangana & Andhra Pradesh", "శ్రీరామనవమి కల్యాణ వేడుకలకు ప్రసిద్ధి."]
      ],
      festivals: [
        "<b>శ్రీరామనవమి</b> (చైత్ర శుద్ధ నవమి): ఈ భాగమే ఈ పండుగకు మూలం! పానకం (బెల్లం, మిరియాలు, యాలకులు), వడపప్పు. ఊళ్ళలో పందిళ్ళు, సీతారామ కల్యాణం, హరికథలు.",
        "<b>బారసాల / నామకరణం</b>: వసిష్ఠుడు పేర్లు పెట్టినట్టే, తెలుగు ఇళ్ళలో బిడ్డను ఉయ్యాలలో వేసి పేరు పెడతారు. Ask grandparents about your own naming ceremony!",
        "<b>ఉయ్యాల పాటలు</b>: అమ్మమ్మలు పాడే జోల పాటల్లో \"రామ\" పేరు తరచుగా వస్తుంది."
      ],
      culture: [
        "చాలా తెలుగు ఊళ్ళలో <b>రామాలయం</b> ఊరి మధ్యలో ఉంటుంది. శ్రీరామనవమి ఊరంతా కలిసి చేసే పండుగ.",
        "<b>హరికథ</b>, <b>బుర్రకథ</b>లలో \"రామ జననం\" ఒక ఇష్టమైన ఘట్టం.",
        "<b>భక్త రామదాసు</b> కీర్తనలు రామనవమి నాడు ఎక్కువగా పాడతారు."
      ],
      versions: [
        "In many later retellings, <b>Shanta</b> is Dasharatha's own daughter, adopted by King Romapada, who marries Rishyashringa. In the commonly read Valmiki text she is introduced as Romapada's daughter.",
        "Some folk tales say a bird carried away a bit of Kaikeyi's payasam and dropped it to <b>Anjana</b>, and that's how Hanuman was born. In Valmiki's text Hanuman is born as the son of Vayu.",
        "🇹🇭 In Thailand's <b>Ramakien</b>, Rama is <i>Phra Ram</i> and Ravana is <i>Thotsakan</i>."
      ],
      original: "Ayodhya's description, Sumantra recalling the prophecy, Rishyashringa, the Ashvamedha and Putrakameshti yagnas, the gods' prayer about Ravana, Vishnu's promise, the vanaras (including Hanuman from Vayu), the payasam shares, the birth on Chaitra Navami, Vasishtha naming the boys, and Vishwamitra's arrival.",
      later: "Shanta as Dasharatha's daughter, and Hanuman's birth from a bird-carried share of payasam, come from later and folk versions."
    },
    activity: {
      quiz: [
        ["Easy", "దశరథుడికి ఎంత మంది కొడుకులు పుట్టారు? వాళ్ళ పేర్లు చెప్పండి.", "నలుగురు: రామ, లక్ష్మణ, భరత, శత్రుఘ్న"],
        ["Medium", "ఏ రాణికి కవల పిల్లలు పుట్టారు?", "సుమిత్ర (లక్ష్మణుడు & శత్రుఘ్నుడు)"],
        ["Harder", "రావణుడిని దేవతలు ఎందుకు గెలవలేకపోయారు? విష్ణువు మనిషిగా ఎందుకు పుట్టారు?", "బ్రహ్మ వరం వల్ల దేవతలు అతన్ని గెలవలేరు. రావణుడు మనుషులను చిన్నవాళ్ళు అనుకుని వాళ్ళ నుంచి రక్షణ అడగలేదు. Never think anyone is \"too small\"!"]
      ],
      craft: {
        title: "Four Princes finger puppets (+ make పానకం together!)",
        text: "Roll four small paper strips into rings that fit on fingers. Draw four smiling faces with little gold paper crowns, and write రామ, లక్ష్మణ, భరత, శత్రుఘ్న. The 3-year-old wiggles each finger while you say the names; the 8-year-old makes a fifth puppet, Vishwamitra with a long beard, for next time. Bonus: make పానకం, jaggery water with a pinch of pepper and cardamom (an adult handles the pepper)."
      },
      dinner: {
        te: "లక్ష్మణుడు ఎప్పుడూ రాముడి పక్కనే ఉండేవాడు. మన కుటుంబంలో నీకు ఎప్పుడూ తోడుగా ఉండేది ఎవరు? నువ్వు ఎవరికి తోడుగా ఉంటావు?",
        en: "Lakshmana always stayed by Rama's side. Who in our family is always there for you, and who are you there for?"
      }
    },
    next: "Next: Why did Vishwamitra come? Rama and Lakshmana go to the forest, learn the mantras Bala and Atibala, and protect the rishis' yagna!"
  }
];
