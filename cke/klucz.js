/* Nauka odpowiadania pod klucz: trening „oceń jak egzaminator” na prawdziwych zadaniach CKE.
   z – id zadania w aplikacji, a – odpowiedź ucznia do oceny, p – ile punktów dałby egzaminator, max – maks.,
   tr – nazwa pułapki, w – dlaczego, ok – odpowiedź na komplet (z klucza CKE) */
window.PK_DRILL=[
{z:"ck-y06-11b",a:"Będzie hamować aktywność enzymu 1.",p:0,max:1,tr:"Przepisanie wstępu",w:"To zdanie jest już we wstępie do zadania („D może hamować aktywność enzymu 1”). Polecenie pyta o przebieg całego ciągu reakcji, a tego w odpowiedzi brak.",ok:"Wzrastające stężenie D coraz silniej hamuje enzym 1, aż w końcu zatrzymuje cały ciąg reakcji."},
{z:"ck-m17-2-1",a:"Hipokotyl siewek rosnących na świetle jest krótszy niż hipokotyl siewek rosnących w ciemności.",p:0,max:1,tr:"Opis wyników zamiast wniosku",w:"To jest opis tego, co widać na wykresie. Wniosek musi być uogólnieniem: jaki wpływ ma czynnik na badany proces.",ok:"Światło hamuje wzrost wydłużeniowy hipokotyla siewek gorczycy."},
{z:"ck-m17-2-1",a:"Brak światła powoduje znaczne wydłużenie hipokotyla.",p:0,max:1,tr:"Wniosek o braku czynnika",w:"Polecenie pyta o wpływ światła, a nie jego braku. CKE nie uznaje wniosków odnoszących się do braku światła – pisz o czynniku, który badano.",ok:"Światło hamuje wzrost wydłużeniowy hipokotyla siewek gorczycy."},
{z:"ck-m19-8-1",a:"Endofity wydzielają substancje, które zwalczają fitoftorę.",p:0,max:1,tr:"Wniosek nieuprawniony",w:"Doświadczenie nie badało żadnych substancji ani zwalczania fitoftory. Wniosek może mówić tylko to, co wynika z wyników – nic więcej.",ok:"Obecność endofitów w liściach kakaowca zmniejsza skutki ich zakażenia fitoftorą."},
{z:"ck-m19-8-1",a:"Obecność endofitów w liściach kakaowca zmniejsza uszkodzenia liści wywołane zakażeniem fitoftorą.",p:1,max:1,tr:"Dobry wniosek",w:"Jest czynnik (endofity), skutek (mniejsze uszkodzenia), obiekt (liście kakaowca) i nic ponad wyniki."},
{z:"ck-m21-9-1",a:"Wpływ odległości na czas wykrycia 14C w soku floemowym.",p:0,max:1,tr:"Problem o metodzie, nie o procesie",w:"To problem dotyczący sposobu pomiaru. CKE chce procesu zachodzącego w roślinie: szybkości transportu asymilatów we floemie lilaka.",ok:"Jaka jest szybkość transportu asymilatów w łyku pędu lilaka pospolitego?"},
{z:"ck-c19-3-1",a:"Czy temperatura ma wpływ na intensywność fotosyntezy u moczarki kanadyjskiej?",p:1,max:1,tr:"Dobry problem badawczy",w:"Jest zmienna niezależna (temperatura), zależna (intensywność fotosyntezy) i obiekt (moczarka kanadyjska)."},
{z:"ck-c19-3-1",a:"Wpływ temperatury na rośliny.",p:0,max:1,tr:"Za ogólnie",w:"Brakuje badanego procesu (fotosynteza) i obiektu (moczarka). Klucz wymaga wpływu temperatury na fotosyntezę u moczarki.",ok:"Wpływ temperatury wody na intensywność fotosyntezy u moczarki kanadyjskiej."},
{z:"ck-c16-5-3",a:"Czy niska temperatura hamuje rozwój pleśni?",p:0,max:1,tr:"Hipoteza jako pytanie",w:"Hipoteza to twierdzenie (zdanie oznajmujące), które da się potwierdzić albo odrzucić. Pytanie to problem badawczy.",ok:"Niska temperatura hamuje rozwój grzybów pleśniowych."},
{z:"ck-c20-1-1",a:"Wariant A, ponieważ próba ta miała niezmienione warunki w stosunku do naturalnych.",p:0,max:1,tr:"Sama definicja",w:"To ogólna definicja próby kontrolnej. Klucz chce odniesienia do tego doświadczenia: A miała pełną pożywkę (z magnezem), więc można ją porównać z B bez magnezu.",ok:"Próba A, bo rośliny rosły na pożywce pełnej (z magnezem), co pozwala porównać wyniki z próbą B bez magnezu i sprawdzić, czy niedobór Mg zaburza eksport cukrów."},
{z:"ck-m22-9",a:"Inhibitory hamują oddychanie, więc roślina nie ma energii i gutacja nie zachodzi.",p:0,max:1,tr:"Brak mechanizmu",w:"Polecenie każe odwołać się do parcia korzeniowego. Brakuje ogniwa: ATP jest potrzebny do aktywnego transportu jonów do korzenia, za którymi osmotycznie napływa woda.",ok:"Parcie korzeniowe polega na aktywnym transporcie jonów do korzenia, za którymi osmotycznie napływa woda. Inhibitory hamują oddychanie, brakuje ATP do transportu aktywnego, parcie korzeniowe słabnie i gutacja jest ograniczona."},
{z:"ck-m21-14-2",a:"Bo małpy jadły dużo owoców z witaminą C, więc nie umierały z powodu jej braku.",p:0,max:1,tr:"Dobór = tylko przeżycie",w:"CKE nie uznaje odpowiedzi tylko o przeżyciu. Dobór naturalny to przeżycie i rozród – trzeba napisać, że mutacja nie obniżała dostosowania i allel był przekazywany potomstwu.",ok:"Małpy pobierały witaminę C z pokarmem, więc mutacja nie obniżała ich przeżywalności ani rozrodu i zmutowany allel był przekazywany potomstwu."},
{z:"ck-m21-14-2",a:"Przodkowie małp mieli dietę bogatą w witaminę C, więc utrata zdolności do jej syntezy nie obniżała ich dostosowania – przeżywali i rozmnażali się, przekazując zmutowany allel potomstwu.",p:1,max:1,tr:"Dobre wyjaśnienie",w:"Jest przyczyna (dieta), mechanizm (brak spadku dostosowania) i skutek dla doboru (przeżycie i rozród, przekazanie allelu)."},
{z:"ck-m21-5",a:"Bakteryjna, bo nie ma jądra komórkowego.",p:0,max:1,tr:"Cecha niewidoczna / negatywna",w:"Polecenie każe podać cechę widoczną na ilustracji. Braku jądra „nie widać” – widać nukleoid. CKE nie uznaje odpowiedzi tylko o braku jądra.",ok:"Komórka bakteryjna, bo widoczny jest nukleoid – DNA nie jest otoczone otoczką jądrową."},
{z:"ck-m19-1-1",a:"W jąderkach powstają rybosomy.",p:0,max:1,tr:"Błędne uogólnienie",w:"W jąderku powstaje rRNA i składane są podjednostki, a nie gotowe rybosomy. CKE wprost nie uznaje „W jąderkach powstają rybosomy”.",ok:"W jąderkach syntetyzowany jest rRNA, z którego składane są podjednostki rybosomów – im więcej rybosomów potrzebuje komórka, tym aktywniejsze i lepiej widoczne jąderka."},
{z:"ck-m17-12-3",a:"Mitochondria produkują energię potrzebną do ruchu witki.",p:0,max:1,tr:"Energia nie powstaje",w:"Energii się nie produkuje (I zasada termodynamiki). CKE wprost nie uznaje „energia powstaje / jest wytwarzana / produkowana”. Mitochondria wytwarzają ATP.",ok:"Mitochondria dostarczają ATP potrzebnego do ruchu witki, dzięki której plemnik dociera do oocytu."},
{z:"ck-m18-14-4",a:"Małe dawki MTX hamują podział komórek układu odpornościowego.",p:0,max:1,tr:"Za ogólnie",w:"Dokładnie ten przykład CKE podaje jako zbyt ogólny. Trzeba nazwać komórki: limfocyty B / plazmocyty, które wytwarzają przeciwciała.",ok:"MTX hamuje podziały komórek macierzystych limfocytów B w szpiku, przez co powstaje mniej plazmocytów wytwarzających przeciwciała."},
{z:"ck-m22-7-3",a:"Przeobrażenie zupełne.",p:0,max:1,tr:"Brak uzasadnienia",w:"Polecenie kończy się „Odpowiedź uzasadnij”. Punkt jest za oba elementy razem – samo określenie to 0 pkt.",ok:"Zupełne, ponieważ w rozwoju występuje stadium poczwarki."},
{z:"ck-m20-2",a:"Nie, ponieważ fibroblasty dzielą się mitotycznie.",p:0,max:1,tr:"Niepełny łańcuch",w:"Sam podział fibroblastów nie zwiększa liczby komórek tłuszczowych. Brakuje ogniwa: fibroblasty różnicują się w adipocyty.",ok:"Nieprawdziwe, ponieważ fibroblasty zachowują zdolność do różnicowania się w komórki tłuszczowe, więc ich liczba może rosnąć."},
{z:"ck-m22-14-3",a:"Cholesterol reguluje płynność błony.",p:0,max:1,tr:"Połowa polecenia",w:"Polecenie ma dwie części: właściwości fizyczne I funkcje błony. Odpowiedź na jedną część to 0 pkt.",ok:"Cholesterol reguluje płynność błony. Dzięki błonie komórka utrzymuje kształt i oddziela się od środowiska."},
{z:"ck-m16-14-2",a:"Optimum działania amylazy to pH 7.",p:0,max:1,tr:"Pominięta zmienna",w:"Badano dwa czynniki: pH i temperaturę. Wniosek musi odnosić się do obu.",ok:"Amylaza ślinowa ma optimum działania w pH obojętnym i temperaturze 37 °C."},
{z:"ck-q21-22",a:"Bez koszenia i wypasu łąki zarastają (sukcesja), więc ptaki wodno-błotne tracą miejsca do gniazdowania i żerowania.",p:1,max:1,tr:"Dobre wyjaśnienie",w:"Przyczyna (brak koszenia) → mechanizm (zarastanie, sukcesja) → skutek dla ptaków (utrata siedlisk)."}
];

/* Zasady oceniania – z informatora CKE (F2015) i ogólnych zasad z kluczy 2016–2025 */
window.PK_RULES=[
["Punkt jest za treść, nie za słowa z klucza.","Przykładowe rozwiązania w kluczu „nie są ścisłym wzorcem” – każda poprawna merytorycznie odpowiedź spełniająca warunki polecenia dostaje punkt. Wyjątek: nazwy procesów, struktur i grup organizmów muszą być dokładne."],
["Nieprecyzyjnie = błędnie.","„Odpowiedzi nieprecyzyjne, niejednoznaczne, niejasno sformułowane uznaje się za błędne.” Pisz pełne zdania z podmiotem, nie „to” i „ono”."],
["Nie wariantuj.","Gdy podasz kilka odpowiedzi, z których jedna jest dobra, a inna zła – 0 pkt za wszystkie. „A albo B” to 0 pkt."],
["Liczą się pierwsze elementy.","Gdy polecenie każe podać 2 cechy, a podasz 4, egzaminator ocenia tylko dwie pierwsze. Najpewniejsze pisz na początku."],
["Dopisek z błędem zeruje całość.","Dodatkowa informacja, która świadczy o niezrozumieniu tematu albo przeczy reszcie odpowiedzi, daje 0 pkt za całe zadanie – nawet gdy reszta była dobra. Nie dopisuj „dla pewności”."],
["Doświadczenie = to doświadczenie.","Problem, hipoteza i wniosek „muszą odnosić się do doświadczenia przedstawionego w zadaniu”: z nazwą obiektu, badanym czynnikiem i mierzonym parametrem."],
["Tylko pełne punkty.","Nie ma połówek. Jeśli 1 pkt wymaga dwóch elementów (np. określenie + uzasadnienie), brak jednego to 0."],
["Rachunki: metoda, wynik, jednostka.","Oceniany jest tok rozumowania, obliczenia i wynik z jednostką i właściwą dokładnością. Sam wynik bez obliczeń to zwykle 0 pkt."],
["Każde zaznaczenie się liczy.","Podkreślenie, zakreślenie, przekreślenie – każde jest uznawane za wybór. Nie zostawiaj dwóch zaznaczeń."]
];

/* Czasowniki operacyjne – definicje z informatora CKE F2015, wzory z kluczy i sprawozdań */
window.PK_VERBS=[
{id:"wyjasnij",v:"Wyjaśnij",re:"wyjaśnij",co:"Pokaż drogę od przyczyny do skutku – „dlaczego” i „jak”.",wzor:"[Przyczyna] → [mechanizm: konkretny proces] → [skutek, o który pytają].",wym:"wszystkie trzy ogniwa. Brak mechanizmu to najczęstsza przyczyna 0 pkt na maturze (sprawozdanie CKE 2020).",zle:["Inhibitory hamują oddychanie, więc roślina nie ma energii i gutacja nie zachodzi."],dobrze:["Inhibitory hamują oddychanie, więc brakuje ATP do aktywnego transportu jonów do korzenia; nie napływa za nimi osmotycznie woda, parcie korzeniowe słabnie i gutacja jest ograniczona."],pul:"Przeczytaj swoją odpowiedź i zapytaj: „a dlaczego?”. Jeśli jest na to odpowiedź, której nie napisałaś – brakuje ogniwa.",z:"ck-m22-9"},
{id:"wykaz",v:"Wykaż",re:"wykaż",co:"Pokaż, że istnieje związek (budowa–funkcja, przyczyna–skutek), bez wnikania w jego przyczyny.",wzor:"[Konkretna cecha], dzięki czemu / co umożliwia [konkretna funkcja], ponieważ [jak cecha to robi].",wym:"obie strony związku i łącznik między nimi.",zle:["Jąderka uczestniczą w powstawaniu rybosomów.","Gruba ściana komórkowa ochrania roślinę."],dobrze:["W jąderkach syntetyzowany jest rRNA, z którego składane są podjednostki rybosomów, dlatego komórki z dużą liczbą rybosomów mają aktywne, dobrze widoczne jąderka."],pul:"„Chroni”, „ułatwia”, „umożliwia” bez dopowiedzenia przed czym / co dokładnie – to odpowiedź zbyt ogólna.",z:"ck-m19-1-1"},
{id:"uzasadnij",v:"Uzasadnij",re:"uzasadnij|rozstrzygnij",co:"Podaj argument (fakt biologiczny) za albo przeciw tezie – z danych w zadaniu lub z wiedzy.",wzor:"[Tak/Nie / wybór], ponieważ [fakt z tekstu, rysunku, wykresu], co jest cechą [X], a nie [Y].",wym:"rozstrzygnięcie i argument. Samo rozstrzygnięcie to 0 pkt.",zle:["Bakteryjna, bo nie ma jądra komórkowego.","Ohary to zagniazdowniki, ponieważ pisklęta zaraz po wykluciu umieją chodzić."],dobrze:["Komórka bakteryjna, bo na ilustracji widoczny jest nukleoid – DNA nie jest otoczone otoczką jądrową."],pul:"Definicja to nie argument. Uzasadnienie ma wskazać cechę, która odróżnia jedną opcję od drugiej, i odnosić się do materiału z zadania.",z:"ck-m21-5"},
{id:"okresl",v:"Określ / Podaj",re:"określ|podaj",co:"Zwięźle, precyzyjnym terminem – bez opisywania szczegółów.",wzor:"[Dokładna nazwa / termin] (+ „ponieważ…”, jeśli polecenie każe uzasadnić).",wym:"konkretny termin na właściwym poziomie (komórka, narząd, organizm).",zle:["Małe dawki MTX hamują podział komórek układu odpornościowego.","hormon stresu"],dobrze:["MTX hamuje podziały komórek macierzystych limfocytów B, przez co powstaje mniej plazmocytów wytwarzających przeciwciała.","kortyzol"],pul:"Ogólne słowo zamiast nazwy (cytoplazma, oddychanie, hormon) to zwykle 0 pkt – klucz chce nazwy konkretnej struktury lub procesu.",z:"ck-m18-14-4"},
{id:"opisz",v:"Opisz",re:"opisz",co:"Przedstaw przebieg lub budowę krok po kroku – bez wyjaśniania przyczyn.",wzor:"Najpierw [etap 1 – co, gdzie, czym], następnie [etap 2], w efekcie [wynik].",wym:"kolejne etapy z obiektem i czynnością. Jedno zdanie to zwykle za mało.",zle:["Dokonujemy obserwacji preparatu."],dobrze:["Kroplę hodowli nanosimy na szkiełko podstawowe, dodajemy grafit, przykrywamy szkiełkiem nakrywkowym i obserwujemy pod mikroskopem ruch cząstek grafitu wokół orzęsków."],pul:"„Opisz” oczekuje dłuższej odpowiedzi – CKE w sprawozdaniu 2020 zwraca uwagę, że maturzyści kończyli na jednym ogólnym zdaniu."},
{id:"porownaj",v:"Porównaj",re:"porównaj|różnic",co:"Wskaż podobieństwa lub różnice w tej samej cesze – bez wyjaśniania przyczyn.",wzor:"U [A] [cecha] jest [taka], a u [B] – [inna].",wym:"obie strony porównania w tym samym parametrze.",zle:["Tętnica sprężysta ma grubą błonę środkową."],dobrze:["W tętnicy sprężystej błona środkowa zawiera więcej włókien sprężystych niż w tętnicy mięśniowej."],pul:"Opis tylko jednego obiektu to nie porównanie. Każdą różnicę przypisz do konkretnego obiektu."},
{id:"ocen",v:"Oceń",re:"oceń",co:"Rozstrzygnij (tak/nie, prawda/fałsz) i podaj argument.",wzor:"[Prawdziwe / nieprawdziwe], ponieważ [fakt, który o tym przesądza].",wym:"ocena i argument, zwykle z odniesieniem do wskazanego w poleceniu elementu.",zle:["Nie, ponieważ fibroblasty dzielą się mitotycznie."],dobrze:["Nieprawdziwe, ponieważ fibroblasty zachowują zdolność do różnicowania się w komórki tłuszczowe, więc ich liczba może rosnąć."],pul:"Sprawdź, czy argument naprawdę dowodzi oceny – prawdziwy fakt, który nie przesądza sprawy, daje 0 pkt.",z:"ck-m20-2"},
{id:"oblicz",v:"Oblicz",re:"oblicz",co:"Zapisz obliczenia, wynik i jednostkę.",wzor:"Dane → wzór lub proporcja → podstawienie → wynik z jednostką (zaokrąglony tak, jak każe polecenie).",wym:"tok rozumowania i wynik z jednostką.",zle:["25"],dobrze:["(1/2 · 1/2) · 100% = 25%"],pul:"Sam wynik bez zapisu obliczeń zwykle nie daje punktu. Prawdopodobieństwo podawaj tak, jak każe polecenie (ułamek albo %)."}
];

window.PK_EXP=[
{id:"problem",v:"Problem badawczy",re:"problem\\w* badawcz",co:"Pytanie albo temat, na który odpowiada doświadczenie.",wzor:"Wpływ [X – zmienna niezależna] na [Y – mierzony parametr] u [obiekt].  albo:  Czy [X] wpływa na [Y] u [obiekt]?",wym:"czynnik, mierzony proces (nie metoda pomiaru) i obiekt badania.",zle:["Wpływ temperatury na rośliny.","Wpływ odległości na czas wykrycia 14C w soku floemowym.","Jak allelopatiny z kłączy perzu wpływają na kiełkowanie grochu?"],dobrze:["Wpływ temperatury na intensywność fotosyntezy u moczarki kanadyjskiej.","Czy wzrost wydłużeniowy epikotyla siewek grochu zależy od stężenia IAA?"],pul:"Problem nie może zakładać wyniku (allelopatiny „wpływają” – to dopiero się sprawdza) ani dotyczyć metody pomiaru zamiast procesu. Gdy czynniki są dwa – uwzględnij oba.",z:"ck-c19-3-1"},
{id:"hipoteza",v:"Hipoteza",re:"hipotez",co:"Twierdzenie sformułowane przed doświadczeniem, które da się potwierdzić albo odrzucić.",wzor:"[X] zwiększa / zmniejsza / nie wpływa na [Y] u [obiekt].",wym:"zdanie oznajmujące z kierunkiem zależności. Pytanie to problem, nie hipoteza.",zle:["Czy niska temperatura hamuje rozwój pleśni?","Badanie wpływu szczepionki na malarię."],dobrze:["Niska temperatura hamuje rozwój grzybów pleśniowych.","Nowa szczepionka chroni myszy przed rozwojem malarii."],pul:"Gdy polecenie każe ocenić, czy wyniki potwierdzają hipotezę: tak/nie + odwołanie do konkretnych wyników (liczby, próby).",z:"ck-c16-5-3"},
{id:"wniosek",v:"Wniosek",re:"wniosek|wnioski",co:"Uogólnienie z wyników – odpowiedź na problem badawczy.",wzor:"[X] [zwiększa / hamuje / nie wpływa na] [Y] u [obiekt].",wym:"czynnik, kierunek wpływu, parametr i obiekt – i nic, czego nie badano.",zle:["Hipokotyl siewek na świetle jest krótszy niż w ciemności.","Endofity wydzielają substancje zwalczające fitoftorę.","Im więcej światła, tym mniejsze liście bzu czarnego."],dobrze:["Światło hamuje wzrost wydłużeniowy hipokotyla siewek gorczycy.","Obecność endofitów w liściach kakaowca zmniejsza skutki zakażenia fitoftorą."],pul:"Trzy pułapki z kluczy CKE: opis wyników zamiast wniosku, mechanizm, którego nie badano, i „im więcej, tym…” gdy zbadano tylko 2 warianty. Pisz o badanym czynniku, nie o jego braku.",z:"ck-m17-2-1"},
{id:"kontrolna",v:"Próba kontrolna",re:"kontroln",co:"Próba identyczna jak badawcza, tylko bez badanego czynnika – do porównania.",wzor:"Próba [A], bo [te same warunki i obiekt], ale bez [badany czynnik] / z [woda destylowana, sól fizjologiczna]; dzięki niej można wykluczyć, że [efekt] wynika z [innego czynnika].",wym:"odniesienie do tego konkretnego doświadczenia – czym ta próba się różni i po co ją porównujemy.",zle:["Wariant A, ponieważ badany czynnik nie działał.","Porównanie wyników pozwala wyciągnąć wnioski."],dobrze:["Próba A, bo rośliny rosły na pożywce pełnej (z magnezem) – można porównać wyniki z próbą B bez magnezu i sprawdzić, czy niedobór Mg zaburza eksport cukrów."],pul:"Sama definicja próby kontrolnej to 0 pkt (klucze 2018, 2020). Grupa kontrolna ma tę samą liczebność, gatunek, zabiegi i terminy – różni się tylko badanym czynnikiem.",z:"ck-c20-1-1"},
{id:"plan",v:"Zaplanuj doświadczenie",re:"zaplanuj|zaproponuj (sposób|doświadcz)|opisz doświadcz|w jaki sposób można sprawdzić",co:"Opis próby badawczej, kontrolnej i kryterium oceny wyniku.",wzor:"Próba badawcza: [obiekt] + [czynnik]. Próba kontrolna: to samo bez [czynnika]. Pozostałe warunki jednakowe. Mierzymy [Y]. Jeśli [wynik], hipoteza jest potwierdzona.",wym:"obie próby, mierzony parametr i kryterium weryfikacji (sam plan bez kryterium to mniej punktów).",zle:["Bierzemy rośliny i sprawdzamy, czy rosną."],dobrze:["Wysiewamy po kilkadziesiąt nasion w dwóch identycznych zestawach; badawczy podlewamy wodą z wyciągiem z kłączy perzu, kontrolny – wodą destylowaną. Po 7 dniach liczymy kiełkujące nasiona. Jeśli w zestawie badawczym wykiełkuje mniej – hipoteza potwierdzona."],pul:"Liczna próba (kilkadziesiąt osobników) i powtórzenia zwiększają wiarygodność – to też bywa osobnym pytaniem."},
{id:"wykres",v:"Narysuj wykres",re:"narysuj|sporządź|wykonaj (wykres|diagram)",co:"Wykres, który egzaminator oceni za opis osi, skalę i naniesienie danych.",wzor:"Oś X: zmienna niezależna [jednostka]. Oś Y: zmienna zależna [jednostka]. Skala równa, punkty dokładnie, legenda przy kilku seriach.",wym:"opis obu osi z jednostkami, poprawna skala, dokładne naniesienie, legenda / podpisy słupków.",pul:"Dane ciągłe (czas, temperatura, stężenie) – wykres liniowy. Kategorie (gatunki, próby) – słupkowy. Przy odczytywaniu sprawdź skalę (logarytmiczna?) i co dokładnie jest na osi Y."}
];

window.PK_GRAF=[
"Zły typ: dane ciągłe (czas, temperatura, stężenie) → liniowy; kategorie (gatunki, próby, narządy) → słupkowy.",
"Zamienione osie: X to czynnik zmieniany (niezależny), Y to mierzony parametr (zależny).",
"Oś bez nazwy wielkości albo bez jednostki, np. „Temperatura [°C]”.",
"Nierówna skala albo skala, która nie obejmuje wszystkich danych.",
"Punkty naniesione niedokładnie albo linia przedłużona poza zmierzone dane.",
"Brak legendy przy kilku seriach albo niepodpisane słupki.",
"Przy odczycie: nie sprawdzona skala (logarytmiczna to nie „wprost proporcjonalna”) i to, co dokładnie jest na osi Y.",
"Odpowiedź z pamięci zamiast z wykresu – egzaminator chce tego, co pokazują dane.",
"Wnioskowanie poza zakres pomiarów: z 5 °C i 20 °C nie wynika, że 20 °C to optimum."
];

window.PK_WORDS=[
["Mitochondria produkują energię.","Mitochondria wytwarzają ATP / uwalniają energię z substratów.","Energia nie powstaje (zasada zachowania energii) – CKE wprost tego nie uznaje."],
["W jąderkach powstają rybosomy.","W jąderkach syntetyzowany jest rRNA i składane są podjednostki rybosomów.","Błędne uogólnienie – klucz 2019."],
["Osmoza jonów.","Dyfuzja / transport jonów; osmoza wody.","Osmoza dotyczy wyłącznie wody (rozpuszczalnika)."],
["Turgor wakuoli.","Turgor komórki.","Błąd terminologiczny ze sprawozdania 2020."],
["Mutacja punktowa (jako rodzaj).","Mutacja genowa.","Gdy klucz pyta o rodzaj mutacji – sprawozdanie 2025."],
["Organizm wytwarza więcej hormonu, aby było mu cieplej.","Wzrost wydzielania hormonu zwiększa tempo metabolizmu, w wyniku czego uwalnia się więcej ciepła.","„Żeby / aby” sugeruje cel – bezpieczniej: „w wyniku”, „dzięki temu”, „co prowadzi do”."],
["Chroni roślinę.","Chroni roślinę przed utratą wody, bo suberyna jest nieprzepuszczalna dla wody.","Każde „chroni / umożliwia / ułatwia” wymaga dopowiedzenia: przed czym, co i jak."],
["Brak światła powoduje wydłużenie hipokotyla.","Światło hamuje wzrost wydłużeniowy hipokotyla.","Wniosek dotyczy badanego czynnika, nie jego braku – klucz 2017."],
["Bo nie ma jądra.","Bo widoczny jest nukleoid.","Gdy polecenie każe podać cechę widoczną na rysunku – pisz o tym, co jest, a nie o tym, czego nie ma."]
];

window.PK_CHECK=[
"Podkreśliłam czasownik (wyjaśnij, wykaż, uzasadnij…) i liczbę elementów, o które proszą.",
"Odpowiedziałam na każdą część polecenia (np. „określ… i uzasadnij”).",
"Każde zdanie ma podmiot – bez „to”, „ono”, „hamuje” bez wskazania co.",
"Odwołałam się do danych z zadania (tekst, rysunek, wykres, nazwy prób), a nie tylko do wiedzy ogólnej.",
"Nie przepisałam zdania ze wstępu – przetworzyłam je i dodałam to, o co pytają.",
"Przy „wyjaśnij”: jest przyczyna, mechanizm i skutek.",
"Użyłam nazwy obiektu z zadania (gatunek, narząd, komórka) i właściwych terminów.",
"Skreśliłam dopiski, bez których odpowiedź jest pełna – każdy to ryzyko błędu.",
"Nie podałam dwóch wariantów odpowiedzi.",
"Przy obliczeniach: tok rozumowania, wynik i jednostka."
];

window.PK_FC=[
["Wyjaśnij – jaki wzór odpowiedzi?","Przyczyna → mechanizm (konkretny proces) → skutek, o który pytają. Brak mechanizmu = 0 pkt."],
["Wykaż – jaki wzór odpowiedzi?","Konkretna cecha, dzięki czemu / co umożliwia konkretną funkcję, ponieważ… (obie strony związku + łącznik)."],
["Uzasadnij – czego nie wolno?","Podać samej definicji. Argument ma wskazać cechę odróżniającą i odnosić się do materiału z zadania."],
["Porównaj – jak?","W tym samym parametrze: u A jest tak, a u B – inaczej. Opis jednego obiektu to nie porównanie."],
["Opisz – czym różni się od wyjaśnij?","Opisz: przebieg / budowa krok po kroku, bez przyczyn. Wyjaśnij: przyczyna → mechanizm → skutek."],
["Wzór problemu badawczego","Wpływ X (zmienna niezależna) na Y (mierzony parametr) u obiektu. Albo: Czy X wpływa na Y u obiektu?"],
["Problem badawczy – 2 pułapki","Nie może zakładać wyniku („jak allelopatiny hamują…”) ani dotyczyć metody pomiaru zamiast procesu."],
["Hipoteza a problem badawczy","Hipoteza = zdanie oznajmujące (X zwiększa Y u Z). Problem = pytanie lub temat. Pytanie jako hipoteza to 0 pkt."],
["Wzór wniosku","X [kierunek: zwiększa/hamuje/nie wpływa na] Y u obiektu – tylko to, co wynika z wyników."],
["Wniosek – 3 pułapki z kluczy","1) opis wyników zamiast uogólnienia, 2) mechanizm, którego nie badano, 3) „im więcej, tym…” przy 2 wariantach."],
["Próba kontrolna – za co 0 pkt?","Za samą definicję („badany czynnik nie działał”). Trzeba odnieść się do tego doświadczenia: czym się różni i po co porównanie."],
["Próba kontrolna – czym się różni od badawczej?","Tylko badanym czynnikiem. Ta sama liczebność, gatunek, zabiegi (placebo: woda destylowana, sól fizjologiczna) i terminy."],
["Wykres – za co są punkty?","Opis osi z jednostkami, poprawna skala, dokładne naniesienie punktów/słupków, legenda. X = niezależna, Y = zależna."],
["Podam 4 cechy, a polecenie chce 2. Co się stanie?","Egzaminator oceni tylko 2 pierwsze. Najpewniejsze pisz na początku."],
["Dobra odpowiedź + dopisek z błędem merytorycznym?","0 pkt za całość, jeśli dopisek przeczy reszcie albo świadczy o niezrozumieniu."],
["„A albo B” w odpowiedzi?","Wariantowanie: jedna dobra i jedna zła odpowiedź = 0 pkt."],
["Czy trzeba pisać słowami z klucza?","Nie – klucz „nie jest ścisłym wzorcem”. Ale nazwy procesów, struktur i grup organizmów muszą być dokładne."],
["„Mitochondria produkują energię” – co źle?","Energia nie powstaje. Mitochondria wytwarzają ATP / uwalniają energię z substratów."]
];

window.PK_SRC=[
["Informator CKE F2015","https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2015/Informatory/2015/Biologia.pdf"],
["Zasady oceniania 2019","https://www.oke.poznan.pl/files/cms/558/biologia_pr_2019n_klucz.pdf"],
["Sprawozdanie CKE 2020","https://www.oke.poznan.pl/files/cms/634/biologia_raport_kraj_2020.pdf"],
["Sprawozdanie CKE 2025","https://www.oke.poznan.pl/files/cms/882/em2023_biologia_raport_kraj_2025.pdf"]
];
