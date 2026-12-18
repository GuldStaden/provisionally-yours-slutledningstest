/* Genererad från content.json med node build-content.cjs. */
const CONTENT = {
  "version": "1.0.0",
  "role": "Departementet för transport och tillåten förflyttning",
  "questions": [
    {
      "id": "depot",
      "text": "Depåerna går med förlust. Vem ska ta över dem?",
      "follow": "ownership",
      "next": "Vem ska få bestämma på depån?"
    },
    {
      "id": "uniform",
      "text": "En förare vill byta namn och slippa uniformen. Vad svarar du?",
      "follow": "name",
      "next": "Och om resenärerna klagar på förändringen?"
    },
    {
      "id": "strike",
      "text": "Förarna strejkar inför nationaldagen. Vad gör du först?",
      "follow": "deal",
      "next": "Vilket villkor vägrar du släppa?"
    },
    {
      "id": "plan",
      "text": "Tidtabellen är godkänd men ingen buss kommer. Vad gör du?"
    },
    {
      "id": "village",
      "text": "Sista bussen till byn kostar mer än biljetterna ger. Ska den gå?"
    },
    {
      "id": "credit",
      "text": "Din kollega tar äran för ditt förslag på TV. Hur reagerar du?"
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
      "letter": "En resenär ska veta vad staten lovar, oavsett vad resenären tjänar. På mitt kontor börjar dagen med samma avgångslista som på min fars. Numera stämmer den oftare.",
      "answers": {
        "depot": [
          "De ska ligga i samma offentliga bolag. Jag vill kunna följa en reservdel från beställning till buss, och ingen verkstad ska få välja bort de fordon som är dyra att laga.",
          3,
          "Brynens inre delar närmar sig varandra. Munnen är lätt öppen."
        ],
        "ownership": [
          "Verkstadschefen inom den fastställda planen. Förarna ska rapportera fel, inte behöva förhandla om vem som äger domkraften. Avsteg ska gå att överklaga också när chefen har rätt.",
          0,
          "Blicken ligger stilla. Läpparna är avslappnade."
        ],
        "uniform": [
          "Namnet får personalregistret hantera. Men mössan behåller vi. Föraren företräder en tjänst som fanns före oss och ska finnas efter oss; då kan man tåla att se ut som sin företrädare.",
          2,
          "Ögonbrynen sänks och läpparna pressas samman."
        ],
        "name": [
          "Man får vänja sig vid namnet. Det är fortfarande samma förare. Men jag tänker inte byta skyltar och tjänstetecken varje gång tidsandan får nya intressen.",
          2,
          "Ögonbrynen ligger lågt. Munnen är sluten."
        ],
        "strike": [
          "Jag kallar in förarnas ombud och tar fram det avtal vi faktiskt har skrivit under. Om staten brutit mot vilotiden ska vi rätta det innan vi ber någon köra en meter för fosterlandet.",
          0,
          "Ögonen är riktade rakt fram. Mungiporna varken höjs eller sänks."
        ],
        "deal": [
          "Vilotiden ska vara lika på alla depåer, också på den som klarar sig utan. Annars belönar vi den chef som är bäst på att göra trötta människor svåra att räkna.",
          3,
          "Pannan veckas svagt. Blicken stannar kvar."
        ],
        "plan": [
          "Jag vill se var den första turen föll bort. Har någon signerat en avgång utan buss ska den raden rättas och ansvaret skrivas dit. En ny tidtabell hjälper inte om vi fortsätter bokföra tom luft.",
          2,
          "Blicken är stadig och läpparna hålls tätt ihop."
        ],
        "village": [
          "Ja. Resenären i byn betalar också skatt när hon handlar i staden. Jag vill redovisa kostnaden öppet, så att nästa besparing inte kan gömma sig i en inställd avgång.",
          0,
          "Ansiktet är stilla. Blicken möter din."
        ],
        "credit": [
          "Jag skickar honom originalprotokollet och ber att nästa utsändning rättas. Mitt namn är inte viktigt nog för ett gräl, men protokollet får inte bli fel bara för att någon ser bra ut i TV.",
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
          "Låt företagen lämna anbud var för sig. Staten ska köpa fungerande bussar, inte ärva varenda trasig lyft. Jag känner flera som kan börja innan den nuvarande chefen hunnit beställa avskedstårtan.",
          1,
          "Ögonen öppnas något och ett litet leende syns."
        ],
        "ownership": [
          "Den som investerat ska bestämma. Men förarna får gärna köpa in sig; ägare som också kör kan spara in ett helt lager arbetsledning. Jag kan ordna finansieringen mot en mindre andel.",
          1,
          "Bryn höjs. Leendet ligger kvar."
        ],
        "uniform": [
          "Låt föraren välja båda. Vi kan kräva körkort och en ren buss utan att förvalta folks garderober. Ett nytt namn kostar oss en namnbricka; en förlorad förare kostar betydligt mer.",
          0,
          "Blicken är lugn. Munnen är avslappnad."
        ],
        "name": [
          "Jag erbjuder dem nästa avgång. De köper en resa, inte rätten att bestämma över den som kör. Däremot vill jag veta om klagomålen får dem att välja ett annat bolag.",
          3,
          "Brynens inre delar höjs lite och munnen öppnas på glänt."
        ],
        "strike": [
          "Jag vill veta vilka depåer som redan betalar bättre. De kan få ta extraturerna, om vi låter avtalen löpa lite längre. Jag har alltid varit för anständiga löner hos dem som kan leverera.",
          1,
          "Mungiporna höjs svagt. Ögonen är riktade mot dig."
        ],
        "deal": [
          "De nya köravtalen måste vara tillräckligt långa för att investeringen ska löna sig. Mitt gamla bolag klarar redan lönekravet. Små konkurrenter får väl gå ihop om de vill vara med.",
          2,
          "Ögonbrynen sänks något. Leendet har försvunnit."
        ],
        "plan": [
          "Jag ringer den som har en buss och erbjuder betalning per körd tur. Om kollegan kräver en försöksverksamhet kallar vi det en försöksverksamhet. Jag tänker inte förlora en fungerande lösning på dess namn.",
          0,
          "Ansiktet är stilla, med lätt isärdragna läppar."
        ],
        "village": [
          "Inte som vanlig linje. Låt byn beställa en mindre bil och betala mellanskillnaden, eller hitta en butik som vill sponsra turen. Varför ska de som aldrig reser dit stå för resten?",
          3,
          "Pannan veckas svagt. Mungiporna dras en aning nedåt."
        ],
        "credit": [
          "Då har vi åtminstone en kollega som redan har lovat att genomföra det. Jag gratulerar honom framför kameran och ber honom godkänna avtalet innan sändningen är slut.",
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
      "letter": "De som kör och reser ska äga trafiken tillsammans. Jag söker inte uppdraget för att ge samma kö ett nytt nummer. I min förra verksamhet kunde man till slut gå rakt på bussen.",
      "answers": {
        "depot": [
          "Förarna och resenärerna tillsammans. Vi flyttar över verktyg och fordon innan vi tillsätter en ny styrelse. Annars kommer styrelsen att börja med att utreda om överlåtelsen behövs.",
          1,
          "Ögonbrynen höjs. Munnen breddas i ett litet leende."
        ],
        "ownership": [
          "De som arbetar där, tillsammans med dem som behöver turerna. Staten ska stå för grundfinansieringen. Om det gamla bolaget kräver en köpeskilling får de redovisa hur mycket av depån de redan fått betalt för.",
          2,
          "Bryn ligger lågt. Läpparna pressas samman."
        ],
        "uniform": [
          "Vi slänger uniformskravet. Föraren bestämmer sitt namn och sina kläder; resenärerna behöver känna igen hållplatsen. Jag vill inte bygga kollektivtrafik som börjar med att kollektivet granskar en människas kropp.",
          2,
          "Blicken hålls rakt fram. Käken är spänd och munnen sluten."
        ],
        "name": [
          "Då får de lämna klagomålet till mig, inte till föraren. Sedan tar vi bort den gamla blanketten där man kan ange att en anställd ser olämplig ut. Den gör ingen resa säkrare.",
          0,
          "Ögonen ligger stilla. Läpparna slappnar av."
        ],
        "strike": [
          "Jag ger förarna tillgång till depån och låter dem köra utan biljettkontroll under förhandlingen. Resenärerna kommer fram. Då får bolaget förklara varför konflikten måste lösas genom att stänga ute dem.",
          1,
          "Bryn höjs och ett litet leende syns."
        ],
        "deal": [
          "Förarnas rätt att stoppa ett farligt schema. Jag kan släppa en förhandlingsordning, men inte byta deras inflytande mot en flagga på varje buss.",
          2,
          "Pannan stramas. Läpparna blir en smal linje."
        ],
        "plan": [
          "Vi tar bort kravet att varje extratur ska godkännas av trafikledningen. Låt depåerna skicka bussarna dit kön finns och skriv om mandatet efteråt. En instans som bara kan säga nej behöver inte svara först.",
          3,
          "Brynens inre delar dras ihop. Munnen är lite öppen."
        ],
        "village": [
          "Ja, utan extra avgift. Vi slår ihop byns skolskjuts med kvällsturen och låter resenärerna bestämma hållplatserna. Operatörens ensamrätt kan inte väga tyngre än människorna som blivit kvar.",
          0,
          "Blicken är lugn. Mungiporna varken höjs eller sänks."
        ],
        "credit": [
          "Jag ber honom skriva under beslutet att avskaffa tillståndskontoret. Om han vägrar visar vi båda beskeden. Om han gör det får han gärna stå kvar i bild när vi bär ut kontorets dörr.",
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
