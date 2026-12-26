# IVAO Division Hub — Design della fase 7: le cose grandi e nuove

**Data:** 28 novembre 2026, fase di test, fase 7 della nota `2026-10-22-il-piano-dopo-la-prova-dello-staff` (§4.A voci 3 e 4,
§4.D voce 10, §5 riga 7, e le risposte di Carmine del §7).
**Stato:** **Approvato** il 28 novembre 2026: Carmine ha risposto alle undici domande del §9 con le risposte raccomandate («Tutte come
consigli», nella chat del master;
[il commento sulla #562](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/562#issuecomment-7245354426)). Il codice comincia dopo il
merge di questo documento, nell'ordine del §8. La nota del 22 ottobre voleva la fase 7 «dopo che lo staff ha provato le fasi 1–4»: la
0.27.0, con le fasi 1–4, è sulla prova dal 28 novembre 2026. **L'8 dicembre 2026** (piano 1.60) **la fase è chiusa nel codice, in
otto PR**: le sette righe del §8, con la 7.3 divisa in due, il server (7.3a, #567) e il tasto (7.3b, #568); con loro la 7.5a (#564),
la 7.1a (#565), la 7.1b (#569), la 7.2 (#570), la 7.4 (#571) e la 7.5b (#572). Ogni PR ha scritto il suo «Com'è andata» qui sotto,
tranne la 7.5a, che lo dice nel corpo della #564.
**Classificazione** (`CLAUDE.md` §5): **(c)** per tre pezzi nuovi del nucleo — scrivere nel blocco (§3), la traduzione con un servizio
esterno (§4), le fasce ai lati come parte del modello della pagina (§5) —; il quarto, il colore delle parole, **è già fatto** (§6).
Come i design delle fasi 3 e 4, questo documento è la nota della fase: ogni pezzo dice quale meccanismo estende, quali file del nucleo
tocca e se chiede una nota sua. La nota del 22 ottobre dice «ognuna con la sua nota»: Carmine ha scelto un documento solo (domanda 1
del §9), e una nota sua nasce solo dove una PR si scosta dal design.
**Che cosa tocca:** il nucleo del browser (`web/src/blocks/`, `web/src/features/content/`, `web/src/shared/forms/`, `MarkdownContent`
che non cambia ma presta il suo lettore), il nucleo del server per la traduzione (una cartella nuova `Core/Translation/`, un endpoint,
il bootstrap) e per le fasce (la busta delle sezioni in `BlockDocumentWalker`), `docs/UI-GUIDELINES.md`, `docs/DEPLOYING.md` e
`docs/FORKING.md`. **Nessuna tabella e nessuna migrazione.**

## 0. Perimetro

**Dentro**, i quattro pezzi della riga 7 della nota del 22 ottobre:

1. **scrivere nel blocco** (voce 3): il testo di un titolo, di un paragrafo, di un callout si scrive cliccandoci sopra nella pagina
   composta, senza i segni del Markdown, e non solo nel pannello delle proprietà (§3). È il pezzo che Carmine vuole per primo, ed è
   scritto per intero;
2. **la traduzione su richiesta** (voce 4) con Microsoft Translator, come ha deciso Carmine il 22 ottobre (risposta 2): dove si chiama,
   chi può chiederla, che cosa succede senza la chiave, la riga della privacy (§4);
3. **le fasce ai lati** (voce 10): due fasce di soli blocchi di dati, visibili da 1600 px, «strutturate bene», cioè una parte vera del
   modello della pagina (§5);
4. **il colore delle parole**: deciso il 22 ottobre (risposta 1) e già nel codice dalla fase 3 (#474); qui solo come si lega al pezzo 1
   (§6).

**Fuori**: un blocco nuovo «gli enti aperti» per l'esempio della home (§5.6: è un blocco, con la sua PR, non un pezzo della fase); la
traduzione automatica senza che nessuno la chieda; un secondo modo di comporre la pagina (il canvas libero resta rifiutato, `CLAUDE.md`
§7); il Gate Manager e l'elenco degli eventi, che sono la fase 8 di `dalberone`.

## 1. Che cosa c'è oggi

Letto nel codice di `main` (0.27.0, `c5b9b07e`, piano 1.58).

- **Il testo di un blocco si scrive solo nel pannello** a destra (`features/content/BlockProperties.tsx`), nel form generato dallo
  schema zod (`SchemaForm`). Il campo tradotto è `LocaleFields` (`shared/forms/LocaleFields.tsx`): una linguetta per lingua, e sotto
  «Copia dall'altra lingua» (`form.copyFrom`). Un campo che il renderer disegna con `MarkdownContent` è annotato
  `.meta({ markdown: true })` e prende `MarkdownField`, il riquadro con la barra di formattazione della fase 3: la barra **scrive i segni**
  intorno alla selezione (`shared/forms/markdownEdits.ts`), e chi scrive vede ancora `**`, `~~`, `:ocean[…]`. Il design della fase 3 lo
  dice: «scrivere nella pagina senza segni è il pezzo 3, nella fase 7» (`12-design-editor-fase-3.md` §4.6).
- **La pagina composta è il renderer unico** (`blocks/ContentRenderer.tsx`) con un contesto di composizione (`blocks/picking.ts`,
  `Picking`) che il sito pubblico non monta: un visitatore ha una pagina inerte **per costruzione**, e `blocks.test.tsx` lo controlla.
  Il contesto porta già scritture fatte dalla pagina — la larghezza di un'immagine dalla maniglia (`onResize`), la larghezza di una
  tessera (`onSpan`) — e i **componenti consegnati** dall'editor perché il renderer non importi le loro librerie (`DropZone`,
  `SortableGroup`, `BlockDraggable`: «a visitor's page has no drag in it»). È il punto dove si aggancia il pezzo 1.
- **Il clic su un blocco** è preso nella fase di cattura e fermato (`BlockView`, `onClickCapture` → `stopClick`): sceglie il blocco e
  non lascia passare niente di quello che c'è dentro, tranne la barra dei comandi (`[data-chrome]`). Il **doppio clic** sceglie il blocco
  e mette il cursore nel primo campo del pannello (`Picking.onOpen`, `focusFirstField`). Un blocco senza testo si disegna con un
  segnaposto («Titolo — vuoto», `Picking.blank`) **al posto** del suo componente.
- **La lingua sullo schermo** è `previewLocale` (`BodyEditor.tsx:231`, `PreviewLocaleContext`): la pagina e le linguette del pannello
  la seguono. ⚠️ `useLocalized` finisce in «quello che c'è» (`resolveLocalized`): una lingua vuota si disegna **con il testo dell'altra**,
  perché una bozza scritta in una lingua sola non sembri rotta.
- **La storia delle modifiche** è `useBodyHistory`: ogni scrittura del pannello è unita alle altre dello stesso blocco
  (`coalesce: props:<id>`); ⌘Z e ⌘⇧Z non agiscono dentro un campo (`isEditableTarget`, che conosce già `isContentEditable`). ⚠️ **Il
  form del pannello tiene i valori con cui è stato disegnato e scrive tutto quello che tiene**: una scrittura che arriva da fuori (il
  «Riallinea» delle frequenze, la griglia della tabella) lo ridisegna (`formTable.drawing + 1`), se no il tasto successivo nel pannello
  la cancella. È la trappola della #530.
- **Il lettore del Markdown** è uno: `react-markdown` 10.1 con il plugin `hubMarkdown` (`shared/ui/markdownSyntax.ts`), che aggiunge il
  barrato con due tildi e la direttiva del colore dentro la riga con i quattro pacchetti misurati il 7 novembre (nota
  `2026-11-07-la-barra-di-formattazione`, §1). `mdast-util-to-markdown`, lo scrittore della stessa famiglia, è già nelle dipendenze
  (portato da `mdast-util-directive` e `mdast-util-gfm-strikethrough`, che hanno anche la loro metà di scrittura). Atmosphere non ha un
  editor di testo ricco, e nessun editor di testo ricco è nelle dipendenze.
- **I blocchi che hanno prosa**: `heading.text` (una riga), `text.markdown` (Markdown), `callout.title` (una riga, facoltativa) e
  `callout.text` (Markdown); poi le righe brevi di `hero`, `cardGrid`, `iconGrid`, `timeline`, `testimonial`, le domande e le risposte
  di `accordion`, le linguette di `tabs` (`blocks/schemas.ts`). Lo stesso `BodyEditor` scrive anche la descrizione di un evento
  (`modules/events/screens/events.tsx`) e il briefing di un tour (`modules/flightops/screens/tourEditor.tsx`).
- **La traduzione non c'è.** Il nucleo chiama già servizi esterni che non sono IVAO, ognuno nella sua cartella con un client tipato e la
  resilienza standard: `Core/Weather/` (NOAA, VATSIM METAR), `Core/Airspace/` (VAT-Spy). I segreti di un'installazione stanno in
  `secrets/*.json` o nelle variabili d'ambiente (`Program.cs:56`, «appsettings < secrets/*.json < … < environment variables»), elencati
  in `docs/DEPLOYING.md`. La CSP ha `connect-src 'self'`: il browser non parla con nessun servizio di fuori. Il collegamento a Discord è
  il modello di una funzione facoltativa: senza la sua configurazione non compare, e accanto ha la sua frase di privacy
  (`me.discord.privacy` nei file di lingua).
- **Le fasce ai lati non ci sono.** Il corpo è `{ schemaVersion: 1, sections: [...] }` (`blocks/envelope.ts`); il server enumera
  `root.sections` e le loro righe in **ogni** controllo — il tipo di blocco conosciuto, il pubblico di un blocco, le foto da scegliere,
  gli indirizzi incorniciati, la cattura dei blocchi `frozen` alla pubblicazione, il testo della ricerca (`BlockDocumentWalker`,
  `EnumerateSections`, `EnumerateBlocks`; `ContentPublishService`). Il piano (§9.3) dice che le fasce «entrano nel modello con la loro
  nota, fase 7». I blocchi di dati sono una ventina, del nucleo e dei moduli (`kind: 'Data'`); fra loro il calendario, le news, gli eventi
  (`events.eventList`), le sessioni di training; **nessuno elenca le postazioni ATC aperte adesso**.

## 2. I principi

1. **Un editor, un renderer, un form, un lettore del Markdown.** Scrivere nel blocco non è un secondo editor: è il renderer unico che,
   nel contesto di composizione, lascia scrivere dove disegna. E legge e scrive il Markdown con **lo stesso lettore** di
   `MarkdownContent`: due lettori dello stesso testo lo leggono in due modi, e la tabella del 7 novembre (`10:30`, `:::note`, le tabelle
   GFM) lo ha già misurato.
2. **Il pubblico resta inerte per costruzione.** Quello che serve per scrivere arriva dall'editor attraverso `Picking`, come il
   trascinamento: la pagina di un visitatore non carica la libreria, non ha un attributo da togliere né un gestore da spegnere.
3. **Quello che si salva non cambia forma.** Il testo resta Markdown in `props`, con la stessa sintassi; il server non legge le `props`
   (`CLAUDE.md` §2) e non impara niente di nuovo dal pezzo 1. Un corpo salvato si disegna come oggi; quando qualcuno scrive in un blocco
   nella pagina, quel blocco si riscrive in Markdown **alla prima scrittura**, come l'`align` dei pulsanti e il `width` delle foto
   (piano 1.52, 1.53), e mai all'apertura.
4. **Nessun componente nuovo nell'elenco chiuso.** Lo scrittore nella pagina e la barra sono pezzi interni dell'editor, come
   `SectionFrame` e `DropZone`; il pulsante di traduzione è un pezzo di `LocaleFields`.
5. **Una funzione facoltativa non c'è finché non è configurata.** Senza la chiave del servizio la traduzione non compare da nessuna
   parte, e chi forka l'hub non ne ha bisogno (`docs/FORKING.md`).
6. **Le fasce sono sezioni.** Non un secondo albero accanto a quello delle sezioni, che ogni controllo del server dovrebbe imparare a
   visitare: una proprietà della sezione in cima alla pagina, così ogni controllo che c'è le vede già (§5.2).

## 3. Scrivere nel blocco (voce 3)

### 3.1 Che cosa

Nella pagina composta, nel mezzo dell'editor, il testo di un titolo, di un paragrafo e di un callout **si scrive dove si legge**: si
clicca sul testo, compare il cursore, si scrive, e la pagina è già quella che vedrà il visitatore. Grassetto, corsivo, barrato, elenchi
annidati, link e colori si vedono come tali, **senza i segni**. Il pannello a destra resta com'è e mostra lo stesso testo con i segni
(domanda 5): sono due vie per la stessa proprietà, e chi conosce il Markdown può continuare a usarlo.

### 3.2 Il modo: un editor di prosa che legge con il lettore dell'hub

Tre strade, misurate sui principi del §2 (domanda 2):

- **(a) ProseMirror, con uno schema che è esattamente quello che `MarkdownContent` disegna** — **scelta** (risposta 2). ProseMirror
  (`prosemirror-model`, `-state`, `-view`, `-commands`, `-keymap`, `-history`, `-schema-list`, licenza MIT) è il motore su cui poggiano
  quasi tutti gli editor di testo ricco; non porta un'idea sua del Markdown. Il testo entra così: Markdown → albero `mdast` con **il
  lettore di `MarkdownContent`** (`remark-parse` con `hubMarkdown`, gli stessi pacchetti) → documento ProseMirror. Ed esce così:
  documento → `mdast` → Markdown con `mdast-util-to-markdown` e la metà di scrittura delle stesse due estensioni (barrato, direttiva).
  Il convertitore fra `mdast` e ProseMirror è il solo codice nuovo di questa parte, e si prova da solo (§3.9).
- **(b) Il sorgente nella pagina**: un `contentEditable` di solo testo che mostra il Markdown con i segni, al posto del blocco
  disegnato. Poco codice, ma è il pannello spostato nel mezzo: lo staff ha chiesto di scrivere **senza** segni (fase 3 §4.6).
- **(c) Tiptap o Lexical**, più pronti. Scartati: portano un lettore del Markdown loro (l'estensione Markdown di Tiptap, i «transformers»
  di Lexical), cioè un secondo modo di leggere lo stesso testo, e molti più pacchetti.

**Lo schema** ha un nodo o un segno per **ogni elemento che `MarkdownContent` disegna**, non solo per quelli della barra: paragrafo,
i titoli dentro un testo (`#`, `##`, `###`, disegnati un livello sotto), elenchi puntati e numerati annidati, citazione, codice nella
riga, link, a capo forzato, immagine nel Markdown, grassetto, corsivo, barrato, il colore (`textDirective` con il nome dall'insieme
chiuso, `shared/ui/textColours.ts`). Quello che il lettore legge come testo — una tabella GFM, `:::note`, `10:30` — resta testo. Così un
testo salvato entra e riesce **disegnato uguale**, anche se la barra non ha un tasto per tutto quello che c'è dentro.

⚠️ **Lo scrittore normalizza**: `*corsivo*` e `_corsivo_` diventano una forma sola, gli elenchi `*` diventano `-`, un `*` letterale
diventa `\*`. È voluto e innocuo per il visitatore (il disegno è lo stesso, ed è quello che le prove controllano), ma si vede nel
pannello e nel confronto con la versione online. Le opzioni dello scrittore (`bullet`, `emphasis`, `strong`, i caratteri da proteggere)
si scelgono perché il risultato sia il più vicino possibile a quello che la barra del pannello scrive; ⚠️ se la misura trova una
riscrittura che **cambia il disegno**, o che riempie di barre inverse un testo comune (`10:30` → `10\:30`), la PR si ferma e lo dice,
con il caso, in una nota sua.

**Dove vive**: ProseMirror sta solo in `features/content/` (lo scrittore) e nel blocco che l'editor carica già da solo
(`autoCodeSplitting` del router): il sito pubblico non lo scarica mai. La dimensione del pezzo (stimata intorno ai 100 KB non compressi,
da misurare) si scrive nella PR.

### 3.3 Il gesto (domanda 3)

- **Il primo clic sceglie, il secondo scrive** — **scelto** (risposta 3): su un blocco non scelto il clic fa quello che fa oggi (lo sceglie,
  con la barra dei comandi); su un blocco già scelto, il clic **sul testo** mette il cursore lì, nel punto cliccato. Il clic sull'aria del
  blocco, fuori dal testo, lo lascia scelto e basta. È il modo delle presentazioni e degli editor di pagine che lo staff conosce, e non
  toglie niente a quello che c'è: trascinare, spostare, duplicare restano sul primo clic.
- **Il doppio clic sul testo** scrive subito (sceglie e mette il cursore nella pagina); sul resto del blocco resta quello di oggi, il
  cursore nel primo campo del pannello. Un blocco che nella pagina non si scrive (§3.8) tiene il doppio clic di oggi ovunque.
- **Esc** esce dalla scrittura e lascia il blocco scelto; un clic fuori dal blocco esce e sceglie quello su cui si è cliccato. **Tab** non
  esce (in un elenco rientra, come nella barra del pannello); dalla tastiera la strada resta quella di oggi, il pannello e la struttura.
- Mentre si scrive, la barra dei comandi del blocco (`PickedBar`) lascia il posto alla barra di formattazione (§3.6): un blocco che si
  sta scrivendo non si trascina, e Canc cancella le lettere e non il blocco (`isEditableTarget` lo sa già).

### 3.4 Dove si scrive: un campo dichiarato dal componente

- **Il componente del blocco dice quale testo è quale proprietà**, perché è lui che sa dove la disegna: al posto di
  `<H2>{written}</H2>` scrive `<H2><Written field="text" as="line">{written}</Written></H2>`. `Written` è un pezzo piccolo di
  `blocks/` che **senza `Picking` disegna i suoi figli e basta**: il sito pubblico e l'anteprima nella scheda nuova (che ha il contesto in
  sola lettura) restano quelli di oggi, e `blocks.test.tsx` lo controlla come controlla l'inerzia.
- **Nel contesto di composizione** `Written` disegna lo scrittore che l'editor consegna in `Picking.Writer` — un componente, come
  `DropZone`, perché il renderer non importi ProseMirror — con la proprietà, il suo valore nella lingua sullo schermo e il modo:
  - `line`: una riga di testo semplice, senza formattazione; Invio esce (titolo, titolo del callout);
  - `prose`: il Markdown dello schema del §3.2 (testo, testo del callout).
- **Quali campi** si possono dichiarare `Written` lo dice lo schema, non il componente: una proprietà `localized()` con
  `.meta({ markdown: true })` è `prose`, una `localized()` senza `multiline` è `line`, una con `multiline` e senza `markdown` è
  `plain` (più righe di testo semplice: il testo di `hero`, le righe di `cardGrid`). Un test del registro controlla che ogni `Written`
  di un componente nomini una proprietà di quel modo nel suo schema: un `prose` su una proprietà che il renderer disegna come testo
  semplice sarebbe la stessa bugia dell'asterisco nel callout della fase 3.
- **Le voci ripetute** (le schede di `cardGrid`, le domande di `accordion`) si nominano con il loro percorso (`cards.2.title`), lo stesso
  che usa `bodyPath.ts` per i problemi della pubblicazione.
- **Quali blocchi, e quando** (domanda 4): nella 7.1 `heading`, `text`, `callout`, i tre della voce 3; nella 7.2 le righe brevi di
  `hero`, `cardGrid`, `iconGrid`, `timeline`, `testimonial`, le domande e le risposte di `accordion` e le linguette di `tabs`. Una riga per
  campo nel componente, nessuna decisione nuova. Un blocco di un modulo lo dichiara allo stesso modo, nel suo componente.

### 3.5 La lingua

- **Si scrive nella lingua sullo schermo** (`previewLocale`), e solo in quella: lo scrittore riceve `props[field][locale]`, non il valore
  risolto. ⚠️ È il punto da non sbagliare: oggi una lingua vuota si **disegna con il testo dell'altra** (`resolveLocalized`), e uno
  scrittore che partisse da quello che è disegnato scriverebbe l'italiano nel campo inglese.
- **Una lingua ancora vuota**, quando si entra nella scrittura, mostra lo scrittore vuoto con un segnaposto che lo dice: «In inglese non
  c'è ancora — in italiano: “Chi siamo”», con accanto «Copia dall'italiano» e, se c'è la chiave, «Traduci dall'italiano» (§4.3).
  Uscendo senza scrivere niente, il campo resta vuoto e la pagina torna a disegnare l'altra lingua, come oggi.
- **Il segnaposto di un blocco vuoto** (`Picking.blank`) diventa la porta della scrittura: il clic sul segnaposto di un titolo vuoto mette
  il cursore nel titolo.

### 3.6 La barra nella pagina

- **La stessa barra**, non una seconda: i tasti, le icone, le parole, le scorciatoie (⌘B, ⌘I), i colori di `TEXT_COLOURS` e la scelta della
  pagina per un link (il `Suggest` degli indirizzi del sito, fase 3 §4.5) escono da `MarkdownField` in un pezzo solo, `FormattingBar`,
  che riceve un insieme di comandi. Il riquadro del pannello gli dà quelli di oggi (`markdownEdits.ts`, che scrivono i segni); lo
  scrittore della pagina gli dà i comandi di ProseMirror (un segno sulla selezione, un elenco, un rientro). Un tasto nuovo si aggiunge
  una volta e compare nei due posti.
- Sta dove sta oggi la barra dei comandi del blocco scelto, sopra l'angolo del blocco, fuori dal flusso: la pagina non si sposta quando
  compare. Un campo `line` non ha barra.
- I link nella pagina, mentre si scrive, non si seguono: è già così nel contesto di composizione (il clic è fermato), e lo scrittore apre
  invece la modifica del link.

### 3.7 La storia, il salvataggio e il pannello

- **Un passo della storia per ogni scrittura**: da quando il cursore entra a quando esce, tutto quello che si scrive in un campo è un
  passo solo (`coalesce: write:<blocco>:<campo>:<gesto>`, con `newGesture()` come la maniglia della larghezza). Dentro il campo, ⌘Z è del
  campo (`prosemirror-history`); fuori, è della pagina, come oggi.
- **La scrittura arriva al corpo a ogni pausa**, come quella del pannello, e all'uscita dal campo: il Markdown si ricompone lì e non a
  ogni tasto. Il salvataggio automatico non cambia (`onChange` del proprietario).
- ⚠️ **Il pannello si ridisegna dopo una scrittura nella pagina**, con lo stesso `drawing + 1` del «Riallinea»: il suo form tiene i
  valori con cui è stato disegnato, e la prima lettera scritta nel pannello dopo cancellerebbe quello che si è scritto nella pagina. La
  prova e2e del §3.9 lo controlla nei due versi.
- **Dove non si scrive**: in un corpo bloccato (una pagina in attesa di approvazione, `locked`) `Picking.Writer` non c'è, come
  `onResize`; in una sezione bloccata da un template si scrive, perché le `props` dei suoi blocchi restano aperte.

### 3.8 Che cosa non si scrive nella pagina

I blocchi di dati (disegnano quello che l'hub sa), le celle della tabella (hanno la griglia della fase 3, §5.1), i pulsanti e gli
indirizzi (un'etichetta di un pulsante si scrive nel pannello, perché accanto ha il suo indirizzo), i testi alternativi delle immagini
(non si vedono), il codice di un interattivo. Il doppio clic su questi resta quello di oggi.

### 3.9 Le prove

- **Il convertitore da solo** (`features/content/prose/*.test.ts`): ogni testo Markdown di ogni seme (`seed/content-pages/*.json`), gli
  esempi dei blocchi (`example` delle registrazioni), le righe della tabella del 7 novembre e i casi di `markdownSyntax`, passati per
  Markdown → ProseMirror → Markdown, si **disegnano uguali** con `MarkdownContent` (lo stesso HTML statico prima e dopo); e una seconda
  andata e ritorno non cambia più niente (lo scrittore è stabile).
- **Il componente**: `Written` senza contesto disegna i figli e nient'altro; con il contesto in sola lettura (l'anteprima) anche.
- **L'editor**, in e2e (`pnpm e2e:full`): si sceglie un titolo, lo si clicca, si scrive, Esc; il pannello mostra la parola nuova; si
  scrive nel pannello, la pagina la mostra, e la parola della pagina è ancora lì; un testo con grassetto e un elenco scritto nella pagina
  arriva al pannello con i segni giusti; ⌘Z fuori dal campo toglie tutta la scrittura in un passo; una lingua vuota non riceve il testo
  dell'altra.
- **Il contrasto** e il resto delle misure di `e2e/contrast.spec.ts` non cambiano: lo scrittore disegna con le classi del renderer.
- **Com'è andata** (PR 7.1a, ramo `feat/7-1a-prose-converter`): **la misura del §3.2 non trova niente che fermi la PR**, quindi nessuna
  nota sua (§3.10). I 400 testi diversi dei semi (tutte le stringhe di `locales/*/seed.json` e di `seed/**/*.json`, non solo i campi
  `markdown`) e i 144 degli `example` di ogni blocco, del nucleo e dei moduli, tornano **scritti identici**, carattere per carattere, e
  quindi con lo stesso HTML statico; un test lo tiene (`prose/markdown.test.ts`). Sui casi costruiti apposta (le righe del 7 novembre, i
  casi di `MarkdownContent.test.tsx` e una cinquantina di angoli dello scrittore) il disegno è lo stesso e il testo si normalizza come il
  §3.2 prevede. Le scelte della sessione, tutte dentro il design:
  - ⚠️ **Le barre inverse delle librerie no.** La metà di scrittura delle due estensioni porta gli escape di tutto GFM e di tutte le
    direttive, e avrebbe scritto `10\:30`, `Frequenza\:LIRF_APP` e `circa \~30\~ minuti`: proprio il caso che il §3.2 dice di fermare.
    Lo scrittore tiene solo quelli che servono a questo lettore: i due punti solo dove aprirebbero un colore (`:ocean[`), la tilde solo
    accanto a un'altra tilde. Restano quelli di CommonMark, innocui e rari: `\*` e `\_` isolati, `\[` (`4 [nota]` → `4 \[nota]`), `\<`
    davanti all'HTML in una riga, che la pagina disegna come parole. Un test conta le barre: nessun testo dei semi e degli esempi ne
    guadagna una.
  - **Un colore intorno a un link resta fuori dal link.** Un documento di ProseMirror ha i segni piatti, quindi `:ocean[[pagina](/about)]`
    e `[:ocean[pagina]](/about)` sarebbero lo stesso documento; ma la pagina li disegna diversi, perché il link ha il suo colore e un
    colore intorno non si vede. Il convertitore toglie il colore alle parole del link che ne ha uno intorno (la pagina disegnava già
    così), e lo tiene dentro il link, dove si vede: anche l'editor, che disegna con l'ordine dei segni, mostra quello che vedrà il
    visitatore. Il prezzo è in una frase con un link in mezzo, `:ocean[vedi [questa](/a) pagina]`, che si riscrive in tre pezzi.
  - **Il confronto del disegno** (`prose/drawn.tsx`, solo per le prove) è l'HTML statico di `MarkdownContent` con i blocchi esatti e,
    dentro una riga, l'insieme dei segni di ogni pezzo di testo invece del loro annidamento (`<strong><em>` e `<em><strong>` sono la
    stessa parola): il colore no, è quello più interno fra colore, link e codice, come lo risolve il foglio di stile. Due mutazioni lo
    provano: senza la regola del colore intorno al link, e con gli escape delle librerie, le prove diventano rosse.
  - **Lo schema** ha anche i nodi che la barra non ha: titoli da 1 a 6, codice in blocco, riga orizzontale, immagine, a capo forzato,
    l'HTML su righe sue (`html_block`, disegnato come parole). Un a capo morbido è un `\n` nel testo, come lo dà il lettore. Il link a
    una definizione (`[a][r]`) torna link in riga e la definizione sparisce, con lo stesso disegno. `spread` sugli elenchi e sulle voci
    tiene la riga vuota che fa disegnare i paragrafi di un elenco come paragrafi. Ogni nodo si disegna come HTML e si rilegge uguale
    (il viaggio della traduzione, §4.4, provato su tutti i testi): per questo `###` e `####`, che la pagina disegna tutti e due `h4`,
    portano `data-level`, e il codice il suo linguaggio in `data-lang`.
  - **Dove vivono le due metà.** Il lettore resta `hubMarkdown` in `shared/ui/markdownSyntax.ts`; lettore e scrittore dell'albero
    (`readMarkdown`, `writeMarkdown`) stanno accanto, in `shared/ui/markdownTree.ts`, e non in `markdownSyntax.ts` come diceva il §3.10:
    `MarkdownContent` importa quello, e la pagina di un visitatore avrebbe scaricato lo scrittore. Le classi di ogni elemento sono ora
    scritte una volta, `PROSE_CLASSES` in `markdownSyntax.ts`, e `MarkdownContent` le legge da lì: lo stesso disegno, non un componente
    nuovo. ProseMirror e lo scrittore non sono nel bundle (nessuna schermata li importa ancora: la 7.1b lo farà nel pezzo dell'editor).
  - **I pacchetti**: `prosemirror-model` (MIT, 1.25.13, con `orderedmap`), e diretti quelli che arrivavano di riporto, alle versioni già
    nel lockfile: `unified`, `remark-parse`, `mdast-util-to-markdown`, `@types/mdast`. Gli altri pacchetti di ProseMirror del §3.2
    (`-state`, `-view`, `-commands`, `-keymap`, `-history`, `-schema-list`) li aggiunge la 7.1b, che li usa.
  - Gli elenchi numerati si scrivono `1.`, `2.`, `3.`, come li rinumera la barra del pannello (`markdownEdits.ts`, `renumber`).
  - **Dalla revisione del master** ([il commento sulla #565](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/565#issuecomment-7314294144)):
    - ⚠️ **Gli indirizzi si disegnano come li disegna la pagina.** Il giudice di un indirizzo della prosa è uno, `proseAddress` in
      `markdownSyntax.ts` (uscito da `MarkdownContent`, che ora lo usa), con gli attributi di un link verso fuori, `LINK_ATTRIBUTES`.
      Il `toDOM` dello schema codifica l'indirizzo come l'HTML del renderer (`normalizeUri`, da cui la dipendenza diretta
      `micromark-util-sanitize-uri`) e poi lo giudica: un indirizzo che la regola del contenuto rifiuta non è un link neanche
      nell'editor. Quello che l'autore ha scritto viaggia accanto, inerte, in `data-written`, così il viaggio per HTML della
      traduzione riporta il testo scritto e il controllo del server al salvataggio lo vede ancora. Il titolo di un link la pagina non
      lo disegna, e viaggia in `data-title`. Un test confronta, su ogni testo, gli indirizzi, il `target`, il `rel` e i titoli
      disegnati dal `DOMSerializer` dello schema e da `MarkdownContent`; senza il giudice diventa rosso.
    - **Un link vuoto se ne va** (`[](/a)` → niente, `x [](/a) y` → `x  y`), normalizzazione accettata: un segno di ProseMirror sta
      sulle parole, e un link senza parole non ha dove stare; la pagina lo disegnava come un `<a>` vuoto, che nessuno vede e su cui la
      tastiera si fermava per niente. Un link intorno a un'immagine resta. Un test lo tiene.
    - **Un titolo si rilegge anche senza `data-level`**, dal suo tag (`h2` → `#`, `h3` → `##`, `h4` → `###`, `h5`, `h6`): se il
      servizio di traduzione toglie gli attributi `data-*`, l'unica perdita è un `####` che torna `###`. Per la 7.3: controllare che
      Translator tenga `data-level`, `data-written`, `data-title`, `data-lang` e `data-spread`.
    - Fra le normalizzazioni anche `***a** b*` → `*__a__ b*`: il corsivo fuori, il grassetto dentro scritto con `__`, perché lo
      scrittore non mette `**` accanto a `*`; il disegno è lo stesso.
- **Com'è andata** (PR 7.1b, ramo `feat/7-1b-write-in-block`): il §3.3–§3.7 com'è scritto, per `heading`, `text` e `callout`;
  **nessuna nota sua**, nessun file del server, nessuno schema cambiato, l'elenco chiuso resta di ventisei, `ArchitectureTests`
  non cambia. Dove sta che cosa, e le scelte della sessione, tutte dentro il design:
  - **`Written`** (`blocks/written.tsx`) senza `Picking`, o con `Picking` senza scrittore (un corpo `locked`, come per
    `onResize`), disegna i figli e basta: niente involucro né attributo. Nel contesto di composizione avvolge il testo in un
    elemento `data-written="<campo>" data-mode="line|prose"`, che è come il clic del blocco distingue il testo dall'aria. Lo
    stato «sto scrivendo il campo X» è di `BlockView` (`blocks/writing.ts`, `BlockWritingContext`), non di `Picking`: `Written`
    ci legge il blocco, il campo scritto e dove va la barra; l'editor non tiene niente di più che `Picking.Writer` e
    `Picking.onWrite(id, campo, lingua, testo, gesto)`.
  - **Il gesto** è tutto nel clic in cattura di `BlockView`: su un blocco scelto, il clic su un `[data-written]` apre lo
    scrittore in quel campo con le coordinate del clic (`posAtCoords`, il cursore lì); dentro lo scrittore il clic passa
    intatto. Il doppio clic **è** i due clic: il primo sceglie, il secondo scrive, e `onDoubleClick` su un testo non apre più il
    pannello. Il segnaposto di un blocco vuoto è la porta: il primo `Written` disegnato prende il cursore; un blocco senza
    `Written` (un pulsante) torna al segnaposto prima che la pagina si dipinga (`useLayoutEffect`).
  - **Lo scrittore** (`features/content/prose/PageWriter.tsx`) parte da `props[campo][lingua sullo schermo]`; vuoto, mostra
    «In inglese non c'è ancora — in italiano: «…»» e, nella barra, «Copia dall'italiano», che è una scrittura come le altre.
    Il testo dell'altra lingua è citato come si legge, senza i segni del Markdown (`plainOf`).
    Scrive solo se il documento è cambiato (`docChanged`): aprire e uscire non riscrive il blocco. Una pausa è quella del
    pannello (150 ms). Un `line` ha uno schema suo (`prose/line.ts`, `doc: text*`), testo semplice, senza barra; Invio ed Esc
    escono. La barra va in un posto che `BlockView` le dà al posto di `PickedBar` (un portal), sopra l'angolo del blocco.
    ⚠️ **Sotto, se sopra non c'è posto**: il primo blocco della prima sezione ha sopra di sé circa 30 px d'aria, la barra
    è alta 38 px e il riquadro dell'anteprima taglia, quindi la barra veniva tagliata in alto. `WritersBarSlot` misura l'aria
    fra il blocco e il primo antenato che taglia (mai il posto della barra stessa, che la farebbe saltare avanti e
    indietro) e, se non basta, mette la barra sotto il blocco; l'e2e lo controlla, e una mutazione che la tiene sempre
    sopra lo fa fallire.
  - **Dalla revisione del master** ([commento sulla #569](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/569#issuecomment-7380670123)):
    - ⚠️ **Un incolla su più righe in un `line`** incollava le parole («Title HelloWorld»), perché lo schema non ha a capo
      e `lineToDoc` normalizzava solo il testo caricato. Ora `handlePaste` di un `line` incolla il testo semplice (o, se c'è
      solo l'HTML, il testo della fetta con un a capo fra i suoi blocchi) passato da `oneLine`: uno spazio per ogni a capo.
    - **Lo scrittore ha una `key` per campo e lingua** (`written.tsx`): una lingua cambiata mentre lo scrittore è aperto è
      uno scrittore nuovo, che non prende il testo dell'altra e non le scrive dentro quello rimasto in una pausa. Oggi non
      succedeva, perché il cambio di lingua arriva dopo il blur che chiude lo scrittore; ora è chiuso per costruzione.
    - Entrambi hanno un test, e una mutazione che toglie la correzione lo fa cadere.
  - ⚠️ **Il portal e l'albero di React.** Un clic nella barra, o nelle sue due liste, risale l'albero di React — non il DOM —
    fino alla sezione intorno al blocco, che lo prendeva come una scelta di sé e chiudeva la scrittura. La barra ferma `click`
    e `dblclick` come fa `PickedBar`. Allo stesso modo l'uscita per il fuoco: `onBlur` arma un'uscita a tempo zero, `onFocus`
    di qualunque cosa della barra (anche dentro le liste in un portal) la disarma.
  - ⚠️ **Il pezzo del bundle, misurato.** L'editor del corpo è già nel pezzo d'ingresso, quello che scarica ogni visitatore,
    perché ci arrivano i manifest dei moduli (la descrizione di un evento, il briefing di un tour): `PageWriter` importato da
    `BodyEditor` vi aveva portato ProseMirror (pezzo d'ingresso 1.415.635 byte). Ora `BodyEditor` lo carica a parte
    (`loadPageWriter`, un `import()`) appena si apre un editor non bloccato, e lo tiene in uno stato: finché non è arrivato
    `Picking.Writer` non c'è e la pagina si sceglie soltanto, come su un corpo bloccato. Il pezzo d'ingresso è sceso a
    1.158.324 byte (316.115 gzip) e non contiene ProseMirror (controllato sul `dist`); `PageWriter-*.js` è 256.004 byte (80.242
    gzip). ⚠️ **Non `lazy`**: con `React.lazy` il primo disegno dello scrittore si sospendeva, e i tasti battuti subito dopo il
    secondo clic andavano persi (l'e2e scriveva «About all» invece di «About us all»).
    La richiesta è una sola, e la stessa promessa per ogni editor (`loadOnce`, `features/content/loadOnce.ts`): due `import()`
    in volo insieme (un effetto eseguito due volte) facevano dare al runner dei test, sotto carico, un modulo ancora a metà, e
    lo scrittore cadeva al primo disegno (`Cannot access … before initialization`, solo nella suite intera).
    ⚠️ **Un pezzo che non arriva** (la rete, un rilascio che ha sostituito i file sotto una pagina aperta) era un rifiuto che
    nessuno prendeva: in CI un test di `BodyEditor` finiva prima che il pezzo arrivasse e Vitest bocciava la corsa
    (`EnvironmentTeardownError`, rilievo del master sulla #569). Ora `BodyEditor` prende il rifiuto, la pagina resta da
    scegliere come su un corpo bloccato, e `loadOnce` dimentica la promessa fallita, così il prossimo editor chiede di nuovo
    (`loadOnce.test.ts`, `BodyEditor.writerMissing.test.tsx`; una mutazione senza il gestore fa fallire la corsa). Nei test,
    `src/test/setup.ts` mette al posto dello scrittore un segnaposto che non scrive: letto davvero, ogni test che disegna un
    editor leggeva anche ProseMirror, e sotto carico il primo test di un file superava i cinque secondi. I test dello
    scrittore lo riprendono con `vi.unmock`.
  - ⚠️ **I tasti che escono, dopo il tasto.** Esc (e Invio su una riga) chiudevano lo scrittore dentro il loro stesso evento:
    quando lo stesso Esc arrivava al documento il campo non era più disegnato (`isContentEditable` falso), e l'Esc dell'editor
    (`useSelectionShortcuts`) lasciava anche il blocco; Invio sarebbe arrivato al pannello. `leave` scrive, e chiude a tempo
    zero.
  - ⚠️ **Il titolo che scendeva al primo clic.** L'`H2` di Atmosphere toglie il suo margine in alto solo da primo figlio
    (`first:mt-0`), e `PickedBar` era disegnata prima del blocco: scegliere un titolo lo faceva scendere di 40 px, e il secondo
    clic di un doppio clic cadeva nel vuoto (aprendo il pannello). Ora `BlockView` disegna il blocco prima delle due barre, che
    sono fuori dal flusso: sullo schermo non cambia altro. Era così anche prima della 7.1b; si vedeva solo come un saltello.
  - **Una riga** è larga quanto la sua riga (`block`), così il clic a destra del testo di un titolo è sul testo e non
    sull'aria; non ha un nome suo (`aria-label` solo per la prosa), se no rinominerebbe il titolo che la contiene. Il campo
    è `white-space: pre-wrap`, come chiede ProseMirror: uno spazio in fondo si vede subito.
  - **`FormattingBar`** (`shared/forms/FormattingBar.tsx`) è la barra uscita da `MarkdownField`: riceve un insieme di comandi
    (`FormattingCommands`). `MarkdownField` gli dà quelli di `markdownEdits.ts`, lo scrittore quelli di
    `prose/commands.ts` (un segno, un elenco con le tre strade del tasto del pannello, un rientro, un link, un colore). Le
    parole e le icone non cambiano; `e2e/format-bar.spec.ts` passa com'era.
  - **Il pannello** si ridisegna a ogni scrittura che gli arriva da fuori: `BodyEditor` le conta (`outsideWrites`) e
    `BlockProperties` le aggiunge alla stessa chiave del ridisegno della tabella (`formTable.drawing + 1`). **Le conta anche
    l'annulla e il ripeti** (`restore`): dopo un ⌘Z il pannello mostrava ancora il testo scritto nella pagina, e il suo tasto
    successivo lo riscriveva sopra l'annulla — la stessa trappola della #530 nell'altro verso. Vale anche per un annulla di
    quello che si era scritto nel pannello, che prima restava nel campo; un ⌘Z non agisce dentro un campo, quindi il ridisegno
    non toglie niente a chi sta scrivendo. La scrittura passa da `writtenValues`, come quelle del pannello: un titolo del
    callout svuotato in ogni lingua non resta `{ it: "", en: "" }`.
  - **Le prove**: `blocks/written.test.tsx` (l'inerzia senza editor, in anteprima e su un corpo bloccato; il gesto; la lingua;
    la porta del blocco vuoto; e il controllo del registro del §3.4: ogni `Written` di ogni blocco del nucleo e dei moduli
    nomina una proprietà del suo modo), `prose/commands.test.ts`, `prose/PageWriter.test.tsx`,
    `features/content/BodyEditor.write.test.tsx` (la scrittura arriva nella lingua sullo schermo, il pannello la mostra e la
    tiene, un passo solo della storia, aprire non scrive, un corpo bloccato non apre), e in un browser
    `e2e/write-in-block.spec.ts` (il §3.9: titolo scritto e pannello, doppio clic, grassetto ed elenco annidato con i segni
    giusti, ⌘Z fuori dal campo e il tasto dopo nel pannello, la lingua vuota). Nella suite senza server: il gesto non ha
    bisogno dell'API vera.
- **Com'è andata** (PR 7.2, ramo `feat/7-2-written-lines`): `Written` nei componenti di `hero` (`eyebrow`, `title`, `text`),
  `cardGrid` (`cards.N.title`, `cards.N.text`), `iconGrid` e `timeline` (`items.N.title`, `items.N.text`), `testimonial`
  (`quote`, `role`), `accordion` (`title`, `items.N.question`, `items.N.answer`) e `tabs` (`tabs.N.label`). **Nessuna nota sua**,
  nessun file del server, nessuno schema cambiato. I percorsi delle voci ripetute li leggevano e li scrivevano già `localizedAt` e
  `writtenAt` della 7.1b. Le scelte della sessione, dentro il design:
  - ⚠️ **`plain` è un paragrafo.** Lo schema chiama `multiline` questi testi e il pannello dà loro un riquadro su più righe, ma
    il componente li disegna come parole in un `<p>` (la citazione in `BlockQuote`), dove un a capo è uno spazio. Uno scrittore
    che offrisse l'a capo mostrerebbe una riga che la pagina poi non disegna: la bugia che il §3.4 vieta. Quindi un `plain` si
    scrive come una riga (lo schema di `line.ts`; Invio esce; un incolla su più righe diventa una riga), dentro uno `span` perché
    sta in un `<p>`, e con il nome dello scrittore (`aria-label`), perché un paragrafo non ha un titolo intorno che lo nomini.
    Un a capo scritto nel pannello diventa uno spazio alla prima scrittura nella pagina: il visitatore non vede differenza.
    Far disegnare gli a capo alla pagina (`whitespace-pre-line`) cambierebbe il sito pubblico dei testi che ne hanno uno:
    **deciso da Carmine**, «Tienilo così, un paragrafo: niente a capo»
    ([commento sulla #570](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/570#issuecomment-7480465285), riportato dal
    master): la pagina continua a disegnare questi testi come oggi.
  - ⚠️ **La domanda numerata.** Il numero è del blocco e sta fuori da `Written`: per il visitatore numero e parole sono due
    testi accanto, cioè lo stesso testo di prima, senza elementi nuovi. Nell'editor la riga del pulsante di Atmosphere
    (`justify-between`) spingeva le parole, larghe quanto la loro riga, in mezzo: il pulsante porta classi
    `[&>[data-written]]:…` (`WRITTEN_QUESTION` in `blocks.tsx`) che prendono solo un elemento con `data-written`, che la pagina
    di un visitatore non ha. L'e2e misura dove cominciano le parole; senza le classi cade (254 px dall'inizio della riga).
  - **Lo scrittore dentro un `<button>`** (la domanda, la linguetta): in Chromium si scrive, e lo spazio e le frecce restano
    dello scrittore (Radix ignora i tasti che vengono da un discendente del pulsante); l'e2e lo prova con la risposta che resta
    chiusa. Firefox e Safari non sono provati.
  - **Che cosa resta nel pannello**: i pulsanti di `hero` (§3.8); `author` della citazione, che non è tradotto
    (`z.string()`); un testo facoltativo vuoto, che la pagina non disegna (come il titolo vuoto di un callout nella 7.1b); le
    risposte chiuse, perché nell'editor il clic sceglie e non apre una risposta (si scrive quella aperta da `initially`); il
    corpo delle schede di `tabs`, che il §3.4 non nomina (sarebbe una riga sola, `prose`, come la risposta).
  - **Le prove**: l'HTML pubblico di ogni blocco del nucleo e dei moduli, sullo schermo e su carta, senza contesto e con il
    contesto `null`, confrontato prima e dopo con un test temporaneo: uguale, tranne le classi inerti del pulsante della
    domanda. Il controllo del registro (`written.test.tsx`) elenca i campi nuovi, e una mutazione (`cards.N.title` dichiarato
    `plain`) lo fa cadere; lì anche il percorso di una scheda, il `plain` dentro il suo `<p>` e il numero fuori dallo scrittore.
    `PageWriter.test.tsx` il `plain`; `BodyEditor.write.test.tsx` una scrittura in `cards.1.title` che arriva a quella scheda
    sola; `e2e/write-in-block.spec.ts` il titolo e il testo di una scheda e la domanda numerata. A schermo, nell'editor con
    l'API finta della suite: ogni campo nuovo scritto, e il blocco disegnato uguale mentre si scrive e dopo l'uscita.

### 3.10 File del nucleo, nota sua

**File del nucleo**: `blocks/picking.ts` (`Writer`, e lo stato «sto scrivendo nel blocco X, campo Y»), `blocks/ContentRenderer.tsx` (il
clic sul testo di un blocco scelto passa allo scrittore, come `[data-chrome]` passa alla barra; il segnaposto di un blocco vuoto),
`blocks/blocks.tsx` (`Written` nei componenti), un file nuovo `blocks/written.tsx`; `features/content/BodyEditor.tsx` (consegna lo
scrittore, la storia), `features/content/BlockProperties.tsx` (il ridisegno del pannello), una cartella nuova
`features/content/prose/` (schema, convertitore, scrittore); `shared/forms/MarkdownField.tsx` (la barra esce in `FormattingBar`),
`shared/ui/markdownSyntax.ts` (presta il lettore, e prende la metà di scrittura); `web/package.json` (i pacchetti di ProseMirror e
`mdast-util-to-markdown`, che oggi arriva solo di riporto); i file di lingua. **Il server non cambia; gli schemi non cambiano**, quindi
l'impronta `rules` delle istruzioni per Claude resta quella (nota `2026-10-30-una-pagina-scritta-con-claude` §4). **Nota sua**: no, la
decisione è questo documento; sì se la misura del §3.2 trova una riscrittura che cambia il disegno.

## 4. La traduzione (voce 4)

### 4.1 Che cosa

«Traduci dall'italiano» accanto a «Copia dall'italiano», sotto ogni campo tradotto del form generato (`LocaleFields`), e nello scrittore
della pagina sulla lingua vuota (§3.5). Il testo dell'altra lingua va al servizio, la traduzione torna nel campo, **e chi scrive la
rilegge**: è una bozza come le altre, che passa dalla stessa pubblicazione e, per le pagine, dalla stessa approvazione. Nessuna
traduzione parte da sola, e nessuna viene salvata senza che qualcuno l'abbia vista.

### 4.2 Il servizio: Microsoft Translator, solo dal server

- **Il servizio** è Azure AI Translator (risposta 2 di Carmine, 22 ottobre 2026), la versione 3 dell'API (`/translate`), con il piano
  gratuito F0 (2 milioni di caratteri al mese secondo le condizioni pubblicate da Microsoft, da ricontrollare quando si apre l'account).
- **Lo chiama solo il server.** Il browser chiama `POST /api/translate` dell'hub; la CSP resta `connect-src 'self'` e la chiave non
  lascia mai il server.
- **Nel nucleo**, come il meteo: una cartella `Core/Translation/` con `ITranslator` (il contratto: un testo, da una lingua a un'altra,
  semplice o HTML), `AzureTranslator` (il client tipato, `AddHttpClient` con `AddStandardResilienceHandler` come `Core/Weather/`,
  ma **senza ritentare**: la sua strategia di ripetizione con `DisableForUnsafeHttpMethods()`, e ogni chiamata del traduttore è una
  POST, quindi non si ripete mai; restano il tempo massimo e l'interruttore del circuito. ⚠️ Perché: una traduzione ripetuta consuma la
  quota due volte, e un 429 ripetuto la consuma peggio. Un 429 o un guasto arrivano subito a chi ha premuto, che riprova se vuole),
  `TranslatorOptions` (`Translator:Key`, `Translator:Region`, `Translator:Endpoint` con il valore pubblico di default) e
  `TranslationEndpoints`. **Non nomina IVAO né l'Italia**: le lingue sono quelle di `division.json → locales`.
- **La chiave** sta in `secrets/*.json` (`"Translator": { "Key": …, "Region": … }`) o nelle variabili `Translator__Key`,
  `Translator__Region`; `docs/DEPLOYING.md` la aggiunge alla tabella dei segreti, `docs/FORKING.md` dice che è facoltativa. ⚠️ Mai in
  `config/division.json`, mai nel repository (`CLAUDE.md` §6). **Senza la chiave** (o con la chiave incompleta) il servizio non si
  registra, il bootstrap `/api/me` dice `translation: false`, **il tasto non c'è**, e l'endpoint risponde 404: l'hub parte lo stesso (non
  è l'OAuth, senza il quale l'hub rifiuta di partire).

### 4.3 L'endpoint e chi può chiederlo

- **`POST /api/translate`**, `{ from, to, format, texts: [...] }` → `{ texts: [...] }`, dove `format` è `plain` o `html`: **una lista
  di testi**, nello stesso ordine all'andata e al ritorno, perché l'API v3 accetta una lista in una richiesta sola (fino a 1000 elementi e
  50 000 caratteri in tutto). Un campo è una lista di uno; «Traduci quello che manca» (§4.6) è una richiesta sola. Un endpoint scritto a
  mano in più, nel conteggio del §16.6, come quelli della fase 3. I controlli con `Refusals` e `CrudProblems.Validation`: le due lingue
  sono della divisione e diverse; la lista non è vuota, nessun testo è vuoto, e i limiti sono quelli dell'API (1000 testi, 50 000
  caratteri in tutto), così una richiesta che passa i controlli dell'hub non è rifiutata da Microsoft per la misura. Un errore del
  servizio — la quota finita, il servizio che non risponde — è un `ProblemDetails` 503 con `errors.translation.unavailable`, e il campo
  dice «La traduzione non è disponibile adesso: riprova più tardi o scrivila».
- **Chi** (domanda 6). Rivalutata due volte nella revisione (rilievi del master sulla #562,
  [il primo](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/562#issuecomment-7241947857) e
  [il secondo](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/562#issuecomment-7241989779)). **Carmine ha scelto la (c)**
  ([la risposta](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/562#issuecomment-7245354426)): `Content.Translate` è un permesso
  di dipartimento. Le tre strade che aveva davanti, con il loro costo, restano scritte qui perché la scelta si legga con le alternative:
  - **(a)** un permesso **globale** `Content.Translate`, dato con un grant a una posizione o a un VID. ⚠️ Un permesso globale arriva a un
    grant solo se è `GrantableAlthoughGlobal`, e `PermissionCatalog` rifiuta di partire con qualunque altro che non sia `Awards.Assign`
    («a second one is a decision with its own note, which changes this line too»); lo dice anche `CLAUDE.md` §2 («only `Awards.Assign`,
    given whole»). **Costo**: una modifica del nucleo con una **nota sua** — `PermissionCatalog`, `CorePermissions`, la riga di `CLAUDE.md`
    §2, che cambia il maintainer —, e per darlo a tutto lo staff una riga di `positionGrants` per dipartimento (una dozzina).
  - **(b)** chi è staff o superadmin (`IsStaff || IsSuperadmin`, il test della guardia del browser `requireStaff`), senza un permesso.
    **Costo**: la **prima autorizzazione del server fuori dal catalogo e dall'handler unico** (`CLAUDE.md` §2: «A permission: named
    `<Area>.<Action>` and added to the module's catalogue»), quindi un'eccezione con una **nota sua**; e chi scrive con un grant su una riga
    (il briefing di un tour) senza essere staff resta senza tasto, e non c'è modo di darglielo.
  - **(c)** un permesso **di dipartimento** `Content.Translate`, tenuto come `Content.Edit`: nella matrice dei livelli
    (`RolePermissionMatrix`) accanto a `Content.Edit` per coordinator, assistant e advisor, così lo staff che scrive lo ha già dalla sua
    posizione, e chiunque altro lo riceve con un grant come ogni permesso di dipartimento; l'endpoint lo chiede con `ICurrentUser.HasAny`,
    come si fa aprendo un elenco prima di avere una riga in mano. HQ e Web lo raggiungono su ogni dipartimento, il superadmin sempre.
    **Costo**: il dipartimento di questo permesso non restringe niente (una traduzione non ha una riga, quindi «su quale dipartimento» non
    vuol dire nulla: chi lo ha su uno lo usa ovunque), ed è detto qui e nel commento del catalogo; la matrice cambia di tre righe. **Nessuna
    eccezione**: è il meccanismo dei permessi com'è, caso (b) di `CLAUDE.md` §5, e la nota è questo documento.

  **Scelta la (c)**: è l'unica che non apre un'eccezione a una regola decisa, arriva da sola a «lo staff che scrive» della risposta
  di Carmine senza righe nuove in `division.json`, e si dà o si toglie a una persona con un grant come ogni altro permesso. Niente
  seconda eccezione di `GrantableAlthoughGlobal`, niente autorizzazione con `IsStaff`, e `CLAUDE.md` §2 non cambia.
- **Il limite**: `RequireRateLimiting(HubRateLimits.MemberWrites)`, il limite per VID del nucleo (`CLAUDE.md` §2: 30 richieste in 60 s
  per VID, di default), che `MemberWriteLimitTests` trova da solo. Con la lista di testi una pagina intera è una richiesta, quindi il
  limite non si raggiunge traducendo; se arriva lo stesso un **429**, l'editor lo dice («Troppe richieste: riprova fra un minuto»), il
  campo resta com'era e niente si scrive a metà. Nessun contatore mensile dei caratteri: la quota la tiene Microsoft, e oltre la quota
  risponde con un errore che diventa il 503 detto sopra.

### 4.4 Il Markdown passa come HTML

L'API traduce il testo semplice o l'HTML; il Markdown, mandato come testo, torna con i segni spostati (`**` staccati dalla parola,
elenchi rinumerati). Quindi un campo `markdown` viaggia **come HTML**, e per scriverlo e rileggerlo basta **lo schema del §3.2**, in
tutti e due i versi: Markdown → documento ProseMirror con il convertitore della 7.1a → HTML con il `DOMSerializer` di `prosemirror-model`
(il `toDOM` di ogni nodo e segno dello schema); e la risposta HTML → documento con il `DOMParser` dello stesso pacchetto (il suo
`parseDOM`) → Markdown con lo scrittore del §3.2. Nessuna dipendenza nuova.

- **Le strade scartate** (rilievo 4 del master): `mdast` → `hast` → stringa chiede `hast-util-to-html`, che non è nel lockfile (c'è
  solo `mdast-util-to-hast`, di riporto); `renderToStaticMarkup` di `MarkdownContent` dà l'HTML disegnato, con le classi di Tailwind di
  ogni elemento, che l'API rimanda indietro e che il ritorno dovrebbe riconoscere una per una.
- **Il colore** esce come lo disegna il renderer: un `<span>` con la classe di `textColourClass(colour)`
  (`shared/ui/textColours.ts`, come in `markdownSyntax.ts`), e il `parseDOM` del segno lo riconosce dalla stessa classe
  (`isTextColour`). Un attributo inventato per il viaggio (`data-colour`) sarebbe un secondo nome dello stesso colore.
- **Il codice nella riga** esce come `<code class="notranslate">`: l'API non traduce quello che ha `notranslate`, e un nominativo o un
  codice ICAO restano com'erano. È il `toDOM` del viaggio, non quello della pagina.

Per questo **la traduzione viene dopo il pezzo 1** (§8): nessun convertitore scritto due volte. Un campo semplice viaggia come
`plain`.

### 4.5 La privacy

- **Che cosa esce**: il testo di un campo, quando chi scrive preme il tasto; niente altro — nessun VID, nessun nome di chi chiede, nessun
  identificativo della riga. Lo dice una frase accanto al tasto la prima volta che compare (come `me.discord.privacy`): «Il testo viene
  mandato a Microsoft Translator per la traduzione.»
- **Dove si scrive**: nel piano (§9.7, «Privacy dei membri»: il servizio esterno, che cosa riceve, che non è chiamato senza un clic) e in
  `docs/FORKING.md`; la pagina della privacy della divisione è un contenuto editoriale, e la riga la aggiunge chi la cura.
- ⚠️ Il testo di un contenuto può contenere un nome (il nome di uno staffer in una pagina dello staff): esce solo se chi scrive lo
  traduce. Non si filtra: la frase accanto al tasto lo dice.

### 4.6 Tutta la pagina in una volta (domanda 7)

**(a)** Nella 7.4, «Traduci quello che manca» nella barra dell'editor: ogni campo del corpo (e i campi della riga: titolo, riassunto)
ancora vuoto nella lingua sullo schermo, tradotto dall'altra, in **una richiesta sola** con la lista dei testi (§4.3) e come **un
passo solo** della storia, con il numero dei campi e dei caratteri prima di partire; una pagina che passa i 50 000 caratteri o i 1000
campi si divide in poche richieste, una dopo l'altra, e una che non riesce lascia la pagina com'era — **scelta** (risposta 7): su una pagina di dieci blocchi è quello che toglie il tempo, e la storia la rende
annullabile; **(b)** solo un campo alla volta.

### 4.7 File del nucleo, nota sua

**File del nucleo**: `Core/Translation/` (nuova), la registrazione in `Program.cs`, il bootstrap (`/api/me`, `translation`),
`shared/forms/LocaleFields.tsx` (il tasto), lo scrittore della pagina (§3.5), il client generato (`pnpm gen:api`), i file di lingua,
`docs/DEPLOYING.md`, `docs/FORKING.md`; e, con la risposta (c) alla domanda 6, `CorePermissions` (`Content.Translate` di
dipartimento) e `RolePermissionMatrix` (le tre righe accanto a `Content.Edit`). `PermissionCatalog`, `config/division.json` e
`CLAUDE.md` non cambiano. Le prove: l'endpoint con un `ITranslator` finto (nessuna chiamata vera
in CI), il 404 e il tasto assente senza la chiave, i rifiuti, il limite e il 429, nessuna ripetizione verso il servizio, la lista che torna
nell'ordine; il permesso nella matrice (chi lo ha dalla posizione, chi con un grant, chi no); il viaggio del Markdown per HTML con i
casi del §3.9. **Nota sua**: no, la risposta (c) usa il meccanismo dei permessi com'è. La decisione è la risposta 2 di Carmine del 22
ottobre più la risposta 6 del §9.

**Com'è andata** (PR 7.3a, ramo `feat/7-3a-translator`). La 7.3 è **due PR**, come il §8 e `CLAUDE.md` §0 regola 6 chiedono dove
si leggono meglio a parte: la **7.3a** è il nucleo del server (questa), la **7.3b** (`feat/7-3b-translate-button`) il tasto in
`LocaleFields` e il viaggio per HTML, in coda dopo la 7.3a. Nessuna nota sua: le scelte sotto stanno tutte dentro il design.

- **`Core/Translation/`**: `ITranslator` (una lista di testi, `TranslationFormat.Plain` o `Html`, la stessa lista nello stesso
  ordine al ritorno, `TranslationUnavailableException` quando il servizio non traduce), `AzureTranslator` (l'API v3, la chiave e
  la regione negli header `Ocp-Apim-Subscription-Key` e `-Region`, il corpo `[{ "Text": … }]` e nient'altro), `TranslatorOptions`
  (`Key`, `Region`, `Endpoint` col valore pubblico), `TranslationServiceCollectionExtensions` (`AddTranslation`) e
  `TranslationEndpoints`. ⚠️ **Il client non ritenta**: `AddStandardResilienceHandler` con `Retry.DisableForUnsafeHttpMethods()`;
  un test lo prova col client registrato come lo registra l'hub e la rete finta in fondo (`AzureTranslatorTests`): 429, 403, 401,
  500, 503 e una rete che non risponde arrivano **una volta** al servizio e diventano subito «non disponibile». La mutazione è
  provata: senza `DisableForUnsafeHttpMethods` quattro casi diventano rossi (429, 500, 503 e la rete che non risponde, che il
  gestore standard ripete; 401 e 403 non li ripete comunque).
- ⚠️ **«Il servizio non si registra» è diventato «il servizio non si usa».** Il §4.2 diceva che senza la chiave il servizio non
  si registra; ma l'hub decide quando costruisce gli oggetti e mai quando li registra (`AddIvaoIntegration` lo spiega: un host
  di prova e un'installazione aggiungono le fonti della configurazione dopo), quindi una chiave letta alla registrazione sarebbe
  letta troppo presto. Il client e l'endpoint ci sono sempre, e **la domanda è `TranslatorOptions.IsConfigured`**, letta da
  `/api/me` e dall'endpoint a ogni richiesta: senza, `translation: false` e 404, e nessuna chiamata parte. Quello che vede chi usa
  l'hub è quello del §4.2. **Dalla revisione del master** ([il commento sulla #567](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/567#issuecomment-7379931197)):
  i tre lettori — `/api/me`, l'endpoint e `AzureTranslator` — leggono `IOptionsMonitor`, non `IOptions`, che si legge una volta
  sola: una chiave scritta in un file di `secrets/` che c'era all'avvio vale **senza riavvio** (`reloadOnChange`), un file nuovo
  alla partenza dopo. Un test lo prova (`AKeyWrittenAfterTheStartCountsWithoutARestart`).
- **Una sezione a metà** — la chiave senza la regione, o un indirizzo che non è `https` — conta come nessuna sezione: l'hub parte e
  non offre la traduzione. Non come Discord, che rifiuta di partire: il §4.2 dice che la traduzione «non è l'OAuth». La regione
  è obbligatoria anche per una risorsa globale (`global`), per non avere due modi di dire la stessa chiave.
- **`/api/me`** ha un campo nuovo in cima, `translation` (booleano, l'installazione); chi può premere è `Content.Translate` nei
  permessi, come ogni altro tasto. Nove prove del browser che scrivono un bootstrap a mano hanno preso `translation: false`, due
  delle quali nei moduli (`events`, `flightops`): sono le prove del tipo di `/api/me`, non codice dei moduli.
- **L'endpoint**: `POST /api/translate`, `{ from, to, format, texts }` → `{ texts }`, alla porta la policy del catalogo
  `Content.Translate` (che risponde con `HasAny` quando non c'è una riga in mano) e `HubRateLimits.MemberWrites`. L'ordine: chi
  non ha il permesso ha 401 o 403 anche senza la chiave; con il permesso, senza la chiave 404; poi i rifiuti con `Refusals` e
  `CrudProblems.Validation`, campo per campo (`from`, `to`, `format`, `texts`, chiavi `errors.translation.*`); poi il servizio.
  `format` è una stringa, `plain` o `html`, come la scrive il §4.3 (un enum dell'hub viaggerebbe `Plain`/`Html`). I limiti sono
  quelli di una chiamata dell'API: 1000 testi, 50 000 caratteri contati come li conta .NET (unità UTF-16), il markup compreso per
  l'HTML, come lo conta Microsoft. **Un 429 di Microsoft è un 503** come ogni altro guasto: il 429 dell'hub è solo quello del
  limite dei membri, che l'editor dice con le sue parole (§4.3). Anche una risposta malformata è un 503, compreso un elemento
  `null` nella lista (dalla revisione del master: prima era un 500).
- **Il permesso**: `Content.Translate` in `CorePermissions` (di dipartimento) e nella matrice accanto a `Content.Edit` per
  coordinator, assistant e advisor; `RolePermissionMatrixTests` lo tiene, e la prova d'integrazione lo chiede a un coordinator e a
  un advisor dalla posizione, a un membro con un grant su un altro dipartimento e al superadmin, e lo nega a un membro senza niente. `PermissionCatalog`,
  `config/division.json` e `CLAUDE.md` non cambiano.
- **Le lingue** vanno al servizio come le scrive `division.json → locales`: `it` ed `en` sono i codici di Microsoft. Una divisione
  con un codice che Microsoft scrive diverso (`pt-BR` è `pt`) avrà un 503 finché qualcuno non scrive la corrispondenza: non serve
  oggi, ed è detto qui e in `docs/FORKING.md`, che chiede codici che Translator conosce (`pt`, `zh-Hans`).
- **Il conteggio del §16.6**: un endpoint scritto a mano in più nella famiglia dei contenuti, `POST /api/translate`, come il
  design prevede.
- **Le prove**: tutte con un `ITranslator` finto (`TranslationEndpointTests`) o con la rete finta in fondo al client
  (`AzureTranslatorTests`); nessuna chiama Azure, e in nessun posto c'è una chiave vera. Il controllo del §3.9 per la 7.3 — che
  Translator tenga gli attributi `data-*` — resta della 7.3b e, senza una chiave, **non è verificato**.

**Com'è andata** (PR 7.3b, ramo `feat/7-3b-translate-button`, in coda dopo la 7.3a). Il tasto nel form generato e il viaggio
per HTML. Nessuna nota sua.

- **Il tasto**: «Translate from English» / «Traduci da inglese», sotto ogni campo tradotto di `LocaleFields`, accanto a «Copia da»
  e alle stesse condizioni (l'altra lingua è scritta), e solo se l'installazione ha la chiave e chi scrive ha `Content.Translate`
  da qualche parte (`offersTranslation`, in `shared/forms/translation.ts`). Il testo italiano è «Traduci da {lingua}» e non
  «Traduci dall'italiano» del §4.1: è la forma di «Copia da» accanto, e regge ogni lingua che una divisione aggiunge
  («dall'tedesco» no). La traduzione **sostituisce** quello che c'è nella lingua aperta; su una lingua già scritta **chiede
  prima** (vedi «La revisione», sotto), su una vuota va subito. Il campo diventa sporco e chi scrive la rilegge prima di salvare. Mentre aspetta, il tasto dice «Traduzione in corso…» e tutti i tasti di traduzione del
  campo si fermano. Un rifiuto lascia il campo com'era e lo dice sotto i tasti, con `describeProblem`: il 503 con il titolo che
  il server ha già scritto nella lingua di chi chiede, il 429 con le parole del limite dei membri (`errors.tooManyRequests.title`).
- **Chi lo vede** arriva al form come il nome della divisione arriva al titolo della scheda: un contesto dato **una volta alla
  radice** (`TranslationOffer` in `routes/__root.tsx`, da `/api/me`), letto da `useTranslationOffer`. Nessuna schermata passa una
  proprietà nuova a `SchemaForm`; dove nessuno lo dà (una prova, la cornice di un blocco interattivo) il tasto non c'è.
- **Il viaggio** (§4.4) è `features/content/prose/travel.ts`, accanto allo schema della 7.1a, che **non cambia**:
  `markdownToHtml` con un `DOMSerializer` del viaggio costruito sui nodi e i segni dello schema, dove il codice nella riga è
  `<code class="notranslate">` e il codice in blocco `<pre class="notranslate">`; `htmlToMarkdown` con il `DOMParser` dello schema
  e `preserveWhitespace: 'full'`, come la prova della 7.1a. ⚠️ La risposta del servizio si legge in un documento suo (il
  `DOMParser` del browser), che non esegue script e non carica immagini: un `innerHTML` su un `div`, anche staccato, carica le
  immagini e ne esegue gli `onerror`.
- **ProseMirror resta fuori dal bundle dei form**: `translateField` carica il viaggio con un `import()` solo quando qualcuno preme
  un campo Markdown. La build lo mette in un pezzo suo (`travel-*.js`, 84 kB, 26 kB compressi).
- **La frase della privacy** (§4.5) sta accanto al tasto finché chi scrive non ha tradotto una volta, poi resta nel `title` del
  tasto: «la prima volta che compare» letto come «finché non l'ha usato». Il ricordo è in `localStorage`
  (`hub.translation.privacySeen`), come le larghezze dei pannelli dell'editor, e senza `localStorage` la frase resta sempre.
- **Fuori da questa PR**: il tasto nello scrittore della pagina sulla lingua vuota (§4.1, §3.5) è dei file della 7.1b
  (`Written`, `BodyEditor`), che corre accanto: viene dopo il suo merge, con la 7.4 che tocca già `BodyEditor`.
- **Le prove**: `LocaleFields.translate.test.tsx` (nessun tasto senza l'offerta; un campo semplice va `plain` e torna nella lingua
  vuota; la frase sparisce dopo il primo uso e resta nel `title`; un campo Markdown va `html` con il codice `notranslate` e torna
  Markdown; il 503 e il 429 lasciano il campo com'era e lo dicono), con `api.POST` finto; `travel.test.ts` (andata e ritorno di
  nove forme, il `notranslate`, una risposta senza gli attributi `data-*`, una risposta con uno script e un `onerror` che non
  toccano la pagina). Che Microsoft tenga `data-level`, `data-written`, `data-title`, `data-lang` e `data-spread` (§3.9) **non è
  verificato** senza una chiave: se li toglie, si perde quello che la 7.1a ha già detto (un `####` che torna `###`, l'indirizzo
  scritto dove la pagina ne disegna un altro).
- **La revisione** ([commento del master](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/568#issuecomment-7379884377)):
  - `shared/` non importa più da `features/`: `shared/forms/translation.ts` conosce solo la forma del viaggio
    (`MarkdownTrip`, `LoadMarkdownTrip`), e il caricatore — l'`import()` di `travel.ts` — lo scrive la radice
    (`routes/__root.tsx`), che lo passa a `TranslationOffer` (`loadTrip`, `null` quando il tasto non si offre).
  - Anche l'HTML scritto su righe sue (`html_block`) parte `notranslate`: la pagina lo disegna come parole scritte, non da
    tradurre.
  - `markdownToHtml` scrive l'HTML in un documento suo (`document.implementation.createHTMLDocument`), non in quello della
    pagina, dove un'immagine comincia a caricarsi appena il suo elemento esiste.
  - **Una risposta che arriva dopo che chi scrive ha scritto in quella lingua resta fuori**: il campo ricorda che cosa c'era
    quando si è premuto, e se ora c'è altro la traduzione non entra e il campo lo dice (`form.translate.leftOut`). Si è scelto
    questo e non il campo fermo durante la richiesta: chi scrive non perde la tastiera mentre il servizio risponde.
  - La frase della privacy è **uno stato per tutto l'albero**, in `TranslationOffer`: tradotto un campo, non la dice più nessuno.
  - **Su una lingua già scritta, «Traduci da …» chiede conferma** prima di sostituire; su una vuota traduce subito come prima, e
    «Copia da …» non chiede mai (Carmine, [risposta sulla #568](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/568#issuecomment-7380564123)).
    La domanda è il `ConfirmDialog` che c'è già (`shared/ui`), con il suo tasto al posto del tasto di traduzione: «Sostituire
    quello che è scritto in {lingua}?», da quale lingua viene la traduzione, che niente è salvato finché non si salva il form, e
    la frase della privacy, che lì il tasto non porta nel `title`. Chiavi `form.translate.replace.*` nelle due lingue. Il campo
    da lasciare fuori si legge al momento della conferma, non dell'apertura. ⚠️ Il tasto del `ConfirmDialog` ha la misura
    normale e non la `sm` degli altri tasti sotto il campo: il componente non ha una proprietà per la misura, e aggiungerla
    sarebbe una modifica del nucleo per una differenza di pochi pixel.
  - Prove della conferma: annullata non parte niente e il campo resta; confermata sostituisce; «Copia da …» non chiede; su
    una lingua vuota non c'è domanda e il tasto porta la privacy nel `title`. Una mutazione che toglie la domanda ne fa fallire
    tre.
  - Prove nuove: `translation.test.ts` (`offersTranslation`: chiave e permesso, anche da un grant su una riga; senza chiave
    niente; senza permesso niente), in `travel.test.ts` l'`html_block` `notranslate` con andata e ritorno, e in
    `LocaleFields.translate.test.tsx` la risposta lasciata fuori (presa da una mutazione che toglie il controllo) e la frase
    della privacy detta una volta per due campi. La prova di `LocaleFields` carica il viaggio come la radice: è una prova, che
    compone quello che compone la radice.

**Com'è andata** (PR 7.4, ramo `feat/7-4-translate-missing`). Il §4.6 com'è scritto, più il tasto nello scrittore della pagina
rimasto fuori dalla 7.3b. Nessuna nota sua, nessun file del server, nessuna chiave nuova del contratto (`pnpm gen:api` non
serve); `Written` e `picking`, che la 7.2 tocca accanto, non cambiano.

- **Il tasto** «Translate what is missing» / «Traduci quello che manca» è uno dei `tools` di `BodyEditor`, accanto ad Annulla e
  Ripeti, e c'è solo dove c'è l'offerta della 7.3b (`useTranslationOffer`: la chiave dell'installazione e `Content.Translate`).
  Quindi compare anche nel briefing di un tour e nella descrizione di un evento, che usano lo stesso editor, per il loro corpo.
  I campi della riga li porta chi possiede l'editor (`BodyEditor.row`, `TranslatableRow`): oggi solo `ContentEditor`, con il
  titolo e il riassunto. ⚠️ Il titolo di un tour o di un evento sta nel loro form, non qui: lì si traduce col tasto del campo.
- **Che cosa trova** (`features/content/missingTexts.ts`): ogni campo `localized` dello schema di ogni blocco — anche dentro un
  oggetto o in ogni voce di una lista, letto con `readFields` come lo legge il pannello —, vuoto nella lingua sullo schermo
  mentre un'altra lingua lo ha, con il percorso dello scrittore (`cards.2.title`, `writtenAt`, `bodyPath.ts`). Con più di due
  lingue la fonte è la prima scritta nell'ordine di `division.json → locales`. **Restano fuori**: il nome di una sezione (non si
  disegna per chi visita, e la pubblicazione non lo chiede in ogni lingua: `MissingLocales` legge le `props` dei blocchi), un
  oggetto tradotto (`localizedObject`, come la SEO della riga: il §4.6 dice titolo e riassunto), un blocco di un tipo che
  questa build non conosce.
- **Prima di partire** il `ConfirmDialog` che c'è già: «3 campi, 412 caratteri, dall'italiano», che la traduzione entra come un
  passo solo e annullabile e che niente è salvato prima della bozza, e la frase della privacy (§4.5). I caratteri sono quelli
  scritti, non l'HTML che viaggia: è quello che chi scrive riconosce. Se non manca niente la domanda lo dice e il tasto di
  conferma è spento.
- **Le richieste** (`translateFields`, in `shared/forms/translation.ts`, accanto a `translateField`, che ora passa da lì: un
  campo è una lista di uno). ⚠️ **Una richiesta per coppia di lingue e per formato, non una sola**: il formato è della
  richiesta (l'endpoint della 7.3a, `{ from, to, format, texts }`), quindi una pagina con titoli e testi Markdown fa **due**
  richieste, una `plain` e una `html`. Mandare anche il testo semplice come HTML vorrebbe dire scriverne e rileggerne gli
  `&lt;` e affidare al servizio gli a capo di un testo su più righe, che in HTML non contano: due richieste costano meno.
  Oltre i limiti di una chiamata (1000 testi, 50 000 caratteri contati su quello che viaggia, l'HTML compreso, come li conta
  il server) la lista si divide, e le richieste partono una dopo l'altra. **Tutto o niente**: una richiesta rifiutata lancia
  l'`ApiError` di ogni chiamata, e niente di quello che hanno risposto le richieste prima arriva alla pagina.
- **Un passo solo** (`BodyEditor.translateInto`): la risposta si scrive sul corpo **com'è quando arriva**, non com'era quando si
  è premuto, e solo nei testi ancora vuoti: quello che è stato scritto nel frattempo vince, e la barra dice quanti campi sono
  rimasti fuori (`content.editor.translateMissing.leftOut`), come `form.translate.leftOut` per un campo. Ogni scrittura passa
  da `writtenValues`, come quella della pagina. I campi della riga vanno a chi la possiede con lo stesso passo
  (`step.before`, `step.after`): in `ContentEditor` il ricordo dell'import (`ImportRun`) è diventato **`RowStep`**, un passo
  che ha scritto anche i campi della riga, con quello che fanno l'annulla e il ripeti; l'import e la traduzione ne sono due
  casi, e la regola «annullando oltre `before` si rimettono i campi» è scritta una volta. Se manca solo il titolo il corpo non
  cambia, ma il passo c'è lo stesso (un oggetto nuovo uguale al corpo): è il passo con cui l'annulla riprende il titolo.
  L'annulla rimette in ogni campo tradotto quello che c'era in quella lingua, e lascia le altre lingue come sono.
- **Lo scrittore della pagina** (§3.5, §4.1): sulla lingua vuota, accanto a «Copia da …», «Traduci da …» con la stessa
  `translateField`, lo stesso viaggio (`mode === 'prose'` va `html`) e le stesse parole per un rifiuto, dette nella barra
  (`role="alert"`). La frase della privacy sta nel `title` del tasto e, finché chi scrive non ha tradotto una volta, accanto al
  tasto; lo stato è quello di `TranslationOffer`, comune con i campi del form. La traduzione entra **come una scrittura**,
  con `copyFrom`: un passo della storia come quello che si batte. ⚠️ Entra solo se lo scrittore è ancora aperto e il campo
  ancora vuoto: una risposta che arriva dopo che si è scritto, o dopo che il cursore è uscito, resta fuori senza dirlo. Scriverla
  dopo l'uscita vorrebbe dire scrivere con l'`onWrite` di uno scrittore chiuso, sopra un corpo che intanto può essere cambiato.
- **Il bundle**: `TranslateMissing` sta nel pezzo dell'editor senza portarci ProseMirror; il viaggio arriva con il caricatore
  della radice solo quando c'è un campo Markdown da tradurre.
- **Le prove**: `missingTexts.test.ts` (i campi vuoti, nelle voci di una lista e nelle sezioni annidate; il nome della sezione
  e un tipo sconosciuto no; la fonte con tre lingue; i campi della riga), `translateFields.test.ts` (una richiesta per formato,
  le risposte nell'ordine, il viaggio caricato solo per il Markdown, due lingue di partenza, i tagli a 1000 testi e a 50 000
  caratteri, un rifiuto che non restituisce niente), `BodyEditor.translateMissing.test.tsx` (nessun tasto senza l'offerta; la
  domanda con i numeri e la privacy; corpo e titolo in un passo, e un annulla che torna al corpo di prima; solo il titolo; niente
  da tradurre; il 503 e il 429 che lasciano la pagina com'era; il titolo scritto mentre la risposta arrivava, rimasto fuori),
  `prose/PageWriter.translate.test.tsx` (nessun tasto senza l'offerta; prosa per HTML e riga semplice; il 429 nella barra; una
  risposta dopo una scrittura, rimasta fuori), e in un browser `e2e/translate-missing.spec.ts` (titolo, titolo di blocco e testo
  Markdown tradotti con un tasto, un annulla che toglie tutto e un ripeti che lo rimette; il tasto dello scrittore su un
  titolo vuoto), con `/api/translate` risposto dalla prova. Due mutazioni provate: senza il controllo «ancora vuoto» nello
  scrittore e nei campi della riga cadono le due prove di quello che resta fuori.
- **Non verificato**: il servizio vero, senza una chiave — come per la 7.3, nessuna prova chiama Azure; in particolare che
  Microsoft risponda a una lista di HTML lunga tenendo gli attributi `data-*` (§3.9) resta da vedere con la chiave.

## 5. Le fasce ai lati (voce 10)

### 5.1 Che cosa

Due fasce facoltative, a sinistra e a destra di una pagina, con **soli blocchi di dati**, che si vedono **da 1600 px in su** (risposta 3
di Carmine). Sotto, la pagina è quella di oggi. Nella home, per esempio, gli eventi dei prossimi giorni a destra e le sessioni di
training a sinistra.

### 5.2 Nel modello: una sezione in cima alla pagina con la sua regione (domanda 8)

**(a)** Una sezione **del primo livello** (non una riga) prende una proprietà nuova della busta, **`region`**: `start` (la fascia
sinistra), `end` (la destra), assente = la pagina, come `align` assente è sinistra — **scelta** (risposta 8). Una fascia è l'insieme delle
sezioni con quella regione, nell'ordine in cui stanno nel corpo. Perché così:

- **ogni controllo del server le vede già**: il tipo conosciuto, il pubblico di un blocco (un blocco dello staff in una fascia di una
  pagina pubblica è rifiutato come altrove), le foto, la cattura dei blocchi `frozen` alla pubblicazione, il testo della ricerca, la
  dimensione. Sono sezioni, e `EnumerateSections` le enumera. È lo «strutturati bene» di Carmine: una parte vera del modello, non un
  pezzo appeso che un controllo dimentica;
- **i template** le reggono come ogni sezione (`required`, `locked`, `allowedBlocks`), l'«allinea» le mostra, la storia delle versioni e
  il confronto le contano;
- **`schemaVersion` resta 1**: è un campo in più, facoltativo, e un corpo di prima è un corpo senza fasce.

**(b)** Un oggetto nuovo nella radice del corpo, `aside: { start: Block[], end: Block[] }`: più vicino alla parola «fascia», ma ogni
controllo del server e del browser che oggi visita `sections` andrebbe insegnato a visitare anche lui, e quello che non lo impara lascia
passare un blocco che altrove si ferma.

### 5.3 Le regole, controllate dal server

Il server controlla la regione come controlla `align` e `span`, da un insieme chiuso (`BlockDocumentWalker.Regions`), e rifiuta:

- un valore fuori dall'insieme (`errors.body.regionUnknown`), o una `region` su una riga (`errors.body.regionNotTopLevel`);
- una sezione di fascia con righe o con un `layout` che non è `stacked` (`errors.body.bandShape`): la fascia è stretta, una colonna sola;
- un blocco che non è di dati in una fascia (`errors.body.bandOnlyData`): il server conosce il `kind` di ogni tipo dalla metà C# del
  blocco, quindi non legge le `props`;
- una fascia su un corpo che non ne ha (`errors.body.bandNotHere`): la validazione la permette solo quando chi salva lo dice, e lo dice
  solo il salvataggio di una **pagina** (domanda 9). La descrizione di un evento e il briefing di un tour, che usano lo stesso walker, non
  la permettono.

La larghezza di una sezione di fascia (`width`) non vuol dire niente e non si sceglie: la decide il disegno (§5.4). Sfondo e spazio
interno sì, dagli otto sfondi, come ogni sezione.

### 5.4 Il disegno

- **Sul sito**: il renderer divide le sezioni del primo livello per regione. Sotto i 1600 px si disegnano solo quelle della pagina, e
  le fasce non ci sono (nemmeno sotto: la risposta 3 è «visibili solo su uno schermo largo»). Da 1600 px tre colonne: le fasce larghe
  ciascuna 20 rem, la pagina nel mezzo, con le sue larghezze (`narrow`, `default`, `wide`, `full`) misurate sulla colonna di mezzo; le
  fasce **restano in vista scorrendo** (`sticky`) e scorrono da sole se sono più lunghe della finestra. Ogni fascia è un `<aside>` con il
  suo nome per chi usa un lettore di schermo («Colonna a sinistra», «Colonna a destra»).
- ⚠️ **Da misurare nella PR**: la soglia va letta sulla larghezza che la pagina ha davvero (una container query sul contenitore del
  layout pubblico, non la finestra), perché i blocchi già scelgono le loro forme con le container query (`containerQueries.test.ts`) e una
  fascia di 20 rem è un contenitore stretto: ogni blocco di dati deve reggere 20 rem, e quello che non regge si sistema nella stessa PR o
  si rifiuta nelle fasce con la ragione (un elenco dei tipi ammessi, come `allowedBlocks`).
- **Le sezioni `full`**, con lo sfondo da bordo a bordo, vanno da bordo a bordo **della colonna di mezzo** (domanda 10): (a) le fasce
  accanto a tutta la pagina — **scelta** (risposta 10), una regola sola; (b) le fasce che cominciano dalla seconda sezione, perché la prima, di
  solito l'hero, resti larga come la finestra.
- **In stampa** le fasce non ci sono (`blocks/print.ts`).
- **Nell'editor**: la pagina nel mezzo è più stretta di 1600 px, quindi le fasce si disegnano **dopo la pagina**, ognuna con la sua
  etichetta come le sezioni («Fascia a destra — si vede da 1600 px»); la struttura le mostra in tre gruppi (fascia a sinistra, pagina,
  fascia a destra). Si aggiungono dal pannello della pagina («+ fascia a sinistra», «+ fascia a destra»), solo su una pagina, e la tavolozza
  con una fascia scelta offre solo i blocchi di dati. L'anteprima nella scheda nuova (fase 3 §4.7) le mostra vere, alla larghezza della
  finestra.

### 5.5 Quello che viene con il modello

- **L'import da Claude**: la `region` è del file come `column` e `align`, solo sulle sezioni del primo livello; le istruzioni la spiegano,
  e l'impronta `rules` cambia (un file scaricato prima è rifiutato con `content.import.rulesChanged`, e le note di rilascio lo dicono).
- **Le istruzioni composte** e la guida «Come si fa una pagina» (nota `2026-11-25-la-guida-per-chi-scrive`) dicono che cosa va in una
  fascia.
- **`docs/UI-GUIDELINES.md`**: la fascia, la sua larghezza, la soglia, «solo blocchi di dati».

### 5.6 L'esempio della home

Gli «enti aperti» dell'esempio del 22 ottobre non hanno un blocco: oggi nessun blocco di dati elenca le postazioni ATC aperte. È un
blocco nuovo del nucleo, che legge le sessioni attraverso `INetworkSessionSource` (`Core/Ivao/NetworkSessionSource.cs`), con la sua PR e
la sua riga nella tavolozza: non un pezzo di questa fase. La home seminata **non** prende fasce da sola: un seme cambia solo un'installazione
nuova, e sulla prova le aggiunge lo staff.

### 5.7 File del nucleo, nota sua

**File del nucleo**: `blocks/envelope.ts` (`REGIONS`, `region` nella sezione), `Core/Content/BlockDocumentWalker.cs` (l'insieme, i
rifiuti, l'opzione di chi salva), il salvataggio di un contenuto in `Core/Content/` (l'opzione per le pagine), `blocks/ContentRenderer.tsx`
(le tre colonne), `blocks/print.ts`, `features/content/` (struttura, pannello della pagina, tavolozza, `templateDiff`, le istruzioni e l'import
per Claude), i file di lingua, `docs/UI-GUIDELINES.md`. **Nota sua**: no; la decisione è la risposta 3 di Carmine del 22 ottobre più le
domande 8–10 di questo documento.

**Com'è andata** (PR 7.5b, ramo `feat/7-5b-side-bands-drawing`). Il §5.4–§5.5 com'è scritto, con quattro cose misurate nella PR:

- ⚠️ **Il contenitore del layout pubblico non arrivava mai a 1600 px.** Il `main` di `Shell` (`app/layouts/Chrome.tsx`) è largo al più
  `max-w-6xl` (72 rem, 1152 px): una container query di 100 rem su di lui non scatta su nessuno schermo, e le fasce non si sarebbero mai
  viste. Il `main` ora cresce **solo per una pagina che ha fasce** (`has-[[data-bands]]:max-w-[112rem]`, 20 + 70 + 20 rem più il suo
  margine), e il renderer tiene la colonna di mezzo a 70 rem sotto la soglia: una pagina senza fasce non cambia di un pixel, una con le
  fasce sotto i 1600 px è quella di prima. La soglia resta letta sulla pagina (`--container-view-bands: 100rem`), non sulla finestra:
  le fasce compaiono quando la colonna arriva a 1600 px, cioè con una finestra di circa 1650. `Chrome.tsx` è un file del nucleo che il
  §5.7 non elencava: una classe e il suo commento.
- ⚠️ **Il `.hidden` di Atmosphere vince sulle nostre varianti.** Le utility già compilate di Atmosphere stanno nel foglio dopo le nostre,
  quindi `hidden @view-bands:block` restava nascosto anche a 1700 px (misurato: la griglia c'era, la fascia no). La fascia usa
  `@max-view-bands:hidden`, che non ha bisogno di vincere su niente.
- **Ogni blocco di dati regge 20 rem** (misurato nella galleria con ogni blocco in una colonna di 18 rem, la fascia meno il suo spazio
  interno, cercando quello che esce dal bordo): tutti tranne le schede degli eventi (`events.eventList`) e dei tour
  (`flightops.tourCards`), che sceglievano le colonne con `sm:`/`lg:` sulla finestra e a 1700 px ne disegnavano tre da 80 px. Ora sono
  container query sulla colonna alle larghezze di `sm` e `lg` (`@view-sm:`, `@min-[64rem]:`): nessun tipo è escluso dalle fasce, e le
  stesse schede in una colonna stretta di una pagina, che prima si rompevano allo stesso modo, si piegano. Sulle schermate dei moduli la
  colonna è il `main` meno il suo margine, quindi le due e le tre colonne arrivano 32 px di finestra più tardi (672 e 1056 invece di 640 e
  1024): accettato nella revisione del master.
- **Scelte piccole, nel codice**: nel documento la pagina viene prima delle fasce (chi legge con un lettore di schermo trova la pagina
  per prima, e le fasce come `<aside>` col loro nome); le colonne sono **sempre tre**, e quella di una fascia che non c'è resta vuota, così
  una pagina con una fascia sola è larga e centrata come con due (revisione del master: con due colonne il mezzo arrivava a ~90 rem e usciva
  dal centro sotto l'header); un blocco dal vivo in una fascia nascosta
  sotto i 1600 px chiede comunque i suoi dati (la fascia è nascosta dal CSS, non tolta, perché la soglia è una container query e React
  non la conosce). Nell'editor una sezione si sposta e si trascina solo fra quelle del suo gruppo (fascia a sinistra, pagina, fascia a
  destra), e un blocco che non è di dati non può scegliere una sezione di fascia come destinazione, né la vede accendersi mentre lo si
  trascina (`accepts` guarda anche il tipo trascinato).
- **L'impronta `rules`** delle istruzioni per Claude cambia per ogni pagina (`bands`: le regioni e i blocchi di dati offerti): un file
  scaricato prima della 7.5b è rifiutato con `content.import.rulesChanged`, e va detto nelle note di rilascio.

## 6. Il colore delle parole: già fatto

Deciso il 22 ottobre (risposta 1: un insieme chiuso di colori del marchio), disegnato nella fase 3 (§4.6, risposta 3 del 31 ottobre: blu,
azzurro, verde acqua, rosso; l'arancione fuori) e **nel codice dal 7 novembre 2026** (#474, nota `2026-11-07-la-barra-di-formattazione`,
con il verde acqua schiarito col bianco sugli sfondi scuri, deciso da Carmine). La sintassi è `:ocean[parola]`, misurata a 4,5 : 1 su ogni
sfondo da `e2e/contrast.spec.ts`. **Non c'è niente da disegnare.** Nella fase 7 il colore entra nella pagina con il pezzo 1: è un segno
dello schema del §3.2 e un tasto della barra comune del §3.6, con lo stesso insieme (`TEXT_COLOURS`) e la stessa sintassi salvata.

## 7. Che cosa non cambia

- **Il modello**: `Content → Section → Block`, le righe fino alla profondità 3, niente blocchi dentro i blocchi, gli otto sfondi, le
  quattro larghezze della sezione. Le fasce sono sezioni (§5.2).
- **Il server non legge le `props`**: il pezzo 1 non tocca il server; il pezzo 3 aggiunge un campo della busta (`region`), come `align`.
- **Il testo salvato** resta Markdown con la sintassi di oggi; il lettore resta quello di `MarkdownContent`; un corpo salvato si disegna
  come oggi.
- **L'elenco chiuso** dei componenti resta di ventisei.
- **Il pannello delle proprietà** resta, con i suoi segni (domanda 5), ed è la strada della tastiera.
- **La pubblicazione e l'approvazione**: una traduzione è una bozza come le altre; le fasce passano dagli stessi controlli.
- **Nessuna tabella, nessuna migrazione.**

## 8. L'ordine delle PR

Una PR per riga. **Le PR non toccano `Directory.Build.props`**: per la regola del piano 1.53, che il piano 1.57 ha esteso alla fase 4,
la MINOR la apre il master una volta, prima della prima PR della coda che porta funzioni nuove. Il nucleo del server e quello del
browser in PR separate dove si leggono meglio a parte (`CLAUDE.md` §0, regola 6).

| PR | Che cosa | File principali | Dopo |
|---|---|---|---|
| **7.1a** | Il convertitore Markdown ↔ ProseMirror, con lo schema e le prove del §3.9 (nessuna interfaccia) | `features/content/prose/`, `markdownSyntax`, `package.json` | — |
| **7.1b** | Scrivere nel blocco: `Written`, `Picking.Writer`, la barra comune, `heading`, `text`, `callout` (§3.3–§3.7) | `picking`, `ContentRenderer`, `blocks`, `BodyEditor`, `BlockProperties`, `MarkdownField` | 7.1a |
| **7.2** | Le righe brevi degli altri blocchi (§3.4, domanda 4) | `blocks`, i componenti dei moduli che lo vogliono | 7.1b |
| **7.3** | La traduzione di un campo: `Core/Translation/`, l'endpoint, il bootstrap, il tasto (§4.1–§4.5) | `Core/Translation/`, `LocaleFields`, `DEPLOYING`, `FORKING` | 7.1a (il viaggio per HTML) |
| **7.4** | «Traduci quello che manca» (§4.6, risposta 7) | `BodyEditor`, `ContentEditor` | 7.3 |
| **7.5a** | Le fasce nel modello, nucleo del server: `region`, i rifiuti, l'opzione delle pagine (§5.2–§5.3) | `envelope`, `BlockDocumentWalker`, `Core/Content/` | — (in parallelo a 7.1) |
| **7.5b** | Le fasce nel disegno e nell'editor, l'import per Claude, la guida (§5.4–§5.5) | `ContentRenderer`, `print`, `features/content/`, `UI-GUIDELINES` | 7.5a, 7.1b (lo stesso `ContentRenderer`) |

La 7.1a e la 7.5a toccano file diversi e possono correre accanto, in sessioni diverse. La 7.1b e la 7.5b toccano tutte e due
`ContentRenderer.tsx`: vanno in fila. La 7.3 ha una parte del server che non aspetta nessuno, e la parte del browser che aspetta la 7.1a.

## 9. Le domande per Carmine ⚖️, e le sue risposte

Carmine ha risposto il 28 novembre 2026, nella chat del master: «Tutte come consigli», cioè la risposta raccomandata per ognuna; il
master le ha pubblicate per lui sulla #562 ([il commento](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/562#issuecomment-7245354426)). Ogni domanda sotto ha la sua risposta.

1. **Un documento o quattro** (la nota del 22 ottobre: «ognuna con la sua nota»). (a) Questo documento solo, con una sezione per pezzo,
   come la fase 3: il pezzo 4 è già fatto, il pezzo 2 usa il convertitore del pezzo 1, e l'ordine delle PR tiene insieme i tre; una nota
   sua nasce solo dove una PR si scosta dal design, come il 7 novembre; (b) un documento per pezzo, ognuno con le sue domande, approvati
   uno alla volta. **Risposta: (a)**, questo documento solo.
2. **Il modo di scrivere nella pagina** (§3.2). (a) ProseMirror con lo schema di quello che `MarkdownContent` disegna, letto e scritto
   con il lettore dell'hub; (b) il sorgente con i segni nella pagina; (c) Tiptap o Lexical, con il loro lettore del Markdown.
   **Risposta: (a)**, ProseMirror con il lettore dell'hub.
3. **Il gesto** (§3.3). (a) Il primo clic sceglie, il secondo sul testo scrive; il doppio clic sul testo scrive subito; (b) un clic solo
   sul testo scrive subito, e il blocco si sceglie dalla sua aria o dalla struttura. **Risposta: (a)**.
4. **Quali blocchi** (§3.4). (a) `heading`, `text`, `callout` nella 7.1, poi le righe brevi degli altri nella 7.2; (b) solo i tre della
   voce 3, gli altri restano nel pannello. **Risposta: (a)**.
5. **Il pannello** (§3.1). (a) Resta Markdown con i segni: due vie per la stessa proprietà, la pagina senza segni e il pannello con,
   perché il pannello è la strada della tastiera e chi conosce il Markdown la usa; (b) anche il campo del pannello diventa uno scrittore
   senza segni. **Risposta: (a)**, il pannello resta Markdown.
6. **Chi può chiedere una traduzione** (§4.3). (a) Un permesso globale `Content.Translate` dato con un grant: la seconda eccezione di
   `GrantableAlthoughGlobal` dopo `Awards.Assign`, con una nota sua; (b) staff e superadmin (`IsStaff`), senza permesso: un'autorizzazione
   fuori dal catalogo e dall'handler unico, con una nota sua; (c) un permesso di dipartimento `Content.Translate`, tenuto come
   `Content.Edit` nella matrice dei livelli e chiesto con `HasAny`: nessuna eccezione, ma un dipartimento che qui non restringe niente.
   **Risposta: (c)**, il permesso di dipartimento; niente eccezione a `GrantableAlthoughGlobal` e niente autorizzazione con `IsStaff`.
7. **Tutta la pagina in una volta** (§4.6). (a) Sì, «Traduci quello che manca», una richiesta, un passo solo della storia, con il conto
   dei caratteri prima; (b) solo un campo alla volta. **Risposta: (a)**.
8. **Le fasce nel modello** (§5.2). (a) Una sezione del primo livello con `region`; (b) un oggetto `aside` nella radice del corpo.
   **Risposta: (a)**.
9. **Dove ci sono le fasce** (§5.3). (a) Solo sulle pagine: news e documenti sono letture, e le dashboard hanno le loro tessere;
   (b) anche su news e documenti. **Risposta: (a)**, solo le pagine.
10. **Le sezioni larghe come la finestra** (§5.4). (a) Le fasce accanto a tutta la pagina, e una sezione `full` va da bordo a bordo della
    colonna di mezzo; (b) le fasce dalla seconda sezione in giù, la prima larga come la finestra. **Risposta: (a)**.
11. **L'ordine del §8**: va bene, o qualcosa va prima? **Risposta: va bene**, le sette PR nell'ordine del §8.

## Da portare nel piano

- **§13** e le fasi della nota del 22 ottobre (§5, riga 7): la fase 7 in sette PR nell'ordine del §8, «scrivere nel blocco» in testa; il
  colore delle parole già fatto nella fase 3 (#474).
- **§9.3** (il modello dei contenuti): una sezione del primo livello di una pagina ha `region` (`start`, `end`, assente = la pagina), una
  fascia ha soli blocchi di dati in una colonna, e il server lo controlla (§5.2–§5.3); il testo scritto nella pagina resta Markdown, e un
  blocco si riscrive in Markdown alla prima scrittura nella pagina (§3.2).
- **§16** (meccanismi generici): un lettore e uno scrittore del Markdown soli, quelli di `MarkdownContent`, per il renderer, lo scrittore
  della pagina e la traduzione (§3.2, §4.4); il contesto di composizione consegna lo scrittore (`Picking.Writer`) come consegna il
  trascinamento; la barra di formattazione è un pezzo solo per il pannello e per la pagina (§3.6); un endpoint scritto a mano in più nel
  conteggio del §16.6 (`POST /api/translate`, una lista di testi per richiesta); un client verso un servizio a consumo non ritenta
  (§4.2).
- **§16 punto 3** (la grammatica dei permessi), con la risposta (c) alla domanda 6: `Content.Translate` è un permesso di dipartimento
  della matrice dei livelli, accanto a `Content.Edit`, chiesto con `HasAny` senza una riga in mano, e il suo dipartimento non restringe
  niente.
- **§8.3** (i componenti): l'elenco chiuso resta di ventisei; `MarkdownContent` non cambia, presta il suo lettore.
- **§10** o **§15**: la traduzione con Azure AI Translator, solo dal server, la chiave nei segreti, facoltativa (§4.2).
- **§9.7** («Privacy dei membri»): che cosa esce verso Microsoft Translator e quando (§4.5).
- **`docs/UI-GUIDELINES.md`** (lo cambiano la 7.1b e la 7.5b): scrivere nella pagina, il gesto; le fasce, la loro larghezza, la soglia di
  1600 px, «solo blocchi di dati».
