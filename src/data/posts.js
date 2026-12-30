import { CONTENT_STATUS } from "../utils/content";
import { asset } from "../utils/assets";

export const featuredPosts = [
  {
    slug: "due-settimane-palma",
    status: CONTENT_STATUS.DRAFT,
    title: "Due settimane a Palma",
    category: "Travel Journal",
    excerpt:
      "Due settimane per vivere Palma con un ritmo più pieno, alternando centro, mare, pause e giornate costruite con più respiro.",
    meta: "10 min lettura",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
    heroTitle: "Due settimane a Palma, con un ritmo più ampio e più naturale.",
    intro:
      "Una guida pensata per distribuire bene giornate, pause e zone della città senza comprimere tutto troppo in fretta.",
    sections: [
      {
        title: "Perché funziona bene su due settimane",
        text:
          "Palma rende molto meglio quando non la tratti come una semplice tappa veloce. Due settimane permettono di alternare centro, mare, pause vere e giornate più leggere senza perdere qualità.",
      },
      {
        title: "Come organizzare il tempo",
        text:
          "La cosa migliore è non riempire ogni giorno. Palma ha un ritmo che funziona bene con blocchi semplici: una zona principale, una pausa, una seconda parte più libera e una chiusura serale coerente.",
      },
      {
        title: "Che tipo di viaggio viene fuori",
        text:
          "Ne esce un soggiorno più fluido, ordinato e piacevole, dove la città non si esaurisce in pochi luoghi ma costruisce un’esperienza molto più completa.",
      },
    ],
  },
  {
    slug: "una-settimana-irlanda",
    status: CONTENT_STATUS.DRAFT,
    title: "Una settimana in Irlanda",
    category: "Travel Plan",
    freeHero: true,
    excerpt:
      "Sette giorni tra città, paesaggi aperti, soste panoramiche e tappe distribuite con una logica semplice.",
    meta: "9 min lettura",
    image: asset("irlanda-hero.jpg"),
    heroTitle: "Una settimana in Irlanda, senza caricare troppo il viaggio.",
    intro:
      "Una guida organizzata per giorni, pensata per distribuire bene tappe, spostamenti e pause lungo una settimana.",
    daySections: [
      {
        day: "Giorno 1",
        title: "Arrivo e primo approccio",
        text:
          "Qui inserirai il testo del primo giorno: arrivo, sistemazione, prima zona visitata, ritmo della giornata e prime impressioni.",
        image: asset("irlanda-day-1.jpg"),
      },
      {
        day: "Giorno 2",
        title: "Prima giornata piena",
        text:
          "Qui inserirai il testo della prima giornata completa: itinerario, luoghi principali, spostamenti e cosa ha senso fare senza correre.",
        image: asset("irlanda-day-2.jpg"),
      },
      {
        day: "Giorno 3",
        title: "Paesaggi e spostamenti",
        text:
          "Qui inserirai il testo del terzo giorno: tratte panoramiche, tappe naturali, eventuali soste utili e ritmo generale.",
        image: asset("irlanda-day-3.jpg"),
      },
      {
        day: "Giorno 4",
        title: "Tappa centrale del viaggio",
        text:
          "Qui inserirai il testo del quarto giorno: cuore dell’itinerario, luoghi più forti, atmosfera e organizzazione della giornata.",
        image: asset("irlanda-day-4.jpg"),
      },
      {
        day: "Giorno 5",
        title: "Giornata di equilibrio",
        text:
          "Qui inserirai il testo del quinto giorno: alternanza tra visita, spostamenti, pause e gestione più rilassata del viaggio.",
        image: asset("irlanda-day-5.jpg"),
      },
      {
        day: "Giorno 6",
        title: "Ultime tappe forti",
        text:
          "Qui inserirai il testo del sesto giorno: ultime visite davvero importanti, eventuali deviazioni utili e chiusura del percorso.",
        image: asset("irlanda-day-6.jpg"),
      },
      {
        day: "Giorno 7",
        title: "Chiusura del viaggio",
        text:
          "Qui inserirai il testo dell’ultimo giorno: conclusione, ultime ore utili, rientro e bilancio finale della settimana.",
        image: asset("irlanda-day-7.jpg"),
      },
    ],
  },
  {
    slug: "una-settimana-puglia",
    status: CONTENT_STATUS.DRAFT,
    title: "Una settimana in Puglia",
    category: "Travel Guide",
    excerpt:
      "Una settimana per costruire un viaggio chiaro tra borghi, mare, spostamenti lineari e tappe ben distribuite.",
    meta: "8 min lettura",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",
    heroTitle: "Una settimana in Puglia, con un itinerario semplice e leggibile.",
    intro:
      "Una guida pensata per alternare bene borghi, mare, pause e giornate più forti senza rendere il viaggio dispersivo.",
    sections: [
      {
        title: "Come impostare la settimana",
        text:
          "In Puglia conviene evitare itinerari troppo spezzati. Una settimana funziona bene se scegli un asse chiaro e distribuisci le tappe senza continui cambi di base.",
      },
      {
        title: "Alternare luoghi e ritmo",
        text:
          "Il viaggio rende meglio quando alterni giornate più visive, borghi, tratti di costa e momenti più leggeri. Il valore sta proprio nell’equilibrio.",
      },
      {
        title: "Che tipo di esperienza costruisce",
        text:
          "Ne esce una settimana ordinata e molto leggibile, in cui il paesaggio, la luce e i centri storici lavorano insieme senza creare confusione.",
      },
    ],
  },
  {
    slug: "dove-mangiare-bucarest",
    status: CONTENT_STATUS.PUBLISHED,
    title: "Dove mangiare a Bucarest: 6 locali che abbiamo provato",
    category: "Travel Guide",
    author: "Europando",
    date: "Viaggio: aprile 2026",
    readingTime: "4 minuti di lettura",
    meta: "4 min lettura",
    excerpt: "Un panino da pochi euro, una cena con musica dal vivo e un cocktail sui tetti di Bucarest. I sei locali in cui abbiamo mangiato durante il nostro viaggio.",
    heroImage: "/bucarest-article-victoriei.jpg",
    heroAlt: "Calea Victoriei durante il nostro viaggio a Bucarest",
    heroCaption: "Una passeggiata lungo Calea Victoriei, aprile 2026.",
    heroAspect: "1000/1333",
    intro: "Una sera a Bucarest abbiamo cenato da Luca spendendo pochi euro. Poco dopo eravamo seduti dentro una bolla trasparente, con un cocktail e un piatto di papanași davanti. Ci piace viaggiare così: a volte basta un panino, altre volte ci concediamo una serata particolare. Durante il ponte del 25 aprile abbiamo provato questi sei locali. Se state organizzando un weekend a Bucarest, vi lasciamo i nostri indirizzi e qualche consiglio.",
    quickGuide: [
      { name: "Coftale Coffee Shop", id: "coftale", moment: "Colazione", detail: "Caffetteria e pancake", icon: "coffee" },
      { name: "Gram Bistro", id: "gram", moment: "Colazione", detail: "Prima di ripartire", icon: "coffee" },
      { name: "Luca", id: "luca", moment: "Pasto veloce", detail: "Pochi euro nella nostra esperienza", icon: "food" },
      { name: "In House Pastrami", id: "pastrami", moment: "Pranzo", detail: "Sandwich di pastrami", icon: "food" },
      { name: "Hanu’ lui Manuc", id: "manuc", moment: "Cena", detail: "Cucina rumena e atmosfera", icon: "food" },
      { name: "Linea / Closer to the Moon", id: "linea", moment: "Dopo cena", detail: "Cocktail, dolce e vista", icon: "drink" },
    ],
    sections: [
      { title: "Dove fare colazione a Bucarest" },
      {
        title: "Coftale Coffee Shop",
        id: "coftale",
        level: 3,
        paragraphs: [
          "Da fuori non sembra niente di che, ma vale davvero la pena entrare. Abbiamo iniziato qui il nostro primo giorno intero a Bucarest, con i pancake che vedete in foto.",
          "Da qui siamo andati a vedere la strada degli ombrelli e poi la libreria Cărturești Carusel. Coftale non è proprio in centro, ma se volete fare una colazione con calma prima di iniziare il giro della città, secondo noi merita."
        ],
        images: [{ src: "/bucarest-article-colazione.jpg", alt: "Pancake serviti durante la colazione da Coftale Coffee Shop", caption: "La nostra colazione da Coftale, aprile 2026.", aspect: "1000/1333", afterParagraph: 0 }],
        practical: { address: "Strada Ștefan Mihăileanu 42, Bucarest", note: "Controllate gli orari prima di andare.", url: "https://www.vereda.guide/bucharest/coftale", label: "Scheda del locale" }
      },
      {
        title: "Gram Bistro",
        id: "gram",
        level: 3,
        paragraphs: [
          "Gram Bistro ce l’eravamo lasciato per l’ultima mattina. Ci tenevamo a provare anche questa colazione prima di salutare Bucarest.",
          "Lo trovate a due passi da Piața Victoriei. Quella mattina, sapendo di dover raggiungere l’aeroporto più tardi, ci siamo goduti la colazione e per pranzo ci siamo organizzati con qualcosa da asporto."
        ],
        images: [{ src: "/bucarest-article-colazione-finale.jpg", alt: "I piatti della nostra ultima colazione da Gram Bistro", caption: "L’ultima colazione prima del rientro.", aspect: "1200/669", afterParagraph: 0 }],
        practical: { address: "Nicolae Titulescu 6–8, Bucarest", url: "https://www.grambistro.ro/", label: "Sito ufficiale" }
      },
      { title: "Dove mangiare spendendo poco a Bucarest" },
      {
        title: "Luca",
        id: "luca",
        level: 3,
        paragraphs: [
          "Se avete in programma di girare Bucarest per tutto il giorno, segnatevi Luca. È una catena di panini, hot dog e prodotti da forno che trovate in diversi punti della città. Noi ci abbiamo cenato una sera per pochi euro, prima di andare a bere qualcosa da Linea.",
          "Ci siamo tornati anche l’ultimo giorno per prendere il pranzo da portare via. Quando si viaggia per pochi giorni è comodo avere un posto del genere: non avete bisogno di sedervi al ristorante a ogni pasto e vi rimane qualcosa in più per il resto del viaggio."
        ],
        practical: { note: "Diversi punti vendita a Bucarest.", url: "https://lucatraditie.ro/", label: "Sito della catena" }
      },
      { title: "Dove mangiare il pastrami a Bucarest" },
      {
        title: "In House Pastrami",
        id: "pastrami",
        level: 3,
        paragraphs: [
          "Domenica mattina abbiamo noleggiato le bici al parco Herăstrău. Per pranzo abbiamo cambiato completamente genere e siamo andati da In House Pastrami. Il sandwich che abbiamo mangiato quel giorno lo vedete qui sotto.",
          "Vi lasciamo l’indirizzo esatto del locale in cui siamo stati, perché ne esiste anche un altro: Strada Speranței 1, nei pressi di Piața Rosetti. Se amate il pastrami, mettetelo in lista."
        ],
        images: [{ src: "/bucarest-article-pastrami.jpg", alt: "Il sandwich di pastrami che abbiamo provato da In House Pastrami", caption: "Il nostro pranzo da In House Pastrami, aprile 2026.", aspect: "1000/1333", afterParagraph: 0 }],
        practical: { address: "Strada Speranței 1, 030167 Bucarest", url: "https://pastrami.ro/", label: "Sito ufficiale e menù" }
      },
      { title: "Dove provare la cucina tradizionale rumena" },
      {
        title: "Hanu’ lui Manuc",
        id: "manuc",
        level: 3,
        paragraphs: [
          "Siamo arrivati a Bucarest verso sera e abbiamo subito scelto Hanu’ lui Manuc per cena. Non ci aspettavamo di trovare un cortile così animato: tavoli pieni, musica dal vivo e gente che ballava. Il nostro primo contatto con la città è stato proprio questo.",
          "I prezzi ci sono sembrati nella media. Più che per una singola portata, però, ci torneremmo per la serata in sé. Finito di mangiare, uscite nel Centrul Vechi e fatevi un giro senza una meta: noi abbiamo trovato la stessa voglia di far festa anche nelle strade del centro."
        ],
        images: [{ src: "/bucarest-article-hanul-1.jpg", alt: "Un piatto della nostra prima cena tradizionale da Hanu’ lui Manuc", caption: "Il piatto fotografato durante la prima cena a Bucarest.", aspect: "1000/1333", afterParagraph: 0 }, { src: "/bucarest-article-hanul-2.jpg", alt: "Il cortile di Hanu’ lui Manuc illuminato e affollato di sera", caption: "Il cortile durante la nostra cena.", aspect: "1000/1333", afterParagraph: 0 }],
        practical: { address: "Strada Franceză 62–64, Bucarest", note: "Se vi interessa la musica dal vivo, chiedete quando è prevista.", url: "https://hanumanucrestaurant.ro/en/contact/", label: "Sito ufficiale e prenotazioni" }
      },
      { title: "Dove bere un cocktail con vista" },
      {
        title: "Linea / Closer to the Moon",
        id: "linea",
        level: 3,
        paragraphs: [
          "Dopo la cena veloce da Luca siamo saliti da Linea, un rooftop in pieno centro. È stata una delle esperienze più belle del viaggio: ci siamo seduti dentro una bolla trasparente e davanti a noi c’era la chiesa Zlătari illuminata.",
          "Abbiamo preso un cocktail e i papanași, i dolci tipici rumeni. Potete anche cenare da Linea, ma noi vi consigliamo di fare come abbiamo fatto quella sera: mangiare altrove e salire per il dopo cena. Se vi piacerebbe sedervi all’interno di una bolla, informatevi sulla disponibilità prima di prenotare."
        ],
        practical: { address: "Strada Lipscani 17, Bucarest", url: "https://booklinea.me/", label: "Sito ufficiale e prenotazioni" }
      },
      {
        title: "Quale locale scegliere durante un weekend a Bucarest",
        paragraphs: [
          "Se dovessimo rifare quel weekend, ripeteremmo volentieri le prime due serate: cena tradizionale da Hanu’ lui Manuc appena arrivati e, il giorno dopo, Luca e cocktail da Linea. Per noi è stato un ottimo modo per conoscere due aspetti della vita serale di Bucarest, senza spendere troppo ogni sera.",
          "Per i prezzi, gli orari e le prenotazioni consultate i siti dei locali: possono essere cambiati rispetto al nostro viaggio di aprile."
        ],
        links: [{ to: "/articoli/bucarest-ci-ha-sorpresi/", label: "Leggi il nostro racconto: Bucarest ci ha sorpresi" }]
      }
    ],
    relatedDestination: { slug: "bucarest", name: "Bucarest", text: "Nella guida di Bucarest trovi l’itinerario giorno per giorno, cosa vedere, come spostarti e i consigli che abbiamo raccolto durante il viaggio." },
    seo: {
      title: "Dove mangiare a Bucarest: 6 locali provati | Europando",
      description: "Dove mangiare a Bucarest? Sei locali provati durante il nostro viaggio: cucina rumena, colazioni, street food e rooftop, con consigli pratici.",
    },
  },
  {
    slug: "bucarest-in-2-giorni",
    status: CONTENT_STATUS.DRAFT,
    title: "Bucarest in 2 giorni",
    category: "Travel Guide",
    excerpt:
      "Qui inserirai l'estratto: una versione compressa dell'itinerario per chi ha solo un weekend a disposizione.",
    meta: "6 min lettura",
    image: asset("bucarest-hero.jpg"),
    heroTitle: "Bucarest in 2 giorni, il weekend essenziale.",
    intro:
      "Qui inserirai l'introduzione: per chi è pensato questo itinerario ridotto e in cosa si differenzia dalla guida completa in 3-4 giorni.",
    sections: [
      {
        title: "Primo giorno",
        text:
          "Qui inserirai il testo del primo giorno: cosa tenere dall'itinerario completo, cosa tagliare, priorità.",
      },
      {
        title: "Secondo giorno",
        text:
          "Qui inserirai il testo del secondo giorno: chiusura del weekend, ultime tappe, eventuale nota su rientro o partenza.",
      },
      {
        title: "Cosa sacrificare rispetto a una permanenza più lunga",
        text:
          "Qui inserirai il testo su cosa manca in 2 giorni rispetto ai 3-4 della guida principale, per chi vuole valutare se allungare il viaggio.",
      },
    ],
  },
  {
    "slug": "come-arrivare-muoversi-bucarest",
    "title": "Aeroporto di Bucarest: come raggiungere il centro e viceversa",
    "category": "Travel Guide",
    "author": "Europando",
    "date": "Viaggio: aprile 2026",
    "readingTime": "5 minuti di lettura",
    "meta": "5 min lettura",
    "excerpt": "Se avete prenotato un volo per Bucarest, non è detto che vi serva un taxi: dall’aeroporto di Otopeni potete arrivare in centro anche con meno di un euro.",
    "heroImage": "/bucarest-article-ateneul.jpg",
    "heroAlt": "L’Ateneo Romeno visto dal giardino",
    "heroCaption": "L’Ateneo Romeno, durante il nostro viaggio a Bucarest.",
    "heroAspect": "1000/1333",
    "intro": "Per il ponte del 25 aprile siamo partiti in due per Bucarest. Avevamo l’alloggio in centro storico, vicino a Piața Universității, e appena arrivati in aeroporto abbiamo chiamato un Bolt. Al ritorno abbiamo deciso di prendere l’autobus 100 da Piața Victoriei. Due modi diversi di spostarsi, con entrambi ci siamo trovati bene.",
    "sections": [
      {
        "id": "confronto",
        "title": "Quale mezzo conviene dall’aeroporto di Bucarest al centro?",
        "paragraphs": [
          "Una cosa da controllare quando prenotate il volo: Bucarest ha due aeroporti. In questo articolo parliamo di Henri Coandă, quello di Otopeni (OTP), non di Băneasa (BBU).",
          "Prima di scegliere il mezzo, guardate la posizione del vostro alloggio sulla mappa. Se siete vicini a una fermata del 100, spendete pochissimo. Se invece dovete fare diversi cambi, valutate anche Bolt, Uber o il taxi."
        ],
        "comparison": [
          [
            "Autobus 100",
            "0,56 € (3 lei) a persona",
            "Zona Piața Unirii, Università o Piața Romană"
          ],
          [
            "Treno CFR",
            "1,31 € (7 lei) a persona",
            "Zona Gara de Nord o coincidenza ferroviaria"
          ],
          [
            "Taxi autorizzato",
            "0,43–0,65 €/km (2,29–3,50 lei/km)",
            "Arrivo direttamente all’alloggio"
          ],
          [
            "Bolt / Uber",
            "Prezzo variabile per auto",
            "Più persone, bagagli o alloggio distante dalle fermate"
          ]
        ],
        "afterComparison": "Se viaggiate in due, una tratta in autobus costa circa 1,12 € (6 lei), mentre in treno circa 2,62 € (14 lei). In tre, rispettivamente circa 1,68 € (9 lei) e 3,93 € (21 lei), senza contare eventuali altri mezzi. Per Bolt o Uber il prezzo nell’app è quello dell’intera corsa. Gli importi in euro sono indicativi.",
        "links": [
          {
            "to": "/destinazioni/bucarest/",
            "label": "La nostra guida a Bucarest in 3–4 giorni"
          }
        ]
      },
      {
        "id": "autobus",
        "title": "Autobus 100 da Otopeni al centro",
        "paragraphs": [
          "Il 100 è l’autobus da cercare se avete preso un alloggio in centro. Arriva a Piața Unirii 2 e ferma anche a Piața Victoriei, Piața Romană e nella zona dell’Università (Piața 21 Decembrie 1989).",
          "Una cosa a cui fare attenzione: per i lavori nella zona Arrivi (Sosiri), al momento l’autobus ferma solo alle Partenze (Plecări). Cercate la fermata Aeroport Henri Coandă e controllate che non ci siano variazioni.",
          "Ne passa uno ogni 15 minuti circa di giorno e ogni 30 minuti di notte. Quanto ci mette? Dipende dal traffico.",
          "Non serve andare alla ricerca di una biglietteria: con una carta contactless o uno smartphone abilitato potete pagare direttamente sul bus. Attendete la conferma e assicuratevi di avere un biglietto per ogni persona. La corsa costa circa 0,56 € (3 lei) e vale 90 minuti sui mezzi di superficie. Se dovete prendere anche la metro, c’è il biglietto integrato di 120 minuti a circa 1,31 € (7 lei), da acquistare come tale; il treno per l’aeroporto non è incluso."
        ],
        "practical": {
          "note": "Fermate, direzione e aggiornamenti del servizio.",
          "url": "https://stbdigital.ro/linie/100",
          "label": "Consulta la linea 100 su STB"
        }
      },
      {
        "id": "treno",
        "title": "Treno dall’aeroporto a Gara de Nord",
        "paragraphs": [
          "Se dormite vicino a Gara de Nord o dovete proseguire in treno, c’è anche il collegamento ferroviario. Ci mette circa 20–25 minuti a raggiungere la stazione Nord. I treni passano in genere ogni 40 minuti, anche di notte.",
          "Per raggiungere la stazione dell’aeroporto seguite le indicazioni al piano terra degli Arrivi. Tenete presente che Gara de Nord non è nel centro storico: se avete preso un alloggio a Lipscani, dovrete poi prendere un altro mezzo o proseguire a piedi, secondo la distanza.",
          "Con CFR Călători il biglietto costa circa 1,31 € (7 lei). Potete comprarlo online, nell’app, in biglietteria o alle macchinette; sui treni abilitati c’è anche il POS contactless. Fate attenzione se pensate di comprarlo dal controllore: in quel caso costa circa 2,62 € (14 lei). Controllate il gestore del treno che avete scelto."
        ],
        "practical": {
          "note": "Orario per il giorno del viaggio, in entrambe le direzioni.",
          "url": "https://mersultrenurilor.infofer.ro/",
          "label": "Consulta gli orari dei treni"
        }
      },
      {
        "id": "taxi-bolt",
        "title": "Taxi, Bolt e Uber: come siamo arrivati noi",
        "paragraphs": [
          "Quando siamo atterrati abbiamo chiamato un Bolt e siamo arrivati direttamente all’alloggio. Abbiamo speso 63 lei, l’equivalente di circa 12 € in due. Per una cifra del genere, noi abbiamo preferito la comodità dell’auto.",
          "Anche durante il weekend, quelle poche volte che abbiamo avuto bisogno di un mezzo, abbiamo scelto Bolt. Dormivamo in centro e la maggior parte delle cose da vedere era vicina, quindi non ci serviva spostarci molto.",
          "Se scegliete Bolt o Uber, date un’occhiata al prezzo nell’app prima di prenotare: non è detto che troviate la stessa tariffa che abbiamo trovato noi. Il punto di ritiro attualmente indicato dall’aeroporto è alle Partenze; per raggiungerlo seguite la posizione nell’app.",
          "Ci sono anche i taxi autorizzati, con tariffe indicate dall’aeroporto di circa 0,43–0,65 € al chilometro (2,29–3,50 lei/km). Controllate quella esposta sull’auto prima di salire."
        ],
        "practical": {
          "url": "https://bucharestairports.ro/aeroportul-international-henri-coanda-bucuresti/acces-la-si-de-la-aeroport/taxi-rideshare/",
          "label": "Taxi e ridesharing: indicazioni dell’aeroporto"
        }
      },
      {
        "id": "ritorno",
        "title": "Come raggiungere l’aeroporto di Bucarest dal centro",
        "paragraphs": [
          "L’ultimo giorno abbiamo fatto colazione da Gram Bistro e per pranzo abbiamo preso qualcosa da Luca, prima di andare in aeroporto. Abbiamo preso il 100 da Piața Victoriei e pagato direttamente con il tap and go, sul bus. Ci siamo trovati bene: era puntuale, comodo e non troppo affollato.",
          "Se partite da Piața Unirii, la fermata da cercare è Piața Unirii 4, in direzione Aeroport Henri Coandă. Il bus passa anche da Universitate, Piața Romană e Piața Victoriei. Sul sito o nell’app STB potete controllare il punto esatto della fermata.",
          "Se tornate in aeroporto in treno, cercate invece il collegamento da București Nord verso Aeroport Henri Coandă e controllate il binario. Per il ritorno vi consigliamo di non contare sull’ultima corsa utile: calcolate anche il tempo per arrivare alla fermata e un margine per eventuali ritardi, oltre al tempo richiesto dalla compagnia aerea in aeroporto."
        ],
        "links": [
          {
            "to": "/articoli/dove-mangiare-bucarest/",
            "label": "Dove abbiamo mangiato a Bucarest: i nostri 6 locali"
          }
        ],
        "tip": "Se tornassimo a Bucarest faremmo la stessa scelta: un Bolt appena arrivati e il 100 per tornare in aeroporto."
      },
      {
        "id": "notte",
        "title": "Arrivate di notte o avete un volo molto presto?",
        "paragraphs": [
          "Il 100 circola anche dopo mezzanotte? Sì, indicativamente ogni 30 minuti. Controllate comunque gli orari del giorno in cui viaggiate.",
          "Si può pagare con la carta? Sì, direttamente sui validatori contactless STB. Non serve cambiare contanti solo per il biglietto del bus.",
          "Il treno arriva in centro storico? No, arriva a Gara de Nord. Se avete un alloggio in centro controllate come raggiungerlo dalla stazione, soprattutto se arrivate di notte."
        ],
        "links": [
          {
            "to": "/articoli/bucarest-ci-ha-sorpresi/",
            "label": "Bucarest ci ha sorpresi: il racconto del nostro viaggio"
          }
        ]
      },
      {
        "id": "fonti",
        "title": "Link utili prima di partire",
        "paragraphs": [
          "Prima di partire, qui trovate le indicazioni per le fermate, gli orari e i prezzi dei biglietti."
        ],
        "sources": [
          [
            "Aeroporto Henri Coandă — autobus e fermate",
            "https://bucharestairports.ro/aeroportul-international-henri-coanda-bucuresti/acces-la-si-de-la-aeroport/autobuz/"
          ],
          [
            "STB — tariffe dei trasporti pubblici",
            "https://www.stb.ro/en/tarife"
          ],
          [
            "STB — modalità di pagamento",
            "https://www.stb.ro/modplata"
          ],
          [
            "Aeroporto Henri Coandă — collegamento ferroviario",
            "https://bucharestairports.ro/aeroportul-international-henri-coanda-bucuresti/acces-la-si-de-la-aeroport/tren/"
          ],
          [
            "CFR Călători — biglietti e tariffe",
            "https://www.cfrcalatori.ro/bucuresti-nord-aeroport-henri-coanda/"
          ],
          [
            "BCE — cambio euro/leu rumeno",
            "https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/eurofxref-graph-ron.en.html"
          ]
        ]
      }
    ],
    "relatedDestination": {
      "slug": "bucarest",
      "name": "Bucarest",
      "text": "Nella guida trovate il nostro itinerario, cosa vedere e tutti i consigli per organizzare un weekend in città."
    },
    "seo": {
      "title": "Aeroporto Bucarest-centro: bus, treno e taxi | Europando",
      "description": "Come arrivare dall’aeroporto di Bucarest Otopeni al centro e viceversa. Confronta bus 100, treno, taxi, Bolt e Uber per costi, fermate e arrivi notturni."
    },
    "status": CONTENT_STATUS.PUBLISHED
  },
  {
    slug: "bucarest-budget-basso",
    status: CONTENT_STATUS.DRAFT,
    title: "Bucarest con un budget contenuto",
    category: "Travel Guide",
    excerpt:
      "Qui inserirai l'estratto: come vivere Bucarest spendendo poco, tra alloggio, trasporti e cibo.",
    meta: "6 min lettura",
    image: asset("bucarest-hero.jpg"),
    heroTitle: "Bucarest con un budget contenuto.",
    intro:
      "Qui inserirai l'introduzione: perché Bucarest si presta a un viaggio economico e cosa aspettarsi in termini di spesa media.",
    sections: [
      {
        title: "Dove dormire spendendo poco",
        text:
          "Qui inserirai il testo su zone e tipologie di alloggio più economiche, collegandoti alle zone già indicate nella guida principale.",
      },
      {
        title: "Mangiare senza spendere troppo",
        text:
          "Qui inserirai il testo su colazioni, street food e locali economici, riprendendo la lista della guida principale.",
      },
      {
        title: "Spostamenti e attività a basso costo",
        text:
          "Qui inserirai il testo su trasporti pubblici economici e attività gratuite o quasi (parchi, passeggiate, quartieri da vedere a piedi).",
      },
    ],
  },
];
