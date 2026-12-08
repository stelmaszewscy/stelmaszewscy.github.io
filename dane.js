// Numeracja tablicy jak Sosa-Stradonitz (tak jak na Geneanet):
// 1 = osoba, 2 = ojciec, 3 = matka, 4 i 5 = dziadkowie ze strony ojca,
// 6 i 7 = dziadkowie ze strony matki, 8-15 = pradziadkowie.
// Wpisuj tylko to, co masz ze źródeł. Brak wpisu pokaże "brak danych".
// h:true oznacza hipotezę (pokaże się kursywą z adnotacją).
window.OSOBY = [
 { id:"jan-stelmaszewski", imie:"Jan Stelmaszewski", daty:"1874-1942", rola:"Pradziadek",
   region:"Wielkopolska", krotko:"Linia z Wielkopolski, okolice Sławna.", miejsca:"",
   opis:["Tu wpisz krótki opis genealogii i historii rodziny."],
   zrodla:[],
   tablica:{
     // 2:{n:"Imię Nazwisko", d:"1840-1900", m:"ur. Sławno"},
     // 3:{n:"Imię Nazwisko z domu ...", d:"1845-1910"},
   } },
 { id:"jan-medard-swiniarski", imie:"Jan Medard Swiniarski", daty:"1899-1979", rola:"Pradziadek",
   region:"Warmia", krotko:"Linia warmińska.", miejsca:"",
   opis:["Tu wpisz krótki opis genealogii i historii rodziny."], zrodla:[], tablica:{} },
 { id:"stanislaw-czajka", imie:"Stanisław Czajka", daty:"1887-1963", rola:"Pradziadek",
   region:"", krotko:"Rodzina Czajków.", miejsca:"ur. Wola",
   opis:["Tu wpisz krótki opis genealogii i historii rodziny."], zrodla:[], tablica:{} },
 { id:"jan-kielczynski", imie:"Jan Kiełczyński", daty:"1898-1978", rola:"Pradziadek",
   region:"", krotko:"Opis do uzupełnienia.", miejsca:"",
   opis:["Tu wpisz krótki opis genealogii i historii rodziny."], zrodla:[], tablica:{} },
 { id:"ewa-biernacka", imie:"Ewa Biernacka", daty:"1881-1950", rola:"Prababcia",
   region:"", krotko:"Opis do uzupełnienia.", miejsca:"",
   opis:["Tu wpisz krótki opis genealogii i historii rodziny."], zrodla:[], tablica:{} },
 { id:"stanislawa-kasprowicz", imie:"Stanisława Kasprowicz", daty:"1897-1981", rola:"Prababcia",
   region:"Wołyń", krotko:"Urodzona w Worczynie na Wołyniu, zmarła w Gdyni.", miejsca:"ur. Worczyn (Wołyń), zm. Gdynia",
   opis:["Tu wpisz krótki opis genealogii i historii rodziny."], zrodla:[], tablica:{} },
 { id:"teodozja-czapiewska", imie:"Teodozja Czapiewska", daty:"1892-1972", rola:"Prababcia",
   region:"Mazowsze / ziemia łódzka", krotko:"Rodzina szlachecka z Mazowsza i ziemi łódzkiej.", miejsca:"",
   opis:["Czapiewscy to rodzina szlachecka z Mazowsza i ziemi łódzkiej.","Tu dopisz dalszy ciąg: herb, dobra, parafie, źródła."], zrodla:[], tablica:{} },
 { id:"stanislawa-jasinska", imie:"Stanisława Jasińska", daty:"1904-1954", rola:"Prababcia",
   region:"", krotko:"Opis do uzupełnienia.", miejsca:"",
   opis:["Tu wpisz krótki opis genealogii i historii rodziny."], zrodla:[], tablica:{} }
];

// Miejsca na mapie rodzinnej (współrzędne w % względem pustej mapy bazowej)
window.MIEJSCA = [
  {
    id: 1,
    nazwa: "Gdynia",
    x: 44.6,
    y: 19.8,
    zlota: true,
    okres: "",
    opis: [
      // Wpisz akapity opisu, np.:
      // "Tu wpisz historię rodziny w Gdyni na podstawie dokumentów."
    ],
    osoby: ["stanislawa-kasprowicz"] // opcjonalne powiązania z kartami z OSOBY
  },
  {
    id: 2,
    nazwa: "Ziemia Gnieźnieńska",
    x: 37.2,
    y: 41.0,
    okres: "",
    opis: [],
    osoby: ["jan-stelmaszewski"]
  },
  {
    id: 3,
    nazwa: "Poznań",
    x: 32.0,
    y: 46.2,
    okres: "",
    opis: [],
    osoby: []
  },
  {
    id: 4,
    nazwa: "Worczyn",
    x: 94.5,
    y: 61.2,
    okres: "",
    opis: [],
    osoby: ["stanislawa-kasprowicz"]
  },
  {
    id: 5,
    nazwa: "Klucz Lubawski",
    x: 59.3,
    y: 29.0,
    okres: "",
    opis: [],
    osoby: ["jan-medard-swiniarski"]
  },
  {
    id: 6,
    nazwa: "Ziemia Gostynińska",
    x: 49.2,
    y: 45.6,
    okres: "",
    opis: [],
    osoby: ["teodozja-czapiewska"]
  },
  {
    id: 7,
    nazwa: "Żychlin",
    x: 52.3,
    y: 50.4,
    okres: "",
    opis: [],
    osoby: []
  },
  {
    id: 8,
    nazwa: "Kutno",
    x: 45.2,
    y: 50.8,
    okres: "",
    opis: [],
    osoby: []
  },
  {
    id: 9,
    nazwa: "Kielce",
    x: 69.2,
    y: 66.0,
    okres: "",
    opis: [],
    osoby: []
  }
];
