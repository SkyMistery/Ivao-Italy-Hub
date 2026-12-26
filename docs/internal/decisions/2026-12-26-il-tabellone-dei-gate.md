# Il tabellone dei gate, un componente del modulo Eventi

**Data:** 26 dicembre 2026 — design della fase 8 (`15-design-fase-8.md` §6)
**Stato:** **decisa** da Carmine il 26 dicembre 2026, in chat alla sessione del design: fra il tabellone e il solo elenco dei voli ha scelto
«Tabellone a tempo», che la domanda diceva essere «un componente nuovo». Nessun codice.
**Regola applicata:** `CLAUDE.md` §4 (un componente nuovo è una decisione) e `docs/UI-GUIDELINES.md` §3 (un componente che serve a un modulo
solo sta nel modulo).

## 1. Che cosa serve

Vedere a colpo d'occhio, per uno scalo, quali parcheggi sono liberi e quando, e dove due voli si toccano. Una lista dice che cosa ha un
volo; non dice dove c'è un buco.

## 2. La forma

- **`StandBoard`**, in `web/src/modules/events/`, dichiarato fra i `components` del manifesto con il suo campione, come `LegGrid` dei tour.
  La galleria lo mostra sotto «Components of the modules». **L'elenco chiuso del nucleo resta di ventisei.** Fuori dal modulo
  cambiano solo il test della galleria, che elenca quei componenti per nome, e la riga di `docs/UI-GUIDELINES.md` che ne conta uno.
- Una riga per parcheggio, le ore in orizzontale, un blocco per occupazione. **Riceve dati e non chiama il server**; orari, dimensioni e
  conflitti li calcola il server.
- Un clic apre il form generato. **Niente trascinamento**: con un dito, con la tastiera o con uno schermo parlante non funzionerebbe, e
  servirebbe comunque una seconda strada.
- Lo stato di un blocco si legge anche senza i colori: un segno e una parola.
- **Sotto i 768 px diventa l'elenco dei voli per orario**, lo stesso della fase 8.4, che nasce prima.

## 3. Alternative scartate

- **Solo la lista generata**: meno lavoro, proposta e non scelta.
- **`CalendarView`**: disegna giorni e mesi, non decine di righe parallele su poche ore.
- **Un componente del nucleo**: nessun altro modulo ne ha bisogno. Se un giorno servisse, si sposta con una nota sua.

## Da portare nel piano

- **§8.3** e `docs/UI-GUIDELINES.md` («A module's own components»): `StandBoard` fra i componenti dei moduli, accanto a `LegGrid`; l'elenco chiuso non cambia.
