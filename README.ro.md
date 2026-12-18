# ZICALA — proverbe românești

[English](README.md) · **Română** · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versiune:** 2.3.4 · **Ultima actualizare:** 2026-11-30

**Stare:** stabil · **Offline:** complet (fără cereri în rețea)

Limbile interfeței: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Colecție de 550 de proverbe și zicători românești într-un singur fișier HTML: proverbul zilei, tras la sorți, căutare, favorite și comentarii SWOT / TOWS.

**Live:** https://chiuta.github.io/Zicala/

![Captura de ecran](screenshot.ro.png)

## Ce este

ZICALA este o aplicație offline („fără frontiere”, trade-free): fără cont, fără urmărire, fără apeluri de rețea. Proverbele sunt grupate în 13 categorii (11 tematice, „Din culegerea Hințescu (selecție)” și „Alte culegeri online (selecție)”).

## Funcții

- Proverbul zilei: ales determinist după data locală; într-un ciclu de 550 de zile nu se repetă niciunul.
- „Trage la sorți”: parcurge toate proverbele în ordine aleatorie (amestecare Fisher–Yates), fără repetări până se termină tururile; buton „Copiază”.
- **Căutare după temă (2.1.0):** câmpul de căutare potrivește și *numele temei* (în română și în limba interfeței) pentru cele 11 categorii tematice: „răbdare”, „familie” sau „patience” listează proverbele temei, nu doar pe cele care conțin cuvântul. Lista de categorii și panoul „Înrudiri” (același gând în celelalte 7 limbi) existau deja.
- **Căutare după culegere (2.2.0):** câmpul potrivește și numele celor două culegeri-sursă: „hintescu” listează exact selecția din culegerea Hințescu, „culegeri online” selecția „Alte culegeri online”. Textul de ghidaj spune acum „un cuvânt, o temă sau o culegere”.
- Căutare pe cuvinte (toate cuvintele trebuie să apară), insensibilă la diacritice și la majuscule: „tacerea” găsește „Tăcerea”.
- Filtru pe categorie și pe favorite; listă afișată progresiv (60 de rânduri, „Arată încă”).
- Favorite (★) și proverbe proprii (adăugare/ștergere), salvate local.
- Export al favoritelor și adăugirilor într-un fișier text și import al aceluiași fișier (adaugă, nu înlocuiește).
- „Copiază” pe fiecare proverb din listă; mărimea textului A− / A+ (4 trepte, memorată local); scurtături de tastatură: `/` pentru căutare, `R` pentru „Trage la sorți” (nu se declanșează când scrii într-un câmp).
- Tipărire: „Tipărește lista” (sau Ctrl/Cmd+P) tipărește toată lista filtrată curentă (de exemplu doar favoritele), alb-negru, fără butoane.
- **Jocul zilei (2.0.0):** două jocuri generate zilnic, determinist, din cele 550 de proverbe — „Potrivire” (6 proverbe tăiate în două, de reunit) și „Cuvinte încrucișate” (grilă generată, cu indicii de tip proverb fără un cuvânt); „Altă rundă” aduce alte jocuri, rezolvarea zilei se bifează local.
- **Înrudiri (2.0.0):** pentru fiecare proverb, același gând în celelalte 7 limbi și până la 3 proverbe apropiate ca sens, stabilite automat după traduceri — interpretare editorială, nu sursă paremiologică.
- **Cărți tipăribile și notificare locală (2.0.0):** „Tipărește cărți” (8 pe pagină, din lista curentă) și „Notificare zilnică” (apare când deschizi aplicația într-o zi nouă; nu se trimite nimic prin rețea).
- Pentru fiecare proverb, un panou „SWOT / TOWS” (interpretare editorială, vezi mai jos).

## Sursele proverbelor (fișă bibliografică)

- **Categoria Hințescu:** I. C. Hințescu, *Proverbele româniloru*, Sibiu, Editura și tiparulu tipografiei eredei de Closius, 1877, VIII + 210 p. (înregistrare din depozitul digital al Bibliotecii Centrale Universitare Cluj, https://dspace.bcucluj.ro/handle/123456789/78917, verificată la 27.10.2026). Textul din aplicație a fost preluat de pe ro.wikisource.org, cu ortografia actualizată; **ediția după care urmează acea transcriere nu a fost verificată** (de verificat).
- **Categoria „Alte culegeri online”:** sursa exactă a fiecărui proverb nu este înregistrată (surse generale: ppli.ie, digitalpedia.ro, Enciclopedia comunei Șerbănești, proverbesicitate.blogspot.com, adevarul.ro). Nu se atribuie nicio ediție sau vreun autor.
- **Primele 11 categorii:** colecție de bază din tradiția orală; nu se atribuie nicio sursă. Proverbele populare sunt anonime.
- Aceeași fișă apare în aplicație („Surse, drepturi și avertisment…”, 8 limbi).

## Manual de utilizare

1. Deschide pagina; „Proverbul zilei” apare sus.
2. Apasă „Trage la sorți” pentru un proverb aleatoriu; „Favorit” îl salvează.
3. Scrie în „Caută” unul sau mai multe cuvinte; alege categoria sau „Favorite” din liste.
4. Apasă „SWOT / TOWS” lângă un proverb pentru a deschide sau închide comentariul.
5. Scrie un proverb în „Adaugă un proverb al tău” și apasă „Adaugă” (sau Enter); „Șterge” apare doar la proverbele tale.
6. „Exportă favoritele și adăugirile” descarcă `zicala-export.txt`; „Importă (fișierul exportat)” îl reîncarcă (de exemplu într-un alt browser).
7. „Copiază” copiază un proverb; A− / A+ schimbă mărimea textului; „Tipărește lista” pregătește pagina pentru imprimantă (alege mai întâi „Favorite” pentru a tipări doar favoritele).

## Confidențialitate și rețea

- Storage: `localStorage` (cheile `zicala.zf` pentru favorite, `zicala.zm` pentru proverbele adăugate, `zicala.zs` pentru mărimea textului), dacă browserul îl permite; altfel aplicația funcționează, dar nu păstrează datele și te avertizează. Nu se folosesc cookie-uri, `sessionStorage` sau IndexedDB.
- Rețea: niciun apel extern. Pagina are o politică CSP (`default-src 'none'`, scripturi doar pe bază de hash, fără `'unsafe-inline'` pentru script) care blochează orice conexiune sau resursă externă. Numele site-urilor din secțiunea „Surse” sunt doar text, nu linkuri.
- Permisiuni ale browserului: niciuna.

## Limite și avertismente

- Proverbele în sine sunt date în română, limba originală. Comentariile SWOT / TOWS există în toate cele 8 limbi (toate cele 549 de analize sunt traduse); traducerile sunt automate, **neverificate de vorbitori nativi**, iar comentariile care ating bani, sănătate, siguranța copiilor sau alcool (și câteva despre moarte sau doliu) **necesită revizie de specialitate**; aplicația nu adaugă niciun sfat.
- **SWOT / TOWS sunt interpretări editoriale**, generate asistat de AI, ca exercițiu de reflecție. Nu sunt surse paremiologice sau istorice; sensul, originea („biblică”, „latină”) și atribuirile pot fi inexacte. Nu înlocuiesc sfatul medical, juridic sau financiar.
- Colecția nu este exhaustivă. Pentru categoria „Alte culegeri online” sursa exactă a fiecărui proverb nu este înregistrată (surse generale: ppli.ie, digitalpedia.ro, Enciclopedia comunei Șerbănești, proverbesicitate.blogspot.com, adevarul.ro). Categoria „Hințescu” provine din I. C. Hințescu, *Proverbele românilor* (via ro.wikisource.org, ortografie actualizată).
- Proverbele populare sunt anonime, din tradiția orală; comentariile și aranjările unor culegeri moderne pot fi protejate. Pentru corecții sau retrageri: alexio@trom.tf.
- Unele proverbe vechi conțin stereotipuri sau limbaj depășit; sunt păstrate ca documente de limbă, nu ca îndemnuri.

## Rulare locală / offline

Descarcă `index.html` și deschide-l în browser; nu are nevoie de server sau de internet.

## Licență

Proiectul este publicat sub **licența Apache-2.0** (vezi fișierul `LICENSE`). Textele proverbelor au sursele descrise în secțiunea de surse.

## Istoric / Changelog

Jurnal complet: [`CHANGELOG.md`](CHANGELOG.md).

### 2.1.0 — 2026-10-27 (anterior: v2.0.0)
- Nou: căutare după temă; fișa bibliografică a culegerii Hințescu în secțiunea „Surse” (8 limbi); textul de ghidaj al căutării actualizat.

- 1.2.8 — 2026-10-23: audit: limba interfeței se păstrează acum sub `zicala.lang` (folosea cheia fără prefix `lang`, comună tuturor aplicațiilor de pe aceeași origine `chiuta.github.io`); o valoare `lang` existentă este citită în continuare ca rezervă și nu este ștearsă. `zicala.zf`, `zicala.zm` și `zicala.lang` sunt acum declarate în `storageKeys`.
- 1.2.7 — 2026-10-23: fff-kit 1.2.0: cheile din browser poartă acum prefixul `zicala.` (`zf` → `zicala.zf`, `zm` → `zicala.zm`, `zs` → `zicala.zs`); cele vechi sunt migrate automat la pornire (și după importul unei copii .fff.json vechi), deci favoritele, proverbele adăugate și mărimea textului se păstrează. Cheia-sondă `z`, rămasă din testul de disponibilitate, nu se mai scrie (și se șterge dacă există). Dicționarul românesc are acum și mesajul `edRo` (dicționarele sunt simetrice în toate cele 8 limbi).
- 1.2.5 — 2026-10-22: fff-kit 1.1.4: ținte tactile și text minim; ținte tactile/text corectate
- 1.2.4 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600 000 de iterații, protecție anti-clickjacking.
- 1.2.3 — 2026-10-22: **remediere**: butonul „Copiază” urmează acum limba aleasă.
- 1.2.2 — 2026-10-19: toate cele 549 de analize SWOT / TOWS sunt traduse în en, fr, it, es, pt, de, hu; notele nu mai spun că restul rămâne în română. Proverbele rămân în română.

- 1.1.0 — 2026-10-14: Copie de rezervă și etichetare date (fff-kit).

- 1.0.0 — 2026-10-12: versiunea și data ultimei actualizări sunt afișate în aplicație (prima versiune numerotată; în cardul informativ de sub listă).

Runda 7:
- **Import:** butonul „Importă (fișierul exportat)” citește `zicala-export.txt` (secțiunile `FAVORITE` și `ADĂUGATE DE MINE`) și **adaugă** favoritele (doar pentru proverbe existente în colecție sau tocmai importate) și proverbele proprii noi; nu șterge nimic, ignoră duplicatele, respectă limitele (8–300 de caractere, fișier ≤ 200 KB) și afișează câte au fost adăugate/omise. Înainte, exportul nu putea fi reîncărcat (datele nu se puteau muta între browsere). Hash-ul CSP recalculat; axe-core = 0 violări la 1280 și 360 px.
- Conținutul (proverbe, SWOT/TOWS) nu a fost modificat.

Runda 6:
- Nou: „Copiază” pe fiecare rând, A− / A+, scurtături `/` și `R`, „Tipărește lista” cu stil de tipărire. CSP: scriptul este acum permis prin hash în loc de `'unsafe-inline'`. Panourile SWOT/TOWS folosesc `h3` (ordine corectă a titlurilor); lista de categorii nu mai depășește ecranul de 360 px la text mărit. Captura de ecran reîmprospătată.
- Verificare de rutină: axe-core = 0 violări la 1280 și 360 px, 0 erori JS, fără depășire orizontală; proverbul zilei se calculează din data locală, deci nu necesită actualizare. Fără modificări de cod.

## Autor

Alexio — Alexandru-Ionuț Chiuță, contact: alexio@trom.tf

## Rezumat

ZICALA este o colecție offline, într-un singur fișier, de 550 de proverbe românești: proverbul zilei, extragere aleatorie (Fisher–Yates), căutare insensibilă la diacritice, favorite și proverbe adăugate de utilizator (localStorage, cu rezervă elegantă). Nu face cereri de rețea (CSP strict) și nu cere permisiuni. Panourile SWOT/TOWS pentru fiecare proverb sunt interpretări editoriale, asistate de AI, nu surse academice. Atribuirea surselor este generală; proveniența fiecărui element nu este înregistrată. Nicio licență declarată încă.
