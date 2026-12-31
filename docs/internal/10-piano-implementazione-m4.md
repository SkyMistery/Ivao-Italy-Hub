# IVAO Division Hub — Piano di implementazione di M4 (il modulo Events)

> Documento **interno** (italiano). Fonte di verità: `00-piano-di-progettazione.md` (§13, M4; versione 1.24) e il design
> `09-design-m4.md`, **deciso** da Carmine il 29 settembre 2026 (PR #180, [§17.1 e §17.2][ok], [§17.3][ok3]). Lo scrivono le
> **sessioni di lavoro** di Carmine (`CLAUDE.md` §0), ognuna nel suo worktree; lo legge il master. Qui ci sono l'ordine, il perimetro
> di ogni fase, i test e quando è fatta; **il perché** di ogni scelta sta nel design e nelle dieci note della fase E0. Sotto ogni
> fase, a fase chiusa, **«Com'è andata»** con ogni scostamento dal design (`CLAUDE.md` §9). Scritto nella fase **E0** (29 settembre
> 2026), sul modello di `08-piano-implementazione-m3.md`.

[ok]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/180#issuecomment-5880522987
[ok3]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/180#issuecomment-5880732900

## Regole di tutte le fasi

Per non ripeterle trenta volte:

- **Chi scrive**: **`dalberone`**, il collaboratore, tutta M4, fasi del nucleo comprese (nota `2026-09-30-m4-al-collaboratore`,
  piano 1.25; questa riga diceva «una sessione di lavoro di Carmine»). Una sessione per fase; si ferma a CI verde (`build-test`,
  `core-guard`), segna la PR pronta e **non unisce**: il master la legge e la unisce sul via di Carmine. Scrive «Com'è andata» qui e
  «Che cosa ha lasciato <fase>» in `HANDOFF-M4.md`; **non tocca** la versione dell'hub, il piano né `HANDOFF.md`, che porta il
  master dopo il merge. Le regole assolute del collaboratore sono in `CLAUDE.md` §0.
- **Una fase per sessione, un branch `m4/e<N>-<slug>`, una PR verso `main`** con il template compilato onestamente, compresa la
  sezione «For the reviewer» (`CONTRIBUTING.md`, «Working a phase»): fase e sezioni del design, note, file del nucleo toccati e
  perché, scostamenti, i comandi eseguiti con il risultato, **che cosa non è stato verificato**.
- **Le fasi vanno in coda** (`CONTRIBUTING.md`, «Phases in a queue», con `m4/` al posto di `m3/`): la fase dopo parte dal branch di
  quella prima; la PR va **sempre verso `main`**, in bozza, con `(after #N)` nel titolo e `Queued after #N.` in testa al corpo, e
  «For the reviewer» nomina l'intervallo della fase (`git diff m4/<prima>...m4/<dopo>`). Una correzione sotto sale con un merge,
  mai con un rebase. **Una fase che aspetta una risposta di Carmine non si mette in coda sopra la domanda.**
- **Le fasi del modulo vanno in fila**: migrano tutte `EventsDbContext`, e due fasi che migrano lo stesso contesto non vanno avanti
  insieme. **Le fasi del nucleo** (E1, E10a–E10e, E15a) **possono correre in parallelo** accanto a quelle del modulo, ognuna
  verso `main` quando è pronta, senza coda, purché non migrino anche loro lo stesso contesto (il nucleo); devono essere **unite
  prima** della fase del modulo che le usa, che fino ad allora aspetta.
- **Una fase del nucleo è una PR a sé** (`CLAUDE.md` §0 regola 6, §5 caso (b)), prima del codice del modulo che la usa, e **aggiunge
  una nota nuova** in `decisions/` che dice quale meccanismo si estende e perché il modulo non ne fa a meno. Le note di E0 registrano
  le decisioni; **la forma nel codice è della nota della fase** (la lezione di A0 di M3). Se la forma apre una domanda, la nota è
  «Proposta», la domanda va a Carmine con un commento sulla PR, e il codice che ne dipende aspetta.
  `core-guard` giudica le PR del collaboratore: dal piano 1.25 `core-guard.sh` riconosce come suoi anche i file degli eventi
  (`OWN='[Tt]raining|/[Ee]vents'`: il modulo, i suoi test e le sue spec; `SampleEvents.cs`, il modulo di prova, resta del nucleo),
  e un file del nucleo senza una nota nuova fa cadere il check.
- **I file del maintainer** non li tocca una fase: il piano 00, `HANDOFF.md`, i documenti 00–06 e 09, le note già unite, `CLAUDE.md`,
  `CONTRIBUTING.md`, `.github/`, `.claude/`, `ArchitectureTests.cs`. Un controllo di architettura che riguarda solo gli eventi sta in
  un file di test del modulo (`EventsArchitectureTests`, E2). **Un test condiviso si tocca solo nei due casi in cui il test lo
  chiede**, e la PR lo dice al revisore:
  - **i conteggi dei blocchi** (`web/src/features/admin/uiKit.test.ts`, `DataBlockEndToEndTests`) si alzano di uno per ogni blocco
    nuovo, come ha deciso Carmine per A10 di M3 ([commento sulla #125][c125]) e come dice `CONTRIBUTING.md`;
  - **le colonne che nominano una persona** in `ErasureTests` (da **E2**, che crea `evt_events` con `cancelled_by`): il test legge
    da solo i contesti di ogni modulo (A12a di M3, #187), quindi una fase che aggiunge una colonna `…Vid` o `…By` la scrive nella
    lista, o il test va rosso; esiste per far pensare alla cancellazione di quella colonna.
- **Migrazioni solo additive**, una per fase. L'`Initial` del modulo nasce in **E2** e da lì non si tocca. Una tabella nasce
  **intera** nella fase che la crea, con le colonne che le fasi dopo useranno, così nessuna fase la rimigra (come `trn_trainings` in
  A6 di M3).
- **Test d'integrazione** sulla MariaDB condivisa con **VID `761001–761099`** e **slug `evt-test-…`** (liberi, verificato con un grep
  il 29 settembre 2026; li scrive il master in `CONTRIBUTING.md`, estensione n.8 del design, **prima che E2 sia unita**); grep di un
  VID prima di usarlo; si crea e si toglie nel test. ⚠️ **Nessuno staff dell'ED o dell'MD con un indirizzo email** seminato nei test
  del modulo: `ContactsAndNotificationsTests` afferma i destinatari esatti dell'MD (riga 200) e semina `IT-EC` con un indirizzo (riga
  115). I permessi con grant a un VID; una posizione, quando serve, **senza** indirizzo (come `TrainingSkeletonTests`). ⚠️ **Un grant
  scritto fa rientrare il titolare**: test e spec rifanno il login.
- **Nessuna chiamata a IVAO nei test**: le forme delle risposte si misurano con il token vero in sviluppo, nella fase del nucleo che
  usa l'endpoint, e diventano fixture (`tools/record-ivao-fixtures.mjs`, che oggi registra solo per VID: E10a ed E15a aggiungono le
  loro modalità).
- **Divisione XX**: nessun ICAO, nessuna postazione, nessun rating, nessun tipo di evento, nessuna stringa italiana nei semi del
  modulo, nei predefiniti e nei file di lingua inglesi.
- **I job** seguono le convenzioni di M2 (`[DisallowConcurrentExecution]`, una riga in `hub_jobs_log`, mai un'eccezione, `RunAsync`
  per i test) e la regola della nota `2026-09-28-i-job-quando-passenger-spegne-l-hub` §8: **ognuno decide che cosa fare dai suoi
  dati** («fatto il» sulle righe, l'ultimo giro riuscito), mai dall'ora in cui gira, così un giro perso o doppio non fa danni. ⚠️ Il
  recupero dei giri persi e il `POST` pianificato ~~**non sono ancora nel codice** del nucleo (coda del maintainer): un job degli eventi
  deve essere giusto anche se gira tardi o due volte, e il riepilogo dei validatori scrive da sé il suo «già mandato oggi»
  (`ReviewDigestJob` dei tour non lo ha)~~ **li porta E10j** (nota `2026-10-09-i-job-che-recuperano`): un job gira una volta per
  occorrenza del suo cron qualunque processo sia vivo, e il «già mandato oggi» di un riepilogo è la riga del suo giro in
  `hub_jobs_log`, senza un segno suo. Un job degli eventi: ogni giro scrive la sua riga con `FinishedAt` su ogni uscita, e il suo
  trigger dice il fuso (`InTimeZone`). Decidere dai propri dati resta la regola: un giro tardi resta possibile.
- **Tutto gira in locale prima del push** (`CONTRIBUTING.md`, «Tests»): build, unit, **integrazione intera senza filtro**, `pnpm
  lint`, `pnpm typecheck`, `pnpm test`, e `pnpm e2e:full` quando c'è una schermata; i file generati si rigenerano (`pnpm gen:api`,
  `pnpm i18n:sync`). ⚠️ **Un worktree non ha `tiles/`**: per `pnpm e2e:full` serve un hard link a `tiles/basemap.pmtiles` della
  cartella principale.
- **Ogni scostamento dal design** si scrive sotto «Com'è andata» della fase; se è una decisione, anche in una nota nuova, con la
  domanda a Carmine.

[c125]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/125#issuecomment-5835026941

## Le fasi

**M4a — gli eventi e le prenotazioni** (spegne `ivao-booking`)

| Fase | Titolo | Dipende da | In una riga |
|---|---|---|---|
| E0 | Note di decisione e questo piano — **questa PR** | design deciso (#180) | dieci note sulle decisioni di §17; le fasi qui sotto; `HANDOFF-M4.md` |
| E1 | Nucleo: i tipi del calendario e l'ED sul banco | E0 | `rfe`, `rfo`, `mse`, ~~`onlineDay`~~ `online-day` (piano 1.27) nel seme dei tipi; il personaggio `?as=events` (`IT-EC`) sul banco e2e |
| E2 | Modulo: lo scheletro | E0 | progetto, contesto, `Initial` (`evt_events` intera, `evt_event_airports`), catalogo, `positionGrants`, impostazioni, menu, segmento |
| E2b | Nucleo: il permesso, non il dipartimento | E2 (la domanda della sua nota, decisa sulla #209) | un grant a una posizione su un altro dipartimento dà il permesso e non il dipartimento: nessun claim `dept`, le righe nella lista di quel permesso |
| E3a | L'evento nello staff | E1, E2, E2b (i grant di chi collabora: nota di E2, decisa sulla #209) | lista e form generati, descrizione, banner, scali e capacità, annullare, eliminare; i nove grant di chi collabora |
| E3b | La vita dell'evento | E3a | pubblicare, l'uscita programmata, la fine; calendario, ricerca, usi dei file; `events-release` |
| E4 | Il pubblico e le rotte | E3b | `/events`, `/events/{slug}`, `events.eventList`; `evt_routes` del FOD |
| E4b | Nucleo: chi è online sugli scali | E4 (la sua nota, la (b) decisa da Carmine sulla #223) | `networkStats` con gli scali che una schermata chiede, un whazzup al minuto per tutti, la striscia con gli scali; la pagina dell'evento la monta nella prima fase del modulo dopo |
| E5 | Gli slot pubblici e l'esportazione | E4 | `evt_slots`, incolla e carica con le catene, liste; l'esportazione con il token `events.bookings` |
| E6a | Prenotare: il server | E5 | `evt_bookings`, i verbi, la compatibilità sotto blocco, la rotazione intera, togliere |
| E6b | Prenotare: le pagine | E6a | la lista degli slot con «Prenota», `/events/mine`, `events.myEvents`, il promemoria del giorno prima |
| E7 | Gli slot privati | E6b | il generatore, la prenotazione del privato, la partenza collegata |
| ~~E8a~~ | ~~Nucleo: la cancellazione vede gli eventi~~ — **tolta** | — | A12a di M3 (#187) fa leggere a `ErasureTests` ogni modulo; le righe `evt_` le scrive E2 e chi aggiunge una colonna |
| E8b | «Duplica», la cancellazione, il giro di M4a | E7 | «Duplica» per M4a, `EventsPersonalData` per le righe di M4a, `pnpm e2e:full` di M4a |
| E9 | Fuori dal repository | E8b, la produzione | ~~il Gate Manager legge l'hub (prove su `prova-ponte-rfo`)~~ — **tolto** (nota `2026-10-18-il-gate-manager-nell-hub`: il Gate Manager si rifà nel modulo, sotto); i test sulla prova; il primo evento vero; `ivao-booking` spento (Carmine) |

**M4b — l'ATC e il dopo evento**

| Fase | Titolo | Dipende da | In una riga |
|---|---|---|---|
| E10a | Nucleo: le sessioni del tracker senza VID | E0 | `IvaoSessionQuery` con il VID facoltativo, il tipo di connessione, le pagine oltre 200; limiti misurati |
| E10b | Nucleo: le sessioni condivise per VID | E0 | `IAtcActivitySource` con il VID e la storia di un controllore |
| E10c | Nucleo: rating e postazioni della divisione | E0 | il rating preferito per tipo di postazione e il minimo di una postazione; le postazioni della divisione per nominativo, con tipo e FIR |
| E10d | Nucleo: la mail a chi assegna gli award | E0 | un segnale nuovo in coda avvisa chi ha `Awards.Assign`, spegnibile; vale anche per i tour |
| E10e | Nucleo: la distanza fra due aeroporti | E0 | il calcolo sul cerchio massimo passa dal modulo dei tour al nucleo |
| E10f | Nucleo: `Awards.Assign` con un grant | E10d | `Awards.Assign` si dà con un grant, detto sul permesso; la divisione lo dà all'MD (decisa da Carmine sulla #205) |
| E10g | Nucleo: la versione di un contratto | E0 (la chiede E5: il punto 9 di Carmine sulla #228) | `ContractVersion`: l'intestazione di un contratto, le versioni, il 400 con le accettate; la copia dei tour resta, e il passaggio dei tour al nucleo è di una sessione di Carmine |
| E10h | Nucleo: il ritiro di chi ha mandato la riga | E0 (la chiede E6a: «ritirare cancella la riga», design §1.6) | `[WithdrawnByStakeholder]`: il membro che una riga `ISubmittedByMembers` riguarda la cancella, com'era caricata, se l'entità lo dice; l'avvio rifiuta il segno dove il guardiano non lo onorerebbe |
| E10i | Nucleo: il grant su una riga scrive la sua riga | E0 (la trova E6a: issue #235, decisa da Carmine) | il guardiano chiede `{Area}.Edit` con lo scope della riga, come l'handler: un grant su un evento solo cambia e toglie l'evento e le sue righe, ne crea i figli (slot, rotte), mai un evento nuovo |
| E10j | Nucleo: i job che recuperano e il POST pianificato | E0 (la voce 2 della coda del nucleo, affidata da Carmine sulla #231; la chiede E9) | un job gira una volta per occorrenza qualunque processo sia vivo: il guardiano davanti a ogni giro (il blocco del job, l'ultimo giro riletto), il recupero dopo l'avvio e ogni minuto, `POST` e `GET /api/jobs/run` con il token dell'installazione, nell'intestazione o nell'indirizzo; le mail salvate una per una; i fusi del nucleo |
| E10k | Nucleo: le parole delle liste e i titoli delle schede | E0 (l'issue #224, decisa da Carmine) | la paginazione della lista generata tradotta; il titolo della scheda di ogni pagina, il nome della divisione come predefinito; una frase vuota per lista; «Premi Invio per salvare» solo dove Invio salva |
| E4c | Gli eventi dicono il loro titolo e le loro liste vuote | E4, E5, E10k (l'uso dei suoi pezzi negli eventi, in una fase a sé: scelta di dalberone) | `/events` e `/events/mine` dicono il loro titolo nella scheda; la pagina di un evento lascia il nome della divisione alla radice; le liste vuote del modulo — le schede «Slot», «Rotte», «Scali» e «Prenotazioni», `/staff/events` — dicono una frase loro |
| E11a | Postazioni e disponibilità | E8b, E10c | `evt_atc_positions`, `evt_atc_availability`; i grant `firTeam` prendono effetto |
| E11b | La proposta del roster e la correzione | E11a, E10b | `evt_atc_shifts`, il proponente deterministico, `events-roster` alla chiusura, la correzione con gli avvisi |
| E12 | Pubblicazione, mail, cessione | E11b | il roster pubblicato per data, le mail, `/events/{slug}/roster`, i turni in `/me`, `evt_atc_shift_transfers`, `events.atcCoverage` |
| E13a | Dopo l'evento: verifiche e statistiche | E12, E10a, E10b | `evt_event_stats`, `events-after` a lotti: volato, volato senza prenotare, presenze ATC proposte |
| E13b | No-show, registri, limiti | E13a | confermare e togliere i no-show, i due registri, i limiti a chi non vola, `events.staffQueue` |
| E14a | Il PIREP di supporto | E13b, E10e | `evt_reports`, `evt_report_items`, invio, verifica, validazione |
| E14b | Regole di award, PIREP automatici, riepilogo | E14a, E10d | `evt_award_rules`, i segnali, la preferenza, i PIREP `Auto`, `events-digest` |
| E15a | Nucleo: le prenotazioni ATC della rete | E0 | `/v2/atc/bookings/daily` dietro un'interfaccia del nucleo, in lettura |
| E15b | Conservazione, «Duplica» per l'ATC, il giro di M4b | E14b, E15a | `events-retention`, la cancellazione per le righe di M4b, le prenotazioni di IVAO accanto al roster, `pnpm e2e:full` di M4b |
| *(da numerare)* | **Il Gate Manager nell'hub** | tutte le altre fasi di M4; in parallelo ai test sulla prova | una funzione nuova del modulo Eventi, da zero (nota `2026-10-18-il-gate-manager-nell-hub`, decisa da Carmine): lo staff eventi e chi gestisce i gate; **prima il suo documento di design**, da approvare prima del codice |

**M4c — gli eventi in presenza** (non dipende da M4b)

| Fase | Titolo | Dipende da | In una riga |
|---|---|---|---|
| E16 | Domande e iscrizione | E8b | `evt_questions`, `evt_registrations`, il form costruito dalle domande, le somme, la mail |
| E17 | Attività parallele | E16 | `evt_activities`, `evt_activity_bookings` sotto blocco, la conservazione breve, «Duplica», il giro di M4c |

**Parallelismo possibile.** Le fasi del nucleo non migrano `EventsDbContext` e vanno avanti accanto al modulo: **E1** accanto a E2 (E3a
ne ha bisogno); **E10a–E10e** già durante M4a, ognuna in una sessione sua (nessuna migra il contesto del nucleo, per quanto si vede
oggi; se due lo migrano, vanno in fila); **E15a** in qualunque momento prima di E15b. (E8a, che doveva seguire E6a, è tolta: sotto, la sua sezione.)
**Se M4c viene prima di M4b**, E16 fa nascere anche `evt_event_stats` (intera, come in E13a, che allora non la migra più) per le
somme delle risposte, ed E17 `events-retention`; `ErasureTests` legge già il contesto degli eventi (da A12a di M3),
e E16 scrive nella lista le sue colonne.
Dalle fasi del modulo in poi tutto migra `EventsDbContext`: **in fila**. **M4c** si mette in coda dopo E8b **oppure** dopo E15b: se
arriva prima un evento in presenza, E16–E17 vanno prima di M4b, e le fasi di M4b si accodano sopra E17 (la regola della conservazione
qui sotto dice chi fa nascere `events-retention`).

**Le divisioni rispetto al design §16** (le ragioni in «Com'è andata» di E0): E3, E6, E11, E13, E14 in due PR (server e forma prima,
pagine o seconda metà dopo, come A6a/A6b di M3); E10 in cinque PR del nucleo, due in più del design (E10c allarga anche le postazioni,
E10e è nuova); E15 in due (il nucleo prima); **E8b**: la cancellazione nasce con M4a (E8a, la sua metà del nucleo, è tolta dopo
A12a di M3).

### E0 — Note di decisione e questo piano

Design §16, §17, §18. Branch `m4/e0-decisions`, PR #184. Documenti, nessun codice.

1. **Dieci note** in `decisions/`, una per decisione o gruppo coerente di §17, ognuna con il link al commento di Carmine che la
   decide e con «Da portare nel piano»:
   - `2026-09-29-i-tre-blocchi-e-che-cosa-resta-fuori-da-m4` — §17.1 n.8 e n.17, §17.2 n.3 (la parte fuori), n.5 e n.7, §17.3 n.5 e
     n.6;
   - `2026-09-29-i-tipi-di-evento` — §17.1 n.2 e n.3, §17.2 n.1;
   - `2026-09-29-chi-lavora-sugli-eventi` — §17.1 n.1, §17.2 n.2;
   - `2026-09-29-gli-slot-e-le-prenotazioni` — §17.1 n.4–n.7 e n.16 (la rotazione intera), §17.3 n.1 e n.2;
   - `2026-09-29-la-vita-di-un-evento` — §17.1 n.14, §17.2 n.4, §17.3 n.4;
   - `2026-09-29-il-roster-atc` — §17.1 n.9, n.10 e n.16 (la penalità), §17.2 n.3 (la lettura), §17.3 n.3;
   - `2026-09-29-dopo-l-evento-e-gli-award` — §17.1 n.11–n.13;
   - `2026-09-29-gli-eventi-in-presenza` — §17.2 n.6, la richiesta nuova;
   - `2026-09-29-le-impostazioni-degli-eventi` — §17.2 n.6, i predefiniti, con quelli di §17.3 n.1 e n.2;
   - `2026-09-29-i-dati-dei-membri-negli-eventi` — §17.1 n.10 (chi vede il registro) e n.15, e la cancellazione (design §11).
2. **Questo piano.**
3. **`HANDOFF-M4.md`**, nuovo: «Che cosa ha lasciato E0».

**Test**: nessuno (documenti). Si controlla che ogni decisione di §17 stia in una nota con il suo link, e che ogni cosa del nucleo che
una fase dà per esistente esista o abbia la sua fase.
**Fatta quando**: il master l'ha letta e Carmine dà il via al merge.

**Com'è andata** (29 settembre 2026, branch `m4/e0-decisions`, PR #184):

- **Dieci note, per trenta decisioni** (§17.1 n.1–n.17, §17.2 n.1–n.7, §17.3 n.1–n.6): le decisioni che si tengono stanno insieme;
  i predefiniti di §17.2 n.6 hanno una nota sola, perché ogni fase ci trovi il suo. Il piano 1.24 porta già quasi tutta la §18 del
  design (il master l'ha portata con #183): ogni nota dice che cosa c'è già nel piano e che cosa resta.
- ⚠️ **Scostamento dal design §16** (come A0 di M3): E0 doveva scrivere anche le note **delle estensioni del nucleo**. Non le scrive:
  ogni fase del nucleo porta la nota del suo meccanismo, con la forma nel codice, e scritte qui ne avrebbe dovuta aggiungere una
  seconda sullo stesso tema. Le note di E0 registrano le decisioni. La riga M4 di §13 del piano dice che E0 scrive «le note di §17
  e delle estensioni del nucleo»: va corretta (nota `i-tre-blocchi…`, «Da portare nel piano»).
- **Scostamenti dall'elenco del design §16**, ognuno con la sua ragione:
  1. **E3, E6, E11, E13, E14 in due PR**: sono le fasi G del design, e ognuna ha una metà che si prova da sola (i verbi e la
     concorrenza di E6a, il proponente di E11b, il job di E13a) e una che si guarda a schermo.
  2. **E10 in cinque PR del nucleo**, una per meccanismo, perché toccano perimetri diversi (il client di IVAO, i dati condivisi, il
     vocabolario, le notifiche, la geografia) e ognuna ha la sua nota; possono andare in parallelo. **E10c** allarga anche la
     directory delle postazioni, **E10e** è nuova (sotto, «Trovato», punti 9 e 10).
  3. **E15 in due**: le prenotazioni ATC della rete sono del nucleo (n.6) e vengono prima; il resto è del modulo.
  4. **La cancellazione nasce con M4a (E8a, E8b; E8a poi tolta dopo A12a di M3)** invece che in E15 — proposta di E0, **decisa da Carmine** il 29 settembre 2026, in chat, come raccomandato («sì, come raccomandi tu», alla domanda della PR #184): M4a va in produzione da solo, e senza `EventsPersonalData` la prenotazione di una persona cancellata resterebbe su uno slot
     di un evento non concluso, sotto uno pseudonimo (nota `i-dati-dei-membri-negli-eventi` §4).
  5. **E1 porta anche il personaggio dell'ED sul banco**, e quindi una nota breve: il seme dei tipi da solo sarebbe senza nota (caso
     (a)), come dice il piano 1.24.
  6. **`evt_events` nasce intera in E2** con tre colonne che il design §1.2 non elenca: i limiti di chi non vola che «l'evento può
     cambiare per sé» (design §3.7) — `restricted_window_hours`, `restricted_max_per_window`, `restricted_max_per_event`, vuote =
     l'impostazione.
- **Trovato leggendo il codice** (29 settembre 2026, `main` a `47e2f70`), e scritto nelle fasi che ne dipendono:
  1. ⚠️ **`core-guard` non giudica le PR del proprietario** (`core-guard.yml`, «Judge them»), e `core-guard.sh` riconosce come modulo
     del collaboratore solo il training (`OWN='[Tt]raining'`): nelle «Regole di tutte le fasi». *Superato dal piano 1.25: M4 la
     scrive `dalberone` e `core-guard.sh` riconosce anche gli eventi.*
  2. **Il seme dei tipi del calendario** (`seed/calendar-kinds/kinds.json`: `event`, `training`, `exam`, `tour`, `meeting`,
     `deadline`) si ricorda chiave per chiave e lascia com'è una chiave scritta a mano (`ContentSeeder.SeedCalendarKindsAsync`):
     `rfe`, `rfo`, `mse`, ~~`onlineDay`~~ `online-day` (piano 1.27) sono un seme e basta (E1). Training li aspetta: `TrainingSettings.ConflictKinds` è `["event"]`
     e il suo commento dice che l'Online Day arriva con M4.
  3. ⚠️ **Il banco e2e non ha staff degli eventi** (`web/scripts/e2e-server.mjs`: il coordinator del web, il pilota, l'assistant del
     FOD, il trainer): E1 aggiunge `?as=events` (`IT-EC`). L'assistant del FOD (`IT-FOAC`) basta per le rotte (E4).
  4. **I `positionGrants` hanno la forma `department` + `levels` + `permission` + `scope`**, e `firTeam` senza dipartimento
     (`DivisionOptions.cs`, `PositionGrantSeed`); **un grant `firTeam` aspetta un'area con righe `IHasFir` e non si ricorda finché
     non si applica** (`PositionGrantSeeder.cs`): E2 li scrive, prendono effetto con E11a. `TrainingArchitectureTests` blocca i grant
     del TD nei due file della divisione: E2 fa lo stesso per gli eventi. `modules.events.baseDepartment: ED` c'è già nei due file.
  5. ⚠️ **`config/division.json` non ha `atcData`**: IT gira con `none`, quindi il roster senza il criterio dell'esperienza e le
     presenze ATC dal tracker, finché la divisione non sceglie `vipi` (una scelta di configurazione di Carmine, non di M4: E11b).
  6. ⚠️ **`IvaoSessionQuery` vuole il VID**, non filtra il tipo di connessione (il DTO non lo porta) e si ferma a 200 sessioni
     (`IvaoTracker.cs`, `IvaoApiClient.cs`): E10a fa più dell'estensione n.2 del design — anche `connectionType` (le presenze ATC
     dal tracker, design §9.3) e le pagine oltre 200 (un aeroporto la sera di un RFE).
  7. **`IAtcActivitySource` non espone il VID**, anche se la vista lo ha (`SharedAtcSession.Vid`), e un modulo non può leggere la
     vista (`ArchitectureTests.NoModuleNamesTheAtcArchiveOrTheBoundaryDataset`): l'estensione n.3 serve (E10b).
  8. ⚠️ **Il vocabolario dei rating non risponde alle due domande del design §1.13**: ha un tipo di postazione solo per ADC (`TWR`),
     APC (`APP`) e ACC (`CTR`), niente per `GND`, `DEL`, `DEP`, `FSS`, e nessun minimo per postazione (`RatingVocabulary.cs`; A1 di
     M3 ha misurato che nessuna postazione di IVAO porta un rating). L'estensione n.4 «se serve» **serve** (E10c).
  9. ⚠️ **`IAtcPositionDirectory` ha solo `ForRatingAsync`**: niente ricerca per nominativo, niente elenco di tutte le postazioni della
     divisione, e il DTO porta il FIR ma non il tipo (`AtcPositionDirectory.cs`). Il design §1.13 lo dava per esistente: **E10c** lo
     allarga, prima di E11a.
  10. ⚠️ **La distanza sul cerchio massimo sta solo nel modulo dei tour** (`GreatCircle.DistanceNm`, `IvaoHub.Modules.FlightOps`), e
     un modulo non ne referenzia un altro: la regola `MinLegDistance` (design §1.9) e la distanza nelle voci del PIREP (§1.8) la
     chiedono al nucleo. **E10e**, nuova: il calcolo passa nel nucleo e i tour lo usano da lì (niente scritto due volte).
  11. **Nessuna mail a chi ha `Awards.Assign`** quando entra un segnale (`CorePermissions`, `AwardEndpoints`): l'estensione n.5 serve
     (E10d). **Nessuna prenotazione ATC nel client** (`IIvaoApiClient`): la n.6 serve (E15a).
  12. **I blocchi**: `uiKit.test.ts` ne conta 38, `DataBlockEndToEndTests` 13 Data, prima dei quattro di A10 di M3. Gli eventi ne
     aggiungono quattro (E4, E6b, E12, E13b), e ogni PR alza i due conteggi di uno da quello che trova su `main`. Le due metà dei
     blocchi di un modulo le controlla `web/src/modules/manifest.test.ts`, non `ArchitectureTests` (che guarda solo i blocchi del
     nucleo). Nessun blocco `eventList` esiste già: il design M1 lo nominava soltanto.
  13. **`ErasureTests.TheColumnsThatNameAPersonAreTheOnesTheErasureKnows` legge solo il contesto del nucleo e quello dei tour**, con
     una lista scritta a mano; **a runtime** invece la cancellazione scorre i contesti di tutti i moduli e scrive lo pseudonimo
     (`PersonalDataErasure`), ma non cancella niente: E8a ed E8b. **Risolto da A12a di M3** (#187, 29 settembre): il test legge i
     contesti di ogni modulo abilitato (l'opzione (c)), quindi vede gli eventi da E2; E8a è tolta, E8b resta.
  14. ⚠️ **L'helper «persona cancellata» non è nel nucleo** (A12a di M3, aperta): c'è solo `memberName` nel front end dei tour, che un
     altro modulo non importa. La prima pagina degli eventi con i nomi è E6b: lì la domanda. **Risolto da A12a di M3** (#187, 29
     settembre): `personName` e `isErased` in `web/src/shared/ui/people.ts`, la parola `people.deleted`, la colonna `col.person`.
  15. **`/me` non ha un seme con i blocchi dei moduli** (`seed/content-pages/me.json`): `events.myEvents` si aggiunge dal back office,
     come `flightops.myTours`. Nessun seme da toccare.
  16. **La finestra dei tour si chiama `ReleaseAt`**, non `visible_from`: la forma è la stessa, il nome del campo degli eventi resta
     quello del design. Il job da copiare è `TourReleaseJob` (dall'inizio dell'ultimo giro riuscito, `ProjectionRefresh`).
  17. **`LiveStatusStrip`** sta nella cornice pubblica e legge il blocco `networkStats` (lo spazio aereo della divisione, senza VID):
     «chi è online sugli scali dell'evento» (design §7.1) non c'è così com'è. Da misurare in E4 (sotto).
  18. **Il nucleo sa già che cosa è «della divisione»** (`IvaoAirspace.Covers` e `Serves`, dal paese della divisione): l'Online Day
     (`whole_division`) non chiede niente di nuovo.
  19. **Un modulo `events` finto** vive in tre test del nucleo (`ModuleCompositionTests`, `staffDestinations.test.tsx`,
     `manifest.test.ts`): da verificare in E2 che non si scontrino con quello vero.
  20. **Lo scope per riga ha la forma `{modulo}:{tipo}:{id}`** (`flightops:tour:{id}`, `training:training:{id}`): `events:event:{id}`
     del design è giusto.
  21. **Le directory degli aeroporti e degli aerei ci sono** (`IAirportDirectory.FindAsync` con le coordinate,
     `IAircraftTypeDirectory.UnknownAsync`); le impostazioni si leggono campo per campo sopra i predefiniti
     (`ModuleSettingsStore.ReadAsync`), quindi un'impostazione nuova arriva anche a un database avviato.
  22. **Nessun bump della versione per E0**: la regola accanto a `<Version>` in `Directory.Build.props` (0.3.0) non conta i documenti.
- **Verificato**: che ogni decisione di §17 stia in una nota con il link al suo commento, e che ogni nota citata esista; i punti qui
  sopra letti nel codice di `main` a `47e2f70`, con `file:riga` nella PR. **Non verificato**: niente da compilare né da provare; la
  CI di una PR di soli documenti la dice la PR; le misure con il token vero (E10a, E10c, E15a) e il Gate Manager (E9) sono delle loro
  fasi.

### E1 — Nucleo: i tipi del calendario e l'ED sul banco

Design §1.2, §8.1, §13 n.1; nota `i-tipi-di-evento`. Branch `m4/e1-calendar-kinds`. **PR del nucleo**, con una nota breve (caso b: un
personaggio del banco, come A1 di M3).

1. **I quattro tipi** in `seed/calendar-kinds/kinds.json` — `rfe`, `rfo`, `mse`, ~~`onlineDay`~~ `online-day` (piano 1.27) —, con le etichette in
   `locales/*/seed.json` come i tipi che ci sono, un colore e un ordine vicino a `event`.
2. **Il personaggio dell'ED** sul banco e2e: `?as=events`, un VID libero del banco (dopo `999004`), posizione `IT-EC`, senza casella
   di Mailpit finché nessuna mail dello staff degli eventi lo chiede. Fino a E2 non ha permessi degli eventi: li porta il seme dei
   `positionGrants`.

**Test**: integrazione: i quattro tipi arrivano anche a un database già avviato, e una chiave scritta a mano resta com'era
(`CalendarKindSeedTests`); il fork «XX» li ha con le etichette inglesi (senza toccare `ForkabilityXxDivisionTests`, che afferma
`tour` e `deadline`). E2e: `?as=events` entra come `IT-EC`.
**Fatta quando**: su un banco nuovo `/api/me` elenca i quattro tipi e il personaggio dell'ED entra.

**Com'è andata** (30 settembre 2026, branch `m4/e1-calendar-kinds`, PR #200, del nucleo senza coda, da `main` a `21da19d`):

- **Fatto** (nota nuova `2026-09-30-i-tipi-degli-eventi-e-l-ed-sul-banco`, scelta tecnica, nessuna domanda nuova):
  - **i quattro tipi** in `seed/calendar-kinds/kinds.json`: `rfe`, `rfo`, `mse`, **`online-day`**, blu come `event` e subito dopo
    (`sort` 11–14); le etichette «RFE», «RFO», «MSE», «Online Day» in `locales/*/seed.json` (chiavi `seed.calendarKinds.rfe`, `.rfo`,
    `.mse`, `.onlineDay`). **Nessun codice del seeder**: si ricorda chiave per chiave e salta una chiave scritta a mano da A2 di M3, e
    il marcatore d'inizializzazione conta anche `seed/`, quindi i quattro arrivano anche a un database già avviato;
  - **il personaggio dell'ED** sul banco: `/e2e/signin?as=events`, VID 999005, «Bench Events», `IT-EC`, nessuna casella, nessun rating
    né ora. In `E2ESignIn` le opzioni dell'assistente dei tour diventano `E2EStaffOptions` (posizioni, nessuna casella) e servono a
    tutti e due; `E2EOptions.Events`, `E2ESignIn.AsEvents`; `web/scripts/e2e-server.mjs` e il README delle spec;
  - **i test**: `CalendarKindSeedTests` (integrazione, scritto in A2) con due casi nuovi — i quattro arrivano accanto agli altri sei, e
    un `rfe` scritto a mano resta com'è mentre gli altri tre arrivano — e gli aiuti resi generali (i due casi di `exam` uguali);
    `CalendarKindsXxDivisionTests` (integrazione, nuovo): il fork «XX», avviato su un database suo (`ivaohub_xx_kinds`), nasce con
    ogni tipo del seme, i quattro compresi, con la **sola** parola inglese del suo file — senza toccare `ForkabilityXxDivisionTests`;
    `CalendarKindSeedFileTests` (unità, nuovo): ogni tipo del seme passa dal validatore del back office, e i quattro ci sono;
    `web/e2e/full/events-bench.spec.ts`: il personaggio entra come `IT-EC`, e il suo `/api/me` dice un membro del solo ED
    (`hasAllDepartments: false`, `departments: ['ED']`) ed elenca i quattro tipi con le parole del seme;
  - `docs/FORKING.md`: le parole del calendario che un fork riceve dal seme, e dove si cambiano.
- ⚠️ **Scostamento dal design (§1.2, §1.12, §8.1, §13 n.1), dalla nota `i-tipi-di-evento` e dal piano (§9.5): la chiave
  dell'Online Day è `online-day`, non `onlineDay`** (nota, §2.2). La chiave di un tipo ha la forma di uno slug
  (`CalendarKindWriteDtoValidator`, `^[a-z0-9]+(?:-[a-z0-9]+)*$`), e il validatore la rilegge **a ogni salvataggio**, anche di una riga
  che c'è già: un `onlineDay` seminato sarebbe una riga che il web master non salva più, nemmeno per cambiarle colore, senza
  rinominarla. `online-day` è la grafia che il back office stesso propone da «Online Day» (`slugify`). **Confermata da Carmine** il
  30 settembre 2026, in chat al master, che l'ha pubblicata sulla PR su sua istruzione ([risposta sulla #200][ok200]). **Le fasi dopo
  scrivono `online-day`**: `kindPresets` (E2), il form (E3a), e i `conflictKinds` del training quando la divisione lo vorrà.
- **Dopo la revisione** ([osservazioni del revisore sulla #200][r200], «approvable», niente di bloccante): la conferma di Carmine qui
  sopra, registrata nella nota, qui e nell'handoff; nessun cambio al codice. Le due osservazioni per dopo — il commento di
  `TrainingSettings.cs:57` e l'elenco dei personaggi del banco in `CONTRIBUTING.md` — sono del training e del maintainer (sotto,
  «Trovato», punti 2 e 3).
- **Scelte piccole, scritte nella nota**: il colore (blu, come `event`: la tavolozza ha tre colori liberi per quattro tipi, e il colore
  di un tipo esiste per raggruppare); il nome «Bench Events», come gli altri personaggi dal loro `?as=`; **un test di unità in più**,
  che `10` non chiedeva: nessun test leggeva `seed/calendar-kinds/` (`ContentSeedTests` legge template e pagine), e il seeder non passa
  dal validatore, quindi `onlineDay` sarebbe partito senza che niente lo dicesse. Provato al contrario: con `onlineDay` nel seme il test
  dice «Key errors.slug.invalid», con un'etichetta che non esiste «Label errors.localized.missing».
- **Trovato, e scritto per chi viene dopo**:
  1. ⚠️ **Il web master del banco (`IT-WM`) raggiunge ogni dipartimento** (`RolePermissionMatrix.ReachesEveryDepartment`) e ha ogni
     permesso di ogni modulo: una spec degli eventi che entra come lui passa con qualunque `positionGrants`. Le spec che provano che
     cosa può l'ED entrano con `?as=events` (dopo il login: il grant scritto fa rientrare, `CONTRIBUTING.md`).
  2. **Il commento di `TrainingSettings.ConflictKinds`** dice che l'Online Day si aggiunge quando M4 ne crea il tipo: ora c'è, ed è
     `online-day`. Il predefinito resta `["event"]` (una divisione lo aggiunge dalle impostazioni del training); il commento è del
     modulo del training, e una PR del nucleo non lo tocca.
  3. **`CONTRIBUTING.md`** («Tests») nomina solo `?as=pilot` e `?as=assistant`: è del maintainer; il README delle spec li elenca tutti
     e cinque.
- **Verificato, in locale** (30 settembre 2026, sul branch prima del commit dei documenti): `dotnet build` senza avvisi; unità
  **880/880**; **integrazione intera senza filtro 428/428** (6,8 minuti), le due classi toccate da sole 5/5, e
  `CalendarKindsXxDivisionTests` rossa togliendo l'inglese di `rfe` da `locales/en/seed.json` («… which the English file lacks»), poi
  il file rimesso; `dotnet format --verify-no-changes` sui quattro file C#; `pnpm lint`, `typecheck` (che comprende `e2e/`),
  `format:check`, `i18n:check` verdi; `pnpm test` 591 in 79 file; `pnpm gen:api` e `i18n:sync` senza differenze; `pnpm e2e
  --workers=2` **161/161** al primo giro, dietro il lock dello smoke; **`pnpm e2e:full` 50/50 al primo giro** su un banco suo
  (`http://127.0.0.1:5111`, `ivaohub_e2e_e1` tolto prima, dietro il lock di Mailpit), la spec nuova compresa; le regole di
  `core-guard` rifatte in PowerShell su `git diff origin/main...HEAD`: nessun file del maintainer, otto del nucleo, la nota nuova.
- **Non verificato**: la CI (la dice la PR); i quattro tipi su un'installazione vera già avviata (il test lo rifà sul database
  d'integrazione, con il seme passato due volte); le etichette italiane nel browser oltre «una parola, non una chiave» (le afferma
  esatte il test d'integrazione); i permessi degli eventi del personaggio, che arrivano con E2; `pnpm e2e:full` con la mappa di base,
  che non c'è né nella cartella principale né negli altri worktree (le spec tollerano il 404 di `/tiles/`, come in CI).

[ok200]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/200#issuecomment-5912372176
[r200]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/200#issuecomment-5912327906

### E2 — Modulo: lo scheletro

Design §0.4, §1.1, §1.2, §1.3, §1.12, §6; note `chi-lavora-sugli-eventi`, `le-impostazioni-degli-eventi`, `i-tipi-di-evento`. Branch
`m4/e2-events-skeleton`.

1. **`IvaoHub.Modules.Events`** (referenzia solo `Core`), `EventsDbContext : ModuleDbContext`, registrato con la chiave `events`
   (`__EFMigrationsHistory_events`), in `IvaoHub.Web/Modules.cs`, nel `.sln`, nell'host e nei test di unità. **Migrazione
   `Initial`** con:
   - **`evt_events` intera** (design §1.2): `slug` univoco, `kind`, i cinque interruttori, `organizer`, `external_url`, `title` e
     `summary` tradotti, `body_json`, `banner_media_id`, le quattro date (`visible_from_utc`, `booking_opens_at_utc`, `starts_at_utc`, `ends_at_utc`), `has_roster` e `shift_minutes`, `in_person` e `venue`
     tradotto, `status` e `published_at`, `visibility`, `cancelled_at`, `cancelled_by`, `cancellation_note` tradotta,
     `roster_proposed_at`, `after_done_at`, **i tre limiti per l'evento** (scostamento 6 di E0), `row_version`, e le colonne del
     nucleo (maschera, audit);
   - **`evt_event_airports`**: `event_id`, `icao`, `ordinal`, `max_movements_per_hour`, `max_arrivals_per_hour`,
     `max_departures_per_hour`.
   L'entità evento è `IOwnedByDepartment` (maschera, `ModuleBaseDepartment.Keep`), `IVisible`, `IPublishable`, `IAuditable`,
   `[Audited]`, `IHasResourceScope` (`events:event:{id}`); la proiezione arriva in E3b.
2. **`web/src/modules/events/`** con il manifest, la sezione «Events» nella barra dello staff (`/staff/events`, per ora le
   impostazioni), i18n `events` in `it` e `en` (`pnpm i18n:sync`); `web/src/modules/index.ts`.
3. **Il catalogo** delle cinque aree (design §6.1), `DeniedToStakeholder` su `EventAtc.Edit` ed `EventReports.Edit`; **i
   `positionGrants`** della nota `chi-lavora-sugli-eventi` §2.4 in `config/division.json` e in `config/division.example.json`, con
   `scope: ED`: ED `Coordinator`/`Assistant` tutto **tranne `EventReports.Edit`** (dei PIREP solo `View`: li valida l'MD, design §6.2);
   ED `Advisor` come la nota; AOD, FOD e MD a tutti i loro livelli (`Coordinator`,
   `Assistant`, `Advisor`); lo staff dei FIR con `firTeam: true` su `EventAtc.*`, che prende effetto in E11a.
4. **`EventsSettings`** con i campi di M4a — `kindPresets` (chiavi che esistono nei tipi del calendario, come `conflictKinds` del
   training), `bookingGapMinutes` (10), `pilotRetentionMonths` (24), `reminderLeadHours` (24) —, dietro `Events.ManageSettings`,
   schermata generata. Predefiniti che non conoscono la divisione.
5. **Il segmento riservato** `events`.
6. **`EventsArchitectureTests`**, sul modello di `TrainingArchitectureTests`: il modulo non nomina la rete né vIPI, non scrive rating
   né ICAO, non chiama nessuno fuori dall'hub; i due file della divisione danno all'ED e a chi collabora quello che dice il design.
7. **Le due verifiche del design §6.3**, prima di scrivere E3a: come le schermate delle aree figlie (`EventAtc`, `EventRoutes`,
   `EventReports`) leggono l'intestazione dell'evento per chi non ha `Events.View` (lo staff dei FIR); e come lo staff di un FIR con
   `own` vede le disponibilità per le **sue** postazioni. La forma si scrive qui sotto; se chiede il nucleo, ci si ferma (nota,
   domanda, fase del nucleo).
8. **I moduli `events` finti** dei test del nucleo (E0, «Trovato», punto 19): se uno si scontra con quello vero, si cambia il test del
   nucleo in una PR a sé, con la nota.

**Test**: integrazione: i grant arrivano una volta e raggiungono la sessione (posizioni seminate **senza** indirizzo); chi ha
`ManageSettings` cambia un'impostazione e la rilegge, chi non l'ha no, un valore fuori limite rifiutato sul campo, un tipo che non
esiste rifiutato in `kindPresets`; il fork «XX» parte con il modulo e i predefiniti vuoti (in un test del modulo). Unit: predefiniti e
regole. E2e: `?as=events` vede la sezione, salva un'impostazione e la rilegge.
**Fatta quando**: il personaggio dell'ED vede la sezione Events, cambia un'impostazione e la rilegge.

**Com'è andata** (30 settembre 2026, branch `m4/e2-events-skeleton`, PR #209, da `main` a `c107c98`; prima fase del modulo, nessuna
coda):

- **Fatto**:
  1. **Il modulo** `IvaoHub.Modules.Events` (referenzia solo il nucleo), in `IvaoHub.Web/Modules.cs`, nel `.sln`, nell'host e nei test
     di unità; `EventsDbContext : ModuleDbContext` con `__EFMigrationsHistory_events` e la migrazione **`Initial`**
     (`20260930170049_Initial`): **`evt_events` intera** — tutte le colonne del punto 1, con i tre limiti dello scostamento 6 di E0 — e
     **`evt_event_airports`**, con la chiave verso l'evento (a cascata) e l'indice univoco `(event_id, icao)`. Nessuna tabella del
     nucleo nella migrazione (le proiezioni e l'audit restano fuori, come per gli altri moduli).
  2. **Le entità**: `Event` (`IOwnedByDepartment` con la maschera, `IVisible`, `IPublishable`, `IAuditable`, `[Audited]`,
     `IHasResourceScope` `events:event:{id}`, area `Events`) ed `EventAirport` (maschera, audit, lo scope del suo evento, area
     `Events`). La proiezione arriva in E3b, gli endpoint in E3a.
  3. **Il catalogo** `EventsPermissions`: 12 permessi in 5 aree, `DeniedToStakeholder` su `EventAtc.Edit` ed `EventReports.Edit`.
     **I grant**: gli 11 dell'ED (EC ed EAC tutto tranne `EventReports.Edit`, EA1–9 senza `Events.Delete` né `Events.ManageSettings`) e
     i 2 del team di un FIR su `EventAtc.*` (coordinator, assistant, advisor: CH, ACH, CHA), in `config/division.json` e in
     `config/division.example.json`, con `scope: ED`. ⚠️ **Non quelli di AOD, FOD e MD**: scostamento 1, qui sotto.
  4. **`EventsSettings`** (`kindPresets`, `bookingGapMinutes` 10, `pilotRetentionMonths` 24, `reminderLeadHours` 24) dietro
     `Events.ManageSettings`, e la schermata generata `/staff/events/settings`, unica voce della sezione «Eventi» del back office. Un
     preset si sceglie fra i tipi del calendario del bootstrap; il salvataggio rifiuta sulla riga un tipo che il calendario non ha
     (`events:errors.calendarKindUnknown`) e un tipo ripetuto (`events:errors.kindTwice`).
  5. **Il segmento riservato** `events` (`IModule.ReservedSegments`).
  6. **`EventsArchitectureTests`**: il modulo non nomina la rete, non scrive rating, ICAO né tipi di evento, non ha un client suo; i due
     file della divisione danno all'ED e al team di un FIR quello che dice il design, e nessun grant degli eventi a chi collabora finché
     la nota non ha risposta (scostamento 1).
  7. **Le due verifiche del design §6.3**: nessuna chiede il nucleo (qui sotto, «Le due verifiche»).
  8. **I moduli `events` finti dei test del nucleo**: nessuno si scontra con quello vero. `ModuleCompositionTests` e `ContactThreadTests`
     compongono a mano un registro con un modulo inventato, `staffDestinations.test.tsx` un bootstrap scritto a mano, e il modulo di
     prova dell'integrazione è `sample` (`smp_`); `manifest.test.ts` legge le chiavi dai sorgenti, e ora trova `events` sulle due metà.
     Nessuna PR del nucleo.
- **Le due verifiche del design §6.3**, lette nel codice (la forma si scrive qui, il codice è di E11a):
  1. **L'intestazione dell'evento per chi non ha `Events.View`** (lo staff dei FIR). L'unico handler, chiesto **sulla riga dell'evento**
     con `EventAtc.View`, risponde no allo staff di un FIR con `firStaffScope: own`: il suo permesso porta il FIR
     (`EffectivePermission.Fir`) e l'evento non ne dice nessuno (`PermissionSet.ReachesFir`: mai una riga senza FIR). **La forma, senza il
     nucleo**: le schermate dell'area leggono l'intestazione (titolo, tipo, date, stato, scali) da un endpoint **dell'area**, con
     `RequireAuthorization(EventAtc.View)` senza risorsa — l'unico handler risponde «lo tiene da qualche parte»
     (`HubAuthorization.cs:163–166`) — e l'evento letto con `CrudSource.BackOffice`; le postazioni con la lista generata, che per lo staff di
     un FIR aggiunge le righe del suo FIR (`IHasFir`, `onTheirFir`). Lo stesso varrà per `EventRoutes` ed `EventReports`, se qualcuno ne
     terrà i permessi senza `Events.View` (FOD e MD lo hanno, design §6.2). **Che cosa comporta, detto**: chi tiene `EventAtc.View` da
     qualche parte legge l'intestazione di **ogni** evento — lo staff di un FIR deve poterlo, per aprire la prima postazione del suo FIR —,
     e un grant a un VID su un evento solo leggerebbe anche le intestazioni degli altri (niente dei membri). Se è troppo, E11a restringe
     l'endpoint (per esempio agli eventi con `has_roster`), non il nucleo.
  2. **Le disponibilità per le postazioni del FIR.** La disponibilità non ha un FIR, e la lista generata la chiude allo staff di un FIR (non
     è `IHasFir`, e lo staff di un FIR non appartiene a un dipartimento: `TryNarrowToDepartments` risponde 403). **La forma, senza il
     nucleo**: la schermata del roster legge le disponibilità **per postazione**, da un endpoint dell'area che carica la postazione, chiede
     all'unico handler `EventAtc.View` **sulla postazione** (con il suo FIR: passa solo lo staff di quel FIR, o chi non è tenuto a un FIR)
     e risponde le disponibilità dell'evento che coprono la finestra della postazione, lette dal modulo e non dalla lista generata. Lo
     staff di un FIR vede i candidati delle sue postazioni; la lista intera resta a chi tiene `EventAtc.View` sull'ED.
- ⚠️ **Scostamenti**:
  1. **I nove grant di AOD, FOD e MD non sono nei file** (punto 3). Un grant sull'ED fa entrare chi lo tiene nell'ED per tutto quello
     che vede (`HubClaims.BuildIdentity`, la regola del 6 settembre, scritta per un grant a una persona), e i nove sarebbero i primi grant
     a una posizione fra due dipartimenti: **misurato**, con i 22 grant del design la suite d'integrazione intera dà 430 test e **tre
     rossi del maintainer** (`SeveralDepartmentsTests` righe 81 e 120, `SearchEndpointTests` riga 82). Nota nuova
     `2026-09-30-i-grant-di-chi-collabora-sugli-eventi`, con la domanda sulla PR; **Carmine ha deciso la (b)** (30 settembre, in chat al
     master, pubblicata su sua istruzione [sulla #209][a209]): un grant a una posizione su un dipartimento che non è il suo dà il
     permesso, non il dipartimento, in una fase del nucleo a sé, **E2b**, prima di E3a, che la sessione che coordina prepara; i nove si
     seminano dopo di lei, non in E2. **E3a aspetta E2b**: prova «FOD e AOD non modificano il testo» e «chi collabora non elimina».
  2. **L'ordine dei moduli**: gli eventi **per primi** in `Modules.cs` e in `web/src/modules/index.ts` (eventi, tour, training), l'ordine
     delle sezioni del back office della nota `2026-09-13-moduli-non-subordinati-ai-dipartimenti` §3.1; tour e training restano nel loro.
     **Confermato da Carmine** [sulla #209][a209] («Yes, the Events section first»).
  3. **`evt_event_airports` nasce con le colonne del nucleo** che il punto 1 non elenca — maschera, audit, `row_version` —, perché E3a
     non ha migrazione e le righe degli scali copiano maschera e scope dell'evento (punto 3 di E3a).
  4. **Le forme delle colonne**, che il design non dice: `starts_at_utc` ed `ends_at_utc` obbligatorie (lo stato si legge dalle date, e
     un evento non ha modelli); `visible_from_utc` facoltativa (vuota = alla pubblicazione, design §1.2) e **`booking_opens_at_utc`
     facoltativa** (un evento senza slot non apre prenotazioni: che cosa chiede «Pubblica» lo dice E3b); `shift_minutes` e i tre limiti
     vuoti = l'impostazione; `venue` e `cancellation_note` tradotti e facoltativi; `slug` 100 (come i tour), `kind` 32 (la chiave di un
     tipo del calendario), `external_url` 1024 (un link della libreria). Indici: `slug` univoco e `(status, starts_at_utc)`.
  5. **I limiti delle impostazioni**, che il design non dice: `bookingGapMinutes` 0–1440, `pilotRetentionMonths` 1–120,
     `reminderLeadHours` 1–168 (come il promemoria del training). Un tipo scritto con le maiuscole diverse (`RFE`) è rifiutato: il
     database lo troverebbe, il browser no (la nota di E1, §3).
  6. **`EventsArchitectureTests` controlla anche i tipi**: nessuna chiave del seme del calendario scritta nel codice del modulo (nota
     `i-tipi-di-evento`: «il codice non conosce nessun tipo»). vIPI no: lo chiede già a ogni modulo
     `ArchitectureTests.NoModuleNamesTheAtcArchiveOrTheBoundaryDataset`, e non si scrive due volte.
  7. **Un test condiviso toccato**: le cinque righe `evt_` in `ErasureTests` (`evt_event_airports.created_by`, `.updated_by`,
     `evt_events.cancelled_by`, `.created_by`, `.updated_by`), con la nota breve `2026-09-30-le-colonne-degli-eventi-in-erasuretests`
     perché `core-guard` conta il file come nucleo — il caso che le «Regole di tutte le fasi» prevedono.
- **Trovato, e scritto per chi viene dopo**: i due grant del team di un FIR fanno scrivere al seme, **a ogni avvio** fino a E11a,
  «the grant of EventAtc.View to the team of a FIR … is not applied: no row of its area says its FIR» (e lo stesso per `Edit`): è il
  comportamento voluto (`PositionGrantSeeder.cs`), e il primo avvio con una riga `IHasFir` dell'area li applica.
- **Verificato, in locale** (30 settembre 2026, sul branch prima del commit dei documenti): `dotnet build` senza avvisi, e `dotnet
  format --verify-no-changes` sui dodici file C# toccati; unità **919/919**; **integrazione intera senza filtro 434/434** (8,9
  minuti), le classi toccate da sole 18/18 e `EventsSkeletonTests` da sola 3/3; **la misura della nota**: la stessa suite con i 22
  grant del design dà 430 test e 4 rossi — i tre del maintainer, e `ErasureTests` senza ancora le righe `evt_`; `pnpm lint`,
  `typecheck`, `format:check`, `i18n:check` verdi; `pnpm test` 599 in 81 file; `pnpm gen:api` e `i18n:sync` senza differenze dopo la
  copia; `pnpm e2e --workers=2` **163/163** al primo giro, dietro il lock dello smoke; **`pnpm e2e:full` 51/51 al primo giro** (10,4
  minuti, la spec nuova compresa) su un banco suo (`http://127.0.0.1:5112`, `ivaohub_e2e_e2` tolto prima, dietro il lock di Mailpit). Una prima corsa è stata fermata durante il
  publish, prima di ogni spec: lanciata per sbaglio con `--workers=2`, che la configurazione di `e2e:full` non vuole (un worker, per
  non pubblicare una sull'altra). Le regole di `core-guard` rifatte in PowerShell dalla base di merge: nessun file del maintainer, uno
  del nucleo (`ErasureTests.cs`), due note nuove. La CI della prima spinta (`b3b4849`) verde: `build-test` in 21,4 minuti, `core-guard`.
- **Dopo la revisione** ([osservazioni del revisore sulla #209][r209], «approvable on the merits», niente di bloccante; [risposte di
  Carmine][a209]) — 1 ottobre 2026:
  - **la nota** registra la decisione (la (b), E2b), con i link alla domanda e alla risposta; `EventsArchitectureTests` dice che i nove
    aspettano E2b;
  - **i due nit**: `EventsSkeletonTests` si riprende alla fine di ogni test i grant e le posizioni che dà ai suoi VID (i membri restano:
    l'hub non cancella un membro a mano); `events-skeleton.spec.ts` toglie all'inizio un preset `rfe` che una corsa interrotta avesse
    lasciato — il suo sarebbe il secondo, rifiutato con `kindTwice` — e rimette alla fine il banco senza;
  - **`main` unito** (merge, non rebase) dopo E10b (#208), E10e (#206), i tour sulla distanza del nucleo (#211) ed E10d (#205): un solo
    conflitto, in `HANDOFF-M4.md`, con i paragrafi di tutte le fasi tenuti; `config/division.example.json` (l'`awardDigestTime` di E10d)
    e questo file uniti da soli;
  - **i due test d'integrazione degli eventi avviano l'host con `useIvaoFixtures: true`**: l'avviso di E10b in `HANDOFF-M4.md` (senza,
    un host chiede un token a IVAO mentre i dati di riferimento sono vuoti).
- **Verificato di nuovo, dopo il merge** (1 ottobre 2026, sul branch prima del commit di questi documenti): `dotnet build` senza avvisi,
  e `dotnet format --verify-no-changes` sui file C# ritoccati; unità **937/937**; **integrazione intera senza filtro 441/441** (8,4
  minuti), le due classi degli eventi da sole 4/4, senza nessuna richiesta a IVAO nel log; `pnpm lint`, `typecheck`, `format:check`,
  `i18n:check` verdi; `pnpm test` 599 in 81 file; `pnpm gen:api` e `i18n:sync` senza differenze; `pnpm e2e --workers=2` **163/163** al
  primo giro, dietro il lock dello smoke; **`pnpm e2e:full` 51/51 al primo giro** (11,2 minuti, con il suo worker solo) sul banco
  `http://127.0.0.1:5112`, `ivaohub_e2e_e2` tolto prima, dietro il lock di Mailpit; le regole di `core-guard` dalla nuova base di
  merge (`db9268f`): PASS, un file del nucleo (`ErasureTests.cs`) e due note nuove.
- **Non verificato**: la CI dopo il merge (la dice la PR); i nove grant, che si seminano dopo E2b; le due verifiche del §6.3 sono
  scritte, non provate da un codice (E11a); la migrazione su un'installazione vera già avviata (la CI applica la catena su una MariaDB
  11.4.10 vera); `pnpm e2e:full` con la mappa di base, che non c'è in nessun worktree (le spec la tollerano, come in CI).

[a209]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/209#issuecomment-5917066144
[r209]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/209#issuecomment-5917043727

### E2b — Nucleo: il permesso, non il dipartimento

**Da dove viene**: da E2 (PR #209). Scrivendo i grant del design §6.2, la nota di E2 `2026-09-30-i-grant-di-chi-collabora-sugli-eventi`
ha misurato che i nove grant di chi collabora (AOD, FOD e MD con `scope: ED`) farebbero entrare tre dipartimenti nell'ED per tutto
quello che vedono — la «portata» della nota del 6 settembre, scritta per un grant a una persona — e tre test del maintainer andrebbero
rossi. **Carmine ha deciso la (b)** il 30 settembre 2026 ([la risposta sulla #209][ok209]): un grant a una posizione su un dipartimento
che non è il suo dà il permesso, non il dipartimento, in una fase del nucleo a sé **prima di E3a**. Nota nuova
`2026-10-01-il-permesso-non-il-dipartimento`. Branch `m4/e2b-grant-without-department`. **PR del nucleo**, senza coda.

1. Il permesso effettivo sa di venire da un grant a una posizione su un dipartimento non suo (come sa il suo FIR), e il claim lo porta.
2. `HubClaims.BuildIdentity` lascia quel dipartimento fuori dai claim `dept`, come per un permesso tenuto su un FIR.
3. La lista generata aggiunge le righe dei dipartimenti su cui chi legge tiene per quella via il permesso di lettura della lista — la
   forma di `onTheirFir`.
4. L'unico handler, il guardiano e il filtro globale non cambiano; un grant a una persona resta come il 6 settembre; i test del
   maintainer (`SeveralDepartmentsTests`, `SearchEndpointTests.SearchRespectsVisibility`) restano come sono. Il team di un FIR con
   `firStaffScope: all` è della stessa specie (nota di E2): si verifica.
5. I nove grant di chi collabora, se E2 è unita prima della fine di E2b; altrimenti li porta E3a (sopra, E3a punto 5).

**Test**: unità: quali grant danno il permesso da fuori, il claim, nessun `dept`, l'handler. Integrazione: una posizione con un permesso
di lettura su un altro dipartimento ne legge le righe nella lista di quel permesso e nient'altro del dipartimento — nessun `dept`,
nessun'altra lista, nessuna riga nella ricerca, nessun gruppo nella barra —; un grant a una persona allarga ancora come il 6 settembre.
**Fatta quando**: i test del maintainer restano verdi senza essere toccati, e i nove grant, quando arrivano, non fanno entrare nessuno
nell'ED.

**Com'è andata** (1 ottobre 2026, branch `m4/e2b-grant-without-department`, PR #212, del nucleo senza coda, da `main` a `db9268f`):

- **Fatto** (nota §3):
  1. **`EffectivePermission.FromOutside`**: il calcolo lo scrive su ogni permesso di un grant
     `UserGrant.GivesThePermissionNotTheDepartment` — a una posizione su un dipartimento non suo, o al team di un FIR — quando il permesso
     non porta un FIR; il `View` implicato lo porta con sé; lo stesso permesso raggiunto anche per nome, o da un ruolo, resta quello che
     dà il dipartimento.
  2. **Nel claim** un `!` in testa al pezzo dello scope (`Events.View:ED@!`): `FormatPermission` lo scrive, `ReadPermission` lo legge, e
     chi non lo conosce (`ParsePermission`, un pacchetto di prima) legge uno scope che nessuna riga dichiara, cioè chiuso.
  3. **`BuildIdentity`** non scrive il claim `dept` di un permesso da fuori; **`TryNarrowToDepartments`** aggiunge i dipartimenti su cui
     chi legge tiene da fuori il permesso di lettura della lista (ogni dipartimento se lo tiene su tutti; niente se lo tiene su una riga
     sola).
  4. **Le parole**: l'aiuto del form dei permessi dice le due portate (`grants.formHint`); `docs/FORKING.md` e i commenti di
     `config/division.example.json` dicono che cosa dà un grant a una posizione su un altro dipartimento, e che cosa cambia con `all`.
  5. **I test**: `PermissionFromOutsideRulesTests` (unità, 8 dopo la revisione) e `PermissionFromOutsideTests` (integrazione, 3 dopo la
     revisione, VID 761091–761093; 761090 è un'identità dei test di unità).
- **Precisazioni, scritte nella nota** (nessuna è una domanda nuova):
  1. **Anche un grant a una posizione senza dipartimento** (su tutti) è da fuori: vale anche sui dipartimenti che non sono della
     posizione, e altrimenti farebbe entrare i suoi titolari in ogni dipartimento. Oggi il seme di IT non ne ha.
  2. **Il team di un FIR con `all`**: verificato che entrava nel dipartimento del grant (e `FORKING.md` lo diceva); ora è da fuori. Con
     `own` il permesso porta il FIR e il suo claim non cambia.
  3. **Lo stesso permesso da fuori e per nome**: vince quello per nome, che dà il dipartimento; senza, l'ordine delle sorgenti
     (`grant:10` prima di `grant:9`) poteva togliere il dipartimento a chi un grant per nome aveva fatto entrare.
  4. **Un permesso da fuori tenuto su una riga sola** non allarga la lista: il lato che chiude, per un caso che oggi nessuno scrive.
  5. **L'aiuto della schermata dei permessi** non era chiesto: la nota del 6 settembre lo prometteva e non c'era. Una frase, in una
     commit a sé.
- ⚠️ **I nove grant di chi collabora non sono qui**: nominano permessi degli eventi, che esistono solo con E2 (#209), non unita il 1
  ottobre. **Li porta E3a** (punto 5), con `EventsArchitectureTests` che li accetta. **Misurato** in un worktree di prova mai spinto
  (E2b, più E2 a `b3b4849`, più i nove grant, cioè i 22 del design): **integrazione intera 443/443**, i tre test del maintainer che la
  nota di E2 aveva visto rossi compresi, senza toccarli; unità 944 con **un solo rosso, voluto**: `EventsArchitectureTests` di E2, che
  rifiuta i nove grant finché la nota non ha risposta.
- **Trovato, per chi viene dopo**:
  1. ⚠️ nel browser **`writableDepartments`** non offre il dipartimento di un permesso da fuori (non è fra quelli raggiunti): una
     schermata del modulo che fa creare una riga a chi collabora la crea sotto l'evento, con maschera e scope dell'evento, e chiede al
     server le `actions`, non `writableDepartments` (nota §3.7);
  2. ⚠️ **E10f** (in corso) dà `Awards.Assign` all'MD con un grant a una posizione **senza `scope`**: su `main` farebbe entrare
     coordinator e assistant dell'MD in **ogni** dipartimento (`BuildIdentity` scrive tutti i claim `dept` per un permesso da un grant
     senza dipartimento); con E2b no, il grant è da fuori (nota §3.8). Detto alla sessione di E10f, che lo chiude anche da sé con lo
     stesso campo e la stessa forma: chi arriva seconda a `main` somma le due condizioni del calcolo.
- **Verificato, in locale** (1 ottobre 2026, sul branch prima del commit dei documenti): `dotnet build` della soluzione senza avvisi, e
  `dotnet format --verify-no-changes` sui sette file C#; unità **910/910** (le 7 nuove comprese); **integrazione intera senza filtro
  439/439** (6,3 minuti), la classe nuova da sola 2/2. **Al contrario**: con il codice del nucleo di `main` il primo test d'integrazione
  cade sul primo `Assert` (`/api/me` dice `["AOD", "SOD"]`) e il secondo resta verde; con E2b senza il pezzo della lista cade sulla
  lista (riga 92); senza l'ordine delle voci uguali cade il test di unità della persona. `pnpm lint`, `typecheck`, `format:check`,
  `i18n:check` verdi; `pnpm test` 594 in 80 file; `pnpm gen:api` senza differenze; `pnpm e2e` **163/163** al primo giro, dietro il lock
  dello smoke; **`pnpm e2e:full` 50/50 al primo giro** (10,2 minuti) su un banco suo (`http://127.0.0.1:5120`, `ivaohub_e2e_e2b` tolto
  prima, dietro il lock di Mailpit). Le regole di `core-guard` rifatte in PowerShell dalla base di merge `db9268f`: nessun file del
  maintainer, sette del nucleo, la nota nuova.
- **Non verificato**: la CI (la dice la PR); il comportamento su un'installazione vera con cookie di prima (chi ha già un claim `dept` da
  un grant a una posizione su un altro dipartimento lo tiene fino al prossimo ingresso; su IT oggi nessuno); il team di un FIR con `all`
  sul database (lo provano le unità: IT è su `own`).
- **Dopo la revisione** ([i rilievi del revisore sulla #212][r212], «approvable», CI verde su `6613aac`; [la richiesta di unire
  `main`][m212]):
  1. **Il ramo «tutti i dipartimenti» della lista non era provato** (il rilievo da correggere): un permesso di lettura tenuto da fuori
     senza dipartimento. Ora lo prova `PermissionFromOutsideTests` (il terzo caso, VID 761093): gli advisor dell'AOD con `Links.View` su
     tutti i dipartimenti leggono i link di AOD, SOD e FOD e restano nel solo AOD (`/api/me`, la ricerca), e **un divieto** di
     `Links.View` sul FOD alla stessa posizione toglie il link del FOD; nelle unità, il divieto espande «tutti» negli altri otto
     dipartimenti, ognuno ancora da fuori. **E il ramo dà ora le righe di ogni dipartimento** (`RolePermissionMatrix.AllDepartments`)
     invece della lista senza filtro: il revisore notava che una riga in cura a nessun dipartimento sarebbe passata, che i claim `dept`
     di prima non lasciavano passare. Per ogni riga vera la risposta è la stessa. Provati al contrario: senza il ramo cade la lista,
     con il codice del nucleo di `main` cade `/api/me` (tutti e nove i dipartimenti).
  2. **`main` unito** (`c441839`, E2 con la #209), con un merge: i conflitti erano solo in questo file e in `HANDOFF-M4.md`, e ogni
     paragrafo è rimasto (il blocco di E2b sopra quello di E2, un'intestazione sola). **I nove grant non entrano**: li porta E3a, la cui
     sessione nasce sopra E2b, in coda dopo la #212 (detto dalla sessione che coordina). **E di nuovo** dopo E15a (#207, `99ab043`),
     unita mentre girava la CI di questo giro e che rendeva la #212 in conflitto: un altro merge, conflitto solo in `HANDOFF-M4.md` (il
     blocco di E2b sopra quelli di E15a e di E2). E15a tocca la metà IVAO del nucleo e nessun file di E2b.
  3. **L'ordine con E10f (#213)**: chi arriva seconda a `main` tiene una dichiarazione sola di `FromOutside`, somma le due condizioni del
     calcolo e rifà `AwardsAssignByGrantTests`, `GrantableGlobalPermissionTests` e le due classi di E2b sul codice unito. Durante questo
     giro la #213 era ancora aperta; poi è entrata prima, e **la seconda è E2b** (punto 5).
  4. **Verificato di nuovo, dopo il merge e i test nuovi** (1 ottobre 2026, sul branch prima del commit di questi documenti, `main` a
     `c441839`): `dotnet build` della soluzione senza avvisi, e `dotnet format --verify-no-changes` sui tre file C# ritoccati; unità
     **945/945** (le 937 di `main` e le 8 di E2b); **integrazione intera senza filtro 444/444** (5,6 minuti), la classe nuova da sola 3/3;
     `pnpm lint`, `typecheck`, `format:check`, `i18n:check` verdi; `pnpm test` 599; `pnpm gen:api` senza differenze; `pnpm e2e`
     **163/163** al primo giro, dietro il lock dello smoke; **`pnpm e2e:full` 51/51 al primo giro** (9,9 minuti) sul banco
     `http://127.0.0.1:5120`, `ivaohub_e2e_e2b` ricreato, dietro il lock di Mailpit (preso alle 10:52, dopo quello di E10f); le regole di
     `core-guard` dalla nuova base di merge (`c441839`): PASS, nessun file del maintainer, sette del nucleo, la nota nuova. La CI di
     `978d6ac` verde (`build-test` e `core-guard`). **Dopo il merge di E15a** (`main` a `99ab043`): `dotnet build` senza avvisi; unità
     **970/970** (le 25 di E15a in più); **integrazione intera 444/444** (5,5 minuti); `pnpm gen:api` senza differenze, e nessun file
     web portato dal merge (lint, Vitest e smoke del giro prima valgono); **`pnpm e2e:full` 51/51 al primo giro** (10,4 minuti) sul banco
     5120 ricreato, dietro il lock di Mailpit.
  5. **La riconciliazione con E10f** ([la richiesta del revisore][c212], dopo l'unione della #213 alle 11:05 UTC; il master aveva
     consigliato di aspettarla per unire `main` una volta sola, [qui][w212]): `main` unito a `ee43ec2` (`a33965b`, con E10a #210 ed E10f
     #213), conflitti in `HubClaims.cs`, `EffectivePermissionsCalculator.cs`, `docs/FORKING.md` e `HANDOFF-M4.md`. **Un solo
     `FromOutside`**, con le due vie nel suo `<param>`; **una condizione** nel calcolo, `fir is null &&
     (grant.GivesThePermissionNotTheDepartment || catalogue.IsGlobal(grant.Value))`; **un solo `.ThenBy(FromOutside)`**, con le due ragioni;
     **una riga in `BuildIdentity`**, con i due commenti; le due aggiunte tenute in `docs/FORKING.md` e in `config/division.example.json`.
     ⚠️ **Il segno ora viaggia anche per i globali**: chi assegna gli award per grant ha `Awards.Assign@!` e `Awards.View@!` nel cookie.
     **Come `Awards.View@!` apre ancora ogni riga di `Award`** (la domanda del revisore): il catalogo è condiviso in lettura (`Award` è
     `ISharedForReading`, e la sua lista dice `SharedForReading = award => true`), e l'unico handler risponde alla lettura di una riga
     condivisa con `HasAny(Awards.View)`, che non guarda né il dipartimento né il segno; e `Awards.View@!` si rilegge senza dipartimento,
     cioè tenuto da fuori su tutti, così la lista ci aggiunge ogni dipartimento e chi non è in nessuno non riceve il 403 «nessun
     dipartimento». Lo prova il quarto caso di `PermissionFromOutsideTests` (VID 761094): una posizione di HQ, in nessun dipartimento,
     con `Awards.Assign` per nome legge gli award di SOD e FOD e uno riga per riga; senza il ramo di tutti i dipartimenti la lista dà 403,
     quello che `main` dava prima di E2b (la nota di E10f lo diceva). **Verificato sul codice unito** (1 ottobre 2026, prima del commit
     di questi documenti, `main` a `ee43ec2`): `dotnet build` senza avvisi, e `dotnet format --verify-no-changes` sui file C# toccati;
     le classi chieste — `GrantableGlobalPermissionTests` e `PermissionFromOutsideRulesTests` **25/25**, `AwardsAssignByGrantTests` e
     `PermissionFromOutsideTests` **8/8** —; unità intere **1003/1003**; **integrazione intera senza filtro 449/449** (4,9 minuti);
     `pnpm lint`, `typecheck`, `format:check`, `i18n:check` verdi, `pnpm test` **601 in 82 file**, `pnpm gen:api` senza differenze; `pnpm
     e2e` **163/163** al primo giro, dietro il lock dello smoke; **`pnpm e2e:full` 51/51 al primo giro** (10,5 minuti) sul banco 5120
     ricreato, dietro il lock di Mailpit; le regole di `core-guard` dalla base di merge `ee43ec2`:
     PASS, nessun file del maintainer, sette del nucleo, la nota nuova. La CI di `909fe36` verde, e il revisore ha controllato la
     riconciliazione ([«approvable»][a212]).
  6. **`main` unito ancora dopo E10c** (#204, `ca80563`; [la richiesta][e212]: la #212 è la prossima nella coda, poi la #214): un merge
     (`1b9f9f1`), conflitto solo in `HANDOFF-M4.md` (il blocco di E2b sopra quello di E10c). `config/division.example.json`,
     `docs/FORKING.md` e le lingue del nucleo si sono uniti da soli: i rating preferiti e gli FRA di E10c stanno accanto alle righe di E2b,
     senza toccarle; `config/division.json` E2b non lo tocca. **Verificato sul codice unito**: `dotnet build` senza avvisi; unità
     **1101/1101**; **integrazione intera senza filtro 459/459** (7 minuti); `pnpm i18n:check` verde e `pnpm gen:api` senza differenze,
     nessun file web portato dal merge; `pnpm e2e` **163/163** al primo giro; **`pnpm e2e:full` 51/51 al primo giro** (10,8 minuti)
     sul banco 5120 ricreato; le regole di `core-guard` dalla base di
     merge `ca80563`: PASS, nessun file del maintainer, sette del nucleo, la nota nuova.

[ok209]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/209#issuecomment-5917066144
[r212]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/212#issuecomment-5926652025
[m212]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/212#issuecomment-5926813269
[w212]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/212#issuecomment-5929486987
[c212]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/212#issuecomment-5930060422
[a212]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/212#issuecomment-5931873565
[e212]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/212#issuecomment-5932263068

### E3a — L'evento nello staff

Design §1.1–§1.3, §2.3, §6.1, §7.2; note `i-tipi-di-evento`, `la-vita-di-un-evento`, `chi-lavora-sugli-eventi`. Branch
`m4/e3a-event-staff`. Nessuna migrazione.

1. **`MapCrud`** dell'evento con la policy del dipartimento; **`/staff/events`**, lista generata con le viste Bozze, Prossimi, In
   corso, Conclusi, Annullati — lo **stato dalle date** in una funzione sola, come `TourState`.
2. **Il form generato** (`/staff/events/{id}`): `kind` dai tipi del bootstrap, e gli interruttori **preimpostati da `kindPresets`** al
   cambio del tipo; `organizer` ed `external_url`; titolo e riassunto tradotti; la descrizione con l'editor dei blocchi, come l'editor
   del tour; il banner con `MediaPicker`; le date; la visibilità. I campi di M4b e M4c (`has_roster`, `in_person`…) entrano nel form
   nelle loro fasi.
3. **Gli scali con la capacità**: righe figlie nell'editor, lista e form generati, validati con `IAirportDirectory.FindAsync`;
   maschera e scope copiati dall'evento (`CrudOptions.BeforeAuthorize`, come le leg). Un evento `whole_division` non ne ha.
4. **Annulla** (`Events.Edit`): `cancelled_at`, `cancelled_by`, la nota tradotta; il tipo di notifica `eventCancelled` dichiarato (i
   destinatari arrivano con le righe dei membri: E6a, E12, E16). **Elimina** (`Events.Delete`, `DeletePolicy`): solo senza righe dei
   membri — la regola cresce con ogni tabella dei membri.
5. **I nove grant di chi collabora** (aggiunto da E2b): AOD `Events.View` ed `EventAtc.*`, FOD `Events.View` ed `EventRoutes.*`, MD
   `Events.View` ed `EventReports.*`, a tutti i livelli e con `scope: ED`, in `config/division.json` e in `config/division.example.json`,
   se E2b non li ha già portati (li porta solo se E2 è unita prima della sua fine: sotto, E2b); `EventsArchitectureTests` di E2, che li
   rifiuta finché la nota non ha risposta, li accetta. Da E2b danno il permesso e non l'ED: i test che raggiungono la loro parte e non
   l'ED, come la riga «Test» qui sotto.

**Test**: integrazione: l'ED crea e modifica; FOD e AOD non modificano il testo; chi collabora non elimina; EC elimina una bozza
vuota; un ICAO sconosciuto rifiutato sulla sua riga; `kindPresets` applicati. Unit: lo stato dalle date, ai bordi. E2e: il personaggio
dell'ED crea un RFO con due scali, lo riapre, lo annulla.
**Fatta quando**: sul banco un RFO con due scali e la capacità si crea, si riapre, si annulla; una bozza vuota si elimina.

**Com'è andata** (1 ottobre 2026, branch `m4/e3a-event-staff`, PR #214, in coda dopo la #212 di E2b, nato da
`m4/e2b-grant-without-department` a `6613aac`; uniti poi, con dei merge, `main` dopo E2 (#209), la nuova testa di E2b (`978d6ac`) dopo
la sua revisione, `main` dopo E15a (#207), che avrebbe messo la PR in conflitto in `HANDOFF-M4.md`, e la testa di E2b dopo il suo merge
di E15a (`d9e8f90`, solo documenti); nessuna migrazione):

- **Fatto**:
  1. **Lo stato dalle date** (`EventState.Of`, `src/IvaoHub.Modules.Events/EventState.cs`), come `TourState`: bozza, programmato,
     annunciato, prenotazioni aperte, in corso, concluso, annullato — dallo stato, dalle quattro date e dall'annullamento. Ogni istante è
     il primo momento di ciò che apre (un evento che finisce alle 22 alle 22 è concluso); l'annullamento vince su tutto, la bozza su ogni
     data. **Le cinque viste** della lista (`EventViews`, `filter[view]`): bozze, prossimi (programmati, annunciati, con le prenotazioni
     aperte), in corso, conclusi, annullati; ogni vista è scritta una seconda volta in ciò che SQL chiede, accanto alla funzione, e
     `EventsStateTests` tiene le due alla stessa risposta su una griglia di eventi e di istanti.
  2. **`MapCrud` dell'evento** (`/api/events/events`, `Staff/EventEndpoints.cs`): letto con `Events.View`, scritto con `Events.Edit`,
     eliminato anche con `Events.Delete` (`DeletePolicy`); ricerca su titolo e indirizzo, ordine per inizio, e nella lista la parola del
     calendario per il tipo (`ToListPage`, una query per pagina). **`EventSaving`**: un indirizzo che nessun altro evento ha, un tipo
     del calendario e attivo quando lo si sceglie (creazione o cambio, come una voce del calendario), nessuno scalo su un evento di
     tutta la divisione. **Eliminare** porta via gli scali nello stesso salvataggio, ognuno con la sua riga di audit; la regola «solo
     senza righe dei membri» non ha ancora tabelle da guardare: la prima è di E6a, in `EventSaving.DeleteAsync`.
  3. **Gli scali con la capacità** (`/api/events/airports`, `Staff/EventAirportEndpoints.cs`): righe figlie `IEventChild` (come
     `ITourChild`), che prendono dipartimento e maschera dall'evento prima che il permesso sia chiesto (`CrudOptions.BeforeAuthorize`,
     `EventChildren.AdoptAsync`) e rispondono con il suo scope; un aeroporto che il nucleo conosce (`IAirportDirectory.FindAsync`), una
     volta per evento, la capacità in movimenti oppure in arrivi e partenze. Lista e form generati nella scheda «Scali» della pagina.
  4. **Le schermate** (`web/src/modules/events/`): `/staff/events`, la lista generata con il filtro delle viste; `/staff/events/{id}`,
     la pagina con le schede impostazioni (il form generato), descrizione (l'editor dei blocchi, salvata con il `PUT` dell'evento come
     il briefing del tour) e scali; la barra «Annulla l'evento» ed «Elimina», offerte solo a chi il server lo lascia fare;
     `/staff/events/{id}/cancel`, la nota. **Gli interruttori preimpostati al cambio del tipo**: il form segue quello che si scrive e,
     quando il tipo cambia, si ridisegna con gli stessi valori e gli interruttori che il preset dà a quel tipo (`presetSwitches`).
  5. **Annulla** (`POST /api/events/events/{id}/cancel`, `Events.Edit` sulla riga): quando, chi (`cancelled_by`) e la nota in ogni
     lingua della divisione; una volta; mai su un evento concluso; mai sopra una versione più nuova (409). Il tipo di notifica
     **`events.eventCancelled`** è dichiarato, con la mail e la parola del profilo; nessun destinatario ancora (E6a, E12, E16).
  6. **I nove grant di chi collabora** (punto 5) in `config/division.json` e `config/division.example.json` (con una frase nel commento
     dei `positionGrants`); `EventsArchitectureTests` li sposta dall'elenco «in attesa» alla tabella del design.
  7. **I test**: `EventsStateTests` (unità, 6); `EventsStaffTests` (integrazione, 7, VID 761006–761010, slug `evt-test-e3a-…`, aeroporti
     `XEA1` e `XEA2` seminati e tolti); `web/src/modules/events/eventForm.test.ts` (vitest, 4); `web/e2e/full/events-staff.spec.ts`.
- **Scostamenti e scelte piccole** (nessuna è una domanda nuova, tranne la prima, che il revisore ha portato a Carmine):
  1. **Una lettura scritta a mano accanto al CRUD**, `GET /api/events/kind-presets` (`Events.Edit`): il design §7.2 conta fra gli
     endpoint a mano solo i verbi. I preset servono al form di chi scrive eventi, e le impostazioni le legge solo chi le gestisce
     (`ModuleSettingsEndpoints`, `Events.ManageSettings`), che un advisor dell'ED non ha. È il modulo che legge le sue impostazioni dal
     server, come fanno tour e training; il nucleo non cambia. Endpoint a mano di E3a: un verbo (annulla), una lettura (i preset).
     **Scostamento accettato da Carmine** il 1 ottobre 2026 ([la sua risposta][ok214], pubblicata dal master su sua istruzione): la
     lettura resta com'è e `ModuleSettingsDescriptor` non prende un permesso di lettura; nota
     `decisions/2026-10-01-la-lettura-dei-preset-dei-tipi.md`, con il suo «Da portare nel piano».
  2. **Il preset si applica nel browser, al cambio del tipo**, e il server salva gli interruttori come arrivano («preimpostati, mai
     imposti», nota `i-tipi-di-evento` §2.2). «`kindPresets` applicati» è quindi provato in tre posti: l'integrazione (i preset arrivano
     a chi scrive eventi e a nessun altro; un evento tiene gli interruttori con cui lo si salva), `eventForm.test.ts` (il preset di un
     tipo, e un form appena aperto che passa il suo schema: è ciò che gli fa seguire il tipo dalla prima scelta) e la spec e2e (scelto
     l'RFO, pubblici e privati accesi).
  3. **`has_roster` e `in_person` non sono nel form** (punto 2): il preset li porta, ma il form di M4a ne applica tre (slot pubblici,
     slot privati, tutta la divisione). Il dettaglio dell'evento li legge già tutti e cinque.
  4. **Annullare**: la nota in ogni lingua della divisione (la pagina pubblica la mostra: la regola di ogni testo pubblicato); un evento
     annullato resta annullato (nessun «riapri»: il design non lo prevede); un evento concluso non si annulla
     (`events:errors.eventOver`: è successo). Chi ha annullato sta in `cancelled_by` e nell'audit, non sulla pagina.
  5. **I limiti degli scali**, che il design non dice: capacità da 1 a 999 all'ora, ordine da 0 a 999, tutto facoltativo (la capacità
     serve agli slot privati, E7); movimenti oppure arrivi e partenze, mai insieme (`events:errors.capacityEitherOr`).
  6. **Tutta la divisione**: un evento con scali non diventa di tutta la divisione (`wholeDivisionHasAirports`, sul campo), uno di tutta
     la divisione non prende scali (`wholeDivisionHasNoAirports`) e non mostra la scheda.
  7. **Chi collabora** (AOD, FOD, MD) apre la pagina di un evento e ne legge gli scali: il form senza «Salva», con una frase che lo
     dice, e senza la scheda della descrizione (la legge la pagina pubblica, E4).
  8. **Lo stato sulla pagina è la `note` del `PageShell`**, non la `description`, che nel back office è solo il tooltip del titolo
     (trovato dalla spec e2e: lo stato non si vedeva).
  9. **Il nome della classe degli scali** è `EventAirportEndpoints`: `AirportEndpoints` esiste nel nucleo (`Core/Ivao`, gli aeroporti
     di riferimento), e i test che usano i due namespace non compilavano.
- **Trovato, e scritto per chi viene dopo**:
  1. ⚠️ **`SchemaForm` disegna i suoi default una volta**: un campo che ne cambia altri si fa ridisegnando il form con una chiave nuova
     e gli stessi valori, come gli interruttori al cambio del tipo; ⚠️ l'indirizzo proposto dal titolo smette di seguirlo dopo un
     ridisegno, se il titolo c'era già (il tipo è il primo campo apposta).
  2. ⚠️ **E11a ed E16**, quando portano `has_roster` e `in_person` nel form, li aggiungono anche a `presetSwitches`, a `EventWriteDto` e
     a `EventMapper.Apply`.
  3. ⚠️ **Le righe figlie che vengono** (rotte E4, slot E5, postazioni E11a, regole di award E14b) implementano `IEventChild` e
     adottano l'evento con `EventChildren.AdoptAsync` in `BeforeAuthorize`; ⚠️ nel browser `writableDepartments` non offre l'ED a chi
     collabora (E2b): una schermata che fa creare una riga al FOD la crea sotto l'evento, con il suo dipartimento.
  4. ⚠️ **La prima tabella dei membri** (E6a) mette il suo rifiuto in `EventSaving.DeleteAsync` e i destinatari di
     `events.eventCancelled` dopo il salvataggio di `CancelAsync`.
  5. **La spec e2e scrive un preset dell'RFO** nelle impostazioni del banco e lo rimette com'era: un'altra spec che chiede un preset fa lo
     stesso (come `events-skeleton.spec.ts` con l'RFE).
  6. **Il tipo di un evento si sceglie fra tutte le parole del calendario**, anche quelle di altri moduli (training, esame, tour,
     riunione, scadenza), come i preset di E2: il codice non conosce nessun tipo (nota `i-tipi-di-evento`) e niente, su un tipo del
     calendario, dice che è di un evento (visto sul banco, 1 ottobre). Se la divisione vorrà un elenco più stretto è una domanda per
     dopo, non di E3a: un segno sui tipi del calendario sarebbe del nucleo.
- **Verificato, in locale** (1 ottobre 2026, sul branch prima del commit di questi documenti): `dotnet build` della soluzione senza
  avvisi, e `dotnet format --verify-no-changes` sui dodici file C# toccati; unità **951/951** prima del merge di `main` con E15a e
  **976/976** dopo (le 25 di E15a); **integrazione intera senza filtro 451/451** prima (5,2 minuti) e **451/451** dopo (5,9 minuti),
  `EventsStaffTests` da sola 7/7 e con `EventsSkeletonTests` 10/10, **nessuna richiesta a IVAO** nel log delle due classi degli eventi
  (quelle del giro intero vengono da classi avviate senza le fixture: l'avviso di E10b). **Al contrario**: senza i nove grant in
  `config/division.json` il test di chi collabora cade sul suo primo `Assert.Contains` (`Events.View`), e con loro torna verde (il file
  rimesso com'era). `pnpm lint`, `typecheck`, `format:check`, `i18n:check` verdi; `pnpm test` **603 in 82 file**; `pnpm gen:api` e
  `i18n:sync` senza differenze; `pnpm e2e` **163/163** al primo giro, prima e dopo il merge, dietro il lock dello smoke; la spec nuova da
  sola sul banco `http://127.0.0.1:5121` (`ivaohub_e2e_e3a` tolto prima): rossa al primo giro (lo stato non si vedeva: scelta 8 qui
  sopra), verde dopo la correzione (1/1, 17 secondi); **`pnpm e2e:full` 52/52 al primo giro** (10,6 minuti, con il suo worker solo)
  sullo stesso banco ricreato, dietro il lock di Mailpit (preso alle 11:42, dopo quello di E2b), sul codice unito con `main` dopo E15a (la
  testa di E2b unita dopo porta solo documenti); le regole di `core-guard` rifatte in PowerShell dalla base di merge con `main`
  (`99ab043`): PASS, nessun file del maintainer, i sette file del nucleo di E2b con la sua nota, nessuno di E3a.
- **Non verificato**: la CI (la dice la PR); la descrizione con un blocco disegnato nel browser oltre il salvataggio (il server la prova
  in `EventsStaffTests`; la spec e2e non apre la scheda); il banner scelto nel `MediaPicker` (il banco non ha file degli eventi); le
  viste «prossimi», «in corso» e «conclusi» nel browser (senza «Pubblica», che è di E3b, il banco ha solo bozze: le prova
  l'integrazione con righe scritte sul database); `pnpm e2e:full` con la mappa di base, che non c'è in nessun worktree (le spec la
  tollerano, come in CI).
- **La CI della prima spinta** (`c1f0a98`): verde, `build-test` in 25,3 minuti, `core-guard`.
- **Dopo la revisione** ([i rilievi del revisore sulla #214][r214], «approvable on the merits»), 1 ottobre 2026:
  1. **La lettura dei preset** (`GET /api/events/kind-presets`, scostamento 1): il revisore chiedeva a Carmine di tenerla, o di chiedere
     al nucleo un permesso di lettura sulle impostazioni di un modulo (`ModuleSettingsDescriptor`, una PR del nucleo con la sua nota).
     **Carmine l'ha tenuta** ([la sua risposta][ok214], 1 ottobre 2026, autore `SkyMistery`): uno scostamento accettato dal design §7.2,
     scritto nella nota nuova `decisions/2026-10-01-la-lettura-dei-preset-dei-tipi.md` (E3a non ne aveva una), che porta nel piano §16.6
     la lettura fra gli endpoint a mano di M4. Nessun cambio al codice.
  2. **Annullare senza una versione** non fa il controllo del 409 (`request.RowVersion != default`): come `LegEndpoints`, e il browser la
     manda sempre. Lasciato com'è.
  3. **La pagina «Annulla» dice ciò che succede oggi**: tolta la frase sulla mail a chi ha prenotato, ha un turno o si è iscritto, e la
     mail dall'aiuto della nota, perché prima di E6a, E12 ed E16 non parte nessuna mail. ⚠️ La fase che manda la prima mail di
     `events.eventCancelled` rimette la frase (scritto nell'handoff).
  4. **Il banner non è ancora un uso di un file** (`Event` non è `IProjectable`): fino a E3b un banner si può eliminare dalla libreria
     mentre un evento lo mostra. È di E3b (punto 2 della sua fase); ⚠️ E3b viene subito dopo, scritto nell'handoff.
  5. **E2b riconciliata con E10f unita** (`909fe36`, che porta `main` dopo E10a (#210) ed E10f (#213) e metteva fine al conflitto della
     PR), con un merge, su richiesta della sessione che coordina: un solo conflitto, l'intestazione di `HANDOFF-M4.md`; i due file della
     divisione uniti da soli, con il grant `Awards.Assign` dell'MD di E10f accanto ai nove di chi collabora. **Verificato di nuovo** (1
     ottobre 2026, sul codice unito): `dotnet build` senza avvisi, e `pnpm gen:api` senza differenze (il contratto unito da solo è quello
     rigenerato); unità **1009/1009**, `EventsArchitectureTests` 30/30; **integrazione intera senza filtro 456/456** (5 minuti); `pnpm
     lint`, `typecheck`, `format:check`, `i18n:check` verdi; `pnpm test` **605 in 83 file**; `pnpm e2e` **163/163** al primo giro;
     **`pnpm e2e:full` 52/52 al primo giro** (11,1 minuti) sul banco `http://127.0.0.1:5121` ricreato, dietro il lock di Mailpit; le
     regole di `core-guard` dalla nuova base di merge (`ee43ec2`): PASS, nessun file del maintainer, i sette del nucleo di E2b con la sua
     nota, nessuno di E3a.
  6. **E2b dopo il suo merge di E10c unita** (`af0d7df`, che porta `main` dopo E10c (#204), di nuovo la fine del conflitto della PR),
     con un merge, su richiesta della sessione che coordina: un solo conflitto, l'intestazione di `HANDOFF-M4.md`, con il paragrafo di
     E10c tenuto fra quelli di E2b ed E10f; i due file della divisione uniti da soli, con i `preferredAtcRatings` di E10c accanto ai grant.
     **Verificato di nuovo** (1 ottobre 2026, sul codice unito): `dotnet build` senza avvisi e `pnpm gen:api` senza differenze; unità
     **1107/1107**, `EventsArchitectureTests` 30/30; **integrazione intera senza filtro 466/466** (7,6 minuti); `pnpm lint`, `typecheck`,
     `format:check`, `i18n:check` verdi; `pnpm test` **605 in 83 file**; `pnpm e2e` **163/163** al primo giro; **`pnpm e2e:full` 52/52 al
     primo giro** (10,9 minuti) sul banco `http://127.0.0.1:5121` ricreato, dietro il lock di Mailpit; le regole di `core-guard` dalla
     nuova base di merge (`ca80563`): PASS, come sopra.

[r214]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/214#issuecomment-5929130403
[ok214]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/214#issuecomment-5934118725

### E3b — La vita dell'evento

Design §2.1, §2.2, §2.4, §8.1, §8.4 (`events-release`); nota `la-vita-di-un-evento`. Branch `m4/e3b-event-life`. Nessuna migrazione.

1. **Pubblica** (`Events.Edit`) con `Refusals`: titolo e riassunto in tutte le lingue della divisione, `visible_from ≤ booking_opens ≤
   starts < ends`, gli scali per un evento a slot, il link per un evento di altri.
2. **`IProjectable`**: una voce di calendario dalla visibilità alla fine, con il tipo dell'evento e la sua visibilità, verso
   `/events/{slug}`; nessuna voce per bozza, non ancora visibile, annullato o concluso; la ricerca per gli eventi pubblici visibili e
   non conclusi; **gli usi dei file** (banner e immagini della descrizione) fino alla fine + 7 giorni (`MediaUseProjection`).
3. **`events-release`**, ogni 15 minuti: riproietta gli eventi diventati visibili o conclusi dall'inizio dell'ultimo giro riuscito,
   come `TourReleaseJob`.
4. Il tipo di notifica `eventChanged` (orari cambiati), dichiarato; i destinatari arrivano con le righe dei membri.

**Test**: integrazione: i rifiuti di «Pubblica» campo per campo; la voce compare dopo `visible_from` con il job (`RunAsync`,
orologio spostato) e sparisce dopo la fine; annullato senza voce; la ricerca; la scadenza degli usi dei file; il job due volte, e dopo
un giro perso, fa la stessa cosa.
**Fatta quando**: un evento pubblicato con l'uscita fra un'ora non è nel calendario; dopo l'uscita sì; dopo la fine no.

**Com'è andata** (5 ottobre 2026, branch `m4/e3b-event-life`, PR #221, nato da `main` a `78df526` — con E3a, E2b, E10a–f, E15a e il
piano 1.29 —, senza coda; nessuna migrazione, nessun file del nucleo):

- **Fatto**:
  1. **«Pubblica»** (`POST /api/events/events/{id}/publish`, `Events.Edit` sulla riga, in `Staff/EventEndpoints.cs` accanto ad
     «Annulla»): i controlli stanno in una classe sola, **`EventPublishing`** (`Staff/EventPublishing.cs`), con i `Refusals` del nucleo
     campo per campo — titolo e riassunto in ogni lingua della divisione (con le lingue che mancano); `visibleFromUtc ≤
     bookingOpensAtUtc ≤ startsAtUtc < endsAtUtc` (`events:errors.seenAfterItStarts`, `bookingBeforeItIsSeen`, `bookingAfterItStarts`,
     `endsBeforeItStarts`); per un evento con slot l'apertura delle prenotazioni (`bookingOpensRequired`) e almeno uno scalo
     (`slotsNeedAirports`, sotto il campo `airports`); il link per un evento della rete o di un'altra divisione (`externalUrlRequired`).
     Una volta (`alreadyPublished`), mai su un evento annullato (`alreadyCancelled`), 409 su una versione vecchia come «Annulla».
  2. **Un evento pubblicato resta pubblicabile**, come un tour pronto resta pronto: `EventSaving.PrepareAsync` chiede gli stessi
     controlli a ogni scrittura di un evento pubblicato e rifiuta con le loro chiavi; l'ultimo scalo di un evento pubblicato con slot non
     si elimina (`CrudOptions.Delete` degli scali, `DomainRefusalException` su `id`). È ciò che la nota `la-vita-di-un-evento` §2.2
     presuppone: all'uscita esce la riga com'è, «già passata dai controlli di Pubblica», e nessun rifiuto capita a quell'ora.
  3. **`Event` è `IProjectable`** (`Event.Project`): quando l'evento **si vede** — `EventState.IsSeen`, pubblicato, da `visible_from` (o
     dalla pubblicazione) alla fine, annullato o no — una voce di calendario con il tipo dell'evento, la sua visibilità (pubblico o
     membri), inizio e fine, verso `/events/{slug}`, se non è annullato; una riga della ricerca (titolo; riassunto e testo della
     descrizione) per lingua, se l'evento è per tutti. **Gli usi dei file**: il banner e le immagini della descrizione fino alla fine + 7
     giorni (`Event.MediaKeptAfterEnd`) per un evento pubblicato, e senza fine per una bozza finché è una bozza (dopo la revisione,
     punto 3 sotto; il nucleo tiene i file a una riga non pubblicata): chiude il rilievo 4 della #214, il banner che si poteva eliminare
     dalla libreria.
  4. **`events-release`** (`EventReleaseJob`, ogni 15 minuti, registrato in `EventsModule` come i job dei tour): riproietta con
     `ProjectionRefresh` gli eventi pubblicati il cui `visible_from` o la cui fine cadono fra l'inizio dell'ultimo giro riuscito e
     adesso. Decide dai suoi dati e non dall'ora (nota `i-job-quando-passenger-spegne-l-hub` §8): un giro perso o fallito lo recupera il
     giro dopo, uno doppio riscrive le stesse righe uguali; non scrive l'evento (nessuna versione nuova, nessun audit).
  5. **`events.eventChanged`** (orari cambiati) dichiarato in `EventsNotifications`, con la mail e la parola del profilo in tutte e due
     le lingue; nessun destinatario ancora (arrivano con le righe dei membri, come per `eventCancelled`).
  6. **La schermata**: nella barra della pagina dell'evento il bottone **«Pubblica»** per una bozza, a chi scrive l'evento; un rifiuto
     torna come elenco «campo: che cosa manca» sotto la barra (`PublishProblems`, con le lingue nominate come nel form), una risposta di
     altro tipo come una frase sola. La barra si ridisegna a ogni versione nuova della riga, così l'elenco va via con la correzione.
  7. **I test**: `EventsLifeTests` (integrazione, 6, VID 761011, scalo `XEB1`, slug `evt-test-e3b-…`, file della libreria
     761011001–003 che nessuno ha), con l'orologio dell'host spostato dal test (`WithWebHostBuilder` + un `IClock` suo, senza toccare
     la factory condivisa) e il job messo in pausa nello scheduler, come `TourTests`; `EventsStateTests` (unità, +1: `IsSeen` ai
     bordi); `web/e2e/full/events-staff.spec.ts` (+1 test: «Pubblica» elenca scali e apertura delle prenotazioni che mancano a un evento
     con slot; senza slot l'evento è pubblicato e annunciato, e sta fra i prossimi).
- **Scostamenti e scelte piccole** (letture del design, scritte qui per il revisore; la 1 e la 4, con il punto 2 di «Fatto», le ha poi
  decise Carmine: «Dopo la revisione», punto 1):
  1. **Un evento con slot chiede l'apertura delle prenotazioni** per essere pubblicato: il design dice «date coerenti» e la catena
     `visible_from ≤ booking_opens ≤ starts`; senza `booking_opens` un evento a slot non apre mai le prenotazioni (§3.3: «da
     `booking_opens_at_utc`»), e il suggerimento del campo lo dice già da E3a («vuoto per un evento senza slot»).
  2. **Un evento annullato tiene la riga della ricerca fino alla fine**: §8.1 toglie al calendario «bozza, non ancora visibile,
     annullato o concluso», alla ricerca solo ciò che non è pubblico, visibile e non concluso; la pagina di un annullato resta con la
     nota fino alla fine (§2.3), e chi lo cerca la trova.
  3. **Un evento per i membri** ha la voce nel loro calendario (la sua visibilità) e **nessuna riga nella ricerca**, che §8.1 dà agli
     «eventi pubblici visibili e non conclusi».
  4. **Il tipo della riga di ricerca è `events`**, la chiave del modulo, e non `event`: `event` è una parola seminata del calendario, e
     `EventsArchitectureTests` vieta al modulo di scriverne una (l'ha trovato il test, al primo giro). Il distintivo della ricerca mostra
     la chiave (`search.kinds.events` non c'è in `common.json`, che è del nucleo), come oggi `tour` per i tour.
  5. **«Pubblica» non ha un contrario**: il design non prevede di riportare un evento in bozza; un evento pubblicato si cambia restando
     pubblicabile, si annulla o, senza righe dei membri, si elimina.
  6. **I segnaposto della mail `eventChanged`** (`{{event}}`, `{{starts}}`, `{{ends}}`, `{{url}}`) sono una proposta per la fase che la
     manderà, che li riempie o li cambia (oggi nessuno la manda).
  7. **Il test e2e sta nella spec di E3a**, come secondo test, per usarne gli aiuti (`newEvent`, `removeOurEvents`) senza copiarli.
  8. **`EventsStaffTests` toglie anche le proiezioni** dei suoi eventi: i pubblicati di `TheListHasAViewForEachStateOfAnEvent`, scritti
     sul database, ora hanno voce e riga, e un `ExecuteDelete` passa accanto all'interceptor. Un aiuto solo, `EventsTestRows.ForgetAsync`,
     per le due classi.
- **Trovato, e scritto per chi viene dopo**:
  1. ⚠️ **Gli eventi scritti prima di E3b** (il banco, l'installazione di prova con la `0.6.0`) non hanno proiezioni finché non si
     salvano: oggi sono tutte bozze (Pubblica non c'era), e il loro banner diventa un uso alla prossima scrittura. Il primo giro di
     `events-release` su un'installazione riproietta solo i pubblicati con uscita o fine passate.
  2. ⚠️ **Spostare l'orologio di un test** si fa con un host derivato (`_base.WithWebHostBuilder(...ConfigureTestServices(... IClock ...))`).
     `EventsLifeTests` non fa richieste firmate mentre l'orologio è spostato: per prudenza, perché come la sessione di un membro legga
     un orologio spostato di giorni non è provato. ⚠️ E le righe di `hub_jobs_log` del job sono di tutte le classi: `EventsLifeTests` le
     toglie all'inizio di ogni test, perché ogni test conti i suoi giri da nessuno.
  3. ⚠️ **La fase che manda `eventChanged`** (E6a, con le prenotazioni) la manda dopo il salvataggio di un evento pubblicato i cui orari
     cambiano: il punto è `EventSaving`, che oggi rifiuta e basta.
  4. ⚠️ **E4** trova in `EventState.IsSeen` la regola «si vede» (pubblicato, da `visible_from` alla fine, annullato compreso) per la
     pagina pubblica e la lista, e in `Event.Project` l'indirizzo `/events/{slug}` che calendario e ricerca già usano.
- **Al contrario** (5 ottobre 2026): con il job che conta anche i giri falliti, `TheJobDoesTheSameRunTwiceAndAfterRunsLost` cade
  (`Assert.Single`: il secondo evento non entra); con `IsSeen` che ignora `visible_from`, cadono il test del «fatta quando» e quello dei
  giri (`Assert.Empty`: la voce c'è prima dell'uscita). Il codice rimesso com'era, verdi.
- **Verificato, in locale** (5 ottobre 2026, sul branch): `dotnet build` della soluzione senza avvisi, e `dotnet format
  --verify-no-changes` sui quattordici file C# toccati; unità **1108/1108** (la prima volta 1107/1108: `EventsArchitectureTests` ha
  trovato `"event"`, scelta 4 qui sopra); **integrazione intera senza filtro 472/472** (6,2 minuti), `EventsLifeTests` con
  `EventsStaffTests` da sole 13/13 e **nessuna menzione di `ivao.aero`** nel loro log; `pnpm lint`, `typecheck`, `format:check`,
  `i18n:check` verdi; `pnpm test` **605 in 83 file**; `pnpm gen:api` e `pnpm i18n:sync` rigenerati (il contratto e le copie delle lingue
  nel commit); `pnpm e2e` **163/163** al primo giro, dietro il lock dello smoke; la spec degli eventi da sola sul banco
  `http://127.0.0.1:5123` (`ivaohub_e2e_e3b` tolto prima) 2/2; **`pnpm e2e:full` 53/53 al primo giro** (11,3 minuti, il suo worker
  solo) sullo stesso banco ricreato, dietro il lock di Mailpit. Un primo giro di `e2e:full` si era fermato dopo due spec verdi, chiuso
  da fuori insieme a Docker Desktop, che si è spento due volte da solo: riavviato, il giro intero è quello sopra. Le regole di
  `core-guard` rifatte in PowerShell dalla base di merge (`78df526`): nessun file del maintainer, nessun file del nucleo.
- **Non verificato**: la CI (la dice la PR); il job fatto partire da Quartz alla sua ora (i test lo chiamano con `RunAsync`, con il job
  in pausa nello scheduler; la registrazione è quella dei job dei tour); la cancellazione dei file da parte di `media-expiry` alla
  scadenza degli usi (è del nucleo, la prova `MediaExpiryTests`: qui si prova la data); la voce nel calendario pubblico del browser
  (la provano le righe proiettate e la ricerca di un visitatore, nell'integrazione; la spec e2e prova lo stato e la lista); un evento
  `Members` letto da un membro (la visibilità della voce sì, la lettura no); la sessione di un membro con l'orologio spostato;
  `eventChanged` mandata (nessun destinatario); `pnpm e2e:full` con la mappa di base, che non c'è in nessun worktree.
- **La CI della prima spinta** (`93f1db7`): verde, `build-test` e `core-guard` (dai rilievi del revisore).
- **Dopo la revisione** ([i rilievi del revisore sulla #221][r221], «approvable on the merits»), 6 ottobre 2026:
  1. **Le tre regole** — un evento pubblicato si salva solo se passerebbe ancora «Pubblica», e il suo ultimo scalo con slot non si
     elimina (punto 2 di «Fatto»); un evento con slot, anche solo privati, esce solo con `bookingOpensAtUtc` (scelta 1); il tipo
     `events` nella ricerca (scelta 4) — **le ha decise Carmine** il 6 ottobre 2026 ([la sua risposta][ok221], autore `SkyMistery`,
     pubblicata dal master su sua istruzione): nota nuova `decisions/2026-10-06-le-regole-di-pubblica.md`, con il suo «Da portare nel
     piano» (design §2.2 e §8.1).
  2. **La sequenza**, stessa risposta: **nessuna consegna e nessun «Pubblica» sull'installazione di prova fra E3b ed E4**, perché la
     voce di calendario e la riga di ricerca puntano a `/events/{slug}`, che porta E4. Scritto come ⚠️ in `HANDOFF-M4.md`.
  3. **I file di una bozza** (punto 5, lasciato da Carmine alla sessione): una bozza li tiene **finché è una bozza** (uso senza fine),
     un evento pubblicato fino alla fine + 7 giorni, e il conto segue la fine. Con la regola di prima una bozza scritta con una finestra
     già passata, per sbaglio o per spostarla dopo, perdeva il banner al primo giro di `media-expiry`. Nella nota, §3; il test
     `ADraftKeepsItsFilesAndAPublishedEventUntilAWeekAfterItsEnd` prende il posto di quello sugli usi.
  4. Il distintivo della ricerca senza parola (punto 3): lo sistema il nucleo, una sessione del maintainer; niente qui. «Pubblica»
     senza versione salta il 409 (punto 4), come «Annulla»: lasciato com'è. Nessun «torna in bozza» e gli eventi di prima di E3b senza
     usi fino al prossimo salvataggio (punto 6): già scritti sopra.
  5. **Ciò che il revisore non ha verificato** — il bottone sullo schermo, e le modifiche del form non salvate quando «Pubblica»
     sostituisce la riga in cache —: dalla lettura del codice, non provato nel browser, «Pubblica» pubblica la riga **salvata**, e il
     form si ridisegna sulla riga pubblicata (la sua chiave è la versione della riga), quindi una modifica non salvata si perde senza
     un avviso. Scritto come ⚠️ in `HANDOFF-M4.md` per la fase che tocca di nuovo la pagina (E4, con la scheda delle rotte).
  6. **Verificato di nuovo** (6 ottobre 2026, dopo il punto 3, sul codice cambiato): `dotnet build` senza avvisi e `dotnet format
     --verify-no-changes` sui due file C# toccati; unità **1108/1108**; **integrazione intera senza filtro 472/472** (6,4 minuti);
     `pnpm gen:api` senza differenze; `pnpm lint`, `typecheck`, `format:check`, `i18n:check` verdi; `pnpm test` **605 in 83 file**;
     `pnpm e2e` **163/163** al primo giro, dietro il lock dello smoke; **`pnpm e2e:full` 53/53 al primo giro** (10,9 minuti) sul banco
     `http://127.0.0.1:5123` ricreato, dietro il lock di Mailpit.

[r221]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/221#issuecomment-6012258987
[ok221]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/221#issuecomment-6012333670

### E4 — Il pubblico e le rotte

Design §1.4, §2.4, §7.1, §7.3 (`events.eventList`); note `la-vita-di-un-evento`, `chi-lavora-sugli-eventi`. Branch
`m4/e4-public-and-routes`.

1. **`/events`**: i prossimi eventi e quelli in corso, come schede, filtri per tipo e scalo, e il `CalendarView` sugli stessi eventi;
   nessun archivio.
2. **`/events/{slug}`**: banner, titolo, date in UTC e nell'ora della divisione, tipo, organizzatore, scali, rotte, descrizione; **404
   a chi non è staff dopo la fine**; un annullato con la nota. ⚠️ **«Chi è online sugli scali»** il giorno dell'evento (E0, «Trovato»,
   punto 17): se il blocco `networkStats` non si restringe agli scali dell'evento senza toccare il nucleo, la parte resta fuori e si
   scrive qui, o diventa una fase del nucleo con la sua nota.
3. **Il blocco `events.eventList`**, nelle due metà; i due conteggi si alzano di uno.
4. **`evt_routes`** (migrazione): `departure_icao`, `arrival_icao`, `route`, `remarks`; area `EventRoutes`, lista e form generati nella
   scheda «Rotte» dell'evento; le scrive il FOD.

**Test**: integrazione: il 404 al visitatore dopo la fine, la pagina allo staff; un evento `Members` nascosto ai visitatori; il FOD
scrive le rotte e non l'evento; il blocco per un visitatore. Smoke: `/events` e la pagina. E2e: l'assistant del FOD aggiunge una
rotta, il visitatore la vede.
**Fatta quando**: un visitatore vede l'evento pubblicato in `/events` e sulla sua pagina con la rotta del FOD; dopo la fine, 404.

**Com'è andata** (6 ottobre 2026, branch `m4/e4-public-and-routes`, PR #223, **in coda dopo la #221** di E3b: nato dal suo branch a
`93f1db7` e unito di nuovo alla sua testa `f1c8c02`, dopo la revisione, con un merge; una migrazione additiva, `AddEventRoutes`):

- **Fatto**:
  1. **`evt_routes`** (punto 4; design §1.4): `EventRoute` (`src/IvaoHub.Modules.Events/EventRoute.cs`), riga `IEventChild` nell'area
     **`EventRoutes`** — `[PermissionArea]`, `[Audited]`, lo scope dell'evento —, con `departure_icao`, `arrival_icao`, `route` e le note,
     e le colonne del nucleo (maschera, audit, `row_version`); la chiave verso l'evento a cascata. Il CRUD `/api/events/routes`
     (`Staff/EventRouteEndpoints.cs`): letto con `EventRoutes.View`, scritto con `EventRoutes.Edit`, `filter[eventId]`, l'evento adottato
     in `BeforeAuthorize` come per gli scali, i due scali chiesti a `IAirportDirectory.FindAsync`. Nella pagina dell'evento del back office
     la scheda **«Rotte»** (lista e form generati, `/staff/events/{id}/routes/{routeId}`), a chi tiene `EventRoutes.View` sull'evento, con
     «Nuova rotta» a chi tiene `.Edit`. **Il FOD scrive le rotte e non l'evento**: il suo grant sull'ED (E3a, da fuori con E2b) gli dà
     l'area e nient'altro. **Eliminare un evento** porta via anche le sue rotte nello stesso salvataggio, ognuna con la sua riga di audit,
     come gli scali (`EventSaving.DeleteAsync`).
  2. **La pagina** `/events/{slug}` (punto 2): `GET /api/events/public/{slug}`, anonima, composta in `Public/PublicEvents.cs` — banner,
     stato e tipo (la parola e il colore del calendario), quando **in UTC e nell'ora della divisione**, chi organizza con la sua pagina, gli
     scali e le rotte con il nome che il nucleo conosce, la nota di un annullato, la descrizione con il renderer dei blocchi. **Il 404**:
     chi è il pubblico dell'evento la legge mentre l'evento si vede (`EventState.IsSeen`, sul filtro globale: un evento `Members` solo a
     chi è entrato); dopo la fine, per una bozza e per uno non ancora visibile risponde 404 a tutti, **tranne a chi tiene `Events.View`
     sulla riga** (l'unico handler), che la legge in ogni stato con `seen: false`: la pagina gli dice che nessun altro la vede e lo porta
     al back office (scelta 1 qui sotto).
  3. **Il blocco `events.eventList`** (punto 3; design §7.3), le due metà nella stessa PR: `EventListProvider` (sempre vivo; `kinds` come
     il blocco del calendario, `limit` come quello delle sessioni: dieci se non scritto, zero tutti fino a 50) e la registrazione in
     `web/src/modules/events/blocks/`, con le schede di `screens/EventCards.tsx`, le stesse di `/events`, e il link a tutti gli eventi. I
     conteggi: **`uiKit.test.ts` da 42 a 43, `DataBlockEndToEndTests` da 17 a 18**.
  4. **`/events`** (punto 1): le schede degli eventi che si vedono — in arrivo e in corso, gli annullati fino alla fine con il loro
     stato —, dal più vicino; i **filtri per tipo e per scalo** nell'indirizzo (`validateSearch`, con `catch` come `/calendar`), le scelte
     prese da quello che le schede hanno; sotto, **il `CalendarView` del nucleo sugli stessi eventi** (le quattro viste dello schermo del
     calendario), senza gli annullati, come il calendario della divisione. **Nessun archivio.** La pagina **legge il blocco**
     (`/api/blocks/data/events.eventList`), come `/calendar` legge il blocco del calendario: la lista non ha un endpoint suo, e chi decide
     quali eventi vede il pubblico è un posto solo (`PublicEvents.CardsAsync`). `EventState.Seen(now)` scrive `IsSeen` in quello che SQL
     chiede, e `EventsStateTests` tiene le due alla stessa risposta sulla griglia degli eventi.
  5. **«Pubblica» aspetta le impostazioni salvate** — l'⚠️ che E3b lasciava alla fase che tocca di nuovo la pagina (E3b, «Dopo la
     revisione», punto 5): il form delle impostazioni dice alla pagina quando qualcuno ci scrive, e finché non salva «Pubblica» è spento,
     con una riga che dice perché; il salvataggio, o il cambio di scheda, che ridisegna le impostazioni dalla riga, lo riaccende.
  6. **I test**: `EventsPublicTests` (integrazione, 4, VID 761033–761036, scali `XEC1`/`XEC2`, slug `evt-test-e4-…`); `EventsStateTests`
     (+1); `screens/cards.test.ts` (vitest, 6) e `schemas.test.ts` (+3); la smoke `web/e2e/events-public.spec.ts` (8: le schede, i filtri
     dall'indirizzo, la pagina con orari, scali, rotte e descrizione, l'annullato, il 404, lo staff, il blocco in una pagina); il giro
     `web/e2e/full/events-public.spec.ts` (il «fatta quando») e un terzo test in `events-staff.spec.ts` («Pubblica» che aspetta).
     `EventsTestRows` toglie anche le rotte.
- **⚠️ «Chi è online sugli scali» non c'è** (punto 2): **classificato prima di scrivere** (`CLAUDE.md` §5) — il blocco `networkStats` conta
  solo l'area della divisione e le sue proprietà non dicono scali; la chiave della cache di `IvaoAirspace` non distingue due insiemi di
  soli aeroporti con lo stesso numero; il modulo non può chiamare `IIvaoApiClient` (`EventsArchitectureTests`); la `LiveStatusStrip` fa una
  domanda fissa. Ogni strada passa dal nucleo, quindi **resta fuori da E4**. Nota nuova **«Proposta»**
  `decisions/2026-10-06-chi-e-online-sugli-scali-di-un-evento.md`, con la domanda a Carmine sulla #223: una fase del nucleo **E4b**
  (`networkStats` con gli scali chiesti da una schermata, come `from`/`to` del calendario; la chiave della cache che li nomina; la striscia
  con gli scali facoltativi), e la pagina che la monta nella prima fase del modulo dopo — oppure fuori da M4.
- **Scelte e scostamenti** (le prime cinque sono comportamento che il design non dice: nota nuova **«Proposta»**
  `decisions/2026-10-06-il-pubblico-degli-eventi.md`, con la domanda a Carmine sulla #223, come le regole di E3b che Carmine ha voluto in
  una nota):
  1. **La pagina allo staff degli eventi in ogni stato**, bozze comprese, e non solo dopo la fine come dice §2.4: una condizione sola; lo
     staff vede la pagina prima di pubblicare («Pubblica» non ha un contrario); chi collabora ci legge la descrizione (E3a, scelta 7).
  2. **Un annullato** nelle schede e nel blocco fino alla fine, con il suo stato; **non** nel calendario sotto le schede (E3b, §8.1).
  3. **Il filtro per scalo** tiene gli eventi che nominano lo scalo; un evento di tutta la divisione non ne nomina nessuno e compare solo
     senza filtro.
  4. **Le rotte**: le note **tradotte** (`remarks_i18n`, in tutte le lingue quando scritte, 500 per lingua; il design dice `remarks`); la
     rotta obbligatoria e non tradotta, 1024 caratteri; **più rotte fra gli stessi due scali** (nessun indice univoco); nessun vincolo che
     un capo sia uno scalo dell'evento; ordine per partenza e arrivo (poi l'ordine di scrittura: «Dopo la revisione», punto 8).
  5. **Eliminare un evento elimina le sue rotte**, con l'audit: il guardiano chiede `EventRoutes.Edit` a chi elimina (EC ed EAC ce l'hanno).
  6. **`/events` legge il blocco** invece di un endpoint suo (punto 4): i tour e il training hanno un endpoint della lista accanto al loro
     blocco; qui il precedente è `/calendar`. Endpoint a mano di E4: **una lettura composta**, la pagina dell'evento (pubblica) —
     accettata da Carmine come scostamento dichiarato dal design §7.2 («Le risposte di Carmine», sotto) —; le rotte sono `MapCrud`.
  7. **Le schede non hanno l'apertura delle prenotazioni** né la pagina gli slot: arrivano con E5 ed E6b. La pagina non ha la mappa delle
     rotte (`RouteMap` c'è nel nucleo, il design non la chiede).
  8. **Il punto 5 di «Fatto»** non era nel perimetro di E4: lo chiedeva l'⚠️ di E3b, piccolo e nel modulo; è una commit a sé.
  9. **Lo snapshot del modello** ha preso con `AddEventRoutes` anche `notified_at` di `cms_award_signals` (E10d), una tabella del nucleo
     mappata ed esclusa dalle migrazioni del modulo: nella migrazione nessun SQL per lei, solo il modello al passo.
- **Trovato, e scritto per chi viene dopo**: ⚠️ `EventsArchitectureTests` ha trovato al primo giro la parola `'event'` in una chiave di
  query (`[...publicKey, 'event', slug]`, ora `'page'`): fra apici il modulo non scrive nessuna chiave seminata del calendario, nemmeno
  dove non è un tipo — come la riga di ricerca di E3b. ⚠️ Gli esempi della galleria non scrivono un ICAO di quattro maiuscole né un tipo
  seminato (`XX01`, `gallery`). ⚠️ `EventSaving.DeleteAsync` è il posto delle righe figlie di ogni area (in `HANDOFF-M4.md`). ⚠️ La copia
  delle parole alla radice va rifatta (`pnpm i18n:sync`) dopo ogni cambio delle parole del modulo, anche dopo l'ultima commit: una era
  rimasta indietro (commit a sé).
- **Al contrario** (6 ottobre 2026): con la pagina che legge l'evento senza `EventState.Seen`, il test della pagina cade sul visitatore
  (`/api/events/public/evt-test-e4-over: OK` invece di 404); il codice rimesso com'era, verde.
- **Verificato, in locale** (6 ottobre 2026, sul branch): `dotnet build` della soluzione senza avvisi, e `dotnet format
  --verify-no-changes` sui tredici file C# toccati; unità **1109/1109** (la prima volta 1108/1109: la chiave `'event'` qui sopra);
  **integrazione intera senza filtro 476/476** prima del merge di E3b (4,9 minuti) e **476/476** dopo (7,8 minuti), `EventsPublicTests` da
  sola 4/4 e **nessuna menzione di `ivao.aero`** nel suo log; `pnpm lint`, `typecheck`, `format:check`, `i18n:check` verdi (il typecheck
  ha trovato al primo giro quattro indici della spec smoke, tipizzati); `pnpm test` **614 in 84 file**; `pnpm gen:api` e `pnpm i18n:sync`
  senza differenze; `pnpm e2e` **171/171** al primo giro (`--workers=2`, dietro il lock dello smoke; la spec nuova da sola 8/8 prima);
  **`pnpm e2e:full` 55/55 al primo giro** (11,4 minuti, il suo worker solo) sul banco `http://127.0.0.1:5124` (`ivaohub_e2e_e4` tolto
  prima), dietro il lock di Mailpit: le due spec nuove e quelle di E2, E3a ed E3b comprese. Un primo lancio non è partito: lo script con
  `$ErrorActionPreference = 'Stop'` ha preso l'avviso di pnpm su stderr per un errore (PowerShell 5.1) e si è fermato prima del publish,
  senza nessuna spec. Le regole di `core-guard` rifatte in PowerShell dalla base di merge (`78df526`): **PASS** — nessun file del
  maintainer; tre del nucleo, i tre test condivisi (`uiKit.test.ts`, `DataBlockEndToEndTests.cs`, `ErasureTests.cs`); quattro note nuove
  (le tre di E4 e quella di E3b).
- **Non verificato**: la CI (la dice la PR); la migrazione su un'installazione vera già avviata (la CI applica la catena su una MariaDB
  11.4.10 vera); una pagina con il banner e le immagini della descrizione nel browser (il banco non ha file degli eventi); il blocco
  `events.eventList` messo dall'editor su una pagina del banco (lo provano la smoke, con una pagina finta, e l'integrazione); il calendario
  di `/events` nel browser vero (lo prova la smoke con le risposte finte); `pnpm e2e:full` con la mappa di base, che non c'è in nessun
  worktree.
- **La CI della prima spinta** (`ff8ff9f`): verde, `build-test` (25,2 minuti) e `core-guard`.
- **Dopo la revisione** ([i rilievi del revisore sulla #223][r223], «approvable on the code», in attesa delle risposte di Carmine; la
  #221 unita nel frattempo, `168fa25`, e la #223 mostra solo E4), 6 ottobre 2026:
  1. **Le due note «Proposta»** (punto 1) aspettano Carmine, e con loro **la seconda lettura scritta a mano**,
     `GET /api/events/public/{slug}` (punto 2; scelta 6 qui sopra): il revisore chiede a Carmine di accettarla per il conto di §16.6,
     come la lettura dei preset sulla #214. Con la sua risposta entra nella nota `il-pubblico-degli-eventi`, con il link.
  2. **`search.kinds.events`** (punto 3): la parola del tipo `events` nella ricerca la porta la #222 del nucleo, che fa chiedere a
     `manifest.test.ts` le due righe. Come chiede il revisore, niente qui: quando la #222 è unita, il merge di `main` su questo branch le
     tiene (il conflitto atteso è nei due `events.json` del modulo e nelle loro copie alla radice).
  3. **Una rotta da uno scalo a sé stesso** (punto 4) è **rifiutata**: una regola del validatore sull'arrivo, che confronta i due capi
     senza spazi intorno e senza distinguere maiuscole e minuscole, con la chiave sua `events:errors.routeToItself` (le parole nelle due
     lingue), e la riga nel test delle rotte (`XEC1` → `xec1`). Nella nota `il-pubblico-degli-eventi`, punto 4.
  4. **`/events` si ferma a 50** (punto 5): il commento di `EVERY_CARD` in `screens/public.tsx` diceva «tutti gli eventi in arrivo», ma il
     server dà a una lista al più `PublicEvents.MaxItems` (50), i più vicini, e i filtri e il calendario lavorano su quelli. Corretti il
     commento e **l'aiuto di `limit` del blocco**, che diceva lo stesso a chi compone una pagina (ora «i cinquanta più vicini»); che cosa
     vedrebbe una divisione con più di cinquanta eventi annunciati insieme è in `HANDOFF-M4.md`.

  Nello stesso giro, **quello che dalberone ha visto sul banco di prova** (l'hub pubblicato di `ff8ff9f`, con sei eventi e le rotte del
  FOD), portato dalla sessione che coordina:
  5. **Il form dell'evento offre ogni tipo del calendario**, anche Training, Esame, Tour, Riunione e Scadenza. **Classificato prima di
     scrivere** (`CLAUDE.md` §5): nessun dato distingue i tipi degli eventi — i tipi del calendario hanno chiave, etichetta, colore e ordine;
     una riga di `kindPresets` oggi non dice «è un evento», e un tipo senza riga si sceglie lo stesso —, e le note unite (E1 §1,
     `i-tipi-di-evento` §4) dicono che il form sceglie fra tutti i tipi del bootstrap. Quindi **nessun codice**: nota nuova **«Proposta»**
     `decisions/2026-10-06-i-tipi-che-un-evento-sceglie.md`, con la terza domanda a Carmine sulla #223 — la raccomandazione: i tipi degli
     eventi sono quelli con una riga di `kindPresets`, e tutti quando non ce n'è nessuna (un fork nuovo non resta con la scelta vuota).
  6. **La riga «solo lo staff»** elencava i tre motivi insieme. Ora dice quello vero, e **lo dice il server**: `EventState.Unseen` (bozza,
     non ancora visibile, concluso), al posto del booleano `seen` del DTO, `unseen`, nullo per chi l'evento lo vede; le parole sono tre,
     `events:public.staffOnly.{Draft|NotSeenYet|Over}`. Dallo stato soltanto il browser non poteva dirlo: un annullato è annullato
     qualunque siano le sue date, visibile o no. `EventsStateTests` tiene `Unseen` alla stessa risposta di `IsSeen` sulla griglia, e
     `EventsPublicTests` legge il motivo della bozza, del programmato, del concluso e di un programmato annullato.
  7. **I nomi degli scali** nelle schede e nel filtro di `/events`, come sulla pagina («LIRF · Roma Fiumicino»): le schede del blocco
     portano gli scali come `{ icao, name }` (`PublicEventCardDto.Airports`, una domanda sola a `IAirportDirectory` per tutte le schede),
     `AirportName` è passato dalla pagina a `EventCards.tsx` e serve a tutte e due, il filtro mostra codice e nome e l'indirizzo tiene il
     codice. Senza un nome conosciuto, il codice solo.
  8. **L'ordine delle rotte**: per partenza, il ritorno LIMC→LIRF veniva prima dell'andata LIRF→LIMC. **Scelto l'ordine in cui il FOD le
     scrive** (l'`Id`), sulla pagina e come ordine di partenza della scheda del back office, dove le colonne degli scali si ordinano
     ancora a mano: è l'ordine che chi scrive ha in mente, e non chiede una colonna nuova né una regola su quali scali vengono prima.
     L'altra strada, l'ordine degli scali dell'evento, non sa dove mettere una rotta con un capo fuori dall'evento né quelle di un evento
     di tutta la divisione. Nella nota `il-pubblico-degli-eventi`, punto 4; il test della pagina scrive l'andata dal secondo scalo, che
     un ordine dei codici metterebbe dopo.
  - **Al contrario** (6 ottobre 2026): con le rotte della pagina rimesse in ordine di partenza, il test della pagina cade (`[2, 1]` invece
    di `[1, 2]`); il codice rimesso com'era, ricompilato.
  - **Verificato di nuovo** (6 ottobre 2026, sul codice di tutti e otto i punti): `dotnet build` della soluzione senza avvisi e `dotnet
    format --verify-no-changes` sui file C# toccati; unità **1110/1110**; **integrazione intera senza filtro 476/476** (5,7 minuti; prima
    dei punti 5–8, con i soli 4 e 5, 476/476 in 7,2 minuti), `EventsPublicTests` da sola 4/4; `pnpm gen:api` (la forma nuova del DTO:
    `unseen`, `EventUnseen`) e `pnpm i18n:sync` rifatti; `pnpm lint`, `typecheck`, `format:check`, `i18n:check` verdi; `pnpm test` **615
    in 84 file**; `pnpm e2e` **171/171** al primo giro (`--workers=2`, dietro il lock dello smoke); **`pnpm e2e:full e2e/full/events-` 6/6** al
    primo giro — le sei prove degli eventi soltanto, non il giro intero — sul banco `http://127.0.0.1:5124` ricreato (`ivaohub_e2e_e4`
    tolto prima), dietro il lock di Mailpit. Una commit per punto (4, 5, 6, 7, 8); quelle dei punti 6, 7 e 8 toccano gli stessi file,
    divise per blocchi del diff, e **non sono state compilate una per una**: l'ultima è il codice provato.
- **La CI della seconda spinta** (`94ca28b`): verde, `build-test` (25 minuti e 42 secondi) e `core-guard`.
- **Le risposte di Carmine** ([sulla #223][ok223], 6 ottobre 2026, autore `SkyMistery`, pubblicata dal master su sua istruzione): **sì a
  tutte e quattro** — le cinque letture del pubblico come sono scritte; «chi è online sugli scali» è la fase del nucleo **E4b**, in una PR
  sua con la sua nota, non urgente, che può venire dopo E5 e che la prima fase del modulo dopo di lei monta (non è di E4: la sessione che
  coordina la prepara da `main`); la seconda lettura scritta a mano **accettata**, uno scostamento dichiarato dal design §7.2, contato per
  il piano §16.6; i tipi di un evento come raccomandato. Le tre note sono «decise», con il link. Carmine lasciava scegliere dove fare i
  tipi, su questa PR o nella fase dopo: **qui**, perché E5 parta pulita, e la #223 lo dice.
- **Dopo le risposte**, 6 ottobre 2026:
  1. **`main` unito** (`90c0937`): la #222 (la parola degli eventi nella ricerca, `search.kinds.events`, tenuta nelle due lingue del
     modulo e nelle copie alla radice), la #218 e la #220; nessun conflitto.
  2. **I tipi degli eventi** (nota `i-tipi-che-un-evento-sceglie`, §5): il form offre i tipi del calendario con una riga di
     `kindPresets`, tutti finché non ce n'è nessuna, e il tipo dell'evento stesso se ha perso la riga (`eventKinds` in `schemas.ts`); il
     server rifiuta gli altri su un evento nuovo o al cambio di tipo, con `events:errors.kindNotOfEvents` (`EventSaving.PrepareAsync`,
     accanto al controllo del calendario e come lui solo quando il tipo si sceglie); gli aiuti di `kindPresets` e del campo «Tipo di
     evento» dicono la regola. Test: `EventsStaffTests.AnEventChoosesAKindOfTheEventsAndAnyKindWhileTheSettingsListNone` (integrazione),
     `eventForm.test.ts` (+1), e nella spec `events-staff` il form che offre RFO, che ha la riga, e non l'Esame; la bozza da eliminare di
     quella spec ora è un RFO, perché in quel test l'RFE non ha la riga e il form non lo offrirebbe più.
  3. **Al contrario**: con la regola spenta (`Count: > 99` invece di `> 0`), il test dei tipi cade — l'evento `exam` è creato invece di
     essere rifiutato —; rimessa e ricompilato.
  4. ⚠️ **Docker Desktop si era fermato**: al primo giro le tre classi degli eventi sono cadute tutte in 10 secondi
     (`DockerUnavailableException`, nessun test eseguito davvero); riavviato Docker Desktop, 15/15. Nessun test cambiato per questo.
  5. **Verificato di nuovo** (sul codice con `main` e i tipi): `dotnet build` della soluzione senza avvisi e `dotnet format
     --verify-no-changes` sui due file C# toccati; unità **1112/1112**; **integrazione intera senza filtro 481/481** (5,7 minuti), le tre
     classi degli eventi da sole 15/15; `pnpm i18n:sync` rifatto e `pnpm gen:api` senza differenze; `pnpm lint`, `typecheck`,
     `format:check`, `i18n:check` verdi; `pnpm test` **624 in 85 file**; `pnpm e2e` **171/171** al primo giro (`--workers=2`, dietro il
     lock dello smoke); **`pnpm e2e:full` 55/55 al primo giro** (11,2 minuti, il giro intero) sul banco `http://127.0.0.1:5124` ricreato
     (`ivaohub_e2e_e4` tolto prima), dietro il lock di Mailpit; le regole di `core-guard` in PowerShell dalla base di merge `584eb72`:
     **PASS** (nessun file del maintainer; del nucleo i tre test condivisi; quattro note nuove).

[r223]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/223#issuecomment-6014660539
[ok223]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/223#issuecomment-6017107039

### E4b — Nucleo: chi è online sugli scali

Design §7.1, §9.1; nota `2026-10-06-chi-e-online-sugli-scali-di-un-evento` (E4, #223), la cui (b) **Carmine ha scelto** il 6 ottobre
2026 ([punto 2 sulla #223][a223]): una fase piccola del nucleo, nella sua PR con la sua nota, montata dalla prima fase del modulo dopo;
«non urgente, può seguire E5». Branch `m4/e4b-online-at-airports`. **PR del nucleo**, senza coda, con la sua nota (caso b).

1. **`NetworkStatsProvider`** prende gli scali che una schermata chiede (`airports`, un elenco di ICAO), fuori dallo schema zod come
   `from` e `to` del calendario: con gli scali lo spazio è il loro — controllori la cui stazione è uno di loro, piloti il cui piano di
   volo parte da uno di loro o ci arriva, le due regole di `IvaoWhazzup` su un altro spazio.
2. **`IvaoAirspace`** con una `CacheKey` che nomina gli scali quando non ci sono centri; ⚠️ da misurare che un whazzup per insieme di
   scali al minuto regga (oggi uno per la divisione), con la data nella nota.
3. **`LiveStatusStrip`** con gli scali facoltativi e la parola del titolo per quel caso, nelle due lingue.
4. **Non in E4b**: la pagina dell'evento che monta la striscia, che fa la prima fase del modulo dopo il merge.

**Test**: il provider con gli scali sulle fixture (nessuna chiamata a IVAO); due insiemi con chiavi diverse; la risposta della divisione
invariata; la striscia con e senza scali (vitest). Nessuna migrazione.
**Fatta quando**: una schermata chiede gli scali e il blocco li conta; la striscia della divisione chiede e risponde come prima.

**Com'è andata** (6 ottobre 2026, branch `m4/e4b-online-at-airports`, PR #226, del nucleo senza coda, da `main` a `584eb72`):

- **Fatto** (nota nuova `2026-10-06-chi-e-online-sugli-scali-nel-nucleo`, scelta tecnica, nessuna domanda nuova):
  - **`NetworkStatsProvider`** (`src/IvaoHub.Core/Content/CoreDataBlockProviders.cs`) legge `airports` con `BlockProps.ReadTexts`
    (nuovo, `Content/DataBlocks.cs`): con l'elenco lo spazio è `IvaoAirspace.OfAirports`, senza è quello della divisione come prima;
    **un elenco senza nessuno scalo non conta nessuno, mai la divisione**; al più `DataBlockScope.MaxItems` (50) scali. Le cifre
    `divisionAtc` e `divisionPilots` contano lo spazio chiesto, nessuna cifra nuova;
  - **`IvaoAirspace`** (`Core/Ivao/IvaoNetworkStatus.cs`): `OfAirports` (ripuliti, maiuscoli, una volta, al più 4 caratteri come
    `ref_ivao_airports.icao`, nessun centro) e la `CacheKey` che **senza centri nomina gli scali** (`0/2/LIRA,LIRF`); con i centri la
    chiave di prima, quella della divisione;
  - **un whazzup al minuto per tutti** (`IvaoApiClient.GetNetworkStatusAsync`, `IvaoWhazzup.cs`): la lettura `IvaoNetworkPicture`
    (totali, controllori con nominativo, stazione e frequenza, le due estremità dei piani di volo; nessun VID, nome o traccia) sotto
    una chiave sola per un minuto, il fallimento compreso; ogni spazio si conta una volta per lettura, con la sua `CacheKey`, e la
    risposta se ne va con lei. `IvaoWhazzup.Read(root)` dà la lettura e `Count` è la regola «in area», per il client vero e per
    quello delle fixture. `IIvaoApiClient` non cambia;
  - **`LiveStatusStrip`**: `airports?: readonly string[]`, la domanda con gli scali e il titolo `liveStatus.airportsTitle` («Su questi
    scali adesso», «At these airports now»); senza, la domanda e il titolo di prima. Una riga in `docs/UI-GUIDELINES.md`;
  - **i test**: `tests/IvaoHub.UnitTests/LiveStatusAirportsTests.cs` (unità, 5: due insiemi mai con la stessa chiave, la chiave della
    divisione com'era, che cosa tiene `OfAirports`, uno spazio di scali conta solo loro, **una lettura sola per la divisione, due
    insiemi e venti inventati**); `tests/IvaoHub.IntegrationTests/NetworkStatsAirportsTests.cs` (integrazione, 4, anonima come il
    browser, sulla fixture `whazzup.json`: Francoforte contata anche se non è della divisione, `LIRF` senza il centro sopra, un
    elenco vuoto o senza scali non conta nessuno, la divisione invariata dopo una domanda con gli scali);
    `web/src/shared/ui/LiveStatusStrip.airports.test.tsx` (vitest, 4: il titolo, la domanda con gli scali, la domanda della divisione
    parola per parola, l'elenco vuoto). Nessun VID, nessuno slug: nessuna persona nei test.
- ⚠️ **Scostamento dal punto 2** (nota §2 e §4): la chiave nomina gli scali, come chiesto, ma **il whazzup è uno al minuto per tutti, non
  uno per insieme**. Misurato il 6 ottobre 2026 alle 16:00 e alle 16:18 UTC (nota §2): 0,77–0,79 MB, 75–513 ms, dalla cache di
  Cloudflare; per gli eventi di un giorno uno per insieme reggerebbe, ma l'insieme lo sceglie chiunque chieda all'endpoint anonimo, e
  ogni insieme inventato sarebbe uno scaricamento intero. Con la lettura comune: circa 75 KiB tenuti per un minuto, 0,05 ms per
  contare uno spazio, mille insiemi inventati in 24 ms e circa 246 KiB invece di circa 770 MB.
- **Le prove al contrario**, con il codice del nucleo di `main` rimesso al posto del mio (e i miei file rimessi e toccati dopo): dei 4
  test d'integrazione nuovi ne cadono 3 (gli scali ignorati: risponde la divisione, 3 controllori) e passa quello della divisione
  invariata; con la striscia di `main` e le parole nuove cadono 3 dei 4 vitest nuovi e passa quello della domanda della divisione. I 5
  test di unità chiedono `OfAirports` e `IvaoNetworkPicture`, che su `main` non ci sono: non compilano, non li ho provati là.
- **Verificato, in locale** (6 ottobre 2026, una suite alla volta, tutte al primo giro): `dotnet build IvaoHub.sln` 0 avvisi; unità
  **1115/1115** (5 nuovi); **integrazione intera, senza filtro, 480/480** (5,8 minuti); `dotnet format --verify-no-changes` sui nove file
  C# pulito; in `web/` `pnpm lint`, `typecheck` e `format:check` verdi, `i18n:check` (en, it: 7 namespace, 795 chiavi), `pnpm test`
  **617/617** in 85 file, `pnpm gen:api` senza differenze; **lo smoke** `pnpm e2e --workers=2` sulla 4173, dietro il suo lock,
  **163/163** (1,1 minuti, i tre di `live-status.spec.ts` compresi); **`pnpm e2e:full` 53/53** (10,1 minuti) sul banco
  `http://127.0.0.1:5125` con `ivaohub_e2e_e4b` nuovo, dietro il lock di Mailpit: la striscia della divisione su ogni pagina pubblica
  del banco ha chiesto `networkStats` 47 volte, tutte 200, dalla fixture; le regole di `core-guard` rifatte in PowerShell sul branch
  contro la sua base con `main` (`584eb72`): nessun file del maintainer, dodici file del nucleo con la nota nuova, PASS.
- **Il merge di `main`** (chiesto dalla sessione che coordina, 6 ottobre 2026): unita la #223 (E4) alle 17:03 UTC, dopo l'apertura di
  questa PR, la PR era in conflitto con `main` su `HANDOFF-M4.md`, dove tutte e due le fasi avevano scritto in cima, e la sua CI non
  poteva finire. `origin/main` (`77a2031`, con E4 e la #225, la `0.6.5`) è entrato con un merge (`b6fcd7c`), mai un rebase. **Un
  conflitto solo**, `HANDOFF-M4.md`: l'intestazione di E4b con E4, la #222 e la #225 fra le unite e il prossimo passo di E4 aggiornato;
  «Che cosa ha lasciato E4b» in cima e quello di E4 sotto, intero. `10` si è unito da solo (la «Com'è andata» di E4, poi E4b, poi E5).
  La nota dice ora che quella di E4 è su `main`, «decisa». Poi di nuovo: `dotnet build` 0 avvisi; unità **1117/1117** (le 2 di E4 in
  più); `NetworkStatsAirportsTests` con `DataBlockEndToEndTests` **10/10** (il conteggio dei blocchi è quello di E4); `pnpm lint`,
  `typecheck` e `format:check` verdi, `i18n:check` (807 chiavi), `pnpm test` **629/629**, `pnpm gen:api` senza differenze; `core-guard`
  contro la nuova base (`77a2031`): gli stessi dodici file del nucleo e la nota, PASS. **Non rifatti dopo il merge**: l'integrazione
  intera, lo smoke ed `e2e:full` — il merge ha portato il codice di E4 e della #225 e nessun file di questa fase è cambiato; l'integrazione
  intera la rifà la CI.
- **Dopo la revisione** ([rilievi del revisore sulla #226][r226], «the design is sound»; il punto 1, il merge di `main`, è sopra):
  - **punto 2, le risposte tenute senza tetto**: `IvaoNetworkPicture` tiene le risposte di al più `MaxKeptAnswers` (16) spazi — la
    divisione e gli eventi di un giorno, con margine — e conta ogni volta tutti gli altri (un ventesimo di millisecondo), così chi
    inventa insiemi di scali sull'endpoint anonimo non fa crescere quello che una lettura tiene; il tetto si controlla prima di
    aggiungere, e richieste nello stesso istante possono superarlo al più di quante sono. Test di unità
    `AReadingKeepsTheAnswersOfAFewAirspacesAndCountsTheRestEveryTime`: dieci volte più insiemi del tetto, i primi tenuti (la stessa
    risposta), gli altri contati ogni volta (una risposta nuova, giusta);
  - **punto 3, il limite degli scali prima della pulizia**: `IvaoAirspace.OfAirports(scali, limite)` ripulisce, toglie i doppi e poi
    prende al più il limite, nell'ordine chiesto; il provider gli passa `DataBlockScope.MaxItems`. Test: di unità
    `TheCeilingOfTheAirportsIsCountedAfterTheCleaning` (cinquanta voci non valide o lo stesso scalo ripetuto non spingono fuori uno vero;
    oltre il limite restano i primi chiesti) e d'integrazione `EntriesThatAreNoAirportDoNotPushOneThatIsPastTheCeiling` (anonimo, come il
    browser: cinquanta voci non valide davanti a `EDDF`, e `EDDF` è contato);
  - **punto 4, solo la lunghezza**: uno scalo è da una a quattro **lettere o cifre** (`char.IsAsciiLetterOrDigit`), così la virgola che
    separa la chiave non può farne due insiemi uguali. Test di unità `ACommaNeverMakesTwoSetsOneKey` (`{"A,B","C"}` e `{"A","B,C"}`) e
    `OnlyCodesAnAirportCanHaveAreKept` con un trattino, uno spazio e una lettera accentata;
  - **punto 5, per Carmine**: la nota non diceva più «nessuna domanda» senza nominarle: ora dice le due cose che il revisore gli porta,
    lo scostamento (una lettura al minuto per tutti, tenuta in memoria) e le parole del titolo.
  - **Le prove al contrario**, con il comportamento di prima rimesso per un momento (il limite prima della pulizia, solo la lunghezza,
    nessun tetto) e poi tolto: cadono i 4 test di unità dei punti 2–4 e il test d'integrazione nuovo, passano gli altri 4 e 4.
  - **Verificato, in locale** (6 ottobre 2026, al primo giro): `dotnet build` 0 avvisi; unità **1120/1120** (le 3 nuove);
    **integrazione intera, senza filtro, 486/486** (5,6 minuti: le 480 di prima, le 5 di E4 e la nuova); `dotnet format
    --verify-no-changes` sui sei file C# pulito; in `web/` (nessun file cambiato) `pnpm lint`,
    `typecheck`, `format:check` verdi, `i18n:check` (807 chiavi), `pnpm test` **629/629** in 86 file.
- **Non verificato**: la CI (la dice la PR); il whazzup di una sera di punta (circa 4 MB in proporzione, non misurato: un martedì
  pomeriggio); i limiti di chiamate di IVAO (il design §9.1 li lascia a una misura, e questa fase non fa più chiamate di prima); la
  striscia con gli scali su una pagina vera, nel browser: non la monta ancora niente, la monta la fase del modulo (nota §6);
  `tiles/basemap.pmtiles` non c'è su questa macchina, e il giro intero è andato senza la mappa di base, come un'installazione che non ce
  l'ha.

[a223]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/223#issuecomment-6017107039
[r226]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/226#issuecomment-6021367518

### E5 — Gli slot pubblici e l'esportazione

Design §1.5, §3.1, §7.4; note `gli-slot-e-le-prenotazioni`, `i-tre-blocchi…` (l'esportazione in M4a, mai di una bozza). Branch
`m4/e5-public-slots`.

1. **`evt_slots` intera** (migrazione), per pubblici e privati: `kind`, `event_airport_icao`, `is_arrival`, `callsign`,
   `flight_number`, `aircraft_types` (JSON), `departure_icao`, `arrival_icao`, `off_block_utc`, `on_block_utc`, `stand`,
   `rotation_code`, `rotation_leg`, `generated`, `row_version`; univoco `(event_id, callsign, off_block_utc)`. Area
   `EventBookings`, maschera e scope dall'evento.
2. **Incolla e carica** (`EventBookings.Edit`): testo separato da tabulazioni o CSV, con l'intestazione del design §3.1; tutto o
   niente, i rifiuti per riga con `Refusals` (`rows[12].aircraft_types`); i tipi di aereo con `IAircraftTypeDirectory.UnknownAsync`;
   il verso dedotto dagli ICAO; **le catene** (ordine, aeroporto che coincide, uno scalo dell'evento ogni due tratte,
   `bookingGapMinutes` fra una tratta e l'altra); aggiunge, o sostituisce i pubblici liberi. Una transazione, un endpoint.
3. **Lista e form generati** per le correzioni; «elimina i liberi». La lista pubblica degli slot sulla pagina dell'evento, in sola
   lettura (libero o preso, rotazioni raggruppate); «Prenota» arriva in E6b.
4. **L'esportazione** `GET /api/events/{slug}/bookings/export`, con l'audience **`events.bookings`** (`TokenAudienceDescriptor` con
   `EventBookings.View`): i campi del design §7.4, orari UTC; un evento in bozza non si esporta.

**Test**: unit: il lettore (tabulazioni, CSV con le virgolette, righe vuote), le catene caso per caso, il verso. Integrazione: tutto o
niente con i rifiuti per riga; l'esportazione con il token `events.bookings`, senza token, con un'altra audience; una bozza non
esportata. E2e: il personaggio dell'ED incolla una tabella con una rotazione e la vede sulla pagina.
**Fatta quando**: una tabella incollata crea gli slot con le rotazioni, e l'esportazione li legge con un token personale.

**Com'è andata** (6 ottobre 2026, branch `m4/e5-public-slots`, PR #228, nato **in coda dopo la #223** di E4: dal suo branch a `94ca28b`, e
unito alla sua ultima spinta `3224a9f` — le risposte di Carmine, `main` con la #222, i tipi degli eventi — prima di scrivere il resto del
codice; la #223 è unita, `77a2031`, prima che la #228 si aprisse; una migrazione additiva, `AddEventSlots`):

- **Fatto**:
  1. **`evt_slots` intera** (punto 1; design §1.5): `EventSlot` (`src/IvaoHub.Modules.Events/EventSlot.cs`), per i pubblici e i privati, con
     tutte le colonne del piano e quelle del nucleo (maschera, audit, `row_version`); `aircraft_types` è una colonna `json` con il nome
     del design (come `body_json` dell'evento lo porta nel nome, questa no); univoco `(event_id, callsign, off_block_utc)`; la chiave verso
     l'evento a cascata. Riga `IEventChild` nell'area **`EventBookings`** (`[PermissionArea]`, `[Audited]`, lo scope dell'evento).
  2. **Incolla e carica** (punto 2; §3.1): un endpoint, `POST /api/events/events/{id}/slots/load` (`EventBookings.Edit` sulla riga
     dell'evento, all'unico handler), con il testo e il modo. Il lettore (`Staff/SlotSheet.cs`) separa per tabulazioni, punto e virgola o
     virgole secondo l'intestazione, tiene le virgolette, conta le righe come la tabella, salta quelle vuote; una riga diventa uno slot
     (`SlotDraft.Read`) o un rifiuto per cella; poi, per tutta la tabella insieme, gli aeroporti (`IAirportDirectory.FindAsync`) e i tipi
     (`IAircraftTypeDirectory.UnknownAsync`) del nucleo, il verso (`SlotDirection`), callsign e off block una volta nell'evento, le
     rotazioni (`SlotChains`, con `bookingGapMinutes` delle impostazioni e gli slot salvati che restano). Tutto o niente, con
     `Refusals` sotto `rows[N].colonna`; una transazione: via i pubblici liberi se si sostituisce, dentro quelli della tabella.
  3. **Lista e form generati** (punto 3): `/api/events/slots` (`MapCrud`, `EventBookings.View`/`.Edit`, `filter[eventId]`, l'evento
     adottato in `BeforeAuthorize`), e `SlotSaving` nel `BeforeSave`: il form di uno slot tiene le regole del caricamento. **«Elimina i
     liberi»**: `POST /api/events/events/{id}/slots/delete-free`. Nella pagina dell'evento del back office la scheda **«Slot»**
     (`screens/slots.tsx`) con «Incolla o carica», «Nuovo slot», «Elimina i liberi» e «Modifica»; la pagina del caricamento con
     l'intestazione da copiare, il file CSV letto nella casella e i rifiuti elencati per riga e colonna (`screens/slotList.ts`,
     `sheetProblems`). **La pagina pubblica** (`/events/{slug}`) elenca gli slot pubblici, in sola lettura, nella lettura che c'è già
     (`PublicEventDto.Slots`): libero o preso, mai chi, le rotazioni raggruppate, gli orari in UTC con il giorno detto una volta.
  4. **L'esportazione** (punto 4; §7.4): `GET /api/events/{slug}/bookings/export` (`Export/BookingsExport.cs`), con l'`audience`
     **`events.bookings`** dichiarata dal modulo (`EventsModule.TokenAudiences`, `EventBookings.View`) e il permesso chiesto anche sulla riga
     dell'evento; un array con i nomi del Gate Manager e gli orari UTC; una bozza no (409 `draft`).
  5. **Le regole che crescono** con gli slot: in `EventSaving` l'interruttore degli slot pubblici non si spegne sotto gli slot, e
     eliminare un evento porta via i suoi slot; in `EventAirportEndpoints` uno scalo con slot non si elimina né cambia codice.
  6. **I test**: `EventsSlotsTests` (unità, 29), `EventsSlotsTests` (integrazione, 4, VID 761012–761014, scali `XED1`–`XED4`, tipi
     `XE5A`/`XE5B`, slug `evt-test-e5-…`), `screens/slotList.test.ts` (vitest, 4), un test nuovo nella smoke `web/e2e/events-public.spec.ts`,
     il giro `web/e2e/full/events-slots.spec.ts` (il «fatta quando»: il personaggio dell'ED incolla una tabella con una rotazione, legge il
     rifiuto di una riga, la carica corretta, e un visitatore la vede sulla pagina). `EventsTestRows` toglie anche gli slot; `ErasureTests`
     ha le due righe di `evt_slots` (nota `2026-10-06-le-colonne-degli-slot-in-erasuretests`).
- **Scelte e scostamenti** (comportamento che il design non dice: nota nuova
  `decisions/2026-10-06-il-foglio-degli-slot-e-l-esportazione.md`, «Proposta» con la domanda a Carmine sulla #228, poi **decisa** —
  sotto, «Le risposte di Carmine»; il dettaglio è lì):
  1. **Il foglio lo legge il server**, non il browser come le leg dei tour: il design dice che arriva come testo e scrive i rifiuti con il
     nome della colonna.
  2. **La tabella**: i nomi del design in qualunque ordine; il punto e virgola accanto alle tabulazioni e alle virgole; le righe contate
     come la tabella; al più mille; **gli orari solo `2026-10-17 14:30` in UTC**.
  3. **Il verso fra due scali dell'evento** è la partenza; **uno slot sempre su uno scalo dell'evento**, e così «ogni due tratte uno scalo»
     viene da sé.
  4. **Le rotazioni**: i posti dagli orari quando nessuno è scritto; il rifiuto sempre sulla tratta che si scrive; il form di uno slot con le
     stesse regole, **anche per uno slot nuovo** («Nuovo slot»: il design dice il form «per le correzioni»).
  5. **«Sostituisci»** toglie i pubblici liberi; **«Elimina i liberi»** ogni slot libero, privati compresi.
  6. **Le regole che crescono**, sopra (punto 5 di «Fatto»); la finestra dell'evento è venuta con le risposte di Carmine (sotto, «Dopo la
     revisione e le risposte», punto 1).
  7. **L'esportazione**: un array, i nomi del Gate Manager, nell'ordine dell'orario allo scalo dell'evento, una bozza 409 con
     `code: "draft"` invece di 404, un evento pubblicato in ogni stato; un privato con il suo scalo e il suo orario.
  8. **La lista pubblica nella lettura della pagina**, senza un endpoint suo.
  9. **La scheda «Slot»** c'è su un evento con slot (pubblici o privati) e scali suoi, a chi legge le prenotazioni; un privato non ha
     «Modifica» (`events:errors.slotNotPublic` sul server).
  10. **Gli endpoint scritti a mano di E5** sono tre verbi che il design nomina (§7.2): caricare, eliminare i liberi, esportare; gli slot uno
      per uno sono `MapCrud`. Nessuna lettura nuova.
- **Trovato, e scritto per chi viene dopo**: ⚠️ in FluentValidation un `.When` alla fine di una catena vale per tutta la catena: la regola
  del formato del callsign avrebbe spento «obbligatorio» (trovato rileggendo, prima dei test; ora sta in un `RuleFor` suo, e il test manda
  un callsign vuoto). ⚠️ `ArchitectureTests.AModuleKeyIsAskedWithItsNamespaceOnTheServer` cade finché una chiave `events:…` che il server
  scrive non è nella copia delle parole alla radice: le parole prima, poi `pnpm i18n:sync`. ⚠️ E4 si è mosso a metà fase: la modifica
  non ancora committata di `EventSaving.cs`, che E4 toccava anche lui, è stata messa da parte come patch e rimessa dopo il merge (un
  conflitto nel solo commento in testa).
- **Al contrario** (6 ottobre 2026): senza il rifiuto di una bozza, il test dell'esportazione cade (`Expected: Conflict`, `Actual: OK`);
  senza i rifiuti delle catene, quello del caricamento (`rows[7].departure_icao` non c'è). Il codice rimesso com'era — con la `using` di
  `IvaoHub.Core.Division`, che senza il primo controllo IDE0005 rifiuta — e ricompilato: la classe di nuovo 4/4.
- **Verificato, in locale** (6 ottobre 2026, sul branch con E4 dentro, `3224a9f`): `dotnet build` della soluzione senza avvisi, e `dotnet
  format --verify-no-changes` sui quindici file C# toccati; unità **1141/1141**; **integrazione intera senza filtro 485/485** (6,9 minuti),
  `EventsSlotsTests` da sola 4/4 al primo giro, e le classi degli eventi con `ErasureTests` e `PersonalTokenTests` 31/31; `pnpm lint`,
  `typecheck`, `format:check`, `i18n:check` verdi; `pnpm test` **628 in 86 file**; `pnpm gen:api` e `pnpm i18n:sync` senza differenze;
  `pnpm e2e` **172/172** al primo giro (`--workers=2`, dietro il lock dello smoke; la spec della pagina pubblica da sola 9/9 prima);
  **`pnpm e2e:full` 56/56 al primo giro** (10,9 minuti, il suo worker solo) sul banco `http://127.0.0.1:5126` (`ivaohub_e2e_e5` ricreato
  prima), dietro il lock di Mailpit, e la spec nuova da sola 1/1 prima. Le regole di `core-guard` rifatte in PowerShell dalla base di merge
  (`3224a9f`): **PASS** — nessun file del maintainer; un file del nucleo, `ErasureTests.cs`; due note nuove.
- **Non verificato**: la CI (la dice la PR), che prova il merge con `main` dopo la #225 (`git merge-tree`: nessun conflitto); la
  migrazione su un'installazione vera già avviata (la CI applica la catena su una MariaDB 11.4.10 vera); il Gate Manager vero che legge
  l'esportazione (E9, fuori dal repository); una tabella incollata davvero dagli appunti di un foglio di calcolo (la spec scrive il testo
  nella casella, come lo darebbe un incolla; le tabulazioni le provano i test di unità) e un file CSV scelto dal disco (nessuna spec carica
  un file: lo legge `File.text()` del browser); un CSV in una codifica che non è UTF-8 (`File.text()` legge UTF-8: uno stand con lettere
  accentate salvato in Windows-1252 arriverebbe storpiato); la pagina con centinaia di slot nel browser (la lista è una query sola, ma
  nessuna prova ne disegna 441).
- **La CI della prima spinta** (`da6f772`): verde, `build-test` e `core-guard`.
- **Le risposte di Carmine** ([sulla #228][a228], 6 ottobre 2026, autore `SkyMistery`, pubblicate dal master su sua istruzione), dopo [i
  rilievi del revisore][v228] («approvable on the code», in attesa delle risposte): **sì agli otto punti** della nota, ora **decisa**, e
  **due in più** sulle domande che il revisore gli aveva girato, codice di questa PR: **9**, l'esportazione porta la versione del suo
  contratto; **10**, uno slot cade nella finestra del suo evento, con un margine.
- **Dopo la revisione e le risposte**, 6 ottobre 2026:
  1. **La finestra dell'evento** (Carmine, punto 10): `SlotWindow` in `Staff/SlotRules.cs`. L'orario allo scalo dell'evento — l'off
     block di una partenza, l'on block di un arrivo — sta fra sei ore prima dell'inizio e sei ore dopo la fine; l'orario all'altro
     aeroporto è libero. Fuori, `events:errors.slotOutsideWindow` sulla colonna di quell'orario, nel caricamento (`SlotLoading`) e nel
     form (`SlotSaving`) allo stesso modo; la pagina del caricamento lo dice fra i formati. Il perché delle sei ore è nella nota (§2,
     punto 10). Test: unità (i bordi della finestra, e quale orario conta), integrazione
     `ASlotFallsInsideTheWindowOfItsEventWithSixHoursEachWay`: una partenza tre giorni dopo e un arrivo sette ore dopo la fine, rifiutati
     insieme sulle loro due colonne; un arrivo cinque ore dopo la fine, dopo un volo di undici, caricato; il form che rifiuta una partenza
     del giorno prima.
  2. **La versione del contratto dell'esportazione** (Carmine, punto 9). **Classificata prima di scrivere**, come chiedeva la sessione
     che coordina: il controllo dei tour (`AgentContract.RequireVersionAsync`) sta nel loro modulo, che gli eventi non referenziano e
     che E5 non tocca, e una copia negli eventi sarebbe lo stesso pezzo scritto due volte (`CLAUDE.md` §2). Tre strade a dalberone — la
     copia con un'eccezione di Carmine, il pezzo nel nucleo prima, la domanda a Carmine —: **ha scelto il nucleo**. È la fase **E10g**
     (la **#230**, branch `m4/e10g-contract-version`, da `main` a `e9702b27`, in una sessione sua, con la sua nota), e la #228 sta in
     coda dopo di lei: il branch di E10g è unito a questo a `cc1b46c`. Qui l'esportazione usa il `ContractVersion` del nucleo con i
     suoi valori — l'intestazione `Hub-Bookings-Contract`, la
     versione 1, `code: "bookingsContract"`, il titolo `events:errors.bookingsContract` — dopo il token e prima dell'evento, e il contratto
     per chi scrive il programma è `docs/events-bookings-export.md` (inglese), come `docs/agent-contract.md` dei tour.
  3. **Lo stesso volo ricaricato con «sostituisci»** (revisione, punto 3): il test del caricamento ricarica in `ReplaceFree` il foglio
     corretto del volo `XEA301` — stesso callsign e stesso off block, lo stand cambiato —. Lo slot che va e quello che viene dividono la
     chiave dell'indice univoco nello stesso `SaveChanges`, e la cancellazione arriva prima dell'inserimento: provato.
  4. **409 solo per un'altra scrittura delle stesse righe** (revisione, punto 4): il `catch` dopo `LoadAsync` prende soltanto una chiave
     che l'indice univoco ha già, o il deadlock di due insert della stessa chiave — `MySqlException` con `DuplicateKeyEntry` o
     `LockDeadlock`, cercata nella catena dell'eccezione come fa `InitialisationMarker`, perché EF consegna il deadlock dentro una
     `InvalidOperationException` —; ogni altro errore esce com'è, invece di dire «carica di nuovo» per sempre.
  5. **Il commento dell'esportazione** (revisione, punto 5): 401 senza token o con il cookie, 403 con un token di un'altra `audience`,
     come dicono il test e la nota.
  6. **Due caricamenti dello stesso evento nello stesso momento** (revisione, punto 6) li tiene solo l'indice univoco: ognuno controlla
     le catene con gli slot che legge, quindi insieme possono salvare una catena che nessuno dei due avrebbe accettato da solo. Nessun
     codice: un caricamento alla volta per evento chiederebbe una transazione serializzabile o un blocco esplicito, per due persone sullo
     stesso evento nello stesso secondo. Scritto nell'HANDOFF.
  7. **Il 404 prima del 403** (revisione, punto 7): voluto, ed è detto nel commento dell'esportazione e nella nota (§1, punto 7): è
     l'ordine dei verbi del back office, un token di questa `audience` lo fa solo chi ha `EventBookings.View` da qualche parte, e
     l'indirizzo di un evento pubblicato è comunque sul sito.
  8. **Il verso fissato quando lo slot si scrive** (revisione, punto 8): uno scalo aggiunto dopo lascia uno slot salvato com'era. Scritto
     nell'HANDOFF.
  9. **L'ordine dell'esportazione**, trovato rileggendola per il documento pubblico: la nota e il commento dicevano «per l'orario allo
     scalo dell'evento», la query ordinava per off block, che è quell'orario solo per una partenza. Ora va per l'on block di un arrivo
     (`IsArrival ? OnBlockUtc : OffBlockUtc`); nel test l'arrivo `XEA503` atterra alle 17:30, dopo la partenza `XEA501` delle 17:00, ma è
     decollato alle 16:00, quindi l'ordine degli off block non lo fa passare.
  10. **`main` è arrivato con il branch di E10g** (`e9702b27`: la #227, che vuole gli spec del giro completo con `afterwards(…)` al posto
      del `finally`, e il piano 1.30, #229). `events-slots.spec.ts` ora dice con `afterwards(…)` che cosa rimette a posto, come chiede la
      regola nuova di `CONTRIBUTING.md`; `events-public.spec.ts` ed `events-staff.spec.ts`, di E4 e di prima, restano col `finally`
      (nell'HANDOFF).
  - **Al contrario** (6 ottobre 2026): con il margine della finestra a dieci anni, il test della finestra cade (la tabella con le due righe
    fuori è caricata: `OK: {"added":2,"removed":0}`); con l'ordine di prima (`OffBlockUtc ?? OnBlockUtc`), cade quello dell'esportazione
    (`Expected: "XEA501"`, `Actual: "XEA503"`); senza il filtro della versione sull'esportazione, la richiesta senza intestazione riceve
    il 409 della bozza invece del 400 (`Expected: BadRequest`, `Actual: Conflict`). Il codice rimesso com'era e ricompilato: tutti e tre
    di nuovo verdi. Il test del volo
    ricaricato prova un comportamento che c'era già, e il 409 ristretto non ha un errore del database diverso da provocare in un test:
    nessuna prova al contrario per i punti 3 e 4.
  - **Verificato di nuovo** (7 ottobre 2026, sull'ultimo commit, con E10g e `main` dentro): `dotnet build` della soluzione senza avvisi e
    `dotnet format --verify-no-changes` sui file C# del giro; unità **1169/1169** (`EventsSlotsTests` 36, `ContractVersionTests` 21);
    **integrazione intera senza filtro 486/486** (8,6 minuti), `EventsSlotsTests` 5/5; `pnpm gen:api` (il 400 dell'esportazione) e `pnpm
    i18n:sync` (la parola nuova) rifatti; `pnpm lint`, `typecheck`, `format:check`, `i18n:check` verdi; `pnpm test` **629 in 86 file**;
    `pnpm e2e --workers=2` dietro il lock dello smoke: **171/172** al primo giro — è caduto `closed-suggestion.spec.ts:121`, del nucleo, la
    barra trascinata con `scrollTop` 0, lo stesso di A13d —, poi quello spec da solo `--repeat-each=5` 5/5 e lo smoke intero di nuovo
    **172/172**; **`pnpm e2e:full` 57/57 al primo giro** (11,9 minuti, il suo worker solo) sul banco `http://127.0.0.1:5126`
    (`ivaohub_e2e_e5` ricreato prima), dietro il lock di Mailpit; le regole di `core-guard` in PowerShell dalla base di merge `e9702b2`:
    **PASS** (nessun file del maintainer;
    del nucleo `ContractVersion.cs`, della #230, ed `ErasureTests.cs`; tre note nuove).
- **La CI della seconda spinta** (`d901f43`): verde, `build-test` (24 minuti e 32 secondi) e `core-guard`.
- **Dopo la prova sul banco** (7 ottobre 2026). Dalberone ha guardato E5 sul banco di prova — la build di E5 sulla 5090, un evento su
  LIRF e LIMC, quattro slot incollati con una rotazione, pubblicato — e ha riaperto la #228 per la pagina degli slot, da fare in E5 e
  non in E6b. Il messaggio è arrivato dalla sessione che coordina. Sono comportamenti che il design non dice, scelti da lui come chi tiene
  il modulo: nota nuova **«Proposta»** `decisions/2026-10-07-gli-slot-sulla-pagina-dell-evento.md`, con
  [la domanda a Carmine sulla #228](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/228#issuecomment-6039543785);
  la nota decisa di E5 non si tocca, e la sua lettura 8 cambia (§5 della nota nuova). Fatti come la nota raccomanda:
  1. **Il tipo principale**: il primo di `aircraft_types`, senza migrazione. Il form di uno slot ha due campi, «Tipo principale» e
     «Altri tipi», salvati principale per primo (`SlotValues.MainFirst`), con ogni rifiuto sul suo campo; la pagina del caricamento dice
     che nella cella `A320/A20N` il primo è il principale.
  2. **La colonna del tipo** mostra il principale; gli altri compaiono nel tooltip di Atmosphere al passaggio del mouse, al focus e al
     tocco.
  3. **«Partenze» e «Arrivi»** in due tabelle, rispetto allo scalo dell'evento, per l'orario allo scalo.
  4. **Una sezione per scalo** quando gli slot sono a più d'uno; il volo fra due scali dell'evento resta una partenza del primo.
  5. **Le tratte di una rotazione** stanno ognuna nella sua tabella, segnate da un'icona `Repeat` che lo dice.
  6. **Una riga apre lo slot** in sola lettura, in un dialog di Atmosphere: tutti i tipi, gli orari, lo stand, le tratte della
     rotazione. È dove E6b metterà «Prenota»; nessun endpoint e nessun campo nuovo.
  7. **`aircraft_types` nell'esportazione.** La richiesta diceva che l'esportazione «tiene la lista in ordine», ma non la portava:
     chiesto a dalberone, ha scelto il campo nuovo, un'aggiunta alla versione 1. `docs/events-bookings-export.md` lo dice.
  - ⚠️ **Il tocco, misurato prima di scriverlo.** Il tooltip di Radix si apre solo al passaggio del mouse e al focus. Il bottone che lo
    porta rovescia, al click, quello che si vedeva **quando la pressione è cominciata**. **Al contrario**: con un semplice «al click si
    rovescia» la smoke su un telefono (`hasTouch`, Chromium) cade sul secondo tocco, che lascia il tooltip aperto (`Expected: 0`,
    `Received: 1`); rimesso, la smoke passa.
  - **Verificato di nuovo** (7 ottobre 2026, sull'ultimo commit):
    - `dotnet build` della soluzione senza avvisi; `dotnet format --verify-no-changes` sui file C# del giro;
    - unità **1174/1174**, con `EventsSlotsTests` 41;
    - **integrazione intera senza filtro 486/486** (9,1 minuti), con `EventsSlotsTests` 5/5;
    - `pnpm gen:api` (i due campi del form) e `pnpm i18n:sync` rifatti; `pnpm lint`, `typecheck`, `format:check`, `i18n:check` verdi;
    - `pnpm test` **636 in 87 file**, con `slotList.test.ts` 6 ed `EventSlots.test.tsx` 5;
    - la smoke degli eventi da sola 10/10, poi `pnpm e2e --workers=2` **173/173** al primo giro, dietro il lock dello smoke;
    - **`pnpm e2e:full` 57/57 al primo giro** (11,7 minuti) sul banco `http://127.0.0.1:5126` (`ivaohub_e2e_e5` ricreato prima), dietro
      il lock di Mailpit, preso dopo 80 secondi di attesa per il giro di E6a;
    - le regole di `core-guard` in PowerShell dalla base di merge `e9702b2`: **PASS** (quattro note nuove).
- **Il merge di E10g dopo E4b** (7 ottobre 2026, `ce110ba`). La #226 (E4b) è entrata in `main` mentre la CI di `25d23f5` girava, e la
  #228 è diventata «CONFLICTING»: il branch di E10g che porta andava in conflitto con `main` su `HANDOFF-M4.md`. Come ha chiesto la
  sessione che coordina, nessun merge di `main` da solo: la sessione di E10g ha unito `main` (`7b84a75`) e le risposte di Carmine sulla
  #230, ed E5 ha unito la sua testa `477a0f8` in un merge solo. Il conflitto era il solo `HANDOFF-M4.md`: l'intestazione di E5, e in «Lo
  stato» il paragrafo di E5, poi quello di E10g, poi quello di E4b. Il merge porta, oltre a `main`, solo documenti di E10g, e il codice
  di E4b, verde su `main`; quindi, come ha chiesto la sessione che coordina, solo i controlli che quel codice tocca:
  - `dotnet build` senza avvisi; unità **1182/1182**;
  - `pnpm gen:api` e `pnpm i18n:sync` senza differenze; `pnpm lint`, `typecheck`, `format:check`, `i18n:check` verdi;
  - `pnpm test` **640 in 88 file**; la smoke **173/173** al primo giro;
  - `core-guard` dalla base nuova `7b84a75`: **PASS**.

  L'integrazione intera e il giro completo restano quelli dell'ultimo codice di E5, sopra.
- **La CI della terza spinta** (`ecf88b9`): verde.
- **La seconda lettura e le risposte di Carmine** (7 ottobre 2026). [La seconda lettura del revisore][v228b]: il giro di revisione è fatto
  come chiesto, e i commit dopo il banco sono «approvable on the code» con due correzioni. [Le risposte di Carmine][a228b] (autore
  `SkyMistery`, pubblicate dal master su sua istruzione): **sì ai sette punti** della nota del 7 ottobre, ora **decisa** — il punto 5
  sostituisce, sapendolo, la lettura 8 della nota del 6 ottobre —, e **un ottavo**: `Hint` resta un pezzo di questa schermata. Il giorno
  che una seconda schermata vorrà un tooltip che si apre al tocco, è una decisione da portargli, non una copia. Fatto, 7 ottobre 2026:
  1. **Il focus quando il dialog si chiude** (da correggere, punto 1): `SlotDetail` monta il `Dialog` aperto e senza un bottone suo, quindi
     Radix non aveva niente a cui rendere il focus. `EventSlots` tiene in `openedBy` il nominativo che ha aperto lo slot — il bottone,
     oppure quello della riga cliccata — e glielo rimette quando il dialog è sparito: dentro, la trappola del focus lo riprenderebbe.
  2. **Il form a due campi nel browser** (da correggere, punto 2): il giro completo apre lo slot caricato come `A320/A20N`, legge A320 in
     «Main type» e A20N in «Other types», scrive un tipo che l'hub non conosce fra gli altri e vede il rifiuto sotto quel campo, e niente
     sotto il principale. Per tornare alla scheda il giro va al suo indirizzo: le parole comuni degli spec (`web/e2e/locales.ts`, del
     nucleo) non hanno «Cancel».
  3. **`shownAtPress` di una pressione che non diventa un click** (basso, punto 3): un click della tastiera (`detail` 0) rovescia quello che
     si vede, senza guardare una pressione vecchia; una pressione annullata (`pointercancel`, uno scorrimento) si dimentica.
  4. **La frase della rotazione detta due volte** (basso, punto 4): con un nome suo, il bottone non ha più il tooltip come descrizione
     (`aria-describedby` tolto), e chi legge lo schermo la sente una volta.
  5. **Una selezione nella riga** (basso, punto 5): resta l'intera riga ad aprire lo slot, come chiesto e deciso (punto 6), perché su un
     telefono è il bersaglio del pollice; ma un click che chiude una selezione di testo non apre niente.
  - Il punto 8 della seconda lettura — un volo fra due scali dell'evento manca dagli arrivi del secondo — è la risposta 4 di Carmine:
    niente da cambiare.
  - **Al contrario**: tolte insieme le quattro correzioni del codice (1, 3, 4, 5), in `EventSlots.test.tsx` cadono esattamente i loro
    quattro test, 4 su 8. Rimesse, 8 su 8. Il test della selezione è caduto anche una volta per sé: una selezione prende un intervallo
    solo quando non ne ha, e un click di un test prima lascia un cursore. Ora la selezione si svuota prima.
  - **Verificato di nuovo** (7 ottobre 2026, sull'ultimo commit; solo il browser è cambiato):
    - `pnpm test` **643 in 88 file**, con `EventSlots.test.tsx` 8; `pnpm lint`, `typecheck`, `format:check`, `i18n:check` verdi;
    - la smoke degli eventi da sola 10/10 (il focus dopo Escape in Chromium), poi `pnpm e2e --workers=2` **173/173** al primo giro;
    - lo spec `full/events-slots.spec.ts` da solo **1/1** sul banco `http://127.0.0.1:5126`, con il web ricostruito, dietro il lock di
      Mailpit, preso dopo 160 secondi di attesa per E6a. Il giro completo intero no: il resto non è cambiato, e il lock era conteso;
    - le regole di `core-guard` in PowerShell dalla base di merge `7b84a75`: **PASS**.

    Server, unità e integrazione non sono toccati da questo giro: restano 1182/1182 e 486/486.

[a228b]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/228#issuecomment-6040717010
[v228b]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/228#issuecomment-6040474527

[a228]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/228#issuecomment-6022686808
[v228]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/228#issuecomment-6021830879

### E6a — Prenotare: il server

Design §1.6, §3.3, §3.5, §3.6, §10.1; nota `gli-slot-e-le-prenotazioni`. Branch `m4/e6a-booking-server`.

1. **`evt_bookings` intera** (migrazione): `event_id`, `slot_id` **univoco**, `booker_vid`, `aircraft_icao`, `callsign`, `other_icao`,
   `other_time_utc`, `paired_booking_id`, `flown_at`, `flown_session_id`, `flown_checked_at`, `unflown_excused_by`,
   `unflown_excused_note`, `reminded_at`, `created_at`. `ISubmittedByMembers`, `IHasStakeholder`, `IVisible = Members`, `[Audited]`.
2. **I verbi del pilota**: prenota uno slot pubblico (la finestra, l'EOBT futuro, l'aereo fra quelli ammessi, la **compatibilità**
   con `bookingGapMinutes` sotto un `SELECT … FOR UPDATE` sulla sua prima prenotazione dell'evento o sulla riga dell'evento);
   **prenota tutta la rotazione** (le tratte libere e compatibili in una transazione, e quali erano già prese); **ritira** fino
   all'EOBT (la riga si cancella). L'indice univoco violato risponde «slot appena preso da un altro pilota». I verbi dei privati sono
   di E7.
3. **Lo staff toglie** una prenotazione con un motivo (`EventBookings.Edit`), mail `bookingRemoved`.
4. **Le regole che crescono**: uno slot prenotato non si elimina, e «sostituisci» dell'import lo lascia; un evento con prenotazioni
   non si elimina; annullare avvisa chi ha prenotato (`eventCancelled`), cambiare gli orari anche (`eventChanged`).
5. **Il membro legge le sue righe** dai suoi endpoint; nessun `IHasParticipants`.

**Test**: integrazione: **due prenotazioni dello stesso slot nello stesso istante: una vince**; **due prenotazioni incompatibili dello
stesso pilota nello stesso istante: una vince**; a evento in corso con l'EOBT futuro sì, passato no; il ritiro dopo l'EOBT rifiutato;
la rotazione intera con una tratta già presa; lo staff toglie e la mail parte; un membro non legge le prenotazioni degli altri;
l'esportazione ha `booked_by`. Unit: la compatibilità nei due sensi, ai bordi.
**Fatta quando**: i test della concorrenza passano sulla MariaDB vera, in locale e in CI.

**Com'è andata** (7 ottobre 2026, branch `m4/e6a-booking-server`, PR #233, nata **in coda dopo la #228** di E5, dal suo branch a
`d901f43`; **in coda anche dopo la #232** della fase del nucleo E10h, nata da questa fase e unita al branch — il codice a `55d7658`
(`96ddd21`), i documenti a `1fb1a11` (`9302b06`: conflitti solo in questo file e in `HANDOFF-M4.md`, risolti tenendo i due lati) —; dopo
l'apertura della PR, la testa di E5 dopo la prova sul banco, `25d23f5` (`d767cc0`, sotto); una migrazione additiva, `AddEventBookings`):

- **Fatto**:
  1. **`evt_bookings` intera** (punto 1; design §1.6): `EventBooking` (`src/IvaoHub.Modules.Events/EventBooking.cs`) con tutte le colonne
     del piano, più il dipartimento e la maschera dell'evento (§1.1) e la visibilità `Members` scritta dal getter, come i PIREP;
     `ISubmittedByMembers`, `IHasStakeholder` (il pilota), `IVisible`, `[Audited]`, area `EventBookings`, **lo scope dell'evento**
     (`IHasResourceScope`), e `[WithdrawnByStakeholder]` della fase del nucleo E10h (il ritiro, sotto). Non `IAuditable`: `created_at` lo
     scrive il verbo. L'indice univoco su `slot_id`, **una chiave verso lo slot con `RESTRICT`** e nessuna verso l'evento, gli indici
     `(event_id, booker_vid)` e `booker_vid`.
  2. **I verbi del pilota** (punto 2; §3.3, §3.5, §3.6): sotto `/api/events/mine/bookings` (`Bookings/BookingEndpoints.cs`, a chiunque
     abbia fatto il login), in `Bookings/PilotBookings.cs`: **prenota** uno slot pubblico (`POST`, lo slot e l'aereo), **prenota tutta la
     rotazione** (`POST …/rotation`, da una tratta qualunque, con un aereo solo), **ritira** (`DELETE …/{id}`), e **le sue** (`GET`). Le
     regole pure in `Bookings/BookingRules.cs`: la compatibilità con `bookingGapMinutes` nei due sensi, l'off block che chiude lo slot,
     l'evento che non prende prenotazioni (annullato, o non ancora aperte). **Il blocco del pilota** come dice il design: `SELECT … FOR
     UPDATE` sulla sua prima prenotazione dell'evento o sulla riga dell'evento, in una transazione **`READ COMMITTED`** (il perché nella
     nota, §1 punto 1); poi si rileggono l'evento — un annullamento salvato mentre la richiesta aspettava si vede — e le sue prenotazioni, e
     si controlla la compatibilità. L'indice univoco, o il deadlock di due insert
     della stessa chiave, risponde «slot appena preso da un altro pilota» (`events:errors.slotJustTaken`); una tratta della rotazione presa
     nello stesso istante fallisce da sola, e un deadlock della rotazione è un 409.
  3. **Lo staff toglie** (punto 3): `POST /api/events/bookings/{id}/remove` con un motivo obbligatorio, `EventBookings.Edit` chiesto
     all'unico handler sulla prenotazione; la mail **`events.bookingRemoved`** (tipo nuovo, parola del profilo e modello in
     `events.json`) attraverso **`EventsMail`** (`src/IvaoHub.Modules.Events/EventsMail.cs`), le mail del modulo nella lingua di ognuno, un
     intento per lingua, mai allo pseudonimo di una persona cancellata.
  4. **Le regole che crescono** (punto 4): uno slot prenotato non si elimina (`SlotSaving.DeleteAsync`, `events:errors.slotBooked`);
     «libero» è uno slot che nessuna prenotazione nomina (`SlotRows.Free`), quindi «sostituisci» ed «elimina i liberi» lasciano i prenotati,
     e rispondono 409 se un pilota ne prenota uno nello stesso istante; un evento con prenotazioni non si elimina (`EventSaving.DeleteAsync`,
     `events:errors.eventHasBookings`); annullare avvisa chi ha prenotato (`events.eventCancelled`, con la nota), e cambiare l'inizio o la
     fine di un evento pubblicato anche (`events.eventChanged`, dopo il salvataggio del form, `EventSaving.AfterSaveAsync`), una volta per
     persona.
  5. **Il membro legge le sue righe** (punto 5): `GET /api/events/mine/bookings`, anche le passate; nessun `IHasParticipants`.
  6. **La pagina e l'esportazione**: `PublicEventSlotDto.Taken` vero per uno slot prenotato, mai da chi; l'esportazione dà `booked_by` e
     `aircraft_icao` (dentro la versione 1, `docs/events-bookings-export.md` aggiornato).
  7. **I test**: `EventsBookingsTests` (unità, 12: la compatibilità nei due sensi e ai bordi, l'off block, l'apertura e l'annullato),
     `EventsBookingsTests` (integrazione, 11, VID 761043–761046, scali `XEF1`–`XEF4`, tipi `XE6A`/`XE6B`, slug `evt-test-e6a-…`): il pilota che
     prenota e legge solo le sue, il ritiro, la prenotazione a evento in corso e il ritiro dopo l'off block rifiutato, l'apertura e
     l'annullamento con la mail, la rotazione intera, lo staff che toglie con la mail, le regole che crescono con `eventChanged`, e **le
     quattro gare deterministiche**: una transazione del test (`HeldTransaction`) tiene quello che terrebbe la prima richiesta, la richiesta
     in prova aspetta nel database (`INNODB_TRX`, con root), il test conferma — due piloti sullo stesso slot; due prenotazioni
     incompatibili dello stesso pilota, sulla riga dell'evento e su quella della sua prima prenotazione; una tratta della rotazione presa
     nello stesso istante; una prenotazione che aspetta mentre l'evento si annulla. `EventsTestRows` toglie anche le prenotazioni, prima
     degli slot; `ErasureTests` ha le due righe di `evt_bookings` (nota `2026-10-07-le-colonne-delle-prenotazioni-in-erasuretests`).
- **Scelte e scostamenti** (comportamento che il design non dice: nota nuova `decisions/2026-10-07-le-prenotazioni-sul-server.md`,
  «Proposta» con le domande a Carmine sulla #233; il dettaglio è lì): la transazione `READ COMMITTED`; la chiave verso lo slot e nessuna
  verso l'evento; le risposte; fino all'off block anche di un arrivo, l'evento annullato; la rotazione con un aereo solo, sempre 200 con il
  perché di ogni tratta; il motivo dello staff obbligatorio, non conservato, senza un limite di tempo; le mail una volta per persona,
  `eventChanged` per l'inizio e la fine; le righe del membro da `/mine`, la lista dello staff in E6b; lo scope dell'evento, non
  `IAuditable`; la pagina e l'esportazione chiunque chieda; uno slot prenotato si corregge ancora. **Il segnaposto del titolo nei modelli
  delle mail** è `{{title}}`, non `{{event}}` come lo avevano scritto E3a ed E3b: `EventsArchitectureTests` rifiuta la stringa `"event"`
  (una parola del calendario) nel codice del modulo.
- **Il ritiro e la fase del nucleo E10h**: il guardiano dell'interceptor lasciava al membro creare e cambiare una riga
  `ISubmittedByMembers` + `IHasStakeholder`, non cancellarla («cancellarla resta del dipartimento», nota `2026-09-23-il-pirep` §5): un
  pilota che ritira avrebbe ricevuto un 403. Trovato leggendo il codice prima di scriverlo; tre strade a `dalberone` — una fase del nucleo
  prima, la domanda a Carmine prima, E6a senza il ritiro —: **ha scelto la fase del nucleo**, E10h (la #232, branch
  `m4/e10h-stakeholder-withdraws`, da `main` a `e9702b2`, in una sessione sua, con la sua nota
  `2026-10-07-il-ritiro-di-chi-ha-mandato-la-riga`). Qui la prenotazione porta il suo attributo, e il ritiro cancella la riga attraverso
  l'interceptor: l'audit tiene il VID del pilota. ⚠️ **Il ritiro carica la riga prima di toglierla, e resta così**: la nota di E10h è
  decisa da Carmine sulla #232, e la sua risposta 2 accetta che il guardiano legga l'interessato dai valori originali del tracker, quindi una
  riga attaccata senza leggerla (uno stub) passerebbe con il VID che vi scrive chi chiama. `PilotBookings.WithdrawAsync` legge la
  prenotazione per id **e** per pilota (`BookerVid` = chi chiede), poi la toglie: la prenotazione di un altro non si trova (404).
- **Trovato, e scritto per chi viene dopo**: ⚠️ un `FOR UPDATE` che non trova righe, con l'isolamento predefinito, blocca il buco
  dell'indice, e due prime prenotazioni di piloti diversi si incastrano: la transazione è `READ COMMITTED`. ⚠️ Con il log binario in
  formato `STATEMENT` MariaDB rifiuta le scritture di una transazione `READ COMMITTED` (la domanda 2 a Carmine). ⚠️ Il blocco si legge con
  `Database.SqlQuery<long>` e la colonna chiamata `Value`: EF manda la query com'è quando non la compone. ⚠️ Una prenotazione è una riga
  di un membro: il filtro globale la nasconde a un visitatore e a un job, quindi ogni lettura che conta le prenotazioni «di chiunque»
  passa da `CrudSource.BackOffice` (una variabile locale dentro una query: EF la porta nella sottoquery). ⚠️ Un test che deve vedere una
  richiesta aspettare il database usa `INNODB_TRX` con l'utente root (come `InitialisationMarkerTests`), non più spesso di ogni 100 ms.
- **Al contrario** (7 ottobre 2026): senza il blocco del pilota (`LockThePilotAsync` vuoto) cade la gara dello stesso pilota («The request
  never waited for the transaction the test holds»), e quella dello stesso slot resta verde; con l'indice su `slot_id` non univoco (la
  migrazione cambiata solo per la prova) cadono le due gare dello slot, quella semplice e la tratta della rotazione, allo stesso modo. Il
  codice rimesso com'era (lo stesso hash), toccato e ricompilato: la classe di nuovo 9/9. Rileggendo il verbo, una cancellazione salvata
  mentre la prima prenotazione di un pilota aspettava la riga dell'evento non si vedeva: ora l'evento si rilegge sotto il blocco
  (`8ec2967`), con la sua gara deterministica; senza la rilettura quella prenotazione è creata (201 invece del rifiuto), con il codice
  rimesso di nuovo verde. **Il ritiro prima di E10h**: il test del ritiro, scritto prima che E10h esistesse, cadeva con **403**
  (`Expected: NoContent`, `Actual: Forbidden`): il guardiano del nucleo, che la fase E10h estende. Unito il branch di E10h a `55d7658`
  (`96ddd21`, nessun conflitto) e messo il suo attributo sulla prenotazione (`f058a05`), passa.
- **Verificato, in locale** (7 ottobre 2026, sul branch con E10h dentro, il codice a `f79365a`): `dotnet build` della soluzione senza
  avvisi e `dotnet format --verify-no-changes` sui file C# toccati; unità **1186/1186** (`EventsBookingsTests` 12); **integrazione intera
  senza filtro 502/502** (9,5 minuti), `EventsBookingsTests` 11/11 e `WithdrawnByStakeholderTests` 5/5 insieme; `pnpm gen:api` e `pnpm
  i18n:sync` senza differenze; `pnpm lint`, `typecheck`, `format:check`, `i18n:check` verdi; `pnpm test` **629 in 86 file**; `pnpm e2e
  --workers=2` dietro il lock dello smoke **172/172** al primo giro; **`pnpm e2e:full` 57/57 al primo giro** (11,5 minuti, il suo worker
  solo) sul banco `http://127.0.0.1:5128` (`ivaohub_e2e_e6a` ricreato prima), dietro il lock di Mailpit. Prima del merge di E10h, sullo
  stesso codice meno il ritiro e la rilettura: unità 1181/1181, integrazione intera 495/495 (8,2 minuti), smoke 172/172, `e2e:full` 57/57
  (11,7 minuti). Le regole di `core-guard` in PowerShell dalla base di merge `e9702b2`: **PASS** — nessun file del maintainer; del
  nucleo, di questa fase, solo `ErasureTests.cs`, il resto è di E10g (#230) e di E10h (#232); sei note nuove, due di E6a.
- **La CI della prima spinta** (`08c81ef`): verde, `build-test` (22 minuti e mezzo) e `core-guard`.
- **La testa nuova di E5, dopo l'apertura della PR** (7 ottobre 2026): dalberone ha riaperto la #228 dopo la prova sul banco — il tipo
  principale, la pagina degli slot per scalo, `aircraft_types` nell'esportazione («Com'è andata» di E5) —, e la regola della coda (se il
  branch di E5 si muove, E6a lo unisce, mai un rebase) l'ha portata qui: `25d23f5`, unita in `d767cc0`. Conflitti in quattro file, risolti
  tenendo i due lati: `Export/BookingsExport.cs` (il commento della DTO, e in `Flight` `booked_by` e `aircraft_icao` della prenotazione
  accanto ad `aircraft_types` dello slot), `Public/PublicEvents.cs` (il commento della DTO dello slot, senza più «finché E6a non c'è ogni
  slot è libero»), `docs/events-bookings-export.md` (l'esempio prenotato porta anche i tipi; le righe di `booked_by`, `aircraft_icao` e
  `aircraft_types`) e `schema.d.ts`, rigenerato dalla build unita. Il resto — i tipi del form in due campi, `SlotValues.MainFirst`, la
  pagina — si è unito da solo; i test di E6a caricano gli slot dalla tabella, la cui cella `A320/A20N` non cambia. **Verificato di nuovo,
  sull'albero unito**: `dotnet build` senza
  avvisi e `dotnet format` sui due file C#; unità **1191/1191**; **integrazione intera senza filtro 502/502** (6,1 minuti); `pnpm gen:api` e
  `pnpm i18n:sync` rifatti; `pnpm lint`, `typecheck`, `format:check`, `i18n:check` verdi; `pnpm test` **636 in 87 file**; `pnpm e2e
  --workers=2` dietro il lock dello smoke **173/173** al primo giro; **`pnpm e2e:full` 57/57 al primo giro** (11,4 minuti) sul banco
  `http://127.0.0.1:5128` (`ivaohub_e2e_e6a` ricreato prima), dietro il lock di Mailpit; le regole di `core-guard` in PowerShell dalla base
  di merge `e9702b2`: **PASS**, sette note nuove (una di E5).
- **La PR in conflitto con `main`**: alle 14:04 UTC del 7 ottobre `main` ha preso la #226 (E4b), e da allora tutta la coda — la #230, la
  #228, la #232 e la #233 — è in conflitto con `main` in `HANDOFF-M4.md`. Una PR in conflitto non riceve la CI: la spinta con la testa di
  E5 non ne ha, e vale la verifica locale qui sopra. `main` non si unisce qui da solo — il range della fase si riempirebbe di E4b, e il
  merge andrebbe rifatto quando E5 prende `main` —: ogni branch lo prende al suo passo della coda, quando il master lo chiede. Per la stessa
  ragione la testa nuova di E10h (`ec9b3b4`, dopo la sua revisione: la forma non cambia, la nota è decisa da Carmine [sulla
  #232](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/232#issuecomment-6039778269)) all'inizio non è unita qui: porta `main` con sé.
- **Poi la coda si è mossa** (7 ottobre, pomeriggio): E10g ha preso `main` (`b8cb66e`) ed E5 ha preso E10g (`ce110ba`, `ecf88b9`). La
  regola della coda ha portato qui la testa di E5 (`67c870f`), e con lei `main` a `7b84a75`; allora anche la testa decisa di E10h non
  portava più niente d'altro, ed è unita (`8ab7c69`). Conflitti solo nei documenti: in `HANDOFF-M4.md` l'intestazione di E6a in cima, i
  blocchi di E10h, E5, E10g ed E4b sotto, e l'ultimo punto di E10h il suo (il rilievo 6 aperto); in questo file la riga di E10g della
  tabella, con il suo testo dopo le risposte di Carmine. Un confronto delle righe di ogni lato con il risultato mostra solo le perdite
  volute. La PR non è più in conflitto con `main`, e la CI torna. E5 si è mosso ancora una volta prima della spinta, con le otto risposte
  di Carmine sulla pagina degli slot (`ba53a97`, unita in `d36f4b7`): solo pagine, test e documenti, nessun file C#; il conflitto, una riga
  dell'intestazione di `HANDOFF-M4.md`, prende la nota ora decisa.
- **Dopo la revisione** (7 ottobre 2026; [i rilievi del master](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/233#issuecomment-6039678626),
  letti sulla prima testa, `08c81ef`: approvabile sul codice dopo quattro correzioni):
  1. **«Togli» nella cura dell'evento com'è ora** (punto 1): la prenotazione è un `IEventChild`, e `RemoveAsync` le copia la cura
     dell'evento (`EventChildren.AdoptAsync`) prima di chiedere `EventBookings.Edit` all'unico handler; il guardiano, che su una
     cancellazione legge i dipartimenti dell'istanza, vede gli stessi.
  2. **I 403 sulla riga** (punto 2): `TheStaffTakeABookingAwayWithThePermissionOnItsEventAsItIsNow`, con tre membri dello staff per un
     grant a un VID, senza indirizzo (761084–761086, lasciate libere da E10f e poi da E4b, unite; nessun ref e nessun worktree le usa,
     il grep con il codice d'uscita di `git grep`): un grant su un
     altro evento, il dipartimento uscito dall'evento e uno che l'altro evento non ha mai avuto ricevono 403; il dipartimento entrato toglie.
     La cura dell'evento è cambiata direttamente nel database: nessun form la scrive ancora.
  3. **Un deadlock è «riprova»** (punto 3): solo la chiave duplicata dà «preso» (`DatabaseErrors.Duplicated`); un deadlock esce dal verbo e
     l'endpoint risponde 409 con `events:errors.bookingTryAgain`, chiave nuova, la stessa della rotazione. Il test lo costruisce: una
     transazione del test più pesante (nove prenotazioni scritte) chiede la riga che il pilota tiene, mentre il pilota aspetta la sua chiave;
     il database riporta indietro il più leggero, il pilota.
  4. **`READ COMMITTED` provato** (punto 4): `TheFirstBookingOfAPilotWaitingForAnotherPilotsFirstTakesNoGapAndGoesThrough` (deterministico:
     la prima prenotazione del pilota aspetta la riga dell'evento, l'altra scrive nel buco dell'indice e conferma) e
     `TheFirstBookingsOfSixPilotsSentTogetherAreAllMade` (sei prime prenotazioni mandate insieme, tutte 201).
  5. **I punti minori**: il 201 senza un indirizzo (punto 5); la mail dopo la cancellazione, voluta (punto 6: il perché nella nota, lettura
     6); la rilettura sotto il blocco con `EventState.Seen` (punto 7) — una bozza la scartava già il filtro globale, che legge solo i
     pubblicati, e il modulo non ha un verbo che riporti un evento in bozza; mancava un evento che smette di vedersi per le sue date, ora
     404 (`ABookingWaitingForTheEventWhileItStopsBeingSeenIsNotFound`). **Restano due 500** (punto 8): un'attesa di blocco scaduta
     (`innodb_lock_wait_timeout`, 50 secondi) in una prenotazione, e un deadlock in «elimina i liberi»; rari, non toccati.
  - **Al contrario** (il codice rimesso poi con lo stesso hash, toccato e ricompilato): senza la cura copiata il dipartimento uscito toglie
    (`Expected: Forbidden`, `Actual: NoContent`); con «preso» anche per il deadlock, `Conflict` contro `BadRequest`; senza `Seen`, `NotFound`
    contro `Created`; con l'indirizzo di prima cade l'`Assert.Null`; con l'isolamento predefinito (`RepeatableRead`) cadono i due test del
    punto 4, con un 409 da un deadlock. La classe 16/16 in tre giri di fila.
  - ⚠️ **Trovato, del nucleo, non toccato**: un grant su un evento solo (`events:event:{id}`) passa l'unico handler ma non il guardiano
    dell'interceptor, che chiede `{Area}.Edit` sui dipartimenti della riga senza il suo scope (`RequireAny`): non toglie una prenotazione di
    quell'evento (misurato: `ForbiddenDomainException`), e allo stesso modo non correggerebbe un suo slot. Il design dice che un grant a un
    VID vale «anche su un evento solo» (§6). Detto a `dalberone`.
  - **Verificato di nuovo, sull'ultimo codice**: `dotnet build` della soluzione senza avvisi e `dotnet format --verify-no-changes` sui sette
    file C# toccati; unità **1191/1191**; **integrazione intera senza filtro 507/507** (5,6 minuti), `EventsBookingsTests` 16/16 in tre giri
    di fila; `pnpm gen:api` (il 409 di `EventsBook`) e `pnpm i18n:sync` (la chiave nuova) rifatti; `pnpm lint`, `typecheck`,
    `format:check`, `i18n:check` verdi; `pnpm test` **636 in 87 file**; `pnpm e2e --workers=2` dietro il lock dello smoke **173/173** al
    primo giro; **`pnpm e2e:full` 57/57 al primo giro** (11,4 minuti) sul banco `http://127.0.0.1:5128` (`ivaohub_e2e_e6a` ricreato prima),
    dietro il lock di Mailpit; le regole di `core-guard` in PowerShell dalla base di merge `e9702b2`: **PASS**.
- **Verificato sull'ultima testa** (con E5 a `ecf88b9`, E10h a `ec9b3b4` e `main` a `7b84a75`): `dotnet build` senza avvisi, `pnpm gen:api`
  e `pnpm i18n:sync` senza differenze; unità **1199/1199**; **integrazione intera senza filtro 513/513** (5,7 minuti); `pnpm lint`,
  `typecheck`, `format:check`, `i18n:check` verdi; `pnpm test` **640 in 88 file**; smoke **173/173** al primo giro; **`pnpm e2e:full` 57/57
  al primo giro** (11,4 minuti, 5128, `ivaohub_e2e_e6a` ricreato prima); le regole di `core-guard` in PowerShell dalla nuova base di merge
  `7b84a75`: **PASS**. Dopo la testa di E5 a `ba53a97`, che non tocca il C#: i controlli web verdi, `pnpm test` **643 in 88 file**, smoke
  **173/173** al primo giro, **`pnpm e2e:full` 57/57 al primo giro** (11,5 minuti, `ivaohub_e2e_e6a` ricreato prima). La CI su `707c407`
  (la testa con la frase sullo stub): verde.
- **L'8 ottobre: la #230 e la #228 unite, la regola di Carmine sul rilievo 6, la testa finale di E10h.** La #230 e la #228 sono entrate in
  `main` il 7 ottobre sera, con il piano 1.31 (#234): la #233 resta in coda solo dopo la #232. Carmine ha risposto sul rilievo 6 di E10h
  ([sulla #232](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/232#issuecomment-6041679155), di SkyMistery su sua istruzione): la nota
  di ogni fase che mette `[WithdrawnByStakeholder]` dice perché la sua riga non porta una decisione. La nota di E6a lo dice nel §2
  (`0a324a0`): il ritiro finisce all'off block, l'unica decisione dello staff sul pilota — la giustificazione di un «non volato», E13b —
  cade dopo il volo, e «togli» cancella la riga; con un ⚠️ per E13a ed E13b, perché uno slot può partire fino a sei ore dopo la fine
  dell'evento mentre `events-after` gira dopo `ends_at_utc`. Poi la testa finale di E10h (`eb8e8ef`, unita in `6451158`), che porta
  `main` a `1f2a687`: nel codice cambia solo il riassunto del segno; conflitti solo nei documenti — la riga, la sezione e il blocco di E10h
  prendono il suo testo nuovo, l'intestazione e il blocco di E6a restano —, e il confronto delle righe mostra solo le perdite volute.
- **Verificato sull'ultima testa** (con E10h a `eb8e8ef` e `main` a `1f2a687`): `dotnet build` senza avvisi, `pnpm gen:api` e `pnpm
  i18n:sync` senza differenze; unità **1199/1199**; **integrazione intera senza filtro 513/513** (5,6 minuti); `pnpm lint`, `typecheck`,
  `format:check`, `i18n:check` verdi; `pnpm test` **643 in 88 file**; smoke **173/173** al primo giro; **`pnpm e2e:full` 57/57 al primo
  giro** (11,6 minuti, 5128, `ivaohub_e2e_e6a` ricreato prima, il lock di Mailpit preso solo per il giro); le regole di `core-guard` in
  PowerShell dalla base di merge `1f2a687`: **PASS**. La CI su `008039e`: verde.
- **Le risposte di Carmine** (8 ottobre 2026, [sulla #233](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/233#issuecomment-6069142670),
  di SkyMistery su sua istruzione; la #232 è unita la sera stessa, `main` a `0f72737`, e la #233 resta MERGEABLE senza unirlo): la nota è
  **decisa** (§6).
  1. **Sì alle prime dieci letture.** La lettura 10 chiede che `docs/events-bookings-export.md` dica `booked_by` negativo dopo una
     cancellazione: lo diceva già, nella riga di `booked_by`.
  2. **Il log binario non è verificato**: si prova con la prima prenotazione sull'installazione di prova alla prossima consegna, prima di
     aprire le prenotazioni di un evento vero; punto aperto, lo chiude il maintainer, scritto nella nota e nell'intestazione di
     `HANDOFF-M4.md`.
  3. **Uno slot prenotato si corregge, e il pilota è avvisato** — codice su questa PR. `SlotSaving.PrepareAsync` confronta, prima di ogni
     rifiuto, il volo salvato con quello corretto (`FlightChanged`: callsign, aeroporti, off block, on block, e i tipi ammessi come
     insieme, letti dai valori originali del tracker; i tipi dalla colonna `AircraftTypesJson`, con la conversione dell'entità), e
     `SlotSaving.AfterSaveAsync` — `CrudOptions.AfterSave` del CRUD degli slot, come `eventChanged` per l'evento — manda al pilota
     **`events.bookingChanged`** (`EventsNotifications`, `EventsMail.BookingChangedAsync`, la parola del profilo e il modello in
     `events.json`): il volo com'è ora, i tipi ammessi, il suo aereo, e l'invito a ritirarla fino all'off block se non gli va più bene.
     Stand, numero di volo, rotazione o il solo tipo principale: nessuno avvisato; uno slot che nessuno ha prenotato: nessuno. **Il callsign
     avvisa anche lui**: la risposta nomina orari, aeroporti e tipi, e il suo titolo dice «quando cambia quello che ha prenotato» — il
     callsign è il volo con cui il pilota si collega (detto alla revisione). **Che cosa succede alla compatibilità** (la domanda di
     Carmine): **non si ricontrolla**, né con le altre prenotazioni del pilota (`bookingGapMinutes`) né con l'aereo che ha scelto. La
     prenotazione resta com'è anche se ora è troppo vicina a un'altra sua o il suo aereo non è più ammesso, e la mail glielo fa sapere;
     decide il pilota. La catena della rotazione dello slot si controlla come prima. Il caricamento della tabella non tocca mai uno slot che
     c'è (aggiunge, o sostituisce i liberi): uno slot prenotato si corregge solo dal suo form. Test:
     `ABookedSlotCorrectedByTheStaffKeepsItsBookingAndTellsItsPilotWhenTheFlightChanges` — stand, numero di volo e ordine dei tipi non
     avvisano; orari nuovi a cinque minuti da un'altra prenotazione del pilota (l'evento ne chiede dieci) avvisano, e la prenotazione resta;
     tipi che lasciano fuori il suo aereo avvisano, e la prenotazione lo tiene; uno slot libero non avvisa nessuno. **Al contrario**: senza
     avviso, `Assert.Single() Failure: The collection was empty`; con un avviso a ogni correzione, `Assert.Empty() Failure`; il codice
     rimesso con lo stesso hash, toccato e ricompilato.
  4. **L'eraser a E8b, accettato con una regola**: nessuna prenotazione su un'installazione vera finché E8b non è unita; l'installazione
     di prova non è vincolata. Scritto nell'intestazione di `HANDOFF-M4.md`, dove si legge la consegna.
  - **Verificato** (9 ottobre 2026, sull'ultima testa): `dotnet build` senza avvisi e `dotnet format --verify-no-changes` sui quattro
    file C# toccati; `pnpm gen:api` e `pnpm i18n:sync` rifatti; unità **1198/1199** — la sola caduta è
    `WeatherTests.AForecastIsAskedForWithADateAndWithoutHours`, una bomba a tempo del nucleo che non è di questa fase: chiede la storia del
    9 settembre 2026 alle 06:00 UTC, e `NoaaWeatherClient` risponde `null` oltre `IWeatherSource.HistoryWindow` (30 giorni, letti su
    `DateTime.UtcNow`), quindi cade su ogni branch, `main` compreso, dalle 06:00 UTC del 9 ottobre; non toccata (regola 3), detta alla
    sessione che coordina —; **integrazione intera senza filtro 514/514** (6,9 minuti), `EventsBookingsTests` 17/17; `pnpm lint`,
    `typecheck`, `format:check`, `i18n:check` verdi; `pnpm test` **643 in 88 file**; smoke **173/173** al primo giro; `pnpm e2e:full`
    **56/57** al primo giro (11,6 minuti, 5128, `ivaohub_e2e_e6a` ricreato prima): la spec del nucleo `e2e/full/preview.spec.ts:25`
    (l'anteprima dell'editor con il browser rallentato due volte) è scaduta a 30 secondi sotto il carico del giro, e da sola sullo stesso
    banco e sullo stesso albero, `--repeat-each=3`, **3/3** (5,6–5,8 secondi ciascuna); questo giro non cambia codice web. Le regole di
    `core-guard` in PowerShell dalla base di merge `eb8e8ef`: **PASS** — del nucleo solo `ErasureTests.cs`, due note nuove.
- **`main` unito a `aa3707a`** (9 ottobre 2026, sera; la #241, 0.6.6: il client NOAA legge l'`IClock` del nucleo, e il test del meteo che
  cadeva su ogni branch dal mattino, la #236, passa di nuovo), come chiedono la sessione che coordina e il revisore
  ([sulla #233](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/233#issuecomment-6086571124)), perché `build-test` giri intero:
  sulla testa `3326454` «Test .NET» era rosso per la #236 e la CI saltava tutti i passi dopo — il controllo dei test portanti, il web, la
  smoke, il giro intero e il pacchetto —, rifatti a mano su quella testa (`lint`, `format:check`, `typecheck`, `i18n:check`, `gen:api`
  senza differenze; detti nel corpo della PR). Il merge (`f4c63e6`) porta solo la #241 — `Directory.Build.props`, la sua nota,
  `NoaaWeatherClient.cs`, `WeatherTests.cs` —, senza conflitti e senza codice web: rifatte le suite .NET, `dotnet build` senza avvisi,
  unità **1199/1199**, **integrazione intera senza filtro 514/514** (10,7 minuti, con le suite di altre sessioni sulla stessa macchina); le
  regole di `core-guard` dalla base di merge `aa3707a`: **PASS**. Il web, la smoke e il giro intero non si sono rifatti: il merge non li
  tocca, e la CI li rifà interi.
- **Non verificato**: la CI dell'ultima testa (la dice la PR); la sera vera dell'apertura — molti piloti, due processi, il pool di quindici connessioni:
  le gare dei test sono deterministiche, con una transazione del test al posto della prima richiesta, non due processi —; il formato del
  log binario della MariaDB di produzione (risposta 2: lo prova la consegna); le mail lette davvero in una casella (i test leggono la coda,
  `hub_notifications`); le pagine, che sono di E6b.

### E6b — Prenotare: le pagine

Design §3.3, §3.8, §7.1, §7.2, §7.3 (`events.myEvents`); nota `gli-slot-e-le-prenotazioni`. Branch `m4/e6b-booking-pages`.

1. **La lista degli slot** sulla pagina dell'evento: libero o preso, **mai chi**; filtri (arrivi o partenze, orario, tipo di aereo,
   compagnia, rotazione); **«Prenota»** con la scelta dell'aereo; **«Prenota tutta la rotazione»**; il conto alla rovescia
   all'apertura.
2. **`/events/mine`**: le mie prenotazioni, anche passate, con «ritira».
3. **Il blocco `events.myEvents`** nelle due metà (`signedIn: false` a un visitatore), i conteggi più uno; si mette in `/me` dal back
   office, come `flightops.myTours`.
4. **La scheda «Prenotazioni»** dello staff: lista generata, «togli» con il motivo. **I nomi di una persona cancellata**
   (E0, «Trovato», punto 14) con l'helper del nucleo di A12a di M3 (#187, unita): `personName` nelle pagine, `isErased` prima di un
   link, `col.person` nella lista; mai una copia degli eventi.
5. **`events-reminders`**, ogni 15 minuti: **`bookingReminder`** `reminderLeadHours` prima dell'EOBT, le prenotazioni vicine dello
   stesso evento in una mail sola, con la rotta del FOD se c'è; una volta sola (`reminded_at`). Tipo di notifica spegnibile.

**Test**: integrazione: il promemoria una volta per prenotazione, raggruppato, con la rotta; il job ripetuto non rimanda; il blocco
per un visitatore. Smoke: la pagina a un visitatore mostra «preso» senza nomi. E2e: il pilota prenota una rotazione intera, la vede in
`/events/mine`, ritira una tratta; lo staff toglie una prenotazione.
**Fatta quando**: sul banco il pilota prenota una rotazione, la ritrova in `/events/mine` e in `/me`, ne ritira una tratta, e il
promemoria arriva una volta in Mailpit.

**Com'è andata** (9 ottobre 2026, branch `m4/e6b-booking-pages`, PR #240, nata **in coda dopo la #233** di E6a, dal suo branch a
`008039e`; prima del primo commit la testa di E6a con le risposte di Carmine, `3326454`, presa con un avanzamento veloce — il lavoro in
corso rimesso sopra con `git apply --3way`, i conflitti in `EventsNotifications.cs` e nelle parole delle notifiche e delle mail risolti
tenendo i due lati, `bookingChanged` di E6a e `bookingReminder` di questa fase —; **nessuna migrazione**: `reminded_at` c'è da E6a):

- **Fatto**:
  1. **La lista degli slot** (punto 1; design §3.3; nota `2026-10-07-gli-slot-sulla-pagina-dell-evento` §6). **I filtri** — partenze o
     arrivi, «dalle» e «fino alle» (le ore in UTC allo scalo dell'evento), il tipo d'aereo, la compagnia, la rotazione — stanno
     nell'indirizzo (`eventPageSearchSchema` in `schemas.ts`, il `validateSearch` della rotta `/events/$slug`) e restringono gli slot nel
     browser (`narrowSlots` e `slotFilterChoices` in `screens/slotList.ts`); ognuno si offre solo quando restringe qualcosa. **«Prenota»**
     nel dialog dello slot di E5 (`screens/SlotBooking.tsx`): l'aereo fra i tipi ammessi, il principale per primo e già scelto; «Prenota
     tutta la rotazione» da una tratta, con le tratte prenotate e il perché di ognuna delle altre; offerto solo quando il server lo
     accetterebbe, altrimenti il dialog dice perché no; un visitatore accede e torna alla pagina; uno slot del lettore è **«Tuo»**, letto
     dalla sua lista (`GET /api/events/mine/bookings`), mai dalla pagina. **La riga «Prenotazioni»** fra i fatti dell'evento
     (`BookingOpening` in `screens/BookingOpening.tsx`): «Aprono il» con il conto alla rovescia (`role="timer"`), «Aperte dal», «Chiuse:
     l'evento è annullato»; a zero la pagina rilegge l'evento. La lettura della pagina prende `bookingOpensAtUtc` (`PublicEventDto`).
  2. **`/events/mine`** (punto 2; §7.1): `screens/mine.tsx`, una rotta del membro: «Da volare» (l'on block ancora da venire) e
     «Passate», sotto i loro eventi; «Ritira» finché `withdrawable`, con un `ConfirmDialog` rosso. Ci portano un link da `/events` (a chi
     ha fatto il login) e uno dalla pagina di un evento (a chi vi ha prenotato). **L'indirizzo `mine`** non lo prende nessun evento
     (`events:errors.slugReserved`, `EventWriteDtoValidator.MinePage`).
  3. **Il blocco `events.myEvents`** (punto 3; §7.3) nelle due metà: `blocks/myEvents.tsx` e `blocks/index.ts` (schema, componente,
     icona `PlaneTakeoff`, dati d'esempio per la galleria), e `BlockDescriptor("events.myEvents", …, AlwaysLive: true)` con
     `Bookings/MyEventsProvider.cs`: a un visitatore `{ signedIn: false }`, a un membro le prenotazioni ancora da volare, la risposta di
     `PilotBookings.MineAsync`. I due conteggi più uno: `DataBlockEndToEndTests` 18 → 19, `uiKit.test.ts` 43 → 44. Si mette su `/me` dal
     back office.
  4. **La scheda «Prenotazioni»** (punto 4; §7.2): `screens/bookings.tsx`, una **risorsa `MapCrud` in sola lettura**,
     `/api/events/bookings` (`EventBookings.View`, `filter[eventId]`, `?q=` un VID, ordinabile per data di prenotazione), nell'ordine
     dell'orario del volo (`StaffBookings.ByFlightTime`: la sorgente unisce lo slot, e il motore tiene il suo ordine), con il pilota come
     `{ vid, name }` — una lettura di nomi per pagina di righe (`ToListPage`, `EventsPeople`) — per `col.person`. **«Togli»**: il
     `ConfirmDialog` del nucleo con il form generato del motivo (`bookingRemovalSchema`; la conferma spenta finché è vuoto), il verbo
     `…/remove` di E6a. La scheda a chi ha `EventBookings.View`, «Togli» a chi ha `EventBookings.Edit`.
  5. **Il promemoria del giorno prima** (punto 5; §3.8, §8.4): il job **`events-reminders`** (`Bookings/BookingRemindersJob.cs`), ai
     minuti 10, 25, 40 e 55, con il trigger in UTC; il tipo **`events.bookingReminder`** (la parola del profilo e il modello in
     `events.json`), mandato da `EventsMail.BookingReminderAsync`: i voli del pilota in quell'evento — nominativo, numero, aereo, partenza e
     arrivo con gli orari, lo stand — e sotto ognuno le rotte del FOD per i suoi due aeroporti, con le note. Una mail per pilota ed
     evento, con **le prenotazioni vicine** (`BookingRemindersJob.Window`: fino a `reminderLeadHours` dopo la prima dovuta); **una volta**:
     `reminded_at` scritto prima della mail e **`[NotAudited]`**, sotto un `SELECT … FOR UPDATE` delle prenotazioni del pilota non ancora
     ricordate in una transazione `READ COMMITTED`; decide dai suoi dati, mai dall'ora.
  6. **Le tre richieste di `dalberone` dopo la prova sul banco**: **la conferma prima di «Pubblica»** (`screens/events.tsx`, il
     `ConfirmDialog` del nucleo, blu, `events.publish.confirmTitle` e `confirmDescription`); **la riga dell'apertura** (il punto 1);
     **la striscia di E4b sulla pagina** (`EventDayStrip` in `screens/BookingOpening.tsx`): `LiveStatusStrip` del nucleo con gli scali
     dell'evento, nei giorni dell'evento nell'ora della divisione, non per un evento di tutta la divisione né per uno annullato.
  7. **I test**: `EventsBookingPagesTests` (integrazione, 6, VID **761063–761066** — un coordinatore senza indirizzo, due piloti con
     l'indirizzo, un membro —, scali `XEG1`–`XEG3`, tipi `XE7A`/`XE7B`, slug `evt-test-e6b-…`): il promemoria una volta a ogni pilota, le
     tratte vicine in una mail con le rotte, nessuna riga d'audit, il secondo giro senza niente; un evento annullato e un volo partito non
     ricordati; **due giri insieme** (una transazione del test tiene la prenotazione segnata e non confermata, il giro aspetta nel
     database, `INNODB_TRX`, il test conferma: il giro non manda niente); il blocco a un visitatore, a un pilota e a un membro senza
     prenotazioni; la lista dello staff per orario, con i nomi e uno pseudonimo, 403 a un membro e 401 a un visitatore; l'indirizzo
     `mine` rifiutato. `EventsRemindersTests` (unità, 4): la finestra di una mail ai suoi bordi. Vitest: `SlotBooking.test.tsx`,
     `bookingTimes.test.ts`, `myBookings.test.ts`, `blocks/myEvents.test.tsx`, nuovi, e i filtri in `slotList.test.ts` ed
     `EventSlots.test.tsx`. Smoke `events-public.spec.ts`, sei in più: un visitatore legge «preso» e nessun nome, e gli si chiede di
     accedere; un membro prenota con l'aereo che sceglie e lo slot è suo; la riga dell'apertura con il conto alla rovescia; la striscia
     nel giorno dell'evento con i suoi scali, e non in un altro; i filtri nell'indirizzo; `/events/mine` che ritira. Il giro completo:
     `full/events-bookings.spec.ts`, nuovo — il pilota del banco prenota una rotazione intera, la ritrova in `/events/mine`, ne ritira una
     tratta e la pagina la dice di nuovo libera; il coordinatore degli eventi legge le prenotazioni nella scheda e toglie l'altra con un
     motivo, che il pilota legge in Mailpit —; `full/events-staff.spec.ts` conferma «Pubblica», e una volta la annulla.
- **Scelte e scostamenti** (comportamento che il design non dice: nota nuova `decisions/2026-10-09-le-pagine-delle-prenotazioni.md`,
  **decisa** da Carmine sulla #240 — sì a tutto, sotto —; il dettaglio è lì): dieci letture — «Prenota» solo quando il server lo accetterebbe;
  «tuo» dalla lista del pilota; i filtri nell'indirizzo, la compagnia dal nominativo; la riga dell'apertura; la striscia, il suo giorno e
  il suo posto; la conferma di «Pubblica»; `/events/mine`; il blocco; la scheda dello staff; il promemoria. **Due scostamenti da
  guardare**: la striscia sta **dentro** la pagina, non nello spazio del banner che `docs/UI-GUIDELINES.md` vuole per una striscia —
  quello tiene la striscia della divisione, e metterci quella dell'evento chiede una fase del nucleo (la domanda 1(b)) —; e `EventsPeople`
  è **il quarto lettore di nomi per VID** dell'hub, dopo tour, training e contatti (la domanda 2). **Nessun endpoint scritto a mano in
  più**: la lista è `MapCrud`, il blocco un fornitore di blocchi Data. **Non fatto**: l'handoff di E6a suggeriva di dire in
  `/events/mine` quando una prenotazione non va più con un'altra dopo una correzione dello staff; la pagina non lo dice — lo dice la mail
  `bookingChanged`, e la pagina mostra il volo com'è ora.
- **Trovato, e scritto per chi viene dopo**: ⚠️ `englishCommon` di `web/e2e/locales.ts` (del nucleo) non ha `common.cancel` né
  `liveStatus.airportsTitle`: le spec del modulo leggono quelle parole da `locales/en/common.json` da sole, e il file del nucleo resta com'è.
  ⚠️ Una mail del giro completo parte con la coda del nucleo, una volta al minuto, e **nella lingua della persona**: il pilota del banco
  legge in italiano anche quando il browser della spec legge in inglese. Una spec che aspetta Mailpit alza il suo tempo
  (`test.setTimeout`) e cerca la mail per il timbro del giro, che sta nel titolo delle due lingue (il primo giro è caduto sui 30 secondi
  predefiniti, il secondo sul titolo inglese). ⚠️ `react-hooks/purity` rifiuta `Date.now()` dove React può rileggerlo: il conto alla
  rovescia tiene `counting` nel suo stato. ⚠️ Un `Link` di TanStack (`RouterAnchor`) in vitest vuole un router in memoria. ⚠️ Un tipo
  importato nei due sensi fra `schemas.ts` e `slotList.ts` era un import circolare: `SLOT_DIRECTIONS` sta in `schemas.ts`. ⚠️ Le
  fixture dello smoke di un evento dicono ora `bookingOpensAtUtc`. ⚠️ Dopo il riavvio dell'app Docker Desktop era spento: il banco non
  partiva (`Unable to connect to any of the specified MySQL hosts`) finché non l'ho riavviato. ⚠️ Il banco del giro completo riacceso per
  guardare manda subito la coda delle mail che il giro ha lasciato (alle 15:48 tre mail del training al pilota e al trainer del banco):
  chi lo riaccende con Mailpit tiene il lock di Mailpit. **Guardando sul banco** (il «fatta quando», sotto): ⚠️ `/events/mine` non dice
  il suo titolo nella scheda del browser — il `PageMetadata` del nucleo oggi prende il titolo di una riga; E10k (#238) gli fa prendere
  una frase tradotta, ed E4c, dopo di lei, mette i titoli alle pagine degli eventi: per `/events/mine` è una riga,
  `<PageMetadata title={t('events:mine.title')} />`, come per `/events`, e la aggiunge chi delle due, E4c o E6b, prende l'altra per
  seconda (l'handoff) —; ⚠️ con la
  barra laterale, a 1280 px la scheda «Prenotazioni» (1026 px) sborda dal suo riquadro (927 px) e «Togli» si raggiunge scorrendo: la
  lista generata scorre, come la scheda «Slot» di E5 (1052 px), e a 1440 px ci stanno tutte e due; ⚠️ il dialog di uno slot (di E5, il
  `Dialog` di Atmosphere) dice al lettore di schermo «Close» in inglese anche in italiano: del nucleo, non toccato. In italiano la
  scheda «Prenotazioni» diceva «Da … Per …» accanto alla scheda «Slot», che dice «Da … A …»: ora «A» (`597d5b2`).
- **Al contrario** (9 ottobre 2026; il codice rimesso poi con lo stesso hash, toccato e ricompilato, e la classe di nuovo verde): senza il
  `FOR UPDATE` il giro che aspettava manda la mail una seconda volta (`TwoRunsAtOnceSendTheReminderOnce`, `Assert.Empty`); senza
  `[NotAudited]` compare la riga d'audit del segno (`Assert.False`); con la finestra delle sole prenotazioni dovute, senza le vicine, la
  seconda tratta manca dalla mail (`TheReminderGoesOnceToEachPilotWithTheirNearFlightsInOneMailAndTheRoutes`).
- **Verificato, in locale** (9 ottobre 2026, sull'ultima testa): `dotnet build IvaoHub.sln` senza avvisi né errori e `dotnet format
  --verify-no-changes` sui quattordici file C# della fase; `pnpm gen:api` e `pnpm i18n:sync` senza differenze; unità **1202/1203** — la
  sola caduta è `WeatherTests.AForecastIsAskedForWithADateAndWithoutHours` (#236), la bomba a tempo del nucleo che cade su ogni branch dal
  9 ottobre e non si tocca —; **integrazione intera senza filtro 520/520** (8,9 minuti); `pnpm lint`, `typecheck`, `format:check`,
  `i18n:check` (821 chiavi) verdi; `pnpm test` **668 in 92 file**; `pnpm -C web exec playwright test --workers=2` dietro il lock dello
  smoke **179/179** al primo giro (1,4 minuti); **`pnpm e2e:full` 58/58 al primo giro** (12,8 minuti, il suo worker solo) sul banco
  `http://127.0.0.1:5132` (`ivaohub_e2e_e6b` ricreato prima), dietro il lock di Mailpit, preso dopo quello di E10j. La spec nuova, da
  sola, prima: due giri caduti sull'attesa della mail (i 30 secondi predefiniti, poi il titolo inglese: «Trovato»), poi 1/1 (24 secondi).
  Dopo la parola corretta della scheda (`597d5b2`): `i18n:check`, `format:check` e `pnpm test` (668) di nuovo verdi. **Quello che la CI
  salta finché c'è la #236** (`build-test` cade a «Test .NET» e salta tutti i passi dopo), rifatto qui sulla testa: il controllo dei test
  di spina dorsale (`ArchitectureTests` 15 su 15 scritti, `ForkabilityXxDivisionTests` 3 su 3, lanciati da soli dagli assembly),
  `pnpm gen:api` e `pnpm i18n:sync` senza differenze, `pnpm build` verde e `git diff --exit-code` pulito; il pacchetto self-contained
  no. Le regole di
  `core-guard` in PowerShell dalla base di merge `eb8e8ef`: **PASS** — nessun file del maintainer; del nucleo i due conteggi dei blocchi
  di questa fase ed `ErasureTests.cs` di E6a; tre note nuove, una di E6b.
- **Sul banco, il «fatta quando»** (9 ottobre 2026, dalle 15:47 ora italiana, UTC+2: il registro dei job dice le 13:55 per il giro delle
  15:55; il banco della fase riacceso su 5132 dall'ultima pubblicazione, `ivaohub_e2e_e6b`, il lock di Mailpit tenuto per tutto il
  tempo): un evento di quella sera a Fiumicino e Malpensa — la rotazione R1 di
  due tratte e un volo da Bari, le prenotazioni aperte da un'ora, la rotta del FOD da Fiumicino a Malpensa con una nota — ed
  `events.myEvents` sulla dashboard `me`, composti dall'API come farebbe il web team. Nel pannello del browser, come il pilota del banco:
  la pagina dell'evento con la striscia degli scali (era il suo giorno) e «Aperte dal»; il dialog di XEE611 con «A320 (principale)» già
  scelto; A20N e «Prenota tutta la rotazione»: «Prenotate: 2 tratte su 2», e le due tratte «Tuo» sulla pagina, in `/events/mine` e nel
  riquadro di `/me`; «Ritira» su XEE612, chiesto una volta di più: XEE612 di nuovo «Libero». **Il giro delle 15:55** ha ricordato XEE611
  soltanto («1 booking(s) reminded in 1 mail(s)», `reminded_at` scritto), e alle 15:56 in Mailpit è arrivata **una** mail, in italiano,
  con XEE611, l'A20N, lo stand B12 e sotto la rotta con la sua nota; **il giro delle 16:10** non ha mandato niente («0 booking(s)
  reminded in 0 mail(s)»), e in Mailpit è rimasta quella mail sola. Come coordinatore degli eventi: la scheda «Prenotazioni»
  con «Bench Pilot (999002)» e «Togli». La pagina a 375 px: i filtri in due colonne, le tabelle degli slot che scorrono nel loro
  riquadro come in E5.
- **Dopo la revisione** (9 ottobre 2026; [i rilievi del revisore](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/240#issuecomment-6083823581),
  letti sulla prima testa, `012b3e4`, con la CI che salta tutti i passi web per la #236; le correzioni in `c691b74`):
  1. **Un 409 dice «riprova»** (punto 1): `describeProblem` del nucleo risponde a un 409 per il suo stato, con `errors.conflict.title`
     (qualcuno ha cambiato quello che si salva), e non legge il titolo del server: `SlotBooking` dice `events:errors.bookingTryAgain` su un
     409. Test nuovo, con un 409 (prima solo un 400).
  2. **Chi accede dal dialog torna alla pagina** (punto 2): il link passava `location.href`, un indirizzo intero, e `SafeReturnUrl` del
     server risponde `/` a quello che non comincia con `/`: ora il percorso e la query. Il vitest e lo smoke dicono l'indirizzo esatto.
  3. **Un rifiuto rilegge la pagina** (punto 3): `useBook` e `useBookRotation` rileggono anche su un rifiuto; `EventSlots` tiene l'id
     dello slot aperto, non una sua copia, quindi il dialog dice lo slot com'è letto adesso; e su uno slot diventato «preso» il dialog dice
     ancora il rifiuto, invece di niente.
  4. **Nessun colore libero** (punto 4): la spunta di una tratta prenotata prende il colore del testo (`text-green-600` era il solo
     colore di quel genere in `web/src`).
  - **Non fatti, perché chiedono il nucleo** (i punti bassi 5 e 6): la casella di ricerca della lista generata ha una parola sola per
    ogni lista, e il nominativo di uno slot sta su un'altra riga, che la ricerca del motore non segue; il `ConfirmDialog` del nucleo si
    chiude alla conferma, e un rifiuto di «togli» si dice sotto il bottone. Il punto 8 è la lettura 10, decisa; il punto 9 (lo stesso
    link d'accesso in tour e training) non è di questa PR.
  - **Al contrario** (il codice di prima rimesso per la prova, poi di nuovo il nuovo): i quattro test nuovi cadono ognuno per la sua
    ragione — sul 409 non c'è la frase «riprova»; dopo il rifiuto la pagina è letta una volta sola
    (`expected "vi.fn()" to be called 2 times, but got 1 times`); il link dice
    `returnUrl=http%3A%2F%2Flocalhost%3A3000%2Fevents%2F…`; il dialog aperto dice ancora «Free» di uno slot preso —, e i diciassette di
    prima restano verdi.
  - **Verificato**: `pnpm typecheck`, `lint`, `format:check` verdi; `pnpm test` **671 in 92 file**; lo smoke `events-public.spec.ts`
    dietro il lock dello smoke **16/16**.
- **Le risposte di Carmine** (9 ottobre 2026, sulla #240, di SkyMistery su sua istruzione: [le risposte 1–5](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/240#issuecomment-6083877158)
  e [la risposta 6](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/240#issuecomment-6083894346)): **sì a tutto**, e la nota è
  **decisa** (§7). Le prenotazioni vicine, la striscia sotto il titolo, la compagnia dal nominativo; le tre cose fuori dal design (la
  conferma di «Pubblica», la riga «Prenotazioni», l'indirizzo `mine`); il resto delle dieci letture come scritte. **`EventsPeople` è
  accettato per ora**: è il quarto lettore di nomi per VID, e **un lettore nel nucleo entra nella coda del nucleo prima che se ne scriva
  un quinto**.
- **La testa di E6a con `main` a `aa3707a`** (9 ottobre 2026, sera): la #241 di Carmine (0.6.6: il client NOAA legge l'`IClock` del
  nucleo) ha corretto il test del meteo della #236; E6a ha unito `main` (`f4c63e6`) e i suoi documenti (`92cd928`), e la sessione che
  coordina ha dato il via. Unita qui (`1b21ccf`), mai un rebase: nessun conflitto — porta solo i file della #241 (`Directory.Build.props`,
  la sua nota, `NoaaWeatherClient.cs`, `WeatherTests.cs`) e il paragrafo nuovo di E6a in questo file, unito da solo —, e la CI torna
  intera. **Rifatto tutto sull'albero unito**: `dotnet build` senza avvisi né errori; unità **1203/1203**, il test del meteo compreso;
  **integrazione intera senza filtro 520/520** (6,4 minuti); `pnpm gen:api` e `pnpm i18n:sync` senza differenze, `pnpm lint`,
  `format:check`, `typecheck` verdi, `pnpm test` **671 in 92 file**, `i18n:check` (821 chiavi), `pnpm build` verde e
  `git diff --exit-code` pulito; lo smoke dietro il suo lock **179/179** al primo giro (1,1 minuti); **`pnpm e2e:full` 58/58 al primo
  giro** (10,8 minuti, 5132, `ivaohub_e2e_e6b` ricreato prima, dietro il lock di Mailpit, preso dopo quello di E4c); le regole di
  `core-guard` dalla nuova base di merge `aa3707a`: **PASS**, e `ArchitectureTests` da sola 15 su 15 scritti.
- **Non verificato**: la CI dell'ultima testa (la dice la PR); la sera vera — molti piloti che prenotano e un giro del promemoria in due
  processi: la gara dei due giri è deterministica, con una transazione del test al posto del primo —; il formato del log binario della
  MariaDB di produzione (la risposta 2 di Carmine sulla #233: lo prova la consegna, e vale anche per il segno del job); il promemoria letto
  in una casella vera (Mailpit sul banco); la striscia con i dati veri della rete (sul banco li dà la fixture); il conto alla rovescia
  con un lettore di schermo vero (`role="timer"` letto nel DOM, non ascoltato).

### E7 — Gli slot privati

Design §1.3, §3.2, §3.4, §7.4; nota `gli-slot-e-le-prenotazioni`. Branch `m4/e7-private-slots`. Nessuna migrazione (le colonne ci
sono da E5 ed E6a).

1. **«Genera gli slot privati»** (`EventBookings.Edit`): per scalo e per ora della finestra di prenotazione, il posto libero è la
   capacità meno i pubblici (per verso, o in totale se la capacità è in movimenti); i privati a intervalli regolari, lontano dagli
   orari dei pubblici; rigenerare sostituisce i privati liberi, quelli prenotati restano e contano. Un MSE ha tutta la capacità
   privata.
2. **Prenotare un privato**: callsign, aereo, l'altro aeroporto (`IAirportDirectory`) e il suo orario; la compatibilità usa l'orario
   allo scalo e l'altro orario. **La partenza collegata**: un arrivo sceglie anche una partenza privata dallo stesso scalo, e le due
   prenotazioni nascono insieme (`paired_booking_id`). ⚠️ **Il ritiro di una delle due** il design non lo dice: in apertura di E7 la
   domanda a Carmine, con la raccomandazione «ritirarne una scioglie il legame, l'altra resta».
3. **L'esportazione** porta i privati con il gate vuoto e `paired_slot_id`.
4. **La pagina**: i privati per scalo, verso e ora, con il form del volo.

**Test**: unit: il generatore (capacità per verso e in totale, pubblici che la consumano, intervalli regolari, rigenerazione che non
tocca i prenotati). Integrazione: la partenza collegata tutta o niente; la compatibilità di un privato; `paired_slot_id`
nell'esportazione. E2e: lo staff genera i privati di un RFO, il pilota prenota un arrivo con la partenza collegata.
**Fatta quando**: sul banco i privati si generano dalla capacità e un arrivo con la partenza collegata esce nell'esportazione con lo
stesso gate da assegnare.

**Com'è andata** (10–11 ottobre 2026, branch `m4/e7-private-slots`, PR #246, nata **in coda dopo la #240** di E6b; all'apertura la #233
e la #240 erano già unite — il 10 ottobre, la #240 in `9ffd385` —, con la #243 (il piano 1.32) e la #244 (la `0.6.7`): il branch, senza
commit e senza remoto, è andato a `main` a `ba06d66` con un avanzamento veloce, e la PR non è più in coda dopo nessuna; la sera del 10
ottobre la #237 di E10i è entrata in `main`, e prima di aprire la PR il branch ha unito `main` a `0c2f85a` (`ce4b668`, nessun conflitto:
E10i tocca il guardiano dell'interceptor, i suoi test e i due documenti di M4 in altri punti); **nessuna migrazione**: le colonne ci sono
da E5 ed E6a):

- **Fatto**:
  1. **«Genera gli slot privati»** (punto 1; design §3.2, §7.2): il generatore, puro, `PrivateSlotGenerator`
     (`Staff/PrivateSlotGenerator.cs`: le ore dell'evento, la capacità di uno scalo per verso o in movimenti — `SlotCapacity` —, i passi
     regolari di un'ora e il passo libero più vicino a ogni orario già tenuto — `FreeSteps` —, i versi pari in movimenti), e il servizio
     `PrivateSlotGeneration` (`Staff/PrivateSlotGeneration.cs`: i voli che restano — i pubblici e i privati prenotati, in ogni scalo che
     toccano —, i privati liberi tolti e i nuovi scritti in un salvataggio solo, ogni slot con la sua riga d'audit; al più 5.000). Il
     verbo `POST /api/events/events/{id}/slots/generate` (`EventsSlotsGenerate`, `EventBookings.Edit` sulla riga, con l'unico handler)
     risponde quanti slot ha generato, sostituito e tenuto (`PrivateSlotsGeneratedDto`); un rifiuto sul campo `privateSlots`
     (`noPrivateSlots`, `noCapacity`, `privateSlotsTooMany`); 409 se un'altra scrittura è passata prima. Nella scheda «Slot»
     (`screens/slots.tsx`): il bottone su un evento con slot privati, chiesto una volta di più (blu), l'avviso con i tre numeri, e nella
     lista il tipo dello slot e il suo scalo.
  2. **Prenotare un privato** (punto 2; §3.4, §3.5): `POST /api/events/mine/bookings/private` (`EventsBookPrivate`,
     `PilotBookings.BookPrivateAsync`): lo slot, il nominativo, l'aereo (`IAircraftTypeDirectory`), l'altro aeroporto (`IAirportDirectory`)
     e il suo orario; fino all'off block del volo; la compatibilità con ogni prenotazione del pilota nell'evento, sotto il blocco di E6a
     (`FOR UPDATE` in `READ COMMITTED`). **La partenza collegata** (`departure` nella richiesta): una partenza privata dallo stesso scalo,
     almeno `bookingGapMinutes` dopo l'on block dell'arrivo; le due nascono in una transazione — prima la partenza, poi l'arrivo che la
     nomina (`paired_booking_id`) — o nessuna; ogni rifiuto sul suo campo, quelli della partenza sotto `departure.…`; 201 con le due
     prenotazioni. **Il volo di una prenotazione si legge in un posto solo**, `BookedFlight` (`Bookings/BookingRules.cs`): di uno slot
     pubblico il suo, di un privato quello scritto dal pilota — lo leggono la lista del pilota, la scheda «Prenotazioni», le mail di «togli»
     e del promemoria, il promemoria per il suo off block (`BookingRemindersJob`), l'esportazione. **Il ritiro e «togli»** di uno dei due
     voli collegati sciolgono il legame nello stesso salvataggio (`BookingPairs.LetGoAsync`), e l'altro resta: la strada A, **decisa** da
     Carmine sull'issue #245.
  3. **L'esportazione** (punto 3; §7.4; `Export/BookingsExport.cs`): un privato prenotato porta il volo del pilota, il gate vuoto e
     `paired_slot_id` sull'arrivo e sulla partenza, ciascuno lo slot dell'altro (`BookingPairs.Of`); un'**aggiunta alla versione 1** del
     contratto, scritta in `docs/events-bookings-export.md` (una coppia negli esempi, i campi della tabella).
  4. **La pagina** (punto 4; §7.1): la sezione «Slot privati» (`screens/PrivateSlots.tsx`, i dati in `screens/privateList.ts`) per scalo,
     verso e ora dell'evento, con «N su M» liberi, «Pieno» o «Tuo»; una riga apre il dialog dell'ora, con il form generato dal suo schema
     (`privateFlightSchema`, `privatePairSchema`) e l'interruttore «Prenota anche la partenza dallo stesso scalo»; i privati arrivano con la
     lettura della pagina (`PublicEventDto.PrivateSlots`, mai chi li ha presi). In `/events/mine` il volo collegato, e «Ritira» dice che
     l'altro resta.
  5. **I test**: `EventsPrivateSlotsTests` (unità, 15): il generatore — la capacità per verso e in movimenti, i pubblici che la consumano, i
     passi regolari e il passo più vicino, l'ultima ora tagliata, la rigenerazione che tiene i prenotati, i versi pari —.
     `EventsPrivateSlotsTests` (integrazione, 7; VID **761087, 761088, 761095, 761096**, lasciati liberi dalle fasi unite; scali
     `XEI1`–`XEI3`, tipi `XE8A`/`XE8B`, slug `evt-test-e7-…`): la generazione dalla capacità che gli altri voli lasciano, la
     rigenerazione, un privato prenotato con il suo volo e controllato come ogni prenotazione, **la coppia tutta o niente** — anche nello
     stesso istante: una transazione del test tiene l'arrivo, la richiesta prenota la partenza e aspetta nel database (`INNODB_TRX`), il
     test conferma, e la partenza se ne va con il rifiuto —, `paired_slot_id` nell'esportazione, il legame sciolto dal ritiro e da «togli»,
     il promemoria all'off block scritto dal pilota. Vitest: `privateList.test.ts` (5) e `PrivateSlots.test.tsx` (7). Il giro completo
     `full/events-private.spec.ts` (slug `evt-test-e2e-e7-…`, voli `XEP801`/`XEP802`): il coordinatore degli eventi genera nella scheda i
     privati di un RFO (undici), il pilota del banco prenota sulla pagina un arrivo con la sua partenza, `/events/mine` dice la coppia, e
     il programma del Gate Manager, con un token e nient'altro, legge le due nell'esportazione, ognuna con lo slot dell'altra e senza gate.
- **Scelte e scostamenti** (comportamento che il design non dice: nota nuova `decisions/2026-10-11-gli-slot-privati.md`, «Proposta»
  all'apertura con le due domande a Carmine sulla #246, poi **decisa** — sotto, «Dopo la revisione» —; il ritiro di uno dei due
  collegati nella nota `2026-10-10-il-ritiro-di-un-volo-collegato`,
  **decisa** — la strada A, [la risposta](https://github.com/SkyMistery/Ivao-Italy-Hub/issues/245#issuecomment-6102449241) —): diciassette
  letture, il dettaglio è nella nota. Quelle da guardare: le ore sono **quelle dell'evento**, l'ultima tagliata con la sua parte di
  capacità, e nessun privato nel margine di sei ore di E5 (lettura 1); ogni orario tenuto prende **il passo più vicino** (2); in
  movimenti **i versi restano pari** (3); **un volo fra due scali dell'evento conta in tutti e due** (4); **al più 5.000** privati per
  generazione (7); l'altro aeroporto di un privato **può essere un altro scalo dell'evento** (9); la partenza collegata la vola **lo
  stesso aereo**, almeno `bookingGapMinutes` dopo l'arrivo (12). **Uno scostamento**: l'interruttore degli slot privati si spegne anche
  con dei privati — la regola gemella di `hasPublicSlots`, scritta, faceva cadere un test di E5, e l'ho tolta invece di toccarlo (lettura 8,
  domanda 2); **superato** dalla risposta 2 di Carmine: il passaggio da acceso a spento è rifiutato, e il test di E5 resta com'è
  (sotto). **Gli endpoint scritti a mano**: due verbi che il design nomina (§7.2), «genera» e «prenota un privato»; nessuna lettura
  nuova. L'handoff di E6b chiedeva a E7 il promemoria di un privato: parte all'off block del suo volo (lettura 14).
- **Trovato, e scritto per chi viene dopo**: ⚠️ **il dialog di un'ora con la partenza** è alto due voli di campi: a 1280×720 il `Dialog`
  di Atmosphere cresceva oltre il bordo e «Prenota» non si raggiungeva — l'ha trovato il giro completo («outside of the viewport») —; ora
  il contenuto sotto il titolo scorre, al più il 65% della finestra (`cba0f90`). ⚠️ **Nel tema scuro i campi di un dialog non hanno
  bordo**: i token di Atmosphere danno a `--input` e a `--background` lo stesso colore (`fuselage-900`), e il `Dialog` e l'`Input`
  disegnano su quelli; misurato sul banco nel dialog di E7 e in «Togli» di E6b, già in `main` (`#reason`: sfondo e bordo
  `rgb(25, 26, 35)`, come il dialog), mentre nel tema chiaro il bordo è `rgb(224, 225, 236)` su `rgb(250, 250, 255)`. È del nucleo
  (Atmosphere, o un `--input` più chiaro negli stili dell'hub): non toccato, detto al revisore. ⚠️ A 375 px l'intestazione del sito è
  larga 1044 px in ogni pagina (il difetto noto del nucleo, M3); la sezione dei privati e il dialog ci stanno (misurato con Playwright:
  nessun elemento di `main` oltre i 375 px, il dialog fra 87 e 725 px su 812, «Prenota» raggiungibile). ⚠️ **Due campi nuovi in fixture
  di fasi prima**, senza toccare un'asserzione: `pairedBookingId: null` nel campione della galleria (`blocks/index.ts`) e in
  `blocks/myEvents.test.tsx` di E6b (il campo è obbligatorio nel client generato), `privateSlots: []` in `event()` dello smoke
  `web/e2e/events-public.spec.ts`; e **E4c** (#242), che scrive per intero un `PublicEventDto` in `titlesAndEmptyLists.test.tsx`, ci
  aggiunge `privateSlots: []` se arriva dopo. ⚠️ Su Windows `PrivateSlots.tsx` e `privateSlots.ts` nella stessa cartella sono lo stesso
  file: i dati stanno in `privateList.ts`. ⚠️ `SchemaForm` dice un cambiamento dopo 150 ms: un vitest che scrive e poi gira l'interruttore
  lo aspetta. ⚠️ `CrudProblems.FieldName` abbassa solo la prima lettera: un campo annidato si nomina intero
  (`OverridePropertyName("departure.slotId")`). ⚠️ Un POST anonimo senza `X-Requested-With: hub` è 403 (la guardia CSRF), non 401: il
  client anonimo del test d'integrazione porta l'intestazione. ⚠️ Nella spec del giro completo la riga della partenza contiene anche il
  nominativo dell'arrivo: la riga si cerca per il testo esatto (il secondo giro era caduto sulla modalità rigorosa).
- **Verificato, in locale** (11 ottobre 2026). **Sulla testa prima dell'unione, `3ab0490`**: `dotnet build IvaoHub.sln` senza avvisi
  né errori; unità **1218/1218**, e `ArchitectureTests` da sola 15 su 15 scritti; **integrazione intera senza filtro 527/527** (9,6
  minuti); `pnpm gen:api` e `pnpm i18n:sync` senza differenze; `pnpm lint`, `typecheck`, `format:check`, `i18n:check` (821 chiavi)
  verdi; `pnpm test` **691 in 95 file**; `pnpm build` verde; lo smoke dietro il suo lock **180/180** al primo giro (1,2 minuti);
  **`pnpm e2e:full` 59/59 al primo giro** (12,3 minuti) sul banco `http://127.0.0.1:5134` (`ivaohub_e2e_e7` ricreato prima), dietro il
  lock di Mailpit. La spec nuova, da sola, prima: tre giri — «Prenota» fuori dalla finestra (il dialog, sopra), la modalità rigorosa (sopra),
  poi 1/1. **Dopo l'unione di `main` (`ce4b668`)**, che non porta nessun file web né di lingua (i passi web e lo smoke di sopra valgono
  anche qui): `dotnet build IvaoHub.sln -c Release`, come la CI, senza avvisi né errori; unità **1218/1218**; **integrazione intera
  536/536** (11,3 minuti; le nove in più sono di E10i); i test di spina dorsale lanciati da soli dagli assembly di Release,
  `ArchitectureTests` 15 su 15 scritti e `ForkabilityXxDivisionTests` 3 su 3; `pnpm gen:api` senza differenze; **`pnpm e2e:full` di
  nuovo 59/59 al primo giro** (11,8 minuti, 5134, `ivaohub_e2e_e7` ricreato, il server ripubblicato dall'albero unito). Le regole di
  `core-guard` in PowerShell dalla base di merge `0c2f85a`: **PASS** — solo il modulo e i documenti, e `schema.d.ts`, generato; due note
  nuove.
- **Sul banco, il «fatta quando»** (nella notte fra il 10 e l'11 ottobre 2026; il banco della fase su 5134, `ivaohub_e2e_e7`, senza
  pubblicazione e senza posta): un RFO dell'11 ottobre a Fiumicino (quattro arrivi e quattro partenze l'ora) e Malpensa (sei movimenti
  l'ora), dalle 17 alle 20 UTC, con due pubblici — XEL101 da Fiumicino alle 17:20 a Malpensa alle 18:30, XEL102 da Bari a Fiumicino
  alle 18:05 —: «Genera» ne ha fatti **39**, undici partenze e undici arrivi a Fiumicino (una partenza in meno alle 17, un arrivo in
  meno alle 18) e diciassette movimenti a Malpensa (cinque fra le 18 e le 19, con l'arrivo di XEL101). Nel pannello del browser, come
  il pilota del banco: le ore per scalo e verso con i loro numeri, il dialog di un'ora di arrivi con la partenza collegata, nei due temi
  (sopra, il tema scuro) e a 375 px. **L'arrivo con la sua partenza nell'esportazione**, con lo stesso gate da dare, l'ha provato il giro
  completo (sopra).
- **Non verificato**: la CI della testa (la dice la PR); la sera vera, con molti piloti che prendono i privati della stessa ora (la gara
  nello stesso istante è deterministica, con una transazione del test); il dialog letto da un lettore di schermo vero; il gate davvero
  assegnato (lo assegna il programma del Gate Manager, fuori dall'hub); «Genera» e «togli» di una coppia con un grant su un evento solo,
  che con E10i passano dal guardiano come gli altri verbi della scheda — nessun test di E7 lo prova.
- **Dopo la revisione** (11 ottobre 2026, sera; [i rilievi del revisore](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/246#issuecomment-6113085610),
  letti sulla prima testa, `0d766fe`, con la CI verde; le correzioni in `f16a1a4`, `6cbf95e`, `dff122a` e `12c45e0`; prima di loro
  `main` unito a `bea8c0e`, con la #238 di E10k, in `acb80cd` — il conflitto solo in `HANDOFF-M4.md`: l'intestazione di E7 tenuta, il
  blocco di E10k intero sotto quello di E7 —):
  1. **Due generazioni insieme** (punto 1): quando nessun privato libero c'era ancora — la prima generazione, o tutti prenotati — due
     generazioni dello stesso evento scrivevano tutte e due l'insieme intero (niente di unico ferma due slot senza nominativo), e la
     capacità raddoppiava. Ora `PrivateSlotGeneration` prende la **riga dell'evento `FOR UPDATE`** in una transazione `READ COMMITTED`
     intorno a tutto quello che legge e scrive, come il blocco della prima prenotazione di un pilota, e **rilegge l'evento sotto il
     blocco** (l'interruttore, le ore, la cura); un evento sparito nel frattempo è 404 (`GenerationResult.NotFound`).
  2. **Un deadlock di «Genera» è un 409** «leggi di nuovo» (punto 2), come uno slot prenotato nello stesso istante: l'endpoint prende
     anche `DatabaseErrors.Deadlocked`.
  3. **I test che mancavano** (punto 3), in `EventsPrivateSlotsTests` (integrazione, sette in più, quattordici in tutto): le due
     generazioni insieme; il deadlock di «Genera», con la richiesta vittima di una transazione più pesante (quaranta slot di un altro
     evento); il tetto dei 5.000 (999 arrivi l'ora per sei ore); una generazione contro una prenotazione **nei due ordini** — la prima
     prenotazione di un pilota in volo tiene la riga dell'evento e la generazione che l'aspetta tiene lo slot prenotato; la seconda
     prenotazione di un pilota, ferma sul suo blocco, trova il suo slot sostituito da una generazione e risponde 404 —; il **409 di un
     deadlock in `BookPrivateAsync`**; e l'interruttore (sotto). Ogni gara con una transazione del test tenuta nel database
     (`INNODB_TRX`), come in E6a.
  4. **Contare prima di costruire** (punto 4): `PrivateSlotGenerator.Count`, ora per ora come `Generate` ma senza costruire, si ferma
     oltre il tetto per quanto lungo sia l'evento; la generazione lo chiede prima di fare uno slot. Unità: il conto uguale a quello che
     `Generate` fa in sei casi, e 999 l'ora per vent'anni che si ferma alla sesta ora.
  5. **Il dialog dopo un rifiuto** (punto 5): il form dell'ora tiene quello che il pilota scrive come stato (non più un `ref`), e si
     ridisegna quando gli slot offerti cambiano — la sua chiave sono gli slot offerti —, con quello che ha scritto e il primo libero al
     posto del suo, e lo dice (`events:errors.slotJustTaken`). Vitest nuovo, su una pagina che si rilegge come quella vera. E **«Genera»
     rifiutato rilegge gli slot** (`useGeneratePrivateSlots`, `onError`).
  6. **La lettura della pagina porta ogni privato a ogni lettore** (punto 6): detto nella nota (§6) e lasciato così.
  - **Le risposte di Carmine** ([sulla #246](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/246#issuecomment-6113461257), di
    SkyMistery su sua istruzione; la nota `2026-10-11-gli-slot-privati` è **decisa**, §5): **sì alle letture (a)–(g)**, la (e) compresa
    sapendolo; **l'interruttore dei privati non passa da acceso a spento finché l'evento ne ha** — la raccomandazione della domanda 2 non
    è passata —: in `EventSaving` accanto alla regola dei pubblici, solo quel passaggio (il valore di prima dal tracker), con la chiave
    `events:errors.hasPrivateSlots`; il test di E5 resta com'è. Il punto 9 del revisore (i privati liberi dopo un cambio delle date) è la
    lettura 6, approvata come scritta.
  - **Al contrario** (11 ottobre 2026; il codice di prima rimesso per la prova, poi di nuovo il nuovo, toccato e ricompilato, la classe di
    nuovo verde): sul server della testa `acb80cd` cadono i quattro test che devono cadere, ognuno per la sua ragione — la seconda
    generazione ne scrive altri quattro (`(4, 0, 0)` invece di `(4, 4, 0)`), la generazione contro la prenotazione in volo risponde 409,
    il deadlock risponde **500**, l'interruttore si spegne —; gli altri tre (il tetto, l'altro ordine, il deadlock di una prenotazione)
    provano quello che c'era già e passano. Sul componente di prima il vitest nuovo cade: il menu degli slot resta vuoto.
  - **Verificato, in locale** (sulla testa `12c45e0`, poi con i documenti): `dotnet build IvaoHub.sln -c Release` senza avvisi né
    errori; unità **1220/1220**; **integrazione intera 543/543** (10,6 minuti; le sette nuove comprese); i test di spina dorsale da soli
    dagli assembly di Release, `ArchitectureTests` 15 su 15 scritti e `ForkabilityXxDivisionTests` 3 su 3; `pnpm i18n:sync` e
    `pnpm gen:api` senza differenze; `pnpm lint`, `typecheck`, `format:check` (dopo `prettier --write` sul componente) e `i18n:check`
    (830 chiavi) verdi; `pnpm test` **711 in 98 file**; lo smoke dietro il suo lock **180/180** al primo giro (1,1 minuti, con la sua
    `pnpm build`); **`pnpm e2e:full` 59/59** (12,7 minuti, 5134, `ivaohub_e2e_e7` ricreato, dietro il lock di Mailpit) — al secondo
    tentativo: il primo è morto dopo mezzo minuto, prima di ogni spec, con il runner di Playwright uscito `0xC0000409` (lo stesso crash
    visto una volta in M3), e ha lasciato acceso il server del banco su 5134, fermato a mano —; le regole di `core-guard` dalla base di
    merge `bea8c0e`: **PASS** — solo il modulo e i documenti, e `schema.d.ts`; due note nuove.

### E8a — Nucleo: la cancellazione vede gli eventi

~~PR del nucleo che faceva leggere `EventsDbContext` a `ErasureTests`.~~ **Tolta** (piano 1.25, dal master su incarico di Carmine,
nota `2026-09-29-la-persona-cancellata-nel-nucleo`): A12a di M3 (#187) ha scelto l'opzione (c), e il test legge da solo i contesti di
ogni modulo abilitato, quindi anche quello degli eventi. Le prime righe `evt_` della lista le scrive **E2**, che crea `evt_events` con
`cancelled_by` (senza, il test va rosso), e poi ogni fase che aggiunge una colonna di persona (regole di tutte le fasi). Il vecchio
punto 2, mettersi in pari con A12a, non serve più: A12a è unita. La sezione resta perché i collegamenti a E8a non si rompano; le
altre fasi non si rinumerano.

### E8b — «Duplica», la cancellazione, il giro completo di M4a

Design §2.3-bis, §11.1, §15; note `la-vita-di-un-evento`, `i-dati-dei-membri-negli-eventi`. Branch `m4/e8b-duplicate-and-m4a-round`.

1. **«Duplica»** (`Events.Edit`): la nuova data d'inizio e un nuovo slug; una **bozza** con tutti gli orari spostati della stessa
   differenza; copia titolo, descrizione, banner, scali con la capacità, rotte e, **a scelta**, gli slot pubblici con le rotazioni;
   niente dei membri; i privati si rigenerano. Un endpoint, una transazione.
2. **`EventsPersonalData : IPersonalDataEraser`** per le righe di M4a: le prenotazioni di eventi non conclusi si cancellano (lo slot
   torna libero); quelle di eventi conclusi restano con lo pseudonimo, senza callsign, altro aeroporto e altro orario di un privato;
   quello che la persona ha fatto come staff resta con lo pseudonimo.
3. **Il giro completo di M4a** (`pnpm e2e:full`): un RFO, gli slot incollati, i privati generati, la pubblicazione; il pilota prenota
   una rotazione e un privato, ne ritira uno; l'esportazione letta con un token.
4. **`docs/FORKING.md`**: il modulo, i `positionGrants` dell'ED e di chi collabora, `kindPresets`.

**Test**: integrazione: «Duplica» sposta tutti gli orari della stessa differenza, crea una bozza, non copia nessuna riga dei membri;
la cancellazione di un pilota di prova (una prenotazione aperta sparita, una chiusa con lo pseudonimo e senza i dati del volo). Il
giro completo verde.
**Fatta quando**: il giro completo di M4a passa in locale e in CI, e un RFE si duplica su una nuova data.

**Com'è andata** (11 ottobre 2026, branch `m4/e8b-duplicate-and-m4a-round`, PR #249, nata **in coda dopo la #246** di E7, dal suo branch
a `0d766fe` — E7 non è unita, e il suo branch non si è mosso durante la fase —; **nessuna migrazione**: ogni colonna c'è da E2, E5 ed E6a):

- **Fatto**:
  1. **«Duplica»** (punto 1; design §2.3-bis): `POST /api/events/events/{id}/duplicate` (`EventsDuplicate`), in
     `Staff/EventDuplication.cs`. **La copia pura**, `EventCopy`: il nuovo evento con ogni impostazione di quello di partenza — il tipo, i
     cinque interruttori, chi organizza e il suo link, titolo, riassunto e descrizione, la visibilità, la durata di un turno, il luogo, i tre
     limiti di chi non vola —, nella stessa cura, con ogni orario spostato della differenza fra il nuovo inizio e il vecchio (la fine,
     «visibile dal», l'apertura delle prenotazioni); una bozza, mai pubblicata, non annullata, senza i segni dei job; uno scalo con la sua
     capacità, una rotta e uno slot pubblico com'erano, ai nuovi orari, nella cura della copia. **Il piano**, `EventDuplicatePlan`, letto
     prima di scrivere (`PlanAsync`): il banner solo se la libreria ha ancora il file (`DeletedAt` vuoto e `HasFile`), gli scali, le rotte
     nell'ordine in cui sono scritte, gli slot pubblici se chiesti, e se generare i privati. **Il salvataggio**, `SaveAsync`, in una
     transazione: l'evento, poi le sue righe, poi i privati con `PrivateSlotGeneration` di E7 **quando i pubblici della copia ci sono già**
     — copiati, o l'evento non ne prende —, e un rifiuto del generatore (nessuna capacità, più di 5.000) lascia la copia senza privati;
     l'indirizzo è rifiutato se un altro evento lo ha, anche quando l'indice univoco risponde nello stesso istante. **Chi duplica**:
     `Events.Edit` chiesto all'unico handler sull'evento nuovo com'è prima di essere scritto — nella cura dell'altro, con lo scope
     `events:event:0`, quindi un grant su un evento solo non duplica (E10i) —, poi il permesso dell'area di ogni riga che la copia scrive
     (`AreasWritten`: `EventRoutes.Edit` per le rotte, `EventBookings.Edit` per gli slot, copiati o generati), tutto prima di scrivere; 201
     con l'evento nuovo e il suo indirizzo. **Le regole dell'indirizzo scritte una volta**: `EventAddressRules.EventAddress`, per
     `EventWriteDtoValidator` (le due regole di prima, nello stesso ordine) e per `EventDuplicateRequestValidator`. **La pagina**: «Duplica»
     nella barra di un evento, in ogni stato, a chi ha `Events.Edit` sulla riga (`screens/events.tsx`); `EventDuplicatePage` sulla rotta
     `/staff/events/$id/duplicate`, con il form generato da `duplicateSchema` — l'inizio, proposto quello dell'evento, l'indirizzo, e «anche
     gli slot pubblici» su un evento che ne prende —, la frase che dice come si rifanno i privati su un evento che ne ha, e dopo la pagina
     della copia (`useDuplicateEvent`).
  2. **`EventsPersonalData`** (punto 2; design §11.1): `src/IvaoHub.Modules.Events/EventsPersonalData.cs`, registrato come
     `IPersonalDataEraser`. Le prenotazioni della persona di un evento **non ancora finito** si cancellano, attraverso il contesto (l'audit
     tiene che una riga è andata e il nucleo ne svuota le copie), e lo slot torna libero; quelle di un evento **finito** restano, con lo
     pseudonimo che il nucleo scrive in `booker_vid`, senza `callsign`, `other_icao`, `other_time_utc`, `unflown_excused_note` e
     `flown_session_id`. **«Finito»** si legge in un posto solo, `EventState.IsOver` (la fine passata, annullato o no), che ora usano anche
     `Of`, `IsSeen` e `Unseen`. Una coppia va o resta intera. Le righe dell'anteprima: `events:erasure.bookingsToCome` (cancellate) ed
     `events:erasure.bookingsOver` (tenute).
  3. **Il giro completo di M4a** (punto 3): `web/e2e/full/events-round.spec.ts`, due test. **Il giro dell'RFO**: il coordinatore degli
     eventi (`?as=events`) incolla nella scheda «Slot» una tabella — una rotazione di due tratte e un volo da solo —, genera i privati
     (diciassette: cinque ore di due arrivi e due partenze a Roma, meno i tre orari che i pubblici tengono lì) e pubblica, con la conferma;
     il pilota del banco prenota tutta la rotazione dal dialog di una tratta e un arrivo privato dal dialog della sua ora, e ritira una tratta
     in `/events/mine`; il programma del Gate Manager, con un token e nient'altro, legge l'esportazione — la tratta tenuta con il pilota e
     l'A20N, quella ritirata libera, l'arrivo privato con il suo volo e senza gate —; il coordinatore duplica l'RFO dalla sua pagina su una
     settimana dopo, e la bozza ha i tre pubblici ai nuovi orari e i diciassette privati generati intorno. **L'RFE del mese scorso**,
     pubblicato e finito, duplicato su una data fra venti giorni, con i suoi slot: il «fatta quando».
  4. **`docs/FORKING.md`** (punto 4): lo stato in testa (la prima parte di M4 è su `main`) e la sezione «The events module» — che cosa fa,
     il dipartimento di base, i `positionGrants` dell'ED (coordinatore e assistente, consiglieri) e di chi collabora (AOD, FOD, MD, i team dei
     FIR) sul dipartimento degli eventi, le impostazioni con `kindPresets` per prima, pagine, blocchi, mail e job, il Gate Manager, che cosa
     tiene e che cosa cancella, che cosa non fa ancora.
  5. **I test**: `EventsDuplicationTests` (unità, 6: la copia prende ogni impostazione e sposta ogni orario, è una bozza; **nomina ogni
     colonna dell'evento**, così una colonna nuova si decide lì; il banner che la libreria non ha più resta indietro; le date facoltative
     vuote restano vuote; scali, rotte e slot com'erano; le aree che la copia chiede). `EventsDuplicateTests` (integrazione, 3; VID
     **761063**, il coordinatore di E6b, riusato, e **761098** come collaboratore con i grant del test; scali `XEJ1`–`XEJ3`, tipi
     `XEJA`/`XEJB`, slug `evt-test-e8b-dup-…`): un RFO con due scali, due rotte, una rotazione e i privati, pubblicato e prenotato, duplicato
     su trenta giorni dopo e due ore e un quarto prima — le righe uguali ai nuovi orari, i privati quelli di partenza spostati, nessuna
     prenotazione, nessuna voce di calendario, l'uso del banner per sempre —; senza i pubblici niente privati, e «Genera» li fa; un evento
     che non prende pubblici, del mese scorso, pubblicato, annullato e finito, con il banner eliminato, copiato come bozza con i privati e
     senza banner; uno senza capacità copiato senza privati; chi duplica — un membro e un grant su un evento solo 403, un visitatore 401,
     `Events.Edit` sul dipartimento senza `EventRoutes.Edit` 403 su un evento con rotte e 201 su uno senza, con le rotte e senza
     `EventBookings.Edit` 403 con gli slot e 201 senza —, e i rifiuti dell'indirizzo e dell'inizio, e il 404. `EventsErasureTests`
     (integrazione, 1; VID **761098**, la persona cancellata, e **761015**, il superadmin; slug `evt-test-e8b-erase-…`): quattro eventi
     scritti dall'installazione — da venire, finito, annullato da venire, annullato e finito —, l'anteprima e la cancellazione con le stesse
     righe, la pagina con gli slot di nuovo liberi, le prenotazioni tenute senza volo, nota e sessione, il lavoro come staff con lo
     pseudonimo e le sue parole, niente dei voli privati nell'audit, una seconda cancellazione che non trova niente. Vitest: il form di
     «Duplica» in `schemas.test.ts`. Il giro completo, sopra.
- **Scelte e scostamenti** (comportamento che il design non dice: nota nuova `decisions/2026-10-11-duplica-e-la-cancellazione-negli-eventi.md`,
  **«Proposta»**, con **due domande** a Carmine sull'[issue #248](https://github.com/SkyMistery/Ivao-Italy-Hub/issues/248), aperta
  all'inizio della fase perché il codice ne dipende; il dettaglio è nella nota): sedici letture. Le due domande: **gli slot privati di
  «Duplica»** — raccomandata e scritta la (A′): generati con la copia quando i suoi pubblici ci sono già, altrimenti lasciati a «Genera» —
  e **quando è concluso un evento annullato** — raccomandata e scritta la (i): quando passa la sua fine, come ogni altro. Le altre da
  guardare: **la nuova data d'inizio è un istante**, non un giorno; **il banner si copia finché la libreria lo ha**, la descrizione com'è;
  **chi duplica chiede anche le aree delle righe che la copia scrive**, come per eliminare (E4); **il tipo non si sceglie di nuovo**;
  **una prenotazione tenuta perde anche la nota dello staff e la sessione della rete**, oltre al volo privato (il design dice «senza i dati
  del volo privato e senza note»; la sessione la lega alla persona sul tracker, come quella di un volo dei tour). **Gli endpoint scritti a
  mano**: uno, «Duplica» (§2.3-bis: «un solo endpoint»). Nessuna lettura nuova.
- **Trovato, e scritto per chi viene dopo**: ⚠️ **i VID di prova degli eventi sono finiti** — nel codice di ogni ramo restavano liberi solo
  761015 e 761098 (verificato con `git grep` su ogni ramo remoto e nei file non ancora spinti di ogni worktree), e per gli altri ruoli
  E8b riusa il coordinatore di E6b, già unita —; ⚠️ **nessun worktree, e nemmeno la cartella principale, ha `tiles/basemap.pmtiles`**: il
  giro completo gira senza, le mappe disegnano il fondo vuoto; ⚠️ un campo `datetime` del form generato è in UTC (`SchemaForm` scrive
  `${written}:00Z`); ⚠️ commentata la registrazione dell'eraser per una prova, la build cade su `IDE0005` (la `using` di
  `IvaoHub.Core.Privacy` non serve più): la prova tiene la `using` con un `typeof`.
- **Al contrario** (11 ottobre 2026; il codice rimesso poi com'era, toccato e ricompilato, e le due classi di nuovo 4/4): senza
  l'eraser registrato l'anteprima non ha le righe degli eventi (`Assert.Equal() Failure: Collections differ`, `Actual: []`); con i privati
  generati sempre, la copia di un RFO senza i suoi pubblici ne ha (`Assert.Empty() Failure: Collection was not empty`); con gli slot
  copiati senza spostare gli orari, `2026-10-31T17:30` invece di `2026-11-30T15:15`; con un evento annullato mai «finito», la cancellazione
  toglie cinque prenotazioni invece di quattro; con le prenotazioni tenute senza svuotarle, la sessione della rete resta (`987654` invece
  di `null`).
- **Verificato, in locale** (11 ottobre 2026, sull'ultima testa): `dotnet build IvaoHub.sln` e `-c Release`, come la CI, senza avvisi né
  errori; `dotnet format --verify-no-changes` sui nove file C# della fase; unità **1224/1224**; **integrazione intera senza filtro 540/540**
  (6,4 minuti; le quattro in più sono di E8b), e le due classi nuove da sole 4/4; i test di spina dorsale lanciati da soli dagli assembly
  di Release, `ArchitectureTests` 15 su 15 e `ForkabilityXxDivisionTests` 3 su 3; `pnpm gen:api` e `pnpm i18n:sync` senza differenze;
  `pnpm lint`, `typecheck`, `format:check`, `i18n:check` (822 chiavi) verdi; `pnpm test` **692 in 95 file**; `pnpm build` verde; lo smoke
  dietro il suo lock **180/180** al primo giro (1,0 minuti); la spec nuova da sola, prima, **2/2** al primo giro sul banco
  `http://127.0.0.1:5136` (`ivaohub_e2e_e8b` ricreato prima); **`pnpm e2e:full` 61/61 al primo giro** (11,9 minuti, il suo worker
  solo) sullo stesso banco, `ivaohub_e2e_e8b` ricreato di nuovo, dietro il lock di Mailpit, preso solo per il giro. Le regole di
  `core-guard` in PowerShell dalla base di merge `0c2f85a`: **PASS** — nessun file del maintainer né del nucleo (solo `schema.d.ts`,
  generato); tre note nuove, due di E7 e una di E8b.
- **Sul banco, a mano** (11 ottobre 2026, il banco della fase riacceso su 5136 senza ripubblicare, il lock di Mailpit tenuto per tutto il
  tempo): nel pannello del browser, come il coordinatore degli eventi e in italiano, un RFO del mese scorso con il suo scalo; «Duplica»
  nella barra, la pagina con la frase sugli slot privati, l'inizio proposto (con l'ora della divisione sotto), l'indirizzo e «Anche gli
  slot pubblici» acceso; «Duplica» apre la bozza nuova, con la barra di una bozza. I due eventi tolti dopo, il banco spento.
- **Dopo l'apertura della PR, chiesto da dalberone** (11 ottobre 2026, guardando il banco di E7; arrivato attraverso la sessione che
  coordina):
  1. **`/events/mine` vuota dice «Nessuna prenotazione»** («No booking»), non più «Ancora nessuna prenotazione» («No booking yet»): a un
     pilota che ha appena ritirato la sua sola prenotazione, quell'«ancora» parlava di una prenotazione che aveva appena avuto. Le frasi di
     una lista vuota descrivono.
  2. **La testa della pagina di un evento**, con il disegno di dalberone (nota nuova `decisions/2026-10-11-la-testa-della-pagina-di-un-evento.md`,
     **«Proposta»**, con **una domanda** a Carmine in [un commento sulla #249](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/249#issuecomment-6108168944): cambia
     l'ordine del design §7.1 e la riga «Prenotazioni» decisa con E6b). Sotto titolo e riassunto **due righe corte** al posto dei fatti in
     righe con l'etichetta — quando, in UTC e nell'ora della divisione («21 nov 2099 · 17:00–21:00Z (18:00–22:00 LT)»); le prenotazioni
     come **badge** (aperte; «Prenotazioni dal …» con accanto il conto alla rovescia di E6b; chiuse), gli scali come codici con il nome al
     passaggio del mouse, chi organizza solo quando non è la divisione, con la sua pagina —; il badge dello stato sopra il titolo tolto,
     quello del tipo tenuto; «Ogni slot si prenota fino al suo off block» sotto il titolo «Slot»; **gli slot subito dopo la testa**, poi
     gli slot privati, in fondo la descrizione e le rotte. In `screens/EventHead.tsx` (nuovo), `BookingOpening.tsx` (il badge; il conto
     com'era), `public.tsx`, `EventSlots.tsx`; gli orari della testa e lo stato delle prenotazioni come dati, in `cards.ts` (`headSpan`,
     `headMoment`) e `bookingTimes.ts` (`bookingStage`). Le parole: nuove `public.organizedBy.*`, `public.booking.opensOn`, `open`,
     `closed`; tolte `public.when`, `public.booking.title`, `opensAt`, `openSince`, `closedCancelled`, che nessuno legge più. **I test**:
     Vitest della riga (`EventHead.test.tsx`, 6: l'organizzatore taciuto per la divisione e detto per un'altra divisione e per la rete, il
     momento e il conto, chiuse, un online day senza badge e senza puntino), dell'ordine della pagina (`public.test.tsx`), degli orari e
     dello stato (`cards.test.ts` 4 in più, `bookingTimes.test.ts` 2 in più).
     **Le spec di altre fasi che leggevano le righe vecchie**, cambiate in dove leggono e non in che cosa controllano: la smoke
     `events-public.spec.ts` — di E4, quando, gli scali e chi organizza ora nella testa, e la descrizione sopra le rotte; di E6b, il momento,
     il conto e «aperte» nella testa, «fino al suo off block» negli slot — e il giro `full/events-bookings.spec.ts` di E6b («aperte» nella
     testa). ⚠️ **Due righe di E4 leggevano il badge dello stato sulla pagina**, che non c'è più: su un evento annullato «Cancelled» diventa
     «Prenotazioni chiuse» nella testa (la fixture di quel test prende un'apertura delle prenotazioni, perché la testa abbia che cosa
     dire), e «Ended» sulla pagina che vede solo lo staff è tolta — lo dice l'avviso dello staff, che il test legge già nella riga prima.
  3. **Misurata a 375 px** con uno spec usa e getta su una porta sua (4189), in italiano e in inglese, con le prenotazioni da aprire (il
     badge più lungo, il conto e chi organizza, con la sua pagina) e aperte: niente dell'articolo esce dai 343 px utili; le due righe vanno
     a capo fra un fatto e l'altro, mai dentro l'ora locale né dentro il conto, e il puntino resta con il fatto che lo segue; con le
     prenotazioni aperte la seconda riga sta in una, «[Prenotazioni aperte] · XXAA · XXBB», e il titolo «Slot» comincia a 465 px
     dall'alto. Guardata anche a 1280 px. Lo spec e la sua configurazione tolti prima del commit.
  4. **Trovato**: ⚠️ a 375 px **la pagina scorre di lato per il menu del sito** (781 px: il `NAV` della testata del nucleo, nella fixture
     della smoke) — fuori dall'articolo, già così prima, e non di questa fase.
  5. **Al contrario** (rimesso poi com'era): con le rotte di nuovo sopra gli slot, il test dell'ordine cade (`expected false to be true`);
     con chi organizza detto anche per la divisione, due test della riga cadono.
  6. **Verificato, in locale, sulla testa nuova** (nessun file C#): `pnpm lint`, `typecheck`, `format:check`, `i18n:check` (824 chiavi)
     verdi; `pnpm i18n:sync` senza differenze; `pnpm test` **705 in 97 file**; `pnpm build` verde; lo smoke dietro il suo lock **180/180**
     al primo giro (59 secondi); **`pnpm e2e:full` 61/61 al primo giro** (12,6 minuti, il suo worker solo) sul banco
     `http://127.0.0.1:5136`, `ivaohub_e2e_e8b` ricreato, dietro il lock di Mailpit; le regole di `core-guard` dalla base di merge
     `0c2f85a`: **PASS**, con quattro note nuove (due di E7, due di E8b).
- **La revisione e le risposte di Carmine** (11 ottobre 2026, sera):
  - **[I rilievi del revisore sulla #249](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/249#issuecomment-6113085816)**: approvabile,
    niente da correggere; cinque punti bassi, presi tutti perché costano poco (sotto).
  - **[Le risposte sull'issue #248](https://github.com/SkyMistery/Ivao-Italy-Hub/issues/248#issuecomment-6113460643)**: la (A′) e la (i),
    come scritte; la nota `2026-10-11-duplica-e-la-cancellazione-negli-eventi` è **decisa**, con le risposte e i punti della revisione
    nel suo §6.
  - **[Le risposte sulla #249](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/249#issuecomment-6113461471)**: 1. la testa è la (A),
    sapendolo — l'ordine del design §7.1 e la riga «Prenotazioni» di E6b cambiano, e che la pagina non dica più «in corso» né da quando
    le prenotazioni sono aperte è accettato —, **con un cambio: i nomi degli scali leggibili senza mouse**, come sceglie chi
    contribuisce, mai una seconda copia di `Hint`. 2. **Il buco dell'audit** (il punto 7 del revisore: le righe dell'audit di una
    prenotazione ritirata o tolta prima della cancellazione tengono il volo privato) è **una fase del nucleo di M4**, con la sua PR e
    una nota, unita prima che le prenotazioni si aprano su un'installazione vera: **non di E8b**; è **E10n** (#251,
    `[ErasedWith(nameof(BookerVid))]`), e dopo il suo merge E8b segna le cinque colonne che la sua cancellazione svuota, con un test.
    La nota `2026-10-11-la-testa-della-pagina-di-un-evento` è **decisa**, con la risposta e la scelta nel suo §6.
  - **Fatto**: 1. **i nomi degli scali nella testa** con `Hint`, il pezzo della pagina degli slot — esportato da `EventSlots.tsx`,
    dove resta, non copiato —: il codice di uno scalo che l'hub conosce è un bottone, con il nome al passaggio del mouse, al focus della
    tastiera e al tocco di un telefono, che si chiama per chi legge lo schermo con il codice e il nome («XXAA · Smoke Airport A»); il
    codice di uno che l'hub non conosce più resta da solo. Scelto invece del nome accanto al codice perché la riga resta quella del
    disegno (« · LIRF») e quel pezzo apre già al tocco. 2. **L'eraser** lascia fuori una prenotazione il cui evento non c'è più, come il
    join dell'anteprima (`TryGetValue`): le due dicono le stesse righe (punto 1). 3. **`docs/events-bookings-export.md`** dice che cosa dà
    l'esportazione dopo una cancellazione: le prenotazioni di un evento finito con `booked_by` negativo e, su uno slot privato, senza
    callsign, altro aeroporto e orario lì (punto 2). 4. **«Duplica» dice perché la copia non ha i suoi slot privati**: la risposta 201 è
    ora `EventDuplicatedDto` — l'evento nuovo e, quando il generatore ha rifiutato, la sua chiave (`privateSlotsNotGenerated`) —, e la
    pagina, invece di aprire la copia, lo dice con le parole del rifiuto e un bottone «Apri la copia» (punto 3). 5. **Un nuovo inizio
    che sposterebbe un orario dell'evento fuori dal calendario** — gli anni 1000–9999 di una colonna DATETIME — è rifiutato sul suo
    campo (`events:errors.duplicateOutOfCalendar`, `EventCopy.MovesWithinTheCalendar`), non più un 500 (punto 4). 6. **Il test della
    cancellazione** guarda anche il callsign della partenza collegata (`XEJ804`) e la riga «erased» dell'audit di ognuna delle quattro
    prenotazioni che vanno, senza niente di loro (punto 5). Il punto 8 del revisore (la descrizione copiata com'è) non ha avuto
    risposta: resta la lettura 4 della nota.
  - **I test**: `EventHead.test.tsx` 7 (uno in più: il nome al focus e al tocco); la smoke prende il nome al focus nel test della
    pagina di E4 e, nel blocco «on a phone», al tocco; `EventsDuplicationTests` 7 (il calendario); `EventsDuplicateTests` con la
    risposta nuova, il perché dei privati non generati e l'inizio fuori dal calendario; `EventsErasureTests` con la partenza collegata e
    le righe «erased».
  - **Al contrario** (rimesso poi com'era, toccato e ricompilato, la classe di nuovo 3/3): senza il controllo sul calendario la copia
    a fine 9999 risponde 500; senza la chiave del rifiuto la copia senza capacità risponde `null` invece di `events:errors.noCapacity`.
  - **Verificato, in locale** (11 ottobre 2026, sera): `dotnet build` Debug e Release senza avvisi; `dotnet format --verify-no-changes`
    sui sette file C# toccati; unità **1225/1225**; `ArchitectureTests` 15/15 e `ForkabilityXxDivisionTests` 3/3 dagli assembly di
    Release; `EventsDuplicateTests` ed `EventsErasureTests` 4/4; `pnpm gen:api` e `pnpm i18n:sync` senza altre differenze; `pnpm lint`,
    `typecheck`, `format:check`, `i18n:check` verdi; `pnpm test` **706 in 97 file**; `pnpm build` verde; lo smoke dietro il suo lock
    **181/181** al primo giro (1,3 minuti). L'integrazione intera e `pnpm e2e:full`: dopo il merge della testa nuova di E7, sotto.
  - **I merge**: `main` a `bea8c0e` (la #238 di E10k; in conflitto solo `HANDOFF-M4.md`), poi **la testa nuova di E7** a `7a847a8`,
    dopo la sua revisione (di nuovo solo `HANDOFF-M4.md`). ⚠️ **Il generatore di E7 è cambiato sotto «Duplica»**: dalla revisione della
    #246 prende la riga dell'evento `FOR UPDATE` in una transazione **sua**, e risponde con tre valori. «Duplica» lo chiama dentro la
    transazione che scrive la copia, e la connessione rifiutava la seconda: **ogni copia che genera i suoi privati rispondeva 500**
    («The connection is already in a transaction», provato sul commit di merge: le due classi che duplicano con i privati cadono). Ora
    **il generatore si unisce a una transazione già aperta** — il blocco e le scritture sono suoi, e chi lo chiama fa il commit —, e da
    solo, come «Genera», apre e chiude la sua come prima: «Duplica» resta una transazione sola, il generatore compreso, come l'ha letta
    la revisione. Il merge porta solo la lettura dei tre valori; l'unione alla transazione è un commit suo, perché si veda.
  - **Verificato, in locale, sulla testa dopo i due merge** (11–12 ottobre 2026): `dotnet build` Debug e Release senza avvisi;
    `dotnet format --verify-no-changes` sui dieci file C# del tratto; unità **1227/1227**; **integrazione intera senza filtro 547/547**
    (7,0 minuti); `ArchitectureTests` 15/15 e `ForkabilityXxDivisionTests` 3/3 dagli assembly di Release; `pnpm gen:api` e
    `pnpm i18n:sync` senza differenze; `pnpm lint`, `typecheck`, `format:check`, `i18n:check` (833 chiavi) verdi; `pnpm test` **726 in
    100 file**; `pnpm build` verde; lo smoke dietro il suo lock **181/181** al primo giro (1,2 minuti). **`pnpm e2e:full`**, sul banco
    `http://127.0.0.1:5136` con `ivaohub_e2e_e8b` ricreato ogni volta, dietro il lock di Mailpit: **la prima corsa 60/61** (12,0
    minuti) — la spec di E7 `events-private.spec.ts:159` non ha trovato il titolo della pagina del pilota in cinque secondi: il browser
    ha caricato la pagina e i suoi asset e poi, per cinque secondi, non ha chiesto niente (nessuna `/api/me` nel log del server), un
    inceppamento sotto carico —; la spec da sola, `--repeat-each 3`, **3/3**; **la seconda corsa intera 61/61** (11,7 minuti). Le regole di
    `core-guard` dalla base di merge `bea8c0e`: **PASS**, con quattro note nuove.
- **La seconda lettura e la coda** (12 ottobre 2026): il revisore, [alla seconda lettura](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/249#issuecomment-6119780940),
  **niente più da correggere**; la #246 di E7 è unita; poi [ha chiesto una coda sola](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/249#issuecomment-6120884494),
  **#242 → #250 → #252 → #251 → #249 → #239**, perché ogni unione rimetteva in conflitto le altre sulla testa di `HANDOFF-M4.md`. E8b è
  la quinta, **in coda dopo la #251** di E10n:
  1. **Il merge della testa di E10n** `b4ea56e` (con E10m, E10l, E4c e `main` ad `a75ed6c`, E7 compresa): in conflitto solo
     `HANDOFF-M4.md` — il paragrafo e il blocco di E8b in cima, quelli di E10n, E10m, E10l ed E4c sotto —; `public.tsx` ed `events.tsx`
     si sono uniti da soli, i metadati della pagina di E4c accanto alla testa di E8b.
  2. **I segni** (`e35e35b`): `[ErasedWith(nameof(BookerVid))]` sulle cinque colonne della prenotazione che `EventsPersonalData`
     svuota — `Callsign`, `OtherIcao`, `OtherTimeUtc`, `UnflownExcusedNote`, `FlownSessionId` —, la riga che la nota di E10n (§4) chiede
     agli eventi: una prenotazione ritirata o tolta prima della cancellazione del suo pilota è una riga che nessun eraser trova, e il
     nucleo le svuota nelle sue copie dell'audit. Nessuna migrazione: il segno non è nel modello di EF.
  3. **Il test** (`159e635`, in `EventsErasureTests`): un arrivo privato con le cinque colonne scritte, ritirato prima della
     cancellazione; dopo, le sue due copie dell'audit (`created`, `deleted`) restano, con lo pseudonimo, l'aereo e lo slot, e senza le
     cinque (le chiavi del JSON sono i nomi delle proprietà); né il nominativo né la nota restano nell'audit. **Al contrario** (rimessi
     poi, toccati e ricompilati, la classe di nuovo 2/2): senza i cinque segni il test cade, «Callsign is still in the audit: XEJ841».
     `ErasedAuditTests` di E10n legge i segni di ogni contesto, i nostri compresi: 6/6.
  4. **Verificato, in locale, sulla testa in coda**: `dotnet build` Debug e Release senza avvisi; `dotnet format --verify-no-changes` sui
     file C# degli eventi; unità **1237/1237**; **integrazione intera senza filtro 561/561** (8,0 minuti); `ArchitectureTests` 15/15 e
     `ForkabilityXxDivisionTests` 3/3 dagli assembly di Release; `pnpm gen:api` e `pnpm i18n:sync` senza differenze; `pnpm lint`,
     `typecheck`, `format:check`, `i18n:check` (838 chiavi) verdi; `pnpm test` **743 in 102 file**; `pnpm build` verde; lo smoke dietro il
     suo lock **181/181** al primo giro (1,2 minuti); **`pnpm e2e:full` 61/61 al primo giro** (12,4 minuti) sul banco `http://127.0.0.1:5136`, `ivaohub_e2e_e8b`
     ricreato, dietro il lock di Mailpit. Le regole di `core-guard`: dalla base di merge con `main` `a75ed6c`, **PASS** — i file del
     nucleo sono delle fasi sotto nella coda (E10l, E10m, E10n), ognuna con la sua nota —; sul solo tratto di E8b, dalla testa di E10n,
     **PASS** senza nessun file del nucleo, con le due note di E8b.
- **Non verificato**: la CI della testa (la dice la PR); una cancellazione vera, di una persona con prenotazioni vere, sull'installazione
  di prova; il banner di un evento eliminato davvero dal job `media-expiry` (il test scrive un file con `DeletedAt`, senza file sul
  disco); la copia di una descrizione con immagini eliminate (si copia com'è scritta); la pagina di «Duplica» e la testa della pagina
  di un evento lette da un lettore di schermo vero (i puntini nascosti, i nomi degli scali nei bottoni); la testa su un telefono vero
  (misurata nel Chromium di Playwright a 375 px, il tocco provato con `hasTouch`).

### E9 — Fuori dal repository: il Gate Manager, il primo evento, `ivao-booking` spento

Design §7.4, §17.2 n.7; nota `i-tre-blocchi…`. Nessuna PR in questo repository.

**Cambiata il 18 ottobre 2026** (Carmine, in chat al master; nota `2026-10-18-il-gate-manager-nell-hub`, piano 1.38): il Gate Manager di
oggi è provvisorio e **non si collega all'hub**; si rifà da zero **nel modulo Eventi**, in una fase nuova dopo tutte le altre di M4, in
parallelo ai test, dal suo design (la riga «Il Gate Manager nell'hub» della tabella). L'esportazione di E5 resta un contratto pubblico,
senza più il suo primo cliente. Restano a E9:

1. ~~**Il Gate Manager legge l'hub**~~ — **tolto**.
2. **I test sull'installazione di prova** — la prima prenotazione di prova di Carmine, il giro completo —, dopo che gli eventi sono chiusi
   (le fasi aperte ed E10r).
3. **Il primo evento vero fatto sull'hub**, in produzione (nota `2026-10-18-la-produzione`).
4. **`ivao-booking` spento** e il **301 verso `/events`**: lo fa Carmine.

⚠️ **Prima di E9**: l'hub **in produzione** (piano §15 punti 2c e 3: il nome e il posto della produzione non sono ancora decisi) e, nel
nucleo, **il recupero dei giri persi dei job** (nota `2026-09-28-i-job-quando-passenger-spegne-l-hub`): senza, su un Passenger che
dorme, il promemoria del giorno prima può non partire. **Il recupero lo porta E10j** (sotto); in produzione serve anche l'operazione
pianificata dell'host che chiama `POST /api/jobs/run` (`docs/DEPLOYING.md`).
**Fatta quando**: `booking.it.ivao.aero` risponde con il 301, dopo il primo evento vero sull'hub. ~~e il Gate Manager legge le
prenotazioni dall'hub~~

**Com'è andata**: *(a fase chiusa)*

### E10a — Nucleo: le sessioni del tracker senza VID

Design §5.1, §9.1, §13 n.2; nota `dopo-l-evento-e-gli-award`. Branch `m4/e10a-tracker-without-vid`. **PR del nucleo**, con la sua
nota.

1. **`IvaoSessionQuery`** con il VID **facoltativo**: le sessioni per aeroporto (`departureId`, `arrivalId`) e finestra, a pagine
   (la documentazione dice `perPage` fino a 100, il client ne chiede 50, «what the API was measured to accept», `IvaoTracker.cs`: la
   misura è di E10a) **oltre il tetto di oggi di 200**, con un limite dichiarato da chi chiama (il job lavora a lotti).
2. **Il tipo di connessione** (`connectionType`: `PILOT`, `ATC`) come filtro e nel DTO (E0, «Trovato», punto 6).
3. **Misurato con il token vero**, prima del codice: se il token dell'applicazione basta a ogni lettura, i limiti di chiamate, la forma
   di una pagina senza VID. Le fixture con una modalità nuova di `tools/record-ivao-fixtures.mjs`, con le persone tolte.

**Test**: unit sul lettore con le fixture (pagine, pagina vuota, errore a metà); integrazione: i tour, che usano il VID, invariati.
**Fatta quando**: le sessioni di un aeroporto in una finestra si leggono a pagine, e le misure sono nella nota.

**Com'è andata** (30 settembre 2026, branch `m4/e10a-tracker-without-vid`, PR #210, del nucleo senza coda, da `main` a `c107c98`):

- **Misurato prima del codice** (nota nuova `2026-09-30-il-tracker-senza-vid`, §2), con il token dell'applicazione e script fuori dal
  repository che stampano solo forme, conteggi e tempi: **il token dell'applicazione basta** per ogni lettura (senza VID, per VID con
  `connectionType`, piani e tracce di una sessione trovata senza VID); `perPage` fino a **100** (101 → 400); la finestra filtra
  **l'inizio** della sessione, estremi compresi; un aeroporto da solo si trova in **una revisione qualunque** del piano, due insieme
  nella **stessa**; i tipi di connessione sono `PILOT`, `ATC`, `OBS`, `FOLME`; ogni riga porta l'oggetto `user` con **nome e
  cognome**; nessun rate limit dichiarato, il gateway rinuncia a 15 s; e **la pagina con l'ultima riga di una domanda per aeroporto
  costa a IVAO ~10–11,5 s**, piena o no (le altre 0,2–0,6 s, per VID 65–118 ms), e dieci insieme ricevono 504. Sul codice di `main`
  la pipeline dell'hub tagliava ogni tentativo a 10 s: una ricerca per aeroporto finiva sempre in una `TimeoutRejectedException`
  lanciata dopo 30 s.
- **Fatto** (scelta tecnica, nessuna domanda nuova):
  - `IvaoSessionQuery` con il **VID facoltativo**, `ConnectionType` (`IvaoConnectionType`: `Pilot`, `Atc`, `Observer`,
    `FollowMe`) e il **`Limit` di chi chiama** (`init`, almeno 1, predefinito 200, il tetto di prima); `PageSize` 100 e `PerPage`
    (`min(100, Limit)`); `IvaoTrackerSessionDto.ConnectionType`, una proprietà `init`;
  - nel lettore unico, **il giro delle pagine** (`IvaoTrackerReader.ReadPagesAsync`: dalla più recente, senza doppioni, fino
    all'ultima pagina, a una pagina vuota o al limite; `null` se una pagina manca) e **la regola del tracker** (`Answers`); il client
    vero chiede le pagine con `ReadOrNothingAsync`, quello delle fixture risponde senza VID da `tracker-airport-<ICAO>.json` con la
    regola e l'ordine di IVAO;
  - **il gestore del client dei dati aspetta 20 s per tentativo** (più dei 15 del gateway di IVAO), campiona l'interruttore su 40 s
    (la sua regola: almeno due tentativi), e il totale resta 30 s;
  - `tools/record-ivao-fixtures.mjs --sessions-at <ICAO> <from> <to> <firstVid> <lastVid>`, con le persone tolte (l'oggetto `user`,
    una VID per membro, i callsign dei piloti, gli identificativi rinumerati) e un ultimo controllo che non scrive se resta una VID
    vera o un nome; il tentativo ripetuto delle postazioni diventa di tutte e due le modalità (`getPatiently`);
  - **le fixture** `tracker-airport-LIRF.json` e `tracker-pages-LIRF.json`: LIRF, una sera fra le 16:00 e le 17:59:59 UTC (dopo la
    revisione spostata sul 1° gennaio 2001: qui sotto), 10 sessioni
    di 9 membri come VID 761020–761028 (uno collegato due volte, un volo di 38 s, la torre, e un piano passato da LIPZ→LIRF a
    LIRF→LICR); la loro sezione in `tests/fixtures/ivao/README.md`;
  - **i test**, di unità: `IvaoTrackerWithoutVidTests` (16: le pagine registrate, la finestra vuota, la pagina vuota, l'errore a
    metà, il limite, oltre 200, i doppioni, la regola misurata, le parole del tracker, il client delle fixture, e il client vero con
    un IVAO recitato dal test — la domanda senza `userId` a pagine da 100, e una pagina che non arriva che dà `null`) e
    `IvaoApiTimeoutTests` (1: il tempo per tentativo e la regola del gestore).
- **Scostamenti** dal piano e dal design, ognuno nella nota:
  1. ⚠️ **Il tempo per tentativo del client di IVAO passa da 10 a 20 s per tutte le chiamate** (nota §3.4): il piano non lo
     chiedeva, ma senza nessun aeroporto si legge. Il totale resta 30 s, quindi una chiamata che non risponde costa quanto prima.
  2. ⚠️ **Una ricerca del tracker a cui IVAO non risponde affatto ora dà `null` invece di lanciare** (nota §3.2): per i tour,
     «tracker non disponibile» invece di un 500 — quello che il commento dell'interfaccia prometteva già.
  3. **Le pagine da 100 anche per i tour**, e il client delle fixture ordina dalla più recente con la regola delle revisioni: per le
     fixture dei tour il risultato non cambia (nessuna loro sessione ha aeroporti diversi fra una revisione e l'altra: controllato).
  4. **Le fixture tolgono più della persona** di quelle dei tour — i callsign dei piloti e gli identificativi —, perché sono
     sconosciuti (nota §3.5).
  5. **Nessun test d'integrazione nuovo**: «i tour invariati» sono i loro test, che ci sono, verdi e non toccati; la domanda senza VID
     del client delle fixture — lo stesso oggetto che serve il banco — è provata in unità.
- **Trovato, e scritto per chi viene dopo** (E13a):
  1. ⚠️ **Ogni domanda per aeroporto che trova qualcosa costa ~10,5 s, e due lente insieme ricevono 504**: il job chiede una domanda
     alla volta, poche per giro.
  2. ⚠️ **La finestra è sull'inizio della sessione**: per chi era già connesso all'inizio dell'evento, `FromUtc` va allargato.
  3. ⚠️ **«Partenza o arrivo» sono due domande**: chiesti insieme, i due aeroporti vogliono la stessa revisione; una sessione che
     torna da tutte e due si conta una volta (`Id`).
  4. ⚠️ **Il DTO porta gli aeroporti della prima revisione**: la sessione trovata per la partenza da LIRF può dire LIPZ.
  5. **`callsign` filtra per l'inizio del nominativo** (misurato, non usato): se un giorno servirà chi ha aperto una postazione senza
     conoscerne il VID.
- **Verificato, in locale** (30 settembre 2026, sul branch, prima del commit dei documenti): `dotnet build` senza avvisi; unità
  **902/902** (17 nuove); **integrazione intera senza filtro 430/430** (6,9 minuti); `dotnet format --verify-no-changes` sui sette
  file C#; in `web/` `pnpm lint`, `typecheck`, `format:check`, `i18n:check` verdi, `pnpm test` 594 in 80 file, `pnpm gen:api` senza
  differenze. Due prove al contrario: con il campionamento dell'interruttore a 30 s la lettura delle opzioni lancia
  (`IvaoApiTimeoutTests` rosso), e con `ReadAsync` al posto di `ReadOrNothingAsync` il test della pagina che non arriva cade con
  l'eccezione. **Contro IVAO vero**, con un programma fuori dal repository costruito su `AddIvaoIntegration()` (non un test): sul
  codice di `main` la ricerca per aeroporto finisce in una `TimeoutRejectedException` dopo 30 s; sul codice nuovo gli arrivi di LIRF
  in una sera (13) in 12,0 s, le partenze di EDDF in una settimana (**305**, oltre 200) in 12,6 s, con `Limit` 250 in 1,75 s, e una
  ricerca per VID come quelle dei tour in 118 ms. Le regole di `core-guard` rifatte in PowerShell sul diff dalla base: nessun file
  del maintainer, sette del nucleo, la nota nuova.
- **Dopo il merge di `main`** (E10b, #208, unita mentre questa PR partiva; la PR era nata in conflitto, e la sessione di coordinamento
  ha chiesto il merge perché la CI girasse): il conflitto era solo in `HANDOFF-M4.md`, l'intestazione e la cima di «Lo stato»,
  tenuti tutti e due i paragrafi con E10a sopra; `10` si è unito da sé. Rifatti: build senza avvisi, unità **902/902**,
  **integrazione intera senza filtro 435/435** (7,5 minuti, i test di E10b compresi), le regole di `core-guard` dalla base nuova
  (uguali: sette file del nucleo, la nota). Il web non è toccato dal merge.
- **Dopo la revisione** ([osservazioni del revisore sulla #210][r210], «approvabile dopo due correzioni»; fatte il 1° ottobre 2026):
  1. **Le fixture su un giorno inventato**: la data vera, al secondo, con l'aeroporto, ritrovava su IVAO le sessioni vere, e con
     loro VID e nome. Lo script sposta tutta la sera sul **1° gennaio 2001** (il tracker non ha sessioni nel 2001: misurato, 0 in
     tutto l'anno; lo stesso giorno delle prenotazioni di E15a), ogni istante con lo stesso scarto, e toglie `rating`, `serverId` e
     `software*`; il suo controllo finale rifiuta i campi tolti e i giorni veri. Registrata di nuovo dalla stessa finestra: stesse
     sessioni, stesse VID, stessi identificativi. I test leggono il giorno nuovo, e uno controlla la data e i campi nel file. La data
     vera è tolta anche da questi documenti. ⚠️ **La prima registrazione resta nella storia del branch** (il commit `92c7a84`, il suo
     messaggio e il primo «Com'è andata» hanno la data vera, e le fixture di allora `rating`, `serverId` e il software): la storia
     spinta non si riscrive, e come unire la #210 è una scelta del master; scritto sulla PR.
  2. **Un tetto sul `Limit`**: `MaxLimit` = 1000, tenuto dal nucleo nell'`init`, con il suo test.
  3. **Carmine ha detto sì** alle due domande del revisore — i 20 s per tentativo (campionamento 40, totale 30) e `null` per la
     ricerca dei tour quando IVAO non risponde ([risposta sulla #210][ok210]) —, registrato nella nota (§6).
  4. **`main` unito di nuovo** (E10e #206, il passaggio dei tour al calcolo del nucleo #211, E10d #205): il conflitto era solo in
     `HANDOFF-M4.md`; l'intestazione di E10a tiene anche lo stato di `main`, e restano i paragrafi di tutte le fasi. Rifatti: build
     senza avvisi, unità **920/920**, **integrazione intera senza filtro 437/437** (7,8 minuti), in `web/` `pnpm lint`,
     `typecheck`, `format:check`, `i18n:check` verdi, `pnpm test` 594, `pnpm gen:api` senza differenze, `dotnet format` sui file
     toccati, le regole di `core-guard` (sette file del nucleo, la nota). E15a (#207) è ancora aperta: se entra prima, si unisce di
     nuovo.
  5. **`main` unito ancora, dopo E2** (#209), come ha chiesto il revisore
     ([commento sulla #210](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/210#issuecomment-5926812818)), con lo strumento
     dell'app che porta il branch al passo con la base: il conflitto era di nuovo solo in `HANDOFF-M4.md`, tenuti i paragrafi di E10a
     ed E2 e nell'intestazione lo stato di tutte e due. Rifatti: build senza avvisi, unità **954/954**, **integrazione intera senza
     filtro 441/441** (5,6 minuti, i test di E2 compresi), in `web/` `pnpm lint`, `typecheck`, `format:check`, `i18n:check` verdi,
     `pnpm test` 599, `pnpm gen:api` senza differenze, le regole di `core-guard` (uguali).
  6. **`main` unito dopo E15a** (#207), che tocca gli stessi file: E10a è la seconda, e i conflitti erano suoi, come ha chiesto il
     revisore ([commento sulla #210](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/210#issuecomment-5928517622)). Quattro file:
     il commento di `ReadOrNothingAsync` in `IvaoApiClient.cs` (ora nomina le postazioni, le prenotazioni di E15a e le pagine del
     tracker); lo script, con **tutte e due le modalità** (`--bookings` e `--sessions-at`) nel controllo degli argomenti e nell'uso; il
     README delle fixture, con le due sezioni; l'handoff, con i paragrafi di tutte le fasi. `IIvaoApiClient.cs`,
     `FixtureIvaoApiClient.cs` e `IvaoServiceCollectionExtensions.cs` si sono uniti da soli, con le prenotazioni accanto alla ricerca.
     **Il giorno inventato era scritto due volte** nello script (le stesse tre righe nel blocco di E15a e nel mio): ora è uno,
     `standIn` con `movedFrom(day)` in cima, usato da tutte e due. Rifatti: build senza avvisi, unità **979/979** (i test delle
     prenotazioni compresi), **integrazione intera senza filtro 441/441** (5 minuti), `node --check` dello script e il rifiuto degli
     argomenti mancanti delle due modalità, e **LIRF registrata di nuovo con lo script unito: le fixture escono identiche** byte per
     byte (quella di E15a non si può registrare di nuovo: il suo giorno vero non è scritto da nessuna parte, e il cambio nel suo blocco è
     la stessa formula spostata); le regole di `core-guard` (uguali). Il merge non tocca il web.
- **Non verificato**: la CI (la dice la PR); un chiamante vero della domanda senza VID, perché il job di E13a non c'è ancora; una sera
  di RFE vera (la più grande misurata: EDDF in una settimana, 305 sessioni); IVAO sotto il carico della sera di un evento — se la
  pagina lenta passasse i 15 s, il gateway risponderebbe 504 e la ricerca `null`, e il giro dopo del job riproverebbe —; una chiamata
  a cui IVAO vero non risponde affatto, con i 20 s per tentativo (in unità sì, con la pagina che non arriva); la pagina del pilota
  dei tour quando IVAO non risponde (ora «tracker non disponibile»: provato sul client, non sulla pagina); `pnpm e2e` ed `e2e:full`,
  perché nessuna schermata cambia — il client delle fixture, che il banco usa anche per i tour, è provato in unità con la fixture dei
  tour (780001), non sul banco.

[r210]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/210#issuecomment-5917019730
[ok210]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/210#issuecomment-5917033792

### E10b — Nucleo: le sessioni condivise per VID

Design §4.3, §4.5, §9.3, §13 n.3; nota `il-roster-atc`. Branch `m4/e10b-shared-sessions-by-vid`. **PR del nucleo**, con la sua nota.

1. **`IAtcActivitySource`** con il VID nelle presenze e una domanda nuova: le sessioni di un controllore in un periodo, per postazione
   (l'esperienza, design §4.3) e in una finestra (la presenza in un turno, §4.5). La vista `v_share_atc_sessions` ha già `vid`;
   con `atcData.source: none` la risposta è «non disponibile», come oggi.
2. Il modulo continua a non nominare la vista (`ArchitectureTests`).

**Test**: integrazione sulla vista di prova (come quelle di `IAtcActivitySource` oggi); `none` risponde «non disponibile».
**Fatta quando**: la storia di un controllore per postazione si legge dal nucleo.

**Com'è andata** (30 settembre 2026, branch `m4/e10b-shared-sessions-by-vid`, PR #208, del nucleo senza coda, da `main` a `c107c98`):

- **Fatto** (nota nuova `2026-09-30-le-sessioni-condivise-per-vid`, scelta tecnica, nessuna domanda nuova), tutto in
  `src/IvaoHub.Core/Atc/`:
  - **il VID nelle presenze**: `AtcPresence.Vid` (`int?`), una proprietà `init` sotto il costruttore, letta dalla colonna `vid` della
    vista (`UserId` di vIPI); `null` dove l'archivio non lo dice. Non esce dai tour, che costruiscono le loro risposte campo per campo
    (`AtcContactDto`, `AgentAtcPresenceDto`): nessun cambio del contratto OpenAPI;
  - **la domanda nuova** `IAtcActivitySource.SessionsOfAsync(vid, fromUtc, toUtc)`: le connessioni di un controllore aperte
    nell'intervallo, nella forma della domanda di T12 (`AtcActivity`), per i due usi del design — un anno per l'esperienza (§4.3,
    `Of(callsign)` è una postazione), l'ora di un turno per la presenza (§4.5, `Covers` separa «non c'era» da «non si sa»); chi ha
    coperto la postazione è la domanda di T12 con i VID;
  - `VipiAtcActivitySource` legge le due domande con **una query** sulla vista (quella di T12, con il filtro su `vid`);
    `UnavailableAtcActivitySource` risponde `null` a tutte e due;
  - `AtcActivitySourceTests` (integrazione, nuovo): la vista scritta come la migrazione di vIPI, **in un database suo**, con all'utente
    dell'hub solo il `SELECT` sulla vista; l'ora di un turno e chi ha coperto, un anno per postazione con la copertura per metà, un VID
    mai visto, `none`, un archivio scritto prima di E10b, la vista sparita, la stringa di connessione mancante.
- ⚠️ **Scostamento: una correzione che la fase non chiedeva** (nota, §4; un commit a sé, `fix(core): …`). Con `atcData: vipi` e
  `ConnectionStrings:AtcData` non ancora nei segreti **l'hub non partiva**: il contesto della vista arrivava dal costruttore della
  sorgente, quindi si costruiva fuori dal suo `try`, e all'avvio la sorgente la costruisce il seeder dei contenuti (attraverso i
  fornitori dei blocchi Data dei tour, fino ad `AtcProposer`). La classe prometteva «non disponibile» e il suo `catch` aspettava già
  quell'eccezione: ora il contesto si chiede dentro il `try` (`IServiceProvider`, come `PersonalDataErasure`). La prova nuova cade con
  la sorgente di prima, all'avvio dell'host. La nota la tratta come quello che è: il comportamento già scritto, non una decisione nuova.
- **Scelte piccole, scritte nella nota**:
  1. la domanda nuova ha **un corpo predefinito nell'interfaccia** che risponde «non disponibile», come
     `IIvaoApiClient.GetAtcPositionsAsync` (A2 di M3): senza, il doppio di `AtcContactsTests` (del maintainer) non compilerebbe;
  2. `Vid` è una proprietà sotto il costruttore e `int?`: il costruttore di T12 non cambia, e lo 0 è già l'installazione nelle colonne
     di persona;
  3. **un controllore per domanda**: vIPI indicizza `(UserId, StartUtc)` (letto nel suo modello, `Digital_vIPI`, il 30 settembre);
  4. **il tipo di una postazione non passa** da qui: lo dice la directory di E10c; la colonna `position` della vista e il `SessionId`
     restano fuori finché una fase non li chiede.
- **Trovato, e scritto per chi viene dopo**:
  1. ⚠️ **Un host dei test d'integrazione senza `useIvaoFixtures` chiede un token a IVAO** quando `ref_ivao_centers` è vuota
     (`HubPipeline`, la sincronizzazione all'avvio): 400, ma cinque chiamate vere a ogni avvio finché la tabella resta vuota — nel primo
     giro della classe da sola, a ogni suo host. `AtcActivitySourceTests` passa `useIvaoFixtures: true`; l'host di prova in generale è
     del nucleo e fuori da questa fase (nella PR, per il revisore).
  2. **E10b non tocca `Core/Ivao/`**, che «Per chi prende M4» dell'handoff metteva fra le sue: l'archivio è `Core/Atc/`.
  3. **Il `SessionId` della vista è l'id della sessione di IVAO** (vIPI lo copia dal whazzup, `IvaoWhazzupClient`): se E14a vorrà
     scrivere quale sessione ha trovato per un turno, è lo stesso id del tracker, qualunque sia la fonte.
- **Verificato, in locale** (30 settembre 2026, sul branch prima del commit dei documenti): `dotnet build` senza avvisi, anche
  `--no-incremental`; unità **885/885**; **integrazione intera senza filtro 435/435** (8,7 minuti; 5 nuove), sul codice dei primi due
  commit — il terzo cambia solo un commento —; `AtcActivitySourceTests` da sola 5/5, con le fixture nessuna chiamata a IVAO (senza,
  cinque per host); le controprove: senza il filtro su `vid`, e senza il VID nelle presenze, cadono le due prove del VID (2 rosse su 4
  ogni volta); la prova della correzione cade con la sorgente di prima, all'avvio dell'host; `dotnet format --verify-no-changes` sui
  tre file C#; `pnpm lint`, `typecheck`, `format:check`, `i18n:check` verdi; `pnpm test` **594 in 80 file**; `pnpm gen:api` senza
  differenze; le regole di `core-guard` rifatte in PowerShell dalla merge base: nessun file del maintainer, due del nucleo
  (`Core/Atc/`), la nota nuova — passa.
- **Non verificato**: la CI (la dice la PR); la vista vera di vIPI su `itivao_atc` (il test la riscrive dalla migrazione di vIPI, e la
  prova e la produzione non hanno ancora `atcData`); il costo di `SessionsOfAsync` sul server condiviso (l'indice c'è nel modello di
  vIPI, non l'ho misurato sul server); `pnpm e2e` e `pnpm e2e:full`, non girati perché nessuna schermata cambia.

### E10c — Nucleo: rating e postazioni della divisione

Design §1.13, §4.1, §4.3, §13 n.4; nota `il-roster-atc`. Branch `m4/e10c-ratings-and-positions`. **PR del nucleo**, con la sua nota.

1. **Il vocabolario dei rating** risponde alle due domande del design §1.13: **il rating preferito per un tipo di postazione** (c1:
   TWR e GND almeno ADC, APP almeno APC, ACC almeno ACC; la nota dice `DEL`, `DEP`, `FSS`, `ATIS`) e **il minimo di una postazione**.
   ⚠️ Nessuna postazione di IVAO porta un rating (misurato in A1 di M3): la nota dice da dove viene la regola; se non è una regola
   pubblicata di IVAO, è una domanda a Carmine prima del codice.
2. **`IAtcPositionDirectory`** con le postazioni della divisione per **nominativo**, con **tipo** e **FIR** (E0, «Trovato», punto 9):
   la scelta delle postazioni di un evento e il FIR delle righe `IHasFir`.

**Test**: unit sul vocabolario (i tipi, i bordi, un rating sconosciuto); integrazione sulla directory con le fixture delle postazioni.
**Fatta quando**: il vocabolario dice il preferito e il minimo, e la directory trova una postazione della divisione per nominativo.

**Com'è andata** (30 settembre – 1° ottobre 2026, branch `m4/e10c-ratings-and-positions`, PR #204, del nucleo senza coda, da `main` a
`c107c98`, con `main` preso due volte con un merge: E10b, poi E10d ed E10e):

- **Prima del codice, da dove vengono le regole** (nota nuova `2026-09-30-il-rating-preferito-e-il-minimo-di-una-postazione`, §2):
  le «Regulations» di IVAO (ATC Operations, A.1) dividono le postazioni per servizio, ma **nessuna regola di IVAO dice un rating
  «preferito»**: è la regola dell'ED; **il minimo di una postazione è il suo FRA**, una regola di IVAO per postazione, con giorni, ore
  o una data, che l'API `core` dà (`/v2/fras`). Misurati per l'Italia con il token dell'applicazione: 392 righe, 353 per postazione su
  202 postazioni e 39 eccezioni per membro; minimi da AS1 a CAI, che cambiano con l'ora e il giorno. La nota era **«Proposta»**, con
  due domande sulla PR ([domande][q204]); il codice che ne dipendeva ha aspettato.
- **Deciso da Carmine** il 30 settembre, in chat al master, che ha pubblicato le risposte sulla #204 su sua istruzione
  ([risposte][ok204]): **il minimo è l'FRA**, come raccomandato, **con un'aggiunta** — chi fa i turni può andare sotto l'FRA, e l'hub
  gli dice di toglierlo su IVAO per quel controllore: un avviso, mai un rifiuto —; **i preferiti**: AS3 su `DEL`, APC su `DEP`, ADC su
  `FSS` (la raccomandazione era ADC, APC, nessuno), `ATIS` nessuno.
- **Fatto**:
  - **il vocabolario**: `Rating.PreferredOn` e `RatingVocabulary.PreferredFor(tipo)`, con i dati di Carmine; un tipo su due rating
    è rifiutato;
  - **la directory**: `OfDivisionAsync()`, `FindAsync(nominativi)` e il tipo in `AtcPositionDto`; `MinimaAsync(nominativi)` con
    `AtcPositionMinimum.Over(da, a)`, il più alto minimo attivo nella finestra; una query sola «della divisione» per le domande delle
    postazioni;
  - **gli FRA nel nucleo**, come le postazioni in A2: `ref_ivao_fras` (migrazione `AddIvaoFras`), `IIvaoApiClient.GetFrasAsync` con
    il corpo predefinito vuoto, il client vero a pagine (`members=false&expand=true&perPage=100`: una pagina che fallisce vale nessuna
    risposta), un lettore solo per i due client (`Core/Ivao/IvaoFra.cs`), la sincronizzazione notturna dopo le postazioni, con il
    conteggio nel messaggio e la potatura solo su una risposta piena;
  - **le parole dell'avviso** nel nucleo, `atcPositions.belowMinimum` in `locales/*/common.json` (`AtcPositionMinimum.BelowMinimumKey`);
  - **le misure**: `tools/record-ivao-fixtures.mjs --fras`, la fixture `fras-IT.json` (94 FRA delle postazioni del banco, registrata
    il 30 settembre con il client OAuth di `dalberone`, con il suo permesso), il README delle fixture, `docs/FORKING.md`.
- **Scostamenti**:
  1. **Il minimo lo dice la directory, non il vocabolario** (design §1.13): è un dato di una postazione, che cambia con l'ora, non
     una regola di un tipo. Deciso con la risposta 1.
  2. **La fase è cresciuta** di una tabella di riferimento, una chiamata di IVAO e una modalità dello strumento delle fixture, come
     A2: il piano la dava come un'estensione del vocabolario.
  3. **Una chiave del nucleo per l'avviso**, che nessuno legge ancora: le sue parole nominano IVAO, e il modulo non può scriverle
     (`CLAUDE.md` §3); le usa E11b.
  4. **`FindAsync` risponde a lotti** (un dizionario per nominativo), come `IAirportDirectory.FindAsync`: serve al form (un
     nominativo) e al proponente (tutti quelli di un evento).
  5. **`AtcPositionTests`** (scritto in A2 da questa stessa mano): i tre DTO attesi prendono il tipo; nessuna asserzione tolta.
  6. **La migrazione è stata rifatta sopra quella di E10d** (`AddAwardSignalNotifiedAt`): le due fasi migrano il contesto del nucleo, e
     E10d è stata unita prima.
- **Trovato, e scritto per chi viene dopo**:
  1. ⚠️ **IVAO manda il VID di un membro due volte** in una riga di un FRA (`userId` e `user_id`): chi toglie le persone da una
     risposta di IVAO le toglie tutte e due. Lo strumento e il lettore lo fanno.
  2. **Le forme vere non sono quelle della documentazione**: gli orari `23:00:00` (non `23:00`), la data `2026-09-12` (non una data con
     l'ora); il nominativo arriva solo con `expand=true`, perché la riga nomina la postazione con l'identificativo di IVAO.
  3. **IVAO ha il suo controllo** «questo VID può aprire questa postazione ora?» (`/v2/fras/check/{callsign}/{vid}`): esatto, ma una
     chiamata per candidato; non usato (nota §4).
  4. **Il nome di IVAO dell'ACC è «Centre Controller»** (il vocabolario lo scrive così dal 25 settembre), non «Area Control Centre».
  5. **La sessione si è fermata a metà** la sera del 30 settembre (il limite d'uso dell'account) e ha ripreso il 1° ottobre.
- **Verificato, in locale**: il 30 settembre, sulla prima metà (vocabolario con i quattro tipi decisi e directory): `dotnet build` senza
  avvisi, unità 911/911, **integrazione intera senza filtro 433/433** (505 s), `pnpm lint`, `typecheck`, `format:check`, `i18n:check`,
  `pnpm test` 594 in 80 file, `pnpm gen:api` senza differenze. Il 1° ottobre, dopo il merge di E10d ed E10e e con tutto E10c: `dotnet
  build` senza avvisi; unità **984/984**; **integrazione intera senza filtro 444/444** (492 s); `AtcPositionTests` da sola 13/13; `pnpm
  lint`, `typecheck`, `format:check`, `i18n:check` verdi; `pnpm test` 594 in 80 file; `pnpm gen:api` senza differenze; `dotnet format
  --verify-no-changes` sui file C# toccati; le regole di `core-guard` rifatte in PowerShell sul diff dalla base del merge.
- **Non verificato**: la CI (la dice la PR); **il fuso degli orari degli FRA** (letti UTC, come ogni orario di IVAO: nessuna fonte lo
  dice); come IVAO combina due FRA che valgono insieme (il più alto, deciso da Carmine); il giro notturno delle 03:15 con IVAO vero
  (provati il client delle fixture, la lettura a pagine con un IVAO finto e la sincronizzazione chiamata dai test); una divisione con
  più di 5000 FRA; `pnpm e2e` ed `e2e:full`, perché nessuna schermata cambia.
- **Dopo la revisione** (1° ottobre 2026; [rilievi del revisore][r204], «approvabile tranne il punto 1, che va al maintainer»):
  1. **I rating preferiti sono la regola di una divisione, scritta nel vocabolario di IVAO del nucleo** (il rilievo 1). **Deciso da
     Carmine**, in chat al master che l'ha pubblicato su sua istruzione ([seconda risposta][ok204b]): **vanno in `config/division.json`**.
     Fatto: la chiave `preferredAtcRatings` (tipo di postazione → sigla del rating ATC, `DivisionOptions.PreferredAtcRatings`), con i
     valori di Carmine nel file di IT e la spiegazione per chi forka nel file d'esempio; **`PreferredAtcRatingsValidator`** in
     `Core/Ivao/` ferma l'avvio su un tipo che IVAO non usa (`IvaoAtcPosition.Kinds`, i suoi otto tipi) o su un rating che non è della
     scala ATC, con il file, la chiave e i valori possibili; il vocabolario registrato è la scala di IVAO con la mappa
     (`IvaoRatings.WithPreferred`), e risponde `PreferredFor` come prima; `Rating.PreferredOn` non c'è più. `division.xx.json` non
     cambia: il fork «XX» non mette nessuno per primo.
  2. **«IVAO non ha risposto» e «la divisione non ha FRA» erano la stessa lista vuota** (il rilievo 2, basso): una divisione che
     toglie tutti i suoi FRA li avrebbe tenuti per sempre. **Corretto**: `GetFrasAsync` risponde `null` quando IVAO non risponde (una
     pagina fallita, una risposta che non è una pagina, oltre 50 pagine; anche il corpo predefinito dell'interfaccia e il client delle
     fixture senza il file di un paese), e una lista vuota quando la divisione non ne ha; la sincronizzazione lascia la tabella su
     `null` e la svuota sulla lista vuota, e il messaggio del giro dice quale dei due. `docs/FORKING.md` lo dice a chi forka.
  3. **`main` è entrato di nuovo con un merge** (E2, #209): il conflitto su `HANDOFF-M4.md` risolto tenendo i paragrafi di tutte e due le
     fasi, E10c sopra.
  - **I test**: `PreferredAtcRatingsValidatorTests` (unità, nuovo: i tre file della divisione passano; un tipo o un rating sconosciuti
    fermano l'avvio, tutti gli errori insieme); `RatingVocabularyTests` legge la regola dal file di IT e prova che la scala di IVAO da
    sola non mette nessuno per primo, e che i tipi del nucleo sono quelli delle fixture del mondo; `IvaoFraReaderTests` con la
    risposta vuota vera e la risposta che non è una pagina; `AtcPositionTests` con la divisione che toglie tutti i suoi FRA, il
    vocabolario dell'hub che dice la regola di IT e un host con una mappa sbagliata che non parte.
  - **Verificato, in locale, sul merge con E2**: `dotnet build` senza avvisi; unità **1035/1035**; **integrazione intera senza filtro
    451/451** (314 s); `AtcPositionTests` da sola 16/16; `pnpm lint`, `typecheck`, `format:check`, `i18n:check` (784 chiavi) verdi; `pnpm
    test` 599 in 81 file; `pnpm gen:api` senza differenze; `dotnet format --verify-no-changes` sui file C# toccati; le regole di
    `core-guard` in PowerShell dalla base del merge.
  - **Non verificato**, in più: un avvio vero di un'installazione con una mappa sbagliata (provato con un host dei test che riceve la
    mappa per la stessa via del file).
  - **`main` ancora, con E15a** (#207, unita mentre la PR era in revisione): un merge con quattro conflitti — la registrazione dei
    servizi di IVAO (le prenotazioni di E15a accanto al vocabolario con la mappa e al suo validatore), lo strumento delle fixture (le
    modalità `--bookings` e `--fras` tutte e due), il README delle fixture (le due sezioni) e `HANDOFF-M4.md` (i paragrafi di tutte le
    fasi, E10c sopra); `IIvaoApiClient`, `IvaoApiClient` e `FixtureIvaoApiClient` si sono uniti da soli, con i due membri nuovi. E15a non
    migra il contesto del nucleo: `AddIvaoFras` resta com'è. Sul merge: `dotnet build` senza avvisi; unità **1060/1060**; **integrazione
    intera senza filtro 451/451** (312 s); `pnpm lint`, `typecheck`, `format:check`, `i18n:check` verdi; `pnpm test` 599 in 81 file; `pnpm
    gen:api` senza differenze.
  - **E poi E10a** (#210, unita il 1° ottobre; il revisore ha chiesto il merge [sulla PR][m204]): due conflitti — lo strumento delle
    fixture, che ora ha le modalità di tutte e tre le fasi (`--bookings`, `--fras`, `--sessions-at`: l'intestazione, le variabili, il
    controllo degli argomenti, il messaggio d'uso e i due blocchi, ognuno con il suo `process.exit`), e `HANDOFF-M4.md` (i paragrafi di
    tutte le fasi, E10c sopra). Il client di IVAO, il README delle fixture e la registrazione dei servizi si sono uniti da soli. E10a non
    migra il contesto del nucleo. Sul merge: `dotnet build` senza avvisi; unità **1077/1077** (con i test di E10a sul tracker e i miei sulle
    fixture degli FRA); **integrazione intera senza filtro 451/451** (357 s); lo strumento si legge (`node --check`) e rifiuta gli argomenti
    mancanti di `--fras` e `--sessions-at`. Il web non cambia con questo merge: valgono i giri sul merge con E15a.
  - **E infine E10f** (#213, `Awards.Assign` dato con un grant; il revisore ha chiesto il merge [sulla PR][m204b]): un conflitto solo,
    `HANDOFF-M4.md` (i paragrafi di tutte le fasi, E10c sopra). `config/division.json` e `division.example.json` si sono uniti da soli
    e portano tutte e due le cose — il grant di `Awards.Assign` all'MD di E10f e i rating preferiti di E10c —, come `docs/FORKING.md`.
    E10f non migra il contesto del nucleo. Sul merge: `dotnet build` senza avvisi; unità **1093/1093** (i test dei file della divisione
    compresi: il validatore dei preferiti e i grant degli eventi); **integrazione intera senza filtro 455/455** (298 s); `pnpm lint`,
    `typecheck`, `format:check`, `i18n:check` verdi; `pnpm test` 601 in 82 file; `pnpm gen:api` senza differenze.

[q204]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/204#issuecomment-5915876615
[ok204]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/204#issuecomment-5916282164
[r204]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/204#issuecomment-5926667625
[ok204b]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/204#issuecomment-5926811688
[m204]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/204#issuecomment-5929486656
[m204b]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/204#issuecomment-5930060106

### E10d — Nucleo: la mail a chi assegna gli award

Design §5.4, §8.3, §13 n.5; nota `dopo-l-evento-e-gli-award`. Branch `m4/e10d-award-assigner-mail`. **PR del nucleo**, con la sua
nota.

1. **Un tipo di notifica del nucleo**: quando entra un segnale nuovo nella coda degli award, chi ha `Awards.Assign` riceve una mail;
   spegnibile dal profilo; **vale anche per i tour**. Una mail per segnale, o un riepilogo: lo dice la nota, con la domanda a Carmine
   se la forma non è ovvia.

**Test**: integrazione: un segnale di un tour e uno di prova avvisano chi assegna, non chi l'ha spento, una volta.
**Fatta quando**: un segnale nuovo arriva nella casella di chi assegna.

**Com'è andata** (30 settembre 2026, branch `m4/e10d-award-assigner-mail`, PR #205, del nucleo senza coda, da `main` a `c107c98`; `main`
a `c98b272`, con E10b (#208), unita prima dei documenti; `main` a `04718e6`, con E10e (#206), unita dopo la prima pubblicazione, quando
#205 era diventata CONFLICTING — solo `HANDOFF-M4.md`, l'intestazione e la riga «Che cosa manca», risolte tenendo il paragrafo di ogni
fase):

- **La domanda prima del codice.** La forma non era ovvia: con E14b, validare i PIREP di un RFE fa da cento a trecento segnali in pochi
  giorni. La nota è andata a Carmine come «Proposta», con la PR in bozza e le domande in un [commento][q205]; il codice che ne
  dipendeva ha aspettato la [risposta][a205] (Carmine, in chat al master, pubblicata su sua istruzione).
- **Fatto** (nota nuova `2026-09-30-la-mail-a-chi-assegna-gli-award`, **decisa**):
  - **il riepilogo al giorno**: `AwardQueueMailJob` (`award-queue-mail`, `src/IvaoHub.Core/Awards/`) gira all'ora di
    `division.json → awardDigestTime` (`HH:mm` nell'ora della divisione, 07:00 se manca). Solo se sono entrati segnali nuovi, manda a
    chi ha `Awards.Assign` (`IPermissionHolders`) una mail con una riga per motivo e award proposto e il numero, senza VID. Il tipo del
    nucleo è `award.toAssign`, nel profilo da solo; le parole stanno in `locales/{en,it}/mail.json` e `common.json`;
  - **il segno** `cms_award_signals.notified_at`, con l'indice `(status, notified_at)`: la migrazione `AddAwardSignalNotifiedAt` segna
    come dette le righe già in coda, e il job lo scrive nello stesso salvataggio delle righe della mail;
  - **l'ora della divisione**: `DivisionOptions.AwardDigestTime` e il suo controllo in `DivisionOptionsValidator`; il trigger si
    costruisce da lì (`AwardQueueMailJob.CronAt`, in `AddHubAwards`); `config/division.example.json` e `docs/FORKING.md` la spiegano;
  - **i test**, con i VID `761050–761055`:
    - `AwardQueueMailTests` (integrazione, nuovo). Un segnale dei tour (la proiezione dell'iscrizione, salvata dal contesto dei tour)
      e uno del modulo di prova arrivano a chi assegna, in una mail, una volta. Non arrivano a chi l'ha spenta dal profilo, né a chi
      non ha il permesso. Un segnale scartato prima del giro non si racconta. L'ora dell'host è quella della divisione, nel suo fuso;
    - `AwardQueueMailLinesTests` e `AwardDigestTimeTests` (unità).
- **Scostamenti**:
  1. **Il ritmo.** Il design (§8.3) e la nota di E0 dicevano «quando entra un segnale nuovo in coda», e `10` lasciava alla nota la
     scelta. **Carmine ha scelto il riepilogo al giorno, con l'ora configurabile**: la mail parte all'ora di `awardDigestTime` dopo il
     segnale, non subito. Il «fatta quando» di E10d vale a quell'ora; quello di E14b cambia allo stesso modo (nota, «Da portare nel
     piano»).
  2. **Un'impostazione nuova della divisione**, `awardDigestTime`, che `10` non prevedeva: la chiede la risposta di Carmine.
  3. ⚠️ **Trovato: l'MD non può avere `Awards.Assign`**. Un grant non dà mai un permesso globale, e un test di Carmine lo fissa. Il piano
     (§9.1), la nota di T4b e il design di M4 dicevano l'MD. Carmine ha deciso che `Awards.Assign` diventi concedibile, **in una fase
     del nucleo sua**: qui non si toccano le regole dei grant né quel test. Fino ad allora coda e mail sono di DIR, ADIR, WM, AWM e dei
     superadmin.
- **Scelte piccole, scritte nella nota**:
  - il segno si scrive anche quando nessuno riceve la mail, come in `DocumentReviewJob`;
  - la migrazione segna come dette le righe già in coda;
  - nei test chi assegna è un superadmin senza posizioni: un grant non può dare il permesso, e senza posizioni non entra fra i
    destinatari che `ContactsAndNotificationsTests` conta esatti;
  - il test mette in pausa il job del suo host, come `TourTests`.
- **Trovato, e scritto per chi viene dopo**:
  1. ⚠️ **I primi giri della classe nuova, da sola, avviavano l'host senza le fixture di IVAO**: su una fotografia vuota l'host chiede
     un token a IVAO all'avvio (l'avviso di E10b). Ora la classe passa `useIvaoFixtures: true` (un commit a sé), e da sola non fa
     nessuna chiamata (contate nel log: zero).
  2. `dotnet format --verify-no-changes` su `src/IvaoHub.Web/Program.cs` segnala l'ordine degli `using` (IMPORTS). C'è già su `main`;
     E10d aggiunge solo una riga lontana dagli `using`, e i file della fase sono in ordine.
  3. Gli snapshot dei contesti dei moduli prendono `notified_at` al loro prossimo `migrations add`: è lo scarto innocuo di T4b.
- **Verificato, in locale** (30 settembre 2026):
  - **prima della risposta**, sul codice di (B) con l'ora fissa: build senza avvisi, unità 889/889, integrazione intera senza filtro
    431/431 (8,4 minuti), `pnpm test` 594/594;
  - **le controprove**, sul codice della fase rimesso e ritoccato dopo ogni prova. Senza il filtro «in attesa» cade l'integrazione
    (il segnale scartato viene raccontato). Senza il segno cade (`notified_at` vuoto). Con l'ora scritta nel codice cade la prova del
    trigger (atteso `0 30 18 * * ?`, trovato `0 0 7 * * ?`);
  - **sul codice definitivo, con `main` unita**:
    - `dotnet build` senza avvisi; `dotnet format --verify-no-changes` sui file C# della fase;
    - unità **898/898**; **integrazione intera senza filtro 437/437** (7,7 minuti); `AwardQueueMailTests` da sola 2/2;
    - `pnpm lint`, `typecheck`, `format:check`, `i18n:check` verdi; `pnpm test` **594 in 80 file**; `pnpm gen:api` e `i18n:sync`
      senza differenze;
    - `pnpm e2e --workers=2`: **162/163** al primo giro, poi **163/163**. Era caduta `training-staff.spec.ts:379` con
      `net::ERR_ADDRESS_IN_USE` alla navigazione, con circa 900 socket in TIME_WAIT; da sola, con `--repeat-each=3`, ha dato 3/3;
    - `pnpm e2e:full` **50/50** al primo giro (9,9 minuti), su un banco suo (`http://127.0.0.1:5116`, `ivaohub_e2e_e10d` tolto
      prima), dietro il lock di Mailpit. ⚠️ Un primo tentativo con `--workers=2` è stato fermato a metà, per un errore mio:
      `playwright.full.config.ts` vuole **un worker solo** («two workers would publish over each other's page»). Sul banco nuovo i
      due worker si sono contesi il primo accesso del web master (`Duplicate entry '999001'`), e `full/awards.spec.ts:24` è caduta in
      206 ms. `--workers=2` vale per lo smoke, non per `e2e:full`;
    - le regole di `core-guard` rifatte in PowerShell dalla merge base: nessun file del maintainer, 15 del nucleo, la nota nuova —
      passa;
  - **dopo il merge di E10e** (#206): `dotnet build` senza avvisi, unità **906/906**, integrazione intera senza filtro **437/437** (6,8 minuti). Il
    merge porta solo `Core/Airspace/GreatCircle.cs`, i suoi test di unità e documenti, e nessun file web, schermata o migrazione: le
    suite web ed e2e qui sopra non sono state rifatte.
- **Non verificato**:
  - la CI (la dice la PR);
  - **la mail vera in Mailpit o nel browser**. Il banco non ha nessuno con `Awards.Assign` e una casella, e il job gira solo alla sua
    ora. La prova il test d'integrazione, che la rende con le parole vere e controlla che non resti un segnaposto;
  - due processi che fanno girare il job nello stesso secondo: è il limite di ogni job (nota, §3 punto 3);
  - un orario cambiato in `division.json` su un'installazione vera (vale dal riavvio, come il fuso);
  - la migrazione su un database con segnali già in coda: il test parte da una coda vuota, e la catena intera la prova
    `MigrationsApplyOnRealMariaDbTests`.

[q205]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/205#issuecomment-5915953993
[a205]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/205#issuecomment-5916282643

### E10e — Nucleo: la distanza fra due aeroporti

Design §1.8, §1.9 (`MinLegDistance`); nota `dopo-l-evento-e-gli-award`. Branch `m4/e10e-great-circle-core`. **PR del nucleo**, con la
sua nota (caso b: un pezzo usato in due posti si scrive una volta).

1. **Il calcolo sul cerchio massimo** (`GreatCircle` del modulo dei tour) passa nel nucleo, accanto alle coordinate di
   `IAirportDirectory`; i tour lo usano da lì, e i loro test non cambiano.

**Test**: gli unit dei tour, verdi; unit del nucleo sulla distanza fra due aeroporti noti.
**Fatta quando**: i tour e il nucleo hanno un calcolo solo. (Vera anche nel codice dalla #211, 30 set 2026: i tour usano `GreatCircle`
del nucleo e la copia non c'è più — nota `2026-09-30-i-tour-sulla-distanza-del-nucleo`, piano 1.28.)

**Com'è andata** (30 settembre 2026, branch `m4/e10e-great-circle-core`, PR #206, del nucleo senza coda, da `main` a `c107c98`):

- **Fatto** (nota nuova `2026-09-30-la-distanza-fra-due-aeroporti-nel-nucleo`, scelta tecnica, con una richiesta a Carmine):
  - **`src/IvaoHub.Core/Airspace/GreatCircle.cs`**, namespace `IvaoHub.Core.Airspace`: `GeoPoint`, `GreatCircle.DistanceNm` e
    `GreatCircle.DistanceNmRounded`, con gli stessi nomi, le stesse firme e lo stesso codice della copia dei tour (la costante, la
    formula, il `Min`, l'arrotondamento al decimo). Un modulo chiede a `IAirportDirectory.FindAsync` dove sono i due aeroporti e
    misura con `GreatCircle`. Nessuna registrazione, nessuna migrazione, nessun endpoint, niente nel browser;
  - **`tests/IvaoHub.UnitTests/GreatCircleTests.cs`** (unità, 8): le domande di `LegTests` al nucleo, con le stesse risposte; due
    antipodi sono mezza circonferenza (a 0°, 8°, 12°, 34°, su due meridiani) e un grado attraverso l'antimeridiano è un grado; **il
    test gemello**, che confronta il nucleo e la copia dei tour su 189 punti ognuno con ognuno (35.721 coppie: gli aeroporti dei
    test, i bordi, una griglia del globo) e vuole lo stesso double, bit per bit, e lo stesso decimo.
- ⚠️ **Scostamento dalla lettera del punto 1** («accanto alle coordinate di `IAirportDirectory`», nota §3): il calcolo sta in
  `Core/Airspace/`, accanto ai contorni dei FIR, non accanto a `AirportDirectory.cs` in `Core/Ivao/`. Non nomina IVAO (`CLAUDE.md`
  §3), e **in `IvaoHub.Core.Ivao` gli stessi nomi fanno cadere la build dei tour**: `TrackChecks.cs`, `PirepSubmission.cs` e
  `PirepTests.Checks.cs` (un test del maintainer) importano sia `IvaoHub.Core.Ivao` sia `IvaoHub.Modules.FlightOps.Legs` —
  provato, `CS0104` («'GeoPoint' è un riferimento ambiguo») su `TrackChecks.cs`.
- ⚠️ **Scostamento dal punto 1 e dalla «Fatta quando»** («i tour lo usano da lì», «un calcolo solo»): passare i tour al nucleo è una
  modifica di `src/IvaoHub.Modules.FlightOps/`, che il collaboratore non fa (`CLAUDE.md` §0 regola 2, `core-guard`). **La copia dei
  tour resta**, e la sostituisce una sessione di Carmine, come `memberName` dopo A12a di M3: [la richiesta sulla #206][r206], e il
  passaggio scritto riga per riga nella nota (§5; nessuna migrazione, i numeri sono gli stessi). Fino ad allora un calcolo solo per i
  numeri — il test gemello — e due copie nel codice.
- **Un test in più** di quelli che questa fase chiedeva: il test gemello. Le prove sui valori sono al decimo, e non vedono un raggio
  cambiato (nota §6, punto 3).
- **Trovato** (nota §6): agli antipodi `h` passa 1 di un'unità nell'ultima cifra (77.455 volte su due milioni di coppie a caso;
  misurato con uno script su .NET 10), ma `Math.Sqrt` riporta 1 più un'unità esattamente a 1, quindi l'arcoseno non dà mai NaN, **anche
  senza `Math.Min(1, h)`**. Il `Min` resta com'è nei tour: lo stesso codice, e una guardia che non costa niente.
- **Verificato, in locale** (30 settembre 2026, una suite alla volta): `dotnet build IvaoHub.sln` 0 avvisi; unità **893/893**
  (gli 8 nuovi); `GreatCircleTests` con `LegTests` da sole **18/18**; **integrazione intera, senza filtro, 430/430** al primo giro
  (7,6 minuti); **le prove al contrario**, sul file del nucleo e poi rimesso: con il raggio arrotondato a 3440,065 le sette prove sui
  valori passano e cade solo il test gemello; arrotondando a due decimali cadono il test gemello e quello del decimo; senza
  `Math.Min(1, h)` resta tutto verde (il perché qui sopra); con il namespace `IvaoHub.Core.Ivao` la build dei tour cade (`CS0104`);
  `dotnet format --verify-no-changes` sui due file C# pulito; in `web/`, dove niente cambia, `pnpm lint`, `typecheck`,
  `format:check` e `i18n:check` (783 chiavi) verdi, `pnpm test` **594/594** in 80 file, `pnpm gen:api` senza differenze; le regole
  di `core-guard` rifatte in PowerShell su tutto il branch contro `main` (`c107c98`): nessun file del maintainer né dei tour, un file
  del nucleo (`GreatCircle.cs`) con la nota nuova, PASS. La CI sulla cima di allora (`2a8ef3e`): `build-test` e `core-guard` verdi.
- **Dopo la revisione** ([osservazioni del revisore sulla #206][v206], «approvable», niente da correggere: il calcolo com'è nei tour,
  `Core/Airspace/` giusto come `FirBoundary.cs`) e **le risposte di Carmine** (30 settembre 2026, pubblicate dal master sulla #206 su
  sua istruzione: [risposte][a206]): i tour passano al `GreatCircle` del nucleo **in una sua sessione, dopo l'unione** di questa PR;
  **sì alla riga in `CLAUDE.md` §2**, che aggiunge il master. Registrate nella nota (intestazione, §5, «Da portare nel piano») e
  nell'handoff; nessun cambio al codice.
- **Il merge di `main`** (chiesto dal revisore nello stesso commento): unita la #208 (E10b), la PR era in conflitto con `main` su
  `HANDOFF-M4.md`, dove tutte e due le fasi avevano scritto in cima. `origin/main` (`c98b272`) è entrato con un merge (`291cc17`), mai
  un rebase. **Un conflitto solo**, `HANDOFF-M4.md`: l'intestazione di E10e, con E10b unita e quello che E11b ed E13a ci trovano; le
  due voci barrate nella riga di che cosa mancava; «Che cosa ha lasciato E10e» in cima e quello di E10b sotto. Nessuna riga dei due
  lati è andata persa (controllato riga per riga); `10` si è unito da solo, con tutte e due le «Com'è andata». Poi di nuovo, una suite
  alla volta, tutte al primo giro: `dotnet build` 0 avvisi; unità **893/893**; **integrazione intera, senza filtro, 435/435** (i 430 e
  i 5 di E10b, 8 minuti); `pnpm lint`, `typecheck`, `format:check`, `i18n:check` (783 chiavi) verdi, `pnpm test` **594/594** in 80
  file; `core-guard` contro `main` (`c98b272`): la PR mostra solo i cinque file della fase, nessun file del maintainer né dei tour, un
  file del nucleo con la nota nuova, PASS.
- **Non verificato**: la CI (la dice la PR); `pnpm e2e` e `pnpm e2e:full` (nessuna schermata cambia); i numeri su Linux — il test
  gemello confronta due calcoli nello stesso processo e vale anche lì, ma che `h` passi 1 a 8°, 12° e 34° è misurato su Windows (il
  test afferma solo la mezza circonferenza); il passaggio dei tour al nucleo, che è di Carmine.

[r206]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/206#issuecomment-5916051005
[v206]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/206#issuecomment-5916572883
[a206]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/206#issuecomment-5916695685

### E10f — Nucleo: `Awards.Assign` con un grant

**Da dove viene**: non c'era in E0. L'ha trovata E10d (nota `2026-09-30-la-mail-a-chi-assegna-gli-award` §5): il piano (§9.1, riga
Award), la nota di T4b e il design di M4 dicono che assegna l'MD, e il codice non lo permetteva, perché un grant non dava mai un permesso
globale. **Carmine ha deciso** ([risposta 2 sulla #205][a205], alla [domanda][q205] §2) che `Awards.Assign` diventi un permesso globale
che un grant può dare, detto sul permesso e solo per lui (mai `Permissions.Manage` né lo stato di superadmin), che la divisione lo dia
all'MD con un `positionGrant`, e che lo faccia una PR del nucleo sua. Branch `m4/e10f-grantable-award-assign`. **PR del nucleo**, con la
sua nota; nessuna migrazione; nessuna fase del modulo la aspetta.

1. **Il campo sul permesso** (`PermissionDescriptor`) e una domanda del catalogo, che il calcolatore, la schermata dei permessi e il
   seme dei `positionGrants` fanno al posto di «è globale?».
2. **`Permissions.Manage` e lo stato di superadmin** restano fuori da ogni grant.
3. **Il `positionGrant` dell'MD** in `config/division.json`, e nell'esempio.
4. **Il caso `Awards.Assign`** di `EffectivePermissionsTests.AGrantCanNeverConferAGlobalPermission` cambia, apposta e con la nota.

**Test**: unità: un grant a una posizione dà `Awards.Assign` e nessun altro permesso globale; `Permissions.Manage` resta rifiutato dal
calcolatore, dalla schermata e dal seme. Integrazione: l'MD del seme di `division.json` apre la coda ed è fra i destinatari del riepilogo.
**Fatta quando**: l'MD ha `Awards.Assign` dal seme della divisione, e nient'altro di globale.

**Com'è andata** (1 ottobre 2026, branch `m4/e10f-grantable-award-assign`, PR #213, del nucleo senza coda, da `main` a `db9268f`):

- **Fatto** (nota nuova `2026-10-01-chi-assegna-gli-award-con-un-grant`, **decisa**; la forma nel codice è una scelta tecnica, §3):
  - **il campo `GrantableAlthoughGlobal`** su `PermissionDescriptor`, falso se non è detto, vero solo per `Awards.Assign`;
    **`PermissionCatalog.IsClosedToGrants`**, la domanda sola che fanno il calcolatore, `GrantWriteDtoValidator` e `PositionGrantSeeder`;
    il catalogo **non nasce** con un permesso concedibile che non sia `Awards.Assign` (`Permissions.Manage` per primo; nella prima
    stesura solo lui: il paletto largo è venuto dalla revisione, sotto);
  - **solo intero**: il calcolatore tiene un globale concedibile solo da un grant (o un rifiuto) senza dipartimento, senza scope e non
    al team di un FIR; la schermata rifiuta il dipartimento con **`errors.grant.globalDepartment`** (chiave nuova, `locales/{en,it}`);
    il seme salta uno `scope`; il team di un FIR lo rifiuta già la regola di A11a;
  - **il permesso, non il dipartimento**: `EffectivePermission.FromOutside`, vero per un grant di un permesso globale e per la `View`
    che porta; `HubClaims.BuildIdentity` lo lascia fuori dai claim `dept`, e la deduplicazione preferisce la voce che porta dentro. È la
    stessa forma di E2b (#212, decisa sulla #209), che corre insieme;
  - **il bootstrap** porta `grantableAlthoughGlobal` accanto a `isGlobal`, e la schermata dei permessi offre `Awards.Assign`
    (`schema.ts`); `pnpm gen:api` ha riscritto `schema.d.ts`;
  - **la divisione**: `{ "department": "MD", "levels": ["Coordinator", "Assistant"], "permission": "Awards.Assign" }` in testa ai
    `positionGrants` di `config/division.json` e di `config/division.example.json` (con il suo commento), e una frase in
    `docs/FORKING.md`;
  - **i test**, con i VID `761080–761083`: `GrantableGlobalPermissionTests` (unità, 17), `AwardsAssignByGrantTests` (integrazione, 4),
    `web/src/features/admin/grants/grantable.test.ts` (2).
- **Il test di Carmine**: in `EffectivePermissionsTests.AGrantCanNeverConferAGlobalPermission` è tolta la sola riga
  `[InlineData(CorePermissions.AwardsAssign)]`, con un commento che rimanda alla nota; le altre quattro restano e passano, e nessun altro
  suo test cambia. L'ha deciso lui, nella risposta 2.
- **Scostamenti e scelte, scritti nella nota**:
  1. **`ModuleGrants` non cambia comportamento** (il compito lo elencava fra i posti della regola): rifiuta ogni globale, anche
     `Awards.Assign`, perché un suo grant è su un dipartimento e può essere su una riga, e un globale chiesto «in generale» varrebbe
     ovunque. Solo un commento.
  2. **Il dipartimento di un grant globale si rifiuta** invece di leggerlo come «ovunque»: una chiave d'errore nuova, che la risposta di
     Carmine non nominava.
  3. **Un rifiuto intero di `Awards.Assign` ora vale**, anche per chi lo ha per ruolo: prima un rifiuto di un globale non valeva niente
     (per gli altri globali resta così).
  4. **Il testo di `errors.grant.globalPermission`** («un permesso non legato a un dipartimento non si assegna a mano») non era più vero, e
     cambia.
  5. **I livelli dell'MD** (coordinatore e assistente) erano una mia lettura del piano 0.77: il piano dice «l'MD», non i livelli.
     Confermati da Carmine dopo la revisione, con il rifiuto intero (3) e la `Awards.View` su ogni dipartimento (sotto).
  6. **Il commento di `AwardQueueMailTests`** (E10d) diceva «un grant non dà mai un permesso globale»: una frase corretta, nessuna
     riga di codice del test.
- **Trovato leggendo**: le risorse di `Awards.Assign` (la coda, il registro) non sono `IOwnedByDepartment`, quindi l'handler e la SPA
  chiedono solo il nome (`HasAny`, `holdsPermissionAnywhere`): un grant con un dipartimento, uno scope o un FIR si leggerebbe «ovunque».
  È il perché del «solo intero». E `Awards.Assign` porta `Awards.View` dove è tenuto lui (la regola «un permesso dell'area porta la sua
  `View`»): chi assegna legge ogni award, come voleva la T4b.
- ⚠️ **Trovato da un'altra sessione, dopo la prima stesura**: la sessione di E2b mi ha scritto il 1° ottobre che un grant senza
  dipartimento mette chi lo tiene dentro **ogni** dipartimento (`HubClaims.BuildIdentity`, i claim `dept`), quindi il coordinatore e
  l'assistente dell'MD avrebbero visto le righe `Department` di tutti. Misurato con il test d'integrazione: `user.departments` era tutti
  e nove. Corretto con `FromOutside` (sopra), nella forma che E2b stava scrivendo, concordata con quella sessione per non scrivere due
  volte lo stesso campo. La prima stesura della nota non ne parlava; ora ha il suo punto (§2 punto 7, §3 punto 3-bis).
- **Verificato, in locale** (1 ottobre 2026, una suite alla volta, sul codice definitivo, `main` a `db9268f`):
  - `dotnet build IvaoHub.sln` 0 avvisi; `dotnet format --verify-no-changes` sui 12 file C# toccati: pulito;
  - unità **913/913**; **integrazione intera, senza filtro, 441/441** (7,4 minuti); `AwardsAssignByGrantTests` da sola 4/4, nessuna
    chiamata a `ivao.aero` nel suo log. La prima stesura, senza `FromOutside`, aveva dato 912/912 e 441/441;
  - in `web/`: `pnpm lint`, `typecheck`, `format:check`, `i18n:check` (783 chiavi) verdi; `pnpm test` **596/596** in 81 file;
    `pnpm gen:api` senza differenze dopo la sua riscrittura;
  - `pnpm e2e` (smoke, dietro il suo lock): **163/163** al primo giro, compresa `permissions-fir-team.spec.ts` del maintainer, che
    costruisce l'elenco dei permessi senza il campo nuovo;
  - `pnpm e2e:full` sul banco suo (`http://127.0.0.1:5119`, `ivaohub_e2e_e10f` tolto prima, dietro il lock di Mailpit, un worker):
    **50/50** al primo giro (10,6 minuti). Il banco ha applicato 24 grant da `division.json`, `Awards.Assign` all'MD compreso, senza
    avvisi (letto nel log e nella tabella);
  - le prove al contrario, sul codice della fase, rimesso e toccato dopo ognuna: senza il filtro «solo intero» cade
    `OnlyAWholeGrantConfersIt`; senza il campo su `Awards.Assign` cadono sei test nuovi di unità, e i 27 di `EffectivePermissionsTests`
    restano verdi; senza il rifiuto nel catalogo cade il suo test; **senza `FromOutside` in `BuildIdentity`** cadono il test di unità
    sui claim e due d'integrazione (`user.departments` = `["MD","HQ","SOD","FOD","AOD",…]` invece di `["MD"]`);
  - le regole di `core-guard` rifatte in PowerShell dalla merge base: nessun file del maintainer, 14 del nucleo, la nota nuova — passa.
- **Non verificato**:
  - la CI (la dice la PR);
  - **la mail vera all'MD**: servirebbe uno staff dell'MD con un indirizzo, che i test dei contatti non vogliono. Che il riepilogo vada a
    chi ha il permesso lo prova `AwardQueueMailTests` (E10d); che l'MD lo abbia, `AwardsAssignByGrantTests`;
  - la schermata dei permessi che offre `Awards.Assign` in un browser vero: nessuna spec la guida (le scelte le prova
    `grantable.test.ts`, il server `AwardsAssignByGrantTests`);
  - il seme su un'installazione già avviata (la prova): si applica al primo avvio dopo il rilascio, per la regola di T5, e qui non è
    stato fatto girare;
  - chi non è dentro nessun dipartimento e riceve `Awards.Assign` per nome: la lista degli award gli risponde 403 fino alla metà
    «liste» di E2b. Oggi nessuno ce l'ha così.
- **La CI** sulla prima cima (`360045d`): `build-test` (23,6 minuti) e `core-guard` verdi.
- **Dopo la revisione** ([i rilievi del revisore][v213], «approvable») e **le risposte di Carmine** ([sulla #213][a213], in chat al
  master il 1° ottobre, pubblicate su sua istruzione):
  - **sì alle tre scelte** della sessione: coordinatore e assistente dell'MD; il rifiuto intero che toglie `Awards.Assign` anche a chi lo
    ha per ruolo; la `Awards.View` su ogni dipartimento che il grant porta. Registrate nella nota (intestazione, §3 punti 3, 3-bis e 8,
    «Da portare nel piano») e nell'handoff;
  - **il paletto facoltativo, preso**: il catalogo non nasce se `GrantableAlthoughGlobal` lo dice un permesso che non sia
    `Awards.Assign` (prima solo `Permissions.Manage`). `GrantableGlobalPermissionTests` passa da 11 a 17 test (una teoria su sei
    permessi e il globale di un modulo); senza il paletto ne cadono 7;
  - **l'ordine di merge con E2b** (#212), scritto nella nota (§3 punto 3-bis), nell'handoff e nel corpo della PR: in E2b il segno scrive
    anche un `!` nel cookie, quindi chi arriva seconda tiene una dichiarazione sola, somma le condizioni e rifà sul codice unito
    `AwardsAssignByGrantTests`, `GrantableGlobalPermissionTests` e le due classi di E2b;
  - **il merge di `main`** (`c441839`, con E2, #209), mai un rebase: **un conflitto solo**, `HANDOFF-M4.md` — l'intestazione di E10f con
    E2 unita e il prossimo passo di E2 (E2b, poi E3a); in «Lo stato» il paragrafo di E10f in cima e quello di E2 sotto, nessuna riga
    persa. I due file della divisione si sono uniti da soli (il grant all'MD per primo, quelli dell'ED dopo il training).
  - **Rifatto dopo il merge**, una suite alla volta: `dotnet build` 0 avvisi; `dotnet format --verify-no-changes` sui file C# toccati di
    nuovo: pulito; unità **953/953**; **integrazione intera, senza filtro, 445/445** (5,4 minuti); in `web/` `pnpm lint`, `typecheck`,
    `format:check`, `i18n:check` (784 chiavi) verdi, `pnpm test` **601/601** in 82 file, `pnpm gen:api` senza differenze; `pnpm e2e`
    **163/163**; `pnpm e2e:full` sul banco 5119 (`ivaohub_e2e_e10f` tolto prima, dietro il lock di Mailpit) **51/51** al primo giro
    (10,9 minuti, la spec in più è quella dello scheletro degli eventi); le regole di `core-guard` dalla merge base nuova (`c441839`): 23
    file, nessuno del maintainer, 14 del nucleo, la nota nuova — passa.
  - **E15a (#207) è entrata in `main` mentre giravano i controlli** della nuova cima, e la PR è tornata CONFLICTING: `main` (`99ab043`)
    unito sopra, mai un rebase, un conflitto solo in `HANDOFF-M4.md` (l'intestazione con E15a unita e il passo di E15b; in «Lo stato»
    E10f, poi E15a, poi E2). E15a porta codice del nucleo in `Core/Ivao/`, test di unità, una fixture e lo strumento: nessun file web,
    nessuna schermata, nessuna migrazione. Rifatti: `dotnet build` 0 avvisi; unità **978/978**; **integrazione intera, senza filtro,
    445/445** (5,3 minuti); `pnpm gen:api` senza differenze; `core-guard` dalla merge base `99ab043`: passa. Le suite web ed e2e qui
    sopra non sono state rifatte: il merge non tocca nessun file sotto `web/`. CI sulla cima `39d1f89`: `build-test` (24,5 minuti) e
    `core-guard` verdi.
  - **E10a (#210) unita, e il revisore ha chiesto di fondere `main`** ([commento sulla #213][m213]): `main` (`b88460a`) unito, mai un
    rebase, un conflitto solo in `HANDOFF-M4.md` (l'intestazione con E10a unita, la sua riga su E13a e la coda del master: **E10f entra
    prima di E2b, e la riconciliazione di `FromOutside` è di E2b**; in «Lo stato» E10f, poi E10a, poi gli altri). E10a porta codice del
    nucleo in `Core/Ivao/`, test di unità, fixture e lo strumento: nessun file web, nessuna schermata, nessuna migrazione. Rifatti:
    `dotnet build` 0 avvisi; unità **995/995**; **integrazione intera, senza filtro, 445/445** (5,5 minuti); `pnpm gen:api` senza
    differenze; `core-guard` dalla merge base `b88460a`: passa. Le suite web ed e2e non rifatte, per la stessa ragione.

[m213]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/213#issuecomment-5929486224

[v213]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/213#issuecomment-5926660925
[a213]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/213#issuecomment-5926811970

### E10g — Nucleo: la versione di un contratto

**Da dove viene**: non c'era in E0. L'ha portata la revisione di E5 (#228): il revisore ha girato a Carmine la domanda della versione
dell'esportazione per il Gate Manager, e **Carmine ha deciso** ([risposta 9 sulla #228][a228g]) che l'esportazione porta la versione
del suo contratto in un'intestazione sua — senza, o con una versione che l'hub non parla, 400 con le versioni accettate — e che il
contratto si scrive in un documento pubblico, come quello dell'agente dei tour. Il controllo c'era solo nei tour
(`AgentContract.RequireVersionAsync`), che gli eventi non referenziano: sulla classificazione chiesta dalla sessione che coordina prima
del codice, dalberone ha scelto il 6 ottobre di portarlo nel nucleo (caso b, come E10e). Branch `m4/e10g-contract-version`. **PR del
nucleo**, con la sua nota; nessuna migrazione; **E5 la aspetta**: la #228 è in coda dopo di lei.

1. **`ContractVersion`** in `Core/Auth/`, accanto ai token personali: l'intestazione del contratto, la versione corrente, le accettate,
   la chiave del titolo (del modulo) e il `code`; il filtro `RequireAsync`, che risponde esattamente come quello dei tour.
2. **Il costruttore** rifiuta quello che non può essere un contratto.
3. **La copia dei tour resta** in questa PR: la sostituisce una sessione di Carmine, come `GreatCircle` dopo E10e. La richiesta, e la
   domanda di una riga in `CLAUDE.md` §2, vanno a Carmine sulla PR.

**Test**: unità: i rifiuti e le accettate, la versione parlata, il titolo nella lingua di chi chiede, il costruttore; il test gemello con
il filtro dei tour.
**Fatta quando**: il nucleo ha la versione di un contratto e risponde come il filtro dei tour (il test gemello), così E5 la usa con i
suoi valori invece di scriverne una sua. La copia dei tour se ne va con la sessione di Carmine.

**Com'è andata** (6–7 ottobre 2026, branch `m4/e10g-contract-version`, PR #230, del nucleo senza coda, da `main` a `e9702b2`):

- **Fatto** (nota nuova `2026-10-06-la-versione-di-un-contratto-nel-nucleo`, scelta tecnica, con una richiesta e una domanda a Carmine):
  - **`src/IvaoHub.Core/Auth/ContractVersion.cs`**, namespace `IvaoHub.Core.Auth`: la forma che E5 aspettava, senza cambi —
    `ContractVersion(header, current, accepted, titleKey, code)`, le cinque proprietà e `RequireAsync(context, next)`, il codice dei tour
    riga per riga con i valori del contratto. Nessuna registrazione, nessuna migrazione, nessun endpoint, nessuna chiave, niente nel
    browser;
  - **`tests/IvaoHub.UnitTests/ContractVersionTests.cs`** (unità, 21): una richiesta passa nel filtro come la fa passare un endpoint, e il
    rifiuto si scrive come lo scrive il server; i rifiuti, le accettate, la versione parlata di un contratto alla versione 2, il titolo
    in inglese, in italiano, nella lingua della divisione e senza catalogo, i rifiuti del costruttore, le versioni copiate; **il test
    gemello**, che confronta il nucleo con i valori dei tour e `AgentContract.RequireVersionAsync` su 120 coppie (venti richieste, con e
    senza catalogo, in due lingue e senza utente) e vuole la stessa risposta byte per byte, e che dice quali richieste i tour accettano:
    `1`, `1` fra due spazi, `\t1`, `01`.
- **Scelte, scritte nella nota** (§3):
  1. **due rifiuti in più** del costruttore, oltre a quelli della fase: un'intestazione che non è un token di HTTP, e una versione
     ripetuta. I valori dei tour e quelli di E5 li passano;
  2. **niente `Announce`** per l'endpoint aperto: il passaggio dei tour non ne ha bisogno (`AgentContract` tiene `Header` e `Current`, e
     la riga 32 di `AgentEndpoints` resta com'è), ed E5 non ha un endpoint aperto;
  3. **il nome della nota è del 6 ottobre**: la fase è nata quel giorno sulla #228, e la nota di E5 la cita già così; è scritta nella
     notte sul 7.
- **Trovato** (nota §6): **il test gemello non vede la versione della risposta** — con la corrente al posto della parlata i suoi 120
  confronti passano tutti, perché i tour accettano solo la 1 —, e la vede solo il test del contratto alla versione 2.
- **La copia dei tour resta** (`CLAUDE.md` §0 regola 2, `core-guard`): due copie dello stesso filtro, tenute uguali dal test gemello,
  finché una sessione di Carmine non passa i tour al nucleo; la nota (§5) scrive quel passaggio riga per riga.
- **Letta la fase del nucleo che corre, E4b** (#226): niente in `Core/Auth/`; scrive l'intestazione di `HANDOFF-M4.md` e altri punti di
  `10` — un conflitto di documenti per chi arriva seconda, nessuna sovrapposizione di codice. Nessun messaggio alla sua sessione.
- **Verificato, in locale** (6–7 ottobre 2026, una suite alla volta, `main` a `e9702b2`):
  - `dotnet build IvaoHub.sln --no-incremental` 0 avvisi; `dotnet format --verify-no-changes` sui due file C#: pulito;
  - unità **1133/1133** (i 21 nuovi, i test di architettura compresi); `ContractVersionTests` da sola **21/21**;
  - **integrazione intera, senza filtro, 481/481** al primo giro (7,2 minuti), la prova della divisione «XX» compresa;
  - **le prove al contrario**, sul file del nucleo e poi rimesso (nota §6): con `NumberStyles.Integer` cadono il gemello e il rifiuto di
    `+1`; senza `Trim` il gemello e l'accettata con gli spazi; con la corrente al posto della parlata nell'intestazione solo il test del
    contratto alla versione 2;
  - in `web/`, dove niente cambia (i `node_modules` installati dal lockfile, senza cambiarlo): `pnpm lint` e `pnpm typecheck` verdi,
    `pnpm test` **625/625** in 85 file, `pnpm gen:api` senza differenze;
  - le regole di `core-guard` rifatte in PowerShell dalla merge base (`e9702b2`): cinque file, nessuno del maintainer né dei tour, un file
    del nucleo (`ContractVersion.cs`) con la nota nuova — passa.
- **Non verificato**:
  - la CI (la dice la PR);
  - `pnpm e2e` e `pnpm e2e:full`: nessuna schermata cambia;
  - `ContractVersion` su un endpoint vero, nella catena dell'hub (la policy del token prima, il servizio dei problemi di
    `AddProblemDetails`): i test di questa fase chiamano il filtro con un `DefaultHttpContext` e scrivono il problema senza quel servizio.
    Lo provano i test d'integrazione dell'esportazione di E5, e per i tour `PirepTests.Agent` dopo il passaggio;
  - il passaggio dei tour al nucleo, che è di Carmine.
- **La CI** sulla prima cima (`cc1b46c`): `build-test` (21,3 minuti) e `core-guard` verdi.
- **Dopo la revisione** ([i rilievi del revisore sulla #230][v230g], «approvable on the code») e **le risposte di Carmine** ([sulla
  #230][a230g], in chat al master il 7 ottobre, pubblicate su sua istruzione):
  - **sì al nucleo** invece di una copia nel modulo; **il passaggio dei tour** a `ContractVersion` lo fa una sua sessione dopo l'unione
    di questa PR, come lo scrive la nota (§5); **sì alla riga in `CLAUDE.md` §2**, che aggiunge il master con il piano. Registrate nella
    nota, ora **decisa** (intestazione, §5, «Da portare nel piano»), e nell'handoff;
  - **il rilievo basso**: la riga di E10g nella tabella delle fasi diceva «il filtro dei tour passa nel nucleo»; ora dice che la copia
    dei tour resta e che il passaggio è di una sessione di Carmine;
  - **il merge di `main`** (`7b84a75`, con E4b, #226), mai un rebase: **un conflitto solo**, `HANDOFF-M4.md` — l'intestazione di E10g
    con E4b unita e le risposte di Carmine; in «Lo stato» il paragrafo di E10g in cima e quello di E4b sotto, nessuna riga persa
    (controllato con il diff contro `main`: cambiano solo l'intestazione e la riga di che cosa mancava). `10` si è unito da solo, con la
    riga e la sezione di E4b accanto a E4. E4b non tocca `Core/Auth/`;
  - **rifatto dopo il merge**, come chiesto: `dotnet build` 0 avvisi; unità **1141/1141** (le 1133 e gli 8 di E4b). Non rifatte, perché
    il merge porta solo il codice di E4b, già verde sulla CI di `main`, e nessun file di E10g cambia: l'integrazione intera e le suite
    di `web/`; le corre la CI della nuova cima.

[a228g]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/228#issuecomment-6022686808
[v230g]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/230#issuecomment-6039666570
[a230g]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/230#issuecomment-6039777720

### E10h — Nucleo: il ritiro di chi ha mandato la riga

**Da dove viene**: non c'era in E0. L'ha trovata la sessione di E6a, il 7 ottobre 2026, leggendo il guardiano dell'interceptor prima di
scrivere il ritiro: il design (§1.6, §3.6, deciso da Carmine sulla #180) dice «ritirare cancella la riga», e il guardiano lascia al membro
creare e cambiare una riga `ISubmittedByMembers` e `IHasStakeholder`, non cancellarla (nota `2026-09-23-il-pirep` §5: «Cancellarla resta
del dipartimento»). Fra le tre strade offerte — una fase del nucleo prima (raccomandata), la domanda a Carmine prima, E6a senza il
ritiro — dalberone ha scelto la fase del nucleo. Branch `m4/e10h-stakeholder-withdraws`, da `main` a `e9702b2`. **PR del nucleo**, con
la sua nota (caso b); nessuna migrazione del nucleo; **E6a la aspetta**: unisce questo branch e va in coda dopo la sua PR.

1. **Il segno sull'entità**: `[WithdrawnByStakeholder]`, accanto a `ISubmittedByMembers`.
2. **Il guardiano**: un'entrata `Deleted` di un'entità `ISubmittedByMembers` e `IHasStakeholder` con il segno passa se l'interessato, com'era
   salvato, è chi scrive; tutto il resto come prima (il PIREP, un altro membro, lo staff con `Edit`, il superadmin).
3. **All'avvio**, accanto ai sei rifiuti della nota `2026-09-30-il-controllo-all-avvio-rinforzato`: il segno su un'entità che non è
   `ISubmittedByMembers` e `IHasStakeholder` ferma l'hub; la nota lo decide.

**Test**: integrazione, sul modulo di prova e la MariaDB vera: il membro se la riprende e l'audit dice che è stato lui; un altro membro no;
lo staff con `Edit` sì; una riga senza il segno resta del dipartimento. Unità: il rifiuto all'avvio.
**Fatta quando**: il membro cancella la riga che ha mandato dove l'entità lo dice, e solo lì; E6a ritira una prenotazione.

**Com'è andata** (7 ottobre 2026, branch `m4/e10h-stakeholder-withdraws`, PR #232, del nucleo senza coda, da `main` a `e9702b2`):

- **Fatto** (nota nuova `2026-10-07-il-ritiro-di-chi-ha-mandato-la-riga`, **Proposta**, con la domanda a Carmine sulla #232):
  - **`WithdrawnByStakeholderAttribute`** in `src/IvaoHub.Core/Division/DomainContracts.cs` (namespace `IvaoHub.Core.Division`,
    `AttributeUsage(AttributeTargets.Class)`), la forma che E6a aspettava, senza cambi di nome; il commento di `ISubmittedByMembers` dice
    ora che cancellare resta del dipartimento «unless the entity says its member takes it back»;
  - **il guardiano** (`HubSaveChangesInterceptor.EnsureWriteIsAllowed`), subito dopo l'eccezione di T11: un'entrata `Deleted` di
    un'entità `ISubmittedByMembers` e `IHasStakeholder` con il segno passa se l'interessato letto dai valori originali
    (`entry.OriginalValues.ToObject()`) è chi scrive; nessun controllo dei dipartimenti, perché un'eliminazione non sposta niente;
  - **il settimo rifiuto all'avvio**: `HubSaveChangesInterceptor.VerifyWithdrawals(entities)`, chiamato da `HubPipeline.InitializeAsync`
    subito dopo `VerifyAlternatives`, sul modello di ogni contesto;
  - **il modulo di prova**: `SampleSubmission` (`smp_submissions`, con il segno, come una prenotazione) e `SampleReport` (`smp_reports`,
    senza, come un PIREP), migrazione `AddSampleSubmissions` del solo contesto di prova;
  - **i test**, con i VID 761037, 761047 e 761048 (lasciati da E6a): `WithdrawnByStakeholderTests` (integrazione, 5) e
    `VerifyWithdrawalsTests` (unità, 5).
- **Scelte, scritte nella nota** (§3):
  1. **una terza condizione del rifiuto**, `IOwnedByDepartment`, oltre alle due della fase: il guardiano non guarda affatto una riga senza
     dipartimento, e il segno lì sarebbe ignorato in silenzio;
  2. **il rifiuto fuori da `VerifyAlternatives`**, accanto al guardiano che legge il segno: il segno non è un permesso, e il catalogo non
     serve;
  3. **l'interessato com'era caricato** (al primo giro scritto «salvato»: vale solo per una riga letta, sotto), non come lo dice l'istanza
     in mano: un test prova che chi scrive il suo VID nella riga di un altro prima di toglierla non passa.
- **Trovato**: `dotnet format` sul file toccato `src/IvaoHub.Web/HubPipeline.cs` chiedeva uno spazio alla riga 234 (`=await`, venuto con
  la #218): sistemato in un commit a parte (`style`), senza effetti.
- **Il lato del modulo**: la sessione di E6a ha unito il branch a `55d7658` (il suo merge `96ddd21`, nessun conflitto) e ha messo il
  segno su `EventBooking`; il ritiro del pilota, che prima cadeva con 403 (`Expected: NoContent`, `Actual: Forbidden`), risponde 204 con
  l'audit a nome del pilota, e lì `WithdrawnByStakeholderTests` ed `EventsBookingsTests` danno 16 su 16.
- **Verificato, in locale** (7 ottobre 2026, una suite alla volta, `main` a `e9702b2`):
  - `dotnet build IvaoHub.sln` 0 avvisi; `dotnet format --verify-no-changes` sui dieci file C# toccati, migrazioni comprese: pulito;
  - unità **1117/1117** (i 5 nuovi e i test di architettura compresi);
  - integrazione intera, senza filtro, **486/486** al primo giro (9,7 minuti, con la suite di E6a che girava accanto, ognuna con il suo
    container); `WithdrawnByStakeholderTests` da sola 5/5;
  - **la prova al contrario**: con l'interceptor e `HubPipeline.cs` di `main` rimessi (il segno resta, il modulo di prova lo usa), della
    classe nuova cade solo il ritiro del membro (4/5, `VID 761037 does not hold Sample.Edit on any of ED`); rimessi i file della fase,
    toccati e ricompilati, 5/5;
  - in `web/`, dove niente cambia (i `node_modules` installati dal lockfile, senza cambiarlo): `pnpm lint` e `pnpm typecheck` verdi,
    `pnpm test` **625/625** in 85 file, `pnpm gen:api` senza differenze;
  - le regole di `core-guard` rifatte in PowerShell dalla merge base (`e9702b2`): tredici file, nessuno del maintainer, cinque del nucleo
    con la nota nuova — passa.
- **Non verificato**:
  - la CI (la dice la PR);
  - `pnpm e2e` e `pnpm e2e:full`: nessuna schermata cambia, quindi né la porta 5129 né `ivaohub_e2e_e10h` sono stati usati;
  - un endpoint vero del ritiro su questo branch: la fase prova il guardiano senza un endpoint davanti, e l'endpoint del pilota è di E6a,
    che lo prova sul suo branch (sopra).

**Dopo la revisione** (7 ottobre 2026, [i rilievi][rv232] e [le risposte di Carmine][a232] sulla #232, quelle date in chat alla sessione
master e pubblicate su sua istruzione):

- **`main` unito sul branch** a `7b84a75` (la #226 di E4b): conflitto solo in `HANDOFF-M4.md`, risolto con l'intestazione di E10h
  aggiornata e il blocco di E4b subito sotto quello di E10h; `10` si è unito da solo.
- **La nota è decisa**: sì alla forma (risposta 1); **il limite della riga mai caricata si accetta e si scrive, come per T11** (risposta 2,
  sul rilievo 2): il guardiano legge l'interessato dai valori originali del tracker, quindi **l'endpoint deve caricare la riga; uno stub
  passa**. La frase sta nel riassunto dell'attributo, nel commento del guardiano, nella nota (§3.2) e nella trappola di `HANDOFF-M4.md`; il
  test `AStubNeverLoadedIsBelievedAsItsCallerWroteIt` fissa il caso com'è. «Com'era salvata» diventa «com'era caricata» dove lo diceva
  (il test `TheRowAsItWasLoadedSaysWhoseItIs`, la variabile `loaded` del guardiano).
- **Il rilievo 3**: il riassunto dell'attributo dice anche l'alternativa segnata `AlsoOnDeletion`; quello di `VerifyWithdrawals` dice
  «insieme», con le parole della risposta 1.
- **Il rilievo 6** (il segno su un'entità con un permesso `DeniedToStakeholder`) era ancora aperto: nella nota (§6.3) con la
  raccomandazione — una frase, non un ottavo rifiuto — e nessun codice finché Carmine non rispondeva (sotto, la risposta).
- **Verificato** dopo il merge e le correzioni: `dotnet build IvaoHub.sln` 0 avvisi; `dotnet format --verify-no-changes` sui tre file C#
  toccati: pulito; unità **1125/1125** (le 8 di E4b comprese); integrazione intera, senza filtro, **492/492** al primo giro (5,8 minuti);
  `WithdrawnByStakeholderTests` da sola 6/6; le regole di `core-guard` dalla nuova merge base (`7b84a75`): tredici file, cinque del nucleo
  con la nota nuova — passa. Il web non cambia con questa fase e non si è rifatto: lo rifà la CI.

**Dopo la risposta sul rilievo 6** (7–8 ottobre 2026, [la risposta 3 corretta][a3232] di Carmine sulla #232, data in chat alla sessione
master e pubblicata su sua istruzione):

- **Una frase nel riassunto del segno, non un ottavo rifiuto all'avvio**, come raccomandato: *mai su una riga su cui lo staff decide
  qualcosa del membro — cancellarla cancellerebbe la decisione; il guardiano non sa né lo stato né l'ora, e fino a quando un membro si
  ritira lo dice l'endpoint del modulo*; e **la nota di ogni fase che mette il segno dice perché la sua riga non porta decisioni**. Sta nel
  riassunto di `[WithdrawnByStakeholder]` (`DomainContracts.cs`), nella nota (§3.1, §6.3, «Da portare nel piano») e nell'handoff; nessun
  altro codice. La risposta delle 15:41 ([qui][a3232old]), che chiedeva l'ottavo rifiuto con un test, era data prima che Carmine vedesse la
  raccomandazione, ed è sostituita da questa: niente di quella risposta è entrato nel codice.
- **`main` unito di nuovo** a `1f2a687` (le #230 di E10g, #228 di E5 e #234, il piano 1.31): conflitti solo nei documenti — in `10` la
  riga e la sezione di E10g prima di quelle di E10h; in `HANDOFF-M4.md` l'intestazione di E10h aggiornata (con il testo di E5 che resta
  vero), il blocco di E10h in cima e poi quelli di E5, E10g ed E4b, e in «Che cosa manca» prima E10g poi E10h.
- **Verificato**: `dotnet build IvaoHub.sln` 0 avvisi; `dotnet format --verify-no-changes` su `DomainContracts.cs`: pulito; unità
  **1187/1187**; integrazione intera, senza filtro, **497/497** al primo giro (5,5 minuti), `WithdrawnByStakeholderTests` compresa; le
  regole di `core-guard` dalla merge base `1f2a687`: tredici file, cinque del nucleo con la nota nuova — passa.

[rv232]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/232#issuecomment-6039667157
[a232]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/232#issuecomment-6039778269
[a3232]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/232#issuecomment-6041679155
[a3232old]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/232#issuecomment-6041353964

### E10i — Nucleo: il grant su una riga scrive la sua riga

**Da dove viene**: non c'era in E0. L'ha trovata la sessione di E6a (la #233), il 7–8 ottobre 2026, misurando il ritiro di una
prenotazione da parte dello staff: un VID con `EventBookings.Edit` su un evento solo (design §6.2, «anche su un evento solo») passava
l'autorizzazione dell'endpoint e cadeva al salvataggio, perché il guardiano dell'interceptor chiedeva `{Area}.Edit` **senza lo scope della
riga** (`RequireAny`), mentre l'unico handler lo chiede con lo scope. dalberone l'ha segnalata a Carmine con [l'issue #235][i235], senza
toccare il nucleo; **Carmine ha risposto** ([sulla #235][a235], in chat alla sessione master e pubblicata su sua istruzione): sì, come fase
del nucleo di M4; e un grant su un evento solo **crea un figlio di quell'evento** (uno slot, una rotta), **mai un evento nuovo**. Branch
`m4/e10i-scoped-grant-writes`, da `main` a `0f72737`. **PR del nucleo**, con la sua nota (caso b); nessuna migrazione del nucleo; da unire
prima della fase del modulo che se ne serve.

1. **Il guardiano** chiede `{Area}.Edit` con lo scope della riga, in modifica e all'eliminazione, come l'handler; anche quando la riga
   cambia dipartimenti o FIR (la seconda domanda, sulla riga di prima).
2. **Alla creazione**: una riga nuova figlia di una riga con lo scope (uno slot, una rotta di un evento) la crea un grant su quella riga;
   una riga nuova che non è figlia resta com'è. Come il nucleo sappia «figlia di», lo fissa la nota con **una regola generica**, mai una
   che nomina gli eventi.
3. **Le alternative** chiedono già lo scope in modifica: **una domanda sola**, non due.

**Test**: integrazione, nel modulo di prova sul guardiano e sugli endpoint veri degli slot: un grant su un evento cambia e toglie lo slot
di quell'evento; 403 sulle righe di un altro evento; crea uno slot del suo evento e non un evento nuovo; un grant senza scope come oggi; lo
spostamento fra dipartimenti chiede ancora i due lati. Ognuno cade sul codice di `main`.
**Fatta quando**: chi ha un grant su un evento solo ne carica, corregge e toglie gli slot, e non tocca un altro evento.

**Com'è andata** (9 ottobre 2026, branch `m4/e10i-scoped-grant-writes`, PR #237, del nucleo senza coda, da `main` a `0f72737`):

- **Fatto** (nota nuova `2026-10-09-il-grant-su-una-riga-scrive-la-sua-riga`, **decisa** da Carmine sulla #235: la forma nel codice è
  della nota, e segue le due risposte):
  - **una domanda sola** nel guardiano, `Holds(permission, departments, scope, fir)` — tenuto su uno dei dipartimenti della riga, con il
    suo scope e il suo FIR, come chiede l'handler —, per `{Area}.Edit` (`RequireAny`) e per ogni alternativa
    (`IsWrittenWithAnAlternative`);
  - **lo scope della riga**, `RowScope`: della riga nuova o cambiata com'è scritta, della riga tolta com'era (`OriginalScope`, dai valori
    originali), come il FIR;
  - **alla creazione, lo scope con cui la riga nuova risponde**: una figlia risponde con lo scope della riga sopra di lei (uno slot con
    quello del suo evento), e un grant su quella riga la crea; una riga che risponde con il suo scope lo costruisce sulla chiave che il
    database non ha ancora dato (`events:event:0`), che nessun grant nomina, e un grant su un evento non crea un evento nuovo. Nessun segno
    sull'entità; le due condizioni su cui si regge — un grant si scrive su una riga che esiste, e lo scope proprio di una riga si costruisce
    sulla sua chiave — stanno nel riassunto di `IHasResourceScope` (nota §3.3);
  - **lo spostamento fra scope**, `IsMoved`: una modifica che cambia dipartimenti, FIR **o scope** chiede `Edit` anche sulla riga di prima,
    e nessuna alternativa la lascia passare;
  - **il modulo di prova**: `SamplePart` (`smp_parts`), una parte di un item che risponde con lo scope del suo item (`SampleItem.ScopeOf`,
    nuovo), con le due alternative di `SampleRecord`; migrazione `AddSampleParts` del solo contesto di prova;
  - **i test**, con il VID 761097: `ResourceScopeWriteTests` (integrazione, 6, sul guardiano) ed `EventsScopedGrantTests` (integrazione,
    2, sugli endpoint veri: il caricamento di una tabella, uno slot creato, corretto e tolto; l'evento cambiato; 403 su un altro evento e
    su un evento nuovo).
- **Scostamenti, scritti nella nota** (§3.3, §3.4, §6), conseguenze della forma e non righe delle risposte, dette al revisore:
  1. **le alternative segnate `AlsoOnCreation`** chiedono la creazione con lo scope della riga nuova, come `Edit`, dove la nota di A3
     diceva «senza scope»: una domanda sola; oggi non cambia niente, perché nessuna entità ha un'alternativa che crea e uno scope preso da
     sopra;
  2. **nessuna alternativa sposta una riga fra scope**: chiude per lo scope il punto 2 trovato in A3 (lo scope guardato solo dopo la
     scrittura), che la nota di A3b lasciava al maintainer; nessuna riga di oggi cambia il suo scope con un'alternativa.
  Se Carmine preferisce lasciarle com'erano, ognuna è una riga del guardiano e un test.
- **Trovato**: ⚠️ **`WeatherTests.AForecastIsAskedForWithADateAndWithoutHours`** (unità, del maintainer) cade su ogni ramo, `main`
  compreso, **dalle 06:00 UTC del 9 ottobre 2026**: chiede la storia del meteo del 9 settembre 2026 alle 06:00, e
  `NoaaWeatherClient.GetHistoryAsync` risponde `null` quando la finestra comincia più di 30 giorni prima di `DateTime.UtcNow`
  (`IWeatherSource.HistoryWindow`). Una data fissa contro l'ora vera: una bomba a tempo, non di questa fase. Non toccata (`CLAUDE.md` §0
  regola 3): detta nella PR e alle sessioni di E6a, E6b, E10j ed E10k; la sessione di E6a l'ha segnalata a Carmine con
  [l'issue #236][i236], con le due strade (il client che legge `IClock`, o la data del test calcolata da adesso).
- **Verificato, in locale** (9 ottobre 2026, `main` a `0f72737`):
  - `dotnet build IvaoHub.sln` 0 avvisi; `dotnet format --verify-no-changes` sui nove file C# toccati, migrazioni comprese: pulito;
  - unità 1186/1187: cade solo `WeatherTests.AForecastIsAskedForWithADateAndWithoutHours`, la bomba a tempo qui sopra;
  - le due classi nuove con quelle del guardiano che c'erano (`AlternativeWritePermissionTests`, `WithdrawnByStakeholderTests`,
    `ResourceScopeTests`, `AssignedRowPermissionTests`, `FirTeamPermissionTests`): 33/33;
  - **la prova al contrario**: con `HubSaveChangesInterceptor.cs` e `DomainContracts.cs` di `main` rimessi e ricompilati, le 8 nuove
    cadono tutte, ognuna dove la fase cambia qualcosa (`VID 761097 does not hold Sample.Edit on any of ED`; sugli endpoint 403 per
    `EventBookings.Edit` al caricamento e per `Events.Edit` alla modifica; e `Sample.Decide` tenuto sui due item che sposta la parte,
    `No exception was thrown`); rimessi i file della fase, toccati e ricompilati, con lo stesso diff, 8 su 8;
  - **la condizione 1 della nota** (§3.3), con una prova buttata, mai nel ramo: un permesso scritto su `sample:item:0` crea un item nuovo,
    perché al guardiano la riga nuova risponde con `sample:item:0`; tolta la prova, il progetto dei test ricompilato senza;
  - l'integrazione intera, senza filtro: **505/505** al primo giro (5,4 minuti);
  - in `web/`, dove niente cambia (i `node_modules` installati dal lockfile, senza cambiarlo): `pnpm lint` e `pnpm typecheck` verdi,
    `pnpm test` **643/643** in 88 file, `pnpm gen:api` senza differenze;
  - le regole di `core-guard` rifatte in PowerShell dalla merge base (`0f72737`): dodici file, nessuno del maintainer, quattro del nucleo
    con la nota nuova — passa.
- **Non verificato**: la CI (la dice la PR; `build-test` cadrà sulla bomba a tempo del meteo, l'issue #236); `pnpm e2e` e
  `pnpm e2e:full`: nessuna schermata cambia, quindi né la porta 5129 né `ivaohub_e2e_e10i` sono stati usati; le prenotazioni (la #233 non
  è su `main`): la stessa regola le copre, e la rivede la sessione di E6a dopo il merge.
- **Quello che la CI ha saltato**: `build-test` sulla prima testa (`e248dff`) è caduto a «Test .NET» sul solo test del meteo (1691 su
  1692), e ha saltato ogni passo dopo. Rifatti in locale, sulla stessa testa e nell'ordine del workflow, su richiesta della sessione
  coordinatrice: il controllo che i test di spina dorsale girino (`ArchitectureTests` 15 su 15 scritti, `ForkabilityXxDivisionTests` 3 su
  3), `gen:api` senza differenze, lint, `format:check`, typecheck, `pnpm test` 643/643, `i18n:sync` e `i18n:check`, `build`,
  `git diff --exit-code` pulito; scritti nel corpo della PR sotto «Not verified by CI». Lo smoke no: gira su `vite preview` con ogni
  `/api/**` finto (`web/e2e/fixtures.ts`), e nessun file di `web/` cambia.

**Dopo la revisione** (9 ottobre 2026, [i rilievi del revisore][rv237], «approvabile sul codice, con un test da aggiungere», e le risposte
di Carmine sulla #237, [1–3][a237] e [4][a4237], date in chat alla sessione master e pubblicate su sua istruzione):

- **Il rilievo 1, da correggere**: un test nuovo, `ARemovedPartIsJudgedByTheItemItHadNotByTheOneWrittenIntoIt` — una parte dell'altro
  item, caricata, con l'id dell'item tenuto scritto dentro e tolta nello stesso salvataggio: il grant sull'item tenuto è rifiutato, quello
  sull'item che aveva la toglie. **Provato che cade** con il guardiano che legge lo scope dell'istanza all'eliminazione (una modifica
  locale, mai nel ramo: `No exception was thrown`); rimesso il file della fase, toccato e ricompilato con lo stesso diff, la classe 7 su 7.
- **I rilievi 2 e 3, minori**: due frasi nel riassunto di `IHasResourceScope` e nella nota (§3.2) — ⚠️ uno stub mai letto è creduto
  com'è scritto, scope compreso (il limite di E10h vale anche qui), e uno scope si costruisce dalle sole colonne mappate (la copia dei
  valori originali non carica navigazioni).
- **Le risposte di Carmine**, registrate nella nota (§6.1, «Stato»): sì all'alternativa che crea con lo scope della riga nuova, sapendo
  che sostituisce il «senza scope» di A3 (1); sì, nessuna alternativa sposta una riga fra scope (2); «mai un evento nuovo» per
  convenzione, senza controllo sulla chiave (3); `EventBookings.Edit` su un evento solo e la propria prenotazione restano come sono (4).
  Gli scostamenti qui sopra sono quindi decisi.
- **`main` unito** a `aa3707a` (la #241 di Carmine, 0.6.6: il client di NOAA misura la finestra con `IClock`, e il test del meteo della
  #236 torna verde), senza conflitti, dopo la #241 e come chiede il revisore: un push solo, così `build-test` gira intero.
- **Verificato**, dopo il merge: `dotnet build IvaoHub.sln` 0 avvisi; `dotnet format --verify-no-changes` sui due file C# della revisione:
  pulito; unità **1187/1187** (il meteo compreso); integrazione intera, senza filtro, **506/506** al primo giro (9,8 minuti, con le suite
  di altre sessioni accanto); nel web, nell'ordine del workflow, `gen:api` senza differenze, lint, `format:check`, typecheck,
  `pnpm test` 643/643, `i18n:sync` e `i18n:check`, `build`, `git diff --exit-code` pulito; le regole di `core-guard` dalla nuova merge
  base (`aa3707a`): quattro file del nucleo con la nota nuova, nessuno del maintainer — passa.
- **`main` unito di nuovo** a `ba06d66` il 10 ottobre (la #233 di E6a, la #240 di E6b, la #243 con il piano 1.32, la #244 con la 0.6.7),
  dopo [la richiesta del revisore][m2237], che ha letto le correzioni e le trova come chiesto: conflitto solo in `HANDOFF-M4.md`, risolto
  con l'intestazione di E10i aggiornata e il suo blocco in cima, sotto quelli di E6b ed E6a; `10` si è unito da solo. Nessun test delle
  prenotazioni cambia con il guardiano nuovo: `EventsBookingsTests` prova il membro di un evento solo su **un altro** evento (403
  dall'handler), e la trappola di E6a «un grant su un evento solo non scrive» è chiusa da questa fase (detto nell'handoff).
- **Verificato**, dopo il secondo merge: `dotnet build IvaoHub.sln` 0 avvisi; unità **1203/1203**; integrazione intera, senza filtro,
  **529/529** al primo giro (7,1 minuti), le prenotazioni di E6a ed E6b comprese; nel web `gen:api` senza differenze, lint,
  `format:check`, typecheck, `i18n:sync` e `i18n:check` (821 chiavi), `build`, `git diff --exit-code` pulito, e `pnpm test` **679/679**
  in 93 file — al primo giro, con l'integrazione che girava accanto, era caduto per tempo un test del nucleo che la fase non tocca
  (`BodyEditor.test.tsx`, «undo gives the body back», 5,2 s su 5): da solo 3 giri su 3, e il giro intero, ripetuto da solo, 679/679; le
  regole di `core-guard` dalla merge base `ba06d66`: dodici file, quattro del nucleo con la nota nuova — passa.

[i235]: https://github.com/SkyMistery/Ivao-Italy-Hub/issues/235
[a235]: https://github.com/SkyMistery/Ivao-Italy-Hub/issues/235#issuecomment-6070088402
[i236]: https://github.com/SkyMistery/Ivao-Italy-Hub/issues/236
[rv237]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/237#issuecomment-6083800096
[a237]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/237#issuecomment-6083875849
[a4237]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/237#issuecomment-6083895328
[m2237]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/237#issuecomment-6096404865

### E10j — Nucleo: i job che recuperano e il POST pianificato

**Da dove viene**: non c'era in E0, dove il recupero era della coda del maintainer (le regole di tutte le fasi, «I job»; E9, ⚠️). È la
voce 2 della coda del codice del nucleo (`HANDOFF.md`): la strada B e la strada E della nota `2026-09-28-i-job-quando-passenger-spegne-l-hub`,
decise da Carmine sulla #165. `dalberone` l'ha offerta sulla issue #231 perché E9 la chiede (il promemoria del giorno prima di E6b e
`events-release` girano solo a processo vivo), e **Carmine l'ha affidata a lui** ([la risposta][a231j], autore `SkyMistery`: una fase
del nucleo sua, una PR sua e una nota nuova che fissa la forma nel codice; il master la rivede tutta). Branch `m4/e10j-jobs-catch-up`,
da `main` a `0f72737`. **PR del nucleo**, senza coda, con la sua nota; nessuna migrazione.

1. **Un job è dovuto** quando il suo cron ha un'occorrenza fra l'inizio del suo ultimo giro in `hub_jobs_log` e adesso, nel fuso
   del trigger; si controlla qualche secondo dopo l'avvio e poi ogni minuto, e si lancia con `IScheduler.TriggerJob`. Generico per
   ogni job, anche dei moduli; nessuna tabella nuova, nessun job nuovo.
2. **Le quattro correzioni**: un solo esecutore per job fra più processi; l'esito di ogni mail salvato subito
   (`NotificationDispatchJob`); il riepilogo delle 07:00 una volta al giorno (`ReviewDigestJob` è di Flight Ops: il nucleo dà il modo
   generico, il resto è una domanda al maintainer); i fusi espliciti dei trigger.
3. **Il `POST` protetto** che l'operazione pianificata di Plesk chiama: fa il lavoro dovuto dentro la richiesta, con un token dei
   segreti, rifiutato senza; scritto in `docs/DEPLOYING.md`.

**Test**: integrazione: un giro perso mentre il processo era spento gira all'avvio dopo; uno non dovuto no; di due processi uno solo
lo fa; l'esito di una mail si salva una per una, e un processo fermato a metà lotto non rimanda niente di già mandato; il `POST` è
rifiutato senza il token e con il token fa girare i dovuti. Ognuna cade sul codice di `main`.
**Fatta quando**: un job dell'hub gira una volta per occorrenza del suo cron qualunque processo sia vivo, e l'operazione pianificata ha
il suo indirizzo.

**Com'è andata** (9 ottobre 2026, branch `m4/e10j-jobs-catch-up`, PR #239, del nucleo senza coda, da `main` a `0f72737`):

- **Fatto** (nota nuova `2026-10-09-i-job-che-recuperano`, **Proposta**, con tre domande a Carmine sulla #239; il codice è la
  raccomandazione di ognuna):
  - **`src/IvaoHub.Core/Jobs/`** (nuovo, namespace `IvaoHub.Core.Jobs`): `JobSchedule` (la regola «dovuto», pura, con
    `JobCron`), `ScheduledJobs` (il guardiano, un `ITriggerListener` su tutti i trigger, e `RunDueAsync`, il lancio dei dovuti),
    `JobLocks` (i blocchi `hub-job:<database>:<job>` di un processo su una sua connessione), `JobCatchUp` (il `BackgroundService` del
    recupero), `JobRunEndpoints` (`POST /api/jobs/run`, `RunDueJobs`), `JobOptions` e `JobOptionsValidator` (`Jobs:CatchUp`,
    `Jobs:Token`), `JobServiceCollectionExtensions.AddHubJobs`;
  - **`src/IvaoHub.Core/Services/DatabaseLock.cs`** (nuovo): la meccanica di `GET_LOCK` presa da `InitialisationLock`, che ora la
    usa con la stessa API pubblica, gli stessi messaggi e le stesse parole di `starts.txt`;
  - **`NotificationDispatchJob`**: l'esito di ogni mail salvato dopo la mail, senza il token del giro;
  - **i fusi**: `notification-dispatch` in UTC (`NotificationServiceCollectionExtensions.TriggerName`), `fir-boundaries-sync` nel
    fuso della divisione con la pipeline delle opzioni (`AirspaceServiceCollectionExtensions.TriggerName`);
  - **`Program.cs`**: `AddHubJobs()` e `MapJobRunEndpoints()`; e un commit `style` a parte, l'ordine delle `using` che `dotnet
    format` chiedeva già su `main`;
  - **`web/src/shared/api/schema.d.ts`** rigenerato (`RunDueJobs`, `JobRunResponse`); **`docs/DEPLOYING.md`**: il token nei segreti,
    la sezione sull'operazione pianificata, i controlli dopo una consegna, i limiti noti;
  - **i test**: `ScheduledJobsTests` (integrazione, 5, con due job sonda e ogni altro job in pausa), `JobLocksTests` (integrazione,
    2), `NotificationOutcomeTests` (integrazione, 1), `ScheduledJobsTests` (unità, 12 metodi, 17 casi). Nessun VID: le mail della
    prova sono per caselle condivise (VID zero).
- **Scelte, scritte nella nota** (§1):
  1. **l'ultimo giro *finito*, non *riuscito*** (domanda 1): con «riuscito» un giro `partial` o `failed` si rifarebbe ogni minuto
     (`RefDataSyncJob` riscaricherebbe 14 MB di aeroporti ogni minuto);
  2. **il blocco del database, non un giro `running` con una scadenza** (domanda 2), e **una connessione sola per processo** per
     tutti i blocchi dei suoi job: al primo risveglio del mattino una decina di job partono insieme, e il server ha un tetto di
     connessioni per utente. Il primo giro di codice aveva una connessione per giro, come `InitialisationLock`: cambiato prima della
     PR;
  3. **la memoria del processo** accanto al registro: `FlightCheckJob` non scrive una riga quando non trova niente, e senza la memoria
     il controllo di ogni minuto lo lancerebbe ogni minuto;
  4. **un secondo di tolleranza**: un'occorrenza entro un secondo dall'inizio di un giro è di quel giro (il riepilogo di ieri
     recuperato alle 06:59:59 non riparte alle 07:00);
  5. **il recupero acceso per difetto solo in `Production`**: i test d'integrazione e il banco e2e non vedono giri che non hanno
     chiesto, e non chiamano servizi fuori; il guardiano invece è acceso ovunque;
  6. **il `POST` aspetta al più 80 s** i giri che lancia e quelli già in corso, dentro i 100 s di Cloudflare; **solo il token
     nell'intestazione** (domanda 3: «Recupera un URL» fa una GET senza intestazioni);
  7. **niente nei moduli**: gli eventi e il training hanno trigger ogni quarto d'ora, che cade agli stessi istanti in ogni fuso; gli
     otto trigger di Flight Ops sono una richiesta al maintainer (nota §3), come i tour dopo E10e ed E10g.
- **Trovato, e scritto nella nota**: ⚠️ **Quartz.NET non fa scattare un trigger in anticipo**. Il primo giro di codice prendeva come
  «adesso» il più tardi fra l'orologio e l'ora del trigger, per il Quartz di Java, che si sveglia 2 ms prima: nell'IL della 3.20 il
  ciclo di `QuartzSchedulerThread` aspetta finché manca più di zero, e su 31 scatti misurati il listener è arrivato sempre dopo l'ora
  (da 0,07 a 49 ms). Tolto. ⚠️ **Quartz tiene uno scheduler per nome in un processo**: due host di un test con lo stesso nome
  condividerebbero lo scheduler, quindi `ScheduledJobsTests` dà a ogni host un nome suo. ⚠️ **Quartz avvisa i listener di un job
  prima di quelli del trigger**: il blocco torna dopo che il job risulta finito, e il test dei due processi aspetta il blocco libero
  prima dell'ultimo lancio, per provare la rilettura del registro e non il blocco occupato.
- **Lette le fasi del nucleo che corrono**, dai file delle loro PR: **E10i** (#237: l'interceptor, `DomainContracts.cs`, il modulo di
  prova) ed **E10k** (#238: il web, le lingue del nucleo, `UI-GUIDELINES.md`) non hanno file di codice in comune con questa; con tutte e
  due solo `10` e `HANDOFF-M4.md`, un conflitto di documenti per chi è unita dopo. **E6b**: avvisata di come il recupero copre il suo
  promemoria; il suo `events-reminders` scrive già la riga con `FinishedAt` su ogni uscita, e il suo trigger dice UTC.
- **Verificato, in locale** (9 ottobre 2026, `main` a `0f72737`):
  - `dotnet build IvaoHub.sln` 0 avvisi; `dotnet format --verify-no-changes` sui 17 file C# toccati: pulito, dopo l'ordine delle `using`
    di `Program.cs` (un commit `style` a parte: `dotnet format` lo chiedeva già su `main`);
  - unità **1203/1204**: cade solo `WeatherTests.AForecastIsAskedForWithADateAndWithoutHours`, la data fissa uscita dai 30 giorni di
    NOAA (#236), rossa su ogni ramo da stamattina e del maintainer; `ScheduledJobsTests` e `InitialisationKeyTests` 26/26;
  - **integrazione intera, senza filtro, 505/505** al primo giro (9,5 minuti); le quattro classi nuove con `InitialisationMarkerTests`
    17/17 dopo l'ultimo ritocco;
  - **la prova al contrario**: `Program.cs`, `NotificationDispatchJob.cs`, i due file dei trigger e `InitialisationLock.cs` rimessi da
    `0f72737`, toccati e ricompilati (i tipi nuovi restano, non registrati): **cadono tutte e sei** le prove di comportamento — due giri
    invece di uno (`OfTwoProcesses…`, `ARunDone…`), 404 invece di 401, nessun giro in 30–60 s (`ARunLost…`, `TheScheduledTaskRuns…`),
    le due mail partite rimaste `Pending`; rimessi i file della fase, toccati e ricompilati, tutte verdi;
  - **una sonda usa e getta** (`ZzThrowaway…`, cancellata): 31 scatti di un cron di ogni secondo, sempre dopo l'ora prevista (§ sopra);
  - in `web/`: `pnpm lint`, `typecheck`, `format:check`, `i18n:check` verdi; `pnpm test` **643/643 in 88 file** (un primo giro è morto
    di memoria, con un simulatore di volo aperto accanto: il secondo è pulito); `pnpm gen:api` con l'endpoint nuovo, nel commit;
  - `pnpm e2e:full` sul banco `http://127.0.0.1:5130`, database `ivaohub_e2e_e10j` nuovo, dietro il lock di Mailpit: **57/57** al primo giro (11,1 minuti), e nel log del banco nessuna riga del guardiano (nessun blocco che non si è potuto chiedere, nessun giro saltato);
  - le regole di `core-guard` rifatte in PowerShell dalla base di merge (`0f72737`): 22 file, nessuno del maintainer, 13 del nucleo con la nota nuova — passa.
- **Non verificato**:
  - la CI (la dice la PR; il test del meteo sarà rosso, sopra);
  - **Passenger vero**: due processi veri, un processo spento e risvegliato, l'operazione pianificata di Plesk. Alla consegna:
    `diagnostics/starts.txt` per i risvegli; `hub_jobs_log` per i notturni che girano la mattina una volta e il riepilogo una volta al
    giorno; nel log del giorno «Ran … job(s) that were due, one after the other» e «The scheduled task ran …»; la cronologia
    dell'operazione pianificata.
    ⚠️ Il primo risveglio dopo quella consegna fa girare una volta ogni job mai girato lì, i notturni compresi (la scadenza dei file
    elimina quelli i cui usi sono finiti; i contorni dei FIR si scaricano per la prima volta: nota §1.4);
  - il `wait_timeout` del server e il tetto delle connessioni dell'utente; quanto dura sul server un recupero del mattino;
  - il pannello: come può chiamare l'operazione pianificata (domanda 3).
- **La CI della prima cima** (`018e12e`): `core-guard` verde; `build-test` rosso a `Test .NET` per il test del meteo (#236) soltanto,
  e ogni passo dopo saltato. Rifatti in locale sulla stessa cima, su richiesta della sessione che coordina: il build `Release` 0 avvisi,
  i test della spina dorsale contati come `backbone-ran.sh` (15 su 15, 3 su 3), `gen:api`, `lint`, `format:check`, `typecheck`,
  `test` 643/643, `i18n:sync`, `i18n:check`, `build` e nessun file generato da committare, il pacchetto self-contained con i suoi file;
  scritti nella PR, «Not verified by CI».

**Dopo la revisione** (9 ottobre 2026, [i rilievi del revisore sulla #239][r239j], «approvable on the code», e [le risposte di Carmine
1 e 2][a239ja] e [3 e 4][a239jb], date in chat al master e pubblicate su sua istruzione, autore `SkyMistery`):

- **Le risposte**: sì all'ultimo giro *finito* (domanda 1) e al blocco del database (domanda 2), cambiando il §3 della nota del 28
  settembre; **i job dovuti partono uno dopo l'altro** (sul punto 9 della revisione); **il blocco che si apre quando non si può chiedere
  è accettato** (punto 10). **La domanda 3** (il token nell'indirizzo) era ancora aperta: la risposta è arrivata il 10 ottobre (sotto,
  «Dopo la risposta 5»). Nella nota, con i link (intestazione, §1, §2).
- **I quattro da correggere**:
  1. **i job dovuti partono uno dopo l'altro**: un **giro** per processo (`ScheduledJobs.Join`), che il recupero e il POST condividono;
     ogni job parte quando il guardiano ha detto che il precedente è finito o saltato; un giro aspetta un job al più dieci minuti
     (`LongestRun`). Scartato il tetto allo scheduler (`MaxConcurrency`), che fermerebbe anche la coda delle mail dietro un giro lungo;
  2. **il riepilogo fermato a metà** rimanda le mail già in coda: è di `ReviewDigestJob`, cioè di Flight Ops, e resta al maintainer;
     scritto nella nota (§1.7, §3) e nell'handoff;
  3. **le prove che mancavano**, in `ScheduledJobsTests` (integrazione, da 5 a 11) e nell'unità: i job dovuti uno dopo l'altro; una
     riga rimasta `running` si recupera e una `failed` aspetta; un job che non scrive righe non riparte nel processo che l'ha fatto (la
     memoria); un job in pausa non parte; il POST non aspetta più della sua attesa, e il giro va avanti dopo; il limite dell'indirizzo; e
     **il giro che parte quando il blocco non si può chiedere** (unità, `ARunGoesAheadWhenItsLockCannotBeAskedFor`, uno scheduler di
     Quartz vero davanti a un database che non risponde);
  4. **l'indirizzo ha il limite del login** (`RequireRateLimiting(AuthEndpoints.RateLimitPolicy)` in `Program.cs`, dieci chiamate al
     minuto, poi 429) e **il rifiuto è un'informazione**, non un avviso.
- **I tre bassi**: 5) per la connessione ferma dei blocchi **si legge il `wait_timeout` del server alla consegna**, non un ping (nota §1.3,
  e una riga dei controlli di `docs/DEPLOYING.md`); 6) i trigger di `EventsModule` e `TrainingModule` dicono il loro fuso **in una fase
  del loro modulo** (regola 6: fuori da una PR del nucleo), scritto nella nota (§1.8) e nell'handoff; 7) **la memoria tiene anche quello
  che il registro ha detto**: un job si rilegge solo quando quello che il processo sa lo dice dovuto, e la maggior parte dei minuti non
  chiede niente al database. La query raggruppata leggerebbe ogni riga del registro.
- **In più**: `Jobs:WaitSeconds` (da 1 a 600, 80 se manca) al posto della costante dell'attesa, per chi installa dietro un proxy che si
  arrende prima, e per provare l'attesa senza aspettare ottanta secondi; lo stato `Waiting` di un job del giro non ancora partito
  (`schema.d.ts` rigenerato).
- **Le prove al contrario**, una mutazione alla volta sul codice della fase, ricompilato, rimesso e ricompilato: otto, e ognuna fa
  cadere la sua prova: senza il filtro su `FinishedAt`, e con «succeeded» al suo posto,
  `ARunLeftRunningIsMadeUpAndAFailedOneWaitsForItsNextOccurrence`; senza la memoria di un giro fatto partire,
  `AJobThatWritesNoRowIsNotLaunchedAgainByTheProcessThatRanIt`; con i trigger in pausa contati, `APausedJobIsNotLaunched`; con i job
  dovuti lanciati tutti insieme, `TheJobsThatAreDueStartOneAfterTheOther`; senza il limite dell'attesa,
  `TheScheduledTasksCallWaitsNoLongerThanItsWaitAndThePassGoesOn`; con il giro fermato quando il blocco non si può chiedere,
  `ARunGoesAheadWhenItsLockCannotBeAskedFor` (unità); senza il limite dell'indirizzo,
  `TheScheduledTasksAddressIsLimitedAsTheLoginIs`. Rimesso il codice e ricompilato, il build è pulito.
- **Verificato dopo la revisione**: `dotnet build` 0 avvisi; `dotnet format --verify-no-changes` sui sette file C# toccati: pulito;
  unità **1205/1206** (cade solo il meteo, #236); **integrazione intera, senza filtro, 511/511** al primo giro (9,3 minuti); in
  `web/` `lint`, `typecheck`, `format:check`, `i18n:check` verdi, `test` 643/643, `gen:api` con lo stato `Waiting`, nel commit. Non
  rifatti: `e2e:full`, perché nessuna schermata cambia e sul banco il recupero è spento (il guardiano non è cambiato), e il
  pacchetto.
- **Il push ha aspettato** la #241 di Carmine, che corregge il test del meteo (#236). Unita la #241, `main` (`aa3707a`, la `0.6.6`) si
  è unito al branch senza conflitti, e dopo l'unione: build 0 avvisi, unità **1206/1206** (il meteo passa), integrazione intera, senza
  filtro, **511/511** al primo giro (10,4 minuti); le regole di core-guard dalla nuova base, `aa3707a`, passano come prima. Poi un push
  solo, così la CI gira intera: verde su `bcb458b` (21,5 minuti).

**Dopo la risposta 5** (10 ottobre 2026, [la risposta di Carmine alla domanda 3][a239jc], data in chat al master e pubblicata su sua
istruzione, autore `SkyMistery`; e [la richiesta del revisore di unire `main`][m239j], che ha letto le correzioni della revisione «as
asked»):

- **La risposta**: sì al token anche nell'indirizzo, accanto all'intestazione, così che l'indirizzo funzioni qualunque cosa offra il
  pannello, a cui il maintainer non ha accesso. La nota è **decisa** (intestazione, §1.5, §2).
- **Fatto**: `GET /api/jobs/run?token=…` accanto al `POST`, con lo stesso token, le stesse risposte (404, 401, il giro dentro la
  richiesta) e lo stesso limite: i due modi sono un gruppo di rotte, e `Program.cs` limita il gruppo. Il confronto è uno solo,
  `JobRunEndpoints.IsTheToken`, in tempo costante sugli hash.
- **Il token non va nel log dell'hub**: si è guardato che cosa scrive di una richiesta. La riga di Serilog scrive il percorso senza la
  query string; le righe di ASP.NET Core («Request starting …», «Request finished …») la scrivono intera quando il loro livello le
  lascia passare (lo sviluppo, o un'installazione che abbassa `Microsoft.AspNetCore`). Quindi un arricchitore di Serilog del progetto
  Web, `JobTokenLogMask`, maschera il valore di ogni parametro `token` della proprietà `QueryString`: `token=***`
  (`JobRunEndpoints.MaskToken`, il nome decodificato e in ogni maiuscola). Provato: un sink del test riceve ogni evento dell'host con
  `Microsoft.AspNetCore` a `Verbose`, e il token non c'è.
- **`docs/DEPLOYING.md`**: le due vie, l'intestazione dove il pannello esegue un comando, l'indirizzo come ripiego, con il suo
  prezzo (il token nei log del server web e dei proxy davanti, e nel pannello) e il cambio del token se trapela; una riga dei
  controlli (il log del giorno non ha il token).
- ⚠️ **Che cosa offre il pannello è un punto aperto: lo chiude chi imposta l'operazione pianificata, alla consegna**, come il formato
  del log binario sulla #233. Nella nota (§1.5, §2) e nell'handoff.
- **Le prove** (`ScheduledJobsTests`, integrazione, da 11 a 13): la GET con le stesse risposte; il limite, alternando l'intestazione
  e l'indirizzo, poi 429 per tutti e due; il token mai nel log dell'hub (le righe «Request starting» con `?token=***`, quella di
  Serilog con il solo percorso). Unità: il confronto del token nell'indirizzo, e la maschera della query string (dodici casi).
- **Le mutazioni**, una alla volta, ricompilando: senza l'arricchitore cade la prova del log; la GET fuori dal gruppo limitato cade
  quella del limite; il nome del parametro non decodificato cade il caso `%74oken`; qualunque token nell'indirizzo cade quella delle
  risposte. Quattro su quattro; rimesso il codice e ricompilato, il build è pulito.
- **`main` unito a `ba06d66`** (E6a #233, E6b #240, il piano 1.32 #243, la `0.6.7` #244): un conflitto solo, in `HANDOFF-M4.md`,
  risolto con l'intestazione e il blocco di E10j in cima e quelli di E6b ed E6a sotto; il codice senza sovrapposizioni.
- **Verificato dopo la risposta 5**, con `main` unito: `dotnet build` 0 avvisi; `dotnet format --verify-no-changes` sui diciotto file
  C# della PR: pulito; unità **1235/1235**; **integrazione intera, senza filtro, 536/536** al primo giro (6,5 minuti); in `web/`,
  nell'ordine della CI, `gen:api` senza differenze, `lint`, `format:check`, `typecheck`, `test` **679/679** in 93 file, `i18n:sync`,
  `i18n:check` e `build` verdi, nessun file generato da committare. Non rifatti: lo smoke e `e2e:full` (l'indirizzo è sotto `/api`,
  nessuna schermata cambia; li fa la CI) e il pacchetto. La CI su `c0f0519`: verde (`build-test` 21:38–22:07 UTC).

**In coda** (12 ottobre 2026): alla [seconda lettura][r2239j] il revisore non ha più niente da correggere («as asked; nothing more to
fix»), e [chiede una coda sola][q239j], perché ogni unione rimetteva in conflitto le altre sull'intestazione di `HANDOFF-M4.md`:
**#242 → #250 → #252 → #251 → #249 → #239**, la #239 l'ultima.

- **Unita la testa di E8b `889ba1a`** (con E10n, E10m, E10l, E4c e `main` ad `a75ed6c`, E7 compresa), senza rebase. Due conflitti, solo
  nei documenti: in `10` la riga e la sezione di E10j fra quelle di E10i ed E10k; in `HANDOFF-M4.md` l'intestazione di E10j in cima,
  quella di E8b sotto («L'aggiornamento di E8b»), E10j fra i pezzi portati dopo E10i, e il blocco di E10j sopra quelli di E8b, E10n,
  E10m, E10l ed E4c. Nessun conflitto nel codice; `schema.d.ts` unito da solo, uguale al client rigenerato.
- **Il range proprio della fase**: `git diff m4/e8b-duplicate-and-m4a-round...m4/e10j-jobs-catch-up`, gli stessi 23 file.
- **Verificato dopo l'unione**: `dotnet build` 0 avvisi; unità **1269/1269**; **integrazione intera, senza filtro, 577/577** al primo
  giro (10,9 minuti), i chiamanti dei servizi che la coda ha cambiato compresi; in `web/`, nell'ordine della CI, `gen:api` senza
  differenze, `lint`, `format:check`, `typecheck`, `test` **743/743** in 102 file, `i18n:sync`, `i18n:check` e `build` verdi; le regole
  di core-guard contro `main` ad `a75ed6c`: 92 file, nessuno del maintainer, 33 del nucleo, le sei note nuove della coda; passano.

[a231j]: https://github.com/SkyMistery/Ivao-Italy-Hub/issues/231#issuecomment-6070088780
[r239j]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/239#issuecomment-6083855377
[a239ja]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/239#issuecomment-6083876741
[a239jb]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/239#issuecomment-6083894931
[a239jc]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/239#issuecomment-6099399044
[m239j]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/239#issuecomment-6096405209
[r2239j]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/239#issuecomment-6113746824
[q239j]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/239#issuecomment-6120884888

### E10k — Nucleo: le parole delle liste e i titoli delle schede

**Da dove viene**: non c'era in E0. Sono quattro cose che dalberone ha visto sul banco di prova il 6 e il 7 ottobre 2026 (sui branch di
E4 e di E5), tutte nel codice di `main`. Le ha portate a Carmine sull'issue #224 (le prime due, con l'offerta di prenderla) e in un
commento della stessa issue (le altre due), e **Carmine ha deciso** ([la sua risposta sulla #224][a224k], 9 ottobre, data in chat alla
sessione master e pubblicata su sua istruzione): sì ai quattro punti, una PR piccola del nucleo con una nota nuova, le chiavi nuove del
nucleo nelle due lingue, nessun test del maintainer cambiato. Branch `m4/e10k-lists-and-titles`, da `main` a `0f72737`. **PR del
nucleo** senza coda, con la sua nota (caso b); niente in C#.

1. **La paginazione** della lista generata con le parole dei file di lingua, non con quelle di `Pagination` di Atmosphere.
2. **Il titolo della scheda**: il nome della divisione come predefinito, mai quello del prodotto; un titolo proprio per le pagine elenco
   del nucleo e per la pagina che non c'è; il modo per le pagine elenco dei moduli.
3. **Una frase vuota per lista**, facoltativa; quella di oggi resta il predefinito.
4. **«Premi Invio per salvare»** tolto o riformulato sotto una casella di più righe.

**Test**: vitest per le parole della paginazione nelle due lingue, i titoli, la frase vuota (la predefinita e quella di una lista) e la
frase di Invio sotto una casella di più righe.
**Fatta quando**: nessuna lista dice una parola inglese sotto un'altra lingua, nessuna scheda dice il nome del prodotto, una lista di un
modulo può dire la sua frase vuota, e il lettore di schermo non promette un salvataggio che Invio non fa.

**Com'è andata** (9 ottobre 2026, branch `m4/e10k-lists-and-titles`, PR #238, del nucleo senza coda, da `main` a `0f72737`):

- **Fatto** (nota nuova `2026-10-09-le-parole-delle-liste-e-i-titoli-delle-schede`, **decisa**, con il link alla risposta di Carmine):
  - **la paginazione** (`Pages` in `web/src/shared/list/DataList.tsx`): i pezzi di `Pagination` di Atmosphere (`PaginationRoot`,
    `PaginationContent`, `PaginationItem`, `PaginationLink`) con le icone di `lucide-react` e le chiavi `list.pages.label`, `.previous`,
    `.next`, `.first`, `.last`; lo stesso aspetto e la stessa finestra di prima;
  - **la frase vuota**: `emptyDescription` di `DataList`, accanto a `emptyAction`;
  - **i titoli** (`web/src/shared/seo/PageMetadata.tsx`): `DivisionTitle`, montato da `Root` in `web/src/routes/__root.tsx`; `title` e
    `description` di `PageMetadata` prendono anche una frase tradotta, e `divisionName` è facoltativo; `NotFound` dice il suo titolo;
    `/news` e `/documents` (`PublicListScreen`), `/calendar` (`PublicCalendarScreen`) e `/search` (`SearchResults`) il loro; `_public/$.tsx`,
    `HomePage` e `PublicEntryScreen` non passano più il nome a mano;
  - **la frase di Invio**: `whereEnterSaves` in `web/src/shared/forms/SchemaForm.tsx`, i tre casi, la chiave `form.submitHintOneLine`;
  - **sei chiavi nuove** in `locales/{en,it}/common.json`, nessun doppione nei file dei moduli (cercato prima, piano §16 punto 16);
    `docs/UI-GUIDELINES.md` dice le quattro cose in inglese;
  - **i test** (vitest, 16): `web/src/shared/list/DataList.words.test.tsx` (7), `web/src/shared/forms/SchemaForm.enter.test.tsx` (5),
    `web/src/routes/-titles.test.tsx` (4, sulla radice vera dell'app).
- **Scelte di dalberone** (9 ottobre, chieste prima del codice con la raccomandazione per prima; tutte e tre accolte):
  1. **la parte degli eventi in una fase dopo**. Il prompt chiedeva di usare in questa PR i pezzi nuovi negli eventi (il titolo di
     `/events`, le frasi vuote delle schede «Slot» e «Rotte»), ma `CLAUDE.md` §0 regola 6 vuole il nucleo in una PR a sé, mai insieme
     al codice del modulo che lo usa (come E4b con la striscia). La fase dopo è scritta nella nota (§4) e nell'handoff;
  2. **parole e non frecce** nella paginazione;
  3. **tre casi** per la frase di Invio: niente frase, la frase riformulata, la frase di oggi.
- **Scelte della fase, scritte nella nota** (§2, §5):
  1. **un «…» solo dove nasconde una pagina**: Atmosphere ne disegna uno anche sulla prima e sull'ultima di tre pagine, accanto al numero
     a cui porta;
  2. **il titolo predefinito alla radice** e non nel layout: la pagina che non c'è della radice non ha layout, e lì `DivisionTitle` sta
     sopra tutto. Regge sull'ordine in cui React 19 mette i `<title>`, letto nel sorgente di react-dom 19.2.8 e provato sulla radice vera;
  3. **`divisionName` facoltativo, non tolto**: lo passa la pagina di un tour, che è del maintainer;
  4. **le tre pagine del nucleo senza il nome a mano**, perché nel nucleo ci sia una strada sola;
  5. **`/search` fra le pagine elenco**: la pagina dei risultati ha il suo titolo, come le altre;
  6. **una prop per la frase vuota**, non una convenzione su `<labels>.empty`: lo stesso `labels` lo usano più liste.
- **Trovato**:
  - ⚠️ **`WeatherTests.AForecastIsAskedForWithADateAndWithoutHours`** (unità, del maintainer, T2) cade dalle 06:00 UTC del 9 ottobre su
    ogni branch, `main` compreso: chiede la storia del 9 settembre 2026, e oltre i 30 giorni di `IWeatherSource.HistoryWindow`
    `NoaaWeatherClient.GetHistoryAsync` risponde `null`. L'ha visto la sessione di E10i, che l'ha detto a questa; dalberone ha aperto
    l'issue #236 per Carmine. Non toccato (regola 3): fino alla correzione `build-test` è rosso su ogni PR, questa compresa;
  - in un test che costruisce un router suo, `router.navigate({ to })` prende i tipi delle rotte registrate dall'app (`/search` vuole i
    suoi parametri): il test naviga con `router.history.push`.
- **Lette le fasi che corrono accanto** (9 ottobre): E10j ha scritto a questa sessione quali file tocca (i job, `Program.cs`,
  `schema.d.ts`), nessuno di questa fase; E10i tocca l'interceptor e il modulo di prova; E6b i file degli eventi. Conflitti solo nei
  documenti di M4, per chi arriva secondo.
- **Verificato, in locale** (9 ottobre 2026, `main` a `0f72737`):
  - `pnpm lint`, `pnpm typecheck` e `pnpm i18n:check` (822 chiavi letterali in `en` e `it`) verdi; `pnpm test` **659/659** in 91 file;
  - i test nuovi da soli 16/16; **la prova al contrario**: con il codice di `main` rimesso (le parole e i test nuovi tenuti) cadono 12 test
    su 16, e i quattro che passano sono quelli di ciò che non cambia; rimessi i file della fase, 16/16;
  - `dotnet build IvaoHub.sln` 0 avvisi; unità **1186/1187** (cade solo `WeatherTests…`, sopra); integrazione intera, senza filtro,
    **497/497** al primo giro (5,7 minuti);
  - la smoke `pnpm e2e` **173/173** (con 16 worker: il `--workers=2` dato dopo il `--` di `pnpm run` non è arrivato a Playwright);
  - `pnpm e2e:full` sulla porta 5131 con `ivaohub_e2e_e10k` nuovo: **57/57** al primo giro (10,8 minuti);
  - **guardato in un Chrome vero** (il pannello del browser dell'app, Chrome 152, sul banco di questa fase rimesso in piedi senza
    ripubblicare né mandare mail): le schede dicono «Calendario — IVAO Italia», «News — IVAO Italia», «Documenti — IVAO Italia», «Cerca
    — IVAO Italia», «Questa pagina non esiste — IVAO Italia» e «Home — IVAO Italia»; `/events`, `/tours` e il back office «IVAO Italia».
    Nella testa del documento l'ordine è quello che la nota dice: il titolo della pagina, poi quello della divisione, poi quello di
    `index.html`. L'audit (531 righe, pagina 5) dice «Pagine», «Precedente», «Prima pagina», 4, 5, 6, «Ultima pagina», «Successiva», con
    l'aspetto di prima e nessuna parola inglese;
  - le regole di `core-guard` rifatte in PowerShell dalla merge base (`0f72737`): venti file, nessuno del maintainer, diciassette del
    nucleo con la nota nuova — passa.
- **Non verificato**:
  - la CI (la dice la PR, rossa su `build-test` per `WeatherTests` finché Carmine non lo corregge);
  - `/tours` (del maintainer, da adottare con una riga) e la fase degli eventi dopo questa;
  - un lettore di schermo vero sulla frase di Invio: i test leggono il testo nascosto nel DOM, e nel Chrome vero non l'ho guardata;
  - un browser diverso da Chrome; i titoli in inglese nel Chrome vero (le stesse chiavi, provate in inglese e in italiano da vitest).

**Dopo il primo push** (9 ottobre 2026, la sessione che coordina, con la misura della sessione di E4c sulla testa `d307774`):

- **`pnpm -C web run format:check` cadeva su quattro file della fase** (`-titles.test.tsx`, `SchemaForm.enter.test.tsx`,
  `SchemaForm.tsx`, `DataList.words.test.tsx`: righe oltre 110 colonne, un ternario che sta su una riga, uno `<span>` fra parentesi). Non
  l'avevo eseguito: la lista dei passi della fase non lo nominava. Corretto con `prettier --write` sui quattro file, solo formattazione
  (26+/15-), in un commit `style` a sé.
- ⚠️ **La CI oggi non l'avrebbe detto**: quando «Test .NET» cade per `WeatherTests` (#236), ogni passo dopo è saltato — lint, formattazione,
  typecheck, vitest, la smoke, il giro completo e il pacchetto. Finché #236 è aperta, quei passi si fanno in locale e la PR li elenca.
- **Rifatto sulla nuova testa**: `pnpm lint`, `pnpm format:check` («All matched files use Prettier code style!»), `pnpm typecheck`,
  `pnpm i18n:check` (822 chiavi) verdi; `pnpm gen:api` senza differenze; `pnpm test` **659/659** in 91 file; la smoke **173/173**. Un giro
  della smoke cominciato poco prima di un riavvio dell'app ne aveva dati 160/173, con le cadute solo nelle spec della formazione
  (`toBeVisible`); rifatta a macchina ferma, 173/173, e i quattro file della formazione con `--repeat-each=2` 62/62.

**Dopo la revisione** (9 ottobre 2026, [i rilievi][r238k] e [la risposta di Carmine][a238k] sulla #238, data in chat alla sessione
master e pubblicata su sua istruzione):

- **Approvabile sul codice, niente da correggere**; da unire con `main` dopo la correzione del test del meteo (#236, la #241 di Carmine),
  con la CI intera.
- **Carmine: sì alla lettura più larga** del punto 2 della #224 — il nome della divisione è il titolo predefinito di ogni pagina, il back
  office compreso, e `/news`, `/documents` e `/search` dicono il loro titolo —, e **la dipendenza da React 19 è accettata**, con
  `-titles.test.tsx` a tenerla. Scritto nella nota (intestazione e §6), con il link.
- **I due rilievi bassi, fatti** (nota §6): le caselle di una riga di una lista ripetibile non contano più per la frase di Invio (quelle
  di più righe sì), e `og:title` non si scrive vuoto. Un test per ciascuno; con il codice di prima cadono quei due e nessun altro (10 su
  12 passano).
- **Rifatto**: `pnpm lint`, `pnpm typecheck` e `pnpm format:check` verdi; i tre file di test della fase 19/19.
- **Il push aspetta** l'unione della #241, come chiede la sessione che coordina: poi `main` unito sul branch e un push solo, perché la CI
  giri intera.

[a224k]: https://github.com/SkyMistery/Ivao-Italy-Hub/issues/224#issuecomment-6070089222
[r238k]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/238#issuecomment-6083800690
[a238k]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/238#issuecomment-6083876286

### E10l — Nucleo: il pulsante di chiusura delle finestre parla la lingua

**Da dove viene**: non c'era in E0. La «X» del dialog di uno slot dice «Close» al lettore di schermo anche in italiano: l'ha vista
dalberone sul banco di prova l'11 ottobre 2026 e l'ha portata a Carmine sull'issue #224 ([il rilievo][r224l]); **Carmine ha deciso**
([la sua risposta][a224l], data in chat alla sessione master e pubblicata su sua istruzione): comporla nel nucleo, come la #238 fa per la
paginazione, in una PR piccola del nucleo con la sua nota; non una richiesta ad Atmosphere. Branch `m4/e10l-dialog-close-label`, da
`main` a `bea8c0e` (con E10k, la #238). **PR del nucleo** senza coda, con la sua nota (caso b); niente in C#.

1. **Un dialog del nucleo** composto dai pezzi di Atmosphere e di Radix, con la «X» che ha un `aria-label` tradotto (una chiave nuova
   del nucleo, nelle due lingue).
2. **I dialog del nucleo** ci passano in questa PR, se hanno la «X».
3. **I dialog dei moduli no** (regola 6): quelli degli eventi in una fase dopo; quelli dei tour, se ci sono, sono del maintainer.

**Test**: vitest con il nome della «X» in italiano e in inglese, e nessun «Close» nei dialog del nucleo; la prova che cade sul codice di
oggi.
**Fatta quando**: un dialog dell'hub dice la parola della sua «X» nella lingua dello schermo, e niente nel nucleo monta più quella di
Atmosphere.

**Com'è andata** (11 ottobre 2026, branch `m4/e10l-dialog-close-label`, PR #250, del nucleo senza coda, da `main` a `bea8c0e`):

- **Fatto** (nota nuova `2026-10-11-il-pulsante-di-chiusura-delle-finestre`, **decisa**, con il link alla risposta di Carmine):
  - **`Dialog`** in `web/src/shared/ui/Dialog.tsx`, esportato da `shared/ui`: la molecola `Dialog` di Atmosphere ricomposta dai suoi
    pezzi (`DialogRoot`, `DialogTrigger`, `DialogContent`, `DialogHeader`, `DialogTitle`, `DialogDescription`, `DialogFooter`) con le
    stesse props, le stesse classi e lo stesso ordine, e la «X» nostra: `DialogClose` (il `Close` di Radix che Atmosphere esporta) con
    le classi di `DialogTopRightClose`, l'icona `X` di lucide e `aria-label={t('common.close')}`. `closeButton` al posto di
    `topRightCloseButton`;
  - **la venticinquesima voce** dell'elenco chiuso (`catalog.ts`), con la sua sezione nella galleria (`DialogSample`) e il suo paragrafo
    in `docs/UI-GUIDELINES.md` §3;
  - **tre chiavi nuove** in `locales/{en,it}/common.json`: `common.close` («Close», «Chiudi») e, per la galleria,
    `uiKit.sample.dialogTrigger` e `.dialogTitle`;
  - **i test** (vitest, 5): `web/src/shared/ui/Dialog.test.tsx`, con la guardia che nessun file di `web/src` importi da Atmosphere
    `Dialog`, `DialogTopRightClose`, `Sheet` o `SheetContent`, tranne i due degli eventi che aspettano (`NOT_MOVED_YET`).
- **Scostamenti dal prompt, scritti nella nota** (§1, §2):
  1. ⚠️ **la «X» non è in `DialogContent`**, come dicevano il rilievo e il prompt: in Atmosphere 3.1.0 `DialogContent` è portale, sfondo
     e contenuto, e basta. La disegna `DialogTopRightClose`, montato dalla molecola `Dialog` (e da `SheetContent`). Letto nel pacchetto;
  2. **i dialog del nucleo non si spostano**: `ConfirmDialog` (un `AlertDialog`) e `SearchPalette` (un `DialogContent` composto a mano)
     non hanno la «X». In `main` l'unico che la ha è `EventSlots.tsx` degli eventi;
  3. **nessuna dipendenza nuova**: Atmosphere esporta i pezzi di Radix che servono (`DialogClose`, `DialogRoot`, `DialogTrigger`), e
     `package.json` non cambia;
  4. **voce nuova dell'elenco, non un cambio di `ConfirmDialog`**, che chiede e non ha la «X»;
  5. **la guardia ammette `PrivateSlots.tsx`**, che non è in `main`: è di E7 (#246, aperta accanto, e E8b sopra) e monta il `Dialog` di
     Atmosphere; nella lista perché nessuna delle due PR faccia cadere l'altra, e per questo il test chiede «nessuno fuori dalla lista» e
     non «la lista uguale».
- **Trovato**: ⚠️ **lo stesso «Close» nei toast**. La molecola `Toast` di Atmosphere, che `useNotice()` usa, monta `ToastClose` senza
  props, e il suo `aria-label` predefinito è «Close». Non è un dialog e la risposta di Carmine non lo copre: non toccato, detto a
  dalberone (nota §4).
- **Lette le fasi che corrono accanto** (11 ottobre): un `git grep` dei branch `origin/m4/*` trova il `Dialog` di Atmosphere solo in
  `EventSlots.tsx` e, su E7 ed E8b, in `PrivateSlots.tsx`; nessun test né spec cerca la parola «Close».
- **Verificato, in locale** (11 ottobre 2026, `main` a `bea8c0e`):
  - `pnpm lint`, `pnpm typecheck`, `pnpm format:check` e `pnpm i18n:check` verdi; `pnpm test` **703/703** in 97 file;
  - i test nuovi da soli 5/5, con `uiKit.test.ts` 11/11; **la prova al contrario**: con il `Dialog` di Atmosphere al posto del nostro
    (i test tenuti) cadono 2 su 5 — la «X» in italiano («Unable to find … name "Chiudi"») e la guardia, che trova il file —, e i tre
    che passano sono ciò che non cambia; rimesso il file della fase, 5/5;
  - `dotnet build IvaoHub.sln` 0 avvisi; unità **1203/1203**;
  - la smoke (`pnpm -C web exec playwright test --workers=2`, dietro il suo lock) **180/180** al primo giro (1,4 minuti);
  - le regole di `core-guard` rifatte in PowerShell dalla merge base (`bea8c0e`): dodici file, nessuno del maintainer, nove del nucleo
    con la nota nuova — passa.
- **Non verificato**:
  - la CI (la dice la PR);
  - `pnpm e2e:full` e l'integrazione: niente server cambiato, e nessuno spec apre un dialog con la «X» del nucleo (la usa solo la
    galleria, finché gli eventi non passano);
  - un lettore di schermo vero, e la «X» guardata in un browser vero: i test leggono il nome accessibile nel DOM di jsdom;
  - la fase degli eventi dopo questa.

**In coda** (12 ottobre 2026): il revisore la dice **approvabile, niente da correggere** ([i rilievi][r250l]), e chiede una coda sola
([sulla #250][q250l]), perché ogni unione rimetteva in conflitto le altre sull'intestazione di `HANDOFF-M4.md`: **#242 → #250 → #252 →
#251 → #249 → #239**. Questa è la seconda, `(after #242)`.

- **Unita la testa di E4c `8683d53`**, che porta `main` ad `a75ed6c` (con E7, la #246). Conflitti solo in `HANDOFF-M4.md` (l'intestazione,
  e il mio blocco sopra quelli di E4c ed E7) e in questo file (le sezioni di E10l e di E4c, tenute tutte e due); nessun file di codice.
- **Con E7 in `main`, `PrivateSlots.tsx` c'è davvero**: la guardia lo trova e lo ammette, com'era scritto. Passa al `Dialog` del nucleo
  con le stesse props del dialog di uno slot (`open`, `onOpenChange`, `title`, `description`): per la fase degli eventi è un import.
- **Rifatto**: `pnpm lint`, `pnpm typecheck`, `pnpm format:check` e `pnpm i18n:check` verdi; `pnpm test` **728/728** in 100 file;
  `dotnet build IvaoHub.sln` 0 avvisi; unità **1220/1220**; la smoke (`--workers=2`, dietro il suo lock) **180/180** al primo giro (1,2 minuti).

[r250l]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/250#issuecomment-6113746994
[q250l]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/250#issuecomment-6120883413
[r224l]: https://github.com/SkyMistery/Ivao-Italy-Hub/issues/224#issuecomment-6107362979
[a224l]: https://github.com/SkyMistery/Ivao-Italy-Hub/issues/224#issuecomment-6113461064

### E4c — Gli eventi dicono il loro titolo e le loro liste vuote

**Da dove viene**: non c'era in E0. **E10k** (la #238, del nucleo, decisa da Carmine sull'issue #224) ha dato ai moduli i pezzi per dire
il titolo della scheda e la frase di una lista vuota. Il suo prompt chiedeva di usarli anche negli eventi, e **dalberone ha scelto il 9
ottobre 2026** di farlo in una fase del modulo dopo: `CLAUDE.md` §0 regola 6 vuole il nucleo in una PR a sé, mai insieme al codice del
modulo che lo usa (la nota di E10k, §4; E10k, «Scelte di dalberone» 1). Branch `m4/e4c-events-titles-and-empty-lists`, nata `--no-track`
dal branch di E10k alla sua testa (`d307774`), **in coda dopo la #238**. Fase del modulo: nessun file del nucleo, nessuna nota nuova.

1. **`/events` dice il suo titolo nella scheda**, con le chiavi del suo `H1` e del suo `Lead`, come le pagine elenco del nucleo.
2. **La pagina di un evento non calcola più a mano il nome della divisione**: lo dice la radice, e la sua scheda non cambia.
3. **Le schede «Slot» e «Rotte»**, vuote, dicono una frase loro al posto di quella del nucleo, che parla di quello che crea un
   dipartimento.

**Test**: vitest nel modulo — il titolo di `/events` nella scheda, quello della pagina di un evento com'era, la frase delle due schede
vuote nelle due lingue; nella smoke degli eventi `toHaveTitle` su `/events` e sulla pagina di un evento.
**Fatta quando**: `/events` ha la sua scheda, la pagina di un evento non passa più `divisionName`, e nessuna scheda vuota di un evento
parla di un dipartimento.

**Com'è andata** (9 ottobre 2026, branch `m4/e4c-events-titles-and-empty-lists`, PR #242, in coda dopo la #238; nata sopra E10k a
`d307774`, e prima del push ne ha unito la testa nuova, `b36e663`, con il formato dei suoi quattro file: sotto, «Trovato». Dopo il primo
push, su indicazione della sessione coordinatrice, ha unito anche `fdb551d` (`212d676`): la revisione di E10k — due correzioni piccole
del nucleo in `32dbe3b`, la risposta di Carmine sulla #238 — e `main` ad `aa3707a`, con la #241 che rimette verde il test del meteo. Il 10
ottobre, unite E6a (#233) ed E6b (#240), la #242 era in conflitto sui documenti: il revisore ha chiesto `main`
([il suo commento](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/242#issuecomment-6096405374)), e questa fase ha unito `f7e9839`,
la testa di E10k con `main` a `ba06d66` (`6d4ab5d`); E4c è la seconda fra la #240 e la #242, e fa le due righe che toccavano a lei. La
CI di quella testa è stata verde; poi la #237 (E10i) unita l'ha rimessa in conflitto sui documenti
([il commento del revisore](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/242#issuecomment-6102842072): Carmine unisce una PR alla
volta, #238 → #242 → #239). L'11 ottobre, unita la #238, questa fase ha unito `main` a `bea8c0e` (`bb63261`), con E10k ed E10i: di nuovo
in conflitto solo l'intestazione di `HANDOFF-M4.md`. Il 12 ottobre, unita la #246 (E7), il revisore ha chiesto **una coda sola**,
**#242 → #250 → #252 → #251 → #249 → #239**, con la #242 in fondo e pronta
([il suo commento](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/242#issuecomment-6120883096)): questa fase ha unito `main` ad
`a75ed6c` (`346e20d9`), in conflitto l'intestazione e la cima dei blocchi di `HANDOFF-M4.md`):

- **Fatto**:
  - **`/events`** (`EventsPublicPage` in `web/src/modules/events/screens/public.tsx`):
    `<PageMetadata title={t('events:public.title')} description={t('events:public.description')} />` prima di `<header>`, come
    `PublicCalendarScreen` e `PublicListScreen`. La scheda dice «Eventi — IVAO Italia», e la descrizione della testa è la frase sotto il
    titolo;
  - **la pagina di un evento** (`EventScreen`, lo stesso file): tolto `divisionName={resolveLocalized(...)}`, il nome viene da
    `DivisionTitle` della radice; dal file escono `resolveLocalized` e `i18n`. La scheda dice il titolo dell'evento e «— IVAO Italia» come
    prima, e `og:site_name` pure;
  - **le schede vuote**: `emptyDescription={t('events:slots.empty')}` in `SlotsTab` (`screens/slots.tsx`) ed
    `emptyDescription={t('events:routes.empty')}` in `RoutesTab` (`screens/routes.tsx`); le due chiavi in
    `web/src/modules/events/locales/{en,it}/events.json`, copiate in `locales/` da `pnpm i18n:sync`. Il titolo resta quello del nucleo,
    «Non c'è ancora niente»;
  - **anche la scheda «Scali» e `/staff/events`** (seconda scelta di dalberone, sotto): `emptyDescription={t('events:airports.empty')}`
    in `AirportsTab` (`screens/airports.tsx`) ed `emptyDescription={t('events:events.empty')}` in `EventsPage` (`screens/events.tsx`),
    dove `emptyAction` offre ancora «Nuovo evento» a chi scrive gli eventi;
  - **dopo l'unione di E6b** (10 ottobre, le due righe della seconda fra la #240 e la #242, e la terza scelta di dalberone):
    `/events/mine` (`MyBookingsPage` in `screens/mine.tsx`) dice il suo titolo con
    `<PageMetadata title={t('events:mine.title')} description={t('events:mine.lead')} />`; il `PublicEventDto` del test ha
    `bookingOpensAtUtc: null`, che E6b rende obbligatorio; e la scheda «Prenotazioni» (`BookingsTab` in `screens/bookings.tsx`) dice
    `events:bookings.empty`. Così nessuna lista generata del modulo dice più la frase del nucleo;
  - **dopo l'unione di E7** (12 ottobre, la riga della seconda fra la #242 e la #246 e la quarta scelta di dalberone): il
    `PublicEventDto` del test ha `privateSlots: []`, che E7 rende obbligatorio (lo chiede il suo handoff); e la scheda «Slot», dove E7
    genera gli slot privati, dice la sua frase secondo i tipi di slot dell'evento (`emptySlotsKey` in `screens/slots.tsx`):
    `events:slots.empty` con i soli pubblici, `events:slots.emptyPrivate` con i soli privati, `events:slots.emptyBoth` con tutti e due;
  - **i test**: `web/src/modules/events/screens/titlesAndEmptyLists.test.tsx` (12), sulla radice vera dell'app come
    `web/src/routes/-titles.test.tsx` di E10k; due `toHaveTitle` in `web/e2e/events-public.spec.ts`, la smoke degli eventi.
- **Scelte di dalberone** (9, 10 e 12 ottobre, chieste con la raccomandazione per prima; accolte tutte e quattro):
  1. **parole che descrivono, non che invitano** (prima del codice). Il prompt proponeva «Nessuno slot: incolla una tabella o creane
     uno», che parla a chi scrive; ma la scheda la vede anche chi legge e basta (`EventBookings.View` o `EventRoutes.View` senza la
     scrittura: nella divisione l'ED e l'FOD li hanno insieme, ma un grant a un VID può dare la sola lettura), e a lui i bottoni non si
     disegnano. Le frasi sono vere per tutti e due, come quella del nucleo, e i bottoni sopra la lista dicono che cosa fare
     (`docs/UI-GUIDELINES.md`: la frase dice la lista, l'azione sta a parte):
     - `slots.empty`: «Qui compariranno gli slot dell'evento: si incollano da una tabella o si creano uno per uno.» — «The slots of the
       event will show up here: they are pasted from a table or created one by one.»;
     - `routes.empty`: «Qui compariranno le rotte da inserire nel piano di volo, da uno scalo all'altro.» — «The routes to file in the
       flight plan, from one airport to another, will show up here.»;
  2. **anche le altre due liste del modulo** (a metà fase: il prompt e la nota di E10k, §4, nominavano solo «Slot» e «Rotte», ma la
     scheda «Scali» e la lista degli eventi dicevano anche loro la frase del nucleo), con parole dello stesso tipo:
     - `airports.empty`: «Qui compariranno gli scali dell'evento, ognuno con la sua capacità.» — «The airports of the event will show
       up here, each with its capacity.» (la scheda si disegna solo per un evento con scali suoi, mai per uno di tutta la divisione);
     - `events.empty`: «Qui compariranno gli eventi della divisione, dalle bozze a quelli conclusi.» — «The events of the division will
       show up here, from the drafts to the ended ones.» (sotto un filtro senza righe, «Annullati» per esempio, si legge lo stesso, come
       prima la frase del nucleo);
  3. **anche la scheda «Prenotazioni» di E6b** (10 ottobre, all'unione di `main`: la quinta lista generata del modulo, nata dopo E4c):
     - `bookings.empty`: «Qui compariranno le prenotazioni dei piloti sugli slot dell'evento.» — «The pilots' bookings of the event's
       slots will show up here.»;
  4. **una frase per tipo di slot nella scheda «Slot»** (12 ottobre, all'unione di E7, che vi genera gli slot privati: la frase di prima
     diceva solo «si incollano da una tabella o si creano uno per uno»), scelta dai flag dell'evento:
     - `slots.emptyPrivate`: «Qui compariranno gli slot privati dell'evento, generati dalla capacità dei suoi scali.» — «The private
       slots of the event will show up here, generated from the capacity of its airports.»;
     - `slots.emptyBoth`: «Qui compariranno gli slot dell'evento: quelli pubblici si incollano da una tabella o si creano uno per uno,
       quelli privati si generano dalla capacità degli scali.» — «The slots of the event will show up here: the public ones are pasted
       from a table or created one by one, the private ones generated from the capacity of its airports.»;
     - con i soli pubblici resta `slots.empty`.
- **Scelte della fase**:
  1. le chiavi nelle sezioni delle cinque liste — `slots.empty` (con `emptyPrivate` ed `emptyBoth`), `routes.empty`, `airports.empty`,
     `events.empty` e `bookings.empty` —: la schermata le passa da sé, e `DataList` non le legge per convenzione (la nota di E10k, §2.3,
     scarta `<labels>.empty` proprio perché lo stesso `labels` serve a più liste);
  2. i test montano la radice vera, e le schede e la lista degli eventi sotto una rotta `/_staff` del test, senza componente: il contesto
     è quello della radice, il bootstrap, e `useRouteContext({ from: '/_staff' })` lo legge come nel back office;
  3. la frase degli slot la sceglie una funzione della schermata, `emptySlotsKey`, dai flag `publicSlots` e `privateSlots` dell'evento:
     una chiave fatta a runtime, che `i18n:check` non legge; la prova il test, nelle due lingue;
  4. `/events/mine` passa anche la descrizione, `events:mine.lead`, come `/events` passa la sua: la riga concordata con E6b diceva solo il
     titolo.
- **Trovato**:
  - ⚠️ **`pnpm format:check` cadeva su quattro file di E10k**, del nucleo: `web/src/routes/-titles.test.tsx`,
    `web/src/shared/forms/SchemaForm.enter.test.tsx`, `web/src/shared/forms/SchemaForm.tsx` e `web/src/shared/list/DataList.words.test.tsx`
    (righe oltre i 110 caratteri di `web/.prettierrc.json`, o che prettier riunisce). La CI della #238 non lo vedeva: `build-test` si
    ferma prima, a «Test .NET», per `WeatherTests` (#236). Non li ho toccati (sono della PR di E10k, e questa fase non tocca il nucleo):
    l'ho detto alla sessione coordinatrice, E10k li ha corretti (`68b0a3a`, solo formato; `b36e663` nei suoi documenti) e questa fase ne
    ha unito la testa prima del push (`55b9b3c`): ora `format:check` è verde su tutto;
  - `pnpm i18n:check` non legge le chiavi con lo spazio dei nomi: la sua espressione (`[\w.-]+`) si ferma ai due punti di
    `t('events:…')`. Le cinque chiavi nuove le prova il test vitest, che legge il testo nelle due lingue; che le due lingue abbiano le
    stesse chiavi lo controlla `i18n:check`; nessuna fa doppione con il nucleo (nessun file del nucleo ha in cima `slots`, `routes`,
    `airports`, `events` o `bookings`: `events` c'è solo in `flightops.json`, un altro modulo, e lì si legge con lo spazio dei nomi);
  - **con E6b** (sugli stessi `public.tsx` ed `events.json`): `git merge-tree` con la sua testa fondeva puliti tutti i file di codice, e
    così è stato all'unione di `main` del 10 ottobre (il solo conflitto, l'intestazione di `HANDOFF-M4.md`). Le due righe concordate con
    la sessione di E6b per la seconda fra la #240 e la #242 le ha fatte E4c (sopra, «Fatto»).
- **Verificato, in locale** (9–12 ottobre 2026; al primo push la CI saltava i passi web, sotto «Non verificato»):
  - dopo l'unione di `main` ad `a75ed6c` (`346e20d9`, con E7) e le frasi della scheda «Slot»: `pnpm lint`, `pnpm format:check`,
    `pnpm typecheck` e `pnpm i18n:check` (830 chiavi) verdi, `pnpm i18n:sync` senza differenze; `pnpm test` **723/723** in 99 file;
    `dotnet build IvaoHub.sln --configuration Release` 0 avvisi, unità **1220/1220**; i test nuovi da soli 12/12, e **la prova al
    contrario** sui due nuovi: con la sola `slots.empty` cadono loro 2 su 12; la suite di integrazione intera, senza filtro, **542/543**
    (11,4 minuti): cade solo `ErasureTests.WhatIsAboutThePersonGoesAndWhatTheyDidForOthersStaysUnderThePseudonym` alla riga 145, del
    maintainer, che cerca il VID della persona come sottostringa nel JSON di tutto il registro di audit condiviso (l'instabilità già
    vista sulla #178); la classe da sola **4/4**; la smoke **180/180** al primo giro (1,2 minuti); `pnpm e2e:full` **59/59** al primo giro (11,9 minuti,
    `ivaohub_e2e_e4c` ricreato, dopo l'attesa del lucchetto di Mailpit tenuto da un'altra sessione; uno spec in più, di E7); le regole di
    `core-guard` contro `main` (la #238 unita): quindici file, solo del modulo e documenti;
  - dopo l'unione di `main` a `bea8c0e` (`bb63261`, con E10k ed E10i): `pnpm lint`, `pnpm format:check`, `pnpm typecheck` e
    `pnpm i18n:check` (830 chiavi) verdi, `pnpm i18n:sync` senza differenze; `pnpm test` **708/708** in 97 file;
    `dotnet build IvaoHub.sln --configuration Release` 0 avvisi, unità **1203/1203**; la suite di integrazione intera, senza filtro,
    **529/529** (8,0 minuti; entra la guardia di scrittura di E10i); la smoke **180/180** al primo giro (1,3 minuti);
  - dopo l'unione di `f7e9839` (`6d4ab5d`, `main` a `ba06d66`) e le righe della seconda fra la #240 e la #242: `pnpm lint`,
    `pnpm format:check`, `pnpm typecheck` e `pnpm i18n:check` (830 chiavi) verdi, `pnpm i18n:sync` senza differenze; `pnpm test`
    **708/708** in 97 file (i 698 di E10k con `main`, e i 10 di questa fase); `dotnet build IvaoHub.sln --configuration Release` 0 avvisi,
    unità **1203/1203**; i test nuovi da soli 10/10, e **la prova al contrario** sui due nuovi: con `mine.tsx` e `bookings.tsx` di `main`
    cadono loro 2 su 10; la smoke **180/180** al primo giro (1,1 minuti), i due `toHaveTitle` compresi; `pnpm e2e:full` **58/58** al primo
    giro (11,8 minuti, `ivaohub_e2e_e4c` ricreato; uno spec in più, di E6b); le regole di
    `core-guard` dalla testa di E10k `f7e9839`: quindici file, i tredici di prima con `bookings.tsx` e `mine.tsx`, nessuno del maintainer
    né del nucleo;
  - dopo l'unione di `fdb551d` (`212d676`, `main` ad `aa3707a`): `pnpm lint`, `pnpm format:check`, `pnpm typecheck` e
    `pnpm i18n:check` (822 chiavi) verdi, `pnpm i18n:sync` senza differenze; `pnpm test` **670/670** in 92 file (i tre in più sono della
    revisione di E10k); `dotnet build IvaoHub.sln --configuration Release` 0 avvisi, unità **1187/1187** (il test del meteo verde); la
    smoke **173/173** al primo giro (1,2 minuti); `pnpm e2e:full` **57/57** al primo giro (11,0 minuti, `ivaohub_e2e_e4c` ricreato);
  - al primo push (E10k unita a `b36e663`, le quattro liste): `pnpm lint`, `pnpm format:check` («All matched files use Prettier code
    style!»), `pnpm typecheck` e `pnpm i18n:check` (822 chiavi letterali in `en` e `it`) verdi; `pnpm test` **667/667** in 92 file;
    `pnpm i18n:sync` senza differenze dopo il suo commit;
  - i test nuovi da soli 8/8; **la prova al contrario**, due volte: con le tre schermate di E10k rimesse (le chiavi e il test tenuti)
    cadevano 5 test su 6, e passava quello della pagina di un evento, che non deve cambiare; con `airports.tsx` ed `events.tsx` senza la
    frase cadono i loro 2 test su 8; rimessi i file della fase, tutti verdi;
  - la smoke `pnpm -C web exec playwright test --workers=2` **173/173** al primo giro due volte: sulla testa `9bcd459` (1,7 minuti) e
    sull'albero finale (1,2 minuti), i due `toHaveTitle` compresi;
  - `pnpm e2e:full` sulla porta 5133 con `ivaohub_e2e_e4c` ricreato ogni volta: **57/57** al primo giro sulla testa `9bcd459` (12,2
    minuti; un primo giro fermato al test 2 dal riavvio dell'app), e **57/57** al primo giro sull'albero finale (11,5 minuti);
  - le regole di `core-guard` rifatte in PowerShell (con `-cmatch`, come `=~` di bash) sul tratto della fase, da E10k a `b36e663`:
    tredici file — le cinque schermate, il test nuovo, i file di lingua del modulo e le loro copie in `locales/`, lo spec degli eventi,
    `10` e `HANDOFF-M4.md` —, nessuno del maintainer né del nucleo: «Only the contributor's module and documents». Sulla PR, finché la
    #238 non è unita, il diff verso `main` porta anche i file di E10k con la sua nota: `core-guard` li elenca come nucleo giustificato da
    quella nota;
  - niente in C# di questa fase; che l'hub parta con le chiavi nuove l'ha provato `e2e:full`.
- **Non verificato**:
  - la CI del primo push: «Test .NET» rosso per #236, e nessun passo web (li ho fatti girare in locale, sopra). Dopo l'unione di
    `fdb551d` la CI gira intera, e la sua lettura la dice la PR;
  - la suite di integrazione in locale prima dell'unione dell'11 ottobre: il C# dell'albero era quello di `main`, provato dalla CI delle
    sue PR; da allora gira a ogni unione (sopra);
  - le pagine in un Chrome vero e in un browser diverso da Chromium (le guarda la smoke, in Chromium); un lettore di schermo.

### E4d — Gli eventi prendono i pezzi del nucleo

**Da dove viene**: non c'era in E0. Tre fasi del nucleo unite fra l'11 e il 12 ottobre lasciavano agli eventi una riga ciascuna, che la
regola 6 di `CLAUDE.md` §0 teneva fuori dalle loro PR: **E10m** (#252) il lettore dei nomi, `MemberNames.ReadAsync`, al posto della copia
di `EventsPeople.NamesAsync` (la nota di E10m, §5); **E10l** (#250) il `Dialog` del nucleo, con la «X» tradotta, al posto di quello di
Atmosphere nei due dialog del modulo (la nota di E10l, §4); **E10j** (#239) il fuso detto da ogni trigger, e `events-release` non lo diceva
(il punto 6 della revisione della #239). La formazione ha fatto lo stesso in A13f (#258). Branch `m4/e4d-events-adopt-core`, nata
`--no-track` da `main` a `c232448` (con E16, E11a e A13f), **senza coda**. Fase del modulo: nessuna migrazione, nessuna decisione nuova;
una nota, perché tocca due test del nucleo (la regola di Carmine sulla #258).

1. **Il lettore dei nomi**: `EventsPeople.NamesAsync` risponde `MemberNames.ReadAsync`; `EventMemberDto` e `Member` restano; in
   `MemberNamesTests` esce la riga degli eventi.
2. **Il trigger dice il suo fuso**: `events-release` in UTC, come `events-reminders`; un test unitario legge i trigger del modulo come li
   costruisce l'host.
3. **Il `Dialog` del nucleo** in `EventSlots.tsx` e `PrivateSlots.tsx`; i due file escono da `NOT_MOVED_YET` in `Dialog.test.tsx`.
4. **Il resto che le ultime fasi del nucleo chiedono a un modulo**: solo gli usi di una riga, ovvi; gli altri nella PR, per dopo.

**Test**: unità `EventsJobTriggersTests`; vitest le due schede nuove in `titlesAndEmptyLists.test.tsx` e la guardia di `Dialog.test.tsx`
senza eccezioni; il resto com'era.
**Fatta quando**: nessuna copia del lettore negli eventi, nessun trigger degli eventi senza fuso, nessun file di `web/src` con il
`Dialog` di Atmosphere, e `core-guard` verde per la sua regola.

**Com'è andata** (14 ottobre 2026, branch `m4/e4d-events-adopt-core`, PR #263, senza coda, da `main` a `c232448`):

- **Fatto**:
  - **il lettore dei nomi** (`src/IvaoHub.Modules.Events/EventsPeople.cs`): `NamesAsync(IEnumerable<int> vids, …)` è ora una riga,
    `MemberNames.ReadAsync(hub, vids, cancellationToken)`; resta, invece di andarsene, perché ha i suoi chiamanti nel modulo (le liste
    dello staff, la disponibilità di E11a, le iscrizioni di E16), come `TrainingPeople.NamesAsync` in A13f. `AtcRatingsAsync`,
    `AtcRatingAsync`, `Member` ed `EventMemberDto` restano del modulo. L'unica risposta che cambia è quella per un VID sotto uno, che
    il lettore non nomina mai: uno stato che l'hub non scrive (la cancellazione toglie l'utente);
  - **`MemberNamesTests`** (`tests/IvaoHub.IntegrationTests/`, del nucleo): dal test gemello esce il confronto con `EventsPeople` (il
    test si chiama ora `TheReaderAnswersWhatTheToursAnswer`), da `AVidBelowOneIsNeverNamedEvenWhenAUserRowHasIt` la riga degli eventi
    con il suo commento; il riassunto della classe dice il passaggio. Resta `EventsPeople.Member` in
    `AnEmptyNameIsKeptAndEachModuleStillReadsItItsOwnWay`;
  - **il fuso di `events-release`** (`EventsModule.cs`): `.WithCronSchedule(EventReleaseJob.Cron, schedule =>
    schedule.InTimeZone(TimeZoneInfo.Utc))`, con il commento della nota del 28 settembre, §7; il nome del trigger è
    `EventReleaseJob.TriggerName` (`events-release-quarterly`, lo stesso di prima), come `TrainingRemindersJob.TriggerName` di A13f;
  - **`tests/IvaoHub.UnitTests/EventsJobTriggersTests.cs`** (2, nuovo): i due trigger del modulo come li costruisce l'host, per una
    divisione nel fuso di Roma, dicono UTC, il loro cron e il loro job; copiato da `TrainingJobTriggersTests`;
  - **i due dialog** (`EventSlots.tsx`, il dialog di uno slot; `PrivateSlots.tsx`, quello dell'ora privata): importano `Dialog` da
    `../../../shared/ui` invece che da Atmosphere; le props sono le stesse, e nessuno dei due passava `topRightCloseButton`;
  - **`web/src/shared/ui/Dialog.test.tsx`** (del nucleo, di E10l): la lista `NOT_MOVED_YET` se ne va, e la guardia chiede che nessun file
    di `web/src` importi da Atmosphere `Dialog`, `DialogTopRightClose`, `Sheet` o `SheetContent`;
  - **le schede «Domande» e «Iscrizioni» di E16** (`screens/questions.tsx`, `screens/registrations.tsx`), vuote, dicevano ancora la frase
    del nucleo su quello che crea un dipartimento, che E10k ha reso sostituibile ed E4c ha tolto alle altre liste del modulo:
    `emptyDescription` con due chiavi nuove, parole che descrivono e non invitano, vere anche per chi legge e basta (la prima scelta di
    dalberone in E4c):
    - `questions.empty`: «Qui compariranno le domande a cui un membro risponde per iscriversi all'evento.» — «The questions a member
      answers to register for the event will show up here.»;
    - `registrations.empty`: «Qui compariranno le iscrizioni dei membri all'evento, con le loro risposte.» — «The members'
      registrations for the event will show up here, with their answers.»;
  - **i test**: tre in più in `titlesAndEmptyLists.test.tsx` (le due schede nelle due lingue, e chi legge soltanto le domande);
  - **la nota** `decisions/2026-10-14-gli-eventi-sul-lettore-dei-nomi.md`, **decisa** dalla regola di Carmine sulla #258.
- **Cercato e lasciato** (il punto 4):
  - **E10k** (`emptyDescription`, `PageMetadata`): ogni lista generata del modulo ha ora la sua frase (sopra); `/events`, la pagina di un
    evento e `/events/mine` dicono il loro titolo da E4c, e l'iscrizione di E16 e la disponibilità di E11a stanno dentro la pagina
    dell'evento; le schermate dello staff non dicono un titolo loro, come quelle del nucleo (nessuna schermata di `/staff` monta
    `PageMetadata`);
  - **E10o** (`.meta({ label })`): lo usa già il form del membro di E16 (`registrationForm.ts`), costruito dalle domande; gli altri form
    del modulo sono fissi e dicono i loro campi con `labels`, come vuole la nota di E10o. Niente da prendere;
  - **E10p** (#261, le ore a 24, un formatter solo): **non è unita** il 14 ottobre: saltata, come chiedeva il prompt;
  - per dopo, nella PR: la frase della lista vuota delle postazioni di E11a (`atc.positions.empty`, «Nessuna postazione ancora: aprine
    una…») invita, e chi tiene l'ATC in sola lettura non ha il bottone (la regola di E4c); da riscrivere con E11b o in una fase sua.
- **Dopo l'unione di `main` a `e041bb04`** (16 ottobre 2026, `d7670da`): il revisore ha trovato la PR approvabile e, unita E10q (#265, il
  Pkcs 10.0.13 e la versione 0.6.8, che rimette in piedi il `dotnet restore` della CI), ha chiesto `main` perché `build-test` giri ([il
  suo commento](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/263#issuecomment-6215578055)). In conflitto solo l'intestazione e la
  cima dei blocchi di `HANDOFF-M4.md`: E4d in cima, E10q sotto. Rifatto tutto: `dotnet restore IvaoHub.sln --force --no-http-cache`
  pulito e `dotnet list IvaoHub.sln package --vulnerable --include-transitive` senza pacchetti vulnerabili; Release 0 avvisi; unità
  **1279/1279**; integrazione intera **597/597** (16,2 minuti); `pnpm lint`, `format:check`, `typecheck`, `i18n:check` (851 chiavi),
  `build` e `gen:api` (senza differenze) verdi; `pnpm test` **769/769** al secondo giro — al primo, con l'integrazione accanto,
  `src/features/content/BodyEditor.test.tsx` («undo gives the body back, and says so», del nucleo) è andato oltre i suoi 5 secondi, poi
  6/6 da solo e tutto verde da capo; la smoke **181/181** al primo giro (1,5 minuti); `pnpm e2e:full` sulla 5145, `ivaohub_e2e_e4d`
  ricreato, **63/63** al primo giro (14,5 minuti); le regole di `core-guard` contro `e041bb04`: gli stessi diciotto file, verde per la
  sua regola.
- **Dopo l'unione di `main` a `3b8d7d79`** (16 ottobre 2026, `9aa5ec5`): unita E10p (#261, le ore del nucleo in 24 con `formatMoment`),
  il revisore ha chiesto una coda sola, **#263 → #262 → #268**, con questa PR in fondo ([il suo
  commento](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/263#issuecomment-6216628056)). In conflitto di nuovo solo l'intestazione e
  la cima dei blocchi di `HANDOFF-M4.md`: E4d in cima, E10p sotto. L'unione porta documenti e il formattatore di E10p (`useMoment.ts`,
  `SchemaForm.tsx`, `DataList.tsx`, `MessageThread.tsx`, una pagina dei contatti), nessun C#: i due dialog scrivono le ore con
  `useMoment` e le schede con il `DataList` del nucleo, e l'unico `Intl.DateTimeFormat` del modulo (`dayIn` in `bookingTimes.ts`)
  scrive solo un giorno. Rifatti: Release 0 avvisi, unità **1279/1279**; `pnpm lint`, `format:check`, `typecheck`, `i18n:check` (851
  chiavi), `build` e `gen:api` (senza differenze) verdi; `pnpm test` **775/775** in 107 file, da solo (con i 6 di E10p); la smoke
  **181/181** al primo giro (1,5 minuti); le regole di `core-guard` contro `3b8d7d79`: verde per la sua regola. **Non rifatte**, come
  chiesto dalla sessione che coordina perché l'unione non tocca il server: l'integrazione e `e2e:full` (l'ultimo giro, 597/597 e
  63/63, è quello dopo `e041bb04`, sopra).
- **Verificato, in locale** (14 ottobre 2026, sull'albero della PR, `main` a `c232448`):
  - `dotnet build IvaoHub.sln --configuration Release` 0 avvisi; unità **1279/1279**; la suite di integrazione intera, senza filtro,
    **597/597** (12,4 minuti), `MemberNamesTests` compresa;
  - **la prova al contrario** del trigger: con `.WithCronSchedule(EventReleaseJob.Cron)` senza fuso, `TheReleaseRunsInUtc` cade
    («Expected: "UTC" — Actual: "W. Europe Standard Time"»), l'altro passa; rimesso il fuso, 2/2. ⚠️ Su una macchina il cui fuso locale
    si chiama `UTC` passerebbe anche senza, come `TrainingJobTriggersTests`;
  - **la prova al contrario** della guardia: con `EventSlots.tsx` e `PrivateSlots.tsx` di `main`, «no screen draws an «X» of
    Atmosphere’s» cade e nomina i due file (4 su 5 passano); rimessi i file della fase, 5/5;
  - `pnpm lint`, `pnpm format:check`, `pnpm typecheck` e `pnpm i18n:check` (851 chiavi) verdi; `pnpm i18n:sync` copia le due chiavi in
    `locales/`; `pnpm test` **769/769** in 106 file; `pnpm build` verde; `pnpm gen:api` senza differenze;
  - la smoke `pnpm -C web exec playwright test --workers=2` **181/181** al primo giro (1,2 minuti), con il lucchetto della 4173;
  - `pnpm e2e:full` sulla porta 5145, `ivaohub_e2e_e4d` ricreato, con il lucchetto di Mailpit e dopo l'integrazione: **63/63** al primo
    giro (13,9 minuti);
  - **i due dialog sul banco**, con uno spec usa e getta (uno slot pubblico e gli slot privati generati su un RFO del banco, la pagina
    pubblicata aperta dal pilota del banco nelle due lingue, l'`aria-label` letto dal DOM): la «X» del dialog di uno slot e di quello
    dell'ora privata dice **«Chiudi»** in italiano e **«Close»** in inglese, li chiude, e nessun «Close» resta nel testo della pagina
    italiana. Lo spec è uscito dal worktree, l'evento cancellato;
  - le regole di `core-guard` rifatte in PowerShell (con `-cmatch`) contro `main` dalla base `c232448`: diciotto file, nessuno del
    maintainer; del nucleo `MemberNamesTests.cs` e `Dialog.test.tsx`, giustificati dalla nota nuova: verde per la sua regola.
- **Non verificato**:
  - la CI, che la PR legge una volta dopo il push;
  - i dialog in un Chrome vero, in un browser diverso da Chromium e con un lettore di schermo (lo spec li ha letti in Chromium);
  - l'unione con E11b (#262), aperta accanto: è il passo della coda del master.

### E10m — Nucleo: un solo lettore dei nomi

**Da dove viene**: non c'era in E0. L'ha portata la revisione di E6b (#240): `EventsPeople` era il quarto lettore dei nomi per VID, dopo
quello dei fili dei contatti, dei tour e della formazione, e **Carmine** l'ha accettato per ora, mettendo **un lettore dei nomi nel
nucleo** nella coda del nucleo «prima che se ne scriva un quinto» ([risposta 4 sulla #240][a240m]). dalberone si è offerto di scriverlo
(issue #247), e **Carmine ha deciso** ([la sua risposta sulla #247][a247m], 11 ottobre, data in chat alla sessione master e pubblicata
su sua istruzione): sì, una fase del nucleo con la sua PR e una nota nuova; la copia del nucleo passa sopra di lui nella stessa PR, con
test che tengono ciò che rispondono oggi i quattro; la formazione e gli eventi dopo, in piccole fasi di dalberone; i tour in una
sessione di Carmine. Branch `m4/e10m-names-reader`, da `main` a `bea8c0e`. **PR del nucleo** senza coda, con la sua nota (caso b);
nessuna migrazione.

1. **Il lettore** nel nucleo: prende VID e risponde nomi da `hub_users` (nome e cognome, tagliati); chi l'hub non conosce fuori; una
   persona cancellata, un VID negativo, senza nome.
2. **`ContactThreads` passa sopra di lui**, senza cambiare ciò che risponde.
3. **Il codice dei moduli resta fuori** (regola 6): il HANDOFF dice che cosa faranno le fasi della formazione e degli eventi.

**Test**: integrazione: il lettore da solo; lo stesso che rispondono le tre copie dei moduli; uno per ogni differenza fra le quattro.
Ognuno provato al contrario su un lettore rotto.
**Fatta quando**: il nucleo ha un lettore dei nomi che risponde come le quattro copie, i fili dei contatti lo usano, e ogni modulo può
passarci sopra senza che cambi una pagina.

**Com'è andata** (11 ottobre 2026, branch `m4/e10m-names-reader`, PR #252, del nucleo senza coda, da `main` a `bea8c0e`):

- **Fatto** (nota nuova `2026-10-11-un-solo-lettore-dei-nomi`, **decisa** sulla #247, con una domanda a Carmine nel corpo della PR):
  - **`src/IvaoHub.Core/People/MemberNames.cs`**, namespace `IvaoHub.Core.People`, una cartella nuova: una classe statica con
    `ReadAsync(HubDbContext, IEnumerable<int>, …)` e `ReadAsync(HubDbContext, IEnumerable<int?>, …)`, che risponde
    `IReadOnlyDictionary<int, string>`. Nessuna registrazione, nessuna migrazione, nessun endpoint, nessuna chiave, niente nel browser;
  - **`ContactThreads.ReadAsync`** chiede i nomi degli autori a `MemberNames`; il suo `NamesAsync` privato se n'è andato.
    `ContactThreadTests` (del maintainer) non cambia, e passa;
  - **`tests/IvaoHub.IntegrationTests/MemberNamesTests.cs`** (integrazione, 7): il lettore da solo; il test gemello con `PirepReview`,
    `TrainingPeople` ed `EventsPeople` su cinque richieste; il nome vuoto tenuto e letto da ogni modulo a modo suo; un bianco che non è
    uno spazio ai bordi tagliato; e una per ogni differenza (nota §2): un VID sotto uno mai nominato, nessuno da chiedere che non arriva
    al database, un VID nullo lasciato fuori.
- **Le quattro copie confrontate** (nota §2): rispondono lo stesso in ogni stato che l'hub scrive. Tre differenze, nessuna visibile a
  una pagina: **i tour lasciano fuori un VID sotto uno** prima di chiedere, gli altri lo chiedono (cambia solo con una riga di
  `hub_users` sotto uno, che l'hub non scrive); **formazione ed eventi non vanno al database** quando non c'è nessuno da chiedere, nucleo
  e tour sì; **tour e formazione prendono VID nulli**. Il lettore le decide come la copia più stretta: sotto uno mai un nome (la
  decisione sulla #247), nessuna query a vuoto, il nullo fuori. Di forma: il nucleo leggeva la riga intera e rispondeva un dizionario
  modificabile.
- **Scelte, scritte nella nota** (§3): `Core/People/` e non `Core/Auth/`, `Core/Privacy/` o `Core/Content/`; una classe statica con il
  contesto passato da chi chiede, invece di un servizio nel contenitore; **il nome vuoto tenuto** (`""`), perché è lì che le pagine si
  separano — i tour lo fanno `null`, la mail della formazione scrive il VID, il `personName` del browser anche.
- **Le prove al contrario** (il lettore rotto, i sette casi rieseguiti, poi rimesso):
  1. senza `vid > 0`: cadono 2 su 7, `AVidBelowOneIsNeverNamedEvenWhenAUserRowHasIt` e `NobodyToAskAboutDoesNotReachTheDatabase`;
  2. senza il ritorno quando non c'è nessuno da chiedere: cade 1, `NobodyToAskAboutDoesNotReachTheDatabase`;
  3. il nome unito e tagliato nella query (`(FirstName + " " + LastName).Trim()`, il `TRIM` di MariaDB): cadono 3, il lettore da solo,
     il test gemello e `ABlankOtherThanASpaceAtTheEdgeOfANameIsTrimmedToo`;
  4. il nome vuoto lasciato fuori: cadono 2, `AnEmptyNameIsKeptAndEachModuleStillReadsItItsOwnWay` e il test gemello;
  5. senza `Trim`: cadono 4, il lettore da solo, il test gemello, il nome vuoto (`" "`) e il bianco ai bordi;
  6. un VID nullo letto come un valore (`vid!.Value`) invece di lasciarlo fuori: cadono 3, `AMissingVidIsLeftOutLikeAnUnknownOne`,
     `NobodyToAskAboutDoesNotReachTheDatabase` e il test gemello.
- **Trovato**: gli altri lettori di un nome nell'hub non sono fra i quattro e restano (nota §5); due di loro, chi ha pubblicato un
  contenuto e chi l'ha segnato pronto (`ContentEndpoints`, `ContentReviewService`), uniscono nome e cognome nella query senza tagliare:
  passarli cambierebbe ciò che rispondono, e non è di questa decisione.
- **Verificato**: `dotnet build` in Debug e in Release, 0 avvisi e 0 errori; unità **1203/1203**; integrazione intera, senza filtro,
  **536/536** (9,6 min); `pnpm lint`, `pnpm typecheck`, `pnpm format:check` verdi, `pnpm test` **698/698** in 96 file. **Non girati**
  la smoke e `pnpm e2e:full`: nessuno schermo cambia, e il filo dei contatti lo legge `ContactThreadTests` sul server vero, come per
  E10g, E10h ed E10i; la porta 5138 e `ivaohub_e2e_e10m` non sono stati usati.
- **Dopo la revisione** (12 ottobre 2026, [i rilievi sulla #252][r252m]): **approvabile, niente da correggere**, pronta per il
  maintainer. Il revisore ha chiesto **una coda sola** ([sulla #252][q252m]), perché ogni unione rimetteva in conflitto le altre sulla
  cima di `HANDOFF-M4.md`: **#242 → #250 → #252 → #251 → #249 → #239**. La #252 è la terza, **in coda dopo la #250**: ha unito la testa
  di E10l `2e4164d` (con E4c e `main` ad `a75ed6c`, E7 compresa), con i conflitti solo in questo file e in `HANDOFF-M4.md` (le sezioni di
  E10l e di E10m una dopo l'altra, il blocco di E10m in cima). Il merge non tocca il nucleo né le copie dei moduli. Rifatti: build, 0
  avvisi; unità **1220/1220**; integrazione intera **550/550** (10,0 min); `lint`, `typecheck`, `format:check`, `i18n:check` verdi,
  `pnpm test` **728/728** in 100 file.

[r252m]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/252#issuecomment-6119781289
[q252m]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/252#issuecomment-6120883727

[a240m]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/240#issuecomment-6083877158
[a247m]: https://github.com/SkyMistery/Ivao-Italy-Hub/issues/247#issuecomment-6113460844

### E10n — Nucleo: una persona cancellata non resta nel registro

**Da dove viene**: non c'era in E0. Il revisore, rileggendo E8b sulla #249, ha trovato un buco del nucleo ([il punto 7][rv249n]): una
prenotazione che il pilota ha ritirato, o che lo staff ha tolto, **prima** della cancellazione non è più una riga, nessun eraser la
trova, e le sue righe `created` e `deleted` nell'audit tengono il nominativo, l'altro aeroporto e l'orario, con il solo VID cambiato
nello pseudonimo. **Carmine ha deciso** ([la risposta 2 sulla #249][a249n], 11 ottobre, data in chat alla sessione master e pubblicata
su sua istruzione): lo prende dalberone, come fase del nucleo di M4; un meccanismo del nucleo per ogni modulo, non un caso degli eventi;
i test nei test della cancellazione del nucleo; **unita prima che le prenotazioni si aprano su un'installazione vera**, accanto a E8b.
Branch `m4/e10n-erased-audit-rows`, da `main` a `bea8c0e`. **PR del nucleo** senza coda, con la sua nota (caso b).

**Fatta quando**: le righe d'audit di una riga tolta prima della cancellazione perdono i dati della persona che l'eraser toglie dalle
righe che restano; una riga che resta e le righe di un'altra persona non cambiano.

**Com'è andata** (11 ottobre 2026, branch `m4/e10n-erased-audit-rows`, PR #251, del nucleo senza coda, da `main` a `bea8c0e`):

- **Fatto** (nota nuova `2026-10-11-i-dati-di-una-persona-nell-audit`, **decisa**, con il link alla risposta di Carmine; la forma è della
  nota, §3):
  - **il segno** `[ErasedWith(nameof(…Vid))]` (`src/IvaoHub.Core/Privacy/ErasedWithAttribute.cs`) su una colonna: è un dato della
    persona che un'altra colonna della stessa riga nomina. `PersonColumns.ErasedWith(entity)` lo legge dal modello, raggruppato per
    persona, e rifiuta un segno che non nomina una colonna di persona;
  - **il passo** `AuditRedaction.EmptyGoneAsync`, chiamato da `PersonalDataErasure` in ogni contesto dopo l'eraser e prima dello
    pseudonimo, e nel contesto del nucleo: trova le chiavi delle righe che nominavano la persona nella colonna del segno (dalle copie
    intere dell'audit), toglie quelle che ci sono ancora, e svuota le colonne segnate in ogni riga d'audit di quelle chiavi
    (`AuditRedaction.Empty`). `HubSaveChangesInterceptor.ReadKey` è ora `internal`, perché la chiave si scriva in un modo solo;
  - i riassunti di `IPersonalDataEraser`, `PersonalDataErasure` e `AuditRedaction` lo dicono;
  - **i test**: `ErasedAuditTests` (integrazione, 3) e `ErasedColumnsTests` (unità, 4); il modulo di prova segna `SampleItem.Title`
    come dato del membro di cui parla (nessuna migrazione).
- **Scelte di dalberone** (11 ottobre, chieste prima del codice con la raccomandazione per prima; tutte e due accolte):
  1. **le prenotazioni le segna E8b**, dopo l'unione di questa: la regola 6 vuole il nucleo e il modulo in due PR (nota §4);
  2. **la persona cancellata dei test è 761100**, nuova: i VID di M4 sono finiti, e una persona già usata non si cancella.
- **Scelte della fase, scritte nella nota** (§3, §5):
  1. **il segno sulla colonna**, non un elenco dell'eraser: il nucleo lo legge dal modello come le colonne di persona;
  2. **la persona è una colonna della stessa riga**: cancellare lo staff che ha scusato un volo non svuota il nominativo del pilota;
  3. **solo le righe che non ci sono più**: una riga che c'è resta del suo eraser, e cambia come prima;
  4. **le colonne svuotate, non la riga d'audit intera**: la storia (che cosa, chi, quando, le altre colonne) resta.
- **Trovato**:
  - ⚠️ **Le chiavi del JSON dell'audit sono i nomi delle proprietà** (`"Title"`, `"BookerVid"`), non in camel case: `Serialize`
    scrive un dizionario, e `JsonSerializerDefaults.Web` non cambia le chiavi di un dizionario. Il riassunto di
    `PersonColumns.IsVidName` diceva «camel case» (la regola regge sui due modi), ed è corretto; il passo nuovo cerca il nome com'è.
  - **Il limite**, detto nella nota (§3.1): un dato su una riga figlia, la cui persona la nomina la riga sopra (le note di una sessione
    di training), non è coperto.
- **Lette le fasi che corrono accanto** (11 ottobre): E10m (il lettore dei nomi) ed E10l (il pulsante di chiusura delle finestre) non
  toccano la cancellazione, l'interceptor né il modulo di prova, e nessuna usa 761100; conflitti solo nei documenti di M4.
- **Verificato, in locale** (11 ottobre 2026, `main` a `bea8c0e`):
  - `dotnet build IvaoHub.sln` in Debug e in Release, 0 avvisi; unità **1207/1207** (le architetture comprese); integrazione intera, senza
    filtro, **532/532** al primo giro (9 minuti); `ErasedAuditTests` con `ErasureTests` 7/7;
  - **la prova al contrario**: tolte le due chiamate a `EmptyGoneAsync` (modifica locale, mai nel ramo), cadono i test 1 e 2 di
    `ErasedAuditTests` (il titolo resta nelle tre righe d'audit della riga tolta) e passa il terzo; rimesse e ricompilate, 3/3;
  - `pnpm gen:api` senza differenze, `pnpm lint`, `pnpm format:check`, `pnpm typecheck`, `pnpm i18n:sync` (nessuna differenza),
    `pnpm i18n:check` (830 chiavi) verdi; `pnpm test` **698/698** in 96 file; `pnpm build` verde;
  - le regole di `core-guard` rifatte in PowerShell dalla merge base (`bea8c0e`): sei file del nucleo, uno condiviso dei test
    (`SampleItems.cs`), la nota nuova, nessun file del maintainer — passa.
- **Non verificato**:
  - le prenotazioni: le segna E8b dopo l'unione, con il suo test;
  - una cancellazione già fatta prima di questa fase non si rifà: le copie di righe tolte prima di quella restano con i dati (oggi
    nessuna installazione vera ha prenotazioni);
  - la smoke e `pnpm e2e:full`, non eseguite: la fase non tocca il browser né un endpoint, e nessuno spec cancella una persona;
  - la CI (la dice la PR).

**Dopo la revisione** (12 ottobre 2026, [i rilievi][rv251n] sulla #251: la forma è giusta; due correzioni prima dell'unione e tre punti
bassi, tutti fatti; nota §7):

- **«Tolta» è ora «nessuna riga con quella chiave»**, non «nessuna riga nomina oggi la persona»: una riga passata a un altro membro, e
  una rimasta da un primo giro fallito a metà con lo pseudonimo già scritto, ci sono ancora e restano del loro eraser. E di una riga
  tolta si svuotano **solo le copie scritte mentre era della persona** (`AuditRedaction.EmptyWhileHeld`): una riga passata di mano e poi
  tolta tiene i dati dell'altro membro. Le due vie che il revisore offriva, prese insieme: ciascuna chiude un caso che l'altra lascia.
- **I test di ciò che non si tocca**: la persona da staff su una riga di un altro membro, con il suo VID in `CreatedBy`, `UpdatedBy` e
  come titolo; in unità, il VID in altre proprietà.
- **I bassi**: un segno sbagliato ferma l'avvio (`PersonColumns.VerifyErasedWith` in `HubPipeline.InitializeAsync`, accanto a
  `VerifyAlternatives` e `VerifyWithdrawals`), e sono rifiutati anche il segno su un'entità non `[Audited]`, su una proprietà non
  mappata e su una chiave di più colonne; si legge solo la chiave delle righe che ci sono (`ExistingKeysAsync`; `ReadKey` torna
  privato, `FormatKey` è il pezzo comune); il commento sull'ordine dice la ragione giusta.
- **Un file del nucleo in più**: `src/IvaoHub.Web/HubPipeline.cs` (la riga dell'avvio).
- **In coda** (la richiesta del revisore, [la coda][q251n]): **#242 → #250 → #252 → #251 → #249 → #239**. Questa viene dopo E10m (#252),
  con il suo branch unito (che porta E10l, E4c e `main`); E8b (#249) la unisce dopo, con il commit che segna le cinque colonne della
  prenotazione.
- **Verificato, in locale** (12 ottobre 2026, prima dell'unione del branch di sotto): `dotnet build IvaoHub.sln` 0 avvisi; unità
  **1213/1213**; `ErasedAuditTests` e `ErasureTests` 10/10; `ErasedAuditTests` **6/6**; integrazione intera, senza filtro, **535/535** al primo giro (10,7 minuti).
  **La prova al contrario**: con il nucleo del primo push (`86b2008`) e i test nuovi, cadono i due casi del revisore — la riga passata
  di mano e quella rimasta dal primo giro (`Assert.Equal() Failure: Strings differ`) — e passano gli altri quattro; rimessi i file della
  correzione, toccati e ricompilati, 6/6. I test di unità nuovi chiamano `EmptyWhileHeld` e `VerifyErasedWith`, che il primo push non ha:
  la prova al contrario non li compila.
- **Unita la testa di E10m `2509a72`** (con E10l, E4c e `main` ad `a75ed6c`, E7 compresa), senza rebase; conflitti solo in questo piano e
  nell'handoff (le sezioni di E10l ed E10m prima di questa; nell'handoff l'intestazione e il blocco di E10n in cima). **Rifatto dopo
  l'unione**: `dotnet build IvaoHub.sln` 0 avvisi; unità **1230/1230**; integrazione intera, senza filtro, **556/556** al primo giro
  (10,6 minuti); `pnpm gen:api` e `pnpm i18n:sync` senza differenze, `pnpm lint`, `pnpm format:check`, `pnpm typecheck`,
  `pnpm i18n:check` (835 chiavi) e `pnpm build` verdi, `pnpm test` **728/728** in 100 file; le regole di `core-guard` contro `main` ad
  `a75ed6c`: nessun file del maintainer, i file del nucleo con le tre note nuove della coda.

[rv251n]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/251#issuecomment-6119839771
[q251n]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/251#issuecomment-6120884106
[rv249n]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/249#issuecomment-6113085816
[a249n]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/249#issuecomment-6113461471

### E10o — Nucleo: un campo dice il suo nome

**Da dove viene**: non c'era in E0. La sessione di E16 (le domande e l'iscrizione di un evento in presenza) ha trovato che il form del
membro — «il `SchemaForm` di sempre, con lo schema costruito dalle righe» (design §4-bis) — non sa nominare i suoi campi: `SchemaForm`
cerca ogni nome in i18n, e il testo di una domanda è una riga scritta dallo staff dell'evento. L'ha chiesto a Carmine sull'issue #253, e
**Carmine ha deciso** ([la sua risposta][a253o], punto 1, 12 ottobre, data in chat al master e pubblicata su sua istruzione): **A, prima
una fase del nucleo**; non B, perché i file di lingua non sono un posto dove tenere righe. Branch `m4/e10o-field-names-in-schema`, da
`main` a `a75ed6c`. **PR del nucleo** con la sua nota (caso b), in coda dopo la #239 (la coda unica che il revisore ha chiesto); E16 si
mette in coda dopo questa. Niente in C#.

1. Un campo può portare il suo nome nello schema, già nella lingua sullo schermo, come le etichette di `choices`; senza, il nome è la
   chiave di sempre.
2. Una select opzionale di un campo con un nome suo dice «nessuno» con una parola del nucleo, nelle due lingue.

**Test**: vitest per un campo con il suo nome, uno senza (com'era), e il «nessuno» della select opzionale; ognuno provato sul codice di
oggi.
**Fatta quando**: il form del membro di E16 si disegna dallo schema costruito dalle righe, con il testo delle domande come nomi dei
campi, e nessun form scritto prima cambia.

**Com'è andata** (12 ottobre 2026, branch `m4/e10o-field-names-in-schema`, PR #254, del nucleo, in coda dopo la #239; il branch è
stato pubblicato una prima volta senza PR, a `1a8c074`, perché E16 ci costruisse sopra il suo form mentre la coda andava avanti — la
richiesta della sessione che coordina):

- **Fatto** (nota nuova `2026-10-12-un-campo-dice-il-suo-nome`, **decisa**, con il link alla risposta di Carmine):
  - **`FieldMeta.label`** (`web/src/shared/forms/schema.ts`): `.meta({ label })`, una stringa già nella lingua sullo schermo, letta
    come ogni altra annotazione, dentro o fuori da `optional`;
  - **`SchemaForm`** (`Field`): il nome è `node.meta.label`, altrimenti `<labels>.fields.<path>`; ogni tipo di campo lo riceve
    (l'interruttore, la select, il gruppo di caselle con il suo `aria-label`, il numero, il testo, il fieldset, le schede di lingua);
  - **la voce «nessuno»**: per un campo con un nome suo `form.none` («No choice» / «Nessuna scelta»), per gli altri la chiave di sempre;
    calcolata una volta e usata dalla select di `choices`, dalla select di una `z.enum` e dalla griglia delle icone (`IconChoice` riceve
    la parola invece del prefisso);
  - **una chiave nuova** in `locales/{en,it}/common.json` (`form.none`); `docs/UI-GUIDELINES.md` dice l'annotazione in inglese;
  - **i test** (vitest, 10): `web/src/shared/forms/SchemaForm.label.test.tsx`, con lo schema di E16 (`answers.q<id>`, i cinque tipi).
- **Scelte della fase, scritte nella nota** (§2):
  1. **niente `hint` nello schema**: E16 non ne ha bisogno, e `<labels>.hints.<path>` resta com'è;
  2. **le opzioni di una `z.enum` restano chiavi i18n** anche su un campo con un nome suo: un insieme che viene da righe è `choices`;
  3. **`label` e non `title`/`description` di zod**: quelli sono di JSON Schema; `label` è la parola che le scelte usano già;
  4. **«Nessuna scelta»** in italiano: neutra rispetto al genere del campo.
- **Verificato, in locale** (12 ottobre 2026, `main` a `a75ed6c`):
  - `pnpm lint`, `pnpm format:check`, `pnpm typecheck` e `pnpm i18n:check` (831 chiavi letterali in `en` e `it`) verdi; `pnpm test`
    **721/721** in 99 file; `pnpm build` verde;
  - **la prova al contrario**: con i quattro file della fase rimessi come su `main` (il test nuovo tenuto) cadono 7 casi su 10, e i tre
    che passano sono quelli di ciò che non cambia (il campo senza nome suo, il suo «nessuno», la lettura dello schema); rimessi i file,
    10/10;
  - `dotnet build IvaoHub.sln` 0 avvisi; unità **1220/1220**;
  - la smoke (`playwright test --workers=2`) **180/180** (1,2 minuti);
  - `pnpm e2e:full` sulla porta 5138 con `ivaohub_e2e_e10o` nuovo: **59/59** al primo giro (12,8 minuti), sul codice di `main` più questa fase;
  - le regole di `core-guard` rifatte in PowerShell: sul tratto della fase (da `0963908`) nessun file del maintainer, sei del nucleo
    (`schema.ts`, `SchemaForm.tsx`, il test nuovo, i due `common.json`, `docs/UI-GUIDELINES.md`) con la nota nuova — passa; sul tutto
    da `main` `a75ed6c` (la coda sotto compresa) nessun file del maintainer, 36 del nucleo con sette note nuove — passa.
- **Dopo aver unito la testa di E10j** (`0963908`, 12 ottobre: E8b, E10n, E10m, E10l, E4c e `main` ad `a75ed6c`), un merge senza
  conflitti, rifatto sul codice unito: `pnpm lint`, `pnpm format:check`, `pnpm typecheck` e `pnpm i18n:check` (839 chiavi) verdi,
  `pnpm gen:api` senza differenze, `pnpm test` **753/753** in 103 file, `pnpm build` verde; `dotnet build IvaoHub.sln -c Release` 0
  avvisi, unità **1269/1269**, integrazione intera, senza filtro, **577/577** (Release); la smoke **181/181** (1,2 minuti);
  `pnpm e2e:full` sulla porta 5138 con `ivaohub_e2e_e10o` ricreato: **61/61** al primo giro (11,9 minuti).
- **Non verificato**:
  - la CI (la dice la PR);
  - il form di E16 su questo nucleo in un browser: lo guarda E16, dopo l'unione (i test usano il suo schema, non le sue pagine);
  - un lettore di schermo vero sul nome del gruppo di caselle (vitest legge il nome accessibile dal DOM);
  - l'integrazione .NET prima del merge (nessun file del server cambia): fatta dopo, sul codice unito.

[a253o]: https://github.com/SkyMistery/Ivao-Italy-Hub/issues/253#issuecomment-6120877540

### E10p — Nucleo: le ore in 24, in un posto solo

**Da dove viene**: non c'era in E0. Sul banco di E11a (13 ottobre) una posizione alle 18:00Z, letta in inglese, diceva `18:00` nel campo
e «7:00 PM» sotto, e «6:00 PM UTC» nella lista: tre formattatori del nucleo lasciavano le ore alla lingua, mentre `useMoment` le scrive
in 24. dalberone l'ha segnalato a Carmine sull'issue #260, e **Carmine ha deciso** ([la sua risposta][a260p], data in chat al master e
pubblicata su sua istruzione): **sì**, una piccola fase del nucleo con la sua nota, e **la seconda via** — i formattatori usano
`useMoment` o un formattatore condiviso, così la regola vive in un posto solo. Branch `m4/e10p-times-24-hour`, da `main` a `cea6244`.
**PR del nucleo** con la sua nota (caso b), senza coda: tocca solo `web/src/shared` e una pagina del nucleo. Niente in C#.

1. Un solo formattatore di istanti, quello di `useMoment`, anche per chi non è un componente.
2. I formattatori del nucleo che scrivono un'ora ci passano sopra, ognuno con il suo aspetto.

**Test**: vitest del formattatore in inglese (`19:00`) e di ogni posto in inglese, provati sul codice di oggi.
**Fatta quando**: nessuna ora del nucleo si scrive a 12 ore in inglese, e le 24 ore sono una riga sola.

**Com'è andata** (13 ottobre 2026, branch `m4/e10p-times-24-hour`, PR #261, del nucleo, senza coda):

- **Fatto** (nota nuova `2026-10-13-le-ore-in-24`, **decisa**, con i link alle due risposte di Carmine):
  - **`formatMoment(locale, value, options)`** in `web/src/shared/i18n/useMoment.ts`: il corpo di `useMoment`, invariato, con la lingua
    passata da chi chiama; `useMoment` lo chiama, e il tipo delle opzioni è `MomentOptions`;
  - **`localTime`** (`SchemaForm.tsx`) e **`DateCell`** (`DataList.tsx`) con `formatMoment` e `dateStyle: 'short'`; **`MessageThread`**
    con `useMoment` e il fuso della divisione;
  - **una quarta pagina**, trovata cercando in tutto `web/src` un `Intl.DateTimeFormat` con `timeStyle` e senza `hour12`: la data di un
    messaggio in `routes/_staff/staff.$dept.contacts.$id.tsx`, con `useMoment`; Carmine l'ha voluta in E10p ([la seconda
    risposta][b260p]). Gli altri `Intl.DateTimeFormat` di `web/src` scrivono solo giorni (`CalendarView`, `PublicEntryScreen`,
    `blocks.tsx`, `bookingTimes.ts` degli eventi): **nessuna fase di modulo dopo questa**;
  - **i test** (vitest, 6): `web/src/shared/i18n/twentyFourHours.test.tsx`;
  - `docs/UI-GUIDELINES.md`, «Times»: `formatMoment` è il solo posto, `useMoment` per un componente.
- **Deviazione, con la risposta di Carmine**: due test suoi fissavano le 12 ore in inglese, e la fase si è fermata prima del codice per
  chiederglielo ([la domanda][q260p]). Ha risposto che la PR **può cambiarne i valori attesi, e nient'altro** ([la seconda
  risposta][b260p]): `web/e2e/back-office.spec.ts:281` da `6/1/26, 2:00 PM Europe/Rome` a `6/1/26, 14:00 Europe/Rome`;
  `web/src/shared/forms/extensions.test.tsx:168–169` da `7:00` / non `6:00` a `19:00` / non `18:00`, con i commenti accanto.
- **Scelte della fase, scritte nella nota** (§2–3): `formatMoment` nel file di `useMoment` invece di due componenti nuovi; `hour12: false`
  com'era, non `hourCycle`; `DateCell` non disegna niente per un valore che non è un istante (prima lanciava un `RangeError`).
- **Verificato, in locale** (13 ottobre 2026, `main` a `cea6244`):
  - **la prova al contrario**: con i quattro file dei formattatori rimessi come su `main` (il formattatore e il test nuovo tenuti)
    cadono 3 casi su 6, i tre posti; i tre che passano sono quelli del formattatore; rimessi i file, 6/6;
  - prima di cambiare i test di Carmine: `pnpm test` 758/759, l'unico rosso `extensions.test.tsx:168`; la smoke 180/181, l'unico rosso
    `back-office.spec.ts:281`, che riceveva esattamente `6/1/26, 14:00 Europe/Rome`;
  - `pnpm lint`, `pnpm format:check`, `pnpm typecheck` e `pnpm i18n:check` (839 chiavi) verdi; `pnpm test` **759/759** in 104 file
    (con `--maxWorkers=4`: con i worker di default la macchina, con le altre sessioni, finiva la memoria); `pnpm build` verde; `pnpm
    gen:api` senza differenze;
  - `dotnet build IvaoHub.sln -c Release` 0 avvisi; unità **1269/1269**;
  - la smoke (`playwright test --workers=2`) **181/181** (1,1 minuti), con i valori nuovi;
  - `pnpm e2e:full` sulla porta 5144 con `ivaohub_e2e_e10p` nuovo: **61/61** al primo giro (11,9 minuti);
  - le regole di `core-guard` rifatte in PowerShell sul tratto da `cea6244`: nessun file del maintainer; nove del nucleo (i quattro
    formattatori, la pagina dei contatti compresa, `useMoment.ts`, il test nuovo, i due test di Carmine, `docs/UI-GUIDELINES.md`) con la
    nota nuova — passa.
- **Rivista** ([approvabile, niente da correggere][r261p], 14 ottobre, con una correzione subito dopo: il test nuovo copre `formatMoment`
  e tre dei quattro posti, non la pagina dei contatti, che passa da `useMoment`).
- **Dopo aver unito `main` a `c232448`** (14 ottobre, su richiesta del revisore: A13f, E16, E11a; un solo conflitto, la cima di
  `HANDOFF-M4.md`, con E10p sopra e E11a, E16 sotto): `git diff origin/main...HEAD` ancora dei soli dodici file della fase; una nuova
  ricerca in `web/src` e `web/e2e` dopo il codice arrivato non trova un'ora a 12 ore né un test che la legga. Rifatti: `dotnet build
  IvaoHub.sln -c Release` 0 avvisi, unità **1277/1277**; `pnpm lint`, `pnpm format:check`, `pnpm typecheck`, `pnpm i18n:check` (851
  chiavi) e `pnpm build` verdi, `pnpm gen:api` senza differenze; `pnpm test` (`--maxWorkers=4`) **772/772** in 107 file; la smoke
  **181/181** (1,0 minuti); `core-guard` da `c232448`: nove file del nucleo con la nota nuova — passa. `e2e:full` non rifatta: il
  merge ha toccato solo un documento della fase.
- **Dopo aver unito `main` a `e041bb0`** (16 ottobre, su richiesta del revisore, perché `build-test` faccia il restore: E10q, il Pkcs
  10.0.13; due conflitti, solo documenti: la cima di `HANDOFF-M4.md`, con E10p sopra e E10q sotto, e qui, dove E10p e E10q seguono
  E10o): `git diff origin/main...HEAD` ancora dei soli dodici file della fase. Rifatti: `dotnet restore IvaoHub.sln --force
  --no-http-cache` verde e `dotnet list … package --vulnerable --include-transitive` senza pacchetti vulnerabili; `dotnet build -c
  Release` 0 avvisi, unità **1277/1277**; `pnpm lint`, `pnpm format:check`, `pnpm typecheck`, `pnpm i18n:check` e `pnpm build` verdi,
  `pnpm gen:api` senza differenze; `pnpm test` (`--maxWorkers=4`) prima 769/772 — tre casi di `features/content/BodyEditor.test.tsx`
  (del nucleo, non toccato dalla fase) oltre i 5 secondi sotto carico —, il file da solo 6/6, poi la suite intera **772/772**; la smoke
  **181/181** (1,4 minuti); `core-guard` da `e041bb0` — passa.
- **Non verificato**:
  - la CI (la dice la PR);
  - l'integrazione .NET (nessun file del server cambia);
  - la data della pagina dei contatti in inglese: la pagina non ha un test vitest suo (è una rotta), passa da `useMoment`, che il test
    nuovo prova; `full/contacts.spec.ts` (del nucleo) la apre in `e2e:full`, ma non legge la data;
  - le mail del server scrivono le ore in .NET, fuori da questa fase: quelle lette (`TrainingMail`, `EventsMail`, i ban dei tour)
    usano già `HH:mm`.

[a260p]: https://github.com/SkyMistery/Ivao-Italy-Hub/issues/260#issuecomment-6146396089
[q260p]: https://github.com/SkyMistery/Ivao-Italy-Hub/issues/260#issuecomment-6146754988
[b260p]: https://github.com/SkyMistery/Ivao-Italy-Hub/issues/260#issuecomment-6146818613
[r261p]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/261#issuecomment-6164248668

### E10q — Nucleo: il Pkcs corretto

**Da dove viene**: non c'era in E0. Dal 13 ottobre 2026 due avvisi su `System.Security.Cryptography.Pkcs` 10.0.0
([GHSA-846f-f764-76mx](https://github.com/advisories/GHSA-846f-f764-76mx), alta, CVE-2026-84008;
[GHSA-2fmv-rv2c-59x7](https://github.com/advisories/GHSA-2fmv-rv2c-59x7), moderata) fanno fallire `dotnet restore` con gli avvisi come
errori (NU1902/NU1903): `build-test` è rosso sulla #261, la #262 e la #263. Il maintainer l'ha affidato a dalberone con l'[issue
#264][i264q] (scritta dal master su sua istruzione, 14 ottobre), che è anche il suo sì a toccare `Directory.Packages.props` e
`Directory.Build.props`. Branch `m4/e10q-pkcs-advisory`, da `main` a `c232448`. **PR del nucleo**, diretta su `main`, non in coda.

1. Il pacchetto a 10.0.13 con la gestione centrale dei pacchetti, senza zittire l'audit.
2. `dotnet list package --vulnerable --include-transitive` pulito.
3. `<Version>` 0.6.7 → 0.6.8 (PATCH).
4. Dire nella PR se il runtime del pacchetto self-contained deve salire anche lui, senza toccare `.github/` né `global.json`.

**Fatta quando**: il restore con l'audit acceso passa, e la CI va oltre «Restore .NET dependencies».

**Com'è andata** (15 ottobre 2026, branch `m4/e10q-pkcs-advisory`, PR #265):

- **Fatto** (nota nuova `2026-10-15-il-pkcs-corretto`, **decisa** con l'issue #264):
  - **riprodotto prima**: un `dotnet restore` locale passava («tutti i progetti sono aggiornati»: senza modifiche non rilegge gli
    avvisi); con `--force --no-http-cache` falliva con NU1902 e NU1903 su tutti e sette i progetti;
  - **da dove viene**: `dotnet nuget why` — `MailKit 4.17.0 → MimeKit 4.17.0 → System.Security.Cryptography.Pkcs 10.0.0`, solo nel
    nucleo; gli altri sei progetti lo ricevono dal nucleo;
  - **`Directory.Packages.props`**: `PackageVersion` 10.0.13 in un gruppo nuovo, «Security fixes of transitive packages»;
    **`IvaoHub.Core.csproj`**: il riferimento diretto, con un commento sul perché e su quando se ne va;
  - **`Directory.Build.props`**: `<Version>` 0.6.8.
- **Scelte della fase, scritte nella nota** (§3): il riferimento diretto nel progetto che lo porta, e non il pinning transitivo
  (`CentralPackageTransitivePinningEnabled`), che avrebbe fissato nei grafi transitivi ogni versione del file, non solo questa.
- **Il runtime** (nota, §4): non serve cambiare `.github/` né `global.json`. `setup-dotnet` con `rollForward: latestFeature` installa
  l'ultimo SDK 10.0 — l'ultimo `build-test` di `main` (14 ottobre) ha installato l'SDK 10.0.402 con il runtime 10.0.13, quelli corretti —,
  e il pacchetto si costruisce solo in `release.yml`. In più, una publish self-contained locale con il runtime 10.0.12 mette nel pacchetto
  il `Pkcs.dll` 10.0.13 del pacchetto NuGet, che vince sul framework condiviso. Alzare `global.json` a 10.0.402 resta una scelta del
  maintainer.
- **Verificato, in locale** (15 ottobre 2026, `main` a `c232448`, SDK 10.0.401):
  - `dotnet restore IvaoHub.sln --force --no-http-cache` con l'audit acceso: verde, nessun NU19xx;
    `dotnet list IvaoHub.sln package --vulnerable --include-transitive`: nessun pacchetto vulnerabile nei sette progetti;
  - `dotnet build IvaoHub.sln -c Release`: 0 avvisi, 0 errori; unità **1277/1277**; integrazione intera, senza filtro (Release,
    Docker acceso), **597/597** al primo giro (9,1 minuti);
  - `pnpm -C web build` verde, e nessun file del browser cambia;
  - la publish self-contained (`dotnet publish src/IvaoHub.Web -c Release -r linux-x64 --self-contained`, senza la SPA e senza
    ReadyToRun, in una cartella fuori dal repository): `System.Security.Cryptography.Pkcs.dll` 10.0.1326, il runtime 10.0.12;
  - le regole di `core-guard` rifatte in PowerShell contro `main` a `c232448`: nessun file del maintainer; tre del nucleo
    (`Directory.Build.props`, `Directory.Packages.props`, `src/IvaoHub.Core/IvaoHub.Core.csproj`) con la nota nuova — passa.
- **Non verificato**:
  - la CI (la dice la PR);
  - `e2e:full` e la smoke: non servono per un cambio di versione di un pacchetto che il codice non usa (nessun file del server o del
    browser cambia);
  - le installazioni già consegnate: portano Pkcs 10.0.0 finché non ricevono 0.6.8.

[i264q]: https://github.com/SkyMistery/Ivao-Italy-Hub/issues/264

### E10r — Nucleo: il toast del nucleo dice le sue tre parole

**Da dove viene**: non c'era in E0. La trova E4d (#263) e dalberone la porta a Carmine sull'issue #266: ogni toast dell'hub dice
«Close» al lettore di schermo anche in italiano, come la «X» dei dialog prima di E10l. E10r si ferma una prima volta il 16 ottobre senza
codice ([il commento][e266r]): con Atmosphere 3.1 il toast non si può comporre dai suoi atomi (non esportati, Radix impacchettato dentro),
e le parole inglesi sono tre, non una. **Carmine ha deciso** ([la risposta][a266r] che sostituisce la (b), data in chat alla sessione
master e pubblicata su sua istruzione): **(a)**, un toast del nucleo su `@radix-ui/react-toast`, con le classi di Atmosphere e le tre
parole tradotte, al posto del `ToastProvider` di Atmosphere e dietro `useNotice`, una voce dell'elenco chiuso, una guardia come quella di
E10l; la scrive dalberone ([la risposta del 18 ottobre][w266r]). Branch `m4/e10r-core-toast`, da `main` a `893a9b0c` (con E15b, la #301).
**PR del nucleo**, diretta su `main`, non in coda, con la sua nota (caso b); niente in C#.

1. **Il `Toaster` del nucleo**: provider, coda e viewport su Radix, con le classi di Atmosphere, i cinque secondi, lo swipe e i toni.
2. **Le tre parole** in `locales/{lang}/common.json`, in ogni lingua della divisione.
3. **`HubProviders`** lo monta al posto del `ToastProvider` di Atmosphere; **`useNotice`** non cambia forma; nessuna schermata cambia.
4. **Una voce dell'elenco chiuso**, mostrata dalla galleria; **una guardia** contro il toast di Atmosphere.

**Test**: vitest con le tre parole in italiano e in inglese, i cinque secondi, le classi dei toni, la guardia; la prova che cade sul codice
di oggi.
**Fatta quando**: un toast dice le sue tre parole nella lingua dello schermo, e nessun file di `web/src` usa più il toast di Atmosphere.

**Com'è andata** (19 ottobre 2026, branch `m4/e10r-core-toast`, PR #308, del nucleo senza coda, da `main` a `893a9b0c`):

- **Fatto** (nota nuova `2026-10-19-il-toast-del-nucleo`, **decisa**, con i link alle due risposte di Carmine):
  - **`Toaster`** in `web/src/shared/ui/Toaster.tsx`: un contesto con la funzione che accoda, il `Provider` di Radix con
    `label={t('toast.label')}` e lo swipe a destra, i toast (`Root` con titolo, descrizione e un `Close` con
    `aria-label={t('common.close')}`), il `Viewport` con `label={t('toast.region')}`; le classi di `toastVariants`, `ToastViewport`,
    `ToastClose`, `ToastTitle` e `ToastDescription` di Atmosphere 3.1.0 copiate come sono; cinque secondi se non detto;
  - **`@radix-ui/react-toast` 1.2.23**, esatta, in `dependencies` di `web/`: la versione che Atmosphere 3.1.0 dichiara e impacchetta
    (24 luglio 2026, React `^19.0` fra i peer); il lockfile la aveva già e aggiunge solo la riga del progetto;
  - **`notices.ts`**: `useNotice` chiama `useToastQueue()` del `Toaster` al posto di `useToast()` di Atmosphere, con le stesse props e
    gli stessi toni; **`Providers.tsx`**: `<Toaster>` al posto di `<ToastProvider>`, nello stesso punto;
  - **la ventiseiesima voce** dell'elenco chiuso (`catalog.ts`), con la sua sezione nella galleria (`ToasterSample`, quattro bottoni, un
    toast per tono passando da `useNotice`) e il suo paragrafo in `docs/UI-GUIDELINES.md` §3 (e la frase di `Notice` che nominava la coda
    di Atmosphere);
  - **sei chiavi nuove** in `locales/{en,it}/common.json`: `toast.label` («Notification», «Notifica»), `toast.region` («Notifications
    (F8)», «Notifiche (F8)») e, per la galleria, `uiKit.sample.toastError`, `toastWarning`, `toastSuccess`, `toastInfo`;
  - **i test** (vitest, 6): `web/src/shared/ui/Toaster.test.tsx`, con la guardia (nessun `Toast`, `ToastProvider` o `useToast` da
    Atmosphere in `web/src`, e `@radix-ui/react-toast` solo in `Toaster.tsx`).
- **Scostamenti dal prompt, scritti nella nota** (§2):
  1. **il nome**: `Toaster`, non `ToastProvider`, perché è anche la coda e il viewport, e perché un nome uguale a quello di Atmosphere
     avrebbe reso la guardia meno leggibile;
  2. **`ToastAction` non è copiato**: `useNotice` non ha mai passato un'azione;
  3. **la guardia guarda anche Radix**: un toast fatto a mano direttamente su `@radix-ui/react-toast` direbbe di nuovo «Close»;
  4. **la chiave di un toast** è un numero che cresce invece dell'indice nella coda: lo stesso effetto, in una coda che come quella di
     Atmosphere non toglie niente.
- **Letti i test del maintainer prima** (19 ottobre): `Notice.test.tsx` (monta `HubProviders` e aspetta il toast: passa senza cambiare),
  `uiKit.test.ts` (vuole una sezione per voce: c'è), `Chrome.test.tsx` e gli altri che montano `HubProviders`; nessun test o spec del
  maintainer cerca «Close», «Notification» o «F8». Gli spec della formazione commentano l'annuncio «Notification …» e cercano il testo
  del toast con `exact: true`: restano giusti.
- **Verificato, in locale** (19 ottobre 2026, `main` a `893a9b0c`):
  - `dotnet restore --force --no-http-cache` con l'audit acceso: verde; `dotnet build -c Release`: 0 avvisi, 0 errori; unità **1421/1421**;
  - `pnpm lint`, `typecheck`, `format:check`, `i18n:check` verdi; `pnpm test` (`--maxWorkers=2`) **822/822** in 119 file; `build`
    verde; `gen:api` senza differenze;
  - i test nuovi 6/6, con `Notice.test.tsx`, `Dialog.test.tsx` e `uiKit.test.ts`; **la prova al contrario**: con `notices.ts` e
    `Providers.tsx` di `main` (il toast di Atmosphere, i test tenuti) cadono 2 su 6 — l'italiano («Unable to find … name "Chiudi"») e la
    guardia, che trova `app/Providers.tsx` e `shared/ui/notices.ts` —; i quattro che passano (l'inglese, la «X» che chiude, i cinque
    secondi, le classi e lo swipe) passano anche sul toast di Atmosphere, cioè il nostro si comporta come il suo; rimessi i file, 6/6;
  - la smoke (`--workers=2`, dietro il suo lock) **184/184** (1,1 minuti; rifatta perché la prima build era caduta durante la prova al
    contrario: anche lei 184/184);
  - `pnpm e2e:full` sul banco della fase (porta 5155, `ivaohub_e2e_e10r` creato da zero), dietro il lock di Mailpit: **73/73** al primo giro (33,3 minuti con la publish);
  - **guardato sul banco** con uno script Playwright usa e getta (il banco riavviato sul 5155, lock di Mailpit tenuto), sulla galleria, i quattro toast in italiano e in inglese, gli attributi letti e non il testo della pagina: in italiano la «X» di ognuno ha `aria-label` «Chiudi», la regione «Notifiche (F8)», l'annuncio «Notifica …», e nessun `aria-label` inglese resta nella pagina; in inglese «Close», «Notifications (F8)», «Notification …»; lo swipe `right`; il rifiuto rosso pieno, gli altri tre col bordo giallo, verde e blu; il viewport `fixed` in basso a destra, largo 420 px; un toast solo se ne va dopo 5,35 s (i cinque secondi più l'animazione); a occhio, uguale al toast di prima;
  - `.github/scripts/core-guard.sh` con Git Bash, sui file dalla merge base `893a9b0c`: quindici file, nessuno del maintainer, dodici del nucleo con la nota nuova — passa (uscita 0).
- **Non verificato**:
  - la CI (la dice la PR);
  - l'integrazione: niente in C#;
  - un lettore di schermo vero: i test e il banco leggono gli attributi nel DOM.

[e266r]: https://github.com/SkyMistery/Ivao-Italy-Hub/issues/266#issuecomment-6213206387
[a266r]: https://github.com/SkyMistery/Ivao-Italy-Hub/issues/266#issuecomment-6216418088
[w266r]: https://github.com/SkyMistery/Ivao-Italy-Hub/issues/266#issuecomment-6253185099

### E10s — Nucleo: la conservazione nell'audit

**Da dove viene**: non c'era in E0. La chiede E17 ([la domanda 3 della #267][i267s]): `events-retention` cancella iscrizioni e posti
`inPersonRetentionMonths` dopo l'evento, e l'audit ne terrebbe per sempre le copie, con le risposte. Carmine ha scelto la (B) ([la
risposta 3][a267s2], 16 ottobre 2026): una piccola fase del nucleo prima, di dalberone, con la sua nota; E17 la usa ed è in coda dopo.
Branch `m4/e10s-retention-in-the-audit`, da `main` a `e041bb04`. **PR del nucleo**, diretta su `main`, non in coda.

1. Accanto a `AuditRedaction.EmptyGoneAsync`, la chiamata che un modulo fa dopo aver cancellato righe per conservazione: il nucleo
   svuota, nell'audit, le colonne segnate `[ErasedWith]` di ogni copia di quelle righe.
2. Le righe d'audit trovate come le trova `EmptyGoneAsync`, con una sola strada per i due e nessuna seconda lettura del JSON.
3. Sicura nella transazione della cancellazione, o subito dopo: la nota dice quale e perché.
4. Nessun uso nel modulo (regola 6): un test del nucleo con il modulo di prova; la prova al contrario.

**Fatta quando**: la chiamata svuota ogni copia delle righe cancellate e nient'altro, e senza la chiamata il test trova i dati ancora
nell'audit.

**Com'è andata** (16 ottobre 2026, branch `m4/e10s-retention-in-the-audit`, PR #269):

- **Fatto** (nota nuova `2026-10-16-la-conservazione-nell-audit`, **decisa** da Carmine sulla #267):
  - **`AuditRedaction.EmptyDeletedAsync<TEntity, TKey>(context, keys, cancellationToken)`**: delle chiavi passate, quelle la cui riga
    non c'è più perdono le colonne segnate in ogni copia d'audit (`created`, i due lati di un `updated`, `deleted`), di tutti i segni;
    rifiuta un'entità non mappata o senza segni, chiavi di un altro tipo e una cancellazione ancora da salvare; salva il chiamante;
  - **un pezzo comune** con `EmptyGoneAsync`, `EmptyGoneCopiesAsync` (le chiavi che una riga ha ancora tolte con `ExistingKeysAsync`,
    poi le copie di ogni chiave in ordine), e lo stesso `Empty` sul JSON; cambia solo che cosa si svuota di ogni copia;
  - una frase nel riassunto di `AuditRedaction` e di `ErasedWithAttribute`.
- **Scelte della fase, scritte nella nota** (§3, §5): una chiamata con i tipi dell'entità e della chiave, non una modalità
  dell'interceptor; ogni copia e ogni segno, perché la conservazione va per età e non per persona; **nella stessa transazione** della
  cancellazione, dopo il suo salvataggio (un errore riporta indietro tutte e due); rifiutata prima del salvataggio.
- **I tour** (nota, §4): non ne hanno bisogno oggi; le loro righe di una persona non sono `[Audited]`. FlightOps non è toccato.
- **Verificato, in locale** (16 ottobre 2026, `main` a `e041bb04`, Docker acceso):
  - `dotnet restore IvaoHub.sln --force --no-http-cache` con l'audit acceso: verde; `dotnet build IvaoHub.sln -c Release`: 0 avvisi,
    0 errori; unità **1277/1277**; integrazione intera, senza filtro (Release), **600/600** al primo giro (13 minuti);
  - `RetentionAuditTests` 3/3 ed `ErasedAuditTests` 6/6 insieme; **la prova al contrario**: con lo svuotamento tolto (un `return`,
    modifica locale) cadono i test 1 e 2 (il titolo in tutte le copie), il 3 passa; rimesso, toccato e ricompilato, 3 su 3;
  - `pnpm -C web lint`, `typecheck`, `test` (766/766), `format:check`: verdi; `gen:api` senza differenze;
  - le regole di `core-guard` rifatte in PowerShell contro `e041bb04`: nessun file del maintainer; due del nucleo
    (`AuditRedaction.cs`, `ErasedWithAttribute.cs`) con la nota nuova — passa.
- **Non verificato**:
  - la CI (la dice la PR);
  - `e2e:full` e la smoke: non servono per un servizio del nucleo senza schermate e senza chiamanti nel modulo;
  - l'uso vero, in `events-retention`: è di E17.

[i267s]: https://github.com/SkyMistery/Ivao-Italy-Hub/issues/267
[a267s2]: https://github.com/SkyMistery/Ivao-Italy-Hub/issues/267#issuecomment-6215521232

### E10t — Nucleo: le sessioni della rete con un nome neutro

**Da dove viene**: non c'era in E0. La chiede E13a: `events-after` legge il tracker della rete (le sessioni dei piloti per VID, chi ha
volato senza prenotare negli scali dell'evento, le presenze ATC), e la domanda c'è da E10a (`IIvaoApiClient.SearchSessionsAsync` con
`IvaoSessionQuery`); ma `EventsArchitectureTests.TheModuleDoesNotNameTheNetwork` (E2) non lascia nominare `Ivao…` al modulo, e
`CLAUDE.md` §3 vuole che un modulo che nominerebbe IVAO passi dal nucleo. `dalberone` ha scelto una fase del nucleo (16 ottobre 2026),
sul precedente di `IAtcBookingSource` (E15a). Branch `m4/e10t-network-sessions`, da `main` a `4ad747ad`. **PR del nucleo**, diretta su
`main`, non in coda; E13a ne unisce il branch.

1. In `Core/Ivao/`, accanto a `IAtcBookingSource`, un'interfaccia dal nome neutro sopra l'unica ricerca del client: la domanda intera
   (VID o nessuno, finestra, scali, tipo di connessione, limite con il tetto del nucleo), la sessione ridotta a ciò che un modulo legge,
   `null` quando la rete non risponde.
2. Nessun nome con «ivao» fuori dallo spazio dei nomi `IvaoHub.Core.Ivao`; registrata come `IAtcBookingSource`.
3. Nessun uso nel modulo (regola 6), e i tour non cambiano.

**Fatta quando**: un test di unità prova che la domanda arriva intera al client, la mappatura, `null`, il tetto; e la prova al
contrario li fa cadere.

**Com'è andata** (16 ottobre 2026, branch `m4/e10t-network-sessions`, PR #277):

- **Fatto** (nota nuova `2026-10-16-le-sessioni-della-rete-nel-nucleo`, scelta tecnica, caso (b), nessuna domanda per Carmine):
  - **`INetworkSessionSource.SessionsAsync(NetworkSessionQuery, CancellationToken)`**, **`NetworkSessionQuery`** (con `Limit`,
    `DefaultLimit` e `MaxLimit` che sono le costanti di `IvaoSessionQuery`, e il rifiuto nell'`init`), **`NetworkConnection { Pilot,
    Atc }`**, **`NetworkSession(Id, Vid, Callsign, StartedAt, EndedAt)`**, in `src/IvaoHub.Core/Ivao/NetworkSessionSource.cs`; la
    sorgente interna scrive la domanda in una `IvaoSessionQuery` e ridice l'ordine (dalla più recente, una volta per `Id`, al più
    `Limit`); registrata scoped in `IvaoServiceCollectionExtensions`; una frase nel commento di `SearchSessionsAsync`;
  - la forma è quella su cui E13a già scriveva: **non cambiata**.
- **Scelte della fase, scritte nella nota** (§3, §4): la sessione senza scali, revisioni né JSON grezzo (un campo si aggiunge con una
  nota quando serve); solo `Pilot` e `Atc`; «allentare il test degli eventi» scartato.
- **Verificato, in locale** (16 ottobre 2026, `main` a `4ad747ad`, Docker acceso):
  - `dotnet restore IvaoHub.sln --force --no-http-cache`: verde; `dotnet build IvaoHub.sln -c Release`: 0 avvisi, 0 errori; unità
    **1298/1298**, fra cui `NetworkSessionSourceTests` 9/9; integrazione intera, senza filtro (Release), **607/607** al primo giro (9 minuti, da sola);
  - **la prova al contrario**: con il limite lasciato al predefinito, `null` reso lista vuota e `Atc` scritto `Pilot` (modifica locale)
    cadono 4 casi su 9 (i tre della domanda con un limite dichiarato, e quello di `null`); rimesso, toccato e ricompilato, 9 su 9;
  - `pnpm -C web lint`, `typecheck`, `format:check`, `test` (781/781): verdi; `gen:api` senza differenze; la smoke (`pnpm -C web exec playwright test --workers=2`, porta 4173 con il suo lock) **181/181** al primo giro;
  - le regole di `core-guard` dalla base `4ad747ad`, con Git Bash: nessun file del maintainer; tre del nucleo con la nota nuova — passa.
- **Non verificato**:
  - la CI (la dice la PR);
  - `e2e:full`: nessuna schermata e nessun chiamante nel modulo;
  - l'uso vero, in `events-after`, e una sera vera sulla rete: sono di E13a.
- **Dopo la revisione** (16 ottobre 2026): il revisore l'ha trovata [approvabile, niente da correggere][r277t]; Carmine ha detto [sì
  alla riga di `CLAUDE.md` §2][ok277t] che la nota propone, e la scrive il master con il piano 1.35. Il punto piccolo è fatto: il
  riassunto di `Connection` dice che `null` non chiede nessun tipo, e tornano anche gli osservatori. Unito `main` a `b5d3fb9`
  (E12, #268), che rendeva la PR in conflitto, con i blocchi di E10t in cima; rifatto tutto: `dotnet restore IvaoHub.sln --force --no-http-cache` verde, build Release 0 avvisi, unità **1303/1303**, integrazione intera da sola **621/621** al primo giro (15 minuti), `pnpm -C web` lint, typecheck, format:check e test (**788/788**) verdi, `gen:api` senza differenze, `core-guard.sh` con Git Bash dalla base `b5d3fb9b`: passa.
- **Unito `main` a `2938ae8`** (16 ottobre 2026, su richiesta del revisore, [il suo commento][m277t]: E10s, #269, e i tour, #274),
  di nuovo in conflitto solo nei documenti: qui E10s prima di E10t, in `HANDOFF-M4.md` E10t in cima ed E10s sotto. Il diff della fase
  fuori dai documenti è lo stesso. Rifatto tutto: restore con l'audit verde, build Release 0 avvisi, unità **1312/1312**,
  integrazione intera da sola **624/624** al primo giro (12 minuti), `pnpm -C web` lint, typecheck, format:check e test (**788/788**)
  verdi, `gen:api` senza differenze, `core-guard.sh` con Git Bash dalla base `2938ae80`: passa.
- **Unito `main` a `eefb24a`** (16 ottobre 2026, su richiesta del revisore, [il suo commento][m277t2]: E17, #271), in conflitto solo in
  `HANDOFF-M4.md`, con E10t in cima ed E17 sotto. Il diff della fase fuori dai documenti è lo stesso. Rifatto tutto: restore con l'audit verde, build
  Release 0 avvisi, unità **1319/1319**, integrazione intera da sola **638/638** al primo giro (16 minuti), `pnpm -C web` lint,
  typecheck, format:check e test (**789/789**; vitest con `--maxWorkers=2`, perché col PC quasi senza memoria il primo giro aveva
  perso tre worker senza nessun test rosso), `gen:api` senza differenze, `core-guard.sh` con Git Bash dalla base `eefb24a0`: passa.

[m277t]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/277#issuecomment-6223190083
[m277t2]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/277#issuecomment-6224649688

[r277t]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/277#issuecomment-6222330359
[ok277t]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/277#issuecomment-6222360630

### E10u — Nucleo: il permesso tenuto senza un ambito

**Da dove viene**: non c'era in E0. La chiede E13b: alla revisione della #283, punto 1, i due registri (controllori e piloti) leggevano
tutta la divisione per chiunque tenesse il permesso **dovunque**, anche su un evento solo; Carmine ha scelto la (b) ([la risposta][a283u],
17 ottobre 2026): i registri rispondono solo a chi tiene il permesso **senza un ambito** (staff del dipartimento, grant alle posizioni,
team dei FIR, HQ, super amministratore), e un grant su un evento o su una riga non li apre, né le loro voci di menu. Il nucleo non aveva la
domanda (`PermissionSet` ha `Has` e `HasAny`) e il menu chiedeva solo `HasAny`; la regola 6 la tiene fuori dalla PR del modulo, e
`dalberone` ha scelto una fase del nucleo prima (17 ottobre 2026). Branch `m4/e10u-unscoped-permission`, da `main` a `9a78b2c3`. **PR del
nucleo**, diretta su `main`, non in coda; E13b ne unisce il branch e va in coda dopo.

1. In `PermissionSet`, accanto a `HasAny`, la domanda «tenuto senza un ambito su una riga», e in `ICurrentUser` accanto a `HasAny`, senza
   rompere i doppioni di test del maintainer.
2. Un segno sulla voce di menu (`NavItemDescriptor`) che fa chiedere quella domanda a `MeEndpoints.Visible`; il predefinito non cambia
   nessuna voce di oggi.
3. Che cosa conta come «senza ambito» per ogni titolare — un grant su un dipartimento, un team di FIR, un grant da fuori, un grant su una
   riga o su un evento —, detto nella nota.
4. Nessun uso nel modulo (regola 6): i test del nucleo, di unità per ogni titolare e d'integrazione con un modulo di prova; la prova al
   contrario.

**Fatta quando**: una voce `Unscoped` è nascosta a un grant su una riga e mostrata a chi tiene il permesso sul dipartimento, le voci di
oggi restano come sono, e senza il controllo i test cadono.

**Com'è andata** (17 ottobre 2026, branch `m4/e10u-unscoped-permission`, PR #288):

- **Fatto** (nota nuova `2026-10-17-il-permesso-senza-ambito`, caso (b), **decisa** da Carmine sulla #283):
  - **`PermissionSet.HasUnscoped(permissions, isSuperadmin, permission)`**: il super amministratore, o un permesso con quel nome e
    **`ResourceScope` nullo**; il FIR e `FromOutside` non si guardano;
  - **`ICurrentUser.HasUnscoped(string permission)`**, un **membro predefinito** dell'interfaccia che chiama `PermissionSet` (come il
    `Has` con il FIR), scritto uguale in `HttpContextCurrentUser`; `TestCurrentUser` non è toccato;
  - **`NavItemDescriptor(…, bool Unscoped = false)`**, e `MeEndpoints.Visible` che con il segno chiede `HasUnscoped`, senza `HasAny`;
  - la forma è quella proposta da E13b: **non cambiata**.
- **Le letture, scritte nella nota** (§3.1): un grant su un dipartimento o su tutti, a una persona o a una posizione, **sì**; un team di
  FIR, sul suo FIR o sul dipartimento, **sì**; un grant a una posizione da fuori (`FromOutside`), **sì**, perché Carmine conta i grant alle
  posizioni senza distinguere; HQ, globali e super amministratore **sì**; un grant su una riga o su un evento, a chiunque, e la `View` che
  il suo `Edit` porta sulla stessa riga, **no**. Un lettore che non conosce i segni del FIR e di «da fuori» li legge come un ambito:
  chiuso. Nessuna lettura era incerta: tutte si decidono dall'ambito, e nessuna è stata portata al coordinatore prima del codice.
- **Scostamenti dal design**: nessuno. L'unico handler non cambia (la domanda senza riga resta `HasAny`): il 403 dei registri lo daranno
  gli endpoint di E13b.
- **Verificato, in locale** (17 ottobre 2026, `main` a `9a78b2c3`, Docker acceso):
  - `dotnet restore IvaoHub.sln --force --no-http-cache` con l'audit acceso: verde; `dotnet build IvaoHub.sln -c Release`: 0 avvisi,
    0 errori; unità **1341/1341**, fra cui `UnscopedPermissionRulesTests` 10/10; integrazione intera, senza filtro (Release), da sola,
    **657/657** al primo giro (12 minuti), fra cui `UnscopedNavigationTests` 1/1, anche da sola;
  - **la prova al contrario**: con `HasUnscoped` senza la condizione sull'ambito e `Visible` che chiede sempre `HasAny` (modifica
    locale) cadono 3 casi di unità su 10 (il grant su una riga o su un evento, il cookie e il membro predefinito, il lettore vecchio) e
    `UnscopedNavigationTests` (la voce `Unscoped` trovata nel menu del grant su una riga); rimesso, toccato e ricompilato, 10 su 10 e 1
    su 1;
  - `pnpm -C web lint`, `typecheck`, `format:check` e `test` (vitest con `--maxWorkers=2`, **795/795**): verdi; `gen:api` senza
    differenze; la smoke (`pnpm -C web exec playwright test --workers=2`, porta 4173 con il suo lock) **183/183** al primo giro;
  - le regole di `core-guard` dalla base `9a78b2c3`, con Git Bash: nessun file del maintainer; quattro del nucleo con la nota nuova —
    passa.
- **Non verificato**:
  - la CI (la dice la PR);
  - `e2e:full`: nessuna schermata cambia, e il bootstrap ha la stessa forma;
  - l'uso vero, nei registri e nelle loro voci: è di E13b.
- **Dopo la revisione** (17 ottobre 2026): il revisore l'ha trovata [approvabile, niente da correggere][r288u], con la CI verde su
  `a2631e6`. I due punti piccoli, facoltativi, sono fatti nei riassunti di `PermissionSet.HasUnscoped` e `ICurrentUser.HasUnscoped`:
  l'ambito è `ResourceScope`, un FIR non lo è; e il dipartimento non si guarda, quindi che cosa il titolare legge poi lo restringe chi
  chiama (E13b). Unito `main` a `8bf63ea3` (il piano 1.36, #285, e i file delle lingue con l'impronta, #286, solo `web/`), senza
  conflitti, su richiesta del revisore; il diff della fase contro `main` è solo di E10u. Rifatto tutto: restore con l'audit verde, build
  Release 0 avvisi, unità **1341/1341**, integrazione intera da sola **657/657** al primo giro (9 minuti), `pnpm -C web` lint,
  typecheck, format:check e test (**800/800**, vitest con `--maxWorkers=2`) verdi, `gen:api` senza differenze, `core-guard.sh` con Git
  Bash dalla base `8bf63ea3`: passa.

[r288u]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/288#issuecomment-6234538666
[a283u]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/283#issuecomment-6230728736

### E10v — Nucleo: gli scali di una sessione della rete

**Da dove viene**: non c'era in E0. La chiede E14b: un PIREP `Auto` scrive una voce di volo (callsign, partenza, arrivo, giorno) da ogni
sessione di chi ha la preferenza, e le regole `Route`, `RouteTimes` e `MinLegDistance` leggono partenza e arrivo; ma la
`NetworkSession` di E10t dice solo numero, VID, callsign, inizio e fine, e chiedere per scalo dice la partenza, mai l'arrivo. `dalberone`
ha scelto una fase del nucleo (17 ottobre 2026), come per E10t. Branch `m4/e10v-session-airports`, `--no-track` da `main` a
`8bf63ea3`. **PR del nucleo**, diretta su `main`, non in coda; E14b ne unisce il branch.

1. `NetworkSession` dice gli scali del piano di volo, dalla riga che il client ha già: nessuna chiamata nuova alla rete.
2. Ogni `new NetworkSession(…)` di oggi compila com'è; il DTO del client e i tour non cambiano.
3. Nessun uso nel modulo (regola 6).

**Fatta quando**: un test di unità prova gli scali in maiuscolo, `null` per un controllore o senza piano, e la prova al contrario li fa
cadere.

**Com'è andata** (17 ottobre 2026, branch `m4/e10v-session-airports`, PR #291):

- **Fatto** (nota nuova `2026-10-17-gli-scali-di-una-sessione`, scelta tecnica, caso (b), nessuna domanda per Carmine):
  - **`NetworkSession(…, string? DepartureIcao = null, string? ArrivalIcao = null) { Routes }`** e **`NetworkRoute(DepartureIcao,
    ArrivalIcao)`** in `src/IvaoHub.Core/Ivao/NetworkSessionSource.cs`: `Routes` ogni revisione dalla più vecchia, i due campi l'ultima,
    `null` e vuota per un controllore o senza piano; `Equals` e `GetHashCode` scritti nel record, perché la lista si confronti per
    contenuto;
  - **`IvaoTrackerReader.ReadPlannedRoutes(IvaoTrackerSessionDto)`** in `IvaoTracker.cs`, accanto a `ReadSession`: le revisioni dal
    `RawJson`; una frase nel commento del DTO.
- **Scostamento dalla forma del prompt**: la fase chiedeva solo i due campi, gli scali «del piano di volo». Il codice dice che gli scali
  del DTO sono quelli della **prima** revisione, e nella sera di Fiumicino la sessione `1000007` va da LIPZ→LIRF a LIRF→LICR: la prima
  avrebbe detto una rotta diversa da quella che E13a trova volata. Chiesto a `dalberone` (in chat, 17 ottobre 2026), che ha scelto
  **tutte le revisioni**: da qui `Routes`; i due campi dicono l'ultima, la revisione che la fase raccomandava (nota §2.3, §3.2).
- **Scelte della fase, scritte nella nota** (§3, §4): il DTO non cambia (la sua uguaglianza resta quella che i tour confrontano); una voce di
  `Routes` per revisione, anche due uguali; nessuna fixture cambiata, perché la sera di Fiumicino porta già le revisioni.
- **Verificato, in locale** (17 ottobre 2026, `main` a `8bf63ea3`, Docker acceso):
  - `dotnet restore IvaoHub.sln --force --no-http-cache`: verde; `dotnet build IvaoHub.sln -c Release`: 0 avvisi, 0 errori; unità
    **1335/1335**, fra cui `NetworkSessionSourceTests` 13/13; integrazione intera, senza filtro (Release), **656/656** al primo giro (13 minuti, da sola);
  - **la prova al contrario**, in due giri (modifica locale, poi rimesso, toccato e ricompilato: 13 su 13): con i due campi dalla **prima**
    revisione, le maiuscole e le revisioni incomplete tolte dal lettore e `Routes` confrontata per riferimento cadono 3 casi (l'ultima
    revisione a Fiumicino, le maiuscole, l'uguaglianza); con i due campi a stringa vuota invece di `null` cadono 2 (il controllore e le
    sessioni senza piano, e il caso di E10t con la riga senza piani);
  - `pnpm -C web gen:api` senza differenze;
  - le regole di `core-guard` dalla base `8bf63ea3`, con Git Bash: nessun file del maintainer; tre del nucleo con la nota nuova — passa.
- **Non verificato**:
  - la CI (la dice la PR);
  - `e2e:full` e la smoke: nessuna schermata e nessun chiamante nel modulo, solo un record del nucleo;
  - l'uso vero, nei PIREP `Auto` e nelle regole di award, e una sessione vera sulla rete: sono di E14b.
- **Dopo la revisione** (18 ottobre 2026): il revisore l'ha trovata [approvabile](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/291#issuecomment-6246724281), con due punti non bloccanti. Il primo è fatto: le
  revisioni si ordinano per `id` del piano, non per la posizione nell'array (un caso nuovo, che cade togliendo l'ordine;
  `NetworkSessionSourceTests` 14/14). Il secondo è per E14b: `Routes` sono i piani depositati, non le tratte volate, e la nota di E14b
  dirà regola per regola quale lettura usa (scritto in `HANDOFF-M4.md` e nella nota, §6). Uniti, su richiesta del revisore, `main` a `0bfbdbb3` (E10u, #288) e a `e7b1331c` (E13b,
  #283), in conflitto solo in `HANDOFF-M4.md` e in questo file: i blocchi di tutte e due le parti tenuti, E10v in cima all'handoff, E10u
  prima di E10v qui. Il diff della fase fuori dai documenti è lo stesso. Rifatto tutto: `dotnet restore IvaoHub.sln --force --no-http-cache`
  verde, build Release 0 avvisi, unità **1353/1353**, integrazione intera da sola **664/664** al primo giro (20 minuti), `gen:api` senza
  differenze, `core-guard.sh` con Git Bash dalla base `e7b1331c`: passa.

### E10w — Nucleo: il banco fa girare un job, e dà sessioni di rete a una sua persona

**Da dove viene**: non c'era in E0. La chiede E15b: il giro intero di M4b sul banco (design §15) aspettava i giri veri di
`events-roster` (un quarto d'ora, e il giro intero 15–30 minuti), e le persone del banco non avevano sessioni di rete, quindi nessuna voce
di un PIREP di supporto verificata e nessun segnale di award (issue #294). Carmine ha scelto la (B) ([la risposta][a294w], 18 ottobre
2026): prima una piccola fase del nucleo per il banco, con la sua nota, poi E15b. Branch `m4/e10w-bench-runs-a-job`, da `main` a
`e7b1331c`. **PR del nucleo**, diretta su `main`, non in coda; E15b unisce `main` quando è unita.

1. Un indirizzo `/e2e/jobs/{name}` che fa girare un job adesso, mappato **solo sul banco** come `/e2e/signin`, con gli stessi due
   lucchetti; lo stesso job, con la sua riga e le regole di un giro pianificato.
2. Le sessioni di una persona del banco spostate al giorno chiesto, attraverso `FixtureIvaoApiClient`; un modello senza nessuna chiave
   con cui l'API di IVAO ritrovi una persona.
3. Gli aiuti in `web/e2e/full/bench.ts` e il `README.md` del banco; la riga di `CONTRIBUTING.md` nella nota, per Carmine.
4. Nessun uso nel modulo (regola 6); nessuno spec del maintainer cambiato.

**Fatta quando**: gli indirizzi non ci sono in un avvio normale; un job gira adesso e scrive la sua riga; la fixture sposta le sue date;
uno spec piccolo li usa tutti e due sul banco pubblicato; e la prova al contrario li fa cadere.

**Com'è andata** (18 ottobre 2026, branch `m4/e10w-bench-runs-a-job`, PR #300):

- **Fatto** (nota nuova `2026-10-18-il-banco-fa-girare-un-job`, caso (b), **decisa** da Carmine sull'issue #294):
  - **`ScheduledJobs.RunNowAsync(string job)`**: il job per nome, lanciato come un dovuto del passaggio (`TriggerJob`, la stessa attesa
    fino a `LongestRun`) con il segno `hub.jobs.now`; la guardia prende il lucchetto e **non chiede se è dovuto**; `null` per un nome che
    non c'è;
  - **`BenchNetworkSessions`** (registrato solo sul banco) e **`FixtureIvaoApiClient`** con un parametro facoltativo: per un VID a cui il
    banco l'ha dato, le due righe di **`tracker-sessions-bench.json`** (la torre di Fiumicino e un volo per Milano, dalla sera di
    `tracker-airport-LIRF.json`) spostate perché la torre cominci al momento chiesto (`MoveBenchTemplate`), con il VID e numeri propri;
  - **`E2EBenchRuns`**: `POST /e2e/jobs/{name}`, `PUT`/`DELETE /e2e/sessions/{vid}`, in `Program.cs` accanto a `MapE2ESignIn`;
  - **`bench.ts`**: `runJob`, `giveSessions`, `takeSessions`; un punto nel `README.md` del banco e una sezione in quello delle fixture.
- **Scostamenti da Carmine**: uno, di forma. Carmine dice «spostate al **giorno** chiesto»; il giro di E15b ha un evento di un quarto d'ora
  che comincia fra quattro minuti, a un'ora qualunque, e un giorno con le ore registrate non copre il suo turno: le sessioni si spostano al
  **momento** chiesto (nota §3.2 e §4). E il momento lo chiede lo spec a un terzo indirizzo del banco, `/e2e/sessions/{vid}`, dietro gli
  stessi lucchetti: le sessioni restano nel processo, mai in un file.
- **Verificato, in locale** (18 ottobre 2026, `main` a `e7b1331c`, Docker acceso):
  - `dotnet restore --force --no-http-cache` con l'audit acceso: verde; `dotnet build IvaoHub.sln -c Release`: 0 avvisi, 0 errori; unità
    **1353/1353**, fra cui `BenchNetworkSessionsTests` 5/5; integrazione intera, senza filtro (Release), da sola, **668/668** (18
    minuti), fra cui `E2EBenchRunsTests` 4/4. ⚠️ Tre giri prima di quello buono si sono fermati a metà: il primo con
    `OutOfMemoryException` accanto alla suite di un'altra sessione, gli altri due chiusi da un'altra sessione (E14b) che fermava per nome
    ogni processo `IvaoHub.IntegrationTests`; avvisata, non lo fa più;
  - **la prova al contrario**: con la guardia che chiede «è dovuto?» anche a un giro chiesto adesso (modifica locale), il caso del job non
    dovuto cade (`Skipped` invece di `Ran`); rimesso, 4 su 4;
  - `pnpm -C web lint`, `typecheck`, `format:check` e `test` (vitest con `--maxWorkers=2`, **803/803**): verdi; `gen:api` senza
    differenze;
  - la smoke (`pnpm -C web exec playwright test --workers=2`, porta 4173 con il suo lock): **183/184** due volte, ogni volta uno spec
    diverso (`back-office.spec.ts:373`, poi `training-report.spec.ts:510`), e ciascuno **5/5** con `--repeat-each=5`; la fase non tocca
    `web/src`;
  - `e2e:full` sul banco 5154, db `ivaohub_e2e_e10w` nuovo, dietro il lock di Mailpit: **69/70**, `bench-runs.spec.ts` verde; il rosso è
    `round.spec.ts:46` con «Target crashed» di Chromium (la memoria della macchina; il primo tentativo, prima, era morto nella
    pubblicazione per «process out of memory» di Vite); rifatti `round.spec.ts` e `bench-runs.spec.ts` con `--repeat-each=3` sul banco
    pubblicato e un db nuovo: **18/18**;
  - le regole di `core-guard` dalla base `e7b1331c`, con Git Bash: nessun file del maintainer; otto del nucleo con la nota nuova — passa.
- **Non verificato**:
  - la CI (la dice la PR);
  - l'uso vero, nel giro di M4b — `events-roster`, `events-after`, il PIREP ATC del formatore e il segnale: è di E15b.
- **Unito `main` a `3cdacd97`** (18 ottobre 2026, subito dopo l'apertura: la PR era in conflitto per E10v, #291, e la tagline, #290 e
  #295), in conflitto solo in `HANDOFF-M4.md` e in questo file: E10w in cima all'handoff ed E10v sotto, E10v prima di E10w qui. Il diff
  della fase fuori dai documenti è lo stesso. Rifatti, dopo l'unione: build Release 0 avvisi;
  unità **1365/1365**; integrazione `E2EBenchRunsTests` e `AuthenticationTests` (cambiata da `main`) **30/30** — non l'intera, che
  un'altra sessione stava facendo girare; `pnpm -C web` lint, typecheck, format:check e test (**805/805**, `--maxWorkers=2`) verdi;
  `gen:api` senza differenze; `core-guard.sh` con Git Bash dalla base `3cdacd97`: passa.
- **Dopo la revisione** (18 ottobre 2026): il revisore l'ha trovata [approvabile][r300w], con la CI verde su `986c611`. I due punti
  facoltativi sono fatti: `ScheduledJobs.RunNowAsync` è **`internal`**, e il nucleo mostra i suoi interni solo a `IvaoHub.Web`
  (`InternalsVisibleTo` in `IvaoHub.Core.csproj`), così un chiamante futuro non salta «una volta per occorrenza»; e una riga ⚠️ in
  `HANDOFF-M4.md` dice che un job senza `[DisallowConcurrentExecution]` risponderebbe `Skipped`. Unito, su sua richiesta, `main` a
  `4363c40` (#296, #297 e #298, che tocca anche `Program.cs`), senza conflitti: i blocchi del banco in `Program.cs` restano com'erano.
  Rifatto tutto: build Release 0 avvisi, unità **1386/1386**, integrazione intera da sola **671/671** al primo giro (12 minuti; prima,
  un giro tutto rosso con Docker spento, riacceso), `pnpm -C web` lint, typecheck, format:check e test (**805/805**, `--maxWorkers=2`)
  verdi, `gen:api` senza differenze, sul banco 5154 ripubblicato `bench-runs.spec.ts` e `round.spec.ts` **6/6**, `core-guard.sh` con
  Git Bash dalla base `4363c403`: passa.
- **Unito `main` a `fa9c29b4`** (18 ottobre 2026, E14a, #289, che rendeva la PR in conflitto), in conflitto solo in `HANDOFF-M4.md`: E10w
  in cima ed E14a sotto. Il diff della fase fuori dai documenti è lo stesso. Rifatti: build Release 0 avvisi, unità **1396/1396**,
  integrazione `E2EBenchRunsTests`, `EventsReportsTests` (di E14a, che legge le sessioni della rete) e `ScheduledJobsTests` **28/28**.

[a294w]: https://github.com/SkyMistery/Ivao-Italy-Hub/issues/294#issuecomment-6246961879
[r300w]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/300#issuecomment-6251424579

### E10x — Nucleo: «questa riga ha dato un award?»

**Da dove viene**: non c'era in E0. La chiede la revisione della #293 (E14b, le regole di award): la decisione su un PIREP non cambia più
dopo un award (il limite di Carmine sulla #287), ed E14b lo sapeva con due query sue su `cms_award_signals`. Carmine ha risposto (il punto 3
della [risposta sulla #293](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/293#issuecomment-6248618376)): un piccolo metodo del nucleo,
per `source_module` e source id, con il lock delle righe dentro una transazione, in una PR del nucleo con una nota nuova, prima che E14b lo
usi. Branch `m4/e10x-award-signal-assigned`, `--no-track` da `main` a `01fdbed5`. **PR del nucleo**, diretta su `main`, non in coda; E14b
ne unisce il branch.

1. Una sola domanda, sul contesto di chi chiama: il lock vive nella sua transazione.
2. Nessun uso nel modulo (regola 6); FlightOps non si tocca.

**Fatta quando**: i test d'integrazione provano `Handled` contro `Pending` e `Dismissed`, nessun id, un altro modulo, il lock nei due
versi e la lettura senza attesa fuori transazione, e la prova al contrario li fa cadere.

**Com'è andata** (18 ottobre 2026, branch `m4/e10x-award-signal-assigned`, PR #299):

- **Fatto** (nota nuova `2026-10-18-un-segnale-diventato-award`, caso (b), decisa da Carmine):
  - **`AwardSignalQueries.AssignedAsync(DbContext, string sourceModule, IReadOnlyCollection<string> sourceIds, CancellationToken = default)`
    → `Task<IReadOnlySet<string>>`** in `src/IvaoHub.Core/Content/AwardSignalQueries.cs`: dentro una transazione una `SELECT source_id,
    status … FOR UPDATE` di tutte le righe del segnale di quelle sorgenti (da chiamare sotto READ COMMITTED); fuori, una lettura LINQ
    senza tracking.
  - **`AwardSignalQueriesTests`** (integrazione, 5 casi): `Handled` solo e solo del modulo, dal contesto del hub e da quello del modulo
    di test, con e senza transazione; nessun id; la chiamata aspetta una transazione che tiene la riga e ne legge il `Handled`; al
    contrario, un'assegnazione vera (`POST /api/award-assignments`) aspetta chi chiama e, ritirato il segnale, risponde 409 senza award;
    fuori transazione nessuna attesa, con la riga tenuta.
- **Scostamenti dalla forma di E14b**: nessuno nella firma. Il file è nuovo, `AwardSignalQueries.cs`, perché quello della classe si chiama
  `AwardSignal.cs` (il prompt diceva `AwardSignals.cs`).
- **Che cosa ha detto il codice** (nota §2.4): «diventato award» è **esattamente** `Status == Handled`, senza il registro: solo
  un'assegnazione lo scrive, i moduli non mappano `hub_award_assignments`, e un'assegnazione cancellata lascia il segnale `Handled`.
- **Una trappola trovata**: le colonne del tipo non mappato di `SqlQuery` seguono la convenzione dei nomi del hub — con l'alias
  `AS SourceId` EF cercava `source_id` e non lo trovava. Scritte senza alias.
- **Verificato, in locale** (18 ottobre 2026, `main` a `01fdbed5`, Docker acceso):
  - `dotnet restore IvaoHub.sln --force --no-http-cache`: verde; `dotnet build IvaoHub.sln -c Release`: 0 avvisi, 0 errori; unità
    **1360/1360**; integrazione intera, senza filtro (Release), da sola: **670/670** al primo giro (16 minuti), fra cui `AwardSignalQueriesTests` 5/5;
  - **la prova al contrario**, in tre giri (modifica locale, poi rimesso, toccato e ricompilato: 5 su 5): senza `FOR UPDATE` cadono i due
    casi del lock («Nothing ever waited»); con il lock anche fuori transazione cade la lettura senza attesa (annullata dopo 10 secondi);
    con `Dismissed` contato come award cade il primo caso;
  - `pnpm -C web gen:api` senza differenze;
  - le regole di `core-guard` dalla base `01fdbed5`, con Git Bash: nessun file del maintainer; uno del nucleo (`AwardSignalQueries.cs`) con la nota nuova — passa.
- **Non verificato**:
  - la CI (la dice la PR);
  - `e2e:full` e la smoke: una query del nucleo, nessuna schermata e nessun chiamante nel modulo;
  - l'uso vero, nella decisione e nella lista dei PIREP: è di E14b.
- **Dopo la revisione** (18 ottobre 2026): il revisore l'ha trovata [approvabile](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/299#issuecomment-6251435462),
  con tre commenti, tutti fatti (nota §7): il commento del metodo dice «call it under READ COMMITTED» (sotto REPEATABLE READ i lock sui
  buchi possono mandare in deadlock due chiamanti su sorgenti senza segnale); l'ordine dei lock è quello dell'indice
  `(source_module, source_id, vid)`, non dell'`ORDER BY id`, che è **tolto** (ordinava solo un insieme), corretti il commento e la nota
  §3.3; una riga del commento per la lettura semplice in silenzio sotto una `TransactionScope` ambientale o in un `BeforeSave` del CRUD. Il
  punto portato a Carmine, l'assegnazione cancellata che lascia il segnale `Handled`, è **deciso (A)**
  ([risposta](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/299#issuecomment-6251691217), nota §2.4). Unito `main` a `fa9c29b4`
  (E14a, #289), in conflitto solo in `HANDOFF-M4.md`: i due blocchi tenuti, E10x in cima. Rifatto tutto: `dotnet restore IvaoHub.sln --force --no-http-cache` verde, build Release 0 avvisi, unità **1391/1391**, `AwardSignalQueriesTests` 5/5, integrazione intera da sola **683/683** al primo giro (13 minuti), `gen:api` senza differenze, `core-guard.sh` con Git Bash dalla base `fa9c29b4`: passa.
  Di nuovo [approvabile](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/299#issuecomment-6252455578); unito `main` a `11636395`
  (E10w, #300), in conflitto solo in `HANDOFF-M4.md` e in questo file: i blocchi di tutte e due le parti tenuti, E10x in cima all'handoff,
  E10w prima di E10x qui. Il merge non porta codice di E10x: `dotnet restore IvaoHub.sln --force --no-http-cache` verde, build Release 0 avvisi, unità **1396/1396**, `AwardSignalQueriesTests` 5/5, `core-guard.sh` con Git Bash dalla base `11636395`: passa.

### E11a — Postazioni e disponibilità

Design §1.7, §4.1, §4.2, §6.3; note `il-roster-atc`, `chi-lavora-sugli-eventi`. Branch `m4/e11a-positions-and-availability`. Dopo E8b
e E10c.

1. **`evt_atc_positions`** (migrazione, insieme alla tabella dopo): `callsign` dalla directory (E10c), `fir`, `from_utc`, `to_utc`
   (predefinita la finestra dell'evento), una nota; `IHasFir`, area `EventAtc`. Con la prima riga `IHasFir` dell'area **i grant
   `firTeam` del seme prendono effetto** all'avvio.
2. **`evt_atc_availability`** con le finestre (righe figlie `from_utc`, `to_utc`) e una nota; `controller_vid` stakeholder,
   `ISubmittedByMembers`.
3. **La scheda ATC** dello staff: postazioni (lista e form generati) e disponibilità **per postazione** (la forma decisa in E2, punto
   7); `has_roster` e `shift_minutes` entrano nel form dell'evento.
4. **La disponibilità del membro** sulla pagina dell'evento, fino a inizio − `applicationsCloseDays`, con un rating almeno
   `minimumAtcRating`; la cambia o la ritira fino alla chiusura.
5. **Le impostazioni dell'ATC**: `shiftMinutes`, `minimumAtcRating` (dal vocabolario), `maxConsecutiveShifts`, `breakShifts`,
   `applicationsCloseDays`, `rosterPublishDays`, `experienceMonths`.

**Test**: integrazione: AOD e capo FIR scrivono le postazioni e non il testo dell'evento; **con `own` un capo FIR solo le postazioni
del suo FIR**; la disponibilità rifiutata sotto il rating minimo e dopo la chiusura; il grant `firTeam` applicato al primo avvio con
l'area `IHasFir`. E2e: il pilota del banco (AS3) dà la disponibilità.
**Fatta quando**: sul banco l'AOD (con un grant) apre due postazioni e il pilota dà la sua disponibilità.

**Com'è andata** (12 ottobre 2026, branch `m4/e11a-positions-and-availability`, PR #256, la prima fase di **M4b**; nata **in coda dopo la
#255 di E16**, dal suo branch locale a `dd5b263`, e con la sua testa `78fc9b6` unita prima della PR — tutta la coda del master dentro, E10n
ed E10m comprese —; **una migrazione**, `AddAtcPositionsAndAvailability`, dopo `AddInPersonRegistration` di E16):

- **Fatto**:
  1. **`evt_atc_positions`** (punto 1): `EventAtcPosition`, una riga dello staff dell'evento (`IEventChild`, `[Audited]`, lo scope
     dell'evento) nell'area **`EventAtc`** e **`IHasFir`**: il nominativo è una postazione della divisione (`IAtcPositionDirectory.FindAsync`),
     e **il FIR lo copia il server dalla directory in `BeforeAuthorize`**, prima che l'unico handler e il guardiano lo chiedano. È la prima
     riga dell'area con un FIR: **all'avvio il catalogo impara `EventAtc` fra le aree con un FIR, e i due grant `firTeam` del seme di E2
     prendono effetto** (provato togliendoli e rifacendo il seme come un avvio). Le ore vuote sono la finestra dell'evento; dentro la
     finestra, lo stesso nominativo due volte solo in ore che non si sovrappongono, solo su un evento con un roster.
  2. **`evt_atc_availability`** e le sue finestre, **`evt_atc_availability_windows`** (punto 2): `EventAtcAvailability` (univoca su
     `(event_id, controller_vid)`, senza chiave verso l'evento, come l'iscrizione) ed `EventAtcWindow` (le righe figlie, con il controllore e
     l'evento sulla riga e una chiave verso la disponibilità; la nota con `[ErasedWith(nameof(ControllerVid))]` di E10n, entrata con il
     merge), tutte e due righe del membro (`ISubmittedByMembers`, `IHasStakeholder`,
     `IVisible` ai membri, `[Audited]`) con **`[WithdrawnByStakeholder]`**: la decisione del roster è il turno di E11b, la disponibilità non
     ne porta (la regola di Carmine sulla #232, detta nel riassunto dell'entità e nella nota). `ErasureTests` con le quattro colonne di
     persona; `EventsPersonalData` con le due righe dell'anteprima.
  3. **La scheda «ATC»** dello staff (punto 3): le postazioni come lista e form generati (`/api/events/atc/positions`, `EventAtc.View` ed
     `EventAtc.Edit`), il nominativo scelto fra le postazioni della divisione; sulla pagina di una postazione **chi è disponibile** — la forma
     decisa in E2, punto 7: l'unico handler chiesto **sulla postazione**, con il suo FIR, e le disponibilità che la toccano, lette dal modulo —,
     con il rating, le finestre in UTC e «per tutto il tempo»; quanti sono disponibili su ogni postazione. Per chi tiene l'ATC senza gli
     eventi (lo staff di un FIR) la sezione **«ATC degli eventi»** (`/staff/events/atc`) e la pagina dell'ATC di un evento, con le intestazioni
     lette dall'area (`/api/events/atc/events`). **`has_roster` e `shift_minutes`** nel form dell'evento (in coda a `EventWriteDto`, con un
     predefinito, come «In presenza» in E16); l'interruttore non si spegne con postazioni o disponibilità; un evento con disponibilità non si
     elimina.
  4. **La disponibilità del membro** (punto 4): `/api/events/mine/availability` (`GET`, `PUT`, `DELETE`), la sezione «ATC» della pagina
     dell'evento (`screens/Availability.tsx`, `#atc`) con le postazioni a tutti e il form delle finestre; fino a inizio −
     `applicationsCloseDays`, con un rating almeno `minimumAtcRating` (sotto, la pagina dice quale); si cambia fino alla chiusura e si ritira
     fino alla chiusura. Le regole in un posto solo, `Atc/AtcRules.cs`.
  5. **Le impostazioni dell'ATC** (punto 5): `shiftMinutes` 60, `minimumAtcRating` nessuno (scelto fra i rating ATC del vocabolario:
     `/api/events/atc/ratings`), `maxConsecutiveShifts` 2, `breakShifts` 1, `applicationsCloseDays` 3, `rosterPublishDays` 2,
     `experienceMonths` 12, con i loro limiti; `rosterPublishDays` non più dei giorni della chiusura.
  6. **«Duplica»** copia le postazioni (con le ore spostate, chiedendo `EventAtc.Edit`), mai una disponibilità — l'allargamento che l'handoff
     di E8b chiedeva a ogni fase con righe dello staff.
  7. **I test**: integrazione `EventsAtcTests` (8; VID **761106–761113**, una fascia nuova data da dalberone il 12 ottobre; slug
     `evt-test-e11a-…`; due FIR di prova, `XXAA` e `XXBB`, con una directory dei FIR e una delle postazioni che conoscono solo loro, come
     `TrainingFirHeadsTests`): i grant al team di un FIR applicati da un avvio; AOD e capo FIR scrivono le postazioni e non il testo
     dell'evento; **con `own` il capo di un FIR solo le postazioni del suo FIR** — creazione, spostamento, eliminazione, lista, candidati, e
     il guardiano senza endpoint —; una postazione nell'evento; la disponibilità rifiutata **sotto il rating minimo e dopo la chiusura**,
     cambiata e ritirata, con l'audit; lo staff che la legge per postazione; la cancellazione di un controllore; il rating minimo del
     vocabolario. Unità `EventsAtcRulesTests` (5) e le impostazioni dell'ATC in `EventsSettingsTests`. Vitest `Availability.test.tsx` (4) e
     i form in `schemas.test.ts`. Il giro `full/events-atc.spec.ts`: il «fatta quando».
- **Scelte e scostamenti** (nota nuova `decisions/2026-10-12-le-postazioni-e-la-disponibilita.md`, **Proposta**, la domanda a Carmine sulla
  PR): le dieci letture della nota. ⚠️ **Cinque letture scritte a mano** (le intestazioni degli eventi con un roster, due; i candidati di
  una postazione; le postazioni della divisione e i rating ATC da cui si sceglie): uno scostamento dal design §7.2, come la lettura dei preset
  di E3a. ⚠️ **Le disponibilità in `/events/mine`** arrivano con i turni, in E12 (il design §7.1 le mette lì). ⚠️ **La cancellazione delle
  disponibilità** è qui, nella fase che crea la colonna, e non in E15b come diceva l'handoff di E8b.
- **Test condivisi toccati** (i casi del piano): `ErasureTests` (le quattro colonne di persona). **Test del modulo di fasi prima, cresciuti
  con la forma**: **`EventsSkeletonTests`** (E2), che diceva i due grant al team di un FIR né applicati né ricordati in attesa della prima
  riga con il FIR — ora li trova applicati e ricordati, come il piano prevedeva per E11a (la suite intera era rossa solo lì); le due righe
  nuove dell'anteprima in `EventsErasureTests` (E8b) e in `EventsRegistrationsTests` (E16), a zero;
  `hasRoster` e `shiftMinutes` in `eventForm.test.ts` (E3a); le impostazioni dell'ATC in `schemas.test.ts`, con il rating che torna dalla
  sua scelta; `atc` nelle fixture di `PublicEventDto` (`EventHead.test.tsx`, `public.test.tsx`, lo smoke `events-public.spec.ts`); le righe
  dell'ATC in `EventsTestRows`.
- **Gli endpoint scritti a mano** (piano §16.6): otto — tre verbi del flusso del membro (leggere le proprie, dare o cambiare, ritirare) e
  cinque letture (le intestazioni, due; i candidati; le due liste da cui si sceglie).
- **Trovato, e scritto per chi viene dopo**:
  1. ⚠️ **Il banco**: un grant a un VID va solo a chi è già entrato nell'hub (`errors.grant.notStaff`) — sul banco appena nato il trainer
     non c'è finché non entra una volta —, e un grant scritto lo fa rientrare. La spec lo fa entrare prima e dopo.
  2. ⚠️ **Una chiave di query `'event'`** in `api.ts` fa cadere `EventsArchitectureTests`: è un tipo del calendario del seme. Le chiavi
     dell'ATC sono `head` e `heads`.
  3. **Un `SchemaForm` con un campo `datetime`** vuole `division.timezone`, o lancia: la sezione del membro aspetta il bootstrap prima del
     form (trovato dalla prova di componente).
- **Verificato, in locale** (12 ottobre 2026, sul branch prima del commit dei documenti finali): `dotnet build` senza avvisi; `dotnet format
  --verify-no-changes` sui file C# toccati; unità **1233/1233**; **integrazione intera senza filtro 560/560** (683 s; al primo giro 559/560,
  la sola `EventsSkeletonTests` di E2, cresciuta con la forma, sopra); `EventsAtcTests` da sola 8/8; `pnpm lint`, `typecheck`, `format:check`,
  `i18n:check` (844 chiavi) verdi; `pnpm test` **746 in 103 file**; `pnpm gen:api` e `i18n:sync` rifatti; lo smoke `pnpm exec playwright
  test --workers=2` **181/181** dietro il suo lock; **`pnpm e2e:full` 63/63 al primo giro** (13,4 minuti) sul banco `http://127.0.0.1:5141`,
  `ivaohub_e2e_e11a` tolto prima, dietro il lock di Mailpit (la spec nuova da sola, prima, 1/1 al secondo giro: il primo cadeva sul grant al
  trainer non ancora entrato, corretto nella spec); le regole di `core-guard` rifatte a mano sul diff dal branch di E16: un file del nucleo
  (`ErasureTests.cs`) e la nota nuova, nessun file del maintainer.
- **Verificato di nuovo, dopo il merge della testa di E16** (`78fc9b6`, con tutta la coda; il conflitto solo in `HANDOFF-M4.md`, i
  paragrafi di tutte le fasi tenuti, E11a sopra; la migrazione dopo quella di E16 e lo snapshot senza cambi in sospeso,
  `dotnet ef migrations has-pending-model-changes`; `atc: null` nella fixture di `titlesAndEmptyLists.test.tsx` di E4c): `dotnet build` senza
  avvisi; unità **1275/1275**; **integrazione intera senza filtro 590/590** (739 s), il test nuovo di `[ErasedWith]` compreso; `pnpm lint`,
  `typecheck`, `format:check`, `i18n:check` (849 chiavi) verdi; `pnpm test` **763**; `gen:api` e `i18n:sync` rifatti; lo smoke **181/181**;
  **`pnpm e2e:full` 63/63 al primo giro** (13,8 minuti) sul banco 5141, `ivaohub_e2e_e11a` tolto prima; le regole di `core-guard` rifatte da `main` a `a75ed6c`.
- **Non verificato**: la CI (la dice la PR); la risposta di Carmine alla domanda della nota; una divisione con `firStaffScope: all` sulle
  postazioni (provato con `own`, quello di IT; con `all` vale la regola del nucleo provata da A11a); il form delle finestre a 375 px; la
  migrazione su un'installazione vera (la CI applica la catena su una MariaDB 11.4.10 vera); le postazioni di un evento con migliaia di
  disponibilità (la lettura dei candidati è in memoria, per un evento).
- **Dopo la revisione** (12 ottobre 2026; [i rilievi del revisore][r256], «nessun difetto che la ferma nel codice»; [la risposta di
  Carmine][a256]: **sì alle dieci letture**, la nota è **decisa**):
  1. **«Duplica» e le postazioni** (punto 1): un test d'integrazione — la copia con le postazioni a ore spostate, il rifiuto a chi scrive gli
     eventi senza `EventAtc.Edit` senza scrivere niente, e un evento eliminato che porta via le sue postazioni con l'audit.
  2. **Le finestre dei candidati** (punto 2): **una seconda domanda a Carmine** ([domanda 2][q256b]; (A) una colonna del nucleo, (B)
     gli istanti di quello che il candidato copre dentro la postazione, (C) il testo in due orologi; raccomandata la (B)), **decisa: la (B)**
     ([risposta 2][a256b]), fatta nella seconda tornata (sotto).
  3. Punti 3–8: la propria disponibilità letta e ritirata oltre la visibilità dell'evento; **409** per un cambio dello stesso membro da
     un'altra finestra (`AvailabilityResult.Changed`); la sovrapposizione di due creazioni nello stesso istante detta nella nota e lasciata;
     nessuna postazione scritta su un evento annullato o finito; **il FIR tenuto** finché il nominativo non cambia (anche in eliminazione);
     **le postazioni da cui si sceglie filtrate dall'unico handler** sull'evento e sul FIR di ognuna (`division-positions?eventId=`). Un test
     d'integrazione per 3, 6, 7 e 8; il 409 non è provato da un test (due salvataggi nello stesso istante dello stesso membro).
  4. **La testa di E16 dopo la sua revisione** (`4a31186`, con la forma nuova dei DTO delle domande) unita con un merge: un conflitto in
     `PublicEvents.cs`, le domande nella forma di E16 (`PublicQuestionDto.Of`) e l'ATC di E11a tenuti insieme.
  - **Verificato, in locale, sul merge**: `dotnet build` senza avvisi; unità **1275/1275**; **integrazione intera senza filtro 596/596**
    (508 s), `EventsAtcTests` 10/10; `pnpm lint`, `typecheck`, `format:check`, `i18n:check` (850 chiavi) verdi; `pnpm test` **766 in 106
    file**; lo smoke **181/181**; **`pnpm e2e:full` 63/63 al primo giro** (13,6 minuti) sul banco 5141, `ivaohub_e2e_e11a` tolto prima; le regole di `core-guard` da
    `main` a `cea6244`: un file del nucleo (`ErasureTests.cs`), le note nuove, nessun file del maintainer.

- **Dopo la seconda lettura** (13 ottobre 2026; [i rilievi][r256b]: chiusi i punti 1, 3, 4, 5, 7 e 8; [la risposta 2 di Carmine][a256b], la
  (B)):
  1. **Il punto 2, la (B)**: `AtcCandidateDto` manda `AvailableFromUtc`, `AvailableToUtc` (le finestre dentro la postazione, tagliate alla
     sua apertura e alla sua chiusura), `WholePosition` e `Windows` (quante la toccano); la lista li disegna con due `col.date` e un
     `col.number`; `AtcPositionEndpoints.Written` non c'è più.
  2. **Il rifiuto su un evento annullato o finito** stava sul campo nascosto dell'evento e la pagina non lo disegnava: **la pagina non offre
     «Salva», «Elimina» né «Nuova postazione»** su un evento così e lo dice (`events:atc.closedEvent`, `isClosed` in `atcPaths.ts`); il
     server rifiuta con parole sue, `events:errors.positionOnCancelledEvent` e `positionOnEventOver`. **Guardato sullo schermo** del banco
     5141 con uno script Playwright usa e getta (valori letti dalle caselle e dai pulsanti): evento aperto, «Save» e «Delete»; annullato,
     nessuno dei due e l'avviso; la scheda senza «New position».
  3. **Il 409** ha un test deterministico (`AChangeThatMeetsAnotherChangeOfTheSameMemberIsAConflict`, una transazione del test che tiene la
     finestra, come E6a), e la sua frase dice di ricaricare la pagina, perché niente la rilegge da sé.
  4. **Il commento della copia** in `EventDuplication` e una riga nella nota: il FIR di una postazione duplicata resta quello della sua prima
     scrittura, anno dopo anno, finché il nominativo non si riscrive. **La riga positiva** nel test di «Duplica»: lo stesso membro, con
     `EventAtc.Edit`, duplica.
  - **Verificato, in locale**, sul merge della testa di E16 dopo la sua seconda lettura (`addf1e1`, unita pulita; `main` a `cea6244`):
    `dotnet build` senza avvisi, lo snapshot del contesto senza cambi in sospeso; unità **1275/1275**; **integrazione intera senza filtro
    597/597** (731 s), `EventsAtcTests` 11/11 da sola prima; `pnpm lint`, `typecheck`, `format:check`, `i18n:check` (851 chiavi) verdi;
    `pnpm test` **766 in 106 file**; lo smoke **181/181**; **`pnpm e2e:full` 63/63 al primo giro** (13,6 minuti) sul banco 5141,
    `ivaohub_e2e_e11a` tolto prima, dietro il lock di Mailpit — l'integrazione e `e2e:full` uno dopo l'altro, mai insieme —; le regole di
    `core-guard` da `main` a `cea6244`: un file del nucleo (`ErasureTests.cs`), le note nuove, nessun file del maintainer.

[r256]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/256#issuecomment-6130536153
[a256]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/256#issuecomment-6131047046
[q256b]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/256#issuecomment-6132606484
[a256b]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/256#issuecomment-6146395160
[r256b]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/256#issuecomment-6146431124

### E11b — La proposta del roster e la correzione

Design §4.3, §4.4 (la correzione); nota `il-roster-atc`. Branch `m4/e11b-roster-proposal`. Dopo E11a e E10b.

1. **`evt_atc_shifts` intera** (migrazione): `position_id`, `controller_vid`, `from_utc`, `to_utc`, `origin`, `notified_at`,
   `attendance`, `attendance_by`, `attendance_at`, `attendance_note`; `IHasFir` dalla postazione, stakeholder il controllore.
2. **Il proponente**: una funzione pura e deterministica, con il perché di ogni turno — i turni a pezzi di `shift_minutes`, chi può,
   chi prima (rating preferito, esperienza da E10b se c'è, penalità, meno turni, candidatura prima), i turni con meno candidati per
   primi; scoperti in evidenza. La penalità si calcola dai turni passati (zero finché E13b non ha no-show).
3. **`events-roster`**, prima metà: alla chiusura delle candidature propone una volta (`roster_proposed_at`).
4. **La correzione** (`EventAtc.Edit`): il roster come lista generata per postazione e ora, con il perché e gli avvisi; aggiungi
   (anche chi non si è candidato, purché sia in `hub_users`), sposta, togli; un'aggiunta fuori dalle regole è un avviso.

⚠️ **`atcData` di IT** (E0, «Trovato», punto 5): con `none` il criterio dell'esperienza non c'è. Se IT deve passare a `vipi` prima del
primo roster vero, è una scelta di Carmine: la domanda in apertura di E11b.
**Test**: unit: il proponente su dati finti (chi può, rating preferito e ripiego, esperienza, penalità, turni sparsi, pause,
determinismo, il perché). Integrazione: il job propone una volta, ripetuto non raddoppia; la correzione con gli avvisi; chi non è mai
entrato non si aggiunge. E2e: lo staff sposta un turno.
**Fatta quando**: sul banco il roster proposto compare alla chiusura, con il perché, e lo staff lo corregge.

**Com'è andata** (13 ottobre 2026, branch `m4/e11b-roster-proposal`, nata `--no-track` dalla testa di E11a `c967bc1` (PR #256, con E16;
`main` a `cea6244` unito dopo, con la testa nuova di E11a: sotto), **PR #262**, **in coda dopo la #256**; **una migrazione**, `AddAtcShifts`, dopo `AddAtcPositionsAndAvailability` di E11a):

- **Fatto**:
  1. **`evt_atc_shifts` intera** (punto 1): `EventAtcShift`, con le colonne del piano più `event_id`, `fir` (copiato dalla postazione in
     `BeforeAuthorize`, mai dalla directory), `reason` (il perché, JSON) e i campi di `IAuditable`; `IEventChild`, `IHasFir`, `IHasStakeholder`
     (il controllore: `EventAtc.Edit` gli è negato, superadmin compreso); `notified_at` è `[NotAudited]` (il segno di E12); `attendance_note` e
     `reason` portano `[ErasedWith(nameof(ControllerVid))]`. Una chiave verso la postazione, nessuna verso l'evento.
  2. **Il proponente** (punto 2): `Atc/RosterProposer.cs`, una funzione pura — i pezzi di `shift_minutes` (l'ultimo più corto), chi può
     (disponibile per tutto il turno, il rating minimo delle impostazioni e quello della postazione per quelle ore, libero, non oltre i turni
     di fila), chi prima (rating preferito, connessioni sul nominativo e poi sul tipo, penalità, meno turni, disponibilità data prima, VID), i
     turni con meno candidati per primi —, con il perché di ogni turno (`ShiftReason`: quanti potevano, che cosa ha deciso, i numeri). I dati
     li legge `Atc/RosterData.cs` (le postazioni con tipo, minimo e preferito dal nucleo; le disponibilità; i rating; le penalità dai turni
     degli altri eventi; l'esperienza da `IAtcActivitySource.SessionsOfAsync`, un controllore alla volta, con il tipo di ogni nominativo dalla
     directory). La penalità usa il peso 1 finché E13b non porta `noShowWeight`.
  3. **`events-roster`, prima metà** (punto 3): `Atc/EventRosterJob.cs` ai minuti 3, 18, 33 e 48 in UTC (il trigger lo dice); propone una
     volta un evento pubblicato, con un roster, non annullato, non finito, la cui chiusura è passata e che non ha `roster_proposed_at`
     (`Atc/RosterProposal.cs`: una transazione per evento, la riga `FOR UPDATE` riletta, i turni e il segno insieme; il segno con
     `row_version = row_version`, così la versione della riga dell'evento non si muove e un editor aperto non riceve un 409). La riga di
     `hub_jobs_log` con `FinishedAt` a ogni uscita (E10j). **E `events-release` dice UTC** nel suo trigger (l'handoff di E10j).
  4. **La correzione** (punto 4): i turni come risorsa del motore (`/api/events/atc/shifts`, `Atc/ShiftEndpoints.cs`): aggiungi, sposta (il
     controllore, le ore, la postazione dello stesso evento), togli, dalla proposta alla fine dell'evento, mai su un evento annullato; rifiutati
     chi non è mai entrato, le ore fuori dalla postazione, un pezzo già tenuto, il roster non ancora proposto. **Il roster** si legge per
     postazione e ora (`GET /api/events/atc/events/{id}/roster`, `Atc/StaffRoster.cs`): i turni e i pezzi scoperti insieme, con il perché e gli
     **avvisi** (`ShiftWarning`: non disponibile, sotto il minimo delle impostazioni, sotto il minimo della postazione con le parole del nucleo,
     sotto il preferito, un altro turno nelle stesse ore, troppi di fila), l'unico handler chiesto su ogni postazione. Sulle pagine: la sezione
     «Roster» sotto le postazioni (`screens/roster.tsx`, le parole del perché e degli avvisi in `screens/rosterWords.ts`), «Aggiungi» su uno
     scoperto, «Sposta» e «Togli» su un turno, e il form generato del turno (`/staff/events/atc/$id/shifts/$shiftId`) con sotto i candidati
     della postazione (`screens/candidates.tsx`, tolti da `atc.tsx` per non fare un ciclo di import).
  5. **Le postazioni con turni** (`AtcPositionEndpoints`): il nominativo non cambia, le ore non lasciano fuori un turno, eliminarle porta via i
     turni fino all'inizio dell'evento e dopo no; **l'evento** con turni non spegne il roster e non si elimina (`EventSaving`).
  6. **`EventsPersonalData`**: i turni di un evento da venire si cancellano, quelli di un evento finito restano senza la nota della presenza e
     senza il perché; due righe nuove dell'anteprima.
  7. **I test**: unità `EventsRosterTests` (10: i pezzi, chi può, il preferito e il ripiego, l'esperienza e il criterio tolto, penalità, meno
     turni, disponibilità prima, VID, i turni sparsi e i più difficili per primi, la pausa, il determinismo e un turno tenuto, gli avvisi, gli
     scoperti; su un vocabolario di rating che non è quello di IVAO); integrazione `EventsRosterTests` (5; VID **761114–761121**, dopo quelli
     di E11a; slug `evt-test-e11b-…`; un archivio delle sessioni doppio): il job propone una volta, con il perché e l'esperienza, senza
     muovere la versione dell'evento, non una bozza né un evento aperto — e una bozza pubblicata dopo sì —; la correzione con avvisi e
     rifiuti, chi non è mai entrato non si aggiunge, nessuno sul proprio turno; con `own` il capo di un FIR il roster delle sue postazioni; le
     postazioni con turni; la cancellazione, anche nell'audit. Il giro `full/events-roster.spec.ts` (slug `evt-test-e2e-e11b-…`).
- **Scelte e scostamenti** (nota nuova `decisions/2026-10-13-la-proposta-del-roster.md`, **Proposta**, con le due domande a Carmine nell'[issue #259](https://github.com/SkyMistery/Ivao-Italy-Hub/issues/259) — la
  prima è ⚠️ «`atcData` di IT», **decisa (A) da Carmine** ([sull'issue #259](https://github.com/SkyMistery/Ivao-Italy-Hub/issues/259#issuecomment-6146395689)):
  la divisione passa a `vipi` prima del primo roster vero, quando l'utente di sola lettura della vista esiste sull'host, e fino ad allora
  resta `none` —; la seconda, le dieci letture, aspetta la PR e la lettura del revisore): le dieci letture della nota. ⚠️ **Gli
  scoperti non sono righe**, si calcolano alla lettura. ⚠️ **Una lettura scritta a mano**, il roster: la sesta dell'ATC, uno scostamento dal
  design §7.2 come le cinque di E11a; **la correzione è del motore** invece dei verbi a mano che il §7.2 permetteva. ⚠️ **L'e2e non sposta un
  turno**: il banco non lancia un job a comando (un endpoint del banco è del nucleo, A8a; lo stesso per il promemoria di E6b), quindi la spec
  prova sul banco quello che non dipende dall'orologio — la sezione del roster che dice quando sarà proposto, un turno rifiutato prima della
  proposta, i candidati sotto il form — e «lo staff sposta un turno» lo provano `EventsRosterTests` e il banco della fase (la scelta chiesta al
  coordinatore e a dalberone, con la raccomandazione).
- **Test condivisi toccati** (i casi del piano): `ErasureTests` (le quattro colonne di persona dei turni). **Test del modulo di fasi prima,
  cresciuti con la forma**: le due righe nuove dell'anteprima in `EventsErasureTests` (E8b) e in `EventsRegistrationsTests` (E16), a zero; i
  turni in `EventsTestRows`.
- **Gli endpoint scritti a mano** (piano §16.6): uno, la lettura del roster; i verbi sono del motore.
- **Trovato, e scritto per chi viene dopo**:
  1. ⚠️ **Un turno proposto sotto il preferito ha l'avviso** «sotto il preferito»: il proponente ripiega quando non c'è nessuno, e il roster
     lo dice lo stesso (con il `division.json` di IT l'avvicinamento vuole APC, e un ADC proposto lì lo mostra).
  2. ⚠️ **L'ordine delle regole di una postazione**: i turni prima di «lo stesso nominativo due volte», o un cambio di nominativo verso una
     postazione già aperta direbbe `positionTwice` invece di `positionHasShifts`.
- **Verificato, in locale** (13 ottobre 2026, sul branch prima del commit dei documenti): `dotnet build -c Release` senza avvisi; `dotnet
  format --verify-no-changes` sui file C# toccati; `dotnet ef migrations has-pending-model-changes` senza cambi; unità **1285/1285**;
  **integrazione intera senza filtro 601/601** (13,5 min; al primo giro di `EventsRosterTests`, `ErasureTests`, `EventsAtcTests` 18/21: le
  due righe nuove dell'anteprima attese da `EventsErasureTests` di E8b, cresciuta con la forma, e due asserzioni del test nuovo); `pnpm lint`,
  `typecheck`, `format:check`, `i18n:check` (853 chiavi) verdi; `pnpm test` **770 in 107 file**; `pnpm build`; `gen:api` e `i18n:sync`
  rifatti; lo smoke `pnpm exec playwright test --workers=2` **181/181** dietro il suo lock; **`pnpm e2e:full` 64/64 al primo giro** (13,3
  minuti) sul banco `http://127.0.0.1:5143`, `ivaohub_e2e_e11b` tolto prima, dietro il lock di Mailpit (la spec nuova da sola, prima, 1/1 al
  secondo giro: il primo cadeva su `whileWaitingFor`, che vuole una risposta sotto 300, mentre la spec aspetta il 400); le regole di
  `core-guard` rifatte a mano dal merge-base con `main` (`a97a1fd`): un file del nucleo (`ErasureTests.cs`) con le note nuove, nessun file
  del maintainer. ⚠️ **Il branch non aveva `main` a `cea6244`** (il piano 1.33, la #257; unito dopo, sotto): il merge-base con `main` era la testa di E10o; letto il
  piano 1.33 e il design di `main`, niente cambia per il roster.
- **Il «fatta quando», sul banco** (13 ottobre 2026, 00:29–00:40 UTC, il banco 5143 riavviato con `E2E_SKIP_PUBLISH=1` e
  `E2E_SMTP_PORT=1`): un evento a venti giorni con la torre e il ground di LIRF, la disponibilità del pilota, del trainer e del coordinatore,
  e la chiusura passata alzando `applicationsCloseDays`; **`events-roster` alle 00:33 ha proposto il roster** («1 roster(s) proposed with 3
  shift(s)», `roster_proposed_at` scritto): tre turni del ground al trainer, l'unico con il rating della FRA, ognuno con il perché («L'unico
  che poteva prenderlo», «Esperienza non contata»), la pausa dopo due di fila, e gli scoperti con «ma sono in altri turni o al massimo di
  turni di fila». Dal pannello (lo schermo in italiano) «Aggiungi» sulla torre delle 17 con il pilota: scritto, «Dello staff», con gli avvisi
  della FRA della postazione (le parole del nucleo) e «sotto il preferito». **Un ritocco venuto da lì**, in un commit a sé: il criterio del
  perché salvato come parola nel JSON (era un numero). Dopo il ritocco: build senza avvisi, unità 1285/1285, `EventsRosterTests`,
  `EventsAtcTests` ed `ErasedAuditTests` 21/21, `gen:api` senza diff; smoke ed `e2e:full` non rifatti (nessuna spec legge quel JSON).
  ⚠️ **Un secondo ritocco era sbagliato, e l'ho tolto**: avevo tolto «In UTC» dal suggerimento delle ore del turno, leggendo con
  `get_page_text` la riga sotto il campo («19:00 Europe/Rome», l'istante del nucleo nell'ora della divisione) come se fosse il valore. Misurato
  dopo con uno script Playwright usa e getta sul banco 5143 (su richiesta del coordinatore, che aveva fatto misurare E11a): per un turno alle
  18:00Z l'input vale `2026-11-02T18:00`, l'ora UTC, e sotto il nucleo scrive «19:00 Europe/Rome». Il suggerimento «In UTC» è vero, e torna
  com'era; quello delle postazioni di E11a non aveva niente da correggere.
- **Verificato di nuovo, dopo il merge della testa di E11a e di `main`** (13 ottobre 2026; la testa di E11a dopo la seconda lettura,
  `ac52c4b`, con E16 `addf1e1`, unita con un merge — i conflitti nei file di lingua, le parole di E11a e di E11b tenute insieme, e in
  `screens/atc.tsx`, dove le colonne nuove dei candidati della (B) di Carmine sono passate in `screens/candidates.tsx` e il pannello tiene
  `isClosed` di E11a, così su un evento annullato o finito né le postazioni né il roster si correggono —; poi **`origin/main` a `cea6244`**,
  il piano 1.33, che la testa di E11a non portava, unito senza conflitti nello stesso passo; la PR è la **#262**): `dotnet build -c Release`
  senza avvisi; unità **1285/1285**; **integrazione intera senza filtro 602/602** (10,1 min); `pnpm lint`, `typecheck`, `format:check`,
  `i18n:check` (854 chiavi) verdi; `pnpm test` **770 in 107 file**; `pnpm build`; `gen:api` senza diff; lo smoke **181/181**; **`pnpm
  e2e:full` 64/64 al primo giro** (13,2 minuti) sul banco 5143, `ivaohub_e2e_e11b` tolto prima, dopo l'integrazione e dietro il lock di
  Mailpit; le regole di `core-guard` da `main` a `cea6244`: un file del nucleo (`ErasureTests.cs`) con le note nuove, nessun file del
  maintainer.
- **Non verificato**: la CI (la dice la PR); le risposte di Carmine alle due domande della nota; un roster con l'archivio vero di vIPI (IT ha
  `none`; provato con un doppio); un roster di molte postazioni e molti candidati (il proponente è in memoria, per un evento, e l'esperienza
  fa una domanda all'archivio per candidato); il form del turno a 375 px; la migrazione su un'installazione vera.
- **Dopo la revisione e la risposta di Carmine** (14 ottobre 2026; [i rilievi del revisore][r262]: un punto da correggere e cinque piccoli;
  [la risposta di Carmine sull'issue #259][a259b]: sì alle letture 1, 2, 4, 7, 9, 10, la 3 com'è, la 5, la 6 e l'8 con tre condizioni —
  la nota è **decisa**; `main` a `c232448`, con E16 ed E11a unite, unito con un merge senza conflitti):
  1. **Da correggere, punto 1**: `shiftTaken` e gli altri controlli del salvataggio di un turno **sotto il blocco della riga dell'evento**
     (`Atc/ShiftLock.cs`: la transazione `READ COMMITTED` aperta in `BeforeSave` e chiusa in `AfterSave`), con il test del blocco tenuto.
  2. **Le tre condizioni di Carmine**: proposto il roster, **le disponibilità restano chiuse** anche se l'inizio si sposta
     (`AtcRules.IsClosedForGood`), e niente propone di nuovo; **dall'inizio un turno non si toglie** (`events:errors.shiftAfterStart`; il
     resto della regola dopo l'inizio è la risposta di Carmine sulla #262, sotto); **un controllore su due postazioni dello stesso evento alle
     stesse ore è un rifiuto** (`events:errors.controllerBusy`), i suoi turni in altri eventi alle stesse ore l'avviso. La lettura 3
     (l'archivio che non risponde) resta com'è, detta nella nota.
  3. **I piccoli 2–6**: un evento che fallisce è registrato e lasciato al giro dopo, e gli altri si propongono; uno scoperto dice **quanti
     sono liberi** di prenderlo (`Free`), così la frase è vera; la penalità nel formato dei numeri della lingua; **ogni riga del roster e
     ogni postazione dicono se il lettore può scriverle** (`Editable`, l'unico handler), e il form di un turno non offre quello che il server
     rifiuta (un evento chiuso, prima della proposta, «Togli» dall'inizio, le postazioni di un altro FIR); i test che mancavano.
  4. **I due resti della terza lettura di E11a** ([i rilievi][r256c]): `events:errors.availabilityChanged` tolta (il 409 dice la frase del
     nucleo, l'unica che la pagina mostra); `isClosed` chiede anche la fine, per una bozza finita.
  - ⚠️ **La spec** `full/events-roster.spec.ts` cambia con il punto 5: prima della proposta il form del turno non ha «Salva» e dice quando
    arriva il roster, e il rifiuto del server si prova con una richiesta.
  - **I test**: integrazione `EventsRosterTests` da 5 a 9 (la corsa con il blocco tenuto; i rifiuti e le righe scrivibili; l'inizio e le
    disponibilità chiuse dopo la proposta; l'evento che fallisce, con l'archivio doppio che si rompe su **761198**); unità `EventsRosterTests`
    (un turno di un altro evento è un avviso e non conta nei turni di fila); vitest `rosterWords.test.ts` (la penalità in italiano, i liberi,
    `isClosed` di una bozza finita).
  - **Verificato, in locale** (14 ottobre 2026, con `main` a `c232448`): `dotnet build -c Release` senza avvisi; `dotnet format
    --verify-no-changes` sui file C# toccati; nessun cambio del modello in sospeso; unità **1287/1287**; **integrazione intera senza filtro
    606/606** (12,9 min); `pnpm lint`, `typecheck`, `format:check`, `i18n:check` (854 chiavi) verdi; `pnpm test` **771 in 107 file**;
    `pnpm build`; `gen:api` e `i18n:sync` rifatti; lo smoke **181/181**; **`pnpm e2e:full` 64/64 al primo giro** (12,8 minuti) sul banco
    5143, `ivaohub_e2e_e11b` tolto prima, dopo l'integrazione e dietro il lock di Mailpit; le regole di `core-guard` da `main` a `c232448`:
    un file del nucleo (`ErasureTests.cs`) con la nota, nessun file del maintainer.

- **Dopo la seconda lettura e la risposta di Carmine sulla regola dopo l'inizio** (15 ottobre 2026; [la seconda lettura][r262b], «chiusi»
  il punto 1 e i piccoli 2–6, tre piccoli nuovi; [la risposta di Carmine][a262], che sostituisce la lettura della sessione e la (B) che
  dalberone aveva scelto nel frattempo, mai pubblicata):
  1. **Dopo l'inizio dell'evento** un turno non si toglie, il suo controllore non cambia, non passa a un'altra postazione, il suo inizio
     resta e le sue ore già passate non cambiano; **l'unico cambio è tagliarne la fine ad adesso o dopo**, e il sostituto di chi non si è
     presentato è un turno nuovo dal taglio (`ShiftEndpoints.AfterStart`, sotto il blocco; il form di un turno iniziato dice la regola).
  2. **I piccoli della seconda lettura**: la modifica e l'eliminazione di una postazione **sotto il blocco della riga dell'evento**, con un
     test per ognuna (il modello del blocco tenuto); `controllerBusy` su una modifica (`PUT`) ha il suo test; il corpo della PR dice la
     domanda 2 decisa e che cosa hanno fatto le correzioni.
  - **I test**: integrazione `EventsRosterTests` da 9 a 10 (le postazioni sotto il blocco); il test dell'inizio rifatto sulla regola di
    Carmine — niente eliminazione, niente cambio di controllore, di postazione, d'inizio, una fine prima di adesso rifiutata, un taglio ad
    adesso che passa, un turno nuovo dal taglio che passa.
  - **La frase del roster vuoto** (chiesta dal coordinatore, come E12 per la lista vuota delle postazioni di E11a, scelta di dalberone):
    «Nessun turno e niente di scoperto: apri prima una postazione» dava un ordine a chi non ha un pulsante; ora descrive — «l'evento non
    apre ancora nessuna postazione» —, vera per ogni lettore, nei quattro file di lingua, con un vitest per chi legge soltanto
    (`titlesAndEmptyLists.test.tsx`).
  - ⚠️ **`build-test` è rosso su ogni branch** per l'avviso di sicurezza di Pkcs (issue #264): una piccola PR del nucleo lo corregge su
    `main`, e questo branch unisce `main` quando è unita.
  - **Verificato, in locale** (15 ottobre 2026, `main` a `c232448`): ⚠️ **`dotnet restore` cade anche in locale** sull'avviso di Pkcs
    (NU1902 e NU1903 trattati come errori, #264): le suite girano con `-p:NuGetAudit=false` dalla riga di comando (e la variabile
    `NuGetAudit=false` per la pubblicazione del banco), senza toccare un file; `dotnet build -c Release --no-restore` senza avvisi; nessun
    cambio del modello in sospeso; `dotnet format --verify-no-changes` sui file toccati; unità **1287/1287**; **integrazione intera senza
    filtro 607/607** (9,4 min; al primo giro tutta rossa in 0 ms: Docker Desktop era spento, avviato e rifatta); `pnpm lint`, `typecheck`,
    `format:check`, `i18n:check` (854 chiavi) verdi; `pnpm test` **771 in 107 file**; `pnpm build`; `gen:api` senza diff; lo smoke
    **181/181**; **`pnpm e2e:full` 64/64 al primo giro** (12,8 minuti) sul banco 5143, `ivaohub_e2e_e11b` tolto prima, dopo l'integrazione
    e dietro il lock di Mailpit; le regole di `core-guard` da `main` a `c232448`: un file del nucleo (`ErasureTests.cs`) con la nota.
- **Verificato di nuovo, dopo il merge di `main` a `e041bb04`** (16 ottobre 2026; la correzione di Pkcs, E10q #265, 0.6.8, che il
  revisore ha chiesto di unire [sulla #262](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/262#issuecomment-6215577618); il conflitto
  solo in `HANDOFF-M4.md`, l'intestazione e il blocco di E11b sopra quelli di E10q): **`dotnet restore IvaoHub.sln --force
  --no-http-cache` con l'audit acceso, pulito** — niente più `NuGetAudit=false` —; `dotnet build -c Release` senza avvisi; unità
  **1287/1287**; **integrazione intera senza filtro 607/607** (16,7 min); `pnpm lint`, `typecheck`, `format:check`, `i18n:check`, `build`
  verdi e `gen:api` senza diff; `pnpm test` **772 in 107 file** (al primo giro, accanto all'integrazione, quattro test del nucleo e del
  modulo in timeout di 5 s — `BodyEditor.test.tsx` e `PrivateSlots.test.tsx`, 14/14 da soli —, poi l'intera 772/772); lo smoke
  **181/181**; **`pnpm e2e:full` 64/64 al primo giro** (12,9 minuti) sul banco 5143, `ivaohub_e2e_e11b` tolto prima, dopo il lock di
  Mailpit che E4d teneva; le regole di `core-guard` da `main` a `e041bb04`: un file del nucleo (`ErasureTests.cs`) con la nota.
- **Verificato di nuovo, dopo il merge della testa di E4d** (`279c8cd`, con `main` a `3b8d7d79`; 16 ottobre 2026; la coda #263 → #262 →
  #268 che il revisore ha chiesto, E11b in coda dopo la #263): unita con un merge, senza riscrivere niente (`8e6009d`); i conflitti in
  `HANDOFF-M4.md` (l'intestazione e il blocco di E11b sopra quelli di E4d), in `EventsModule.cs` (il trigger di `events-release` con il nome
  di E4d, `EventReleaseJob.TriggerName`, accanto alla zona UTC che i due avevano scritto uguale) e in `titlesAndEmptyLists.test.tsx` (le
  rotte delle domande e delle iscrizioni di E4d e quella del roster di E11b, tutte e tre). **Le ore delle schermate di E11b** — il roster,
  il form del turno, i candidati — passano tutte da `useMoment`/`formatMoment` del nucleo, nessuna scritta a mano, quindi le ore in 24 di
  E10p valgono anche qui. `dotnet restore IvaoHub.sln --force --no-http-cache` con l'audit acceso, pulito; `dotnet build -c Release`
  senza avvisi; unità **1289/1289**; **integrazione intera senza filtro 607/607** (8,7 min; al primo giro il processo dei test è caduto
  per memoria esaurita, con la suite di un'altra sessione accanto: rifatta da sola); `pnpm lint`, `typecheck`, `format:check`,
  `i18n:check` (854 chiavi), `build` verdi e `gen:api` senza diff; `pnpm test` da solo **781 in 108 file**; lo smoke **181/181**;
  **`pnpm e2e:full` 64/64 al primo giro** (13,0 minuti) sul banco 5143, `ivaohub_e2e_e11b` tolto prima, dopo l'integrazione e dietro il
  lock di Mailpit che E17 teneva; le regole
  di `core-guard` da `main` a `3b8d7d79`: tre file del nucleo — `ErasureTests.cs` di E11b con la sua nota, `MemberNamesTests.cs` e
  `Dialog.test.tsx` di E4d con la sua (`2026-10-14-gli-eventi-sul-lettore-dei-nomi`), che restano nel diff finché la #263 non è unita —,
  nessun file del maintainer.

[r262]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/262#issuecomment-6164353974
[r262b]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/262#issuecomment-6172067250
[a262]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/262#issuecomment-6173401612
[a259b]: https://github.com/SkyMistery/Ivao-Italy-Hub/issues/259#issuecomment-6164366206
[r256c]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/256#issuecomment-6164279151

### E12 — Pubblicazione, mail, cessione, `events.atcCoverage`

Design §4.4, §4.4-bis, §7.1, §7.3; nota `il-roster-atc`. Branch `m4/e12-roster-publication`.

1. **La pubblicazione per data** (inizio − `rosterPublishDays`), seconda metà di `events-roster`: `atcShiftAssigned` una volta per
   turno (`notified_at`); **dopo**, ogni turno aggiunto, spostato o tolto manda subito `atcShiftAssigned`, `atcShiftChanged` o
   `atcShiftRemoved`.
2. **`/events/{slug}/roster`**: tutti i turni, i nomi solo a chi ha fatto il login. **I turni in `/events/mine`** e in
   `events.myEvents`.
3. **`evt_atc_shift_transfers`** (migrazione): turno, chi cede, a chi (anche nessuno), nota, stato; `ISubmittedByMembers`,
   stakeholder chi cede. Lo staff approva (mai la propria) o rifiuta; `atcShiftTransferDecided` a chi cede e `atcShiftAssigned` al
   nuovo titolare; la presenza si verifica sul nuovo titolare.
4. **Il blocco `events.atcCoverage`** nelle due metà, i conteggi più uno; annullare e cambiare gli orari avvisano anche chi ha un
   turno.

**Test**: integrazione: il roster pubblicato alla data giusta, una mail per turno, una volta; una modifica dopo la pubblicazione
avvisa; la cessione approvata passa il turno e nessuno approva la propria; la pagina del roster senza nomi a un visitatore.
**Fatta quando**: sul banco, spostando l'orologio, il roster si pubblica e il pilota trova il suo turno e la mail.

**Com'è andata** (14 ottobre 2026, branch `m4/e12-roster-publication`, nata `--no-track` dalla testa di E11b `973f385` (PR #262), **PR
#268**, **in coda dopo la #262**; **una migrazione**, `AddRosterPublicationAndTransfers`, dopo `AddAtcShifts` di E11b):

- **Fatto**:
  1. **La pubblicazione per data** (punto 1): `Event.RosterPublishedAt` (`roster_published_at`) e `Atc/RosterPublication.cs`, la seconda
     metà di `events-roster`: dopo le proposte, un evento pubblicato, con un roster proposto, non annullato, non finito, il cui momento è
     passato (inizio − `rosterPublishDays`) si pubblica **una volta**, sotto il blocco della sua riga, con il segno scritto come quello della
     proposta (`row_version = row_version`, niente audit); **pubblicato resta pubblicato**. Poi ogni turno di un roster pubblicato con
     `notified_at` vuoto si dice: **una mail per controllore per evento** (`atcShiftAssigned`, con il link al roster e a `/events/mine`), il
     segno prima della mail, sotto il blocco di quei turni, come il promemoria di E6b. La riga di `hub_jobs_log` dice quanti pubblicati e
     quanti turni detti.
  2. **Dopo la pubblicazione** (punto 1): `Atc/ShiftNotices.cs`, dai verbi del motore e nessun verbo a mano — il `BeforeSave` della risorsa
     dei turni legge com'era il turno, l'`AfterSave` dice: aggiunto → `atcShiftAssigned`; altre ore o altra postazione → `atcShiftChanged`
     (com'era e com'è) a chi lo sapeva; dato a un altro → `atcShiftRemoved` al vecchio e `atcShiftAssigned` al nuovo; tolto, anche con la sua
     postazione → `atcShiftRemoved`. Prima della pubblicazione nessuno riceve niente.
  3. **La pagina del roster** (punto 2): `/events/{slug}/roster` (`screens/RosterPage.tsx`) e la sua lettura, `GET
     /api/events/public/{slug}/roster` (`Public/PublicRoster.cs`), anonima: prima della pubblicazione il giorno in cui arriva; dopo, i turni e
     i pezzi scoperti per postazione e ora (la funzione del roster dello staff), **il nome e il rating solo a chi ha fatto il login**. La
     pagina dell'evento porta il link quando è pubblicato (`PublicEventAtcDto.RosterPublished`, `RosterPublishesAtUtc`), e il pannello
     dell'ATC dice quando si pubblica e quando è stato pubblicato (`AtcEventDto`).
  4. **I turni del membro** (punto 2): `GET /api/events/mine/shifts` (`Atc/MemberShifts.cs`), i turni dei roster pubblicati; in
     `/events/mine` «I miei turni ATC» con «Cedi» e la richiesta sotto il suo turno, e «Le mie disponibilità ATC» (la lettura 8 di E11a)
     (`screens/myShifts.tsx`); **`events.myEvents`** aggiunge i turni ancora da fare.
  5. **La cessione** (punto 3): `evt_atc_shift_transfers` (`EventAtcTransfer`): riga del membro, stakeholder chi cede, il FIR copiato dal
     turno, **non** `[WithdrawnByStakeholder]` (porta la decisione dello staff): il membro la ritira cambiandone lo stato. Il membro chiede e
     ritira (`POST`/`DELETE /api/events/mine/shifts/{id}/transfer`); lo staff legge la lista (`/api/events/atc/transfers`, una risorsa del
     motore in sola lettura, con gli avvisi sul nuovo titolare) e decide (`…/{id}/approve`, `…/{id}/refuse`, `Atc/StaffTransfers.cs`),
     `EventAtc.Edit` chiesto all'unico handler sulla richiesta e sul turno com'è dopo. Approvata: il turno passa (`Origin = Staff`, il perché
     tolto), `atcShiftTransferDecided` a chi ha ceduto e `atcShiftAssigned` al nuovo; rifiutata con una nota. Nel pannello dell'ATC «Turni
     da cedere» (`screens/transfers.tsx`).
  6. **Il blocco `events.atcCoverage`** (punto 4) nelle due metà (`Atc/AtcCoverageProvider.cs`, `blocks/atcCoverage.tsx`), con la proprietà
     `days`; i conteggi di `uiKit.test.ts` (45) e `DataBlockEndToEndTests` (20) più uno. **Annullare e cambiare gli orari** avvisano anche
     chi ha un turno (`EventSaving.PeopleToTellAsync`).
  7. **`EventsPersonalData`**: le richieste di un evento da venire si cancellano, quelle di un evento finito restano senza le due note
     (`[ErasedWith(nameof(ControllerVid))]`); un turno che se ne va porta via le sue richieste; due righe nuove dell'anteprima.
  8. **I test**: integrazione `EventsRosterPublicationTests` (8; VID **761122–761128**; slug `evt-test-e12-…`); unità
     `EventsRosterPublicationTests` (5); vitest `atcCoverage.test.tsx`, `transfers.test.ts` e un caso in `myEvents.test.tsx`; il giro
     `full/events-publication.spec.ts` (slug `evt-test-e2e-e12-…`).
- **Scelte e scostamenti** (nota nuova `decisions/2026-10-14-la-pubblicazione-del-roster-e-la-cessione.md`, **Proposta**, la domanda a
  Carmine nel [primo commento della PR](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/268#issuecomment-6213434853)): le dieci letture della nota. ⚠️ **Una lettura scritta a mano**, la pagina pubblica
  del roster: la settima dell'ATC, uno scostamento dal design §7.2 come le sei di E11a ed E11b. ⚠️ **L'e2e non aspetta la pubblicazione**:
  il banco non lancia un job a comando (come E11b); la pubblicazione con la mail la provano `EventsRosterPublicationTests` e il banco della
  fase al quarto d'ora.
- **Test condivisi toccati** (i casi del piano): `ErasureTests` (le tre colonne di persona delle richieste), i conteggi dei blocchi in
  `uiKit.test.ts` e `DataBlockEndToEndTests` (CONTRIBUTING.md). **Test del modulo di fasi prima, cresciuti con la forma**: le due righe nuove
  dell'anteprima in `EventsErasureTests` (E8b) e in `EventsRegistrationsTests` (E16); `RosterPublishedAt` in `EventsDuplicationTests` (E8b,
  lasciata come una bozza nuova); i due campi nuovi di `PublicEventAtcDto` in `Availability.test.tsx` (E11a); le due risposte nuove di
  `/events/mine` e la testa dell'ATC del pannello in `titlesAndEmptyLists.test.tsx` (E4c); le richieste in `EventsTestRows`.
- **Preso dai seguiti di E4d** (#263, richiesto da dalberone): la frase della lista vuota delle postazioni di E11a diceva «aprine una», che chi
  legge soltanto l'ATC non può fare; ora dice che cosa comparirà lì, vera per ogni lettore, nei quattro file di lingua, con un caso vitest di
  un lettore in sola lettura in `titlesAndEmptyLists.test.tsx`. La frase vuota del roster l'ha corretta E11b sulla sua PR.
- **Gli endpoint scritti a mano** (piano §16.6): sei — tre verbi del membro (i suoi turni, chiedere, ritirare), due dello staff (approvare,
  rifiutare) e la lettura pubblica del roster.
- **Le teste di E11b unite** (con un merge, mai un rebase): `12dfb0c`, dopo la revisione della #262 — il lock dell'evento sulla correzione
  (`ShiftLock`, il commit nell'`AfterSave`, **prima** del quale nessuna mail parte), `controllerBusy`, `Editable` sulle righe — e `7149c6a`,
  la regola di Carmine dopo l'inizio ([sulla #262](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/262#issuecomment-6173401612): un turno
  non si toglie, non cambia controllore né postazione, se ne taglia solo la fine) e le postazioni sotto il lock. I conflitti nei file di lingua,
  in `ShiftEndpoints`, `EventRosterJob`, `atc.tsx`, `rosterWords.ts` e `titlesAndEmptyLists.test.tsx`, ognuno con le due parti tenute.
- **Trovato, e scritto per chi viene dopo**:
  1. ⚠️ **Una postazione eliminata con i suoi turni** salva e fa il commit **dentro il lock** di E11b prima che `ShiftNotices` dica a
     qualcuno «tolto»: con il merge di `7149c6a` il ritorno anticipato della mia `RemoveAsync` saltava il commit del lock, e la chiusura è
     passata dentro (`RemoveAsync(…, held, …)`).
  2. ⚠️ **Il taglio di un turno dopo l'inizio** (la regola di Carmine) è un «cambiato» per `ShiftNotices`: la mail parte a chi sapeva del
     turno, con com'era e com'è. La cessione non si approva dall'inizio, come il cambio di controllore della correzione.
  3. ⚠️ **Sul banco il pilota non prende un turno della torre di LIRF**: il suo AS3 è sotto il minimo della postazione sulla rete (come aveva
     trovato E11b); il roster si pubblica lo stesso, tutto scoperto, e nessuna mail parte. La prova si fa con il trainer.
  4. **Una richiesta di cessione dice `Decidable`** dall'unico handler, come le righe del roster dicono `Editable` (E11b): la pagina non legge
     i permessi del bootstrap per i pulsanti.
- **Il «fatta quando», sul banco** (15 ottobre 2026, banco 5146 pubblicato dopo il primo merge di E11b, `E2E_SKIP_PUBLISH=1`, dietro il lock
  di Mailpit): un evento a cinque giorni con la torre di LIRF e la disponibilità del trainer; chiusura e pubblicazione portate a sei giorni
  nelle impostazioni. **`events-roster` alle 11:03 UTC** ha proposto e pubblicato nello stesso giro («1 roster(s) proposed with 3 shift(s);
  1 published; 3 shift(s) told»): tre turni del trainer, `notified_at` scritto su tutti e tre, **una mail `atcShiftAssigned`** in coda alle
  11:03 e mandata a Mailpit alle 11:04 (`Sent`); la pagina pubblica del roster pubblicato non nomina nessuno a un visitatore. Il giro delle
  10:48, con il pilota come controllore, aveva pubblicato un roster tutto scoperto (il punto 3 sopra). Letto dalla base del banco e dalle
  letture dell'API, non a schermo.
- **Verificato, in locale** (15–16 ottobre 2026, dopo il merge di `7149c6a`): `dotnet build -c Release` senza avvisi; `dotnet ef migrations
  has-pending-model-changes` senza cambi; unità **1292/1292**; **integrazione intera senza filtro 615/615** (9,1 min); `pnpm lint`,
  `typecheck`, `format:check`, `i18n:check` verdi; `pnpm test` **779 in 109 file**; `gen:api` senza diff; lo smoke `pnpm exec playwright test
  --workers=2` **181/181** dietro il suo lock (sul merge di `12dfb0c`); **`pnpm e2e:full`** sul banco `http://127.0.0.1:5146`,
  `ivaohub_e2e_e12` tolto prima, dietro il lock di Mailpit: **65/65 al primo giro** (13,6 min) sul merge di `12dfb0c`, e di nuovo **65/65 al primo giro** (13,9 min) sul merge di `7149c6a`, dopo l'integrazione; le regole
  di `core-guard` rifatte a mano in PowerShell dal merge-base con `main` (`c232448`): nessun file del maintainer; tre file del nucleo
  (`ErasureTests.cs`, `DataBlockEndToEndTests.cs`, `uiKit.test.ts`, i casi del piano e di CONTRIBUTING.md) con le note nuove della coda.
- **Non verificato**: la CI (la dice la PR; **build-test è rossa a «Restore» su ogni branch** per l'avviso Pkcs, issue #264, finché la #265
  non è unita); la risposta di Carmine alla domanda della nota; le pagine a schermo e a 375 px (lette con i test e l'e2e, non guardate); un
  roster con migliaia di turni (le mail sono una per controllore per evento, in un giro); la migrazione su un'installazione vera.
- **Dopo la revisione** (16 ottobre 2026; [i rilievi del revisore][r268], «tre cose da correggere»; [la risposta di Carmine][a268]: **sì alle
  dieci letture**, con due condizioni, e la nota è **decisa**):
  1. **La gara fra il job e una correzione** (punto 1): la mail del job prende anche la riga dell'evento, come la correzione con `ShiftLock`, e
     `ShiftNotices.NoteAsync` rilegge `notified_at` dal database sotto il lock; un cambio di controllore scrive il segno svuotato qualunque
     cosa credesse il tracker. Un test deterministico, `AShiftGivenToAnotherAfterThePublicationTellsBothEvenAfterTheJobRaced` (la riga caricata
     dalla correzione, il job che dice il turno in mezzo, poi la correzione): **cade senza la rilettura** (Expected 2, Actual 1), passa con.
  2. **Gli avvisi sul titolare che lo staff sceglie** (punto 2, e la condizione di Carmine sulla lettura 7): `GET
     /api/events/atc/transfers/{id}/warnings?toVid=` — **una lettura scritta a mano in più**, l'ottava dell'ATC, che la condizione chiede —, e
     «Approva» li mostra prima di approvare, che allora dice «Approva lo stesso»; la mail «decisa» dice nome e VID di chi ha preso il turno
     (punto 7).
  3. **I test che mancavano** (punto 3): `ApproveRefusesWhatCannotBeAndNamesWhoTookTheShift`, `AWithdrawnRequestIsNotApprovedAndAnApprovedOneIsNotWithdrawn`,
     `ARequestIsDecidedByTheTeamOfItsShiftsFirAndFollowsTheShift`, la gara sopra; il turno di un roster non pubblicato era già fuori da `/events/mine`
     nel primo test.
  4. **I piccoli**: nessuna approvazione su un evento annullato (4); una richiesta in attesa segue il FIR del suo turno quando lo staff lo sposta
     (5); `events.atcCoverage` filtra per permesso prima del tetto di cinquanta eventi (`MaxEvents`, letti fino a cinquecento) e conta le
     disponibilità sulle postazioni del lettore (6); il punto 8, la frase vuota delle postazioni, resta: l'ha chiesta dalberone, presa dai
     seguiti di E4d (#263), e la PR lo dice.
  5. **La condizione di Carmine sulla lettura 5**: la pagina pubblica del roster nomina a chi ha fatto il login il controllore e il suo rating,
     **mai il VID** (`ControllerName`, `ControllerErased`); a un visitatore niente.
  - **Unite poi le teste di E11b** `a0c8a4f` (con `main` a `e041bb04`, il Pkcs corretto, #265) e `33ed36f` (con E4d `279c8cd` e `main` a
    `3b8d7d79`, le ore in 24 di E10p): un conflitto in `HANDOFF-M4.md` e uno in `titlesAndEmptyLists.test.tsx` (la scheda «ATC» in sola lettura di
    E12 accanto alle «Domande» e «Iscrizioni» di E4d), le due parti tenute; gli orari delle pagine di E12 passano da `useMoment`. ⚠️ La
    rilettura di `notified_at` usava `IgnoreQueryFilters`, che `ArchitectureTests` vieta fuori dal motore: passa da `CrudSource.BackOffice`.
  - **Verificato, in locale** (16 ottobre 2026, sul merge di `33ed36f`): restore con l'audit (`--force --no-http-cache`) senza avvisi;
    `dotnet build -c Release` senza avvisi; unità **1294/1294**; **integrazione intera senza filtro, da sola, 619/619** (15,1 min); le classi
    del roster di E12 ed E11b 22/22 prima; `pnpm lint`, `typecheck`, `format:check`, `i18n:check` (864 chiavi) verdi; `pnpm test` da solo
    **788 in 110 file** (un primo giro con tutti i worker si era fermato per la memoria della macchina: rifatto con `--maxWorkers=4`);
    `gen:api` senza diff; lo smoke **181/181**; **`pnpm e2e:full`** sul banco 5146, `ivaohub_e2e_e12` tolto prima, dopo l'integrazione e
    dietro il lock di Mailpit: **65/65 al primo giro** (13,4 min); le regole di `core-guard` contro `3b8d7d79`: nessun file del maintainer, i file del nucleo della coda
    (i tre di E12 e i due di E4d) con le tre note nuove.
  - **Unita poi `main` a `4ad747ad`** (E4d #263 ed E11b #262 unite, il piano 1.34 #270, la `0.7.0`): sopra `33ed36f` porta solo la versione e i
    documenti del maintainer, merge pulito. **Verificato di nuovo**: restore con l'audit senza avvisi; build Release senza avvisi; unità
    **1294/1294**; **integrazione intera senza filtro, da sola, 619/619** (10,9 min; un primo giro era caduto subito con Docker Desktop spento,
    riacceso, e l'ho fatto partire quando la suite di un'altra sessione era finita); `pnpm lint`, `typecheck`, `format:check`, `i18n:check`
    verdi; `pnpm test` da solo **788 in 110 file**; `gen:api` senza diff; lo smoke **181/181**; `e2e:full` **non rifatto** (il coordinatore: il
    65/65 sul merge di `33ed36f` copre il codice, `main` ha portato solo la versione e i documenti); le regole di `core-guard` contro
    `4ad747ad`: nessun file del maintainer, i tre file del nucleo di E12 con la sua nota nuova.
- **Dopo la seconda lettura** (16 ottobre 2026; [i rilievi][r268b]: chiusi i punti 1–8 e le due condizioni di Carmine):
  1. **Togliere un turno mentre il job lo dice** (il punto 1): la `Delete` di `ShiftEndpoints` prende il lock dell'evento come la correzione,
     e `ShiftNotices.RemoveAsync` rilegge `notified_at` dopo il lock; il salvataggio e il commit nel hook, la mail dopo. Un test deterministico,
     `AShiftTakenAwayWhileTheJobTellsItStillTellsItsControllerItIsGone`: **cade senza la rilettura** (nessuna mail «tolto»), passa con.
  2. **I test** (piccolo 2): la gara della correzione chiama ora `NoteAsync` dentro il lock; gli avvisi del rating sul titolare scelto
     (`TheWarningsOnTheHolderChosenSayTheRatings`); un controllore cancellato sul roster pubblico (`AnErasedControllerOnThePublicRosterIsNamedByNobody`).
  3. **`RowsAsync`** legge di nuovo i dati degli avvisi una volta per evento (piccolo 3).
  - **Verificato, in locale** (16 ottobre 2026): build Release senza avvisi; unità **1294/1294**; le classi del roster di E12 ed E11b 25/25
    prima; **integrazione intera senza filtro, da sola, 622/622** (9,8 min); `pnpm lint`, `typecheck`, `format:check`, `i18n:check` verdi;
    `pnpm test` da solo **788 in 110 file**; `gen:api` senza diff; lo smoke **181/181**; `e2e:full` non rifatto (la correzione tocca un verbo
    del server e i test, nessuna pagina); le regole di `core-guard` contro `4ad747ad`: invariate.

[r268]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/268#issuecomment-6216426863
[r268b]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/268#issuecomment-6219778760
[a268]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/268#issuecomment-6216437241

### E13a — Dopo l'evento: le verifiche e le statistiche

Design §1.10, §4.5 (la proposta), §5.1, §10.2; note `dopo-l-evento-e-gli-award`, `il-roster-atc`. Branch `m4/e13a-after-checks`.
Dopo E12, E10a ed E10b.

1. **`evt_event_stats`** (migrazione, se E16 non l'ha già fatta nascere): i numeri del design §1.10, per sempre.
2. **`events-after`**, ogni ora, **a lotti** che finiscono dentro una richiesta, da `after_done_at` e `flown_checked_at`: per ogni
   prenotazione le sessioni del pilota fra partenza e arrivo (`flown_at`, il callsign non conta); **chi ha volato senza prenotare**
   (E10a), solo il numero; i turni con le sessioni (E10b, o il tracker ATC per VID) → presente o **no-show proposto**, con chi ha
   coperto la postazione; le statistiche; «ricalcola» per lo staff.
3. **La scheda «Statistiche»**; l'impostazione `attendanceMinimumMinutes`.

**Test**: integrazione con le fixture: un lotto che riprende al giro dopo; la sorgente che non risponde lascia le righe da
verificare; nessun VID di chi ha volato senza prenotare salvato; le statistiche ricalcolate uguali.
**Fatta quando**: dopo un evento di prova con le fixture, le cinque liste del design e le statistiche sono giuste.

**Com'è andata** (16 ottobre 2026; branch `m4/e13a-after-checks`, nata `--no-track` dalla testa di E17 `2aebf704`, in coda dopo la #271 di
E17 e la #277 di E10t, con le loro teste `92a7ff7` e `712bce8` unite; nota `2026-10-16-le-verifiche-dopo-l-evento`, **Proposta** per le
dieci letture, con le scelte 5 e 7 **decise** da Carmine sull'[issue #272](https://github.com/SkyMistery/Ivao-Italy-Hub/issues/272#issuecomment-6219761876)):

- **Una migrazione** (il piano diceva «se E16 non l'ha già fatta nascere», e `evt_event_stats` c'era intera): **`AddAfterTheEventColumns`**, due
  colonne: `evt_atc_shifts.covered_by_vid`, «chi ha coperto la postazione» accanto a un no-show proposto (design §4.5), che nessuna colonna
  teneva, e — dopo la revisione — `evt_event_stats.flown_unbooked_airports`, a quanti scali è arrivato il conto di chi ha volato senza
  prenotare (vuoto: «non contato»). Detta al coordinatore prima di scriverla (allora `AddShiftCoveredBy`, con la prima colonna sola); rifatta
  sopra lo snapshot di E17 dopo il merge della sua testa nuova, e di nuovo con la seconda colonna (`has-pending-model-changes` senza cambi). `after_done_at`, `flown_*` e le colonne dell'esito dei turni c'erano da E2, E6a ed E11b.
- **Scostamento: una fase del nucleo prima**, **E10t** (#277, `INetworkSessionSource`). La nota di E10a dava per scontato che E13a
  chiamasse `IIvaoApiClient.SearchSessionsAsync` con `IvaoSessionQuery`, ma `EventsArchitectureTests.TheModuleDoesNotNameTheNetwork` (E2)
  vieta al modulo ogni nome della rete e `CLAUDE.md` §3 vuole che passi dal nucleo: dalberone ha scelto il 16 ottobre una fase del nucleo
  con un nome neutro, come `IAtcBookingSource` di E15a. Il job è stato scritto contro la forma concordata e spostato sull'interfaccia
  dopo il merge del branch di E10t.
- **Il job `events-after`** (`After/EventsAfterJob.cs`, ogni ora ai 7 minuti, in UTC, che il trigger dice): un giro ha 60 unità (una
  domanda per VID 1, una per scalo 11); per evento le prenotazioni, poi i turni, poi — nessuna riga da verificare — chi ha volato senza
  prenotare a pezzi per scalo (dopo la revisione), poi le statistiche e `after_done_at`; ogni riga si salva appena verificata; una sorgente che non risponde non si
  richiede nel giro; dopo trenta giorni dalla fine l'evento si chiude con le righe da verificare, mai segnate (la scelta 7). Le regole
  pure in `After/AfterRules.cs`.
- **Le statistiche** in un posto solo (`After/EventStatistics.cs`), dal job e da «Ricalcola»: no-show = proposti più confermati; PIREP e
  segnali a 0 fino a E14a ed E14b; chi ha volato senza prenotare solo dalla verifica. ⚠️ **Le cifre in presenza contano le righe finché ce
  n'è una**, anche oltre la conservazione se il giro del mese non è passato; solo senza righe resta quello che ha scritto `events-retention`
  — la stessa regola che E17 legge nelle sue liste dopo la revisione della #271 (punto 1). La prima stesura guardava la data: corretta su
  richiesta del coordinatore, con un test.
- **Le letture del server**: `/api/events/stats`, una risorsa del motore in sola lettura (`Events.View`, `filter[eventId]`), con
  `checksDoneAt` letto dall'evento per la pagina; **un verbo scritto a mano**, «Ricalcola», `POST /api/events/events/{id}/stats`
  (`Events.Edit`, evento pubblicato, non annullato, finito). La lista dei turni del motore (`/api/events/atc/shifts`, che nessuna pagina
  leggeva) ha ora la sua forma di lista, `EventAtcShiftRowDto`, con il nominativo, il controllore e chi ha coperto (`MemberNames`);
  `EventBookingDto` ha in coda `flownAt` e `flownCheckedAt`.
- **La scheda «Statistiche»** (`screens/stats.tsx`), su un evento finito: i numeri in un form generato in sola lettura, le prenotazioni
  ancora da verificare calcolate dalla pagina, «Ricalcola» a chi scrive l'evento, e due liste generate — le prenotazioni con l'esito
  (`flown`, `notFlown`, `toCheck`, una parola della pagina) e i turni con l'esito e chi ha coperto. Le somme delle risposte e i posti restano
  nelle loro schede.
- **L'impostazione** `attendanceMinimumMinutes` (30; da 1 a 720), nella schermata generata.
- **I test**: integrazione `EventsAfterTests` (10 dopo la revisione, sulla sera di LIRF delle fixture del 1° gennaio 2001, con il job fatto girare a una data
  del 2001: le cinque liste e i numeri, ricalcolati uguali; un lotto che si ferma a 60 e riprende; la sorgente che non risponde; la
  chiusura dopo trenta giorni; nessun VID di chi ha volato senza prenotare nelle righe, nell'audit e nel log del giro; «Ricalcola» per chi
  scrive l'evento dopo la fine; le cifre in presenza dalle righe); unità `EventsAfterRulesTests` (7) e un caso in `EventsJobTriggersTests`
  (il fuso); vitest `stats.test.ts` (3); il giro `web/e2e/full/events-after.spec.ts` (slug `evt-test-e2e-e13a-…`). VID **761180–761183**;
  le persone della sera, 761020–761028, sono quelle della fixture di E10a.
- **Due test di fasi prima, cresciuti con la forma**: `attendanceMinimumMinutes` in `schemas.test.ts` (E2) e i test dei trigger di E4d;
  nel nucleo la riga `evt_atc_shifts.covered_by_vid` in `ErasureTests`.
- **I merge** (mai un rebase): la testa di E10t `712bce8` (con `main` a `4ad747a`: conflitti in questo file, in `HANDOFF-M4.md` e in
  `titlesAndEmptyLists.test.tsx`, le due parti tenute) e la testa di E17 `92a7ff7` (con E12 `1887c27` ed E10s `00b0609`: conflitti nei file
  di lingua e in `HANDOFF-M4.md`, dove il blocco di E10s era doppio e resta quello di E17). Dopo la revisione: E10t `e17dd8c` (con `main` a
  `b5d3fb9`, E12 unita), E17 `02ea4aa` (con E10s `9e40aff`; la migrazione rifatta sopra il suo snapshot, che resta l'ultimo degli eventi) ed
  E10t `2255412` (con `main` a `2938ae8`, E10s unita), conflitti solo in `HANDOFF-M4.md`: i blocchi doppi tenuti una volta. Dopo la seconda
  lettura (approvabile): `main` a `85d15a7` (E17 unita, #271, e i tour #275, #276, #279: niente negli eventi) e la testa di E10t `ee9772c`
  (con `main` a `eefb24a`), di nuovo solo `HANDOFF-M4.md`.
- **Dopo la revisione** ([i rilievi sulla #278](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/278#issuecomment-6222330742), [sì alle dieci letture di Carmine, con due condizioni](https://github.com/SkyMistery/Ivao-Italy-Hub/issues/272#issuecomment-6222349300); la nota ora **decisa**):
  1. **Il conto di chi ha volato senza prenotare va a pezzi, per scalo** (lettura 6): ogni giro conta quanti scali stanno nel resto del suo
     conto, al più due in un giro nuovo, e li salva con le statistiche; un giro non spende mai più di 60 unità. Prima uno solo passo per
     tutti gli scali poteva costare 220 unità a un evento di dieci. Provato con tre scali in due giri (44 e 22 unità). ⚠️ Un pilota contato
     in due giri diversi (fra due scali dell'evento) conta due volte, di proposito: i VID non restano fra un giro e l'altro, e con più di due
     scali il numero può essere più alto delle persone vere ([la seconda lettura](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/278#issuecomment-6224947393),
     approvabile; detto nella nota, lettura 3).
  2. **«Non contato» non è 0** (lettura 3): `flown_unbooked_airports` vuoto, `flownUnbooked` vuoto nella lettura e in «Ricalcola», e la
     scheda lo dice; il test della chiusura dopo trenta giorni ora lo legge vuoto.
  3. **La prima riga delle statistiche sotto il blocco della riga dell'evento**: senza, «Ricalcola» contro la chiusura rispondeva 500 (provato
     togliendo il blocco).
  4. **Senza archivio** (`atcData: none`) il job non lo chiede, non spende unità e non scrive «l'archivio non ha risposto».
  5–7. Nella nota: la lista dei turni con `EventAtcShiftRowDto`, lo slot senza orario di partenza, gli eventi vecchi al primo avvio.
- **Verificato, in locale, prima della revisione** (16 ottobre 2026, dopo il merge di `92a7ff7`): `dotnet restore --force --no-http-cache` senza avvisi; `dotnet build -c Release` senza avvisi; `dotnet ef migrations has-pending-model-changes` senza cambi; unità **1318/1318**; **integrazione intera senza filtro 645/645** (10,6 min, da sola); `pnpm lint`, `typecheck`, `format:check`, `i18n:check` verdi; `pnpm test` **792 in 112 file** (da solo); `gen:api` senza diff; lo smoke `pnpm exec playwright test --workers=2` **181/181**; **`pnpm e2e:full`** sul banco `http://127.0.0.1:5149`, `ivaohub_e2e_e13a` tolto prima, dietro il lock di Mailpit: **67/67 al primo giro** (14,5 min); `core-guard.sh` con Git Bash dal merge-base con `main` (`4ad747a`): passa, nessun file del maintainer, le note nuove della coda per i file del nucleo (di E13a solo `ErasureTests.cs`).
- **Verificato, in locale, dopo la revisione** (16 ottobre 2026, dopo il merge di E10t `2255412`): `dotnet restore --force --no-http-cache`
  senza avvisi; `dotnet build -c Release` senza avvisi; `has-pending-model-changes` senza cambi; unità **1327/1327**; `EventsAfterTests`
  **10/10**; **integrazione intera senza filtro 647/647** (9,8 min, da sola); `pnpm lint`, `typecheck`, `format:check`, `i18n:check` verdi;
  `pnpm test` **793 in 112 file** (da solo); `gen:api` senza diff; lo smoke **181/181**; **`pnpm e2e:full`** sul banco
  `http://127.0.0.1:5149`, `ivaohub_e2e_e13a` tolto prima, dietro il lock di Mailpit: **67/67 al primo giro** (14,6 min); `core-guard.sh` con
  Git Bash dal merge-base con `main` (`2938ae8`): passa (di E13a nel nucleo solo `ErasureTests.cs`).
- **Verificato, in locale, dopo `main` a `85d15a7` ed E10t `ee9772c`** (17 ottobre 2026): `dotnet build -c Release` senza avvisi;
  `has-pending-model-changes` senza cambi; unità **1331/1331**; **integrazione intera senza filtro 650/650** (15,2 min, da sola); `pnpm test`
  **793 in 112 file** (`--maxWorkers=2`, la memoria era poca); lo smoke: **180/181 al primo giro** — cadde
  `training-public.spec.ts:232`, della formazione, che E13a non tocca: rifatto da solo con `--repeat-each=3` **3/3**, poi lo smoke intero
  **181/181**; `core-guard.sh` dal merge-base `85d15a7`: passa. e2e:full non rifatto: i due merge non toccano il browser né gli eventi.
- **Con E10t unita su `main`** (`0ce4802`, con la prova dei collegamenti del master, #281): un ultimo merge di `main`, pulito in locale (GitHub
  lo dava in conflitto per la storia incrociata); `git diff origin/main...HEAD` ora è solo di E13a (fuori dal modulo `ErasureTests.cs` e
  `schema.d.ts`); `gen:api` senza diff; nessun cambio pendente del modello; unità **1331/1331**; **integrazione intera 656/656** (14,5 min,
  da sola); `lint`, `typecheck`, `format:check`, `i18n:check` verdi; `pnpm test` **795 in 113 file** (`--maxWorkers=2`); smoke **183/183**.
- **Non verificato**: la CI (la dice la PR); un evento vero sulla rete e i tempi veri del tracker (i pesi del lotto sono stime dalla
  misura di E10a); una sera con l'archivio di vIPI (IT è a `none` finché Carmine non lo accende, #259: chi ha coperto resta vuoto); la
  pagina a 375 px (letta con la spec, non guardata).

### E13b — No-show, registri, limiti, `events.staffQueue`

Design §3.7, §4.5, §7.2 (`/staff/events/controllers`), §7.3; note `il-roster-atc`, `gli-slot-e-le-prenotazioni`. Branch
`m4/e13b-registers`. Nessuna migrazione (le colonne ci sono da E6a ed E11b).

1. **I no-show**: lo staff conferma o giustifica (`EventAtc.Edit`, mai sul proprio turno); **toglie un no-show a mano**, anche dopo,
   con una nota (`Excused`, l'audit tiene chi e quando).
2. **Il registro dei controllori** (`/staff/events/controllers`, e il proprio in `/events/mine`) con la penalità del design §4.5.
3. **Il registro dei piloti**: le prenotazioni non volate, «togli» dello staff con una nota; **i limiti** di chi supera
   `unflownThreshold` nei verbi di E6a e di E7, sotto lo stesso blocco, con i limiti dell'evento se li ha; il rifiuto dice perché e
   fino a quando.
4. **Le impostazioni**: `noShowWeight`, `unflownThreshold`, `restrictedWindowHours`, `restrictedMaxPerWindow`,
   `restrictedMaxPerEvent`.
5. **Il blocco `events.staffQueue`** nelle due metà (no-show da confermare, cessioni da decidere; i PIREP entrano in E14a), i
   conteggi più uno.

**Test**: unit: la penalità (0,08 e 0,25); integrazione: nessuno conferma il proprio no-show, superadmin compreso; un no-show tolto
resta tolto e il registro lo mostra; il pilota oltre la soglia non supera i limiti per fascia e per evento; una voce tolta non conta.
**Fatta quando**: sul banco un no-show proposto si conferma, si toglie, e il registro lo racconta.

**Com'è andata** (16–17 ottobre 2026; branch `m4/e13b-registers`, PR #283, nata `--no-track` dalla testa di E13a `8dd3092f`, in coda dopo
la #278 di E13a, con le sue teste `f5333cf`, `c0bc1bd` ed `e073bff` unite, poi `main` a `9a78b2c`; nota `2026-10-16-i-no-show-i-registri-e-i-limiti`, **decisa**: le tre scelte (A) da Carmine
sull'[issue #280](https://github.com/SkyMistery/Ivao-Italy-Hub/issues/280#issuecomment-6224645259), e sulla #283 la lettura 1 cambiata e le
2–11 accettate, con le 4 e 5 ristrette ([la revisione](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/283#issuecomment-6230728736),
[le letture](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/283#issuecomment-6230891820))):

- **Nessuna migrazione**, come il piano diceva: gli esiti dei turni (`attendance_*`) ci sono da E11b, `unflown_excused_*` da E6a, e i tre
  limiti dell'evento (`restricted_*`) **dallo scheletro** (`Initial`, E2), che nessun form scriveva ancora.
- **Le decisioni sui turni** (`Registers/RegisterDecisions.cs`, `POST /api/events/atc/shifts/{id}/attendance`): su un evento finito e non
  annullato, `Unknown` e `NoShowProposed` → `Attended`, `NoShow` o `Excused`; `NoShow` → solo `Excused` («togli il no-show», anche dopo);
  `Attended` ed `Excused` definitivi; la nota obbligatoria per giustificare. `EventAtc.Edit` all'unico handler sul turno, quindi mai sul
  proprio, il superadmin compreso, e lo staff di un FIR sul suo FIR: `DeniedToStakeholder` c'era da E2, nessun `if` del modulo. Sotto il
  blocco della riga dell'evento; un cambio insieme è un 409.
- **Scostamento dalla prima stesura della nota (lettura 1)**: il verbo doveva riscrivere le statistiche nello stesso salvataggio; il test
  d'integrazione ha mostrato che il guardiano lo rifiuta all'AOD, che non scrive l'area `Events`. Le statistiche restano a «Ricalcola» di
  E13a, come diceva la sua consegna; la nota e la domanda sono corrette (detto al coordinatore).
- **La penalità** (`RosterData.PenaltiesAsync`) legge i no-show **confermati** degli altri eventi con `noShowWeight`, e i conti vengono da
  una funzione sola, `ControllerRegister.CountsAsync`, la stessa del registro.
- **I registri**: tre letture scritte a mano (`Registers/RegisterEndpoints.cs`) — dei controllori (`EventAtc.View`), dei piloti
  (`EventBookings.View`), il registro del membro (`/api/events/mine/record`) —, con i dettagli nelle liste del motore: i turni filtrati per
  controllore (`filter[controllerVid]`, nuovo), le prenotazioni per pilota (`filter[bookerVid]`, nuovo). Le righe delle due liste portano ora
  il titolo dell'evento, la nota e se il lettore può decidere (`Decidable`, `Excusable`), in coda ai DTO.
- **«Togli» di una prenotazione non volata** (`POST /api/events/bookings/{id}/excuse`): verificata, non volata, una volta, con la nota.
  **`EventBookings.Edit` è diventato `DeniedToStakeholder`** (la scelta (A) della lettura 6, decisa da Carmine sulla #280).
- **I limiti** (`Registers/BookingLimits.cs`, puri; `PilotRegister.LimitsAsync`) nei tre verbi di `PilotBookings`, sotto il blocco del pilota
  dopo la compatibilità: fasce fisse dall'inizio dell'evento sull'orario dello slot allo scalo dell'evento, con le prenotazioni della stessa
  richiesta (tratte di una rotazione, partenza collegata); i limiti dell'evento uno a uno sopra le impostazioni. Il rifiuto ha due chiavi su
  `slotId`; numeri e «fino a quando» li legge la pagina dal registro del membro (`LimitsNotice`), perché `Refusals` porta solo chiavi.
- **Il blocco `events.staffQueue`** (`Registers/StaffQueueProvider.cs`, `blocks/staffQueue.tsx`): per evento, no-show da confermare, turni
  `Unknown` di un evento chiuso, cessioni da decidere, ognuno solo dove l'unico handler dà `EventAtc.Edit` al lettore. I conteggi dei blocchi
  più uno (`uiKit.test.ts` 46, `DataBlockEndToEndTests` 21).
- **Le pagine**: `/staff/events/controllers[/$vid]`, `/staff/events/pilots[/$vid]` (`screens/registers.tsx`, voci di menu nuove), la sezione
  «Esiti» nell'ATC di un evento finito, «Il tuo registro» in `/events/mine` (`screens/myRecord.tsx`), l'avviso dei limiti nei dialog di
  prenotazione (`screens/limits.ts`); le cinque impostazioni nel form generato e i tre limiti nel form dell'evento.
- **Test di fasi prima cresciuti con la forma**: `EventsSettingsTests` (E2: tre permessi negati all'interessato), `EventsAtcTests` (E11a: il
  capo di un FIR ha anche il registro dei controllori nel menu), `schemas.test.ts` (E2), `eventForm.test.ts` (E3a),
  `titlesAndEmptyLists.test.tsx` (E4c: la risposta del registro del membro); nel nucleo i due conteggi dei blocchi.
- **I test**: integrazione `EventsRegistersTests` (4: nessuno decide il proprio turno, superadmin compreso, e la coda conta solo quelli degli
  altri; un no-show confermato, poi tolto con la nota, resta tolto, il registro e il registro del controllore lo dicono, l'audit tiene chi;
  il pilota oltre la soglia non supera i limiti per fascia e per evento, l'evento con i suoi limiti ne prende due in una fascia, «fino a
  quando»; una voce tolta non conta e nessuno toglie la propria); unità `EventsRegistersTests` (7: la penalità 0,08 e 0,25 e il peso, le
  transizioni, le fasce, i limiti dell'evento, «fino a quando», le cinque impostazioni); il giro `full/events-registers.spec.ts` (le due
  pagine dei registri, le impostazioni salvate e rilette, il limite di un evento dal suo form). VID **761200–761206**.
- **Il «fatta quando» sul banco della fase** (5150, `ivaohub_e2e_e13b`, rifatto con `E2E_SKIP_PUBLISH=1` e Mailpit spento): un evento finito
  con il roster, e un turno del pilota del banco `NoShowProposed` scritto in SQL (`bench-e13b.ps1` nella scratchpad della sessione: il banco
  non lancia `events-after`). Il coordinatore degli eventi, nel browser, lo ha confermato dalla sezione «Esiti» dell'ATC dell'evento; il
  registro dei controllori ha detto 1 no-show e penalità 0,33; «Togli il no-show» senza nota è stato rifiutato sul campo, con la nota è
  diventato «Giustificato», senza più un'azione, con il registro a 0 no-show e penalità 0; il pilota ha letto in `/events/mine` il turno
  giustificato con la nota. **Guardare ha trovato due difetti** che i giri non vedevano, corretti: la pagina di una persona chiedeva 200 righe
  (lo schema delle liste ne ammette 100: l'errore del router), e i conti di una persona stavano solo nel `title` dell'intestazione — ora sono
  a vista, scritti come etichetta e numero («1 giustificati» non si legge più). Il giro ora apre le due pagine di una persona.
- **Verificato, in locale** (16–17 ottobre 2026, dopo il merge di `f5333cf`): `dotnet restore --force --no-http-cache` senza avvisi; `dotnet
  build -c Release` senza avvisi; `has-pending-model-changes` senza cambi; unità **1334/1334**; **integrazione intera senza filtro, da sola,
  651/651** (16,1 min); `pnpm lint`, `typecheck`, `format:check`, `i18n:check` verdi; `pnpm test` **796 in 113 file** (da solo, con
  `--maxWorkers=4`: un giro a pieni worker è caduto per memoria, nessun test rosso); `gen:api` senza diff; lo smoke `--workers=2` **181/181**;
  `e2e:full` sul banco 5150, `ivaohub_e2e_e13b` tolto prima, dietro il lock di Mailpit: **69/69 al primo giro** (14,9 min; due giri prima avevano 68/69, rossa solo la spec nuova per due asserzioni sue — la descrizione sotto il breadcrumb, due `h1` nella pagina —, corrette e la spec da sola 6/6 con `--repeat-each 3`); `core-guard.sh` con Git Bash dal
  merge-base con `main` (`2938ae8`): passa, nessun file del maintainer. **Dopo il merge della testa di E13a `c0bc1bd`** (con `main` a
  `85d15a7` ed E10t `ee9772c`; nessun conflitto, niente del modulo): build senza avvisi, unità **1338/1338**, integrazione intera da sola
  **654/654** (16,4 min), `gen:api` senza diff, `core-guard.sh` dal merge-base `85d15a7`: passa. **Dopo il merge della testa `e073bff`**
  (con `main` a `0ce4802`: E10t e la #281; nessun conflitto, niente del modulo): build senza avvisi, `has-pending-model-changes` senza cambi,
  unità **1338/1338**, integrazione intera da sola **660/660** (10 min), `pnpm test` con `--maxWorkers=2` **798 in 114 file**, `gen:api`
  senza diff, lo smoke **183/183**, `core-guard.sh` dal merge-base `0ce4802`: passa (di E13b solo i due conteggi dei blocchi).
- **Non verificato**: la CI; un no-show proposto da un giro vero di `events-after` sul banco (il banco non lancia un job); i limiti e il
  registro dei piloti guardati nel browser (provati da `EventsRegistersTests`); la penalità scritta «0.33» da `col.number` del nucleo, che non
  usa la virgola italiana (non toccato).

**Dopo la revisione della #283** ([i rilievi](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/283#issuecomment-6230728736),
[le risposte di Carmine](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/283#issuecomment-6230891820), 17 ottobre 2026; `main` a `9a78b2c`
unito, con la #278 di E13a, e poi la testa della fase del nucleo **E10u** `a2631e6`, la #288; la PR ora è in coda dopo la #288):

- **La lettura 1 cambiata da Carmine**: nessun esito è definitivo. `RegisterDecisions.Allowed` lascia passare uno dei tre esiti dello staff
  in un altro, mai in sé stesso; `RegisterDecisions.Decidable` è l'evento finito e non annullato, e `Decidable` delle righe è quello più
  l'unico handler. La pagina dice «Decidi», «Togli il no-show» o «Cambia», e offre gli altri due esiti. Il nuovo test
  `ADecidedOutcomeChangesLaterAndADecisionWithoutANoteKeepsTheOne`, con i quattro passi nell'audit.
- **Il punto 1, la risposta (b)**: i due registri solo a chi tiene il permesso senza uno scope di risorsa. Il nucleo non sapeva dirlo, e il
  menu del back office mostra una voce a chi tiene il permesso da qualche parte: **dalberone ha scelto (17 ottobre) una fase del nucleo a sé,
  E10u** (`PermissionSet.HasUnscoped`, `ICurrentUser.HasUnscoped`, `NavItemDescriptor.Unscoped`), per la regola 6. Qui le due letture
  rispondono 403 a chi lo tiene solo su righe o eventi, e le due voci di menu portano `Unscoped`. Il test
  `AGrantOnOneEventOpensNeitherRegisterNorTheirMenuEntries` (VID **761207**).
- **Il punto 2**: «togli» sotto un `FOR UPDATE` sulla prenotazione, in `READ COMMITTED`; una prenotazione di un pilota cancellato (VID
  negativo) non si trova. Il test `TwoTakeOutsAtOnceTakeItOutOnceAndAnErasedPilotsBookingIsNotFound`.
- **Il punto 3**: il commento e la lettura 1 dicono che il job non prende il blocco dell'evento per i turni, e che cosa succede quando una
  decisione e il job si incontrano (la `row_version`).
- **Il punto 4**: `events.staffQueue` non legge niente per chi non tiene `EventAtc.Edit` da nessuna parte, esclude le righe del lettore nella
  query, legge le più recenti e le mostra dalla più recente (la lettura 11).
- **Il punto 5**: una riga nell'HANDOFF. **Il punto 6**: una decisione senza nota tiene quella di prima.
- **La nota** è **decisa**, con i link.
- **Verificato, in locale** (17 ottobre 2026, con `main` a `9a78b2c` ed E10u `a2631e6` uniti): build Release senza avvisi,
  `has-pending-model-changes` senza cambi; unità **1348/1348**; **integrazione intera da sola 664/664** (16,2 min; `EventsRegistersTests` 7/7);
  `pnpm lint`, `typecheck`, `format:check`, `i18n:check` verdi; `pnpm test --maxWorkers=2` **798 in 114 file**; `gen:api` senza diff; lo smoke
  **183/183**; `e2e:full` sul banco 5150, `ivaohub_e2e_e13b` tolto prima, dietro il lock di Mailpit, **69/69 al primo giro** (14,6 min);
  `core-guard.sh` dal merge-base `9a78b2c`: passa, nessun file del maintainer (i file del nucleo sono quelli di E10u e i due conteggi).
- **Dopo il merge della testa nuova di E10u `59d544e`** (con `main` a `8bf63ea`: le #285 e #286; conflitto solo nell'HANDOFF, il blocco di
  E13b in cima): `dotnet restore --force --no-http-cache` senza avvisi, build Release senza avvisi, `has-pending-model-changes` senza cambi,
  unità **1348/1348**, integrazione intera da sola **664/664** (12,5 min), `pnpm lint`, `typecheck`, `format:check`, `i18n:check` verdi,
  `pnpm test --maxWorkers=2` **803 in 115 file**, `gen:api` senza diff, lo smoke **184/184**, `core-guard.sh` dal merge-base `8bf63ea`: passa.

### E14a — Il PIREP di supporto

Design §1.8, §5.2, §5.3; nota `dopo-l-evento-e-gli-award`. Branch `m4/e14a-support-reports`. Dopo E13b ed E10e.

1. **`evt_reports`** e **`evt_report_items`** (migrazione): univoco `(event_id, vid, kind)`; `ISubmittedByMembers`, stakeholder il
   membro, area `EventReports`.
2. **L'invio** da `/events/mine` entro `reportDays`: pilota con i voli, ATC con i turni; uno per tipo per evento; correggibile finché
   non è deciso. L'impostazione `reportDays`.
3. **La verifica** a ogni invio: per ogni voce la sessione, i minuti, la distanza (E10e); `Valid`, `Partial`, `Invalid`,
   `Unavailable`.
4. **La validazione** (`EventReports.Edit`, mai il proprio): accetta o rifiuta con una nota, `reportDecided`; la scheda dello staff
   con la verifica di ogni voce; i PIREP da validare in `events.staffQueue`.

**Test**: integrazione: nessuno valida il proprio (superadmin compreso); l'MD valida e non tocca il resto; la verifica con le
fixture, e `Unavailable` a sorgente spenta; oltre `reportDays` rifiutato.
**Fatta quando**: sul banco un PIREP pilota verificato viene accettato da chi ha il permesso.

**Com'è andata** (17 ottobre 2026; branch `m4/e14a-support-reports`, nata `--no-track` dalla testa di E13b `4226b983`, in coda dopo la #283
di E13b, con la sua testa `ecc5a35b` unita — E10u `a2631e6` e `main` a `9a78b2c`; nota `2026-10-17-il-pirep-di-supporto`, **Proposta** per
le quattordici letture, che Carmine decide dopo la revisione; le tre scelte **decise**, (A), da Carmine sull'[issue
#287](https://github.com/SkyMistery/Ivao-Italy-Hub/issues/287#issuecomment-6234209832), con [un limite sulla
prima](https://github.com/SkyMistery/Ivao-Italy-Hub/issues/287#issuecomment-6234287053) — dopo un award assegnato dal suo segnale la decisione
di un PIREP non cambia più: il rifiuto lo scrive E14b):

- **Una migrazione**, `AddSupportReports`, dopo `AddAfterTheEventColumns` di E13a (E13b non ne ha): `evt_reports` (univoco `(event_id, vid,
  kind)`, indici su `vid` e `state`) ed `evt_report_items` (la chiave verso il PIREP, `on delete cascade`; indice su `vid`). Le colonne del
  design, più `checked_at` del PIREP e, della voce, l'evento, **il VID del membro** e l'ordine (letture 1 e 2).
- **Le entità** (`EventReport.cs`): il PIREP e la voce sono `ISubmittedByMembers`, `IHasStakeholder`, `IEventChild`, area `EventReports`,
  con lo scope dell'evento. **`[WithdrawnByStakeholder]` solo sulla voce**: il PIREP porta la decisione dello staff (la regola di Carmine sulla
  #232), la voce no, e la correzione ne sostituisce le voci. `[ErasedWith(nameof(Vid))]` su `DecisionNote`, sul callsign e sulla sessione
  della voce.
- **Le regole pure** (`Reports/ReportRules.cs`), **la verifica** (`Reports/ReportCheck.cs`: un volo con `INetworkSessionSource` per VID fra i
  suoi due scali nel suo giorno dentro la finestra dei voli di E13a, la distanza con `GreatCircle` sulle coordinate di `IAirportDirectory`; un
  turno come `events-after`, l'archivio poi il tracker, con `attendanceMinimumMinutes`), **l'invio** (`Reports/MemberReports.cs`, la verifica
  **prima** del blocco, poi `SELECT … FOR UPDATE` sulla riga del PIREP, la correzione rifiutata se nel frattempo è deciso, due primi invii
  insieme che si incontrano sull'indice univoco) e **la decisione** (`Reports/ReportDecisions.cs`: `EventReports.Edit` chiesto all'unico
  handler **prima** di scrivere, sotto lo stesso blocco, la nota per rifiutare, la mail `reportDecided` dopo il commit).
- **Gli endpoint** (`Reports/ReportEndpoints.cs`): la risorsa del motore in sola lettura `/api/events/reports` (`EventReports.View`, i nomi con
  `MemberNames`, le voci e `Decidable` per pagina), `GET /api/events/mine/reports` (i PIREP del membro e gli eventi aperti),
  `PUT /api/events/mine/reports/{eventId}/{kind}` e `POST /api/events/reports/{id}/decision`.
- **Il resto del modulo che cresce**: `reportDays` (14, da 1 a 60) nelle impostazioni e nel form generato; `events.staffQueue` con un numero in
  più, `Reports`, e il suo collegamento alla scheda; `EventStatistics` conta `reports_submitted` e `reports_accepted`; `EventsPersonalData`
  tiene i PIREP con lo pseudonimo, senza la nota, i nominativi e le sessioni, e l'anteprima ha una riga in più; **un evento con un PIREP non
  si elimina** (`eventHasReports`, lettura 13 — trovata scrivendo il giro e2e: senza, l'eliminazione lasciava i PIREP senza evento).
- **Le pagine**: in `/events/mine` la sezione «PIREP di supporto» (`screens/myReports.tsx`: gli eventi aperti con «Manda il PIREP pilota» e
  «Manda il PIREP ATC», i PIREP con la verifica di ogni voce e «Correggi» finché si può, in form generati); la scheda «PIREP di supporto» di un
  evento finito (`screens/reports.tsx`, lista generata con una riga per voce scritta dalla pagina, `screens/reportWords.ts`, e «Decidi»);
  la riga dei PIREP nel blocco della coda.
- **Scostamenti e trappole**:
  - `ReportDecision.State` non è nullable: con `ReportState?` il generatore di OpenAPI marcava **l'enum stesso** nullable, e ogni DTO che lo
    usa aveva `state: … | null`. Uno stato mancante arriva come `Submitted` ed è rifiutato.
  - Le chiavi delle parole della mail sono foglie (`…reportDecided.kinds.Pilot`): una chiave che è un oggetto, composta a runtime, fa cadere
    `ArchitectureTests.AModuleKeyIsAskedWithItsNamespaceOnTheServer`.
  - ⚠️ Le parole dei moduli che il server legge sono la copia della radice (`locales/`): dopo averle cambiate, `pnpm i18n:sync`, o il test dei
    modelli delle mail non le trova.
  - ⚠️ **Il giro e2e non usa il prefisso `evt-test-e2e`**: `events-staff.spec.ts` (E3a) elimina ogni evento con quel prefisso, e un evento con un
    PIREP non si elimina; il primo `e2e:full` è caduto così (67/70, tre test di `events-staff`). Lo slug è `evt-e2e-e14a-…`.
- **Test di fasi prima cresciuti con la forma**: `schemas.test.ts` (E2, `reportDays`), `titlesAndEmptyLists.test.tsx` (E4c, la risposta dei
  PIREP del membro), `EventsTestRows` (i PIREP e le voci di un evento di prova), `EventsErasureTests` (E8b) ed `EventsRegistrationsTests` (E16), con la riga
  dei PIREP nell'anteprima della cancellazione, e nel nucleo le tre colonne di persona in `ErasureTests`.
- **I test**: integrazione `EventsReportsTests` (7; VID **761230–761236**, slug `evt-test-e14a-…`; la sera di Fiumicino delle fixture spostata a
  due giorni fa, il pilota come 761023 e il controllore come 761024): il «fatta quando», nessuno valida il proprio (superadmin compreso), chi
  valida non tocca altro, la verifica sulle fixture e `Unavailable` a sorgente spenta, oltre `reportDays` rifiutato, la correzione che aspetta
  la decisione sul blocco (**cade senza il blocco**: provato togliendolo, la correzione passava e sostituiva le voci), la cancellazione dei dati di
  un membro (il PIREP con lo pseudonimo, senza nota, nominativi e sessioni, anche nell'audit di una voce tolta da una correzione); unità `EventsReportsTests`
  (8); vitest `reportWords.test.ts` (5); il giro `full/events-reports.spec.ts` (slug `evt-e2e-e14a-…`).
- **Il «fatta quando» sul banco** (5151, `ivaohub_e2e_e14a`): il giro `full/events-reports.spec.ts` — il pilota del banco manda il suo volo di una
  sera di due giorni fa da `/events/mine`, la verifica lo guarda (`Invalid`: il client delle fixture non ha sessioni del pilota del banco) e il
  web master, che ha `EventReports.Edit`, lo accetta dalla scheda; il pilota lo legge accettato, senza «Correggi». Un PIREP **trovato**
  (`Valid`, con la sessione, i minuti e la distanza) lo prova `EventsReportsTests` con le fixture spostate nel tempo.
- **Verificato, in locale** (17 ottobre 2026, sulla testa di E13b `4226b983`): `dotnet build -c Release` senza avvisi; `gen:api` senza diff;
  unità **1346/1346**; **integrazione intera senza filtro, da sola, 666 test**: 664 al primo giro, rossi i due elenchi dell'anteprima della
  cancellazione di E8b ed E16 (la riga nuova), cresciuti con la forma; dopo, con il rifiuto `eventHasReports` e il test della cancellazione
  dei PIREP, le classi toccate da sole **18/18** (`EventsReportsTests` 7,
  `EventsErasureTests`, `EventsRegistrationsTests`); `pnpm lint`, `typecheck`, `format:check`, `i18n:check` verdi; `pnpm test` con
  `--maxWorkers=2` **803 in 115 file**; lo smoke `--workers=2` **183/183**; **`pnpm e2e:full`** sul banco `http://127.0.0.1:5151`,
  `ivaohub_e2e_e14a` tolto prima, dietro il lock di Mailpit: **67/70 al primo giro** (la trappola del prefisso, sopra), corretto lo slug e
  rifatto da capo **70/70** (13,5 min); `core-guard.sh` con Git Bash dal merge-base con `main` (`e073bff`): passa, nessun file del
  maintainer, i file del nucleo con le note nuove della coda (di E14a solo `ErasureTests.cs`).
- **Dopo il merge della testa di E13b `ecc5a35b`** (la #283 dopo la revisione, con E10u `a2631e6` e `main` a `9a78b2c`; conflitti in
  `HANDOFF-M4.md` e in `StaffQueueProvider.cs`: i PIREP stanno nella forma nuova della coda — letti solo da chi tiene `EventReports.Edit` da
  qualche parte, i propri fuori dalla query, i più recenti prima): build Release senza avvisi; `has-pending-model-changes` senza cambi, con
  `AddSupportReports` ultima; `gen:api` senza diff; unità **1356/1356**; **integrazione intera senza filtro, da sola, 671/671** (10,7 min);
  `pnpm lint`, `typecheck`, `format:check`, `i18n:check` verdi; `pnpm test` con `--maxWorkers=2` **803 in 115 file**; lo smoke **183/183**;
  `e2e:full` sul banco 5151, `ivaohub_e2e_e14a` tolto prima, dietro il lock di Mailpit: **70/70 al primo giro** (14,6 min); `core-guard.sh`
  dal merge-base `9a78b2c`: passa. PR #289.
- **Dopo il merge della testa di E13b `0c8d5313`** (con E10u `59d544e` e `main` a `8bf63ea`: la #285 e la #286, le lingue del browser che
  seguono la release; conflitto solo in `HANDOFF-M4.md`, niente delle pagine degli eventi): `dotnet restore --force --no-http-cache` senza
  avvisi; build Release senza avvisi; `has-pending-model-changes` senza cambi; `gen:api` senza diff; unità **1356/1356**; **integrazione intera
  senza filtro, da sola, 671/671** (13,4 min); `pnpm lint`, `typecheck`, `format:check`, `i18n:check` verdi; `pnpm test` con
  `--maxWorkers=2` **808 in 116 file**; lo smoke **184/184**; `e2e:full` non rifatto (il merge non tocca le pagine degli eventi: il 70/70 di
  prima vale); `core-guard.sh` dal merge-base `8bf63ea`: passa.
- **Dopo la revisione** ([i rilievi sulla #289](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/289#issuecomment-6246754957), approvabile
  dopo il punto 1; chiusi tutti e cinque):
  1. **La decisione su quello che chi valida ha visto**: `ReportDecision` porta `Seen` (lo stato) e `UpdatedAt` della riga della lista
     (`EventReportRowDto.UpdatedAt`, nuovo); sotto il blocco, se il PIREP è cambiato — un'altra decisione, una correzione del membro —, 409
     `reportChanged`. Prima `reportChanged` non si raggiungeva (nessuna `row_version`, il `catch` tolto). Il test
     `ADecisionOnAReportThatMovedSinceItWasReadIsAConflict` (due validatori; una correzione dopo la lettura) **cade senza il controllo** (204
     invece di 409), provato togliendolo.
  2. **Gli istanti senza zona** di una voce si leggono in UTC con `MemberSeats.Utc`, mai con l'ora del server; un test d'unità.
  3. **Il verbo chiede l'evento finito**, come `Decidable` (`reportNotOver`).
  4. **L'abbinamento delle sessioni in due passate** su tutto il PIREP (`ReportRules.Flown`): prima il callsign esatto, poi il resto; il test
     d'unità sullo scenario del revisore.
  5. **I test mancanti**: due primi invii nello stesso istante (`TwoFirstSendsInTheSameInstantMakeOneReport`: la richiesta aspetta il blocco
     della riga che l'altro scrive e ne diventa la correzione; ⚠️ il ripiego sull'indice univoco copre l'istante fra la lettura e l'inserimento,
     che un test non raggiunge senza un aggancio nel codice) e un membro rifiutato 403 sulla lista (`AMemberIsRefusedTheList…`).
- **Le letture decise da Carmine** ([1–11 e 14 accettate](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/289#issuecomment-6246961501); [12 e 13 cambiate](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/289#issuecomment-6246930196)):
  - **12**: alla cancellazione dei dati di una persona il nominativo di una voce **ATC** resta (nomina una postazione); quello di un volo si
    svuota (`EventsPersonalData.EraseReportsAsync`); il test della cancellazione lo dice.
  - **13**: **un evento non si elimina più dopo mezz'ora dal suo inizio, o quando ha un PIREP**, quale venga prima (`eventStarted`,
    `EventSaving.StartedTooLongAgo`); si annulla sempre. Test: il confine dei trenta minuti (unità, al tick), un evento iniziato da 29 minuti
    eliminato, uno da 31 rifiutato, uno di venti minuti finito con un PIREP rifiutato (`AnEventIsKeptOnceItStartedHalfAnHourAgoOrOnceItHasAReport`).
    ⚠️ **Cresciuti con la forma**: le pulizie dei giri e2e che eliminano eventi — E3a (`events-staff`, che elimina tutto `evt-test-e2e`), E4
    (`events-public`), E8b (`events-round`), E13a (`events-after`) e E14a — saltano un evento rifiutato con `eventStarted` o `eventHasReports`, e
    nessun altro 400: il primo `e2e:full` dopo la regola è caduto 65/70 su quelle pulizie. Il giro di E13a ha anche il prefisso suo,
    `evt-e2e-e13a`, come quello di E14a.
- **Verificato dopo la revisione** (18 ottobre 2026, con `main` a `e7b1331` unito — la #288 e la #283 unite, nessun file portato: l'albero era
  già nel branch; il diff contro `main` è solo di E14a): build Release senza avvisi; `has-pending-model-changes` senza cambi; `gen:api` senza
  diff; unità **1358/1358**; **integrazione intera senza filtro, da sola, 675/675** (20,5 min; due giri prima si erano fermati a metà senza
  un rosso né un riepilogo — Docker Desktop riavviato —, il terzo è arrivato in fondo); `pnpm lint`, `typecheck`, `format:check`,
  `i18n:check` verdi; `pnpm test` con `--maxWorkers=2` **808 in 116 file**; lo smoke **184/184**; `e2e:full` sul banco 5151,
  `ivaohub_e2e_e14a` tolto prima, dietro il lock di Mailpit: **65/70** al primo giro (le pulizie sopra), corrette e rifatto da capo
  **70/70** (13,6 min); `core-guard.sh` dal merge-base `e7b1331`: passa, del nucleo solo `ErasureTests.cs` con la nota.
- **Dopo il merge di `main` a `01fdbed`** (approvabile alla [seconda lettura](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/289#issuecomment-6248390775);
  `main` con la #290, il piè di pagina, e la #291, E10v — `NetworkSession` con gli scali, che E14a non legge; conflitto solo in `HANDOFF-M4.md`,
  i due blocchi tenuti; delle pagine degli eventi niente, di loro solo `titlesAndEmptyLists.test.tsx`): il diff contro `main` è solo di E14a;
  `dotnet restore --force --no-http-cache` senza avvisi; build Release senza avvisi; `has-pending-model-changes` senza cambi; `gen:api`
  senza diff; unità **1370/1370**; **integrazione intera senza filtro, da sola, 676/676** (16,2 min); `pnpm lint`, `typecheck`,
  `format:check`, `i18n:check` verdi; `pnpm test` con `--maxWorkers=2` **810 in 116 file**; lo smoke **184/184**; `e2e:full` non rifatto (il
  merge non tocca le pagine degli eventi: il 70/70 di prima vale); `core-guard.sh` dal merge-base `01fdbed`: passa.
- **Non verificato**: la CI (la dice la PR); un PIREP verificato contro la rete vera e l'archivio di vIPI (`atcData: vipi` su `main`, assente
  sul banco e nei test); la pagina a 375 px.


### E14b — Regole di award, PIREP automatici, riepilogo

Design §1.9, §1.11, §5.1 (i PIREP `Auto`), §5.4, §8.3; nota `dopo-l-evento-e-gli-award`. Branch `m4/e14b-award-rules`. Dopo E14a ed
E10d.

1. **`evt_award_rules`** (migrazione) nell'editor dell'evento (`Events.Edit`), criteri dall'elenco chiuso del design §1.9.
2. **Accettare valuta le regole** sulle voci verificate: un `AwardSignalProjection` per regola soddisfatta, nella stessa transazione.
3. **La preferenza** «riporta automaticamente la mia partecipazione agli eventi» (`IModule.Preferences`, spenta); **`events-after`**
   crea i PIREP `Auto` per chi l'ha (per un evento `whole_division`, gli aeroporti e le postazioni della divisione dal nucleo).
4. **`events-digest`**, una volta al giorno: `reportsToValidate`, con il suo «già mandato oggi».

**Test**: unit: ogni criterio; integrazione: un PIREP accettato proietta i segnali delle regole soddisfatte e nessun altro; i PIREP
automatici solo per chi ha la preferenza; il riepilogo una volta al giorno anche con due giri.
**Fatta quando**: sul banco un PIREP accettato mette un segnale nella coda degli award, e chi assegna riceve la mail (E10d).

**Com'è andata** (17 ottobre 2026; branch `m4/e14b-award-rules`, PR #293, nata `--no-track` dalla testa di E14a `08508e9e`, in coda dopo la #289 di
E14a e la #291 della fase del nucleo **E10v**, con le loro teste `7c094fd5` — E13b, E10u e `main` a `8bf63ea` — e `547d402d` unite; nota
`2026-10-17-le-regole-di-award`, **decisa**: le letture da Carmine sulla #293; la domanda 1 **decisa** da Carmine, (A), sull'[issue
#292](https://github.com/SkyMistery/Ivao-Italy-Hub/issues/292#issuecomment-6246961698); la domanda 2 **decisa** da Carmine, (A), sulla
[#293](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/293#issuecomment-6253511103) (la fase del nucleo E10v, la strada di dalberone che il
codice segue)):

- **Una migrazione**, `AddAwardRules`, dopo `AddSupportReports` di E14a: `evt_award_rules`, `evt_report_awards` e la colonna
  `evt_events.auto_reports_cursor`.
- **Le regole** (`EventAwardRule.cs`, `Reports/AwardRules.cs`, `Staff/EventAwardRuleEndpoints.cs`): righe dell'evento nell'area `Events`, il
  criterio dall'elenco chiuso e **i parametri come colonne** (lettura 2), la risorsa del motore `/api/events/award-rules` (`Events.View`,
  `Events.Edit`) con le scelte del form in `/api/events/award-rules/choices` (gli award attivi del catalogo, i tipi delle postazioni della
  divisione); al più 50 per evento, nessuna su un evento in presenza. Che cosa vuol dire ogni criterio sulle voci verificate è `AwardRules.IsMet`
  (lettura 3). **«Duplica» le copia** (lettura 6; la riga di E15b per le regole è fatta), ed eliminare un evento le porta via.
- **I segnali** (`EventReportAward.cs`, `Reports/ReportAwards.cs`, la domanda 1 della nota con la (A) raccomandata): il nucleo tiene **un
  segnale per membro per riga sorgente**, quindi un PIREP che soddisfa due regole ha bisogno di due righe: `evt_report_awards`, una per regola
  soddisfatta, ognuna l'`IProjectable` con il suo segnale (`report-award:{id}`), scritte da `ReportDecisions` nello stesso salvataggio
  dell'accettazione; un rifiuto le spegne (`points_out`), mai le cancella (il nucleo toglie i segnali in attesa; uno scartato resta). **Il limite di Carmine sulla #287**:
  con un segnale `Handled` il cambio della decisione è rifiutato (`events:errors.reportAwardAssigned`), letto **sotto il blocco delle righe dei
  segnali** in `cms_award_signals`, che il contesto del modulo mappa; la lista dello staff dà `Decidable` falso. Le statistiche contano le righe
  (`award_signals`).
- **I PIREP `Auto`** (`Reports/AutoReports.cs`; la preferenza `events.autoReport` in `EventsModule.Preferences`): un passo di `events-after`
  dopo i turni e prima della chiusura, 2 unità per membro, i membri con la preferenza nell'ordine dei VID, l'ultimo fatto scritto
  sull'evento (`auto_reports_cursor`, come `after_done_at`: niente versione, niente audit). **La metà ATC** dal tracker sulle postazioni
  dell'evento e su quelle della divisione ai suoi scali (tutte per un evento `whole_division`), una voce per postazione, verificata con almeno
  `attendanceMinimumMinutes` (lettura 8). **La metà pilota** sulle sessioni con i loro scali di **E10v** (#291): una voce per sessione con
  l'**ultima rotta** del piano, quando tocca gli scali dell'evento — gli aeroporti della divisione (`IFirDirectory`) per un evento
  `whole_division`, ogni volo per un evento senza scali —, verificata con i minuti e la distanza (lettura 8). Lo scrittore di
  E14a (`MemberReports.WriteAsync`) ora è condiviso: un PIREP che c'è già non si tocca, e la riga si legge come la legge il back office (il job non
  ha un membro per il filtro delle righe dei membri — trovato con il test: senza, il secondo PIREP urtava l'indice univoco).
- **`events-digest`** (`Reports/ReportsDigestJob.cs`): alle 07:15 nel fuso della divisione (il trigger lo dice), `events.reportsToValidate` a
  chi tiene `EventReports.Edit`, i PIREP `Submitted` degli eventi che può validare, i suoi esclusi; «già mandato oggi» è la riga del giro.
- **Le pagine**: la scheda «Award» dell'editor di un evento non in presenza (`screens/awardRules.tsx`, le parole dei parametri in
  `screens/awardRuleWords.ts`), il criterio scelto sopra il form come i vincoli dei tour; l'interruttore «Riporta automaticamente la mia
  partecipazione agli eventi» in cima alla sezione dei PIREP di `/events/mine`, che ora si vede sempre.
- **Scostamenti e trappole**:
  - ⚠️ Il form di una regola sceglie l'award da `/api/events/award-rules/choices` e non da `/api/awards`: il catalogo del nucleo si legge con
    `Awards.View`, che chi scrive gli eventi non ha.
  - ⚠️ Il motivo del segnale è nella lingua della divisione con le parole del criterio della scheda (`awardRules.options.criterion.*`), una
    chiave letterale per criterio: una chiave composta a runtime fa cadere `AModuleKeyIsAskedWithItsNamespaceOnTheServer` (la trappola di E14a).
  - ⚠️ Un test che fa girare i job della classe li mette in pausa nell'host (`award-queue-mail`, `events-digest`, `events-after`).
- **I test**: unità `EventsAwardRulesTests` (12: ogni criterio, i limiti dei parametri, le voci `Auto` di un controllore); integrazione
  `EventsAwardRulesTests` (6; VID **761262–761268**, slug `evt-test-e14b-…`): le regole del coordinatore con i rifiuti e «Duplica»; un PIREP
  accettato proietta i segnali delle regole soddisfatte e nessun altro, chi assegna riceve la mail del nucleo, le statistiche li contano; il
  rifiuto dopo l'accettazione toglie i segnali in attesa e tiene lo scartato, e un award assegnato congela la decisione (**cade senza il
  rifiuto**: provato togliendolo); i PIREP `Auto` solo per chi ha la preferenza, mai sopra uno del membro; una rete che non risponde lascia il
  membro al giro dopo; il riepilogo una volta al giorno anche con due giri, con il fuso del trigger; vitest `awardRuleWords.test.ts` (2); il
  giro `full/events-awards.spec.ts` (slug `evt-test-e2e-e14b-…`). Cresciuto con la forma: `EventsDuplicationTests` (E8b), che decide ogni
  colonna dell'evento, con `AutoReportsAfterVid` fra quelle che una bozza nuova ha vuote.
- **Il «fatta quando» sul banco** (5152, `ivaohub_e2e_e14b`, dopo `e2e:full`): il coordinatore degli eventi scrive la regola «Un volo» dalla
  scheda «Award» di un evento finito alla Roma del banco, con un award del catalogo scritto dal web master; il pilota del banco manda il suo
  volo, e la verifica lo dice `Invalid` (il banco non ha sessioni del pilota): **la voce resa verificata in SQL**, come E13b per il no-show; il
  web master lo accetta dalla scheda «PIREP di supporto», e **il segnale è nella coda degli award** (`/staff/awards/queue`: il VID del pilota,
  «La sera … : Un volo», l'award proposto, da `events`, in attesa). Poi assegnato dalla coda: la scheda non offre più la decisione, e un
  rifiuto risponde 400 con `events:errors.reportAwardAssigned`. **La mail a chi assegna** non si vede sul banco (il web master non ha
  casella, la nota di E10d): la prova `EventsAwardRulesTests` con il coordinatore dell'MD, che tiene `Awards.Assign` da `positionGrants`.
- **Verificato, in locale** (17 ottobre 2026, con E14a `7c094fd5` ed E10v `547d402d` unite): `dotnet build -c Release` senza avvisi;
  `has-pending-model-changes` senza cambi, con `AddAwardRules` ultima; `gen:api` senza diff; unità **1373/1373**; **integrazione intera senza
  filtro, da sola, 677/677** (17,3 min); `pnpm lint`, `typecheck`, `format:check`, `i18n:check` verdi; `pnpm test` con `--maxWorkers=2`
  **810 in 117 file**; lo smoke `--workers=2` **184/184**; `e2e:full` sul banco 5152, `ivaohub_e2e_e14b` tolto prima, dietro il lock di
  Mailpit: **71/71 al primo giro** (14,5 min); `core-guard.sh` con Git Bash dal merge-base `8bf63ea`: passa (di E14b nel nucleo solo
  `ErasureTests.cs`, con la nota nuova; gli altri file del nucleo sono di E10u, E13b ed E10v, con le loro note).
- **Non verificato**: la CI; un PIREP `Auto` scritto da un giro vero di `events-after` sul banco (il banco non lancia un job, e la rete del
  banco non ha sessioni dei suoi membri; lo provano `EventsAwardRulesTests`); il riepilogo dei validatori nella casella di Mailpit (stessa
  ragione); una sessione vera della rete con più revisioni del piano; la pagina a 375 px.

**Dopo la risposta di Carmine sulla #292 e le teste nuove di E10v ed E14a** (18 ottobre 2026; unite, sempre con un merge, la testa di E10v
`092e0b79` — le revisioni ordinate per `id` del piano, `main` a `e7b1331` — e quella di E14a `583c54c1`, dopo la revisione della #289):

- **La domanda 1 decisa**: (A), una riga del modulo per regola soddisfatta, come il codice; la lettura 5-bis la guarda il revisore.
- **Il punto 2 del revisore sulla #291**: `Routes` sono i piani depositati, non le tratte volate. **Conta solo l'ultima rotta** (lettura 3-bis
  della nota, regola per regola): `ReportCheck` dà a una voce solo una sessione la cui ultima revisione dice i suoi due scali
  (`ReportRules.FlewRoute`, sopra la ricerca in due passi di E14a), e i PIREP `Auto` scrivono l'ultima rotta; `Route`, `RouteTimes`,
  `MinLegDistance`, `AnyFlight` e `MinFlights` leggono solo voci verificate, quindi mai una rotta solo depositata. Il doppio della rete di
  `EventsReportsTests` (E14a) dà alle sue sessioni gli scali del piano, con il lettore del nucleo, come la sorgente vera da E10v.
- **La decisione di E14a con lo stato visto**: i segnali si scrivono nello stesso salvataggio, dopo il controllo del 409 `reportChanged`, e il
  rifiuto `reportAwardAssigned` dopo quello di `reportNotOver`; l'helper della classe di E14b manda lo stato visto, come quello di E14a.
- **Verificato, in locale**: build Release senza avvisi; `has-pending-model-changes` senza cambi, `AddAwardRules` ultima; `gen:api` senza
  diff; unità **1377/1377**; **integrazione intera da sola 681/681** (16,5 min); `pnpm lint`, `typecheck`, `format:check`, `i18n:check`
  verdi; `pnpm test --maxWorkers=2` **810 in 117 file**; lo smoke **184/184**; `e2e:full` sul banco 5152, `ivaohub_e2e_e14b` tolto prima,
  dietro il lock di Mailpit, **71/71 al primo giro** (14,2 min); `core-guard.sh` dal merge-base `e7b1331`: passa (di E14b nel nucleo solo
  `ErasureTests.cs`).

**Dopo la revisione della #293** ([i rilievi](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/293#issuecomment-6248457744), [le risposte di
Carmine ai tre punti](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/293#issuecomment-6248618376) e [alle altre
letture](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/293#issuecomment-6248633104), 18 ottobre 2026; unita la testa approvabile di E14a
`77bf5068`, con `main` a `01fdbed` — E10v #291 unita —):

- **Il punto 1**: le righe di `evt_report_awards` **non si cancellano mai**, una per PIREP e regola (univoco `(report_id, rule_id)`); un rifiuto le
  spegne (`points_out`, la proiezione vuota): il nucleo toglie un segnale in attesa e tiene uno guardato, una nuova accettazione ritrova la riga e
  il suo segnale (uno scartato resta scartato), e «è diventato un award?» vede ogni segnale che il PIREP ha mai dato — anche uno scartato,
  riaperto e assegnato dopo un rifiuto. Il test `ADismissedSignalAssignedAfterARejectionStillFreezesTheDecision` (**cade contando solo le righe
  che segnalano**: provato).
- **Il punto 2**: `ADecisionWaitsForAnAssignmentInTheSameInstantAndIsRefused`, una transazione del test tiene la riga del segnale e la marca
  assegnata, la decisione aspetta al `FOR UPDATE` ed è rifiutata (**cade senza il `FOR UPDATE`**: provato).
- **Il punto 3**: la domanda 2 è tornata **Proposta** nella nota, poi **decisa** da Carmine, (A), il 18 ottobre 2026
  ([la risposta](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/293#issuecomment-6253511103), in chat al master, pubblicata su sua
  istruzione). **I nit**: `FlewRoute` sopra il commento di `Flown`; il cursore del job è
  `evt_events.auto_reports_cursor`, non una colonna di persona (la sua riga in `ErasureTests` tolta); un `Auto` corretto dal membro diventa
  `Manual`; un turno `Auto` si verifica con `AfterRules.Threshold`, come uno a mano. `AddAwardRules` rifatta (mai su `main`).
- **La risposta 1 di Carmine**: l'impostazione **`minimumFlightMinutes`** (10, da 1 a 120, nel form generato delle impostazioni): un volo è
  verificato solo se la sua sessione è durata almeno tanto, a mano e `Auto` (`ReportRules.LongEnough`), il confine provato dalle unità. **La
  risposta 2**: un evento senza scali suoi, non di tutta la divisione, non scrive voci di volo `Auto`. **La risposta 3**: «una riga sorgente ha
  dato un award?» diventa un metodo del nucleo, nella fase del nucleo **E10x** (`m4/e10x-award-signal-assigned`); E14b ne unisce il branch e lo
  chiama al posto delle sue due query: **fatto**, unita la #299 (testa `34f9a0fa`) e `main` a `3cdacd9`; `ReportAwards` chiede al nucleo
  (`AwardSignalQueries.AssignedAsync`) sulle sorgenti di ogni riga del PIREP, e il test della corsa passa dal blocco del nucleo.
- **Verificato, in locale** (18 ottobre 2026, con E14a `77bf5068`, E10x `34f9a0fa` e `main` a `3cdacd9` uniti): build Release senza avvisi;
  `has-pending-model-changes` senza cambi, `AddAwardRules` ultima; `gen:api` senza diff; unità **1385/1385**; **integrazione intera da sola
  689/689** (12,4 min); i due test nuovi del punto 1 e 2 **cadono senza la loro correzione** (provato, prima del passaggio al metodo del
  nucleo); `pnpm lint`, `typecheck`, `format:check`, `i18n:check` verdi; `pnpm test --maxWorkers=2` **812 in 117 file**; lo smoke **184/184**;
  `core-guard.sh` dal merge-base `3cdacd9`: passa (di E14b nel nucleo solo `ErasureTests.cs`; `AwardSignalQueries.cs` è di E10x, con la sua
  nota). `e2e:full` non rifatto dopo la revisione: nessuna pagina cambiata oltre al campo nuovo del form delle impostazioni, generato.
- ⚠️ **Una trappola di questa macchina**: fermare per nome i processi dei test (`testhost`, `IvaoHub.IntegrationTests`) ha fermato due volte la
  suite intera di un'altra fase che girava insieme (E10w); si ferma solo il proprio giro.

### E15a — Nucleo: le prenotazioni ATC della rete

Design §9.1, §13 n.6, §17.2 n.3; nota `il-roster-atc`. Branch `m4/e15a-network-atc-bookings`. **PR del nucleo**, con la sua nota.

1. **`/v2/atc/bookings/daily?date=&position=`** dietro un'interfaccia del nucleo, **in lettura**, alla richiesta (niente job); la forma
   misurata con il token vero e registrata come fixture.

**Test**: unit sul lettore con la fixture; l'errore di IVAO risponde «non disponibile».
**Fatta quando**: le prenotazioni di un giorno per una postazione si leggono dal nucleo.

**Com'è andata** (30 settembre 2026, branch `m4/e15a-network-atc-bookings`, PR #207, del nucleo senza coda, da `main` a `c107c98`,
accanto a E2 ed E10a–E10e partite lo stesso giorno; dopo la revisione, fusa con `main` a `c98b272`, poi a `db9268f` e a `c441839`):

- **Fatto** (nota nuova `2026-09-30-le-prenotazioni-atc-della-rete`, scelta tecnica, nessuna domanda nuova):
  - **misurato con il token vero, prima del codice** (nota §2), con uno script usa e getta che non stampava né nomi né VID: il token
    dell'applicazione basta, senza scope (senza token, 401); un array nudo di 20–70 prenotazioni al giorno per tutta la rete (68 il
    giorno più pieno degli ultimi sessanta); una prenotazione è di un aeroporto (`atcPosition`) o di un settore (`subcenter`), mai tutte
    e due; **il giorno elenca ogni prenotazione che lo tocca**, e una a cavallo della mezzanotte sta in tutti e due i giorni; **`position`
    è il principio del nominativo**; circa 370 chiamate in un quarto d'ora senza un 429 e senza intestazioni di limite;
  - **l'unico client esteso**: `IIvaoApiClient.GetDailyAtcBookingsAsync` (con «non disponibile» predefinito, per i doppi dei test),
    `IvaoApiClient` (il token dell'applicazione, `ReadOrNothingAsync`, nessuna cache), `FixtureIvaoApiClient`, e **un lettore solo**,
    `IvaoAtcBookingReader` (`IvaoAtcBookings.cs`), che del membro tiene il VID;
  - **la domanda del modulo**, `IAtcBookingSource.BookedAsync(fromUtc, toUtc, callsign?)` (`AtcBookingSource.cs`, in `Core/Ivao/`, con
    un nome che non nomina IVAO), con `AtcBookingDto` e `AtcBookingKind`: le prenotazioni che si sovrappongono alla finestra, una volta
    sola, di tutte le postazioni o di un nominativo intero; `null` = non disponibile; al più sette giorni;
  - **lo strumento** (`tools/record-ivao-fixtures.mjs --bookings`, con la persona tolta) e **la fixture** `atc-bookings-day.json`: le dieci
    prenotazioni di un giorno vero sulle stazioni del banco, più l'esame di `EDDF_APP` e `SBGR_TWR` a cavallo della mezzanotte, VID
    761070–761079; il suo paragrafo nel README delle fixture;
  - **i test**: `AtcBookingTests` (unità, 25 casi): il lettore sul giorno registrato e sulle righe strane, il client vero contro un IVAO
    finto (sei risposte sbagliate, IVAO irraggiungibile e il token rifiutato rispondono «non disponibile»), il client delle fixture su un
    giorno qualunque, la sorgente dalla DI del nucleo (la finestra, la mezzanotte una volta, il nominativo intero, un giorno che non
    risponde, la settimana, la finestra vuota).
- ⚠️ **Scostamenti dalla lettera della fase**, ognuno con la sua ragione (nota §3.2, §4):
  1. **La domanda del modulo è una finestra, non un giorno.** «Le prenotazioni di un giorno per una postazione» sono la finestra di
     quel giorno con quel nominativo; una domanda per giorno avrebbe messo nel modulo che IVAO elenca per giorno di UTC e ripete le
     prenotazioni a cavallo della mezzanotte. Il giorno di IVAO com'è resta nel client (`GetDailyAtcBookingsAsync`).
  2. **Una postazione chiesta è il nominativo intero**, non il principio come per IVAO: con «LIRR» IVAO dà tre settori.
  3. **Il client delle fixture ripete il giorno registrato su ogni data**, come `whazzup.json`, invece di rispondere solo a quel giorno:
     il banco senza credenziali ha delle prenotazioni accanto a un evento di qualunque data (E15b).
  4. **Oltre sette giorni di UTC la sorgente risponde «non disponibile»** con un avviso nel log, invece di chiedere o di lanciare: una
     data sbagliata di un evento non deve far cadere la pagina.
- **Dopo la revisione** ([rilievi del revisore sulla #207][r207], «approvable»; [risposta di Carmine][ok207]):
  1. **Carmine conferma nessuna cache e al più sette giorni per richiesta**, così com'è (in chat al master, che l'ha pubblicata sulla
     PR su sua istruzione): la pagina del roster legge le prenotazioni fresche a ogni apertura e, con IVAO lento, aspetta e poi dice che
     non sono disponibili, mentre il resto del roster funziona. Scritto nella nota (lo stato, §3.1, §3.2, «Da portare nel piano») e
     nell'handoff.
  2. **Da correggere, la fixture**: teneva l'`id` della prenotazione, il `createdAt` e il giorno vero, che con l'API pubblica di IVAO
     ritrovano la persona. Lo strumento ora toglie `id` e `createdAt` e **sposta il giorno sul 1° gennaio 2001** (IVAO non ha
     prenotazioni prima del 2023, misurato), con gli orari del giorno: il rilievo chiedeva i primi due, ma anche il giorno con il
     nominativo ritrova la prenotazione con `/daily` (nota §3.3, §4). Registrata di nuovo: le stesse dieci prenotazioni, confrontate
     campo per campo con la prima, e il giorno vero non è più scritto nei documenti. ⚠️ **La prima registrazione resta nella storia del
     branch** (`fbb11ac`; il giorno anche nei testi di `fbb11ac` e `43528ea`): fuori da `main` la tiene solo un merge a squash, e la
     PR lo dice al maintainer.
  3. **I due nit**: lo strumento non cade più su un `user` che manca; il lettore legge solo l'array nudo del giorno, e la forma a
     pagine di `/v2/atc/bookings` (`{ items, … }`) è «non disponibile».
  4. **`main` fuso** (E10b, #208; mai un rebase): i conflitti solo in `HANDOFF-M4.md`, risolti tenendo il paragrafo di ogni fase; `10`
     si è fuso da sé.
- **Verificato, in locale** (30 settembre 2026):
  - `dotnet build` della soluzione senza avvisi; `dotnet format --verify-no-changes` sui sette file C# toccati;
  - unità **910/910**; la classe nuova 25/25 al primo giro; **integrazione intera senza filtro 430/430** (8,3 minuti, Docker acceso,
    la macchina carica di sette sessioni), al primo giro;
  - **il codice vero contro IVAO vero**, una volta, con un programma usa e getta fuori dal repository che usa `IvaoApiClient` e prende
    `IAtcBookingSource` dalla DI del nucleo (stampava nominativi, orari e conteggi, mai un VID): il giorno registrato ha 34 prenotazioni
    e **le dieci della fixture ci sono tutte** (nominativo, orari, tipo); `position=lirr` dà i tre settori di Roma; la finestra dalle
    22 alle 2 dà `SBGR_TWR` **una volta sola**, e un'altra che comincia alle 00:00 del giorno dopo; `LIRR` come nominativo, niente; le
    prossime 24 ore, 27 prenotazioni in ordine d'inizio; otto giorni, «non disponibile» senza chiedere;
  - **provato al contrario**: sei mutazioni, ognuna presa dal test che deve — senza `Distinct`, e con la sovrapposizione inclusiva, cade
    la mezzanotte; con il nominativo per principio, il nominativo intero; il fallimento come lista vuota nel client fa cadere otto casi,
    nel lettore due; il client delle fixture senza il giorno prima, uno —; poi i file rimessi, ricompilati, 25/25;
  - in `web/` (nessun file toccato): `pnpm lint`, `typecheck`, `format:check`, `i18n:check` verdi, `pnpm test` 594 in 80 file, `pnpm
    gen:api` senza differenze;
  - le regole di `core-guard` rifatte in PowerShell su `git diff --name-status c107c98...HEAD`: nessun file del maintainer, i file del
    nucleo con la nota nuova;
  - **dopo la revisione e il merge di `main`** (E10b), sull'ultimo commit: `dotnet build` senza avvisi, `dotnet format` pulito sui due
    file C# cambiati; unità **910/910**, la classe 25/25; **integrazione intera 435/435** (7,9 minuti, al primo giro; i cinque in più
    sono di E10b); il test nuovo della fixture provato al contrario sulla prima registrazione (cade, con i due che leggono il giorno),
    poi 25/25; la fixture nuova confrontata campo per campo con la prima (le stesse dieci prenotazioni, spostate); in `web/` le stesse
    verifiche verdi, 594 test in 80 file, `pnpm gen:api` senza differenze; le regole di `core-guard` rifatte su `git diff
    --name-status origin/main...HEAD`: nessun file del maintainer, i file del nucleo con la nota;
  - **`main` fuso altre due volte su richiesta del master**, sempre con un merge e con i conflitti solo in `HANDOFF-M4.md` (risolti
    tenendo il paragrafo di ogni fase): il 30 settembre dopo E10e (#206), i tour sulla distanza del nucleo (#211) ed E10d (#205) — build
    senza avvisi, unità 928/928; l'integrazione non rifatta in locale lì, `build-test` e `core-guard` verdi su quell'head (`9b35418`)
    —, e il 1° ottobre dopo E2 (#209), con lo strumento
    dell'app che fonde la base: build senza avvisi, unità **962/962**, integrazione intera **441/441** (5,6 minuti, al primo giro), in `web/` lint, typecheck,
    format:check e i18n:check verdi, 599 test in 81 file, `pnpm gen:api` senza differenze. Docker Desktop era spento: avviato prima del
    giro.
- **Non verificato**: la CI (la dice la PR); il client dentro l'hub avviato (nessun endpoint: la schermata è di E15b; il codice sì,
  contro IVAO vero, qui sopra); IVAO giù sul serio (provato con un IVAO finto: stati, corpo che non è JSON, rete che non risponde,
  token rifiutato), e quanto aspetta una pagina prima di «non disponibile» con la resilienza vera (fino a 30 secondi per chiamata); i
  limiti di chiamate oltre le ~370 della misura; `pnpm e2e` ed `e2e:full`, perché nessuna schermata cambia.

[r207]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/207#issuecomment-5916573282
[ok207]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/207#issuecomment-5916738183

### E15b — Conservazione, «Duplica» per l'ATC, il giro completo di M4b

Design §2.3-bis, §4.4 (le prenotazioni di IVAO), §11, §15; note `i-dati-dei-membri-negli-eventi`, `il-roster-atc`. Branch
`m4/e15b-retention-and-m4b-round`.

1. **`events-retention`**, una volta al mese: prenotazioni e PIREP dei piloti dopo `pilotRetentionMonths`, le disponibilità a roster
   pubblicato e a evento finito; turni, esiti, PIREP ATC e cessioni per sempre. (Se M4c è venuta prima, il job c'è già da E17: qui si
   allarga.)
2. **`EventsPersonalData`** per le righe di M4b (disponibilità e turni di eventi non conclusi cancellati; il registro con lo
   pseudonimo), e le colonne nuove in `ErasureTests`.
3. **«Duplica»** copia anche postazioni con le finestre e regole di award.
4. **Le prenotazioni di IVAO accanto al roster** (E15a), alla richiesta.
5. **Il giro completo di M4b**: disponibilità, roster proposto, corretto, pubblicato; PIREP di supporto, validato, segnale. I job li fa
   girare `runJob` e le sessioni del formatore le dà `giveSessions`, di E10w (`web/e2e/full/bench.ts`; dopo E10w, la (B) di Carmine
   sull'issue #294).
6. **`docs/FORKING.md`** per l'ATC; **il rapporto di chiusura di M4** se M4c è già chiusa (come `decisions/2026-09-07-m1-review.md`,
   con gli endpoint scritti a mano contati per famiglia, piano §16 punto 6).

**Test**: integrazione: la conservazione (le righe dei piloti cancellate dopo il periodo, turni e statistiche no); la cancellazione
di un controllore di prova (il registro contato uguale); «Duplica» per l'ATC. Il giro completo verde.
**Fatta quando**: il giro completo di M4b passa in locale e in CI.

**Com'è andata** (17–18 ottobre 2026; branch `m4/e15b-retention-and-m4b-round`, **PR #301**, nata `--no-track` dalla testa di E14b `b2cd41b9`,
in coda dopo la #293 di E14b e la #300 di E10w — e sotto di lei E10v #291, E14a #289, E13b #283, E10u #288, `main` a `8bf63ea` —; **nessuna migrazione**; nota nuova
`2026-10-17-la-conservazione-di-m4b`, **decisa** — le otto letture accettate da Carmine [sulla
#301](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/301#issuecomment-6256206322), la 6 compresa —, con due domande a Carmine sull'[issue
#294](https://github.com/SkyMistery/Ivao-Italy-Hub/issues/294): la 2, il giro sul banco, **decisa (B)** il 18 ottobre ([la
risposta](https://github.com/SkyMistery/Ivao-Italy-Hub/issues/294#issuecomment-6246961879)), con la fase del nucleo E10w (#300) prima; la 1, le disponibilità di un evento mai pubblicato, **decisa (A)** lo stesso giorno ([la
risposta](https://github.com/SkyMistery/Ivao-Italy-Hub/issues/294#issuecomment-6253529817)), com'è il codice.
Poi ha unito la testa di E14b `1cba4907` (con E14a, E10v e `main` a `e7b1331`, E10u ed E13b unite) la testa di E10w `986c6116` (con `main`
a `3cdacd97`) e la testa di E14b `e5eb1d17` (con E14a `77bf5068` ed E10x, #299); infine, con la #293 unita e **l'ultima della coda**, `main`
a `f436c918` (E14a, E10x, E14b, E10w, il piano 1.38, #304, e la #303); il rapporto di chiusura `2026-10-17-m4-review`):

- **Ogni voce controllata sul codice prima di scrivere** (come chiedeva il coordinatore): tre delle sei erano già fatte da fasi prima, e
  questa fase ne ha aggiunto solo i test.
  1. **`events-retention` allargato** (punto 1): due passi in più dello stesso `RunAsync` di E17, decisi dalle date in un posto solo,
     `EventRetention.cs`. **I piloti** dopo `pilotRetentionMonths` — le prenotazioni (le coppie di E7 insieme), i PIREP pilota con le loro
     voci e le righe delle regole soddisfatte di E14b, ognuna cancellata dal modulo così che lasci la sua riga nell'audit; un segnale ancora
     in attesa se ne va con la sua riga —; **le disponibilità** con le finestre, a evento finito (la domanda 1 della nota, la (A)). Turni,
     esiti, PIREP ATC e cessioni restano. **Una transazione per evento**: prima le statistiche dalle righe con `EventStatistics.WriteAsync`
     sotto il blocco della riga (la regola di E13a), poi le cancellazioni attraverso l'interceptor, poi **`AuditRedaction.EmptyDeletedAsync`**
     (E10s) per iscrizioni, prenotazioni, PIREP, voci e disponibilità — non per posti, finestre e segnali, che non hanno colonne segnate. La
     parte in presenza di E17 ora scrive le sue statistiche con la stessa funzione.
  2. **Il registro dei piloti sul confine della conservazione** (`EventRetention.PilotsKeptSince`, lettura 2): prima scriveva
     `now.AddMonths(-months)` da sé, e la conservazione avrebbe contato in avanti dalla fine; a fine mese le due date non coincidono (il 31
     agosto più sei mesi è il 28 febbraio, quando il registro conta ancora la prenotazione: provato nel test di unità).
  3. **Le statistiche dopo** (lettura 3): oltre `pilotRetentionMonths` e senza righe dei piloti, «Ricalcola» tiene prenotati, volati, non
     volati, PIREP mandati e accettati e segnali; oltre la fine e senza disponibilità, il loro numero. Il limite — i PIREP mandati e accettati
     sono un numero solo, e un PIREP ATC deciso di nuovo dopo due anni non li sposta più — è scritto nella nota.
  4. **`EventsPersonalData`** (punto 2): **già completo** per ogni riga di M4b (E11a le disponibilità, E11b i turni, E12 le cessioni, E14a i
     PIREP; E14b le colonne di `evt_report_awards` in `ErasureTests`). Nessuna colonna nuova, nessuna riga nuova in `ErasureTests`; il test
     del registro contato uguale è nuovo.
  5. **«Duplica» per l'ATC** (punto 3): **già fatto** — le postazioni con le loro ore spostate (E11a), le regole di award (E14b) —; il test
     di questa fase lo prova con tutte le righe dei membri e i segni dei job sulla sorgente, e niente di loro sulla copia.
  6. **Le prenotazioni della rete accanto al roster** (punto 4, letture 6 e 7): `GET /api/events/atc/events/{id}/network-bookings`
     (`Atc/NetworkBookings.cs`), l'ottava lettura scritta a mano dell'ATC, l'unico handler su ogni postazione con il suo FIR; una domanda a
     `IAtcBookingSource` per la finestra dell'evento, tenute le prenotazioni sui nominativi delle postazioni nelle loro ore, con chi (il
     nome dal lettore del nucleo, o il numero), per che cosa, e **se ha quel turno nel roster**; `available` falso quando la rete non
     risponde o l'evento tocca più di sette giorni. La sezione «Prenotazioni sulla rete» sotto il roster (`screens/networkBookings.tsx`),
     una lista generata con **una query sua** (la rete lenta non ferma il roster), `retry` spento; `available` falso è un errore della query
     (`NetworkBookingsUnavailable`), e la sezione dice «non disponibili». Non su un evento annullato.
  7. **Il giro completo di M4b** (punto 5): `web/e2e/full/events-m4b-round.spec.ts`. Scritto prima sulla (A) della domanda 2 della nota —
     la spec aspettava il giro vero di `events-roster` al quarto d'ora, e il segnale mancava —, poi, **con la (B) decisa da Carmine
     sull'issue #294**, sulla fase del nucleo **E10w** (#300), unita qui: le impostazioni a 0 giorni per la durata della spec, un evento di un
     quarto d'ora che comincia due minuti dopo, le sessioni del trainer dal suo inizio (`giveSessions`), e **`events-roster` fatto girare
     subito** all'inizio (`runJob`). Disponibilità dalla pagina, roster proposto e pubblicato con la mail, le prenotazioni della rete accanto,
     la fine tagliata con la mail del cambio, il PIREP ATC dopo la fine **trovato sulla rete** (`Valid`), accettato dal web master con la mail
     della decisione, e **il segnale della regola «un turno qualsiasi» nella coda degli award**. Quello che la spec aspetta ancora è
     l'orologio: l'inizio e la fine dell'evento.
  8. **`docs/FORKING.md`** (punto 6): tutta la seconda parte — la pubblicazione e la cessione, il dopo evento, i registri e i limiti, i PIREP
     e gli award, le prenotazioni della rete, le impostazioni, i blocchi, le mail e i sei job, che cosa tiene e per quanto, che cosa legge
     dalla rete, che cosa non fa.
  9. **Il rapporto di chiusura di M4** (punto 6), `decisions/2026-10-17-m4-review.md`, sul modello di quelli di M1 e M3: contato sul codice
     di questo branch da un agente in sola lettura e ricontrollato a mano sui tre numeri principali (48 endpoint a mano, 19 tabelle, 15
     risorse `MapCrud`).
- **I test**: integrazione `EventsRetentionTests` (4; VID **761300–761308**, una fascia nuova, 761300–761329; slug `evt-test-e15b-…`) — la
  conservazione dei piloti e delle disponibilità con le statistiche, il registro, l'audit e il segnale; il controllore e il pilota cancellati
  con i registri contati uguali; «Duplica» per l'ATC; le prenotazioni della rete sul giorno registrato di E15a (la torre del controllore nel
  roster, l'esame sull'avvicinamento, niente fuori dalle ore, la ricerca, 403, 404, «non disponibile» oltre la settimana) —; unità
  `EventsRetentionRulesTests` (4: il confine anche a fine mese, le disponibilità con l'evento finito, le prenotazioni accanto al roster);
  vitest `networkBookings.test.tsx` (3); il giro `full/events-m4b-round.spec.ts` (slug `evt-e2e-e15b-…`: un evento con un PIREP resta).
  **Provato al contrario**, ognuna sul codice di prima e poi rimessa: senza i numeri tenuti delle statistiche il test della conservazione cade
  al confronto dopo «Ricalcola» (0 prenotati invece di 2); senza le ore delle postazioni entra la torre di Malpensa; senza lo svuotamento
  delle prenotazioni il volo resta nell'audit.
- **Gli endpoint scritti a mano** (piano §16.6): uno, la lettura composta delle prenotazioni della rete.
- **Trovato dal giro**: su `/events/mine` il titolo di un evento è in tre elenchi (il turno, la disponibilità, i PIREP aperti), e un
  `getByRole('listitem', { name })` senza l'elenco cade in strict mode: la spec cerca nell'elenco «Eventi per cui puoi mandare un PIREP».
  **E `e2e:full` intero** ha trovato che la sezione nuova mette sulla pagina dell'ATC una riga con lo stesso nominativo di una postazione (la
  torre di Fiumicino del giorno registrato): `events-atc.spec.ts` di E11a cercava la riga per il solo nominativo, e ora cerca quella con
  «Apri» — **un test di una fase prima, cresciuto con la forma**.
- **Verificato, in locale** (17 ottobre 2026, sulla testa di E14b `b2cd41b9` e i commit di E15b): `dotnet build IvaoHub.sln -c Release`
  **senza avvisi**; `dotnet format --verify-no-changes` sui file C# toccati; `gen:api` senza differenze dopo lo schema rigenerato; unità
  **1377/1377**; **integrazione intera senza filtro, da sola, 681/681** (11 minuti; la classe nuova 4/4 al primo giro); `pnpm lint`,
  `typecheck`, `format:check`, `i18n:check` verdi; `pnpm test` con `--maxWorkers=2` **813 in 118 file**; lo smoke `--workers=2`
  **184/184**; **il giro completo di M4b da solo** sul banco 5153 (`ivaohub_e2e_e15b` tolto prima, dietro il lock di Mailpit): al primo giro
  passato fino al PIREP — disponibilità, proposta e pubblicazione dal job vero, mail, correzione — e caduto sul selettore qui sopra; corretto,
  **1/1 in 29,7 minuti**; **`e2e:full` intero** sul banco ricreato: al primo giro 71/72 (43,8 min; la spec di E11a, qui sopra), corretta e rifatta da sola 1/1,
poi **72/72 al secondo giro intero** (43,1 min), il giro di M4b compreso; `core-guard.sh` con Git Bash dal merge-base `8bf63ea`: passa
  (i file del nucleo sono delle fasi in coda, con le loro note; di E15b nessuno).
- **Dopo la (B) e i merge** (18 ottobre 2026, sulla testa con E10w `986c6116` ed E14b `e5eb1d17` unite): `dotnet build -c Release` senza
  avvisi; `gen:api` e `i18n:sync` senza differenze; unità **1394/1394**; vitest `--maxWorkers=2` **815 in 118 file**; `lint`, `typecheck`,
  `format:check`, `i18n:check` verdi; smoke `--workers=2` **184/184**; **il giro di M4b da solo** sul banco 5153: il corpo passato tutto —
  disponibilità, `events-roster` lanciato all'inizio, la correzione, il PIREP `Valid` sulle sessioni del trainer, la decisione e il segnale nella
  coda — e caduto sulla pulizia (l'evento ha anche una disponibilità, e il server dice prima quella: ora la pulizia tiene ogni `eventHas…`);
  **`e2e:full` intero 73/73** (32,8 min; il giro di M4b 19 min); `core-guard.sh` dal merge-base `3cdacd97`: passa. Con il merge di E14b due
  righe dei miei test: `Event.AutoReportsCursor` (era `AutoReportsAfterVid`) e `PointsOut` sulla riga di una regola soddisfatta.
  **L'integrazione intera, da sola**: 697/697 al quarto giro; ai due giri prima **`ErasureTests.WhatIsAboutThePersonGoesAndWhatTheyDidForOthersStaysUnderThePseudonym`
  (del nucleo) è caduto alla riga 145** — l'audit conteneva il testo «780095», il VID del test —, e passava da solo, insieme a
  `EventsRetentionTests`, e nel giro intero con una sonda che avrebbe stampato le righe trovate (non ne ha trovate; la sonda è tolta, mai
  committata). Nessun altro test usa quel VID: probabilmente un istante con le sette cifre dei decimali che le contiene per caso. Detto al
  coordinatore; il test è del maintainer, e il master l'ha preso (una sua sessione lo riproduce sotto carico).
- **Con `main` a `f436c918` unito** (18 ottobre 2026, l'ultima della coda, la #293 unita): il diff contro `main` è di E15b soltanto (24 file);
  `dotnet restore --force --no-http-cache` senza avvisi; build Release senza avvisi; `has-pending-model-changes` di `EventsDbContext`: nessuno;
  `gen:api` e `i18n:sync` senza differenze; unità **1421/1421**; **integrazione intera, da sola, 699/699** (14 min); `lint`, `typecheck`,
  `format:check`, `i18n:check` verdi; vitest `--maxWorkers=2` **815 in 118 file**; smoke `--workers=2` **184/184**; **`e2e:full` intero
  73/73** sul banco 5153 ricreato (33,8 min; il giro di M4b 19 min); `core-guard.sh` dal merge-base `f436c918`: solo il modulo e i
  documenti. Il rosso di build-test a `f6fb28a` (`RequestTimingsLog.StopAsync` dopo la sua `Dispose`, della #298: misurato [sulla
  #301](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/301#issuecomment-6252072325), non riprodotto in 20 giri della classe) l'ha chiuso alla
  radice la #303 del master, ora unita.
- **Non verificato**: la CI (la dice la PR); un `events-retention` vero sul banco (gira il primo
  del mese: lo provano `EventsRetentionTests`); IVAO vero dietro le prenotazioni accanto al roster (il client delle fixture; il codice della
  sorgente è quello che E15a ha provato contro IVAO); la sezione a 375 px.

**Dopo la revisione** (19 ottobre 2026, sulla #301 a `607b271`: [i rilievi del revisore][rv301] — il codice approvabile, il rapporto di
chiusura da correggere —; `main` a `2d8cb334` unito, la #305 e la #306, senza conflitti):

1. **Il rapporto di chiusura** (medio) segue le decisioni del 18 ottobre: il Gate Manager di oggi non si collega all'hub e si rifà nel
   modulo, in una fase nuova dopo le altre (nota `2026-10-18-il-gate-manager-nell-hub`), quindi **M4 è chiusa nel codice tranne E10r e il
   Gate Manager nell'hub**; E10r (#266, il toast del nucleo, affidata a dalberone il 18 ottobre) fra i punti aperti; la coda tutta unita;
   l'esportazione un contratto pubblico senza un primo cliente; il rosso di `ErasureTests` chiuso dal maintainer con la #306. **E9 in questo
   piano** (la riga della tabella e la sua sezione) senza il vecchio Gate Manager, come chiede la nota, e una riga per il Gate Manager
   nell'hub, da numerare. L'handoff dice lo stesso.
2. **Un evento annullato non chiede la rete** (basso): la lettura risponde 404 senza chiamare `IAtcBookingSource`, come per un evento senza
   roster, e non solo la pagina nasconde la sezione. Nel test d'integrazione; **provato al contrario** (senza la condizione: 200).
3. **«Non disponibili» solo per la rete** (basso): un errore dell'hub — un 403 dopo un cambio del «a cura di», un 500 — la sezione lo dice con
   le parole del nucleo (`describeProblem`); «non disponibili» resta per `available` falso (`NetworkBookingsUnavailable`). Vitest nuovo;
   **provato al contrario** (con la condizione di prima cade).
4. **Una riga delle prenotazioni della rete nel giro del banco** (facoltativo): non fatta. Il client delle fixture ripete il giorno
   registrato, con la torre di Fiumicino dalle 18 alle 20 UTC, e l'evento del giro comincia due minuti dopo l'avvio della spec, a qualunque
   ora: una riga sulla torre ci sarebbe solo se il giro cadesse fra le 18 e le 20. Le righe le prova l'integrazione.
5. **I nit**: la nota (§4) diceva che il giro fa girare anche `events-after` (solo `events-roster`); il commento di `EventReportAward` diceva
   «mai cancellata» (lo è con il suo PIREP, dalla conservazione).
6. **Verificato** (19 ottobre 2026, ogni suite da sola): build Release senza avvisi; `gen:api` senza differenze; unità **1421/1421**;
   **integrazione intera 700/700** (11 min); `lint`, `typecheck`, `format:check`, `i18n:check` verdi; vitest `--maxWorkers=2` **816 in
   118 file**; smoke `--workers=2` **184/184**; **`e2e:full` intero 73/73** sul banco 5153 ricreato (33,5 min); `core-guard.sh` dal
   merge-base `2d8cb334`: solo il modulo e i documenti.

[rv301]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/301#issuecomment-6255654355

### E16 — Domande e iscrizione

Design §4-bis.1, §4-bis.2, §11; nota `gli-eventi-in-presenza`. Branch `m4/e16-in-person-registration`.

1. **`evt_questions`** e **`evt_registrations`** (migrazione): le domande con il tipo dall'elenco chiuso, le scelte tradotte,
   obbligatoria, ordine; l'iscrizione univoca `(event_id, vid)` con le risposte, `ISubmittedByMembers`, stakeholder il membro.
2. **`in_person`** e **`venue`** entrano nel form dell'evento; domande nell'editor (`Events.Edit`).
3. **Il form del membro** è `SchemaForm` con lo schema costruito dalle domande; **il server valida** le risposte secondo il tipo;
   iscriversi, cambiare, ritirarsi fino all'inizio; tutto in `/events/mine`; `registrationReceived`; annullare e cambiare gli orari
   avvisano anche gli iscritti.
4. **Lo staff** (`EventBookings.View`/`Edit`): le iscrizioni con **le somme**, «togli».
5. **`EventsPersonalData`** e `ErasureTests` per le iscrizioni; l'impostazione `inPersonRetentionMonths`.
6. **Se M4b non c'è ancora**: `evt_event_stats` nasce qui, intera (tutte le colonne del design §1.10), per le somme; E13a allora
   non la migra.

**Test**: integrazione: le risposte validate per tipo, un'obbligatoria senza risposta rifiutata; le somme; il ritiro dopo l'inizio
rifiutato; la cancellazione di un iscritto. E2e: il pilota si iscrive rispondendo a tre domande.
**Fatta quando**: sul banco un evento in presenza raccoglie un'iscrizione e lo staff ne vede le somme.

**Com'è andata** (12 ottobre 2026, branch `m4/e16-in-person-registration`, PR #255, la prima fase di **M4c**, scelta da dalberone prima di
M4b; nata **in coda dopo la #249** di E8b, dal suo branch a `4bc847e`, e con la sua testa nuova `4a2b062` unita prima del codice —
E7 a `7a847a8` e `main` a `bea8c0e` dentro —; poi **in coda dopo la #254** di E10o, la cui testa `a97a1fd` porta tutta la coda del master
(E10j, E8b a `889ba1a`, E10n, E10m, E10l, E4c, `main` ad `a75ed6c`); **una migrazione**, `AddInPersonRegistration`, l'ultima del contesto
dopo il merge):

- **Fatto**:
  1. **`evt_questions`, `evt_registrations` ed `evt_event_stats`** (punti 1 e 6), una migrazione. `EventQuestion` è una riga dello staff
     dell'evento (`IEventChild`, area `Events`, `[Audited]`, lo scope dell'evento), con le scelte in una colonna JSON (`choices`) e una
     chiave per scelta che il server dà e non cambia. `EventRegistration` è una riga del membro (`ISubmittedByMembers`, `IHasStakeholder`,
     `IVisible` ai membri, area `EventBookings`, `[Audited]`, **`[WithdrawnByStakeholder]`**: la riga non porta decisioni dello staff,
     detto nella nota e nel suo riassunto), univoca su `(event_id, vid)`, senza chiave verso l'evento. `EventStats` intera, tutte le colonne
     del design §1.10 (solo numeri, una riga per evento, le somme e i posti in JSON): **E13a non la migra**, e **in E16 nessuno la scrive**.
  2. **«In presenza» e il luogo nel form** (punto 2): `EventWriteDto` li porta **in coda, con un predefinito** (così i test delle fasi
     prima che scrivono il DTO per intero restano com'erano), `EventMapper.Apply`, `presetSwitches`; il luogo **serve per pubblicare** un
     evento in presenza (`EventPublishing`, in ogni lingua); l'interruttore non si spegne con domande o iscrizioni; un evento con iscrizioni
     non si elimina. **Le domande** (punto 2): una risorsa del motore, `/api/events/questions` (`Events.View`/`Events.Edit`), la scheda
     «Domande» con lista e form generati.
  3. **Il form del membro** (punto 3): `screens/registrationForm.ts` costruisce lo schema zod dalle domande — un sì o no è un interruttore,
     una scelta un select, più scelte una casella per scelta, un numero, un testo —, sotto `answers.q{id}`; **il server valida** in
     `RegistrationAnswers` (un rifiuto per campo, un'obbligatoria senza risposta `errors.required`); iscriversi o cambiare (`PUT`), ritirarsi
     (`DELETE`) fino all'inizio, leggere le proprie (`GET`), sotto `/api/events/mine/registrations`; la sezione «Iscrizione» della pagina
     dell'evento (`screens/Registration.tsx`, `#registration`) e le iscrizioni in `/events/mine`. `registrationReceived` a ogni iscrizione e
     cambio; annullare e cambiare gli orari avvisano anche gli iscritti, una mail per persona. **Ogni campo si chiama con le parole della
     sua domanda** (`.meta({ label })`) grazie a **E10o**, la fase del nucleo che Carmine ha voluto prima (risposta 1 sull'issue #253):
     il branch di E10o è unito in quello di E16 (a `1a8c074`), e la PR di E16 è in coda dopo la sua; una scelta non obbligatoria torna a
     «nessuna scelta» con la parola del nucleo.
  4. **Lo staff** (punto 4): la scheda «Iscrizioni» (`EventBookings.View`), una risorsa del motore in sola lettura con le risposte in parole,
     e «Togli» con il motivo e la mail `registrationRemoved` (`EventBookings.Edit`); **le somme** nella lista delle domande.
  5. **`EventsPersonalData`** (punto 5): l'iscrizione a un evento non finito si cancella, quella a un evento finito resta con lo pseudonimo,
     senza i testi; due righe dell'anteprima. `ErasureTests` con `evt_questions.created_by`, `.updated_by`, `evt_registrations.vid`.
     Con **E10n** nella coda, le risposte portano `[ErasedWith(nameof(Vid))]`: quelle di un'iscrizione ritirata prima della cancellazione
     escono anche dall'audit (provato in `EventsRegistrationsTests`).
     **`inPersonRetentionMonths`** (3) nelle impostazioni.
  6. **I test**: integrazione `EventsRegistrationsTests` (5; VID **761101–761105**, slug `evt-test-e16-…`): le risposte per tipo, una per
     campo, e un'obbligatoria lasciata fuori, poi l'iscrizione, il cambio, le mail, un altro membro che non vede niente; le somme e la lista
     dello staff, «Togli» con e senza motivo, un membro che non legge e non toglie; il ritiro prima e dopo l'inizio; la domanda a cui
     qualcuno ha risposto (il tipo e le scelte), l'evento che non si elimina, l'annullamento che avvisa l'iscritto; la cancellazione di un
     iscritto, e una sua iscrizione ritirata prima, che esce dall'audit. Vitest `registrationForm.test.ts` (4: i campi per tipo con il nome della domanda, la scelta facoltativa, i valori di partenza). Il giro `full/events-in-person.spec.ts`: il «fatta quando».
- **Scelte e scostamenti** (nota nuova `decisions/2026-10-12-le-domande-e-l-iscrizione.md`, **decisa** da Carmine sull'issue #253 — (A) a
  tutte e due le domande —): le letture 1–20 della nota — le chiavi delle scelte, che cosa tiene una domanda con risposte, i limiti, `updated_at`,
  fino a quando ci si iscrive e ci si ritira, la mail a ogni cambio, le somme con `Events.View` nella lista delle domande, la riga tenuta
  di un evento finito senza i testi, le colonne di `evt_event_stats` —; **«Duplica» non copia ancora le domande**: è di E17 (punto 3 di
  E17).
- **Test condivisi toccati** (i casi del piano): `ErasureTests` (le tre colonne di persona). **Test del modulo di fasi prima, cresciuti con
  la forma**: le due righe nuove dell'anteprima in `EventsErasureTests` (E8b), `inPerson` e `venue` in `eventForm.test.ts` (E3a: esiste per
  dire che il form rispecchia `EventWriteDto`), i campi nuovi di `PublicEventDto` nelle fixture (`EventHead.test.tsx`, `public.test.tsx`,
  lo smoke `events-public.spec.ts`, e dopo il merge della coda `titlesAndEmptyLists.test.tsx` di E4c, con la risposta vuota delle iscrizioni),
  `inPersonRetentionMonths` in `schemas.test.ts`, le iscrizioni in `EventsTestRows`.
- **Gli endpoint scritti a mano** (piano §16.6): quattro, verbi — tre del flusso del membro (leggere le proprie, iscriversi o cambiare,
  ritirarsi) e «togli» dello staff.
- **Trovato, e scritto per chi viene dopo**: **lo smoke** ha trovato che `/events/mine` restava su «Loading...» quando la lettura delle
  iscrizioni non rispondeva: ora le prenotazioni non la aspettano. (Le parole che il server scriveva per le liste seguivano la lingua
  dell'account e non quella dello schermo: Carmine ha detto no sulla #255, e la revisione le ha portate nel client — sotto.)

**Dopo la revisione** (12 ottobre 2026, sulla #255 a `78fc9b6`: [i rilievi del revisore][rv255] e [la risposta di Carmine][a255] sulle
letture che sono scelte; tutto sotto la #255 era unito, `main` a `cea6244`, e la #255 era MERGEABLE, quindi nessun merge di `main`):

1. **Nessuna parola del membro sopravvive alla cancellazione** (punti 1 e 2). `EventsPersonalData` tiene di un'iscrizione a un evento finito
   **solo le risposte contate** (sì o no, una scelta, più scelte, numeri) **alle domande che l'evento ha ancora**, come tornano con la loro
   domanda, e toglie ogni altra chiave — un testo, la risposta a una domanda eliminata —; e **marca sempre la colonna come cambiata**,
   così il nucleo conta la riga come svuotata e ne svuota le copie di prima nell'audit. **Provato al contrario**: senza quella riga il test
   nuovo `AKeptRegistrationKeepsNoWordsOfAnEarlierAnswerInTheAudit` cade (`Assert.False`, le parole di un cambio di prima restano
   nell'audit), con la riga passa: il rilievo 2 era giusto.
2. **Le letture saltano un valore che non torna con la sua domanda** (punto 3): `RegistrationAnswers.Fits`, usato dalle somme, dalle righe
   della mail e dalla cancellazione; il client ha la sua gemella in `screens/answers.ts`.
3. **Le somme in un passaggio** (punto 4): `RegistrationSums.Of` legge ogni iscrizione una volta e somma tutte le domande di un evento;
   la pagina della lista chiama una volta per evento.
4. **Le liste ricevono dati, e la pagina scrive le parole nella lingua sullo schermo** (no di Carmine, risposta 6): `EventQuestionDto.Sum`
   sono numeri per chiave (`QuestionSum`), `EventRegistrationDto.Answers` e `MyRegistrationDto.Answers` le risposte com'erano date, e
   `MyRegistrationDto.Questions` le domande del suo evento (`PublicQuestionDto.Of`, scritto una volta per la pagina e per il membro);
   `screens/answers.ts` (`answerLines`, `sumWords`, `useAnswerWords`) le scrive nelle due schede e nelle iscrizioni del membro
   (`RegistrationAnswers.tsx`); le query delle due liste hanno la lingua nella chiave. **Le mail tengono le parole del server**, nella
   lingua di chi le riceve. Tolta `RegistrationSums.Words`.
5. **La seconda iscrizione dello stesso istante diventa un cambio della prima** (con il test chiesto al punto 5): prima rispondeva
   «riprova»; ora, quando l'indice univoco risponde, la richiesta rilegge l'iscrizione e la cambia.
6. **I test mancanti** (punto 5): `TheSwitchTheVenueAndTheQuestionsKeepTheirRules` (il luogo per pubblicare, l'interruttore con una domanda,
   un membro che scrive una domanda, la trentunesima, un evento non in presenza), `NobodyRegistersWhereTheEventTakesNoRegistration` (non in
   presenza, bozza, non ancora visibile: 404; annullato: `registrationClosed`), `TheSecondRegistrationOfTheSameInstantIsAChangeOfTheFirst`
   (una transazione del test tiene l'iscrizione non confermata, la richiesta aspetta sull'indice in `INNODB_TRX`), e nella cancellazione due
   domande eliminate dopo la risposta. Vitest `answers.test.ts` (3).
7. **`Registration.tsx`** (punto 6): un errore della lettura delle iscrizioni si dice nella sezione; le righe hanno per chiave il loro
   posto.

8. **La seconda lettura** (13 ottobre 2026, a `4a31186`: [i rilievi][rv255b], chiusi i sei punti e la risposta 6; [Carmine][a255b] sì alla
   lettura 11 com'è ora, la seconda iscrizione dello stesso istante che diventa un cambio della prima, e la nota lo collega): **l'eraser tiene
   una scelta solo se nomina scelte della domanda** (`RegistrationAnswers.Counted`: un testo scritto quando la domanda era un testo, letto
   dopo che è diventata una scelta, è una stringa e nessuna scelta), con una domanda a scelta e una a più scelte nel test della
   cancellazione — **provato al contrario**: con il solo `Fits` il test cade sul confronto delle risposte tenute, con `Counted` passa —; e
   **la scheda «Iscrizioni» dice l'errore** quando la lettura delle domande fallisce, come la pagina dell'evento.

[rv255]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/255#issuecomment-6130535660
[a255]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/255#issuecomment-6131119914
[rv255b]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/255#issuecomment-6146420615
[a255b]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/255#issuecomment-6146461872

### E17 — Attività parallele, e il giro completo di M4c

Design §4-bis.1, §4-bis.2, §2.3-bis, §11; nota `gli-eventi-in-presenza`. Branch `m4/e17-in-person-activities`.

1. **`evt_activities`** e **`evt_activity_bookings`** (migrazione): nome tradotto, luogo, finestra, durata del turno, posti per
   turno; il posto preso solo da un iscritto, **contato sotto un `SELECT … FOR UPDATE` sulla riga dell'attività**; nessun turno
   sovrapposto per lo stesso membro.
2. **La conservazione breve**: iscrizioni e posti dopo `inPersonRetentionMonths`, le somme nelle statistiche (`events-retention` nasce
   qui se M4b non c'è ancora).
3. **«Duplica»** copia domande e attività.
4. **Il giro completo di M4c**; **il rapporto di chiusura di M4** se M4b è già chiusa.

**Test**: integrazione: **l'ultimo posto di un turno preso da due membri nello stesso istante: uno vince**; iscrizioni e posti
cancellati dopo il periodo, le somme restano. Il giro completo verde.
**Fatta quando**: il giro completo di M4c passa in locale e in CI.

**Com'è andata** (15–16 ottobre 2026, branch `m4/e17-in-person-activities`, PR #271, la seconda e ultima fase di **M4c**, in coda dopo la #268 di E12 e la #269 di E10s; nata da `main` a `c232448`,
con E16 ed E11a; **una migrazione**, `AddInPersonActivities`, scritta in locale e **rifatta sopra quella di E12** prima del push, come
chiesto dal coordinatore: la fila ATC migra lo stesso contesto):

- **Fatto**:
  1. **`evt_activities` ed `evt_activity_bookings`** (punto 1), una migrazione. `EventActivity` è una riga dello staff dell'evento
     (`IEventChild`, `[Audited]`, lo scope dell'evento) **nell'area `EventBookings`** (la domanda 1 della nota, raccomandata (A): il
     catalogo §6.1, §4-bis.1 e la nota `gli-eventi-in-presenza` §2.4 contro §4-bis.2 e la stessa nota §2.5): nome e luogo tradotti, la
     finestra dentro l'evento, la durata del turno (5–480 minuti), i posti per turno (1–100); **i turni sono un calcolo** — quelli che
     stanno interi nella finestra (`EventActivity.Turns`), al più 200 —, non righe. `EventActivitySeat` è la riga del membro
     (`ISubmittedByMembers`, `IHasStakeholder`, `IVisible` ai membri, **`[WithdrawnByStakeholder]`**: un posto non porta decisioni dello
     staff, detto nella nota), con l'attività, l'evento, il membro e l'inizio del turno; nessuna colonna di parole, quindi niente
     `[ErasedWith]`. Una chiave verso l'attività (`Restrict`) e un indice univoco `(activity_id, starts_at_utc, vid)`.
  2. **Il posto sotto il blocco** (`Registrations/MemberSeats.cs`): `POST /api/events/mine/seats` e `DELETE /api/events/mine/seats/{id}`,
     in una transazione `READ COMMITTED`: prima la riga dell'iscrizione del membro `FOR UPDATE` (serializza le richieste dello stesso
     membro e il suo ritiro), poi **la riga dell'attività `FOR UPDATE`**, sotto cui si contano i posti del turno; nessun turno sovrapposto
     fra le attività dell'evento (due turni che si toccano no); solo un iscritto (`events:errors.seatNotRegistered`), fino all'inizio.
     Ritirarsi, «Togli» dello staff e la cancellazione portano via i posti con l'iscrizione (`RegistrationSeats`). **La mail**
     `registrationReceived` dice anche i turni (`EventsMail.SeatLines`, sotto un titolo che chi non ne ha non legge) e parte a ogni posto
     preso o ridato (la lettura 12 di E16).
  3. **Lo staff**: `/api/events/activities` (motore CRUD, `EventBookings.View`/`.Edit`) con i posti presi in numeri, e `/api/events/seats`
     (sola lettura, il membro da `MemberNames` e `col.person`); le schede «Attività» e «Posti», il form di un'attività su una pagina sua.
     Un'attività con posti non si elimina (`activityHasSeats`, la domanda 2 raccomandata) e si cambia solo così che ogni posto resti su
     un suo turno (`activitySeatsTaken`); l'interruttore «in presenza» non si spegne con attività.
  4. **La pagina dell'evento**: le attività con i turni e i posti liberi a chiunque, mai chi (`PublicEventDto.Activities`, nella lettura
     della pagina); il membro iscritto prende e ridà i posti nella sezione «Iscrizione» (`screens/ActivityTurns.tsx`), e li ritrova in
     `/events/mine` con «Ridallo» (`MyRegistrationDto.Seats`). Le liste mandano dati, la pagina scrive le parole (la risposta 6 di
     Carmine sulla #255).
  5. **«Duplica»** (punto 3) copia le domande — **con le chiavi delle scelte com'erano** — e le attività spostate della stessa differenza;
     chi duplica un evento con attività ha anche `EventBookings.Edit` (`EventDuplicatePlan.AreasWritten`).
  6. **`events-retention`** (punto 2; nasce qui, M4b non c'è ancora): una volta al mese, il primo alle 04:40, **in UTC** (il trigger lo
     dice, `EventsRetentionJob.TriggerName`), con la riga del giro e `FinishedAt` su ogni uscita (E10j). Decide dalle date
     (`InPersonRetention.IsDue`: finito, e la fine da almeno `inPersonRetentionMonths` mesi); per ogni evento, in un salvataggio, scrive in
     `evt_event_stats` gli iscritti, **le somme** (`RegistrationSums.Of`) e i posti per attività, poi cancella posti e iscrizioni
     attraverso l'interceptor e — con **E10s** (#269, la risposta 3 di Carmine sull'issue #267) — **svuota le risposte nelle copie dell'audit**
     (`AuditRedaction.EmptyDeletedAsync<EventRegistration, long>`), tutto in una transazione; i posti non hanno colonne segnate (lettura 7)
     e non si chiamano. **Le liste dello staff rileggono le somme e i posti dalle statistiche** per un evento oltre la conservazione.
  7. **La cancellazione dei dati di una persona**: un posto di un evento non finito si cancella, uno di un evento finito resta con lo
     pseudonimo; due righe nuove dell'anteprima (`seatsToCome`, `seatsOver`). `ErasureTests` con `evt_activities.created_by`, `.updated_by`,
     `evt_activity_bookings.vid`.
  8. **I test**: integrazione `EventsActivitiesTests` (8, 13 dopo la revisione; VID **761150–761155**, slug `evt-test-e17-…`) — le regole dello staff, il posto
     (solo un iscritto, un turno, libero, non sovrapposto, ridato), **l'ultimo posto preso da due membri nello stesso istante** (una
     transazione del test tiene la riga dell'attività e il posto non confermato, la richiesta aspetta in `INNODB_TRX`, poi legge «turno
     pieno»; **provato al contrario**: senza il `FOR UPDATE` la richiesta prende il posto, 201), i posti che vanno con l'iscrizione e
     l'attività con posti che resta, «Duplica», la conservazione, **un'iscrizione tolta dalla conservazione che non lascia risposte
     nell'audit** (provato al contrario: senza la chiamata di E10s il testo resta), la cancellazione —; unità `EventsActivitiesTests` (7: i turni, la
     conservazione, le statistiche, la copia, la mail, il trigger in UTC). Il giro completo `web/e2e/full/events-m4c-round.spec.ts` (slug
     `evt-test-e2e-e17-…`).
- **Scelte e scostamenti** (nota nuova `decisions/2026-10-15-le-attivita-e-la-conservazione-breve.md`, **decisa** da Carmine sull'[issue
  #267](https://github.com/SkyMistery/Ivao-Italy-Hub/issues/267#issuecomment-6215521232): (A) l'area `EventBookings` delle attività, (A)
  un'attività con posti non si elimina, (B) l'audit della conservazione con una piccola fase del nucleo prima, **E10s**, dopo la quale E17 si
  mette in coda e chiama da `events-retention`): le letture 1–22 della nota.
  **Una lettura in più del design**: le liste dello staff rileggono le somme dalle statistiche (lettura 20), perché «le somme restano»
  sia vero anche sulla pagina prima della scheda «Statistiche» di E13a. **`events-release` resta com'è**: il suo fuso (la riga di E10j) lo
  dice E4d (#263, diretta su `main`, con `EventsJobTriggersTests`), che arriva con `main`.
- **Test condivisi toccati** (i casi del piano): `ErasureTests` (le tre colonne di persona). **Test del modulo di fasi prima, cresciuti
  con la forma**: le due righe dell'anteprima in `EventsErasureTests` (E8b) ed `EventsRegistrationsTests` (E16), i posti in
  `EventsTestRows`, `activities` nelle fixture di `PublicEventDto` (`EventHead.test.tsx`, `public.test.tsx`, `titlesAndEmptyLists.test.tsx`,
  lo smoke `events-public.spec.ts`).
- **Gli endpoint scritti a mano** (piano §16.6): due verbi del membro, prendere e ridare un posto.
- **Trovato dal giro completo, dopo il merge di E12**: la pagina «Nuova attività» si rompeva appena aperta, perché dopo **E10p** `SchemaForm`
  disegna un istante solo con il fuso della divisione accanto (`division={{ defaultLocale, timezone }}`, come il form delle postazioni), e
  nessun test disegnava il form; ora lo passa, e lo prova il vitest `activityForm.test.tsx`. ⚠️ **Un `e2e:full` che gira mentre si fa un
  merge** cade sulle spec che leggono `locales/<lang>/events.json` con i marcatori di conflitto: un giro va rifatto, a file fermi.
- **Non fatto**: **il rapporto di chiusura di M4**: M4b non è chiusa (E12 in coda, E13a–E15b da fare).

**Dopo la revisione** (16 ottobre 2026, sulla #271: [i rilievi del revisore][rv271] e [la risposta di Carmine][a271] — sì alla lettura 7, sì alla
11 come limite accettato della risposta 2A, sì alla 13, scritte nella nota):

1. **Le liste leggono le statistiche solo quando la conservazione è girata** (punto 1): oltre la data, con le statistiche **e senza più
   iscrizioni né posti** (`InPersonRetention.RetiredAsync`); E13a scriverà le statistiche alla fine dell'evento, e fino al giro del mese
   le righe sono quelle vere. Il test della conservazione scrive prima le statistiche a zero e trova le somme delle righe.
2. **«Ridai» un posto prende il blocco dell'iscrizione**, come ogni cambio dei posti del membro, e **il ritiro rimette il `catch`** di
   `DbUpdateConcurrencyException` che `main` aveva (punto 2): due test con una transazione tenuta, `ASeatGivenBackWhileItsMemberWithdrawsIsNotFound`
   (la richiesta aspetta sul blocco dell'iscrizione) e `AWithdrawalWhileASeatIsGivenBackPastTheLockIsNotFound` (404, non 409).
3. **Eliminare un'attività** mentre qualcuno prende un posto risponde `activityHasSeats`: la `Delete` salva da sé e traduce il rifiuto della
   chiave (`DatabaseErrors.StillReferenced`, punto 3).
4. **Spostare o accorciare l'evento** oltre una sua attività è rifiutato (`events:errors.eventActivitiesOutside`, su `startsAtUtc` o
   `endsAtUtc`, punto 4); un'attività cambiata così che un posto ne esca è rifiutata sul campo che lo sposta (`fromUtc`, `toUtc`, `slotMinutes`).
5. **Un istante senza fuso** mandato dal client si legge in UTC (`MemberSeats.Utc`, punto 5).
6. **Un evento che fallisce nella conservazione** è scritto nel log e lasciato al giro dopo, gli altri vanno avanti (punto 6, come
   `events-roster`).
7. **La forma della riga di un turno e «UTC»** stanno nei file di lingua (`mail.events.registrationReceived.seatLine`, `…seatLinePlace`, punto 7).
8. **I test mancanti** (punto 8): il posto dopo l'inizio e su un evento annullato, ridato dopo l'inizio e da un evento annullato; l'attività
   cambiata così che un posto ne esca. `EventsActivitiesTests` passa a 13. **Provato al contrario**, ognuno sul codice di prima: i due della
   corsa, l'eliminazione (500), lo spostamento (200), le statistiche (0 invece di 2).

[rv271]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/271#issuecomment-6219791583
[a271]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/271#issuecomment-6219830164

## Le correzioni della fase di test

### #314 — Il tetto delle prenotazioni di un membro in un evento

**Che cosa** (issue #314, `major`; nota `2026-11-01-il-tetto-delle-prenotazioni`): Carmine vuole un massimo di slot che un membro
prenota in un evento, di divisione, predefinito 5, con una rotazione che conta una ([la risposta][a314f]). Branch
`fix/events-booking-cap`, `--no-track` da `main` a `b12ec725`, una PR con «Closes #314».

**Com'è andata** (1 novembre 2026):

- **L'impostazione** `maxBookingsPerEvent` (5, da 1 a 200) in `EventsSettings`, nel form generato dopo `bookingGapMinutes`, i testi in
  `locales/{it,en}/events.json` (dal modulo con `i18n:sync`), la riga in `docs/FORKING.md`. Nessuna colonna: l'evento non ha un suo numero.
- **La regola** in `Bookings/BookingCap.cs`, pura, e **i tre verbi** di `PilotBookings` che la leggono sotto il blocco del pilota, dopo
  i limiti di chi non vola, con le prenotazioni della stessa richiesta: un pubblico, ogni tratta di una rotazione (la prima nuova fa
  crescere il conto, le altre no), un privato e la sua partenza collegata (due). Il rifiuto è `events:errors.bookingMaxPerEvent`.
- **Uno scostamento dalla risposta**: nessuno; **due scelte** che la risposta non diceva (§4 della nota: chi ha i limiti ha tutti e due i
  tetti; arrivo e partenza collegata sono due), [chieste sull'issue][q314f] con la (A) nel codice, poi **decise** da Carmine il 1 novembre
  con la (A) di tutti e due ([la risposta][b314f]): nessuna riga cambiata.
- **I test**: `EventsBookingCapTests` unitari (3: il valore e il suo intervallo, il conto, il rifiuto al confine e con un tetto
  abbassato) e d'integrazione (5: i pubblici con il ritiro, la rotazione intera e a tratte, il privato con la partenza collegata, due
  prenotazioni nello stesso istante con una transazione tenuta sul blocco del pilota, il pilota con i limiti nei due casi). VID 761340–761341.
  **Provati al contrario**: con `PilotBookings.cs` di `main` i 5 d'integrazione sono rossi (le prenotazioni oltre il tetto nascono).
  Le classi Events d'integrazione con `ErasureTests` 180 verdi, i test unitari 1474, vitest 868 (`--maxWorkers=2`), typecheck, lint,
  prettier, `i18n:check`, il core-guard locale, il restore con l'audit (`--force --no-http-cache`, nessun avviso) ed `e2e:full` sul
  banco 5159 (`ivaohub_e2e_fix314`, dietro il lock di Mailpit): 81 passati. **Non verificato**: le pagine del pilota nel browser con il
  rifiuto nuovo (la frase sta dove sta ogni altro rifiuto di uno slot); il form delle impostazioni a occhio.

**Nella stessa PR, il punto 2 dell'issue #322** (il blocco del pilota, dalla revisione del codice, lotto 6; lasciato dalla correzione della
#322 perché sta nello stesso file): tre richieste dello stesso pilota quasi insieme — la seconda non trova prenotazioni e aspetta la riga
dell'evento dietro la prima, la prima salva, una terza trova quella prenotazione e la blocca — e la seconda e la terza leggevano le stesse
prenotazioni insieme. `LockThePilotAsync` ora, avuta la riga dell'evento, riprende il `FOR UPDATE` della prima prenotazione del pilota,
come l'issue indicava. Il test `EventsBookingsTests.ARequestThatWaitedForTheEventLocksThePilotsFirstBookingAgain` tiene la riga dell'evento,
salva la prima prenotazione, la blocca con una seconda scritta, e lascia andare l'evento: **rosso su `main`** (la richiesta non aspetta,
alla seconda attesa del test), verde con la correzione. Nessuna nota: è un difetto, e la direzione è quella dell'issue. Con le due
correzioni insieme, **la suite d'integrazione intera, senza filtro e da sola: 746 verdi**.

[a314f]: https://github.com/SkyMistery/Ivao-Italy-Hub/issues/314#issuecomment-6269204922
[q314f]: https://github.com/SkyMistery/Ivao-Italy-Hub/issues/314#issuecomment-6550988239
[b314f]: https://github.com/SkyMistery/Ivao-Italy-Hub/issues/314#issuecomment-6555196512

## La fase 8: il Gate Manager e l'elenco degli eventi

Il design è `15-design-fase-8.md`, approvato da Carmine il 26 dicembre 2026 (#589); le fasi e le dipendenze sono nel suo §11.

### 8.1 — L'elenco degli eventi

Design 15 §7, §12 risposte 6 e 7. Branch `m4/8.1-events-list`, da `main` a `7333da6b`. Nessuna migrazione, nessun endpoint, nessun file del
nucleo, nessuna nota nuova.

**Com'è andata** (26 dicembre 2026):

- **Il server**: `PublicEventCardDto` guadagna `BookingOpensAtUtc`, `FreeSlots` e `SeeksControllers`, e `EventListProvider` li manda. Gli slot
  liberi sono una query sola per tutte le schede (solo gli eventi con le prenotazioni aperte, `BookingRules.EventClosed`; gli slot ancora da
  venire, `BookingRules.StillToCome`; quelli che nessuna prenotazione nomina). «Cercansi controllori» è `AtcRules.IsOpen`: prima le regole
  sulla riga, poi una query sola dice quali di quegli eventi hanno una postazione. Se nessuna scheda ha prenotazioni aperte o un roster, le
  query non partono.
- **La pagina**: due schede nell'indirizzo; `screens/NextEvent.tsx` è la testa grande, `EventCards` ha i pezzi in comune (`CardBadges`,
  `CardAirports`, `CardFacts`); le regole sono funzioni pure (`nextEvent`, `myEventIds`, `narrowCards` in `cards.ts`, `untilStart` in
  `bookingTimes.ts`, `eventsPublicTab` in `schemas.ts`).
- **Le scelte che il design non diceva**, della sessione:
  1. **il numero vuoto**: `FreeSlots` è nullo se le prenotazioni non sono aperte **e** se non resta nessuno slot da venire. «Slot esauriti»
     vuol dire che quelli che restano sono tutti presi, mai che la serata è finita. Un arrivo privato conta fino alla sua ora allo scalo,
     come lo offre la pagina dell'evento;
  2. **«Oggi alle 18:00 LT»**: il giorno e l'ora della testa sono quelli della divisione, con la sigla; la riga degli orari sotto dice UTC e
     ora della divisione per intero. I giorni sono di calendario, non di ventiquattro ore;
  3. **`bookingOpensAtUtc` sulla scheda**, che il §7 non nomina: serve alla testa, che prima dell'apertura mostra il conto alla rovescia della
     pagina dell'evento (`BookingOpening`), e all'apertura rilegge le schede;
  4. **i filtri valgono per le due schede**, «Solo i miei» compreso (`?mine=true`); un visitatore con quell'indirizzo vede tutto. Finché le tre
     letture non sono arrivate la pagina aspetta, e se una fallisce lo dice, invece di scrivere «nessuno»;
  5. **passare di scheda scrive sempre `tab`**: un indirizzo che tiene il mese del calendario riaprirebbe il calendario;
  6. **«In corso» detto una volta**: con l'evento in corso la testa non ripete lo stato;
  7. **solo annullati**: niente testa, restano le schede.
- ⚠️ **Il foglio di stile di Atmosphere viene dopo il nostro** e ridice `.flex-1` e `.flex-col`: `@view-sm:flex-none` e `@view-md:flex-row` non
  vincono. Visto a schermo, non dai test. La testa è una griglia, i filtri usano `@max-view-sm:flex-1`. E l'`H2` di Atmosphere ha un margine
  sopra quando non è il primo figlio.
- **L'aspetto** l'ha approvato Carmine il 26 dicembre, sulle schermate mandate in chat (largo e telefono, con e senza banner, visitatore e socio,
  evento in corso col tema scuro, calendario), disegnate con eventi inventati e l'API finta.
- **Le prove**: d'integrazione `EventsPublicTests.TheCardsSayTheFreeSlotsWhileTheBookingsAreOpenAndWhetherControllersAreSought` (sette eventi:
  aperto, tutto preso, prenotazioni più tardi, senza slot, in corso, in corso con gli slot passati, annullato; visitatore e membro leggono lo
  stesso); unitario `BookingRules.StillToCome` contro `IsOpen`; nel browser `publicEvents.test.tsx`, `cards.test.ts`, `bookingTimes.test.ts`,
  `schemas.test.ts` e la smoke `events-public.spec.ts` (le due schede, il link di prima, il telefono a 375 pixel). I comandi con i loro numeri
  stanno nella PR.
- **Visto e non toccato**: col tema scuro l'interruttore spento di Atmosphere si vede appena, qui come negli altri form.

### 8.3 — I parcheggi degli aeroporti

Design 15 §2.2–§2.4, §3 (solo `evt_stands` ed `evt_aircraft_sizes`), §4, §6 (solo `/staff/events/stands`), §8–§11; note
`2026-12-26-i-parcheggi-dal-sector-file` e `2026-12-26-chi-assegna-i-gate-e-dove-stanno`. Branch `m4/8.3-stands`, da `main` a `19c96edb`.
Migrazione `AddStands`, additiva. Nessun file del nucleo, nessuna nota nuova.

**Com'è andata** (28 dicembre 2026):

- **Il server** (`src/IvaoHub.Modules.Events/Stands/`): `AirportStand` e `AircraftSize` dal motore CRUD; `StandUpdating` (l'aggiornamento
  dalla fonte), `StandLoading` (la tabella), `StandAccess` (che cosa può chi legge su un aeroporto, chiesto all'unico handler su un parcheggio
  come sarebbe), `AircraftSizing` (la dimensione di un aereo: quella dello staff, o la stima, e dice quale). Il lettore della tabella
  incollata è diventato uno per slot e parcheggi, `Staff/PastedTable.cs`; `SlotSheet` ne è un involucro e i suoi test non cambiano.
- **La schermata** (`screens/stands.tsx`, `standSource.tsx`, `standTable.tsx`, `aircraftSizes.tsx`): l'elenco con i filtri, e tre pagine su un
  aeroporto solo, che sta nell'indirizzo.
- **Le lettere A–F**, che il design lasciava da ricontrollare (§13): lette in **EASA CS-ADR-DSN Issue 7** (ED Decision 2025/004/R), CS
  ADR-DSN.A.005, tabella A-1: sotto i 15, 24, 36, 52, 65 e 80 m. La lettera dipende **solo dall'apertura alare**; nell'Issue 4 contava anche
  la carreggiata del carrello. La pagina di SKYbrary ha risposto 403.
- **Le scelte che il design non diceva**, della sessione:
  1. **Il nome** ha al più 32 caratteri, quanti ne tiene `evt_slots.stand`, ed è ASCII senza `, ; |`, i segni degli elenchi. Un nome della
     fonte che non ci sta è **lasciato fuori con il suo motivo**, come ogni altra riga; il più lungo oggi ne ha nove;
  2. **la conferma rimanda l'impronta** di quello che si è visto. Il server rilegge la fonte: se è cambiata, o se qualcuno ha già
     confermato, risponde 409 e non scrive niente;
  3. **una fonte che non dà neanche un parcheggio non cambia niente**: un file tutto sbagliato segnerebbe come sparito un aeroporto intero;
  4. **un parcheggio scritto a mano che la fonte ha** diventa suo: prende la posizione e tiene le regole. Sono un gruppo a parte;
  5. **«spostato» vuol dire di almeno un decimo di metro** (sei decimali di grado), e la pagina dice di quanti metri;
  6. **la tabella si scarica in XLSX e non in CSV**, con le celle di testo: un foglio di calcolo italiano fa di `12.345678` dodici
     milioni, e di `01` fa `1` (26 nomi veri cominciano con zero). Il server dice le celle, il browser fa il foglio con SheetJS, che c'era già.
     La posizione è scritta `N12.345678`; quella di un parcheggio della fonte è vuota, e scriverla è un errore sulla riga;
  7. **gli elenchi si separano con `|`** (o con le virgole), non con la `/` degli slot: due nomi veri la contengono;
  8. **`1` trova `01`** se è l'unico, e mai se è ambiguo;
  9. **un nome che non c'è è un errore**, salvo accendere «Aggiungi i parcheggi che non ci sono»: un refuso non crea un parcheggio. Una
     colonna lasciata fuori non cambia niente, e una tabella non elimina mai;
  10. **il FIR** lo copia il server alla creazione. Se la rete sposta l'aeroporto, la correzione di un parcheggio tiene il FIR che c'è;
     l'aggiornamento e la tabella, che li scrivono tutti, li portano a quello nuovo, e chiedono il permesso su tutti e due;
  11. **eliminare un parcheggio** lo toglie anche dalle incompatibilità degli altri. L'incompatibilità si scrive su uno dei due, e **chi la
     legge (8.4) la legge nei due versi**;
  12. **lo staff di un FIR non legge le dimensioni degli aerei**: la riga non ha un FIR, e la lista generata risponde 403. La seconda scheda
     non c'è per loro. Il tabellone (8.5) userà `AircraftSizing`, che non chiede permessi.
- **L'aspetto** l'ha approvato Carmine il 29 dicembre, in chat («Vanno bene»), sulle schermate mandate il 28: largo e telefono, duecento
  parcheggi inventati, l'API finta.
- **Che cosa ha cambiato la revisione del master** (29 dicembre, sulla #600), tutto nel modulo:
  - **il campo dell'aeroporto e la pagina dicono sempre lo stesso** (`useAirportField`, `standPaths.ts`). Il form dice che cosa è scritto 150 ms
    dopo l'ultimo tasto, la domanda al server parte dopo 300 e la risposta arriva dopo ancora: scrivendo un codice e uscendo col Tab, il
    campo diceva un aeroporto e la tabella andava all'altro. Ora vale l'ultimo codice intero **offerto dal server**, confrontato a ogni
    disegno, e finché il campo dice altro quello che sta sotto è nascosto, senza perdere ciò che ci si era incollato;
  - **in «Nuovo parcheggio» un pezzo di codice è una ricerca**: non si offre più da solo e non si chiede più al server che aeroporto è;
  - **un CSV va al server com'è**: SheetJS indovina il separatore dal segno più frequente, il server lo legge dall'intestazione, e una nota
    con due virgole spezzava una tabella di punti e virgola. SheetJS legge solo le cartelle di lavoro;
  - **lo stesso file corretto si può scegliere di nuovo**: il campo del file si svuota a ogni scelta;
  - **un aeroporto spostato di FIR** lo dice (`StandAirportDto.MovedFir`), e il capo del FIR nuovo può già aggiungere un parcheggio
    (`CanAdd`): prima leggeva che i parcheggi li scrive lo staff del suo FIR, senza un tasto;
  - **un aeroporto sconosciuto, una lettura fallita e un file che non si può preparare** si dicono.
- **Da portare nel nucleo un giorno**, una PR a sé: le due letture di aeroporti e tipi di aereo mentre si scrive, uguali a quelle di
  `flightops/api.ts`, e `saveFile`, uguale a quella di `features/content/ClaudeDownload.tsx`. Il loro posto è `web/src/shared`.
- **Due letture in più di quelle del §6**: `GET /api/events/stand-airports` e `/{icao}`, che servono prima che ci sia un parcheggio (gli
  aeroporti del filtro, se c'è una fonte, di chi sono i parcheggi). Con queste un aeroporto senza FIR **dice perché** non si scrive.
- **Test di altre fasi toccati**, perché elencano i permessi e i grant uno per uno: `EventsArchitectureTests`, `EventsSettingsTests`,
  `EventsSkeletonTests`, `EventsAtcTests` (il capo di un FIR ha ora anche i parcheggi), `ErasureTests` (quattro colonne nuove).
- **Visto e non toccato, del nucleo**: sul telefono la barra laterale del back office è aperta e prende metà schermo, e i numeri di pagina di
  `DataList` sporgono di 56 pixel. Vale per ogni lista dello staff.
- **Visto e non toccato, nei test**: tre test di altre fasi dipendono dall'ordine delle classi, che cambia con la cartella.
  `DataBlockEndToEndTests` semina LIRF senza coordinate e non lo toglie, e due di `EventsReportsTests` dopo di lei sono rossi (si ripete con
  le due classi da sole); `ContactsAndNotificationsTests.NotificationRetriesThenGivesUp` è rosso se prima restano più di 50 notifiche in
  coda. Da sole le classi sono verdi.

### 8.4 — I gate dei voli di un evento

Design 15 §1, §3 (`evt_stand_assignments`, `evt_stand_closures`, `evt_events.gates_published_at`), §4, §5.1, §5.2, quello che §5.4 e §5.5
chiedono al gate che vale, §6 (`/staff/events/gates` come elenco e la scheda «Gate»), §8–§11; nota
`2026-12-26-chi-assegna-i-gate-e-dove-stanno`. Branch `m4/8.4-stand-assignments`, da `main` a `75ce7fb9`. Migrazione `AddStandAssignments`,
additiva. Nessun file del nucleo.

**Com'è andata** (29 dicembre 2026):

- **Il server** (`src/IvaoHub.Modules.Events/Stands/`):
  - `GateInForce`, **la funzione sola** del gate che vale: dove passa un volo (`Calls`), se un'assegnazione conta ancora (`Counts`), quale gate
    per chi legge (`Of`). `SlotGates` legge le righe che le servono, due query per qualunque numero di slot. La chiamano le cinque letture
    del §1: `PublicEvents`, `PilotBookings`, `EventsMail` (il promemoria), `StaffBookings`, `BookingsExport`;
  - `GateRules`, funzioni pure: `Turnarounds` (quale arrivo e quale partenza sono una sosta sola) e `AirportGates` (l'occupazione e gli avvisi,
    anche «se questo volo stesse lì»). Niente è salvato;
  - `GateBoards` legge un evento, o una pagina di eventi, con lo stesso numero di query; `GateReading` lo dà a chi legge, senza chi ha
    prenotato; `GateSaving` è quello che un salvataggio chiede alle altre righe; `GateEndpoints` le due risorse del motore e le letture.
- **La schermata** (`screens/gates.tsx`, `gateForms.tsx`, `gateWords.ts`, `gatePaths.ts`): la sezione, l'elenco dei voli di uno scalo con la
  lista generata, il form di un gate e quello di una chiusura. Lo scalo e il filtro stanno nell'indirizzo.
- **Le scelte che il design non diceva**, della sessione:
  1. **Un gate scritto a mano è confermato**: scriverlo è dirlo. Lo stato non è nel form; salvare una riga proposta la conferma. Solo la 8.6
     scriverà righe `Proposed`;
  2. **uno slot privato libero non è un volo**, e nell'elenco non c'è: è un orario. Compare quando qualcuno lo prenota. Un volo privato che
     viene da un altro scalo dell'evento ha due gate, come uno pubblico;
  3. **il form rimanda la prenotazione per cui il gate è stato scelto**. Se nel frattempo il pilota si è ritirato, o ne è arrivato un altro
     con un altro aereo, il salvataggio è rifiutato e dice perché;
  4. **il prossimo salvataggio toglie i gate che non contano più**, ma solo quelli che chi salva può scrivere: il capo di un FIR non è fermato
     da una riga vecchia di un altro FIR, che resta (e non conta) finché passa chi può;
  5. **un arrivo e la sua partenza sono una sosta sola solo sullo stesso parcheggio**. Se i gate sono diversi, o ne manca uno, ognuno tiene i
     suoi minuti. Lo stesso aereo non è mai in conflitto con sé stesso, e agli altri è detto una volta;
  6. **i 10 minuti valgono fra due voli dello stesso parcheggio**; per uno incompatibile conta solo se gli orari si toccano;
  7. **dove l'hub non conosce nessun parcheggio** la pagina lo dice una volta, e nessun volo ha l'avviso «non c'è». Due voli con lo stesso nome
     sono un avviso anche lì;
  8. **su un evento annullato o finito non si scrive**, come per l'ATC;
  9. **una chiusura è di un parcheggio che c'è**: a differenza di un gate, su un nome sconosciuto non chiuderebbe niente;
  10. **l'elenco degli eventi mostra quelli con almeno uno scalo che chi legge può vedere**. Per un capo di FIR gli altri sarebbero righe vuote;
  11. **eliminare un evento** toglie gate e chiusure una riga alla volta, nel registro; eliminare uno slot li porta via con la chiave, perché chi
     lo elimina può non avere `EventGates`. ⚠️ Anche una tabella degli slot **ricaricata al posto di quella di prima** elimina gli slot liberi,
     e quindi i loro gate;
  12. **l'ora è scritta senza il giorno** quando è quello dell'inizio: sessanta voli sono sessanta righe corte.
- **Le deviazioni dal design**:
  - **quattro letture a mano invece di tre** (§6): la quarta è un volo con i parcheggi offerti, ognuno con gli avvisi che avrebbe. Nel tabellone
    sarebbe una matrice di voli per parcheggi;
  - **`gatesVisibleHours` nasce con la 8.7**, che lo legge: prima sarebbe un campo delle impostazioni che non fa niente. Gli altri tre ci sono;
  - **un'assegnazione non ha una chiave verso l'evento**, solo verso lo slot, che va via con l'evento: una in più prenderebbe a ogni gate un
    lock sulla riga dell'evento, quella dove si mettono in fila le prime prenotazioni.
- **Che cosa legge il pilota fino alla 8.7**: il gate della tabella degli slot, e **subito la correzione** che lo staff conferma sopra quel gate; un gate dato a un volo
  che non ne aveva resta nascosto fino alla 8.7. Il §5.4 e il §11 del design dicevano due cose: ha deciso Carmine, nella nota nuova
  `2026-12-29-il-gate-corretto-si-vede-subito`.
- **L'aspetto** l'ha approvato Carmine il 29 dicembre, in chat («Va bene»), su cinque schermate, larghe e da telefono: sessanta voli e quaranta
  parcheggi inventati, con ogni tipo di avviso.
- **Il nominativo di un volo privato si legge** nella sezione, anche da chi ha solo `EventGates`: senza, il volo non si riconosce, e la
  proposta ne leggerà la compagnia. È un dato scritto dal pilota (`[ErasedWith]`), ma non dice chi è; il VID e il nome non ci sono, e un test
  guarda il JSON di ogni lettura.
- **Test di altre fasi toccati**, perché elencano colonne e azioni una per una: `EventsDuplicationTests` (`GatesPublishedAt` non si copia),
  `EventsActionsTests` (`canReadGates`), `EventsAtcTests` (il menu del capo di un FIR), `ErasureTests` (quattro colonne), `EventsRetentionTests` (i gate dati a una prenotazione).
- **Visto e non toccato**: `OutboundLimitTests.ABodyThatHangsIsNoAnswer(AzureTranslator)` è rosso ogni tanto (due volte su cinque, atteso 1, avuto
  0), quando la macchina è carica; da solo è verde. La barra laterale sul telefono è di un'altra sessione (`fix/staff-on-a-phone`).
- **Dopo la lettura del master** (29 dicembre 2026, `main` unito a `9de837c9`, con la #604):
  1. **lo slot dice quando il suo stand non conta più**: la riga dello slot porta `confirmedGate`, dal server (`SlotGates.ConfirmedAsync`), una
     colonna accanto allo stand e un avviso sopra il form. Prima chi scriveva B15 nella tabella non sapeva che tutti leggevano B14;
  2. **il primo gate dato sopra uno del foglio dice quale ha letto** (`sheetGate`): se nel frattempo il foglio è cambiato, il salvataggio è
     rifiutato (`events:errors.gateSheetChanged`), perché da lì in poi quello del foglio non conta. Due persone sullo stesso gate le ferma
     già `row_version`. Il form si riapre se il foglio letto di nuovo è diverso;
  3. **una chiusura sta al suo scalo**, qualunque cosa dica l'indirizzo;
  4. **chi legge un evento solo** (un grant su una riga) è mandato alla pagina di quell'evento, e per gli altri alla sezione: `readsEvent`,
     usato anche da `atcHome`, che aveva lo stesso difetto da prima;
  5. **i numeri di un evento contano i voli**: uno fra due scali dell'evento è uno, e uno a ciascuno dei due scali;
  6. **un rifiuto si legge**: una chiusura eliminata, uno scalo di un altro FIR e un evento non leggibile erano pagine bianche;
  7. **una chiusura a cavallo della mezzanotte** dice i giorni anche nell'avviso;
  8. **dopo un salvataggio** si rilegge anche il blocco `events.myEvents`;
  9. **le parole che si confermano** prima di eliminare o sostituire gli slot liberi dicono che vanno via anche i gate, chiunque li abbia dati;
  10. **i test che mancavano**: `gateOfAnotherFir`, `closureElsewhere`, il rifiuto preciso (e niente di cambiato) di un'eliminazione su un evento
      annullato o finito, le query dell'elenco degli eventi, lo scalo cambiato dalla tendina, la chiusura con un altro scalo nell'indirizzo.
- **Non coperto**: chi cambia lo stand nella tabella mentre un gate confermato c'è già lo scrive, e l'avviso lo dice; non è fermato.

### 8.5 — Il tabellone dei parcheggi

Design 15 §5.1, §5.2, §6; nota `2026-12-26-il-tabellone-dei-gate`. Branch `m4/8.5-stand-board`, da `main` a `33b8ca5f`. Web, e un
campo solo del server; niente migrazione, nessun componente nel nucleo.

**Com'è andata** (30 dicembre 2026):

- **`StandBoard`** (`screens/StandBoard.tsx`), il componente: riceve dati, filtri e indirizzi, e non chiama niente. **`standBoardLayout.ts`** è
  la funzione pura che dice dove va ogni blocco; **`airportStands.tsx`** lo mette nella pagina; `StandBoardSample.tsx` è il campione della
  galleria. In `gates.tsx` cambiano una riga per il tabellone e il posto del filtro dell'elenco.
- **Il campo del server, `GateFlightDto.stand`**: la fase era solo web, e l'eccezione l'ha detta il master il 30 dicembre 2026. `gate` è il nome
  scritto nel foglio («1», «b12»), e solo gli avvisi lo leggevano come il parcheggio che è («01», «B12»): sul tabellone sarebbero stati due
  righe. `AirportGates.StandOf` lo dice, e la regola resta scritta una volta.
- **Una richiesta sola** per il tabellone e l'elenco (`gateBoardQuery`); `gateFlightsQuery` ne fa una pagina di lista. Cambiare il filtro
  dell'elenco non chiede più niente al server.
- **Le scelte che il design non diceva**, della sessione:
  1. **l'elenco dei voli resta sotto il tabellone**, non al suo posto: dice le stesse cose a chi non lo vede, e il suo filtro («senza gate»,
     «con un avviso») è sceso accanto a lui, perché sopra sembrava filtrare il tabellone;
  2. **la parola è «Avviso»**, non «conflitto»: è quella dell'elenco e dei suoi numeri, e vale anche per un aereo troppo grande o un nome
     sconosciuto. Un blocco proposto con un avviso mostra l'avviso; che è una proposta lo dicono il nome accessibile e il suggerimento;
  3. **una sosta sola è un blocco con due link**, l'arrivo all'inizio e la partenza alla fine: ognuno apre il gate del suo volo, che sono due
     righe diverse nel database;
  4. **due occupazioni che si toccano stanno su due righe** dello stesso parcheggio, che diventa più alto;
  5. **un blocco è largo almeno come mezz'ora**, per leggere nominativo e parola; se dura meno, una striscia sotto è lunga quanto i suoi minuti
     veri, e quello dopo va sulla riga sotto;
  6. **i filtri del tabellone stanno nell'indirizzo** (`stands`, `standSize`), e i form ci tornano: chi assegna venti gate di seguito non
     li rimette venti volte. Vale anche per `show`, che prima si perdeva;
  7. **un gate che non è fra i parcheggi** ha una riga in fondo, «Non è un parcheggio»;
  8. **una chiusura** è un tratteggio alto tutta la riga con la sua parola, cliccabile; un parcheggio chiuso sempre lo dice accanto al nome;
  9. **le ore coprono l'evento** e tutto quello che occupa un parcheggio prima o dopo; il giorno è scritto dove comincia, se sono più d'uno.
- **L'aspetto** l'ha approvato Carmine il 30 dicembre 2026, in chat («Va bene così»), su quattro schermate: una serata oltre la mezzanotte con ogni
  stato, il tema scuro, 192 parcheggi con 150 voli, i voli senza gate.
- **Chi non vede il tabellone**: ogni blocco è un link il cui nome dice tutto (volo, parcheggio, ore, stato, tratta, aereo, avvisi); il primo
  Tab offre «Salta il tabellone», che porta all'elenco.
- **Misurato**, 192 parcheggi e 150 voli, build di produzione, Chromium su questo PC: circa 200 ms per disegnare il tabellone, 300 con
  l'elenco; lo stesso a ogni cambio di filtro. Con la macchina carica, il doppio. 2260 nodi: nessuna finestra virtuale.
- **La stampa** costava poco: esce intera, larga quanto il foglio; la barra laterale e il titolo della pagina escono anche loro, e non sono
  di questa fase. Un evento molto lungo si stampa coi blocchi stretti.
- **Trovato provando**: ciò che è `sticky` dentro il tabellone passava sopra il titolo della pagina: serve `isolate` sulla scatola che scorre.
- **Dopo la lettura del master** (30 dicembre 2026): una chiusura che comincia negli ultimi minuti del tabellone sporgeva dal bordo destro; ora le ore
  contano anche lei, e il tabellone si allunga di un'ora.
- **Insieme alla 8.6**, unita qui: una sola `gateBoardQuery` per tabellone, elenco e proposta; i tasti della proposta stanno sopra il tabellone; i voli
  rimasti senza gate tornano alla pagina coi suoi filtri. `events-gate-proposal.spec.ts` guarda il tabellone dopo ogni passo: la proposta, una
  chiusura fatta da un altro, «Conferma tutti», e un gate scritto nella tabella degli slot al posto di una proposta.

### 8.6 — La proposta dei gate e la conferma

Design 15 §5.3, §6 (i due tasti e il numero in `events.staffQueue`), sopra §5.1–§5.2; nota `2026-12-26-chi-assegna-i-gate-e-dove-stanno`.
Branch `m4/8.6-gate-proposal`, da `main` a `33b8ca5f`, insieme alla 8.5. Nessuna migrazione, nessun file del nucleo, nessuna nota nuova.

**Com'è andata** (30 dicembre 2026):

- **Il server** (`src/IvaoHub.Modules.Events/Stands/`):
  - `GateProposer`, **la funzione pura**: un parcheggio per ogni volo senza gate, o il perché. Che cosa non andrebbe lo chiede ad `AirportGates`,
    le stesse regole che la pagina mostra, con i gate dati fino a lì (`With`): così la proposta non porta mai un avviso suo;
  - `GateProposals` scrive e conferma; `GatesToConfirm` conta per `events.staffQueue`; `GateProposalEndpoints` ha i due verbi,
    `POST /api/events/gates/events/{id}/airports/{icao}/propose` e `/confirm`.
- **La schermata**: `screens/gateProposal.tsx`, una riga sola in `gates.tsx`. Il form di un gate proposto lo dice, e il suo tasto è «Conferma».
- **Le misure**, su 150 voli e 192 parcheggi, in Debug su questa macchina: la funzione **circa 18 ms**; il verbo della proposta **391 ms e 17
  comandi** (150 righe scritte, con il loro registro), la conferma di tutti **244 ms e 17**, una proposta che non cambia niente **9**. Con 2 voli
  sono 11, 11 e 9: le letture non crescono con i voli, crescono i blocchi di righe scritte. Le scrive nel log
  `AWholeEveningIsProposedAndConfirmedInAFewCommands`.
- **Le scelte che il design non diceva**, della sessione:
  1. **«Conferma tutti» rimanda un'impronta** (`proposalFingerprint`, l'unico campo nuovo della lettura di uno scalo), come l'aggiornamento dei
     parcheggi, e non le `row_version`. L'impronta è di **tutto quello che la pagina mostra** dei voli proposti: gate, orari, aereo, prenotato o
     no, avvisi. Uno slot spostato, una prenotazione o una chiusura non toccano la riga del gate, ma possono farne un conflitto che chi preme non
     ha visto. Se è cambiata, 409 e non se ne conferma nessuno;
  2. **un volo si conferma salvandolo nel suo form**, che la 8.4 aveva già: nessun terzo verbo;
  3. **due persone insieme**: la lettura è una fotografia sola (`REPEATABLE READ`), e chi scrive per secondo trova la chiave
     `(slot_id, airport_icao)` o la `row_version` dell'altro. 409, e niente a metà. Nessun lock sulla riga dell'evento, per la ragione della 8.4;
  4. **premere due volte non scrive due volte**: una proposta uguale a quella che c'è non si tocca;
  5. **un volo il cui aereo è già su un parcheggio** scritto dallo staff va prima di tutti, anche dei più grandi: ha un posto solo possibile. Se lì
     non ci sta per tutta la sosta resta senza gate, e lo dice: spostare un aereo lo decide lo staff. Se il parcheggio non ha una dimensione, o è un
     nome che l'hub non conosce, il motivo è un altro: non si può controllare. L'uso del parcheggio non lo ferma, perché ce l'ha messo lo staff;
  6. **di una sosta conta l'aereo più grande** delle due tratte, e la compagnia di una qualunque delle due;
  7. **un aereo di cui nessuno sa la dimensione** non ha proposta: nessun parcheggio si sa abbastanza grande;
  8. **la compagnia sono le tre lettere prima di una cifra**: una marca come `XABCD` non è una compagnia;
  9. **un gate scritto nel foglio dopo la proposta** vince: «Conferma tutti» e la coda lo saltano, e la proposta dopo toglie la riga. Nell'elenco
     fino ad allora si legge «Proposto», come la 8.4 e un suo test volevano, e «Proponi i gate» resta acceso;
  10. **i motivi non si salvano**: sono la risposta del tasto. Uscendo dalla pagina si perdono, e ripremere li ridice;
  11. **la proposta toglie le righe che non contano più** solo nel suo scalo, dove possono occupare una chiave. Una di un altro FIR resta, e il volo
      dice che c'è;
  12. **la coda porta allo scalo** del primo gate da confermare (`gatesAirport`), e conta dove chi legge scrive sia nel FIR che lo scalo ha oggi, sia
      in quello con cui il gate è stato dato: gli stessi due che chiede «Conferma tutti».
- **Che cosa resta possibile**: un gate dato a mano a un **altro** volo, sullo stesso parcheggio e nello stesso istante della proposta, non tocca le
  stesse righe e non dà 409. Diventa un avviso nella pagina, come ogni conflitto (§5.2).
- **Dopo la lettura del master** (30 dicembre 2026):
  1. **«Proponi i gate» era spento quando serviva**, con una sola proposta rimasta sopra un gate del foglio. Dove non c'è nessun volo la pagina non dice
     più che ogni volo ha un gate;
  2. **un secondo clic** su «Conferma» mentre la finestra si chiude non rimanda niente: prima avrebbe avuto un 409 e letto che non era stato confermato
     nessun gate, mentre lo erano tutti;
  3. **il 409 di «Conferma tutti»** dice che questa volta non è stato confermato niente: un collega può averli confermati un attimo prima;
  4. **il motivo nuovo `SameAircraftUnchecked`**, per la scelta 5;
  5. **il form di una proposta** chiede di confermarla solo a chi può;
  6. **le parole**: una proposta la legge lo staff dei gate, anche chi non li scrive, e una nuova sostituisce quelle non confermate;
  7. **la coda** guarda anche il FIR di oggi dello scalo (scelta 12): costa la lettura degli aeroporti;
  8. **i voli rimasti senza gate** spariscono dall'avviso quando qualcuno ne dà loro uno;
  9. **i test che mancavano**: i rami qui sopra, il doppio clic, lo scalo cambiato, lo scalo senza parcheggi, chi ha solo `EventGates.View` rifiutato dai
     due verbi. Tolte dal codice, le correzioni 1, 2, 8 e la chiave dello scalo fanno rossi quattro test.
- **`EventsGatesTests` è ora `partial`**, per usare gli stessi dati in `EventsGatesTests.Proposal.cs`: nessuna prova della 8.4 è cambiata.
- **Visto e non toccato**: a 375 px la pagina di un evento scorre di lato per la striscia delle schede (614 px), che è di `fix/tabs-on-a-phone`. I due
  tasti e i motivi ci stanno.
