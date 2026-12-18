/* Genererad från content.json med node build-content.cjs. */
const CONTENT = {
  "version": "1.1.0",
  "role": "Departementet för transport och tillåten förflyttning",
  "questions": [
    {
      "id": "depot",
      "text": "Depån ska säljas. Vem får köpa den?",
      "follow": "ownership",
      "next": "Och de som jobbar där?"
    },
    {
      "id": "uniform",
      "text": "Föraren vill välja kläder själv. Vad säger du?",
      "follow": "name",
      "next": "Resenärerna kräver att föraren byts ut. Och nu?"
    },
    {
      "id": "strike",
      "text": "Förarna strejkar inför nationaldagen. Ditt första drag?",
      "follow": "deal",
      "next": "Vad får inte förhandlas bort?"
    },
    {
      "id": "plan",
      "text": "Bussen finns bara i tidtabellen. Vad gör du?"
    },
    {
      "id": "village",
      "text": "Bybussen går med förlust. Vad ska bort?"
    },
    {
      "id": "credit",
      "text": "Kollegan stjäl din reform i direktsändning. Vad gör du?"
    }
  ],
  "people": [
    {
      "id": "vera",
      "name": "Vera Laskin",
      "row": 0,
      "age": "Tidigare regional trafikdirektör",
      "cv": [
        "Ledde trafikförvaltningen i elva år. Samlade fem depåers inköp i ett offentligt bolag.",
        "Behöll den olönsamma söndagsturen till bruket. Krävde samtidigt att samtliga förare skulle bära regionens gamla tjänstemössa."
      ],
      "letter": "Ingen ska bli strandsatt för att plånboken är tom. Hos mig går sista bussen efter kvällsandakten, även sedan kyrkan stängde.",
      "answers": {
        "depot": [
          "Ingen. Staten ska inte behöva hyra tillbaka sin egen skiftnyckel.",
          3,
          "Brynens inre delar närmar sig varandra. Munnen är lätt öppen."
        ],
        "ownership": [
          "De blir kvar. Chefen måste lära upp någon i att vara oersättlig.",
          0,
          "Blicken ligger stilla. Läpparna är avslappnade."
        ],
        "uniform": [
          "Uniformen stannar. Folk ska känna igen överheten, även när den kör fel.",
          2,
          "Ögonbrynen sänks och läpparna pressas samman."
        ],
        "name": [
          "Vi har ett reglemente. Missnöje blir inte en merit för att det är folkligt.",
          2,
          "Ögonbrynen ligger lågt. Munnen är sluten."
        ],
        "strike": [
          "Jag följer avtalet. Fosterlandet har aldrig betalat en timmes övertid.",
          0,
          "Ögonen är riktade rakt fram. Mungiporna varken höjs eller sänks."
        ],
        "deal": [
          "Rasterna. En död förare får inte räknas som permanent utvilad.",
          3,
          "Pannan veckas svagt. Blicken stannar kvar."
        ],
        "plan": [
          "Jag utfärdar intyg. Ingen ska bli övergiven av staten utan dokumentation.",
          2,
          "Blicken är stadig och läpparna hålls tätt ihop."
        ],
        "village": [
          "Direktörens tjänstebil. Då blir bybussen plötsligt en ledningsfråga.",
          0,
          "Ansiktet är stilla. Blicken möter din."
        ],
        "credit": [
          "Han får äran. Jag ser till att han skriver under ansvaret också.",
          1,
          "Bryn höjs en aning. Ett kort leende syns."
        ]
      }
    },
    {
      "id": "milo",
      "name": "Milo Fered",
      "row": 1,
      "age": "Tidigare chef för Fered Trafikpartner",
      "cv": [
        "Byggde upp ett privat bussbolag med kommunala köravtal. Sålde det strax före regionens övertagande.",
        "Lanserade samma nattlinje som familjetrygghet under en regering och som frihetsreform under nästa. Avgångarna ändrades inte."
      ],
      "letter": "Låt utförarna tävla om uppdraget och resenärerna välja hur de lever. Jag har öppnat linjer som andra ansåg omöjliga. För det mesta behövde vi bara hitta någon som ville stå för invigningen.",
      "answers": {
        "depot": [
          "Mitt gamla bolag. De behöver bara veta priset innan det blir offentligt.",
          1,
          "Ögonen öppnas något och ett litet leende syns."
        ],
        "ownership": [
          "De får köpa aktier. Då blir övertiden ett ägaransvar.",
          1,
          "Bryn höjs. Leendet ligger kvar."
        ],
        "uniform": [
          "Föraren väljer. Jag avskedar inte billig arbetskraft för att roa dyra moralister.",
          0,
          "Blicken är lugn. Munnen är avslappnad."
        ],
        "name": [
          "Jag inför klagomålsavgift. Äntligen en kundgrupp som aldrig blir nöjd.",
          3,
          "Brynens inre delar höjs lite och munnen öppnas på glänt."
        ],
        "strike": [
          "Underleverantörerna. Fosterlandskärlek ingår i deras timpris, men bara tills kamerorna slocknar.",
          1,
          "Mungiporna höjs svagt. Ögonen är riktade mot dig."
        ],
        "deal": [
          "Mitt påslag. Patriotismen får underleverantören gärna bjuda på.",
          2,
          "Ögonbrynen sänks något. Leendet har försvunnit."
        ],
        "plan": [
          "Sälj månadskort. Folk betalar redan för att hoppas på pension.",
          0,
          "Ansiktet är stilla, med lätt isärdragna läppar."
        ],
        "village": [
          "Subventionen. Att vilja komma hem är inte samma sak som betalningsvilja.",
          3,
          "Pannan veckas svagt. Mungiporna dras en aning nedåt."
        ],
        "credit": [
          "Jag applåderar. Sedan skickar mitt bolag fakturan för genomförandet.",
          1,
          "Ögonbrynen höjs och ett litet leende syns."
        ]
      }
    },
    {
      "id": "tessa",
      "name": "Tessa Orlov",
      "row": 2,
      "age": "Tidigare samordnare för resenärskooperativet Linje Noll",
      "cv": [
        "Öppnade den nedlagda brukslinjen med förare och resenärer som gemensamma ägare.",
        "Tog bort biljettspärrarna före förhandlingarna om taxan. Pengarna till reservdelar kom från försäljningen av spärrarna."
      ],
      "letter": "Mitt gamla chefskontor är väntrum nu. För första gången sitter folk där utan att bli uppsagda.",
      "answers": {
        "depot": [
          "Förarna. Staten har redan betalat chefen för att köra verksamheten i botten.",
          1,
          "Ögonbrynen höjs. Munnen breddas i ett litet leende."
        ],
        "ownership": [
          "Förarna får nycklarna. Styrelsen får behålla konferensbordet om den bär ut det själv.",
          2,
          "Bryn ligger lågt. Läpparna pressas samman."
        ],
        "uniform": [
          "Föraren väljer kläder. Staten har redan lagt sig i vart alla ska.",
          2,
          "Blicken hålls rakt fram. Käken är spänd och munnen sluten."
        ],
        "name": [
          "Vi byter ut klagomålsnämnden. De har ändå aldrig kunnat flytta något annat än personal.",
          0,
          "Ögonen ligger stilla. Läpparna slappnar av."
        ],
        "strike": [
          "Jag slopar biljettkontrollen. Aktieägarna får också prova att bli utan inkomst.",
          1,
          "Bryn höjs och ett litet leende syns."
        ],
        "deal": [
          "Strejkkassan stannar hos förarna. Bolaget får betalt i applåder.",
          2,
          "Pannan stramas. Läpparna blir en smal linje."
        ],
        "plan": [
          "Jag stänger trafikledningen. En stillastående buss behöver inte fler stopp.",
          3,
          "Brynens inre delar dras ihop. Munnen är lite öppen."
        ],
        "village": [
          "Vinstkravet. Man ska inte behöva ligga i en kista för att samåka från byn.",
          0,
          "Blicken är lugn. Mungiporna varken höjs eller sänks."
        ],
        "credit": [
          "Jag låter honom inviga reformen. Sedan avskaffar jag invigningskontoret.",
          1,
          "Ögonen öppnas en aning. Ett kort leende syns."
        ]
      }
    }
  ],
  "colleagues": [
    {
      "name": "Rut Vinge",
      "role": "Infrastruktur",
      "text": "Rut samlade vattenverken i offentlig drift och gav alla kommuner samma insyn i inköpen. När en borgmästare ville hoppa över granskningen stoppade hon även den egna partivännens beställning. Hon återinförde verkens gamla invigningsceremoni: ”Folk ska känna igen den stat de betalar för.”"
    },
    {
      "name": "Nils Åker",
      "role": "Energi",
      "text": "Nils lät bostadskvarteren ta över elbolagets laddstolpar gemensamt. Han skrotade kravet att varje reparation skulle godkännas i huvudstaden. När bolaget vägrade låna ut verktygen öppnade han dess verkstad för de lokala reparatörerna. Han strök samtidigt könskraven i yrkesutbildningen."
    },
    {
      "name": "Siv Brolin",
      "role": "Näringsliv",
      "text": "Siv sålde statens mässhallar till privata utförare och bytte invigningstal när regeringen bytte majoritet. Hon avskaffade kravet på vigselbevis för att makar skulle få dela företagslån: ”Jag vill veta om de kan betala, inte vem de går hem med.” Hon erbjuder gärna en kollega en tjänst om det öppnar nästa affär."
    }
  ],
  "news": {
    "vera": [
      {
        "id": "v1",
        "title": "Enad regering öppnar landets vägar",
        "team": "Vera Laskin och Nils Åker · uppdrag 1",
        "text": "En depåbrand hade stoppat bussarna i tre län. Vid mötet lade Laskin fram en gemensam körlista. Åker rev loss sidorna som krävde central signatur och bad depåerna starta direkt. Laskin vägrade godkänna utbetalningarna utan hela listan.",
        "tv": "Vid bränsleutlämningen krävde de sedan varsin kvittens för samma tank. Förarna började köra i skytteltrafik mellan de två borden. Då hittade de en gammal genomfart bakom elverket. Där kunde bussarna tanka direkt och nå de avskurna orterna. Båda ministrarna vill nu få det andra bordet avvecklat.",
        "result": "Bussarna går igen. Depåbranden är hanterad."
      },
      {
        "id": "v2",
        "title": "Ingen ort bortglömd i den nya planen",
        "team": "Vera Laskin och Rut Vinge · uppdrag 2, en senare dag",
        "text": "Rut Vinge och Vera Laskin lade samman verkens leveranslistor med bussarnas omlopp. När en direktör ville ge det egna länet förtur hänvisade båda till samma turordning. Varje kommun fick samma möjlighet att kontrollera beslutet.",
        "tv": "Ministrarna sitter kvar vid samma bord när den sista chauffören hämtat sin körlista. Båda har strukit sina egna hemorters förtur. Men det finns bara tolv fungerande bussar till arton omlopp. På sex orter väntar resenärerna fortfarande. I kvällssändningen räknas dessa som orter med ännu obruten förväntan.",
        "result": "Trafikbristen kvarstår. Alla beställda turer kunde inte köras."
      }
    ],
    "milo": [
      {
        "id": "m1",
        "title": "Staten och företagen förenade i ny trafikmodell",
        "team": "Milo Fered och Rut Vinge · uppdrag 1",
        "text": "Efter depåbranden ville Fered ge tre privata bolag långa nödavtal. Vinge krävde offentliga inköp och samma villkor för alla län. De vägrade skriva under varandras beställningar. Fered kallade Vinges blanketter ett handelshinder; hon krävde att även det uttalandet diariefördes.",
        "tv": "Bolagen började tävla om att visa att de kunde leverera innan avtalen var klara. Vinge lade varje körd tur i ett öppet register för att kunna granska ersättningen. Fered använde registret som resultatlista och fick bolagen att lägga in ännu fler turer. Bussarna kom fram. Ingen av ministrarna vill kalla det den andras system.",
        "result": "Bussarna går igen. Depåbranden är hanterad."
      },
      {
        "id": "m2",
        "title": "Valfriheten når även hållplatsen",
        "team": "Milo Fered och Siv Brolin · uppdrag 2, en senare dag",
        "text": "Fered och Brolin erbjöd företagen gemensamma skyltplatser om de lånade ut småbussar till glesbygden. De bytte utan invändningar projektets namn när en stor sponsor ville sälja det som familjepolitik. Förarkraven behölls, men kravet på makar i samma hushåll ströks ur ansökan.",
        "tv": "Brolin hämtade fordon från en branschmässa medan Fered ringde resenärsföreningarna. De tipsade varandra om lediga förare och delade på den sista skyltplatsen. Bilarna räckte ändå inte till alla byar. På invigningen delades därför kartan i två: de anslutna orterna och de framtida kunderna.",
        "result": "Trafikbristen kvarstår. Alla beställda turer kunde inte köras."
      }
    ],
    "tessa": [
      {
        "id": "t1",
        "title": "Två vägar till samma nationella framgång",
        "team": "Tessa Orlov och Rut Vinge · uppdrag 1",
        "text": "Efter depåbranden öppnade Orlov de kvarvarande verkstäderna för förarna och lät dem välja körordning. Vinge förseglade reservdelslagret tills någon tagit emot statens inventarielista. Orlov hängde listan på anslagstavlan och bad förarna skriva vad de faktiskt behövde. Vinge satte tillbaka listan i sin pärm.",
        "tv": "Varje gång Orlov tog ut en buss krävde Vinge ett nytt inventeringsblad. Till sist tömde förarna lagret på reservdelar för att kunna visa upp en slutlig nollista. Med delarna lagade de bussarna som väntat längst. Trafiken kom igång medan ministrarna grälade om vem som hade avskaffat lagret.",
        "result": "Bussarna går igen. Depåbranden är hanterad."
      },
      {
        "id": "t2",
        "title": "Folket tar plats i trafikens framtid",
        "team": "Tessa Orlov och Nils Åker · uppdrag 2, en senare dag",
        "text": "Orlov slopade ensamrätten till de kvarvarande linjerna och gav förar- och resenärskooperativen tillgång till depåerna. Åker lät samma grupper använda elverkens laddplatser. De tog tillsammans bort kravet att huvudstaden skulle godkänna varje ny hållplats.",
        "tv": "När en depå blev utan verktyg skickade Åker över elverkets reparatörer efter en kort avstämning med Orlov. Hon lade om körningen så att de kunde följa med sista bussen hem. Men landets reservbatterier var redan slut. På fyra linjer blev de nya hållplatserna färdiga innan det fanns ett fordon som kunde stanna där.",
        "result": "Trafikbristen kvarstår. Alla beställda turer kunde inte köras."
      }
    ]
  }
};
if (typeof module !== "undefined") module.exports = CONTENT;
