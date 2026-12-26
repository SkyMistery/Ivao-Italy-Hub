# Il FIR di un aeroporto nella rubrica del nucleo

**Data:** 26 dicembre 2026 — design della fase 8 (`15-design-fase-8.md` §4 e §8)
**Stato:** **decisa**, approvata da Carmine con il design il 26 dicembre 2026, in chat alla sessione del design («Approvo tutto»). Nessun
codice.
**Regola applicata:** `CLAUDE.md` §5, caso **(b)**: si estende `IAirportDirectory`. PR del nucleo a sé (fase 8.2a).

## 1. Che cosa serve

I capi dei FIR assegnano i gate **solo sugli scali del loro FIR** (Carmine, 26 dicembre 2026: «ED e staff dei FIR»). L'unico handler lo sa
già fare su una riga `IHasFir`, quindi un parcheggio e un'assegnazione devono dire il FIR del loro aeroporto.

`IAirportDirectory` non lo dice. Il nucleo però lo tiene: `IvaoAirport.CenterId`, scritto dalla sincronizzazione, da cui
`IAtcPositionDirectory` prende il FIR di una postazione d'aeroporto.

## 2. La forma

`AirportDto` guadagna **`Fir`**, facoltativo e per ultimo, letto da `CenterId` in `SearchAsync` e `FindAsync`. Vuoto quando la rete non lo
dice: una riga senza FIR la scrive solo chi non è limitato per FIR, com'è oggi. Nessuna migrazione, nessuna chiamata in più.

⚠️ `GET /api/reference/airports` risponde lo stesso record, quindi `schema.d.ts` si rigenera. Il dato è pubblico.

⚠️ Da provare nella fase: che ogni scalo italiano dell'istantanea abbia un centro, e che sia lo stesso FIR della sua torre.

## 3. Alternative scartate

- **Prendere il FIR dalle postazioni ATC dell'aeroporto**: uno scalo senza postazioni non l'avrebbe.
- **`IFirLocator` con le coordinate**: i confini sono di un'altra fonte, e due risposte diverse alla stessa domanda sono un difetto in
  attesa.
- **Farlo scrivere allo staff**: è un permesso, e un permesso non si basa su un campo che chi lo usa può cambiare.

## Da portare nel piano

- **§16**, le rubriche del nucleo: `IAirportDirectory` dice il FIR di un aeroporto, a PR unita.
