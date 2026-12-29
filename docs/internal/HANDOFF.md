# HANDOFF — stato di M0

> Documento **interno** (italiano). Si aggiorna alla fine di ogni fase (piano di implementazione §A.6).
> Fonte di verità: `00-piano-di-progettazione.md`; perimetro e firme: `01-design-m0.md`; ordine: `02-piano-implementazione-m0.md`.

> **Un secondo sviluppatore** (nota `2026-09-24-un-secondo-sviluppatore`, piano 1.06): **M3 Training lo scrive `dalberone`**
> con il suo Claude Code, dal design, su branch del repository; il suo punto d'ingresso è **`HANDOFF-M3.md`**, che scrive
> lui. **Su `main` unisce solo Carmine**, dopo la revisione del suo Claude (`CLAUDE.md` §0, procedura in `CLAUDE.local.md`).
> `CLAUDE.md` è ora **pubblico e in inglese**; `CONTRIBUTING.md` raccoglie le trappole; il check `core-guard` ferma su una PR
> del collaboratore i file del maintainer e chiede una nota per ogni file del nucleo. **Il piano e questo file li scrive solo
> il revisore**, anche per M3, dopo il merge. **25 set**: i due ruleset sono attivi (nota, §7); le sessioni Claude di Carmine
> hanno un `deny` su merge e push su `main`, e `.claude/settings.json` committato lo dà a ogni sessione; il passo
> `backbone-ran.sh` di `build-test` verifica che i test di architettura siano stati **eseguiti**, non solo verdi.
> **Prova con `dalberone` fatta il 25 set** (nota §9): push su `main`, PR #114 su `CLAUDE.md` e tag `v0.0.0-test` tutti
> rifiutati; il bypass admin del ruleset deve essere «Always» e ogni merge di Carmine passa dalla casella «bypass rules».
> La event policy delle Actions che consente `pull_request_target` a `core-guard.yml` (obbligatoria dal 2 nov 2026) **esiste dal
> 25 set** (nota §9, id 5617). **M3 è partito**: il design è deciso (#121), A0 (#125), A1 (#128, il primo codice del nucleo), A2 (#129)
> e A3 (#131) sono unite il 25 set, e il piano le riporta dalla 1.13 e dalla 1.14. Gli esaminatori sono HQ, TC, TAC e i TA, mai i
> trainer (nota `2026-09-26-gli-esaminatori`). **Le fasi vanno in coda** (nota `2026-09-25-le-fasi-in-coda`, piano 1.11): il
> collaboratore non aspetta il merge, e il revisore pubblica da solo i rilievi; le decisioni e il merge restano di Carmine.

> **La sessione master** (nota `2026-09-26-la-sessione-master`, piano 1.16). Una sola sessione di Carmine, nella cartella
> principale che resta su `main`: rivede le PR, ne tiene l'ordine e **le unisce sul via di Carmine**, una per numero («unisci
> #N»). Porta le note nel piano ed è **l'unica che scrive questo file**. Le altre sessioni di Carmine lavorano ognuna nel suo
> worktree, si fermano a CI verde, avvisano il master e non toccano versione e changelog del piano né `HANDOFF.md`.
> Il blocco tecnico:
> - `gh pr merge` sulla macchina di Carmine chiede conferma nella cartella principale e rifiuta altrove (un hook, non più un
>   `deny`);
> - push su `main`, `--force` e tag restano rifiutati ovunque.
>
> Sul branch del collaboratore il master non spinge: glielo chiede sulla PR.
>
> **Dal 30 set 2026** (nota `2026-09-30-la-coda-senza-bozze`, piano 1.27, decisa da Carmine in chat): **il giro del master parte da
> solo**, a intervalli, e avvisa Carmine solo per una sua decisione o una PR pronta da unire; **le fasi in coda si aprono pronte**, con
> `(after #N)`, e unita la #N il passo della coda lo fa il master (solo la fase, nessun conflitto, CI verde), chiedendo di fondere
> `main` solo se serve. Il merge resta di Carmine, una PR alla volta, per numero.

**Ultimo aggiornamento:** 29 dicembre 2026 — piano **1.69**: **i parcheggi degli aeroporti, dal sector file allo staff eventi; una chiamata esterna finisce sempre**. Unite il 28 e il 29 dicembre la #597 (la 0.30.0), la #598 (**8.2b**, `IStandSource` nel nucleo), la #599 (i 60 secondi), la #600 (**8.3**, `/staff/events/stands`, l'area `EventGates`, migrazione `AddStands`) e la #601 (tre test che dipendevano dall'ordine delle classi), dopo la #596 (il piano 1.68). **La prossima è la 8.4** (assegnazioni, chiusure, conflitti; che cosa deve sapere è in `HANDOFF-M4.md`, «Che cosa ha lasciato la 8.3»). ⚠️ Un client verso un servizio esterno si registra con `AddOutboundResilience` (piano §16 punto 19): 60 secondi in tutto, corpo compreso. ⚠️ Nessun test chiama la fonte vera dei parcheggi, e nessuna riga del sector file sta nel repository. ⚠️ **La prossima consegna porta anche `config/division.json`** (`standData` e i grant di `EventGates`), e poi si prova «Aggiorna dal sector» sulla prova. Da fare a parte, nel nucleo: sul telefono la barra laterale del back office e i numeri di pagina delle liste. `main` alla **0.30.0**, la prova alla **0.29.0**. Nessun'altra PR aperta. Prima, piano **1.68** (27 dicembre 2026): **la 0.29.0 sulla prova, con il nuovo elenco degli eventi e il FIR di un aeroporto**. Unite il 26 dicembre la #594 (**8.1**, `/events`) e la #595 (**8.2a**, `IAirportDirectory` dice il FIR), dopo la #593 (il piano 1.67). **La 0.29.0 è sulla prova dal 27 dicembre**, 112 file contro la 0.28.3, runtime invariato, con la migrazione `AddBanChain`: ⚠️ tornare alla 0.28.3 fa rispondere 409 a chi banna un membro già bannato una volta. **La prossima è la 8.2b** (la lettura dei parcheggi, nel nucleo), dopo che Carmine ha scritto all'AOD della licenza del sector file; poi la **8.3**. ⚠️ Per la 8.3: la rete non dice il FIR di 128 aeroporti italiani su 221; fra quelli con i parcheggi solo di LINL, dove assegna solo l'ED. La release con la CI nuova è provata (24 minuti). Non verificati: l'elenco nuovo sulla prova con eventi veri (non ce n'è nessuno pubblico in arrivo), le pagine da loggato, il guadagno della 0.28.3 sui risvegli. `main` e la prova alla **0.29.0**. Nessun'altra PR aperta. Prima, piano **1.67** (26 dicembre 2026): **la fase 8 passa alle sessioni di Carmine, con il suo design approvato; due ban insieme ne danno uno**. Unite il 26 dicembre la #589 (il design), la #591 (la 0.29.0), la #590 e la #592, dopo la #588 (il piano 1.66). **Il lavoro di `dalberone` è fermo dal 18 novembre**: Carmine ha deciso che le sue due PR ferme e la fase 8 le scrivono le sue sessioni («Sì, tutto»); se torna, può riprendere dal codice della fase 8. **Il design della fase 8 è `15-design-fase-8.md`**, con quattro note del 26 dicembre: il Gate Manager nell'hub e il nuovo `/events`, in otto PR. **Cominciate la 8.1** (l'elenco) **e la 8.2a** (il FIR di un aeroporto, nel nucleo); la 8.2b aspetta che Carmine scriva all'AOD della licenza del sector file; la 8.3 aspetta la 8.2a e la 8.2b. **Le issue #434 e #444 sono chiuse** (#590, #592). ⚠️ **La prossima consegna porta una migrazione**, `AddBanChain`: tornare al pacchetto precedente farebbe rispondere 409 a chi banna un membro già bannato una volta. La CI senza browser per i documenti è provata (12–15 minuti). Non verificati: la release con la CI nuova, i form degli eventi in sola lettura in un browser. `main` alla **0.29.0**, la prova alla **0.28.3**. Nessun'altra PR aperta. Prima, piano **1.66** (25 dicembre 2026): **la CI in parallelo, e i documenti senza browser**. Unita il 25 dicembre la #587, dopo la #586 (il piano 1.65; nota `2026-12-25-la-ci-in-parallelo`, decisa da Carmine). Il giro sull'API vera è un lavoro a parte, in due parti insieme: `build-test` dura 22 minuti invece di circa un'ora. Una PR di soli `docs/internal/` non apre il browser; `main` e i tag eseguono sempre tutto (piano §11.2). ⚠️ Un test del giro non conta su quello che ne ha lasciato un altro: le due parti hanno database diversi. Non verificata la release con la CI nuova. Nessun codice dell'hub, nessuna migrazione. `main` e la prova alla **0.28.3**. **La prossima resta la fase 8** di `dalberone`; aperte, ferme, la #534 e la #535. Prima, piano **1.65** (25 dicembre 2026): **la 0.28.3 sulla prova, e la copertura ATC senza etichette**. Unita il 24 dicembre la #585 (il numero), dopo la #584 (il piano 1.64). **La 0.28.3 è sulla prova dal 25 dicembre**, 13 file contro la 0.28.2, runtime invariato: porta la #583, il delegato di un endpoint compilato alla sua prima chiamata. Il guadagno sui risvegli è ancora da leggere in `starts.txt` (`first answer at` meno `ready in`, prima e dopo il 25 dicembre). **La #518 è chiusa senza codice** (nota `2026-12-24-le-etichette-della-copertura-atc`, decisa da Carmine): `events.atcCoverage` non prende etichette, come i blocchi dei tour. ⚠️ Trovato sulla prova: `/training` non dice il suo nome nel titolo della scheda, ancora senza issue. Non verificati: le pagine da loggato, «Menu» su telefoni veri, Safari e Firefox. Nessuna migrazione. `main` e la prova alla **0.28.3**. **La prossima è la fase 8** di `dalberone`; aperte, ferme, la #534 e la #535. Prima, piano **1.64** (22 dicembre 2026): **la prima richiesta di un processo prepara un endpoint, non tutti**. Unita il 22 dicembre la #583, dopo la #582 (il piano 1.63). **La #401 è chiusa** (nota `2026-12-22-i-delegati-degli-endpoint-alla-prima-chiamata`, decisa da Carmine: solo il taglio A): ASP.NET compilava il delegato di tutti gli endpoint dentro la prima richiesta di un processo; ora ognuno si compila alla sua prima chiamata (`DeferredEndpoints`, nel nucleo). Sul banco la prima risposta scende da 1,63 a 1,18 s; sul server la stima è 1–1,5 s a risveglio, da leggere in `starts.txt` dopo una consegna (`first answer at` meno `ready in`). ⚠️ **Un endpoint si scrive come prima** (`MapGet`, `MapPost`, `MapPut`, `MapDelete`), ma sotto `IvaoHub` sono le estensioni del nucleo: un verbo che lì non c'è (`MapPatch`, `MapMethods`) si aggiunge a `DeferredEndpoints`, e `DeferredEndpointsTests` nomina l'endpoint che sfugge o che ASP.NET rifiuta. Nessuna migrazione. `main` alla **0.28.2** nel numero, con la #583 sopra (la prossima consegna è la 0.28.3); la prova alla **0.28.2**. **La prossima è la fase 8** di `dalberone`; aperte, ferme, la #534 e la #535. Prima, piano **1.63** (22 dicembre 2026): **la 0.28.2 sulla prova, e i test con l'orologio spostato che fermano i job del loro host**. Unite il 22 dicembre la #580 (il numero) e la #581 (solo test), dopo la #579 (il piano 1.62). **La 0.28.2 è sulla prova dal 22 dicembre**, 109 file contro la 0.28.1, runtime invariato: porta il «Menu» della barra del sito (#578). La release è caduta al primo tentativo su un test instabile ed è uscita verde rilanciandola sullo stesso tag, con il sì di Carmine. ⚠️ **I job di un host di test leggono `IClock`, ma Quartz li lancia con l'orologio vero**: una classe che sposta l'orologio del suo host lo prende da `MovableClock.In`, che mette in pausa tutti i job; un job partito con l'orologio avanti scriveva in `hub_jobs_log` una partenza nel futuro, nel database di tutte le classi (#581). Non verificati: le pagine da loggato, «Menu» su telefoni veri, Safari e Firefox. Nessuna migrazione. `main` e la prova alla **0.28.2**. **La prossima è la fase 8** di `dalberone`; aperte, ferme, la #534 e la #535. Prima, piano **1.62** (19 dicembre 2026): **la barra del sito che si chiude in «Menu» dove la riga non ci sta, e il test di `events-after` che ferma il suo job**. Unite il 19 dicembre la #577 e la #578, dopo la #575 (il piano 1.61). **La #381 è chiusa** (#578, nota `2026-10-24-il-menu-del-sito-sul-telefono`, la strada A decisa da Carmine il 31 ottobre): dove la riga della barra non ci sta, la barra diventa il marchio e un pulsante «Menu» con il `DropdownMenu` di Atmosphere, con le voci e gli strumenti della barra; il passaggio è misurato con un `ResizeObserver` (`useFoldsWhenTheRowDoesNotFit` in `Chrome.tsx`), non a una larghezza fissa; nessun componente nuovo; la scelta della lingua in `shared/ui/localeChoice.ts`, per la barra e il menu. La issue l'ha presa il 19 dicembre la sessione di Carmine, perché il ramo di `gabbosonc31` era fermo con la sola nota dal 24 ottobre. ⚠️ **`toggleTheme(theme?)` di Atmosphere prende ogni argomento come il tema**: mai `onSelect={toggleTheme}`, sempre `() => toggleTheme()` (trovato a schermo, sull'hub vero). Non verificati: telefoni veri, touch, Safari e Firefox. **La #576 è chiusa** (#577): `EventsAfterTests` ora mette in pausa il suo job, come le altre classi. ⚠️ **Il Quartz dell'host di test fa girare i job sul loro cron con l'orologio vero**: una classe di test che fa girare un job lo mette in pausa in `InitializeAsync`, o al minuto del cron il job vero le cambia i dati sotto. Nessuna migrazione. `main` alla **0.28.1** nel numero, con la #578 sopra (una consegna è la PATCH 0.28.2, quando Carmine la chiede); la 0.28.1 sulla prova. **La prossima è la fase 8** di `dalberone`; aperte, ferme, la #534 e la #535 (ricordate il 19 dicembre). Prima, piano **1.61** (12 dicembre 2026): **la 0.28.1 sulla prova, con la libreria di crittografia corretta**. Unita la #574, dopo la #573 (il piano 1.60). La release della 0.28.0 non è uscita: il 10 dicembre l'avviso GHSA-jhxf-6qff-p2jg ha fatto rifiutare `Microsoft.Bcl.Cryptography` 10.0.2 (da OpenIdConnect, attraverso IdentityModel 8.19.2) a `dotnet publish` e poi al restore di ogni CI. La 0.28.1 la fissa alla 10.0.16 in `Directory.Packages.props`, con il riferimento in `IvaoHub.Core.csproj`, e porta il runtime dalla 10.0.15 alla 10.0.16: **consegnata intera** sulla prova il 12 dicembre. Il tag `v0.28.0` resta senza release; le note di rilascio della 0.28.0 valgono per la 0.28.1. ⚠️ **Un avviso di sicurezza su un pacchetto transitivo ferma la CI di tutti**, non solo la release: si corregge fissando il pacchetto, come Pkcs, con una PATCH. Nessuna migrazione. **La prossima è la fase 8** di `dalberone` (il Gate Manager nell'hub e l'elenco degli eventi, design prima); aperte, ferme, la #534 e la #535. `main` alla **0.28.1**, la 0.28.1 sulla prova. Prima, piano **1.60** (8 dicembre 2026): **la fase 7 chiusa: scrivere nella pagina, la traduzione su richiesta e le fasce ai lati**. Unite dal 2 all'8 dicembre nove PR (#564–#572), dopo la #563 (il piano 1.59). **Fase 7 a otto PR su otto, chiusa** (la 7.3 divisa in due, il server e il tasto): la 7.1a (#565, il convertitore Markdown ↔ ProseMirror, `readMarkdown` e `writeMarkdown` in `shared/ui/markdownTree.ts`, `proseAddress` giudice unico degli indirizzi in `markdownSyntax.ts`, un link vuoto che se ne va), la 7.1b (#569, `Written`, `Picking.Writer`, `PageWriter` in un pezzo a parte caricato da `BodyEditor`, `FormattingBar` in `shared/forms/`), la 7.2 (#570, le righe brevi di sette blocchi e il modo `plain`, un paragrafo senza a capo, [deciso da Carmine](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/570#issuecomment-7480465285)), la 7.3a (#567, `Core/Translation/`, `POST /api/translate`, `Content.Translate` nella matrice accanto a `Content.Edit`, `/api/me → translation`, `TranslatorOptions.IsConfigured` letto con `IOptionsMonitor`), la 7.3b (#568, «Traduci da …» in `LocaleFields` con `TranslationOffer` alla radice e il viaggio `prose/travel.ts`; su un campo già scritto chiede conferma, «Copia da …» no, [deciso da Carmine](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/568#issuecomment-7380564123)), la 7.4 (#571, «Traduci quello che manca», una richiesta per coppia di lingue e per formato, `RowStep` al posto di `ImportRun` in `ContentEditor`), la 7.5a (#564, `region`, `BlockDocumentWalker.Regions`, cinque rifiuti, fasce solo sulle pagine) e la 7.5b (#572, sempre tre colonne, il `main` di `Chrome.tsx` più largo solo per una pagina con fasce, le schede di eventi e tour in container query, `region` nell'import per Claude). Nessuna nota nuova, nessuna migrazione. `main` alla **0.28.0** (#566, aperta dal master il 2 dicembre), non consegnata; **sulla prova la 0.27.0**, dal 28 novembre. ⚠️ Con la 0.28.0 i file «Scarica per Claude» presi prima vanno riscaricati, la traduzione c'è solo con la sezione `Translator` nei segreti, e la guida «Come si fa una pagina» della prova la aggiorna il WD. Non verificato: il servizio vero di Microsoft (nessuna prova chiama Azure). **Ora**: la consegna della 0.28.0 sulla prova (Carmine); le PR #534 e #535 di `dalberone`, ferme dal 26 novembre; e #518, #434, #320, #401. Prima, piano **1.59** (29 novembre 2026): **il design della fase 7: scrivere nel blocco, la traduzione e le fasce ai lati**. Unite il 28 novembre due PR, dopo la #560 (il piano 1.58). **Fase 7**: il design `14-design-fase-7.md` (#562, unito il 28 nov 2026; le undici risposte raccomandate di Carmine, «Tutte come consigli», [il commento](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/562#issuecomment-7245354426)), **sette PR nell'ordine del suo §8**: 7.1a il convertitore Markdown ↔ ProseMirror con il lettore dell'hub, 7.1b scrivere nel blocco (`Written`, `Picking.Writer`, `FormattingBar`), 7.2 le righe brevi degli altri blocchi, 7.3 la traduzione di un campo (Azure AI Translator solo dal server, facoltativa, `POST /api/translate`, `Content.Translate` permesso di dipartimento chiesto con `HasAny`), 7.4 «Traduci quello che manca», 7.5a e 7.5b le fasce ai lati (sezioni del primo livello con `region`, soli blocchi di dati, solo sulle pagine, da 1600 px); il colore delle parole già fatto (#474). Nessuna PR tocca `Directory.Build.props`, nessuna migrazione. **Parole**: il blocco `tabs` è «Linguette» in italiano (#561, la #559 chiusa). `main` alla **0.27.0**, **sulla prova dal 28 novembre 2026**. **Ora**: la **7.1a**, e in parallelo la **7.5a**; le PR #534 e #535 di `dalberone`; e #518, #434, #320, #401. Prima, piano **1.58** (26 novembre 2026): **la fase 4 chiusa, l'indirizzo che nasce dal titolo, la mappa del sito e la guida**. Unite dal 23 al 26 novembre sei PR (#553–#558), dopo la #552 (il piano 1.57). **Fase 4 a cinque PR su cinque, chiusa**: la 4.3 (#554, lo slug che nasce dal titolo e dopo lo cambia solo chi ha `Content.Approve`, anche in bozza e per news e documenti, `SlugNotTheirsAsync`; per chi non approva il campo `slug` è `hidden` e `slugFrom` lo propone, tagliato da `slugMaxLength`; «Usa `x-2`», il titolo in «Nuova da un template» e il campo che `cannotProposeASlug` apre, decisi da Carmine), la 4.4 (#555, il blocco `siteMap` sempre live e senza `SharedFor`, `SiteContents.ReadAsync` anche per `GET /api/content/addresses`, `VisibilityScopeRules.Reads`, il seme `/site-map` con la voce nel piè di pagina; `/contact` pubblica, la voce, la pagina sotto l'antenata più vicina che si vede e niente `SharedFor`, decisi da Carmine) e la 4.5 (#558, `content.guidePage` accanto a `content.stylePage`, il `PUT` che salva le impostazioni intere, il seme `/how-to-make-a-page` dello staff scelto come guida, il link «Come si fa una pagina» nel form di ogni riga). **Tour**: le righe del tipo di prima si vedono nel loro passo e si eliminano, e la rimozione di una leg passa su un `Open` o un `Container` (#556, la #549 chiusa, «A, eliminare» di Carmine). **Nucleo**: `HubDates.Interval`, l'unico posto del server che scrive un intervallo, e la mail d'iscrizione a un evento che scrive la data della fine di un turno dopo mezzanotte (#553, la #548 chiusa, una PR sola per scelta del master); la pubblicazione rifiutata dice perché, con `useRefusalNotice` (#557, la #539 chiusa). `main` alla **0.27.0**, non consegnata, nessuna migrazione in più; **la 0.26.0 sulla prova** (piano, changelog 1.58, con le note di rilascio della 0.27.0 da aggiungere a quelle della 1.57). ⚠️ Con la 0.27.0 i file «Scarica per Claude» presi prima vanno riscaricati, e chi cambia le impostazioni dei contenuti ricarica la pagina prima di salvare. **Ora**: la issue #559 («Schede» due volte in italiano, `blocks.tabs` e `blocks.cardGrid`); le PR #534 e #535 di `dalberone`, ferme dal 18 novembre e 144 commit indietro con `main` — alla #534 manca la nota breve chiesta sulla [issue #434](https://github.com/SkyMistery/Ivao-Italy-Hub/issues/434#issuecomment-6989961850), alla #535 il test con permessi misti chiesto sulla [PR](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/535#issuecomment-6982063688) —; la consegna della 0.27.0 sulla prova; e #518, #434, #320, #401. Prima, piano **1.57** (22 novembre 2026): **la fase 4 comincia, il calendario libero e occupato e l'editor dei tour a passi**. Unite dal 18 al 22 novembre tredici PR. **Fase 4**: il design `13-design-struttura-del-sito.md` (#540, le sette risposte raccomandate di Carmine) e **due PR su cinque**, la 4.1 (#546, `IModule.SiteScreens`, le schermate del sito da `/api/me → registries.screens`, `SITE_SCREENS` tolto; `/training/request` non dichiarata e `/contact` `Public`, decise da Carmine) e la 4.2 (#550, l'albero del sito in `/staff/content`, «Nuova pagina qui», il selettore del genitore uno solo; `DataList` con `paged={false}`, `ChoiceOption.disabled` e `level`; l'albero predefinito solo senza un dipartimento nell'indirizzo, deciso da Carmine). **Il calendario libero e occupato**, il punto (c) della fase 5 (#536 la nota, #538 il codice: `cms_calendar_kinds.blocks` con la migrazione additiva `AddCalendarKindBlocks`, `GET /api/calendar/busy`, `CalendarBusy.BlockingAsync`, il campo con `calendar: true`, `parseMoment`; un tipo ritirato blocca ancora, deciso da Carmine): l'uso nelle date di Training ed Eventi è una fase dei moduli, di `dalberone`. **Tour**: l'editor in sei passi (#543) e l'anteprima della pagina (#544, `GET /api/flightops/tours/{id}/preview`, un endpoint del modulo deciso da Carmine); la nota del validatore sul sito (#545, la #387 chiusa). **Nucleo**: un Video o un Embed che l'hub non incornicia ferma la pubblicazione, con `IBlockDescriptor.FramedAddress`, la seconda eccezione dichiarata, e `web/src/blocks/embedHosts.json` (#537, la #524 chiusa); il primo allineamento dei dati di riferimento sotto il blocco dell'inizializzazione, solo i centri (#541, la #325 chiusa); `intervalEnd` e `intervalText` accanto a `useMoment` e il trattino spaziato ovunque (#542, #547). `main` alla **0.27.0** (#551, non consegnata), una migrazione nuova; **la 0.26.0 sulla prova**, consegnata il 18 novembre (piano, changelog 1.57). ⚠️ Su un'installazione nuova aeroporti e posizioni arrivano con il primo giro del job `ref-data-sync`, non con l'avvio. **Ora**: il resto della fase 4 nell'ordine del design 13 §7 (4.3, poi 4.4 e 4.5); le PR #534 e #535 di `dalberone`; le issue #539, #548, #549, e #518, #434, #320, #401. Prima, piano **1.56** (16 novembre 2026): **la fase 3 chiusa, le foto che sono foto e il form che riapre quello che ha salvato**. Fase 3 a diciassette PR su diciassette, **chiusa**: 3.14 (#523, `ref_ivao_atc_positions.frequency` con la migrazione additiva `AddAtcPositionFrequency`, vuota fino al primo sincronismo della notte; `GET /api/atc/positions` in `Core/Ivao/`, dietro `Content.Edit`, un endpoint a mano in più nel conteggio del §16.6; `Suggestion.fills` e l'annotazione `atcPosition` nel form generato; la segnalazione per riga e «Riallinea»; `name` sulla riga, deciso da Carmine; ⚠️ l'impronta `rules` cambia). La #488, A+B decisa da Carmine: la pubblicazione rifiuta un file che non è un'immagine dove la pagina disegna una foto, `errors.content.mediaNotPicture` (#525), e il selettore di un campo foto offre solo immagini, `filter[picture]`, con `mediaAnyFile` solo sul file di un documento (#528). La #377, decisa da Carmine: il form dal vivo applica il resto quando manca solo un file da scegliere (#529). Il form generato riapre quello che ha salvato, `withUnwrittenBlanks`, solo i campi facoltativi (#530, la PR a parte decisa da Carmine). Nel nucleo `WriteConflicts.Deadlock` e il test d'architettura contro le copie (#527, la #519 chiusa). I blocchi di dati dei tour non prendono etichette (#526, la #521 chiusa). La #376 chiusa senza PR, come fatta dalla 3.15; il caso Video/Embed è la #524. `main` alla **0.26.0**, una migrazione nuova, la **0.16.0 sulla prova** (piano, changelog 1.56). **Ora**: la consegna della 0.26.0 sulla prova, dopo che Carmine avrà rinnovato il segreto OAuth di prova (IVAO risponde `invalid_client`); una issue per il plurale di `blocks.myTours.summary` («1 tour completati»); #518 (`dalberone`), #524, #434, #387, #325, #320, #401. Prima, piano **1.55** (15 novembre 2026): **domande e risposte, le etichette dei numeri e il primo giro dei job dopo la pagina**. Fase 3 a sedici PR su diciassette: 3.13 (#511, `accordion` con `title`, `numbered` e `initially`, e `allowMultiple` che resta; `label` sulle voci di `stats` e `networkStats`, della prima voce che chiede il numero; la richiesta dal vivo di un blocco di dati senza le parole, `questionOf`, scelta del master; il suggerimento anche sotto un interruttore; ⚠️ l'impronta `rules` cambia; le etichette dei blocchi dei moduli con la #518 per gli eventi, a `dalberone`, e la #521 per i tour, decise da Carmine). L'editor (#513): il blocco di una sezione `locked` arriva alle sue righe, anche a quella con una `key` libera, deciso da Carmine (la #460); un tasto fuori dai campi del form dal vivo applica l'ultima battuta, come il clic (la #461). Nel nucleo: `WriteConflicts` con due domande, `AnotherWriteWon` e `DuplicateKey`, e le sette copie tolte (#512, poi #514, #516 e #517 nei moduli; la #499 chiusa, la #519 aperta con il sì di Carmine per il deadlock ancora scritto due volte e un test d'architettura); il primo giro dei job non prima di 5 s, dopo 3 s senza richieste, non dopo 30 s, sul contatore unico `RequestsInFlight` (#515), e `flightops-flight-checks` che scrive la sua riga a ogni giro (#520, deciso da Carmine; la #399 chiusa). `main` alla **0.26.0**, nessuna migrazione nuova, la **0.16.0 sulla prova**: la consegna viene dopo la fase 3 (piano, changelog 1.55). **Ora**: la 3.14, l'ultima della fase 3; le correzioni del blocco immagine che aspettavano la 3.13 (#488, #376, #377); #518, #519, #521. Prima, piano **1.54** (14 novembre 2026): **la tabella, gli indirizzi che si possono seguire e le parole del browser**. Fase 3 a quindici PR su diciassette: 3.12 (#506, la tabella incollata, importata da un file, creata N × M e scritta in una griglia che lavora su una copia e scrive con «Applica», nel `Dialog` del nucleo con la misura `wide`; `rowStyle` e non `rows`, deciso da Carmine; il lettore dei fogli nel nucleo, `shared/files/sheet.ts`, anche per le tratte dei tour; ⚠️ l'impronta `rules` cambia). Il lotto 3 dei contenuti (#493 e #494, la #321 chiusa): un indirizzo in un contenuto è vuoto, un percorso, un'àncora o `http(s)`, `mailto:`, `tel:` (`SiteDestinations.IsFollowable`), il resto è rifiutato al salvataggio e alla pubblicazione, e anche nella voce del calendario; una pagina con figlie non si cancella (il gancio `BeforeDelete` del CRUD) e il selettore del genitore non offre più le bozze degli altri dipartimenti, decisi da Carmine; due scritture delle stesse righe sono un 409, non un 500. Le parole del browser: la mappa d'errori di zod del nucleo, `shared/forms/zodWords.ts` (#504, la #386, decisa da Carmine), e il campo suggerito chiuso che dice «Cerco…» (#501, la #384). La diagnostica con il tipo del blocco, `others_n` e `in flight N` (#505, la #402, decisa da Carmine). MapLibre solo dove si disegna una mappa, il file d'ingresso da 2114 a 1077 KB (#502, la #400). Tour: il lotto 10 del web (#491, la #334 punti 1, 2 e 4), il lotto 8 del server (#492, #495 e #496, la #328 punti 2–11; il sottotour si pulisce solo con il suo contenitore, deciso da Carmine), il blocco delle card che legge solo i nomi dei suoi stati (#503, la #498). Un CSV si legge come il testo scritto, senza numeri né date dedotti (#507 nel nucleo, deciso dal master; #508, un rilascio non ISO di una leg rifiutato sulla riga): **la #328 e la #334 sono chiuse**, con la #321 i lotti 3, 8 e 10 della revisione. Le vocali accentate dell'italiano in `locales/it/` (#509, la #374). Una lista generata vuota non nomina un dipartimento (#500, la #385, la frase generica scelta da Carmine); il riassunto delle validazioni degli eventi scrive il giorno nell'ordine della divisione (#497, la #442). `main` alla **0.26.0**, nessuna migrazione nuova, la **0.16.0 sulla prova**: la consegna viene dopo la fase 3 (piano, changelog 1.54). **Ora**: la 3.13 e la 3.14, in fila; il PDF scelto come foto (#488). Prima, piano **1.53** (14 novembre 2026): **la larghezza delle foto, la galleria e le pagine dei tour per i piloti**. Fase 3 a quattordici PR su diciassette: 3.10 (#485, `widthPercent` con la maniglia e il cursore, il tutto schermo nel `Dialog` del nucleo con la misura `screen`; il `width` vecchio passa alla prima scrittura, deciso da Carmine) e 3.11 (#487, la galleria in griglia, carosello e striscia, con `alt` e `caption` per foto e il tutto schermo con le frecce; ⚠️ l'impronta `rules` cambia con tutte e due). Fase 6, il primo codice: la pagina di un tour (#482, la testata nel modulo, deciso da Carmine) e l'elenco dei tour (#484). Nel nucleo: `RouteMap` disegna le leg senza aspettare la mappa di base (#486, deciso da Carmine); gli errori detti per quello che sono, con `Failed` e `RouteError`, e l'approvazione legata alla versione letta (#481, la #332 chiusa); il FIR di un permesso nel bootstrap e `holdsPermission` come il server (#483, la #319 chiusa); `ConfirmDialog` che legge l'ultima battuta (#489, di `dalberone`, la #428 chiusa). `main` alla **0.26.0**, nessuna migrazione nuova, la **0.16.0 sulla prova**: la consegna viene dopo la fase 3 (piano, changelog 1.53). **Ora**: la 3.12, la 3.13 e la 3.14, in fila; il PDF scelto come foto (#488); il punto 2 della #334. Prima, piano **1.52** (10 novembre 2026): **l'anteprima in una scheda e l'allineamento nella busta**. Fase 3 a dodici PR su diciassette: 3.7 (#476, la bozza salvata in una scheda nuova, nella cornice del sito pubblico) e 3.9 (#479, `align` nella busta, accanto a `column` e `span`, con `BlockRegistration.alignable` e un involucro solo del renderer; l'`align` vecchio dei pulsanti passa nella busta alla prima scrittura del pannello, deciso da Carmine; ⚠️ l'impronta `rules` cambia, i file per Claude si riscaricano). #477: il form dal vivo applica l'ultima battuta a un clic, in cattura sul documento, e non al blur. #478: la CI fissata a `ubuntu-24.04`, perché sulla 26.04 i test d'integrazione esauriscono gli `inotify`. `main` alla **0.25.0**, nessuna migrazione nuova, la **0.16.0 sulla prova**: la consegna viene dopo la fase 3 (piano, changelog 1.52). **Ora**: dalla 3.10 alla 3.14, in fila; #332; il punto 7 della #319. Prima, piano **1.51** (7 novembre 2026): **l'editor prende forma, e il membro collega il suo Discord**. Fase 3 a dieci PR su diciassette: 3.1 (#457), 3.2 (#471), 3.3 (#458), 3.4 (#462), 3.5 (#472), 3.6 (#474), 3.8 (#459), 3.15 (#473, con `SiteDestinations` e `RequiredMedia`), oltre a 3.0a e 3.0b. #464 porta il collegamento con Discord, con la migrazione additiva `AddDiscordLink`, mai provato con un'applicazione vera. #466, #468, #470: un `Select` riceve sempre un `value`; ⚠️ il dialogo di approvazione mostrava un genitore e pubblicava con `parentId: null`, e **nessuno ha guardato le approvazioni passate**. #438, #439 e #426 chiudono i rilievi di `dalberone` del lotto 10. `main` alla **0.24.0**, la **0.16.0 sulla prova**: Carmine ha scelto di finire la fase 3 prima della consegna, e alla consegna la migrazione parte da sola all'avvio, i file per Claude si riscaricano, certe pagine con un interattivo vanno ripubblicate (piano, changelog 1.51). **Ora**: la 3.7 e dalla 3.9 alla 3.14; #332; il punto 7 della #319. Prima, piano **1.50** (5 novembre 2026): **una pagina scritta con Claude si importa nella bozza** — #454 (la colonna `cms_contents.draft_from_file`, migrazione additiva `AddContentDraftFromFile`, che porta «Importata da Claude.» anche a chi approva; `[NotAudited]` fuori anche da `ChangedColumns`; nota `2026-11-04-la-bozza-che-viene-da-un-file`; 0.21.0) e #453 (la PR 3.0b, «Importa da Claude»: `claudeFile.ts`, i controlli, puri, `ClaudeImport.tsx`, il tasto e le finestre, `ContentEditor.tsx`, che sostituisce la bozza con Annulla e Ripeti; nota `2026-11-04-le-scelte-dell-import-da-claude`; 0.22.0). Carmine ha deciso che una foto rimasta da scegliere ferma la pubblicazione: nel codice con la 3.15. `main` alla **0.22.0**, la **0.16.0 sulla prova**: alla prossima consegna la migrazione parte da sola all'avvio, e va detto. **Ora**: le PR dalla 3.1 alla 3.15; tre punti poco chiari delle istruzioni per Claude, da una prova con un agente nuovo (dove vanno i blocchi nuovi, che cosa sono i `"texts"` di una sezione bloccata, una figura accanto ai passi); #426, #438 e #439 di `dalberone` da rimettere in pari; #332; il punto 7 della #319 (dopo #438 e #439) e il punto 10 se Carmine vuole una regola nuova; la fase 6; l'issue #442. **Non provato sul banco**: la conferma della pubblicazione dalla finestra di chi approva (la copre `ContentDraftFromFileTests`) e un interattivo vero importato (solo test di unità). ⚠️ **Trappole nuove**: **un salvataggio che non nomina `DraftFromFile` non la tocca**: il campo è `bool?` e l'assenza non vuol dire `false`, o l'autosalvataggio la cancellerebbe alla prima pausa; **su Windows `claudeImport.ts` accanto a `ClaudeImport.tsx` è lo stesso file per `tsc`**: per questo i controlli stanno in `claudeFile.ts`; **l'elenco di quello che resta da fare dopo un import sta nel `localStorage` di chi importa**: fino alla 3.15 una foto non scelta non ferma niente e non disegna niente; **dopo il merge della PR sotto, `gh pr diff` della PR in coda può elencare ancora i file di quella sotto**: la fase si controlla con `git diff origin/main...<ramo>`. Prima, 4 novembre 2026, notte — piano **1.49**: **la fase 3 comincia: scaricare le istruzioni per Claude** — #449 (la PR 3.0a, «Scarica per Claude»: istruzioni composte nel browser, `claudeInstructions.ts` e `claudeInstructions.md`, la frase `blocks.<tipo>.about` per ogni blocco con il suo test, `siteAddresses.ts`, l'intestazione `hub-content` con le due impronte; 0.18.0), #450 (la pagina dello stile, `content.stylePage` in `hub_division_settings`, `/api/content/settings`, la cambia solo chi raggiunge tutti i dipartimenti; nota `2026-11-04-la-pagina-dello-stile`; 0.19.0) e #451 (`GET /api/content/addresses`, gli indirizzi pubblicati che chi scrive può leggere, di ogni dipartimento; nota `2026-11-04-gli-indirizzi-del-sito-che-si-possono-leggere`; 0.20.0). `main` alla **0.20.0**, la **0.16.0 sulla prova**. **Ora**: la 3.0b, l'import, in corso; #426, #438 e #439 di `dalberone` da rimettere in pari (la #426 tocca i file di lingua di Eventi e Training, dove la 3.0a ha aggiunto chiavi); #332; il punto 7 della #319 (dopo #438 e #439) e il punto 10 se Carmine vuole una regola nuova; il resto della fase 3 e la fase 6; l'issue #442. ⚠️ **Trappole nuove**: **un cambio di uno schema di blocco fa rifiutare dall'import i file scaricati prima** (`rulesChanged`): è voluto, e la PR lo dice nelle note di rilascio; **la lista del menu è ristretta ai dipartimenti di chi legge**, e basta solo a chi edita il menu: per «gli indirizzi del sito» si usa `GET /api/content/addresses`; **`Content.Edit` da un grant non porta `Links.View` né `Content.View`**: una lettura in più in un'azione si chiede solo se chi la fa può farla, o l'azione intera si rompe; **`HasUnscoped` lascia passare il coordinatore di ogni dipartimento**: un'impostazione di tutta la divisione vuole `IsSuperadmin || HasAllDepartments`. Prima, 4 novembre 2026, sera — piano **1.48**: **l'audit senza i dati della persona, chi cambia la cura di una riga** — #446 (issue #326: `[NotAudited]` tiene una colonna anche fuori dalle copie dell'audit, e su `HubUser` lo portano indirizzo, Discord, timbro di sessione e ultimo accesso; un'uscita non lascia più una riga d'audit; il secondo pseudonimo di una cancellazione rifatta, accettato; note `2026-11-04-i-dati-della-persona-fuori-dall-audit` e `2026-11-04-il-secondo-pseudonimo`) e #447 (issue #319 punti 1, 2 e 4: una cancellazione giudicata sui dipartimenti caricati, chi cambia l'insieme «a cura di» — il dipartimento base intero liberamente, chi collabora solo i suoi —, le eccezioni del membro con la riga ferma; `RowCare.Adopt` per la cura presa dal genitore; note `2026-11-04-chi-cambia-i-dipartimenti-di-una-riga` e `2026-11-05-la-cura-che-una-riga-prende-dal-genitore`). `main` alla **0.17.0**, la **0.16.0 sulla prova**. **Ora**: #426, #438 e #439 di `dalberone` da rimettere in pari; #332; il punto 7 della #319 (dopo #438 e #439) e il punto 10 se Carmine vuole una regola nuova; il codice della fase 3 e della fase 6; l'issue #442. ⚠️ **Trappole nuove**: **una riga figlia prende la cura del genitore con `RowCare.Adopt`**, mai assegnando dipartimento e insieme a mano: il guardiano giudica una cancellazione e uno spostamento sui valori originali, e una copia vecchia nella tabella rifiuterebbe chi è entrato dopo nella cura del genitore; **una colonna che l'audit non deve vedere è `[NotAudited]`**, che vuol dire anche «un salvataggio che cambia solo lei non è un cambiamento della riga»: su una colonna che deve contare come cambiamento, il segno non va. Prima, 4 novembre 2026 — piano **1.47**: **la 0.16.0 sulla prova, la data della divisione, le correzioni della revisione** — la **0.16.0 è sulla prova dal 4 novembre**, consegnata **intera** dalla 0.10.5 (il runtime era cambiato; la 0.12.2 non era mai stata caricata); la fase 6: #416 (i tipi di aereo di una leg dall'elenco) e #419 (hub e rotazioni di un tour `Hub` da file, nota `2026-10-28-hub-e-rotazioni-da-file`); la fase 5: #441 (**il formato della data della divisione**, `division.json → dateFormat`, `formatMoment` sul web e `HubDates` sul server, nota `2026-10-31-il-formato-della-data`; 0.17.0); le correzioni di `dalberone`: #429 (l'ATC di un solo evento), #430 (i nomi di una sessione fino al suo giorno), #431 (una data passata non è una scelta), #433 (il ban chiude ciò che è aperto), #435 (il tetto delle prenotazioni, `maxBookingsPerEvent`), #436 (chi è cancellato prima del controllo); i minori del nucleo: #424 (lotto 2), #440 (lotto 5), #443 (lotto 1), #422 (lotto 4: il registro dei job tiene un mese, un circuito per famiglia di chiamate a IVAO, i FIR del paese), #423 (#412, l'audit di una riga creata con le chiavi del database), #437 (il test della cancellazione senza la bomba della data); e il design dell'editor della fase 3 portato nel piano (`12-design-editor-fase-3.md`, #421, approvato il 31 ottobre: diciassette PR). `main` alla **0.17.0**, la **0.16.0 sulla prova**. **Ora**: #426, #438 e #439 di `dalberone` da rimettere in pari; #332 e i punti 2 e 7 della #319; il codice della fase 3 (pagina scritta con Claude in testa) e della fase 6 (le pagine dei tour); l'issue #442 (la data del riepilogo dei report degli eventi, a `dalberone`). ⚠️ **Trappole nuove**: **una data si scrive con `formatMoment` sul web e con `HubDates` sul server, con l'ordine passato**: mai un `yyyy-MM-dd` a un lettore, e una data letta da un programma resta ISO; **`Diff` di `prepare-delivery.ps1` confronta con l'ultimo pacchetto archiviato, non con quello caricato**: se una consegna è stata saltata, `-Against <versione sul server>`; **un job che legge il suo ultimo giro riuscito ha bisogno che la pulizia del registro lo tenga**: `jobs-log-retention` tiene l'ultimo finito e l'ultimo riuscito, e un job nuovo che legga altro lo dice lì. Prima, 1 novembre 2026 — piano **1.46**: **la fase 2 chiusa, il pubblico di un blocco, una pagina scritta con Claude** — la fase 2 chiusa: #410 (#361, la tabella di coordinamento e il pulsante nel testo fuori dalla tavolozza), #411 (#359, `MediaCategory` chiusa, la migrazione di soli dati `MapMediaCategories`, `mediaCategory` e `narrowLibrary` nel form, niente video nella libreria), #413 (#364, una raccolta creata dalla pagina della news: `creatable` e `createChoice`, l'ottava estensione del generatore) e #414 (#362, `Audience` sul descrittore C# di un blocco, pubblicato da `/api/me`: le sei code sono `Staff`, il salvataggio rifiuta un blocco più stretto della visibilità della riga e la tavolozza lo spegne); #418 (MySqlConnector 2.6.2 riferito dal nucleo, per GHSA-473q-m89c-ghf8); fase 6: #415 (il rating minimo di un tour dall'elenco del nucleo, `RatingVocabulary`) e il design delle pagine dei tour (`11-design-pagine-dei-tour.md`, #417, approvato: sostituisce il design M2 §8.1 e §8.3); fase 3: **una pagina scritta con Claude** (nota `2026-10-30-una-pagina-scritta-con-claude`, #420, decisa: istruzioni composte da scaricare con la bozza, un file `hub-content` che sostituisce la bozza e porta gli identificativi delle istruzioni e della bozza letta, rifiutato se non tornano), in testa alla fase, e il design dell'editor (`12-design-editor-fase-3.md`, PR aperta). `main` alla **0.16.0**, la 0.10.5 sulla prova; la **0.16.0** è la prossima consegna, dopo #416 e #419 (la 0.12.2 non si consegna più). **Ora**: in coda #416 → #419, #421, #422 (lotto 4), #423 (#412), #424 (lotto 2); il lotto 5 e il formato della data (0.17.0) in arrivo; #381 (il menu del sito sul telefono) a `gabbosonc31` con la (A) di Carmine; a `dalberone` chiesto il 1° novembre se tiene #311–#314, #322, #327, #333 e l'avviso privato. ⚠️ **Trappole nuove**: **un blocco dello staff si dichiara `Staff` nella metà C#** (`Audience`), mai con un controllo nel browser: una pagina pubblica che lo contiene non si salva più; **un form dentro un dialog**: il `submit` di `SchemaForm` non si propaga più al form dietro (prima Invio nel dialog salvava anche la pagina); **una categoria dei media non è testo libero**: un selettore nuovo chiede la sua con `mediaCategory`; **un avviso su un pacchetto che il nucleo nomina si corregge con un riferimento diretto** nel `.csproj` del nucleo (MySqlConnector, come il Pkcs), mai zittendo l'audit. Prima, piano **1.45** (26 ottobre 2026): **la fase 2 quasi chiusa, chi può si prende la issue, la velocità della prova** — **chi può si prende la issue e la chiude** (nota `2026-10-23-chi-puo-prende-la-issue`, #356): ci si assegna la issue prima, una PR per difetto con «Closes #N», e un terzo tester, `gabbosonc31` (sito, CMS e Tour, anche la revisione del codice), contributore come `dalberone`; la fase 2 quasi chiusa (#370–#373, #375, #379, #380: restano #361 #362, la tavolozza, e #359 #364, media e collezioni), con `.meta({ disabled: true })` nel form generato (#373) e le prime issue di `gabbosonc31` corrette (#390–#392, #395, #396); **la velocità della prova** (`docs/internal/test/velocita-del-sito.md`, #403: Passenger ferma l'hub in 30 s, ogni risveglio 8 s; Ivao.It non cambia niente) e i tagli: una scarica della fotografia della rete per processo (#404), la fotografia ridotta in `cache/` e `networkStats` anonimo in Cloudflare per un minuto, la striscia ferma dopo 10 minuti senza gesti (#405), i modelli dei moduli solo nell'inizializzazione completa (#406), il Worker che chiama `/health` ogni 10 s sulla prova (#407, da pubblicare da Carmine). `main` alla **0.13.0**, la 0.10.5 sulla prova, la **0.12.2** (tag del 26 ott) è la prossima consegna. ⚠️ **Trappole nuove**: **`/api` resta `no-store`**: l'unica risposta che si può tenere in una cache condivisa è quella **anonima** di un blocco dati che dichiara `SharedFor`, mai una risposta a chi ha fatto l'accesso; **un controllo di `/health` non è una visita**: non compare in `requests-AAAAMMGG.txt` né nel log quando è sano, e la riga `STOP` li conta a parte (`probes`), quindi per contare i visitatori non si sommano; **un controllo dei segni delle entità gira solo nell'inizializzazione completa**: un segno sbagliato ferma il primo avvio di un pacchetto nuovo, non un risveglio. Prima, piano **1.44** (23 ottobre 2026): **il piano dopo la prova dello staff, la fase 1** — la nota `2026-10-22-il-piano-dopo-la-prova-dello-staff` (#350, decisa da Carmine): l'elenco della prova dell'editor e dei Tour con lo staff, diviso in difetti, domande e funzioni nuove, e **l'ordine delle fasi 0–8 fino alla produzione** — è da lì che si prende il lavoro adesso; la fase 1 unita: #353 (la storia delle versioni, `/api/content/{id}/versions`, la riga proposta dal confronto) e #354 (`MarkdownContent` con la mappa degli elementi costante: l'anteprima non resta più vuota). `main` alla **0.12.1**, la 0.10.5 sulla prova, la 0.12.1 è la prossima consegna. ⚠️ **Trappola nuova**: una mappa di `components` passata a `react-markdown` (o a un componente simile) va scritta **fuori** dal componente: un oggetto nuovo a ogni disegno rimonta ogni paragrafo, e sotto dnd-kit il browser lascia la pagina senza impaginazione. Prima, piano **1.43** (22 ottobre 2026): **i campi nella versione, l'editor e il form** — #346 (issue #330 e #332 punti 7 e 8: la bozza tiene la versione su cui si basa e la sposta solo con le sue scritture, una pagina in attesa d'approvazione rifiuta ogni modifica, le scritture della riga una dopo l'altra), #347 (issue #331 e #332 punto 1: un rifiuto che il form non disegna sotto un campo va sopra il form; il form prende la versione nuova della riga e tiene quello che si sta scrivendo) e #348 (la 2 di Carmine: riassunto, SEO, collezioni, copertina, file e piè di pagina nella versione, la migrazione additiva `AddPublishedFieldsToVersions`; visibilità, slug e genitore di una riga online solo con `Content.Publish`, e `Content.Approve` dove si approva; i lettori nuovi ripassano i controlli della pubblicazione). **`main` è alla 0.11.0; sulla prova gira la 0.10.5**: la prossima consegna è la 0.11.0, con la migrazione. **Ora**: le correzioni di `dalberone` (#311–#314, #322, #327, #333, GHSA-h2hw privato), i minori (#319–#321, #325, #326, #328, il resto di #332, #334) e le tre decisioni già prese senza codice (#319 punto 2, #328 punti 5 e 7). ⚠️ **Trappole nuove**: **il pubblico legge dalla versione anche riassunto, copertina, file e collezioni**: una lettura pubblica nuova li prende da `cms_content_versions`, mai dalla riga; **un rifiuto di `visibility`, `slug` o `parentId` su una pagina online non è un difetto del form**: è la posizione che chiede «Pubblica». Prima, piano **1.42** (22 ottobre 2026): **le correzioni della revisione, la 0.10.5 sulla prova** — #337–#344 (le major del nucleo #317, #318, #323, #324, #329 e i quattro avvisi del nucleo, **pubblicati il 22 ottobre**: GHSA-4jch, GHSA-9h6p, GHSA-rxxv, GHSA-c964): il pubblico legge la versione pubblicata (`IPublishedAsVersion`, `IProjectsFromAnotherRow`), la sessione dura al più `SignIn:MaximumDays` e il logout la chiude ovunque, un grant su una riga non dà il dipartimento e la lista mostra le righe del suo ambito (`ReadableAcrossScopes` solo per la coda dei tour), la cancellazione non lascia tracce nell'audit, il client IVAO non lancia mai, il limite dei membri su ogni loro verbo, `Content.EmbedCode` chiesto dal server. **`main` è alla 0.10.5, e la 0.10.5 gira sulla prova dal 22 ottobre** (100 file, nessuna migrazione; tutti rientrano una volta). **Ora**: le due major del web ancora aperte, #330 (l'editor che sovrascrive un altro redattore) e #331 (il form che nasconde i rifiuti senza campo); la PR dei campi fuori dalla versione (la 2 di Carmine, una MINOR con una migrazione additiva), le correzioni di `dalberone` (#311–#314, #322, #327, #333, GHSA-h2hw privato), i minori (#319–#321, #325, #326, #328, #332, #334) e le tre decisioni già prese senza codice (#319 punto 2, #328 punti 5 e 7). ⚠️ **Trappole nuove**: **un grant su una riga non dà più il dipartimento**: una lista che deve far leggere il dipartimento intero lo dichiara con `ReadableAcrossScopes`; **un contenuto è online quando ha una versione pubblicata**, non per il suo `Status`; **un `catch` largo nel client IVAO è voluto**: non lanciare è il contratto, e la cancellazione di chi chiama passa. Prima, piano **1.41** (21 ottobre 2026): **il limite dei verbi dei membri, la revisione del codice, la 0.10.2** — il limite delle scritture di un membro nel nucleo (#315, 0.10.1: `HubRateLimits.MemberWrites`, per VID, solo le scritture, 30 al minuto, 429 in `ProblemDetails`; `CLAUDE.md` §2 lo dice), **la revisione dei difetti di tutto il codice per lotti** (nota `2026-10-20-la-revisione-del-codice`, #316: dieci lotti letti fra il 20 e il 21 ottobre, rilievi verificati dal master nelle issue **#317–#334** e in quattro avvisi privati, nove domande ⚖️ a Carmine; lo stato in `docs/internal/test/revisione-del-codice.md`) e la 0.10.2 (#335, issue #329: le guardie `/staff` e `/me` lasciano l'applicazione per l'accesso del server). **`main` è alla 0.10.2; sulla prova gira la 0.10.0**: la 0.10.1 non si consegna da sola, si aspettano le altre correzioni. **Ora le correzioni**: il nucleo, il sito e i Tour con le sessioni di lavoro di Carmine, Eventi e Training da `dalberone` (#322, #327, #333). ⚠️ **Trappole nuove**: **un `redirect({ href })` verso un indirizzo del server vuole `reloadDocument: true`**: il router ricarica da sé solo per un indirizzo assoluto, e con un percorso resta nell'applicazione (la ricetta 1 è corretta); **una debolezza trovata dalla revisione non si scrive nel piano né in una issue finché non è corretta**: l'avviso privato prima, il piano dopo la consegna. Prima, piano **1.40** (19 ottobre 2026): **il toast del nucleo e la 0.10.0** — E10r (#308, di `dalberone`: `Toaster`, il ventiseiesimo dell'elenco chiuso, il provider, la coda e il viewport dei toast su `@radix-ui/react-toast` 1.2.23 con le classi di Atmosphere e le tre parole tradotte, montato da `HubProviders`; `useNotice` non cambia) e la 0.10.0 (#309, una MINOR con le migrazioni additive `AddSupportReports` e `AddAwardRules`), **sulla prova dal 19 ott 2026**. **M4 è chiusa nel codice tranne il Gate Manager nell'hub** (dal suo design, in parallelo ai test). **Ora la fase di test** (nota `2026-10-18-la-fase-di-test`). ⚠️ **Trappola nuova**: **un toast si dice solo con `useNotice`**, mai con il toast di Atmosphere né direttamente con `@radix-ui/react-toast` (la guardia di `Toaster.test.tsx`); quando Atmosphere sale di versione, Radix e le classi copiate si rimettono al passo (§2.1 della nota). Prima, piano **1.39** (19 ottobre 2026): **M4 chiusa nel codice, la fase di test** — E14b (#293: le regole di award in `evt_award_rules` con i parametri come colonne, lette solo sulle voci verificate e sull'ultima rotta del piano, con `minimumFlightMinutes`; una riga per regola soddisfatta, `evt_report_awards`, che proietta il segnale; un PIREP con un segnale diventato award non si decide più; i PIREP `Auto` con la preferenza `events.autoReport`; `events-digest` alle 07:15; la migrazione additiva `AddAwardRules`), E15b (#301: `events-retention` per prenotazioni e PIREP dei piloti con lo stesso confine del registro, e per le disponibilità con l'evento finito; le prenotazioni ATC della rete accanto al roster, l'ottava lettura scritta a mano dell'ATC; il giro completo di M4b sul banco; nessuna migrazione) e la 0.9.4 (#306: il test della cancellazione cerca il VID da solo nell'audit, una coincidenza di cifre e non una fuga). **M4 è chiusa nel codice tranne E10r** (#266, di `dalberone`, non ancora cominciata) **e il Gate Manager nell'hub** (dal suo design, in parallelo ai test), contata in `decisions/2026-10-17-m4-review.md`: 29 fasi su 29, 19 tabelle, 48 endpoint a mano per famiglia, ventisette fasi del nucleo; i suoi dieci punti aperti stanno nel rapporto. **Ora la fase di test e di correzione** (nota `2026-10-18-la-fase-di-test`, #305): ognuno corregge il suo codice e prova quello dell'altro, senza scadenze fisse, una issue per difetto con il modello `bug.yml` e le etichette; la sicurezza su un'istanza locale; poi la produzione ed E9. **`main` è alla 0.9.4; sulla prova gira la 0.9.2** dal 18 ottobre, con i tempi delle richieste accesi: i file di `diagnostics/` Carmine li porta fra qualche giorno. Chiuse il 19 ottobre le issue #272, #280, #287, #292, #294 e #267. ⚠️ **Trappole nuove**: **un test che cerca un VID nell'audit lo cerca come numero da solo**: come testo lo trova per caso dentro un istante o un'impronta, circa una volta su sessanta; **la sicurezza non si prova mai sulla prova online né nell'ambiente `E2E`** (apre `/e2e/signin`): un'istanza locale del pacchetto, in `Production`; **una debolezza sfruttabile non va in una issue pubblica**: la «Private vulnerability reporting» del repository, accesa il 18 ottobre. Prima, piano **1.38** (18 ottobre 2026): piano **1.38**: **il PIREP di supporto, i tempi delle richieste, il Gate Manager nell'hub** — E14a (#289: il PIREP di supporto mandato da `/events/mine`, la verifica a ogni invio prima del blocco, la validazione con `EventReports.Edit` `DeniedToStakeholder`, una decisione che si cambia finché nessun award è stato assegnato dal suo segnale; il nominativo di una voce ATC resta alla cancellazione; un evento non si elimina più da mezz'ora dopo l'inizio o da quando ha un PIREP; la migrazione additiva `AddSupportReports`), E10w (#300: `POST /e2e/jobs/{name}` e `PUT`/`DELETE /e2e/sessions/{vid}` sul banco, dietro i lucchetti di `/e2e/signin`; `CONTRIBUTING.md` lo dice), E10x (#299: `AwardSignalQueries.AssignedAsync`, «diventato award» è `Handled`; `CLAUDE.md` §2 lo dice), la 0.9.1 (#296: la riga in fondo al footer), la 0.9.2 (#298: `diagnostics/requests-AAAAMMGG.txt` e il suo riassunto, **accesi anche in produzione**, la (A) di Carmine) e la 0.9.3 (#303: il loro arresto sicuro, issue #302). **Il Gate Manager si rifà dentro l'hub** (nota `2026-10-18-il-gate-manager-nell-hub`): nel modulo Eventi, dopo le altre fasi di M4, in parallelo ai test sulla prova, dal suo design; E9 perde «il Gate Manager legge l'hub». **`main` è alla 0.9.3; sulla prova gira la 0.9.2** dal 18 ottobre (tag `v0.9.2` su `4363c40`, consegna parziale di 98 file, con i tempi delle richieste accesi): i file di `diagnostics/` Carmine li porta fra qualche giorno, per la lentezza. **M4 è a 27 fasi su 29**; aperte E14b (#293) ed E15b (#301, l'ultima, con il rapporto di chiusura); E10r (#266) affidata a `dalberone`. ⚠️ **Trappole nuove**: **`AwardSignalQueries` blocca solo nella transazione del contesto che gli si passa**, e va chiamato sotto READ COMMITTED: sotto REPEATABLE READ due chiamanti possono andare in deadlock; **un giro chiesto adesso esiste solo sul banco**: `/api/jobs/run` fa girare solo i dovuti; **il file delle richieste non vede i file che il server web consegna da `wwwroot/`**, né il tempo prima del processo. Prima, piano **1.37** (18 ottobre 2026): piano **1.37**: **i no-show e i registri, il permesso senza ambito, la produzione decisa** — E13b (#283: gli esiti dei turni decisi dallo staff, **mai definitivi**; i registri dei controllori e dei piloti, `/staff/events/controllers` e `/staff/events/pilots`, solo a chi tiene il permesso senza uno scope di risorsa; i limiti per fascia fissa e per evento; `EventBookings.Edit` `DeniedToStakeholder`; il blocco `events.staffQueue`; nessuna migrazione), E10u (#288: `HasUnscoped` e `NavItemDescriptor.Unscoped`; `CLAUDE.md` §2 lo dice), E10v (#291: gli scali di una sessione, `Routes` e quelli dell'ultima revisione), la 0.8.1 (#286: i file delle lingue con l'impronta del contenuto nell'indirizzo) e la 0.9.0 (#290: il motto e chi ha costruito il sito, da `division.json`). **La produzione è decisa** (nota `2026-10-18-la-produzione`): `it.ivao.aero`, un'installazione nuova come vIPI, carica Carmine; il Worker di Cloudflare e il messaggio a Ivao.It **non ora**, al sito pronto. **`main` è alla 0.9.0; sulla prova gira la 0.9.0** dal 18 ottobre (consegna parziale di 109 file, con il `division.json` del tag). **M4 è a 26 fasi su 29**; aperte E14a (#289, approvata) ed E14b (#293); in scrittura E15b (issue #294); decisa E10r (#266). ⚠️ **Trappole nuove**: **una lettura di tutta la divisione chiede `HasUnscoped`**, perché `HasAny` dà ragione anche a un grant su una riga; **`Routes` sono i piani depositati, non le tratte volate**: un award non si dà per una rotta solo depositata; **in produzione mai sovrascrivere via FTP una DLL dell'app accesa, e mai caricare intorno ai minuti :56–:57**. Prima, piano **1.36** (17 ottobre 2026): piano **1.36**: **le sessioni della rete nel nucleo, le verifiche dopo l'evento, la prova dei collegamenti** — E10t (#277: `INetworkSessionSource` in `Core/Ivao/`, le sessioni della rete sotto un nome neutro; `CLAUDE.md` §2 lo dice), E13a (#278: `events-after` a lotti da 60 unità, chi ha volato senza prenotare contato per scalo, «non contato» distinto da 0, chi ha coperto solo dall'archivio, la chiusura dopo trenta giorni, «Ricalcola» e la scheda «Statistiche»; la migrazione additiva `AddAfterTheEventColumns`) e la prova dei collegamenti (#281, 0.8.0: `POST /api/admin/diagnostics/connections` e `/staff/admin/connections`, solo per il super amministratore; **nessuno scaricamento dei database**, deciso da Carmine). **`main` è alla 0.8.0; sulla prova gira la 0.7.0.** **M4 è a 25 fasi su 29**; aperta E13b (#283); decisa E10r (#266). ⚠️ **Trappole nuove**: **un modulo che non può nominare la rete non chiama `IIvaoApiClient`**: passa da `INetworkSessionSource` o `IAtcBookingSource`, e il test di architettura del modulo non si allenta; **al primo avvio con E13a** gli eventi finiti da più di trenta giorni si chiudono subito, con chi ha volato senza prenotare «non contato». Prima, piano **1.35** (17 ottobre 2026): piano **1.35**: **il roster ATC, M4c chiusa, i tour sul nucleo** — E11b (#262: la proposta del roster e la correzione dello staff), E12 (#268: la pubblicazione, le mail dei turni, la cessione) ed E17 (#271: le attività degli eventi in presenza e `events-retention`), con E4d (#263), E10p (#261: le ore in 24, `formatMoment`) ed E10s (#269: `AuditRedaction.EmptyDeletedAsync`); i tour su `MemberNames`, sui fusi dei job, sul riepilogo in un salvataggio e su `ContractVersion` (#273–#276), e i FIR in più pezzi (#279). **`main` è alla 0.7.5; sulla prova gira la 0.7.0**, consegnata **intera** il 16 ottobre (il runtime era cambiato), con `atcData: vipi` acceso da Carmine. **M4 è a 24 fasi su 29**; aperte E10t (#277) ed E13a (#278), approvate; in scrittura E13b (#280); decisa E10r (#266). ⚠️ **Trappole nuove**: **quando il runtime cambia si consegna il pacchetto intero** (`DELIVERING.md`), un runtime a metà non parte; **un job che non è mai girato sul server può fallire al primo recupero** (i confini dei FIR, 0.7.0): guardare il log del primo avvio dopo una consegna; **una vista di vIPI si apre solo quando qualcosa la chiede**: la prova del collegamento è il tasto del super amministratore (in arrivo); **GitHub può rifiutare un merge che `git merge-tree` dà pulito** (una migrazione rinominata, #278): ricontrollare `mergeable` su GitHub prima di chiedere il via. Prima, piano **1.34** (16 ottobre 2026): piano **1.34**: **gli eventi in presenza e le postazioni ATC** — E16 (#255: domande e iscrizione, la migrazione additiva `AddInPersonRegistration`; **le liste ricevono dati e la pagina scrive le parole**, solo le mail tengono le parole del server) ed E11a (#256: postazioni sul FIR della directory, disponibilità dei controllori, la sezione «ATC degli eventi», `AddAtcPositionsAndAvailability`), con A13f (#258: la formazione su `MemberNames`) ed E10q (#265, 0.6.8: `System.Security.Cryptography.Pkcs` 10.0.13). **`main` è alla 0.7.0**, la MINOR della prossima consegna sulla prova (cinque migrazioni additive degli eventi dalla 0.6.0). **M4 è a 21 fasi su 29**; aperte, di `dalberone`: E10p (#261), E4d (#263), E11b (#262), E12 (#268), E10s (#269); decise da scrivere E10r (#266, un toast del nucleo) ed E17 (#267). ⚠️ **Trappole nuove**: **un avviso di sicurezza su un pacchetto transitivo fa fallire il restore di ogni ramo** (warnings as errors): si corregge con una `PackageVersion` e un riferimento diretto, mai zittendo l'audit; **il toast di Atmosphere 3.1 non si compone** (i suoi pezzi non sono esportati): da E10r il nucleo ha il suo; **una PR che tocca un test del nucleo porta una nota nuova**, o `core-guard` resta rosso, e Carmine non unisce col rosso (#258). Prima, piano **1.33** (12 ottobre 2026): piano **1.33**: **gli slot privati, «Duplica», la cancellazione negli eventi e sette
pezzi del nucleo** — E7 (#246: il generatore dalle capacità degli scali, il volo di un privato, la partenza collegata), E8b (#249:
«Duplica», `EventsPersonalData`, la testa della pagina di un evento, il giro di M4a) ed E4c (#242: i titoli e le frasi vuote degli
eventi), con **sette fasi del nucleo**: E10i (#237: il grant su una riga nel guardiano), E10k (#238: la paginazione,
`emptyDescription`, `PageMetadata` e `DivisionTitle`), E10l (#250: il `Dialog` del nucleo, venticinquesimo dell'elenco chiuso),
E10m (#252: `MemberNames`), E10n (#251: `[ErasedWith]`), E10j (#239: i job che recuperano e `/api/jobs/run`), E10o (#254:
`.meta({ label })` nel form generato). **`main` è alla 0.6.7** (#244: l'accesso dalla barra riporta query e hash). **M4 è a 19
fasi su 29**, più E4b, E4c ed E10g–E10o; **M4a è chiusa nel repository**, resta E9, fuori. Aperte, di `dalberone`: **E16** (#255)
ed **E11a** (#256). ⚠️ **Trappole nuove**: **`location.href` sono due cose** — quello di `useLocation()` è relativo, quello della
finestra è assoluto —, e l'indirizzo dell'accesso si scrive **solo con `loginHref`**; **la porta 4173**: `playwright.config.ts`
riusa in locale un server già acceso su quella porta, e se è di un altro programma `pnpm e2e` prova quel sito e cade con errori
che non c'entrano; **un segno `[ErasedWith]` che il nucleo non può onorare ferma l'avvio** (un'entità non `[Audited]`, una chiave
di più colonne, una proprietà non mappata, una colonna che non nomina una persona); **un dialog si monta con il `Dialog` del
nucleo**, mai con quello di Atmosphere, che scrive «Close»; **un trigger dice il suo fuso**. ⚠️ **Prima di aprire le prenotazioni
a un evento vero** resta la prima prenotazione riuscita sull'installazione di prova (il log binario): E8b è unita e il buco
dell'audit è chiuso. ⚠️ **L'operazione pianificata dell'host** per `/api/jobs/run` non è impostata, e che cosa offre il pannello
non si sa: senza, i job girano solo quando qualcuno è sul sito (piano §11.3 punto 6). La prossima consegna è la **0.7.0**, con le
stesse tre migrazioni additive degli eventi. Prima, piano **1.32** (10 ottobre 2026): **un pilota prenota, ritira e riceve il promemoria** — E6a (#233:
`evt_bookings` con la migrazione additiva `AddEventBookings`, i verbi del pilota sotto `/api/events/mine/bookings`, la rotazione
intera, «togli» dello staff, le mail `bookingRemoved` e `bookingChanged`) ed E6b (#240: «Prenota» nel dialog dello slot,
`/events/mine`, il blocco `events.myEvents`, la scheda «Prenotazioni» dello staff, il job `events-reminders`, la striscia degli
scali dentro la pagina dell'evento), con **E10h** del nucleo sotto (#232: `[WithdrawnByStakeholder]`, il membro cancella la riga
che lo riguarda). **`main` è alla 0.6.6** (#241: il client NOAA misura la finestra della storia con `IClock`). **M4 è a 17 fasi
su 29**, più E4b, E10g ed E10h; il prossimo passo del modulo è **E7**. Aperte, di `dalberone`: E10i (#237), E10j (#239), E10k
(#238), E4c (#242). ⚠️ **Una trappola nuova**: **l'ora si legge da `IClock`, mai da `DateTime.UtcNow`**, e un test d'unità che
scrive una data fissa dà al codice un orologio fisso — dal 9 ottobre `build-test` cadeva ovunque per un test con la data del 9
settembre (#236). ⚠️ **Prima di aprire le prenotazioni a un evento vero**: E8b unita (la cancellazione dei dati di una persona
negli eventi) e la prima prenotazione sull'installazione di prova riuscita (il formato del log binario del server non è
verificato). Il grant su una riga sola che il guardiano rifiutava è la #237, aperta. La prossima consegna è la **0.7.0**, con
tre migrazioni additive degli eventi. Prima, piano **1.31** (7 ottobre 2026): **gli slot pubblici di un evento e l'esportazione per il Gate Manager** —
E5 (#228: `evt_slots` con la migrazione additiva `AddEventSlots`, la tabella degli slot letta dal server con le rotazioni e la
finestra dell'evento, la lista sulla pagina per scalo con partenze e arrivi, l'esportazione con un token personale dell'audience
`events.bookings` e la versione nell'intestazione `Hub-Bookings-Contract`, `docs/events-bookings-export.md`) — e **due pezzi del
nucleo** scritti da `dalberone`: **E4b** (#226: `networkStats` e `LiveStatusStrip` contano gli scali che una schermata chiede, con
una lettura della rete al minuto per tutti; niente la monta ancora) ed **E10g** (#230: `ContractVersion` in `Core/Auth/`, la
versione di un contratto con un programma esterno). **M4 è a 15 fasi su 29**, più E4b ed E10g, nate dopo quel conto; il prossimo
passo del modulo è **E6a** (#233, aperta), con **E10h** del nucleo sotto (#232, aperta). ⚠️ **Tre cose in sospeso**: i tour tengono
la loro copia del controllo della versione (`AgentContract`), che un test gemello tiene uguale al nucleo, finché una sessione di
lavoro di Carmine non li porta su `ContractVersion` — poi si toccano `05-design-m2.md` §6.6 e §11 e `06-…` T19b; un grant
`{Area}.Edit` dato su una riga sola passa l'unico handler ma non il guardiano dell'interceptor, che chiede il permesso senza lo
scope della riga (trovato in E6a, letto su `main`, non ancora deciso né corretto); gli eventi non hanno ancora il loro
`IPersonalDataEraser` (E8b). `main` resta alla **0.6.5**, sulla prova la `0.6.0`; la prossima consegna è la **0.7.0**, con due
migrazioni additive degli eventi. Prima, piano **1.30** (6 ottobre 2026): **gli eventi sono pubblici** — E3b (#221: pubblicare, calendario,
ricerca, file, `events-release`) ed E4 (#223: `/events`, `/events/{slug}`, il blocco `events.eventList`, le rotte del FOD, migrazione
additiva `AddEventRoutes`), con le regole di «Pubblica», le cinque letture del pubblico, i tipi che un evento sceglie e due letture
scritte a mano accettate da Carmine; **M4 è a 14 fasi su 29**, più **E4b** (nucleo, nuova: chi è online sugli scali, #226 aperta); il
prossimo passo del modulo è E5. **Quattro correzioni del nucleo**, `main` alla **0.6.5**: la striscia «In rete adesso» senza l'ora e
senza «qui» (#219, 0.6.2); **l'inizializzazione sotto un blocco del database** (#218, 0.6.3, issue #203: di due processi partiti
insieme ne inizializza uno; un blocco non ottenuto non ferma l'avvio); il cartellino della ricerca con la parola del modulo (#222,
0.6.4); l'anteprima dell'editor che non resta più vuota su una macchina lenta (#225, 0.6.5); A13d del training (#220: il percorso
senza lo storico; l'Online Day fra i tipi che avvisano resta una configurazione della divisione). ⚠️ **Due trappole nuove**
(`CONTRIBUTING.md`): niente che non sia una sezione dentro il `@container` di `ContentRenderer`; la pulizia di uno spec e2e si dice con
`afterwards(…)` del banco (`web/e2e/full/bench.ts`), mai in un `finally`, che maschera il timeout del corpo (la #227, aperta, converte
gli altri spec del giro completo; resta `events-staff.spec.ts`). **Sulla prova gira ancora la `0.6.0`**: la prossima consegna porta tutto questo con una migrazione
additiva del modulo degli eventi, quindi è una MINOR, la **0.7.0**, che il master alza prima del tag. Prima: **la `0.6.0` è sulla
prova** (piano 1.29, qui sotto). **M2 è chiusa** (T0–T20c), **e M3 anche** (A0–A12d; A12c fuori; dopo, A13a–A13c
dalla prova sul banco). **M4: 12 fasi su 29 unite** (E0, E1, E2, E2b, E3a e tutte le fasi del nucleo di M4b, E10a–E10f ed E15a);
il prossimo passo è **E3b** di `dalberone`, e le 17 fasi che restano sono del modulo e vanno in fila (`HANDOFF-M4.md`). Piano
**1.28**: **le fasi del nucleo di M4** — il tracker senza VID a pagine (E10a, #210; un tentativo del client IVAO aspetta 20 s, per tutto
l'hub), le sessioni condivise per VID (E10b, #208), il rating preferito in `division.json → preferredAtcRatings` e il minimo di una
postazione dal suo FRA, con `ref_ivao_fras` (E10c, #204), il riepilogo giornaliero a chi assegna gli award all'ora `awardDigestTime`
(E10d, #205), la distanza sul cerchio massimo nel nucleo (E10e, #206) e i tour che la usano (#211, una sessione di Carmine; una riga
nuova in `CLAUDE.md` §2), `Awards.Assign` con un grant, all'MD (E10f, #213), le prenotazioni ATC della rete (E15a, #207) —; **lo
scheletro degli eventi** (E2, #209), **il permesso e non il dipartimento** per i grant da fuori (E2b, #212) e **l'evento nello staff**
(E3a, #214), con la lettura dei preset dei tipi accettata da Carmine. Piano **1.27**: **le correzioni del banco del
training** (A13a, #196: le frasi del trainee e `theoryExamHint`, le parole del sito dell'esame teorico, confermata da Carmine; A13b,
#197: lo storico di un training letto dal registro di audit del nucleo, in un posto solo, `TrainingHistory.cs`, con la condizione che
al secondo modulo la lettura passi nel nucleo; A13c, #201: la data fissata a mano è una data ancora da venire); **E1 di M4** (#200: i
quattro tipi degli eventi nel seme, con la chiave **`online-day`**, e l'ED sul banco, `?as=events`); **la pagina che si ricarica dopo
una consegna** (#198, 0.5.1); **la coda senza bozze e il giro del master che parte da solo** (#199, decisa da Carmine in chat: le fasi
in coda si aprono pronte, il passo della coda lo fa il master, che controlla le PR a intervalli e avvisa Carmine solo per una sua
decisione o una PR pronta da unire; il merge resta di Carmine, per numero). Piano 1.26: **la
chiusura di M3** (A12d, #191: il giro completo del training, `docs/FORKING.md` sul training, il rapporto
`decisions/2026-09-30-m3-review.md`) e **il controllo all'avvio rinforzato** (#193, 0.4.3, la voce 1 della coda del codice). Piano
1.25: **tutta la coda di M3** (A7, A8a–A8b,
A9a–A9b, A10a–A10c, A7b, A11b, la fase del nucleo A12a e A12b: #146–#153, #178, #181, #182, #187, #189), con il trainer sulla regola
delle righe affidate (A7b), «persona cancellata» nel nucleo e `ErasureTests` su ogni modulo (A12a), il training affidato a chi si
cancella (A12b); **la fase E0 di M4** (#184, dieci note e `10-piano-implementazione-m4.md`); il marcatore che non si scrive non ferma
l'avvio (#185, 0.3.1) e l'accesso dalla pagina d'errore che torna alla home (#190, 0.4.2); la 0.4.0 (#186) e i link legali del piè di
pagina verso la wiki di IVAO (#188, 0.4.1). La 1.24 ha portato i capi FIR sul loro FIR (A11a, #159), il campo suggerito (#145, #177),
le pagine della richiesta di training (#144) e il design di M4 (#180); la 1.23 l'avvio misurato sul server (#171–#175, 0.2.3–0.2.7).
**L'hub è online su `test.it.ivao.aero` con la 0.6.0** (tag `v0.6.0` su `4aa7e29`), consegnata il 2 ott 2026 verso le 13:50 UTC
(zip `delivery-only-128-files-0.6.0.zip`, sha256 `0c0585ebf86e7824ba68fb0e75c79a71f46505679a4ba8c3ea8b666a4a46ef10`, con il
`config/division.json` del tag): all'avvio le due migrazioni del nucleo (`AddAwardSignalNotifiedAt`, `AddIvaoFras`) e l'`Initial`
degli eventi, **21 grant di posizione** (ED, i collaboratori AOD/FOD/MD, `Awards.Assign` all'MD), i quattro tipi degli eventi; i due
grant al team di un FIR su `EventAtc.*` aspettano le postazioni di E11a, e `ref_ivao_fras` si riempie con il primo giro notturno.
`main` è alla **0.6.0**. Prima girava la 0.5.0 (tag `v0.5.0` su `6261ffd`), consegnata il 30 set 2026 verso le 10:43 UTC
(zip `delivery-only-106-files-0.5.0.zip`, sha256 `57c2775b759cd292c772a49825af207ea2dde40e40d61cf00a25dd0ecca9c8a0`, con il
`config/division.json` del tag) e caricata da Carmine via FTP in `webapp/` dello staging lasciato da Ivao.It, database
`itivao_test`: le fasi di M3 fino ad A12d, **A7b compresa, quindi sulla prova si assegnano training**; all'avvio le **tre migrazioni
del training** e **tre grant di posizione** seminati (A7b e A11b cambiano `positionGrants` e portano IT a `firStaffScope: own`). Se
la prova ha grant con motivo `training: trainer` scritti da A7, si tolgono a mano (`HANDOFF-M3.md`, A7b). Prima girava la 0.4.1 (29
set, 22:54 UTC), che portava la 0.3.0 (A11a e la tastiera, con `AddGrantFirTeam`, la prima migrazione del nucleo dalla 0.2.0); la
`v0.4.0` (`2f5822d`) è stata costruita e **saltata**. ~~**`main` è alla 0.5.1**~~ (dal 2 ott alla 0.6.0) (#198: le schede aperte si ricaricano alla
navigazione quando cambia il timbro del server). ⚠️ La 0.5.0 non ce l'ha: dopo il caricamento una scheda aperta prima ha mostrato il
menu nuovo con il bundle vecchio, e una ricarica forzata l'ha rimessa a posto; anche alla prossima consegna le schede aperte con la
0.5.0 si ricaricano a mano. ~~La prossima consegna porta A13a–A13c, E1, la 0.5.1 e le fasi di M4 del piano 1.28 … la **0.6.0**~~: consegnata, vedi sopra. La prima a partire è stata la 0.2.1 (tag `v0.2.1` su `fa089de`: la
causa del primo 500 era l'utente del database d'esempio nel file dei segreti, letta in `diagnostics/startup-error.txt`).
Consegna preparata con `tools/prepare-delivery.ps1` (`docs/DELIVERING.md`), foglio generale
`docs/internal/deploy/LEGGIMI-INSTALLAZIONE-DI-PROVA.md` (`webapp/`, `itivao_test`, carica Carmine); un foglio con la versione
solo quando una consegna ha istruzioni sue. Il login dello staff funziona, e `startup.txt` dice `access private: staff only, not
indexed`.
**Chiusi**: l'indirizzo del visitatore (0.2.3, `ForwardLimit = null`: sul server l'hub crede l'indirizzo che vede Cloudflare,
non più `127.0.0.1`); il primo accesso che falliva sul nonce (0.2.6: il consenso di IVAO perde il nonce, e il giro riparte una
volta; verificato sul server); la lingua regionale del browser (0.2.5). L'avvio è più veloce (0.2.4, ReadyToRun e le migrazioni
dei moduli solo se pendenti; 0.2.7, il marcatore d'inizializzazione), e `diagnostics/starts.txt` misura ogni avvio.
⚠️ **Resta prima della produzione** (piano §2.5 riga di Passenger, §11.3 punti 3, 6 e 9):
- **l'avvio a freddo**: dopo un silenzio il primo visitatore aspetta **~5 s** (prima risposta 5,35 s di mediana con la 0.2.7), e
  dal codice resta poco da togliere; **a volte un doppio avvio**: dopo un avvio lento Passenger spegne il processo appena dopo
  la prima risposta, e la pagina paga un secondo avvio (2 su 8 e 2 su 11). Lo toglie solo l'host; l'hub che chiama sé stesso
  **aspetta** (Carmine, 28 set 2026), se mai con il sì di Ivao.It;
- **la home senza gli header dell'hub**: la strada A **non ora** (Carmine, domanda 3 della #166), un limite noto e scritto;
- **i job mentre l'hub dorme**: finché non recuperano, girano solo a processo vivo.

**La coda del codice del nucleo** (piano 1.23; la 1.26 segna fatta la voce 1): fatti 0.2.2 diagnostica, 0.2.3 indirizzo, 0.2.4
avvio + `starts.txt`, 0.2.5 lingua, 0.2.6 nonce, 0.2.7 marcatore; la 0.3.0 è andata ad A11a e alla tastiera; fuori coda 0.3.1 (il
marcatore che non si scrive) e 0.4.2 (l'accesso dalla pagina d'errore). ✅ **1, il controllo all'avvio di A3b rinforzato, è fatto**
(0.4.3, #193, nota `2026-09-30-il-controllo-all-avvio-rinforzato`): arrivato dopo A10 e non prima, ma nessuna dichiarazione di oggi
viola le regole nuove; l'avvio rifiuta ora sei dichiarazioni di un permesso segnato che farebbero rispondere diversamente handler e
guardiano (piano §16 punto 2). Restano: 2
job che recuperano + POST dell'operazione pianificata di Plesk → 3 la strada A, solo se l'avvio scende sotto ~3 s → 4 l'hub che
chiama sé stesso: aspetta. **Dal 9 ott 2026** (piano 1.32): **la voce 2 la scrive `dalberone`** (issue #231, decisa da Carmine; PR #239 aperta,
fase E10j) — cambia, solo per questa voce, «il codice arriva nelle PR di Carmine» della nota del 28 settembre —; e una voce
nuova, **5: un lettore di nomi per VID nel nucleo**, prima che se ne scriva un quinto (oggi `PirepReview.NamesAsync` dei tour,
`TrainingPeople`, `ContactThreads` del nucleo ed `EventsPeople`), poi i quattro passano a lui (deciso da Carmine sulla #240). **Dal 12 ott 2026** (piano 1.33): ✅ **la voce 2 è fatta** (E10j, #239: i
job recuperano sotto il blocco del database, e `/api/jobs/run` aspetta l'operazione pianificata dell'host) — resta **a Flight
Ops, in una sessione di Carmine**: i fusi degli otto trigger dei tour e il riepilogo dei validatori fermato a metà, che rimanda
la mail a chi l'aveva già (nota `2026-10-09-i-job-che-recuperano` §3); i fusi di `events-release` e `training-reminders` in una
fase del loro modulo. ✅ **La voce 5 è fatta nel nucleo** (E10m, #252: `MemberNames`, e `ContactThreads` ci passa sopra); restano
i tre lettori dei moduli, ognuno in una sua fase — `TrainingPeople` ed `EventsPeople` di `dalberone`, `PirepReview.NamesAsync`
dei tour di una sessione di Carmine, che porta sul nucleo anche i segni `[ErasedWith]` dei tour, se ne hanno. Notato e non fatto (#173): la SPA non applica il `user.locale` del bootstrap quando manca il cookie
`hub.lang`, un giro futuro. Da A11a, se il maintainer vuole: `firStaffScope` **obbligatorio** nel calcolo dei permessi (oggi ha
il predefinito `own`, per non toccare tre suoi test), in una PR sua.
**M3** (`dalberone`, `HANDOFF-M3.md`): ✅ **chiusa il 30 set 2026** con A12d (#191): unite A0–A12d, il giro completo
`web/e2e/full/training-the-full-round.spec.ts`, la sezione sul training di `docs/FORKING.md`, e il rapporto
`decisions/2026-09-30-m3-review.md` — la previsione del design ha tenuto; CRUD a mano non dichiarati 0, eccezioni dichiarate 0, 26
endpoint a mano del modulo per famiglia accanto a 4 risorse `MapCrud`, 0 endpoint nuovi del nucleo (piano §16 punto 6); l'eccezione
delle note riservate contata (§16 punto 2). **A12c**, l'archivio di PATS, **resta fuori**: il sorgente di PATS non esiste, c'è solo
il database (Carmine sulla #187); ricavare i codici dai dati in una nota «Proposta» (la strada del master sulla #189) è una scelta di
`dalberone`, non presa; se si farà, è una fase a sé dopo la chiusura (piano §15 punto 7). **I quattordici punti aperti** stanno nel
rapporto, «Che cosa resta aperto, detto prima di chiudere». Il debito n.6 di §10 (le posizioni FIR) è chiuso da A11a e A11b.
⚠️ Da A11b il menu offre a un capo FIR «Esami» e «Ban», che gli rispondono 403 (una lista vuota): toglierli vuole il nucleo, proposta
detta al revisore sulla #182. ⚠️ `e2e/full/template.spec.ts:139`, del nucleo, può cadere una volta nel giro completo (A12b).
**Dopo la chiusura, dalla prova sul banco del TD** (30 set 2026, piano 1.27): A13a (#196), A13b (#197) e A13c (#201). ⚠️ **Lo storico
di un training legge la forma delle righe d'audit del nucleo** (`Staff/TrainingHistory.cs`, il solo posto; `TrainingStaffTests.History.cs`
cade se la forma cambia): un cambio al serializzatore di `HubSaveChangesInterceptor` va provato contro quel test, e **al secondo modulo
che vuole uno storico la lettura passa nel nucleo** (piano §9.7). ⚠️ Il design M3 §4.2 non ha ancora la sezione «Storico» (`07` è di
`dalberone`): vale la nota `2026-09-30-lo-storico-di-un-training`.
**M4** (Events): **il design è unito** (`09-design-m4.md`, #180) e **la fase E0 anche** (#184, 29 set 2026): dieci note sulle
decisioni di §17, `10-piano-implementazione-m4.md` con le fasi (M4a E1–E9, M4b E10a–E15b, M4c E16–E17; le fasi del nucleo E1,
E10a–E10e, E15a accanto al modulo) e `HANDOFF-M4.md`. **La cancellazione nasce con M4a** (E8b, decisa da Carmine in chat sulla
#184). ⚠️ **E8a è tolta** (piano 1.25): con la (c) di A12a `ErasureTests` legge già i contesti di ogni modulo abilitato, quindi
`EventsDbContext` appena il modulo è registrato; ne segue che **da E2** (la prima tabella `evt_`, con `cancelled_by`) ogni fase che crea
una colonna di persona scrive la sua riga nella lista del test, o il test cade. `09-…`, `10-…` e `HANDOFF-M4.md` sono corretti nella
PR del piano 1.25; le note di E0 non si toccano. ✅ **E1 è unita** (#200, 30 set 2026, piano 1.27, nota
`2026-09-30-i-tipi-degli-eventi-e-l-ed-sul-banco`): i tipi `rfe`, `rfo`, `mse`, ~~`onlineDay`~~ **`online-day`** nel seme, blu dopo
`event`, e il personaggio dell'ED sul banco e2e (`?as=events`, VID 999005, `IT-EC`, senza casella). ⚠️ **La chiave è `online-day`**
(la chiave di un tipo è uno slug; confermata da Carmine sulla #200), la chiave della traduzione resta `seed.calendarKinds.onlineDay`;
il design e le note di E0 scrivono ancora `onlineDay` e non si toccano. **Il prossimo passo è E2**, lo scheletro del modulo, di
`dalberone`: porta il seme dei `positionGrants` dell'ED, da cui `?as=events` riceve i permessi degli eventi. **M4 la scrive `dalberone`, tutta**, fasi del nucleo comprese (E1,
E10a–E10e, E15a, ognuna una PR a sé con la sua nota): decisa da Carmine in chat il 30 set 2026, nota `2026-09-30-m4-al-collaboratore`;
scartata l'alternativa del nucleo alle sue sessioni di lavoro. `core-guard` giudica ora anche i file degli eventi come suoi, e
`HANDOFF-M4.md` ha la sezione «Per chi prende M4» con quello che le sessioni del maintainer sanno.
Il rapporto è
`decisions/2026-09-25-m2-review.md`. Resta **T21** (l'app Python del validatore), fuori da questo repository; M3 è chiusa
(`HANDOFF-M3.md`, `2026-09-30-m3-review.md`). **Da M2 gli endpoint scritti a mano si contano per famiglia** (Carmine, piano §16.6): il
rapporto di chiusura di M4 porta CRUD a mano non dichiarati 0, al più un'eccezione dichiarata, e ogni endpoint a mano nella sua famiglia
con la sua decisione — le tabelle di `2026-09-25-m2-review.md` e `2026-09-30-m3-review.md` sono il modello.

> **Che cosa ha lasciato T20c** (nota `2026-09-25-le-rifiniture-di-m2`, piano 1.12): Carmine ha preso le quattro raccomandazioni. **Un
> modulo porta i suoi componenti dal manifest**: `ModuleManifest.components` (`{ name, sample }`, facoltativo), composto da
> `app/registry.ts` in `registry.components` con il modulo, mostrato dalla galleria in «Componenti dei moduli» come `flightops.LegGrid`.
> Il campione è `modules/flightops/screens/LegGridSample.tsx`: tre leg d'esempio in un `QueryClient` suo, già pieno, in sola lettura. Un
> componente nuovo di un modulo fa fallire `uiKit.test.ts`, che ne scrive i nomi. **La chiusura di un tour è una voce `deadline`**
> (`Tour.CloseCalendarKind`), il rilascio `tour`: un blocco calendario che filtra solo `tour` mostra solo i rilasci. **Il giro
> completo** è `web/e2e/full/tours-round.spec.ts`, un test solo con tre persone su un tour, che costruisce l'XLSX con la stessa
> libreria dell'editor e fa due voli con `replayFlight` uno dopo l'altro (il secondo sovrascrive le sessioni del pilota: il primo è già
> rivendicato). ⚠️ **La galleria ora ha campi data e ora anche fuori da `SchemaForm`** (le righe di `LegGrid`): uno smoke che cerca un
> campo nella pagina intera lo trova quattro volte — `back-office.spec.ts` ora guarda `[data-ui-kit="SchemaForm"]`. ⚠️ Trovato
> guardando: l'inglese di `legs.totals` diceva «legs flown» di leg da volare. `FORKING.md` era fermo a M0 e ha una sezione sui tour.
> Test locali: unit 660, integrazione 287 (tutta, senza filtro), Vitest 478, smoke 91, giro pieno tutto.

> **Che cosa ha lasciato T20b, la PR del modulo** (piano 1.10; prima la #122, `ErasureRequest.Keep`, nota
> `2026-09-25-le-righe-che-restano-con-il-vid`, piano 1.09): l'eraser dei tour è `People/FlightOpsPersonalData`. Un PIREP **accettato o
> rifiutato** resta con lo pseudonimo, svuotato da `TourRetentionJob.Empty` (ora `internal static`, condiviso) e in più senza callsign,
> sessione del tracker, tracce, esiti e la nota libera di una riapertura (le note della storia che cominciano con `flightops:` sono chiavi e
> restano). Gli altri PIREP, le iscrizioni e le segnalazioni sulle leg vanno via. Un ban **in vigore o futuro** resta intero
> (`request.Keep(ban)`), uno scaduto perde il motivo. Nel front end `memberName(member, t)` dice «persona cancellata» per un VID negativo.
> ⚠️ Nelle liste della coda, delle segnalazioni e dei ban il nome si calcola dentro la query, senza `t`: lì resta il numero. Una
> contestazione ancora aperta la chiude il modulo, respinta (Carmine, nota `2026-09-25-la-contestazione-aperta-di-chi-si-cancella`). ⚠️ **Un worktree non ha
> `tiles/`**: per `pnpm e2e:full` serve un hard link a `tiles/basemap.pmtiles` della cartella principale, o le spec dei tour cadono sui 404
> della mappa. Test: `PirepTests.Erasure.cs`.

**Precedente:** T0–T20a e la PR del nucleo di T20b, più la piccola estensione `ErasureRequest.Keep` (piano **1.09**, nota `2026-09-25-le-righe-che-restano-con-il-vid`: un ban in vigore la usa per restare con il VID, perché il nucleo scrive lo pseudonimo dopo l'eraser del modulo). **Il prossimo passo è la PR del modulo di T20b** (`FlightOpsPersonalData : IPersonalDataEraser`, design §10.0), dopo il merge di quella del nucleo; poi T20c (rifiniture, giro completo, chiusura di M2). T21 (l'app Python del validatore) sta fuori da questo repository e può andare in parallelo.

> **Che cosa ha lasciato T20b, la PR del nucleo** (nota `2026-09-25-la-cancellazione-dei-dati-di-una-persona`, piano 1.08): Carmine ha
> preso le quattro raccomandazioni (pseudonimo negativo per persona, senza tabella; ban in vigore tenuto con il VID; fili aperti dalla
> persona cancellati interi; pseudonimo anche sul lavoro da staff). Il codice sta in **`Core/Privacy/`**: `PersonalDataErasure` (anteprima
> e cancellazione, solo superadmin, mai un superadmin), `IPersonalDataEraser` (la metà di un modulo: cancella o svuota le **sue righe su**
> la persona, e basta), `PersonColumns` (la convenzione: un intero `Vid`, `…Vid` o `…By` nomina una persona; `participants_json` è l'unica
> lista), `PersonColumnRewrite` (lo pseudonimo in ogni colonna così, per ogni contesto: quello di un modulo riscrive i tipi del modulo,
> quello del nucleo i tipi del nucleo), `AuditRedaction` (il walker del JSON dell'audit). L'interceptor ha **`BeginErasure()`**: niente
> timbri, `created_by` riscrivibile, una riga auditata cancellata o svuotata lascia `erased` senza JSON e le sue copie vengono svuotate, una
> riga che cambia solo le persone che nomina non lascia niente. Lo pseudonimo viene da `hub_division_settings → privacy.lastPseudonym`
> (−1, −2, …). Endpoint `GET|POST /api/admin/erasure/{vid}`; pannello `features/admin/erasure/ErasurePanel.tsx` nella pagina dei permessi.
> ⚠️ **Per la PR del modulo**: il modulo non scrive niente per le colonne che seguono la convenzione, ma deve cancellare o svuotare ciò che
> è **sulla** persona (note, testi, voli, tracce, iscrizioni, segnalazioni) e lasciare il ban in vigore; un PIREP modificato si riproietta,
> quindi va controllato che niente riapra un filo. ⚠️ **Trovato**: le notifiche alla casella di un dipartimento su un filo della persona
> ne portano VID (come stringa), oggetto e testo: vanno via come quelle a lei (`AuditRedaction.Mentions`). ⚠️ Il modello di runtime di EF
> non sa `IsTableExcludedFromMigrations` (eccezione a runtime). ⚠️ `ErasureTests.TheColumnsThatNameAPersonAreTheOnesTheErasureKnows` è
> l'elenco delle 77 colonne di persona: una tabella nuova con una colonna così lo fa fallire, e si aggiorna guardandola. Test locali: tutta
> l'integrazione (286), unità, `pnpm lint typecheck test`.

> **Che cosa ha lasciato T20a** (nota `2026-09-25-la-conservazione-dei-tour`, piano 1.07): T20 è **divisa in tre** (Carmine). La
> conservazione sta in `Tours/TourRetentionJob.cs`, il primo del mese alle 04:20 (ora del server): un tour **pronto** chiuso da
> `retentionMonths` (13) — `retentionMonthsLong` (25) se **dura** più di 12 mesi, `TourRetentionJob.RetentionMonths` — perde briefing,
> regole sue, hub e rotazioni, vincoli, vincoli sul callsign e iscrizioni, e i suoi PIREP perdono tracce, esiti, errori non confermati,
> piani, ATC, note. **Restano** tour, leg, PIREP con decisione, errori confermati e storia, ban. Il segno è **`fo_tours.purged_at`**
> (migrazione `AddTourPurgedAt`): `Tour.Visibility` diventa `Staff`, `TourState.IsPublic` risponde no, `Tour.Project` non proietta ricerca
> né calendario, e ogni scrittura risponde `TourState.PurgedKey` (`flightops:errors.tourPurged`: form del tour, stato, leg, hub, rotazioni,
> vincoli, regole, copia delle regole, sottotour nuovi); la riapertura risponde `reviewPurged`. Nel back office la barra del tour mostra un
> avviso al posto delle azioni. ⚠️ **Lo snapshot delle regole non si svuota, si snellisce** (`PirepSubmission.ArchivedSnapshot`): la pagina
> del pilota e quella di validazione leggono da lì i **nomi degli errori confermati**. ⚠️ Un tour **aspetta** (e il log lo conta) finché ha
> un PIREP in coda, in revisione, da modificare o contestato, o una segnalazione d'award in attesa: cancellare l'iscrizione la toglierebbe.
> **Per T20b**: il censimento dei dati di una persona, tabella per tabella, è nella nota §4. Il nucleo **non ha nessun modo** di cancellare o
> anonimizzare un utente, e `hub_audit_log` tiene copie intere delle righe auditate. Test: `PirepTests.Retention.cs`, `TourStateTests`.
> ⚠️ Docker era spento: l'integrazione è girata prima in CI. ⚠️ **Sessioni parallele nella stessa cartella**: il 25 settembre un'altra
> sessione ha cambiato branch nella cartella principale mentre questa lavorava, e un commit è finito sul branch sbagliato. Una fase si fa
> **in un worktree** (`.claude/worktrees/`), mai nella cartella principale.

> **Che cosa ha lasciato T19b** (nota `2026-09-24-il-contratto-dell-agente`, piano 1.05): il contratto dell'agente sta in `Agent/` del
> modulo — `AgentContract` (audience `flightops.agent`, intestazione `Hub-Agent-Contract`, versione 1, il filtro che risponde 400 con
> `accepted`), `AgentDtos` (la versione 1, **suoi**: stati ed esiti come stringhe), `AgentDesk` (coda, lettura, scrittura) e
> `AgentEndpoints`. Il documento per chi scrive un agente è **`docs/agent-contract.md`** (inglese). **Decise da Carmine**: gli esiti
> **non** sono `[Audited]` — la riga porta `by_vid`, `token_id`, `agent_version` (migrazione `AddAgentResultColumns`) — e **un controllo ha
> un solo esecutore**: una chiave che il server esegue (`FlightChecks.ServerKeys`) è 400 `agentCheckKeyServer`. `GET …/agent/contract` è
> aperto a tutti; coda, dettaglio e scrittura chiedono il token e l'intestazione, e ogni PIREP è la domanda all'unico handler (403 sul
> proprio e su un tour non abilitato; 409 `agentNotWaiting` su un PIREP deciso). La scrittura sostituisce per controllo e risuggerisce con
> `FlightChecks.Suggest` gli errori di **tutti** i controlli falliti, **senza toccare il PIREP**. La pagina di validazione dice «dall'agente
> di X, versione Y» (`ReviewCheckDto.By`, `AgentVersion`); il form di `/me/tokens` mostra la parola del modulo (`audienceWordKey`).
> ⚠️ **Il login di prova dell'integrazione non scrive `last_login_at`**: il seme dei test dei PIREP lo scrive, se no un token risponde
> `signInAgain`. ⚠️ **Corretto**: il PIREP non è `[Audited]` (è `IAuditable`; la storia è `fo_pirep_events`) — la frase «PIREP e tour
> compresi» qui sotto vale per i tour. Test: `PirepTests.Agent.cs` (validatore 780085 con un grant), e2e `full/tours-agent.spec.ts`
> (token dalla pagina, un contesto con il solo token come la `curl`, esito sulla pagina).

> **Che cosa ha lasciato T19a** (nota `2026-09-24-i-token-personali`, piano 1.04): T19 è divisa — **T19a il nucleo, T19b il modulo**.
> **I token** stanno in `Core/Auth/PersonalTokens.cs` (entità, catalogo delle audience, `PersonalTokens` con le regole),
> `PersonalTokenAuthentication.cs` (lo schema `HubToken`, `PersonalTokenPolicy`) e `PersonalTokenEndpoints.cs` (`/api/me/tokens`). **Per T19b**:
> il modulo dichiara `TokenAudiences => [new("flightops.agent", TourPermissions.Validate)]` e la parola `tokenAudiences.agent` nei suoi due file
> di lingua; il gruppo `/api/flightops/agent` chiede `RequireAuthorization(PersonalTokenPolicy.For("flightops.agent"))`, e **ogni riga si chiede
> all'unico handler con la riga in mano** (`IAuthorizationService.AuthorizeAsync(principal, pirep, Tours.Validate)`), come fa `SampleModule`
> con `AgentDecidePattern`. Una scrittura del programma è auditata con `hub_audit_log.token_id` **solo** se l'entità è `[Audited]`:
> `fo_check_results` oggi non lo è. Le decisioni già prese per T19b: DTO dell'agente suoi e versionati, esiti solo su `Queued`/`InReview`
> (409), 400 con le versioni accettate senza `Hub-Agent-Contract`. La guardia contro le richieste da altri siti lascia passare
> `Authorization: Bearer`: la `curl` non manda `X-Requested-With`. ⚠️ **Trovato e corretto**: i contesti dei moduli non mappavano
> `hub_audit_log`, quindi **nessuna riga `[Audited]` di un modulo aveva audit** (i tour compresi; il PIREP non è `[Audited]`, vedi T19b); ora `ModuleDbContext` la mappa, fuori
> dalle migrazioni del modulo (la migrazione vuota `MapAuditLog` dei tour aggiorna lo snapshot). ⚠️ In produzione non c'è ancora nessuna
> audience: fino a T19b `/me/tokens` dice «nessun programma» e il link sotto `/me` non compare. Nei test: VID `780091–780094`,
> `PersonalTokenTests`, l'audience `sample.agent` del modulo di prova.

> **Che cosa ha lasciato T18** (nota `2026-09-24-i-controlli-sulle-tracce`, piano 1.03): i controlli sulle tracce stanno in
> `Checks/TrackChecks.cs` (`DisconnectionsCheck`, `ParkingCheck`, `Speed250Check`, `SimRateCheck`, `MaxAltitudeCheck`,
> `LandingAtArrivalCheck`, `TakeoffFromThresholdCheck`, `VmcCheck`) e il METAR si legge in `Checks/MetarReading.cs`. **Il contesto**
> (`FlightCheckContext`) ha ora, come proprietà `init` con un valore vuoto di partenza, `DiversionIcao`, `Airports`, `Runways`, `Metars` ed
> `Exemptions`, e `ExpectedArrival(flight)`: **T19 non deve toccarli** — i controlli dell'agente arrivano già fatti, con `ran_by = Agent`.
> `TrackLines.PerFlight` è la forma delle righe per volo (fine, fallita, non giudicabile). **`maxAltitude`** è una chiave nuova del catalogo
> (`maxFeetI|V|Y|Z`). **Le tarature decise**: `thresholdToleranceMeters` 150, `durationFixedMinutes` **15** (era 20). **Le fixture**:
> `airports-corpus.json` e `metars-corpus.json`; `FlightCheckTests.Context(report)` le mette nel contesto, e `TrackCheckTests` lo usa.
> ⚠️ **IVAO mescola metri e piedi** nella lunghezza delle piste (`IvaoRunway.LengthMetres`): il filtro della pista più lunga dei tour `Open`
> la legge, da guardare a parte. ⚠️ La velocità indicata è **stimata senza vento**: l'evidenza lo dice sempre.

> **Che cosa ha lasciato T17** (nota `2026-09-24-il-motore-dei-controlli`, piano 1.02): il motore sta in `Checks/` del modulo.
> **`IFlightCheck`** ha `Key` ed **`Evaluate(context, parameters)` puro e sincrono**: un controllo di T18 è una classe in più, registrata
> come singleton in `FlightOpsModule`, con i campi dei suoi parametri **solo** in `CheckCatalog.Fields` (e la metà TypeScript in
> `CHECK_PARAMETERS`); la risposta è `CheckVerdict` con righe `EvidenceLine.Of("chiave", ("nome", "valore"))` → `flightops:evidence.chiave`
> nei due file del modulo. **Il contesto** (`FlightChecks.ContextAsync`) ha già le **tracce decodificate** di ogni volo (`CheckedFlight.Track`)
> e il volo con decollo e atterraggio: T18 ci aggiunge **meteo** (`WeatherArchive`), **piste** (`IRunwayDirectory`) ed **esenzioni**
> (`PirepSubmission.Atc`). Gli esiti vanno in `fo_check_results` (unici per PIREP, controllo, `ran_by`); gli errori con la `check_key` di un
> controllo fallito diventano righe **suggerite e non confermate** di `fo_pirep_errors`, e la decisione tiene `confirmed`. Girano **dopo
> l'invio** (dopo il meteo) e con **`FlightCheckJob`** ogni dieci minuti su chi ha `checks_ran_at` più vecchio di `queued_at`. **Le fixture
> del corpus**: `tracker-reports-780002.json` (PIREP → sessione), `tracker-sessions-780002.json` e i piani e le tracce di 15 sessioni;
> `FlightCheckTests.Context(report)` legge un PIREP del corpus come lo rilegge il motore — **T18 ci scrive i suoi esiti attesi** (nota
> `2026-09-24-i-controlli-dai-pirep-veri` §5: 877464 `speed250` e `parking`, 877596 e 877187 `speed250`, 877196 `simRate`, 880159
> `disconnections` e `landingAtArrival` che **passano**). ⚠️ **Il lettore del tracker** prende ora `updatedAt` come momento di una revisione
> (le revisioni condividono `createdAt`). ⚠️ `equipment` non ha più `letters`: `lettersI|V|Y|Z`, `transponderI|V|Y|Z`, `highLevelLetters`
> (W, J1), `highLevelFl` (285). ⚠️ Il giro `full/tours-review.spec.ts` ha una regola `flightRules` solo V che il volo registrato non passa.

> **Prima di T17** (nota `2026-09-24-i-controlli-dai-pirep-veri`, piano 1.01, solo documenti): Carmine ha fatto guardare che cosa trovano
> oggi i controllori nel sistema dei tour in uso (45 PIREP, 363 commenti). T17 prende **tre controlli in più** (`flightRules`,
> `planAtTakeoff`, `flightPlanForm` con l'impostazione dei paesi per SID e STAR nella rotta), `equipment` con le **lettere per regola di
> volo** (W solo sopra FL285) e l'alternato uguale alla destinazione; T18 prende `maxAltitude`; T21 i livelli volati. ⚠️ **Il primo
> lavoro di T17** è registrare come fixture i PIREP della nota §5 finché il tracker IVAO li ha (circa tre mesi dal volo). ⚠️ In apertura
> chiedere a Carmine se, oltre a W, altre lettere hanno una condizione.

> **Che cosa ha lasciato T16** (nota `2026-09-24-il-meteo-salvato`, piano 1.00): il meteo dei tour sta in `Weather/` del modulo —
> `WeatherArchive` (aeroporti guardati, salvataggio senza doppioni, scarico all'invio, cancellazione, meteo della pagina di validazione),
> `WeatherBulletin` su `fo_weather_reports`, `WeatherJob` (minuti 5 e 35) e `WeatherRetentionJob` (03:50 UTC). **`weatherRetentionDays`
> non è un'impostazione**: è la `report_window_days` più lunga dei tour che prendono PIREP (`RetentionDaysAsync`). **Per T17/T18**: il
> contesto dei controlli legge il meteo da `fo_weather_reports` con `WeatherArchive.Window(pirep)` e `Airports(pirep)`; `vmc` usa il METAR
> più vicino all'ora di decollo e di atterraggio, e senza METAR è `Unavailable`. La pagina di validazione ha `review.weather` (per
> aeroporto: ruolo, finestra, `metars`, `tafs` con la fonte) al posto di `weatherAvailable`; `checksAvailable` resta falso fino a T17.
> ⚠️ **Nei test d'integrazione nessuno chiede il meteo vero**: `HubWebApplicationFactory` registra un `WeatherDouble` vuoto, e
> `PirepTests` gliene dà uno suo (`_weather`). ⚠️ `ReadyTourAsync` accetta ora `releasedDaysAgo` e `reportWindowDays`.

> **Che cosa ha lasciato T15b** (nota `2026-09-24-le-pagine-delle-persone`, piano 0.99): le pagine delle persone stanno in
> `screens/people.tsx` — `/staff/tours/validators` (selettore d'anno `?year=`, «togli» su ogni abilitazione, «aggiungi validatore»),
> `/staff/tours/pilots` (un campo VID, Carmine) e `/staff/tours/pilots/{vid}` (la rotta è `$id`, come le altre del modulo),
> `/staff/tours/bans` e `/staff/tours/bans/{id}` (`?vid=` scrive il pilota e fa tornare alla sua pagina); tre voci di menu con
> `Tours.ViewPilots`. **`MyTours`** (`People/MyTours.cs`) è l'unica risposta a «i tour di questo pilota», letta dal blocco
> **`flightops.myTours`** e da **`GET /api/flightops/my-tours`**; il componente dei riquadri la chiede quando c'è un login e ci disegna
> sopra `ProgressLine` (barra `Progress` di Atmosphere, misura, prossima leg) — il riquadro del server resta uguale per tutti. Le
> funzioni pure sono `screens/progress.ts`. ⚠️ I conteggi dei blocchi scritti nei test sono ora **38** (`uiKit.test.ts`) e **13**
> (`DataBlockEndToEndTests`). ⚠️ Il blocco `myTours` **non** è su `/me` da sé: `/me` parte con il saluto (D3) e ce lo mette chi ne
> compone la dashboard. Il giro è `full/tours-people.spec.ts` (il «fatta quando» di T15: tour con award → leg volata → accettata →
> «completato» sul riquadro → coda degli award → assegnato; più validatori, pilota per VID, ban tolto spostandone la fine).

> **Che cosa ha lasciato T15a** (nota `2026-09-23-completamento-validatori-piloti-ban`, piano 0.98): T15 è divisa — **T15a il server,
> T15b le pagine**. **T15b legge**: `GET /api/flightops/validators?year=` (`ValidatorsDto`: per validatore `member`, `allTours`,
> `tourIds`, `suspended`, `accepted`/`rejected`/`toModify`; per tour i conteggi per VID), `POST /api/flightops/validators`
> (`{ vid, tourId|null }`, 204 o `ProblemDetails` su `vid` — `errors.grant.notStaff` — e `tourId`), `DELETE
> /api/flightops/validators/{vid}?tourId=` (204/404); `GET /api/flightops/pilots/{vid}?year=` (`PilotPageDto`: categorie ed errori con
> `inYear`/`ever`, voli con chi ha deciso, contestazioni, fili, ban, tour con `done`/`target`/`unit`, `canBan`); `/api/flightops/bans`
> (lista e form generati, niente delete). Le voci di menu non ci sono ancora (sono delle pagine). **Il blocco `flightops.myTours` è
> tutto di T15b**: il contenuto è deciso nella nota §3.4 (tour iniziati visibili con la misura di `PilotProgress` e la prossima leg,
> PIREP `ToModify`, fili `Answered` dei tour, leg accettate, **minuti volati** dal tracker, tour completati di primo livello); il
> provider si scrive in `People/` come `OpenIssuesProvider`, con i conteggi dei blocchi nei due test (`uiKit.test.ts` 37,
> `DataBlockEndToEndTests` 12) che salgono di uno. **L'avanzamento sui riquadri** di `/tours` per un pilota (piano 0.90, design §8.1) è
> di T15b: `PilotProgress.OfAsync(tour, vid, null)` dà la misura. ⚠️ **Un grant scritto butta fuori la sessione di chi lo riceve**
> (401, il login rimette i permessi nuovi): nel giro, il validatore aggiunto rientra. ⚠️ L'award di un tour deve esistere
> (`flightops:errors.awardUnknown`). Nei test: VID `780089–780090` (formatori `IT-T87`/`IT-T88`), `PirepTests.People.cs`, i sottotour si
> cancellano prima del contenitore.

> **Che cosa ha lasciato T14b** (nota `2026-09-23-contestazioni-chiarimenti-segnalazioni`, piano 0.97): il modulo usa i fili di T14a.
> **La contestazione**: `Pirep.DisputeStatus` (`Open`, `Upheld`, `Dismissed`) e le sue colonne; `Pirep` è `IProjectable` e apre il filo
> nella sua transazione (`PirepDisputes.OpenAsync`, `Threads/`); la decide solo chi ha `Tours.ReopenDecisions` e non ha deciso il
> PIREP, con una risposta che entra nel filo; accolta torna `Queued`, respinta blocca con la tolleranza da `DisputeDecidedAt`; con una
> contestazione aperta «riapri» non c'è. **Il chiarimento**: `/tours/{slug}/ask`, riferimenti `pirep:`/`leg:`/`rule:{tour}:{regola}`
> risolti da `FlightOpsReferences`. **Le segnalazioni**: `fo_leg_issues`, `/staff/tours/issues`, mail alla sola casella. **Il blocco**
> `flightops.openIssues`. **Per T15**: la pagina del pilota (§8.7) ha già i numeri delle contestazioni nel profilo di validazione
> (`PilotProfileDto.DisputesOpen/Upheld/Dismissed`, per tour) da estendere a tutti i tour; `myTours` elenca i chiarimenti con risposta —
> i fili del pilota sono `hub.ContactMessages` con il filtro del nucleo (il mittente li vede), come fa `PirepDisputes.ThreadsAsync`. ⚠️
> **Il banco ha tre persone**: `/e2e/signin`, `?as=pilot` (999002, con Mailpit) e `?as=assistant` (999003, `IT-FOAC`, senza indirizzo).
> ⚠️ Il catalogo del server appiattisce i namespace: dal C# una chiave del modulo si scrive `threads.x`, non `flightops:threads.x`.

> **Che cosa ha lasciato T14a** (nota `2026-09-23-i-fili-dei-contatti`, piano 0.96): T14 è divisa — **T14a il nucleo, T14b il modulo**.
> Un messaggio di contatto è un **filo**: `ContactMessage` (`Kind`, `ParticipantsJson`, `SourceModule`/`SourceId`), `ContactReply`,
> `ContactReference`, il servizio `ContactThreads` (`Content/ContactThreads.cs`). **T14b usa**: per la contestazione, una
> `ThreadOpeningProjection(ContactKinds.Dispute, Department.FOD, …, senderVid: pilota, participantVids: [validatore], references)` nello
> snapshot del PIREP quando passa a contestato — il writer apre il filo **una volta sola** per `source_module, source_id, kind` e non lo
> tocca più — e **dopo il salvataggio** `ContactThreads.NotifyOpenedAsync(id)` per le mail; per il chiarimento, `POST /api/contacts`
> con `kind: "clarification"` e `references: [{ sourceModule: "flightops", sourceId: "pirep:12" }]`; un **`IContactReferenceResolver`**
> dei tour (etichetta, link **per chi legge**, partecipanti — il validatore di un PIREP) registrato in `FlightOpsModule.ConfigureServices`.
> Il filo si legge con `GET /api/contacts/{id}/thread` e si risponde con `POST …/replies`, da tutte e due le parti; `/me/contacts` è la
> lista del membro (mittente **o** partecipante). Il componente è `MessageThread`. ⚠️ Il prossimo `migrations add` di `FlightOpsDbContext`
> porterà nello snapshot le due tabelle dei contatti **escluse**: è lo scarto innocuo già visto in T4b. Nei test: VID `670011–670019`, il
> risolutore di prova `SampleReferenceResolver`, il giro `full/contacts.spec.ts`; `mailFor` sta in `full/bench.ts`.

> **Che cosa ha lasciato T13b** (nota `2026-09-23-le-pagine-della-validazione`, piano 0.95): le pagine sono `screens/review.tsx`
> (`/staff/tours/review` con `?tour=` e `?decided=true`, `/staff/tours/review/{id}`) e le funzioni pure `screens/reviewing.ts`; il blocco
> `flightops.reviewQueue` (per tour) è `ReviewQueueProvider` + `blocks/reviewQueue.tsx`. `RouteMap` ha `tracks`. Una preferenza si legge
> con `preferenceQuery(key)` di `features/me/queries.ts`. **Il banco ha due persone**: `/e2e/signin` (il WM) e `/e2e/signin?as=pilot`
> (VID 999002, senza posizioni, indirizzo `bench-pilot@bench.test`), e **Mailpit** (servizio della CI; in locale quello di
> `docker-compose.yml`): una spec legge le mail da `http://127.0.0.1:8025/api/v1/messages`. **T14** aggiunge alla coda la colonna
> «contestato» e alla pagina i contatori delle contestazioni. ⚠️ Per **T15**: un validatore con il solo grant e senza posizioni staff
> non entra in `/staff`.

> **Che cosa ha lasciato T13a** (nota `2026-09-23-la-validazione`, piano 0.94): T13 è divisa — **T13a il server, T13b le pagine**.
> Tutto sta in `Review/`: `PirepReview` (pagina, presa, rilascio, decisione, riapertura, suggerimento, tracce, mail), `ReviewEndpoints`,
> `ReviewSuggestion` (pura), `ReviewDigestJob`; le tracce in `Pireps/` (`TrackCodec`, `TrackRetentionJob`, `fo_pirep_tracks`).
> **T13b legge**: la coda `GET /api/flightops/review/queue` (lista generica: `filter[tourId]`, `filter[open]`, `sort=queuedAt|tourId`,
> ogni riga con `canTake` e `isOwn`); l'ordine è la preferenza `flightops.reviewQueueOrder` (`date` | `tour`) → `sort`; la pagina
> `GET /api/flightops/review/{id}` (`ReviewDto`: volo con **tutte** le revisioni del piano e quella al decollo, regole congelate,
> tabella degli errori con i conteggi, suggerimento, profilo del pilota, storia con i nomi, `actions` con cosa può fare chi guarda,
> `weatherAvailable`/`checksAvailable` falsi fino a T16/T17); le tracce `…/tracks` (per volo, `points` nullo se non c'è o è già
> cancellata); **il suggerimento mentre si spuntano gli errori** `…/suggestion?errorIds=` — **non** si ricalcola nel browser; i passi
> `POST …/take|release|decide|reopen` rispondono con la pagina aggiornata, 403 se non tocca a chi guarda, 409 se è cambiata.
> Il blocco `flightops.reviewQueue` è **tutto** di T13b (le due metà). ⚠️ **Il nucleo** ha quattro estensioni: `[AlsoWrittenWith]` nella
> rete dell'interceptor, `IModule.NotificationTypes` (le parole di un tipo del modulo nel suo file: `mail.{tipo}` e
> `notifications.{nome}`), `IPermissionHolders`, e la lista generica che ordinando per una colonna tiene dentro l'ordine di default.
> Nei test: VID `780085–780087`, i test della validazione in `PirepTests.Review.cs` (la classe è `partial`).

> **Che cosa ha lasciato T11b** (nota `2026-09-23-il-form-del-pirep`, piano 0.92): il form è `screens/report.tsx` a
> `/tours/{slug}/report` (`?leg=`, `?report=` per correggere), le funzioni pure in `screens/reporting.ts`, la pagina del tour in
> `screens/public.tsx` con i colori del pilota e «I tuoi report». **T12** aggiunge al form gli ATC contattati e le esenzioni: una
> sezione fra il volo e i dettagli, e i campi nuovi del `PirepWriteDto` — un rifiuto su un campo che non è del form dei dettagli
> va in `splitRefusal`, altrimenti non si vede. ⚠️ Un modulo ha ora **tre aree** di rotta: `public`, `member` (dietro il login),
> `staff`. Nel giro e2e un volo del tracker si ottiene con **`replayFlight`** (`e2e/full/replay.ts`): **T13** lo userà per mettere
> un PIREP in coda prima di validarlo. Il banco accumula un tour nascosto per ogni giro di `tours-report.spec.ts`.

> **Che cosa ha lasciato T11a** (nota `2026-09-23-il-pirep`, piano 0.91): T11 è divisa — **T11a il server, T11b il form**. Tutto sta
> in `Pireps/`. **Le tre domande** di ogni tipo sono `TourRules.Of(tour, legs, hubs, rotations, reports, at, graceHours)` → colore di
> ogni leg (`Todo`, `Done`, `Pending`, `Locked`: **i quattro stati di `RouteMap`**), le volabili, la prossima, finito; il perché di un
> no è `TourRules.Refusal`. `Open` è `OpenRules` (filtri, sequenza, `Progress` dell'obiettivo), i limiti `DailyLimits`. Tutte pure:
> **T11b non ricalcola niente nel browser**, legge `GET /api/flightops/tours/{id}/reports/mine` (colori, volabili, prossima, finito,
> `blocked` con la chiave del perché, l'obiettivo di un `Open`, i PIREP del pilota). Il form ha **tre verbi**: `…/reports/sessions`
> (`?legId=`, o `?departure=&arrival=` per il volo dopo una deviazione; **503** quando il tracker non risponde, che non è «nessun
> volo»), `POST …/reports` (`PirepWriteDto`: `legId`, `sessionIds` — uno, o due in una deviazione con `diversionIcao` e
> `diversionReason` —, SID/STAR/IAP, note), e per il pilota `/api/flightops/reports/{id}` (lettura, `PUT` per correggere un «da
> modificare», `POST …/withdraw` da `Queued`). Ogni rifiuto è un `ProblemDetails` sul campo: `tour` (ban, rating, «da modificare» in
> sospeso, tour chiuso), `legId`, `sessionIds`, `sid`/`star`/`approach`, `diversionIcao`. **L'hub si sceglie volando** e **la
> partenza è il primo PIREP non ritirato** (Carmine): nessun passo «scegli». ⚠️ **Il nucleo**: la rete dell'interceptor ora lascia
> all'interessato di una riga `ISubmittedByMembers` + `IHasStakeholder` modificarla — **T13 troverà lo stesso muro** con i validatori
> abilitati (hanno `Tours.Validate`, non `Tours.Edit`) e deve estendere la regola con la sua nota. `IAircraftTypeDirectory` ha
> `WakeCategoriesAsync`. Nei test: VID `780082–780084`, slug `fo-test-pirep-…`, e un **tracker finto** in `PirepTests`
> (`FlightShelf` + `TrackerDouble`): le fixture registrate sono di giugno e nessuna finestra le raggiunge — **per il «fatta quando» di
> T11b in sviluppo** serve un volo vero recente di Carmine o un tracker finto anche lì.

> **Che cosa ha lasciato T10** (nota `2026-09-22-il-pubblico-dei-tour`, piano 0.90): il pubblico dei tour è
> `Tours/PublicTours.cs` — **un servizio solo**, letto dai due verbi anonimi (`GET …/tours/public`, `…/tours/public/{slug}`) e dal
> blocco `flightops.tourCards`. Che cosa vede un visitatore lo dice **`TourState.IsPublic`** e nient'altro: la colonna della
> visibilità non può seguire l'orologio, quindi il rilascio si chiede lì; allo staff quei due indirizzi rispondono **quello che
> risponde a un visitatore**. **T11** aggiunge i colori del pilota sulla mappa (`RouteMap` li ha già tutti e quattro: `todo`,
> `done`, `pending`, `locked`) e «Invia il report» sulla pagina; i **callsign suggeriti** sono `leg.callsigns`, e il primo è quello
> che va a SimBrief (`simbriefUrl` in `screens/public.tsx`, `ITY123` → `airline=ITY&fltnum=123`).
> La mappa è `shared/ui/RouteMap.tsx` (**non** nel modulo: non sa che cosa sia un tour) con `greatCircle.ts`; la base del mondo è
> `tiles/basemap.pmtiles`, **fuori dal repository**, servita da `/tiles` con `Range` ed `ETag` forte — si rifà con
> `node tools/basemap.mjs` e ⚠️ **le build di Protomaps durano una settimana**, quindi la data va passata. Senza l'archivio la
> mappa disegna comunque le tratte su un fondo neutro. Due estensioni: `BlockRegistration.propertyLabels` (le etichette delle
> proprietà di un blocco di modulo) e **`IModule.ReservedSegments`** — ⚠️ un modulo con una pagina pubblica **deve** dichiarare il
> suo primo segmento, o una pagina con quel nome si salva e diventa irraggiungibile. Nei test: VID `780080`, slug
> `fo-test-public-…`; i conteggi dei blocchi sono ora **35** (galleria) e **10** (Data).

> **Che cosa ha lasciato T9** (nota `2026-09-22-regole-ed-errori`, piano 0.89): `fo_rules` (generali con `tour_id` nullo, del tour,
> emendamenti con `amends_rule_id`), `fo_errors`, `fo_rule_errors`, in `Rules/`. **Le regole in vigore** di un tour sono
> `EffectiveRules.ForTourAsync(tour)` — una sola funzione, pura in `Compose`: **T10** le mostra sulla pagina pubblica (oggi il verbo
> `GET /api/flightops/tours/{id}/effective-rules` è del back office, con `Tours.View`: la pagina pubblica ne vuole uno suo), **T11** le
> congela nello snapshot. Un emendamento salva **solo** i parametri che cambia (eredita gli altri, Carmine): lo snapshot deve copiare
> i parametri **composti**, `EffectiveRule.Parameters`, mai `parameters_json` della riga. I campi e i valori di partenza dei controlli
> sono `CheckCatalog` (le chiavi di §6.4 più le due dell'agente): **T17** li legge da lì. `thresholdToleranceMeters` resta
> un'impostazione. Il primo **blocco di un modulo**, `flightops.errorCatalog` (manifest in `web/src/modules/flightops/blocks/`,
> descrittore letterale in `FlightOpsModule.Blocks`), **non ha proprietà**: ⚠️ il form delle proprietà di un blocco prende le etichette
> da `blocks.<tipo>` nel namespace del nucleo, quindi **T10** (`tourCards`, con proprietà) deve estendere `BlockRegistration` con il
> prefisso delle etichette del modulo. `KindPicker`, `TabList` e `ShapeFormPage` sono esportati da `screens/shape.tsx`, `useRowId` sta
> in `hooks.ts`. Nei test: VID `780078–780079`; i conteggi dei blocchi sono 34 (galleria) e 9 (Data).

> **Che cosa ha lasciato T8** (nota `2026-09-22-l-import-delle-leg`, piano 0.88): l'import delle leg da XLSX/CSV, letto nel browser con
> **SheetJS 0.20.3 dal tarball del CDN** (non da npm: si aggiorna a mano, Dependabot non la vede). Il confronto è `Legs/LegImport.cs`,
> puro; due verbi nell'eccezione dell'editor delle leg. **Sul file vero del FOD** (la cartella dei tour 2027): la leg ha ora **più
> callsign e numeri di volo suggeriti** (`callsigns_json`, `flight_numbers_json`, migrazione `AddLegSuggestions`; `real_callsign` e
> `flight_number` non si scrivono più e vanno tolte in una release successiva), l'intestazione si cerca nelle prime righe, le righe che
> non sono leg si rifiutano (il FOD pulisce il foglio). ⚠️ **T10 e T11** mostrano i callsign suggeriti: quale va a SimBrief si decide lì.

> **Che cosa ha lasciato T7c** (nota `2026-09-22-il-tour-open`, piano 0.87): `fo_tour_constraints` è la quarta risorsa del motore in
> `Shape/ShapeEndpoints.cs`; i parametri di obiettivi e vincoli hanno **un catalogo solo**, `Shape/OpenCatalog.cs` (campi, limiti,
> normalizzazione, regole fra campi), e l'esistenza di aeroporti, paesi e FIR la chiede `OpenParameterCheck` al nucleo
> (`IAirportDirectory.KnownCountriesAsync`, `IFirLocator.KnownAsync`). **T11** verifica i vincoli su un volo: legge lo stesso catalogo,
> non ne scrive un altro. L'obiettivo si salva con il tour (`useSaveTour({ values, goal })`). Nel frontend `KindPicker`
> (`screens/shape.tsx`) è «tipo, poi i suoi parametri» fatto di due `SchemaForm`: **T9 lo riusa** per il form della regola con i
> parametri del controllo scelto, prima di pensare a estendere il generatore. ⚠️ A 400 px le pagine dello staff sono schiacciate
> (la barra laterale non si chiude): non è di T7c, è segnalato a parte.

> ## ⚠️ Prima di tutto, per la chat che riprende: le fasi T
>
> **Per la chat che aprì T7c, in quest'ordine**: leggere questo riquadro; poi `06-piano-implementazione-m2.md` parte C, la tabella, la
> sezione **T7** (la divisione, **T7b «Com'è andata»** e il perimetro di **T7c**); poi `decisions/2026-09-21-la-forma-dei-tour.md` e
> design §2.6.1. Branch `m2/t7c-open` da `main`, **dopo** il merge di T7b. T7c migra `FlightOpsDbContext` (`fo_tour_constraints`):
> **non** in parallelo con T8.
>
> **Che cosa ha lasciato T7b** (nota `2026-09-21-la-forma-dei-tour`, piano 0.86): hub, rotazioni e vincoli sul callsign sono **tre
> risorse del motore** (`Shape/ShapeEndpoints.cs`) con liste e form generati (`screens/shape.tsx`): **T7c fa lo stesso** per
> `fo_tour_constraints`. Una riga figlia implementa **`ITourChild`** e prende la cura del tour con **`CrudOptions.BeforeAuthorize`**
> (`TourChildren.AdoptAsync`); `TourSaving.KeepTheRowsWithTheTourAsync` la fa seguire — T7c aggiunge lì la sua tabella. Una scrittura di
> una riga di un tour **pronto** passa i controlli con `TourChildren.StillReadyAsync(tour, parts => …)`; i controlli sono
> `TourShape.Problems(tour, TourParts, …)`, dove T7c aggiunge l'obiettivo e i filtri. I **sottotour**: date in vigore nelle colonne di
> sempre, `release_from_parent`/`close_from_parent` dicono quali sono del padre; proiettano solo i file; `filter[parent]` sulla lista dei
> tour (default `none`). Il **callsign** si decide con `CallsignRules.Judge` (Allow più vicino, Deny sommati): lo usa T11. Nel frontend
> le schede sono `hubs`, `subtours`, `callsigns` in `tourEditorSearchSchema`; `LegGrid` ha la colonna «Rotazione» sui tour `Hub`. Nei
> test: VID `780073–780075`; ⚠️ una leg non può più avere un `rotation_id` inventato (chiave esterna).
>
> **Che cosa ha lasciato T7a** (nota `2026-09-18-le-leg-dei-tour`, piano 0.85): `fo_legs` (`Legs/Leg.cs`) con coordinate congelate da
> **`IAirportDirectory`** (nucleo, `/api/reference/airports`) e GCD (`GreatCircle`); `kind`, `rotation_id`, `seq_in_rotation` esistono e
> **li scrive T7b**. **Le righe figlie copiano la maschera del tour** (`LegBook.ApplyAsync`; `TourSaving` la ricopia quando cambia): un
> hub, una rotazione, un vincolo di T7b fanno lo stesso. I controlli di forma sono **`TourShape.Problems`** (funzione pura, unit test per
> tipo): T7b ci aggiunge rotazioni di `size` leg dall'hub all'hub, `Container` con almeno due sottotour, `Open` con il suo obiettivo.
> Gli endpoint delle leg sono sei verbi a mano (`Legs/LegEndpoints.cs`, `LegRequest`), ognuno risponde con la griglia intera;
> **la rotazione si ritira e si ripristina intera** già oggi (sul `rotation_id`). `ITourReports.LegsWithReportsAsync` risponde «nessuna»
> fino a T11. Gli aerei consentiti sono `AllowedAircraftCheck` (tipi e gruppi, tour e leg). Nel frontend `screens/LegGrid.tsx` (nel
> modulo, **non** in `catalog.ts`: la galleria non importa da `modules/`, lo dice T20) e la scheda `?tab=legs` (solo per i tipi con leg).
> `ConfirmDialog` ha `onOpenChange` e `confirmDisabled`. Nei test: aeroporti di prova in `FoTestAirports` (integrazione, `XFA1–3`) e
> `addLeg`/`benchAirports` nel banco e2e. ⚠️ **Un tour di un tipo con leg non è più «pronto» senza una leg**: ogni test che segna pronto
> un tour ne aggiunge una.
>
> **Che cosa ha lasciato T6b**: l'editor di un `BlockDocument` è **`features/content/BodyEditor.tsx`** — un corpo entra (`initial`), ogni
> cambiamento esce (`onChange`); il padrone mette i suoi pulsanti con `toolbar(tools)`, i suoi avvisi con `header`, i suoi campi con
> `pageProperties`. `ContentEditor` lo usa e fa quello che faceva; il tour lo monta nella scheda «briefing» (`?tab=briefing`), salvata
> con `useSaveTour({ values, briefing })`. Le schede del tour sono le `Tabs` di Atmosphere controllate da `?tab=` in
> `tourEditorSearchSchema`: **T7 e T9 aggiungono lì la loro**. Il percorso di un problema dentro un corpo si legge con
> `useBodyPathDescription` (`features/content/bodyPath.ts`). **Tre scelte piccole, confermate da Carmine** (in `06` §T6b):
> salvataggio a pulsante, blocco interattivo non offerto nel briefing, interruttore vivo/congelato nascosto dove niente cattura
> (`BodyEditor` → `captures`).
>
> **Che cosa ha lasciato T6a** (nota `2026-09-16-i-tour-nel-back-office`, piano 0.84): `fo_tours` con tutte le colonne del design §1.2;
> lo stato calcolato in `TourState` (`Of`, `IsPublic`, `NeedsOwnDailyLimit`); le regole in `TourSaving` e `TourReadiness` (T7 aggiunge lì
> i controlli sulle leg); i verbi `/status`, `/ready-problems`, `/from-template/{id}`, `/{id}/save-as-template`; `TourCopy.Settings` (T7 e
> T9 aggiungono vincoli e regole alla copia); `ITourReports` che risponde no (T11 lo sostituisce); `TourReleaseJob` ogni quarto d'ora. Nel
> nucleo: `ProjectionRefresh`, l'orologio in `ProjectionContext`, `CrudOptions.DeletePolicy`, le funzioni SQL nei contesti dei moduli, e
> `SchemaForm` che legge un numero vuoto come «nessun numero». Il briefing lo scrive T6b (sopra).
> **Le schermate**: `web/src/modules/flightops/screens/tours.tsx` (liste, editor, i due form dei template), aiuti in `screens/hooks.ts`. Due punti aperti da portare a Carmine in T6/T7 sono sotto («Due cose che T1 lascia aperte»).
>
> **Che cosa ha lasciato T5** (nota `2026-09-16-impostazioni-dei-moduli`): il modulo `flightops` esiste — progetto, contesto, `Initial`,
> permessi `Tours.*`, `positionGrants` del FOD (applicati grant per grant anche a un DB già avviato), profili e gruppi di aerei, e le
> **impostazioni** lette dal codice del modulo con `ModuleSettingsStore.GetAsync<FlightOpsSettings>("flightops")`. Una schermata di
> staff del modulo si aggiunge come rotta del manifest con `area: 'staff'`; il campo di un tipo di aereo è la proposta chiusa di
> `screens/aircraft.tsx` (`useTypeSuggestions`). Una tabella nuova del modulo è una migrazione di `FlightOpsDbContext`. Docker Desktop di solito è spento:
> chiedere a Carmine di accenderlo se servono i test d'integrazione in locale, altrimenti li esegue la CI.
>
> **Che cosa ha lasciato T4a, e serve a chi arriva**: una riga di modulo **proietta davvero** (ricerca, più voci di calendario, award, usi dei
> file) e un contesto che non mappa le tabelle **lancia**; una riga non pubblicata tiene solo gli usi dei file; il tour dichiarerà banner e
> immagini con `MediaUseProjection(mediaId, closeAt + 1 mese)` e il job `media-expiry` farà il resto; `CrudOptions.ToListPage` esiste per una
> lista che mostra un fatto di altre tabelle. Il modulo di prova ha `SampleEvent` (`smp_events`) per provarlo.
>
> **Che cosa ha lasciato T4b** (nota `2026-09-16-award-e-preferenze`): gli award nel nucleo — catalogo del dipartimento
> (`Awards.View`/`Awards.Edit`), coda e registro dietro `Awards.Assign` globale, schermate `/staff/awards`, `/queue`, `/assignments`.
> Il tour completato segnalerà con **`AwardSignalProjection(vid, reason, awardId)`** e l'award del tour sarà già proposto. Il membro
> vede gli award sul profilo IVAO, mai nell'hub; nessuna mail. **Preferenze**: il modulo dichiara le chiavi in `IModule.Preferences`
> (`PreferenceDescriptor.OneOf("flightops.reviewQueueOrder", "date", "tour")` per la coda di T13), la SPA le legge da
> `/api/me/preferences/{key}` (nessun hook scritto ancora: lo scrive chi le usa per primo).
>
> **Dove si è arrivati** (tutto in `main`):
>
> | PR | Che cosa |
> |---|---|
> | #80 | il design dei tour, `05-design-m2.md` |
> | #81 → #83 | T0: sei note, piano 0.79, parte C con le fasi T1–T21 (la #81 era finita nel branch del design, la #83 l'ha riportata) |
> | #82 | T2: il tracker nel client IVAO, `IWeatherSource` (NOAA → IVAO → VATSIM), fixture di voli veri |
> | #84 | T1: aeroporti del mondo, piste su richiesta, tipi di aereo, confini dei FIR da **VATSpy** (piano 0.80) |
> | #85 | T3: grant su una riga (`resource_scope`) e interessato (`IHasStakeholder`) nell'unico handler |
> | #86 | T4a: le righe dei moduli proiettano, più voci di calendario, file con scadenza e `MediaExpiryJob` (piano 0.81) |
> | #87 | T4b: award (catalogo, coda, registro) e preferenze dell'utente (piano 0.82) |
> | #88 | T5: il modulo `flightops`, le impostazioni dei moduli, i grant del file uno per uno (piano 0.83) |
> | #89 | T6a: i tour nel back office, il job del rilascio, `ProjectionRefresh`, `DeletePolicy` (piano 0.84) |
> | #90 | T6b: l'editor del corpo estratto (`BodyEditor`) e la scheda del briefing |
> | #91 | T7a: le leg, `LegGrid`, il tempo stimato, ritirare e ripristinare, gli aerei consentiti (piano 0.85) |
> | #92 | T7b: hub e rotazioni, sottotour, vincoli sul callsign, `BeforeAuthorize` (piano 0.86) |
> | #93 | T7c: il tour `Open` — obiettivo, filtri e regole di sequenza (piano 0.87) |
> | #94 | T8: l'import delle leg da XLSX/CSV, SheetJS nel browser, i callsign suggeriti (piano 0.88) |
> | #95 | T9: regole ed errori, regole effettive, copia, il blocco degli errori pubblici (piano 0.89) |
> | — | T10: `/tours`, `/tours/{slug}`, `RouteMap`, `/tiles`, il blocco dei riquadri (piano 0.90) |
>
> Le fasi sono in **`06-piano-implementazione-m2.md` parte C**: per ognuna dipendenze, perimetro, test e «fatta quando», più le regole
> comuni a tutte (VID `780001–780099`, slug `fo-test-…`, niente chiamate esterne nei test, divisione XX).
>
> ⚠️ **Che cosa è andato storto nel merge, da non ripetere**: la #81 era impilata sul branch del design e **non è stata ritargettata su
> `main` prima del merge**, quindi è finita dentro `m2/tours-design` e non in `main`; il contenuto di T0 è rientrato con una PR di
> recupero. La memoria `stacked-pr-base-deletion` parlava della cancellazione: vale anche **prima**, per il merge.
>
> **Da dove partire**: **T11**. Il buco trovato in T0 (`IProjectable` che saltava in silenzio le righe dei moduli) è chiuso da T4a.
>
> **Una cosa che T1 lascia aperta**: l'attribuzione dei confini dei FIR (CC BY-SA 4.0) va **mostrata** dove si vede la proposta degli ATC,
> cioè in T12. (Le «varianti» degli aerei sono decise in T6a: tipi più gruppi, nessuna spunta.)
>
> **Che cosa ha lasciato T2, e serve a chi arriva**: le tracce di IVAO durano **circa novanta giorni** e sono campionate **ogni quindici
> secondi** (misurato), quindi la tolleranza di 150 m del decollo dalla testata va tarata sul corpus in T18; la storia del meteo su NOAA
> è di **trenta giorni**, METAR **e** TAF; `tools/record-ivao-fixtures.mjs` registra altri voli quando arriva il corpus di Carmine.
>
> **Le sei note di T0** (`decisions/2026-09-15-*`): permessi su una riga e interessato; contatti con risposte; la mappa; meteo e confini
> dei FIR; token personali e agente del validatore; file con scadenza. Il **che cosa** è di Carmine (design); la **forma** è di Claude e
> va confermata nella revisione della PR di T0. Una proposta dentro va guardata apposta: il token personale vale solo se l'utente ha fatto
> login negli ultimi 30 giorni (le posizioni si aggiornano al login).
>
> **Decise da Carmine il 15 settembre, in T0**: l'app Python del validatore la adatta Claude dopo T19 (nasce **T21**, fuori dal
> repository); la mappa di base fino allo zoom 7 (179 MB misurati); le immagini del tour le collega chi modifica il tour.
>
> **Da fare fuori dal codice, e non li può fare Claude** (stato al 16 settembre, sera):
> - **OpenAIP**: ✅ Carmine ha account e chiave, in `secrets/hub-local.json` (`OpenAip:ApiKey`) sulla sua macchina, fuori dal repository.
>   **Resta** da leggere a mano termini e licenza: la pagina legale risponde 403 a una lettura automatica, lo schema dell'API dice
>   CC BY-NC 4.0. Serve a T1.
> - **Navigraph**: la mail la manda Carmine; il testo è pronto in `decisions/2026-09-15-token-personali-e-agente-del-validatore.md` §7.
>   Serve prima di distribuire l'app (T21), non prima del contratto (T19).
> - **vIPI**: la vista `v_share_atc_sessions` nel suo repository e, per la produzione, l'utente MariaDB dedicato. **Il DDL esatto**, scritto
>   leggendo `AtcSession` di vIPI, è in `06-piano-implementazione-m2.md` §T12. Non è un'API: è una vista di sola lettura. Serve a T12.
> - **I voli di test**: Carmine li sta preparando (16 settembre). Per ogni volo servono VID e id di sessione del tracker (o callsign più
>   data e ora UTC), tour e leg, e **l'esito atteso per controllo secondo lo standard**, più la decisione presa davvero all'epoca se c'è.
>   Diventano le fixture di T2 e i test di T17–T18.
>
> **Correzioni che T0 ha portato al design**, con le misure: NOAA dà anche i **TAF passati**; **MapLibre 6 non ha la build CSP** e vuole
> `blob:` in `img-src`; le tabelle dei contatti sono `cms_contact_*`, non `hub_`.

> ## Com'era la consegna di T0 (15 settembre), per la storia
>
> **Che cosa è T0** (`05-design-m2.md` §14): **niente codice**. Tre prodotti, una PR:
>
> 1. **Sei note di decisione** in `docs/internal/decisions/` (mezza pagina ciascuna, `CLAUDE.md` §5 caso c), una per
>    ogni meccanismo nuovo del nucleo che il modulo chiede (design §11):
>    - **permessi con scope per risorsa e stakeholder della riga** (§7.3: `hub_user_grants.resource_scope`,
>      `IHasResourceScope`, `IHasStakeholder`; nessuno valida i propri PIREP, superadmin compreso);
>    - **contatti con fili di risposte** (§3.8, §3.10: contestazioni e chiarimenti, più riferimenti per messaggio,
>      partecipanti in più come il validatore);
>    - **mappa** (§8.6: MapLibre con PMTiles ospitate dall'hub; **misurare** peso del file fino al livello ~7 e la CSP
>      della build di MapLibre prima di decidere; ripiego Leaflet con un fornitore dichiarato);
>    - **fonti esterne**: meteo NOAA → IVAO → VATSIM come vIPI (§1.13) e confini dei FIR da OpenAIP (§3.3, n.13);
>      **verificare** licenza e attribuzione di OpenAIP e fin dove NOAA dà la storia dei METAR;
>    - **token personali e contratto dell'agente del validatore** (§6.6: l'app sul PC con Navigraph manda subito gli esiti;
>      contratto versionato; **verificare** la licenza di Navigraph sulle evidenze testuali; decidere chi adatta l'app Python);
>    - **file della media library con scadenza** (§1.14: gli usi dichiarati con `IProjectable`, un job del nucleo elimina i
>      file con tutti gli usi scaduti; servirà agli eventi).
> 2. **Il piano 0.79**: changelog con le decisioni del design (non stanno ancora nel piano, che è a 0.78) e le sezioni
>    toccate (§9.2 riga `flightops`, §9.7, §13 M2, §16 dove i meccanismi si estendono).
> 3. **La parte C di `06-piano-implementazione-m2.md`**: le fasi T1–T20 di design §14, scritte in dettaglio come le fasi
>    delle parti A e B (dipendenze, perimetro, test, «fatta quando»).
>
> **Da leggere prima**: `05-design-m2.md` per intero (è la fonte; §15 raccoglie cosa è deciso e quando), poi
> `decisions/2026-09-14-requisiti-dei-tour.md` (i requisiti), `decisions/2026-09-13-ordine-dei-moduli.md` (piano 0.77) e
> `decisions/2026-09-14-dati-condivisi-con-vipi.md` (piano 0.78). Il design **non si ridiscute**: le scelte sono di Carmine,
> datate. Una proposta ancora aperta: chi collega banner e immagine al tour (design §15.2 n.21; proposta: chi modifica il tour).
>
> **Da sapere**:
> - **Voli di test**: Carmine li manda il 16–17 settembre, con l'esito atteso per ogni controllo. Gli esiti vanno scritti secondo
>   lo **standard** che il sistema vuole fissare, non come furono decisi (la validazione di oggi è soggettiva). Diventano il corpus
>   dei controlli e la taratura di tempo stimato e tolleranze (design §13).
> - **Endpoint IVAO**: `api.ivao.aero/docs` risponde 403 a chi non è autenticato; gli endpoint degli aerei (`/v2/aircrafts/all`,
>   `/{icaoCode}`, `/{aircraftId}/variants`, `/manufacturers`, `/equipments`, `/transponderTypes`) li ha mostrati Carmine da uno
>   screenshot della documentazione. Il tracker (`/v2/tracker/sessions`, `/{id}/flightPlans`, `/{id}/tracks`) lo usa il validatore
>   Python. La forma delle risposte va misurata con il token vero nelle fasi che li usano.
> - **Toursystem** (`D:\Programmazione\IVAO_Test\Ivao Italy Toursystem`) e il validatore Python
>   (`D:\Programmazione\IVAO_Test\AutomaticValidatorTour`) sono stati letti il 13–15 settembre; il design dice che cosa si prende.
>
> **Il resto dello stato**, per contesto:
>
> 1. **L'ordine dei moduli è cambiato** (`decisions/2026-09-13-ordine-dei-moduli.md`, piano 0.77):
>    **M2 Tour (`flightops`) → M3 Training → M4 Eventi**, nessun altro modulo per ora. Coordinator e
>    assistant del dipartimento di base hanno tutte le funzioni del modulo (grant a una posizione da
>    `division.json → positionGrants`); gli advisor li decide il design di ogni modulo. Chi collabora a
>    una riga non la cancella (da precisare nel design degli eventi).
> 2. **Il design dei tour** (`05-design-m2.md`) nasce dai requisiti di
>    `decisions/2026-09-14-requisiti-dei-tour.md`; la base è il progetto `Ivao Italy Toursystem` (piano §9.2, riga 2).
> 2-bis. **vIPI**: i due siti condividono i dati senza copiarli (`decisions/2026-09-14-dati-condivisi-con-vipi.md`,
>    piano 0.78); i tour leggono l'archivio delle sessioni ATC di vIPI da una vista. Da verificare sul server
>    l'utente MariaDB dedicato.
> 3. **Due agenti su due PC** (Tours qui, Training da un altro staffista): la nota §3.5 ha una
>    **proposta non ancora decisa**. Punto chiave: le regole di `CLAUDE.md` sono private e fuori dal
>    repository, quindi un secondo agente non le vedrebbe.
>
> ⚠️ **Ultimo stato verificato** (su `m2/d3-personal-dashboards`, poi mergiato): unit .NET 332, integrazione 203
> (MariaDB vera), Vitest 405, smoke 80, giro completo 19, lint, typecheck, formato, i18n. **Non
> guardata a occhio** nel browser: il back office chiede il login IVAO. Un DB di sviluppo già seminato
> riceve il template e le righe `me` e `staff` al prossimo avvio (il seeder applica ogni file una volta).

> **Per chi apre adesso.** `main` ha tutto fino alla **PR #65**: la pila #59–#64 (G14, deduplica dei
> media, colore del sito, scheda della demo, header di sicurezza, blocco interattivo) e il **piano
> 0.72**, mergiati da Claude su delega di Carmine il 13 settembre, dal basso, con i branch cancellati
> solo alla fine. Il piano è cambiato dopo il confronto di Carmine con lo staff di IVAO; le tre
> decisioni sono in tre note:
>
> | Nota | In una riga |
> |---|---|
> | `decisions/2026-09-13-staccarsi-da-vipi.md` | l'hub **linka** `atc.it.ivao.aero` e non monta né consuma vIPI; M5 sospeso; `atc` non è più un modulo obbligatorio; della G14 resta la metà generica |
> | `decisions/2026-09-13-contenuti-centralizzati.md` | **una schermata per oggetto** (`/staff/content`, `/staff/links`, `/staff/media`); le **pagine si approvano** da WD e HQ; news e documenti nelle pagine **per raccolta**; media e link letti da tutti; l'**indirizzo composto** a tre livelli; il menu passa da WD e HQ |
> | `decisions/2026-09-13-moduli-non-subordinati-ai-dipartimenti.md` | eventi, tour e training **sezioni a sé**; grant anche **a una posizione**; «a cura di» multiplo che decide i permessi, con un **dipartimento di base** sempre presente (ED, FOD, TD) |
>
> **Il lavoro è in fasi G16–G20** in `04-piano-implementazione-m1.md` («Le fasi del 13 settembre»),
> una per sessione, una PR per fase, da `main`. **G16 è fatta** (branch `m1/g16-without-vipi`): il
> modulo `atc` non c'è più e la composizione la prova `SampleModule` nei test d'integrazione; la metà
> ATC della G14 è uscita dal codice e le sue colonne restano nel database come proprietà shadow
> (`RetiredColumns`) fino a una migrazione di contract dopo la prima release (PR #66, mergiata).
> **G17 è fatta** (branch `m1/g17-one-screen-per-object`): `/staff/content`, `/staff/links`,
> `/staff/media` con tipo e dipartimento come filtri, un grant «ogni dipartimento» che allarga
> davvero la lista, media e link pubblici letti da tutti; due scostamenti dal testo della fase
> scritti in `04-piano-implementazione-m1.md` (il dipartimento si sceglie accanto al pulsante e non
> nel form; il server risponde 403 e non sul campo). PR #67, mergiata.
> **G18 è fatta** (branch `m1/g18-composed-address`): una pagina sta sotto una pagina fino a tre
> livelli, l'indirizzo è una colonna generata dal database (`parent_path` + slug), la cima del sito
> chiede `Content.Approve` (nato qui), una pagina pubblicata che si sposta lascia gli indirizzi vecchi
> e il sito ci arriva col router. Migrazione `AddPageAddress`. Gli scostamenti sono in
> `04-piano-implementazione-m1.md`. PR #68, mergiata.
> **G19 è fatta** (branch `m1/g19-page-approval`): una pagina si segna pronta dal dipartimento e si
> approva da chi ha `Content.Approve` (Director, Web, grant), correggendo indirizzo e voce di menu;
> in attesa è in sola lettura, bloccata dal server. La riga è la candidata di sé stessa (niente copia
> in `cms_content_versions`); la coda è un filtro della lista con una voce nella barra laterale, il
> blocco Data col conteggio aspetta M2. `Menu.Edit` solo a Director e Web. Migrazione `AddPageReview`.
> PR #69, mergiata.
> **G20 è fatta** (branch `m1/g20-collections-and-media`): news e documenti stanno in più **raccolte**
> (la vecchia categoria, lette da tutti i dipartimenti), la pubblicazione scrive l'**indice**
> `cms_content_references` di raccolte e file, l'editor di un documento dice **dove compare**, un file
> usato si **archivia** invece di cancellarsi, e un file si **sostituisce sulla stessa riga** con
> l'impronta nell'indirizzo (`/media/{id}/{impronta}/{nome}`, `immutable`). Nei corpi dei blocchi la
> proprietà resta `category`. Le pagine pubblicate prima di G20 entrano nell'indice alla prossima
> pubblicazione. Piano 0.73. PR #70, mergiata. **Le fasi G16–G20 sono chiuse.**
> **M2 si apre con i prerequisiti**, in tre fasi scritte in `06-piano-implementazione-m2.md` (parte A):
> **H1 è fatta** (branch `m2/h1-position-grants`) — un grant si dà a un membro **oppure** a una
> posizione, indicata come dipartimento + livelli (deciso con Carmine), con il seed una volta da
> `division.json → positionGrants` e le sessioni di chi ha la posizione rinfrescate alla scrittura.
> **H2 è fatta** (branch `m2/h2-owned-by-several`, impilato su H1): una riga di modulo è in cura a più
> dipartimenti con una maschera di bit (`OwnerDepartmentMask`), l'unico handler e il filtro chiedono
> «uno in comune», i moduli derivano da `ModuleDbContext` e hanno anche loro il filtro globale,
> `division.json → modules` è un oggetto per modulo con `baseDepartment`. Piano 0.75.
> **H3 è fatta** (branch `m2/h3-module-sections`, impilato su H2): ogni voce dello staff dice di che
> modulo è, e la barra ha una sezione per modulo fra Contenuti e Dipartimenti (titolo `<modulo>:nav.section`).
> **La parte A di M2 è chiusa.** Le tre PR sono impilate: **#71 → #72 → #73**, da mergiare in
> quest'ordine ritargettando la successiva su `main` prima di cancellare il branch precedente.
> **La nota sulle dashboard è scritta e decisa** (`decisions/2026-09-13-le-dashboard-a-tutto-schermo.md`,
> piano 0.76): `/me` e `/staff` fatte di blocchi Data come le dashboard dei dipartimenti, **a tutto
> schermo** con una barra compatta, su una **griglia a tessere libere** (sei larghezze, maniglia e
> selettore nell'editor), tessere alte uguali per riga; via il registro dei widget.
> **D1 è fatta** (branch `m2/d1-tile-grid`): `span` nell'envelope, ogni sezione di una dashboard a
> tessere (senza layout nuovo né conversione: un blocco senza `span` prende la quota della sua colonna),
> `/staff/{dept}` a tessere. **La pila #71–#75 è mergiata** (da Claude su richiesta di Carmine, 13 set).
> **D2 è fatta** (branch `m2/d2-grid-editor`): l'editor di una dashboard è la griglia, le tessere si
> spostano sugli slot e si ridimensionano con la maniglia (e da tastiera) o dal selettore; un test del
> giro completo lo prova (PR #76, mergiata). **D3 è fatta** (vedi il riquadro in cima), poi
> **ci si ferma per ascoltare Carmine** prima di `05-design-m2.md` ed Events. **Il sito non è online e non lo sarà per almeno due
> settimane.**
>
> ⚠️ **Per G16 i test d'integrazione e il giro e2e non sono stati eseguiti in locale** (Docker
> Desktop spento): li ha eseguiti la CI su MariaDB vera, **verdi** — integrazione, smoke e giro (PR #66).
> Il primo giro aveva un rosso vero: il superadmin contava i permessi del solo nucleo, e ora tiene
> anche quello del modulo, come deve. Una macchina con un DB di sviluppo già seminato **non** ha la
> voce di menu `/atc`, che ora arriva dal seed e non più dal modulo: si aggiunge da `/staff/wd/menu`,
> insieme al link ad `atc.it.ivao.aero` (nessun seed lo può nominare).
>
> **Sotto, lo stato del 12 settembre sera**, che racconta la pila ora mergiata.

> **Per chi apre adesso (12 settembre) — sei PR aperte, impilate una sull'altra, tutte e sei verdi in CI.** Nessuna
> è mergiata; `main` è ancora a G15.
>
> | PR | Branch → base | Che cosa porta | Paragrafo qui sotto |
> |---|---|---|---|
> | **#59** | `m1/g14-operational-document` → `main` | G14, il documento operativo (LoA/SOP), migrazione `AddOperationalDocument` | «G14» |
> | **#60** | `m1/media-dedupe` → #59 | due immagini identiche sono un file, migrazione `AddMediaSha256` | subito dopo G14 |
> | **#61** | `m1/site-colour` → #60 | il sito ha un colore: titoli, fondo azzurro, `aurora`, accento dei blocchi | «Il sito ha un colore» |
> | **#62** | `m1/demo-card` → #61 | la scheda della demo rimessa in pari, e **il tag cambia significato** | — (solo documenti) |
> | **#63** | `m1/security-headers` → #62 | **header di sicurezza e CSP** — l'hub non ne mandava nessuno | «Gli header di sicurezza» |
> | **#64** | `m1/interactive-block` → #63 | **il blocco interattivo**, finito, più tutto quello che è emerso usandolo | «Il blocco interattivo» |
>
> Impilate e non da `main` perché si toccano: #59 e #60 aggiungono tutte e due una migrazione EF (due
> snapshot da `main` avrebbero litigato), e dalla #61 in su ognuna tocca il piano e `blocks.tsx`.
>
> **Ordine di merge** (memoria `stacked-pr-base-deletion`): una alla volta **dal basso** — mergiare la
> #59; `gh pr edit 60 --base main`; mergiare la #60; e così via fino alla #64. **Solo alla fine**
> cancellare i sei branch remoti: cancellare un branch base mentre una PR ci sta sopra la chiude per
> sempre. Carmine mergia da sé; se delega, è questa sequenza.
>
> **Sulla macchina di Carmine, adesso**: Docker Desktop acceso (container `ivaohub-mariadb` e
> `ivaohub-mailpit`), l'**API su `:5000`** (`dotnet run --project src/IvaoHub.Web`) e la **SPA su
> `:5173`** (`pnpm dev`), tutte e due sul codice di `m1/interactive-block`. Il DB di sviluppo ha le due
> migrazioni applicate e un documento di prova `lirf-twr-sop-test` (id 19, AOD, AIRAC 2609) da
> cancellare quando si vuole. ⚠️ Due cose che costano mezz'ora se non si sanno: **l'API in
> esecuzione blocca le DLL**, quindi va fermata prima di `dotnet build` (`Stop-Process -Name
> IvaoHub.Web`); e il **guscio, le linee guida e l'anteprima** del blocco interattivo sono **risorse
> compilate nell'assembly**, quindi dopo averli cambiati serve ricompilare **e riavviare** l'API per
> vederli. Docker da questa sessione **non si avvia**: serve il clic di Carmine su Docker Desktop.
>
> **Il tag `v0.2.0-m1` non è messo, e ha cambiato significato** (piano 0.68): vuol dire **«editor di
> documenti e news pronto»**, non «M1 costruita». **L'elenco di che cosa manca l'ha confermato
> Carmine** («l'elenco mi torna»): la scheda riseguita da capo; l'interruttore «da rivedere» nella
> lista dei documenti; il **gruppo richiudibile** nel generatore di form; la stampa guardata su carta
> e la tipografia delle schermate dense a occhio. **Restano da decidere se dentro o fuori**: la
> pubblicazione programmata (nota del 9 settembre, tre domande aperte) e **il blocco interattivo**
> — che ora è costruito, quindi la domanda è solo se il tag lo aspetta. ⚠️ La scheda
> `tools/demo-m1.md` è in pari al 12 settembre mattina ma **non nomina ancora il blocco interattivo**
> né gli header di sicurezza: da aggiungere prima di rieseguirla.
>
> **Piccole cose lasciate indietro, tutte scritte nel piano**: la stampa del documento operativo
> verificata dal test e non su carta; le righe della libreria caricate prima del 12 settembre non
> hanno impronta (mezz'ora di job, se serve); il METAR sull'API IVAO (`/v2/airports/{icao}/metar`)
> non è stato guardato.

**G14 e la deduplica, il 12 settembre**: G14 è costruita sul branch `m1/g14-operational-document`
(cinque commit, PR #59), e **due immagini identiche sono un file** sul branch `m1/media-dedupe`
sopra di essa (piano 0.66, nota del 12 settembre, PR #60). Prima: **il
10 e l'11 settembre Carmine ha collaudato l'hub a occhio e ha chiesto una lunga serie di
rifiniture, tutte fatte e tutte sulla PR #57**: l'editor a tre
colonne con la barra dei componenti, la cornice del sito (barra a una riga, footer a colonne dal menu,
marchio della divisione, caratteri di IVAO), la barra laterale dello staff nostra, la testata a una riga
delle schermate staff, le colonne visibili mentre si compone e tre fondi scuri per le sezioni. Il
**documento operativo** alla va.ivao.aero è **deciso e rimandato a G14**, dopo il tag. Per chi apre
adesso conta la sezione subito sotto, «Dove si è arrivati»; il paragrafo che segue è la storia di M1
fino al 10 settembre.

**Storia fino al 10 settembre** — **M0 è chiusa, M1 è costruita e in collaudo**: design
(`03-design-m1.md`), piano (`04-piano-implementazione-m1.md`), **G0** il giro contro l'API vera in un
browser (**§14**), **G1** la media library (**§15**), **G2** le cinque estensioni del generatore di
form (**§16**), **G3** i sedici blocchi Content, Layout, Interactive e Structure (**§17**), che ha
chiuso **§16.C del piano**, **G4** i sei blocchi Data con i loro provider (**§18**), che porta il
registry a **27**, **G5** news, documenti e categorie come due `kind` di una tabella sola (**§19**),
**G6** il calendario con la sua UI (**§20**), **G7** i contatti con il servizio notifiche
(**§21**), che aggiunge alla spina dorsale il terzo della famiglia, `ISubmittedByMembers`, e l'unico
indirizzo che l'hub conserva, e **G8** il sito pubblico (**§22**): il menu è una tabella, le cinque
pagine di sistema sono seminate, ogni dipartimento nasce con la propria dashboard a blocchi, e un
grant fa finalmente raggiungere il dipartimento su cui è dato, e **G9** il live status (**§23**) —
la fase più corta di M1, perché ha aperto e ha trovato la staff directory già in piedi, costruita da
G4 e da G8 senza che nessuna delle due la chiamasse così, e **G10** la ricerca (**§24**), che chiude
il **debito n.10** di §10: le tre domande lasciate aperte da M0 — rilevanza, evidenziazione, parole
corte — hanno una risposta scritta e provata, e **G11** le rifiniture dell'editor (**§25**), che
chiude il **debito n.2**: l'editor dice quando il template si è mosso, applica una differenza alla
volta, e si trascina con dnd-kit senza perdere le frecce, che sono l'unica strada da tastiera, e
**G11a** (**§26**), la mezza fase che ha chiuso il debito di G11: i quattro campi di un template si
scrivono da una schermata, e il generatore di form ha imparato il sesto tipo di campo — uno più di
quanti design §12 ne prevedesse, ed è un numero che G12 riporta invece di nasconderlo. Il prossimo
e **G12** (**§27**), la fase che verifica invece di costruire: due pagine ricopiate a mano
dall'editor, il giro visivo, la demo, la revisione §16.E e il conto contro la previsione. Ha trovato
più difetti di qualunque altra fase, fra cui **ogni form del back-office si poteva salvare una volta
sola per caricamento di pagina**. ⚠️ Poi Carmine ha **eseguito la demo** e ha trovato altri quattro
difetti e dodici richieste (**§28**): **tutti e quattro i difetti sono corretti e tutte e dodici le
richieste fatte**; una seconda esecuzione ne ha aggiunte quattro, fatte anche quelle — l'ultima è che
l'indirizzo di una voce di menu è un **insieme chiuso**, perché ogni indirizzo che esce dal sito deve
vivere in una tabella sola. **Il tag `v0.2.0-m1` aspetta** che Carmine riesegua la scheda da capo e
mergi la PR #57 (§29). M0 resta chiusa e non
c'è niente di suo da finire: F9 aveva verificato invece di costruire (la checklist §16.E letta su
tutto il codice, la demo a mano, i passi reali di un fork, il tag `v0.1.0-m0`), e le fondamenta con
la spina dorsale generica sono dimostrate end-to-end su `links` e su una pagina nata da un template,
che è esattamente ciò che §16.15 del piano chiedeva.

**Repository:** https://github.com/SkyMistery/Ivao-Italy-Hub (pubblico). `main` è avanti al tag
`v0.1.0-m0` di tutto M1: quanto esattamente lo dice
`git log v0.1.0-m0..main --merges --oneline`, che è sempre giusto — un numero scritto qui sarebbe
sbagliato dal merge dopo, ed è già successo due volte.
**Design M0:** v2.1. **Piano di implementazione M0:** v1.6.
**Piano:** **v0.67** (12 set: il sito ha un colore — titoli, fondo azzurro, `aurora`, l'accento dei
blocchi; v0.66 due immagini identiche sono un file; v0.65 G14 costruita, con le
quattro cose decise strada facendo; v0.64 G14 aperta e disegnata prima del codice; v0.63, 11 set,
notte: sette comodità dell'editor — lingua dell'anteprima, doppio
clic, tasti, scorrimento, duplica sezione, upload dal selettore, bozza | pubblicato; v0.62 quattro livelli di sezioni, il selettore di file
porta alla libreria, la targhetta dentro la sezione e i due sfondi con un glifo; v0.61 i comandi
anche sull'oggetto nella pagina, l'outline per colonne;
v0.60 **G15, l'editor che risponde**, decisa e costruita in giornata prima di G14; v0.59
le due dashboard personali si progettano per prime in M2; v0.58 i sette sfondi di sezione, §16.C
riaperto e cambiato). **Design M1:** v1.15
(`03-design-m1.md`). **Piano di implementazione M1:** v2.21 (`04-piano-implementazione-m1.md`, fasi
G0–G15): **da G0 a G12 sono chiuse** (§14–§27); **G13** (§28) raccoglie le rifiniture del collaudo,
tutte fatte; **G15** (l'editor che risponde) e **G14** (il documento operativo) sono costruite, la
prima su `main`, la seconda sulla PR #59 — il tag viene dopo che Carmine ha rieseguito la scheda.
**Test, misurati il 12 settembre sera su `m1/interactive-block` (in cima alla pila), tutti in locale
con Docker acceso e di nuovo in CI:** **488 .NET** (309 unit + **179 integrazione, la suite intera e
non un filtro**) + **387 Vitest** + **70 smoke Playwright** + **18 del giro pieno**. ⚠️ Da G14 in poi
**la suite smoke gira sotto la CSP vera**: la preview di Vite manda gli stessi header del backend,
letti dallo stesso `config/security.json`. ⚠️ **Una classe di integrazione nuova va eseguita anche
da sola**, oltre che con tutte le altre (memoria `integration-tests-share-one-database`): il 12 sera
`EmbedFrameTests` era verde in CI **per la ragione sbagliata** — usava un VID che un'altra classe
crea come superadmin — e da sola falliva tre test su cinque.
⚠️ Nel giro pieno compaiono a volte, nel log del server, errori di **connessione al DB** su
`/api/blocks/data/*` (500 su `newsList` e `linkList`) senza che nessun test cada: visti due volte l'11
settembre, la prima al primo giro della giornata. Non indagati; da guardare se un test dei blocchi
Data dovesse cadere in CI.
⚠️ Il banco (`ivaohub_e2e`) **non si azzera fra un giro e l'altro**: l'11 settembre 105 template
lasciati dai giri della giornata avevano fatto cadere «Section page» fuori dalla prima pagina del
selettore, e due test della round sono caduti senza che il codice c'entrasse. Ora i test dei template
si riprendono le righe che creano (`deleteContent` in `bench.ts`); se ricapita, contare e poi
`DROP DATABASE ivaohub_e2e; CREATE DATABASE ivaohub_e2e;` nel container MariaDB.
Nessuno skippato. ⚠️ Il C# **è cambiato** dal 10 settembre (icona e intestazioni del menu, marchio e
favicon della divisione, i tre fondi scuri nel walker): l'avviso «dall'8 settembre non è cambiata una
riga di C#» che stava qui non vale più.

---

## Dove si è arrivati, per chi apre adesso

**Tutto il lavoro è sulla PR #57** (`m1/g13-fixes`), verde, che Carmine mergia prima del tag. Dal 9
all'11 settembre si è lavorato per collaudo: Carmine guarda l'hub, a volte con davanti un sito di
IVAO (va.ivao.aero, il sito della divisione UK & Ireland), e chiede; ogni richiesta che toccava una
decisione ha una nota in `decisions/`. **Leggerle in quest'ordine** è il modo più rapido di sapere
com'è fatto l'hub oggi:

| Nota | Che cosa ha deciso |
|---|---|
| `2026-09-09-comporre-una-pagina-guardandola.md` | la pagina **è** la superficie di composizione (strada A); la pagina è una selezione |
| `2026-09-10-che-cosa-fa-il-pagebuilder-di-hq.md` | il page builder di va.ivao.aero **non è una tela**; presi la riga e i comandi «che si scelgono guardando»; **aperto il punto 3**, il trascinamento dalla tavolozza |
| `2026-09-10-la-barra-dei-componenti.md` | editor a **tre colonne**: componenti a sinistra (gruppi e sottogruppi richiudibili, dichiarati dai blocchi in codice), pagina al centro, proprietà a destra; tre colonne da `xl` in su |
| `2026-09-10-il-documento-operativo-come-va-ivao-aero.md` | il **documento operativo** (LoA/SOP): deciso il 10, **costruito il 12 come G14** (PR #59) |
| `2026-09-12-due-immagini-identiche.md` | **due immagini identiche** nella stessa libreria sono **un file**: `sha256` sulla riga, `200` con la riga che c'era; decisa e costruita il 12 (branch `m1/media-dedupe`, sopra G14) |
| `2026-09-10-la-barra-la-sidebar-e-il-footer.md` | barra del sito **a una riga** col tasto Staff; **`StaffSidebar`**, ventunesimo dell'elenco chiuso; **footer a colonne dal menu** (intestazioni senza indirizzo, icone social); marchio della divisione e favicon da `division.json` |
| `2026-09-11-la-barra-laterale-i-sottomenu-e-il-carattere.md` | barra laterale: un dipartimento alla volta, voce accesa più specifica, ricerca in cima, nomi per esteso; **tendine del menu di nuovo leggibili**; **Poppins e Nunito Sans caricati**; il tasto Staff resta su `/staff`; **testata a una riga** delle schermate staff |
| `2026-09-11-la-sezione-si-vede-com-e-divisa.md` | mentre si compone, **colonne tratteggiate** e «+ Aggiungi qui»; **sette sfondi** di sezione (tre scuri, disegnati nel tema scuro), niente colore libero; piano 0.58 |

⚠️ **Tre cose di queste due giornate da non disfare**, perché sembrano rifiniture e sono correzioni:

- **`RouterAnchor` confronta in modo esatto** (`exact`, `includeSearch: false`). Prima il router
  annunciava «pagina corrente» a uno screen reader su due link insieme, e la home `/` su ogni pagina.
- **Il bianco forzato della barra blu si ferma alla tendina** (`[aria-labelledby]`). Bianco su bianco
  era passato inosservato perché un e2e controllava `toBeVisible`, che non dice nulla del contrasto:
  ora lo misura, con la funzione unica `e2e/contrast.ts`.
- **I tre fondi scuri portano la classe `dark`**, ed è quello che li rende leggibili per costruzione;
  il blu del marchio ha in più `.on-brand-ground` (grigio secondario 3,50 : 1 → 4,88 : 1).

### Che cosa resta aperto, e a chi tocca

**A Carmine, e chiude M1:**

1. rieseguire `tools/demo-m1.md` da capo — la scheda è **aggiornata al 12 settembre**: la Parte 7 è
   riscritta sull'editor di oggi (annulla e ripeti, proprietà che si applicano scrivendo,
   autosalvataggio, anteprima vera, trascinamento, finestra di pubblicazione, comodità, colore) e il
   documento operativo è nella Parte 2. ⚠️ Dove descrive la barra, la barra laterale o la testata
   delle schermate staff non è stata ricontrollata riga per riga;
2. mergiare le PR aperte (#59, #60, #61, in quest'ordine e con i ritarget: vedi il riquadro in cima);
3. il tag **`v0.2.0-m1`**, che ora vuol dire **editor di documenti e news pronto** e non «M1
   costruita» (piano 0.68). Si verifica **sull'artefatto** e non sul commit — in M0 ci vollero cinque
   tentativi, il server di prova deve fare il fallback SPA, e un grep su un bundle minificato non è
   una verifica.

**G15 — l'editor che risponde** (`decisions/2026-09-11-l-editor-che-risponde.md`, piano 0.60,
`04-piano-implementazione-m1.md` fase G15), **decisa l'11 settembre e messa prima di G14**. Tre
sessioni: **(1) fatta lo stesso giorno**, sul branch `m1/g15-editor-live` sopra la PR #57 —
annulla/ripeti con coalescenza e da tastiera, proprietà applicate mentre si scrive (via il pulsante
«Apply»; resta solo «Fissa la chiave» per la `key` di un template), anteprima mobile vera con le
container query, `{{department}}` nel percorso e il suggerimento della barra su una sezione
bloccata; **(2) fatta lo stesso giorno**: autosalvataggio a dieci secondi e all'uscita, riga
`autosaved` senza corpo, la versione della riga fuori dal form dei metadati, «Publish» che prima
salva; **(3) fatta lo stesso giorno**: un componente si trascina dalla barra fra due blocchi, con
gli slot disegnati dal renderer attraverso il contesto di picking e dnd-kit che resta fuori da
`blocks/`. **G15 è tutta sulla PR #58**, in tre commit, e ha chiuso il punto 3 della nota del 10
settembre. **Poi un quarto commit, la sera** (piano 0.61): Carmine, provandola, ha chiesto di
aggiungere e togliere sezioni e togliere un blocco **dalla pagina**, e di vedere nell'outline in
quale colonna sta un blocco, e poi di **spostare le sezioni dalla pagina** — con le frecce e, «a mano
nel senso di trascinabili», col grip sulla targhetta. La targhetta sull'oggetto scelto porta i comandi
che il template permette, frecce e grip compresi; l'outline elenca una colonna alla volta, le frecce
muovono un blocco dentro la colonna e una riga fra le righe della sua sezione. Il renderer continua a
non importare dnd-kit: `Sortable` e `SortableGroup` arrivano dal contesto di picking come gli slot,
e così `BlockDraggable`, con cui **un blocco si trascina su qualunque slot della pagina, anche di
un'altra sezione** (`moveBlockTo`); da tastiera lo fa il selettore «Sezione» nelle proprietà del
blocco. Poi quattro livelli di sezioni, il link alla libreria dal selettore di file, la ricerca nella
barra dei componenti, le barre di scorrimento sottili, e il **segnaposto di un blocco vuoto**
(`isBlank` letto dallo schema, `Picking.blank`) (piano 0.62). Dopo il merge viene G14. ⚠️ **Misurato**: la nostra anteprima «Phone» era finta come quella di va.ivao.aero — 390 px
di regione, due colonne da 167 px — perché il renderer decide con breakpoint di finestra; il test
e2e misurava la regione e non le colonne.

**G14 — il documento operativo — aperta e costruita nella notte fra l'11 e il 12 settembre 2026**
sul branch `m1/g14-operational-document`, da `main` con le PR #57 e #58 mergiate (Carmine: «mergia
e poi vai di G14»; il tag `v0.2.0-m1` aspetta ancora la scheda). Il design è la sezione G14 di
`04-piano-implementazione-m1.md` (piano 0.64, scritto prima del codice), il resoconto è in fondo
alla stessa sezione (piano 0.65); la nota:
`decisions/2026-09-10-il-documento-operativo-come-va-ivao-aero.md`. **Cinque commit, uno per passo:**
(1) sei colonne su `cms_contents` + `airac` sulla versione, migrazione `AddOperationalDocument`,
validatore contro l'airspace della divisione, `GET /api/ref/airspace` (scritto a mano, dentro
`Core/Ivao`); (2) il form del documento: tipo, aeroporto e FIR **da elenco**, posizioni suggerite
dall'aeroporto e dalla FIR scelti, date, successore, piè di pagina; (3) la pagina pubblica —
striscia, avviso «non ancora / non più in vigore» col successore, piè di pagina con versione, data,
nome, AIRAC e **Stampa** (`PrintContext` apre `tabs` e `accordion` su carta) — e **la finestra di
pubblicazione** (changelog + AIRAC, `ConfirmDialog` esteso); (4) i blocchi `frequencyTable` e
`coordination`, cassetto Data, sottogruppo `atc`, registry a **29**; (5) `DocumentReviewJob` alle
03:30, tipo `document.reviewDue`, `filter[reviewDue]`. ⚠️ Corretto sulla strada: **una riga nuova
salvata con «Salva bozza» veniva fermata dalla guardia** di G15 («lasciare la pagina?»). Da fare
dopo: la scheda `tools/demo-m1.md` non nomina il documento operativo; l'interruttore «da rivedere»
nella lista; la stampa vista su carta a occhio. Il METAR c'è sull'API IVAO
(`/v2/airports/{icao}/metar`), ma la forma della risposta non è stata vista.

**Due immagini identiche sono un file — il 12 settembre 2026**, branch `m1/media-dedupe` sopra G14,
PR #60 (piano 0.66, `decisions/2026-09-12-due-immagini-identiche.md`; Carmine: «procediamo con le
immagini identiche»). Era **(c)**: nessuna colonna diceva che cosa c'è dentro un file. Ora
`cms_media.sha256` (migrazione `AddMediaSha256`), calcolata da `MediaStorage.SaveAsync` nello stesso
passaggio della copia (`StoredFile(StoredName, Sha256)`); un caricamento che trova **nel suo
dipartimento** una riga viva con la stessa impronta toglie il file appena scritto e risponde
**quella riga, `200` invece di `201`**. `useUploadMedia` risponde `{ media, alreadyHere }`: la
libreria va alla scheda che c'era e lo dice, il selettore dell'editor sceglie e tace. Mai attraverso
i dipartimenti, mai due righe su un file. ⚠️ **Il PNG finto dei test della libreria porta sedici
byte casuali** (`MediaEndToEndTests.Png`): un 10×10 identico caricato da due test era diventato una
riga sola il cui file il primo test aveva già cancellato. Conto: 478 .NET (uno nuovo).

**Il sito ha un colore — il 12 settembre 2026**, branch `m1/site-colour` sopra la deduplica, PR #61
(piano 0.67, `decisions/2026-09-12-il-sito-ha-un-colore.md`; Carmine: «possiamo renderla più colorata
e accattivante?», poi «fai 1–4»). Il censimento che le ha fatte nascere: il pacchetto del brand porta
**dieci famiglie di colore**, l'hub ne usava **due**. Quattro cose su otto proposte. (1) **I titoli
non sono più grigi**: la regola base di Atmosphere dipinge h2–h6 in `fuselage-400`, ≈ 3,2 : 1 su
bianco, che non basta per h5 e h6 — è il **terzo** override, una riga, e vince perché sta fuori da
ogni layer mentre la loro sta in `@layer base`. (2) Il fondo **`accent` è l'azzurro `ocean-50`** e non
più il quarto grigio (nel tema scuro era **lo stesso colore di `muted`**). (3) **`aurora` è l'ottavo
fondo**, quarto dei fondi scuri, costruito come gli altri tre. (4) **L'accento di un blocco** —
`brand`, `ocean`, `aurora`, `artifice` su `hero`, `cardGrid`, `iconGrid`, `timeline` — sta sui
grafici e **mai sotto una parola**, con `brand` come valore predefinito: nessuna pagina già scritta
cambia. ⚠️ Due cose che solo il browser ha detto: il colore su tutti e quattro i lati trasformava una
scheda in un contorno colorato (ora `border-t-*`), e il **numero di un passo** misurava 4,15 : 1 su
un fondo scuro — falliva anche prima di oggi, ora è del colore del testo e `contrast.spec.ts` porta
un `timeline` per dirlo da sé. Non fatte, e scritte nella nota: il distintivo che dice qualcosa,
pagina e scheda invertite, la famiglia d'accento in `division.json`, il colore sui dati vivi.

**Gli header di sicurezza e la CSP — il 12 settembre 2026**, branch `m1/security-headers`, PR #63
(piano 0.69, `decisions/2026-09-12-gli-header-di-sicurezza.md`). Nasce dal blocco interattivo che
Carmine ha chiesto — «ti direi C, e prepara un piano per mettere una CSP» — e viene **prima** di
quello: il motivo per cui il frame di quel blocco sarà servito da un endpoint invece che da un
`srcdoc` è la CSP di questa pagina. **Il fatto di partenza: l'hub non mandava un solo header di
sicurezza.** Ora `config/security.json` — un file, **due lettori**: ASP.NET in produzione e la
preview di Vite, che è ciò contro cui gira la suite smoke, così quei 62 test girano sotto la policy
vera. Misurato e non deciso a tavolino: `script-src 'self'` basta (l'`index.html` costruito non ha un
solo script inline), `style-src` vuole `'unsafe-inline'` (con `'self'` il browser blocca tre
applicazioni di stile dai bundle di React e Atmosphere, e `style-src-attr` non aiuta perché Chrome
attribuisce a `style-src` anche quello che React scrive via CSSOM). Sviluppo più largo di produzione,
scritto accanto con il perché; nessun nonce, nessun hash, nessun `report-uri` — al loro posto un e2e
che **guarda la console** e fallisce su una violazione, perché un foglio di stile bloccato non fa
cadere nessuna asserzione. ⚠️ Interruttore nel file: la produzione si raggiunge via FTP e non c'è una
shell. **Quello che apre**: l'endpoint del blocco interattivo sovrascriverà questi header sulla sua
risposta (`default-src 'none'`, `frame-ancestors 'self'`), ed è per questo che il middleware sta
prima degli endpoint.

**Il blocco interattivo — il 12 settembre 2026**, branch `m1/interactive-block`, PR #64 (piano 0.70,
`decisions/2026-09-12-il-blocco-interattivo.md`; i passi 4 e 5 lo stesso giorno). Il caso d'uso di
Carmine, per intero: creo un
documento, scarico le linee guida, le do a Claude Code — «un'animazione che mostri una pista 09/27 e
un traffico VFR in circuito sinistro» —, incollo il codice, e chi legge il documento la vede. **Il
codice sta nell'envelope** (`source`), non in `props`, perché il server deve leggerlo per servirlo e
dentro `props` non guarda mai; **un endpoint** `/embed/{contenuto}/{versione}/{blocco}` lo serve
dentro un **guscio** compilato nell'assembly, con i **suoi** header — `default-src 'none'`,
`sandbox allow-scripts`, `frame-ancestors 'self'` invece del `DENY` di tutte le altre risposte — e
due cache: un anno sul pubblicato (una versione non cambia mai), `no-store` sulla bozza, che passa
dall'**unico** authorization handler. Le **linee guida** (`/embed/guidelines`, dietro
`Content.EmbedCode`) **citano il guscio dentro di sé**, quindi non possono divergere da ciò che
descrivono, e portano l'esempio del circuito già scritto. La barra dei componenti **non elenca** il
blocco a chi non ha il permesso. **Guardato in un browser** (passi 4 e 5), e guardare ha trovato le
due cose che i test non vedevano: il contesto lo forniva **una sola schermata** su cinque — quindi
una pagina qualunque non disegnava niente — e il frame si dipingeva **un fondo nero** sopra una
sezione scura (`color-scheme: dark` fa dipingere la tela al browser). Corretti tutti e due; il
secondo è il motivo per cui nel guscio non c'è nessun `color-scheme`. ⚠️ E una terza, trovata dal
**banco** e non da un test locale: il blocco era registrato **solo in TypeScript**, e il server
rifiutava la prima pagina che lo conteneva (`errors.body.blockTypeUnknown`) — i test di integrazione
non lo vedevano perché scrivono i corpi direttamente nel database. Ora `CoreBlocks` lo conosce, e un
test di architettura legge `CORE_BLOCK_TYPES` dal TypeScript e lo confronta con la lista del server:
fallisce in un secondo dove il banco ci metteva sei minuti. E il confine da ricordare: il
widget è interattivo **dentro la sua scatola**, non cambia il testo intorno e non ricorda niente.

**Poi, la sera, Carmine l'ha usato davvero** — ha scaricato le linee guida, le ha date a un altro
agente con un suo prompt, e ha portato indietro i risultati. Tutto quello che è emerso è costruito,
sulla stessa PR #64:

- **le linee guida hanno una sezione di stile** («How it should look»): che mestiere ha ogni variabile
  di colore (`--ocean` la rotta, `--artifice` ciò che si muove…) e **quattro colori al massimo**,
  tratti e testo **in proporzione alla larghezza del `viewBox`** (non più «400 × 240» fisso: un
  circuito con tre miglia di finale non ci sta), una figura per blocco, i controlli sotto, **8–15
  secondi** per un circuito, e le **convenzioni di un disegno d'aeroporto** (pista orizzontale con le
  sigle agli estremi, nord in alto altrove, quote con l'unità, una posizione è il suo callsign). Una
  **striscia di valori** (fase, quota, distanza) è ammessa e utile; e che cosa fare quando la richiesta
  **si contraddice** («circuito sinistro» e «vira a destra»): si disegna quello del documento e la
  legenda lo dice. L'esempio della 09/27 è stato corretto perché **violava le regole del file stesso**;
- **le cose vietate si denunciano da sole**: il guscio ascolta `securitypolicyviolation` e
  `window.onerror` e li manda alla pagina, che li scrive sotto l'animazione **solo per lo staff**.
  Scartato, con la ragione nella nota: cercare `fetch(` nel codice al salvataggio — un'euristica che
  grida al lupo;
- **il codice arriva anche da un file**, letto nel browser e **mai caricato**; una pagina intera
  (`<!doctype`) è rifiutata **sia scelta sia incollata** — incollata all'inizio passava;
- **l'anteprima locale**: `/embed/preview` scarica un HTML **generato dallo stesso guscio** che fa
  girare un frammento in un frame sandbox da disco, con lingua, tre fondi, movimento ridotto, 360 px e
  l'elenco dei rifiuti. Le linee guida dicono le **due** strade (una bozza, o questo file) e **vietano
  il ripiego `var HUB = window.HUB || {…}`** nel frammento;
- ⚠️ **in sviluppo `/embed` tornava `index.html`**: mancava da `BACKEND_PATHS`, la lista dei percorsi
  che Vite passa al backend — **la stessa trappola di `/media`**, trovata allo stesso modo da Carmine
  (scaricando le linee guida). Aggiunto, e `devProxy.test.ts` lo nomina. **Ogni percorso nuovo del
  backend che non sta sotto `/api` va in quella lista.**

**Da decidere prima di scrivere codice:**

- la **pubblicazione programmata**, con le sue tre domande (`2026-09-09-il-documento-dice-di-se.md`);
- la **dashboard personale da staffista** su `/staff`, oggi una porta verso la dashboard del primo
  dipartimento, e la forma di **`/me`**: **si progettano per prime in M2**, con una nota su tutte e due
  prima di `05-design-m2.md` (piano 0.59, §13, dove sono scritte le domande che la nota deve chiudere);
- il **gruppo richiudibile** nel generatore di form — sarebbe la **decima** estensione. Serve perché
  lo **stato vuoto di un campo opzionale occupa più spazio del campo**: la SEO misura 536 px e il
  selettore di file disegna «No files yet / Upload one in the media library» anche quando nessuno
  gliel'ha chiesto;
- una parola: nella colonna dei link legali del footer l'intestazione «IVAO» sta sopra un link che si
  chiama anche lui «IVAO» (`footer.legalHeading` o la prima voce di `footer.legal`).

**Da guardare a occhio**, perché nessun test lo dice: la **tipografia** nuova sulle schermate dense
(le liste del back-office, l'editor), dove il cambio di carattere ha cambiato le larghezze.

**Un rumore che non è un difetto:** `Unknown event handler property onValueChange` in console è di
Atmosphere, spiegato in `e2e/smoke.spec.ts`; non si «corregge» togliendo `onValueChange`.

**M2 è divisa in due** (piano §13): il modulo Events parte quando si vuole; il deploy su Plesk aspetta
le risposte A9 **e** la persona che carica, che a oggi non c'è. Prima del codice ci vanno, in
quest'ordine, la **nota sulle due dashboard personali** (`/me` e `/staff`, piano 0.59) e
`05-design-m2.md`, che si può scrivere adesso perché riguarda il modulo e non il deploy.

⚠️ **Tre difetti sono stati trovati aprendo l'applicazione a mano, dopo il tag** — e sono la stessa
cosa vista **tre** volte: **i test provano i pezzi, e niente provava la composizione.** Prima la
composizione dei provider (nessuna schermata si disegnava, §11), poi quella delle route (nessun form
del back-office era raggiungibile, §12), poi quella del layout (tutto funzionava, dentro una colonna
da 255 px, §13). Tutti corretti, tutti con una rete che fallisce se qualcuno li rifà — e la terza
misura la **geometria**, perché le prime due asserivano sul testo e il testo era giusto.

| Fase | Stato |
|---|---|
| F0 bootstrap | mergiata (PR #1) |
| F1 configurazione, avvio, DB | mergiata (PR #2) |
| F2 auth BFF, ruoli, permessi, `/api/me` | mergiata (PR #3 e #4) |
| F3 `IvaoApiClient` e dati `ref_` | mergiata (PR #5) |
| F4 spina dorsale del dominio | mergiata (PR #6) |
| F4bis revisione senior (correzioni, nessun perimetro nuovo) | mergiata (PR #9), vedi §8 |
| F5 `MapCrud` e `links` (server) | mergiata (PR #8) |
| F6 spina dorsale frontend | mergiata (PR #13) |
| F7 contenuti: entità, envelope, publish, blocchi, editor, template | mergiata (PR #17) |
| F8 moduli, admin, manutenzione, ricerca, forkabilità | mergiata (PR #20) |
| **F9 chiusura di M0** | **fusa** (PR #22, `0c387d8`), tag `v0.1.0-m0` e release pubblicata |

### Il tag

**`v0.1.0-m0` punta a `fc0edb2`**, il merge commit del terzo hotfix (PR #28, due genitori,
verificato). Ci è arrivato al **quinto** tentativo, e i quattro precedenti sono la storia di §9, §11,
§12 e §13 — **nessuno è stato lo stesso errore due volte**: il primo tag era finito sulla punta di
F8 perché il rapporto di chiusura conteneva un blocco eseguibile che saltava il merge; il secondo
puntava a F9 fusa, un'applicazione che non si apriva in un browser; il terzo a una che si apriva e
in cui nessun form del back-office era raggiungibile; il quarto a una in cui il back-office era
raggiungibile e disegnato in una colonna da 255 pixel.

La release è pubblicata e **verificata sull'artefatto, non sul commit**: lo zip
(`ivao-division-hub-v0.1.0-m0.zip`) è stato scaricato, scompattato, il suo `wwwroot/` servito, e
**tutti e nove** gli smoke Playwright eseguiti **contro quello** — cioè contro il file che qualcuno
scaricherebbe, non contro una build locale dello stesso commit. Nove su nove, geometria del layout compresa.

⚠️ **Il server con cui lo si serve deve fare il fallback SPA.** Al primo tentativo i quattro smoke
del back-office sono usciti rossi contro un pacchetto perfettamente sano: `python -m http.server` è
statico e basta, quindi un indirizzo profondo come `/staff/ed/links` risponde **404** invece di
servire `index.html`, che è quello che in produzione fa `MapFallbackToFile`. Era un difetto del
banco di prova, non della build — e per due minuti è sembrato il terzo bug della giornata. Lo script
che serve con il fallback sta nello scratchpad della sessione; ricrearlo è una decina di righe, e
il controllo che dice subito da che parte sta il problema è
`curl -o /dev/null -w '%{http_code}' <host>/staff/ed/links`: 404 è il server, non il pacchetto. Porta `wwwroot/`, `locales/{en,it}/`, `seed/content-templates/`, i due
`config/*.example.json`, `LICENSE` e `NOTICE`.

⚠️ **Un grep su un bundle minificato non è una verifica.** Il primo tentativo di controllare che la
correzione fosse dentro il pacchetto è stato cercare `TooltipProvider` negli asset: inutile, perché
i nomi sono manglati e il risultato non distingue «il provider è nel bundle» da «il provider è
montato». La verifica è **comportamentale** o non è.

`release.yml` **dipende da `build-test`**, che dallo stesso giorno include gli smoke in un browser:
i 353 test .NET, i 76 Vitest e i 9 Playwright girano prima che lo zip esista. È la
proprietà per cui quella dipendenza esiste, ed è servita due volte in un giorno.

### Il giro visivo: tre punti su quattro fatti, il quarto no

Fatto e verde: le due liste affiancate **sembrano la stessa schermata** (è il punto di avere un
motore solo, e regge); la **ui-kit nei due temi** monta tutto senza zone chiare rimaste; il **cambio
lingua** funziona ed è ora uno smoke.

⚠️ **Non fatto: anteprima dell'editor contro pagina pubblica.** Richiede un contenuto pubblicato
dietro una **sessione IVAO vera**, che né gli smoke né io possiamo produrre — gli smoke stubbano
`/api/me`. È l'ultimo punto della «definizione di fatto» di M0 (§0.1 punto 3) che nessuno ha ancora
guardato con gli occhi, anche se `ContentEndToEndTests` lo asserisce lato API. La cosa da guardare è
che le due rese siano **indistinguibili**: è lo stesso `ContentRenderer`, e se divergono non lo
stanno usando entrambe. Attenzione a due trappole: il badge dei blocchi Data lo vede **solo lo
staff**, quindi in finestra anonima non c'è ed è corretto; e se si modifica la bozza dopo aver
pubblicato, le due **devono** divergere.

### Che cosa ha trovato davvero il giro visivo, e perché conta per M1

Tre difetti in un giorno, tutti trovati **guardando l'applicazione**, nessuno da un test. E i tre
sono una scala, che vale la pena leggere in ordine perché descrive un punto cieco che si restringe:

| | Che cosa non funzionava | Perché i test non lo vedevano |
|---|---|---|
| §11 | Nessuna schermata si disegnava | Nessun test montava l'albero dei provider |
| §12 | Nessun form era raggiungibile | Nessun test montava la composizione delle route |
| §13 | Tutto funzionava, in una colonna da 255 px | Ogni test chiedeva «c'è?», nessuno «dov'è?» |

Ogni rete nuova ha chiuso il buco che la precedente lasciava aperto, e l'ultima ha dovuto misurare
**pixel** perché il testo era corretto. Se M1 aggiunge schermate, la domanda da farsi non è «ho
scritto i test?» ma **«che cosa, di questa schermata, un test non può vedere?»**.

Le due cose viste e non corrette in §13 — l'intestazione di colonna che riusava la chiave
dell'etichetta del form, e i campi tradotti più stretti degli altri — **sono state chiuse il 5 set
2026** (PR #30), entrambe estendendo un meccanismo invece di aggirarlo: il racconto e le due trappole
che nascondevano stanno in fondo a §13. **M1 non le eredita.**

### Come si apre M1

> Scritta il **5 settembre 2026**, quando M1 si apriva, e lasciata com'era: la regola in cima vale
> ogni volta, il resto è il quadro di quel giorno. **Dove si è arrivati oggi lo dicono l'intestazione
> di questo documento e §19**, non questa sezione — che al 6 set 2026 dice ancora «la prossima
> sessione apre G1», e da G1 a G4 sono chiuse.

⚠️ **`gh pr list` prima di cominciare.** Il 3 set 2026 due sessioni hanno lavorato in parallelo in
worktree diversi senza vedersi: una ha aperto la PR di F5, l'altra ha rivisto F4 e ha mergiato per
prima, e F5 si è ritrovata dodici commit indietro con tre conflitti. Nessun lavoro è andato perso,
ma è stato un caso. Costa due secondi.

**M1 ha il suo design**, scritto il 5 set 2026: `03-design-m1.md` v1.0. Copre il perimetro, il set
dei blocchi (22 nuovi, il catalogo di §9.3 meno `Columns`, meno le tre già coperte da M0, meno quelle
di proprietà di un modulo), le **convenzioni dei blocchi** che chiudono piano §16.C, news e documenti,
il calendario con UI, media, contatti e notifiche, staff directory e live status, la ricerca, il menu
editoriale e le pagine di sistema, le rifiniture dell'editor, e l'ordine di lavoro proposto in tredici
fasi G0–G12.

Quattro decisioni prese aprendo M1, il 5 set 2026: il set dei blocchi è **tutto** quello che il nucleo
possiede; lo **staging Plesk esce da M1 ed entra in M2** (le risposte A9 non ci sono, e §15.2c ora
blocca M2); la **migrazione dei contenuti dal Blazor è manuale**, nessun import; il **debito n.1** —
il giro e2e contro l'API vera — è la **prima** fase di M1, non l'ultima.

**Il piano di implementazione c'è**, `04-piano-implementazione-m1.md` v1.1: una fase per sessione, i
prompt di apertura in §C, i rischi in §E, come `02-` per M0. §12 del design era l'ordine; il piano è
quello che dice cosa consegna ogni fase e con quali test si chiude. **G0 è chiusa** (§14): la
prossima sessione apre **G1**, la media library, con il prompt di §C.

Scrivendolo sono state prese **tre decisioni** che il design lasciava a chi implementa, tutte del 5 set
2026: le dimensioni di un'immagine le legge un **parser di header** per PNG/JPEG/WebP in un helper del
nucleo (niente `ImageSharp`, niente `SkiaSharp` con i suoi asset nativi in un self-contained);
l'upload multipart convive con `MapCrud` **estendendo `CrudOptions`** perché una risorsa possa non
mappare la create, non spostando l'upload su un secondo indirizzo; e le preferenze di notifica sono la
tabella `hub_notification_preferences`, non una colonna di `hub_users`. La terza ha corretto una
contraddizione dentro il design — §5.2 nominava una tabella che §10.2 non contava — che è passato a
**v1.1** e ora dice **sei** tabelle nuove.

**Il punto di partenza è pulito, e vale la pena saperlo prima di cercare code da finire.** Nessuna PR
aperta, working tree pulito, i 442 test verdi rieseguiti oggi, nessun difetto noto in sospeso, e le
due decisioni che il giro visivo aveva lasciato aperte sono state prese (§13). Quello che M1 eredita
sono **debiti scelti**, elencati e ordinati in §10, non lavoro non finito.

Serve solo Docker attivo: le credenziali IVAO ci sono e funzionano, ma da F4 in poi non le usa
nessuno se non chi vuole rifare il login vero.

---

## 1. Come si avvia (locale)

```bash
cp config/ivao-oauth.example.json config/ivao-oauth.json   # e compilarlo; mai committato
docker compose up -d                                        # MariaDB 11.4.10 + Mailpit
dotnet run --project src/IvaoHub.Web                        # API su :5000, migra il DB da sola
cd web && pnpm install && pnpm dev                          # SPA su :5173 (proxy /api, /auth, /health)
```

**Dove stanno le credenziali** (mai *quali*, e mai in chat né in un commit):

| Cosa | Dove | Chi la conosce |
|---|---|---|
| Client OAuth IVAO della divisione | `config/ivao-oauth.json`, gitignored; in alternativa le variabili `Ivao__*` | Carmine. In sviluppo si usa il client di test, registrato su `http://localhost:5173`. |
| Connection string, SMTP, `AllowedHosts`, reti dei proxy fidati | `secrets/<nome-non-indovinabile>.json`, gitignored, o variabili d'ambiente | L'installazione. In sviluppo basta `appsettings.Development.json`. |
| Chiavi Data Protection | `hub-keys/`, gitignored e **persistente** | Nessuno: si perdono e si perdono i token IVAO salvati, che il codice tratta come assenti forzando il re-login. |
| Credenziali del container MariaDB di sviluppo | `docker-compose.yml`, in chiaro e va bene così | Chiunque: è un database usa-e-getta in locale. |

Nessuno di questi file è nel repository, e nessuno finisce nel pacchetto pubblicato: stanno
**accanto** all'applicazione sul server, così un deploy non li sovrascrive mai.

Il login vero si prova da <http://localhost:5173>: «Accedi con IVAO» → consenso → ritorno su `/me`.
Perché funzioni, `LoginUrl` e `RedirectUri` in `config/ivao-oauth.json` devono coincidere **carattere per
carattere** con quelli registrati su IVAO per quel client (in locale: `http://localhost:5173/auth/login` e
`http://localhost:5173/auth/callback`).

Controlli:

```bash
dotnet build IvaoHub.sln                                    # scrive artifacts/openapi/IvaoHub.Web.json
cd web && pnpm gen:api && git diff --exit-code               # rigenera schema.d.ts: deve non muoversi
dotnet test --solution IvaoHub.sln --configuration Release  # richiede Docker (Testcontainers)
cd web && pnpm lint && pnpm format:check && pnpm typecheck && pnpm test && pnpm i18n:check && pnpm build
dotnet publish src/IvaoHub.Web -c Release -r linux-x64 --self-contained -o artifacts/publish
```

⚠️ **`dotnet build` esegue il nostro `Program` per un istante.** È così che
`Microsoft.Extensions.ApiDescription.Server` legge gli endpoint (misurato: se non arriva a
`app.Run()`, il documento esce con `"paths": { }`). Non tocca il database e non chiede il client
OAuth, perché `HubConfiguration.IsOpenApiDocumentGeneration` gli toglie da davanti la validazione di
Production, `ValidateOnStart` dell'OAuth e `InitializeAsync`, e apre una porta effimera sul loopback
invece della 5000. Nota: `docs/internal/decisions/2026-09-03-openapi-a-build-time.md`.

⚠️ **Se `dotnet test` dice «Zero tests ran» con exit code 5, non crederci.** È successo il 3 set 2026 su
Windows in **Debug**: il comando tornava in 110 ms senza eseguire niente, mentre il binario lanciato a
mano (`tests/IvaoHub.UnitTests/bin/Debug/net10.0/IvaoHub.UnitTests.exe`) eseguiva e passava tutti i
test. In **Release**, che è come gira la CI, funziona. Causa non trovata (sospetto il canale fra
`dotnet test` e l'host di Microsoft.Testing.Platform); non è un problema del repository. Regola
pratica: si verifica come verifica la CI, in Release, e in caso di dubbio si lancia il binario.

⚠️ **`seed/content-templates/*.json` fa parte dell'installazione**, come `locales/`. `HubPaths.Seed`
lo trova, `PublishHubFiles` lo mette nel pacchetto, e `ContentTemplateSeeder` lo applica una volta
sola per file, ricordandoselo con la chiave `template.system:<slug>` in `hub_division_settings`. Un
pacchetto senza quella cartella parte lo stesso, con un warning e zero template: un sito senza
template è un sito, un sito che non si avvia no.

Nuova migrazione (**solo additiva**, mai modificare una già mergiata):

```bash
dotnet tool restore
dotnet dotnet-ef migrations add <Nome> --project src/IvaoHub.Core --startup-project src/IvaoHub.Core
```

## 2. Cosa c'è dopo F8

**Configurazione e avvio (F1)**: `config/division.json` versionato + esempi; opzioni validate prima di toccare
il DB; `Localized<T>` con converter EF e convenzione `_i18n`; `HubDbContext` su Pomelo pinnato a MariaDB
11.4.10; 16 tabelle dalla migrazione `Initial`; `HubPaths`, Serilog con correlation id, Data Protection su
`hub-keys/`, `diagnostics/startup.txt`; `/health` con ping DB e `/api/version`.

**Identità (F2)**:

- `StaffRoleMap.Parse(position, divisionCode, firIds)` copre **tutta** la tabella del piano §4.1, con
  l'ordine dei pattern che conta (`T01`–`T99` prima di `TA1`–`TA9`, poi `TAC`, poi `TC`). Una posizione non
  riconosciuta non si perde: resta in `hub_user_staff_positions`.
- `CorePermissions` (13 permessi, `global` dichiarato), `RolePermissionMatrix` (una tabella per livello) e
  `EffectivePermissionsCalculator` (derivati ∪ grant − deny, scadenza, sospensione, `Edit` implica `View`,
  mai globali via grant). Un permesso valido ovunque si salva **una volta sola** con dipartimento nullo:
  altrimenti Director e web team porterebbero ~90 claim nel cookie.
- BFF OIDC ereditato da vIPI: `code` + PKCE, nonce validato, `RequireState=false` con validator dedicato,
  `SaveTokens=false` con i token IVAO salvati **cifrati** in `hub_user_tokens`, `OnRemoteFailure` che manda
  a `/login-error` e **non** rimbalza al login.
- Cookie applicativo `hub.auth` (12 h scorrevoli, `HttpOnly`, `SameSite=Lax`) con claim compatti;
  `OnValidatePrincipal` confronta lo `stamp` con `hub_users.security_stamp` (cache 60 s, invalidata a mano
  da chi scrive) e rigetta il cookie all'istante quando cambia.
- `SuperadminService`: bootstrap da `division.json` **solo** se nel DB non c'è nessun superadmin, hash
  dell'insieme in `hub_division_settings` con riga di audit quando cambia, impossibile togliere l'ultimo.
- `GET /api/me` completo (utente, permessi effettivi, divisione, navigazione, versione); `modules` e
  `registries` restano vuoti fino a F8.
- Guardia CSRF: ogni `POST/PUT/PATCH/DELETE` sotto `/api` e su `/auth/logout` senza
  `X-Requested-With: hub` prende 403. Rate limiting 10/min per IP su `/auth/*`.
- Frontend: `shared/api/client.ts` (openapi-fetch, header CSRF, middleware 401), `features/me/queries.ts`,
  `AppShell` con login/logout, route `/me` e `/login-error` tradotte.
- **166 test verdi** (139 unit + 27 di integrazione su container `mariadb:11.4.10`).

**Dati di riferimento (F3)**:

- `IvaoApiClient` tipizzato, unico punto che parla con IVAO, con retry e circuit breaker dallo
  `StandardResilienceHandler`. Non lancia mai su chiamata fallita: uno snapshot vecchio di un giorno
  batte un sito fermo.
- `IvaoApiTokenProvider`: token `client_credentials` in cache fino a 60 s prima della scadenza; un
  token che vale meno del margine si usa e non si conserva. Gli scope dell'applicazione (`ApiScopes`)
  sono separati da quelli del membro: `client_credentials` non chiede `openid profile email`.
- `RefDataSyncJob`: upsert (mai duplicati) — e, dalla revisione di §8, cancellazione di ciò che una
  risposta **non vuota** non elenca più — in `ref_ivao_centers` e `ref_ivao_airports` con il
  `raw_json` intero, riga in `hub_jobs_log`, cron 03:15 nel fuso della divisione, ed esecuzione
  all'avvio se le tabelle sono vuote. Se IVAO non risponde, la tabella resta com'era.
- `FixtureIvaoApiClient` con `Ivao:UseFixtures=true`, **rifiutato fuori da Development** sia alla
  registrazione sia nel costruttore. Le fixture stanno in `tests/fixtures/ivao/`.
- `IFirDirectory` con cache: `UserSyncService` non legge più la tabella a mano, e una posizione
  `LIRR-CH` diventa `FirChief` appena lo snapshot esiste.
- **182 test verdi** (152 unit + 30 di integrazione).

**Spina dorsale (F4)**:

- `Localized<T>` lato API: `LocalizedJsonConverterFactory` registrato una volta nelle `JsonOptions`
  globali (oggetto `{ "en": …, "it": … }`, un campo assente torna **vuoto e mai null**), e
  `LocalizedRules.Required(DivisionOptions)` per FluentValidation, che porta le lingue mancanti
  nello stato del fallimento invece di dire «non valido».
- Interfacce trasversali in `Division/DomainContracts.cs` (`IOwnedByDepartment`, `IVisible`,
  `IPublishable`, `IAuditable`, `IHasFir`) più gli attributi `[PermissionArea]` e `[Audited]`.
  Marcate: `Link` (tutte tranne publishable, più `IProjectable`), `ContentEntry` (tutte),
  `UserGrant` (solo `IAuditable`), `HubUser` (solo `[Audited]`). `ContentVersion` non ha
  dipartimento: eredita quello del contenuto.
- `HubSaveChangesInterceptor`, **l'unico**, registrato da `AddHubDbContext` e da
  `AddModuleDbContext<T>`: timestamp e audit di `IAuditable` (`created_*` scritti una volta sola e
  mai riscritti), **guardia di scrittura per dipartimento** (`{Area}.Edit`, area dall'attributo o
  dal nome del `DbSet`; spostare una riga fra dipartimenti richiede il permesso su entrambi) che
  lancia `ForbiddenDomainException`, righe di `hub_audit_log` per `[Audited]`, e le proiezioni.
- **Due tempi**: in `SavingChanges` si stampigliano le colonne, si applica la guardia e si raccoglie
  cosa scrivere; in `SavedChanges`, quando le righe nuove hanno finalmente un id, si scrivono audit
  e proiezioni con un secondo `SaveChanges` e un flag di rientranza per contesto. Se il chiamante
  non aveva una transazione, l'interceptor ne apre una propria e la chiude lui; se ce l'aveva, resta
  sua — in entrambi i casi la proiezione è **dentro** la transazione della scrittura.
- Global query filter su ogni entità che è insieme `IVisible` e `IOwnedByDepartment`, costruito per
  riflessione sul modello: `SeesEveryDepartment || Public || (membro && Members) || (staff && Staff)
  || (Department && dipartimenti dell'utente)`, più `status == Published` per le `IPublishable`. Le
  quattro proprietà stanno su `HubDbContext` e leggono `ICurrentUser` **quando la query parte**, non
  quando il contesto viene costruito.
- `BlockDocumentWalker` (puro `JsonNode`): `EnumerateBlocks`, `EnumerateSections`, `ExtractText` per
  lingua e `ValidateEnvelope` (versione, 1 MB, id unici, profondità ≤ 3, tipi noti, chiavi che solo
  un template può avere). Non conosce nessun blocco.
- `IProjectable` + `ProjectionWriter`: upsert per `(source_module, source_id)`, **una riga per
  lingua** in `cms_search_index`, una in `cms_calendar_entries`, e segnali award che non
  sovrascrivono mai uno già gestito. Una bozza proietta `null` per convenzione dell'interceptor,
  non per scelta dell'entità.
- `PermissionRequirement`, `HubPolicyProvider` (ogni nome del catalogo diventa una policy; un nome
  con il punto che non c'è nel catalogo è un'eccezione, non un divieto silenzioso) e
  `DepartmentAuthorizationHandler`, **l'unico handler**, registrati dentro `AddIvaoAuthentication`.
- **214 test verdi** (174 unit + 40 di integrazione). I sette test della spina dorsale di design §8
  stanno in `DomainBackboneTests`; girano sul `DbContext` e su `IAuthorizationService` veri, con un
  `TestCurrentUser` al posto del cookie perché F4 non ha ancora endpoint.

**`MapCrud` e `links` (F5)**:

- **`MapCrud<TEntity, TListDto, TDetailDto, TWriteDto>`** in `src/IvaoHub.Core/Data/Crud/`, unico
  motore CRUD del server. Genera `GET`/`GET {id}`/`POST`/`PUT {id}`/`DELETE {id}` con paginazione
  (`pageSize` **tagliato a 100**: una lista non è un modo di scaricare la tabella), `sort`/`dir` e
  `filter[...]` su **allow-list** (un nome fuori elenco è 400, non un filtro ignorato in silenzio),
  `q` sulle colonne dichiarate, validazione FluentValidation, 409 sulla concorrenza.
- **Due modalità, un ramo.** Dipartimentale quando l'entità è `IOwnedByDepartment`: lista filtrata
  sui `Departments` dell'utente (nessun filtro per chi ha `HasAllDepartments`; 403 per chi tiene il
  permesso ma non ha dipartimenti), e `AuthorizeAsync(entity)` su ogni riga. Globale altrimenti
  (`UserGrant`, `AuditLogEntry` in F8): solo la policy, nessun filtro, nessuna risorsa.
- **`AuthorizeAsync` è chiamato due volte su un `PUT`**: sulla riga com'è salvata (nessuno modifica
  ciò che non è suo) e sulla riga come diventerebbe (nessuno regala una riga a un altro
  dipartimento). Test: `MovingARowToAnotherDepartmentNeedsThePermissionOnBothSides`.
- **`ExtraWritePolicy`** è l'unico gancio di estensione, pronto per `Content.ManageTemplates` in F7.
- **`LocalizedQuery`**, il solo posto che legge una lingua da una colonna JSON in SQL: una
  `HasDbFunction` che diventa `JSON_UNQUOTE(JSON_EXTRACT(col, '$."it"'))`. Due dettagli che sono
  costati tempo e che non vanno rimossi: il parametro `field` ha bisogno di
  `HasParameter("field").HasStoreType("json")`, altrimenti la validazione del modello rifiuta
  `Localized<string>` come tipo non mappabile; e le due `SqlFunctionExpression` hanno bisogno di un
  **type mapping esplicito**, altrimenti «Expression … does not have a type mapping assigned».
- **La concorrenza non ha bisogno di un'interfaccia nuova.** Il motore trova la colonna di
  concorrenza dai metadati EF e, dopo `Apply`, ne copia il valore corrente in `OriginalValue`: una
  `rowVersion` vecchia finisce nel `WHERE`, non aggiorna nessuna riga e diventa 409. Un payload che
  non porta versione (`0001-01-01`) significa «la riga com'è adesso».
- **`ValidationProblem` con chiavi i18n**: `errors[campo] = ["errors.localized.missing"]`, più
  l'estensione `localized` che dice **quali lingue** mancano (dallo stato del fallimento di
  `LocalizedRules`). Il `title` invece è una frase, risolta dal `LocaleCatalog` nella lingua
  dell'utente: un chiamante che non è la nostra SPA riceve comunque qualcosa di leggibile.
- **`LocaleCatalog`** (`Core/Localization/`): legge `locales/{lang}/*.json` e li appiattisce in una
  mappa per lingua. I namespace sono un dettaglio di caricamento del client, non parte della chiave,
  quindi `nav.home` e `errors.localized.missing` si scrivono uguali sul server; due namespace che
  dichiarano la stessa chiave sono un'eccezione, non un ordine di lettura da indovinare.
- **`DomainExceptionHandler`** (`Core/Services/`) + `AddProblemDetails`: `ForbiddenDomainException`
  → 403 (e un warning nei log, perché se morde la rete dell'interceptor significa che una policy è
  stata dimenticata), `DbUpdateConcurrencyException` → 409.
- **Le policy dei permessi autenticano sul cookie**, non sullo schema di challenge di default: uno
  `RequireAuthorization("Links.View")` su `/api` deve rispondere **401**, non un 302 verso IVAO.
  Era un bug latente da F2 che nessuno poteva vedere finché non esisteva un endpoint protetto.
- **`/api/links`** in `Core/Content/LinksEndpoints.cs`: ~40 righe di configurazione e nient'altro.
  DTO più mapper Mapperly (`LinkDtos.cs`) e `LinkWriteDtoValidator` (titolo in tutte le lingue, URL
  assoluta http/https, `Sort ≥ 0`, lunghezze delle colonne).
- **OpenAPI a build-time** in `artifacts/openapi/IvaoHub.Web.json`, con il transformer che marca
  ogni `Localized<T>` come `x-localized: true` **e ne scrive la forma** (`additionalProperties`):
  un tipo con un converter proprio è opaco alla generazione dello schema e senza questo arriverebbe
  in TypeScript come `unknown`. `/api/me` e `/api/version` sono passati a `TypedResults` perché il
  loro payload finisse nel documento.
- **`pnpm gen:api`** → `web/src/shared/api/schema.d.ts`, committato, con uno step di CI che lo
  rigenera e fallisce sul diff. `client.ts` è ora `createClient<paths>` e `bootstrap.ts` è solo un
  elenco di alias: il tipo `ApiPaths` scritto a mano non esiste più.
- **Il pacchetto pubblicato** porta `locales/`, i `config/*.example.json`, `LICENSE` e `NOTICE`
  (target `PublishHubFiles`), verificato da uno step di CI.
- **244 test verdi** (194 unit + 50 di integrazione). I dieci di `MapCrudLinksEndToEndTests` girano
  sul cookie vero e sulle policy vere, con cinque identità: superadmin, coordinatore ED, advisor
  FOD, membro, anonimo.

**Provato contro l'API vera il 3 set 2026**: `client_credentials` **senza nessuno scope** basta per
`/v2/centers` e `/v2/airports/all`. Per la divisione IT tornano 7 centri (LIBB, LIMM, LIPP, LIRO,
LIRR, LIVK, LIZZ) e 221 aeroporti, tutti con le piste. Le fixture restano per la CI e per chi forka
senza credenziali.

**Spina dorsale frontend (F6)**:

- **Tre layout dietro le loro guardie**, ricetta 1 del design: `_public` (aperto), `_member`
  (`/me`, redirect al login per `href` perché `/auth/login` è un endpoint Kestrel), `_staff`
  (`/staff/*`, redirect al login se anonimo e a `/forbidden` se non staff — due risposte diverse
  apposta, mandare la seconda al login è un ciclo). Il bootstrap si carica **una volta** nel root
  con `ensureQueryData` e sta nel context: nessuna guardia fa una fetch propria.
- **`DataList`**: `DataTable` di Atmosphere in modalità server-side, guidato dai search params
  tipizzati della route. La paginazione la disegniamo noi perché quella di Atmosphere scrive
  «Rows per page» in inglese; il menu di visibilità colonne è spento per lo stesso motivo. Le
  colonne sono **descrizioni** (`col.localized`, `col.badge`, `col.date`, `col.department`,
  `col.boolean`, `col.number`, `col.text`), così `features/<x>/list.ts` resta TypeScript senza JSX.
- **`SchemaForm`**: cammina uno schema zod 4 e disegna il form. `localized()` → `LocaleFields` (una
  tab per lingua, badge «vuoto», bottone «copia da»), `.meta({ multiline })` → textarea,
  `.meta({ hidden })` → campo che viaggia e non si vede (`rowVersion`), `z.enum` → select con le
  etichette da `<ns>.options.<path>.<valore>`. Un tipo non coperto **lancia**. Dentro una lista
  ripetibile l'etichetta usa il path dello schema e l'indice resta solo nel nome del campo.
- **`useProblemDetails`**: `errors[campo]` → il campo, con la chiave i18n risolta; se l'estensione
  `localized` dice quali lingue mancano, la frase le **nomina** (`Intl.DisplayNames`, così una
  lingua nuova non ha bisogno di una chiave sua). Quello che non riguarda un campo (409, 403) va in
  `ProblemAlert`.
- **Back-office `links`**: `/staff/$dept/links` e `/staff/$dept/links/$id`, **zero JSX di tabella o
  di form**. Il perimetro di F6 è dimostrato lì e da nessuna altra parte.
- **`/staff/admin/ui-kit`** dietro `Admin.Access`: monta ogni componente dell'elenco chiuso e ogni
  blocco del registry. `UI_KIT_SECTIONS` è una lista di dati e non markup, apposta: il test la legge
  senza montare router, query client e i18n.
- **`shared/modules.ts`** (`ModuleManifest`, `BlockRegistration`, `WidgetRegistration`,
  `RouteDefinition`) e **`app/registry.ts`**, che compone il registry del nucleo con quelli dei
  moduli. Riempiti in F8: `atc` è il primo.
- **`PUT /api/me/locale`** (`Core/Auth/LocaleEndpoints.cs`) e **`hasAllDepartments`** nel bootstrap.
- **35 test Vitest** (generatore per ogni tipo di campo, `LocaleFields`, `ProblemDetails`,
  registry ⇄ ui-kit, schema-entità ⇄ contratto, `deptParam`, search params) e **286 .NET**.

**Contenuti (F7)** — la fase che dimostra §9.3 del piano per intero:

- **`BlockDocumentWalker.ValidateEnvelope` completo.** Oltre a versione, dimensione, `id` univoci,
  profondità e tipo noto, ora controlla `layout` (insieme chiuso), `renderMode ∈ {live, frozen}` e
  `column` **dentro le colonne che il layout della sua sezione ha**. Nuovo `MissingLocales(body)`:
  ogni valore tradotto dentro le `props` che non è scritto in tutte le lingue, col suo percorso —
  è la metà di §5.5 che la pubblicazione chiede, l'altra è `Title.HasAll`.
- **`BlockRegistry` + `IBlockDescriptor`** (`Core/Content/BlockRegistry.cs`): composto dal container
  da ogni `IBlockDescriptor` registrato, quindi un modulo aggiunge un blocco senza che il nucleo ne
  sappia il nome. `CoreBlocks.All` sono i cinque di §5.4. Pubblicati in `/api/me` come
  `BootstrapBlock` (era `string[]`).
- **`IDataBlockProvider` + `DataBlockProviders` + `LinkListProvider`**, e
  `GET /api/blocks/data/{type}?props=<base64url>`. Il provider legge **senza** `IgnoreQueryFilters`:
  è un lettore come gli altri, e la visibilità la decide il global query filter. Le `props`
  viaggiano base64**url** perché un `+` in una query string è uno spazio; il server accetta
  entrambi gli alfabeti.
- **`/api/content` è `MapCrud`**, come `links`, con tre cose in più registrate sullo stesso gruppo:
  `POST /from-template/{templateId}`, `POST /{id}/publish`, `GET /public/{kind}/{slug}`. Il motore
  non ha imparato niente sui contenuti; le tre cose che una pagina sa fare e un link no stanno
  fuori dal motore, nello stesso file.
- **`ExtraWritePolicy` ha il suo primo uso vero**: `IsTemplate → Content.ManageTemplates`. Il test
  `TemplateEditRequiresManageTemplates` lo prova con un advisor WD, che tiene `Content.Edit` su WD
  e non `ManageTemplates`: è l'unica identità che distingue il gancio dalla policy di scrittura.
- **`ContentPublishService`**: (1) tutte le lingue, sul titolo e dentro le `props`, altrimenti 400
  con un percorso per problema e l'estensione `localized`; (2) ogni blocco `Data` con
  `renderMode = frozen` viene risolto **adesso** e la risposta finisce in `frozen`, mentre ogni
  altro blocco vede il proprio `frozen` azzerato — senza quello, rimettere un blocco `live` non
  cambierebbe niente; (3) `ContentVersion` con `Version = max+1`; (4) `Status = Published`, che è
  ciò che fa proiettare l'interceptor e passare il query filter. Tutto dentro **una** transazione
  esplicita, che l'interceptor riusa invece di aprirne una sua.
- **La bozza non viene riscritta.** La cattura vive nella versione. Ripubblicare cattura di nuovo,
  ed è tutto ciò che «ripubblica per aggiornare» significa.
- **`ContentTemplateSeeder`** e `seed/content-templates/{section-page,about,policy}.json`. I file
  portano `{ "$t": "seed.templates…" }` al posto del testo, risolto al seed nelle lingue della
  divisione: una divisione che parla solo inglese non riceve una parola di italiano. Due test unit
  li validano con lo stesso walker dell'API e rifiutano un oggetto tradotto scritto a mano dentro
  un seed.
- **Frontend `web/src/blocks/`**: `envelope.ts` (zod dell'envelope, `readBody` che non lancia mai),
  `schemas.ts`, `blocks.tsx`, `core.ts`, `registry.ts`, `ContentRenderer.tsx`, `data.ts`. Il
  renderer disegna sezioni e colonne, mostra la cattura quando c'è e chiede al provider quando non
  c'è, e avvisa **solo lo staff** di un blocco che non sa disegnare.
- **Editor a lista** (`features/content/`): albero sezioni/blocchi a sinistra, `SchemaForm` di ciò
  che è selezionato a destra, metadati in alto, anteprima con lo **stesso** renderer del pubblico.
  Le regole del template (`locked`, `required`, `allowedBlocks`) l'editor le legge **dal template**,
  per `key` di sezione: la copia non le porta con sé, e non potrebbe.
- **`/_public/$slug`**: la ricetta 3 del design, che legge solo la versione pubblicata.
- **Una cattura non può essere più visibile della pagina che la contiene.** Un provider riceve un
  `DataBlockContext`: `null` sul percorso `live` — lì il lettore è il lettore e il query filter ha
  già risposto — e la visibilità più il dipartimento del contenuto quando la risposta sta per
  essere congelata. Il tetto è una tabella in `Core/Division/VisibilityCeiling.cs`, non un
  ordinamento. **Non è una seconda copia del query filter**: quello risponde «questo lettore può
  vedere questa riga», questo risponde «questa riga può essere copiata dentro una pagina che
  leggerà qualcun altro», ed esiste solo perché la pubblicazione copia.
- **Il generatore di form ha imparato tre cose** (tutte regola (b), tutte chieste da un blocco):
  legge il `.default()` di un campo; disegna una select per un numero `.meta({ choices })`; dà a
  una `z.enum` opzionale la voce «nessuno». Senza l'ultima, una select non ha modo di tornare
  indietro e la prima scelta sarebbe definitiva.
- **322 test .NET** (237 unit + 85 integrazione) e **69 Vitest**. I nove di
  `ContentEndToEndTests` sono l'accettazione di M0 eseguita: da template, pubblicata, letta da un
  anonimo, un link in più che **non** la cambia, e il ritorno a `live` che la fa cambiare.

**Moduli, amministrazione, ricerca (F8)** — la fase in cui il nucleo smette di essere l'unica cosa:

- **`IModule` e `ModuleBase`** (`Core/Modules/`): chiave, dipartimento, opzionalità, permessi, voci di
  menu pubbliche e di staff, blocchi, widget, esclusioni dal fallback della SPA, `ConfigureServices`,
  `MapEndpoints`, `DbContextTypes`. `ModuleBase` rende vuoto tutto tranne `Key`, quindi `AtcModule`
  è lungo trenta righe e non centotrenta.
- **`ModuleRegistry`** riceve l'elenco esplicito di `IvaoHub.Web/Modules.cs`, esclude gli opzionali
  che `division.modules` nomina con `false` (**il silenzio vale sì**: una release che aggiunge un
  modulo non deve aspettare che ogni divisione modifichi la configurazione), e compone
  `PublicNavigation`, `StaffNavigation`, `SpaFallbackExclusions`. `ForApiPath` dice a quale modulo
  appartiene una richiesta leggendo il percorso, ed è scritta a mano invece che con una regex perché
  gira su ogni richiesta.
- **Le esclusioni cablate di F0 non ci sono più**: `HubPipeline` tiene le sue sei (`/api`, i tre
  `/auth/*`, `/health`, `/openapi`, `/scalar`) e il resto — `/services/vsop`, `/vsop`, `/_content`,
  `/_framework` — arriva da `AtcModule`, che è il modulo che sa perché esistono.
- **`ModuleMaintenanceMiddleware`** sta **prima del routing** e dopo l'autenticazione: mentre un
  modulo è chiuso, ogni verbo che non sia `GET`/`HEAD`/`OPTIONS`/`TRACE` sotto `/api/<key>` prende
  503 con il titolo risolto da `errors.maintenance.title` e l'estensione `module` — anche su un
  indirizzo che quel modulo non ha, perché «chiuso» vale per il prefisso e non per l'elenco delle
  rotte. Le letture passano: un dipartimento che riorganizza i propri dati non vuole che le sue
  pagine diventino bianche, vuole che nessuno tocchi niente.
- **`PermissionCatalog`** (`Auth/Permissions/`): il catalogo diventa **composto**, nucleo ∪ moduli
  abilitati, e lo interrogano `HubPolicyProvider`, `EffectivePermissionsCalculator` e
  `GrantWriteDtoValidator`. `CorePermissions` resta i nomi e la lista del nucleo; `PermissionCatalog.Core`
  è il catalogo di un hub senza moduli, ed è quello che usano i test unitari.
- **`MapCrud` in modalità globale ha tre usi veri**: `/api/admin/grants` (lettura e scrittura dietro
  `Permissions.Manage`), `/api/admin/audit` (`ReadOnly = true`, dietro `Audit.View`), e fuori dal
  motore `/api/admin/superadmins`, che è visibile **solo a un superadmin** — il catalogo non ha
  niente sopra `Permissions.Manage`, di proposito, perché un permesso capace di distribuire lo
  scavalco renderebbe lo scavalco ordinario.
- **`GrantWriteDtoValidator`** impone le tre regole che sono il perimetro del modello dei permessi:
  solo un nome del catalogo, mai un permesso globale, solo a chi questa divisione conta come staff.
  Ognuna risponde con la propria chiave i18n sul campo giusto.
- **`IAffectsUserSession`** (nota `2026-09-04-grant-e-sessione.md`, decisa da Carmine): l'entità
  dichiara di quale VID decide la sessione, e l'interceptor rigenera lo `security_stamp` **dentro la
  transazione** e svuota la cache **dopo il commit**. `UserGrant` è la prima e in M0 l'unica.
- **`DomainRefusalException`** (`Core/Services/`): «non si può, ed ecco la chiave i18n del perché».
  `DomainExceptionHandler` la trasforma nello stesso 400 con una chiave per campo che produce un
  validatore, quindi «l'ultimo superadmin non si toglie» arriva al form per la strada che il form
  già conosce. `SuperadminService` non lancia più frasi inglesi.
- **`GET /api/search`** (`Core/Content/SearchEndpoints.cs`) + **`FullTextSearch`** (`Core/Data/`):
  `EF.Functions.Match` in modalità natural language su `title`/`text` di `cms_search_index`, filtrato
  per lingua, **senza** `IgnoreQueryFilters` — le righe dell'indice dichiarano proprietario e
  visibilità, quindi il query filter globale le restringe come qualsiasi altra cosa. Anonimo.
  M0 si ferma all'endpoint: la schermata è M1.
- **`DivisionSetting` è `[Audited]`**: accendere la manutenzione lascia una riga, scritta
  dall'interceptor e non dal servizio. Effetto collaterale voluto: anche i template seedati e il
  cambio dell'hash dei superadmin lasciano una riga, con VID 0, che è la risposta giusta per una cosa
  che un'installazione fa a se stessa.
- **`/api/me` porta tre cose in più**: `modules` (tutti quelli della build, con `enabled` e
  `maintenance`), `registries.widgets` e `registries.permissions` — il **catalogo**, non i permessi
  di chi chiede. Non esiste nessun `GET /api/admin/modules`: la stessa domanda con due risposte
  sarebbe la seconda cosa da tenere allineata.
- **`WidgetRegistry`** è composto dal container come `BlockRegistry`; il nucleo registra `welcome`,
  `/me` è diventata la dashboard che compone quello che il server dichiara, e `WelcomeWidget` è
  quello che prima era il corpo di `MePage`.
- **Frontend del modulo**: `web/src/modules/atc/` con manifest, pagina, e `locales/{en,it}/atc.json`;
  `pnpm i18n:sync` li copia in `locales/`, i copiati sono **committati** e la CI fallisce sul diff —
  stessa ricetta di `pnpm gen:api`, e per due ragioni concrete: un `dotnet run` senza pnpm deve
  comunque trovare ogni file di lingua, e un `dotnet publish` non deve dipendere da quale dei due
  target MSBuild ha girato per primo.
- **Le rotte dei moduli si registrano dal manifest**, in `app/router.ts`: il generatore di TanStack
  scansiona una cartella sola e il codice di un modulo sta altrove, quindi le rotte entrano
  nell'albero generato per l'altra via che il design §6.5 prevede. Sono montate sotto `_public`, così
  una pagina di modulo ha lo stesso header e lo stesso footer di tutte le altre; non sono in
  `FileRouteTypes`, quindi `<Link to="/atc">` non compilerebbe — ed è esattamente il caso per cui
  `RouterAnchor` esiste già.
- **Tre schermate di amministrazione**: `/staff/admin/permissions` (+ `$id` e il pannello superadmin),
  `/staff/admin/modules`, `/staff/admin/audit`. La prima è la ricetta 2 senza dipartimento
  nell'indirizzo, e sembra identica a quelle dipartimentali: è il punto di avere un motore solo.
- **La ui-kit ha il terzo lato**: una sezione in cima confronta quello che il server dichiara con
  quello che questa build ha registrato (`registryDiff.ts`, funzione pura), e lo dice a parole. Il
  test `web/src/modules/manifest.test.ts` legge i sorgenti C# dei moduli e i manifest e pretende che
  dichiarino gli stessi blocchi, gli stessi widget e le stesse chiavi.
- **`ForkabilityXxDivision`**: `IVAOHUB_ROOT` su una radice temporanea con `config/division.xx.json`,
  `locales/en/` e `seed/`, un database creato apposta (come root, perché l'utente applicativo di un
  container MariaDB non può crearne uno), e la catena di migrazioni che gira da zero. Nessuna
  risposta contiene `IT-`, `LIRR`, `Italia`, `Italy` o `it.ivao.aero`, e i template seedati hanno la
  sola chiave `en`.
- **353 test .NET** (253 unit + 100 integrazione) e **74 Vitest**.

**Chiusura (F9)** — la fase che verifica invece di costruire, e che quindi vale soprattutto per
quello che ha *trovato*:

- **La revisione §16.E su tutto il codice** sta in `decisions/2026-09-04-m0-review.md`: le undici
  domande del template di PR lette una per una contro 119 file `.cs`, 110 `.ts`/`.tsx` e 40 file di
  test. Le eccezioni sono **tre schermate** che non passano dal motore lista+form, e sono tutte lo
  stesso caso: dietro non c'è una risorsa paginata (l'elenco dei moduli è quello del bootstrap,
  quello dei superadmin è un `IReadOnlyList<int>`, e il dettaglio dell'audit non esiste). Tutto il
  resto — nessun `*_translations`, un handler solo, nessun `fetch` a mano, nessun componente fuori
  dall'elenco, nessuna FK fra contesti, nessun `ExecuteDelete`, `IgnoreQueryFilters` nei due soli
  posti previsti, migrazioni additive, zero `TODO` — è verificato riga per riga e non a memoria.
- **Tre stringhe visibili all'utente erano nel codice**, e sono l'unica modifica al codice di
  produzione che F9 contiene. La più istruttiva è `aria-label="breadcrumb"` in `PageShell`: era lì
  da F6 ed è sopravvissuta a tre giri di revisione **perché non si vede** — la legge solo uno screen
  reader, e lo faceva in inglese a un lettore italiano su ogni pagina di `/staff`. Le altre due sono
  un `placeholder` di esempio e il dominio di questa divisione dentro il messaggio con cui l'app si
  rifiuta di partire senza `AllowedHosts`. Quest'ultima `ForkabilityXxDivisionTests` non poteva
  prenderla: quel test controlla le **risposte HTTP**, e un messaggio di avvio non è una risposta.
  È un limite del test che vale la pena conoscere.
- **`tools/demo-m0.md`** (inglese): la demo end-to-end che §16.15 chiede, in sette parti, dalla
  cartella vuota alla pagina pubblicata, con la checklist «definizione di fatto» del design §0.1
  spuntata e il nome del test che asserisce la stessa cosa sotto ogni parte.
- **`docs/FORKING.md`** ha i passi reali di un fork, in ordine, e la frase che li riassume: nessuno
  di quei passi è la modifica di un file sorgente.
- **Playwright non è entrato in M0**, deciso da Carmine all'apertura della fase: non è fra i cinque
  task di F9, il design §8 lo dichiara non bloccante, e la demo che il piano chiede è quella da
  eseguire a mano. È la prima voce del backlog di M1 (§10).

## 3. Regole già attive (non aggirarle nelle fasi successive)

- ESLint blocca `fetch` fuori da `shared/api`, `<svg>` fuori da `shared/icons` e `blocks`, import dal nucleo
  verso `modules/` e import tra due moduli.
- Un campo tradotto è **solo** una colonna JSON `Localized<T>`: nessuna tabella `*_translations`.
- Gli enum si salvano come stringa; la conversione è registrata una volta sola.
- La concorrenza ottimistica passa da `HasRowVersion(...)`.
- Le migrazioni sono **solo additive**; `Initial` non si tocca più.
- L'identità si legge **solo** da `ICurrentUser`. Nessun endpoint guarda i claim a mano.
- Con IVAO parla **solo** `IvaoApiClient`: retry, circuit breaker e cache del token esistono una volta.
- **«Questo nomina IVAO?»** — regola nuova del 5 set 2026 (piano §4.2, PR #31), accanto a quella che
  il progetto applica dal primo giorno, «questo nomina l'Italia?». Il codice specifico di IVAO sta in
  `Core/Ivao/`, nella metà IVAO di `Core/Auth/` (`Ivao*.cs`, `UserSyncService`, `StaffRoleMap`), nelle
  tabelle `ref_ivao_*` e nell'enum `Department` — **una ventina di file su 119** — e da nessun'altra
  parte. Fuori dal perimetro lo nominano per forza, e va bene, solo `HubDbContext` (i `DbSet` dei dati
  `ref_`) e la composition root di `IvaoHub.Web`. Verificato, non assunto: `IIvaoApiClient` risulta
  usato solo dentro `Core/Ivao/`, e **13 tabelle su 15** non sanno cosa sia IVAO.
  È una domanda da farsi mentre si scrive, **non un'astrazione da costruire**: un `IIdentityProvider`
  o un `Department` configurabile sarebbero codice speculativo che peggiora questo prodotto, e per
  CLAUDE.md §5 vorrebbero comunque una nota di decisione prima. **Conta adesso** perché M1 e i moduli
  di dipartimento aggiungeranno molte volte il volume attuale sopra un nucleo che oggi è pulito.
- Una configurazione che decide quale servizio usare si legge **quando il servizio viene costruito**,
  non quando viene registrato: un test host e un deploy aggiungono sorgenti dopo la registrazione.
  (Ci siamo cascati due volte: connection string in F1, fixture in F3.)
- Un `ClaimsPrincipal` dell'hub si costruisce **solo** con `HubClaims.BuildIdentity`: il login vero e il
  login finto dei test producono lo stesso cookie, quindi i test provano la cosa vera.
- Audit, timestamp e proiezioni **non si scrivono a mano**: li fa l'interceptor. Un servizio che
  aggiunge una riga in `hub_audit_log` o in `cms_search_index` sta duplicando un meccanismo.
- La visibilità **non si filtra in un endpoint**: c'è il global query filter. Il back office legge
  con `IgnoreQueryFilters`, e solo da `src/IvaoHub.Core/Data/Crud/` (test di architettura).
- Un handler di autorizzazione è **uno solo**; una policy è un permesso del catalogo. Chi ha bisogno
  di un permesso nuovo lo aggiunge al catalogo e alla matrice, non scrive un handler.
- Un contesto EF si registra **solo** con `AddHubDbContext`/`AddModuleDbContext<T>`: sono i due punti
  che agganciano l'interceptor.
- Un CRUD si espone **solo** con `MapCrud`. Un endpoint scritto a mano che pagina, filtra o
  autorizza una riga sta riscrivendo il motore; se il motore non copre il caso, si estende il
  motore (regola (b) di CLAUDE.md §5).
- La paginazione, l'allow-list di `sort` e `filter`, e il `ValidationProblem` vivono **una volta**,
  in `Core/Data/Crud/`. Nessun endpoint reinventa l'envelope della lista: è `PagedResult<T>`.
- I tipi TypeScript dell'API si **generano** (`pnpm gen:api`); nessuno li scrive a mano. Un endpoint
  nuovo che risponde `IResult` invece di `TypedResults` non finisce nel documento e quindi non
  esiste per il client: si tipizza la risposta.
- Il server non manda prose nella parte macchina di una risposta: `errors[campo]` sono chiavi i18n.
  Le frasi le risolve il `LocaleCatalog`, dagli stessi `locales/` della SPA.
- Un permesso del catalogo diventa una policy che autentica sul **cookie applicativo**: `/api`
  risponde 401 a chi non è autenticato, mai un redirect.
- **Niente `ExecuteDelete`/`ExecuteUpdate`**: vanno dritti al server e non passano dall'interceptor,
  quindi sono un buco nell'audit, nella guardia e nelle proiezioni. Un test di architettura li vieta
  su tutto `src/`.
- **`HasAllDepartments` non si deduce dai permessi**: è il claim `alldept`, scritto da
  `HubClaims.BuildIdentity`. Chi ha bisogno di sapere «raggiunge ogni dipartimento?» lo chiede a
  `ICurrentUser`, non alla forma della lista.
- **La regola «tiene questo permesso?» sta in `PermissionSet`**, e la chiamano sia
  `HttpContextCurrentUser` sia i doppioni dei test. Una copia in un test è un posto dove il codice
  provato e quello vero divergono in silenzio.
- **Una schermata di back-office non contiene una tabella né un form.** Una lista è un elenco di
  `ColumnSpec` più `DataList`; un form è uno schema zod più `SchemaForm`. Se il generatore non copre
  un caso, si estende il generatore (`shared/forms/schema.ts`): lancia apposta invece di saltare il
  campo, così la scorciatoia non è nemmeno silenziosa.
- **Nessuna stringa utente nel codice, e adesso è verificato anche sul codice.** `pnpm i18n:check`
  controlla che le lingue siano allineate **e** che ogni chiave scritta come stringa letterale in
  `src/` esista in tutte. Una chiave costruita a runtime non è raggiungibile: chi ne aggiunge una
  aggiunge anche il test che rende il testo.
- **Solo `shared/api/department.ts` converte un dipartimento fra URL ed enum.** Lo usano le route,
  la sidebar e il `filter[ownerDepartment]`. Un secondo posto è un posto dove `ed` e `ED` divergono.
- **`filter[nome]=valore` si scrive in un posto solo lato client**, `listQuerySerializer`: non è nel
  contratto (i suoi nomi sono le proprietà dell'entità), quindi il client generato non lo tipizza.
- **`web/src/modules/index.ts` lo legge solo `app/registry.ts`.** ESLint vieta a `blocks/`,
  `features/`, `routes/` e `shared/` di toccare `src/modules`, e vieta ad `app/` di entrare dentro
  una cartella di modulo: la lista dei manifest sì, le sue viscere no.
- **Il backend non legge mai una `props`.** Valida l'envelope, ne estrae il testo per la ricerca
  con il walker, e passa le proprietà opache al provider. Lo schema di un blocco esiste **solo** in
  TypeScript, ed è lo stesso che `SchemaForm` disegna: una copia in C# sarebbe la seconda
  descrizione di un blocco, cioè quella che va fuori sincrono.
- **Il query filter risponde a una domanda sola: «questo lettore può vedere questa riga».** Chi
  *copia* una riga dentro qualcosa che leggerà qualcun altro — oggi solo la pubblicazione, con un
  blocco `frozen` — ha una seconda domanda, e la risposta è `VisibilityCeiling`. Non allargare il
  query filter per coprirla, e non scrivere un terzo posto che ragiona sulle visibilità.
- **`IgnoreQueryFilters` si chiede a `CrudSource.BackOffice<T>`.** Il test di architettura non è
  cambiato: quella chiamata esiste solo in `Core/Data/Crud/` e in `ProjectionWriter`. Chi ha
  bisogno di leggere una bozza — la pubblicazione è la prima — chiede lì.
- **Un seed scrive come l'installazione, cioè da anonimo.** La guardia di scrittura
  dell'interceptor lascia stare chi non è autenticato proprio perché è l'applicazione stessa. Vale
  anche per i test: il doppione di `ICurrentUser` di `HubWebApplicationFactory` è anonimo finché
  `ApplicationStarted` non è passato, altrimenti l'avvio girerebbe come il coordinatore che il test
  aveva in mente e il seeder si prenderebbe un 403.
- **Un blocco è tre file, non uno.** Schema in `blocks/schemas.ts`, componente in `blocks.tsx`,
  registrazione in `core.ts`. Non è pedanteria: un modulo che esporta componenti e costanti insieme
  perde il fast refresh, ed è una cosa che si paga ogni giorno.
- **Le chiavi i18n costruite a runtime hanno il loro test.** `pnpm i18n:check` non le vede;
  `blocks/registry.test.ts` legge i file di lingua e controlla `blocks.<tipo>.label`, i campi e le
  opzioni di ogni blocco del registry. Chi aggiunge un blocco non aggiunge un test: quello c'è già.
- **Un modulo si aggiunge in due elenchi espliciti e in nessun altro posto**: `IvaoHub.Web/Modules.cs`
  e `web/src/modules/index.ts`. Niente scansione delle assembly, niente `import` dinamico: «quali
  moduli ha questa build?» è una domanda a cui si risponde aprendo un file.
- **Il catalogo dei permessi si chiede a `PermissionCatalog`, mai a `CorePermissions`.** La seconda è
  il contributo del nucleo; il primo è quello che l'installazione ha davvero, moduli inclusi.
- **Un contesto EF si registra solo con `AddHubDbContext`/`AddModuleDbContext<T>`**, ed è ora un
  test di architettura (`AddDbContext<` vietato altrove sotto `src/`). Un contesto registrato a mano
  scriverebbe senza audit, senza guardia e senza proiezioni, e `MapCrud` — che risolve il contesto
  per tipo dal container — lo servirebbe volentieri.
- **Una riga che decide la sessione di qualcuno lo dichiara** (`IAffectsUserSession`), e lo stamp lo
  rigenera l'interceptor. Un servizio che scrivesse `user.SecurityStamp = …` per conto proprio
  starebbe duplicando un meccanismo, esattamente come chi scrive una riga di audit a mano.
- **Un endpoint di modulo vive sotto `/api/<key>` e da nessun'altra parte.** È ciò che rende
  possibile la manutenzione: il middleware riconosce il modulo dal percorso.
- **Le parole di un modulo stanno in `web/src/modules/<key>/locales/`**, e `pnpm i18n:sync` le copia
  in `locales/`. Le copie sono committate e portano `_source`: chi le modifica sta modificando la
  copia sbagliata, e la CI glielo dice con un diff.
- **Nessun form si scrive a mano, e il generatore lo rende impossibile piuttosto che sconsigliato**:
  su un tipo che non sa disegnare **lancia**, e da G2 lancia anche su un campo media senza libreria e
  su un istante senza fuso. Quella proprietà non si indebolisce per far passare una fase.
- **Un identificativo di media non si digita mai**: `.meta({ media: true })` apre `MediaPicker`.
  Un'icona non si digita: `.meta({ icon: true })` offre l'allowlist di `shared/icons`. Una data e un
  istante sono input nativi il cui valore resta **ISO in UTC**, e un istante mostra sotto l'ora del
  fuso della divisione.
- **Le chiavi i18n dei figli di un gruppo si scrivono piatte**: `"seo"` accanto a `"seo.title"`.
  i18next risolve una chiave puntata in entrambi i modi (misurato), e un `seo` annidato sarebbe un
  oggetto dove il nome del gruppo deve essere una parola.
- **Un file caricato non tiene il nome che aveva.** Il nome su disco lo genera `MediaStorage` e non
  deriva mai da quello dell'upload: due dipartimenti che caricano `logo.png` non si sovrascrivono, e
  un nome che qualcuno ha digitato non diventa un percorso. La stessa classe è l'unica che apre un
  file della libreria, e apre solo ciò che ha la forma che ha generato.
- **Che tipo sia un file lo dicono i suoi byte, mai l'intestazione che li accompagnava.**
  `MediaFormats.Detect` decide sia se un caricamento entra sia con che cosa viene servito.
- **`mediaId` è il nome con cui un blocco nomina un file**, a qualunque profondità, ed è una
  convenzione dichiarata in `docs/UI-GUIDELINES.md` perché il server non può leggere lo schema di un
  blocco. `JsonQuery` è l'unico posto che chiede a un `body_json` se nomina un id; un blocco che
  inventasse un altro nome si vedrebbe cancellare il file sotto i piedi — ed è per questo che lo
  sfondo di una sezione porta `mediaId` e non `backgroundMediaId` (§17).
  Un blocco che mostra molti file tiene una **lista di oggetti** con dentro `mediaId`
  (`images[] { mediaId }`), perché il generatore disegna liste di oggetti; `mediaIds[]`, un array
  nudo, resta capito dalla stessa query e non lo scrive più nessuno.
- **Una risorsa dice come si chiama nel contratto**, `CrudOptions.Name`, quando non basta l'area
  dei permessi. Due risorse nella stessa area — `/api/content` e `/api/categories` — rispondevano
  entrambe a `ContentList`, e il generatore del client teneva l'ultima letta: una risorsa che
  sparisce dal client senza che niente lo dica.
- **Le righe che nessuno scrive si dichiarano sulla risorsa**, `CrudOptions.ReadOnlyRows`. Non è un
  permesso e non c'è permesso che le sblocchi — **nemmeno un superadmin** — perché sono righe che
  qualcos'altro scrive: una modifica a mano tornerebbe indietro al primo salvataggio di ciò che
  rispecchiano. Oggi lo dichiara solo `CalendarEntry`, per le voci proiettate da un modulo, e
  l'entità è il posto che decide quali sono, così il badge che la lista disegna e il 403 che il
  motore dà non possono dire cose diverse.
- **Le righe che ogni dipartimento può *leggere* si dichiarano una volta sola.** L'entità porta
  un'espressione (`ContentEntry.SharedForReading`); il motore CRUD la mette in `OR` con il filtro di
  dipartimento della lista, e l'unico authorization handler chiede alla riga la **stessa espressione
  compilata** (`ISharedForReading`). Vale **solo** per il permesso di lettura, cioè il `.View`
  dell'area secondo `PermissionCatalog.ViewOf`: condividere una riga in lettura non è mai una
  licenza per modificarla. Oggi lo dichiara solo `ContentEntry`, per i template.
- **Le proiezioni si leggono una volta per salvataggio, non una per riga.** `ProjectionWriter`
  separa `Load`/`LoadAsync` da `Apply` apposta: sono dentro la transazione della scrittura, e ogni
  round trip in più è un lock tenuto aperto più a lungo. `ProjectionBatchingTests` lo fissa
  contando gli statement veri.
- ⚠️ **L'anteprima vuota dell'editor è comparsa tre volte** (`2026-10-06-l-anteprima-vuota-dell-editor`, `2026-11-05-le-fessure-e-l-anteprima-vuota`,
  `2026-11-07-la-barra-che-si-chiude-e-l-anteprima-vuota`), e il perché dentro il browser non è spiegato. Dentro il `@container` di
  `ContentRenderer` un'etichetta passa, un bottone della cromatura no: quello che si aggiunge alle sezioni dell'editor si prova con
  `preview.spec.ts --repeat-each`. La cromatura sta sotto il contenuto delle sezioni, non sopra: sopra ruba il clic ai blocchi, e nessun test in
  jsdom lo vede. **Il contenitore delle sezioni non cambia larghezza mentre la pagina nasce**: ciò che lo cambia all'apertura dell'editor avviene prima
  che le sezioni siano nel documento. Il difetto non si riproduce con una copia ritoccata della spec; sul banco vero la finestra si apre a ×4, con
  l'API simulata solo da ×16.
- ⚠️ **In locale `pnpm e2e` riusa senza dirlo ciò che ascolta sulla 4173** (`reuseExistingServer: !process.env.CI`): con più sessioni può provare la
  build di un'altra. La CI non ne soffre.
- ⚠️ **La CI gira su un'immagine fissata, `ubuntu-24.04`** (nota `2026-11-09-l-immagine-della-ci`, #478): il 9 nov 2026 `ubuntu-latest` è
  passato alla 26.04, dove ogni host dei test d'integrazione apre un `FileSystemWatcher` per i file letti con `reloadOnChange`
  (`Program.cs`) e i 128 `inotify` per utente finiscono: 711 test rossi nell'`InitializeAsync`. Un rosso così su una PR che non tocca .NET
  è l'immagine, non la PR. Passare a un'immagine nuova è una PR a parte, con la batteria intera.
- ⚠️ **Il form dal vivo applica a un clic, non al blur** (nota `2026-11-08-l-ultima-battuta`, #477): il fuoco lascia il campo quando il mouse
  scende, e una schermata che risponde alla modifica con una riga sopra i suoi tasti li sposta prima del rilascio (la riga `saveFirst` di
  `EventActions`): il clic si perde. Un tasto che salva **non** aspetta la pausa e non legge il form da sé: lo fa il clic in cattura di
  `SchemaForm`. Un controllo che agisce alla discesa del mouse (i trigger di Radix) legge lo schermo prima di quel clic.
- **Un parametro di lista sbagliato si legge come il predefinito, e un 4xx non si richiede** (nota `2026-11-10-gli-errori-detti-per-quello-che-sono`,
  #481): `listSearchSchema` mette un `.catch` su ogni parametro, e `retryQuery` (`shared/api/retry.ts`) rifà una query una volta sola e mai
  su un 4xx. Un errore di una rotta lo dice `RouteError` (404 `NotFound`, 403 `Forbidden`, il resto `Failed`): una pagina non scrive il suo.
- ⚠️ **Una MINOR non consegnata la condividono le PR che entrano dopo** (piano 1.53): finché la 0.26.0 non è consegnata, una PR non tocca
  `Directory.Build.props` se `main` ha già la MINOR nuova. Due PR che cambiano la stessa riga di versione litigano e rifanno la CI per niente.
- ⚠️ **Ogni PR che cambia lo schema di un blocco cambia l'impronta `rules`** (3.9, 3.10, 3.11): un file per Claude scaricato prima è
  rifiutato (`content.import.rulesChanged`). Va scritto nelle note di rilascio della versione che la porta.
- ⚠️ **`RouteMap` disegna su `style.load`, non su `load`** (nota `2026-11-11-la-mappa-che-aspettava-la-mappa-di-base`, #486): `load` aspetta
  anche la mappa di base, che in CI, sul banco e su un'installazione senza archivio non arriva mai.
- ⚠️ **Un indirizzo in un contenuto si segue o si rifiuta** (nota `2026-11-14-il-lotto-3-dei-contenuti`, #493): `//altrove`, `/\altrove`,
  `javascript:` e un indirizzo relativo sono un 400 `errors.url.unsafe` al salvataggio e alla pubblicazione, anche in un seed o in un test.
  Un caso nuovo si scrive in `tests/fixtures/content-addresses.json`, che leggono la metà C# (`BlockDocumentWalkerTests`) e quella del
  browser (`followable.test.ts`): le due metà non si correggono una alla volta.
- ⚠️ **Un rifiuto di una cancellazione che guarda altre righe sta in `BeforeDelete`, non in `BeforeAuthorize`** (nota
  `2026-11-14-la-pagina-con-figlie`, #493): `BeforeAuthorize` gira prima del permesso, e avrebbe detto 400 «ha delle figlie» a chi doveva
  avere un 403.
- ⚠️ **La mappa d'errori di zod è di tutta l'applicazione** (nota `2026-11-14-le-parole-dei-controlli-del-browser`, #504): cambia le
  parole di ogni controllo di zod nel browser, mai l'esito; un messaggio scritto in uno schema vince, quindi non se ne scrivono. Anche il
  dettaglio sotto un problema dell'import da Claude è ora la frase della mappa, non l'inglese di zod.
- ⚠️ **`onApplyProps` unisce in un passo di Annulla le scritture di un blocco che si susseguono** (nota `2026-11-14-la-tabella`, #506):
  uno strumento che sostituisce le `props` passa `{ step: true }`, o il suo passo e quello del form finiscono insieme. E il form dal vivo
  prende i suoi valori quando si monta: se uno strumento scrive le stesse `props`, la schermata lo ridisegna (una `key`), o alla prima
  battuta il form riscrive quello che teneva.
- ⚠️ **`export { type X } from './RouteMap'` importa lo stesso il modulo** sotto `verbatimModuleSyntax` (#502): per tenere fuori
  dall'ingresso una libreria pesante il barile riesporta i tipi con `export type` e il componente con `React.lazy` (`LazyRouteMap`).
- ⚠️ **SheetJS deduce numeri e date da un CSV, nel suo ordine americano** (nota `2026-11-14-il-csv-e-il-testo-scritto`, #507): il lettore
  dei fogli del nucleo gli passa `raw` quando il file è testo, e un CSV arriva come il testo scritto. Chi legge i valori di un CSV
  applica la regola del testo (per le tratte: ISO o un problema sulla riga), mai la data che SheetJS avrebbe indovinato.
- ⚠️ **Un sottotour non si pulisce da solo** (nota `2026-11-14-la-pulizia-dei-sottotour`, #496): il contenitore conta i sottotour dalle
  loro iscrizioni, quindi `TourRetentionJob` tratta prima i tour di primo livello e fa aspettare un sottotour finché il contenitore non è
  pulito, e il contenitore finché un suo sottotour aspetta.
- ⚠️ **«Un'altra scrittura ha preso la chiave?» la chiede solo `WriteConflicts`** (nota `2026-11-14-un-altra-scrittura-ha-preso-la-chiave`,
  #512): `AnotherWriteWon` (chiave o deadlock) per riprovare o rispondere 409, `DuplicateKey` (solo la chiave) per dire «preso» a una
  persona. Mai un `catch` che legge la parola «Duplicate» o un livello solo: EF mette il deadlock due livelli sotto. ~~Il deadlock da solo è
  ancora in due posti dei moduli (#519).~~ Dal 15 nov 2026 (nota `2026-11-15-il-deadlock-da-solo-nel-nucleo`, #527) il deadlock da solo
  è `Deadlock`, dove una chiave duplicata non è attesa e deve uscire come guasto; `ArchitectureTests.NobodyButWriteConflictsAsksWhetherAnotherWriteWon`
  fa cadere `DuplicateKeyEntry`, `LockDeadlock` o un `Message` seguito da `"Duplicate` scritti fuori da `WriteConflicts.cs`.
- ⚠️ **Il primo giro dei job aspetta la quiete** (nota `2026-11-14-il-primo-giro-dei-job-dopo-la-pagina`, #515): non prima di 5 s, dopo 3 s
  senza richieste, non dopo 30 s. Un test che manda richieste e aspetta il recupero lo sposta; le richieste in corso sono un contatore solo
  per processo (`RequestsInFlight`), e `/health` non conta. Con la #520 `flightops-flight-checks` scrive la sua riga a ogni giro: il
  commento di `ScheduledJobs` che lo cita come job senza riga è da correggere alla prossima PR su quel file.
- ⚠️ **Il blocco di una sezione `locked` arriva alle sue righe** (nota `2026-11-14-il-blocco-del-template-sulle-righe`, #513): una regola
  sola, `ruleOfSection` in `templateRules.ts`; chi legge le regole di una riga passa da lì, mai dalla `key` della riga da sola.
- ⚠️ **Un tasto fuori dai campi applica la battuta del form dal vivo** (nota `2026-11-14-un-tasto-fuori-dal-form`, #513), come il clic: un
  comando da tastiera nuovo dell'editor la trova già applicata. La strada della tastiera non ha un e2e.
- ⚠️ **La richiesta di un blocco di dati non porta le parole** (nota `2026-11-14-domande-e-risposte-e-le-etichette` §3, #511): `questionOf`
  toglie i campi `localized`. Chi chiama `blockDataQuery` da sé con `props` che hanno parole chiede anche lui con `questionOf`, o ogni
  lettera fa una richiesta. Un'etichetta scritta in una lingua sola ferma la pubblicazione.
- ⚠️ **Ogni `mediaId` di un corpo è una foto** (note `2026-11-15-un-documento-al-posto-di-una-foto` e `2026-11-15-il-selettore-delle-foto`,
  #525, #528): la pubblicazione rifiuta un file del corpo, o la copertina, il cui tipo non è `image/*` (`errors.content.mediaNotPicture`),
  e un campo media offre solo immagini. Un campo che deve offrire un documento da scaricare dice `mediaAnyFile: true` (oggi solo
  `fileMediaId`); un blocco che volesse nominare un documento dentro il corpo rompe la convenzione `mediaId`, ed è una domanda nuova.
- ⚠️ **Il form dal vivo applica senza il file da scegliere, e riapre i vuoti tolti** (note `2026-11-15-il-file-ancora-da-scegliere` e
  `2026-11-15-il-form-riapre-quello-che-ha-salvato`, #529, #530): il valore applicato non ha la chiave di un file obbligatorio ancora
  vuoto, quindi chi lo legge non la dà per certa (la pubblicazione la chiede); `withUnwrittenBlanks` rimette solo i campi facoltativi, e un
  `safeParse` che fallisce in un form dal vivo non dice niente sullo schermo: un pannello che «non applica» va cercato lì.
- ⚠️ **Le frequenze delle postazioni arrivano con il sincronismo** (nota `2026-11-15-le-frequenze-dalle-postazioni`, #523): la colonna è
  vuota finché `RefDataSyncJob` non è passato, e il pannello lo dice. `AtcPositionDto.Frequency` è in fondo e facoltativa e
  `IAtcPositionDirectory` non ha un metodo nuovo perché i test degli eventi costruiscono e implementano entrambi: renderli obbligatori
  rompe i file di `dalberone`. `Suggestion.fills` copia solo su una scelta dalla lista, mai su un testo digitato.

## 4. Scelte fatte finora che vale la pena conoscere

| Scelta | Perché |
|---|---|
| `global.json` contiene `"test": { "runner": "Microsoft.Testing.Platform" }` | xUnit v3 gira su MTP e l'SDK 10 rifiuta VSTest. Il comando è `dotnet test --solution IvaoHub.sln`. |
| `IvaoHub.Core` ha `FrameworkReference Microsoft.AspNetCore.App` | Il design mette nel nucleo `Auth/` (OIDC BFF) e `MapCrud`. |
| `config/ivao-oauth.json` è `optional: true`, la garanzia la dà il validatore | Il piano §6.1 vuole che le `Ivao__*` bastino da sole; l'app non parte lo stesso se manca tutto. |
| `HubPaths` risale fino a `config/division.json` | In produzione `config/` sta accanto all'app, in sviluppo alla radice del repo. |
| FULLTEXT dal modello (`.IsFullText()`), `row_version` `timestamp(6)` gestito dal server | I meccanismi esistono già nel provider; MariaDB non ha `rowversion`. |
| `redirect_uri` forzato da configurazione in `OnRedirectToIdentityProvider` | Dietro il proxy Vite e Cloudflare l'header `Host` non è affidabile, e IVAO confronta la stringa esatta. |
| I token IVAO letti da `TokenEndpointResponse` e non da `SaveTokens` | Con `SaveTokens=true` finirebbero nel cookie, cioè in ogni richiesta. Così restano solo cifrati a DB. |
| `RequireState = false` nel validator OIDC | ASP.NET Core non popola mai `ValidationContext.State`: con `true` il login si rompe con IDX21329 contro qualunque IdP. Lo `state` lo verifica l'handler col cookie di correlazione. |
| Un permesso valido su tutti i dipartimenti si salva con dipartimento `null` | Il cookie viaggia a ogni richiesta: il prodotto cartesiano permessi × dipartimenti lo farebbe esplodere. Un deny su un dipartimento espande comunque l'entrata, quindi morde lo stesso. |
| `UserGrant` non ha `granted_at`/`granted_by` separati | Sono `created_at`/`created_by` di `IAuditable`. |
| `IProjectable.Project()` prende un `ProjectionContext` (lingue, lingua di default, walker) | Un'entità EF non si fa iniettare niente, ma per proiettarsi un contenuto ha bisogno delle lingue della divisione e del walker. Le alternative erano cablare le lingue (un hub forkabile non può) o mettere un ramo per `Content` nel `ProjectionWriter` (che smetterebbe di essere generico). Nota: `docs/internal/decisions/2026-09-03-projection-context.md`, **confermata**; design §3.6 corretta. |
| Le righe di `hub_audit_log` si scrivono nel **secondo tempo**, non in `SavingChanges` | Prima del salvataggio una riga nuova non ha id: l'audit di una creazione punterebbe a `0`. Il prima/dopo si cattura comunque prima (il change tracker lo sa solo allora), si scrive dopo. |
| `HubUser` è `[Audited]`, quindi **ogni login lascia una riga di audit** | È il prezzo per avere l'audit dei superadmin senza che un servizio se lo scriva da sé (debito di F2 chiuso). La riga di un update contiene **solo le colonne cambiate**, quindi un login pesa poco. Se in M1 dà fastidio, si restringe lì. |
| `ICurrentUser` ha **due** metodi: `Has(permission, department)` e `HasAny(permission)` | Un solo metodo con il dipartimento opzionale lasciava indovinare cosa volesse dire `null` (Carmine l'ha letto come «solo se globale», che è una lettura legittima del nome). «Un dipartimento qualsiasi» serve davvero, perché è il caso di **ogni lista**: in F5 `MapCrud` controlla la policy quando una riga singola non c'è ancora e filtra per dipartimento subito dopo. Nota: `docs/internal/decisions/2026-09-03-has-and-has-any.md`, design §3.3 e §3.7 corrette. |
| `HubDbContext` legge `ICurrentUser` **quando parte la query**, non nel costruttore | Un contesto può nascere prima che il cookie sia validato (la cache dello `stamp` ne costruisce uno): leggere subito congelerebbe una risposta anonima. Per lo stesso motivo `HttpContextCurrentUser` rilegge i claim quando cambia il `ClaimsPrincipal` della richiesta. |
| Il flag di rientranza dell'interceptor è per contesto, non un campo di `HubDbContext` | Lo stesso interceptor scoped serve il contesto del nucleo e quello di ogni modulo: lo stato di un salvataggio non deve essere visibile all'altro. |
| `Department`, `Visibility`, `PublishStatus`, `StaffLevel` definiti in F1 | Le colonne della migrazione hanno bisogno del vocabolario; le **interfacce** restano a F4. |
| `.editorconfig` esenta `**/Migrations/*.cs`; `.gitignore` ancora le cartelle di runtime alla radice | File generati; e su Windows git confronta i pattern senza distinguere maiuscole. |
| Le cartelle di runtime hanno nomi inglesi (`secrets/`, `diagnostics/`, `startup.txt`) | Deciso il 2 set 2026: valgono le nostre regole, non quelle di vIPI (piano v0.20). |
| `CrudOptions` ha un `ContextType` (default `HubDbContext`) | Il design dà `Source` come `Func<DbContext, IQueryable<T>>` ma la firma di `MapCrud` ha quattro parametri di tipo e nessuno per il contesto: qualcuno deve dire *quale* contesto risolvere dal container. Un modulo scriverà `o.ContextType = typeof(AtcDbContext)`; il nucleo non scrive niente. Alternativa scartata: un quinto parametro di tipo su ogni chiamata, per un valore che è quasi sempre lo stesso. |
| `CrudOptions.SearchFields` è una collezione con `Add` sovraccaricato invece di `IList<Expression<Func<T,string?>>>` | Una colonna tradotta non è una `string?`, quindi la firma del design non la accetta. Con due `Add` la sintassi d'uso resta identica (`o.SearchFields.Add(x => x.Title)`) e il tipo decide da sé se serve il JSON path: l'estrazione resta in un helper solo, `LocalizedQuery`. |
| I parametri di lista sono un record `CrudListRequest` con `[FromQuery(Name=…)]`, non letti dalla query string | Letti a mano non finivano nell'OpenAPI, quindi il client generato non li conosceva. Gli attributi servono per il **case**: senza, l'`[AsParameters]` li pubblica `Page`/`PageSize` e il resto dell'API è camelCase. |
| `JsonNumberHandling.Strict` nelle `JsonOptions` | I default web accettano anche `"5"` per `5`, e lo schema generato lo dichiara: ogni intero diventava «integer oppure string» e ogni campo TypeScript `number` oppure `string`. La nostra SPA non ha ragione di mandare un numero come stringa, e il contratto lo dice. |
| Il documento OpenAPI si genera solo quando **non** c'è un `RuntimeIdentifier` | Lo strumento deve *eseguire* l'assembly compilato, e un `publish -r linux-x64 --self-contained` da Windows non può. Il documento è un artefatto di build, non di pubblicazione: `dotnet build` lo scrive, `dotnet publish` non ne ha bisogno. |
| Le policy dei permessi dichiarano `AddAuthenticationSchemes(CookieScheme)` | `DefaultChallengeScheme` è IVAO, che è giusto per `/auth/login` e sbagliato per `/api`: senza questa riga una chiamata non autenticata prendeva 302 verso il consenso invece di 401. |
| La lingua di un membro: `languageId` di IVAO se la divisione la parla, **altrimenti inglese** | Deciso da Carmine il 3 set 2026. L'inglese non e' il ripiego «della divisione» ma quello di IVAO e del progetto: una divisione italiana serve inglese a un tedesco, non italiano. La regola sta in un posto solo (`LocalePreference`), la usano il login e il selettore di lingua di F6. Si applica **solo alla creazione della riga**: la scelta esplicita dell'utente non si sovrascrive mai. Se una divisione non elenca l'inglese fra le sue lingue, si cade sul suo default, perche' deve poter rendere qualcosa. |
| `ivao_is_staff` e `ivao_is_supervisor` sono registrati ma non decidono niente | Il nostro `is_staff` significa «ha una posizione di QUESTA divisione», ed e' quello su cui poggiano permessi e grant. Quello di IVAO include HQ e altre divisioni: tenerli separati evita di allargare il perimetro per sbaglio. Servono alla staff directory di M1. |
| I codici dei dipartimenti sono quelli di IVAO: `HQ`, `SOD`, `FOD`, `AOD`, `TD`, `MD`, `ED`, `PRD`, `WD` | Confermati da Carmine il 3 set 2026 (piano v0.21). Non e' un suffisso meccanico: ATC operations e' `AOD` ma training e' `TD`. I **suffissi delle posizioni** non cambiano, cambia il dipartimento su cui mappano. La colonna e' passata a `varchar(4)` con la migrazione additiva `WidenDepartmentCodes`, che converte anche le righe gia' scritte; `Initial` non si tocca. |
| Il tipo di una colonna e quello di un `ColumnDef` si prendono da `DataTableProps<T>['columns'][number]` | Carmine ha chiesto di **non** aggiungere `@tanstack/react-table` fra le dipendenze dirette. È già lì come transitiva di Atmosphere, ma importarla sarebbe una dipendenza fantasma; passare dai props che Atmosphere esporta davvero è onesto e non aggiunge niente al `package.json`. |
| `DataList` prende `search` e `onSearchChange`, non l'oggetto `route` | Il design abbozzava `route`. Un componente generico che entrasse nel router dovrebbe riallargare i search params a `unknown`, cioè buttare via la tipizzazione della ricetta 2. Due righe di collegamento nel file di route, dove i tipi ci sono. Design §7.5 corretta. |
| `RouterAnchor` è l'unico posto che allarga un `href` a un `to` di TanStack | Sidebar e NavigationMenu di Atmosphere passano una stringa; il `Link` è tipizzato sull'albero delle route generato, che è ciò che rende un refuso un errore di build. Un cast, in un adattatore solo, invece di uno per ogni voce di menu costruita dai dati. |
| I link legali del footer stanno in `locales/{lng}/common.json` come array di `{label, href}` | Sono contenuto, non codice: un fork li cambia dove cambia ogni altra frase. `i18n:check` tratta un array come una chiave sola, quindi le due lingue restano allineate senza doverne contare gli elementi. |
| Il cookie `hub.lang` lo scrive il client, `hub_users.locale` lo scrive il server | Sono due cose diverse: la preferenza del browser (l'unica che ha un anonimo) e quella del membro (che lo segue su un altro browser). Nessuno dei due scrive quella dell'altro. |
| Il catalogo dei permessi è un **singleton composto** e non una lista statica | Che cosa contenga dipende da quali moduli sono compilati dentro, e non è noto a compile time. `PermissionCatalog.Core` resta per chi non ha un container a cui chiedere. |
| L'interceptor prende `IMemoryCache` e non `ISecurityStampCache` | Quella legge attraverso `HubDbContext`, che è costruito con l'interceptor dentro: chiederla lì sarebbe chiedere al container di costruire un contesto per costruire un contesto. La chiave sta comunque in un posto solo, `SecurityStampCache.Forget`. |
| `AddHubModules` prende `DivisionOptions` già legato, non `IOptions` | Quali moduli sono accesi va saputo **mentre** il container si costruisce — un servizio non si registra dopo — quindi è un valore e non una pipeline di opzioni. È l'unica eccezione alla regola «la configurazione si legge quando il servizio viene costruito», e `ModuleRegistryComposesNavAndExclusions` verifica che le due letture coincidano sull'applicazione vera. |
| Non esiste `GET /api/admin/modules` | `/api/me` porta già quello stato, perché il client ne ha bisogno per disegnarsi. Una seconda risposta alla stessa domanda è una seconda cosa da tenere allineata. |
| `POST /api/atc/ping` esiste solo come bersaglio del test di manutenzione | Il middleware sta prima del routing, quindi un `POST` su un indirizzo che il modulo non ha risponde 503 quando è chiuso e 404/405 quando è aperto. È esattamente la proprietà che serviva provare, senza inventare una scrittura che il modulo non ha. |
| La schermata dei moduli non usa `DataList` | `DataList` è il motore di una lista **paginata e ordinata lato server** su una risorsa. Qui non c'è una risorsa: la lista è quella del bootstrap, e ogni riga è tre fatti e un bottone. Usarlo avrebbe voluto dire inventare un endpoint per farlo funzionare. |
| Le rotte dei moduli entrano nell'albero a runtime, con `addChildren` | Il generatore di TanStack scansiona una cartella sola, e il codice di un modulo sta altrove per decisione (design §6.5). `addChildren` sostituisce i figli **e restituisce lo stesso oggetto** che l'albero generato già tiene, quindi appendere a quelli che ci sono è come una rotta di modulo si aggiunge senza ricostruire l'albero. |
| `_source` dentro i file di lingua copiati | Un file generato che non dice di esserlo è un file che qualcuno modifica sul posto. `i18n:check` lo tratta come una chiave qualsiasi, quindi le due lingue restano allineate. |
| `setup.ts` dei test stubba `ResizeObserver` e le pointer capture | jsdom li dichiara e non li implementa, e ogni componente Atmosphere costruito su un popper Radix si misura al mount. Uno stub basta: un test asserisce su ruoli e testo, mai su una dimensione. |

## 5. Decisioni scritte (`docs/internal/decisions/`)

| File | Cosa dice |
|---|---|
| `2026-09-03-projection-context.md` | `IProjectable.Project()` riceve un `ProjectionContext` (lingue, lingua di default, walker): un'entità EF non si fa iniettare niente. **Confermata**, design §3.6 corretta. |
| `2026-09-03-has-and-has-any.md` | `ICurrentUser` fa due domande separate invece di una con il dipartimento opzionale. **Decisa da Carmine**, design §3.3 e §3.7 corrette. |
| `2026-09-03-licenza.md` | Apache-2.0, copyright «2026 Carmine Granato», con `NOTICE` fin da subito e senza header per file. **Decisa da Carmine**, piano §15.5 punto 5 chiuso. |
| `2026-09-03-openapi-a-build-time.md` | Il pacchetto Microsoft **esegue** il nostro `Program` fino a `app.Run()` per leggere gli endpoint: la frase del design «senza avviare l'app» è falsa, quella che conta («senza DB e senza client OAuth») la garantisce `HubConfiguration.IsOpenApiDocumentGeneration`. **Confermata** il 3 set 2026; design §7.4 e §9 punto 12 riformulate. |
| `2026-09-03-localized-nullable-nelle-api.md` | Una **lingua** che manca resta vuota; un **campo** dichiarato `Localized<T>?` e non valorizzato esce `null`, come dice lo schema generato. Era un 500 sul primo `GET` di un link senza descrizione. **Confermata** il 3 set 2026; design §3.1 precisata. |
| `2026-09-03-reaches-every-department.md` | `HasAllDepartments` è un claim derivato dalle posizioni, non un indizio letto dalla lista dei permessi. Design §3.3 precisata. |
| `2026-09-03-proxy-fidati.md` | Le reti dei proxy di cui si crede `X-Forwarded-For` si dichiarano, e in produzione sono obbligatorie. Design §2.3 precisata. |
| `2026-09-03-snapshot-ref-potatura.md` | Lo snapshot `ref_` cancella ciò che IVAO non elenca più, solo su risposta non vuota. |
| `2026-09-03-markdown-content.md` | `MarkdownContent` usa `react-markdown`: albero React, mai `innerHTML`, HTML grezzo non abilitato. **Decisa da Carmine**, design §7.1. |
| `2026-09-04-nuovo-da-template.md` | «Nuovo da template» è una rotta sua e non una query su `POST /api/content`, che è già la creazione generata da `MapCrud`. **Decisa da Carmine** il 4 set 2026; design §5.6 corretto. |
| `2026-09-04-grant-e-sessione.md` | Un grant invalida la sessione del suo titolare attraverso l'**entità** (`IAffectsUserSession`, applicata dall'interceptor) e non attraverso un secondo gancio di `MapCrud`: vale per chiunque scriva la riga. Dice anche che cosa significa davvero «subito» — il cookie vecchio prende 401, non viene riscritto. **Decisa da Carmine** il 4 set 2026; design §3.4 e §3.7 aggiornate. |
| `2026-09-04-frozen-e-visibilita.md` | Una cattura `frozen` non può essere più visibile della pagina che la contiene: la pubblicazione passa al provider un `DataBlockContext`, e `VisibilityCeiling` dice cosa ci sta dentro. **Decisa da Carmine** il 4 set 2026; design §5.5 corretta. |
| `2026-09-04-rotte-di-dettaglio.md` | Una lista e il suo dettaglio sono **tre** route: layout con la guardia e l'`Outlet`, `index` con i search params, dettaglio fratello. Scritte in due, il dettaglio non si disegnava mai e nessun form del back-office era raggiungibile. **Decisa da Carmine** il 4 set 2026; design §7.3 corretta. |
| `2026-09-04-smoke-in-un-browser.md` | Lo smoke in un browser diventa **bloccante** in CI e non aspetta M1: un `TooltipProvider` mancante ha ucciso ogni schermata dietro un layout con 353 test .NET e 74 Vitest verdi, perché provavano i pezzi e nessuno provava la composizione. Contiene anche il perché l'albero dei provider è diventato un componente. **Decisa da Carmine** il 4 set 2026; design §8 corretta. |
| `2026-09-05-ambiente-e2e.md` | L'ambiente `E2E` e `POST /e2e/signin`: perché il banco ha un bypass di autenticazione, e com'è recintato — vive in un ambiente solo, e il flag fuori da lì **ferma l'applicazione**. Scritta in G0 di M1. |
| `2026-09-05-template-di-sistema-e-dipartimenti.md` | Un template appartiene a un dipartimento, ma **lo legge tutto lo staff**: senza, per otto dipartimenti su nove «Nuovo da template» non esiste, e una pagina nata da un template che il suo editore non può leggere perde i vincoli nell'editor. **Decisa da Carmine** il 5 set 2026; **costruita in G5** (§19), con `ContentEntry.SharedForReading` letta in SQL dal motore CRUD e in memoria dall'unico handler. |
| `2026-09-05-dashboard-di-dipartimento.md` | Ogni dipartimento nasce con la propria dashboard. Misura il bivio — una riga di `cms_contents` contro una disposizione di widget — e **raccomanda** la prima. ⚠️ **Ancora da confermare**, prima di G8: è l'unica nota aperta. |
| `2026-09-04-m0-review.md` | La revisione §16.E su tutto il codice di M0: le undici domande verificate riga per riga, le tre eccezioni (schermate senza una risorsa paginata dietro), le tre stringhe visibili trovate e corrette, e un rilievo rimandato a M1 (`LocalizedExtensions`, helper di test che vive in `src/`). Scritta in F9. |

Ogni decisione presa in corso d'opera finisce qui, con anche le alternative scartate e il perché:
serve a non ridiscutere fra sei mesi una cosa già discussa.

## 6. Letture del design da confermare (F2)

Il design non copre questi casi; ho scelto sempre l'opzione **più restrittiva**, così una correzione può solo
allargare i permessi, mai stringerli a sorpresa.

1. **Le posizioni FIR non danno nessun permesso del nucleo.** `RolePermissionMatrix` è indicizzata su
   `(Department, StaffLevel)` e una posizione FIR non ha dipartimento (design §3.8). Rendono l'utente staff e
   riempiono `ICurrentUser.Firs`, ma in M0 non aprono niente. Da decidere in M1 con `firStaffScope`.
2. **`HqStaff` si riconosce solo dal prefisso `HQ-`.** Il piano §4.1 dice «posizioni senza prefisso
   divisionale né FIR», che alla lettera renderebbe `FR-DIR` uno staffista HQ — mentre il test negativo
   preteso dal piano dice il contrario. Ho tenuto il prefisso esplicito.
3. **`Permissions.Manage` e `Admin.Access` vanno solo a Director e Web.** Design §3.7 li dichiara globali;
   il piano §6.3 diceva «coordinatori per il proprio dipartimento». Con F8 (schermata grant in modalità
   globale) la lettura del design è quella coerente.
4. ~~I nomi dei campi rating e Discord nel payload IVAO non sono verificati~~ **chiuso il 3 set 2026**:
   il payload reale e' stato misurato e i suoi campi sono documentati in `IvaoUserProfileReaderTests`.
   `IVAO non manda nessun campo Discord`, nemmeno con lo scope `discord` concesso: il tool Discord della
   divisione (`ivao-italy/discord`) infatti fa un OAuth verso Discord in proprio e si salva l'id da se'.
   ~~La colonna `discord_id` resta vuota finche' l'hub non fara' lo stesso.~~ Dal 7 nov 2026 lo fa (#464, piano 1.51):
   il membro la riempie collegando il suo account da `/me`, e un accesso non la tocca piu'.

## 7. Debiti e cose da fare presto

> I punti barrati restano scritti apposta: dicono che una cosa è stata chiusa e in che modo, così
> non si riapre da sola alla fase dopo.


- ~~Il login vero non è ancora stato eseguito~~ **fatto il 3 set 2026**: giro completo fino a `/me`, riga in
  `hub_users`, posizioni lette, token IVAO cifrati a DB. Ha fatto emergere un bug reale (i cookie del giro
  uscivano `SameSite=None` senza `Secure` su http, quindi il browser li scartava): corretto, con test.
- Lo scope `discord` resta richiesto anche se il payload non restituisce niente (deciso da Carmine il
  3 set 2026): serve gia' pronto per quando l'hub collegera' Discord.
- ~~Le posizioni FIR non si riconoscono finché `ref_ivao_centers` è vuota~~ **chiuso in F3**: il job
  riempie la tabella all'avvio quando è vuota, e `IFirDirectory` la legge per tutti.
- ~~Il pacchetto pubblicato non ha `locales/` alla radice né i `config/*.example.json`, e manca
  `LocaleCatalog`~~ **chiuso in F5**: il target `PublishHubFiles` mette nel pacchetto `locales/`, i
  `config/*.example.json`, `LICENSE` e `NOTICE`, con uno step di CI che lo verifica; `LocaleCatalog`
  legge `locales/{lang}/*.json` per il server.
- ~~L'audit dei superadmin lo scrive il servizio a mano~~ **chiuso in F4**: `HubUser` è `[Audited]` e
  `SuperadminService.WriteAuditAsync` non esiste più. Resta a mano la sola riga
  `superadmin.set_changed`, che non è la scrittura di una riga ma un confronto fra due insiemi
  (design §4.5).
- ~~`DivisionOptionsValidator` accetta le chiavi modulo note ma nessuno gliene passa~~ **chiuso in
  F8**: `Program` gli passa le chiavi di `Modules.All` (tutte, non solo quelle accese: nominare un
  modulo per spegnerlo è il senso della chiave). `config/division.json` di questa divisione nomina
  `specialops`, che questa build non ha: è un **warning a ogni avvio**, ed è il comportamento
  voluto — una divisione può tenersi la chiave di un modulo che non ha ancora mergiato.
- ~~`shared/api/bootstrap.ts` e il tipo `ApiPaths` in `client.ts` sono scritti a mano~~ **chiuso in
  F5**: `schema.d.ts` è generato dall'OpenAPI e committato, `client.ts` è `createClient<paths>` e
  `bootstrap.ts` è un elenco di alias del contratto.
- **Il giro di riallineamento della documentazione, fatto a fine F9** — la sesta volta, e ha trovato
  qualcosa anche stavolta: `README.md` e `docs/FORKING.md` fermi a «phase F8 of nine», il design che
  chiamava tre test della spina dorsale con nomi che F2 aveva poi scritto in forma più esplicita, e
  `docs/FORKING.md` che prometteva «i passi di un fork vero alla fine di M0» senza averli. Tutte e
  tre corrette. La lezione è sempre la stessa e ormai ha sei conferme: **costa dieci minuti e non è
  mai stato inutile.**
- La documentazione è stata riallineata il 3 set 2026: `README.md` e `docs/FORKING.md` dicevano
  ancora «phase F1» e «phase F0»; il design `01` descriveva l'interceptor e il query filter in una
  forma che F4 ha poi cambiato; i codici di dipartimento del changelog 0.21 erano rimasti in una
  decina di esempi. Vale la pena rifare lo stesso giro alla fine di ogni fase: costa dieci minuti e
  l'alternativa è un documento che mente. **Rifatto a fine F6**, e ha trovato di nuovo qualcosa:
  `README.md` e `docs/FORKING.md` fermi a «phase F5», §9 che descriveva worktree e rami locali
  cancellati un'ora prima, e la ricetta 2 del design che dichiarava i search params dentro la route
  quando il codice li tiene in un posto solo. Nessuna di queste è grave da sola; tutte insieme sono
  il motivo per cui una sessione nuova legge una cosa e ne trova un'altra.
- ~~Il test di architettura «nessun modulo referenzia un altro modulo»~~ **fatto in F4**
  (`ArchitectureTests`, che legge i `.csproj` e non le assembly: un riferimento che il compilatore
  elide perché nessuno lo usa ancora è comunque una dipendenza della build).
  ~~`docs/UI-GUIDELINES.md` resta F6~~ **scritta in F6**: le quattro regole, ciascuna con la cosa
  che la fa fallire (ESLint, `i18n:check`, il test della ui-kit) invece di un revisore che se la
  ricorda.
- ~~Il catalogo dei permessi che `HubPolicyProvider` interroga è `CorePermissions` e basta~~
  **chiuso in F8**: `PermissionCatalog` è composto da nucleo ∪ moduli abilitati, e lo interrogano il
  policy provider, il calcolatore dei permessi effettivi e il validatore di un grant.
- **`AtcModule` non dichiara nessun permesso**, quindi il percorso «un permesso di modulo diventa una
  policy» è provato con un **modulo finto** in `ModuleCompositionTests` e non da un modulo vero. È la
  scelta onesta: il design §6.4 dice che `atc` in M0 è una voce di menu e un `ping`, e inventargli un
  permesso avrebbe voluto dire inventare anche una riga nella matrice dei ruoli per non lasciarlo a
  disposizione del solo superadmin. Il primo permesso di modulo vero è M2.
- ~~`BlockDocumentWalker.ValidateEnvelope` accetta l'elenco dei tipi di blocco noti come parametro
  opzionale~~ **chiuso in F7** per il lato server: `BlockRegistry.Types` è quello che il validatore
  riceve, e un tipo sconosciuto è 400 sul percorso del blocco. Il terzo lato — che il **manifest di
  un modulo** dichiari lo stesso insieme del server — è **chiuso in F8**:
  `web/src/modules/manifest.test.ts` legge i `*Module.cs` dei progetti di modulo e i manifest, e
  pretende che dichiarino gli stessi blocchi, gli stessi widget e le stesse chiavi. Il C# lo legge
  con due regex volutamente strette (`ModuleKey = "…"`, `new BlockDescriptor("…"`) e **fallisce se una
  regex smette di corrispondere** invece di concludere che un modulo non dichiara niente: è la
  convenzione che un modulo accetta, cioè scrivere la propria chiave e i propri blocchi come
  letterali.
- Un contesto di modulo non scrive proiezioni né audit se non ha quelle tabelle nel proprio modello:
  l'interceptor se ne accorge e non fa niente. Quando un modulo proietterà davvero (M1+), va deciso
  se condividere quelle entità o passare dal contesto del nucleo.
- ~~Il chunk JS supera i 500 kB~~ **chiuso in F6**: il router splitta per route
  (`autoCodeSplitting`) e `manualChunks` separa React (192 kB), Atmosphere (422 kB) e il renderer
  Markdown (118 kB), che è caricato solo dalle pagine che mostrano prosa. Nessun avviso di Rollup.
  Atmosphere resta il pezzo più grosso e non c'è molto da fare: è una dipendenza sola.
- ~~Licenza ancora «TBD»~~ **decisa il 3 set 2026**: Apache-2.0, copyright «2026 Carmine Granato».
  Testo canonico completo in `LICENSE`, più un `NOTICE` alla radice. Gli header di licenza nei
  singoli file **non** ci sono e non servono: Apache-2.0 li raccomanda, non li impone, e metterli in
  ogni `.cs` e `.tsx` sarebbe rumore in ogni diff futuro.
- ~~`LICENSE` e `NOTICE` non finiscono nel pacchetto pubblicato~~ **chiuso in F5**, nello stesso
  target `PublishHubFiles`.
- `Ivao:ApiScopes` e' vuoto: **misurato**, i due endpoint di riferimento non chiedono scope. Se in
  M2+ servira' `tracker` (chi e' online), si aggiunge li' senza toccare codice.
- Le fixture IVAO coprono 3 centri e 3 aeroporti: bastano a provare upsert e riconoscimento FIR, non
  sono un campione realistico dell'Italia (che ne ha 7 e 221).
- ~~**`MapCrud` non ha ancora nessuna entità in modalità globale**~~ **chiuso in F8**: `UserGrant` e
  `AuditLogEntry` (quest'ultima con `ReadOnly = true`) sono i due usi veri, e
  `ModuleAndAdminEndToEndTests` li esercita sul cookie vero e sulle policy vere.
- ~~**`ExtraWritePolicy` non è ancora usato da nessuno**~~ **chiuso in F7**:
  `IsTemplate → Content.ManageTemplates`, provato end-to-end con un advisor WD, che è l'unica
  identità che distingue il gancio dalla policy di scrittura.
- **La ricerca `q` ignora l'accento e la maiuscola per collation, non per scelta.** `LIKE` su
  `utf8mb4_unicode_ci` è già case e accent insensitive, che è quello che vogliamo; ma la ricerca
  della lista **non** passa dal FULLTEXT di `cms_search_index`. Quella è `/api/search`, **fatta in
  F8**, ed è un altro meccanismo: qui si cerca dentro la tabella del back-office, lì nell'indice
  pubblico. Due cose che `/api/search` non fa e che M1 dovrà decidere: **non ordina per rilevanza**
  in modo esplicito (in natural language mode MariaDB restituisce già le righe in quell'ordine per un
  `MATCH` nel `WHERE`, ma non è una garanzia che si possa paginare sopra) e non evidenzia niente. E
  InnoDB ignora le parole più corte di `innodb_ft_min_token_size` (tre, di default): una ricerca di
  due lettere non torna niente, e non è un bug nostro.
- **`pageSize` è tagliato a 100 e `DefaultPageSize` è 25**, cablati nel motore. Se una schermata di
  F6 ne vorrà altri, diventano configurazione di `CrudOptions`, non un numero in più nel motore.
- ~~**`CrudScope` risolve il contesto per `Type` dal container** e nessun test pinna che i contesti
  passino dai due metodi giusti~~ **chiuso in F8**:
  `AContextIsOnlyEverRegisteredByTheTwoMethodsThatAttachTheInterceptor` vieta `AddDbContext<` fuori da
  `HubDbContextServiceCollectionExtensions.cs`. Nota che `atc` **non ha un contesto**: il ramo
  `AddModuleDbContext<T>` + `MigrateAsync` all'avvio esiste, è scritto e non ha ancora un modulo che
  lo eserciti. Il primo è M2.
- ~~**Il `filter[...]` fa un solo confronto, l'uguaglianza.**~~ **allargato in G1**: l'uguaglianza su
  una colonna resta `CrudOptions.Filterable`, e un filtro che è una domanda e non un confronto —
  «quali pagine usano questo file?» — è `CrudOptions.CustomFilters`, che riceve la query e il valore
  grezzo e la restringe. Intervalli e `in` non ci sono ancora; il giorno che servissero, il posto
  ormai esiste ed è quello.
- **Nessun test end-to-end del browser**, e in M0 non ce ne sarà uno. Playwright è previsto dal
  design (§8, «solo `pnpm e2e`, non bloccante in M0»); **F9 non l'ha aggiunto**, deciso da Carmine:
  non è fra i cinque task della fase e la demo end-to-end che il piano chiede è `tools/demo-m0.md`,
  eseguita a mano. Quindi «staff ED apre `/staff/ed/links`, crea un link, vede l'errore sul campo
  giusto» resta verificato leggendo il codice e non eseguendolo. **Prima voce del backlog di M1**,
  §10.
- **Il form dei link non permette di spostare un link fra dipartimenti.** `ownerDepartment` è
  `hidden` e viene dal path della route. Non era nell'accettazione di F6; il giorno che servisse,
  è una select ristretta a `reachableDepartments`, non un campo libero — il server rifiuta comunque
  chi non ha il permesso su **entrambi** i dipartimenti, perché `MapCrud` controlla la riga com'è e
  come diventerebbe.
- ~~**`col.department()` non è usato da nessuna lista**~~ **chiuso in F8**: la lista dei grant lo usa,
  ed è esattamente il caso per cui esisteva — una lista in modalità globale, dove ogni riga può
  appartenere a un dipartimento diverso o a nessuno.
- **La lingua del server e quella dello schermo possono divergere per un istante.**
  `PUT /api/me/locale` riemette il cookie, quindi la richiesta successiva è già nella lingua nuova;
  ma una risposta **già in volo** quando l'utente cambia lingua arriva nella precedente. Non vale la
  pena inseguirla: riguarda solo il titolo di un `ProblemDetails`, e le chiavi dei campi le risolve
  comunque il client.
- **`LocaleSwitcher` scrive `hub.lang` con `document.cookie`.** È l'unico punto del client che
  scrive un cookie a mano. Se ne servisse un secondo, va estratto un helper prima, non copiato.
- ~~**La cattura `frozen` vede quello che vede chi pubblica**~~ **chiuso il 4 set 2026** con
  l'opzione raccomandata: `DataBlockContext` + `VisibilityCeiling`, e i due test
  `VisibilityCeilingTests` e `PublishingDoesNotFreezeWhatThePageMayNotShow`. Nota aggiornata a
  «decisa».
- **«Nuovo da template» è `POST /api/content/from-template/{templateId}`** e non la query string
  che il design scriveva: `POST /api/content` è già la creazione generata da `MapCrud`, e le
  minimal API non instradano per query string. Nota
  `docs/internal/decisions/2026-09-04-nuovo-da-template.md`, design §5.6 corretto.
- ~~**Il `department` di un `linkList` è una stringa libera**~~ **chiuso il 4 set 2026**: il
  generatore disegna una `z.enum` opzionale con la voce «nessuno» (sentinella `NO_CHOICE`, perché
  la stringa vuota è riservata dal Select), e `LinkListProvider` tratta un nome che non riconosce
  come **nessuna riga** invece che come nessun filtro — un refuso deve restringere, mai allargare.
- ~~**`seo` non ha un campo nell'editor.**~~ **chiuso in G2**: è un `localizedObject` con la forma che
  il design M1 §9.2 decide — `{ title, description, ogImageMediaId }` per lingua — e viaggia nei
  valori del form invece di essere trasportato intatto dalla schermata. `ogImageMediaId` è il primo
  campo media vero dell'hub. La riga qui sotto resta perché dice **perché** era stato rimandato, ed è
  la ragione per cui la forma l'ha decisa M1 e non F7.
- **(storico) `seo` non aveva un campo nell'editor, di proposito.** È un `Localized<JsonNode>` e il
  design non dice **cosa ci sta dentro**: inventarne la forma adesso sarebbe decidere per M1, che è
  la milestone del sito pubblico e l'unica che ha una ragione per averne una. Viene rimandato
  indietro esattamente come è arrivato, quindi non si perde. Quando M1 gliela darà, il generatore
  avrà bisogno di un tipo nuovo — «oggetto tradotto» — che è un'estensione, non un form a mano.
- ~~**Il `level` di un `heading` è un numero libero**~~ **chiuso il 4 set 2026**: resta un numero,
  perché ogni stringa dentro `props` finisce nell'indice di ricerca come testo della pagina e `"2"`
  non è testo — ma `.meta({ choices })` fa disegnare al generatore una select, quindi un livello
  che non esiste non si può nemmeno digitare.
- **Un cambio di template non si propaga, e l'editor non lo mostra ancora.** Non è un debito di F7:
  il design §7.7 lo mette in **M1** a parole («Differenze rispetto al template: M1»). Oggi le regole
  del template si leggono per `key`, e una sezione che il template ha aggiunto dopo semplicemente
  non c'è sulla pagina — che è il comportamento voluto, perché un template non deve mai riscrivere
  una pagina da solo (CLAUDE.md §2).
- ~~**L'anteprima non dice se un blocco è una cattura**~~ **chiuso il 4 set 2026**, e la vecchia
  riga di questo elenco descriveva male il fatto: una bozza non porta **nessuna** cattura — la
  pubblicazione la scrive nella versione, non all'indietro nella bozza — quindi l'anteprima mostrava
  già dati live, solo senza dirlo. Ora il badge distingue «catturato alla pubblicazione» (una
  versione) da «ora dal vivo, catturato quando pubblichi» (una bozza), e lo vede solo lo staff.
- **Nessun test end-to-end del browser, ancora.** «Il coordinatore apre l'editor, aggiunge un
  blocco, pubblica» è coperto dai test di integrazione lato API e da 74 Vitest sui pezzi, ma non è
  stato eseguito in un browser. Non è un debito di F7 e non lo è di F9: il design §8 mette Playwright
  fra le cose «solo `pnpm e2e`, non bloccante in M0». Passa a M1 (§10), dove è il punto 1.
- **Nessun test verifica il documento OpenAPI in sé** (che `/api/links` ci sia, che
  `LocalizedString` porti `x-localized`). Lo step di CI `pnpm gen:api && git diff --exit-code` lo
  copre di sponda: se il documento cambia forma, `schema.d.ts` si muove e la build cade.
- **«Il grant morde subito» significa che il cookie vecchio prende 401**, non che la sessione continua
  con i permessi nuovi. `OnValidatePrincipal` **rigetta** il cookie quando lo stamp cambia (design
  §3.3, deciso in F2), quindi la sequenza vera è: grant → 401 → login rifatto (silenzioso con IVAO
  per chi ha già dato il consenso) → permessi nuovi. È la proprietà di sicurezza giusta e la
  chiudono i test; ricostruire il principal invece di rigettarlo cambierebbe una decisione di F2 e
  non è stato fatto in F8. Se in M1 dà fastidio, si riapre lì.
- ~~**`expiresAt` di un grant è una casella di testo.**~~ **chiuso in G2**: `.meta({ date: true })` è
  un input nativo, e il valore che arriva al server è un istante ISO in UTC invece di un testo che
  .NET interpretava senza fuso. L'etichetta non porta più il formato — quello è mestiere dell'input —
  e il suggerimento dice la sola cosa che l'input non dice, cioè che vuoto significa «mai».
- **`/staff/admin/audit` non ha una schermata di dettaglio.** `MapCrud` mappa comunque
  `GET /api/admin/audit/{id}`, che risponde con `beforeJson`/`afterJson`; la lista non li mostra
  perché sono JSON di forma diversa per ogni entità e disegnarli bene è un componente, cioè una
  decisione (c).
- **Non esiste ancora un namespace `mail`.** Il task 8 di F8 chiedeva che `pnpm i18n:check`
  includesse `errors` e `mail`: lo script legge **tutti** i namespace che trova, quindi `errors` è
  già coperto e `mail` lo sarà da sé il giorno che il servizio notifiche di M1 lo crea. Non c'è
  niente da aggiungere allo script.
- **`ForkabilityXxDivisionTests` scrive una variabile d'ambiente del processo** (`IVAOHUB_ROOT`) e la
  rimette a posto in `DisposeAsync`. È sicuro perché i test di integrazione stanno tutti in una
  collection sola e girano quindi uno alla volta, e perché l'unica classe fuori da quella collection
  (`TrustedProxiesTests`) non costruisce un host. Se un giorno se ne aggiunge una che lo fa, questa
  è la premessa che salta.
- **Tutti i test di integrazione scrivono nello stesso database**, e l'ordine dei metodi dentro una
  classe non è garantito. Un test che **conta** righe deve quindi cercare una parola sua: la prima
  versione di `SearchEndpointTests` ne condivideva una fra due test, e in locale l'ordine lo
  nascondeva mentre in CI no. Costa una costante, e il tipo di rosso che produce («aspettavo 1, ne ho
  2») fa perdere venti minuti a cercarlo nel codice di produzione.
- **Il test manifest legge il C# con due regex.** È una convenzione dichiarata in testa al file — un
  modulo scrive la propria chiave e i propri blocchi come letterali — e il test **fallisce** se la
  chiave non si trova, invece di concludere che il modulo non dichiara niente. Un modulo che
  costruisse il nome di un blocco a runtime lo romperebbe, ed è il momento giusto per accorgersene.
- **La cattura della manutenzione è di cinque secondi** (design §6.1). Chi la accende non aspetta:
  `SetMaintenanceAsync` riscrive la cache subito, perché cinque secondi della risposta precedente
  sembrano un bottone rotto. Ma un'installazione **con più processi** avrebbe cinque secondi di
  disallineamento fra loro; oggi il processo è uno solo (Passenger), e quando non lo sarà più la
  risposta è un invalidamento condiviso, non una cache più corta.

---

## 8. Revisione senior di fine F4 (3 set 2026)

Rilettura di tutto il repository come se fosse di altri, prima di aprire F5. Undici delle
segnalazioni iniziali si sono rivelate cose già previste dal piano (le esclusioni `/vsop` di F0 che
F8 sostituisce, `GetMeAsync` chiesto da F3, `react-hook-form`/`lucide-react` installati da F0 per
F6, `SearchIndexEntry` che diventa `IVisible` in F8 §6, `AddProblemDetails` in F5 §3,
`ValidateEnvelope` cablato in F7, il pacchetto completato in F5 §5): **non erano difetti, era la
revisione che non aveva ancora letto il piano di implementazione**. Quello che resta è qui.

### 8.1 Bug corretti

| Cosa | Dove era | Perché contava |
|---|---|---|
| **La lingua del membro non veniva mai decisa dalla regola** | `UserSyncService`: la riga nuova nasceva con `Locale = DefaultLocale`, quindi il `??=` sotto era irraggiungibile | Ogni nuovo iscritto di ogni divisione prendeva la lingua della divisione. La regola documentata (§4, «`languageId` di IVAO se la divisione la parla, altrimenti inglese») funzionava per i soli superadmin bootstrappati, che nascono senza lingua. Test: `UserSyncTests`. |
| **`HasAllDepartments` dedotto invece che dichiarato** | `HttpContextCurrentUser` | Sbagliava in due direzioni opposte: dava «vede tutto» a una posizione IVAO HQ (scavalcando l'intero filtro di visibilità) e lo **toglieva** a un Director colpito da un deny, lasciandolo con il solo `HQ`. In F5 sarebbe stato un **403** su ogni lista (design §3.9). Nota di decisione dedicata. |
| **Il secondo tempo dell'interceptor non gestiva il proprio fallimento** | `HubSaveChangesInterceptor.SavedChanges(Async)` | Un'eccezione nella proiezione lasciava la transazione **aperta** e la voce in `_pending`: scrittura né committata né annullata, connessione avvelenata per il prossimo. Raggiungibile oggi con un `body_json` non valido, perché la validazione dell'envelope è F7. Test: `InterceptorFailureTests`. |
| **Il ramo di errore del sync scriveva i dati parziali** | `RefDataSyncJob` | Il `SaveChanges` che salvava la riga «failed» portava con sé tutto ciò che il run aveva già tracciato: riga «failed» sopra uno snapshot mezzo scritto. Ora il change tracker si svuota prima. Aggiunto anche lo stato `partial`. Test: `RefDataSyncTests`. |
| **Permessi duplicati nel cookie** | `EffectivePermissionsCalculator` | `EffectivePermission` include `Source` nell'uguaglianza (è la firma del design §3.3, non si tocca), quindi lo stesso permesso da ruolo **e** da grant faceva due entrate, cioè due claim identici in un cookie che viaggia a ogni richiesta. Deduplicato su `(nome, dipartimento)`, vince il ruolo. |

### 8.2 Sicurezza

- **`X-Forwarded-For` creduto da chiunque.** `KnownIPNetworks`/`KnownProxies` erano svuotate senza
  rimpiazzo: il rate limiter di `/auth/*` si aggirava cambiando un header, e l'indirizzo dell'audit
  lo sceglieva chi scriveva. Ora `ForwardedHeaders:TrustedNetworks` è obbligatorio in produzione, e
  fuori produzione, se vuoto, il middleware non entra affatto. Nota di decisione dedicata.
- **Il cookie `hub.auth` non dichiarava `SecurePolicy`.** Erano scritti a mano `HttpOnly` e
  `SameSite` «perché un default cambia con la versione del framework», e mancava proprio il terzo,
  sull'unica credenziale che il sito emette. Ora segue lo schema del callback, come i cookie del
  giro OIDC.
- **`OnValidatePrincipal` rigettava senza fare sign-out** nel ramo del cookie malformato: il cookie
  inutilizzabile restava nel browser e ripercorreva quel ramo a ogni richiesta. Il ramo sotto lo
  faceva già.
- **`hub_audit_log.ip`** era a specifica (piano §7) e non veniva mai popolata. Ora sì — il che ha
  senso solo dopo il punto sui proxy, non prima.
- **HSTS e redirezione HTTPS** in produzione, subito dopo i forwarded headers. Vedi §8.6.

### 8.3 Coerenza con le regole già scritte

- **Terza violazione di «la configurazione si legge quando il servizio viene costruito»** (§3):
  `AddIvaoIntegration` prendeva `IConfiguration`, `IHostEnvironment` e `DivisionOptions` alla
  registrazione. Ora non prende **niente**: il fuso del cron passa da `QuartzOptions` via options
  pipeline, e la scelta fixture/reale resta nella factory scoped, con la guardia dove conta già
  (il costruttore di `FixtureIvaoApiClient`).
- **`ExecuteDeleteAsync` scavalcava l'interceptor** in `IvaoUserTokenStore`. Sostituito con una
  cancellazione tracciata, e aggiunto il test di architettura che lo vieta ovunque sotto `src/`.
- **`TestCurrentUser` riscriveva la regola di autorizzazione** che avrebbe dovuto esercitare. Ora
  entrambe le implementazioni chiamano `PermissionSet.Has/HasAny`: stesso codice, non una copia.
- **Il test «un solo handler» non vedeva `IvaoHub.Web`** (il progetto unit non lo referenzia).
  Rinominato per dire cosa copre davvero, e affiancato da un test sui **sorgenti** di tutto `src/`,
  che prende anche un handler dichiarato e mai registrato.

### 8.4 Documentazione corretta

- `VisibilityQueryFilter` diceva «legge l'utente quando il contesto viene costruito»: il contrario
  del codice, del commento di `HubDbContext` dieci righe più in là e di questo file.
- `HubConfiguration.RequireAllowedHosts` motivava con «il redirect URI OIDC è costruito dall'header
  Host»: il contrario del design §4, dove il `redirect_uri` è preso alla lettera da configurazione.
- La home diceva ancora «Solo bootstrap del repository» (testo di F0), in entrambe le lingue.
- `README.md` e `docs/FORKING.md` non dicevano che **in produzione servono `AllowedHosts` e i proxy
  fidati**, senza i quali l'applicazione non parte. Ora c'è una tabella con l'esempio.
- `docs/FORKING.md` non avvertiva che `superAdmins` in `division.json` contiene i VID **di questa**
  divisione: chi forka e avvia senza toccarlo si ritrova un superadmin altrui.
- Il commento di `i18n.ts` descriveva al presente la lingua dell'account, che è F6.
- `holdsPermission` lato SPA aveva la firma con dipartimento opzionale che la decisione
  `2026-09-03-has-and-has-any.md` aveva scartato lato server. Ora sono due funzioni.

### 8.5 Minori

`ResolveName` rimosso e `IcaoPrefixes` reso reale (vedi §8.6);
`fir` passato a `varchar(8)` come `ref_ivao_centers.id` (migrazione additiva
`WidenStaffPositionFir`); potatura dello snapshot `ref_`; `Localized.Equals` che confronta le chiavi
con il comparer che il dizionario usa davvero (`OrdinalIgnoreCase`); `SecurityStampCache` che non
memorizza più «questo VID non esiste»; `IClock` al posto di `DateTime.UtcNow` in `OnTokenValidated`
e `StartupDiagnostics`; `openid` preteso fra gli `Scopes`; `PostLogoutRedirectUri` non più
obbligatorio (nessuno lo legge, e IVAO non ha un end session da cui tornare); `UnknownModuleKeys`
non è più stato mutabile su un singleton ma una riga di log; i due significati di `HQ` documentati
dove si incontrano; `mailpit` pinnato; `release.yml` che ora **dipende da `build-test`** invece di
pubblicare a scatola chiusa; lo zip che si scompatta nell'applicazione e non in `artifacts/publish/`.

**La catena di release è stata provata davvero**, il 3 set 2026, con un tag usa-e-getta
(`v0.0.1-ci-test`) poi cancellato insieme alla sua release. Il `workflow_call` funziona: il job
`verify / build-test` ha eseguito i 280 test e solo dopo è partito `release`, quindi **nessun tag
può più pubblicare senza passare dai test**. Controllato anche l'archivio: si scompatta come
applicazione e porta `LICENSE`, `NOTICE`, `config/*.example.json` e `locales/` alla radice — cioè
tutto ciò che F5 punto 5 doveva aggiungere, incluso il `NOTICE` che Apache-2.0 §4(d) pretende
viaggi con ogni ridistribuzione.

### 8.6 Quello che era stato lasciato aperto, e come è stato chiuso

La prima passata aveva lasciato sei punti «di proposito». Sono stati chiusi tutti.

- **L'N+1 di `ProjectionWriter`** — era il punto rinviato a F5. Chiuso adesso, perché rinviarlo
  significava consegnare a F5 un meccanismo che `MapCrud` avrebbe subito usato in massa. Lettura e
  scrittura sono ora separate: `Load`/`LoadAsync` leggono **una volta per l'intero salvataggio**
  (tre query, non tre per riga), `Apply` non fa I/O. Un salvataggio di dodici righe che prima
  costava trentasei query ne costa tre. Test: `ProjectionBatchingTests`, che conta gli statement
  veri con un `DbCommandInterceptor` — la proprietà è invisibile finché qualcuno non rimette il
  ciclo dentro, quindi va fissata.
- **Il `GetAwaiter().GetResult()` del percorso sincrono** — sparito con la stessa separazione: la
  duplicazione fra sincrono e asincrono è ora di tre query, non di tutto il ragionamento.
- **HSTS e redirezione HTTPS** — ci sono, in produzione, **dopo** i forwarded headers (prima, lo
  schema è quello del salto dal proxy e la redirezione è un ciclo infinito). HSTS a trenta giorni,
  senza `includeSubDomains` e senza preload: l'hub è un host sotto un dominio condiviso con il resto
  della divisione, e una policy HSTS è reversibile solo quanto il suo `max-age` più lungo. La
  redirezione si spegne con `Https:Redirect=false` per chi la fa già fare al proxy.
- **`CalendarEntry`** — è `IAuditable`, `IOwnedByDepartment`, `IVisible` e `[PermissionArea("Calendar")]`.
  Le voci che lo staff scriverà a mano in M1 hanno quindi guardia di scrittura (`Calendar.Edit` sul
  proprio dipartimento) e le quattro colonne di audit dall'interceptor; quelle proiettate le
  stampiglia `ProjectionWriter`, perché una proiezione è il risultato di una scrittura, non una
  scrittura. La domanda «basterà in M1?» ha adesso una risposta invece di un rinvio.
- **Le proiezioni fuori dal query filter** — `SearchIndexEntry` e `CalendarEntry` dichiarano owner e
  visibilità, quindi il filtro globale si applica anche a loro: le due tabelle su cui si costruiscono
  ricerca e calendario non sono più le uniche senza rete. `AwardSignal` resta fuori **per decisione**,
  non per dimenticanza: non ha un dipartimento contro cui confrontare nulla, è una risorsa globale
  nel senso del design §3.9, come `UserGrant` e `AuditLogEntry`, letta dietro `Awards.Assign`.
  `ProjectionWriter` legge le due tabelle con `IgnoreQueryFilters` — è il secondo e ultimo posto in
  cui compare, l'allow-list del test di architettura ora ne elenca due — perché deve trovare la riga
  da riscrivere chiunque sia loggato, altrimenti ne inserirebbe una seconda contro una chiave unica.
  Test: `ProjectionVisibilityTests`, che copre entrambe le metà. **F8 §6 trova questa parte già
  fatta**, e gli resta l'endpoint `/api/search`.
- **`IcaoPrefixes` e `ResolveName`** — `ResolveName` è stato **rimosso**: era una seconda copia della
  regola di fallback fra lingue che `Localized<T>.Resolve` già implementa, senza chiamanti, cioè
  esattamente la copia destinata a divergere. `IcaoPrefixes` invece è diventato reale: validato
  all'avvio (1–4 lettere maiuscole, così un refuso non resta muto) e usato dal sync come rete di
  sicurezza — se **nessun** aeroporto tornato da IVAO comincia con uno dei prefissi, la riga di log
  dice di controllare `countryId`, che è la causa quasi certa.

Una nota di metodo: `AddHubDbContext`/`AddModuleDbContext` ora agganciano anche gli `IInterceptor`
registrati nel container. EF Core non li raccoglie da sé quando gli interceptor vengono aggiunti a
mano, e serviva un modo di attaccare una diagnostica senza aprire una seconda strada per costruire
un contesto.

---

## 9. Igiene del repository

- **Il giro di pulizia di F8, fatto subito dopo il merge** (4 set 2026), come questa sezione dice di
  fare e non «ogni tanto»: `m0/f8-moduli` tolto dal remoto insieme al merge, e in locale tolti
  quello e **sei rami vuoti** lasciati da sessioni precedenti (`claude/vai-con-f8-*`,
  `claude/procediamo-con-f8-*`, `claude/branch-change-issue-*`). Erano tutti fermi su `2bc3b87`,
  cioè esattamente `main`: zero commit propri, quindi `git branch -d` — quello che rifiuta se c'è
  qualcosa dentro — li ha accettati tutti. Adesso in locale c'è solo `main`, e nessuna worktree
  oltre al checkout principale.
- **Sul remoto c'è solo `main`.** GitHub non cancella un branch da sé quando fonde la PR, quindi lo
  si toglie a mano con `git push origin --delete <branch>` — meglio subito dopo il merge che «ogni
  tanto»: `m0/f6-frontend-backbone` e `docs/f6-merged` sono stati tolti così. Prima di cancellarne
  uno vale la pena guardare **la PR**, non `git branch --merged`: una PR chiusa con squash lascia
  una punta che non è antenata di `main`, e quel comando la dichiara «non fusa» pur essendoci
  dentro tutto.
- ⚠️ **F7 è stata fusa in squash per sbaglio, e poi rifatta** (4 set 2026). La riga qui sotto c'era
  già e non è bastata: `gh pr merge <n> --squash` è uscito dalle dita di una sessione che aveva
  letto §9 il giorno prima. **Il comando giusto è `gh pr merge <n> --merge`**, e il modo di
  accorgersene in due secondi è `git rev-list --parents -n 1 origin/main`: un merge commit ha
  **due** genitori, uno squash ne ha uno.

  La correzione è stata possibile perché il ramo della PR era ancora sul remoto: merge commit
  ricostruito a mano (`git checkout --detach <main precedente>`, `git merge --no-ff <punta del
  ramo>`), verificato che l'albero fosse **identico** allo squash con `git diff --quiet <squash>
  HEAD` — cambia la forma della storia, mai il contenuto — e poi
  `git push --force-with-lease=main:<squash> origin HEAD:main`. Il `--force-with-lease` con lo SHA
  esplicito è il punto: se `main` si fosse mosso nel frattempo, il push si sarebbe rifiutato invece
  di cancellare il lavoro di qualcun altro. La PR resta segnata «merged» e punta a uno SHA che non
  è più su `main`; è cosmetico, i suoi commit sono tutti dentro il merge commit nuovo.

  Da farsi **subito**, non «ogni tanto»: dopo un force push su `main` la CI va rilanciata, perché
  quella verde era passata sul commit che non c'è più.

- ⚠️ **Il tag di M0 è finito una volta sul commit sbagliato, e la release è stata fermata in
  volo** (4 set 2026). Il rapporto di chiusura di F9 finiva con un blocco `bash` che cominciava con
  `git checkout main && git pull && git tag -a v0.1.0-m0 … && git push origin v0.1.0-m0`, e diceva
  «prima però fondi la PR» **nella prosa sotto**. Il blocco è stato eseguito: ha lasciato il ramo
  della fase, ha taggato la punta di **F8**, ha spinto il tag e ha fatto partire `release.yml` sul
  commit sbagliato. Nessun lavoro perso e **nessuna release pubblicata**: il run è stato annullato
  con circa novanta secondi di margine, e `gh release list` era ancora vuoto.

  La causa non è la distrazione di nessuno: **nell'app desktop ogni blocco marcato `bash` ha un
  bottone «Run»**, quindi un blocco è un'offerta di eseguire, non un esempio. Una precondizione
  scritta accanto non la fa rispettare a nessuno. La regola che ne esce, e vale per ogni consegna
  futura: *ciò che sta in un blocco eseguibile deve essere corretto anche se è l'unica cosa che
  gira*. Se un comando dipende da un passo fatto a mano — un merge, una revisione — o quel passo
  entra nello stesso blocco, oppure il comando si scrive in linea fra backtick, così va copiato
  apposta.

  Il sintomo, per riconoscerlo la prossima volta, è ingannevole: **i file «cambiano da soli» sul
  disco**. Non è un bug dell'editor né una sessione parallela, è `git checkout` che ha portato via
  il ramo della fase. Il modo di accorgersene in due secondi è `git status` seguito da
  `gh pr view <n> --json state`.

  La correzione: annullare il run (`gh run cancel <id>`) **prima** che pubblichi, fondere la PR,
  poi spostare il tag — `git push origin :refs/tags/v0.1.0-m0`, `git tag -d`, ricrearlo sul merge
  commit, rispingerlo. Cancellare un tag già spinto è sicuro **solo** finché non c'è una release
  attaccata: quello è il motivo per cui il run va fermato per primo.
- La strategia di merge era **squash** fino a F4 e dalla PR #8 in poi è il **merge commit**. Il
  criterio non è cambiato, è cambiato cosa lo soddisfa: quello che si vuole e' che `main` si legga
  a granularità di fase, e `git log --first-parent` lo fa — una voce per fase, F5 è `03d7f96` —
  mentre sotto resta il dettaglio, che con lo squash andava perso. Ha contato in due casi concreti:
  la revisione di §8 arrivava con undici commit costruiti apposta perché un `git bisect` potesse
  fermarsi su ciascuno, e il branch di F5 conteneva un merge di `main`, che schiacciato avrebbe
  prodotto un commit unico contenente anche modifiche già presenti su `main`.
- Se si lavora in un worktree sotto `.claude/worktrees/`, `git checkout main` lì dentro fallisce
  perché `main` è già in uso dal checkout principale: è normale, la sessione nuova parte dal
  checkout principale. Un worktree la cui fase è stata fusa non serve più a niente e si toglie con
  `git worktree remove` — **dal checkout principale**, perché un worktree non può togliere se
  stesso. Fatto a fine F6: c'erano tre worktree di fasi già chiuse oltre a quella in corso, e
  tredici rami locali di cui undici già dentro `main`; adesso restano `main` e la sessione viva.
  Il giro è `git worktree list`, poi `git worktree remove <path>` su quelle pulite, poi
  `git branch -D` sui rami che restano liberi. **Si guarda la PR, non `git branch --merged`**,
  perché le fasi fino a F4 furono fuse con squash e le loro punte non sono antenate di `main`:
  `m0/f4-domain-backbone` e `docs/handoff-f5` sembrano «non fuse» e non lo sono.

- ⚠️ **`git worktree remove` su Windows fallisce con «Filename too long» finché c'è
  `web/node_modules`.** Non è un permesso e non è un handle aperto: è `MAX_PATH`. Le cartelle di
  pnpm — `web/node_modules/.pnpm/@pacchetto+nome@versione_hash/node_modules/…` — sfondano i 260
  caratteri; misurato a fine F6 su una worktree sola: **360 percorsi oltre il limite, il più lungo
  295 caratteri**. Il guaio è che il comando fallisce **dopo** aver già cancellato quasi tutto,
  `.git` compreso, quindi git fa il prune della worktree e sul disco resta un mezzo scheletro che
  non è più una worktree e non è nemmeno una cartella vuota. Confonde parecchio.

  Due modi per non prenderla in faccia. Il primo, già fatto qui: `git config core.longpaths true`
  sul repository, che è **locale a `.git/config`** e quindi ogni clone nuovo va rifatto — è il
  motivo per cui sta scritto qui e non solo nella configurazione. Il secondo, se ci si è già dentro:
  svuotare `web/node_modules` **prima**, e l'unico strumento che sui percorsi lunghi funziona
  davvero è `robocopy`, perché `rd /s /q`, `rm -rf` e `Remove-Item -Recurse` si fermano tutti a 260:

  ```
  mkdir %TEMP%\vuota
  robocopy %TEMP%\vuota "<path della worktree>\web\node_modules" /MIR /XJ /R:0 /W:0
  git worktree remove --force "<path della worktree>"
  ```

  `/XJ` esclude le junction, così robocopy toglie il link e non insegue il contenuto dello store
  condiviso di pnpm. Verificato con un canarino su `web/node_modules` del checkout principale prima
  e dopo: intatto.

  Alla fine può comunque restare **la sola cartella radice, vuota, «busy»**, se una sessione ci ha
  ancora dentro la propria directory di lavoro. Quella è innocua — git non la considera più una
  worktree — e sparisce da sé quando quella sessione si chiude.
- `artifacts/` è gitignorata, quindi `artifacts/openapi/IvaoHub.Web.json` **non** è nel repository:
  lo riscrive `dotnet build`. Quello che è committato è il file che ne deriva,
  `web/src/shared/api/schema.d.ts`, marcato `linguist-generated` in `.gitattributes` e ignorato da
  Prettier e da ESLint come `routeTree.gen.ts`.

---

## 10. Cosa manca per M1

M0 ha costruito i meccanismi; M1 è la milestone in cui si vede che erano quelli giusti, perché il
sito pubblico dovrebbe essere **configurazione molto più che codice**. Se non lo è, il posto dove
scoprirlo è qui.

**Fatto il 5 set 2026**: M1 ha ricevuto il suo documento di design, `03-design-m1.md` v1.0 (piano
§13). Il perimetro qui sotto è stato il suo indice di partenza; da adesso in poi, **su M1 vince il
design**, e questa sezione resta come il racconto di che cosa M0 ha lasciato aperto e perché.

### Il perimetro che il piano assegna a M1

| Cosa | Perché dovrebbe costare poco | Dove sta scritto |
|---|---|---|
| **Sito pubblico**: navigazione, home, pagine di sistema seedate | Il renderer, l'editor, i template e la pubblicazione esistono; mancano le pagine e il menu | piano §9.1, §9.3 |
| **News e documenti** | Sono `kind` di `cms_contents`, cioè **due righe di configurazione** e non due tabelle. Se richiedono più di questo, la §9.3 non ha retto | piano §9.3, design §5 |
| **Calendario con UI** | `cms_calendar_entries` esiste già ed è riempito dalle proiezioni; `CalendarEntry` è già `IAuditable`, `IOwnedByDepartment`, `IVisible` e `[PermissionArea("Calendar")]` | HANDOFF §8.6 |
| **Schermata di ricerca (⌘K)** | `GET /api/search` esiste e legge il FULLTEXT dietro il query filter. Restano due domande che M0 ha lasciato aperte: l'ordinamento per rilevanza sopra la paginazione, e l'evidenziazione | §7, `SearchEndpoints.cs` |
| **Media library, contatti, staff directory, live status** | Il roster è «chi ha fatto login almeno una volta» (piano §16.D punto 13). `ivao_is_staff` e `ivao_is_supervisor` sono già registrati apposta e non decidono niente | piano §9.4, §9.5 |
| **Servizio notifiche** e il namespace `mail` nei file di lingua | Il namespace nascerà da sé: `pnpm i18n:check` legge tutti quelli che trova | §7 |
| **Deploy su staging Plesk** e il foglio `LEGGIMI` | Escluso da M0 per decisione (2 set 2026), in attesa delle risposte A9 | piano §13, §15.2c |
| **Set di blocchi completo ed editor rifinito** (dnd-kit, anteprima multi-device, «allinea al template») | Il registry dei blocchi e il generatore di form sono estendibili; le convenzioni dei blocchi si decidono con il set davanti | design §0.2, piano §16.C |

### Il primo lavoro di M1 è il set dei blocchi, e il catalogo esiste già

> ✅ **Fatto il 6 settembre 2026, in G3 e G4** (§17, §18): i sedici Content/Layout/Interactive/
> Structure e i sei Data esistono, il registry ne conta **27**, e le convenzioni sono scritte. Del
> catalogo restano fuori solo i due Data di un modulo — `eventList` (M2) e `virtualAirlines` (M3).
> Quanto segue è la risposta com'era stata scritta il 5 settembre; si legge ancora perché il
> ragionamento — che cosa è un blocco, che cosa non deve diventarlo — non è cambiato.

Domanda arrivata il 5 set 2026, e vale la pena che la risposta non si ricostruisca da capo: **i
blocchi di un vero page builder — tabelle, card con link, gallery, accordion, tabs, hero, stats —
non mancano, sono rimandati**, e il piano li ha già catalogati.

- **Il catalogo sta in `00-piano §9.3`** (l'analisi di `va.ivao.aero`, il backend del template HQ):
  24 blocchi in cinque gruppi — Content (Text, Hero, Image, Video, Embed), Layout (Card Grid, Icon
  Grid, Columns, Gallery, Logo Grid, Tabs), Data (Stats, Network Stats, Virtual Airlines, Calendar,
  Table, Progress/Timeline), Interactive (Accordion/FAQ, Testimonial, CTA, Alert/Notice, Button
  Group), Structure (Spacer, Divider). M0 ne ha **cinque**, e il design §5.4 dice perché: bastano a
  dimostrare live/frozen e le tre forme di sezione.
- ⚠️ **`Columns` non deve diventare un blocco.** In §9.3 il livello *Row* del Page Builder HQ è già
  diventato una **proprietà della sezione** (`layout`: `stacked`, `1/2+1/2`, `1/3+2/3`, `3×1/3`…), e
  l'envelope lo valida: F7 controlla che il `column` di un blocco stia dentro le colonne che il
  layout della sua sezione ha. Aggiungerlo come blocco sarebbe un secondo modo di fare la stessa
  cosa (CLAUDE.md §2). È l'errore più facile da fare copiando la palette di HQ voce per voce.
- **L'elenco chiuso della ui-kit e il registry dei blocchi sono due cose diverse.** I sedici
  componenti (quindici più `MediaPicker`, nato in G1) sono pezzi React riusati fra schermate; i
  blocchi sono un registry a parte, e un blocco `Table` non aggiunge di per sé un componente
  all'elenco — G3 ne ha aggiunti sedici senza toccare quella lista. La ui-kit **monta tutto ciò che
  il registry dichiara**, quindi un blocco nuovo compare lì da solo: nessuno deve ricordarsi di
  aggiungerlo.
- **Le icone sono già decise e non vanno ridiscusse**: `lucide-react` (piano §16.C, design §7.1,
  `UI-GUIDELINES.md` §2), e **ogni blocco ne dichiara una** — il tipo lo impone
  (`shared/modules.ts:59`). `web/src/shared/icons/` **esiste da G2** e tiene l'allowlist da cui un
  redattore sceglie; nessuna icona è ancora mancata dal set, quindi non ce n'è una disegnata a mano.

Aggiungere un blocco non è spuntare una lista: è uno schema zod, un componente, una registrazione,
le chiavi i18n di etichetta e campi, e per quelli **Data** un provider lato server. Piano §16.C dice
che le convenzioni dei blocchi si decidono **con il set davanti**: è esattamente il lavoro del
documento di design di M1.

### Debiti che M1 eredita, in ordine di quanto costano se ignorati

**Dove sono finiti** (design M1, 5 set 2026): il n.1 è la **prima fase** di M1 (§11.1); il n.2 (le
differenze rispetto al template) è §9.1; il n.3 (`seo`) è §9.2, che ne decide la forma; il n.4
(`expiresAt`) si chiude di rimbalzo con le estensioni del generatore di form (§1.6); il n.10 (le tre
domande della ricerca) è §7. Il n.6 (`firStaffScope`) resta aperto e passa a M2. Gli altri restano
com'erano, ed è una scelta scritta.

**Dove sono adesso** (7 set 2026, dopo G0-G11): **n.1 chiuso** in G0 (§14), **n.3 e n.4 chiusi**
in G2 (§16), **n.10 chiuso** in G10 (§24), **n.2 chiuso** in G11 (§25). Restano aperti il
n.5, il n.7, il n.8 e il n.9; il n.6 è di M2. G5 ne ha aggiunti due suoi, piccoli e scritti in §19: la slug di un documento che coincide con
un codice di dipartimento, e il vocabolario che viaggia con ogni lista. Le voci qui sotto portano il segno di chi le ha chiuse: **questa lista e §7 devono dire la stessa
cosa**, ed è la ragione per cui si rileggono insieme a fine fase.

1. ~~**Playwright, `pnpm e2e`.**~~ **Chiuso il 4 set 2026, a forza** (§11): esiste `pnpm e2e`, e al
   5 set 2026 sono **dieci** test su Chromium contro il bundle di produzione, **bloccanti in CI** —
   quattro in `smoke.spec.ts` e sei in `back-office.spec.ts`, cresciuti a ogni difetto trovato
   guardando (§11, §12, §13), e gli ultimi due misurano **geometria** perché il testo era già
   corretto. ~~Quello che **resta
   scoperto** è la metà che il design §8 immaginava~~ — **chiuso il 5 set 2026 da G0** (§14): il giro
   con l'**API vera**, contro MariaDB vera e l'applicazione pubblicata, sono tre test bloccanti in
   CI (`pnpm e2e:full`). Gli smoke restano quelli che non hanno un'API apposta, e al 6 set 2026 sono
   **tredici**.
2. ~~**Un cambio di template non si propaga, e l'editor non lo mostra.**~~ **Chiuso in G11** (§25):
   la regola non si è mossa — un template non riscrive mai una pagina da solo — e adesso l'editor
   **dice** che cosa è cambiato, una differenza alla volta. Il terzo dei tre stati che design §9.1
   chiedeva è stato **corretto** invece che improvvisato: «i vincoli sono cambiati» non è
   calcolabile, perché quelli di prima non sono scritti da nessuna parte; «la pagina non soddisfa
   più il vincolo di adesso» sì, ed è quello che l'editor riporta.
3. ~~**`seo` non ha un campo nell'editor.**~~ **Chiuso in G2** (§16): è un `localizedObject` con la
   forma che il design M1 §9.2 decide — `{ title, description, ogImageMediaId }` per lingua — e
   viaggia nei valori del form. Il tipo nuovo del generatore era davvero un'estensione, come questa
   riga prevedeva, e `ogImageMediaId` è il primo campo media vero dell'hub.
4. ~~**`expiresAt` di un grant è una casella di testo.**~~ **Chiuso in G2** (§16): `.meta({ date:
   true })` è un input nativo, e quello che arriva al server è un istante ISO in UTC invece di un
   testo senza fuso.
5. ~~**Il primo permesso di modulo vero, e il primo `DbContext` di modulo.**~~ **Chiuso da M2** (25 set 2026, rapporto
   `decisions/2026-09-25-m2-review.md`): i tour hanno dodici permessi `Tours.*` e `FlightOpsDbContext` con sedici migrazioni e il suo
   `__EFMigrationsHistory_flightops`. Il testo di allora: `AtcModule` non dichiara
   permessi e non ha un contesto: entrambi i rami sono scritti, testati con un modulo finto, e non
   ancora esercitati da un modulo reale. Il primo vero è M2 (Events), ma se un modulo di M1 li tocca
   è lì che si scopre se `AddModuleDbContext<T>` regge.
6. ~~**Le posizioni FIR non danno nessun permesso** (§6 punto 1).~~ **Chiuso da M3** (A11a, #159, e
   A11b, #182; nota `2026-09-27-i-capi-fir-sul-loro-fir`, piano 1.24; rapporto
   `decisions/2026-09-30-m3-review.md`, piano 1.26): un grant può andare al team di un FIR, e con
   `firStaffScope: own` il permesso porta il FIR della posizione e raggiunge solo le righe `IHasFir` di
   quel FIR; IT è a `own` da A11b. Il testo di allora: è la lettura più restrittiva del
   design, scelta in F2 apposta perché una correzione possa solo allargare. `firStaffScope` esiste
   in `division.json` e in M1 va deciso cosa significa davvero.
7. **`LocalizedExtensions` vive in `src/` e non ha chiamanti di produzione** (nota di revisione di
   F9). `.L(italiano, inglese)` cabla `"it"` e `"en"` ed è usato solo dai test; `ToLocalized<T>` non
   è usato da nessuno. Va spostato nei progetti di test al primo giro che li tocca comunque.
8. **`HubUser` è `[Audited]`, quindi ogni login lascia una riga di audit.** In M0 è il prezzo
   corretto (l'audit dei superadmin senza che un servizio se lo scriva da sé) e la riga pesa poco
   perché contiene solo le colonne cambiate. Se in M1 la tabella dà fastidio, si restringe lì.
9. **La cache della manutenzione è di cinque secondi e il processo è uno solo.** Con Passenger
   oggi va bene; il giorno che i processi sono due, la risposta è un invalidamento condiviso, non
   una cache più corta.
10. ~~**La ricerca non ordina per rilevanza in modo esplicito e non evidenzia niente**, e InnoDB
    ignora le parole più corte di tre lettere.~~ **Chiuso in G10** (§24): si ordina per punteggio e
    poi per recenza — che ha voluto una colonna nuova sull'indice — l'evidenziazione la fa il client
    su uno `snippet` di testo, e le parole troppo corte le **dice**, perché è l'unica delle tre che
    il codice non può risolvere.

### Quello che M1 non deve rimettere in discussione

Le regole di §3 e le scelte di §4 di questo documento sono la spina dorsale, non un'opinione di M0:
un campo tradotto è una colonna JSON, un CRUD è `MapCrud`, una schermata di back-office è una
configurazione, l'autorizzazione è un handler solo, l'audit e le proiezioni le scrive l'interceptor,
e l'identità si legge da `ICurrentUser`. Se M1 trova un caso che un meccanismo non copre, la regola
(b) di CLAUDE.md §5 dice di **estendere il meccanismo**; la (c) dice di fermarsi e scrivere una
nota. Nessuna delle due dice di aggirarlo.

---

## 11. L'applicazione non si apriva, e il tag di M0 lo diceva (4 set 2026)

Va letto per intero da chi apre M1, perché è il difetto più istruttivo che questo repository abbia
prodotto finora — non per cosa era, che è banale, ma per **quanto è stato invisibile**.

### Che cosa succedeva

Subito dopo aver spinto `v0.1.0-m0`, la prima apertura di <http://localhost:5173> ha dato una
pagina rossa: `` `Tooltip` must be used within `TooltipProvider` ``.

`DarkModeToggle` di Atmosphere **si avvolge da sé in un `Tooltip` di Radix** (letto nel bundle,
`dist/atmosphere-react.js:11801`); un `Tooltip` senza il suo provider **lancia** invece di
degradare; `main.tsx` non montava `TooltipProvider`. E `DarkModeToggle` sta in `Chrome.tsx`, che è
il frame di **tutti e tre i layout** — quindi non era rotta la home: era rotta **ogni schermata
dietro un layout**. Il tag che dichiarava M0 finita puntava a un'applicazione che non si apriva.

### Perché nessuno dei 427 test l'ha visto

Questa è la parte che conta. I test erano verdi **legittimamente**: il difetto non era in un
componente, era **nell'albero**.

- `harness.tsx` monta `I18nextProvider` e `QueryClientProvider` attorno a **un componente per
  volta**, ed è giusto così: dare a un pezzo il minimo che gli serve è il suo lavoro.
- **Nessun test montava `Chrome`**, e nessuno montava affatto i provider dell'applicazione. La
  prova: la prima volta che abbiamo montato `ThemeProvider` in un test, ha chiesto un
  `window.matchMedia` che jsdom non ha — un buco che nessuno aveva mai dovuto stubare in nove fasi.
- Quindi la composizione non era provata da niente, **mentre l'intero progetto è costruito
  sull'idea che le schermate siano composizione**. Il punto cieco stava esattamente dove il sistema
  fa la sua scommessa più grossa.

### Come è stato chiuso, e la parte da non disfare

Tre reti, in ordine di quanto sono difficili da aggirare:

1. **`web/src/app/Providers.tsx`** — l'albero dei provider è ora `HubProviders`, un componente, e
   lo montano **sia `main.tsx` sia il test**. Un provider si aggiunge lì e in nessun altro posto.

   ⚠️ **La prima versione del test elencava i provider per conto suo, ed era inutile**: sarebbe
   rimasta verde con l'applicazione rotta. È esattamente la copia che diverge in silenzio contro
   cui §3 mette in guardia, e ci siamo cascati dentro il commit che serviva a non cascarci. Se
   qualcuno «semplifica» `Chrome.test.tsx` inlineando i provider, la rete torna a essere finta.
2. **`web/src/app/layouts/Chrome.test.tsx`** — monta `Shell` dentro `HubProviders` e dentro un
   router in memoria (i link dell'header sono `Link` di TanStack). Il router va **atteso**:
   `findBy*`, non `getBy*`, perché risolve la prima rotta dopo il primo paint.
3. **`web/e2e/` + `pnpm e2e`, bloccante in CI** — tre smoke su Chromium contro il **bundle di
   produzione** (`vite preview`), non contro il dev server. Nota di decisione dedicata.

**Entrambe le reti sono state verificate togliendo il provider**: il Vitest fallisce, e due dei tre
smoke falliscono. Un test di regressione che passa in entrambi i casi non è un test, ed è un
controllo che costa trenta secondi e va rifatto ogni volta che se ne scrive uno.

### Due cose trovate di rimbalzo

- **`DarkModeToggle` riceveva `aria-label` ma non `title`**, e il tooltip visibile restava
  l'inglese di Atmosphere. È la **terza** stringa non tradotta in due giorni che sopravvive perché
  «non la si guarda mai» — dopo l'`aria-label="breadcrumb"` e il messaggio di avvio della revisione
  §16.E. La famiglia è una sola: *stringhe che appaiono solo al passaggio del mouse, a uno screen
  reader, o in un fallimento*. Se M1 vuole una rete per questa famiglia, il posto è lo smoke.
- **I tipi di Atmosphere pretendono `children` su `DarkModeToggle` e il runtime li scarta**
  (`children` è assegnato **dopo** lo spread delle props). Il nostro `<Moon>` era markup morto da
  F6. Ora si passa `{null}`, che è l'unico modo onesto di soddisfare un tipo sbagliato.

### La regola che ne esce

Un test che monta un pezzo prova il pezzo. **Se il prodotto è fatto di composizione, qualcosa deve
montare la composizione**, e in questo repository sono `Chrome.test.tsx` e `pnpm e2e`. Non vanno
indeboliti per far passare una fase.

---

## 12. Nessun form del back-office era raggiungibile (4 set 2026)

Il secondo difetto trovato aprendo l'applicazione a mano, poche ore dopo il primo, e **della stessa
famiglia**: §11 era la composizione dei provider, questo è la composizione delle route.

### Il sintomo, e perché era difficile da leggere

«Vado su links, clicco su nuovo link, non funziona nulla.» L'indirizzo cambiava davvero
(`/staff/ed/links/new`), il server non riceveva nessuna chiamata, la console non mostrava nessuna
eccezione. Tutto sembrava a posto tranne il fatto che non succedeva niente.

`staff.$dept.links.$id.tsx` era un route **figlio** di `staff.$dept.links.tsx`, e in TanStack un
figlio si disegna dentro l'`<Outlet />` del padre. Il componente della lista non ne rendeva nessuno.
Quindi la lista restava sullo schermo e il form non compariva mai — per **tutte e tre** le coppie:
`links`, `content`, `admin/permissions`. Non si poteva creare un link, aprire l'editor di una
pagina, né toccare un grant.

**Il dettaglio che l'ha confermato senza ipotesi** era nell'URL stesso:
`/staff/ed/links/new?page=1&pageSize=25&dir=asc`. Quei parametri sono la paginazione della lista, e
il form se li portava dietro perché ne era figlio ed ereditava il suo `validateSearch`.

### Come si è arrivati alla diagnosi, che è la parte riutilizzabile

Tre ipotesi, tutte plausibili, **tutte sbagliate**, e tutte scartate con un test usa-e-getta invece
che a occhio:

1. «La `stringify` del padre butta via `id` quando si costruisce il link» → `buildLocation` sul
   router vero restituisce `/staff/ed/links/new`. Falso.
2. «`Button asChild` di Atmosphere ingoia il click» → il DOM è un `<a href="/target">` corretto.
   Falso. (Sospetto ragionevole, dopo aver scoperto la mattina che `DarkModeToggle` scarta i
   `children`.)
3. «La `parse` del padre perde `id` al match» → il figlio riceve `{dept: "ED", id: "new"}`. Falso.

Ognuna sarebbe stata una diagnosi convincente da raccontare. **Nessuna era vera**, e la cosa che ha
sbloccato è stata chiedere a Carmine le due informazioni che solo il suo browser aveva: se l'URL
cambiava, e che cosa diceva la console. La risposta ha eliminato metà dello spazio in un colpo. La
lezione: quando tre ipotesi cadono, il problema non è nei pezzi che si stanno guardando — e
l'osservazione di chi ha lo schermo davanti vale più di una quarta ipotesi.

### Che cosa c'è adesso

- La ricetta è **tre route** invece di due (design §7.3, corretto; nota di decisione dedicata):
  layout con il parse del dipartimento, la guardia e l'`Outlet`; `index` con i search params e il
  loader; dettaglio fratello. Guardia scritta una volta per entrambe, e i search params della lista
  non seguono più il form.
- `web/e2e/back-office.spec.ts`: quattro smoke su una **sessione staff finta** — un coordinatore con
  `hasAllDepartments: false` e un solo dipartimento, perché un superadmin non eserciterebbe la
  guardia. Le asserzioni guardano **due metà insieme**: l'indirizzo è cambiato *e* la cosa promessa è
  sullo schermo. Una metà sola è ciò che ha lasciato passare il difetto.
- Verificato togliendo l'`Outlet`: **tre dei quattro falliscono**.

### Un rumore in console che non è un difetto nostro

Nella stessa sessione è comparso `Unknown event handler property `onValueChange`. It will be
ignored.` su ogni pagina. **Non è un nostro bug e il selettore di lingua funziona**: il `Select` di
Atmosphere spande le proprie rest props **due volte** — una su `Select.Root` di Radix, che è quella
che gestisce il cambio, e una sul `div` del viewport, dove React la ignora e si lamenta
(`dist/atmosphere-react.js:15655`). Verificato con uno smoke che cambia lingua e pretende che il
nome della divisione passi da «IVAO Example» a «IVAO Esempio».

Sta scritto qui, e in un commento accanto al test, perché è il tipo di avviso che qualcuno «sistema»
togliendo `onValueChange` — cioè rompendo il selettore per far tacere un rumore di terze parti.

### La regola che ne esce, e che vale più della correzione

**Una ricetta che si copia è un moltiplicatore.** §7.3 documentava la ricetta 2 nella forma
sbagliata ed è stata copiata tre volte, fedelmente, da chi faceva esattamente ciò che il progetto
chiede. Quando una ricetta è giusta fa risparmiare tre volte; quando è sbagliata replica il difetto
tre volte e nessuno lo rimette in discussione, perché copiarla *è* la procedura. Se M1 aggiunge una
ricetta a §7.3, il momento di provarla in un browser è **prima** che diventi il quarto esemplare.

---

## 13. Il back-office era disegnato in una colonna da 255 pixel (4 set 2026)

Terzo difetto della giornata, trovato guardando le schermate invece di leggerle. **Della stessa
famiglia degli altri due** — un contratto di Atmosphere assunto e mai verificato in un browser — ma
con una differenza che conta: gli altri due impedivano a qualcosa di funzionare, questo lasciava
funzionare tutto **nel posto sbagliato**.

### Che cosa succedeva

Ogni schermata di `/staff` era disegnata in una colonna larga **255 pixel**, in alto a sinistra, con
il resto della finestra vuoto; la tabella era tagliata e il bottone «Close sidebar» compariva **due
volte**.

`StaffLayout` componeva così:

```tsx
<SidebarProvider><SidebarContainer>   {/* ← noi */}
  <Sidebar items={…} />               {/* ← che porta con sé un ALTRO provider e un ALTRO container */}
  <main className="w-full flex-1">…</main>
</SidebarContainer></SidebarProvider>
```

Due cose che non sapevamo, e che stanno nel bundle:

1. **`Sidebar` è già completo**: si avvolge da sé in `SidebarProvider` e `SidebarContainer`.
2. **`SidebarContainer` non è un guscio a due colonne: è l'`<aside>`**, con classe `w-72`.

Quindi la sidebar vera **e** il `<main>` finivano dentro un aside da 288 px, impilati. Misurato:
`main` a `x=16, width=255, y=542` in un viewport da 1280. La forma giusta è che la riga la facciamo
noi e la sidebar no:

```tsx
<div className="flex flex-1 items-stretch">
  <Sidebar … />
  <main className="min-w-0 flex-1 px-4 py-8"><Outlet /></main>
</div>
```

Dopo: `main` a `x=288, width=992`.

### Perché nemmeno gli smoke l'hanno visto

Perché **asserivano sul testo, e il testo era giusto**. Tutte le parole erano presenti, nell'ordine
previsto, cliccabili: gli otto smoke passavano su un back-office inutilizzabile. È il limite di un
test che chiede «c'è?» e non «dov'è?».

La rete nuova (`back-office.spec.ts`) misura quindi la **geometria**: `main.x > 200`,
`main.width > 600`, e un solo «Close sidebar». Verificata rimettendo il layout vecchio: fallisce con
`Received: 16`.

### Tre falsi allarmi, evitati controllando

Vale la pena scriverli, perché in un giro visivo la tentazione di riportare tutto ciò che sembra
storto è forte, e tre delle cinque cose che sembravano difetti non lo erano:

- **`grants.options.effect.Allow` a schermo come chiave grezza.** `GrantEffect` è `Grant | Deny`:
  `Allow` l'aveva inventato la mia fixture. Mostrare la chiave per un valore che non esiste è il
  comportamento giusto.
- **La data ripetuta due volte in ogni cella.** Voluto: `DateCell` mostra UTC **e** il fuso della
  divisione, e la fixture aveva `timezone: "UTC"`, quindi le due righe coincidevano.
- **Gli smoke del back-office rossi contro il pacchetto pubblicato** (§«Il tag»): mancava il
  fallback SPA nel server di prova.

Regola pratica per il prossimo giro visivo: **prima di chiamare difetto qualcosa, controllare se è
la fixture.** Costa un grep e ha salvato tre segnalazioni sbagliate su cinque.

### Le due cose viste qui, **corrette il 5 set 2026**

Erano rimaste aperte perché richiedevano una scelta. Entrambe chiuse estendendo un meccanismo, mai
aggirandolo (CLAUDE.md §5, regola (b)).

1. **Un'etichetta faceva due lavori.** `<ns>.fields.<campo>` è insieme l'etichetta del form e
   l'intestazione di colonna di `DataList`, e `grants.fields.expiresAt` portava il formato dentro
   l'etichetta — «Expires (YYYY-MM-DD, empty for never)» — quindi la tabella dei grant aveva
   un'intestazione alta cinque righe che tagliava le colonne a destra.

   **Scelta: separare il suggerimento dall'etichetta, non dare alle colonne una chiave propria.**
   `SchemaForm` disegna ora una frase sotto un campo quando `<ns>.hints.<campo>` esiste nei file di
   lingua — niente flag nello schema, perché un suggerimento è **parole** e le parole stanno in
   `locales/`. L'etichetta torna «Expires» / «Scadenza», e l'intestazione di colonna diventa corta
   **di conseguenza**, senza una seconda chiave da tenere allineata. La strada scartata
   (`<ns>.columns.<campo>` con fallback) avrebbe lasciato in piedi la causa e aggiunto due chiavi per
   lo stesso campo, cioè un posto dove far divergere lista e form.

   ⚠️ La trappola dell'implementazione: i18next restituisce **la chiave** quando manca, quindi senza
   `i18n.exists()` mezza form avrebbe mostrato `test.hints.reason`. C'è un test che lo fissa, ed è
   verificato togliendo la guardia.
2. **Un campo tradotto era largo 400 px** accanto a input larghi 960: **`Tabs` di Atmosphere si
   pinna a `w-[400px]`** (`dist/atmosphere-react.js:18568`), e `LocaleFields` è costruito su quello.
   Risolto con un `className="w-full"`, che si fonde invece di litigare perché quella libreria passa
   la classe da `cn`. **Quarto contratto di Atmosphere in due giorni** che andava misurato e non
   assunto, dopo `DarkModeToggle`, `Select` e `SidebarContainer`.

Entrambe hanno una rete, ed entrambe le reti sono state verificate rompendo la correzione: il test
del suggerimento fallisce senza la guardia, e quello della larghezza esce `Received: 400`. Il secondo
è di nuovo **geometria in un browser**, perché jsdom non fa layout — è la stessa lezione di §13, e
ormai è una categoria: *ciò che si vede e basta si prova solo guardando*.

---

## 14. G0 di M1: il giro contro l'API vera esiste (5 set 2026)

**Il debito n.1 di §10 è chiuso.** «Uno staff apre l'editor, aggiunge un blocco, pubblica» è stato
eseguito in un browser, contro MariaDB vera e l'applicazione pubblicata, e ora è tre test bloccanti
in CI.

### Come si esegue

Serve Docker attivo (`docker compose up -d mariadb`), poi da `web/`:

```bash
pnpm e2e:full
```

Pubblica l'applicazione in `artifacts/e2e-bench/`, la avvia su <http://127.0.0.1:5080>, aspetta
`/health` e gira. Il primo giro pubblica (un paio di minuti); mentre si lavora sulle spec,
`E2E_SKIP_PUBLISH=1 pnpm e2e:full` riusa l'ultima pubblicazione. Il resto è in
`web/e2e/full/README.md`.

### Che cos'è il banco, e i due lucchetti

Il banco è **l'applicazione pubblicata**: una sola origine per API e SPA, con il fallback del
server. Non un server statico davanti — è esattamente il banco che in M0 produsse quattro test rossi
contro un pacchetto sano («Il tag»), e uno dei tre test nuovi controlla proprio quel 200 per dire
subito da che parte sta il problema.

`POST /e2e/signin` firma un cookie applicativo vero per uno staff inventato. Esiste **solo** se
l'ambiente è `E2E` **e** `E2E:Enabled` è vero; il flag altrove **ferma l'applicazione**
(`HubConfiguration.RequireE2EEnvironment`, test in `E2EBenchTests`). Nota di decisione:
`decisions/2026-09-05-ambiente-e2e.md`. Di rimbalzo `FixtureIvaoApiClient` accetta anche `E2E`: il
banco gira senza credenziali IVAO e il sync `ref_` è atteso all'avvio.

⚠️ **Entrambe le asserzioni che contano sono state verificate rompendole** (§A.10 del piano M1). E la
prima versione del test «una bozza non è visibile» **è passata con la bozza pubblicata apposta**:
asseriva l'assenza di un'intestazione che su una pagina pubblica non c'è in nessun caso. Ora asserisce
il «questa pagina non esiste» e l'assenza del testo del template, e fallisce come deve. È la stessa
lezione di §11: una rete che non si prova rompendola non è una rete.

### Due cose viste facendo il giro, nessuna corretta qui

1. ⚠️ **I template di sistema li vedeva solo il dipartimento Web.** `ContentTemplateSeeder` li semina
   con `OwnerDepartment = WD` e `Content.View` è di dipartimento: per un coordinatore ED,
   `filter[isTemplate]=true` rispondeva **zero righe** e «Nuovo da template» non compariva affatto.
   Verificato nel browser con una sessione `IT-EC` vera. **Deciso lo stesso giorno da Carmine**: il
   template resta di un dipartimento — ognuno si fa i suoi — ma **lo legge tutto lo staff**, e chi
   vuole divergere ne prende una copia che diventa sua. Nota:
   `decisions/2026-09-05-template-di-sistema-e-dipartimenti.md`; si implementa nel **primo task di
   G5**, e senza di essa §9.1 del design (le differenze rispetto al template) non avrebbe il dato da
   mostrare a nessuno fuori da WD. Nel frattempo il banco firma come coordinatore **Web** (`IT-WM`),
   che è chi costruisce il sito — ma quel ruolo raggiunge ogni dipartimento, quindi **il giro non
   esercita la guardia di dipartimento**: quella resta di `back-office.spec.ts`.
2. ⚠️ **Pubblicare non dice niente a schermo.** Si clicca «Pubblica», la chiamata parte, la riga
   cambia versione e sullo schermo non cambia nulla di visibile. Non è un difetto di correttezza — la
   cache viene aggiornata e il form si rimonta sulla versione nuova — ma è la cosa che, guardando, si
   nota per prima. Da raccogliere in G11 (rifiniture dell'editor) o nel giro visivo di G12.
   Di rimbalzo: modificare **nello stesso millisecondo** in cui la pubblicazione risponde salva contro
   la versione precedente e prende 409, giustamente. Una persona non digita così in fretta; il test sì,
   e infatti ricarica la pagina come farebbe chi torna a cambiare qualcosa.

### Una cosa che non c'era in nessun documento: la dashboard di dipartimento

Chiesta da Carmine il 5 set 2026 aprendo M1. I documenti conoscevano solo la dashboard **personale**
`/me`, che compone i widget del registry; `/staff/{dept}` non esiste nemmeno come schermata, e il
piano §8.2 chiamava `/staff/{dept}/**` «spazio del dipartimento» senza dire che cosa si vedesse
arrivandoci. È il caso **(c)** di `CLAUDE.md` §5, quindi è stata scritta prima di essere codificata:
`decisions/2026-09-05-dashboard-di-dipartimento.md` misura il bivio (una riga di `cms_contents` per
dipartimento contro una disposizione di widget, che vorrebbe un secondo editor) e raccomanda la
prima. Entra in **G8**; la forma va confermata prima di aprire la fase. Piano v0.38, design M1 v1.2.

### Che cosa resta di G0

Niente. La fase è chiusa: PR #35 fusa con la CI verde — tre test nuovi in CI con il servizio
MariaDB, `E2EBenchTests` (2), e le suite di M0 tutte ancora verdi.

---

## 15. G1 di M1: la media library (5 set 2026)

Un'immagine caricata una volta si riusa ovunque. È la fase che viene prima dei blocchi perché otto
dei ventidue la nominano, e il design la descrive per intero in §2 di `03-design-m1.md`.

### Che cosa c'è adesso

- **`cms_media`** (`MediaAsset`): `IOwnedByDepartment, IVisible, IAuditable`, e **non**
  `IProjectable` — un file non si cerca da sé, si cerca la pagina che lo usa. Migrazione
  `AddMediaLibrary`, puramente additiva: una tabella e tre indici, nessuna colonna esistente toccata.
- **I file stanno su disco**, sotto `HubPaths.Media` (o `Media:Directory`), in cartelle
  `anno/mese`. Il nome su disco è **opaco** (`2026/09/<32 esadecimali><estensione>`) e non deriva mai
  da quello caricato: due dipartimenti che caricano `logo.png` ottengono due file, e un nome che
  qualcuno ha digitato non diventa mai un percorso.
- **`POST /api/media`** è l'**unico endpoint scritto a mano** che M1 aveva previsto. Valida
  dimensione e tipo contro `MediaOptions`, scrive i byte e **poi** la riga.
  ⚠️ Il tipo lo decidono i **byte**, mai l'intestazione del multipart: un caricamento che dichiara
  `image/png` e contiene HTML è il trucco più vecchio che ci sia, e `MediaFormats.Detect` lo rifiuta.
- **`GET /media/{id}/{nome}`** serve il file da Kestrel dietro il **query filter**: una media
  `Staff` risponde **404** a un anonimo, non 403 — un 403 confermerebbe che a quell'id c'è qualcosa.
  Cache lunga e `immutable` solo per una media pubblica, `private` per tutte le altre. `/media` è in
  `SpaFallbackExclusions`, o la SPA se lo mangerebbe.
- **Larghezza e altezza** le legge `ImageHeader`, un parser di intestazioni per PNG, JPEG e WebP in
  una sessantina di righe, senza dipendenze (deciso il 5 set 2026, `04-` G1). ⚠️ **Quei tre formati
  sono il perimetro**: un formato che chiede di più è una (c) con la nota, non un allargamento
  silenzioso di quel file.
- **Cancellare prende il file, non la riga.** La riga sopravvive perché una pagina già pubblicata
  ne nomina l'id e un browser ne ha in cache l'indirizzo; i byte se ne vanno **solo** se nessuna
  versione pubblicata li mostra ancora. Chi cancella vede prima **dove è usata**.
- **`MediaPicker`** entra nell'elenco chiuso (sedicesimo componente), con la sua sezione nella
  ui-kit. Sceglie e basta: caricare è della schermata della libreria, e un selettore che caricasse
  sarebbe un secondo modo di far entrare un file nell'hub.
- Permessi **`Media.View`** e **`Media.Edit`**, nel catalogo e nella matrice, con la riga di test.
  Nessun handler nuovo.

### Tre estensioni generiche a `MapCrud`, e perché non erano aggiramenti

Sono tutte regola (b) di `CLAUDE.md` §5 — si estende il meccanismo — e vivono in `Core/Data/Crud/`
senza nominare la media da nessuna parte. Vanno conosciute perché le userà chi viene dopo.

| Estensione | Che cosa dice | Perché |
|---|---|---|
| `CrudOptions.MapCreate` | «questa risorsa non ha una create JSON» | Una riga `cms_media` senza file non deve poter esistere. L'alternativa scartata era spostare l'upload su un secondo indirizzo, cioè due modi di creare una media (previsto in `04-` G1) |
| `CrudOptions.Delete` | «che cosa significa cancellare, qui» | Il motore chiama questo invece di `Remove` e salva lo stesso: audit, guardia e proiezioni restano quelle di una scrittura qualsiasi |
| `CrudOptions.CustomFilters` | un `filter[nome]` che non è un'uguaglianza su una colonna | «Quali pagine usano questo file?» si legge dentro un `body_json`, non in una colonna. Chiude di sponda il debito di §7 sul `filter` che fa un solo confronto |

⚠️ `CustomFilters` e `Filterable` vivono nello stesso spazio di nomi e il motore **rifiuta di
partire** se una risorsa dichiara lo stesso nome in tutti e due: un filtro che è insieme colonna e
funzione è un filtro il cui comportamento dipende dall'ordine in cui questo file li guarda.

### La domanda che il server non può fare al blocco, e come si risponde senza aggirarla

Il backend non legge mai una `props` (§3), quindi non sa che cosa sia un `hero` né una `gallery`. Ma
per non cancellare il file sotto una pagina già pubblicata deve poter chiedere: **questo documento
JSON nomina questo id?**

La risposta è `Core/Data/JsonQuery.cs`, accanto a `FullTextSearch`: una funzione mappata sul modello
(`JSON_CONTAINS(JSON_EXTRACT(documento, percorso), candidato)`, come fa già `LocalizedQuery`),
nessuna tabella e nessuna migrazione. Il percorso è ricorsivo (`$**.mediaId`, `$**.mediaIds[*]`),
quindi trova un id a qualsiasi profondità senza sapere com'è fatta una sezione.

⚠️ **`mediaId` e `mediaIds` sono una convenzione, non un tipo.** È scritta in `docs/UI-GUIDELINES.md`
perché è l'unica cosa su cui i due lati devono mettersi d'accordo per nome: un blocco che inventasse
un terzo nome si vedrebbe cancellare il file sotto i piedi. **Verificata su MariaDB vera**, non
assunta: `MediaUsageQueryFindsPagesByMediaId` trova sia la props singola sia quella dentro la lista.

### I test, e il fatto che sono stati rotti

Sei di integrazione (`MediaEndToEndTests`, MariaDB vera più una cartella su disco tutta loro), cinque
unitari su `ImageHeader` e `MediaFormats`, sette Vitest (`MediaPicker`, più `describeProblem`), due
smoke nuovi.

⚠️ **Sono passati tutti al primo giro, il che non vuol dire niente** (§A.10 del piano M1). Quindi
sono stati verificati **rompendo** ciò che proteggono, tutti insieme: servire senza il query filter,
cancellare il file sempre, dimenticare che una gallery tiene una lista, derivare il nome su disco da
quello caricato, credere al `Content-Type` dichiarato. **Sei rotture, sei rossi, ognuno sul test
giusto.** Lo stesso per i due smoke (il file servito come 404: il preview resta nella pagina, con il
suo testo alternativo, e solo `naturalWidth` lo smaschera) e per gli unitari.

⚠️ **E una trappola dell'ambiente, che è costata mezz'ora**: dopo aver rimesso a posto i file rotti i
test sono rimasti rossi, perché `cp` più `mv` avevano restituito ai sorgenti un mtime **più vecchio**
di `bin/`, e MSBuild li ha considerati aggiornati. Non era un difetto: era una build vecchia. Se un
test resta rosso dopo un ripristino, `touch` sui file e ricompilare **prima** di cercare la causa nel
codice.

### Che cosa la fase non ha fatto, ed è giusto così

- **Nessun blocco usa ancora una media**: è G3, e il campo `.meta({ media: true })` del generatore è
  G2. `MediaPicker` esiste, è nella ui-kit e ha i suoi test, ma nessuna schermata di prodotto lo
  monta ancora — sarà G2 a farlo.
- **Nessuna nota di decisione**: la fase non ha incontrato un caso (c). Le due cose che potevano
  diventarlo — il parser delle dimensioni e la convivenza fra l'upload e `MapCrud` — erano già decise
  nel piano prima di aprire la sessione, ed è esattamente il motivo per cui quella riga esisteva.
- **Il recupero dei file orfani non esiste.** Un file resta finché una versione pubblicata lo mostra;
  quando quella versione viene sostituita, il file resta comunque. Non è un difetto della fase: è che
  «passare a ripulire» è un job, e un job che cancella file va deciso prima di essere scritto.

### Debiti nuovi che G1 lascia

1. **Nessuno ripulisce i file che nessuna versione nomina più.** Vedi sopra: la riga è marcata, il
   file resta. Finché la libreria è piccola non si nota; il giorno che si nota, è un job con una
   decisione dietro, non un `Delete` in più dentro l'endpoint.
2. **Il limite di dimensione è controllato dopo che il corpo è arrivato.** `file.Length` esiste
   perché Kestrel ha già bufferizzato il multipart: il rifiuto è corretto, ma i byte hanno viaggiato.
   Un limite vero si mette sul corpo della richiesta, ed è configurazione del server (Passenger e
   Cloudflare hanno la propria): da guardare quando M2 farà il pacchetto e lo staging.
3. **`ContentEntry.CoverMediaId` e `FileMediaId` non hanno ancora un campo nell'editor**: sono
   colonne che esistono da M0 e che G5 (news e documenti) userà. `JsonQuery.UsingMedia` le conta già,
   quindi il giorno che una news avrà una copertina l'uso sarà trovato senza toccare quella query.

---

## 16. G2 di M1: il generatore di form sa disegnare tutto (5 set 2026)

Le cinque estensioni che il design §1.6 chiedeva. Non sono cinque comodità: sono le cinque cose che i
ventidue blocchi di G3 chiedono, e senza le quali qualcuno avrebbe scritto un form a mano — che è
esattamente ciò che tutto questo meccanismo esiste per rendere impossibile.

### Che cosa il generatore sa fare adesso

| Annotazione | Che cosa disegna | Che cosa promette |
|---|---|---|
| `.meta({ media: true })` su un numero | `MediaPicker`, la libreria di G1 | Un id non si digita mai: un campo numerico libero produce pagine che puntano a file cancellati |
| `.meta({ icon: true })` su una stringa | Una griglia di icone dell'allowlist | Insieme chiuso, e ogni voce mostra la propria figura |
| `.meta({ date: true })` / `datetime` | Input nativo | Il valore nel form è **sempre ISO in UTC**, qualunque sia il fuso del browser |
| `localizedObject({ … })` | Schede per lingua, e dentro il generatore stesso | Un coordinatore riempie campi, non scrive JSON |
| liste | Su e giù accanto ad aggiungi e rimuovi | Sono i pulsanti che una tastiera raggiunge; il drag-and-drop di G11 **non** li sostituisce |

Due estensioni non restano senza cliente, ed è voluto: **`expiresAt` di un grant** smette di essere
una casella di testo (debito n.4 chiuso) e **`seo`** diventa un campo vero, `{ title, description,
ogImageMediaId }` per lingua come decide il design §9.2 (debito n.3 chiuso). `ogImageMediaId` è il
primo campo media vero dell'hub: G1 ha costruito il selettore, G2 gli dà qualcuno che lo monta.

`SchemaForm` guadagna due props, entrambe opzionali: `mediaLibrary` (la libreria da cui scegliere) e
`division` (lingua di default e fuso). Non sono in `locales` perché **solo due tipi di campo su
undici** ne hanno bisogno; un form che non ha né media né istanti non se le vede chiedere. E se un
campo le pretende senza averle, il generatore **lancia** e dice quale manca — la stessa disciplina
che ha su un tipo che non sa disegnare.

### Tre cose decise scrivendo, e perché

1. ⚠️ **L'allowlist delle icone sta in `web/src/shared/icons/`, non in `blocks/icons.ts`** come
   diceva il piano. Motivo tecnico e non estetico: `blocks/` importa già il generatore (per
   `localized()`), quindi il generatore che importa `blocks/` chiuderebbe un ciclo fra i due. La
   cartella è quella che il design §1.4 aveva già messo in conto per M1, e nasce una volta. **G3 la
   legge da lì.**
2. ⚠️ **Le icone sono una griglia di radio, non un select** come diceva il piano. `SelectItemProps`
   di Atmosphere ha `label?: string`: un select può elencare i **nomi** e nient'altro, e un nome
   senza la sua figura è precisamente la scelta che nessuno può fare. L'insieme resta chiuso — che è
   ciò di cui parla la regola — e un `radiogroup` è una cosa che la tastiera già sa percorrere.
   Quinto contratto di Atmosphere misurato invece che assunto, dopo `DarkModeToggle`, `Select`,
   `SidebarContainer` e `Tabs`.
3. **Le chiavi dei figli di un gruppo si scrivono piatte**: `"seo"` accanto a `"seo.title"`, non
   `seo` annidato. Avevo introdotto una famiglia `groups` per evitare la collisione fra il nome del
   gruppo e i suoi figli, poi **l'ho misurata** con i18next invece di dedurla: una chiave puntata si
   risolve in entrambi i modi, quindi la famiglia nuova non serviva e la convenzione che i test di
   `SchemaForm` usano da M0 bastava. Un concetto in meno, trovato smontando il proprio.

### Un guscio condiviso invece di un secondo

`LocaleFields` e l'oggetto tradotto avevano bisogno della stessa cornice — schede per lingua, badge
«vuoto» su quelle ancora da riempire — e la cornice è stata estratta in `shared/forms/LocaleTabs.tsx`
invece di essere scritta due volte. Quello che resta a `LocaleFields` è ciò che appartiene a una
stringa: il pulsante «copia dall'italiano». **I tre test di `LocaleFields` non sono stati toccati**, e
sono la prova che il rifattore non ha cambiato quello che quel campo fa.

### I test, e due lezioni che sono costate tempo

Undici Vitest in `shared/forms/extensions.test.tsx` — uno per estensione, i due rifiuti (media senza
libreria, istante senza fuso) e quello che pretende che il generatore **continui a lanciare** su un
tipo che non sa disegnare — più uno smoke sulla galleria che li misura tutti e cinque insieme.

⚠️ **Verificati rompendo, in due giri**: il primo ha rotto le cinque conversioni e ha fatto cadere
otto test su undici; i tre rimasti verdi proteggevano cose che non avevo rotto, quindi il **secondo**
giro ha rotto anche quelle (i pulsanti agli estremi, il rifiuto dell'istante senza fuso, il lancio su
un tipo ignoto) e le ha fatte cadere. Un giro solo avrebbe lasciato credere che tre test fossero
inutili.

Due cose che sono costate tempo davvero, e che vale la pena non ripetere:

1. ⚠️ **`git checkout -- <file>` su lavoro non committato lo cancella.** Rimettendo a posto i file
   rotti del primo giro ho usato `git checkout --` invece delle copie che avevo fatto: `HEAD` era
   `main`, e mezz'ora di `SchemaForm.tsx` e `schema.ts` è sparita. Ricostruita dagli script della
   sessione. **Regola**: prima di rompere qualcosa apposta, si committa; e si ripristina dalle copie,
   mai da git.
2. ⚠️ **`"2:00"` sta dentro `"12:00"`.** Lo smoke che doveva provare che l'orario locale non è UTC
   passava con l'orario UTC, perché l'asserzione era un `/2:00.*Europe\/Rome/`. Ora è un `toHaveText`
   esatto e cade come deve. È la stessa famiglia dei tre difetti di §11–§13: un'asserzione che chiede
   «c'è?» invece di «è quello?».

E una terza, più piccola: la fixture degli smoke aveva `timezone: 'UTC'`, che rende le due righe di
ogni orario identiche — HANDOFF §13 lo aveva già segnalato come falso allarme. Ora è `Europe/Rome`,
quindi uno schermo che mostrasse UTC due volte non passa più.

### Che cosa la fase non ha fatto

- **Nessun blocco usa ancora le estensioni**: è G3. Quello che c'è è il primo cliente di ciascuna
  dove esisteva già una schermata — `expiresAt` e `seo` — e la galleria, che le monta tutte e cinque.
- **Niente `dnd-kit`**: è G11, e il su/giù non gli lascerà il posto.
- **Nessuna nota di decisione**: le tre scelte qui sopra sono estensioni o correzioni di dettaglio
  dentro il perimetro della fase, non meccanismi nuovi. Le prime due sono deviazioni dalla lettera
  del piano con il motivo scritto, e vanno lette prima di G3.

---

## 17. G3 di M1: i sedici blocchi (6 set 2026)

Il grosso del volume di M1, e **zero meccanismo nuovo** — che era l'obiettivo dichiarato della fase e
adesso è un fatto misurato: zero endpoint scritti a mano, zero componenti custom nuovi, zero
meccanismi nuovi. Il registry conta **21 blocchi**, e con il set davanti si è chiuso **§16.C** del
piano, che aspettava dal 2 settembre.

### Che cosa c'è adesso

I sedici: `hero`, `image`, `video`, `embed`, `timeline`, `table` — `cardGrid`, `iconGrid`, `gallery`,
`logoGrid`, `tabs`, `accordion` — `testimonial`, `buttonGroup`, `spacer`, `divider`.

Ognuno è costato **cinque cose e non una di più** (design §1.3): uno schema in `blocks/schemas.ts`,
un componente in `blocks/blocks.tsx`, una riga in `blocks/core.ts`, le chiavi i18n in tutte e due le
lingue, e — per i Data, qui nessuno — un provider. **Nessuno ha aggiunto una sezione alla ui-kit**:
la galleria monta ciò che il registry dichiara, ed è la proprietà per cui esiste.

Accanto a loro:

- **`web/src/blocks/allowlist.ts`**, l'unico punto in cui `video` ed `embed` decidono cosa è lecito
  incorniciare. Non filtra un indirizzo: legge l'indirizzo della **pagina** (quello nella barra del
  browser) e **ricostruisce** quello del player dall'identificatore che ha riconosciuto. Niente di
  ciò che è stato scritto finisce dentro il `src`, e il test lo prova con `evil-youtube.com`.
- **Lo sfondo `image` della sezione**, con il suo `mediaId`, e `BlockDocumentWalker` che ha imparato
  gli sfondi: erano l'unico insieme chiuso dell'envelope che il server non controllava.
- **`docs/UI-GUIDELINES.md`, «The conventions every block follows»**: la spaziatura e lo sfondo sono
  della sezione e mai del blocco, quattro sfondi, quattro larghezze, la resa di una sezione `locked`,
  il blocco sconosciuto visibile solo allo staff, l'icona dichiarata dal tipo, nessuna stringa che
  non sia prosa dentro `props`, nessun blocco che contiene blocchi.

### Le due lacune del generatore che i blocchi hanno trovato per primi

Nessuna delle due è una comodità, ed entrambe sono state chiuse **estendendo** il generatore.

1. **Una voce nuova di lista nasceva come `{}`.** Undici blocchi su sedici hanno una lista di
   oggetti; `append({})` produce campi che React non controlla, e un campo tradotto così dimentica
   ciò che viene scritto dentro. Ora `blankEntry` costruisce la voce dai campi che lo schema
   dichiara. Verificato rompendolo: il test fallisce senza la correzione.
2. **⚠️ Una props tradotta opzionale, lasciata vuota, avrebbe impedito di pubblicare la pagina.**
   Viaggiava come `{ en: "", it: "" }`, e `ContentPublishService` — che il corpo lo legge senza sapere
   che cosa sia un blocco — la leggeva come una traduzione fatta a metà. Un `caption` che nessuno ha
   scritto avrebbe rifiutato la pagina, con un errore che punta a un campo che il redattore non ha
   mai toccato. Ora `writtenValues` salva solo ciò che è stato scritto.
   **La regola sul server non è stata toccata**, ed è la parte da non disfare: un campo
   **obbligatorio** vuoto viene ancora rifiutato, e una lingua scritta e l'altra no è ancora un buco.
   Si è tolta la causa, non il controllo.

### Quattro deviazioni dalla lettera del design, tutte scritte

1. **`table` e `gallery` non hanno liste nude**: `rows[] { cells[] { text L } }` e
   `images[] { mediaId }`. Il generatore disegna liste di **oggetti**, e una lista di valori nudi
   sarebbe stata una sesta estensione per una forma che nessun altro chiede. Effetto collaterale
   buono: la chiave resta `mediaId`, che è quella che `JsonQuery.UsingMedia` cerca a ogni profondità.
2. **L'`alt` non eredita dalla libreria**: vuoto = decorativa. Nota
   `decisions/2026-09-06-alt-delle-immagini.md`, decisa da Carmine prima di scrivere gli schemi.
3. **Larghezze quattro** (`narrow` resta: toglierlo non sarebbe additivo su corpi già pubblicati),
   **sfondi quattro**. La chiave della sezione si chiama `mediaId` e non `backgroundMediaId`, di
   nuovo per il punto 1.
4. **`aspect` di `video` vale `16x9 | 4x3 | 1x1`.** I due punti sono il separatore di namespace di
   i18next: `options.aspect.16:9` non si risolve, e il campo avrebbe mostrato la chiave al posto
   dell'etichetta.

### Tre cose viste misurando, che valgono più del codice che le ha prodotte

- **Il wrapper `overflow-x-auto` del blocco `table` era una copia.** L'e2e che misura la pagina
  passava **identico** togliendolo, perché la tabella di Atmosphere si avvolge già in
  `relative w-full overflow-auto`. Tolto (`CLAUDE.md` §2). Il test resta, perché la proprietà — la
  pagina non scorre di lato — va difesa comunque; ma nella spec c'è scritto che misura la pagina e
  non il nostro codice, il che è la differenza fra una rete e un test che si crede una rete.
- **`has()` dentro `blocks/registry.test.ts` era più severo di i18next.** Camminava sui punti, e le
  chiavi dei figli si scrivono piatte (`"cards.title"` accanto a `"cards"`); i sedici blocchi lo
  hanno fatto fallire su dieci gruppi. i18next risolve entrambe le forme (`deepFind` ricompone i
  segmenti), ed è stato **letto nel sorgente** prima di allargare il test. Un controllo più severo
  del runtime fallisce su chiavi che funzionano.
- **`aspect: '16:9'` non è stato scoperto da un test**, ma dalla domanda «questa stringa finisce in
  una chiave i18n?». Vale la pena farsela ogni volta che un `z.enum` nasce.

### I test

176 Vitest (erano 145), 259 unit C#, 109 di integrazione, 16 smoke Playwright. **Rieseguiti tutti il
6 set 2026** contro la MariaDB vera prima di scrivere questa riga. Le due reti nuove che contano:

- `web/e2e/blocks.spec.ts` **misura** che a 1280 px le tre card stanno sulla stessa riga in tre punti
  diversi, e che a 375 px stanno una sotto l'altra. Verificata rompendola (una colonna sola: fallisce).
- `EnvelopeValidationRejectsABackgroundTheServerDoesNotKnow` posta uno sfondo che il server non
  conosce, ed è ciò che tiene allineate a mano `BACKGROUNDS` e `BlockDocumentWalker.Backgrounds`.
  Verificata rompendola (tolto `CheckBackground`: fallisce).

### Che cosa la fase non ha fatto, ed è giusto così

- **Nessun blocco Data e nessun provider**: è G4, e con esso il registry passa a 27.
- **Nessuna pagina pubblica costruita con i blocchi nuovi**: è G8. I sedici esistono e si vedono
  nella ui-kit; comporre `/`, `/start`, `/pilots` con loro è un'altra fase.
- **Nessun lightbox vero**: `gallery.lightbox` apre il file in una scheda. Un dialogo nostro sarebbe
  un componente custom nuovo, e quell'elenco è chiuso (design M1 §12).

### Debiti nuovi che G3 lascia

1. **L'esempio di `image`, `gallery` e `logoGrid` nella ui-kit punta ai file 1, 2 e 3**, che su
   un'installazione nuova non esistono: la galleria mostra un'immagine rotta finché la libreria è
   vuota. Non c'è un file finto nel repository e inventare un indirizzo sarebbe peggio; si guarderà
   in G12, quando la divisione avrà caricato qualcosa.
2. **L'esempio di `embed` punta a Vimeo**, quindi aprire `/staff/admin/ui-kit` carica un riquadro da
   fuori. Per `video` è stato evitato passando a un file della libreria; per `embed` non c'è modo,
   perché è esattamente ciò che il blocco fa.
3. **`writtenValues` è applicato dove le props si scrivono** (l'editor che applica, il blocco appena
   aggiunto). Un terzo punto che scrivesse props senza passare di lì rimetterebbe il problema: se
   G11 aggiunge il drag-and-drop o un «duplica» che ricostruisce le props, va passato di lì.

---

## 18. G4 di M1: i sei blocchi Data e i loro provider (6 set 2026)

Il registry conta **27 blocchi**, che è il set intero che il design M1 §1 prevedeva per il nucleo
(`eventList` arriva con Events in M2, `virtualAirlines` con Flight Ops in M3). **Zero endpoint
scritti a mano, zero componenti custom nuovi**; l'unico meccanismo nuovo è quello che il piano
assegnava esplicitamente a questa fase, la lettura dello stato della rete.

### Che cosa c'è adesso

I sei: `stats`, `networkStats` (**`alwaysLive`**), `calendar`, `newsList`, `documentList`,
`staffList`. Ognuno è costato le cinque cose di design §1.3, e per un Data la quinta sono due:
un `IDataBlockProvider` registrato per il `type` e un `IBlockDescriptor` in `CoreBlocks.All`.

- **`stats`** risponde su un **insieme chiuso** di cinque metriche del nucleo — `knownMembers`,
  `staffMembers`, `publishedNews`, `publishedDocuments`, `upcomingEntries`. Non è nato un registro
  delle metriche: un modulo che vuole la propria cifra registra il proprio blocco (design §1.2,
  correzione 2). Una metrica che nessuno dichiara viene **lasciata fuori** dalla risposta, non
  rifiutata: un corpo scritto da una release più nuova non deve diventare una pagina di errore su
  una più vecchia.
- **`networkStats`** è l'unico `alwaysLive` del set, e la regola sta **nel tipo**: l'editor non
  mostra il toggle e `ContentPublishService` non congela, senza un `if` da nessuna parte.
- **`calendar`, `newsList`, `documentList`** leggono tabelle che esistono da M0 e **non aspettano**
  G5 né G6, che era il punto di metterli qui.
- **`staffList`** raggruppa per dipartimento e poi per FIR, ordina per livello della posizione e
  mostra nome, posizione e un link al profilo ufficiale. Niente altro: **non esiste un profilo
  membro pubblico** e non nascerà (piano §9.7). Il blocco dice in una riga che compare solo chi ha
  fatto almeno un accesso, invece di fingere completezza.

Accanto a loro:

- **`Core/Ivao/IvaoWhazzup.cs`**, la lettura dello stato della rete: endpoint pubblico (nessun
  token, così un'installazione senza credenziali applicative disegna comunque il blocco), cache di
  **60 s** — anche di un fallimento, o una rete giù diventa una chiamata per lettore — e **non lancia
  mai**. Sta in `Core/Ivao/`, il solo posto dove il nome IVAO può comparire (piano §4.2).
- **`IvaoAirspace`**, che è la risposta alla domanda «in area»: un controllore è dei nostri quando la
  **stazione** del suo nominativo (quello che sta prima del primo `_`) è un centro o un aeroporto
  dello snapshot; un pilota quando il piano di volo parte o arriva da un aeroporto dello snapshot.
  È una **regola sopra i dati di riferimento**, non una lista nel codice: una divisione che forka ha
  la propria risposta senza configurare niente. `IFirDirectory` ha imparato a restituire l'aerospazio
  intero con la stessa cache che aveva già per i FIR.
- **`BlockProps`**, i lettori di props che `LinkListProvider` si teneva privati, adesso condivisi da
  tutti e sette (`CLAUDE.md` §2).
- **`DataBlockScope.WithinPage`**, il soffitto di visibilità alla pubblicazione, **un metodo invece
  di uno per tabella**: il predicato è costruito con `Expression.Property` come fa già
  `VisibilityQueryFilter`, perché una lambda su una proprietà d'interfaccia è una lambda che il
  provider del database deve indovinare.

### Tre deviazioni dalla lettera del design, tutte scritte

1. **Le liste di valori nudi non esistono, nemmeno qui.** `metrics[]`, `figures[]` e `kinds[]` sono
   liste di **oggetti** (`{ metric }`, `{ figure }`, `{ kind }`), esattamente come `table.rows` e
   `gallery.images` in G3: il generatore disegna liste di oggetti, e inventare un tipo di campo per
   tre schemi sarebbe stata la sesta estensione per una forma che nessun altro chiede.
2. **`networkStats.showFirs` si chiama `showPositions`**, e la risposta porta `positions` e non
   `firs`. Motivo: la stazione di un nominativo è tanto spesso un **aeroporto** quanto un FIR
   (`LIRF_TWR`), e chiamarla FIR sarebbe stato un nome che mente. Le posizioni sono un elenco piatto
   ordinato per nominativo, non un raggruppamento.
3. **`calendar` non ha la props `view`.** Il componente di G4 è **solo la vista agenda** — lo dice il
   piano — e un select con una sola voce è un comando che non fa niente. Quando G6 fa nascere
   `CalendarView`, `view` si aggiunge con `.default('agenda')`: è additivo, e i corpi già pubblicati
   non se ne accorgono.

⚠️ Le metriche e le figure sono scritte come **parole composte** (`publishedNews`, non `news`) per
la regola di design §1.5: ogni stringa dentro `props` finisce nel testo della pagina per la ricerca,
e una metrica chiamata «news» sarebbe una pagina che risponde a chi cerca news.

### Due cose decise scrivendo, che vale la pena sapere

- **L'URL del profilo IVAO sta in un file di lingua**, `blocks.staffList.profileUrl`, non nel codice.
  È il precedente del footer (`locales/*/common.json` nomina già `ivao.aero` per termini, privacy e
  regole), ed è l'unico modo per cui `Core/Content` e `web/src/blocks/` non nominano IVAO: la domanda
  «questo nomina IVAO?» ha una risposta anche quando il dato *è* un indirizzo di IVAO.
- **`departments.<CODE>` è nato in `common.json`**: il blocco `staffList` è la prima schermata
  pubblica che deve dire «Eventi» invece di «ED». Sono nove chiavi in due lingue, non codice.

### I test

199 Vitest (erano 176), 259 unit C#, **115 di integrazione** (erano 109), 17 smoke Playwright, 3 del
giro pieno. Rieseguiti tutti il 6 set 2026 contro la MariaDB vera. I criteri di accettazione della
fase stanno in `tests/IvaoHub.IntegrationTests/DataBlockEndToEndTests.cs` e sono **tutti e sei
verificati rompendoli** (§A.10 del piano di implementazione):

| Test | Rotto così | Esito |
|---|---|---|
| `EveryDataBlockTypeHasAProvider` | tolta una registrazione dal container | rosso |
| `NetworkStatsIsNeverFrozenOnPublish` | tolto `AlwaysLive: true` dal descrittore | rosso |
| `PublishFreezesNewsListButNotNetworkStats` | idem | rosso |
| `DataBlockRespectsVisibility` | `IgnoreQueryFilters()` sul provider dei contenuti | rosso |
| `StatsMetricsAreAClosedSet` | tolto il filtro sull'insieme chiuso | rosso |
| `NetworkStatsCountsOnlyWhatTheSnapshotCallsOurs` | `Covers` che risponde sempre sì | rosso |

Più, lato browser: `web/e2e/blocks.spec.ts` **misura** che tre numeri di `stats` stanno sulla stessa
riga in tre punti diversi a 1280 px e vanno a capo a 375 px (verificato togliendo la terza colonna:
fallisce), e `blocks.test.tsx` monta ognuno dei sette blocchi Data con il proprio `exampleData` e
pretende che disegni qualcosa — un componente che legge la risposta sotto la chiave sbagliata cade
nello stato «in arrivo» e passerebbe uno smoke.

### Che cosa la fase non ha fatto, ed è giusto così

- **Nessuna schermata di news, documenti o calendario**: sono G5 e G6. I blocchi leggono le tabelle,
  che è tutto quello che serviva per non aspettarle.
- **Nessun `CalendarView`**: nasce in G6, quando due schermate lo montano, che è il criterio
  dell'elenco chiuso. Il componente agenda di G4 sparisce lì.
- **Nessuna striscia `LiveStatusStrip`**: è G9, che aggiunge la striscia e non il dato.
- **`stats` non ha una metrica di eventi o di tour**: le porteranno i moduli, con i loro blocchi.

### Debiti nuovi che G4 lascia

1. **Le figure di `networkStats` in `/staff/admin/ui-kit` sono un `exampleData`**, quindi la galleria
   non prova mai la chiamata vera. Il giro contro la rete vera lo fa solo il test di integrazione con
   le fixture; la prima volta che qualcuno guarderà il blocco contro l'API vera è G9.
2. **Il fuso della divisione nel blocco `calendar` arriva da `/api/me`** con `useQuery(bootstrapQuery)`.
   È una lettura dalla cache (la shell l'ha già caricata), ma è la prima volta che un blocco legge il
   bootstrap: se in G6 `CalendarView` fa lo stesso, la lettura va fatta una volta sola e passata.
3. **`staffList` ordina i cognomi con `CurrentCultureIgnoreCase`**, cioè con la cultura del processo.
   Su una divisione con un alfabeto diverso l'ordine sarà quello del server e non quello del lettore;
   nessuno lo noterà finché non succede, ed è scritto qui perché quando succederà si sappia dov'è.

---
## 19. G5 di M1: due `kind`, non due tabelle (6 settembre 2026)

La fase che §9.3 del piano aveva messo lì apposta per essere smentita, e non lo è stata. **News e
documenti non hanno una tabella, un editor, un renderer, una pubblicazione né una proiezione di
loro**: sono due valori di `ContentEntry.Kind`, e quello che è servito per farli esistere è
configurazione più cinque colonne che c'erano già.

### Il conto, prima di tutto

| | |
|---|---|
| Entità nuove con un corpo a blocchi | **zero** (`NoSecondContentEntity` lo tiene fermo) |
| Editor nuovi | **zero** — `ContentEditor` prende `kind` e le categorie, lo schema fa il resto |
| Renderer nuovi | **zero** — il pubblico legge con lo stesso `ContentRenderer` |
| Colonne nuove su `cms_contents` | **zero** — le cinque di news e documenti ci sono da M0 |
| Tabelle nuove | **una**, `cms_categories`, già contata fra le sei di design §10.2 |
| Endpoint scritti a mano | **zero** (M1 resta a uno, l'upload) |
| Componenti custom | **zero** (M1 resta a uno, `MediaPicker`) |
| Meccanismi nuovi | **zero**; due estensioni generiche, sotto |

### Che cosa c'è adesso

- **`/staff/{dept}/news`, `/staff/{dept}/documents` e `/staff/{dept}/content`** sono **una schermata
  montata tre volte**: `ContentListScreen` più `ContentFormScreen`, guidate da
  `features/content/kinds.ts`, che è un oggetto di configurazione per `kind` — un `kind` fisso, un
  elenco di colonne, e il namespace da cui la schermata prende le proprie parole. ⚠️ Le **etichette
  dei campi** restano tutte in `content`: «Titolo» e «Indirizzo» vogliono dire la stessa cosa
  qualunque riga si stia modificando, e tre copie sarebbero tre posti da tenere allineati.
- **Il `kind` non è più un campo del form.** Lo fissa la lista da cui si è entrati, esattamente come
  il dipartimento. Un select avrebbe voluto dire una pagina che diventa documento con i campi di una
  pagina ancora a schermo.
- **`cms_categories`**: chiave stabile, etichetta tradotta, ordine, `IsActive`, per dipartimento e
  per `kind`. `MapCrud` come tutto il resto, back-office in `/staff/{dept}/categories`, **seed
  vuoto**. ⚠️ **Nessuna FK** verso `cms_contents`: una categoria cancellata lascia la riga con la sua
  chiave, ed è la regola dei moduli applicata a un vocabolario che può cambiare sotto righe già
  pubblicate.
- **Il pubblico**: `/news`, `/news/{slug}`, `/documents`, `/documents/{slug}`. ⚠️ **`/documents/{dept}`
  non esiste**: un segmento non può essere un dipartimento e una slug insieme, e i documenti di un
  dipartimento sono `?department=ED`, lo stesso filtro che `/news` ha già. La prima versione decideva
  sbirciando se il segmento nominasse un dipartimento, il che prenotava nove slug e nascondeva
  qualunque documento chiamato `ed`; scartata anche la via di mezzo `/documents/dept/{codice}`, che
  toglieva otto slug su nove ma lasciava a una delle due schermate un secondo modo di dire ciò che
  l'altra dice con un search param (deciso da Carmine, design changelog 1.6).
  ⚠️ **Le liste pubbliche sono i blocchi Data di G4**, montati con `BlockView`: `newsList` e
  `documentList` sanno già chiedere, sanno già che cosa un dipartimento può mostrare e sanno già
  disegnare una card. Un secondo lettore delle stesse righe sarebbe stato un secondo posto dove le
  due versioni divergono — e avrebbe voluto un endpoint suo, che M1 ha un budget di uno e l'ha già
  speso sull'upload.
- **Le categorie arrivano al pubblico dentro la risposta del provider**, `categories: [{key, label}]`.
  Chi può leggere la lista può leggere i nomi dei suoi scaffali; così il filtro di `/news` e il
  raggruppamento di `documentList` mostrano la parola invece della chiave, e una categoria cancellata
  si vede come la chiave nuda — che è alla lettera ciò che il design chiedeva.

### La lettura condivisa dei template, e la forma che ha preso

Il primo task, e l'unico che tocca la spina dorsale. Un template appartiene a un dipartimento e lo
**legge** tutto lo staff (design M1 §9.4).

**Una sola fonte**, `ContentEntry.SharedForReading`, che è una `Expression`. Il motore CRUD la mette
in `OR` con il filtro di dipartimento della lista; l'unico authorization handler chiede alla riga
(`ISharedForReading`), e la riga risponde con **quella stessa espressione compilata**. Non due
scritture della stessa regola: una, letta in due lingue.

La scrittura non si è mossa di un millimetro: la regola dell'handler vale **solo quando il permesso
è quello di lettura**, cioè quando è il `.View` della sua area — e a dirlo è
`PermissionCatalog.ViewOf`, che è già il posto che sa che cosa vuol dire «il View di un'area» (ci
sta anche «Edit implica View»).

### Due estensioni generiche, e perché non erano aggiramenti

1. **`CrudOptions.Name`.** Due risorse nella stessa area di permessi collidevano sul nome
   dell'operazione: `/api/categories` e `/api/content` rispondevano entrambe a `ContentList`, e il
   generatore del client teneva l'ultima letta — una risorsa che sparisce dal client **in silenzio**,
   non un errore. Il nome nel contratto e l'area dei permessi sono due cose diverse che finora
   coincidevano; adesso una risorsa può dire come si chiama.
2. **`.meta({ choices })` con etichette a runtime.** `{ value, label }` accanto ai valori nudi che
   già accettava, più la voce «nessuna scelta» che un `z.enum` opzionale aveva e un `text` con
   `choices` no. La categoria di una news è una **chiave stabile** mostrata con la **parola** che un
   coordinatore ha scritto in un'altra tabella: né un `z.enum` (l'insieme non è noto a compile time)
   né una chiave i18n (l'etichetta è un dato) potevano portarla. Non è un sesto tipo di campo, ed è
   scritta in `docs/UI-GUIDELINES.md` per chi forka.

E **due** righe in più al vocabolario delle colonne: **`col.media`**, una miniatura invece del numero
con cui una copertina è salvata, e **`col.file`**, un link per un allegato di cui la riga non conosce
il tipo — è così che la lista dei documenti mostra il file senza dover sapere se dietro c'è un PDF o
un'immagine, e una riga senza file resta vuota, che è uno stato vero. Ognuna è un `case` in
`DataList` e una riga in `columns.ts`, che è ciò che quel file dice di fare quando serve una cella
nuova.

### I test, e le due volte che non erano test

Sette di accettazione (`NewsDocumentsAndCategoriesTests`), quattro sull'handler
(`SharedForReadingTests`), uno di architettura (`NoSecondContentEntity`), nove in un browser — cinque
su `/news` e `/documents` (`public-lists.spec.ts`), di cui due sono misure, e quattro sul
back-office. Al 6 set 2026 la suite è **264 unit .NET, 122 di integrazione, 199 Vitest, 26 smoke
Playwright e 3 del giro contro l'API vera**. Tutti i test nuovi sono stati verificati rompendo la
correzione — e **due volte la verifica ha trovato un test che non lo era**:

1. **Un end-to-end respinto due volte non prova chi lo ha respinto.**
   `TemplatesAreWritableOnlyByTheirDepartment` restava verde con la regola «solo in lettura»
   cancellata, perché la scrittura di un template altrui è rifiutata **sia** dall'handler **sia**
   dall'interceptor. La rete vera è un test di unità sull'handler da solo; l'end-to-end resta perché
   la proprietà vale la pena di essere provata sul giro intero.
2. **Un test di accoppiamento con righe scelte a mano prova le righe, non l'accoppiamento.** La
   prima versione di `TheSqlAndTheInMemoryHalvesAgree` aveva quattro righe, tutte alla visibilità di
   default, e restava verde mentre una seconda metà scritta a mano dissentiva su **ogni template
   vero** — che è `Visibility.Staff`. Adesso è il prodotto cartesiano delle proprietà che l'una o
   l'altra metà potrebbe guardare.

### Due cose viste facendo la fase

- ⚠️ **Una `Label` puntava a nulla.** Il filtro pubblico aveva `htmlFor` senza un `id` sul `Select`.
  Il `Select` di Atmosphere **inoltra `id` al trigger** — misurato nel bundle, non assunto: è il
  **quinto** contratto di quella libreria che andava guardato, dopo `DarkModeToggle`, `Select` (le
  rest props sdoppiate), `SidebarContainer` e `Tabs`. Senza, il controllo non ha nome per chi legge
  con uno screen reader, e il test non riusciva a trovarlo: è così che si è visto.
- ⚠️ **I VID dei test di integrazione sono un intervallo per classe, e la collisione è muta.**
  Questa classe aveva preso 630001-630003, che `SearchEndpointTests` già usa, e dare una posizione
  del dipartimento Web a 630003 ha trasformato il *coordinatore Flight Ops* di quella suite in uno
  che raggiunge ogni dipartimento: una riga in più in un conteggio, tre classi più in là, e niente a
  che vedere con il codice sotto test. Il database è **uno solo per l'intera collection**: prima di
  scegliere dei VID si guarda `grep -n "const int.*Vid" tests/IvaoHub.IntegrationTests/*.cs`. Questa
  classe sta ora su 650xxx.

### Che cosa la fase non ha fatto, ed è giusto così

- **La copia di un template in un altro dipartimento**: il design la esclude esplicitamente finché
  qualcuno non vuole davvero divergere (§9.4). È la stessa copia profonda che esiste già.
- **Le voci di menu verso `/news` e `/documents`**: il menu è editoriale e nasce in G8. Le rotte
  esistono e si aprono per indirizzo.
- **La paginazione delle liste pubbliche**: un blocco Data risponde con al massimo cinquanta righe
  (`DataBlockScope.MaxItems`), che è il tetto che vale anche dentro una pagina. Quando la divisione
  avrà più di cinquanta news pubblicate lo si guarderà con il dato davanti, non prima.

### Debiti nuovi che G5 lascia

1. **Il vocabolario viaggia con ogni lista.** `newsList` e `documentList` fanno una query in più per
   le categorie del proprio `kind`, anche quando il blocco sta dentro una pagina e nessuno userà le
   etichette. Sono poche righe indicizzate; se un giorno pesasse, la risposta è una props e non una
   seconda strada.

⚠️ Il debito che stava qui — «un documento con slug uguale a un codice di dipartimento non è
raggiungibile» — **non esiste più**: Carmine ha deciso lo stesso giorno di togliere
`/documents/{dept}` come indirizzo, e adesso quel segmento è una slug e nient'altro. C'è un test in
un browser che apre `/documents/ed` e pretende di vedere un documento.

---

## 20. G6 di M1: il calendario guadagna la sua UI (6 settembre 2026)

Il modello c'era tutto da M0 e non è stato toccato: `cms_calendar_entries`, `CalendarEntry` con
`IOwnedByDepartment`, `IVisible`, `IAuditable` e `[PermissionArea("Calendar")]`, i permessi già in
catalogo. Mancava la UI, e mancava una cosa sola di sostanza — che **una voce proiettata da un modulo
non si modifica**.

### Il conto

| | |
|---|---|
| Tabelle nuove | **zero**; nessuna migrazione |
| Permessi nuovi | **zero**; `Calendar.View` e `Calendar.Edit` erano già in catalogo da M0 |
| Endpoint scritti a mano | **zero** (M1 resta a uno, l'upload) |
| Componenti custom | **uno**, `CalendarView` — il secondo dei quattro previsti, dopo `MediaPicker` |
| Meccanismi nuovi | **zero**; due estensioni generiche, sotto |

### Che cosa c'è adesso

- **`/staff/{dept}/calendar`**: `MapCrud` come ogni altra risorsa, con la ricetta a tre route.
- ⚠️ **Una voce con `SourceModule != "core"` è una proiezione e nessuno la scrive.** Non è un
  permesso e non c'è permesso che la sblocchi: la riga rispecchia qualcosa che appartiene a un
  modulo, e una modifica tornerebbe indietro al primo salvataggio di quella cosa. Il motore la
  rifiuta **anche a un superadmin**, ed è proprio la differenza fra questa regola e una policy.
- **`/calendar` pubblico**: mese, settimana e agenda, filtri per vista, dipartimento e tipo, tutto
  nell'indirizzo così che quello che uno sta guardando si possa mandare a qualcun altro.
- **`CalendarView`** è il componente custom, e si guadagna l'elenco chiuso con il criterio scritto
  lì: **due schermate lo montano**, `/calendar` e il blocco `calendar` dentro una pagina. Il
  componente provvisorio che G4 aveva scritto apposta per sparire è sparito.
- **Il blocco `calendar` guadagna `view`**, additivo e con `.default('agenda')`, esattamente come il
  design §1.2 aveva previsto: in G4 la vista era una sola e un select con una voce è un comando che
  non fa niente.
- Ogni ora è **in UTC e nel fuso della divisione**, mai una al posto dell'altra, e il fuso arriva da
  `/api/me` e mai da una costante (piano §9.5).

### Due estensioni generiche, e perché non erano aggiramenti

1. **`CrudOptions.ReadOnlyRows`** — un predicato che dice quali righe di una risorsa nessuno scrive.
   ⚠️ Il piano diceva di impedire la scrittura con `ExtraWritePolicy`, e **non si può**: quello
   restituisce il *nome di un permesso*, e non esiste un permesso che voglia dire «nessuno», perché
   un superadmin li ha tutti. Il punto che il piano stava facendo — «non un handler nuovo» — è
   rispettato in pieno: la regola sta dentro il motore, dove sta già quella del dipartimento.
   È il gemello di `SharedForReading` di G5: una dice quali righe tutti **leggono**, l'altra quali
   righe nessuno **scrive**.
2. **Una finestra esplicita per il provider del calendario**, `from` e `to` accanto a `range`.
   Una griglia che mostra settembre mostra settembre, non «i prossimi trentun giorni». ⚠️ Le due
   props **non stanno nello schema zod del blocco**, ed è deliberato: lo schema è ciò che un
   redattore *salva*, e un corpo che inchiodasse una pagina a un mese sarebbe scaduto il giorno dopo
   la pubblicazione. Quello è ciò che si **chiede**, e a chiederlo è una schermata.

### Una cosa che il modello ha detto solo quando gliel'hanno chiesta

⚠️ **`(source_module, source_id)` è unico**, e nessuno aveva mai creato una voce scritta dallo staff:
la prima passa, la seconda va a sbattere sull'indice perché sono entrambe `("core", "")`. La risposta
è un identificativo opaco generato alla creazione — `staff:{guid}` — come il nome su disco di un
file della libreria: nessuno lo legge tranne l'indice. Nessuna migrazione, nessun indice toccato.
C'è un test che crea **due** voci nello stesso dipartimento, e senza la correzione la seconda dà 500.

### Che cosa la fase non ha fatto, ed è giusto così

- **`RowVersion` sul calendario**: la tabella non ha un token di concorrenza e il modello di M0 non
  si tocca in questa fase. Due membri che modificano la stessa voce insieme finiscono con il secondo
  salvataggio che vince. È scritto nello schema del form e nel DTO invece di essere lasciato
  scoprire; se un giorno serve, è una colonna additiva e una decisione.
- **Le notifiche del calendario e il feed iCal**: restano dove il piano li ha messi, M6 (§15.9).
- **Le voci `department` sul pubblico**: non compaiono, e a tenerle fuori è il query filter, non una
  riga in questa fase.

### I test

Quattro di accettazione (`CalendarEndToEndTests`), sette Vitest su `CalendarView` e sulle due
funzioni che decidono i giorni e la finestra, tre in un browser con una misura sulla griglia, due
sulla schermata dello staff. Al 6 set 2026 la suite è **264 unit .NET, 126 di integrazione, 206
Vitest, 31 smoke Playwright e 3 del giro contro l'API vera**.

Tutti verificati rompendo la correzione, e **una rottura ha trovato un difetto vero**: la finestra
che la schermata chiedeva era calcolata dal giorno di ancoraggio invece che dai quadrati che la
griglia disegna, quindi una griglia del mese aperta il 28 chiedeva l'ultima settimana e disegnava
vuote le prime tre. Adesso **una sola funzione** decide i quadrati e la finestra (`calendarDays` e
`calendarWindow`), e il test le confronta su tre giorni diversi del mese.

⚠️ La fixture del fuso è **Asia/Tokyo** nei Vitest e **Europe/Rome** negli e2e, mai UTC: con
`timezone: "UTC"` le due righe di ogni data coincidono e una schermata che mostra UTC due volte
passa inosservata. È il terzo dei tre falsi allarmi di §13, e questa è la rete che lo prenderebbe.

---

## 21. G7 di M1: i contatti, e l'unica cosa che manda mail (6 settembre 2026)

La fase ha costruito quello che il design §5 chiedeva, e ha trovato **due cose che nessun documento
poteva sapere**. Tutte e due sono note di decisione chiuse da Carmine prima di scrivere codice, e
tutte e due riguardano la spina dorsale: `decisions/2026-09-06-indirizzo-di-un-destinatario.md` e
`decisions/2026-09-06-una-riga-scritta-da-fuori.md`.

### Il conto

| | |
|---|---|
| Tabelle nuove | **tre**: `cms_contact_messages`, `hub_notifications`, `hub_notification_preferences`; una migrazione, additiva, più la colonna `hub_users.email` |
| Permessi nuovi | **due**: `Contacts.View`, `Contacts.Edit`; nessun handler |
| Endpoint scritti a mano | **tre** — M1 passa da uno a quattro, ed è il primo scostamento dalla previsione di design §12 (sotto il perché) |
| Componenti custom | **uno**, `ContactForm` — il terzo dei quattro previsti, dopo `MediaPicker` e `CalendarView` |
| Meccanismi nuovi | **uno**, `ISubmittedByMembers`, deciso con una nota |
| Dipendenze nuove | **una**, MailKit 4.17.0 — già nel piano §3 dal primo giorno, mai pinnata prima |

⚠️ **I tre endpoint a mano, uno per uno**, perché §E dice che il secondo è «un evento da riportare»:

1. **`POST /api/contacts`** — la stessa forma che G1 ha scelto per l'upload (`MapCreate = false` più
   un `POST` sul gruppo, mai un secondo indirizzo per creare la stessa cosa). Nessuna delle tre cose
   che fa è una create del motore CRUD: la policy è `SignedIn` e non il permesso di scrittura
   dell'area, il mittente è la sessione, e dopo il salvataggio parte un intento.
2. **`GET /api/me/notifications`** e 3. **`PUT /api/me/notifications`** — sono la famiglia di
   `/api/me/locale`, non risorse del back-office: un'impostazione di chi la chiede, senza
   dipartimento a cui applicarla e senza lista da paginare. Il motore in modalità globale avrebbe
   una policy sola, cioè chiunque sui dati di chiunque.

Chi tirerà le somme in G12 confronti questa riga con la previsione (6 tabelle / 3 aree di permessi /
5 estensioni al generatore / 4 componenti custom / **1** endpoint a mano): tabelle e componenti sono
in linea, gli endpoint a mano no, e il motivo è che M1 non aveva previsto le **impostazioni di un
membro** come categoria — ne esisteva già una, la lingua, scritta in M0.

### Che cosa c'è adesso

- **`cms_contact_messages`**, `OwnerDepartment` = il dipartimento destinatario, così la coda, il
  filtro di dipartimento e il controllo riga per riga escono tutti da ciò che esiste.
  ⚠️ **Niente `FromVid`, niente `HandledBy`**: il mittente è `CreatedBy` e chi ha mosso lo stato è
  `UpdatedBy`, che li scrive l'interceptor. Il design li elencava; sono l'audit scritto a mano.
- ⚠️ **`ISubmittedByMembers`**, il terzo della famiglia dopo `ISharedForReading` (allarga la lettura)
  e `ReadOnlyRows` (restringe la scrittura): allarga **la sola creazione**, e solo per i tipi che la
  dichiarano. Serviva perché `EnsureWriteIsAllowed` chiede `<Area>.Edit` sul dipartimento della riga
  a chiunque sia autenticato — cioè rifiuta esattamente il mittente di un messaggio, che per
  definizione non fa parte del dipartimento a cui scrive. Togliere quelle tre righe fa fallire
  **nove** test su undici: è stato misurato.
- ⚠️ **Il payload del back-office porta solo lo stato.** «Dettaglio in sola lettura» non è una
  schermata gentile, è un tipo con un campo: non esiste permesso — nemmeno un superadmin — che possa
  riscrivere il messaggio di qualcun altro, perché non c'è niente da applicare. Il test manda
  `subject` e `body` nel JSON e verifica che la riga non cambi.
- **La coda**: `INotificationService.QueueAsync(NotificationIntent)`, una riga di `hub_notifications`
  per destinatario (un retry è per indirizzo), e un job Quartz al minuto che la svuota con tre
  tentativi e poi si arrende. Non è un bus di eventi: nessuno si iscrive, e l'unica cosa che legge
  quella tabella è il job.
- ⚠️ **Un destinatario è una persona o una casella.** `Member(vid)` risolve indirizzo, lingua e
  preferenza quando l'intento entra in coda; `Mailbox(address)` è un indirizzo che non appartiene a
  nessuno — `division.json` → `departmentMailboxes`, facoltativa — e legge nella lingua della
  divisione, perché una casella non ne ha una.
- ⚠️ **`hub_users.email` esiste, e prima non esisteva apposta.** `IvaoUserProfileReader` scartava
  `email` con un commento che lo diceva; lo scope era già chiesto al login. Adesso si legge, si tiene
  per la coda **e per nient'altro**, e a dirlo è un test di architettura, `NoDtoCarriesAnEmailAddress`,
  che guarda ogni DTO e ogni `Bootstrap*`. La staff directory di G9 nasce già dentro quella rete.
- **I template sono file di lingua**: `locales/{it,en}/mail.json`, namespace `mail`, risolto da
  `LocaleCatalog` nella lingua **del destinatario** — quella salvata sulla riga della coda, decisa
  quando l'intento è entrato, non quando la mail parte.
- **SMTP sta in un file solo**, `MailSender.cs`, e `NoSmtpOutsideTheNotificationService` lo fissa
  cercando `MailKit`, `MimeKit` e `SmtpClient` su tutto `src/`.
- **Senza server di posta non si rompe niente**: la coda si riempie, il job scrive `skipped` in
  `hub_jobs_log`, e le righe partono al primo giro dopo che qualcuno configura un server.
- **Le schermate**: `/contact` sotto `_member` (il form è per chi ha fatto l'accesso: niente captcha,
  niente mittente da verificare), `/staff/{dept}/contacts` con la lista generata e il dettaglio, una
  voce di sidebar, e **un interruttore** su `/me` — uno, perché i tipi di notifica sono uno.

### Due nomi che il codice ha corretto ai documenti

1. **`Contacts.Manage` → `Contacts.Edit`.** Con `.Manage` la riga non sarebbe scrivibile da nessuno:
   la guardia dell'interceptor chiede `<Area>.Edit`, `MapCrud` deriva lo stesso nome, e
   `CorePermissions` dichiara la regola per esteso. Design M1 §10.1 è corretto in v1.8.
2. **`OutgoingMail.Text` e non `Body`.** `NoSecondContentEntity` cerca entità con un `Body` di tipo
   stringa, perché è così che si vedrebbe una seconda entità con un documento a blocchi. La prosa di
   una mail non è un documento: il record si chiama `Text`, e la famiglia `Contact*` è nominata nel
   test come l'unica eccezione, così resta una decisione e non una coincidenza di ortografia.

### I test, e due rotture che hanno insegnato qualcosa

Undici di accettazione (`ContactsAndNotificationsTests`), due unit sui template (`mail.json` esiste
in ogni lingua; un segnaposto che i dati non hanno resta **visibile**), uno di architettura per
l'SMTP, uno per gli indirizzi nei DTO, e `ForkabilityXxDivision` esteso alle mail. Al 6 set 2026 la
suite è **269 unit .NET, 138 di integrazione, 206 Vitest**.

Ogni correzione è stata rotta apposta per guardare il test fallire, e due rotture hanno insegnato
qualcosa:

- ⚠️ **Una rottura che non compila non è una rottura.** `if (false)` ha dato `CS0162` (qui gli avvisi
  sono errori), la build è fallita e i test sono girati sui binari di prima — **tutti verdi**. Se
  quella riga fosse stata l'unica prova, il meccanismo sarebbe stato dichiarato coperto senza
  esserlo. Rompere significa cambiare il *comportamento*, non spegnere il codice.
- ⚠️ **La prima versione di `TheMailsOfAForkNameNobodyElsesDivision` non provava niente in più.**
  Renderizzava i template con dati inventati, cioè ricontrollava il file che il test accanto già
  legge. Adesso un membro di XX **scrive davvero** a un dipartimento di XX e la coda viene svuotata:
  mettere `it.ivao.aero` a mano nell'URL della mail fa fallire quel test **e nessun altro**.

### La prova a mano che il piano chiedeva

Fatta, e non è un dettaglio: è l'unico pezzo che i test non toccano, perché `SmtpMailSender` parla
davvero con un server. Il banco e2e pubblicato, avviato con `Smtp__Host=localhost Smtp__Port=1025`,
un messaggio dal form, e **la mail è arrivata in Mailpit in inglese** mentre la divisione di quel
banco ha l'italiano come default — cioè nella lingua del destinatario, che è esattamente il criterio.
L'unico ritocco necessario è stato dare un indirizzo all'utente del banco: il login e2e non ne
inventa uno, apposta.

---

## 22. G8 di M1: il sito pubblico esiste, e non lo disegna il codice (7 settembre 2026)

La fase che risponde alla domanda di M1. Il menu è una tabella, le cinque pagine di sistema sono
righe seminate da template, ogni dipartimento apre il proprio spazio su una dashboard a blocchi, e
un grant fa finalmente raggiungere il dipartimento su cui è dato.

### Il conto

| | |
|---|---|
| Tabelle nuove | **una**: `cms_menu_items`; una migrazione, additiva, più un valore in fondo a `ContentKind` |
| Permessi nuovi | **due**: `Menu.View`, `Menu.Edit`; nessun handler |
| Endpoint scritti a mano | **due**: `sitemap.xml` e `robots.txt` — M1 passa da quattro a sei |
| Componenti custom | **zero** dell'elenco chiuso. `PageMetadata` è un componente e non disegna niente: rende `<title>` e i `<meta>`, che React 19 solleva nel `head` |
| Meccanismi nuovi | **zero**. Un seeder che ne assorbe un altro, un contratto che guadagna due campi, una costante |
| Dipendenze nuove | **nessuna** |

⚠️ **I due endpoint a mano, e perché sono due e non zero**: `sitemap.xml` e `robots.txt` non sono
risorse del back office e non c'è motore che le possa produrre — sono due file che un crawler
chiede, uno dei quali è una query e l'altro cinque righe di testo. Chi tira le somme in G12 li conti
come tali: la previsione di design §12 diceva **uno** in tutta M1, e siamo a sei (tre di G7, due di
G8, uno di M0).

### Che cosa c'è adesso

- **`cms_menu_items`**, esposta da `MapCrud` e da nient'altro. ⚠️ **Il payload non porta il
  dipartimento**: ogni riga appartiene a chi possiede il sito, dichiarato una volta sull'entità, e
  questa è tutta l'autorizzazione della risorsa — il filtro di dipartimento della lista e l'unico
  authorization handler rispondono senza che ci sia una riga scritta per loro. Un coordinatore di un
  altro dipartimento tiene `Menu.Edit` sul proprio, dove non esiste nessuna riga di menu.
- ⚠️ **Chi possiede il sito è una costante sola**, `SiteOwnership.Department`: menu, template di
  sistema e pagine seminate. La SPA **non la ripete** — arriva in `/api/me` come
  `division.siteDepartment` — perché un `staff.wd.menu.tsx` sarebbe un codice di dipartimento
  scritto dentro un client che non ha diritto di conoscerne uno (CLAUDE.md §2 e §3).
- **`/api/me` compone editoriale ∪ moduli**, ordinato. `NavItem` porta `Key` **oppure** `Label`, mai
  una stringa che a volte è una chiave, più i propri figli; la navigazione guadagna lo scope
  `footer`. ⚠️ **La voce fissa `nav.home` non c'è più**: la home è una riga seminata, o il menu non
  sarebbe dati. Una voce editoriale che nomina l'indirizzo di un modulo **vince**, così `/atc` non
  compare due volte il giorno che qualcuno lo mette in menu a mano.
- **`ContentSeeder` ha assorbito `ContentTemplateSeeder`**: la stessa chiave in
  `hub_division_settings`, la stessa risoluzione dei `$t`, lo stesso envelope opaco, applicati a due
  cartelle. Un seed di pagina **nasce da un template** (è ciò che permette a G11 di dire che il
  template è cambiato), può portare un corpo proprio, e quando non lo porta è una **copia** di
  quello del template — riidentificata dalla stessa `TemplateCopy` che usa «nuovo da template».
- **Le pagine seminate sono pubblicate dal seeder.** Non è un dettaglio: il query filter ferma una
  bozza per il visitatore *e* per il dipartimento, quindi una dashboard non pubblicata non la
  vedrebbe nemmeno chi la possiede.
- **Nove dashboard**, `kind = Dashboard`, slug il codice del dipartimento, `Visibility.Department`,
  nate dal template `dashboard`. ⚠️ Il template **non** porta blocchi filtrati per dipartimento: è
  uno e le righe sono nove. La base e i tool li dà il template, il filtro lo mette il dipartimento
  nell'editor.
- ⚠️ **Un grant adesso porta il dipartimento**, non solo il permesso: `HubClaims.BuildIdentity`
  scrive un claim `dept` per ogni dipartimento nominato da un permesso la cui sorgente è un grant —
  e **non** per «qualunque permesso con un dipartimento», perché l'espansione di un deny fabbrica
  dipartimenti espliciti a partire da un permesso globale. Allarga la **visibilità**: chi riceve un
  grant qualunque su un dipartimento ne vede tutte le righe `Department`, dashboard compresa.
- **Le schermate**: `/staff/{dept}/menu` (il trio di route, guardato al dipartimento che possiede il
  sito), `/staff/{dept}` che disegna la dashboard pubblicata con il renderer di sempre,
  `/staff/{dept}/dashboard/{id}` per modificarla — una rotta sua e non `/content/{id}`, perché
  quella schermata porta `kind = Page` nel payload e salvare lì trasformerebbe la dashboard in una
  pagina. `/staff` apre sulla dashboard e non più sulla prima lista della sidebar.
- **Il pubblico**: la home disegna la riga `home` pubblicata, `/start`, `/pilots` e `/about` cadono
  già dalla rotta `$slug` che esiste, e `/atc` è la pagina di sistema più le card che il modulo
  registra sotto. `sitemap.xml` e `robots.txt` li serve il server, esclusi dal fallback della SPA;
  `<title>`, la description e gli `og:` li rende la pagina che li conosce.

### Tre difetti trovati facendo, e nessuno era nel codice di questa fase

1. ⚠️ **Nessun form del back office poteva creare una riga contro l'API vera.** Mandavano
   `rowVersion: ""`, che non è una data: il server rifiutava il payload prima di qualunque
   validatore, con un 400 che nessuno aveva mai visto. Vale per link, categorie, pagine e menu, e
   viene da M0. È sopravvissuto perché il giro di G0 crea **da template**, che è un altro endpoint,
   e gli smoke del back office **stubbano l'API**: G8 è la prima fase che ha spedito un form vuoto
   al banco. Un solo valore adesso, `shared/api/rowVersion.ts`. È la lezione di §11 in una forma
   nuova: quello che nessuno monta, nessuno prova.
2. **Un intervallo di VID già occupato.** 660001-660004 appartiene a `CalendarEndToEndTests`, il cui
   660002 è un **superadmin**: «un coordinatore di un altro dipartimento» era qualcuno che può
   tutto, e due rifiuti smettevano di essere rifiuti. In isolamento passava tutto; solo la suite
   intera lo mostrava.
3. **Un test che sporcava la tabella.** Quello che prova che una voce editoriale nasconde quella di
   un modulo lasciava la riga in tabella, e da lì in poi `/atc` non aveva più la voce del modulo per
   nessuna classe successiva. Una riga che un test scrive per cambiare una risposta è una riga che
   quel test si riprende.

### I test, e le rotture che li hanno verificati

Dodici di accettazione (`SiteMenuAndDashboardTests`), `ForkabilityXxDivision` esteso alle pagine
seminate e al menu, quattro nel banco e2e (`e2e/full/menu.spec.ts`) e tre smoke nuovi, uno dei quali
è una **misura**. Al 7 set 2026 la suite è **294 unit .NET, 150 di integrazione, 207 Vitest, 33
smoke, 7 sul banco**.

Ogni correzione è stata rotta apposta per guardare il test fallire: i dipartimenti dei grant tolti da
`BuildIdentity`, il proprietario di una riga di menu spostato, il seed applicato due volte, e la
composizione del menu in `/api/me` — quest'ultima con il banco ripubblicato, che è l'unico modo di
provare «senza ricompilare» dicendolo davvero.

⚠️ **E una misura che non misurava.** La prima versione dell'asserzione sulla colonna di lettura
della home diceva «larga fra 500 e 1100 pixel», ed è **passata con il layout rotto apposta**: una
sezione `default` è larga 992 dentro una cornice da 1152, una `full` è larga 1088, e la soglia le
accettava entrambe. Adesso confronta la colonna con la cornice che la contiene — 100 pixel di
margine per lato — ed è stata scritta **misurando i due stati**, non indovinandoli. È la stessa
lezione di §13 con il difetto spostato di un passo: non basta misurare, bisogna misurare qualcosa
che distingua.

### Che cosa la fase non ha fatto, ed è giusto così

- **Il Lorem non è contenuto vero.** Ricopiare `/about` e `/start` dal sito Blazor è G12, ed è lì
  apposta: è il collaudo dell'editor, non lavoro di riempimento.
- **Nessun prerender.** `<title>` e `og:` li rende il browser, quindi un crawler che non esegue
  JavaScript legge quelli di `index.html`. È la decisione del piano §16.11, e la metà che un
  crawler vede sempre è `sitemap.xml`, che la serve il server.
- **Le differenze rispetto al template** restano G11: il seed scrive `TemplateId`, che è il dato di
  cui quella fase ha bisogno, e nient'altro.

### Debiti nuovi che G8 lascia

- **Due `<h1>` su una pagina pubblica.** Il titolo della riga è reso `sr-only` per le pagine il cui
  corpo non ha un'intestazione, e una pagina che ce l'ha ne ha due. Non è rotto — è ridondante per
  chi legge con uno screen reader — e la correzione (il renderer che si accorge di un `heading` di
  livello 1 nel corpo) tocca un meccanismo di M0: si guarda nel giro visivo di G12.
- **Le opzioni tradotte di `visibility` sono scritte quattro volte** (`content`, `links`, `menu`, e
  la chiave `visibility` di primo livello). È la convenzione che le tre schermate precedenti hanno
  già seguito, e cambiarla è un lavoro suo: si dichiara qui perché la quarta copia l'ha aggiunta
  questa fase.
- **Il `path` di una voce di menu non è validato contro le rotte che esistono.** Un refuso porta a
  una pagina non trovata, che è esattamente ciò che succede scrivendo un indirizzo sbagliato in una
  pagina; farlo verificare vorrebbe dire insegnare al server l'albero delle rotte della SPA.

---

## 23. G9 di M1: la striscia, e una directory che c'era già (7 settembre 2026)

La fase più corta di M1, e non perché il perimetro fosse piccolo: **tre task su quattro erano già
fatti da altre fasi**, e accorgersene è stata metà del lavoro.

### Il conto

| | |
|---|---|
| Tabelle nuove | **zero** |
| Permessi nuovi | **zero** |
| Endpoint scritti a mano | **zero** — la striscia interroga il blocco `networkStats` di G4 |
| Componenti custom | **uno**, `LiveStatusStrip` — il terzo dei quattro previsti |
| Meccanismi nuovi | **zero**. Uno slot `banner` in `Shell`, che è un prop |
| Dipendenze nuove | **nessuna** |

### Che cosa c'era già, e chi l'aveva costruito

Vale la pena scriverlo perché è il caso migliore che questo progetto abbia prodotto finora: **una
fase che apre e trova il suo lavoro quasi fatto da meccanismi generici messi lì prima.**

- Il provider `staffList` è di **G4**: raggruppa per dipartimento e poi per FIR, ordina per anzianità
  e poi per cognome, espone `vid`, nome, posizione e livello — e nient'altro.
- La sezione di `/about` che lo monta l'ha seminata **G8**, insieme alla pagina.
- La riga onesta su chi non compare c'era già nel blocco, in `blocks.staffList.rosterNote`.

Quindi G9 ha aggiunto **una** cosa e ha scritto i **test** delle tre promesse. È esattamente ciò che
§A.5 del piano intende dicendo che i criteri di accettazione sono test: valgono anche — soprattutto —
quando il codice li precede, perché è allora che nessuno li ha ancora verificati.

### La striscia

- **Nessun endpoint suo**: `/api/blocks/data/networkStats` è anonimo, sempre vivo ed è già la
  risposta a quella domanda. Un indirizzo in più sarebbe stato un secondo modo di chiedere una cosa.
- **Polling al minuto**, lo stesso minuto che il server tiene in cache: un lettore che arriva sul
  minuto non costa niente. Non un socket — il proxy davanti non è il posto per una connessione per
  lettore (piano §16, §14).
- ⚠️ **Quando la rete non risponde non disegna niente.** `updatedAt` nullo vuol dire «non ho potuto
  chiedere», che non è «non c'è nessuno»: quattro zeri in cima a ogni pagina pubblica sarebbero il
  sito che risponde a una domanda che non ha fatto.
- ⚠️ **Sta nello slot `banner` di `Shell`**, fra header e contenuto. Dentro la colonna di lettura è
  larga **1120 px in una finestra da 1280** — misurato — e non è una banda. Lo slot è un prop, non un
  meccanismo: la cornice decide *dove*, il layout decide *che cosa*, e il back office non ne chiede.

### Due cose trovate facendo

1. ⚠️ **La garanzia sul roster è più forte di come il design la descriveva.** «Chi non ha mai fatto
   login non compare» non è il provider che lo esclude: `hub_user_staff_positions.vid` è una **chiave
   esterna** verso `hub_users`, quindi la posizione di chi non ha mai aperto l'hub non è scrivibile.
   La directory non può mostrarlo perché non può esistere. Il test l'ha scoperto **provando a
   costruire il caso contrario** e prendendosi un `DbUpdateException`, e adesso asserisce il rifiuto:
   è una regola dello schema, non il risultato di una query.
2. **Una rottura che non compila non è una rottura**, di nuovo (§21). Il primo tentativo di rompere
   il provider ha aggiunto un `return` anticipato: `CS0162`, codice irraggiungibile, che qui è un
   errore. Rompere vuol dire cambiare il **comportamento** — la seconda versione ha filtrato via le
   posizioni riconosciute, ed è quella che ha fatto diventare rosso il test del banco.

### I test

Sei unit (`LiveStatusTests`: quattro modi di essere giù, la cache del fallimento, la lettura senza
token), tre di integrazione (`StaffDirectoryTests`), due Vitest sulla striscia, uno rinominato al
criterio che già soddisfaceva (`StaffDirectorySaysWhoIsMissing`), tre smoke di cui **uno è una
misura**, e uno sul banco che legge `/about` da visitatore anonimo — dove le tre metà costruite da
tre fasi diverse si incontrano per la prima volta.

Al 7 set 2026 la suite è **300 unit .NET, 153 di integrazione, 209 Vitest, 36 smoke, 8 sul banco**.

Ogni correzione è stata rotta apposta: il client che rilancia invece di degradare, l'ordinamento per
cognome invece che per anzianità, la striscia che disegna anche senza risposta, la striscia rimessa
dentro la colonna di lettura, e il provider che non torna nessun gruppo.

### Debiti nuovi che G9 lascia

- **Nessuno.** L'unico appunto è che il banco e2e porta ancora una voce di menu lasciata da un giro
  fallito di G8: è dato del banco, che per progetto non si ripulisce, e si è fatto notare solo
  perché un selettore troppo largo l'ha pescata.

---

## 24. G10 di M1: la ricerca, e il debito n.10 chiuso (7 settembre 2026)

`GET /api/search` esisteva da F8. Quello che mancava erano **le tre risposte** che M0 aveva lasciato
aperte, e una schermata da cui farle.

### Il conto

| | |
|---|---|
| Tabelle nuove | **zero**; una colonna su `cms_search_index` (`updated_at`), migrazione additiva con riempimento |
| Permessi nuovi | **zero**: la ricerca è pubblica e il query filter fa il resto |
| Endpoint scritti a mano | **zero**: `/api/search` esiste da F8 e ha cambiato forma, non numero |
| Componenti custom | **zero**. La palette è `Command` di Atmosphere, assemblata dai suoi pezzi |
| Meccanismi nuovi | **zero**. Una funzione in `shared/search/`, un envelope che ne contiene un altro |
| Dipendenze nuove | **nessuna** |

### Le tre risposte

1. **Rilevanza.** Le righe tornano più pertinenti per prime e, a parità, la più recente per prima.
   ⚠️ Il punteggio **non** è una colonna selezionata: EF Core non sa filtrare su un membro di una
   proiezione — `Select(new { entry, score })` seguito da `Where(x => x.Score > 0)` risponde «the
   LINQ expression could not be translated», misurato contro MariaDB vera. Quello che si scrive una
   volta è quindi **l'espressione**, usata come ordinamento e, maggiore di zero, come filtro. In SQL
   il risultato è lo stesso; il sorgente ha una `MATCH` sola, che era la ragione della regola.
2. **Evidenziazione.** Lo `snippet` esce dal server come **testo**, tagliato intorno alla prima
   occorrenza sulle sole righe della pagina; a marcare è il browser, l'unico che sa in che lingua sta
   guardando. `<mark>` e non un colore: è un significato, e uno screen reader deve sentirlo.
   La piegatura che decide che due parole sono la stessa parola (maiuscole, accenti) è scritta una
   volta e la usano l'evidenziazione **e** la palette.
3. **Parole corte.** InnoDB non indicizza sotto le tre lettere e su una MariaDB condivisa quella
   variabile non è nostra. Quindi la risposta lo **dice**, con una chiave i18n dentro un envelope che
   **contiene** `PagedResult` invece di reinventarlo. ⚠️ Una parola lunga accanto a due corte non è
   quel caso — MariaDB ignora le corte e risponde sul resto — e c'è un test che lo fissa.

### Che cosa c'è adesso

- **`cms_search_index.updated_at`**, scritto dal projection writer a ogni scrittura. ⚠️ È la data
  della **proiezione** e non della sorgente, deliberatamente: una proiezione porta ciò che ogni riga
  proiettabile può promettere, e «quando sei stata pubblicata» non lo è — un link non ha una data di
  pubblicazione, una pagina ne ha una, una voce di calendario due. Insegnarlo a `SearchProjection`
  avrebbe fatto rispondere ogni modulo a una domanda che quasi nessuno può rispondere, per un
  criterio di parità.
- **`/search?q=`**, pubblica, con lo stato nell'indirizzo: un risultato che vale la pena mostrare a
  qualcuno è un link che vale la pena mandargli.
- **La palette ⌘K**, ovunque nel back office. ⚠️ È `Command` di Atmosphere **assemblata dai suoi
  pezzi**: `CommandDialog` inoltra le proprie props al *dialogo* e non al comando, quindi
  `shouldFilter` non lo raggiunge, e ne avvolge già uno. Con il filtro acceso `cmdk` filtra una
  seconda volta la risposta del server e butta via ogni risultato trovato nel **corpo** di una pagina
  invece che nel titolo — cioè esattamente quelli per cui esiste lo snippet.
- **`staffDestinations`**: le schermate che la sidebar disegna e quelle che la palette offre sono
  **una lista sola**. Due liste è come una schermata finisce raggiungibile da una e non dall'altra.
- **Il modo di arrivarci**: un bottone nella cornice, accanto alla lingua e al tema. Non nel menu,
  perché il menu è ciò che scrive lo staff e una casella di ricerca non deve dipendere dal fatto che
  qualcuno si ricordi di aggiungerla.
- **`/search` è fra i `Disallow` di `robots.txt`**: è pubblica e risponde, ma ogni query è un altro
  indirizzo che risponde, quindi un crawler lasciato lì cammina su un insieme senza fine.

### Due contratti di libreria misurati, e un test che non provava niente

- **EF Core** sul filtro di una proiezione (sopra). Provato eseguendo, non deducendo.
- **`cmdk`** sul filtro dei propri item, letto nel bundle di Atmosphere. C'è un test del banco smoke
  che monta un risultato la cui parola sta **solo** nello snippet: rimettendo `shouldFilter` a `true`
  quel test diventa rosso.
- ⚠️ **E il primo test dello snippet non provava niente**: il testo della fixture era **più corto di
  uno snippet**, quindi tornava intero comunque e il test passava anche ignorando del tutto la query
  — verificato rompendo la funzione e vedendolo restare verde. Adesso il testo è lungo, l'estratto
  comincia con un'ellissi, e la rottura lo fa fallire. È la stessa lezione della misura di G9: non
  basta scrivere l'asserzione, deve distinguere i due stati.

### I test

Tre di accettazione (`SearchOrdersByRelevanceThenRecency`, `SearchReturnsSnippetPerLocale`,
`SearchTellsWhenEveryTermIsTooShort`) accanto ai tre di F8 che restano verdi, nove Vitest
dell'evidenziazione (accenti, maiuscole, termini che si sovrappongono, testo ricostruito identico),
due sulla palette, e sei smoke fra schermata pubblica e palette.

Al 7 set 2026 la suite è **300 unit .NET, 156 di integrazione, 220 Vitest, 42 smoke, 8 sul banco**.

### Debiti nuovi che G10 lascia

- **La paginazione della ricerca non ha una seconda pagina da cliccare.** L'API pagina e la rotta
  porta `page` nell'indirizzo; la schermata mostra i primi venti e non offre il ventunesimo. Con il
  contenuto che una divisione ha oggi non si vede; è una riga di `Pagination` quando si vedrà.
- **Le righe già indicizzate hanno tutte la stessa data** fino al primo salvataggio successivo: il
  riempimento della migrazione le timbra tutte al momento del deploy, che è vero («per questo indice
  sono vecchie uguali») ma rende il criterio di parità inutile fra loro finché non si toccano.

---

## 25. G11 di M1: l'editor dice quando il template si è mosso (7 settembre 2026)

Le rifiniture, dopo che l'editor è stato usato davvero. La regola non si è mossa di un millimetro —
**un template non riscrive mai una pagina da sé** — e quello che mancava era che l'editor lo
**dicesse**: una sezione aggiunta a un template era invisibile a chiunque lavorasse sulle pagine
nate da quello.

### Il conto

| | |
|---|---|
| Tabelle nuove | **zero**; nessuna migrazione, nessuna colonna |
| Permessi nuovi | **zero**: `Content.ManageTemplates` esiste da M0, qui si legge e si nomina |
| Endpoint scritti a mano | **zero**: la diff è tutta nel client, sui due corpi che già scarica |
| Componenti custom | **zero fuori dall'editor**. `TemplateDifferences`, `LockedByTemplate` e `PreviewFrame` vivono in `features/content/` e non sono pezzi condivisi |
| Meccanismi nuovi | **zero**. `templateDiff` sta accanto a `templateRules`, e `reorderSections`/`reorderBlocks` sono due funzioni in `body.ts` come le dieci che c'erano |
| Dipendenze nuove | **una**, `@dnd-kit/core` + `sortable` + `utilities`, chiesta per nome dal design §9.3 |

### Il terzo stato non si poteva calcolare, e il design è stato corretto

Design §9.1 chiedeva tre stati, e il terzo era «sezione **cambiata** nei vincoli». Non è
calcolabile: confrontare i vincoli di prima con quelli di adesso vuol dire sapere quali fossero, e
**non lo sa nessuno** — le restrizioni non viaggiano nella copia, apposta, perché una pagina che le
portasse potrebbe togliersele (`TemplateCopy.Reidentify`).

Quello che si può chiedere onestamente è **se la pagina soddisfa ancora il vincolo com'è oggi**, e le
due risposte concrete sono un blocco di un tipo che `allowedBlocks` non permette più, e una sezione
`locked` la cui copia non è più quella del template — che può succedere solo se il template si è
mosso, visto che una sezione bloccata nell'editor non si ristruttura.

⚠️ E per quel terzo stato **non c'è nessun «allinea»**: applicarlo vorrebbe dire cancellare blocchi
che qualcuno ha scritto, che è esattamente il pulsante premuto per sbaglio contro cui §9.1 mette in
guardia. L'editor dice che cosa non torna e lascia decidere. Nemmeno un pulsante disabilitato, che è
la stessa trappola con la faccia gentile — e c'è un test che conta i pulsanti.

### Che cosa c'è adesso

- **`features/content/templateDiff.ts`**: una funzione pura, `templateDiff(page, template)`, che
  torna `added` / `removed` / `changed`, e `applyDifference`, che ne applica **una**. Il tipo
  `AlignableDifference` esclude `changed` a livello di tipi: «non si allinea» non è una convenzione,
  è un errore di compilazione.
- Una sezione annidata il cui padre manca anche lui si riporta **una volta sola**, sul padre.
- **Nessun template non è un template vuoto**: senza template non ci sono differenze. La prima
  versione invece proponeva di cancellare ogni sezione della pagina, e il test l'ha preso al primo
  giro — succede a chi ha un template che non è ancora arrivato, o che non può aprire (§9.4).
- **La riga della sezione `locked`** dice quale template la fissa e chi può cambiarlo: il permesso
  per nome e il dipartimento su cui è tenuto, oppure «puoi farlo tu» a chi ce l'ha. Il commento in
  `BlockProperties` che prometteva «la riga qui sopra» adesso non mente più.
- **dnd-kit sta sopra le frecce, non al loro posto.** Si trascina per una maniglia — non per la riga,
  che è fatta di pulsanti — e una sezione `locked` non ha né maniglia né frecce.
- **`PreviewFrame`**: tre larghezze, `max-width` sul renderer del sito. Non è un emulatore.

### I test

- `templateDiff.test.ts`, dodici casi, di cui il primo è
  `TemplateDiffDetectsAddedRemovedAndChanged` e quattro sono su «una differenza alla volta».
- `SectionTree.test.tsx`, quattro casi, il cuore dei quali arriva ai pulsanti **tabulando** e preme
  Invio. Deliberatamente non `focus()`: la domanda è se una persona che si muove con la tastiera ci
  **arriva**. Verificato rompendolo due volte — frecce trasformate in `span role="button"` (i due
  test da tastiera rossi, quelli che contano verdi: la prova che è l'asserzione giusta a lavorare) e
  frecce tolte del tutto (tre rossi).
- `TemplatePanel.test.tsx`, cinque casi, fra cui quello che conta i pulsanti; verificato mettendo un
  terzo pulsante disabilitato, che lo fa fallire.
- `e2e/full/template.spec.ts`: si crea un template, ne nasce una pagina, si pubblica, un visitatore
  la legge; poi il template guadagna una sezione, l'editor lo dice, e la pagina pubblica non è
  cambiata — **né allora, né dopo che la differenza è stata accettata nella bozza e salvata**. Più la
  misura delle tre larghezze. Verificati rompendo il prodotto: `templateDiff` che torna sempre vuoto,
  e le tre larghezze rese uguali.

### Due cose imparate contro il banco vero

- **`X-Requested-With: hub` non è un dettaglio del client.** Una chiamata di preparazione scritta a
  mano nelle spec è **403** senza quell'intestazione, ed è il prodotto che funziona: un form di un
  altro sito può mandare il cookie, non può mettere un'intestazione.
- **`POST /api/content/{id}/publish` senza corpo è 404**, non 400: l'endpoint dichiara un corpo, e
  senza non ci si arriva nemmeno. Un 404 nudo che sembra «riga che non esiste» e invece è
  «richiesta che non è arrivata».

### Debiti nuovi che G11 lascia

- ⚠️ **Un template non si scrive da nessuna schermata.** `key`, `required`, `locked` e
  `allowedBlocks` sono i quattro campi su cui poggia tutto §9.1, e il form delle sezioni non ne ha
  nessuno: oggi un template nasce da un seed o da una `PUT`. Non era nel perimetro di G11 e non ci è
  entrato. Va deciso **prima** di dire a un coordinatore che «ogni dipartimento si fa i suoi
  template» (§9.4). E `key` va restato **template-only**, per la stessa ragione degli altri tre.
- **La diff confronta il corpo in bozza**, non l'ultima versione pubblicata. È giusto — si lavora
  sulla bozza — ma vuol dire che due persone sulla stessa pagina vedono differenze diverse finché non
  salvano. Con un editor per riga alla volta non si vede; se M2 aggiunge la modifica concorrente,
  torna.

---

## 26. G11a di M1: scrivere un template da una schermata (7 settembre 2026)

Mezza fase, aperta il giorno stesso in cui G11 l'ha lasciata come debito. §9.1 poggia su quattro
campi di una sezione — `key`, `required`, `locked`, `allowedBlocks` — e **nessuno dei quattro si
scriveva da nessuna parte**: un template nasceva da un seed o da una `PUT` a mano. Design §9.4
prometteva a ogni coordinatore i template del proprio dipartimento, e il permesso ce l'avevano tutti
senza avere dove usarlo.

Nota di decisione: `decisions/2026-09-07-scrivere-un-template.md`, con i due bivi e le risposte.

### Il conto

| | |
|---|---|
| Tabelle nuove | **zero**; nessuna migrazione, nessuna colonna |
| Permessi nuovi | **zero**: `Content.ManageTemplates` esiste da M0 |
| Endpoint scritti a mano | **zero**: il server accettava già i quattro campi su un template |
| Componenti custom | **zero** |
| Meccanismi nuovi | **zero**, ma **una estensione al generatore**: `multi`, la sesta |
| Dipendenze nuove | **nessuna** |

### ⚠️ Il numero che G12 deve riportare non è più cinque

Design §12 prevedeva **cinque** estensioni al generatore di form. Sono **sei**: la sesta è `multi` —
un array di stringhe dentro un insieme chiuso, disegnato come una casella per valore — e l'ha chiesta
questa mezza fase.

La previsione guardava i **blocchi**, e i blocchi non l'hanno mai chiesta: scrivere un template sì.
§1.6 e §12 del design portano adesso il numero vero accanto alla previsione, invece di essere stati
riscritti: una previsione corretta a posteriori non è una previsione. **G12 riporta sei, e la riga
del perché.**

L'alternativa c'era e si è scartata: `z.array(z.object({ type }))`, cioè la lista ripetibile che
esiste già, con la conversione ai bordi. Zero estensioni, e per scegliere cinque tipi su ventisette
cinque «aggiungi» e cinque select. Era la forma del generatore imposta al problema; CLAUDE.md §2 dice
di estendere il meccanismo, non di aggirarlo.

### Che cosa c'è adesso

- **`sectionSettingsSchema` è una funzione**, come `contentMetadataSchema` è una funzione di `kind`:
  prende `{ blocks, unnamed }` su un template e `null` su una pagina. ⚠️ Su una pagina quei campi
  non si disegnano **e non si scrivono**: `CheckTemplateOnlyKeys` ne rifiuta tre a priori, quindi un
  form che li mandasse sarebbe un 400 a ogni salvataggio.
- ⚠️ **La `key` si scrive una volta sola**: il form la offre finché è vuota e la mostra dopo.
  Cambiarla su un template che ha già delle pagine rompe la corrispondenza **in silenzio** — la
  sezione di ogni pagina diventa «tolta dal template» e questa «nuova», e nessuno ha sbagliato
  niente. Il server accetta ancora qualunque cosa da una `PUT`: è il form che non fa inciampare, non
  una regola nuova del dominio.
- **`allowedBlocks` vuoto è l'assenza della chiave**, non una lista vuota: vuoto vuol dire «qualunque
  blocco», una lista vuota vorrebbe dire «nessuno», e sarebbe una sezione in cui non si può mettere
  niente.
- **Le caselle escono nell'ordine dell'insieme**, non in quello in cui sono state spuntate: quello
  che si salva è un insieme, e due array con gli stessi valori in ordine diverso sarebbero una
  modifica che nessuno ha fatto.

### I test

- `extensions.test.tsx` — due casi sul sesto tipo di campo, compreso l'ordine.
- `e2e/full/template.spec.ts` — **il giro che prima di oggi non si poteva fare affatto**: si scrive
  una sezione di template dall'editor (chiave e blocchi permessi), si salva, si riapre e la chiave è
  una riga invece che un campo; poi nasce una pagina da quel template e la sua palette offre **il
  solo blocco permesso** e nessuno degli altri ventisei. Verificato rompendo il prodotto due volte —
  la chiave sempre modificabile, e `allowedBlocks` scritto sempre nullo.

### Debiti nuovi che G11a lascia

- **Un template non si crea da nessun pulsante**: si scrive la *struttura* di un template che
  esiste, ma la riga nasce ancora da un seed o da un `POST` con `isTemplate: true` — `isTemplate` è
  `hidden` nel form dei metadati apposta, perché una pagina che si promuove a template è un permesso
  e non una casella. Serve un «nuovo template» accanto a «nuovo da template», ed è una schermata di
  lista, non un meccanismo. Piccolo, e va guardato in G12 mentre si ricopiano `/about` e `/start`.
- **Un template non dice quante pagine sono nate da lui.** Adesso che si modificano i vincoli, la
  domanda «chi tocco se cambio questo?» è ragionevole e non ha risposta sullo schermo. Il dato c'è
  (`TemplateId`), la schermata no.

---

## 27. G12 di M1: usare quello che si è costruito (7 settembre 2026)

La fase che verifica invece di costruire. Ha prodotto **più difetti di qualunque altra**, e nessuno
di essi era trovabile prima: metà esistono solo quando il contenuto è vero.

### Il conto

| | |
|---|---|
| Tabelle nuove | **zero** |
| Permessi nuovi | **zero** |
| Endpoint scritti a mano | **zero** |
| Componenti custom | **zero** |
| Meccanismi nuovi | **zero**; una correzione a una ricetta esistente (design M0 §7.3) |
| Dipendenze nuove | **nessuna** |

### Che cosa ha trovato la ricopiatura a mano

`/about` e `/start` sono state ricopiate dal sito attuale **dall'editor**, in italiano e in inglese, e
pubblicate. Il piano prevedeva «due o tre attriti»; sono stati sette, e due erano difetti veri.

⚠️ **Il grosso: ogni form del back-office si poteva salvare una volta sola per caricamento di
pagina.** Le schermate leggevano la riga dal `loader` della rotta, che gira alla navigazione e mai
più: dopo il primo salvataggio il form teneva il `rowVersion` di quando la pagina si era aperta, e il
secondo era **409 «somebody else changed this in the meantime»**, con nessun altro in giro. Undici
rotte. Sotto c'era un secondo difetto: `Route.useLoaderData()` è tipizzato **`never`** in quei file, e
`never` è assegnabile a tutto, quindi TypeScript non stava controllando niente lì. Nota
`decisions/2026-09-07-il-loader-non-e-la-riga.md`; il guardiano è `web/src/routes/routes.test.ts`.

⚠️ **Il secondo: le pagine seminate non soddisfacevano i propri template seminati**, da sempre, in
quattro modi. Il pannello di G11 lo ha detto la prima volta che qualcuno ha aperto `/about` per
davvero. Il peggiore era la home, che dava una `key` a una sezione tutta sua: l'azione offerta per
«non è più nel template» è **rimuovi**. Corretti, e adesso `seeds.test.ts` confronta i due alberi con
lo stesso `templateDiff` dell'editor.

Gli altri cinque attriti, che sono misure e non difetti:

- **ricopiare è tradurre**: due lingue obbligatorie per pubblicare, fonte solo italiana;
- **un wizard non è una pagina**: il bivio Pilota/ATC di `/start` è diventato due sezioni, e il
  template ne dava tre dove ne servivano cinque;
- **il blocco «Link list» è un blocco Data**: i cinque link di `/start` sono righe del modulo Link, e
  quella tabella era **vuota** — `/start`, `/home`, `/pilots` e `/atc` finivano tutte con un titolo e
  il nulla sotto;
- **l'editor non conferma mai un salvataggio**: nessun avviso, nessuna ora. Una sezione intera è
  andata persa così, e me ne sono accorto interrogando il database;
- **nessun annulla sull'ultima mossa strutturale**: le frecce stanno a due pixel dal nome della
  sezione, e una sezione spostata per sbaglio non si recupera.

### Che cosa ha trovato il giro visivo

Misurato invece che guardato (`decisions/2026-09-07-giro-visivo-m1.md`), perché una cattura dello
schermo aveva già dato un falso allarme — HANDOFF §13, la regola tiene.

- ⚠️ **`--muted-foreground` non passa AA nel tema scuro**: è lo stesso colore nei due temi, fa
  5,89 : 1 su bianco e **3,14 : 1** sul fondo scuro, sotto i 18,66 px. Token di Atmosphere.
- ⚠️ **Le props che non sono prosa finiscono nell'indice di ricerca**: `left muted` del blocco `hero`
  si legge negli snippet. Rompe una regola già scritta in `CLAUDE.md` §4. Il rimedio generico è
  indicizzare **solo le mappe tradotte**: la prosa è sempre `Localized`, le enumerazioni e gli URL
  sono stringhe nude, e il server distingue le due cose senza conoscere gli schemi.
- La sintassi Markdown si legge negli snippet, stesso punto di intervento.
- **Due `h1` su ogni pagina pubblica**, e **il blocco Titolo nasce a livello 1**.
- A posto: nessuno scorrimento orizzontale a 419 né a 1280 px, larghezze delle sezioni esatte, zero
  fallimenti di contrasto su `/start`.

⚠️ **Il back-office a 375 px non è stato guardato**: il pannello del browser non scende sotto 419 e
il browser con la sessione dello staff non si ridimensiona. È l'unico pezzo di giro visivo che manca.

### I documenti che G12 lascia

- `tools/demo-m1.md` — nove parti, gli otto punti della definizione di fatto spuntati uno a uno.
  **L'accettazione è che Carmine lo esegua da zero.**
- `decisions/2026-09-07-m1-review.md` — il conto contro la previsione: **6 / 3 / 6 / 4 / 7** contro
  6 / 3 / 5 / 4 / 1.
- `decisions/2026-09-07-m1-checklist.md` — la revisione §16.E su tutto il codice di M1.
- `decisions/2026-09-07-giro-visivo-m1.md`, `2026-09-07-il-loader-non-e-la-riga.md`.
- Piano 00 a **v0.45**, con la metrica «endpoint scritti a mano» corretta; `docs/UI-GUIDELINES.md`
  guadagna le quattro regole dell'editor che M1 ha deciso usandolo.

### Debiti nuovi che G12 lascia

Tutti e sei quelli elencati sopra e non ancora corretti — il grigio nel tema scuro, le props
nell'indice, il Markdown negli snippet, i due `h1`, il livello 1 di default, la conferma del
salvataggio e l'annulla. Nessuno impedisce il tag: sono rifiniture, tutte scritte, nessuna scoperta
per caso.

---

## 28. G13: che cosa è uscito eseguendo la demo (7 settembre 2026)

M1 era chiusa nei documenti e mancava solo il tag. Poi Carmine ha eseguito `tools/demo-m1.md` fino al
punto 7 e ha trovato **quattro difetti e dodici richieste**. È il motivo per cui quel documento
esiste, e la prova che l'accettazione non può darla chi ha scritto il codice.

⚠️ **Il tag `v0.2.0-m1` aspetta la fine dei difetti.** Deciso da Carmine.

La fonte di questa sezione è `decisions/2026-09-07-dopo-la-demo.md`, che ha l'elenco completo: qui c'è
solo quello che serve per riprendere in mano il lavoro.

### Corretti, con un test ciascuno verificato rompendolo

**Ogni data dell'hub era mostrata due ore indietro** (`6f8217e`). L'API mandava
`2026-09-07T14:22:35.99759`, senza `Z`: un browser legge una stringa così come ora **locale**. I
valori nel database erano giusti; mancava che il modello dicesse che sono UTC.
`UtcDateTimeConverter`, un posto solo. Il test guarda **il testo sul filo** e su una **lettura** —
la risposta alla creazione serializza l'entità ancora nel change tracker e passa anche senza la
correzione.

**Cancellare lasciava la pagina aperta** (`fc33848`), ed ⚠️ **era una regressione della correzione
del loader della stessa mattina**. La mutazione aspettava `invalidateQueries`, che aspetta il refetch
di ogni query attiva sotto quella chiave — compresa quella della schermata che sta cancellando, la
cui riga è appena sparita. Il refetch va in 404, riprova, `onSuccess` non si risolve e i callback di
`mutate` non partono. Prima che le schermate leggessero la query invece del loader, quella query non
aveva osservatori: **una correzione ne ha scoperta un'altra**, e vale la pena aspettarselo di nuovo.

### Chiusi il 7 settembre, misurando prima di correggere

**Il logout non aggiornava la pagina** (`686ee82`), e l'ipotesi era giusta: **il bootstrap non è
solo una query**. La radice lo carica una volta con `ensureQueryData` e lo passa come **contesto del
router**, ed è quella copia che leggono l'header, la sidebar e ogni guardia — invalidare una query
non rifà un `beforeLoad`. Un posto solo lo dice adesso, `sessionChanged`: **rimuove** la risposta in
cache (invalidarla non basta, `ensureQueryData` restituisce ciò che trova) e chiama
`router.invalidate()`. Lo usa anche la risposta al 401. ⚠️ Uscire porta prima **a casa**: una
schermata del back-office sta dietro una guardia che manda a `/auth/login`, e ridisegnare dove si è
avrebbe risposto a un clic su «esci» con il login di IVAO, che ha ancora la sua sessione.

**Un documento pubblicato con un'immagine non la mostrava** (`0e28db1`): guardato dal filo, è **la
visibilità della riga media**. Un file nasce `Staff` — diventa pubblico perché qualcuno lo dice — e
la pagina usciva lo stesso, così il lettore riceveva 404, anche questo per disegno. Quello che
mancava è che la pagina non aveva titolo per uscire portandola. La pubblicazione ora **rifiuta**
sotto `VisibilityCeiling`, lo stesso soffitto di un blocco Data `frozen`, per i **tre** modi di
nominare un file: il corpo, la copertina di una news e il file di un documento — che è la forma in
cui Carmine l'ha incontrato. Rifiuta e non ripara: pubblicare non deve rendere pubblico un file di
nascosto.

⚠️ Quel test ha fatto uscire un accoppiamento fra classi di test che era lì da prima: tutta
l'assemblea di integrazione scrive nello **stesso** database, `ContentEndToEndTests` nominava la
media `7` in un corpo, e il file caricato in più ha spostato gli identificatori finché «questa media
non è usata da nessuna parte» ha trovato quella pagina. Un numero che nessun upload raggiunge, e la
ragione scritta lì.

### Le decisioni prese in quella conversazione

1. **Il tag dopo i difetti.**
2. **Niente icone per i dipartimenti: la sigla è il segno.** Oggi sono nove scudi identici. Ragione
   di Carmine: un fork non-IVAO riscrive comunque l'enum `Department`, quindi l'icona non è il pezzo
   che gli costa — e la sigla è già l'identificatore che lo staff usa.
3. **L'avviso a quattro stati** (errore, avviso, successo, informazione) è un componente
   **condiviso**. ⚠️ Quinto della lista chiusa di piano §8.3: va scritto, non aggiunto di straforo.
4. **I tipi di evento del calendario sono di divisione**, decisi centralmente e uguali per tutti.
   ⚠️ Non sono le categorie, che sono per dipartimento: serve un vocabolario di divisione con un
   permesso di scope diverso da `Calendar.Edit`.

### Due lezioni di metodo, pagate care

- ⚠️ **`grep "error CS"` non dice se una build è riuscita.** Con l'API in esecuzione MSBuild fallisce
  con `MSB3027`/`MSB3021` — DLL bloccate — senza **nessun** errore `CS`. Due volte ho letto «0
  errori» ed eseguito un binario vecchio, e una verifica «rotta apposta» è passata a vuoto. Si guarda
  `Error(s)` nel riepilogo, e **si ferma l'API prima di compilare**.
- **Tre ipotesi plausibili di fila possono essere tutte sbagliate.** Sul difetto della cancellazione:
  componente smontato, promessa rifiutata, retry lento — tutte no. Le sonde dentro la mutazione hanno
  risolto in un giro.

---

## 29. Da dove riparte la prossima sessione (7 settembre 2026)

### Si continua G13 dalle richieste: **i quattro difetti sono chiusi**

Ramo **`m1/g13-fixes`**, sedici commit, spinto, con la **PR #57 aperta e la CI verde**. Il piano di implementazione è a
v2.8 e la fase è scritta lì; l'elenco completo è in `decisions/2026-09-07-dopo-la-demo.md`. Verde in
locale: **462 .NET** (300 unit + 162 integrazione), **270 Vitest**, **43 smoke Playwright** e **12
del giro pieno** (`pnpm e2e:full`, rieseguito l'8 set 2026 contro l'API vera, e nei suoi log si vede
l'editor che chiede `publish-problems`), più lint, typecheck, format e i18n. Non resta niente di
non eseguito.

⚠️ **Il numero da riportare alla chiusura sono otto estensioni del generatore di form**, non sei:
`slugFrom` è la settima e `suggestions` l'ottava, e §12 del design ne prevedeva cinque. Le ultime
due le ha chieste l'uso, non i blocchi — che è la ragione dello scarto, e vale la pena scriverla
così nel rapporto.

**Il prossimo passo**, nell'ordine del piano di implementazione §G13:

1. ~~Lo **`slug` proposto dal titolo**~~ — fatto (`38c6e1c`).
2. ~~La **conferma dell'editor** (6) e l'**avviso a quattro stati** (9)~~ — fatti. `Notice` è il
   **quinto** componente dell'elenco chiuso, e la riga in piano §8.3 c'è insieme a
   `docs/UI-GUIDELINES.md` §3, `catalog.ts` e la sezione della ui-kit. La conferma è un **toast**,
   scelta di Carmine, e `ProblemAlert` resta dov'è — unirli tocca ogni schermata del back-office.
3. ~~**«Cosa manca per pubblicare»**~~ — fatto: un `GET` che fa la prova a vuoto, e una lista sola
   in tono `warning` che si svuota da sola. ⚠️ **Quarto verbo a mano** appeso a `MapCrud`, deciso
   con Carmine perché l'alternativa era riscrivere le regole nel client.
4. ~~Il calendario (10), la striscia (12) e la ricerca visibile (13)~~ — fatti.
5. ~~La **11**, i tipi di evento di divisione~~ — decisa da Carmine sulla prima opzione della nota e
   **fatta** (`8b6458c`): `cms_calendar_kinds`, modalità globale del motore CRUD, `Calendar.View`
   per leggere e il nuovo **globale** `Calendar.ManageKinds` per scrivere, schermata sotto
   `/staff/admin/calendar-kinds`, cinque parole seminate con etichette i18n.
   ⚠️ Da qui in avanti **il `kind` di una voce non è testo libero**: il validatore chiede al
   vocabolario, ed è l'unico validatore dell'hub che interroga il database. Una voce che un modulo
   proietta non passa da quel DTO e resta libera, ed è voluto. Il vocabolario viaggia in `/api/me`,
   perché la chip di un calendario pubblico deve dire la parola e il colore.
6. ~~La **14**, il giro sull'editor~~ — **fatta** (`9bf76ea`), e sono le quattro cose che la
   ricopiatura a mano e il giro visivo avevano già scritto: l'**annulla** sull'ultima mossa
   strutturale, il blocco Titolo che **nasce a livello 2**, **un solo `h1`** per pagina pubblica, e
   il pannello delle proprietà che **resta fermo** mentre l'albero scorre.

**G13 è completa**: quattro difetti e dodici richieste su dodici. Restano due cose, e sono di
Carmine: **rifare `tools/demo-m1.md` dal punto 1** — i punti 8 e 9 non erano mai stati eseguiti
prima del 7 settembre — e il **tag `v0.2.0-m1`** dopo il merge della PR #57, verificato
**sull'artefatto** e non sul commit.

⚠️ **`hidden sm:block` non funziona in questa applicazione**, ed è costato due elementi invisibili
nella stessa ora: il foglio di stile di Atmosphere è importato **dopo** le utility di Tailwind e
ridichiara `.hidden`, quindi la classe semplice batte quella dentro la media query e l'elemento non
torna più. Si scrive `max-sm:hidden`. È in `docs/UI-GUIDELINES.md` §3 per chi forka.

**Poi, e solo poi:**

5. **Carmine rifà `tools/demo-m1.md` dal punto 1** e arriva in fondo. ⚠️ **I punti 8 e 9 non sono
   ancora stati eseguiti**: sono i test, la forkabilità e il pacchetto, cioè l'ultimo pezzo di
   accettazione.
6. **Il tag `v0.2.0-m1`.** ⚠️ Si spinge **dopo** il merge, e si verifica **sull'artefatto**, non sul
   commit: in M0 ci vollero cinque tentativi, il server di prova deve fare il fallback SPA, e un grep
   su un bundle minificato non è una verifica — la verifica è comportamentale o non è.

⚠️ **Come si lavora su questa macchina**, imparato oggi: l'API di sviluppo (`dotnet run`) tiene
bloccate le DLL, quindi **si ferma prima di compilare** o la build fallisce con errori `MSB` che un
`grep "error CS"` non vede. E il banco di sviluppo gira su `ivaohub`, il database vero dello
sviluppo: le due pagine ricopiate a mano stanno lì e non nei seed.

- **G12 — migrazione a mano, giro visivo, chiusura di M1.** Ricopiare `/about` e `/start` a mano
  dall'editor — che è il vero collaudo di tutto quello che M1 ha costruito, fatto da chi lo userà —
  il giro visivo, il rapporto di chiusura con i numeri **contro la previsione di design §12** (6
  tabelle / 3 aree di permessi / 5 estensioni del generatore / 4 componenti custom / 1 endpoint
  scritto a mano) e il tag `v0.2.0-m1`.
- Il primo posto dove guardare per il conto è la riga «Il conto» di ogni sezione da §14 a §25: sono
  già le stesse cinque voci, fase per fase.

⚠️ **Il debito n.10 è chiuso** (§24) e **il n.2 pure** (§25): l'editor mostra le differenze dal
template. Di §10 restano aperti il n.5, il n.7, il n.8 e il n.9; il n.6 è di M2. Il debito che G11
aveva lasciato — **nessuna schermata scrive un template** — **è chiuso da G11a** (§26); quello che
resta di quella famiglia è più piccolo e sta in §26: un template si *modifica* ma non si *crea* da
un pulsante, e non dice quante pagine sono nate da lui.

Undici cose che G5, G6, G7, G8, G9 e G10 lasciano pronte e che **non vanno rifatte**:

- **`FullTextSearch` è l'unico posto che scrive una `MATCH`**, e la scrive una volta: chi ordina o
  filtra per rilevanza passa di lì.
- **`shared/search/highlight.ts` decide che due parole sono la stessa parola** — maiuscole, accenti —
  e lo decide per l'evidenziazione e per la palette insieme.
- **`staffDestinations` è l'elenco delle schermate del back office**, letto dalla sidebar e dalla
  palette. Una schermata nuova si aggiunge lì e compare in tutte e due.

- **Una striscia, una cornice, uno slot.** Quello che appartiene alla finestra e non alla colonna di
  lettura va nel `banner` di `Shell`; chi ne aggiunge un secondo lo passa dal layout che lo vuole.
- **Un componente che mostra dati del server prende un `status` di esempio** per la ui-kit, come un
  blocco prende `exampleData`. La galleria non chiama l'API.

- **La navigazione arriva da `/api/me` e non si scrive nel client**, `NavItem` compreso: una voce ha
  una chiave **oppure** un'etichetta tradotta, mai una stringa che a volte è una chiave. Chi aggiunge
  una voce di modulo aggiunge un `NavItemDescriptor`; chi ne aggiunge una editoriale scrive una riga.
- **Chi possiede il sito è `SiteOwnership`**, e il client lo legge da `division.siteDepartment`.
  Nessun file, nessuna route e nessuna schermata nomina un dipartimento.
- **Un seed di pagina è dati**: `seed/content-pages/*.json`, una chiave in `hub_division_settings`,
  applicato una volta. Una pagina nuova in una release successiva è un file, non del codice.
- **`shared/api/rowVersion.ts`** è quello che un form manda quando la riga non esiste ancora. Un
  `empty*` nuovo lo usa; una stringa vuota è un 400.
- **`ContentListScreen` e `ContentFormScreen`** sono la lista e il form di un `kind` qualunque, e
  `features/content/kinds.ts` è ciò che li distingue — quattro `kind` adesso.
- **`CrudOptions.SharedForReading`** (righe che tutti leggono), **`CrudOptions.ReadOnlyRows`** (righe
  che nessuno scrive) e **`ISubmittedByMembers`** (righe che chiunque può creare) sono i tre modi
  generici di dire una cosa sola: il motore non sa che cosa sia un template, una proiezione o un
  messaggio.
- **`CrudOptions.Name`** serve a chiunque metta una seconda risorsa nella stessa area di permessi.
- **`CalendarView`** disegna agenda, settimana e mese e non decide niente altro: quali voci e per
  quale finestra è affare di chi lo monta.
- **Il servizio notifiche esiste ed è finito.** Un modulo che deve avvisare qualcuno pubblica un
  intento e non sa niente di SMTP, code o tentativi; una notifica nuova è **una riga** in
  `NotificationTypes` e una coppia di chiavi in `mail.json`, in ogni lingua.
- **Le impostazioni di un membro sono la famiglia `/api/me/…`**, non il motore CRUD: `locale` da M0,
  `notifications` da G7. La terza si scrive come le prime due.

### Deciso e già collocato, da non ridiscutere

- **I template sono di dipartimento e li legge tutto lo staff** (piano §9.3, design M1 §9.4):
  **costruito in G5** (§19), con una sola espressione sull'entità letta in SQL e in memoria.
- **`mediaId` è il nome con cui un blocco nomina un file**, a qualunque profondità (§15, §17).
- **Le icone sono una griglia e non un select** (§16), perché il `Select` di Atmosphere prende una
  stringa per opzione. È stato misurato.
- **La regola «in area» dello stato della rete** è quella di §18: stazione del nominativo contro
  centri e aeroporti dello snapshot, partenza o arrivo contro gli aeroporti. Non è configurazione e
  non deve diventarlo.
- **Le liste di valori nudi non si aggiungono al generatore di form**: una lista di oggetti con una
  chiave dentro costa una chiave nel JSON e niente nell'editor, ed è il precedente di G3 e G4.
- **L'indirizzo di un membro è di sola andata** (§21): si legge dal profilo IVAO, vive in
  `hub_users.email` per la coda delle notifiche, e nessun DTO lo espone. La staff directory di G9
  non lo tocca — `NoDtoCarriesAnEmailAddress` fallirebbe.

### Deciso il 6 settembre 2026, e costruito in G8

La **dashboard di dipartimento** non è più aperta (`decisions/2026-09-05-dashboard-di-dipartimento.md`,
sezione «La decisione»). Le tre risposte:

1. **Blocchi.** Una riga di `cms_contents` per dipartimento, `kind = Dashboard`, `slug` = il codice
   del dipartimento, nata da un template di sistema e modificata nell'editor che esiste già. Il
   motivo, con le parole di Carmine: *ogni dipartimento ha le sue esigenze; la base e i tool glieli
   dà lui, la gestione è loro*. Si rinuncia alle tile che **compiono azioni** — i blocchi mostrano —
   e la strada per i moduli di M2/M3 è registrare un **blocco Data**, non una tile.
2. **La vede il proprio dipartimento, più i dipartimenti a cui il VID è autorizzato.**
3. **Dentro G8**, come task 6.

### La portata di un grant: chiusa in G8

✅ **Fatto** (§22): `HubClaims.BuildIdentity` scrive un claim `dept` anche per ogni dipartimento
nominato da un permesso la cui sorgente è un grant attivo, e i test sulla **lista** che mancavano ci
sono. Un grant dà adesso il permesso, la lista e le righe `Visibility.Department` di quel
dipartimento — che è ciò che rende vera la visibilità decisa per la dashboard.

⚠️ **Va detto a chi concede un grant, e la schermata dei grant non lo dice ancora**: un claim `dept`
non è un permesso, è «questa persona fa parte di quel dipartimento ai fini di ciò che *vede*». Chi
riceve un grant qualunque sull'AOD comincia a vedere tutte le righe `Department` dell'AOD, comprese
quelle di aree su cui non ha ricevuto niente. Una riga di spiegazione su `/staff/admin/permissions`
è il debito che resta, ed è di chi tocca quella schermata.

### Aperto, e non è di M1

- **Autorizzare qualcuno su un pezzo di un altro dipartimento** —
  «i CH gestiscono i training ma nient'altro nel TD», «il FOD inserisce le rotte di un evento ma non
  le postazioni». ⚠️ La prima stesura della nota proponeva un grant che porta un **livello**: è
  **scartata**, perché serviva l'opposto di un pacchetto. Il meccanismo esiste già — un grant è un
  permesso più un dipartimento — e quello che serve sono **due regole di design**, che vincolano M2
  e M4 e non M1:
  1. **la granularità sta nel catalogo del modulo**: una capacità delegabile ha un nome suo
     (`Training.AssignTrainer` accanto a `Training.Edit`), e ci si accorge al design del modulo, non
     il giorno in cui qualcuno chiede il grant;
  2. **una capacità delegabile è una riga sua, con la sua area**, perché
     `EnsureWriteIsAllowed` chiede `<Area>.Edit` **per tipo di entità**: permessi per *campo* non
     esistono e non si inventano. Rotte e postazioni di un evento sono due entità, non due colonne —
     e se quelle righe siano dell'evento (con un grant) o del FOD (senza) lo decide il design di M2.
  3. E per i CH c'è una terza via che non costa grant: `IHasFir` più `firStaffScope`, cioè «i
     training della propria FIR» come regola invece di nove grant da revocare a mano. Domanda di M4.

### Il banco e2e, in due righe

`docker compose up -d mariadb`, poi da `web/`: `pnpm e2e:full`. Pubblica in `artifacts/e2e-bench/`,
avvia su <http://127.0.0.1:5080>, aspetta `/health`, gira. `E2E_SKIP_PUBLISH=1` riusa l'ultima
pubblicazione mentre si lavora sulle spec. Scrive in un database suo, **`ivaohub_e2e`**, mai in
quello di sviluppo, e non lo ripulisce: ogni giro crea la propria pagina. Il resto in
`web/e2e/full/README.md`.

⚠️ **`dotnet test` su questa macchina dice «Zero tests ran»** e chiude con exit 5, per entrambi i
progetti e anche su `main`: è il ponte fra il runner e xUnit v3, non i test. Si eseguono lanciando
direttamente `tests/IvaoHub.UnitTests/bin/Debug/net10.0/IvaoHub.UnitTests.exe` e l'omologo di
integrazione (`-class <nome completo>` per filtrare). In CI `dotnet test --solution` funziona.

### Igiene

Niente da ripulire: i branch delle fasi vengono cancellati alla fusione, e `git branch -a` mostra
soltanto `main`.

⚠️ **Gli intervalli di VID dei test di integrazione sono occupati, e la suite condivide un database
solo**: due classi sullo stesso VID sono **una riga**, e la posizione che una classe gli dà lo segue
nell'altra. Al 7 set 2026: 610xxx `MapCrudLinks`, 620xxx `Content` e `Media`, 630xxx `Search`,
640xxx `DataBlock`, 650xxx `NewsDocumentsAndCategories`, 660xxx `Calendar`, 670xxx `Contacts`,
680001 `ForkabilityXx`, 690xxx `SiteMenuAndDashboard`. Chi apre una classe nuova parte da 700001.
G8 ci è cascata: 660002 è un superadmin di `CalendarEndToEndTests`, e due rifiuti smettevano di
essere rifiuti — in isolamento tutto passava, solo la suite intera lo mostrava (§22).

⚠️ **E una riga che un test scrive per cambiare una risposta è una riga che quel test si riprende.**
Sempre in G8: una voce di menu lasciata in tabella nascondeva la voce del modulo `atc` a ogni classe
che guardasse `/api/me` dopo. Un `finally` che la toglie costa tre righe.

⚠️ **`git checkout -- <file>` su lavoro non committato lo cancella**, e in G2 è costato mezz'ora
(§16). Prima di rompere qualcosa apposta per provare un test si committa, e si ripristina dalle
proprie copie — in G4 è stato fatto così sei volte di seguito, e ripristinare è costato un comando.

⚠️ **Docker Desktop di questa macchina è caduto due volte durante G1**, e non per colpa del
progetto: al riavvio il backend non riesce a rimuovere due socket rimasti da un crash precedente
(`%LOCALAPPDATA%\Docker\run\dockerInference` e `%LOCALAPPDATA%\docker-secrets-engine\engine.sock`) e
si ferma con un dialogo. Il rimedio, autorizzato da Carmine e applicato due volte: chiudere Docker
Desktop, **rinominare le due cartelle** (i singoli file non si lasciano cancellare), riavviare. Mai
«Reset to factory defaults», che butterebbe immagini e volumi. Senza engine non gira nessun test di
integrazione, quindi vale la pena saperlo prima di perderci tempo.
