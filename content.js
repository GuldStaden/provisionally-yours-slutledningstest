/* Genererad från content.json med node build-content.cjs. */
const CONTENT = {
  "version": "1.1.2",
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
      "letter": "Alla ska behandlas lika. Att direktören har tjänstebil hindrar inte att även han kan få ett brev om den inställda bussen.",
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
      "letter": "Att folk står vid hållplatsen i timmar visar ett starkt kundintresse. Jag förstår inte varför vi låter dem vänta gratis.",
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
      "letter": "Jag flyttar trafikledningens möten till busskön. Resenärerna får ge sina synpunkter direkt.",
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
      "text": "Rut Vinge gav alla vattenverk samma offentliga inköpsregler. Även partivänner får köa. Invigningarna följer fortfarande kyrkoåret."
    },
    {
      "name": "Nils Åker",
      "role": "Energi",
      "text": "Nils Åker gav kvarteren laddstolparna och skrotade huvudstadens reparationslov. Yrkesutbildningen öppnades för alla. Verktygen släpptes ut före juristutlåtandet."
    },
    {
      "name": "Siv Brolin",
      "role": "Näringsliv",
      "text": "Siv Brolin sålde mässhallarna och bytte invigningstal med regeringen. Företagslån kräver betalningsförmåga, inte vigselbevis. Kollegor får tjänster mot gentjänster."
    }
  ],
  "news": {
    "vera": [
      {
        "id": "v1",
        "title": "MINISTRAR I KVITTOSTRID – BUSSARNA GÅR",
        "team": "Vera Laskin och Nils Åker · uppdrag 1",
        "text": "Laskin krävde kvitton. Åker rev körlistans signaturkrav.",
        "tv": "Förarna kringgick bådas tankningsspärrar och räddade trafiken. Ministrarna kräver varandras bord avvecklade.",
        "result": "Bussarna går igen."
      },
      {
        "id": "v2",
        "title": "ENIG REGERING – SEX ORTER UTAN BUSS",
        "team": "Vera Laskin och Rut Vinge · uppdrag 2, en senare dag",
        "text": "Vinge och Laskin strök hemorternas förtur och samordnade leveranserna.",
        "tv": "Tolv bussar till arton omlopp. Ministrarna delar körlista; sex orter får dela besvikelsen.",
        "result": "Byarna väntar fortfarande."
      }
    ],
    "milo": [
      {
        "id": "m1",
        "title": "AVTALSKRIG ÖPPNAR VÄGARNA",
        "team": "Milo Fered och Rut Vinge · uppdrag 1",
        "text": "Fered krävde privata nödavtal. Vinge vägrade skriva under.",
        "tv": "Bolagen tävlade om att köra först. Vinges granskningsregister blev Fereds resultatlista. Trafiken räddades medan ministrarna grälade.",
        "result": "Bussarna går igen."
      },
      {
        "id": "m2",
        "title": "VALFRIHETEN VÄXER – FORDONEN SLUT",
        "team": "Milo Fered och Siv Brolin · uppdrag 2, en senare dag",
        "text": "Fered och Brolin bytte reklamplatser mot småbussar och delade förarkontakter.",
        "tv": "Samarbetet flöt. Fordonen räckte inte. Sponsorskyltarna fick plats, men flera byar får vänta på bussen.",
        "result": "Byarna väntar fortfarande."
      }
    ],
    "tessa": [
      {
        "id": "t1",
        "title": "DEPÅ TÖMD I MAKTSTRID – TRAFIKEN RÄDDAD",
        "team": "Tessa Orlov och Rut Vinge · uppdrag 1",
        "text": "Orlov öppnade verkstaden. Vinge krävde inventering vid varje reservdelsuttag.",
        "tv": "Förarna tömde lagret för en slutlig nollista. Delarna räddade trafiken. Ministrarna grälar om vem som avskaffade lagret.",
        "result": "Bussarna går igen."
      },
      {
        "id": "t2",
        "title": "NYA HÅLLPLATSER – INGET KAN STANNA",
        "team": "Tessa Orlov och Nils Åker · uppdrag 2, en senare dag",
        "text": "Orlov öppnade kooperativens linjer. Åker ordnade laddplatser och reparatörer.",
        "tv": "De samordnade verktyg och körning. Batterierna var ändå slut. Fyra linjer fick hållplatser att vänta vid.",
        "result": "Byarna väntar fortfarande."
      }
    ]
  },
  "bulletins": {
    "tessa": {
      "title": "DEMOKRATIN NÅDDE TRAFIKLEDNINGEN",
      "text": "Resenärerna slog cheferna med påkar på Orlovs möte. Ministern välkomnar det ökade deltagandet."
    }
  }
};
if (typeof module !== "undefined") module.exports = CONTENT;
