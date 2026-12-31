import SectionHeader from "../components/SectionHeader";
import { PhotoProvider, PhotoView } from "react-photo-view";
import { useState } from "react";
import { LazyLoadImage } from "react-lazy-load-image-component";
import PaginationNav from "../components/PaginationNav";

const Apollo13Report = () => {
  const [reportState, setReportState] = useState(
    JSON.parse(localStorage.getItem("sections")),
  );
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = 2;

  return (
    <section id="relacja">
      <SectionHeader
        sectionName="Relacja z budowy"
        sectionState={reportState}
        setSectionState={setReportState}
      />

      {reportState === true && (
        <div className="pt-2 pb-6  ">
          <PhotoProvider
            maskOpacity={0.5}
            maskClassName="backdrop-blur-sm"
            loadingElement={<div className="loader"></div>}
          >
            <PaginationNav
              currentPage={currentPage}
              setCurrentPage={setCurrentPage}
              totalPages={totalPages}
            />
            <article>
              {currentPage === 1 && (
                <>
                  <p>
                    Witam w nowej relacji. Model lądownika, który wykonam jest
                    bardzo szczegółowy, zawiera całe wnętrze i wiele drobnych
                    detali. Długo zastanawiałem się, czy w ogóle podjąć się tej
                    budowy, bo skomplikowanie modelu i ilość drobnicy trochę
                    odstrasza. Model postanowiłem powiększyć, przeskalowując go
                    z 1:48 na 1:33. Po powiększeniu całość będzie liczyć około
                    40 stron z częściami.
                  </p>
                  <p>
                    Prawdopodobnie będę musiał zrobić dwie wersje modelu - jedną
                    "gołą", bez obudowy, z widocznymi wszystkimi elementami,
                    oraz drugą wersję z obudową, w której nie będę już robił
                    elementów wewnętrznych. Ze względu na skomplikowany kształt
                    lądownika raczej ciężko byłoby zrobić zdejmowalną obudowę.
                    Gotowy model ma wyglądać tak:
                  </p>
                  <div className="report-photo-group">
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b14.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b14.webp"
                        alt="gotowy model bez obudowy"
                      />
                    </PhotoView>
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b15.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b15.webp"
                        alt="gotowy model z obudową"
                      />
                    </PhotoView>
                  </div>
                  <p>
                    Arkusze drukuję na drukarce atramentowej Epson L355.
                    Drukarka ma już swoje lata i coraz częściej pojawiają się
                    problemy z przerywaniem czarnego tuszu. Po wielokrotnym
                    czyszczeniu głowicy (musiałem nawet użyć płynu do
                    udrażniania) udało się przywrócić prawidłowe drukowanie. Tak
                    wyglądają pierwsze arkusze:
                  </p>
                  <div className="report-photo-group">
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b01.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b01.webp"
                        alt="pierwszy arkusz"
                      />
                    </PhotoView>
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b02.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b02.webp"
                        alt="drugi arkusz"
                      />
                    </PhotoView>
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b03.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b03.webp"
                        alt="zbliżenie na arkusz"
                      />
                    </PhotoView>
                  </div>
                  <p>
                    Skleiłem pierwszą ściankę lądownika. Na jej przykładzie
                    dobrze widać, jak dużo dają te szczegółowe tekstury. Mimo że
                    jest to płaski element z kilkoma naklejonymi pudełkami, już
                    wygląda na dość skomplikowany. Finalnie i tak wiele z tych
                    detali nie będzie widocznych.
                  </p>
                  <div className="report-photo-group">
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b04.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b04.webp"
                        alt="sklejona ścianka lądownika - widok 1"
                      />
                    </PhotoView>
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b05.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b05.webp"
                        alt="sklejona ścianka lądownika - widok 2"
                      />
                    </PhotoView>
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b06.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b06.webp"
                        alt="sklejona ścianka lądownika - widok 3"
                      />
                    </PhotoView>
                  </div>
                  <p>
                    Ten element stanowi pierwszą połowę kabiny, którą później
                    połączę z drugą.
                  </p>
                  <div className="report-photo-group">
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b07.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b07.webp"
                        alt="pierwsza połowa kabiny - widok 1"
                      />
                    </PhotoView>
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b08.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b08.webp"
                        alt="pierwsza połowa kabiny - widok 2"
                      />
                    </PhotoView>
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b09.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b09.webp"
                        alt="pierwsza połowa kabiny - widok 3"
                      />
                    </PhotoView>
                  </div>
                  <p>Przymierzyłem tylną ściankę, na razie na sucho.</p>
                  <div className="report-photo-group">
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b10.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b10.webp"
                        alt="tylna ścianka lądownika"
                      />
                    </PhotoView>
                  </div>
                  <p>
                    To urządzenie jest jedną z ważniejszych części lądownika -
                    ECS (Environmental Control System), czyli system
                    podtrzymywania życia, który dostarczał tlen do kabiny,
                    regulował ciśnienie, utrzymywał odpowiednią temperaturę itd.
                  </p>
                  <div className="report-photo-group">
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b11.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b11.webp"
                        alt="ECS - system podtrzymywania życia"
                      />
                    </PhotoView>
                  </div>
                  <p>
                    Kolejne elementy, które znajdą się w tej części kabiny. Ten
                    prostokątny element na środku to przenośny system
                    podtrzymywania życia, który astronauci nosili na plecach
                    podczas pobytu na powierzchni Księżyca. Jeden taki plecak
                    będzie zamocowany na ścianie, a drugi będzie leżał na
                    podłodze.
                  </p>
                  <div className="report-photo-group">
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b12.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b12.webp"
                        alt="elementy kabiny - widok 1"
                      />
                    </PhotoView>
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b16.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b16.webp"
                        alt="elementy kabiny - widok 2"
                      />
                    </PhotoView>
                  </div>
                  <div className="report-photo-group">
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b13.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b13.webp"
                        alt="elementy kabiny - widok 3"
                      />
                    </PhotoView>
                  </div>
                  <p>Wkleiłem większość elementów we wnętrzu kabiny.</p>
                  <div className="report-photo-group">
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b17.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b17.webp"
                        alt="wnętrze kabiny - widok 1"
                      />
                    </PhotoView>
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b22.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b22.webp"
                        alt="wnętrze kabiny - widok 2"
                      />
                    </PhotoView>
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b23.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b23.webp"
                        alt="wnętrze kabiny - widok 3"
                      />
                    </PhotoView>
                  </div>
                  <p>
                    Zrobiłem otwierany właz, w który wkleiłem w wystający koniec
                    małą blaszkę. W górnej części, po drugiej stronie,
                    umieściłem magnes, który przytrzymuje właz w pozycji
                    zamkniętej. Niestety, po pierwszym podejściu, gdy
                    przykleiłem właz, okazało się, że zahacza on o krawędź ECS
                    (po lewej) i nie ma go jak otwierać. Próbowałem tę krawędź
                    trochę spiłować, ale niewiele to dało. Oderwałem więc cały
                    ten element i wykonałem go od nowa, poprawiając jego
                    kształt. Właz również zrobiłem nowy, pomniejszając wcześniej
                    odrobinę jego średnicę. Teraz właz otwiera się bez problemu,
                    chociaż nadal jest na styk.
                  </p>
                  <div className="report-photo-group">
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b18.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b18.webp"
                        alt="otwierany właz - widok 1"
                      />
                    </PhotoView>
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b19.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b19.webp"
                        alt="otwierany właz - widok 2"
                      />
                    </PhotoView>
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b20.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b20.webp"
                        alt="otwierany właz - widok 3"
                      />
                    </PhotoView>
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b21.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b21.webp"
                        alt="otwierany właz - widok 4"
                      />
                    </PhotoView>
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b24.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b24.webp"
                        alt="otwierany właz - widok 5"
                      />
                    </PhotoView>
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b25.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b25.webp"
                        alt="wnętrze kabiny z tylną ścianką"
                      />
                    </PhotoView>
                  </div>
                  <p>
                    Wkleiłem w kabinie siatkę wykonaną z kawałka białego tiulu,
                    która osłania część urządzeń. Nie jestem do końca zadowolony
                    z efektu, bo niewiele przez nią widać. Powinna też być
                    drobniejsza. Oczka mają około 1mm.
                  </p>
                  <div className="report-photo-group">
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b26.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b26.webp"
                        alt="siatka we wnętrzu kabiny - widok 1"
                      />
                    </PhotoView>
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b27.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b27.webp"
                        alt="siatka we wnętrzu kabiny - widok 2"
                      />
                    </PhotoView>
                  </div>
                  <p>Tak siatki wyglądały w rzeczywistości.</p>
                  <div className="report-photo-group">
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b32.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b32.webp"
                        alt="siatki w rzeczywistości"
                      />
                    </PhotoView>
                  </div>
                  <p>Teraz mogłem już przykleić tylną ściankę.</p>
                  <div className="report-photo-group">
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b30.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b30.webp"
                        alt="tylna ścianka kabiny"
                      />
                    </PhotoView>
                  </div>
                  <p>I tak prezentuje się całość:</p>
                  <div className="report-photo-group">
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b31.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b31.webp"
                        alt="całość - widok 1"
                      />
                    </PhotoView>
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b28.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b28.webp"
                        alt="całość - widok 2"
                      />
                    </PhotoView>
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b29.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b29.webp"
                        alt="całość - widok 3"
                      />
                    </PhotoView>
                  </div>
                  <p>
                    Dodałem w kabinie przewody z białego kabelka. Nie jestem do
                    końca pewien, czy dobrze wszystkie umiejscowiłem, ponieważ
                    na zdjęciach różnie wyglądają, lub nie są w ogóle
                    podłączone.
                  </p>
                  <div className="report-photo-group">
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b33.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b33.webp"
                        alt="przewody w kabinie"
                      />
                    </PhotoView>
                  </div>
                  <p>
                    Jeden z przewodów łączy się z kwadratowym elementem,
                    potocznie nazywanym "mailbox". Był to prowizoryczny adapter
                    do pochłaniacza CO₂. Gdy pojawił się problem z rosnącym
                    poziomem CO₂, astronauci musieli skonstruować go w kosmosie
                    z dostępnych materiałów, takich jak plastikowe torebki,
                    okładki z instrukcji lotu czy szarej taśmy klejącej.
                  </p>
                  <div className="report-photo-group">
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b34.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b34.webp"
                        alt="adapter mailbox"
                      />
                    </PhotoView>
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b35.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b35.webp"
                        alt="adapter mailbox - widok 2"
                      />
                    </PhotoView>
                  </div>
                  <p>
                    Skleiłem silnik jaki będzie pod kabiną. Jego prostokątną
                    część musiałem trochę pomniejszyć bo okazało się, że nie dam
                    rady go zmieścić. Silnik wsuwa się w ten element w kształcie
                    walca w środku kabiny.
                  </p>
                  <div className="report-photo-group">
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b36.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b36.webp"
                        alt="silnik pod kabiną"
                      />
                    </PhotoView>
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b37.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b37.webp"
                        alt="silnik pod kabiną - widok 2"
                      />
                    </PhotoView>
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b38.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b38.webp"
                        alt="silnik pod kabiną - widok 3"
                      />
                    </PhotoView>
                  </div>
                  <p>
                    Przykleiłem uchwyty na zbiorniki, które będą wokół kabiny.
                    Wokół włazu wkleiłem takie "żebra", których i tak nie będzie
                    za bardzo widać, bo będą zabudowane.
                  </p>
                  <div className="report-photo-group">
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b39.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b39.webp"
                        alt="uchwyty na zbiorniki i żebra wokół włazu"
                      />
                    </PhotoView>
                  </div>
                  <p>
                    Zbiorniki, które miałem teraz wykonać, posiadały bardzo
                    grube obrysy. Źle to wyglądało i ciężko byłoby je
                    wyretuszować. Postanowiłem więc przerobić te elementy w
                    Photoshopie, usuwając z nich obrysy.
                  </p>
                  <div className="report-photo-group">
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b40.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b40.webp"
                        alt="zbiorniki bez obrysów"
                      />
                    </PhotoView>
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b41.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b41.webp"
                        alt="zbiorniki bez obrysów - widok 2"
                      />
                    </PhotoView>
                  </div>
                  <p>Po sklejeniu tak się teraz prezentują.</p>
                  <div className="report-photo-group">
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b42.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b42.webp"
                        alt="sklejone zbiorniki"
                      />
                    </PhotoView>
                  </div>
                  <p>
                    Następnie wkleiłem je na swoje miejsce. Te podłużne, krótsze
                    zbiorniki okazały się jednak za długie i musiałem je rozciąć
                    i skrócić środkowy segment o około 3mm.
                  </p>
                  <div className="report-photo-group">
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b46.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b46.webp"
                        alt="zbiorniki na swoim miejscu"
                      />
                    </PhotoView>
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b47.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b47.webp"
                        alt="zbiorniki na swoim miejscu - widok 2"
                      />
                    </PhotoView>
                  </div>
                  <p>
                    Zabudowałem tunel prowadzący do włazu. Można z niego wysunąć
                    środkową część i wtedy widać te "żebra" we wnętrzu.
                  </p>
                  <div className="report-photo-group">
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b49.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b49.webp"
                        alt="tunel prowadzący do włazu"
                      />
                    </PhotoView>
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b48.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b48.webp"
                        alt="tunel prowadzący do włazu - widok 2"
                      />
                    </PhotoView>
                  </div>
                  <p>Skleiłem też kilka kolejnych, większych zbiorników.</p>
                  <div className="report-photo-group">
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b43.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b43.webp"
                        alt="większe zbiorniki"
                      />
                    </PhotoView>
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b44.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b44.webp"
                        alt="większe zbiorniki - widok 2"
                      />
                    </PhotoView>
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b45.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b45.webp"
                        alt="większe zbiorniki - widok 3"
                      />
                    </PhotoView>
                  </div>
                  <p>
                    Następnie wkleiłem te duże zbiorniki i kilka innych
                    elementów konstrukcyjnych.
                  </p>
                  <div className="report-photo-group">
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b56.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b56.webp"
                        alt="duże zbiorniki i elementy konstrukcyjne"
                      />
                    </PhotoView>
                  </div>
                  <p>
                    Do nich będzie przymocowany tak zwany Aft Equipment Bay,
                    który zawierał wiele różnego rodzaju urządzeń, takich jak
                    systemy łączności, telemetrii czy sterowania zasilaniem.
                    Urządzenia miały formę prostokątnych modułów.
                  </p>
                  <div className="report-photo-group">
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b51.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b51.webp"
                        alt="prostokątne moduły Aft Equipment Bay"
                      />
                    </PhotoView>
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b52.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b52.webp"
                        alt="prostokątne moduły Aft Equipment Bay - widok 2"
                      />
                    </PhotoView>
                  </div>
                  <p>Tak ten element prezentuje się po sklejeniu.</p>
                  <div className="report-photo-group">
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b53.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b53.webp"
                        alt="sklejony Aft Equipment Bay"
                      />
                    </PhotoView>
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b54.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b54.webp"
                        alt="sklejony Aft Equipment Bay - widok 2"
                      />
                    </PhotoView>
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b55.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b55.webp"
                        alt="sklejony Aft Equipment Bay - widok 3"
                      />
                    </PhotoView>
                  </div>
                  <p>
                    Następnie połączyłem wszystko w całość. Myślałem, że będzie
                    z tym więcej problemów, ale części są dobrze zaprojektowane
                    i poza lekkim zeszlifowaniem kilku miejsc udało się je bez
                    większych problemów spasować.
                  </p>
                  <div className="report-photo-group">
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b58.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b58.webp"
                        alt="połączone elementy konstrukcji"
                      />
                    </PhotoView>
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b59.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b59.webp"
                        alt="połączone elementy konstrukcji - widok 2"
                      />
                    </PhotoView>
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b60.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b60.webp"
                        alt="połączone elementy konstrukcji - widok 3"
                      />
                    </PhotoView>
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b61.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b61.webp"
                        alt="połączone elementy konstrukcji - widok 4"
                      />
                    </PhotoView>
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b63.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b63.webp"
                        alt="połączone elementy konstrukcji - widok 5"
                      />
                    </PhotoView>
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b64.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b64.webp"
                        alt="połączone elementy konstrukcji - widok 6"
                      />
                    </PhotoView>
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b65.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b65.webp"
                        alt="połączone elementy konstrukcji - widok 7"
                      />
                    </PhotoView>
                  </div>
                </>
              )}
              {currentPage === 2 && (
                <>
                  <p>
                    Zabrałem się za budowę drugiej połowy kabiny. Wpadłem na
                    pomysł, żeby zrobić podświetlany kokpit. Plan jest taki, aby
                    podświetlić główny panel sterowania i kilka paneli bocznych
                    (zaznaczonych na żółto). Oprócz tego na górze znajdą się
                    dwie lampki oświetlające całą kabinę. Pomarańczowe linie
                    oznaczają miejsca, w których poprowadzę przewody. W podłodze
                    umieszczę płaski akumulator (zaznaczony na niebiesko) i
                    prawdopodobnie również włącznik. Podłoga będzie zdejmowana.
                  </p>
                  <div className="report-photo-group">
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b71.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b71.webp"
                        alt="plan podświetlenia kokpitu i rozmieszczenie elementów"
                      />
                    </PhotoView>
                  </div>
                  <p>
                    Podświetlenie wykonam w podobny sposób jak w przypadku
                    podświetlanego napisu w modelu świątyni Wang. Diody
                    umieszczę za wydrukowanym elementem, który będzie
                    odpowiednio maskował i przepuszczał światło.
                  </p>
                  <div className="report-photo-group">
                    <PhotoView src="https://www.modelcraft.pl/models/wang/build/full-res/wang-b210.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/wang/build/thumb/wang-thumb-b210.webp"
                        alt="podświetlany napis w modelu świątyni Wang"
                      />
                    </PhotoView>
                  </div>
                  <p>
                    Główny panel sterowania jest niesamowicie szczegółowo
                    zaprojektowany. Po powiększeniu widać dokładnie wszystkie
                    przełączniki i napisy. W modelu oczywiście nie będzie widać
                    tych detali, ponieważ cały element ma zaledwie 3 cm
                    szerokości.
                  </p>
                  <div className="report-photo-group">
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b68.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b68.webp"
                        alt="szczegółowy projekt głównego panelu sterowania"
                      />
                    </PhotoView>
                  </div>
                  <p>
                    Na tej podstawie wykonałem element maskujący światło, z
                    odpowiednio zamalowanymi miejscami.
                  </p>
                  <div className="report-photo-group">
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b69.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b69.webp"
                        alt="element maskujący światło z zamalowanymi miejscami"
                      />
                    </PhotoView>
                  </div>
                  <p>
                    Wygląd i kolorystykę oświetlenia wzorowałem na ujęciach z
                    filmu "Apollo 13" i serialu "From the Earth to the Moon".
                  </p>
                  <div className="report-photo-group">
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b66.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b66.webp"
                        alt="inspiracja kolorystyką oświetlenia kokpitu - widok 1"
                      />
                    </PhotoView>
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b67.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b67.webp"
                        alt="inspiracja kolorystyką oświetlenia kokpitu - widok 2"
                      />
                    </PhotoView>
                  </div>
                  <p>
                    Po podświetleniu widać, że czarny tusz skutecznie blokuje
                    światło.
                  </p>
                  <div className="report-photo-group">
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b70.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b70.webp"
                        alt="próba podświetlenia elementu maskującego światło"
                      />
                    </PhotoView>
                  </div>
                  <p>
                    Oczywiście efekt nie będzie taki mocny, bo na to nakleję
                    jeszcze drugą warstwę, z właściwym panelem sterowania. Po
                    wielu testach doszedłem do wniosku, że do maskowania światła
                    najlepiej nadaje się błyszczący papier fotograficzny.
                    Najlepiej sprawdza się droższy, wodoodporny, ponieważ ma
                    inną strukturę. Tańsze odpowiedniki z papierowym tyłem
                    gorzej przepuszczają światło. Wierzchnią warstwę
                    wydrukowałem na matowym papierze fotograficznym. Ten papier
                    daje trochę lepszą ostrość, ale średnio nadaje się do
                    modelarstwa, bo nadruk można łatwo zdrapać. Zabezpieczyłem
                    go, zamalowując cienką warstwą wikolu.
                  </p>
                  <div className="report-photo-group">
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b72.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b72.webp"
                        alt="wydrukowany panel sterowania zabezpieczony wikolem"
                      />
                    </PhotoView>
                  </div>
                  <p>
                    Główny panel podświetlę pięcioma diodami SMD 3528, które
                    połączyłem równolegle cienkim drutem nawojowym 0,2 mm.
                    Dodałem między nie folię aluminiową dla lepszego odbijania
                    światła, ale w sumie nie wiem czy to coś daje.
                  </p>
                  <div className="report-photo-group">
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b73.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b73.webp"
                        alt="pięć diod SMD przygotowanych do podświetlenia panelu"
                      />
                    </PhotoView>
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b74.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b74.webp"
                        alt="diody połączone równolegle z folią aluminiową"
                      />
                    </PhotoView>
                  </div>
                  <p>
                    Następnie zamknąłem całość w szczelnym pudełku. Diody
                    znajdują się w odległości około 5 mm od podświetlanego
                    kartonu.
                  </p>
                  <div className="report-photo-group">
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b76.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b76.webp"
                        alt="diody zamknięte w pudełku około 5 mm od kartonu"
                      />
                    </PhotoView>
                  </div>
                  <p>
                    Oczywiście światło i tak przebija się każdą najmniejszą
                    szczeliną, więc zamalowałem tył kilkoma warstwami czarnej
                    farby.
                  </p>
                  <div className="report-photo-group">
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b77.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b77.webp"
                        alt="tył obudowy podświetlenia pokryty czarną farbą"
                      />
                    </PhotoView>
                  </div>
                  <p>I tak prezentuje się gotowe podświetlenie.</p>
                  <div className="report-photo-group">
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b78.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b78.webp"
                        alt="gotowe podświetlenie głównego panelu sterowania"
                      />
                    </PhotoView>
                  </div>
                  <p>Następnie wkleiłem panel sterowania na swoje miejsce.</p>
                  <div className="report-photo-group">
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b79.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b79.webp"
                        alt="panel sterowania wklejony na swoje miejsce - widok 1"
                      />
                    </PhotoView>
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b80.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b80.webp"
                        alt="panel sterowania wklejony na swoje miejsce - widok 2"
                      />
                    </PhotoView>
                  </div>
                  <p>
                    W podobny sposób wykonałem dwa mniejsze panele, umieszczając
                    w każdym po jednej diodzie SMD.
                  </p>
                  <div className="report-photo-group">
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b81.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b81.webp"
                        alt="wykonanie mniejszych paneli z diodami SMD - widok 1"
                      />
                    </PhotoView>
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b82.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b82.webp"
                        alt="wykonanie mniejszych paneli z diodami SMD - widok 2"
                      />
                    </PhotoView>
                  </div>
                  <p>
                    Dodałem do nich pozostałe detale. Żółte uchwyty wykonałem z
                    drutu cynowego 1 mm.
                  </p>
                  <div className="report-photo-group">
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b83.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b83.webp"
                        alt="mniejsze panele z dodanymi detalami - widok 1"
                      />
                    </PhotoView>
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b84.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b84.webp"
                        alt="mniejsze panele z dodanymi detalami - widok 2"
                      />
                    </PhotoView>
                  </div>
                  <p>
                    Wkleiłem je na swoje miejsce i tak na ten moment prezentuje
                    się całość.
                  </p>
                  <div className="report-photo-group">
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b85.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b85.webp"
                        alt="kokpit z wklejonymi panelami sterowania"
                      />
                    </PhotoView>
                  </div>
                  <p>
                    Pod panelem sterowania zamontowałem otwierany właz. Trzyma
                    się na zawiasach wykonanych z dwóch pasków folii. Dodałem do
                    niego trochę wypukłych detali, żeby nie był całkowicie
                    płaski, jak w projekcie.
                  </p>
                  <div className="report-photo-group">
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b86.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b86.webp"
                        alt="otwierany właz z dodanymi wypukłymi detalami - widok 1"
                      />
                    </PhotoView>
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b87.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b87.webp"
                        alt="otwierany właz z dodanymi wypukłymi detalami - widok 2"
                      />
                    </PhotoView>
                  </div>
                  <p>
                    Przez ten właz astronauci wychodzili na powierzchnię
                    Księżyca. Nie było to zbyt wygodne, ponieważ astronauta
                    musiał przejść na czworakach tyłem, by następnie móc zejść
                    po drabince.
                  </p>
                  <div className="report-photo-group">
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b89.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b89.webp"
                        alt="właz, przez który astronauci wychodzili na powierzchnię Księżyca"
                      />
                    </PhotoView>
                  </div>
                  <p>
                    Wkleiłem okienka z folii 0.2 mm i przygotowałem kilka
                    kolejnych detali. Drążki do sterowania wykonałem z balsy.
                  </p>
                  <div className="report-photo-group">
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b88.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b88.webp"
                        alt="okienka i detale kokpitu - widok 1"
                      />
                    </PhotoView>
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b90.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b90.webp"
                        alt="okienka i detale kokpitu - widok 2"
                      />
                    </PhotoView>
                  </div>
                  <p>
                    Następnie wkleiłem wszystko na swoje miejsce i tak
                    prezentuje się całość.
                  </p>
                  <div className="report-photo-group">
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b91.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b91.webp"
                        alt="gotowy kokpit z wklejonymi detalami - widok 1"
                      />
                    </PhotoView>
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b93.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b93.webp"
                        alt="gotowy kokpit z wklejonymi detalami - widok 2"
                      />
                    </PhotoView>
                  </div>
                  <p>
                    Co ciekawe, astronauci nie mieli w kabinie foteli i
                    sterowali lądownikiem na stojąco. Aby zachować stabilność,
                    byli przypięci na wysokości bioder elastycznymi linkami,
                    które dociskały ich do podłogi. Dodatkowo korzystali z
                    rzepów umieszczonych na podłodze i podeszwach butów oraz
                    podłokietników, które mogli odpowiednio pod siebie ustawić
                    (te jasnobeżowe kostki).
                  </p>
                  <div className="report-photo-group">
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b92.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b92.webp"
                        alt="wnętrze lądownika z podłokietnikami dla stojących astronautów"
                      />
                    </PhotoView>
                  </div>
                  <p>
                    Zabrałem się za wykonanie bocznych ścianek. Dobudowałem
                    wnękę pod podłogą, w której ukryję przełączniki i
                    akumulator.
                  </p>
                  <div className="report-photo-group">
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b94.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b94.webp"
                        alt="boczne ścianki i wnęka pod podłogą - widok 1"
                      />
                    </PhotoView>
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b95.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b95.webp"
                        alt="boczne ścianki i wnęka pod podłogą - widok 2"
                      />
                    </PhotoView>
                  </div>
                  <p>
                    Zrobiłem kolejne podświetlane panele. Umieściłem w każdym po
                    dwie diody.
                  </p>
                  <div className="report-photo-group">
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b96.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b96.webp"
                        alt="podświetlany panel z dwiema diodami - widok 1"
                      />
                    </PhotoView>
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b97.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b97.webp"
                        alt="podświetlany panel z dwiema diodami - widok 2"
                      />
                    </PhotoView>
                  </div>
                  <p>
                    Przykleiłem je wraz z kolejnymi elementami na bocznej
                    ściance.
                  </p>
                  <div className="report-photo-group">
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b98.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b98.webp"
                        alt="podświetlane panele i elementy przyklejone na bocznej ściance - widok 1"
                      />
                    </PhotoView>
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b99.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b99.webp"
                        alt="podświetlane panele i elementy przyklejone na bocznej ściance - widok 2"
                      />
                    </PhotoView>
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b100.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b100.webp"
                        alt="podświetlane panele i elementy przyklejone na bocznej ściance - widok 3"
                      />
                    </PhotoView>
                  </div>
                  <p>
                    Podobnie wygląda druga strona. Żółte uchwyty zrobiłem z
                    drutu 1mm.
                  </p>
                  <div className="report-photo-group">
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b101.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b101.webp"
                        alt="druga strona lądownika z żółtymi uchwytami z drutu 1 mm"
                      />
                    </PhotoView>
                  </div>
                  <p>Na górze wkleiłem taką oto osłonę.</p>
                  <div className="report-photo-group">
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b102.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b102.webp"
                        alt="osłona wklejona na górze lądownika - widok 1"
                      />
                    </PhotoView>
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b103.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b103.webp"
                        alt="osłona wklejona na górze lądownika - widok 2"
                      />
                    </PhotoView>
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b104.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b104.webp"
                        alt="osłona wklejona na górze lądownika - widok 3"
                      />
                    </PhotoView>
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b105.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b105.webp"
                        alt="osłona wklejona na górze lądownika - widok 4"
                      />
                    </PhotoView>
                  </div>
                  <p>
                    Na głównym panelu sterowania jedna para drążków była płaska,
                    więc postanowiłem je dorobić.
                  </p>
                  <div className="report-photo-group">
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b106.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b106.webp"
                        alt="dorobione drążki na głównym panelu sterowania - widok 1"
                      />
                    </PhotoView>
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b107.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b107.webp"
                        alt="dorobione drążki na głównym panelu sterowania - widok 2"
                      />
                    </PhotoView>
                  </div>
                  <p>
                    W górnej części kabiny zawieszony będzie taki oto
                    peryskop/teleskop. Przed nim zamontowany będzie żółty
                    uchwyt.
                  </p>
                  <div className="report-photo-group">
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b108.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b108.webp"
                        alt="peryskop i żółty uchwyt w górnej części kabiny - widok 1"
                      />
                    </PhotoView>
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b109.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b109.webp"
                        alt="peryskop i żółty uchwyt w górnej części kabiny - widok 2"
                      />
                    </PhotoView>
                  </div>
                  <p>
                    Uchwyt wraz z dodatkową siatką wkleiłem na swoje miejsce.
                    Zamontowałem też dwie białe diody SMD 1208, które będą
                    oświetlać całą kabinę.
                  </p>
                  <div className="report-photo-group">
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b110.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b110.webp"
                        alt="uchwyt, siatka i diody oświetlające kabinę - widok 1"
                      />
                    </PhotoView>
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b111.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b111.webp"
                        alt="uchwyt, siatka i diody oświetlające kabinę - widok 2"
                      />
                    </PhotoView>
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b112.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b112.webp"
                        alt="uchwyt, siatka i diody oświetlające kabinę - widok 3"
                      />
                    </PhotoView>
                  </div>
                  <p>
                    Teleskopu jeszcze nie przyklejam, a jedynie wetknąłem go w
                    siatkę. Za siatką otwór na teleskop jest o wiele za duży.
                    Zobaczę, jak będzie pasował przy okazji przyklejania
                    zewnętrznych elementów.
                  </p>
                  <div className="report-photo-group">
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b113.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b113.webp"
                        alt="teleskop wetknięty w siatkę - widok 1"
                      />
                    </PhotoView>
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b114.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b114.webp"
                        alt="teleskop wetknięty w siatkę - widok 2"
                      />
                    </PhotoView>
                  </div>
                  <p>
                    Uchwyt wykonałem z drutu na podstawie szablonu. Byłem
                    zadowolony z efektu, dopóki nie zacząłem porównywać wyglądu
                    z rzeczywistością, bo jednak to "ucho" pośrodku powinno być
                    dużo większe.
                  </p>
                  <div className="report-photo-group">
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b115.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b115.webp"
                        alt="uchwyt wykonany z drutu na podstawie szablonu"
                      />
                    </PhotoView>
                  </div>
                  <p>
                    Teraz czeka mnie połączenie bocznych ścianek z przednią
                    ścianą kabiny. Zrobiłem więc kilka porządnych zdjęć, bo to
                    ostatni moment, kiedy można łatwo zobaczyć od środka dwie
                    połączone ze sobą połówki.
                  </p>
                  <div className="report-photo-group">
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b116.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b116.webp"
                        alt="wnętrze kabiny z połączonymi połówkami - widok 1"
                      />
                    </PhotoView>
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b117.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b117.webp"
                        alt="wnętrze kabiny z połączonymi połówkami - widok 2"
                      />
                    </PhotoView>
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b118.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b118.webp"
                        alt="wnętrze kabiny z połączonymi połówkami - widok 3"
                      />
                    </PhotoView>
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b119.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b119.webp"
                        alt="wnętrze kabiny z połączonymi połówkami - widok 4"
                      />
                    </PhotoView>
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b120.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b120.webp"
                        alt="wnętrze kabiny z połączonymi połówkami - widok 5"
                      />
                    </PhotoView>
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b121.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b121.webp"
                        alt="wnętrze kabiny z połączonymi połówkami - widok 6"
                      />
                    </PhotoView>
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b122.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b122.webp"
                        alt="wnętrze kabiny z połączonymi połówkami - widok 7"
                      />
                    </PhotoView>
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b123.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b123.webp"
                        alt="wnętrze kabiny z połączonymi połówkami - widok 8"
                      />
                    </PhotoView>
                  </div>
                  <p>
                    Tak prezentuje się oświetlenie kabiny. Użyłem białych diod o
                    zimnej barwie światła.
                  </p>
                  <div className="report-photo-group">
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b124.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b124.webp"
                        alt="oświetlenie kabiny zimnym białym światłem - widok 1"
                      />
                    </PhotoView>
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b125.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b125.webp"
                        alt="oświetlenie kabiny zimnym białym światłem - widok 2"
                      />
                    </PhotoView>
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b126.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b126.webp"
                        alt="oświetlenie kabiny zimnym białym światłem - widok 3"
                      />
                    </PhotoView>
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b127.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b127.webp"
                        alt="oświetlenie kabiny zimnym białym światłem - widok 4"
                      />
                    </PhotoView>
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b128.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b128.webp"
                        alt="oświetlenie kabiny zimnym białym światłem - widok 5"
                      />
                    </PhotoView>
                  </div>
                  <p>
                    Tak wyglądają podświetlane panele. W rzeczywistości słabiej
                    je widać, a przy włączonych górnych światłach to już w
                    ogóle. Zdjęcia zrobiłem z długim czasem naświetlania.
                  </p>
                  <div className="report-photo-group">
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b129.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b129.webp"
                        alt="podświetlane panele sfotografowane z długim czasem naświetlania - widok 1"
                      />
                    </PhotoView>
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b130.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b130.webp"
                        alt="podświetlane panele sfotografowane z długim czasem naświetlania - widok 2"
                      />
                    </PhotoView>
                  </div>
                  <p>
                    Zabrałem się za podłączanie elektroniki. Oto elementy, które
                    będę musiał zmieścić we wnęce pod podłogą kabiny:
                    akumulator, potencjometr, włącznik, kilka rezystorów,
                    tranzystor i dwa złącza.
                  </p>
                  <div className="report-photo-group">
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b132.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b132.webp"
                        alt="elementy elektroniki do umieszczenia we wnęce pod podłogą kabiny"
                      />
                    </PhotoView>
                  </div>
                  <p>
                    Postanowiłem dodać regulację jasności diod, które oświetlają
                    kabinę. Kupiłem do tego celu płaski potencjometr obrotowy,
                    ponieważ zwykłego potencjometru nie miałbym gdzie zmieścić.
                  </p>
                  <div className="report-photo-group">
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b131.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b131.webp"
                        alt="płaski potencjometr obrotowy do regulacji jasności oświetlenia kabiny"
                      />
                    </PhotoView>
                  </div>
                  <p>
                    Włącznik i potencjometr przymocowałem do kawałka tektury.
                  </p>
                  <div className="report-photo-group">
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b133.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b133.webp"
                        alt="włącznik i potencjometr przymocowane do kawałka tektury - widok 1"
                      />
                    </PhotoView>
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b134.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b134.webp"
                        alt="włącznik i potencjometr przymocowane do kawałka tektury - widok 2"
                      />
                    </PhotoView>
                  </div>
                  <p>
                    Wyciąłem niewielką przerwę, w której umieszczę sterowanie.
                  </p>
                  <div className="report-photo-group">
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b135.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b135.webp"
                        alt="niewielka przerwa na sterowanie"
                      />
                    </PhotoView>
                  </div>
                  <p>
                    Podłączyłem pozostałe elementy. Musiałem się sporo
                    nakombinować, żeby to wszystko pomieścić, ale ostatecznie
                    się udało. Na rogach dodałem magnesy, na których będzie
                    trzymać się pokrywa.
                  </p>
                  <div className="report-photo-group">
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b136.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b136.webp"
                        alt="podłączone elementy elektroniki i magnesy do mocowania pokrywy - widok 1"
                      />
                    </PhotoView>
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b137.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b137.webp"
                        alt="podłączone elementy elektroniki i magnesy do mocowania pokrywy - widok 2"
                      />
                    </PhotoView>
                  </div>
                  <p>
                    Z lewej strony umieściłem dwa wystające piny, przez które
                    można naładować akumulator. Wykorzystuję do tego prosty
                    moduł ładowania, który można podłączyć pod USB.
                  </p>
                  <div className="report-photo-group">
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b138.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b138.webp"
                        alt="piny do ładowania akumulatora i moduł ładowania USB - widok 1"
                      />
                    </PhotoView>
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b139.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b139.webp"
                        alt="piny do ładowania akumulatora i moduł ładowania USB - widok 2"
                      />
                    </PhotoView>
                  </div>
                  <p>
                    Z prawej strony umieściłem gniazdo, do którego można
                    podłączyć zewnętrzne zasilanie.
                  </p>
                  <div className="report-photo-group">
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b140.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b140.webp"
                        alt="gniazdo zewnętrznego zasilania po prawej stronie"
                      />
                    </PhotoView>
                  </div>
                  <p>
                    Trochę przeliczyłem się z grubością akumulatora i jednak
                    wystaje o jakieś pół milimetra. Nie mogę go osadzić niżej,
                    bo dociskał by wtedy pokrętło potencjometru. Po prostu
                    dorobię nową pokrywę, cieńszą w tym miejscu.
                  </p>
                  <div className="report-photo-group">
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b141.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b141.webp"
                        alt="akumulator wystający ponad wnękę o około pół milimetra"
                      />
                    </PhotoView>
                  </div>
                  <p>
                    Dzięki regulacji mogę teraz przygaszać oświetlenie kabiny i
                    wtedy o wiele lepiej widać podświetlane panele sterowania.
                  </p>
                  <div className="report-photo-group">
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b142.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b142.webp"
                        alt="przygaszone oświetlenie kabiny i podświetlane panele sterowania - widok 1"
                      />
                    </PhotoView>
                    <PhotoView src="https://www.modelcraft.pl/models/apollo13/build/full-res/apollo13-b143.webp">
                      <LazyLoadImage
                        className="report-photo"
                        src="https://www.modelcraft.pl/models/apollo13/build/thumb/apollo13-thumb-b143.webp"
                        alt="przygaszone oświetlenie kabiny i podświetlane panele sterowania - widok 2"
                      />
                    </PhotoView>
                  </div>
                  <p>Ciąg dalszy relacji wkrótce...</p>
                </>
              )}
            </article>
            <PaginationNav
              currentPage={currentPage}
              setCurrentPage={setCurrentPage}
              totalPages={totalPages}
            />
          </PhotoProvider>
        </div>
      )}
    </section>
  );
};

export default Apollo13Report;
