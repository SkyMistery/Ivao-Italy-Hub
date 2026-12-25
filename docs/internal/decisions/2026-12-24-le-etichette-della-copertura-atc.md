# Le etichette della copertura ATC: nemmeno `events.atcCoverage` ne prende una

**Data:** 24 dicembre 2026, issue #518 (`12-design-editor-fase-3.md` §5.7).
**Stato:** **decisa** da Carmine il 24 dicembre 2026, «Sì, nessuna etichetta», data in chat alla sessione master e pubblicata sulla
issue ([la sua risposta][a518]). La domanda, con le tre strade e la prima raccomandata, è di `dalberone` ([sulla issue][q518]).
**Classificazione** (`CLAUDE.md` §5): nessuna, perché non cambia niente: né codice, né schemi, né parole.

[q518]: https://github.com/SkyMistery/Ivao-Italy-Hub/issues/518
[a518]: https://github.com/SkyMistery/Ivao-Italy-Hub/issues/518#issuecomment-8028932277

## 1. Che cosa prende il posto di che cosa

Il 14 novembre Carmine aveva detto sì alle etichette anche per `events.atcCoverage` («[Sì a tutte e cinque, come
raccomandi][a511]», nota `2026-11-14-domande-e-risposte-e-le-etichette` §2), sulla lettera del §5.7: «un blocco di dati di un modulo
che mostra numeri fa lo stesso». Il giorno dopo la nota `2026-11-15-le-etichette-dei-numeri-dei-tour` (#526) ha guardato i blocchi dei
tour uno per uno e ha detto per quali numeri un'etichetta ci sta: quelli **da soli, con una parola sotto**. **Questa risposta prende il
posto di quel sì** per questo blocco; la nota del 14 novembre resta com'è.

[a511]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/511#issuecomment-6883307038

## 2. Perché no

`web/src/modules/events/blocks/atcCoverage.tsx` ha la forma dei blocchi dei tour, non quella di `stats`:

- **I numeri sono una serie per evento**, non uno per blocco: il blocco è un elenco di eventi, e un'etichetta sarebbe una parola sola per
  tutte le righe.
- **Ogni numero sta dentro una frase con il suo plurale** (`blocks.atcCoverage` del modulo, `_one` e `_other`): «3 richieste di cedere un
  turno»; «3 pezzi su 12 scoperti» ne porta due insieme, e «Disponibilità aperte fino al <data>: 4 date» anche una data. Un campo
  tradotto è una stringa sola, e non sa scrivere le due forme.
- **Lo schema non ha una lista di numeri** come `stats.metrics`: la sua unica proprietà è `days`.

Il blocco resta com'è, e con lui il suo schema.

## 3. Le strade scartate

- **L'etichetta come nome davanti al numero** («Disponibilità: 4», «Scoperti: 3 su 12»), al posto della frase solo quando è scritta: si
  legge giusta con ogni numero, ma sono tre campi facoltativi in più e due aspetti diversi dello stesso blocco.
- **Ridisegnare il blocco come numeri con una parola sotto**: è una scelta di aspetto di un blocco dello staff, che la issue non chiede;
  se un giorno la si vuole è una issue sua.

## Da portare nel piano

- **Il design dell'editor, `12-design-editor-fase-3.md` §5.7**, secondo punto e «Com'è andata»: `events.atcCoverage` **non prende
  etichette**, come i blocchi dei tour. Oggi nessun blocco di dati di un modulo ne ha una: le hanno solo `stats` e `networkStats`.
- **Il piano, §16**, il capoverso delle etichette dei numeri (#511): lo stesso.
