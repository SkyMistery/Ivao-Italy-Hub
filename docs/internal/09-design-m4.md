# IVAO Division Hub — Design di M4 (il modulo Events)

> Documento **interno** (italiano). Fonte di verità: `00-piano-di-progettazione.md` (versione 1.23).
> Ingresso: quello che il piano e le note hanno già deciso sugli eventi (§R.1), quello che dicono gli strumenti di oggi
> (§R.2), la documentazione pubblica dell'API di IVAO (§9) e **i requisiti dell'ED dati da Carmine** in quattro giri di
> risposte il 29 settembre 2026 (§R.3). Le scelte sono segnate **⚖️**; in §17 ci sono tutte, con la raccomandazione e la
> risposta di Carmine. Le fasi si scrivono in `10-piano-implementazione-m4.md` **dopo**
> l'approvazione di questo documento. I modelli sono `05-design-m2.md` e `07-design-m3.md`.

**Stato:** **deciso** il 29 settembre 2026, §17.3 compresa ([conferma di §17.3][ok3]). Nessun codice. La prima stesura (28 settembre) faceva ipotesi sul lavoro
dell'ED; questa le sostituisce con le risposte di Carmine (§R.3), date in chat in quattro giri insieme alle sette domande
della seconda stesura (§17.2), e **confermate sulla PR** ([conferma][ok]). Il prossimo passo è la fase E0 (§16).

[ok]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/180#issuecomment-5880522987
[ok3]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/180#issuecomment-5880732900

---

## 0. Perimetro

### 0.1 Che cosa è «fatto»

M4 si fa in **tre blocchi** (Carmine, §17.1 n.8 e §17.2 n.6), con un calendario solo:

**M4a — gli eventi e le prenotazioni.** Basta a **spegnere `ivao-booking`** (piano §13, riga M4):

- lo staff crea un evento — RFE, RFO, MSE, online day, un evento libero, un evento di HQ in collaborazione — con titolo e
  descrizione tradotti, banner, aeroporti, orari; lo **pubblica**, anche **programmandone l'uscita** (§2.2); l'evento
  entra nel **calendario unico** e nella ricerca finché non finisce, poi **sparisce dal pubblico** e resta allo staff
  (§2.4);
- lo staff carica gli **slot pubblici** e le loro **rotazioni** da un CSV o da una tabella incollata (§3.1); il FOD
  scrive le **rotte** (§1.4); dagli slot pubblici e dalla **capacità** di ogni aeroporto il sistema **genera gli slot
  privati** nei buchi (§3.2);
- i piloti **prenotano quanti slot vogliono**, se compatibili fra loro, fino all'EOBT, anche a evento in corso (§3.3–§3.6);
- il **Gate Manager** della divisione legge le prenotazioni dall'hub invece che da `booking.it.ivao.aero` (§7.4).

**M4b — l'ATC e il dopo evento:**

- le **postazioni ATC** le decidono AOD e staff dei FIR; i controllori danno la **disponibilità**; il sistema **propone il
  roster** secondo rating, esperienza e affidabilità, lo staff lo corregge, e il roster **si pubblica da solo** x giorni
  prima, con le mail; dopo si modifica ancora, e ogni modifica avvisa (§4);
- dopo l'evento: le **statistiche** (chi ha prenotato e volato, chi no, chi ha volato senza prenotare, chi si era dato
  disponibile e ha controllato, chi no), i **no-show** proposti dal sistema e confermati dallo staff, il **registro di
  affidabilità** di ogni controllore (§5.1, §4.5);
- il **PIREP di supporto**, pilota o ATC — scritto a mano o creato dal sistema per chi l'ha chiesto — **verificato dal
  sistema** e **validato** da chi ne ha il permesso (oggi l'MD); le **regole di award dell'evento** decidono quali award
  segnalare, e l'award lo assegna una persona (§5.2–§5.4).

**M4c — gli eventi in presenza.** Un evento che non ha un roster può chiedere altro (§17.2 n.6): chi viene di persona
**si iscrive** rispondendo alle **domande dell'evento** — che materiale porta (PC, monitor…), se viene alle cene — e
**prenota le attività parallele** a posti limitati, come un turno a un simulatore di volo (§4-bis).

### 0.2 Fuori perimetro

- **Lo storico di `ivao-booking`**: nessun import (piano §12 punto 3, `CLAUDE.md` §7).
- **La gestione degli stand**, anche semi-automatica, con i suoi controlli (stand chiusi, due slot sullo stesso stand):
  servono i dati degli stand di ogni aeroporto, che oggi stanno solo nel Gate Manager. È un lavoro **dopo M4**, più grande
  (§17.3 n.5); fino ad allora lo stand di uno slot pubblico è un campo scritto dallo staff, quello di uno slot privato resta
  vuoto (§3.2).
- **Il Gate Manager dentro il sito**: ci entra **dopo** che il modulo eventi è completo, insieme alla gestione degli stand
  (§17.3 n.6). Il modello lascia la porta aperta: lo slot ha già un'identità stabile, lo stand è un campo suo, e
  l'esportazione del §7.4 è il contratto da cui partire. Fino ad allora il Gate Manager resta un programma esterno con il suo
  ponte su `atc.it.ivao.aero`, e l'hub gli dà le prenotazioni (§7.4) e nient'altro — nemmeno quelle di un evento in bozza.
  **Dal 26 dic 2026 né gli stand né il Gate Manager sono più fuori** (piano 1.67): sono la fase 8, con il suo design approvato da
  Carmine, `15-design-fase-8.md`. Dove questo documento e quello dicono diversamente, per i gate e per l'elenco `/events`, vale quello.
- **Scrivere la prenotazione della postazione su IVAO** per il controllore, dal roster: Carmine la vorrebbe (§17.2 n.3), ma
  chiede il token IVAO del controllore con `bookings:write`, cioè il consenso a quello scope al login e un token conservato
  dall'hub per conto del membro. È un **meccanismo nuovo** (`CLAUDE.md` §5, caso c): una nota sua, dopo M4, con la
  sicurezza del token davanti. In M4 l'hub **legge** le prenotazioni di IVAO accanto al roster.
- **Gli eventi di HQ che non coinvolgono la divisione**, e qualunque evento letto da un'API: l'API pubblica non ne ha (§9.2).
- **Mail a tutti i membri per un evento nuovo**: no (§17.2 n.5); il **feed iCal** (M6, piano §15.9).

### 0.3 Che cosa M4 non rimette in discussione

- **I meccanismi del nucleo** (`CLAUDE.md` §2, piano §16): `MapCrud`, lista e form generati, l'unico handler, il filtro
  globale, `IOwnedByDepartment` a insieme con `ModuleBaseDepartment.Keep`, i grant a una posizione, al team di un FIR
  (A11a) e per riga (`IHasResourceScope`), `IHasStakeholder` e `DeniedToStakeholder`, `ISubmittedByMembers`, `IHasFir`,
  `IProjectable` (calendario, ricerca, award, usi dei file), il servizio notifiche e le preferenze del membro, le
  impostazioni dei moduli, i blocchi Data, `Refusals`, i token personali con la loro `audience`, `IPersonalDataEraser`,
  l'unico `IIvaoApiClient`, `IAtcActivitySource` per le viste `v_share_`, il vocabolario dei rating.
- **I moduli fuori dai dipartimenti**: sezione `/staff/events`, «a cura di» con l'ED sempre presente
  (`division.json → modules.events.baseDepartment: ED`, già scritto; `ModuleBaseDepartment` lo dice nel suo commento).
- **Chi gestisce il modulo** (piano 0.77): coordinator e assistant dell'ED tutto, per grant a una posizione; chi collabora
  modifica e **non cancella** (§6.3); HQ e web tutto per il nucleo.
- **Mai un'assegnazione automatica di award** (piano §9.7): il modulo segnala, una persona assegna (§5.4). **La macchina
  propone** (design M2 §6.3): il roster e i no-show li propone il sistema, li decide lo staff.

### 0.4 I nomi

| Che cosa | Nome |
|---|---|
| Chiave del modulo (`IModule.Key`, `division.json`, storia delle migrazioni) | `events` |
| Progetto .NET | `IvaoHub.Modules.Events` |
| Frontend | `web/src/modules/events/` |
| Prefisso delle tabelle | `evt_` |
| API | `/api/events/...` |
| Aree dei permessi | `Events`, `EventRoutes`, `EventBookings`, `EventAtc`, `EventReports` (§6.1) |
| Rotte pubbliche e dei membri | `/events`, `/events/{slug}`, `/events/{slug}/roster`, `/events/mine` (segmento riservato `events`) |
| Rotte dello staff | `/staff/events/...` |
| Namespace i18n | `events` |
| Fasi e branch | `E0`…`E17`, `m4/e<N>-<slug>` |

La sitemap del piano (§8.2) scrive `/me/bookings`: come in M3, `/me` è la dashboard del nucleo fatta di blocchi, e il
modulo ci entra con il blocco `events.myEvents` (§7.3); le pagine del membro stanno sotto `/events/mine`.

### 0.5 Che cosa si prende dagli strumenti di oggi, e che cosa no

| Si prende | Da | Dove qui |
|---|---|---|
| Lo slot pubblico come riga preparata dallo staff, che un pilota prende | `ivao-booking`, come lo legge il Gate Manager (`spec/SPEC.md` §3) | §1.5 |
| Lo slot privato con il solo orario allo scalo dell'evento e lo stand da assegnare | idem (21 slot privati a Napoli il 19 settembre) | §3.2 |
| I campi che il Gate Manager già legge, orari in UTC | idem | §7.4 |
| Ambito e tipo di un evento, e lo SES come modo di prenotare | backend del template HQ (piano §2.3-ter, §9.6) | §1.2 |
| La presenza di pilota e controllore verificata nella finestra dell'evento, award pilota e ATC separati | Toursystem (`event_participation`) | §5 |

| Non si prende | Perché |
|---|---|
| Lo slot libero come «`booked_by` nullo», nessuno stato | la prenotazione è **una riga sua** (§1.6) |
| La direzione dello slot da `type_of_flight` | si deduce dagli ICAO rispetto agli aeroporti dell'evento |
| Una chiave API condivisa (`x-api-key`) | un **token personale** con la sua `audience` (§7.4) |
| L'evento consultabile in sola lettura fino alla chiusura | da noi l'evento concluso **sparisce dal pubblico** (§2.4) |
| Punti bonus e mini-tour degli eventi del Toursystem | sono dei tour (M2), se un giorno servissero |

### 0.6 Scostamenti dal piano

| Il piano dice | Il design fa | Perché | Dove |
|---|---|---|---|
| `events.airport_icao FK → ref_.ivao_airports` (§7, schizzo `evt_`) | nessuna FK: `evt_event_airports`, validata con `IAirportDirectory`, con la capacità | nessuna FK fra contesti (§16.12); più scali per evento | §1.3 |
| `events.tipo`: RFE, online day, **training, exam**… | training ed esami sono di M3; il tipo è una **chiave del vocabolario dei tipi del calendario**, e il comportamento sta in due interruttori | un fork rinomina i tipi senza toccare il codice | §1.2 |
| `event_slots.booked_by_vid` sulla riga dello slot | la prenotazione è **una riga a sé** | lo slot è una riga dello staff e il membro non la scrive (guardiano); l'unicità la tiene il database | §1.6 |
| `event_participants (event_id, vid)` | nessuna iscrizione: la partecipazione è il **PIREP di supporto** | così l'ha descritta Carmine (§R.3) | §5.2 |
| «`EventPublished` → il nucleo crea la voce di calendario» (§9.2) | `IProjectable`, nella stessa transazione | il contratto deciso (§9.7, §16.4) | §8.1 |
| `/me/bookings` (§8.2) | `/events/mine`; il blocco `events.myEvents` in `/me` | `/me` è la dashboard del nucleo | §0.4 |
| Prenotazioni ATC di IVAO «job ogni 5 min» (§10) | lette alla richiesta, facoltative | la regola dei dati «adesso» | §9.1 |
| «Events: eventi e partecipanti nel periodo, via calendario unico» come segnale di award (§9.7) | il segnale lo manda un **PIREP di supporto validato**, secondo le **regole di award dell'evento** | lo vuole l'ED: un validatore prima di chi assegna | §5 |

---

## R. Che cosa sappiamo, e da dove

### R.1 Già deciso (piano e note)

- **Il catalogo** (§9.2 riga 1): eventi divisionali, di HQ, RFE, RFO, online o live; slot con prenotazione; postazioni
  ATC; il calendario unico. Sostituisce `ivao-booking` e il calendario del Blazor. Modulo obbligatorio, con la sola
  `maintenance` a caldo.
- **SES = modo di prenotazione di Events** (changelog 0.13, §9.6). **Un calendario per tutto** (§9.5).
- **Moduli fuori dai dipartimenti, collaborazione, «chi collabora non cancella»** (piano 0.72, 0.77; note
  `moduli-non-subordinati`, `ordine-dei-moduli`).
- **La granularità sta nel catalogo** (nota `2026-09-06-autorizzare-su-un-pezzo-di-un-altro-dipartimento`): «il FOD
  inserisce le rotte di un evento **ma non** tocca le postazioni da aprire» sono **due entità con due aree**.
- **Un permesso temporaneo per un evento** (§6.3): `resource_scope`.
- **L'uscita programmata di un evento** (nota `2026-09-09-il-documento-dice-di-se` §2).
- **I file con scadenza** (design M2 §1.14): «un evento dichiarerà i suoi allo stesso modo».
- **Il blocco `eventList`** (design M1); **«eventi della settimana senza ATC»** (nota `moduli-non-subordinati` §3.4).
- **L'Online Day passa all'ED**; Training lo aspetta come tipo di calendario (`TrainingSettings.ConflictKinds`).
- **Award**: il modulo segnala, chi ha `Awards.Assign` (in IT: MD e HQ) assegna (§9.1, §9.7).

### R.2 Che cosa dicono gli strumenti di oggi (letti in sola lettura il 28 settembre 2026)

- **`ivao-booking`**: nessuna copia su questo PC; lo si conosce dal Gate Manager (`RFO Gate manager/spec/SPEC.md` §3,
  `spec/riferimenti/integrazioni.md` §2): `GET https://booking.it.ivao.aero/api/flights` con `x-api-key`, un array dei voli
  dell'evento corrente, slot libero se `booked_by` è vuoto, `gate` anche `TBD`, orari UTC; «risponde 200 anche sugli
  errori PHP».
- **I numeri veri**: Napoli, 18 settembre: 173 slot, 105 prenotati, 21 privati. Roma, per il 3 ottobre: **441 slot** (219
  arrivi, 222 partenze) dalle 00:10 alle 23:55Z su 103 stand. Il Gate Manager rilegge ogni 5 minuti.
- **Il Gate Manager aspetta l'hub**: «il servizio centrale arriverà col nuovo sito di IVAO Italy»; chiede un'identità
  stabile dello slot (`SPEC.md` §14). Le prove si fanno sull'evento `prova-ponte-rfo`.
- **Toursystem**: partecipazione `PILOT|ATC` verificata, award «Event PILOT» ed «Event ATC» separati.
- **vIPI**: nessun evento né prenotazione, di proposito. Condivide con l'hub `v_share_atc_sessions` (§9.3), che ha il VID
  del controllore.

### R.3 I requisiti dell'ED (Carmine, 29 settembre 2026, in chat)

Quattro giri: **(c1)** le risposte alle domande della prima stesura, **(c2)** le precisazioni, **(c3)** le ultime,
**(c4)** le risposte a §17.2. Confermati da Carmine sulla PR ([conferma][ok]).

**Chi fa che cosa**
- **Chiunque dell'ED** crea l'evento, carica gli slot, assegna gli stand (c1).
- **Le postazioni ATC** le decidono **l'AOD e/o lo staff dei FIR** (CH, ACH, CHAx) (c1).
- **Il FOD, chiunque del FOD**, interviene se servono **rotte** (c1).
- **I no-show** li propone il sistema e li conferma **uno staffista fra ED, AOD e staff del FIR** (c1).
- **I PIREP di supporto** li valida chi ne ha il compito, **oggi l'MD**; gli award li assegna **oggi l'MD** (c1).

**I tipi di evento** (c1, c2)
- **RFE**: solo slot pubblici. **RFO**: slot pubblici e privati. **MSE** (Mega Slot Event): solo slot privati.
- **Eventi liberi**, senza slot: la gente viene e vola.
- **Online Day**: una serata in cui ognuno apre una postazione della divisione e ogni pilota vola, anche più voli, purché
  ogni volo tocchi almeno un aeroporto della divisione.
- **Eventi di HQ**: solo quelli in collaborazione con la divisione, con una scheda loro sul sito.

**Gli slot pubblici e le rotazioni** (c1, c2)
- Uno slot pubblico pubblica **callsign, numero di volo, tipo o tipi di aereo ammessi, origine, EOBT, destinazione, EIBT
  (on-block) e gate**. Chi lo prenota vola a quell'ora, più o meno, **con quel callsign** (se sulla rete è già occupato da
  chi non sapeva dell'evento, ne usa per forza un altro).
- **Una rotazione** è una catena arrivo, partenza, arrivo, partenza…: l'arrivo di una tratta è la partenza della
  successiva, e **ogni due tratte si tocca un aeroporto dell'evento** (evento a LIRF: LIRF-LIRN, LIRN-LIRF, LIRF-LIML,
  LIML-LIRF). È **un suggerimento per chi vuole fare real ops**: si prenota tutta, a pezzi (due voli di quattro, anche non
  attaccati) o una tratta sola.
- **Le rotazioni pubbliche si caricano** da un foglio Excel, un CSV o una tabella copiata a mano; il caricamento del file
  `.xlsx` **non serve** (c3).

**Gli slot privati e la capacità** (c1, c2)
- Uno slot privato ha un aeroporto **per forza** dell'evento; il pilota sceglie l'altro. Può essere un arrivo, una
  partenza, o tutti e due: un arrivo può chiedere **una partenza collegata**, così atterra e riparte dallo stesso gate.
- **Il sistema genera gli slot privati** dagli slot pubblici e dal massimo dell'aeroporto — **movimenti totali, oppure
  arrivi e partenze, per ora, configurabile per evento** — riempiendo i buchi in modo regolare. Il pilota prende uno slot
  generato e scrive l'altro aeroporto e l'altro orario.

**Prenotare** (c1, c2)
- **Quanti slot si vuole**, purché compatibili: fra la fine di uno (EIBT) e l'inizio dell'altro (EOBT) almeno **x minuti**,
  in un senso o nell'altro; x lo configura l'ED. Non serve che il secondo parta da dove è arrivato il primo.
- **Si prenota finché l'EOBT è futuro**, anche a evento in corso (c2); si ritira fino allo stesso momento (c3).

**L'ATC** (c1, c2)
- **Un roster con i turni**; la durata del turno si decide con l'evento (**predefinita 1 ora**).
- Il controllore compila un **form di disponibilità oraria**; il sistema, **secondo il rating e le postazioni che apre più
  spesso** (dato di `atc.it.ivao.aero`), gli **assegna uno o più turni**.
- **Rating minimo per controllare a un evento: AS3.** Per le postazioni: **TWR e GND meglio ADC+, APP meglio APC+, ACC
  meglio ACC+**; se non c'è nessuno, si scende al rating minimo della postazione.
- **x turni di pausa dopo y turni consecutivi**.
- Il roster proposto è **modificabile dallo staff**, che toglie o aggiunge anche chi non si è candidato (purché sia entrato
  nell'hub almeno una volta).
- **Le candidature chiudono x+y giorni prima** dell'evento; il roster **si pubblica esattamente x giorni prima**; ogni
  controllore trova il suo turno sulla dashboard, e c'è **una pagina con tutti i turni**. Dopo la pubblicazione il roster
  **si modifica e si notifica** (qualcuno dà buca all'ultimo).
- **Chi controlla, chi no, chi non si presenta**: i no-show **penalizzano** l'assegnazione dei turni successivi. **Contano
  per sempre**, pesati sugli eventi fatti (un no-show su dieci eventi pesa molto meno di uno su due); **li vedono il
  controllore e lo staff**; lo staff li toglie **solo a mano**, anche dopo. **Un turno ceduto per un buon motivo** (il
  trainer che lascia il turno al suo trainee) **non è un no-show**.

**Dopo l'evento** (c1, c2, c3)
- Servono: chi si era dato disponibile e ha controllato, chi no; chi ha prenotato e ha volato, chi no; **chi ha volato
  senza prenotare**.
- **Il PIREP per l'award «pilot support»** (e **«ATC support»** per chi ha controllato): **lo può mandare chiunque**; il
  sistema **verifica** se è valido e lo **segnala a chi valida**.
- **Award specifici di un evento**: per chi ha volato **una certa rotta**, **una tratta più lunga di x** (una distanza),
  **x tratte** volate, **un certo numero di voli** nell'evento, e simili.
- **La partecipazione riportata in automatico**: il sistema controlla solo i VID che sono entrati nell'hub **e hanno
  spuntato «riporta automaticamente la mia partecipazione»**; per chi l'ha spuntata crea **un PIREP che va ai
  validatori**, per piloti e controllori; tutti possono comunque riportare a mano. Vale per l'Online Day e per gli eventi
  liberi (c3).

**Le mail** (c1): a chi è stato messo in un turno o se il turno è cambiato; allo staff che valida i PIREP (oggi l'MD) che ci
sono PIREP da validare; a chi assegna gli award (oggi l'MD) che qualcuno deve riceverne uno. **Tutte disattivabili** dalle
impostazioni.

**La fine dell'evento** (c2): per il pubblico l'evento **sparisce quando termina**; allo staff restano statistiche e
informazioni; **i banner si eliminano 7 giorni dopo la fine**, per risparmiare spazio.

**La conservazione** (c3): le prenotazioni e i voli dei piloti, dopo un periodo, si cancellano e **restano solo le
statistiche**; i turni e le presenze ATC restano, perché il no-show conta per sempre.

**Decisi da me nel secondo giro, e approvati da Carmine** (c3): l'evento concluso sparisce anche dal calendario e dalla
ricerca, e il membro vede le sue prenotazioni passate in `/events/mine`; «prenota tutta la rotazione» prende le tratte
libere e compatibili e dice quali erano già prese; la penalità è proporzionale (§4.5); il periodo dei dati dei piloti è di
24 mesi, un'impostazione.

**Il quinto giro** (c5, i suggerimenti del design, §17.3): limiti a chi prenota e non vola, il promemoria del giorno prima,
cedere un turno, duplicare un evento; la gestione degli stand e il Gate Manager dentro il sito **dopo** M4.

**Il quarto giro** (c4, risposte alle domande di §17.2): **non tutti gli eventi hanno un roster**; un evento **in presenza**
può chiedere a chi viene **che materiale porta** (PC, monitor…), **se partecipa alle cene** organizzate, e fargli
**prenotare le attività parallele** (per esempio i simulatori di volo) (§4-bis). E la prenotazione su IVAO si potrebbe fare
in automatico (§0.2).

---

## 1. Il modello

Tutte le tabelle stanno in `EventsDbContext : ModuleDbContext`, con la sua `__EFMigrationsHistory_events`. Nessuna FK
verso il nucleo: VID, ICAO, callsign, id di award e di file sono colonne non vincolate. Orari in UTC, `datetime(6)`.

### 1.1 Chi possiede una riga

- **L'evento** è **`IOwnedByDepartment`** con `OwnerDepartmentMask` (l'ED c'è sempre, `ModuleBaseDepartment.Keep`),
  **`IVisible`**, **`IPublishable`**, **`IAuditable`** e **`[Audited]`**, area `Events`, **`IHasResourceScope`**
  (`events:event:{id}`), **`IProjectable`**.
- **Le righe dello staff figlie dell'evento** — aeroporti, rotte, slot, postazioni, regole di award — **copiano maschera e
  scope dell'evento** a ogni scrittura, come le leg di un tour (`CrudOptions.BeforeAuthorize`). Ognuna nella **sua area**
  (§6.1). **Le postazioni e i turni sono `IHasFir`**: il FIR della postazione, dal nucleo.
- **Le righe dei membri** — prenotazione, disponibilità ATC, PIREP di supporto — sono **`ISubmittedByMembers`** e
  **`IHasStakeholder`**: il membro le crea e le ritira, e **non le decide** (`DeniedToStakeholder`). Hanno la maschera
  dell'evento.
- **Chi collabora non entra nel «a cura di»**: AOD, staff dei FIR, FOD e MD ricevono i loro permessi **con `scope: ED`**
  (§6.2), quindi lavorano su ogni evento, perché l'ED è in ogni evento. Il «a cura di» resta per chi cura **tutto**
  l'evento insieme all'ED (un evento con il SOD).
- **Niente `IHasParticipants`**: darebbe al membro `View` sull'area, cioè i VID di tutti. Il membro legge le sue righe dai
  **suoi** endpoint (come i PIREP in M2 e il training in M3).

### 1.2 L'evento — `evt_events`

| Campo | Che cosa |
|---|---|
| `slug` | univoco; `/events/{slug}` |
| `kind` | una chiave del **vocabolario dei tipi del calendario**: `rfe`, `rfo`, `mse`, `onlineDay`, `event`… (⚖️ §17.2 n.1: sì) |
| `public_slots`, `private_slots` | i due interruttori che fanno il comportamento; il tipo li **preimposta** (`kindPresets`, §1.12): RFE pubblici, RFO entrambi, MSE privati, evento libero e online day nessuno |
| `whole_division` | l'evento vale su tutti gli aeroporti e le postazioni della divisione (l'online day) invece che sui suoi scali |
| `organizer`, `external_url` | `Division`, `Network` (HQ in collaborazione), `OtherDivision`; la pagina di chi organizza |
| `title`, `summary` | `Localized<string>` |
| `body_json` | la descrizione: un `BlockDocument` (piano §9.3) |
| `banner_media_id` | un file della media library |
| `starts_at_utc`, `ends_at_utc` | la finestra dell'evento |
| `visible_from_utc` | l'uscita programmata; vuoto = alla pubblicazione (§2.2) |
| `booking_opens_at_utc` | da quando si prenota; si chiude slot per slot, all'EOBT (§3.3) |
| `has_roster`, `shift_minutes` | l'evento ha un roster ATC (non tutti ce l'hanno); durata del turno (predefinita dall'impostazione, 60) |
| `in_person`, `venue` | evento in presenza (M4c, §4-bis): iscrizione con domande e attività; il luogo, testo tradotto |
| `status`, `published_at` | `PublishStatus` del nucleo |
| `visibility` | `Public` o `Members` |
| `cancelled_at`, `cancelled_by`, `cancellation_note` | l'annullamento (§2.3) |
| `roster_proposed_at`, `after_done_at` | fin dove sono arrivati i job (§8.4): così un giro perso si recupera |
| `row_version` | concorrenza ottimistica |

Lo stato si calcola dalle date (§2.1), come per i tour.

### 1.3 Gli aeroporti e la capacità — `evt_event_airports`

`event_id`, `icao`, `ordinal`, e la **capacità** (c1): `max_movements_per_hour`, oppure `max_arrivals_per_hour` e
`max_departures_per_hour`. Validati con `IAirportDirectory.FindAsync`. Un evento `whole_division` non ne ha.

### 1.4 Le rotte — `evt_routes`

`event_id`, `departure_icao`, `arrival_icao`, `route` (testo), `remarks`. Area **`EventRoutes`**: le scrive il FOD (c1). È
l'esempio della nota `autorizzare-su-un-pezzo…`, qui come entità sua. **Deciso con E4** (#223, nota
`2026-10-06-il-pubblico-degli-eventi`, piano 1.30): le note (`remarks`) sono tradotte, la rotta no; più rotte fra gli stessi due
aeroporti sono ammesse; nessun estremo deve essere uno scalo dell'evento; **mai da un aeroporto a sé stesso**; si mostrano
nell'ordine in cui sono scritte.

### 1.5 Gli slot — `evt_slots`

| Campo | Che cosa |
|---|---|
| `event_id`, `kind` | `Public` o `Private` |
| `event_airport_icao`, `is_arrival` | lo scalo dell'evento e il verso (per un pubblico, dedotti dagli ICAO) |
| `callsign`, `flight_number` | solo pubblico |
| `aircraft_types` | solo pubblico: uno o più tipi ICAO ammessi, validati con `IAircraftTypeDirectory` (lista di codici in JSON) |
| `departure_icao`, `arrival_icao` | solo pubblico |
| `off_block_utc`, `on_block_utc` | pubblico: EOBT ed EIBT; privato: l'orario allo scalo dell'evento sta in uno dei due |
| `stand` | pubblico: testo libero; privato: vuoto (§0.2). Con la fase 8.4 è **il gate del foglio**: vale quello assegnato e confermato, se c'è (`15-design-fase-8.md` §3) |
| `rotation_code`, `rotation_leg` | pubblico: la catena di cui la tratta fa parte, e il suo posto (§3.1) |
| `generated` | privato: creato dal generatore (§3.2) |
| `row_version` | |

Area **`EventBookings`**. Un pubblico è univoco su `(event_id, callsign, off_block_utc)`. Uno slot prenotato non si elimina:
lo staff prima toglie la prenotazione. **Deciso con E5** (#228, note `2026-10-06-il-foglio-degli-slot-e-l-esportazione` e
`2026-10-07-gli-slot-sulla-pagina-dell-evento`, piano 1.31): uno slot sta **sempre su uno scalo dell'evento** — una partenza
quando ne lascia uno, **anche fra due scali dell'evento**, altrimenti un arrivo; un volo fra due altri aeroporti è rifiutato —,
e il verso si fissa quando lo slot si scrive. **Il primo di `aircraft_types` è il tipo principale**, senza migrazione; il form di
uno slot ha due campi, «Tipo principale» e «Altri tipi».

### 1.6 Le prenotazioni — `evt_bookings`

| Campo | Che cosa |
|---|---|
| `event_id`, `slot_id` | **indice univoco su `slot_id`**: uno slot, una prenotazione |
| `booker_vid` | lo stakeholder |
| `aircraft_icao` | il tipo scelto fra quelli ammessi (pubblico) o dichiarato (privato) |
| `callsign`, `other_icao`, `other_time_utc` | solo privato: il volo del pilota, l'altro aeroporto e il suo orario |
| `paired_booking_id` | privato: l'arrivo e la partenza collegati, stesso gate (c1) |
| `flown_at`, `flown_session_id`, `flown_checked_at` | la verifica dopo l'evento (§5.1), e quando è stata fatta |
| `unflown_excused_by`, `unflown_excused_note` | lo staff toglie a mano un «prenotato e non volato» dal registro del pilota (§3.7) |
| `reminded_at` | il promemoria del giorno prima è partito (§3.8) |
| `created_at` | |

`ISubmittedByMembers`, `IHasStakeholder`, area `EventBookings`, `IVisible = Members`. **Ritirare cancella la riga**; il
registro di chi ha fatto che cosa è l'audit del nucleo (`[Audited]`). **Deciso con E6a ed E10h** (#233, #232, note
`2026-10-07-le-prenotazioni-sul-server` e `2026-10-07-il-ritiro-di-chi-ha-mandato-la-riga`, piano 1.32): una chiave dalla
prenotazione al suo slot con `RESTRICT` (uno slot prenotato non si elimina, nemmeno nel database) e **nessuna verso l'evento**;
la prenotazione ha **lo scope dell'evento** e la sua cura com'è quando lo staff agisce (un `IEventChild`), e **non è
`IAuditable`**: la sua storia è l'audit. Il pilota la ritira cancellandola perché l'entità porta `[WithdrawnByStakeholder]`,
e lo può portare perché **una prenotazione non porta nessuna decisione dello staff sul pilota**.

### 1.7 L'ATC — `evt_atc_positions`, `evt_atc_availability`, `evt_atc_shifts`

- **`evt_atc_positions`**: le postazioni da aprire — `callsign` dall'elenco del nucleo (`ref_ivao_atc_positions`), `fir`,
  `from_utc`, `to_utc` (predefinita la finestra dell'evento), una nota. `IHasFir`. Area `EventAtc`.
- **`evt_atc_availability`**: la disponibilità di un controllore per l'evento — `controller_vid`, finestre orarie (righe
  figlie `from_utc`, `to_utc`), una nota. Stakeholder il controllore.
- **`evt_atc_shifts`**: un turno — `position_id`, `controller_vid`, `from_utc`, `to_utc`, `origin` (`Proposed` dal sistema
  o `Staff`), `notified_at`, e l'esito (§4.5): `attendance` (`Unknown`, `Attended`, `NoShowProposed`, `NoShow`,
  `Excused`), `attendance_by`, `attendance_at`, `attendance_note`. `IHasFir` (quello della postazione), stakeholder il
  controllore. **I turni restano per sempre** (c3): sono il registro di affidabilità.

**Deciso con E11a** (#256, nota `2026-10-12-le-postazioni-e-la-disponibilita`, piano 1.34; le risposte di Carmine sulla #256: sì
alle dieci letture, e la (B) sulle finestre dei candidati):

- **le postazioni solo su un evento con un roster** (`has_roster`); l'interruttore del roster **non si spegne** mentre l'evento ha
  postazioni o disponibilità, come gli slot privati (E7) e l'evento in presenza (E16); **un evento con disponibilità non si
  elimina** (si annulla), e le sue postazioni se ne vanno con lui, ognuna con la sua riga dell'audit;
- **il `fir` lo copia il server** dalla directory del nucleo (`IAtcPositionDirectory`) quando si scrive il nominativo, **prima di
  chiedere il permesso**, mai il client: l'unico handler e il guardiano lo chiedono su quel FIR. Una postazione il cui nominativo
  non cambia **tiene il FIR con cui è stata scritta**, in modifica e in eliminazione, anche se la directory nel frattempo l'ha
  spostato o non lo elenca più. **La nota della postazione è dello staff**, in una lingua, e non va sulla pagina pubblica;
- **la disponibilità** porta `[WithdrawnByStakeholder]`: ritirarla cancella la riga con le sue finestre. La regola di Carmine sulla
  #232 è rispettata, perché **la decisione del roster è il turno**, una riga sua (E11b): sulla disponibilità niente si approva, si
  rifiuta o si conferma, lo staff la legge. **Le finestre sono righe figlie** del membro come la disponibilità: portano il
  controllore e l'evento, con gli stessi segni, così il guardiano le legge sulla riga. La nota del membro, in una lingua, al più
  500 caratteri, porta `[ErasedWith(nameof(ControllerVid))]` (E10n).

**Deciso con E11b** (#262, nota `2026-10-13-la-proposta-del-roster`, piano 1.35; le risposte di Carmine sull'issue #259 e sulla
#262):

- **il turno** (`EventAtcShift`) porta in più delle colonne qui sopra quelle che le regole di tutte le righe dell'evento chiedono:
  **`event_id`** (un `IEventChild`, con la cura e lo scope dell'evento), **il `fir` copiato dalla postazione** prima di chiedere il
  permesso — mai dalla directory —, **`reason`** (il perché della proposta, §4.3) e i campi di `IAuditable`. **`EventAtc.Edit` è
  negato all'interessato** (§6.1): nessuno dello staff aggiunge, sposta o toglie un turno suo, il superadmin compreso;
- **un turno scoperto non è una riga**: è un pezzo di `shift_minutes` di una postazione che nessun turno tocca, **calcolato alla
  lettura**, così una postazione aperta, spostata o tolta dopo la proposta, una durata del turno cambiata o un turno tolto dicono
  sempre i loro scoperti; `events.atcCoverage` e la pagina pubblica del roster contano con la stessa funzione (§4.4, §7.3);
- **le postazioni con dei turni**: il nominativo non cambia e le ore non si stringono lasciando un turno fuori
  (`events:errors.positionHasShifts`); **eliminare una postazione porta via i suoi turni**, ognuno con la sua riga dell'audit, **fino
  all'inizio dell'evento**, e dall'inizio una postazione con turni non si elimina. L'interruttore del roster non si spegne con dei
  turni, e **un evento con turni non si elimina** (si annulla). **«Duplica» non copia i turni** (§2.3-bis).

**Deciso con E12** (#268, nota `2026-10-14-la-pubblicazione-del-roster-e-la-cessione`, piano 1.35; la risposta di Carmine sulla #268):

- **l'evento** ha **`roster_published_at`**, il segno della pubblicazione (§4.4), scritto da `events-roster` come
  `roster_proposed_at`;
- **la cessione**, `evt_atc_shift_transfers` (`EventAtcTransfer`): il turno (`shift_id`, con una chiave verso il turno: un turno tolto
  porta via le sue richieste, ognuna con la sua riga dell'audit), l'evento, **chi cede** (`controller_vid`, lo stakeholder), **a chi**
  (`to_vid`, vuoto per «cerco un sostituto»), la nota di chi cede, lo stato (`Pending`, `Approved`, `Refused`, `Withdrawn`), chi ha
  deciso, quando e la sua nota; il `fir` **copiato dal turno** (`IHasFir`), la cura e lo scope dell'evento. `ISubmittedByMembers`,
  `IHasStakeholder`, `IVisible` ai membri, `[Audited]`, e **non** `[WithdrawnByStakeholder]`: la riga porta la decisione dello staff,
  e il membro la ritira **cambiandone lo stato** in `Withdrawn` (§4.4-bis).

**Deciso con E13a** (#278, nota `2026-10-16-le-verifiche-dopo-l-evento`, piano 1.36; le risposte di Carmine sull'issue #272): il turno
ha in più **`covered_by_vid`** (migrazione `AddAfterTheEventColumns`), **chi ha coperto** la postazione, scritto da `events-after` solo
accanto a un no-show proposto: **dall'archivio** (`OnlineAsync`, le connessioni sul nominativo con un VID diverso dal titolare, quella con
più minuti dentro il turno); **con il solo tracker nessuno** (la (A) di Carmine alla lettura 5). È una colonna di persona `…Vid`, con la
sua riga in `ErasureTests`.

### 1.8 Il PIREP di supporto — `evt_reports`, `evt_report_items`

- **`evt_reports`**: `event_id`, `vid`, `kind` (`Pilot`, `Atc`), `source` (`Manual`, `Auto`), `state` (`Submitted`,
  `Accepted`, `Rejected`), `verification` (`Valid`, `Partial`, `Invalid`, `Unavailable`), `decided_by`, `decided_at`,
  `decision_note`, `submitted_at`. Univoco su `(event_id, vid, kind)`. `ISubmittedByMembers`, `IHasStakeholder`, area
  **`EventReports`**, `IProjectable` (i segnali di award, §5.4).
- **`evt_report_items`**: un volo (callsign, partenza, arrivo, giorno) o un turno (postazione, da, a) dichiarato, con
  quello che la verifica ha trovato: la sessione, i minuti, la distanza in miglia, `verified`.

**Deciso con E14a** (#289, nota `2026-10-17-il-pirep-di-supporto`, lettura 1, piano 1.38): il PIREP ha in più `checked_at` (quando la
verifica ha guardato le voci l'ultima volta), `created_at`, `updated_at` e la cura dell'evento; è un `IEventChild` che adotta la cura
dell'evento prima che lo staff decida, con lo scope dell'evento (`IHasResourceScope`). La voce porta `event_id`, **il VID del membro**
(`vid`) e l'ordine (`ordinal`); per un volo `callsign`, `departure_icao`, `arrival_icao`, `flight_day`, per un turno `callsign` (la
postazione), `from_utc`, `to_utc`; e la verifica, `session_id` (solo un volo), `minutes`, `distance_nm` (solo un volo, al decimo),
`verified` (vuoto: non chiesto). Anche la voce è `ISubmittedByMembers`, `IHasStakeholder` e `IEventChild`, con il suo VID, perché il
guardiano legge il membro dalla riga che scrive e `[ErasedWith]` copre solo un dato nominato dalla stessa riga; **`[WithdrawnByStakeholder]`
sta sulla voce, non sul PIREP**, che porta una decisione dello staff e non si ritira. La migrazione è `AddSupportReports`, additiva.

### 1.9 Le regole di award — `evt_award_rules`

`event_id`, `award_id`, `kind` (`Pilot`, `Atc`), `criterion` da un **elenco chiuso** (c3), `parameters`:

| Criterio | Parametri | Esempio |
|---|---|---|
| `AnyFlight` / `AnyShift` | — | «pilot support», «ATC support» |
| `MinFlights` | N | almeno N tratte volate nell'evento |
| `Route` | partenza, arrivo | ha volato LIRF-LIRN |
| `RouteTimes` | partenza, arrivo, N | ha volato quella rotta almeno N volte |
| `MinLegDistance` | miglia | una tratta più lunga di x (dagli aeroporti del nucleo, con `GreatCircle` del nucleo — E10e, piano 1.28) |
| `MinAtcMinutes` | minuti, tipo di postazione facoltativo | almeno N minuti di controllo |

Righe figlie dell'evento, area `Events`. Un criterio nuovo è una riga dell'elenco nel codice, non un'espressione libera.

**Deciso con E14b** (#293, nota `2026-10-17-le-regole-di-award`, letture 1–2, piano 1.39; le letture accettate da Carmine sulla #293):
la regola (`EventAwardRule`) è un `IEventChild` con la cura e lo scope dell'evento, `[Audited]`, in cascata con l'evento, al più **50
per evento**; **un evento in presenza non ne ha** (non prende PIREP, `awardRuleInPerson`). **I parametri sono colonne, non un
`parameters` JSON**: `departure_icao`, `arrival_icao`, `count`, `distance_nm`, `minutes`, `position_type`, ognuna letta dai criteri che
la prendono e svuotata dal server per gli altri; `kind` lo scrive il server dal criterio. I limiti: un award **attivo** del catalogo;
gli aeroporti di una rotta noti al nucleo e diversi; `count` da 1 a 20; `distance_nm` da 1 a 10800; `minutes` da 1 a 1440;
`position_type` uno dei tipi delle postazioni della divisione, o nessuno. Accanto, **`evt_report_awards`**: una riga per PIREP e regola
soddisfatta (univoca su `(report_id, rule_id)`, mai cancellata), che proietta il segnale (la (A) di Carmine sull'issue #292, §5.4). La
migrazione è `AddAwardRules`, additiva, con la colonna `evt_events.auto_reports_cursor` (§5.1).

### 1.10 Le statistiche — `evt_event_stats`

Una riga per evento, **solo numeri, per sempre** (c3): slot pubblici e privati, prenotati, prenotati e volati, prenotati
e non volati, **volati senza prenotare**, disponibilità ATC date, turni, controllati, no-show, giustificati, PIREP mandati
e accettati, award segnalati; per un evento in presenza, iscritti, le somme delle risposte e i posti presi nelle attività.
Calcolata dopo l'evento (§5.1), ricalcolabile dallo staff.

**Deciso con E16** (#255, nota `2026-10-12-le-domande-e-l-iscrizione`, piano 1.34; le risposte di Carmine sulla #253 e sulla #255):
la tabella **nasce intera** con E16 (M4c prima di M4b), una riga per evento — indice univoco, cancellata con l'evento —, **solo
numeri**: le colonne qui sopra, **le somme delle risposte** (JSON, per domanda: i numeri della lista delle domande, §4-bis.2),
**i posti presi** (JSON, per attività) e quando sono state calcolate; la cura e lo scope dell'evento, nell'area `Events`. **In
E16 nessuno la scrive**: le somme dello staff si calcolano dalle iscrizioni. **E17** scrive quelle di un evento in presenza prima
che la conservazione ne cancelli le iscrizioni (`inPersonRetentionMonths`, letto da `events-retention`), **E13a** il resto dopo
l'evento.

**Deciso con E13a** (#278, nota `2026-10-16-le-verifiche-dopo-l-evento`, piano 1.36; la condizione di Carmine sull'issue #272): **«non
contato» non è 0**. La riga ha in più **`flown_unbooked_airports`** (migrazione `AddAfterTheEventColumns`): a quanti scali dell'evento,
nel loro ordine, il conto di chi ha volato senza prenotare è arrivato; **vuoto è «non contato»** — un evento di tutta la divisione, uno
senza scali, uno chiuso dopo trenta giorni prima di ogni conto —, e la lettura, «Ricalcola» e la scheda lo dicono («non contato»,
«contato su 2 dei suoi 3 scali»). I no-show nelle statistiche sono **proposti più confermati**; PIREP e segnali di award restano a 0
finché non ci sono le tabelle di E14a ed E14b; chi ha volato senza prenotare viene solo dalla verifica, e «Ricalcola» lo tiene com'è.
La riga si scrive sotto il blocco della riga dell'evento (`FOR UPDATE`), dal job e da «Ricalcola».

**Deciso con E14b** (#293, nota `2026-10-17-le-regole-di-award`, lettura 7, piano 1.39): `award_signals` sono le righe dell'evento in
`evt_report_awards` che segnalano quando le statistiche si scrivono (`points_out`), cioè le regole soddisfatte dai PIREP accettati.
**Deciso con E15b** (#301, nota `2026-10-17-la-conservazione-di-m4b`, lettura 3, piano 1.39): dopo la conservazione (§11) **«Ricalcola»
tiene i numeri** che `events-retention` ha scritto quando le righe non ci sono più — prenotati, volati e non volati, PIREP mandati e
accettati, segnali, disponibilità. ⚠️ I PIREP mandati e accettati sono un numero solo, piloti e controllori insieme: dopo la conservazione
un PIREP ATC deciso di nuovo non li sposta più (il limite accettato).

### 1.11 Le preferenze del membro

Una preferenza del modulo (`IModule.Preferences`, come M2): **«riporta automaticamente la mia partecipazione agli
eventi»**, spenta di predefinito (c3). Le mail si spengono con le preferenze delle notifiche del nucleo.

**Deciso con E14b** (#293, nota `2026-10-17-le-regole-di-award`, letture 10–11, piano 1.39): la preferenza è `events.autoReport`, un
booleano; il suo interruttore sta **in cima alla sezione «PIREP di supporto» di `/events/mine`**, che ora si vede sempre, anche a chi non
ha niente da mandare, perché la preferenza vale per gli eventi che verranno. La mail `events.reportsToValidate` si spegne dal profilo
come ogni mail del modulo.

### 1.12 Le impostazioni — `EventsSettings`

Impostazioni del modulo del nucleo, schermata generata, `Events.ManageSettings`. **I predefiniti non conoscono la
divisione** (test «XX»): i valori di IT (AS3, i tipi) li scrive la divisione.

| Impostazione | Predefinito | Fonte |
|---|---|---|
| `kindPresets` — per tipo di evento, gli interruttori `public_slots`, `private_slots`, `has_roster`, `whole_division`, `in_person`. **Una riga è un tipo degli eventi** (E4, nota `2026-10-06-i-tipi-che-un-evento-sceglie`, piano 1.30): il form di un evento offre i tipi del calendario che hanno una riga qui, e tutti finché non ce n'è nessuna; il server rifiuta gli altri quando il tipo si sceglie | vuoto; IT: `rfe`, `rfo`, `mse`, `onlineDay` | c1, c2 |
| `bookingGapMinutes` — distanza minima fra due prenotazioni dello stesso pilota | **10** | c1; §17.2 n.6 |
| `maxBookingsPerEvent` — quante prenotazioni un membro tiene in un evento (§3.5), da 1 a 200; una rotazione conta una | **5** | #314, nota `2026-11-01-il-tetto-delle-prenotazioni` |
| `shiftMinutes` — durata del turno se l'evento non la dice | 60 | c1 |
| `minimumAtcRating` — il rating minimo per candidarsi, dal vocabolario | nessuno; IT: AS3 | c1 |
| `maxConsecutiveShifts` (y), `breakShifts` (x) | 2, 1 | c1; §17.2 n.6 |
| `applicationsCloseDays` (x+y), `rosterPublishDays` (x) | **3**, **2**: lo staff ha un giorno per correggere | c2; §17.2 n.6 |
| `experienceMonths` — quanto indietro guardare le postazioni aperte | 12 | c1 |
| `noShowWeight` — peso della penalità (§4.5) | 1 | c3 |
| `attendanceMinimumMinutes` — minuti in un turno per dire «c'era» | 30 | §17.2 n.6 |
| `reportDays` — giorni dopo l'evento per mandare un PIREP di supporto | 14 | §17.2 n.6 |
| `pilotRetentionMonths` — prenotazioni e PIREP dei piloti dopo l'evento | 24 | c3 |
| `inPersonRetentionMonths` — iscrizioni e attività di un evento in presenza dopo l'evento | 3 | §4-bis |
| `reminderLeadHours` — anticipo del promemoria al pilota | 24 | §17.3 n.2 |
| `unflownThreshold` — prenotazioni non volate da cui il pilota ha i limiti (§3.7) | 3 | §17.3 n.1 |
| `restrictedWindowHours`, `restrictedMaxPerWindow` — per chi ha i limiti: al massimo K slot ogni H ore della finestra | 2 ore, 1 | §17.3 n.1 |
| `restrictedMaxPerEvent` — per chi ha i limiti: al massimo M slot nell'evento | 2 | §17.3 n.1 |
| `minimumFlightMinutes` — quanto dura almeno la sessione di una voce di volo verificata (§5.4), da 1 a 120 | 10 | E14b, la risposta 1 di Carmine sulla #293 (piano 1.39) |

**Deciso con E11a** (#256, nota `2026-10-12-le-postazioni-e-la-disponibilita`, piano 1.34; il sì di Carmine alle dieci letture),
i limiti dell'ATC, che la tabella non diceva: `shiftMinutes` da 15 a 720, e lo stesso intervallo per `shift_minutes` dell'evento
quando c'è; `minimumAtcRating` un rating ATC del vocabolario, o nessuno (le impostazioni lo scelgono da una lettura dell'area,
§4.1); `maxConsecutiveShifts` da 1 a 96, `breakShifts` da 0 a 96; `applicationsCloseDays` e `rosterPublishDays` da 0 a 60, e
**`rosterPublishDays` non più di `applicationsCloseDays`**: il roster si pubblica dopo la chiusura (nota
`2026-09-29-il-roster-atc` §2.5); `experienceMonths` da 1 a 60.

### 1.13 Dal nucleo, senza scriverlo nel modulo

- **Rating** (c1): «AS3 minimo» è un'impostazione scelta dal vocabolario. «TWR e GND ADC+, APP APC+, ACC ACC+, poi il
  minimo della postazione» sono **regole di IVAO**: stanno nel **vocabolario dei rating del nucleo** (come deciso in M3,
  n.4), che deve rispondere a due domande — il rating **preferito** per un tipo di postazione e il **minimo** di una
  postazione (estensione n.4). Il modulo non scrive numeri di rating.
- **Postazioni, aeroporti, aerei, distanze**: `IAtcPositionDirectory`, `IAirportDirectory` (con le coordinate),
  `IAircraftTypeDirectory`; la distanza è `GreatCircle` del nucleo (`Core/Airspace/`, E10e, nota
  `2026-09-30-la-distanza-fra-due-aeroporti-nel-nucleo`, piano 1.28).
- **Il nome di una persona**: dal nucleo, mai copiato; «persona cancellata» con l'helper del nucleo (A12a, #187, unita il 29
  settembre: `personName` e `isErased` in `web/src/shared/ui/people.ts`, la parola `people.deleted`, la colonna `col.person` della
  lista generata). **Dall'11 ott 2026** (E10m, #252, nota `2026-10-11-un-solo-lettore-dei-nomi`, decisa da Carmine sull'issue
  #247, piano 1.33): il nucleo ha **un solo lettore dei nomi per VID**, `MemberNames.ReadAsync` (`Core/People/`). ~~**Il modulo
  non l'ha ancora adottato**: legge i nomi con il suo `EventsPeople.NamesAsync`, che resta finché una piccola fase del modulo
  non lo fa rispondere con il lettore del nucleo (`EventMemberDto` e `Member` restano come sono).~~ **Dal 14 ott 2026** (E4d, #263,
  nota `2026-10-14-gli-eventi-sul-lettore-dei-nomi`, piano 1.35): **gli eventi leggono i nomi con `MemberNames.ReadAsync`** del
  nucleo; `EventsPeople.NamesAsync` resta come una riga che lo chiama, per i suoi chiamanti nel modulo, e `EventMemberDto` e
  `Member` restano come sono. Un utente con un VID sotto uno non ha più un nome, come vuole la decisione sulla #247 (una persona
  cancellata non ha nome).

---

## 2. Il ciclo di vita dell'evento

### 2.1 Gli stati, dalle date

| Stato | Quando | Chi lo vede |
|---|---|---|
| **Bozza** | `status = Draft` | staff |
| **Programmato** | pubblicato, prima di `visible_from_utc` | staff |
| **Annunciato** | visibile, prima di `booking_opens_at_utc` | tutti |
| **Prenotazioni aperte** | da `booking_opens_at_utc`, finché resta uno slot con EOBT futuro | tutti |
| **In corso** | fra `starts_at_utc` ed `ends_at_utc` (si prenota ancora, slot per slot) | tutti |
| **Concluso** | dopo `ends_at_utc` | **solo staff** e, per le proprie righe, il membro (c2) |
| **Annullato** | `cancelled_at` scritto | tutti fino alla fine, con la nota |

Per l'ATC: **candidature aperte** fino a inizio − `applicationsCloseDays`; **roster pubblicato** da inizio −
`rosterPublishDays` (§4.4). Nessun job cambia uno stato: il server lo calcola a ogni richiesta (§10.2).

### 2.2 Pubblicare, e l'uscita programmata

- **Pubblica** (`Events.Edit`) controlla: titolo e riassunto in tutte le lingue della divisione, date coerenti
  (`visible_from ≤ booking_opens ≤ starts < ends`), gli scali per un evento a slot, il link per un evento di altri. I
  rifiuti con `Refusals`. **Deciso con E3b** (#221, nota `2026-10-06-le-regole-di-pubblica`, piano 1.30): gli stessi controlli
  si chiedono **a ogni modifica di un evento pubblicato**, e l'ultimo scalo di un evento pubblicato con slot non si elimina; un
  evento con slot, anche solo privati, esce solo con `booking_opens_at_utc`.
- **L'uscita programmata** ha la forma dei tour: la riga è pubblicata e la **data** dice da quando si vede. Alle tre
  domande della nota `il-documento-dice-di-se`: esce la riga com'è (è già passata dai controlli); il rifiuto non può
  capitare all'ora X; il contrario (sparire a una data) è la fine dell'evento (§2.4). La proiezione segue con il job
  `events-release` (§8.4). Tour ed eventi hanno la stessa forma: al terzo modulo passa nel nucleo (⚖️ §17.2 n.4: sì).

### 2.3 Annullare, eliminare

- **Annulla** (`Events.Edit`): `cancelled_at` e una nota tradotta; mail a chi ha prenotato o ha un turno.
- **Elimina** (`Events.Delete`, `DeletePolicy`): solo senza prenotazioni, disponibilità, turni o PIREP; altrimenti si
  annulla. Chi collabora non elimina (§6.3). **Deciso con E4** (piano 1.30): eliminare porta via le rotte nello stesso
  salvataggio, quindi chi elimina deve avere anche `EventRoutes.Edit`.
- **Deciso con E14a** (#289, nota `2026-10-17-il-pirep-di-supporto`, lettura 13 cambiata da Carmine sulla #289, piano 1.38): **un
  evento non si elimina più da mezz'ora dopo il suo inizio, o da quando ha un PIREP**, quale delle due venga prima, con o senza righe
  dei membri (`eventStarted`, `EventSaving.StartedTooLongAgo`: dopo inizio + 30 minuti, non un istante prima; `eventHasReports`). Si
  può sempre **annullare**: resta, mostrato come annullato, con le sue prenotazioni e i suoi dati.

### 2.3-bis Duplicare un evento

**«Duplica»** (`Events.Edit`, §17.3 n.4): gli RFE e gli online day si ripetono, e rifare tutto a mano è dove nascono gli
errori. Si sceglie la **nuova data d'inizio** e un nuovo slug; l'hub crea **una bozza** con tutti gli orari spostati della
stessa differenza e copia: titolo, descrizione e banner; scali con la capacità; rotte; regole di award; postazioni ATC e
loro finestre; domande e attività di un evento in presenza; e, **a scelta**, gli slot pubblici con le rotazioni (gli orari
di un RFE cambiano spesso da un anno all'altro). **Non copia niente dei membri**: prenotazioni, disponibilità, turni,
iscrizioni, PIREP. Un solo endpoint, una transazione; i privati si rigenerano dalla capacità. Ogni blocco copia le righe che
esistono nella sua fase (M4a gli scali e gli slot, M4b le postazioni e le regole, M4c domande e attività).

**Deciso con E8b** (#249, nota `2026-10-11-duplica-e-la-cancellazione-negli-eventi`, piano 1.33; le risposte di Carmine
sull'issue #248):

- **la nuova data d'inizio è un istante**, in UTC, non un giorno, e **ogni orario si sposta della stessa differenza**: l'inizio,
  la fine, «visibile da» e l'apertura delle prenotazioni quando ci sono, e i due orari di ogni slot pubblico copiato. Un nuovo
  inizio che sposterebbe un orario dell'evento **fuori dal calendario** è rifiutato sul suo campo;
- **la copia** è l'evento con tutte le sue impostazioni e **nella stessa cura**, sempre **una bozza** — mai pubblicata, non
  annullata, senza i segni dei job —, e **ogni evento si duplica, in ogni stato**. **Il banner si copia finché la libreria lo
  ha** (i file di un evento se ne vanno sette giorni dopo la sua fine, §2.4, e la bozza mostrerebbe un'immagine rotta); **la
  descrizione si copia com'è scritta**;
- gli scali con la capacità e le rotte come sono; **gli slot pubblici a scelta**, con le rotazioni, e **non ricontrollati** con
  gli aeroporti e i tipi che il nucleo conosce oggi: li ricontrolla il form al primo salvataggio;
- **gli slot privati** (la (A′), decisa da Carmine): la copia li genera **nella sua transazione**, con il generatore di E7,
  **quando i suoi slot pubblici ci sono già** — li ha copiati, oppure l'evento non ne prende —; **altrimenti li lascia a
  «Genera»**, premuto dopo che la tabella nuova è caricata: mai oltre la capacità. Quando il generatore li rifiuta (nessuno
  scalo con una capacità, più di 5.000) la copia è fatta senza privati, e la risposta dice perché;
- **chi duplica**: `Events.Edit` **sull'evento nuovo** — quindi **un grant su un evento solo non duplica** (E10i: mai un evento
  nuovo) — e il permesso dell'area di ogni riga che la copia scrive, come per eliminare: `EventRoutes.Edit` quando l'evento ha
  delle rotte, `EventBookings.Edit` quando la copia porta degli slot. Chiesti all'unico handler **prima di scrivere**: senza uno
  di loro 403, e niente scritto;
- **l'indirizzo** ha le regole del form (`mine` riservato) ed è libero, altrimenti è rifiutato, anche quando risponde l'indice
  univoco; **il tipo non si sceglie di nuovo**: la copia tiene quello dell'evento di partenza anche se la divisione non lo offre
  più, e lo staff lo cambia nel form;
- **la pagina**: «Duplica» nella barra di un evento, e una pagina con il form generato — la nuova data d'inizio, il nuovo
  indirizzo, e «copia gli slot pubblici» su un evento che ne prende —; dopo, l'evento nuovo.

**Deciso con E17** (#271, nota `2026-10-15-le-attivita-e-la-conservazione-breve`, piano 1.35; le risposte di Carmine sull'issue
#267 e sulla #271): «Duplica» **copia le domande** — il tipo, le parole, le scelte **con le loro chiavi com'erano**, obbligatoria,
l'ordine — **e le attività**, con la finestra spostata della stessa differenza; mai le iscrizioni né i posti. Chi duplica un evento
con attività ha anche il permesso della loro area, `EventBookings.Edit` (§4-bis.1), come per le rotte. **Non copia i turni dell'ATC**
(E11b, nota `2026-10-13-la-proposta-del-roster`, piano 1.35): sono righe di membri, e la copia ha il suo roster alla sua chiusura.

**Deciso con E14b** (#293, nota `2026-10-17-le-regole-di-award`, lettura 6, piano 1.39): «Duplica» **copia le regole di award** —
l'award, il criterio e i parametri come sono, nella cura della copia, senza ricontrollarli (un award ritirato si rifiuta al prossimo
salvataggio della regola) —; sono dell'area `Events`, e chi duplica non ha bisogno di un permesso in più. Con le postazioni di E11a, la
riga di E15b «Duplica copia anche postazioni e regole di award» è fatta; E15b ne ha scritto il test (postazioni, regole, e niente dei
membri né dei segni dei job).

### 2.4 La fine dell'evento

Dopo `ends_at_utc` (c2):

- **per il pubblico l'evento non esiste più**: la pagina risponde 404 a chi non è staff, la lista e il blocco lo tolgono,
  e anche **calendario e ricerca** (`events-release` riproietta, e la proiezione di un evento concluso è vuota);
- il membro vede le sue prenotazioni, i suoi turni e i suoi PIREP in `/events/mine`;
- lo staff ha tutto, con le statistiche (§5.1);
- **i banner e le immagini della descrizione** sono dichiarati come usi fino alla fine + **7 giorni**
  (`MediaUseProjection`): il job del nucleo `media-expiry` li elimina se nessun altro li usa.

---

## 3. I piloti

### 3.1 Gli slot pubblici e le rotazioni dal foglio

Lo staff (`EventBookings.Edit`) **incolla una tabella** copiata da un foglio di calcolo (arriva come testo separato da
tabulazioni) **o carica un CSV** (c2; niente `.xlsx`, c3), con una riga d'intestazione: `callsign`, `flight_number`,
`aircraft_types` (separati da `/`), `departure_icao`, `off_block_utc`, `arrival_icao`, `on_block_utc`, `stand`, e facoltativi
`rotation` (un codice qualunque) e `leg` (il posto nella catena). L'import:

- valida **tutto o niente**, con i rifiuti per riga in `Refusals` (`rows[12].aircraft_types`);
- controlla ogni **catena**: tratte ordinate nel tempo, l'arrivo di una è la partenza della successiva, **ogni due tratte
  uno scalo dell'evento**, la distanza di `bookingGapMinutes` fra una tratta e l'altra (così una rotazione intera è
  prenotabile);
- **aggiunge**, oppure **sostituisce gli slot pubblici liberi** (quelli prenotati non si toccano);
- una sola transazione, un solo endpoint.

Poi lista e form generati per le correzioni. Nessuna griglia scritta a mano.

**Deciso con E5** (#228, nota `2026-10-06-il-foglio-degli-slot-e-l-esportazione`, piano 1.31; le risposte di Carmine sulla #228):

- **la tabella la legge il server**: la richiesta porta il testo, incollato o letto dal browser da un CSV; le colonne in
  qualunque ordine, tabulazioni, altrimenti punti e virgola, altrimenti virgole; le righe contate come le conta la tabella;
  **al più mille**; gli orari **solo in UTC, scritti `2026-10-17 14:30`**;
- la cella `A320/A20N` dice **il tipo principale per primo** (nota `2026-10-07-gli-slot-sulla-pagina-dell-evento`);
- «ogni due tratte uno scalo dell'evento» non ha una regola sua: ogni slot è già su uno scalo dell'evento (§1.5); le tratte di
  una rotazione vanno per posto, e **scritte tutte senza posto lo prendono dagli orari**; alcune con e alcune senza, o un posto
  due volte, sono rifiutate; il form di uno slot è tenuto alle stesse regole;
- **«sostituisci»** toglie i pubblici liberi; **«elimina i liberi»** tutti i liberi dell'evento, privati compresi;
- nessun caricamento su un evento senza slot pubblici o senza scali; l'interruttore degli slot pubblici non si spegne finché
  l'evento ne ha; uno scalo con degli slot non si elimina né si rinomina; eliminare un evento porta via i suoi slot;
- **la finestra dell'evento**: l'orario di uno slot allo scalo dell'evento — l'off block di una partenza, l'on block di un
  arrivo — cade fra **sei ore prima dell'inizio e sei ore dopo la fine**, nel caricamento e nel form; l'orario all'altro
  aeroporto è libero. Cambiare le date di un evento non ricontrolla gli slot già scritti.

### 3.2 Gli slot privati generati

Per un evento con `private_slots`, lo staff preme **«genera gli slot privati»** (§1.3; c1, c2):

1. per ogni scalo e ogni ora della finestra di prenotazione, il posto libero è la capacità meno gli slot pubblici di
   quell'ora (per verso, o in totale se la capacità è in movimenti);
2. i privati si distribuiscono **a intervalli regolari** nell'ora, lontano dagli orari dei pubblici;
3. rigenerare **sostituisce i privati liberi**; quelli prenotati restano e contano nella capacità.

Uno slot privato ha solo scalo, verso e orario. Per un **MSE** (solo privati) la capacità è tutta privata.

**Deciso con E7** (#246, nota `2026-10-11-gli-slot-privati`, piano 1.33; le risposte di Carmine sulla #246):

- **le ore sono quelle dell'evento**, non «della finestra di prenotazione»: dall'inizio, un'ora ciascuna, e l'ultima tagliata
  alla fine con la sua parte della capacità, arrotondata per difetto. Nessun privato nel margine di sei ore che E5 lascia a
  uno slot pubblico (§3.1), e un pubblico in quel margine non toglie posto a nessuna ora;
- **i passi regolari**: un'ora che prende N slot è tagliata in N passi uguali dal suo inizio, al minuto intero; ogni orario che
  lo scalo tiene già prende **il passo libero più vicino** — a parità, il primo —, e i privati prendono i passi rimasti;
- **per verso o in movimenti**: con arrivi e partenze ogni verso ha i suoi passi; in movimenti i due versi dividono i passi, e
  i privati vanno ad arrivi e partenze così che l'ora resti pari quanto può — un arrivo per primo quando sono pari. Un verso
  senza numero non prende privati, uno scalo senza capacità nessuno;
- **che cosa tiene un'ora**: ogni volo che resta, in ogni scalo dell'evento che tocca e nel suo verso — un pubblico com'è
  scritto, un privato prenotato com'è scritto dal suo pilota. **Un volo fra due scali dell'evento conta in tutti e due**, anche
  se la pagina e l'esportazione lo mettono fra le partenze del primo; e l'altro aeroporto di un privato può essere un altro
  scalo dell'evento (Carmine, sapendolo: vi prende posto senza tenervi uno slot, finché la generazione dopo non lo conta);
- **rigenerare** sostituisce i privati liberi; quelli prenotati restano, con la loro prenotazione, e contano come un pubblico.
  Una generazione prende **la riga dell'evento `FOR UPDATE`**, in una transazione `READ COMMITTED`, e rilegge l'evento sotto
  il blocco: di due insieme la seconda aspetta, poi sostituisce quello che la prima ha scritto. Un pilota che prenota nello
  stesso istante uno slot che se ne va, o un deadlock, è un **409** «leggi di nuovo»;
- **i rifiuti**: un evento senza slot privati; un evento in cui nessuno scalo ha una capacità; e **più di 5.000 privati** per
  generazione, **contati prima di costruirne uno**. Si genera su una bozza come su un evento pubblicato, e il codice non
  conosce il tipo dell'evento: legge gli interruttori. **Cambiare la capacità o le date non rigenera da sé**: i privati liberi
  restano com'erano finché lo staff non preme di nuovo «Genera»;
- **l'interruttore degli slot privati non passa da acceso a spento finché l'evento ne ha** (la risposta 2 di Carmine, contro
  la raccomandazione): lo staff elimina prima i liberi e toglie le prenotazioni, come per i pubblici (§3.1). Solo quel
  passaggio: un evento che non ha mai avuto l'interruttore acceso non è toccato dalla regola. ⚠️ La regola legge i privati
  quando l'evento si salva: una generazione che si conclude nello stesso istante può lasciarne qualcuno su un evento spento,
  e lo staff li toglie con «elimina i liberi».

### 3.3 Prenotare uno slot pubblico

Con il login, da `booking_opens_at_utc` e **finché l'EOBT dello slot è futuro** (c2):

1. il pilota sceglie uno slot libero (filtri: arrivi o partenze, orario, tipo di aereo, compagnia, rotazione) e il tipo di
   aereo fra quelli ammessi;
2. il server controlla la finestra, lo slot, e la **compatibilità** (§3.5);
3. **inserisce** la prenotazione; se un altro l'ha presa un istante prima, l'indice univoco risponde e il pilota legge
   «slot appena preso da un altro pilota» (§10.1).

**«Prenota tutta la rotazione»** prende in una transazione **le tratte libere e compatibili** e dice quali erano già prese
(c3). Si prenota anche una tratta sola, o due non attaccate (c2).

**Deciso con E6a ed E6b** (#233, #240, note `2026-10-07-le-prenotazioni-sul-server` e `2026-10-09-le-pagine-delle-prenotazioni`,
piano 1.32; le risposte di Carmine sulle due PR):

- **le risposte del server**: i rifiuti sui campi `slotId` e `aircraftIcao`; «slot appena preso da un altro pilota» quando
  risponde l'indice univoco; **un deadlock è un 409 «riprova», mai «preso»**; 404 per un evento che il pilota non vede;
- si prenota **fino all'off block**, anche un arrivo; un evento annullato non prende prenotazioni e tiene quelle che ha;
- **la rotazione intera con un aereo solo**, chiesta da una qualunque delle sue tratte: sempre 200, con le tratte prenotate e il
  perché di ognuna delle altre; 409 se il database annulla tutta la transazione;
- **«Prenota» sta nel dialog dello slot**, e si offre solo quando il server lo accetterebbe (un membro che ha fatto il login,
  uno slot libero, le prenotazioni aperte, l'off block da venire); altrimenti il dialog dice perché no, e niente su uno slot
  preso da un altro; l'aereo si sceglie fra i tipi ammessi, **il principale già scelto**;
- **«Tuo»** sugli slot del lettore, letti dalla sua lista e mai dalla pagina, che continua a dire solo libero o preso;
- **i filtri** sulla pagina e nell'indirizzo: partenze o arrivi, le ore allo scalo dell'evento, il tipo d'aereo, la rotazione,
  e **la compagnia**, cioè le lettere con cui comincia il nominativo.

### 3.4 Prenotare uno slot privato

Il pilota sceglie uno slot generato (scalo, verso, orario) e scrive **callsign, aereo, l'altro aeroporto e il suo
orario** (c1, c2). Un arrivo può chiedere **la partenza collegata**: il pilota sceglie anche uno slot privato di partenza
dallo stesso scalo, e le due prenotazioni nascono insieme, collegate (`paired_booking_id`), perché il Gate Manager dia lo
stesso gate. Nessuna conferma dello staff: la capacità è già decisa dal generatore.

**Deciso con E7** (#246, note `2026-10-11-gli-slot-privati` e `2026-10-10-il-ritiro-di-un-volo-collegato`, piano 1.33; le
risposte di Carmine sulla #246 e sull'issue #245):

- **il volo**: uno slot privato fra quelli liberi, il nominativo, l'aereo (un tipo che il nucleo conosce), **l'altro
  aeroporto** — uno che il nucleo conosce, non lo scalo dello slot, anche un altro scalo dell'evento — e **il suo orario**. Un
  arrivo lascia l'altro aeroporto a quell'orario e arriva allo slot; una partenza lascia lo slot e arriva là a quell'orario.
  L'orario all'altro aeroporto è libero, come per un pubblico, e va solo in ordine. Il volo sta sulla prenotazione (§1.6), e
  **lo legge un posto solo, `BookedFlight`**: la lista del pilota, quella dello staff, le mail, il promemoria, l'esportazione;
- **fino a quando**: si prenota e si ritira **fino all'off block del volo** — per una partenza il suo orario allo scalo, per
  un arrivo l'orario in cui il pilota lascia l'altro aeroporto —; un privato libero si offre finché il suo orario allo scalo è
  futuro;
- **la partenza collegata**: una partenza privata **dallo stesso scalo**, libera, dello stesso evento, che lascia il gate
  **almeno `bookingGapMinutes` dopo l'on block dell'arrivo**; solo un arrivo ne porta una. **La vola lo stesso aereo**, con un
  nominativo suo, che la pagina propone uguale a quello dell'arrivo. Le due nascono in una transazione — prima la partenza, poi
  l'arrivo che la nomina: `paired_booking_id` sta sull'arrivo —, **o nessuna**, anche quando l'indice univoco risponde nello
  stesso istante;
- **le risposte**: ogni rifiuto sul suo campo, quelli della partenza sotto `departure.…`; uno slot pubblico mandato al verbo dei
  privati è rifiutato, come un privato a quello dei pubblici; un deadlock è 409 «riprova»; 404 per un evento che il pilota non
  vede; **201** con la prenotazione e la partenza collegata;
- **quando uno dei due voli collegati se ne va** — ritirato dal pilota o tolto dallo staff — **il legame si scioglie e l'altra
  prenotazione resta** (la strada A, §3.6). Una coppia nasce insieme e non si rifà: chi la rivuole ritira quella rimasta e
  prenota di nuovo le due.

### 3.5 La compatibilità

Fra due prenotazioni dello stesso pilota nello stesso evento — intervalli `[EOBT, EIBT]`, per un privato dall'orario allo
scalo e dall'altro orario — ci sono **almeno `bookingGapMinutes`**, in un senso o nell'altro (c1, c2). ~~Nessun limite di
numero.~~ **Dal 1 nov 2026 un tetto per tutti** (#435, issue #314, nota `2026-11-01-il-tetto-delle-prenotazioni`, Carmine in chat al
master il 19 ottobre e il 1 novembre): un membro prenota in un evento al più **`maxBookingsPerEvent`** della divisione (§1.12); le
tratte di una rotazione contano **una**, comunque siano prenotate, ogni altro slot uno, e un arrivo privato e la sua partenza
collegata **due**; si controlla nei tre verbi del pilota, dopo la compatibilità e i limiti di chi non vola, sotto lo stesso blocco
del pilota qui sotto, e si rifiuta solo ciò che fa crescere il conto oltre il tetto (`events:errors.bookingMaxPerEvent`). Due richieste dello stesso pilota nello stesso istante si serializzano con un blocco (`SELECT … FOR UPDATE`) sulla
riga della sua prima prenotazione dell'evento, o sulla riga dell'evento se è la prima: la regola la controlla il server,
una volta, con le prenotazioni già salvate davanti. **Deciso con E6a** (#233, piano 1.32): la transazione di una prenotazione legge il
confermato (**`READ COMMITTED`**) — con l'isolamento predefinito le prime prenotazioni di due piloti bloccherebbero lo stesso
intervallo dell'indice e andrebbero in deadlock —, e l'evento si rilegge sotto il blocco. ⚠️ Con il log binario in formato
`STATEMENT` una transazione così non scrive: il formato della MariaDB condivisa **non è verificato**, e si prova con la prima
prenotazione sull'installazione di prova (piano §2.5). **Deciso con E7** (#246, nota `2026-10-11-gli-slot-privati`, piano
1.33): per un privato l'intervallo è quello **del volo che il pilota ha scritto**, dall'off block all'on block (`BookedFlight`),
contro ogni sua prenotazione nell'evento, pubblica o privata, sotto lo stesso blocco; e fra un arrivo e la sua partenza
collegata lo stesso `bookingGapMinutes` (§3.4).

### 3.6 Ritirare, togliere

Il pilota ritira **fino all'EOBT** (c3): la riga si cancella e lo slot torna libero. Lo staff (`EventBookings.Edit`) toglie
una prenotazione con un motivo: mail `bookingRemoved`. **Deciso con E6a** (#233, piano 1.32; le risposte di Carmine): il motivo è
**obbligatorio**, va nella mail e **non si conserva** (l'audit dice chi ha tolto che cosa e quando), e lo staff toglie in
qualunque momento; «togli» si autorizza sulla cura dell'evento **com'è ora**, non com'era il giorno della prenotazione (dal 4 nov
2026 la prenotazione la prende con `RowCare.Adopt` del nucleo, come valore salvato, perché il guardiano giudica una cancellazione
sui dipartimenti caricati: nota `2026-11-05-la-cura-che-una-riga-prende-dal-genitore`, #447, piano 1.48); la mail
parte dopo la cancellazione. **Uno slot prenotato si corregge ancora**: la prenotazione resta, e **il pilota è avvisato quando
cambia il volo che ha prenotato** — nominativo, orari, aeroporti, tipi ammessi — con `bookingChanged`; lo stand e il numero di
volo non avvisano nessuno, e la compatibilità con le altre sue prenotazioni non si ricontrolla (un ritocco degli orari di molti
slot non deve far togliere le prenotazioni una a una).

**Deciso con E7** (#246, nota `2026-10-10-il-ritiro-di-un-volo-collegato`, piano 1.33; la risposta di Carmine sull'issue #245,
**la strada A**): il ritiro del pilota, o «togli» dello staff, di **uno dei due voli collegati** (§3.4) cancella solo quella
prenotazione; **il legame si scioglie e l'altra resta**, una prenotazione privata qualunque — se se ne va la partenza, lo
stesso salvataggio svuota `paired_booking_id` dell'arrivo. Il pilota non perde mai una prenotazione che non ha ritirato, e lo
staff toglie solo il volo che nomina: la mail `bookingRemoved` parla del volo tolto e di nessun altro. Vale in ogni momento,
anche quando l'off block dell'arrivo è passato e la partenza si ritira ancora. Un privato si ritira fino all'off block del suo
volo (§3.4).

### 3.7 Chi prenota e non vola (M4b)

Con le prenotazioni illimitate, all'apertura qualcuno può prendere molti slot e volarne pochi. **Il registro del pilota**
(§17.3 n.1), come quello del controllore (§4.5). **Dal 1 nov 2026** (#435, nota `2026-11-01-il-tetto-delle-prenotazioni`, punto 7, la
(A) di Carmine) chi ha questi limiti ha anche il tetto della divisione (§3.5), e decide il più basso: i limiti contano ogni tratta di
una rotazione, il tetto la conta una; se l'evento alza i suoi limiti sopra il tetto, decide il tetto.

- **che cosa conta**: le prenotazioni verificate come **non volate** (§5.1) negli ultimi `pilotRetentionMonths` — le righe
  che il modulo tiene —, meno quelle che lo staff ha tolto a mano (`unflown_excused_*`, per esempio un guasto della rete);
- **la regola**: un pilota con almeno **`unflownThreshold`** prenotazioni non volate prenota **al massimo
  `restrictedMaxPerWindow` slot in ogni fascia di `restrictedWindowHours` ore** della finestra dell'evento, e **al massimo
  `restrictedMaxPerEvent` slot** nell'evento. Tutti e tre si configurano nelle impostazioni, e l'evento può cambiarli per sé;
- il server lo controlla con la compatibilità (§3.5), con lo stesso blocco sulla riga del pilota; il rifiuto dice perché e
  fino a quando;
- **lo vedono il pilota** (`/events/mine`) **e lo staff**; lo staff toglie una voce solo a mano, con una nota.

Serve la verifica dopo l'evento, quindi la regola vale da M4b (fase E13); prima, nessun pilota ha un registro.

**Deciso con E13b** (#283, nota `2026-10-16-i-no-show-i-registri-e-i-limiti`, letture 5–9, piano 1.37; le risposte di Carmine
sull'issue #280 e sulla #283):

- **il registro** conta le prenotazioni verificate (`flown_checked_at`), senza volo e non tolte (`unflown_excused_by` vuoto) di eventi
  finiti negli ultimi `pilotRetentionMonths`, dalla fine dell'evento; lo staff lo legge in **`/staff/events/pilots`** (§7.2), una lettura
  scritta a mano (`GET /api/events/bookings/register`), solo con `EventBookings.View` **senza uno scope di risorsa** (la (b) di Carmine,
  `HasUnscoped` di E10u, §6.2); il dettaglio è la lista del motore delle prenotazioni con `filter[bookerVid]`;
- **«togli»** di una prenotazione non volata (`POST /api/events/bookings/{id}/excuse`, nota obbligatoria fino a 1000 caratteri):
  `EventBookings.Edit` sulla prenotazione, una volta, sotto un `FOR UPDATE` sulla riga; la prenotazione tiene `[WithdrawnByStakeholder]`
  (la decisione cade dopo il volo). Le statistiche non cambiano;
- **le fasce** sono fisse, dall'inizio dell'evento, ogni `restrictedWindowHours` ore, e una prenotazione cade in quella del suo orario
  allo scalo dell'evento (l'off block di una partenza, l'on block di un arrivo); il pilota con i limiti tiene al più K per fascia e M
  nell'evento, contate con quelle già salvate e con quelle della stessa richiesta (la rotazione, la partenza collegata), sotto il blocco
  del pilota, dopo la compatibilità. I tre limiti dell'evento sostituiscono uno a uno quelli delle impostazioni; la soglia è solo delle
  impostazioni;
- **il rifiuto** porta due chiavi sul campo `slotId` (`bookingRestrictedWindow`, `bookingRestrictedEvent`), e numeri e data la pagina li
  legge da **`GET /api/events/mine/record?eventId=`**, il registro del membro, che `/events/mine` mostra; **fino a quando** è la fine
  dell'evento della `(n − s + 1)`-esima prenotazione contata più vecchia più `pilotRetentionMonths`;
- **le impostazioni**: `noShowWeight` 1 (0–10), `unflownThreshold` 3 (1–100), `restrictedWindowHours` 2 (1–48),
  `restrictedMaxPerWindow` 1 (1–50), `restrictedMaxPerEvent` 2 (1–200), gli stessi limiti per i tre dell'evento.

### 3.8 Il promemoria del giorno prima

`reminderLeadHours` (24) prima dell'EOBT di ogni sua prenotazione, il pilota riceve **`bookingReminder`** (§17.3 n.2):
callsign e numero di volo, aereo, partenza e arrivo con gli orari, il gate, **la rotta del FOD** se ce n'è una per quella
coppia di aeroporti, e la nota «se il callsign è già occupato sulla rete, collegati con un altro». Più prenotazioni vicine
nello stesso evento stanno in una mail sola. Il job `events-reminders` (§8.4) lo manda una volta (`reminded_at`).

**Deciso con E6b** (#240, nota `2026-10-09-le-pagine-delle-prenotazioni`, piano 1.32): **«vicine»** sono le prenotazioni dello
stesso pilota nello stesso evento, non ancora ricordate, il cui off block cade entro `reminderLeadHours` dopo la prima dovuta —
le tratte di una sera sono una mail, un volo un giorno dopo ha la sua —; `reminded_at` si scrive **prima** della mail
(`[NotAudited]`: una mail che non entra in coda è un promemoria perso, mai uno mandato due volte); due giri insieme si mettono in
fila su un `SELECT … FOR UPDATE`; il job decide dai suoi dati, quindi un giro in ritardo ricorda ciò che è ancora dovuto e uno
ripetuto non trova niente; uno slot spostato dopo il suo promemoria non si ricorda di nuovo (l'ha detto `bookingChanged`); gli
slot privati aspettano E7. **Deciso con E7** (#246, nota `2026-10-11-gli-slot-privati`, piano 1.33): il promemoria di uno slot
privato parte per **l'off block del suo volo** — per un arrivo, l'orario in cui il pilota lascia l'altro aeroporto, quello che
ha scritto lui —, letto da `BookedFlight` come ogni altro posto che dice il volo di una prenotazione.

---

## 4. L'ATC (M4b)

### 4.1 Le postazioni

L'AOD e lo staff del FIR (`EventAtc.Edit`, §6.2) scelgono le postazioni dall'elenco del nucleo e le loro finestre (c1). Il
FIR della postazione viene dal nucleo: con `firStaffScope: own` (IT ci passa con A11b) lo staff di un FIR vede e decide solo
le postazioni del suo FIR (A11a, nota `2026-09-27-i-capi-fir-sul-loro-fir`).

**Deciso con E11a** (#256, nota `2026-10-12-le-postazioni-e-la-disponibilita`, piano 1.34; le risposte di Carmine sulla #256: sì
alle dieci letture):

- **una postazione nell'evento**: senza ore, la finestra dell'evento (§1.7); con le ore, **dentro** la finestra; lo stesso
  nominativo due volte solo in ore che **non si sovrappongono** (due che si toccano sì: la torre fino alle 19 e di nuovo dalle 19).
  Il nominativo è una postazione della divisione, scritto come lo scrive il nucleo. ⚠️ Il controllo è una lettura: due creazioni
  nello stesso istante passano tutte e due, detto dal revisore e lasciato (lo staff ne elimina una). Una postazione su un evento
  **annullato o finito** è rifiutata, e la pagina non offre «Salva», «Elimina» né «Nuova postazione» e dice perché;
- **le postazioni non si spostano** quando l'evento cambia orari (la lettura 4): lo staff le corregge, e il form dell'evento non
  rifiuta il cambio. «Duplica» invece le copia **con le ore spostate** (§2.3-bis), chiede `EventAtc.Edit` per scriverle, e non
  copia mai una disponibilità. ⚠️ Copia il FIR com'è: una postazione duplicata anno dopo anno tiene il FIR della sua prima
  scrittura anche se la directory ha poi spostato il nominativo, finché qualcuno non lo riscrive (§1.7);
- **dove lavora chi tiene l'ATC senza gli eventi** (lo staff di un FIR, un grant a un VID su `EventAtc`): una sezione sua, **«ATC
  degli eventi»** (`/staff/events/atc`, voce di menu con `EventAtc.View`), con gli eventi che hanno un roster e non sono finiti —
  bozze comprese: le postazioni si aprono prima della pubblicazione —, e la pagina dell'ATC di un evento
  (`/staff/events/atc/{id}`) con le sue postazioni. Le intestazioni vengono da **due letture dell'area** (`GET
  /api/events/atc/events` e `/{id}`, con `EventAtc.View` chiesto senza riga: la forma di E2), e chi tiene l'ATC da qualche parte
  legge così l'intestazione — titolo, stato, date, chiusura, durata del turno — di **ogni evento con un roster**, mai una riga dei
  membri. **Dal 1 nov 2026** (#429, issue #311, nota `2026-11-01-l-atc-di-un-solo-evento`, Carmine in chat al master il 19 ottobre):
  le intestazioni di tutti gli eventi con un roster le legge chi tiene `EventAtc.View` **senza un ambito su una riga**
  (`HasUnscoped`); a chi lo tiene solo su singoli eventi, quelli che l'unico handler gli concede sulla riga, e 403 sugli altri. Per chi legge gli eventi la stessa lista è la scheda «ATC» della pagina dell'evento;
- **le liste da cui si sceglie**: le postazioni della divisione (`GET /api/events/atc/division-positions?eventId=`,
  `EventAtc.Edit`), ognuna chiesta all'unico handler com'è sull'evento, con il suo FIR — al capo di un FIR quelle del suo FIR, allo
  staff di un dipartimento tutte —, e i rating ATC del vocabolario (`GET /api/events/atc/ratings`, `Events.ManageSettings`) per
  `minimumAtcRating`, come le due del training: un modulo non ne importa un altro, e il nucleo non ha un endpoint dei rating. Con
  i candidati di una postazione (§4.2) sono **cinque letture scritte a mano**, accettate da Carmine come scostamenti dal §7.2,
  accanto alla lettura dei preset (E3a) e alla pagina pubblica (E4); il §7.2 non si tocca, vale la nota.

### 4.2 La disponibilità

Fino a inizio − `applicationsCloseDays`, un membro con rating almeno `minimumAtcRating` compila **le sue finestre orarie**
(c1) dalla pagina dell'evento, e una nota. Le cambia o la ritira fino alla chiusura.

**Deciso con E11a** (#256, nota `2026-10-12-le-postazioni-e-la-disponibilita`, piano 1.34; le risposte di Carmine sulla #256: sì
alle dieci letture, e **la (B)** sulle finestre dei candidati):

- **chi la dà**: un membro con il login, su un evento che vede, con un roster, non annullato, con **almeno una postazione** (senza,
  non c'è niente per cui essere disponibili), **fino a inizio − `applicationsCloseDays`**, con un rating ATC almeno
  `minimumAtcRating` — senza un minimo, ogni membro, anche senza rating ATC. La pagina dell'evento mostra **le postazioni a
  tutti** — nominativo, nome, ore — fino a quando si dà la disponibilità, e il form; sotto il minimo dice **quale rating** serve, a
  un visitatore «accedi»;
- **le finestre**: almeno una, al più 12, ognuna che finisce dopo che comincia, dentro l'evento, nessuna sovrapposta a un'altra
  (due che si toccano sì); ogni rifiuto sul campo della sua finestra. La nota del membro, in una lingua, al più 500 caratteri;
- **la cambia** fino alla chiusura di un evento non annullato, **la ritira** fino alla chiusura anche di un evento annullato, e
  **dopo la chiusura niente**: il roster è stato proposto da lì (§4.3), e un controllore che non può più chiede di cedere il turno
  (§4.4-bis). La propria disponibilità si legge e si ritira anche su un evento che il membro non vede più (il suo «visibile dal»
  spostato), fino alla chiusura; darla chiede un evento che vede. Di due cambi insieme dello stesso membro il secondo riceve
  **409**, «ricarica la pagina per vederla com'è ora»;
- **lo staff la legge per postazione** (la forma di E2): sulla pagina di una postazione, chi ha **una finestra che si sovrappone**
  alle sue ore — il controllore con `col.person`, il suo rating ATC, se copre la postazione **per tutto il tempo**, la nota, quando
  l'ha data —, il primo arrivato primo; la lista delle postazioni dice **quanti** sono disponibili su ognuna. L'unico handler
  chiede `EventAtc.View` **sulla postazione**, con il suo FIR: lo staff di un FIR legge i candidati delle sue. **Le finestre di un
  candidato** (la (B), decisa da Carmine sulla #256): `availableFromUtc` e `availableToUtc` — la prima delle sue finestre dentro
  la postazione tagliata alla sua apertura, l'ultima tagliata alla sua chiusura —, in due colonne `col.date`, con «per tutto il
  tempo» e il numero delle finestre che la toccano. I buchi fra una finestra e l'altra non si vedono; nessun testo fatto in C#, e
  nessuna colonna nuova nel nucleo (una per più intervalli solo se un giorno lo staff vorrà i buchi). La lista intera delle
  disponibilità di un evento non c'è ancora: con il roster di E11b si legge per postazione e ora;
- **`/events/mine` non mostra ancora le disponibilità** (la lettura 8): le porta E12 con i turni (§7.1).

### 4.3 La proposta del roster

Alla chiusura delle candidature il job `events-roster` (§8.4) **propone il roster** (c1). È codice del modulo,
**deterministico** (stessi dati, stesso roster), e per ogni turno dice **perché** l'ha dato a quella persona.

1. **I turni**: ogni postazione, nella sua finestra, a pezzi di `shift_minutes`.
2. **Chi può**, per ogni turno: disponibile per tutto il turno; rating almeno `minimumAtcRating` e almeno **il minimo della
   postazione** (vocabolario, §1.13); non già in un altro turno a quell'ora; non oltre `maxConsecutiveShifts` turni di fila
   senza `breakShifts` turni di pausa.
3. **Chi prima**, fra quelli che possono:
   1. chi ha il **rating preferito** per quel tipo di postazione (ADC+ per TWR e GND, APC+ per APP, ACC+ per ACC:
      vocabolario); gli altri solo se non c'è nessuno (c1);
   2. chi **apre più spesso quella postazione, o quel tipo**, negli ultimi `experienceMonths` (le sessioni condivise da
      vIPI, §9.3; senza la sorgente, questo criterio non c'è e gli altri valgono lo stesso);
   3. la **penalità di affidabilità** più bassa (§4.5);
   4. chi ha **meno turni** in questo roster, così i turni si spargono;
   5. a parità, chi si è candidato prima.
4. **L'ordine dei turni**: prima quelli con meno candidati possibili, così i turni difficili non restano vuoti.

Un turno senza nessuno resta **scoperto**, in evidenza (blocco `events.atcCoverage`).

**Deciso con E11b** (#262, nota `2026-10-13-la-proposta-del-roster`, piano 1.35; le risposte di Carmine sull'issue #259 e sulla
#262: sì alle letture 1, 2, 4, 7, 9 e 10, la 3 com'è, la 5, la 6 e l'8 con le sue condizioni):

- **il proponente** è una funzione pura e deterministica (`Atc/RosterProposer.cs`). **I turni**: ogni postazione dalla sua apertura,
  a pezzi di `shift_minutes` (dell'evento, o dell'impostazione), e **l'ultimo pezzo è più corto** quando la postazione chiude prima.
  **Chi può**: disponibile per tutto il turno, con un rating almeno `minimumAtcRating` e almeno **il minimo della postazione per quelle
  ore** (le FRA, `AtcPositionMinimum.Over`), non in un altro turno che lo tocca, non oltre `maxConsecutiveShifts` di fila; **due turni
  sono «di fila»** quando li separano meno di `breakShifts × shift_minutes`, e con `breakShifts` a 0 non c'è limite;
- **chi prima**, nell'ordine qui sopra: almeno il rating preferito del tipo della postazione (un tipo senza preferito non mette
  nessuno prima); **l'esperienza** — quante connessioni ha aperto **su quel nominativo** negli ultimi `experienceMonths`, e a parità
  **su quel tipo** (il tipo lo dà la directory): sono le volte, non i minuti —; la penalità più bassa (§4.5, dai turni `Attended` e
  `NoShow` degli **altri** eventi, con il peso 1 finché E13b non porta `noShowWeight`); meno turni in questo roster; chi si è
  candidato prima; e per ultimo **il VID più basso**, perché l'ordine non resti al database. **L'ordine dei turni**: prima quelli con
  meno candidati che possono, poi il più presto, poi il nominativo, poi la postazione;
- **l'esperienza conta solo se l'archivio ha risposto per ogni candidato**: altrimenti — `atcData: none`, o un archivio che non si
  legge, lo stesso `null` di `SessionsOfAsync` — il criterio non c'è per tutto il roster, e il perché lo dice; mai mezzo roster con
  l'esperienza. **Un archivio che non risponde alla chiusura** lascia il roster proposto senza esperienza, proposto una volta, e lo staff
  corregge a mano: **accettato da Carmine**, senza cambiare il contratto dell'archivio del nucleo. IT gira con `none` finché sull'host
  non c'è l'utente di sola lettura della vista, poi passa a `vipi` prima del primo roster vero (la risposta 1 sull'issue #259, la (A));
- **il perché sta sul turno** (`reason`, JSON), scritto alla proposta: quanti potevano prendere quel turno, **che cosa ha deciso** e i
  numeri del controllore scelto. **Dati, non parole**: la pagina li scrive nella lingua sullo schermo. Un turno scritto dallo staff è
  `Staff` e non ne ha; **un turno proposto che lo staff cambia diventa `Staff` e perde il perché**, che resta nell'audit;
- **quando**: `events-roster` (§8.4) propone **una volta** un evento **pubblicato**, con un roster, non annullato, non finito, la cui
  chiusura è passata e che non ha `roster_proposed_at`, in una transazione sua sotto il blocco della riga dell'evento (`FOR UPDATE`).
  **Una bozza alla chiusura si propone quando la si pubblica**; un evento senza postazioni si propone vuoto, e le postazioni aperte
  dopo sono scoperte. **Proposto il roster, le disponibilità restano chiuse per sempre** (§4.2), anche se l'inizio dell'evento si sposta
  più tardi — la chiusura non segue più l'inizio —, e **niente propone di nuovo**: lo staff corregge a mano, e nessuna proposta nuova
  passa sopra le sue correzioni (la condizione di Carmine sulla lettura 5).

### 4.4 Correggere, pubblicare, cambiare

- **Fra la chiusura e la pubblicazione** lo staff (`EventAtc.Edit`) corregge: sposta, toglie, **aggiunge anche chi non si è
  candidato**, purché sia entrato nell'hub almeno una volta (c1: il roster del nucleo è chi ha fatto login). Un'aggiunta
  fuori dalle regole del §4.3 (rating sotto il preferito, turni di fila) è un **avviso**, non un rifiuto: decide lo staff.
- **A inizio − `rosterPublishDays` il roster è pubblicato** (c2), per data, senza un pulsante: ogni controllore vede il suo
  turno in `/me` (`events.myEvents`) e in `/events/mine`, e tutti — con i nomi solo a chi ha fatto il login — la pagina
  `/events/{slug}/roster`. Il job `events-roster` manda `atcShiftAssigned` a ognuno (`notified_at`).
- **Dopo la pubblicazione** il roster si modifica ancora (c1): ogni turno aggiunto, spostato o tolto manda
  `atcShiftAssigned`, `atcShiftChanged` o `atcShiftRemoved` all'interessato, subito.

**Deciso con E11b** (#262, nota `2026-10-13-la-proposta-del-roster`, piano 1.35; le risposte di Carmine sull'issue #259 e sulla
#262):

- **la correzione è una risorsa del motore CRUD**, `/api/events/atc/shifts` (`EventAtc.Edit`), invece dei verbi a mano: «aggiungi»
  crea, «sposta» cambia — il controllore, le ore, la postazione dello stesso evento —, «togli» elimina; l'unico handler, il guardiano e
  l'audit come per le postazioni. **Da quando**: dalla proposta (`roster_proposed_at`) **fino alla fine** dell'evento, mai su un evento
  annullato; dopo la pubblicazione uguale, con le mail (sotto). **Sotto il blocco della riga dell'evento** (`FOR UPDATE`,
  `Atc/ShiftLock.cs`), come le prenotazioni e la proposta: due correzioni insieme dello stesso pezzo non mettono due controllori sulla
  stessa postazione; la modifica e l'eliminazione di una postazione prendono lo stesso blocco;
- **i rifiuti**: chi non è mai entrato nell'hub, le ore fuori dalla postazione o al contrario, un turno che tocca un altro turno della
  stessa postazione, una postazione di un altro evento, il roster non ancora proposto, e **un controllore su due postazioni dello
  stesso evento alle stesse ore** (`events:errors.controllerBusy`, la condizione di Carmine: non può succedere). **Tutto il resto del
  §4.3 è un avviso**, letto sul roster: non disponibile per tutto il turno o mai candidato, sotto il rating minimo, sotto il minimo
  della postazione (`atcPositions.belowMinimum` del nucleo), sotto il preferito — anche un turno proposto per cui il proponente ha
  ripiegato —, oltre i turni di fila, e **un altro suo turno nelle stesse ore in un altro evento** (la proposta non li guarda);
- **dall'inizio dell'evento** (la condizione di Carmine sulle letture 6 e 8, e [la sua risposta sulla
  #262](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/262#issuecomment-6173401612)) **un turno non si toglie**, il suo controllore
  non cambia, non passa a un'altra postazione, il suo inizio e le sue ore già passate restano: **se ne taglia solo la fine, ad adesso o
  dopo** (`events:errors.shiftAfterStart` sul campo che cambia). **Il sostituto di chi non si è presentato è un turno nuovo**, che
  comincia non prima del taglio: il buco si copre durante l'evento, ed E13 trova ancora il turno dell'assente. I turni sono il registro
  di affidabilità (c3), come una postazione con turni che dall'inizio non si elimina (§1.7);
- **il roster si legge per postazione e ora** con **una lettura scritta a mano**, `GET /api/events/atc/events/{id}/roster`: i turni e
  i pezzi scoperti insieme, con il controllore (`col.person`), il suo rating, l'origine, il perché, gli avvisi, per uno scoperto quanti
  potrebbero prenderlo e quanti sono liberi, e **se il lettore può scrivere la riga**. L'unico handler è chiesto su ogni postazione, con
  il suo FIR. È la **sesta lettura scritta a mano** dell'ATC, uno scostamento accettato come le cinque di E11a (§4.1); i verbi restano
  del motore, e il §7.2 non si tocca;
- **sulle pagine**: il roster sta nel pannello dell'ATC (la scheda «ATC» dell'evento e la pagina dell'ATC di un evento), sotto le
  postazioni; prima della proposta una frase dice quando arriva, dopo la lista generata con «Aggiungi» su uno scoperto e «Sposta» e
  «Togli» su un turno — niente «Togli» dall'inizio —, a chi scrive l'ATC dell'evento. Il turno ha il suo form generato, con sotto i
  candidati della postazione (§4.2).

**Deciso con E12** (#268, nota `2026-10-14-la-pubblicazione-del-roster-e-la-cessione`, piano 1.35; la risposta di Carmine sulla
#268: sì alle dieci letture, con due condizioni):

- **il segno della pubblicazione** è `roster_published_at` sull'evento (§1.7), scritto da `events-roster` sotto il blocco della riga,
  senza muovere la sua versione e senza una riga dell'audit dell'evento, **una volta**, per un evento pubblicato, con un roster, non
  annullato, non finito, già proposto, il cui momento (inizio − `rosterPublishDays`) è passato. **Pubblicato resta pubblicato**, anche
  se l'inizio si sposta dopo o l'impostazione cambia. Un roster proposto dopo il suo momento si pubblica nello stesso giro;
- **le mail della pubblicazione**: `atcShiftAssigned` **una mail per controllore per evento**, con tutti i suoi turni non ancora detti
  (nominativo e ore in UTC) e i link al roster e a `/events/mine`; **il segno prima della mail** (`notified_at`, un segno per turno), e
  ogni giro dice i turni di un roster pubblicato con `notified_at` vuoto;
- **dopo la pubblicazione** la correzione avvisa **subito**, dopo il salvataggio, **solo chi sapeva del turno** (`notified_at`
  scritto): un turno aggiunto → `atcShiftAssigned`; altre ore o un'altra postazione → `atcShiftChanged`, con com'era e com'è (il taglio
  della fine dopo l'inizio è un cambio); un altro controllore → `atcShiftRemoved` al vecchio e `atcShiftAssigned` al nuovo; un turno
  tolto, anche con la sua postazione eliminata → `atcShiftRemoved`. **Prima della pubblicazione nessuno riceve niente**;
- **annullare e spostare l'evento** avvisano anche **ogni controllore con un turno**, una mail per persona con chi ha prenotato o si è
  iscritto, anche prima della pubblicazione; chi ha dato solo la disponibilità no;
- **la pagina del roster**, `/events/{slug}/roster`, legge `GET /api/events/public/{slug}/roster`, anonima, per un evento che il
  lettore vede: prima della pubblicazione nessuna riga e il momento in cui sarà pubblicato; dopo, ogni postazione con i suoi turni **e i
  pezzi scoperti**, con la stessa funzione del roster dello staff. **A chi ha fatto il login il nome e il rating ATC di ogni
  controllore, non il VID** (la condizione di Carmine sulla lettura 5); a un visitatore «assegnato» o «scoperto»; una persona cancellata
  con la parola del nucleo; né il perché né gli avvisi. È la **settima lettura scritta a mano** dell'ATC (§7.1).

**Deciso con E15b** (#301, nota `2026-10-17-la-conservazione-di-m4b`, letture 6–7, piano 1.39; le otto letture accettate da Carmine
[sulla #301](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/301#issuecomment-6256206322)) **le prenotazioni ATC della rete accanto
al roster**:

- **una lettura scritta a mano**, `GET /api/events/atc/events/{id}/network-bookings` (`EventAtc.View`; l'unico handler chiesto su ogni
  postazione con il suo FIR, come il roster), **l'ottava dell'ATC**, uno scostamento accettato come le sette prima: niente di quello che
  dice è una riga dell'hub. Una domanda sola a `IAtcBookingSource` per la finestra dell'evento, tenute le prenotazioni sui nominativi
  delle postazioni dell'evento nelle ore di una postazione con quel nominativo; per ognuna chi ha prenotato (il nome dal lettore del
  nucleo se l'hub lo conosce, il numero altrimenti), per che cosa (controllo, training, esame) e **se ha quel turno nel roster** (un suo
  turno sulla stessa postazione che si sovrappone);
- la risposta porta **`available`**: falso quando la rete non ha risposto o l'evento tocca più di sette giorni di UTC — **mai una lista
  vuota** al suo posto —; **un evento annullato** risponde 404 senza chiedere niente alla rete, come uno senza roster;
- **sulla pagina**: la sezione «Prenotazioni sulla rete» sotto il roster, nel pannello dell'ATC, una lista generata in sola lettura con
  **una query sua**, così con la rete lenta aspetta la sezione e il roster no (la risposta di Carmine sulla #207); nessun secondo
  tentativo dal browser; `available` falso dice «non disponibili», e un errore dell'hub (un 403, un 500) lo dice con le parole del nucleo
  (`describeProblem`), mai come la rete giù. Una correzione del roster la rilegge. Niente sezione su un evento annullato.

### 4.4-bis Cedere un turno

Un controllore che non può più coprire il suo turno **chiede di cederlo** (§17.3 n.3): a un altro membro che nomina — anche
un suo trainee — o a nessuno («cerco un sostituto»). La richiesta è una riga sua, **`evt_atc_shift_transfers`** (turno,
chi cede, a chi, nota, stato), `ISubmittedByMembers` e stakeholder chi cede: il turno resta suo finché lo staff non decide,
perché cambiare il titolare di un turno non è una modifica della propria riga.

- La richiesta entra nella coda dello staff (`events.staffQueue`, `events.atcCoverage`) con gli avvisi del §4.3 sul nuovo
  titolare (rating, turni di fila); chi riceve deve essere entrato nell'hub almeno una volta.
- **Lo staff approva** (`EventAtc.Edit`, mai sulla propria richiesta): il turno passa al nuovo titolare, l'audit tiene chi
  l'aveva, e partono `atcShiftAssigned` al nuovo e `atcShiftTransferDecided` a chi ha ceduto. **Rifiuta** con una nota.
- **Un turno ceduto e approvato non è un no-show** di chi l'ha ceduto: la presenza si verifica sul nuovo titolare. È il caso
  del trainer (c1), deciso prima dell'evento invece che giustificato dopo; il «giustificato» del §4.5 resta per l'imprevisto
  dell'ultimo minuto.

**Deciso con E12** (#268, nota `2026-10-14-la-pubblicazione-del-roster-e-la-cessione`, piano 1.35; la risposta di Carmine sulla
#268, con la sua condizione sulla lettura 7) — la riga è in §1.7:

- **chiedere** (`POST /api/events/mine/shifts/{id}/transfer`, a chi e una nota): il controllore del turno, su un roster pubblicato,
  prima dell'inizio dell'evento, non annullato; **una richiesta in attesa per turno**; chi riceve è entrato nell'hub e non è chi cede.
  **Ritirare** (`DELETE` sullo stesso indirizzo): la richiesta in attesa diventa `Withdrawn`;
- **decidere** (`POST /api/events/atc/transfers/{id}/approve` e `/refuse`): `EventAtc.Edit` chiesto all'unico handler **sulla
  richiesta** — negato a chi cede, superadmin compreso — e, per approvare, anche **sul turno com'è dopo**, negato al nuovo titolare:
  nessuno dello staff si dà un turno da solo. **Approvare** fino all'inizio dell'evento (dopo, del turno se ne taglia solo la fine,
  §4.4), se il turno è ancora di chi l'ha chiesto; il nuovo titolare è **quello nominato, o un altro che lo staff sceglie**
  (obbligatorio per una richiesta «a nessuno»), entrato nell'hub e **non su un'altra postazione dello stesso evento in quelle ore** (un
  rifiuto); il resto del §4.3 sul nuovo titolare sono **avvisi**. Il turno passa al nuovo (`Staff`, il perché tolto, l'audit tiene chi
  l'aveva), e partono `atcShiftTransferDecided` a chi ha ceduto e `atcShiftAssigned` al nuovo. **Rifiutare** con una nota, **anche
  dopo l'inizio**, così una richiesta rimasta in attesa si chiude;
- **verso un membro diverso da quello indicato** (la condizione di Carmine): la finestra «Approva» chiede gli avvisi sul VID scelto
  (`GET /api/events/atc/transfers/{id}/warnings?toVid=`, l'**ottava lettura scritta a mano** dell'ATC, che la condizione chiede) e li
  mostra prima di approvare, che allora dice «Approva lo stesso»; la mail `atcShiftTransferDecided` di un'approvazione dice **nome e VID
  di chi ha preso il turno**;
- **un turno cambiato sotto una richiesta**: dato a un altro o tolto, la richiesta non si approva più e la lista lo dice; lo staff la
  rifiuta. Un turno tolto porta via le sue richieste;
- **la lista dello staff** è una risorsa del motore in sola lettura (`/api/events/atc/transfers`, `EventAtc.View`, per evento e
  stato), con chi cede e chi riceve (`col.person`), il turno, lo stato e gli avvisi; nel pannello dell'ATC sotto il roster, con
  «Approva» e «Rifiuta». Il membro cede da «I miei turni» in `/events/mine` (§7.1).

### 4.5 No-show e registro di affidabilità

- **Dopo l'evento** (§5.1) il sistema confronta ogni turno con le sessioni di quel VID su quella postazione: almeno
  `attendanceMinimumMinutes` → `Attended`; meno → **`NoShowProposed`**, con accanto chi ha coperto la postazione in quella
  finestra, se qualcuno l'ha fatto (il trainee che ha preso il turno del trainer, c1).
- **Lo staff conferma** (`NoShow`) o **giustifica** (`Excused`, con una nota) (c1): ED, AOD o staff del FIR, con
  `EventAtc.Edit`, **mai sul proprio turno**. Senza la sorgente delle sessioni, tutti i turni restano `Unknown` e lo staff
  li segna a mano.
- **Il registro** di un controllore: turni fatti, no-show, giustificati, per evento. **Lo vedono lui** (`/events/mine`) **e
  lo staff** (c3). **Un no-show lo toglie solo lo staff, a mano**, con una nota, anche mesi dopo (c3): l'esito diventa
  `Excused`, e l'audit tiene chi e quando.
- **La penalità** (c3), usata dal §4.3: `noShowWeight × no-show ÷ (turni fatti + no-show + 2)`. Un no-show su dieci eventi
  pesa 0,08; su due, 0,25. Il «+ 2» evita che il primo no-show di un nuovo controllore pesi il massimo. **Conta per sempre**
  (c3): nessuna scadenza.

**Deciso con E13b** (#283, nota `2026-10-16-i-no-show-i-registri-e-i-limiti`, letture 1–4, piano 1.37; la (A) di Carmine sull'issue
#280, e sulla #283 la lettura 1 cambiata e la (b)):

- **gli esiti**: `POST /api/events/atc/shifts/{id}/attendance`, su un turno di un evento finito e non annullato — anche prima che
  `events-after` l'abbia guardato e dopo che l'ha chiuso —, porta il turno a `Attended`, `NoShow` o `Excused`, e **nessun esito è
  definitivo** (Carmine sulla #283): chi può decidere il turno li cambia l'uno nell'altro anche dopo; chiedere l'esito che il turno ha già
  è rifiutato. La nota è obbligatoria per `Excused`, al più 500 caratteri, e una decisione senza nota tiene quella di prima; il verbo
  scrive `attendance_by` e `attendance_at`, l'audit ogni passo; nessuna mail. `EventAtc.Edit` sul turno, negato al controllore della
  riga (`DeniedToStakeholder`). Due decisioni insieme si incontrano sul blocco della riga dell'evento; una decisione e il giro di
  `events-after` sulla `row_version`, e chi perde fallisce (la decisione con 409). Le statistiche le rifà «Ricalcola»;
- **togliere un no-show** è la stessa chiamata con `Excused`, in qualunque momento, con la nota;
- **la penalità** conta degli altri eventi i turni `Attended` e `NoShow`, con `noShowWeight`: un proposto non pesa finché non è
  confermato, un giustificato e un `Unknown` non contano;
- **il registro** è **`/staff/events/controllers`**, una lettura scritta a mano (`GET /api/events/atc/register`), con `EventAtc.View`
  **senza uno scope di risorsa** (§6.2): fatti, no-show, giustificati, da decidere, la penalità, **contati su tutti i turni** del
  controllore, di ogni FIR; il dettaglio è la lista del motore dei turni con `filter[controllerVid]`, che il motore restringe alle righe
  che il lettore legge, con i verbi sulle righe che può scrivere. Il controllore legge il suo in `/events/mine`
  (`GET /api/events/mine/record`, §3.7).

---

## 4-bis. Gli eventi in presenza (M4c)

Carmine (§17.2 n.6): un evento che non ha un roster può chiedere altro — **se vieni di persona, che materiale porti (PC,
monitor…), se partecipi alle cene organizzate, se vuoi prenotare le attività parallele** (per esempio i simulatori di
volo). È **una funzione del modulo** (`CLAUDE.md` §5, caso c, decisa qui): nessun meccanismo del nucleo la copre, e non
ne serve uno nuovo — lo staff scrive le domande come righe, e il form del membro è il `SchemaForm` di sempre, con lo schema
costruito dalle righe. **Dal 12 ott 2026** (E10o, #254, nota `2026-10-12-un-campo-dice-il-suo-nome`, decisa da Carmine
sull'issue #253, piano 1.33): il form del membro **nomina ogni campo con il testo della sua domanda**, nella lingua sullo
schermo, attraverso l'annotazione del nucleo **`.meta({ label })`** (design M0 §7.5), e la select opzionale di una domanda dice
«nessuno» con `form.none` del nucleo; mai le parole delle domande caricate nei file di lingua a runtime (i file di lingua non
sono un posto dove tenere righe). La forma dello schema è di E16, che viene dopo.

### 4-bis.1 Il modello

- **`evt_questions`**: le domande dell'evento — `label` tradotta, `type` da un **elenco chiuso** (`YesNo`, `Choice`,
  `MultiChoice`, `Quantity`, `Text`), le scelte tradotte, obbligatoria o no, ordine. Righe figlie dell'evento, area
  `Events`. «Che materiale porti» è una `MultiChoice` (PC, monitor…) o una `Quantity` per voce; «vieni alla cena del
  sabato» è un `YesNo`.
- **`evt_registrations`**: l'iscrizione di un membro — `vid`, `answers` (per domanda, validate dal server secondo il tipo),
  `created_at`. Univoca su `(event_id, vid)`. `ISubmittedByMembers`, `IHasStakeholder`, area `EventBookings`.
- **`evt_activities`**: un'attività parallela — `name` tradotto, luogo, finestra, **durata del turno** e **posti per turno**
  (due simulatori = 2 posti ogni 30 minuti). Righe figlie dell'evento, area `EventBookings`.
- **`evt_activity_bookings`**: un posto preso — `activity_id`, `starts_at_utc`, `vid`. Solo per chi è iscritto all'evento.
  I posti si contano con un blocco sulla riga dell'attività (`SELECT … FOR UPDATE`), perché un turno ha più posti e un
  indice univoco non basta; un membro non prende due turni sovrapposti.

**Deciso con E16** (#255, nota `2026-10-12-le-domande-e-l-iscrizione`, piano 1.34; le risposte di Carmine sulla #253 e sulla
#255):

- **le domande** sono una risorsa del motore (`/api/events/questions`), filtrata per evento, letta con `Events.View` e scritta
  con `Events.Edit` sulla cura dell'evento: righe figlie con lo scope dell'evento, così un grant su un evento solo ne scrive le
  domande. **Solo su un evento in presenza**, e l'interruttore «in presenza» **non si spegne** finché l'evento ha domande o
  iscrizioni (solo da acceso a spento, come gli slot privati);
- **i limiti**: al più **30 domande** per evento; la domanda e le scelte **in ogni lingua della divisione**, al più **300
  caratteri** per lingua; **da 2 a 20 scelte** per una domanda a scelta, nessuna per gli altri tipi; l'ordine da 0 a 999, la più
  bassa prima;
- **una scelta ha una chiave**, che il server le dà alla creazione (`"1"`, `"2"`, …, il numero dopo il più alto) e che non cambia
  più: le risposte nominano la chiave, così le scelte si riscrivono e si riordinano senza toccare una risposta. Il form la porta
  nascosta; una scelta senza chiave, o con una chiave che la domanda non ha mai dato, è nuova;
- **una domanda a cui qualcuno ha risposto tiene il suo tipo e ogni sua scelta**: si riscrivono, si riordinano, se ne aggiungono,
  non se ne tolgono. **Si elimina** (il sì di Carmine sulla #255): le sue risposte non si leggono e non si contano più, spariscono
  alla prossima modifica del membro, e la cancellazione dei dati di una persona non le tiene mai (§11.1). Una domanda
  obbligatoria aggiunta dopo le prime iscrizioni non tocca chi è già iscritto: la risposta gli serve alla sua prossima modifica.
  «Duplica» non copia ancora le domande: lo fa E17, con le attività;
- **l'iscrizione** porta in più **`updated_at`**, quando il membro ha cambiato le risposte l'ultima volta (lo staff lo vede nella
  lista), e le risposte in una colonna JSON per domanda (`q{id}`), **validate dal server secondo il tipo**: un sì o no è un
  booleano; una scelta è una chiave della domanda, più scelte chiavi della domanda nel suo ordine; un numero un intero **da 0 a
  999**; un testo una stringa, tolti gli spazi in testa e in coda, **al più 1000 caratteri**. Una risposta vuota è «nessuna
  risposta», un'obbligatoria senza è rifiutata, ogni rifiuto sul campo della sua risposta; le risposte a domande che l'evento non
  ha più non si tengono. **Nessuna chiave verso l'evento**, come la prenotazione: un evento con iscrizioni non si elimina, si
  annulla;
- **l'iscrizione porta `[WithdrawnByStakeholder]`** — ritirarsi cancella la riga — perché **non porta decisioni** (la regola di
  Carmine sulla #232, risposta 3): un'iscrizione non ha nessuno stato che lo staff decida, niente da approvare, rifiutare o
  confermare; lo staff la legge, la somma e la toglie, e cancellarla cancella solo quello che il membro ha mandato.

**Deciso con E17** (#271, nota `2026-10-15-le-attivita-e-la-conservazione-breve`, piano 1.35; le risposte di Carmine sull'issue #267
e sulla #271):

- **le attività** sono una risorsa del motore, `/api/events/activities`, filtrata per evento, righe figlie (`IEventChild`,
  `[Audited]`, lo scope dell'evento) **nell'area `EventBookings`** (la risposta 1, la (A), come dice il catalogo §6.1): le scrive chi ha
  `EventBookings.Edit`, le legge chi ha `EventBookings.View`. **Solo su un evento in presenza** (`events:errors.activityNotInPerson`),
  e l'interruttore «in presenza» non si spegne con attività, come con domande o iscrizioni;
- **le colonne e i limiti**: il nome tradotto (in ogni lingua della divisione, al più 200 caratteri), il luogo tradotto e facoltativo
  (200), la finestra (`from_utc`, `to_utc`) **dentro l'evento**, `slot_minutes` da 5 a 480, `seats_per_slot` da 1 a 100; al più **20
  attività** per evento. **I turni sono quelli che ci stanno interi**: da `from_utc`, uno ogni `slot_minutes`, finché il turno finisce
  entro `to_utc` (10:00–17:00 a 45 minuti sono nove turni, l'ultimo alle 16:00); una finestra senza nemmeno un turno è rifiutata, al
  più **200 turni** per attività. I turni non sono righe: sono un calcolo della finestra e della durata;
- **un'attività con posti presi** (la risposta 2, la (A)) **non si elimina** (`events:errors.activityHasSeats`), come un evento con
  iscrizioni, e **si cambia solo così che ogni posto preso resti su un suo turno** e nessun turno abbia più posti presi di quanti ne
  offre (`events:errors.activitySeatsTaken`, sul campo che lo rompe). ⚠️ La modifica dello staff controlla i posti **senza il blocco**
  (il motore CRUD non apre una transazione attorno a `BeforeSave`): un posto preso in quell'istante può restare su un turno che non c'è
  più o oltre i posti. **Accettato da Carmine come limite della risposta 2A** (la lettura 11 sulla #271): chiuderlo sarebbe un cambio del
  motore CRUD del nucleo; il posto resta del membro, si conta e la pagina lo mostra con il suo orario. L'eliminazione invece è chiusa: un
  posto preso nello stesso istante è fermato dalla sua chiave. Un evento eliminato porta via le sue attività;
- **il posto** (`evt_activity_bookings`): l'attività, l'evento, il membro (`vid`), l'inizio del turno (`starts_at_utc`), `created_at`;
  `ISubmittedByMembers`, `IHasStakeholder`, `IVisible` ai soli membri, area `EventBookings` con la cura e lo scope dell'evento,
  `[Audited]` e **`[WithdrawnByStakeholder]`**: **un posto non porta decisioni dello staff** — lo staff lo legge e lo conta —, come
  l'iscrizione (la regola di Carmine sulla #232), e ridarlo cancella la riga. Nessuna colonna di parole, quindi niente da segnare con
  `[ErasedWith]`: **l'inizio del turno non è segnato, di proposito** (la lettura 7, il sì di Carmine sulla #271), e l'audit tiene che un
  membro ha preso un turno come tiene che si è iscritto;
- **i due blocchi, sempre in quest'ordine**: in una transazione `READ COMMITTED`, prima **la riga dell'iscrizione del membro** `FOR
  UPDATE` — due richieste dello stesso membro si mettono in fila, e il controllo delle sovrapposizioni vede i posti appena presi —, poi
  **la riga dell'attività** `FOR UPDATE`, sotto cui si contano i posti presi del turno. Di due membri sull'ultimo posto uno vince,
  l'altro legge «turno pieno» (`events:errors.seatFull`).

### 4-bis.2 Come va

- **Lo staff** (`Events.Edit` per domande ~~e attività~~, `EventBookings.Edit` per le iscrizioni — **e per le attività, deciso con
  E17**, §4-bis.1) prepara domande e attività,
  vede le iscrizioni e le **somme** (quanti a cena, quanti monitor), toglie un'iscrizione.
- **Il membro**, con il login, si iscrive dalla pagina dell'evento rispondendo alle domande, prenota i turni delle attività,
  cambia risposte e turni o si ritira **fino all'inizio dell'evento**; tutto in `/events/mine`.
- **Mail**: `registrationReceived` (con il riepilogo delle risposte e dei turni), `eventChanged` e `eventCancelled` anche a
  chi è iscritto.
- **Dati personali**: le risposte parlano di una persona e di un posto fisico, quindi si tengono **poco**:
  `inPersonRetentionMonths` (3) dopo l'evento, poi si cancellano; le somme restano nelle statistiche. Visibili solo allo
  staff con `EventBookings.View` e al membro.
- Un evento in presenza può avere anche slot o roster: gli interruttori sono indipendenti (§1.2).

**Deciso con E16** (#255, nota `2026-10-12-le-domande-e-l-iscrizione`, piano 1.34; le risposte di Carmine sulla #253 e sulla
#255):

- **fino a quando**: ci si iscrive e si cambiano le risposte a un evento in presenza che si vede, non annullato, **prima del suo
  inizio**; **ci si ritira fino all'inizio anche da un evento annullato**; dopo, il rifiuto. Sono i verbi del flusso del membro
  sotto `/api/events/mine/registrations` (§7.2). Due iscrizioni dello stesso membro allo stesso evento nello stesso istante si
  incontrano sull'indice univoco, e **la seconda diventa un cambio della prima**: le ultime risposte mandate restano, con la loro
  mail, e nessun «riprova» (il sì di Carmine alla lettura 11 com'è ora, 13 ottobre 2026). Il luogo e le domande si leggono anche
  senza accesso (il sì di Carmine sulla #255);
- **la mail `registrationReceived`** parte a ogni iscrizione **e a ogni cambio delle risposte** (il sì di Carmine), con il luogo e
  le risposte come sono in quel momento: l'ultima mail dice le risposte vere. Ritirarsi non manda niente (§8.3);
- **le somme stanno nella lista delle domande**, una colonna per domanda — un sì o no conta i sì e i no, una scelta conta ogni
  scelta, un numero dà il totale, un testo dice quanti hanno risposto —: sono **statistiche dell'evento**, lette con
  **`Events.View`** (§6.1, «e le statistiche»), senza persone (il sì di Carmine). Calcolate dal server a ogni lettura, mandate
  **come numeri** per chiave, dette in parole dalla pagina (§7.2); nessun endpoint in più;
- **«togli» chiede un motivo, e il membro lo legge in una mail nuova, `registrationRemoved`** (la domanda 2 sulla #253, la (A)):
  `POST /api/events/registrations/{id}/remove` chiede `EventBookings.Edit` all'unico handler sull'iscrizione, con la cura
  dell'evento com'è ora, come «togli» di una prenotazione, e il motivo ha le regole di quello di una prenotazione.

**Deciso con E17** (#271, nota `2026-10-15-le-attivita-e-la-conservazione-breve`, piano 1.35; le risposte di Carmine sull'issue #267
e sulla #271):

- **prendere un posto** (`POST /api/events/mine/seats`, l'attività e l'inizio del turno): solo chi è iscritto all'evento, su un turno
  dell'attività, **fino all'inizio dell'evento** come cambiare le risposte, un posto libero, **nessun turno sovrapposto per lo stesso
  membro** fra tutte le attività dell'evento (due che si toccano non si sovrappongono). **Ridarlo** (`DELETE
  /api/events/mine/seats/{id}`) fino all'inizio, anche di un evento annullato, come ritirarsi. Due verbi del flusso del membro in più;
- **i posti se ne vanno con l'iscrizione**: il ritiro, «togli» dello staff e la cancellazione dei dati della persona portano via i posti
  del membro nello stesso salvataggio;
- **la mail**: `registrationReceived` parte anche **a ogni posto preso o ridato**, con le risposte e i turni come sono in quel momento
  (il sì di Carmine alla lettura 13 sulla #271); la forma della riga di un turno e la parola del fuso stanno nei file di lingua;
- **le pagine**: la pagina dell'evento mostra a chiunque le attività con i turni e **quanti posti liberi**, mai chi; il membro iscritto
  prende e ridà i posti dalla sezione «Iscrizione» e li ritrova in `/events/mine` sotto la sua iscrizione. Nessuna lettura nuova: i
  turni viaggiano nella lettura della pagina, i posti del membro nelle sue iscrizioni. **Lo staff** ha la scheda «Attività» (lista e
  form generati, con i posti presi in numeri) e la scheda **«Posti»**, una risorsa del motore in sola lettura (`/api/events/seats`,
  `EventBookings.View`: il membro con `col.person`, l'attività, il turno), **senza un «togli» di un posto solo**: lo staff toglie
  un'iscrizione, che porta via i suoi posti. Le liste mandano dati, e la pagina scrive le parole nella lingua sullo schermo; i nomi per
  VID da `MemberNames.ReadAsync` del nucleo;
- **la conservazione breve** la fa `events-retention` (§8.4, §11): scrive le somme in `evt_event_stats` e poi cancella iscrizioni e
  posti. **Le somme restano visibili**: per un evento la cui conservazione è girata — oltre la data, con le statistiche, e senza più
  iscrizioni né posti — la lista delle domande e quella delle attività leggono i numeri dalle statistiche; la data da sola non basta.

**Dal 16 ott 2026** (E10s, #269, nota `2026-10-16-la-conservazione-nell-audit`, decisa da Carmine sull'issue #267, risposta 3, la (B),
piano 1.35): **le risposte lasciano anche l'audit** alla conservazione. `events-retention`, dopo il salvataggio che cancella le
iscrizioni e nella stessa transazione, chiama `AuditRedaction.EmptyDeletedAsync<EventRegistration, long>` del nucleo con le chiavi
cancellate: il nucleo svuota le colonne segnate `[ErasedWith]` — `AnswersJson` — in **ogni** copia d'audit di quelle righe (`created`,
gli `updated`, `deleted`), di chiunque fossero; restano l'azione, chi, quando e le altre colonne. Un errore riporta indietro insieme la
cancellazione e lo svuotamento, e il giro dopo rifà tutto. **Il posto non la usa**: non ha colonne segnate (§4-bis.1), e nell'audit
resta che un membro ha preso un turno, come di un'iscrizione resta che si è iscritto (il sì di Carmine alla lettura 7 sulla #271).

---

## 5. Dopo l'evento (M4b)

### 5.1 Le verifiche e le statistiche

Il job `events-after` (§8.4), dopo `ends_at_utc`, a lotti:

- **chi ha prenotato e ha volato**: per ogni prenotazione, `SearchSessionsAsync(vid, finestra, partenza, arrivo)` — la
  chiamata dei controlli dei PIREP di M2 — scrive `flown_at`; il callsign non conta, perché poteva essere occupato (c1);
- **chi ha volato senza prenotare**: le sessioni con partenza o arrivo negli scali dell'evento nella finestra, **senza
  VID** (`/v2/tracker/sessions?departureId=…&from=…&to=…`, estensione n.2), meno chi ha prenotato: **solo il numero** va
  nelle statistiche, nessun VID si salva (c1);
- **i turni**: §4.5;
- **i PIREP automatici**: per chi ha la preferenza del §1.11 (c3), le sue sessioni nella finestra — voli che toccano gli
  scali dell'evento, o un aeroporto della divisione per un evento `whole_division`; sessioni ATC su una postazione
  dell'evento o della divisione — e, se ce ne sono, un PIREP `Auto` per pilota e uno per ATC (§5.2);
- **le statistiche** (§1.10).

Per l'online day e gli eventi liberi **si guardano solo i VID con la preferenza** e chi manda un PIREP a mano (c3): nessuna
ricerca per ogni aeroporto della divisione.

**Deciso con E10t** (#277, nota `2026-10-16-le-sessioni-della-rete-nel-nucleo`, piano 1.36): il modulo non chiama
`SearchSessionsAsync` né `IIvaoApiClient`, che nominano la rete (`EventsArchitectureTests`, E2; `CLAUDE.md` §3), ma
**`INetworkSessionSource`** del nucleo (`Core/Ivao/NetworkSessionSource.cs`), la stessa domanda di E10a sotto un nome neutro: VID
facoltativo, finestra, scali, `Pilot` o `Atc`, `Limit` fino allo stesso tetto; risponde numero, VID, callsign, inizio e fine, dalla più
recente, una volta per numero; `null` è «la rete non ha risposto», mai «nessuno ha volato». Le regole di E10a (nota
`2026-09-30-il-tracker-senza-vid` §3.6) valgono uguali. **Dal 17 ott 2026** (E10v, #291, nota `2026-10-17-gli-scali-di-una-sessione`,
piano 1.37) la sessione risponde anche **gli scali**: `Routes`, partenza e arrivo di **ogni revisione** del piano di volo, dalla più
vecchia (ordinate per `id`), e `DepartureIcao`/`ArrivalIcao` dell'**ultima** — per la sessione `1000007` della sera di Fiumicino
LIRF→LICR, la rotta che E13a trova —; `null` e vuota per un controllore o una sessione senza piano. Li legge dalla riga che il client ha
già (`IvaoTrackerReader.ReadPlannedRoutes`), senza una chiamata nuova. E14b ne legge la voce di volo di un PIREP `Auto` e le rotte delle
regole `Route`, `RouteTimes`, `MinLegDistance`. ⚠️ **`Routes` sono i piani depositati, non le tratte volate**: la nota di E14b dice,
regola per regola, quale lettura usa, perché un award non si dia mai per una rotta solo depositata.

**Deciso con E13a** (#278, nota `2026-10-16-le-verifiche-dopo-l-evento`, piano 1.36; le risposte di Carmine sull'issue #272, la (A)
alle letture 5 e 7 e il sì alle dieci letture con due condizioni):

- **quando**: un evento pubblicato, non annullato, con `after_done_at` vuoto, **sei ore dopo la fine** (`SlotWindow.Margin`); una bozza
  e un annullato non si verificano mai;
- **la finestra** è quella degli slot: sessioni **iniziate** fra inizio − 6 ore e fine + 6 ore. Per ogni prenotazione il tracker per
  VID, tipo `PILOT`, con la partenza e l'arrivo del volo prenotato (di uno slot privato lo scalo dell'evento e l'altro aeroporto, nel
  verso dello slot); va alla prenotazione **la sessione che parte più vicina al suo orario**, se nessun'altra prenotazione dello stesso
  evento l'ha presa; `flown_at` è l'inizio, `flown_session_id` il numero, `flown_checked_at` si scrive anche quando non si trova niente.
  Un volo senza orario di partenza si misura dall'orario d'arrivo allo scalo dell'evento;
- **chi ha volato senza prenotare**: per ogni scalo due domande senza VID (partenza, arrivo), tipo `PILOT`, nella stessa finestra, fino
  al tetto (1000); si contano **le persone** — i VID distinti meno chi ha prenotato —, che vivono solo in memoria durante il conto, mai
  nel database né nel log; una risposta lunga quanto il tetto conta come un minimo e il log lo dice. Un evento `whole_division` o senza
  scali non si cerca, e **«non contato» non è 0** (§1.10). Contato a pezzi, un pilota in due scali contati in due giri diversi si conta
  due volte, di proposito;
- **la presenza nei turni**, solo per i turni `Unknown`: prima l'archivio (`SessionsOfAsync`); se non risponde o non copre l'inizio del
  turno, il tracker per VID, tipo `ATC`, dall'inizio del turno − 12 ore, stesso nominativo. I minuti si contano dentro il turno, con le
  connessioni sovrapposte unite; almeno `attendanceMinimumMinutes`, **e mai più della durata del turno**, è `Attended`, meno è
  `NoShowProposed`; il job non scrive mai `NoShow` né `Excused` (E13b). Una divisione senza archivio non lo chiede affatto;
- **chi ha coperto**: §1.7, solo dall'archivio;
- **chi è cancellato prima del controllo** (dal 1 nov 2026, #436, issue #322, nota `2026-11-01-chi-e-cancellato-prima-del-controllo`,
  la (B) di Carmine): la sua riga non si chiede alla rete né all'archivio, resta non controllata e non tiene aperto l'evento; finché
  c'è un turno non controllato di un controllore cancellato, nessun turno dell'evento riceve «chi ha coperto», e «volati senza
  prenotare» resta com'è;
- **una sorgente che non risponde** (`null`): il giro smette di chiederle, le righe restano da verificare, il giro dopo riprova;
  **trenta giorni dopo la fine** il job chiude l'evento con le righe ancora da verificare, **mai segnate**, e lo staff le può ancora
  segnare (E13b). ⚠️ **Al primo avvio** con E13a gli eventi finiti da più di trenta giorni si chiudono subito, senza chiedere niente, con
  le statistiche dalle righe e chi ha volato senza prenotare «non contato»;
- **le statistiche** (§1.10) si fanno in un posto solo, dal job e da **«Ricalcola»** — `POST /api/events/events/{id}/stats`, con
  `Events.Edit` sulla riga, solo per un evento pubblicato, non annullato e finito —; si leggono da `/api/events/stats` con
  `filter[eventId]`, una risorsa del motore in sola lettura, con `Events.View`. La scheda **«Statistiche»** della pagina dell'evento
  dello staff mostra i numeri in un form generato in sola lettura e due liste generate, le prenotazioni con il loro esito e i turni con
  l'esito e chi ha coperto; ⚠️ la lista dei turni del motore (`/api/events/atc/shifts`) risponde ora `EventAtcShiftRowDto`.

**Deciso con E14b** (#293, nota `2026-10-17-le-regole-di-award`, letture 3-bis e 8, piano 1.39; le risposte di Carmine sulla #293 e la
(A) sull'issue #292) **i PIREP automatici**: un passo di `events-after` **dopo i turni e prima della chiusura**, con il suo peso nel lotto
(**2 unità per membro**), per i membri con `events.autoReport` accesa **nell'ordine dei VID**; quello fatto per ultimo si scrive
sull'evento (**`auto_reports_cursor`**, un segno del job come `after_done_at`: non muove la versione della riga né il suo audit, e non è
una colonna di persona), e l'evento si chiude quando sono fatti tutti. Mai dopo i trenta giorni, mai per un evento in presenza, nessun
limite di `reportDays`; un PIREP che c'è già **non si tocca**, un `Auto` corretto dal membro diventa `Manual`, e un `Auto` non manda mail
al membro.

- **ATC**: le sessioni del membro come controllore dal tracker (`INetworkSessionSource`) sulle postazioni dell'evento e su quelle della
  divisione ai suoi scali, o su tutte quelle della divisione per un evento `whole_division`; **una voce per postazione**, al più dodici
  ore e venti voci, verificata con la soglia di un turno (`attendanceMinimumMinutes`, una regola in un posto solo, `AfterRules.Threshold`);
- **pilota**: sulle sessioni di E10v, **una voce per sessione con l'ultima rotta del suo piano**, quando quella rotta tocca uno scalo
  dell'evento, o un aeroporto della divisione per un evento `whole_division`; **un evento senza scali suoi, non di tutta la divisione, non
  scrive voci di volo `Auto`** (la risposta 2 di Carmine: niente dice quali voli sono suoi); una sessione senza piano, o da un aeroporto a
  sé stesso, non è un volo; verificata quando è durata almeno `minimumFlightMinutes` (§1.12). Scartato: una voce per ogni revisione di
  `Routes`.

### 5.2 Il PIREP di supporto

Chiunque abbia volato o controllato (c2) lo manda da `/events/mine`, entro `reportDays` dalla fine: **pilota** con uno o
più voli (callsign, partenza, arrivo), **ATC** con uno o più turni (postazione, da, a). Uno per tipo per evento; si
corregge finché non è deciso. Il sistema crea lo stesso PIREP da solo per chi ha la preferenza (§5.1).

### 5.3 La verifica e la validazione

- **La verifica** è del sistema, a ogni invio: per ogni voce cerca la sessione (tracker per i voli, sessioni condivise o
  tracker per l'ATC), scrive che cosa ha trovato — sessione, minuti, distanza — e dà al PIREP `Valid`, `Partial`,
  `Invalid` o `Unavailable` (la sorgente non risponde) (c2).
- **La validazione** è di una persona (`EventReports.Edit`, oggi l'MD, §6.2): accetta o rifiuta con una nota, mai il
  proprio. Mail al membro (`reportDecided`). **I validatori ricevono un riepilogo** dei PIREP da validare
  (`reportsToValidate`), come il riepilogo dei validatori dei tour (M2), una volta al giorno.

**Deciso con E14a** (#289, nota `2026-10-17-il-pirep-di-supporto`, letture 3–7, piano 1.38; la (A) di Carmine alle tre scelte
sull'issue #287, con il limite sulla prima):

- **chi manda**: qualunque membro entrato, su un evento **pubblicato, non annullato, finito, non in presenza**, fino a `reportDays`
  giorni dopo la fine (14, da 1 a 60); non serve una prenotazione o un turno. Uno per tipo per evento; `/events/mine` elenca gli
  eventi ancora aperti a un PIREP e i PIREP del membro;
- **le voci**, da 1 a 20: un volo (callsign, due ICAO diversi che l'hub conosce, il giorno UTC dentro la finestra dei voli di E13a)
  che **tocca uno scalo dell'evento**, su un evento con i suoi scali e non di tutta la divisione — altrimenti rifiutato all'invio —; un
  turno (un nominativo qualunque, da e a, al più dodici ore, dentro la stessa finestra, senza sovrapporsi a un altro dello stesso
  PIREP). I rifiuti campo per campo con `Refusals`;
- **la verifica**, a ogni invio, **prima** del blocco della riga (la rete può metterci secondi) e scritta sotto il blocco con le voci:
  un volo cerca fra le sessioni del membro (`INetworkSessionSource`, `Pilot`) del suo giorno, fra partenza e arrivo, una per voce in
  due passate (prima chi ha il suo callsign); la distanza è sempre quella fra i due aeroporti (`GreatCircle`); un turno come
  `events-after` (l'archivio, poi il tracker), verificato con `attendanceMinimumMinutes`. Una voce non chiesta dà **`Unavailable`**,
  mai un'ipotesi, e **nessun job riverifica**: il membro rimanda;
- **«correggibile finché non è deciso»**: mandare di nuovo sostituisce tutte le voci, solo mentre il PIREP è `Submitted` ed entro
  `reportDays` (`PUT /api/events/mine/reports/{eventId}/{kind}`, sotto il blocco della riga del PIREP);
- **la decisione** (`POST /api/events/reports/{id}/decision`): `EventReports.Edit` chiesto all'unico handler **prima** di scrivere,
  negato al membro della riga, il superadmin compreso (`DeniedToStakeholder`); la nota obbligatoria per rifiutare; porta lo stato e
  `updatedAt` che chi valida ha visto, e un PIREP cambiato nel frattempo risponde 409 (`reportChanged`). **Una decisione si cambia**
  (la (A) di Carmine), con la mail di nuovo, **finché nessun award è stato assegnato dal segnale del PIREP** (il limite di Carmine
  sulla #287, scritto da E14b). L'MD valida e non scrive altro.

### 5.4 Le regole di award e il segnale

**Accettare** un PIREP valuta le regole di award dell'evento (§1.9) sulle sue voci **verificate**, e per ogni regola
soddisfatta il PIREP proietta un **`AwardSignalProjection`** (VID, motivo, `award_id`) nella stessa transazione (c3). Chi ha
`Awards.Assign` (oggi l'MD) lo trova nella coda degli award del nucleo e **assegna a mano** (piano §9.7). Il nucleo oggi
**non avvisa** chi assegna: la mail «qualcuno deve ricevere un award» (c1) è l'estensione n.5, che vale anche per i tour.

**Dal 18 ott 2026** (E10x, #299, nota `2026-10-18-un-segnale-diventato-award`, decisa da Carmine sulla #293 e sulla #299, piano 1.38):
**se il segnale di una riga è diventato un award lo dice il nucleo**, `AwardSignalQueries.AssignedAsync` (`Core/Content/`), sul contesto
di chi chiama, con il lock sulle righe del segnale dentro una sua transazione READ COMMITTED; «diventato award» è `Handled`, anche se
l'assegnazione è stata poi cancellata dal registro (la (A) di Carmine). La decisione su un PIREP lo chiede al nucleo con le sorgenti di
**tutte** le righe del PIREP, e un PIREP con un award assegnato non si decide di nuovo; mai una query del modulo su `cms_award_signals`.

**Deciso con E14b** (#293, nota `2026-10-17-le-regole-di-award`, letture 3–5-bis, piano 1.39; la (A) di Carmine sull'issue #292 e le sue
risposte sulla #293):

- **il segnale è di una riga per regola soddisfatta**, `evt_report_awards` (il PIREP, la regola, l'evento, il VID del membro, l'award),
  scritta dall'accettazione nello stesso salvataggio, ed è lei l'`IProjectable` (`report-award:{id}`): il nucleo tiene un segnale per
  membro per riga sorgente, e un PIREP con due regole soddisfatte ne darebbe due. Il motivo è nella lingua della divisione, l'evento e il
  criterio;
- **che cosa vuol dire ogni criterio**, sulle voci con `verified` vero: `AnyFlight`/`AnyShift` almeno una; `MinFlights` almeno `count`;
  `Route` una da partenza ad arrivo (il verso conta); `RouteTimes` almeno `count` di quella rotta, **una per sessione**; `MinLegDistance`
  una con la distanza fra i due aeroporti (`GreatCircle`) **almeno** `distance_nm` — una distanza non nota non basta —; `MinAtcMinutes` la
  **somma** dei minuti, solo sulle postazioni del tipo scelto quando c'è (dal nucleo, `IAtcPositionDirectory`);
- **quale rotta conta: sempre l'ultima del piano**, mai una solo depositata (il punto 2 del revisore sulla #291): una voce di volo è
  verificata solo quando la sessione trovata ha come ultima rotta quella della voce, **e dura almeno `minimumFlightMinutes`** (la risposta
  1 di Carmine, `ReportRules.LongEnough`). ⚠️ Il prezzo: chi in una connessione sola vola una tratta e poi deposita la successiva ha
  verificata solo la seconda;
- **i segnali si calcolano all'accettazione** e restano come sono: cambiare o eliminare una regola dopo non tocca i PIREP già accettati;
- **una decisione che cambia**: una riga per PIREP e regola, **mai cancellata**; da accettato a rifiutato le righe restano e **smettono di
  segnalare** (`points_out` falso): un segnale in attesa se ne va, uno scartato resta com'è; da rifiutato ad accettato una regola
  soddisfatta di nuovo ritrova la sua riga e il suo segnale, uno scartato resta scartato. Se **un segnale è diventato un award**
  (`Handled`) il cambio è **rifiutato** con `reportAwardAssigned`, e la scheda non offre più «Cambia la decisione» (`Decidable` falso): la
  domanda guarda **ogni riga** del PIREP, con `AwardSignalQueries.AssignedAsync` del nucleo (E10x, la risposta 3 di Carmine al posto
  delle due query del modulo).

---

## 6. Permessi

### 6.1 Il catalogo

Cinque aree, perché ogni capacità che si delega a un altro dipartimento è **una riga sua** (R.1).

| Permesso | Che cosa permette | Negato all'interessato |
|---|---|---|
| `Events.View` | eventi nel back office, bozze e conclusi compresi, e le statistiche | no |
| `Events.Edit` | creare, modificare, pubblicare, annullare; aeroporti, capacità, regole di award | no |
| `Events.Delete` | eliminare un evento senza righe dei membri (`DeletePolicy`) | no |
| `Events.ManageSettings` | impostazioni del modulo | no |
| `EventRoutes.View`, `.Edit` | le rotte | no |
| `EventBookings.View` | slot, prenotazioni, iscrizioni e attività con i VID; l'esportazione per il Gate Manager | no |
| `EventBookings.Edit` | slot, import, generatore, attività; togliere una prenotazione o un'iscrizione | ~~no~~ **sì** (E13b) |
| `EventAtc.View` | postazioni, disponibilità, roster, registro di affidabilità | no |
| `EventAtc.Edit` | postazioni, correggere il roster, confermare o giustificare un no-show | **sì** |
| `EventReports.View` | i PIREP di supporto | no |
| `EventReports.Edit` | validare un PIREP di supporto | **sì** |

Ogni area ha il suo `View` e il suo `Edit`: il guardiano chiede `{Area}.Edit` per ogni riga dello staff (trappola di A5).

**Deciso il 26 dic 2026** (nota `2026-12-26-chi-assegna-i-gate-e-dove-stanno`, piano 1.67; nel codice dalla fase 8.3, #600): una sesta area,
**`EventGates`** (`View`, `Edit`), i parcheggi e i gate, perché chi li assegna non scrive gli slot e non legge i VID di chi ha prenotato.

**Deciso con E13b** (#283, nota `2026-10-16-i-no-show-i-registri-e-i-limiti`, la (A) di Carmine alla lettura 6 sull'issue #280,
piano 1.37): **`EventBookings.Edit` è `DeniedToStakeholder`** nel catalogo — nessuno decide sulle proprie prenotazioni, iscrizioni e
posti, e chi dello staff ha prenotato e non volato non toglie la propria voce dal registro; ritirare la propria prenotazione, iscrizione o
posto lo fa già da membro. È la regola «chi ha interesse non decide», una riga del catalogo e nessun `if` nel modulo.

### 6.2 Chi li ha (`division.json → positionGrants`)

| | ED: EC, EAC | ED: EA1–9 | AOD | Staff dei FIR (CH, ACH, CHA) | FOD | MD |
|---|---|---|---|---|---|---|
| `Events.View` | ✓ | ✓ | ✓ | | ✓ | ✓ |
| `Events.Edit` | ✓ | ✓ | | | | |
| `Events.Delete`, `.ManageSettings` | ✓ | | | | | |
| `EventRoutes.*` | ✓ | ✓ | | | ✓ | |
| `EventBookings.*` | ✓ | ✓ | | | | |
| `EventAtc.*` | ✓ | ✓ | ✓ | ✓ (`firTeam`) | | |
| `EventReports.*` | ✓ (`View`) | ✓ (`View`) | | | | ✓ |

- **Tutte con `scope: ED`**: l'ED è in ogni evento, quindi chi collabora lavora su ogni evento **nella sua parte** senza
  essere nel «a cura di» (§1.1). Lo scope indipendente dal dipartimento della posizione il nucleo lo ha già
  (`PositionGrantSeed.Scope`, e il suo commento porta proprio l'esempio dell'AOD sulle postazioni degli eventi).
- **AOD, FOD, MD: tutti i livelli** (c1: «chiunque del FOD»); ⚖️ §17.2 n.2: sì, anche per AOD e MD.
- **Lo staff dei FIR** con `"firTeam": true` (A11a): vale solo su un'area con un'entità `IHasFir`, e `EventAtc` ce l'ha
  (postazioni e turni).
- HQ (DIR, ADIR) e il web (WM, AWM) tutto per il nucleo; il superadmin tutto. `Awards.Assign` resta del nucleo. Qualcuno
  fuori da queste posizioni riceve un grant a un VID, anche **su un evento solo** (`resource_scope`). **Dal 9 ott 2026**
  (E10i, #237, nota `2026-10-09-il-grant-su-una-riga-scrive-la-sua-riga`, decisa da Carmine sulla #235 e sulla #237, piano
  1.33): la tabella non cambia, e quel grant ora **scrive davvero l'evento e le sue righe** — prima passava l'autorizzazione
  dell'endpoint e cadeva al salvataggio, perché il guardiano dell'interceptor chiedeva il permesso senza scope. Ora il guardiano
  chiede `{Area}.Edit` con lo scope della riga, come l'unico handler — in modifica, all'eliminazione e alla creazione —: il
  grant scrive l'evento e le righe che rispondono con il suo scope, e **ne crea i figli** — uno slot, una rotta: chi
  collabora su un evento deve poterne caricare gli slot —, **mai un evento nuovo** (per convenzione: un grant si scrive su
  una riga che esiste).
  `EventBookings.Edit` tenuto su un evento solo e la propria prenotazione in quell'evento restano come sono.
- **Deciso con E13b ed E10u** (#283, #288, note `2026-10-16-i-no-show-i-registri-e-i-limiti` e `2026-10-17-il-permesso-senza-ambito`,
  la (b) di Carmine sulla #283, piano 1.37): **un grant su un evento non apre i registri**. `/staff/events/controllers` e
  `/staff/events/pilots`, e le loro voci di menu (`NavItemDescriptor(…, Unscoped: true)`), chiedono `EventAtc.View` ed
  `EventBookings.View` **senza un ambito su una riga** (`HasUnscoped`): lo staff dell'ED, i grant alle posizioni della tabella, i team dei
  FIR, l'HQ e il super amministratore; un grant su un evento o su una riga riceve 403, e la voce non la vede.
- **Dal 1 nov 2026** (#429, nota `2026-11-01-l-atc-di-un-solo-evento`): accanto ai registri, anche la sezione **«ATC degli eventi»**
  (§4.1) legge di un grant su un evento solo quell'evento.
- **`EventGates.*`** (fase 8.3, #600, `15-design-fase-8.md` §4): l'ED, tutti i livelli, su ogni scalo; lo staff dei FIR (CH, ACH, CHA) con
  `firTeam`, sugli scali del suo FIR. AOD, FOD e MD no. Lo staff dei FIR non legge le dimensioni degli aerei, che non hanno un FIR.

### 6.3 La collaborazione e la cancellazione

La nota `ordine-dei-moduli` §3.3 teme «una sfumatura» nell'unico handler. **Non serve**: `Events.Delete` lo tengono solo EC
ed EAC, e nessuna riga di collaborazione lo dà, quindi chi collabora non elimina su nessuna riga. È lo stesso modo in cui
`Tours.Delete` sta solo a coordinator e assistant del FOD (`TourEndpoints`, `DeletePolicy`). Il limite, detto: chi un giorno
desse `Events.Delete` a un altro dipartimento lo darebbe davvero; è configurazione visibile, come per i tour. ⚖️ §17.2 n.2: sì.

⚠️ **Da verificare nella fase dello scheletro**:
- che le schermate delle aree `EventAtc`, `EventRoutes` ed `EventReports` leggano quello che serve dell'evento padre attraverso
  i loro endpoint, per chi non ha `Events.View` (lo staff dei FIR: un grant `firTeam` non vale sull'area `Events`, che non
  ha righe `IHasFir`);
- che con `own` lo staff di un FIR veda le disponibilità dei candidati per le **sue** postazioni: la disponibilità non ha un
  FIR, e la schermata del roster le dà per postazione.

---

## 7. Schermate e blocchi

### 7.1 Pubblico e membri

- **`/events`** (pubblico): i prossimi eventi e quelli in corso, come schede, con filtri per tipo e scalo, e il
  `CalendarView` del nucleo sugli stessi eventi. Nessun archivio pubblico (c2). **La fase 8.1 l'ha riscritta** (#594; `15-design-fase-8.md` §7,
  deciso da Carmine il 26 dic 2026): il prossimo evento in grande, le schede con slot liberi, «Cercansi controllori» e «I miei eventi», il
  calendario in una seconda scheda. L'archivio pubblico resta fuori.
- **`/events/{slug}`** (pubblico fino alla fine): banner, titolo, date in UTC e nell'ora della divisione, tipo,
  organizzatore, scali, rotte, descrizione. Poi:
  - **slot pubblici**: la lista, con libero o preso, filtri, le rotazioni raggruppate, **«Prenota»** e **«Prenota tutta la
    rotazione»**; un visitatore vede solo libero o preso, **mai chi** (piano §9.7; la regola di M3 §12 n.4);
    **Deciso con E5** (#228, piano 1.31): la lista viaggia nella lettura della pagina, senza un endpoint suo. Dopo la prova sul
    banco (nota `2026-10-07-gli-slot-sulla-pagina-dell-evento`, decisa da Carmine sulla #228): **una sezione per scalo** quando
    gli scali sono più d'uno, e in ognuna **partenze e arrivi in due tabelle**, per l'orario allo scalo dell'evento; la colonna
    del tipo mostra il principale, gli altri al passaggio del mouse, al focus e al tocco; **le rotazioni non sono più
    raggruppate**: ogni tratta sta nella sua tabella, segnata da un'icona; **una riga apre lo slot in sola lettura**, con tutti i
    tipi ammessi e le tratte della sua rotazione — è lì che E6b mette «Prenota». Un volo fra due scali dell'evento sta fra le
    partenze del primo e non fra gli arrivi del secondo;
    **Deciso con E6b** (#240, piano 1.32): ~~fra i fatti dell'evento una riga **«Prenotazioni»** — prima «Aprono il», con il
    momento e **il conto alla rovescia**; poi «Aperte dal»; «Chiuse» per un evento annullato —, e a zero la pagina rilegge
    l'evento;~~ **sostituita con E8b dal badge della testa** (sotto; piano 1.33): il conto alla rovescia resta, e a zero la
    pagina rilegge l'evento come prima;
  - **slot privati**: per scalo, verso e ora, con il form del volo;
    **Deciso con E7** (#246, nota `2026-10-11-gli-slot-privati`, piano 1.33): i privati stanno **per scalo, verso e ora
    dell'evento** (le ore del generatore, §3.2) — una sezione per scalo quando sono più d'uno, partenze e arrivi in due tabelle
    come per i pubblici —; ogni ora dice quanti dei suoi slot sono liberi, «Pieno», o «Tuo» quando il lettore ne ha uno. Una
    riga apre l'ora: il form del volo è **quello generato dal suo schema** (`SchemaForm`), così ogni rifiuto del server cade sul
    suo campo, e un interruttore aggiunge la partenza collegata; dopo un rifiuto la pagina si rilegge, e il form si ridisegna
    con quello che il pilota ha scritto e il primo slot libero al posto di uno che non è più offerto, e dice perché. I filtri
    di E6b restano dei pubblici. **Nessuna lettura nuova**: i privati viaggiano nella lettura della pagina, **mai chi li ha
    presi**, e la lettura **porta ogni slot privato a ogni lettore**, che ne vede solo i conti per ora — al tetto dei 5.000
    sono circa 0,4 MB, detto dal revisore e lasciato com'è, come per i pubblici;
  - **ATC**: le postazioni e «dai la tua disponibilità» fino alla chiusura; il roster, pubblicato, in
    **`/events/{slug}/roster`**;
  - **in presenza**: luogo, «iscriviti» con le domande, le attività con i turni e i posti liberi (§4-bis);
  - **il giorno dell'evento**: la `LiveStatusStrip` con chi è online sugli scali dell'evento (§9.1) — **non in E4**: una
    fase del nucleo a sé, **E4b**, e la striscia la monta la prima fase del modulo dopo di lei (nota
    `2026-10-06-chi-e-online-sugli-scali-di-un-evento`, decisa da Carmine sulla #223).
    **Deciso con E6b** (#240, piano 1.32): la striscia la monta E6b, **dentro la pagina**, sotto il titolo, e non nello spazio
    del banner, che tiene quella della divisione; «il giorno» sono i giorni dell'evento **nell'ora della divisione**, da
    mezzanotte a mezzanotte; non per un evento di tutta la divisione, né per uno annullato.
  **Deciso con E4** (#223, nota `2026-10-06-il-pubblico-degli-eventi`, piano 1.30): lo staff degli eventi legge la pagina di un
  evento **in ogni stato**, con una riga che dice perché nessun altro la vede (bozza, non ancora visibile, concluso); tutti gli
  altri solo mentre l'evento si vede, e 404 altrimenti. Un evento annullato resta nelle schede di `/events` e nel blocco fino
  alla sua fine, non nel calendario sotto le schede. Il filtro per scalo lascia fuori un evento di tutta la divisione. `/events`
  mostra i cinquanta più vicini.
  **Deciso con E8b** (#249, nota `2026-10-11-la-testa-della-pagina-di-un-evento`, piano 1.33; la risposta 1 di Carmine sulla
  #249, la (A) con un cambio, **al posto dell'ordine scritto qui sopra e della riga «Prenotazioni» di E6b**, sapendolo): chi
  apre la pagina di un evento ci viene per gli slot, e i fatti in righe con l'etichetta li spingevano fuori dal primo schermo di
  un telefono.
  - **la testa, due righe corte** sotto titolo e riassunto, che vanno a capo da sole su un telefono: la prima dice **quando** —
    il giorno una volta, con l'anno, e i due orari in UTC; nell'ora della divisione solo gli orari quando cadono in quello
    stesso giorno, altrimenti anche il giorno —; la seconda **le prenotazioni, gli scali e chi organizza**;
  - **le prenotazioni, un badge**: «Prenotazioni aperte»; prima dell'apertura «Prenotazioni dal…» con il momento e il conto
    alla rovescia di E6b; «Prenotazioni chiuse» per un evento annullato o concluso; **nessun badge** per un evento che non
    prende prenotazioni;
  - **il badge del tipo resta, quello dello stato no** (le schede di `/events` li tengono tutti e due): «annullato» lo dice
    l'avviso sotto la testa, bozza, non ancora visibile e concluso l'avviso dello staff. Che la pagina non dica più «in corso»,
    né da quando le prenotazioni sono aperte, è accettato da Carmine;
  - **gli scali come codici**, e il nome di uno che l'hub conosce **leggibile senza mouse** (il cambio chiesto da Carmine): il
    codice è **`Hint`**, il pezzo della pagina degli slot (E5), esportato da dove sta e **mai copiato**, e il nome si apre al
    passaggio del mouse, al focus e al tocco; a chi legge lo schermo il bottone si chiama con il codice e il nome. «Tutti gli
    aeroporti della divisione» per un evento di tutta la divisione;
  - **chi organizza, solo se non è la divisione**, con accanto il link alla loro pagina; la pagina esterna di un evento della
    divisione non compare più;
  - **«ogni slot si prenota fino al suo off block»** sotto il titolo degli slot pubblici, finché l'evento prende prenotazioni e
    non è annullato; non sopra i privati, che hanno la loro regola (§3.4);
  - **l'ordine**: il banner, la testa, la striscia di chi è online nel giorno dell'evento, l'avviso di un evento annullato;
    poi **gli slot pubblici, gli slot privati**, il link alle prenotazioni del lettore; **in fondo la descrizione e le rotte**.
- **`/events/mine`** (membri): le mie prenotazioni (anche passate), le mie disponibilità e i miei turni, il mio **registro
  ATC**, i miei PIREP di supporto con «manda il PIREP», e la preferenza del §1.11. **Deciso con E6b** (#240, piano 1.32): con
  E6b ha le prenotazioni — **«Da volare»**, finché l'on block è da venire, e **«Passate»** —, sotto i loro eventi, con
  **«Ritira»** finché si può, chiesto una volta di più; il resto arriva con M4b. **L'indirizzo `mine` è riservato**: nessun
  evento lo prende come slug. **Deciso con E7** (#246, note `2026-10-11-gli-slot-privati` e
  `2026-10-10-il-ritiro-di-un-volo-collegato`, piano 1.33): una prenotazione privata dice **il volo a cui è collegata**, finché
  ci sono tutte e due, e il ritiro di una delle due dice che l'altra resta (§3.6).

**Deciso con E12** (#268, nota `2026-10-14-la-pubblicazione-del-roster-e-la-cessione`, piano 1.35; la risposta di Carmine sulla
#268):

- **`/events/{slug}/roster`** è una pagina del sito, con la sua lettura scritta a mano (§4.4): i turni e i pezzi scoperti per
  nominativo e ora, **il nome e il rating ATC solo a chi ha fatto il login, mai il VID**. La pagina dell'evento porta il link quando il
  roster è pubblicato;
- **`/events/mine`** ha **«I miei turni»** — quelli dei roster pubblicati, anche passati, sotto il loro evento, con «Cedi» fino
  all'inizio e lo stato di una richiesta (§4.4-bis) — e **«Le mie disponibilità»**, con «Cambia» sulla pagina dell'evento e «Ritira»
  fino alla chiusura. `GET /api/events/mine/shifts` è un verbo del flusso del membro come `/mine/bookings`. **Un turno di un roster non
  ancora pubblicato non si mostra al suo controllore.** Gli endpoint a mano di E12 sono tre verbi del membro (i suoi turni, chiedere,
  ritirare), due dello staff (approvare, rifiutare), la lettura pubblica del roster e quella degli avvisi di una cessione (§4.4-bis).

### 7.2 Staff

**Con la fase 8** (`15-design-fase-8.md` §6) si aggiungono `/staff/events/gates`, il tabellone di uno scalo, e `/staff/events/stands`, i
parcheggi: **questa c'è dalla 8.3** (#600), il tabellone viene con la 8.4 e la 8.5.

- **`/staff/events`**: lista generata — **Bozze**, **Prossimi**, **In corso**, **Conclusi**, **Annullati**.
- **`/staff/events/{id}`**: il form generato dell'evento (campi tradotti, descrizione con l'editor dei blocchi, banner,
  scali con la capacità, regole di award), come l'editor del tour; poi le schede, ognuna con la sua area:
  - **Rotte** (FOD): lista e form generati;
  - **Slot**: lista generata, incolla o carica, «genera gli slot privati», «elimina i liberi»;
  - **Prenotazioni**: lista generata, «togli»;
  - **ATC**: postazioni; disponibilità; il **roster** come lista generata per postazione e ora, con il perché di ogni turno, gli
    avvisi, «aggiungi», «sposta», «togli»; dopo l'evento, i no-show da confermare;
  - **PIREP di supporto**: lista generata con la verifica di ogni voce, «accetta», «rifiuta»;
  - **In presenza**: domande e attività (liste e form generati), ~~iscrizioni con le somme~~, turni delle attività — **con E16**
    le domande e le iscrizioni in due schede loro, e le somme nella lista delle domande (sotto);
  - **Statistiche**: i numeri del §1.10.
- **`/staff/events/controllers`**: il registro di affidabilità di tutti, con «togli il no-show».
- **`/staff/events/settings`**: impostazioni generate.

**Le azioni della pagina di un evento e dell'ATC le dice il server** (6 novembre 2026, #439, nota `decisions/2026-11-01-le-azioni-di-un-evento-dal-server.md`, decisa da Carmine).

**Nessun componente nuovo** nell'elenco chiuso: `DataList`, `SchemaForm`, `CalendarView`, `LiveStatusStrip`, `MediaPicker`,
`StatusBadge`, `RatingBadge`, `ConfirmDialog`. L'`EventTimeline` del piano §8.3 non serve (il roster si legge in lista).
**Nessuna eccezione dichiarata** al motore CRUD; gli endpoint a mano sono verbi — prenotare, ritirare, incollare, generare,
esportare, dare la disponibilità, correggere il roster, confermare un no-show, mandare e decidere un PIREP, il «chi è
online» — e il rapporto di chiusura li conta per famiglia (§16.6 del piano). **Uno scostamento accettato** (E3a, #214, piano 1.28): la
lettura `GET /api/events/kind-presets` (`Events.Edit`), perché le impostazioni del nucleo aprono solo a chi le gestisce e chi scrive
eventi deve vedere che cosa preimposta ogni tipo (nota `2026-10-01-la-lettura-dei-preset-dei-tipi`, decisa da Carmine). **Un secondo**
(E4, #223, piano 1.30): la lettura della pagina pubblica di un evento, `GET /api/events/public/{slug}`, anonima, come quella dei tour
(nota `2026-10-06-il-pubblico-degli-eventi` §4, decisa da Carmine). **Deciso con E6a ed E6b** (#233, #240, piano 1.32): i cinque endpoint
a mano di E6a sono verbi — quattro del flusso di un membro sotto `/api/events/mine/bookings`, e «togli» dello staff —; **la scheda
«Prenotazioni»** è una risorsa del motore in sola lettura (`/api/events/bookings`, `EventBookings.View`), per l'orario del volo
allo scalo dell'evento, con il pilota detto da `col.person` e **«togli»** nel `ConfirmDialog` del nucleo con il motivo; e **prima
di «Pubblica» si chiede conferma**, perché un evento pubblicato non torna in bozza. **Deciso con E7 ed E8b** (#246, #249, note
`2026-10-11-gli-slot-privati` e `2026-10-11-duplica-e-la-cancellazione-negli-eventi`, piano 1.33): la scheda **«Slot»** ha
**«Genera gli slot privati»** su un evento con slot privati, chiesto una volta di più (niente di prenotato si perde, §3.2), e la
sua lista dice se uno slot è pubblico o privato e il suo scalo; la scheda «Prenotazioni» ha una riga per prenotazione, con il
suo volo, e non mostra il legame fra due voli collegati; **«Duplica»** sta nella barra di un evento, a chi ha `Events.Edit`
sulla riga, con la sua pagina e il form generato (§2.3-bis). Gli endpoint a mano sono **tre verbi che il design nomina**, e
nessuna lettura nuova: `POST /api/events/events/{id}/slots/generate` e `POST /api/events/mine/bookings/private` (E7), e
`POST /api/events/events/{id}/duplicate` (E8b).

**Deciso con E16** (#255, nota `2026-10-12-le-domande-e-l-iscrizione`, piano 1.34; le risposte di Carmine sulla #253 e sulla #255):
un evento in presenza ha la scheda **«Domande»** (`Events.View`, la scrive chi ha `Events.Edit`), lista e form generati, con **le
somme in una colonna per domanda** (§4-bis.2), e la scheda **«Iscrizioni»** (`EventBookings.View`), una risorsa del motore in sola
lettura (`/api/events/registrations`, come le prenotazioni): il membro detto da `col.person`, le risposte come sono state date,
quando si è iscritto e quando le ha cambiate, e **«togli»** con il motivo a chi ha `EventBookings.Edit`. Il form del membro è il
`SchemaForm` costruito dalle domande (§4-bis). **Le liste ricevono dati, e la pagina scrive le parole nella lingua sullo schermo**
(la risposta 6 di Carmine sulla #255: no alle parole delle liste scritte dal server nella lingua dell'account, perché una pagina
letta in inglese non mostra celle in italiano): la lista delle domande, quella delle iscrizioni e le iscrizioni del membro portano
la domanda, il valore, le chiavi delle scelte e i conti, e la pagina li dice in parole, una riga per domanda, con le domande
dell'evento; **le mail tengono le parole del server, nella lingua di chi le riceve**. Gli endpoint a mano sono **quattro verbi**:
i tre del flusso del membro sotto `/api/events/mine/registrations` — la lettura delle proprie (`GET`), iscriversi o cambiare le
risposte (`PUT /{eventId}`, 201 la prima volta e 200 dopo), ritirarsi (`DELETE /{eventId}`) — e
`POST /api/events/registrations/{id}/remove`; le domande e la lista delle iscrizioni sono del motore.

**Deciso con E13b** (#283, nota `2026-10-16-i-no-show-i-registri-e-i-limiti`, letture 4, 5, 8 e 10, piano 1.37; la (A) di Carmine
sull'issue #280):

- **`/staff/events/controllers`** è il registro dei controllori (§4.5), e accanto c'è **`/staff/events/pilots`**, il registro dei piloti
  (§3.7), **una pagina che questo design non nominava**; tutte e due solo a chi tiene il permesso senza un ambito su una riga (§6.2), con
  il dettaglio di una persona nella lista del motore;
- la pagina dell'ATC di un evento finito (`/staff/events/atc/{id}`, la scheda «ATC» per chi legge gli eventi) ha una sezione
  **«Esiti»**: la lista generata dei turni dell'evento — nominativo, controllore, esito, chi ha coperto — con i verbi di §4.5 nella
  riga; la scheda «Statistiche» di E13a resta in sola lettura;
- **tre letture scritte a mano**, scostamenti accettati: `GET /api/events/atc/register`, `GET /api/events/bookings/register` e
  `GET /api/events/mine/record`, nel flusso del membro come `/mine/shifts`; e **due verbi**, l'esito di un turno e «togli» di una
  prenotazione non volata.

**Deciso con E14a** (#289, nota `2026-10-17-il-pirep-di-supporto`, lettura 9, piano 1.38): la scheda **«PIREP di supporto»**, su un
evento finito, a chi ha `EventReports.View` sulla sua cura, è la lista generata della risorsa del motore **in sola lettura**
`/api/events/reports` (`filter[eventId]`, `filter[state]`, `filter[kind]`): il membro (`col.person`), il tipo, lo stato, l'esito della
verifica, quando è stato mandato, chi ha deciso e la nota, e **le voci con la verifica di ognuna** in una cella, dati che la pagina
scrive nella lingua sullo schermo, una query per pagina; «Decidi» («Cambia la decisione» su uno deciso) dove il server dice che il
lettore può (`Decidable`). Gli endpoint a mano sono **due verbi**, mandare e decidere, e **una lettura** del membro,
`GET /api/events/mine/reports`.

### 7.3 Blocchi Data

| Blocco | Dove | Che cosa |
|---|---|---|
| `events.eventList` | home, `/events`, pagine | i prossimi eventi, filtrabili per tipo |
| `events.myEvents` | `/me` | le mie prossime prenotazioni e i miei turni; «Nessuna prenotazione — vai agli eventi» |
| `events.atcCoverage` | `/staff`, dashboard ED, AOD | eventi dei prossimi giorni con turni scoperti o candidature da chiudere |
| `events.staffQueue` | dashboard ED, AOD, MD | no-show da confermare, turni da cedere, PIREP da validare |

A un visitatore i blocchi personali rispondono `signedIn: false`, come `myTours`. ⚠️ Ogni blocco ha le sue due metà nella
stessa PR e alza i conteggi di `uiKit.test.ts` e `DataBlockEndToEndTests`. **Deciso con E6b** (#240, piano 1.32):
`events.myEvents` mostra le prenotazioni **ancora da volare**, sotto i loro eventi, la stessa risposta di `/events/mine`; i turni
arrivano con E12.

**Deciso con E12** (#268, nota `2026-10-14-la-pubblicazione-del-roster-e-la-cessione`, piano 1.35; la risposta di Carmine sulla
#268):

- **`events.myEvents`** aggiunge i turni **ancora da fare** (la fine dopo adesso) dei roster pubblicati, nella stessa forma;
- **`events.atcCoverage`** nasce, nelle due metà, con una proprietà, **`days`** (quanti giorni avanti, 14 predefinito, al più 60): gli
  eventi con un roster, pubblicati, non annullati, non finiti, che cominciano entro `days` e hanno **pezzi scoperti**, **disponibilità
  ancora aperte** o **richieste di cessione da decidere**; per ognuno il titolo e il link al suo ATC, l'inizio, il punto del roster
  (disponibilità aperte fino a…, da proporre, proposto, pubblicato), quante disponibilità, quanti pezzi scoperti su quanti, quante
  richieste in attesa. Conta **sulle postazioni che il lettore legge** (l'unico handler su ognuna, come il roster) e sulle richieste che
  può decidere; a chi non legge l'ATC di nessun evento nessun evento, a un visitatore `signedIn: false`. **Dati, non parole**: la
  pagina le scrive.

**Deciso con E13b** (#283, nota `2026-10-16-i-no-show-i-registri-e-i-limiti`, lettura 11, piano 1.37): **`events.staffQueue`**, sempre
dal vivo e del lettore, nessuna proprietà, una riga per evento con qualcosa da decidere, al più 50, **dalla fine più recente**: **no-show
da confermare** (`NoShowProposed`), **turni da segnare** (`Unknown` di un evento che `events-after` ha chiuso) e **cessioni da decidere**,
ognuno contato solo se l'unico handler dà al lettore `EventAtc.Edit` sulla riga, quindi mai le proprie; niente per chi non tiene
`EventAtc.Edit` da nessuna parte. Il link porta alla pagina dell'ATC dell'evento; un visitatore riceve `signedIn: false`. I PIREP da
validare entrano con E14a. **Deciso con E14a** (#289, lettura 10, piano 1.38): un numero in più per evento, **i PIREP da validare**
(`Submitted`), contati solo dove l'unico handler dà al lettore `EventReports.Edit` sulla riga, quindi non i propri, letti già filtrati
per stato nella query; il blocco è anche nella dashboard dell'MD.

### 7.4 Il Gate Manager

Nell'hub il Gate Manager legge con un **token personale** (`CLAUDE.md` §2), non con una chiave condivisa:

- **audience `events.bookings`** in `IModule.TokenAudiences`; il token lo crea da `/me/tokens` chi ha
  `EventBookings.View`, e i permessi si ricostruiscono a ogni richiesta;
- **`GET /api/events/{slug}/bookings/export`**: i campi che il Gate Manager già legge (`callsign`, `booked_by`,
  `aircraft_icao`, `gate`, `eobt`, `eat`, `origin_icao`, `destination_icao`, orari UTC) **più** `slot_id` (l'identità
  stabile che chiede), `flight_number`, `rotation`, `leg` e, per un privato, `paired_slot_id` (arrivo e partenza sullo
  stesso gate); i privati con `gate` vuoto;
- un errore è uno stato HTTP di errore.

**Deciso con E5 ed E10g** (#228, #230, piano 1.31; le risposte di Carmine sulle due PR):

- l'esportazione è un elenco JSON, **nell'ordine dell'orario allo scalo dell'evento**; `booked_by` e `aircraft_icao` sono vuoti
  finché non ci sono le prenotazioni (E6a); in più **`aircraft_types`**, i tipi ammessi con il principale per primo, vuoti su uno
  slot privato — un'aggiunta alla versione 1;
- **una bozza risponde 409** con `code: "draft"`; un evento pubblicato si esporta in ogni stato;
- **la versione del contratto** sta nell'intestazione **`Hub-Bookings-Contract`**, controllata da `ContractVersion` del nucleo:
  senza intestazione, o con una versione che l'hub non parla, 400 con le versioni accettate; dentro una versione l'hub solo
  aggiunge. Il contratto per chi scrive il programma è **`docs/events-bookings-export.md`**;
- l'ordine delle risposte: il token (401 senza token o con il cookie, 403 con un'altra audience), poi la versione (400), poi
  l'evento (404, 403, 409).

**Deciso con E7 ed E8b** (#246, #249, note `2026-10-11-gli-slot-privati`, `2026-10-10-il-ritiro-di-un-volo-collegato` e
`2026-10-11-duplica-e-la-cancellazione-negli-eventi`, piano 1.33) — **aggiunte alla versione 1**, scritte in
`docs/events-bookings-export.md`:

- **un privato prenotato porta il volo del suo pilota** — nominativo, aereo, l'altro aeroporto e il suo orario —, con il
  **gate vuoto**; un privato libero è quello che era, lo scalo e l'orario;
- **`paired_slot_id` sta sull'arrivo e sulla partenza**, ciascuno con lo slot dell'altro: lo stesso gate da dare ai due. Si
  legge solo quando ci sono tutte e due le prenotazioni: quando una se ne va (§3.6), quello dell'altra torna `null`;
- **dopo la cancellazione dei dati di una persona** (§11.1): le sue prenotazioni di un evento non concluso non ci sono più, e
  quegli slot sono liberi; quelle di un evento concluso restano con `booked_by` negativo, e una privata tiene l'aereo, lo scalo
  dell'evento con il suo orario e `paired_slot_id`, **senza** il nominativo, l'altro aeroporto e il suo orario.

~~Il cambio nel Gate Manager è un lavoro del suo repository, provato su `prova-ponte-rfo` (fase E9).~~

**Deciso da Carmine il 18 ott 2026** (in chat al master, nota `2026-10-18-il-gate-manager-nell-hub`, piano 1.38): **il Gate Manager
non è più un'applicazione esterna che legge l'hub**. Quello di oggi è provvisorio e non si collega all'hub: **si rifà da zero dentro
l'hub, nel modulo Eventi** (gli slot e le prenotazioni sono già lì), per lo staff eventi e per chi gestisce i gate, per esempio i capi
dei FIR; **dopo tutte le altre fasi di M4, in parallelo ai test** sull'installazione di prova, dal suo documento di design (permessi,
chi gestisce quali gate, che cosa vede il pilota), una fase nuova di M4 da numerare quando il design è approvato. **E9 perde il pezzo
«il Gate Manager legge l'hub»**. L'esportazione qui sopra **resta com'è**: non ha più il suo primo cliente, ma è un contratto pubblico
che chi forka può usare; che cosa ne fa il Gate Manager nuovo lo dirà il suo design.

**Il suo design è approvato dal 26 dic 2026** (`15-design-fase-8.md`, #589, piano 1.67). L'esportazione resta alla versione 1, e con la fase
8.7 **`gate` dice il gate che vale** — quello confermato, altrimenti quello del foglio — anche per uno slot privato, dove oggi è vuoto; mai
una proposta.

---

## 8. Calendario, ricerca, notifiche, job

### 8.1 Calendario e ricerca

- **Una voce per evento**, dalla visibilità alla fine: tipo = il `kind` dell'evento, visibilità dell'evento, indirizzo
  `/events/{slug}`. Bozza, non ancora visibile, annullato o concluso: nessuna voce (§2.4); la pagina di un annullato resta,
  con la nota, fino alla fine.
- **Il tipo nel vocabolario**: il seme dei tipi riceve `rfe`, `rfo`, `mse`, `onlineDay` (estensione n.1); Training può
  allora aggiungere `onlineDay` ai suoi `conflictKinds`.
- **Ricerca**: gli eventi pubblici visibili e non conclusi. La riga ha il tipo **`events`**, la chiave del modulo (E3b, nota
  `2026-10-06-le-regole-di-pubblica`), e la sua etichetta sta nel file di lingua del modulo (`events:search.kinds.events`, piano
  §16 punto 8).
- **Usi dei file**: banner e immagini fino alla fine + 7 giorni (c2); **i file di una bozza restano finché è una bozza** (E3b).

### 8.2 Award

§5.4. Nessuna assegnazione automatica.

### 8.3 Notifiche (`events.*`)

| Tipo | A chi | Quando | Fonte |
|---|---|---|---|
| `bookingRemoved` | pilota | lo staff ha tolto la prenotazione, con il motivo | |
| `eventChanged` | chi ha prenotato o ha un turno | orari dell'evento cambiati | |
| `eventCancelled` | idem | evento annullato | |
| `atcShiftAssigned` | controllore | alla pubblicazione, o aggiunto dopo | c1 |
| `atcShiftChanged`, `atcShiftRemoved` | controllore | dopo la pubblicazione | c1 |
| `reportsToValidate` | validatori | una volta al giorno, se ce ne sono | c1 |
| `reportDecided` | membro | PIREP di supporto accettato o rifiutato | |
| `registrationReceived` | membro | iscrizione a un evento in presenza, con risposte e turni delle attività | §4-bis |
| `bookingReminder` | pilota | `reminderLeadHours` prima dell'EOBT, con slot, gate e rotta | §3.8 |
| `atcShiftTransferDecided` | chi cede il turno | richiesta di cessione approvata o rifiutata | §4.4-bis |
| *(nucleo)* un award da assegnare | chi ha `Awards.Assign` | un segnale nuovo in coda | c1; estensione n.5 |

Tutte disattivabili dal profilo (c1). Modelli in `web/src/modules/events/locales/{it,en}/events.json`.

**Deciso con E6a** (#233, piano 1.32): **una mail per persona** anche con più prenotazioni; `eventChanged` parte solo quando si
sposta l'inizio o la fine di un evento pubblicato; e un tipo in più, **`bookingChanged`** — al pilota, quando lo staff corregge il
volo di uno slot che ha prenotato (§3.6).

**Deciso con E16** (#255, nota `2026-10-12-le-domande-e-l-iscrizione`, piano 1.34; le risposte di Carmine sulla #253 e sulla #255):
`registrationReceived` parte a ogni iscrizione **e a ogni cambio delle risposte**, con il luogo e le risposte di quel momento,
nella lingua del membro; ritirarsi non manda niente. Un tipo in più, **`registrationRemoved`** — al membro, quando lo staff toglie
la sua iscrizione, con il motivo (la domanda 2 sulla #253, la (A)) —, spento dal profilo come ogni mail del modulo. `eventChanged`
ed `eventCancelled` arrivano anche a chi è iscritto, **una mail per persona** anche a chi ha prenotato e si è iscritto. Le mail
tengono le parole del server, nella lingua di chi le riceve (§7.2).

**Deciso con E12** (#268, nota `2026-10-14-la-pubblicazione-del-roster-e-la-cessione`, piano 1.35; la risposta di Carmine sulla #268):
le quattro mail dei turni nascono con E12 (§4.4, §4.4-bis). `atcShiftAssigned` alla pubblicazione è **una mail per controllore per
evento**, con tutti i suoi turni non ancora detti, e il segno `notified_at` di ogni turno si scrive **prima** della mail; dopo la
pubblicazione `atcShiftAssigned`, `atcShiftChanged` e `atcShiftRemoved` vanno **solo a chi sapeva del turno**, e prima della
pubblicazione nessuna. `atcShiftTransferDecided` di un'approvazione dice **nome e VID di chi ha preso il turno**. `eventChanged` ed
`eventCancelled` arrivano anche a **ogni controllore con un turno**, una mail per persona insieme a chi ha prenotato o si è iscritto.
**Deciso con E17** (#271, nota `2026-10-15-le-attivita-e-la-conservazione-breve`, piano 1.35; il sì di Carmine sulla #271):
`registrationReceived` parte anche a ogni posto preso o ridato (§4-bis.2).
**Deciso il 26 dic 2026** (`15-design-fase-8.md` §5.4, piano 1.67; nel codice con la fase 8.7): un tipo in più, **`gateChanged`** — al pilota,
quando cambia un gate che vedeva o quando il gate arriva dopo il promemoria, una mail per pilota e per salvataggio.

### 8.4 Job del modulo

| Job | Ogni | Che cosa | Da che cosa decide |
|---|---|---|---|
| `events-release` | 15 minuti | riproietta gli eventi diventati visibili o conclusi | l'ultimo giro riuscito, come `TourReleaseJob` |
| `events-reminders` | 15 minuti | il promemoria del giorno prima ai piloti (§3.8) | `reminded_at` sulla prenotazione |
| `events-roster` | 15 minuti | propone il roster alla chiusura; manda le mail alla pubblicazione | `roster_proposed_at` sull'evento, `notified_at` sul turno |
| `events-after` | ogni ora | verifiche, no-show proposti, PIREP automatici, statistiche (§5.1), a lotti | `after_done_at` sull'evento, `flown_checked_at` sulle righe |
| `events-digest` | una volta al giorno | `reportsToValidate` | «già mandato oggi» scritto, come deciso per il riepilogo dei tour |
| `events-retention` | una volta al mese | §11 | le date delle righe |

Convenzioni di M2: `[DisallowConcurrentExecution]`, una riga in `hub_jobs_log`, mai un'eccezione, `RunAsync` per i test.
**Ognuno decide che cosa fare dai suoi dati, non dall'ora in cui gira** (§10.2). **Deciso con E6b** (#240, piano 1.32):
`events-reminders` gira ai minuti 10, 25, 40 e 55, **in UTC**, e il suo trigger dice il fuso.

**Deciso con E11b** (#262, nota `2026-10-13-la-proposta-del-roster`, piano 1.35; le risposte di Carmine sull'issue #259 e sulla
#262): `events-roster` gira ai minuti 3, 18, 33 e 48, **in UTC**, e il suo trigger lo dice; **`events-release` dice anche lui UTC**
nel suo trigger. Propone **una volta** (§4.3): ogni evento in una transazione sua, sotto il blocco della sua riga (`FOR UPDATE`), riletta
prima di scrivere, e `roster_proposed_at` si scrive **con i turni, nella stessa transazione**, senza toccare la versione della riga
dell'evento (un editor aperto non riceve un 409) e senza una riga dell'audit dell'evento: è il segno del job. **Un evento che fallisce
non ferma il giro**: il fallimento va nel log, il giro lo nomina nel suo messaggio e lo lascia al giro dopo (la sua transazione è
tornata indietro), e gli altri si propongono. La riga di `hub_jobs_log` ha `FinishedAt` a ogni uscita (E10j).

**Deciso con E12** (#268, nota `2026-10-14-la-pubblicazione-del-roster-e-la-cessione`, piano 1.35; la risposta di Carmine sulla
#268): la seconda metà di `events-roster` **pubblica una volta** (§4.4), sotto il blocco della riga, con il segno
`roster_published_at` che non cambia la versione della riga, e manda le mail con **un segno per turno** (`notified_at`) scritto
**prima** della mail; un roster proposto dopo il suo momento si pubblica nello stesso giro.

**Deciso con E13a** (#278, nota `2026-10-16-le-verifiche-dopo-l-evento`, piano 1.36; le risposte di Carmine sull'issue #272):
`events-after` gira **ogni ora a lotti**, e ogni giro finisce dentro la richiesta del POST pianificato (§10.2). Un giro ha un **conto di
60 unità**, circa i secondi di IVAO: una domanda per VID (tracker o archivio) vale 1, una per scalo 11. Gli eventi in ordine di fine; per
ognuno prima le prenotazioni, poi i turni, poi — quando nessuna riga resta da verificare — chi ha volato senza prenotare **a pezzi, per
scalo**, quanti ne stanno nel resto del conto, salvando il pezzo con le statistiche (`flown_unbooked_airports`); **un giro non spende mai
più di 60 unità**. Contato l'ultimo scalo, le statistiche e `after_done_at` in una transazione. Le letture 1–7 sono in §5.1; i numeri
sono costanti del codice, da rimisurare con i limiti veri (§9.1).

**Deciso con E17** (#271, nota `2026-10-15-le-attivita-e-la-conservazione-breve`, piano 1.35; le risposte di Carmine sull'issue #267
e sulla #271): **`events-retention` nasce con E17** (M4c prima di M4b), **il primo giorno del mese alle 04:40, in UTC** (il trigger lo
dice), dopo il job dei tour, con le convenzioni di E10j. **Decide dalle date**: un evento la cui fine è passata da almeno
`inPersonRetentionMonths` mesi e che ha ancora iscrizioni o posti. Per ognuno, **in un salvataggio solo**, scrive in `evt_event_stats`
(la crea se manca, tocca solo le sue colonne) gli iscritti, **le somme delle risposte** e **i posti presi per attività**, con
`computed_at`, poi cancella posti e iscrizioni attraverso l'interceptor; **dal 16 ott 2026** (E10s, #269) svuota nella stessa
transazione le risposte nell'audit delle iscrizioni cancellate (§4-bis.2). Un giro perso o doppio non fa danni: il secondo non trova
niente. Cambiare `inPersonRetentionMonths` vale dal giro dopo, per ogni evento.

**Deciso con E14b** (#293, nota `2026-10-17-le-regole-di-award`, lettura 9, piano 1.39): **`events-digest`** gira ogni giorno alle
**07:15 nel fuso della divisione** (il trigger lo dice), dopo il riepilogo dei tour delle 07:00. A chi tiene `EventReports.Edit`
(`IPermissionHolders` del nucleo), i PIREP `Submitted` degli eventi che **lui** può validare (dipartimento e scope come l'unico handler),
**i suoi esclusi**, una riga per evento con quanti e da quando e il link alla scheda; nessuna mail a chi non ha niente. **«Già mandato
oggi» è la riga del giro** (E10j): un giro che trova un giro riuscito dello stesso giorno della divisione non manda niente. Le mail e la
fine del giro in un commit solo.

**Deciso con E15b** (#301, nota `2026-10-17-la-conservazione-di-m4b`, letture 1–5, piano 1.39): `events-retention` fa anche **la
conservazione di M4b** (§11), **una transazione per evento**: le statistiche dalle righe con `EventStatistics.WriteAsync` sotto il blocco
della riga dell'evento, poi le righe dovute delle tre conservazioni — in presenza, piloti, disponibilità — attraverso l'interceptor, poi le
colonne segnate `[ErasedWith]` svuotate nell'audit con `AuditRedaction.EmptyDeletedAsync`. Un evento che fallisce si lascia al giro dopo.

---

## 9. Che cosa legge da IVAO e da vIPI

### 9.1 L'API di IVAO — misurata nella documentazione

La documentazione pubblica (`https://api.ivao.aero/docs/{core,data,tracker,atc}-json`, letta il 28 e 29 settembre 2026):

- **`/v2/tracker/sessions`** accetta `userId`, `callsign`, `connectionType` (`PILOT`, `ATC`…), `departureId`, `arrivalId`,
  `from`, `to`, `page`, `perPage` (massimo 100). Il client del nucleo la usa oggi **con il VID** (`SearchSessionsAsync`, M2);
  la ricerca **senza VID**, per aeroporto e finestra, è l'estensione n.2.
- **`/v2/atc/bookings/daily?date=&position=`** e `/v2/atc/bookings`: le prenotazioni delle postazioni su IVAO (utente,
  postazione, inizio, fine, training o esame). **Si leggono accanto al roster**, per vedere chi ha anche prenotato su IVAO
  (§17.2 n.3). Scriverle per il controllore è fuori da M4 (§0.2).
- **Nessun endpoint di eventi** in nessuna delle quattro.
- **Il «chi è online adesso»** della pagina è `GetNetworkStatusAsync` (whazzup, 60 secondi di cache): letto alla richiesta,
  mai campionato.
- **Da misurare** nella fase del nucleo: se il token dell'applicazione (`client_credentials`) basta per ogni lettura (la
  documentazione dichiara `oauth2` o `consumer`), e i limiti di chiamate.

### 9.2 Gli eventi di IVAO

Nessuna API: un evento di HQ in collaborazione si scrive a mano, con `organizer` e `external_url` (c1).

### 9.3 vIPI

Solo attraverso `IAtcActivitySource` e la vista `v_share_atc_sessions` (piano 1.18). Il modulo non nomina vIPI. Serve a due
cose: **le postazioni aperte più spesso** da un controllore (§4.3, c1: «dato estraibile da atc.it.ivao.aero») e **la
presenza nei turni** (§4.5, §5.3). La vista ha già `vid`; `IAtcActivitySource` oggi non lo espone e non dà una storia per
VID: estensione n.3. Con `atcData.source: none` il roster perde il criterio dell'esperienza, la presenza ATC si legge dal
tracker (`connectionType=ATC`, per VID) e il resto funziona uguale. **Dal 16 ott 2026** (E10t, #277, piano 1.36) il tracker il
modulo lo legge con **`INetworkSessionSource`** del nucleo, mai con `IIvaoApiClient` (§5.1); con il solo tracker **chi ha coperto**
un turno resta sconosciuto (E13a, §1.7).

---

## 10. Hosting

### 10.1 La sera dell'apertura

Molti piloti nello stesso minuto, su un processo che forse dorme (risveglio misurato 8,4 s, ~4,9 s stimati dopo i tagli
della nota `2026-09-28-l-avvio-a-freddo`), a volte con due processi insieme, un pool di ≤ 15 connessioni:

- **l'apertura è una data**, non un lavoro del server: nessun job deve «aprire»;
- **l'unicità sta nel database** (§1.6): due processi, due richieste nello stesso istante, un vincitore; la compatibilità
  dello stesso pilota si serializza con un blocco sulla sua riga (§3.5); nessun lock in memoria, nessuna cache della
  disponibilità;
- **una prenotazione è una transazione breve**; la lista degli slot è una query sola anche con 441 righe;
- conto alla rovescia sulla pagina, nessuna coda.

**Deciso con E6a** (#233, piano 1.32): la transazione breve è `READ COMMITTED` (§3.5), provata con le prime prenotazioni di sei
piloti mandate insieme. ⚠️ **Non provato**: la sera vera — molti piloti, due processi, il pool — e il formato del log binario del
server, che si prova alla prossima consegna sull'installazione di prova.

### 10.2 I job e i dati «adesso»

La regola decisa (nota `2026-09-28-i-job-quando-passenger-spegne-l-hub` §8):

- **niente si campiona ogni minuto**: «chi è online» e le prenotazioni ATC di IVAO si leggono alla richiesta;
- **niente a ore fisse**;
- **tutto il resto recupera**: stati dalle date, roster proposto e mail da colonne «fatto il», verifiche dopo l'evento da
  dati **storici** (tracker e sessioni condivise), che si leggono anche giorni dopo.

⚠️ **Le verifiche dopo l'evento chiamano IVAO molte volte**: una per prenotazione (441 a Roma), qualche pagina per «volato
senza prenotare», una per membro con la preferenza. Il lavoro va **a lotti piccoli** per giro — ogni giro deve finire dentro la
richiesta del POST pianificato — e riprende al giro dopo; il ritmo si fissa con i limiti misurati (§9.1).

### 10.3 La manutenzione

Con `maintenance` del modulo le pagine restano leggibili e i verbi rispondono 503 (piano §9.7: «il booking ha un problema,
spegnilo»).

---

## 11. Conservazione e dati personali

| Che cosa | Quanto | Fonte |
|---|---|---|
| L'evento, gli slot, le rotte, le regole, le statistiche | per sempre (allo staff) | c2 |
| Prenotazioni e PIREP di supporto **dei piloti** | `pilotRetentionMonths` (24) dopo la fine, poi cancellati | c3 |
| Disponibilità ATC | cancellate a roster pubblicato + la fine dell'evento | — |
| **Turni ATC ed esiti** (il registro di affidabilità) | **per sempre** | c3 |
| PIREP di supporto **ATC**, richieste di cessione dei turni | come i turni | c3 |
| Iscrizioni a un evento in presenza e turni delle attività | `inPersonRetentionMonths` (3) dopo la fine, poi cancellati; le somme restano | §4-bis |
| Chi ha volato senza prenotare | mai salvato per VID: solo il numero | — |

**Deciso con E17** (#271, nota `2026-10-15-le-attivita-e-la-conservazione-breve`, piano 1.35; le risposte di Carmine sull'issue #267):
iscrizioni e posti (i «turni delle attività» della tabella) li cancella `events-retention` il primo del mese (§8.4), **dopo aver scritto
le somme** in `evt_event_stats`, che le liste rileggono (§4-bis.2). **Dal 16 ott 2026** (E10s, #269, nota
`2026-10-16-la-conservazione-nell-audit`, decisa da Carmine sull'issue #267, risposta 3, piano 1.35): **le risposte lasciano anche
l'audit**, con `AuditRedaction.EmptyDeletedAsync` del nucleo nella stessa transazione; di un posto l'audit tiene che il membro ha preso
un turno, perché il posto non ha colonne segnate (la lettura 7 di E17, il sì di Carmine sulla #271).

**Deciso con E15b** (#301, nota `2026-10-17-la-conservazione-di-m4b`, piano 1.39; la (A) di Carmine alla domanda 1 sull'issue #294 e le
otto letture accettate sulla #301): ~~cancellate a roster pubblicato + la fine dell'evento~~ **le disponibilità ATC se ne vanno con
l'evento finito**, pubblicato o no il roster (`EventRetention.AvailabilitiesDue`), il primo giro del mese dopo la fine: dopo la fine
nessuno le legge, e un roster non pubblicato a quel punto non lo sarà più. **Prenotazioni e PIREP dei piloti** se ne vanno quando
l'evento è finito da più di `pilotRetentionMonths`, **con lo stesso confine che conta il registro dei piloti**
(`EventRetention.PilotsKeptSince`, scritto una volta e usato da tutti e due), così il registro conta uguale prima e dopo un giro. **Le
statistiche si scrivono prima**, e poi «Ricalcola» tiene i numeri (§1.10, con il suo limite). **I PIREP pilota se ne vanno con le loro
voci e con le righe delle regole soddisfatte**, cancellate dal modulo perché ognuna lasci la sua riga nell'audit; il nucleo toglie dalla
coda un segnale **ancora in attesa** della riga che se ne va, uno scartato o diventato award resta. Le colonne segnate `[ErasedWith]` si
svuotano anche nell'audit delle righe tolte (E10s). Lo fa `events-retention` (§8.4); nessuna migrazione.

### 11.1 La cancellazione dei dati di una persona

Il meccanismo è del nucleo (T20b): le colonne `booker_vid`, `controller_vid`, `vid`, `decided_by`, `cancelled_by`,
`attendance_by` seguono la convenzione e il nucleo ci scrive lo pseudonimo. **`EventsPersonalData : IPersonalDataEraser`**
fa quello che è **sulla** persona:

- prenotazioni, disponibilità e turni di **eventi non conclusi** si **cancellano** (lo slot torna libero, il turno si
  scopre e lo staff lo vede);
- quelli di eventi conclusi e i PIREP **restano con lo pseudonimo**, senza i dati del volo privato e senza note;
- **il registro di affidabilità diventa di nessuno**: i turni restano con lo pseudonimo, e le statistiche non cambiano;
- quello che ha fatto **come staff** resta con lo pseudonimo.

`ErasureTests` legge da solo i contesti di ogni modulo abilitato (A12a, #187, l'opzione (c)), quindi vede anche quello degli
eventi: la fase che crea una tabella con una colonna di persona scrive le sue righe nella lista del test.

**Deciso con E8b** (#249, nota `2026-10-11-duplica-e-la-cancellazione-negli-eventi`, piano 1.33; le risposte di Carmine
sull'issue #248), per le righe di M4a, le prenotazioni del pilota:

- **un evento è concluso quando la sua fine è passata, annullato o no** (la (i), decisa da Carmine): un orologio solo, lo
  stesso da cui conta la conservazione. Un evento annullato che non è ancora finito perde le prenotazioni della persona come
  uno che si farà; dopo la sua fine le tiene, con lo pseudonimo;
- **le prenotazioni di un evento non concluso si cancellano**: lo slot torna libero, l'audit tiene che una riga è stata
  cancellata e quando, e il nucleo ne svuota le copie. Nessuna mail;
- **quelle di un evento concluso restano**, con lo pseudonimo in `booker_vid`, **senza i dati del volo privato** (`callsign`,
  `other_icao`, `other_time_utc`), **senza la nota** dello staff su un volo non fatto (`unflown_excused_note`) e **senza la
  sessione della rete** in cui il volo è stato trovato (`flown_session_id`, che lega la riga alla persona sul tracker).
  Restano quello che le statistiche contano: lo slot, l'aereo, se e quando è stato volato e verificato, il legame di una
  coppia, quando è stata fatta. Che cosa ne dà l'esportazione è in §7.4;
- **una coppia** — un arrivo privato con la sua partenza (§3.4) — è di un pilota solo e di un evento solo: **va o resta
  intera**, e la regola del ritiro (§3.6) qui non serve;
- **quello che la persona ha fatto come staff resta**, con lo pseudonimo nelle colonne `…By` e con le sue parole, che parlano
  di altri: la nota di una scusa scritta per un altro pilota resta;
- l'anteprima della cancellazione dice due righe, le prenotazioni cancellate e quelle tenute; una cancellazione rifatta non
  trova più niente.

**Dall'11 ott 2026** (E10n, #251, nota `2026-10-11-i-dati-di-una-persona-nell-audit`, decisa da Carmine sulla #249, risposta 2,
piano 1.33): una prenotazione **ritirata o tolta prima** della cancellazione è una riga che nessun eraser trova, e le sue copie
nell'audit tenevano i dati del pilota. Le **cinque colonne** che l'eraser svuota su una prenotazione tenuta — `Callsign`,
`OtherIcao`, `OtherTimeUtc`, `UnflownExcusedNote`, `FlownSessionId` — portano **`[ErasedWith(nameof(BookerVid))]`** (il segno
l'ha messo E8b, dopo la fase del nucleo): alla cancellazione **il nucleo le svuota nelle righe d'audit** delle prenotazioni
che nominavano la persona e non ci sono più, e solo nelle copie scritte mentre la riga era sua. Una riga che c'è resta del suo
eraser. Un segno che la cancellazione non potrebbe onorare ferma l'avvio.

**Deciso con E16** (#255, nota `2026-10-12-le-domande-e-l-iscrizione`, piano 1.34; il sì di Carmine sulla #255, con le correzioni
del revisore), per le iscrizioni a un evento in presenza, che «si trattano come le prenotazioni» (nota
`2026-09-29-i-dati-dei-membri-negli-eventi` §2.5):

- l'iscrizione a un evento **non finito si cancella**;
- quella a un evento **finito resta**, con lo pseudonimo che il nucleo scrive in `vid`, **con le sole risposte che le somme
  contano** — sì o no, una scelta, più scelte, numeri — **alle domande che l'evento ha ancora**, come tornano con la loro domanda
  (una scelta solo se nomina scelte della domanda), **e nient'altro**: né i testi, che sono parole del membro (come una
  prenotazione tenuta perde la nota), né le risposte a domande eliminate;
- **nessuna storia nell'audit**: la riga conta sempre come svuotata, anche quando le risposte non cambiano, così il nucleo ne
  svuota le copie di prima, dove resterebbe una parola tolta da un cambio di prima; e `AnswersJson` porta
  `[ErasedWith(nameof(Vid))]` (E10n): un'iscrizione ritirata o tolta prima della cancellazione non lascia le risposte nell'audit;
- l'anteprima dice due righe in più, le iscrizioni cancellate e quelle tenute.

**Deciso con E11b** (#262, nota `2026-10-13-la-proposta-del-roster`, piano 1.35; il sì di Carmine alla lettura 9 sull'issue #259),
per i turni dell'ATC: quelli di un evento **non ancora finito si cancellano** (il pezzo torna scoperto); quelli di un evento **finito
restano** sotto lo pseudonimo, **senza `attendance_note` e senza `reason`** (parole dello staff sulla persona e numeri suoi), segnati
`[ErasedWith(nameof(ControllerVid))]`, così un turno tolto prima della cancellazione non li lascia nell'audit. Le quattro colonne di
persona (`controller_vid`, `attendance_by`, `created_by`, `updated_by`) sono in `ErasureTests`.

**Deciso con E12** (#268, nota `2026-10-14-la-pubblicazione-del-roster-e-la-cessione`, piano 1.35; il sì di Carmine sulla #268), per
le richieste di cessione: quelle di chi cede di un evento **non ancora finito si cancellano**; quelle di un evento finito restano sotto
lo pseudonimo, **senza le due note** (`[ErasedWith(nameof(ControllerVid))]`). Una richiesta che nomina la persona come chi riceve prende
lo pseudonimo in `to_vid` dal nucleo, e non si approva più verso di lei. `controller_vid`, `to_vid` e `decided_by` sono in
`ErasureTests`.

**Deciso con E17** (#271, nota `2026-10-15-le-attivita-e-la-conservazione-breve`, piano 1.35), per i posti delle attività: un posto
di un evento **non finito si cancella**; di un evento finito **resta** con lo pseudonimo, perché le statistiche lo contano. L'anteprima
dice due righe in più (`events:erasure.seatsToCome`, `events:erasure.seatsOver`); `evt_activities.created_by`, `.updated_by` e
`evt_activity_bookings.vid` sono in `ErasureTests`.

**Deciso con E14a** (#289, nota `2026-10-17-il-pirep-di-supporto`, lettura 12, cambiata da Carmine sulla #289, piano 1.38), per i PIREP
di supporto: i PIREP e le voci **restano** con lo pseudonimo (in `vid` e in `decided_by`), perché sono di eventi finiti e le statistiche
e le regole di award contano le voci. Perdono la **nota della decisione** e, di una voce di **volo**, il **callsign** e la **sessione**,
segnati `[ErasedWith(nameof(Vid))]`; **il nominativo di una voce ATC resta** (nomina una postazione, non la persona, e le regole dei
minuti lo leggono). ⚠️ Il segno è di una colonna, non di un tipo: nelle copie d'audit di una voce che non c'è più il nucleo svuota il
nominativo anche di un turno; la riga che resta lo tiene. Restano gli aeroporti, il giorno, le ore, i minuti, la distanza, l'esito.
L'anteprima dice una riga in più, i PIREP tenuti; `evt_reports.vid`, `evt_reports.decided_by` ed `evt_report_items.vid` sono in
`ErasureTests`. La conservazione dei PIREP dei piloti dopo `pilotRetentionMonths` è di E15b.

---

## 12. Forkabilità

- **Nessun ICAO, nessuna postazione, nessun rating, nessun tipo di evento** nel codice, nei semi del modulo e nei
  predefiniti; test «XX». RFE, RFO, MSE e online day sono **chiavi del vocabolario** con i loro interruttori in
  `kindPresets`: un fork le rinomina o le toglie.
- **Il modulo non nomina IVAO né vIPI**: tracker, prenotazioni ATC e «chi è online» passano dal client del nucleo; sessioni
  condivise da `IAtcActivitySource`; le regole dei rating dal vocabolario.
- **Chi collabora** (AOD, FIR, FOD, MD) è **configurazione** (`positionGrants`).
- **«Della divisione»** (l'online day) è il paese della divisione e le sue postazioni, dal nucleo.
- ~~**Il Gate Manager** è un programma esterno: l'hub gli dà un token e un formato.~~ **Dal 26 dic 2026** (piano 1.67) il Gate Manager è dentro
  il modulo: nessun parcheggio nel codice, la fonte è un indirizzo della divisione, e una divisione che non vuole i gate non dà a nessuno
  `EventGates` (`15-design-fase-8.md` §9). Il token e il formato restano per chi usa un programma suo.

---

## 13. Che cosa chiede al nucleo

Ognuna è una PR a sé, **prima** del codice del modulo che la usa, con la sua nota (`CLAUDE.md` §0, regola 6).

| # | Estensione | Nota | Blocco |
|---|---|---|---|
| 1 | **I tipi `rfe`, `rfo`, `mse`, `onlineDay`** nel seme dei tipi del calendario (il seme non tocca una chiave già scritta a mano) | no (come `exam` in M3) | M4a |
| 2 | **Le sessioni del tracker senza VID**, per aeroporto e finestra, a pagine (`IvaoSessionQuery` con il VID facoltativo) | breve | M4b |
| 3 | **Il VID e la storia per VID** in `IAtcActivitySource`: le sessioni di un controllore negli ultimi mesi, per postazione | breve | M4b |
| 4 | **Il vocabolario dei rating**: il rating preferito per un tipo di postazione e il minimo di una postazione (§1.13), se non risponde già; si misura nella fase | breve, se serve | M4b |
| 5 | **Una mail a chi assegna gli award** quando entra un segnale nuovo in coda, spegnibile dal profilo; vale anche per i tour | sì, breve | M4b |
| 6 | **Le prenotazioni ATC della rete** (`/v2/atc/bookings/daily`) dietro un'interfaccia del nucleo, in lettura | breve | M4b (§17.2 n.3) |
| 7 | ~~Cancellare solo con il permesso sul dipartimento di base~~ **non serve** (§6.3) | — | — |
| 8 | **VID e slug dei test** di Events in `CONTRIBUTING.md` (per esempio `761001–761099`, `evt-test-`, dopo un grep) | no; lo scrive il master | M4a |
| 9 | **Il ritiro di chi ha mandato la riga**: `[WithdrawnByStakeholder]`, il membro cancella la riga che lo riguarda (E10h, #232), che E0 non aveva visto | sì (`2026-10-07-il-ritiro-di-chi-ha-mandato-la-riga`) | M4a |
| 10 | **Il grant su un evento solo nel guardiano**: l'interceptor chiede `{Area}.Edit` con lo scope della riga, come l'unico handler, e un grant su un evento ne scrive e ne crea le righe, mai un evento nuovo (E10i, #237), che E0 non aveva visto | sì (`2026-10-09-il-grant-su-una-riga-scrive-la-sua-riga`) | M4a |
| 11 | **I dati di una persona nell'audit di una riga che non c'è più**: `[ErasedWith(nameof(…Vid))]`, il nucleo svuota quelle colonne nelle copie d'audit di una riga tolta prima della cancellazione (E10n, #251); lo usano le prenotazioni (§11.1) | sì (`2026-10-11-i-dati-di-una-persona-nell-audit`) | M4a |
| 12 | **Un campo dice il suo nome**: `.meta({ label })` nello schema di un form costruito da righe, e `form.none` per la sua select opzionale (E10o, #254); lo chiede il form delle domande (§4-bis) | sì (`2026-10-12-un-campo-dice-il-suo-nome`) | M4c |

Il resto c'è: `IProjectable` con più voci, usi dei file e award; i grant `firTeam` (A11a, unita il 29 settembre); lo scope
di un grant indipendente dal dipartimento della posizione; `TokenAudiences`; `Preferences`; `ModuleSettings`;
`DeletePolicy`; `BeforeAuthorize`; `Refusals`; «persona cancellata» (A12a di M3, #187, unita il 29 settembre: l'helper
`personName` e il test delle colonne di persona che legge ogni modulo).

**Misurato alla chiusura di M4** (19 ott 2026, `decisions/2026-10-17-m4-review.md`, piano 1.39), accanto alla previsione e non al suo
posto: **sei estensioni necessarie fatte** (n.1–n.6), la n.7 non servita, la n.8 del master; la tabella è cresciuta a dodici righe
durante M4 (n.9–n.12), e **diciassette fasi del nucleo non sono in tabella** — **ventisette fasi del nucleo, ventisette note**: 6
previste, 4 aggiunte alla tabella, 17 fuori, di cui due (E10j, E10q) non nate dagli eventi. Le diciassette: chi è online sugli scali di
una pagina (E4b), il permesso e non il dipartimento (E2b), `Awards.Assign` con un grant (E10f), la distanza fra due aeroporti (E10e), la
versione di un contratto (E10g), i job che recuperano (E10j), le parole delle liste e i titoli delle schede (E10k), il `Dialog` del
nucleo (E10l), un solo lettore dei nomi (E10m), le ore in 24 (E10p), il `Pkcs` corretto (E10q), la conservazione nell'audit (E10s), le
sessioni della rete sotto un nome neutro (E10t), il permesso tenuto senza un ambito (E10u), gli scali di una sessione (E10v), il banco che
fa girare un job (E10w), «questa riga ha dato un award?» (E10x). **Nessuna è un meccanismo nuovo**: ognuna estende uno che c'era, con la
sua nota e prima del codice che la usa; tre le hanno prese i tour (la distanza, la versione del contratto, il lettore dei nomi). Resta da
scrivere **E10r** (il toast del nucleo, issue #266), che il conto non comprende.

---

## 14. Tabelle e migrazioni

**Nucleo** (additive): nessuna tabella; i tipi del seme (n.1); quello che le estensioni n.2–n.6 decideranno.

**Modulo**: M4a `evt_events`, `evt_event_airports`, `evt_routes`, `evt_slots`, `evt_bookings`; M4b `evt_atc_positions`,
`evt_atc_availability` (con le finestre), `evt_atc_shifts`, `evt_atc_shift_transfers`, `evt_reports`, `evt_report_items`, `evt_award_rules`,
`evt_event_stats`; M4c `evt_questions`, `evt_registrations`, `evt_activities`, `evt_activity_bookings`. La migrazione `Initial` nasce nella fase dello scheletro e non si tocca più; le altre arrivano con la
loro fase, sempre additive.

**Misurato alla chiusura di M4** (19 ott 2026, `decisions/2026-10-17-m4-review.md`, piano 1.39), accanto alla previsione: **19 tabelle
`evt_` su 17**, +2 — `evt_atc_availability_windows` (le finestre della disponibilità in una tabella loro, E11a: qui «con le finestre») ed
`evt_report_awards` (una riga per regola soddisfatta, E14b, la (A) sull'issue #292) —, in **12 migrazioni additive**: `Initial` in E2,
poi E4, E5, E6a, E16, E11a, E11b, E12, E17, E13a, E14a, E14b (`AddAwardRules`); E15b nessuna. **Nel nucleo una tabella**, `ref_ivao_fras`
(i minimi delle postazioni, E10c, la n.4 «se serve»: serviva), e una colonna, `cms_award_signals.notified_at` (E10d), in due migrazioni
additive; i quattro tipi di E1 sono righe del seme.

**La fase 8 ne aggiunge quattro** (`15-design-fase-8.md` §3, piano 1.67): `evt_stands` ed `evt_aircraft_sizes` (`AddStands`, 8.3, **fatta**),
`evt_stand_assignments` ed `evt_stand_closures` con la colonna `evt_events.gates_published_at` (`AddStandAssignments`, 8.4).

---

## 15. La rete di test

- **Unità**: lo stato dalle date; la direzione degli slot; l'import e le catene (ordine, aeroporto che coincide, uno scalo
  ogni due, la distanza); il **generatore** (capacità per verso e totale, pubblici che la consumano, intervalli regolari,
  rigenerazione che non tocca i prenotati); la **compatibilità** in tutti e due i sensi; il **roster** su dati finti
  (ammissibili, rating preferito e ripiego, esperienza, penalità, turni sparsi, pause, deterministico, il perché di ogni
  turno); la **penalità** (i due esempi del §4.5); le **regole di award** una per una, con la distanza fra due aeroporti.
- **Integrazione** (MariaDB vera, database condiviso, VID e slug dell'estensione n.8):
  - **due prenotazioni dello stesso slot nello stesso istante**: una vince; due prenotazioni incompatibili dello stesso
    pilota nello stesso istante: una vince;
  - si prenota a evento in corso con l'EOBT futuro, non con l'EOBT passato;
  - l'evento concluso: 404 al pubblico, nessuna voce di calendario, visibile allo staff e al membro per le sue righe;
  - il FOD scrive le rotte e non gli slot; l'AOD e un capo FIR scrivono l'ATC e non il testo dell'evento; con `own`, un capo
    FIR solo le postazioni del suo FIR; l'MD valida i PIREP e non tocca il resto;
  - chi collabora non elimina; EC ed EAC sì, solo senza righe dei membri;
  - nessuno valida il proprio PIREP né conferma il proprio no-show (superadmin compreso);
  - il roster si pubblica alla data giusta e manda una mail per turno, una volta; una modifica dopo la pubblicazione avvisa;
  - un no-show tolto a mano resta tolto, e il registro lo mostra;
  - un PIREP accettato proietta i segnali delle regole soddisfatte, e nessun altro;
  - l'esportazione con un token `events.bookings`, senza, e con un'altra audience;
  - la conservazione: prenotazioni dei piloti cancellate dopo il periodo, turni e statistiche no;
  - la cancellazione di una persona (§11.1);
  - in presenza: le risposte validate per tipo, una domanda obbligatoria senza risposta rifiutata; **l'ultimo posto di un
    turno preso da due membri nello stesso istante**: uno vince; iscrizioni cancellate dopo `inPersonRetentionMonths`;
  - il pilota oltre `unflownThreshold` non supera i limiti per fascia e per evento, e una voce tolta dallo staff non conta;
  - il promemoria parte una volta per prenotazione, con la rotta del FOD quando c'è;
  - un turno ceduto e approvato passa al nuovo titolare e non dà un no-show a chi l'ha ceduto; nessuno approva la propria
    richiesta;
  - «Duplica» sposta tutti gli orari della stessa differenza, crea una bozza e non copia nessuna riga dei membri.
- ⚠️ **L'ED e l'MD nei test**: i test dei contatti affermano i destinatari esatti dell'ED e dell'MD, quindi **nessuno staff ED
  o MD seminato con un'email** nei test del modulo; i permessi con grant a un VID.
- **Architettura**: il modulo non nomina IVAO né vIPI, non scrive ICAO né rating, nessuna chiamata HTTP.
- **Divisione XX**: nessuna stringa italiana, nessun ICAO, nessun tipo di evento nei predefiniti.
- **Fixture di IVAO**: tracker per VID e per aeroporto, registrati con `tools/record-ivao-fixtures.mjs`; nessuna chiamata
  vera nei test.
- **Smoke e giro completo**: M4a — evento RFO, incolla gli slot, genera i privati, pubblica, un pilota prenota una rotazione
  e un privato, ritira; M4b — disponibilità, roster proposto, corretto, pubblicato; PIREP di supporto, validato, segnale;
  M4c — un evento in presenza, iscrizione con le risposte, un turno al simulatore.

**Fatto con E15b** (#301, nota `2026-10-17-la-conservazione-di-m4b`, domanda 2, piano 1.39; la (B) di Carmine sull'issue #294): **il
giro completo di M4b** è `web/e2e/full/events-m4b-round.spec.ts`, accanto a quelli di M4a (`events-round.spec.ts`, E8b) e di M4c
(`events-m4c-round.spec.ts`, E17), sul banco di **E10w** (#300), che fa girare un job adesso e dà sessioni della rete a un suo
personaggio: il coordinatore pubblica una sera di un quarto d'ora con la torre e una regola «un turno qualsiasi»; il trainer dà la
disponibilità; `events-roster`, fatto girare subito, propone e pubblica, e il controllore riceve la mail; il coordinatore legge il roster
con le prenotazioni della rete accanto e ne taglia la fine (la mail del cambio); a evento finito il controllore manda il PIREP ATC, la
rete del banco trova il suo turno, chi valida lo accetta, **il segnale della regola è nella coda degli award**, e arriva la mail della
decisione. La conservazione, la cancellazione di un controllore e di un pilota con il registro contato uguale, e «Duplica» per l'ATC sono
in integrazione (`EventsRetentionTests`).

---

## 16. Ordine di lavoro proposto

Le fasi vere si scrivono in `10-piano-implementazione-m4.md` dopo l'approvazione; qui la forma e una misura grossolana
(**P**, **M**, **G** rispetto alle fasi di M3). Una fase, un branch `m4/e<N>-<slug>`, una PR; le fasi del modulo migrano
lo stesso contesto e vanno in fila, quelle del nucleo possono correre in parallelo.

**M4a — spegne `ivao-booking`**

| Fase | Contenuto | Misura |
|---|---|---|
| E0 | Le note di decisione di §17 e delle estensioni; `10-piano-implementazione-m4.md` | P |
| E1 | Nucleo: i tipi del calendario (n.1) | P |
| E2 | Modulo: scheletro, `Initial` (eventi, aeroporti), catalogo, `positionGrants`, impostazioni, menu, segmento riservato | M |
| E3 | L'evento nello staff: form, descrizione, banner, capacità, pubblicazione, uscita programmata, annullamento, eliminazione, la fine; calendario, ricerca, usi dei file; `events-release` | G |
| E4 | Il pubblico: `/events`, `/events/{slug}` senza prenotazioni, `events.eventList`; le rotte del FOD | M |
| E5 | Gli slot pubblici: tabella, incolla e carica, catene, liste; l'esportazione con il token `events.bookings` | M |
| E6 | Prenotare: verbi, compatibilità, rotazione intera, `/events/mine`, `events.myEvents`, mail, promemoria del giorno prima | G |
| E7 | Gli slot privati: generatore, prenotazione, partenza collegata | M |
| E8 | «Duplica» per quello che M4a ha; giro completo di M4a | M |
| E9 | Fuori dal repository: il Gate Manager legge l'hub (prove su `prova-ponte-rfo`); `ivao-booking` spento (Carmine) | P |

**M4b — l'ATC e il dopo evento**

| Fase | Contenuto | Misura |
|---|---|---|
| E10 | Nucleo: tracker senza VID, sessioni condivise per VID, vocabolario dei rating, mail degli award (n.2–n.5) | M |
| E11 | Postazioni, disponibilità, proposta del roster, correzione | G |
| E12 | Pubblicazione per data, mail, `/events/{slug}/roster`, turni in `/me`, modifiche notificate, cessione dei turni, `events.atcCoverage` | M |
| E13 | Dopo l'evento: verifiche, statistiche, no-show proposti e confermati, registro di affidabilità dei controllori e dei piloti, limiti a chi non vola, `events.staffQueue` | G |
| E14 | PIREP di supporto: manuale, automatico con la preferenza, verifica, validazione, riepilogo, regole di award, segnali | G |
| E15 | Conservazione, `EventsPersonalData`, «Duplica» per postazioni e regole, giro completo di M4b; le prenotazioni ATC di IVAO accanto al roster (n.6) | M |

**M4c — gli eventi in presenza**

| Fase | Contenuto | Misura |
|---|---|---|
| E16 | Domande e iscrizione: tabelle, form costruito dalle domande, somme per lo staff, `/events/mine`, mail | M |
| E17 | Attività parallele: turni e posti, prenotazione con il blocco, conservazione breve, «Duplica» per domande e attività, giro completo di M4c | M |

M4c non dipende da M4b: può venire prima, se il primo evento in presenza arriva prima.

---

## 17. Domande per Carmine

### 17.1 Decise il 29 settembre 2026

Carmine ha risposto in chat, nei primi tre giri, alle domande della prima stesura e alle precisazioni (§R.3), e ha
**confermato questa sezione sulla PR** ([conferma][ok]: «Confermo 17.1 e 2»).

1. **Chi risponde sui fatti dell'ED**: Carmine stesso (§R.3).
2. **Eventi di HQ**: solo quelli in collaborazione, scritti a mano con la loro scheda.
3. **Tipi**: RFE solo pubblici, RFO pubblici e privati, MSE solo privati, eventi liberi, online day.
4. **Slot pubblici e rotazioni**: i campi del §1.5; rotazioni come catene, prenotabili intere, a pezzi o a tratte.
5. **Prenotazioni**: ~~nessun limite~~ **al più `maxBookingsPerEvent` (5) per membro, una rotazione una** (corretto dalla risposta di
   Carmine del 19 ottobre 2026 sull'issue #314, #435, nota `2026-11-01-il-tetto-delle-prenotazioni`; §3.5), compatibili a
   `bookingGapMinutes`; fino all'EOBT, anche a evento in corso; ritiro fino all'EOBT.
6. **Slot privati**: generati dalla capacità per evento (movimenti, o arrivi e partenze, per ora); il pilota scrive l'altro
   aeroporto e l'altro orario; l'arrivo può avere la partenza collegata.
7. **Import**: CSV o tabella incollata; niente `.xlsx`.
8. **Due blocchi**, M4a e M4b, un calendario solo (il terzo, M4c, si è aggiunto con §17.2 n.6).
9. **ATC**: roster proposto dal sistema (rating minimo AS3, rating preferito per tipo di postazione, esperienza, pause),
   corretto dallo staff, pubblicato esattamente x giorni prima, candidature chiuse x+y giorni prima, modifiche notificate.
10. **No-show**: proposti dal sistema, confermati o giustificati da ED, AOD o staff del FIR; contano per sempre, pesati;
    visibili al controllore e allo staff; tolti solo a mano.
11. **Dopo l'evento**: le cinque liste; il PIREP di supporto di chiunque, verificato dal sistema, validato da chi ne ha il
    permesso (oggi l'MD); regole di award dell'evento (rotta, distanza di una tratta, numero di tratte, di voli).
12. **Partecipazione automatica**: solo per chi ha spuntato la preferenza; crea un PIREP che va ai validatori; per l'online
    day e gli eventi liberi, solo chi ha la spunta o manda a mano.
13. **Mail**: turno assegnato o cambiato; PIREP da validare; award da assegnare; tutte disattivabili.
14. **Fine evento**: sparisce dal pubblico, calendario e ricerca compresi; resta allo staff; banner eliminati dopo 7 giorni.
15. **Conservazione**: prenotazioni e voli dei piloti cancellati dopo 24 mesi, restano le statistiche; turni ATC per sempre.
16. **Rotazione intera** prende le tratte libere e compatibili; **penalità** proporzionale (§4.5).
17. **Stand**: fuori da M4, da vedere dopo.

### 17.2 Le sette domande della seconda stesura — decise il 29 settembre 2026

Poste sulla PR ([commento][q2]); Carmine ha risposto in chat (c4) e ha **confermato sulla PR** ([conferma][ok]).

[q2]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/180#issuecomment-5880359954

1. **Il tipo dell'evento come chiave del vocabolario del calendario** (§1.2), con `kindPresets` per gli interruttori.
   Raccomandato: sì. **Deciso: sì.**
2. **I permessi** (§6.2, §6.3): collaboratori con `scope: ED` invece del «a cura di»; `Events.Delete` e le impostazioni solo a
   EC ed EAC; AOD e MD a tutti i livelli come il FOD. Raccomandato: sì. **Deciso: sì.**
3. **Le prenotazioni ATC di IVAO accanto al roster** (§9.1, n.6). Raccomandato: sì, in fondo a M4b. **Deciso: sì**, e
   Carmine vorrebbe anche **fare la prenotazione su IVAO in automatico**: fuori da M4, un meccanismo nuovo con una nota sua
   (§0.2).
4. **L'uscita programmata** con la forma dei tour (§2.2). Raccomandato: sì, nel nucleo al terzo modulo. **Deciso: sì, come
   raccomandato.**
5. **Mail di massa per un evento nuovo**. Raccomandato: no. **Deciso: no.**
6. **I predefiniti** (§1.12). **Deciso**: **10 minuti** fra due prenotazioni di un pilota; candidature chiuse **3 giorni**
   prima e roster pubblicato **2 giorni** prima; il resto come raccomandato (2 turni di fila e 1 di pausa, 30 minuti per dire
   «c'era», 14 giorni per il PIREP di supporto). **E una richiesta nuova**: non tutti gli eventi hanno un roster, e un evento
   **in presenza** può chiedere materiale portato, cene e attività parallele prenotabili come i simulatori. Diventa M4c
   (§4-bis), con le scelte di forma del design (domande da un elenco chiuso di tipi, attività a turni con posti, dati tenuti 3
   mesi).
7. **Lo spegnimento di `ivao-booking`** (E9). Raccomandato: dopo il primo evento vero fatto sull'hub, con il Gate Manager già
   passato all'hub; poi un 301 verso `/events`. **Deciso: come raccomandato.** **Cambiata il 18 ott 2026** (Carmine, in chat al
   master, nota `2026-10-18-il-gate-manager-nell-hub`, piano 1.38): ~~con il Gate Manager già passato all'hub~~ il Gate Manager di oggi
   non passa all'hub, **si rifà dentro l'hub** (§7.4); `ivao-booking` si spegne in produzione dopo il primo evento vero fatto sull'hub,
   con il 301, e prima vengono i test sulla prova.

### 17.3 I suggerimenti del design — decisi il 29 settembre 2026

Proposti da questa sessione dopo la decisione ([riassunto][q3]); Carmine ha risposto in chat (c5) e ha **confermato sulla PR**
([conferma][ok3]: «confermo 17.3»), compresa la lettura del n.6.

[q3]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/180#issuecomment-5880708981

1. **Limiti a chi prenota e non vola** (§3.7): un registro del pilota come quello del controllore. **Deciso: sì**, con **il
   numero di prenotazioni non volate da cui la regola vale** e **i limiti per fascia oraria e per evento** configurabili.
2. **Il promemoria al pilota il giorno prima**, con slot, gate e rotta del FOD (§3.8). **Deciso: sì.**
3. **Cedere un turno ATC** con l'approvazione dello staff (§4.4-bis). **Deciso: sì.**
4. **Duplicare un evento** (§2.3-bis). **Deciso: sì.**
5. **Controllare gli stand all'import** (due slot sullo stesso stand). **Deciso: no, ora**: aspetta la gestione degli stand, un
   lavoro più grande e successivo (§0.2).
6. **L'esportazione per il Gate Manager anche da un evento in bozza.** **Deciso: no, ora**: il Gate Manager entra nel sito
   quando il modulo eventi è completo, insieme agli stand; si lascia la porta aperta (§0.2). **L'esportazione con il token
   (§7.4) resta in M4a**: senza, spegnendo `ivao-booking` il Gate Manager di oggi resterebbe senza dati.

---

## 18. Da portare nel piano

Lo scrive il master dopo il merge (`CLAUDE.md` §0); le note della fase E0 lo ripetono per le loro decisioni.

- **§7, schizzo `evt_`**: le tabelle del §14 al posto dello schizzo; niente FK verso `ref_`; il tipo dal vocabolario;
  niente training ed esami; la prenotazione come riga a sé; niente iscrizioni (§0.6).
- **§8.2, sitemap**: `/events/mine`, `/events/{slug}/roster`, il blocco `events.myEvents` in `/me`; l'evento concluso
  sparisce dal pubblico.
- **§9.2, riga Events**: RFE, RFO, MSE, eventi liberi, online day, eventi in presenza con iscrizione e attività; slot pubblici con rotazioni, privati generati dalla
  capacità; roster ATC proposto dal sistema; PIREP di supporto validati; gli eventi di HQ a mano (l'API non li ha); il Gate
  Manager legge l'hub con un token personale.
- **§9.2 e §12 punto 3**: `ivao-booking` spento dopo il primo evento sull'hub (§17.2 n.7).
- **§9.7, «Collaborazioni tra moduli»**: ATC↔Events — le postazioni si scrivono sull'evento, da `ref_ivao_atc_positions`,
  decise da AOD e staff dei FIR; **award** — il segnale di un evento viene da un PIREP di supporto validato e dalle regole
  dell'evento, non dal calendario.
- **§9.7, «Privacy dei membri»**: il registro di affidabilità dei controllori, per sempre, visibile all'interessato e allo
  staff; chi ha volato senza prenotare solo come numero.
- **§10, tabella dell'API**: `/v2/tracker/sessions` anche senza VID; `/v2/atc/bookings/daily` alla richiesta; niente job ogni
  5 minuti.
- **§13, riga M4**: tre blocchi, M4a (spegne `ivao-booking`), M4b (ATC e dopo evento), M4c (eventi in presenza); «chi
  collabora non cancella» precisato (§6.3); fasi E0–E17 di `10-piano-implementazione-m4.md`.
- **§15, aperte**: scrivere la prenotazione della postazione su IVAO per il controllore, con il suo token conservato
  dall'hub — da studiare con una nota sua (§0.2, §17.2 n.3); **la gestione degli stand e il Gate Manager dentro il sito**, dopo
  M4 (§0.2, §17.3 n.5–6).
- **§9.7, «Privacy dei membri»**: anche il registro dei piloti che prenotano e non volano, visibile all'interessato e allo
  staff, sui dati tenuti 24 mesi (§3.7).
- **§9.1, Award**: la mail a chi assegna (estensione n.5).
- **Nota `il-documento-dice-di-se` §2**: l'uscita programmata di un evento ha la forma dei tour.
- **`CONTRIBUTING.md`**: VID e slug dei test di Events (n.8).
