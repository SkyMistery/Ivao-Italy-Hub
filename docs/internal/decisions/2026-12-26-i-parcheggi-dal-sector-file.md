# I parcheggi degli aeroporti dal sector file della divisione

**Data:** 26 dicembre 2026 — design della fase 8 (`15-design-fase-8.md` §2)
**Stato:** la fonte è **decisa** da Carmine il 26 dicembre 2026, in chat alla sessione del design: «Non possiamo fare che viene preso il
file .gts dal sector su github e poi vengono sistemati a mano con regole e dimensioni?». La forma nel nucleo (§2) e il
punto del §4 sono **decisi**: Carmine ha approvato il design lo stesso giorno, in chat, «Approvo tutto». Nessun codice.
**Regola applicata:** `CLAUDE.md` §5, caso **(b)**: il nucleo legge già una fonte esterna di geografia da GitHub
(`IFirBoundarySource`, nota del 16 settembre 2026); questa è la seconda, con la stessa forma. PR del nucleo a sé (fase 8.2b).

## 1. Che cosa serve

Il Gate Manager ha bisogno dei parcheggi di ogni aeroporto. L'API di IVAO non li ha: cercati il 26 dicembre 2026 nei suoi quattro documenti
pubblici. Il sector file italiano per Aurora sì: `ivao-italy/it-aurora-sector` è un repository pubblico dell'AOD, con 52 file di gate e
1.673 righe, nome e coordinate. Il design, §2.1, confronta le altre fonti e dice perché no.

## 2. La forma

- **`IStandSource` in `Core/Ivao/`**: i parcheggi di un aeroporto, con le righe lasciate fuori e il perché; «non raggiungibile» e «il file
  non c'è» sono risposte diverse. Nomina Aurora, quindi sta nel perimetro di IVAO (piano §4.2); il modulo non lo sa.
- **`division.json → standData.url`**, un indirizzo `https` con `{icao}` in minuscolo. Senza, non c'è fonte e i parcheggi si scrivono a
  mano o da una tabella. Un indirizzo sbagliato lo dice il validatore all'avvio.
- **Si leggono e non si tengono nel repository**: né i file né un estratto; i test usano righe inventate.
- **La tabella è del modulo** (`evt_stands`): regole, dimensioni e chiusure sono dello staff degli eventi. Un aggiornamento scrive solo le
  coordinate e i segni della fonte.
- **Nessun job**: un tasto, che dice prima che cosa cambierebbe.

## 3. Alternative scartate

- **Una tabella `ref_` nel nucleo, aggiornata da un job**: nessun altro modulo la chiede, e le regole starebbero comunque nel modulo, in
  un altro contesto, senza poterle unire in una lista.
- **Un file caricato a mano**: resta come tabella da incollare, per chi non ha un indirizzo.
- **OpenStreetMap e X-Plane**: la licenza ODbL sui dati derivati, e un'API che esclude chi serve altri simulatori.

## 4. La licenza

Il repository non dichiara una licenza. È della divisione, ma lo scrive l'AOD. Carmine lo dice all'AOD prima della 8.2b, e l'AOD ne
aggiunge una. La 8.2b comincia dopo che lo ha detto, senza aspettare la licenza.

## Da portare nel piano

- **§4**: `standData` in `division.json`.
- **§16**, le fonti esterne del nucleo: `IStandSource`, a PR unita.
- **§15 punto 12**: «servono i dati degli stand di ogni aeroporto» ha la sua risposta.
