# ZICALA — rumunská přísloví

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verze:** 2.3.3 · **Naposledy aktualizováno:** 22. 11. 2026

**Stav:** stabilní · **Offline:** úplně (žádné síťové požadavky)

Jazyky rozhraní: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Sbírka 550 rumunských přísloví a rčení v jediném souboru HTML: přísloví dne, náhodný výběr, vyhledávání, oblíbené a komentáře SWOT / TOWS.

**Online:** https://chiuta.github.io/Zicala/

![Snímek obrazovky](screenshot.en.png)

## Co to je

ZICALA je offline aplikace („bez hranic“, trade-free): bez účtu, bez sledování, bez síťových volání. Přísloví jsou rozdělena do 13 kategorií (11 tematických, „Ze sbírky Hințescu (výběr)“ a „Další online sbírky (výběr)“).

## Funkce

- **Hra dne (2.0.0):** hra na přiřazování a generovaná křížovka sestavené každý den z 550 přísloví; **příbuznosti** (stejná myšlenka v dalších 7 jazycích a blízká přísloví nalezená automaticky z překladů, označená jako redakční výklad); karty k tisku; volitelné místní denní upozornění.
- Přísloví dne: vybírá se deterministicky podle místního data; v cyklu 550 dnů se žádné neopakuje.
- „Náhodný výběr“: prochází všechna přísloví v náhodném pořadí (Fisherovo–Yatesovo míchání), bez opakování, dokud se kola nedokončí; tlačítko „Kopírovat“.
- **Hledání podle tématu (2.1.0):** vyhledávací pole se shoduje také s *názvem tématu* (v rumunštině i v jazyce rozhraní) u 11 tematických kategorií: po zadání „patience“, „family“ nebo „răbdare“ se zobrazí přísloví daného tématu i ta, která obsahují dané slovo. Seznam kategorií a panel „Příbuznosti“ (stejná myšlenka v dalších 7 jazycích) již existovaly.
- **Hledání podle sbírky (2.2.0):** pole se shoduje také s názvy dvou zdrojových sbírek: po zadání „hintescu“ se zobrazí přesně výběr ze sbírky Hințescu, po zadání „culegeri online“ (nebo „collection“ v angličtině) výběr „Další online sbírky“. Nápověda k vyhledávání nyní zní „slovo, téma nebo sbírka“.
- Vyhledávání slov (musí se objevit všechna slova), nezávislé na diakritice a velikosti písmen: „tacerea“ najde „Tăcerea“.
- Filtr podle kategorie a podle oblíbených; seznam se zobrazuje postupně (60 řádků, „Zobrazit více“).
- Oblíbené (★) a vlastní přísloví (přidání/smazání), uložená lokálně.
- Export oblíbených a přidaných přísloví do textového souboru a import téhož souboru (přidává, nenahrazuje).
- „Kopírovat“ u každého přísloví v seznamu; velikost textu A− / A+ (4 kroky, pamatuje se lokálně); klávesové zkratky: `/` pro vyhledávání, `R` pro „Náhodný výběr“ (nespouštějí se při psaní do pole).
- Tisk: „Tisk seznamu“ (nebo Ctrl/Cmd+P) vytiskne celý aktuálně filtrovaný seznam (například jen oblíbené), černobíle, bez tlačítek.
- U každého přísloví panel „SWOT / TOWS“ (redakční výklad, viz níže).

## Zdroje přísloví (bibliografický záznam)

- **Kategorie Hințescu:** I. C. Hințescu, *Proverbele româniloru*, Sibiu, Editura și tiparulu tipografiei eredei de Closius, 1877, VIII + 210 s. (záznam digitálního repozitáře Ústřední univerzitní knihovny v Kluži, https://dspace.bcucluj.ro/handle/123456789/78917, ověřeno 27. 10. 2026). Text v aplikaci byl převzat z ro.wikisource.org s aktualizovaným pravopisem; **nebylo ověřeno, kterým vydáním se tento přepis řídí** (k ověření).
- **Kategorie „Další online sbírky“:** přesný zdroj každého přísloví není zaznamenán (obecné zdroje: ppli.ie, digitalpedia.ro, Enciclopedia comunei Șerbănești, proverbesicitate.blogspot.com, adevarul.ro). Není přiřazeno žádné vydání ani autor.
- **Prvních 11 kategorií:** základní sbírka z ústní tradice; není přiřazen žádný zdroj. Lidová přísloví jsou anonymní.
- Stejný záznam se objevuje i v aplikaci („Zdroje, práva a upozornění…“, 8 jazyků).

## Uživatelská příručka

1. Otevřete stránku; nahoře se zobrazí „Přísloví dne“.
2. Stisknutím „Náhodný výběr“ získáte náhodné přísloví; „Oblíbené“ jej uloží.
3. Zadejte jedno nebo více slov do „Hledání“; ze seznamů vyberte kategorii nebo „Oblíbené“.
4. Stisknutím „SWOT / TOWS“ vedle přísloví komentář otevřete nebo zavřete.
5. Zadejte přísloví do „Přidat vlastní přísloví“ a stiskněte „Přidat“ (nebo Enter); „Smazat“ se zobrazuje jen u vlastních přísloví.
6. „Exportovat oblíbené a přidané“ stáhne `zicala-export.txt`; „Importovat (exportovaný soubor)“ jej znovu načte (například v jiném prohlížeči).
7. „Kopírovat“ zkopíruje přísloví; A− / A+ mění velikost textu; „Tisk seznamu“ připraví stránku pro tiskárnu (nejprve zvolte „Oblíbené“, chcete-li tisknout jen oblíbené).

## Soukromí a síť

- Úložiště: `localStorage` (klíče `zicala.zf` pro oblíbené, `zicala.zm` pro přidaná přísloví, `zicala.zs` pro velikost textu), pokud to prohlížeč dovolí; jinak aplikace funguje, ale data neuchovává a upozorní vás. Nepoužívají se cookies, `sessionStorage` ani IndexedDB.
- Síť: žádná externí volání. Stránka má politiku CSP (`default-src 'none'`, skripty pouze podle hashe, bez `'unsafe-inline'` pro skripty), která blokuje jakékoli externí připojení nebo zdroj. Názvy webů v části „Zdroje“ jsou prostý text, nikoli odkazy.
- Oprávnění prohlížeče: žádná.

## Omezení a upozornění

- Samotná přísloví jsou uvedena v původní rumunštině. Komentáře SWOT / TOWS existují ve všech 8 jazycích (všech 549 analýz přeloženo); překlady jsou automatické, **neověřené rodilými mluvčími**, a komentáře týkající se peněz, zdraví, bezpečnosti dětí nebo alkoholu (a několik o smrti či smutku) **vyžadují odbornou revizi**; aplikace nepřidává žádné rady.
- **SWOT / TOWS jsou redakční výklady**, vytvořené s pomocí umělé inteligence, jako cvičení k zamyšlení. Nejsou paremiologickými ani historickými zdroji; význam, původ („biblický“, „latinský“) a přisouzení mohou být nepřesné. Nenahrazují lékařskou, právní ani finanční radu.
- Sbírka není vyčerpávající. U kategorie „Další online sbírky“ není přesný zdroj každého přísloví zaznamenán (obecné zdroje: ppli.ie, digitalpedia.ro, Enciclopedia comunei Șerbănești, proverbesicitate.blogspot.com, adevarul.ro). Kategorie „Hințescu“ pochází z díla I. C. Hințescu, *Proverbele românilor* (přes ro.wikisource.org, aktualizovaný pravopis).
- Lidová přísloví jsou anonymní, z ústní tradice; komentáře a uspořádání některých moderních sbírek mohou být chráněny. Opravy nebo stažení: alexio@trom.tf.
- Některá stará přísloví obsahují stereotypy nebo zastaralý jazyk; jsou zachována jako dokumenty jazyka, nikoli jako výzvy.

## Spuštění lokálně / offline

Stáhněte `index.html` a otevřete jej v prohlížeči; nepotřebuje server ani internet.

## Licence

Tento projekt je vydán pod **licencí MIT** (viz soubor `LICENSE`). Texty přísloví pocházejí ze zdrojů popsaných v části o zdrojích.

## Historie / Seznam změn

Úplný seznam změn: [`CHANGELOG.md`](CHANGELOG.md).

### 2.1.0 — 27. 10. 2026 (předchozí: v2.0.0)
- Nové: hledání podle tématu; bibliografický záznam sbírky Hințescu v části „Zdroje“ (8 jazyků); aktualizován zástupný text vyhledávání.

- 1.2.8 — 23. 10. 2026: audit: jazyk rozhraní se nyní ukládá pod `zicala.lang` (používal klíč bez předpony `lang`, sdílený každou aplikací na stejném původu `chiuta.github.io`); existující hodnota `lang` se stále jednou přečte jako záložní a nemaže se. `zicala.zf`, `zicala.zm` a `zicala.lang` jsou nyní deklarovány v `storageKeys`.
- 1.2.7 — 23. 10. 2026: fff-kit 1.2.0: klíče prohlížeče nyní nesou předponu `zicala.` (`zf` → `zicala.zf`, `zm` → `zicala.zm`, `zs` → `zicala.zs`); staré se při spuštění automaticky migrují (také po importu staré zálohy .fff.json), takže oblíbené, přidaná přísloví a velikost textu zůstanou zachovány. Zbylý klíč testu dostupnosti `z` se již nezapisuje (a pokud existuje, odstraní se). Rumunský slovník má nyní také zprávu `edRo` (slovníky jsou ve všech 8 jazycích symetrické).
- 1.2.5 — 22. 10. 2026: fff-kit 1.1.4: dotykové cíle a minimální velikost textu; opraveny dotykové cíle/text
- 1.2.4 — 22. 10. 2026: fff-kit 1.1.2: PBKDF2 600 000 iterací, ochrana proti clickjackingu.
- 1.2.3 — 22. 10. 2026: **oprava**: tlačítko „Kopírovat“ nyní respektuje zvolený jazyk.
- 1.2.2 — 19. 10. 2026: všech 549 analýz SWOT / TOWS je přeloženo do en, fr, it, es, pt, de, hu; poznámky již neuvádějí, že zbytek zůstává v rumunštině. Přísloví zůstávají v rumunštině.

- 1.1.0 — 14. 10. 2026: Záloha a označování dat (fff-kit).

- 1.0.0 — 12. 10. 2026: verze a datum poslední aktualizace se zobrazují v aplikaci (první číslovaná verze; v informační kartě pod seznamem).

Kolo 7:
- **Import:** tlačítko „Importovat (exportovaný soubor)“ čte `zicala-export.txt` (sekce `FAVORITE` a `ADĂUGATE DE MINE`) a **přidává** oblíbené (jen u přísloví existujících ve sbírce nebo právě importovaných) a nová vlastní přísloví; nic nemaže, ignoruje duplicity, dodržuje limity (8–300 znaků, soubor ≤ 200 KB) a ukazuje, kolik bylo přidáno/přeskočeno. Dříve nebylo možné export znovu načíst (data nešlo přenášet mezi prohlížeči). Hash CSP přepočítán; axe-core = 0 porušení při 1280 a 360 px.
- Obsah (přísloví, SWOT/TOWS) nebyl změněn.

Kolo 6:
- Nové: „Kopírovat“ na každém řádku, A− / A+, zkratky `/` a `R`, „Tisk seznamu“ s tiskovým stylem. CSP: skript je nyní povolen podle hashe místo `'unsafe-inline'`. Panely SWOT/TOWS používají `h3` (správné pořadí nadpisů); seznam kategorií již nepřetéká obrazovku 360 px se zvětšeným textem. Snímek obrazovky obnoven.
- Běžná kontrola: axe-core = 0 porušení při 1280 a 360 px, 0 chyb JS, žádné vodorovné přetékání; přísloví dne se počítá z místního data, takže nevyžaduje aktualizaci. Žádné změny kódu.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Shrnutí

ZICALA je offline sbírka 550 rumunských přísloví v jediném souboru: přísloví dne, náhodný výběr (Fisher–Yates), vyhledávání nezávislé na diakritice, oblíbené a přísloví přidaná uživatelem (localStorage, s řádným záložním řešením). Neprovádí žádné síťové požadavky (přísná CSP) a nežádá o žádná oprávnění. Panely SWOT/TOWS u jednotlivých přísloví jsou redakční výklady s pomocí umělé inteligence, nikoli odborné zdroje. Uvádění zdrojů je obecné; původ jednotlivých položek není zaznamenán. Licence zatím není deklarována.
