# Jurnal de modificări — ZICALA

## 2.4.0 — 2026-11-29

- Nou: fila „Ghicește sfârșitul” în „Jocul zilei”: 5 întrebări, fiecare cu începutul unui proverb și 4 variante de sfârșit (lungimi apropiate); după alegere se arată proverbul întreg. Runda zilei e aceeași pentru toți (sămânță din dată); „Altă rundă” aduce altele. Fără clasament: scorul se vede doar la sfârșitul rundei și nu se salvează; se păstrează doar marcajul „rezolvat azi” (✓), în cheia existentă `zicala.zg`.
- Nou: „Card de partajat” la „Tras la sorți”: imagine PNG 1080×1350 desenată local pe `<canvas>` (proverb, traducerea în limba curentă dacă există, tema/culegerea), cu „Descarcă PNG” și, unde browserul permite partajarea de fișiere, „Partajează”. Nu se trimite nimic prin rețea. Partajarea de fișiere (`navigator.share` cu `files`) nu a putut fi verificată pe un dispozitiv real; descărcarea e testată.
- Textele noi au toate cele 8 limbi (fr/it/es/pt/de/hu asistate de AI, neverificate de vorbitori nativi).
- Teste noi: `tests/ghiceste-card.test.mjs`.

## 2.3.3 — 2026-11-20

- fff-kit 1.8.1: când `localStorage`/`sessionStorage` aruncă sau lipsesc (cookie-uri și date de site blocate, WebView fără stocare, `<iframe sandbox>`), kitul pune în loc o stocare în memorie, iar pagina pornește în loc să se oprească; datele nu se păstrează după închiderea paginii
- fff-kit 1.8.1: ghidajul care mărește controalele mici la 44 px măsoară acum și lățimea corpului paginii și a părintelui, deci un rând de butoane nu mai poate ieși din ecran (grupul rămâne neatins când mărirea l-ar depăși)

## 2.3.2 — 2026-11-17

- Compatibilitate cu browsere mai vechi (Chrome/Edge 55+, Firefox 52+, Safari 10.1+/iOS 10.3+): kitul 1.8.0 aduce stratul de compatibilitate (rezerve pentru API-urile care lipsesc în motoarele vechi), iar sintaxa JavaScript mai nouă decât ES2017 a fost înlocuită cu forme echivalente acolo unde exista; expresiile regulate noi și `import()` trec prin rezerve. Fără modificări de funcționalitate intenționate. Verificat cu parser ES2017 și într-un motor vechi simulat, nu pe dispozitive reale.

## 2.3.1 — 2026-11-15

- Nou: butoane de distribuire pe rețele sociale (vertical, pe marginea din stânga; fără scripturi externe, doar linkuri deschise la clic); bara de zoom cu lupă și „potrivire ecran” revine pe marginea din dreapta, centrată pe verticală; corectat afișarea suprapusă la zoom mare (panourile cu înălțimi în vh/vw nu mai ies din ecran).

## 2.3.0 — 2026-11-15

- Nou: accesibilitate pe toate ecranele — butonul „Aa” (mărimea textului, contrast ridicat, fără animații, text lizibil, linkuri subliniate, citire cu voce), săgeata „Înapoi sus” și „Sari la conținut”; fereastra se potrivește mereu ecranului; zoom-ul cu lupă și „potrivire ecran” stau acum pe marginea din stânga (fff-kit 1.6.0).

## 2.2.8 — 2026-11-15

- Nou: texturi fractale hiper-detaliate (fff-texturi 1.1.2) — fundalul și suprafețele mari (carduri, panouri, antete, butoane; filele și dialogurile ascunse la încărcare, când se deschid) primesc un material generat local (WebGL2, fără rețea și fără imagini), care se repetă fără cusătură; culorile aplicației rămân ale ei. Se oprește din dialogul „Transparență” sau cu `?notex=1`.

## 2.2.3 — 2026-11-08
Doar documentare: README (8 limbi) — licența e MIT (există `LICENSE`), nu «nedeclarată».

## 2.2.0 — 2026-11-02 (reîmprospătare kit)

- Nou (kit): **Sincronizare între dispozitive** (`FFF.sync`) — în dialogul «Transparență» (clic pe versiune → Copie de siguranță): conectezi două dispozitive direct (WebRTC, cod/QR, fără server și fără cont) și își schimbă datele aplicației; cea mai recentă valoare câștigă, secretele (chei API, parole) nu se trimit, ștergerile nu se propagă. Aplicarea trece prin importul kitului (confirmare, chei permise, rollback).
- Nou (kit): **Istoric local — «mașina timpului»** (`FFF.history`) — instantanee automate ale datelor (IndexedDB, fără secrete), diferență față de starea curentă și restaurare reversibilă; «Șterge datele aplicației» șterge și istoricul.
- Module adăugate: `qr`, `p2p`, `sync`, `history` (+~140 KB). Versiunea aplicației nu se schimbă.

## 2.2.0 — 2026-10-27

Anterior: v2.1.0. Recenzie 2 (2026-10-27).

- Căutare după culegere: câmpul de căutare potrivește acum și numele celor două culegeri-sursă (rămăseseră excluse în 2.1.0): „hintescu” listează exact selecția Hințescu, „culegeri online” selecția „Alte culegeri online” (în limba interfeței: de ex. „collection”). Doar numele culegerii; nu se atribuie nicio sursă proverbelor individuale.
- Textul de ghidaj al căutării („cuvânt, temă sau culegere”) în 8 limbi (fr/it/es/pt/de/hu asistate de AI, neverificate de vorbitori nativi).
- Test nou `tests/cautare-culegere.test.mjs`. Hash-ul CSP recalculat; versiunea aliniată.
- README: EN/RO actualizate; fr/it/es/pt/de/hu doar versiunea și data.

Nu s-a implementat: corespondențe suplimentare în alte limbi (nu există surse verificabile pentru echivalente noi; panoul „Înrudiri” din 2.0.0 rămâne cum era); sursă per proverb pentru „Alte culegeri online” (nu e înregistrată); licență (autorul nu a declarat-o).

## 2.1.0 — 2026-10-27

Anterior: v2.0.0. Recenzie 2026-10-27.

- Nou: căutare după temă. Câmpul de căutare potrivește și numele temei (română + limba interfeței) pentru cele 11 categorii tematice (categoriile „Hințescu”, „Alte culegeri” și proverbele proprii nu se potrivesc după nume). Test manual: „rabdare” → 13 rezultate, „familie” → 6.
- Surse: fișă bibliografică pentru culegerea Hințescu în secțiunea „Surse, drepturi și avertisment” (cheia `srcP4`, 8 limbi): I. C. Hințescu, *Proverbele româniloru*, Sibiu, tipografia eredei de Closius, 1877, VIII + 210 p., după înregistrarea BCU Cluj (dspace.bcucluj.ro, verificată la 27.10.2026). Ediția după care urmează transcrierea de pe ro.wikisource.org rămâne neverificată și este marcată astfel.
- Textul de ghidaj al câmpului de căutare („cuvânt sau temă”) în 8 limbi.
- README (EN/RO): „Stare: stabil”, „Offline: complet”, secțiunea „Sursele proverbelor”.
- Hash-ul CSP al scriptului principal recalculat; versiunea aliniată (`app.json`, `fff-info`, `sw.js`, subsol).

Nu s-a implementat: corespondențe suplimentare în alte limbi (panoul „Înrudiri” cu cele 7 limbi există deja din 2.0.0); atribuirea unei surse pentru fiecare proverb din „Alte culegeri online” (sursa exactă nu e înregistrată și nu a putut fi stabilită); atribuiri de proverbe nevalidate.
