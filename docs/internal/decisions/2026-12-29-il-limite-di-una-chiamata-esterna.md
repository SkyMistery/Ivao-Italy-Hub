# Il limite di una chiamata a un servizio esterno, corpo compreso

**Data:** 29 dicembre 2026 — difetto trovato scrivendo la fase 8.2b (#598), PR del nucleo `fix/outbound-body-timeout`
**Stato:** **decisa** da Carmine: «60 s per tutti», in chat a questa sessione e il 29 dicembre 2026 in chat al master, fra tre strade
(§3). Cambia una scelta scritta il 21 ottobre 2026 (nota `2026-10-21-il-client-ivao-non-lancia` §3.2, #325 punto 1): «nessun client ha
un tempo suo».
**Regola applicata:** `CLAUDE.md` §5, caso **(b)**: il meccanismo è quello di prima, il gestore di resilienza standard; gli si aggiunge
il pezzo che non copriva.

## 1. Che cosa non andava

Il totale di 30 secondi del gestore di resilienza finisce **quando arrivano le intestazioni**. Il corpo lo legge `HttpClient` dopo, e il
suo tempo il gestore lo mette a infinito. Un servizio che manda le intestazioni e poi si blocca a metà del corpo era quindi aspettato
**per sempre**: da una richiesta, finché chi chiama non se ne va; da un job, che è uno alla volta, finché il processo vive.

**Riprodotto** su `main` (`313d437b`) con un corpo che si blocca, con le registrazioni vere dell'hub: confini dei FIR, NOAA, VATSIM, token
di IVAO, API di IVAO, traduttore, **sei client su sei** ancora in attesa dopo 4 secondi con il totale del gestore accorciato a mezzo
secondo. Lo stesso con un socket vero, su VATSIM. Non è mai stato visto in produzione: è un difetto trovato leggendo.

La misura del 21 ottobre resta vera (le righe scritte **prima** del gestore si perdono); la conclusione «il limite è il totale del
gestore» valeva solo fino alle intestazioni.

## 2. La forma

- **`OutboundClient.AddOutboundResilience`** (`Core/Services/`): il gestore standard e, **dopo**, `OutboundClient.Limit`, **60 secondi**
  sulla chiamata intera, tentativi e corpo compresi. È l'unico modo in cui un client del nucleo prende il gestore; chi ha opzioni sue
  (l'API di IVAO, il traduttore) le passa lì.
- **Sette client, un limite**: anche i parcheggi (`AuroraStandSource`), che dalla 8.2b avevano 30 secondi propri. La riga da due minuti
  dei confini dei FIR, che era morta, è tolta.
- Il totale del gestore resta 30 secondi: un servizio che **non risponde** costa quanto prima. Al corpo ne restano almeno 30; la risposta
  più grande, gli aeroporti del mondo, pesa circa 14 MB, e una da 12 MB è stata misurata in cinque secondi (`IvaoApiClient`).
- Un corpo tagliato è «nessuna risposta» come le altre cadute, senza codice nuovo nei client: è una `TaskCanceledException` che non è di
  chi chiama. **Non si riprova**: per il gestore la chiamata era riuscita.
- **Le prove** (`OutboundLimitTests`): i client si leggono dalle registrazioni, quindi uno nuovo entra da solo; ognuno con un corpo che si
  blocca, uno anche su un socket vero; ognuno con i 60 secondi e il totale di 30; e nessun file di `src/` registra un client senza
  `AddOutboundResilience`. La prova che chiedeva il tempo infinito (`OutboundFailureTests`) è sostituita da quella dei 60 secondi.

## 3. Alternative scartate

- **30 secondi per tutti**: se IVAO risponde al terzo tentativo, a 25 secondi, ne restano 5 per scaricare, e una risposta buona può
  essere tagliata.
- **60 secondi, e i parcheggi a 30** perché c'è una persona che aspetta: un'eccezione in più da ricordare.
- **Leggere il corpo dentro il gestore**, così che il suo tempo valga anche per quello e un corpo tagliato si riprovi: il tempo di un
  tentativo (10 secondi, 20 per IVAO) diventerebbe il limite di un corpo da 14 MB, e a ogni taglio lo si riscaricherebbe.

## 4. Che cosa non cambia

- **L'attesa del blocco al primo avvio** (`FirstReferenceSync.DefaultLockWait`, 65 secondi) resta calcolata sul totale del gestore. Con
  IVAO muto non cambia niente. Con IVAO che si blocca a metà del corpo, chi scarica può arrivare a 60 secondi per chiamata, due chiamate,
  oltre i 90 che Passenger dà a un avvio: prima erano infiniti, quindi è lo stesso esito di prima (avvio fermato, tabella vuota, l'avvio
  dopo riprova). Allungare l'attesa la porterebbe oltre i 90 secondi per una risposta di pochi KB.
- **Gli accessi** (IVAO e Discord) usano il canale di ASP.NET Core, che ha già un tempo suo di un minuto: letto, non provato.

## Da portare nel piano

- §10 (riga dell'API IVAO) e changelog 1.42, dove dicono «nessun client ha un tempo suo, vale il totale del gestore standard, 30
  secondi»: il totale di 30 secondi vale fino alle intestazioni; la chiamata intera, corpo compreso, ha 60 secondi per ogni client del
  nucleo (`OutboundClient.Limit`), dalla 0.30.0.
- §16: un client verso un servizio esterno si registra con `AddOutboundResilience`, mai con `AddStandardResilienceHandler` né con un
  tempo suo. Se il master lo ritiene utile, una riga nella tabella di `CLAUDE.md` §2.
- Design della fase 8 (`15-design-fase-8.md`), se nomina i 30 secondi dei parcheggi: sono 60.
- Changelog: 0.30.0, una chiamata esterna che si blocca a metà del corpo finisce.
