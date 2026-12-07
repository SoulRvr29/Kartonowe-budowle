import SectionHeader from "../components/SectionHeader";
import { PhotoProvider, PhotoView } from "react-photo-view";
import { useState } from "react";
import { LazyLoadImage } from "react-lazy-load-image-component";

const WawelHistory = ({ id }) => {
  const [sectionState, setSectionState] = useState(
    JSON.parse(localStorage.getItem("sections")),
  );

  ///////////////////////// PHOTOS DATA /////////////////////////
  const photosSrc = [""];
  const photosTitle = [
    "Widok z góry na wzgórze Wawelskie",
    "Wawel, Civitates orbis terrarum, 1617",
    "Fasada katedry",
    "Renesansowy dziedziniec zamku – skrzydło północne",
    "Władysław Malecki Widok na Wawel (1873)",
    "Widok na wzgórze od strony Wisły w latach 30. XX wieku",
    "Jan Nepomucen Głowacki, Wawel, 1845",
    "Wawel, dziedziniec zewnętrzny",
  ];
  /////////////////////////////////////////////////////////////////
  return (
    <section id="historia">
      {" "}
      <SectionHeader
        sectionName="Historia"
        sectionState={sectionState}
        setSectionState={setSectionState}
      />
      {sectionState === true && (
        <PhotoProvider
          overlayRender={({ index }) => {
            return (
              <div
                className={
                  "photo-description absolute bottom-0 text-center w-full z-30 p-3 bg-black bg-opacity-40 text-text-light " +
                  (!photosTitle[index] && " hidden")
                }
              >
                {photosTitle[index]}
              </div>
            );
          }}
          maskOpacity={0.5}
          maskClassName="backdrop-blur-sm"
          loadingElement={<div className="loader"></div>}
        >
          {" "}
          <article className="px-8 max-sm:px-4">
            <PhotoView src="models/wawel/wawel-photo01.webp">
              <LazyLoadImage
                className="float-left mr-8 max-h-[20rem] mt-2 "
                src="models/wawel/wawel-photo01.webp"
                title="Widok z góry na wzgórze Wawelskie"
              />
            </PhotoView>
            <p>
              <span className="first-letter font-playfair">W</span>awel –
              wzgórze na Pomoście Krakowskim, w Krakowie w dzielnicy I Stare
              Miasto, na lewym brzegu Wisły. Do roku 1954 Wzgórze stanowiło
              odrębną dzielnicę miasta, była to dzielnica II Zamek.
            </p>
            <p>
              Wawel ma charakter zrębu tektonicznego, który powstał w miocenie i
              zbudowany jest z liczących 161–155 mln lat górnojurajskich wapieni
              wieku oksfordzkiego. Wzgórze wznosi się na wysokość ok. 228 m
              n.p.m.
            </p>
            <p>Na wzgórzu znajdują się dwa zabytkowe zespoły budowlane:</p>
            <ul className="pb-4 list-inside">
              <li>Zamek Królewski na Wawelu</li>
              <li>bazylika archikatedralna św. Stanisława i św. Wacława</li>
            </ul>
            <p>
              W 1978 Wawel wraz ze Starym Miastem, Kazimierzem i Stradomiem
              został wpisany na listę światowego dziedzictwa UNESCO, w 1994
              razem ze Starym Miastem, Stradomiem, Kazimierzem, Podgórzem, Nowym
              Światem i Piaskiem został uznany za pomnik historii.
            </p>
            <p>
              Częścią tego kompleksu są także fortyfikacje Wawelu. Odnalezione
              zostały relikty innych budowli, pochodzących z różnych epok.
            </p>

            <h4>Wawel do połowy XI wieku</h4>
            <p>
              Według badań archeologicznych ślady pierwszego osadnictwa datuje
              się na środkowy paleolit, około 100 tys. lat p.n.e. Jako osada
              położona na skrzyżowaniu szlaków handlowych szybko się rozwijał.
              Wawel był prawdopodobnie jednym z ośrodków władzy plemienia
              Wiślan, których organizacja państwowa powstała na przełomie VIII i
              IX wieku. O ich legendarnych władcach Kraku i Wandzie, mających
              żyć w VII i VIII wieku, wspomniał XIII-wieczny kronikarz Wincenty
              Kadłubek. W X wieku ziemie Wiślan, i tym samym Kraków, weszły w
              skład powstającego państwa polskiego.
            </p>
            <p>
              W czasach przed i wczesnopiastowskich w miejscu późniejszych
              kościołów św. Jerzego oraz św. Michała (tzw. jednostka osadnicza
              jerzycko-michalska) na wzgórzu prawdopodobnie znajdowało się
              miejsce kultu pogańskich Słowian. W 1000 roku zostało utworzone
              biskupstwo krakowskie, czego konsekwencją była budowa katedry –
              siedziby biskupa. Jednak ze względu na toczące się walki z
              cesarstwem, budowę prawdopodobnie rozpoczęto dopiero po zawarciu
              pokoju w Budziszynie, czyli około lat 20 XI wieku. Ze względu na
              bardzo nikłe pozostałości po pierwszej katedrze, nazywanej czasem
              „Chrobrowską” i pomimo trwających od dawna badań archeologicznych,
              nie udało się zrekonstruować jej wyglądu. Do lat 80. relikty
              kościoła św. Gereona utożsamiane były właśnie z pierwszą katedrą,
              ale teza ta, wysunięta przez Adolfa Szyszko-Bohusza, została
              odrzucona przez nowsze badania. Także co do momentu zniszczenia
              katedry nie ma zgodności – przypuszcza się, że mogło się to stać
              podczas najazdu księcia Brzetysława I w latach 40 XI wieku lub
              podczas pożaru w latach 80.
            </p>
            <p>
              Oprócz katedry na wzgórzu istniały także inne zabudowania.
              Pierwsze odnalezione szczątki po budowlach drewnianych pochodzą z
              IX wieku, a kamienne – z przełomu X i XI wieku. Z tego okresu
              pochodzą pozostałości przedromańskich budowli murowanych, takich
              jak:
            </p>
            <ul>
              <li>
                Rotunda Najświętszej Marii Panny, prawdopodobnie z przełomu X i
                XI wieku
              </li>
              <li>
                kościół św. Jerzego, przebudowywany w późniejszych okresach
              </li>
              <li>
                rotunda przy bastionie Władysława IV, być może baptysterium
              </li>
              <li>
                czworokątna budowla z korytarzykiem z przełomu X i XI wieku o
                nieznanym przeznaczeniu, być może grobowiec
              </li>
              <li>kościół B (rotunda z dwiema absydami)</li>
            </ul>
            <div className="flex flex-wrap justify-center gap-x-8">
              {" "}
              <PhotoView src={"models/wawel/wawel-photo03.webp"}>
                <LazyLoadImage
                  className=""
                  src={"models/wawel/wawel-photo03.webp"}
                  alt="Baranów"
                  title={"Wawel, Civitates orbis terrarum, 1617"}
                />
              </PhotoView>
            </div>
            <h4>Romanizm (poł. XI w. – pocz. XII w.)</h4>
            <p>
              Na przełomie 1038 i 1039 Kazimierz Odnowiciel powrócił do Polski i
              przyjmuje się, że tym samym Kraków został siedzibą władzy
              królewskiej i stolicą państwa.
            </p>
            <p>
              Budowę drugiej katedry, tzw. „Hermanowskiej” rozpoczęto pod koniec
              XI wieku, prawdopodobnie właśnie z fundacji Władysława Hermana.
              Jej konsekracja nastąpiła w 1142 roku. O budowli tej wiadomo
              zdecydowanie więcej, choćby ze względu na jej zachowany wizerunek
              na odcisku pieczęci kapituły krakowskiej z XIII wieku. Także
              pozostałości są zdecydowanie lepiej zachowane – dolna część Wieży
              Wikaryjskiej (Srebrnych Dzwonów) oraz w całości trójnawowa krypta
              św. Leonarda, wsparta na ośmiu kolumnach. W 1118 roku pochowano
              tam biskupa Maurusa, z którego grobu wyjęto m.in. patenę i
              kielich. Z tego okresu pochodzą także:
            </p>
            <ul className="pb-4">
              <li>Sala o 24 słupach, być może palatium książęce</li>
              <li>
                budynek przy Smoczej Jamie (interpretowany ostatnio jako
                romańska wieża)
              </li>
              <li>Kościół św. Gereona, prawdopodobnie kaplica pałacowa</li>
              <li>Kościół św. Michała (romański)</li>
              <li>
                rotunda z emporą przy baszcie Sandomierskiej, być może z 2
                połowy XI wieku
              </li>
              <li>czworokątna wieża obronna przy „Kurzej Stopie”</li>
            </ul>
            <h4>Gotyk (pocz. XIII w. – pocz. XVI w.)</h4>
            <p>
              W 1305 lub 1306 roku katedra spłonęła, ale nie w całości, w
              związku z czym w 1320 roku możliwa była koronacja Władysława
              Łokietka. W tym samym roku z inicjatywy króla, rozpoczęto budowę
              nowej, trzeciej z kolei, która w swoim głównym zrębie istnieje do
              dziś. W 1364 została ona konsekrowana. Jest to budowla trzynawowa
              z transeptem i ambitem, do której od początku budowy i przez
              następne wieki dostawiano kaplice. Pierwsze powstawały przy
              prezbiterium – w 1322 została konsekrowana kaplica św. Małgorzaty,
              dziś pełniąca funkcję zakrystii, a kilka lat później wzniesiono
              kaplicę nazwaną później kaplicą Batorego.
            </p>
            <div className="flex flex-wrap justify-center gap-x-8">
              {" "}
              <PhotoView src={"models/wawel/wawel-photo04.webp"}>
                <LazyLoadImage
                  className=""
                  src={"models/wawel/wawel-photo04.webp"}
                  alt="Baranów"
                  title="Fasada katedry"
                />
              </PhotoView>
            </div>
            <p>
              Oprócz tego, królowa Zofia Holszańska (ostatnia żona Władysława
              Jagiełły) ufundowała kaplicę przy zachodnim wejściu, nazywaną
              później jej imieniem, a na polecenie Kazimierza Jagiellończyka
              wzniesiono kaplicę Świętokrzyską. Zostały także wybudowane inne
              kaplice (pod koniec XV wieku było ich w sumie 19), które w wiekach
              późniejszych zostały mocno przebudowane.
            </p>
            <p>
              Władysław Łokietek jest też pierwszym królem, którego pochowano w
              wawelskiej katedrze. Jego sarkofag z piaskowca został ufundowany w
              połowie XIV wieku przez Kazimierza Wielkiego. Swój nagrobek
              posiada też właśnie Kazimierz Wielki i Władysław Jagiełło, ale do
              najcenniejszych należy bez wątpienia sarkofag Kazimierza
              Jagiellończyka, wykonany przez Wita Stwosza w 1492 roku. Na
              początku XVI wieku został wyrzeźbiony późnogotycki nagrobek Jana
              Olbrachta.
            </p>
            <p>
              Na polecenie Kazimierza Wielkiego dokonano wielkiej przebudowy
              wcześniejszego wczesnogotyckiego zamku. Wzniesiono nowy kompleks
              składający się ze skrzydła południowo-wschodniego od rotundy św.
              Feliksa i Adaukta po narożnik północno-wschodni. Wzdłuż obwodu
              północnego rozbudowano dawne palatium i kościół św. Marii
              Egipcjanki, który mógł mieć charakter dworski. Na poziomie
              wyższych kondygnacji komunikację zapewniały krużganki na
              murowanych filarach. Z czasów Kazimierza Wielkiego zachowała się
              tylko Sala Kazimierzowska we wczesnogotyckiej tzw. Wieży
              Łokietkowej. Zamek został przebudowany pod koniec XIV wieku przez
              Władysława Jagiełłę i Jadwigę, za których rządów dobudowano tzw.
              Kurzą Stopkę i Wieżę Duńską. Z zamku tego zachowała się także tzw.
              sala Jadwigi i Jagiełły, w której eksponowany jest obecnie
              Szczerbiec.
            </p>
            <p>
              W okresie tym powstały na wzgórzu także inne budowle, służące
              licznym księżom, urzędnikom królewskim i rzemieślnikom oraz mury
              obronne i baszty: Jordanka, Lubranka (później nazwana basztą
              Senatorską), Sandomierska, Tęczyńska, Szlachecka, Złodziejska i
              Panieńska.
            </p>
            <h4>Renesans (XVI wiek)</h4>
            <p>
              W latach 1507–1536 gruntownie przebudowano siedzibę królewską, a
              mecenat nad tym ogromnym przedsięwzięciem sprawował sam Zygmunt
              Stary. Prace prowadzono pod kierunkiem dwóch Włochów: Franciszka z
              Florencji i Bartłomieja Berrecciego, a po ich śmierci Polaka –
              Benedykta z Sandomierza. Na szczególną uwagę zasługuje piękny
              dziedziniec pałacowy. Z lekkich, wspartych na smukłych kolumnach
              arkadowych krużganków wchodzi się do przestronnych i pełnych
              światła komnat. Wnętrza zamku, ze wspaniałą Salą Poselską i jej
              kasetonowym stropem, to świadectwo dużych umiejętności zarówno
              włoskich, jak i rodzimych rzemieślników różnych specjalności. Sale
              zamkowe zdobione były przez arrasy, których pokaźną kolekcję
              zgromadził Zygmunt August.
            </p>
            <div className="flex flex-wrap justify-center gap-x-8">
              {" "}
              <PhotoView src={"models/wawel/wawel-photo07.webp"}>
                <LazyLoadImage
                  className=""
                  src={"models/wawel/wawel-photo07.webp"}
                  alt="Baranów"
                  title="Renesansowy dziedziniec zamku – skrzydło północne"
                />
              </PhotoView>
            </div>
            <p>
              W latach 1502–1505 nagrobek Jana Olbrachta został umieszczony w
              rzeźbionej niszy w formie łuku triumfalnego autorstwa Franciszka z
              Florencji. Jest to pierwsze w pełni renesansowe dzieło na ziemiach
              polskich. W 1517 r. rozpoczęto budowę ukończonej 16 lat później
              kaplicy Zygmuntowskiej, grobowca-mauzoleum ostatnich Jagiellonów.
              Z tego okresu zachowały się w katedrze także inne nagrobki –
              kardynała Fryderyka Jagiellończyka i biskupów: Piotra Gamrata,
              Piotra Tomickiego, Jana Konarskiego, Jana Chojeńskiego, Samuela
              Maciejowskiego. W 1520 roku odlano dzwon Zygmunt.`
            </p>
            <p>
              W katedrze znajdują się także dzieła manierystyczne: nagrobek
              Stefana Batorego i biskupa Filipa Padniewskiego – oba autorstwa
              Santi Gucciego oraz nagrobek biskupa Andrzeja Zebrzydowskiego
              dłuta Jana Michałowicza z Urzędowa.
            </p>
            <h4>Barok (XVII–XVIII wiek)</h4>
            <p>
              Po pożarze w 1595 roku, w którym spłonęła północno-wschodnia część
              zamku, król Zygmunt III Waza podjął decyzję o odbudowie, którą
              kierował architekt Jan Trevano. Z przebudowy tej zachowały się
              m.in. schody Senatorskie i kominek w sali Pod Ptakami.
            </p>
            <p>
              Gdy w 1609 roku król Zygmunt III na stałe przeniósł się do
              Warszawy, dla Wawelu rozpoczął się trudny okres. Opiekę nad
              zabudowaniami pełnili wielkorządcy, jednak mimo to, zarówno zamek,
              jak i inne budynki, niszczały. Do ich złego stanu przyczynili się
              także Szwedzi, stacjonujący na Wawelu w latach 1655–1657 i 1702. W
              1702 roku w czasie III wojny północnej, gdy na Wawelu stacjonowały
              wojska szwedzkie wybuchł pożar, który niemal w całości strawił
              zamek. Wzgórze było okupowane także przez wojska pruskie w 1794
              roku, kiedy to zostały zrabowane nigdy nieodzyskane (z wyjątkiem
              Szczerbca) insygnia koronne. Ze względu na toczące się w XVII
              wieku wojny, Wawel, jako ważny punkt obronny, wzbogacił się o
              unowocześnione mury obronne.
            </p>
            <p>
              {" "}
              Przeniesienie siedziby króla do Warszawy nie zmieniło jednak roli
              i znaczenia katedry wawelskiej, która nadal była miejscem
              koronacji i królewskich pochówków. W tym czasie wprowadzono w
              katedrze wiele zmian – podwyższony został ambit, powstała
              istniejąca do dziś konfesja św. Stanisława (marmurowy ołtarz i
              srebrną trumnę) oraz ołtarz główny. Wznoszono także barokowe
              nagrobki (m.in. biskupów: Marcina Szyszkowskiego, Piotra
              Gembickiego, Jana Małachowskiego i Kazimierza Łubieńskiego oraz
              królów: Michała Korybuta Wiśniowieckiego i Jana III Sobieskiego) i
              kaplice (m.in. kaplica Wazów).
            </p>
            <h4>XIX wiek</h4>
            <p>
              Wraz z trzecim rozbiorem (1795) Wawel znalazł się pod zaborem
              austriackim. Wojsko austriackie przekształciło wzgórze na koszary,
              co pociągnęło za sobą liczne zniszczenia i przebudowy: obmurowano
              krużganki i zmieniono wnętrza zamku, rozebrano część budynków
              (m.in. kościoły św. Jerzego i św. Michała). Po upadku powstania
              krakowskiego i zlikwidowaniu Rzeczypospolitej Krakowskiej na
              Wawelu wzniesiono trzy ogromne gmachy szpitala wojskowego. W II
              połowie XIX wieku Austriacy przebudowali mury obronne w taki
              sposób, aby stały się częścią Twierdzy Kraków (powstały m.in. dwie
              kaponiery). Równocześnie trwały próby odzyskania wzgórza przez
              Polaków. Gdy pojawił się projekt, aby cały Wawel wraz z katedrą
              zamknąć dla ludności cywilnej, a kapitułę przenieść do kościoła
              św. Piotra, prezydent miasta Mikołaj Zyblikiewicz zaproponował
              przekazanie wawelskiego zamku na rezydencję cesarską dla
              Franciszka Józefa I. Powoływano się przy tym na rodzinne związki
              Habsburgów z polskimi rodami monarszymi. 3 września 1880 r.
              deputacja obywateli Galicji pod przewodnictwem marszałka krajowego
              hr. Ludwika Wodzickiego złożyła w tej sprawie petycję na ręce
              cesarza, która została przyjęta pozytywnie. Wojskowe władze
              austriackie zażądały jednak za opuszczenie wawelskiego wzgórza
              rekompensaty w wysokości 750 000 guldenów na budowę nowego
              szpitala wojskowego oraz także 750 000 guldenów na budowę nowych
              koszar. Po sześciu latach rokowań ostatecznie ustalono, że
              społeczeństwo polskie ma zapłacić już w nowej walucie 2 714 606
              koron i 89 halerzy. Rozpoczęła się akcja gromadzenia funduszy.
              Kasa Oszczędności Miasta Krakowa przekazała 800 000 koron, a Sejm
              Krajowy Galicji zadeklarował 100 000 koron rocznie na odbudowę
              Wawelu. Cesarz Franciszek Józef przeznaczył z prywatnej szkatuły
              także 100 000 koron rocznie na restaurację zabytków wawelskich.
              Aleksandra Ulanowska zorganizowała wielką kwestę publiczną. Dzięki
              tym działaniom i licznym datkom od osób prywatnych, instytucji
              oraz stowarzyszeń, udało się zgromadzić potrzebną kwotę.
            </p>
            <p>
              W katedrze w tym czasie odbyły się manifestacyjne pogrzeby Józefa
              Poniatowskiego i Tadeusza Kościuszki. Przebudowana w stylu
              klasycystycznym została kaplica Potockich, w której umieszczono
              pomnik Artura Potockiego autorstwa wybitnego rzeźbiarza Bertela
              Thorvaldsena. Druga rzeźba tego artysty została ustawiona w
              kaplicy królowej Zofii.
            </p>
            <p>
              W 1869 roku przypadkowo otwarto trumnę króla Kazimierza Wielkiego,
              co stało się pretekstem do urządzenia powtórnego pogrzebu.
              Równocześnie podjęto inicjatywę odnowy innych królewskich grobów –
              oczyszczono sarkofagi (ufundowane też nowe – m.in. cesarz
              Franciszek Józef ufundował sarkofag króla Michała Korybuta
              Wiśniowieckiego, który miał żonę Habsburżankę), a podziemne krypty
              połączono korytarzami.
            </p>
            <div className="flex flex-wrap justify-center gap-x-8">
              {" "}
              <PhotoView src={"models/wawel/wawel-photo08.webp"}>
                <LazyLoadImage
                  className=""
                  src={"models/wawel/wawel-photo08.webp"}
                  alt="Baranów"
                  title="Władysław Malecki Widok na Wawel (1873)"
                />
              </PhotoView>
            </div>
            <h4>XX i XXI wiek</h4>
            <p>
              W 1905 cesarz Franciszek Józef I wyraził zgodę na opuszczenie
              przez wojska austriackie Wawelu. Rozpoczęto prace konserwatorskie,
              którymi kierował Zygmunt Hendel, a następnie Adolf Szyszko-Bohusz,
              który odnalazł rotundę Najświętszej Marii Panny i inne relikty
              wczesnych budowli. Renowacja wzgórza finansowana była m.in. ze
              składek społecznych. Ofiarodawców upamiętniano wmurowując cegiełki
              z ich nazwiskami w mur przy północnym wjeździe na zamek, przy
              którym wzniesiono także Bramę Herbową i ustawiono konny pomnik
              Tadeusza Kościuszki. Przewodniczącym amerykańsko-polskiego
              komitetu odbudowy zamku i katedry na Wawelu był ks. Franciszek
              Ksawery Kurkowski.
            </p>
            <p>
              W latach 1904–1907 Stanisław Wyspiański i Władysław Ekielski
              opracowali plan zabudowy wzgórza, noszący nazwę Akropolis. Ta
              nigdy niezrealizowana idea zakładała umieszczenie na Wawelu m.in.
              siedziby Sejmu i Senatu, Muzeum Narodowego, Akademii Umiejętności
              i kurii biskupiej. Całość miała wzorować się na starożytnej
              architekturze – autorzy założyli wybudowanie np. teatru greckiego
              czy posągu Nike.
            </p>
            <p>
              W tym okresie katedra wzbogaciła się o dwa nowe nagrobki: królowej
              Jadwigi (1902) i symboliczny Władysława Warneńczyka (1906), oba
              autorstwa Antoniego Madeyskiego. Kaplica królowej Zofii została
              ozdobiona w latach 1902–1904 przez Włodzimierza Tetmajera
              dekoracją malarską, przedstawiającą polskich świętych i bohaterów
              narodowych. Natomiast w skarbcu katedralnym malowidła w latach
              1900–1902 wykonał Józef Mehoffer. On też jest autorem witraży w
              oknach transeptu katedry (ukazują one Chrystusa Bolesnego, Maryję
              i geniusze cierpienia), malowideł i witrażu w kaplicy Szafrańców
              oraz witraży w kaplicy Świętokrzyskiej. Swoje projekty witraży do
              katedry, nigdy niezrealizowane, stworzył także Stanisław
              Wyspiański.
            </p>
            <p>
              W dwudziestoleciu międzywojennym, tuż po odzyskaniu
              niepodległości, polskie władze centralne uznały wawelski zamek za
              gmach reprezentacyjny Rzeczypospolitej do użytku Naczelnika
              Państwa, a następnie dla Prezydenta RP.
            </p>
            <p>
              Uchwałą zaś Sejmu Rzeczypospolitej Polskiej z 1921 krakowski
              zespół urbanistyczny na Wawelu stał się jedną z oficjalnych
              rezydencji Prezydenta RP (do dzisiaj zachował się apartament
              Prezydenta RP Ignacego Mościckiego). Do dziś nie istnieje taki akt
              prawny, wydany przez władze niepodległej Rzeczypospolitej (nie
              licząc decyzji stalinowskiej KRN, ustanawiającej na Wawelu
              muzeum), który znosiłby ten zapis.
            </p>
            <p>
              W 1921 na bastionie Władysława IV Wazy stanął pomnik Tadeusza
              Kościuszki dłuta Leonarda Marconiego i Antoniego Popiela.
            </p>
            <p>
              W 1927 r. sprowadzono na Wawel prochy Juliusza Słowackiego i jego
              matki Salomei Becu; w 1935 r. pochowano tu też Józefa
              Piłsudskiego.
            </p>
            <div className="flex flex-wrap justify-center gap-x-8">
              {" "}
              <PhotoView src={"models/wawel/wawel-photo06.webp"}>
                <LazyLoadImage
                  className=""
                  src={"models/wawel/wawel-photo06.webp"}
                  alt="Baranów"
                  title="Widok na wzgórze od strony Wisły w latach 30. XX wieku"
                />
              </PhotoView>
            </div>
            <p>
              W czasie II wojny światowej Wawel był siedzibą generalnego
              gubernatora Hansa Franka. Ukradziono wówczas wiele cennych
              zabytków, które do dziś nie wróciły do Polski. 18 stycznia 1945
              opuszczony przez Niemców Wawel został zabezpieczony przez
              strażaków i jednocześnie żołnierzy AK.
            </p>
            <div className="flex flex-wrap justify-center gap-x-8">
              {" "}
              <PhotoView src={"models/wawel/wawel-photo05.webp"}>
                <LazyLoadImage
                  className=""
                  src={"models/wawel/wawel-photo05.webp"}
                  alt="Baranów"
                  title="Jan Nepomucen Głowacki, Wawel, 1845"
                />
              </PhotoView>
            </div>
            <p>
              W 1978 r. Wawel wraz ze ścisłym Starym Miastem oraz zabytkami
              Kazimierza został wpisany na liście światowego dziedzictwa UNESCO.
            </p>
            <p>W 1992 r. sprowadzono na Wawel urnę z ziemią z Monte Cassino.</p>
            <p>
              W 1993 r. sprowadzono na Wawel zwłoki gen. Władysława Sikorskiego.
            </p>
            <p>
              W 2001 r., na Wawelu znalazła się grudka ziemi z mogiły zbiorowej
              w której pochowany był Cyprian Kamil Norwid, znalazła miejsce w
              Krypcie Wieszczów Narodowych.
            </p>
            <p>
              W lutym 2010 roku w Krypcie Wieszczów Narodowych ustawiono tablicę
              ku pamięci Fryderyka Chopina, w kwietniu w przedsionku krypty pod
              Wieżą Srebrnych Dzwonów pochowano prezydenta Lecha Kaczyńskiego
              wraz z małżonką.
            </p>
            <p>
              Od 1 maja 2015 roku na Baszcie Senatorskiej i Baszcie
              Złodziejskiej na stałe wywieszona jest flaga Polski.
            </p>
            <div className="flex flex-wrap justify-center gap-x-8">
              {" "}
              <PhotoView src={"models/wawel/wawel-photo02.webp"}>
                <LazyLoadImage
                  className=""
                  src={"models/wawel/wawel-photo02.webp"}
                  alt="Baranów"
                  title="Wawel, dziedziniec zewnętrzny"
                />
              </PhotoView>
            </div>
            <p className="opacity-75 m-0">
              Źródło:{" "}
              <a href="https://pl.wikipedia.org/wiki/Wawel" target="_blank">
                wikipedia
              </a>
            </p>
          </article>
        </PhotoProvider>
      )}
    </section>
  );
};

export default WawelHistory;
