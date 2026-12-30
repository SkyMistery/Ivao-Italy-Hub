# Le schede sul telefono

**Data:** 30 dicembre 2026
**Stato:** caso **(b)** di `CLAUDE.md` §5, senza una domanda aperta: è un difetto di un pezzo del nucleo che c'è già, e la forma è
quella che l'editor dei tour ha dalla sua nascita. **Non è una scelta di Carmine**: se preferisce la strada B, si cambia una regola
sola.

## 1. Che cosa serve

Le `Tabs` di Atmosphere tengono tutte le schede su una riga alta 40 px e larga quanto le parole. Su un telefono la riga esce dallo
schermo e con lei scorre di lato tutto il documento. Misurato su `main` (`9de837c9`), con le schede di chi può tutto:

| Pagina | a 320 px | a 375 px | Dopo |
|---|---|---|---|
| `/staff/events/{id}`, evento finito con slot e roster | **511 px** | **456 px** | 0 |
| Una pagina del sito con il blocco Tabs, un'etichetta lunga | **411 px** | **356 px** | 0 |
| `/staff/tours/{id}`, sei passi | 0 | 0 | 0 |
| `/staff/events/stands`, due schede | 0 | 0 | 0 |

Le misure di prima hanno dieci schede sulla pagina dell'evento. Con «Gates» (fase 8.4, unita nel frattempo) sono undici, e il
documento resta fermo: la prova le conta.

L'editor dei tour non ha il difetto perché manda le schede a capo con tre classi sue. Il training non usa `Tabs`. Le altre pagine
che le usano (gli eventi e i tour pubblici, l'anteprima di un tour, i campi tradotti dei form) prendono la stessa regola.

## 2. Le strade

- **A. A capo.** *(scelta)* Si vedono tutte, anche quella aperta, e non serve codice. Costa altezza: la pagina di un evento con
  dieci schede ne ha tre righe a 375 px.
- **B. Una riga che scorre da sola.** Tiene una riga, ma le schede fuori dallo schermo non si vedono, e portare in vista quella
  aperta chiede del codice a ogni apertura.
- **C. Un menu a tendina sul telefono.** Un secondo modo di fare la stessa cosa, con un componente da aggiungere.

## 3. Com'è fatta

- **Una regola in `web/src/styles/index.css`**, su `[role='tablist']`: ogni striscia di schede dell'applicazione è di Atmosphere,
  quindi nessuna schermata la ripete. È fuori dai livelli di Tailwind e vince senza `!important`, come quella del `Select`.
- **Un'etichetta più larga della striscia va a capo dentro la sua scheda**: nel blocco Tabs la scrive chi compone la pagina.
- **Dove le schede stanno su una riga non cambia niente**: la striscia resta alta 40 px.
- **La tastiera** è quella di Radix: le frecce passano da una riga all'altra nell'ordine delle schede.
- **Le tre classi dell'editor dei tour** (`tourEditor.tsx`) ora sono un doppione innocuo. Restano, perché una modifica del nucleo
  non si mescola con quella di un modulo (`CLAUDE.md` §0, regola 6): le toglie la PR del modulo, in coda a questa.
- **Un difetto del modulo, non delle schede:** a 320 px il passo «Route» dell'editor dei tour esce di altri 6 px, per il pulsante
  «Previous step: Name, dates and pictures» che non va a capo. È codice di FlightOps e si corregge nella PR in coda a questa.
- La prova è `web/e2e/tabs-phone.spec.ts`: a 320 e 375 px, con il dito e con la tastiera.

## Da portare nel piano

- **§8.3** (i componenti): nessun componente nuovo; le `Tabs` di Atmosphere vanno a capo, con una regola sola del nucleo.
