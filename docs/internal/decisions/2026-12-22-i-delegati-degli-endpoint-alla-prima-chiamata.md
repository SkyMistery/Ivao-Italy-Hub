# I delegati degli endpoint alla prima chiamata

**Data:** 22 dicembre 2026
**Stato:** **Decisa da Carmine il 22 dicembre 2026: «A + B»** (§5), registrata sulla issue
(<https://github.com/SkyMistery/Ivao-Italy-Hub/issues/401#issuecomment-7961687130>). Il codice è nella PR di questa nota.
**Da dove viene:** issue [#401](https://github.com/SkyMistery/Ivao-Italy-Hub/issues/401) e `docs/internal/test/velocita-del-sito.md` §3.3.
**Regola applicata:** `CLAUDE.md` §5, caso **(c)**: un pezzo nuovo del nucleo, quindi nota e PR sua.

## 1. Che cosa si è trovato

Il blocco più grosso **non è dentro le richieste** che la issue conta: sta fra «pronto» e la prima riga della pipeline, dove ASP.NET
costruisce la tabella delle rotte. Lì `RequestDelegateFactory.Create` compila il delegato di **tutti** gli endpoint (411 metodi generati)
per rispondere a uno solo. I tempi della richiesta partono dopo, quindi in `requests-*.txt` non si vede; si vede in `starts.txt`, come
distanza fra `ready in` e `first answer at`. Sulla prova in ottobre erano ~1,8 s per risveglio (con dentro il passaggio da Passenger).

## 2. Le misure

Il pacchetto pubblicato (0.28.2, linux-x64, self-contained, ReadyToRun), avviato da un host `dotnet` 8 in un contenitore nuovo per ogni
avvio, una CPU, MariaDB 11.4.10 già migrato, un database per variante, varianti alternate. Tredici richieste diverse in fila, da staff:
`/api/me`, cinque blocchi, la home, i contenuti, i media, i tour. Mediane; ambiente `E2E` (accesso di prova e IVAO finta).

**Dove va il tempo dopo «pronto»** (campioni degli stack, una traccia, prima richiesta + dodici seguenti):

| Pezzo | Quota |
|---|---:|
| Delegati degli endpoint (`RequestDelegateFactory`): compilazione 29%, il resto 24% | **53%** |
| Modelli EF dei moduli, alla prima richiesta che li usa | 12% |
| Iniezione delle dipendenze (compresi i resolver compilati) | 8% |
| MySqlConnector (prime connessioni) | 7% |
| Query EF, traduzione e compilazione | 6% |
| Log 4%, altre compilazioni di EF 2%, il resto in pezzi più piccoli | |

**Metodi compilati dal JIT** nella prima richiesta e nelle dodici dopo:

| Famiglia | prima | 2–13 |
|---|---:|---:|
| `lambda_method` (delegati degli endpoint; poi soprattutto EF) | 411, 275 ms | 512, 81 ms |
| `System.Text.Json` | 2 310, 123 ms | 173, 11 ms |
| `ResolveService` (iniezione delle dipendenze) | 106, 41 ms | 95, 39 ms |
| generici di EF, di `async`, delle collezioni | 1 034, 61 ms | 1 536, 112 ms |

Quasi tutto il JSON della prima richiesta lo chiede la costruzione dei delegati, non le risposte.

## 3. I tagli provati

«Prima risposta» è `first answer at`; «fine» è quando è uscita la tredicesima. Ogni riga contro la base della **sua** serie
(7 avvii per variante), perché fra una serie e l'altra la macchina cambia di un decimo.

| Taglio | Prima risposta | Fine | Costo e rischio |
|---|---:|---:|---|
| **A. Delegati alla prima chiamata** | 1,86 → **1,34 s** | 2,46 → 1,96 s | ~40 righe nel nucleo, pacchetto uguale; rischio al §4 |
| **B. Resolver non compilati** (`DisableDynamicEngine`) | 1,88 → 1,85 s | 2,51 → 2,41 s | una riga nel `.csproj`; interruttore non documentato di .NET |
| **A + B** | 1,70 → **1,18 s** | 2,28 → **1,71 s** | |
| Request Delegate Generator | 1,86 → 1,67 s | 2,46 → 2,28 s | +4 MB, cinque avvisi `RDG002` da silenziare: gli endpoint di `MapCrud` restano fuori |
| ReadyToRun composito | 1,88 → 1,67 s | 2,51 → 2,21 s | 184 → 224 MB, con **un file da 135 MB** che contiene anche il nostro codice: da ricaricare per FTP a ogni consegna |
| crossgen, generici di altri moduli | 1,70 → 1,65 s | 2,28 → 2,20 s | +17 MB; con A + B non aggiunge niente (1,71 → 1,71 s) |
| crossgen, `--inputbubble` | nessun effetto | | dichiarato non supportato |
| `TieredCompilation=0`, `QuickJitForLoops=0`, `CallCountingDelayMs=0` | **peggiora** | **peggiora** | |

- **La home anonima in parallelo**, come la chiede il browser, con A + B: la pagina intera, dalla porta aperta, 1,18 → **0,41 s**.
- **Con 0,4 CPU**, dove la base somiglia al server (prima risposta 4,7–6,5 s contro gli 8 s di ottobre): la distanza fra «pronto» e la
  pipeline scende da 1,7–2,7 s a 0,3–0,4 s. Cinque avvii e molto rumore: vale la direzione, non la cifra.
- **Non provati, perché il tetto è già basso**: il JSON generato in compilazione (con A restano ~40 ms di JIT di `System.Text.Json` in
  tredici richieste) e l'interpretazione delle query EF (al più ~100 ms, toccando l'interno di EF). I modelli EF compilati restano
  esclusi (`2026-09-28-l-avvio-a-freddo` §4.2).
- **La mediana delle richieste 2–10, in fila, non si muove con nessun taglio** (~20 ms sul banco): quello che resta è sparso in decine di
  pezzi. In parallelo, sulla home, scende da 73 a 41 ms, perché le richieste non aspettano più la tabella e i resolver.

## 4. Come è fatto A

`RouteHandlerServices.Map` è l'API pubblica di ASP.NET che usa anche il Request Delegate Generator: riceve chi legge i metadati e chi
crea il delegato. Un pezzo solo del nucleo passa la lettura dei metadati di sempre e un delegato che si compila **alla prima chiamata**.
I metadati si leggono ancora tutti all'avvio della tabella: autorizzazione, limiti e OpenAPI non cambiano (documento OpenAPI della prova
**identico byte per byte**). Le ~190 chiamate `MapGet`, `MapPost`… restano scritte come sono, perché le estensioni nel namespace
`IvaoHub` vincono su quelle del framework.

Sta in `src/IvaoHub.Core/Services/DeferredEndpoints.cs`. `/api/version` lo chiama per nome, perché `Program.cs` non sta in nessun namespace.

Il rischio: un endpoint che ASP.NET rifiuta solo mentre ne crea il delegato prima rompeva la prima richiesta di chiunque, ora rompe
solo la propria. Lo copre `DeferredEndpointsTests`, che crea i delegati di tutti gli endpoint dell'hub e trova quello mappato in un
altro modo. La prima chiamata di ogni endpoint paga il suo delegato (1–2 ms in media sul banco).

**Com'è andata.** I metodi compilati dentro la prima richiesta scendono da **3 970 a 1 288** (`lambda_method` da 411 a 35, `ResolveService`
da 106 a 0): `main` contro questo ramo, pacchetti pubblicati. I tempi del §3 sono quelli della prova, che ha lo stesso meccanismo; la
serie rifatta sul codice finale è caduta mentre la macchina era occupata da altro e **vale solo come direzione** (sette avvii alternati
per parte, prima risposta 9,0 → 4,7 s).

## 5. La domanda, e la raccomandazione

**Quali tagli?** Raccomandato: **A + B in una PR del nucleo**, PATCH, senza migrazione. A è quasi tutto il guadagno; B è piccolo (~0,1 s
sul banco) ma costa una riga, e se una versione futura di .NET lo ignorasse si tornerebbe a oggi. **No agli altri**: il composito è
l'unico che aggiunge ancora (~0,3 s sul banco), ma cambia la consegna.

Alternative: solo A; niente, e la issue si chiude con questi numeri. Se l'host tenesse acceso il processo, nessuno di questi conterebbe.

**Che cosa tocca**: un file nuovo in `src/IvaoHub.Core`, `IvaoHub.Web.csproj`, `Program.cs` (una riga), un test. La versione la
alza il master con la consegna: è un PATCH.

## 6. Che cosa non è verificato

- **Il server**: tutto è misurato qui. A rapporto uguale A vale 1–1,5 s su ogni risveglio di ~8 s: è una **stima**. La misura vera è
  gratis: `first answer at` meno `ready in` in `starts.txt`, prima e dopo la consegna.
- Passenger, il disco e il carico degli altri siti non sono nel banco; un avvio vero aggiunge il loro tempo, che nessun taglio tocca.
- **I tempi del codice finale a macchina libera** (§4): da rifare, o da leggere direttamente in `starts.txt`.

## Da portare nel piano

- **§11.3 punto 1**: i delegati degli endpoint alla prima chiamata e i resolver non compilati (`DisableDynamicEngine`),
  con le misure del §3; il composito e il Request Delegate Generator misurati e scartati.
- **§2.5**, la riga di Passenger: la tabella delle rotte è la parte più grande di quello che segue «pronto».
- `docs/internal/test/velocita-del-sito.md` §3.3 e §4 (C4): il rimando a questa nota.
