# Chi assegna i gate di un evento, e dove stanno

**Data:** 26 dicembre 2026 — design della fase 8 (`15-design-fase-8.md` §3, §4 e §5)
**Stato:** **chi**, **come** e **che cosa vede il pilota** sono **decisi** da Carmine il 26 dicembre 2026, in chat alla sessione del design
(§1). La forma dei dati e dei permessi (§2) è **decisa**: Carmine ha approvato il design lo stesso giorno, in chat, «Approvo tutto». Nessun
codice.
**Regola applicata:** `CLAUDE.md` §5, caso **(c)** per la funzione nuova, con i soli meccanismi che ci sono: l'unico handler, i grant a una
posizione e al team di un FIR, `IHasFir`, `IEventChild`.

## 1. Che cosa ha deciso Carmine

Scegliendo fra le opzioni proposte:

1. **«ED e staff dei FIR»**: l'ED su tutti gli scali; CH, ACH e CHA solo sugli scali del loro FIR. Un grant a una persona, anche su un solo
   evento, resta possibile.
2. **«Il sistema propone»**: un tasto riempie i voli senza gate secondo orari, dimensione dell'aereo e compagnia; lo staff corregge e
   conferma; quello scritto a mano non si tocca.
3. **«Vede, non sceglie»**: il pilota vede il gate da 48 ore prima dell'evento, o da «Pubblica»; è nella mail del promemoria, e un cambio
   successivo avvisa. I gate scritti nel foglio si vedono subito, come oggi.

## 2. La forma

- **Un'area nuova, `EventGates`** (`View`, `Edit`). Riusare `EventBookings` darebbe ai capi dei FIR anche gli slot, le prenotazioni e i
  VID di chi ha prenotato.
- **Una riga per volo e per scalo**, `evt_stand_assignments`, figlia dell'evento e `IHasFir`. Non una colonna dello slot, per due ragioni:
  la scriverebbe chi ha `EventBookings.Edit`, e un volo fra due scali dell'evento ha due gate, forse in due FIR.
- **`evt_slots.stand` resta il gate del foglio.** Vale l'assegnazione **confermata** se c'è, altrimenti il foglio; una funzione sola lo
  dice alla pagina, a `/events/mine`, alla lista dello staff, al promemoria e all'esportazione. **Una proposta non vale mai** fuori dal
  tabellone. L'ora in cui il gate si vede riguarda il pilota: lo staff e l'esportazione leggono un gate confermato anche prima.
- **`booking_id` su un privato**: l'assegnazione conta finché quella prenotazione esiste. Il pilota che si ritira non può cancellare una
  riga dello staff, e non deve poterlo fare.
- **Un'assegnazione conta solo per uno scalo che il volo tocca ancora.** Se lo staff cambia gli aeroporti dello slot smette di contare; se
  cambia gli orari resta, e un conflitto si vede sul tabellone.
- **«Duplica» non copia** assegnazioni, chiusure né `gates_published_at`.
- **Quando si vede è una data**, non un job: 48 ore prima dell'inizio (un'impostazione), o `evt_events.gates_published_at`.
- **I conflitti avvisano e non rifiutano**, calcolati a ogni lettura.

⚠️ Due piloti sulle due tratte di una rotazione sono **due aerei**: un arrivo e la sua partenza stanno sullo stesso gate come
un'occupazione sola solo se il pilota è lo stesso, o se sono tutti e due liberi. Se poi li prenotano due piloti, il conflitto compare sul
tabellone e niente si sposta da solo.

## 3. Alternative scartate

- **Rifiutare un conflitto**: lo staff a volte sa qualcosa che l'hub non sa, e uno spostamento a catena passa sempre da un conflitto.
- **Assegnare senza conferma**: proposto a Carmine come «Tutto automatico», non scelto.
- **Far scegliere il pilota, o chiedergli una preferenza**: proposte, non scelte.

## Da portare nel piano

- **§9.2, riga `events`**, e **design M4 §6.1–§6.2**: l'area `EventGates` e chi la tiene.
- **Design M4 §1.5, §7.4 e §8.3**: il gate che vale, il Gate Manager nell'hub, la mail `events.gateChanged`.
