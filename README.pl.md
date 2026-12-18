# ZICALA — rumuńskie przysłowia

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Wersja:** 2.3.3 · **Ostatnia aktualizacja:** 22 listopada 2026

**Status:** stabilna · **Offline:** pełny (bez żądań sieciowych)

Języki interfejsu: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Zbiór 550 rumuńskich przysłów i powiedzeń w jednym pliku HTML: przysłowie dnia, losowanie, wyszukiwanie, ulubione oraz komentarze SWOT / TOWS.

**Na żywo:** https://chiuta.github.io/Zicala/

![Zrzut ekranu](screenshot.en.png)

## Czym jest

ZICALA to aplikacja działająca offline („bez granic”, trade-free): bez konta, bez śledzenia, bez połączeń sieciowych. Przysłowia są pogrupowane w 13 kategorii (11 tematycznych, „Ze zbioru Hințescu (wybór)” i „Inne zbiory internetowe (wybór)”).

## Funkcje

- **Gra dnia (2.0.0):** gra w dopasowywanie i generowana krzyżówka tworzone codziennie z 550 przysłów; **pokrewieństwa** (ta sama myśl w pozostałych 7 językach oraz pokrewne przysłowia znalezione automatycznie na podstawie tłumaczeń, oznaczone jako interpretacja redakcyjna); karty do wydruku; opcjonalne lokalne codzienne powiadomienie.
- Przysłowie dnia: wybierane deterministycznie na podstawie lokalnej daty; w cyklu 550 dni żadne się nie powtarza.
- „Losowanie”: przechodzi przez wszystkie przysłowia w losowej kolejności (tasowanie Fishera–Yatesa), bez powtórzeń do zakończenia rund; przycisk „Kopiuj”.
- **Wyszukiwanie według tematu (2.1.0):** pole wyszukiwania dopasowuje także *nazwę tematu* (po rumuńsku i w języku interfejsu) dla 11 kategorii tematycznych: wpisanie „patience”, „family” lub „răbdare” wyświetla przysłowia z tego tematu oraz te zawierające to słowo. Lista kategorii i panel „Pokrewieństwa” (ta sama myśl w pozostałych 7 językach) już istniały.
- **Wyszukiwanie według zbioru (2.2.0):** pole dopasowuje także nazwy dwóch zbiorów źródłowych: wpisanie „hintescu” wyświetla dokładnie wybór ze zbioru Hințescu, a „culegeri online” (lub „collection” po angielsku) wybór „Inne zbiory internetowe”. Podpowiedź wyszukiwania brzmi teraz „słowo, temat lub zbiór”.
- Wyszukiwanie słów (muszą wystąpić wszystkie słowa), niewrażliwe na znaki diakrytyczne i wielkość liter: „tacerea” znajduje „Tăcerea”.
- Filtrowanie według kategorii i ulubionych; lista wyświetlana stopniowo (60 wierszy, „Pokaż więcej”).
- Ulubione (★) i własne przysłowia (dodawanie/usuwanie), zapisywane lokalnie.
- Eksport ulubionych i dodanych przysłów do pliku tekstowego oraz import tego samego pliku (dodaje, nie zastępuje).
- „Kopiuj” przy każdym przysłowiu na liście; rozmiar tekstu A− / A+ (4 kroki, zapamiętywany lokalnie); skróty klawiszowe: `/` dla wyszukiwania, `R` dla „Losowania” (nie działają podczas pisania w polu).
- Drukowanie: „Drukuj listę” (lub Ctrl/Cmd+P) drukuje całą aktualnie przefiltrowaną listę (na przykład tylko ulubione), czarno-biało, bez przycisków.
- Dla każdego przysłowia panel „SWOT / TOWS” (interpretacja redakcyjna, patrz niżej).

## Źródła przysłów (opis bibliograficzny)

- **Kategoria Hințescu:** I. C. Hințescu, *Proverbele româniloru*, Sibiu, Editura și tiparulu tipografiei eredei de Closius, 1877, VIII + 210 s. (rekord repozytorium cyfrowego Centralnej Biblioteki Uniwersyteckiej w Klużu, https://dspace.bcucluj.ro/handle/123456789/78917, sprawdzono 27.10.2026). Tekst w aplikacji pochodzi z ro.wikisource.org ze zaktualizowaną pisownią; **nie sprawdzono, którym wydaniem kieruje się ta transkrypcja** (do weryfikacji).
- **Kategoria „Inne zbiory internetowe”:** dokładne źródło każdego przysłowia nie jest odnotowane (źródła ogólne: ppli.ie, digitalpedia.ro, Enciclopedia comunei Șerbănești, proverbesicitate.blogspot.com, adevarul.ro). Nie przypisano żadnego wydania ani autora.
- **Pierwsze 11 kategorii:** podstawowy zbiór z tradycji ustnej; nie przypisano żadnego źródła. Przysłowia ludowe są anonimowe.
- Ten sam opis znajduje się w aplikacji („Źródła, prawa i ostrzeżenie…”, 8 języków).

## Instrukcja użytkownika

1. Otwórz stronę; na górze pojawi się „Przysłowie dnia”.
2. Naciśnij „Losowanie”, aby wylosować przysłowie; „Ulubione” je zapisuje.
3. Wpisz jedno lub więcej słów w polu „Szukaj”; wybierz kategorię lub „Ulubione” z list.
4. Naciśnij „SWOT / TOWS” obok przysłowia, aby otworzyć lub zamknąć komentarz.
5. Wpisz przysłowie w polu „Dodaj własne przysłowie” i naciśnij „Dodaj” (lub Enter); „Usuń” pojawia się tylko przy własnych przysłowiach.
6. „Eksportuj ulubione i dodane” pobiera `zicala-export.txt`; „Importuj (wyeksportowany plik)” wczytuje go ponownie (na przykład w innej przeglądarce).
7. „Kopiuj” kopiuje przysłowie; A− / A+ zmienia rozmiar tekstu; „Drukuj listę” przygotowuje stronę do druku (najpierw wybierz „Ulubione”, aby wydrukować tylko ulubione).

## Prywatność i sieć

- Przechowywanie: `localStorage` (klucze `zicala.zf` dla ulubionych, `zicala.zm` dla dodanych przysłów, `zicala.zs` dla rozmiaru tekstu), jeśli przeglądarka na to pozwala; w przeciwnym razie aplikacja działa, ale nie zachowuje danych i ostrzega o tym. Nie są używane pliki cookie, `sessionStorage` ani IndexedDB.
- Sieć: brak połączeń zewnętrznych. Strona ma politykę CSP (`default-src 'none'`, skrypty wyłącznie według skrótu, bez `'unsafe-inline'` dla skryptów), która blokuje każde zewnętrzne połączenie lub zasób. Nazwy witryn w sekcji „Źródła” to zwykły tekst, a nie łącza.
- Uprawnienia przeglądarki: brak.

## Ograniczenia i ostrzeżenia

- Same przysłowia podane są w oryginalnym języku rumuńskim. Komentarze SWOT / TOWS istnieją we wszystkich 8 językach (przetłumaczono wszystkie 549 analiz); tłumaczenia są automatyczne, **niezweryfikowane przez rodzimych użytkowników języka**, a komentarze dotyczące pieniędzy, zdrowia, bezpieczeństwa dzieci lub alkoholu (oraz kilka o śmierci lub żałobie) **wymagają przeglądu przez specjalistę**; aplikacja nie dodaje żadnych porad.
- **SWOT / TOWS to interpretacje redakcyjne**, wygenerowane przy pomocy sztucznej inteligencji, jako ćwiczenie refleksji. Nie są źródłami paremiologicznymi ani historycznymi; znaczenie, pochodzenie („biblijne”, „łacińskie”) i przypisania mogą być niedokładne. Nie zastępują porady medycznej, prawnej ani finansowej.
- Zbiór nie jest wyczerpujący. Dla kategorii „Inne zbiory internetowe” dokładne źródło każdego przysłowia nie jest odnotowane (źródła ogólne: ppli.ie, digitalpedia.ro, Enciclopedia comunei Șerbănești, proverbesicitate.blogspot.com, adevarul.ro). Kategoria „Hințescu” pochodzi z I. C. Hințescu, *Proverbele românilor* (za pośrednictwem ro.wikisource.org, zaktualizowana pisownia).
- Przysłowia ludowe są anonimowe, z tradycji ustnej; komentarze i układy niektórych współczesnych zbiorów mogą być chronione. W sprawie poprawek lub wycofań: alexio@trom.tf.
- Niektóre stare przysłowia zawierają stereotypy lub przestarzały język; zachowano je jako dokumenty języka, a nie jako zachęty.

## Uruchamianie lokalnie / offline

Pobierz `index.html` i otwórz go w przeglądarce; nie potrzebuje serwera ani internetu.

## Licencja

Ten projekt jest udostępniony na **licencji MIT** (zob. plik `LICENSE`). Teksty przysłów pochodzą ze źródeł opisanych w sekcji o źródłach.

## Historia / Dziennik zmian

Pełny dziennik zmian: [`CHANGELOG.md`](CHANGELOG.md).

### 2.1.0 — 27.10.2026 (poprzednia: v2.0.0)
- Nowość: wyszukiwanie według tematu; opis bibliograficzny zbioru Hințescu w sekcji „Źródła” (8 języków); zaktualizowano tekst zastępczy wyszukiwania.

- 1.2.8 — 23.10.2026: audyt: język interfejsu jest teraz zapisywany pod `zicala.lang` (używał klucza bez prefiksu `lang`, wspólnego dla każdej aplikacji w tym samym źródle `chiuta.github.io`); istniejąca wartość `lang` jest nadal jednorazowo odczytywana jako zapasowa i nie jest usuwana. `zicala.zf`, `zicala.zm` i `zicala.lang` są teraz zadeklarowane w `storageKeys`.
- 1.2.7 — 23.10.2026: fff-kit 1.2.0: klucze przeglądarki mają teraz prefiks `zicala.` (`zf` → `zicala.zf`, `zm` → `zicala.zm`, `zs` → `zicala.zs`); stare są automatycznie migrowane przy uruchomieniu (także po imporcie starej kopii .fff.json), więc ulubione, dodane przysłowia i rozmiar tekstu są zachowane. Pozostały klucz testu dostępności `z` nie jest już zapisywany (i jest usuwany, jeśli istnieje). Słownik rumuński ma teraz także komunikat `edRo` (słowniki są symetryczne we wszystkich 8 językach).
- 1.2.5 — 22.10.2026: fff-kit 1.1.4: cele dotykowe i minimalny rozmiar tekstu; poprawiono cele dotykowe/tekst
- 1.2.4 — 22.10.2026: fff-kit 1.1.2: PBKDF2 600 000 iteracji, ochrona przed clickjackingiem.
- 1.2.3 — 22.10.2026: **poprawka**: przycisk „Kopiuj” podąża teraz za wybranym językiem.
- 1.2.2 — 19.10.2026: wszystkie 549 analiz SWOT / TOWS przetłumaczono na en, fr, it, es, pt, de, hu; notatki nie mówią już, że reszta pozostaje po rumuńsku. Przysłowia pozostają po rumuńsku.

- 1.1.0 — 14.10.2026: Kopia zapasowa i oznaczanie danych (fff-kit).

- 1.0.0 — 12.10.2026: wersja i data ostatniej aktualizacji są wyświetlane w aplikacji (pierwsza numerowana wersja; w karcie informacyjnej pod listą).

Runda 7:
- **Import:** przycisk „Importuj (wyeksportowany plik)” odczytuje `zicala-export.txt` (sekcje `FAVORITE` i `ADĂUGATE DE MINE`) i **dodaje** ulubione (tylko dla przysłów istniejących w zbiorze lub właśnie zaimportowanych) oraz nowe własne przysłowia; niczego nie usuwa, ignoruje duplikaty, przestrzega limitów (8–300 znaków, plik ≤ 200 KB) i pokazuje, ile dodano/pominięto. Wcześniej eksportu nie dało się wczytać z powrotem (nie można było przenosić danych między przeglądarkami). Skrót CSP przeliczony ponownie; axe-core = 0 naruszeń przy 1280 i 360 px.
- Zawartość (przysłowia, SWOT/TOWS) nie została zmieniona.

Runda 6:
- Nowość: „Kopiuj” w każdym wierszu, A− / A+, skróty `/` i `R`, „Drukuj listę” ze stylem wydruku. CSP: skrypt jest teraz dozwolony według skrótu zamiast `'unsafe-inline'`. Panele SWOT/TOWS używają `h3` (prawidłowa kolejność nagłówków); lista kategorii nie wychodzi już poza ekran 360 px przy powiększonym tekście. Odświeżono zrzut ekranu.
- Rutynowa kontrola: axe-core = 0 naruszeń przy 1280 i 360 px, 0 błędów JS, brak poziomego przepełnienia; przysłowie dnia jest obliczane na podstawie lokalnej daty, więc nie wymaga aktualizacji. Bez zmian w kodzie.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Podsumowanie

ZICALA to jednoplikowy, działający offline zbiór 550 rumuńskich przysłów: przysłowie dnia, losowanie (Fisher–Yates), wyszukiwanie niewrażliwe na znaki diakrytyczne, ulubione i przysłowia dodawane przez użytkownika (localStorage, z łagodnym zachowaniem zapasowym). Nie wysyła żadnych żądań sieciowych (ścisła CSP) i nie prosi o żadne uprawnienia. Panele SWOT/TOWS przy poszczególnych przysłowiach to redakcyjne interpretacje wspomagane przez AI, a nie źródła naukowe. Wskazanie źródeł jest ogólne; pochodzenie poszczególnych pozycji nie jest odnotowane. Licencja nie została jeszcze zadeklarowana.
