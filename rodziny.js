// Rody badane: protoplasta, uproszczona linia potomków do pradziadka/prababci i rodzeństwo (w skrócie).
// poz: [x, y] w % obrazka drzewo.png. r: rodzeństwo jako [imię, lata, liczba potomków w bazie].
window.RODZINY = [
 {id:"klarzynski",nazwisko:"Klarzyński",osoba:"teodozja-czapiewska",poz:[15,31],liczba:147,zalozyciel:"Mikołaj Klarzyński",
  opis:[
   "Szlachecka rodzina z okolic Kędziór, Kiernozi i Żychlina. Protoplastą w naszych księgach jest Mikołaj Klarzyński, żonaty z Magdaleną Kuczkowską. Potomkowie jego synów Mateusza i Macieja pojawiają się w Warszawie, a Julian (ur. 1844), syn Dionizego, założył gałąź w Zagrobach i Leśnem.",
   "Linia Teodora i Dionizego Klarzyńskiego, właściciela części Kędziór, prowadzi przez Klementynę Klarzyńską do Teodozji Czapiewskiej."],
  linia:[
   {"n":"Mikołaj Klarzyński","d":"","m":"","z":"Magdalena Kuczkowska","r":[]},
   {"n":"Teodor Klarzyński","d":"1789-1833","m":"ur. Tykadłów, zm. Kamienna","z":"Jadwiga Dobrzańska","r":[["Mateusz Klarzyński","1792-1851",12],["Maciej Klarzyński","1795-1846",16]]},
   {"n":"Dionizy Klarzyński","d":"1819-1882","m":"ur. Kiernozia, zm. Kędziory","z":"Marianna Joanna Szczytowska","r":[["Jan Klarzyński","1822",0],["Maksymilian Klarzyński","ur. 1823",0],["Józef Klarzyński","1826",0],["Marianna Klarzyńska","",6]]},
   {"n":"Klementyna Klarzyńska","d":"ur. 1858","m":"ur. Kędziory","z":"Roman Czapiewski","r":[["Stanisław Michał Klarzyński","ur. 1840",11],["Ignacy Klarzyński","1843-1857",0],["Julian Klarzyński","ur. 1844",19],["Kazimierz Klarzyński","ur. 1846",0],["Józefa Klarzyńska","ur. 1848",0],["Józef Klarzyński","1850-1852",0],["Marianna Klarzyńska","1851",0],["Bronisława Klarzyńska","ur. 1852",9],["Władysław Klarzyński","1853-1854",0],["Marianna Klarzyńska","1856-1858",0],["Florentyna Klarzyńska","1860",0],["Emilia Klarzyńska","1863-1866",0]]},
   {"n":"Teodozja Czapiewska","d":"1892-1972","m":"","z":"Stanisław Czajka","r":[["Leokadia Czapiewska","1881-1970",11],["Lucjan Czapiewski","1883-1946",8],["Mieczysław Czapiewski","ur. 1885",0],["Julian Czapiewski","1887-1963",11],["Modesta Aleksandra Czapiewska","1889-1972",3],["Stanisława Czapiewska","1898-1994",4],["Kazimiera Czapiewska","1899-1920",0]]}]},
 {id:"sasek",nazwisko:"Sasek",osoba:"ewa-biernacka",poz:[28,19],liczba:121,zalozyciel:"Łukasz Sasek",
  opis:[
   "Chałupnicza rodzina z Drogoszewa w Wielkopolsce. Łukasz Sasek (zm. 1828) miał syna Andrzeja (1791-1841), chałupnika w Drogoszewie. Jego wnuk Józef (1825-1882) był ojcem Michaliny, matki Ewy Biernackiej.",
   "Największą gałąź (39 osób) założył Kasper (1833-1873): jego potomkowie mieszkali w okolicach Gostynia i Kobylina."],
  linia:[
   {"n":"Łukasz Sasek","d":"zm. 1828","m":"","z":"Helena (nazwisko nieznane)","r":[]},
   {"n":"Andrzej Sasek","d":"1791-1841","m":"ur. Zalesie, zm. Drogoszewo","z":"Franciszka Płonka","r":[["Brygida Sasek","1797-1827",0],["Jan Sasek","1800-1853",0],["Salomea Sasek","",0]]},
   {"n":"Józef Sasek","d":"1825-1882","m":"ur. Drogoszewo, zm. Grodnica","z":"Agnieszka Wojtkowiak","r":[["Jan Sasek","1818-1867",0],["Kasper Sasek","1821-1825",0],["Wojciech Sasek","1828-1854",0],["Melchior Sasek","1833-1834",0],["Kasper Sasek","1833-1873",39]]},
   {"n":"Michalina Sasek","d":"ur. 1853","m":"ur. Drogoszewo","z":"Michał Biernacki","r":[["Andrzej Sasek","1847-1888",0],["Józefa Sasek","ur. 1850",3],["Jan Sasek","1856-1864",0],["Bartłomiej Sasek","ur. 1858",5],["Katarzyna Sasek","ur. 1861",0],["Walenty Sasek","ur. 1864",0]]},
   {"n":"Ewa Biernacka","d":"1881-1950","m":"zm. Luboń","z":"Jan Stelmaszewski","r":[["Ignacy Biernacki","ur. 1879",0],["Andrzej Biernacki","ur. 1884",6],["Marianna Biernacka","ur. 1887",0],["Wawrzyn Biernacki","1891-1953",1],["Katarzyna Biernacka","ur. 1894",0],["Franciszek Biernacki","ur. 1896",0]]}]},
 {id:"marciniak",nazwisko:"Marciniak",osoba:"ewa-biernacka",poz:[46,10],liczba:177,zalozyciel:"Bartłomiej Marciniak",
  opis:[
   "Najstarszy pień w tym zestawie: Bartłomiej Marciniak, ur. 1696. Rodzina rozrosła się do niemal 180 osób, głównie w Godurowie, Drogoszewie i Michałowie. Z dzieci Jana (ur. 1770) wyszły dwie duże gałęzie: Wawrzyńca (1801-1854) i Katarzyny (1810-1890), której potomkowie trafili także do Francji (Hersin-Coupigny).",
   "Przez Zofię (ur. 1792), jej córkę Agnieszkę Wojtkowiak i Michalinę Sasek droga prowadzi do Ewy Biernackiej."],
  linia:[
   {"n":"Bartłomiej Marciniak","d":"ur. 1696","m":"","z":"Łucja (nazwisko nieznane)","r":[]},
   {"n":"Marcin Marciniak","d":"1721-1780","m":"","z":"Barbara (nazwisko nieznane)","r":[]},
   {"n":"Jan Marciniak","d":"1770-1858","m":"","z":"Magdalena Płonka","r":[["Jadwiga Marcinka","1749-1813",0],["Marianna Marciniak","ur. 1752",0],["Zofia Marciniak","ur. 1754",0],["Katarzyna Marciniak","ur. 1757",0],["Agata Marciniak","ur. 1759",0],["Marianna Marciniak","1764-1771",0],["Elżbieta Marciniak","ur. 1766",0],["Filip Marciniak","1769-1813",0],["Marcin Marciniak","ur. 1774",0],["Scholastyka Marciniak","1780-1851",0]]},
   {"n":"Zofia Marciniak","d":"1792-1832","m":"ur. Godurowo, zm. Drogoszewo","z":"Adam Wojtkowiak","r":[["Marianna Marciniak","1797",0],["Agnieszka Marciniak","1799-1828",0],["Wawrzyniec Marciniak","1801-1854",40],["Józefa Marciniak","ur. 1802",0],["Piotr Marciniak","1806",0],["Marcjanna Marciniak","ur. 1808",0],["Franciszka Marciniak","1810-1892",0],["Katarzyna Marciniak","1810-1890",37],["Mateusz Marciniak","1813",0],["Maciej Marciniak","1815-1817",0]]},
   {"n":"Agnieszka Wojtkowiak","d":"1822-1883","m":"ur. Drogoszewo, zm. Drogoszewo","z":"Józef Sasek","r":[["Katarzyna Wojtkowiak","1820-1880",0],["Walenty Wojtkowiak","1825-1848",0],["Wojciech Wojtkowiak","1828-1832",0],["Jan Wojtkowiak","1831",0]]},
   {"n":"Michalina Sasek","d":"ur. 1853","m":"ur. Drogoszewo","z":"Michał Biernacki","r":[["Andrzej Sasek","1847-1888",0],["Józefa Sasek","ur. 1850",3],["Jan Sasek","1856-1864",0],["Bartłomiej Sasek","ur. 1858",5],["Katarzyna Sasek","ur. 1861",0],["Walenty Sasek","ur. 1864",0]]},
   {"n":"Ewa Biernacka","d":"1881-1950","m":"zm. Luboń","z":"Jan Stelmaszewski","r":[["Ignacy Biernacki","ur. 1879",0],["Andrzej Biernacki","ur. 1884",6],["Marianna Biernacka","ur. 1887",0],["Wawrzyn Biernacki","1891-1953",1],["Katarzyna Biernacka","ur. 1894",0],["Franciszek Biernacki","ur. 1896",0]]}]},
 {id:"sobik",nazwisko:"Sobik",osoba:"ewa-biernacka",poz:[64,16],liczba:68,zalozyciel:"Franciszek Sobik",
  opis:[
   "Niewielka rodzina z Zalesia i Dąbrówki w Wielkopolsce. Franciszek Sobik (1774-1820) i Marianna Wasik mieli córkę Franciszkę (1816-1878), żonę Bartłomieja Biernackiego.",
   "Nazwisko przechodzi tu po kądzieli: potomkowie to Biernaccy, którzy trafili do Lubonia, Żabikowa i Gdyni."],
  linia:[
   {"n":"Franciszek Sobik","d":"1774-1820","m":"zm. Dąbrówka","z":"Marianna Wasik","r":[]},
   {"n":"Franciszka Sobik","d":"1816-1878","m":"ur. Zalesie, zm. Dąbrówka","z":"Bartłomiej Biernacki","r":[["Antonina Sobik","ur. 1813",0],["Marianna Sobik","1819-1845",0],["Jakub Sobik","1821-1833",0]]},
   {"n":"Michał Biernacki","d":"1849-1925","m":"ur. Dąbrówka, zm. Poznań","z":"Michalina Sasek","r":[["Marianna Biernacka","1844-1868",0],["Rozalia Biernacka","ur. 1846",0],["Roch Biernacki","zm. 1858",0],["Agnieszka Biernacka","ur. 1853",3]]},
   {"n":"Ewa Biernacka","d":"1881-1950","m":"zm. Luboń","z":"Jan Stelmaszewski","r":[["Ignacy Biernacki","ur. 1879",0],["Andrzej Biernacki","ur. 1884",6],["Marianna Biernacka","ur. 1887",0],["Wawrzyn Biernacki","1891-1953",1],["Katarzyna Biernacka","ur. 1894",0],["Franciszek Biernacki","ur. 1896",0]]}]},
 {id:"teledzinski",nazwisko:"Teledziński",osoba:"stanislaw-czajka",poz:[82,30],liczba:151,zalozyciel:"Piotr Teledziński",
  opis:[
   "Rodzina z Ślęszynka i Woli Popowej w parafii Żychlin. Protoplasta Piotr Teledziński (ok. 1796-1864) był gospodarzem w Ślęszynku, żonatym z Teodozją Łąpieś. Byli rodziną dość zamorzną, według księgi ludności stałej gminy Pasieka zamieszkiwał z nim parobek (Antoni Ostrowski) wraz ze swoją rodziną.",
   "Jego wnuk Mateusz (ur. 1849) dał początek największej gałęzi (82 osoby), która w XX w. mieszkała w Brazylii, w stanie Paraná (Palmeira, Papagaios Novos, Ponta Grossa).",
   "Jego syn Ludwik wyprowadził się z domu rodzinnego i często zmieniał zawody i miejsca zamieszkania, co można prześledzić w aktach chrztu jego dzieci. Utrzymywał się z pracy najemnej w gospodarstwach rolnych. W 1849 roku, w wieku 20 lat, mieszkał w Ślęszynku, gdzie pracował jako składownik. W latach 1851–1852 przebywał w Grzybowie, pracując jako parobek. Natomiast w 1856 roku ponownie mieszkał w Śleszynku, gdzie w wieku 29 lat był fornalem, czyli pracownikiem gospodarstwa zajmującym się między innymi obsługą koni i pracami polowymi. Linia Ludwika (1829-1909) i Łucji Teledzińskiej prowadzi do Stanisława Czajki."],
  linia:[
   {"n":"Benedykt Czeladziński","z":"Franciszka N.","r":[]},
   {"n":"Piotr Teledziński","d":"1796-1864","m":"zm. Ślęszyn","z":"Teodozja Łąpieś","r":[[Augustyn Czeladziński]]},
   {"n":"Ludwik Teledziński","d":"1829-1909","m":"ur. Szawarocin, zm. Wola Popowa","z":"Anna Nowacka","r":[["Małgorzata Teledzińska","",7],["Felicjan Teledziński","ur. 1827",0],["Tekla Teledzińska","1832-1835",0],["Feliks Teledziński","ur. 1836",3],["Katarzyna Teledzińska","1840-1843",0]]},
   {"n":"Łucja Teledzińska","d":"ur. 1858","m":"ur. Wola Popowa","z":"Walenty Czajka","r":[["Mateusz Teledziński","ur. 1849",82],["Katarzyna Teledzińska","1851-1852",0],["Ewa Teledzińska","ur. 1852",0],["Grzegorz Teledziński","1856-1879",0],["Antoni Teledziński","1861-1931",0],["Urszula Teledzińska","ur. 1863",6],["Józef Teledziński","ur. 1866",1],["Andrzej Teledziński","ur. 1868",3]]},
   {"n":"Stanisław Czajka","d":"1887-1963","m":"ur. Wola Popowa","z":"Teodozja Czapiewska","r":[["Władysław Czajka","ur. 1878",11],["Katarzyna Czajka","ur. 1881",5],["Edward Czajka","ur. 1884",0],["Andrzej Czajka","ur. 1890",0],["Wacław Czajka","ur. 1893",0],["Marianna Czajka","ur. 1896",0],["Feliks Czajka","1898-1980",1]]}]},
 {id:"pakulski",nazwisko:"Pakulski",osoba:"stanislawa-jasinska",poz:[13,55],liczba:23,zalozyciel:"Wojciech Pakuła",
  opis:[
   "Niewielka rodzina z Niewachlowa pod Kielcami. Wojciech Pakuła, rolnik, i Katarzyna Przepiórka mieli dziesięcioro dzieci. Nazwisko w XIX w. występuje jako Pakuła i Pakulski.",
   "Linia Franciszka Pakulskiego (ur. 1835) i jego córki Zofii prowadzi do Stanisławy Jasińskiej."],
  linia:[
   {"n":"Wojciech Pakuła","d":"","m":"ur. Niewachlów","z":"Katarzyna Przepiórka","r":[]},
   {"n":"Franciszek Pakulski","d":"ur. 1835","m":"ur. Niewachlów","z":"Julianna Barwinek","r":[["Tomasz Pakuła","ur. 1815",0],["Agnieszka Pakuła","ur. 1817",0],["Katarzyna Pakuła","ur. 1819",0],["Barbara Pakuła","ur. 1821",0],["Wawrzyniec Pakuła","1824-1831",0],["Julianna Pakuła","1827-1828",0],["Wincenty Pakuła","1829-1830",0],["Franciszka Pakuła","1831",0],["Karol Pakuła","ur. 1832",0]]},
   {"n":"Zofia Pakulska","d":"1877-1918","m":"ur. Niewachlów, zm. Kielce - szpital","z":"Stanisław Jan Jasiński","r":[]},
   {"n":"Stanisława Jasińska","d":"1904-1954","m":"ur. Kielce, zm. Tuchola","z":"Jan Kiełczyński","r":[["Marianna Jasińska","1906",0]]}]},
 {id:"piasek",nazwisko:"Piasek",osoba:"jan-kielczynski",poz:[80,53],liczba:16,zalozyciel:"Jan Piasek",
  opis:[
   "Niewielka linia z Pakosławia koło Morawicy. Jan Piasek, żonaty m.in. z Marianną Cholewą, był ojcem Antoniego, a jego córka Marianna (ur. 1872) wyszła za Franciszka Kiełbasę i urodziła Jana Kiełczyńskiego.",
   "Potomkowie pojawiają się w Gaworzynie, Turzysku na Wołyniu i w Gdyni."],
  linia:[
   {"n":"Jan Piasek","d":"","m":"","z":"Marianna Cholewa","r":[]},
   {"n":"Antoni Piasek","d":"","m":"","z":"Józefa Gut","r":[]},
   {"n":"Marianna Piasek","d":"ur. 1872","m":"ur. Pakosław","z":"Franciszek Kiełbasa","r":[["Jan Piasek","ur. 1874",0]]},
   {"n":"Jan Kiełczyński","d":"1898-1978","m":"ur. Gaworzyna, zm. Morawica","z":"Stanisława Jasińska","r":[]}]},
 {id:"czernichowski",nazwisko:"Czernichowski",osoba:"stanislawa-jasinska",poz:[50,34],liczba:161,zalozyciel:"Franciszek Czernichowski",
  opis:[
   "Rodzina z Samsonowa koło Kielc. Franciszek Czernichowski, lokaj dworski, i Gertruda Wojcikowska mieli syna Antoniego Teodora Władysława (1818-1882), majstra fornierni przy Zakładach Górniczych, który miał czternaścioro dzieci. Dwie córki założyły największe gałęzie: Marianna Antonina (35 osób, Samsonów i Umer) i Franciszka Antonina (58 osób, Samsonów, Kołomań i Pionki).",
   "Trzecia córka, Józefa Antonina, przez Stanisława Jana Jasińskiego prowadzi do Stanisławy Jasińskiej."],
  linia:[
   {"n":"Franciszek Czernichowski","d":"","m":"","z":"Gertruda Wojcikowska","r":[]},
   {"n":"Antoni Teodor Władysław Czernichowski","d":"1818-1882","m":"ur. Wólka Kłócka, zm. Samsonów","z":"Józefa Domicella Januchta","r":[["Zofia Czernichowska","1812-1813",0]]},
   {"n":"Józefa Antonina Czernichowska","d":"1845-1916","m":"ur. Samsonów, zm. Samsonów","z":"Wincenty Jasiński","r":[["Marianna Antonina Czernichowska","1842-1899",35],["Franciszka Antonina Czernichowska","ur. 1848",58],["Antoni Romuald Czernichowski","ur. 1853",9],["Aniela Feliksa Czernichowska","1856-1908",0],["Ignacy Józef Czernichowski","ur. 1858",4],["Florentyna Czernichowska","1861-1932",0],["Konstanty Czernichowski","ur. 1866",0],["Domicela Czernichowska","1868-1871",0],["Julianna Czernichowska","ur. 1871",0],["Stanisław Czernichowski","ur. 1871",0],["Józef Czernichowski","ur. 1873",0],["Ludwik Czernichowski","ur. 1876",0],["Stefania Marianna Czernichowska","ur. 1880",0]]},
   {"n":"Stanisław Jan Jasiński","d":"1866-1913","m":"ur. Samsonów, zm. Samsonów","z":"Zofia Pakulska","r":[["Marianna Jasińska","",5],["Józefa Jasińska","",3],["Franciszek Jasiński","1875-1918",4],["Florentyna Jasińska","1880-1899",0],["Aniela Jasińska","1885-1952",9]]},
   {"n":"Stanisława Jasińska","d":"1904-1954","m":"ur. Kielce, zm. Tuchola","z":"Jan Kiełczyński","r":[["Marianna Jasińska","1906",0]]}]}
];
