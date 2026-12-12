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
  },

  {
    id: 3,
    book: "వాల్మీకి రామాయణం · బాలకాండ",
    title: "విశ్వామిత్రుడితో అడవికి",
    titleEn: "Into the Forest with Vishwamitra",
    sargas: "Sargas 18–30",
    emoji: "🏹",
    listen: {
      te: [
        "అనగనగా… అయోధ్య రాజభవనం గుమ్మం దగ్గర… తేజస్సుతో వెలిగిపోతున్న ఒక ముని నిలబడి ఉన్నారు… ఆయనే… విశ్వామిత్ర మహర్షి!",
        "దశరథుడు సంతోషంగా పరుగెత్తుకుంటూ ఎదురెళ్ళారు… [దశరథుడు ఆనందంగా] \"స్వామీ! మీరు రావడం మా అదృష్టం! మీకు ఏం కావాలన్నా ఇస్తాను… మాట ఇస్తున్నాను!\"",
        "[విశ్వామిత్రుడు గంభీరంగా] \"రాజా… నేను ఒక యజ్ఞం చేస్తున్నాను. మారీచుడు, సుబాహుడు అనే ఇద్దరు రాక్షసులు వచ్చి దాన్ని పాడు చేస్తున్నారు. యజ్ఞాన్ని కాపాడడానికి… నీ పెద్ద కొడుకు రాముణ్ణి నాతో పంపు. పది రోజులు చాలు.\"",
        "దశరథుడి గుండె దడ దడ లాడింది… [దశరథుడు వణుకుతూ] \"స్వామీ… నా రాముడికి ఇంకా పదహారేళ్ళు కూడా నిండలేదు… నా సైన్యం మొత్తం పంపుతాను… కావాలంటే నేనే వస్తాను… కానీ రాముణ్ణి వదిలి ఉండలేను…\"",
        "విశ్వామిత్రుడికి కోపం వచ్చింది… [విశ్వామిత్రుడు కోపంగా] \"మాట ఇచ్చి… వెనక్కి తీసుకుంటావా రాజా?\" ఆ కోపానికి భూమి కూడా వణికింది… గడ గడ…",
        "అప్పుడు కులగురువు వసిష్ఠుడు మెల్లగా చెప్పారు… [వసిష్ఠుడు ప్రశాంతంగా] \"రాజా… ఇచ్చిన మాట తప్పకూడదు. విశ్వామిత్రుడి దగ్గర రాముడు చాలా క్షేమంగా ఉంటాడు. ఆయనకు ఎన్నో దివ్య అస్త్రాలు తెలుసు… రాముడు ఎంతో నేర్చుకుంటాడు.\"",
        "దశరథుడు ఒప్పుకున్నారు… రాముడిని, లక్ష్మణుడిని దగ్గరికి తీసుకుని దీవించారు… అన్నదమ్ములిద్దరూ విల్లు, బాణాలు పట్టుకొని… విశ్వామిత్రుడి వెనక నడిచారు… చల్లని గాలి వీచింది… ఆకాశం నుంచి పూల వర్షం… దేవ దుందుభులు ఢమ ఢమ…",
        "సరయూ నది ఒడ్డుకు చేరాక… [విశ్వామిత్రుడు ప్రేమగా] \"రామా… నీళ్ళతో ఆచమనం చేసి కూర్చో. నీకు రెండు మంత్రాలు నేర్పిస్తాను… బల… అతిబల… వీటితో నీకు ఆకలి ఉండదు… దాహం ఉండదు… అలసట ఉండదు!\"",
        "రాముడు శ్రద్ధగా నేర్చుకున్నాడు… ఆ రాత్రి… ముగ్గురూ నది ఒడ్డున గడ్డి పడకల మీద హాయిగా నిద్రపోయారు… నక్షత్రాలు మిణుకు మిణుకు…",
        "తెల్లవారుతోంది… పక్షులు కిల కిల… అప్పుడు విశ్వామిత్రుడు మెల్లగా రాముణ్ణి లేపారు… [విశ్వామిత్రుడు మృదువుగా] \"కౌసల్యా సుప్రజా రామ… పూర్వా సంధ్యా ప్రవర్తతే…\" అంటే… \"కౌసల్య ముద్దుల కొడుకా రామా… తెల్లవారుతోంది… లే నాయనా!\"",
        "తెలుసా?… ఈ శ్లోకమే ఈ రోజు కూడా ప్రతి ఉదయం తిరుమలలో వినిపించే సుప్రభాతానికి మొదటి వరుస!",
        "ముగ్గురూ నడుస్తూ… గంగా నది, సరయూ నది కలిసే చోటుకి వచ్చారు… నీళ్ళు ఢీకొనే శబ్దం… గల గల… ఘోష ఘోష… పడవలో గంగను దాటారు… తెడ్డు చప్పుడు… చుప్ చుప్…",
        "అవతల ఒక దట్టమైన చీకటి అడవి… కీచు కీచు కీచురాళ్ళు… [విశ్వామిత్రుడు] \"రామా… ఒకప్పుడు ఇది పచ్చని, అందమైన ప్రదేశం. ఇప్పుడు తాటకి అనే యక్షిణి… వెయ్యి ఏనుగుల బలంతో… ఇక్కడ అందరినీ భయపెడుతోంది. ఈ అడవిని మళ్ళీ సురక్షితంగా చేయాలి.\"",
        "[రాముడు వినయంగా] \"గురువుగారూ… మీ మాట వినమని మా నాన్నగారు చెప్పారు. మీరు చెప్పినట్టే చేస్తాను.\"",
        "రాముడు విల్లు నారిని లాగి వదిలాడు… టంగ్!!! ఆ శబ్దం అడవి అంతా మారుమోగింది… తాటకి గర్జిస్తూ వచ్చింది… దుమ్ము తుఫాను… వూష్ వూష్… కానీ రాముడు అస్సలు భయపడలేదు… ధైర్యంగా నిలబడి… తన బాణాలతో ఆమెను ఆపేశాడు…",
        "అంతే… అడవిలో మళ్ళీ ప్రశాంతత… సూర్యుడి వెలుగు… పక్షులు మళ్ళీ పాడాయి… ఆ ప్రదేశం మళ్ళీ అందంగా మారింది…",
        "విశ్వామిత్రుడు చాలా సంతోషించారు… రాముడికి ఎన్నో దివ్య అస్త్రాలు ఇచ్చారు… అవి మెరిసే వెలుగుల్లా వచ్చి… [అస్త్రాలు గౌరవంగా] \"రామా… మేము నీ సేవకులం! ఎప్పుడు పిలిచినా వస్తాం!\" అన్నాయి…",
        "తర్వాత వాళ్ళు సిద్ధాశ్రమం చేరారు… విశ్వామిత్రుడు చెప్పారు… \"ఒకప్పుడు విష్ణువు వామనుడిగా ఇక్కడే తపస్సు చేశారు!\" అక్కడ యజ్ఞం మొదలైంది… ఓం… స్వాహా…",
        "రాముడు, లక్ష్మణుడు… ఆరు పగళ్ళు, ఆరు రాత్రులు… కనురెప్ప వేయకుండా… విల్లు పట్టుకొని… యజ్ఞానికి కాపలా కాశారు…",
        "ఆరో రోజు… ఆకాశం ఒక్కసారిగా చీకటి అయింది… మారీచుడు, సుబాహుడు వచ్చారు! రాముడు మానవాస్త్రం వేశాడు… వూష్!!! మారీచుడు గాలిలో ఆకులా ఎగిరిపోయి… ఎంతో దూరంలో… సముద్రంలో పడ్డాడు! తర్వాత రాముడు సుబాహుడిని కూడా ఓడించాడు…",
        "యజ్ఞం చక్కగా పూర్తయింది! మునులందరూ చప్పట్లు కొట్టి దీవించారు… [విశ్వామిత్రుడు గర్వంగా] \"రామా… నువ్వు నీ పని పూర్తి చేశావు! ఈ ఆశ్రమం పేరు సిద్ధాశ్రమం… ఈ రోజు నిజంగానే సిద్ధి పొందింది!\"",
        "మారీచుడు ఏమయ్యాడు?… అతను మళ్ళీ తర్వాత కథలో కనిపిస్తాడు… గుర్తుంచుకోండి!",
        "ఈ రోజు కథ ఇంతే… గురువు మాట విన్న రాముడు… ధైర్యంగా అడవిని, యజ్ఞాన్ని కాపాడాడు!",
        "రేపు ఏమి జరిగిందో వినుదాం!"
      ],
      en: [
        "The great sage Vishwamitra arrived at Ayodhya. King Dasharatha welcomed him joyfully and promised to give him anything he asked. Vishwamitra said, \"Two rakshasas, Maricha and Subahu, keep spoiling my yagna. Send Rama with me to protect it. Ten days are enough.\"",
        "Dasharatha's heart trembled. \"Rama is not even sixteen! Take my army, take me, but not Rama.\" Vishwamitra grew angry that the king was taking back his word, and the earth itself shook. Then sage Vasishtha gently reminded the king that a promise must be kept, and that Rama would be safe and would learn a great deal from Vishwamitra.",
        "So Rama and Lakshmana set off with the sage, and flowers rained from the sky. On the bank of the Sarayu, Vishwamitra taught Rama two mantras, Bala and Atibala, which keep away hunger, thirst and tiredness. At dawn he woke Rama with the words \"Kausalya supraja Rama…\", the same line that begins the Suprabhatam sung at Tirumala every morning.",
        "They crossed the Ganga and reached a dark forest troubled by Tataka, a yakshini with the strength of a thousand elephants. Rama said, \"My father asked me to obey you, Guru.\" He twanged his bowstring, stood bravely, and stopped her with his arrows. The forest became peaceful and beautiful again.",
        "Pleased, Vishwamitra gave Rama many divine weapons, which appeared like shining lights and promised to come whenever he called. At Siddhashrama, where Vishnu as Vamana once lived, Rama and Lakshmana guarded the yagna for six days and nights without sleeping.",
        "On the sixth day Maricha and Subahu came. Rama's Manava astra blew Maricha far away into the ocean like a leaf in the wind, and Rama defeated Subahu. The yagna was completed and the sages blessed the brothers. Remember Maricha: he comes back later in the story!"
      ]
    },
    little: {
      lines: [
        "ఒక ముని తాత వచ్చారు… పేరు విశ్వామిత్రుడు.",
        "\"రాముడిని నాతో పంపండి!\"",
        "రాముడు, లక్ష్మణుడు… నడక నడక నడక… 🚶🚶",
        "తెల్లవారింది… \"రామా, లే!\" ☀️",
        "విల్లు… టంగ్! రాముడు చాలా ధైర్యవంతుడు! 🏹",
        "మునుల పూజ పూర్తయింది… అందరూ హ్యాపీ! 😊"
      ],
      chant: "కౌసల్యా సుప్రజా రామా!",
      chantHint: "Say it every morning to wake each other up, just like Vishwamitra woke Rama! ☀️",
      lesson: "గురువుగారి మాట వినాలి. ధైర్యంగా ఉండాలి.",
      lessonEn: "Listen to your teacher, and be brave."
    },
    big: {
      summary: "విశ్వామిత్ర మహర్షి అయోధ్యకు వచ్చి, తన యజ్ఞాన్ని మారీచ సుబాహులనే రాక్షసుల నుంచి కాపాడడానికి రాముణ్ణి పంపమని అడిగారు. దశరథుడు మొదట భయపడ్డారు, కానీ వసిష్ఠుడి సలహాతో ఇచ్చిన మాట నిలబెట్టుకున్నారు. దారిలో విశ్వామిత్రుడు రాముడికి బల, అతిబల మంత్రాలు నేర్పించారు. రాముడు తాటకిని ఆపి, ఆ అడవిని మళ్ళీ సురక్షితంగా చేశాడు. విశ్వామిత్రుడు రాముడికి దివ్య అస్త్రాలు ఇచ్చారు. సిద్ధాశ్రమంలో రామలక్ష్మణులు ఆరు రోజులు కాపలా కాశారు. రాముడు మారీచుడిని సముద్రంలోకి విసిరేసి, సుబాహుడిని ఓడించి యజ్ఞాన్ని పూర్తి చేయించాడు.",
      summaryEn: "Vishwamitra asked for Rama's help to protect his yagna. Dasharatha kept his promise on Vasishtha's advice. Rama learned the Bala and Atibala mantras, made Tataka's forest safe, received divine weapons, and guarded the yagna until it was completed.",
      characters: [
        ["విశ్వామిత్రుడు", "ఒకప్పుడు రాజు, తర్వాత గొప్ప తపస్సుతో మహర్షి అయ్యారు. ఆయనకు కోపం ఎక్కువ, కానీ రాముడి మీద చాలా ప్రేమ.", "A king who became a great sage: strict but loving 🧙"],
        ["దశరథుడు", "రాముణ్ణి పంపడానికి భయపడ్డ ప్రేమగల నాన్న.", "A worried, loving dad 💛"],
        ["వసిష్ఠుడు", "ఇచ్చిన మాట నిలబెట్టుకోమని రాజుకు గుర్తు చేసిన గురువు.", "The calm voice of wisdom"],
        ["రాముడు", "గురువు మాట విన్నాడు, ధైర్యంగా నిలబడ్డాడు.", "Brave and obedient 🏹"],
        ["లక్ష్మణుడు", "అన్న పక్కనే ఆరు రాత్రులు నిద్రపోకుండా కాపలా.", "The never-sleeping guard 👀"],
        ["తాటకి", "వెయ్యి ఏనుగుల బలం ఉన్న యక్షిణి.", "Strong as 1,000 elephants 🐘"],
        ["మారీచుడు, సుబాహుడు", "తాటకి కొడుకులు, యజ్ఞాలను పాడు చేసే రాక్షసులు. మారీచుడు తర్వాత మళ్ళీ వస్తాడు!", "Remember Maricha… 🦌"]
      ],
      verse: {
        source: "వాల్మీకి రామాయణం 1.23.2: విశ్వామిత్రుడు తెల్లవారుజామున రాముణ్ణి లేపడం",
        text: "కౌసల్యా సుప్రజా రామ పూర్వా సంధ్యా ప్రవర్తతే ।\nఉత్తిష్ఠ నరశార్దూల కర్తవ్యం దైవమాహ్నికమ్ ॥",
        meaning: "కౌసల్యకు మంచి కొడుకుగా పుట్టిన రామా! తూర్పున తెల్లవారుతోంది. మనుషుల్లో పులి లాంటి ధైర్యవంతుడా, లే! ఉదయం చేయాల్సిన దైవ కార్యాలు చేయాలి.",
        meaningEn: "O Rama, dear son of Kausalya, dawn is breaking in the east. Rise, tiger among men! It is time for the morning prayers.",
        note: "ఈ శ్లోకమే వేంకటేశ్వర సుప్రభాతానికి మొదటి వరుస! This verse is the very first line of the Venkatesa Suprabhatam."
      },
      lesson: {
        title: "గురువు మాట, ధైర్యం (Listening and courage)",
        te: "రాముడు భయపడలేదు, కానీ గర్వపడలేదు కూడా. \"గురువుగారు చెప్పినట్టే చేస్తాను\" అన్నాడు. దశరథుడు కష్టమైనా ఇచ్చిన మాట నిలబెట్టుకున్నారు.",
        en: "Being brave also means listening carefully to people who know more, and keeping your promises even when it's hard.",
        today: "🏫 స్కూల్లో teacher చెప్పింది శ్రద్ధగా విని, మొదటిసారే చేసి చూడండి. 🏠 ఇంట్లో ఏదైనా చేస్తానని మాట ఇస్తే (\"toys సర్దుతాను\"), అది తప్పకుండా చేయండి!"
      }
    },
    india: {
      places: [
        ["బక్సర్ (Buxar)", "Bihar", "గంగా ఒడ్డున ఉన్న ఈ ఊరే విశ్వామిత్రుడి సిద్ధాశ్రమం అని, తాటకి వనం ఇక్కడే అని సంప్రదాయ నమ్మకం. రామరేఖా ఘాట్ చూడవచ్చు. (Tradition; the text doesn't name a modern town.)"],
        ["గంగా–సరయూ సంగమం", "UP–Bihar border", "రెండు నదులు కలిసే చోటు. రామలక్ష్మణులు పడవలో గంగను దాటింది ఇక్కడి దగ్గరే అని కథ."],
        ["తిరుమల (Tirumala)", "Andhra Pradesh", "ప్రతి రోజూ తెల్లవారుజామున శ్రీ వేంకటేశ్వర స్వామికి సుప్రభాత సేవ. మొదటి వరుస: \"కౌసల్యా సుప్రజా రామ\"!"],
        ["బాసర (Basara)", "Telangana", "గోదావరి ఒడ్డున జ్ఞాన సరస్వతి ఆలయం. పిల్లలకు అక్షరాభ్యాసం చేయించడానికి ఎన్నో కుటుంబాలు వస్తాయి."]
      ],
      festivals: [
        "<b>సుప్రభాతం</b>: చాలా తెలుగు ఇళ్ళలో, గుడుల్లో తెల్లవారుజామున ఎం.ఎస్. సుబ్బులక్ష్మి గారు పాడిన వేంకటేశ్వర సుప్రభాతం వినిపిస్తుంది.",
        "<b>అక్షరాభ్యాసం</b>: విశ్వామిత్రుడు రాముడికి నేర్పినట్టే, పిల్లల చదువు మొదలు పెట్టే పండుగ. విజయదశమి, వసంత పంచమి రోజుల్లో ఎక్కువ.",
        "<b>గురు పూర్ణిమ</b>: గురువులను గౌరవించే రోజు."
      ],
      culture: [
        "<b>గాయత్రీ మంత్రం</b>: ఋగ్వేదంలో ఈ మంత్రాన్ని దర్శించిన ఋషి విశ్వామిత్రుడే!",
        "<b>ఉపనయనం, సంధ్యావందనం</b>: రాముడు తెల్లవారుజామున చేసిన ఉదయ ప్రార్థనలను గుర్తు చేస్తాయి.",
        "<b>తోలుబొమ్మలాట, బుర్రకథ</b>లలో విశ్వామిత్రుడి కోపం, రాముడి విల్లు \"టంగ్\" శబ్దం పిల్లలకు చాలా ఇష్టమైన ఘట్టాలు."
      ],
      versions: [
        "<b>Venkatesa Suprabhatam</b> was composed many centuries after Valmiki (traditionally credited to Prativadi Bhayankaram Annangaracharya). It borrows Valmiki's verse as its opening line.",
        "Tulsidas' <b>Ramcharitmanas</b> tells the Tataka episode very briefly, while Valmiki gives a longer account, including why the forest became frightening.",
        "In Thailand's <b>Ramakien</b> and in Ramlila plays across India, Vishwamitra's visit and the yagna are often shown with big, dramatic scenes."
      ],
      original: "Dasharatha's fear and Rama's age, Vishwamitra's anger and the earth shaking, Vasishtha's advice, the Bala and Atibala mantras, the \"Kausalya supraja Rama\" dawn verse, Tataka as a yakshini with the strength of a thousand elephants, the gift of divine weapons, Siddhashrama as Vamana's hermitage, the six-night watch, and Maricha flung into the ocean.",
      later: "The Suprabhatam built on this verse, and Buxar as the place of Siddhashrama, come from later tradition."
    },
    activity: {
      quiz: [
        ["Easy", "విశ్వామిత్రుడు దశరథుడిని ఏ కొడుకును పంపమని అడిగారు?", "రాముడు (లక్ష్మణుడు కూడా తోడుగా వెళ్ళాడు)"],
        ["Medium", "విశ్వామిత్రుడు రాముడికి నేర్పిన రెండు మంత్రాలు ఏవి? వాటితో ఏం జరుగుతుంది?", "బల, అతిబల. ఆకలి, దాహం, అలసట ఉండవు."],
        ["Harder", "మారీచుడికి ఏమైంది?", "రాముడి మానవాస్త్రం వల్ల ఎంతో దూరంలో సముద్రంలో పడ్డాడు. అతను తర్వాత కథలో మళ్ళీ వస్తాడు!"]
      ],
      craft: {
        title: "Sunrise wake-up card ☀️",
        text: "Cut a big half-circle sun from yellow paper and glue it at the bottom of a blue sheet, like the sun rising. Add orange rays, plus two birds. The 8-year-old writes \"కౌసల్యా సుప్రజా రామ\" across the sky; the 3-year-old does the colouring and stickers. Stand it by the bed, and tomorrow morning whoever wakes first says the line to wake the others!"
      },
      dinner: {
        te: "రాముడు చిన్న వయసులోనే ధైర్యంగా అడవికి వెళ్ళాడు. నీకు ఎప్పుడు భయం వేసింది? ఆ భయాన్ని ఎలా దాటావు?",
        en: "Rama went bravely into the forest while he was still young. When have you felt scared, and what helped you be brave?"
      }
    },
    next: "Next: The road to Mithila: the story of Ganga coming down to Earth, Ahalya, and King Janaka's great bow!"
  },

  {
    id: 4,
    book: "వాల్మీకి రామాయణం · బాలకాండ",
    title: "మిథిలకు ప్రయాణం: గంగ, అహల్య",
    titleEn: "The Road to Mithila: Ganga and Ahalya",
    sargas: "Sargas 31–51",
    emoji: "🌊",
    listen: {
      te: [
        "అనగనగా… సిద్ధాశ్రమంలో యజ్ఞం పూర్తయిన మర్నాడు ఉదయం… రాముడు, లక్ష్మణుడు విశ్వామిత్రుడి దగ్గరికి వచ్చి నమస్కరించారు… \"గురువుగారూ, ఇప్పుడు మేము ఏం చేయాలి?\"",
        "[విశ్వామిత్రుడు చిరునవ్వుతో] \"మిథిల అనే నగరంలో జనక మహారాజు ఒక గొప్ప యజ్ఞం చేస్తున్నారు. అక్కడ ఒక అద్భుతమైన విల్లు ఉంది… శివుడి విల్లు! దాన్ని చూడడానికి వెళ్దాం పదండి!\"",
        "అలా ముగ్గురూ ఉత్తరం వైపు నడక మొదలుపెట్టారు… ఆశ్రమంలోని మునులు కూడా బండ్లతో వెనకాలే వచ్చారు… పక్షులు, జింకలు కూడా కొంత దూరం సాగనంపాయి…",
        "నడిచి నడిచి… సాయంత్రానికి గంగా నది ఒడ్డుకు చేరారు… తెల్లని నీళ్ళు… హంసలు… గల గల గల… అక్కడ రాముడు ఒక ప్రశ్న అడిగాడు…",
        "[రాముడు ఆసక్తిగా] \"గురువుగారూ… ఈ గంగ ఆకాశంలో, భూమి మీద, పాతాళంలో… మూడు లోకాల్లోనూ ప్రవహిస్తుందంటారు కదా… ఆమె భూమి మీదకు ఎలా వచ్చింది?\"",
        "విశ్వామిత్రుడు ఆ కథ చెప్పడం మొదలుపెట్టారు… పిల్లలూ, మీరు కూడా జాగ్రత్తగా వినండి…",
        "చాలా కాలం క్రితం… అయోధ్యలో సగరుడు అనే రాజు ఉండేవాడు… రాముడి పూర్వీకుడు. ఆయనకు అరవై వేల మంది కొడుకులు! అవును… అరవై వేలు!",
        "సగరుడు ఒక యజ్ఞం చేస్తుంటే… యజ్ఞపు గుర్రం మాయమైపోయింది! కొడుకులు దాని కోసం భూమి అంతా తవ్వి తవ్వి వెతికారు… తవ్వు తవ్వు తవ్వు…",
        "చివరికి పాతాళంలో… కపిల మహర్షి తపస్సు చేస్తుంటే… పక్కనే గుర్రం మేస్తూ కనిపించింది. సగర పుత్రులు ఆలోచించకుండా… అహంకారంతో… \"నువ్వే దొంగవి!\" అంటూ ముని మీదకు పరుగెత్తారు…",
        "కపిల మహర్షి \"హుం!\" అన్నారు… అంతే… ఆ అరవై వేల మంది బూడిద కుప్పగా మారిపోయారు… [కథకుడు మెల్లగా] పెద్దలను అవమానిస్తే ఏమవుతుందో చూశారా?",
        "వాళ్ళకు మళ్ళీ స్వర్గం దొరకాలంటే… ఆకాశ గంగ ఆ బూడిద మీద ప్రవహించాలి. సగరుడి మనవడు అంశుమంతుడు ప్రయత్నించాడు… తర్వాత దిలీపుడు ప్రయత్నించాడు… ఎవరికీ సాధ్యం కాలేదు…",
        "తర్వాత వచ్చాడు… భగీరథుడు! ఆయన ఒక్కటే అనుకున్నాడు… \"నేను వదలను!\" ఎన్నో ఏళ్ళు… చేతులు పైకెత్తి… గొప్ప తపస్సు చేశాడు…",
        "బ్రహ్మదేవుడు ప్రత్యక్షమై వరం ఇచ్చారు… \"గంగ దిగి వస్తుంది… కానీ ఆమె వేగాన్ని భూమి తట్టుకోలేదు. శివుడు మాత్రమే పట్టుకోగలడు!\"",
        "భగీరథుడు మళ్ళీ తపస్సు చేశాడు… ఈసారి శివుడి కోసం… శివుడు ప్రసన్నమై \"సరే… నేను పట్టుకుంటాను!\" అన్నారు…",
        "ఆకాశం నుంచి గంగ… గర్వంగా… ఉరుకుతూ… ఢమ ఢమ ఢమ… భయంకరమైన వేగంతో దూకింది!… \"శివుడినే కొట్టుకుపోయేలా చేస్తాను!\" అనుకుంది…",
        "కానీ శివుడు తన జటాజూటం… అంటే పొడవాటి జుట్టు ముడిని… విప్పి పట్టారు… గంగ ఆ జుట్టులో చిక్కుకుపోయింది! తిరిగి తిరిగి… బయటకు రాలేకపోయింది…",
        "భగీరథుడు మళ్ళీ ప్రార్థించాడు… శివుడు నవ్వి… మెల్లగా గంగను ఏడు ధారలుగా వదిలారు… ఝరఝర… గల గల…",
        "భగీరథుడి రథం ముందు… గంగ వెనక… చేపలు ఎగురుతూ… దేవతలు ఆకాశం నుంచి చూస్తూ… ఎంత అందమైన దృశ్యం!",
        "దారిలో జహ్ను మహర్షి యజ్ఞం… గంగ ఆ యజ్ఞ భూమిని ముంచేసింది… జహ్ను ముని గంగను ఒక్క గుక్కలో తాగేశారు! గుటుక్!… దేవతలు ప్రార్థిస్తే… ఆయన తన చెవుల నుంచి గంగను బయటకు వదిలారు… అందుకే గంగకు \"జాహ్నవి\" అని పేరు!",
        "చివరికి గంగ పాతాళం చేరి… ఆ బూడిద మీద ప్రవహించింది… సగర పుత్రులకు స్వర్గం దొరికింది! భగీరథుడు తెచ్చాడు కాబట్టి గంగకు \"భాగీరథి\" అని కూడా పేరు…",
        "కథ విని రాముడు, లక్ష్మణుడు ఆశ్చర్యపోయారు… ఆ రాత్రి అక్కడే విశ్రాంతి తీసుకుని… మర్నాడు పడవలో గంగను దాటి… విశాల అనే నగరం మీదుగా ముందుకు సాగారు…",
        "మిథిల దగ్గర… ఒక పాత, నిశ్శబ్దమైన ఆశ్రమం కనిపించింది… ఎవరూ లేరు… [రాముడు] \"గురువుగారూ, ఈ ఆశ్రమం ఎవరిది? ఇంత నిశ్శబ్దంగా ఉందేమిటి?\"",
        "[విశ్వామిత్రుడు] \"ఇది గౌతమ మహర్షి ఆశ్రమం. ఆయన భార్య అహల్య. ఒక పొరపాటు జరిగినప్పుడు గౌతముడు కోపంతో శాపం ఇచ్చారు… 'ఎవరి కంటికీ కనిపించకుండా… గాలి మాత్రమే తింటూ… ఇక్కడే తపస్సు చేస్తూ ఉండు. రాముడు వచ్చినప్పుడు నీకు మళ్ళీ మంచి రోజులు వస్తాయి' అని.\"",
        "రాముడు ఆశ్రమంలోకి అడుగు పెట్టాడు… అంతే… మంచు వెనకనుంచి చంద్రుడు బయటకు వచ్చినట్టు… పొగ వెనకనుంచి మంట వెలిగినట్టు… అహల్య వెలుగుతో కనిపించింది!",
        "రాముడు, లక్ష్మణుడు వినయంగా వంగి… అహల్య పాదాలకు నమస్కారం చేశారు… అహల్య ఆనందంగా వాళ్ళకు అతిథి సత్కారం చేసింది… ఆకాశం నుంచి పూల వర్షం… గౌతమ మహర్షి కూడా తిరిగి వచ్చి… సంతోషంగా అహల్యను మళ్ళీ కలిశారు…",
        "తర్వాత… మిథిల నగరం! జనక మహారాజు స్వయంగా ఎదురొచ్చి స్వాగతం పలికారు… [జనకుడు ఆశ్చర్యంగా] \"మహర్షీ… దేవతల్లా మెరిసిపోతున్న ఈ ఇద్దరు అబ్బాయిలు ఎవరు?\"",
        "జనకుడి పురోహితుడు శతానందుడు… అహల్య కొడుకు! తన అమ్మ మళ్ళీ వెలుగులోకి వచ్చిందని విని… ఆయన కళ్ళలో ఆనంద బాష్పాలు… \"రామా… నీకు ధన్యవాదాలు!\"",
        "ఇప్పుడు అందరి మనసులో ఒకటే ప్రశ్న… ఎవరూ కనీసం ఎత్తలేని ఆ శివ ధనుస్సు… దాన్ని రాముడు ఏం చేస్తాడు?…",
        "ఈ రోజు కథ ఇంతే… వదలని భగీరథుడు గంగను తెచ్చాడు… వినయంగల రాముడు అహల్యకు వెలుగు తెచ్చాడు!",
        "రేపు ఏమి జరిగిందో వినుదాం!"
      ],
      en: [
        "After the yagna, Vishwamitra said, \"King Janaka of Mithila is holding a great yagna, and he has a wonderful bow, Shiva's bow! Let's go and see it.\" So they walked north and reached the bank of the Ganga. Rama asked, \"How did Ganga, who flows in sky, earth and the underworld, come down to Earth?\"",
        "Vishwamitra told the story. Long ago, King Sagara of Ayodhya, Rama's ancestor, had sixty thousand sons. When his yagna horse vanished, they dug through the whole earth looking for it. Deep below, they found it near the sage Kapila. Without thinking, they proudly called him a thief and rushed at him. Kapila said just \"Hum!\" and they turned into a heap of ash.",
        "Only the heavenly Ganga flowing over the ashes could free them. Sagara's grandson and great-grandson tried and failed. Then came Bhagiratha, who never gave up. After years of tapas, Brahma agreed, but said only Shiva could catch Ganga's force. Bhagiratha prayed again, and Shiva agreed.",
        "Ganga leapt down proudly, thinking she would sweep Shiva away, but Shiva caught her in his matted hair and she couldn't get out! At Bhagiratha's prayer, Shiva gently let her flow. Ganga followed Bhagiratha's chariot. On the way, sage Jahnu drank her up when she flooded his yagna, then released her from his ears, so she is called Jahnavi. At last she flowed over the ashes and freed Sagara's sons. Because Bhagiratha brought her, she is also called Bhagirathi.",
        "Near Mithila they found the quiet ashram of sage Gautama. Vishwamitra explained that, after a wrong was done, Gautama had cursed his wife Ahalya to stay there unseen by anyone, living on air, until Rama came. When Rama stepped in, Ahalya appeared, shining like the moon coming out from behind mist. Rama and Lakshmana humbly touched her feet, she welcomed them, flowers rained from the sky, and Gautama returned to her.",
        "In Mithila, King Janaka welcomed them and asked, \"Who are these two shining boys?\" His priest Shatananda, Ahalya's son, wept with joy to hear about his mother. Now everyone wondered: what would Rama do with Shiva's mighty bow, which no one could even lift?"
      ]
    },
    little: {
      lines: [
        "రాముడు, లక్ష్మణుడు… నడక నడక… 🚶🚶",
        "ఆకాశం నుంచి గంగమ్మ… ఢమ ఢమ… దూకింది! 🌊",
        "శివయ్య జుట్టులో… చిక్కుకుంది! 😄",
        "నెమ్మదిగా… గల గల… భూమి మీదకు వచ్చింది.",
        "అహల్యమ్మ వెలుగుతో వచ్చింది… ✨",
        "రాముడు \"నమస్కారం\" అన్నాడు… 🙏"
      ],
      chant: "హర హర గంగే! జై శ్రీరామ్!",
      chantHint: "Wave your arms down like a waterfall while you say it! 🌊",
      lesson: "వదలకుండా ప్రయత్నం చేయాలి. అందరికీ నమస్కారం చేయాలి.",
      lessonEn: "Keep trying, and be polite to everyone."
    },
    big: {
      summary: "యజ్ఞం తర్వాత విశ్వామిత్రుడు రామలక్ష్మణులను శివ ధనుస్సు చూపించడానికి మిథిలకు తీసుకెళ్ళారు. గంగా తీరంలో రాముడు అడగ్గా, గంగ భూమికి ఎలా వచ్చిందో చెప్పారు. సగరుడి అరవై వేల కొడుకులు కపిల మునిని అవమానించి బూడిదయ్యారు. వాళ్ళను కాపాడడానికి భగీరథుడు గొప్ప తపస్సు చేసి గంగను భూమికి తెచ్చాడు; శివుడు గంగను తన జటలో పట్టుకున్నారు. తర్వాత గౌతమ ఆశ్రమంలో, శాపం వల్ల ఎవరికీ కనిపించకుండా తపస్సు చేస్తున్న అహల్య రాముడి రాకతో మళ్ళీ వెలుగులోకి వచ్చింది. చివరికి వాళ్ళు మిథిల చేరి జనక మహారాజును కలిశారు.",
      summaryEn: "On the way to Mithila, Vishwamitra told how Bhagiratha's determination brought Ganga to Earth, with Shiva catching her in his hair. At Gautama's ashram, Ahalya was freed from her curse when Rama arrived, and the travellers reached King Janaka's court.",
      characters: [
        ["సగరుడు", "అయోధ్య రాజు, రాముడి పూర్వీకుడు. అరవై వేల మంది కొడుకులు!", "60,000 sons! 😲"],
        ["కపిల మహర్షి", "పాతాళంలో తపస్సు చేసే గొప్ప ముని.", "Don't disturb a meditating sage!"],
        ["భగీరథుడు", "ఎన్నిసార్లు కష్టం వచ్చినా వదలని రాజు.", "The never-give-up champion 🏆"],
        ["గంగ", "ఆకాశ నది. కొంచెం గర్వం, కానీ అందరినీ పవిత్రం చేస్తుంది.", "The river from the sky 🌊"],
        ["శివుడు", "గంగను తన జుట్టులో పట్టుకున్న దేవుడు.", "The best hair in the universe 😄"],
        ["జహ్ను మహర్షి", "గంగను గుటుక్కున తాగేసిన ముని!", "Took the world's biggest gulp"],
        ["అహల్య", "గౌతముడి భార్య. ఓర్పుతో తపస్సు చేసి, రాముడి రాకతో వెలుగులోకి వచ్చింది.", "Patient and shining ✨"],
        ["జనకుడు, శతానందుడు", "మిథిల రాజు జనకుడు; ఆయన పురోహితుడు శతానందుడు అహల్య కొడుకు.", "Mithila's welcoming hosts"]
      ],
      verse: {
        source: "వాల్మీకి రామాయణం, బాలకాండ సర్గ 49: రామలక్ష్మణులు అహల్యకు నమస్కరించడం",
        text: "రాఘవౌ తు తతస్తస్యాః పాదౌ జగృహతుస్తదా ।\nస్మరన్తీ గౌతమవచః ప్రతిజగ్రాహ సా హి తౌ ॥",
        meaning: "అప్పుడు రఘువంశపు అన్నదమ్ములిద్దరూ (రామలక్ష్మణులు) ఆమె పాదాలు పట్టి నమస్కరించారు. గౌతముడి మాటలు గుర్తు చేసుకుంటూ ఆమె వాళ్ళను అతిథులుగా ఆదరించింది.",
        meaningEn: "Then the two princes of Raghu's line touched her feet in respect. Remembering Gautama's words, she welcomed them as honoured guests.",
        note: "అందరూ దూరంగా ఉన్న అహల్యకు రాముడు గౌరవం చూపించాడు. Rama showed respect to someone everyone else had stayed away from."
      },
      lesson: {
        title: "భగీరథ ప్రయత్నం (Never give up)",
        te: "తెలుగులో \"భగీరథ ప్రయత్నం\" అనే మాట ఉంది: చాలా కష్టమైన పనిని వదలకుండా చేయడం. భగీరథుడి ముందు ఇద్దరు ఓడిపోయారు, కానీ ఆయన వదల్లేదు. రాముడు ఇంకో పాఠం నేర్పాడు: అందరినీ గౌరవించడం.",
        en: "\"Bhagiratha prayatnam\" is a Telugu saying for a huge effort that never gives up. And like Rama, we show respect to everyone, especially people others leave out.",
        today: "🏫 ఒక కష్టమైన math లెక్క లేదా కొత్త పదం… మూడుసార్లు ప్రయత్నించండి; అదే మీ భగీరథ ప్రయత్నం! 🏠 ఎవరైనా ఒంటరిగా ఉంటే, రాముడిలా వాళ్ళను పలకరించండి."
      }
    },
    india: {
      places: [
        ["గంగోత్రి, గోముఖ్ (Gangotri, Gaumukh)", "Uttarakhand", "హిమాలయాల్లో భాగీరథి నది పుట్టే చోటు. మంచు కొండలు, గంగోత్రి ఆలయం. పక్కనే భగీరథ శిల ఉందని నమ్మకం."],
        ["దేవప్రయాగ (Devprayag)", "Uttarakhand", "భాగీరథి, అలకనంద కలిసి \"గంగ\"గా మారే చోటు. రెండు రంగుల నీళ్ళు కలవడం చూడవచ్చు!"],
        ["గంగాసాగర్ (Ganga Sagar)", "West Bengal", "గంగ సముద్రంలో కలిసే చోటు. కపిల ముని ఆలయం ఉంది; సగర పుత్రుల కథకు ఇదే చోటని సంప్రదాయం."],
        ["వైశాలి (Vaishali)", "Bihar", "వాల్మీకి చెప్పిన \"విశాల\" నగరం ఇదేనని సాధారణంగా భావిస్తారు."],
        ["అహల్యా స్థాన్ (Ahalya Sthan), Darbhanga", "Bihar", "అహల్య ఆశ్రమం ఇక్కడేనని స్థానిక సంప్రదాయం. (Tradition.)"],
        ["జనక్‌పుర్ (Janakpur)", "Nepal", "మిథిల రాజధాని అని నమ్మకం. అందమైన తెల్లని జానకీ మందిరం! (Mithila region spans Bihar and Nepal.)"]
      ],
      festivals: [
        "<b>గంగా దసరా</b> (జ్యేష్ఠ శుద్ధ దశమి): గంగ భూమికి దిగి వచ్చిన రోజుగా జరుపుకుంటారు.",
        "<b>దీపావళి గంగా స్నానం</b>: నరక చతుర్దశి తెల్లవారుజామున తలంటు స్నానం చేసి \"గంగా స్నానం అయిందా?\" అని పలకరించుకోవడం తెలుగు ఇళ్ళ ఆచారం.",
        "<b>కార్తీక పౌర్ణమి</b>: నదుల్లో దీపాలు వదలడం. <b>గోదావరి, కృష్ణా పుష్కరాలు</b>: పన్నెండేళ్ళకు ఒకసారి నది పండుగ."
      ],
      culture: [
        "తెలుగు వాళ్ళు గోదావరిని <b>దక్షిణ గంగ</b> అని పిలుస్తారు.",
        "<b>కాశీ యాత్ర</b> చేసి వచ్చిన పెద్దలు రాగి చెంబుల్లో గంగా జలం తెచ్చి ఇంట్లో పూజలో వాడతారు.",
        "<b>మధుబని (మిథిల) చిత్రకళ</b>: సీతమ్మ పుట్టిన మిథిల ప్రాంతపు ప్రసిద్ధ జానపద చిత్రాలు: చేపలు, నెమళ్ళు, సూర్యుడు, సీతారాముల పెళ్ళి!"
      ],
      versions: [
        "In many later retellings, such as the <b>Adhyatma Ramayana</b>, Tulsidas' <b>Ramcharitmanas</b> and <b>Kamba Ramayanam</b>, Ahalya is turned into <b>a stone</b> and comes back to life when Rama's feet touch it. That's the version most kids hear in cartoons!",
        "In <b>Valmiki's text</b>, she is not a stone: she lives unseen by everyone, fasting and doing penance, and shines again when Rama arrives. Rama and Lakshmana touch <i>her</i> feet in respect.",
        "The Ganga story is also told in the <b>Mahabharata</b> and several <b>Puranas</b>, with small differences."
      ],
      original: "Vishwamitra's plan to see Shiva's bow, Rama's question about Ganga, Sagara's 60,000 sons and Kapila, Anshuman, Dilipa and Bhagiratha, Brahma's warning, Shiva catching Ganga in his hair, Jahnu drinking her (Jahnavi), the ashes freed, Vishala, Ahalya's curse to live unseen, Rama and Lakshmana touching her feet, Gautama's return, Janaka's welcome, and Shatananda's joy.",
      later: "Ahalya turned to stone and freed by the touch of Rama's foot comes from later retellings. The exact modern sites (Gangasagar for Kapila, Ahalya Sthan, Janakpur) are traditions."
    },
    activity: {
      quiz: [
        ["Easy", "గంగను భూమి మీదకు తెచ్చిన రాజు ఎవరు?", "భగీరథుడు (Bhagiratha)"],
        ["Medium", "ఆకాశం నుంచి దూకిన గంగను శివుడు ఎక్కడ పట్టుకున్నారు?", "తన జటాజూటంలో (his long matted hair)"],
        ["Harder", "గంగకు \"జాహ్నవి\", \"భాగీరథి\" అనే పేర్లు ఎలా వచ్చాయి?", "జహ్ను ముని తాగి చెవుల నుంచి వదిలారు కాబట్టి జాహ్నవి; భగీరథుడు తెచ్చాడు కాబట్టి భాగీరథి."]
      ],
      craft: {
        title: "Ganga waterfall from Shiva's hair 🌊",
        text: "Draw Shiva's face on a paper plate and glue a big swirl of brown yarn or paper strips on top for his hair. Tape long blue and white ribbons (or strips of a blue plastic bag) so they spill out of the hair like a waterfall. The 3-year-old sticks on fish cut-outs along the ribbons; the 8-year-old draws a Madhubani-style border of fish and leaves around the plate and labels it \"భాగీరథి\"."
      },
      dinner: {
        te: "భగీరథుడు ఎన్నో ఏళ్ళు వదలకుండా ప్రయత్నించాడు. నువ్వు ఏదైనా పని మొదట రాకపోయినా, మళ్ళీ మళ్ళీ ప్రయత్నించి నేర్చుకున్నావా? అది ఏంటి?",
        en: "Bhagiratha never gave up. What's something you couldn't do at first, but kept trying until you could?"
      }
    },
    next: "Next: Shiva's great bow, Vishwamitra's own amazing story, and Sita and Rama's wedding!"
  },

  {
    id: 5,
    book: "వాల్మీకి రామాయణం · బాలకాండ",
    title: "శివ ధనుస్సు, సీతారామ కల్యాణం",
    titleEn: "Shiva's Bow and Sita–Rama's Wedding",
    sargas: "Sargas 51–77",
    emoji: "💐",
    listen: {
      te: [
        "అనగనగా… మిథిల నగరంలో… జనక మహారాజు సభ… అందరూ కూర్చున్నారు… అప్పుడు శతానందుడు రాముడితో అన్నారు… [శతానందుడు ఆనందంగా] \"రామా… నిన్ను ఇక్కడికి తీసుకొచ్చిన విశ్వామిత్రుడు ఎంత గొప్పవారో నీకు తెలుసా? ఆయన కథ విను!\"",
        "విశ్వామిత్రుడు ఒకప్పుడు ఒక శక్తివంతమైన రాజు… ఒకసారి సైన్యంతో వసిష్ఠ మహర్షి ఆశ్రమానికి వెళ్ళారు. వసిష్ఠుడి దగ్గర శబల అనే కామధేనువు ఉంది… అది ఏది అడిగితే అది ఇస్తుంది! సైన్యం మొత్తానికీ రుచికరమైన విందు ఇచ్చింది… యమ్ యమ్!",
        "[రాజు విశ్వామిత్రుడు ఆశగా] \"ఈ ఆవును నాకు ఇవ్వండి… బదులుగా లక్ష ఆవులు ఇస్తాను!\" వసిష్ఠుడు \"ఇవ్వను\" అన్నారు. రాజు బలవంతంగా తీసుకెళ్ళాలని చూశాడు… కానీ వసిష్ఠుడి తపశ్శక్తి ముందు… రాజు బలం, అస్త్రాలు… ఏవీ పనిచేయలేదు!",
        "అప్పుడు విశ్వామిత్రుడు ఒక పెద్ద పాఠం నేర్చుకున్నారు… [విశ్వామిత్రుడు ఆలోచిస్తూ] \"రాజు బలం కన్నా… తపస్సు బలం గొప్పది!\" రాజ్యం వదిలేసి… వేల ఏళ్ళు తపస్సు చేశారు…",
        "కానీ దారిలో కోపం వచ్చింది… ఆశ వచ్చింది… ఆయన తపస్సు మళ్ళీ మళ్ళీ ఆగిపోయింది… అయినా వదలలేదు! చివరికి కోపాన్ని, ఆశను పూర్తిగా జయించారు… అప్పుడు వసిష్ఠుడే స్వయంగా వచ్చి… \"బ్రహ్మర్షీ!\" అని పిలిచారు! ఇద్దరూ స్నేహితులయ్యారు…",
        "కథ విని రాముడు విశ్వామిత్రుడికి మళ్ళీ నమస్కారం చేశాడు…",
        "మర్నాడు ఉదయం… [విశ్వామిత్రుడు] \"జనక మహారాజా… ఈ అబ్బాయిలు మీ దగ్గర ఉన్న ఆ గొప్ప విల్లును చూడాలనుకుంటున్నారు.\"",
        "[జనకుడు గౌరవంగా] \"మహర్షీ… ఆ విల్లు కథ చెబుతాను. అది శివుడి విల్లు… మా పూర్వీకులకు దేవతలు ఇచ్చారు. ఒకరోజు నేను యజ్ఞం కోసం పొలం దున్నుతుంటే… నాగలి చాలులో నుంచి… భూమిలో నుంచి… ఒక చిన్న పాప వచ్చింది!\"",
        "\"నాగలి చాలుని 'సీత' అంటారు… అందుకే ఆ పాపకు పేరు… సీత! భూమి ఇచ్చిన నా బంగారు కూతురు…\"",
        "\"ఈ శివ ధనుస్సును ఎక్కుపెట్టగలిగిన వీరుడికే… నా సీతను ఇచ్చి పెళ్ళి చేస్తాను అని నిర్ణయించాను. ఎంతో మంది రాజులు వచ్చారు… ఎవరూ కనీసం కదపలేకపోయారు!\"",
        "జనకుడు విల్లు తెమ్మన్నారు… ఎనిమిది చక్రాల పెద్ద ఇనుప పెట్టెలో… ఐదు వేల మంది బలవంతులు… లాగుతూ… లాగుతూ… గడ గడ గడ… తీసుకొచ్చారు!",
        "రాముడు వినయంగా అడిగాడు… [రాముడు మెల్లగా] \"గురువుగారూ… ఈ విల్లును నేను పట్టుకోవచ్చా? ఎక్కుపెట్టడానికి ప్రయత్నించవచ్చా?\" విశ్వామిత్రుడు \"తప్పకుండా రామా!\" అన్నారు…",
        "రాముడు పెట్టె తెరిచి… ఆ బరువైన విల్లును… ఆటబొమ్మలా… ఒక్క చేత్తో అలవోకగా ఎత్తాడు! సభ మొత్తం \"ఆ!!!\" అని నోరు తెరిచింది…",
        "నారి కట్టి… చెవి దాకా లాగాడు… లాగాడు… ఇంకా లాగాడు… అప్పుడు…",
        "ఫట్!!! ఢాం!!! విల్లు మధ్యలో రెండు ముక్కలైంది! ఆ శబ్దం… పిడుగు పడినట్టు… కొండ బద్దలైనట్టు… భూమి వణికింది!",
        "ఆ శబ్దానికి సభలో అందరూ స్పృహ తప్పి పడిపోయారు… విశ్వామిత్రుడు, జనకుడు, రాముడు, లక్ష్మణుడు… ఈ నలుగురు తప్ప!",
        "[జనకుడు ఆనందంతో] \"అద్భుతం! నా మాట నిజమైంది! నా సీతకు తగిన వరుడు… శ్రీరాముడే! వెంటనే అయోధ్యకు దూతలను పంపండి… దశరథ మహారాజుకు ఈ శుభవార్త చెప్పండి!\"",
        "దూతలు వేగంగా గుర్రాల మీద… టక టక టక… మూడు రాత్రులకు అయోధ్య చేరారు… దశరథుడు విని ఎంతో సంతోషించారు… వసిష్ఠుడు, భరతుడు, శత్రుఘ్నుడు, సైన్యం, బంధువులతో… మిథిలకు బయలుదేరారు!",
        "మిథిలలో పెద్ద పండుగ… అప్పుడు ఇంకో శుభవార్త! జనకుడి రెండో కూతురు ఊర్మిళ… లక్ష్మణుడికి! జనకుడి తమ్ముడు కుశధ్వజుడి కూతుళ్ళు… మాండవి భరతుడికి… శ్రుతకీర్తి శత్రుఘ్నుడికి!",
        "పెళ్ళి రోజు… పందిరి… పూల తోరణాలు… సన్నాయి… ఢమ ఢమ డోళ్ళు… అగ్ని ముందు… జనకుడు సీతను తీసుకొచ్చి… రాముడి చేతిలో సీత చేయి పెట్టారు…",
        "[జనకుడు కళ్ళనిండా నీళ్ళతో] \"ఇదిగో రామా… నా కూతురు సీత… ఇక నుంచి నీతో కలిసి ధర్మంగా నడుస్తుంది. ఈమె చేయి పట్టుకో… నీకు శుభం కలుగుగాక!\"",
        "నలుగురు జంటలూ అగ్ని చుట్టూ ప్రదక్షిణం చేశారు… ఆకాశం నుంచి పూల వర్షం… దేవ దుందుభులు… అప్సరసలు నాట్యం… మిథిల మొత్తం ఆనందంతో పాడింది…",
        "పెళ్ళి తర్వాత అందరూ అయోధ్యకు తిరిగి వెళ్తుంటే… దారిలో ఒక్కసారిగా పెద్ద గాలి… దుమ్ము… పరశురాముడు వచ్చారు! భుజాన గొడ్డలి… చేతిలో ఇంకో పెద్ద విల్లు… విష్ణు ధనుస్సు!",
        "[పరశురాముడు గంభీరంగా] \"రామా… శివ ధనుస్సు విరిచావట! ఈ విష్ణు ధనుస్సు ఎక్కుపెట్టగలవా?\" దశరథుడు భయపడ్డారు… కానీ రాముడు ప్రశాంతంగా… చిరునవ్వుతో… ఆ విల్లు తీసుకుని… సులభంగా ఎక్కుపెట్టాడు!",
        "పరశురాముడికి అర్థమైంది… \"నువ్వు సాక్షాత్తూ విష్ణువే!\" రాముడికి నమస్కరించి… ప్రశాంతంగా తన మహేంద్ర పర్వతానికి వెళ్ళిపోయారు… అంతా మళ్ళీ ప్రశాంతం…",
        "అయోధ్యలో… దీపాలు… తోరణాలు… ప్రజలు దారి పొడవునా పూలు చల్లారు… కౌసల్య, సుమిత్ర, కైకేయి… కొత్త కోడళ్ళను ప్రేమగా ఇంట్లోకి ఆహ్వానించారు…",
        "కొంత కాలానికి భరతుడు, శత్రుఘ్నుడు తాతగారి ఊరు కేకయ దేశానికి వెళ్ళారు… రాముడు, సీత అయోధ్యలో ఎంతో సంతోషంగా ఉన్నారు… ఒకరి మనసులో ఒకరు ఉన్నారు…",
        "అలా… బాలకాండ కథ పూర్తయింది!… ఇప్పుడు దశరథుడి మనసులో ఒక పెద్ద ఆలోచన మొదలైంది… \"రాముడికి పట్టాభిషేకం చేయాలి!\"…",
        "ఈ రోజు కథ ఇంతే… వినయంతో విల్లు ఎత్తిన రాముడు… సీతమ్మను పెళ్ళి చేసుకున్నాడు! సీతారాముల కల్యాణం… జై!",
        "రేపు ఏమి జరిగిందో వినుదాం!"
      ],
      en: [
        "In King Janaka's court, Shatananda told Rama the story of Vishwamitra. Once a mighty king, Vishwamitra tried to take Vasishtha's wish-giving cow, Shabala, by force, but all his armies and weapons failed against Vasishtha's spiritual power. He learned that tapas is stronger than a king's might, gave up his kingdom, and meditated for thousands of years. Anger and desire kept interrupting him, but he never gave up, and at last Vasishtha himself called him \"Brahmarshi\" and they became friends.",
        "Janaka then told the story of the bow. It was Shiva's bow, given to his ancestors by the gods. One day, while ploughing a field for a yagna, Janaka found a baby girl in the furrow. A furrow is called \"sita\", so she was named Sita. Janaka decided she would marry only the hero who could string Shiva's bow, but no king could even move it.",
        "Five thousand strong men pulled in the bow on an eight-wheeled iron cart. Rama politely asked Vishwamitra, \"May I try?\" Then he lifted the bow as if it were a toy, strung it, and drew it back to his ear, and it snapped in two with a sound like thunder! Everyone fainted except Vishwamitra, Janaka, Rama and Lakshmana.",
        "Janaka joyfully sent messengers to Ayodhya, and Dasharatha came with Vasishtha, Bharata, Shatrughna and the whole family. There were four weddings: Rama and Sita, Lakshmana and Urmila, Bharata and Mandavi, and Shatrughna and Shrutakirti. Before the sacred fire, Janaka placed Sita's hand in Rama's and said, \"This is my daughter Sita. She will walk the path of dharma with you. Take her hand; may all good come to you.\" Flowers rained from the sky.",
        "On the way home, the fierce sage Parashurama appeared, carrying Vishnu's bow, and challenged Rama to string it. Rama calmly strung it with a smile. Parashurama understood that Rama was Vishnu himself, bowed to him, and peacefully went back to his mountain.",
        "Ayodhya welcomed the new brides with lamps and flowers. Bharata and Shatrughna went to visit their grandfather in Kekaya, while Rama and Sita lived happily, each living in the other's heart. That's the end of the Bala Kanda. But now King Dasharatha had a big idea: to crown Rama as the next king!"
      ]
    },
    little: {
      lines: [
        "పెద్ద విల్లు… చాలా బరువు! 🏹",
        "ఎవరూ ఎత్తలేరు… అయ్యో!",
        "రాముడు ఎత్తాడు… ఫట్! విరిగింది! 💥",
        "సీతమ్మ, రాముడు… పెళ్ళి! 💐",
        "పూల వర్షం… డోళ్ళు ఢమ ఢమ… 🌸",
        "అందరూ హ్యాపీ… ఇంటికి వెళ్ళారు! 🏠"
      ],
      chant: "సీతారాముల కల్యాణం… జై జై జై!",
      chantHint: "Throw a little pinch of (pretend) flower petals in the air each time! 🌸",
      lesson: "బలం ఉన్నా వినయంగా ఉండాలి. \"నేను ప్రయత్నించవచ్చా?\" అని అడగాలి.",
      lessonEn: "Even strong people ask politely: \"May I try?\""
    },
    big: {
      summary: "మిథిలలో శతానందుడు విశ్వామిత్రుడి కథ చెప్పారు: ఒకప్పుడు రాజుగా ఉన్న ఆయన, వసిష్ఠుడి తపశ్శక్తి చూసి, కోపాన్ని, ఆశను జయించి బ్రహ్మర్షి అయ్యారు. జనకుడు శివ ధనుస్సు కథ, పొలంలో దొరికిన సీత కథ చెప్పారు; ఆ విల్లు ఎక్కుపెట్టినవాడికే సీతను ఇస్తానన్నారు. రాముడు వినయంగా అనుమతి అడిగి, విల్లు ఎత్తి, ఎక్కుపెట్టగానే అది విరిగిపోయింది. దశరథుడు కుటుంబంతో వచ్చి, నలుగురు అన్నదమ్ములకూ పెళ్ళిళ్ళు జరిగాయి. తిరుగు ప్రయాణంలో పరశురాముడు విష్ణు ధనుస్సుతో సవాలు చేస్తే, రాముడు ప్రశాంతంగా దాన్ని ఎక్కుపెట్టాడు. అందరూ సంతోషంగా అయోధ్య చేరారు.",
      summaryEn: "Vishwamitra's journey from king to Brahmarshi was told. Rama humbly lifted and broke Shiva's bow, and the four brothers married Sita, Urmila, Mandavi and Shrutakirti. Rama calmly met Parashurama's challenge, and everyone returned happily to Ayodhya, completing the Bala Kanda.",
      characters: [
        ["విశ్వామిత్రుడు", "కోపం గల రాజు నుంచి బ్రహ్మర్షిగా మారిన గొప్ప ముని. మారడానికి ఎప్పుడూ ఆలస్యం కాదు!", "From angry king to great sage 🔄"],
        ["వసిష్ఠుడు & శబల", "ప్రశాంతమైన ముని, ఏది అడిగినా ఇచ్చే అద్భుత ఆవు.", "The calm sage and the magic cow 🐄"],
        ["జనకుడు", "మిథిల రాజు, సీత నాన్న. రాజైనా స్వయంగా పొలం దున్నారు!", "A king who ploughs his own field 🌾"],
        ["సీత", "భూమి నుంచి వచ్చిన జనకుడి కూతురు. \"జానకి\", \"మైథిలి\", \"వైదేహి\" అని కూడా పేర్లు.", "Earth's daughter, with many names 🌸"],
        ["ఊర్మిళ, మాండవి, శ్రుతకీర్తి", "లక్ష్మణ, భరత, శత్రుఘ్నుల భార్యలు.", "The other three brides 💐"],
        ["పరశురాముడు", "గొడ్డలి పట్టుకున్న వీర ముని. రాముడిని పరీక్షించి, విష్ణువని గుర్తించారు.", "The axe-carrying sage 🪓"]
      ],
      verse: {
        source: "వాల్మీకి రామాయణం, బాలకాండ సర్గ 73: కన్యాదానం సమయంలో జనకుడి మాటలు",
        text: "ఇయం సీతా మమ సుతా సహధర్మచరీ తవ ।\nప్రతీచ్ఛ చైనాం భద్రం తే పాణిం గృహ్ణీష్వ పాణినా ॥",
        meaning: "ఈమె నా కూతురు సీత. ఇక నుంచి నీతో కలిసి ధర్మ మార్గంలో నడుస్తుంది. ఈమెను స్వీకరించు; నీకు శుభం కలుగుగాక. నీ చేతితో ఈమె చేయి పట్టుకో.",
        meaningEn: "This is Sita, my daughter. She will walk the path of dharma with you. Accept her; may all good come to you. Take her hand in yours.",
        note: "ఇప్పటికీ చాలా పెళ్ళిళ్ళలో కన్యాదానం సమయంలో ఈ శ్లోకం చదువుతారు. This verse is still recited at many weddings today."
      },
      lesson: {
        title: "నిజమైన బలం (True strength)",
        te: "రాముడి దగ్గర అంత బలం ఉన్నా, ముందు వినయంగా అనుమతి అడిగాడు. పరశురాముడు కోపంగా వచ్చినా, రాముడు ప్రశాంతంగా ఉన్నాడు. విశ్వామిత్రుడు తన కోపాన్ని జయించి గొప్పవారయ్యారు. నిజమైన బలం అంటే వినయం, ప్రశాంతత.",
        en: "True strength means being humble and calm, and anyone can change for the better, like Vishwamitra did.",
        today: "🏫 Game ఆడేటప్పుడు గెలిచినా, ఓడినా ప్రశాంతంగా \"good game!\" అని చెప్పండి. 🏠 ఎవరైనా కోపంగా మాట్లాడితే, రాముడిలా ముందు లోతుగా ఊపిరి తీసుకుని, ప్రశాంతంగా జవాబు చెప్పండి."
      }
    },
    india: {
      places: [
        ["జనక్‌పుర్ ధామ్ (Janakpur Dham)", "Nepal", "తెల్లని పాలరాతి జానకీ మందిరం, పక్కనే \"వివాహ మండపం\". సీతారాముల పెళ్ళి ఇక్కడే జరిగిందని నమ్మకం."],
        ["సీతామఢీ, పునౌరా ధామ్ (Sitamarhi)", "Bihar", "సీతమ్మ భూమి నుంచి వచ్చిన చోటు ఇదేనని సంప్రదాయ నమ్మకం. (Tradition.)"],
        ["ధనుషా ధామ్ (Dhanusha Dham)", "Nepal", "విరిగిన శివ ధనుస్సు ముక్క ఇక్కడ పడిందని స్థానిక కథ. (Tradition.)"],
        ["మహేంద్రగిరి (Mahendragiri)", "Odisha", "తూర్పు కనుమల్లో పరశురాముడి పర్వతం అని నమ్మకం. కొండ మీద పాత ఆలయాలు."],
        ["భద్రాచలం & ఒంటిమిట్ట", "Telangana & Andhra Pradesh", "ప్రతి శ్రీరామనవమికి సీతారామ కల్యాణం: వేలాది మంది, ముత్యాల తలంబ్రాలు, పట్టు వస్త్రాలు!"]
      ],
      festivals: [
        "<b>వివాహ పంచమి</b> (మార్గశిర శుద్ధ పంచమి): జనక్‌పుర్, అయోధ్యలలో సీతారాముల పెళ్ళి రోజుగా జరుపుకుంటారు.",
        "<b>శ్రీరామనవమి కల్యాణం</b>: తెలుగు రాష్ట్రాల్లో రామనవమి రోజునే ఊరూరా సీతారామ కల్యాణం చేయడం ప్రత్యేక సంప్రదాయం.",
        "<b>సీతా నవమి / జానకీ జయంతి</b> (వైశాఖ శుద్ధ నవమి): సీతమ్మ పుట్టిన రోజుగా కొన్ని ప్రాంతాల్లో జరుపుకుంటారు."
      ],
      culture: [
        "<b>తలంబ్రాలు</b>: తెలుగు పెళ్ళిళ్ళలో వధూవరులు ఒకరి తల మీద ఒకరు పసుపు బియ్యం పోసుకోవడం. భద్రాచలంలో ముత్యాలతో!",
        "త్యాగరాజు కృతి <b>\"సీతా కల్యాణ వైభోగమే\"</b> ఇప్పటికీ తెలుగు పెళ్ళిళ్ళలో పాడతారు.",
        "చాలా తెలుగు పెళ్ళి శుభలేఖల మీద సీతారాముల బొమ్మ, తలంబ్రాల శ్లోకం ఉంటాయి.",
        "<b>కూచిపూడి</b>లో \"సీతా కల్యాణం\" ఒక ప్రసిద్ధ నృత్య రూపకం."
      ],
      versions: [
        "In Tulsidas' <b>Ramcharitmanas</b>, Rama and Sita first see each other in a flower garden (Pushpavatika), Sita is present at the bow ceremony, and she garlands Rama after the bow breaks. Valmiki doesn't describe a garden meeting or a garland at the bow.",
        "In the Ramcharitmanas, <b>Parashurama</b> storms into the bow ceremony itself and argues with Lakshmana. In Valmiki, he meets Rama on the road home.",
        "Many plays and folk versions show a grand <b>swayamvara</b> where Ravana himself fails to lift the bow. In Valmiki, kings had come and failed earlier, and Ravana isn't there.",
        "🇹🇭 In Thailand's <b>Ramakien</b>, Sita is called <i>Nang Sida</i>."
      ],
      original: "Vishwamitra's story (Shabala, Vasishtha, his tapas and becoming Brahmarshi), Sita found in the furrow, the bow as the bride-price of valour, 5,000 men pulling the eight-wheeled cart, Rama asking permission, the bow breaking and everyone fainting except four, the four weddings, Janaka's \"iyam sita mama suta\" verse, Parashurama and Vishnu's bow on the road, and Bharata and Shatrughna going to Kekaya.",
      later: "The Pushpavatika garden meeting, the garland at the bow, Parashurama arriving at the ceremony, Ravana at a swayamvara, and the exact sites (Janakpur, Sitamarhi, Dhanusha) come from later versions and tradition."
    },
    activity: {
      quiz: [
        ["Easy", "శివ ధనుస్సును విరిచింది ఎవరు?", "శ్రీరాముడు"],
        ["Medium", "నలుగురు అన్నదమ్ములు ఎవరెవరిని పెళ్ళి చేసుకున్నారు?", "రాముడు–సీత, లక్ష్మణుడు–ఊర్మిళ, భరతుడు–మాండవి, శత్రుఘ్నుడు–శ్రుతకీర్తి"],
        ["Harder", "సీతకు \"సీత\" అనే పేరు ఎలా వచ్చింది?", "జనకుడు పొలం దున్నుతుంటే నాగలి చాలులో (సీత = నాగలి చాలు) దొరికింది కాబట్టి."]
      ],
      craft: {
        title: "Kalyanam time: paper garlands and talambralu 💐",
        text: "Cut flower shapes from coloured paper and thread them on wool to make two little garlands (మాలలు). Mix a handful of rice with a pinch of turmeric and a few drops of water to make yellow talambralu, and let it dry. Put the garlands on two dolls or toys as Sita and Rama. The 3-year-old gently sprinkles talambralu while everyone sings \"సీతా కల్యాణ వైభోగమే\"; the 8-year-old is the purohit and reads Janaka's verse!"
      },
      dinner: {
        te: "విశ్వామిత్రుడు కోపం గల రాజు నుంచి గొప్ప మునిగా మారారు. నువ్వు మార్చుకోవాలనుకునే ఒక అలవాటు ఏంటి? మేము (అమ్మా నాన్న) కూడా ఒకటి చెబుతాం!",
        en: "Vishwamitra changed from an angry king into a great sage. What's one habit you'd like to change? (Parents, share one too!)"
      }
    },
    next: "🎉 Bala Kanda complete! Next: Ayodhya Kanda begins. King Dasharatha decides to crown Rama…"
  }
];
