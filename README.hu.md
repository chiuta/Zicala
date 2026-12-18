# ZICALA — román közmondások

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · **Magyar** · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzió:** 2.3.4 · **Utolsó frissítés:** 2026-11-30

A felület nyelvei: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

550 román közmondás és szólás gyűjteménye egyetlen HTML-fájlban: a nap közmondása, véletlen húzás, keresés, kedvencek, valamint SWOT / TOWS kommentárok.

**Élő változat:** https://chiuta.github.io/Zicala/

![Képernyőkép](screenshot.hu.png)

## Mi ez

A ZICALA offline („határok nélküli", trade-free) alkalmazás: fiókot nem kér, nem követ, hálózati hívásokat nem végez. A közmondások 13 kategóriába vannak csoportosítva (11 tematikus, „A Hințescu-gyűjteményből (válogatás)” és „Más online gyűjtemények (válogatás)”).

## Funkciók

- A nap közmondása: a helyi dátum alapján, determinisztikusan kiválasztva; 550 napos cikluson belül egy sem ismétlődik.
- „Húzás”: az összes közmondáson véletlen sorrendben halad végig (Fisher–Yates-keverés), ismétlés nélkül, amíg a körök véget nem érnek; „Másolás” gomb.
- Szavas keresés (minden szónak szerepelnie kell), érzéketlen az ékezetekre és a kis-/nagybetűkre: a „tacerea” megtalálja a „Tăcerea” szót.
- Szűrés kategória és kedvencek szerint; fokozatosan megjelenített lista (60 sor, „Még több”).
- Kedvencek (★) és saját közmondások (hozzáadás/törlés), helyben mentve.
- A kedvencek és a hozzáadások exportálása szövegfájlba, ugyanannak a fájlnak az importálása (hozzáad, nem cserél).
- „Másolás” a lista minden közmondásánál; betűméret A− / A+ (4 fokozat, helyben megjegyezve); billentyűparancsok: `/` a kereséshez, `R` a „Húzás”-hoz (nem aktiválódik, amíg egy mezőbe gépelsz).
- Nyomtatás: a „Lista nyomtatása” (vagy Ctrl/Cmd+P) a jelenleg szűrt teljes listát nyomtatja (például csak a kedvenceket), fekete-fehérben, gombok nélkül.
- Minden közmondáshoz egy „SWOT / TOWS” panel (szerkesztői értelmezés, lásd lent).

## Használati útmutató

1. Nyisd meg az oldalt; a „A nap közmondása” felül jelenik meg.
2. Nyomd meg a „Húzás” gombot egy véletlen közmondásért; a „Kedvenc” elmenti.
3. Írj be egy vagy több szót a „Keresés” mezőbe; válaszd ki a kategóriát vagy a „Kedvencek” elemet a listákból.
4. Nyomd meg a „SWOT / TOWS” gombot egy közmondás mellett a kommentár megnyitásához vagy bezárásához.
5. Írj be egy közmondást a „Add hozzá a saját közmondásodat” mezőbe, és nyomd meg a „Hozzáadás” gombot (vagy az Entert); a „Törlés” csak a saját közmondásaidnál jelenik meg.
6. A „Kedvencek és hozzáadások exportálása” letölti a `zicala-export.txt` fájlt; az „Importálás (az exportált fájl)” újra betölti (például egy másik böngészőben).
7. A „Másolás” egy közmondást másol; az A− / A+ a betűméretet változtatja; a „Lista nyomtatása” előkészíti az oldalt a nyomtatóhoz (előbb válaszd a „Kedvencek” elemet, ha csak a kedvenceket akarod nyomtatni).

## Adatvédelem és hálózat

- Tárolás: `localStorage` (a `zicala.zf` kulcs a kedvenceknek, a `zicala.zm` a hozzáadott közmondásoknak, a `zicala.zs` a betűméretnek), ha a böngésző engedi; ellenkező esetben az alkalmazás működik, de nem őrzi meg az adatokat, és figyelmeztet erre. Nem használ sütiket, `sessionStorage`-ot vagy IndexedDB-t.
- Hálózat: nincs külső hívás. Az oldalon CSP-szabályzat van (`default-src 'none'`, szkriptek csak hash alapján, a szkriptekhez `'unsafe-inline'` nélkül), amely blokkol minden külső kapcsolatot vagy erőforrást. A „Források” szakaszban szereplő oldalak nevei csak szövegek, nem hivatkozások.
- Böngészőengedélyek: nincs.

## Korlátok és figyelmeztetések

- Maguk a közmondások az eredeti román nyelven szerepelnek. A SWOT / TOWS-kommentárok mind a 8 nyelven elérhetők (mind az 549 elemzés le van fordítva); a fordítások automatikusak, **anyanyelvi beszélők nem ellenőrizték**, a pénzzel, egészséggel, gyermekbiztonsággal vagy alkohollal kapcsolatos (és néhány halálról vagy gyászról szóló) kommentár pedig **szakmai felülvizsgálatot igényel**; az alkalmazás nem ad tanácsot.
- **A SWOT / TOWS szerkesztői értelmezések**, mesterséges intelligencia segítségével készültek, gondolkodtató gyakorlatként. Nem paremiológiai vagy történeti források; a jelentés, az eredet („bibliai", „latin") és az attribúciók pontatlanok lehetnek. Nem helyettesítik az orvosi, jogi vagy pénzügyi tanácsot.
- A gyűjtemény nem teljes körű. A „Más online gyűjtemények” kategóriánál az egyes közmondások pontos forrása nincs rögzítve (általános források: ppli.ie, digitalpedia.ro, Enciclopedia comunei Șerbănești, proverbesicitate.blogspot.com, adevarul.ro). A „Hințescu” kategória I. C. Hințescu *Proverbele românilor* című művéből származik (a ro.wikisource.org útján, frissített helyesírással).
- A népi közmondások névtelenek, szájhagyományból erednek; néhány modern gyűjtemény kommentárjai és elrendezései védettek lehetnek. Javításokhoz vagy eltávolításhoz: alexio@trom.tf.
- Néhány régi közmondás sztereotípiákat vagy elavult nyelvezetet tartalmaz; nyelvi dokumentumként maradtak meg, nem buzdításként.

## Futtatás helyben / offline

Töltsd le az `index.html` fájlt, és nyisd meg böngészőben; nincs szüksége szerverre vagy internetre.

## Licenc

A projekt **Apache-2.0 licenc** alatt jelent meg (lásd a `LICENSE` fájlt). A közmondások szövegeinek forrásait a források szakasz írja le.

## Előzmények / Changelog

- 1.2.7 — 2026-10-23: fff-kit 1.2.0: a böngészőkulcsok mostantól a `zicala.` előtagot viselik (`zf` → `zicala.zf`, `zm` → `zicala.zm`, `zs` → `zicala.zs`); a régieket az alkalmazás induláskor automatikusan átköltözteti (régi .fff.json mentés importálása után is), így a kedvencek, a hozzáadott közmondások és a szövegméret megmaradnak. A rendelkezésre állást tesztelő, megmaradt `z` próbakulcsot már nem írja (és törli, ha létezik). A román szótár mostantól tartalmazza az `edRo` üzenetet is (szimmetrikus szótárak mind a 8 nyelven).
- 1.2.5 — 2026-10-22: fff-kit 1.1.4: érintési célpontok és minimális szövegméret; érintési célpontok/szöveg javítva
- 1.2.4 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600 000 iterációval, clickjacking elleni védelem.
- 1.2.3 — 2026-10-22: **javítás**: a „Másolás” gomb mostantól a kiválasztott nyelvet követi.
- 1.2.2 — 2026-10-19: mind az 549 SWOT / TOWS-elemzés le van fordítva en, fr, it, es, pt, de, hu nyelvre; a megjegyzések már nem állítják, hogy a többi románul marad. A közmondások románul maradnak.

- 1.1.0 — 2026-10-14: biztonsági mentés és adatcímkézés (fff-kit).

- 1.0.0 — 2026-10-12: a verzió és az utolsó frissítés dátuma megjelenik az alkalmazásban (első számozott verzió; a lista alatti információs kártyán).

7. kör:
- **Importálás:** az „Importálás (az exportált fájl)” gomb beolvassa a `zicala-export.txt` fájlt (a `FAVORITE` és `ADĂUGATE DE MINE` szakaszokat), és **hozzáadja** a kedvenceket (csak a gyűjteményben meglévő vagy éppen importált közmondásokhoz) és az új saját közmondásokat; semmit sem töröl, figyelmen kívül hagyja az ismétlődéseket, betartja a korlátokat (8–300 karakter, fájl ≤ 200 KB), és kiírja, hány elemet adott hozzá/hagyott ki. Korábban az exportot nem lehetett újratölteni (az adatokat nem lehetett böngészők között áthelyezni). A CSP-hash újraszámolva; axe-core = 0 szabálysértés 1280 és 360 px-en.
- A tartalom (közmondások, SWOT/TOWS) nem módosult.

6. kör:
- Új: „Másolás” minden soron, A− / A+, `/` és `R` billentyűparancsok, „Lista nyomtatása” nyomtatási stílussal. CSP: a szkriptet mostantól hash engedélyezi az `'unsafe-inline'` helyett. A SWOT/TOWS panelek `h3`-at használnak (helyes címsorrend); a kategórialista megnövelt szövegnél sem lóg ki a 360 px-es képernyőről. A képernyőkép frissítve.
- Rutinellenőrzés: axe-core = 0 szabálysértés 1280 és 360 px-en, 0 JS-hiba, nincs vízszintes túlnyúlás; a nap közmondása a helyi dátumból számolódik, ezért nem igényel frissítést. Nem volt kódmódosítás.

## Szerző

Alexio — Alexandru-Ionuț Chiuță, elérhetőség: alexio@trom.tf

## Összefoglaló

A ZICALA 550 román közmondás egyfájlos, offline gyűjteménye: a nap közmondása, véletlen húzás (Fisher–Yates), ékezetekre érzéketlen keresés, kedvencek és a felhasználó által hozzáadott közmondások (localStorage, kíméletes visszaesési móddal). Nem küld hálózati kéréseket (szigorú CSP), és nem kér engedélyeket. A közmondásonkénti SWOT/TOWS panelek szerkesztői, mesterséges intelligencia segítségével készült értelmezések, nem tudományos források. A forrásmegjelölés általános; az egyes elemek eredete nincs rögzítve. Licenc még nincs megadva.
