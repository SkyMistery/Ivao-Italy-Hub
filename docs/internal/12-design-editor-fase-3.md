# IVAO Division Hub — Design dell'editor (fase 3)

**Data:** 31 ottobre 2026, fase di test, fase 3 della nota `2026-10-22-il-piano-dopo-la-prova-dello-staff` (§4.A, §4.B, §5 riga 3
e le risposte di Carmine del §7).
**Stato:** **approvato.** Le sette domande del §8 **le ha decise Carmine in chat al master, 31 ottobre 2026**, ognuna con l'opzione
raccomandata (§9). Il codice comincia dopo il merge di #420 e di questo documento, nell'ordine del §7, una sessione per pezzo.
**La fase è chiusa il 16 novembre 2026**: diciassette PR su diciassette, l'ultima la 3.14 (#523); com'è andata, in fondo al §7 (piano 1.56).
**Classificazione** (`CLAUDE.md` §5): **(c)**, funzioni nuove dell'editor e dei blocchi del nucleo. Questo documento è la nota della
fase: ogni pezzo dice quale meccanismo estende, quali file del nucleo tocca e se chiede una nota sua.
**Che cosa tocca:** il nucleo del browser (`web/src/features/content/`, `web/src/blocks/`, `web/src/shared/forms/`, tre componenti
dell'elenco chiuso — `MediaPicker`, `MarkdownContent`, `StaffSidebar` — che cambiano senza che l'elenco cresca), tre punti del nucleo
del server (la busta dei blocchi, la pubblicazione, le postazioni ATC) e `docs/UI-GUIDELINES.md` per le due regole che Carmine ha
cambiato il 22 ottobre. Una migrazione, additiva (§6.8).

## 0. Perimetro

**Dentro**, nell'ordine in cui li dice la nota del 22 ottobre:

- **in testa, «importa da Claude»** (Carmine, 31 ottobre 2026, nota `2026-10-30-una-pagina-scritta-con-claude`, risposta 5): è decisa
  per intero in quella nota e qui non si ripete; il §3 dice solo come si lega al resto della fase;
- **l'editor** (§4.A): sezioni visibili e «+ sezione» (2, 8); la barra dello staff che si chiude e i pannelli allargabili (3, 5); le
  voci ripetute chiuse (IX); media e link più veloci (XXII, XXIII, II); la barra di formattazione con i colori del testo (7);
  l'anteprima in una scheda (6);
- **i blocchi** (§4.B): tabella (X), galleria (XII), immagine (V, risposta (b) di Carmine), domande e risposte (XV), altezza
  dell'interattivo (VIII), allineamento (XIV), etichette dei blocchi di dati (XVI), tabella delle frequenze (XX), pulsanti con la
  scelta della pagina e il controllo della visibilità (II).

**Fuori**: «scrivere nel blocco» (3), la traduzione (4) e le fasce ai lati (10) restano nella fase 7, ognuna con la sua nota; l'albero
del sito e l'indirizzo dal titolo sono la fase 4 (che userà il lettore degli indirizzi del §4.5). Già fatte nella fase 2, e qui non
riaperte: callout, video, loghi, calendario a scelta, coordinamento e «pulsante nel testo» fuori dalla tavolozza (`retired`), la riga
«a che cosa serve» di linkList ed embed (`BlockRegistration.about`), il pubblico di un blocco (#414); l'accento delle icone visibile
(XI) è la #363.

## 1. Che cosa c'è oggi

Letto nel codice di `main` (0.15.0, `b35a1fa3`).

- **L'editor** è `BodyEditor` (`features/content/BodyEditor.tsx`), lo stesso per una pagina e per il briefing di un tour; intorno,
  `ContentEditor` aggiunge metadati, salvataggio, pubblicazione e revisione. Tre colonne **fisse** da `xl` in su,
  `13rem / minmax(0,1fr) / 19rem` (`BodyEditor.tsx:753`): tavolozza, pagina, proprietà (la terza appiccicata in alto).
- **Le sezioni sulla pagina** (`blocks/ContentRenderer.tsx`, `SectionView`): nel modo di composizione hanno solo un contorno al
  passaggio del mouse; il nome compare nella barra (`PickedBar`) **solo quando la sezione è scelta**. «+ sezione» c'è soltanto in fondo
  alla pagina (`AddSectionInvitation`, `ContentRenderer.tsx:211`), e `addSection` aggiunge sempre in coda (`features/content/body.ts:124`).
  Il `title` di una sezione è un testo tradotto che il visitatore non vede mai: è già il nome della sezione nell'editor.
  ⚠️ **Le sottosezioni esistono**, a differenza di quanto dice la nota del 22 ottobre (§4.A): una sezione contiene **righe** (sezioni
  figlie, `section.sections`, «Aggiungi una riga», fino alla profondità che il server accetta, `MAX_ROW_DEPTH`). Quello che non esiste
  sono i blocchi dentro i blocchi.
- **La barra laterale dello staff** (`shared/ui/StaffSidebar.tsx`) monta da sé il `SidebarProvider` di Atmosphere (riga 64): lo stato
  aperto/chiuso non si raggiunge da fuori, e nessuna schermata può chiuderla.
- **Le voci ripetute** (`RepeatableList`, `shared/forms/SchemaForm.tsx:1243`): ogni voce è disegnata aperta, con tutti i campi, frecce e
  «Togli». Una data facoltativa (`Instant`) non ha un modo di essere tolta.
- **Il selettore dei media** (`shared/ui/MediaPicker.tsx`): i 24 file più recenti (`PICKER_PAGE_SIZE`, `features/media/queries.ts`),
  **nessuna ricerca**, nessuna pagina successiva. Il caricamento c'è già (`onUpload`, 11 settembre 2026), sotto la griglia, e prende la
  categoria del campo (#359). Il server sa già cercare per nome del file e testo alternativo e filtrare per categoria
  (`Core/Content/MediaEndpoints.cs:58–62`): la ricerca manca solo nel browser.
- **Gli indirizzi nei blocchi** (`blocks/schemas.ts`: `linkFields` di hero e buttonGroup, `cardGrid`, `logoGrid`) sono testo libero.
  **Il menu ha già la lista degli indirizzi del sito**: pagine pubblicate e in bozza, le schermate dell'applicazione (`SITE_SCREENS`), i
  link della libreria, con il campo `Suggest` del form generato (`routes/_staff/staff.$dept.menu.$id.tsx:96`, `SchemaForm.tsx:525`);
  e il server sa dire se un indirizzo porta da qualche parte (`MenuItemWriteDtoValidator.LeadsSomewhereThisSiteOwnsAsync` e
  `Screens`). Nessuno dei due è usato dai blocchi.
- **Il testo** è Markdown in un `Textarea` (`LocaleFields.tsx:53`), disegnato da `MarkdownContent` (`shared/ui/MarkdownContent.tsx`)
  con `react-markdown` 10.1 **senza plugin** e senza HTML. ⚠️ Quindi il **barrato non c'è** (`~~` è GFM, e GFM non è acceso) e nemmeno
  le tabelle Markdown; sottolineato, colore e allineamento non hanno una sintassi Markdown. Il server toglie il Markdown dal testo
  della ricerca con un filtro piccolo e voluto (`BlockDocumentWalker.Prose`).
- **L'anteprima** (`PreviewFrame`) sta dentro l'editor, a tre larghezze, con il confronto con la versione pubblicata. Non c'è un
  indirizzo che mostri la bozza fuori dall'editor.
- **I blocchi della fase**:
  - `image`: larghezza `third | half | full` (`schemas.ts:95`), nessuno schermo intero;
  - `gallery`: solo griglia, immagini **senza testo alternativo né didascalia**, e il clic apre il file in una scheda — perché quando
    è nata «un dialog sarebbe un componente nuovo» (`schemas.ts:287`); oggi `Dialog` è nell'elenco chiuso;
  - `table`: colonne e righe di celle tradotte, scritte campo per campo nel form generato (`schemas.ts:189`);
  - `accordion`: domanda e risposta in Markdown, `allowMultiple`;
  - `interactive`: ⚠️ **l'altezza viaggia già** — il guscio misura `document.documentElement` con un `ResizeObserver` e la manda alla
    pagina (`Core/Content/EmbedShell.html:221–235`), che la accetta solo da quella cornice e la tiene fra 80 e 2000 px
    (`blocks/blocks.tsx`, `InteractiveBlock`). La barra di scorrimento che lo staff ha visto (VIII) è quindi un difetto, non un pezzo
    mancante;
  - `stats` e `networkStats`: l'etichetta di ogni numero è fissa, dalla chiave della metrica;
  - `frequencyTable`: ogni riga scritta a mano (nominativo, frequenza, tipo, CPDLC, rating come testo libero). Le postazioni della
    divisione ci sono già (`ref_ivao_atc_positions`, `IAtcPositionDirectory.OfDivisionAsync`, `Core/Ivao/AtcPositionDirectory.cs`), ma
    **la frequenza è solo nel JSON grezzo** della riga e `AtcPositionDto` non la porta;
  - l'allineamento: qualche blocco ha il suo nelle `props` (hero `left | center`, buttonGroup `left | center | right`), nessuno comune.
    La busta del blocco ha già due campi di presentazione, `column` e `span`, che il server controlla da un insieme chiuso
    (`BlockDocumentWalker.cs:574`).

## 2. I principi

1. **Un editor, un renderer, un form.** Ogni pezzo allarga uno dei tre; nessuno ne scrive un secondo (`CLAUDE.md` §2). Quello che si
   vede solo mentre si compone vive nel contesto di composizione (`blocks/picking.ts`), che il sito pubblico non monta: la pagina di
   un visitatore resta inerte per costruzione.
2. **Nessun componente nuovo nell'elenco chiuso.** Atmosphere ha già `Collapsible`, `Accordion`, `Carousel`, `ToggleGroup`, `Slider`,
   `Popover`, `Command`; l'elenco ha `Dialog`, `MediaPicker`, `SchemaForm`, `Notice`. I pezzi nuovi sono pezzi interni dell'editor o dei
   blocchi (come `SectionFrame` e `DropZone` oggi), non componenti condivisi.
3. **Il server non legge le `props`.** Quando il server deve controllare qualcosa dentro un blocco, lo fa con una **convenzione del
   nome** della chiave, come già fa per `mediaId` (`docs/UI-GUIDELINES.md`, «How a block names a file»): qui `href` (§5.9).
4. **Un corpo salvato non si riscrive.** Un blocco che cambia forma continua a leggere quella vecchia, e il pannello la traduce
   quando lo apre (immagine, pulsanti).
5. **Ogni proprietà nuova arriva a Claude da sola**: le istruzioni dell'import sono composte dagli schemi zod. ⚠️ Per questo ogni PR che
   cambia uno schema cambia anche l'impronta `rules` della nota del 30 ottobre (§4): un file scaricato prima di quella PR viene rifiutato
   con `content.import.rulesChanged`. È voluto; va detto nelle note di rilascio.

## 3. In testa: importa da Claude

Tutto è nella nota `2026-10-30-una-pagina-scritta-con-claude` (decisa, #420). Qui solo i legami con il resto della fase:

- **Due PR**: (3.0a) «Scarica per Claude» — le istruzioni composte, la frase `blocks.<tipo>.about` per **ogni** blocco con il test che
  la chiede (oggi l'hanno solo i blocchi del §3 della nota del 22 ottobre), la pagina dello stile nelle impostazioni; (3.0b) «Importa da
  Claude» — la lettura, i controlli del browser, gli identificativi.
- **Il lettore degli indirizzi del sito** (§4.5) nasce nella 3.0a, perché le istruzioni elencano «gli indirizzi pubblicati che lo
  staffer può vedere»: è la lista del menu tolta dalla schermata del menu e messa in un posto solo, che poi usano i blocchi e la fase 4.
- **Il controllo dei link dell'import** (nota, §3.5) è nel browser e usa quella lista; il controllo del server (§5.9) arriva dopo e vale
  per ogni salvataggio, a mano o importato.
- **I colori del testo e la sintassi del §4.6** entrano nella parte fissa delle istruzioni quando la loro PR è unita, non prima: le
  istruzioni non promettono a Claude una sintassi che il renderer non conosce.
- **Il modo vecchio di dire una cosa non si perde all'import** (piano 1.52 e 1.53): come l'`align` vecchio di un gruppo di pulsanti
  (3.9), il `width` vecchio di una foto (3.10) passa nel modo nuovo quando il file non scrive quello nuovo, dal blocco del file o
  altrimenti da quello della bozza. ⚠️ **L'impronta `rules` cambia con ogni PR che cambia uno schema** (3.9, 3.10, 3.11, 3.12 —
  la tabella con `rowStyle`, piano 1.54 —, 3.13 — `accordion`, `stats` e `networkStats`, piano 1.55 —, 3.14 — `frequencyTable` con
  `name` e l'annotazione del nominativo, piano 1.56): un file per
  Claude scaricato prima è rifiutato (`content.import.rulesChanged`), e le note di rilascio lo dicono. La nota del 30 ottobre non si
  modifica dopo il merge: questi legami stanno qui.

## 4. L'editor

### 4.1 Le sezioni si vedono, e si creano dove servono (2, 8)

- **Che cosa.** Nel modo di composizione, e solo lì, ogni sezione ha sempre un contorno sottile tratteggiato (pieno quando è scelta) e
  un'etichetta in alto a sinistra: il **numero** fra le sorelle (`2`, e `2.1` per la prima riga della seconda sezione), il **nome** e lo
  **sfondo** — «2 · Regolamenti · sfondo azzurro». Le parole dello sfondo sono quelle che la striscia degli sfondi già usa
  (`content.section.options.background.*`). Fra due sezioni, al passaggio del mouse o con la tastiera, un «**+ sezione**» che la
  inserisce **lì**, alla stessa profondità; dentro una sezione, «+ riga» fa lo stesso per le righe. Il nome è il `title` di oggi, che
  nel pannello diventa «Nome della sezione (lo vede solo chi scrive)».
- **Le sottosezioni** (8): sono le righe, e l'etichetta lo dice («Riga 2.1»). Nel pannello di una sezione una frase sola: «Per mettere
  cose una accanto all'altra usa le colonne; per una parte dentro questa sezione, una riga; per raggruppare, le Schede o le Domande».
  Nessun livello nuovo nel modello.
- **Meccanismo**: il contesto di composizione. `Picking.onAddSection` prende dove (`parentId`, posizione); `addSection` di `body.ts` un
  indice. Le etichette le disegna `SectionView` quando `usePicking()` non è `null`.
- **Dalla barra della sezione** (Carmine, in chat al master il 5 novembre 2026; nota `2026-11-05-le-fessure-e-l-anteprima-vuota`): il modo di inserire
  una sezione o una riga è la barra di quella scelta, sopra e sotto, per ogni sezione e ogni riga. Le strisce fra le sezioni sono la scorciatoia col
  mouse e non rispondono dove non c'è aria. «+ riga» in fondo solo sulle sezioni della pagina.
- **File del nucleo**: `blocks/ContentRenderer.tsx`, `blocks/picking.ts`, `features/content/BodyEditor.tsx`, `features/content/body.ts`,
  i file di lingua. Il server non cambia.
- **Nota sua**: no. **Test**: `blocks.test.tsx` già controlla che la pagina di un visitatore sia inerte — ci si aggiunge che non ha
  etichette; un e2e che inserisce una sezione fra la prima e la seconda.

### 4.2 Più spazio: la barra dello staff si chiude, i pannelli si allargano (3, 5)

- **La barra dello staff.** Il `SidebarProvider` sale da `StaffSidebar` a `StaffLayout`, così lo stato aperto/chiuso — che resta quello
  di Atmosphere, come dice `docs/UI-GUIDELINES.md` §3 — è raggiungibile con `useSidebar()`. L'editor (`BodyEditor`, quindi anche il
  briefing di un tour) la **chiude quando si apre** e la **rimette com'era** quando si esce. Chi la riapre a mano mentre scrive la tiene
  aperta. Fuori dal layout dello staff non fa niente.
- **I pannelli.** Due bordi sottili fra le tre colonne, che si trascinano. Sono separatori veri (`role="separator"`, con il valore
  per un lettore di schermo), si spostano anche con le frecce, e il doppio clic li rimette com'erano. Limiti: tavolozza fra 10 e 20 rem,
  proprietà fra 16 e 36 rem, la pagina mai sotto i 24 rem. Le larghezze sono due variabili CSS della griglia; solo da `xl` in su, perché
  sotto le colonne sono già una sotto l'altra. Le larghezze si **ricordano nel browser** (`localStorage`, dentro un `try/catch`): una
  comodità di chi guarda, non un dato da tenere sul server. È il primo uso di `localStorage` nell'hub: lo dice il codice.
- **La regola delle tre colonne** (`docs/UI-GUIDELINES.md`, «The editor of a page») non cambia: le colonne laterali non si muovono
  quando si cambia modo di guardare la pagina; le muove solo chi trascina.
- **File del nucleo**: `shared/ui/StaffSidebar.tsx` e `app/layouts/StaffLayout.tsx` (cambia dove sta il provider, non che cosa fa: la
  geometria la misura già `e2e/back-office.spec.ts`), `features/content/BodyEditor.tsx` e un pezzo interno nuovo accanto,
  `features/content/PanelSplitter.tsx`. **Nota sua**: no.
- **Com'è andata** (#471): ⚠️ la barra si chiude **prima** che le sezioni siano nel documento: chiuderla con la pagina già lì riapriva la trappola
  dell'anteprima vuota (nota `2026-11-07-la-barra-che-si-chiude-e-l-anteprima-vuota`). `localStorage` non è più il primo uso nell'hub: la 3.0b ci
  tiene gli avanzi di un import; lo è per una comodità di chi guarda.

### 4.3 Le voci ripetute si chiudono (IX)

- **Che cosa.** In ogni elenco di voci del form generato — passi, pulsanti, righe, domande, immagini, e quindi in ogni modulo — una
  voce è una riga chiusa con il numero e il suo **titolo**, le frecce e «Togli»; un clic la apre e chiude quella aperta prima. Il titolo
  è il valore, nella lingua sullo schermo, del primo campo di testo della voce («Voce 3» se è vuoto); un blocco che vuole un altro campo
  lo dice con `.meta({ entryTitle: true })`. Una voce **nuova** nasce aperta; una voce con un **errore** si apre da sola, perché un
  errore dentro una voce chiusa è un errore che nessuno vede (i percorsi di `useProblemDetails` dicono già quale voce).
  **Un elenco che all'apertura del form ha una voce sola la mostra aperta** (Carmine, in chat al master il 5 novembre 2026, «Sì, aperta»; nota
  `2026-11-05-la-voce-sola-nasce-aperta`).
- **La data che si toglie**: un campo data facoltativo (`Instant`) ha «Togli la data» accanto. La stessa correzione vale per enum, icona e media
  (nota `2026-11-06-il-campo-rimesso-a-niente`).
- **Meccanismo**: il form generato (`SchemaForm`), con `Collapsible` di Atmosphere. **File**: `shared/forms/SchemaForm.tsx`,
  `shared/forms/schema.ts` (l'annotazione), i file di lingua. **Nota sua**: no.
- ⚠️ **Tocca ogni form di ogni modulo.** Gli e2e che aggiungono una voce e la scrivono continuano a funzionare (la voce nuova è aperta);
  quelli che **modificano una voce che c'era** devono aprirla prima. La PR gira tutta la batteria e conta quali spec cambiano: quelle di
  Eventi e Training sono di `dalberone`, e la PR glielo dice prima, sulla PR, invece di cambiarle da sola.

### 4.4 Media più veloci (XXII, XXIII)

- **Cerca.** In cima a `MediaPicker` una casella di ricerca (`q`, sul nome del file e sul testo alternativo, la ricerca che il server
  ha già) e la scelta della categoria fra quelle chiuse della #359, salvo quando il campo ne chiede una sola (i loghi); sotto la
  griglia, «Mostra altri» (la pagina successiva della stessa lettura).
- **Carica qui.** Il caricamento c'è dal 11 settembre, ma sta sotto 24 miniature e lo staff non l'ha visto: sale in cima, accanto alla
  ricerca, e accetta un file **trascinato** sulla griglia. Il file caricato è già scelto (com'è oggi) e la miniatura dice «testo
  alternativo da scrivere» con il link alla sua scheda nella libreria. Il testo alternativo del blocco resta del blocco
  (`docs/UI-GUIDELINES.md`, decisione del 6 settembre 2026).
- **File del nucleo**: `shared/ui/MediaPicker.tsx` (componente dell'elenco chiuso: cambia, non si aggiunge), `features/media/queries.ts`
  (`mediaPickerQuery` prende la ricerca e la pagina). Il server non cambia. **Nota sua**: no.

### 4.5 Scegliere una pagina invece di scriverne l'indirizzo (II, XXIII)

- **Un lettore solo degli indirizzi del sito**: la lista che oggi costruisce la schermata del menu (pagine raggruppate per dipartimento,
  bozze segnate, schermate dell'applicazione, link della libreria) esce dalla rotta e va in `features/content/siteAddresses.ts`; il
  menu la usa da lì. Nasce nella PR 3.0a (§3).
- **Nei blocchi**: un campo indirizzo dei blocchi si annota `.meta({ address: true })` (`linkFields`, `cardGrid`, `logoGrid`, `cta`
  ritirato compreso); `BlockProperties` lo trasforma in `suggestions`, come già fa per le collezioni (`suggestCollections`). Il campo
  resta **aperto**: si sceglie una pagina dall'elenco, oppure si scrive un indirizzo di fuori (§9, risposta 5).
- **File del nucleo**: `shared/forms/schema.ts` (l'annotazione), `features/content/BlockProperties.tsx`, `blocks/schemas.ts`, la rotta del
  menu. **Nota sua**: no. Il controllo che l'indirizzo porti a una pagina che esiste è il §5.9.

### 4.6 La barra di formattazione e i colori del testo (7)

- **Dove.** Sopra ogni campo che il renderer disegna con `MarkdownContent`. Non si deduce da `multiline` (anche un testo semplice va a
  capo): i campi si annotano `.meta({ markdown: true })` e la barra compare lì, in `LocaleFields`. Oggi sono quattro: il testo di
  `text`, il corpo di una scheda (`tabs`), la risposta di `accordion`, il messaggio di `welcome` (`blocks/blocks.tsx`,
  `blocks/personal.tsx`). ⚠️ Il testo di `callout`, `hero`, `timeline`, `cardGrid` e `iconGrid` è disegnato **come testo semplice**:
  un asterisco lì resta un asterisco, e la barra non ci va. Il callout è quello dove lo staff la cercherà: passa a `MarkdownContent`
  nella stessa PR (un callout è prosa); gli altri restano testo, perché sono righe brevi dentro un disegno.
- **Che cosa fa.** Grassetto, corsivo, barrato; elenco puntato e numerato, rientra ed esci (gli elenchi annidati); link, con la scelta
  della pagina del §4.5; il colore. ⌘B e ⌘I. La barra **scrive Markdown** intorno alla selezione del campo: chi scrive vede ancora il
  testo con i segni, e la pagina accanto lo disegna. Scrivere nella pagina senza segni è il pezzo 3, nella fase 7.
- **Il barrato** chiede GFM: `remark-gfm` entra in `MarkdownContent`, con `allowedElements` che tiene fuori le tabelle Markdown (una
  tabella è il blocco tabella).
- **Il colore di una parola** (risposta 1 di Carmine): un **insieme chiuso**, scritto con la sintassi delle direttive
  (`remark-directive`), dove il nome è il colore: `:ocean[parola]`. Un nome fuori dall'insieme si disegna come testo semplice. Ogni
  colore è una coppia chiaro/scuro di token del marchio, e dentro uno sfondo scuro prende il valore scuro per costruzione (la classe
  `dark` degli sfondi scuri).
  - **Quali** (§9, risposta 3): `brand` (blu), `ocean` (azzurro), `aurora` (verde acqua) e `danger` (rosso, per un avviso), ognuno
    con il tono che arriva a 4,5 : 1 su tutti gli otto sfondi nei due temi. L'**arancione resta fuori**: `docs/UI-GUIDELINES.md`
    misura `artifice-low` a 3,7 : 1 sullo sfondo `accent` e `artifice-dark` a 3,2 : 1 sul bianco. ⚠️ Se la misura dice che un tono
    di questi quattro non ci arriva su uno sfondo, la PR si ferma e lo dice: non si toglie lo sfondo e non si abbassa la soglia.
  - **La misura** la fa `e2e/contrast.spec.ts`, che già misura i grigi e i titoli: una frase per colore su ogni sfondo, nei due temi.
- **Sottolineato e allineamento** non sono Markdown (§9, risposta 4): **niente sottolineato** — sul sito una parola sottolineata si
  legge come un link — e l'allineamento è quello **del blocco intero** (§5.6); la barra non ha né l'uno né l'altro.
- **La ricerca**: `BlockDocumentWalker.Prose` toglie anche `~~` e le direttive di colore tenendone il testo (`:ocean[parola]` →
  «parola»), con il suo test.
- **Le regole che cambiano** (`docs/UI-GUIDELINES.md`, nella stessa PR): «no free colour» resta, e si aggiunge che **il testo** può
  prendere uno dei colori dell'insieme dalla barra, e nient'altro; l'accento di un blocco resta «graphics only, never a word», perché
  l'accento e il colore del testo sono due insiemi diversi, misurati per due soglie diverse (3 : 1 e 4,5 : 1).
- **File del nucleo**: `shared/ui/MarkdownContent.tsx` (elenco chiuso: cambia), `shared/forms/LocaleFields.tsx`, `shared/forms/schema.ts`,
  `blocks/schemas.ts`, `src/styles/index.css` (le classi dei colori, nessun valore esadecimale), `Core/Content/BlockDocumentWalker.cs`,
  `e2e/contrast.spec.ts`, `web/package.json` (due dipendenze). **Nota sua**: no; la regola cambiata la registra questo documento.
- **Com'è andata** (#474, nota `2026-11-07-la-barra-di-formattazione`): ogni colore è una coppia di token, **tranne il verde acqua sugli sfondi scuri**, che è `aurora-light` col
  40 % di bianco (Carmine, in chat al master il 7 novembre 2026, «(a) schiarito col bianco»). Quattro pacchetti al posto di `remark-gfm` e `remark-directive` interi, perché un corpo
  salvato si disegni come prima (§6). La barra sta su ogni campo disegnato da `MarkdownContent`, anche di un modulo.

### 4.7 L'anteprima in una scheda nuova (6)

- **Che cosa.** «Apri l'anteprima» nella barra dell'editor apre in una scheda nuova la **bozza salvata** disegnata con la cornice del sito
  pubblico (intestazione e piè di pagina), alla larghezza vera della finestra, nella lingua scelta. In cima, una striscia: «Anteprima
  della bozza — i link sono disattivati» e «Aggiorna». Prima di aprirla l'editor salva quello che c'è sullo schermo
  (`autosave.flush`), così la scheda mostra quello che si sta guardando; tornando sulla scheda, la lettura si rifà da sola (TanStack
  Query rilegge quando la finestra torna in primo piano), e «Aggiorna» lo fa a richiesta.
- **I link disattivati**: lo stesso modo del contesto di composizione (il clic preso nella fase di cattura e fermato), senza la
  scelta dei blocchi. Gli interattivi si vedono dalla cornice della bozza (`frameAddress(…, 'draft', …)`), i blocchi di dati sono vivi.
- **Meccanismo**: il renderer unico. Una rotta nuova dietro la guardia dello staff ma con la cornice del sito (le tre ricette del
  design M0 §7.3: layout con guardia, dettaglio con loader), che legge la bozza con la lettura del back office che l'editor usa già
  (`contentQuery`): chi non può modificare la riga non la vede, come oggi.
- ⚠️ **Non è un emulatore** (`docs/UI-GUIDELINES.md`, «The multi-device preview is a max-width»): è la stessa pagina a un'altra
  larghezza; le tre larghezze restano dentro l'editor.
- **File del nucleo**: una rotta in `web/src/routes/`, `features/content/ContentEditor.tsx` (il tasto), `blocks/picking.ts` (il modo
  «solo lettura» del contesto). Il server non cambia. **Nota sua**: no.
- **Com'è andata** (PR 3.7, ramo `feat/editor-preview-tab`): la rotta è `_public/staff.content.$id.preview.tsx`, cioè sotto il layout
  pubblico, che **è** la cornice (intestazione, striscia del traffico, piè di pagina, e il rifiuto disegnato dentro); la guardia dello
  staff è una funzione sola per le due rotte (`routes/-staffGuard.tsx`). Quattro scelte della sessione, nel corpo della PR: (1) la
  scheda si apre **sul clic**, vuota, e va alla bozza dopo `autosave.flush` — una `window.open` dopo un `await` il browser può
  bloccarla; (2) i link fermati sono quelli **di tutta la scheda**, cornice compresa, e **solo i link**: fisarmonica e schede si aprono,
  perché leggerle è lo scopo, e nessun blocco scrive con un clic; (3) notizie e documenti si disegnano con la loro schermata pubblica
  (`PublicEntryScreen`), con la data dell'ultimo salvataggio e senza il piè del documento, che nominerebbe un'edizione che non c'è;
  (4) la lingua scelta vale per ciò che la riga dice, come nell'anteprima dell'editor; la cornice resta nella lingua del sito. Per la
  lingua la barra di `BodyEditor` passa anche `locale` al proprietario; l'indirizzo della cornice di un interattivo porta la versione
  della riga, così si ricarica quando la bozza cambia.

## 5. I blocchi

### 5.1 Tabella (X)

- **Incolla**: «Incolla da Excel» legge dagli appunti un testo con le tabulazioni (Excel, Fogli, Word) e lo trasforma in colonne e righe;
  la prima riga è l'intestazione se lo si spunta. **Importa un file**: CSV, xlsx, ~~ods~~ xls, ods, con SheetJS, che l'hub ha già, dal
  primo foglio che ha qualcosa e con le celle **come il foglio le mostra** (`18:00`, `50%`, la data com'è scritta), non come valore
  (#506, piano 1.54). ⚠️ Il lettore che
  c'è (`readLegFile`) sta nel modulo dei tour, e il nucleo non importa dai moduli: la parte generica («un foglio → righe di celle») sale
  in `web/src/shared/files/sheet.ts` e il modulo la usa da lì. Il codice dei tour è di Carmine: stesso lavoro, commit suo.
  **Crea N × M**: due numeri e un tasto. **Incolla, importa e crea sostituiscono** colonne e righe (la didascalia e lo stile restano),
  senza chiedere conferma, e **ognuno è un passo di Annulla** (`onApplyProps` con `{ step: true }`); la riga sotto i pulsanti dice che
  cosa la tabella ha ora. **I limiti** sono 20 colonne e 200 righe, della griglia e non del blocco: un foglio più grande è rifiutato con
  le sue misure, non tagliato. **Un a capo in una cella diventa uno spazio**; le righe vuote e le colonne vuote in fondo si scartano
  (#506, piano 1.54).
- **Scrivere nella cella** (§9, risposta 1): «Modifica nella griglia» apre una **griglia** in un `Dialog` largo (la misura `wide` del
  `Dialog` del nucleo), una casella per cella
  nella lingua sullo schermo (con le schede delle lingue, `LocaleTabs` del form), che scrive le stesse `props` con lo stesso `onApplyProps`. È un'eccezione
  **dichiarata** del form generato, solo per la tabella, come il campo del codice dell'interattivo (`carriesSource`): la registrazione
  lo dice (`BlockRegistration.editedAsGrid`), e il form generato resta sotto per le colonne e la didascalia. **La griglia lavora su una
  copia** e scrive una volta sola, con «Applica»: chiusa senza applicare non cambia niente (#506, piano 1.54).
- **Le righe**: ~~`rows: 'lines' | 'striped' | 'plain'`~~ **`rowStyle: 'lines' | 'striped' | 'plain'`**, di default ~~quello che si vede
  oggi~~ `lines`, quello che si vede oggi: `rows` è già la lista delle righe (Carmine, in chat al master il 14 novembre 2026, «[Sì,
  rowStyle](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/506#issuecomment-6876652306)»; nota `2026-11-14-la-tabella`, piano 1.54).
- Il testo delle celle resta tradotto (`localized`), quindi un incolla scrive la lingua sullo schermo e le altre restano da scrivere
  (o da far scrivere a Claude, §3).
- **File del nucleo**: `blocks/schemas.ts` (proprietà facoltative in più), `blocks/blocks.tsx` (`TableBlock`),
  `features/content/BlockProperties.tsx`, `shared/files/sheet.ts`, e nel modulo dei tour `legFile.ts`. **Nota sua**: no.
- **Com'è andata** (PR 3.12, ramo `feat/table`, nota `2026-11-14-la-tabella`): una scelta si scosta dalla lettera e l'ha chiesta Carmine
  attraverso il master, le altre sono della sessione. (1) ⚖️ La proprietà è **`rowStyle`** e non `rows`, che è già il nome delle righe;
  stessi valori e stesso default (Carmine, in chat al master il 14 novembre 2026, «Sì, rowStyle»). (2) La fascia di `striped` è il colore del testo al 5 %; l'intestazione tiene la sua linea. (3) La
  griglia è `BlockRegistration.editedAsGrid`, in un `Dialog` del nucleo con una misura nuova, `wide`, con le `LocaleTabs` del form;
  lavora su una copia e scrive con «Applica». (4) Incolla, importa e crea sostituiscono la tabella e ognuno è un passo di Annulla:
  `onApplyProps` prende `{ step: true }`, che chiude la corsa della storia (prima la griglia e l'incolla finivano nello stesso passo).
  (5) Limiti di 20 colonne × 200 righe; righe vuote e colonne vuote in fondo scartate; un a capo in una cella diventa uno spazio; il
  file si legge come il foglio lo mostra, dal primo foglio che ha qualcosa; ⚠️ il testo di un CSV lo decodifica il lettore (UTF-8 senza
  BOM, se no Windows-1252), **e le sue celle sono il testo scritto: niente numeri né date dedotti; un errore di Excel scritto nel CSV
  (`#N/A`) è il suo testo, non una cella vuota** (#507, piano 1.54, nota `2026-11-14-il-csv-e-il-testo-scritto`, decisa dal master), e la data corta di Excel si scrive nell'ordine della lingua della tabella (rilievi 1 e 2 della revisione).
  (6) Il form generato porta `rows` senza disegnarlo e si ridisegna quando la tabella del blocco non è quella che ha scritto lui
  (uno strumento, un Annulla; rilievo 3). (7) Fuori dal design, uguale a prima: ⚠️ una cella vuota ferma la
  pubblicazione. (8) La parte fissa delle istruzioni dice la tabella; ⚠️ l'impronta `rules` cambia. Toccati in più del §5.1:
  `shared/ui/Dialog.tsx`, `shared/modules.ts`, `shared/forms/index.ts`, `features/content/BodyEditor.tsx`, e dopo la revisione
  `shared/i18n/previewLocale.ts` (`useLocaleOnScreen`, la scelta della lingua di `LocaleTabs` presa una volta sola) e
  `flightops/screens/LegImport.tsx` (`SHEET_FILE_TYPES`).

### 5.2 Galleria (XII)

- **Tre modi**: `layout: 'grid' | 'carousel' | 'strip'` — la griglia di oggi; il **carosello** di Atmosphere (~~`Carousel`~~ **i pezzi
  del `Carousel`**, non il composto, che scrive le frecce in inglese e fuori dal blocco — #487, piano 1.53 —, con i tasti avanti e
  indietro, gestiti dalla galleria); la **striscia** che scorre di lato (solo CSS, `scroll-snap`). Le colonne valgono solo per la griglia.
- **Ogni immagine** ha `alt` e `caption`, tradotti e facoltativi. Il testo alternativo mancava: è un difetto di accessibilità che si
  chiude qui.
- **Il clic** apre l'immagine a tutto schermo nel `Dialog` dell'elenco chiuso, con avanti e indietro fra le immagini della galleria; lo
  stesso pezzo dell'immagine (§5.3), scritto una volta nei blocchi. Il commento di `gallerySchema` che lo escludeva si corregge.
- **In stampa** il carosello e la striscia si disegnano come griglia, come le schede si aprono (`PrintContext`).
- **File del nucleo**: `blocks/schemas.ts`, `blocks/blocks.tsx`. **Nota sua**: no.
- **Com'è andata** (#487, ramo `feat/gallery`, nota `2026-11-12-la-galleria`): nove scelte della sessione dentro il §5.2, e nessuna chiede la
  risposta di Carmine. (1) `lightbox` resta il nome e apre il tutto schermo invece del file: nessun corpo salvato si
  sposta, e una galleria senza `layout` è la griglia di prima. (2) `FullScreenPicture` prende l'elenco delle foto e quella cliccata;
  ogni foto è un pulsante suo, così chiudendo il fuoco torna lì; le frecce stanno nella barra sopra la foto e fanno il giro, i tasti
  freccia valgono in tutta la finestra, il numero «2 di 4» si legge quando cambia. (3) Il carosello è fatto dei pezzi di Atmosphere e
  non del suo `Carousel` composto, che scrive le frecce in inglese e fuori dalla colonna; ⚠️ i tasti li gestisce la galleria, perché
  quelli di Atmosphere giravano il carosello anche dalla finestra aperta da una slide (un portale è dentro il carosello per React).
  (4) Cornici ritagliate: quadrate nella griglia, 16:9 nel carosello, 4:3 nella striscia, che mostra il bordo della foto dopo e prende
  il fuoco. (5) Le colonne restano nel pannello con «Solo per la griglia»: il form generato non nasconde un campo secondo un altro.
  (6) Mentre si compone il clic sceglie il blocco; in stampa ogni modo è la griglia. (7) La parte fissa delle istruzioni dice la
  galleria; ⚠️ l'impronta `rules` cambia. (8) Della #378 restano i PDF scelti come foto, che sono di ogni campo di foto. (9) Uno stub
  di `IntersectionObserver` nei test, per il carosello in jsdom.

### 5.3 Immagine: la larghezza trascinando, e a tutto schermo (V, risposta (b))

- **La larghezza** diventa una percentuale della **colonna** in cui sta il blocco: `widthPercent`, da 20 a 100, a passi di 5 (i passi
  sono della maniglia e del cursore; lo schema accetta ogni intero, perché un terzo è 33 — #485, piano 1.53). I limiti
  che la risposta di Carmine chiedeva:
  - **non più larga della sezione**: 100 % è la colonna, e la colonna sta dentro la larghezza della sezione;
  - **non più stretta di un minimo leggibile**: 20 %, e mai sotto i 10 rem (`min-width: min(100%, 10rem)`);
  - **in percentuale, perché segua lo schermo**: e quando la colonna è stretta (una query del contenitore, sotto i 24 rem: un
    telefono, una colonna di un terzo) l'immagine prende tutta la larghezza, qualunque percentuale abbia.
- **I corpi salvati**: `width` (`third | half | full`) resta letto quando `widthPercent` manca — 33, 50, 100 — dal renderer, e il pannello
  lo traduce ~~aprendo il blocco~~ **alla sua prima scrittura sul blocco**, perché aprire un blocco non è una modifica (Carmine, in chat
  al master l'11 novembre 2026, «Sì, come la 3.9»; nota `2026-11-10-la-larghezza-dell-immagine`, punto 1). Nessuna pagina cambia da sola.
- **Trascinando**: sull'immagine scelta, una maniglia sul bordo destro. Mentre si trascina dice la percentuale; un gesto è un passo di
  Annulla (come la larghezza di una tessera della dashboard). La tastiera ha il campo del pannello (un cursore **fuori** dal form generato, che porta la proprietà senza disegnarla:
  `withoutDrawing`, piano 1.53). **Il meccanismo** è generico e
  imita quello delle tessere (`Picking.onSpan`, `ContentRenderer.tsx:379`): una registrazione dichiara
  `resizable: { prop: 'widthPercent', min: 20, max: 100, step: 5 }`, il renderer disegna la maniglia sull'involucro del blocco scelto, e
  l'editor scrive la proprietà. Un visitatore non ha maniglie (il contesto è `null`). Oggi lo dichiara solo l'immagine.
- **Dove sta un'immagine più stretta della colonna**: l'allineamento comune (§5.6).
- **A tutto schermo**: `fullscreen` (sì di default); il clic apre il `Dialog` con l'immagine alla misura della finestra, il testo
  alternativo come nome della finestra, Esc per chiudere.
- **La regola che cambia** (`docs/UI-GUIDELINES.md`, «The width belongs to the section»): resta della sezione; dentro la sua colonna,
  un'immagine ha una larghezza in percentuale entro questi limiti.
- **File del nucleo**: `blocks/schemas.ts`, `blocks/blocks.tsx`, `blocks/ContentRenderer.tsx`, `blocks/picking.ts`,
  `shared/modules.ts` (`BlockRegistration.resizable`), `features/content/BodyEditor.tsx`. **Nota sua**: no.
- **Com'è andata** (#485, ramo `feat/image-width`, nota `2026-11-10-la-larghezza-dell-immagine`): otto scelte, la prima decisa da
  Carmine. (1) Il `width` vecchio si sposta in `widthPercent` **alla prima scrittura** dell'editor sul blocco, non aprendolo, come
  l'allineamento dei pulsanti della 3.9 (§5.6) (Carmine, in chat al master l'11 novembre 2026, «Sì, come la 3.9»). Le altre sette sono
  della sessione. (2) La larghezza la disegna l'involucro del renderer, dentro
  l'allineamento, come l'allineamento; `ImageBlock` non ne ha una sua; `blocks/size.ts` ha le quattro funzioni, sul modello di quelle
  dell'allineamento. (3) Lo schema accetta ogni intero fra 20 e 100: un terzo è 33, e i passi di 5 sono del gesto. (4) Il campo della
  tastiera è uno `Slider` di Atmosphere **fuori** dal form generato, perché il form dal vivo avrebbe riscritto indietro la larghezza della
  maniglia; il form la porta senza disegnarla (`withoutDrawing`). (5) La maniglia è del solo puntatore, sul bordo che si muove (il
  sinistro per un blocco a destra), assente sotto i 24 rem; un gesto è un passo di Annulla con un contatore della pagina (`newGesture`).
  (6) Il tutto schermo è il `Dialog` del nucleo con una misura `screen`; una foto più piccola della finestra resta alla sua misura.
  (7) L'import da Claude porta la larghezza vecchia come porta l'allineamento vecchio; ⚠️ l'impronta `rules` cambia. (8) Le parole di
  `width` escono dai file di lingua. In `docs/UI-GUIDELINES.md` cambia «The width belongs to the section».

### 5.4 Domande e risposte (XV)

È il blocco `accordion` che cresce, non un blocco nuovo; nella tavolozza si chiama «Domande e risposte».

- `title` (facoltativo, sopra le domande: un `h2`, perché ogni domanda è un `h3`), `numbered` (le domande numerate: il numero fa parte
  delle parole della domanda, «1. Quando?»), `initially: 'closed' | 'first' | 'all'` (come si apre la pagina, di default `closed`; `all`
  vale anche «più aperte insieme»). **`allowMultiple` resta**: un corpo salvato con `true` resta a più aperte, e `initially: 'all'` lo
  rende vero qualunque cosa dica (#511, piano 1.55).
- **«Più risposte per domanda»** (§9, risposta 2): la risposta resta **un testo** Markdown, che può avere più paragrafi e un elenco,
  scritto con la barra del §4.6. Nessun elenco di risposte.
- In stampa resta tutto aperto, come oggi.
- **File del nucleo**: `blocks/schemas.ts`, `blocks/blocks.tsx`, i file di lingua. **Nota sua**: no.
- **Com'è andata** (PR 3.13, ramo `feat/questions-and-labels`, nota `2026-11-14-domande-e-risposte-e-le-etichette`): le
  scelte sono della sessione. (1) `allowMultiple` resta, perché un corpo salvato con `true` deve restare a più aperte (principio 4);
  `initially: 'all'` lo rende vero, e la frase sotto la casella lo dice (il form generato ora disegna il suggerimento anche sotto un
  interruttore, `SchemaForm.tsx`). (2) `initially` vale `closed` di default, e anche quando il valore è
  sconosciuto. (3) Il titolo è un `h2`: l'accordion di Atmosphere mette ogni domanda in un `h3`; vuoto, nessun titolo. (4) Il numero fa
  parte delle parole della domanda («1. Quando?»), per il lettore di schermo e per la carta. (5) L'accordion ha una `key` fatta di
  `initially`: la scelta cambiata nell'editor si vede subito. (6) La parte fissa delle istruzioni per Claude dice le domande; ⚠️
  l'impronta `rules` cambia. Toccati in più del §5.4: `blocks/core.ts` (l'esempio della galleria),
  `features/content/claudeInstructions.md`, `shared/forms/SchemaForm.tsx` (il suggerimento sotto un interruttore).

### 5.5 L'altezza dell'interattivo (VIII)

- **Un difetto, non un pezzo nuovo**: l'altezza viaggia già (§1). La PR comincia **riproducendo** la barra sulla pagina che lo staff ha
  provato, con il suo frammento, nell'anteprima locale (`/embed/preview`), e controlla nell'ordine: la barra di scorrimento della cornice
  stessa (il guscio non dice `overflow: hidden` e un pixel di arrotondamento basta), il contenuto posizionato fuori dal flusso o con
  margini negativi (il rettangolo di `documentElement` non lo conta, `scrollHeight` sì), un frammento che usa `100vh` (dentro una
  cornice cresce con la cornice, fino ai 2000 px), un frammento più alto di 2000 px.
- **La correzione** nel guscio: la misura è il più grande fra il rettangolo e `scrollHeight`, e ~~la cornice non scorre mai~~ **nessuna barra fino a 2000 px;
  oltre, la cornice si ferma e la barra resta** (Carmine, in chat al master il 5 novembre 2026, «(c) resta la barra»). La barra la decide la pagina con
  `scrolling`, non il guscio (nota `2026-11-05-l-altezza-dell-interattivo`).
- **Le istruzioni** (`EmbedGuidelines.md`): un paragrafo «Tablet e telefono» — niente altezze in `vh`, niente larghezze in pixel,
  `viewBox` e `flex-wrap`, una prova a 768 px oltre ai 360 che l'anteprima locale già offre. L'import da Claude rimanda a queste
  istruzioni, quindi le legge anche lui.
- ⚠️ Guscio e istruzioni sono risorse incorporate: dopo averli cambiati si ricompila **e si riavvia** l'API (`CLAUDE.md` §2).
- **File del nucleo**: `Core/Content/EmbedShell.html`, `Core/Content/EmbedGuidelines.md`, forse `blocks/blocks.tsx`. **Nota sua**: no.

### 5.6 L'allineamento (XIV)

- **Nella busta del blocco**, accanto a `column` e `span`: `align: 'left' | 'center' | 'right'`, assente = sinistra. Lo disegna
  l'involucro del renderer (il testo e i pezzi stretti — un'immagine, i pulsanti, un video più stretto); lo sceglie il pannello comune
  del blocco con tre icone, accanto a «Sposta nella sezione»; il server lo controlla da un insieme chiuso come `span`
  (`BlockDocumentWalker`, `errors.body.alignUnknown`).
- **Solo dove vuol dire qualcosa**: una registrazione lo dichiara (`alignable: true`) — titolo, testo, callout, immagine, video,
  pulsanti, testimonianza. Una tabella o una griglia di card prendono già tutta la colonna.
- **Niente scritto due volte**: l'`align` di `buttonGroup` è la stessa cosa e passa nella busta — il renderer legge ancora quello delle
  `props` quando la busta non lo ha, il pannello lo sposta ~~aprendo il blocco~~ **alla sua prima scrittura sul blocco**, perché aprire un
  blocco non è una modifica (Carmine, in chat al master il 10 novembre 2026, «Sì, accetto»; nota `2026-11-10-l-allineamento-nella-busta`,
  punto 1). Quello di `hero` resta suo: allinea il contenuto dentro il
  suo sfondo, non il blocco nella colonna.
- **È una modifica del nucleo del server** (la busta): una PR sua, prima dell'immagine (§7), con il test d'integrazione del valore
  rifiutato.
- **File del nucleo**: `blocks/envelope.ts`, `blocks/ContentRenderer.tsx`, `shared/modules.ts`, `features/content/BlockProperties.tsx`,
  `Core/Content/BlockDocumentWalker.cs`, i file di lingua (anche `errors.body.alignUnknown`). **Nota sua**: no, la decide questo
  documento.
- **Com'è andata** (#479, ramo `feat/envelope-alignment`, nota `2026-11-10-l-allineamento-nella-busta`): sei scelte, la prima decisa
  da Carmine. (1) Il pannello **non** sposta l'`align` dei pulsanti aprendo il blocco, che sarebbe una modifica a pagina ferma
  (principio 4, §5.3): lo mostra come quello della busta, e lo sposta con la sua prima scrittura (Carmine, in chat al master il
  10 novembre 2026, «Sì, accetto»). Le altre cinque sono della sessione. (2) L'involucro allinea il testo, spinge
  di lato con i margini un pezzo più stretto della colonna, giustifica una riga `flex` che lo dice con `data-align-row` (i pulsanti, e la
  riga dell'autore di una testimonianza) e porta il pallino di un elenco accanto alle parole; un blocco allineabile non ha un `align` suo,
  e un test lo controlla. (3) Il server rifiuta ogni valore che non sia una delle tre parole, anche un numero. (4) Anche l'import da Claude
  e le istruzioni cambiano, che il §5.6 non nominava: `align` è del file come `column`, solo sui blocchi allineabili, e l'allineamento
  vecchio dei pulsanti non si perde; ⚠️ l'impronta `rules` cambia. (5) Una sezione bloccata si può ancora allineare. (6) Le parole
  `align` di `buttonGroup` escono dai file di lingua.

### 5.7 Le etichette dei blocchi di dati (XVI)

- Ogni voce di `stats` (`metrics[]`) e di `networkStats` (`figures[]`) ha `label`, tradotta e facoltativa: vuota, l'etichetta di oggi.
  L'etichetta di un numero è quella della **prima voce** che lo chiede (#511, piano 1.55). **La richiesta del blocco non porta le
  etichette** (`questionOf`, piano §16 punto 5).
- Un blocco di dati di un modulo che mostra numeri fa lo stesso nel suo schema: ~~i tour sono di Carmine e seguono nella stessa PR se ne
  hanno~~ i tour con la issue #521, una PR a parte (Carmine, 14 novembre 2026, «[Issue a parte per i
  tour](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/511#issuecomment-6883857820)»); ~~gli eventi sono di `dalberone`, a cui va una
  issue: la #518, per `events.atcCoverage` («[Sì a tutte e cinque, come
  raccomandi](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/511#issuecomment-6883307038)»).~~ **nemmeno `events.atcCoverage`
  prende etichette** (la #518 chiusa senza codice, nota `2026-12-24-le-etichette-della-copertura-atc`, piano 1.65, Carmine il 24
  dicembre 2026: «[Sì, nessuna etichetta](https://github.com/SkyMistery/Ivao-Italy-Hub/issues/518#issuecomment-8028932277)»): i
  suoi numeri sono una serie per evento, ognuno dentro una frase con il suo plurale, come nei tour. **I blocchi di dati dei tour non
  prendono etichette** (#526, la #521, nota `2026-11-15-le-etichette-dei-numeri-dei-tour`, piano 1.56, scelta della sessione dentro
  la issue): in `openIssues`, `reviewQueue`, il riepilogo di `myTours` ed `errorCatalog` il numero sta dentro una frase con il suo
  plurale, mai da solo con una parola sotto, e un campo tradotto, una stringa sola, non sa scrivere le due forme del plurale.
  L'etichetta di questo paragrafo è per un numero con una parola sotto. Ridisegnare il riepilogo di `myTours` come tre numeri con la
  parola sotto sarebbe una issue sua, da Carmine. ⚠️ Trovato strada facendo: `blocks.myTours.summary` non ha le forme del plurale
  («1 tour completati»), un difetto delle parole dell'hub ancora senza issue.
- **File del nucleo**: `blocks/schemas.ts`, `blocks/blocks.tsx`. Il server non cambia (non legge le `props`, e il fornitore dei dati
  risponde i numeri, non le parole). **Nota sua**: no.
- **Com'è andata** (PR 3.13, nella stessa nota del §5.4): l'etichetta di un numero è quella della prima voce che lo chiede (il server
  risponde ogni numero una volta); vuota o di soli spazi, la parola dell'hub; vuota in tutte le lingue non si salva nemmeno
  (`writtenValues`), ⚠️ scritta in una lingua sola ferma la pubblicazione come ogni testo tradotto facoltativo. **L'etichetta non va nella richiesta**
  (rilievo 1 della revisione, caso (b) nella nota, §3): `DataBlockView` chiede con `questionOf`, le `props` senza i campi `localized`,
  così un tasto nell'etichetta non fa una richiesta e un blocco senza parole ha la chiave di prima. Toccati in più del §5.7:
  `blocks/data.ts`, `blocks/ContentRenderer.tsx`. ⚖️ I blocchi di dati
  dei moduli che mostrano numeri hanno le stesse etichette, come dice il secondo punto, e `events.atcCoverage` è uno di questi: non in
  questa PR, ma con la issue #518 per gli eventi e la #521 per i blocchi dei tour (Carmine, 14 novembre 2026, nota §2 con i link alle risposte); poi né gli uni né gli altri ne hanno prese (secondo punto, sopra). Il server non è cambiato.

### 5.8 La tabella delle frequenze dalle postazioni dell'hub (XX)

- **La lettura**: `AtcPositionDto` porta la **frequenza**. Una colonna additiva `frequency` di `ref_ivao_atc_positions`, riempita dal
  sincronismo che c'è già (`RefDataSyncJob`, `IvaoAtcPositionReader`): finché il sincronismo non è passato è vuota, e il blocco lo dice.
- **L'elenco con la ricerca**: una lettura del nucleo, `GET /api/atc/positions?q=`, per chi scrive contenuti, in `Core/Ivao/` (le
  postazioni sono dati IVAO: stanno nel suo perimetro, `CLAUDE.md` §3). Nel blocco il nominativo si annota `.meta({ atcPosition: true })`
  e `BlockProperties` lo trasforma in suggerimenti, come le collezioni. Il nome della postazione, il tipo e la frequenza si **copiano**
  nella riga quando la si sceglie. Una postazione che IVAO non elenca si scrive ancora a mano.
- **Copia, non lettura viva** (§9, risposta 6): i valori stanno nella riga del blocco, come oggi. L'editor segnala una riga diversa
  da quello che IVAO dice adesso (la stessa lettura) e offre «**Riallinea**», che la ricopia; un SOP si approva com'è scritto e cambia
  solo quando qualcuno lo ripubblica. Nessun blocco di dati nuovo.
- **File del nucleo**: `Core/Ivao/IvaoAtcPosition.cs`, `Core/Ivao/AtcPositionDirectory.cs`, la configurazione e la migrazione di
  `HubDbContext`, un file di endpoint in `Core/Ivao/`, `blocks/schemas.ts`, `features/content/BlockProperties.tsx`. ⚠️ È un endpoint
  scritto a mano in più: il conteggio per famiglia del §16.6 del piano lo registra. **Nota sua**: no.
- **Com'è andata** (PR 3.14, ramo `feat/atc-frequencies`, nota `2026-11-15-le-frequenze-dalle-postazioni`): le scelte sono della
  sessione. (1) La frequenza è testo con tre decimali (`118.700`), `varchar(8)`; vuota fino al sincronismo, e il pannello lo dice.
  (2) `AtcPositionDto.Frequency` in fondo e facoltativa, e la lettura filtra in memoria `OfDivisionAsync` senza un metodo nuovo
  nell'interfaccia: i test di Eventi la implementano. L'editor legge l'elenco intero una volta. (3) Il form generato ha
  `Suggestion.fills`: scelto dalla lista, un suggerimento scrive i campi accanto; digitato, niente; quello che IVAO lascia vuoto svuota
  la riga (la frequenza dopo il sincronismo). (4) La riga non aveva un nome: ha `name` facoltativo, e la colonna si disegna solo se una
  riga ne ha uno (Carmine, «Sì, il campo name», https://github.com/SkyMistery/Ivao-Italy-Hub/pull/523#issuecomment-6901335039). (5) «Riallinea» per riga, sopra il form; il nome conta
  come differenza solo se scritto, la frequenza come numero. (6) ⚠️ L'impronta `rules` cambia. Toccati in più del §5.8:
  `shared/forms/` (`schema.ts`, `Suggest.tsx`, `SchemaForm.tsx`), `blocks/blocks.tsx`, `blocks/core.ts`, `RefDataSyncJob`,
  `Program.cs`, i file di lingua. Il rilievo 5 della revisione («Riallinea» costruito dalle `props` dell'ultimo disegno) resta com'è,
  con la ragione nella PR. ⚠️ Una tabella già salvata con una postazione senza nota non riceveva le modifiche del pannello per un
  difetto del form generato: lo corregge la #530, unita lo stesso giorno (nota `2026-11-15-il-form-riapre-quello-che-ha-salvato`,
  piano 1.56).

### 5.9 Pulsanti: la pagina scelta, e il controllo della visibilità (II)

- **La scelta**: §4.5.
- **Il controllo**, sul server, **alla pubblicazione** (non a ogni salvataggio: una bozza può puntare a una pagina che uscirà dopo):
  1. **La convenzione**: un indirizzo del sito dentro un blocco si chiama `href`, a qualunque profondità, come un file si chiama
     `mediaId`. Il server non legge gli schemi; legge le chiavi `href` del JSON e i link del Markdown (`[testo](/indirizzo)`), che
     `BlockDocumentWalker` già sa trovare (`LinkPattern`).
  2. **Porta da qualche parte**: un indirizzo che comincia con `/` deve essere una schermata dell'applicazione o un contenuto
     pubblicato. La risposta la dà **un servizio solo** del nucleo, tolto da `MenuItemWriteDtoValidator` (`Screens`,
     `LeadsSomewhereThisSiteOwnsAsync`) e usato dal menu e dalla pubblicazione. Altrimenti: `errors.content.linkNowhere`, con il percorso
     del blocco.
  3. **Non porta a una pagina meno visibile**: la visibilità della pagina di destinazione non è più stretta di quella della riga che
     pubblica (una pagina per tutti non porta a una pagina dello staff): `errors.content.linkLessVisible`. È la stessa regola e lo stesso
     ordine delle visibilità del pubblico di un blocco (#414, `ContentPublishService`, `errors.content.position.blockAudience`).
- **Prima del clic**: i due problemi compaiono anche nell'elenco «che cosa manca per pubblicare» dell'editor (`PublishProblems`, la
  domanda che l'editor fa già al server prima della pubblicazione), accanto al blocco.
- **Gli indirizzi di fuori** non si controllano: non si sa che cosa c'è dall'altra parte.
- **Una foto rimasta da scegliere ferma la pubblicazione**, per ogni pagina, importata o scritta a mano (Carmine, in chat al master il
  5 novembre 2026: «Sì, la ferma»; nota `2026-11-04-le-scelte-dell-import-da-claude`, punto 11). ⚠️ Il server non legge gli schemi, quindi
  da solo non sa quale `mediaId` è obbligatorio: ~~lo dice la 3.15 nella sua nota~~ lo dichiara il blocco in `RequiredMedia` (Carmine, in chat al master il 7 novembre 2026,
  «A, dichiarato in C#»; nota `2026-11-07-la-foto-rimasta-da-scegliere`).
- **Com'è andata** (#473, nota `2026-11-07-le-scelte-del-controllo-dei-link`): una schermata è più delle sei del menu, cioè ogni primo segmento riservato; due pagine nuove
  che si linkano a vicenda non escono insieme, e il controllo ferma anche «Pronta per l'approvazione».
- **È una modifica del nucleo del server**: una PR sua, dopo §4.5, con il test d'integrazione dei due rifiuti.
- **File del nucleo**: `Core/Content/ContentPublishService.cs`, `Core/Content/BlockDocumentWalker.cs`,
  `Core/Content/MenuItemWriteDtoValidator.cs` e il servizio nuovo accanto, i file di lingua del nucleo. **Nota sua**: no per i link, sì
  per la foto rimasta da scegliere (qui sopra).

## 6. Che cosa non cambia

- **Il modello**: `Content → Section → Block`, niente blocchi dentro i blocchi, gli otto sfondi, le quattro larghezze della sezione.
- **Il server non legge le `props`**: gli unici due punti nuovi del server sono un campo della busta (`align`, §5.6) e una chiave per
  convenzione (`href`, §5.9), come `mediaId`.
- **L'elenco chiuso** resta di ventisei componenti: `MediaPicker`, `MarkdownContent` e `StaffSidebar` cambiano dentro.
- **La pubblicazione e l'approvazione**: si aggiungono tre problemi (§5.9), nient'altro.
- **I blocchi già salvati** si disegnano come oggi (immagine, pulsanti); nessuna migrazione dei corpi.
- **Una migrazione sola**, additiva: la colonna `frequency` delle postazioni (§5.8).

## 7. L'ordine delle PR

Una PR per riga, ognuna con la sua versione come le altre (`Directory.Build.props`); l'ordine tiene insieme chi tocca gli stessi file.

| PR | Che cosa | File principali | Dopo |
|---|---|---|---|
| **3.0a** | Scarica per Claude, `about` di ogni blocco, il lettore degli indirizzi (§3, §4.5) | `features/content/`, i file di lingua, la rotta del menu | — |
| **3.0b** | Importa da Claude (§3) | `features/content/` | 3.0a |
| **3.1** | Sezioni visibili, «+ sezione», righe (§4.1) | `ContentRenderer`, `picking`, `BodyEditor`, `body` | 3.0b |
| **3.2** | Barra dello staff e pannelli (§4.2) | `StaffSidebar`, `StaffLayout`, `BodyEditor` | 3.1 |
| **3.3** | Voci ripetute chiuse, la data che si toglie (§4.3) | `SchemaForm` | — (in parallelo a 3.1) |
| **3.4** | Media: cerca, categoria, carica in cima (§4.4) | `MediaPicker`, `features/media/` | — (in parallelo) |
| **3.5** | La pagina scelta nei blocchi (§4.5) | `schema.ts`, `BlockProperties`, `schemas.ts` | 3.0a, 3.3 |
| **3.6** | Barra di formattazione e colori del testo (§4.6) | `MarkdownContent`, `LocaleFields`, `BlockDocumentWalker`, guida | 3.5 |
| **3.7** | Anteprima in una scheda (§4.7) | una rotta, `ContentEditor` | 3.2 |
| **3.8** | Altezza dell'interattivo (§5.5) | `EmbedShell.html`, `EmbedGuidelines.md` | — (in parallelo, piccola) |
| **3.9** | Allineamento nella busta (§5.6), nucleo del server | `envelope`, `BlockDocumentWalker`, `BlockProperties` | 3.5 |
| **3.10** | Immagine: percentuale, maniglia, tutto schermo (§5.3) | `schemas`, `blocks`, `ContentRenderer`, `picking` | 3.9 |
| **3.11** | Galleria (§5.2) | `schemas`, `blocks` | 3.10 (il `Dialog` comune) |
| **3.12** | Tabella (§5.1) | `schemas`, `blocks`, `BlockProperties`, `shared/files/`, `legFile` | 3.11 |
| **3.13** | Domande e risposte (§5.4), etichette dei dati (§5.7) | `schemas`, `blocks` | 3.12 |
| **3.14** | Frequenze dalle postazioni (§5.8), nucleo del server | `Core/Ivao/`, migrazione, `schemas` | 3.13 |
| **3.15** | Il controllo dei link alla pubblicazione e la foto rimasta da scegliere (§5.9), nucleo del server | `ContentPublishService`, il servizio degli indirizzi | 3.5 |

Le PR dei blocchi (3.10–3.14) toccano tutte `blocks/schemas.ts` e `blocks/blocks.tsx`: vanno in fila. Quelle segnate «in parallelo»
toccano file loro e possono correre accanto, in sessioni diverse. Dopo 3.6, 3.10 e 3.12 la parte fissa delle istruzioni per Claude
(3.0a) dice le cose nuove (colori, immagine, tabella) nella stessa PR che le introduce.

**Com'è andata** (piano 1.56): **la fase è chiusa il 16 novembre 2026, diciassette PR su diciassette** — 3.0a #449, 3.0b #453, 3.1 #457,
3.2 #471, 3.3 #458, 3.4 #462, 3.5 #472, 3.6 #474, 3.7 #476, 3.8 #459, 3.9 #479, 3.10 #485, 3.11 #487, 3.12 #506, 3.13 #511, 3.14 #523,
3.15 #473 —, con le PR del nucleo nate dalle revisioni (#450, #451, #454). Dopo la 3.13 sono unite anche le correzioni del blocco
immagine che la aspettavano: la #488 con la #525 e la #528, la #377 con la #529; la #376 è chiusa come fatta dalla 3.15, e il caso
Video/Embed è la #524. La #530, il form generato che riapre quello che ha salvato, è nata dalla prova a schermo della 3.14. `main` è
alla 0.26.0, e con la fase chiusa viene la consegna sulla prova («Prima la fase 3», piano 1.51).

## 8. Le domande per Carmine ⚖️

1. **La tabella: scrivere nella cella** (X). (a) Una **griglia** («Modifica nella griglia»), in un `Dialog` largo, una cella per casella
   nella lingua sullo schermo, che scrive le stesse `props` con lo stesso `onApplyProps`: un'eccezione dichiarata del form generato,
   solo per la tabella, come il campo del codice dell'interattivo (`carriesSource`) — **raccomandata**, perché nel pannello largo 19 rem
   una tabella di cinque colonne non si scrive; (b) resta il form generato, con incolla, importa e «crea N × M» soltanto.
2. **Domande e risposte: «più risposte per domanda»** (XV). (a) La risposta resta **un testo** Markdown, che può avere più paragrafi e
   un elenco — **raccomandata**, e la barra del §4.6 lo rende facile; (b) un elenco di risposte per ogni domanda, ognuna con il suo
   titolo.
3. **I colori del testo** (7). (a) **Blu, azzurro, verde acqua e rosso**, quelli che la misura di `e2e/contrast.spec.ts` dice leggibili
   su tutti gli sfondi nei due temi; l'**arancione resta fuori**, perché nessun suo tono arriva a 4,5 : 1 dove serve — **raccomandata**;
   (b) anche l'arancione, solo in grassetto e solo sugli sfondi chiari.
4. **Sottolineato e allineamento di un paragrafo** (7). (a) **Niente sottolineato** — sul sito una parola sottolineata si legge come un
   link (`MarkdownContent` sottolinea i link) — e l'allineamento è **del blocco intero** (§5.6) — **raccomandata**; (b) tutti e due nella
   barra, con la stessa sintassi del colore.
5. **Gli indirizzi di fuori nei pulsanti** (II). (a) Restano **liberi**: si sceglie una pagina dall'elenco o si scrive un indirizzo di
   fuori — **raccomandata**, un pulsante verso un modulo di iscrizione esterno è normale; (b) come il menu, solo pagine, schermate e link
   della libreria (`cms_links`), così ogni indirizzo che esce dal sito sta in una tabella.
6. **Le frequenze** (XX). (a) **Copiate** quando si sceglie la postazione, con l'editor che segnala una riga diversa da quella che IVAO
   dice adesso e «Riallinea» — **raccomandata**: un SOP si approva com'è scritto e cambia solo quando qualcuno lo ripubblica; (b) un
   **blocco di dati** nuovo che legge le frequenze vive dalle postazioni, con `frequencyTable` tolto dalla tavolozza come il
   coordinamento.
7. **L'ordine del §7**: va bene, o qualcosa va prima?

## 9. Le risposte di Carmine (31 ottobre 2026, in chat al master)

Con le sue parole: «1) ok 2) ok 3) Ok 4) Ok 5) Ok 6) Ok 7) va bene» — ogni domanda con l'opzione raccomandata.

1. **La tabella: (a)**, la griglia in un `Dialog` largo, eccezione dichiarata del form generato solo per la tabella (§5.1).
2. **Domande e risposte: (a)**, una risposta in un testo Markdown, senza un elenco di risposte (§5.4).
3. **I colori del testo: (a)**, blu, azzurro, verde acqua e rosso; l'arancione fuori (§4.6).
4. **Sottolineato e allineamento: (a)**, niente sottolineato, e l'allineamento del blocco intero (§4.6, §5.6).
5. **Gli indirizzi di fuori nei pulsanti: (a)**, restano liberi, con la scelta delle pagine come suggerimento (§4.5).
6. **Le frequenze: (a)**, copiate quando si sceglie la postazione, con la segnalazione e «Riallinea» (§5.8).
7. **L'ordine del §7: approvato.** Il codice comincia dopo il merge di #420 e di questo documento, una sessione per pezzo.

La risposta è stata data in chat al master e non in un commento: il documento è di una sessione di Carmine, non del collaboratore.

## Da portare nel piano

- **§13** e le fasi della nota del 22 ottobre (§5): la fase 3 in diciassette PR nell'ordine del §7, «importa da Claude» in testa,
  approvata da Carmine il 31 ottobre 2026 (§9); «scrivere nel blocco», la traduzione e le fasce restano nella fase 7.
- **§9.3** (il modello dei contenuti): le righe di una sezione sono le «sottosezioni» (correzione della nota del 22 ottobre, §4.A); il
  nome di una sezione è solo dell'editor; la busta di un blocco ha `align` accanto a `column` e `span`; un indirizzo del sito dentro un
  blocco si chiama `href`.
- **§16** (meccanismi generici): un lettore solo degli indirizzi del sito (menu, blocchi, import, fase 4) e un servizio solo del server
  che dice se un indirizzo porta da qualche parte; il controllo dei link alla pubblicazione con la regola della visibilità del pubblico
  di un blocco; il form generato con le voci chiuse, la data che si toglie, le annotazioni `entryTitle`, `address`, `markdown`,
  `atcPosition`; un blocco ridimensionabile (`resizable`), come le tessere della dashboard; la griglia della tabella come seconda
  eccezione dichiarata del form generato, accanto al codice dell'interattivo (risposta 1); un endpoint in più nel conteggio del
  §16.6.
- **§8.3** (i componenti): l'elenco chiuso resta di ventisei; cambiano `MediaPicker` (ricerca, pagine, caricamento in cima),
  `MarkdownContent` (GFM per il barrato, le direttive dei colori) e `StaffSidebar` (il provider nel layout).
- **`docs/UI-GUIDELINES.md`** (lo cambia la PR 3.6 per il testo e la 3.10 per l'immagine, come conseguenza delle risposte): la regola
  «no free colour» resta, e il **testo** prende un colore solo dall'insieme chiuso di quattro — blu, azzurro, verde acqua, rosso —
  misurati a 4,5 : 1 su ogni sfondo (risposta 1 della nota del 22 ottobre, risposta 3 di questo documento), l'arancione fuori;
  l'accento dei blocchi resta solo sui disegni; niente sottolineato (risposta 4); l'immagine a
  larghezza in percentuale dentro la sua colonna, fra 20 e 100, piena su una colonna stretta (risposta 4 della nota del 22 ottobre); l'allineamento comune dei
  blocchi; nell'editor le sezioni etichettate, «+ sezione» fra due sezioni e i pannelli che si allargano.
- **§10** (integrazioni con le API IVAO): la frequenza delle postazioni in `ref_ivao_atc_positions`.
