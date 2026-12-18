# ZICALA — rumunjske poslovice

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzija:** 2.3.3 · **Posljednje ažuriranje:** 22. studenoga 2026.

**Status:** stabilna · **Izvan mreže:** potpuno (bez mrežnih zahtjeva)

Jezici sučelja: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Zbirka od 550 rumunjskih poslovica i izreka u jednoj HTML datoteci: poslovica dana, nasumični izbor, pretraživanje, favoriti i SWOT / TOWS komentari.

**Uživo:** https://chiuta.github.io/Zicala/

![Snimka zaslona](screenshot.en.png)

## Što je to

ZICALA je aplikacija koja radi izvan mreže („bez granica”, trade-free): bez računa, bez praćenja, bez mrežnih poziva. Poslovice su razvrstane u 13 kategorija (11 tematskih, „Iz zbirke Hințescu (izbor)” i „Druge internetske zbirke (izbor)”).

## Značajke

- **Igra dana (2.0.0):** igra pamćenja (spajanje parova) i generirana križaljka koje se svakodnevno izrađuju od 550 poslovica; **srodnosti** (ista misao na ostalih 7 jezika, te bliske poslovice automatski pronađene iz prijevoda, označene kao urednička interpretacija); kartice za ispis; neobvezna lokalna dnevna obavijest.
- Poslovica dana: bira se deterministički prema lokalnom datumu; unutar ciklusa od 550 dana nijedna se ne ponavlja.
- „Nasumični izbor”: prolazi kroz sve poslovice nasumičnim redoslijedom (Fisher–Yatesovo miješanje), bez ponavljanja dok se krugovi ne završe; gumb „Kopiraj”.
- **Pretraživanje po temi (2.1.0):** okvir za pretraživanje podudara se i s *nazivom teme* (na rumunjskom i na jeziku sučelja) za 11 tematskih kategorija: upisivanjem „patience”, „family” ili „răbdare” prikazuju se poslovice te teme kao i one koje sadrže tu riječ. Popis kategorija i ploča „Srodnosti” (ista misao na ostalih 7 jezika) već su postojali.
- **Pretraživanje po zbirci (2.2.0):** okvir se podudara i s nazivima dviju izvornih zbirki: upisivanjem „hintescu” prikazuje se točno izbor iz zbirke Hințescu, a „culegeri online” (ili „collection” na engleskom) izbor „Druge internetske zbirke”. Savjet za pretraživanje sada glasi „riječ, tema ili zbirka”.
- Pretraživanje riječi (moraju se pojaviti sve riječi), neosjetljivo na dijakritike i na velika/mala slova: „tacerea” pronalazi „Tăcerea”.
- Filtriranje po kategoriji i po favoritima; popis se prikazuje postupno (60 redaka, „Prikaži više”).
- Favoriti (★) i vlastite poslovice (dodavanje/brisanje), spremljeni lokalno.
- Izvoz favorita i dodataka u tekstualnu datoteku te uvoz iste datoteke (dodaje, ne zamjenjuje).
- „Kopiraj” uz svaku poslovicu na popisu; veličina teksta A− / A+ (4 koraka, pamti se lokalno); tipkovnički prečaci: `/` za pretraživanje, `R` za „Nasumični izbor” (ne aktiviraju se dok upisujete u polje).
- Ispis: „Ispiši popis” (ili Ctrl/Cmd+P) ispisuje cijeli trenutno filtrirani popis (na primjer samo favorite), crno-bijelo, bez gumba.
- Za svaku poslovicu ploča „SWOT / TOWS” (urednička interpretacija, vidi dolje).

## Izvori poslovica (bibliografski zapis)

- **Kategorija Hințescu:** I. C. Hințescu, *Proverbele româniloru*, Sibiu, Editura și tiparulu tipografiei eredei de Closius, 1877., VIII + 210 str. (zapis digitalnog repozitorija Središnje sveučilišne knjižnice u Cluju, https://dspace.bcucluj.ro/handle/123456789/78917, provjereno 27. 10. 2026.). Tekst u aplikaciji preuzet je s ro.wikisource.org s ažuriranim pravopisom; **nije provjereno koje izdanje ta transkripcija slijedi** (treba provjeriti).
- **Kategorija „Druge internetske zbirke”:** točan izvor svake poslovice nije zabilježen (opći izvori: ppli.ie, digitalpedia.ro, Enciclopedia comunei Șerbănești, proverbesicitate.blogspot.com, adevarul.ro). Nije pripisano nikakvo izdanje ni autor.
- **Prvih 11 kategorija:** osnovna zbirka iz usmene predaje; nije pripisan nikakav izvor. Narodne poslovice su anonimne.
- Isti zapis nalazi se i u aplikaciji („Izvori, prava i upozorenje…”, 8 jezika).

## Upute za korištenje

1. Otvorite stranicu; „Poslovica dana” prikazuje se na vrhu.
2. Pritisnite „Nasumični izbor” za nasumičnu poslovicu; „Favorit” je sprema.
3. Upišite jednu ili više riječi u „Pretraživanje”; s popisa odaberite kategoriju ili „Favoriti”.
4. Pritisnite „SWOT / TOWS” pokraj poslovice da biste otvorili ili zatvorili komentar.
5. Upišite poslovicu u „Dodaj vlastitu poslovicu” i pritisnite „Dodaj” (ili Enter); „Izbriši” se pojavljuje samo uz vaše vlastite poslovice.
6. „Izvezi favorite i dodatke” preuzima `zicala-export.txt`; „Uvezi (izvezenu datoteku)” ponovno je učitava (na primjer u drugom pregledniku).
7. „Kopiraj” kopira poslovicu; A− / A+ mijenja veličinu teksta; „Ispiši popis” priprema stranicu za pisač (najprije odaberite „Favoriti” da biste ispisali samo favorite).

## Privatnost i mreža

- Pohrana: `localStorage` (ključevi `zicala.zf` za favorite, `zicala.zm` za dodane poslovice, `zicala.zs` za veličinu teksta), ako preglednik to dopušta; inače aplikacija radi, ali ne čuva podatke i upozorava vas. Ne koriste se kolačići, `sessionStorage` ni IndexedDB.
- Mreža: nema vanjskih poziva. Stranica ima CSP politiku (`default-src 'none'`, skripte samo putem hasha, bez `'unsafe-inline'` za skripte) koja blokira svaku vanjsku vezu ili resurs. Nazivi stranica u odjeljku „Izvori” obični su tekst, a ne poveznice.
- Dopuštenja preglednika: nema.

## Ograničenja i upozorenja

- Same poslovice navedene su u izvornom rumunjskom. SWOT / TOWS komentari postoje na svih 8 jezika (svih 549 analiza prevedeno); prijevodi su automatski, **ne provjeravaju ih izvorni govornici**, a komentari koji se tiču novca, zdravlja, sigurnosti djece ili alkohola (i nekoliko o smrti ili žalovanju) **zahtijevaju stručnu reviziju**; aplikacija ne daje nikakve savjete.
- **SWOT / TOWS su uredničke interpretacije**, generirane uz pomoć umjetne inteligencije, kao vježba promišljanja. Nisu paremiološki ni povijesni izvori; značenje, podrijetlo („biblijsko”, „latinsko”) i atribucije mogu biti netočni. Ne zamjenjuju medicinske, pravne ni financijske savjete.
- Zbirka nije iscrpna. Za kategoriju „Druge internetske zbirke” točan izvor svake poslovice nije zabilježen (opći izvori: ppli.ie, digitalpedia.ro, Enciclopedia comunei Șerbănești, proverbesicitate.blogspot.com, adevarul.ro). Kategorija „Hințescu” potječe iz djela I. C. Hințescu, *Proverbele românilor* (preko ro.wikisource.org, ažurirani pravopis).
- Narodne poslovice su anonimne, iz usmene predaje; komentari i raspored nekih modernih zbirki mogu biti zaštićeni. Za ispravke ili povlačenja: alexio@trom.tf.
- Neke stare poslovice sadrže stereotipe ili zastarjeli jezik; zadržane su kao dokumenti jezika, a ne kao poticaji.

## Pokretanje lokalno / izvan mreže

Preuzmite `index.html` i otvorite ga u pregledniku; ne treba mu poslužitelj ni internet.

## Licencija

Ovaj je projekt objavljen pod **licencijom MIT** (vidi datoteku `LICENSE`). Tekstovi poslovica potječu iz izvora opisanih u odjeljku o izvorima.

## Povijest / dnevnik promjena

Potpuni dnevnik promjena: [`CHANGELOG.md`](CHANGELOG.md).

### 2.1.0 — 27. 10. 2026. (prethodna: v2.0.0)
- Novo: pretraživanje po temi; bibliografski zapis zbirke Hințescu u odjeljku „Izvori” (8 jezika); ažuriran opis polja za pretraživanje.

- 1.2.8 — 23. 10. 2026.: revizija: jezik sučelja sada se pohranjuje pod `zicala.lang` (koristio je ključ bez prefiksa `lang`, zajednički svakoj aplikaciji na istom podrijetlu `chiuta.github.io`); postojeća vrijednost `lang` i dalje se jednom čita kao rezervna i ne briše se. `zicala.zf`, `zicala.zm` i `zicala.lang` sada su deklarirani u `storageKeys`.
- 1.2.7 — 23. 10. 2026.: fff-kit 1.2.0: ključevi preglednika sada nose prefiks `zicala.` (`zf` → `zicala.zf`, `zm` → `zicala.zm`, `zs` → `zicala.zs`); stari se automatski migriraju pri pokretanju (i nakon uvoza stare sigurnosne kopije .fff.json), pa se favoriti, dodane poslovice i veličina teksta čuvaju. Preostali ključ probe dostupnosti `z` više se ne upisuje (i uklanja se ako postoji). Rumunjski rječnik sada ima i poruku `edRo` (rječnici su simetrični na svih 8 jezika).
- 1.2.5 — 22. 10. 2026.: fff-kit 1.1.4: dodirne površine i najmanja veličina teksta; ispravljene dodirne površine/tekst
- 1.2.4 — 22. 10. 2026.: fff-kit 1.1.2: PBKDF2 600 000 iteracija, zaštita od clickjackinga.
- 1.2.3 — 22. 10. 2026.: **ispravak**: gumb „Kopiraj” sada prati odabrani jezik.
- 1.2.2 — 19. 10. 2026.: svih 549 SWOT / TOWS analiza prevedeno je na en, fr, it, es, pt, de, hu; bilješke više ne govore da ostatak ostaje na rumunjskom. Poslovice ostaju na rumunjskom.

- 1.1.0 — 14. 10. 2026.: sigurnosna kopija i označavanje podataka (fff-kit).

- 1.0.0 — 12. 10. 2026.: verzija i datum posljednjeg ažuriranja prikazuju se u aplikaciji (prva numerirana verzija; u informacijskoj kartici ispod popisa).

Runda 7:
- **Uvoz:** gumb „Uvezi (izvezenu datoteku)” čita `zicala-export.txt` (odjeljci `FAVORITE` i `ADĂUGATE DE MINE`) i **dodaje** favorite (samo za poslovice koje postoje u zbirci ili su upravo uvezene) te nove vlastite poslovice; ništa ne briše, zanemaruje duplikate, poštuje ograničenja (8–300 znakova, datoteka ≤ 200 KB) i prikazuje koliko je dodano/preskočeno. Ranije se izvoz nije mogao ponovno učitati (podaci se nisu mogli prenositi između preglednika). CSP hash ponovno izračunan; axe-core = 0 povreda pri 1280 i 360 px.
- Sadržaj (poslovice, SWOT/TOWS) nije mijenjan.

Runda 6:
- Novo: „Kopiraj” u svakom retku, A− / A+, prečaci `/` i `R`, „Ispiši popis” s oblikovanjem za ispis. CSP: skripta je sada dopuštena putem hasha umjesto `'unsafe-inline'`. SWOT/TOWS ploče koriste `h3` (ispravan redoslijed naslova); popis kategorija više ne prelazi širinu zaslona od 360 px s povećanim tekstom. Snimka zaslona osvježena.
- Rutinska provjera: axe-core = 0 povreda pri 1280 i 360 px, 0 JS pogrešaka, bez vodoravnog prelijevanja; poslovica dana računa se iz lokalnog datuma pa ne treba ažuriranje. Bez promjena koda.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Sažetak

ZICALA je zbirka od 550 rumunjskih poslovica u jednoj datoteci, izvan mreže: poslovica dana, nasumični izbor (Fisher–Yates), pretraživanje neosjetljivo na dijakritike, favoriti i poslovice koje dodaje korisnik (localStorage, s elegantnim rezervnim rješenjem). Ne šalje mrežne zahtjeve (stroga CSP) i ne traži dopuštenja. SWOT/TOWS ploče uz svaku poslovicu uredničke su interpretacije uz pomoć umjetne inteligencije, a ne znanstveni izvori. Navođenje izvora je opće; podrijetlo pojedinih stavki nije zabilježeno. Licencija još nije deklarirana.
