# La CI in parallelo, e i documenti senza browser

- **Data**: 25 dicembre 2026
- **Stato**: decisa da Carmine in chat, «Vai», alla domanda del master «Preparo la PR che accorcia la CI?» con le due misure del §2
- **Classificazione** (`CLAUDE.md` §5): **(c)**, configurazione della CI (`.github/`, file del maintainer)

## 1. Che cosa si è visto

Da inizio novembre `build-test` dura circa un'ora (mediana 61–64 minuti su 200 giri verdi; gli ultimi 47–56). Il giro di `main` del 24
dicembre (run 51556592903), 47 minuti, un lavoro solo con tutti i passi in fila:

| Parte | Minuti |
|---|---|
| Il giro sull'API vera (`pnpm e2e:full`, 87 test, uno alla volta) | 33 |
| Test .NET e test web | 7 |
| Smoke in un browser | 3 |
| Il resto: build, lint, pacchetto | 4 |

Dei 33 minuti del giro, **19 sono un test solo**, `events-m4b-round`: crea un evento di un quarto d'ora e ne aspetta davvero la fine, per
mandare il report ATC. Il quarto d'ora è il turno più corto che il modulo ammette. Gli altri 86 test insieme sono 14 minuti.

E una PR di soli documenti faceva lo stesso giro di una di codice.

## 2. La scelta

1. **Il giro sull'API vera è un lavoro a parte, in due parti che corrono insieme** (`round`): `events-m4b-round` da solo, e tutti gli
   altri. Ogni parte ha il suo database e la sua casella; dentro una parte i test restano uno alla volta. Le due parti si dividono con le
   stesse parole, una volta per scegliere e una per escludere (`--grep`, `--grep-invert`): un test sta sempre in una delle due, e se il
   file cambia nome la prima parte non trova test, che per Playwright è un errore.
2. **Una PR che tocca solo `docs/internal/` non apre il browser**: niente smoke e niente giro. Build, test .NET, test web e pacchetto
   restano. Nessun codice, test o pacchetto legge quei documenti. I documenti pubblici (`docs/*.md`) fanno il giro intero, perché
   descrivono contratti. Decide `.github/scripts/browser-scope.sh`, che nel dubbio dice di eseguire tutto.
3. **Il push su `main` e il tag eseguono sempre tutto**: quello che una PR di documenti salta gira comunque prima di un rilascio.

`build-test` resta il nome del controllo che il ruleset di `main` chiede: ora è il lavoro finale, che è verde solo se gli altri lo sono e
se il giro è stato saltato soltanto dove può esserlo. ⚠️ Gira sempre (`always()`): GitHub legge un controllo obbligatorio **saltato** come
**passato**, quindi senza quel lavoro un giro rosso avrebbe potuto lasciare il controllo verde. Il ruleset non cambia.

**Tempi attesi**, stimati dai passi: circa 25 minuti una PR di codice, circa 10 una di documenti. Il limite di sotto è il test lungo, 19
minuti più la preparazione.

## 3. Le strade non prese

- **Togliere l'attesa del test lungo** (un orologio spostabile sul banco, o un evento che finisce prima): porterebbe sotto i 20 minuti,
  ma cambia che cosa prova quel test, e aggiunge al banco un comando che sposta il tempo dell'hub. Si può riprendere a parte.
- **Più lavoratori dentro il giro**: i test scrivono e rileggono righe dello stesso database, e due insieme si pesterebbero le pagine.
- **Dividere anche gli altri 86 test**: non serve finché il test lungo dura più di loro.
- **Saltare tutta la CI per i documenti interni**: sarebbero meno di due minuti, ma una PR passerebbe senza che niente sia stato compilato.
- **Non ripetere la suite sul tag quando `main` è già verde sullo stesso commit**: il tag si può mettere su qualunque commit, e la
  verifica dentro `release.yml` è lì per quello.

## Da portare nel piano

- **§11.2 (CI)**: `build-test.yml` è in quattro lavori (`scope`, `checks`, `round` in due parti, `build-test` che li riassume ed è il
  controllo del ruleset); una PR di soli `docs/internal/` non apre il browser; `main` e i tag eseguono sempre tutto.
