# La catena dei ban: due dati nello stesso istante ne fanno uno

**Data:** 26 dicembre 2026, issue #434 (punto 4 della revisione #327). La correzione è di `dalberone` (PR #534, 18 novembre 2026); la
chiude una sessione del maintainer su un ramo che parte dal suo.
**Stato:** **decisa** da Carmine il 18 novembre 2026, «Sì, con una nota breve», data in chat al master e pubblicata sulla issue
([la sua risposta][a434]). La proposta è di `dalberone` ([sulla issue][q434]).
**Classificazione** (`CLAUDE.md` §5): **(b)**. Il 409 lo dà il nucleo com'è (`WriteConflicts`, nota
`2026-11-14-un-altra-scrittura-ha-preso-la-chiave`, #494); nuova è solo la chiave, che sta nel modulo Training.

[q434]: https://github.com/SkyMistery/Ivao-Italy-Hub/issues/434#issuecomment-6926607114
[a434]: https://github.com/SkyMistery/Ivao-Italy-Hub/issues/434#issuecomment-6989961850

## 1. Che cosa serve

Due staff che bannano lo stesso membro nello stesso istante leggono tutti e due «nessun ban in vigore»: i ban salvati erano due, con due
mail. Serve una chiave unica che il secondo salvataggio incontri. Non può dire «un solo ban in vigore»: quello dipende dall'orologio, e
un indice non lo legge.

## 2. Che cosa si è deciso

- **La catena**: ogni ban nuovo scrive in `trn_bans.follows_ban_id` il ban più recente del membro che chi lo dà ha visto, `0` per
  nessuno. La chiave unica è `(vid, follows_ban_id)`: due ban dati insieme seguono lo stesso, il secondo incontra la chiave del primo e
  risponde **409**. Resta un ban, con una mail.
- **«Il più recente» è per `id`**, l'ordine in cui le righe sono state scritte, e non per `created_at`: una data cambiata a mano farebbe
  seguire a due ban nuovi lo stesso ban, cioè un 409 senza corsa. Il codice (`TrainingBans.Newest`) e la migrazione usano lo stesso
  ordine.
- **La migrazione `AddBanChain` è additiva e riempie i ban già scritti**: ognuno segue quello prima dello stesso membro. Dentro un
  membro i predecessori sono tutti diversi, quindi i dati di oggi non possono violare l'indice.
- **Sulla catena non si scrive altro**: quando un ban finisce o si toglie, `follows_ban_id` resta com'è.

## 3. Che cosa comporta

⚠️ **Tornare al pacchetto precedente dopo `AddBanChain`**: il codice vecchio non conosce la colonna e scrive il predefinito, `0`. Un
membro che ha già un primo ban `(vid, 0)` non si potrebbe più bannare: 409, finché non si rimette il pacchetto nuovo. Un rilascio in due
passi per evitarlo non vale la pena; si scrive nella consegna.

## 4. Le strade scartate

- **Un lock nel `BeforeSave`**: gira fuori dalla transazione del salvataggio, e due lock di intervallo su `trn_bans(vid)` sono
  compatibili fra loro, quindi i due inserimenti si bloccano a vicenda.
- **Un pezzo nuovo del nucleo** (la (A) della issue): l'ha già fatto la #494.

## Da portare nel piano

- **§9, il catalogo, la voce Training**: due ban dello stesso membro dati nello stesso istante ne fanno uno, con una mail; il secondo
  risponde 409 (la catena `follows_ban_id`, unica con `vid`).
- **Il design M3**, `07-design-m3.md` §1.5-bis, è già aggiornato in questa PR.
- **La consegna** del primo pacchetto con `AddBanChain`: la riga del §3 sul ritorno al pacchetto precedente.
