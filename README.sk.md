# ZICALA — rumunské príslovia

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzia:** 2.3.3 · **Posledná aktualizácia:** 2026-11-22

**Stav:** stabilná · **Offline:** úplne (žiadne sieťové požiadavky)

Jazyky rozhrania: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Zbierka 550 rumunských prísloví a porekadiel v jedinom súbore HTML: príslovie dňa, náhodný výber, vyhľadávanie, obľúbené a komentáre SWOT / TOWS.

**Naživo:** https://chiuta.github.io/Zicala/

![Snímka obrazovky](screenshot.en.png)

## Čo to je

ZICALA je offline aplikácia („bez hraníc“, trade-free): bez účtu, bez sledovania, bez sieťových volaní. Príslovia sú zoskupené do 13 kategórií (11 tematických, „Zo zbierky Hințescu (výber)“ a „Iné online zbierky (výber)“).

## Funkcie

- **Hra dňa (2.0.0):** hra na priraďovanie a vygenerovaná krížovka vytvárané denne z 550 prísloví; **príbuznosti** (tá istá myšlienka v ostatných 7 jazykoch, ako aj blízke príslovia automaticky nájdené z prekladov, označené ako redakčný výklad); tlačiteľné karty; voliteľné lokálne denné upozornenie.
- Príslovie dňa: vyberá sa deterministicky podľa miestneho dátumu; v rámci cyklu 550 dní sa žiadne neopakuje.
- „Náhodné ťahanie“: prechádza všetky príslovia v náhodnom poradí (Fisherovo–Yatesovo miešanie), bez opakovania, kým sa kolá neskončia; tlačidlo „Kopírovať“.
- **Vyhľadávanie podľa témy (2.1.0):** vyhľadávacie pole zodpovedá aj *názvu témy* (v rumunčine a v jazyku rozhrania) pre 11 tematických kategórií: po zadaní „patience“, „family“ alebo „răbdare“ sa zobrazia príslovia tejto témy aj tie, ktoré obsahujú dané slovo. Zoznam kategórií a panel „Príbuznosti“ (tá istá myšlienka v ostatných 7 jazykoch) už existovali.
- **Vyhľadávanie podľa zbierky (2.2.0):** pole zodpovedá aj názvom dvoch zdrojových zbierok: „hintescu“ zobrazí presne výber zo zbierky Hințescu, „culegeri online“ (alebo „collection“ v angličtine) výber „Iné online zbierky“. Nápoveda vo vyhľadávaní teraz znie „slovo, téma alebo zbierka“.
- Vyhľadávanie slov (musia sa vyskytnúť všetky slová), bez ohľadu na diakritiku a veľkosť písmen: „tacerea“ nájde „Tăcerea“.
- Filtrovanie podľa kategórie a obľúbených; zoznam sa zobrazuje postupne (60 riadkov, „Zobraziť viac“).
- Obľúbené (★) a vlastné príslovia (pridanie/odstránenie), ukladané lokálne.
- Export obľúbených a pridaných prísloví do textového súboru a import toho istého súboru (pridáva, nenahrádza).
- „Kopírovať“ pri každom príslovi v zozname; veľkosť textu A− / A+ (4 kroky, pamätá sa lokálne); klávesové skratky: `/` pre vyhľadávanie, `R` pre „Náhodné ťahanie“ (nespustia sa pri písaní do poľa).
- Tlač: „Vytlačiť zoznam“ (alebo Ctrl/Cmd+P) vytlačí celý aktuálne filtrovaný zoznam (napríklad len obľúbené), čiernobielo, bez tlačidiel.
- Pri každom príslovi panel „SWOT / TOWS“ (redakčný výklad, pozri nižšie).

## Zdroje prísloví (bibliografický záznam)

- **Kategória Hințescu:** I. C. Hințescu, *Proverbele româniloru*, Sibiu, Editura și tiparulu tipografiei eredei de Closius, 1877, VIII + 210 s. (záznam v digitálnom repozitári Centrálnej univerzitnej knižnice v Kluži, https://dspace.bcucluj.ro/handle/123456789/78917, overené 2026-10-27). Text v aplikácii bol prevzatý z ro.wikisource.org s aktualizovaným pravopisom; **ktoré vydanie táto transkripcia sleduje, sa neoverovalo** (treba overiť).
- **Kategória „Iné online zbierky“:** presný zdroj každého príslovia nie je zaznamenaný (všeobecné zdroje: ppli.ie, digitalpedia.ro, Enciclopedia comunei Șerbănești, proverbesicitate.blogspot.com, adevarul.ro). Nepripisuje sa žiadne vydanie ani autor.
- **Prvých 11 kategórií:** základná zbierka z ústnej tradície; nepripisuje sa žiadny zdroj. Ľudové príslovia sú anonymné.
- Rovnaký záznam sa nachádza aj v aplikácii („Zdroje, práva a upozornenie…“, 8 jazykov).

## Používateľská príručka

1. Otvorte stránku; hore sa zobrazí „Príslovie dňa“.
2. Stlačte „Náhodné ťahanie“ pre náhodné príslovie; „Obľúbené“ ho uloží.
3. Zadajte jedno alebo viac slov do „Hľadať“; zo zoznamov vyberte kategóriu alebo „Obľúbené“.
4. Stlačte „SWOT / TOWS“ vedľa príslovia, aby ste komentár otvorili alebo zatvorili.
5. Zadajte príslovie do „Pridajte vlastné príslovie“ a stlačte „Pridať“ (alebo Enter); „Odstrániť“ sa zobrazuje iba pri vašich vlastných príslovach.
6. „Exportovať obľúbené a pridané“ stiahne `zicala-export.txt`; „Importovať (exportovaný súbor)“ ho znova načíta (napríklad v inom prehliadači).
7. „Kopírovať“ skopíruje príslovie; A− / A+ mení veľkosť textu; „Vytlačiť zoznam“ pripraví stránku na tlačiareň (ak chcete vytlačiť len obľúbené, najprv vyberte „Obľúbené“).

## Súkromie a sieť

- Úložisko: `localStorage` (kľúče `zicala.zf` pre obľúbené, `zicala.zm` pre pridané príslovia, `zicala.zs` pre veľkosť textu), ak to prehliadač dovoľuje; inak aplikácia funguje, ale údaje neuchováva a upozorní vás. Nepoužívajú sa cookies, `sessionStorage` ani IndexedDB.
- Sieť: žiadne externé volania. Stránka má politiku CSP (`default-src 'none'`, skripty iba cez hash, bez `'unsafe-inline'` pre skripty), ktorá blokuje akékoľvek externé pripojenie alebo zdroj. Názvy webov v sekcii „Zdroje“ sú obyčajný text, nie odkazy.
- Oprávnenia prehliadača: žiadne.

## Obmedzenia a upozornenia

- Samotné príslovia sú uvedené v pôvodnej rumunčine. Komentáre SWOT / TOWS existujú vo všetkých 8 jazykoch (všetkých 549 analýz je preložených); preklady sú automatické, **neoverené rodenými hovorcami**, a komentáre dotýkajúce sa peňazí, zdravia, bezpečnosti detí alebo alkoholu (a niekoľko o smrti či smútku) **si vyžadujú odbornú kontrolu**; aplikácia nepridáva žiadne rady.
- **SWOT / TOWS sú redakčné výklady**, vytvorené s pomocou umelej inteligencie ako cvičenie z uvažovania. Nie sú paremiologickými ani historickými zdrojmi; význam, pôvod („biblický“, „latinský“) a pripisovanie môžu byť nepresné. Nenahrádzajú lekárske, právne ani finančné poradenstvo.
- Zbierka nie je vyčerpávajúca. Pri kategórii „Iné online zbierky“ nie je zaznamenaný presný zdroj každého príslovia (všeobecné zdroje: ppli.ie, digitalpedia.ro, Enciclopedia comunei Șerbănești, proverbesicitate.blogspot.com, adevarul.ro). Kategória „Hințescu“ pochádza z diela I. C. Hințescu, *Proverbele românilor* (cez ro.wikisource.org, aktualizovaný pravopis).
- Ľudové príslovia sú anonymné, z ústnej tradície; komentáre a usporiadanie niektorých moderných zbierok môžu byť chránené. Pre opravy alebo stiahnutie: alexio@trom.tf.
- Niektoré staré príslovia obsahujú stereotypy alebo zastaraný jazyk; ponechávajú sa ako dokumenty jazyka, nie ako povzbudenia.

## Spustenie lokálne / offline

Stiahnite `index.html` a otvorte ho v prehliadači; nepotrebuje server ani internet.

## Licencia

Tento projekt je vydaný pod **licenciou MIT** (pozri súbor `LICENSE`). Texty prísloví pochádzajú zo zdrojov opísaných v sekcii o zdrojoch.

## História / Zoznam zmien

Úplný zoznam zmien: [`CHANGELOG.md`](CHANGELOG.md).

### 2.1.0 — 2026-10-27 (predchádzajúca: v2.0.0)
- Nové: vyhľadávanie podľa témy; bibliografický záznam zbierky Hințescu v sekcii „Zdroje“ (8 jazykov); aktualizovaný zástupný text vo vyhľadávaní.

- 1.2.8 — 2026-10-23: audit: jazyk rozhrania sa teraz ukladá pod `zicala.lang` (používal kľúč bez predpony `lang`, zdieľaný všetkými aplikáciami na tom istom pôvode `chiuta.github.io`); existujúca hodnota `lang` sa stále raz načíta ako záloha a nemaže sa. `zicala.zf`, `zicala.zm` a `zicala.lang` sú teraz deklarované v `storageKeys`.
- 1.2.7 — 2026-10-23: fff-kit 1.2.0: kľúče prehliadača teraz nesú predponu `zicala.` (`zf` → `zicala.zf`, `zm` → `zicala.zm`, `zs` → `zicala.zs`); staré sa pri spustení automaticky migrujú (aj po importe starej zálohy .fff.json), takže obľúbené, pridané príslovia a veľkosť textu sa zachovajú. Zostatkový skúšobný kľúč dostupnosti `z` sa už nezapisuje (a ak existuje, odstráni sa). Rumunský slovník má teraz aj správu `edRo` (slovníky sú symetrické vo všetkých 8 jazykoch).
- 1.2.5 — 2026-10-22: fff-kit 1.1.4: dotykové plochy a minimálna veľkosť textu; dotykové plochy/text opravené
- 1.2.4 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600 000 iterácií, ochrana proti clickjackingu.
- 1.2.3 — 2026-10-22: **oprava**: tlačidlo „Kopírovať“ teraz sleduje zvolený jazyk.
- 1.2.2 — 2026-10-19: všetkých 549 analýz SWOT / TOWS je preložených do en, fr, it, es, pt, de, hu; poznámky už nehovoria, že zvyšok ostáva v rumunčine. Príslovia ostávajú v rumunčine.

- 1.1.0 — 2026-10-14: Zálohovanie a označovanie údajov (fff-kit).

- 1.0.0 — 2026-10-12: verzia a dátum poslednej aktualizácie sa zobrazujú v aplikácii (prvá číslovaná verzia; v informačnej karte pod zoznamom).

Kolo 7:
- **Import:** tlačidlo „Importovať (exportovaný súbor)“ číta `zicala-export.txt` (sekcie `FAVORITE` a `ADĂUGATE DE MINE`) a **pridáva** obľúbené (iba pre príslovia existujúce v zbierke alebo práve importované) a vaše nové vlastné príslovia; nič nemaže, ignoruje duplikáty, dodržiava limity (8–300 znakov, súbor ≤ 200 KB) a zobrazí, koľko sa pridalo/preskočilo. Predtým sa export nedal znova načítať (údaje sa nedali presúvať medzi prehliadačmi). Hash CSP bol prepočítaný; axe-core = 0 porušení pri 1280 a 360 px.
- Obsah (príslovia, SWOT/TOWS) sa nemenil.

Kolo 6:
- Nové: „Kopírovať“ pri každom riadku, A− / A+, skratky `/` a `R`, „Vytlačiť zoznam“ s tlačovým štýlom. CSP: skript je teraz povolený cez hash namiesto `'unsafe-inline'`. Panely SWOT/TOWS používajú `h3` (správne poradie nadpisov); zoznam kategórií už pri zväčšenom texte nepretéka cez obrazovku 360 px. Snímka obrazovky obnovená.
- Rutinná kontrola: axe-core = 0 porušení pri 1280 a 360 px, 0 chýb JS, žiadne horizontálne pretekanie; príslovie dňa sa počíta z miestneho dátumu, takže nevyžaduje aktualizáciu. Žiadne zmeny kódu.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Zhrnutie

ZICALA je jednosúborová offline zbierka 550 rumunských prísloví: príslovie dňa, náhodné ťahanie (Fisher–Yates), vyhľadávanie nezávislé od diakritiky, obľúbené a príslovia pridané používateľom (localStorage, s elegantným záložným riešením). Nevykonáva žiadne sieťové požiadavky (prísna CSP) a nežiada o oprávnenia. Panely SWOT/TOWS pri každom príslovi sú redakčné výklady s pomocou umelej inteligencie, nie vedecké zdroje. Pripisovanie zdrojov je všeobecné; pôvod jednotlivých položiek nie je zaznamenaný. Licencia zatiaľ nie je deklarovaná.
