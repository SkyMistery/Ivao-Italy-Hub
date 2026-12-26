# IVAO Division Hub — Design della fase 8: il Gate Manager nell'hub e l'elenco degli eventi

**Data:** 26 dicembre 2026, fase di test, fase 8 della nota `2026-10-22-il-piano-dopo-la-prova-dello-staff` (§4.H voce n, §5 riga 8) e
nota `2026-10-18-il-gate-manager-nell-hub`.
**Stato:** **Approvato** da Carmine il 26 dicembre 2026, in chat alla sessione che lo ha scritto: «Approvo tutto», alla domanda se
approvava il design con i quattro punti del §13 come raccomandati. Le sette scelte del §12 le aveva fatte lui lo stesso giorno. Le altre
scelte sono tecniche, della sessione, e sono scritte dove servono. Il codice comincia dopo il merge di questo documento, nell'ordine del
§11.
**Chi scrive:** una sessione di lavoro di Carmine; la fase era di `dalberone`, avvisato sulla
[#534](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/534#issuecomment-8091545567), che può riprenderne il codice.
**Che cosa tocca:** il modulo Eventi (`src/IvaoHub.Modules.Events/`, `web/src/modules/events/`), con due migrazioni additive; il nucleo
in due punti piccoli, ognuno con la sua PR e la sua nota (§8); `config/division.json`. Nessun handler nuovo, nessun job nuovo.

Le note che lo accompagnano, tutte del 26 dicembre 2026: `i-parcheggi-dal-sector-file`, `il-fir-di-un-aeroporto`,
`chi-assegna-i-gate-e-dove-stanno`, `il-tabellone-dei-gate`.

## 0. Perimetro

**Parte A, il Gate Manager** (§1–§6): i parcheggi degli aeroporti, il gate di ogni volo di un evento, proposto dal sistema e confermato
dallo staff, e il gate che il pilota vede.

**Parte B, l'elenco degli eventi** (§7): `/events` riscritta, con il prossimo evento in grande.

**Fuori:**

- **l'app provvisoria di oggi**: non la si collega, non la si copia e non è stata letta («No, partiamo da 0», nota del 18 ottobre, §2.4);
- **chi occupa davvero un parcheggio in questo momento sulla rete**: le coordinate ci sono e un giorno lo permettono, ma è un'altra
  funzione, con i dati «adesso» letti alla richiesta (design M4 §10.2);
- **i ritardi della sera**: il tabellone ragiona sugli orari degli slot, lo staff sposta a mano;
- **una mappa dei parcheggi**: `RouteMap` disegna tratte, non punti; sarebbe un'estensione del nucleo per un guadagno piccolo;
- **la scelta del gate da parte del pilota** (risposta 4 del §12);
- **l'archivio pubblico degli eventi**: proposto a Carmine e non scelto (risposta 7); resta la regola del 29 settembre, un evento finito
  sparisce dal sito.

## 1. Che cosa c'è oggi

Letto nel codice di `main` (0.28.3, `0e1c1f37`).

- **Il gate di uno slot è un testo libero**: `EventSlot.Stand` (`evt_slots.stand`, al più 32 caratteri), scritto dallo staff nel foglio o
  nel form di uno slot pubblico. Uno slot privato non ne ha («empty until the stands are managed»). Nessuno controlla che il parcheggio
  esista, che l'aereo ci stia o che due voli non abbiano lo stesso.
- **Dove si legge**: la pagina dell'evento (`PublicEventSlotDto`), `/events/mine` (`MyBookingDto`), la lista dello staff
  (`StaffBookings`), il promemoria del giorno prima (`EventsMail`), l'esportazione (`BookingsExport`, campo `gate`). Cinque letture dello
  stesso campo.
- **Un cambio di gate non avvisa nessuno**: `SlotSaving.FlightChanged` lo esclude di proposito.
- **Chi collega arrivo e partenza**: `EventBooking.PairedBookingId` per i privati («so that both get the same gate»), `RotationCode` e
  `RotationLeg` per i pubblici.
- **Uno slot sta su uno scalo solo** (`EventAirportIcao`): un volo fra due scali dell'evento è una partenza del primo. Per i gate non
  basta: gliene servono due.
- **I permessi**: gli slot stanno nell'area `EventBookings`, che i team dei FIR non hanno. L'ATC (`EventAtc`) è il precedente giusto: righe
  `IHasFir`, un grant `firTeam`, una sezione per chi non legge gli eventi (`/staff/events/atc`), con `firStaffScope: own` in
  `division.json`.
- **Il nucleo**: `IAirportDirectory` non dice il FIR di un aeroporto, anche se la tabella lo tiene (`IvaoAirport.CenterId`, da cui
  `IAtcPositionDirectory` già copia il FIR di una postazione d'aeroporto). `IAircraftTypeDirectory` dice la categoria di scia, non
  l'apertura alare.
- **`/events`** (`EventsPublicPage`): titolo, due filtri (tipo, scalo), una griglia di schede tutte uguali e **sotto** il calendario degli
  stessi eventi. Le schede (`EventCards`) sono anche il blocco `events.eventList`: banner, stato, tipo, titolo, riassunto, orari, scali.
  Non dicono se ci sono ancora slot, né se servono controllori, né quali eventi sono miei.

## 2. Da dove vengono i parcheggi

### 2.1 Le fonti guardate

| Fonte | Che cosa dà | Condizioni | Esito |
|---|---|---|---|
| **API di IVAO** ([core][ic], [data][id], [tracker][itr], [atc][ia]) | niente: nessun percorso e nessun campo di parcheggi, gate o apertura alare nei quattro documenti, cercati il 26 dicembre 2026 | — | no |
| **Sector file della divisione** ([`ivao-italy/it-aurora-sector`][sec]) | i gate di 52 aeroporti italiani: nome, ICAO, coordinate | pubblico, dell'AOD della divisione («Made from IT-AOD on behalf of IVAO Italian Division»); **nessuna licenza dichiarata** | **sì** (risposta 2) |
| **OpenStreetMap** ([`aeroway=parking_position`][osm]) | posizione e `ref`; la pagina non documenta apertura alare né tipo di aereo | [ODbL][odbl]: attribuzione visibile, e una base derivata usata in pubblico resta ODbL; il server Overpass principale scoraggia l'uso da parte dei siti ([wiki][ovp]) | no |
| **X-Plane Scenery Gateway** ([API][xp]; [apt.dat 12][apt]) | posizione, orientamento, lettera di dimensione A–F, compagnie | dati GPL; l'API **non è permessa** a prodotti che servono soprattutto altri simulatori senza permesso scritto | no |
| **AIP Italia** | i dati ufficiali | condizioni di riuso non trovate; l'accesso chiede una registrazione | no |

[ic]: https://api.ivao.aero/docs/core-json
[id]: https://api.ivao.aero/docs/data-json
[itr]: https://api.ivao.aero/docs/tracker-json
[ia]: https://api.ivao.aero/docs/atc-json
[sec]: https://github.com/ivao-italy/it-aurora-sector
[osm]: https://wiki.openstreetmap.org/wiki/Tag:aeroway%3Dparking_position
[odbl]: https://www.openstreetmap.org/copyright
[ovp]: https://wiki.openstreetmap.org/wiki/Overpass_API
[xp]: https://gateway.x-plane.com/api
[apt]: https://developer.x-plane.com/article/airport-data-apt-dat-12-00-file-format-specification/

### 2.2 Il sector file, misurato

Carmine: «Non possiamo fare che viene preso il file .gts dal sector su github e poi vengono sistemati a mano con regole e dimensioni?».
Si può. I file sono `SectorFiles/Include/IT/{icao}.gts`, uno per aeroporto, una riga per parcheggio: `101;LIRF;N041.48.16.944;E012.16.18.365;`.
Misurati il 26 dicembre 2026, senza metterne nessuno nel repository:

- **1.673 righe in 52 file**; il più grande è LIMC con 192, poi LIRF con 147;
- **due scritture delle coordinate**: con i punti, e di fila (`N0412606410`) in otto file;
- **una quinta colonna** (`M`) nelle 48 righe di LIMF, di cui non si conosce il significato: si ignora;
- **righe da correggere alla fonte**: tre con l'ICAO sbagliato (`L3MC` e `L4MC` dentro `limc.gts`, una `LIBP` dentro `libg.gts`), e due nomi
  ripetuti nello stesso aeroporto (LIED, LIPK);
- righe di commento con `//`, e sei file senza a capo finale: si leggono **uno per uno**, mai uniti.

Il file dà **solo nome e posizione**. Dimensione, compagnie, uso, incompatibilità e chiusure le scrive lo staff.

### 2.3 Come si leggono

- **Un lettore nel nucleo**, `IStandSource` in `Core/Ivao/` (è un formato di Aurora: nomina IVAO, quindi sta nel suo perimetro): «i
  parcheggi di questo aeroporto», con le righe lasciate fuori e il perché. «Non raggiungibile» e «non c'è il file» sono risposte diverse
  da «vuoto». Un tetto alla dimensione e al numero di righe.
- **L'indirizzo è della divisione**: `division.json → standData.url`, per l'Italia
  `https://raw.githubusercontent.com/ivao-italy/it-aurora-sector/master/SectorFiles/Include/IT/{icao}.gts`. Senza la voce non c'è il tasto,
  e i parcheggi si scrivono a mano o da una tabella.
- **Il precedente c'è**: `VatSpyFirBoundarySource` scarica i confini dei FIR da GitHub nello stesso modo, letti e mai messi nel repository.
- **Nessun job.** La prima volta che serve un aeroporto senza parcheggi, e poi con **«Aggiorna dal sector»**: la schermata dice prima
  quanti sono nuovi, spostati, spariti e lasciati fuori, poi si conferma. Un parcheggio sparito dalla fonte **resta**, segnato: qualcuno
  gli ha scritto delle regole.
- **Un aggiornamento scrive solo le coordinate e i segni della fonte**, mai quello che ha scritto lo staff.

### 2.4 Le dimensioni e le regole

- **La dimensione di un parcheggio** è una lettera, da A a F, la lettera di codice degli aeroporti basata sull'apertura alare.
- **La dimensione di un aereo**: l'hub non conosce l'apertura alare. Si parte da una **stima dalla categoria di scia** che ha già (L → B,
  M → C, H → E, J → F), e una lista corta dello staff, `evt_aircraft_sizes`, corregge i tipi dove la stima sbaglia (un B752 è M ma non è C).
  Lo schermo dice quando una dimensione è stimata. La tabella di aerei della FAA non si usa: il campo ICAO e le condizioni non sono state
  confermate alla fonte.
- **Molti parcheggi insieme**: 192 righe non si correggono una alla volta. «Scarica la tabella», si corregge in un foglio, si incolla: la
  stessa strada del foglio degli slot (`SlotSheet`, testo letto dal server, tutto o niente, l'errore sulla riga).

## 3. I dati

Tutto in `EventsDbContext`. **Nessuna chiave verso altri contesti**: ICAO, FIR e tipi di aereo sono colonne libere, controllate con le
rubriche del nucleo. Nessuna tabella nuova contiene il VID di un pilota.

**`evt_stands`**, i parcheggi (nota `i-parcheggi-dal-sector-file`)

| Campo | Che cosa |
|---|---|
| `airport_icao`, `name` | univoci insieme, in maiuscolo; il nome non si cambia dopo la creazione |
| `fir` | quello dell'aeroporto, scritto dal server (`IHasFir`) |
| `latitude`, `longitude` | dalla fonte, o vuote |
| `size` | A–F, o vuota finché nessuno la scrive |
| `use` | `Airline`, `Cargo`, `GeneralAviation`, `Other`, o vuoto |
| `airlines_json` | i codici ICAO delle compagnie che lo usano di solito |
| `excludes_json` | i parcheggi dello stesso aeroporto che non si usano insieme a questo |
| `closed`, `note` | chiuso sempre; una nota per lo staff |
| `from_source`, `source_missing_since` | viene dalla fonte; da quando la fonte non lo dice più |
| cura, audit, `row_version` | come ogni riga del modulo, con il dipartimento di base |

**`evt_aircraft_sizes`**: `aircraft_icao` univoco, `size`, cura, audit, `row_version`. Le correzioni della stima.

**`evt_stand_closures`**, figlia dell'evento (`IEventChild`, `IHasFir`): `event_id`, `airport_icao`, `fir`, `stand`, `from_utc`, `to_utc`
(vuoti: tutto l'evento), `note`.

**`evt_stand_assignments`**, figlia dell'evento (`IEventChild`, `IHasFir`, nota `chi-assegna-i-gate-e-dove-stanno`)

| Campo | Che cosa |
|---|---|
| `event_id`, `slot_id`, `airport_icao` | **univoco su `(slot_id, airport_icao)`**: un volo fra due scali dell'evento ha due gate |
| `fir` | quello dello scalo, scritto dal server |
| `booking_id` | solo per uno slot privato: la prenotazione per cui il gate è stato dato |
| `stand` | il nome del parcheggio, testo come oggi |
| `state` | `Proposed` o `Confirmed` |
| cura, audit, `row_version` | `created_by` e `updated_by` seguono la regola della cancellazione |

**`evt_events.gates_published_at`**: quando lo staff ha pubblicato i gate in anticipo; vuoto, decide l'orario (§5).

**`evt_slots.stand` resta com'è**: il gate scritto nel foglio. Il gate **che vale** è quello dell'assegnazione **confermata**, se c'è,
altrimenti quello del foglio. **Una riga `Proposed` non vale mai fuori dal tabellone dello staff**: né per il pilota, né nel promemoria, né
nell'esportazione. Lo dice **una funzione sola**, che le cinque letture del §1 chiamano: la lista dello staff e l'esportazione leggono il
gate che vale appena è confermato; la pagina dell'evento, `/events/mine` e il promemoria, che sono del pilota, aspettano anche l'ora del
§5.4. Così non si migra nessun dato e il foglio non cambia.

⚠️ **Il gate di uno slot privato vale finché esiste la sua prenotazione.** Il pilota che si ritira cancella la prenotazione, ma non ha il
permesso di cancellare una riga dello staff, e il guardiano dell'interceptor lo fermerebbe. Con `booking_id` l'assegnazione smette di
contare da sola, e il prossimo salvataggio dei gate la toglie.

**Quando lo staff cambia uno slot che ha già un gate:**

- **gli aeroporti**: un'assegnazione conta solo se il suo aeroporto è uno scalo dell'evento che il volo tocca ancora. Altrimenti smette di
  contare da sola, anche se era confermata, e il prossimo salvataggio dei gate la toglie: chi corregge uno slot può non avere
  `EventGates`, quindi non è il suo salvataggio a cancellarla;
- **gli orari o i tipi di aereo**: l'assegnazione resta, con il suo stato, e l'occupazione si ricalcola. Se ora c'è un conflitto lo mostra il
  tabellone; nessun gate si sposta da solo. Il pilota riceve già la mail del volo cambiato (`events.bookingChanged`);
- **uno slot eliminato** porta via le sue assegnazioni con la chiave nel database (`slot_id`, a cascata, nello stesso contesto).

**«Duplica»** (`EventCopy`) copia il gate del foglio con lo slot, come oggi, e **nient'altro**: né le assegnazioni, né
`gates_published_at`, né **le chiusure**, che sono di quella serata. Un parcheggio chiuso sempre lo dice `evt_stands.closed`, e vale anche
per la copia.

**Migrazioni**, additive: `AddStands` (8.3) con le prime due tabelle; `AddStandAssignments` (8.4) con le altre due e la colonna.

**Impostazioni nuove** (`EventsSettings`): `gatesVisibleHours` 48, `gateMinutesAfterArrival` 30, `gateMinutesBeforeDeparture` 45,
`gateGapMinutes` 10. Il 48 è nella risposta 4; gli altri sono nel §13, punto 2.

## 4. I permessi

**Un'area nuova, `EventGates`**, perché chi assegna i gate non scrive gli slot (`CLAUDE.md` §2, «una capacità delegata è una riga sua»):

| Permesso | Che cosa permette |
|---|---|
| `EventGates.View` | i parcheggi, il tabellone degli eventi con slot |
| `EventGates.Edit` | i parcheggi e le loro regole, le chiusure, assegnare, proporre, confermare |

Chi li ha, in `division.json → positionGrants`, **la risposta 1**:

| | ED: EC, EAC, EA | Staff dei FIR (CH, ACH, CHA) |
|---|---|---|
| `EventGates.*`, `scope: ED` | ✓ su ogni scalo | ✓ `firTeam`, **solo gli scali del loro FIR** |

- **Passa tutto dall'unico handler**, dal guardiano e dalla lista generata: il FIR della riga fa il lavoro, come per l'ATC. HQ, web e
  super amministratore hanno tutto dal nucleo.
- **Una persona sola, o un evento solo**: un grant a un VID con `resource_scope` dell'evento raggiunge chiusure e assegnazioni di
  quell'evento, non i parcheggi, che non sono dell'evento.
- **Pubblicare in anticipo** chiede `Events.Edit`: scrive l'evento, che è di tutti gli scali. Un capo di FIR assegna e conferma i suoi;
  all'ora stabilita si vedono comunque.
- **Le dimensioni degli aerei** non hanno un FIR, quindi le scrive l'ED.
- **I nomi dei piloti non sono sul tabellone**: `EventGates.View` non è `EventBookings.View`. Il tabellone dice «prenotato» o «libero», e
  «stesso pilota» fra un arrivo e la sua partenza (§13, punto 3).
- **Nessun `DeniedToStakeholder`**: un gate non è una decisione su una persona.

## 5. Come si assegna, e che cosa vede il pilota

### 5.1 L'occupazione

- **Un arrivo** occupa il parcheggio dall'EIBT per `gateMinutesAfterArrival`; **una partenza** da `gateMinutesBeforeDeparture` prima
  dell'EOBT fino all'EOBT.
- **Un arrivo con la sua partenza** — i due privati collegati, o due tratte consecutive di una rotazione — sono **un'occupazione sola**,
  dall'EIBT all'EOBT, **quando il pilota è lo stesso** o quando sono tutti e due liberi.
- ⚠️ **Se i piloti sono due, gli aerei sono due**, anche se nella realtà sarebbe uno: chi parte si collega al parcheggio prima di partire
  e chi arriva ci resta. Diventano due occupazioni, e se si toccano è un conflitto. Con i minuti qui sopra succede sotto gli 85 minuti fra
  EIBT ed EOBT (30 + 45 + 10).
- **Due tratte libere con lo stesso gate, prenotate poi da due piloti**, si dividono in quel momento: il conflitto compare sul tabellone e
  nel numero dell'evento, e **niente si sposta da solo**. Lo staff ne sposta una.
- Fra due occupazioni dello stesso parcheggio almeno `gateGapMinutes`.
- **L'aereo** è quello scelto dal pilota; di uno slot ancora libero, il più grande fra quelli ammessi.

### 5.2 I conflitti

Si calcolano a ogni lettura, **mai salvati**, e **avvisano senza rifiutare**: due voli sullo stesso parcheggio, un parcheggio incompatibile
occupato, l'aereo troppo grande, un parcheggio chiuso, un nome che non è fra i parcheggi dello scalo. Lo staff può sapere qualcosa che
l'hub non sa.

### 5.3 La proposta (risposta 3)

**«Proponi i gate»** riempie i voli senza gate di uno scalo. È una funzione pura, che a parità di dati dà lo stesso risultato:

1. prima gli aerei più grandi, poi per orario;
2. per ognuno, i parcheggi liberi, aperti, abbastanza grandi e senza incompatibili occupati; quelli
   `Cargo`, `GeneralAviation` e `Other` solo per una compagnia che hanno fra le loro;
3. vince quello della sua compagnia (le tre lettere del nominativo), poi il più piccolo che basta, poi l'ordine del nome; quello di
   un'altra compagnia per ultimo;
4. un arrivo e la sua partenza prendono lo stesso **quando sono un'occupazione sola** (§5.1); se i piloti sono due, sono due voli
   qualunque, e la proposta non crea mai un conflitto da sé;
5. chi non trova posto resta senza gate, **con il perché**.

**Un parcheggio senza dimensione non si propone mai**: il tabellone dice quanti ne mancano. Una nuova proposta rifà solo le righe
`Proposed`; quello che lo staff ha scritto o confermato, e il gate del foglio, non si toccano. Lo staff conferma una riga o tutte: «la
macchina propone», come per il roster.

### 5.4 Il pilota (risposta 4)

- **Vede e non sceglie.** Vede solo gate **confermati**, da `gatesVisibleHours` (48) ore prima dell'inizio, o da quando lo staff preme
  «Pubblica i gate». È una data: nessun job deve aprire niente.
- **Il gate scritto nel foglio si vede subito**, come oggi; una correzione confermata sopra quel gate si vede subito anche lei.
- **Dove**: `/events/mine` e il blocco `events.myEvents`, in evidenza («Gate a LIRF: B12», «Riparti da qui con ITY102 alle 18:50»); la
  finestra dello slot; la colonna del gate nella pagina dell'evento, per gli slot pubblici. Un gate di uno slot **privato** lo vede solo
  il suo pilota. Prima dell'ora: «Il gate lo assegna lo staff: lo trovi qui dal …».
- **Le mail**: il promemoria del giorno prima lo dice già, e dice il gate che il pilota vede in quel momento. Una mail nuova, `events.gateChanged`, parte quando
  cambia un gate che il pilota vedeva, o quando arriva dopo il promemoria: **una mail per pilota e per salvataggio**, spegnibile come le
  altre.
- **Sul telefono** ogni volo è un blocco con il gate in grande; nessuna tabella da scorrere di lato.

### 5.5 L'esportazione

Il contratto `Hub-Bookings-Contract` resta alla versione 1 e **`gate` dice il gate che vale** (§3), anche per uno slot privato, dove oggi
è sempre vuoto. **Un gate confermato c'è anche prima di `gatesVisibleHours`**: chi esporta tiene `EventBookings.View`, è staff, e l'ora
riguarda solo il pilota. Una proposta non c'è mai. Un volo fra due scali dell'evento dice quello dello scalo dello slot. `docs/events-bookings-export.md` e `docs/FORKING.md`,
che descrivono il Gate Manager come un programma esterno, si aggiornano nella stessa PR (§13, punto 4).

## 6. Le schermate dello staff

- **`/staff/events/gates`**: gli eventi con slot non finiti, per chi tiene `EventGates.View`, con quanti voli sono senza gate e quanti in
  conflitto. Chi legge un evento ha anche la scheda **«Gate»** nella sua pagina, detta dal server (`EventDetailDto.Actions`). Un grant su
  un evento solo legge solo quell'evento, con la stessa domanda dell'ATC (nota `2026-11-01-l-atc-di-un-solo-evento`).
- **`/staff/events/gates/{id}?airport=`**, il tabellone di uno scalo (**risposta 5**). In alto i numeri e i tasti «Proponi i gate»,
  «Conferma tutti», «Pubblica i gate»; sotto **`StandBoard`**, una riga per parcheggio e le ore in orizzontale; sotto ancora i voli senza
  gate. Confermato, proposto, conflitto e chiuso si distinguono **anche con un segno e una parola**, non solo col colore.
  - Un clic su un volo apre il form generato: i parcheggi che il server offre, con l'avviso su quelli che darebbero un conflitto.
    **Niente trascinamento.**
  - Filtri: solo i parcheggi usati, la dimensione. Uno scalo grande ne ha 192.
  - **Sotto i 768 px** il tabellone diventa l'elenco dei voli per orario, con il gate e l'avviso. È anche quello che legge uno schermo
    parlante.
- **`/staff/events/stands`**: i parcheggi, lista e form generati, filtri per aeroporto e «senza dimensione»; «Aggiorna dal sector»,
  «Scarica la tabella», «Incolla la tabella». La seconda scheda sono le dimensioni degli aerei. La voce di menu e la rotta sono
  `Unscoped`.
- **`events.staffQueue`** guadagna un numero per evento: i gate da confermare, contati dove il lettore può scriverli.

`StandBoard` è un **componente del modulo**, dichiarato nel suo manifesto e mostrato nella galleria sotto «Components of the modules», come
`LegGrid` dei tour: l'elenco chiuso del nucleo non cambia (nota `il-tabellone-dei-gate`). Fuori dal modulo si toccano solo il test della
galleria, che elenca quei componenti per nome, e la riga di `docs/UI-GUIDELINES.md` che oggi dice «one so far».

**Endpoint.** Dal motore: parcheggi, dimensioni, chiusure, assegnazioni una per una. **Tre letture a mano**: gli eventi, la testa di uno,
il tabellone di uno scalo. **Cinque verbi**: proporre, confermare, pubblicare, aggiornare dalla fonte, incollare la tabella.

## 7. L'elenco degli eventi

**Risposte 6 e 7** di Carmine: il prossimo in grande, con slot liberi, controllori cercati e i miei eventi.

- **Due schede, nell'indirizzo**: «Elenco» e «Calendario» (`?tab=`). Il calendario è quello di oggi, spostato; un link di prima con `view`
  o `on` apre il calendario.
- **Il prossimo in grande**: l'evento più vicino fra quelli che i filtri lasciano, in corso compreso, **mai uno annullato**. Banner, «Fra 6
  giorni», «Domani», «Oggi alle 17:00» o «In corso», titolo, riassunto, orari in UTC e nell'ora della divisione, scali, prenotazioni. Se
  non ha un banner, la stessa testa senza immagine.
- **Gli altri a schede** sotto, dal più vicino, con gli annullati segnati come oggi.
- **Slot liberi**: «124 slot liberi», o «Slot esauriti», quando le prenotazioni sono aperte. Sono gli slot senza prenotazione che si
  possono ancora prendere. La lettura guadagna un numero, vuoto quando non ha senso, con una query sola per tutte le schede.
- **Cercansi controllori**: finché si può dare la disponibilità, secondo `AtcRules`.
- **I miei eventi**: per chi è entrato, un segno sulle schede dove ha una prenotazione, un turno o un'iscrizione, e il filtro «Solo i
  miei». Lo dice il browser con le tre letture che ci sono già (`/mine/bookings`, `/mine/shifts`, `/mine/registrations`): la risposta
  dell'elenco resta uguale per tutti.
- **I filtri** per tipo e scalo restano, nell'indirizzo.
- **Telefono**: il prossimo a tutta larghezza, poi una scheda per riga, i filtri su una riga che va a capo.
- **Gli stessi pezzi**: le schede restano `EventCards`, quindi anche il blocco `events.eventList` guadagna slot liberi e controllori
  cercati. La testa grande si scrive nel modulo con i pezzi di Atmosphere, come `TourHead`: `Hero` non prende un'immagine.

Nessuna migrazione, nessun endpoint, nessun file del nucleo.

## 8. Quale meccanismo copre che cosa

| Serve | Si usa |
|---|---|
| liste, form, scritture | `MapCrud`, `DataList`, `SchemaForm`; `Refusals` nei verbi |
| chi può | l'unico handler, `positionGrants`, `firTeam`, `IHasFir`, `resource_scope` |
| la cura delle righe dell'evento | `IEventChild` e `BeforeAuthorize`, come postazioni e slot |
| due persone sulla stessa riga | `row_version`, `WriteConflicts.DuplicateKey` → 409 |
| mail | intenti al servizio notifiche |
| aeroporti, tipi, scia | `IAirportDirectory`, `IAircraftTypeDirectory` |
| finestre, conferme, avvisi | `Dialog`, `ConfirmDialog`, `useNotice` |

**Due estensioni del nucleo**, ognuna una PR sua prima del codice che la usa, tutte e due caso (b):

1. **il FIR di un aeroporto** in `IAirportDirectory` (nota `il-fir-di-un-aeroporto`): la colonna c'è, si legge soltanto;
2. **`IStandSource`** e `division.json → standData` (nota `i-parcheggi-dal-sector-file`).

## 9. Forkabilità

- **Nessun aeroporto, FIR, parcheggio o compagnia nel codice**, nei semi e negli esempi pubblici. L'indirizzo del sector file sta in
  `config/division.json`; `docs/FORKING.md` dice come metterci il proprio, che cosa succede senza, e di guardarne la licenza.
- Il formato di Aurora lo nomina solo `Core/Ivao/`. Il modulo dice «la fonte dei parcheggi». Le parole «Aggiorna dal sector» stanno nei
  file di lingua.
- **La divisione «XX»** non ha `standData`: niente tasto, e tutto il resto funziona a mano.
- Una divisione che non vuole i gate non dà a nessuno `EventGates`: la voce di menu non c'è, e il foglio funziona come oggi.

## 10. Dati personali e conservazione

- **Nessun dato nuovo del pilota**: un'assegnazione nomina uno slot e, per un privato, l'id di una prenotazione.
- **Le colonne di persona** sono solo `created_by` e `updated_by`, dello staff: il nucleo ci scrive lo pseudonimo. `ErasureTests` prende le
  righe delle quattro tabelle nella fase che le crea.
- **Alla cancellazione di una persona** le sue prenotazioni future se ne vanno come oggi, e il gate di un privato smette di valere con
  loro (§3).
- **La conservazione**: chiusure e assegnazioni restano con l'evento; quelle degli slot privati se ne vanno con le prenotazioni, in
  `events-retention`. I parcheggi restano.
- **Il sector file** si legge dal server, senza dati di nessuno nella richiesta.

## 11. Le prove, e le fasi

**Le prove**: funzioni pure per il lettore dei file (le due coordinate, i commenti, l'ICAO sbagliato, i doppioni, con **righe inventate**),
l'occupazione (stesso pilota, due piloti, slot liberi), i conflitti, la proposta, il gate che vale, le parole del tempo dell'elenco. Di
integrazione: un capo di FIR scrive sul suo scalo e riceve 403 sull'altro, un grant su un evento, il ritiro di un privato, un
aggiornamento che non tocca le regole, la mail che parte una volta. Nel browser: il tabellone, l'elenco sul telefono, le due schede.
**A schermo**, prima di chiudere: il giro intero sull'installazione di prova.

| Fase | Che cosa | Dipende da |
|---|---|---|
| **8.1** | L'elenco degli eventi (§7) | niente |
| **8.2a** | Nucleo: il FIR di un aeroporto | niente |
| **8.2b** | Nucleo: `IStandSource` e `standData` | niente |
| **8.3** | L'area `EventGates`, i parcheggi, le dimensioni, l'aggiornamento, la tabella; `AddStands` | 8.2a, 8.2b |
| **8.4** | Assegnazioni e chiusure, occupazione e conflitti, il gate che vale, la sezione dello staff **come elenco dei voli**; `AddStandAssignments` | 8.3 |
| **8.5** | `StandBoard`, il tabellone | 8.4 |
| **8.6** | La proposta e la conferma, il numero in `events.staffQueue` | 8.4 |
| **8.7** | Il pilota: quando si vede, «Pubblica», le mail, l'esportazione, i documenti pubblici, il giro completo | 8.4, poi per ultima |

- Una PR per fase. **8.1, 8.2a e 8.2b corrono insieme**; anche **8.5 e 8.6**: una scrive il componente, l'altra il server e i due tasti.
- **8.3 aspetta la #535** o quella che la sostituisce, che tocca gli stessi form figli dell'evento.
- Fino alla 8.7 **il pilota vede quello che vede oggi**: le fasi in mezzo si possono consegnare senza mezze funzioni in pubblico.
- 8.3 e 8.4 hanno una migrazione: MINOR, per la regola in `Directory.Build.props`.

## 12. Le risposte di Carmine (26 dicembre 2026, in chat a questa sessione)

Date scegliendo fra le opzioni proposte; fra virgolette l'opzione scelta, o le sue parole dove ha scritto lui.

1. **Chi assegna i gate**: «ED e staff dei FIR». L'ED su tutti gli scali; CH, ACH e CHA solo sugli scali del loro FIR.
2. **Da dove vengono i parcheggi**: «Non possiamo fare che viene preso il file .gts dal sector su github e poi vengono sistemati a mano con
   regole e dimensioni?». Sì: §2.
3. **Come si assegnano**: «Il sistema propone». Un tasto riempie i voli senza gate, lo staff corregge e conferma, quello scritto a mano non
   si tocca.
4. **Che cosa vede il pilota**: «Vede, non sceglie». Dal gate visibile 48 ore prima, o prima con «Pubblica»; nella mail del promemoria; un
   cambio successivo avvisa; i gate del foglio subito, come oggi.
5. **La schermata dello staff**: «Tabellone a tempo», sapendo che è un componente nuovo; sul telefono un elenco.
6. **L'elenco degli eventi**: «Il prossimo in grande», con il calendario in una seconda scheda.
7. **Le aggiunte all'elenco**: «Slot liberi, Cercansi controllori, I miei eventi». **Non** scelto l'archivio degli eventi passati.

## 13. I quattro punti emersi scrivendo, decisi

Chiesti a Carmine con la raccomandazione, dopo la prima stesura. **Decisi come raccomandati** il 26 dicembre 2026, in chat: «Approvo
tutto».

1. **Il sector file non dichiara una licenza.** È della divisione, ma lo scrive l'AOD. **Carmine lo dice all'AOD prima della
   8.2b**, e l'AOD aggiunge una licenza al repository. Insieme si segnalano le righe da correggere del §2.2.
2. **I minuti dell'occupazione**: 30 dopo un arrivo, 45 prima di una partenza, 10 fra due voli. **Questi**, da impostazioni, e si
   aggiustano dopo la prima prova.
3. **I nomi dei piloti sul tabellone: no.** L'ED li ha già nella scheda «Prenotazioni».
4. **`gate` pieno anche per gli slot privati nell'esportazione**, dentro la versione 1: **sì**; un programma che oggi legge un
   vuoto legge un valore in più.

**Non verificato**: la pagina di IVAO che definisce il formato `.gts` ha risposto 403 alla lettura automatica, quindi il formato è quello
misurato sui file; i limiti delle lettere A–F vengono da conoscenza generale e si ricontrollano alla fonte nella 8.3; nessuna schermata è
stata provata, sono schizzi mostrati a Carmine in chat.

## Da portare nel piano

- **§13, riga M4**, e **§15 punto 12**: la fase 8 ha il suo design (questo documento), le fasi 8.1–8.7, gli stand dal sector file della
  divisione.
- **La tabella del §5 della nota del 22 ottobre**, come la racconta il piano: la fase 8 la scrivono le sessioni di Carmine.
- **§9.2, riga `events`**: i parcheggi, i gate e l'area `EventGates`. **§4**: `standData` in `division.json`.
- **§16**: `IStandSource` e il FIR di `IAirportDirectory`, quando le loro PR sono unite.
- **Design M4** (`09-design-m4.md`): §0.2 e §7.4 (la gestione degli stand e il Gate Manager non sono più fuori), §1.5 (`stand` è il gate del
  foglio), §6.1 e §6.2 (l'area nuova), §7.1 (`/events` è il §7 di questo documento), §7.2, §8.3 (`events.gateChanged`), §12, §14.
