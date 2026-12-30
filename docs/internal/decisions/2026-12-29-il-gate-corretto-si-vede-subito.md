# Il gate corretto dallo staff si vede subito, anche prima della 8.7

**Data:** 29 dicembre 2026 — fase 8.4 (`15-design-fase-8.md` §3, §5.4, §11)
**Stato:** **decisa** da Carmine il 29 dicembre 2026, in chat alla sessione della 8.4: fra le due letture ha scelto «Subito B14», la
raccomandata.
**Regola applicata:** `CLAUDE.md` §5, caso **(b)**: la funzione sola del gate che vale, che il design aveva già deciso.

## 1. La domanda

Con la 8.4 lo staff conferma gate nella nuova sezione, e il pilota riceve la sua parte solo con la 8.7. Se il volo ha già un gate nella tabella
degli slot e lo staff lo corregge (B12 diventa B14), il design dice due cose:

- §5.4: «Il gate scritto nel foglio si vede subito, come oggi; una correzione confermata sopra quel gate si vede subito anche lei»;
- §11: «Fino alla 8.7 il pilota vede quello che vede oggi».

## 2. La decisione

**La correzione si vede subito**, dalla 8.4, nella pagina dell'evento, in `/events/mine`, nel blocco `events.myEvents` e nel promemoria. È quello che
succede oggi quando lo staff cambia il gate nella tabella, e pilota, staff ed esportazione leggono lo stesso gate anche se si consegna prima
della 8.7.

**Un gate dato a un volo che non ne aveva resta nascosto al pilota fino alla 8.7**, che porta l'ora da cui si vede. Una proposta non si vede mai.

Lo dice `GateInForce.Of` con `GateReader.Pilot`, l'unico posto dove la 8.7 aggiunge l'ora.

## 3. Alternativa scartata

**Solo la tabella degli slot fino alla 8.7**: con una consegna in mezzo, il pilota si collegherebbe a un gate che lo staff ha già spostato.

## Da portare nel piano

- **§9.2, riga `events`**: le assegnazioni e le chiusure ci sono (8.4); il pilota legge subito la correzione di un gate della tabella, il resto con
  la 8.7.
- **`15-design-fase-8.md` §11**, la riga «Fino alla 8.7 il pilota vede quello che vede oggi»: vale con questa nota.
