// Rody badane: protoplasta, uproszczona linia potomków do pradziadka/prababci i rodzeństwo (w skrócie).
// poz: [x, y] w % obrazka drzewo.png. r: rodzeństwo jako [imię, lata, liczba potomków w bazie, [[małżonek, rok ślubu, lata życia], ...]].
window.RODZINY = [
 {id:"klarzynski",nazwisko:"Klarzyński",osoba:"teodozja-czapiewska",poz:[15,31],liczba:147,zalozyciel:"Mikołaj Klarzyński",
  opis:[
   "Szlachecka rodzina z okolic Kędziór, Kiernozi i Żychlina. Protoplastą w naszych księgach jest Mikołaj Klarzyński, żonaty z Magdaleną Kuczkowską. Potomkowie jego synów Mateusza i Macieja pojawiają się w Warszawie, a Julian (ur. 1844), syn Dionizego, założył gałąź w Zagrobach i Leśnem.",
   "Linia Teodora i Dionizego Klarzyńskiego, właściciela części Kędziór, prowadzi przez Klementynę Klarzyńską do Teodozji Czapiewskiej."],
  linia:[
   {"n":"Mikołaj Klarzyński","d":"","m":"","z":"Magdalena Kuczkowska","w":"","zd":"","r":[]},
   {"n":"Teodor Klarzyński","d":"1789-1833","m":"ur. Tykadłów, zm. Kamienna","z":"Jadwiga Dobrzańska","w":"1816","zd":"ur. 1782","r":[["Mateusz Klarzyński","1792-1851",12,[["Agnieszka Szczygielska","","ur. 1801"]]],["Maciej Klarzyński","1795-1846",16,[["Tekla Szymańska","","ur. 1790"]]]]},
   {"n":"Dionizy Klarzyński","d":"1819-1882","m":"ur. Kiernozia, zm. Kędziory","z":"Marianna Joanna Szczytowska","w":"1838","zd":"ur. 1818","r":[["Jan Klarzyński","1822",0],["Maksymilian Klarzyński","ur. 1823",0],["Józef Klarzyński","1826",0],["Marianna Klarzyńska","",6,[["Jan Wiciński","1836",""]]]]},
   {"n":"Klementyna Klarzyńska","d":"ur. 1858","m":"ur. Kędziory","z":"Roman Czapiewski","w":"1881","zd":"1850-1920","r":[["Stanisław Michał Klarzyński","ur. 1840",11,[["Marianna Świecka","1860",""]]],["Ignacy Klarzyński","1843-1857",0],["Julian Klarzyński","ur. 1844",19,[["Józefa Balbina Osiecka","1864","1845-1872"],["Ewa Gumińska","1873",""]]],["Kazimierz Klarzyński","ur. 1846",0,[["Marianna Czapiewska","1881",""]]],["Józefa Klarzyńska","ur. 1848",0,[["Antoni Żuryński","","ur. 1840"]]],["Józef Klarzyński","1850-1852",0],["Marianna Klarzyńska","1851",0],["Bronisława Klarzyńska","ur. 1852",9,[["Mateusz Tomasz Osowicz","",""]]],["Władysław Klarzyński","1853-1854",0],["Marianna Klarzyńska","1856-1858",0],["Florentyna Klarzyńska","1860",0],["Emilia Klarzyńska","1863-1866",0]]},
   {"n":"Teodozja Czapiewska","d":"1892-1972","m":"","z":"Stanisław Czajka","w":"1926","zd":"1887-1963","r":[["Leokadia Czapiewska","1881-1970",11,[["Józef Głogowski","1903","1876-1943"]]],["Lucjan Czapiewski","1883-1946",8,[["Modesta Rembowska","1927","zm. 1997"]]],["Mieczysław Czapiewski","ur. 1885",0],["Julian Czapiewski","1887-1963",11,[["Zofia Staniszewska","1911",""]]],["Modesta Aleksandra Czapiewska","1889-1972",3,[["Bernard Grochowski","1912","1884-1963"]]],["Stanisława Czapiewska","1898-1994",4,[["Franciszek Zalewski","1921","1890-1955"]]],["Kazimiera Czapiewska","1899-1920",0]]}]},
 {id:"sasek",nazwisko:"Sasek",osoba:"ewa-biernacka",poz:[28,19],liczba:121,zalozyciel:"Łukasz Sasek",
  opis:[
   "Chałupnicza rodzina z Drogoszewa w Wielkopolsce. Łukasz Sasek (zm. 1828) miał syna Andrzeja (1791-1841), chałupnika w Drogoszewie. Jego wnuk Józef (1825-1882) był ojcem Michaliny, matki Ewy Biernackiej.",
   "Największą gałąź (39 osób) założył Kasper (1833-1873): jego potomkowie mieszkali w okolicach Gostynia i Kobylina."],
  linia:[
   {"n":"Łukasz Sasek","d":"zm. 1828","m":"","z":"Helena (nazwisko nieznane)","w":"","zd":"","r":[]},
   {"n":"Andrzej Sasek","d":"1791-1841","m":"ur. Zalesie, zm. Drogoszewo","z":"Franciszka Płonka","w":"1818","zd":"1785-1862","r":[["Brygida Sasek","1797-1827",0],["Jan Sasek","1800-1853",0],["Salomea Sasek","",0]]},
   {"n":"Józef Sasek","d":"1825-1882","m":"ur. Drogoszewo, zm. Grodnica","z":"Agnieszka Wojtkowiak","w":"","zd":"1822-1883","r":[["Jan Sasek","1818-1867",0],["Kasper Sasek","1821-1825",0],["Wojciech Sasek","1828-1854",0],["Melchior Sasek","1833-1834",0],["Kasper Sasek","1833-1873",39,[["Marianna Murczak","1855",""]]]]},
   {"n":"Michalina Sasek","d":"ur. 1853","m":"ur. Drogoszewo","z":"Michał Biernacki","w":"1877","zd":"1849-1925","r":[["Andrzej Sasek","1847-1888",0],["Józefa Sasek","ur. 1850",3,[["Klemens Jendrkowiak","1883","ur. 1858"]]],["Jan Sasek","1856-1864",0],["Bartłomiej Sasek","ur. 1858",5,[["Wiktoria Michalska","1879","ur. 1856"]]],["Katarzyna Sasek","ur. 1861",0,[["Antoni Stachowski","1892","ur. 1856"]]],["Walenty Sasek","ur. 1864",0]]},
   {"n":"Ewa Biernacka","d":"1881-1950","m":"zm. Luboń","z":"Jan Stelmaszewski","w":"1900","zd":"1874-1942","r":[["Ignacy Biernacki","ur. 1879",0],["Andrzej Biernacki","ur. 1884",6,[["Anna Kamińska","1908",""]]],["Marianna Biernacka","ur. 1887",0],["Wawrzyn Biernacki","1891-1953",1,[["Stanisława (nazwisko nieznane)","","1889-1973"]]],["Katarzyna Biernacka","ur. 1894",0],["Franciszek Biernacki","ur. 1896",0]]}]},
 {id:"marciniak",nazwisko:"Marciniak",osoba:"ewa-biernacka",poz:[46,10],liczba:177,zalozyciel:"Bartłomiej Marciniak",
  opis:[
   "Najstarszy pień w tym zestawie: Bartłomiej Marciniak, ur. 1696. Rodzina rozrosła się do niemal 180 osób, głównie w Godurowie, Drogoszewie i Michałowie. Z dzieci Jana (ur. 1770) wyszły dwie duże gałęzie: Wawrzyńca (1801-1854) i Katarzyny (1810-1890), której potomkowie trafili także do Francji (Hersin-Coupigny).",
   "Przez Zofię (ur. 1792), jej córkę Agnieszkę Wojtkowiak i Michalinę Sasek droga prowadzi do Ewy Biernackiej."],
  linia:[
   {"n":"Bartłomiej Marciniak","d":"ur. 1696","m":"","z":"Łucja (nazwisko nieznane)","w":"","zd":"","r":[]},
   {"n":"Marcin Marciniak","d":"1721-1780","m":"","z":"Barbara (nazwisko nieznane)","w":"1756","zd":"","r":[]},
   {"n":"Jan Marciniak","d":"1770-1858","m":"","z":"Magdalena Płonka","w":"1796","zd":"1772-1850","r":[["Jadwiga Marcinka","1749-1813",0],["Marianna Marciniak","ur. 1752",0],["Zofia Marciniak","ur. 1754",0],["Katarzyna Marciniak","ur. 1757",0],["Agata Marciniak","ur. 1759",0],["Marianna Marciniak","1764-1771",0],["Elżbieta Marciniak","ur. 1766",0],["Filip Marciniak","1769-1813",0],["Marcin Marciniak","ur. 1774",0],["Scholastyka Marciniak","1780-1851",0]]},
   {"n":"Zofia Marciniak","d":"1792-1832","m":"ur. Godurowo, zm. Drogoszewo","z":"Adam Wojtkowiak","w":"1819","zd":"1797-1840","r":[["Marianna Marciniak","1797",0],["Agnieszka Marciniak","1799-1828",0],["Wawrzyniec Marciniak","1801-1854",40,[["Jadwiga Figas","",""]]],["Józefa Marciniak","ur. 1802",0],["Piotr Marciniak","1806",0],["Marcjanna Marciniak","ur. 1808",0],["Franciszka Marciniak","1810-1892",0],["Katarzyna Marciniak","1810-1890",37,[["Wawrzyn Dratwiak","","1809-1879"]]],["Mateusz Marciniak","1813",0],["Maciej Marciniak","1815-1817",0]]},
   {"n":"Agnieszka Wojtkowiak","d":"1822-1883","m":"ur. Drogoszewo, zm. Drogoszewo","z":"Józef Sasek","w":"","zd":"1825-1882","r":[["Katarzyna Wojtkowiak","1820-1880",0],["Walenty Wojtkowiak","1825-1848",0],["Wojciech Wojtkowiak","1828-1832",0],["Jan Wojtkowiak","1831",0]]},
   {"n":"Michalina Sasek","d":"ur. 1853","m":"ur. Drogoszewo","z":"Michał Biernacki","w":"1877","zd":"1849-1925","r":[["Andrzej Sasek","1847-1888",0],["Józefa Sasek","ur. 1850",3,[["Klemens Jendrkowiak","1883","ur. 1858"]]],["Jan Sasek","1856-1864",0],["Bartłomiej Sasek","ur. 1858",5,[["Wiktoria Michalska","1879","ur. 1856"]]],["Katarzyna Sasek","ur. 1861",0,[["Antoni Stachowski","1892","ur. 1856"]]],["Walenty Sasek","ur. 1864",0]]},
   {"n":"Ewa Biernacka","d":"1881-1950","m":"zm. Luboń","z":"Jan Stelmaszewski","w":"1900","zd":"1874-1942","r":[["Ignacy Biernacki","ur. 1879",0],["Andrzej Biernacki","ur. 1884",6,[["Anna Kamińska","1908",""]]],["Marianna Biernacka","ur. 1887",0],["Wawrzyn Biernacki","1891-1953",1,[["Stanisława (nazwisko nieznane)","","1889-1973"]]],["Katarzyna Biernacka","ur. 1894",0],["Franciszek Biernacki","ur. 1896",0]]}]},
 {id:"sobik",nazwisko:"Sobik",osoba:"ewa-biernacka",poz:[64,16],liczba:68,zalozyciel:"Franciszek Sobik",
  opis:[
   "Niewielka rodzina z Zalesia i Dąbrówki w Wielkopolsce. Franciszek Sobik (1774-1820) i Marianna Wasik mieli córkę Franciszkę (1816-1878), żonę Bartłomieja Biernackiego.",
   "Nazwisko przechodzi tu po kądzieli: potomkowie to Biernaccy, którzy trafili do Lubonia, Żabikowa i Gdyni."],
  linia:[
   {"n":"Franciszek Sobik","d":"1774-1820","m":"zm. Dąbrówka","z":"Marianna Wasik","w":"1812","zd":"1777-1847","r":[]},
   {"n":"Franciszka Sobik","d":"1816-1878","m":"ur. Zalesie, zm. Dąbrówka","z":"Bartłomiej Biernacki","w":"1841","zd":"1811-1883","r":[["Antonina Sobik","ur. 1813",0],["Marianna Sobik","1819-1845",0],["Jakub Sobik","1821-1833",0]]},
   {"n":"Michał Biernacki","d":"1849-1925","m":"ur. Dąbrówka, zm. Poznań","z":"Michalina Sasek","w":"1877","zd":"ur. 1853","r":[["Marianna Biernacka","1844-1868",0],["Rozalia Biernacka","ur. 1846",0],["Roch Biernacki","zm. 1858",0],["Agnieszka Biernacka","ur. 1853",3,[["Jan Schlecht","1878","zm. 1886"]]]]},
   {"n":"Ewa Biernacka","d":"1881-1950","m":"zm. Luboń","z":"Jan Stelmaszewski","w":"1900","zd":"1874-1942","r":[["Ignacy Biernacki","ur. 1879",0],["Andrzej Biernacki","ur. 1884",6,[["Anna Kamińska","1908",""]]],["Marianna Biernacka","ur. 1887",0],["Wawrzyn Biernacki","1891-1953",1,[["Stanisława (nazwisko nieznane)","","1889-1973"]]],["Katarzyna Biernacka","ur. 1894",0],["Franciszek Biernacki","ur. 1896",0]]}]},
 {id:"teledzinski",nazwisko:"Teledziński",osoba:"stanislaw-czajka",poz:[82,30],liczba:153,zalozyciel:"Piotr Teledziński",
  opis:[
   "Rodzina z Ślęszynka i Woli Popowej w parafii Żychlin. Protoplasta Piotr Teledziński (ok. 1796-1864) był gospodarzem w Ślęszynku, żonatym z Teodozją Łąpieś. Byli rodziną dość zamożną, według księgi ludności stałej gminy Pasieka zamieszkiwał z nim parobek (Antoni Ostrowski) wraz ze swoją rodziną.",
   "Jego wnuk Mateusz (ur. 1849) dał początek największej gałęzi (82 osoby), która w XX w. mieszkała w Brazylii, w stanie Paraná (Palmeira, Papagaios Novos, Ponta Grossa).",
   "Jego syn Ludwik wyprowadził się z domu rodzinnego i często zmieniał zawody i miejsca zamieszkania, co można prześledzić w aktach chrztu jego dzieci. Utrzymywał się z pracy najemnej w gospodarstwach rolnych. W 1849 roku, w wieku 20 lat, mieszkał w Ślęszynku, gdzie pracował jako składownik. W latach 1851-1852 przebywał w Grzybowie, pracując jako parobek. Natomiast w 1856 roku ponownie mieszkał w Ślęszynku, gdzie w wieku 29 lat był fornalem, czyli pracownikiem gospodarstwa zajmującym się między innymi obsługą koni i pracami polowymi. Linia Ludwika (1829-1909) i Łucji Teledzińskiej prowadzi do Stanisława Czajki."],
  linia:[
   {"n":"Benedykt Czeladziński","d":"","m":"","z":"Franciszka (nazwisko nieznane)","w":"","zd":"","r":[]},
   {"n":"Piotr Teledziński","d":"1796-1864","m":"zm. Ślęszyn","z":"Teodozja Łąpieś","w":"1820","zd":"1800-1868","r":[["Augustyn Czeladziński","ur. 1793",0,[["Marianna Szymańska","1826","ur. 1802"]]]]},
   {"n":"Ludwik Teledziński","d":"1829-1909","m":"ur. Szawarocin, zm. Wola Popowa","z":"Anna Nowacka","w":"1848","zd":"1827-1898","r":[["Małgorzata Teledzińska","",7,[["Antoni Czerski","1843",""]]],["Felicjan Teledziński","ur. 1827",0],["Tekla Teledzińska","1832-1835",0],["Feliks Teledziński","ur. 1836",3,[["Antonina Homka","1858",""]]],["Katarzyna Teledzińska","1840-1843",0]]},
   {"n":"Łucja Teledzińska","d":"ur. 1858","m":"ur. Wola Popowa","z":"Walenty Czajka","w":"1876","zd":"ur. 1854","r":[["Mateusz Teledziński","ur. 1849",82,[["Ludwika Olszewska","1876","ur. 1850"]]],["Katarzyna Teledzińska","1851-1852",0],["Ewa Teledzińska","ur. 1852",0],["Grzegorz Teledziński","1856-1879",0],["Antoni Teledziński","1861-1931",0,[["Katarzyna Maciak","1882",""]]],["Urszula Teledzińska","ur. 1863",6,[["Józef Ignaczak","1881",""],["Józef Stroszyński","1888",""],["Antoni Zomer","1908",""]]],["Józef Teledziński","ur. 1866",1,[["Ewa Maciak","1889",""]]],["Andrzej Teledziński","ur. 1868",3,[["Franciszka Dudkowska","1894",""]]]]},
   {"n":"Stanisław Czajka","d":"1887-1963","m":"ur. Wola Popowa","z":"Teodozja Czapiewska","w":"1926","zd":"1892-1972","r":[["Władysław Czajka","ur. 1878",11,[["Aniela Piesiak","1900",""],["Anna Ettelt (Piesiak)","1921",""]]],["Katarzyna Czajka","ur. 1881",5,[["Jan Jankowski","1900",""]]],["Edward Czajka","ur. 1884",0],["Andrzej Czajka","ur. 1890",0],["Wacław Czajka","ur. 1893",0,[["Eugenia Janina Szymaska","1920",""]]],["Marianna Czajka","ur. 1896",0,[["Bolesław Wichrowski","1921",""]]],["Feliks Czajka","1898-1980",1,[["Maria (nazwisko nieznane)","","1898-1959"]]]]}]},
 {id:"pakulski",nazwisko:"Pakulski",osoba:"stanislawa-jasinska",poz:[13,55],liczba:23,zalozyciel:"Wojciech Pakuła",
  opis:[
   "Niewielka rodzina z Niewachlowa pod Kielcami. Wojciech Pakuła, rolnik, i Katarzyna Przepiórka mieli dziesięcioro dzieci. Nazwisko w XIX w. występuje jako Pakuła i Pakulski.",
   "Linia Franciszka Pakulskiego (ur. 1835) i jego córki Zofii prowadzi do Stanisławy Jasińskiej."],
  linia:[
   {"n":"Wojciech Pakuła","d":"","m":"ur. Niewachlów","z":"Katarzyna Przepiórka","w":"1814","zd":"","r":[]},
   {"n":"Franciszek Pakulski","d":"ur. 1835","m":"ur. Niewachlów","z":"Julianna Barwinek","w":"1864","zd":"ur. 1840","r":[["Tomasz Pakuła","ur. 1815",0],["Agnieszka Pakuła","ur. 1817",0],["Katarzyna Pakuła","ur. 1819",0],["Barbara Pakuła","ur. 1821",0],["Wawrzyniec Pakuła","1824-1831",0],["Julianna Pakuła","1827-1828",0],["Wincenty Pakuła","1829-1830",0],["Franciszka Pakuła","1831",0],["Karol Pakuła","ur. 1832",0]]},
   {"n":"Zofia Pakulska","d":"ok. 1877-1918","m":"ur. Niewachlów, zm. Kielce - szpital","z":"Stanisław Jan Jasiński","w":"1903","zd":"1866-1913","r":[]},
   {"n":"Stanisława Jasińska","d":"1904-1954","m":"ur. Kielce, zm. Tuchola","z":"Jan Kiełczyński","w":"1925","zd":"1898-1978","r":[["Marianna Jasińska","1906",0]]}]},
 {id:"piasek",nazwisko:"Piasek",osoba:"jan-kielczynski",poz:[80,53],liczba:16,zalozyciel:"Jan Piasek",
  opis:[
   "Niewielka linia z Pakosławia koło Morawicy. Jan Piasek, dwukrotnie żonaty (z Marianną Cholewą i Karoliną Brudką), był ojcem Antoniego, a jego córka Marianna (ur. 1870) wyszła za Franciszka Kiełbasę i urodziła Jana Kiełczyńskiego.",
   "Potomkowie pojawiają się w Gaworzynie, Turzysku na Wołyniu i w Gdyni."],
  linia:[
   {"n":"Jan Piasek","d":"","m":"","z":"Marianna Cholewa, Karolina Brudka","malzenstwa":[{"z":"Marianna Cholewa","w":"","zd":"","dzieci":["Antoni"]},{"z":"Karolina Brudka","w":"1856","zd":"zm. przed 1858","dzieci":[]}],"r":[]},
   {"n":"Antoni Piasek","d":"","m":"","z":"Józefa Gut","w":"1858","zd":"1834-1915","r":[]},
   {"n":"Marianna Piasek","d":"ur. 1870","m":"ur. Pakosław","z":"Franciszek Kiełbasa","w":"1887","zd":"ur. 1861","r":[["Karolina Piasek","1859-1862",0],["Franciszek Piasek","1861-1863",0],["Ludwik Piasek","1863-1865",0],["Franciszka Piasek","1865",0],["Leon Piasek","1867-1868",0],["Marcjanna Piasek","1872-1873",0],["Jan Piasek","1874",0],["Walenty Piasek","1876-1913",0,[["Wiktoria Świerszcz","1896","zm. 1946"]]]]},
   {"n":"Jan Kiełczyński","d":"1898-1978","m":"ur. Gaworzyna, zm. Morawica","z":"Stanisława Jasińska","w":"1925","zd":"1904-1954","r":[]}]},
 {id:"czernichowski",nazwisko:"Czernichowski",osoba:"stanislawa-jasinska",poz:[50,34],liczba:200,zalozyciel:"Franciszek Czernichowski",
  opis:[
   "Rodzina z Samsonowa koło Kielc. Franciszek Czernichowski, lokaj dworski, i Gertruda Wojcikowska mieli syna Antoniego Teodora Władysława (1818-1882), majstra fornierni przy Zakładach Górniczych, który miał czternaścioro dzieci z dwóch małżeństw, po siedmioro z każdego. Dwie córki założyły największe gałęzie: Marianna Antonina (35 osób, Samsonów i Umer) i Franciszka Antonina (58 osób, Samsonów, Kołomań i Pionki).",
   "Józefa Antonina przez Stanisława Jana Jasińskiego prowadzi do Stanisławy Jasińskiej."],
  linia:[
   {"n":"Franciszek Czernichowski","d":"","m":"","z":"Gertruda Wojcikowska","w":"","zd":"ur. ok. 1784","r":[]},
   {"n":"Antoni Teodor Władysław Czernichowski","d":"1818-1882","m":"ur. Wólka Kłócka, zm. Samsonów","z":"Józefa Domicella Januchta, Anna Aniela Knaut","malzenstwa":[{"z":"Józefa Domicella Januchta","w":"1841","zd":"","dzieci":["Marianna Antonina (ur. 1842)","Józefa Antonina (ur. 1845)","Franciszka Antonina (ur. 1848)","Antoni Romuald (ur. 1853)","Aniela Feliksa (ur. 1856)","Ignacy Józef (ur. 1858)","Florentyna (ur. 1861)"]},{"z":"Anna Aniela Knaut","w":"1864","zd":"","dzieci":["Konstanty (ur. 1866)","Domicela (ur. 1868)","Julianna (ur. 1871)","Stanisław (ur. 1871)","Józef (ur. 1873)","Ludwik (ur. 1876)","Stefania Marianna (ur. 1880)"]}],"r":[["Zofia Czernichowska","1812-1813",0]]},
   {"n":"Józefa Antonina Czernichowska","d":"1845-1916","m":"ur. Samsonów, zm. Samsonów","z":"Wincenty Jasiński","w":"1864","zd":"1843-1902","r":[["Marianna Antonina Czernichowska","1842-1899",35,[["Antoni Kurek","1862","ur. 1838"]],0],["Franciszka Antonina Czernichowska","ur. 1848",58,[["Teodor Kondrak","1866","1841-1931"]],0],["Antoni Romuald Czernichowski","ur. 1853",9,[["Matylda Pelagia Grzybowska","1881",""]],0],["Aniela Feliksa Czernichowska","1856-1908",0,[["Ferdynand Wąsowicz","1878",""]],0],["Ignacy Józef Czernichowski","ur. 1858",4,[["Antonina Florentyna Wójcicka","1885","ur. 1861"]],0],["Florentyna Czernichowska","1861-1932",0,[["Aleksander Franciszek Pawełczyk","1882","1863-1902"],["Aleksander Janczarski","1904",""]],0],["Konstanty Czernichowski","1866-1935",14,[["Eleonora Aniela Szwed","1888","1866-1936"]],1],["Domicela Czernichowska","1868-1871",0,[],1],["Julianna Czernichowska","ur. 1871",10,[["Julian Kozioł","1890",""]],1],["Stanisław Czernichowski","1871-1939",7,[["Pelagia Misiewicz","1897",""]],1],["Józef Czernichowski","ur. 1873",12,[["Marianna Misiewicz","1897",""]],1],["Ludwik Czernichowski","ur. 1876",0,[["Franciszka Biel","1908",""]],1],["Stefania Marianna Czernichowska","ur. 1880",5,[["Antoni Świtakowski","1899",""]],1]]},
   {"n":"Stanisław Jan Jasiński","d":"1866-1913","m":"ur. Samsonów, zm. Samsonów","z":"Marianna Bernat, Zofia Pakulska","malzenstwa":[{"z":"Marianna Bernat","w":"1893","zd":"ur. 1864","dzieci":[]},{"z":"Zofia Pakulska","w":"1903","zd":"1877-1918","dzieci":["Stanisława (ur. 1904)","Marianna (ur. 1906)"]}],"r":[["Marianna Jasińska","",5,[["Franciszek Dzwonek","1895",""]]],["Józefa Jasińska","",3,[["Ludwik Łakomski","1905",""]]],["Franciszek Jasiński","1875-1918",4,[["Barbara Bałchanowska","1908","1883-1944"]]],["Florentyna Jasińska","1880-1899",0],["Aniela Jasińska","1885-1952",9,[["Antoni Cedro","1905","1877-1945"]]]]},
   {"n":"Stanisława Jasińska","d":"1904-1954","m":"ur. Kielce, zm. Tuchola","z":"Jan Kiełczyński","w":"1925","zd":"1898-1978","r":[["Marianna Jasińska","1906",0,[],1]]}]},
 {id:"zakowski",nazwisko:"Żakowski",osoba:"teodozja-czapiewska",poz:[31,46],liczba:278,zalozyciel:"Andrzej Żakowski",
  opis:[
   "Rodzina z Nagodowa koło Łąkoszyna. Najdalej w księgach sięgają Andrzej Żakowski i Katarzyna Gumińska. Ich syn Stanisław był dziedzicem Nagodowa i 29 czerwca 1710 r. ożenił się w Łąkoszynie z Marianną Tyszka herbu Trzaska, a drugi syn, Jan (zm. 1701), jest przodkiem naszej linii. Wnuk Jana, Tomasz (1724-1787), żonaty z Eleonorą Żarnicką herbu Dryja, został pochowany w kościele w Łąkoszynie.",
   "Franciszka Żakowska (1754-1811), żona Jana Dobrzańskiego, ma w bazie 115 potomków: jej córka Jadwiga wyszła za Teodora Klarzyńskiego, a syn Jadwigi, Dionizy, prowadzi do Teodozji Czapiewskiej. Największą gałąź (120 osób) założył jednak brat Franciszki, Piotr Paweł (1773-1835)."],
  linia:[
   {"n":"Andrzej Żakowski","d":"","m":"","z":"Katarzyna Gumińska","w":"","zd":"","r":[]},
   {"n":"Jan Żakowski","d":"zm. 1701","m":"","z":"Zofia Galicka","w":"","zd":"ur. 1660","r":[["Stanisław Żakowski","",0],["Władysław Żakowski","",0],["Elżbieta Żakowska","",0],["Zuzanna Żakowska","",0]]},
   {"n":"Marcin Żakowski","d":"zm. 1758","m":"zm. Nagodów","z":"Konstancja Krzęciewska","w":"1723","zd":"1701-1750","r":[["Piotr Żakowski","",0]]},
   {"n":"Tomasz Żakowski","d":"1724-1787","m":"zm. Nagodów","z":"Eleonora Żernicka","w":"","zd":"","r":[]},
   {"n":"Franciszka Żakowska","d":"1754-1811","m":"zm. Kamienna","z":"Jan Dobrzański","w":"1773","zd":"zm. 1812","r":[["Wawrzyniec Żakowski","zm. 1819",9,[["Estera Luboradzka","","zm. 1818"]]],["Wiktoria Żakowska","ur. 1764",0],["Marcjanna Żakowska","ur. 1768",0],["Urszula Żakowska","ur. 1770",5,[["Franciszek Dobrzaniecki","","ur. 1760"]]],["Piotr Paweł Żakowski","1773-1835",120,[["Julianna Koziorowska","","1768-1832"]]]]},
   {"n":"Jadwiga Dobrzańska","d":"ur. 1782","m":"ur. Nagodów","z":"Teodor Klarzyński","w":"1816","zd":"1789-1833","r":[["Baltazar Dorzański","1776-1831",0,[["Marianna Wieszczycka","1802",""]]],["Andrzej Dorzański","ur. 1779",0],["Jakub Dorzański","ur. 1786",0],["Szymon Dorzański","1790-1845",0,[["Teresa Kościołowska","1817",""]]],["Konstancja Dorzańska","ur. 1799",8,[["Marcin Kazimierz Kossowski","1826",""],["Piotr Świecki","1832",""],["Bonawentura Stodulski","1843","zm. 1860"]]]]},
   {"n":"Dionizy Klarzyński","d":"1819-1882","m":"ur. Kiernozia, zm. Kędziory","z":"Marianna Joanna Szczytowska","w":"1838","zd":"ur. 1818","r":[["Jan Klarzyński","1822",0],["Maksymilian Klarzyński","ur. 1823",0],["Józef Klarzyński","1826",0],["Marianna Klarzyńska","",6,[["Jan Wiciński","1836",""]]]]},
   {"n":"Klementyna Klarzyńska","d":"ur. 1858","m":"ur. Kędziory","z":"Roman Czapiewski","w":"1881","zd":"1850-1920","r":[["Stanisław Michał Klarzyński","ur. 1840",11,[["Marianna Świecka","1860",""]]],["Ignacy Klarzyński","1843-1857",0],["Julian Klarzyński","ur. 1844",19,[["Józefa Balbina Osiecka","1864","1845-1872"],["Ewa Gumińska","1873",""]]],["Kazimierz Klarzyński","ur. 1846",0,[["Marianna Czapiewska","1881",""]]],["Józefa Klarzyńska","ur. 1848",0,[["Antoni Żuryński","","ur. 1840"]]],["Józef Klarzyński","1850-1852",0],["Marianna Klarzyńska","1851",0],["Bronisława Klarzyńska","ur. 1852",9,[["Mateusz Tomasz Osowicz","",""]]],["Władysław Klarzyński","1853-1854",0],["Marianna Klarzyńska","1856-1858",0],["Florentyna Klarzyńska","1860",0],["Emilia Klarzyńska","1863-1866",0]]},
   {"n":"Teodozja Czapiewska","d":"1892-1972","m":"","z":"Stanisław Czajka","w":"1926","zd":"1887-1963","r":[["Leokadia Czapiewska","1881-1970",11,[["Józef Głogowski","1903","1876-1943"]]],["Lucjan Czapiewski","1883-1946",8,[["Modesta Rembowska","1927","zm. 1997"]]],["Mieczysław Czapiewski","ur. 1885",0],["Julian Czapiewski","1887-1963",11,[["Zofia Staniszewska","1911",""]]],["Modesta Aleksandra Czapiewska","1889-1972",3,[["Bernard Grochowski","1912","1884-1963"]]],["Stanisława Czapiewska","1898-1994",4,[["Franciszek Zalewski","1921","1890-1955"]]],["Kazimiera Czapiewska","1899-1920",0]]}]},
 {id:"wojtkowiak",nazwisko:"Wojtkowiak",osoba:"ewa-biernacka",poz:[66,47],liczba:151,zalozyciel:"Stefan Wojtkowiak",
  opis:[
   "Rodzina z Drogoszewa i Godurowa w Wielkopolsce. Najstarszy znany jest Stefan Wojtkowiak (ur. 1697), jego syn Wojciech (ur. 1729) i wnuk Mateusz (1761-1831), który urodził się w Godurowie, a zmarł w Ługach.",
   "Syn Mateusza, Adam (1797-1840), ożenił się z Zofią Marciniak, a ich córka Agnieszka (1822-1883), żona Józefa Saska, jest babką Ewy Biernackiej. Największą gałąź (39 osób) założył brat Agnieszki, Kazimierz (1836-1911), żonaty z Katarzyną Hyzyk. Jego potomkowie mieszkali m.in. w Chwałkowie Kościelnym i Książu Wielkopolskim."],
  linia:[
   {"n":"Stefan Wojtkowiak","d":"ur. 1697","m":"","z":"Zofia (nazwisko nieznane)","w":"","zd":"ur. 1695","r":[]},
   {"n":"Wojciech Wojtkowiak","d":"ur. 1729","m":"","z":"Katarzyna (nazwisko nieznane)","w":"","zd":"","r":[]},
   {"n":"Mateusz Wojtkowiak","d":"1761-1831","m":"ur. Godurowo, zm. Ługi","z":"Rozalia (nazwisko nieznane)","w":"1794","zd":"1762-1824","r":[]},
   {"n":"Adam Wojtkowiak","d":"1797-1840","m":"ur. Drogoszewo, zm. Drogoszewo","z":"Zofia Marciniak","w":"1819","zd":"1792-1832","r":[["Brygitta Wojtkowiak","1796-1851",0],["Wincenty Wojtkowiak","ur. 1800",0],["Kazimierz Wojtkowiak","ur. 1803",0],["Nepomucena Wojtkowiak","ur. 1805",17,[["Andrzej Pachurka","1819",""]]],["Jakub Wojtkowiak","ur. 1807",0]]},
   {"n":"Agnieszka Wojtkowiak","d":"1822-1883","m":"ur. Drogoszewo, zm. Drogoszewo","z":"Józef Sasek","w":"","zd":"1825-1882","r":[["Katarzyna Wojtkowiak","1820-1880",0],["Walenty Wojtkowiak","1825-1848",0],["Wojciech Wojtkowiak","1828-1832",0],["Jan Wojtkowiak","1831",0],["Nepomucena Wojtkowiak","ur. 1834",6,[["Karol Pachurka","1854","1825-1885"]]],["Kazimierz Wojtkowiak","1836-1911",39,[["Katarzyna Hyzyk","1860","1837-1928"]]],["Marianna Wojtkowiak","1838",0],["Marianna Wojtkowiak","ur. 1839",0,[["Szymon Grzemposki","","ur. 1815"]]]]},
   {"n":"Michalina Sasek","d":"ur. 1853","m":"ur. Drogoszewo","z":"Michał Biernacki","w":"1877","zd":"1849-1925","r":[["Andrzej Sasek","1847-1888",0],["Józefa Sasek","ur. 1850",3,[["Klemens Jendrkowiak","1883","ur. 1858"]]],["Jan Sasek","1856-1864",0],["Bartłomiej Sasek","ur. 1858",5,[["Wiktoria Michalska","1879","ur. 1856"]]],["Katarzyna Sasek","ur. 1861",0,[["Antoni Stachowski","1892","ur. 1856"]]],["Walenty Sasek","ur. 1864",0]]},
   {"n":"Ewa Biernacka","d":"1881-1950","m":"zm. Luboń","z":"Jan Stelmaszewski","w":"1900","zd":"1874-1942","r":[["Ignacy Biernacki","ur. 1879",0],["Andrzej Biernacki","ur. 1884",6,[["Anna Kamińska","1908",""]]],["Marianna Biernacka","ur. 1887",0],["Wawrzyn Biernacki","1891-1953",1,[["Stanisława (nazwisko nieznane)","","1889-1973"]]],["Katarzyna Biernacka","ur. 1894",0],["Franciszek Biernacki","ur. 1896",0]]}]},
 {id:"stelmaszewski",nazwisko:"Stelmaszewski",osoba:"jan-stelmaszewski",poz:[0,0],liczba:137,zalozyciel:"Jan Stelmaszewski",
  opis:[
   "Ród Stelmaszewskich z okolic Kłecka i Sławna. Protoplastą jest Jan Stelmaszewski (Jan Stelmaszak), karczmarz w Witakowicach, a później rolnik w Głębokiem. Był dwukrotnie żonaty: najpierw z Jadwigą Grabarczanką, następnie z Marianną Kleczewską.",
   "Z małżeństwa Jana i Marianny pochodzi Ignacy Stelmaszewski (1804–ok. 1879). Jego syn Antoni (1833–1879) był ojcem Jana Stelmaszewskiego (1874–1942), który z Ewą Biernacką założył gałąź przedstawioną na końcu drzewa."
  ],
  linia:[
   {n:"Jan Stelmaszewski (Jan Stelmaszak)",d:"zam. w Zakrzewie 1771–1775; zm. ok. 6 XI 1825",m:"karczmarz w Witakowicach, później rolnik w Głębokiem",malzenstwa:[
    {z:"Jadwiga Grabarczanka",zd:"zm. 30 VII 1781",dzieci:["Filip Stelmaszak (ur. 1772)","Jakub Stelmaszak (ur. 1772)","Szymon Stelmaszak (1773)","Maciej Stelmaszak (ur. 1775)","Józef Kaczmarek (ur. 1778)","Marianna Stelmaszak (ur. 1781)"]},
    {z:"Marianna (Marcjanna) Kleczewska",dzieci:["Maciej Stelmaszak (ur. 1783)","Mateusz Stelmaszewski (ur. ok. 1784)","Sebastian Kaczmarek (1785)","Agnieszka Stelmaszewska (1788)","Justyna Stelmaszewska (1791)","Łucja Stelmaszewska (1792)","Marianna Stelmaszewska (ur. 1 I 1795)","Walenty Stelmaszewski (1797)","Józefa Stelmaszewska (1800)","Marcin Stefan Stelmaszewski (ur. 1801)","Ignacy Stelmaszewski (25 I 1804)"]}
   ],r:[]},
   {n:"Ignacy Stelmaszewski",d:"25 I 1804 – ok. 1879",m:"syn Jana i Marianny Kleczewskiej",z:"Józefa Koszuta",w:"",zd:"",r:[
    ["Filip Stelmaszak","ur. 1772",0,[],0],["Jakub Stelmaszak","ur. 1772",0,[],0],["Szymon Stelmaszak","1773",0,[],0],["Maciej Stelmaszak","ur. 1775",0,[],0],["Józef Kaczmarek","ur. 1778",0,[],0],["Marianna Stelmaszak","ur. 1781",0,[],0],
    ["Maciej Stelmaszak","ur. 1783",0,[["Jadwiga Zachoyska","ur. ok. 1787","zm. 7 II 1827"],["Franciszka Kantorska","ur. ok. 1794",""]],1],
    ["Mateusz Stelmaszewski","ur. ok. 1784",0,[["Regina Oleyniczanka","ur. ok. 1786",""]],1],["Sebastian Kaczmarek","1785",0,[],1],["Agnieszka Stelmaszewska","1788",0,[],1],["Justyna Stelmaszewska","1791",0,[],1],["Łucja Stelmaszewska","1792",0,[],1],
    ["Marianna Stelmaszewska","ur. 1 I 1795",0,[["Jan Jaśkowiak","ur. 1790",""]],1],["Walenty Stelmaszewski","1797",0,[],1],["Józefa Stelmaszewska","1800",0,[],1],["Marcin Stefan Stelmaszewski","ur. 1801",0,[["Michalina Zagórska","ur. ok. 1804",""]],1]
   ]},
   {n:"Antoni Stelmaszewski",d:"15 V 1833 – 1 III 1879",m:"syn Ignacego i Józefy Koszuty",z:"Marianna Koszuta",w:"",zd:"",r:[
    ["Franciszek Stelmaszewski","29 XII 1848",0],
    ["Ignacy Stelmaszewski","29 VII 1853",0,[["Józefa Pawlak","ur. 22 II 1852",""]]]
   ]},
   {n:"Jan Stelmaszewski",d:"10 VI 1874 – 23 XI 1942",m:"ur. Charbowo, zm. Luboń",z:"Ewa Biernacka",w:"1900",zd:"18 XII 1881 – 22 IV 1950",r:[
    ["Marcela Stelmaszewska","1863–1866",0],
    ["Marianna Stelmaszewski","ur. 1865",0,[["Walentyn Gramza","ur. 30 I 1864",""]]],
    ["Józef Stelmaszewski","ur. 1868",0,[["Józefa Narożna","",""]]],
    ["Marianna Stelmaszewska","ur. 1870",0,[["Jan Syvert","ur. 26 V 1867",""]]],
    ["Katarzyna Stelmaszewska","27–29 III 1873",0],
    ["Stanisława Stelmaszewska","14 IV 1877 – 5 I 1919",0,[["Stanisław Baszczyński","ur. 3 V 1873","zm. 10 XII 1956"]]]
   ]}
  ],
  dzieci:{zrodlo:"dane-2.js",rodzice:["Jan Stelmaszewski","Ewa z domu Biernacka"]}
 },
];

window.RODZINY.push({
 "id": "gut",
 "nazwisko": "Gut",
 "osoba": "jan-kielczynski",
 "poz": [
  67,
  31
 ],
 "liczba": 52,
 "zalozyciel": "Feliks Gut",
 "opis": [
  "Rodzina z parafii Iłża, związana głównie z Pakosławiem. Feliks Gut i Agnieszka Janiszewska, po ślubie w 1793 r., mieli sześcioro dzieci. Ich syn Jan, żonaty z Katarzyną Łabęcką, był ojcem Józefy, która wyszła za Antoniego Piaska. Córka Józefy, Marianna, to matka Jana Kiełczyńskiego."
 ],
 "linia": [
  {
   "n": "Feliks Gut",
   "d": "ok. 1748-1836",
   "m": "zm. Pakosław",
   "z": "Agnieszka Janiszewska",
   "w": "1793",
   "zd": "",
   "r": []
  },
  {
   "n": "Jan Gut",
   "d": "ok. 1804-1849",
   "m": "zm. Pakosław",
   "z": "Katarzyna Łabęcka",
   "w": "1825",
   "zd": "zm. 1849",
   "r": [
    [
     "Grzegorz Gut",
     "ur. 1798",
     6,
     [
      [
       "Józefa Sikorska",
       "1829",
       ""
      ]
     ]
    ],
    [
     "Marianna Gut",
     "ur. 1809",
     0
    ],
    [
     "Paweł Gut",
     "1812",
     0
    ],
    [
     "Wojciech Gut",
     "1815",
     0
    ],
    [
     "Walenty Gut",
     "1816-1839",
     11,
     [
      [
       "Antonina Markowska",
       "1836",
       ""
      ]
     ]
    ]
   ]
  },
  {
   "n": "Józefa Gut",
   "d": "1834-1915",
   "m": "ur. Wośniki, zm. Pakosław",
   "z": "Antoni Piasek",
   "w": "1858",
   "zd": "",
   "r": [
    [
     "Jadwiga Gut",
     "ur. 1828",
     0
    ],
    [
     "Szymon Gut",
     "ur. 1831",
     0
    ],
    [
     "Marianna Gut",
     "1837-1904",
     11,
     [
      [
       "Andrzej Stachucy",
       "1863",
       "zm. 1897"
      ]
     ]
    ],
    [
     "Apolonia Gut",
     "ur. 1840",
     2,
     [
      [
       "Szymon Jędrasek",
       "1866",
       ""
      ]
     ]
    ]
   ]
  },
  {
   "n": "Marianna Piasek",
   "d": "ur. 1870",
   "m": "ur. Pakosław",
   "z": "Franciszek Kiełbasa",
   "w": "1887",
   "zd": "ur. 1861",
   "r": [
    [
     "Karolina Piasek",
     "1859-1862",
     0
    ],
    [
     "Franciszek Piasek",
     "1861-1863",
     0
    ],
    [
     "Ludwik Piasek",
     "1863-1865",
     0
    ],
    [
     "Franciszka Piasek",
     "1865",
     0
    ],
    [
     "Leon Piasek",
     "1867-1868",
     0
    ],
    [
     "Marcjanna Piasek",
     "1872-1873",
     0
    ],
    [
     "Jan Piasek",
     "1874",
     0
    ],
    [
     "Walenty Piasek",
     "1876-1913",
     0,
     [
      [
       "Wiktoria Świerszcz",
       "1896",
       "zm. 1946"
      ]
     ]
    ]
   ]
  },
  {
   "n": "Jan Kiełczyński",
   "d": "1898-1978",
   "m": "ur. Gaworzyna, zm. Morawica",
   "z": "Stanisława Jasińska",
   "w": "1925",
   "zd": "1904-1954",
   "r": []
  }
 ]
});
window.RODZINY.push({
 "id": "kasprowicz",
 "nazwisko": "Kasprowicz",
 "osoba": "stanislawa-kasprowicz",
 "poz": [
  34,
  31
 ],
 "liczba": 471,
 "zalozyciel": "Jan Kasprowicz",
 "opis": [
  "Rodzina z Wołynia, związana z Puzowem, Korytnicą, Bielinem i Worczynem. Najstarszy znany jest Jan Kasprowicz, żonaty z Julianną Kubowską. Ich syn Wincenty (1805-1900) ożenił się w 1839 r. we Włodzimierzu z Teodorą Szymańską.",
  "Synowie Wincentego, Stanisław i Jan, dali początek dwóm gałęziom. Linia Stanisława prowadzi do Stanisławy Kasprowicz. Gałąź Jana i Tekli Sadło liczy w bazie 355 potomków."
 ],
 "linia": [
  {
   "n": "Jan Kasprowicz",
   "d": "",
   "m": "",
   "z": "Julianna Kubowska",
   "w": "",
   "zd": "",
   "r": []
  },
  {
   "n": "Wincenty Kasprowicz",
   "d": "1805-1900",
   "m": "",
   "z": "Teodora Szymańska",
   "w": "1839",
   "zd": "zm. 1860",
   "r": []
  },
  {
   "n": "Stanisław Kasprowicz",
   "d": "1857-1956",
   "m": "ur. Puzów",
   "z": "Marianna Czadowska",
   "w": "",
   "zd": "1862-ok. 1927",
   "r": [
    [
     "Anastazja Kasprowicz",
     "ur. 1839",
     0
    ],
    [
     "Apolonia Kasprowicz",
     "ur. 1842",
     0
    ],
    [
     "Józefa Kasprowicz",
     "1847-1848",
     0
    ],
    [
     "Franciszka Kasprowicz",
     "ur. 1849",
     0
    ],
    [
     "Paweł Kasprowicz",
     "1853-1856",
     0
    ],
    [
     "Jan Kasprowicz",
     "1858-1953",
     355,
     [
      [
       "Tekla Sadło",
       "",
       ""
      ]
     ]
    ]
   ]
  },
  {
   "n": "Stanisława Kasprowicz",
   "d": "1897-1981",
   "m": "ur. Worczyn, zm. Gdynia",
   "z": "Jan Medard Swiniarski",
   "w": "",
   "zd": "1899-1979",
   "r": [
    [
     "Karol Kasprowicz",
     "ur. 1885",
     0
    ],
    [
     "Piotr Kasprowicz",
     "1887-1979",
     46,
     [
      [
       "Antonina Marczuk",
       "",
       "1895-1944"
      ]
     ]
    ],
    [
     "Władysław Kasprowicz",
     "1889-1980",
     8,
     [
      [
       "Maria Chilewska",
       "",
       ""
      ]
     ]
    ],
    [
     "Magdalena Kasprowicz",
     "1900-1997",
     3,
     [
      [
       "Marcin Mazur",
       "",
       ""
      ]
     ]
    ],
    [
     "Michał Kasprowicz",
     "1902-1976",
     3,
     [
      [
       "Kazimiera Sawicka",
       "",
       ""
      ]
     ]
    ],
    [
     "Antoni Kasprowicz",
     "ur. 1907",
     8,
     [
      [
       "Ludwika Wyszomirska",
       "",
       ""
      ]
     ]
    ],
    [
     "Józefa Kasprowicz",
     "",
     25,
     [
      [
       "Karol Wyszomirski",
       "",
       ""
      ],
      [
       "Aleksander Modrzejewski",
       "",
       ""
      ]
     ]
    ],
    [
     "Bronisława Kasprowicz",
     "",
     5,
     [
      [
       "Jan Lachowicz",
       "",
       ""
      ]
     ]
    ]
   ],
   "ukryjR": 1
  }
 ],
 "boczne": [
  {
   "id": "dzieci-stanislawa",
   "tytul": "Dzieci Stanisława Kasprowicza i Marianny Czadowskiej",
   "dzieci": [
    {
     "n": "Karol Kasprowicz",
     "d": "ur. 1885",
     "m": [],
     "p": 0
    },
    {
     "n": "Piotr Kasprowicz",
     "d": "1887-1979",
     "m": [
      [
       "Antonina Marczuk",
       "",
       "1895-1944"
      ]
     ],
     "p": 46
    },
    {
     "n": "Władysław Kasprowicz",
     "d": "1889-1980",
     "m": [
      [
       "Maria Chilewska",
       "",
       ""
      ]
     ],
     "p": 8
    },
    {
     "n": "Stanisława Kasprowicz",
     "d": "1897-1981",
     "m": [
      [
       "Jan Medard Swiniarski",
       "",
       "1899-1979"
      ]
     ],
     "p": 0,
     "linia": 1
    },
    {
     "n": "Magdalena Kasprowicz",
     "d": "1900-1997",
     "m": [
      [
       "Marcin Mazur",
       "",
       ""
      ]
     ],
     "p": 3
    },
    {
     "n": "Michał Kasprowicz",
     "d": "1902-1976",
     "m": [
      [
       "Kazimiera Sawicka",
       "",
       ""
      ]
     ],
     "p": 3
    },
    {
     "n": "Antoni Kasprowicz",
     "d": "ur. 1907",
     "m": [
      [
       "Ludwika Wyszomirska",
       "",
       ""
      ]
     ],
     "p": 8
    },
    {
     "n": "Józefa Kasprowicz",
     "d": "",
     "m": [
      [
       "Karol Wyszomirski",
       "",
       ""
      ],
      [
       "Aleksander Modrzejewski",
       "",
       ""
      ]
     ],
     "p": 25
    },
    {
     "n": "Bronisława Kasprowicz",
     "d": "",
     "m": [
      [
       "Jan Lachowicz",
       "",
       ""
      ]
     ],
     "p": 5
    }
   ]
  },
  {
   "id": "linia-jana",
   "rodzic": "Jan Kasprowicz",
   "tytul": "Linia boczna: dzieci Jana Kasprowicza i Tekli Sadło",
   "opis": "Jan (1858-1953) był młodszym bratem Stanisława. W dzieciństwie zmarli Józef (zm. 1885), Katarzyna (zm. 1892) i Dominik (1888-1889).",
   "dzieci": [
    {
     "n": "Franciszka Kasprowicz",
     "d": "1885-1932",
     "m": [
      [
       "Józef Kuniczuk",
       "",
       ""
      ]
     ],
     "p": 72
    },
    {
     "n": "Antonina Kasprowicz",
     "d": "1889-1977",
     "m": [
      [
       "Filip Tarasiuk",
       "",
       "1886-1953"
      ]
     ],
     "p": 39
    },
    {
     "n": "Teofila Kasprowicz",
     "d": "1894-1979",
     "m": [
      [
       "Mikołaj Łasko",
       "",
       ""
      ]
     ],
     "p": 88
    },
    {
     "n": "Józefa Kasprowicz",
     "d": "1898-1969",
     "m": [
      [
       "Antoni Tatys",
       "",
       ""
      ],
      [
       "Jakub Mróz",
       "",
       "1896-1982"
      ]
     ],
     "p": 65
    },
    {
     "n": "Anastazja Kasprowicz",
     "d": "1899-1984",
     "m": [
      [
       "Stefan Duduś",
       "",
       "1897-1959"
      ]
     ],
     "p": 69
    },
    {
     "n": "Maria Kasprowicz",
     "d": "ur. 1901",
     "m": [
      [
       "Michał Lasko",
       "",
       ""
      ]
     ],
     "p": 13
    }
   ]
  }
 ]
});
