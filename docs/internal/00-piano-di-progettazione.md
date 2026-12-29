# IVAO Division Hub — Piano di progettazione

**Progetto:** nuovo sito/hub della divisione italiana IVAO (sostituisce `it.ivao.aero`), progettato per essere forkabile da altre divisioni.
**Versione documento:** 1.69 — 29 dicembre 2026 (**i parcheggi degli aeroporti, dal sector file allo staff eventi; una chiamata esterna finisce sempre**: chiuse le fasi 8.2b (#598, nel nucleo) e 8.3 (#600), con l'area `EventGates` e la migrazione additiva `AddStands`; 60 secondi al più per ogni chiamata a un servizio esterno, corpo compreso (#599, decisa da Carmine: «60 s per tutti»); tre test che non dipendono più dall'ordine delle classi (#601); la prossima è la 8.4; `main` alla 0.30.0 (#597), la prova alla 0.29.0. Prima, la 1.68 del 27 dicembre 2026: **la 0.29.0 sulla prova, con il nuovo elenco degli eventi e il FIR di un aeroporto**: chiuse le fasi 8.1 (#594) e 8.2a (#595, nel nucleo); la 0.29.0 consegnata il 27 dicembre, 112 file, con la migrazione `AddBanChain`; la release con la CI nuova provata, 24 minuti; la prossima è la 8.2b, dopo il messaggio di Carmine all'AOD; `main` e la prova alla 0.29.0. Prima, la 1.67 del 26 dicembre 2026: **la fase 8 passa alle sessioni di Carmine, con il suo design approvato; due ban insieme ne danno uno**: il Gate Manager nell'hub e il nuovo elenco degli eventi hanno il loro design (#589, «Approvo tutto»), otto PR, le prime due cominciate; le due PR ferme di `dalberone` finite da una sessione di lavoro (#590 e #592, le issue #434 e #444 chiuse); una migrazione additiva, `AddBanChain`; `main` alla 0.29.0 (#591), la prova alla 0.28.3. Prima, la 1.66 del 25 dicembre 2026: **la CI in parallelo, e i documenti senza browser**: il giro sull'API vera è un lavoro a parte, in due parti che corrono insieme (#587, decisa da Carmine: «Vai»); `build-test` passa da circa un'ora a 22 minuti, misurati sulla PR e su `main`; una PR di soli `docs/internal/` non apre il browser, `main` e i tag eseguono sempre tutto; nessun codice dell'hub, nessuna migrazione; `main` e la prova alla 0.28.3. Prima, la 1.65 del 25 dicembre 2026: **la 0.28.3 sulla prova, e la copertura ATC senza etichette**: il delegato di un endpoint compilato alla sua prima chiamata (#583) arriva sulla prova con una PATCH di 13 file (#585), release verde al primo tentativo; il guadagno sui risvegli è ancora da leggere in `starts.txt`; la #518 chiusa senza codice, decisa da Carmine: «Sì, nessuna etichetta»; nessuna migrazione; `main` e la prova alla 0.28.3. Prima, la 1.64 del 22 dicembre 2026: **la prima richiesta di un processo prepara un endpoint, non tutti**: il delegato di un endpoint si compila alla sua prima chiamata, e non più tutti dentro la prima richiesta (#583, la #401 chiusa, decisa da Carmine: «Solo A, togli B»); sul banco la prima risposta scende da 1,63 a 1,18 s, sul server è da misurare dopo una consegna; nessuna migrazione; `main` alla 0.28.2 nel numero, con la #583 sopra, la 0.28.2 sulla prova. Prima, la 1.63 del 22 dicembre 2026: **la 0.28.2 sulla prova, e i test con l'orologio spostato che fermano i job del loro host**: il «Menu» della barra del sito arriva sulla prova con una PATCH di 109 file (#580); la release rossa al primo tentativo per un test instabile, rilanciata sullo stesso tag e verde; la causa corretta con la #581, un orologio che si sposta solo insieme a un host con tutti i job in pausa; nessuna migrazione; `main` e la prova alla 0.28.2. Prima, la 1.62 del 19 dicembre 2026: **la barra del sito che si chiude in «Menu» dove la riga non ci sta, e il test di `events-after` che ferma il suo job**: la #381 corretta con la strada A decisa da Carmine il 31 ottobre, un `DropdownMenu` di Atmosphere che prende il posto della riga quando la riga, misurata, non ci sta più, nessun componente nuovo (#578); la issue presa dalla sessione di Carmine il 19 dicembre dopo che il ramo di `gabbosonc31` era fermo; il test instabile di `EventsAfterTests` messo in pausa come gli altri, perché il Quartz vero dell'host lanciava il job al minuto 7 (#576, #577); nessuna migrazione; `main` alla 0.28.1 nel numero, con la #578 sopra, la 0.28.1 sulla prova. Prima, la 1.61 del 12 dicembre 2026: **la 0.28.1 sulla prova, con la libreria di crittografia corretta**: la release della 0.28.0 fermata da un avviso di sicurezza su `Microsoft.Bcl.Cryptography` 10.0.2, uscito il 10 dicembre; la 0.28.1 la fissa alla 10.0.16 (#574) e porta il runtime alla 10.0.16; consegnata intera sulla prova il 12 dicembre; il tag `v0.28.0` resta senza release; la prossima è la fase 8, di `dalberone`; nessuna migrazione; `main` alla 0.28.1, la 0.28.1 sulla prova. Prima, la 1.60 dell'8 dicembre 2026: **la fase 7 chiusa: scrivere nella pagina, la traduzione su richiesta e le fasce ai lati**: otto PR della fase su otto, con la 7.3 divisa in due, il server e il tasto; il testo di un blocco si scrive dove la pagina lo disegna, con ProseMirror e il lettore dell'hub, e resta Markdown; la traduzione di un campo e di quello che manca con Azure AI Translator, solo dal server e facoltativa, `POST /api/translate` e `Content.Translate`; «Traduci da …» chiede conferma su un campo già scritto, e un testo `plain` resta un paragrafo, decisi da Carmine; le fasce ai lati nel modello e nel disegno, sempre tre colonne; l'elenco dei componenti resta di ventisei; nessuna migrazione; `main` alla 0.28.0, la 0.27.0 sulla prova. Prima, la 1.59 del 29 novembre 2026: **il design della fase 7: scrivere nel blocco, la traduzione e le fasce ai lati**: il design `14-design-fase-7.md` approvato da Carmine con le undici risposte raccomandate e unito con la #562, sette PR nell'ordine del suo §8, «scrivere nel blocco» in testa; ProseMirror con il lettore del Markdown dell'hub, e il testo salvato che resta Markdown; la traduzione su richiesta con Azure AI Translator, solo dal server, facoltativa, con `Content.Translate` permesso di dipartimento; le fasce ai lati come sezioni del primo livello con `region`, soli blocchi di dati, solo sulle pagine; il colore delle parole già fatto nella fase 3; l'elenco dei componenti resta di ventisei; nessun codice, nessuna migrazione; il blocco `tabs` è «Linguette» in italiano; la 0.27.0 sulla prova dal 28 novembre 2026. Prima, la 1.58 del 26 novembre 2026: **la fase 4 chiusa, l'indirizzo che nasce dal titolo, la mappa del sito e la guida**: cinque PR su cinque della fase 4, con lo slug che nasce dal titolo e dopo lo cambia solo chi approva, anche per news e documenti; la mappa del sito, il blocco `siteMap` che risponde a chi legge, con la pagina `/site-map` seminata e la sua voce nel piè di pagina; la guida «Come si fa una pagina», seminata per lo staff e nominata dall'editor; le righe del tipo di prima di un tour che si vedono e si eliminano; l'intervallo di una mail nel nucleo, `HubDates.Interval`, e la fine di un turno dopo mezzanotte con la sua data; la pubblicazione rifiutata che dice perché; nessuna migrazione; `main` alla 0.27.0, la 0.26.0 sulla prova. Prima, la 1.57 del 22 novembre 2026: **la fase 4 comincia, il calendario libero e occupato e l'editor dei tour a passi**: il design della fase 4 approvato e due PR su cinque, le schermate del sito dichiarate una volta e l'albero del sito in `/staff/content`; il calendario libero e occupato nel selettore della data, con i tipi che bloccano le ore e una migrazione additiva; l'editor di un tour in sei passi e l'anteprima della sua pagina, con un endpoint del modulo; un Video o un Embed che l'hub non incornicia fermato alla pubblicazione; il primo allineamento dei dati di riferimento sotto il blocco dell'inizializzazione, solo i centri; la fine di un intervallo nel nucleo e il trattino spaziato ovunque; la nota del validatore letta dal pilota sul sito; `main` alla 0.27.0, la 0.26.0 sulla prova. Prima, la 1.56 del 16 novembre 2026: **la fase 3 chiusa, le foto che sono foto e il form che riapre quello che ha salvato**: diciassette PR su diciassette della fase 3, con la tabella delle frequenze che copia le postazioni ATC della divisione, nome, tipo e frequenza, e «Riallinea»; la frequenza delle postazioni nei dati di riferimento, con una migrazione additiva; un documento al posto di una foto fermato alla pubblicazione e tolto dal selettore di un campo foto; il form dal vivo che applica il resto quando manca solo un file da scegliere, e il form generato che riapre quello che ha salvato; il deadlock da solo nel nucleo e un test d'architettura contro le copie di `WriteConflicts`; i blocchi dei tour senza etichette dei numeri; `main` alla 0.26.0, la `0.16.0` sulla prova, e ora la consegna della 0.26.0. Prima, la 1.55 del 15 novembre 2026: **domande e risposte, le etichette dei numeri e il primo giro dei job dopo la pagina**: sedici PR su diciassette della fase 3, con le domande e risposte che hanno un titolo, i numeri e un modo di aprirsi, e le etichette dei numeri dei blocchi di dati, che restano fuori dalla richiesta; il blocco di una sezione del template che arriva alle sue righe; un tasto premuto fuori dal form che applica l'ultima battuta; una risposta sola, con due domande, a «un'altra scrittura ha preso questa chiave?»; il primo giro dei job dopo la pagina di chi ha svegliato l'hub, e il controllo dei voli che scrive la sua riga a ogni giro; `main` alla 0.26.0, la `0.16.0` sulla prova. Prima, la 1.54 del 14 novembre 2026: **la tabella, gli indirizzi che si possono seguire e le parole del browser**: quindici PR su diciassette della fase 3, con la tabella incollata, importata, creata N × M e scritta in una griglia, e il suo stile delle righe; il lotto 3 dei contenuti — un indirizzo che si segue o si rifiuta, la pagina con figlie che non si cancella, il selettore del genitore senza le bozze degli altri, il 409 di due scritture insieme —; il browser che dice le parole del server con la mappa d'errori di zod del nucleo; la diagnostica con il tipo del blocco e le richieste in corso; MapLibre solo dove c'è una mappa; un CSV letto come il testo scritto; i lotti 3, 8 e 10 della revisione chiusi, con il sottotour pulito insieme al suo contenitore; `main` alla 0.26.0, la `0.16.0` sulla prova. Prima, la 1.53 dello stesso giorno: **la larghezza delle foto, la galleria e le pagine dei tour per i piloti**: quattordici PR su diciassette della fase 3, con la larghezza dell'immagine, il tutto schermo e la galleria in tre modi; la pagina di un tour e l'elenco dei tour, il primo codice della fase 6; la mappa delle leg che non aspetta la mappa di base; gli errori detti per quello che sono e l'approvazione legata a ciò che si è letto; il FIR di un permesso nel bootstrap; la conferma che legge l'ultima battuta; `main` alla 0.26.0, la `0.16.0` sulla prova. Prima, la 1.52 del 10 novembre 2026: **l'anteprima in una scheda e l'allineamento nella busta**: dodici PR su diciassette della fase 3, con l'anteprima della bozza in una scheda nuova e l'allineamento dei blocchi accanto a colonna e larghezza; un tasto premuto subito dopo l'ultima battuta salva la bozza con quella battuta; la CI su un'immagine fissata, `ubuntu-24.04`; `main` alla 0.25.0, la `0.16.0` sulla prova. Prima, la 1.51 del 7 novembre 2026: **l'editor prende forma, e il membro collega il suo Discord**: dieci PR su diciassette della fase 3, con sezioni visibili, voci che si chiudono, media più veloci, la pagina scelta nei blocchi, la barra di formattazione e i colori del testo, barra e pannelli, l'altezza dell'interattivo, i link e le foto controllati alla pubblicazione; una select chiusa dice ciò che manda e parla la lingua dello schermo; il collegamento con Discord nel nucleo, con una migrazione additiva; `main` alla 0.24.0, la `0.16.0` sulla prova. Prima, la 1.50 del 5 novembre 2026: **una pagina scritta con Claude si importa nella bozza**: «Importa da Claude» nell'editor, che sostituisce la bozza con Annulla e Ripeti; le regole dell'import; la colonna che dice a chi approva che la bozza viene da un file; una foto rimasta da scegliere fermerà la pubblicazione, con la 3.15; `main` alla 0.22.0, la `0.16.0` sulla prova. Prima, la 1.49 del 4 novembre: **la fase 3 comincia: scaricare le istruzioni per Claude**: «Scarica per Claude» nell'editor, con le istruzioni composte nel browser e le due impronte; la frase `about` di ogni blocco; la pagina dello stile della divisione, che sceglie solo chi raggiunge tutti i dipartimenti; gli indirizzi del sito che chi scrive può leggere, in una lettura sola; `main` alla 0.20.0, la `0.16.0` sulla prova. Prima, la 1.48 dello stesso giorno: **l'audit senza i dati della persona, chi cambia la cura di una riga**: `[NotAudited]` tiene una colonna anche fuori dalle copie dell'audit, e l'indirizzo, il Discord e il timbro di sessione di un membro non ci entrano più; un secondo pseudonimo dopo una cancellazione rifatta, accettato; chi cambia i dipartimenti di una riga — chi ha il dipartimento base liberamente, chi collabora solo i suoi —; la cura che una riga prende dal genitore presa come valore salvato, `RowCare.Adopt`; `main` alla 0.17.0, la `0.16.0` sulla prova. Prima, la 1.47 dello stesso giorno: **la 0.16.0 sulla prova, la data della divisione, le correzioni della revisione**: la 0.16.0 consegnata intera sulla prova; l'ordine della data scelto dalla divisione, in un posto solo sul web e sul server; hub e rotazioni di un tour da file; il registro dei job che tiene un mese e un circuito per famiglia di chiamate a IVAO; le correzioni di Eventi e Training — il tetto delle prenotazioni, l'ATC di un solo evento, chi è cancellato prima del controllo, i nomi di una sessione fino al suo giorno, una data passata, il ban che chiude ciò che è aperto —; il design dell'editor della fase 3 nel piano; `main` alla 0.17.0, la `0.16.0` sulla prova. Prima, la 1.46 del 1 novembre: **la fase 2 chiusa, il pubblico di un blocco, una pagina scritta con Claude**: un blocco dichiara il suo pubblico e le code dello staff non stanno su una pagina per tutti; la libreria dei media con le categorie fisse, senza video; una raccolta creata dalla pagina della news; il MySqlConnector corretto; il rating minimo di un tour scelto dall'elenco; decise e senza codice ancora, una pagina scritta con Claude da importare nella bozza, in testa alla fase 3, e le pagine dei tour, fase 6; `main` alla 0.16.0, la `0.10.5` sulla prova. Prima, la 1.45 del 26 ottobre: **la fase 2 quasi chiusa, chi può si prende la issue, la velocità della prova**: un terzo tester, `gabbosonc31`, e un difetto lo corregge chi è libero; il campo grigio del form generato e le correzioni piccole della prova dello staff, con le prime issue del terzo tester; perché la prova è lenta — Passenger la ferma in 30 s — e i tre tagli del codice, la fotografia della rete oltre il processo, l'avvio senza i modelli dei moduli e il ping che tiene sveglio la prova; `main` alla 0.13.0, la `0.10.5` sulla prova. Prima, la 1.44 del 23 ottobre: **il piano dopo la prova dello staff, la fase 1**: l'elenco di Carmine dopo la prova dell'editor e dei Tour con lo staff, diviso in difetti, domande e funzioni nuove, con l'ordine delle fasi fino alla produzione; la fase 1 fatta — la storia delle versioni con la riga «che cosa è cambiato» proposta dal confronto, e l'editor che non perde più la pagina durante un trascinamento —; `main` alla 0.12.1, la `0.10.5` sulla prova. Prima, la 1.43 del 22 ottobre: **i campi nella versione, l'editor e il form**: riassunto, SEO, collezioni, copertina, file e piè di pagina si pubblicano con la versione, e la posizione di una pagina online la cambia chi può pubblicarla; l'editor che non sovrascrive più un altro redattore, il form che dice sopra di sé i rifiuti senza un campo e prende la versione nuova della riga; `main` alla 0.11.0, la `0.10.5` sulla prova. Prima, la 1.42 del 22 ottobre: **le correzioni della revisione, la 0.10.5 sulla prova**: i lotti 1–10 letti, le correzioni delle major del nucleo e dei quattro avvisi, pubblicati il 22 ottobre; il pubblico legge la versione pubblicata, la sessione ha una durata massima e il logout la chiude ovunque, un grant su una riga elenca solo le sue righe, la cancellazione non lascia tracce nell'audit, il client IVAO non lancia, il limite dei membri su ogni loro verbo; `main` alla 0.10.5, la `0.10.5` sulla prova. Prima, la 1.41 del 21 ottobre: **il limite dei verbi dei membri, la revisione del codice, la 0.10.2**: il limite delle scritture di un membro nel nucleo, per VID, `HubRateLimits.MemberWrites` (0.10.1); la revisione dei difetti di tutto il codice per lotti, dieci lotti letti e i rilievi nelle issue e in avvisi privati; la 0.10.2, le guardie che lasciano l'applicazione per l'accesso del server; `main` alla 0.10.2, la `0.10.0` sulla prova. Prima, la 1.40 del 19 ottobre: **il toast del nucleo, la 0.10.0**: E10r — `Toaster`, il ventiseiesimo dell'elenco chiuso, il toast del nucleo con le sue tre parole tradotte, al posto di quello di Atmosphere — e la 0.10.0, gli eventi completi, sulla prova: M4 è chiusa nel codice tranne il Gate Manager nell'hub; `main` alla 0.10.0, la `0.10.0` sulla prova. Prima, la 1.39 del 19 ottobre: **M4 chiusa nel codice, la fase di test**: E14b — le regole di award, una riga per regola soddisfatta, i PIREP automatici, il riepilogo dei validatori —, E15b — la conservazione di M4b, le prenotazioni della rete accanto al roster, il giro completo di M4b — e il rapporto di chiusura di M4, contato sul codice: M4 è chiusa tranne E10r e il Gate Manager nell'hub; la fase di test e di correzione dopo gli eventi, senza scadenze, con la sicurezza su un'istanza locale e le debolezze segnalate in privato; la 0.9.4, il test della cancellazione che cerca il VID da solo; `main` alla 0.9.4, la `0.9.2` sulla prova. Prima, la 1.38 del 18 ottobre: **il PIREP di supporto, i tempi delle richieste, il Gate Manager nell'hub**: E14a — mandare, verificare e validare il PIREP di supporto, una decisione che si cambia finché nessun award è stato assegnato —, le fasi del nucleo E10w — il banco che fa girare un job adesso e dà sessioni della rete alle sue persone — ed E10x — «questa riga ha dato un award?» —, la 0.9.1, la riga in fondo al footer, la 0.9.2, i tempi delle richieste in `diagnostics/`, accesi anche in produzione, e la 0.9.3, il loro arresto sicuro; il Gate Manager rifatto dentro l'hub, nel modulo Eventi, dopo le altre fasi; `main` alla 0.9.3, la `0.9.2` sulla prova. Prima, la 1.37 del 18 ottobre: **i no-show e i registri, il permesso senza ambito, la produzione decisa**: E13b — i no-show decisi dallo staff, i registri dei controllori e dei piloti, i limiti di chi prenota e non vola, la coda dello staff —, le fasi del nucleo E10u — il permesso tenuto senza un ambito su una riga, anche per una voce di menu — ed E10v — gli scali di una sessione della rete —, la 0.8.1, i file delle lingue che seguono la release, e la 0.9.0, il motto e chi ha costruito il sito nel footer; la produzione su `it.ivao.aero`, un'installazione nuova come vIPI; `main` alla 0.9.0, la `0.9.0` sulla prova. Prima, la 1.36 del 17 ottobre: **le sessioni della rete nel nucleo, le verifiche dopo l'evento, la prova dei collegamenti**: E10t — `INetworkSessionSource`, le sessioni della rete sotto un nome neutro —, E13a — il job `events-after`, chi ha volato, chi ha volato senza prenotare, la presenza nei turni, chi ha coperto, le statistiche e «Ricalcola» —, e la 0.8.0, la prova dei collegamenti ai database del super amministratore, senza nessuno scaricamento; `main` alla 0.8.0, la `0.7.0` sulla prova. Prima, la 1.35 del 17 ottobre: **il roster ATC, M4c chiusa, i tour sul nucleo**: E11b ed E12 — la proposta del roster, la correzione dello staff, la pubblicazione, le mail dei turni, la cessione —, E17 — le attività degli eventi in presenza e la conservazione breve —, le fasi del nucleo E10p ed E10s, E4d e i tour sul lettore dei nomi e su `ContractVersion`, i FIR in più pezzi; `main` alla 0.7.5, la `0.7.0` sulla prova. Prima, la 1.34 del 16 ottobre: **gli eventi in presenza, le postazioni ATC e due correzioni**: E16 — le domande e l'iscrizione di un evento in presenza, con le liste che ricevono dati e la pagina che scrive le parole —, E11a — le postazioni ATC di un evento sul FIR della directory e la disponibilità dei controllori —, A13f, la formazione sul lettore dei nomi, ed E10q, il Pkcs corretto per gli avvisi del 13 ottobre; `main` alla 0.7.0, la `0.6.0` sulla prova. Prima, la 1.33 del 12 ottobre: **gli slot privati, «Duplica», la cancellazione negli eventi e sette pezzi del nucleo**: E7 ed E8b — gli slot privati generati dalle capacità degli scali, il volo collegato, «Duplica», l'eraser degli eventi, la testa della pagina di un evento, e M4a chiusa nel repository —, E4c, e le fasi del nucleo E10i–E10o: il grant su una riga nel guardiano, i job che recuperano con `/api/jobs/run`, le parole delle liste e i titoli delle schede, il `Dialog` del nucleo, `MemberNames`, `[ErasedWith]` nell'audit delle righe già cancellate, un campo che dice il suo nome; e la 0.6.7, l'indirizzo di ritorno dopo l'accesso; `main` alla 0.6.7, la `0.6.0` sulla prova. Prima, la 1.32 del 10 ottobre: **le prenotazioni dei piloti**: E6a ed E6b — prenotare uno slot pubblico o una rotazione intera, ritirare, «togli» dello staff, `/events/mine`, il promemoria del giorno prima —, con E10h del nucleo sotto, il membro che ritira cancellando la riga che lo riguarda; e la 0.6.6, il client NOAA sull'orologio del nucleo, dopo un test che scadeva il 9 ottobre; `main` alla 0.6.6, la `0.6.0` sulla prova. Prima, la 1.31 del 7 ottobre: **gli slot pubblici, l'esportazione per il Gate Manager e due pezzi del nucleo**: E5 — gli slot di un evento caricati da una tabella con le rotazioni, la loro lista sulla pagina per scalo, l'esportazione delle prenotazioni con un token personale e la versione del suo contratto —; E4b, chi è online sugli scali che una schermata chiede, con una lettura della rete al minuto per tutti; E10g, la versione di un contratto con un programma esterno nel nucleo (`ContractVersion`); `main` resta alla 0.6.5, la `0.6.0` sulla prova. Prima, la 1.30 del 6 ottobre: **gli eventi pubblici e quattro correzioni del nucleo**: E3b ed E4 — pubblicare un evento, il calendario, la ricerca, i file, le pagine `/events` e le rotte del FOD —, con le regole di «Pubblica», le cinque letture del pubblico, i tipi che un evento sceglie e la fase del nucleo E4b decisa; l'inizializzazione sotto un blocco del database (0.6.3), la striscia «In rete adesso» senza l'ora e senza «qui» (0.6.2), il cartellino della ricerca con la parola del modulo (0.6.4), l'anteprima dell'editor che non resta più vuota (0.6.5); A13d del training; `main` alla 0.6.5, la `0.6.0` sulla prova)
**Autore:** Carmine (IT-DIV), con supporto Claude
**Stato:** architettura, catalogo moduli (§9), contratti (§9.7), **meccanismi generici** (§16) e **modello unico dei contenuti** (§9.3) decisi; restano aperte solo le voci di §15 (per lo più informazioni da recuperare). **M0 è chiusa** (F0–F9, tag `v0.1.0-m0`): le fondamenta e la spina dorsale generica di §16 esistono e sono dimostrate end-to-end, come §16.15 chiedeva. **M1 ha design e piano di implementazione** (`03-design-m1.md` e `04-piano-implementazione-m1.md`, 5 set 2026): perimetro, set dei blocchi e convenzioni decisi, tredici fasi G0-G12 più la mezza G11a; **sono chiuse tutte**, e la chiusura è contata in `decisions/2026-09-07-m1-review.md`. **M2, i tour, è chiusa** (T0–T20c, `05-design-m2.md` e `06-piano-implementazione-m2.md`), contata in `decisions/2026-09-25-m2-review.md`. **M3, il training, è chiusa** (A0–A12d, scritta da `dalberone`: `07-design-m3.md` e `08-piano-implementazione-m3.md`; l'ultima, A12d, unita il 30 set 2026 con la #191), contata in `decisions/2026-09-30-m3-review.md`; dopo la chiusura **le correzioni della prova sul banco**, A13a–A13c (#196, #197, #201, 30 set 2026, piano 1.27); **A12c**, l'archivio di PATS, resta fuori finché non si conosce il significato dei codici (§15 punto 7). **M4 (Events) ha il design** (`09-design-m4.md`, #180, deciso da Carmine il 29 set 2026): tre blocchi, M4a, M4b, M4c; **la fase E0 è unita** (#184, 29 set 2026: le note di §17 e `10-piano-implementazione-m4.md`), **e la E1 anche** (#200, 30 set 2026, piano 1.27: i quattro tipi degli eventi nel calendario e l'ED sul banco); **al 6 ott 2026 (piano 1.30) sono unite 14 fasi su 29**: E2, E2b, E3a, E3b ed E4 del modulo, e tutte le fasi del nucleo di M4b (E10a–E10f, E15a); in più **E4b**, una fase del nucleo nuova (chi è online sugli scali di un evento, #226); **al 7 ott 2026 (piano 1.31) sono 15 su 29**, con E5 (gli slot pubblici e l'esportazione, #228), più E4b ed E10g (la versione di un contratto nel nucleo, #230), nate dopo quel conto e unite; il prossimo passo del modulo è E6a, e le fasi che restano vanno in fila. **Al 10 ott 2026 (piano 1.32) sono 17 su 29**, con E6a ed E6b (le prenotazioni dei piloti, #233 e #240), più E10h del nucleo (#232); ~~il prossimo passo del modulo è E7~~. **Al 12 ott 2026 (piano 1.33) sono 19 su 29**, con E7 (gli slot privati, #246) ed E8b («Duplica», la cancellazione, il giro di M4a, #249): **M4a è chiusa nel repository**, resta E9, fuori; più E4c (#242) e le fasi del nucleo E10i–E10o (#237, #239, #238, #250, #252, #251, #254), nate dopo quel conto e unite; aperte E16 (#255) ed E11a (#256). **Al 16 ott 2026 (piano 1.34) sono 21 su 29**, con E16 (domande e iscrizione, #255) ed E11a (postazioni e disponibilità, #256), più E10q del nucleo (#265); aperte E10p (#261), E4d (#263), E11b (#262), E12 (#268), E10s (#269). **Al 17 ott 2026 (piano 1.35) sono 24 su 29**, con E11b (#262), E12 (#268) ed E17 (#271): **M4c è chiusa**; più E4d, E10p ed E10s; aperte E10t (#277) ed E13a (#278). **Al 17 ott 2026 (piano 1.36) sono 25 su 29**, con E13a (le verifiche dopo l'evento, #278), più E10t del nucleo (#277), nata dopo quel conto; aperta E13b (#283). **Al 18 ott 2026 (piano 1.37) sono 26 su 29**, con E13b (i no-show, i registri e i limiti, #283), più E10u (#288) ed E10v (#291) del nucleo, nate dopo quel conto; aperte E14a (#289) ed E14b (#293). **Al 18 ott 2026 (piano 1.38) sono 27 su 29**, con E14a (il PIREP di supporto, #289), più E10w (#300) ed E10x (#299) del nucleo, nate dopo quel conto; aperte E14b (#293) ed E15b (#301, l'ultima, con il rapporto di chiusura di M4); E10r affidata a `dalberone` (#266); poi i test sulla prova e, in parallelo, il design del Gate Manager dentro l'hub (nota `2026-10-18-il-gate-manager-nell-hub`). **Al 19 ott 2026 (piano 1.39) sono 29 su 29**, con E14b (le regole di award, #293) ed E15b (la conservazione di M4b e il giro completo, #301): **M4 è chiusa nel codice tranne E10r** (il toast del nucleo, issue #266, affidata a `dalberone`) **e il Gate Manager nell'hub** (una fase nuova, dal suo design), contata in `decisions/2026-10-17-m4-review.md`; **dal 19 ott 2026 (piano 1.40) anche E10r è unita** (il toast del nucleo, #308): resta il Gate Manager; restano fuori E9 (i test sulla prova, il primo evento vero, lo spegnimento di `ivao-booking`) e i due punti della consegna (il log binario, l'operazione pianificata). **Poi la fase di test e di correzione** (nota `2026-10-18-la-fase-di-test`, §13), poi la produzione. **Dentro la fase, la revisione dei difetti di tutto il codice per lotti** (nota `2026-10-20-la-revisione-del-codice`, piano 1.41): **dal 21 ott 2026 tutti e dieci i lotti sono letti**, i rilievi verificati dal master sono nelle issue #317–#334 e in avvisi privati, e li corregge il proprietario. **Il 22 ott 2026 (piano 1.42) le prime correzioni sono sulla prova con la 0.10.5**: le major del nucleo (#317, #318, #323, #324, #329) e i quattro avvisi del nucleo, pubblicati quel giorno; restano le correzioni di `dalberone` (Eventi e Training) e i minori. **Lo stesso giorno (piano 1.43) sono in `main`** le due major del web (#330 e #331, 0.10.6) e i campi fuori dalla versione (la 2 di Carmine, 0.11.0), non ancora sulla prova. **M4 la scrive `dalberone`, tutta**, fasi del nucleo comprese (nota `2026-09-30-m4-al-collaboratore`, decisa da Carmine in chat il 30 set 2026). Le sezioni marcate ⚠️ richiedono ancora una decisione

**Changelog 1.69** (29 dic 2026, dopo il merge di #601): **i parcheggi degli aeroporti, dal sector file allo staff eventi; una chiamata esterna finisce
sempre**. Cinque PR unite fra il 28 e il 29 dicembre: la [#597][d169a], la [#598][d169b], la [#599][d169c], la [#600][d169d] e la
[#601][d169e], dopo la #596 (il piano 1.68). Una migrazione additiva, `AddStands` (Eventi).

- **La fase 8.2b è chiusa** ([#598][d169b], nucleo, nota `2026-12-26-i-parcheggi-dal-sector-file`), cominciata dopo che Carmine ha scritto
  all'AOD: **`IStandSource`** (`Core/Ivao/`) legge i parcheggi di un aeroporto dall'indirizzo di `division.json → standData.url`, e dice ogni
  riga lasciata fuori con il motivo. Sui file veri i numeri sono quelli del design, 1.673 righe in 52 file: 1.668 parcheggi e cinque righe
  fuori, quelle già note. Una scrittura in più di quelle misurate dal design: le 12 righe di LIRZ hanno la longitudine con i gradi a due
  cifre, e il lettore le accetta quando ci sono i punti. Nessuna riga dei file veri è nel repository.
- **La fase 8.3 è chiusa** ([#600][d169d], schermate approvate da Carmine il 29 dic, «Vanno bene»): l'area **`EventGates`** con i suoi quattro
  grant, `evt_stands` ed `evt_aircraft_sizes`, e la pagina `/staff/events/stands`: l'elenco, «Aggiorna dal sector» che prima mostra e poi
  scrive, la tabella da scaricare e da incollare, le dimensioni degli aerei. Le lettere A–F, da ricontrollare nel design (§13), sono lette in
  EASA CS-ADR-DSN Issue 7. La revisione del master ha trovato otto difetti nelle pagine, corretti prima del merge: il più serio, un campo
  che mostrava un aeroporto mentre la tabella andava a un altro.
- **Una chiamata a un servizio esterno finisce sempre** ([#599][d169c], nucleo, nota `2026-12-29-il-limite-di-una-chiamata-esterna`, decisa
  da Carmine in chat il 29 dic, «60 s per tutti»): il totale di 30 secondi del gestore standard finiva all'arrivo delle intestazioni, e un
  servizio che si bloccava a metà del corpo era aspettato per sempre. Trovato scrivendo la 8.2b, riprodotto su sei client su sei, mai visto
  in produzione. Cambia la scelta del 21 ottobre (piano 1.42), «nessun client ha un tempo suo» (§10, §16 punto 19).
- **`main` è alla 0.30.0** ([#597][d169a], aperta dal master per la regola del piano 1.53): la useranno anche le fasi 8.4–8.7 fino alla prossima
  consegna. Sulla prova resta la 0.29.0.
- **Tre test d'integrazione non dipendono più dall'ordine delle classi** ([#601][d169e]): rossi solo nella suite intera in locale, verdi in
  CI. Un quarto, che poteva cadere per la stessa ragione, è corretto con la stessa riga.
- ⚠️ **Per la consegna**: `config/division.json` cambia due volte, `standData` e i grant di `EventGates`, e va caricato con il pacchetto; senza,
  la pagina dei parcheggi la vede solo chi ha tutto. Subito dopo si prova «Aggiorna dal sector» sulla prova: con la fonte vera non è mai
  stato premuto, e non si sa se quel server raggiunge l'indirizzo di GitHub.
- **Da fare a parte, nel nucleo**, quando Carmine vuole: sul telefono la barra laterale del back office parte aperta e prende mezzo schermo, e i
  numeri di pagina di `DataList` sporgono a destra, su ogni lista dello staff; le letture di aeroporti e tipi di aereo mentre si scrive, e
  `saveFile`, hanno una copia nel modulo Eventi e il loro posto è `web/src/shared`.
- **Che cosa viene dopo**: la **8.4**, le assegnazioni dei gate, le chiusure e i conflitti (`AddStandAssignments`); poi la 8.5 e la 8.6 insieme.
- **Non verificato**: la pagina con un capo di FIR vero (i test d'integrazione ne hanno due inventati); un foglio di calcolo vero che apre la
  tabella scaricata; un corpo bloccato sui servizi veri; e quello che resta del piano 1.68 sulla prova.
- **Restano aperte**: come nel piano 1.67.
- **Toccati:** intestazione (Versione), §4.1 (`standData`), §9.2 riga `events`, §10 (la riga nuova «Parcheggi degli aeroporti», e l'API IVAO), §13 riga M4, §16
  punti 6 e 19; `09-design-m4.md` §6.1, §6.2, §7.2, §12; `HANDOFF.md`.

[d169a]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/597
[d169b]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/598
[d169c]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/599
[d169d]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/600
[d169e]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/601

**Changelog 1.68** (27 dic 2026, dopo il merge di #595): **la 0.29.0 sulla prova, con il nuovo elenco degli eventi e il FIR di un aeroporto**. Due PR
unite il 26 dicembre, la [#594][d168a] e la [#595][d168b], dopo la #593 (il piano 1.67). Nessuna migrazione oltre a quella del piano 1.67.

- **La fase 8.1 è chiusa** ([#594][d168a], design `15-design-fase-8.md` §7; aspetto approvato da Carmine il 26 dic sulle schermate):
  `/events` si apre con il prossimo evento in grande e gli altri a schede, con gli slot liberi, «Cercansi controllori» e «Solo i miei»; il
  calendario è una seconda scheda dell'indirizzo, e un link di prima lo apre ancora. Gli slot liberi hanno tre risposte: un numero, zero (gli
  slot da venire sono tutti presi), niente (prenotazioni non aperte, o nessuno slot da venire).
- **La fase 8.2a è chiusa** ([#595][d168b], nucleo, nota `2026-12-26-il-fir-di-un-aeroporto`): `IAirportDirectory` dice il FIR di un aeroporto
  (§10, «Dati di riferimento IVAO»). La nota lo voleva nel §16, che però non ha un punto sulle rubriche.
- ⚠️ **La rete non dice il FIR di ogni aeroporto**: sull'istantanea del 9 settembre manca a 128 dei 221 italiani, quasi tutti campi di volo,
  eliporti e basi dismesse. Fra i 52 con i parcheggi nel sector file manca solo a LINL. Su quegli scali lo staff dei FIR non potrà assegnare
  gate, e lo farà l'ED: è la regola della nota, e la decisione regge. Vale per la fase 8.3.
- **La 0.29.0 è sulla prova dal 27 dic**: 112 file, contro la 0.28.3; il runtime è lo stesso (.NET 10.0.16) e `config/` non cambia. Oltre alle due PR
  porta la #590 e la #592 (piano 1.67). `/api/version` dice 0.29.0, commit `665627ea`, `/health` è `Healthy`, i 185 file pubblici sono
  identici a quelli del pacchetto; home, tour, eventi e training si aprono da visitatore senza errori. ⚠️ Con la migrazione `AddBanChain`
  vale adesso l'avviso del piano 1.67: tornare alla 0.28.3 fa rispondere 409 a chi banna un membro già bannato una volta.
- **La release con la CI nuova è provata**: `v0.29.0` verde al primo tentativo in 24 minuti, con smoke e giro (il piano 1.66 la dava per non
  verificata).
- **Che cosa viene dopo**: la **8.2b** (la lettura dei parcheggi, nel nucleo), quando Carmine ha scritto all'AOD della licenza del sector
  file; poi la 8.3.
- **Non verificato**: l'elenco nuovo sulla prova con eventi veri, perché non ce n'è nessuno pubblico in arrivo; la colonna nuova dei ban nel
  database della prova, che da fuori non si vede; le pagine della 0.29.0 da loggato; quanto pesano le due query nuove di `/events` con un
  evento molto grande; il guadagno della 0.28.3 sui risvegli, ancora da leggere in `starts.txt`.
- **Restano aperte**: come nel piano 1.67.
- **Toccati:** intestazione (Versione), §9.2 riga `events`, §10 riga «Dati di riferimento IVAO», §13 riga M4; `09-design-m4.md` §7.1; `HANDOFF.md`.

[d168a]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/594
[d168b]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/595

**Changelog 1.67** (26 dic 2026, dopo il merge di #592): **la fase 8 passa alle sessioni di Carmine, con il suo design approvato; due ban insieme ne danno
uno**. Quattro PR unite il 26 dicembre: la [#589][d167a], la [#591][d167b], la [#590][d167c] e la [#592][d167d], dopo la #588 (il piano 1.66).
Una migrazione additiva, `AddBanChain` (Training).

- **Il lavoro di `dalberone` passa a noi** (Carmine, in chat al master il 26 dic: «Possiamo farle noi invece che dalberone?», poi «Sì,
  tutto»), perché il suo lavoro è fermo dal 18 novembre. Le PR #534 e #535
  le finisce una sessione di lavoro, su rami nuovi che partono dai suoi, con i suoi commit a suo nome; la fase 8 comincia dal design.
  `dalberone` è avvisato ([sulla #534][d167e]) e, se torna, può riprendere dal codice della fase 8.
- **Il design della fase 8** ([#589][d167a], `15-design-fase-8.md`, **approvato** da Carmine il 26 dic, «Approvo tutto»), con quattro note:
  - **i parcheggi** vengono dal sector file della divisione su GitHub, letti e mai messi nel repository; dimensioni, compagnie e chiusure
    le scrive lo staff (`2026-12-26-i-parcheggi-dal-sector-file`);
  - **i gate li propone il sistema e li conferma lo staff**: l'ED su ogni scalo, lo staff dei FIR sugli scali del suo FIR, con un'area nuova,
    `EventGates`; il pilota vede il gate confermato da 48 ore prima e non lo sceglie (`2026-12-26-chi-assegna-i-gate-e-dove-stanno`);
  - **il tabellone** `StandBoard` è un componente del modulo Eventi (`2026-12-26-il-tabellone-dei-gate`);
  - **il FIR di un aeroporto** lo dirà `IAirportDirectory` (`2026-12-26-il-fir-di-un-aeroporto`);
  - **`/events`** si apre con il prossimo evento in grande, poi le schede con gli slot liberi, «Cercansi controllori» e «I miei eventi»; il
    calendario sta in una seconda scheda.
  Otto PR, 8.1–8.7. **La 8.1 (l'elenco) e la 8.2a (il FIR) sono cominciate il 26 dic**; la 8.2b (la lettura dei parcheggi) parte quando
  Carmine ha scritto all'AOD, perché il repository del sector non dichiara una licenza.
- **Due ban dello stesso membro nello stesso istante** ([#590][d167c], la issue #434 **chiusa**, al posto della #534; nota
  `2026-12-26-la-catena-dei-ban`, decisa da Carmine il 18 nov): ne resta uno, con una mail; il secondo risponde 409. ⚠️ **Per la
  consegna**: tornare al pacchetto precedente dopo `AddBanChain` fa rispondere 409 a chi banna un membro che ha già avuto un ban, finché
  non si rimette il pacchetto nuovo.
- **I form figli di un evento** ([#592][d167d], la issue #444 **chiusa**, al posto della #535): «Salva» ed «Elimina» solo a chi può
  scrivere quella riga, detto dal server con le azioni dell'evento. Un test per ogni permesso da solo.
- **`main` è alla 0.29.0** ([#591][d167b]): la catena dei ban porta una migrazione, quindi la prossima consegna è una MINOR. Aperta dal
  master per la regola del piano 1.53; la stessa versione prende le prime fasi della 8. Sulla prova resta la 0.28.3.
- **La CI senza browser per i documenti è provata**: 12 minuti la #588 e 15 la #589, con smoke e giro saltati (il piano 1.66 lo dava per non
  verificato). Resta da vedere la release con la CI nuova.
- **Non verificato**: il riempimento della catena dei ban su una copia dei dati veri; il ritorno al pacchetto precedente, dedotto dal
  codice; i form in sola lettura guardati in un browser.
- **Restano aperte**: nessuna PR; le issue #409 (`gabbosonc31`) e #320. Della fase 5 nei moduli (il calendario libero e occupato nelle date
  di Training ed Eventi, la fine calcolata dalla durata) non si è deciso chi la scrive.
- **Toccati:** intestazione (Versione), §4.1 (`standData`), §8.3 (`StandBoard`), §9.2 righe `events` e `training`, §13 riga M4, §15 punto 12;
  `09-design-m4.md` §0.2, §1.5, §6.1, §6.2, §7.1, §7.2, §7.4, §8.3, §12, §14; `HANDOFF.md`.

[d167a]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/589
[d167b]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/591
[d167c]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/590
[d167d]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/592
[d167e]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/534#issuecomment-8091545567

**Changelog 1.66** (25 dic 2026, dopo il merge di #587): **la CI in parallelo, e i documenti senza browser**. Una PR unita il 25
dicembre, la [#587][d166a], dopo la #586 (il piano 1.65). Nessun codice dell'hub e nessuna migrazione.

- **La CI in parallelo** ([#587][d166a], nota `2026-12-25-la-ci-in-parallelo`, caso (c), decisa da Carmine in chat, «Vai»):
  `build-test` durava circa un'ora (mediana 61–64 minuti da inizio novembre), con tutti i passi in fila. Dei 47 minuti del giro di
  `main` del 24 dicembre, 33 erano il giro sull'API vera, e 19 di quelli un test solo, `events-m4b-round`, che aspetta davvero la fine
  di un evento di un quarto d'ora. Ora il giro è un lavoro a parte, in due parti che corrono insieme (§11.2).
- **I tempi misurati**: 22 minuti la PR #587 e 22 il primo giro di `main` (la nota ne stimava 25). Il limite di sotto è il test lungo.
  Build, test e pacchetto, senza lo smoke, sono fra 12 e 14 minuti: tanto dovrebbe chiedere una PR di soli documenti interni, e non i 10
  stimati dalla nota.
- **I documenti senza browser**: una PR che tocca solo `docs/internal/` non fa né smoke né giro. `main` e i tag eseguono sempre tutto.
- **Non verificato**: il salto del browser su una PR vera, che si vede per la prima volta su quella di questo piano; la release con la CI
  nuova, al prossimo tag. ⚠️ Lo smoke `gallery.spec.ts:165` è stato rosso una volta sulla #587 e verde al secondo tentativo: la causa non
  è stata cercata.
- **Restano aperte**: come nel piano 1.65.
- **Toccati:** intestazione (Versione), §11.2; `HANDOFF.md`.

[d166a]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/587

**Changelog 1.65** (25 dic 2026, dopo il merge di #585): **la 0.28.3 sulla prova, e la copertura ATC senza etichette**. Una PR
unita il 24 dicembre, la [#585][d165a], dopo la #584 (il piano 1.64). Nessuna migrazione.

- **La 0.28.3** ([#585][d165a], chiesta da Carmine in chat, «Sì, preparala»): una PATCH, solo il numero. Rispetto alla 0.28.2 porta la
  #583, il delegato di un endpoint compilato alla sua prima chiamata (piano 1.64); il resto sono test e documenti. La release sul tag
  `v0.28.3` è verde al primo tentativo.
- **La consegna** (25 dic): 13 file su 618, contro la 0.28.2: le DLL dell'hub con i loro file di supporto e l'indice dei file statici.
  Il runtime è lo stesso (.NET 10.0.16) e `config/division.json` non cambia. Sulla prova `/api/version` dice 0.28.3, commit `253a2d17`,
  `/health` risponde, e i 185 file pubblici della release letti dal sito sono identici, byte per byte. La home, i tour, gli eventi e il
  training si aprono da visitatore, con le loro richieste tutte a 200.
- **La copertura ATC non prende etichette** (la issue [#518][d165b], **chiusa** senza codice; nota
  `2026-12-24-le-etichette-della-copertura-atc`, decisa da Carmine: [«Sì, nessuna etichetta»][d165c]): in `events.atcCoverage` i numeri
  sono una serie per evento, ognuno dentro una frase con il suo plurale, come nei blocchi dei tour (#526, piano 1.56). Prende il posto
  del sì del 14 novembre sulla #511. La domanda di `dalberone` aspettava dal 18 novembre: il master l'ha portata a Carmine il 24
  dicembre.
- ⚠️ **Trovato sulla prova**: `/training` non dice il suo nome nel titolo della scheda (si legge solo il nome della divisione), come la
  #382 già corretta per i tour. Non è della 0.28.3, e non ha ancora una issue.
- **Non verificato**: il guadagno della #583 sul server (`first answer at` meno `ready in` in `starts.txt`, prima e dopo il 25
  dicembre); le pagine della 0.28.3 da loggato; «Menu» su telefoni veri, su schermi touch, su Safari e su Firefox.
- **Restano aperte**: le PR #534 e #535 di `dalberone`, ferme dal 26 novembre; la prossima è la **fase 8**, di `dalberone`; le issue
  #444, #434 (`dalberone`), #409 (`gabbosonc31`), #320.
- **Toccati:** intestazione (Versione), §2.5 riga di Passenger, §11.3 punto 1, §13 (la prova e `main`), §16 (le etichette dei numeri);
  `12-design-editor-fase-3.md` §5.7; `test/velocita-del-sito.md` §6; `HANDOFF.md`.

[d165a]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/585
[d165b]: https://github.com/SkyMistery/Ivao-Italy-Hub/issues/518
[d165c]: https://github.com/SkyMistery/Ivao-Italy-Hub/issues/518#issuecomment-8028932277

**Changelog 1.64** (22 dic 2026, dopo il merge di #583): **la prima richiesta di un processo prepara un endpoint, non tutti**. Una PR unita il 22 dicembre, la
[#583][d164a], dopo la #582 (il piano 1.63). Nessuna migrazione.

- **I delegati degli endpoint alla prima chiamata** (la issue [#401][d164b], **chiusa**; nota `2026-12-22-i-delegati-degli-endpoint-alla-prima-chiamata`,
  caso (c), decisa da Carmine: [«Solo A, togli B»][d164c]). Il pezzo più grosso di quello che segue «pronto» non era dentro le richieste:
  ASP.NET costruisce la tabella delle rotte nella prima, prima della pipeline, e compilava il delegato di **tutti** gli endpoint per
  rispondere a uno. Ora ogni delegato si compila alla prima chiamata del suo endpoint (`DeferredEndpoints`, in `src/IvaoHub.Core`, sull'API
  pubblica `RouteHandlerServices.Map`); i metadati si leggono ancora tutti con la tabella, quindi autorizzazione, limiti e OpenAPI non
  cambiano. Il master ha confrontato i metadati di ogni endpoint con e senza il cambio: identici.
- **Misurato sul banco** (pacchetto pubblicato, linux-x64, una CPU, mediane, contro `main`): prima risposta 1,63 → **1,18 s**, home anonima
  in parallelo 0,88 → **0,41 s**, fra «pronto» e la pipeline 0,55 → **0,08 s**. I tempi delle richieste in sé non cambiano.
- ⚠️ **Un endpoint si scrive come prima**, con `MapGet`, `MapPost`, `MapPut`, `MapDelete`: sotto il namespace `IvaoHub` sono già quelle del
  nucleo, che vincono su quelle del framework. `MapPatch` e `MapMethods` non ci sono: chi ne ha bisogno le aggiunge lì, e
  `DeferredEndpointsTests` è rosso, col nome dell'endpoint, se uno sfugge. Lo stesso test crea i delegati di tutti, perché un handler che
  ASP.NET rifiuta ora romperebbe solo la propria richiesta, e non più la prima di chiunque.
- **Misurati e scartati**: i resolver dell'iniezione delle dipendenze non compilati (`DisableDynamicEngine`, ~0,1 s, un interruttore non
  documentato di .NET; si riprende se i numeri del server lo giustificano), il Request Delegate Generator, il ReadyToRun composito (un file
  da 135 MB a ogni consegna), le opzioni di crossgen e quelle del JIT.
- **Non verificato**: il guadagno sul server, **stimato** in 1–1,5 s su un risveglio di ~8 s. Lo dirà `starts.txt` dopo una consegna:
  `first answer at` meno `ready in`, prima e dopo.
- **La versione**: `main` resta 0.28.2 nel numero, con la #583 sopra; una consegna è una PATCH, la **0.28.3**, quando Carmine la chiede.
- **Restano aperte**: le PR #534 e #535 di `dalberone`, ferme dal 26 novembre; la prossima è la **fase 8**, di `dalberone`; le issue
  #518, #444, #434 (`dalberone`), #409 (`gabbosonc31`), #320.
- **Toccati:** intestazione (Versione), §2.5 riga di Passenger, §11.3 punti 1 e 9, §13 (`main`); `test/velocita-del-sito.md` §3.3, §4 (C4)
  e §6; `HANDOFF.md`.

[d164a]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/583
[d164b]: https://github.com/SkyMistery/Ivao-Italy-Hub/issues/401
[d164c]: https://github.com/SkyMistery/Ivao-Italy-Hub/issues/401#issuecomment-7963137752

**Changelog 1.63** (22 dic 2026, dopo il merge di #581): **la 0.28.2 sulla prova, e i test con l'orologio spostato che fermano i
job del loro host**. Due PR unite il 22 dicembre, la [#580][d163a] e la [#581][d163b], dopo la #579 (il piano 1.62). Nessuna
migrazione.

- **La 0.28.2** ([#580][d163a], chiesta da Carmine in chat, «Sì, prepara la 0.28.2»): una PATCH, solo il numero. Rispetto alla 0.28.1
  porta la #578, la barra del sito che si chiude in «Menu»; il resto sono test e documenti.
- **La release, rossa e poi verde**: il primo tentativo sul tag `v0.28.2` è caduto su un test su 2684,
  `TourTests.TheReleaseJobMakesAReadyTourPublicWithoutWritingIt`, e non ha pubblicato niente. Il codice era quello già verde sulla
  #580, e la causa era in un test (sotto): i passi falliti sono stati rilanciati sullo stesso tag, con il sì di Carmine («Rilancia la
  release»), e la release è uscita verde. Il tag non si è mosso.
- **La consegna** (22 dic): 109 file su 618, contro la 0.28.1. Il runtime è lo stesso (.NET 10.0.16), quindi il pacchetto è dei soli
  file cambiati; `config/division.json` non cambia. Sulla prova `/api/version` dice 0.28.2, commit `be364259`, `/health` risponde, e i
  95 file pubblici del pacchetto letti dal sito sono identici, byte per byte, a quelli della release. A 390 px la barra è il marchio e
  «Menu», che si apre con le voci, la ricerca, la lingua, il tema e l'accesso; a 1440 px è la riga intera.
- **I test con l'orologio spostato** ([#581][d163b]; nessuna nota, solo test). ⚠️ **Il Quartz di un host di test segue l'orologio vero,
  ma i suoi job leggono `IClock`**: `SessionLifetimeTests` sposta l'orologio del suo host avanti di ore e non metteva in pausa niente;
  acceso alle 13:30:00, il suo job dei tour ha scritto in `hub_jobs_log` una partenza nel futuro, nel database che tutte le classi
  condividono, e il giro di `TourTests` tre minuti dopo ha contato da lì e non ha trovato niente. È la famiglia della #576 (piano 1.62),
  dall'altra parte: là il job vero cambiava i dati del test, qui rovina quelli di un'altra classe. **Ora l'orologio spostabile è uno solo**
  (`MovableClock`, costruttore privato) **e si ottiene solo con un host che ha tutti i job in pausa**; la pausa è quella che
  `ScheduledJobsTests` aveva già, condivisa in `PausedJobs`. Lo usano `SessionLifetimeTests` ed `EventsLifeTests`, le sole due classi che
  spostano l'orologio di un host. Riprodotto dalla sessione con il job a ogni secondo: rosso senza la pausa, verde con.
- **Non verificato**: le pagine della 0.28.2 sulla prova da loggato; «Menu» su telefoni veri, su schermi touch, su Safari e su Firefox;
  la traduzione, che sulla prova aspetta la chiave. Da tenere d'occhio, causa non cercata:
  `EventsActivitiesTests.ASeatGivenBackWhileItsMemberWithdrawsIsNotFound`, rosso una volta in locale con la suite divisa in quattro
  processi (una richiesta ferma 12 secondi, il test ne aspetta 10), verde da solo e in CI.
- **Restano aperte**: le PR #534 e #535 di `dalberone`, ferme dal 26 novembre; la prossima è la **fase 8**, di `dalberone`; le issue
  #518, #444, #434 (`dalberone`), #409 (`gabbosonc31`), #401, #320.
- **Toccati:** intestazione (Versione), §13 (la prova, `main`); `HANDOFF.md`.

[d163a]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/580
[d163b]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/581

**Changelog 1.62** (19 dic 2026, dopo il merge di #578): **la barra del sito che si chiude in «Menu» dove la riga non ci sta, e il
test di `events-after` che ferma il suo job**. Due PR unite il 19 dicembre, la [#577][d162a] e la [#578][d162b], dopo la #575 (il piano
1.61). Nessuna migrazione.

- **La barra del sito sul telefono** ([#578][d162b], chiude la [#381][d162c]; nota `2026-10-24-il-menu-del-sito-sul-telefono`,
  proposta da `gabbosonc31`, decisa da Carmine il 31 ottobre, «si, A», [il commento][d162d]). La barra era una riga sola senza una
  forma stretta: sotto i 1347 px circa la pagina scorreva di lato e «Accedi con IVAO» non si vedeva. **Ora, dove la riga non ci sta,
  la barra diventa il marchio e un pulsante «Menu»** con il `DropdownMenu` di Atmosphere: le stesse voci della barra (una voce con
  figli è un sottomenu), poi la ricerca, la lingua, il tema, «Staff» se tocca e l'accesso o l'uscita. **Il passaggio è misurato, non
  a una larghezza fissa** (`useFoldsWhenTheRowDoesNotFit` in `Chrome.tsx`, un `ResizeObserver`): la larghezza che serve dipende
  dalle voci che scrive lo staff e dalla lingua, e a 1024 px oggi la riga ci sta in inglese senza accesso e non in italiano.
  **Nessun componente nuovo**: l'elenco chiuso resta di ventisei (§8.3). La scelta della lingua, che la barra e il menu usano
  entrambi, esce da `LocaleSwitcher` in `shared/ui/localeChoice.ts` (`useLocaleChoice`), per non scriverla due volte; una chiave
  nuova, `nav.menu`. Gli scostamenti dalla strada A sono scritti nella nota, §7: la ricerca nel menu, la lingua come scelta a codici,
  il pulsante alto `h-10`.
  - **La issue presa dalla sessione di Carmine** il 19 dicembre (nota `2026-10-23-chi-puo-prende-la-issue`): era assegnata a
    `gabbosonc31`, il suo ramo `fix/site-header-phone` aveva solo la nota, ferma dal 24 ottobre; la PR porta la sua nota con il suo nome.
  - ⚠️ **`toggleTheme(theme?)` di Atmosphere prende ogni argomento come il tema da mettere**: passato a `onSelect` di una voce di
    menu, l'evento diventava il tema («[object CustomEvent]» in `localStorage`, la pagina senza classe del tema, il menu che non si
    riapriva). Trovato a schermo sull'hub vero, non dai test; corretto con `onSelect={() => toggleTheme()}` e un test unitario.
  - **Verificato**: unità e 9 prove e2e (375 px senza scorrimento di lato, l'accesso dal menu, un sottomenu, il passaggio avanti e
    indietro), la CI completa, e la prova a schermo sul banco con l'API vera e MariaDB a 375, 768, 1024, 1280 e 1920 px, con e senza
    accesso, chiaro e scuro, italiano e inglese, e la tastiera. **Non verificato**: telefoni veri e schermi touch, Safari e Firefox.
- **Il test instabile di `events-after`** ([#577][d162a], chiude la [#576][d162e]; nessuna nota, un test corretto):
  `EventsAfterTests.ADivisionWithoutAnArchiveAsksTheTrackerAndSaysNothingOfIt` era rosso su `main` una volta su tante. ⚠️ **Il Quartz
  dell'host di test fa girare i job sul loro cron con l'orologio vero**: al minuto 7 di un'ora il job `events-after` vero chiudeva la
  serata del test, e il giro del test trovava «already run for its last occurrence». Era l'unica classe che non metteva in pausa il
  suo job; ora lo fa in `InitializeAsync`, come `EventsAwardRulesTests`. Provato dalla sessione con un cron a ogni secondo: rosso senza
  la pausa, verde con.
- **La versione**: `main` resta 0.28.1 nel numero, con la #578 sopra; una consegna della correzione è una PATCH, la **0.28.2**, quando
  Carmine la chiede. Sulla prova resta la 0.28.1.
- **Restano aperte**: le PR #534 e #535 di `dalberone`, ferme dal 26 novembre (il 19 dicembre, con il sì di Carmine, gli è stato
  ricordato di nuovo, sulla #534); la prossima è la **fase 8**, di `dalberone`; le issue #518, #444, #434 (`dalberone`), #401, #320.

[d162a]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/577
[d162b]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/578
[d162c]: https://github.com/SkyMistery/Ivao-Italy-Hub/issues/381
[d162d]: https://github.com/SkyMistery/Ivao-Italy-Hub/issues/381#issuecomment-6550679354
[d162e]: https://github.com/SkyMistery/Ivao-Italy-Hub/issues/576

**Changelog 1.61** (12 dic 2026, dopo il merge di #574): **la 0.28.1 sulla prova, con la libreria di crittografia corretta**.
Una PR unita, la [#574][d161a], dopo la #573 (il piano 1.60, unita l'8 dicembre). **La release della 0.28.0 non è uscita**: il 10
dicembre, con tutti i test verdi, `dotnet publish` del pacchetto ha rifiutato `Microsoft.Bcl.Cryptography` 10.0.2 (NU1903,
l'avviso [GHSA-jhxf-6qff-p2jg][d161b], un denial of service di .NET pubblicato quella notte), che arriva da
`Microsoft.AspNetCore.Authentication.OpenIdConnect` attraverso `Microsoft.IdentityModel` 8.19.2. Con `TreatWarningsAsErrors`
l'avviso è un errore, e da quel momento cadeva anche il restore della CI di ogni PR. Nessuna versione più nuova di quei pacchetti
lo risolve: anche IdentityModel 8.25.0 dipende dalla 10.0.2.

- **La 0.28.1** ([#574][d161a], 11 dic; una sessione di lavoro, con il via di Carmine in chat, «Sì, 0.28.1»):
  `Microsoft.Bcl.Cryptography` fissata alla **10.0.16** in `Directory.Packages.props`, fra le correzioni di sicurezza dei pacchetti
  transitivi, con il riferimento in `IvaoHub.Core.csproj` e il commento che dice quando se ne va (quando una IdentityModel dipende da
  sola da una versione corretta). Una PATCH su una MINOR non consegnata, come la 0.24.1 e la 0.25.1. Nessuna nota sotto `decisions/`:
  è la stessa forma della correzione di Pkcs, un pacchetto transitivo fissato dove la regola già c'è.
- **Il tag `v0.28.0` resta senza release**: è su `origin` e non si riscrive. La fase 7 arriva sulla prova con la 0.28.1, e le note di
  rilascio della 0.28.0 (piano 1.60) valgono per la 0.28.1: «Scarica per Claude» si riscarica, la traduzione c'è solo con la sezione
  `Translator` dei segreti, la guida seminata non cambia da sola.
- **La consegna** (12 dic): la release `v0.28.1` è verde, e il pacchetto ha il runtime alla **10.0.16**, dove la 0.27.0 aveva la
  10.0.15, anch'essa nell'avviso; per questo è **intera** (`docs/DELIVERING.md`: un runtime cambiato a metà non parte). I 119 file
  lasciati fuori dallo zip sono identici, byte per byte, a quelli della 0.27.0 sul server. Sulla prova `/api/version` dice 0.28.1,
  commit `7acc3c17`, .NET 10.0.16, e `/health` risponde. Nessuna migrazione.
- **Non verificato**: le pagine della 0.28.1 sulla prova da loggato, e la traduzione, che sulla prova aspetta la chiave.
- **Restano aperte**: le PR #534 e #535 di `dalberone`, ferme dal 26 novembre (il 10 dicembre, con il sì di Carmine, il master gli ha
  chiesto come vuole procedere); la #518 (`dalberone`), la #434, la #320, la #401.
- **Le versioni**: `main` alla **0.28.1**, sulla prova dal 12 dic 2026. Per la nota del 22 ottobre (§5) ogni fase va sulla prova prima
  della successiva: con la 0.28.1 la fase 7 c'è, e **la prossima è la fase 8**, di `dalberone`: il Gate Manager nell'hub e l'elenco
  degli eventi (n), con il suo design prima del codice (riga 8 del §5). Il piano 1.60 non la nominava in questo punto, un'omissione: il
  §13 la dice. Dopo, la produzione su `it.ivao.aero` ed E9, a fase di test finita.
- **Toccati:** intestazione (Versione), §13 (la prova, `main`); `HANDOFF.md`.

[d161a]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/574
[d161b]: https://github.com/advisories/GHSA-jhxf-6qff-p2jg

**Changelog 1.60** (8 dic 2026, dopo il merge di #572): **la fase 7 chiusa: scrivere nella pagina, la traduzione su richiesta e le fasce ai lati**.
Nove PR unite dal 2 all'8 dicembre, dopo la #563 (il piano 1.59, unita il 1° dicembre): le otto della fase 7 e la #566, che apre la
0.28.0. **La fase 7 è chiusa nel codice: otto PR su otto**, la 7.5a ([#564][d160a]) e la 7.1a ([#565][d160b]) il 2 dicembre, la 7.3a
([#567][d160d]) e la 7.3b ([#568][d160e]) il 3, la 7.1b ([#569][d160f]) il 4, la 7.2 ([#570][d160g]) il 7, la 7.4 ([#571][d160h]) e la
7.5b ([#572][d160i]) l'8. Le sette righe del §8 del design 14 sono diventate otto PR: **la 7.3 è due**, il nucleo del server (7.3a) e il
tasto con il viaggio per HTML (7.3b), come il §8 chiede dove le due metà si leggono meglio a parte (`CLAUDE.md` §0, regola 6); la 7.1 e
la 7.5 erano già in due nel design. **Nessuna nota nuova** sotto `decisions/`: il design 14 è la nota della fase, ogni PR ha scritto nel
design il suo «Com'è andata» (la 7.5a nel corpo della #564), e le due scelte di Carmine nate nelle PR stanno lì con il link. **Nessuna
tabella e nessuna migrazione**. `main` passa alla **0.28.0** ([#566][d160c]); **sulla prova gira la 0.27.0**, dal 28 novembre.

- **Scrivere nel blocco, la 7.1a, la 7.1b e la 7.2** ([#565][d160b], [#569][d160f], [#570][d160g]; design 14 §3, risposte 2–5). **Il
  convertitore** fra Markdown e ProseMirror (`features/content/prose/`, la 7.1a) riscrive **identici** i 400 testi dei semi e i 144
  degli `example` dei blocchi, e la misura del §3.2 non ha fermato la PR; il lettore e lo scrittore dell'albero, `readMarkdown` e
  `writeMarkdown`, stanno in `shared/ui/markdownTree.ts`, accanto a `markdownSyntax.ts` e non dentro, perché la pagina di un visitatore
  non scarichi lo scrittore. Dalla revisione del master ([il commento][d160l]): **il giudice di un indirizzo della prosa è uno**,
  `proseAddress`, uscito da `MarkdownContent` in `markdownSyntax.ts` con `LINK_ATTRIBUTES` e le classi `PROSE_CLASSES`, così l'editor
  non fa un link di un indirizzo che la pagina rifiuta; e **un link vuoto se ne va** (`[](/a)`), una normalizzazione accettata. **La
  7.1b**: `Written` (`blocks/written.tsx`), `Picking.Writer` (`blocks/picking.ts`), lo scrittore `PageWriter` (`features/content/prose/`)
  e la barra `FormattingBar` (`shared/forms/`), per `heading`, `text` e `callout`; il primo clic sceglie, il secondo scrive; ProseMirror
  sta in un pezzo a parte che `BodyEditor` carica una volta (`loadPageWriter`, `loadOnce`; non `React.lazy`, che perdeva i primi tasti), e
  il pezzo d'ingresso è sceso da 1.415.635 a 1.158.324 byte; il pannello si ridisegna dopo ogni scrittura da fuori, anche dopo un
  annulla (`outsideWrites`). **La 7.2**: `Written` nelle righe brevi di `hero`, `cardGrid`, `iconGrid`, `timeline`, `testimonial`,
  `accordion` e `tabs`, con un terzo modo, **`plain`**: un testo `multiline` senza Markdown si scrive nella pagina **come un paragrafo**
  — Invio esce, un a capo scritto nel pannello diventa uno spazio alla prima scrittura nella pagina — e **la pagina pubblica non
  cambia** (niente `whitespace-pre-line`): **deciso da Carmine**, «Tienilo così, un paragrafo: niente a capo» ([commento sulla
  #570][d160k], riportato dal master). Il gesto è in `docs/UI-GUIDELINES.md` (§8.3, §9.3, §16 punto 6).
- **La traduzione su richiesta, la 7.3a, la 7.3b e la 7.4** ([#567][d160d], [#568][d160e], [#571][d160h]; design 14 §4, risposte 6 e
  7). **La 7.3a**: `Core/Translation/` (`ITranslator`, `AzureTranslator`, `TranslatorOptions`, `AddTranslation`,
  `TranslationEndpoints`), `POST /api/translate` con `Content.Translate`, `HubRateLimits.MemberWrites` e i rifiuti campo per campo,
  `/api/me → translation`, e il permesso nella matrice dei livelli accanto a `Content.Edit`. ⚠️ **«Il servizio non si registra» è
  diventato «il servizio non si usa»**: l'hub decide quando costruisce gli oggetti, non quando li registra, quindi client ed endpoint
  ci sono sempre e la domanda è `TranslatorOptions.IsConfigured` (chiave, regione e un indirizzo `https`), letta a ogni richiesta; dalla
  revisione del master ([il commento][d160m]) i tre lettori leggono `IOptionsMonitor`, e una chiave scritta dopo l'avvio vale senza
  riavvio. Chi usa l'hub vede quello del design: senza la chiave nessun tasto e un 404. **La 7.3b**: «Traduci da {lingua}» sotto ogni
  campo tradotto di `LocaleFields`, accanto a «Copia da …», offerto da **`TranslationOffer`** (`shared/forms/`), un contesto dato una
  volta alla radice (`routes/__root.tsx`), come il nome della divisione arriva al titolo della scheda; il viaggio per HTML è
  `prose/travel.ts`, caricato solo per un campo Markdown. **Su una lingua già scritta «Traduci da …» chiede conferma** prima di
  sostituire, su una vuota traduce subito, e **«Copia da …» non cambia**: **deciso da Carmine**, «Sì, chiedi conferma» ([risposta sulla
  #568][d160j], riportata dal master), perché una traduzione sbagliata costa più di una copia. **La 7.4**: «Traduci quello che manca» fra
  i tasti di `BodyEditor` (anche nel briefing di un tour e nella descrizione di un evento, per il loro corpo), con il conto dei campi e
  dei caratteri prima di partire, un passo solo della storia, e tutto o niente; ⚠️ **una richiesta per coppia di lingue e per formato**,
  non una sola come diceva il §4.6: il `format` è della richiesta dell'endpoint della 7.3a, quindi i testi semplici e il Markdown sono due
  richieste, `plain` e `html` (una scelta della sessione, accettata dal master). In `ContentEditor` il ricordo dell'import (`ImportRun`) è
  diventato **`RowStep`**, il passo che ha scritto anche i campi della riga: l'import e la traduzione ne sono due casi. E «Traduci da …»
  nello scrittore della pagina, sulla lingua vuota (§9.7, §10, §16 punti 3, 6 e 7).
- **Le fasce ai lati, la 7.5a e la 7.5b** ([#564][d160a], [#572][d160i]; design 14 §5, risposte 8–10). **La 7.5a**, il server:
  `BlockDocumentWalker.Regions` e i cinque rifiuti `errors.body.*` (`regionUnknown`, `regionNotTopLevel`, `bandShape`, `bandOnlyData`,
  `bandNotHere`); `ValidateEnvelope` riceve i tipi che una fascia regge (`bandBlockTypes`, cioè `BlockRegistry.DataTypes`) solo dal
  salvataggio di una pagina (`ContentWriteDtoValidator`), e la descrizione di un evento e il briefing di un tour, che non li passano,
  rifiutano una fascia; dalla revisione del master ([il commento][d160n]) anche gli `allowedBlocks` di una fascia in un template di
  pagina sono soli blocchi di dati. **La 7.5b**, il disegno, l'editor e l'import: ⚠️ **le colonne sono sempre tre**, e quella di una
  fascia che manca resta vuota, così una pagina con una fascia sola è centrata e larga 70 rem come con due (un rilievo del master: la
  prima forma, con una fascia, faceva due colonne, e il mezzo arrivava a ~90 rem fuori dal centro); ⚠️ il `main` del layout pubblico
  (`Chrome.tsx`, `max-w-6xl`) non arrivava mai a 1600 px, e ora cresce **solo per una pagina con fasce**
  (`has-[[data-bands]]:max-w-[112rem]`), un file del nucleo che il §5.7 del design non elencava; la soglia è letta sulla pagina
  (`--container-view-bands: 100rem`), quindi le fasce compaiono con una finestra di circa 1650 px; ogni blocco di dati regge 20 rem, e
  le schede degli eventi e dei tour, che sceglievano le colonne sulla finestra, ora le scelgono sulla colonna (`@view-sm:`,
  `@min-[64rem]:`), con le due e le tre colonne 32 px di finestra più tardi sulle schermate dei moduli (accettato dal master). L'import
  per Claude legge `region`, e l'impronta `rules` cambia. Le fasce sono in `docs/UI-GUIDELINES.md` e nella guida seminata (§9.3, §16
  punto 6).
- **La 0.28.0** ([#566][d160c], 2 dic): la apre il master una volta, con il via di Carmine in chat («0.28.0, poi #564 e #565»), prima
  della prima PR della coda con funzioni nuove (la regola del piano 1.53, design 14 §8); nessuna PR della fase tocca
  `Directory.Build.props`.
- **Le note di rilascio della 0.28.0**: **si scrive nella pagina** (il primo clic sceglie il blocco, il secondo scrive; il pannello resta
  com'era). **«Scarica per Claude»**: un file scaricato prima della 0.28.0 l'import lo rifiuta (`content.import.rulesChanged`), perché le
  istruzioni di ogni pagina ora dicono le fasce: va riscaricato. **La traduzione è facoltativa**: c'è solo con la sezione `Translator`
  (`Key`, `Region`) nei segreti dell'installazione (`docs/DEPLOYING.md`); senza, nessun tasto e niente cambia; con, la riga nella pagina
  della privacy la aggiunge chi la cura (§9.7). **Le fasce** si aggiungono dal pannello di una pagina («+ fascia a sinistra», «+ fascia
  a destra») e si vedono da circa 1650 px di finestra. ⚠️ **La guida «Come si fa una pagina» sulla prova non cambia da sola**: il seme
  scrive solo un'installazione nuova (`ContentSeeder` non riscrive una riga che c'è), e il gesto e le fasce li aggiunge il WD. Nessuna
  migrazione.
- **Non verificato**: il servizio vero di Microsoft. Nessuna prova chiama Azure, e che Translator tenga gli attributi `data-*` del
  viaggio per HTML (design 14 §3.9: se li toglie, un `####` torna `###` e l'indirizzo scritto si perde) resta da vedere con una chiave.
  Lo scrittore dentro un `<button>` (la domanda, la linguetta) è provato solo in Chromium.
- **Restano aperte**: le PR #534 e #535 di `dalberone`, ferme dal 26 novembre; la #518 (`dalberone`), la #434, la #320, la #401.
- **Le versioni**: `main` alla **0.28.0**, non ancora consegnata; sulla prova la 0.27.0 dal 28 nov 2026. Per la nota del 22 ottobre
  (§5) ogni fase va sulla prova prima della successiva: la consegna della 0.28.0 è di Carmine.
- **Toccati:** intestazione (Versione), §8.3, §9.3, §9.7 («Privacy dei membri»), §10 (la traduzione su richiesta), §13 (la fase 7, la
  prova), §16 punti 3, 6 e 7; l'intestazione del design 14; `HANDOFF.md`. I «Com'è andata» del design 14 non si modificano.

[d160a]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/564
[d160b]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/565
[d160c]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/566
[d160d]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/567
[d160e]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/568
[d160f]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/569
[d160g]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/570
[d160h]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/571
[d160i]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/572
[d160j]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/568#issuecomment-7380564123
[d160k]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/570#issuecomment-7480465285
[d160l]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/565#issuecomment-7314294144
[d160m]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/567#issuecomment-7379931197
[d160n]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/564#issuecomment-7314136394

**Changelog 1.59** (29 nov 2026, dopo il merge di #562): **il design della fase 7: scrivere nel blocco, la traduzione e le fasce ai lati**.
Due PR unite il 28 novembre, dopo la #560 (il piano 1.58): la #561 e il design della fase 7 ([#562][d159b]). È chiusa **la #559**.
**Nessun codice di funzione e nessuna migrazione**: la #561 cambia due file di lingua, la #562 solo un documento. `main` resta alla
**0.27.0**, che **dal 28 nov 2026 è sulla prova** (con la #561 dentro).

- **Il design della fase 7** ([#562][d159b], `14-design-fase-7.md`, la fase 7 della nota `2026-10-22-il-piano-dopo-la-prova-dello-staff`,
  §4.A voci 3 e 4, §4.D voce 10, §5 riga 7), **approvato da Carmine** in chat al master il 28 nov 2026, «Tutte come consigli», cioè la
  risposta raccomandata per ognuna delle undici domande del §9 ([il commento][d159c]). Classificazione **(c)** per tre pezzi nuovi del
  nucleo; il documento è la nota della fase (risposta 1), e una nota sua nasce solo dove una PR si scosta dal design. **Sette PR
  nell'ordine del §8** (risposta 11): 7.1a il convertitore Markdown ↔ ProseMirror, 7.1b scrivere nel blocco per `heading`, `text` e
  `callout`, 7.2 le righe brevi degli altri blocchi, 7.3 la traduzione di un campo, 7.4 «Traduci quello che manca», 7.5a le fasce nel
  modello (il server), 7.5b le fasce nel disegno e nell'editor; la 7.1a e la 7.5a possono correre accanto (§13).
- **Scrivere nel blocco** (design 14 §3, risposte 2–5): **ProseMirror** con uno schema che è esattamente quello che `MarkdownContent`
  disegna, letto e scritto con **il lettore dell'hub** (`remark-parse` con `hubMarkdown`) e la metà di scrittura delle stesse estensioni
  (`mdast-util-to-markdown`); il primo clic sceglie il blocco, il secondo sul testo scrive; il componente dichiara il campo con
  `Written`, e l'editor consegna lo scrittore in `Picking.Writer`, così il sito pubblico non carica ProseMirror; si scrive nella lingua
  sullo schermo e solo in quella; il pannello resta Markdown con i segni. **Il testo salvato resta Markdown**, e un blocco si riscrive
  alla prima scrittura nella pagina, mai all'apertura. ⚠️ Lo scrittore normalizza (`*corsivo*` e `_corsivo_` diventano una forma sola):
  se la misura della 7.1a trova una riscrittura che cambia il disegno, la PR si ferma e lo dice in una nota sua (§9.3, §16 punto 6).
- **La traduzione su richiesta** (design 14 §4, la risposta 2 di Carmine del 22 ottobre e le risposte 6 e 7): **Azure AI Translator**,
  API v3, **solo dal server** (`Core/Translation/`, `POST /api/translate` con una lista di testi), la chiave nei segreti, **facoltativa**:
  senza la chiave il tasto non c'è e l'endpoint risponde 404; il client **non ritenta**. Un campo `markdown` viaggia come HTML con lo
  schema di ProseMirror della 7.1a. **Chi la chiede: la (c)**, `Content.Translate` permesso di dipartimento accanto a `Content.Edit`
  nella matrice dei livelli, chiesto con `HasAny`; niente seconda eccezione di `GrantableAlthoughGlobal`, niente `IsStaff`, e
  `CLAUDE.md` §2 non cambia. «Traduci quello che manca» nella 7.4, una richiesta e un passo della storia (§9.7, §10, §16 punti 3 e 6).
- **Le fasce ai lati** (design 14 §5, risposte 8–10): una sezione **del primo livello** di una pagina prende **`region`** (`start`,
  `end`, assente = la pagina); una fascia ha soli blocchi di dati in una colonna, e il server lo controlla con cinque rifiuti; **solo
  sulle pagine**; si vedono da 1600 px, con le sezioni `full` larghe quanto la colonna di mezzo; `schemaVersion` resta 1. Il blocco
  «gli enti aperti» dell'esempio della home è un blocco nuovo con la sua PR, fuori dalla fase (§9.3).
- **Il colore delle parole è già fatto** (design 14 §6): nel codice dal 7 nov 2026 con la 3.6 (#474); nella fase 7 entra nella pagina
  come segno dello schema e tasto della barra comune.
- **Le cose che non cambiano** (design 14 §7): l'elenco chiuso dei componenti resta di ventisei (§8.3); `MarkdownContent` non cambia e
  presta il suo lettore; nessuna tabella e nessuna migrazione in tutta la fase. **`docs/UI-GUIDELINES.md`** lo cambiano la 7.1b
  (scrivere nella pagina, il gesto) e la 7.5b (le fasce, la loro larghezza, la soglia di 1600 px, «solo blocchi di dati»), non questo
  piano.
- **«Linguette»** ([#561][d159a], la #559, senza nota: un difetto delle parole): due blocchi della tavolozza si chiamavano tutti e due
  «Schede»; per scelta di Carmine sulla #559 la griglia di schede resta «Schede» e il blocco `tabs` diventa «Linguette» in italiano,
  anche nella guida seminata. Solo `locales/it/`. **La #559 è chiusa**.
- **Restano aperte**: le PR #534 e #535 di `dalberone`; la #518 (`dalberone`), la #434, la #320, la #401.
- **Le versioni**: `main` resta alla **0.27.0**, sulla prova dal 28 nov 2026. Nessuna PR della fase 7 tocca `Directory.Build.props`
  (design 14 §8, la regola del piano 1.53): la MINOR la apre il master una volta, prima della prima PR della coda che porta funzioni
  nuove. Nessuna nota di rilascio: questo design non porta codice.
- **Toccati:** intestazione (Versione), §8.3, §9.3, §9.7 («Privacy dei membri»), §10 (la traduzione su richiesta), §13 (la fase 7, la
  prova), §16 punti 3 e 6; `HANDOFF.md`. Il design 14 e la nota del 22 ottobre non si modificano.

[d159a]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/561
[d159b]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/562
[d159c]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/562#issuecomment-7245354426

**Changelog 1.58** (26 nov 2026, dopo il merge di #558): **la fase 4 chiusa, l'indirizzo che nasce dal titolo, la mappa del sito e la guida**.
Sei PR unite dal 23 al 26 novembre, dopo la #552 (il piano 1.57), cinque note, del 22 e del 25 novembre. Sono chiuse **la #548, la #549
e la #539**. **La fase 4 è chiusa: cinque PR su cinque**, la 4.1 (#546), la 4.2 (#550), la 4.3 ([#554][d158b]), la 4.4 ([#555][d158c])
e la 4.5 ([#558][d158f]), nell'ordine del §7 del design 13. **Nessuna migrazione nuova**: fra la #552 e la #558 nessun file di
migrazione cambia, e la 0.27.0 resta con quella sola del piano 1.57 (`AddCalendarKindBlocks`). `main` resta alla **0.27.0**; **sulla
prova gira la 0.26.0**.

- **L'indirizzo che nasce dal titolo, la 4.3** ([#554][d158b], nota `2026-11-22-l-indirizzo-che-nasce-dal-titolo`; il suo §2 è il §4.1
  del design 13, approvato da Carmine il 19 nov 2026; le scelte 3, 4 e 5 della nota, che il design non scriveva, **decise da Carmine**
  in chat al master il 23 nov 2026, «[Sì, tutte e tre](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/554#issuecomment-7094966395)»,
  ognuna come raccomandata; la 1 e la 2 sono della sessione): su una pagina, una news o un documento che esiste già **uno slug diverso
  da quello salvato chiede `Content.Approve` sulla riga**, all'handler unico, **anche su una bozza mai pubblicata** e anche dove il tipo
  non si approva (`PositionNotTheirsAsync` con `SlugNotTheirsAsync`, il rifiuto di sempre, `errors.content.position.needsApproval`,
  sul campo `slug`); tipo e «modello sì o no» si giudicano sulla riga com'era e com'è dopo il salvataggio (`HasAnAddress`). Nel
  browser, per chi non approva, il campo `slug` è `hidden` (`maySetSlug`): non si disegna, e `slugFrom: 'title'` lo propone dal titolo
  nella lingua principale finché la riga è nuova, tagliato alla lunghezza della colonna (`slugMaxLength`, 160). Cambiare il titolo
  non sposta la riga. **Le tre scelte di Carmine**: un indirizzo preso offre su una riga nuova «Usa `x-2`» (⚠️ dopo, lo slug non segue
  più il titolo); «Nuova da un template» chiede **il titolo** della riga nuova (`ContentFromTemplateRequest.Title`, facoltativo), da
  cui nasce lo slug; un titolo che non dà uno slug (un altro alfabeto, sole emoji, ł, ø, ß) **apre il campo a chi scrive**
  (`cannotProposeASlug`, `shared/forms/slug.ts`). I modelli e le dashboard tengono il loro slug (scelta 1); su una riga online
  `needsPublish` viene prima di `needsApproval` (scelta 2). Il server non controlla che lo slug venga dal titolo: alla creazione
  arriva con la riga, e la regola sta nel browser come la proposta. È il «news e documenti non scelgono» della nota
  `2026-09-13-contenuti-centralizzati` §3.7, ora nel codice (§9.3, §16 punto 6).
- **La mappa del sito, la 4.4** ([#555][d158c], nota `2026-11-22-la-mappa-del-sito`; il §5.1 del design 13, con la risposta 5; **decise
  da Carmine** in chat al master la scelta 1, «[Sì, resta pubblico](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/555#issuecomment-7087078607)»
  il 22 nov 2026, e le scelte 4, 5 (la voce nel piè di pagina) e 6, «[Sì, tutte e
  tre](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/555#issuecomment-7112191216)» il 23 nov; le altre sono della sessione): **il
  blocco di dati del nucleo `siteMap`**, in due metà (`CoreBlocks.SiteMap` e `web/src/blocks/siteMap.ts`), `AlwaysLive`, `Audience`
  `Public` e **nessun `SharedFor`**, perché la risposta dipende da chi legge e ogni lettore chiede lo stesso indirizzo (sostituisce
  «`SharedFor` qualche minuto» del design 13 §5.1). `SiteMapProvider` risponde **le pagine online che il lettore vede**, con il titolo
  della versione pubblicata, **e le schermate che può aprire**; una radice facoltativa, il campo indirizzo `href`, dà una sezione sola,
  senza schermate. Il browser annida le voci (`siteMapTree`) e ordina le sorelle nella lingua sullo schermo. **La lettura delle pagine
  del sito è una sola**, `SiteContents.ReadAsync`, anche per `GET /api/content/addresses`, che ora dà il titolo online e non quello
  della bozza; **la visibilità di una schermata** è `VisibilityScopeRules.Reads`, accanto al filtro. Il seme **`/site-map`**, del WD,
  `Public`, in cima, con **una voce nel piè di pagina** (la prima voce `Footer` di un seme); la pagina iniziale è una riga sola; una
  pagina la cui madre il lettore non vede sta sotto la pagina più vicina che vede; **`/contact` resta pubblica**, e la mappa la mostra
  anche a un visitatore. ⚠️ La mappa di una sezione resta vuota se la sua pagina di partenza si sposta: si sceglie di nuovo (nota §5)
  (§9.3, §16 punto 6; design 13 §5.1).
- **La guida «Come si fa una pagina», la 4.5** ([#558][d158f], nota `2026-11-25-la-guida-per-chi-scrive`; il §5.2 del design 13, con la
  risposta 6; le scelte del §4 sono della sessione, e nessuna chiedeva una risposta di Carmine): **l'impostazione `content.guidePage`**,
  accanto a `content.stylePage` e con la sua regola (`PageSetting`), letta e scritta dagli stessi due verbi di `/api/content/settings`
  (`guidePageId`, `guidePagePath`); **il `PUT` salva le impostazioni intere** e **giudica solo una scelta nuova**. Il seme
  **`/how-to-make-a-page`** (`seed/content-pages/how-to-make-a-page.json`), del WD, `Staff`, in cima, **sceglie la pagina** per
  l'impostazione (`"setting": "content.guidePage"`) se nessuno ne ha scelta un'altra. Il link **«Come si fa una pagina»** sta in testa
  al form di ogni riga (`ContentFormScreen`), in una scheda nuova, quando chi scrive può aprire la guida. ⚠️ La guida racconta l'editor
  della 0.27.0: è una pagina del database, e la tiene viva il WD (§9.3, §16 punto 6; design 13 §7).
- **Le righe del tipo di prima di un tour** ([#556][d158d], la #549, nota `2026-11-22-le-righe-del-tipo-vecchio`, **decisa da Carmine** in
  chat al master il 22 nov 2026, «[A, eliminare](https://github.com/SkyMistery/Ivao-Italy-Hub/issues/549#issuecomment-7086892248)»): le
  leg, gli hub, le rotazioni e i vincoli che il tipo nuovo non usa **si vedono nel passo dove porta la loro voce** di «che cosa manca», in
  sola lettura con «elimina» e una riga che dice perché sono lì (`leftoverParts`, dalle chiavi di `ready-problems`), e **il passo 1
  avvisa** prima del salvataggio (`partsLeftBy`). Sul server **la rimozione di una leg passa anche su un tour `Open` o `Container`**
  (`WritableTourAsync(…, removing: true)`); creare, modificare, ripristinare e importare restano `kindHasNoLegs`. Nessun verbo nuovo,
  nessuna migrazione. **La #549 è chiusa** (§13; design 11 §5; design M2 §1.4.1, §2.6, §2.7).
- **L'intervallo di una mail nel nucleo** ([#553][d158a], la #548, nota `2026-11-22-l-intervallo-di-una-mail-nel-nucleo`; classificazione
  e forma **decise dal master** in chat alla sessione di lavoro il 22 nov 2026, scritte nella nota: una PR sola, il nucleo e la
  correzione insieme, come la #542; il trattino spaziato è di Carmine, «[Spaziato
  ovunque](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/542#issuecomment-7011403735)»): **`HubDates.Interval(from, to, order)`**,
  il gemello server di `intervalText`, è l'unico posto del server che scrive un intervallo; lo chiamano la mail d'iscrizione a un evento
  (`EventsMail.SeatLines`), i turni dei controllori (`EventsMail.Shift`) e le date del training (`TrainingMail.Span`, ora un inoltro di
  una riga). **La mail d'iscrizione scrive la data della fine di un turno che finisce il giorno dopo** (`14/11/2026 23:30 – 15/11/2026
  00:30 UTC`), e le parole `seatLine` e `seatLinePlace` passano a `{{when}} UTC`. **La #548 è chiusa** (§16 punto 8, dove sta la riga
  che la nota sostituisce).
- **La pubblicazione rifiutata dice perché** ([#557][d158e], la #539, senza nota: un difetto dell'editor): quando il server rifiuta
  «Pubblica», l'editor lo dice con `useRefusalNotice` del nucleo, «Non è stato fatto» e le parole del server (`describeProblem`), al posto
  di una frase che non diceva il motivo; l'elenco di «che cosa manca» si chiede di nuovo come prima. I dialoghi di «Segna pronta» e
  «Approva» lo dicevano già nel pannello della revisione, e due e2e ora lo tengono. La chiave `content.editor.publishRefused` esce dai
  file di lingua. **La #539 è chiusa** (§13).
- **Le note di rilascio della 0.27.0**, da aggiungere a quelle del piano 1.57: **ogni installazione riceve al primo avvio la pagina
  «Mappa del sito» a `/site-map` e la sua voce nel piè di pagina**, la prova e la produzione comprese, accanto alle colonne che il WD ha
  già scritto: è la prima voce `Footer` di un seme, e il WD la sposta o la toglie come ogni altra. **Un blocco nuovo nella tavolozza**
  (`siteMap`) cambia l'impronta `rules` di «Scarica per Claude»: **i file scaricati prima vanno riscaricati**, perché l'import li
  rifiuta. **Ogni installazione riceve la pagina dello staff `/how-to-make-a-page`**, scelta come guida nelle impostazioni dei contenuti
  se nessuno ne ha scelta un'altra; il WD la riscrive come ogni altra pagina e la tiene in pari quando l'editor cambia. ⚠️ **Il
  salvataggio delle impostazioni dei contenuti ora le sostituisce tutte e due insieme**: un browser con il bundle di prima ancora in
  cache manda solo la pagina dello stile e toglierebbe la guida, quindi dopo l'aggiornamento chi cambia le impostazioni ricarica la
  pagina prima di salvare, e se la guida è sparita la sceglie di nuovo in «Impostazioni». **`/contact` resta pubblica**: la mappa la
  mostra anche a un visitatore, che seguendola trova la richiesta di accesso. Lo slug di pagine, news e documenti lo cambia dopo la
  creazione solo chi approva, e chi non approva non vede il campo «Indirizzo»; «Nuova da un template» chiede il titolo; la mail
  d'iscrizione a un evento scrive la data della fine di un turno dopo mezzanotte; un rifiuto della pubblicazione dice perché; un tour
  che ha cambiato tipo mostra le righe di prima da eliminare. Nessuna migrazione in più.
- **Restano aperte**: le PR #534 e #535 di `dalberone`, ferme dal 18 novembre; la issue #559, nata in questi giorni («Schede» due volte
  in italiano), e la #518 (`dalberone`), la #434, la #320, la #401.
- **Le versioni**: `main` resta alla **0.27.0**, aperta dal master con la #551 (piano 1.57): nessuna delle sei PR tocca
  `Directory.Build.props`, per la regola del piano 1.53. La 0.27.0 non è ancora consegnata.
- **Toccati:** intestazione (Versione), §9.3, §13 (la fase 4, la fase 6, le correzioni della revisione), §16 punti 6 e 8;
  `13-design-struttura-del-sito.md` intestazione, §5.1, §7; `11-design-pagine-dei-tour.md` §5; `05-design-m2.md` §1.4.1, §2.6, §2.7;
  `HANDOFF.md`. Le note del 22 e del 25 novembre non si modificano.

[d158a]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/553
[d158b]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/554
[d158c]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/555
[d158d]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/556
[d158e]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/557
[d158f]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/558

**Changelog 1.57** (22 nov 2026, dopo il merge di #545): **la fase 4 comincia, il calendario libero e occupato e l'editor dei tour a passi**.
Tredici PR unite dal 18 al 22 novembre, dopo la #531 (il piano 1.56) e la #533, dieci note e il design della fase 4, del 18 e del 19
novembre. Sono chiuse **la #524, la #325 e la #387**, e la #532 con la #533 (16 nov, le forme del plurale del riepilogo di `myTours`,
senza nota, unita dopo il piano 1.56). **La fase 4 comincia**: il design è approvato e sono unite **due PR su cinque**, la 4.1 e la 4.2.
**Il punto (c) della fase 5**, il calendario libero e occupato, è nel nucleo. **Una migrazione nuova**, additiva
(`AddCalendarKindBlocks`, della #538). `main` passa alla **0.27.0** (#551); **sulla prova gira la 0.26.0**, consegnata il 18 novembre.

- **Il design della fase 4** ([#540][d157c], `13-design-struttura-del-sito.md`, approvato da Carmine in chat al master il 19 nov 2026,
  «[Sì, tutte e sette](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/540#issuecomment-7011361289)», ogni domanda con l'opzione
  raccomandata): gli indirizzi e la struttura del sito in **cinque PR del nucleo**, nell'ordine del suo §7 (4.1–4.5; la 4.6 non c'è, con
  la risposta 3) — le schermate dichiarate una volta, l'albero del sito, lo slug che nasce dal titolo e dopo la creazione lo cambia solo
  chi ha `Content.Approve`, anche per news e documenti, la mappa del sito (`siteMap`, sempre live, che risponde a chi legge) e la guida
  «Come si fa una pagina», semi del WD. Chi approva le pagine resta com'è. Nessuna tabella, nessuna migrazione, nessun endpoint scritto a
  mano in più (§9.3, §13, §16 punto 6).
- **Le schermate del sito dichiarate una volta, la 4.1** ([#546][d157k], nota `2026-11-19-le-schermate-del-sito-dichiarate-una-volta`):
  `IModule.SiteScreens` (`SiteScreen(Path, TitleKey, Visibility)`, vuota di default); i tre moduli dichiarano la loro pagina d'ingresso
  (`/tours`, `/events`, `/training`), e quelle di un modulo spento non ci sono. `SiteDestinations.Screens` è la lista intera, prima le
  sei del nucleo, e la leggono la voce di menu e il controllo dei link alla pubblicazione; `/api/me` la porta in `registries.screens`, e
  `SITE_SCREENS` del browser non c'è più. Il menu e i campi indirizzo dei blocchi offrono anche Tours, Eventi e Training. **Le due scelte
  che il design non scriveva le ha decise Carmine** in chat al master il 21 nov 2026, «[Sì, tutte e
  due](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/546#issuecomment-7058790582)»: `/training/request` non è dichiarata, e
  `/contact` resta `Public` (⚠️ da guardare con la mappa del sito, la 4.4) (§9.1, §9.3, §9.7, §16 punti 6 e 7).
- **L'albero del sito, la 4.2** ([#550][d157l], nota `2026-11-19-l-albero-del-sito`): `/staff/content` mostra le pagine come albero del
  sito, con le schermate dell'applicazione segnate e senza azioni, e «**Nuova pagina qui**» apre una pagina con la madre scelta; il
  selettore del genitore è uno (`parentChoices`), rientrato, con le schermate spente. `GET /api/content/pages` dà anche dipartimento,
  visibilità, stato (solo a chi può modificare la riga) e `mayEdit`. La lista generica ha `DataList` con `paged={false}` e la colonna
  tradotta con `indentBy`; il form generato una scelta spenta (`ChoiceOption.disabled`) e rientrata (`ChoiceOption.level`). **Decise da
  Carmine** in chat al master il 21 nov 2026, «[Sì, tutte e due](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/550#issuecomment-7059596766)»:
  l'albero è la vista predefinita **solo senza un dipartimento nell'indirizzo** (sostituisce la riga del design 13 §3.2), e non ha
  filtri né ricerca. Le altre scelte della nota (§4 punto 3, §5) seguono il design o dicono dove la PR se ne discosta (§9.3, §16
  punto 6; design 13 §3.2).
- **Il calendario libero e occupato** ([#536][d157b] la nota, [#538][d157e] il codice, il punto (c) della fase 5, note
  `2026-11-18-il-calendario-libero-e-occupato` e `2026-11-19-il-tipo-ritirato-blocca-ancora`, **decise da Carmine** in chat al master:
  «[Sì, tutte e quattro](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/536#issuecomment-6980596519)» il 18 nov e «[Sì, finché si
  toglie](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/538#issuecomment-7012296208)» il 19 nov): **il tipo del calendario dice se
  blocca** (`cms_calendar_kinds.blocks`, una casella in `/staff/admin/calendar-kinds`, `false` di default, con la migrazione additiva
  `AddCalendarKindBlocks`), e `/api/me` lo porta in `calendarKinds[].blocks`. **`GET /api/calendar/busy`** risponde gli intervalli
  occupati di una finestra di al più 62 giorni, dietro il filtro globale del calendario (ognuno vede occupato solo ciò che può già
  leggere), senza la riga che si sta modificando; **`CalendarBusy.BlockingAsync`** è la stessa domanda per il validatore di un modulo,
  che rifiuta con `errors.calendar.blocked` leggendo come chi scrive. Il campo istante del form generato con `calendar: true` disegna il
  `Calendar` di Atmosphere — i giorni liberi in verde, un pallino del colore di ogni tipo, la legenda, le 24 ore UTC del giorno con le
  bloccate spente — e si scrive anche a mano nell'ordine della divisione (`parseMoment`). Una bozza non occupa, una voce senza fine
  occupa la sua ora, una di tutto il giorno il giorno; **un tipo ritirato che blocca continua a bloccare** finché non si toglie la
  spunta, e la risposta porta nome e colore di ogni tipo, ritirati compresi. **L'uso** (le date di Training ed Eventi con `calendar:
  true` e `BlockingAsync` nei validatori, e che cosa resta dei `conflictKinds` del training) è una fase dei moduli, di `dalberone`
  (§8.3, §9.5, §13, §16 punti 6, 7 e 8; `docs/UI-GUIDELINES.md` e `docs/FORKING.md`, nella PR).
- **L'editor di un tour in sei passi** ([#543][d157f], fase 6 voce (q), design 11 §5, nota `2026-11-19-i-passi-di-un-tour`, scelte della
  sessione dentro il design approvato): Tipo, Nome date e immagini, Percorso, Regole, Briefing, Controllo, con le `Tabs` di Atmosphere e
  il numero davanti; il tipo viaggia nell'indirizzo finché il passo 2 non salva la bozza; l'aereo di riferimento e l'award stanno al
  passo 2, callsign e vincoli in «Regole», l'obiettivo di un `Open` in «Percorso»; un segno (`CircleAlert` di `lucide-react`) sul passo
  che ha una voce di «che cosa manca»; **«Segna pronto» solo nel Controllo**, non più nella barra in alto; gli indirizzi di prima
  (`?tab=legs`…) portano al passo che ne ha il contenuto. Nessun endpoint, nessuna migrazione, nessun componente nuovo (§13; design 11
  §5 «Com'è andata», nella PR, e §6; design M2 §8.3).
- **L'anteprima di un tour** ([#544][d157g], nota `2026-11-19-l-anteprima-di-un-tour`, **decisa da Carmine** in chat al master il 19 nov
  2026, «[Sì, l'endpoint](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/544#issuecomment-7014155806)»): **`GET
  /api/flightops/tours/{id}/preview`** (`Tours.View`, la riga dal back office e l'handler unico) risponde lo stesso `PublicTourDto` della
  pagina, composto da `PublicTours.ComposeAsync`; senza indirizzo o senza date rifiuta
  (`flightops:errors.previewNeedsAddressAndDates`) e il passo manda al passo 2. L'anteprima sta nel Controllo, sotto «Segna pronto». È
  l'eccezione a «le API del back office non cambiano» del design 11 §6, e un endpoint scritto a mano in più nella famiglia dei tour
  (§16 punto 6; design 11 §6).
- **Un indirizzo che l'hub non incornicia** ([#537][d157a], la #524, nota `2026-11-18-l-indirizzo-che-l-hub-non-incorpora`, **decisa da
  Carmine** in chat al master il 18 nov 2026, «[A, un JSON solo](https://github.com/SkyMistery/Ivao-Italy-Hub/issues/524#issuecomment-6981533425)»):
  un Video o un Embed con un host fuori dall'elenco, con un indirizzo di uno dei suoi siti che non nomina un video, o senza indirizzo
  **ferma la pubblicazione**, l'invio all'approvazione e l'approvazione (`errors.content.addressNotFramed` sul percorso del campo), non
  il salvataggio della bozza. L'elenco è un dato solo, **`web/src/blocks/embedHosts.json`**, letto dal browser per costruire il player e
  dal server (`FramedAddresses`, risorsa incorporata del nucleo) per giudicare; il blocco dichiara il campo in
  **`IBlockDescriptor.FramedAddress`**, **la seconda eccezione dichiarata** a «il server non replica gli schemi», accanto a
  `RequiredMedia`. Una tabella di casi comune tiene insieme le due metà, e un test controlla che ogni player stia in `frame-src` (§9.3,
  §16 punto 6; `CLAUDE.md` §2; `docs/UI-GUIDELINES.md`, nella PR).
- **Il primo allineamento dei dati di riferimento** ([#541][d157h], la #325 punto 7, nota `2026-11-18-il-primo-allineamento-sotto-blocco`;
  la forma del blocco è della sessione, il «quando» **deciso da Carmine** in chat al master il 18 nov 2026, «[B, solo i
  centri](https://github.com/SkyMistery/Ivao-Italy-Hub/issues/325#issuecomment-6980597038)»): su un'installazione nuova il primo
  allineamento gira **sotto il blocco dell'inizializzazione** (`FirstReferenceSync`: controllo, blocco con un'attesa di 65 s, controllo
  di nuovo; un blocco non preso scarica come prima), e **dentro l'avvio scarica solo i centri** (`ref-data-centres` in `hub_jobs_log`);
  il resto della fotografia lo prende il job `ref-data-sync` al primo giro dopo la pagina. Il banco e2e chiede il job prima della prima
  prova. **La #325 è chiusa** (§11.3 punto 5, §13).
- **La fine di un intervallo nel nucleo** ([#542][d157i], nota `2026-11-18-la-fine-di-un-intervallo-nel-nucleo`, decisa da Carmine in
  chat al master il 14 nov 2026 e, per il trattino, «[Spaziato ovunque](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/542#issuecomment-7011403735)»
  il 19 nov) e **il trattino delle ore senza data** ([#547][d157j], nota `2026-11-19-il-trattino-delle-ore-senza-data`, «[Sì, PR a
  parte](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/542#issuecomment-7013404692)»): `intervalEnd`, `intervalText` e `onSameDay`
  accanto a `useMoment`, e **le quattro copie diventano una** (`sessionEnd`, `endOfHours` e le due `spanText` tolte); il report di un
  tour, le finestre e le posizioni dei turni degli eventi e i turni delle attività passano da `intervalText`; **il trattino fra inizio e
  fine è spaziato ovunque**: nel Training gli intervalli di un giorno, sulle pagine e nella mail (`TrainingMail.Span`); negli eventi la
  testa, gli slot privati, i turni delle attività e la mail della registrazione. ⚠️ Quella mail scrive ancora la fine di un turno dopo
  mezzanotte come ora sola: è la #548 (§16 punto 8).
- **La nota del validatore sul sito** ([#545][d157m], la #387, senza nota: un difetto dei tour): il pilota legge la nota del validatore e
  le regole violate di un report deciso sulla pagina del tour e sopra il form della correzione, e, per i report da modificare, nel
  blocco `flightops.myTours` di `/me`; prima solo nella mail (§13).
- **Le note di rilascio della 0.27.0**: **una migrazione additiva** (`cms_calendar_kinds.blocks`), e **nessun tipo blocca le ore**
  finché qualcuno non lo spunta in `/staff/admin/calendar-kinds`; il selettore con i giorni colorati arriva nei form dei moduli con la
  loro fase. ⚠️ **Una pagina già online con un Video o un Embed che l'hub non incornicia resta online com'è**, e si ferma alla
  ripubblicazione. **Su un'installazione nuova**, con le parole della nota: «On a fresh installation the start downloads only the FIR
  centres; airports, aircraft types, ATC positions and FRAs arrive with the first round of the `ref-data-sync` job, a few seconds after
  the first page. Until then a tour or an event naming an airport is refused as an unknown airport; if that first run fails (IVAO not
  answering), they arrive with the job's next nightly run. Installations that already have the reference data see no change.» L'editor
  di un tour è a passi, e «Segna pronto» sta nel Controllo; il menu può portare a Tours, Eventi e Training; `/staff/content` apre le
  pagine nell'albero del sito; gli intervalli si scrivono con il trattino spaziato; il pilota legge la nota del validatore sul sito.
- **Restano aperte**: le PR #534 e #535 di `dalberone`; le issue #539, #548 e #549, nate in questi giorni, e la #518 (`dalberone`), la
  #434, la #320, la #401.
- **Le versioni**: `main` dalla 0.26.0 alla **0.27.0** con la [#551][d157d], aperta una volta dal master prima della prima PR della coda, con il
  sì di Carmine in chat il 21 nov 2026 («Sì, aprila»): la 0.26.0 è consegnata, e la coda porta funzioni nuove e una migrazione additiva.
  Le altre dodici PR non toccano `Directory.Build.props`, per la regola del piano 1.53, che vale anche per la fase 4: **il design 13 §7
  («ognuna con la sua versione») si allinea**, e la MINOR la apre il master una volta.
- **Toccati:** intestazione (Versione), §8.3, §9.1, §9.3, §9.5, §9.7, §11.3 punto 5, §13 (la fase 3, la fase 4, la fase 5, la fase 6, le
  correzioni della revisione, le versioni), §16 punti 6, 7 e 8; `13-design-struttura-del-sito.md` intestazione, §3.2, §7;
  `11-design-pagine-dei-tour.md` §6; `05-design-m2.md` §8.3; `HANDOFF.md`; `CLAUDE.md` §2 (la riga dello schema dei blocchi). Le note
  del 18 e del 19 novembre non si modificano.

[d157a]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/537
[d157b]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/536
[d157c]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/540
[d157d]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/551
[d157e]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/538
[d157f]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/543
[d157g]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/544
[d157h]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/541
[d157i]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/542
[d157j]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/547
[d157k]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/546
[d157l]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/550
[d157m]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/545

**Changelog 1.56** (16 nov 2026, dopo il merge di #530): **la fase 3 chiusa, le foto che sono foto e il form che riapre quello che ha salvato**.
Sette PR unite il 15 e il 16 novembre, dopo la #522 (il piano 1.55), sette note, tutte del 15 novembre. Sono chiuse **la #376, la #377,
la #488, la #519 e la #521**. **La fase 3 è chiusa: diciassette PR su diciassette**, con la 3.14. **Una migrazione nuova**, additiva
(`AddAtcPositionFrequency`, della 3.14). `main` resta alla **0.26.0**; **sulla prova gira ancora la 0.16.0**, e con la fase 3 chiusa viene
ora **la consegna della 0.26.0** («Prima la fase 3», piano 1.51): prima Carmine rinnova il segreto OAuth di prova, che IVAO rifiuta con
`invalid_client`.

- **Le frequenze dalle postazioni, la 3.14** ([#523][d156a], design §5.8, nota `2026-11-15-le-frequenze-dalle-postazioni`):
  `ref_ivao_atc_positions` ha **`frequency`** (`varchar(8)`, scritta con tre decimali come la legge un controllore, `118.700`; zero,
  negativa, non numerica o troppo larga è nessuna frequenza), con **una migrazione additiva** di `HubDbContext`, riempita dal sincronismo
  della notte e vuota finché non è passato; `AtcPositionDto.Frequency` sta in fondo ed è facoltativa, perché i test degli eventi
  costruiscono le loro postazioni con cinque valori. **`GET /api/atc/positions?q=`** (`Core/Ivao/DivisionAtcPositionEndpoints.cs`,
  dietro `Content.Edit`) risponde le postazioni della divisione, filtrate in memoria da `OfDivisionAsync` senza un metodo nuovo
  nell'interfaccia: **un endpoint scritto a mano in più** nel perimetro IVAO del nucleo, nel conteggio del §16.6. Il form generato ha
  **`Suggestion.fills`**: un suggerimento scelto dalla lista scrive i campi accanto, lo stesso testo digitato niente, e quello che IVAO
  lascia vuoto svuota la riga; il nominativo di `frequencyTable` è annotato `atcPosition`. Sopra il form, una segnalazione per ogni riga
  che IVAO ora descrive altrimenti, con «**Riallinea**». **La riga ha `name`**, facoltativo e non tradotto, e la colonna si disegna solo se
  una riga ne ha uno: **deciso da Carmine** in chat al master il 15 nov 2026, «[Sì, il campo
  name](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/523#issuecomment-6901335039)». Le altre scelte sono della sessione, dentro il
  §5.8. Dei rilievi della [revisione](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/523#issuecomment-6901334753) il 5 resta com'è,
  con la ragione nella PR: «Riallinea» costruisce la riga dalle `props` dell'ultimo disegno, quindi una battuta scritta in un altro campo
  meno di 150 ms prima del clic si perde; servirebbe un `onApplyProps` che prende una funzione, un cambio dell'editor che `TableTools`
  dividerebbe (§9.3, §10, §16 punto 6).
- **Un documento al posto di una foto** ([#525][d156b] e [#528][d156c], la #488, note `2026-11-15-un-documento-al-posto-di-una-foto` e
  `2026-11-15-il-selettore-delle-foto`, **decise da Carmine** in chat al master il 15 nov 2026, «[A+B, B per
  prima](https://github.com/SkyMistery/Ivao-Italy-Hub/issues/488#issuecomment-6895536882)»): **la pubblicazione rifiuta un file che non è
  un'immagine dove la pagina disegna una foto** — ogni file che il corpo nomina e la copertina di una notizia — con
  `errors.content.mediaNotPicture` sul percorso del campo (`ContentPublishService.FilesThatAreNotPicturesAsync`, accanto alla foto da
  scegliere della 3.15). Conta il tipo letto dai byte, non la categoria, che si cambia a mano; il file di un documento resta libero, e
  l'immagine per i social resta fuori. **Il selettore di un campo foto offre solo immagini** (`filter[picture]=true`, `LIKE 'image/%'` sul
  tipo): la foto è la regola, e `.meta({ mediaAnyFile: true })`, oggi solo sul file di un documento, offre tutto. Le forme sono scelte
  delle due sessioni (§9.3, §16 punti 5 e 6).
- **Il file ancora da scegliere** ([#529][d156d], la #377, nota `2026-11-15-il-file-ancora-da-scegliere`, **decisa da Carmine** in chat
  al master il 15 nov 2026, «[A: file da scegliere](https://github.com/SkyMistery/Ivao-Italy-Hub/issues/377#issuecomment-6895537436)»): il
  form dal vivo applica anche quando l'unica cosa che lo schema rifiuta è un campo media ancora vuoto (`filesToChoose`, `applicable`), e
  il valore applicato non ha la chiave di quel file. Il testo alternativo di un'Immagine scritto prima di sceglierne il file non si perde
  più, e così ogni campo di una voce di Galleria o di un logo. Un altro rifiuto non applica niente, come prima (§16 punto 6).
- **Il form riapre quello che ha salvato** ([#530][d156e], nota `2026-11-15-il-form-riapre-quello-che-ha-salvato`, trovato provando a
  schermo la 3.14; **la PR a parte l'ha decisa Carmine** in chat al master il 15 nov 2026, «[Fix a parte dopo la
  #529](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/530#issuecomment-6921844776)»; il modo è della sessione): un valore salvato senza un campo tradotto facoltativo dentro una voce di un elenco si riapriva
  invalido, e il pannello di un blocco non applicava più niente, senza dirlo. **`withUnwrittenBlanks`** rimette vuoti, a ogni profondità,
  **solo i campi facoltativi** che il salvataggio ha tolto; aprire e salvare senza toccare scrive quello che c'era. Con la #530 unita, una
  tabella delle frequenze già salvata con una postazione senza nota riceve di nuovo le modifiche del pannello (§13, §16 punto 6).
- **Le etichette dei numeri dei tour** ([#526][d156f], la #521, nota `2026-11-15-le-etichette-dei-numeri-dei-tour`, scelta della
  sessione dentro quello che la issue le chiedeva di decidere): **nessuno dei quattro blocchi di dati dei tour prende un'etichetta**
  (`openIssues`, `reviewQueue`, il riepilogo di `myTours`, `errorCatalog`), perché in tutti il numero sta dentro una frase con il suo
  plurale, mai da solo con una parola sotto. ⚠️ Trovato strada facendo: **il riepilogo di `flightops.myTours` non ha le forme del
  plurale** (`blocks.myTours.summary`: «1 tour completati», «1 leg accettate»), un difetto delle parole dell'hub, **ancora senza issue**
  (design §5.7).
- **Il deadlock da solo nel nucleo** ([#527][d156g], la #519, nota `2026-11-15-il-deadlock-da-solo-nel-nucleo`, nella direzione decisa
  da Carmine in chat al master il 14 nov 2026, «Sì a tutte e cinque, come raccomandi»; la forma è di una sessione del maintainer):
  `WriteConflicts` ha la terza domanda, **`Deadlock`**, per i posti dove una chiave duplicata non è attesa (le prenotazioni e la
  generazione degli slot degli eventi, la presa in carico dei PIREP). `Deadlocked` degli eventi e `IsDeadlock` della revisione dei tour
  spariscono, e il comportamento non cambia. **`ArchitectureTests.NobodyButWriteConflictsAsksWhetherAnotherWriteWon`** rifiuta, fuori da
  `WriteConflicts.cs`, i nomi `DuplicateKeyEntry` e `LockDeadlock` e un `Message` seguito da `"Duplicate` (§9.7, §16 punto 18,
  `CLAUDE.md` §2).
- **La #376 è chiusa senza PR**, come già fatta dalla 3.15 (Carmine in chat al master il 15 nov 2026, «[Chiudi, issue
  Video/Embed](https://github.com/SkyMistery/Ivao-Italy-Hub/issues/376#issuecomment-6895535657)»): un'Immagine senza file la ferma già
  `errors.content.mediaToChoose`. Il caso di un Video o di un Embed su un host fuori dall'elenco, che si pubblica e mostra l'avviso
  dell'editor al pubblico, è la **#524**, aperta.
- **Le note di rilascio della 0.26.0**, da aggiungere a quelle dei piani 1.53, 1.54 e 1.55: **una migrazione additiva**
  (`ref_ivao_atc_positions.frequency`), e **le frequenze arrivano con il primo sincronismo dei dati di riferimento** dopo la consegna:
  fino ad allora il pannello lo dice e la frequenza si scrive a mano; **l'impronta `rules` cambia anche con la 3.14** (`frequencyTable`
  ha `name` e l'annotazione del nominativo): i file per Claude scaricati prima si riscaricano; ⚠️ **una pagina già online con un
  documento al posto di una foto resta online com'è**, e la sua versione successiva non esce finché il file non è cambiato; **un campo
  foto offre solo immagini**; quello che si scrive in un blocco prima di sceglierne il file non si perde; **un blocco riaperto si
  modifica di nuovo** anche se una sua voce era stata salvata senza un testo tradotto facoltativo, e nessun corpo si riscrive.
- **Restano aperte**: la #518 (`events.atcCoverage`, a `dalberone`), la #524, la #434, la #387, la #325, la #320, la #401, e il plurale del
  riepilogo di `myTours`, da aprire come issue.
- **Le versioni**: `main` resta alla **0.26.0**. Nessuna delle sette PR tocca `Directory.Build.props`, per la regola del piano 1.53.
- **Toccati:** intestazione (Versione), §9.3, §9.7, §10, §13 (la fase 3, le correzioni della revisione), §16 punti 5, 6 e 18;
  `12-design-editor-fase-3.md` intestazione, §3, §5.7, §5.8, §7; `HANDOFF.md`; `CLAUDE.md` §2 (la riga di `WriteConflicts`). Le note
  del 15 novembre non si modificano.

[d156a]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/523
[d156b]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/525
[d156c]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/528
[d156d]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/529
[d156e]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/530
[d156f]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/526
[d156g]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/527

**Changelog 1.55** (15 nov 2026, dopo il merge di #511): **domande e risposte, le etichette dei numeri e il primo giro dei job dopo la pagina**.
Otto PR unite il 15 novembre, dopo la #509 e la #510 (il piano 1.54), cinque note, tutte del 14 novembre. Sono chiuse **la #399, la #460,
la #461 e la #499**. La fase 3 è a **sedici PR su diciassette**: anche la 3.13; resta la 3.14, e con la 3.13 unita possono partire anche le
correzioni del blocco immagine che la aspettavano (#488, #376, #377). Nessuna migrazione nuova. `main` resta alla **0.26.0**; **sulla prova
gira ancora la 0.16.0**, e la consegna viene dopo la fase 3 («Prima la fase 3», piano 1.51).

- **Domande e risposte e le etichette dei numeri, la 3.13** ([#511][d155a], design §5.4 e §5.7, nota
  `2026-11-14-domande-e-risposte-e-le-etichette`): `accordion` cresce, come dice il §5.4, e non diventa un blocco nuovo: **`title`**
  tradotto e facoltativo (un `h2` sopra le domande, che restano `h3`), **`numbered`** (il numero fa parte delle parole della domanda,
  «1. Quando?») e **`initially`** (`closed`, `first`, `all`; di default `closed`, com'era ogni blocco, e un valore sconosciuto si legge
  `closed`). `allowMultiple` resta, perché un corpo salvato non si riscrive: con `all` le risposte sono a più aperte qualunque cosa dica,
  con `closed` e `first` decide lui; la frase sotto la casella lo dice, e per questo **il form generato disegna il suggerimento anche
  sotto un interruttore**. Una risposta resta un testo, con più paragrafi e un elenco (la risposta 2 di Carmine del 31 ottobre). **Ogni
  voce di `stats` e di `networkStats` ha `label`**, tradotta e facoltativa: l'etichetta è della prima voce che chiede quel numero, e
  vuota lascia la parola dell'hub. Sono scelte della sessione, dentro il design. **Decise da Carmine**, in chat al master il 14 nov 2026:
  i blocchi di dati dei moduli che mostrano numeri hanno le stesse etichette, come dice la lettera del §5.7, ma non in questa PR —
  `events.atcCoverage` con la issue **#518**, a `dalberone`, «[Sì a tutte e cinque, come
  raccomandi](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/511#issuecomment-6883307038)», e i blocchi dei tour con la **#521**,
  «[Issue a parte per i tour](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/511#issuecomment-6883857820)». **La richiesta dal vivo di
  un blocco di dati porta la domanda, non le parole** (`questionOf`, `web/src/blocks/data.ts`): un caso (b) del meccanismo dei blocchi
  di dati, **scelto dal master** nella revisione (rilievo 1) e fatto dentro la PR, perché ogni lettera di un'etichetta faceva una
  richiesta e una chiave della cache nuove. L'elenco chiuso resta di ventisei; il server non cambia (§9.3, §16 punti 5 e 6).
- **Il blocco del template arriva alle righe** ([#513][d155b], la #460, nota `2026-11-14-il-blocco-del-template-sulle-righe`, **decisa
  da Carmine** in chat al master il 14 nov 2026, come raccomandato, «[Sì a tutte e cinque, come
  raccomandi](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/513#issuecomment-6883306581)»): una riga dentro una sezione `locked` è
  bloccata a ogni profondità, con o senza `key`, **anche una riga a cui il template dà una `key` e che lascia libera**; una riga libera va
  fuori dalla sezione bloccata. Una regola sola in `templateRules.ts`, letta dalla barra sulla pagina, dalla struttura e dall'import da
  Claude; sulla pagina una sezione bloccata non si trascina più (§9.3).
- **Un tasto fuori dal form applica l'ultima battuta** ([#513][d155b], la #461, nota `2026-11-14-un-tasto-fuori-dal-form`, senza
  domande): il form dal vivo applica la battuta che aspetta la sua pausa anche a un tasto premuto fuori dai suoi campi, in cattura sul
  documento come il clic dell'8 novembre. Prima Tab, poi Esc (o ⌘D, ⌘Z) dentro la pausa perdevano la battuta (§16 punto 6). ⚠️ La strada
  della tastiera non ha un e2e.
- **«Un'altra scrittura ha preso questa chiave?»** ([#512][d155c] del nucleo, poi [#514][d155d] degli eventi, [#516][d155e] del
  training e [#517][d155f] dei tour, la #499, nota `2026-11-14-un-altra-scrittura-ha-preso-la-chiave`, scelta di una sessione dentro la
  direzione della issue): **`WriteConflicts`** ha due domande, `AnotherWriteWon` (chiave duplicata o deadlock: si riprova, o si risponde
  409) e **`DuplicateKey`** (solo la chiave: «qualcun altro tiene questa cosa»), tutte e due sulla catena intera e sul codice d'errore,
  mai sulle parole del messaggio. Le sette copie spariscono. Cambiano tre risposte, come la issue chiedeva: un collegamento con Discord
  il cui account è già preso è `Taken` anche quando la chiave arriva più in basso di un livello, e una richiesta di training o un PIREP
  che perde la sua chiave lo dice a qualunque profondità, e non lo dice più per un errore che ha solo la parola «Duplicate». Con il sì di
  Carmine è aperta la **#519**: il deadlock da solo è ancora chiesto in due posti dei moduli, e un test d'architettura contro le copie di
  `WriteConflicts` (§9.7, §16 punto 18, `CLAUDE.md` §2).
- **Il primo giro dei job dopo la pagina** ([#515][d155g] del nucleo e [#520][d155h] dei tour, la #399, nota
  `2026-11-14-il-primo-giro-dei-job-dopo-la-pagina`): il primo controllo del recupero viene **non prima di 5 s dall'avvio, quando nessuna
  richiesta è in corso da 3 s, e non dopo 30 s** (`JobCatchUp.UntilFirstCheck`); le richieste in corso sono **un contatore solo per
  processo** (`RequestsInFlight`), che leggono anche la riga `STOP` e `others_n`. Sul banco, a una CPU, il giro cadeva dentro la prima
  pagina in 6 avvii su 9 e ora in nessuno; il guadagno di tempo lo diranno i file della prova dopo una consegna. Le scelte del §2 sono
  della sessione, nel caso (b). **Decisa da Carmine** in chat al master il 14 nov 2026, «[Sì a tutte e cinque, come
  raccomandi](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/515#issuecomment-6883305981)»: **`flightops-flight-checks` scrive la
  sua riga in `hub_jobs_log` a ogni giro**, anche quando non trova niente, e gira una volta per occorrenza del suo cron e non una volta
  per processo (la #520, che chiude la #399). ⚠️ Il commento di `ScheduledJobs` cita ancora i controlli dei voli come esempio di un job
  che non scrive la sua riga: si corregge alla prossima PR che tocca quel file (§5.2, §11.3 punto 2; `velocita-del-sito.md` §4, C5 fatta).
- **Le note di rilascio della 0.26.0**, da aggiungere a quelle dei piani 1.53 e 1.54: nessuna migrazione nuova; **l'impronta `rules`
  cambia anche con la 3.13** (`accordion`, `stats`, `networkStats`): i file per Claude scaricati prima si riscaricano; **un'etichetta di
  un numero scritta in una lingua sola ferma la pubblicazione**, come ogni testo tradotto facoltativo; **in una sezione bloccata di un
  template le righe non si aggiungono, non si spostano e non si eliminano più**, anche quelle a cui il template dà una `key` libera: chi
  vuole una riga libera la mette fuori dalla sezione bloccata; **il primo giro dei job** viene fra 5 e 30 s dopo l'avvio, dopo 3 s senza
  richieste (`docs/DEPLOYING.md`); **`flightops-flight-checks` scrive una riga a ogni giro**, al più sei l'ora, anche «No report waiting
  for its checks.».
- **Le versioni**: `main` resta alla **0.26.0**. Nessuna delle otto PR tocca `Directory.Build.props`, per la regola del piano 1.53.
- **Toccati:** intestazione (Versione), §5.2, §9.3, §9.7, §11.3 punto 2, §13 (la fase 3, le correzioni della revisione), §16 punti 5, 6 e
  18 (nuovo); `12-design-editor-fase-3.md` §3, §5.4, §5.7; `test/velocita-del-sito.md` §4; `HANDOFF.md`; `CLAUDE.md` §2 (una riga per
  `WriteConflicts`). La nota `2026-10-30-una-pagina-scritta-con-claude` non si modifica: l'impronta che cambia con la 3.13 sta nel §3 del
  design.

[d155a]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/511
[d155b]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/513
[d155c]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/512
[d155d]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/514
[d155e]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/516
[d155f]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/517
[d155g]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/515
[d155h]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/520

**Changelog 1.54** (14 nov 2026, dopo il merge di #509): **la tabella, gli indirizzi che si possono seguire e le parole del browser**.
Diciassette PR unite il 14 novembre, dopo la #489 e la #490 (il piano 1.53), sette note. **I lotti 3, 8 e 10 della revisione sono chiusi**
(la #321, la #328 e la #334). La fase 3 è a **quindici PR su diciassette**: anche
la 3.12; restano la 3.13 e la 3.14, in fila. Nessuna migrazione nuova. `main` resta alla **0.26.0**; **sulla prova gira ancora la 0.16.0**,
e la consegna viene dopo la fase 3 («Prima la fase 3», piano 1.51).

- **La tabella, la 3.12** ([#506][d154a], design §5.1, nota `2026-11-14-la-tabella`): incolla da un foglio, importa un file (CSV, XLSX,
  XLS, ODS), crea N × M, e scrive nella **griglia**, la seconda eccezione dichiarata del form generato (`BlockRegistration.editedAsGrid`),
  in un `Dialog` del nucleo con la misura nuova **`wide`**, con le `LocaleTabs` del form ora esportate da `shared/forms`; la griglia
  lavora su una copia e scrive con «Applica». Incolla, importa e crea sostituiscono e sono un passo di Annulla ciascuno (`onApplyProps`
  con `{ step: true }`); limiti di 20 × 200; le celle come il foglio le mostra; un a capo in una cella diventa uno spazio. **Il lettore
  dei fogli sale nel nucleo**, `web/src/shared/files/sheet.ts`, e lo usano anche le tratte dei tour. **Decisa da Carmine** in chat al
  master il 14 nov 2026, «[Sì, rowStyle](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/506#issuecomment-6876652306)»: lo stile delle
  righe è **`rowStyle`** (`lines`, `striped`, `plain`, di default `lines`) e non il `rows` del §5.1, che è già la lista delle righe; si
  scosta dalla lettera del design, che cambia qui. Le altre scelte sono della sessione, nella nota; dalla revisione: il testo di un CSV
  lo decodifica il lettore (un CSV UTF-8 senza BOM dava «LunedÃ¬»), la data corta di Excel si scrive nell'ordine della lingua della
  tabella, un Annulla delle sole intestazioni ridisegna il form. La fascia di `striped` è il colore del testo al 5 % (aggiunto a
  `docs/UI-GUIDELINES.md`, «no free colour»). L'elenco chiuso resta di ventisei (§8.3, §9.3, §16 punto 6).
- **Il lotto 3 dei contenuti** ([#493][d154b] e [#494][d154c], la #321, lotto 3 della revisione, note
  `2026-11-14-il-lotto-3-dei-contenuti` e `2026-11-14-la-pagina-con-figlie`): una busta malformata è un 400; lo slug corretto da chi
  approva passa dalle regole dello slug; **un indirizzo scritto in un contenuto è vuoto, un percorso del sito, un'àncora o un indirizzo
  `http(s)`, `mailto:`, `tel:`**, e il resto si rifiuta al salvataggio e alla pubblicazione, nei corpi, nel Markdown e nella voce del
  calendario (`SiteDestinations.IsFollowable`; scelta della sessione nella direzione della issue). **Decise da Carmine** in chat al master
  il 14 nov 2026, [riportate sulla PR](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/493#issuecomment-6874727366): **una pagina con
  figlie non si cancella**, «Si rifiuta», con un gancio nuovo del CRUD, `BeforeDelete`, dopo il permesso; e **il selettore del
  genitore** offre le pagine online che chi scrive può leggere e quelle che può modificare, bozze comprese, «Filtrare». Con la #494 due
  scritture delle stesse righe insieme (la versione della pubblicazione, l'indirizzo di una pagina nuova) sono un **409**, non un 500
  (`WriteConflicts.AnotherWriteWon`). **La #321 è chiusa** (§9.3, §16 punto 6).
- **Le parole dei controlli del browser** ([#504][d154d], la #386, nota `2026-11-14-le-parole-dei-controlli-del-browser`, **decisa da
  Carmine** sulla issue, «[Sì, la A](https://github.com/SkyMistery/Ivao-Italy-Hub/issues/386#issuecomment-6875853798)», e sulla variante
  della nota, «[No, a tutta l'app](https://github.com/SkyMistery/Ivao-Italy-Hub/issues/386#issuecomment-6875960000)»): una mappa d'errori
  di zod del nucleo, `web/src/shared/forms/zodWords.ts`, data all'avvio, dice le chiavi del server (`errors.text.tooLong`,
  `errors.required`) e una nuova, `errors.invalid`, nella lingua sullo schermo, per ogni lettura di zod del browser. Mai messaggi negli
  schemi (§16 punto 6, design M0 §7.5, `CLAUDE.md` §2 «Validation»). Sotto di lei, in coda, la [#501][d154e] (la #384, senza nota: un
  difetto dentro il meccanismo), **un campo suggerito chiuso dice «Cerco…»** finché la risposta alla ricerca non arriva, e
  `form.suggest.emptyClosed` parla di ogni campo e non delle voci del menu (`SchemaForm` prende `suggestSearching`).
- **Le richieste in corso nella diagnostica** ([#505][d154f], la #402, nota `2026-11-14-le-richieste-in-corso-nella-diagnostica`,
  **decisa da Carmine** sulla issue, «[Sì 402](https://github.com/SkyMistery/Ivao-Italy-Hub/issues/402#issuecomment-6875865214)»): la
  rotta dei blocchi dati con il tipo registrato, la colonna `others_n` in fondo, `in flight N` nella riga `STOP` di `starts.txt` (§11.3
  punto 2; `docs/internal/test/velocita-del-sito.md` §5, fatta).
- **MapLibre solo dove si disegna una mappa** ([#502][d154g], la #400, senza nota): `RouteMap` passa dal barile con `React.lazy`
  (`LazyRouteMap`), e il file d'ingresso scende **da 2114 a 1077 KB** (quello che si scarica alla prima visita, compresso con brotli, da
  696 a 457 KB). È il C3 di `velocita-del-sito.md` §4. Nessun componente nuovo.
- **I tour, lotti 10 e 8 della revisione** ([#491][d154h], la #334 punti 1, 2 e 4; [#492][d154i] e [#495][d154j], la #328 punti 2–9 e 11;
  senza note: difetti dei tour, `2026-10-23-chi-puo-prende-la-issue`): un blocco dati dei tour la cui richiesta è fallita lo dice; i form
  dal vivo dei tour applicano il testo com'è sullo schermo, senza i limiti negli schemi live — **il punto 2 della #334 che il piano 1.53
  lasciava aperto** —; un volo che atterra dopo mezzanotte mostra la sua data; la coda dell'agente legge finché trova 200 report che
  può decidere; i risultati dell'agente legati alla versione del report (409); un report che fallisce i controlli non ferma gli altri;
  le lunghezze dei campi del PIREP; **una correzione tiene i suoi voli** e **la vista del pilota sui suoi report**, decise da Carmine il
  21 ott 2026 ([sulla issue](https://github.com/SkyMistery/Ivao-Italy-Hub/issues/328#issuecomment-6310357172)); due invii insieme sotto un
  lock del database sul pilota, due accettazioni insieme sotto il lock dell'iscrizione.
- **La pulizia dei sottotour** ([#496][d154n], la #328 punto 10, nota `2026-11-14-la-pulizia-dei-sottotour`, **decisa da Carmine** in
  chat al master, A, «[Col contenitore](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/496#issuecomment-6874810397)»): un sottotour si
  pulisce solo con il suo contenitore e intanto aspetta; il contenitore aspetta finché aspetta uno dei suoi sottotour; i tour di primo
  livello si trattano prima. Completa il §3 della nota `2026-09-25-la-conservazione-dei-tour`, che non si riscrive (design M2 §10).
  **La #328 è chiusa.**
- **Un CSV è il testo scritto** ([#507][d154o] del nucleo e [#508][d154p] dei tour, la #334 punto 3, nota
  `2026-11-14-il-csv-e-il-testo-scritto`, **decisa dal master** in chat con la sessione di lavoro, dentro quello che il design dell'editor
  §5.1 e il design M2 §8.4 hanno già deciso): il lettore dei fogli del nucleo passa `raw` quando il file è testo, così SheetJS non deduce
  numeri né date da un CSV (prima `01/10/2026` diventava il 10 gennaio, e `1,5` diventava 15); con la #508 **un rilascio di una leg che
  non è ISO si rifiuta sulla sua riga** anche in un CSV. Un XLSX, XLS o ODS si legge come prima. **La #334 è chiusa** (§16 punto 6;
  design dell'editor §5.1; design M2 §8.4).
- **Le vocali accentate dell'italiano** ([#509][d154q], la #374, senza nota): 36 stringhe di `locales/it/common.json` e
  `locales/it/errors.json` scrivevano una vocale accentata come lettera e apostrofo («Proprieta'», «e'», «piu'»); ora con la vocale
  accentata.
- **Il blocco delle card dei tour legge solo i nomi dei suoi stati** ([#503][d154k], la #498, senza nota): uno stato che non è un testo
  rispondeva 500, un numero scritto come testo era letto come lo stato con quel numero; ora `BlockProps.ReadTexts` e solo i nomi.
- **Una lista generata vuota non nomina un dipartimento** ([#500][d154l], la #385, senza nota, **decisa da Carmine** sulla issue,
  «[Sì, frase generica](https://github.com/SkyMistery/Ivao-Italy-Hub/issues/385#issuecomment-6875715562)»): `list.empty.description` dice
  «Quello che verrà aggiunto comparirà in questo elenco.», vera anche per le liste dei moduli, che non sono di un dipartimento (piano 0.72);
  nessuna schermata ha una frase sua.
- **Il riassunto delle validazioni degli eventi scrive il giorno nell'ordine della divisione** ([#497][d154m], la #442, senza nota):
  `HubDates.Day` con l'ordine di `division.json`, come il riassunto dei tour; era l'ultima data delle mail degli eventi in `yyyy-MM-dd`.
- **Le note di rilascio della 0.26.0**, da aggiungere a quelle del piano 1.53: nessuna migrazione nuova; **l'impronta `rules` cambia
  anche con la 3.12** (la tabella con `rowStyle`): i file per Claude scaricati prima si riscaricano; **un indirizzo che non si segue ferma
  ora la pubblicazione** anche di una pagina salvata prima della regola (un `//altrove`, un `javascript:`, un indirizzo relativo), e il
  salvataggio lo rifiuta: si corregge nell'editor; **una pagina con figlie non si cancella**, e le pagine già orfane restano finché chi ha
  `Content.Approve` non le sposta (la query che le trova è nella nota `2026-11-14-la-pagina-con-figlie`); **il file delle richieste ha
  una colonna in più in fondo**, `others_n`, e la riga `STOP` di `starts.txt` può avere `in flight N` (`docs/DEPLOYING.md`): chi legge
  per posizione le prime diciotto colonne non cambia niente; **un CSV si legge come testo ovunque** (la tabella e le tratte dei tour):
  un errore di Excel scritto in un CSV (`#N/A`) è ora il suo testo nella tabella, non una cella vuota, e un rilascio di una leg scritto
  in un CSV non in ISO (`01/10/2026`) si rifiuta sulla sua riga invece di diventare un'altra data; **un sottotour scaduto aspetta il suo
  contenitore** prima della pulizia mensile.
- **Le versioni**: `main` resta alla **0.26.0**. Nessuna delle diciassette PR tocca `Directory.Build.props`, per la regola del piano 1.53:
  finché una MINOR non è consegnata, le PR che entrano dopo la condividono.
- **Toccati:** intestazione (Versione), §8.3, §9.3, §11.3 punto 2, §13 (la fase 3, le correzioni della revisione), §16 punto 6;
  `12-design-editor-fase-3.md` §3, §5.1; `05-design-m2.md` §8.4, §10; `01-design-m0.md` §7.5; `test/velocita-del-sito.md` §5;
  `HANDOFF.md`; `CLAUDE.md` §2 («Validation»); `docs/UI-GUIDELINES.md` (la fascia di `striped`). La conservazione dei tour di T20a non ha
  un paragrafo suo nel corpo del piano, solo il changelog 1.07, che non si riscrive: la nota `2026-11-14-la-pulizia-dei-sottotour` sta qui
  e nel §10 del design M2.

[d154a]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/506
[d154b]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/493
[d154c]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/494
[d154d]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/504
[d154e]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/501
[d154f]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/505
[d154g]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/502
[d154h]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/491
[d154i]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/492
[d154j]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/495
[d154k]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/503
[d154l]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/500
[d154m]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/497
[d154n]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/496
[d154o]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/507
[d154p]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/508
[d154q]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/509

**Changelog 1.53** (14 nov 2026, dopo il merge di #489): **la larghezza delle foto, la galleria e le pagine dei tour per i piloti**.
Otto PR unite dal 12 al 14 novembre, sei note. La fase 3 è a **quattordici PR su diciassette**: anche la 3.10 e la 3.11; restano la 3.12,
la 3.13 e la 3.14, in fila. **La fase 6 ha il suo primo codice**: la pagina di un tour e l'elenco dei tour. Nessuna migrazione nuova.
`main` è alla **0.26.0**; **sulla prova gira ancora la 0.16.0**, e la consegna viene dopo la fase 3 («Prima la fase 3», piano 1.51).

- **La larghezza dell'immagine e il tutto schermo, la 3.10** ([#485][d153a], design §5.3, nota `2026-11-10-la-larghezza-dell-immagine`,
  0.26.0): `widthPercent` (20–100, di default 100) con una maniglia sul bordo che si muove e un cursore nel pannello, a passi di 5;
  `fullscreen`, che apre la foto nel `Dialog` del nucleo con la misura nuova `screen`. **Decisa da Carmine** in chat al master
  l'11 nov 2026, «[Sì, come la 3.9](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/485#issuecomment-6797313455)»: il `width` vecchio
  passa in `widthPercent` **alla prima scrittura dell'editor** sul blocco, non aprendolo; si scosta dalla lettera del §5.3, che cambia qui.
  Le altre sette scelte sono della sessione, nella nota: lo schema che accetta ogni intero (un terzo è 33), l'involucro del renderer dentro
  l'allineamento (`BlockRegistration.resizable`, `blocks/size.ts`), il cursore fuori dal form con `withoutDrawing`, un gesto un passo di
  Annulla (`newGesture`), il tutto schermo scritto una volta (`FullScreenPicture`), l'import che porta la larghezza vecchia, le parole
  (§9.3, §16 punto 6, §8.3).
- **La galleria in tre modi, la 3.11** ([#487][d153b], design §5.2, nota `2026-11-12-la-galleria`, chiude la #378): `layout` griglia,
  carosello o striscia; `alt` e `caption` tradotti per ogni foto; `lightbox` resta il nome e apre il tutto schermo della 3.10, con le
  frecce e i tasti, così nessun corpo si sposta. Il carosello è fatto dei pezzi del `Carousel` di Atmosphere, perché il composto scrive le
  frecce in inglese e fuori dal blocco; l'elenco chiuso resta di ventisei. Tutte scelte della sessione dentro il §5.2. ⚠️ I tasti freccia
  li gestisce la galleria: lasciati ad Atmosphere, giravano il carosello dietro la finestra aperta (un portale sta dentro il carosello per
  React). Il PDF scelto come foto, che la #378 diceva, resta aperto nella **#488**, per ogni campo di foto.
- **La mappa che aspettava la mappa di base** ([#486][d153c], nota `2026-11-11-la-mappa-che-aspettava-la-mappa-di-base`, 0.25.1,
  **decisa da Carmine** in chat al master l'11 nov 2026, «[(a) nel nucleo](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/482#issuecomment-6797452647)»):
  `RouteMap` disegna leg e marcatori su `style.load`, non sul `load` di MapLibre, che aspetta anche l'archivio della mappa di base. Trovato
  misurando la #484: senza l'archivio (CI, banco, un'installazione che non l'ha ancora caricato) la mappa delle leg mancava se aperta dopo
  il caricamento della pagina (§8.3; design M2 §8.6).
- **La pagina di un tour** ([#482][d153d], design 11 §4, nota `2026-11-10-la-pagina-di-un-tour`): la testata con le statistiche, «Il tuo
  tour», quattro schede nell'indirizzo (`?tab=overview|route|rules|reports`) che i link del server sanno aprire, l'award detto per nome.
  **Decisa da Carmine** in chat al master il 12 nov 2026, «[(a) nel modulo](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/482#issuecomment-6830756471)»:
  la testata è scritta nel modulo con i pezzi di Atmosphere e `StatTile`, non con `Hero` del nucleo; si scosta dalla lettera del §4.
- **L'elenco dei tour** ([#484][d153e], design 11 §3, nota `2026-11-10-l-elenco-dei-tour`): «I miei tour» in cima, le schede aperti, in
  arrivo e archivio (`?states=Closed` sul server, chiesto all'apertura della scheda), la ricerca e il tipo nell'indirizzo, la card con
  periodo, rating minimo, award e sottotour, la stessa del blocco `flightops.tourCards`. Scelte della sessione dentro il §3.
- **Gli errori detti per quello che sono** ([#481][d153f], la #332, lotto 9 della revisione, nota
  `2026-11-10-gli-errori-detti-per-quello-che-sono`): una terza pagina di stato, `Failed`, e `RouteError` come errore predefinito del
  router; un parametro di lista sbagliato si legge come il suo predefinito; le query si rifanno una volta e mai su un 4xx; **chi approva
  o rimanda una pagina risponde alla versione che ha letto**, 409 se la riga è andata avanti (§9.3, §16 punto 6; design M0 §7.2). Scelte
  della sessione, nella direzione della revisione. **La #332 è chiusa.**
- **Il FIR di un permesso nel bootstrap** ([#483][d153g], la #319 punto 7, senza nota: un difetto del nucleo): `/api/me` porta `fir` e
  `fromOutside` di ogni permesso, e `holdsPermission` risponde come `PermissionSet.Has` del server, riga facoltativa compresa; anche
  `PermissionHolder.Has` chiede il FIR della riga (§16 punto 7). **Il punto 10 senza regola nuova**, deciso da Carmine in chat al master
  il 10 nov 2026, «Sì, nessuna regola», [riportato sulla issue](https://github.com/SkyMistery/Ivao-Italy-Hub/issues/319#issuecomment-6781155833)
  (§16 punto 2). **La #319 è chiusa.**
- **La conferma che legge l'ultima battuta** ([#489][d153h], di `dalberone`, la #428, senza nota: un difetto del nucleo): `ConfirmDialog`
  disegna prima ciò che aspetta e poi legge l'`onConfirm` e il `confirmDisabled` più recenti, così conferma il testo che la casella mostra
  anche con un clic mandato da uno script o da un test, e una casella appena svuotata non conferma niente (§8.3, §16 punto 6). Con un clic
  vero del mouse il difetto era già sparito con la #477; la correzione lo rende indipendente da come arriva il clic, e verificabile con un
  test. ⚠️ Resta il punto 2 della #334: gli schemi dei tour con `.min(1)` tengono l'ultimo testo valido finché la casella è sbagliata.
- **La nota `2026-10-30-una-pagina-scritta-con-claude`** non si modifica dopo il merge: quello che la 3.10 e la 3.11 le aggiungono
  (l'import porta la larghezza vecchia, l'impronta `rules` cambia) va nel §3 del design dell'editor.
- **Le note di rilascio della 0.26.0**, da aggiungere a quelle della 0.24.0 e della 0.25.0: nessuna migrazione nuova (la sola è ancora
  `AddDiscordLink`, additiva, della 0.24.0); **l'impronta `rules` cambia con la 3.10 e con la 3.11**: i file per Claude scaricati prima si
  riscaricano; una foto con la larghezza vecchia e una galleria scritte prima si disegnano com'erano, e la larghezza passa in
  `widthPercent` alla prima modifica di quel blocco.
- **Le versioni**: `main` dalla 0.25.0 alla **0.26.0** (0.25.1 #486; 0.26.0 #485). Le altre sei PR non cambiano la riga: **finché una MINOR
  non è consegnata, le PR che entrano dopo la condividono e non toccano `Directory.Build.props`** (deciso dal master il 12 nov 2026, come la
  0.24.0 del piano 1.51), così due PR non litigano su una riga di versione e non rifanno la CI per lei.
- **Toccati:** intestazione (Versione), §8.3, §9.3, §13 (la fase 3, la fase 6, le correzioni della revisione), §16 punti 2, 6 e 7;
  `12-design-editor-fase-3.md` §3, §5.2, §5.3; `11-design-pagine-dei-tour.md` §3, §4; `05-design-m2.md` §8.1, §8.2, §8.6;
  `01-design-m0.md` §7.2; `HANDOFF.md`.

[d153a]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/485
[d153b]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/487
[d153c]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/486
[d153d]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/482
[d153e]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/484
[d153f]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/481
[d153g]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/483
[d153h]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/489

**Changelog 1.52** (10 nov 2026, dopo il merge di #479): **l'anteprima in una scheda e l'allineamento nella busta**. Quattro PR unite
dall'8 al 10 novembre, tre note. La fase 3 è a **dodici PR su diciassette**: anche la 3.7 e la 3.9; restano dalla 3.10 alla 3.14, in fila,
perché toccano tutte `blocks/schemas.ts` e `blocks/blocks.tsx` (design §7). Nessuna migrazione nuova. `main` è alla **0.25.0**; **sulla
prova gira ancora la 0.16.0**, e la consegna viene dopo la fase 3 («Prima la fase 3», piano 1.51).

- **L'anteprima in una scheda nuova, la 3.7** ([#476][d152a], design §4.7, senza nota, come il design chiedeva): «Apri l'anteprima»
  salva quello che c'è sullo schermo e apre la bozza salvata nella cornice del sito pubblico. La rotta sta sotto il layout pubblico
  (`_public/staff.content.$id.preview.tsx`), che **è** la cornice, rifiuti compresi; la guardia dello staff è scritta una volta per le due
  rotte (`routes/-staffGuard.tsx`). Quattro scelte della sessione, nel «Com'è andata» del §4.7: la scheda si apre sul clic, vuota, e va
  alla bozza dopo il salvataggio, perché una `window.open` dopo un `await` il browser può bloccarla; sono fermati i link di tutta la
  scheda, cornice compresa, e solo i link; notizie e documenti si disegnano con la loro schermata pubblica; la lingua scelta vale per ciò
  che dice la riga, e la cornice resta nella lingua del sito. Non provata su Firefox e Safari.
- **L'ultima battuta prima di un tasto che salva** (nota `2026-11-08-l-ultima-battuta`, [#477][d152b], 0.24.1): il sospetto è del worker
  della 3.7, e Carmine ha chiesto che lo verificasse un altro worker. Il form dal vivo applicava 150 ms dopo l'ultima battuta, e un tasto
  premuto in quella pausa lavorava sulla bozza senza di lei: «Scarica per Claude» 40 volte su 40, «Apri l'anteprima» 18 su 20. Ora **un
  clic in qualunque punto della pagina applica subito la battuta che aspetta**, in cattura sul documento, prima che il clic sia gestito:
  0 su 120 dopo. La prima strada, il blur, l'ha bocciata la CI: il fuoco lascia il campo quando il mouse scende, e negli eventi la riga
  `saveFirst` spostava «Save» prima del rilascio (§16 punto 6). ⚠️ Restano fuori un controllo che agisce alla discesa del mouse (nessuno
  di quelli che salvano, oggi) e una scheda chiusa da tastiera dentro la pausa.
- **La CI su un'immagine fissata** (nota `2026-11-09-l-immagine-della-ci`, [#478][d152c], **decisa da Carmine** in chat al master il
  9 nov 2026, «Fissa ubuntu-24.04»): nella notte fra l'8 e il 9 novembre `ubuntu-latest` è passato a `ubuntu-26.04`, dove gli host dei
  test d'integrazione esauriscono i 128 `inotify` per utente (711 test su 2410 rossi all'avvio, su una PR che non toccava .NET). Tutti i
  job girano su `ubuntu-24.04`; passare a un'immagine nuova è un cambio a parte (§11.2). ⚠️ `release.yml` gira solo su un tag: i suoi
  due job sulla 24.04 si vedono alla prossima consegna.
- **L'allineamento nella busta, la 3.9** ([#479][d152d], design §5.6, nota `2026-11-10-l-allineamento-nella-busta`, 0.25.0): `align`
  (`left | center | right`, assente = sinistra) accanto a `column` e `span`, sui sette blocchi che si dichiarano `alignable`, disegnato da
  un involucro solo del renderer e controllato dal server (`errors.body.alignUnknown`). **Decisa da Carmine** in chat al master il
  10 nov 2026, «[Sì, accetto](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/479#issuecomment-6769720262)»: l'`align` vecchio di un
  gruppo di pulsanti passa nella busta **alla prima scrittura del pannello** su quel blocco, non aprendolo, perché aprire un blocco non è
  una modifica; si scosta dalla lettera del §5.6, che cambia qui. Le altre cinque scelte sono della sessione, nella nota: come disegna
  l'involucro, il server che rifiuta anche un numero, l'import e le istruzioni per Claude, la sezione bloccata che si può ancora allineare,
  le parole dei pulsanti (§9.3, §16 punti 5 e 6). ⚠️ Cambia l'impronta `rules`: **un file per Claude scaricato prima viene rifiutato**
  (`content.import.rulesChanged`).
- **Le note di rilascio della 0.25.0**, da aggiungere a quelle della 0.24.0 (changelog 1.51): nessuna migrazione nuova; i file per Claude
  scaricati prima si riscaricano, ancora una volta; una pagina con un gruppo di pulsanti allineato si disegna com'era, e il suo `align`
  passa nella busta alla prima modifica di quel blocco.
- **Le versioni**: `main` dalla 0.24.0 alla **0.25.0** (#476 sotto la 0.24.0, non rilasciata; 0.24.1 #477; 0.25.0 #479; #478 non cambia
  il pacchetto).
- **Toccati:** intestazione (Versione), §9.3, §11.2, §13 (la fase 3), §16 punti 5 e 6; `12-design-editor-fase-3.md` §5.6;
  `docs/UI-GUIDELINES.md` (l'allineamento di un blocco, dal «Da portare nel piano» del design); `HANDOFF.md`.

[d152a]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/476
[d152b]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/477
[d152c]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/478
[d152d]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/479

**Changelog 1.51** (7 nov 2026, dopo il merge di #474): **l'editor prende forma, e il membro collega il suo Discord**. Venti PR unite
dal 5 al 7 novembre, tredici note. La fase 3 è a **dieci PR su diciassette**: 3.0a, 3.0b, 3.1, 3.2, 3.3, 3.4, 3.5, 3.6, 3.8, 3.15. Una migrazione additiva.
`main` è alla **0.24.0**; **sulla prova gira la 0.16.0**, e Carmine ha scelto di finire la fase 3 prima della prossima consegna («Prima la
fase 3», 6 nov 2026, in chat al master).

- **Le sezioni si vedono, la 3.1** ([#457][d151a], design §4.1; nota `2026-11-05-le-fessure-e-l-anteprima-vuota`, 0.23.0): etichette e
  fessure «+ sezione» nel modo di composizione. **Decisione di Carmine** in chat al master il 5 nov 2026, «Dalla barra della sezione»: il
  modo di inserire una sezione o una riga è la barra di quella scelta, sopra e sotto; le strisce sono la scorciatoia col mouse. La «+ riga
  sopra/sotto» l'ha aggiunta una sessione, e Carmine lo sa. Non provata su un telefono vero.
- **Barra e pannelli, la 3.2** ([#471][d151b], design §4.2, 0.24.0): la barra dello staff si chiude da sola all'apertura dell'editor e
  torna com'era all'uscita; `SidebarProvider` sale in `StaffLayout`; due separatori veri fra le colonne, le larghezze in `localStorage`.
- **Le voci ripetute si chiudono, la 3.3** ([#458][d151c], design §4.3; nota `2026-11-05-la-voce-sola-nasce-aperta`, 0.23.0): tocca ogni
  form di ogni modulo. **Decisa da Carmine** in chat al master il 5 nov 2026, «Sì, aperta»: un elenco con una voce sola la mostra aperta.
- **I media, la 3.4** ([#462][d151d], design §4.4, 0.23.0), con il focus della casella di ricerca ([#463][d151e]). Il trascinamento vero
  dal desktop resta da provare a mano.
- **La pagina scelta nei blocchi, la 3.5** ([#472][d151f], design §4.5, 0.24.0): `.meta({ address: true })`, il campo resta aperto. Chi scrive in
  un modulo senza `Content.Edit` riceve le schermate e, con `Links.View`, i link: la pagina la scrive per intero. ⚠️ Cambia l'impronta
  `rules`: **un file per Claude scaricato prima viene rifiutato** (`content.import.rulesChanged`), e va riscaricato.
- **La barra di formattazione e i colori del testo, la 3.6** ([#474][d151t], design §4.6; nota `2026-11-07-la-barra-di-formattazione`; 0.24.0): grassetto, corsivo,
  barrato, elenchi, link e quattro colori in ogni campo disegnato da `MarkdownContent`, anche di un modulo (§16 punto 6). **Decisa da Carmine** in chat al master il 7 nov 2026, «(a)
  schiarito col bianco»: il verde acqua sugli sfondi scuri è `aurora-light` col 40 % di bianco, perché la sua famiglia non ha un tono che arrivi a 4,5 : 1; misurato 5,04 : 1 sullo
  sfondo peggiore. Scelte della sessione: quattro pacchetti al posto di `remark-gfm` e `remark-directive` interi, perché un corpo salvato si disegni come prima (§8.3). Sugli sfondi
  scuri blu e azzurro sono quasi uguali: resta da guardare a schermo.
- **L'altezza dell'interattivo, la 3.8** ([#459][d151g], design §5.5; nota `2026-11-05-l-altezza-dell-interattivo`): nessuna barra fino a 2000 px.
  **Decisa da Carmine** in chat al master il 5 nov 2026, «(c) resta la barra»: oltre i 2000 px la cornice si ferma e la barra resta,
  scostandosi dalla frase del design «la cornice non scorre mai» (§9.3).
- **I link e le foto alla pubblicazione, la 3.15** ([#473][d151s], design §5.9; note `2026-11-07-la-foto-rimasta-da-scegliere`, `2026-11-07-le-scelte-del-controllo-dei-link`;
  0.24.0): un indirizzo del sito dentro un blocco deve portare a una schermata o a un contenuto online, e non a qualcosa di meno visibile della
  pagina. **Una foto rimasta da scegliere ferma la pubblicazione** e ora è nel codice. **Decisa da Carmine** in chat al master il 7 nov 2026, «A, dichiarato in
  C#»: `IBlockDescriptor.RequiredMedia` per `image`, `gallery` e `logoGrid`, **eccezione dichiarata** a «il server non replica gli schemi»: solo questo dato e
  solo per questo scopo, tenuta insieme da `web/src/app/blockRequiredMedia.test.ts`. ⚠️ I limiti, accettati da Carmine prima del merge: due pagine nuove che si
  linkano a vicenda non escono insieme; il controllo ferma anche «Pronta per l'approvazione»; vale nell'istante della pubblicazione e solo per `cms_contents`
  (§9.3, §16 punto 6; design M1 §8.2).
- **L'anteprima vuota, due volte** (note `2026-11-05-le-fessure-e-l-anteprima-vuota` e `2026-11-07-la-barra-che-si-chiude-e-l-anteprima-vuota`):
  la trappola del 6 ottobre è tornata con la 3.1 e con la 3.2, ogni volta prima del merge, ed è `e2e/full/preview.spec.ts` che l'ha presa. Nella 3.2 la
  barra si chiudeva con le sezioni già nel documento: ora la colonna della pagina nasce dopo, prima del primo disegno. **Sul banco vero**: senza
  la correzione vuota 10 su 10 già a ×4, con la correzione 0 su 10. ⚠️ La tabella della nota è con l'API simulata, dove la finestra si
  apre solo da ×16: la nota è unita e non si tocca, e vale questa riga. `main` non è stato misurato sul banco vero. Il perché dentro il browser
  resta non spiegato. **La barra mossa a mano mentre la pagina si carica** (misura chiesta da Carmine, 7 nov 2026): 0 anteprime vuote su 90, sul banco vero a ×4, ×8 e
  ×16, ma **il rischio non è escluso**, perché nessuna corsa valida è caduta nella finestra del guasto: il gesto più precoce arriva a caratteri già arrivati, e trattenerli
  nasconde il guasto anche nella build difettosa (controprova: `none` 8 su 8 vuote senza la correzione, `held-none` 0 su 8). Non misurati: caratteri ritardati di poco, una rete
  vera, un clic umano. Nessuno ha visto il caso, quindi nessuna issue: si riapre se qualcuno lo vede.
- **Una select dice ciò che manda** (note `2026-11-06-il-campo-rimesso-a-niente`, `-il-filtro-rimesso-a-tutti`, `-il-pannello-rimesso-a-niente`;
  [#466][d151h], [#468][d151i], [#470][d151j]; 0.23.1): la `Select` di Radix senza `value` torna non controllata e disegna l'ultima scelta. Nel
  form generato e nei filtri era una stranezza; ⚠️ **nel dialogo di approvazione era un difetto vero**: mostrava un genitore e pubblicava con
  `parentId: null`, e per il menu lo stesso. **Le approvazioni passate possono aver messo pagine fuori posto: nessuno le ha guardate** (§16 punto 6).
- **Una select chiusa parla la lingua dello schermo** (`2026-11-06-il-segnaposto-delle-select`, [#469][d151k], confermata da Carmine in chat
  al master il 6 nov 2026, «[Confermo 469](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/469#issuecomment-6688464947)»), e **il form di un grant
  nomina i dipartimenti** ([#467][d151l]). La issue #383 parla di questo e resta aperta: copre anche le select scritte a mano, non ricontrollate.
- **Il membro collega il suo Discord** (`2026-11-05-il-collegamento-con-discord`, [#464][d151m], **decisa da Carmine** in chat alla sessione di
  lavoro il 5 nov 2026, tutte e quattro le raccomandazioni; 0.24.0): OAuth con il solo `identify`, un pulsante in `/me`, il nome lo vede solo il membro,
  nessun token conservato. Migrazione additiva `AddDiscordLink`, con l'indice unico su `discord_id`, che finora il codice ha sempre lasciato `NULL`.
  **Mai provato con un'applicazione Discord vera**: Carmine ha scelto di unire lo stesso («Anche senza prova», 6 nov 2026). Il bot resta M6
  (§6.1, §7, §9.1, §9.7, §13 riga M6).
- **Le azioni di un evento dette dal server** (`2026-11-01-le-azioni-di-un-evento-dal-server`, [#438][d151n] nel nucleo, [#439][d151o] negli eventi, di
  `dalberone`, **decisa da Carmine** il 1° nov 2026, «Tutte come consigli»): `CrudOptions.ToDetailPage` e `RouteDefinition.unscoped` (§9.7, §16
  punto 6; design M0 §7.3; design M4 §7.2). Con loro [#426][d151p], i rilievi web del lotto 10.
- **Fuori dalle note**: [#456][d151q], tre cose che le istruzioni per Claude lasciavano poco chiare; [#465][d151r], i promemoria dell'host di prova
  che scattavano in mezzo a un test di Training.
- **`CLAUDE.md` §2**, la riga «a permission on one row only», nomina la rotta accanto alla voce del menu (nota del 1° nov), e la regola «never replicates the schemas»
  dichiara l'eccezione `RequiredMedia` (nota `2026-11-07-la-foto-rimasta-da-scegliere`): il file è del maintainer, e le due righe le aggiunge il master su suo sì in chat, 7 nov
  2026, «Sì, aggiungila», due volte.
- ⚠️ **Da fare, e non fatto qui**: un numero con `choices` non ha una via di ritorno a «niente» (riportato da una sessione, non verificato). Due
  righe `prova-claude-*` del 5 nov nel banco locale `ivaohub_e2e`, di nessuno.
- **Le note di rilascio della 0.24.0**: la migrazione parte da sola all'avvio; le pagine già pubblicate con un interattivo che disegna fuori dal
  flusso, usa un margine negativo, dà a `body` l'altezza della cornice o apre un pannello con una scelta vanno ripubblicate; i file per Claude si
  riscaricano; il collegamento con Discord resta spento finché `secrets/*.json` non ha la sezione `Discord`; **una pagina già online con un link rotto o una
  foto mancante resta com'è, e la sua versione successiva non esce** finché non è corretta, quindi lo staff può incontrarlo ripubblicando.
- **Le versioni**: `main` dalla 0.22.0 alla **0.24.0** (0.22.1 #456; 0.23.0 #458, #457, #462; 0.23.1 le correzioni; 0.24.0 #464, #472, #471, #473, #474).
- **Toccati:** intestazione (Versione), §6.1, §7, §8.3, §9.1, §9.3, §9.7, §13 (righe M4 e M6), §16 punto 6; `12-design-editor-fase-3.md` §4.1, §4.2, §4.3, §5.5;
  `12-design-editor-fase-3.md` §4.6, §5.9; `01-design-m0.md` §7.3; `03-design-m1.md` §8.2; `09-design-m4.md` §7.2; `HANDOFF.md`; `CLAUDE.md` §2.

[d151a]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/457
[d151b]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/471
[d151c]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/458
[d151d]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/462
[d151e]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/463
[d151f]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/472
[d151g]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/459
[d151h]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/466
[d151i]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/468
[d151j]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/470
[d151k]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/469
[d151l]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/467
[d151m]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/464
[d151n]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/438
[d151o]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/439
[d151p]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/426
[d151q]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/456
[d151r]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/465
[d151s]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/473
[d151t]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/474

**Changelog 1.50** (5 nov 2026, dopo il merge di #454 e #453): **una pagina scritta con Claude si importa nella bozza**. La fine della
«importa da Claude», che la fase 3 mette in testa, con due note: una decisa da Carmine in chat al master, l'altra con le scelte di una
sessione di lavoro dentro la nota approvata, più una decisione di Carmine. Una migrazione additiva. `main` è alla **0.22.0**; **sulla
prova gira la 0.16.0**.

- **«Importa da Claude», la PR 3.0b** ([#453][d150a], nota `2026-10-30-una-pagina-scritta-con-claude` §3 e §4, design
  `12-design-editor-fase-3.md` §3 e §7; 0.22.0): il tasto accanto a «Scarica per Claude» legge un file `hub-content`, ne controlla
  intestazione, impronte e schemi nel browser, salva e **sostituisce** la bozza, con Annulla e Ripeti su corpo, titolo e riassunto.
  Niente si pubblica e niente si segna pronto. Nessun tocco al server. La revisione ha chiesto dodici correzioni, tutte fatte prima del
  merge (§9.3, §13 riga M4).
- **Le scelte dell'import** (`2026-11-04-le-scelte-dell-import-da-claude`, [#453][d150a], caso (b)): quello che la nota del 30 ottobre
  non diceva. Un numero di foto che la bozza non ha si toglie; chi non ha `Content.EmbedCode` non importa un file che toglie il codice
  di un altro; una sezione bloccata cambia solo le `props` dei suoi blocchi; un link dubbio si segnala e non si rifiuta (§9.3).
- **Una foto rimasta da scegliere ferma la pubblicazione** (la stessa nota, punto 11, **decisa da Carmine** in chat al master il 5 nov
  2026: «Sì, la ferma»): per ogni pagina, importata o scritta a mano. **Non è ancora nel codice**: arriva con la 3.15, che dice nella sua
  nota come il server sa quale `mediaId` è obbligatorio, visto che non legge gli schemi. Se serve un meccanismo nuovo, è una domanda per
  Carmine (§9.3; design §5.9, §6 e la riga 3.15 del §7).
- **La bozza che viene da un file** (`2026-11-04-la-bozza-che-viene-da-un-file`, [#454][d150b], caso (b), decisa da Carmine in chat al
  master il 4 nov 2026, «Campo sul server»; 0.21.0): la colonna `cms_contents.draft_from_file`, migrazione `AddContentDraftFromFile`,
  solo additiva, porta «Importata da Claude.» anche a chi approva da un altro browser. La toglie la pubblicazione nella stessa
  transazione. `[NotAudited]` ora tiene una colonna fuori anche dai nomi che l'autosalvataggio scrive nell'audit (§9.3, §16 punto 2).
- **I documenti di prima restano come sono**: la risposta 6 della nota del 30 ottobre si legge con la nota della colonna accanto.
- **Le versioni**: `main` dalla 0.20.0 alla **0.22.0** (#454, #453, una MINOR ciascuna; la migrazione è quella di #454). Sulla prova
  la **0.16.0**: alla prossima consegna la migrazione parte da sola all'avvio.
- **Toccati:** intestazione (Versione), §9.3, §13 riga M4, §16 punto 2; `12-design-editor-fase-3.md` §5.9, §6, §7; `HANDOFF.md`.

[d150a]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/453
[d150b]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/454

**Changelog 1.49** (4 nov 2026, dopo il merge di #449, #450 e #451): **la fase 3 comincia: scaricare le istruzioni per Claude**. Le
prime tre PR della fase 3 e due note nuove, tutte e due decise da Carmine in chat al master. Nessuna migrazione. `main` è alla
**0.20.0**; **sulla prova gira la 0.16.0**.

- **«Scarica per Claude», la PR 3.0a** ([#449][d149a], nota `2026-10-30-una-pagina-scritta-con-claude` §3 e §4, design
  `12-design-editor-fase-3.md` §3, §4.5, §7; 0.18.0): il tasto nell'editor di una pagina, di una news o di un documento, per chi ha
  `Content.Edit` sulla riga; un file Markdown composto nel browser, senza niente di caricato né conservato. Dentro: la parte fissa
  (`claudeInstructions.md`), ogni blocco offerto con il nome, `blocks.<tipo>.about`, il JSON Schema e l'esempio, la busta, il contesto
  della pagina e la bozza, con l'intestazione `hub-content` e le due impronte, che controllerà la 3.0b. `blocks.<tipo>.about` ora c'è
  per **ogni** blocco, in ogni lingua, e un test lo chiede. Tre scarti dichiarati dal design: la parte fissa sta nel browser e non sul
  server, perché la composizione è nel browser; i quattro campi Markdown si nominano finché la 3.6 non porta `.meta({ markdown: true })`;
  `kind` si scrive come sul server (`"Page"`). La revisione ha chiesto sette correzioni, tutte fatte prima del merge (§9.3, §13 riga
  M4, §16 punto 6).
- **La pagina dello stile** (`2026-11-04-la-pagina-dello-stile`, [#450][d149b], caso (b), decisa da Carmine in chat al master il 4 nov
  2026, «(a), PR a parte» e «Solo chi ha tutti»; 0.19.0): la chiave `content.stylePage` in `hub_division_settings`, senza migrazione,
  letta e scritta da `/api/content/settings`. La cambia **solo chi raggiunge tutti i dipartimenti** e il superadmin, con
  `Content.ManageTemplates`; è una pagina pubblicata che tutto lo staff legge, e chi scarica la rilegge con i suoi diritti. Lo stile
  non entra nell'impronta delle regole (§9.3, §16 punto 6).
- **Gli indirizzi del sito** (`2026-11-04-gli-indirizzi-del-sito-che-si-possono-leggere`, [#451][d149c], caso (b), decisa da Carmine in
  chat al master il 4 nov 2026, «Sì, (a)»; 0.20.0): `GET /api/content/addresses`, dietro `Content.Edit`, con il filtro del sito: pagine,
  news e documenti pubblicati che chi chiede può leggere, di ogni dipartimento, senza pagine di risultati. La usano `siteAddresses.ts`,
  le istruzioni e il pannello dello stile; il menu tiene la sua lettura, con le bozze. ⚠️ Il design §4.5 dava per buona la lista del
  menu, che è ristretta ai dipartimenti di chi legge: bastava solo a chi edita il menu (§9.3, §16 punto 6).
- **I documenti di prima restano come sono**: il design §4.5 si legge con la nota degli indirizzi accanto.
- **Le versioni**: `main` dalla 0.17.0 alla **0.20.0** (#449, #450, #451, una MINOR ciascuna, nessuna migrazione). Sulla prova la
  **0.16.0**.
- **Toccati:** intestazione (Versione), §9.3, §13 riga M4, §16 punto 6; `HANDOFF.md`.

[d149a]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/449
[d149b]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/450
[d149c]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/451

**Changelog 1.48** (4 nov 2026, dopo il merge di #446 e #447): **l'audit senza i dati della persona, chi cambia la cura di una
riga**. Quattro note nuove dei minori della revisione (issue #326 e #319): una applica la direzione della revisione, tre sono decise da
Carmine in chat al master e pubblicate sull'issue o sulla PR. Nessuna migrazione, nessuna versione nuova: `main` resta alla
**0.17.0**; **sulla prova gira la 0.16.0**.

- **I dati della persona fuori dall'audit** (`2026-11-04-i-dati-della-persona-fuori-dall-audit`, [#446][d148a], issue #326 elemento 2,
  caso (b), la direzione della revisione): `[NotAudited]` vuol dire anche «l'audit non la copia»; su `HubUser` lo portano `Email`,
  `DiscordId`, `SecurityStamp` e `LastLoginAt`, e un'uscita non lascia più una riga d'audit. ⚠️ Le righe scritte prima tengono gli
  indirizzi: svuotarle sarebbe una migrazione di dati da decidere a parte (§9.7 «Privacy dei membri», §16 punto 2).
- **Il secondo pseudonimo** (`2026-11-04-il-secondo-pseudonimo`, [#446][d148a], issue #326 elemento 4, decisa da Carmine in chat al
  master il 4 nov 2026, [risposta][d148b]): una cancellazione fallita a metà e rilanciata dà alla persona un secondo pseudonimo e ai
  conteggi uno in più; si accetta, eccezione scritta alla risposta 1 della nota `2026-09-25-la-cancellazione-dei-dati-di-una-persona`
  (§9.7 «Privacy dei membri», §16 punto 16).
- **Chi cambia i dipartimenti di una riga** (`2026-11-04-chi-cambia-i-dipartimenti-di-una-riga`, [#447][d148f], issue #319 elemento
  2, caso (b), decisa da Carmine in chat al master il 21 ott e il 4 nov 2026, [risposta][d148c] e [risposta][d148d]): chi ha il
  permesso sul dipartimento base della riga, intero (non su una riga, non su un FIR, non da fuori), cambia l'insieme «a cura di»
  liberamente; chi collabora aggiunge o toglie solo dipartimenti su cui ha il permesso anche lui (`RequireOnEveryDepartmentChanged`).
  Con la stessa PR, senza nota, gli elementi 1 (una cancellazione giudicata sui dipartimenti caricati) e 4 (le eccezioni del membro e
  del partecipante con la riga ferma, scope e FIR compresi) (§9, «i moduli non appartengono ai dipartimenti»; §16 punto 2).
- **La cura che una riga prende dal genitore** (`2026-11-05-la-cura-che-una-riga-prende-dal-genitore`, [#447][d148f], caso (c),
  decisa da Carmine in chat al master il 4 nov 2026, la (A), [risposta][d148e]): `RowCare.Adopt` (`Core/Data/RowCare.cs`) scrive
  dipartimento e cura del genitore come valori salvati, così il guardiano giudica una riga figlia sul genitore com'è ora;
  `EventChildren.AdoptAsync` e `TourChildren.AdoptAsync` lo usano; il «prima» dell'audit di una riga adottata mostra la cura del
  genitore (§16 punto 2; design M4 §3.6).
- **Le note di prima restano come sono**: le note della #233 (lo staff toglie una prenotazione sulla cura dell'evento com'è ora) si
  leggono con `2026-11-05-la-cura-che-una-riga-prende-dal-genitore` accanto. La nota dei dipartimenti indica il §8 per l'insieme «a
  cura di», che sta in testa al §9: è scritto lì. La riga «Department ownership…» di `CLAUDE.md` §2 non cambia, come dice la nota.
- **Restano della revisione**: #332; il punto 7 della #319 (dopo #438 e #439) e il punto 10, solo se Carmine vuole una regola nuova.
- **Le versioni**: `main` resta alla **0.17.0** (#446 e #447 senza bump). Sulla prova la **0.16.0**.
- **Toccati:** intestazione (Versione), §9 (in testa, «i moduli non appartengono ai dipartimenti»), §9.7 («Privacy dei membri»), §13
  riga M4, §16 punti 2 e 16; design M4 §3.6; `HANDOFF.md`.

[d148a]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/446
[d148b]: https://github.com/SkyMistery/Ivao-Italy-Hub/issues/326#issuecomment-6630877426
[d148c]: https://github.com/SkyMistery/Ivao-Italy-Hub/issues/319#issuecomment-6310356507
[d148d]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/447#issuecomment-6631319523
[d148e]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/447#issuecomment-6632448319
[d148f]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/447

**Changelog 1.47** (4 nov 2026, dopo il merge di #416, #419, #421–#424, #429–#431, #433, #435–#437, #440, #441 e #443): **la 0.16.0
sulla prova, la data della divisione, le correzioni della revisione**. Nove note nuove, tutte decise da Carmine (in chat al master e
pubblicate sulle issue o sulle PR, o con la nota del 22 ottobre), e il design dell'editor della fase 3, approvato il 31 ottobre e
rimasto fuori dalla 1.46. Nessuna migrazione. `main` è alla **0.17.0**; **sulla prova gira la 0.16.0** dal
4 novembre.

- **La 0.16.0 sulla prova** (4 nov 2026, tag `v0.16.0` su `4d951484`): consegnata **intera** dalla 0.10.5, perché il runtime era
  cambiato; tre migrazioni additive (`AddPublishedFieldsToVersions`, `MapMediaCategories`, `AddClosedByBan`). La 0.12.2 non era mai
  stata caricata: ⚠️ `Diff` confronta con l'ultimo pacchetto archiviato, e con una consegna saltata vuole `-Against` (§13 riga M4).
- **Il formato della data** (`2026-10-31-il-formato-della-data`, [#441][d147a], fase 5, caso (b), decisa da Carmine con la nota del 22
  ottobre e sulla PR): `division.json → dateFormat` (`dd/mm/yyyy` di default, `mm/dd/yyyy`, `yyyy/mm/dd`), `formatMoment` sul web con
  l'ordine dal bootstrap, `HubDates` sul server con l'ordine sempre passato; la data lunga resta della lingua, una data letta da un
  programma resta ISO (§4.1, §16 punti 7 e 8). 0.17.0, MINOR.
- **Hub e rotazioni da file** (`2026-10-28-hub-e-rotazioni-da-file`, [#419][d147b], fase 6, Carmine sulla PR): un tour `Hub` importa
  hub e rotazioni con le colonne `Hub` e `Rotation` del file delle leg, con «unisci» e «sostituisci» (§9.2 riga Tour; design M2 §1.3,
  §8.4). E i tipi di aereo di una leg scelti dall'elenco ([#416][d147c], senza nota). 0.16.0.
- **Il registro dei job e i circuiti di IVAO** (`2026-10-31-il-registro-dei-job-e-i-circuiti-di-ivao`, [#422][d147d], lotto 4 della
  revisione, caso (b), decisa da Carmine in chat al master il 31 ott 2026, confermato il 4 nov): `jobs-log-retention` tiene 30 giorni e
  sempre l'ultimo giro finito e l'ultimo riuscito di ogni job; un interruttore per famiglia di chiamate; i FIR del solo paese della
  divisione e una riga cattiva che costa solo sé stessa (§5.2, §10). 0.17.0.
- **Le correzioni di Eventi** (di `dalberone`): **il tetto delle prenotazioni** (`2026-11-01-il-tetto-delle-prenotazioni`, [#435][d147e],
  issue #314: `maxBookingsPerEvent`, 5, una rotazione una), **l'ATC di un solo evento** (`2026-11-01-l-atc-di-un-solo-evento`,
  [#429][d147f], issue #311: la sezione «ATC degli eventi» legge di un grant su un evento solo quell'evento) e **chi è cancellato prima
  del controllo** (`2026-11-01-chi-e-cancellato-prima-del-controllo`, [#436][d147g], issue #322, la (B)) (§9.2 riga Events, §9.7;
  design M4 §1.12, §3.5, §3.7, §4.1, §5.1, §6.2, §17.1 punto 5).
- **Le correzioni del Training** (di `dalberone`): **il ban chiude ciò che è aperto** (`2026-11-01-il-ban-chiude-cio-che-e-aperto`,
  [#433][d147h], issue #312, e la (A) sulla PR; il design M3 lo ha già dalla PR), **una data passata non è una scelta**
  (`2026-11-01-una-data-passata-non-e-una-scelta`, [#431][d147i], issue #327) e **i nomi di una sessione fino al suo giorno**
  (`2026-11-01-i-nomi-di-una-sessione-fino-al-suo-giorno`, [#430][d147j], issue #313) (§9.2 riga Training, §9.7 «Privacy dei membri»;
  design M3 §2.4, §2.5, §4.1, §12 n.9). I VID di prova del Training salgono a `790001–790199` (`CONTRIBUTING.md`).
- **I minori del nucleo** (lotti 1, 2 e 5, [#443][d147k], [#424][d147l], [#440][d147m]; [#423][d147n], issue #412, l'audit di una riga
  creata con le chiavi del database; [#437][d147o], il test della cancellazione che legge lo pseudonimo come numero): correzioni senza
  nota, nessun meccanismo nuovo.
- **Il design dell'editor della fase 3** (`12-design-editor-fase-3.md`, [#421][d147p], caso (c), approvato da Carmine in chat al master
  il 31 ott 2026, unito prima della 1.46 e rimasto fuori dal suo changelog): diciassette PR nell'ordine del suo §7, «importa da Claude»
  in testa; scritto nel piano come **deciso, nel codice con la fase 3** (§8.3, §9.3, §10, §13 riga M4, §16 punto 6).
- **Le note di prima restano come sono**: la lettura 1 della nota `2026-10-12-le-postazioni-e-la-disponibilita`, il §2 della nota
  `2026-09-25-il-training-in-pubblico` e il §4.E della nota del 22 ottobre si leggono con le note nuove accanto, come dicono i loro
  «Da portare nel piano»; una nota unita non si riscrive.
- **Le versioni**: `main` dalla 0.16.0 alla **0.17.0** (#441; #422, #423 e #443 dentro la stessa). Sulla prova la **0.16.0**.
- **Toccati:** intestazione (Versione), §4.1, §5.2, §8.3, §9.2 righe Events, Tour e Training, §9.3, §9.7 («Privacy dei membri»), §10,
  §13 riga M4, §16 punti 6, 7 e 8; design M2 §1.3, §8.4; design M3 §2.4, §2.5, §4.1, §12 n.9; design M4 §1.12, §3.5, §3.7, §4.1, §5.1,
  §6.2, §17.1; `CONTRIBUTING.md` (i VID del Training); `HANDOFF.md`.

[d147a]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/441
[d147b]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/419
[d147c]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/416
[d147d]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/422
[d147e]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/435
[d147f]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/429
[d147g]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/436
[d147h]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/433
[d147i]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/431
[d147j]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/430
[d147k]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/443
[d147l]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/424
[d147m]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/440
[d147n]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/423
[d147o]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/437
[d147p]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/421

**Changelog 1.46** (1 nov 2026, dopo il merge di #410, #411, #413–#415, #417, #418 e #420): **la fase 2 chiusa, il pubblico di un
blocco, una pagina scritta con Claude**. Cinque note nuove e un design: due decise da Carmine in chat al master, due che applicano
la nota del 22 ottobre, una del master su incarico di Carmine per le correzioni del nucleo; il design approvato da Carmine. Una
migrazione, di soli dati (`MapMediaCategories`). `main` è alla **0.16.0**; sulla prova gira ancora la **0.10.5**, e la 0.16.0 è la
prossima consegna, dopo #416 e #419.

- **Il pubblico di un blocco** (`2026-10-28-il-pubblico-di-un-blocco`, [#414][d146a], issue #362, caso (b), decisa da Carmine in chat
  al master il 28 ott 2026: «Public, come il master»): `IBlockDescriptor` riceve **`Audience`** (predefinito `Public`), dichiarato
  nella metà C# e pubblicato da `/api/me`; il salvataggio rifiuta un blocco più stretto della visibilità della riga
  (`errors.body.blockAudience`), anche cambiando la visibilità di una pagina che lo contiene, e la tavolozza lo spegne con la ragione.
  `Staff` solo le sei code; i blocchi «miei» restano `Public`. Una pagina pubblica che contiene già una coda non si salva finché il
  blocco c'è (§9.3, §16 punto 5; `CLAUDE.md` §2, il blocco in due metà). 0.15.0, MINOR.
- **Le categorie dei media** (`2026-10-28-le-categorie-dei-media`, [#411][d146b], issue #359, caso (b)): `MediaCategory` è un insieme
  chiuso (immagine, icona, logo, banner, documento), dato dai byte o dal selettore; la migrazione `MapMediaCategories` riporta i valori
  liberi, solo dati; il selettore dei loghi offre i loghi (`mediaCategory`, `narrowLibrary`); **niente video nella libreria**, il blocco
  Video ha solo l'indirizzo — «Video» non è tra le categorie, a correzione della nota del 22 ottobre §4.F (Carmine, 28 ott 2026) (§9.3,
  §16 punto 6). 0.14.0.
- **Una raccolta dalla pagina** (`2026-10-28-una-collezione-dalla-pagina`, [#413][d146c], issue #364, caso (b)): una news o un
  documento entra in una raccolta, o ne crea una, dalla sua pagina; **l'ottava estensione del generatore**, `creatable` con
  `createChoice`, e il `submit` di un form in un dialog che non esce più (§9.3, §16 punto 6). 0.16.0.
- **La tavolozza senza i blocchi ritirati** ([#410][d146d], issue #361): la tabella di coordinamento e il pulsante nel testo lasciano
  la tavolozza. Un difetto, nessuna nota. 0.13.1. **Con #410, #411, #413 e #414 la fase 2 è chiusa** (§13 riga M4).
- **Il MySqlConnector corretto** (`2026-10-29-il-mysqlconnector-corretto`, [#418][d146e], caso (b), Correzione, decisa dal master su
  incarico di Carmine): dal 28 ott 2026 l'avviso GHSA-473q-m89c-ghf8 (MySqlConnector < 2.6.1) rendeva rossa ogni build; il nucleo
  riferisce il pacchetto **direttamente, a 2.6.2**, senza zittire l'audit, come per il Pkcs; mai sotto 2.6.1 (§3.3, la tabella delle
  dipendenze; design M0 §0.3). Le installazioni alla 0.14.0 e prima portano la 2.4.0: le chiude la prossima consegna. 0.14.1.
- **Il rating minimo del pilota** ([#415][d146f], fase 6, voce f): il rating minimo di un tour si sceglie dall'elenco del nucleo
  (`RatingVocabulary`, come le impostazioni degli eventi) e il server rifiuta un numero che non è un rating da pilota; il controllo al
  rapporto segue l'ordine della scala; la pagina pubblica dice il nome del rating. Nessuna nota. 0.16.0.
- **Le pagine dei tour** (`11-design-pagine-dei-tour.md`, [#417][d146g], fase 6, voci m e q, approvato da Carmine in chat al master il
  31 ott 2026, le quattro domande con l'opzione raccomandata): l'elenco, la pagina di un tour e le schermate per crearlo **sostituiscono
  il design M2 §8.1 e §8.3**; il codice in due passi, prima le pagine dei piloti e poi le schermate dello staff, dopo le PR aperte della
  fase 6. Solo il modulo dei tour, nessun componente nuovo, il nucleo non cambia.
- **Una pagina scritta con Claude** (`2026-10-30-una-pagina-scritta-con-claude`, [#420][d146h], caso (c), decisa da Carmine in chat al
  master il 31 ott 2026, con la nota intera: «420 va bene»): dall'editor si **scaricano istruzioni composte** (§16 punto 5) con la bozza
  attuale, Claude restituisce un file `hub-content` versione 1 che **sostituisce** la bozza; gli identificativi `instructions` e `draft`
  dicono che il file segue quelle istruzioni e quella bozza, e l'import **rifiuta** quando non tornano; gli id dei blocchi restano, i
  campi `media` vuoti, l'audit non cambia. **In testa alla fase 3**; il token personale per i contenuti dopo, con una nota sua (§9.3).
- **Le versioni**: `main` dalla 0.13.0 alla **0.16.0** (0.13.1 con #410; 0.14.0 con #411; 0.14.1 con #418; 0.15.0 con #414; 0.16.0 con
  #413 e #415, e con #416 e #419 che sono in coda: una release, la consegna). Sulla prova la **0.10.5**.
- **Toccati:** intestazione (Versione), §3.3 (le versioni), §9.3, §13 riga M4, §16 punti 5 e 6 (e il punto 6 rimesso in
  ordine: una frase della 1.44 era finita a metà di un'altra); design M0 §0.3 e §7.5; design M2 §8.1 e §8.3; `CLAUDE.md` §2; `HANDOFF.md`.

[d146a]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/414
[d146b]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/411
[d146c]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/413
[d146d]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/410
[d146e]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/418
[d146f]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/415
[d146g]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/417
[d146h]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/420

**Changelog 1.45** (26 ott 2026, dopo il merge di #356, #370–#373, #375, #379, #380, #390–#392, #395, #396 e #403–#407): **la fase 2
quasi chiusa, chi può si prende la issue, la velocità della prova**. Cinque note nuove, tutte decise o confermate da Carmine (due in
chat al master, tre unendo la loro PR), e un'analisi. Nessuna migrazione. `main` è alla **0.13.0**; sulla prova gira ancora la
**0.10.5**, e la 0.12.2 (tag del 26 ott) aspetta la consegna.

- **Chi può si prende la issue, e un terzo tester** (`2026-10-23-chi-puo-prende-la-issue`, [#356][d145a], decisa da Carmine in chat
  al master il 23 ott 2026): ~~ognuno corregge il suo codice~~ — «chi può si prende la issue e chiude»: ci si assegna la issue prima di
  cominciare, una PR per difetto con «Closes #N», mai i file della PR aperta di un altro. **Chi prova resta diviso**: Carmine Eventi e
  Training; `dalberone` il nucleo, il sito e il CMS, i Tour e il back office; **`gabbosonc31`** (FOD, contributore come `dalberone`)
  il sito, il CMS e i Tour, di cui rivede anche il codice — commenta, mai approva —; il master le prove automatiche, la velocità, la
  sicurezza, il telefono e l'accessibilità. `core-guard` lascia a una PR di contributore che chiude una issue il codice dei Tour e il
  nucleo senza nota nuova, con un ⚠️ per chi rivede; `CLAUDE.md` §0 e `CONTRIBUTING.md` lo dicono (§13 riga M4).
- **Un campo disabilitato nel form** (`2026-10-24-un-campo-disabilitato-nel-form`, [#373][d145b], caso (b), una PR del nucleo prima di
  quella dei tour): `SchemaForm` conosce **`.meta({ disabled: true })`** accanto a `hidden` e `label` — il campo si disegna grigio
  dentro un `<fieldset disabled>`, non si scrive, e il valore resta nel form e si invia; la regola resta del server. Lo usano i tre
  campi di un tipo solo nelle Regole di un tour ([#379][d145c], issue #367 e #369). L'annotazione è statica: una condizione sul
  valore di un altro campo non serve a nessun form di oggi e non c'è (design M0 §7.5).
- **La fase 2 del piano dopo la prova dello staff**, le correzioni piccole: #380 (#357, l'editor dice che cosa fa ogni impostazione di
  un blocco), #375 (#358, #360, #363: titolo del callout facoltativo e l'avviso giallo, il disco dell'accento delle icone, i tipi del
  calendario da un elenco), #370 (#365), #372 (#366), #371 (#368), #379 (#367, #369). **Restano** #361 e #362 (la tavolozza) e #359 e
  #364 (media e collezioni), una sessione ciascuna. **Le prime issue di `gabbosonc31`**, corrette da chi era libero: #390 (#382, il
  titolo della scheda della lista pubblica dei tour), #391 (#389, il menu dello staff offre calendario, collezioni e messaggi di un
  dipartimento solo a chi li può leggere), #392 (#388, le lunghezze di titolo, riassunto e testi SEO, e il caricamento vuoto che lo
  dice), #395 (#393, un'intestazione `Bearer` non risparmia più l'intestazione CSRF a una richiesta col cookie), #396 (#394, le
  dipendenze del front end oltre i loro avvisi). Difetti, nessuna nota.
- **La velocità della prova** (`docs/internal/test/velocita-del-sito.md`, [#403][d145d], un'analisi del master, nessun codice):
  Passenger ferma l'hub **30 s dopo l'avvio in mediana**, anche con qualcuno sopra; ogni risveglio costa **8 s** a chi lo provoca, e
  le richieste fredde o iniziali sono il 48% di tutte e il 73–91% del tempo; il database è il 6%. Il guadagno grande non è nel codice;
  le issue #397–#402 per quello che il codice può togliere. ~~**H1**: chiedere a chi amministra il server un processo sempre acceso~~:
  **superato** (Carmine, 26 ott 2026: Ivao.It non cambia niente), al suo posto il ping qui sotto (§11.3 punto 9).
- **La fotografia della rete oltre il processo** (`2026-10-26-la-foto-della-rete-oltre-il-processo`, [#404][d145e] e [#405][d145f],
  issue #397, decisa da Carmine in chat al master: «2 + 3a + 1, come consigli tu»): una sola scarica della fotografia per processo
  (#404); la fotografia **ridotta**, senza nomi né VID, in `cache/network-picture.txt` per il minuto, che un processo lascia al
  successivo (fuori da `wwwroot/`, si cancella quando si vuole); la risposta **anonima** di un blocco dati che dichiara **`SharedFor`**
  (oggi solo `networkStats`, un minuto) esce con `s-maxage=60`, l'**unica eccezione** al `no-store` di `/api`, e Cloudflare la tiene con
  la regola di `docs/DEPLOYING.md`; la striscia smette di chiedere dopo **10 minuti senza un gesto** e riprende al primo (§11.3 punto
  3; design M1 §6.2). 0.12.3 e 0.12.4.
- **L'avvio senza i modelli dei moduli** (`2026-10-26-l-avvio-senza-i-modelli`, [#406][d145g], issue #398, caso (b), confermata da
  Carmine unendola): la costruzione dei modelli EF dei moduli con i loro controlli (`VerifyAlternatives`, `VerifyWithdrawals`,
  `VerifyErasedWith`) gira solo nell'**inizializzazione completa**, sotto la chiave del marcatore, perché dipende solo dal codice e dai
  moduli accesi; le aree con un FIR si leggono al primo bisogno. «Pronto» da 3,21 a 2,84 s su una CPU (~0,9 s sul server). Corregge «girano
  sempre … i modelli EF» del marcatore (§11.3 punti 2 e 5). 0.12.3.
- **Il ping che tiene sveglia la prova** (`2026-10-26-il-ping-che-tiene-sveglio-l-hub`, [#407][d145h], chiesto da Carmine in chat al
  master): **rovescia, per la prova**, la risposta «il ping? no» della nota `2026-09-28-i-job-quando-passenger-spegne-l-hub` (§6) e il
  «da non fare» dell'analisi, sapendo che costa. Un **Worker di Cloudflare** (`tools/cloudflare/keep-warm/`, fuori dal pacchetto)
  chiama `/health` ogni 10 s; un controllo di `/health` **non è una visita** (`probes` nella riga `STOP` di `starts.txt`, nessuna riga
  in `requests-AAAAMMGG.txt` né nel log quando è sano); il log di Quartz a `Warning`. Per la produzione si decide con il Worker dei
  lavori pianificati (nota `2026-10-18-la-produzione`). Lo pubblica Carmine (§11.3 punti 2 e 9). 0.13.0, MINOR.
- **Le versioni**: `main` dalla 0.12.1 alla **0.13.0** (0.12.2 con le correzioni della fase 2 e delle issue, tag `v0.12.2`; 0.12.3 con
  #404 e #406; 0.12.4 con #405; 0.13.0 con #407). Sulla prova la **0.10.5**; la 0.12.2 è la prossima consegna.
- **Toccati:** intestazione (Versione), §11.3 punti 2, 3, 5 e 9, §13 riga M4; design M0 §7.5; design M1 §6.2; `HANDOFF.md`.

[d145a]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/356
[d145b]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/373
[d145c]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/379
[d145d]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/403
[d145e]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/404
[d145f]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/405
[d145g]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/406
[d145h]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/407

**Changelog 1.44** (23 ott 2026, dopo il merge di #350, #353 e #354): **il piano dopo la prova dello staff, la fase 1**. Due note
nuove: una del master (il piano), decisa da Carmine in chat, e una di una sessione di lavoro (la storia delle versioni). Nessuna
migrazione. `main` è alla **0.12.1**; sulla prova gira ancora la **0.10.5**.

- **Il piano dopo la prova dello staff** (`2026-10-22-il-piano-dopo-la-prova-dello-staff`, [#350][d144a], del master). Carmine ha
  fatto provare l'editor dei contenuti e i Tour a staff che non ha costruito il sito: **fare una pagina è troppo complicato per chi non
  lo conosce**. La nota divide il suo elenco in **difetti**, **domande** (le risposte, dal codice, nel suo §3) e **funzioni nuove o
  regole da cambiare**, e mette l'ordine: **0** la consegna, **1** i due difetti gravi, **2** le correzioni piccole con la coda della
  revisione, **3** la nota dell'editor e le sue PR (sezioni visibili, barra che si chiude, pannelli allargabili, voci che si chiudono,
  media e link veloci, barra di formattazione, anteprima, i blocchi), **4** indirizzi e albero del sito (l'indirizzo dal titolo sotto
  la pagina madre, l'approvazione di WD e HQ, la mappa del sito, una guida per lo staff), **5** il formato della data e il calendario
  libero/occupato nel nucleo, **6** i Tour, **7** scrivere nel blocco, la traduzione, le fasce ai lati, **8** il Gate Manager e
  l'elenco degli eventi di `dalberone`; la coda di `dalberone` in parallelo. **Carmine** (in chat al master, 22 ott 2026): il colore
  di una parola **da un insieme chiuso** di colori del marchio; la traduzione su richiesta con **Microsoft Translator** (Azure AI
  Translator, la chiave nei segreti, una riga nella privacy); **le fasce ai lati**, solo blocchi di dati, da 1600 px, «strutturate
  bene»; **l'immagine a larghezza libera** trascinando, dentro i limiti che la nota dell'editor dirà; **l'accento delle icone
  visibile**; **l'ordine approvato**. Le regole che cambiano (i colori del testo, la larghezza dell'immagine) si scrivono in
  `docs/UI-GUIDELINES.md` con il codice che le porta, nella fase 3 (§8.3, §10, §13).
- **La storia delle versioni** (`2026-10-23-la-storia-delle-versioni`, [#353][d144b], issue #352, la **G2** del piano): la riga «che
  cosa è cambiato» si salvava ma nessuna schermata la mostrava. Ora l'editor ha **la storia delle versioni** (numero, data, chi ha
  pubblicato e chi ha approvato, la riga; i nomi dal nucleo, una persona cancellata come tale), letta da `/api/content/{id}/versions`,
  **una lettura scritta a mano in più del CMS**; e il dialog della pubblicazione **propone la riga** dal confronto con la versione
  online (blocchi e campi cambiati, che `ContentReviewDto` ora porta), riscrivibile. 0.12.0 (§9.3, §16 punto 6; design M0 §5.5).
- **L'editor che perdeva la pagina** ([#354][d144c], issue #351, la **G1**, `blocker`): l'anteprima dell'editor restava vuota
  all'apertura e appena cominciava un trascinamento; la bozza non era mai toccata. La causa: `MarkdownContent` dava a ogni disegno una
  mappa nuova degli elementi, quindi React toglieva e rimetteva ogni paragrafo, e il browser, mentre il trascinamento misurava la
  pagina, la lasciava senza impaginazione. La mappa ora è una costante; un giro e2e nuovo (`web/e2e/full/drop.spec.ts`) e un test del
  componente lo tengono. Un difetto, nessuna nota. 0.12.1.
- **Le versioni**: `main` dalla 0.11.0 alla **0.12.1** (0.12.0 con #353, MINOR; 0.12.1 con #354, PATCH). Sulla prova la **0.10.5**;
  la 0.12.1 è la prossima consegna, decisa da Carmine il 23 ottobre.
- **Il master**: dal 23 ottobre la chat master di Hub è un'altra (lo stesso utente del PC, un altro account dell'app), passata dal
  cancello su richiesta di Carmine.
- **Toccati:** intestazione (Versione), §8.3, §9.3, §10, §13 riga M4, §16 punto 6; design M0 §5.5; `HANDOFF.md`.

[d144a]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/350
[d144b]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/353
[d144c]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/354

**Changelog 1.43** (22 ott 2026, dopo il merge di #346, #347 e #348): **i campi nella versione, l'editor e il form**. Nessuna nota
nuova: la #348 è il codice della nota `2026-10-21-i-campi-fuori-dalla-versione`, decisa da Carmine e già nella 1.42; #346 e #347
correggono due meccanismi esistenti senza cambiarne la regola. Una migrazione, additiva, del nucleo (`AddPublishedFieldsToVersions`).
`main` è alla **0.11.0**; sulla prova gira ancora la **0.10.5**.

- **I campi nella versione** ([#348][d143a], la **2** di Carmine, [la risposta][d142c]): `cms_content_versions` porta anche riassunto,
  SEO, collezioni, copertina, file e piè di pagina, copiati alla pubblicazione; la pagina pubblica, gli elenchi di notizie e documenti,
  il loro filtro per collezione e la conservazione dei file («quale versione pubblicata mostra questo file») li leggono da lì. La
  migrazione dà alla versione online di ogni riga i valori della riga, cioè quello che il pubblico leggeva: niente cambia per chi legge.
  **Su una riga con una versione pubblicata** `visibility`, `slug` e `parentId` li cambia solo chi ha `Content.Publish` sulla riga, e
  anche `Content.Approve` dove il tipo si approva, chiesti all'unico gestore nel `BeforeSave` del CRUD dei contenuti, con un rifiuto per
  campo; una bozza mai pubblicata la sistema chi la modifica. **Lettori nuovi** (cambio di visibilità o del dipartimento proprietario)
  ripassano i controlli della pubblicazione: le immagini della versione online devono poter essere servite a loro, e se la versione ha
  catture `frozen` i lettori nuovi non possono essere più di quelli per cui sono state catturate (`VisibilityCeiling`, «pubblicala di
  nuovo»). Date dei documenti, `Pinned` e `Sort` restano della riga. Precisa la nota `2026-09-13-contenuti-centralizzati` §3.2 e §3.7:
  la posizione di una pagina online passa dalla pubblicazione (§9.3; design M0 §3.5, §5.1, §5.5).
- **L'editor non sovrascrive un altro redattore** ([#346][d143b], issue #330, e #332 punti 7 e 8): la bozza tiene la versione della
  riga su cui si basa e la sposta solo con le risposte delle **sue** scritture (salvataggio, pubblicazione, un passo della revisione),
  non con una lettura al ritorno sulla scheda; così il salvataggio di un altro redattore dà il 409 che la nota
  `2026-09-11-l-editor-che-risponde` §5 chiedeva. Una pagina in attesa d'approvazione rifiuta ogni modifica, tastiera, annulla e
  «allinea» compresi; le scritture della riga vanno una dopo l'altra (`useAutosave`).
- **Il form dice i rifiuti senza un campo e prende la riga nuova** ([#347][d143c], issue #331, e #332 punto 1): un errore che il form
  generato non disegna sotto nessun campo (`id`, un campo nascosto, una voce di una lista che non c'è) diventa la frase sopra il form,
  come design M0 §7.5 diceva; una lista e un oggetto disegnano il proprio. Quando `defaults.rowVersion` cambia, il form riparte dalla
  riga nuova e rimette i campi che la persona aveva cambiato; un form «vivo» (le proprietà del contenuto e dei blocchi) resta com'è
  (design M0 §7.5).
- **Le versioni**: `main` dalla 0.10.5 alla **0.10.6** (#346 e #347, una PATCH sola) e alla **0.11.0** (#348, una MINOR per la
  migrazione additiva). La prossima consegna sulla prova è la 0.11.0, con la migrazione.
- **Toccati:** intestazione (Versione, Stato), §9.3 (pubblicazione e versioni, approvazione); `01-design-m0.md` §3.5, §5.1, §5.5, §7.5;
  `HANDOFF.md`; `docs/internal/test/revisione-del-codice.md`.

[d143a]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/348
[d143b]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/346
[d143c]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/347

**Changelog 1.42** (22 ott 2026, dopo il merge di #336–#344): **le correzioni della revisione, la 0.10.5 sulla prova**. Cinque note
nuove, scritte dalle sessioni di lavoro di Carmine con le correzioni della revisione del codice; due decise da Carmine in chat al master
il 21 ottobre. Nessuna migrazione. `main` è alla **0.10.5**, e sulla prova gira la **0.10.5** dal 22 ottobre.

- **Il pubblico legge la versione** (`2026-10-21-il-pubblico-legge-la-versione`, [#339][d142a], issue #317 e avviso
  [GHSA-4jch-qc8m-9h4w][d142b]): ricerca, elenchi di notizie e documenti e titolo del successore leggono **la versione pubblicata**, non
  la riga che si modifica; **`IPublishedAsVersion`** — per un contenuto, «pubblicato» è «ha una versione pubblicata», nel filtro globale
  e nella regola della proiezione — chiude anche #317: una pagina online in attesa di approvazione resta online. **`IProjectsFromAnotherRow`**:
  una proiezione fatta anche di un'altra riga, che l'interceptor legge per chiave. Il frame interattivo di una pagina non pubblica si tiene
  solo nel browser, un'ora. Alla prima partenza della 0.10.5 la ricerca si riscrive una volta dalle versioni pubblicate (§9.7, §16 punti
  2 e 4).
- **I campi fuori dalla versione** (`2026-10-21-i-campi-fuori-dalla-versione`, #339). **Carmine**: la **2** ([la risposta][d142c]) —
  riassunto, SEO, collezioni, copertina, file e piè di pagina **nella versione**; visibilità e indirizzo di una riga online li cambia solo
  chi può pubblicarla (e approvarla, dove serve), con i controlli della pubblicazione; date dei documenti, `Pinned` e `Sort` restano della
  riga. **Il codice è una PR a sé**, una MINOR con una migrazione additiva di `cms_content_versions`: il piano la porta con quella.
- **`Content.EmbedCode` dal server** ([#341][d142d], issue #318): un corpo che aggiunge o cambia il codice di un blocco interattivo lo
  chiede all'unico gestore; `source` solo su un blocco `interactive`. **Carmine** ([la risposta][d142e]): il codice copiato **invariato**
  da un template non lo chiede; il confronto è sul codice, non sul blocco.
- **La sessione ha una durata massima** ([#338][d142f], avviso [GHSA-9h6p-mxwq-36f4][d142g]): il cookie scorre di dodici ore e dura al più
  **`SignIn:MaximumDays`** dall'accesso con IVAO (30, come i token personali); è rifiutato quando finisce il primo grant con cui è stato
  calcolato; lo stamp cambia quando cambiano le posizioni e **al logout**, che chiude la sessione su ogni dispositivo (**Carmine**, in
  chat il 21 ottobre, sulla raccomandazione del master). Alla prima consegna tutti rientrano una volta (§6.1, §11.3 punto 2).
- **Un grant su una riga elenca le sue righe** (`2026-10-21-il-grant-su-una-riga-elenca-le-sue-righe`, [#343][d142h], avviso
  [GHSA-rxxv-hwcj-wg58][d142i]). **Carmine**: la **(a)** (nell'avviso, sulla raccomandazione del master) — un grant su una riga **non dà
  il dipartimento**; la lista generata mostra le righe del suo ambito, quelle a cui l'unico handler direbbe sì; una risorsa che deve far
  leggere il dipartimento intero lo dichiara con `CrudOptions.ReadableAcrossScopes` (solo la coda della validazione dei tour, design M2
  §4.1). Cambia quello che la nota `2026-10-09-il-grant-su-una-riga-scrive-la-sua-riga` §3.5 diceva della lista (§6.3, §16 punto 2,
  `CLAUDE.md` §2).
- **Le tracce della persona nell'audit** (`2026-10-21-le-tracce-della-persona-nell-audit`, [#342][d142j], issue #323). **Carmine** ([la
  risposta][d142k]): le copie d'audit di una riga tenuta apposta (un ban in vigore) restano sul VID, come la riga, mai sullo pseudonimo; e
  ogni riga d'audit sulla persona scritta da nessuno (un accesso) perde l'indirizzo. Corregge la nota
  `2026-09-25-le-righe-che-restano-con-il-vid` §2 (§16 punto 16).
- **Il client IVAO non lancia** (`2026-10-21-il-client-ivao-non-lancia`, [#344][d142l], issues #324 e #325 punto 1): ogni chiamata passa
  da un punto solo e non lancia mai, la cancellazione di chi chiama a parte; una sincronizzazione di riferimento che perde una parte la
  lascia com'era («partial»); i client del meteo e dei confini leggono le eccezioni di Polly come «non raggiungibile»; nessun client ha un
  tempo suo, vale il totale del gestore standard, 30 secondi (§10).
- **Il limite dei membri su ogni loro verbo** ([#340][d142m], avviso [GHSA-c964-6xvr-pfq4][d142n]): non solo i gruppi `/mine`, ma ogni
  verbo di scrittura che un membro raggiunge (tredici: la segnalazione di un leg, i contatti, i token, la lingua, le preferenze, le
  impostazioni di un modulo, e quelli del superadmin); il test li trova tutti (§9.7, §16 punto 17). E **il job dei controlli dei tour**
  ([#337][d142o], #328 punto 1) legge i rapporti precedenti del pilota.
- **Gli avvisi**: i quattro del nucleo, corretti nella 0.10.5, **pubblicati il 22 ottobre**; GHSA-h2hw (Eventi, di `dalberone`) resta
  privato finché non è corretto.
- **Le versioni**: `main` dalla 0.10.2 alla **0.10.5** (#337 e #340 una PATCH ciascuna, le altre sei insieme, con un numero solo, nel
  secondo giro), **sulla prova dal 22 ottobre** (tag `v0.10.5` su `c1f8e3e7`, consegna parziale di 100 file, nessuna migrazione).
- **Toccati:** intestazione (Versione, Stato), §6.1, §6.3, §9.7, §10, §11.3 punto 2, §16 punti 2, 4, 16 e 17; `CLAUDE.md` §2; `01-design-m0.md`
  §3 e §5.5; `HANDOFF.md`; `docs/internal/test/revisione-del-codice.md`.

[d142a]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/339
[d142b]: https://github.com/SkyMistery/Ivao-Italy-Hub/security/advisories/GHSA-4jch-qc8m-9h4w
[d142c]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/339#issuecomment-6314699258
[d142d]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/341
[d142e]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/341#issuecomment-6314699751
[d142f]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/338
[d142g]: https://github.com/SkyMistery/Ivao-Italy-Hub/security/advisories/GHSA-9h6p-mxwq-36f4
[d142h]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/343
[d142i]: https://github.com/SkyMistery/Ivao-Italy-Hub/security/advisories/GHSA-rxxv-hwcj-wg58
[d142j]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/342
[d142k]: https://github.com/SkyMistery/Ivao-Italy-Hub/issues/323#issuecomment-6310356156
[d142l]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/344
[d142m]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/340
[d142n]: https://github.com/SkyMistery/Ivao-Italy-Hub/security/advisories/GHSA-c964-6xvr-pfq4
[d142o]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/337

**Changelog 1.41** (21 ott 2026, dopo il merge di #310, #315, #316 e #335): **il limite dei verbi dei membri, la revisione del
codice, la 0.10.2**. Due note nuove: una del nucleo, scritta da una sessione di lavoro di Carmine (il limite), e una del master (la
revisione); due PR di correzione. Nessuna migrazione. `main` è alla **0.10.2**, e sulla prova gira ancora la **0.10.0**.

- **Il limite dei verbi dei membri** (`2026-10-19-il-limite-dei-verbi-dei-membri`, [#315][d141a], caso (b) di `CLAUDE.md` §5).
  **Carmine**: sì alle due raccomandazioni ([la risposta][d141b]) — le righe in Training ed Events stanno nella PR del nucleo, e il
  valore di partenza è **30 scritture al minuto per membro**. **`HubRateLimits.MemberWrites`** (`Core/Services/MemberWriteLimit.cs`):
  una seconda policy del limitatore del host, **per VID** (chi non è entrato per indirizzo), **solo le scritture** (GET, HEAD, OPTIONS
  non contano), finestra fissa senza coda; i numeri in `RateLimits:MemberWrites:PermitLimit` e `:WindowSeconds`, facoltativi, e un
  valore sotto 1 ferma l'avvio. Ogni limite risponde **429 in `ProblemDetails`** dall'unico `IProblemDetailsService`
  (`HubRateLimits.RejectAsync`), con `errors.tooManyRequests.title` e `Retry-After`, anche quello di `/auth`. `UseRateLimiter` scende
  dopo `UseAuthentication`. Un modulo la applica ai suoi gruppi di membri **con una riga**, mai un contatore suo; `MemberWriteLimitTests`
  controlla i verbi di scrittura sotto `/mine` (§9.7, §11.3 punto 2, §16 punto 17, `CLAUDE.md` §2).
- **La revisione del codice per lotti** (`2026-10-20-la-revisione-del-codice`, [#316][d141c], del master; decisa da **Carmine** in chat
  al master il 20 ott 2026, «più lotti in parallelo»): a codice scritto, una revisione che cerca **i difetti** e non il rispetto delle
  regole, che le revisioni di chiusura avevano già guardato. **Dieci lotti per rischio** (`docs/internal/test/revisione-del-codice.md`,
  con lo stato di ognuno), letti in parallelo da agenti con la lista di sicurezza e una dei difetti; **ogni rilievo verificato dal master
  nel codice** prima di uscire; una issue con modulo e gravità, o un **avviso privato** se la debolezza è sfruttabile; corregge il
  proprietario, come nella fase di test. **Tutti e dieci i lotti letti fra il 20 e il 21 ott 2026**: issue **#317–#334**, quattro avvisi
  privati (si pubblicano dopo la consegna della correzione), e nove domande ⚖️ a Carmine scritte nelle issue e negli avvisi (§13).
- **Le guardie e l'accesso** ([#335][d141d], issue #329, 0.10.2, il primo rilievo corretto): una pagina dello staff o del membro aperta
  senza accesso finiva su «pagina non trovata» a `/auth/login`, perché il router ricarica il documento da sé solo per un indirizzo
  assoluto e `loginHref` dà un percorso. Le due guardie mandano ora `redirect({ href: loginHref(…), reloadDocument: true })`, con un
  test unitario e un e2e che apre una pagina protetta senza accesso; la ricetta 1 è corretta in `web/src/routes/README.md` e nel design
  M0 §7.3 (`01-design-m0.md`).
- **Le versioni**: `main` dalla 0.10.0 alla **0.10.1** (#315) e alla **0.10.2** (#335), due PATCH; in mezzo il piano 1.40
  ([#310][d141e]).
  **Sulla prova gira la 0.10.0**: la 0.10.1 non si consegna da sola, si aspettano le altre correzioni (Carmine, 20 ott 2026).
- **Toccati:** intestazione (Versione, Stato), §9.7, §11.3 punto 2, §13 riga M4, §16 punto 17; `CLAUDE.md` §2; `01-design-m0.md` §7.3;
  `HANDOFF.md`.

[d141a]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/315
[d141b]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/315#issuecomment-6270163508
[d141c]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/316
[d141d]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/335
[d141e]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/310

**Changelog 1.40** (19 ott 2026, dopo il merge di #308 e #309): **il toast del nucleo, la 0.10.0**. Una nota nuova, di una fase del
nucleo scritta da `dalberone` (E10r); la PR della versione. Nessuna migrazione.

- **Il toast del nucleo** (`2026-10-19-il-toast-del-nucleo`, [#308][d140a], **E10r**, issue #266). **Carmine**: la **(a)** ([sull'issue
  #266][d140b], che sostituisce la (b) data poco prima) — **un toast del nucleo**, non una domanda ad Atmosphere, né una patch del
  pacchetto, né le parole messe nel DOM dopo il disegno —, e **la scrive `dalberone`** ([la risposta][d140c]). Il toast di Atmosphere 3.1
  diceva al lettore di schermo tre parole inglesi scritte nella libreria, «Close», «Notification» e «Notifications (F8)», anche sotto
  l'interfaccia italiana, e non esporta né i suoi atomi né un modo di passarle. **`Toaster`** (`web/src/shared/ui/Toaster.tsx`) è il
  provider, la coda e il viewport scritti di nuovo su **`@radix-ui/react-toast` 1.2.23**, dipendenza diretta di `web/` alla **stessa
  versione** che Atmosphere 3.1.0 impacchetta, con le classi di Atmosphere copiate come sono (la tabella è nel §2.1 della nota); le tre
  parole sono `common.close`, `toast.label` e `toast.region`. Lo monta `HubProviders` al posto del `ToastProvider` di Atmosphere;
  **`useNotice` non cambia forma** e nessuna schermata cambia. È **la ventiseiesima voce** dell'elenco chiuso, la terza che sostituisce un
  pezzo di Atmosphere (dopo `StaffSidebar` e `Dialog`), con la sua sezione nella galleria. **Una guardia** in `Toaster.test.tsx`: nessun
  file importa `Toast`, `ToastProvider` o `useToast` di Atmosphere, e solo `Toaster.tsx` importa da `@radix-ui/react-toast` (§8.3).
- **A che punto è M4** (19 ott 2026): **chiusa nel codice tranne il Gate Manager nell'hub**, una fase nuova del modulo dal suo design,
  in parallelo alla fase di test; poi la produzione su `it.ivao.aero` ed E9.
- **Le versioni**: `main` dalla 0.9.4 alla **0.10.0** ([#309][d140d], una MINOR: E14a, E14b, E15b ed E10r dalla 0.9.2, con le due
  migrazioni additive del modulo `AddSupportReports` e `AddAwardRules`). **La 0.10.0 gira sulla prova dal 19 ott 2026** (tag `v0.10.0`
  su `2e3711a`, una consegna parziale, le due migrazioni partite all'avvio), con i tempi delle richieste ancora accesi.
- **Toccati:** intestazione (Versione, Stato), §8.3, §13 riga M4; `HANDOFF.md`.

[d140a]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/308
[d140b]: https://github.com/SkyMistery/Ivao-Italy-Hub/issues/266#issuecomment-6216418088
[d140c]: https://github.com/SkyMistery/Ivao-Italy-Hub/issues/266#issuecomment-6253185099
[d140d]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/309

**Changelog 1.39** (19 ott 2026, dopo il merge di #293, #305, #306 e #301): **M4 chiusa nel codice, la fase di test**. Quattro note
nuove: due fasi del modulo degli eventi (E14b, E15b), scritte da `dalberone`, il rapporto di chiusura di M4, scritto con E15b, e una nota
del master (la fase di test); una PR di una sessione di lavoro di Carmine (il test della cancellazione). Una migrazione, additiva, del
modulo (`AddAwardRules`). `main` è alla **0.9.4**, e sulla prova gira ancora la **0.9.2**.

- **Le regole di award** (`2026-10-17-le-regole-di-award`, [#293][d139a], **E14b**). **Carmine**: la **(A)** alla domanda 1
  ([sull'issue #292][d139b]) — **una riga del modulo per regola soddisfatta** (`evt_report_awards`), lei l'`IProjectable` con il suo
  segnale, perché il nucleo tiene un segnale per membro per riga sorgente —; i tre punti ([la risposta][d139c]) — **un tempo minimo di
  volo dalle impostazioni** (`minimumFlightMinutes`, 10, da 1 a 120: sotto, la voce di volo non è verificata), **nessuna voce di volo
  `Auto` per un evento senza scali suoi** che non sia di tutta la divisione, e **il metodo piccolo del nucleo** per «è diventato un
  award?», che è **E10x** (#299, piano 1.38) —; le altre letture accettate ([le letture][d139d]); e la **(A)** alla domanda 2 ([la
  risposta][d139e]) — gli scali di una sessione dal nucleo, che è **E10v** (#291, piano 1.37). Le regole sono righe figlie dell'evento
  (`evt_award_rules`, area `Events`, al più 50, nessuna su un evento in presenza) con **i parametri come colonne**, non un JSON; ogni
  criterio legge solo le voci **verificate**, e di un volo **solo l'ultima rotta del piano** di una sessione, mai una solo depositata. I
  segnali si calcolano all'accettazione; da accettato a rifiutato le righe restano e smettono di segnalare, e **un PIREP con un segnale
  diventato award non si decide più** (`reportAwardAssigned`, il limite di Carmine sull'issue #287). I PIREP `Auto` sono un passo di
  `events-after`, per chi ha la preferenza `events.autoReport`, con il cursore `auto_reports_cursor`; `events-digest` manda
  `events.reportsToValidate` alle 07:15 nel fuso della divisione. «Duplica» copia le regole. I rilievi del revisore corretti, il
  primo con le righe di un PIREP mai cancellate ([osservazioni][d139f]) (§9.2 riga Events; design M4 §1.9, §1.10, §1.11, §1.12,
  §2.3-bis, §5.1, §5.4, §8.4).
- **La conservazione di M4b** (`2026-10-17-la-conservazione-di-m4b`, [#301][d139g], **E15b**, l'ultima fase). **Carmine**: la **(A)**
  alla domanda 1 ([sull'issue #294][d139h]) — **le disponibilità se ne vanno con l'evento finito**, pubblicato o no il roster —, la
  **(B)** alla domanda 2 ([la risposta][d139i]) — prima la fase del nucleo del banco, **E10w** (#300, piano 1.38), poi il giro completo
  di M4b intero, segnale compreso —, e **le otto letture accettate come sono scritte** ([la risposta][d139j], «sì, per tutte»), la 6
  compresa: **le prenotazioni ATC della rete accanto al roster**, `GET /api/events/atc/events/{id}/network-bookings`, **l'ottava lettura
  scritta a mano dell'ATC**, con `available` falso — mai una lista vuota — quando la rete non risponde o l'evento tocca più di sette
  giorni, una query sua sulla pagina e niente su un evento annullato. `events-retention` cancella le prenotazioni e i PIREP dei piloti
  dopo `pilotRetentionMonths` **con lo stesso confine del registro dei piloti** (`EventRetention.PilotsKeptSince`), scrive prima le
  statistiche, che «Ricalcola» poi tiene, e toglie dalla coda i segnali ancora in attesa dei PIREP cancellati; una transazione per evento,
  con l'audit svuotato da `AuditRedaction.EmptyDeletedAsync`. Nessuna tabella, nessuna migrazione. Il giro completo di M4b è
  `web/e2e/full/events-m4b-round.spec.ts`. Approvabile per il revisore ([osservazioni][d139k]) (§9.2 riga Events, §9.7 «Privacy dei
  membri»; design M4 §4.4, §11, §15).
- **M4 è chiusa nel codice** (`2026-10-17-m4-review`, il rapporto di chiusura, con [#301][d139g]; nessuna decisione nuova), **tranne
  E10r** (il toast del nucleo, issue #266, affidata a `dalberone` il 18 ott 2026, non ancora cominciata) **e il Gate Manager nell'hub**
  (nota `2026-10-18-il-gate-manager-nell-hub`: dopo le altre fasi, in parallelo ai test, dal suo design). Contato sul codice del branch di
  E15b con tutta la coda dentro, come per M1, M2 e M3. **La previsione del design ha tenuto dove era scritta**: cinque aree e dodici
  nomi su dodici (tre negati all'interessato, non due), quattro blocchi su quattro, sei job su sei; zero handler, zero CRUD scritti a
  mano, zero eccezioni dichiarate; un componente, `Dialog` (E10l), che §8.3 dice già. **Le tabelle sono 19 su 17** (le finestre della
  disponibilità, una riga per regola soddisfatta) in 12 migrazioni additive, più una del nucleo, `ref_ivao_fras`, che il §13 del design
  dava «se serve». **Quello che non ha visto è il nucleo**: **ventisette fasi del nucleo contro sei previste**, nessuna un meccanismo
  nuovo, ognuna l'estensione di uno che c'era, con la sua nota e prima del codice che la usa; tre le hanno prese i tour. I numeri per
  famiglia vanno in §16 punto 6: **48 endpoint a mano** del modulo accanto a **15 risorse `MapCrud`**, contro i 42 dei tour e i 26 del
  training. **I dieci punti aperti** del rapporto stanno nella sua sezione «Che cosa resta aperto, detto prima di chiudere», e non si
  ricopiano qui (§13 riga M4, §16 punto 6; design M4 §13, §14).
- **La fase di test** (`2026-10-18-la-fase-di-test`, [#305][d139l], del master; decisa da **Carmine** in chat al master il 18 ott 2026):
  dopo M4 e prima della produzione, **ognuno corregge il suo codice e prova quello dell'altro** — Carmine Eventi e Training, `dalberone`
  il nucleo, il sito e il CMS, i Tour; il master e le sessioni di Claude le prove automatiche che mancano, la velocità, la revisione per la
  sicurezza e la privacy, il telefono e l'accessibilità —, **senza scadenze fisse**, sull'installazione di prova. **Una issue per
  difetto** con il modello `.github/ISSUE_TEMPLATE/bug.yml` e le etichette del modulo (`events`, `training`, `tours`, `core`, `site`) e
  della gravità (`blocker`, `major`, `minor`), più `security` per un indurimento; una PR per difetto, `fix/<slug>`, del proprietario.
  **La sicurezza si attacca su un'istanza locale** del pacchetto della release, nell'ambiente `Production`, **mai sulla prova online**
  (server condiviso con vIPI, dietro Cloudflare, database non isolato); la lista di controllo è
  `docs/internal/test/sicurezza-lista-di-controllo.md`. **Il repository è pubblico**: una debolezza sfruttabile si segnala **in privato**
  — la «Private vulnerability reporting» del repository, **accesa da Carmine il 18 ott 2026** —, si corregge in una PR che non spiega
  l'attacco, e si pubblica dopo. Quando la fase è finita (§6 della nota) è una proposta del master, da confermare con Carmine (§11.3
  punto 9, §13 riga M4; `CONTRIBUTING.md`, «Reporting a bug or a security weakness»).
- **A che punto è M4** (19 ott 2026): **29 fasi su 29**, con E14b ed E15b; aperte nessuna. Restano **E10r** (#266) e **il Gate Manager
  nell'hub**, poi la fase di test sulla prova — la prima prenotazione di prova di Carmine prima di tutto —, poi la produzione su
  `it.ivao.aero` ed E9.
- **Le versioni**: `main` dalla 0.9.3 alla **0.9.4** ([#306][d139m], una PATCH di solo test: il rosso di
  `ErasureTests` visto da E15b era **una coincidenza di cifre nell'audit, non una fuga**; il controllo ora cerca il VID **come numero da
  solo**, e se un giorno lo trova stampa la riga); la migrazione di E14b è del modulo. Sulla prova gira ancora la **0.9.2** dal 18 ott 2026,
  con i tempi delle richieste accesi: i file di `diagnostics/` Carmine li porta fra qualche giorno. **Chiuse il 19 ott 2026**, perché
  risposte e con le fasi unite, le issue #272 (E13a), #280 (E13b), #287 (E14a), #292 (E14b), #294 (E15b) e #267 (E17).
- **Toccati:** intestazione (Versione, Stato), §9.2 riga Events, §9.7 («Privacy dei membri»), §11.3 punto 9, §13 riga M4, §16 punto 6;
  `09-design-m4.md` §1.9, §1.10, §1.11, §1.12, §2.3-bis, §4.4, §5.1, §5.4, §8.4, §11, §13, §14, §15; `CONTRIBUTING.md`; `HANDOFF.md`. §8.3
  dice già `Dialog` (E10l) e non cambia.

[d139a]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/293
[d139b]: https://github.com/SkyMistery/Ivao-Italy-Hub/issues/292#issuecomment-6246961698
[d139c]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/293#issuecomment-6248618376
[d139d]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/293#issuecomment-6248633104
[d139e]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/293#issuecomment-6253511103
[d139f]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/293#issuecomment-6248457744
[d139g]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/301
[d139h]: https://github.com/SkyMistery/Ivao-Italy-Hub/issues/294#issuecomment-6253529817
[d139i]: https://github.com/SkyMistery/Ivao-Italy-Hub/issues/294#issuecomment-6246961879
[d139j]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/301#issuecomment-6256206322
[d139k]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/301#issuecomment-6255654355
[d139l]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/305
[d139m]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/306

**Changelog 1.38** (18 ott 2026, dopo il merge di #295, #296, #298, #289, #300, #299 e #303): **il PIREP di supporto, i tempi delle
richieste, il Gate Manager nell'hub**. Cinque note nuove; una fase del modulo degli eventi (E14a) e due del nucleo (E10w, E10x), scritte
da `dalberone`; quattro PR di sessioni di lavoro di Carmine (il motto con la maiuscola, la riga in fondo al footer, i tempi delle
richieste e il loro arresto); e una nota del master (il Gate Manager). Una migrazione, additiva, del modulo (`AddSupportReports`).
`main` è alla **0.9.3**, e sulla prova gira la **0.9.2**.

- **Il PIREP di supporto** (`2026-10-17-il-pirep-di-supporto`, [#289][d138a], **E14a**). **Carmine**: **(A)** alle tre scelte
  ([sull'issue #287][d138b]) — una decisione si cambia; si manda per ogni evento pubblicato, non annullato, finito e non in presenza,
  entro `reportDays`, qualunque membro; un volo che non tocca uno scalo dell'evento è rifiutato all'invio —, con **un limite sulla
  prima** ([il limite][d138c]): **una volta assegnato un award dal segnale di un PIREP, la sua decisione non cambia più** (il rifiuto lo
  scrive E14b); poi, letta la PR, **le letture 12 e 13 cambiate** ([la risposta][d138d]) — **il nominativo di una voce ATC resta** alla
  cancellazione dei dati di una persona (nomina una postazione), e **un evento non si elimina più da mezz'ora dopo il suo inizio o da
  quando ha un PIREP**, quale venga prima, ma si annulla sempre — e le altre accettate ([le letture][d138e]). Due tabelle
  (`evt_reports`, `evt_report_items`, la voce con il suo VID), la verifica a ogni invio **prima** del blocco della riga, con `Valid`,
  `Partial`, `Invalid` o `Unavailable` e nessun job che riverifica; la validazione con `EventReports.Edit` `DeniedToStakeholder`, chiesta
  all'unico handler prima di scrivere, e la mail `reportDecided`; la scheda «PIREP di supporto» e i PIREP da validare in
  `events.staffQueue` (§9.2 riga Events; design M4 §1.8, §2.3, §5.3, §7.2, §7.3, §11.1).
- **I tempi delle richieste** (`2026-10-18-i-tempi-delle-richieste`, [#298][d138f], **0.9.2**, nucleo, caso (b); chiesti da **Carmine**
  al master il 18 ott 2026, «il sito di prova è molto, molto lento»): `diagnostics/requests-AAAAMMGG.txt`, una riga per richiesta — lo
  schema della rotta, mai l'indirizzo, la query o una persona; il tempo totale e la prima risposta, il database, le connessioni, le
  chiamate in uscita, la compilazione e la memoria — e un riassunto per ogni giorno finito; in `starts.txt` la compilazione e il
  database prima di «pronto». **Carmine**: **(A)**, **acceso per impostazione anche in produzione** ([la risposta][d138g]); si spegne
  con una riga nel file dei segreti. La **0.9.3** ([#303][d138h], chiude l'issue #302, vista una volta in CI) ne rende sicuri l'arresto e
  lo smaltimento in qualunque ordine (§2.5 riga di Passenger, §11.3 punto 2, §16 punto 12).
- **Un segnale diventato award** (`2026-10-18-un-segnale-diventato-award`, [#299][d138i], **E10x**, nucleo, caso (b); il punto 3 della
  risposta di **Carmine** sulla #293, [la risposta][d138j]): `AwardSignalQueries.AssignedAsync` (`Core/Content/`) dice quali righe
  sorgente hanno dato un award — un segnale `Handled` —, sul contesto di chi chiama, con un `FOR UPDATE` dentro una sua transazione READ
  COMMITTED e una lettura semplice fuori; E14b lo usa per il limite della #287. **Carmine**, **(A)** sulla #299 ([la risposta][d138k]):
  un'assegnazione cancellata dal registro lascia il segnale `Handled`, e il PIREP non si decide di nuovo. Approvabile per il revisore,
  tre commenti corretti ([osservazioni][d138l]) (§9.1 riga Award, §16 punto 4; design M4 §5.4; `CLAUDE.md` §2, la riga delle
  proiezioni).
- **Il banco fa girare un job** (`2026-10-18-il-banco-fa-girare-un-job`, [#300][d138m], **E10w**, nucleo, caso (b); la **(B)** di
  **Carmine** sull'issue #294, [la risposta][d138n]): dietro i due lucchetti di `/e2e/signin`, `POST /e2e/jobs/{name}` fa girare un job
  adesso (`ScheduledJobs.RunNowAsync`, `internal`: il lucchetto del job sì, «è dovuto?» no, e il suo inizio conta come ultimo giro), e
  `PUT`/`DELETE /e2e/sessions/{vid}` dà a una delle cinque persone del banco le sessioni del modello `tracker-sessions-bench.json`
  spostate al momento chiesto, nel processo e mai in un file. Approvabile per il revisore ([osservazioni][d138o]) (§5.2 riga «Job»;
  design M0 §4.6, design M1 §11.1; `CONTRIBUTING.md`, la riga del §6 della nota).
- **Il Gate Manager nell'hub** (`2026-10-18-il-gate-manager-nell-hub`, del master; deciso da **Carmine** in chat al master il 18 ott
  2026): il Gate Manager di oggi è provvisorio e **non si collega all'hub**; **si rifà da zero nel modulo Eventi**, per lo staff eventi
  e per chi gestisce i gate (i capi dei FIR), **dopo tutte le altre fasi di M4 e in parallelo ai test sulla prova**, dal suo design.
  **E9 perde «il Gate Manager legge l'hub»**: restano i test sulla prova e, in produzione, il primo evento vero e `ivao-booking` spento
  con il 301; l'esportazione di E5 resta, contratto pubblico (§9.2 riga Events, §13 riga M4, §15 punto 12; design M4 §7.4, §17.2 n.7).
  `10-piano-implementazione-m4.md` lo aggiorna `dalberone`, con E15b o dopo.
- **A che punto è M4** (18 ott 2026): **27 fasi su 29**, con E14a, più E10w ed E10x del nucleo, nate dopo quel conto. Aperte **E14b**
  (#293, le regole di award, i PIREP automatici e il riepilogo dei validatori, ora su E10x) ed **E15b** (#301, l'ultima: la
  conservazione di M4b, le prenotazioni della rete accanto al roster, il giro intero di M4b su E10w e il rapporto di chiusura di M4),
  che si portano nel piano dopo il merge. **E10r** (#266, il toast del nucleo) affidata a `dalberone` il 18 ott 2026. Poi i test sulla
  prova — la prima prenotazione di prova di Carmine, il giro completo — e, in parallelo, il design del Gate Manager.
- **Le versioni**: `main` dalla 0.9.0 alla **0.9.1** (#296, la riga in fondo al footer senza la fascia vuota intorno, una PATCH; il
  motto «It takes time» con la maiuscola, #295, è solo `division.json`), alla **0.9.2** (#298, i tempi delle richieste, una PATCH) e
  alla **0.9.3** (#303, l'arresto dopo lo smaltimento); la migrazione di E14a è del modulo. Sulla prova, **dal 18 ott 2026, la 0.9.2**
  (tag `v0.9.2` su `4363c40`, una consegna parziale di 98 file, con i tempi delle richieste accesi): **i file di `diagnostics/` Carmine
  li porta fra qualche giorno**, per l'indagine sulla lentezza (Passenger uccide il processo dopo 8–53 s di silenzio, la prima risposta
  ha 6,7 s di mediana).
- **Toccati:** intestazione (Versione, Stato), §2.5 riga di Passenger, §5.2 riga «Job», §9.1 riga Award, §9.2 riga Events, §11.3
  punto 2, §13 riga M4, §15 punto 12, §16 punti 4 e 12; `01-design-m0.md` §4.6; `03-design-m1.md` §11.1; `09-design-m4.md` §1.8,
  §2.3, §5.3, §5.4, §7.2, §7.3, §7.4, §11.1, §17.2 n.7; `CLAUDE.md` §2; `CONTRIBUTING.md`; `HANDOFF.md`.

[d138a]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/289
[d138b]: https://github.com/SkyMistery/Ivao-Italy-Hub/issues/287#issuecomment-6234209832
[d138c]: https://github.com/SkyMistery/Ivao-Italy-Hub/issues/287#issuecomment-6234287053
[d138d]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/289#issuecomment-6246930196
[d138e]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/289#issuecomment-6246961501
[d138f]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/298
[d138g]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/298#issuecomment-6249803270
[d138h]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/303
[d138i]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/299
[d138j]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/293#issuecomment-6248618376
[d138k]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/299#issuecomment-6251691217
[d138l]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/299#issuecomment-6251435462
[d138m]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/300
[d138n]: https://github.com/SkyMistery/Ivao-Italy-Hub/issues/294#issuecomment-6246961879
[d138o]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/300#issuecomment-6251424579

**Changelog 1.37** (18 ott 2026, dopo il merge di #286, #288, #283, #290 e #291): **i no-show e i registri, il permesso senza
ambito, la produzione decisa**. Sei note nuove; una fase del modulo degli eventi (E13b) e due del nucleo (E10u, E10v), scritte da
`dalberone`; due PR di sessioni di lavoro di Carmine (le lingue che seguono la release, il footer); e una nota del master (la
produzione). Nessuna migrazione. `main` è alla **0.9.0**, e sulla prova gira la **0.9.0**.

- **I no-show, i registri e i limiti** (`2026-10-16-i-no-show-i-registri-e-i-limiti`, [#283][d137a], **E13b**). **Carmine**: **(A)**
  alle tre scelte ([sull'issue #280][d137b]) — tre letture scritte a mano (i due registri e quello del membro) con la pagina
  `/staff/events/pilots`, fasce fisse dall'inizio dell'evento sull'orario dello slot allo scalo dell'evento, `EventBookings.Edit`
  `DeniedToStakeholder` —; poi, letta la PR, **la lettura 1 cambiata** — **nessun esito di un turno è definitivo** — e le letture 2–11
  accettate ([le letture][d137c]), con le 4 e 5 ristrette dalla **(b)** al punto 1 della revisione ([la revisione][d137d]): **i
  registri solo a chi tiene il permesso senza uno scope di risorsa**, voci di menu comprese. Il verbo dell'esito, «togli» di una
  prenotazione non volata, la penalità con `noShowWeight`, le cinque impostazioni, la sezione «Esiti» e il blocco `events.staffQueue`;
  nessuna colonna nuova (§9.2 riga Events, §9.7 «Privacy dei membri»; design M4 §3.7, §4.5, §6.1, §7.2, §7.3).
- **Il permesso tenuto senza un ambito** (`2026-10-17-il-permesso-senza-ambito`, [#288][d137e], **E10u**, nucleo, caso (b); la forma
  sopra la (b) di Carmine sulla #283): `PermissionSet.HasUnscoped` e il membro predefinito `ICurrentUser.HasUnscoped` — sì per un
  dipartimento, tutti, un FIR, da fuori, un globale, il super amministratore; mai per un grant su righe —, e
  `NavItemDescriptor(…, Unscoped: true)` per una voce di menu; l'unico handler, `/api/me` e `schema.d.ts` non cambiano. Approvabile
  per il revisore, niente da correggere ([osservazioni][d137f]) (§16 punti 2 e 7; design M0 §3.3, §3.7; design M4 §6.2; `CLAUDE.md`
  §2, la riga del permesso su una riga).
- **Gli scali di una sessione** (`2026-10-17-gli-scali-di-una-sessione`, [#291][d137g], **E10v**, nucleo, caso (b), scelta tecnica di
  `dalberone`, nessuna domanda): `NetworkSession` dice `Routes`, partenza e arrivo di ogni revisione del piano, ordinate per `id`, e
  `DepartureIcao`/`ArrivalIcao` dell'ultima, letti dalla riga che il client ha già (`IvaoTrackerReader.ReadPlannedRoutes`); il DTO dei
  tour non cambia. Il revisore ([osservazioni][d137h]): l'ordine per `id` imposto, fatto; e **`Routes` sono i piani depositati, non le
  tratte volate**, che la nota di E14b deve dire regola per regola (design M4 §5.1).
- **I file delle lingue seguono la release** (`2026-10-17-i-file-delle-lingue-seguono-la-release`, [#286][d137i], **0.8.1**, nucleo
  del front end, caso (b); una correzione, nessuna domanda): sulla prova, dopo la 0.8.0, la pagina nuova mostrava le chiavi nude,
  perché il server web consegna `/locales/` senza `Cache-Control`; ora ogni file si chiede con `?v=` e l'impronta del contenuto di
  `locales/`, calcolata alla build (§11.3 punto 1, §16 punto 8).
- **Il motto e chi ha costruito il sito** (`2026-10-17-il-motto-e-chi-ha-costruito-il-sito`, [#290][d137j], **0.9.0**, nucleo, caso
  (b); chiesti da **Carmine** in chat al master il 17 ott 2026, con il footer di vIPI davanti): `tagline` (per lingua, tutto o niente)
  e `builtBy` (nome e VID) in `division.json`, `division.tagline` e `division.builtBy[]` nel bootstrap, l'indirizzo del profilo
  scritto solo da `Core/Ivao/IvaoMemberProfile`. **Carmine** ha scelto «Realizzato da» in italiano; dopo la consegna lo vuole «It takes
  time», con la maiuscola ([#295][d137k], aperta) (§4.1, §4.2, §16 punto 7).
- **La produzione** (`2026-10-18-la-produzione`, del master; decisa da **Carmine** in chat al master il 17 ott 2026, con i fatti chiesti
  alla sessione master di vIPI): **`it.ivao.aero`**, **un'installazione nuova** con un database e un client OAuth suoi; la prova
  resta. **Come vIPI**: carica Carmine via FTP; i lavori pianificati con un Worker di Cloudflare gemello di quello di vIPI, che la
  squadra di vIPI configura al sito pubblico; il backup solo dall'hosting; il messaggio a Ivao.It al sito pronto. Due trappole della
  consegna: **mai sovrascrivere una DLL dell'app accesa**, **mai intorno ai minuti :56–:57** (§11.3 punti 6 e 7, §15 punti 2c e 3).
- **A che punto è M4** (18 ott 2026): **26 fasi su 29**, con E13b, più E10u ed E10v del nucleo, nate dopo quel conto. Aperte **E14a**
  (#289, il PIREP di supporto, approvata, aspetta `main`) ed **E14b** (#293, le regole di award, i PIREP automatici e il riepilogo dei
  validatori, con le correzioni e una fase del nucleo per «questa riga ha dato un award?»), che si portano nel piano dopo il merge. In
  scrittura **E15b**, con una fase del nucleo per il banco decisa sull'issue #294. Decisa da scrivere: **E10r** (#266, il toast del
  nucleo).
- **Le versioni**: `main` dalla 0.8.0 alla **0.8.1** (le lingue, una PATCH) e alla **0.9.0** (il footer: due campi nuovi della
  configurazione, una MINOR, nessuna migrazione); sulla prova, **dal 18 ott 2026, la 0.9.0** (tag `v0.9.0` su `c4ae4c8`, una
  consegna parziale di 109 file, con il `config/division.json` del tag, che porta il footer).
- **Toccati:** intestazione (Versione, Stato), §4.1, §4.2, §9.2 riga Events, §9.7 («Privacy dei membri»), §11.3 punti 1, 6 e 7, §13
  riga M4, §15 punti 2c, 2e e 3, §16 punti 2, 7 e 8; `01-design-m0.md` §3.3, §3.7; `09-design-m4.md`; `CLAUDE.md` §2; `HANDOFF.md`.

[d137a]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/283
[d137b]: https://github.com/SkyMistery/Ivao-Italy-Hub/issues/280#issuecomment-6224645259
[d137c]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/283#issuecomment-6230891820
[d137d]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/283#issuecomment-6230728736
[d137e]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/288
[d137f]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/288#issuecomment-6234538666
[d137g]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/291
[d137h]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/291#issuecomment-6246724281
[d137i]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/286
[d137j]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/290
[d137k]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/295

**Changelog 1.36** (17 ott 2026, dopo il merge di #281, #277 e #278): **le sessioni della rete nel nucleo, le verifiche dopo l'evento,
la prova dei collegamenti**. Tre note nuove; una fase del modulo degli eventi (E13a) e una del nucleo (E10t), scritte da `dalberone`, e
una PR di una sessione di lavoro di Carmine (la prova dei collegamenti). Una migrazione, additiva, del modulo degli eventi
(`AddAfterTheEventColumns`). `main` è alla **0.8.0**; sulla prova gira la **0.7.0**.

- **Le sessioni della rete nel nucleo** (`2026-10-16-le-sessioni-della-rete-nel-nucleo`, [#277][d136a], **E10t**, nucleo, caso (b)):
  `INetworkSessionSource` in `Core/Ivao/NetworkSessionSource.cs`, accanto a `IAtcBookingSource` e sopra l'unico client, dà a un
  modulo che non può nominare la rete la domanda di E10a — VID facoltativo, finestra, scali, `Pilot` o `Atc`, lo stesso tetto di
  `IvaoSessionQuery` — e risponde il poco che serve (numero, VID, callsign, inizio e fine); `null` resta «la rete non ha risposto». I
  tour continuano a chiamare il client per VID. Approvabile per il revisore ([osservazioni][d136b]); **Carmine** ha detto sì alla riga
  di `CLAUDE.md` §2 ([risposta][d136c]) (§4.2, §10; `CLAUDE.md` §2; design M4).
- **Le verifiche dopo l'evento** (`2026-10-16-le-verifiche-dopo-l-evento`, [#278][d136d], **E13a**). **Carmine** ([sulla issue
  #272][d136e], [dopo i rilievi sulla #278][d136f]): **(A)** alla lettura 5 — chi ha coperto solo dall'archivio, con il solo tracker
  nessuno — e **(A)** alla lettura 7 — trenta giorni dopo la fine il job chiude l'evento con le righe da verificare, mai segnate —; poi
  sì alle dieci letture, con due condizioni: il conto di chi ha volato senza prenotare **per scalo**, così ogni giro finisce dentro la
  richiesta, e **«non contato» distinto da 0** (`flown_unbooked_airports`). Le colonne `evt_atc_shifts.covered_by_vid` ed
  `evt_event_stats.flown_unbooked_airports`; «Ricalcola», `POST /api/events/events/{id}/stats`, e la lettura `/api/events/stats` del
  motore (§9.2 riga Events, §10; design M4).
- **La prova dei collegamenti** (`2026-10-16-la-prova-dei-collegamenti`, [#281][d136g], **0.8.0**, nucleo, caso (b); chiesta da
  **Carmine** in chat al master il 16 ott 2026): `POST /api/admin/diagnostics/connections` e la pagina `/staff/admin/connections`,
  solo per il super amministratore, provano a richiesta il database dell'hub e l'archivio ATC, di sola lettura, dieci secondi per
  database, e rispondono un tipo d'errore, mai la stringa di connessione, l'utente, l'host o il messaggio. **No allo scaricamento dei
  database** (Carmine, nella stessa richiesta): dati personali, e vIPI si legge solo dalle viste `v_share_` (§9.7 «Dati di vIPI»,
  §11.3 punto 5, §16 punto 6).
- **A che punto è M4** (17 ott 2026): **25 fasi su 29**, con E13a, più E10t del nucleo, nata dopo quel conto. Aperta **E13b** (#283, i
  no-show, i registri, i limiti e la coda dello staff), che si porta nel piano dopo il merge. Decisa da scrivere: **E10r** (#266, il
  toast del nucleo).
- **Le versioni**: `main` dalla 0.7.5 alla **0.8.0** (la prova dei collegamenti: una pagina nuova, una MINOR, nessuna migrazione); sulla
  prova resta la **0.7.0**.
- **Toccati:** intestazione (Versione, Stato), §4.2, §9.2 riga Events, §9.7 («Dati di vIPI»), §10 (la riga degli eventi e l'unico
  client), §11.3 punto 5, §13 riga M4, §16 punto 6; `09-design-m4.md`; `CLAUDE.md` §2; `HANDOFF.md`.

[d136a]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/277
[d136b]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/277#issuecomment-6222330359
[d136c]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/277#issuecomment-6222360630
[d136d]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/278
[d136e]: https://github.com/SkyMistery/Ivao-Italy-Hub/issues/272#issuecomment-6219761876
[d136f]: https://github.com/SkyMistery/Ivao-Italy-Hub/issues/272#issuecomment-6222349300
[d136g]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/281

**Changelog 1.35** (17 ott 2026, dopo il merge di #261, #263, #262, #268, #269, #271, #273–#276 e #279): **il roster ATC, M4c chiusa,
i tour sul nucleo**. Nove note nuove; sei fasi del modulo degli eventi (E4d, E11b, E12, E17) e del nucleo (E10p, E10s), scritte da
`dalberone`, e sei PR di sessioni di lavoro di Carmine (i tour, i confini dei FIR). Tre migrazioni, additive, del modulo degli eventi
(`AddAtcShifts`, `AddRosterPublicationAndTransfers`, `AddInPersonActivities`). `main` è alla **0.7.5**; sulla prova gira la **0.7.0**.

- **La proposta del roster** (`2026-10-13-la-proposta-del-roster`, [#262][d135a], **E11b**). **Carmine** ([sulla issue #259][d135b],
  [sulla #262][d135c]): `atcData` a `vipi` quando l'host lo permette, intanto `none`; sì alle letture, con le sue condizioni — proposto
  il roster, le disponibilità restano chiuse anche se l'evento si sposta; dall'inizio un turno non si toglie e se ne taglia solo la fine,
  ad adesso o dopo, e il sostituto è un turno nuovo; un controllore su due postazioni alle stesse ore è un rifiuto; l'archivio che non
  risponde alla chiusura lascia il roster senza esperienza. Le correzioni sotto il blocco della riga dell'evento (§9.2 riga Events, §9.7,
  §16; design M4).
- **La pubblicazione del roster e la cessione** (`2026-10-14-la-pubblicazione-del-roster-e-la-cessione`, [#268][d135d], **E12**).
  **Carmine** ([sulla #268][d135e]): sì alle letture; il roster pubblico dà a chi ha l'accesso nome e rating, **mai il VID**; lo staff
  approva una cessione verso un altro solo vedendo gli avvisi su di lui, e la mail dice chi ha preso il turno. Una mail per turno, con il
  segno scritto prima (§9.2, §9.7, §16; design M4).
- **Le attività e la conservazione breve** (`2026-10-15-le-attivita-e-la-conservazione-breve`, [#271][d135f], **E17**: **M4c è chiusa**).
  **Carmine** ([sulla issue #267][d135g], [sulla #271][d135h]): le attività nell'area `EventBookings`; un'attività con posti non si
  elimina e si cambia solo tenendo ogni posto; la conservazione svuota anche l'audit; la presenza resta nell'audit; il controllo dei posti
  senza blocco nella modifica dello staff è un limite accettato della 2A (design M4).
- **La conservazione nell'audit** (`2026-10-16-la-conservazione-nell-audit`, [#269][d135i], **E10s**, nucleo, la 3B della #267): un modulo
  che cancella righe per conservazione chiama `AuditRedaction.EmptyDeletedAsync` dopo il salvataggio, nella stessa transazione, e il
  nucleo svuota le colonne `[ErasedWith]` in ogni copia d'audit di quelle righe (§16 punto 16; `CLAUDE.md` §2).
- **Le ore in 24** (`2026-10-13-le-ore-in-24`, [#261][d135j], **E10p**, nucleo; Carmine [sulla issue #260][d135k]): l'unico posto che
  scrive un istante è `formatMoment`, che `useMoment` chiama, sempre in 24 ore; tre valori di due test del maintainer cambiati con il suo
  sì (§16 punto 6; design M0).
- **Gli eventi sul lettore dei nomi** (`2026-10-14-gli-eventi-sul-lettore-dei-nomi`, [#263][d135l], **E4d**), e **i tour** (`2026-10-16-i-tour-sul-lettore-dei-nomi`, [#273][d135m]):
  **nessun modulo ha più una copia** del lettore dei nomi, e il test gemello se n'è andato; nessuna schermata monta più il `Dialog` di
  Atmosphere (§8.3, §16 punto 16; design M2, M4).
- **I tour sul nucleo** (sessione di lavoro di Carmine): i fusi degli otto job ([#274][d135n]); il riepilogo dei validatori in un
  salvataggio solo, scelto da Carmine ([#275][d135o]); la versione del contratto dell'agente con `ContractVersion` del nucleo
  (`2026-10-16-i-tour-sulla-versione-del-contratto`, [#276][d135p]). **La coda del nucleo che chiedeva qualcosa ai tour è chiusa** (§16;
  design M2).
- **I FIR in più pezzi** (`2026-10-16-i-fir-in-piu-pezzi`, [#279][d135q], **0.7.5**): il primo giro del job dei confini sulla prova è
  fallito perché VATSpy disegna cinque regioni in più pezzi (`KZNY`, `SUEO`, `CZQM`, `CZQX`, `NZOH`); la fonte consegna una riga per
  regione, un `MultiPolygon` con tutti i pezzi, oceanica solo se lo sono tutti (§9.7 riga dei confini).
- **A che punto è M4** (17 ott 2026): **24 fasi su 29**, con E11b, E12 ed E17, più le nate dopo quel conto. Aperte: **E10t** (#277, nucleo:
  le sessioni della rete sotto un nome neutro) ed **E13a** (#278, le verifiche dopo l'evento), approvate; in scrittura **E13b** (issue
  #280, le tre scelte decise). Decise da scrivere: **E10r** (#266, il toast del nucleo).
- **La consegna 0.7.0** (16 ott 2026) è sulla prova, **intera**: il runtime era cambiato (.NET 10.0.13, gli avvisi del 13 ottobre), e un
  runtime sostituito a metà non parte. Sulla prova Carmine ha acceso `atcData: vipi` lo stesso giorno: l'hub riparte pulito, la lettura
  dell'archivio si vede alla prima richiesta (una sessione di lavoro aggiunge un tasto del super amministratore che prova i collegamenti).
  **No allo scaricamento dei database** dal sito (Carmine, 16 ott 2026): dati personali, e il database di vIPI si legge solo dalle viste.
- **Le versioni**: `main` dalla 0.7.0 alla **0.7.5** (i tour 0.7.1–0.7.4, i FIR 0.7.5).
- **Toccati:** intestazione (Versione, Stato), §8.3, §9.2 riga Events, §9.7 (ATC↔Events, confini dei FIR, «Privacy dei membri»), §13 riga
  M4, §16 punti 6 e 16 e la riga di `ContractVersion`; `01-design-m0.md`; `05-design-m2.md`; `09-design-m4.md`; `CLAUDE.md` §2; `HANDOFF.md`.

[d135a]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/262
[d135b]: https://github.com/SkyMistery/Ivao-Italy-Hub/issues/259#issuecomment-6164366206
[d135c]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/262#issuecomment-6173401612
[d135d]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/268
[d135e]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/268#issuecomment-6216437241
[d135f]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/271
[d135g]: https://github.com/SkyMistery/Ivao-Italy-Hub/issues/267#issuecomment-6215521232
[d135h]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/271#issuecomment-6219830164
[d135i]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/269
[d135j]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/261
[d135k]: https://github.com/SkyMistery/Ivao-Italy-Hub/issues/260#issuecomment-6146818613
[d135l]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/263
[d135m]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/273
[d135n]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/274
[d135o]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/275
[d135p]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/276
[d135q]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/279

**Changelog 1.34** (16 ott 2026, dopo il merge di #255, #256, #258 e #265): **gli eventi in presenza, le postazioni ATC e due
correzioni**. Quattro note nuove; due fasi del modulo degli eventi (E16, E11a) e una del nucleo (E10q), scritte da `dalberone`, e una della
formazione (A13f). Due migrazioni, additive, del modulo degli eventi (`AddInPersonRegistration`, `AddAtcPositionsAndAvailability`).
`main` va alla **0.7.0** con questa PR; sulla prova gira la **0.6.0**.

- **Le domande e l'iscrizione** (`2026-10-12-le-domande-e-l-iscrizione`, [#255][d134a], **E16**, la prima fase di M4c). **Carmine**
  ([sulla #253][d134b]: le etichette con E10o, «togli» con motivo e mail; [sulla #255][d134c], [lettura 11][d134d]): le somme delle
  risposte con `Events.View`; l'iscrizione a un evento finito resta sotto pseudonimo con le sole risposte contate, senza testi e senza
  storia nell'audit; una domanda con risposte si elimina; una mail a ogni cambio; domande e luogo visibili a tutti; due iscrizioni dello
  stesso istante: la seconda è un cambio della prima. **Il no alle parole scritte dal server per le liste**: le liste ricevono dati e la
  pagina scrive le parole nella lingua sullo schermo; le mail tengono le parole del server nella lingua di chi le riceve (§16 punto 6;
  design M4 §1.10, §4-bis, §7.2, §8.3, §11.1).
- **Le postazioni e la disponibilità** (`2026-10-12-le-postazioni-e-la-disponibilita`, [#256][d134e], **E11a**, la prima fase di M4b).
  **Carmine** ([sì alle dieci letture][d134f], [la (B)][d134g]): una postazione è una della divisione, con il FIR della directory scritto
  dal server, e il team di un FIR la scrive solo sul suo; la disponibilità si dà dalla pagina dell'evento fino alla chiusura delle
  candidature; lo staff la legge per postazione, con **da quando a quando dentro la postazione** come due istanti; cinque letture scritte a
  mano e la sezione «ATC degli eventi»; le postazioni non seguono l'evento che cambia orario (§9.2 riga Events, §9.7, §16 punto 6; design M4).
- **La formazione sul lettore dei nomi** (`2026-10-13-la-formazione-sul-lettore-dei-nomi`, [#258][d134h], **A13f**): `TrainingPeople`
  risponde con `MemberNames`, e `training-reminders` dice UTC. La PR non si è unita con `core-guard` rosso: la nota c'è perché tocca un
  test del nucleo (§16 punto 16; design M3 §6).
- **Il Pkcs corretto** (`2026-10-15-il-pkcs-corretto`, [#265][d134i], **E10q**, **0.6.8**, dalla issue [#264][d134j]): dal 13 ottobre due
  avvisi su `System.Security.Cryptography.Pkcs` 10.0.0 facevano fallire il restore su ogni ramo. Un pacchetto transitivo con un avviso si
  corregge con una `PackageVersion` e un riferimento diretto nel progetto che lo porta, **mai zittendo l'audit**; il runtime del pacchetto
  segue l'ultimo SDK 10.0 che `setup-dotnet` installa (§11.3 punto 1; design M0 §0.3).
- **A che punto è M4** (16 ott 2026): **21 fasi su 29**, con E16 ed E11a; più E4b, E4c ed E10g–E10o, E10q, nate dopo quel conto. Aperte, di
  `dalberone`: **E10p** (#261), **E4d** (#263), **E11b** (#262), **E12** (#268, dopo la #262), **E10s** (#269, nucleo: la conservazione
  svuota l'audit, prima di E17). Decise e non ancora scritte: **E10r** (issue #266: un toast del nucleo, al posto di quello di Atmosphere,
  con le tre etichette tradotte) ed **E17** (issue #267).
- **Le versioni**: `main` dalla 0.6.7 alla 0.6.8 (E10q) e, con questa PR, alla **0.7.0**, la MINOR della consegna sulla prova: cinque
  migrazioni additive del modulo degli eventi dalla 0.6.0 (`AddEventRoutes`, `AddEventSlots`, `AddEventBookings`,
  `AddInPersonRegistration`, `AddAtcPositionsAndAvailability`).
- **Toccati:** intestazione (Versione, Stato), §9.2 riga Events, §9.7 (ATC↔Events, «Privacy dei membri»), §11.3 punto 1, §13 riga M4, §16
  punti 6 e 16; `01-design-m0.md` §0.3; `07-design-m3.md` §6; `09-design-m4.md`; `HANDOFF.md`; `Directory.Build.props` (0.7.0).

[d134a]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/255
[d134b]: https://github.com/SkyMistery/Ivao-Italy-Hub/issues/253#issuecomment-6120877540
[d134c]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/255#issuecomment-6131119914
[d134d]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/255#issuecomment-6146461872
[d134e]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/256
[d134f]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/256#issuecomment-6131047046
[d134g]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/256#issuecomment-6146395160
[d134h]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/258
[d134i]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/265
[d134j]: https://github.com/SkyMistery/Ivao-Italy-Hub/issues/264

**Changelog 1.33** (12 ott 2026, dopo il merge di #237, #244, #238, #246, #242, #250, #252, #251, #249, #239 e #254): **gli slot
privati, «Duplica», la cancellazione negli eventi e sette pezzi del nucleo**. Dodici note nuove; tre fasi del modulo degli eventi
(E7, E8b, E4c) e sette del nucleo (E10i–E10o), scritte da `dalberone`, e una correzione del nucleo di una sessione di lavoro di
Carmine. **Nessuna migrazione nuova.** `main` è alla **0.6.7**; sulla prova gira la **0.6.0**.

- **Il grant su una riga scrive la sua riga** (`2026-10-09-il-grant-su-una-riga-scrive-la-sua-riga`, [#237][d133a], **E10i**, caso
  (b), dalla issue [#235][d133b] trovata da E6a). Il guardiano dell'interceptor chiedeva `{Area}.Edit` senza lo scope della riga,
  e un grant su un evento solo passava l'handler e cadeva al salvataggio. **Carmine** ([sulla #235][d133c], [risposte 1–3][d133d]
  e [risposta 4][d133e] sulla #237): il guardiano chiede il permesso **con lo scope della riga**, in modifica, all'eliminazione
  e alla creazione; un grant su un evento ne crea gli slot e le rotte, **mai un evento nuovo** — una convenzione accettata, senza
  controllo sulla chiave —; le alternative `AlsoOnCreation` chiedono la creazione allo stesso modo, e una riga che cambia scope
  chiede `Edit` sui due scope. Il limite dello stub mai letto è quello di E10h (§6.3, §16 punto 2; design M4 §6.2, §13).
- **Le parole delle liste e i titoli delle schede** (`2026-10-09-le-parole-delle-liste-e-i-titoli-delle-schede`, [#238][d133f],
  **E10k**, caso (b), dalla issue #224). **Carmine** ([sulla #224][d133g], [sulla #238][d133h]): la paginazione della lista
  generata è composta con i pezzi di Atmosphere e le parole del nucleo; una lista dice la sua frase vuota con `emptyDescription`;
  il form generato dice «Invio salva» solo dove è vero; **ogni pagina dice il titolo della sua scheda con `PageMetadata`**, il nome
  della divisione viene dalla radice (`DivisionTitle`), e una scheda non dice mai il nome del prodotto (§8.1, §16 punto 6;
  `CLAUDE.md` §2). **E4c** ([#242][d133i], solo il modulo, nessuna nota) lo usa negli eventi: i titoli di `/events` e
  `/events/mine`, e le frasi delle schede vuote, quella degli slot secondo i tipi di slot che l'evento ha.
- **Gli slot privati** (`2026-10-11-gli-slot-privati` e `2026-10-10-il-ritiro-di-un-volo-collegato`, [#246][d133j], **E7**).
  **Carmine** ([sulla #246][d133k], [sulla issue #245][d133l]): sì alle letture (a)–(g) — il generatore dalle capacità degli scali,
  rigenerare sotto il blocco della riga dell'evento, il tetto di 5.000 contato prima di costruire; il volo di un privato e la
  partenza collegata, tutta o niente; il promemoria all'off block; il volo nell'esportazione, aggiunto alla versione 1 —;
  **l'interruttore dei privati non passa da acceso a spento finché l'evento ne ha** (la raccomandazione non è passata); e
  **ritirare, o «togli», uno dei due voli collegati scioglie il legame, l'altro resta** (la strada A). Due endpoint a mano (§16
  punto 6; design M4 §3.2, §3.4, §3.5, §3.6, §3.8, §7.1, §7.2, §7.4).
- **«Duplica», la cancellazione negli eventi, la testa della pagina** (`2026-10-11-duplica-e-la-cancellazione-negli-eventi` e
  `2026-10-11-la-testa-della-pagina-di-un-evento`, [#249][d133m], **E8b**: chiude M4a nel repository). **Carmine** ([sulla
  issue #248][d133n], [sulla #249][d133o]): la (A′), la copia genera i suoi slot privati nella sua transazione quando i suoi slot pubblici ci sono già, altrimenti li
  lascia a «Genera», e dice perché quando il generatore li rifiuta; la (i), un evento annullato è concluso quando passa la sua
  fine, come ogni altro; di una prenotazione tenuta restano la riga e lo pseudonimo,
  senza il volo privato, la nota e la sessione della rete, e una coppia va o resta intera; la testa di `/events/{slug}` in due
  righe, con il badge delle prenotazioni al posto della riga «Prenotazioni» della 1.32, gli scali come codici con il nome
  leggibile senza mouse (`Hint`), gli slot subito dopo. Un endpoint a mano. **Gli eventi hanno ora il loro
  `IPersonalDataEraser`** (§8.3, §13 riga M4, §16 punto 6; design M4 §2.3-bis, §7.1, §11.1).
- **I dati di una persona nell'audit di una riga che non c'è più** (`2026-10-11-i-dati-di-una-persona-nell-audit`,
  [#251][d133p], **E10n**, caso (b), dal punto 7 della revisione di E8b). **Carmine** ([risposta 2 sulla #249][d133o]): un
  meccanismo del nucleo per ogni modulo, non un caso degli eventi. Una colonna che è un dato della persona nominata da un'altra
  colonna della stessa riga porta **`[ErasedWith(nameof(…Vid))]`**, e alla cancellazione il nucleo la svuota nelle copie d'audit
  delle righe che non ci sono più, solo in quelle scritte mentre la riga era sua; una riga che c'è resta del suo eraser. Un segno
  che non si potrebbe onorare ferma l'avvio. E8b segna le cinque colonne del pilota su `EventBooking` (§16 punto 16; design M4
  §11.1; `CLAUDE.md` §2).
- **Un solo lettore dei nomi** (`2026-10-11-un-solo-lettore-dei-nomi`, [#252][d133q], **E10m**, la voce 5 della coda del nucleo).
  **Carmine** ([sulla issue #247][d133r]): `MemberNames.ReadAsync` (`Core/People/`), e `ContactThreads` del nucleo ci passa
  sopra nella stessa PR. **I tre lettori dei moduli restano** finché una fase di ciascuno non li sposta: training ed eventi di
  `dalberone`, i tour di una sessione di Carmine (§16 punto 16; `CLAUDE.md` §2).
- **Il pulsante di chiusura delle finestre** (`2026-10-11-il-pulsante-di-chiusura-delle-finestre`, [#250][d133s], **E10l**, caso
  (b), dalla issue #224). **Carmine** ([sulla #224][d133t]): il `Dialog` e il `Sheet` di Atmosphere scrivono «Close» nella
  libreria; l'hub ha il suo **`Dialog`**, ricomposto dai pezzi di Atmosphere con la «X» tradotta: **la venticinquesima voce
  dell'elenco chiuso** (§8.3). I dialoghi dei moduli passano a lui in fasi loro.
- **I job che recuperano** (`2026-10-09-i-job-che-recuperano`, [#239][d133u], **E10j**: la voce 2 della coda del nucleo, affidata a
  `dalberone` sulla issue [#231][d133v]). **Carmine** ([risposte 1 e 2][d133w], [3 e 4][d133ab], [5][d133x]): un job è dovuto secondo
  l'ultimo giro **finito**; un esecutore solo con **il blocco del database**, non una riga con scadenza; i job dovuti **uno dopo
  l'altro**; un blocco che non si può chiedere lascia partire il giro; l'orologio fuori dall'hub è `/api/jobs/run` con
  `Jobs:Token`, **nell'intestazione di un `POST` o, come ripiego, nell'indirizzo di un `GET`**, che il log dell'hub non scrive
  mai. ⚠️ **Resta all'host** l'operazione pianificata, e che cosa offre il pannello lo chiude chi la imposta alla consegna: Carmine
  non ha accesso a Plesk. ⚠️ **Resta a Flight Ops**, in una sessione di Carmine: i fusi degli otto trigger dei tour e il riepilogo
  fermato a metà, che rimanda la mail a chi l'aveva già (§5.2, §11.3 punti 6 e 9, §16 punto 6; `CONTRIBUTING.md`).
- **Un campo dice il suo nome** (`2026-10-12-un-campo-dice-il-suo-nome`, [#254][d133y], **E10o**, caso (b), dalla issue #253 di
  E16). **Carmine** ([sulla #253][d133z]): la A — `.meta({ label })` nello schema di un form costruito da righe, già nella lingua
  sullo schermo, e «nessuna scelta» con `form.none` del nucleo —, non le parole delle domande caricate in i18n a runtime (§16
  punto 6; design M0 §7.5; design M4 §4-bis).
- **L'indirizzo di ritorno dopo l'accesso** (`2026-10-10-l-indirizzo-di-ritorno-dopo-l-accesso`, [#244][d133aa], **0.6.7**, una
  sessione di lavoro, caso (b)): l'accesso dalla barra riporta anche la query e l'hash; `loginHref` riduce da sé l'indirizzo di
  ritorno a un percorso del sito. ⚠️ Due trappole in `HANDOFF.md`: i due `location.href`, e la porta 4173.
- **A che punto è M4** (12 ott 2026): **19 fasi su 29**, con E7 ed E8b; più **E4b, E4c ed E10g–E10o**, nate dopo quel conto e
  tutte unite. **M4a è chiusa nel repository**: resta E9, fuori. Aperte, di `dalberone`: **E16** (#255, domande e iscrizione
  degli eventi in presenza) ed **E11a** (#256, postazioni e disponibilità).
- **Prima di aprire le prenotazioni a un evento vero** resta una cosa sola delle tre decise: la prima prenotazione riuscita
  sull'installazione di prova (il log binario, §2.5). E8b è unita, e il buco dell'audit è chiuso (E10n e i segni di E8b).
- **Le versioni**: `main` dalla 0.6.6 alla **0.6.7**. La prossima consegna resta una MINOR, la **0.7.0**, con le tre migrazioni
  additive del modulo degli eventi già contate (`AddEventRoutes`, `AddEventSlots`, `AddEventBookings`); la alza il master prima
  del tag.
- **Toccati:** intestazione (Versione, Stato), §5.2, §6.3, §8.1, §8.3, §11.3 punti 6 e 9, §13 riga M4, §16 punti 2, 6 e
  16; `01-design-m0.md` §7.5; `09-design-m4.md`; `CLAUDE.md` §2; `CONTRIBUTING.md` (la trappola dei cron); `HANDOFF.md`.

[d133a]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/237
[d133b]: https://github.com/SkyMistery/Ivao-Italy-Hub/issues/235
[d133c]: https://github.com/SkyMistery/Ivao-Italy-Hub/issues/235#issuecomment-6070088402
[d133d]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/237#issuecomment-6083875849
[d133e]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/237#issuecomment-6083895328
[d133f]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/238
[d133g]: https://github.com/SkyMistery/Ivao-Italy-Hub/issues/224#issuecomment-6070089222
[d133h]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/238#issuecomment-6083876286
[d133i]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/242
[d133j]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/246
[d133k]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/246#issuecomment-6113461257
[d133l]: https://github.com/SkyMistery/Ivao-Italy-Hub/issues/245#issuecomment-6102449241
[d133m]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/249
[d133n]: https://github.com/SkyMistery/Ivao-Italy-Hub/issues/248#issuecomment-6113460643
[d133o]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/249#issuecomment-6113461471
[d133p]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/251
[d133q]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/252
[d133r]: https://github.com/SkyMistery/Ivao-Italy-Hub/issues/247#issuecomment-6113460844
[d133s]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/250
[d133t]: https://github.com/SkyMistery/Ivao-Italy-Hub/issues/224#issuecomment-6113461064
[d133u]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/239
[d133v]: https://github.com/SkyMistery/Ivao-Italy-Hub/issues/231#issuecomment-6070088780
[d133w]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/239#issuecomment-6083876741
[d133x]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/239#issuecomment-6099399044
[d133y]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/254
[d133z]: https://github.com/SkyMistery/Ivao-Italy-Hub/issues/253#issuecomment-6120877540
[d133aa]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/244
[d133ab]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/239#issuecomment-6083894931

**Changelog 1.32** (10 ott 2026, dopo il merge di #232, #233, #241 e #240): **le prenotazioni dei piloti**. Cinque note nuove; due
fasi del modulo degli eventi (E6a, E6b) e una del nucleo (E10h), scritte da `dalberone`, e una correzione del nucleo di una sessione
di lavoro di Carmine. Una migrazione, additiva, del modulo degli eventi (`AddEventBookings`). `main` è alla **0.6.6**; sulla prova
gira la **0.6.0**.

- **Il ritiro di chi ha mandato la riga** (`2026-10-07-il-ritiro-di-chi-ha-mandato-la-riga`, [#232][d132a], **E10h**, caso (b),
  nata da E6a): il design vuole che ritirare una prenotazione **cancelli la riga**, e il guardiano dell'interceptor lasciava al
  membro creare e cambiare la riga che manda, non cancellarla. Un'entità lo dice con **`[WithdrawnByStakeholder]`**, e allora la
  cancella anche il membro che ne è l'interessato, e nessun altro senza `{Area}.Edit`. **Carmine** ([risposte 1 e 2][d132b],
  [risposta 3][d132c]): sì alla forma, con il rifiuto all'avvio del segno su un'entità che non è insieme `IOwnedByDepartment`,
  `ISubmittedByMembers` e `IHasStakeholder` (l'avvio rifiuta ora **sette** cose); **il limite della riga mai caricata si accetta
  e si scrive**, come per T11 — il guardiano legge i valori originali del tracker, quindi l'endpoint deve caricare la riga, e uno
  stub passa —; e il segno **mai su una riga su cui lo staff decide qualcosa del membro**: una frase nel riassunto del segno e non
  un ottavo rifiuto, perché il catalogo conosce i permessi per area e non per entità, e **la nota di ogni fase che mette il segno
  dice perché la sua riga non porta decisioni** (§16 punto 2; design M4 §13).
- **Le prenotazioni sul server** (`2026-10-07-le-prenotazioni-sul-server`, [#233][d132d], **E6a**; `evt_bookings` con la
  migrazione additiva `AddEventBookings`). **Carmine** ([risposte][d132e]): sì alle undici letture — la prenotazione legge il
  confermato (`READ COMMITTED`) sotto il blocco del pilota; una chiave verso lo slot e nessuna verso l'evento; prenotare e
  ritirare fino all'off block; la rotazione intera con un aereo solo, sempre 200 con il perché di ogni tratta; «togli» dello staff
  con un motivo obbligatorio **che non si conserva**; `booked_by` negativo nell'esportazione dopo una cancellazione dei dati. **Uno
  slot prenotato si corregge ancora**, la prenotazione resta, e **il pilota riceve una mail quando cambiano nominativo, orari,
  aeroporti o tipi ammessi** (`events.bookingChanged`): né il silenzio raccomandato né un rifiuto. Dalla revisione: «togli»
  autorizza sulla cura dell'evento com'è ora, un deadlock è un 409 «riprova» e mai «slot preso». ⚠️ **Due punti aperti, del
  maintainer**: **il formato del log binario** della MariaDB condivisa non è verificato (con `STATEMENT` una transazione
  `READ COMMITTED` non scrive): si prova con la prima prenotazione sull'installazione di prova, prima di aprire le prenotazioni a
  un evento vero; e **nessuna prenotazione si apre su un'installazione vera finché E8b non è unita**, perché gli eventi non hanno
  ancora il loro `IPersonalDataEraser` (§2.5, §13 riga M4, §16 punto 6; design M4 §1.6, §3.3, §3.5, §3.6, §8.3, §10.1).
- **Le pagine delle prenotazioni** (`2026-10-09-le-pagine-delle-prenotazioni`, [#240][d132f], **E6b**; nessuna migrazione).
  **Carmine** ([risposte 1–5][d132g], [risposta 6][d132h]): sì alle dieci letture — «Prenota» nel dialog dello slot, offerto solo
  quando il server lo accetterebbe; «Tuo» letto dalla lista del pilota; i filtri nell'indirizzo, con la compagnia presa dalle
  lettere del nominativo; `/events/mine`; il blocco `events.myEvents`; la scheda «Prenotazioni» dello staff, una risorsa del motore
  in sola lettura; **il promemoria del giorno prima** (`events-reminders`), con le prenotazioni vicine in una mail sola —, e a tre
  cose fuori dal design: la conferma prima di «Pubblica», la riga «Prenotazioni» con il conto alla rovescia, l'indirizzo `mine`
  riservato. **La striscia di chi è online sugli scali sta dentro la pagina dell'evento**, sotto il titolo: nel banner resta quella
  della divisione. `EventsPeople`, il quarto lettore di nomi per VID dell'hub, è accettato per ora: **un lettore unico nel nucleo
  entra nella coda del nucleo**, prima che se ne scriva un quinto (design M4 §3.3, §3.8, §7.1, §7.2, §7.3, §8.4; `UI-GUIDELINES.md`).
- **L'orologio del client NOAA** (`2026-10-09-l-orologio-del-client-noaa`, [#241][d132i], **0.6.6**, una sessione di lavoro, caso
  (b), chiude la issue [#236][d132j] di `dalberone`): dal 9 ottobre `build-test` cadeva su ogni PR e su `main` per un test del
  nucleo con una data fissa, il 9 settembre, più vecchia della finestra che il client accetta. Il client misura ora la finestra
  della storia con `IClock`, e il test gli dà un orologio fisso. ⚠️ Trappola in `HANDOFF.md`: **l'ora si legge da `IClock`, mai
  da `DateTime.UtcNow`**.
- **Le colonne delle prenotazioni in `ErasureTests`** (`2026-10-07-le-colonne-delle-prenotazioni-in-erasuretests`, #233): nessuna
  decisione nuova; la lista del test ha undici righe `evt_`.
- **A che punto è M4** (10 ott 2026): **17 fasi su 29**, più **E4b, E10g ed E10h**, del nucleo, nate dopo quel conto. Il prossimo
  passo del modulo è **E7** (gli slot privati). Aperte, tutte di `dalberone` e nate da sue segnalazioni che Carmine gli ha affidato:
  **E10i** (#237: un grant su una riga sola scrive quella riga e i figli di un evento, issue #235), **E10j** (#239: i job che
  recuperano e il `POST` dell'attività pianificata — la voce 2 della coda del nucleo, issue #231), **E10k** (#238: le parole degli
  elenchi e i titoli delle schede, issue #224) ed **E4c** (#242, dopo la #238).
- **Le versioni**: `main` dalla 0.6.5 alla **0.6.6**. La prossima consegna resta una MINOR, la **0.7.0**, ora con tre migrazioni
  additive del modulo degli eventi (`AddEventRoutes`, `AddEventSlots`, `AddEventBookings`); la alza il master prima del tag.
- **Toccati:** intestazione (Versione, Stato), §2.5 (riga della MariaDB), §13 riga M4, §16 punti 2 e 6; `09-design-m4.md` §1.6,
  §3.3, §3.5, §3.6, §3.8, §7.1, §7.2, §7.3, §8.3, §8.4, §10.1, §13; `docs/UI-GUIDELINES.md` (la striscia di uno spazio chiesto da una
  schermata); `HANDOFF.md`.

[d132a]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/232
[d132b]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/232#issuecomment-6039778269
[d132c]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/232#issuecomment-6041679155
[d132d]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/233
[d132e]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/233#issuecomment-6069142670
[d132f]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/240
[d132g]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/240#issuecomment-6083877158
[d132h]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/240#issuecomment-6083894346
[d132i]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/241
[d132j]: https://github.com/SkyMistery/Ivao-Italy-Hub/issues/236

**Changelog 1.31** (7 ott 2026, dopo il merge di #226, #230 e #228): **gli slot pubblici, l'esportazione per il Gate Manager e
due pezzi del nucleo**. Cinque note nuove; una fase del modulo degli eventi (E5) e due del nucleo scritte da `dalberone` (E4b,
E10g). Una migrazione, additiva, del modulo degli eventi (`AddEventSlots`). Nessuna PR ha alzato la versione: `main` resta alla
**0.6.5**; sulla prova gira la **0.6.0**.

- **Chi è online sugli scali, nel nucleo** (`2026-10-06-chi-e-online-sugli-scali-nel-nucleo`, [#226][d131a], **E4b**, caso (b)):
  il blocco `networkStats` conta **gli scali che una schermata chiede** — `airports` nelle `props` della domanda, fuori dallo
  schema del blocco, come `from` e `to` del calendario —, e `LiveStatusStrip` li prende come proprietà facoltativa, con un titolo
  suo. Niente la monta ancora: lo fa la prima fase del modulo dopo di lei. **Uno scostamento dalla lettera della nota di E4**, che
  **Carmine ha confermato** (in chat al master il 7 ott 2026, quindi senza link): la rete si legge **una volta al minuto per
  tutti** (`IvaoNetworkPicture`) e ogni spazio si conta da quella lettura, invece di una lettura per insieme di scali — l'endpoint
  dei blocchi è anonimo, e un insieme inventato sarebbe costato uno scaricamento intero. Dalla revisione: una lettura tiene le
  risposte di al più sedici spazi, il tetto dei cinquanta scali si applica dopo la pulizia, uno scalo è da una a quattro lettere o
  cifre. Carmine ha confermato anche il titolo, «Su questi scali adesso» (§9.1 riga «Live status», §9.3).
- **La versione di un contratto nel nucleo** (`2026-10-06-la-versione-di-un-contratto-nel-nucleo`, [#230][d131b], **E10g**, caso
  (b)): `ContractVersion` in `Core/Auth/`, accanto ai token personali — un modulo dichiara l'intestazione del suo contratto, la
  versione corrente, le accettate, la chiave del titolo e il `code`, e mette il filtro sugli endpoint del contratto. È il controllo
  dei tour (`AgentContract`, T19b) detto una volta. **Carmine** ([risposte][d131c]): **sì al nucleo invece di una copia** nel
  modulo (la scelta era stata di `dalberone`); **i tour ci passano in una sua sessione di lavoro**, e fino ad allora la copia dei
  tour resta, tenuta uguale da un test gemello; **sì alla riga in `CLAUDE.md` §2**, aggiunta con questo piano (§6.3, §9.1 riga
  «Token personali», §9.7, §16 punto 10). ⚠️ **In sospeso**: `05-design-m2.md` §6.6 e §11 e `06-piano-implementazione-m2.md` T19b
  si toccano quando la copia dei tour è tolta.
- **Il foglio degli slot e l'esportazione** (`2026-10-06-il-foglio-degli-slot-e-l-esportazione`, [#228][d131d], **E5**).
  **Carmine** ([risposte][d131e]) ha confermato otto letture del design e ne ha aggiunte due: la tabella degli slot la legge il
  server (testo incollato o CSV letto dal browser; orari solo in UTC; al più mille righe; tutto o niente); uno slot sta sempre su
  uno scalo dell'evento, partenza anche fra due scali dell'evento; le rotazioni vanno per posto, o per orario quando nessun posto
  è scritto; «sostituisci» toglie i pubblici liberi, «elimina i liberi» tutti i liberi; l'esportazione è un elenco JSON con i nomi
  del Gate Manager, e una bozza risponde 409; la lista pubblica viaggia nella lettura della pagina. **9**: l'esportazione porta **la
  versione del suo contratto** nell'intestazione `Hub-Bookings-Contract`, con `docs/events-bookings-export.md`. **10**: uno slot
  cade **nella finestra del suo evento**, sei ore per parte sull'orario allo scalo dell'evento, nel caricamento e nel form (design
  M4 §1.5, §3.1, §7.4; §16 punti 6 e 10).
- **Gli slot sulla pagina dell'evento** (`2026-10-07-gli-slot-sulla-pagina-dell-evento`, #228, dopo la prova di `dalberone` sul
  banco). **Carmine** ([risposte][d131f]): sì ai sette punti — il primo tipo di aereo di uno slot è **il principale**, e il form
  ha due campi; la colonna mostra il principale e gli altri al passaggio del mouse, al focus e al tocco; **partenze e arrivi in
  due tabelle**, una sezione per scalo; **ogni tratta di una rotazione nella sua tabella**, segnata da un'icona — che **sostituisce,
  sapendolo, la lettura 8 della nota del 6 ottobre** (le rotazioni raggruppate) —; una riga apre lo slot in sola lettura;
  l'esportazione porta `aircraft_types`, un'aggiunta alla versione 1. **E un ottavo**: `Hint`, il tooltip che si apre al tocco,
  **resta un pezzo di quella schermata**; una seconda schermata che lo volesse porta una decisione, non una copia (design M4 §1.5,
  §3.1, §7.1, §7.4; §8.3).
- **Le colonne degli slot in `ErasureTests`** (`2026-10-06-le-colonne-degli-slot-in-erasuretests`, #228): nessuna decisione
  nuova; la lista del test ha nove righe `evt_`.
- **A che punto è M4** (7 ott 2026): **15 fasi su 29**, più **E4b ed E10g**, del nucleo, nate dopo quel conto. Aperte: E10h
  (nucleo: chi una riga riguarda la ritira cancellandola, #232) ed E6a (prenotare: il server, #233), che è il prossimo passo del
  modulo (§13 riga M4).
- **Le versioni**: nessuna cambia. La prossima consegna resta una MINOR, la **0.7.0**, ora con due migrazioni additive del modulo
  degli eventi (`AddEventRoutes`, `AddEventSlots`); la alza il master prima del tag.
- **Toccati:** intestazione (Versione, Stato), §6.3, §8.3, §9.1 (righe «Token personali» e «Live status»), §9.3, §9.7, §13 riga M4, §16
  punti 6 e 10; `09-design-m4.md` §1.5, §3.1, §7.1, §7.4; `CLAUDE.md` §2 (una riga); `HANDOFF.md`.

[d131a]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/226
[d131b]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/230
[d131c]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/230#issuecomment-6039777720
[d131d]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/228
[d131e]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/228#issuecomment-6022686808
[d131f]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/228#issuecomment-6040717010

**Changelog 1.30** (6 ott 2026, dopo il merge di #219, #218, #220, #221, #222, #225 e #223): **gli eventi pubblici e quattro
correzioni del nucleo**. Otto note nuove; due fasi di M4 (E3b, E4), una del training senza nota (A13d) e quattro correzioni del
nucleo di sessioni di lavoro di Carmine. Una migrazione, additiva, del modulo degli eventi (`AddEventRoutes`). `main` è alla
**0.6.5**; sulla prova gira la **0.6.0**.

- **L'inizializzazione sotto blocco** (`2026-10-05-l-inizializzazione-sotto-blocco`, [#218][d130a], **0.6.3**, una sessione di lavoro,
  caso (b), chiude la issue [#203][d130b] di `dalberone`): due processi dell'hub partiti nello stesso secondo senza un segno valido
  inizializzavano insieme e il secondo si fermava sulla chiave unica di un tipo del calendario. **Carmine** ([sulla issue][d130c]):
  un blocco del database attorno a tutta l'inizializzazione, non un controllo in ogni seeder. `GET_LOCK` con il nome
  `hub-init:<database>`, su una connessione sua fuori dal pool; preso il blocco **si rilegge il segno**; un risveglio uguale non lo
  chiede. **Carmine** ([sulla #218][d130d]): un avvio che non ottiene il blocco in 30 secondi **va avanti** e inizializza senza, con
  un avviso (§2.5 riga di Passenger, §11.3 punti 2 e 5). Nata 0.6.1, è la 0.6.3 perché la 0.6.2 è entrata prima.
- **La striscia «In rete adesso»** ([#219][d130e], **0.6.2**, una sessione di lavoro, caso (a), senza nota: parole decise da Carmine
  in chat al master il 5 ott 2026, su richiesta di `dalberone` dalla prova): non mostra più l'ora del conteggio, né la striscia né il
  blocco `networkStats` (`updatedAt: null` resta «non ho potuto chiedere»); «controllori» e «piloti» senza «qui» per la divisione,
  «controllori in rete» e «piloti in rete» per tutta la rete; il titolo resta.
- **A13d, le rimanenze del training** ([#220][d130f], di `dalberone`, senza nota): il percorso del trainee non porta più lo storico
  (lo legge solo la pagina dello staff); un test in più sul capo FIR. **Carmine** ([risposta][d130g]): **l'Online Day fra i tipi che
  avvisano un trainer è una configurazione della divisione**; il predefinito di `conflictKinds` resta `["event"]`, come dicevano la
  nota di E1 e `10-…`.
- **Le regole di «Pubblica»** (`2026-10-06-le-regole-di-pubblica`, [#221][d130h], **E3b**, la vita dell'evento: il verbo «pubblica»,
  la voce nel calendario e la riga nella ricerca mentre l'evento si vede, gli usi dei file, il job `events-release` come quello dei
  tour; nessuna migrazione). **Carmine** ([risposte][d130i]) ha confermato tre regole che la sessione aveva scritto come letture del
  design: un evento pubblicato si salva solo se resterebbe pubblicabile, e l'ultimo scalo di un evento pubblicato con slot non si
  elimina; un evento con slot, anche solo privati, esce solo con la data di apertura delle prenotazioni; il tipo nella ricerca è
  `events`. I file di una bozza restano finché è una bozza (design M4 §2.2, §8.1; §16 punto 6).
- **Le etichette dei tipi nella ricerca** (`2026-10-06-le-etichette-dei-tipi-nella-ricerca`, [#222][d130j], **0.6.4**, una sessione
  di lavoro, caso (b), dal rilievo del revisore sulla #221): il cartellino di un risultato mostrava la chiave nuda per i tour e per
  gli eventi. **Carmine** (in chat alla sessione, quindi senza link): **«nel modulo»** — il cartellino chiede
  `<modulo>:search.kinds.<tipo>` al modulo che ha proiettato la riga, e il file di lingua del nucleo non nomina nessun modulo;
  `manifest.test.ts` cade se la parola manca (§16 punto 8, `CONTRIBUTING.md`).
- **L'anteprima vuota dell'editor** (`2026-10-06-l-anteprima-vuota-dell-editor`, [#225][d130k], **0.6.5**, una sessione di lavoro,
  caso (a)): `e2e/full/dashboard.spec.ts` cadeva in CI su PR che non lo toccavano (#221, #222) perché l'anteprima dell'editor poteva
  restare vuota: quando i caratteri finivano di caricarsi subito dopo il primo disegno, Chromium lasciava senza scatola le sezioni
  del `@container` di `ContentRenderer` che conteneva anche l'invito «aggiungi una sezione». L'invito esce dal contenitore; misurato,
  8 caricamenti vuoti su 8 prima e nessuno su 86 dopo; ⚠️ **il perché dentro il browser non è spiegato**, e la nota lo dice. Due
  trappole in `CONTRIBUTING.md`: niente che non sia una sezione dentro quel contenitore; la pulizia di uno spec con `afterwards(…)` del banco, mai in un `finally` (la #227, aperta, converte gli altri spec).
- **Il pubblico degli eventi e le rotte** (`2026-10-06-il-pubblico-degli-eventi`, [#223][d130l], **E4**: `/events`,
  `/events/{slug}`, il blocco `events.eventList`, `evt_routes` del FOD con la migrazione additiva `AddEventRoutes`; il FOD scrive le
  rotte da fuori, senza `Events.Edit`). **Carmine** ([risposte][d130m]): **sì alle cinque letture** — lo staff degli eventi legge la
  pagina in ogni stato, con il motivo, e gli altri solo mentre si vede (404 altrimenti); l'annullato resta nelle schede fino alla
  fine; il filtro per scalo lascia fuori un evento di tutta la divisione; le rotte (note tradotte, più rotte fra gli stessi
  aeroporti, mai da un aeroporto a sé stesso, nell'ordine in cui sono scritte); eliminare un evento porta via le rotte —, e **sì alla
  seconda lettura scritta a mano**, `GET /api/events/public/{slug}` (design M4 §1.4, §2.3, §7.1, §7.2; §16 punto 6).
- **I tipi che un evento sceglie** (`2026-10-06-i-tipi-che-un-evento-sceglie`, #223): il form offriva ogni tipo del calendario, anche
  «Esame» e «Scadenza». **Carmine** ([risposte][d130m]): il form offre i tipi con una riga in `kindPresets`, e tutti finché non ce
  n'è nessuna; il server rifiuta gli altri quando il tipo si sceglie (design M4 §1.12).
- **Chi è online sugli scali di un evento** (`2026-10-06-chi-e-online-sugli-scali-di-un-evento`, #223): il design lo vuole sulla
  pagina di un evento il giorno dell'evento, ma il blocco `networkStats` conta solo la divisione. **Carmine** ([risposte][d130m]):
  **una fase del nucleo a sé, E4b**, non urgente; la striscia la monta la prima fase del modulo dopo di lei. Aperta come
  [#226][d130n]; §9.1 e §9.3 si toccano quando è unita. **I conteggi e le colonne di E4** (`2026-10-06-i-conteggi-e-le-colonne-di-e4`,
  #223): nessuna decisione nuova; i due conteggi dei blocchi valgono 43 e 18, e `ErasureTests` ha sette righe `evt_`.
- **A che punto è M4** (6 ott 2026): **14 fasi su 29**, più E4b; il prossimo passo del modulo è E5 (§13 riga M4).
- **Le versioni**: `main` dalla 0.6.0 alla **0.6.5** in quattro PATCH. La prossima consegna porta pagine nuove e una migrazione
  additiva del modulo degli eventi: per §11.3 punto 1 è una MINOR, la **0.7.0**, e la alza il master prima del tag.
- **Toccati:** intestazione (Versione, Stato), §2.5 (riga di Passenger), §11.3 punti 2 e 5, §13 riga M4, §16 punti 6 e 8;
  `09-design-m4.md` §1.4, §1.12, §2.2, §2.3, §7.1, §7.2, §8.1; `CONTRIBUTING.md` (tre trappole); `HANDOFF.md`.

[d130a]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/218
[d130b]: https://github.com/SkyMistery/Ivao-Italy-Hub/issues/203
[d130c]: https://github.com/SkyMistery/Ivao-Italy-Hub/issues/203#issuecomment-5996021026
[d130d]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/218#issuecomment-6012204871
[d130e]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/219
[d130f]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/220
[d130g]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/220#issuecomment-6012244202
[d130h]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/221
[d130i]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/221#issuecomment-6012333670
[d130j]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/222
[d130k]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/225
[d130l]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/223
[d130m]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/223#issuecomment-6017107039
[d130n]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/226

**Changelog 1.29** (2 ott 2026, dopo il merge di #215 e #216 e la consegna della 0.6.0): **la 0.6.0 sulla prova**. Nessuna nota
nuova.

- **La versione**: `main` è alla **0.6.0** (#216, MINOR per la regola accanto a `<Version>`: pagine nuove e tre migrazioni additive).
- **La consegna** (§15 punto 2e): **gira la `0.6.0`** dal 2 ott 2026 verso le 13:50 UTC (tag `v0.6.0` su `4aa7e29`, zip
  `delivery-only-128-files-0.6.0.zip`, sha256 `0c0585ebf86e7824ba68fb0e75c79a71f46505679a4ba8c3ea8b666a4a46ef10`, con il
  `config/division.json` del tag). Il primo avvio ha fatto l'inizializzazione completa: le due migrazioni del nucleo
  (`AddAwardSignalNotifiedAt`, `AddIvaoFras`) e l'`Initial` degli eventi, **21 grant di posizione** (gli undici dell'ED, i nove di chi
  collabora — AOD, FOD, MD — e `Awards.Assign` all'MD), i quattro tipi degli eventi nel calendario. I due grant al team di un FIR su
  `EventAtc.*` **non sono applicati**, come vuole il seme: nessuna riga del modulo dice ancora il suo FIR; si applicano da soli all'avvio
  dopo che E11a avrà portato le postazioni. `ref_ivao_fras` si riempie con il primo giro notturno dei dati di riferimento.
- **Toccati:** intestazione (Versione), §15 punto 2e, `HANDOFF.md`.

**Changelog 1.28** (2 ott 2026, dopo il merge di #208, #206, #211, #205, #209, #207, #210, #213, #204, #212 e #214): **le fasi del
nucleo di M4 e il primo evento nello staff**. Dodici note nuove, tutte di `dalberone` tranne una di una sessione di Carmine; dieci
fasi di M4 (sei del nucleo in M4b, E15a, E2, E2b, E3a) e il passaggio dei tour sulla distanza del nucleo. Nessuna migrazione del
modulo degli eventi oltre all'`Initial` di E2; due del nucleo (`AddAwardSignalNotifiedAt`, `AddIvaoFras`). `main` è alla **0.5.1**;
sulla prova gira la **0.5.0**.

- **Le sessioni condivise per VID** (`2026-09-30-le-sessioni-condivise-per-vid`, [#208][d128a], E10b, scelta tecnica): l'archivio
  delle sessioni ATC (`IAtcActivitySource`) dà il VID di chi teneva ogni posizione online e le connessioni di un controllore in un
  intervallo, per l'esperienza del roster e la presenza nei turni; senza archivio, «non disponibile». In più una correzione: con
  `atcData: vipi` e la stringa di connessione non ancora nei segreti l'hub non partiva, ora risponde «non disponibile» (§9.7).
- **La distanza fra due aeroporti nel nucleo** (`2026-09-30-la-distanza-fra-due-aeroporti-nel-nucleo`, [#206][d128b], E10e):
  `GreatCircle` e `GeoPoint` in `Core/Airspace/` (non accanto a `AirportDirectory.cs`, uno scostamento dalla lettera di
  `10-…`), con i numeri dei tour, per le voci del PIREP di supporto e la regola `MinLegDistance`. **Carmine** ([risposte][d128c]):
  i tour passano al calcolo del nucleo in una sua sessione, e **una riga nuova nella tabella di `CLAUDE.md` §2** («la distanza fra due
  aeroporti è `GreatCircle` del nucleo con le coordinate di `IAirportDirectory`, mai una copia»), aggiunta qui. **I tour sulla
  distanza del nucleo** (`2026-09-30-i-tour-sulla-distanza-del-nucleo`, [#211][d128d], la sessione di Carmine): tolta la copia del
  modulo (resta `EstimatedTime`, in un file suo), tolti il test gemello e i due fatti sulla distanza di `LegTests`, che ripetevano
  quelli del nucleo (la raccomandazione della nota di E10e, presa dalla sessione); nessuna migrazione (§9.1 riga «Confini dei FIR»;
  `05-design-m2.md` §0.5, `06-…` T7a, `10-…` E10e).
- **Il riepilogo a chi assegna gli award** (`2026-09-30-la-mail-a-chi-assegna-gli-award`, [#205][d128e], E10d). **Carmine**
  ([risposte][d128f]): (B) **un riepilogo al giorno**, solo se sono entrati segnali nuovi, senza VID, **all'ora che la divisione
  sceglie** — `division.json → awardDigestTime`, 07:00 nel suo fuso se manca —; un job del nucleo (`AwardQueueMailJob`) legge la coda,
  il tipo `award.toAssign` si spegne dal profilo, e `cms_award_signals.notified_at` (migrazione additiva) fa sì che nessun segnale si
  racconti due volte; vale per i segnali di ogni modulo (§4.1, §9.1 riga Award). E (a) `Awards.Assign` concedibile con un grant, **in
  una PR del nucleo a sé**: la #213, qui sotto.
- **I grant di chi collabora sugli eventi** (`2026-09-30-i-grant-di-chi-collabora-sugli-eventi`, [#209][d128g], E2, lo scheletro del
  modulo): il test del maintainer che dice «un grant a una posizione dà il dipartimento» andava rosso con i nove grant di AOD, FOD e MD.
  **Carmine** ([risposta][d128h]) ha preso la (b): un grant a una posizione su un dipartimento che non è il suo dà **il permesso, non
  il dipartimento**, in una fase del nucleo a sé, **E2b**, prima di E3a; i nove grant arrivano dopo. **Le colonne degli eventi in
  `ErasureTests`** (`2026-09-30-le-colonne-degli-eventi-in-erasuretests`, #209): nessuna decisione nuova, le cinque righe `evt_`
  scritte da E2.
- **Il permesso, non il dipartimento** (`2026-10-01-il-permesso-non-il-dipartimento`, [#212][d128i], E2b): `EffectivePermission`
  porta `FromOutside`; il permesso vale nell'unico handler e nel guardiano come ogni altro, la lista generata tiene le righe dei
  dipartimenti su cui chi legge lo tiene da fuori (tenuto su tutti: le righe di tutti, mai quelle di nessuno, dopo un rilievo del
  revisore), e chi lo tiene non entra nel dipartimento per ciò che vede; nel cookie un `!` in testa allo scope, che un lettore vecchio
  legge chiuso. Vale anche per il team di un FIR con `firStaffScope: all` (§4.1, §6.3, §16 punti 2 e 6). ⚠️ Un cookie scritto prima
  tiene il suo claim `dept` fino al login seguente; in IT nessun grant di quel tipo esisteva.
- **Chi assegna gli award, con un grant** (`2026-10-01-chi-assegna-gli-award-con-un-grant`, [#213][d128j], E10f): un permesso globale
  può dirsi concedibile (`GrantableAlthoughGlobal`), **solo `Awards.Assign`** — il catalogo non nasce se lo dice un altro, dopo un
  rilievo del revisore —, e solo intero (senza dipartimento, senza scope, non al team di un FIR); dà il permesso e non il dipartimento,
  e porta la `View` su ogni dipartimento. Il caso `Awards.Assign` di `EffectivePermissionsTests.AGrantCanNeverConferAGlobalPermission`
  è tolto, come Carmine aveva chiesto. **Carmine** ([risposte][d128k]) ha confermato le tre scelte della sessione: all'**MD
  coordinatore e assistente** con un `positionGrant`; **un rifiuto intero lo toglie anche a chi lo ha per ruolo**; chi assegna vede
  ogni award (§4.1, §6.3, §9.1 riga Award). Riconciliata con E2b in un campo solo, `FromOutside`, con i due significati.
- **Il rating preferito, il minimo di una postazione e le postazioni per nominativo** (`2026-09-30-il-rating-preferito-e-il-minimo-di-una-postazione`,
  [#204][d128l], E10c). **Carmine** ([risposte][d128m]): il minimo di una postazione è **il suo FRA su IVAO** — sotto, chi fa i turni è
  **avvisato** di togliere l'FRA su IVAO per quel controllore, mai fermato —; preferiti AS3 `DEL`, APC `DEP`, ADC `FSS` accanto a
  TWR/GND ADC, APP APC, CTR ACC, nessuno su `ATIS`. **Dopo la revisione** ([seconda risposta][d128n]) i preferiti, che IVAO non scrive
  da nessuna parte, **stanno in `division.json → preferredAtcRatings`**, controllati all'avvio, e non nel vocabolario dei rating; gli
  FRA in `ref_ivao_fras` (migrazione additiva), da `/v2/fras` ogni notte; una risposta vuota svuota la tabella, nessuna risposta la
  lascia (§4.1, §4.2, §7, §9.1, §9.7, §10).
- **Le prenotazioni ATC della rete** (`2026-09-30-le-prenotazioni-atc-della-rete`, [#207][d128o], E15a): `IAtcBookingSource` in
  `Core/Ivao/`, una finestra, il VID e non il nome; misurato che basta il token dell'applicazione senza scope. **Carmine**
  ([risposta][d128p]): **nessuna cache** e **al più sette giorni** per richiesta (§4.2, §10).
- **Il tracker senza VID** (`2026-09-30-il-tracker-senza-vid`, [#210][d128q], E10a): `IvaoSessionQuery` con il VID facoltativo, il tipo
  di connessione e un `Limit` dichiarato da chi chiama, **al più 1000** (dopo un rilievo del revisore); le pagine da 100; la pagina con
  l'ultima riga di una domanda per aeroporto costa a IVAO ~10,5 s, quindi una domanda alla volta; le fixture su un giorno inventato,
  senza rating, server e software (dopo un rilievo del revisore). **Carmine** ([risposta][d128r]): **un tentativo del client IVAO
  aspetta 20 s** e l'interruttore campiona su 40, per tutto l'hub; per i tour un IVAO che non risponde è «tracker non disponibile» (§10).
- **La lettura dei preset dei tipi** (`2026-10-01-la-lettura-dei-preset-dei-tipi`, [#214][d128s], E3a, l'evento nello staff: lista e
  form generati, scali e capacità, annullare con una nota tradotta, eliminare; i nove grant di chi collabora): `GET
  /api/events/kind-presets` è una lettura scritta a mano accanto al CRUD, che il design §7.2 non prevede («gli endpoint a mano sono
  verbi»). **Carmine** ([risposta][d128t]) la accetta: l'endpoint delle impostazioni del nucleo apre solo a chi le gestisce, e chi
  scrive eventi deve vedere che cosa preimposta ogni tipo (§16 punto 6, design M4 §7.2).
- **A che punto è M4** (2 ott 2026): **12 fasi su 29** nel repository — E0, E1, E2, E2b, E3a e tutte le fasi del nucleo di M4b
  (E10a–E10f, E15a) —; restano 17 fasi del modulo, **in fila** perché migrano `EventsDbContext`: M4a E3b, E4, E5, E6a, E6b, E7, E8b
  (poi E9, di Carmine, fuori dal repository); M4b E11a–E15b; M4c E16–E17 (§13 riga M4).
- **Le versioni**: nessun numero nuovo in `main` (le PR di `dalberone` non alzano la versione). La prossima consegna porta funzioni
  nuove e due migrazioni additive del nucleo, più l'`Initial` del modulo degli eventi: per §11.3 punto 1 è una MINOR, la **0.6.0**, e la
  alza il master prima del tag.
- **Toccati:** intestazione (Versione, Stato), §4.1 (`firStaffScope`, `positionGrants`, `awardDigestTime`, `preferredAtcRatings`),
  §4.2, §6.3 (grant manuali, salvagente), §7 (`ivao_fras`), §9.1 (righe «Dati di riferimento IVAO», «Confini dei FIR», «Award»), §9.7
  («Dati di vIPI», riga ATC↔Events), §10 (righe delle prenotazioni ATC, degli eventi, del PIREP dei tour, degli FRA; il paragrafo del
  client), §13 riga M4, §16 punti 2 e 6; `CLAUDE.md` §2 (la distanza; i grant da fuori nella riga dei permessi su una riga sola);
  `05-design-m2.md` §0.5; `06-piano-implementazione-m2.md` T7a; `09-design-m4.md` §1.9, §1.13, §7.2; `10-piano-implementazione-m4.md`
  E10e; `HANDOFF.md`. Il design M0 §3.7 («mai un permesso globale» in un grant), che la nota di E10f lascia al master, resta com'è:
  vale il §6.3 di qui.

[d128a]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/208
[d128b]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/206
[d128c]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/206#issuecomment-5916695685
[d128d]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/211
[d128e]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/205
[d128f]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/205#issuecomment-5916282643
[d128g]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/209
[d128h]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/209#issuecomment-5917066144
[d128i]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/212
[d128j]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/213
[d128k]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/213#issuecomment-5926811970
[d128l]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/204
[d128m]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/204#issuecomment-5916282164
[d128n]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/204#issuecomment-5926811688
[d128o]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/207
[d128p]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/207#issuecomment-5916738183
[d128q]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/210
[d128r]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/210#issuecomment-5917033792
[d128s]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/214
[d128t]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/214#issuecomment-5934118725

**Changelog 1.27** (30 set 2026, dopo il merge di #196, #198, #199, #197, #200 e #201): **le correzioni del banco del training, E1
degli eventi e la pagina che si ricarica dopo una consegna**. Quattro note nuove; due fasi del training senza nota. `main` è alla
**0.5.1**; sulla prova gira la **0.5.0**.

- **Lo storico di un training** (`2026-09-30-lo-storico-di-un-training`, [#197][d127a], A13b di `dalberone`, caso (c)): la domanda
  che `dalberone` ha portato dal banco («i cambi di training vanno lasciati in log»). **Carmine ha preso la (a)** ([commento][d127b]):
  nella pagina dello staff di un training (`/staff/training/{id}`) una sezione «Storico», **letta dal registro di audit del nucleo**
  (`hub_audit_log`, che `Training` scrive già da A4 perché è `[Audited]`) — richiesta, accettata o rifiutata, assegnata, trainer
  cambiato da X a Y, date proposte, scelte, fissate a mano o spostate, rischedulata, no-show, report, chiusa, annullata —, ognuna con
  chi e quando. Nessuna tabella, nessuna migrazione, nessun file del nucleo, e c'è anche per i training di prima. La legge chi legge
  la pagina, con la stessa regola; **il trainee no**, anche dalla pagina dello staff (`ReservedFields`, §16 punto 2); una persona
  cancellata come la lascia `AuditRedaction`. Scartate la tabella degli eventi del modulo (b), il lettore nel nucleo adesso (c) e il
  solo link alla schermata dell'audit (d). **Con la condizione del revisore, accettata insieme alla risposta**: il training è il primo
  modulo che legge la forma delle righe d'audit del nucleo, quindi (1) la lettura sta **in un posto solo**,
  `Staff/TrainingHistory.cs`; (2) **un test d'integrazione cade se la forma cambia** (`TrainingStaffTests.History.cs`, provato
  cambiando il serializzatore dell'interceptor); (3) **al secondo modulo che vuole uno storico la lettura passa nel nucleo** — la (c),
  una fase del nucleo con la sua nota —, invece di essere copiata (§9.2 riga Training, §9.7).
- **La pagina aperta durante una consegna si ricarica da sola** (`2026-09-30-la-pagina-dopo-una-consegna`, [#198][d127c], **0.5.1**,
  una sessione di lavoro, caso (b), correzione del front end del nucleo): vista sulla prova dopo la consegna della 0.5.0 — una scheda
  aperta prima disegnava il menu nuovo del bootstrap con il bundle vecchio (le chiavi nude, «This page does not exist»). La radice del
  router ricorda il **timbro** (versione + commit) del primo bootstrap della pagina e, quando un bootstrap successivo ne porta un altro,
  **ricarica la pagina alla navigazione seguente**, una volta per timbro (un segno in `sessionStorage`; senza `sessionStorage` non
  ricarica); il bootstrap più vecchio di un minuto si richiede dietro le quinte a ogni navigazione; un pezzo del bundle tolto dal
  server (`vite:preloadError`) ricarica una volta. Scartati l'avviso «ricarica», un timbro scritto nel bundle, la ricarica immediata e
  l'attesa del bootstrap a ogni navigazione (§11.3 punto 1, §16 punto 7).
- **La coda senza bozze, e il giro del master che parte da solo** (`2026-09-30-la-coda-senza-bozze`, [#199][d127d], caso (c) del modo
  di lavorare): **decisa da Carmine in chat** («tutte e due», quindi senza link, come `2026-09-25-le-fasi-in-coda`). (1) La sessione
  master controlla le PR a intervalli, pubblica i rilievi, chiede il passo della coda e **avvisa Carmine solo per una sua decisione o
  una PR pronta da unire**; il merge resta suo, una PR alla volta, per numero. (2) Una fase in coda si apre **pronta**, non in bozza,
  con `(after #N)` nel titolo e `Queued after #N.` in testa al corpo; unita la #N, **il passo della coda lo fa il master** (la PR
  mostra solo la sua fase, nessun conflitto con `git merge-tree`, CI verde) e chiede di fondere `main` solo per un conflitto o se `main`
  ha cambiato qualcosa che la fase usa. Nessuna sezione del piano: stanno in `CLAUDE.md` §0 regola 4 e in `CONTRIBUTING.md` («Phases in
  a queue»), cambiati nella stessa PR.
- **I tipi degli eventi nel calendario, e l'ED sul banco** (`2026-09-30-i-tipi-degli-eventi-e-l-ed-sul-banco`, [#200][d127e], **E1 di
  M4**, di `dalberone`, caso (b), PR del nucleo): `rfe`, `rfo`, `mse` e **`online-day`** nel seme dei tipi
  (`seed/calendar-kinds/kinds.json`), blu come `event` e subito dopo (`sort` 11–14), con le etichette «RFE», «RFO», «MSE», «Online
  Day»; nessun codice del seeder, quindi arrivano anche a un database già avviato. ⚠️ **La chiave dell'Online Day è `online-day`, non
  `onlineDay`**: la chiave di un tipo è uno slug (`CalendarKindWriteDtoValidator`, `^[a-z0-9]+(?:-[a-z0-9]+)*$`) e il validatore la
  rilegge a ogni salvataggio, quindi una riga `onlineDay` il back office non la salverebbe più senza rinominarla. **Confermata da
  Carmine** ([commento][d127f]); **la chiave della traduzione resta `seed.calendarKinds.onlineDay`** (le chiavi i18n sono in camelCase).
  Un test di unità nuovo (`CalendarKindSeedFileTests`) passa ogni tipo del seme dal validatore del back office. **Il quinto personaggio
  del banco e2e**: `?as=events`, VID **999005**, «Bench Events», `IT-EC`, senza casella di Mailpit; riceve i permessi degli eventi dal
  seme dei `positionGrants` di E2 (§9.5, §13 riga M4). Corretta la grafia qui (§9.5 e la voce 1.24 del changelog, barrata), in
  `HANDOFF.md` e nelle righe di E1 di `10-piano-implementazione-m4.md` (segnate «piano 1.27»); **`onlineDay` resta**, come si è deciso
  di lasciarli, nel design `09-design-m4.md` (§1.2, §1.12, §8.1, §13 n.1), nelle note `2026-09-29-i-tipi-di-evento` e
  `2026-09-29-le-impostazioni-degli-eventi` (la riga di `kindPresets`), e nel «Com'è andata» di E1 in `10-…` e in `HANDOFF-M4.md`, che
  raccontano lo scostamento: vale `online-day`, da questa nota.
- **A13a, le correzioni della prova sul banco** ([#196][d127g], di `dalberone`, senza nota: casi (a)): la conferma di una data dice
  che una data fissata si cambia d'accordo con il trainer; il rifiuto per un training già aperto dice solo quello; le impostazioni
  dicono «quando una data proposta si sovrappone a un'altra voce del calendario». **Un'impostazione nuova, `theoryExamHint`**, tradotta
  (`Localized<string>` nel JSON delle impostazioni del modulo, nel form generato): le parole con cui la divisione spiega come prenotare
  l'esame teorico, accanto al link di `theoryExamUrl` — sotto la domanda, nell'avviso del rifiuto dell'hub e, nuovo, accanto a un
  rifiuto per il teorico fra i training del trainee e sulla sua pagina. **Confermata da Carmine** ([commento][d127h]): estende la sua
  decisione su `theoryExamUrl` (nota `2026-09-25-il-teorico-lo-dichiara-il-trainee`, design M3 §12 n.12); il modulo non nomina nessun
  sito della rete (§9.2 riga Training). «La data di una richiesta finisce nel calendario» non era un difetto: il calendario ha solo le
  sessioni datate.
- **A13c** ([#201][d127i], di `dalberone`, caso (a)): la frase sopra «Fissa la data a mano» non dice più che si può fissare una data
  nel passato, che il server rifiuta dalla risposta di Carmine sulla #149 (piano 1.25); nessun comportamento cambia.
- **Le versioni e la prova**: **consegnata la `0.5.0`** (tag `v0.5.0` su `6261ffd`) il 30 set 2026 verso le 10:43 UTC (§15 punto 2e):
  porta A7b, A11b e le altre fasi di M3 con le tre migrazioni del training, e il `division.json` del tag ha seminato tre grant di
  posizione. Non porta A13a–A13c, E1 né la 0.5.1. `main` è alla **0.5.1** (#198, PATCH). La prossima consegna porta anche funzioni
  nuove senza migrazioni (A13a–A13b, i tipi di E1): per la regola di §11.3 punto 1 è una MINOR, e il master la alza prima del tag.
- **Toccati:** intestazione (Stato), §9.2 riga Training, §9.5, §9.7, §11.3 punto 1, §13 righe M3 e M4, §15 punto 2e, §16 punto 7, la
  voce 1.24 del changelog (la grafia), `HANDOFF.md`, `10-piano-implementazione-m4.md` (la grafia), `CONTRIBUTING.md` (i personaggi del
  banco). ⚠️ **Il design M3 §4.2** (la sezione «Storico» della pagina dello staff), che la nota di A13b chiede di toccare, **la #197 non
l'ha toccato**: `07-design-m3.md` è di `dalberone`, e glielo chiede il master; fino ad allora vale la nota.

[d127a]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/197
[d127b]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/197#issuecomment-5910098296
[d127c]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/198
[d127d]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/199
[d127e]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/200
[d127f]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/200#issuecomment-5912372176
[d127g]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/196
[d127h]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/196#issuecomment-5910928381
[d127i]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/201

**Changelog 1.26** (30 set 2026, dopo il merge di #193 e #191): **M3 chiusa e il controllo all'avvio rinforzato**. Due note
nuove: una correzione del nucleo e il rapporto di chiusura di M3. `main` è alla **0.4.3**; sulla prova gira ancora la **0.4.1**.

- **Il controllo all'avvio delle alternative si rinforza** (`2026-09-30-il-controllo-all-avvio-rinforzato`, [#193][d126a], **0.4.3**,
  una sessione di lavoro, caso (b), PR del nucleo): non decide niente di nuovo, **la decisione è di Carmine in chat** (28 set 2026,
  la coda del codice della 1.22, voce 4, poi voce 1 della coda della 1.23), annunciata dal revisore sulla #146 ([commento][d126b]).
  Un permesso segnato `OnlyForAssignee` lo chiedono l'unico handler e il guardiano dell'interceptor, e quattro dichiarazioni li
  facevano rispondere diversamente sulla stessa riga senza che niente lo dicesse; ora l'hub **non parte** con: l'`Edit` del permesso
  segnato che non è l'`Edit` dell'area dell'entità (`EditOf` contro `PermissionAreaOf`, la stessa funzione del guardiano);
  `OnlyForAssignee` sull'`Edit` di un'area — **nel costruttore del catalogo**, accanto a «la `View` non è mai segnata», così vale
  anche senza un'entità che lo usi —; un'alternativa segnata su un'entità che non è `IOwnedByDepartment`; un'entità con chi ha
  interesse il cui permesso segnato non è `DeniedToStakeholder`. Le regole 1, 3 e 4 stanno in `VerifyAlternatives` e guardano
  solo le alternative segnate (il PIREP, alternativa non segnata e senza dipartimento suo, resta com'è). Nessuna dichiarazione di
  oggi le viola; nessun codice di modulo toccato. Scartati il test di architettura al posto del controllo (vale anche per un fork che
  non fa girare i test) e la regola 3 su ogni alternativa (§16 punto 2).
- **La coda del codice**: ✅ **la voce 1 è fatta** (0.4.3), dopo A10 e non prima come la 1.22 chiedeva: nessuna dichiarazione di A7 e
  A10 viola le regole nuove. Restano: 2 job che recuperano + POST dell'operazione pianificata di Plesk; 3 la strada A, solo se l'avvio
  scende sotto ~3 s; 4 l'hub che chiama sé stesso: aspetta.
- **M3 è chiusa** (`2026-09-30-m3-review`, [#191][d126c], A12d di `dalberone`, nessuna decisione nuova): il giro completo
  `web/e2e/full/training-the-full-round.spec.ts` — un training ATC dalla richiesta al report per le pagine vere, ogni passo fatto da chi
  lo fa, con la mail di ogni passo una volta sola a chi è per — e la sezione sul training di `docs/FORKING.md`. **La previsione del
  design ha tenuto**: sette tabelle su sette, una del nucleo su una, nove permessi su nove, quattro blocchi su quattro, un componente su
  uno (`RatingBadge`, che §8.3 dice già), otto estensioni del nucleo su otto più tre trovate scrivendo (A3b, A4a, A6c); zero handler,
  zero CRUD scritti a mano, **zero endpoint nuovi del nucleo**. I numeri per famiglia vanno in §16 punto 6, l'eccezione delle note
  riservate contata in §16 punto 2. **A12c resta fuori**: il sorgente di PATS non esiste ([Carmine sulla #187][d126d]); la strada del
  master sulla #189 ([commento][d126e]) — ricavare i codici dai dati in una nota «Proposta» — è una scelta di `dalberone`, non presa al
  30 set 2026 (§13 riga M3, §15 punto 7). **I quattordici punti aperti** del rapporto stanno nella sua sezione «Che cosa resta aperto,
  detto prima di chiudere», e non si ricopiano qui. Chiuso anche il **debito n.6 di `HANDOFF.md` §10** (le posizioni FIR non davano
  permessi): da A11a e A11b.
- **Le versioni**: `main` è alla **0.4.3** (#193, PATCH). **La prossima consegna è la `0.5.0`** (le fasi di M3 con le migrazioni del
  modulo, A7b compresa): la alza il master prima del tag, e la 0.4.3 ci entra senza cambiare niente (§15 punto 2e).
- **Toccati:** intestazione (Stato), §13 riga M3, §15 punti 2e e 7, §16 punti 2 e 6, `HANDOFF.md`. §8.3 dice già `RatingBadge` (A1)
  e non cambia.

[d126a]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/193
[d126b]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/146#issuecomment-5869116757
[d126c]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/191
[d126d]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/187#issuecomment-5891244551
[d126e]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/189#issuecomment-5906334250

**Changelog 1.25** (30 set 2026, dopo il merge di #184, #185, #146, #186, #188, #147, #148, #149, #150, #151, #153, #178, #181, #190,
#182, #187 e #189): **la coda di M3 unita e la fase E0 di M4**. Diciassette note nuove: quattro di M3, dieci di M4 (E0), due correzioni
del nucleo, e quella che affida M4 a `dalberone`. **La coda di M3 è vuota**: restano A12c, condizionata, e A12d. Sulla prova gira la **`0.4.1`** (consegnata il 29 set 2026 alle
22:54 UTC, zip `delivery-only-104-files-0.4.1.zip`, sha256 `06e4c639d796beb076db8602f66a25e7084475435ba95ae2ddc96b33bcd0fbd2`);
`main` è alla **0.4.2**.

- **Il trainer sulla regola delle righe affidate** (`2026-09-27-il-trainer-sulla-regola-delle-righe-affidate`, #146 e #181, `dalberone`;
  decisa da Carmine, [commento][d125a]): A7 (#146) è stata unita com'era, con il grant con scope scritto all'assegnazione e il job
  `training-expiry` che lo toglie, perché A3b non era unita e la coda sopra era costruita sul grant; **A7b** (#181) porta il trainer
  sulla regola delle righe affidate come la risposta 2 sulla #135 chiedeva: `IHasAssignee` sul training, `Training.Conduct`
  `OnlyForAssignee` per posizione, nessun grant, `training-expiry` chiude soltanto. ⚠️ I grant scritti da A7 (motivo `training: trainer`)
  restano inerti in un'installazione che ha girato A7, e si tolgono dopo la consegna di A7b (`HANDOFF-M3.md`, A7b) (§9.2 riga Training,
  §13 riga M3, il punto «Nel training» della 1.19).
- **I due conteggi dei blocchi** (`2026-09-27-i-conteggi-dei-blocchi-del-training`, #153, A10b): la decisione presa in A0 applicata, i
  quattro blocchi Data del training alzano `uiKit.test.ts` a **42** e `DataBlockEndToEndTests` a **17**. Nessuna sezione del piano cambia.
- **La persona cancellata nel nucleo** (`2026-09-29-la-persona-cancellata-nel-nucleo`, #187, A12a di `dalberone`, PR del nucleo senza
  migrazione; decisa da Carmine in chat e pubblicata su sua istruzione, [commento][d125e]: **sì alla forma** e **la (c)**):
  `personName`, `isErased`, `NamedPerson` in `web/src/shared/ui/people.ts`, la parola **`people.deleted`** — ⚠️ non `people.erased`
  come diceva la risposta: il catalogo del server rifiuta una chiave del nucleo che un modulo dichiara già (`flightops:people.erased`) —,
  la colonna `col.person` della lista generata; `ErasureTests` legge i contesti di **ogni modulo abilitato**. Per M4 **E8a è tolta**: il test
  vede da solo il contesto degli eventi, e da E2 ogni fase che crea una colonna di persona scrive la sua riga (§13 riga M4). La riga
  «Erasing a person's data» di `CLAUDE.md` §2, `05-design-m2.md` §10.0, `09-design-m4.md` §1.13, §11.1, §13 e `10-…` (E8a tolta, la
  regola delle colonne da E2) sono aggiornati in questa stessa PR, secondo la nota (§16 punto 16, §13 riga M4).
- **Il training affidato a chi si cancella** (`2026-09-29-il-training-affidato-a-chi-si-cancella`, #189, A12b; decisa da Carmine in chat
  e pubblicata su sua istruzione, [commento][d125f], **la (a)**): un training aperto di un altro membro affidato a un trainer che si
  cancella resta alla persona cancellata e torna fra quelli **da assegnare**; un esame resta com'è. Con `TrainingPersonalData` e
  «persona cancellata» in ogni pagina e lista del modulo. La nota non chiede sezioni del piano: la riga Training di §9.2 ne dice una riga.
- **Le altre fasi di M3, senza nota**: A8a e A8b (#147, #148, le date di un training); A9a (#149, dopo la sessione sul server; Carmine,
  [commento][d125b]: una data su una sessione già cominciata si rifiuta, e sì agli scostamenti 1, 2 e 7); A9b (#150, le pagine; Carmine,
  [commento][d125c]: la scheda disegnata nel modulo è accettata, nessuna fase del nucleo allarga `SchemaForm`); A10a (#151, il percorso
  del trainee e i ban); A10b (#153, i quattro blocchi Data e le pagine pubbliche); A10c (#178, gli esami; Carmine, [commento][d125d]:
  **ogni rating da 5 a 8**, l'8 compreso); A11b (#182, i capi FIR nel modulo: le voci `firTeam` in `division.json` e **IT a
  `firStaffScope: own`**, come la 1.24 aspettava). **A12c** (l'archivio di PATS) resta condizionata: il sorgente di PATS non esiste,
  c'è solo il database, e i codici oggi non si conoscono (Carmine sulla #187, [commento][d125e]); si fa solo se `dalberone` li ricava.
  **A12d** chiude M3.
- **La fase E0 di M4** (#184, una sessione di lavoro): `10-piano-implementazione-m4.md` con le fasi, `HANDOFF-M4.md`, e **dieci note**
  sulle decisioni di §17 del design, tutte decise da Carmine sulla #180 ([§17.1 e §17.2][d124g], [§17.3][d124h]):
  `chi-lavora-sugli-eventi`, `dopo-l-evento-e-gli-award`, `gli-eventi-in-presenza`, `gli-slot-e-le-prenotazioni`,
  `i-dati-dei-membri-negli-eventi`, `i-tipi-di-evento`, `i-tre-blocchi-e-che-cosa-resta-fuori-da-m4`, `il-roster-atc`,
  `la-vita-di-un-evento`, `le-impostazioni-degli-eventi` (tutte `2026-09-29-…`). Cinque non chiedono altro (`chi-lavora…`,
  `dopo-l-evento…`, `gli-slot…`, `il-roster…`: il piano 1.24 le porta già, verificato in §7, §9.1, §9.2, §9.7, §10, §13; `le-impostazioni…`
  sta nel design); le altre cinque dicono che cosa manca:
  - **§13 riga M4**: le fasi sono quelle di `10-…`, che divide E3, E6, E10, E11, E13, E14 e E15 in PR più piccole e aggiunge tre fasi del
    nucleo (E8a, poi tolta dopo A12a; E10c allargata alle postazioni; E10e); **E0 scrive le note di §17, non quelle delle estensioni del nucleo**, che porta ognuna la sua
    fase del nucleo;
  - **la cancellazione nasce con M4a** (E8b, non in E15): proposta di E0, **decisa da Carmine in chat** sulla #184 («sì, come
    raccomandi tu»), perché M4a va in produzione da solo e le prenotazioni sono dati di una persona dal primo giorno;
  - **§9.7 «Privacy dei membri»**: quanto tiene il modulo (le prenotazioni e i PIREP dei piloti 24 mesi, le iscrizioni in presenza e i
    posti delle attività 3 mesi, i turni ATC per sempre), con il job `events-retention`;
  - **§9.5**: l'uscita programmata ha ora due moduli con la stessa forma (i tour con `TourReleaseJob`, gli eventi con `events-release`) e
    **al terzo passa nel nucleo**, con una nota sua: la regola stava solo nel changelog 1.24. Il seme dei tipi di E1 resta senza nota, ma
    **E1 ha una nota breve** per il personaggio dell'ED sul banco e2e.
- **M4 al collaboratore** (`2026-09-30-m4-al-collaboratore`, in questa PR; decisa da Carmine **in chat** al master il 30 set 2026,
  quindi senza link): **`dalberone` scrive tutta M4**, il modulo e le fasi del nucleo (E1, E10a–E10e, E15a), ognuna del nucleo una PR a
  sé con la sua nota nuova; il master rivede ogni PR per intero e unisce sul via di Carmine. Perché: le sue sessioni lavorano a uno sforzo
  più alto, e la conoscenza che gli manca il master la consegna per iscritto. Scartata l'alternativa del nucleo alle sessioni di lavoro di
  Carmine e del modulo a `dalberone`. In questa stessa PR: `core-guard.sh` riconosce come suoi i file degli eventi (`OWN`, non
  `SampleEvents.cs`, che resta nucleo), `CLAUDE.md` §0 e §9, `CONTRIBUTING.md` (i VID `761001–761099` e gli slug `evt-test-` degli
  eventi, la trappola dei test dei contatti), il template della PR e la sezione «Per chi prende M4» di `HANDOFF-M4.md` (intestazione,
  §13 riga M4).
- **Il marcatore che non si scrive non ferma l'avvio** (`2026-09-29-il-marcatore-che-non-si-scrive`, #185, **0.3.1**, una sessione di
  lavoro; decisa da Carmine **in chat**, «riprovare e avvisare, va bene così», quindi senza link): un deadlock nella scrittura del
  marcatore d'inizializzazione, visto da `dalberone` in `InitialisationMarkerTests` sulla #146, faceva fallire l'avvio. Ora chiave
  duplicata e deadlock si riprovano fino a cinque volte, ogni altro errore è un avviso e il passo `marker not written`; scartati
  l'upsert in SQL a mano e `EnableRetryOnFailure` (§11.3 punti 2 e 5).
- **L'accesso dalla pagina d'errore torna alla home** (`2026-09-30-l-accesso-dalla-pagina-d-errore`, #190, **0.4.2**, una sessione di
  lavoro; correzione di un difetto visto sulla prova, nessuna domanda): `SafeReturnUrl` riporta a `/` un ritorno verso `/login-error` o
  `/forbidden`; la correzione sta nel server, il punto unico che decide dove si torna (§6.1 punto 1).
- **Le versioni e la prova**: la **0.4.0** (#186) perché A6b aveva portato pagine nuove dopo la 0.3.0 (MINOR); la **0.4.1** (#188) i link
  legali del piè di pagina, che puntano all'indice della wiki di IVAO dove ora stanno le pagine. Il tag `v0.4.0` (`2f5822d`) è stato
  costruito e **non consegnato**; **`v0.4.1`** (`3b7f02f`) è sulla prova dal 29 set 2026, 22:54 UTC, e porta anche la 0.3.0. ⚠️ **La 0.4.1
  ha A7 senza A7b**: sulla prova non si assegnano training fino alla consegna dopo. **La prossima è la `0.5.0`** (A7b, A11b e le altre
  fasi di M3 sono funzionalità nuove, con migrazioni): la alza il master prima del tag (§15 punto 2e).
- **Toccati:** §6.1 punto 1, §9.2 riga Training, §9.5, §9.7 «Privacy dei membri», §11.3 punti 2 e 5, §13 righe M3 e M4, §15 punto 2e,
  §16 punto 16, la nota in coda al punto «Nel training» della 1.19, `HANDOFF.md`. **Nella stessa PR, con il sì di Carmine in chat**: la riga
  «Erasing a person's data» di `CLAUDE.md` §2 (una pagina nomina una persona cancellata con `personName`, una lista con `col.person`,
  mai con una copia sua), `05-design-m2.md` §10.0 (la copia dei tour resta finché una sessione non la sostituisce), `09-design-m4.md`
  §1.13, §11.1, §13, `10-…` (E8a tolta, «Chi scrive») e `HANDOFF-M4.md`; e per la nota `m4-al-collaboratore` `CLAUDE.md` §0 e §9,
  `CONTRIBUTING.md`, il template della PR e `core-guard.sh`.

[d125a]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/146#issuecomment-5855560982
[d125b]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/149#issuecomment-5891427158
[d125c]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/150#issuecomment-5891427556
[d125d]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/178#issuecomment-5891427992
[d125e]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/187#issuecomment-5891244551
[d125f]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/189#issuecomment-5900464516

**Changelog 1.24** (29 set 2026, dopo il merge di #145, #177, #179, #159, #180 e #144): **i capi FIR sul loro FIR e il design
di M4**. Tre note del nucleo, tutte caso (b) e decise da Carmine, il design del modulo Events e due PR senza nota. Il tag
**`v0.3.0`** è su `efe057a` (A11a e la tastiera), creato in locale e **non ancora consegnato**: sulla prova gira la 0.2.7.

- **Il suggerimento chiuso tiene la scelta** (`2026-09-26-il-suggerimento-chiuso-tiene-la-scelta`, #145, A6c di `dalberone`, PR del
  nucleo fuori dalla coda; decisa da Carmine come raccomandato, [commento][d124a]): chi scriveva per cercare e poi cliccava
  un'opzione trovava la casella **vuota**, in ogni campo chiuso dell'hub (il fuoco passava alla lista, la regola del campo chiuso
  rimetteva il valore di prima, la lista tornava intera sotto il puntatore). **La casella e la sua lista sono un campo solo**: la
  regola vale quando il fuoco esce da tutte e due, non quando passa dalla casella alla lista; una scelta diventa «quello che
  c'era». **Scartato** tenere il fuoco nella casella annullando la pressione: Chromium non trascina più la barra di scorrimento
  della lista. Tutto in `Suggest`, nessuna schermata; la spec `web/e2e/closed-suggestion.spec.ts` (§16 punto 6).
- **Il campo suggerito si sceglie dalla tastiera** (`2026-09-28-il-suggerimento-dalla-tastiera`, #177, una sessione di lavoro;
  decisa da Carmine come raccomandato, [commento][d124b]): la casella sta fuori dal root di `cmdk`, che non sentiva i suoi tasti, e
  Invio inviava il form a metà della ricerca. Ora la casella **passa frecce e Invio a `cmdk`**: Invio con un'opzione illuminata la
  sceglie e **non** invia il form; all'arrivo non è illuminato niente, in un campo chiuso che si cerca la prima opzione mostrata; a
  lista chiusa Invio invia il form, tranne per una ricerca non finita di un campo chiuso. La casella è un `combobox` con
  `aria-activedescendant`. **Carmine ha scelto di unirla prima di #144**: del suo smoke cadeva un caso solo («Enter in the position
  asks the question, as the button does»), che `dalberone` ha adattato con **un Invio in più** dopo il `fill`, come il master gli
  ha chiesto ([commento][d124c]) (§16 punto 6).
- **I capi FIR sul loro FIR** (`2026-09-27-i-capi-fir-sul-loro-fir`, #159, A11a di `dalberone`, PR del nucleo con la migrazione
  **`AddGrantFirTeam`**, **0.3.0**; decisa da Carmine, [commento][d124d]: **sì alla forma di §3**, **la (a), `firStaffScope`**, e IT
  passa a **`own` in A11b**):
  - **il soggetto**: un grant a una posizione può andare al **team di un FIR** (`firTeam` con i livelli: CH, ACH, CHA), senza
    nominare un FIR; `hub_user_grants.position_fir_team`, booleana. **Solo su un'area che ha un'entità `IHasFir`**: la schermata
    dei permessi lo rifiuta, il seme lo salta con un avviso;
  - **dove vale**: con `own` il permesso porta **il FIR della posizione** (`EffectivePermission.Fir`) e raggiunge solo le righe
    `IHasFir` di quel FIR; con `all` vale sul dipartimento. **Il personale dei dipartimenti non è mai fermato dal FIR, ora anche
    nel codice**: la regola di prima, che con `own` fermava chiunque non avesse il FIR della riga, lascia il posto a questa;
  - **nell'unico handler, nel guardiano** (il FIR di prima e di dopo, e nessuna alternativa sposta una riga fra due FIR) **e
    nella lista generata**; il dipartimento di un permesso con un FIR non è «per vedere»; il filtro globale non cambia;
  - **nel cookie** il FIR sta nel pezzo dello scope, dopo un `#`: un lettore che non lo conosce lo legge chiuso, e **un
    dipartimento che il lettore non sa leggere non vale più «su ogni dipartimento»**;
  - **i rilievi del revisore** ([commento][d124e]) sono entrati nella nota prima del codice: il claim chiuso per i lettori vecchi,
    la lista ristretta solo dai permessi con un FIR che sono il suo permesso di lettura, il validatore che limita i grant del
    team alle aree con un'entità `IHasFir`;
  - ⚠️ **§3.5 è diventato un fatto dopo il sì di Carmine**: il calcolo scrive accanto a **ogni** permesso di un'area che il team dà
    il `View` di quell'area, **con lo stesso FIR** (non solo accanto a `Edit`): così un capo che tiene `Training.Assign` tiene
    anche `Training.View` sul suo FIR, e la lista gli mostra le righe del suo FIR;
  - **il predefinito del calcolo è `own`**, il lato che chiude ([la lettura del codice][d124f]), invece del parametro
    obbligatorio che il revisore chiedeva: obbligatorio, non compilerebbero tre test del maintainer (`EffectivePermissionsTests`,
    `ReachesEveryDepartmentTests`, `ResourceScopeAndStakeholderTests`), che il collaboratore non tocca. **Il maintainer può
    renderlo obbligatorio in una PR sua.** Il predefinito della divisione resta `all`, e i chiamanti dell'hub passano il suo;
  - ⚠️ **cambia il senso di un'impostazione che c'è**: una divisione già su `own` vede il personale dei suoi dipartimenti
    allargato a ogni FIR; lo dicono `docs/FORKING.md` e `config/division.example.json`. IT resta `all` fino ad A11b.

  (§4.1, §6.3, §9.2 riga Training, §16 punti 2 e 6, `CLAUDE.md` §2, la riga «A permission on one row only»).
- **Le pagine della richiesta di training** (#144, A6b di `dalberone`): la richiesta del membro e le sue pagine; Invio nella
  postazione chiede la domanda sulla teoria, come il bottone. **M3**: unite A0–A5 (con A4a), A3b, A6a, A6b, A6c e A11a.
- **Il design di M4, gli eventi** (`09-design-m4.md`, #180; **deciso da Carmine** il 29 set 2026: [§17.1 e §17.2][d124g],
  [§17.3][d124h]). Chi risponde sui fatti dell'ED è Carmine stesso (§R.3 del design).
  - **Tre blocchi, un calendario solo**: **M4a**, gli eventi e le prenotazioni — basta a **spegnere `ivao-booking`** —; **M4b**,
    l'ATC (disponibilità, roster proposto dal sistema e corretto dallo staff, no-show, registro di affidabilità) e il dopo evento
    (statistiche, PIREP di supporto validato, regole di award dell'evento); **M4c**, gli eventi **in presenza**, con l'iscrizione a
    domande e le attività parallele a posti (un turno al simulatore). M4c non dipende da M4b.
  - **Fuori da M4**: **la prenotazione automatica della postazione su IVAO** per il controllore, dal roster, che Carmine vorrebbe
    (§17.2 n.3): chiede il token IVAO del membro con `bookings:write` conservato dall'hub, un **meccanismo nuovo** con una nota
    sua, dopo M4; in M4 l'hub le prenotazioni di IVAO le **legge** accanto al roster. **La gestione degli stand e il Gate Manager
    dentro il sito**: dopo M4, insieme (§17.3 n.5–6). **L'esportazione con il token per il Gate Manager resta in M4a**: senza,
    spegnendo `ivao-booking` il Gate Manager di oggi resterebbe senza dati.
  - **Il tipo di un evento è una chiave del vocabolario dei tipi del calendario** (`rfe`, `rfo`, `mse`, ~~`onlineDay`~~ `online-day` (piano 1.27), nel seme dalla
    fase E1) e il comportamento sta in due interruttori preimpostati dal tipo (`kindPresets`).
  - **Chi collabora non cancella**, senza una sfumatura nell'unico handler: `Events.Delete` lo tengono solo EC ed EAC, e i permessi
    di chi collabora (AOD, staff dei FIR con `firTeam`, FOD, MD) sono grant con `scope: ED`. È la precisazione che la riga M4 di
    §13 aspettava.
  - **L'uscita programmata di un evento ha la forma dei tour** (la riga pubblicata, una data da cui si vede, il job
    `events-release`), e passa nel nucleo al terzo modulo (§17.2 n.4). Risponde alle tre domande della nota
    `il-documento-dice-di-se` §2, che resta com'è: esce la riga com'è, il rifiuto non può capitare all'ora X, il contrario è la
    fine dell'evento.
  - **`ivao-booking` si spegne** dopo il primo evento vero fatto sull'hub, con il Gate Manager già passato all'hub; poi un 301
    verso `/events` (§17.2 n.7).
  - **Il prossimo passo è la fase E0**: le note di decisione di §17 e delle estensioni del nucleo, e
    **`docs/internal/10-piano-implementazione-m4.md`** con le fasi E0–E17, scritti da una **sessione di lavoro**. Le estensioni del
    nucleo sono sei (design §13), ognuna una PR a sé prima del codice che la usa; la n.8 (VID e slug dei test in `CONTRIBUTING.md`)
    la scrive il master con M4a.

  (§7 schizzo `evt_`, §8.2, §9.1 riga Award, §9.2 riga Events, §9.5, §9.7, §10, §12 punto 3, §13 riga M4, §15.)
- **I giri dei tour si riprendono i PIREP** (#179, solo test): il limite giornaliero della divisione contava i PIREP che ogni giro
  pieno lasciava al pilota del banco, e la terza corsa del giorno su uno stesso banco cadeva su `reportDivisionDailyLimit`, mentre
  la CI, su un database nuovo, restava verde. Ora `removeBenchTours` (`web/e2e/full/bench.ts`) riceve il pilota e si riprende i
  suoi PIREP come il prodotto consente, prima di nascondere il tour.
- **Le versioni**: la **0.3.0** è andata ad A11a e alla tastiera, non ai job che recuperano che la coda della 1.22 le assegnava;
  è la **prima migrazione del nucleo dalla 0.2.0** (`AddGrantFirTeam`). La coda del codice della 1.23 resta com'è (§11.3, §15
  punto 2e).
- **Toccati:** §4.1, §6.3, §7 schizzo `evt_`, §8.2, §9.1 riga Award, §9.2 righe Events e Training, §9.5, §9.7, §10, §12 punto 3,
  §13 righe M3 e M4, §15 (punto 2e e il nuovo 12), §16 punti 2 e 6, `CLAUDE.md` §2, `HANDOFF.md`. `docs/FORKING.md` e
  `config/division.example.json` li ha aggiornati la #159.

[d124a]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/145#issuecomment-5855560813
[d124b]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/177#issuecomment-5877368293
[d124c]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/144#issuecomment-5877395930
[d124d]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/159#issuecomment-5864855723
[d124e]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/159#issuecomment-5859604416
[d124f]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/159#issuecomment-5877193067
[d124g]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/180#issuecomment-5880522987
[d124h]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/180#issuecomment-5880732900

**Changelog 1.23** (28 set 2026, notte, dopo il merge di #171–#175 e la consegna della 0.2.7): **l'avvio misurato sul server**.
Cinque PR del nucleo, quattro note, tutte caso (b); sulla prova gira la **0.2.7** (tag `v0.2.7` su `91017ba`).

- **La catena dei proxy** (`2026-09-28-la-catena-dei-proxy`, #171, **0.2.3**, decisa da Carmine, [commento][d121c] risposta 5):
  **`ForwardLimit = null`**, il middleware risale da destra finché chi ha scritto la voce sta in
  `ForwardedHeaders:TrustedNetworks`; **`RequireHeaderSymmetry = false`**, scritto per esteso, perché i due header portano un
  numero diverso di voci (tre indirizzi, due schemi). Chi chiama l'origine senza Cloudflare è creduto lui, qualunque cosa scriva
  a sinistra. **Verificato sul server**: il `believed.address` della diagnostica è l'`ip=` di Cloudflare. **Il problema di
  `127.0.0.1` è chiuso** (§11.3 punto 9, design M0 §2.3).
- **Un avvio più veloce** (`2026-09-28-un-avvio-piu-veloce`, #172, **0.2.4**, codice di decisioni già prese, [commento][d121f]):
  ReadyToRun solo quando la pubblicazione ha un RID, migrazioni dei moduli solo se pendenti, TieredPGO spento, e
  **`diagnostics/starts.txt`**: una riga per avvio (`ready in`, memoria, i passi in ms), una per arresto (`first answer at`), una
  per segnale; tetto 2 000 righe, ne restano 1 000; lo scrive solo il processo dell'hub. Le due correzioni della revisione della
  #162: il `config/division.json` della cartella dell'applicazione vince subito dopo `IVAOHUB_ROOT`, e in `startup-error.txt` si
  nasconde **ogni parte** delle stringhe di connessione (§11.3 punti 1, 2 e 5).
- **La lingua regionale del browser** (#173, **0.2.5**, una correzione senza nota): un browser in `en-GB` o `it-IT` chiedeva
  prima `/locales/en-GB/*.json`, un 404 per namespace a ogni caricamento; ora la build sa quali lingue ha e il tag si riduce alla
  lingua con la regola di `LocalePreference`. Notato e **non fatto**: la SPA non applica il `user.locale` del bootstrap quando
  manca il cookie `hub.lang`; un giro futuro.
- **Il nonce e il consenso di IVAO** (`2026-09-28-il-nonce-e-il-consenso-di-ivao`, #174, **0.2.6**): la pagina di consenso di
  IVAO perde il nonce, quindi il **primo** accesso di un membro a un client fallisce su `nonce`. Un fallimento sul nonce con lo
  `state` letto **riparte una volta**, con il segno del secondo giro dentro lo `state` cifrato; un secondo fallimento va alla
  pagina d'errore, e il nonce resta validato. La nota è «Proposta»: **approvata da Carmine con il merge della #174** ([PR][d123a];
  non ha scritto un commento). **Verificato sul server** il 28 set alle 17:43 e alle 17:45 UTC: due primi accessi di membri non
  dello staff sono falliti sul nonce, hanno fatto il secondo giro e sono arrivati alla pagina giusta, quella di chi è respinto
  (§6.1).
- **Il marcatore d'inizializzazione** (`2026-09-28-il-marcatore-d-inizializzazione`, #175, **0.2.7**; «sì, ora», [commento][d123b]):
  la riga `startup.initialised` di `hub_division_settings`, con la chiave **build** (l'MVID di ogni assembly dell'hub) +
  **configurazione** effettiva + **`seed/`**, scritta per ultima. Su un risveglio uguale saltano migrazioni (nucleo e moduli),
  permessi delle posizioni e contenuti. **I superadmin si controllano a ogni avvio**: la domanda della nota, e la risposta di
  Carmine ([commento][d123c]). ⚠️ Un cambiamento fatto a mano nel database a build uguale non si vede finché non si cancella anche
  la riga del marcatore (`CONTRIBUTING.md`, «Traps already paid for») (§11.3 punti 2 e 5).
- **Le domande 2 e 3 della #166** (Carmine, [commento][d123b]): il marcatore **sì** (fatto, 0.2.7); **la strada A non ora**: la
  home resta servita dal server web senza gli header dell'hub, un limite noto e scritto; A si ridecide se l'avvio scende sotto
  ~3 s. Il `robots.txt` a mano della prova resta, perché si toglieva con la release di A (§6.4, §11.3 punti 2 e 3, §15 punto 2c).
- **Le misure del server** (`diagnostics/starts.txt`, 28 set 2026, Plesk + Passenger):
  - **0.2.3 → 0.2.4**: la prima risposta dopo una pausa passa da ~8,4 s a **5,4 s** di mediana (8 avvii; pronto in 4,2 s);
  - **0.2.7 con il marcatore** (11 avvii saltati): pronto in **3,9 s** di mediana (il migliore 3,0 s), prima risposta a **5,35 s**.
    Il marcatore toglie ~1 s di lavoro, ma leggerlo costa ~0,55 s: è la prima query EF del processo. Resta: modelli EF 1,2–1,7 s
    (fino a 4,5 s con l'host carico), runtime ~0,6 s, servizi ~0,4 s, marcatore ~0,55 s. I modelli compilati di EF non si
    possono (i filtri globali delle query). **Dal codice resta poco da togliere.**
  - ⚠️ **Il doppio avvio a freddo**: due volte su 8 (0.2.4) e due su 11 (0.2.7), dopo un avvio lento (8–12 s, per lo più dopo
    pause lunghe di 10–15 min: disco e CPU freddi sull'host condiviso), Passenger ha spento il processo circa un secondo (o
    20–30 ms) dopo la sua prima risposta, e le richieste successive della pagina hanno pagato un secondo avvio. Sembra che
    Passenger conti come inattività il tempo dell'avvio. Lo può togliere solo l'host (l'idle time, `passenger_min_instances`: non
    alla portata della divisione). Una strada tecnica c'è, l'hub che chiama sé stesso ogni pochi secondi perché Passenger non lo
    veda mai inattivo, ma aggirerebbe la regola dell'host: **aspetta** (Carmine, 28 set 2026, in chat: «la chiamata a sé stesso
    aspetta per ora»), e se mai, solo con il sì esplicito di Ivao.It. In produzione il traffico vero tiene l'hub sveglio più
    spesso; il primo visitatore dopo un silenzio aspetta ~5 s (§2.5 riga di Passenger, §11.3 punto 9).
- **La coda del codice** (sostituisce quella della 1.22). Fatti: 0.2.2 diagnostica della richiesta, 0.2.3 l'indirizzo del
  visitatore, 0.2.4 avvio più veloce + `starts.txt`, 0.2.5 lingua regionale, 0.2.6 nonce, 0.2.7 marcatore. Restano:
  1. il controllo all'avvio di A3b (`PermissionCatalog.VerifyAlternatives`) rinforzato, **prima di A10**; i punti per A7 e A10
     sono sulla #146 ([commento][d122b]);
  2. job che recuperano + POST dell'operazione pianificata di Plesk (Ivao.It ha detto che l'operazione pianificata si può fare);
  3. la strada A, solo se l'avvio scende sotto ~3 s;
  4. l'hub che chiama sé stesso: aspetta, come sopra.

  Nel corpo del piano i numeri della coda seguono questa (§11.3 punti 3, 6 e 9).
- **Toccati:** §2.5 riga di Passenger, §6.1, §6.4, §11.3 punti 1, 2, 3, 5, 6 e 9, §15 punti 2c e 2e, design M0 §2.3,
  `HANDOFF.md`. `docs/DEPLOYING.md`, `docs/internal/deploy/` e `CONTRIBUTING.md` li hanno aggiornati le PR.

[d123a]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/174
[d123b]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/166#issuecomment-5873177258
[d123c]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/175#issuecomment-5875308047

**Changelog 1.22** (28 set 2026, sera, dopo il merge di #168 e #169 e la consegna della 0.2.2): **la diagnostica della richiesta
e la sua misura**. Nota `decisions/2026-09-28-la-diagnostica-della-richiesta.md`, caso (b), **decisa da Carmine** (la strada (i)
della nota sui proxy, [commento][d121e]).

- **La diagnostica della richiesta** (#168, **0.2.2**, tag `v0.2.2` su `94925a8`, caricata sulla prova da Carmine):
  `GET /api/admin/diagnostics/request`, **solo il super amministratore** (`SignedIn` e `IsSuperadmin`, come
  `/api/admin/superadmins`: nessun handler né permesso nuovo), **un JSON e non una pagina** (una PATCH non porta pagine, e chi la
  legge ne copia i valori parola per parola), e **niente resta**. Mostra il vicino grezzo con la sua famiglia, l'indirizzo
  creduto, lo schema prima e dopo, gli header dei proxy **come sono arrivati** (copiati prima del middleware, che consuma le voci)
  e i soli nomi degli altri. Un header in più si nomina in `Diagnostics:RequestHeaders`, nel file dei segreti; `Cookie`,
  `Authorization` e `Proxy-Authorization` mai. In locale un vicino IPv4 dentro IPv6, fra le reti fidate, è creduto (§11.3
  punti 5 e 9, §16.6, design M0 §2.3).
- **La misura** (Carmine, 28 set 2026, con la 0.2.2 sulla prova): `X-Forwarded-For` arriva **su due righe**, «visitatore, nodo
  Cloudflare» e `127.0.0.1`, cioè **tre voci**; il limite 1 prende la più a destra, `127.0.0.1`. **Non regge nessuna delle due
  ipotesi** della nota sui proxy: l'header arriva, e l'indirizzo è un IPv4 semplice. **La causa è un salto in più.** Con
  `ForwardLimit = null`, già deciso ([commento][d121c], risposta 5), la risalita dà il visitatore: `127.0.0.1` fidato → il nodo
  Cloudflare, dentro `172.64.0.0/13`, fidato → il visitatore. È la PR 2 della coda, anticipata per la misura (§11.3 punto 9).
  L'indirizzo vero del visitatore non si scrive da nessuna parte.
- **La coda del codice** (Carmine, 28 set 2026, in chat; sostituisce «L'ordine del codice» della 1.21):
  1. ✅ diagnostica della richiesta (0.2.2, caricata);
  2. l'indirizzo del visitatore, `ForwardLimit = null` (0.2.3, anticipata per la misura);
  3. avvio più veloce + `diagnostics/starts.txt` + due correzioni trovate rivedendo la #162: vince per primo il
     `config/division.json` accanto all'assembly dell'applicazione (`HubPaths.cs`), e in `startup-error.txt` si nascondono
     anche le **parti** delle stringhe di connessione (password, utente, host), non solo i valori interi (`StartupFailure.cs`)
     (0.2.4);
  4. **nuova**: il controllo all'avvio di A3b (`PermissionCatalog.VerifyAlternatives`) si rinforza e rifiuta un permesso segnato
     il cui `EditOf` non è l'`Edit` dell'area dell'entità, `OnlyForAssignee` su un permesso `.Edit`, un'alternativa segnata su
     un'entità che non è `IOwnedByDepartment`, e un'entità con chi ha interesse il cui permesso segnato non porta
     `DeniedToStakeholder` — **prima di A10** (0.2.5); i punti per A7 e A10 sono scritti anche sulla #146 ([commento][d122b]);
  5. job che recuperano + POST dell'operazione pianificata di Plesk (0.3.0);
  6. la strada A della #164, solo se sul server l'avvio scende sotto ~3 s.

  Nel corpo del piano i numeri della coda seguono questa (§11.3 punti 1, 2, 5, 6 e 9, design M0 §2.3).
- **Correzioni di una revisione a freddo** (verificate dal master):
  - **La decisione sull'origine**: la 1.21 dice che l'origine resta aperta «per decisione di Carmine», ma i commenti che cita
    ([commento][d121c], [commento][d121e]) dicono il contrario. Il commento giusto è [questo][d122a]: Carmine non lo chiede, perché alla domanda ha risposto
    la misura, e l'origine resta aperta. Corretto il link in §11.3 punto 3; il changelog 1.21 resta com'è.
  - **Il database della prova** è `itivao_test`, non `itivao_hub_test` (§11.3 punto 8, §15 punto 2e).
  - **Non è una pagina**: la «pagina diagnostica» della 1.21 è **la diagnostica della richiesta**, un JSON (§11.3 punto 9, design
    M0 §2.3, `HANDOFF.md`).
  - **Il database dedicato**: §11.3 punto 4 prometteva un utente con `GRANT ALL` sul solo schema, che il server non ha (§2.5,
    piano 1.18).
  - **Il foglio della consegna**: il `LEGGIMI-PACCHETTO-x.y.z.md` di §11.3 punto 1 non esiste; la 0.2.1 e la 0.2.2 sono andate con
    il foglio generale `docs/internal/deploy/LEGGIMI-INSTALLAZIONE-DI-PROVA.md`, riscritto dalla #169 com'è il server (`webapp/`,
    `itivao_test`, carica Carmine). Un foglio con la versione si scrive solo quando una consegna ha istruzioni sue.
  - **L'aggiornamento**: la prima frase di §11.3 punto 6 (bit di esecuzione, `uploads/`) è superata dall'elenco sotto.
  - **Chi carica**: sulla prova Carmine, dal 28 set 2026; per la produzione è da decidere (§2.5 riga dell'FTP, §15 punto 2c).
- **Toccati:** §2.5 riga dell'FTP, §11.3 punti 1, 2, 3, 4, 5, 6, 8 e 9, §15 punti 2c e 2e, §16.6, design M0 §2.3, `HANDOFF.md`.
  `docs/DEPLOYING.md` l'ha aggiornato la #168.

[d122a]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/165#issuecomment-5869107095
[d122b]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/146#issuecomment-5869116757

**Changelog 1.21** (28 set 2026, dopo il merge di #164, #165 e #166): **l'hosting misurato sulla prova**. La 0.2.1 gira su
`test.it.ivao.aero` dalla mattina del 28 (la causa del 500 era l'utente del database d'esempio rimasto nel file dei segreti, letta
in `diagnostics/startup-error.txt`), e quattro note misurano da fuori che cosa fa l'hosting. Tutte caso (b), **decise da Carmine**.

- **Gli header dei file statici** (`2026-09-28-gli-header-dei-file-statici`, #164): con il document root su `wwwroot/` il server
  web consegna da sé `index.html`, quindi chi entra da `/` fa tutta la visita **senza CSP** e con la home incorniciabile; da
  `/staff` la stessa pagina arriva con la policy. **Deciso: strada A** ([commento][d121a]): `index.html` fuori da `wwwroot/`, lo
  serve solo l'hub. Provato via FTP: senza indice `/` e `/robots.txt` arrivano all'hub. Il codice di A **aspetta** la misura
  dell'avvio a freddo ([commento][d121b]). Limite accettato: i file statici di un'installazione privata senza `X-Robots-Tag`.
- **I job quando Passenger spegne l'hub** (`2026-09-28-i-job-quando-passenger-spegne-l-hub`, #165): Passenger spegne l'hub dopo
  **10–30 s** di inattività, e un job gira solo se il processo è vivo nel secondo del suo cron. **Deciso** ([commento][d121c]): i
  job **recuperano** secondo `hub_jobs_log`, con un esecutore solo per job, le mail salvate una per una, il riepilogo uno al
  giorno e i fusi espliciti; prima `diagnostics/starts.txt`. **Niente Worker Cloudflare** ([commento][d121d]): l'orologio è
  un'**operazione pianificata di Plesk** della sottoscrizione della divisione, che chiama un POST protetto da un token; la
  regola dei dati che esistono solo «adesso».
- **L'indirizzo del visitatore dietro i proxy** (`2026-09-28-l-indirizzo-del-visitatore-dietro-i-proxy`, #165): lo schema arriva
  (`https`), l'indirizzo no: il registro scrive **`127.0.0.1` per tutti**, e il limite del login è uno solo per tutto il sito.
  L'origine risponde anche senza Cloudflare, e resta così. **Deciso** ([commento][d121c], [commento][d121e]): una **pagina
  diagnostica** del super amministratore che mostra come l'hub vede la richiesta, poi `ForwardLimit = null` con quello che la
  pagina mostra.
- **L'avvio a freddo** (`2026-09-28-l-avvio-a-freddo`, #166): sul server **8–10 s**, misurato in locale a una CPU 3,0 s, per lo
  più CPU (modelli EF, JIT, tabella delle rotte). **Deciso** ([commento][d121f]): ReadyToRun condizionato al RID, le migrazioni
  dei moduli solo se pendenti, TieredPGO spento (stima sul server ~4,9 s); la durata dei passi in `starts.txt`; il marcatore
  d'inizializzazione si decide con i numeri del server. **I 2–3 s non si raggiungono dal codice.**
- **L'ordine del codice** (Carmine, 28 set 2026, in chat): 1 pagina diagnostica degli header (0.2.2) → 2 avvio più veloce +
  `diagnostics/starts.txt` (0.2.3) → 3 correzione dell'indirizzo, `ForwardLimit = null` (0.2.4) → 4 job che recuperano + POST
  dell'operazione pianificata di Plesk (0.3.0; Ivao.It ha confermato che l'operazione pianificata si può fare) → 5 la strada A
  della #164, solo se sul server l'avvio scende sotto ~3 s.
- **Toccati:** §2.5 riga di Passenger, §5.2 riga «Job», §6.4, §11.3 punti 1, 2, 3, 5, 6 e 9, §15 punto 2c, design M0 §2.3.
  `docs/DEPLOYING.md` cambia solo quando arriva il codice.

[d121a]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/164#issuecomment-5865067394
[d121b]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/164#issuecomment-5865536250
[d121c]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/165#issuecomment-5865067623
[d121d]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/165#issuecomment-5865413362
[d121e]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/165#issuecomment-5865694616
[d121f]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/166#issuecomment-5867344587

**Changelog 1.20** (28 set 2026, dopo il merge di #162 e il tag `v0.2.1`): **l'avvio da qualunque cartella**, §11.3. Nota
`decisions/2026-09-27-l-avvio-da-qualunque-cartella.md`, caso (b), **decisa da Carmine** ([il suo commento sulla #162][d120]).

- **Perché:** la 0.2.0 caricata su `test.it.ivao.aero` non parte («Web application could not be started» di Passenger) e non
  lascia niente in `webapp/`: né `logs/`, né `hub-keys/`, né `diagnostics/`. Il motivo stava solo su stdout, che con il solo FTP
  non si legge.
- **L'hub trova le sue cartelle** cercando `config/division.json` sopra la cartella di lavoro e poi sopra quella del suo
  assembly; `IVAOHUB_ROOT` vince su tutte e due. Trovate dalla sua cartella, anche `wwwroot/` e `appsettings.json` la seguono.
  `startup.txt` dice come è stata trovata la radice (§11.3 punti 2 e 5).
- **Un avvio fallito** scrive `diagnostics/startup-error.txt`: versione, commit, radice, cartella di lavoro e motivo, con ogni
  valore dei segreti sostituito da `[redacted]` (tranne quelli sotto i 6 caratteri); il primo avvio riuscito lo cancella. Chiude
  il primo trattino di §11.3 punto 9.
- **La prova** (§11.3 punto 8): l'installazione sta ora nello staging che Ivao.It ha lasciato alla divisione, `webapp/` con
  `logs/` accanto, database `itivao_test`; carica Carmine via FTP. La 0.2.1 non parte ancora e non scrive niente: si aspetta il
  log di Passenger da chi amministra il pannello.

[d120]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/162#issuecomment-5860389724

**Changelog 1.19** (27 set 2026, sera, dopo il merge di #135): **le righe affidate a chi scrive**, §16 punto 2. Nota
`decisions/2026-09-26-le-righe-affidate-a-chi-scrive.md`, caso (c), **decisa da Carmine** ([il suo commento sulla #135][d119]).

- **La regola:** una riga dice a chi è affidata (`IHasAssignee`, un VID solo). Un permesso segnato `OnlyForAssignee` nel catalogo
  raggiunge una riga solo se è affidata a chi lo chiede; sulle altre conta come `{Area}.Edit`. Vale nell'unico handler e nel
  guardiano dell'interceptor; senza una riga resta «ce l'ha da qualche parte?».
- **Nel guardiano:** chi ha la riga non la passa a un altro e non prende quella di un altro; alla creazione (`AlsoOnCreation`) la riga
  nuova è affidata a chi la crea; `AlsoOnDeletion`, nuovo, la lascia eliminare solo a chi ce l'ha, e solo su un permesso segnato.
- **All'avvio** l'hub rifiuta le dichiarazioni che la regola non può onorare: `AlsoOnDeletion` su un permesso non segnato, e un
  permesso segnato su un'entità che non è `IHasAssignee`. Il catalogo rifiuta il segno su un permesso che legge.
- **Nel training:** gli esami li cambiano e li tolgono HQ, TC, TAC e il TA a cui sono assegnati (A10). Con la risposta 2, anche il
  trainer conduce solo i training affidati a lui, con la stessa regola e senza grant con scope: lo porta A7 (§9.2). *(1.25: lo ha
  portato **A7b**, #181, dopo A3b; A7 è rimasta sul grant con scope, nota `2026-09-27-il-trainer-sulla-regola-delle-righe-affidate`.)*
- **Toccati:** §16 punto 2, §9.2 riga Training, §13 riga M3 e `CLAUDE.md` §2, la riga «A permission on one row only».

[d119]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/135#issuecomment-5844250425

**Changelog 1.18** (27 set 2026, sera, dopo il merge di #155–#158 e la consegna della 0.2.0): **la prima installazione, di
prova**. Cinque note.

- **L'installazione di prova** (`2026-09-27-l-installazione-di-prova`, #155): un'installazione ha impostazioni sue,
  `Installation:Domain` e `Installation:Preview`, fuori da `division.json` (§4.1). La prova è privata: niente indicizzazione, e
  dentro solo lo staff e i super amministratori, respinti gli altri prima di scrivere qualsiasi cosa di loro (§11.3 punto 8).
  Chiusi §15 punto 3 per la prova, e il nuovo 2e.
- **Il pacchetto misurato prima del server** (`2026-09-27-il-pacchetto-misurato-prima-del-server`, #156):
  - `dotnet IvaoHub.Web.dll` resta il comando, con il perché misurato;
  - `media/` e non `uploads/`;
  - il document root è `wwwroot/`;
  - il `no-store` lo manda l'app;
  - i limiti da guardare prima della produzione (§2.5, §11.3 punti 2, 3, 9).
- **La versione del sito** (`2026-09-27-la-versione-del-sito`, #157), **decisa da Carmine**:
  - la regola di vIPI in `Directory.Build.props`;
  - «versione · commit» nel piè di pagina, dal bootstrap;
  - il tag uguale a `v` + versione, o la release si ferma (§11.2, §11.3 punto 1, §16 punto 7);
  - la metà «contract» di un expand/contract è MINOR, con la copia fresca del database prima del caricamento (nota
    `2026-09-27-il-contract-e-minor`, **decisa da Carmine**).
- **La consegna del pacchetto** (`2026-09-27-la-consegna-del-pacchetto`, #158), **decisa da Carmine**: il pacchetto completo è lo
  zip della release del tag; la consegna si prepara in `artifacts/publish/`, con le vecchie in `publish_old/<versione>/`, per
  mezzo di `tools/prepare-delivery.ps1` (§11.3 punti 1 e 6).
- **I dati condivisi senza isolamento** (`2026-09-27-i-dati-condivisi-senza-isolamento`, questa PR), **decisa da Carmine**:
  - il server non lega un utente a un database solo;
  - le viste `v_share_` restano come contratto, ognuna nel database del suo padrone;
  - l'altra app le legge con il suo utente, e la regola la tiene il codice (§2.5, §9.7, §15 punto 2).
- **Consegnata la 0.2.0** a Ivao.It per `test.it.ivao.aero` (tag `v0.2.0` su `d36df74`).

**Changelog 1.17** (27 set 2026, dopo il merge di #143 e #152): **i rifiuti di un form nel nucleo**, §16 punto 6. Nota
`decisions/2026-09-27-i-rifiuti-di-un-form-nel-nucleo.md`, caso (b).
- **La decisione:** A6a (#143) aveva copiato dai tour la classe che raccoglie i rifiuti campo per campo. **Carmine ha deciso** di
  accettare la copia e di mettere la classe nel nucleo ([il suo commento su #143][d117]).
- **Nel nucleo (#152):** `Refusals`, in `Core/Data/Crud/` accanto a `CrudProblems`, lingue mancanti comprese. I tour la usano al
  posto delle loro due copie: quella del PIREP e `TourProblems`.
- **Nel training:** il collaboratore toglie la sua copia nella prima fase che apre dopo il merge.
- **Toccati:** §16 punto 6 e `CLAUDE.md` §2, la riga «Validation».

[d117]: https://github.com/SkyMistery/Ivao-Italy-Hub/pull/143#issuecomment-5855666298

**Changelog 1.16** (26 set 2026, a M3 avviata): **la sessione master**. Nota `decisions/2026-09-26-la-sessione-master.md`,
caso (c). Dal 20 settembre 44 PR unite e 15 merge di `main` nei branch, quasi tutti per conflitti nel piano e negli HANDOFF;
nessuna sessione possedeva l'ordine. **Quattro risposte di Carmine**, tutte le raccomandazioni:

- **il via è di Carmine, l'esecuzione è del master**: «unisci #N» in chat, per numero, e il master unisce una PR alla volta;
- **le sessioni di lavoro** di Carmine, ognuna nel suo worktree, non scrivono più versione e changelog del piano né
  `HANDOFF.md`: li scrive solo il master, dopo i merge;
- **sul branch del collaboratore il master non spinge niente**, glielo chiede sulla PR;
- **pulizia subito**.

Il **master** è una sola sessione, nella cartella principale che resta su `main`: rivede, tiene l'ordine, unisce, porta le note
nel piano. La restrizione del 24 settembre resta nella sostanza (solo Carmine decide che cosa entra in `main`) e cambia nella
forma:

- `gh pr merge` esce dalle regole `deny`, che un hook non può scavalcare;
- sulla macchina di Carmine un hook chiede conferma nella cartella principale e rifiuta altrove;
- in `.claude/settings.json` passa ad `ask`, e il lucchetto per il collaboratore resta il ruleset.

Toccati `CLAUDE.md` (§0: quattro ruoli, regola 1; la riga sulle decisioni; §5; §9), `CONTRIBUTING.md`, il template della PR,
`.claude/settings.json`, §13 e §16.E.

**Changelog 1.15** (26 set 2026, dopo il merge di #133): **le parole di più moduli**, §16 punto 8.

- **A4a** (nota `decisions/2026-09-26-le-parole-di-piu-moduli.md`, caso (b), decisa da Carmine sulla #133): con il training l'hub
  non partiva, perché `_source` e `nav.section` stanno in ogni file di modulo. Ora il catalogo del server tiene le chiavi di un
  modulo anche sotto il suo namespace, senza namespace solo quelle che un solo modulo dichiara, e rifiuta ancora i doppioni che
  toccano il nucleo.
- **Le chiavi dei moduli con il namespace** (nota `decisions/2026-09-26-le-chiavi-dei-moduli-con-il-namespace.md`, caso (b),
  decisa da Carmine in chat su proposta del revisore): una lettura senza namespace smetteva di rispondere, in silenzio, appena un
  altro modulo dichiarava la stessa chiave. Le 12 chiavi che il C# dei tour leggeva senza namespace passano a `flightops:…`, un test di architettura lo tiene per
  ogni modulo, e la riga di `CONTRIBUTING.md` si rovescia (#138).
- Il seme dei contenuti lascia com'è un template, una pagina o una dashboard già scritti a quell'indirizzo, come i tipi del
  calendario di A2 (#137, senza nota: applica la regola di A2 al resto dello stesso seeder).

**Changelog 1.14** (26 set 2026, dopo il merge di #129 e #131): **gli esaminatori, e A2 e A3 nel piano**.

- **Gli esaminatori.** Nota `decisions/2026-09-26-gli-esaminatori.md`, caso (a). **Una risposta di Carmine**: gli esami si
  assegnano solo a HQ, TC, TAC e TA, mai ai trainer. Corregge la decisione n.10 del design di M3: `Training.ManageExams` va a TC,
  TAC e TA1–9, non ai trainer. Nella stessa PR sono allineati `07-design-m3.md` (§2.8, §3.2, §3.4, §10, §12 n.10) e
  `08-piano-implementazione-m3.md` (A3b, A4, A10).
- **Cambiare e togliere un esame** spetta a HQ, TC, TAC e al TA a cui è assegnato: risposta 4 di Carmine sulla #131, fase del
  nucleo **A3b** prima di A10 (§9.2, §13).
- **A2** (nota `2026-09-25-le-postazioni-atc-e-il-tipo-exam`):
  - le postazioni ATC del mondo in `ref_ivao_atc_positions`, e quelle della divisione come domanda del nucleo (§7, §9.1);
  - gli endpoint veri, con `mapType` (§10);
  - `exam` nel seme dei tipi del calendario, con il seme che lascia com'è un tipo scritto a mano (§9.5).
- **A3** (nota `2026-09-25-i-permessi-alternativi-e-la-creazione`): `[AlsoWrittenWith]` ripetibile, e uno segnato
  `AlsoOnCreation` vale anche alla creazione (§16 punto 2).
- **Carmine** ha anche deciso di tenere il membro di default di `IIvaoApiClient.GetAtcPositionsAsync` (commento sulla #129).

**Changelog 1.13** (25 set 2026, dopo il merge di #121, #125 e #128): **M3 nel piano**, portato dal revisore dalle sezioni «Da
portare nel piano» del design `07-design-m3.md` (§14) e delle note delle fasi A0 e A1, tutte decise da Carmine sulla PR #121 e sulla
#125. **Il teorico lo dichiara il trainee**, dietro `ITheoryExamSource`, e chi approva lo controlla su IVAO: è uno scostamento dal
piano, al posto degli esiti inseriti dallo staff (nota `il-teorico-lo-dichiara-il-trainee`; §9.2, §14). **PATS resta acceso solo per
il feed del calendario dei trainer** fino all'iCal del nucleo in M6; §15.9 resta aperta (nota `che-cosa-resta-fuori-da-m3`; §9.2,
§13). **Group training fuori da M3**; lo storico di PATS come archivio in sola lettura, se se ne capiscono i codici (§9.2, §15.7).
**Il trainer conduce con un grant con scope** (nota `chi-conduce-e-chi-scrive-un-training`; §9.2). **Niente VID ai visitatori** nel
calendario pubblico (nota `il-training-in-pubblico`; §9.7). **Le pagine del membro sotto `/training`**, e `/me` riceve il blocco
`training.myTraining` (§8.2). **Un'eccezione dichiarata all'unico handler**: la risposta dello staff toglie le note riservate al
trainee della riga (nota `le-note-riservate-e-il-trainee`; §16 punto 2). **A1, nucleo** (nota `le-ore-e-il-vocabolario-dei-rating`):
le ore di connessione in `hub_users` (§7, §10, §6.4, §14 GDPR) e il vocabolario dei rating nel perimetro IVAO (§4.2, §9.1);
`RatingBadge` nell'elenco chiuso (§8.3). Le due estensioni dell'handler (`[AlsoWrittenWith]` ripetibile, A3; i capi FIR, A11)
entrano in §16 quando le note delle loro fasi sono decise. Nella stessa PR: `IvaoUserProfileReaderTests.RealShape` ha la forma vera
di `hours` (un array di righe in secondi, misurata in A1, non l'oggetto inventato prima) e ne controlla le ore; il commento di
`IvaoUserProfileReader` cita §6.4, dove sta la regola GDPR, non un §11.4 che non esiste più.

**Changelog 1.12** (25 set 2026, T20c): **M2 è chiusa.** Nota `decisions/2026-09-25-le-rifiniture-di-m2.md`: Carmine ha preso le
quattro raccomandazioni. (1) **Un modulo porta i suoi componenti dal manifest** (`ModuleManifest.components`, caso b): `LegGrid` è in
galleria come `flightops.LegGrid`, con un campione del modulo fatto di dati d'esempio (§8.3). (2) La **chiusura di un tour** è una voce
di calendario `deadline`, il rilascio resta `tour` (§9.5). (3) **I PIREP restano fuori** da ricerca e calendario, e un test lo fissa.
(4) Il rapporto si conta **dal merge della #70**. Il **giro completo** dei tour è una spec sola, `tours-round.spec.ts`: un tour da
template, due leg da un XLSX, il volo sul tracker finto, il controllo che segnala, rifiutato, contestato, accolto, accettato; la seconda
leg rifiutata per sbaglio, **riaperta** e accettata; il tour completato e l'award assegnato. La checklist del fork XX controlla anche le
impostazioni dei tour, la loro pagina pubblica e i due tipi di calendario. `FORKING.md` ha una sezione sui tour; `UI-GUIDELINES.md` §3
dice come un modulo porta un componente. Trovato guardando la galleria: l'editor delle leg diceva in inglese «2 legs flown» di leg che
nessuno aveva volato (l'italiano diceva «da volare»). **Il rapporto** è `decisions/2026-09-25-m2-review.md`: 21 tabelle `fo_` (19
previste), 12 del nucleo (10), un permesso in più, **zero handler, zero estensioni al generatore, zero CRUD a mano non dichiarati**, 15
estensioni del nucleo su 16 (la n.9 non è servita); 42 endpoint a mano nel modulo, contati per famiglia. **(5) Carmine ha preso anche la proposta del rapporto**: da M2 il conto
**per famiglia** sostituisce in §16.6 la metrica dei verbi di M1 — CRUD a mano non dichiarati 0, al più un'eccezione dichiarata per
milestone, ogni endpoint a mano nella sua famiglia con la sua decisione. **(6)** `note_to_pilot` si cancella con le altre note dopo
13 mesi, come T20a l'aveva letta: confermato, nessun codice cambia. Toccate §8.3, §9.5, §16.6 (i numeri misurati e la metrica) e
lo stato in testa.

**Changelog 1.11** (25 set 2026, dopo la revisione del design di M3, PR #121): **le fasi in coda**. Nota
`decisions/2026-09-25-le-fasi-in-coda.md`, caso (c). **Due risposte di Carmine**: (1) il revisore pubblica da solo i rilievi
sulle PR del collaboratore e ne controlla le correzioni, senza mai rispondere a una domanda che è di Carmine; (2) il
collaboratore **non aspetta il merge** per la fase dopo: il branch parte da quello della fase prima, la PR va **sempre a
`main`**, in bozza con `(after #N)` finché la fase sotto non è unita; Carmine unisce in ordine. Toccati: `CLAUDE.md` §0 (la
riga del revisore, la regola 4), `CONTRIBUTING.md` («Phases in a queue», al posto del divieto di impilare).

**Changelog 1.10** (25 set 2026, T20b, PR del modulo): **T20b è fatta**. `People/FlightOpsPersonalData` è l'eraser del modulo dei tour: i
PIREP decisi restano con lo pseudonimo e perdono ciò che toglie la conservazione (`TourRetentionJob.Empty`, condiviso) più callsign e
sessione dei voli, tracce, esiti dei controlli e la nota libera di una riapertura; gli altri PIREP, le iscrizioni e le segnalazioni sulle leg
vanno via; un ban in vigore resta intero (`ErasureRequest.Keep`), uno scaduto perde il motivo. Le pagine del modulo leggono un VID negativo
come «persona cancellata». **Una domanda nuova, di Carmine** (nota `decisions/2026-09-25-la-contestazione-aperta-di-chi-si-cancella.md`):
una contestazione ancora aperta la **chiude il modulo, respinta**, perché il suo filo va via con quelli della persona. Scelte tecniche e
scostamenti in `06-piano-implementazione-m2.md` parte C, T20b. Toccati: `05-design-m2.md` §10.0.

**Changelog 1.09** (25 set 2026, T20b, tra la PR del nucleo e quella del modulo): **le righe che restano con il VID**. Nota
`decisions/2026-09-25-le-righe-che-restano-con-il-vid.md`, caso (b). La risposta 2 della nota di 1.08 (un ban in vigore resta con il VID)
non reggeva nel codice della #119: il nucleo scrive lo pseudonimo dopo l'eraser del modulo, in ogni colonna di ogni tabella. Ora l'eraser
passa le righe che tiene apposta (`ErasureRequest.Keep`) e il nucleo le salta; le loro righe d'audit prendono lo pseudonimo come le
altre. Trovato all'inizio della PR del modulo, prima di scriverlo. Toccati: §16 punto 16.

**Changelog 1.08** (25 set 2026, T20b, PR del nucleo): **la cancellazione dei dati di una persona**. Nota
`decisions/2026-09-25-la-cancellazione-dei-dati-di-una-persona.md`, caso (c). **Quattro risposte di Carmine**, tutte le
raccomandazioni: (1) nel registro il VID diventa **un numero negativo per persona**, senza tabella di corrispondenza, così i conteggi
aggregati restano uguali; (2) un **ban in vigore resta con il VID** (un ban anonimo non protegge), e quando scade si rilancia la
cancellazione; (3) i **fili aperti dalla persona si cancellano interi**, risposte comprese; (4) lo **pseudonimo anche sul lavoro fatto
come staff**, una regola sola per ogni colonna. **Fatto**: `Core/Privacy/` (`IPersonalDataEraser`, `PersonalDataErasure`,
`PersonColumns`, `AuditRedaction`, gli endpoint `/api/admin/erasure/{vid}`), la modalità cancellazione dell'interceptor, il pannello
nella pagina dei permessi, sotto quello dei superadmin. **Trovato**: le notifiche alla casella di un dipartimento su un filo della
persona portano il suo VID, l'oggetto e il testo nel `data_json`, e vanno via come quelle indirizzate a lei; e il modello di runtime di
EF non sa quali tabelle un contesto esclude dalle migrazioni, quindi un contesto di modulo riscrive i tipi del modulo e quello del
nucleo i tipi del nucleo. Toccati: §9.7 («Privacy dei membri»), §16 punto 16, `05-design-m2.md` §10.0, `06-piano-implementazione-m2.md`
parte C (T20b), `CLAUDE.md` §2.

**Changelog 1.07** (25 set 2026, T20a): **la conservazione dei tour**. Nota `decisions/2026-09-25-la-conservazione-dei-tour.md`.
In apertura di T20 il censimento dei dati personali ha trovato che **il nucleo non ha nessun modo di cancellare o anonimizzare un
utente** (fili delle contestazioni, notifiche, award e `hub_audit_log`, che copia intere le righe auditate e non si svuota mai).
**Tre risposte di Carmine**: (1) T20 si divide in **T20a** (conservazione), **T20b** (cancellazione dei dati di un pilota) e **T20c**
(rifiniture, giro completo, chiusura di M2); (2) la cancellazione si fa **adesso, nel nucleo**: T20b apre con una nota di caso (c)
per un meccanismo che ogni modulo implementa, e Training lo trova fatto; (3) tiene **25 mesi** il tour che **dura più di 12 mesi**
(`close_at > release_at + 12 mesi`), non quello che chiude nell'anno dopo. **Fatto in T20a**: `TourRetentionJob`, mensile, archivia un
tour pronto (`fo_tours.purged_at`) e toglie ciò che pesa; il tour esce dal pubblico, non si modifica più e le sue decisioni non si
riaprono. **Trovato**: il registro legge i nomi degli errori confermati dallo **snapshot delle regole**, che quindi si **snellisce**
(restano le regole con un errore confermato, senza testo né parametri) invece di svuotarsi; un tour **aspetta** finché ha un PIREP da
decidere o contestato, o un award in attesa; le etichette di `retentionMonths`/`retentionMonthsLong` dicevano «report» e «registro
disciplinare», corrette. Toccati: `05-design-m2.md` §10, `06-piano-implementazione-m2.md` parte C (T20a/b/c).

**Changelog 1.06** (24 set 2026, tra T19b e T20): **un secondo sviluppatore**. Nota
`decisions/2026-09-24-un-secondo-sviluppatore.md`, che chiude la proposta §3.5 della nota `2026-09-13-ordine-dei-moduli`.
**Quattro risposte di Carmine**: (1) Training (M3) lo scrive **`dalberone`**, già collaboratore con `write`; (2) **`CLAUDE.md`
diventa pubblico, in inglese, versionato**, le istruzioni personali vanno in `CLAUDE.local.md`; (3) **branch nel repository**
con ruleset, non un fork; (4) **T20 va avanti**, il collega parte dal design, che non tocca il codice. **La restrizione chiesta
da Carmine come assoluta**: su `main` unisce solo lui, dopo la revisione del suo Claude. **Tre ruoli** (`CLAUDE.md` §0:
maintainer, revisore, collaboratore); **ruleset** `main` (PR, `build-test` e `core-guard` obbligatori, «Restrict updates» con il
solo bypass admin) e `release tags` (`v*` solo admin: con `write` si poteva far partire `release.yml`); `.github/CODEOWNERS`;
**`core-guard`** (`pull_request_target`, script letto da `main`): su una PR non di Carmine ferma i file del maintainer e chiede una
nota nuova per ogni file del nucleo; `CONTRIBUTING.md` con le trappole che stavano solo nelle memorie locali; la sezione **«For
the reviewer»** del template. **Il piano e `HANDOFF.md` li scrive solo il revisore**, dopo il merge, dalla sezione «Da portare
nel piano» di ogni nota; il collaboratore scrive `07-design-m3.md`, `08-piano-implementazione-m3.md`, `HANDOFF-M3.md`. Test di
M3: VID `790001–790099`, slug `trn-test-`. **Da verificare**: che «Restrict updates» regga su un repository personale (una PR
di prova di `dalberone`). Toccate §13 e §16.E. **25 set** (nota §7): ruleset attivi; le sessioni Claude di Carmine hanno un `deny`
su merge e push su `main` (nessuna sessione unisce più niente); `.claude/settings.json` committato con lo stesso `deny`; il passo
`backbone-ran.sh` verifica che i test di architettura e del fork XX siano stati eseguiti (un `.csproj` può toglierli dalla build).

**Changelog 1.05** (24 set 2026, fase T19b di M2): **il contratto dell'agente del validatore**. Nota
`decisions/2026-09-24-il-contratto-dell-agente.md`, **due risposte di Carmine**: (1) `fo_check_results` **non** diventa `[Audited]`: un
esito dell'agente porta sulla sua riga `by_vid`, `token_id` e `agent_version`, e rimandarlo lo sostituisce; (2) l'agente **non** manda un
controllo che il server esegue (400 `agentCheckKeyServer`): **un controllo, un esecutore**. **Nel codice** (`Agent/` del modulo): l'audience
`flightops.agent` con `Tours.Validate`; `GET /api/flightops/agent/contract` aperto a tutti; la coda (`?pending=true`), il dettaglio (403
se il membro non decide quel PIREP: l'agente legge meno della pagina) e `POST …/checks` dietro la policy del token e un
`Hub-Agent-Contract` accettato; DTO della versione 1 suoi; la scrittura sostituisce per controllo e risuggerisce gli errori di tutti i
controlli falliti, senza toccare il PIREP (nessun 409 al validatore che ha la pagina aperta); la pagina di validazione dice di chi è
l'agente e quale versione; il form dei token mostra la parola del modulo. Migrazione additiva `AddAgentResultColumns`.
`docs/agent-contract.md` in inglese. **Corretto**: il PIREP non è `[Audited]` (è `IAuditable`, la sua storia è `fo_pirep_events`): la
frase «PIREP e tour compresi» del changelog 1.04 valeva per i tour, non per il PIREP. Toccate §9.7 e §16.10; design M2 §6.6 e §15.2 n.14.

**Changelog 1.04** (24 set 2026, fase T19a di M2): **i token personali**. Nota `decisions/2026-09-24-i-token-personali.md`,
**quattro risposte di Carmine**: (1) T19 si divide come T14 e T15 — **T19a il nucleo**, **T19b il modulo**; (2) il dettaglio del PIREP per
l'agente ha **DTO suoi, versionati**, non quelli della pagina di validazione; (3) l'agente scrive esiti solo su un PIREP **in coda o in
revisione** (409 altrimenti); (4) senza l'intestazione `Hub-Agent-Contract` la risposta è **400 con le versioni accettate**. Le ultime tre
valgono per T19b. **Nel codice** (`Core/Auth/PersonalTokens.cs`, `PersonalTokenAuthentication.cs`, `PersonalTokenEndpoints.cs`): il token
`hubpat_` di 256 bit, tenuto come SHA-256 e mostrato una volta; lo schema `HubToken`, mai di default, che ricostruisce l'identità a ogni
richiesta come il login e rifiuta con 401 e un `code` (sconosciuto, revocato, scaduto, ultimo login oltre 30 giorni); la policy
`PersonalTokenPolicy.For(audience)` nell'unico policy provider (solo lo schema del token, il claim dell'audience, il suo permesso); da 1 a 90
giorni, dieci token vivi a persona; `/me/tokens` con la lista e il form generati. **Quattro meccanismi estesi**: `IModule.TokenAudiences`
(il nucleo non ne dichiara), `user.tokenAudiences` nel bootstrap, `[NotAudited]` per una colonna di servizio (`last_used_at`), e
`hub_audit_log.token_id`. La guardia contro le richieste da altri siti lascia passare `Authorization: Bearer`. **Trovato**: nessun contesto
di modulo mappava `hub_audit_log`, quindi **nessuna riga `[Audited]` di un modulo è mai stata auditata** (PIREP e tour compresi), mentre il
commento di `ModuleDbContext` diceva il contrario; ora la mappa, fuori dalle migrazioni del modulo. Aggiornati §6 (i token), il design M2
§11 n.14 e la fase T19, divisa in T19a e T19b.

**Changelog 1.03** (24 set 2026, fase T18 di M2): **i controlli sulle tracce e le tarature**. Nota
`decisions/2026-09-24-i-controlli-sulle-tracce.md`, **quattro risposte di Carmine**: (1) `maxAltitude` ha **un limite per regola di volo**
(`maxFeetI|V|Y|Z`, V 19 500 ft e gli altri 66 000, i numeri del sistema di oggi); (2) un'esenzione `FreeSpeed` ammorbidisce `speed250` solo
se la posizione era `Online` o `Unverifiable`, **non** `NotOnline`; (3) **`thresholdToleranceMeters` resta 150** dopo la taratura sul
corpus (dodici decolli entro 100 m dalla testata IVAO, tre oltre 250: LFPM, LIPB, LIEO); (4) il tempo stimato parte da **5 % e 15 minuti**
(erano 20: sul tempo in volo di 14 voli sovrastimavano di 4 minuti in media). **Nel codice** (`Checks/TrackChecks.cs`,
`Checks/MetarReading.cs`): otto controlli, con il contesto di T17 esteso a posizioni degli aeroporti, piste, METAR tenuti ed esenzioni; il
decollo e l'atterraggio dell'invio (un touch and go lungo la strada non è l'atterraggio); la velocità indicata stimata senza vento con la
fascia dei 1 000 ft sotto FL100 che non fallisce; il sim rate come mediana su cinque minuti; la corsa di decollo dall'ultimo punto sotto i
30 kt riportato indietro, perché a 15 secondi per punto l'aereo non è quasi mai colto fermo in pista; il ceiling del METAR per `vmc`, letto
nel modulo. **Le fixture**: `airports-corpus.json` (`tools/record-ivao-fixtures.mjs --airports`, un modo nuovo) e `metars-corpus.json`, dati
pubblici. Sul corpus i controlli sulle tracce danno gli esiti della nota del 24 settembre §5 (880159 passa). **Trovato**: IVAO dà la
lunghezza delle piste in metri per alcuni aeroporti e in piedi per altri. Aggiornati il design §1.5, §1.11, §6.4 e la fase T18.

**Changelog 1.02** (24 set 2026, fase T17 di M2): **il motore dei controlli e i controlli sul piano**. Nota
`decisions/2026-09-24-il-motore-dei-controlli.md`, **quattro risposte di Carmine**: (1) oltre a W, **anche J1 sopra FL285**; (2) le
lettere della **casella 10b** per regola di volo, come la 10a; (3) **R senza `PBN/`** fa fallire `flightPlanForm`; (4) un **livello
scritto in un piano VFR** (`F085`) fa fallire `flightPlanForm` — la nota del 24 settembre §5 lo dava «tutto passa» ed è corretta. **Le
fixture**: i 15 PIREP della nota registrati dal tracker con VID, data e callsign letti da Chrome (`tools/record-ivao-fixtures.mjs --list`),
sotto il VID 780002. **Nel codice** (`Checks/` del modulo): `IFlightCheck` con `Evaluate` **puro e sincrono** (il design diceva
`EvaluateAsync`), il contesto raccolto una volta, otto controlli sul piano, `FlightChecks` che li esegue **subito dopo l'invio** e
`FlightCheckJob` **ogni dieci minuti** su chi non ha esiti recenti; `fo_check_results` (`ran_by` `Server`/`Agent`) e `fo_pireps.checks_ran_at`;
gli errori dei controlli falliti **suggeriti** in `fo_pirep_errors`, e la decisione tiene se il validatore li ha confermati; la sezione
dei controlli nella pagina di validazione e la parola dei controlli nella coda. Il parametro di `equipment` ha una forma nuova
(`lettersI|V|Y|Z`, `transponderI|V|Y|Z`, `highLevelLetters` con W e J1, `highLevelFl` 285); l'impostazione **`routeProcedurePrefixes`**
parte da `ED`, `LO`. **Una correzione nel nucleo**: `IvaoTrackerReader` legge quando è stata depositata una revisione da `updatedAt`, non
da `createdAt` (uguale per tutte le revisioni di un piano), quindi il piano al decollo non è più sempre l'ultima revisione. Sul corpus i
controlli sul piano danno gli esiti della nota. Aggiornati il design §1.11, §6.1, §6.2, §6.4 e la fase T17.

**Changelog 1.01** (24 set 2026, prima di T17): **i controlli dai PIREP veri**. Nota `decisions/2026-09-24-i-controlli-dai-pirep-veri.md`:
Carmine ha chiesto di guardare, da amministratore e in sola lettura, che cosa trovano oggi i controllori nel sistema dei tour in uso (45
PIREP da 12 tour del 2026, 363 commenti, i commenti predefiniti, il regolamento). **Le sue risposte**: (1) **`flightRules`** nuovo, lettere
ammesse nella regola; (2) **`planAtTakeoff`** nuovo, i controlli sul piano leggono il piano valido al decollo (GR9); (3)
**`flightPlanForm`** nuovo — REG/ solo con un callsign da volo di linea, RMK/, Z con COM/DAT/NAV, VFR senza DCT, SID e STAR nella rotta solo
nei paesi di **un'impostazione del modulo** (parte da `ED` e `LO`; non `division.json`, è un fatto dell'AIP); (4) **`equipment`** con le
**lettere per regola di volo**, e W solo con un livello pianificato sopra FL285; (5) **`alternate`** non passa anche se l'alternato è uguale
alla destinazione, e segnala nell'evidenza se è uguale alla partenza; (6) **`maxAltitude`** sulle tracce in T18; (7) **i livelli volati
contro i pianificati** sull'agente (T21), perché salite e discese sono pianificate sui fix. **Restano fuori** le manovre obbligatorie
della leg (touch and go, pista, VRP): oggi nessuno le valida in automatico, si valutano più avanti. **Già coperti** per costruzione: le
procedure nel form, i dati del report (il volo si sceglie dal tracker), il PIREP respinto rimandato uguale (il volo resta preso; T17
aggiunge il test). Aggiornati il design §6.4 e §6.6 e le fasi T17, T18, T21. Nessun codice, nessuna estensione del nucleo.

**Changelog 1.00** (24 set 2026, fase T16 di M2): **il meteo salvato**. Nota `decisions/2026-09-24-il-meteo-salvato.md`, **due risposte
di Carmine**: (1) il meteo di un volo con PIREP deciso **si cancella** come dice il design (un bollettino resta oltre il tempo solo finché
un PIREP di quel giorno su quell'aeroporto aspetta una decisione); (2) **`weatherRetentionDays` è la finestra di riporto più lunga** dei
tour aperti o in chiusura (il default della divisione se non ce n'è), **non un'impostazione**. **Nel codice**: `WeatherArchive` e
`fo_weather_reports` (indice unico su aeroporto, momento e tipo) nel modulo; `WeatherJob` ai minuti 5 e 35 sugli aeroporti delle leg dei tour
che prendono PIREP; all'invio e al reinvio la storia degli aeroporti del report **senza un METAR nella finestra del volo** (20 secondi al
massimo, mai un invio rifiutato); `WeatherRetentionJob` ogni giorno; `ReviewDto.weather` al posto di `weatherAvailable`, con la deviazione
`Weather` in evidenza. **Correzione** alla nota del 15 settembre: il file di cache dei TAF di NOAA non esiste, i TAF si chiedono a gruppi.
Il test di architettura sulle fonti del meteo guarda ora la cartella del nucleo e non una qualsiasi `Weather`. Nessuna estensione del
nucleo, nessun componente nuovo.

**Changelog 0.99** (24 set 2026, fase T15b di M2): **le pagine delle persone** — T15 è chiusa. Nota
`decisions/2026-09-24-le-pagine-delle-persone.md`, **due risposte di Carmine**, tutte e due come proposte: (1) alla pagina del pilota si
arriva da **una voce «Piloti»** con un campo VID, più i link dalla pagina di validazione e dai ban — nessuna lista degli iscritti;
(2) le statistiche dei validatori hanno **un selettore d'anno** (il corrente, il precedente a un clic, fino a cinque indietro) e non
i due anni sempre insieme. **Nel codice**: `MyTours` (`People/`), una risposta sola a «i tour di questo pilota» — iniziati e ancora
visibili con la misura di `PilotProgress` e la prossima leg, PIREP `ToModify`, fili dei tour `Answered`, riepilogo con i minuti volati —
letta dal blocco **`flightops.myTours`** e da **`GET /api/flightops/my-tours`**, che i riquadri di `/tours` (e del blocco `tourCards`)
chiedono quando qualcuno ha fatto login: **il riquadro resta uguale per tutti** (T10) e la barra ci si disegna sopra. Le pagine
`/staff/tours/validators`, `/staff/tours/pilots`, `/staff/tours/pilots/{vid}`, `/staff/tours/bans` (lista e form generati) e le tre voci
di menu, tutte con `Tours.ViewPilots`. Al server di T15a si aggiungono **i titoli dei tour abilitati** nelle statistiche (un validatore
con il solo grant non legge la lista dei tour) e **il dipartimento dei fili** nella pagina del pilota (il link va nei contatti di quel
dipartimento). Nessuna estensione del nucleo, nessun componente nuovo (la barra è il `Progress` di Atmosphere).

**Changelog 0.98** (23 set 2026, fase T15a di M2): **completamento, validatori, piloti, ban** — il server. Nota
`decisions/2026-09-23-completamento-validatori-piloti-ban.md`, **quattro risposte di Carmine**, tutte come proposte: (1) **T15 divisa** in
T15a (il server) e T15b (le pagine, il blocco `myTours` nelle due metà, l'avanzamento sui riquadri, il giro «completato → award
assegnato»); (2) un validatore si abilita **sul tour di primo livello** — il PIREP di un sottotour prende lo scope del contenitore
(`fo_pireps.scope_tour_id`) — **o su tutti i tour**; (3) «aggiungi validatore» scrive **anche `Tours.ViewPilots`** (risposta 17) se il
membro non ne ha uno suo, e «togli» l'ultimo tour lo toglie solo se l'aveva scritto lui; (4) il riepilogo di `myTours` mostra le **ore
volate** dal tracker sui PIREP accettati, non le ore stimate delle leg. **Nel codice**: `PilotProgress`, l'unica risposta a «dove sta
questo pilota in questo tour» (anche il `Container`, dalle iscrizioni dei sottotour), usata dalla pagina del pilota di T11b;
`TourCompletion` completa l'iscrizione — e il contenitore — **prima del salvataggio che accetta**, e `Enrolment` diventa `IProjectable`
e proietta l'`AwardSignalProjection` con l'award del tour nella stessa transazione; mai tolto. `/api/flightops/validators` (statistiche
per anno e per tour sulla decisione che un PIREP ha adesso, aggiungi, togli), `/api/flightops/pilots/{vid}` (errori per categoria e per
errore con il nome congelato, leg volate, contestazioni, fili, ban, tour con la misura), `/api/flightops/bans` (lista e form generati,
mai cancellati, la mail `flightops.banned` quando il ban si scrive). **Due estensioni piccole del nucleo** (§16.E caso b):
**`ModuleGrants`**, che scrive un grant a una persona per conto di un modulo con le regole della schermata dei permessi (catalogo, mai
globale, solo staff) — la schermata non scrive mai uno scope e `hub_user_grants` la protegge l'endpoint —, e **`CrudOptions.AfterSave`**,
ciò che segue un create o un update salvato (la mail del ban non parte per un ban non scritto). La domanda di T13b («un validatore con il
solo grant non entra in `/staff`») non si pone: un grant a una persona si dà solo a chi è staff. Migrazione `AddValidatorScope` (una
colonna riempita dai tour esistenti, un indice).

**Changelog 0.97** (23 set 2026, fase T14b di M2): **contestazioni, chiarimenti, segnalazioni** — il modulo dei tour usa i fili di
T14a. Nota `decisions/2026-09-23-contestazioni-chiarimenti-segnalazioni.md`, **quattro risposte di Carmine**, tutte come proposte:
(1) una contestazione la **decide solo chi ha `Tours.ReopenDecisions`** sul tour e **non ha deciso quel PIREP** — il validatore che ha
deciso partecipa al filo e risponde, non giudica; (2) il pilota sa l'esito da **una risposta del dipartimento nel filo**, che la
decisione chiede e scrive (`contact.threadReplied`), senza un tipo di notifica nuovo; (3) **una contestazione per PIREP**, la chiave
«una volta sola» della proiezione; (4) il chiarimento ha **una pagina propria**, `/tours/{slug}/ask`, con il form generato e i
riferimenti del tour. **Nel codice**: `fo_pireps` + `dispute_status` (`Open`, `Upheld`, `Dismissed`), `dispute_text`, `disputed_at`,
`dispute_decided_at`, `dispute_decided_by_vid` (`is_disputed` resta, letta da `dispute_status`); `Pirep` diventa `IProjectable` e apre
il filo nella sua transazione (oggetto ed etichetta con il titolo del tour, consegnati alla riga in una proprietà non mappata per il
salvataggio che apre); aperta, la leg non blocca più; **respinta, blocca con la tolleranza da `dispute_decided_at`**; **accolta, il PIREP
torna `Queued`** a chiunque; con una contestazione aperta **«riapri» non c'è** (trovato scrivendo il giro: lascerebbe la contestazione
aperta per sempre). `FlightOpsReferences` risolve `pirep:{id}` (il validatore partecipa), `leg:{id}`, `rule:{tourId}:{ruleId}`;
`PublicTourDto.department` porta la domanda al dipartimento del tour. **`fo_leg_issues`** con `flightops.legIssueReported` alla sola
casella, lista e form generati in `/staff/tours/issues`; il blocco **`flightops.openIssues`** (segnalazioni aperte, contestazioni e
chiarimenti senza risposta). Il banco guadagna una terza persona, `?as=assistant` (FOAC), per il giro «contestato e riaperto».
**Nessun meccanismo nuovo del nucleo.** Migrazione `AddDisputesAndLegIssues` (solo additiva).

**Changelog 0.96** (23 set 2026, fase T14a di M2): **i fili dei contatti nel nucleo** — un messaggio di contatto diventa una
conversazione: `cms_contact_replies` (solo in aggiunta), `cms_contact_references` (gli oggetti citati, con l'etichetta presa
all'apertura), `kind`, `participants_json` e la riga che ha aperto il filo su `cms_contact_messages` (migrazione `AddContactThreads`).
Nota `decisions/2026-09-23-i-fili-dei-contatti.md`, **tre risposte di Carmine**, tutte come proposte: (1) **T14 divisa** in T14a (il
nucleo) e T14b (contestazione, chiarimento dalle pagine dei tour, segnalazioni su una leg, `openIssues`); (2) un **partecipante** legge e
risponde da **`/me/contacts`**, che elenca i fili dove si è mittente o partecipante; (3) quando risponde un partecipante la mail va **al
mittente e agli altri partecipanti**, non alla casella del dipartimento. **Cinque estensioni di meccanismi** (§16.E caso b):
**`IHasParticipants`** nell'unico handler (concede il permesso che legge l'area, che per un filo è anche quello che risponde) e nella
rete dell'interceptor, gemella dell'interessato di T11a; **`[AlsoWrittenWith(Contacts.View)]`** su `ContactMessage`, perché chi legge
la coda risponde e la risposta sposta lo stato; **`ThreadOpeningProjection`** in `ProjectionSnapshot` («una volta sola», chiave
`source_module, source_id, kind` unica), con `ModuleDbContext` che mappa messaggi e riferimenti fuori dalle sue migrazioni;
**`IContactReferenceResolver`** per modulo; **`CrudOptions.Participating`**, la vista personale del motore delle liste (le righe a cui
il lettore partecipa, solo lettura, 404 sulle altre). Un endpoint del filo serve il back office e `/me/contacts`: il mittente legge
«il dipartimento» come autore di ogni risposta dell'altra parte (design M2 §3.5). I tipi di notifica sono `contact.threadOpened` e
`contact.threadReplied` (non `contacts.…`: il prefisso che c'era è `contact.`). **`MessageThread`** entra nell'elenco chiuso, ventitreesimo.
Toccate §8.3 e la parte C di `06-piano-implementazione-m2.md`.

**Changelog 0.95** (23 set 2026, fase T13b di M2): **le pagine della validazione** — `/staff/tours/review` (la coda, unica o per
tour, decisi o in attesa, l'ordine come preferenza del validatore) e `/staff/tours/review/{id}` (la mappa con la traccia volata, tutte
le revisioni del piano con quella al decollo, ciò che il pilota ha dichiarato, il profilo, la tabella degli errori con i conteggi, il
suggerimento chiesto al server a ogni spunta, la decisione, la riapertura, la storia), la voce di menu e il blocco
**`flightops.reviewQueue`**. Il «fatta quando» di T13 è provato dal giro e2e. Nota `decisions/2026-09-23-le-pagine-della-validazione.md`,
**due risposte di Carmine**: (1) **il giro con due persone e Mailpit** — il login del banco accetta `?as=pilot` (un membro senza
posizioni, con un indirizzo), Mailpit è un servizio della CI, e il giro aspetta la mail del rifiuto e controlla che non porti chi ha
deciso; (2) **il blocco `reviewQueue` è per tour** (quanti e da quando il più vecchio, sui tour che chi guarda può validare). **Tre
estensioni di meccanismi** (§16.E caso b): **`RouteMap` disegna una traccia** (`tracks`, in rosso sopra le leg); la prima preferenza
letta dal browser (`preferenceQuery`); il secondo membro del banco. La pagina riceve le revisioni del piano **già lette** dal client
del nucleo (`ReviewPlanDto`) e gli aeroporti con la posizione: il browser non legge il JSON di IVAO. ⚠️ Trovato: un validatore con il
solo grant, senza posizioni staff, non entra in `/staff` — da decidere con «aggiungi validatore» (T15).

**Changelog 0.94** (23 set 2026, fase T13a di M2): **la validazione dei PIREP sul server** — la coda (lista generica, ordinata per
data o per tour, l'ordine come preferenza del validatore), la presa con il lease, la pagina di validazione come API con la tabella
degli errori delle regole congelate e i loro conteggi, il suggerimento chiesto al server, la decisione con gli errori, le mail al
pilota **senza il nome del validatore**, la riapertura, il riepilogo giornaliero ai validatori e le **tracce salvate all'invio**.
Nota `decisions/2026-09-23-la-validazione.md`, **cinque risposte di Carmine**: (1) **T13 si divide** in T13a (il server) e T13b (le
pagine e il blocco `reviewQueue`); (2) **la traccia si salva all'invio**, compressa, in `fo_pirep_tracks` (~10 KB a volo); (3) **si
cancella 90 giorni dopo la decisione**, `trackRetentionDays`; (4) **riaprire una decisione altrui** è il permesso nuovo
**`Tours.ReopenDecisions`** (FOC e FOAC da `positionGrants`), chi ha deciso riapre la sua con `Tours.Validate`; (5) **l'anno di un
errore** conta i PIREP accettati e rifiutati del pilota su tutti i tour, per anno UTC del decollo. **Quattro estensioni di meccanismi**
(§16.E caso b): la rete dell'interceptor accetta una scrittura con il permesso che la riga dichiara (**`[AlsoWrittenWith]`**, con lo
scope della riga e mai per l'interessato); **`IModule.NotificationTypes`** con `NotificationTypeCatalog` (i tipi di notifica dei
moduli, le parole nel file del modulo); **`IPermissionHolders`** (chi tiene un permesso, con il calcolatore del login); la lista
generica che tiene l'ordine di default dentro una colonna ordinata. Migrazione additiva `AddValidation`.

**Changelog 0.93** (23 set 2026, fase T12 di M2): **gli ATC contattati e le esenzioni** — nel nucleo `IAtcActivitySource`
(«quali posizioni erano online in questo intervallo»), con due risposte: la vista `v_share_atc_sessions` di vIPI, accesa da
`division.json → atcData` con `ConnectionStrings:AtcData` nei segreti, o **nessuna** (`Unavailable`, il default e quello di chi
forka); nel modulo la proposta leggera sul server (aeroporti di partenza, arrivo e deviazione nelle loro finestre, FIR attraversati
un punto al minuto), la sezione «ATC contattati» del form, `GET …/reports/atc`. Nota `decisions/2026-09-23-gli-atc-contattati.md`,
**tre risposte di Carmine**: (1) il **perimetro delle esenzioni** — `FreeSpeed` → `speed250`, `LevelChange` → `semicircularLevels`,
`DirectRouting` e `Other` nessun controllo di M2, `Other` con la nota obbligatoria; (2) **tre stati** di un'esenzione (`Online`,
`NotOnline`, `Unverifiable`), mai un rifiuto all'invio; (3) gli **ATC proposti e tolti restano scritti** (`Removed`). **Un'estensione
di meccanismo** (§16.E caso b): `AddSharedViewContext`, il contesto di sola lettura su una vista di un altro sito, accanto agli altri
due metodi che costruiscono un contesto. Una colonna additiva, `fo_pireps.atc_archive_available`. La vista la crea una migrazione
**di vIPI** (una PR nel suo repository); l'utente MariaDB di sola lettura e il privilegio sulle viste restano **da verificare sul
server** (nota del 14 settembre §4), e fino ad allora `division.json` non ha `atcData`.

**Changelog 0.92** (23 set 2026, fase T11b di M2): **il form del PIREP e la pagina del pilota** — `/tours/{slug}/report`
(prima il volo fra le sessioni del tracker, con la deviazione e il secondo volo, poi SID, STAR, IAP e note), la correzione di un
report «da modificare» che ripropone i suoi voli, i colori del pilota sulla mappa e sulle leg, «Invia il report», «I tuoi report»
con «Ritira» e «Correggi». Nota `decisions/2026-09-23-il-form-del-pirep.md`, nessuna domanda: **un'estensione di meccanismo**
(§16.E caso b) — il manifest di un modulo ha una terza area, **`area: 'member'`**, sotto la guardia del login del nucleo
(`_member`, come `/contact`); le procedure obbligatorie le dice il server (il browser non legge il piano); il rifiuto si divide fra
la metà della pagina del volo e il form dei dettagli; il giro e2e **rivola un volo registrato** (una copia ridatata a ieri, sotto
il VID del banco), senza orologi finti nel prodotto. L'avanzamento sui riquadri resta di T15 (`myTours`).

**Changelog 0.91** (23 set 2026, fase T11a di M2): **il PIREP sul server** — le tre domande di ogni tipo di tour (`TourRules`:
quali leg si volano, qual è la prossima, quando è finito, con il rifiuto, la tolleranza e la contestazione che sblocca), i filtri e
le regole di sequenza di un `Open` e il suo obiettivo (`OpenRules`), i limiti giornalieri per giorno UTC del decollo, cinque
tabelle (`fo_pireps`, `fo_pirep_flights`, `fo_pirep_events`, `fo_enrolments`, `fo_bans`), sei verbi del pilota (le sessioni del
tracker, l'invio, il suo stato nel tour, la lettura, la correzione, il ritiro), lo snapshot delle regole e della leg al primo invio,
il job del ritiro automatico e l'`ITourReports` vero. Nota `decisions/2026-09-23-il-pirep.md`, quattro risposte di Carmine in
apertura: **(1) T11 si divide** in T11a (il server) e T11b (il form, i colori della mappa, la pagina del pilota); **(2) l'hub di un
tour `Hub` si sceglie volando** la prima leg, quindi `hub_order_json` non esiste; **(3) la partenza di `SequentialChosenStart`** è la
leg del primo PIREP **non ritirato**, quindi `start_leg_id` non esiste — l'iscrizione ha `vid`, `tour_id`, `started_at`,
`completed_at`; **(4) il form è una pagina sua**, `/tours/{slug}/report` (T11b). **Due estensioni di meccanismi** (§16.E caso b):
⚠️ **la rete di sicurezza dell'interceptor** lascia modificare una riga `ISubmittedByMembers` e `IHasStakeholder` all'interessato
che l'ha inviata, se resta sua e negli stessi dipartimenti — senza, un pilota non poteva ritirare né correggere il proprio PIREP
(la regola del «terzo della famiglia», changelog di M1, valeva per la sola creazione); T13 dovrà estenderla ancora per i
validatori abilitati, che hanno `Tours.Validate` e non `Tours.Edit`. E `IAircraftTypeDirectory.WakeCategoriesAsync`, per il filtro
`AircraftCategory`. Sezioni toccate: §16 (la frase su `ISubmittedByMembers`, sotto).

**Changelog 0.90** (22 set 2026, fase T10 di M2): **il pubblico dei tour e la mappa** — `/tours` (i riquadri dei tour aperti, in
chiusura e in arrivo), `/tours/{slug}` (briefing, date, aerei, regole in vigore con i parametri, errori pubblici, leg con distanza
e tempo stimato, pulsante SimBrief, i vincoli di un `Open`, i sottotour di un `Container`), il componente **`RouteMap`** —
ventiduesimo dell'elenco chiuso (§8.3) — e il blocco **`flightops.tourCards`**. Nota
`decisions/2026-09-22-il-pubblico-dei-tour.md`, tre risposte di Carmine in apertura. **(1) La mappa di base non porta i nomi dei
luoghi**: terra, acqua e confini dall'archivio, i codici degli aeroporti come marcatori HTML — niente glifi né sprite da ospitare,
**un file solo** per chi forka (correzione alla nota `2026-09-15-la-mappa`, che li prevedeva sotto `/tiles`). Il mondo fino allo
zoom 7 rimisurato oggi: **179,4 MB**, la misura del 15 settembre; ⚠️ le build di Protomaps durano una settimana, quindi
`tools/basemap.mjs` prende la data come argomento. **(2) Il blocco è sempre vivo** e ha due proprietà (quali stati, quante carte);
nessun avanzamento nei riquadri, che è di chi guarda e arriva in T15. **(3)** L'archivio si scarica con `pmtiles extract`, sta in
`tiles/` fuori dal repository e si serve da `/tiles/basemap.pmtiles` con `Range` ed `ETag` forte: in sviluppo risponde 206
(`PublicTourTests`), in produzione lo dirà lo staging (verifica 1 della nota resta aperta). `img-src` guadagna `blob:`
(`config/security.json`). **Due estensioni di meccanismi esistenti** (§16.E caso b, nessun meccanismo nuovo): `BlockRegistration`
guadagna `propertyLabels`, perché il form delle proprietà di un blocco legge le etichette dal namespace del nucleo e il nucleo non
sa che cosa sia un tour; e ⚠️ **`IModule.ReservedSegments`** — trovato scrivendo il codice: `/tours` è un indirizzo del sito, il
nucleo tiene l'elenco dei segmenti che nessuna pagina può prendere e non conosce quelli di un modulo, quindi una pagina chiamata
«tours» sarebbe stata salvata, pubblicata e irraggiungibile per sempre. `ModuleRegistry` li compone come già compone
`SpaFallbackExclusions`; `tiles` entra invece nell'elenco del nucleo. Sezioni toccate: §8.3 (il ventiduesimo componente), §14 (un
rischio: l'archivio non caricato).

**Changelog 0.89** (22 set 2026, fase T9 di M2): **regole ed errori** — le regole generali e quelle dei tour (`fo_rules`, con
l'emendamento di una generale), il catalogo degli errori della divisione (`fo_errors`, categoria, massimo annuale dei warning,
pubblico o no), i collegamenti (`fo_rule_errors`), le **regole effettive** di un tour e di un sottotour (un servizio solo), «copia le
regole da un altro tour», i template che copiano le regole, e il primo **blocco di un modulo**, `flightops.errorCatalog`, sempre vivo.
Nota `decisions/2026-09-22-regole-ed-errori.md`, tre risposte di Carmine in apertura. **(1) Un emendamento eredita**: salva solo i
parametri che cambia, gli altri li legge dalla regola generale a ogni lettura (il PIREP congela tutto al primo invio). **(2) La copia
aggiunge**: le regole proprie in vigore dell'altro tour, con parametri ed errori; quello che il tour ha già (stessa generale emendata,
stesso codice) resta, e l'esito dice che cosa è stato saltato. **(3) I valori di partenza dei controlli** senza un numero nel design:
5 NM, 2 + 2 minuti di parcheggio, 10 kt, 10 %, da tarare in T17. Scelte di forma nella nota: la tolleranza del decollo dalla testata
**resta un'impostazione** (risposta 15; la tabella del design §6.4 è corretta), si emenda solo una generale, il controllo di un
emendamento è quello della sua regola, gli errori si sommano, una generale emendata non si elimina, il blocco non ha proprietà. Il
catalogo dei controlli nasce qui, vuoto di logica (`CheckCatalog`, che T17 leggerà). **L'estensione n.9 del design è verificata e non
serve**: il generatore di form già disegna uno schema scelto a runtime (`KindPicker`, T7c) e una selezione multipla, e gli aggregati
della lista sono `ToListPage`. Nessun meccanismo nuovo; due verbi scritti a mano (regole effettive, copia), dichiarati come quelli del
tour. Nessuna sezione del piano toccata oltre a questa riga.

**Changelog 0.88** (22 set 2026, fase T8 di M2): **le leg di un tour si importano da un file** — XLSX, XLS, ODS o CSV letto nel
browser, le differenze calcolate dal server senza scrivere, «fondi» e «sostituisci» applicati in un solo salvataggio e solo come
l'anteprima li ha mostrati (un'impronta delle leg, 409 se sono cambiate). Nota `decisions/2026-09-22-l-import-delle-leg.md`, quattro
risposte di Carmine in apertura. **(1) La libreria è SheetJS 0.20.3** (Apache-2.0), caricata solo all'import, installata dal tarball
del CDN di SheetJS perché su npm c'è solo la 0.18.5 con due CVE in lettura; scartate read-excel-file (worker da `blob:`, contro la
CSP) e un lettore scritto da noi. **(2) La stessa leg è la stessa coppia partenza→arrivo**, abbinata nell'ordine se ripetuta;
**nessuna colonna di numeri**: l'ordine delle righe è l'ordine del tour, e in «fondi» una leg assente resta dopo quella che la
precedeva. **(3) I tour `Hub` non importano** (le rotazioni non si nominano da un file). **(4) Una leg ritirata che il file nomina
torna nel tour**, con il motivo dell'import (ADR-051). **Sul file vero del FOD** (la cartella dei tour 2027, letta foglio per
foglio): **(5)** le righe che non sono leg si rifiutano, il file si pulisce; **(6) una leg ha più callsign e più numeri di volo
suggeriti** (due liste JSON al posto di `real_callsign` e `flight_number`, che non si scrivono più e cadono in una release successiva;
design §1.4); **(7)** una cartella di più fogli si apre sul primo foglio con le leg, e se ne sceglie un altro. Nessun meccanismo nuovo: ogni riga passa per le regole di una leg scritta a
mano, e i due verbi stanno nell'eccezione dichiarata dell'editor delle leg (§16.6, design M2 §8.4). Nessuna sezione del piano toccata
oltre a questa riga.

**Changelog 0.87** (22 set 2026, fase T7c di M2): **il tour `Open` si compone** — l'obiettivo con i suoi parametri
(`open_goal_json`), i filtri per volo e le regole di sequenza (`fo_tour_constraints`, righe figlie del tour come hub e callsign),
i loro controlli di «pronto»; il «fatta quando» di T7c — un `Open` con un obiettivo, due filtri e una regola, pronto — è provato
dal giro e2e. Nota `decisions/2026-09-22-il-tour-open.md`, cinque risposte di Carmine in apertura. **(1) L'obiettivo ha una scheda
sua**, «Obiettivo e vincoli», e si salva con il tour; il pezzo «tipo, poi il form dei suoi parametri» è uno, fatto di due form
generati (il tipo è un form di un campo che si applica mentre lo si sceglie). **(2) Filtri e regole solo sui tour `Open`.**
**(3) Una riga per tipo**, tranne `MinFlightsAt` (una per aeroporto); `TouchesAirport` prende un elenco. **(4) Un `Open` con
vincoli non cambia tipo**; l'obiettivo si svuota fuori da `Open`. **(5) Gli elenchi si scrivono nel tour**, e un template li
porta. Estensioni (caso b): **`IAirportDirectory.KnownCountriesAsync`** e **`IFirLocator.KnownAsync`** — un parametro che nomina
un paese o un FIR si verifica sul server come un aeroporto, e il modulo non legge le tabelle `ref_` da sé. Corretto il design
§2.6.1: **`AircraftTypes` cade** (sono gli aerei consentiti del tour, §1.5); resta `AircraftCategory`. Nessuna sezione del piano
toccata oltre a questa riga.

**Changelog 0.86** (21 set 2026, fase T7b di M2): **i tour hanno la loro forma** — hub e rotazioni (`fo_hubs`, `fo_rotations`), le
leg che dicono la loro rotazione o il collegamento fra hub, i sottotour di un `Container`, i vincoli sul callsign
(`fo_callsign_rules`), e i controlli di «pronto» di ognuno; il «fatta quando» di T7 — un tour `Hub` composto da zero e pronto — è
provato dal giro e2e. Nota `decisions/2026-09-21-la-forma-dei-tour.md`, cinque risposte di Carmine in apertura. **(1) T7 si divide
ancora**: il tour `Open` (obiettivo, filtri, regole di sequenza) è **T7c**, in una chat nuova. **(2) Un sottotour ha date proprie, e
quelle che non ha sono del padre**, ognuna da sola, dentro il periodo del padre; **(3) ha uno slug proprio**; **(4) ricerca e
calendario li porta solo il `Container`**: un sottotour proietta solo i suoi file. **(5) Un vincolo sul callsign è sulla compagnia**
(tre lettere, il resto lo sceglie il pilota: il callsign reale di una leg è solo un suggerimento) o, **solo per vietare**, su un
callsign intero; `Prefix` e `Pattern` del design cadono. **(6) Fra i livelli vince l'`Allow` più vicino** (leg, tour, padre) **e i
`Deny` si sommano**, al posto dell'unione di design §1.6. Estensione (caso b): **`CrudOptions.BeforeAuthorize`** (§16.6), che cosa una
riga prende da un'altra prima che il suo permesso venga chiesto — il motore chiedeva il permesso di una riga figlia sul solo
dipartimento di base, e chi cura un tour con un secondo dipartimento sarebbe stato rifiutato creando un hub. Hub, rotazioni e vincoli
sono **liste e form generati**: l'eccezione di §16.6 resta la sola `LegGrid`. Toccate §16.6.

**Changelog 0.85** (18 set 2026, fase T7a di M2): **i tour hanno le leg** — `fo_legs` con le coordinate congelate e la GCD del
server, il tempo stimato calcolato a ogni lettura, eliminare e rinumerare senza report, ritirare e ripristinare con un motivo quando
un report ci punta, e l'editor a tabella `LegGrid`. Nota `decisions/2026-09-18-le-leg-dei-tour.md`, due risposte di Carmine in
apertura. **(1) T7 si divide** in **T7a** (le leg, gli aerei consentiti nel form, `required_nm`, i controlli di «pronto» dei tipi con
leg) e **T7b** (hub e rotazioni, sottotour, callsign, tour `Open`), in una chat nuova. **(2) Le righe figlie di un tour copiano la sua
maschera dei dipartimenti** a ogni scrittura, e la seguono quando cambia: l'unico handler le legge come il tour. Estensioni (caso b):
**`IAirportDirectory`** e `/api/reference/airports` nel nucleo, come `IAircraftTypeDirectory`; **`ConfirmDialog`** (§8.3) chiede al
server quando si apre (`onOpenChange`) e tiene spenta la conferma finché la risposta non c'è (`confirmDisabled`). ⚠️ L'eccezione
dichiarata al motore lista e form (§16.6) vale anche **lato server**: sei verbi scritti a mano per le leg, contati nella nota, e ogni
scrittura risponde con tutta la griglia rinumerata. `LegGrid` vive nel modulo e non è ancora nella galleria dei componenti: come un
modulo ci porta i suoi lo dice T20. Corretto nel design il tempo stimato a 2000 NM (5 h 00, non 4 h 40). Toccate §8.3, §16.6.

**Changelog 0.84** (16 set 2026, fase T6a di M2): **i tour esistono nel back office** — `fo_tours`, lo stato calcolato dalle date in
un solo posto (`TourState`), «pronto» con i problemi elencati campo per campo, nascondere ed eliminare, template, proiezioni. Nota
`decisions/2026-09-16-i-tour-nel-back-office.md`, tre risposte di Carmine in apertura. **(1) Un job del modulo riproietta i tour
rilasciati** (`TourReleaseJob`, ogni quarto d'ora): un tour pronto senza anteprima è dello staff fino al rilascio e di tutti dopo, e
nessuno lo salva in quel momento. ⚠️ È la **prima eccezione dichiarata** a «niente job di riconciliazione» di §16.4: non pubblica e non
scrive il tour, chiede solo all'interceptor di proiettarlo di nuovo (`ProjectionRefresh`, nel nucleo). **(2) T6 si divide** in **T6a**
(server, lista, impostazioni, azioni) e **T6b** (l'editor del corpo estratto dall'editor dei contenuti, montato come scheda
«briefing»). **(3) Gli aerei consentiti sono tipi più gruppi, senza la spunta «anche le varianti»** del design §1.5: in IVAO le varianti
sono livree e motori dello stesso tipo, e i tipi imparentati si mettono insieme con un gruppo. Tre estensioni di meccanismi (caso b):
`ProjectionContext` porta l'**orologio** dell'host (§9.7); `CrudOptions.DeletePolicy`, una policy che l'eliminazione chiede **in più**
della scrittura (§16.6); `ModuleDbContext` registra le **funzioni SQL** del nucleo (`LocalizedQuery`, `JsonQuery`), senza le quali la
ricerca su un campo tradotto di una lista di modulo rispondeva 500 — trovato dal test dei tour, c'era da T5. «Pronto» è
`PublishStatus.Published`, così la regola della bozza resta dell'interceptor. Toccate §9.7, §16.4, §16.6.

**Changelog 0.83** (16 set 2026, fase T5 di M2): **il primo modulo del build**, `IvaoHub.Modules.FlightOps` (chiave `flightops`), con
contesto, permessi `Tours.*`, profili e gruppi di aerei, impostazioni. Nota `decisions/2026-09-16-impostazioni-dei-moduli.md`, due
risposte di Carmine in apertura. **(1) I grant di `division.json → positionGrants` si ricordano uno per uno**: la riga
`positionGrants.seeded` tiene l'impronta di ogni grant applicato, così un grant portato da un modulo nuovo arriva anche a
un'installazione già avviata, e uno cancellato dalla schermata resta cancellato (prima era «una volta per installazione», e i grant
del FOD non sarebbero mai arrivati). **(2) Le impostazioni di un modulo sono un meccanismo del nucleo**: `IModule.Settings`
(`ModuleSettingsDescriptor`: tipo, valori di partenza, validatore, permesso), salvate in `hub_division_settings` alla chiave
`modules.{key}.settings` e servite a `/api/modules/{key}/settings` dietro il permesso sul dipartimento di base. **(3)** Il manifest
della SPA monta anche **rotte di staff** (`RouteDefinition.area`, `permission`, `validateSearch`), e il nucleo ha
`IAircraftTypeDirectory` con `/api/reference/aircraft-types` per il campo dei tipi. Toccate §9.7 (contratto `IModule`), §16.

**Changelog 0.82** (16 set 2026, fase T4b di M2): **gli award esistono**, e le preferenze dell'utente con loro. Nota
`decisions/2026-09-16-award-e-preferenze.md`, quattro risposte di Carmine in apertura. **(1) Il catalogo è del dipartimento**:
`hub_awards` è `IOwnedByDepartment` con i nuovi `Awards.View` e `Awards.Edit` (coordinator, assistant e advisor sul proprio
dipartimento), letto da ogni dipartimento; **assegnare resta `Awards.Assign`, globale**, e dà la coda e il registro. Chiarisce la
frase di §9.1 «per dipartimento/grant», che non diceva chi scrive il catalogo. **(2) La segnalazione propone l'award**:
`AwardSignalProjection` guadagna `AwardId` facoltativo e `cms_award_signals` la colonna `award_id`; una segnalazione in attesa
segue la riga, una gestita non si riscrive. **(3) Nessuna mail** al membro. **(4) Il membro non vede mai i suoi award nell'hub**:
li vede sul profilo IVAO, e l'hub tiene il registro di chi ha assegnato e perché. Tutto passa dal motore CRUD (§16.6), senza un
endpoint scritto a mano: assegnare da una riga della coda è creare un'assegnazione con `signalId`, che `BeforeSave` segna gestita
nello stesso salvataggio (indice unico su `signal_id`); scartare è un `PUT` dello stato; un award già ricevuto si ritira e non si
elimina. **Le preferenze** (`hub_user_preferences`, `/api/me/preferences/{key}`) hanno le chiavi dichiarate da
**`IModule.Preferences`**, composte come i permessi e chiamate `<modulo>.<nome>`. Toccate §9.1, §9.7, §16.4.

**Changelog 0.81** (16 set 2026, fase T4a di M2): **le righe di un modulo proiettano davvero**, e il buco trovato in T0 è chiuso.
`ModuleDbContext` mappa `cms_search_index`, `cms_calendar_entries`, `cms_award_signals` e `cms_media_uses` con la configurazione del
nucleo, **escluse dalle migrazioni del modulo**, e condivide le convenzioni del nucleo (`HubDbContext.ApplyConventions`); un test sul modulo
di prova l'ha visto fallire prima della correzione. Quattro decisioni prese nella fase, oltre a quanto la nota già diceva. **(1) T4 si
divide** in **T4a** (proiezioni dei moduli, più voci di calendario, file con scadenza) e **T4b** (award e preferenze), come la fase
prevedeva (Carmine, 16 set 2026). **(2) Un'entità che si proietta in un contesto senza le tabelle è un errore**, non più un salto
silenzioso: l'interceptor lancia. **(3) Una riga non pubblicata tiene i suoi usi dei file** e nient'altro (`ProjectionSnapshot.Unpublished`):
la regola «una bozza non proietta» restava nell'interceptor e avrebbe tolto il banner a un tour in preparazione, contro la nota §3.
**(4) Il motore della lista guadagna `CrudOptions.ToListPage`** (§16.6, caso b di `CLAUDE.md` §5: si estende il meccanismo): una pagina
di righe mappata in una volta, perché «sarà eliminato il …» accanto al file è un fatto degli usi dei moduli e non una colonna del file;
costa una query per pagina, mai una per riga. Minori: le voci di calendario di una riga si distinguono per `sequence` (indice unico
`source_module, source_id, sequence`); l'eliminazione a mano di un file che una riga di modulo usa ancora risponde
`errors.media.inUseByModule`, distinta da quella della pagina pubblicata che offre l'archivio. Toccate §9.7 (tabella `calendar_entries`),
§16.4, §16.6.

**Changelog 0.80** (16 set 2026, fase T1 di M2): **i confini dei FIR cambiano fonte**, un giorno dopo averla scelta:
`decisions/2026-09-16-i-confini-dei-fir.md`. Con la chiave vera si è misurato che **OpenAIP ha 108 airspace di tipo «FIR» in tutto il
mondo** — zero per Regno Unito e Spagna, uno per gli Stati Uniti, e fra gli altri anche ATS locali che FIR non sono — mentre la domanda
del nucleo («in quale FIR sta questo punto», §9.1) vale per rotte che vanno ovunque. La fonte diventa il **dataset di VATSpy**
(`Boundaries.geojson`, 1121 confini mondiali, CC BY-SA 4.0): **scaricato da un job e mai committato**, con attribuzione dove il dato
derivato si vede, solo i confini interi e non i settori, e `ref_firs` vuota — quindi proposta degli ATC ridotta agli aeroporti — se il
file non c'è. OpenAIP resta annotato come fonte possibile per le **altre** classi di spazio aereo, dove è ricco. La lezione, scritta
perché è la seconda volta in due giorni: **una fonte esterna si sceglie sui dati, non sulla sua documentazione**. Toccate §9.1, §9.7.

**Changelog 0.79** (16 set 2026, fase T0 di M2): **il modulo dei tour entra nel piano**. Il design `05-design-m2.md`, chiuso il 15
set 2026 dopo quattro giri di revisione con Carmine (PR #80), e le sei note di T0 portano qui le decisioni che il piano non aveva.
**(1) Il modulo** (`flightops`, sezione Tours, §9.2 riga 2): sette tipi di tour (in sequenza, libero, hub, in sequenza con partenza a
scelta, a distanza, `Open` componibile con obiettivo, filtri e regole di sequenza, contenitore con sottotour); lo **stato del tour si
calcola dalle date**, nessun job pubblica o chiude; template con sole impostazioni e regole; un tour con PIREP non si elimina, si
nasconde, e la chiusura non si anticipa sotto due finestre di report; una leg senza PIREP si elimina e le successive si rinumerano, con
PIREP si ritira; tempo stimato facoltativo, calcolato a ogni lettura; regole con **parametri** (le soglie dei controlli stanno nelle regole,
non nelle impostazioni) e regole congelate sul PIREP; limiti giornalieri, callsign, aereo e rating **bloccano l'invio**; validazione con
code unica e per tour, suggerimento dalla soglia, **nessuno valida i propri PIREP, superadmin compreso**; contestazione che **non blocca**
le leg successive; chiarimenti; ban; **un award per tour**, segnalato e mai assegnato da solo; controlli automatici che **suggeriscono
dalla prima stagione**; il registro disciplinare non si cancella mai (tour e leg restano archiviati, tracce e piani vanno via dopo 13 o 25
mesi). **Mai punti né classifiche** (Carmine, 15 set 2026): tolte da §9.2 e §13. **Le Virtual Airlines sono rimandate**, e **lo storico dei
tour non si importa** (§15.2d chiusa: il sistema entra in uso nel 2027). **(2) Scope per risorsa e interessato** (nota
`2026-09-15-permessi-su-una-riga-e-chi-ha-interesse`, §6.3, §16.2): un grant può valere su una riga sola (`resource_scope`), e una risorsa
nega all'interessato i permessi che il catalogo segna, anche al superadmin — l'unica eccezione al «bypassa ogni policy». **(3) I contatti
hanno le risposte** (nota `2026-09-15-contatti-con-risposte`, §9.1): fili con riferimenti a oggetti dei moduli e partecipanti in più; si
risponde dall'hub, niente mail in ingresso; la contestazione si apre con una proiezione nella transazione del PIREP. **(4) La mappa**
(nota `2026-09-15-la-mappa`, §8.3): MapLibre 6 e una mappa di base del mondo **fino allo zoom 7 (179 MB, misurati)** ospitata dall'hub;
`img-src` guadagna `blob:`; componente `RouteMap`. **(5) Due fonti esterne** (nota `2026-09-15-meteo-e-confini-dei-fir`, §9.1, §9.7):
il meteo da NOAA con ripiego su IVAO e VATSIM, e i confini dei FIR da OpenAIP (CC BY-NC 4.0, attribuzione; pagina legale da leggere a
mano). **(6) Token personali e contratto dell'agente del validatore** (nota `2026-09-15-token-personali-e-agente-del-validatore`, §6.3,
§9.7, §16.10): un token vale solo per la sua `audience` e ricostruisce i permessi di adesso; il contratto si versiona in
un'intestazione, non nell'indirizzo; l'app Python la adatta Claude dopo T19 (Carmine, 15 set 2026); la licenza di Navigraph è
verificata solo in parte, e prima di distribuire l'app si scrive a Navigraph. **(7) File della media library con scadenza** (nota
`2026-09-15-file-con-scadenza`, §9.1, §16.4): le righe dei moduli dichiarano gli usi con `IProjectable`, e un job del nucleo elimina i file
con tutti gli usi scaduti; le immagini le collega al tour chi modifica il tour. **(8) ⚠️ Trovato leggendo il codice**: `IProjectable`
**non proiettava le righe di un modulo** (il contesto del modulo non ha le tabelle delle proiezioni e l'interceptor saltava in silenzio);
si corregge in T4 mappando quelle tabelle nei contesti dei moduli, escluse dalle loro migrazioni (§9.7, §16.4). **(9) L'editor delle leg a
tabella** è un'**eccezione dichiarata** al motore lista e form (§16.6), con il componente `LegGrid`; il terzo componente nuovo di M2 è
`MessageThread`. **(10) Le fasi** T1–T21 in `06-piano-implementazione-m2.md` parte C. Toccate §6.3, §8.3, §9.1, §9.2, §9.7, §10, §13,
§14, §15, §16.

**Changelog 0.78** (14 set 2026): **vIPI è l'estensione ATC dell'hub e i due condividono i dati senza
copiarli**: `decisions/2026-09-14-dati-condivisi-con-vipi.md`, decisa con Carmine. **(1) Due database, non
uno**: un database unico esporrebbe i dati di un'app a una falla dell'altra e legherebbe i rilasci di due
app con versioni diverse di EF. **(2) Un padrone per ogni dato**, che è l'unico a scriverlo: l'hub per
persone, permessi, contenuti e moduli; vIPI per aeroporti curati, settori, SOP e archivio delle sessioni
ATC. **(3) Letture attraverso viste `v_share_`** con un utente MariaDB dedicato di sola lettura; mai
scritture incrociate; l'API HTTP resta il ripiego. **(4) Integrazione opzionale del nucleo**, accesa da
`division.json`: nessun modulo nomina vIPI e l'hub funziona senza. **(5)** Il primo consumatore è il
controllo della copertura ATC dei tour, che legge l'archivio delle sessioni ATC di vIPI. Riapre in parte
`2026-09-13-staccarsi-da-vipi.md` (l'hub legge dati di vIPI); M5 resta sospeso. Toccate §2.5, §9.7,
§15 punto 2.

**Changelog 0.77** (13 set 2026, notte): **l'ordine dei moduli cambia**, dopo il confronto di Carmine
con lo staff di IVAO: `decisions/2026-09-13-ordine-dei-moduli.md`. **(1) Tours, Training, Eventi**:
M2 è il modulo dei tour (`flightops`), M3 Training, M4 Eventi; `05-design-m2.md` diventa il design dei
tour; il deploy su staging resta in M2; `ivao-booking` si spegne con M4. Sostituisce l'ordine del 1° set
2026. **(2) Nessun altro modulo per ora**: `specialops` resta segnaposto senza milestone, i
dipartimenti restano come sono. **(3) Coordinator e assistant del dipartimento di base hanno tutte le
funzioni del modulo** (FOD, TD, ED), con i grant a una posizione da `division.json → positionGrants`
come già deciso; che cosa fanno gli advisor lo decide il design di ogni modulo. **(4) La collaborazione
resta, ma chi collabora non cancella**: cancellano coordinator e assistant del dipartimento di base; si
precisa nel design degli eventi. **(5) Due agenti su due PC**: una proposta nella nota §3.5, da decidere
prima che parta il secondo modulo. Toccate §9.2, §13.

**Changelog 0.76** (13 set 2026, notte): **le due dashboard personali**, la nota che il piano 0.59
metteva all'apertura di M2: `decisions/2026-09-13-le-dashboard-a-tutto-schermo.md`, decisa con Carmine.
**(1) Un meccanismo solo**: `/me` e `/staff` sono righe `Dashboard` di blocchi Data, come le dashboard
dei dipartimenti; i blocchi rispondono per chi guarda; **il registro dei widget sparisce** (§9.7: i
moduli registrano blocchi Data e basta). Le compone il web team e valgono per tutti: nessuna scelta per
persona. **(2) Una dashboard occupa tutto lo schermo**, con una barra compatta al posto di titolo,
descrizione e breadcrumb, e vale per tutte, dipartimenti compresi. **(3) Una griglia a tessere libere**:
la larghezza di un blocco (`span`, sei misure su 12 colonne) sta nell'envelope accanto a `column`;
l'editor sposta le tessere e le ridimensiona **con una maniglia e con un selettore**, tutti e due subito.
**(4) Tessere alte uguali per riga**, con un massimo e il contenuto che scorre. **(5) `/staff`** mostra ciò
che aspetta me (pagine da approvare, contatti, documenti da rivedere), le mie bozze, il calendario interno,
i miei dipartimenti e poi i riquadri dei moduli; **`/me`** parte con il solo saluto. Le fasi stanno nella
parte B di `06-piano-implementazione-m2.md`, prima del modulo Events. Toccate §8.1, §8.2, §9.7, §13.

**Changelog 0.75** (13 set 2026, notte): **H2**, la forma in codice di «a cura di» multiplo che la
nota `moduli-non-subordinati-ai-dipartimenti` §3.3 lasciava «da confermare nel design di M2»: l'insieme
dei dipartimenti di una riga di modulo è una **maschera di bit** in una colonna, con il bit di ogni
dipartimento scritto a mano e mai derivato dall'ordine dell'enum; **`IOwnedByDepartment` resta
l'unica interfaccia** (due membri con un default) e l'unico handler chiede «uno dei dipartimenti della
riga»; i **contesti dei moduli derivano da `ModuleDbContext`**, che applica lo stesso filtro globale di
`HubDbContext` (prima i moduli non ne avevano); **`division.json → modules`** passa da acceso/spento a
un oggetto per modulo con `enabled` e `baseDepartment`, e il dipartimento di base lo rimettono sulla
riga il motore CRUD e l'interceptor. Dettagli in `06-piano-implementazione-m2.md`.

**Changelog 0.74** (13 set 2026, sera): **M2 si apre con i prerequisiti** della nota
`moduli-non-subordinati-ai-dipartimenti` (§13), in tre fasi H1–H3 scritte nella parte A di
`06-piano-implementazione-m2.md`; la parte B (il modulo Events) segue la nota sulle due dashboard e
`05-design-m2.md`. **Deciso con Carmine**: il soggetto «posizione» di un grant (§6.3) si indica con
**dipartimento + uno o più livelli** (coordinator, assistant, advisor, membro), non con il codice della
posizione — regge quando IVAO rinumera le posizioni, e chi lascia il ruolo perde il permesso da solo.
Il seed è `division.json → positionGrants`, applicato una volta.

**Changelog 0.73** (13 set 2026, sera): **le decisioni prese scrivendo G19 e G20**, dove il testo
della 0.72 e il codice si sono scostati; i dettagli sono nelle sezioni «Fatta» di
`04-piano-implementazione-m1.md`. **(1) Approvazione (G19)**: nessuna versione candidata separata — una
pagina `Ready` è la **candidata di sé stessa**, perché il server rifiuta ogni scrittura finché aspetta;
la coda è un filtro della lista con una voce «Da approvare» nella barra laterale, e il blocco Data col
conteggio aspetta M2. **(2) Raccolte (G20)**: la raccolta è la vecchia categoria con un **elenco** sul
contenuto (`collections_json`, la colonna `category` resta fino a un contract); **tutte le raccolte sono
lette da tutti i dipartimenti** (`ISharedForReading`, come media e link), perché una pagina TD sceglie
le guide AOD per nome; nei corpi dei blocchi la proprietà **resta `category`**, così nessun corpo
salvato o pubblicato va riscritto, e le schermate la chiamano raccolta. **(3) L'indice derivato**
`cms_content_references` si scrive alla pubblicazione; le pagine pubblicate **prima** di G20 non ci
sono finché qualcuno non le ripubblica (il sito non è online, e la cancellazione di un file continua a
guardare anche le versioni pubblicate). **(4) Un file sostituito** (deciso con Carmine): l'indirizzo è
`/media/{id}/{impronta}/{nome}`, `immutable` per un anno; la risposta pubblica di una pagina porta
l'impronta di ogni file che mostra, così dopo la sostituzione la pagina mostra subito il file nuovo
senza ripubblicarla; l'indirizzo senza impronta, o con un'impronta vecchia, resta valido e si rivalida
(ETag), quindi niente di già stampato si rompe e niente resta vecchio.

**Changelog 0.72** (13 set 2026): **staccarsi da vIPI e centralizzare i contenuti**, due richieste
che Carmine ha portato dopo essersi confrontato con lo staff di IVAO, decise con lui domanda per
domanda. **(1) vIPI** (`decisions/2026-09-13-staccarsi-da-vipi.md`, che sospende la nota del 7
settembre): **M5 esce dalla roadmap** senza data; il sito ha **un link ad `atc.it.ivao.aero`**, che è
una voce di menu; l'hub **non consuma nessuna API** di vIPI; **cade il confine documentale** di §9.4
e un documento dell'hub è di qualsiasi natura. Il modulo **`atc` esce dai moduli obbligatori**, che
diventano tre, e rinascerà **opzionale** quando l'ATC avrà logica sua. **La G14 tiene ciò che è
generico** — archiviato e sostituito, «in vigore dal», data di revisione con l'avviso, piè di pagina
con la stampa, i blocchi Frequency Table e Coordination — e **perde ciò che è ATC**: il tipo SOP/LoA,
le due posizioni, ICAO, FIR e l'AIRAC. La pila #59–#64 si mergia com'è e la rimozione è una fase dopo
il merge, expand/contract. **(2) I contenuti centralizzati**
(`decisions/2026-09-13-contenuti-centralizzati.md`): **una schermata per tipo di oggetto, non per
dipartimento** — `/staff/content` per pagine, news, documenti e template, `/staff/links`,
`/staff/media` — con dipartimento e tipo come filtri, e le voci del menu del dipartimento che ci
portano già filtrate; chi vede tutto sono WD, HQ e **chi riceve un grant su ogni dipartimento**. **Le
pagine si approvano**: un terzo stato `Ready` che fotografa una **versione candidata**, un permesso
nuovo **`Content.Approve`** tenuto da Director e Web e dai grant — **non** dal coordinator del
dipartimento —, chi lo ha pubblica direttamente, e quali `kind` lo richiedono sta in `division.json`.
**News, documenti e template si pubblicano dal dipartimento**. **`/news` e `/documents` restano
indici generali** e le pagine **tirano** i contenuti per **raccolta**, un vocabolario per
dipartimento che allarga la categoria: un documento sta in più raccolte e quindi in più pagine,
senza una tabella di collocazioni che costringerebbe il server a leggere le `props`. **Media e link
dichiarano `ISharedForReading`**: si scelgono da tutti, si gestiscono dal proprietario. Confermato
da Carmine anche l'ultimo punto: un documento AOD entra in una pagina TD **perché la pagina TD elenca
la raccolta AOD**, e non perché l'AOD lo infila (§4 della nota). **Seconda passata**, lo stesso giorno: una pagina
**pronta è in sola lettura** finché non la si ritira dalla revisione (l'editor salva da solo); chi
approva vede un **riepilogo per sezione** e una coda con il conteggio, e la versione ricorda chi
l'ha approvata; **togliere una pagina non si approva**; un **indice derivato alla pubblicazione**
dice quali pagine elencano quale raccolta e quali media usano, così un media usato altrove **si
archivia e non si cancella**; media e link **si aggiornano sul posto** (lo stesso logo con l'SVG
nuovo), con l'indirizzo che cambia insieme al file perché `/media` è `immutable`; **il menu passa
da WD e HQ**, con la posizione proposta dal dipartimento e confermata da chi approva. Le vecchie
rotte `/staff/{dept}/…` si tolgono senza redirect: il sito non è online. **L'indirizzo di una pagina
si compone e non si scrive** (nota §3.7): gerarchia fino a **tre livelli**, «sotto quale pagina» da
un albero più l'ultimo pezzo generato dal titolo nella lingua principale, anteprima con il controllo
di occupato e di parola riservata, un indirizzo per pagina e non per lingua; **il primo livello lo
creano solo WD e HQ**; chi approva **corregge** indirizzo e voce di menu invece di rimandare
indietro; un indirizzo cambiato dopo la pubblicazione lascia un **301 automatico**; news e documenti
hanno l'indirizzo generato. **(3) I moduli non appartengono ai dipartimenti**
(`decisions/2026-09-13-moduli-non-subordinati-ai-dipartimenti.md`): eventi, tour e training sono
**sezioni a sé** anche nel back-office (`/staff/events`, `/staff/tours`, `/staff/training`), e
`IModule` non dichiara più un dipartimento. **Chi può fare che cosa** si stabilisce **estendendo i
grant**: il soggetto è un VID **oppure una posizione** (dipartimento + livello), con i valori
iniziali da `division.json` e le modifiche da `/staff/admin/permissions`. Una riga di modulo ha
**«a cura di» obbligatorio e multiplo** — l'ED coordina, un altro dipartimento collabora — e quel
campo **decide i permessi**: il SOD non tocca gli eventi degli altri. Ogni modulo ha un
**dipartimento di base sempre presente** — gli eventi sempre dell'ED, i tour sempre del FOD, i training sempre del TD —, gli
altri si aggiungono in collaborazione, e l'ED gestisce tutti gli eventi con il permesso sul proprio
dipartimento; il dipartimento di base sta in `division.json` (`modules.<key>.baseDepartment`), non
nel codice. Si estende **l'unica** `IOwnedByDepartment` a un insieme,
senza un secondo ramo nel handler. Le **widget delle dashboard di dipartimento sono blocchi Data dei
moduli**, sempre live e filtrati su chi guarda. Eventi e **sessioni di training sono pubblici** nel
calendario. `AtcModule` lascia il posto a un **modulo finto nei soli test**. Nessun codice ancora: le fasi si scrivono
dopo il merge della pila.

**Changelog 0.71** (12 set 2026, sera): **il blocco interattivo usato davvero.** Carmine ha scaricato
le linee guida, le ha date a un altro agente con un suo prompt («una pista 09/27, un pallino con
accanto IIVAO, circuito sinistro, finale a 3 NM con una tacca per miglio») e ha portato indietro il
risultato insieme a quello dello stesso prompt senza istruzioni. Il frammento scritto con le linee
guida **le rispettava tutte**; quello libero era più ricco e **nell'hub non sarebbe entrato** (pagina
intera, font da Google, tavolozza sua, una lingua). Le due cose che non tornavano non venivano dalle
regole — il prompt chiedeva insieme un circuito sinistro e una virata a destra, e la partenza non era
disegnata come fase — ma il confronto ha insegnato abbastanza da decidere cinque cose, tutte con
Carmine e tutte sulla PR #64: **(1)** le linee guida hanno una **sezione di stile** — un mestiere per
ogni variabile di colore e quattro colori al massimo, tratti e testo **in proporzione alla larghezza
del `viewBox`** invece di una tela fissa, i controlli sotto il disegno, 8–15 secondi per un circuito,
le **convenzioni di un disegno d'aeroporto**, una striscia di valori ammessa, e che cosa fare di una
richiesta che si contraddice; **(2)** **le cose vietate si denunciano da sole** — il guscio ascolta
`securitypolicyviolation` e `window.onerror` e li manda alla pagina, che li mostra **solo allo staff**;
scartato il controllo del codice al salvataggio, perché un'euristica che grida al lupo si impara a
ignorare; **(3)** il codice può arrivare **da un file del computer**, letto nel browser e mai caricato
— l'opzione (B) resta scartata — e una **pagina intera è rifiutata da tutte e due le strade**;
**(4)** **un'anteprima locale** generata dallo stesso guscio (`/embed/preview`, un download, mai una
pagina del sito), e le linee guida dicono le due strade per vedere un frammento prima di pubblicarlo
— una bozza, o quel file — e **vietano il `HUB` di ripiego** nel frammento, che nasconderebbe proprio
l'errore di un guscio assente; **(5)** **l'elenco di ciò che manca a `v0.2.0-m1`**, proposto in 0.68,
**è confermato** da Carmine («l'elenco mi torna»); restano da decidere dentro o fuori la
pubblicazione programmata e il blocco interattivo. Trovati per strada e corretti: in sviluppo
**`/embed` tornava `index.html`** perché mancava da `BACKEND_PATHS` — la stessa trappola di `/media`,
trovata allo stesso modo —, **il guscio prometteva un font che non può caricare** (ora `system-ui`), e
un test d'integrazione era **verde per la ragione sbagliata** (un VID che un'altra classe crea come
superadmin, con una posizione inesistente).

**Changelog 0.70** (12 set 2026): **il blocco interattivo**
(`decisions/2026-09-12-il-blocco-interattivo.md`), chiesto da Carmine con il caso d'uso scritto per
intero — creo un documento, scarico le linee guida, le do a Claude, incollo il codice, e chi legge
vede l'animazione — e deciso da lui su tre domande: **(C)** un endpoint che serve il frame e non un
`srcdoc`, la sezione che **si chiude** in stampa («un banner non serve a nulla»), un **permesso
dedicato**. I due casi d'uso che definiscono il perimetro sono «si legge e sotto si vede» e «si vede
che cosa succede secondo le scelte»; il confine è che il widget è interattivo **dentro la sua
scatola** — non cambia il testo intorno, non ricorda niente, non ha un indirizzo che porti a una
scelta. Cinque decisioni: **(1)** il codice sta nell'**envelope** (`source`, accanto a `renderMode` e
`frozen`) e non in `props`, perché con (C) il server deve leggerlo e dentro `props` non guarda mai —
tetti di 64 KB a blocco e 256 KB a pagina, controllati dal walker che non sa che cosa sia; **(2)** un
endpoint solo, `/embed/{contenuto}/{versione}/{blocco}`, immutabile e cacheato per un anno sul
pubblicato e `no-store` sulla bozza, che passa dall'**unico** authorization handler; la risposta
porta i **suoi** header (`default-src 'none'`, `sandbox allow-scripts`, `frame-ancestors 'self'` al
posto del `DENY` della pagina); **(3)** il **guscio è il contratto**, una risorsa compilata
nell'assembly, e le linee guida — `/embed/guidelines`, dietro il permesso — lo **citano dentro di
sé**, così il documento e ciò che descrive non possono divergere; **(4)** le linee guida impongono
due lingue, tastiera, `prefers-reduced-motion`, 360 px, niente rete, e portano l'esempio della
**pista 09/27 con il circuito sinistro**; **(5)** `Content.EmbedCode`, e la barra dei componenti
**non elenca** un blocco che chi compone non può usare — mentre un blocco che il template vieta
resta visibile e disabilitato, perché è un fatto della sezione e non del lettore. Due cose emerse
disegnando: l'editor scrive un campo che non è una proprietà (una `textarea` sotto il form, via lo
stesso `onEnvelope` di `renderMode` e `column`), e il renderer non sa in che pagina sta, quindi
l'indirizzo del frame arriva da un **contesto** che la schermata fornisce, come già fa per il chrome
dell'editor. Il registry passa a **30** blocchi. Branch `m1/interactive-block`.

**Changelog 0.69** (12 set 2026): **gli header di sicurezza**
(`decisions/2026-09-12-gli-header-di-sicurezza.md`), nati dalla scelta di Carmine sul blocco
interattivo — «ti direi C, e prepara un piano per mettere una CSP» — e fatti **prima** del blocco,
perché il motivo per cui quel frame sarà servito da un endpoint è proprio la CSP di questa pagina, e
costruire prima l'endpoint avrebbe voluto dire scoprire dopo se la CSP era possibile. **Il fatto da
cui parte tutto: l'hub non mandava nessun header di sicurezza** — nessuna CSP, nessun `nosniff`,
nessun `Referrer-Policy`, nessun `X-Frame-Options`. Non un difetto introdotto: una cosa mai passata
per nessuna fase, mentre M0 aveva costruito CSRF, proxy fidati e HSTS. Ora **un file solo**,
`config/security.json`, letto da **due** server: ASP.NET in produzione (`SecurityHeaders.cs`, un
`Use` calcolato all'avvio) e la **preview di Vite**, che è ciò contro cui gira la suite smoke — così
tutti e 62 quei test girano sotto la policy vera invece che sotto niente. Due cose **misurate** e non
decise a tavolino: `script-src 'self'` basta, perché l'`index.html` costruito non ha un solo script
inline; e `style-src` ha bisogno di `'unsafe-inline'`, perché con `'self'` il browser blocca tre
applicazioni di stile dai bundle di React e di Atmosphere — `style-src-attr` non aiuta, Chrome
attribuisce a `style-src` anche gli stili scritti via CSSOM, ed è così che React ne scrive uno. Lo
sviluppo ha una policy più larga (Vite inietta un modulo e apre un web socket), scritta accanto a
quella stretta con il perché. Niente nonce, niente hash, niente `report-uri`: al posto dei rapporti
c'è `e2e/security.spec.ts`, che **guarda la console** e fallisce su una violazione — l'unico modo in
cui quel guasto si denuncia, perché un foglio di stile bloccato non fa fallire nessuna asserzione.
⚠️ C'è un interruttore nel file, e la ragione è il piano §2.5: la produzione si raggiunge via FTP e
non c'è una shell, quindi una direttiva che rompe un'installazione vera deve potersi togliere senza
ricompilare. Sette test nuovi (quattro e2e, due di integrazione, un Vitest che tiene insieme
l'allowlist degli `embed` e `frame-src`). Branch `m1/security-headers`.

**Changelog 0.68** (12 set 2026): **il tag `v0.2.0-m1` cambia significato** — Carmine, dopo aver
chiuso la Parte 7 della scheda: «il tag non lo rilasciamo ancora, vorrei che la 0.2 significasse
editor di documenti e news pronto». Non è più «M1 è costruita e la scheda è stata riseguita»: è una
soglia di prodotto, e ciò che la milestone ha costruito resta comunque scritto in §13 e nel piano di
implementazione. **La scheda `tools/demo-m1.md` e la sua gemella italiana sono aggiornate al 12
settembre**: la Parte 7 è riscritta sull'editor di oggi — annulla e ripeti da tastiera, proprietà
applicate mentre si scrive, autosalvataggio, anteprima che dice la verità, trascinamento fra sezioni,
finestra di pubblicazione con changelog e AIRAC, le comodità del 10–12 settembre e l'otto-fondi del
colore — il documento operativo entra nella Parte 2 (dove serve, perché la sua tesi è «nessuna entità
nuova»), e la Parte 3 conta **29** blocchi e otto sfondi. ⚠️ **Che cosa manchi perché l'editor sia
«pronto» è una proposta, non una decisione**, e va confermata da Carmine: (1) la scheda riseguita da
capo; (2) l'interruttore «da rivedere» nella lista dei documenti, che oggi ha il filtro e non il
comando; (3) il **gruppo richiudibile** nel generatore di form (decima estensione), perché lo stato
vuoto di un campo opzionale occupa più spazio del campo — è la cosa che si vede di più aprendo un
form lungo; (4) la stampa guardata su carta e la tipografia delle schermate dense guardata a occhio;
(5) **da decidere se dentro o fuori**: la pubblicazione programmata (nota del 9 settembre, tre
domande aperte) e il blocco di codice interattivo chiesto il 12 settembre. Fuori di sicuro: le righe
della libreria senza impronta.

**Changelog 0.67** (12 set 2026): **il sito ha un colore**
(`decisions/2026-09-12-il-sito-ha-un-colore.md`, quattro idee su otto proposte, decise da Carmine:
«fai 1–4»). Il censimento che le ha fatte nascere: il pacchetto `@ivao/atmosphere-brand` porta
**dieci famiglie di colore** e l'hub ne usava **due** — `atmos` sulla barra, sul piè di pagina e su
due fondi, `fuselage` per tutto il resto. (1) **I titoli tornano del colore del testo**: la regola
base di Atmosphere dipinge h2–h6 in `fuselage-400`, cioè ogni titolo di sezione del sito e ogni
intestazione del back-office a ≈ 3,2 : 1 su bianco — basta per h2 e h3 come testo grande, **non
basta** per h5 e h6. È il **terzo** override di Atmosphere, e le linee guida dicono che un terzo
override è una decisione: una riga (`color: var(--foreground)`), fuori da ogni layer perché una
regola senza layer batte `@layer base`, contro una passata su 72 schermate. (2) **Il fondo `accent`
smette di essere grigio** — `ocean-50` nel chiaro, `ocean-900` nello scuro: era `fuselage-250`, e nel
tema scuro era `fuselage-700`, **lo stesso colore di `muted`**. (3) **`aurora` è l'ottavo fondo di
sezione** (`product-aurora-dark`), costruito come i tre scuri dell'11 settembre — porta `.dark`,
quindi ciò che gli sta sopra legge chiaro per costruzione; `aurora-mid`, più verde, lascerebbe il
testo secondario a 2,3 : 1 e non si prende. **§16.C cambia di nuovo**: i fondi sono otto. (4)
**L'accento sta sui grafici e mai sotto una parola**: un insieme chiuso di quattro famiglie
(`brand`, `ocean`, `aurora`, `artifice`) e una proprietà `accent` su `hero`, `cardGrid`, `iconGrid` e
`timeline`, disegnata sull'icona, su un filetto e su una barretta, con `brand` come valore
predefinito — nessuna pagina già scritta cambia. La regola non è prudenza: un grafico deve stare a
3 : 1, una parola a 4,5 : 1, e l'arancio del brand non ci arriva sul nuovo fondo azzurro. **Nessun
colore libero**, di nuovo, e nessun posto dove scrivere un tricolore. **Trovato sulla strada e
corretto**: il numero di un passo di `timeline`, 12 px nella pastiglia, misurava **4,15 : 1** su un
fondo scuro e 3,96 : 1 su quello azzurro — falliva AA anche prima di oggi, su ogni fondo scuro e su
`muted`; ora è del colore del testo, perché quel numero è il segnaposto del passo e non testo
secondario, e `contrast.spec.ts` porta un `timeline` così che lo dica da sé la prossima volta. Non
fatte, e scritte nella nota: il distintivo che dice qualcosa, pagina e scheda invertite, la famiglia
d'accento in `division.json`, il colore sui dati vivi. Branch `m1/site-colour`, sopra
`m1/media-dedupe`; **375 Vitest, 58 smoke, 306 .NET unit**, le 172 di integrazione alla CI.

**Changelog 0.66** (12 set 2026): **due immagini identiche caricate nella stessa libreria sono un
file solo** (`decisions/2026-09-12-due-immagini-identiche.md`, decisa da Carmine: «procediamo con le
immagini identiche»). Era **(c)**: nessuna colonna diceva che cosa c'è dentro un file. Ora
`cms_media.sha256` — calcolata da `MediaStorage.SaveAsync` nello stesso passaggio della copia —
con un indice per dipartimento; un caricamento che trova nel **suo** dipartimento una riga viva
con la stessa impronta risponde **quella riga, `200` invece di `201`**, e il file appena scritto
viene tolto. La libreria lo dice con un avviso; il selettore dell'editor sceglie il file e tace.
Mai attraverso i dipartimenti (visibilità e `alt` sono loro), mai due righe su un file solo (la
cancellazione conta chi lo nomina). Le righe di prima non hanno impronta e non la ricevono.
Migrazione additiva `AddMediaSha256`; nessun componente e nessun endpoint nuovo. Branch
`m1/media-dedupe`, sopra G14 per non far litigare due snapshot EF.

**Changelog 0.65** (12 set 2026, notte): **G14 costruita**, i cinque passi dell'ordine di lavoro in
cinque commit sullo stesso branch, tutto come la sezione G14 di `04-piano-implementazione-m1.md`
diceva, con quattro cose decise strada facendo e scritte lì: (1) **la pubblicazione chiede** —
`ConfirmDialog` (§8.3, quarto dell'elenco chiuso) **esteso** con campi e con una conferma non
distruttiva invece di una seconda finestra scritta accanto: la riga di changelog che ogni versione
poteva portare da M0 e non aveva mai avuto una casella, e il ciclo AIRAC su un documento; l'elenco
dei componenti non cresce. (2) **I giorni di un documento si leggono come giorni** (`dayOf`): il
server scrive una mezzanotte senza fuso e `new Date()` formattata in UTC era il giorno prima a est
di Greenwich. (3) **Il job scrive attraverso il change tracker** — il test di architettura non
ammette aggiornamenti in blocco oltre l'interceptor — e il prezzo, una versione di riga mossa sotto
chi edita alle tre e mezza di notte, è accettato e scritto. (4) **I due blocchi ATC sono nel cassetto
Data, sottogruppo `atc`, ma di tipo Content**: righe scritte dal redattore, niente risolto dal server.
Trovato e corretto sulla strada: **una riga nuova salvata con «Salva bozza» veniva fermata dalla
guardia** («lasciare la pagina?») perché la navigazione al suo indirizzo avviene dentro il
salvataggio — il giro e2e non l'aveva mai incontrato, parte sempre da un template. Il tag
`v0.2.0-m1` resta in attesa della scheda.

**Changelog 0.64** (12 set 2026): **G14 aperta**, dopo il merge delle PR #57 e #58 su `main`
(«mergia e poi vai di G14»). Il design della prima passata sta nella sezione G14 di
`04-piano-implementazione-m1.md`, scritto prima del codice come la nota del 10 settembre chiedeva.
Due scelte prese lì e non nella nota, da contestare se non convincono: **Archived e Superseded sono
due colonne** (`retired_at`, `superseded_by_id`) e non valori nuovi di `PublishStatus` — un
documento ritirato resta pubblicato e leggibile, con l'avviso in cima e il link al successore, e
niente deve insegnare al query filter o alla ricerca un terzo stato; e **le posizioni sono un campo
suggerito e aperto** (ICAO e FIR invece si scelgono da elenco), perché l'API IVAO non sincronizza le
posizioni e una tabella inventata sarebbe peggio di un campo. In §9.3 e §9.4 il documento
operativo è una **specializzazione** di `Document`, non un `kind`: `NoSecondContentEntity` resta il
test che lo dice. Il tag `v0.2.0-m1` **non è stato messo**: aspetta la scheda riseguita da Carmine.

**Changelog 0.63** (11 set 2026, notte): **sette comodità dell'editor**, proposte guardandolo e
scelte da Carmine (la 6, i pezzi riutilizzabili, no). (1) **La lingua dell'anteprima**: IT / EN
accanto alle larghezze; ogni valore tradotto letto dentro l'editor la segue
(`PreviewLocaleContext` sotto `useLocalized`) e ogni campo tradotto apre su quella scheda — prima
il sito era in inglese, il form apriva sull'italiano e quello che si scriveva non si vedeva. (2)
**Doppio clic** su un blocco o una sezione: scelto, e il cursore nel primo campo del pannello.
(3) **Canc** elimina, **⌘D** duplica, **Esc** lascia: gli stessi comandi della targhetta, fuori
da un campo. (4) L'oggetto scelto è **portato in vista** sulla pagina. (5) **Duplica sezione**,
dalla targhetta e dall'outline: copia subito dopo, identificatori nuovi, senza chiave. (7) **Il
selettore di file carica** nella libreria del dipartimento — dallo stato vuoto e sotto la griglia,
con la stessa chiamata della schermata della libreria, passata al generatore come `uploadMedia`;
quello che si carica è scelto. Non riapre la scelta di G1 «un posto solo da cui un file entra»: la
chiamata è una, offerta da un posto in più. (8) **Bozza | Pubblicato** sull'anteprima: la versione
pubblicata disegnata dallo stesso renderer senza picking, o «non ancora pubblicata».

⚠️ **Verificato, e da decidere: due file identici caricati sono due righe e due file.** Non c'è
hash né controllo sul nome: ogni upload salva sotto un nome nuovo (`Guid`) e crea una riga. Una
deduplica vorrebbe una colonna `sha256` (migrazione additiva), il calcolo all'upload — i primi
byte già si leggono per riconoscere il formato — e una risposta «c'è già, eccolo» che restituisce
la riga esistente. È (c): mezza pagina prima del codice, se Carmine la vuole.

**Changelog 0.62** (11 set 2026, sera): tre richieste di Carmine mentre compone. **Le sezioni si
annidano fino a quattro livelli**, non tre: «una sezione in una sezione in una sezione in una
sezione». `MaxDepth` passa a 4 nel validatore, e l'editor offre «Aggiungi riga» fino al terzo livello
compreso — dall'outline e dalla targhetta — così l'ultimo consentito è il quarto; il 10 settembre la
riga era offerta solo al primo livello, «una riga dentro una riga è rumore», e la pratica ha detto il
contrario. **Il selettore di file porta alla libreria**: dove chiede di caricare un file «nella
libreria media del dipartimento», c'è il link per andarci — anche quando la libreria non è vuota,
sotto la griglia. L'indirizzo viaggia sulla query (`meta.libraryHref`), perché la query è la sola
cosa della libreria che raggiunge il selettore attraverso il generatore di form. **Due cose viste in
uno screenshot**: la targhetta della prima sezione stava a cavallo del bordo dell'anteprima, che
ritaglia, e usciva tagliata a metà — ora sta dentro l'aria della sezione; e fra gli sfondi la
pastiglia «foto» era una riga nera in diagonale che si leggeva come un divieto, «nessuno» un punto
bianco su fondo bianco — ora i due che non sono un colore hanno un glifo: un cerchio barrato e una
foto. **Poi, sempre la sera: anche i blocchi si trascinano sulla pagina, e fra sezioni diverse.**
Un blocco scelto ha il grip sulla targhetta; mentre lo si trascina compaiono gli stessi slot dei
componenti della barra, in ogni sezione non bloccata, e lo si lascia dove si vuole — la sua colonna,
un'altra, un'altra sezione (`moveBlockTo`). Il renderer riceve `BlockDraggable` dal contesto di
picking come riceve `Sortable` per le sezioni; un blocco a cui l'editor non risponde comandi (una
sezione bloccata) non ha grip. **La strada da tastiera** è un selettore «Sezione» nelle proprietà del
blocco, accanto a «Colonna»: lo sposta in fondo alla prima colonna della sezione scelta. In più, un
campo di ricerca in cima alla barra dei componenti, e barre di scorrimento sottili nei due pannelli
laterali. **E un blocco in cui non è scritto niente si disegna come segnaposto**: un titolo appena
aggiunto non disegnava nulla e sembrava perso; ora, finché è vuoto, la pagina mostra al suo posto
un riquadro tratteggiato con l'icona, il nome e «compilalo nel pannello a destra», che sparisce
alla prima cosa scritta. «Vuoto» lo decide lo schema (`isBlank`): i campi che portano contenuto —
parole, un file, una data, una lista — tutti non scritti, qualunque impostazione sia scelta; un
blocco Data non è mai vuoto, perché disegna una risposta o il suo stato vuoto. Il visitatore, che
non legge mai una bozza, non lo vede mai.

**Changelog 0.61** (11 set 2026, sera): **i comandi stanno anche sull'oggetto, nella pagina.**
Chiesto da Carmine con G15 appena costruita: aggiungere e togliere sezioni, e togliere un blocco,
**dalla pagina** e non solo dall'outline; e nell'outline capire, quando una sezione è divisa in
colonne, «dove va cosa». Riapre il punto 2 della nota del 10 settembre
(`2026-09-10-che-cosa-fa-il-pagebuilder-di-hq.md`), che aveva tenuto i comandi nel pannello perché
il renderer non deve mettere su chrome da editor. **La risposta è la stessa del 9 settembre:** il
chrome esiste solo attraverso il contesto di picking, che sul sito pubblico è `null`. Il contesto
porta `actions` — l'editor risponde con ciò che il template permette, la pagina disegna esattamente
quella lista — e `onAddSection`; la cosa scelta porta una **targhetta** con il nome e i comandi
(sposta su e giù, duplica ed elimina su un blocco; sposta su e giù, aggiungi riga ed elimina su una
sezione — «le sezioni già posizionate le vorrei poter spostare a mano»), e in fondo alla pagina
c'è «Aggiungi una sezione» come una colonna vuota offre un blocco. Le regole del template — niente su
una sezione bloccata, niente eliminazione di una obbligatoria — sono lette in un posto solo e
valgono per outline e pagina insieme. **L'outline elenca una colonna alla volta**, ognuna col suo
nome, una lista ordinabile per colonna; per conseguenza «sposta su/giù» muove un blocco **dentro la
sua colonna** — prima scambiava posti nella lista senza che sulla pagina si muovesse niente — e un
blocco lasciato su uno di un'altra colonna non si muove, come già un drop fra due sezioni. E una
**riga si sposta fra le righe della sua sezione**: prima `moveSection` muoveva solo il primo livello
e le frecce su una riga nell'outline non facevano niente. Costruito lo stesso giorno, sulla PR #58
di G15. **E le sezioni si trascinano sulla pagina** («a mano nel senso di trascinabili»): il
contesto di picking porta due componenti in più, `SortableGroup` intorno ai fratelli — le sezioni
della pagina, o le righe di una sezione — e `Sortable` intorno a una di loro, che restituisce dove
attaccare il nodo, lo stile che lo muove e la presa; la presa è un **grip sulla targhetta** della
sezione scelta, così cliccare l'aria di una sezione la sceglie e basta. Lo stesso `DndContext`
della barra dei componenti sente il rilascio, e distingue le due cose che vi si trascinano con una
collision detection che guarda solo il proprio genere — un componente sopra una sezione non le è
«sopra», né una sezione sopra uno slot. Le frecce restano, e sono la strada da tastiera.

**Changelog 0.60** (11 set 2026): **l'editor che risponde**, fase **G15**, decisa da Carmine con
davanti il page builder di va.ivao.aero e il nostro editor uno accanto all'altro. Nota
`decisions/2026-09-11-l-editor-che-risponde.md`; perimetro e ordine in `04-piano-implementazione-m1.md`,
fase G15. **Viene prima di G14** (il documento operativo), perché è ciò che si sta collaudando adesso.

Cinque cose, quattro delle quali non toccano il server: le **proprietà di un blocco si applicano
mentre si scrive** (settima estensione del generatore di form, `onChange` su valori validi, via il
pulsante «Apply»); **annulla e ripeti** con `Ctrl/⌘+Z` e `Shift+Z`, che non agiscono dentro un campo,
con **coalescenza** per chiave — una frase scritta è un passo, non venti — e cinquanta passi;
**trascinare un componente dalla barra fra due blocchi**, con dnd-kit che c'è già e un `DropZone`
portato dal contesto di picking, così il renderer non importa dnd-kit e il pubblico resta inerte; e
**l'anteprima mobile vera**: misurato, a 390 px una sezione a due colonne ne disegnava ancora due da
167 px, perché `md:grid-cols-2` guarda la finestra. La nostra anteprima era finta come la loro; con
le container query di Tailwind 4 sulla radice del renderer non lo è più, senza iframe.

La quinta, l'**autosalvataggio della bozza**, è l'unica che tocca il DB, e ha tre decisioni dentro:
**dieci secondi** di pausa e all'uscita, mai su una riga nuova, mai se non è cambiato niente; la
versione della riga **esce dal form** dei metadati, che altrimenti verrebbe rimontato mentre
qualcuno scrive; e l'audit dell'autosalvataggio è la **(B)**: una riga `autosaved` con i campi
cambiati e **senza il corpo** (~200 byte invece di due copie del corpo), mentre «Save draft» premuto
a mano e «Publish» restano auditati per intero. Scelta per il DB condiviso con vIPI (§2.5), e perché
della bozza di dieci secondi fa nessuno chiederà la storia. Si chiude così anche il punto 3 della
nota del 10 settembre (`2026-09-10-che-cosa-fa-il-pagebuilder-di-hq.md`).

**Changelog 0.59** (11 set 2026): **le due dashboard personali hanno una data** — si progettano
**per prime in M2**, prima di `05-design-m2.md`. Decisione di Carmine, presa mentre collaudava
l'editor.

Fino a oggi nessuna milestone le nominava. **`/me`** compone i widget che i moduli registrano, ma il
nucleo ne registra uno solo (`welcome`): il «cosa posso fare oggi» di §8.1 si riempie coi moduli. La
**dashboard personale da staffista** non esiste: `/staff` è una porta verso la dashboard del primo
dipartimento raggiungibile, lasciata così l'11 settembre «finché non si progettano le sue sezioni»
(`decisions/2026-09-11-la-barra-laterale-i-sottomenu-e-il-carattere.md`).

**Perché proprio all'apertura di M2:** Events è il primo modulo che registra widget per `/me` (i
prossimi eventi a cui sono iscritto, le mie prenotazioni). Se la forma della dashboard si decidesse
dopo, quei widget nascerebbero in una forma da rifare. La parte staff è una schermata nuova, quindi
caso (c): **una nota di design** in `decisions/` su tutte e due, poi il piano aggiornato, poi il codice.

Che cosa la nota deve chiudere:

- **`/me`**: quali sezioni, chi ne decide l'ordine (fisso, o scelto dalla persona), e che cosa vede
  chi non ha ancora niente (nessuna iscrizione, nessun training);
- **`/staff`**: quali sezioni personali (per esempio ciò che aspetta me — bozze, contatti arrivati,
  richieste — e i miei dipartimenti), e se sono **widget dello stesso registry**: `WidgetDescriptor`
  porta già un `Department?` che nessuno usa. ⚠️ Una seconda macchina per comporre schermate l'ha già
  scartata la dashboard di dipartimento (§9.3), e lo stesso vale qui;
- **il rapporto con `/staff/{dept}`**: il tasto Staff punta già a `/staff`, quindi quando la pagina
  esiste ci porta senza essere toccato.

Toccate §8.1, §8.2 e §13.

**Changelog 0.58** (11 set 2026): **una sezione può stare su tre fondi scuri**, e mentre si compone
si vede com'è divisa. Nota `decisions/2026-09-11-la-sezione-si-vede-com-e-divisa.md`, chiesta da Carmine
con davanti il page builder di va.ivao.aero.

**Riaperta e cambiata una convenzione di §16.C**, chiusa il 6 settembre: gli sfondi di una sezione
erano **quattro** (`none`, `muted`, `accent`, `image`) e ora sono **sette** — si aggiungono `brand`,
`deep` e `dark`, i tre fondi scuri della tavolozza di va.ivao.aero, presi dai token di Atmosphere
(`atmos-700` è esattamente il loro #0D2C99). Ognuno è disegnato **nel tema scuro**, quindi quello
che un blocco ci scrive sopra si legge per costruzione; misurato, e il blu del marchio ha avuto
bisogno di un grigio secondario più chiaro (3,50 : 1 prima, 4,88 dopo). **Il colore libero no**: è
l'unico pezzo loro non preso, perché un colore scelto a mano non può promettere che il testo si legga
— la ragione per cui gli sfondi erano un insieme chiuso resta intera.

**Mentre si compone**, ogni colonna di una sezione è tratteggiata e una colonna vuota dice «+ Aggiungi
qui»: sceglierla manda lì il prossimo componente della barra di sinistra. Prima un componente finiva
**sempre nella prima colonna**. Il visitatore non vede niente di tutto questo: è lo stesso contesto di
picking del 9 settembre, che sul sito pubblico non esiste. Il trascinamento dalla barra alla colonna
resta il punto 3 aperto del 10 settembre.

**Changelog 0.57** (10 set 2026): **un documento pubblicato dirà di sé**, e due richieste restano
sul tavolo. Nota `decisions/2026-09-09-il-documento-dice-di-se.md`, scritta perché nessuna delle tre
vivesse solo in chat.

**Deciso: il piè di pagina di un documento** sta **alla fine**, sempre lì, e chi edita sceglie solo
se mostrarlo. Dice chi ha pubblicato, quando, e — facoltativo — il **ciclo AIRAC**. Metà esiste già:
`cms_content_versions` porta `version`, `changelog`, `published_at` e `published_by` da sempre, e il
servizio di pubblicazione li scrive a ogni giro. L'AIRAC è **una colonna sulla versione**, non sulla
riga: è una proprietà di quella pubblicazione. ⚠️ E **non** è il ciclo AIRAC di vIPI, che §9.3
scartava: qui è un'etichetta facoltativa, non un meccanismo di release. Non costruito.

**Parcheggiate**: la **pubblicazione programmata** — che è (c), con tre domande aperte, e il cui
esempio (un evento) tocca il design di M2 — e la **stampa dei soli documenti**, che è piccola e ha
dentro una trappola: `tabs` e `accordion` nascondono testo, e su carta devono essere aperti.

**Changelog 0.56** (10 set 2026): **una sezione contiene righe**, e due comandi si scelgono
guardando invece che scrivendo. Nota `decisions/2026-09-10-che-cosa-fa-il-pagebuilder-di-hq.md`, nata
guardando il page builder di HQ nel browser di Carmine.

⚠️ **La riga non è un modello nuovo: era già nostro e non l'aveva mai acceso nessuno.** `MaxDepth` è
3 dal M1, il renderer disegna una sezione annidata dentro il contenitore di larghezza del genitore,
`templateDiff` le confronta per `parentKey` e `clampColumns` ricorre. Mancava solo che `addSection`
sapesse mettere qualcosa **dentro** — e infatti nessuna delle dieci pagine e dei template seminati
annida. Avevamo costruito tre livelli, li validavamo, li disegnavamo, e l'editor ne offriva due.

Che cosa compra: la sezione porta la **cornice** — lo sfondo, l'aria, la larghezza — e ogni riga
dentro porta le **proprie colonne**. Una sola fascia di colore può tenere due colonne e poi tre, che
prima voleva dire due sezioni e quindi due fasce.

**Sfondo e colonne escono dal form** e diventano pastiglie e diagrammi applicati al clic
(`SectionFrame`): sono le due cose di una sezione che si giudicano a occhio, e un form che tenesse un
valore vecchio disferebbe la scelta al primo «Applica». Restano nel pannello e non sopra la sezione
come fa HQ, perché il nostro renderer è **lo stesso del sito pubblico** e non deve mettere su chrome
da editor.

⚠️ E il censimento di §2.3-ter va letto con una correzione: **il page builder di HQ non è una tela.**
Misurato nella loro pagina — nessuna libreria di trascinamento, zero elementi in posizione assoluta.
È un albero ordinato Sezione → Riga → Blocco dove il trascinamento riordina. La «tela drag & drop»
che il piano aveva scartato come «il pezzo più costoso» non esiste nemmeno da chi l'aveva ispirata.

**Changelog 0.55** (9 set 2026): **una pagina si compone guardandola.** Il canvas drag & drop era
stato scartato in una riga (§2.3-ter); Carmine ha chiesto di riaprirla, la nota
`decisions/2026-09-09-comporre-una-pagina-guardandola.md` ha messo le due strade a confronto, e lui
ha scelto la **(A)**: l'anteprima diventa la superficie di composizione.

Si clicca un blocco nella pagina disegnata e si aprono i suoi campi, con la pagina che resta sotto
gli occhi. E con essa **la pagina stessa è diventata una selezione**: i metadati non sono più un
modulo sopra l'editor — misurava 1182 px in una finestra da 950, con la pagina e i pulsanti sotto la
piega — ma le proprietà della pagina, nello stesso pannello. La barra è in cima e appiccicata, e
`Save draft` invia il form da fuori con `form="…"`. La pagina che si compone comincia a 466 px invece
di 1588. **Il modello dei dati non cambia di una riga**: niente coordinate, niente dimensioni sui
blocchi, i template continuano a significare quello che significavano, il responsive e la stampa
restano gratis.

⚠️ E c'è un patto che vale la pena scrivere in §16, perché è il prezzo di avere **un renderer solo**
per il pubblico e per l'editor: l'interattività è un contesto che vale `null` e che **il percorso
pubblico non monta**. Non un flag da spegnere: una cosa che nella pagina di un visitatore non esiste.
Il primo test del pezzo asserisce esattamente quello, ed è quello che non si allenta.

⚠️ Due obiezioni del piano contro la tela sono cadute e la nota le registra: comporre da telefono non
è un requisito (si compone da PC o tablet), e `locked` conserva il suo significato anche su una tela.
Resta in piedi il costo vero, che da fuori non si vede — **un blocco oggi non ha una dimensione** — e
la (B) resta aperta se la (A) non basta.

**Changelog 0.54** (9 set 2026): **M2 si divide in due**, e la ragione non è tecnica.

Il piano metteva nella stessa milestone il **primo deploy su staging Plesk** e il **modulo Events**.
Il deploy era già in attesa delle risposte A9 di Ivao.It (§15.2c); adesso si aggiunge che **chi
materialmente carica su Plesk non è disponibile** (detto da Carmine il 9 set 2026). Due attese
diverse sullo stesso pezzo, e nessuna delle due dipende da noi.

Quindi M2 procede **dal modulo**: design, tabelle `evt_`, schermate, permessi. Il deploy resta nella
milestone e ne è la seconda metà, da fare appena si sciolgono i due nodi — non si sposta a M3, perché
il pacchetto va provato su Plesk prima che ci siano tre moduli sopra.

⚠️ Quello che si perde ad aspettare va scritto, o si finge che sia gratis: fino al primo deploy vero
**non sappiamo se il pacchetto self-contained gira su quella macchina** — la CI lo costruisce e i
test girano su una MariaDB 11.4.10 vera, ma Passenger, il document root, i privilegi dell'utente DB e
il `sql_mode` di quel server non li ha ancora visti nessuno. È il rischio n.1 di §11.3 e resta
aperto, più a lungo di quanto il piano prevedesse.

**Changelog 0.53** (9 set 2026, terza esecuzione della demo): tre difetti, e due di essi sono
decisioni.

**L'ora si scrive come in aviazione**, dappertutto: **24 ore**, `Z` per lo zulu, `LT` per l'ora
locale, e la **data solo dove non c'è già** — nella griglia lo dice il quadrato, nella lista
l'intestazione del giorno, e resta nell'agenda, che è una lista che corre in avanti e non ha né
l'uno né l'altra. Una riga legge `14:00Z (16:00 LT)`. È una riga sola di codice perché `useMoment` è
l'unico posto che formatta un istante — che è la ragione per cui esiste.

⚠️ **La seconda deroga ad «Atmosphere così com'è»** (§4, §16.C), e va contata: la loro `Select` dà al
popup l'altezza del **trigger**, quindi la lista è alta una riga qualunque cosa contenga — misurato,
46 px per righe da 30. Non è gusto come il grigio: è un controllo che mostra una voce di quattro e
non dà al lettore modo di sapere che ce ne sono altre. Una regola in `index.css` restituisce al
popup l'altezza della sua lista, limitata da quella disponibile sullo schermo. **Le deroghe sono
due, e vanno tenute due.**

⚠️ E un difetto che nessun test poteva vedere, perché vive nella cucitura dello sviluppo: in dev la
SPA e il backend sono **due server su due porte**, e `/media/{id}/{name}` non era fra i percorsi
inoltrati — quindi ogni immagine era un `<img>` che puntava a `index.html`. Ora l'elenco dei percorsi
del backend è un file solo (`web/backendPaths.ts`), il proxy nasce da lì, e un test lo difende. Con
lui erano rotti anche `/sitemap.xml` e `/robots.txt`.

**Changelog 0.52** (9 set 2026): **un campo suggerito può chiedere al server** — la **nona**
estensione del generatore di form, e chiude il difetto che il changelog 0.51 apriva.

`onSuggestSearch` è una funzione che il form chiama con il nome del campo e quello che ci si sta
scrivendo, dopo trecento millisecondi di pausa. Il generatore non sa che cosa farne: la schermata la
riceve e rifà la sua domanda con `q`. Nel menu quel testo diventa la ricerca delle pagine e dei link,
che il server già sa fare su titolo e slug — quindi **zero endpoint nuovi**, e il tetto di cento
righe smette di essere un tetto perché non è più l'elenco intero a dover stare in una pagina.

⚠️ È opt-in: un form che non passa la funzione filtra in memoria come prima, ed è quello che vuole
un elenco corto. Un test lo tiene fermo, perché il rischio di un'estensione così è che tutte le
schermate comincino a fare richieste senza che nessuno lo abbia chiesto.

**Changelog 0.51** (9 set 2026): **i template di un dipartimento hanno una schermata**, che è
l'ultimo dei sei difetti di rifinitura elencati dal rapporto di chiusura di M1.

⚠️ **E un difetto nuovo, che la decisione dell'8 settembre ha creato e che va deciso**: l'indirizzo
di una voce di menu offre **cento pagine**, una richiesta sola, e adesso che il campo *decide* invece
di *suggerire*, la pagina numero centouno è un indirizzo che non si può scegliere — mentre la casella
dice «qui non corrisponde niente», che non è vero. Trovato dal giro completo, che su un banco con 120
pagine non trovava più `/start`. La strada giusta è **il campo che cerca sul server** — la nona
estensione del generatore di form, quindi una decisione — e sta scritta in
`decisions/2026-09-08-dove-puo-portare-una-voce-di-menu.md`.

§9.4 del design M1 e §2 di `CLAUDE.md` dicevano già di chi sono i template — Director, Assistant
Director, WM, AWM e, sul proprio dipartimento, coordinator e assistant coordinator, con
`Content.ManageTemplates` — e nel back-office non c'era **niente**: tenuti fuori dalla lista dei
contenuti di proposito, offerti dal picker solo per farne una pagina, e l'unico modo di aprirne uno
era scriverne l'indirizzo. Adesso `/staff/<dip>/templates` è la lista generica con il filtro
rovesciato, l'editor è **lo stesso** dei contenuti (un template è una riga di `cms_contents`, e un
secondo editor sarebbe esattamente ciò che §9.3 esiste per impedire), e un pulsante ne crea uno.

Tre cose decise mentre si faceva, e scritte qui perché sono scelte e non dettagli:

- **il `kind` si sceglie prima**, accanto al pulsante, perché decide quali campi il form disegna e un
  form che si ridisegna sotto le mani di chi lo compila è peggio;
- **quante righe sono nate da un template si legge sulla sua schermata e non come colonna della
  lista**: una colonna sarebbe una richiesta per riga, e `DataList` disegna una query sola. È anche
  dove serve — davanti a chi sta per modificarlo;
- **niente endpoint nuovo**: il conto è la stessa lista filtrata per `templateId`, letta per il suo
  `total`. Gli endpoint a mano restano otto.

⚠️ La regola vera resta del server, come sempre: `ExtraWritePolicy` chiede `Content.ManageTemplates`
sull'entità **dopo** che il payload le è stato applicato, quindi «creare un template» è già rifiutato
a chi non può cambiarne uno. Nessuno lo aveva mai provato perché nessun client lo aveva mai chiesto —
i template si seminavano soltanto — e adesso un test di integrazione lo prova.

**Changelog 0.50** (9 set 2026): **il tema scuro ha il suo grigio**, e con esso la prima deroga a
«Atmosphere così com'è» (§4, §16.C). Nota `decisions/2026-09-09-il-grigio-dei-testi-secondari.md`.

Atmosphere ribalta ogni colore di testo per il tema scuro tranne `--muted-foreground`, che resta
fuselage-500 in tutti e due: un grigio scuro su bianco fa 5,89 : 1 e su `#12131b` fa **3,14 : 1**,
sotto il 4,5 : 1 che AA chiede a 12 e 14 px. **Una riga** in fondo a `web/src/styles/index.css` lo
porta a fuselage-400 nel solo tema scuro — 5,66 : 1 — e il tema chiaro non si muove.

⚠️ Perché una deroga e non una passata sulle nostre schermate: **quel token lo usano anche i
componenti di Atmosphere**, 24 volte nel loro bundle. Riscrivere le nostre 72 occorrenze ne
lascerebbe 24 illeggibili che non raggiungiamo. La deroga è **una** e va tenuta tale: si scrive qui,
sta in un posto solo, e un test la difende.

⚠️ Il punto delicato è **dove** sta la riga: il foglio di Atmosphere si carica dopo le utility di
Tailwind, quindi in fondo a `index.css` e non prima — misurato in un browser, come già era servito
per `hidden sm:block`. `e2e/contrast.spec.ts` misura ogni testo secondario visibile di nove schermate
in tema scuro e fallisce se la riga sparisce o smette di vincere.

**Changelog 0.49** (9 set 2026): **nell'indice di ricerca finisce solo prosa**, e la regola diventa
strutturale invece che scritta.

§16.C e `CLAUDE.md` §4 vietavano già «nessuna stringa che non sia prosa dentro `props`». Il divieto
non ha funzionato: `hero` non l'ha seguito, e nessuno poteva accorgersene finché uno snippet non ha
contenuto prosa vera — «… quattro semplici passi. `left muted` Prima di tutto…», che sono `align` e
`tone`. Adesso l'estrattore indicizza **solo i valori dentro una mappa tradotta**: la prosa in un
blocco è `Localized`, un'enumerazione è una stringa nuda e un URL pure. Il server continua a **non
conoscere nessuno schema** (design M0 §5.3), che era il vincolo. Nello stesso punto la prosa perde il
Markdown, perché uno snippet non deve leggersi con gli asterischi.

⚠️ Due conseguenze da tenere. La prima: «la prosa in un blocco è sempre `Localized`» **non era vera**
— `logoWall.items[].name` e `testimonial.author` sono nomi propri, scritti una volta perché uguali in
ogni lingua, e da oggi non si cercano più; renderli tradotti è una migrazione di props, cioè una
decisione a sé. La seconda: **non esiste una reindicizzazione**, e non si costruisce per questo — le
righe già scritte si aggiornano quando qualcuno le salva.

**Changelog 0.48** (8 set 2026, **G13**, seconda esecuzione della demo): due decisioni, e la seconda
è la più stretta che questo prodotto abbia preso su un campo.

**Una riga si modifica dalla lista** (deciso da Carmine, nota
`decisions/2026-09-08-modificare-da-una-lista.md`, opzione 2): la lista generica disegna un controllo
in una cella per **tre soli tipi** — numero, booleano, enumerazione — e mai per un testo tradotto o un
file, che hanno bisogno del form. Nessun verbo nuovo: la cella rilegge la riga e la riscrive, quindi
il `rowVersion` risponde 409 a chi ha salvato nel frattempo esattamente come dal form. La schermata
deve darle un modo di salvare, o il controllo non compare: due condizioni, o su una lista senza
salvataggio si vedrebbe un campo che non fa niente.

**Una voce di menu porta solo dove il sito possiede qualcosa** (deciso da Carmine, nota
`decisions/2026-09-08-dove-puo-portare-una-voce-di-menu.md`): una pagina di `cms_contents` — **anche
bozza** —, una schermata dell'applicazione, o un link **in uso** di `cms_links`. Nient'altro, e il
campo nel form non è più libero: quello che si scrive cerca nell'elenco, non è un valore.

⚠️ Il motivo non è il menu, ed è la ragione per cui questa è una regola e non un suggerimento: **ogni
indirizzo che esce dal sito vive in una tabella sola.** Un menu che accetta qualunque URL è un sito
con indirizzi sparsi dentro; con questa regola, spostare il forum è una riga di `cms_links` e il menu
la segue. La regola sta **sul server** come tutte le altre (§16.6): il campo chiuso nel client è una
comodità, e una comodità non è una regola. Costa una costante scritta a mano in due posti — le
schermate del router, che il contratto non può portare — e i test che la tengono ferma.

**Changelog 0.47** (7–8 set 2026, **G13**, dopo che Carmine ha eseguito la demo): due difetti trovati
usando, e tre decisioni — il segno di un dipartimento, l'avviso a quattro stati, e il vocabolario dei
tipi di evento.

**Il soffitto di visibilità vale anche per le immagini**, ed è lo stesso `VisibilityCeiling` del
changelog 0.29 — non un secondo controllo. Un file arriva nella libreria visibile allo staff
(diventa pubblico perché qualcuno lo dice, non per essere arrivato), quindi un'immagine caricata e
messa in una pagina era staff-only, la pagina usciva lo stesso e il visitatore vedeva un'immagine
rotta: l'indirizzo di un file che non può vedere risponde 404, ed è giusto. Ora la pubblicazione
**rifiuta** — non ripara, perché pubblicare una pagina non deve rendere pubblico un file di
nascosto — e lo dice con il percorso della proprietà, come per una traduzione mancante. Vale per
i tre modi di nominare un file: il corpo, la copertina di una news e il file di un documento.
`BlockDocumentWalker` sa dire quali file mostra un documento, con i nomi delle proprietà presi da
`JsonQuery`, l'unico posto che già li conosceva.

**Il logout non ridisegnava la pagina** perché il bootstrap non è solo una query: la radice lo carica
una volta e lo passa come **contesto** del router, ed è quella copia che l'header, la sidebar e le
guardie leggono. Invalidare una query non rifà un `beforeLoad`. Un solo posto lo dice adesso —
`sessionChanged` — e lo usa anche la risposta al 401.

**Il generatore di form ha imparato la settima cosa**, regola (b): `slugFrom`, un campo che si
propone da un altro. §12 del design M1 ne prevedeva cinque, G11a ha fatto la sesta e questa è la
settima — il numero da riportare alla chiusura di G13 è **sette**, e la ragione dello scarto è che
due le ha chieste l'uso, non i blocchi. Segue il titolo finché il campo contiene esattamente ciò che
è stato proposto, e smette per sempre appena qualcuno ci scrive: un indirizzo sopravvive alla pagina,
e uno che si riscrive sotto le dita di chi lo sta scrivendo sarebbe peggio di uno da scrivere a mano.

**I tipi di evento del calendario sono un vocabolario di divisione** (deciso da Carmine l'8 set
2026, nota `decisions/2026-09-08-tipi-di-evento-di-divisione.md`): `cms_calendar_kinds`, servita dal
motore CRUD in **modalità globale** — quella che i grant usano da M0 — letta con `Calendar.View` e
scritta con `Calendar.ManageKinds`, che è **globale** e quindi appartiene per costruzione ai ruoli
che raggiungono ogni dipartimento. Non sono le categorie, che restano per dipartimento.

⚠️ Due conseguenze da non perdere. Il `kind` di una voce **non è più testo libero**: il validatore
chiede al vocabolario, ed è l'unico validatore dell'hub che interroga il database — una voce che un
modulo proietta non passa da quel DTO e resta libera. E il vocabolario viaggia in **`/api/me`**,
perché una chip su un calendario pubblico deve dire la parola e il colore e un visitatore non può
leggere `/api/calendar-kinds`. Il colore è una colonna: un colore scelto accomuna due tipi che vanno
insieme, un hash no.

**«Cosa manca per pubblicare» è una domanda al server, non un calcolo del client.** Le regole della
pubblicazione stanno in un posto solo; il client che se le ricalcolasse sarebbe la seconda copia, e
la seconda copia è quella che invecchia (§16.E, regola (b)). Quindi
`GET /api/content/{id}/publish-problems` fa gli stessi controlli senza scrivere niente, e la
schermata li disegna. ⚠️ È il **quarto** verbo a mano appeso a un gruppo `MapCrud` — §16 chiede che
ognuno sia giustificato, e questa è la giustificazione. Non è un CRUD a mano: quelli restano **zero**.

**L'avviso a quattro stati è il quinto componente dell'elenco chiuso** (§8.3), chiesto da Carmine e
scritto **con la riga nel piano**, che è la condizione che il piano di implementazione poneva.
`Notice` più `useNotice()`: lo stesso avviso come riquadro e come conferma in un angolo, una tabella
sola di quattro toni, e la conferma che l'editor deve a chi clicca (richiesta 6) è il suo primo
cliente. `ProblemAlert` resta dov'è.

**Niente icone per i dipartimenti: la sigla è il segno** (deciso da Carmine). Erano nove scudi
identici. Ragione: un fork non-IVAO riscrive comunque l'enum `Department`, quindi una mappa
«dipartimento → icona» vivrebbe nel perimetro IVAO e gli costerebbe lavoro, e la sigla è già
l'identificatore che lo staff usa. ⚠️ Il segno **non** entra nell'elenco chiuso di §8.3: non prende
props, si monta solo nello slot di un'icona, e nasce dai dati. Il quinto componente dell'elenco
resta quello che Carmine ha chiesto — l'avviso a quattro stati — e va scritto lì quando si fa.

**Changelog 0.45** (7 set 2026): **M1 è chiusa.** Il conto contro la previsione di design M1 §12 —
6 tabelle / 3 aree di permessi / 5 estensioni del generatore / 4 componenti custom / 1 endpoint a
mano — è **6 / 3 / 6 / 4 / 7**: tre esatti, uno spiegato (la sesta estensione del generatore l'ha
chiesta *scrivere un template*, non i blocchi), e uno che ha insegnato qualcosa.

⚠️ **§16 va letta con una metrica diversa, ed è l'unica correzione che questa chiusura chiede.**
«Endpoint scritti a mano» contava la cosa sbagliata. Dei sette di M1, **cinque sono dichiarati nel
testo del design** e semplicemente non erano stati contati (l'upload multipart e il file servito da
disco di §2, le due preferenze della famiglia `/api/me/…` di §5.2); i due che nessuno aveva previsto
sono `sitemap.xml` e `robots.txt`, che non sono endpoint dell'applicazione ma due file che il server
produce. E **nessuno dei sette è un CRUD scritto a mano**: i primi tre pendono da un gruppo
`MapCrud` con `options.MapCreate = false`, cioè il motore fa lista, dettaglio, modifica e
cancellazione e la mano scrive solo il verbo che il motore non può fare — la regola (b) di §16.E
applicata, non aggirata.

Da M2 i numeri da portare nel rapporto di chiusura sono quindi **due**:

- **CRUD scritti a mano: 0** — è questo che deve restare zero, ed è ciò che §16.6 protegge davvero;
- **verbi a mano appesi a un gruppo `MapCrud`** — oggi tre, e ognuno va giustificato nella PR.

La revisione §16.E su tutto il codice di M1 è in `decisions/2026-09-07-m1-checklist.md`: zero tabelle
`*_translations`, un solo authorization handler, zero `fetch` a mano, **zero liste e zero form non
generati** (che M0 non poteva ancora dire: aveva tre eccezioni), quattro componenti custom e sono i
quattro previsti, zero SMTP fuori dal servizio notifiche, zero riferimenti fra moduli. ⚠️ Due voci
della checklist vanno riformulate per M2 e la nota dice come: la domanda sulle FK fra contesti non ha
ancora un caso vero — c'è un solo `DbContext` — e quella sui componenti custom va distinta fra pezzo
condiviso e pezzo di una schermata, che finora si è fatto a memoria.

**Changelog 0.44** (7 set 2026, **deciso da Carmine**): **vIPI entra nell'hub in due tempi**, e la
decisione sta in `decisions/2026-09-07-vipi-dentro-l-hub.md`, scritta dopo aver **misurato i due
repository** invece di ricordarli. Il quadro è migliore di come §9.2 lo lasciava: vIPI è già su
**MariaDB** sullo stesso server (`itivao_atc`, 48 migrazioni dedicate), è già progettata per essere
montata (`AddVipiModule`/`MapVipiModule`, identità dell'host per **mappatura di claim** e non per
codice), e **Blazor Server dietro questo Plesk funziona in produzione da agosto**. L'ostacolo è uno
solo ed è di versioni: un processo ha **una sola** versione di EF Core, l'hub è su EF 9 + Pomelo 9
(Pomelo non ha una build per EF Core 10) e il MariaDB di vIPI vive **solo** sul ramo net8/EF 8/Pomelo
8. La terna che servirebbe — `net10 + EF 9 + Pomelo 9` — è quella che l'hub esercita da nove fasi, e
farla nascere è lavoro **nel repository di vIPI**. Quindi: **oggi il proxy** (`/services/vsop`
inoltrato alla vhost `public_atc` che gira già, più una voce in `cms_menu_items`, che da G8 è una
tabella), **in M5 il montaggio** quando quel ramo esiste ed è provato dalla sua suite. ⚠️ Corretto
anche un refuso interno: §2.3 e §9.5 dicevano **M4**, §13 e §9.2 dicono **M5**, e vale M5.

**Changelog 0.43** (6 set 2026, **correzione di Carmine il giorno stesso**): la proposta scritta in
0.42 — un grant che conferisce un **livello** — è **scartata**, ed è utile dire perché.

Serviva l'opposto. Gli esempi sono «i CH gestiscono i training del TD ma nient'altro» e «il FOD
inserisce le rotte di un evento ma non le postazioni da aprire»: si autorizza qualcuno su **una
capacità precisa**, e un livello è un pacchetto che non si può stringere.

E la buona notizia è che il meccanismo c'è già: un grant è **un permesso più un dipartimento**, che è
il caso d'uso che §6.3 scrive da sempre. Quello che serve non è codice nuovo ma **due regole di
design**, entrambe scritte in `decisions/2026-09-06-autorizzare-su-un-pezzo-di-un-altro-dipartimento.md`:

- **La granularità sta nel catalogo del modulo.** Una capacità che ha senso delegare a un altro
  dipartimento **ha un nome suo** (`Training.AssignTrainer` accanto a `Training.Edit`). Ci si accorge
  al design del modulo, non il giorno del grant.
- **E una capacità delegabile è una riga sua, con la sua area.** Lo impone la spina dorsale: la
  guardia dell'interceptor chiede `<Area>.Edit` **per tipo di entità**, quindi permessi per *campo*
  non esistono e non vanno inventati. «Il FOD scrive le rotte ma non le postazioni» significa due
  entità, non due colonne — e da lì la scelta, che è di M2, se quelle righe appartengano all'evento
  (e serva un grant) o al FOD (e non serva).

Resta valida di 0.42 solo la parte del **difetto**: un grant non fa ancora raggiungere il
dipartimento, e la correzione entra in G8. Nessuna fase nuova: `GrantKind.Level` non si costruisce.

**Changelog 0.42** (6 set 2026, **decisioni di Carmine**): due, e la seconda è un difetto trovato
rispondendo alla prima.

- **La dashboard di dipartimento è a blocchi**, non a widget: una riga di `cms_contents` per
  dipartimento (`kind = Dashboard`), seminata da un template di sistema e modificata nell'editor che
  esiste già. Il criterio non è tecnico ma di libertà: **la base e i tool li dà chi costruisce
  l'hub, la gestione è del dipartimento**, e con i widget la seconda metà vorrebbe un secondo editor
  di disposizione. I widget restano ciò che sono, le tile della dashboard **personale** `/me`; un
  modulo che vorrà mettere qualcosa sulla dashboard di un dipartimento registrerà un **blocco Data**.
  Si costruisce dentro **M1/G8** (`decisions/2026-09-05-dashboard-di-dipartimento.md`).
- ⚠️ **§6.3, un grant non fa raggiungere il dipartimento su cui è dato.** Verificato leggendo il
  codice: `HubClaims.BuildIdentity` scrive i claim `dept` **solo dalle posizioni staff**, e su quei
  claim si reggono il global query filter e il filtro di dipartimento di ogni lista. Chi riceve un
  grant su un altro dipartimento apre la riga se ne conosce l'id, ma **la lista gli esce vuota** e le
  righe `Visibility.Department` restano nascoste. Il test di F8 provava il dettaglio e mai la lista.
  La correzione entra in **G8**, perché è ciò che rende vera la visibilità decisa per la dashboard.
  ⚠️ La seconda parte di questa voce — un grant che porta un **livello** — è stata **scartata lo
  stesso giorno**: vedi il changelog 0.43 qui sopra. Serviva l'opposto di un pacchetto.

**Changelog 0.41** (6 set 2026): **G7 di M1 ha costruito i contatti e il servizio notifiche**, e
due decisioni di Carmine cambiano una riga ciascuna di questo piano.

- **§11.4 (GDPR), «dati IVAO minimi (niente email se non serve al modulo)»: adesso serve.** Il
  servizio notifiche è il modulo che ne ha bisogno, quindi l'indirizzo del profilo IVAO — lo scope
  `email` era già chiesto al login e il dato veniva buttato — si conserva in `hub_users.email` **per
  la coda e per nient'altro**. Nessun DTO lo espone, e un test di architettura
  (`NoDtoCarriesAnEmailAddress`) è ciò che lo rende un fatto invece di un'intenzione. La regola non
  cambia: resta «il minimo indispensabile», con un'eccezione che ha un motivo scritto
  (`decisions/2026-09-06-indirizzo-di-un-destinatario.md`).
- **§4.1, `division.json` guadagna `departmentMailboxes`** (facoltativa): la casella condivisa di un
  dipartimento, dove una notifica raggiunge un ufficio invece di una persona. È comportamento della
  divisione, non contenuto: nessuna tabella, nessuna schermata, e chi forka mette le proprie.
- **§16, la spina dorsale guadagna il terzo della famiglia: `ISubmittedByMembers`.**
  `ISharedForReading` allarga la lettura, `CrudOptions.ReadOnlyRows` restringe la scrittura, e questa
  allarga **la sola creazione**: un messaggio di contatto è una riga che qualcuno scrive nello spazio
  di un dipartimento a cui non appartiene, e la guardia dell'interceptor lo rifiuterebbe. Vale solo
  per `EntityState.Added` e solo per i tipi che la dichiarano; muovere quella riga dopo resta una
  scrittura ordinaria. *(0.91, T11a: con un'eccezione — una riga che è anche `IHasStakeholder` la
  modifica il suo interessato, se resta sua e negli stessi dipartimenti: un pilota ritira e corregge
  il proprio PIREP. Nota `decisions/2026-09-23-il-pirep.md` §5.)* M2 (iscrizione a un evento) e M4 (richiesta di esame) sono la stessa forma
  (`decisions/2026-09-06-una-riga-scritta-da-fuori.md`).

Il resto della fase non ha aperto perimetro: la coda, il job Quartz con i tentativi, le preferenze
per VID e il namespace `mail` nei file di lingua erano tutti già scritti in `03-design-m1.md` §5.

**Changelog 0.40** (6 set 2026): **G3 di M1 ha aggiunto i sedici blocchi Content, Layout, Interactive
e Structure** — il registry ne conta 21 — e con il set davanti si chiude **§16.C**, che dal 2 set 2026
aspettava esattamente questo. Le convenzioni stanno in `docs/UI-GUIDELINES.md`: la spaziatura e lo
sfondo sono della **sezione** e mai del blocco, gli sfondi sono quattro (`image` porta un `mediaId`),
le larghezze quattro, una sezione `locked` mostra i campi e non la struttura, un blocco sconosciuto
lo vede solo lo staff, ogni blocco dichiara la propria icona, nessun blocco contiene blocchi, e i
riquadri (`video`, `embed`) puntano solo a host di una **allowlist** che ricostruisce l'indirizzo del
player invece di rimandare indietro quello scritto.

Tre cose che la fase ha deciso scrivendo, tutte e tre già dentro le regole:

- **`BlockDocumentWalker` impara gli sfondi.** Erano l'unico insieme chiuso dell'envelope che il
  server non controllava; un valore che nessuno rifiuta il renderer lo legge come «nessuno sfondo».
  È la stessa coppia di `Layouts` e `RenderModes` — TypeScript da una parte, C# dall'altra, un test
  di integrazione che posta un valore sconosciuto a tenerle d'accordo.
- **L'`alt` di un'immagine non si eredita dalla libreria** (nota
  `decisions/2026-09-06-alt-delle-immagini.md`): vuoto significa decorativa. L'eredità richiederebbe
  o che il server legga dentro `props` — vietato da §16.5 — o un endpoint pubblico dei metadati, che
  sarebbe il secondo endpoint scritto a mano di M1 per una riga di design.
- **Il generatore di form salva solo ciò che è stato scritto** (`writtenValues`) e fa nascere una voce
  di lista con i campi già controllati (`blankEntry`). Nessuna delle due è una comodità: una props
  tradotta opzionale lasciata vuota viaggerebbe come `{ en: "", it: "" }` e la pubblicazione — che il
  corpo lo legge senza sapere cosa sia un blocco — la leggerebbe come una traduzione a metà,
  rifiutando la pagina. La regola sul server **non** si è indebolita.

E una precisazione alla convenzione del changelog 0.39: il nome con cui un blocco nomina un file è
**`mediaId`**, a qualunque profondità — un blocco che ne mostra molti tiene una lista di **oggetti**
con dentro `mediaId`, perché il generatore disegna liste di oggetti. `mediaIds[]` resta capito dalla
stessa query per i corpi già scritti, e non lo scrive più nessuno. È anche il motivo per cui lo
sfondo `image` di una sezione porta `mediaId` e non `backgroundMediaId`: con l'altro nome,
`JsonQuery.UsingMedia` non avrebbe visto che quella pagina usa quel file.

**Changelog 0.39** (5 set 2026): la media library (G1 di M1) è stata costruita **senza scrivere un
caso speciale**, e per riuscirci `MapCrud` ha imparato tre cose. Sono estensioni, non eccezioni —
regola (b) di §16.E — e stanno in §16.6 perché quello è il posto dove si legge che cos'è il motore.

- **`CrudOptions.MapCreate`**: una risorsa può dichiarare di non avere una create JSON. Era già
  previsto nel changelog 0.37 per l'upload multipart, ed è la forma con cui è stato fatto: una riga
  `cms_media` senza file su disco non deve poter esistere, e un secondo indirizzo per «creare una
  media» sarebbe stato il secondo modo di fare la stessa cosa.
- **`CrudOptions.Delete`**: che cosa significa cancellare, per questa risorsa. Il motore chiama
  quello invece di `Remove` e **salva lo stesso**, quindi audit, guardia di dipartimento e proiezioni
  restano quelle di una scrittura qualsiasi. Serviva perché cancellare una media prende il file e non
  la riga: la riga è ciò che una pagina già pubblicata nomina.
- **`CrudOptions.CustomFilters`**: un `filter[nome]` che non è un'uguaglianza su una colonna. «Quali
  pagine usano questo file?» si legge dentro un `body_json`, non in una colonna, e la risposta la dà
  la lista dei contenuti — la risorsa che possiede il dato — invece di un endpoint nuovo. Allarga
  l'unico confronto che il filtro sapeva fare, che era un limite scritto fra i debiti di M0.

Accanto a loro nasce **`Core/Data/JsonQuery.cs`**, accanto a `FullTextSearch`: «questo documento JSON
nomina questo id?», come funzione mappata sul modello, nessuna tabella e nessuna migrazione. ⚠️ Poggia
su una convenzione — un blocco nomina un file in `mediaId` o in `mediaIds` — che è ora scritta in
`docs/UI-GUIDELINES.md`, perché è l'unica cosa su cui il server e gli schemi in TypeScript devono
mettersi d'accordo **per nome**: §16.5 resta intatta, il backend continua a non leggere una `props`.

**Changelog 0.38** (5 set 2026): due decisioni di Carmine dopo la prima fase di M1, e la prima
delle due è nata **facendo** il giro in un browser invece che leggendolo.

**I template sono strumenti di dipartimento, e ogni staff li legge tutti** (§9.3). G0 ha mostrato che
i tre template seminati appartengono a WD e che `Content.View` è di dipartimento: per un coordinatore
di qualunque altro dipartimento «Nuovo da template» non esisteva affatto, e — peggio — una pagina nata
da un template che il suo editore non può leggere perde nell'editor i vincoli di quel template. Ogni
dipartimento si fa i propri template e li modifica con il `Content.ManageTemplates` che ha già sul
proprio; la lettura diventa comune, la scrittura resta dove era. Usare il template di un altro crea
una pagina **nel proprio** dipartimento; copiarlo — una copia che diventa tua — è il modo di
divergere e si costruisce quando serve. Nota:
`decisions/2026-09-05-template-di-sistema-e-dipartimenti.md`; lavoro in G5 del piano di M1.

**Ogni dipartimento nasce con una dashboard** (§8.2), che poi modifica. Non era in nessun documento:
il piano conosceva `/staff/{dept}/**` come «spazio del dipartimento» senza dire che cosa si vedesse
arrivandoci, e `/me` è la dashboard di una **persona**. La forma raccomandata la scrive
`decisions/2026-09-05-dashboard-di-dipartimento.md` — una riga di `cms_contents` per dipartimento,
seminata da un template e modificata nell'editor che esiste, invece di un secondo modo di comporre
una schermata — ed è **da confermare** prima di G8, che è dove entra.

**Changelog 0.37** (5 set 2026): **M1 ha il suo piano di implementazione**,
`04-piano-implementazione-m1.md` v1.1 — tredici fasi G0–G12, una per sessione, con i prompt di apertura
e i rischi, come `02-` per M0. §13 lo nomina accanto al design nella riga M1.

Scriverlo ha richiesto **tre decisioni** che il design lasciava a chi implementa, prese da Carmine lo
stesso giorno. Le prime due non toccano questo piano e vivono nella fase che le riguarda: le dimensioni
di un'immagine le legge un **parser di header** per PNG/JPEG/WebP in un helper del nucleo, invece di una
dipendenza (`ImageSharp` ha una licenza da verificare, `SkiaSharp` porta asset nativi dentro un pacchetto
self-contained); e l'upload multipart convive con `MapCrud` **estendendo `CrudOptions`** perché una
risorsa possa non mappare la create — non spostando l'upload su un secondo indirizzo, che sarebbe il
secondo modo di creare una media (§16.2). La terza ha corretto una **contraddizione dentro il design di
M1**, che è passato a v1.1: §5.2 nominava la tabella delle preferenze di notifica e §10.2 non la
contava. La forma decisa è `hub_notification_preferences` (`Vid`, `Type`, `Enabled`) e non una colonna
di `hub_users`, perché al secondo tipo di notifica la colonna costerebbe una migrazione; le tabelle
nuove di M1 sono **sei**, non cinque.

**Changelog 0.36** (5 set 2026): **M1 ha il suo documento di design**, `03-design-m1.md`, come
§13 chiede per ogni milestone. Il piano cambia in tre punti, e tutti e tre nascono da una decisione
presa aprendo M1 invece che scoprendola a metà.

**Lo staging Plesk esce da M1 ed entra in M2** (§13). Era in M1 dal 2 set 2026, quando M0 lo aveva
ceduto in attesa delle risposte A9 di Ivao.It (§15.2c); quelle risposte al 5 set non ci sono ancora, e
una milestone non si progetta intorno a una risposta che non è arrivata. Non si perde niente di
concreto: la CI produce l'artefatto `publish/` da M0, quindi quello che si sposta è **il deploy**, non
la capacità di pacchettizzare. §15.2c resta aperta e ora blocca M2.

**La migrazione dei contenuti dal Blazor è manuale** (§13): si ricopia dall'editor, nessun import.
Un mapper da un modello che non conosciamo verso l'envelope a blocchi sarebbe codice usato una volta
sola, e ricopiare `/about` a mano è il collaudo vero dell'editor — se è faticoso, l'editor non è finito.

**L'URL dei documenti è `/documents`, non `/docs`** (§8.2, §9.4). Non è una preferenza: `ContentEntry.Url`
lo decide già così ed è l'unico punto che dice dove il pubblico legge una riga e cosa finisce in
`search_index`. L'entità si chiama `Document`, il `kind` si chiama `document`: tre parole uguali e un
URL diverso sono una cosa in più da ricordare.

Il resto delle decisioni di M1 — 22 blocchi nuovi, le convenzioni dei blocchi che chiudono §16.C,
il menu editoriale, il vocabolario delle categorie che chiude §15.8 senza doverne conoscere il
contenuto — vive nel design e non duplica il piano: sono dettagli di una milestone, non architettura.

**Changelog 0.35** (5 set 2026): §4.2 guadagna una regola, accanto a quella che il progetto
applica dal primo giorno. Il piano chiede da sempre **«questo nomina l'Italia?»** — nessun codice
ICAO, nome FIR, posizione staff o URL italiano nel codice. La regola nuova è la stessa domanda un
livello sopra: **«questo nomina IVAO?»**, e se la risposta è sì il codice sta dentro il perimetro
che già esiste — `Core/Ivao/`, la metà IVAO di `Core/Auth/`, le tabelle `ref_ivao_*` e l'enum
`Department` — e da nessun'altra parte.

Non è un meccanismo nuovo e non introduce un'astrazione: è una domanda da farsi mentre si scrive.
Un `IIdentityProvider` o un `Department` configurabile oggi sarebbero codice speculativo che
peggiora questo prodotto — l'enum compra sicurezza a compile time — e per §16.E richiederebbero
comunque una nota di decisione prima. La regola è gratis, l'astrazione no.

Il perimetro è stato **misurato**, non stimato, leggendo tutti i 119 file `.cs` e i 117 `.ts`/`.tsx`
a `369851a`: tolto il namespace `IvaoHub.*`, i file che nominano davvero IVAO sono **una ventina su
119**, e **13 tabelle su 15** non sanno cosa sia. La spina dorsale di §16 — contratti di dominio,
motore CRUD, modello editoriale, `Localized<T>`, sistema a moduli, audit, grant, permessi, i18n —
ne è già completamente libera. La regola serve a tenerla tale mentre M1 e i moduli di dipartimento
aggiungono molte volte il volume attuale sopra: ogni riferimento che sfugge adesso si paga a mano
dopo.

Il perimetro è stato anche **verificato**, non solo dichiarato: `IIvaoApiClient` risulta usato
soltanto dentro `Core/Ivao/`, e i due soli punti fuori perimetro che importano quel namespace sono
`HubDbContext` (i `DbSet` dei dati `ref_`) e la composition root di `IvaoHub.Web` — entrambi
inevitabili e registrati come tali in §4.2, perché una regola che dichiara fuori posto due file che
stanno al posto giusto è una regola che si impara a ignorare.

La rete che esiste — il test della divisione fittizia «XX» — prende l'Italia, non IVAO. Se un
giorno il perimetro va reso meccanico, la via a buon mercato è un test di architettura che verifica
che nulla fuori da `Core/Ivao/` e `Core/Auth/Ivao*` importi il client IVAO. **Non è deciso**, e per
§16.E vorrebbe una nota di decisione: resta scritto qui perché il giorno che servirà non si debba
ricominciare a cercare da dove.

**Changelog 0.34** (4 set 2026, terzo hotfix): **ogni schermata di `/staff` era disegnata in una
colonna larga 255 pixel**, in alto a sinistra, con il resto della finestra vuoto, la tabella tagliata
e il bottone «Close sidebar» ripetuto due volte. `StaffLayout` avvolgeva `Sidebar` in un
`SidebarProvider` e un `SidebarContainer` propri; ma **`Sidebar` è già completo** — porta i suoi — e
**`SidebarContainer` non è un guscio a due colonne: è l'`<aside>`**, largo `w-72`. Sidebar e `<main>`
finivano quindi impilati dentro un aside da 288 px. Misurato prima: `main` a `x=16, width=255`; dopo:
`x=288, width=992`.

**Terza volta in un giorno che un contratto di Atmosphere è stato assunto invece che verificato in un
browser** (dopo `DarkModeToggle`, che scarta i `children` e vuole `title` e non `aria-label`, e il
`Select` che spande le props due volte). Il piano lo registra perché è diventato un modello: le firme
TypeScript di quella libreria non descrivono come i suoi componenti vanno **composti**, e la
composizione è esattamente ciò su cui questo progetto poggia.

La differenza rispetto agli altri due hotfix, e la ragione della rete nuova: qui **funzionava tutto**.
Tutte le parole c'erano, nell'ordine giusto, cliccabili — gli otto smoke passavano su un back-office
inutilizzabile. Un test che chiede «c'è?» non chiede «dov'è?». Il nono smoke misura quindi la
**geometria** (`main.x > 200`, `main.width > 600`, un solo «Close sidebar»), ed è verificato
rimettendo il layout vecchio: fallisce con `Received: 16`.

Il difetto è emerso da una **verifica visiva guidata**: schermate reali catturate in Chromium con una
sessione staff finta, e guardate. Tre delle cinque cose che sembravano difetti erano invece artefatti
della fixture o comportamenti voluti (un valore d'enum inesistente, la doppia data che è UTC più il
fuso della divisione, gli smoke rossi per un server di prova senza fallback SPA): **prima di chiamare
difetto qualcosa, si controlla se è la fixture.** Restano due cose viste e non corrette perché
richiedono una decisione, scritte in HANDOFF §13: l'intestazione di colonna che riusa la chiave
dell'etichetta del form, e i campi tradotti più stretti degli altri.

Test: 353 .NET, 76 Vitest, **9 Playwright**. HANDOFF §13.

**Changelog 0.33** (4 set 2026, secondo hotfix): **nessun form del back-office era raggiungibile in
un browser.** Le tre route di dettaglio — `links`, `content`, `admin/permissions` — erano **figlie**
delle rispettive liste, e in TanStack un figlio si disegna dentro l'`Outlet` del padre: nessun
componente di lista ne rendeva uno. Cliccando «nuovo link» l'indirizzo cambiava, non partiva nessuna
chiamata, non veniva lanciata nessuna eccezione, e la lista restava sullo schermo. Non si poteva
creare o modificare un link, aprire l'editor di una pagina, né toccare un grant: la metà «form» di
F6 e F7 non era mai stata raggiunta.

**È lo stesso difetto del changelog 0.32 visto una seconda volta**, e questa è la ragione per cui
merita una riga nel piano e non solo una nota: lì era la composizione dei **provider**, qui è la
composizione delle **route**. In entrambi i casi ogni pezzo preso da solo era corretto — verificato
uno per uno durante la diagnosi: il router costruisce l'href giusto, `Button asChild` produce un
vero `<a href>`, la `parse` del padre non perde `id`. Tre ipotesi, tutte plausibili, tutte false. Il
guasto non era in nessun pezzo, ed è esattamente il punto cieco che questo progetto ha per
costruzione, perché tutto ciò che fa è comporre pezzi generici.

**Una decisione**, `docs/internal/decisions/2026-09-04-rotte-di-dettaglio.md`: una lista e il suo
dettaglio sono **tre** route — un layout che possiede la guardia e rende l'`Outlet`, un `index` con
i search params e il loader, un dettaglio fratello. Scartata l'alternativa di un `<Outlet />` dentro
ogni lista: farebbe comparire il form sotto la tabella, che è un layout master-detail che nessuno ha
progettato, e soprattutto lascerebbe in piedi la struttura in cui il difetto è possibile.

**Design §7.3 corretta**, ed è la lezione che vale più della correzione: la ricetta 2 era scritta in
un file solo, cioè **nella forma sbagliata**, ed è stata copiata tre volte fedelmente da chi faceva
esattamente ciò che il progetto chiede. **Una ricetta che si copia è un moltiplicatore**: giusta fa
risparmiare tre volte, sbagliata replica il difetto tre volte e nessuno lo rimette in discussione,
perché copiarla *è* la procedura. Una ricetta nuova va provata in un browser prima di diventare il
quarto esemplare.

Rete: `web/e2e/back-office.spec.ts`, quattro smoke con una sessione staff finta — un coordinatore
con un solo dipartimento, non un superadmin, perché solo il primo esercita la guardia. Verificati
togliendo l'`Outlet`: tre su quattro falliscono. Test: 353 .NET, 76 Vitest, **7 Playwright**. Design
a 2.2, HANDOFF §12.

**Changelog 0.32** (4 set 2026, dopo il tag): **`v0.1.0-m0` puntava a un'applicazione che non si
apriva.** `DarkModeToggle` di Atmosphere si avvolge da sé in un `Tooltip` di Radix, un tooltip senza
`TooltipProvider` **lancia** invece di degradare, e `main.tsx` non ne montava uno. Poiché quel
componente sta in `Chrome.tsx`, cioè nel frame di tutti e tre i layout, **ogni schermata dietro un
layout era morta**. Corretto dentro lo stesso tag, rifatto sul commit dell'hotfix.

La parte che vale la pena scrivere nel piano non è il difetto: è **perché 353 test .NET e 74 Vitest
erano verdi**, e lo erano legittimamente. Il guasto non stava in un componente ma **nell'albero**, e
niente montava l'albero: l'harness dei test dà a un pezzo per volta il minimo che gli serve, nessun
test montava `Chrome`, e nessuno montava i provider dell'applicazione — tanto che `ThemeProvider`, la
prima volta che è stato montato in un test, ha chiesto un `window.matchMedia` che jsdom non ha e che
in nove fasi nessuno aveva mai dovuto stubare. **Il punto cieco stava esattamente dove il sistema fa
la sua scommessa più grossa**, cioè che una schermata sia composizione di pezzi generici.

**Una decisione**, in `docs/internal/decisions/2026-09-04-smoke-in-un-browser.md`: lo smoke in un
browser diventa **bloccante in CI** e non aspetta M1. Il design §8 lo dichiarava «solo `pnpm e2e`,
non bloccante in M0»; il costo di quel timore è stato misurato ed è un tag di release su
un'applicazione che non parte. Uno smoke che non può fermare una release non è una rete, è un
rapporto. Restano tre reti nuove, tutte **verificate togliendo la correzione** — un test di
regressione che passa in entrambi i casi non è un test: `HubProviders` (l'albero dei provider è un
componente, montato sia dall'applicazione sia dal test, perché la prima stesura del test elencava i
provider per conto suo e sarebbe rimasta verde con l'applicazione rotta), `Chrome.test.tsx`, e tre
smoke Playwright su Chromium contro il bundle di produzione. Resta scoperta, e scritta come debito,
la metà con l'API vera e una pagina pubblicata da un seed.

Trovate di rimbalzo due cose già corrette: il tooltip del selettore di tema mostrava l'inglese di
Atmosphere perché riceveva `aria-label` ma non `title` — **terza stringa non tradotta in due giorni
che sopravvive perché si vede solo passandoci sopra** — e i tipi di Atmosphere pretendono `children`
su `DarkModeToggle` mentre il runtime li scarta, quindi la nostra icona era markup morto da F6.
Test: 353 .NET, **76 Vitest**, **3 Playwright**. Design a 2.1, HANDOFF §11.

**Changelog 0.31** (4 set 2026): chiusa la fase **F9**, e con lei **M0**. Nessun meccanismo nuovo:
F9 è la fase che verifica invece di costruire, e quello che ha prodotto è la prova che le altre
otto hanno fatto quello che dicevano.

La **revisione §16.E su tutto il codice di M0** (`docs/internal/decisions/2026-09-04-m0-review.md`)
ha letto le undici domande del template di PR una per una contro 119 file `.cs`, 110 `.ts`/`.tsx` e
40 file di test. Il risultato in breve: zero tabelle `*_translations`, un solo authorization handler,
zero `fetch` a mano, zero componenti fuori dall'elenco chiuso, zero FK fra contesti, zero SMTP, zero
riferimenti fra moduli, zero `ExecuteDelete`, `IgnoreQueryFilters` nei due soli posti che l'allow-list
prevede, migrazioni additive (i `Drop` sono tutti dentro `Down()`), nessun `TODO` in tutto il
repository, e tutte e dodici le decisioni di M0 citate dai documenti. Le eccezioni sono **tre
schermate che non passano dal motore lista+form** — `/staff/admin/modules`, l'elenco dei VID di
`SuperadminPanel`, e il dettaglio di `/staff/admin/audit` che semplicemente non esiste — e tutte e
tre per la stessa ragione, che vale la pena avere scritta: **dietro non c'è una risorsa paginata**.
`DataList` è il motore di una lista servita dal server; dove la risposta è l'elenco del bootstrap o
un `IReadOnlyList<int>`, usarlo avrebbe voluto dire inventare un endpoint per farlo funzionare. Se
M1 si trovasse con la quarta, la domanda da farsi non è «uso `DataList`?» ma «questa risposta doveva
essere una risorsa?».

La revisione ha trovato **tre stringhe visibili all'utente nel codice**, tutte corrette dentro la
fase (regola (a), ed è l'unica modifica al codice di produzione che F9 contiene): un
`aria-label="breadcrumb"` in `PageShell` — sopravvissuto tanto a lungo proprio perché **non si
vede**, lo legge solo uno screen reader, e lo faceva in inglese a un lettore italiano su ogni pagina
di `/staff` — un `placeholder="my-new-page"` nel selettore di template, e il dominio
`it.ivao.aero` dentro il messaggio con cui l'applicazione si rifiuta di partire in produzione senza
`AllowedHosts`. Quest'ultimo non è una chiave i18n e resta in inglese di proposito, ma nominava
**questa** divisione dentro `src/`, che è la regola di forkabilità di §4: dopo la correzione `src/`
non contiene più il dominio della divisione da nessuna parte. `ForkabilityXxDivisionTests` non poteva
prenderlo, perché controlla le risposte HTTP e quel messaggio non ne è una — il che è il limite di
quel test, e vale la pena saperlo.

**`tools/demo-m0.md`** (in inglese, come tutta la documentazione pubblica) è la demo end-to-end che
§16.15 chiede: da una cartella vuota a una pagina pubblicata, in sette parti, con la checklist
«definizione di fatto» del design §0.1 spuntata punto per punto e, sotto ogni parte, il nome del test
che asserisce la stessa proprietà. Non è uno script: uno script che passa dice che lo script passa.
**`docs/FORKING.md`** guadagna i passi reali di un fork — i sei comandi e le sei cose da fare dopo,
`division.json`, `ivao-oauth.json`, `locales/`, il primo login, i template seedati e le pagine — e la
frase che riassume tutto: nessuno di quei passi è la modifica di un file sorgente.

**Playwright non è entrato in M0**, deciso da Carmine all'apertura di F9: non è fra i cinque task
della fase, il design §8 lo dichiara «solo `pnpm e2e`, non bloccante», e la demo che il piano chiede
è quella da eseguire a mano. Resta la prima voce del backlog di M1.

Stato finale di M0: **353 test .NET** (253 unit + 100 di integrazione su MariaDB 11.4.10 vera) e
**74 Vitest**, nessuno skippato; sedici tabelle, quattro migrazioni additive, un modulo, tre
schermate di amministrazione, e un pacchetto self-contained che si scompatta come applicazione.

**Changelog 0.30** (4 set 2026): chiusa la fase **F8**. Il nucleo compone i moduli e non ne nomina
nessuno: `IModule` (con `ModuleBase`, che rende opzionale tutto tranne la chiave), `ModuleRegistry`
alimentato dai due elenchi espliciti — `IvaoHub.Web/Modules.cs` e `web/src/modules/index.ts` — e
`IvaoHub.Modules.Atc` come primo modulo vero, che porta una voce di menu, quattro esclusioni dal
fallback della SPA, un endpoint e una rotta React con il proprio namespace i18n. Le esclusioni
cablate di F0 non ci sono più: le compone il registry.

**Una decisione**, scritta in `docs/internal/decisions/2026-09-04-grant-e-sessione.md` e presa con
Carmine: un grant rigenera lo `security_stamp` del suo titolare attraverso un'**interfaccia
sull'entità** (`IAffectsUserSession`, applicata dall'interceptor nella stessa transazione) e non
attraverso un secondo gancio di `MapCrud`. La ragione è la stessa che ha messo la guardia di
scrittura nell'interceptor: un gancio sul motore CRUD è dimenticabile, un'interfaccia sull'entità
no. Effetto reale, scritto per non farsi illusioni: il cookie vecchio viene **rifiutato** alla
richiesta successiva (401), non riscritto, e chi ha già dato il consenso a IVAO rifà il login in
silenzio.

**Il catalogo dei permessi diventa composto** (`PermissionCatalog` = nucleo ∪ moduli abilitati): lo
interrogano il policy provider, il calcolatore dei permessi effettivi e il validatore di un grant,
perché un permesso di modulo dev'essere un permesso ovunque o in nessun posto.

**`MapCrud` in modalità globale ha finalmente tre usi veri**: `/api/admin/grants`, `/api/admin/audit`
in sola lettura, e — appena fuori dal motore — `/api/admin/superadmins`. La schermata dei grant
offre i permessi che l'installazione ha davvero, perché `/api/me` pubblica il catalogo; e il
generatore di form ha imparato la quinta annotazione, `.meta({ choices })` **su una stringa**, per
un insieme che si conosce solo a runtime.

**`GET /api/search`** legge il FULLTEXT di `cms_search_index` (helper unico in `Core/Data/`,
`EF.Functions.Match`), attraverso lo stesso query filter di tutto il resto: nessun endpoint decide
chi vede che cosa. Solo l'endpoint: la schermata è M1.

**La manutenzione** chiude un modulo alle scritture e lascia passare le letture, prima del routing,
con la riga di audit scritta dall'interceptor (`DivisionSetting` è ora `[Audited]`).

**`ForkabilityXxDivision`** avvia un'installazione della divisione fittizia XX su un database
proprio, con `config/division.xx.json`, una sola lingua e i suoi seed: la catena di migrazioni gira
da zero e nessuna risposta nomina l'Italia. È il test che rende la forkabilità un fatto invece che
un'intenzione.

**Changelog 0.29** (4 set 2026, sera): giro sui debiti che F7 aveva scoperto, prima del merge.

**La domanda aperta di 0.28 è decisa**, con l'opzione raccomandata: una cattura `frozen` non può
essere più visibile della pagina che la contiene. La pubblicazione dice al provider dove finirà la
risposta (`DataBlockContext`), e il provider si ferma a ciò che quella pagina può mostrare; il
tetto è una **tabella** in `VisibilityCeiling`, non un ordinamento, perché `Department` è più
stretta di `Staff` ma nomina persone diverse per ogni dipartimento. Non è una seconda copia del
query filter: quello risponde «questo lettore può vedere questa riga», questo risponde «questa riga
può essere copiata dentro una pagina che leggerà qualcun altro», ed esiste solo perché la
pubblicazione copia. Nota `2026-09-04-frozen-e-visibilita.md` aggiornata a **decisa**.

**Il generatore di form ha imparato tre cose**, tutte regola (b), tutte perché un blocco le
chiedeva: legge il `.default()` che un campo dichiara (così «con cosa nasce un blocco nuovo» sta
accanto al campo e non in un secondo posto); disegna una **select** per un numero annotato
`.meta({ choices })` — un numero e non un `z.enum`, perché ogni stringa dentro le `props` finisce
nell'indice di ricerca come testo della pagina e il livello di un titolo non è testo; e dà a una
`z.enum` **opzionale** la voce «nessuno», senza la quale una select non ha modo di tornare indietro
e la prima scelta sarebbe definitiva. Il `department` di un `linkList` smette così di essere testo
libero, e un nome che il server non riconosce restringe a **nessuna riga** invece che a tutte.

E l'anteprima dell'editor dice quello che sta facendo: una bozza non porta nessuna cattura — la
pubblicazione la scrive nella versione — quindi un blocco `frozen` in anteprima mostra dati live, e
il badge distingue «catturato alla pubblicazione» da «ora dal vivo, catturato quando pubblichi».

**Changelog 0.28** (4 set 2026): chiusa la fase **F7**, i contenuti. È la fase che dimostra §9.3 per intero: una riga di `cms_contents` nata da un template, modificata in un editor a lista, pubblicata, e letta da un anonimo — con un blocco Data catturato alla pubblicazione che **non** cambia quando cambiano i link sotto, e che torna a cambiare appena lo si rimette `live` e si ripubblica. Il test `ContentPublishFreezesDataBlocks` è quella demo, eseguita invece che descritta.

Il registry dei blocchi esiste ora su tutti e due i lati: cinque descrittori nel nucleo (`heading`, `text`, `callout`, `cta`, `linkList`) pubblicati da `/api/me`, e cinque registrazioni TypeScript con schema, componente ed esempio. Il backend continua a non sapere che cosa significhi una `props`: valida l'envelope, estrae il testo per la ricerca, e passa le proprietà opache al provider. `LinkListProvider` è il primo `IDataBlockProvider`, e risponde sia alla pubblicazione sia a `GET /api/blocks/data/{type}` — stesso servizio, stesse regole di visibilità, momenti diversi.

**Una decisione** e **una domanda aperta**, entrambe scritte in `docs/internal/decisions/`. La decisione: «nuovo da template» è `POST /api/content/from-template/{templateId}` e non una query su `POST /api/content`, perché quella rotta è già la creazione generata da `MapCrud` e le minimal API non instradano per query string; l'alternativa sarebbe stata insegnare al motore CRUD che cosa sia un template, cioè il caso speciale che §16.6 vieta. La domanda aperta: **la cattura `frozen` vede quello che vede chi pubblica**, che è ciò che §9.3 e il design §5.5 dicono, ma significa che un coordinatore che pubblica una pagina pubblica può congelarci dentro righe `Staff`. Il percorso `live` è corretto per costruzione. Tre opzioni e una raccomandazione in `2026-09-04-frozen-e-visibilita.md`.

**Due precisazioni al design** (v1.7), tutte e due estensioni di meccanismi esistenti e non meccanismi nuovi. (1) `CrudOptions.DefaultFilters`: un filtro che la lista applica finché il chiamante non nomina quella proprietà — così la lista dei contenuti nasconde i template senza che il motore sappia che cosa sia un template. (2) `CrudSource.BackOffice<T>`: la lettura con i filtri di visibilità spenti diventa un metodo con un nome dentro `Data/Crud/`, che il servizio di pubblicazione può chiedere invece di scrivere `IgnoreQueryFilters` per conto suo; il test di architettura resta identico.

E una cosa che i test hanno trovato da soli: il seed dei template scriveva **con l'identità di chi stava usando il sito**, perché il doppione di `ICurrentUser` dei test di integrazione valeva anche durante l'avvio dell'applicazione. In produzione non succede — fuori da una richiesta non c'è nessun autenticato, ed è proprio su questo che la guardia di scrittura dell'interceptor conta — ma il doppione mentiva, e ora è anonimo finché `ApplicationStarted` non è passato.

**Changelog 0.27** (3 set 2026, notte): chiusa la fase **F6**, la spina dorsale del frontend. Tre layout dietro le loro guardie (`_public`, `_member`, `_staff`), le tre ricette del router copiate e documentate in `web/src/routes/README.md`, `DataList` e `SchemaForm`, `LocaleFields`, `useProblemDetails`, i componenti dell'elenco chiuso di §16.C, `/staff/admin/ui-kit`, e il back-office di `links` — che è il punto di tutto: **nessuna riga di JSX di tabella o di form**, solo un elenco di colonne e uno schema zod. `docs/UI-GUIDELINES.md` scritta.

**Una decisione**, presa da Carmine: **`react-markdown`** per `MarkdownContent`. Il design lo elencava fra i componenti di M0 ma §0.3 non pinnava nessun renderer di Markdown; scriverne uno a mano sarebbe stato codice da buttare appena i contenuti veri fossero arrivati in F7, e rimandare il componente avrebbe aperto F7 con la ui-kit già incompleta. Costruisce un albero React e non tocca mai `innerHTML`, l'HTML grezzo non è abilitato, e finisce in un chunk suo. Nota in `docs/internal/decisions/2026-09-03-markdown-content.md`.

**Tre precisazioni al design** (v1.5), tutte nella direzione «il design abbozzava, l'implementazione ha misurato». (1) **`DataList` prende `search` e `onSearchChange`** invece dell'oggetto `route`: un componente generico che entrasse nel router dovrebbe riallargare i search params a `unknown`, cioè buttare via esattamente la tipizzazione per cui la ricetta 2 esiste. Le due righe di collegamento stanno nel file di route, dove i tipi ci sono. (2) **Il bootstrap dichiara `hasAllDepartments`**: la sidebar staff deve elencare tutti i dipartimenti a un director, e la regola già scritta vieta di dedurlo dalla forma della lista dei permessi — è il claim `alldept`, e ora viaggia anche verso il client. (3) **`HubPolicies.SignedIn`**, l'unica policy che non è un permesso del catalogo: serve al nuovo `PUT /api/me/locale`, che chiede soltanto di essere autenticati. C'è posto per esattamente una policy di questo tipo.

Due cose in più che F6 ha sistemato mentre passava. Il **debito del chunk JS oltre i 500 kB** è chiuso: il router splitta le schermate e `manualChunks` separa React, Atmosphere e il renderer Markdown, così il pezzo più grosso è 422 kB e nessuna pagina paga per quello che non usa. E **`pnpm i18n:check` ora controlla anche il codice**: ogni chiave scritta come stringa letterale in `src/` deve esistere in tutte le lingue della divisione, non solo le lingue essere allineate fra loro.

**Changelog 0.26** (3 set 2026, sera): chiusa la fase **F5** (PR #8) e **confermate le due note lasciate aperte da quella fase**, con le correzioni portate nel design (v1.4).

(1) **L'OpenAPI a build-time esegue davvero l'applicazione.** §7.4 e §9 punto 12 dicevano «senza avviare l'app»: è falso. `Microsoft.Extensions.ApiDescription.Server` invoca il nostro `Program` per riflessione e lo lascia arrivare fino ad `app.Run()`, perché è lì che gli endpoint minimal API esistono — sono registrati **dopo** `builder.Build()`, e la prova è secca: con `app.Run()` saltata il documento usciva con `"paths": { }`. Ciò che è vero e che conta è l'altra metà, cioè **senza database e senza client OAuth**, e a garantirla è `HubConfiguration.IsOpenApiDocumentGeneration`, che riconosce il processo dal nome dell'assembly d'ingresso e gli toglie da davanti l'irrigidimento di Production, la validazione OAuth e `InitializeAsync`. Il riconoscimento è volutamente specifico: sotto `WebApplicationFactory` l'assembly d'ingresso è l'host dei test, quindi il flag resta falso e i test di integrazione continuano a migrare e servire per davvero. **Questa è anche la ragione per cui la revisione di 0.25 ha dovuto esentare i proxy fidati**: la stessa guardia serviva a `ForwardedHeaders:TrustedNetworks`, e senza di essa ogni build falliva su un'impostazione obbligatoria in produzione mentre scriveva un file JSON.

(2) **Un campo `Localized<T>?` non valorizzato esce `null`, non `{}`.** §3.1 va letta su due piani distinti, e confonderli costava un 500 sul primo `GET` di un link senza descrizione: una **lingua** che manca dentro un `Localized<T>` torna vuota e mai null (regola di F4, intatta, così nessun chiamante distingue fra «assente» e «vuota»); un **campo dichiarato** `Localized<T>?` e mai scritto torna `null`, che è quello che lo schema OpenAPI generato già dichiara. Rendere `{}` anche il secondo caso mentirebbe al client generato e renderebbe indistinguibili «nessuno ha mai scritto una descrizione» e «la descrizione è stata svuotata» — che è esattamente la ragione per cui la colonna è nullable a database.

Note in `docs/internal/decisions/2026-09-03-openapi-a-build-time.md` e `2026-09-03-localized-nullable-nelle-api.md`, entrambe passate da «da confermare» a **confermata**.

**Changelog 0.25** (3 set 2026, sera): **revisione senior di tutto il repository** prima di aprire F5, letto come se fosse di altri. Ha prodotto tre decisioni, tutte con nota in `docs/internal/decisions/`.

(1) **`HasAllDepartments` è un fatto del ruolo, non una forma della lista dei permessi.** Il design §3.3 lo definiva già per ruolo (Director, Web, superadmin) ma l'implementazione lo **deduceva** da «esiste un permesso non-globale con dipartimento `null`», e quella deduzione sbagliava in tutte e due le direzioni: dava «vede ogni dipartimento» a una posizione IVAO HQ (che tiene `Content.View` senza dipartimento perché legge, e così scavalcava l'intero filtro di visibilità) e lo **toglieva** a un Director colpito da un deny, perché l'espansione del deny consuma proprio le entrate `null` da cui la deduzione leggeva — un deny su un dipartimento gliene chiudeva sette, e in F5 sarebbe stato un **403** su ogni lista (design §3.9). Ora è il claim `alldept`, scritto da `HubClaims.BuildIdentity` dalle posizioni. Conseguenza voluta: una posizione HQ non raggiunge più ogni dipartimento — la lettura **più restrittiva** delle due, coerente con la convenzione «scegliere sempre l'opzione più stretta, così una correzione può solo allargare». Design §3.3 precisata.

(2) **I proxy di cui si crede `X-Forwarded-For` si dichiarano**, in CIDR, e in Production sono obbligatori (`ForwardedHeaders:TrustedNetworks`). Svuotare `KnownNetworks` e `KnownProxies` senza rimpiazzarle, che è ciò che si faceva, non vuol dire «fidati di Cloudflare» ma «fidati di chiunque»: il rate limiter di `/auth/*` si aggirava cambiando un header a ogni richiesta, e la colonna `ip` di `hub_audit_log` (§7, che questa revisione smette di lasciare vuota) l'avrebbe scelta chi scriveva. Con lo schema finalmente affidabile si aggiungono anche **HSTS** (30 giorni, senza `includeSubDomains` né preload: l'hub è un host sotto un dominio condiviso, e una policy HSTS è reversibile solo quanto il suo `max-age`) e la **redirezione a https**, entrambe dopo `UseForwardedHeaders`. Design §2.3 precisata.

(3) **Lo snapshot `ref_` cancella ciò che IVAO non elenca più**, ma solo su risposta non vuota. Il job faceva solo upsert, quindi una FIR dismessa restava per sempre in `ref_ivao_centers` e continuava a far riconoscere posizioni staff obsolete tramite `IFirDirectory`, cioè permessi. Vale perché i due endpoint rispondono con **l'insieme completo** per un paese (misurato: 7 centri e 221 aeroporti per l'IT); se diventassero paginati o incrementali la decisione va riaperta, ed è scritto nella nota.

Corretti inoltre cinque difetti senza rango di decisione (la lingua di un nuovo membro, che la regola documentata non riusciva mai a decidere; il secondo tempo dell'interceptor che lasciava una transazione aperta quando falliva; il ramo di errore del sync che committava metà snapshot; i permessi duplicati nel cookie; il cookie `hub.auth` senza `SecurePolicy`), chiuso l'N+1 delle proiezioni **con un anticipo su F5** — leggere una volta per salvataggio invece di tre query per riga, dentro la transazione della scrittura — e portate `cms_search_index` e `cms_calendar_entries` **sotto il global query filter**, che F8 §6 dava per compito proprio e ora trova già fatto. `docs/internal/HANDOFF.md` §8 tiene il conto completo, comprese le **undici segnalazioni rientrate** perché erano cose che il piano di implementazione già prevedeva.

**Changelog 0.24** (3 set 2026, sera): **licenza decisa — Apache-2.0**, copyright «2026 Carmine Granato» (§15.5 punto 5, che restava aperto fra MIT e Apache-2.0; il criterio «coerente con gli SDK `ivao-italy`» non decideva da solo, perché quell'organizzazione è mista). Il file `LICENSE` porta ora il testo canonico completo al posto del `TBD`, che alla lettera non concedeva niente a nessuno e rendeva non forkabile un repository che si presenta come forkabile. Nessun header di licenza nei singoli file: Apache-2.0 li raccomanda ma non li impone, e sarebbero rumore in ogni diff. Il file **`NOTICE` invece c'è fin da subito** (deciso da Carmine subito dopo): oggi porta solo l'attribuzione di questo progetto, ma è il posto dove va ogni attribuzione di terzi che il codice dovesse incorporare, ed è l'unica cosa che la licenza chiede a un fork di portarsi dietro alla lettera — averlo dal primo giorno significa che chi forka lo trova già, invece di doverselo inventare. Metterlo anche nel pacchetto pubblicato è compito di F5 (§D/F5 punto 5). `README.md`, `docs/FORKING.md`, design `01` §10 e HANDOFF aggiornati; nota in `docs/internal/decisions/2026-09-03-licenza.md`.

**Changelog 0.23** (3 set 2026, sera): chiusa la fase **F4**, la spina dorsale del dominio (PR #6). Due correzioni al design `01`, decise da Carmine e documentate in `docs/internal/decisions/`. (1) **`IProjectable.Project()` riceve un `ProjectionContext`** (lingue della divisione, lingua di default, `BlockDocumentWalker`): un'entità EF non si fa iniettare niente, ma un contenuto per proiettarsi ha bisogno delle lingue — cablarle sarebbe esattamente ciò che un hub forkabile non può fare, e farlo al posto suo nel `ProjectionWriter` toglierebbe a quello la sua unica ragione di esistere, cioè essere generico. Design §3.6 aggiornata. (2) **`ICurrentUser` fa due domande separate**, `Has(permission, department)` («su questa riga?») e `HasAny(permission)` («in generale?»), al posto di un solo metodo con il dipartimento opzionale: il comportamento è quello che §3.7 già pretendeva — senza risorsa basta un dipartimento qualsiasi, altrimenti in F5 la lista del back-office si chiuderebbe in faccia a ogni coordinatore — ma smette di dipendere da cosa significhi un `null`. Design §3.3 e §3.7 aggiornate. Inoltre **`LocaleCatalog` passa da F4 a F5**: il perimetro di F4 non lo elencava e il primo che ne ha davvero bisogno è il `ValidationProblem` di `MapCrud`; con lui si sistema anche il pacchetto pubblicato, che porta le lingue in `wwwroot/locales/` (per la SPA) ma non alla radice, dove le cerca il backend, e non porta affatto i `config/*.example.json` (piano `02` §D/F5).

Allineata inoltre tutta la documentazione a ciò che il codice fa davvero: design `01` a v1.2 (§3.4 — le righe di audit si scrivono nel secondo tempo come le proiezioni, e il flag di rientranza è per contesto, non un campo di `HubDbContext`; §3.5 — i nomi veri delle proprietà del filtro e il fatto che leggono `ICurrentUser` a query lanciata; §5.3 — la firma vera del walker), i **codici di dipartimento del changelog 0.21 che erano rimasti negli esempi** (§9.2 del piano, §3.3/§5.6/§6.4/§7.3/§8 del design, §D/F5-F6-F8 del piano `02`), e la documentazione pubblica: `README.md` e `docs/FORKING.md` dicevano ancora «phase F1» e «phase F0».

**Changelog 0.22** (3 set 2026): il file `config/ivao-oauth.json` guadagna la chiave **`ApiScopes`**, separata da `Scopes`: gli scope che l'applicazione chiede per se' con `client_credentials` non sono quelli che si chiedono al membro (`client_credentials` non ha `openid`, `profile` o `email` da chiedere). **Misurato il 3 set 2026 contro l'API vera**: per `/v2/centers` e `/v2/airports/all` basta un token `client_credentials` **senza alcuno scope**, quindi `ApiScopes` resta vuoto finche' non servira' `tracker` o simili; le credenziali della divisione IT coprono entrambi gli endpoint (7 centri e 221 aeroporti). Le fixture di `Ivao:UseFixtures=true` restano per la CI e per chi forka senza credenziali. Aggiornate §6.1 e il design `01` §2.2 e §4.6.

**Changelog 0.21** (3 set 2026): i codici dei dipartimenti diventano quelli che usa **IVAO**, confermati da Carmine: `HQ`, **`SOD`**, **`FOD`**, **`AOD`**, **`TD`**, **`MD`**, **`ED`**, **`PRD`**, **`WD`** (prima erano `HQ`, `SO`, `FO`, `AO`, `TR`, `MB`, `EV`, `PR`, `WM`). Non è un suffisso meccanico: ATC operations è `AOD` ma training è `TD`, e l'headquarters resta `HQ`. I **suffissi delle posizioni staff** non cambiano (`AOC`, `AOAC`, `AOA1`, `TC`, `TAC`, `TA1`, `T01`…): cambia solo il dipartimento su cui mappano. La colonna `owner_department` passa da `varchar(2)` a `varchar(4)` con una migrazione **additiva** (`WidenDepartmentCodes`) che converte anche le righe già scritte; `Initial` non è stata toccata. Aggiornate §7 e il design `01` §3.2.

**Changelog 0.20** (2 set 2026, notte): le cartelle di runtime prendono un nome **inglese**, coerente con la regola §4.2 «tutto ciò che non è documentazione interna è in inglese»: la cartella dei segreti si chiama **`secrets/`**, quella della diagnostica **`diagnostics/`** e il file di avvio **`startup.txt`** (prima erano `segreti/`, `diagnostica/` e `avvio.txt`). I nomi italiani venivano da vIPI, che resta un riferimento su *come* funziona il deploy su Plesk, non un vincolo sui nomi. Aggiornate §2.5, §11.3, §14 e il design `01` §2.3-2.4; chi forka non trova più una parola italiana dentro una path.

**Changelog 0.19** (2 set 2026, notte): chiarito che un **modulo non è un plugin caricato a runtime**: si aggiunge nel monorepo e si ricompila (niente NuGet di `Core`, niente `AssemblyLoadContext`, niente bundle JS dinamici — scartati per costo, §16.9 e design `01` §6.5). Per lasciare aperta la porta a costo zero, il confine del modulo vale anche nella SPA: tutto il frontend di un modulo sta in `web/src/modules/<key>/` con un manifest unico (blocchi, widget, route, namespace i18n); elenchi **espliciti** dei moduli in `IvaoHub.Web/Modules.cs` e in `web/src/modules/index.ts` (niente scansione degli assembly); regola ESLint che vieta import tra moduli e da `features/` verso `modules/`. §5.1 aggiornata. Aggiungere un modulo = un progetto + una cartella + due righe.

**Changelog 0.18** (2 set 2026, sera): scritti `docs/internal/01-design-m0.md` (firme di `Localized<T>`, interfacce trasversali, interceptor unico con guardia di scrittura per dipartimento, `IProjectable`, grammatica e matrice dei permessi, `MapCrud`, `/api/me`, `IModule`, envelope di `body_json`, set minimo di blocchi, publish con cattura `frozen`, template seedati, convenzioni UI, ricette di routing, test della spina dorsale) e `02-piano-implementazione-m0.md` (fasi F0–F9 con criteri di accettazione e prompt di apertura per Claude Code). Decisioni: **TanStack Router** al posto di React Router (§3.3, §5.3); **deploy su staging Plesk fuori da M0**, spostato a M1 (§13); icone **`lucide-react` confermate** (dipendenza di Atmosphere 3.1.0, §16.C); blocchi Data risolti lato server da `IDataBlockProvider` registrati per tipo (cattura `frozen` nel servizio di pubblicazione, `live` via `/api/blocks/data/{type}`; il backend continua a ignorare `props`); `security_stamp` in `hub_users` per invalidare il cookie al cambio di grant/superadmin; `cms_search_index` con una riga per lingua (`source_module, source_id, locale`) e FULLTEXT su titolo/testo (è una proiezione riscritta a ogni upsert, non una tabella di traduzioni; nessuna colonna cablata per lingua, per la forkabilità); OpenAPI generato a build-time; unicità slug su `(kind, slug, is_template)`; `MapCrud` in modalità dipartimentale/globale; pagine di sistema seedate in M1, in M0 solo i template. Versioni rivalidate: Pomelo resta 9.0.0 (nessuna 10.x), TanStack Router 1.170.

**Changelog 0.17** (2 set 2026): analisi pre-M0 con il criterio «quanto meno codice possibile, ogni pezzo scritto una volta». Blocchi Data con `renderMode` live/frozen catturato alla pubblicazione (§9.3). Nuova **§16 Meccanismi generici** (15 punti decisi): traduzioni in colonna JSON `Localized<T>` al posto delle tabelle `*_translations`; colonne trasversali come interfacce + un interceptor EF + un solo authorization handler per dipartimento; grammatica dei permessi; proiezioni (calendario, ricerca, award) via `IProjectable` nella stessa transazione, senza bus di eventi né MediatR; un solo motore lista+form nel back-office; un solo endpoint di bootstrap; un solo set di file di lingua; un solo progetto `IvaoHub.Core` (niente `Infrastructure`/`Content` separati); niente `/api/v1`; niente prefisso lingua né prerender per ora; roster staff = chi ha fatto login almeno una volta. **§9.3 riscritta**: pagine, news e documenti diventano **un solo contenuto a sezioni** (`cms_contents`, §7) con **template** che sono contenuti anch'essi, sul modello `Document`/`SectionCatalog` di vIPI; regole di propagazione dei template e chi può crearli. §5.1, §5.2, §5.3, §7, §9.1, §9.4, §9.5, §9.7, §13 e §15 allineate. §16.C: convenzioni UI (icone, componenti ammessi, pagina ui-kit) da fissare nel design di M0. §16.E: processo per i cambi in corso d'opera (classifica a/b/c, checklist PR, test della spina dorsale) e `CLAUDE.md` (privato, gitignored, in italiano) come raccolta delle regole operative.

**Changelog 0.16** (1 set 2026, notte): documentazione degli aeroporti/avvicinamenti militari — decisa l'opzione "fonte unica con viste per pubblico": si scrive solo nelle vSOP di vIPI, che **già oggi** permettono di marcare ogni sezione come *per ATC*, *per piloti* o *per tutti*; manca solo l'endpoint API che espone le sezioni piloti (lavoro nel backlog di vIPI) e la resa nell'hub, che le mostra dentro `/pilots` e nella pagina SO come già fa con le statistiche ATC. Aggiornate §9.4 e la tabella collaborazioni in §9.7.

**Changelog 0.15** (1 set 2026, notte): contratto `IModule` **confermato** dopo verifica sui casi reali di collaborazione tra moduli (§9.7): Events↔Training via calendario unico; ATC↔Events via `ref_` + API vIPI; FlightOps↔Events risolto spostando gli **award nel nucleo** (catalogo + assegnazioni, sempre manuali: il sistema *segnala* a chi assegna, mai assegnazione automatica; `Awards.Assign` configurabile per divisione); SpecialOps↔ATC: la documentazione degli aeroporti/avvicinamenti militari — info ATC **e** piloti — resta in vSOP/vIPI curata dal SOD, l'hub la linka. §15.11 chiusa.

**Changelog 0.14** (1 set 2026, sera): nuova **§9.7 Contratti trasversali**: comportamento in `maintenance` (contenuti in sola lettura, azioni 503, job in pausa), widget di dashboard registrati dai moduli, notifiche e preferenze nel nucleo, privacy (nessun profilo membro pubblico nell'hub: si linka il profilo IVAO ufficiale; GDPR allineato alle norme IVAO, niente export dati utente), ricerca globale con indice centrale nel nucleo alimentato dai moduli; bozza del contratto `IModule` ⚠️ in discussione.

**Changelog 0.13** (1 set 2026, sera): Special Operations entra nel catalogo come **primo modulo opzionale** (`modules.specialops`, acceso per IT), contenuto segnaposto da definire col dipartimento SO — il vSOP militare resta in vIPI; blocco `testimonial` aggiunto al set (§9.3), contenuti di proprietà PR; registro **Virtual Airlines** dentro il modulo `flightops`, mostrato in `/pilots`; chiarito che SES (Slot Events) del template HQ per noi è il `booking_mode` dentro Events.

**Changelog 0.12** (1 set 2026): catalogo moduli deciso. Principio "dipartimento = proprietà, modulo = logica" (§9.0); nucleo editoriale department-aware con pagine a blocchi, documenti per dipartimento e calendario unico (§9.1, §9.3–9.5); quattro moduli di dipartimento obbligatori: Events, Flight Ops (tour), Training, ATC (vIPI) (§9.2); Onboarding non è più un modulo ma una pagina; test system sospeso; ordine di uscita Events → Tours → Training (§13); Events senza migrazione dello storico di `ivao-booking` (§12). Ricerca sul backend del template HQ va.ivao.aero (§2.3-ter).

---

## 1. Obiettivi e vincoli

### 1.1 Obiettivi

1. Un unico punto d'ingresso per la community italiana IVAO, con login IVAO, che inglobi i servizi oggi sparsi su siti secondari (training, booking eventi, onboarding, tour; le info operative ATC restano in vIPI, **raggiunto con un link** — il montaggio nell'hub è sospeso dal 13 set 2026, `decisions/2026-09-13-staccarsi-da-vipi.md`) invece di linkarli.
2. Aderenza al design system ufficiale IVAO **Atmosphere**, così che il sito sia riconoscibile come "IVAO 2.0" e non come un sito divisionale fatto in casa.
3. **Forkabilità**: un'altra divisione deve poter clonare il repository, cambiare un file di configurazione e i file di lingua, e avere il proprio hub funzionante. Nessun "IT" hardcodato nel codice.
4. Manutenibilità da parte di **una sola persona**: pochi pezzi mobili, stack che Carmine già padroneggia (C#/.NET), deploy ripetibile.
5. Migrazione dei dati dai servizi esistenti dove ha senso, senza big-bang: i vecchi servizi restano vivi finché il modulo corrispondente non è pronto.

### 1.2 Vincoli non negoziabili

| Vincolo | Implicazione |
|---|---|
| Hosting **Plesk Linux** (Passenger, solo FTP, Cloudflare davanti — vedi §2.5) | Un processo ASP.NET Core self-contained per (sotto)dominio, dietro nginx di Plesk. Niente Docker in produzione, niente shell, niente servizi aggiuntivi (Redis, RabbitMQ). Migrazioni all'avvio, segreti in cartella dedicata. |
| **MariaDB 11.4.10** | Provider EF Core: Pomelo 9.x (supporta esplicitamente MariaDB 11.4). Charset `utf8mb4`, InnoDB, tutte le date in UTC. |
| **Autenticazione IVAO OAuth2/OIDC** | Nessun account locale: l'identità è sempre quella IVAO. Credenziali (client_id/secret) da richiedere a web@ivao.aero con la lista dei redirect URL. |
| **Atmosphere** | È un pacchetto React (`@ivao/atmosphere-react` v3, Tailwind v4, Node ≥ 20, React 18/19). Usarlo appieno vincola il frontend a React. |
| Bilingue IT/EN | i18n dal giorno zero, sia nella UI sia nei contenuti editoriali. |

---

## 2. Cosa ho trovato (ricerca)

### 2.1 Il sito attuale `it.ivao.aero`

Tecnologia: **Blazor Web** (.NET, `blazor.web.js`) + Bootstrap 5.3, con login proprio su `/Account/Login`. Struttura: Home, Chi siamo, Piloti, ATC, Eventi, Special Ops, Calendario attività. Quasi tutta la documentazione è dietro login ("facendo il login puoi avere accesso a tutta la documentazione"). In homepage: widget "ATC schedulati oggi" (da ATC Scheduling HQ), prossime attività, partner random, link ai social.

Il sito attuale è quindi essenzialmente un **portale di contenuti + calendario**; i servizi veri sono altrove.

### 2.2 I servizi satellite oggi

| Servizio | URL | Cosa fa | Tecnologia nota | Proprietà |
|---|---|---|---|---|
| Training (PATS) | `training.ivao.it` | Richiesta training pratici e esami dopo il teorico, accordo date con trainer, mock exam PP/ADC | Web app con login IVAO | Divisione IT |
| QuickOverview | `quickoverview.ivao.it` | Info operative aeroporti/FIR italiane (LIBB, LIMM, LIPP, LIRR), vPIV/FLIP, vAOIS | v2.6.0, pubblico | Divisione IT — **destinato a sparire: vPIV e il resto confluiscono in vIPI** |
| Onboarding wizard | `welcome.it.ivao.aero` | Guida passo-passo per i nuovi membri | JS statico (repo `ivao-italy/onboarding`) | Divisione IT — diventa una **pagina a blocchi** `/start` (§9.3), non un modulo |
| Booking RFE | repo `ivao-italy/ivao-booking` | Prenotazione slot per Real Flight Event | PHP + MySQL, OAuth IVAO | Divisione IT (fork) |
| Tour system | `tours.th.ivao.aero?div=IT` | Tour divisionali, report leg | PHP, gestito da TH | HQ/altra divisione → **modulo `flightops` dell'hub** (§9.2), assorbe il progetto `Ivao Italy Toursystem` e `AutomaticValidatorTour` |
| Test system | — | Esami a crocette anti-AI | progetto Carmine (C#) | Divisione IT — **sospeso**: rientra solo se Carmine lo ripropone |
| **ATC Services (vIPI)** | `atc.it.ivao.aero` | vSOP (documentazione operativa ACC/APP/aeroporti/vLOA per FIR LIBB, LIMM, LIPP, LIRR, guida, vista Live con AoR top-down), vSOP militari, biblioteca allegati (incl. tipo **PIV**), statistiche ATC personali, Aurora Profile Swapper + bridge desktop Aurora, spazi aerei 3D, editor staff con release AIRAC e traduzione IT/EN | **Blazor Server** net8 (librerie multi-target net8/net10), Clean Architecture (`Vipi.Domain/Application/Infrastructure/Ui/Hosting/Host`), EF Core + Pomelo 8 su **MariaDB 11.4.10**, ~5 000 test, OIDC IVAO standalone, Apache-2.0. **È un modulo montabile in-process in un host ASP.NET Core** (`AddVipiModule`/`MapVipiModule`, prefisso fisso `/services/vsop`) | **progetto Carmine, in produzione dal 16 ago 2026 (v1.3.0)**, in `D:\Programmazione\IVAO_Test\vIPI Ivao Italy` |
| ATC Scheduling | `atc.ivao.aero` | Prenotazione posizioni ATC | IVAO 2.0 | **HQ — solo integrazione via API** |
| Calendario training/esami | `it.ivao.aero/events/calendar` | Eventi ATC Training/Exam con trainer/esaminatore | nel sito Blazor | Divisione IT |
| Discord | `discord.ivao.it` | Community | Bot C# (repo `ivao-italy/discord`) | Divisione IT |
| Forum, WebEye, Wiki | HQ | — | — | **HQ — solo link** |

La org GitHub `ivao-italy` è quasi interamente **C#**: `Ivao.It.IvaoApiSdk` (SDK per API IVAO), `Ivao.It.WhazzupData.SDK`, bot Discord, AuroraHelper. Questo è capitale riutilizzabile.

### 2.3 Atmosphere (design system IVAO)

Repository monorepo pnpm con due pacchetti pubblicati su npm:

- **`@ivao/atmosphere-brand` 3.0.0** — sorgente di verità *framework-neutral*: token DTCG (`tokens.json`), CSS custom properties (`--ivao-color-atmos-700`, `--ivao-font-sans`…), adapter tema Tailwind v4 (`theme.css` → utilities `bg-atmos-700`, `text-fuselage-800`, `font-head`).
- **`@ivao/atmosphere-react` 3.1.0** — libreria componenti React basata su shadcn/ui + Radix: accordion, alert, badge, button, calendar, card, carousel, checkbox, command palette, **data-table** (TanStack), date-picker, dialog, dropdown, **navbar**, **navigation-menu**, **sidebar**, pagination, popover, progress, select, sheet, skeleton, slider, switch, table, tabs, toast, tooltip, typography, **dark-mode-toggle**, ivao-logo. Documentazione Storybook su `ivaoaero.github.io/atmosphere/main`.

Palette: `atmos` (blu brand, default 700 `#0d2c99`), `ocean` (blu secondario, default 600), `fuselage` (grigi/neutri 50–950), semantici red/green/yellow/blue, colori prodotto (Aurora verde-teal, Altitude blu notte, Artifice arancio, Creators viola). Font: **Poppins** per i titoli, **Nunito Sans** per il testo, **IBM Plex Mono** per il mono. Dark mode via classe `.dark`. Container max 87.5rem.

Requisiti: Node 20+, React 18.2+, Tailwind CSS v4, browser moderni (Safari 16.4+, Chrome 111+, Firefox 128+).

**Conseguenza:** con React si usa tutto; con Blazor/Razor si userebbero solo i token e si ricostruirebbero ~45 componenti a mano. È la ragione principale della scelta di stack.

### 2.3-bis Il "sito di default" IVAO per le divisioni (`va.ivao.aero`)

HQ propone alle divisioni un sito template (esempio vivo: IVAO Vatican). È una **one-page** con pagebuilder e temi: navbar (logo IVAO, nome divisione, selettore lingua, menu), hero a gradiente navy→blu con eyebrow verde maiuscolo, titolo, due CTA e **tile numeriche** (membri attivi, prossimi eventi); sezioni About, Events, News, Virtual Airlines, Contact (form solo dopo login IVAO); footer con "Staff Login" e i link legali HQ (Terms, Privacy, IP Policy). Il tema `ivao-classic.css` usa **la palette Atmosphere** (`--ivao-primary #0D2C99` = atmos-700, `#091D66` ≈ atmos-800, `#3C55AC` = ocean-600, verde `#2EC662` e rosso `#E93434` semantici), Poppins per la UI e Nunito Sans per i titoli, radius 12px, ombre blu morbide, container 1140px. Niente dark mode.

**Cosa ne prendiamo** (§8): il ritmo della home pubblica (hero + numeri + eventi + news + contatti), le tile numeriche vive, l'eyebrow di sezione, il form di contatto dietro login, il footer legale HQ, il selettore lingua in navbar. **Cosa no**: la struttura one-page ad ancore (l'hub ha molte sezioni vere), il pagebuilder (abbiamo il CMS), l'assenza di dark mode. Conferma utile: un hub in Atmosphere è visivamente coerente con ciò che HQ già propone, e una divisione che passa dal template all'hub non cambia look.

### 2.3-ter Il backend del template HQ (`va.ivao.aero/backend`, v3.7.6) — visto il 1° set 2026

Osservato con il login staff di Carmine (Module Manager, User Management, Audit Trail e Site Settings non accessibili: `no_permission`). Serve come riferimento di *cosa* offrono le divisioni che usano il template, non di *come* lo costruiamo.

- **Catalogo**: Events (scope Divisional/HQ/RFO/RFE; tipo Online/Live/Training/Exam; booking slot), SES – Slot Events, Live Network, Calendar, Tourcenter (tour, award, validazione PIREP, submission award, import, statistiche), TDCenter (richieste, sessioni, group training, disponibilità trainer, calendario training, flight briefing, esiti/storico, staff TD, GCA holders, import, settings), Virtual Airlines, LoA/SOP (documenti con tipo/categoria/versione/stato), Page Builder, News & Posts, Contact Messages, Media Library, Discord Bot, Mail, IVAO API; amministrazione: User Management, Module Manager, Audit Trail, Site Settings. UI in 5 lingue.
- **Page Builder**: pagina = albero **Section** (sfondo, padding S–XL, larghezza narrow/default/wide/full) → **Row** (preset di colonne su griglia 12, gap, allineamento verticale) → **Block**. 24 blocchi in 5 gruppi: Content (Text, Hero, Image, Video, Embed), Layout (Card Grid, Icon Grid, Columns, Gallery, Logo Grid, Tabs), Data (Stats, Network Stats, Virtual Airlines, Calendar, Table, Progress/Timeline), Interactive (Accordion/FAQ, Testimonial, Call to Action, Alert/Notice, Button Group), Structure (Spacer, Divider). Ogni blocco ha un pannello proprietà a form (Card Grid: colonne + per card icona FA, titolo, descrizione, link). I blocchi *Data* leggono dai moduli: è ciò che rende le pagine vive. Pagine su `/page/{slug}`, bozza/pubblicata, template di partenza (Landing, About Us, Services, Events, Contact), anteprima desktop/tablet/mobile.
- **Cosa ne prendiamo**: il modello dati a blocchi e l'idea dei blocchi Data (§9.3); l'organizzazione di TDCenter e Tourcenter come checklist funzionale per Training e Flight Ops. **Cosa no**: il canvas drag & drop (il pezzo più costoso, e mantenuto da HQ), SES come modulo separato (per noi è il `booking_mode` di Events) e LoA/SOP (è vSOP, sta in vIPI). Virtual Airlines, Testimonial e Special Operations rientrano in forma diversa: registro VA in `flightops`, blocco `testimonial` di PR, modulo `specialops` opzionale (§9.6).

### 2.4 Autenticazione IVAO

- Provider **OpenID Connect standard**: discovery su `https://api.ivao.aero/.well-known/openid-configuration`; token endpoint `https://api.ivao.aero/v2/oauth/token`.
- Flussi: **authorization code** (utente, con client secret lato server, PKCE opzionale) e **client credentials** (server-to-server, per chiamare le API IVAO senza utente). Authorization code valido 5 minuti, access token 1 ora, refresh token disponibile.
- Scope documentati: `openid profile email discord location birthday configuration tracker flight_plans:read/write bookings:read/write friends:read/write training supervisor` (alcuni non ancora implementati).
- Userinfo: `GET /v2/users/me` con `Authorization: Bearer`.
- Claim utili per i ruoli: `ivao.aero/staff_positions` e `ivao.aero/permissions` (mappati nel sample ASP.NET Core `Ivao.AspNetCore.Authentication.OpenIdConnect`, che usa `Microsoft.AspNetCore.Authentication.OpenIdConnect` con `GetClaimsFromUserInfoEndpoint = true`, validazione nonce disabilitata, `SaveTokens = true`).
- Credenziali: per lo **sviluppo** si usano le credenziali di test di Carmine (legate al suo account IVAO, riciclabili tra progetti; quelle pubbliche nel README funzionano solo su `/v2/users/me`). Per la **produzione** le credenziali divisionali verranno inserite dalla divisione nel file JSON dedicato al momento del caricamento del sito. La registrazione dell'app lato IVAO richiede due URL: l'**URL di richiesta del login** (la pagina del nostro sito da cui parte il login, es. `https://<dominio>/auth/login`) e l'**URL di redirect** (la callback, es. `https://<dominio>/auth/callback`); entrambi devono coincidere esattamente con quelli configurati nel JSON.
- Nota del README: "IVAO 2.0 websites (Webeye, FPL, Tracker)" sono SPA React con `oidc-client-ts` + PKCE senza backend.

### 2.5 Plesk e MariaDB — com'è davvero il server (dai deploy di vIPI)

Il server di produzione è lo stesso su cui gira oggi `atc.it.ivao.aero`, quindi i suoi `deploy/atc-ivao/LEGGIMI-*.md` sono la fonte più affidabile che abbiamo. Fatti verificati sul campo tra il 16 e il 31 agosto 2026:

| Fatto | Conseguenza per l'hub |
|---|---|
| Sottoscrizione Plesk `it.ivao.aero`; l'app ATC vive in `/var/www/vhosts/it.ivao.aero/public_atc/` | L'hub sarà un'altra cartella della stessa sottoscrizione (`httpdocs/` o `public_hub/`). Stesso utente di sistema (`itivao`). |
| Le app .NET sono avviate da **Phusion Passenger** (start command `dotnet …/X.dll`), **non** dal .NET Toolkit; riavvio toccando `tmp/restart.txt` | Pacchetto **self-contained linux-x64** (il runtime viaggia nel pacchetto: non dipendiamo dalla versione .NET installata → .NET 10 è possibile). **Lo stesso comando di vIPI vale per l'hub** (misurato il 27 set 2026, nota `2026-09-27-il-pacchetto-misurato-prima-del-server`): un `dotnet` installato di qualunque versione passa la mano al runtime del pacchetto, e non serve il bit di esecuzione; `./IvaoHub.Web` con `755` solo su un server senza .NET. Serve ICU. **Dal 28 set 2026** (nota `2026-09-28-l-avvio-a-freddo`): Passenger spegne l'hub dopo **10–30 s** di inattività, e il risveglio costa **8–10 s** sul server di prova (mediana 8,4 s); l'inattività non la decide la divisione. È quasi tutta CPU: modelli EF (~30%), lavoro d'inizializzazione sul database (~33%), tabella delle rotte alla prima richiesta (~14%), avvio di .NET (~10%). ReadyToRun, le migrazioni dei moduli solo se pendenti e TieredPGO spento lo portano a **~4,9 s stimati**; **i 2–3 s non si raggiungono dal codice**: solo un processo che resta vivo, cioè l'host. **Misurato sul server** (`diagnostics/starts.txt`, 28 set 2026, piano 1.23): con la 0.2.4 la prima risposta dopo una pausa scende da ~8,4 s a **5,4 s** di mediana (8 avvii; pronto in 4,2 s); con la 0.2.7 e il marcatore d'inizializzazione (11 avvii saltati) pronto in **3,9 s** (il migliore 3,0 s), prima risposta a **5,35 s**. Leggere il marcatore costa ~0,55 s, perché è la prima query EF del processo; restano i modelli EF (1,2–1,7 s, fino a 4,5 s con l'host carico), il runtime (~0,6 s) e i servizi (~0,4 s), e i modelli compilati di EF non si possono (filtri globali): **dal codice resta poco da togliere**. ⚠️ **Il doppio avvio a freddo**: dopo un avvio lento (8–12 s, per lo più dopo 10–15 min di silenzio) Passenger a volte spegne il processo circa un secondo (o 20–30 ms) dopo la prima risposta, e la pagina paga un secondo avvio (2 volte su 8 con la 0.2.4, 2 su 11 con la 0.2.7), come se contasse l'avvio come inattività. Lo toglie solo l'host; l'hub che chiama sé stesso per restare sveglio aggirerebbe la sua regola e **aspetta** (Carmine, 28 set 2026), se mai con il sì di Ivao.It (§11.3 punto 9). **Dal 6 ott 2026** (0.6.3, #218): quando dopo una consegna Passenger avvia due processi insieme, **ne inizializza uno solo** e l'altro aspetta (§11.3 punto 5, issue #203). **Dal 18 ott 2026** (0.9.2, #298, nota `2026-10-18-i-tempi-delle-richieste`, piano 1.38): con la 0.9.0 sulla prova (155 avvii di `starts.txt`) Passenger uccide il processo dopo **8–53 s** di silenzio, quindi quasi ogni visita dopo una pausa è un avvio a freddo, con la prima risposta a **6,7 s** di mediana (p90 9,9 s) e pronto in 5,2 s; ora `starts.txt` divide i tempi dell'avvio fra **compilazione**, **database** (il primo collegamento compreso) e il resto, e `diagnostics/requests-…` dice dove va il tempo di ogni richiesta (§11.3 punto 2). I numeri quando Carmine porta i file. **Dal 22 dic 2026** (#583, nota `2026-12-22-i-delegati-degli-endpoint-alla-prima-chiamata`, piano 1.64): la parte più grande di quello che segue «pronto» era la **tabella delle rotte**, che compilava il delegato di ogni endpoint dentro la prima richiesta e prima della pipeline, quindi fuori dai tempi di `requests-…`; ora ognuno si compila alla sua prima chiamata (§11.3 punto 1). Sul server il guadagno è stimato, 1–1,5 s a risveglio: si legge in `starts.txt`, `first answer at` meno `ready in`, prima e dopo il 25 dic 2026, quando la 0.28.3 è arrivata sulla prova (piano 1.65). |
| Accesso solo **FTP**, confinato alla cartella dell'app; niente shell; i pacchetti li carica **il committente** (staff Ivao.It), non Carmine. **Dal 28 set 2026** sull'installazione di prova carica **Carmine**, via FTP in `webapp/` (§11.3 punto 8); chi carica in produzione è ancora da decidere | Deploy = zip + foglio istruzioni; niente `dotnet ef database update` a mano; le migrazioni girano **all'avvio** dell'app (`Database.Migrate()`), quindi vanno progettate **additive e sicure**. |
| La cartella dell'app **è stata il document root**: `appsettings.Production.json` fu scaricabile (24–25 ago); ora davanti c'è **Cloudflare** e le direttive nginx negano i file sensibili | I segreti stanno in `secrets/<nome-non-indovinabile>.json` (l'app carica ogni `*.json` di quella cartella, che vince su appsettings); deny nginx su `appsettings*.json`, `*.dll`, `*.pdb`, `diagnostics/`, `secrets/`, `keys/`. Forwarded headers da Cloudflare. |
| Data Protection: le chiavi devono stare in una cartella **scrivibile e persistente dentro l'app** (`vipi-keys/`), da non cancellare a ogni upload | Stessa soluzione: `hub-keys/` + avviso in grassetto nel foglio di aggiornamento. Perderla slogga tutti. |
| MariaDB **11.4.10** condivisa: `max_user_connections` ~25–50, pool limitato a 20, `max_allowed_packet` non confermato, **backup non confermato** (A9), utente creato dal pannello con privilegi non verificati; **formato del log binario non verificato** (10 ott 2026, M4, E6a: con `STATEMENT` una transazione `READ COMMITTED` non scrive, e le prenotazioni degli eventi e il segno del loro promemoria la usano) | Pool ≤ 15 per l'hub (condivide il tetto con vIPI!), upload file su disco e non in `longblob`, migrazioni che non richiedono `DROP`, e la domanda backup va chiusa **prima** del primo dato reale. **Il log binario si prova con la prima prenotazione sull'installazione di prova**, che sta sullo stesso server, prima di aprire le prenotazioni a un evento vero (deciso da Carmine sulla #233; il database di produzione sarà nuovo, sullo stesso server). |
| WebSocket passano dal proxy (Blazor Server funziona in produzione) | Se un giorno servisse SignalR nell'hub, è fattibile. |
| I due database (hub e vIPI) si leggono a vicenda **solo attraverso viste `v_share_`** (14 set 2026, §9.7). ✅ Risposta di chi amministra (27 set 2026): **ogni utente della sottoscrizione accede a tutti i database**, e non si può legare un utente a uno solo | Nessun utente dedicato: ognuno legge le viste dell'altro **con il suo utente**, da una stringa di connessione a parte (`AtcData` nell'hub). **Le regole le fa rispettare il codice** — solo viste `v_share_`, solo lettura, un test di architettura — e i segreti diventano la chiave di tutti e due i database (nota `2026-09-27-i-dati-condivisi-senza-isolamento`). |
| Un pacchetto consegnato in una "finestra cieca" (nessuno che possa ripristinare) è un rischio reale | Finestre di consegna concordate; ogni pacchetto porta un **timbro di versione** visibile (`/api/version`) e una sonda di verifica post-deploy. |

Note residue:
- **Next.js non è supportato ufficialmente** da Plesk; Node.js serve solo in CI per la build della SPA.
- **Pomelo**: la 9.0.0 (ago 2025) supporta MariaDB 11.4 e EF Core 9; gira su runtime .NET 10. ⚠️ Non esiste ancora Pomelo per EF Core 10. vIPI oggi usa Pomelo 8 su **net8, la cui fine supporto è il 10 novembre 2026**: il problema è comune ai due progetti e va risolto una volta sola (vedi §9 riga 7b e §15).

---

## 3. Decisione di stack

### 3.1 Scelta: **ASP.NET Core 10 (API + host) + React SPA con Atmosphere**, deploy come *un solo processo*

```
┌──────────────────────────── Plesk (dominio hub) ────────────────────────────┐
│  Cloudflare → nginx Plesk → Passenger (avvia `dotnet IvaoHub.Web.dll`)      │
│      │                                                                      │
│      ▼                                                                      │
│  Kestrel — IvaoHub.Web (.NET 10, self-contained)                            │
│   ├── /api/**            → controller/minimal API (JSON)                    │
│   ├── /auth/**           → login/callback/logout OIDC (BFF)                 │
│   ├── /health, /api/version                                                 │
│   └── /**                → wwwroot (React SPA buildata, fallback index.html)│
│                                                                             │
│  Hosted services (job schedulati: sync whazzup, mail, cleanup)              │
│      │                                                                      │
│      ▼                                                                      │
│  MariaDB 11.4 (stesso server Plesk)          api.ivao.aero (HTTPS, OAuth)   │
└─────────────────────────────────────────────────────────────────────────────┘
```

**Perché così:**

- *Un processo, un dominio*: niente CORS, niente secondo sito Node da tenere acceso, un solo punto di deploy. Per un manutentore singolo è la differenza tra "funziona" e "mi si è spento il frontend".
- *Atmosphere nativo*: la SPA React usa `@ivao/atmosphere-react` così com'è; il frontend è visivamente indistinguibile dai siti HQ.
- *Continuità con l'ecosistema IT-DIV*: SDK C# già esistenti (`Ivao.It.IvaoApiSdk`, Whazzup SDK), stesso stack del tour system e del test system → potranno diventare moduli dell'hub o condividere librerie.
- *Plesk-friendly*: pacchetto self-contained avviato da Passenger, esattamente come vIPI oggi; Node serve solo in CI per la build.
- *Sicurezza dei token*: con il pattern **BFF** (Backend-for-Frontend) access/refresh token IVAO restano sul server; il browser ha solo un cookie di sessione `HttpOnly` + `SameSite`. Il client secret non tocca mai il browser.

### 3.2 Alternative scartate

| Alternativa | Perché no |
|---|---|
| Blazor (come oggi) + token Atmosphere | Si perdono tutti i componenti Atmosphere; ricostruirli in Razor è lavoro enorme e diverge dal look HQ. Blazor Server inoltre soffre dietro proxy (SignalR/WebSocket su Plesk). |
| Next.js full-stack | Miglior DX React, ma Plesk non lo supporta ufficialmente; server custom + Node a runtime = fragilità in più. Stack lontano dal C# di Carmine e dagli SDK IT-DIV. |
| Laravel + Inertia/React | Ottimo su Plesk, ma stack nuovo per il manutentore; si perde la condivisione con tour/test system. |
| SPA React "pura" con `oidc-client-ts` (come i siti HQ) | Richiede comunque un backend per DB e job; e il PKCE public client espone gli access token IVAO nel browser. Meglio BFF. |

### 3.3 Versioni di riferimento (da rivalidare al kickoff)

| Componente | Versione | Note |
|---|---|---|
| .NET SDK/runtime | 10.x LTS | self-contained linux-x64, avviato da Passenger |
| EF Core + Pomelo MySql | 9.0.x + 9.0.x | ⚠️ EF Core 9 finché Pomelo 10 non esce |
| MySqlConnector | 2.6.2 | **riferito dal nucleo** dal 29 ott 2026 (0.14.1, nota `2026-10-29-il-mysqlconnector-corretto`, #418, per l'avviso GHSA-473q-m89c-ghf8): mai sotto 2.6.1; prima, la 2.4 che chiedeva Pomelo |
| Node (solo build/CI) | 22 LTS | Atmosphere richiede ≥ 20 |
| pnpm | 10/11 | come il monorepo Atmosphere |
| React | 19 | supportato da Atmosphere 3.x |
| Vite | 7 | |
| TypeScript | 5.x | |
| Tailwind CSS | v4 | obbligatorio per Atmosphere 3 |
| `@ivao/atmosphere-react` / `-brand` | 3.1.0 / 3.0.x | dipende da `lucide-react` (set di icone, §16.C) |
| TanStack Query + **TanStack Router** | 5.x / 1.170.x | data fetching e routing type-safe — router **deciso** il 2 set 2026 (search params tipizzati con zod per il motore lista, integrazione nativa con Query); ricette in `01-design-m0.md` §7.3 |
| react-i18next + i18next | ultime | i18n frontend |
| Serilog | ultima | logging strutturato su file (Plesk) |
| Quartz.NET | ultima | job schedulati in-process |
| MailKit | ultima | SMTP (Plesk mail o esterno) |
| FluentValidation, Mapperly | ultime | validazione DTO, mapping source-generated |
| xUnit + Testcontainers (MariaDB) | ultime | test d'integrazione in locale/CI |

---

## 4. Forkabilità: il sito come "prodotto divisionale"

Sì, si può fare — ma va deciso ora, perché costa poco all'inizio e tantissimo dopo. Principio: **il codice non sa di essere italiano**. Tutto ciò che è specifico della divisione vive in tre posti soltanto.

### 4.1 I tre punti di personalizzazione

**Divisione e installazione** (27 set 2026, nota `2026-09-27-l-installazione-di-prova`): `division.json` dice come si comporta
la **divisione**, uguale in ogni sua installazione; ciò che distingue **un'installazione** dall'altra (la prova dalla
produzione) sta in `secrets/*.json` o nelle variabili d'ambiente, accanto ad `AllowedHosts`: `Installation:Domain` (il suo
indirizzo, che vince sul `domain` della divisione per ogni link assoluto) e `Installation:Preview` (privata: niente
indicizzazione, e dentro solo lo staff e i super amministratori).

1. **`division.json`** (o tabella `division_settings` con seed) — **solo ciò di cui il codice ha bisogno per comportarsi**, il minimo indispensabile:
   ```json
   {
     "code": "IT",
     "countryId": "IT",
     "name": { "it": "IVAO Italia", "en": "IVAO Italy" },
     "domain": "it.ivao.aero",
     "defaultLocale": "it",
     "locales": ["it", "en"],
     "timezone": "Europe/Rome",
     "icaoPrefixes": ["LI"],
     "modules": { "specialops": true },
     "departmentMailboxes": { "WD": "web@example.org" },
     "superAdmins": [704798],
     "firStaffScope": "all"
   }
   ```
   - `modules`: **solo i moduli opzionali** aggiunti in futuro (§9.6). I tre moduli di dipartimento — `events`, `flightops`, `training` — e il nucleo editoriale sono **sempre presenti** (decisione del 1° set 2026: obbligatori per IT e per chi forka; si spengono solo a caldo con `maintenance`, §4.2; `atc` è uscito dall'elenco il 13 set 2026). Primo modulo opzionale: `specialops` (§9.2, riga 5), acceso per IT; `atc` rinascerà opzionale quando servirà.
   - `superAdmins`: elenco di VID che **bypassano ogni policy** (vedi §6.3). Per IT è Carmine (704798); una divisione che forka mette i propri. ⚠️ È solo il **bootstrap**: viene letto una sola volta, quando la tabella `hub_users` non contiene ancora nessun superadmin; da lì in poi la verità sta nel DB e il file è ignorato (§6.3 spiega perché). Il test di forkabilità gira con la lista vuota.
   - `departmentMailboxes` (dal 6 set 2026, **facoltativa**): la casella condivisa di un dipartimento, dove il servizio notifiche scrive quando la notifica riguarda un ufficio e non una persona. Parziale per natura: un dipartimento senza voce viene raggiunto sulle sue persone, e una divisione che non ha caselle non scrive la chiave.
   - `firStaffScope`: `"all"` (default, come vIPI oggi: CH/ACH/CHAx editano i documenti di tutte le FIR) oppure `"own"` (ogni team FIR accede solo ai contenuti della propria FIR). È una scelta della divisione, non del codice. **Dal 28 set 2026** (M3, A11a, nota `2026-09-27-i-capi-fir-sul-loro-fir`, piano 1.24) vale **solo per i permessi dati al team di un FIR** (§6.3): con `own` un permesso del team raggiunge solo le righe `IHasFir` del FIR della posizione, con `all` vale sul dipartimento del grant. Il personale dei dipartimenti non è mai limitato per FIR, ora anche nel codice. IT passa a `own` in A11b, insieme ai grant dei capi FIR. **Dal 1° ott 2026** (M4, E2b): con `all` il permesso del team vale sul dipartimento **senza farvi entrare** il team (§6.3, «il permesso, non il dipartimento»).
   - `positionGrants`: un grant di un permesso globale concedibile (oggi solo `Awards.Assign`, M4, E10f) **non ha `scope`**; il seme salta quello che ne porta uno. IT dà `Awards.Assign` al coordinatore e all'assistente dell'MD (confermati da Carmine sulla #213).
   - `awardDigestTime` (dal 30 set 2026, **facoltativa**, M4, E10d, nota `2026-09-30-la-mail-a-chi-assegna-gli-award`, decisa da Carmine sulla #205): l'ora `HH:mm`, nel `timezone` della divisione, del riepilogo giornaliero a chi assegna gli award (§9.1 riga Award); `07:00` se manca, l'avvio la rifiuta se non è un'ora.
   - `preferredAtcRatings` (dal 1° ott 2026, **facoltativa**, M4, E10c, nota `2026-09-30-il-rating-preferito-e-il-minimo-di-una-postazione`, decisa da Carmine sulla #204): chi viene per primo su un tipo di postazione quando si propone il roster di un evento — il tipo come IVAO lo scrive (`DEL`, `GND`, `TWR`, `APP`, `DEP`, `ATIS`, `CTR`, `FSS`) e la sigla di un rating ATC; chi ha di più viene per primo anche lui. È **la regola della divisione, non di IVAO**; un tipo che manca non ha nessuno per primo; l'avvio si ferma su un tipo o un rating che il nucleo non conosce. IT: AS3 `DEL`; ADC `FSS`, `GND`, `TWR`; APC `APP`, `DEP`; ACC `CTR`; nessuno `ATIS`. Chi può aprire una postazione non sta qui: è il suo FRA su IVAO (§9.1).
   - `tagline` e `builtBy` (dal 17 ott 2026, 0.9.0, **facoltativi**, nota `2026-10-17-il-motto-e-chi-ha-costruito-il-sito`, chiesti da Carmine): il **motto** della divisione nel footer, **un valore per lingua** come `name`, tutto o niente — se c'è, c'è in ogni lingua di `locales`, o l'avvio si ferma —; e **chi ha costruito il sito**, un elenco di `{ "name", "vid" }` nell'ordine in cui il footer li nomina (il validatore rifiuta un nome vuoto, un VID ≤ 0 e lo stesso VID due volte). Stanno qui e non in `locales/` perché sono di questa installazione, come `name` e il marchio: un fork che copia i file delle lingue non si trova il motto di un'altra divisione. Assenti, il footer non disegna né il motto né la riga. **Nel footer** il motto sta in corsivo sotto il marchio e il nome; chi ha costruito il sito sta sotto «Part of…», «Nome (VID)» con il link al suo profilo IVAO in una scheda nuova — **l'unica riga in fondo con dei link**, eccezione alla regola del 10 settembre, perché un nome che non porta alla persona non si verifica —, con le parole `footer.builtBy` («Realizzato da» in italiano, scelto da Carmine) e i separatori `footer.listSeparator` e `footer.listLastSeparator`; nessun componente nuovo. IT: «It takes time» nelle due lingue (con la maiuscola, scelta di Carmine dopo la consegna sulla prova, #295), e Andrea (562466) e Carmine (704798). I VID di `builtBy` sono configurazione scritta dal maintainer, non righe: la cancellazione dei dati di una persona non li tocca, e chi chiede di essere tolto si toglie dal file.
   - `dateFormat` (dal 3 nov 2026, 0.17.0, **facoltativa**, #441, nota `2026-10-31-il-formato-della-data`, decisa da Carmine con la nota del 22 ottobre e sulla #441): l'ordine in cui si scrive una data in numeri, `"dd/mm/yyyy"` (il default), `"mm/dd/yyyy"` o `"yyyy/mm/dd"`; il validatore all'avvio rifiuta ogni altro valore. Il meccanismo è al §16 punto 8.
   - `standData.url` (**facoltativa**, deciso il 26 dic 2026, piano 1.67, nota `2026-12-26-i-parcheggi-dal-sector-file`; ~~nel codice con la fase 8.2b~~ nel codice dal 28 dic 2026, #598, piano 1.69; un indirizzo sbagliato ferma l'avvio e dice perché): l'indirizzo `https`, con `{icao}` in minuscolo, da cui l'hub legge i parcheggi di un aeroporto nel formato del sector file di Aurora. Senza, i parcheggi si scrivono a mano o da una tabella.
   Cosa **non** c'è, e perché:
   - **FIR/centri**: si leggono da IVAO, `GET https://api.ivao.aero/v2/centers?countryId={countryId}` (token `client_credentials`), con cache giornaliera e snapshot in tabella `ivao_centers` così l'hub funziona anche se l'API è giù.
   - **Aeroporti**: idem, `GET https://api.ivao.aero/v2/airports/all?countryId={countryId}&includeRunways=true`, snapshot in `ivao_airports` (con piste). `icaoPrefixes` resta comunque in configurazione come rete di sicurezza per filtri e validazioni che non passano dallo snapshot.
   - **Posizioni staff**: la nomenclatura IVAO è **uguale per tutte le divisioni** (fonte: [IVAO Staff Positions and their Roles](https://wiki.ivao.aero/en/home/ivao/role-descriptions)), con `CODE` di **due o tre caratteri** per la divisione e il **codice ICAO della FIR** per i team FIR. Quindi la mappa sta **nel codice** (`StaffRoleMap`, un solo posto), senza configurazione divisionale. Il filtro applica **due prefissi**: `^{division.code}-` per le posizioni divisionali e `^{fir}-` per ogni FIR presente in `ivao_centers` (es. `LIRR-CH` per la divisione IT). Un override in `division_settings` esiste solo per i casi anomali.

   **`StaffRoleMap` — posizioni divisionali (`{CODE}-…`)**

   | Dipartimento | Suffissi | Ruolo interno | Livello |
   |---|---|---|---|
   | Division HQ | `DIR`, `ADIR` | `Director` | coordinator |
   | Special Operations | `SOC`, `SOAC`, `SOA[1-9]` | `SpecialOps` | coordinator / assistant / advisor |
   | Flight Operations | `FOC`, `FOAC`, `FOA[1-9]` | `FlightOps` | idem |
   | ATC Operations | `AOC`, `AOAC`, `AOA[1-9]` | `AtcOps` | idem |
   | Training | `TC`, `TAC`, `TA[1-9]` | `Training` | idem |
   | Training — trainer | `T(0[1-9]\|[1-9][0-9])` (T01–T99) | `Trainer` | member of department |
   | Membership | `MC`, `MAC`, `MA[1-9]` | `Membership` | coordinator / assistant / advisor |
   | Events | `EC`, `EAC`, `EA[1-9]` | `Events` | idem |
   | Public Relations | `PRC`, `PRAC`, `PRA[1-9]` | `PublicRelations` | idem |
   | Web Development | `WM`, `AWM`, `WMA[1-9]` | `Web` | idem |

   **Posizioni FIR (`{FIR}-…`, es. `LIRR-CH`)**: `CH` → `FirChief`, `ACH` → `FirAssistantChief`, `CHA[1-9]` → `FirAdvisor`, con la FIR come attributo (`fir = LIRR`). Il perimetro lo decide `firStaffScope` in `division.json`: con `"all"` (default, come vIPI oggi) i team FIR editano i contenuti di tutte le FIR; con `"own"` solo quelli della propria. Le policy ricevono la FIR della risorsa e quella dell'utente e applicano l'opzione; il Director e i coordinatori di dipartimento non sono mai limitati per FIR. **Dal 28 set 2026** (A11a, piano 1.24): una posizione FIR non porta permessi da sé; li riceve con un **grant al team di un FIR** (§6.3), per livello (CH `Coordinator`, ACH `Assistant`, CHA `Advisor`) e senza nominare un FIR, e solo su un'area che ha righe con il FIR (`IHasFir`). Con `own` il permesso porta il FIR della posizione, e chi è capo di due FIR ne tiene due; con `all` vale sul dipartimento. Il personale dei dipartimenti — per posizione o per un grant a un VID — non è mai fermato dal FIR della riga: la regola di prima, che con `own` fermava chiunque non avesse quel FIR, non c'è più. ⚠️ Per una divisione già su `own` è un cambio di senso (`docs/FORKING.md`).

   Ogni posizione si risolve in una tripla `(Department, Level, Fir?)`; le policy dell'hub ragionano su quelle (es. `Events.Manage` = `Director` ∪ `Events` con livello coordinator/assistant; `Training.Assign` = `Director` ∪ `Training` coordinator/assistant; `Trainer` vede solo le proprie sessioni). Il pattern `T\d\d` va provato **prima** di `TA\d`, e `TA\d` prima di `TC`/`TAC`: il matching è ordinato, dal più specifico al più generico, e coperto da test con l'elenco completo qui sopra. Le posizioni HQ (senza prefisso divisionale né FIR) danno `HqStaff`, sola lettura.

   **Grant manuali per VID**: la derivazione dai claim è la base, non il tetto. Un coordinatore (o il Director) può concedere a un VID specifico un ruolo o un permesso aggiuntivo — l'esempio tipico: `IT-AOA1` che dà una mano all'Events department riceve `Events.Manage` senza cambiare posizione su IVAO. Ogni grant ha chi lo ha concesso, quando, una scadenza opzionale e finisce nell'audit; i permessi effettivi di un utente sono **unione** di derivati + grant, e l'area `/staff/permissions` li mostra separati (così si vede cosa è "di ruolo" e cosa è concesso). Anche una **revoca** puntuale è possibile (un permesso derivato negato a un VID), per i casi rari.
   - **Link (Discord, social, ANSP nazionale…)**: sono contenuto editoriale, non comportamento → vivono nel CMS (`cms_links`, gestiti dallo staff web dall'area riservata), come qualsiasi altro testo o riferimento.
2. **File di lingua** — `locales/it/*.json`, `locales/en/*.json`, **un solo set** letto sia dalla SPA sia dal backend (mail, messaggi di errore): niente `.resx`, un formato e una cartella per chi traduce (§16.8). Una nuova divisione aggiunge `locales/fr/` e imposta `defaultLocale`.
3. **Contenuti editoriali nel DB** — pagine, news, documenti, FAQ, staff directory, link, partner: mai nel codice. Un seed iniziale crea la struttura vuota + pagine "Lorem" tradotte.

### 4.2 Regole di progetto per restare forkabili

- **Lingua del progetto: inglese.** Tutto il codice (identificatori, nomi di file, tabelle e colonne, chiavi i18n, commenti), i messaggi di commit, i nomi di branch, le issue/PR e tutta la documentazione destinata al pubblico (`README.md`, `FORKING.md`, `docs/api`, ADR, changelog, `.example` di configurazione, fogli di deploy) sono in **inglese**: chi forka non deve capire l'italiano. Unica eccezione voluta: la documentazione **interna di progetto** — questo piano, i documenti di design dei moduli, l'`HANDOFF` — resta in italiano perché la legge Carmine ogni giorno, e vive separata in `docs/internal/` (esclusa dai link del README e con una nota in testa che dice che è interna). Le stringhe italiane esistono in un solo posto: `locales/it/`.
- Nessuna stringa visibile all'utente nel codice: sempre chiave i18n.
- Nessun codice ICAO, nome FIR, posizione staff o URL italiano nel codice: FIR e centri dall'API IVAO, il resto da `division.json`/DB.
- **«Questo nomina IVAO?»** — la stessa domanda della riga sopra, un livello più in alto. Il codice
  specifico di IVAO vive dentro un perimetro che esiste già e non ne esce: `src/IvaoHub.Core/Ivao/`
  (il client, il token provider, il job dei dati `ref_`, le fixture), la metà IVAO di
  `src/IvaoHub.Core/Auth/` (`IvaoAuthenticationExtensions`, `IvaoOAuthOptions` e il suo validatore,
  `IvaoOidcProtocolValidator`, `IvaoUserProfileReader`, `IvaoUserTokenStore`, `UserSyncService`,
  `StaffRoleMap`), le tabelle `ref_ivao_*` e l'enum `Department` di `Division/Vocabulary.cs`. **Dal 25 set 2026**
  (M3, A1) ne fa parte anche il **vocabolario dei rating** (`Core/Ivao/RatingVocabulary.cs`): l'ordine, le sigle, quali
  rating hanno un training pratico e su che tipo di postazione. Un modulo gli fa domande e non scrive numeri di rating
  (nota `2026-09-25-rating-e-postazioni-dal-nucleo`). **Dal 1° ott 2026** (M4, E10c) il vocabolario risponde anche **il
  rating preferito per un tipo di postazione**, dalla mappa `preferredAtcRatings` della divisione (§4.1), e
  `IAtcPositionDirectory` dà **le postazioni della divisione per nominativo**, con tipo e FIR, e **il minimo di una postazione
  per un turno**, dagli FRA di IVAO (`ref_ivao_fras`); **dal 30 set 2026** (M4, E15a) **`IAtcBookingSource`**, in
  `Core/Ivao/`, è la domanda sulle prenotazioni ATC della rete che un modulo fa senza nominare IVAO, come le directory; **dal 16 ott
  2026** (M4, E10t, nota `2026-10-16-le-sessioni-della-rete-nel-nucleo`, piano 1.36) **`INetworkSessionSource`**, accanto a lei
  (`Core/Ivao/NetworkSessionSource.cs`), è la domanda sulle sessioni della rete, con il VID o senza. **Dal 17 ott
  2026** (0.9.0, nota `2026-10-17-il-motto-e-chi-ha-costruito-il-sito`, piano 1.37) **`IvaoMemberProfile.Url(vid)`**, in
  `Core/Ivao/`, è l'unico posto che scrive l'indirizzo del profilo IVAO di un socio: il bootstrap lo porta già fatto, e nessuno
  schermo né `division.json` lo ripete.
  Tutto il resto — i contratti di dominio, il motore CRUD, il modello editoriale, `Localized<T>`,
  il sistema a moduli, audit, grant, permessi, i18n — oggi ne è libero e ci resta. Un modulo in
  particolare non parla mai con IVAO da sé: c'è un solo `IIvaoApiClient` e lo si usa (§16); un modulo che non può nominare la rete
  (gli eventi) lo usa attraverso `INetworkSessionSource` e `IAtcBookingSource`, mai da solo (`CLAUDE.md` §2, piano 1.36).
  Due punti fuori dal perimetro nominano IVAO per forza, ed è giusto così: `Data/HubDbContext.cs`,
  che espone i `DbSet` dei dati `ref_`, e la composition root di `IvaoHub.Web` (`Program.cs`,
  `HubPipeline.cs`), che registra i servizi. Una radice di composizione nomina tutto: è il suo
  mestiere. **Verificato il 5 set 2026**: `IIvaoApiClient` è usato solo dentro `Core/Ivao/` (più
  due test), e nessun altro file del nucleo generico importa `IvaoHub.Core.Ivao`.
  È una domanda da farsi mentre si scrive, **non un'astrazione da costruire**: la stessa disciplina
  che rende il fork di un'altra divisione una questione di configurazione tiene il nucleo generico
  riusabile in generale, e costa zero finché si paga riga per riga invece che tutta insieme dopo.
- I **moduli sono feature flag su due livelli**, perché su Plesk "riavviare" significa FTP + `tmp/restart.txt` e non deve essere l'unico modo per spegnere qualcosa:
  - `modules.<nome> = false` in `division.json` (letto **all'avvio**): il modulo non viene registrato nel processo — niente rotte, menu, job, né nuove migrazioni. È la scelta strutturale di *quali moduli usa questa divisione*, cambia raramente e richiede un riavvio. ⚠️ Le migrazioni già applicate **non vengono mai annullate** e i dati restano: disattivare nasconde, non cancella; riattivare riporta tutto com'era. All'avvio l'app avvisa nel log se un modulo disattivato ha ancora tabelle popolate.
  - `maintenance` **a caldo** da `/staff/modules` (Director e superadmin, con audit): il modulo resta caricato ma risponde 503 con una pagina cortese e tradotta, sparisce dal menu e i suoi job vanno in pausa. Nessun riavvio, effetto immediato, reversibile con un clic. È il livello per "il booking ha un problema, spegnilo finché non lo sistemo" e per le finestre di manutenzione annunciate.
  - Un modulo disattivato dal file non può essere acceso dall'interfaccia (l'interfaccia non lo vede proprio): il file è il tetto, l'interfaccia lavora sotto.
- Il ruolo dell'utente deriva dai claim IVAO `userStaffPositions` filtrati per `^{division.code}-` e per `^{fir}-` (FIR da `ivao_centers`), con il suffisso mappato dalla `StaffRoleMap` universale. Così una divisione XX o XXX funziona senza toccare codice né configurazione.
- Brand: Atmosphere è uguale per tutti (è il punto). Personalizzabile solo: logo secondario divisionale, immagini hero, colore d'accento opzionale entro la palette Atmosphere.
- Licenza open source **Apache-2.0** (§15.5, decisa il 3 set 2026), `README` di fork in inglese, template `.env.example`, `docs/FORKING.md`.
- Un **test automatico** che avvia l'app con `division.json` di una divisione fittizia ("XX") in lingua `en` e verifica che non compaiano stringhe italiane né riferimenti IT: è la rete di sicurezza contro le regressioni di forkabilità.

### 4.3 Cosa resta per forza della divisione che forka

Credenziali OAuth (ogni divisione registra la propria app con i propri login/redirect URL e le inserisce in `config/ivao-oauth.json`), server Plesk/DB, SMTP, contenuti, traduzioni. Il repository fornisce tutto il resto.

---

## 5. Architettura applicativa

### 5.1 Struttura del repository (monorepo)

```
ivao-division-hub/
├── src/
│   ├── IvaoHub.Web/              # host ASP.NET Core: Program.cs, auth, static SPA, DI dei moduli
│   ├── IvaoHub.Core/             # NUCLEO, un solo progetto (§16.9): dominio (utenti, divisione, ruoli, i18n),
│   │   ├── Data/                 #   EF Core (Pomelo), interceptor, migrazioni del nucleo
│   │   ├── Ivao/                 #   client API IVAO, snapshot ref_
│   │   ├── Content/              #   contenuti a sezioni (pagine/news/documenti), calendario unico, media,
│   │   │                         #   contatti, staff directory, award — tutto con owner_department
│   │   └── Services/             #   mail/notifiche, Quartz, live status, ricerca
│   ├── IvaoHub.Modules.Events/   # Events dept: eventi, slot RFE/RFO, booking
│   ├── IvaoHub.Modules.FlightOps/# Flight Ops dept: tour, leg, award, validatore automatico (ex Ivao Italy Toursystem)
│   ├── IvaoHub.Modules.Training/ # Training dept: richieste, trainer, disponibilità, sessioni, esiti, mock exam
│   └── IvaoHub.Modules.SpecialOps/ # SOD dept (OPZIONALE, modules.specialops): contenuto da definire col dipartimento
├── web/                          # React SPA (Vite + TS + Atmosphere)
│   ├── src/app/                  # router, layout, providers
│   ├── src/blocks/               # componenti React dei blocchi pagina (§9.3): registry nome → componente
│   ├── src/features/<area>/      # nucleo (auth, me, staff, admin, content, links)
│   ├── src/modules/<key>/        # TUTTO il frontend di un modulo: manifest (blocchi, widget, route, i18n) — design 01 §6.5
│   ├── src/shared/               # api client generato, hooks, i18n, componenti comuni
│   └── locales/{it,en}/
├── tests/
│   ├── IvaoHub.UnitTests/
│   └── IvaoHub.IntegrationTests/ # Testcontainers MariaDB 11.4
├── config/
│   ├── division.json             # identità divisione (IT di default)
│   └── division.example.json
├── deploy/                       # script Plesk, appsettings.Production.template.json
├── docs/                         # EN, pubblica: FORKING.md, ADR, API.md, deploy
│   └── internal/                 # IT, interna: questo piano, design dei moduli, HANDOFF
├── docker-compose.yml            # MariaDB 11.4 + mailpit per lo sviluppo locale
└── .github/workflows/            # build, test, release artifact
```

**Modular monolith**: un solo deploy, ma ogni modulo ha il proprio `DbContext` (o schema-prefix `trn_`, `evt_`…), le proprie rotte `/api/<modulo>/…`, le proprie migrazioni e il proprio `IModule` che si auto-registra se abilitato in `division.json` e che espone un interruttore `maintenance` a caldo (vedi §4.2). I moduli comunicano tramite interfacce di `Core`; ciò che proiettano nel nucleo (calendario, ricerca, segnalazioni award) passa da `IProjectable` e dall'interceptor EF (§16.4), non da un bus di eventi (niente MediatR, che dal 2025 è a licenza commerciale). Mai join cross-modulo, mai FK tra contesti (§16.12).

### 5.2 Backend — layer e convenzioni

- **API**: minimal API o controller con `[ApiController]`, DTO espliciti, `ProblemDetails` per gli errori, **nessun versionamento** (`/api/...`: frontend e backend viaggiano nello stesso pacchetto, §16.10). OpenAPI generato (`Microsoft.AspNetCore.OpenApi` + Scalar UI in dev).
- **Client TypeScript generato** dall'OpenAPI in CI (`openapi-typescript` + `openapi-fetch`): il frontend non scrive mai fetch a mano e rompe la build se il contratto cambia.
- **Persistenza**: EF Core code-first, migrazioni per modulo, `DateTime` sempre UTC (`datetime(6)`), chiavi `int`/`bigint` autoincrement per le tabelle interne e **VID IVAO come identificatore naturale dell'utente**.
- **Job**: Quartz.NET in-process (Plesk = un processo): sync periodico dati IVAO (whazzup, ATC online, booking), invio mail in coda, pulizia sessioni. Tabella `jobs_log`. **Dal 28 set 2026** (nota `2026-09-28-i-job-quando-passenger-spegne-l-hub`) «un processo» non è più vero: Passenger spegne e riavvia l'hub, a volte due processi insieme, e un cron gira solo se il processo è vivo in quel secondo. Quindi un job è **dovuto secondo il suo registro** (`hub_jobs_log`: un'occorrenza del cron fra l'ultimo giro riuscito e adesso), non secondo l'ora in cui il processo è vivo; c'è **un solo esecutore per job** fra più processi; l'orologio fuori dall'hub è un **POST pianificato** (un'operazione pianificata di Plesk, con un token dell'installazione), che fa il lavoro dovuto dentro la richiesta. **La regola dei dati «adesso»**: ciò che va campionato ogni minuto non passa mai dall'hub; ciò che va campionato a ore fisse passa dal POST pianificato; tutto il resto recupera. **Dal 12 ott 2026** (M4, E10j, nota `2026-10-09-i-job-che-recuperano`, #239, decisa da Carmine sulla #239) **la forma è nel codice**: un guardiano davanti a ogni giro — il blocco del database `hub-job:<database>:<job>` su una connessione del processo, e l'ultimo giro riletto; un blocco che non si può chiedere lascia partire il giro —; un job è dovuto secondo l'ultimo giro **finito**, non «riuscito», e l'esecutore solo è il blocco del database, non una riga `running` con una scadenza (cambia il §3 della nota del 28 settembre); il recupero parte ~~cinque secondi dopo l'avvio~~ e poi ogni minuto (`Jobs:CatchUp`, acceso per difetto solo in `Production`) — **dal 15 nov 2026** (#515, issue #399, piano 1.55, nota `2026-11-14-il-primo-giro-dei-job-dopo-la-pagina`) il primo controllo viene **non prima di 5 s dall'avvio, quando nessuna richiesta è in corso da 3 s, e non dopo 30 s** (`JobCatchUp.UntilFirstCheck`, sul contatore unico delle richieste in corso, `RequestsInFlight`, §11.3 punto 2; un controllo di `/health` non conta, e un hub che a 5 s non ha visto nessuna richiesta fa il suo giro a 5 s), così non cade sulla prima pagina di chi ha svegliato l'hub —, con **i job dovuti uno dopo l'altro**, un giro alla volta per processo; l'orologio fuori dall'hub chiama `/api/jobs/run` con il token `Jobs:Token`, nell'intestazione (`POST`) o nell'indirizzo (`GET`) (§11.3 punto 6). Il nucleo dice il fuso di ogni suo trigger, e un modulo lo dice dei suoi. **Dal 18 ott 2026** (M4, E10w, nota `2026-10-18-il-banco-fa-girare-un-job`, #300, la (B) di Carmine sull'issue #294, piano 1.38) c'è **un giro chiesto adesso**, solo dal banco e2e (`POST /e2e/jobs/{name}`, `ScheduledJobs.RunNowAsync`, `internal`): prende il lucchetto del job come ogni giro — un giro in un altro processo resta suo, e la risposta è `Skipped` — e non chiede se è dovuto; il job scrive la sua riga, e il suo inizio conta come ultimo giro. Fuori dal banco non c'è: `/api/jobs/run` fa girare solo i dovuti. **Dal 4 nov 2026** (0.17.0, #422, nota `2026-10-31-il-registro-dei-job-e-i-circuiti-di-ivao`, decisa da Carmine in chat al master il 31 ott 2026) **il registro tiene un mese**: il job del nucleo `jobs-log-retention`, ogni giorno alle 04:30 nel fuso della divisione, cancella le righe di `hub_jobs_log` più vecchie di 30 giorni, mille per salvataggio, e tiene sempre, per ogni job, l'ultimo giro **finito** (quello che legge il guardiano) e l'ultimo **riuscito** (quello da cui i job di rilascio di eventi e tour fanno partire la loro finestra). **Dal 15 nov 2026** (#520, issue #399, piano 1.55, la stessa nota §4, decisa da Carmine, «[Sì a tutte e cinque, come raccomandi](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/515#issuecomment-6883305981)») **`flightops-flight-checks` scrive la sua riga in `hub_jobs_log` a ogni giro**, anche quando non trova niente («No report waiting for its checks.»): gira una volta per occorrenza del suo cron, ogni dieci minuti, qualunque processo sia vivo, e non più una volta in ogni processo nuovo. Il guardiano tiene ancora la memoria del processo per un job che non scrive la sua riga; ⚠️ il commento di `ScheduledJobs` cita ancora i controlli dei voli come esempio, e si corregge con la prossima PR che tocca quel file.
- **Cache**: `IMemoryCache`/`HybridCache` per le risposte API IVAO (whazzup 15–60 s, dati statici ore). Niente Redis.
- **Configurazione**: `appsettings.json` + variabili d'ambiente Plesk per i segreti (`IVAO__ClientSecret`, `ConnectionStrings__Default`, `Smtp__Password`). Mai segreti nel repo.
- **Logging**: Serilog → file rolling in `logs/` + console; livello configurabile; correlation id per richiesta.

### 5.3 Frontend — struttura e convenzioni

- Vite + React 19 + TypeScript strict, Tailwind v4 con `@import '@ivao/atmosphere-react/theme.css'`.
- Routing: **TanStack Router** (file-based, type-safe; deciso il 2 set 2026, tre ricette in `01-design-m0.md` §7.3). Layout a due livelli: **pubblico** (navbar Atmosphere + footer) e **area riservata** (navbar + `Sidebar` Atmosphere con i moduli abilitati).
- Stato server: TanStack Query; stato UI locale: React state/`zustand` se serve.
- Form: `react-hook-form` + `zod`; **un solo generatore di form dallo schema zod** per blocchi ed entità (§16.6). Regola: *valida il server, il client mostra* i `ProblemDetails` campo per campo — nessuna regola scritta due volte.
- i18n: `react-i18next`, namespace per modulo, lingua da profilo utente → cookie → `Accept-Language` → `defaultLocale`. Date/numeri con `Intl` e timezone della divisione, ma **orari operativi sempre anche in UTC** (standard IVAO).
- Accessibilità: Atmosphere è Radix-based (già accessibile); si mantiene focus visibile, contrasto, `aria-*` sulle tabelle custom.
- Build: `pnpm build` produce `web/dist` che la pipeline copia in `IvaoHub.Web/wwwroot`. In sviluppo Vite gira su `:5173` con proxy verso Kestrel `:5000`.

---

## 6. Autenticazione, sessione e autorizzazione

### 6.1 Flusso di login (BFF, authorization code)

1. La SPA fa `GET /auth/login?returnUrl=/dashboard` → il backend genera `state` (+ `nonce`, + PKCE anche se non obbligatorio) e redirige a `authorization_endpoint` con scope `openid profile email discord` (+ `tracker`, `bookings:read` se il modulo lo richiede). L'indirizzo di ritorno passa da `SafeReturnUrl`, il filtro unico, che accetta solo percorsi di questo sito e **riporta alla home un ritorno verso `/login-error` o `/forbidden`**, le pagine che spiegano solo un rifiuto (dal 30 set 2026, 0.4.2, nota `2026-09-30-l-accesso-dalla-pagina-d-errore`): chi premeva «Accedi» sulla pagina d'errore rientrava e tornava all'errore.
2. IVAO riporta l'utente su `/auth/callback?code&state` → il backend scambia il code (`grant_type=authorization_code`, client secret) e ottiene access/refresh token. **Dal 28 set 2026** (0.2.6, nota `2026-09-28-il-nonce-e-il-consenso-di-ivao`, approvata da Carmine con il merge della #174): la pagina di consenso di IVAO, che un membro vede al suo primo accesso a un client, **perde il nonce**, e quel ritorno fallisce su `nonce`; il secondo tentativo trova il consenso già dato e riesce. Quindi un fallimento sul nonce **riparte una volta** (sotto, `OnRemoteFailure`).
3. Il backend chiama `/v2/users/me`, **crea/aggiorna l'utente locale** (VID, nome, rating, divisione, staff positions, permessi, ~~discord id,~~ lingua) e calcola i ruoli interni. IVAO non manda nessun campo Discord, nemmeno con lo scope `discord` (misurato il 3 set 2026): dal 7 nov 2026 (#464) il membro lo collega da sé, e un accesso non lo tocca (§9.1).
4. Emette un **cookie di sessione** `HttpOnly; Secure; SameSite=Lax` (ASP.NET Core cookie auth, ticket criptato con Data Protection su file system Plesk). I token IVAO restano nel ticket lato server o in tabella `user_tokens` cifrata.
5. Un middleware rinnova l'access token con il refresh token quando serve chiamare le API IVAO per conto dell'utente.
6. `POST /auth/logout` cancella cookie e token; opzionale `end_session_endpoint` se esposto dal provider. **Dalla 0.10.5** (#338,
   piano 1.42, Carmine in chat il 21 ott 2026) il logout cambia anche lo stamp, e chiude la sessione su ogni dispositivo.
7. **La durata della sessione** (dalla 0.10.5, #338, piano 1.42): il cookie scorre di dodici ore mentre si usa e dura al più
   `SignIn:MaximumDays` (30, come i token personali) dall'accesso con IVAO, che il cookie dice in un claim suo; è rifiutato anche quando
   finisce il primo grant con cui è stato calcolato; lo stamp cambia quando cambiano le posizioni. Oltre, si rientra e i permessi si
   ricalcolano.

Punto di partenza del codice: **`Vipi.Host/Auth/VipiStandaloneAuthExtensions.cs`**, già collaudato in produzione contro l'IdP IVAO, non il sample GitHub. Da lì si ereditano le scelte che costano settimane a riscoprire: `ResponseType=code` + `UsePkce=true`, i **claim reali** dell'userinfo IVAO (`id` = VID, `centerId`, `firstName`, `lastName`, `publicNickname`, `userStaffPositions` come array di oggetti → mappato ai soli codici, `ivao.aero/permissions` scartato), `OnRemoteFailure` gestito con pagina dedicata (dal 28 set 2026, 0.2.6: un fallimento classificato `nonce`, con lo `state` letto, fa ripartire il giro **una volta** verso lo stesso indirizzo di ritorno; il segno del secondo giro sta nelle `Items` dello `state` cifrato, quindi non si falsifica né si toglie, e un secondo fallimento va alla pagina d'errore come prima; il nonce resta validato, e un fallimento di correlazione non riparte. Verificato sul server il 28 set 2026 alle 17:43 e alle 17:45 UTC: due primi accessi di membri non dello staff sono ripartiti e sono arrivati alla pagina giusta), `AllowedHosts` bloccato sul dominio (altrimenti il `redirect_uri` viene costruito dall'header Host), `SaveTokens=false` per non gonfiare il cookie. L'hub si discosta su un solo punto: poiché alcuni moduli chiamano le API IVAO per conto dell'utente, access/refresh token vengono salvati **in tabella cifrata** (`user_tokens`, Data Protection), mai nel cookie. Schema cookie applicativo, **niente tabelle Identity**. Lo stesso codice, estratto in una libreria `IvaoHub.Auth`, può servire app satellite future (il test system, se tornerà; il tour system invece è un modulo dell'hub e non ne ha bisogno).

**File credenziali dedicato — `config/ivao-oauth.json`** (fuori dal repository, in `.gitignore`; nel repo c'è solo `ivao-oauth.example.json`):

```json
{
  "Ivao": {
    "Authority": "https://api.ivao.aero",
    "ClientId": "<client id>",
    "ClientSecret": "<client secret>",
    "LoginUrl": "https://it.ivao.aero/auth/login",
    "RedirectUri": "https://it.ivao.aero/auth/callback",
    "PostLogoutRedirectUri": "https://it.ivao.aero/",
    "Scopes": ["openid", "profile", "email", "discord"],
    "ApiScopes": []
  }
}
```

Regole: il file è caricato all'avvio con `AddJsonFile("config/ivao-oauth.json", optional: false, reloadOnChange: true)`; l'app **rifiuta di partire** se manca un campo o se `RedirectUri` non termina con `/auth/callback`; `LoginUrl` e `RedirectUri` devono coincidere carattere per carattere con quelli registrati su IVAO (schema, host, porta, path, niente slash finale in più). In sviluppo il file contiene le credenziali di test di Carmine con `http://localhost:5173/auth/login` e `http://localhost:5173/auth/callback` (o le URL autorizzate per quelle credenziali); in produzione lo compila la divisione al caricamento del sito. Le variabili d'ambiente Plesk (`Ivao__ClientSecret`) restano supportate come alternativa e, se presenti, hanno la precedenza sul JSON. Il segreto non viene mai loggato né esposto da `/api`.

### 6.2 Server-to-server

Un `IvaoApiClient` con `client_credentials` (scope in `ApiScopes`, separati da quelli del membro; **misurato il 3 set 2026**: centri e aeroporti non ne richiedono nessuno) e token cache per: whazzup/tracker (chi è online in FIR italiane), ATC bookings, dati aeroporti. Un solo client tipizzato, retry con Polly, rate limit rispettoso.

### 6.3 Autorizzazione

- **Ruoli derivati, mai assegnati a mano** come default: `Member` (tutti), `Staff` (almeno una posizione `{code}-*` o `{fir}-*`), ruoli funzionali dalla `StaffRoleMap` universale nel codice (tabella completa in §4.1: dipartimento + livello + FIR opzionale), `HqStaff` (posizioni non divisionali, sola lettura).
- **Superadmin** (per IT il VID 704798): bypassa **ogni** policy e vede ogni area, modulo e ambiente, per poter verificare l'intero sistema senza dover simulare posizioni. È l'unico ruolo non derivato né concesso. **Un'eccezione, dal 16 set 2026** (piano 0.79): su una riga di cui è l'**interessato** (il suo PIREP) non ha i permessi che il catalogo nega all'interessato (`Tours.Validate`), come chiunque altro.

  *Modello di minaccia, detto onestamente*: chi ha l'FTP sulla cartella dell'app controlla già tutto (segreti, chiavi Data Protection con cui si forgia un cookie per qualsiasi VID, i binari stessi). Nessuna configurazione può difendere da quel livello di accesso; lo staff che carica i pacchetti è nella cerchia di fiducia per costruzione. L'obiettivo è quindi che cambiare il superadmin **via file non serva a nulla**, e che qualsiasi cambio sia **visibile e attribuibile**:
  - la verità è la colonna `hub_users.is_superadmin` nel **DB**; `division.json → superAdmins` è letto **solo al bootstrap**, cioè ogni volta che nel DB **non c'è nessun superadmin attivo** (primo avvio, oppure dopo che l'ultimo è stato rimosso) e poi ignorato — modificare il file su Plesk mentre esiste un superadmin non ha effetto. È anche la via di recupero della divisione se resta senza superadmin;
  - il superadmin è il ruolo del **manutentore del sistema**, non un ruolo divisionale: è **indipendente dalle posizioni staff IVAO** e non decade se la persona le perde. Nessun automatismo, nessuna notifica, nessun badge legati allo stato staff del superadmin (deciso da Carmine): si aggiunge e si rimuove solo come descritto sopra;
  - i cambi avvengono solo da `/staff/permissions`, da parte di un superadmin esistente, mai per grant; impossibile rimuovere l'ultimo superadmin;
  - ogni **cambio**, ogni **login** in veste di superadmin e ogni **avvio** in cui l'insieme effettivo dei superadmin differisce dall'ultimo noto (hash salvato in `division_settings`) genera una **email a tutti i superadmin** e una riga di audit con flag `superadmin`; l'interfaccia mostra un badge permanente quando si opera in quella veste;
  - un cambio "fuori banda" resta possibile solo scrivendo nel DB o sostituendo il binario: azioni più grosse, più rumorose e più facili da attribuire di una riga di JSON — e la notifica all'avvio le fa emergere comunque;
  - in staging/sviluppo il superadmin può **impersonare** un altro VID in sola lettura (`/staff/impersonate`), spento in produzione salvo esplicita abilitazione.
  Se in futuro si volesse alzare ancora l'asticella: firma dell'elenco superadmin con una chiave privata di Carmine e verifica con la chiave pubblica compilata nel binario — costringe a ricompilare per manomettere. Non è previsto in M0.
- **Grant manuali per VID** (tabella `user_grants`): ruoli o singoli permessi concessi o revocati a un VID specifico da chi ha `Permissions.Manage` (Director, coordinatori per il proprio dipartimento), con `granted_by`, `granted_at`, `expires_at`, motivo, audit. Casi d'uso: uno staffista che aiuta un altro dipartimento (`IT-AOA1` → `Events.Manage`), un permesso temporaneo per un evento. **Dal 13 set 2026 il soggetto di un grant è un VID oppure una posizione** (dipartimento + livello): è così che una divisione dice chi, da ogni dipartimento, può fare che cosa nei moduli, con i valori iniziali da `division.json` (nota `2026-09-13-moduli-non-subordinati-ai-dipartimenti`). **Dal 28 set 2026** (M3, A11a, nota `2026-09-27-i-capi-fir-sul-loro-fir`, piano 1.24) il soggetto è un VID, la posizione di un dipartimento **o il team di un FIR** (`"firTeam": true` con i livelli: CH, ACH, CHA; colonna `hub_user_grants.position_fir_team`), e un grant al team vale **solo su un'area che ha un'entità `IHasFir`**: la schermata dei permessi rifiuta le altre, il seme le salta con un avviso. `firStaffScope` (§4.1) decide se il permesso del team vale solo sulle righe del FIR della posizione (`own`) o sul dipartimento (`all`); il personale dei dipartimenti non è mai limitato per FIR. Il grant vale finché c'è la posizione, e scriverne uno fa rientrare chi la tiene. Un permesso del team porta con sé anche il `View` della sua area, con lo stesso FIR. Permessi effettivi = derivati dai claim ∪ grant − revoche; ricalcolati a ogni login e cacheati nella sessione. **Nel cookie** un permesso con un FIR porta il FIR nel pezzo dello scope, dopo un `#` (`Training.Assign:TD@#LIRR`): un lettore che non conosce il FIR lo legge come uno scope che nessuna riga dichiara, cioè chiuso; e **un permesso che il lettore non sa leggere non vale da nessuna parte**, mai «su ogni dipartimento» (prima di A11a un dipartimento illeggibile voleva dire tutti). **Il permesso, non il dipartimento** (dal 1° ott 2026, M4, E2b, nota `2026-10-01-il-permesso-non-il-dipartimento`, decisa da Carmine sulla #209; ed E10f, nota `2026-10-01-chi-assegna-gli-award-con-un-grant`): un grant a una **posizione su un dipartimento che non è il suo** — su un altro, o su tutti —, un grant al **team di un FIR** con `firStaffScope: all` e un grant di un **permesso globale concedibile** danno il permesso e **non il dipartimento** (`EffectivePermission.FromOutside`, nessun claim `dept`): il permesso vale nell'unico handler e nel guardiano come ogni altro, la lista generata che legge con quel permesso tiene le righe di quel dipartimento (o di tutti, mai quelle di nessuno), e chi lo tiene non entra nel dipartimento per ciò che vede (righe `Visibility.Department`, schermate del dipartimento, altre liste). Nel cookie il permesso tenuto da fuori ha un `!` in testa al pezzo dello scope (`Events.View:ED@!`), che un lettore che non lo conosce legge chiuso; la `View` che un permesso globale porta con sé vale su ogni dipartimento (confermato da Carmine sulla #213). La «portata» della nota del 6 settembre vale per un grant **a una persona** e a una posizione sul proprio dipartimento. Così i collaboratori degli eventi (AOD, FOD, MD, design M4 §6.2) leggono e scrivono la loro parte senza vedere l'ED.
  **Salvagente**: un grant si può concedere **solo a chi ha già almeno una posizione staff** derivata dai claim IVAO (divisionale o FIR). L'interfaccia non propone nemmeno gli altri VID, e il server lo verifica comunque. Se l'utente perde tutte le posizioni staff (rilevato al login o dal sync giornaliero del roster), i suoi grant vengono **sospesi** automaticamente (non cancellati: tornano attivi se rientra nello staff) e i superadmin ricevono una notifica. Un grant non può mai conferire `Permissions.Manage` né lo stato di superadmin, né **alcun permesso globale salvo `Awards.Assign`** (dal 1° ott 2026, M4, E10f, nota `2026-10-01-chi-assegna-gli-award-con-un-grant`, decisa da Carmine sulla #205): il permesso lo dichiara nel catalogo (`GrantableAlthoughGlobal`), e il catalogo non nasce se lo dichiara un altro; si dà e si toglie solo **intero** — senza dipartimento, senza scope, non al team di un FIR —, e **un rifiuto intero lo toglie anche a chi lo ha per ruolo** (confermato da Carmine sulla #213). Così nessuno può "aprire" il sistema a un VID qualsiasi: il perimetro dello staff lo decide sempre IVAO.
- **Un grant su una riga sola, e chi ha un interesse non decide** (deciso il 15 set 2026, nota `2026-09-15-permessi-su-una-riga-e-chi-ha-interesse`): un grant può portare uno `resource_scope` (`flightops:tour:42`) e allora vale solo sulle risorse che dichiarano quello scope (`IHasResourceScope`) — è «aggiungi validatore» su un tour —; una risorsa con un interessato (`IHasStakeholder`) gli nega i permessi segnati nel catalogo (`DeniedToStakeholder`), superadmin compreso. Tutto nell'unico handler e, **dal 9 ott 2026** (M4, E10i, nota `2026-10-09-il-grant-su-una-riga-scrive-la-sua-riga`, #237), **nel guardiano dell'interceptor**: in modifica, all'eliminazione e alla creazione delle righe che rispondono con il suo scope — un grant su un evento ne crea gli slot e le rotte, mai un evento nuovo (§16 punto 2). **Dal 28 set 2026** (A11a, piano 1.24) il FIR della riga (`IHasFir`) è una coordinata di «tenuto sulla riga» accanto al dipartimento e allo scope (§16 punto 2). **Dal 21 ott 2026** (nota `2026-10-21-il-grant-su-una-riga-elenca-le-sue-righe`, #343, piano 1.42) un grant su una riga **non dà il dipartimento**, e nella lista generata apre solo le righe del suo ambito (§16 punto 2).
- **Token personali** (deciso il 15 set 2026, nota `2026-09-15-token-personali-e-agente-del-validatore`): un programma esterno dell'utente (l'agente del validatore) si autentica con un token creato e revocato da `/me/tokens`, valido **solo** sugli endpoint della sua `audience`, con i permessi ricostruiti a ogni richiesta come per il cookie e solo se l'utente ha fatto login negli ultimi 30 giorni. Il cookie resta l'unico modo di usare il sito. **Scritto in T19a** (24 set 2026, nota `2026-09-24-i-token-personali`): un'audience la dichiara un modulo (`IModule.TokenAudiences`, con il permesso che serve per crearne uno) e un endpoint la chiede con `PersonalTokenPolicy.For(audience)`; il rifiuto è 401 con un `code`; una scrittura fatta con un token porta il suo id in `hub_audit_log.token_id`. **Dal 7 ott 2026** (M4, E10g, nota `2026-10-06-la-versione-di-un-contratto-nel-nucleo`, piano 1.31) il nucleo ha anche **la versione di un contratto** (`ContractVersion`, `Core/Auth/`): un modulo dichiara l'intestazione del suo contratto, la versione corrente, le accettate, la chiave del titolo e il `code`, e mette il filtro sugli endpoint del contratto; senza intestazione, o con una versione che l'hub non parla, 400 con `current` e `accepted`, e una risposta accettata ripete la versione parlata.
- Policy ASP.NET Core (`[Authorize(Policy = "Training.Manage")]`) + le stesse policy esposte alla SPA in `/api/me` per nascondere menu e pulsanti (la sicurezza vera è sempre lato server).
- Tabella `audit_log` per ogni azione di staff (chi, cosa, quando, prima/dopo).

### 6.4 Sicurezza trasversale

CSRF: cookie `SameSite=Lax` + header custom `X-Requested-With` richiesto sulle mutazioni + antiforgery token per i form. CSP restrittiva (self + `static.ivao.aero` per il logo). **Dal 28 set 2026** (nota `2026-09-28-gli-header-dei-file-statici`): gli header di sicurezza valgono su ciò che **attraversa l'hub**; i documenti ci passano sempre una volta entrata la strada A (`index.html` fuori da `wwwroot/`), i file statici no, ed è voluto: per un file che non è un documento contano gli header del documento che lo chiede, e `nosniff` lo manda l'hosting. **La strada A non ora** (Carmine, 28 set 2026, piano 1.23): finché l'avvio a freddo non scende sotto ~3 s la home arriva dal server web **senza** gli header dell'hub, un limite noto e scritto (§11.3 punto 3). Rate limiting su `/auth/*` e sulle API pubbliche. HSTS. Segreti solo via env. GDPR: pagina privacy, export/cancellazione dati utente su richiesta, retention log 90 giorni, dati IVAO minimi (niente email se non serve al modulo — dal 6 set 2026 serve al servizio notifiche, e `hub_users.email` esiste per quello soltanto: nessun DTO la espone, e un test di architettura lo verifica; dal 25 set 2026 servono anche le **ore di connessione**, ATC e pilota, per le soglie del training — M3, A1, nota `2026-09-25-le-ore-e-il-vocabolario-dei-rating` —, e la cancellazione dei dati di una persona le toglie con la sua riga di `hub_users`).

---

## 7. Modello dati (nucleo)

**Regola sulle chiavi**: ogni tabella ha una PK esplicita (InnoDB altrimenti usa un row-id nascosto, la replica per riga degrada e EF Core mappa le entità senza chiave solo in sola lettura). Chiave **naturale** dove esiste ed è stabile, **composta** per le associazioni, **surrogata** `id BIGINT AUTO_INCREMENT` per tutto ciò che è storico o a righe multiple.

Schema `hub_` — identità e permessi, condiviso da tutti i moduli:

| Tabella | PK | Altri campi | Note |
|---|---|---|---|
| `users` | `vid` | `first_name`, `last_name`, `division_code`, `country`, `rating_atc`, `rating_pilot`, `hours_atc`, `hours_pilot`, `discord_id`, `discord_username`, `discord_linked_at`, `locale`, `is_staff`, `is_superadmin`, `last_login_at`, `created_at` | fonte: `/v2/users/me` ad ogni login (le ore dal 25 set 2026, M3 A1: in ore, dai secondi di IVAO; restano le ultime quando il profilo non le porta); `is_superadmin` solo da bootstrap o da un altro superadmin; le tre colonne Discord (dal 7 nov 2026, #464) le scrive solo il collegamento del membro, sono `[NotAudited]`, e `discord_id` è univoco |
| `user_staff_positions` | `(vid, position)` | `department`, `level`, `fir`, `synced_at` | snapshot dei claim + colonne derivate dalla `StaffRoleMap` |
| `user_grants` | `id` | `vid FK`, `kind` (role/permission), `value`, `effect` (grant/deny), `granted_by`, `granted_at`, `expires_at`, `suspended_at`, `reason` | permessi per VID oltre a quelli derivati; indice `(vid, effect)` |
| `user_tokens` | `vid` | `access_token_enc`, `refresh_token_enc`, `expires_at`, `scopes` | uno-a-uno con `users`, cifrati con Data Protection |
| `division_settings` | `key` | `value_json`, `updated_by`, `updated_at` | override runtime di `division.json` |
| `audit_log` | `id` | `vid`, `action`, `entity`, `entity_id`, `before_json`, `after_json`, `ip`, `is_superadmin`, `at` | indice `(entity, entity_id)`, `(vid, at)` |
| `jobs_log` | `id` | `job`, `started_at`, `finished_at`, `status`, `message` | indice `(job, started_at)` |

Schema `ref_` — **dati di riferimento IVAO**, nel nucleo perché servono a più moduli (Events per gli aeroporti degli slot, il nucleo stesso per riconoscere le posizioni staff FIR, il live status per le FIR online) e il nucleo non può dipendere da un modulo opzionale. Sono in sola lettura per l'app e alimentati dai job giornalieri; vIPI, quando montato, continua a usare il proprio `IAirportDirectory` sul proprio DB:

| Tabella | PK | Altri campi | Note |
|---|---|---|---|
| `ivao_centers` | `id` (es. `LIRR`) | `name`, `country_id`, `raw_json`, `synced_at` | snapshot di `/v2/centers?countryId=…`: le FIR non si configurano |
| `ivao_airports` | `icao` | `name`, `country_id`, `center_id FK`, `runways_json`, `raw_json`, `synced_at` | snapshot di `/v2/airports/all?countryId=…&includeRunways=true`; indice `(country_id)`, `(center_id)` |
| `ivao_atc_positions` | `callsign` | `position_type`, `airport_icao` o `center_id` (senza FK), `name`, `raw_json`, `synced_at` | **dal 25 set 2026** (M3, A2, nota `2026-09-25-le-postazioni-atc-e-il-tipo-exam`): snapshot **del mondo** di `/v2/ATCPositions/all` e `/v2/subcenters/all`, potato metà per metà e mai su una risposta vuota; indici su tipo, aeroporto e FIR. Quali sono della divisione lo dice `IAtcPositionDirectory` |
| `ivao_fras` | `id` di IVAO | `callsign`, `minimum_rating`, `days`, `starts_at`, `ends_at`, `on_date`, `is_active`, `raw_json`, `synced_at` | **dal 1° ott 2026** (M4, E10c, nota `2026-09-30-il-rating-preferito-e-il-minimo-di-una-postazione`): gli FRA per postazione del paese della divisione, da `/v2/fras?countryId=…&members=false&expand=true`, ogni notte con il resto; mai le righe per membro. Senza risposta restano; con una risposta vuota se ne vanno (la divisione non ne ha più). Indice sul nominativo. Il minimo di una postazione per un turno è il più alto degli FRA che valgono in quelle ore |

**Convenzione `owner_department`** (§9.0): ogni riga editoriale o operativa — pagina, news, documento, voce di calendario, messaggio di contatto, evento, tour, sessione — porta `owner_department` (enum: `HQ`, `SOD`, `FOD`, `AOD`, `TD`, `MD`, `ED`, `PRD`, `WD` — i codici che usa IVAO, non un suffisso meccanico; stesso vocabolario di `StaffRoleMap`). Le policy confrontano quel valore con i dipartimenti delle posizioni staff dell'utente; `Director` e `Web` (`WD`) passano sempre. Indice su `(owner_department, status)` ovunque.

**Convenzione traduzioni** (§16.1): nessuna tabella `*_translations`. Ogni campo tradotto è una colonna JSON `{ "it": …, "en": … }` mappata su `Localized<T>`; un solo converter EF, un solo componente di editing, un solo validatore «tutte le lingue di `division.locales` prima di pubblicare». Nelle tabelle qui sotto i campi `*_i18n` sono di questo tipo.

Schema `cms_` (**nucleo** editoriale, cartella `Content` di `IvaoHub.Core`), tutte con `id` surrogata salvo dove indicato:

| Tabella | PK | Campi principali | Note |
|---|---|---|---|
| `contents` | `id` | `kind` (page/news/document), `slug` (univoco per kind), `owner_department`, `visibility` (public/members/staff/department), `status` (draft/ready/published — `ready` dal 13 set 2026, §9.3), `template_id FK → contents` (nullable), `is_template`, `title_i18n`, `summary_i18n`, `seo_i18n`, `body_json` (albero sezioni/blocchi, §9.3, con `schema_version`), `published_version_id`, `published_at`, `updated_by`; per `news`: `category`, `cover_media_id`, `pinned`; per `document`: `category`, `sort`, `file_media_id` (nullable: documento-file) | **Un solo contenuto** per pagine, news e documenti (§9.3); `/start`, `/pilots`, `/about`, la home sono righe `kind = page`. Indici `(kind, status)`, `(owner_department, status)`, `(template_id)` |
| `content_versions` | `id` | `content_id FK`, `version`, `title_i18n`, `body_json`, `changelog`, `published_at`, `published_by` | fotografia **congelata** di ciò che il pubblico vede; il pubblico legge sempre la versione pubblicata, mai la bozza (§9.3) |
| `calendar_entries` | `id` | `owner_department`, `kind` (event/rfe/training/exam/tour/meeting/deadline/other), `starts_at_utc`, `ends_at_utc`, `all_day`, `visibility`, `source_module`, `source_id`, `url`, `title_i18n`, `description_i18n`, `created_by` | §9.5: **un calendario per tutto**; le voci dei moduli sono proiezioni `IProjectable` (`source_module` + `source_id` + `sequence` univoci dal 16 set 2026, più voci per riga, §16.4), quelle interne (riunioni, scadenze) create a mano dallo staff |
| `search_index` | `id` | `source_module`, `source_id`, `kind`, `url`, `owner_department`, `visibility`, `title_i18n`, `text_i18n` (FULLTEXT) | §9.7: proiezione `IProjectable`, stesso meccanismo del calendario |
| `media` | `id` | `owner_department`, `kind` (image/file), `path`, `mime`, `size`, `width`, `height`, `alt_i18n`, `uploaded_by` | storage su disco sotto `data/media/`, limite di upload esplicito (proxy Plesk) |
| `contact_messages` | `id` | `to_department`, `from_vid`, `subject`, `body`, `status`, `handled_by`, `handled_at` | il form pubblico è per autenticati; ogni dipartimento vede i propri |
| `staff_directory` | `position` | `vid`, `sort`, `description_i18n` | dal roster (chi ha fatto login, §16.13) + ordinamento editoriale |
| `links`, `partners`, `faq` | `id` | `owner_department`, campi `*_i18n` | `faq` è anche un blocco Accordion; `links` è l'entità-cavia di M0 (§16.15) |
| `awards`, `award_assignments`, `award_signals` | `id` | catalogo `hub_awards` (`name_i18n`, `description_i18n`, `criteria_i18n`, `image_media_id`, `owner_department`, `is_active`); assegnazioni `hub_award_assignments` (`award_id`, `vid`, `reason`, `signal_id` unico, chi e quando nelle colonne d'audit); segnalazioni `cms_award_signals` (`source_module`, `source_id`, `vid`, `reason`, `award_id` proposto, `status`) — piano 0.82 | §9.1/§9.7: le segnalazioni sono una proiezione `IProjectable` come calendario e ricerca |

~~Schema `evt_` (modulo Events), `id` surrogata: `events` (tipo: RFE/online day/training/exam/…, `starts_at_utc`, `ends_at_utc`, `airport_icao FK → ref_.ivao_airports`, banner, visibility, `booking_mode`, `title_i18n`, `description_json` a sezioni §9.3), `event_slots` (callsign, dep/arr ICAO, times, aircraft, `booked_by_vid`, stato; indice univoco `(event_id, callsign)`), `event_participants` (PK `(event_id, vid)`), `event_atc_positions` (PK `(event_id, position)`).~~ **Dal 29 set 2026** lo schema `evt_` è quello del design di M4 (`09-design-m4.md` §1 e §14, piano 1.24): **M4a** `evt_events`, `evt_event_airports` (con la capacità), `evt_routes`, `evt_slots`, `evt_bookings`; **M4b** `evt_atc_positions`, `evt_atc_availability`, `evt_atc_shifts`, `evt_atc_shift_transfers`, `evt_reports`, `evt_report_items`, `evt_award_rules`, `evt_event_stats`; **M4c** `evt_questions`, `evt_registrations`, `evt_activities`, `evt_activity_bookings`. Rispetto allo schizzo: **nessuna FK verso `ref_`** (gli scali validati con `IAirportDirectory`, §16.12); il tipo è una **chiave del vocabolario dei tipi del calendario**, e training ed esami sono di M3; **la prenotazione è una riga a sé** (lo slot è dello staff, l'unicità la tiene il database); **nessuna iscrizione** a un evento online: la partecipazione è il PIREP di supporto (design §0.6).

Gli schemi degli altri moduli (`fo_` Flight Ops/tour + registro VA, `trn_` Training, `so_` Special Ops) si definiscono nel documento di design di ciascun modulo (vedi §9.2).

Convenzioni MariaDB: `utf8mb4_unicode_ci`, InnoDB, `datetime(6)` UTC, soft delete solo dove serve storicità, indici su ogni FK e sui campi di ricerca, `JSON` nativo MariaDB per i campi flessibili (`value_json`, `before_json`).

---

## 8. Design e architettura dell'informazione

### 8.1 Principi

- **Atmosphere così com'è**: stessa navbar (logo IVAO + divisore + titolo "Italy"), stessi radius, stesse card. La personalità divisionale sta nei contenuti e nelle foto, non nei colori.
- **Due mondi, una navigazione**: area pubblica editoriale (chi siamo, come iniziare, eventi, news) e area riservata operativa (dashboard personale, moduli). Il login non è un muro: le pagine pubbliche sono davvero pubbliche (oggi non lo sono), l'accesso sblocca i servizi.
- **Dashboard personale come home post-login**: "cosa posso fare oggi" — prossimi eventi a cui sono iscritto, richieste training in corso, mie prenotazioni, ATC online in Italia adesso, avvisi staff. **Decisa il 13 set 2026** (`decisions/2026-09-13-le-dashboard-a-tutto-schermo.md`): una riga `Dashboard` di blocchi Data che rispondono per chi guarda, a tutto schermo, a tessere.
- **Dark mode** di serie (Atmosphere la fornisce), preferenza salvata nel profilo.
- **Mobile-first per la consultazione**, desktop per la gestione (data-table, back-office).
- **Il titolo della scheda** (dal 9 ott 2026, M4, E10k, nota `2026-10-09-le-parole-delle-liste-e-i-titoli-delle-schede`, #238, decisa da Carmine sulla issue #224): ogni pagina dice il suo con `PageMetadata` (design M1 §8.4), anche una pagina che non è una riga, con le sue frasi; il nome della divisione viene dalla radice (`DivisionTitle`), e una scheda non dice mai il nome del prodotto. Mai un `<title>` scritto a mano.

### 8.2 Sitemap proposta

```
/                          Home (ispirata al template HQ, §2.3-bis): hero con eyebrow + titolo + CTA "inizia qui" (pilota/ATC) + tile numeriche vive (membri attivi, ATC online, piloti in area, prossimi eventi), poi prossimi eventi, news, "come iniziare", contatti (form dietro login)
/start                     Onboarding: pagina a blocchi (Timeline + Card + CTA) che sostituisce welcome.it.ivao.aero — non è un modulo
/pilots                    Sezione piloti (Flight Ops): guide, documenti del dipartimento, link software, card verso i tour, registro Virtual Airlines (Logo Grid)
/atc                       Sezione ATC: pagina di sistema (carriera, rating, posizioni, sector file); la documentazione operativa è un link ad atc.it.ivao.aero, voce di menu (13 set 2026)
/events                    Calendario + lista eventi; /events/{slug} dettaglio + booking slot; /events/{slug}/roster il roster ATC
                           pubblicato; /events/mine le prenotazioni, i turni e i PIREP di supporto del membro. L'evento concluso
                           sparisce dal pubblico, calendario e ricerca compresi (design M4 §0.4, §2.4, piano 1.24)
/training                  Modulo Training: richieste training/esami, disponibilità trainer, sessioni, esiti, mock exam
/tours, /tours/{slug}      Modulo Flight Ops: tour, leg, classifica, award; /tours/{slug}/report per il PIREP
/calendar                  Calendario unico (eventi, RFE, training, esami, tour; voci interne solo per staff)
/documents, /documents/{dept}  Indice generale dei documenti (visibilità per ruolo); /documents/{slug} il singolo documento; nelle pagine per raccolta (§9.4)
/news, /news/{slug}        Indice generale delle news; nelle pagine per raccolta (§9.4)
/{a}[/{b}[/{c}]]           Le pagine, in gerarchia fino a tre livelli; il primo livello lo creano WD e HQ, l'ultimo pezzo si genera dal titolo (13 set 2026, nota contenuti-centralizzati §3.7)
/about                     Divisione, staff directory (da claim IVAO), partner, contatti
/me                        Dashboard personale; /me/profile, /me/tours; il training entra con il blocco
                           training.myTraining, e le pagine del membro stanno sotto /training (/training/request,
                           /training/mine: design M3 §0.4, nota 2026-09-25-il-training-in-pubblico); gli eventi allo stesso
                           modo, con il blocco events.myEvents e /events/mine al posto di /me/bookings (design M4 §0.4)
/staff                     Back-office. La dashboard personale da staffista (decisa il 13 set 2026): ciò che aspetta me, le mie bozze, il calendario interno, i miei dipartimenti, i riquadri dei moduli
/staff/{dept}              Dashboard del dipartimento: seminata alla nascita, poi modificata dal dipartimento nell'editor dei contenuti (riga di `cms_contents` con visibilità `department`)
/staff/content             Pagine, news, documenti e template di tutti i dipartimenti che raggiungo, filtrati per `kind` e `department` (13 set 2026, §9.3); «Pagine» nel menu del dipartimento porta qui già filtrata
/staff/links, /staff/media Stessa forma: si vedono e si scelgono tutti, si gestiscono i propri (§9.1)
/staff/events, /staff/tours, /staff/training  I moduli, sezioni a sé e non di un dipartimento (13 set 2026, nota moduli-non-subordinati)
/staff/{dept}/**           Spazio del dipartimento: dashboard, voci di calendario interne, contatti
/staff/admin/**            Solo Director/WM/superadmin: utenti e grant, moduli/maintenance, impostazioni divisione, audit
/{locale}/...              prefisso lingua opzionale per SEO delle pagine pubbliche
```

### 8.3 Componenti chiave (tutti da Atmosphere)

Navbar + NavigationMenu (pubblico), Sidebar (riservato/staff), Card (eventi, moduli), DataTable (slot, richieste, utenti), Calendar/DatePicker (eventi, disponibilità trainer; **dal 21 nov 2026**, #538, nota `2026-11-18-il-calendario-libero-e-occupato`, piano 1.57, il `Calendar` di Atmosphere disegna **il campo istante del form generato** con `calendar: true`, i giorni liberi e occupati e le ore del giorno, senza un componente nuovo nell'elenco chiuso: è un campo del motore dei form, come il campo file usa il `MediaPicker`, §16 punto 6), Dialog/Sheet (booking, form rapidi), Badge (rating, stato), Tabs, ~~Toast~~ (dal 19 ott 2026 il `Toaster` del nucleo, sotto), Command palette (`⌘K` per staff: cerca utente/evento/pagina), DarkModeToggle, Skeleton per il loading.

Componenti custom (pochi, costruiti con i token): `Hero` (gradiente atmos-800→atmos-600, eyebrow verde, CTA), `StatTile` (numero grande + etichetta, dati vivi), `SectionHeader` (eyebrow + titolo, come nel template HQ), `LiveStatusStrip` (ATC/piloti online), `RatingBadge` (nell'elenco chiuso dal 25 set 2026, il ventiquattresimo: un badge di testo, M3 A1), `AirportCard`, `EventTimeline`, `LocaleSwitcher`, `MarkdownContent`, `ContactForm` (visibile solo autenticati). Footer con link legali HQ (Terms of Use, Privacy Policy, IP Policy) e "Staff area".

⚠️ **L'elenco vero e chiuso è `web/src/shared/ui/catalog.ts`**, ed è scritto per chi forka in
`docs/UI-GUIDELINES.md` §3; questo paragrafo è l'intenzione con cui è nato. Il **quinto** aggiunto
dopo M0 — e il primo dopo la chiusura di M1, che ne contava quattro e sono i quattro previsti — è
**`Notice`** (7 set 2026, G13, chiesto da Carmine dopo la demo): un avviso a quattro stati (errore,
avviso, successo, informazione) usabile ovunque, in due forme che leggono la stessa tabella — un
riquadro che resta, e la stessa frase detta in un angolo dello schermo e poi via, che `useNotice()`
mette nella coda di toast di Atmosphere (dal 19 ott 2026 in quella del `Toaster` del nucleo, sotto). Non sostituisce `ProblemAlert`, che disegna il rifiuto del
server campo per campo: unire i due tocca ogni schermata del back-office ed è una decisione a sé,
che Carmine ha scelto di non prendere adesso.

**Tre componenti in più con M2** (decisi in T0, 16 set 2026, piano 0.79): **`RouteMap`** (la mappa delle leg, MapLibre, nota
`2026-09-15-la-mappa`), **`LegGrid`** (l'editor delle leg a tabella, eccezione dichiarata al motore lista e form, `05-design-m2.md`
§8.4) e **`MessageThread`** (il filo di un contatto con le risposte, nota `2026-09-15-contatti-con-risposte`). Entrano nell'elenco nelle
fasi T10, T7 e T14. ⚠️ **`RouteMap` è entrato con T10** (22 set 2026) ed è il **ventiduesimo** dell'elenco: sta in `shared/ui/` e non
nel modulo — non sa che cosa sia un tour, prende coppie di aeroporti — quindi è in `catalog.ts` e nella galleria come gli altri. La sua
mappa di base è un file dell'installazione, non del pacchetto, e senza quel file disegna comunque le tratte su un fondo neutro (nota
`2026-09-22-il-pubblico-dei-tour`). **Dall'11 nov 2026** (#486, nota `2026-11-11-la-mappa-che-aspettava-la-mappa-di-base`, decisa da
Carmine sulla [#482](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/482#issuecomment-6797452647), «(a) nel nucleo») leg e marcatori
si disegnano quando lo stile è pronto (`style.load`), non al `load` di MapLibre, che aspetta anche la mappa di base: senza l'archivio
la mappa delle leg c'è anche aperta dopo il caricamento della pagina. ⚠️ `LegGrid` è entrato con **T7a** (18 set 2026) e vive **nel modulo**, perché conosce le leg: non è ancora in
`catalog.ts`, perché la galleria non importa da `modules/`. **Da T20c** (25 set 2026, piano 1.12, nota
`2026-09-25-le-rifiniture-di-m2`) un modulo porta i suoi componenti **dal manifest** (`components: [{ name, sample }]`) e la galleria li
mostra in «Componenti dei moduli» come `flightops.LegGrid`; il test della galleria ne scrive i nomi, perché aggiungerne uno resta una
decisione come aggiungerne uno qui. **Il secondo sarà `StandBoard`**, il tabellone dei gate del modulo Eventi (deciso da Carmine il 26 dic
2026, «Tabellone a tempo», nota `2026-12-26-il-tabellone-dei-gate`, piano 1.67; nel codice con la fase 8.5): l'elenco chiuso del nucleo
non cambia. `ConfirmDialog` è
stato esteso nella stessa fase con `onOpenChange` e `confirmDisabled` (nota `2026-09-18-le-leg-dei-tour`). **Dal 14 nov 2026** (#489,
issue #428, senza nota: un difetto del nucleo) la conferma **disegna prima ciò che aspetta e poi legge l'`onConfirm` e il
`confirmDisabled` più recenti** della schermata: conferma il testo che la casella mostra anche premuta subito dopo l'ultima battuta, e
una casella appena svuotata non conferma niente e lascia il dialogo aperto. Il tasto di conferma non è più dentro `AlertDialogAction`
(che chiudeva a ogni clic): il dialogo si chiude solo quando conferma. ⚠️ **`MessageThread` è entrato
con T14a** (23 set 2026, piano 0.96) ed è il **ventitreesimo**: sta in `shared/ui/`, disegna quello che il server manda (per il mittente
il server ha già tolto chi ha risposto) ed è montato dal back office dei contatti e da `/me/contacts/{id}`.

---

**Un tooltip che si apre al tocco** (7 ott 2026, M4, E5, nota `2026-10-07-gli-slot-sulla-pagina-dell-evento`, piano 1.31): è oggi
**un pezzo della pagina degli slot** di un evento (`Hint`, il `Tooltip` di Atmosphere che un telefono apre con una pressione), non
un componente dell'elenco né del modulo. Deciso da Carmine sulla #228: una seconda schermata che lo volesse porta una decisione —
un componente in più nell'elenco —, non una copia.
**Dall'11 ott 2026** (M4, E8b, nota `2026-10-11-la-testa-della-pagina-di-un-evento`, decisa da Carmine sulla #249) lo usa anche **la
testa della stessa pagina**, per i nomi degli scali accanto ai loro codici: resta un pezzo di quella pagina.

**`Dialog` è il venticinquesimo dell'elenco** (11 ott 2026, M4, E10l, nota `2026-10-11-il-pulsante-di-chiusura-delle-finestre`,
#250, deciso da Carmine sulla issue #224): sta in `shared/ui/`, ed è il dialog che mostra e si chiude con la sua «X» tradotta,
ricomposto dai pezzi di Atmosphere perché il `Dialog` di Atmosphere scrive «Close» nella libreria. È la seconda voce, dopo
`StaffSidebar`, che **sostituisce** un pezzo di Atmosphere invece di aggiungerne uno che manca. «Dialog/Sheet (booking, form
rapidi)» dell'elenco da Atmosphere si legge da qui così: il `Dialog` e il `Sheet` di Atmosphere **non si montano**; si monta il
`Dialog` del nucleo, e `ConfirmDialog` per una domanda. ~~I dialoghi dei moduli passano a lui in fasi loro.~~ **Dal 14 ott 2026** (E4d, #263) nessuna schermata monta più il `Dialog` di Atmosphere, e un test lo controlla.

**`Toaster` è il ventiseiesimo dell'elenco** (19 ott 2026, M4, E10r, nota `2026-10-19-il-toast-del-nucleo`, #308, deciso da Carmine
sulla issue #266): sta in `shared/ui/`, ed è il provider, la coda e il viewport dei toast, scritti di nuovo su Radix
(`@radix-ui/react-toast` 1.2.23, dipendenza diretta di `web/`) con le classi di Atmosphere, perché il toast di Atmosphere dice «Close»,
«Notification» e «Notifications (F8)» scritti nella libreria e non esporta un modo per tradurli. È la terza voce, dopo `StaffSidebar` e
`Dialog`, che **sostituisce** un pezzo di Atmosphere. Una schermata non lo monta: dice un toast con `useNotice`, e l'unico `Toaster` lo
monta `HubProviders`. «Toast» dell'elenco da Atmosphere si legge da qui così: il `ToastProvider`, `Toast` e `useToast` di Atmosphere
**non si usano**, e la guardia di `Toaster.test.tsx` lo controlla. ⚠️ Quando Atmosphere sale di versione si rimettono al passo
`@radix-ui/react-toast` (alla versione che Atmosphere impacchetta) e le classi copiate, elencate nel §2.1 della nota.

**Con la fase 3 l'elenco resta di ventisei** (design `12-design-editor-fase-3.md`, #421, approvato da Carmine il 31 ott 2026, piano
1.47): cambiano tre voci senza che l'elenco cresca — `MediaPicker` (ricerca, pagine, caricamento in cima), `MarkdownContent` (~~GFM per
il barrato, le direttive dei colori del testo~~ il barrato e le direttive di colore con i quattro pacchetti `micromark`/`mdast` che servono, non `remark-gfm` e `remark-directive` interi, perché un corpo salvato si disegni come prima; #474, nota `2026-11-07-la-barra-di-formattazione`) e `StaffSidebar` (il provider nel layout). Le regole del colore del testo, dell'immagine
e dell'allineamento le scrive `docs/UI-GUIDELINES.md` con le PR 3.6 e 3.10: il testo prende un colore solo dall'insieme chiuso di
quattro (blu, azzurro, verde acqua, rosso, misurati a 4,5 : 1 su ogni sfondo), niente sottolineato, l'accento dei blocchi resta sui
disegni. **Con la 3.10 e la 3.11 l'elenco resta di ventisei** (piano 1.53): il `Dialog` del nucleo ha la misura **`screen`**, per il
tutto schermo di un'immagine (#485, nota `2026-11-10-la-larghezza-dell-immagine`); il **carosello** della galleria è fatto **dei pezzi**
del `Carousel` di Atmosphere, non del composto, che scrive le frecce in inglese e fuori dal blocco (#487, nota `2026-11-12-la-galleria`).
**Con la 3.12 l'elenco resta di ventisei** (piano 1.54, #506, nota `2026-11-14-la-tabella`): il `Dialog` del nucleo prende una terza
misura, **`wide`** (fino a 64 rem, mai più largo della finestra meno un margine), per la griglia della tabella; **`LocaleTabs`**, le
schede delle lingue dei campi tradotti del form, è esportato da `shared/forms` e lo usa anche la griglia, con il segno «Vuoto» sulla
lingua dove manca una cella. Nessun componente nuovo.
**Con la fase 7 l'elenco resta di ventisei** (design `14-design-fase-7.md` §2 punto 4 e §7, #562, approvato da Carmine il 28 nov
2026, piano 1.59): lo scrittore nella pagina e la barra di formattazione sono pezzi interni dell'editor, come `SectionFrame` e
`DropZone`; la barra esce da `MarkdownField` in un pezzo solo, `FormattingBar`, per il pannello e per la pagina; il tasto della
traduzione è un pezzo di `LocaleFields`; **`MarkdownContent` non cambia**, presta il suo lettore allo scrittore (§16 punto 6). Le regole
di scrivere nella pagina (il gesto) e delle fasce ai lati (la larghezza, la soglia di 1600 px, «solo blocchi di dati») le scrive
`docs/UI-GUIDELINES.md` con la 7.1b e la 7.5b. **Con la fase 7 chiusa** (8 dic 2026, piano 1.60) **l'elenco è ancora di ventisei**:
`catalog.ts` non è cambiato. I pezzi, come sono nel codice: lo scrittore, `PageWriter`, sta nell'editor (`features/content/prose/`) e
lo carica `BodyEditor` in un pezzo a parte; **`FormattingBar`** sta in `shared/forms/`, accanto a `MarkdownField`, perché la usano il
pannello e lo scrittore; «Traduci da …» è un tasto di `LocaleFields` e dello scrittore, e «Traduci quello che manca»
(`TranslateMissing`) un tasto della barra dell'editor; **`TranslationOffer`** (`shared/forms/`) è un contesto montato alla radice,
che non si vede, non un componente da mettere in una schermata. ~~**`MarkdownContent` non cambia**~~ **`MarkdownContent` disegna come
prima**: il giudice degli indirizzi, `proseAddress`, e le classi di ogni elemento, `PROSE_CLASSES`, sono usciti in `markdownSyntax.ts`,
da dove li leggono lui e lo schema di ProseMirror (§16 punto 6). Il gesto e le fasce sono in `docs/UI-GUIDELINES.md`.

**Dopo la prova dello staff** (23 ott 2026, nota `2026-10-22-il-piano-dopo-la-prova-dello-staff`, piano 1.44, deciso da Carmine):
il testo può avere **un colore da un insieme chiuso** di colori del marchio, leggibili in chiaro e in scuro (non un colore
libero); **l'immagine** si ridimensiona a una larghezza qualsiasi dentro i limiti della sezione; **l'accento delle icone** si
vede. Sono tre regole di `docs/UI-GUIDELINES.md` che cambiano: si scrivono lì con il codice che le porta (fase 3 della nota).

**La barra del sito sul telefono** (19 dic 2026, #578, issue #381, nota `2026-10-24-il-menu-del-sito-sul-telefono`, decisa da Carmine
il 31 ott 2026, la strada A, piano 1.62): dove la riga della barra non ci sta, la barra diventa il marchio e un pulsante «Menu» che apre
il **`DropdownMenu` di Atmosphere**, composto dai suoi pezzi nella barra come la barra compone già `NavbarContainer` e `IVAOLogo`.
**Nessun componente nuovo**: l'elenco resta di ventisei. La strada B, il pannello `Sheet` di Atmosphere, avrebbe chiesto un
componente nuovo nell'elenco (`SiteMenuSheet`), perché `SheetContent` scrive «Close» di suo, come il `Sidebar` sostituito da
`StaffSidebar`. La scelta della lingua esce da `LocaleSwitcher` in un hook, `useLocaleChoice` (`shared/ui/localeChoice.ts`), che non
è un componente. Le due forme della barra, e quando passa dall'una all'altra, sono in `docs/UI-GUIDELINES.md`.

## 9. Catalogo moduli — deciso il 1° settembre 2026

### 9.0 Il principio: il dipartimento è l'asse di proprietà, il modulo è il confine del codice

L'idea di partenza di Carmine era "un modulo per dipartimento, e dentro ciò che serve al dipartimento". Presa alla lettera duplicherebbe news, documenti e calendario in ogni dipartimento (tre sistemi news, sette calendari); presa nel modo giusto è la spina dorsale di tutto l'hub. La forma decisa:

- **Ogni contenuto appartiene a un dipartimento.** Pagine, news, documenti, voci di calendario, messaggi di contatto, eventi, tour, sessioni di training: tutti hanno `owner_department` obbligatorio (§7). Quel campo decide tre cose, senza regole aggiuntive: *chi può modificarlo* (lo staff del dipartimento, più Director e Web; gli altri via grant per VID, §6.3), *dove compare nel back-office* e *come si filtra sul sito pubblico* (`/training` mostra automaticamente news, documenti ed eventi del Training).
- **Il back-office è organizzato per dipartimento.** Uno staff Events entra in `/staff` e trova "Events Department": i suoi eventi, le sue news, i suoi documenti, le sue voci di calendario, i contatti ricevuti. **Non vede** gli altri dipartimenti (deciso: nessuna lettura trasversale; chi aiuta un altro dipartimento riceve un grant). Director, Assistant Director e Web vedono tutto; il superadmin anche.
- **I servizi comuni si scrivono una volta sola** e stanno nel *nucleo editoriale* (cartella `Content` di `IvaoHub.Core`): non sono un modulo, non si spengono, portano l'etichetta del dipartimento su ogni riga.
- **Rivisto il 13 set 2026 — i moduli non appartengono ai dipartimenti** (`decisions/2026-09-13-moduli-non-subordinati-ai-dipartimenti.md`): eventi, tour e training sono sezioni a sé, pubbliche e nel back-office (`/staff/events`, `/staff/tours`, `/staff/training`); i permessi di un modulo si danno a posizioni e VID con i grant; una riga di modulo appartiene a **uno o più** dipartimenti («a cura di»), e quell'insieme decide chi la modifica; le dashboard di dipartimento mostrano i moduli con blocchi Data. Dove il testo qui sotto dice «il modulo del dipartimento X», va letto «il modulo di cui X è di solito a cura». **Chi cambia l'insieme** (dal 4 nov 2026, nota `2026-11-04-chi-cambia-i-dipartimenti-di-una-riga`, #447, decisa da Carmine, [risposta][d148c] e [risposta][d148d], piano 1.48): chi ha il permesso sul **dipartimento base** della riga, intero — senza lo scope di una riga, senza un FIR, non da fuori —, lo cambia liberamente; un dipartimento che collabora (e chi ha il base solo su una riga, da fuori o come squadra di un FIR) aggiunge o toglie solo i dipartimenti su cui ha il permesso anche lui (§16 punto 2).
- **Un modulo di codice esiste solo dove un dipartimento ha logica che nessun altro ha**: Events (slot e prenotazioni), Flight Operations (tour, leg, award, validatore), Training (richieste, trainer, sessioni, esiti). ATC Operations ha perso il suo modulo il 13 set 2026 insieme al montaggio di vIPI: `/atc` è una pagina di sistema. Membership, PR e Web usano i servizi comuni e hanno il loro spazio nel back-office, ma nessun modulo di codice finché non serve qualcosa di specifico (allora nasce un modulo **opzionale**, §9.6).
- **La navigazione pubblica non segue l'organigramma**: un nuovo membro cerca "Piloti / ATC / Eventi / Training", non "Flight Operations Department". La sitemap (§8.2) resta per pubblico; il dipartimento è visibile solo come etichetta e filtro.

### 9.1 Nucleo (sempre presente, `IvaoHub.Core`)

| Servizio | Cosa fa | Dipendenze | Note |
|---|---|---|---|
| Utenti, permessi, audit | login OIDC BFF, `StaffRoleMap`, grant per VID, superadmin, audit | IVAO OAuth | §6 |
| Dati di riferimento IVAO | FIR/centri, aeroporti (snapshot giornalieri) | API IVAO `client_credentials` | §7 schema `ref_`; **dal 16 set 2026** (M2, T1) aeroporti **del mondo** con IATA e coordinate, piste con le testate (per gli aeroporti che le chiedono), tipi di aereo con varianti, equipaggiamenti e transponder; **dal 25 set 2026** (M3, A1) il vocabolario dei rating di IVAO, dati nel codice perché nessun endpoint lo elenca (`Core/Ivao/RatingVocabulary.cs`); **dal 25 set 2026** (M3, A2) le postazioni ATC del mondo, e le postazioni della divisione su cui si allena un rating come domanda del nucleo (`IAtcPositionDirectory`); **dal 1° ott 2026** (M4, E10c) il rating preferito per tipo di postazione (dalla mappa `preferredAtcRatings` della divisione, §4.1), le postazioni della divisione per nominativo con tipo e FIR, e il minimo di una postazione per un turno, che è il suo **FRA su IVAO** (`ref_ivao_fras`, §7): sotto l'FRA chi fa i turni è avvisato di toglierlo su IVAO, mai fermato; **dal 30 set 2026** (M4, E15a) le prenotazioni ATC della rete, in lettura (`IAtcBookingSource`, §10); **dal 26 dic 2026** (fase 8.2a, #595, nota `2026-12-26-il-fir-di-un-aeroporto`, piano 1.68) `IAirportDirectory` dice anche **il FIR di un aeroporto**, il suo centro sulla rete, lo stesso delle sue postazioni ATC; ⚠️ è vuoto dove la rete non lo dice, e lì una riga la scrive solo chi non è limitato per FIR |
| **Confini dei FIR** (M2) | poligoni dei FIR del mondo, «in quale FIR sta questo punto» | il dataset di **VATSpy**, scaricato da un job e mai committato | nota `2026-09-16-i-confini-dei-fir` (sostituisce OpenAIP, misurato in T1); CC BY-SA 4.0 con attribuzione; senza il file, `ref_firs` è vuota e la proposta degli ATC si ferma agli aeroporti. **Dal 30 set 2026** (M4, E10e, nota `2026-09-30-la-distanza-fra-due-aeroporti-nel-nucleo`) il nucleo ha anche **la distanza sul cerchio massimo** fra due punti (`GreatCircle`, `GeoPoint`, `Core/Airspace/`), che un modulo usa con le coordinate di `IAirportDirectory`: quella dei tour, con i loro numeri, e dal 30 set 2026 i tour la usano (#211, nota `2026-09-30-i-tour-sulla-distanza-del-nucleo`) | **Dal 16 ott 2026** (#279, nota `2026-10-16-i-fir-in-piu-pezzi`, 0.7.5): la fonte consegna **una riga per regione**; una regione che il dataset disegna in più pezzi è un `MultiPolygon` con tutti, oceanica solo se lo sono tutti.
| **Parcheggi degli aeroporti** (M4, fase 8.2b) | nome e posizione dei parcheggi di un aeroporto, e le righe lasciate fuori con il motivo (`IStandSource`, `Core/Ivao/`) | il sector file della divisione per Aurora, all'indirizzo di `division.json → standData.url` (§4.1) | **dal 28 dic 2026** (#598, nota `2026-12-26-i-parcheggi-dal-sector-file`, piano 1.69); letti quando qualcuno chiede, nessun job, **mai tenuti nel repository**, nemmeno nei test; «non raggiungibile», «non c'è il file», «vuoto» e «nessuna fonte» sono risposte diverse; le regole e le dimensioni sono del modulo Eventi |
| **Meteo** (M2) | METAR e TAF attuali e della storia recente (`IWeatherSource`) | NOAA, ripiego del METAR su IVAO e VATSIM | stessa nota; il salvataggio è del modulo dei tour (`fo_weather_reports`, nota `2026-09-24-il-meteo-salvato`) |
| **Token personali** (M2) | un programma esterno dell'utente chiama gli endpoint di una `audience`; **dal 7 ott 2026** (M4, E10g) la versione del contratto di quel programma la controlla `ContractVersion` | — | nota `2026-09-15-token-personali-e-agente-del-validatore`, §6.3; nota `2026-10-06-la-versione-di-un-contratto-nel-nucleo` |
| **Preferenze dell'utente** (M2) | chiave e valore per utente, chiavi dichiarate dai moduli | — | l'ordine della coda del validatore; come le preferenze delle notifiche |
| **Contenuti a sezioni** | pagine, news e documenti: un solo modello `cms_contents` a sezioni e blocchi, con template, versioni, per dipartimento | media | §9.3; include `/start` (onboarding), `/pilots`, `/about`, la home. **Dal 22 nov 2026** (la 4.1, #546, nota `2026-11-19-le-schermate-del-sito-dichiarate-una-volta`, piano 1.57) il sito ha anche **le schermate dell'applicazione**, dichiarate una volta: le sei del nucleo e quelle che ogni modulo abilitato dichiara (`IModule.SiteScreens`, §9.7) |
| **News** | articoli con categoria, copertina, pin, RSS; corpo a blocchi | media | ogni dipartimento pubblica le proprie |
| **Documenti** | documenti per dipartimento, di qualsiasi natura, con raccolte, versioni, visibilità per ruolo | media | §9.4; nelle pagine per raccolta |
| **Calendario unico** | tutte le voci: eventi, RFE, training, esami, tour, riunioni staff, meeting di divisione, scadenze | proiezioni `IProjectable` dai moduli (§16.4) | §9.5 |
| Media library | upload immagini/file con alt tradotto, per dipartimento | disco Plesk | limite upload esplicito; dal 13 set 2026 **letta e scelta da tutto lo staff** (`ISharedForReading`), gestita dal proprietario, da WD e HQ e dai grant — lo stesso per i link. **Dal 16 set 2026** (nota `2026-09-15-file-con-scadenza`) le righe dei moduli dichiarano i file che usano **con una scadenza** (`IProjectable`, `cms_media_uses`), e un job del nucleo elimina i file con tutti gli usi scaduti: i banner di un tour un mese dopo la chiusura, poi quelli degli eventi |
| Contatti | form (solo autenticati) indirizzato a un dipartimento; coda nel back-office | mail | sostituisce il form del sito Blazor. **Dal 16 set 2026** (nota `2026-09-15-contatti-con-risposte`) un contatto è un **filo** con le risposte, un tipo (`Dispute`, `Clarification`…), riferimenti a oggetti dei moduli e partecipanti in più; il membro risponde da `/me/contacts`. Il primo modulo che lo usa sono i tour (T14b, piano 0.97): la contestazione aperta da una proiezione del PIREP e decisa con una risposta nel filo, il chiarimento dalle pagine dei tour |
| **Award** | catalogo award (nome, immagine, dipartimento, criterio) + assegnazioni per VID con motivazione e audit; **il catalogo lo scrive il dipartimento** (`Awards.View`/`Awards.Edit`, letto da tutti) e **assegna chi ha `Awards.Assign`**, globale (in IT: MD e HQ con i grant — varia per divisione, quindi è configurazione, non codice); il membro vede i suoi award sul profilo IVAO, mai nell'hub (piano 0.82) | segnalazioni dai moduli, mail | **mai assegnazione automatica**: i moduli segnalano a chi assegna cosa c'è da assegnare (coda "da verificare"), l'assegnazione è sempre umana (§9.7). ~~**Con M4b** (design M4 §13, estensione n.5, piano 1.24) una **mail a chi assegna** quando entra un segnale nuovo in coda, spegnibile dal profilo; vale anche per i tour~~ **Dal 30 set 2026** (M4, E10d, nota `2026-09-30-la-mail-a-chi-assegna-gli-award`, decisa da Carmine sulla #205): **un riepilogo al giorno** a chi assegna, da un job del nucleo sulla coda (`AwardQueueMailJob`), all'ora `awardDigestTime` della divisione (§4.1) e solo se sono entrati segnali nuovi, senza VID, con il tipo `award.toAssign` (spegnibile dal profilo) e il segno `notified_at`; vale per i segnali di ogni modulo, tour compresi. **Dal 1° ott 2026** (E10f) `Awards.Assign` si dà anche con un grant, intero (§6.3): in IT all'**MD, coordinatore e assistente**, con un `positionGrant`; la direzione e il web lo hanno per ruolo; chi assegna vede ogni award. **Dal 18 ott 2026** (M4, E10x, #299, nota `2026-10-18-un-segnale-diventato-award`, decisa da Carmine sulla #293 e sulla #299, piano 1.38) **se il segnale di una riga è diventato un award lo dice il nucleo**: `AwardSignalQueries.AssignedAsync` (`Core/Content/`), sul contesto di chi chiama, con il lock sulle righe del segnale dentro una sua transazione READ COMMITTED; mai una query del modulo su `cms_award_signals`. «Diventato award» è `Handled`, anche se l'assegnazione è stata poi cancellata dal registro (la (A) di Carmine) |
| Mail | SMTP, template tradotti, coda con retry (Quartz) | SMTP Plesk | infrastruttura, non un modulo |
| Live status | ATC/piloti online in area, FIR online, tile della home; **dal 7 ott 2026** (M4, E4b) anche **gli scali che una schermata chiede** — quelli di un evento, il suo giorno —, e la striscia con gli scali facoltativi | Whazzup SDK | polling, niente SignalR in prima fase; **un whazzup al minuto per tutti**, contato per ogni spazio (nota `2026-10-06-chi-e-online-sugli-scali-nel-nucleo`) |
| Discord | **Fatto il 7 nov 2026** (#464, nota `2026-11-05-il-collegamento-con-discord`): il membro collega il suo account da `/me`, con un OAuth verso Discord e il solo `identify`, e lo scollega con un pulsante; un account, un VID; nessun token conservato. Sezione `Discord` nei segreti, senza la quale è tutto spento. Il bot resta separato | ~~scope `discord`~~ quello di IVAO non porta niente, resta com'è perché toglierlo cambia il consenso di tutti | API interna hub→bot in M6 |
| Staff directory, partner, link, FAQ | dai claim + ordinamento editoriale; contenuti trasversali | — | FAQ riusata dal blocco Accordion |

### 9.2 Moduli di dipartimento (obbligatori, tutti nel monorepo)

Decisione: i moduli 1–3 sono **obbligatori** (erano 1–4 fino al 13 set 2026, quando `atc` è uscito insieme a vIPI) per IT e per chi forka (non hanno flag in `division.json`; hanno solo `maintenance` a caldo). Tutto ciò che si aggiunge dopo è opzionale — il primo è `specialops` (riga 5). **Il numero della riga non è l'ordine di costruzione**: dal 13 set 2026 si fanno `flightops` (M2), `training` (M3), `events` (M4), e nessun altro per ora; `specialops` resta un segnaposto senza milestone (piano 0.77). Coordinator e assistant del dipartimento di base hanno tutte le funzioni del modulo, per grant a una posizione; gli advisor li decide il design del modulo.

| # | Modulo | Dipartimento | Contenuto | Complessità | Dipendenze | Note e decisioni |
|---|---|---|---|---|---|---|
| 1 | **`events`** | Events (ED) | eventi (divisionali, HQ, RFE, RFO; online/live), slot con prenotazione, ~~partecipanti~~ PIREP di supporto, posizioni ATC e roster, eventi in presenza, pubblicazione nel calendario unico | Media-alta | `ref_` aeroporti, API IVAO bookings ATC, mail | Sostituisce `ivao-booking` PHP e il calendario del Blazor. **Nessuna migrazione dello storico**: il vecchio booking resta consultabile in sola lettura per un periodo, poi redirect (§12). **Design `09-design-m4.md`** (deciso da Carmine il 29 set 2026, piano 1.24), in **tre blocchi**: **M4a** — RFE (slot pubblici), RFO (pubblici e privati), MSE (privati), eventi liberi, online day, eventi di HQ in collaborazione **scritti a mano** (l'API di IVAO non ha eventi); slot pubblici con le **rotazioni** caricati da CSV o da una tabella incollata, slot privati **generati dalla capacità** di ogni scalo; il pilota prenota quanti slot vuole, se compatibili, fino all'EOBT; ~~il **Gate Manager legge l'hub con un token personale**~~ l'**esportazione delle prenotazioni** con un token personale (audience `events.bookings`; **dal 18 ott 2026** il Gate Manager di oggi non la legge: si rifà dentro l'hub, nel modulo Eventi, dopo le altre fasi, nota `2026-10-18-il-gate-manager-nell-hub`, piano 1.38); **M4b** — roster ATC **proposto dal sistema** e corretto dallo staff, no-show e registro di affidabilità, **PIREP di supporto** verificato dal sistema e **validato** (oggi l'MD), regole di award dell'evento; **M4c** — eventi **in presenza** con l'iscrizione a domande e le attività parallele a posti. Il tipo è una chiave del vocabolario del calendario (§9.5); chi collabora (AOD, staff dei FIR, FOD, MD) ha grant con `scope: ED` e non cancella. **`ivao-booking` si spegne dopo il primo evento vero fatto sull'hub**, ~~con il Gate Manager già passato all'hub~~, poi un 301 verso `/events` (§12 punto 3). Fuori da M4: la prenotazione automatica su IVAO, gli stand ~~e il Gate Manager dentro il sito~~ (§15 punto 12); **il Gate Manager dentro l'hub** è una fase nuova di M4, dopo le altre, dal suo design (§13 riga M4). | **Dal 12 ott 2026** (E11a, nota `2026-10-12-le-postazioni-e-la-disponibilita`, piano 1.34) lo staff dell'ATC lavora anche da una sezione sua, **«ATC degli eventi»**, con le intestazioni degli eventi con un roster; le **cinque letture scritte a mano** dell'ATC sono scostamenti accettati, accanto alla lettura dei preset (E3a) e alla pagina pubblica (E4). **Dal 13 e 14 ott 2026** (E11b, E12, piano 1.35): il roster si legge per postazione e ora con la sesta lettura scritta a mano dell'ATC, la pagina pubblica del roster con la settima, gli avvisi sul titolare di una cessione con l'ottava, tutte scostamenti accettati; la correzione è una risorsa del motore. **Dal 16 ott 2026** (E13a, #278, nota `2026-10-16-le-verifiche-dopo-l-evento`, decisa da Carmine sull'issue #272, piano 1.36) **le verifiche dopo l'evento**: un evento pubblicato e non annullato si verifica sei ore dopo la fine, nella **finestra degli slot** (sessioni iniziate fra inizio − 6 h e fine + 6 h), e a ogni prenotazione va la sessione che parte più vicina al suo orario, se un'altra non l'ha già presa; **chi ha volato senza prenotare è un numero di persone** — i VID distinti meno chi ha prenotato, mai salvati —, e un evento di tutta la divisione o senza scali non si cerca; **«non contato» non è 0** (`evt_event_stats.flown_unbooked_airports`: a quanti scali il conto è arrivato, vuoto è «non contato»); **chi ha coperto** un turno con un no-show proposto (`evt_atc_shifts.covered_by_vid`) si legge **solo dall'archivio**, con il solo tracker resta sconosciuto. Le statistiche si ricalcolano con il verbo «Ricalcola» e si leggono da una risorsa del motore in sola lettura. **Dal 17 ott 2026** (E13b, #283, nota `2026-10-16-i-no-show-i-registri-e-i-limiti`, decisa da Carmine sull'issue #280 e sulla #283, piano 1.37) **i no-show, i registri e i limiti**: lo staff con `EventAtc.Edit` sul turno, mai sul proprio, segna un turno di un evento finito `Attended`, `NoShow` o `Excused` (la nota obbligatoria per `Excused`), e **nessun esito è definitivo**: chi può decidere il turno li cambia l'uno nell'altro anche mesi dopo, e l'audit tiene ogni passo; la penalità del roster pesa con `noShowWeight` solo i no-show confermati. **Due registri di tutta la divisione**, `/staff/events/controllers` (turni fatti, no-show, giustificati, da decidere, la penalità) e `/staff/events/pilots` (le prenotazioni verificate e non volate degli ultimi `pilotRetentionMonths`, quelle tolte, i limiti e fino a quando), con «togli» di una prenotazione non volata con una nota; **li apre solo chi tiene il permesso senza uno scope di risorsa** (la (b) di Carmine; `HasUnscoped` di E10u, §16 punto 2), mai un grant su un evento. **I limiti** di chi supera `unflownThreshold`: al più K prenotazioni in ogni **fascia fissa** di H ore dall'inizio dell'evento, sull'orario dello slot allo scalo dell'evento, e M nell'evento, controllati sotto il blocco del pilota; l'evento può cambiare i tre numeri per sé; il rifiuto dice perché, e il registro del membro (`/events/mine`) fino a quando. `EventBookings.Edit` è ora **`DeniedToStakeholder`**: nessuno decide sulle proprie prenotazioni, iscrizioni e posti. Il blocco `events.staffQueue` conta per evento i no-show da confermare, i turni da segnare e le cessioni da decidere. Tre letture scritte a mano (i due registri e quello del membro), scostamenti accettati; nessuna migrazione. **Dal 18 ott 2026** (E14a, #289, nota `2026-10-17-il-pirep-di-supporto`, decisa da Carmine sull'issue #287 e sulla #289, piano 1.38) **il PIREP di supporto**: lo manda qualunque membro da `/events/mine`, su un evento pubblicato, non annullato, finito e non in presenza, entro `reportDays`, uno per tipo (pilota con i voli, ATC con i turni); **la voce porta il VID del membro**, e un volo deve toccare uno scalo dell'evento; **la verifica** a ogni invio, **prima** del blocco della riga, dà `Valid`, `Partial`, `Invalid` o `Unavailable`, e nessun job riverifica; il PIREP si corregge finché è `Submitted`. Lo valida chi ha `EventReports.Edit` sulla riga, mai il proprio (`DeniedToStakeholder`, il superadmin compreso), con la nota per rifiutare e la mail `reportDecided`; **la decisione si cambia finché nessun award è stato assegnato dal segnale del PIREP** (il limite di Carmine sulla #287, scritto da E14b con `AwardSignalQueries` di E10x). La scheda «PIREP di supporto» è una risorsa del motore in sola lettura, e i PIREP da validare entrano in `events.staffQueue`. Alla cancellazione dei dati di una persona i PIREP restano con lo pseudonimo, senza la nota della decisione e senza callsign e sessione di un volo; **il nominativo di una voce ATC resta**. **Un evento non si elimina più da mezz'ora dopo il suo inizio, o da quando ha un PIREP**, quale venga prima; si annulla sempre. Due tabelle, la migrazione additiva `AddSupportReports`. **Dal 18 ott 2026** (E14b, #293, nota `2026-10-17-le-regole-di-award`, decisa da Carmine sull'issue #292 e sulla #293, piano 1.39) **le regole di award**: righe figlie dell'evento in `evt_award_rules` (area `Events`, al più 50, nessuna su un evento in presenza), un criterio da un elenco chiuso con **i parametri come colonne**, letto solo sulle voci **verificate** — di un volo **l'ultima rotta del piano** di una sessione, durata almeno `minimumFlightMinutes`: mai un award per una rotta solo depositata —; accettare un PIREP scrive **una riga per regola soddisfatta** (`evt_report_awards`, la (A) sull'issue #292), che proietta il suo segnale nella coda del nucleo; da accettato a rifiutato le righe restano e smettono di segnalare, e **un PIREP con un segnale diventato award non si decide più** (`AwardSignalQueries` di E10x). **I PIREP `Auto`**: un passo di `events-after` per chi ha la preferenza `events.autoReport`, una voce per sessione, mai per i voli di un evento senza scali suoi che non sia di tutta la divisione. **Il riepilogo** `events.reportsToValidate` a chi può validare, da `events-digest` alle 07:15 nel fuso della divisione. «Duplica» copia le regole. La migrazione additiva `AddAwardRules`. **Dal 19 ott 2026** (E15b, #301, nota `2026-10-17-la-conservazione-di-m4b`, decisa da Carmine sull'issue #294 e sulla #301, piano 1.39) **la conservazione di M4b**: `events-retention` cancella prenotazioni e PIREP dei piloti dopo `pilotRetentionMonths` con lo stesso confine del registro dei piloti, e le disponibilità con l'evento finito, pubblicato o no il roster, scrivendo prima le statistiche; **le prenotazioni ATC della rete accanto al roster**, l'ottava lettura scritta a mano dell'ATC, uno scostamento accettato, che dice «non disponibili» e mai una lista vuota quando la rete non risponde; il giro completo di M4b sul banco (`events-m4b-round.spec.ts`). Nessuna migrazione. **Con E15b M4 è chiusa nel codice tranne E10r e il Gate Manager nell'hub** (`decisions/2026-10-17-m4-review.md`, §13 riga M4). **Dal 1 nov 2026, le correzioni della revisione** (fase di test): **il tetto delle prenotazioni** (#435, nota `2026-11-01-il-tetto-delle-prenotazioni`, issue #314, Carmine in chat al master il 19 ott 2026) — un membro prenota in un evento al più `maxBookingsPerEvent` della divisione (5, da 1 a 200; una rotazione conta una, un arrivo privato e la sua partenza collegata due), sotto lo stesso blocco del pilota, e chi ha i limiti del registro ha anche il tetto, e decide il più basso; corregge «Prenotazioni: nessun limite» del 29 set (design M4 §1.12, §3.5, §3.7, §17.1 punto 5) —; **l'ATC di un solo evento** (#429, nota `2026-11-01-l-atc-di-un-solo-evento`, issue #311, Carmine in chat al master il 19 ott 2026) — la sezione «ATC degli eventi» chiede `HasUnscoped(EventAtc.View)` per tutti gli eventi con un roster, e a chi tiene `EventAtc.View` solo su singoli eventi mostra quelli che l'unico handler gli concede sulla riga, 403 sugli altri, come i registri (design M4 §4.1, §6.2) —; **chi è cancellato prima del controllo** (#436, §9.7 «Privacy dei membri»). **Il Gate Manager e il nuovo elenco degli eventi** (la fase 8, `15-design-fase-8.md`, approvato da Carmine il 26 dic 2026, #589, piano 1.67): i parcheggi dal sector file della divisione, con le regole dello staff; il gate di ogni volo **proposto dal sistema e confermato dallo staff**, nell'area nuova `EventGates` (l'ED ovunque, lo staff dei FIR sugli scali del suo FIR); il pilota vede il gate confermato da 48 ore prima; `/events` con il prossimo evento in grande. Codice nelle fasi 8.1–8.7: **`/events` è fatta** (8.1, #594, piano 1.68), **i parcheggi e l'area `EventGates` anche** (8.3, #600, piano 1.69: `/staff/events/stands`, `evt_stands`, `evt_aircraft_sizes`); le assegnazioni no.
| 2 | **`flightops`** | Flight Operations (FOD) | tour dell'anno (creabili in anticipo, sette tipi), leg, PIREP con validazione umana e **controlli automatici che suggeriscono** (sul server, e sul PC del validatore per quelli che vogliono i dati di navigazione), contestazioni e chiarimenti, ban, statistiche dei validatori, ~~classifiche~~ **mai punti né classifiche** (15 set 2026), **segnalazioni di completamento per gli award** (il registro award vive nel nucleo, §9.1/§9.7: FlightOps segnala, chi ha `Awards.Assign` assegna), ~~registro Virtual Airlines~~ **rimandato** (15 set 2026), voci nel calendario unico | Alta | API IVAO (tracker, aeroporti, aerei), mail, `ref_` aeroporti e piste, meteo e FIR del nucleo, archivio ATC di vIPI (facoltativo) | Assorbe il progetto `Ivao Italy Toursystem`: il suo design confluisce nel documento di design di questo modulo e il repo separato si chiude. Sistema **divisionale** (i tour HQ restano su tours.th.ivao.aero). **Design: `05-design-m2.md`** (chiuso il 15 set 2026); fasi T1–T21 in `06-piano-implementazione-m2.md` parte C (piano 0.79). **Dal 3 nov 2026** (fase 6, #419, nota `2026-10-28-hub-e-rotazioni-da-file`, Carmine sulla #419): anche un tour `Hub` importa i suoi hub e le sue rotazioni da file, in una tabella sola con le colonne `Hub` e `Rotation`, con «unisci» e «sostituisci» come le leg — «sostituisci» toglie ciò che il file non nomina e non ha report, e ritira intera una rotazione che ne ha (design M2 §1.3, §8.4). |
| 3 | **`training`** | Training (TD) | richieste training/esame, matching trainer, disponibilità, sessioni, esiti e storico, mock exam, voci nel calendario unico; **group training, GCA e flight briefing fuori da M3** (25 set 2026) | Alta | API IVAO (scope `training` non disponibile: **il teorico lo dichiara il trainee** alla richiesta, dietro `ITheoryExamSource`, e chi approva lo controlla su IVAO — nota `2026-09-25-il-teorico-lo-dichiara-il-trainee`; chi non l'ha superato è mandato al sito dell'esame, un'impostazione del modulo (`theoryExamUrl`, design M3 §12 n.12), **con le parole della divisione su come prenotarlo** (`theoryExamHint`, tradotta, dal 30 set 2026, A13a, #196, confermata da Carmine, piano 1.27): il modulo non nomina nessun sito della rete), mail | Sostituisce PATS (`training.ivao.it`) **tranne il feed del calendario dei trainer**, che resta su PATS fino all'iCal del nucleo in M6. **Il trainer conduce solo i training che gli sono affidati**: il training dice il suo trainer (`IHasAssignee`) e `Training.Conduct` è segnato `OnlyForAssignee`, senza grant con scope né job che li toglie (risposta 2 sulla #135, nota `2026-09-26-le-righe-affidate-a-chi-scrive`); ~~lo porta A7~~ **lo porta A7b** (#181, dopo A3b; nota `2026-09-27-il-trainer-sulla-regola-delle-righe-affidate`): A7 (#146) conduceva ancora con il grant con scope scritto all'assegnazione e tolto dal job `training-expiry`, che da A7b chiude soltanto; i grant scritti da A7 (motivo `training: trainer`) restano inerti e si tolgono a mano dopo la consegna di A7b (`HANDOFF-M3.md`, A7b); **CH e ACH vedono e assegnano i training del loro FIR** (A11): il meccanismo del nucleo c'è da A11a (il grant al team di un FIR, §6.3), e A11b (#182) ha scritto in `division.json` `Training.View` e `Training.Assign` al team con i livelli `Coordinator` e `Assistant` e porta IT a `firStaffScope: own` (nota `2026-09-27-i-capi-fir-sul-loro-fir`); **chi si cancella** (A12b, #189, nota `2026-09-29-il-training-affidato-a-chi-si-cancella`): i training finiti del trainee restano nel registro senza testi, quelli aperti vanno via; un training aperto di un altro membro affidato a un trainer che si cancella resta alla persona cancellata e **torna fra quelli da assegnare**; i training dei piloti, che non hanno un FIR, restano di TC e TAC. **Un ban chiude ciò che è aperto** (dal 1 nov 2026, #433, nota `2026-11-01-il-ban-chiude-cio-che-e-aperto`, issue #312, Carmine in chat al master il 19 ott 2026 e la (A) sulla #433; design M3 §1.5-bis, §2.9, §5.2): darlo chiude i training aperti del membro, con chi lo dà come autore, nello stesso salvataggio; il trainer riceve `closedByBan` e la data si libera; una sessione già cominciata resta al trainer, che ne registra l'esito, e rinviata mentre il ban vale si chiude per il ban; finito o tolto il ban non si riapre niente; `Training.Ban` da solo dà e toglie un ban. **Una data passata non è una scelta** (dal 1 nov 2026, #431, nota `2026-11-01-una-data-passata-non-e-una-scelta`, issue #327, Carmine sull'issue: «Tutte come suggerisci tu»): la chiusura della notte chiede una data proposta ancora da venire, e con sole date passate il training torna al trainer; una data si propone o si fissa al massimo un anno avanti; un cambio di trainer su un training datato fa ripartire il promemoria, e le due mail dicono la data. **Gli esami** sono solo voci di calendario, perché la loro verità sta su IVAO. Li inseriscono **HQ, TC, TAC e i TA, mai i trainer** (nota `2026-09-26-gli-esaminatori`). Li cambiano e li tolgono **HQ, TC, TAC e il TA a cui l'esame è assegnato** (risposta 4 sulla #131), con la regola del nucleo delle righe affidate a chi scrive (A3b, §16 punto 2): `Training.ManageExams` segnato `OnlyForAssignee`, con `AlsoOnCreation` e `AlsoOnDeletion` (A10). **Lo storico delle modifiche di un training** (A13b, #197, nota `2026-09-30-lo-storico-di-un-training`, la (a) di Carmine, piano 1.27): la pagina dello staff di un training ha una sezione «Storico» — richiesta, accettata o rifiutata, assegnata, trainer cambiato, date proposte, scelte, fissate o spostate, rischedulata, no-show, report, chiusa, annullata, con chi e quando —, **letta dal registro di audit del nucleo** e non scritta una seconda volta: nessuna tabella, nessuna migrazione; il trainee non la legge (§9.7, «Lo storico dal registro di audit»). **Lo storico di PATS**: un archivio in sola lettura di `trainingNEW` ed `exam`, solo se si ottiene il significato dei codici; niente dal PATS di prima del 2020 (nota `2026-09-25-che-cosa-resta-fuori-da-m3`). **Due ban dello stesso membro dati nello stesso istante ne fanno uno**, con una mail; il secondo risponde 409 (la catena `trn_bans.follows_ban_id`, unica con `vid`; #590, nota `2026-12-26-la-catena-dei-ban`, piano 1.67). Design `07-design-m3.md`, fasi A0–A12 in `08-piano-implementazione-m3.md`. Checklist funzionale: il TDCenter del template HQ (§2.3-ter). |
| 4 | ~~**`atc`**~~ **tolto il 13 set 2026** | ATC Operations (AOD) | **Non più obbligatorio** (`decisions/2026-09-13-staccarsi-da-vipi.md`): senza vIPI non ha niente di suo; `/atc` è una pagina di sistema e la documentazione operativa è un link ad `atc.it.ivao.aero`. Rinasce **opzionale** (`modules.atc`) con il suo design quando l'ATC avrà logica che nessun altro ha. Testo di prima: sezione `/atc` (carriera, rating, posizioni, sector file), card e deep link verso vIPI, statistiche ATC in dashboard via API vIPI; in M5 il **montaggio in-process** di vIPI sotto `/services/vsop` | Bassa ora, media al montaggio | vIPI (Blazor, net8 → net10) | Due tempi come da §15.2: oggi app separata con SSO, domani un solo processo. Il modulo esiste da subito così le rotte riservate a vIPI sono escluse dal fallback SPA fin da M0. |
| 5 | **`specialops`** ⚠️ | Special Operations (SOD) | **Segnaposto, da definire col dipartimento SO** (candidati: presentazione del gruppo, arruolamento, attività/missioni con iscrizioni e voci nel calendario). ~~Il vSOP militare e la documentazione operativa SO restano in vIPI~~ Dal 13 set 2026 i documenti SO possono essere documenti dell'hub (§9.4) | Da stimare | da definire | **OPZIONALE** (`modules.specialops`, acceso per IT): non tutte le divisioni hanno un gruppo SO attivo. Design rimandato (§15.10); nel frattempo SO ha comunque il suo spazio di dipartimento nel back-office (news, documenti, pagine, calendario). |

Ogni modulo: proprio progetto `IvaoHub.Modules.<Nome>`, proprio schema (`evt_`, `fo_`, `trn_`), proprie rotte `/api/<modulo>`, proprie migrazioni, proprio `IModule`; comunica col nucleo tramite interfacce ed eventi di dominio (es. `EventPublished` → il nucleo crea la voce di calendario), mai con join cross-schema.

### 9.3 Contenuti a sezioni — il modello unico (deciso il 2 settembre 2026)

Deciso da Carmine: **tutti i contenuti creati dal sito sono documenti modulari**, composti da sezioni predisposte per obiettivi specifici, e chi crea qualcosa crea *un documento o un template di documento* sul quale se ne costruiscono altri. Il riferimento è il modello a cui vIPI è arrivata dopo il refactor 08 (`Document → DocumentVersion → DocumentSection → ContentBlock`, `SectionCatalog`, profili per tipo, pubblico congelato alla release, editor che mostra cosa non va). Nell'hub lo si prende **allargando** di un livello il modello a blocchi già deciso, non aggiungendo un secondo sistema. Chiude la decisione «markdown vs WYSIWYG» e sostituisce le tre entità separate pagine/news/documenti.

- **Un solo contenuto.** Pagine, news e documenti sono righe della stessa tabella `cms_contents` (§7) con `kind`; condividono CRUD, editor, renderer, versioni, proiezione nella ricerca. Nel back-office restano separati come filtro su `kind`, non come codice. Le poche colonne specifiche (categoria e file per i documenti, copertina e pin per le news) sono nullable sulla stessa riga.
- **Struttura**: `Content → Section[] → Block[]`, con **sotto-sezioni fino a profondità 3** (vIPI l'ha trovata sufficiente), serializzata in `body_json` con `schema_version`. Una *Section* ha `key` (stabile, es. `purpose`, `syllabus`, `hero`), `title_i18n`, `layout` (`stacked` oppure colonne `1/2+1/2`, `1/3+2/3`, `3×1/3`… — il livello *Row* del Page Builder HQ diventa una proprietà della sezione), sfondo/padding/larghezza, `collapsed`, e i blocchi. Un *Block* ha `type` + `props` validati da uno schema `zod` con versione; i campi testuali dei blocchi sono `Localized` come tutto il resto (una sola traduzione da gestire, non un albero per lingua).
- **Le sezioni «predisposte per un obiettivo» non sono un nuovo tipo di oggetto.** In vIPI la distinzione Derived/Editorial/Host è costata registry e ponti; nell'hub il registry dei blocchi basta. Tre forme coprono tutto: sezione **libera** (blocchi testo, tabella, callout, immagine, video, embed, galleria, accordion, CTA…); sezione **strutturata** (un solo blocco con schema — «scheda evento», «syllabus», «scheda Virtual Airline», «verbale» — il cui form è generato dallo stesso motore di §16.6, bloccato dal template); sezione **derivata** (un blocco *Data* vivo: `calendar`, `newsList`, `documentList`, `eventList`, `staffList`, `networkStats`, `stats`, `timeline`). I moduli **registrano blocchi**, come già deciso in §9.7, non tipi di sezione.
- **Il template è un contenuto anch'esso**: una riga di `cms_contents` con `is_template = true`, stesso dipartimento, stesso editor. In più, per ogni sezione, porta tre attributi che il contenuto normale ignora: `required`, `locked` (struttura fissa: si compila, non si ristruttura) e `allowedBlocks`. **Il blocco arriva alle righe** (dal 15 nov 2026, #513, issue #460, piano 1.55, nota `2026-11-14-il-blocco-del-template-sulle-righe`, decisa da Carmine, «[Sì a tutte e cinque, come raccomandi](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/513#issuecomment-6883306581)»): le righe di una sezione `locked` sono la sua struttura, quindi sono bloccate anche loro, a ogni profondità, con o senza `key`, **anche una riga a cui il template dà una `key` e che lascia libera**; chi vuole una riga libera la mette fuori dalla sezione bloccata. Arriva in basso solo il blocco: `required` e `allowedBlocks` restano della riga. Una regola sola (`templateRules.ts`) per la barra sulla pagina, la struttura e l'import da Claude, e sulla pagina una sezione bloccata non si trascina, come nella struttura. «Nuovo da template» è una copia profonda che conserva `template_id`. **Dal 23 nov 2026** (la 4.3, #554, piano 1.58, nota `2026-11-22-l-indirizzo-che-nasce-dal-titolo` §4 scelta 4, decisa da Carmine, «[Sì, tutte e tre](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/554#issuecomment-7094966395)»; design M0 §5.6) la richiesta porta anche **il titolo della riga nuova**, facoltativo (`ContentFromTemplateRequest.Title`, `Localized<string>`, nella lingua principale della divisione): la riga nasce con quel titolo e lo slug nasce da lui nel browser; senza titolo la riga tiene quello del modello. Il campo dello slug lo vedono chi ha `Content.Approve` e chi ha un titolo che non dà uno slug. Niente tabella dei template, niente editor dei template. I template di sistema (Landing, Section page, About, Contact, Onboarding, Verbale, Guida, Policy) e quelli portati dai moduli sono **seed JSON**, non codice, e chi forka li modifica dall'interfaccia.
- **Cambio di template dopo la creazione dei figli** (deciso): nessuna propagazione automatica del contenuto. Nell'**editor** il contenuto figlio mostra la sezione nuova da compilare ed evidenzia quella che il template ha tolto, con un'azione «allinea»; il **pubblico** continua a vedere la versione pubblicata, congelata in `cms_content_versions`, finché qualcuno non ripubblica. È lo stesso patto di vIPI: documento pubblico congelato, editor che mostra cosa non va.
- **Chi crea o modifica template** (deciso): solo Director, Assistant Director, WM, AWM e, per il proprio dipartimento, coordinator e assistant coordinator — permesso `Content.ManageTemplates` nella grammatica di §16.3. Advisor e membri usano i template, non li cambiano.
- **Chi li legge** (deciso il 5 set 2026, dopo G0 di M1): **tutto lo staff, di qualunque dipartimento**. Il template appartiene a un dipartimento — ognuno si fa i suoi — ma la lettura è comune: altrimenti i template di sistema, che nascono nel dipartimento Web, sarebbero invisibili a tutti gli altri e «Nuovo da template» non comparirebbe nemmeno; e una pagina nata da un template che il suo editore non può leggere perde nell'editor i vincoli di quel template, cioè la riga precedente smette di valere. Usare il template di un altro dipartimento crea una pagina **nel proprio**; **copiarlo** nel proprio — una copia che da quel momento è sua — è il modo di divergere, e si costruisce quando serve davvero. La scrittura resta dove è: `Content.ManageTemplates` sul dipartimento che possiede il template. Nota: `decisions/2026-09-05-template-di-sistema-e-dipartimenti.md`.
- **Pubblicazione e versioni**: ogni «Pubblica» crea una riga in `cms_content_versions` (fotografia di titolo e `body_json` e, **dal 22 ott 2026** — nota `2026-10-21-i-campi-fuori-dalla-versione`, la 2 di Carmine, #348, piano 1.43 —, di riassunto, SEO, collezioni, copertina, file e piè di pagina); il sito pubblico legge **solo** la versione pubblicata. Date di un documento, `Pinned` e `Sort` restano della riga: sono gestione, non testo.
- **Le pagine si approvano** (deciso il 13 set 2026, `decisions/2026-09-13-contenuti-centralizzati.md`): chi scrive una pagina la segna **pronta** (`status = ready`), e questo fotografa una **versione candidata**; chi ha **`Content.Approve`** sul dipartimento della pagina — Director e Web, cioè HQ e WD, e chi lo riceve per grant; **non** il coordinator del dipartimento — la pubblica esattamente com'è o la rimanda in bozza con una nota. Una modifica dopo «pronta» riporta in bozza. Chi ha `Content.Approve` pubblica direttamente le proprie. Ogni ripubblicazione ripassa dall'approvazione, e il pubblico vede la versione precedente finché non c'è. **News, documenti e template non si approvano**: li pubblica il dipartimento con `Content.Publish`. Quali `kind` si approvano è **configurazione** (`division.json → contentApproval`, `["page"]` per IT), letta dal servizio di pubblicazione: nessun authorization handler nuovo. Le notifiche («da approvare», «rimandata», «pubblicata») sono intenti del servizio del nucleo. **La posizione di una pagina online** (dal 22 ott 2026, #348, piano 1.43): su una riga con una versione pubblicata visibilità, slug e genitore li cambia solo chi ha `Content.Publish` sulla riga, e `Content.Approve` dove il tipo si approva, chiesti all'unico gestore; e lettori nuovi ripassano i controlli della pubblicazione (immagini, catture `frozen`). Una bozza mai pubblicata la sistema chi la modifica, **tranne lo slug**: **dal 23 nov 2026** (la 4.3, #554, piano 1.58, nota `2026-11-22-l-indirizzo-che-nasce-dal-titolo` §2 e §4 scelta 2) su ogni riga che esiste, bozza compresa, uno slug diverso da quello salvato chiede **anche `Content.Approve`** sulla riga, **anche dove il tipo non si approva** (news, documenti), con il rifiuto `errors.content.position.needsApproval`; su una riga online il controllo di `Content.Publish` viene prima (`needsPublish`, poi `needsApproval`). **Il selettore del genitore** (dal 14 nov 2026, #493, piano 1.54, nota `2026-11-14-il-lotto-3-dei-contenuti` §2, la #321 punto 6; decisa da Carmine in chat al master, «Filtrare», [riportata sulla PR](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/493#issuecomment-6874727366)): `GET /api/content/pages` offre le pagine **online che chi scrive può leggere** (il filtro di visibilità, con il titolo della versione pubblicata) e **ogni altra pagina, bozze comprese, che l'unico gestore gli lascia modificare** (`Content.Edit` sulla riga), e non più le bozze di ogni dipartimento. L'elenco è un'offerta, non la regola: il server accetta come genitore qualunque pagina, come prima. **Una pagina con figlie non si cancella** (dal 14 nov 2026, #493, nota `2026-11-14-la-pagina-con-figlie`, la #321 punto 3; decisa da Carmine in chat al master, «Si rifiuta», [riportata sulla PR](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/493#issuecomment-6874727366)): finché una riga ha la pagina come `ParentId` — anche una figlia di un altro dipartimento o in bozza —, la cancellazione risponde 400 `errors.content.address.hasChildren`, e le figlie si spostano o si cancellano prima; chi non può cancellare la madre ha il suo 403, non la notizia delle figlie. Prima le figlie restavano online senza genitore e ogni loro salvataggio era rifiutato. Le pagine già orfane restano come sono: le sposta chi ha `Content.Approve` (la query che le trova è nella nota). **Chi approva o rimanda risponde alla versione che ha letto** (dal 12 nov 2026, #481, piano 1.53, nota `2026-11-10-gli-errori-detti-per-quello-che-sono`): il riepilogo della revisione porta la `RowVersion` della riga che descrive, l'approvazione e il rimando la rimandano, e una riga andata avanti nel frattempo è rifiutata con 409, come ogni scrittura con una versione vecchia (design M0 §3.9). Prima l'autore poteva ritirare, cambiare e rimettere pronta la pagina sotto la scheda aperta di chi approvava, che pubblicava una bozza mai letta. Le due azioni dell'autore non la mandano.
- **Blocchi Data: live o frozen, a scelta** (deciso da Carmine, come le sezioni derivate di vIPI). Ogni blocco *Data* porta `renderMode: live | frozen`. *Live*: la versione pubblicata interroga i dati al momento della lettura (un elenco «prossimi eventi» in una pagina di sezione). *Frozen*: alla pubblicazione il renderer cattura il risultato del blocco e lo salva nella versione (`frozen_json` accanto alle `props`), così un verbale o una policy fotografano i dati di quel giorno anche se la fonte cambia. Il template può fissare il `renderMode` di una sezione `locked`; alcuni blocchi sono **sempre live** per natura (`networkStats`: uno stato della rete congelato è un dato scaduto spacciato per attuale, la stessa regola del METAR in vIPI) e non espongono il toggle. Non si prende il ciclo AIRAC di vIPI: qui la «release» è la singola pubblicazione. **Dal 7 ott 2026** (M4, E4b, piano 1.31) `networkStats` conta anche **gli scali che una schermata chiede** (`airports`), che stanno nelle `props` della domanda e **fuori dallo schema** del blocco, come `from` e `to` del calendario: lo schema è ciò che si può salvare, questo è ciò che si può chiedere; al più cinquanta, contati dopo la pulizia.
- **Rendering**: ogni `type` ha un componente React in `web/src/blocks/` costruito con Atmosphere; registry `type → componente`; blocchi sconosciuti rendono un avviso solo per lo staff. Lo schema dei blocchi vive **solo** in TypeScript/zod (§16.5): il backend tratta `body_json` come opaco (controlla `schema_version` e dimensione), estrae il testo per la ricerca con un walker generico delle stringhe e non replica lo schema in C#. Sanitizzazione di markdown ed `embed` (allowlist di host) in un solo componente. Per il SEO delle pagine pubbliche non si fa prerender (§16.11).
- **La dashboard di un dipartimento è una riga come le altre** (deciso il 5 set 2026, forma da confermare): ogni dipartimento nasce con la propria, seminata da un template, con visibilità `department`, e la modifica nello stesso editor. Non è una seconda macchina per comporre schermate: i widget restano le tile della dashboard **personale** `/me`, dove la composizione è per persona e non editoriale. Nota: `decisions/2026-09-05-dashboard-di-dipartimento.md`.
- **Una schermata per tipo di oggetto, non per dipartimento** (deciso il 13 set 2026): `/staff/content` elenca pagine, news, documenti e template di **tutti i dipartimenti che la persona raggiunge**, con `kind` e `department` come filtri nei search params; le voci del menu di un dipartimento portano alla stessa schermata già filtrata; alla creazione il dipartimento si sceglie fra quelli in cui si scrive. È un'estensione del motore di lista (§16.6), non una lista nuova, e vale uguale per `/staff/links` e `/staff/media`. Vedono tutto Director, Web, il superadmin e chi riceve un grant su ogni dipartimento.
- **Editor** (`/staff/content/{id}`, prima `/staff/{dept}/contents`): albero di sezioni e blocchi «a lista» con aggiungi / sposta su-giù / duplica / elimina, form proprietà generato dallo schema zod, anteprima nella stessa pagina, bozza/pubblicato, lingue affiancate nello stesso form («copia dall'altra lingua»). Niente canvas, niente drag libero (al più `dnd-kit` sulla lista, in un secondo momento). Le sezioni `locked` mostrano solo i campi da compilare.
- **Le pagine «di sistema»** (home, `/start`, `/pilots`, `/about`) sono righe `kind = page` seedate al primo avvio dai template con contenuto Lorem tradotto: chi forka le riempie dall'editor, mai dal codice.
- ~~**Confine con vIPI invariato**~~: caduto il 13 set 2026 (§9.4). Questo modello serve a qualsiasi contenuto.

**La storia delle versioni** (23 ott 2026, nota `2026-10-23-la-storia-delle-versioni`, #353, piano 1.44): la riga «che cosa è
cambiato» di una pubblicazione si vede nella storia delle versioni dell'editor, con chi ha pubblicato e chi ha approvato, e il
dialog della pubblicazione la propone dal confronto con la versione online. **Le fasce ai lati** di una pagina (due regioni di
soli blocchi di dati, visibili da 1600 px) e **l'indirizzo dal titolo sotto la pagina madre**, decise con il piano dopo la prova
dello staff (nota `2026-10-22-il-piano-dopo-la-prova-dello-staff`, §4.C e §4.D), entrano nel modello con la loro nota, fasi 4 e 7
(l'indirizzo con il design 13 e la fase 4, chiusa; le fasce con il design `14-design-fase-7.md`, piano 1.59, e la fase 7, chiusa
l'8 dic 2026, piano 1.60, «La fase 7 nel modello» più sotto).

**La fase 2 nel modello** (piano 1.46). **Il pubblico di un blocco** (28 ott 2026, nota `2026-10-28-il-pubblico-di-un-blocco`, #414,
decisa da Carmine in chat al master): il descrittore C# di un blocco dichiara il suo **`Audience`** — la visibilità più larga di una
pagina su cui ha senso, predefinita `Public` —, e `/api/me` lo pubblica; il salvataggio rifiuta un blocco più stretto della visibilità
della riga (`errors.body.blockAudience`, sotto il percorso del blocco), anche quando si cambia la visibilità di una pagina che lo
contiene già, e la tavolozza lo mostra spento con la ragione. Oggi sono `Staff` solo le sei code (`myWork`,
`flightops.reviewQueue`, `flightops.openIssues`, `events.staffQueue`, `training.trainerQueue`, `training.approvalQueue`); i blocchi
«miei» restano `Public`. Fuori da `cms_contents` (la descrizione di un evento, il briefing di un tour) e sui modelli il controllo non
c'è. **La libreria dei media** (nota `2026-10-28-le-categorie-dei-media`, #411): la categoria di un file è un **insieme chiuso**
(`MediaCategory`: immagine, logo, icona, banner, documento), data dai byte al caricamento o dal selettore che la chiede; i valori
liberi di prima li ha riportati la migrazione `MapMediaCategories`, solo dati; **niente video nella libreria**, il blocco Video ha solo
l'indirizzo (Carmine, 28 ott 2026: «Video» non è tra le categorie, a correzione della nota del 22 ottobre, §4.F). **Le raccolte**
(nota `2026-10-28-una-collezione-dalla-pagina`, #413): una news o un documento entra in una raccolta, **o ne crea una**, dalla sua
pagina, e ci viene messo. **Una pagina scritta con Claude** (nota `2026-10-30-una-pagina-scritta-con-claude`, #420, decisa da Carmine
in chat al master il 31 ott 2026, codice in testa alla fase 3): un corpo può arrivare **da un file nella bozza**, che **sostituisce**
sempre; l'editor fa scaricare istruzioni composte (§16 punto 5) con dentro la bozza attuale, e il file da importare ha il formato
`hub-content` versione 1, con l'intestazione `instructions` (riga, tipo, impronta delle regole) e `draft` (versione e impronta della
bozza letta) — gli identificativi che dicono «ho seguito queste istruzioni» e «ho lavorato su questa bozza», che l'import controlla e
**rifiuta** se non tornano; gli id dei blocchi si tengono, così chi approva vede il confronto vero. La busta, gli schemi di ogni blocco
e le regole del modello si controllano nel browser, la busta anche sul server come ogni salvataggio; i campi `media` restano vuoti, le
foto le sceglie lo staffer; l'audit non cambia, «da un file» lo dice la riga della versione. Il token personale per i contenuti, se
servirà, avrà una nota sua. **Scaricare è nel codice dal 4 nov 2026** (la PR 3.0a, #449, 0.18.0), **importare dal 5 nov** (la PR 3.0b, #453,
0.22.0). Le istruzioni finiscono con **lo stile della divisione** quando è scelta una pagina che chi scarica può leggere (nota
`2026-11-04-la-pagina-dello-stile`, #450), e lo stile non entra nell'impronta delle regole. **«Gli indirizzi pubblicati che lo staffer
può vedere» sono quelli di `GET /api/content/addresses`** (nota `2026-11-04-gli-indirizzi-del-sito-che-si-possono-leggere`, #451), e le
istruzioni li danno tutti: una pagina che non c'è non esiste per chi scrive. **Importare** (note `2026-11-04-le-scelte-dell-import-da-claude` e
`2026-11-04-la-bozza-che-viene-da-un-file`, #453 e #454): un numero di foto che la bozza non ha **si toglie**, e il campo resta da
scegliere come uno vuoto, perché Claude non ha visto nessuna libreria. Chi non ha `Content.EmbedCode` **non importa un file che toglie
il codice di un interattivo** della bozza: il server lo prenderebbe, poi rifiuterebbe ogni salvataggio che lo rimette, e Annulla non
riuscirebbe mai a salvare. Una **sezione bloccata** cambia solo le `props` dei suoi blocchi: il suo `title` torna quello della bozza, forma e
blocchi cambiati sono un rifiuto, e l'ordine fra le sezioni sorelle non si controlla. **Un link si segnala e non si rifiuta**: vuoto, un
indirizzo del sito che le istruzioni non elencavano, o niente che sia intero (`https://`, `http://`, `mailto:`, `tel:`, un'ancora `#…`).
**Un file non sceglie mai** `renderMode`, `span` e `frozen` di un blocco tenuto, né la `key` di una sezione tenuta. **La riga
`cms_contents.draft_from_file`** dice che la bozza viene da un file: la scrive il salvataggio che la nomina, un salvataggio che non la
nomina non la tocca, la toglie la pubblicazione nella stessa transazione, ed è fuori dall'audit. Per questo la riga della versione parte da
«Importata da Claude.» per chiunque pubblichi, non solo per chi ha importato. **Una foto rimasta da scegliere ferma la pubblicazione**,
per ogni pagina, importata o scritta a mano (Carmine, 5 nov 2026, «Sì, la ferma»): ~~non è ancora nel codice, arriva con la 3.15~~ **è nel codice dal 7 nov 2026** (#473, nota
`2026-11-07-la-foto-rimasta-da-scegliere`, Carmine, «A, dichiarato in C#»), e con lei si ferma l'invio all'approvazione. Lo sfondo di una sezione si legge dalla busta;
un blocco dichiara le sue foto in `IBlockDescriptor.RequiredMedia`. Una pagina già online con una foto mancante resta com'è, e si ferma la sua versione successiva.
**Una foto è un'immagine** (dal 15 nov 2026, #525, issue #488, piano 1.56, nota `2026-11-15-un-documento-al-posto-di-una-foto`, decisa da
Carmine, «[A+B, B per prima](https://github.com/SkyMistery/Ivao-Italy-Hub/issues/488#issuecomment-6895536882)»): un file che il corpo
nomina — lo sfondo di una sezione, ogni `mediaId` di un blocco — e la copertina di una notizia devono avere un tipo `image/*`, letto dai
byte al caricamento e non dalla categoria, che si cambia a mano; se no la pubblicazione si ferma con `errors.content.mediaNotPicture` sul
percorso del campo, come per la foto da scegliere, e «Che cosa manca per poterla pubblicare» lo dice. Si fermano «Pubblica», «Pronta per
l'approvazione» e l'approvazione; non il salvataggio della bozza, né il cambio di visibilità senza ripubblicare. Un file che non c'è più
lo dice già `mediaMissing`. **Il file di un documento è libero**, perché si scarica; l'immagine per i social (`seo.ogImageMediaId`) resta
fuori. ⚠️ Una pagina già online con un documento al posto di una foto resta com'è, e si ferma la sua versione successiva. **Dal 16 nov
2026** (#528, nota `2026-11-15-il-selettore-delle-foto`) **una foto si sceglie fra le immagini**, e un documento si sceglie solo dove si
scarica (§16 punto 6).
**Un indirizzo che l'hub non incornicia ferma la pubblicazione** (dal 18 nov 2026, #537, issue #524, piano 1.57, nota
`2026-11-18-l-indirizzo-che-l-hub-non-incorpora`, decisa da Carmine, «[A, un JSON
solo](https://github.com/SkyMistery/Ivao-Italy-Hub/issues/524#issuecomment-6981533425)»): un Video o un Embed con un host fuori
dall'elenco, con un indirizzo di uno dei suoi siti che non nomina un video, o senza indirizzo, si fermava solo sulla pagina pubblica,
con l'avviso dell'editor al posto del blocco; ora lo rifiuta la pubblicazione con `errors.content.addressNotFramed` sul percorso del
campo, accanto a `mediaToChoose`, e con lei l'invio all'approvazione e l'approvazione, non il salvataggio della bozza. Il blocco dichiara
il campo in **`IBlockDescriptor.FramedAddress`** (oggi `url` di `video` ed `embed`), e l'elenco degli host è un dato solo, letto dal
browser e dal server (§16 punto 6). ⚠️ Una pagina già online con un indirizzo così resta com'è, e si ferma alla ripubblicazione.
**Che cosa manca per pubblicare** dice ora tutti i problemi insieme, e un indirizzo che una pagina si è lasciata indietro arriva (`2026-11-07-le-scelte-del-controllo-dei-link`). **L'altezza del blocco interattivo** (6 nov 2026, #459,
nota `2026-11-05-l-altezza-dell-interattivo`): nessuna barra fino a 2000 px; oltre, la cornice si ferma e la barra resta (Carmine, 5 nov 2026, «(c) resta la
barra»). La barra la decide la pagina con `scrolling` e non il guscio, per la cache del frame; la misura del guscio è nella nota.

**La fase 3 nel modello** (piano 1.47; **decisa, nel codice con la fase 3**, design `12-design-editor-fase-3.md`, #421, approvato da
Carmine in chat al master il 31 ott 2026): le righe di una sezione sono le **«sottosezioni»** (a correzione della nota del 22 ottobre,
§4.A); il nome di una sezione è solo dell'editor e il pubblico non lo vede; la busta di un blocco ha **`align`** accanto a `column` e
`span`; un indirizzo del sito dentro un blocco si chiama **`href`**, e lo legge un lettore solo degli indirizzi (§16 punto 6). Fino al
merge di ogni pezzo vale quello che c'è nel codice. **L'allineamento è nel codice dal 10 nov 2026** (#479, piano 1.52, nota
`2026-11-10-l-allineamento-nella-busta`): `align` è `left | center | right`, assente = sinistra, e vale per un blocco che si dichiara
`alignable` (titolo, testo, callout, immagine, video, pulsanti, testimonianza). Il server lo controlla come `span` e rifiuta ogni valore che
non sia una delle tre parole, anche un numero (`errors.body.alignUnknown`), ma non sa quali blocchi si allineano: lo accetta su ogni blocco,
e il renderer lo ignora dove non vuol dire niente. L'`align` di `buttonGroup` è passato nella busta: un corpo vecchio si legge com'è, e il
pannello lo sposta **alla sua prima scrittura sul blocco**, mai all'apertura (Carmine, 10 nov 2026, «Sì, accetto»); quello di `hero`
resta suo, perché allinea il contenuto dentro il suo sfondo. **Per l'import da Claude** `align` è del file, come `column`, ma solo su un
blocco allineabile, e l'impronta `rules` conta anche `alignable`. **La larghezza dell'immagine è nel codice dal 12 nov 2026** (la 3.10,
#485, piano 1.53, nota `2026-11-10-la-larghezza-dell-immagine`): l'immagine ha **`widthPercent`** (ogni intero da 20 a 100, di default
100: i passi di 5 sono della maniglia e del cursore, non dello schema, perché un terzo di colonna è 33) e **`fullscreen`** (di default
sì: un clic la apre a tutto schermo). Il suo `width` vecchio (`third`, `half`, `full`) si legge finché l'editor non scrive il blocco, e
passa in `widthPercent` **alla prima scrittura** (Carmine, [11 nov 2026](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/485#issuecomment-6797313455),
«Sì, come la 3.9»), come l'`align` dei pulsanti; l'import da Claude porta la larghezza vecchia come porta l'allineamento vecchio. **La
galleria ha tre modi dal 13 nov 2026** (la 3.11, #487, nota `2026-11-12-la-galleria`): `layout` è `grid`, `carousel` o `strip` (di
default `grid`, e una galleria scritta prima si disegna com'era); ogni foto ha **`alt` e `caption` tradotti e facoltativi** (una foto
senza parole resta decorativa); `lightbox` resta il nome e **apre il tutto schermo**, con le frecce, invece del file in una scheda
nuova: nessun corpo si sposta. Le colonne valgono solo per la griglia e restano nel pannello con un suggerimento. ⚠️ Con la 3.10 e la
3.11 l'impronta `rules` cambia due volte: un file per Claude scaricato prima si riscarica. **La tabella ha lo stile delle righe dal
14 nov 2026** (la 3.12, #506, piano 1.54, nota `2026-11-14-la-tabella`): **`rowStyle`** è `lines`, `striped` o `plain`, di default
`lines`, le linee di sempre, e una tabella scritta prima si disegna com'era. Il nome non è il `rows` del design, che è già la lista delle
righe: **decisa da Carmine** in chat al master il 14 nov 2026, «[Sì, rowStyle](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/506#issuecomment-6876652306)».
La fascia di `striped` è il colore del testo al 5 %, non un colore libero; l'intestazione tiene la sua linea in tutti e tre. Le righe si
scrivono in una griglia, si incollano da un foglio, si importano da un file o si creano N × M (§16 punto 6, design §5.1). ⚠️ Una cella
vuota ferma la pubblicazione come prima (il testo di una cella è tradotto e obbligatorio), e l'impronta `rules` cambia ancora.
**Domande e risposte e le etichette dei numeri dal 15 nov 2026** (la 3.13, #511, piano 1.55, nota
`2026-11-14-domande-e-risposte-e-le-etichette`): `accordion` ha **`title`** (tradotto e facoltativo, un `h2` sopra le domande),
**`numbered`** (di default no) e **`initially`** (`closed`, `first`, `all`; di default `closed`, e un valore sconosciuto si legge così);
`allowMultiple` resta, e con `all` le risposte sono a più aperte qualunque cosa dica. Un blocco scritto prima si disegna com'era. **Le voci
di `stats` (`metrics[]`) e di `networkStats` (`figures[]`) hanno `label`**, tradotta e facoltativa: l'etichetta di un numero è quella della
prima voce che lo chiede, e vuota lascia la parola dell'hub. ~~I blocchi di dati dei moduli che mostrano numeri avranno le stesse
etichette (Carmine: `events.atcCoverage` con la #518, i tour con la #521).~~ ⚠️ Un'etichetta scritta in una lingua sola ferma la
pubblicazione, come ogni testo tradotto facoltativo, e l'impronta `rules` cambia ancora. **Dal 15 nov 2026** (#526, la #521, piano 1.56,
nota `2026-11-15-le-etichette-dei-numeri-dei-tour`) **i blocchi di dati dei tour non prendono etichette**: in tutti il numero sta dentro
una frase con il suo plurale, mai da solo con una parola sotto (design §5.7). **Nemmeno `events.atcCoverage`**, per la stessa ragione
(la #518 chiusa, piano 1.65, nota `2026-12-24-le-etichette-della-copertura-atc`, decisa da Carmine il 24 dic 2026).
**La tabella delle frequenze dalle postazioni dal 16 nov 2026** (la 3.14, #523, piano 1.56, nota
`2026-11-15-le-frequenze-dalle-postazioni`, design §5.8): scelto il nominativo fra le postazioni della divisione, la riga di
`frequencyTable` copia nominativo, nome, tipo e frequenza (§10, §16 punto 6), e l'editor segnala una riga che IVAO ora descrive
altrimenti, con «Riallinea», che ricopia quella riga e lascia il resto com'era. I valori restano nel blocco (copia, non lettura viva:
risposta 6 del design): aprire il blocco non cambia la pagina, e la pagina pubblicata cambia solo con una nuova pubblicazione. **La riga
ha `name`**, facoltativo e non tradotto come il nominativo (quello che si dice in frequenza), e **la colonna «Nome» si disegna solo se una
riga ne ha uno**: una tabella scritta prima si disegna con le colonne di sempre (Carmine, «[Sì, il campo
name](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/523#issuecomment-6901335039)»). ⚠️ L'impronta `rules` cambia ancora.

**La fase 4 nel modello** (piano 1.57; **decisa**, design `13-design-struttura-del-sito.md`, #540, approvato da Carmine in chat al
master il 19 nov 2026, «[Sì, tutte e sette](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/540#issuecomment-7011361289)»; nel
codice una PR alla volta, nell'ordine del suo §7): **l'albero del sito è `cms_contents` con `ParentId`**, com'è, visto nella vista
«Albero del sito» di `/staff/content`; chi crea una pagina sceglie la madre; **lo slug nasce alla creazione** dal titolo nella lingua
principale della divisione e da lì **lo cambia solo chi ha `Content.Approve`** sulla riga, anche in bozza, e la stessa regola vale per
news e documenti (risposte 1 e 2: è il «news e documenti non scelgono» della nota `2026-09-13-contenuti-centralizzati` §3.7, ~~che arriva
nel codice con la 4.3~~ nel codice dal 23 nov 2026 con la 4.3, #554, piano 1.58); **le schermate dell'applicazione** compaiono nell'albero, segnate e ferme, e **non hanno pagine sotto di sé**
(risposta 4); **chi approva le pagine** resta DIR, ADIR, WM, AWM e il superadmin, senza righe di `positionGrants` (risposta 3);
**la pagina della mappa del sito** (il blocco `siteMap`, 4.4) e **la guida «Come si fa una pagina»** (4.5) sono semi del WD. Nessuna
tabella, nessuna migrazione. **Dal 22 nov 2026** (la 4.1, #546, nota `2026-11-19-le-schermate-del-sito-dichiarate-una-volta`) **il
menu e i campi indirizzo dei blocchi possono portare alle pagine dei moduli** (`/tours`, `/events`, `/training`), dichiarate dai moduli
(§9.7); `/training/request` non è dichiarata e `/contact` resta `Public` (Carmine, «[Sì, tutte e
due](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/546#issuecomment-7058790582)», 21 nov 2026: la 4.1 non cambia che cosa si può
collegare; ~~⚠️ quello che la mappa del sito mostra a un visitatore resta da guardare con la 4.4~~ guardato con la 4.4: `/contact` resta
pubblica, e la mappa la mostra anche a un visitatore, Carmine, «[Sì, resta
pubblico](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/555#issuecomment-7087078607)», 22 nov 2026). **Lo stesso giorno** (la 4.2, #550,
nota `2026-11-19-l-albero-del-sito`) **`/staff/content` mostra le pagine come albero del sito**: le pagine e le schermate in ordine di
indirizzo, un livello alla volta, con il titolo rientrato, l'indirizzo intero, il tipo, il dipartimento, lo stato (solo per chi può
modificare la riga) e la visibilità; **le pagine dell'applicazione segnate e senza azioni**; **«Nuova pagina qui»** apre una pagina con
la madre già scelta, e il server controlla il posto come ogni altro; **il selettore del genitore è uno** (`parentChoices`), nei tre
posti che lo disegnano, rientrato, con le schermate spente e la ragione. **L'albero è la vista predefinita solo senza un dipartimento
nell'indirizzo**, perché non filtra per dipartimento, e **non ha filtri né ricerca**: è il sito intero (Carmine, «[Sì, tutte e
due](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/550#issuecomment-7059596766)», 21 nov 2026, le scelte 1 e 2 della nota). Le news,
i documenti e i modelli restano liste (§16 punto 6).
**Dal 23 nov 2026** (la 4.3, #554, piano 1.58, nota `2026-11-22-l-indirizzo-che-nasce-dal-titolo`; le scelte 3, 4 e 5 decise da
Carmine, «[Sì, tutte e tre](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/554#issuecomment-7094966395)», 23 nov 2026) **lo slug di
una pagina, una news o un documento nasce alla creazione** dal titolo nella lingua principale della divisione, e **dopo lo cambia solo
chi ha `Content.Approve` sulla riga**, anche in bozza (la posizione di una pagina, più sopra); **chi non approva non vede il campo
«Indirizzo»**, e vede sotto il titolo e la madre l'indirizzo che nascerà. **Cambiare il titolo non sposta la riga.** I modelli e le
dashboard tengono il loro slug, disegnato e libero per chi li scrive (scelta 1). **Un titolo che non dà uno slug** (un altro alfabeto,
sole emoji, lettere come ł, ø e ß) **apre il campo a chi scrive**, che scrive l'indirizzo da sé dentro le regole di `ContentAddresses`
(scelta 5). **«Nuova da un template» chiede il titolo** della riga nuova, da cui nasce lo slug, e il campo lo vede chi approva (scelta
4, «Nuovo da template» più sopra). Un indirizzo preso offre su una riga nuova «Usa `x-2`»; su una riga che esiste dice che l'indirizzo
lo cambia chi approva (scelta 3). **Dal 25 nov 2026** (la 4.4, #555, piano 1.58, nota `2026-11-22-la-mappa-del-sito`) **la pagina
`/site-map` è un seme del WD**, `Public`, in cima, con il blocco `siteMap` (§16 punto 6) e **una voce nel piè di pagina**, la prima
voce `Footer` di un seme, che il WD sposta o toglie come ogni altra (Carmine, «[Sì, tutte e
tre](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/555#issuecomment-7112191216)», 23 nov 2026, la scelta 5); **la pagina iniziale è
una riga sola** sulla mappa, a `/` con il suo titolo; **una pagina la cui madre il lettore non vede sta sotto la pagina più vicina sopra
di lei che vede**, o in cima (la scelta 4, nello stesso commento); **`/contact` resta una schermata pubblica**, e la mappa la mostra
anche a un visitatore, che seguendola trova la richiesta di accesso (la scelta 1, «[Sì, resta
pubblico](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/555#issuecomment-7087078607)», 22 nov 2026). **Dal 26 nov 2026** (la 4.5,
#558, piano 1.58, nota `2026-11-25-la-guida-per-chi-scrive`) **la guida «Come si fa una pagina» è un seme del WD**,
`/how-to-make-a-page`, `Staff`, in cima, senza voce di menu, **scelta come guida** nell'impostazione `content.guidePage` se nessuno ne
ha scelta un'altra (§16 punto 6); **il form di ogni riga la nomina con un link** in testa, in una scheda nuova, quando chi scrive la
può aprire. ⚠️ Racconta l'editor della 0.27.0: una PR che dopo cambia quello che racconta non la aggiorna, e la tiene viva il WD.
**La fase 4 è chiusa** con la 4.5 (piano 1.58).

**La fase 7 nel modello** (piano 1.59; **decisa**, design `14-design-fase-7.md`, #562, approvato da Carmine in chat al master il 28 nov
2026, «Tutte come consigli», [il commento](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/562#issuecomment-7245354426); ~~nel
codice una PR alla volta, nell'ordine del suo §8; fino al merge di ogni pezzo vale quello che c'è nel codice~~ **nel codice dall'8 dic
2026**, piano 1.60: le fasce con la 7.5a, #564, e la 7.5b, #572; il testo scritto nella pagina con la 7.1a, #565, la 7.1b, #569, e la
7.2, #570). **Le fasce ai lati sono
sezioni** (design 14 §5.2, risposta 8): una sezione **del primo livello** di una pagina, mai una riga, prende una proprietà della busta,
**`region`**: `start` (la fascia a sinistra), `end` (a destra), assente = la pagina, come `align` assente è sinistra; una fascia è
l'insieme delle sezioni con quella regione, nell'ordine del corpo. Così ogni controllo del server le vede già (il tipo conosciuto, il
pubblico di un blocco, le foto, la cattura `frozen`, la ricerca, la dimensione), i template le reggono come ogni sezione, e
**`schemaVersion` resta 1**: un corpo di prima è un corpo senza fasce. **Il server controlla** (§5.3) la regione da un insieme chiuso
(`BlockDocumentWalker.Regions`) e rifiuta un valore fuori dall'insieme o una `region` su una riga, una sezione di fascia con righe o con
un `layout` che non è `stacked`, **un blocco che non è di dati** (dal `kind` della metà C#, senza leggere le `props`) e **una fascia su
un corpo che non ne ha**: le permette solo il salvataggio di una **pagina** (risposta 9), non una news, un documento, la descrizione di
un evento o il briefing di un tour. La larghezza di una sezione di fascia non si sceglie; sfondo e spazio interno sì, dagli otto
sfondi. **Si vedono da 1600 px** (la risposta 3 del 22 ottobre), larghe 20 rem e ferme scorrendo, con la pagina nel mezzo; una
sezione `full` va da bordo a bordo della colonna di mezzo (risposta 10); sotto la soglia e in stampa non ci sono. ⚠️ La soglia si legge
sul contenitore e non sulla finestra, e ogni blocco di dati deve reggere 20 rem: ~~quello che non regge si sistema nella 7.5b o si
rifiuta nelle fasce con la ragione~~ con la 7.5b **li reggono tutti**, e nessun tipo è escluso dalle fasce. La home seminata non prende
fasce da sola. **Il testo scritto nella pagina resta Markdown** (design
14 §2 punto 3, §3.2): stessa sintassi in `props`, il server non impara niente, un corpo salvato si disegna come oggi, e un blocco si
riscrive in Markdown **alla prima scrittura nella pagina**, mai all'apertura, come l'`align` dei pulsanti e il `width` delle foto. Nessuna
tabella, nessuna migrazione.
**Com'è nel codice** (piano 1.60; i «Com'è andata» del design 14 e il corpo della #564). **Le fasce**: i rifiuti sono
`errors.body.regionUnknown`, `regionNotTopLevel`, `bandShape`, `bandOnlyData` e `bandNotHere`; i tipi che una fascia regge sono i
blocchi di dati della metà C# (`BlockRegistry.DataTypes`), passati a `BlockDocumentWalker.ValidateEnvelope` solo dal salvataggio di una
pagina, template di una pagina compreso, dove anche gli `allowedBlocks` di una fascia sono soli blocchi di dati; `"region": null` è
l'assenza, come `align: null`. ⚠️ **Le colonne sono sempre tre** da 1600 px: quella di una fascia che manca resta vuota, così una
pagina con una fascia sola è centrata e larga 70 rem come con due (rilievo del master sulla #572, il «tre colonne» del design 14 §5.4).
⚠️ **La pagina con fasce ha un `main` più largo**: il `main` del layout pubblico (`app/layouts/Chrome.tsx`) è largo al più 72 rem, e
cresce a 112 rem solo quando la pagina ha fasce (`has-[[data-bands]]`); una pagina senza fasce non cambia di un pixel, e sotto la soglia
la colonna di mezzo resta di 70 rem. La soglia è una container query sulla pagina (`--container-view-bands: 100rem`), quindi le fasce
compaiono con una finestra di circa 1650 px; un blocco dal vivo in una fascia nascosta chiede comunque i suoi dati, perché la fascia è
nascosta dal CSS e non tolta. Nel documento la pagina viene prima delle fasce, due `<aside>` con il loro nome. Le schede degli eventi
(`events.eventList`) e dei tour (`flightops.tourCards`) scelgono le colonne sulla colonna e non più sulla finestra (`@view-sm:`,
`@min-[64rem]:`), e sulle schermate dei moduli le due e le tre colonne arrivano 32 px di finestra più tardi (accettato dal master).
Nell'editor una sezione si sposta solo nel suo gruppo (fascia a sinistra, pagina, fascia a destra) e un blocco che non è di dati non
entra in una fascia; nel file per Claude `region` sta sulle sezioni del primo livello di una pagina, e l'impronta `rules` è cambiata.
**Scrivere nella pagina**: i modi di un campo `Written` sono tre, `line`, `prose` e **`plain`**: un testo `multiline` senza Markdown
(un `<p>`, una citazione) si scrive come **un paragrafo** — Invio esce, un incolla su più righe diventa una riga, un a capo scritto nel
pannello diventa uno spazio alla prima scrittura nella pagina — e **la pagina pubblica lo disegna come prima**, senza a capo
(**deciso da Carmine**, «Tienilo così, un paragrafo: niente a capo»,
[commento sulla #570](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/570#issuecomment-7480465285)). Restano nel pannello i
pulsanti di `hero`, l'autore della citazione (non è tradotto), un testo facoltativo vuoto, le risposte chiuse e il corpo delle schede di
`tabs`. Un link vuoto (`[](/a)`) se ne va alla prima scrittura, e l'editor non fa un link di un indirizzo che la pagina rifiuta
(`proseAddress`, §16 punto 6).

### 9.4 Documenti per dipartimento

- Ogni documento è una riga di `cms_contents` con `kind = document` (§9.3) e ha `owner_department` obbligatorio, `category` (vocabolario per dipartimento: es. Training → syllabus, guide, materiale esami; Flight Ops → guide piloti, briefing; Membership → regolamenti, policy; HQ → verbali, policy divisionali), `visibility` (public / members / staff / department), **versioni** con changelog e data (`cms_content_versions`), corpo come file (PDF, `file_media_id`) **o** come contenuto a sezioni (§9.3), tipicamente da un template del dipartimento, per i documenti che conviene leggere nel browser.
- **Un documento è di qualsiasi natura** (deciso il 13 set 2026, `decisions/2026-09-13-staccarsi-da-vipi.md`): non sa di ATC, di aeroporti o di posizioni. Il vecchio «confine netto con vIPI» — SOP, LoA, vPIV e spazi aerei solo in vIPI, le sezioni piloti delle vSOP consumate via API in `/pilots`, la regola «se ha una FIR o un aeroporto come soggetto è vIPI» — è **caduto** insieme al montaggio: l'hub non consuma vIPI e la raggiunge con un link. Dove tenere una procedura è una scelta di contenuto della divisione, non un confine del codice. Della G14 restano il ciclo di vita (**archiviato**, **sostituito** dal successore), **«in vigore dal»**, la **data di revisione** con l'avviso al dipartimento e il **piè di pagina** con la stampa; il tipo SOP/LoA, le posizioni, ICAO, FIR e AIRAC si tolgono in una fase dopo il merge della pila #59–#64 (expand/contract).
- **I documenti e le news stanno nelle pagine per raccolta** (deciso il 13 set 2026, `decisions/2026-09-13-contenuti-centralizzati.md`). La **raccolta** allarga la categoria: un vocabolario per dipartimento (dato) e, sul contenuto, un **elenco** di raccolte invece di un valore solo. Una sezione documenti di una pagina è un blocco `documentList` (o `newsList`) che nomina dipartimento e raccolta; chi crea il documento sceglie in quali raccolte sta, e così in quali pagine compare — anche **più di una**. La pagina **tira**: nessuna tabella di collocazioni, perché saperle vorrebbe dire leggere le `props` dei blocchi. L'editor del documento mostra in sola lettura «compare in». Un documento nuovo in una pagina già approvata non ripassa dall'approvazione. Una pagina può elencare la raccolta di **un altro dipartimento** (una pagina TD che mostra le guide AOD): lo decide chi scrive la pagina, non chi scrive il documento (confermato da Carmine, 13 set 2026).
- Sul sito pubblico: `/documents` e `/news` **restano indici generali** (tutti i pubblici, filtrabili), con `/documents/{dept}`, gli indirizzi dei singoli contenuti e i blocchi `documentList`/`newsList` nelle pagine. Ricerca full-text sul titolo/sommario (MariaDB FULLTEXT), non sul PDF in prima fase.

### 9.5 Calendario unico

Deciso da Carmine: **un calendario per tutto** — eventi, RFE/RFO, training ed esami, tour, ma anche attività interne di divisione (riunioni staff, meeting di divisione, scadenze).

- Tabella `cms_calendar_entries` nel nucleo (§7). I moduli **non** scrivono direttamente: le loro entità (evento, sessione di training, leg di tour) implementano `IProjectable` e l'interceptor EF del nucleo crea/aggiorna/rimuove la voce con `source_module` + `source_id` **nella stessa transazione** (§16.4). Le voci interne (`meeting`, `deadline`, `other`) le crea lo staff a mano nel proprio spazio di dipartimento. **Dal 25 set 2026** (M3, A2) `exam` è nel seme dei tipi; il seme lascia com'è un tipo che il back office ha già scritto con la stessa chiave, invece di far fallire l'avvio. **Dal 25 set 2026** (T20c, piano 1.12, nota `2026-09-25-le-rifiniture-di-m2`) un tour proietta il **rilascio** come `tour` e la **chiusura** come `deadline`, perché le due voci non si leggano uguali: un blocco che mostra solo `tour` mostra i rilasci. Un PIREP non proietta né ricerca né calendario. **Dal design di M4** (29 set 2026, piano 1.24, `09-design-m4.md` §1.2 e §8.1): **il tipo di un evento è una chiave di questo vocabolario**, e il seme riceve `rfe`, `rfo`, `mse` e ~~`onlineDay`~~ **`online-day`** nella fase E1 (estensione n.1, senza nota, come `exam`: è un seme, caso (a)); un fork rinomina i tipi senza toccare il codice. **E1 ha comunque una nota breve**, per l'altra cosa che porta: il personaggio dell'ED sul banco e2e, che oggi non ha nessuno staff degli eventi (nota `2026-09-29-i-tipi-di-evento`, `10-piano-implementazione-m4.md` E1). **Fatto con E1** (30 set 2026, #200, nota `2026-09-30-i-tipi-degli-eventi-e-l-ed-sul-banco`, piano 1.27): i quattro tipi sono nel seme, **blu come `event` e subito dopo** (`sort` 11–14), con le etichette «RFE», «RFO», «MSE», «Online Day». ⚠️ **La chiave dell'Online Day è `online-day`, non `onlineDay`** (confermata da Carmine sulla #200): la chiave di un tipo è uno slug (`CalendarKindWriteDtoValidator`, minuscole e trattini), perché finisce nell'indirizzo di un calendario filtrato, e il validatore la rilegge a ogni salvataggio; la chiave della traduzione resta `seed.calendarKinds.onlineDay`. `kindPresets` (E2), il form dell'evento (E3a) e i `conflictKinds` del training scrivono `online-day`. **Un test di unità passa ogni tipo del seme dal validatore del back office** (`CalendarKindSeedFileTests`), perché il seeder non ci passa. **Il banco e2e ha un quinto personaggio**, `?as=events` (VID 999005, `IT-EC`, senza casella di Mailpit), che riceve i permessi degli eventi dal seme dei `positionGrants` di E2: il web master del banco raggiunge ogni dipartimento, e una spec degli eventi con lui passerebbe con qualunque grant. Un evento proietta una voce sola, dalla sua visibilità alla fine, con il suo tipo; bozza, non ancora visibile, annullato o concluso: nessuna voce.
- **L'uscita programmata** (piano 1.24, 1.25; nota `2026-09-29-la-vita-di-un-evento`, design M4 §17.2 n.4): un tour esce all'ora del suo rilascio con `TourReleaseJob`, che riproietta la riga senza scriverla (§9.7, «Proiezioni transazionali»); un evento avrà **la stessa forma** — la riga pubblicata, una data da cui si vede, il job `events-release` del modulo. Sono due moduli con la stessa forma, ognuno con la sua copia: **al terzo modulo che ne ha bisogno l'uscita programmata passa nel nucleo**, con una nota sua (caso (b)), e i primi due la usano da lì. Risponde alle tre domande della nota `2026-09-09-il-documento-dice-di-se` §2, che resta com'è: esce la riga com'è, un rifiuto non può capitare all'ora X, il contrario dell'uscita è la fine dell'evento.
- `visibility` per voce: `public` (sito), `members` (dietro login), `staff` (tutto lo staff), `department` (solo il dipartimento proprietario). Una riunione dello staff Events è `department`; il meeting di divisione è `staff`; un RFE è `public`.
- **Il libero e l'occupato** (dal 21 nov 2026, #536 e #538, piano 1.57, note `2026-11-18-il-calendario-libero-e-occupato` e `2026-11-19-il-tipo-ritirato-blocca-ancora`, decise da Carmine: «[Sì, tutte e quattro](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/536#issuecomment-6980596519)» e «[Sì, finché si toglie](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/538#issuecomment-7012296208)»): **chi dice «blocca» è il tipo**, con la colonna `cms_calendar_kinds.blocks` (la migrazione additiva `AddCalendarKindBlocks`, `false` di default) e una casella nella schermata dei tipi (`/staff/admin/calendar-kinds`, `Calendar.ManageKinds`): una voce di un tipo che blocca toglie le sue ore a chi sceglie una data con il selettore, in ogni modulo, e il server le rifiuta. **Ognuno vede occupato solo ciò che può già leggere** (il filtro globale del calendario, nessuna regola nuova di visibilità), e il controllo sul server legge come chi scrive. **Una bozza non occupa** (non proietta); **una voce senza fine occupa l'ora in cui comincia**, una di tutto il giorno il giorno; un evento annullato è già fuori dal calendario. Giorni e ore in **UTC**, con l'ora della divisione accanto. **Un tipo ritirato che blocca continua a bloccare** finché non si toglie la spunta: ritirarlo ferma le voci nuove, non cambia quelle che ci sono; per questo la risposta del libero e occupato porta nome e colore di ogni tipo, ritirati compresi, che il bootstrap non porta. La lettura, il controllo e il campo sono in §16 punti 6 e 7; **l'uso** nelle date di Training ed Eventi è una fase dei moduli, di `dalberone`, che dirà anche che cosa resta dei `conflictKinds` e di `ConflictPolicy.Block` del training.
- Viste: `/calendar` pubblico (mese/settimana/agenda, filtri per `kind`), blocco `calendar` nelle pagine, dashboard `/me` (le mie voci: eventi a cui sono iscritto, sessioni, scadenze del mio dipartimento), feed **iCal** per utente con token (così finisce nel calendario personale) e per dipartimento.
- Orari sempre salvati in UTC, mostrati in UTC + fuso della divisione (standard IVAO).

### 9.6 Cosa NON entra (e cosa è opzionale)

| Cosa | Decisione |
|---|---|
| Onboarding come modulo | No: è la pagina `/start` a blocchi (Timeline + Card + CTA). Se un giorno servirà lo stato per utente (checklist "fatto/da fare" in `/me`), diventerà un piccolo modulo opzionale. |
| Test system (esami anti-AI) | **Sospeso.** Non è nel catalogo e non ha una data: rientra solo se Carmine lo ripropone, e in quel caso come app separata, estraendo allora l'auth dell'hub in una libreria condivisa (non prima: §16.9). |
| QuickOverview / Operations | Non esiste: confluito in vIPI (redirect 301 quando si spegne). |
| SES – Slot Events come modulo separato | Non replicato: gli eventi "a slot" (RFE/RFO) sono il `booking_mode` del modulo Events, non un modulo a parte. |
| ~~Virtual Airlines~~ | Ripescato (1° set, sera): registro VA dentro `flightops`, mostrato in `/pilots`. |
| ~~Testimonial~~ | Ripescato (1° set, sera): blocco `testimonial` nel set §9.3, contenuti di proprietà PR. |
| ~~Special Operations~~ | Ripescato (1° set, sera): modulo `specialops` opzionale, segnaposto (§9.2 riga 5). |
| ATC Scheduling, Forum, WebEye, Wiki, FPL | Solo link/embed: sono HQ. |
| Membership, PR, Web come moduli di codice | No: hanno il loro spazio nel back-office con i servizi comuni; un modulo opzionale nascerà solo per logica specifica (es. gestione soci, registro VA). |

Regola per il futuro: **tutto ciò che si aggiunge dopo questo catalogo è opzionale** (`modules.<nome>` in `division.json`, §4.2) — i quattro moduli di dipartimento obbligatori e il nucleo no. `specialops` è il primo modulo opzionale e fa da modello per i prossimi.

### 9.7 Contratti trasversali nucleo↔moduli (decisi il 1° set 2026, sera)

Regole che valgono per **ogni** modulo, presente e futuro — si scrivono una volta nel nucleo e si dettagliano nel documento di design di M0:

- **Maintenance**: con il modulo in manutenzione, i contenuti già pubblicati restano **visibili in sola lettura** (voci di calendario incluse); le *azioni* (prenotare, iscriversi, inviare un PIREP) rispondono 503 con pagina cortese e tradotta; i job del modulo vanno in pausa. Implementato nel nucleo, uguale per tutti.
- **Widget di dashboard** ~~ogni modulo registra i propri widget~~ **dal 13 set 2026 sono blocchi Data** (`decisions/2026-09-13-le-dashboard-a-tutto-schermo.md`): «le mie prenotazioni», «le mie richieste training», «i miei tour in corso» sono blocchi Data del modulo che rispondono per chi guarda, e `/me`, `/staff`, le dashboard dei dipartimenti e le pagine li compongono con l'editor; il registro dei widget sparisce. Stesso principio del registry dei blocchi: più il sito è flessibile, più è general purpose. I blocchi *Data* che dipendono da un modulo (`eventList`…) sono anch'essi registrati dal modulo, non cablati nel nucleo.
- **Dati di vIPI** (deciso il 14 set 2026, `decisions/2026-09-14-dati-condivisi-con-vipi.md`): due database sullo stesso server, **ogni dato ha un solo padrone** che lo scrive (l'hub: persone, permessi, contenuti, moduli; vIPI: aeroporti curati, settori, SOP, archivio delle sessioni ATC), e l'altro **legge viste `v_share_` di sola lettura**, mai scritture incrociate. **Dal 27 set 2026** il server non isola i database (ogni utente li raggiunge tutti): l'altro legge con il suo utente, da una stringa di connessione a parte, e la regola «solo viste, solo lettura» la tiene il codice con un test di architettura (nota `2026-09-27-i-dati-condivisi-senza-isolamento`). Nell'hub è un'**integrazione opzionale del nucleo** accesa da `division.json`: nessun modulo nomina vIPI, e senza vIPI il nucleo risponde con i dati IVAO o dichiara il dato non disponibile. **Dal 30 set 2026** (M4, E10b, nota `2026-09-30-le-sessioni-condivise-per-vid`) l'archivio delle sessioni (`IAtcActivitySource`) risponde a due domande: le posizioni online in un intervallo, **ognuna con il VID di chi la teneva**, e **le connessioni di un controllore** in un intervallo; senza archivio, o con un archivio che non si legge, tutte e due «non disponibile». Con `atcData: vipi` e la stringa di connessione non ancora nei segreti l'hub parte e risponde «non disponibile» (prima non partiva). **Dal 16 ott 2026** (0.8.0, nota `2026-10-16-la-prova-dei-collegamenti`, piano 1.36) la fonte di vIPI (`VipiAtcActivitySource`) ha una domanda in più, **`LatestStartAsync`**, un `MAX(start_utc)` sulla vista `v_share_atc_sessions`, che risponde un'ora e mai una riga e che **lascia passare l'errore**, perché serve a dirlo: la usa solo la prova dei collegamenti del super amministratore (§11.3 punto 5); le altre due restano «non disponibile». **Nessuno scaricamento** di un database o di una sua parte dal sito (Carmine, 16 ott 2026): dati di persone, e vIPI si legge solo dalle viste.
- **Notifiche**: servizio unico nel **nucleo** (mail ora, Discord in M6): i moduli pubblicano *intenti* di notifica, mai SMTP diretto — un cambiamento al servizio si fa in un punto solo. Preferenze per tipo di notifica in `/me/profile`.
- **La guardia di una rotta di modulo** (5 nov 2026, #438): `RouteDefinition.unscoped` chiede che il permesso sia tenuto senza ambito di riga, la stessa domanda di `HasUnscoped` e di `NavItemDescriptor(…, Unscoped: true)` (§16 punto 6, design M0 §7.3).
- **Privacy dei membri**: l'hub **non ha un profilo utente pubblico**. L'unico profilo pubblico è quello ufficiale IVAO (`https://www.ivao.aero/Member.aspx?Id={VID}`): ovunque compaia un membro (classifiche tour, staff directory, partecipanti) si mostra il minimo necessario e si linka lì. Nessuna funzione di export dei dati utente (IVAO non la prevede); per il GDPR ci si allinea alle norme e alla privacy policy IVAO, e ogni modulo documenta nel proprio design cosa conserva di personale e per quanto (così una richiesta di cancellazione ha un percorso noto). **Il nome Discord di un membro lo vede solo lui**, in `/me` (7 nov 2026, #464, decisa da Carmine): lo scollega con un pulsante, subito e senza conferme, e collegare e scollegare non lasciano una riga d'audit. **Il percorso esiste dal 25 set 2026** (T20b, piano 1.08, §16 punto 16): il superadmin cancella i dati di una persona; ciò che la riguarda va via, ciò che la divisione deve tenere (il registro disciplinare, il lavoro fatto come staff) resta sotto uno pseudonimo, e un ban in vigore resta con il VID finché non scade. **Nel calendario pubblico nessun VID ai visitatori** (25 set 2026, M3, **Dal 12 ott 2026** (M4, E16 ed E11a, piano 1.34): l'iscrizione e la disponibilità di un evento non ancora finito si cancellano con i dati della persona; di un evento finito restano sotto lo pseudonimo, l'iscrizione con le sole risposte contate (nessun testo, nessuna storia nell'audit), la disponibilità senza la nota. **Dal 13 al 16 ott 2026** (E11b, E12, E17, piano 1.35): i turni, le richieste di cessione e i posti di un evento non ancora finito si cancellano con i dati della persona; di un evento finito restano sotto lo pseudonimo senza le note e il perché; la conservazione breve svuota anche le risposte delle iscrizioni nelle loro copie d'audit (E10s); la presenza a un'attività resta nell'audit (Carmine, lettura 7 di E17). **Dal 19 ott 2026** (E15b, #301, nota `2026-10-17-la-conservazione-di-m4b`, piano 1.39) **la conservazione di M4b è nel codice** (`events-retention`, una volta al mese): le prenotazioni e i PIREP dei piloti, con le loro voci e le righe delle regole soddisfatte, se ne vanno quando l'evento è finito da più di `pilotRetentionMonths` (24), con lo stesso confine che conta il registro dei piloti; le disponibilità con l'evento finito, pubblicato o no il roster (la (A) di Carmine sull'issue #294); turni, esiti, PIREP ATC e cessioni restano per sempre. Prima si scrivono le statistiche, che restano solo numeri; le colonne segnate `[ErasedWith]` si svuotano anche nell'audit delle righe tolte, e il nucleo toglie dalla coda i segnali ancora in attesa. **Dal 4 nov 2026** (#446, piano 1.48) **l'audit non copia l'indirizzo, il Discord né il timbro di sessione di un membro** (nota `2026-11-04-i-dati-della-persona-fuori-dall-audit`, la direzione della revisione, issue #326): su `HubUser` sono `[NotAudited]`, e una colonna segnata così resta fuori dal prima e dal dopo di ogni riga (§16 punto 2); anche l'ultimo accesso, e un'entrata o un'uscita che non cambiano altro non lasciano righe. ⚠️ Le righe d'audit scritte prima del 4 novembre tengono gli indirizzi: svuotarle sarebbe una migrazione di dati, da decidere a parte. **Lo pseudonimo lascia i conteggi aggregati uguali, salvo dopo una cancellazione fallita a metà e rilanciata**, che dà alla persona un secondo pseudonimo e ai conteggi uno in più (nota `2026-11-04-il-secondo-pseudonimo`, decisa da Carmine, [risposta][d148b]; §16 punto 16). **La traduzione su richiesta** (decisa, design `14-design-fase-7.md` §4.5, #562, piano 1.59; ~~nel codice con la 7.3~~ **nel codice dal 3 dic 2026**, la 7.3a e la 7.3b, #567 e #568, e dall'8 dic «Traduci quello che manca», la 7.4, #571, piano 1.60): verso Microsoft Translator esce **solo il testo di un campo**, quando chi scrive preme il tasto, e niente altro — nessun VID, nessun nome di chi chiede, nessun identificativo della riga —; senza un clic il servizio non è chiamato, e senza la chiave non c'è (§10); con «Traduci quello che manca» escono, dopo una domanda che li conta, i testi dei campi che nella lingua sullo schermo sono vuoti, presi dall'altra lingua. Una frase accanto al tasto lo dice ~~la prima volta che compare~~ **finché chi scrive non ha tradotto una volta**, e poi resta nel `title` del tasto e nella domanda di conferma (il ricordo in `localStorage`, `hub.translation.privacySeen`; senza `localStorage` la frase resta sempre), come quella del collegamento a Discord. ⚠️ Il testo di un contenuto può contenere un nome: esce solo se chi scrive lo traduce, e non si filtra. La riga nella pagina della privacy della divisione la aggiunge chi la cura, perché è un contenuto editoriale; `docs/FORKING.md` lo dice.
nota `2026-09-25-il-training-in-pubblico`): di un training un visitatore vede postazione, rating, data e ora; VID e nomi solo chi
ha fatto il login, sulla pagina della sessione, e **dal 1 nov 2026 solo fino al giorno della sessione**, nel fuso della divisione
(nota `2026-11-01-i-nomi-di-una-sessione-fino-al-suo-giorno`, #430, issue #313, Carmine in chat al master il 19 ott 2026): dopo, la
pagina resta senza persone, e il trainee e lo staff li leggono dalle loro pagine. **Negli eventi** (design M4 §3.7, §4.5, §11, piano 1.24): il **registro di affidabilità
dei controllori** (turni, no-show confermati o giustificati) si tiene **per sempre** ed è visibile all'interessato e allo staff; il
**registro dei piloti che prenotano e non volano** è visibile all'interessato e allo staff, sui dati tenuti 24 mesi — **dal 17 ott
2026** (E13b, #283, nota `2026-10-16-i-no-show-i-registri-e-i-limiti`, piano 1.37) conta le prenotazioni verificate, non volate e
non tolte di eventi finiti negli ultimi `pilotRetentionMonths`, dalla fine dell'evento; il pilota lo legge in `/events/mine`, lo staff
in `/staff/events/pilots` **solo se tiene `EventBookings.View` senza uno scope di risorsa** (lo staff del dipartimento, i grant alle
posizioni, HQ e il super amministratore; mai un grant su un evento, la (b) di Carmine sulla #283), e lo stesso vale per il registro
dei controllori con `EventAtc.View`; una nota di «togli» non torna mai su una riga di una persona cancellata —; **chi ha volato
senza prenotare** compare solo come numero, nelle statistiche dell'evento; un visitatore vede di uno slot solo se è libero o preso,
mai chi l'ha preso. **Quanto tiene il modulo** (piano 1.25, note `2026-09-29-i-dati-dei-membri-negli-eventi` §2.3 e
`2026-09-29-gli-eventi-in-presenza`; design M4 §11): l'evento, gli slot, le rotte, le regole e le statistiche per sempre, allo staff;
le **prenotazioni e i PIREP di supporto dei piloti** per `pilotRetentionMonths` (**24**) dopo la fine, poi cancellati; le
**disponibilità ATC** fino al roster pubblicato e all'evento finito; **i turni ATC e i loro esiti** (il registro di affidabilità), i
PIREP di supporto ATC e le richieste di cessione **per sempre**; **le iscrizioni a un evento in presenza e i posti delle attività** per
`inPersonRetentionMonths` (**3**) dopo la fine, poi cancellati, e restano le somme; chi ha volato senza prenotare, mai per VID. Decide
dalle date delle righe il job mensile `events-retention` (E15b per le righe dei piloti, E17 per quelle in presenza). **La
cancellazione dei dati di una persona nasce con M4a** (E8b, non in fondo a M4b; decisa da Carmine in chat sulla #184, «sì, come
raccomandi tu»), perché M4a va in produzione da solo e le prenotazioni sono dati di una persona dal primo giorno: le righe di eventi
non conclusi si cancellano (lo slot torna libero, il turno si scopre), quelle di eventi conclusi restano con lo pseudonimo, e il
registro di affidabilità diventa di nessuno. **Chi è cancellato prima del controllo dopo l'evento** (dal 1 nov 2026, nota
`2026-11-01-chi-e-cancellato-prima-del-controllo`, #436, issue #322, la (B) di Carmine; design M4 §5.1): la sua riga non si chiede alla
rete né all'archivio, resta non controllata e non tiene aperto l'evento; finché c'è un turno non controllato di un controllore
cancellato nessun turno dell'evento riceve «chi ha coperto», e «volati senza prenotare» resta com'è.
- **Ricerca globale**: indice centrale `search_index` nel **nucleo** (titolo, testo, tipo, url, dipartimento, visibilità), alimentato dai moduli via `IProjectable` con `source_module`+`source_id` — lo stesso pattern del calendario (§16.4). Matching, ranking e UI (⌘K e ricerca pubblica) vivono solo nel nucleo: un fix alla ricerca **non tocca i moduli**; un modulo si limita a dire "indicizza questo".
- **Proiezioni transazionali**: tutto ciò che i moduli proiettano nel nucleo (calendario, indice di ricerca, segnalazioni award) passa da un'unica interfaccia `IProjectable` — l'entità restituisce uno snapshot (titolo per lingua, url, dipartimento, visibilità, intervallo di tempo opzionale, testo per la ricerca, eventuale segnalazione award) e l'interceptor EF del nucleo fa l'upsert con chiave `source_module`+`source_id` **nella stessa transazione** del salvataggio. Niente bus di eventi, niente job di riconciliazione: non c'è nulla che possa restare a metà (§16.4). Gli eventi asincroni restano solo per le notifiche. **Dal 16 set 2026** (piano 0.79) lo snapshot porta anche **più voci di calendario**, gli **usi dei file con scadenza** e l'**apertura di un filo di contatti** (una volta sola, come la segnalazione award). ⚠️ **E la promessa vale davvero per i moduli solo da T4**: fino ad allora l'interceptor proiettava solo nel contesto del nucleo, e una riga di modulo saltava la proiezione in silenzio; T4 mappa le tabelle delle proiezioni nei contesti dei moduli, escluse dalle loro migrazioni, così la scrittura resta nella stessa transazione. **Fatto in T4a** (piano 0.81): e un contesto che non le mappa ora è un errore, non un salto. **Dal 16 set 2026** (T6a, piano 0.84) `Project()` riceve nel `ProjectionContext` anche l'**orologio** dell'host, perché un tour
è dello staff fino al rilascio e di tutti dopo; e una riga così si riproietta **senza essere scritta** (`ProjectionRefresh`), dal job
del rilascio dei tour — l'unica eccezione, dichiarata, a «niente job di riconciliazione».
- **Lo storico dal registro di audit** (30 set 2026, M3, A13b, nota `2026-09-30-lo-storico-di-un-training`, piano 1.27): un modulo
  che vuole mostrare le modifiche di una sua riga le **legge da `hub_audit_log`** (l'interceptor le scrive già per ogni entità
  `[Audited]`, nella stessa transazione), non le scrive una seconda volta in una tabella sua. Il training è **il primo modulo che
  dipende dalla forma delle righe d'audit del nucleo** (chi, quando, i campi cambiati prima e dopo con i nomi C#, gli enum per nome,
  gli istanti in ISO UTC), e per questo: la lettura sta **in un posto solo** (`Staff/TrainingHistory.cs`), la pagina riceve righe già
  dette; **un test d'integrazione cade se la forma cambia** (`TrainingStaffTests.History.cs`, che passa per l'interceptor vero); e
  **quando un secondo modulo vorrà uno storico, la lettura passa nel nucleo** (un lettore dello storico per ogni modulo, la (c) della nota, una
  fase del nucleo con la sua nota), partendo da `TrainingHistory`, invece di essere copiata. Una persona cancellata la gestisce già
  `AuditRedaction`.
- **Prodotti esterni con un contratto** (deciso il 15 set 2026, piano 0.79): **l'agente del validatore** (un'app sul PC dello staff, fuori dal repository) legge e scrive attraverso un contratto versionato nell'intestazione `Hub-Agent-Contract`, con un token personale (scritto in T19b, 24 set 2026: `/api/flightops/agent`, `docs/agent-contract.md`; un controllo ha un solo esecutore, il server o l'agente, e gli esiti dell'agente dicono sulla riga chi li ha mandati invece di andare nell'audit); **le fonti esterne** del nucleo (NOAA e VATSIM per il meteo, VATSpy per i confini dei FIR dal 16 set 2026) le nomina solo il nucleo, come IVAO (§4.2): un modulo non le nomina, e un test di architettura lo verifica. Una fonte esterna **si sceglie misurando i suoi dati**, non leggendo la sua documentazione: OpenAIP dichiarava i FIR e ne aveva 108 nel mondo. **Dal 7 ott 2026** (piano 1.31): la versione di un contratto è **`ContractVersion` del nucleo** (M4, E10g), e **il secondo prodotto** è il **Gate Manager**, che legge l'esportazione delle prenotazioni di un evento con un token personale dell'audience `events.bookings` e la versione nell'intestazione `Hub-Bookings-Contract` (M4, E5, `docs/events-bookings-export.md`); dentro una versione l'hub solo aggiunge. L'agente dei tour tiene la sua copia del controllo finché una sessione di Carmine non lo porta sul nucleo.
- **Le scritture dei membri hanno un limite del nucleo** (dal 19 ott 2026, nota `2026-10-19-il-limite-dei-verbi-dei-membri`, #315, piano 1.41): ogni gruppo di indirizzi con cui un membro scrive le sue cose porta `RequireRateLimiting(HubRateLimits.MemberWrites)`, una riga, e il nucleo conta per VID e risponde 429 in `ProblemDetails`; un modulo non scrive un contatore suo (§16 punto 17). **Dalla 0.10.5** (#340, piano 1.42) la riga la porta **ogni verbo di scrittura che un membro raggiunge**, non solo i gruppi `/mine`, e il test li trova tutti.
- **Il pubblico legge la versione pubblicata** (dal 21 ott 2026, nota `2026-10-21-il-pubblico-legge-la-versione`, #339, piano 1.42): una riga con una versione sua dichiara `IPublishedAsVersion`, e per lei «pubblicata» è «ha una versione pubblicata», nel filtro globale e nella regola della proiezione; `Status` dice dove sta la bozza. Ricerca, elenchi e frame leggono la versione, mai la riga che si modifica.
- **Due scritture della stessa chiave** (dal 14 nov 2026, #494, piano 1.54; **dal 15 nov 2026** #512, #514, #516, #517, issue #499,
  piano 1.55, nota `2026-11-14-un-altra-scrittura-ha-preso-la-chiave`): una scrittura che perde contro un'altra delle stesse righe è un
  **409**, non un 500, e la domanda la fa sempre **`WriteConflicts`** del nucleo (§16 punto 18), mai una copia del modulo. **La chiave
  duplicata e il deadlock sono la stessa notizia per il 409** e per chi deve solo riprovare (`AnotherWriteWon`), **non per la persona**
  a cui si dice «preso» — un posto, un account, una rivendicazione —: quella la dà solo la chiave duplicata (`DuplicateKey`), perché un
  deadlock può incontrare qualunque altra scrittura delle stesse righe. **Dal 15 nov 2026** (#527, issue #519, piano 1.56, nota
  `2026-11-15-il-deadlock-da-solo-nel-nucleo`) **dove una chiave duplicata non è attesa** — nessun indice unico può rifiutare la
  scrittura, oppure la chiave ha già avuto la sua risposta più dentro — **si chiede il deadlock da solo** (`Deadlock`): lì l'unico modo
  in cui un'altra scrittura vince è che le due si blocchino sulle stesse righe, e una chiave duplicata che arriva fin lì esce come il
  guasto che è, non come «riprova» o come 409.

**Contratto `IModule`** (confermato il 1° set 2026 dopo la verifica sui casi reali qui sotto; firma esatta nel design di M0): un modulo dichiara identità e dipartimento; rotte `/api/<modulo>` e voci di navigazione (pubblica e staff); le proprie migrazioni; il proprio catalogo permessi (`Events.Manage`…); widget di dashboard e blocchi pagina che fornisce; i propri job Quartz; le entità `IProjectable` (calendario, indice di ricerca, segnalazioni award) e gli intenti di notifica che pubblica; **dal 16 set 2026** anche le **preferenze** dei suoi membri (`Preferences`, T4b, piano 0.82) e le sue **impostazioni** (`Settings`, tenute dal nucleo in `hub_division_settings` e servite a `/api/modules/{key}/settings`, T5, piano 0.83); **dal 22 nov 2026** (la 4.1 della fase 4, #546, nota `2026-11-19-le-schermate-del-sito-dichiarate-una-volta`, design `13-design-struttura-del-sito.md` §3.1, piano 1.57) le sue **schermate del sito** (`SiteScreens`, vuota di default come `ReservedSegments`): le pagine pubbliche del modulo che il sito mostra fra le sue, dichiarate **una volta** con indirizzo, chiave del titolo e visibilità (`SiteScreen(Path, TitleKey, Visibility)`), ognuna sotto un segmento che il modulo riserva; `ModuleRegistry.SiteScreens` compone quelle dei moduli **abilitati**, e quelle di un modulo spento non ci sono (§16 punto 6). Regole dure: un modulo non referenzia **mai** un altro modulo (solo `Core`); il nucleo non referenzia i moduli (riceve solo contributi registrati); la comunicazione tra moduli passa dal nucleo.

**Collaborazioni tra moduli — i casi reali, e come rientrano nel contratto**:

| Caso | Soluzione |
|---|---|
| Events↔Training: training ed esami a calendario | Calendario unico: le sessioni di Training sono `IProjectable`, il nucleo crea le voci. Nessun contatto diretto. |
| ATC↔Events: quali settori/posizioni servono all'evento | Dato di riferimento: `ref_` (aeroporti, FIR) nel nucleo. ~~+ API pubblica di vIPI per le posizioni note dalle SOP~~: dal 13 set 2026 l'hub non consuma vIPI; ~~il design di Events deciderà se le posizioni si scrivono sull'evento~~. **Deciso nel design di M4** (29 set 2026, piano 1.24): **le postazioni si scrivono sull'evento**, scelte da `ref_ivao_atc_positions`, e le decidono AOD e staff dei FIR (lo staff di un FIR, con `own`, solo le postazioni del suo FIR); l'esperienza di un controllore per il roster viene da `IAtcActivitySource`, facoltativa. **Dal 30 set 2026** (E10b) da lì viene anche **la presenza nei turni** (con chi ha coperto la postazione); senza la sorgente, la presenza la legge il modulo dal tracker senza VID (E10a, §10). **Dal 1° ott 2026** (E10c, nota `2026-09-30-il-rating-preferito-e-il-minimo-di-una-postazione`): il minimo di una postazione è il suo **FRA su IVAO** e lo dice `IAtcPositionDirectory`, non il vocabolario; sotto l'FRA la correzione del roster e la cessione **avvisano**, con l'istruzione di toglierlo su IVAO per quel controllore, e non rifiutano (design M4 §1.13, §4.4, che non si toccano: vale la nota). | **Dal 12 ott 2026** (E11a, piano 1.34): una postazione di un evento è una postazione della divisione, con il FIR della directory scritto dal server, e il team di un FIR la scrive solo sul suo; la disponibilità si dà dalla pagina dell'evento fino a inizio − `applicationsCloseDays`, con il rating minimo, si cambia e si ritira fino alla chiusura, e lo staff la legge per postazione. **Dal 13 ott 2026** (E11b, E12, piano 1.35): il turno copia il FIR dalla sua postazione; lo staff corregge dalla proposta alla fine dell'evento, mai un turno suo, sotto il blocco della riga dell'evento; un controllore su due postazioni dello stesso evento alle stesse ore è un rifiuto (in altri eventi un avviso); dall'inizio un turno non si toglie e se ne taglia solo la fine, ad adesso o dopo; proposto il roster, le disponibilità restano chiuse anche se l'evento si sposta. Il roster si pubblica una volta e resta pubblicato; ogni correzione dopo avvisa chi sapeva del turno; la cessione la chiede il controllore e la decide lo staff fino all'inizio, mai la propria.
| FlightOps↔Events: award "ATC/pilot event support", award legati a eventi | **Award nel nucleo** (§9.1). Non esistono meccanismi automatici di assegnazione: i moduli *segnalano* (FlightOps: "VID X ha completato il tour Y"; Events: ~~eventi e partecipanti nel periodo, via calendario unico~~ **dal design di M4** (29 set 2026, piano 1.24) **un PIREP di supporto validato**, secondo le **regole di award dell'evento** — rotta, distanza di una tratta, numero di tratte o di voli —, non il calendario) e chi ha `Awards.Assign` (in IT: MD e HQ; configurabile per divisione) verifica e assegna a mano, con audit. |
| SpecialOps↔ATC: documenti degli aeroporti/avvicinamenti militari | **Riaperto il 13 set 2026**: senza vIPI dietro, i documenti SO sono documenti dell'hub come gli altri, e una pagina piloti li mostra elencando la raccolta SO (§9.4). Il design di `specialops` dirà se basta. Testo di prima — **Fonte unica in vIPI, viste per pubblico** (§9.4): il SOD scrive solo nelle vSOP, che già marcano ogni sezione per ATC/piloti/tutti; vIPI espone le sezioni piloti via API e l'hub le renderizza in `/pilots` e nella pagina SO (deep link finché l'API non esiste). Nessun meccanismo di co-proprietà documenti nell'hub. |
| Discord bot (M6) | Parla solo col servizio notifiche/API del nucleo, mai coi moduli. |
| Membership: vista d'insieme del membro nel back-office | Composizione dei widget registrati dai moduli, come `/me`. |
| Training↔ATC: posizioni per gli esami | `ref_` nel nucleo, come per Events. |

---

## 10. Integrazioni con le API IVAO

| Uso | Endpoint (v2) | Auth | Frequenza/cache |
|---|---|---|---|
| Profilo al login | `/users/me` | token utente | ad ogni login; dal 25 set 2026 anche le ore di connessione (`hours`: righe `{ type, hours }` in secondi; l'hub legge `atc` e `pilot`, M3 A1) |
| Chi è online (ATC/piloti in area) | `/tracker/now/atc/summary`, `/tracker/now/pilots/summary` (o Whazzup v2 JSON) | client_credentials `tracker` | job ogni 30–60 s, cache |
| Prenotazioni ATC dell'evento | ~~`/atc/bookings` (verificare path)~~ `/v2/atc/bookings/daily?date=&position=` (e `/v2/atc/bookings`), dietro un'interfaccia del nucleo, in sola lettura (design M4 §9.1, estensione n.6, piano 1.24). **Dal 30 set 2026** (M4, E15a, nota `2026-09-30-le-prenotazioni-atc-della-rete`) la domanda è **`IAtcBookingSource`** (una finestra, **al più sette giorni**, `null` = non disponibile): il giorno elenca ogni prenotazione che lo tocca, `position` è il principio del nominativo, il VID e non il nome | client_credentials, **senza scope** (misurato il 30 set 2026) | ~~job ogni 5 min~~ **alla richiesta**, accanto al roster, facoltative, **senza cache** (confermato da Carmine sulla #207): la regola dei dati «adesso». Scriverle per il controllore è fuori da M4 (§15 punto 12) |
| **Eventi (M4b)**: chi ha volato e controllato nella finestra | `/v2/tracker/sessions` **anche senza VID**, per aeroporto e finestra, a pagine (`perPage` ≤ 100; estensione n.2). **Dal 30 set 2026** (M4, E10a, nota `2026-09-30-il-tracker-senza-vid`): `IvaoSessionQuery` con il VID facoltativo, `ConnectionType` e il `Limit` di chi chiama, **al più 1000** (il tetto lo tiene il nucleo); la pagina con l'ultima riga di una domanda per aeroporto costa a IVAO ~10,5 s e le domande lente in parallelo ricevono 504 dal gateway (15 s): **una alla volta**. Le fixture stanno su un giorno inventato (1° gennaio 2001), senza rating, server e software. **Dal 16 ott 2026** (E10t, nota `2026-10-16-le-sessioni-della-rete-nel-nucleo`) il modulo la chiede con **`INetworkSessionSource`**, la stessa domanda sotto un nome neutro, con le stesse regole e lo stesso tetto | client_credentials (misurato il 30 set 2026) | a lotti, dal job `events-after`; **dal 16 ott 2026** (E13a, nota `2026-10-16-le-verifiche-dopo-l-evento`, piano 1.36) un giro ha un **conto di 60 unità** — una domanda per VID (tracker o archivio) vale 1, una per scalo 11 —, prima le prenotazioni, poi i turni, poi chi ha volato senza prenotare **a pezzi, per scalo**, e non spende mai più di 60; una sorgente che non risponde lascia le righe da verificare e il giro dopo riprova; **trenta giorni dopo la fine** il job chiude l'evento con le righe ancora da verificare, mai segnate. Le costanti sono del codice, da rimisurare con i limiti veri |
| Aeroporti della divisione (con piste) | `/airports/all?countryId={countryId}&includeRunways=true` | client_credentials | giornaliero, snapshot in `ivao_airports` |
| Posizioni ATC | `/v2/ATCPositions/all` e `/v2/subcenters/all`, sempre con `mapType=regionMapPolygon` (senza, i settori superano i 15 secondi del gateway di IVAO; misurato il 25 set 2026). **Dal 16 nov 2026** (la 3.14, #523, piano 1.56, nota `2026-11-15-le-frequenze-dalle-postazioni`) la riga tiene anche **la frequenza**, `ref_ivao_atc_positions.frequency` (`varchar(8)`, nullable, migrazione additiva `AddAtcPositionFrequency` di `HubDbContext`), scritta con tre decimali come la legge un controllore (`118.700`, la forma di `IvaoWhazzup`); zero, negativa, non numerica o più larga di otto caratteri è nessuna frequenza (`IvaoAtcPositionReader`), e la riga resta una postazione. La riempie `RefDataSyncJob`: finché il sincronismo della notte non è passato è vuota, senza un `UPDATE` scritto a mano nella migrazione. `AtcPositionDto.Frequency` sta in fondo ed è facoltativa (`= null`); la lettura del database la dà sempre. Le postazioni della divisione con la frequenza le legge l'editor da `GET /api/atc/positions?q=` (§16 punto 6) | client_credentials | giornaliero, con il resto dei dati di riferimento (M3, A2) |
| FRA delle postazioni della divisione (M4, E10c) | `/v2/fras?countryId=…&members=false&expand=true`, cento per pagina; mai le righe per membro | client_credentials | ogni notte con il resto dei dati di riferimento, snapshot `ref_ivao_fras` (§7); senza risposta la tabella resta, con una risposta vuota si svuota |
| FIR/centri della divisione | `/centers?countryId={countryId}` (es. `?page=1&region=Europe&countryId=IT`) | client_credentials | giornaliero, snapshot in `ivao_centers` |
| Sessione live utente | `/users/me/sessions/now` | token utente, scope `tracker` | on demand |
| **Tour (M2)**: aeroporti del mondo, piste | `/airports/all`, `/airports/{icao}/runways` | client_credentials | giornaliero; piste per gli aeroporti delle leg e dei PIREP |
| **Tour (M2)**: tipi di aereo | `/aircrafts/all`, `/aircrafts/{icaoCode}`, `/aircrafts/{aircraftId}/variants`, `/aircrafts/manufacturers`, `/aircrafts/equipments`, `/aircrafts/transponderTypes` | client_credentials (da misurare in T1) | giornaliero |
| **Tour (M2)**: il volo del PIREP | `/tracker/sessions`, `/tracker/sessions/{id}/flightPlans`, `/tracker/sessions/{id}/tracks` | da misurare in T2 | all'invio del PIREP; **dal 30 set 2026** (E10a) a pagine da 100, non più 50, e un IVAO che non risponde è «tracker non disponibile», non un errore |
| **Tour (M2)**: METAR di ripiego | `/airports/{icao}/metar` (**minuscolo**) | client_credentials | ogni 30 min, solo se NOAA non risponde |

Tutto passa da `IvaoApiClient` (riuso/aggiornamento di `Ivao.It.IvaoApiSdk`), con log delle chiamate e circuit breaker: se `api.ivao.aero` è giù, l'hub degrada (widget "dati non disponibili"), non cade. **Dal 30 set 2026** (M4, E10a, confermato da Carmine sulla #210): un tentativo aspetta **20 secondi**, più del gateway di IVAO, e l'interruttore campiona su **40**; il totale resta 30. **Dal 16 ott 2026** (M4, E10t, nota `2026-10-16-le-sessioni-della-rete-nel-nucleo`, piano 1.36): un modulo che non può nominare la rete legge le sue sessioni con **`INetworkSessionSource`** e le sue prenotazioni ATC con **`IAtcBookingSource`**, interfacce del nucleo in `Core/Ivao/` sopra l'unico client, mai `IIvaoApiClient` da solo (`CLAUDE.md` §2). **Dalla 0.10.5** (nota `2026-10-21-il-client-ivao-non-lancia`, #344, piano 1.42) **il client non lancia mai**: ogni chiamata passa da un punto solo, e un errore di rete, un tempo scaduto, un circuito aperto o una risposta che non è JSON sono «nessuna risposta» (`null`), con la sola cancellazione di chi chiama che passa; una sincronizzazione di riferimento che perde una parte la lascia com'era («partial»); i client del meteo e dei confini dei FIR leggono le eccezioni di Polly come «non raggiungibile» (`OutboundFailure`); ~~nessun client ha un tempo suo, vale il totale del gestore standard, 30 secondi~~ **dal 29 dic 2026** (#599, nota `2026-12-29-il-limite-di-una-chiamata-esterna`, piano 1.69) il totale di 30 secondi vale fino alle intestazioni, e **la chiamata intera, corpo compreso, ne ha 60**, per ogni client del nucleo (§16 punto 19). **Dalla 0.17.0** (#422, nota `2026-10-31-il-registro-dei-job-e-i-circuiti-di-ivao`, decisa da Carmine in chat al master il 31 ott 2026) **l'interruttore è uno per famiglia di chiamate** — accesso (`/v2/users/`), rete (whazzup), tracker, prenotazioni, dati di riferimento —, con le stesse opzioni: un tracker che non risponde non apre più il circuito dell'accesso. Nella stessa PR la sincronizzazione di riferimento tiene **solo i centri del paese della divisione** e paga una riga cattiva con quella riga sola (una chiave ripetuta si scrive una volta, un testo che non entra nella colonna resta fuori con un avviso), e una risposta a pagine che porta solo la prima conta come nessuna risposta. **Decisa, nel codice con la fase 3** (`12-design-editor-fase-3.md`): la frequenza delle postazioni ATC in `ref_ivao_atc_positions`.

---

**La traduzione su richiesta** (decisa il 22 ott 2026, nota `2026-10-22-il-piano-dopo-la-prova-dello-staff` §7, piano 1.44):
un'integrazione esterna che non è di IVAO — **Microsoft Translator** (Azure AI Translator), chiamato solo quando chi scrive lo
chiede, con la chiave nei segreti; senza la chiave il tasto non c'è. Il testo esce dal server verso quel servizio: una riga nella
privacy. ~~La forma nel codice è della sua nota, fase 7.~~ **La forma è decisa** nel design della fase 7 (`14-design-fase-7.md`
§4, #562, approvato da Carmine il 28 nov 2026, piano 1.59; ~~nel codice con la 7.3 e la 7.4~~ **nel codice dal 3 dic 2026** con la
7.3a e la 7.3b, #567 e #568, e dall'8 dic con la 7.4, #571, piano 1.60): Azure AI Translator, **l'API v3**
(`/translate`), **chiamato solo dal server** — il browser chiama `POST /api/translate` dell'hub, la CSP resta `connect-src 'self'` e la
chiave non lascia il server —, in una cartella del nucleo come il meteo, `Core/Translation/` (`ITranslator`, `AzureTranslator`,
`TranslatorOptions`), che non nomina IVAO né l'Italia: le lingue sono quelle di `division.json → locales`. **La chiave** sta in
`secrets/*.json` (`Translator:Key`, `Translator:Region`) o nelle variabili `Translator__Key` e `Translator__Region`, mai in
`config/division.json`; `docs/DEPLOYING.md` la mette nella tabella dei segreti e `docs/FORKING.md` dice che è **facoltativa**: senza la
chiave ~~il servizio non si registra~~ il servizio non si usa, `/api/me` dice `translation: false`, il tasto non c'è e l'endpoint
risponde 404, e l'hub parte lo stesso. **Il client non ritenta** (§16 punto 6): ogni chiamata è una POST, e una traduzione ripetuta
consuma la quota due volte; restano il tempo massimo e l'interruttore. Un guasto o la quota finita sono un 503
(`errors.translation.unavailable`); nessun contatore dei caratteri nell'hub, la quota la tiene Microsoft (il piano gratuito F0, da
ricontrollare quando si apre l'account).
**Com'è nel codice** (piano 1.60, i «Com'è andata» della 7.3a, della 7.3b e della 7.4 nel design 14 §4.7). ⚠️ **Il servizio si
registra sempre, e la domanda è se c'è la chiave**: l'hub decide quando costruisce gli oggetti e non quando li registra (un host di
prova e un'installazione aggiungono le fonti della configurazione dopo, come per `AddIvaoIntegration`), quindi `AddTranslation`
registra client ed endpoint sempre, e `TranslatorOptions.IsConfigured` — la chiave, la regione e un indirizzo `https` — si chiede a ogni
richiesta, da `/api/me`, dall'endpoint e da `AzureTranslator`, con `IOptionsMonitor`: una chiave scritta in un file di `secrets/` che
c'era all'avvio vale **senza riavvio**, un file nuovo alla partenza dopo (dalla revisione del master sulla
[#567](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/567#issuecomment-7379931197)). Una sezione a metà conta come nessuna: l'hub
parte e non offre il tasto, non rifiuta di partire come per Discord; la regione si scrive anche per una risorsa `global`. **Un 429 di
Microsoft è un 503** come ogni altro guasto, e anche una risposta malformata: il 429 dell'hub è solo quello di
`HubRateLimits.MemberWrites`. **Le lingue** vanno al servizio come le scrive `division.json → locales`: una divisione deve usare codici
che Translator conosce (`pt`, `zh-Hans`; `pt-BR` darebbe sempre «non disponibile»), e `docs/FORKING.md` lo dice. ⚠️ **Non
verificato**: nessuna prova chiama Azure, e che Translator tenga gli attributi `data-*` del viaggio per HTML resta da vedere con una
chiave.

## 11. Ambiente di sviluppo, CI e deploy

### 11.1 Locale

- `docker-compose up`: MariaDB 11.4 (stessa minor della produzione) + Mailpit (SMTP finto con UI).
- `dotnet run` su `IvaoHub.Web` (`https://localhost:5001`) + `pnpm dev` su `web/` con proxy.
- OAuth in locale con le **credenziali di test di Carmine** in `config/ivao-oauth.json` (gitignored), con login/redirect URL su `localhost` come autorizzati per quelle credenziali. Se qualche endpoint API non è raggiungibile con le credenziali di test, mock dell'`IvaoApiClient` con fixture JSON.
- `dotnet ef migrations add` per modulo; seed di sviluppo con divisione IT + utenti finti con vari ruoli.

### 11.2 CI (GitHub Actions)

`build-test.yml`: restore → build .NET → test unit → test integrazione con Testcontainers MariaDB → `pnpm install/lint/typecheck/build` → genera client OpenAPI e verifica che sia allineato → artefatto `publish/` (`dotnet publish -c Release` con `wwwroot` popolato).
**Dal 25 dic 2026** (#587, nota `2026-12-25-la-ci-in-parallelo`, decisa da Carmine, «Vai»; piano 1.66) `build-test.yml` è in quattro lavori, e dura 22 minuti invece di circa un'ora:
- **`scope`** dice se la modifica ha bisogno di un browser (`.github/scripts/browser-scope.sh`, che nel dubbio dice di sì). **Una PR che tocca solo `docs/internal/` non ne ha bisogno**: niente smoke e niente giro. I documenti pubblici sì. Il push su `main` e il tag eseguono sempre tutto.
- **`checks`** è la riga qui sopra, più lo smoke in un browser.
- **`round`** è il giro sull'API vera (`pnpm e2e:full`) in due parti che corrono insieme, ognuna con il suo database e la sua casella: `events-m4b-round` da solo, che aspetta davvero un quarto d'ora, e tutti gli altri. Dentro una parte i test restano uno alla volta. ⚠️ Un test del giro non conta su quello che ne ha lasciato un altro.
- **`build-test`** riassume gli altri tre, ed è il controllo che il ruleset di `main` chiede. ⚠️ Gira sempre (`always()`): GitHub legge un controllo obbligatorio saltato come passato.

`release.yml` (su tag): crea la release GitHub con lo zip pronto per Plesk + note. Le divisioni che forkano ereditano la pipeline. **Dal 27 set 2026** il tag dev'essere `v` seguito dalla `<Version>` di `Directory.Build.props`, o la release si ferma prima della suite (nota `2026-09-27-la-versione-del-sito`). **Dal 9 nov 2026** ogni job gira su un'immagine fissata, `ubuntu-24.04`, e non su `ubuntu-latest` (#478, nota `2026-11-09-l-immagine-della-ci`, decisa da Carmine, «Fissa ubuntu-24.04»): sulla 26.04 gli host dei test d'integrazione esauriscono i 128 `inotify` per utente, un `FileSystemWatcher` per ogni file di configurazione letto con `reloadOnChange`. Passare a un'immagine nuova è una decisione a parte, con la sua PR e la batteria intera.

### 11.3 Deploy su Plesk — il modello di vIPI, riusato

La procedura ricalca quella già rodata per `atc.it.ivao.aero` (`deploy/atc-ivao/LEGGIMI-*.md`), perché il server e le persone sono gli stessi.

1. **Pacchetto**: `dotnet publish -c Release -r linux-x64 --self-contained` con `wwwroot` già popolato dalla SPA; asset minificati e precompressi `.br/.gz`; timbro di versione (`AssemblyMetadata` + commit) esposto su `/api/version`. Zip + ~~foglio `LEGGIMI-PACCHETTO-x.y.z.md` con l'elenco dei file e i controlli post-deploy~~ foglio della consegna (sotto, «Dal 28 set 2026»). **Dal 15 ott 2026** (E10q, nota `2026-10-15-il-pkcs-corretto`, 0.6.8, piano 1.34): un pacchetto transitivo con un avviso di sicurezza si corregge con una `PackageVersion` in `Directory.Packages.props` e un riferimento diretto nel progetto che lo porta, **mai zittendo l'audit** (niente `NoWarn` su NU1902/NU1903); il runtime incluso nel pacchetto segue l'ultimo SDK 10.0 che `setup-dotnet` installa da `global.json`.
   **Dal 27 set 2026** (note `2026-09-27-la-versione-del-sito` e `2026-09-27-la-consegna-del-pacchetto`):
   - **La versione** sta in `Directory.Build.props`, con la regola di vIPI: PATCH solo correzioni; MINOR funzionalità nuove e/o
     migrazioni additive; MAJOR se il pacchetto non si consegna con il solo FTP. Il timbro è la versione **con** il commit:
     intero su `/api/version` e in `diagnostics/startup.txt`, corto nel piè di pagina di ogni layout («0.2.0 · 51f946b»),
     arrivato dal bootstrap. **La metà «contract» di un expand/contract è MINOR** (Carmine, 27 set 2026, nota
     `2026-09-27-il-contract-e-minor`): il solo FTP basta. Il foglio della consegna lo dice in rosso e chiede una copia
     fresca del database prima del caricamento.
   - **Il pacchetto completo è lo zip del rilascio GitHub del tag** `v<versione>`, costruito da `release.yml` su un checkout
     pulito, mai un publish locale.
   - **Il master prepara la consegna** con `tools/prepare-delivery.ps1` (Fetch → Diff → Manifest → Zip, runbook
     `docs/DELIVERING.md`) in `artifacts/publish/`, solo la consegna corrente; la precedente va in
     `artifacts/publish_old/<versione>/` con i suoi fogli.
   - **Lo zip di consegna** si costruisce da `MANIFEST.txt` (impronte), mai dalla cartella, con la rete dei segreti. Il
     timbro deve essere `<versione>+<commit del tag>`, o non si consegna.
   - I fogli per chi carica stanno in `docs/internal/deploy/`, e `config/division.json` si consegna accanto allo zip, preso
     dallo stesso tag.
   - Prima consegna: `0.2.0`, su `test.it.ivao.aero`.
   - **Dopo una consegna le schede aperte si ricaricano da sole** (dal 30 set 2026, 0.5.1, nota
     `2026-09-30-la-pagina-dopo-una-consegna`, piano 1.27): alla prima navigazione che vede il server nuovo (un altro timbro nel
     bootstrap, §16 punto 7), una volta per release; un pezzo del bundle che la consegna ha tolto dal server ricarica la pagina una
     volta. Non serve chiedere a nessuno di ricaricare. Il controllo sta nel bundle della pagina: **la prima consegna che lo porta** non vale
     ancora per una scheda aperta con la 0.5.0, che si ricarica a mano come prima.
   - **Dopo una consegna le parole nuove arrivano senza ricarica forzata** (dal 17 ott 2026, 0.8.1, #286, nota
     `2026-10-17-i-file-delle-lingue-seguono-la-release`, piano 1.37): sulla prova, dopo la 0.8.0, la pagina nuova mostrava le
     chiavi nude, perché `/locales/` lo consegna il server web da sé, senza `Cache-Control`, e il browser teneva il file vecchio
     nella sua cache euristica. Ora la SPA chiede ogni file delle lingue con l'impronta del loro contenuto nell'indirizzo (§16
     punto 8): **nessuna regola di cache** da mettere nel server web o in Cloudflare per `/locales/`.

   **Dal 28 set 2026** (nota `2026-09-28-l-avvio-a-freddo`, deciso; **nel codice dalla 0.2.4**, nota
   `2026-09-28-un-avvio-piu-veloce`): il pacchetto si pubblica **ReadyToRun**, condizionato al RID (`dotnet build`, i test e il
   banco e2e, che pubblica senza `-r`, restano come prima), e con **TieredPGO spento** (in `runtimeconfig.json`). Misurato: 139 →
   171 MB su disco, zip 59 → 73 MB; la prima consegna ReadyToRun ha cambiato **62 file su 600** (le 53 DLL, 26 → 58 MB da
   caricare), e la build è deterministica, quindi da lì le consegne a pochi file restano piccole come prima. In locale, a una CPU,
   `/api/me` risposto da 4,00 a 2,40 s; sul server, §2.5 riga di Passenger.

   **Dal 22 dic 2026** (nota `2026-12-22-i-delegati-degli-endpoint-alla-prima-chiamata`, #583, piano 1.64; sulla prova dal 25 dic 2026 con la 0.28.3, piano 1.65): **il
   delegato di un endpoint si compila alla sua prima chiamata** (`DeferredEndpoints`, nel nucleo), non con la tabella delle rotte dentro
   la prima richiesta. Sul banco, il pacchetto pubblicato e una CPU: prima risposta 1,63 → 1,18 s, fine della tredicesima richiesta 2,22 →
   1,78 s, home anonima in parallelo 0,88 → 0,41 s. Il pacchetto non cambia di peso. **Misurati e scartati**: i resolver non compilati
   (`DisableDynamicEngine`, ~0,1 s, non documentato), il ReadyToRun composito (~0,2 s da solo, ma un file da 135 MB da ricaricare a ogni
   consegna) e il Request Delegate Generator (~0,2 s da solo, +4 MB, e gli endpoint di `MapCrud` restano fuori).

   **Il foglio della consegna** (piano 1.22): un foglio con la versione (`LEGGIMI-PACCHETTO-x.y.z.md`) si scrive **solo quando
   una consegna ha istruzioni sue**, per esempio una migrazione che toglie qualcosa; altrimenti va il foglio generale
   `docs/internal/deploy/LEGGIMI-INSTALLAZIONE-DI-PROVA.md`, riscritto dalla #169 com'è il server (`webapp/`, `itivao_test`,
   carica Carmine). La 0.2.1 e la 0.2.2 sono andate così.
2. **Cartella dell'app** nella sottoscrizione `it.ivao.aero`, avviata da **Passenger** (`dotnet IvaoHub.Web.dll`), `ASPNETCORE_ENVIRONMENT=Production`. Struttura: `wwwroot/`, `config/division.json`, `config/ivao-oauth.json` (compilato dalla divisione), `secrets/<nome-non-indovinabile>.json` (connection string, SMTP, secret — l'app carica ogni `*.json` di `secrets/`), `hub-keys/` (Data Protection, **persistente, mai cancellare**), `uploads/` (documenti), `logs/`, `diagnostics/` (`startup.txt`, e `startup-error.txt` dopo un avvio fallito). **Dal 28 set 2026** l'hub trova queste cartelle anche dalla cartella del suo assembly, quindi la cartella di lavoro in cui Passenger lo avvia non conta (nota `2026-09-27-l-avvio-da-qualunque-cartella`).
   **Misurato il 27 set 2026** (nota `2026-09-27-il-pacchetto-misurato-prima-del-server`):
   - **Il comando.** `dotnet IvaoHub.Web.dll` va bene su un server che ha un `dotnet` qualunque, come quello di vIPI: passa
     la mano al runtime del pacchetto, e non serve il bit di esecuzione. `./IvaoHub.Web` con `755` serve solo senza .NET.
     Serve ICU.
   - **Le cartelle.** I file caricati stanno in **`media/`**, non `uploads/`. `config/` contiene anche il `security.json` del
     pacchetto.
   - **Le impostazioni dell'installazione.** `Installation:Domain` e `Installation:Preview` stanno in `secrets/`, accanto ad
     `AllowedHosts` e alle reti di Cloudflare (§4.1). Le credenziali OAuth possono stare anche lì, al posto di
     `config/ivao-oauth.json`.

   **Dal 28 set 2026** (note `2026-09-28-i-job-quando-passenger-spegne-l-hub` e `2026-09-28-l-avvio-a-freddo`; **nel codice dalla
   0.2.4**, nota `2026-09-28-un-avvio-piu-veloce` §2): accanto a `startup.txt`, che si riscrive a ogni avvio,
   **`diagnostics/starts.txt`** tiene, sempre in coda, una riga `START` per avvio (pid, versione, **`ready in`** dalla creazione
   del processo, l'arresto precedente, la **memoria**, la durata dei passi in ms), una `STOP` per arresto ordinato (vita,
   richieste servite, **`first answer at`**, cioè l'attesa di chi ha svegliato l'hub) e una `SIGNAL` per segnale; il verdetto su
   un processo si legge per pid. Oltre le 2 000 righe, all'avvio dopo ne restano le ultime 1 000. Mai un segreto, mai
   un'eccezione che fermi avvio o arresto; lo scrive solo il processo dell'hub, non i test d'integrazione. **Dalla 0.2.7** la
   riga `START` dice anche se l'inizializzazione è stata **completa** (e perché: `no marker`, `another build`, `the
   configuration changed`, `seed/ changed`) o **saltata** (e quali passi) (punto 5); **dalla 0.3.1** fra i passi c'è
   `marker not written` accanto a `marker written`, quando la scrittura del marcatore non è riuscita e l'avvio è andato
   avanti lo stesso (punto 5); **dalla 0.6.3** i passi `initialisation lock` e `marker read again`, la frase `; waited N ms for the
   initialisation lock` su un avvio che ha aspettato e saltato, e `; without the initialisation lock (…)` su uno che ha
   inizializzato senza (punto 5). Con le sue misure del server Carmine ha
   deciso il marcatore (sì) e la strada A (non ora, punto 3).
   **Nella stessa PR** (0.2.4, le due correzioni della revisione della #162): se la cartella dell'applicazione ha il suo
   `config/division.json` vince lei, subito dopo `IVAOHUB_ROOT` (prima un `division.json` più in alto nello stesso albero FTP
   vinceva in silenzio); e in `startup-error.txt` ogni `ConnectionStrings:*` si scompone e si nasconde **ogni parte** (host,
   database, utente, password), non solo il valore intero.
   **Dal 18 ott 2026** (0.9.2, #298, nota `2026-10-18-i-tempi-delle-richieste`, piano 1.38; chiesta da Carmine perché la prova è
   molto più lenta di vIPI sullo stesso hosting) **i tempi delle richieste**:
   - **`diagnostics/requests-AAAAMMGG.txt`**, un file per giorno UTC, una riga per richiesta separata da tabulazioni, con
     un'intestazione `#`: il processo e il numero della richiesta in esso (`n = 1` è quella che ha svegliato l'hub), `up_ms` dalla
     creazione del processo, **lo schema della rotta** dichiarata (`{*path:nonfile}` per le pagine della SPA; `(no endpoint)` con la
     prima parola del percorso solo se fatta di lettere), lo stato, il tempo totale e la prima risposta, comandi e tempo del
     database, connessioni aperte e il loro tempo, chiamate in uscita (IVAO, meteo, confini dei FIR, con i tentativi di Polly), la
     compilazione del runtime e la memoria allocata. **Mai una persona**: nessun VID, IP, user agent, cookie, indirizzo chiesto,
     query, testo SQL o indirizzo delle chiamate in uscita, e un test d'integrazione lo prova;
   - **`diagnostics/requests-AAAAMMGG-summary.txt`**, il riassunto di ogni giorno finito (mediana, p90, p99 e massimo per tutte, le
     fredde, le iniziali e le calde, poi per rotta, e le dieci più lente), scritto dal primo processo del giorno dopo che vive 20 s;
   - in **`starts.txt`** la riga `START` dice anche la compilazione e il database toccato prima di «pronto», ogni passo la sua
     compilazione, e la riga `STOP` la compilazione di tutta la vita del processo; le righe vecchie restano leggibili;
   - **non ci sono** i file che il server web consegna da `wwwroot/` (non arrivano all'hub) né il tempo prima del processo
     (Cloudflare, nginx, Passenger): si misurano da fuori;
   - le impostazioni `Diagnostics:Requests:*`: `Enabled` (vuoto: acceso nel processo dell'hub, spento sotto un host di test),
     `RetainedDays` 14, `MaxMegabytesPerDay` 20, `HousekeepingDelaySeconds` 20, `Directory`. Il file lo scrive un solo task in
     background, e un errore perde righe, mai una richiesta. **Acceso per impostazione anche in produzione** (Carmine, **(A)**, sulla
     #298, [la risposta][d138g]): non nomina nessuno, si cancella da sé e il giorno in cui la produzione è lenta i dati ci sono già;
     si spegne con `"Diagnostics": { "Requests": { "Enabled": false } }` nel file dei segreti. **Dalla 0.9.3** (#303, issue #302)
     arresto e smaltimento del registro sono sicuri in qualunque ordine, e uno smaltimento senza arresto scrive le righe in coda.
     Che cosa copiare e quando lo dice `docs/internal/deploy/LEGGIMI-INSTALLAZIONE-DI-PROVA.md` §4.
   - **dalla 0.12.3** (#406, piano 1.45) il passo `models` di `starts.txt` c'è solo negli avvii completi, e il `marker` di un
     risveglio comprende il modello del nucleo; **dalla 0.13.0** (#407, nota `2026-10-26-il-ping-che-tiene-sveglio-l-hub`) **un
     controllo di `/health` non è una visita**: la riga `STOP` li conta a parte (`probes`), e quando l'hub è sano non scrivono né una
     riga in `requests-AAAAMMGG.txt` né una nel log; il log di Quartz è a `Warning`.
   - **dal 14 nov 2026** (#505, issue #402, piano 1.54, nota `2026-11-14-le-richieste-in-corso-nella-diagnostica`, decisa da Carmine sulla
     issue, «[Sì 402](https://github.com/SkyMistery/Ivao-Italy-Hub/issues/402#issuecomment-6875865214)»), quello che l'analisi della velocità
     ha dovuto stimare: per lo schema `/api/blocks/data/{type}` la colonna della rotta scrive **il tipo del blocco**
     (`/api/blocks/data/networkStats`), **solo se è un tipo registrato** nel `BlockRegistry`, altrimenti resta `{type}` — mai il testo della
     richiesta, mai `props` né la query —, e il riassunto dà da sé una riga per tipo; **una colonna nuova in fondo, `others_n`**, le altre
     richieste in corso in un momento qualunque della vita di questa (con `0`, `jit_ms` e `alloc_kb` sono solo suoi), senza i controlli di
     `/health`; le righe vecchie di 18 colonne si rileggono, e nelle «dieci più lente» scrivono `-`; **la riga `STOP` di `starts.txt` dice
     `in flight N`**, le richieste ancora in corso quando l'arresto è cominciato, solo se N > 0 come `probes`: `in flight N` senza N righe
     dello stesso pid dopo lo `STOP` vuol dire richieste tagliate (o righe perse con un `SIGKILL`). Il contratto del file cambia (una
     colonna, il contenuto di `route`, una parte della riga `STOP`), quindi una nota; `docs/DEPLOYING.md` lo dice.
   - **dal 15 nov 2026** (#515, issue #399, piano 1.55, nota `2026-11-14-il-primo-giro-dei-job-dopo-la-pagina`) **le richieste in corso
     sono un contatore solo per processo** (`RequestsInFlight`, registrato con i job), alimentato da un middleware **sempre acceso**
     (`HubPipeline.UseRequestsInFlight`), subito sotto quello di `starts.txt`, anche con la diagnostica spenta: lo leggono la riga `STOP`,
     la colonna `others_n` (lo stesso numero di prima, `RequestsInFlight.Others`) e il primo controllo del recupero dei job (§5.2). Prima
     `StartsWatch` e il registro delle richieste ne creavano uno ciascuno. Un controllo di `/health` non conta neanche qui.
   - le impostazioni `RateLimits:MemberWrites:*` (dalla 0.10.1, nota `2026-10-19-il-limite-dei-verbi-dei-membri`, #315, piano 1.41):
     `PermitLimit` 30 e `WindowSeconds` 60 se mancano, facoltative, nel file dei segreti; un valore sotto 1 ferma l'avvio con la chiave
     da correggere. In `docs/DEPLOYING.md`.
   - l'impostazione `SignIn:MaximumDays` (dalla 0.10.5, #338, piano 1.42): quanti giorni dura al più un accesso, da 1 a 365, 30 se manca;
     facoltativa, nel file dei segreti; fuori dall'intervallo ferma l'avvio. In `docs/DEPLOYING.md`.
3. **Direttive nginx aggiuntive** in Plesk: `deny all` su `secrets/`, `hub-keys/`, `diagnostics/`, `logs/`, `appsettings*.json`, `*.dll`, `*.pdb`, `*.json` alla radice; `Cache-Control: no-store` su `/api/*` (Cloudflare davanti). Verifica dall'esterno con `curl -I` dopo ogni cambio di hosting.
   **Dal 27 set 2026**:
   - **Il document root è `wwwroot/`**, e le direttive nginx sono la seconda serratura (elenco in `docs/DEPLOYING.md`).
     `/media/` e `/tiles/` non si negano, perché sono indirizzi dell'applicazione; nemmeno tutti i `*.json` (le traduzioni)
     né tutti gli `*.xml` (la sitemap).
   - **Il `no-store` su `/api/*`** lo manda già l'applicazione. **Dalla 0.12.4** (#405, nota
     `2026-10-26-la-foto-della-rete-oltre-il-processo`, piano 1.45) con **una sola eccezione**: la risposta **anonima** di un blocco
     dati che dichiara `SharedFor` sul suo descrittore — oggi solo `networkStats`, un minuto — esce con `s-maxage`, perché è uguale
     per ogni visitatore senza accesso e Cloudflare la può dare a tutti; la regola di cache di Cloudflare la mette chi amministra la
     zona (`docs/DEPLOYING.md`). Una risposta a chi ha fatto l'accesso resta `no-store`.
   - **La cartella `cache/`** (dalla 0.12.4), accanto a `diagnostics/` e negata come lei: quello che un processo lascia al successivo,
     oggi la fotografia ridotta della rete (`cache/network-picture.txt`, senza nomi né VID) per il suo minuto. Si può cancellare
     quando si vuole.
   - **Il rinvio a https** lo fa Cloudflare.

   **Dal 28 set 2026**:
   - **Il document root su `wwwroot/` non basta per gli header** (nota `2026-09-28-gli-header-dei-file-statici`): il server web
     consegna da sé `index.html`, senza CSP. **Decisa la strada A**: `index.html` sta fuori da `wwwroot/` e lo serve solo l'hub;
     provato sulla prova che `/` senza indice arriva all'hub. ~~Il codice è l'ultimo della coda, e solo se l'avvio sul server
     scende sotto ~3 s. Tra i controlli dopo ogni deploy, `curl -sI /` con la CSP.~~
     **La strada A non ora** (Carmine, [commento][d123b], domanda 3 della #166, piano 1.23): sul server la prima risposta
     resta sui ~5 s (§2.5 riga di Passenger), e con A la home sarebbe una pagina bianca per tutto l'avvio. Quindi **la home resta
     servita dal server web senza gli header dell'hub** (niente CSP, incorniciabile): è un **limite noto, scritto**; da `/staff`
     e da ogni indirizzo profondo la stessa pagina arriva con la policy. A si ridecide se l'avvio scende sotto ~3 s (punto 3
     della coda della 1.23). Il `robots.txt` a mano della prova resta (§15 punto 2c).
   - **I limiti di un'installazione privata**: i file statici (`assets/`, `locales/`, `branding/`) non portano `X-Robots-Tag`;
     accettato, e se va chiuso una regola di Cloudflare sul nome host, mai una direttiva nel pacchetto.
   - **L'origine risponde anche senza Cloudflare** (nota `2026-09-28-l-indirizzo-del-visitatore-dietro-i-proxy` §7): chi ne
     conosce l'indirizzo salta firewall, limiti e cache di Cloudflare, e contro l'hub resta solo il limite del login. **Resta
     così** ([il commento di Carmine][d122a], piano 1.22): non lo chiede all'host, perché alla domanda ha risposto la misura —
     il server accetta ogni connessione, e l'amministratore lo considera giusto.
4. **Database**: DB + utente dedicati dal pannello (`GRANT ALL` sul solo schema, verificare che la prima migrazione con `ALTER DATABASE CHARACTER SET utf8mb4` passi); pool `MaximumPoolSize≤15` perché il tetto per utente è condiviso; `max_allowed_packet` confermato ≥ 4 MB o upload solo su disco.
   **Dal 27 set 2026** (§2.5, piano 1.18, nota `2026-09-27-i-dati-condivisi-senza-isolamento`): il server **non isola i
   database**. Database e utente si creano dal pannello, ma ogni utente della sottoscrizione raggiunge tutti i database: un
   `GRANT ALL` sul solo schema non c'è, e il file dei segreti apre tutti i database del server. Sulla prova il database è
   `itivao_test` (punto 8).
5. **Migrazioni**: `Database.Migrate()` all'avvio (senza shell non c'è alternativa), con tre regole ferree: solo migrazioni **additive** (mai `DROP`/rename distruttivi nello stesso pacchetto che smette di usare la colonna → pattern *expand/contract* in due release), test CI che applica l'intera catena su una **MariaDB 11.4.10 vera**, e un `diagnostics/startup.txt` che dice quale migrazione ha applicato (e, dal 28 set 2026, come ha trovato la radice). Niente consegne con migrazioni nelle finestre in cui nessuno può ripristinare. **Dal 28 set 2026** (0.2.2, nota `2026-09-28-la-diagnostica-della-richiesta`) la diagnostica ha **tre voci**: `diagnostics/startup.txt` (con `startup-error.txt` dopo un avvio fallito), `/api/version` e **`GET /api/admin/diagnostics/request`**, la diagnostica della richiesta: solo per il super amministratore, un JSON su come l'hub vede la richiesta di chi guarda, e niente resta (punto 9). **Dal 16 ott 2026** (0.8.0, #281, nota `2026-10-16-la-prova-dei-collegamenti`, chiesta da Carmine, piano 1.36) c'è una **quarta voce**, **la prova dei collegamenti**: `POST /api/admin/diagnostics/connections` e la pagina `/staff/admin/connections`, solo per il super amministratore (`SignedIn` e `IsSuperadmin`, come la diagnostica della richiesta; il direttore riceve `403`). A richiesta, di sola lettura, al più dieci secondi per database: il database dell'hub (`SELECT 1`, la versione del server, l'ultima migrazione e quelle in sospeso di ogni contesto acceso) e, solo con `atcData: vipi`, l'archivio ATC attraverso la fonte del nucleo, che risponde l'ora della connessione più recente e mai una riga (§9.7 «Dati di vIPI»). Un errore è un **tipo** (`AccessDenied`, `UnknownDatabase`, `MissingView`, `Timeout`, `Unreachable`, `NoConnectionString`, `Other`), mai la stringa di connessione, l'utente, l'host, il nome del database o il messaggio; i due esiti non si toccano. **Nessuno scaricamento** dei database (rifiutato da Carmine: dati di persone), nessun conteggio delle righe dell'archivio, nessun permesso nuovo. **Dal 28 set 2026** (nota `2026-09-28-l-avvio-a-freddo`; **nel codice dalla 0.2.4**, nota `2026-09-28-un-avvio-piu-veloce`): anche i moduli chiedono prima le migrazioni pendenti e chiamano `MigrateAsync` solo se ce n'è una, come il nucleo (prima la chiamavano sempre, e con una CPU sola a volte si fermava fino a un secondo); `startup.txt` elenca anche le migrazioni applicate ai moduli. ~~Il **marcatore d'inizializzazione** (saltare migrazioni e seeder quando pacchetto, configurazione e database non sono cambiati) resta **aperto**: si decide con i numeri di `diagnostics/starts.txt` sul server.~~ **Il marcatore d'inizializzazione c'è dalla 0.2.7** (nota `2026-09-28-il-marcatore-d-inizializzazione`, deciso da Carmine con i numeri del server, [commento][d123b]): la riga `startup.initialised` di `hub_division_settings` (nessuna tabella nuova, nessuna migrazione), con una **chiave** fatta di **build** (l'MVID di ogni assembly dell'hub: la build è deterministica, quindi cambia esattamente quando cambia il codice), **configurazione** effettiva (le `DivisionOptions` legate, i moduli accesi, l'ambiente) e **seme** (ogni file di `seed/`, per percorso e contenuto), lo stamp della build e l'ora. Si scrive **per ultima**, dopo che migrazioni, permessi e contenuti sono riusciti; un avvio che si ferma a metà lascia il marcatore vecchio, e l'avvio dopo rifà tutto; ~~due processi insieme inizializzano tutti e due~~ (vero solo senza il blocco, dalla 0.6.3: più sotto); una lettura che fallisce vuol dire un'inizializzazione completa, mai un avvio fallito. **Dal 29 set 2026 anche la scrittura non fa mai fallire l'avvio** (0.3.1, #185, nota `2026-09-29-il-marcatore-che-non-si-scrive`, decisa da Carmine in chat: «riprovare e avvisare»): un altro scrittore — chiave duplicata (1062) **o deadlock** (1213), cercati lungo tutta la catena delle eccezioni — si riprova fino a **cinque volte**, con il tracker svuotato e una pausa breve e casuale; ogni altro errore del database è un avviso nel log, il passo in `starts.txt` è `marker not written` (punto 2), e l'avvio dopo rifà tutto. La frase di prima («la chiave duplicata si rilegge e si aggiorna») non bastava: due inserimenti della stessa chiave su un record appena cancellato e non ancora eliminato dal purge vanno in **deadlock**, che EF riporta come `InvalidOperationException`, e l'avvio falliva per una riga che è solo un'ottimizzazione. Scartati l'upsert in SQL a mano (fuori dall'interceptor, perderebbe l'audit) ed `EnableRetryOnFailure` per tutto l'hub. Su un **risveglio uguale** saltano le migrazioni (nucleo e moduli), i permessi delle posizioni e i contenuti; girano sempre la validazione, ~~i modelli EF~~ (**dalla 0.12.3**, #406, nota `2026-10-26-l-avvio-senza-i-modelli`, piano 1.45: la costruzione dei modelli dei moduli con `VerifyAlternatives`, `VerifyWithdrawals` e `VerifyErasedWith` sta **dentro l'inizializzazione completa**, perché il suo esito dipende solo dal codice e dai moduli accesi, che sono nella chiave; un risveglio non la paga, e le aree con un FIR si leggono al primo bisogno), la lettura del marcatore, il controllo dei dati di riferimento e `startup.txt`. **I superadmin si controllano a ogni avvio** (Carmine, [commento][d123c]): è il controllo che vede un superadmin aggiunto o tolto a mano nel database, e il server non isola i database. ⚠️ **Un cambiamento fatto a mano nel database a build, configurazione e seme uguali non si vede** (una riga `template.system:*` cancellata per riseminare, un `dotnet ef database update <vecchia>` in sviluppo): si cancella anche la riga `startup.initialised`, e l'avvio dopo fa tutto (`CONTRIBUTING.md`, «Traps already paid for»; `docs/DEPLOYING.md`). Sul server risparmia meno di quanto dicevano i passi: §2.5 riga di Passenger. **Dal 6 ott 2026 l'inizializzazione sta sotto un blocco del database** (0.6.3, #218, nota `2026-10-05-l-inizializzazione-sotto-blocco`, issue #203 di `dalberone`, decisa da Carmine sulla issue e sulla #218): due processi partiti nello stesso secondo senza un segno valido inizializzavano insieme, e il secondo **si fermava** sulla chiave unica di una riga seminata da tutti e due (un tipo del calendario). Ora un avvio che deve inizializzare prende prima il blocco **`hub-init:<database>`** (`GET_LOCK` di MariaDB, su una connessione sua **fuori dal pool**, rilasciato quando quella connessione si chiude, quindi mai più longevo di chi lo tiene; il nome porta il database perché il server non isola i database), **rilegge il segno** e solo allora inizializza: di due processi insieme uno inizializza e l'altro aspetta, trova il segno e salta. Un risveglio uguale non chiede il blocco. L'attesa è di **30 secondi**, e **un blocco non ottenuto, o che non si può chiedere, non ferma l'avvio** (Carmine, 6 ott 2026: «va avanti»): inizializza senza, come fino alla 0.6.0, con un avviso nel log e la frase in `starts.txt` (punto 2) — una protezione non è mai la cosa che ferma il sito, come per il marcatore. I superadmin si controllano sempre a ogni avvio, ma un avvio che inizializza lo fa **dentro l'inizializzazione**, prima del segno. Scartata la strada «ogni seeder legge la chiave duplicata come già seminato». **Dal 22 nov 2026 anche il primo allineamento dei dati di riferimento sta sotto lo stesso blocco** (0.27.0, #541, la #325 punto 7, nota `2026-11-18-il-primo-allineamento-sotto-blocco`, piano 1.57; la forma è di una sessione del maintainer, dentro il caso (b)): il controllo dei dati di riferimento che gira a ogni avvio (`HubPipeline`, nota `2026-09-28-l-avvio-a-freddo` §4.3) scaricava fuori da ogni blocco, e su un'installazione nuova due processi partiti insieme scaricavano tutti e due l'intera fotografia. Ora `FirstReferenceSync` (`Core/Ivao/`) segue **la stessa regola dell'inizializzazione**: il controllo prima (un avvio che trova i centri non chiede il blocco), poi **`hub-init:<database>`** con un'attesa sua di **65 s** — i due totali del gestore di resilienza delle due chiamate di chi scarica, token e centri, più 5 s per le scritture, calcolati e non scritti a mano —, poi il controllo di nuovo; **un blocco non preso scarica come prima**, mai un avvio senza i suoi dati per colpa del blocco; un download fallito non si eredita (chi aspettava scarica lui) e non si dice riuscito. Il passo di `starts.txt` dice **quale avvio ha scaricato** (`reference centres synchronised`, `… without the initialisation lock`, `… by another start`), o che il download non ha portato centri (`reference centres not synchronised`). **Dentro l'avvio si scaricano solo i centri** (Carmine, «[B, solo i centri](https://github.com/SkyMistery/Ivao-Italy-Hub/issues/325#issuecomment-6980597038)», 18 nov 2026): le FIR, che servono a riconoscere un posto di staff di un FIR al primo accesso, con una riga sua in `hub_jobs_log`, **`ref-data-centres`**; il resto della fotografia (aeroporti, tipi d'aereo, posizioni ATC, FRA) lo prende il job **`ref-data-sync`**, che non ha mai girato e quindi è dovuto al primo giro dopo la pagina (punto 6). Il «se la prima sincronizzazione è fallita deve riprovare» della nota dell'avvio a freddo vale per i centri; il resto riprova con il job, e se il suo primo giro finisce male aspetta la notte, come ogni job. ⚠️ Su un'installazione nuova, fino alla fine di quel giro, un tour o un evento che nomina un aeroporto è rifiutato come aeroporto sconosciuto; il banco e2e, che parte su un database vuoto, chiede il job prima della prima prova (`web/e2e/full/global-setup.ts`). Il nome del blocco è condiviso con l'inizializzazione: al più un'attesa in più, mai un errore.
6. **Aggiornamento**: upload via FTP in **binario**, ~~rimettere il bit di esecuzione all'eseguibile~~, non toccare `hub-keys/`, `secrets/`, ~~`uploads/`~~; poi `tmp/restart.txt` (le parti barrate sono superate dall'elenco del 27 set qui sotto: il bit solo per `./IvaoHub.Web`, e `media/` al posto di `uploads/`). Sonda post-deploy (`/api/version`, `/health`, login, una pagina per modulo) eseguita **non** nel minuto del riavvio. **L'operazione pianificata** (dal 12 ott 2026, M4, E10j, nota `2026-10-09-i-job-che-recuperano`, #239; il foglio è `docs/DEPLOYING.md`): chiama `/api/jobs/run` con il token dell'installazione, `Jobs:Token`, di almeno 32 caratteri. **Due vie** (risposta 5 di Carmine): l'intestazione di un `POST`, dove il pannello esegue un comando; il token nell'indirizzo di un `GET`, come ripiego, con il suo prezzo — resta nei log del server web e dei proxy —, mentre il log dell'hub non lo scrive mai (`JobTokenLogMask`, `token=***`). Risponde 404 senza un token configurato, 401 con uno sbagliato, 403 a un `POST` senza intestazione, 429 oltre dieci chiamate al minuto dei due modi insieme; risponde quando i job dovuti sono finiti, o dopo 80 s al più (`Jobs:WaitSeconds`), e di ognuno dice lo stato: `Ran`, `Skipped`, `Running` (non finito quando la risposta è partita) o `Waiting` (non ancora cominciato); quello che resta prosegue finché il processo vive. ⚠️ **Che cosa offre il pannello è un punto aperto**: lo chiude chi imposta l'operazione alla consegna (Carmine non ha accesso a Plesk), e alla consegna si legge anche il `wait_timeout` del server.
   **Dal 27 set 2026** (`docs/DELIVERING.md`):
   - si carica il ramo `full-<versione>/` o `only-<N>-files-<versione>/` dello zip di consegna, controllando le impronte di
     `MANIFEST.txt`;
   - gli assembly `IvaoHub.*` e `IvaoHub.Web.deps.json` vanno caricati **sempre tutti insieme**;
   - `appsettings.Development.json` non si carica mai;
   - i file tolti dal rilascio restano sul server, e il foglio li nomina;
   - non si toccano `media/` (non `uploads/`) né `config/division.json`;
   - il bit di esecuzione serve solo per `./IvaoHub.Web`;
   - `restart.txt` va in `tmp/` per ultimo, e poi si apre il sito una volta.

   **Dal 18 ott 2026, per la produzione** (nota `2026-10-18-la-produzione` §3, dalla squadra di vIPI, piano 1.37), due trappole
   che il foglio di consegna della produzione dirà:
   - ⚠️ **mai sovrascrivere via FTP una DLL dell'app accesa**: l'FTP tronca il file e il processo muore (vIPI è rimasto giù una
     notte così); vIPI carica con un nome finto e rinomina;
   - ⚠️ **non caricare intorno ai minuti :56–:57**: l'hosting taglia le connessioni a quell'ora, senza spiegazione (le morti a
     hh:56 del punto 9).

   **Dal 28 set 2026** (nota `2026-09-28-i-job-quando-passenger-spegne-l-hub` §8, codice al punto 2 della coda della 1.23):
   l'**operazione pianificata di Plesk** fa parte dell'installazione, come `tmp/restart.txt`. Sta nella sottoscrizione della
   divisione, mai sull'account di una persona, e chiama a ore fisse (per esempio :05 e :35, per i METAR) un POST dell'hub
   protetto da un token dell'installazione, in `secrets/`. Ivao.It ha confermato che si può fare; come la chiama il pannello
   (una GET senza intestazioni o un comando con `curl`) lo decide la PR del codice. Le ore le sceglie chi la configura: con due
   chiamate l'ora, una mail può aspettare fino a mezz'ora quando nessuno usa il sito.
7. **Backup**: conferma scritta da Ivao.It su frequenza, retention, inclusione di `hub-keys/` e `uploads/` (non stanno nel DB) e un ripristino provato. Finché non c'è, si pianifica come se non ci fosse. **Dal 18 ott 2026** (nota `2026-10-18-la-produzione`, piano 1.37): per la produzione **solo il backup dell'hosting** — nessuna copia del database scaricata dal sito, come fa vIPI, perché Carmine l'ha esclusa (dati di persone, nota `2026-10-16-la-prova-dei-collegamenti`) —, e la domanda a Ivao.It, con la conservazione e `hub-keys/` e `media/`, va prima del primo dato reale (§15 punto 2c).
8. **Staging**: sottodominio dedicato nella stessa sottoscrizione, stesso pacchetto, credenziali OAuth di test con i propri login/redirect URL. **Dal 27 set 2026 è l'installazione di prova su `test.it.ivao.aero`** (nota `2026-09-27-l-installazione-di-prova`): un client OAuth IVAO suo, un database suo (~~`itivao_hub_test`~~ `itivao_test`, piano 1.22), `Installation:Preview` acceso — non indicizzata, e dentro solo lo staff e i super amministratori, respinti gli altri prima di scrivere qualsiasi cosa di loro. Resta dopo il passaggio in produzione, come banco dove provare ogni pacchetto. **Dal 28 set 2026** sta nello staging che Ivao.It ha lasciato alla divisione: `webapp/` è la cartella dell'applicazione (document root `webapp/wwwroot`), con `logs/` accanto, il database è `itivao_test`, e carica Carmine via FTP.
9. **Da guardare prima della produzione** (nota `2026-09-27-il-pacchetto-misurato-prima-del-server` §2, `docs/DEPLOYING.md` «Known limits»):
   - ~~un avvio che fallisce per la configurazione lo dice solo su stdout~~ — **chiuso il 28 set 2026** (0.2.1, nota
     `2026-09-27-l-avvio-da-qualunque-cartella`): scrive anche `diagnostics/startup-error.txt`, come vIPI
     `diagnostica/avvio-errore.txt`. Resta cieco solo un processo che non arriva al codice dell'hub o che non può scrivere
     nella sua cartella: lì serve il log di Passenger;
   - Passenger spegne l'applicazione inattiva, e con lei i job pianificati: la coda delle mail, i dati di riferimento, il
     rilascio dei tour. Per vIPI `passenger_min_instances` non si può avere;
     **misurato e deciso il 28 set 2026** (nota `2026-09-28-i-job-quando-passenger-spegne-l-hub`): sulla prova l'hub si spegne
     dopo **10–30 s** di silenzio, e ogni richiesta dopo un minuto paga un avvio (7 su 7). Un job gira solo se il processo è
     vivo nel secondo del suo cron, quindi i job notturni non girano quasi mai, le mail partono solo quando qualcuno usa il
     sito, il riepilogo delle 07:00 e i METAR di quell'ora si perdono, un processo ucciso a metà lotto rispedisce mail e due
     processi insieme fanno due volte lo stesso lavoro. La strada decisa (§5.2): i job **recuperano** secondo `hub_jobs_log`,
     con un esecutore solo, le mail salvate una per una, il riepilogo uno al giorno e i fusi espliciti; l'orologio è
     l'operazione pianificata di Plesk (punto 6). **Resta all'host**: l'operazione pianificata, e la domanda a Ivao.It
     sull'inattività di Passenger (`passenger_min_instances` o l'idle time), che Carmine pone con quella di vIPI sulle morti a
     hh:56;
     **Dal 12 ott 2026** (E10j, #239) **il codice c'è**: resta all'host l'operazione pianificata e la domanda sull'inattività;
     il lavoro di un giro lungo finisce dentro la richiesta che l'ha chiamato;
   - **l'avvio a freddo, misurato sul server** (`diagnostics/starts.txt`, 28 set 2026, piano 1.23; numeri in §2.5 riga di
     Passenger): dopo un silenzio il primo visitatore aspetta **~5 s** (prima risposta 5,35 s di mediana con la 0.2.7), e dal
     codice resta poco da togliere. ⚠️ **Il doppio avvio a freddo**: dopo un avvio lento (8–12 s, per lo più dopo 10–15 min di
     silenzio, disco e CPU freddi sull'host condiviso) Passenger a volte spegne il processo circa un secondo, o 20–30 ms, dopo la
     sua prima risposta, e le richieste successive della pagina pagano un secondo avvio (2 volte su 8 con la 0.2.4, 2 su 11 con
     la 0.2.7): sembra che conti il tempo dell'avvio come inattività. Lo può togliere solo l'host (l'idle time,
     `passenger_min_instances`), non alla portata della divisione. L'hub che chiama sé stesso ogni pochi secondi, perché Passenger
     non lo veda mai inattivo, aggirerebbe la regola dell'host: **aspetta** (Carmine, 28 set 2026, in chat: «la chiamata a sé
     stesso aspetta per ora»), e se mai, solo con il sì esplicito di Ivao.It. In produzione il traffico vero tiene l'hub sveglio
     più spesso. **Resta prima della produzione**, come limite noto;
     **Misurato di nuovo il 26 ott 2026** (`docs/internal/test/velocita-del-sito.md`, #403, piano 1.45): Passenger ferma l'hub
     **30 s dopo l'avvio in mediana**, anche mentre qualcuno lo usa, e ogni risveglio costa **8 s** a chi lo provoca. ~~Chiedere a chi
     amministra il server un processo sempre acceso (H1)~~: Ivao.It non cambia niente (Carmine, 26 ott 2026). **Per la prova Carmine
     sceglie il ping** (nota `2026-10-26-il-ping-che-tiene-sveglio-l-hub`, #407, 0.13.0), sapendo che costa: un **Worker di
     Cloudflare** (`tools/cloudflare/keep-warm/`, fuori dal pacchetto, `TARGET_URL` al deploy) chiama `/health` ogni 10 s, e la
     diagnostica non lo conta come visita (punto 2). Lo pubblica Carmine. Per la **produzione** si decide con il Worker dei lavori
     pianificati (nota `2026-10-18-la-produzione`, §15 punto 2c). I tagli del codice (#397–#401: #404–#406 uniti; la #401 dal
     22 dic 2026 con la #583, punto 1) restano utili per i risvegli che restano;
   - ~~i forwarded header si leggono un salto solo (`ForwardLimit` = 1). Si controlla l'indirizzo nel registro, sulla prova.~~
     **Chiuso il 28 set 2026** (0.2.3, nota `2026-09-28-la-catena-dei-proxy`, #171): `ForwardLimit = null` e
     `RequireHeaderSymmetry = false`; **verificato sul server**, il `believed.address` della diagnostica della richiesta è
     l'`ip=` di Cloudflare. Il limite «ogni visitatore è `127.0.0.1`» non c'è più; che il limite del login conti per visitatore
     lo provano i test d'integrazione (`ForwardedChainTests`), sul server si è verificato l'indirizzo. La storia, sotto:
     **Misurato il 28 set 2026** (nota `2026-09-28-l-indirizzo-del-visitatore-dietro-i-proxy`): lo schema arriva (`https`, HSTS
     e cookie `secure`), l'indirizzo no. **Il registro scrive `127.0.0.1` per tutti**, e il limite di 10 accessi al minuto su
     `/auth/*` è **uno solo per tutto il sito**: la sera di un evento, gente vera riceverebbe `429`. Nessuno falsifica
     l'indirizzo, ma solo perché l'hub non ne legge nessuno. ~~**Da risolvere prima della produzione.**~~ (risolto, 0.2.3) La strada decisa: la
     **diagnostica della richiesta**, solo per il super amministratore (PR 1 della coda), che mostra il vicino grezzo con la sua
     famiglia, l'indirizzo creduto, lo schema prima e dopo e gli header grezzi; poi `ForwardLimit = null` (PR 2), con quello che
     la diagnostica mostra. Se l'indirizzo arriva in un altro header, il nome viene dalla configurazione, mai dal codice.
     **La diagnostica c'è dal 28 set 2026** (0.2.2, nota `2026-09-28-la-diagnostica-della-richiesta`):
     `GET /api/admin/diagnostics/request`, **un JSON e non una pagina** — una PATCH non porta pagine, e chi la legge ne copia i
     valori parola per parola, nomi di header e indirizzi che nessuna lingua traduce. Mostra il vicino grezzo con la famiglia
     (`IPv4`, `IPv6`, `IPv4-mapped IPv6`), l'indirizzo creduto, se il middleware ha sostituito indirizzo e schema, lo schema
     prima e dopo, `X-Forwarded-For`, `X-Forwarded-Proto`, `X-Forwarded-Host`, `X-Real-IP` e `Forwarded` **come sono arrivati**
     (copiati prima del middleware, che toglie da `X-Forwarded-For` le voci che consuma) con il numero di voci, il solo nome di
     ogni altro header, e la configurazione dei proxy fidati. Un header in più si nomina in `Diagnostics:RequestHeaders`, nel
     file dei segreti. **In locale** un vicino `::ffff:10.20.30.40` con `10.20.30.40/32` fra le reti fidate è creduto: la
     seconda ipotesi della nota sui proxy, nella forma «IPv4 dentro IPv6 scartato», con ASP.NET Core 10 non si verifica. Sulla
     prova si apre nello stesso browser, da super amministratore, e si copia la risposta intera.
     **Misurato il 28 set 2026 con la 0.2.2** (Carmine): `X-Forwarded-For` arriva **su due righe**, «visitatore, nodo
     Cloudflare» e `127.0.0.1`, cioè **tre voci**; il limite 1 prende la più a destra, `127.0.0.1`. **Non regge nessuna delle due
     ipotesi**: l'header arriva (Passenger lo passa), e l'indirizzo è un IPv4 semplice. **La causa è un salto in più** fra
     Cloudflare e l'hub. Con `ForwardLimit = null` ([commento][d121c], risposta 5) la risalita dà il visitatore: `127.0.0.1`
     fidato → il nodo Cloudflare, dentro `172.64.0.0/13`, fidato → il visitatore, il primo che non sta nelle reti fidate. È la
     PR 2 della coda (0.2.3), anticipata per la misura. L'indirizzo vero del visitatore non si scrive né qui né nelle note. Dopo
     la correzione si rifanno le prove, anche quella sull'origine.
     **Corretto con la 0.2.3** (#171, piano 1.23): con `ForwardLimit = null` il middleware risale la catena, e con
     `RequireHeaderSymmetry = false` accetta tre indirizzi e due schemi (con `true` scarterebbe tutto e tornerebbe
     `127.0.0.1`). Chi chiama l'origine senza Cloudflare, con un `X-Forwarded-For` inventato, è creduto lui: il server web
     aggiunge il suo indirizzo vero prima di `127.0.0.1`, e la risalita si ferma lì. Resta il residuo di prima: chi parla davvero
     da una rete di Cloudflare è creduto su quello che dichiara;
   - **la sicurezza, provata prima della produzione** (nota `2026-10-18-la-fase-di-test` §4, decisa da Carmine in chat al master il
     18 ott 2026, piano 1.39): **si attacca un'istanza locale, mai la prova online** — lo stesso pacchetto della release, avviato in
     locale con MariaDB 11.4.10, nell'ambiente `Production` e con il proprio client OAuth di prova, **mai nell'ambiente `E2E`**, che
     apre `/e2e/signin` per costruzione —, perché `test.it.ivao.aero` sta sul server condiviso con vIPI, dietro Cloudflare, con un
     database che il server non isola: sulla prova online solo controlli leggeri e non distruttivi (header, CSP, cookie, pagine
     riservate, robots). `dalberone` attacca le parti che non ha scritto, il master rivede il codice di tutto, Eventi e Training in
     testa; la lista di controllo è `docs/internal/test/sicurezza-lista-di-controllo.md`. **Il repository è pubblico**: una debolezza
     sfruttabile si segnala **in privato**, con la «Private vulnerability reporting» del repository (accesa da Carmine il 18 ott
     2026), si corregge in una PR che non spiega l'attacco, e l'avviso si pubblica dopo; un indurimento senza attacco è una issue
     normale con l'etichetta `security` (`CONTRIBUTING.md`). Quello che è grave si corregge **prima della produzione**.

---

## 12. Migrazione e convivenza

Strategia **strangler**: l'hub nasce accanto ai siti esistenti, li sostituisce un modulo alla volta.

1. Hub online su un dominio temporaneo (es. `beta.it.ivao.aero`) con Content + auth + live status. Contenuti migrati dal Blazor (export manuale/script delle pagine).
2. Switch del dominio principale quando Content è completo; il vecchio sito resta raggiungibile in sola lettura per un periodo.
3. Events/Booking: **nessun import dello storico** (deciso): il modulo parte vuoto; `ivao-booking` resta acceso in sola lettura per un periodo concordato con lo staff Events, poi redirect 301 verso `/events`. Se in seguito servisse lo storico, lo script di import è un'aggiunta, non un prerequisito. **Deciso il 29 set 2026** (design M4 §17.2 n.7, fase E9, piano 1.24): `ivao-booking` si spegne **dopo il primo evento vero fatto sull'hub**, con il Gate Manager già passato a leggere le prenotazioni dall'hub (provato su `prova-ponte-rfo`); poi il 301 verso `/events`.
4. Flight Ops/Tour: i tour nascono nel nuovo modulo (i tour dell'anno successivo si creano direttamente nel tool); lo storico di `tours.th.ivao.aero` ⚠️ da decidere (import dei leg validati per le classifiche, o solo link al vecchio sistema).
5. Training: import di trainer, richieste e storico esiti da PATS **se** il DB è accessibile (⚠️ §15); periodo di doppia lettura, poi spegnimento.
6. Onboarding: i contenuti del wizard vengono riscritti come pagina `/start` a blocchi; redirect del sottodominio `welcome.it.ivao.aero`. QuickOverview: nessuna migrazione nell'hub (confluisce in vIPI), solo redirect 301 verso le pagine vIPI corrispondenti quando si spegne.
Ogni migrazione ha: script idempotente in `tools/migrate-<sorgente>/`, report di riconciliazione (conteggi prima/dopo), piano di rollback (il vecchio sistema resta acceso fino al go).

---

## 13. Roadmap proposta

| Fase | Contenuto | Uscita |
|---|---|---|
| **M0 — Fondamenta** ✅ **chiusa** (4 set 2026, `v0.1.0-m0`) | Repo, soluzione .NET, SPA Vite+Atmosphere, docker-compose, CI, `division.json`, i18n IT/EN, login OIDC BFF con credenziali di test, `users` + ruoli, layout pubblico/riservato, dashboard vuota; **la spina dorsale generica di §16** (`Localized<T>`, interfacce trasversali + interceptor + authorization handler, grammatica permessi, `IProjectable`, motore lista+form, endpoint di bootstrap) **dimostrata end-to-end** su `links` e su un primo `cms_contents` creato da template (§16.15) | Skeleton navigabile, login funzionante, meccanismi generici provati. Design: `01-design-m0.md`; fasi: `02-piano-implementazione-m0.md`. Il **deploy su staging Plesk** è spostato a M1 (deciso 2 set 2026: attende le risposte A9). Demo da eseguire a mano: `tools/demo-m0.md`; revisione finale: `decisions/2026-09-04-m0-review.md` |
| **M1 — Sito pubblico** | Nucleo editoriale: pagine a blocchi (**set completo dei blocchi del nucleo**, 22 nuovi), news, documenti per dipartimento con vocabolario delle categorie, calendario unico con UI (con sole voci interne per ora), media library, contatti + servizio notifiche, staff directory, live status; **menu editoriale**; pagine di sistema seedate (`/start`, `/pilots`, `/atc`, `/about`, home); back-office per dipartimento; schermata di ricerca; ~~modulo `atc` come sezione `/atc` con deep link a vIPI~~ `/atc` pagina di sistema e un link ad `atc.it.ivao.aero` (13 set 2026); SEO minima; migrazione contenuti dal Blazor **a mano dall'editor**. Il **giro e2e contro l'API vera** è la prima fase. Design: `03-design-m1.md`; fasi: `04-piano-implementazione-m1.md` (G0–G12). **Aggiunto il 13 set 2026**, prima di M2, nelle fasi **G16–G20** di `04-piano-implementazione-m1.md`, che partono dopo il merge della pila #59–#65: G16 via vIPI (modulo `atc`, metà ATC della G14); G17 una schermata per oggetto; G18 l'indirizzo composto; G19 l'approvazione delle pagine; G20 le raccolte e l'indice derivato (§9.3, §9.4) | Sostituisce `it.ivao.aero` |
| **M2 — Tour** (era «Eventi» fino al 13 set 2026, nota `ordine-dei-moduli`) | **Prima di tutto, i moduli fuori dai dipartimenti** ✅ (H1–H3) (deciso il 13 set 2026, nota `moduli-non-subordinati-ai-dipartimenti` §4): i grant a una posizione con il seed da `division.json`, `IOwnedByDepartment` a insieme con i test della spina dorsale, `modules.<key>.baseDepartment`, la sezione del modulo nella barra dello staff. **Poi le due dashboard personali** ✅ (D1–D3, deciso l'11 set 2026, piano 0.59, nota `le-dashboard-a-tutto-schermo`): `/me` e `/staff` fatte di blocchi Data, via il registro dei widget. Poi **due metà, e si fanno in quest'ordine** (deciso il 9 set 2026). **(a) Il modulo Flight Ops** (`flightops`, la sezione Tours), che parte da `05-design-m2.md` (chiuso il 15 set 2026): tour, leg, PIREP, validazione con controlli automatici che suggeriscono, contestazioni e chiarimenti, ban, segnalazioni award, voci nel calendario; **mai classifiche**; design ereditato da `Ivao Italy Toursystem`. Coordinator e assistant del FOD hanno tutte le funzioni, gli advisor quello che decide il design (piano 0.77). **Le fasi sono T0–T21** in `06-piano-implementazione-m2.md` parte C (piano 0.79): T1–T4 nel nucleo, T5–T20 nel modulo, T21 nell'app del validatore fuori dal repository. **(b) Il primo pacchetto self-contained e il deploy su staging Plesk** (foglio `LEGGIMI`), spostato qui da M1 il 5 set 2026: aspetta le risposte A9 (§15.2c) **e** la persona che carica su Plesk, che al 9 set non è disponibile | I tour IT lasciano `tours.th.ivao.aero` |
| **M3 — Training** (era M4) ✅ **chiusa** (30 set 2026, A12d, #191) | Modulo Training: richieste, trainer, disponibilità, sessioni, esiti, mock exam, lo storico di PATS come archivio se se ne capiscono i codici; niente group training. Coordinator e assistant del TD hanno tutte le funzioni. **Lo scrive `dalberone`** dal 24 set 2026: design `07-design-m3.md` (PR #121) e fasi A0–A12 in `08-piano-implementazione-m3.md`, **in coda** (nota `2026-09-25-le-fasi-in-coda`), con la fase del nucleo **A3b** prima di A10; A0–A3 unite il 25 set 2026, A4a, A4 e A5 il 26, A6a (#143) e A3b (#135) il 27, le fasi del nucleo A6c (#145) e A11a (#159) il 28, A6b (#144) il 29; il 29 e 30 set 2026 **tutta la coda**: A7 (#146), A8a (#147), A8b (#148), A9a (#149), A9b (#150), A10a (#151), A10b (#153), A10c (#178), **A7b** (#181, il trainer sulla regola delle righe affidate: dopo A7, quando A3b era unita; nota `2026-09-27-il-trainer-sulla-regola-delle-righe-affidate`), A11b (#182), la fase del nucleo A12a (#187) e A12b (#189); il 30 set 2026 **A12d** (#191), il giro completo (`web/e2e/full/training-the-full-round.spec.ts`) e la chiusura, contata in `decisions/2026-09-30-m3-review.md` (piano 1.26). **Unite A0–A12d**; dopo la chiusura, il 30 set 2026, **A13a–A13c**, le correzioni della prova sul banco del TD (#196, #197, #201, piano 1.27): le frasi del trainee, le parole del sito dell'esame teorico (`theoryExamHint`), lo storico delle modifiche di un training letto dal registro di audit (nota `2026-09-30-lo-storico-di-un-training`). **A12c**, l'archivio di PATS, **resta fuori** finché non si conosce il significato dei codici (il sorgente di PATS non esiste, c'è solo il database: §15 punto 7); se si farà, è una fase a sé dopo la chiusura, e nessuna parte di M3 ne dipende | Spegne `training.ivao.it` **tranne il feed del calendario dei trainer**, che resta fino all'iCal del nucleo in M6 |
| **M4 — Eventi** (era M2) ✅ **chiusa nel codice** (19 ott 2026, E15b, #301), tranne ~~E10r e~~ il Gate Manager nell'hub (E10r unita il 19 ott 2026, #308) | Modulo Events: eventi, slot RFE/RFO, booking, partecipanti, notifiche mail, voci nel calendario unico, blocco Data `eventList`, back-office Events. Nessun import. Coordinator e assistant dell'ED hanno tutte le funzioni; un dipartimento in collaborazione modifica ma **non cancella** (piano 0.77, ~~da precisare nel design~~ **precisato** nel design: `Events.Delete` solo a EC ed EAC, chi collabora ha grant con `scope: ED` e nessuno gli dà l'eliminazione, senza sfumature nell'unico handler — `09-design-m4.md` §6.3). **Design `09-design-m4.md`** (#180, deciso da Carmine il 29 set 2026, piano 1.24), **tre blocchi con un calendario solo**: **M4a** gli eventi e le prenotazioni, con l'esportazione per il Gate Manager (fasi E0–E9; E9, fuori dal repository, ~~porta il Gate Manager sull'hub e~~ spegne `ivao-booking` — **dal 18 ott 2026** senza il vecchio Gate Manager, sotto); **M4b** l'ATC e il dopo evento (E10–E15); **M4c** gli eventi in presenza (E16–E17), che non dipende da M4b e può venire prima (in coda dopo E8b). **Le fasi sono quelle di `10-piano-implementazione-m4.md`** (E0, #184, unita il 29 set 2026, piano 1.25), che divide alcune fasi del design §16 in PR più piccole: **M4a** E1 (nucleo: i tipi del calendario e l'ED sul banco; **unita il 30 set 2026**, #200, piano 1.27: `rfe`, `rfo`, `mse`, `online-day` nel seme, e il quinto personaggio del banco e2e `?as=events`, VID 999005, `IT-EC`, che riceve i permessi degli eventi dal seme dei `positionGrants` di E2; nota `2026-09-30-i-tipi-degli-eventi-e-l-ed-sul-banco`), E2 (scheletro; **unita il 1° ott 2026**, #209), **E2b** (nucleo: il permesso, non il dipartimento; **unita il 2 ott 2026**, #212), E3a (l'evento nello staff; **unita il 2 ott 2026**, #214, con i nove grant di chi collabora), E3b (la vita dell'evento: pubblicare, calendario, ricerca, file, `events-release`; **unita il 6 ott 2026**, #221), E4 (il pubblico e le rotte: `/events`, `/events/{slug}`, `events.eventList`, `evt_routes`; **unita il 6 ott 2026**, #223), **E4b** (nucleo, nuova: chi è online sugli scali di un evento, decisa da Carmine sulla #223; **unita il 7 ott 2026**, #226), E5 (gli slot pubblici e l'esportazione, `AddEventSlots`; **unita il 7 ott 2026**, #228), E6a–E6b, E7, ~~E8a (nucleo)~~ (tolta, piano 1.25), E8b, E9; **M4b** E10a–E10f (sei fasi del nucleo, **tutte unite** fra il 30 set e il 1° ott 2026: le sessioni del tracker senza VID #210, le sessioni condivise per VID #208, rating e postazioni della divisione #204, la mail a chi assegna gli award #205, la distanza fra due aeroporti #206, `Awards.Assign` con un grant #213), E11a–E11b, E12, E13a–E13b, E14a–E14b, E15a (nucleo: le prenotazioni ATC della rete; **unita il 1° ott 2026**, #207), E15b; **M4c** E16, E17. ~~**Al 2 ott 2026: 12 fasi su 29 nel repository**; … il prossimo passo è E3b.~~ **Al 6 ott 2026: 14 fasi su 29** (30 con E4b, del nucleo); le fasi del modulo che restano migrano `EventsDbContext` e vanno **in fila**; ~~il prossimo passo del modulo è E5~~. **Al 7 ott 2026: 15 fasi su 29**, più **E4b** ed **E10g** (nucleo, nata dal punto 9 di Carmine sulla #228: la versione di un contratto, `ContractVersion`; **unita il 7 ott 2026**, #230), nate dopo quel conto; ~~aperte **E10h** (nucleo: chi una riga riguarda la ritira cancellandola, #232) ed **E6a** (#233), il prossimo passo del modulo~~. **Al 10 ott 2026: 17 fasi su 29**, più E4b, E10g ed **E10h** (**unita l'8 ott 2026**, #232), del nucleo: unite **E6a** (prenotare: il server, `AddEventBookings`; 10 ott 2026, #233) ed **E6b** (prenotare: le pagine, il promemoria; 10 ott 2026, #240); il prossimo passo del modulo è **E7**. Aperte, del nucleo e di `dalberone`: E10i (#237), E10j (#239), E10k (#238), e del modulo E4c (#242). **Al 12 ott 2026: 19 fasi su 29**, più E4b, **E4c** (#242) ed **E10g–E10o**, nate dopo quel conto e unite: unite **E7** (gli slot privati; #246) ed **E8b** («Duplica», `EventsPersonalData`, il giro di M4a; #249), e del nucleo E10i (#237), E10k (#238), E10l (#250), E10m (#252), E10n (#251), E10j (#239), E10o (#254). **M4a è chiusa nel repository**: resta E9, fuori. ~~Aperte, di `dalberone`: **E16** (#255) ed **E11a** (#256).~~ **Al 16 ott 2026: 21 fasi su 29**: unite **E16** (domande e iscrizione; 14 ott, #255) ed **E11a** (postazioni e disponibilità; 14 ott, #256), e del nucleo **E10q** (il Pkcs corretto; #265). Aperte, di `dalberone`: E10p (#261), E4d (#263), E11b (#262), E12 (#268), E10s (#269); decise da scrivere E10r (issue #266) ed E17 (issue #267). **Al 17 ott 2026: 24 fasi su 29**: unite **E11b** (la proposta del roster; #262), **E12** (la pubblicazione e la cessione; #268) ed **E17** (le attività; #271) — **M4c è chiusa** —, e **E4d** (#263), **E10p** (#261), **E10s** (#269). Aperte: E10t (#277) ed E13a (#278), approvate; in scrittura E13b (#280). **Al 17 ott 2026 (piano 1.36): 25 fasi su 29**: unita **E13a** (le verifiche dopo l'evento e le statistiche; #278), e del nucleo **E10t** (le sessioni della rete con un nome neutro; #277). ~~Aperta: E13b (#283).~~ **Al 18 ott 2026 (piano 1.37): 26 fasi su 29**: unita **E13b** (i no-show, i registri e i limiti; #283), e del nucleo **E10u** (il permesso tenuto senza un ambito; #288) ed **E10v** (gli scali di una sessione della rete; #291). ~~Aperte: E14a (#289, approvata, aspetta `main`) ed E14b (#293, con le correzioni e una fase del nucleo per «questa riga ha dato un award?»); in scrittura E15b, con una fase del nucleo per il banco decisa sull'issue #294; decisa da scrivere E10r (#266).~~ **Al 18 ott 2026 (piano 1.38): 27 fasi su 29**: unita **E14a** (il PIREP di supporto, `AddSupportReports`; #289), e del nucleo **E10w** (il banco fa girare un job e dà sessioni della rete alle sue persone; #300) ed **E10x** («questa riga ha dato un award?», `AwardSignalQueries`; #299). ~~Aperte: **E14b** (#293, le regole di award, i PIREP automatici, il riepilogo) ed **E15b** (#301, l'ultima, con il rapporto di chiusura di M4);~~ **E10r** (#266) affidata a `dalberone` il 18 ott 2026. **Al 19 ott 2026 (piano 1.39): 29 fasi su 29**, **E0–E17 unite** (E8a tolta): unite **E14b** (le regole di award, i PIREP automatici, il riepilogo dei validatori, `AddAwardRules`; #293, 18 ott) ed **E15b** (la conservazione di M4b, le prenotazioni della rete accanto al roster, il giro completo di M4b; #301, 19 ott). **M4 è chiusa nel codice tranne E10r** (il toast del nucleo, #266, di `dalberone`, ~~non ancora cominciata~~ **unita il 19 ott 2026**, #308, piano 1.40) **e il Gate Manager nell'hub** (una fase nuova del modulo dal suo design, sotto), e la chiusura delle fasi fino a E15b è contata in `decisions/2026-10-17-m4-review.md`: 19 tabelle `evt_` su 17 previste in 12 migrazioni additive, una del nucleo (`ref_ivao_fras`), cinque aree e dodici permessi, quattro blocchi, sei job, zero handler, zero CRUD scritti a mano, **48 endpoint a mano** per famiglia (§16 punto 6) e **ventisette fasi del nucleo** contro sei previste, ognuna l'estensione di un meccanismo che c'era. Restano fuori E9 (i test sulla prova, il primo evento vero, lo spegnimento di `ivao-booking`, di Carmine) e i due punti della consegna (il log binario, l'operazione pianificata); **l'uscita non cambia**: `ivao-booking` si spegne dopo E9, senza il vecchio Gate Manager. **Poi**, nell'ordine di Carmine (nota `2026-10-18-il-gate-manager-nell-hub`, decisa in chat al master il 18 ott 2026): chiusi gli eventi, **i test sull'installazione di prova** — la prima prenotazione di prova di Carmine, il giro completo —, poi si decide quando andare in produzione. **La fase di test e di correzione** (nota `2026-10-18-la-fase-di-test`, decisa da Carmine in chat al master il 18 ott 2026, piano 1.39): **ognuno corregge il suo codice e prova quello dell'altro** — Carmine Eventi e Training, `dalberone` il nucleo, il sito pubblico e il CMS, i Tour e il back office generale; il master e le sessioni di Claude le prove automatiche che mancano (un giro e2e completo per modulo), la velocità, la revisione del codice per la sicurezza e la privacy, il telefono e l'accessibilità —, sull'installazione di prova, ogni giro ripetuto da coordinatore, capo di un FIR, membro e visitatore; una issue per difetto con il modello e le etichette, una PR per difetto del proprietario; **senza scadenze fisse**: si consegna sulla prova quando c'è qualcosa e c'è tempo. La sicurezza si attacca su un'istanza locale (§11.3 punto 9). Quando la fase è finita lo propone la nota (§6), da confermare con Carmine. **Dentro la fase, la revisione dei difetti di tutto il codice** (nota `2026-10-20-la-revisione-del-codice`, decisa da Carmine in chat al master il 20 ott 2026, #316, piano 1.41): dieci lotti per rischio, letti in parallelo, ogni rilievo verificato dal master, una issue con modulo e gravità o un avviso privato, corretti dal proprietario; letti tutti fra il 20 e il 21 ott 2026 (issue #317–#334), con lo stato in `docs/internal/test/revisione-del-codice.md`; **poi la produzione** su `it.ivao.aero` (nota `2026-10-18-la-produzione`). **Dal 22 ott 2026** (piano 1.44) la fase di test va
nell'ordine della nota `2026-10-22-il-piano-dopo-la-prova-dello-staff` §5, fasi 0–8, decisa da Carmine dopo la prova dello staff;
la fase 1 è unita il 23 ott (#353, #354). **Dal 23 ott 2026** (nota `2026-10-23-chi-puo-prende-la-issue`, #356, decisa da Carmine
in chat al master, piano 1.45) ~~ognuno corregge il suo codice~~ **chi può si prende la issue e la chiude**: ci si assegna la issue
prima di cominciare, una PR per difetto con «Closes #N», mai i file della PR aperta di un altro; chi prova resta diviso — Carmine
Eventi e Training, `dalberone` il nucleo, il sito e il CMS, i Tour e il back office, **`gabbosonc31`** (terzo tester, contributore) il
sito, il CMS e i Tour, di cui rivede anche il codice, il master le prove automatiche, la velocità, la sicurezza, il telefono e
l'accessibilità. **Al 26 ott 2026 la fase 2 è quasi chiusa** (#370–#373, #375, #379, #380): restano #361 e #362 (la tavolozza) e
#359 e #364 (media e collezioni); la velocità della prova è analizzata (#403) e tre tagli sono uniti (#404–#406), con il ping che la
tiene sveglia (#407, §11.3 punto 9). **Al 1° nov 2026 la fase 2 è chiusa** (#410, #411, #413, #414, piano 1.46). **La fase 3**
(l'editor) si apre con **una pagina scritta con Claude** (nota `2026-10-30-una-pagina-scritta-con-claude`, #420, in testa alla fase)
e con il design dell'editor (`12-design-editor-fase-3.md`, #421, approvato da Carmine in chat al master il 31 ott 2026, piano 1.47):
**diciassette PR nell'ordine del suo §7**, «importa da Claude» in testa; «scrivere nel blocco», la traduzione e le fasce restano nella
fase 7. **Dal 4 nov 2026 la fase 3 è cominciata**: unita la 3.0a (#449), con la pagina dello stile (#450) e gli indirizzi del sito
(#451), le due PR del nucleo nate dalla sua revisione; dal 5 nov è unita anche la 3.0b, l'import (#453), con la colonna che lo dice a chi approva (#454); **al 7 nov 2026 sono dieci su diciassette**: anche 3.1 (#457), 3.2 (#471), 3.3 (#458), 3.4 (#462), 3.5 (#472), 3.6 (#474), 3.8 (#459), 3.15 (#473); ~~restano la 3.7 e dalla 3.9 alla 3.14~~ **al 10 nov 2026 sono dodici**, con la 3.7 (#476) e la 3.9 (#479), e ~~restano dalla 3.10 alla 3.14, in fila (piano 1.52)~~ **al 13 nov 2026 sono quattordici**, con la 3.10 (#485, la larghezza dell'immagine e il tutto schermo) e la 3.11 (#487, la galleria in tre modi), e ~~restano la 3.12, la 3.13 e la 3.14, in fila (piano 1.53)~~ **al 14 nov 2026 sono quindici**, con la 3.12 (#506, la tabella incollata, importata, creata N × M e scritta in una griglia, con `rowStyle`), e ~~restano la 3.13 e la 3.14, in fila (piano 1.54)~~ **al 15 nov 2026 sono sedici**, con la 3.13 (#511, domande e risposte con titolo, numeri e un modo di aprirsi, e le etichette dei numeri), e ~~resta la 3.14; con la 3.13 unita possono partire anche le correzioni del blocco immagine che la aspettavano, #488, #376 e #377 (piano 1.55)~~ **al 16 nov 2026 sono diciassette su diciassette: la fase 3 è chiusa**, con la 3.14 (#523, la tabella delle frequenze che copia le postazioni ATC della divisione, con una migrazione additiva); sono unite anche le correzioni del blocco immagine (#525 e #528 per la #488, #529 per la #377; la #376 chiusa come fatta dalla 3.15) e, in coda dopo la #529, la #530, il form generato che riapre quello che ha salvato, di cui la 3.14 ha bisogno su una tabella già salvata (piano 1.56); Carmine ha scelto di finire la fase prima della prossima consegna (piano 1.51), che ~~**viene ora**: la 0.26.0 sulla prova, dopo che Carmine avrà rinnovato il segreto OAuth di prova, che IVAO rifiuta con `invalid_client`~~ **è fatta il 18 nov 2026**: la 0.26.0 è sulla prova (piano 1.57). **La fase 4** (gli indirizzi e la struttura del sito, §4.C e §5 riga 4 della nota del 22 ottobre) ha il suo design (`13-design-struttura-del-sito.md`, #540, approvato da Carmine in chat al master il 19 nov 2026 con le sette risposte raccomandate, piano 1.57): **cinque PR del nucleo nell'ordine del suo §7** — 4.1 le schermate dichiarate una volta, 4.2 l'albero del sito, 4.3 l'indirizzo dal titolo e lo slug solo con `Content.Approve`, 4.4 la mappa del sito, 4.5 la guida —, e la 4.6 non c'è (risposta 3). **Al 22 nov 2026 sono due su cinque**: la 4.1 (#546) e la 4.2 (#550); ~~restano la 4.3, la 4.4 e la 4.5, in quell'ordine (la 4.4 può correre accanto alla 4.3, che tocca il form della pagina come la 4.2)~~ **al 26 nov 2026 la fase 4 è chiusa, cinque su cinque** (piano 1.58): anche la 4.3 (#554, lo slug che nasce dal titolo e dopo lo cambia solo chi approva, con tre scelte decise da Carmine), la 4.4 (#555, la mappa del sito e la pagina `/site-map`, con quattro scelte decise da Carmine) e la 4.5 (#558, la guida «Come si fa una pagina»), §9.3. **La fase 7** (le cose grandi e nuove, §4.A voci 3 e 4, §4.D voce 10 e §5
riga 7 della nota del 22 ottobre) ha il suo design (`14-design-fase-7.md`, #562, approvato da Carmine in chat al master il 28 nov 2026
con le undici risposte raccomandate, «Tutte come consigli», piano 1.59), scritto dopo che la 0.27.0, con le fasi 1–4, è andata sulla
prova: **sette PR nell'ordine del suo §8**, «scrivere nel blocco» in testa — 7.1a il convertitore Markdown ↔ ProseMirror, 7.1b scrivere
nel blocco per `heading`, `text` e `callout`, 7.2 le righe brevi degli altri blocchi, 7.3 la traduzione di un campo, 7.4 «Traduci quello
che manca», 7.5a le fasce nel modello (il server), 7.5b le fasce nel disegno e nell'editor —; la 7.1a e la 7.5a possono correre accanto,
la 7.1b e la 7.5b vanno in fila (lo stesso `ContentRenderer.tsx`). **Il colore delle parole**, il quarto pezzo della riga 7, è già
fatto nella fase 3 (#474). Nessuna tabella e nessuna migrazione (§9.3, §16 punti 3 e 6). **Dall'8 dic 2026 la fase 7 è chiusa nel
codice** (piano 1.60), in **otto PR** e non sette, perché **la 7.3 è due**, il nucleo del server e il tasto, come il §8 del design
chiede dove le due metà si leggono meglio a parte: la 7.5a (#564, le fasce nel modello) e la 7.1a (#565, il convertitore) il 2 dic,
la 7.3a (#567, `Core/Translation/` e `POST /api/translate`) e la 7.3b (#568, il tasto e il viaggio per HTML) il 3, la 7.1b (#569,
scrivere nel blocco) il 4, la 7.2 (#570, le righe brevi degli altri blocchi) il 7, la 7.4 (#571, «Traduci quello che manca») e la 7.5b
(#572, le fasce nel disegno, nell'editor e nell'import) l'8; prima della 7.5a e della 7.1a il master ha aperto la 0.28.0 (#566). Due
scelte nate nelle PR le ha **decise Carmine**: «Traduci da …» chiede conferma su un campo già scritto (#568) e un testo `plain` resta un
paragrafo (#570); il resto delle deviazioni è nei «Com'è andata» del design 14 e nel §9.3, §10 e §16 punto 6. Nessuna nota nuova,
nessuna migrazione. **La fase 6** (i Tour) ha il rating minimo del pilota scelto dall'elenco (#415), i tipi di aereo di una leg scelti
dall'elenco (#416), hub e rotazioni da file (#419, nota `2026-10-28-hub-e-rotazioni-da-file`) e il design delle pagine dei tour
(`11-design-pagine-dei-tour.md`, #417, approvato il 31 ott 2026), ~~ancora senza codice~~ **dal 14 nov 2026 con il primo passo del codice** (piano 1.53): la pagina di un tour (#482, design §4, nota `2026-11-10-la-pagina-di-un-tour`, la testata nel modulo decisa da Carmine) e l'elenco dei tour (#484, design §3, nota `2026-11-10-l-elenco-dei-tour`), con la mappa delle leg che non aspetta più la mappa di base, nel nucleo (#486); **dal 21 nov 2026 con il secondo** (piano 1.57): le schermate per creare un tour, in sei passi (#543, design §5, nota `2026-11-19-i-passi-di-un-tour`), e l'anteprima della sua pagina nel passo Controllo (#544, nota `2026-11-19-l-anteprima-di-un-tour`, con un endpoint del modulo deciso da Carmine); il 22 nov la #545 chiude la #387, la nota del validatore che il pilota legge anche sul sito; il 25 nov la #556 chiude la #549 (piano 1.58, nota `2026-11-22-le-righe-del-tipo-vecchio`, decisa da Carmine, «A, eliminare»): le righe che il tipo nuovo di un tour non usa si vedono nel passo dove porta la loro voce e si eliminano. **La fase 5** (il formato della data, punto (a)
del §4.E della nota del 22 ottobre) è unita il 3 nov (#441, nota `2026-10-31-il-formato-della-data`); ~~il punto (c) resta~~ **il punto (c), il calendario libero e occupato nel selettore della data, è disegnato e nel nucleo dal 21 nov 2026** (#536, la nota decisa da Carmine, e #538, il codice; piano 1.57, §9.5): l'uso nelle date di Training ed Eventi è una fase dei moduli, di `dalberone`. **Le
correzioni della revisione**: dal 1° al 4 nov unite quelle di `dalberone` (#429–#431, #433, #435, #436) e i minori del nucleo dei lotti
1, 2, 4 e 5 (#422–#424, #440, #443); ~~restano #426, #438 e #439 di `dalberone`, #332 e i punti 2 e 7 della #319~~ il 4 nov
anche #446 (la #326: i dati della persona fuori dall'audit, il secondo pseudonimo) e #447 (la #319 punti 1, 2 e 4: chi cambia i
dipartimenti di una riga, `RowCare.Adopt`; piano 1.48); ~~restano #426, #438 e #439 di `dalberone`~~ unite il 5 e il 6 nov (piano 1.51); ~~restano #332, il punto 7 della #319,
ora sbloccato, e il punto 10 se Carmine vuole una regola nuova~~ il 12 nov anche #481 (la #332, lotto 9: gli errori detti per quello che sono, l'approvazione legata a ciò che si è letto) e #483 (la #319 punto 7, il FIR di un permesso nel bootstrap; il punto 10 senza regola nuova, Carmine): **la #319 e la #332 sono chiuse** (piano 1.53). Il 14 nov la #489 di `dalberone` chiude la #428 (`ConfirmDialog`). **Lo stesso giorno** (piano 1.54) il lotto 3 dei contenuti, #493 e #494 (gli indirizzi che si possono seguire, la pagina con figlie che non si cancella e il selettore del genitore, decise da Carmine; due scritture delle stesse righe sono un 409): **la #321 è chiusa**; il lotto 10 del web dei tour, #491 (la #334 punti 1, 2 e 4) e #507 e #508 (il punto 3: un CSV letto come il testo scritto, nel nucleo e nei tour, deciso dal master): **la #334 è chiusa**; il lotto 8 del server dei tour, #492, #495 e #496 (la #328 punti 2–11; il punto 10, il sottotour pulito con il suo contenitore, deciso da Carmine): **la #328 è chiusa**; e le issue #374 (#509, le vocali accentate dell'italiano), #384 (#501), #385 (#500, la frase generica, Carmine), #386 (#504, la mappa d'errori di zod, Carmine), #400 (#502), #402 (#505, Carmine), #442 (#497) e #498 (#503). **Il 15 nov** (piano 1.55) la #499 (#512 del nucleo, poi #514, #516 e #517 dei moduli: una sola `WriteConflicts` con due domande; la #519 aperta dopo, con il sì di Carmine), la #399 (#515 del nucleo e #520 dei tour: il primo giro dei job dopo la pagina, e il controllo dei voli che scrive la sua riga, deciso da Carmine), la #460 e la #461 (#513: il blocco del template sulle righe, deciso da Carmine, e un tasto fuori dal form). **Il 15 e il 16 nov** (piano 1.56) la #519 (#527: `WriteConflicts.Deadlock` e il test d'architettura contro le copie), la #521 (#526: nessun blocco dei tour prende un'etichetta; il plurale del riepilogo di `myTours` è un difetto ancora senza issue), la #488 (#525 e #528, decise da Carmine), la #377 (#529, decisa da Carmine) e la #376 (chiusa senza PR, decisa da Carmine; il caso Video/Embed è la #524). **Dal 16 al 22 nov** (piano 1.57) la #532 (#533, il plurale del riepilogo di `myTours`), la #524 (#537: un Video o un Embed che l'hub non incornicia ferma la pubblicazione, deciso da Carmine), la #325 (#541, il punto 7: il primo allineamento dei dati di riferimento sotto il blocco, solo i centri, deciso da Carmine; **la #325 è chiusa**) e la #387 (#545); e nel nucleo la fine di un intervallo scritta una volta, con il trattino spaziato ovunque (#542 e #547, decise da Carmine). **Dal 23 al 25 nov** (piano 1.58) la #548 (#553: la mail d'iscrizione a un evento scrive la data della fine di un turno dopo mezzanotte, con `HubDates.Interval` nel nucleo) e la #539 (#557: la pubblicazione rifiutata dice perché, con le parole del server). **Il 4 nov 2026 la
0.16.0 è sulla prova**, consegnata intera dalla 0.10.5 (il runtime era cambiato); **dal 18 nov 2026 la 0.26.0** (piano 1.57), **dal 28 nov 2026 la 0.27.0** (piano 1.59), **dal 12 dic 2026 la 0.28.1** (piano 1.61, consegnata intera: il runtime era cambiato), **dal 22 dic 2026 la 0.28.2** (piano 1.63, i soli file cambiati), **dal 25 dic 2026 la 0.28.3** (piano 1.65, i soli file cambiati), **dal 27 dic 2026 la 0.29.0** (piano 1.68, i soli file cambiati, con una migrazione); `main` è alla ~~0.17.0~~ ~~0.24.0~~ ~~0.26.0~~ ~~0.27.0~~ ~~0.28.0~~ ~~0.28.1~~ ~~0.28.2~~ ~~0.28.3~~ ~~0.29.0~~ 0.30.0 (la 0.28.0 dal 2 dic 2026, #566,
aperta dal master per la regola del piano 1.53, con la fase 7 dentro, e il suo tag senza release, fermato da un avviso di sicurezza; la 0.28.1 dall'11 dic 2026, #574; piano 1.61; la 0.28.2 dal 22 dic 2026, #580; piano 1.63; la 0.28.3 dal 24 dic 2026, #585, con la #583 dentro; piano 1.65; la 0.29.0 dal 26 dic 2026, #591, con una migrazione; piano 1.67; la 0.30.0 dal 28 dic 2026, #597, con una migrazione; piano 1.69). **E9 cambia**: ~~il Gate Manager legge le prenotazioni dall'hub con un token, provato su `prova-ponte-rfo`~~ il Gate Manager di oggi è provvisorio e **non si collega all'hub**; restano i test sulla prova e, in produzione (`it.ivao.aero`), il primo evento vero e `ivao-booking` spento con il 301. **Il Gate Manager si rifà da zero dentro l'hub, nel modulo Eventi** (la strada A, non un modulo a parte), per lo staff eventi e per chi gestisce i gate (per esempio i capi dei FIR), **dopo tutte le altre fasi di M4 e in parallelo ai test**, dal suo documento di design, ~~da approvare prima del codice: una fase nuova di M4, numerata quando il design è approvato~~ **approvato il 26 dic 2026** (`15-design-fase-8.md`, #589, piano 1.67): è la **fase 8** del piano dopo la prova dello staff, insieme al nuovo elenco degli eventi, in otto PR, 8.1–8.7 (**unite la 8.1 e la 8.2a** il 26 dic 2026, #594 e #595, piano 1.68; **la 8.2b e la 8.3** il 28 e il 29, #598 e #600, piano 1.69). **La scrivono le sessioni di Carmine**, non più `dalberone` (Carmine, 26 dic 2026, «Sì, tutto»), che se torna può riprenderne il codice. L'esportazione di E5 resta, contratto pubblico. **E8b è unita, e il buco dell'audit è chiuso** (E10n e i segni di E8b): delle condizioni qui sotto resta la prima prenotazione sulla prova. ⚠️ **Nessuna prenotazione si apre su un'installazione vera finché E8b non è unita** (la cancellazione dei dati di una persona negli eventi; deciso da Carmine sulla #233), e non prima che la prima prenotazione sull'installazione di prova abbia provato il formato del log binario (§2.5). Le fasi del nucleo corrono accanto a quelle del modulo; da E2 tutto ciò che migra `EventsDbContext` va in fila. ~~che scrive la fase **E0** con le note di §17 e delle estensioni del nucleo~~ **La fase E0 ha scritto le note delle decisioni di §17 (dieci), non quelle delle estensioni del nucleo**: ognuna la porta la sua fase del nucleo, con la forma nel codice (come A0 di M3). **La cancellazione nasce con M4a** (E8a–E8b, non in E15; decisa da Carmine in chat sulla #184), e ⚠️ **il punto 1 di E8a non serve più**: con la (c) di A12a (#187, nota `2026-09-29-la-persona-cancellata-nel-nucleo`) `ErasureTests` legge da sé i contesti di ogni modulo abilitato, quindi anche `EventsDbContext` appena il modulo è registrato; resta che **ogni fase che crea una colonna di persona `evt_` scrive la sua riga nella lista del test** (dalla prima tabella, E2), e «persona cancellata» nelle pagine e nella lista delle prenotazioni viene dal nucleo (`personName`, `col.person`, §16 punto 16). `10-…` e le note di E0 restano come sono; lo dice `HANDOFF.md`. **La scrive `dalberone`, tutta**, fasi del nucleo comprese, ognuna una PR a sé con la sua nota nuova (nota `2026-09-30-m4-al-collaboratore`, decisa da Carmine in chat il 30 set 2026, piano 1.25); il master rivede e unisce sul via di Carmine. Fuori da M4: la prenotazione automatica della postazione su IVAO, gli stand ~~e il Gate Manager dentro il sito~~ (§15 punto 12); il Gate Manager dentro l'hub è **in** M4, dopo le altre fasi (sopra) | Spegne `ivao-booking` (M4a, dopo il primo evento vero fatto sull'hub) |
| ~~**M5 — vIPI dentro l'hub**~~ **sospeso il 13 set 2026** | **Fuori dalla roadmap, senza data** (`decisions/2026-09-13-staccarsi-da-vipi.md`): l'hub linka `atc.it.ivao.aero`. Il numero M5 resta libero perché M6 non cambi nome. Testo di prima: allineamento TFM (il ramo **net10 + EF 9 + Pomelo 9** di vIPI, lavoro nel suo repository), montaggio in-process sotto `/services/vsop`, `atc.it.ivao.aero` → redirect, spegnimento di `quickoverview.ivao.it` (già confluito in vIPI). ⚠️ Fino ad allora l'indirizzo è servito **per proxy** dalla vhost che esiste: il lettore vede un sito solo da subito (decisione del 7 set 2026) | Un solo sito ATC+hub |
| **M6 — Ecosistema** | API interne per il bot Discord (il collegamento del membro è nel nucleo dal 7 nov 2026, #464; resta l'API verso il bot), iCal, prerender SEO, primi moduli opzionali se richiesti, `FORKING.md` rifinito, prima divisione pilota che forka | Prodotto divisionale |

M5 è sospeso (13 set 2026); nulla in M1–M4 ne dipendeva. **L'ordine è Tour → Training → Eventi** (deciso da Carmine il 13 set 2026 dopo il confronto con lo staff di IVAO, `decisions/2026-09-13-ordine-dei-moduli.md`); sostituisce Events → Tour → Training del 1° set 2026. Il tour resta il più avanti, con design e validatore già scritti. Per ora **nessun altro modulo** entra in roadmap. **Due staffisti in parallelo, deciso il 24 set 2026** (`decisions/2026-09-24-un-secondo-sviluppatore.md`, chiude la nota del 13 set §3.5): **M3 lo scrive `dalberone`** con il suo Claude Code, su branch del repository e una PR per fase, a partire dal design (`07-design-m3.md`, poi `08-piano-implementazione-m3.md` e `HANDOFF-M3.md`), mentre Carmine chiude M2; **che cosa entra in `main` lo decide solo Carmine**, dopo la revisione del suo Claude (`CLAUDE.md` §0). **Dal 26 set 2026** (`decisions/2026-09-26-la-sessione-master.md`) una sola sessione di Carmine, il **master**, rivede, tiene l'ordine delle PR e le unisce sul suo via, una per numero; le altre sessioni di Carmine lavorano ognuna nel suo worktree e non scrivono il piano né `HANDOFF.md`.

Ogni modulo dopo M0 riceve il proprio breve documento di design (modello dati, schermate, permessi, migrazione) prima del codice, come per M0 stesso.

---

## 14. Rischi e mitigazioni

| Rischio | Mitigazione |
|---|---|
| Login URL / redirect URL registrati su IVAO diversi da quelli configurati | Validazione all'avvio del JSON; checklist di go-live che confronta i due URL con quelli registrati; staging con URL propri registrati a parte. |
| Scope `training` non implementato lato IVAO → esiti teorici non leggibili via API | **Dal 25 set 2026** (M3): il trainee dichiara di aver superato il teorico alla richiesta, e chi approva lo controlla su IVAO; tutto dietro `ITheoryExamSource`, nel modulo, da sostituire quando l'API esporrà gli esiti (nota `2026-09-25-il-teorico-lo-dichiara-il-trainee`). L'inserimento manuale/CSV dallo staff è scartato: lo staff gli esiti non li ha. |
| Pomelo senza release per EF Core 10; vIPI in produzione su net8 che esce dal supporto il 10 nov 2026 | Hub: EF Core 9 + Pomelo 9 su runtime .NET 10. vIPI: verificare se il ramo net10 può usare EF Core 9 + Pomelo 9 (sblocca sia l'EOL sia il montaggio in-process); altrimenti attendere Pomelo 10. Decisione unica per i due progetti. |
| Migrazioni che girano da sole all'avvio senza possibilità di ripristino | Regola *additive-only / expand-contract*, test su MariaDB 11.4.10 vera in CI, finestre di consegna concordate, backup confermato prima del primo dato reale. |
| Segreti/chiavi esposti o persi via FTP (è già successo a vIPI il 24–25 ago) | Cartella `secrets/` con file dal nome non indovinabile, deny nginx verificato con `curl -I`, `hub-keys/` nel foglio "non cancellare", rotazione credenziali a ogni sospetto. |
| Tetto connessioni MariaDB condiviso con vIPI | Pool ≤ 15, `ConnectionIdleTimeout` basso, query brevi, cache in memoria per le letture calde. |
| Plesk: limiti del proxy (timeout, dimensione upload) | Niente SignalR nella prima fase (polling per live status); upload documenti con limite esplicito; test su staging Plesk fin da M0. |
| Cambi delle API/OAuth IVAO (il README avvisa di messaggi d'errore in cambiamento) | Client isolato, contratti in un solo posto, test con fixture; iscrizione ai canali dev IVAO. |
| Un solo manutentore | Documentazione nel repo, ADR per ogni decisione, CI che blocca regressioni, dipendenze minime, niente magia. |
| Forkabilità che si erode | Test "divisione XX" in CI; review checklist nel template PR. |
| GDPR (dati personali di membri, email, discord id, ore di connessione) | Minimizzazione scope, retention, export/cancellazione, privacy policy divisionale. Ogni dato IVAO in più ha uno scopo scritto: l'email per le notifiche (6 set 2026), le ore per le soglie del training (25 set 2026); la cancellazione dei dati di una persona li toglie (§16 punto 16). |
| Fonti esterne dei tour (M2) che cambiano licenza o spariscono: OpenAIP, NOAA, Navigraph per l'agente | Ognuna dietro un'interfaccia del nucleo, con «non disponibile» e mai «fallito» quando manca; la licenza di OpenAIP va letta a mano, e prima di distribuire l'agente si chiede a Navigraph per iscritto (note del 15 set 2026). |
| La mappa di base dei tour (179 MB) non caricata, o servita senza richieste parziali da Passenger | La mappa disegna leg e aeroporti su un fondo neutro; ✅ in sviluppo `/tiles/basemap.pmtiles` risponde **206 con un `ETag` forte** (T10, `PublicTourTests`), su Passenger lo dirà lo staging. ⚠️ **Le build di Protomaps durano circa una settimana**: chi rifà l'archivio passa una data recente a `tools/basemap.mjs`. |

---

## 15. Decisioni aperte ⚠️

1. ~~Quali moduli inglobare e in che ordine~~ **Deciso il 1° set 2026** (§9, §13): nucleo editoriale + `events`, `flightops`, `training` (`atc` tolto il 13 set 2026); ordine Events → Tour → Training; ~~vIPI montato appena il TFM lo consente~~ vIPI sospeso, raggiunto con un link (13 set 2026); test system sospeso.
2. ~~**vIPI nell'hub — quando e come**~~ **Sospesa il 13 set 2026** (`decisions/2026-09-13-staccarsi-da-vipi.md`): l'hub linka `atc.it.ivao.aero` e non monta vIPI; la domanda torna solo se Carmine la ripropone. **Dal 14 set 2026 i due siti condividono i dati senza copiarli** (`decisions/2026-09-14-dati-condivisi-con-vipi.md`): due database, un padrone per ogni dato, viste di sola lettura. ~~Da verificare sul server l'utente MariaDB dedicato~~ **chiuso il 27 set 2026**: il server non isola i database, ognuno legge le viste dell'altro con il suo utente e la regola la tiene il codice (`decisions/2026-09-27-i-dati-condivisi-senza-isolamento.md`). Testo di prima: il montaggio in-process è la destinazione (§9 riga 7b), il nodo è il TFM. Da verificare in vIPI: può il ramo `net10.0` di `Vipi.Infrastructure` usare EF Core 9 + Pomelo 9 invece di EF Core 10 (le 65+ migrazioni sono generate con EF 10 ma applicate anche da EF 8 — con EF 9 dovrebbero passare)? Se sì, si sblocca insieme l'EOL di net8 e il montaggio. Decidere anche il dominio finale della parte ATC (`it.ivao.aero/services/vsop` con redirect da `atc.it.ivao.aero`, o viceversa proxy).
2b. ~~Tour system e test system~~ **Deciso**: il tour system è il modulo `flightops` nel monorepo dell'hub (repo separato chiuso, design confluisce). Il test system è sospeso; se tornerà, sarà app separata (auth estratta in libreria solo allora).
2d. ~~**Storico tour**: importare i leg validati da `tours.th.ivao.aero` per le classifiche, o partire da zero come per gli eventi?~~ **Chiusa il 15 set 2026** (`05-design-m2.md` §0.2, piano 0.79): nessun import; il sistema entra in uso con la stagione 2027, e le classifiche non esistono.
2c. **Hosting dell'hub** (blocca **la seconda metà di M2**, il deploy, non il modulo Events: diviso
    il 9 set 2026 — e da quel giorno il deploy aspetta anche la persona che carica su Plesk; **dal 28 set 2026** sulla prova carica Carmine, ~~per la produzione è ancora da decidere~~ **e dal 17 ott 2026 anche in produzione**, sotto): chiedere a Ivao.It (stesse domande A9 di vIPI, già scritte): dove sta la cartella dell'hub nella sottoscrizione, se il document root può essere diverso dalla cartella dell'app, privilegi dell'utente DB, `max_allowed_packet`, `sql_mode`, backup con retention e ripristino provato, se esiste un sottodominio di staging. **Misurato il 28 set 2026** sulla prova (nota `2026-09-28-gli-header-dei-file-statici` §4 e §6.3): su Plesk `/` senza indice e `/robots.txt` arrivano all'hub, quindi l'hosting non tiene per sé nessuno dei due; **Cloudflare mette in cache `/robots.txt`**, e la cache di quell'indirizzo va svuotata quando cambia `Installation:Preview` o si toglie il file messo a mano. Quel file (`Disallow: /`) non entra mai nel pacchetto, e si toglie quando c'è la release con la strada A; **la strada A non ora** (piano 1.23, §11.3 punto 3), quindi sulla prova il file a mano resta.
    **Per la produzione, deciso da Carmine il 17 ott 2026** (nota `2026-10-18-la-produzione`, piano 1.37): **come vIPI** («noi faremo
    uguale, non possiamo fare di più»), con i fatti chiesti alla sessione master di vIPI. **Carica Carmine**, via FTP, come sulla
    prova. Sottodominio e database li crea Ivao.It (Carmine ha solo l'FTP); si chiede la disposizione della prova — cartella
    dell'app `webapp/`, document root `webapp/wwwroot` —, mentre su `atc.it.ivao.aero` il document root è la cartella dell'app.
    Dei parametri di MariaDB nessuno è scritto: `max_user_connections` si chiede, `max_allowed_packet` all'hub non pesa (gli upload
    vanno su disco, §2.5). **I lavori pianificati** con un **Worker di Cloudflare** gemello di quello di vIPI (un cron al minuto,
    perché vIPI non ha cron e `passenger_min_instances` è stato negato), che chiama `POST /api/jobs/run` con `Jobs:Token`
    (`docs/DEPLOYING.md`): **lo configura la squadra di vIPI quando il sito sarà pubblico, non ora**. **Il backup** solo
    dall'hosting (§11.3 punto 7): vIPI si salva scaricando una copia del database dal suo sito, e per l'hub Carmine l'ha escluso.
    **Il messaggio a Ivao.It** — sottodominio, database nuovo, document root, `max_user_connections`, backup con la conservazione,
    anche di `hub-keys/` e `media/` — **si manda quando il sito è pronto**, non prima; la risposta sul backup serve prima del primo
    dato reale. Resta da scrivere, non ora, il foglio di consegna della produzione in `docs/internal/deploy/`, con le due trappole
    di §11.3 punto 6.
3. **Dominio di staging** e nomi finali (`beta.it.ivao.aero`?), perché login URL e redirect URL vanno registrati su IVAO per ogni ambiente. **La prova è chiusa il 27 set 2026**: `test.it.ivao.aero`, con il suo client OAuth (§11.3 punto 8). ~~Resta da decidere il nome della produzione.~~ **Chiusa il 17 ott 2026** (Carmine, in chat al master; nota `2026-10-18-la-produzione`, piano 1.37): **la produzione è `it.ivao.aero`**, un'**installazione nuova** (la strada A) con un **database suo** e un **client OAuth IVAO suo**, registrato da Carmine come per la prova (le credenziali nel file dei segreti sul server, mai in chat). La prova `test.it.ivao.aero` **resta**, con `itivao_test`, per provare ogni consegna prima della produzione, e i suoi dati di prova non passano in produzione.
2e. **Hosting, per la prova** (27 set 2026): la prima installazione è su `test.it.ivao.aero`, con un database suo (~~`itivao_hub_test`~~ `itivao_test`, piano 1.22) sul server condiviso, separato da vIPI e dalla futura produzione (separato di nome: il server non isola i database, punto 2). Consegnata la `0.2.0`; dal 28 set 2026 girava ~~la `0.2.2`~~ la `0.2.7` (tag `v0.2.7` su `91017ba`, piano 1.23); la `0.3.0` (tag `v0.3.0` su `efe057a`, piano 1.24: i capi FIR di A11a e il campo suggerito dalla tastiera, con la **prima migrazione del nucleo dalla 0.2.0**, `AddGrantFirTeam`, additiva) non è andata da sola sulla prova. Dal 29 set 2026, 22:54 UTC, ~~gira~~ girava la `0.4.1` (piano 1.25; zip `delivery-only-104-files-0.4.1.zip`, sha256 `06e4c639d796beb076db8602f66a25e7084475435ba95ae2ddc96b33bcd0fbd2`), che porta anche la 0.3.0; la `0.4.0` è stata costruita e **saltata**. ~~La 0.4.1 ha A7 **senza** A7b: sulla prova non si assegnano training fino alla consegna dopo, la **`0.5.0`**, che il master alza prima del tag; `main` è alla 0.4.3 (#193, piano 1.26), che ci entra senza cambiare niente.~~ **Dal 30 set 2026, verso le 10:43 UTC, gira la `0.5.0`** (piano 1.27; tag `v0.5.0` su `6261ffd`, zip `delivery-only-106-files-0.5.0.zip`, sha256 `57c2775b759cd292c772a49825af207ea2dde40e40d61cf00a25dd0ecca9c8a0`, con il `config/division.json` del tag): porta la 0.4.3 e le fasi di M3 fino ad A12d, A7b compresa, quindi sulla prova **si assegnano training**; all'avvio ha applicato le **tre migrazioni del training** e seminato **tre grant di posizione** dal `division.json` del tag. I grant con motivo `training: trainer` scritti da A7, se la prova ne ha, si tolgono a mano (`HANDOFF-M3.md`, A7b). Non porta A13a–A13c, E1 né la correzione della 0.5.1 (le schede aperte che si ricaricano, §11.3 punto 1): dopo il caricamento una scheda aperta prima ha mostrato il menu nuovo con il bundle vecchio, e una ricarica forzata l'ha rimessa a posto. ~~`main` è alla **0.5.1** (#198); la prossima consegna porta anche funzioni nuove senza migrazioni, quindi è una MINOR che il master alza prima del tag.~~ **Dal 2 ott 2026, verso le 13:50 UTC, gira la `0.6.0`** (piano 1.29; tag `v0.6.0` su `4aa7e29`, zip `delivery-only-128-files-0.6.0.zip`, sha256 `0c0585ebf86e7824ba68fb0e75c79a71f46505679a4ba8c3ea8b666a4a46ef10`, con il `config/division.json` del tag): porta A13a–A13c, E1, la 0.5.1 e le fasi di M4 del piano 1.28; all'avvio le due migrazioni del nucleo e l'`Initial` degli eventi, e **21 grant di posizione**; i due grant al team di un FIR su `EventAtc.*` aspettano le postazioni di E11a. Da qui in poi le schede aperte si ricaricano da sole a ogni consegna. **Dal 18 ott 2026 gira la `0.9.0`** (piano 1.37; tag `v0.9.0` su `c4ae4c8`, una consegna parziale di 109 file, con il `config/division.json` del tag, che porta il motto e chi ha costruito il sito, §4.1). Restano da avere per iscritto da Ivao.It `max_allowed_packet`, `sql_mode`, `max_user_connections` e il backup (database, `hub-keys/`, `media/`) con un ripristino provato: **prima del primo dato reale**, cioè prima della produzione.
4. ~~Editor contenuti~~ **Deciso**: pagine a blocchi con editor a lista (§9.3); il blocco `text` usa markdown con anteprima. Prerender SEO: **no per ora** (§16.11).
5. ~~Licenza del repository pubblico~~ **Decisa il 3 set 2026**: **Apache-2.0**, copyright «2026 Carmine Granato». Nota in `docs/internal/decisions/2026-09-03-licenza.md`.
6. ~~Prefisso lingua negli URL~~ **Deciso: no per ora** (§16.11); lingua da profilo → cookie → `Accept-Language`.
7. **Accesso ai DB esistenti** (PATS, sito Blazor) per stimare le migrazioni — `ivao-booking` non serve più (nessun import). Chi mantiene PATS oggi? **Il dump di PATS c'è** (12 set 2026, fornito dal TD e tenuto fuori dal repository perché ha dati personali): si importa senza errori, ma il significato dei codici numerici sta nel codice PHP di PATS, che non abbiamo. Resta da ottenerlo, per l'archivio in sola lettura di M3 (fase A12c). **Dal 30 set 2026** (piano 1.25–1.26, rapporto `2026-09-30-m3-review`): **il codice sorgente di PATS non esiste**, c'è solo il database (Carmine sulla #187, [commento][d126d]). Il significato dei codici resta da ottenere — dalla memoria dello staff, o ricavandolo dai dati (`status`, `approved`, `type`, `outcome` di `trainingNEW`, esiti e stati di `exam.examList`) in una nota «Proposta» con una tabella codice → significato, quanto se ne è sicuri e nessun dato personale, la strada del master sulla #189 ([commento][d126e]) —, e **A12c aspetta quello e la scelta di `dalberone` di tentarla**, non presa al 30 set 2026. M3 è chiusa senza.
7b. ~~Roster completo dello staff~~ **Deciso il 2 set 2026**: non esiste un endpoint IVAO per il roster; il roster dell'hub è **chi ha fatto login almeno una volta** (§16.13).
8. **Vocabolario delle categorie documenti per dipartimento** (§9.4): da definire con ogni coordinatore prima di M1.
9. **Feed iCal e notifiche del calendario unico**: per utente con token, per dipartimento, o entrambi; e se le voci `department` devono generare mail/Discord.
10. **Contenuto del modulo `specialops`** (§9.2 riga 5): da definire con il dipartimento SO (presentazione? arruolamento con workflow? missioni/attività?). Finché non si decide, il modulo resta un segnaposto senza tabelle.
11. ~~Contratto `IModule`~~ **Confermato** (1° set 2026, §9.7); firma esatta, snapshot di `IProjectable` e registry (widget/blocchi) **scritti** in `01-design-m0.md` §3.6 e §6.
12. **Gli eventi dopo M4** (29 set 2026, design M4 §0.2, §17.2 n.3 e §17.3 n.5–6, piano 1.24):
    - **scrivere su IVAO la prenotazione della postazione** per il controllore, dal roster: Carmine la vorrebbe, ma chiede il
      token IVAO del membro con `bookings:write`, cioè il consenso a quello scope al login e un token conservato dall'hub per
      conto del membro. È un **meccanismo nuovo** (caso (c)): una nota sua, dopo M4, con la sicurezza del token davanti. In M4
      l'hub le prenotazioni di IVAO le **legge** soltanto (§10);
    - **la gestione degli stand** (anche semi-automatica, con i controlli sugli stand chiusi e su due slot allo stesso stand) **e il
      Gate Manager dentro il sito**, insieme, dopo che il modulo eventi è completo: servono i dati degli stand di ogni aeroporto,
      che oggi stanno solo nel Gate Manager. Fino ad allora lo stand di uno slot pubblico è un campo scritto dallo staff, e il Gate
      Manager resta un programma esterno che legge le prenotazioni dall'hub con un token personale (M4a). Il modello lascia la
      porta aperta: lo slot ha un'identità stabile, e l'esportazione è il contratto da cui partire.
      **Cambiata il 18 ott 2026** (Carmine, in chat al master, nota `2026-10-18-il-gate-manager-nell-hub`, piano 1.38): ~~il Gate
      Manager resta un programma esterno che legge le prenotazioni dall'hub~~ il Gate Manager di oggi è provvisorio e **non si
      collega all'hub** (E9 perde quel pezzo); **si rifà da zero dentro l'hub, nel modulo Eventi**, partendo da zero e non da ciò che
      l'app provvisoria fa, per lo staff eventi e per chi gestisce i gate (per esempio i capi dei FIR), **dopo tutte le altre fasi di
      M4 e in parallelo ai test** sulla prova, dal suo documento di design (§13 riga M4). ~~Gli stand restano una domanda di quel
      design.~~ **Risposta il 26 dic 2026** (`15-design-fase-8.md`, piano 1.67): i dati degli stand vengono dal **sector file della divisione** su
      GitHub, e lo staff ci aggiunge dimensioni, compagnie e chiusure (nota `2026-12-26-i-parcheggi-dal-sector-file`). ⚠️ Il repository
      non dichiara una licenza: Carmine lo dice all'AOD prima della fase 8.2b.

---

## 16. Meccanismi generici — decisi il 2 settembre 2026

Criterio di Carmine: **quanto meno codice possibile; un pezzo usato in due punti si scrive una volta, mai due**. Il catalogo di §9 dice *cosa* costruire; questa sezione dice *con quali pezzi generici*, perché se non nascono in M0 verranno riscritti in M1 per pagine, news, documenti, calendario, link, partner, FAQ e poi in ogni modulo. Ogni punto è deciso; le firme sono in `01-design-m0.md`.

**A. La spina dorsale che M0 deve contenere**

1. **Traduzioni**: nessuna tabella `*_translations`. Ogni campo tradotto è una colonna JSON `{ "it": …, "en": … }` mappata su un value object `Localized<T>`; un converter EF, un componente React `LocaleFields`, un validatore «tutte le lingue di `division.locales` prima di pubblicare». Si perde il FULLTEXT sul titolo (la ricerca passa da `search_index`, che ha le sue colonne per lingua).
2. **Colonne trasversali come interfacce**: `IOwnedByDepartment`, `IVisible`, `IPublishable`, `IAuditable`. Un `SaveChangesInterceptor` compila audit e timestamp; un global query filter applica `visibility` all'utente corrente; **un solo** authorization handler confronta posizioni ∪ grant dell'utente con l'`owner_department` della risorsa. Nessun modulo riscrive «può modificare questa riga?». **Dal 16 set 2026** (piano 0.79) lo stesso handler conosce anche lo **scope per risorsa** di un grant (`IHasResourceScope`), l'**interessato** a cui una riga nega dei permessi (`IHasStakeholder`) e i **partecipanti** a cui ne concede la lettura e la risposta (`IHasParticipants`): tre relazioni della riga, nessun ramo che nomina un modulo. **Un'eccezione dichiarata, di M3** (nota `2026-09-25-le-note-riservate-e-il-trainee`): l'handler decide **se** una riga si legge, non **quali campi**; la risposta dello staff su un training toglie le note riservate quando chi legge è il trainee della riga, in una funzione sola del modulo e con il suo test d'integrazione. Il rapporto di chiusura di M3 la conta accanto agli endpoint scritti a mano (punto 6). **Contata alla chiusura di M3** (30 set 2026, `decisions/2026-09-30-m3-review.md`, piano 1.26): **una**, com'è nata — una funzione (`ReservedFields.For`), un chiamante (`StaffTrainings.PageAsync`), due endpoint (la pagina di un training e il percorso di un trainee), tre campi (il commento riservato del report, la nota riservata di ogni voce della scheda, gli appunti interni di ogni sessione), due test d'integrazione che elencano i campi tolti. Resta fuori quello che la nota dice: l'audit del nucleo ricopia i valori scritti, e un trainee con `Audit.View` li leggerebbe da lì. **Dal 25 set 2026** (M3, A3, nota `2026-09-25-i-permessi-alternativi-e-la-creazione`) la rete dell'interceptor accetta **più** permessi alternativi dichiarati dall'entità (`[AlsoWrittenWith]` ripetibile), ognuno con lo scope della riga, mai per l'interessato e senza spostare la riga; uno segnato **`AlsoOnCreation`** vale anche alla creazione, senza scope e su almeno un dipartimento della riga; l'eliminazione resta di `Edit`. **Dal 27 set 2026** (M3, A3b, nota `2026-09-26-le-righe-affidate-a-chi-scrive`) una quarta relazione della riga, **a chi è affidata** (`IHasAssignee`, un VID solo): un permesso segnato **`OnlyForAssignee`** nel catalogo raggiunge solo le righe affidate a chi lo chiede, e sulle altre conta come `{Area}.Edit`, nell'unico handler come nel guardiano; senza una riga la domanda resta «ce l'ha da qualche parte?». Nel guardiano chi ha la riga non la passa a un altro e non prende quella di un altro, alla creazione la riga nuova è affidata a chi la crea, e **`AlsoOnDeletion`** su un'alternativa segnata la lascia eliminare solo a chi ce l'ha. Mai su un permesso che legge; l'hub rifiuta all'avvio `AlsoOnDeletion` su un permesso non segnato e un permesso segnato su un'entità che non dice a chi è affidata. **Dal 30 set 2026** (0.4.3, #193, nota `2026-09-30-il-controllo-all-avvio-rinforzato`, piano 1.26) **l'avvio rifiuta sei cose**, perché handler e guardiano rispondano uguale sulla stessa riga: quelle due; un permesso segnato il cui `Edit` di ripiego non è l'`Edit` dell'area dell'entità (`[PermissionArea]` o il nome del `DbSet`, come la chiede il guardiano); `OnlyForAssignee` sull'`Edit` di un'area (nel costruttore del catalogo, accanto a «la `View` non è mai segnata»); un'alternativa segnata su un'entità che non è `IOwnedByDepartment`; un'entità `IHasStakeholder` il cui permesso segnato non è `DeniedToStakeholder`. **Dal 28 set 2026** (M3, A11a, nota `2026-09-27-i-capi-fir-sul-loro-fir`, piano 1.24) **il FIR della riga** (`IHasFir`) è una coordinata di «tenuto sulla riga», accanto al dipartimento e allo scope: un permesso che porta un FIR — quello dato al team di un FIR con `firStaffScope: own` (§4.1, §6.3) — raggiunge solo le righe `IHasFir` con quel FIR, e nessuna riga senza FIR. Vale nell'unico handler (anche per il ripiego di A3b su `{Area}.Edit`) e nel guardiano: ogni domanda porta il FIR della riga, nei tre rami delle alternative, e una riga che cambia FIR chiede `Edit` sul FIR di prima e su quello di dopo, come una che cambia dipartimento; nessuna alternativa la sposta. Dove l'handler chiede `HasAny` (la domanda senza riga, le righe condivise in lettura) il permesso conta come ogni altro. Chi tiene un permesso sul suo dipartimento, per posizione o per un grant a un VID, non è mai fermato dal FIR. **Dal 1° ott 2026** (M4, E2b ed E10f, §6.3) un permesso può essere tenuto **da fuori** (`EffectivePermission.FromOutside`: un grant a una posizione su un altro dipartimento, al team di un FIR con `all`, o di un permesso globale concedibile): nell'unico handler e nel guardiano vale come ogni altro, e toglie soltanto il dipartimento dai claim `dept`, cioè da ciò che chi lo tiene vede come membro del dipartimento. **Dal 7 ott 2026** (M4, E10h, nota `2026-10-07-il-ritiro-di-chi-ha-mandato-la-riga`, decisa da Carmine sulla #232, piano 1.32) una riga `ISubmittedByMembers` e `IHasStakeholder` la cui entità lo dice (**`[WithdrawnByStakeholder]`**) la **cancella** anche il membro che ne è l'interessato, com'era caricata, e nessun altro senza `{Area}.Edit` (o un'alternativa `AlsoOnDeletion`); senza il segno, cancellarla resta del dipartimento. Come per la modifica di T11 il guardiano legge i valori originali del tracker: **l'endpoint deve caricare la riga; uno stub passa** (un limite accettato e scritto). **L'avvio rifiuta sette cose**: le sei della 0.4.3 e il segno su un'entità che non è insieme `IOwnedByDepartment`, `ISubmittedByMembers` e `IHasStakeholder`. Il segno **mai su una riga su cui lo staff decide qualcosa del membro** — cancellarla cancellerebbe la decisione; il guardiano non sa né lo stato né l'ora, e fino a quando un membro si ritira lo dice l'endpoint del modulo —, e **la nota di ogni fase che mette il segno dice perché la sua riga non porta decisioni**: una frase nel riassunto del segno, non un rifiuto all'avvio, perché il catalogo conosce i permessi per area e non per entità. **Dal 9 ott 2026** (M4, E10i, nota `2026-10-09-il-grant-su-una-riga-scrive-la-sua-riga`, #237, decisa da Carmine sulla issue #235 e sulla #237) il guardiano chiede `{Area}.Edit` come l'unico handler, **con lo scope della riga** (`IHasResourceScope`): in modifica, all'eliminazione (la riga com'era) e alla creazione (lo scope con cui la riga nuova risponde). Un grant su una riga scrive quella riga e quelle che rispondono con il suo scope, e le crea — un grant su un evento ne crea gli slot e le rotte —, mai un'altra riga come lei, perché lo scope proprio di una riga nuova è costruito sulla chiave che il database non ha ancora dato. Si regge su due condizioni: **un grant si scrive su una riga che esiste** («mai un evento nuovo» è una convenzione accettata da Carmine, senza controllo sulla chiave), e **lo scope proprio di una riga si costruisce sulla sua chiave**, dalle sole colonne mappate. Le alternative `AlsoOnCreation` chiedono la creazione allo stesso modo («senza scope» di A3 non vale più); una riga che cambia scope chiede `Edit` sui due scope, come fra dipartimenti e FIR, e nessuna alternativa la sposta. Lo scope di prima si legge dai valori originali del tracker: **uno stub mai letto è creduto com'è scritto, scope compreso**, il limite di E10h, e l'endpoint carica la riga che scrive. **Dal 17 ott 2026** (M4, E10u, #288, nota `2026-10-17-il-permesso-senza-ambito`, sopra la (b) di Carmine sulla #283, piano 1.37): accanto a «può farlo, in generale» (`HasAny`) c'è la domanda **«lo tiene senza un ambito su una riga?»**, `ICurrentUser.HasUnscoped` / `PermissionSet.HasUnscoped`: sì per lo staff di un dipartimento, un grant su un dipartimento o su tutti, un grant a una posizione (anche da fuori), un team di FIR (con `own` o con `all`), un permesso globale, l'HQ e il super amministratore; **no per un grant su una riga** o su un evento, e per la `View` che il suo `Edit` porta sulla stessa riga. Guarda solo `ResourceScope`, mai il FIR né il segno «da fuori», che restano del motore delle liste e dell'handler; un lettore del cookie che non conosce i segni legge chiuso. **L'unico handler non cambia**: la domanda senza riga resta `HasAny`, e una lettura di tutta la divisione chiede `HasUnscoped` da sé e risponde 403 (i registri di E13b). **Dal 21 ott 2026** (nota `2026-10-21-il-grant-su-una-riga-elenca-le-sue-righe`, #343, decisa da Carmine, piano 1.42) **un grant su una riga non dà il dipartimento** (`dept`), come un permesso su un FIR o da fuori: né al filtro globale di visibilità né al bootstrap. Nella lista generata apre **le righe del suo ambito** — quelle a cui l'unico handler direbbe sì —, lette in memoria fra le candidate e ristrette in SQL per chiave; su un'entità senza scope non apre righe (403 a chi ha solo quello). Una risorsa dichiara `CrudOptions.ReadableAcrossScopes` quando chi legge su una riga deve leggere il dipartimento intero: solo la coda della validazione dei tour (design M2 §4.1). La nota `2026-10-09-il-grant-su-una-riga-scrive-la-sua-riga` §3.5 («la lista … resta quella di oggi») non vale più. **Dal 4 nov 2026** (piano 1.48, #446 e #447, i minori della revisione, issue #326 e #319): **`[NotAudited]` tiene una colonna anche fuori dalle copie dell'audit** (nota `2026-11-04-i-dati-della-persona-fuori-dall-audit`): `HubSaveChangesInterceptor.Serialize` la salta nel prima e nel dopo di ogni riga, creata, cambiata o cancellata, e resta vero che un salvataggio che cambia solo colonne così non è un cambiamento della riga; un attributo solo, mai un secondo segno per la stessa domanda. **Dal 5 nov 2026** (piano 1.50, #454, nota `2026-11-04-la-bozza-che-viene-da-un-file`) una colonna così sta fuori anche dai nomi che l'autosalvataggio scrive nell'audit (`ChangedColumns`), non solo dalle copie. **Una cancellazione si giudica sui dipartimenti com'erano caricati**, come lo scope e il FIR (issue #319 punto 1). **Chi sposta una riga fra dipartimenti** (nota `2026-11-04-chi-cambia-i-dipartimenti-di-una-riga`, decisa da Carmine, [risposta][d148c] e [risposta][d148d]): restano il permesso su uno dei dipartimenti di prima e su uno di dopo; in più, chi non ha il **dipartimento base** della riga (il suo `OwnerDepartment` com'era caricato) intero — un grant su una riga, da fuori o di una squadra di un FIR non lo danno — chiede il permesso su **ogni** dipartimento aggiunto, con lo scope e il FIR della riga com'è scritta, e su ogni dipartimento tolto, con quelli di com'era (`RequireOnEveryDepartmentChanged`). Le eccezioni del membro sulla sua riga e del partecipante vogliono la riga ferma del tutto: dipartimenti, scope e FIR (punto 4). **La cura presa dal genitore** (nota `2026-11-05-la-cura-che-una-riga-prende-dal-genitore`, caso (c), decisa da Carmine, la (A), [risposta][d148e]): una riga figlia che prende dipartimento e cura dal genitore li prende con **`RowCare.Adopt`** (`Core/Data/RowCare.cs`), come valori salvati — correnti e originali, segnati cambiati se la tabella tiene una copia vecchia —, così il guardiano, che non cambia, la giudica sul genitore com'è ora e mai su un dipartimento messo da chi scrive; lo usano `EventChildren.AdoptAsync` e `TourChildren.AdoptAsync`. Il «prima» dell'audit di una riga adottata mostra la cura del genitore, non la copia vecchia. **Il superadmin e chi ha interesse, nessuna regola nuova** (issue #319 punto 10, **deciso da Carmine** in chat al master il 10 nov 2026, «Sì, nessuna regola», [riportato sulla issue](https://github.com/SkyMistery/Ivao-Italy-Hub/issues/319#issuecomment-6781155833)): il guardiano continua a lasciar passare un superadmin prima del controllo di chi ha interesse, perché non sa per quale permesso è una scrittura e non distingue chi decide la propria riga da chi la modifica; lo sa solo l'unico handler, che rifiuta già prima chi ha interesse (`HubAuthorization.IsAllowed`, `DeniedToStakeholder`, che vale anche per il superadmin).
3. **Grammatica dei permessi**: `<Area>.<Azione>` (`Content.Edit`, `Content.ManageTemplates`, `Content.Approve` — dal 13 set 2026, Director e Web ovunque più i grant, §9.3 —, `Events.Manage`, `Training.Assign`…) con lo scope di dipartimento **implicito** dalla risorsa. I moduli aggiungono nomi al catalogo, non handler. Fanno eccezione i permessi senza risorsa dipartimentale (`Permissions.Manage`, `Awards.Assign` configurato per divisione). **Deciso il 28 nov 2026** (design `14-design-fase-7.md` §4.3, la risposta (c) di Carmine alla domanda 6, [il commento](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/562#issuecomment-7245354426), piano 1.59; ~~nel codice con la 7.3~~ **nel codice dal 3 dic 2026**, la 7.3a, #567, piano 1.60: `CorePermissions.ContentTranslate`, di dipartimento, e le tre righe di `RolePermissionMatrix` per coordinator, assistant e advisor; `RolePermissionMatrixTests` le tiene, e l'endpoint lo chiede con la policy del catalogo alla porta): **`Content.Translate`**, chi può chiedere una traduzione, è un permesso **di dipartimento** di `CorePermissions`, tenuto come `Content.Edit` nella matrice dei livelli (`RolePermissionMatrix`, accanto a `Content.Edit` per coordinator, assistant e advisor): lo staff che scrive lo ha dalla sua posizione, chiunque altro lo riceve con un grant come ogni permesso di dipartimento, HQ e Web lo raggiungono su ogni dipartimento, il superadmin sempre. L'endpoint lo chiede con **`ICurrentUser.HasAny`**, senza una riga in mano, e **il suo dipartimento non restringe niente** (una traduzione non ha una riga: chi lo ha su uno lo usa ovunque), detto anche nel commento del catalogo. Non è una seconda eccezione di `GrantableAlthoughGlobal` (resta solo `Awards.Assign`) né un'autorizzazione con `IsStaff`: `PermissionCatalog`, `config/division.json` e `CLAUDE.md` §2 non cambiano.
4. **Proiezioni via `IProjectable`**: calendario, indice di ricerca e segnalazioni award sono proiezioni dello stesso interceptor, upsert con `source_module`+`source_id` **nella stessa transazione** del salvataggio. Niente MediatR (licenza commerciale dal 2025), niente bus, niente job di riconciliazione. Eventi asincroni solo per le notifiche. **Dal 16 set 2026** (piano 0.79, M2) le proiezioni sono cinque: ricerca, calendario (**più voci per riga**), segnalazioni award, **usi dei file con scadenza** (riscritti per intero come ricerca e calendario) e **apertura di un filo di contatti** (una volta sola, come l'award); e da T4 valgono anche nei contesti dei moduli (§9.7) — **fatto il 16 set 2026** (T4a, piano 0.81). Una riga non pubblicata tiene solo i suoi usi dei file. **Dal 16 set 2026** (T4b, piano 0.82) la segnalazione award porta anche l'award che la riga propone. **Dal 16 set 2026** (T6a, piano
0.84) `Project()` sa che ore sono (`ProjectionContext.Clock`), e una riga la cui proiezione cambia con il tempo si **riproietta senza
essere scritta** con `ProjectionRefresh`: l'unico che lo fa è il job del rilascio dei tour, eccezione dichiarata a «niente job di
riconciliazione» (nota `2026-09-16-i-tour-nel-back-office`). **Dal 18 ott 2026** (M4, E10x, #299, nota
`2026-10-18-un-segnale-diventato-award`, piano 1.38) **se il segnale di una riga sorgente è diventato un award lo dice il nucleo**,
`AwardSignalQueries.AssignedAsync(context, sourceModule, sourceIds)` (`Core/Content/`): i source id con un segnale `Handled`, sul
contesto di chi chiama perché il lock viva nella sua transazione; dentro una transazione una sola `SELECT … FOR UPDATE` su tutte le righe
del segnale di quelle sorgenti, da chiamare sotto READ COMMITTED (sotto REPEATABLE READ i lock sui buchi possono dare un deadlock), fuori
una lettura semplice. «Diventato award» è `Handled`, anche dopo un'assegnazione cancellata dal registro (la (A) di Carmine sulla #299).
Mai una query del modulo su `cms_award_signals` per questa domanda; `TourRetentionJob` ne fa un'altra e resta com'è.
**Dal 21 ott 2026** (nota `2026-10-21-il-pubblico-legge-la-versione`, #339, piano 1.42) una proiezione può essere fatta anche di
**un'altra riga** del contesto (`IProjectsFromAnotherRow`), che l'interceptor legge per chiave prima di proiettare: la ricerca di un
contenuto è la sua **versione pubblicata**, e non cambia finché non si pubblica di nuovo; una riga con una versione sua è pubblicata
quando ne ha una (`IPublishedAsVersion`), qualunque cosa faccia la sua bozza.
5. **Un solo documento a sezioni** (§9.3): editor, renderer e registry dei blocchi unici per pagine, news, documenti e per i corpi testuali dei moduli. Schema **solo** in TypeScript/zod; il backend tratta il JSON come opaco (`schema_version` + dimensione), estrae il testo per la ricerca con un walker generico delle stringhe; sanitizzazione markdown/`embed` (allowlist host) in un solo componente. **Dal 31 ott 2026** (0.15.0, #414, nota `2026-10-28-il-pubblico-di-un-blocco`, piano 1.46) il descrittore C# di un blocco dice anche **il suo pubblico** (`Audience`, accanto a `AlwaysLive` e `SharedFor`), dichiarato una volta nella metà C# e pubblicato da `/api/me` (punto 7): il salvataggio rifiuta un blocco più stretto della visibilità della riga, la tavolozza lo spegne (§9.3). **Deciso il 31 ott 2026** (nota `2026-10-30-una-pagina-scritta-con-claude`, #420, codice in testa alla fase 3): le istruzioni per un assistente che scrive un corpo sono **composte**, mai scritte a mano, come le linee guida dell'interattivo — dal registro dei blocchi (JSON Schema dagli schemi zod, l'`example` di ogni registrazione, la frase `blocks.<tipo>.about` nei file di lingua, che ogni blocco ha e un test controlla), da un file fisso del nucleo e dalla pagina dello stile della divisione, una riga del CMS. **Dal 10 nov 2026** (#479, piano 1.52, nota `2026-11-10-l-allineamento-nella-busta`): una registrazione dichiara se il blocco si allinea (`BlockRegistration.alignable`), e allora il blocco non ha un `align` suo fra le proprietà (`blocks/align.test.tsx` lo controlla su ogni blocco registrato, moduli compresi). L'allineamento lo disegna un involucro solo del renderer, in `BlockView`: il testo, un pezzo più stretto della colonna, una riga `flex` che lo segue perché lo dice con `data-align-row`, il pallino di un elenco accanto alle parole. A sinistra non c'è nessun involucro, quindi una pagina che non sceglie niente si disegna com'era. **Dal 15 nov 2026** (la 3.13, #511, piano 1.55, nota `2026-11-14-domande-e-risposte-e-le-etichette` §3, un caso (b) **scelto dal master** nella revisione e fatto dentro la PR) **la richiesta dal vivo di un blocco di dati porta la domanda, non le parole**: `questionOf(schema, props)` (`web/src/blocks/data.ts`) toglie dalle `props` i campi che lo schema zod del blocco segna `localized`, anche dentro le voci di un elenco, e lascia il resto dov'era e nello stesso ordine; `DataBlockView` chiede con quella, sull'indirizzo e sulla chiave della cache. Nessuna dichiarazione nuova nella registrazione: le parole di un blocco le dice già il suo schema, e nessun fornitore ne legge una (una parola che servisse alla domanda sarebbe un campo non tradotto). **Un blocco senza parole chiede quello che chiedeva**, con le stesse `props`, quindi le pagine pubbliche tengono indirizzo e chiave; oggi la funzione toglie qualcosa solo a `stats` e `networkStats`. **La cattura `frozen` alla pubblicazione non cambia**: la fa il server dalle `props` intere. ⚠️ Una richiesta che chiama `blockDataQuery` da sé con `props` che hanno parole (le liste pubbliche dividono la chiave con il blocco che disegnano) chiede anche lei con `questionOf`. **Dal 15 nov 2026** (#525, issue #488, piano 1.56, nota `2026-11-15-un-documento-al-posto-di-una-foto`) **ogni `mediaId` di un corpo è una foto**: lo sfondo di una sezione e i campi dei blocchi che nominano un file (`hero`, `image`, `cardGrid.cards[]`, `gallery.images[]`, `logoGrid.items[]`, `testimonial`; i blocchi dei moduli non ne nominano). Il server li trova con `BlockDocumentWalker.MediaReferences`, la convenzione `mediaId` che c'era già, e alla pubblicazione chiede che il loro tipo sia `image/*` (§9.3), senza leggere altro delle `props`: la regola è «un file nominato nel corpo si disegna come foto», non uno schema copiato. ⚠️ **Un blocco che vorrà nominare un documento da scaricare dentro il corpo** rompe la convenzione e dovrà dichiararlo; come (un nome di campo diverso da `mediaId`, o un fatto del tipo di blocco) è una domanda nuova.
6. **Un solo motore di back-office**: lista generica su `DataTable` Atmosphere guidata da una configurazione di colonne + form generato dallo schema zod (lo stesso dei blocchi) anche per le entità; lato server un helper `MapCrud<TEntity, TDto>` che porta già la policy di dipartimento. **Dal 16 set 2026** (T4a, piano 0.81) una lista può mappare **una pagina di righe in una volta** (`CrudOptions.ToListPage`) quando la riga mostra un fatto di altre tabelle — il primo è la data di eliminazione di un file — con una query per pagina, mai una per riga. **Dal 5 nov 2026** (#438, nota `2026-11-01-le-azioni-di-un-evento-dal-server`) `CrudOptions.ToDetailPage` fa lo stesso per il dettaglio, con i servizi della richiesta, per la lettura, la creazione e la modifica; nessuna regola nuova. **Dal 16 set 2026** (T6a, piano 0.84) una risorsa può chiedere per l'eliminazione una
policy **in più** di quella di scrittura (`CrudOptions.DeletePolicy`): chi modifica un tour non è per forza chi lo elimina. **Dal 23 ott 2026** (#353, nota `2026-10-23-la-storia-delle-versioni`, piano 1.44) il CMS ha **una lettura scritta a mano in più**, `/api/content/{id}/versions`, la storia delle versioni. Regola: **valida
il server, il client mostra** i `ProblemDetails` campo per campo. **Dal 14 nov 2026** (#504, piano 1.54, nota
`2026-11-14-le-parole-dei-controlli-del-browser`, issue #386; decisa da Carmine sulla issue, «[Sì, la A](https://github.com/SkyMistery/Ivao-Italy-Hub/issues/386#issuecomment-6875853798)»
e «[No, a tutta l'app](https://github.com/SkyMistery/Ivao-Italy-Hub/issues/386#issuecomment-6875960000)») **il browser dice le parole
del server** anche quando controlla lui lo schema: **una mappa d'errori di zod del nucleo**, `web/src/shared/forms/zodWords.ts`
(`speakTheServersWords`), data una volta all'avvio della SPA (`z.config({ customError })` in `main.tsx`), risolta nella lingua sullo
schermo quando il controllo gira: un testo troppo lungo è `errors.text.tooLong`, un valore assente o un testo o elenco vuoto sotto un
minimo di uno `errors.required`, tutto il resto la chiave nuova `errors.invalid`. **Mai messaggi scritti negli schemi, mai una seconda
copia delle regole**; vale per ogni lettura di zod del browser, non solo per il form generato, e cambia solo le parole, mai l'esito
(un `.catch` di `validateSearch` legge lo stesso indirizzo). ⚠️ Il dettaglio tecnico sotto un problema dell'import da Claude è ora la
frase della mappa, non più l'inglese di zod: meno preciso per chi corregge il file; se deve restare tecnico, è una scelta a parte. **La risposta a un rifiuto la scrive sempre `CrudProblems`**, da un
validatore o, **dal 27 set 2026** (piano 1.17, nota `2026-09-27-i-rifiuti-di-un-form-nel-nucleo`), da **`Refusals`**
(`Core/Data/Crud/`): il solo modo in cui un verbo che non è un form su una riga raccoglie a mano i suoi rifiuti campo per campo, le
lingue mancanti comprese. Nessun modulo si scrive la sua classe dei rifiuti. **L'unica eccezione dichiarata** è l'editor delle leg dei tour (M2, T7a, piano 0.85): una tabella dove ogni riga si salva da sola e inserire o togliere rinumera le altre, con sei verbi scritti a mano anche lato server (nota `2026-09-18-le-leg-dei-tour`), otto con l'import (T8). **Misurato alla chiusura di M2** (piano 1.12, `decisions/2026-09-25-m2-review.md`): **zero CRUD scritti a mano non dichiarati**; i 42 endpoint a mano del modulo e i 13 del nucleo sono contati **per famiglia** — l'eccezione, verbi di stato su una risorsa del motore, letture composte, il flusso del pilota, il contratto dell'agente, i validatori sui grant — e ognuno ha la sua decisione scritta. **Da M2 la metrica è questa** (Carmine, 25 set 2026, nota `2026-09-25-le-rifiniture-di-m2`, domanda 5), e sostituisce il «verbi a mano appesi a un gruppo `MapCrud`» di M1 (changelog 0.45), che misurava bene un sito editoriale e male un flusso di lavoro: il rapporto di chiusura di ogni milestone porta **(1) CRUD scritti a mano non dichiarati: 0**; **(2) eccezioni dichiarate: al più una per milestone**, ognuna decisa prima del codice con la sua nota; **(3) gli endpoint scritti a mano contati per famiglia** — eccezione dichiarata, verbi di stato o d'azione su una risorsa del motore, letture composte accanto al motore, flusso di un membro, contratto di un programma esterno, verbi su righe del nucleo, fuori da ogni risorsa — **ognuno con la decisione che l'ha voluto**. Un endpoint che non trova la sua famiglia, o la sua decisione, è il difetto da cercare. **Misurato alla chiusura di M3** (30 set 2026, piano 1.26, `decisions/2026-09-30-m3-review.md`): **CRUD scritti a mano non dichiarati: 0**; **eccezioni dichiarate: 0**; **26 endpoint a mano del modulo** — 11 verbi di stato o d'azione su una risorsa del motore (i passi del training e «togli il ban»), 10 letture composte accanto al motore (tre pubbliche), 5 del flusso del trainee (`/api/training/mine`) — accanto a **4 risorse `MapCrud`**; **0 endpoint nuovi del nucleo**. Un flusso di lavoro pesante quanto i tour ne ha chiesti 26 contro 42, ognuno con la sua famiglia e la sua decisione. **Misurato alla chiusura di M4** (19 ott 2026, piano 1.39, `decisions/2026-10-17-m4-review.md`, contato sul codice di E15b, #301): **CRUD scritti a mano non dichiarati: 0**; **eccezioni dichiarate: 0**; **48 endpoint a mano del modulo** — 14 verbi di stato o d'azione su una risorsa del motore (l'evento, i suoi slot, una prenotazione, un'iscrizione, una cessione, un turno, un PIREP), 14 letture composte accanto al motore (due pubbliche; le otto dell'ATC accettate da Carmine, l'ottava con E15b), 19 del flusso del membro (`/api/events/mine`), 1 contratto di un programma esterno (l'esportazione delle prenotazioni, che dal 18 ott 2026 non ha più il suo primo cliente) — accanto a **15 risorse `MapCrud`** (9 che si scrivono, 6 in sola lettura); **2 endpoint del nucleo** allo stesso indirizzo (`POST` e `GET /api/jobs/run`, E10j), e **3 del banco**, solo nell'ambiente `E2E` (`POST /e2e/jobs/{name}`, `PUT` e `DELETE /e2e/sessions/{vid}`, E10w). Il modulo più largo, tre flussi e un contratto esterno, ne ha chiesti 48 contro i 42 dei tour e i 26 del training: **la metrica per famiglia regge al terzo modulo**, nessun endpoint senza la sua famiglia né senza la decisione che l'ha voluto. **Dal 28 set 2026** (nota `2026-09-28-la-diagnostica-della-richiesta`, piano 1.22) il nucleo ha un endpoint a mano in più, di sola lettura e senza righe dietro: `GET /api/admin/diagnostics/request`, fra i verbi del nucleo **fuori da ogni risorsa**, alla voce **amministrazione del sistema, riservata al super amministratore**, accanto a `/api/admin/superadmins` (M0, appena fuori dal motore); **dal 16 ott 2026** (0.8.0, nota `2026-10-16-la-prova-dei-collegamenti`, piano 1.36) un altro alla stessa voce, `POST /api/admin/diagnostics/connections`, la prova dei collegamenti, di sola lettura, accanto a `/api/admin/diagnostics/request` (§11.3 punto 5). **M4, E3a** (#214, 1° ott 2026): due endpoint a mano accanto al CRUD dell'evento — il verbo **«annulla»** (`Events.Edit`, con una nota tradotta) e **una lettura**, `GET /api/events/kind-presets` (`Events.Edit`): che cosa preimposta ogni tipo a chi scrive eventi, perché l'endpoint delle impostazioni del nucleo apre solo a chi le gestisce. È uno **scostamento accettato** dal design M4 §7.2 («gli endpoint a mano sono verbi»), deciso da Carmine (nota `2026-10-01-la-lettura-dei-preset-dei-tipi`). **M4, E3b ed E4** (#221, #223, 6 ott 2026): il verbo **«pubblica»** (`POST /api/events/events/{id}/publish`, `Events.Edit`, con i rifiuti di `Refusals`) e **una seconda lettura accettata**, la pagina pubblica di un evento, `GET /api/events/public/{slug}`, anonima, come quella dei tour (nota `2026-10-06-il-pubblico-degli-eventi` §4, decisa da Carmine sulla #223); le rotte del FOD sono una risorsa `MapCrud`. **M4, E5** (#228, 7 ott 2026): tre endpoint a mano, tutti verbi che il design nomina (§7.2, §7.4) — **«carica»** la tabella degli slot (`POST /api/events/events/{id}/slots/load`, `EventBookings.Edit` sull'evento, tutto o niente, i rifiuti per riga con `Refusals`), **«elimina i liberi»**, e **l'esportazione** per il Gate Manager (`GET /api/events/{slug}/bookings/export`, il contratto di un programma esterno, come l'agente dei tour); nessuna lettura nuova, e gli slot sono una risorsa `MapCrud`. **M4, E6a ed E6b** (#233, #240, 10 ott 2026): cinque endpoint a mano in E6a, tutti verbi che il design nomina (§7.2) — quattro del **flusso di un membro** sotto `/api/events/mine/bookings` (leggere le proprie, prenotare, prenotare la rotazione intera, ritirare) e un **verbo d'azione** dello staff su una prenotazione, **«togli»** (`POST /api/events/bookings/{id}/remove`, `EventBookings.Edit` sulla riga, con un motivo) —; **E6b non ne aggiunge**: la scheda «Prenotazioni» dello staff è una risorsa `MapCrud` in sola lettura, e `events.myEvents` un fornitore di blocchi Data. **M4, E7 ed E8b** (#246, #249, 12 ott 2026): due endpoint a mano in E7, verbi che il design nomina (§7.2) — `POST /api/events/events/{id}/slots/generate`, «genera gli slot privati», e `POST /api/events/mine/bookings/private`, nel flusso del membro —, e uno in E8b, `POST /api/events/events/{id}/duplicate` (§2.3-bis, «un solo endpoint»); la cancellazione non ne ha di suoi, è quella del nucleo. **Il nucleo, E10j** (#239): `POST` e `GET /api/jobs/run`, fra i verbi del nucleo **fuori da ogni risorsa**, con il token dell'installazione e nessun utente (§11.3 punto 6).
   Quando una risorsa non rientra, si estende `CrudOptions` e mai il motore con un ramo che la nomina: oggi può dire che una riga si scrive solo con un permesso in più (`ExtraWritePolicy`), che non ha una create JSON (`MapCreate`), che cosa significa cancellarla (`Delete`), che accetta un filtro che è una domanda invece di un confronto su una colonna (`CustomFilters`) e — **dal 21 set 2026** (T7b, piano 0.86) — che cosa una riga prende da un'altra prima che il suo permesso venga chiesto (`BeforeAuthorize`: le righe figlie di un tour ne prendono la cura, nota `2026-09-21-la-forma-dei-tour`) e — **dal 23 set 2026** (T15a, piano 0.98) — che cosa segue una scrittura salvata (`AfterSave`: la mail di un ban, nota `2026-09-23-completamento-validatori-piloti-ban`) e — **dal 14 nov 2026** (#493, piano 1.54, nota `2026-11-14-la-pagina-con-figlie`) — che cosa una cancellazione può rifiutare guardando altre righe (`BeforeDelete`, con la forma di `BeforeSave`: gira sulla riga salvata **dopo** il permesso di scrivere e il `DeletePolicy`, prima della rimozione; il primo è la pagina con figlie, §9.3). Non `BeforeAuthorize`, che gira prima del permesso e avrebbe risposto 400 «ha delle figlie» a chi doveva avere un 403.
   **Dal 28 set 2026** (M3, A11a, nota `2026-09-27-i-capi-fir-sul-loro-fir`, piano 1.24) **la lista generata di un'entità `IHasFir`** tiene, oltre alle righe dei dipartimenti di chi legge, quelle del dipartimento **e del FIR** dei suoi permessi con un FIR che sono **il permesso di lettura della lista** (`CrudOptions.EffectiveReadPolicy`), in SQL; un permesso con un FIR non porta il suo dipartimento fra quelli «per vedere», e su un'entità che il FIR non lo dice non conta. Il FIR dell'entità dev'essere una colonna. **Dal 1° ott 2026** (M4, E2b, nota `2026-10-01-il-permesso-non-il-dipartimento`) tiene anche le righe dei dipartimenti su cui chi legge tiene **da fuori** il permesso di lettura della lista (§6.3, «il permesso, non il dipartimento»), senza scope e senza FIR; tenuto su ogni dipartimento, le righe di ogni dipartimento e mai una riga di nessuno.
   **Il campo suggerito del form generato** (`Suggest` in `web/src/shared/forms/SchemaForm.tsx`; chiuso con `suggestionsOnly`, nota `2026-09-08-dove-puo-portare-una-voce-di-menu`; la ricerca sul server dal changelog 0.52): **dal 28 set 2026** (M3, A6c, nota `2026-09-26-il-suggerimento-chiuso-tiene-la-scelta`, piano 1.24) un campo chiuso tiene solo ciò che è offerto **quando il fuoco esce dal campo — la casella e la sua lista —**, non quando passa dalla casella alla lista, e l'opzione cliccata dopo averne scritto una parte è quella scelta; **dal 28 set 2026** (nota `2026-09-28-il-suggerimento-dalla-tastiera`, piano 1.24) **si sceglie anche dalla tastiera**: le frecce muovono l'opzione illuminata e Invio la sceglie senza inviare il form; all'arrivo non è illuminato niente, e in un campo chiuso che si cerca la prima opzione mostrata; a lista chiusa Invio invia il form, tranne per una ricerca non finita di un campo chiuso. **Una schermata CRUD scritta a mano non si accetta**, e un endpoint scritto a mano accanto al motore è un evento da scrivere nel rapporto di chiusura della milestone. **Eccezione dichiarata di M2** (piano 0.79): l'**editor delle leg a tabella** (`LegGrid`, `05-design-m2.md` §8.4), perché comporre trenta leg una per volta in un form non si regge; salva comunque riga per riga con `row_version` e mostra i `ProblemDetails` sulla cella. **Dal 9 ott 2026** (M4, E10k, nota `2026-10-09-le-parole-delle-liste-e-i-titoli-delle-schede`, #238): la paginazione della lista è composta con i pezzi di Atmosphere e le parole del nucleo; una lista dice la sua frase vuota con `emptyDescription`; il form generato dice «Invio salva» solo dove è vero. **Dal 12 ott 2026** (M4, E10o, nota `2026-10-12-un-campo-dice-il-suo-nome`, #254, decisa da Carmine sulla issue #253): un campo può portare **il suo nome nello schema**, `.meta({ label })`, già nella lingua sullo schermo, per un form costruito da righe — le domande di un evento in presenza —; la sua select opzionale dice «nessuna scelta» con `form.none` del nucleo. Uno schema scritto nel codice non lo porta mai: i suoi nomi sono chiavi i18n. **Dal 12 ott 2026** (M4, E16, il no di Carmine sulla #255): **una lista riceve dati, non parole**: il server manda il valore, le chiavi delle scelte, i numeri, e la pagina scrive le parole nella lingua sullo schermo; solo le mail tengono le parole del server, nella lingua di chi le riceve. **M4, E16 ed E11a** (#255, #256): quattro endpoint a mano in E16 (tre verbi del membro sotto `/api/events/mine/registrations` e «togli»), e in E11a cinque letture dell'ATC e tre verbi del membro sotto `/api/events/mine/availability`. **M4, E11b, E12, E17** (#262, #268, #271): una lettura in E11b (il roster per postazione e ora), in E12 due letture (la pagina pubblica del roster, gli avvisi sul titolare) e quattro verbi (i turni del membro, chiedere e ritirare una cessione, approvarla e rifiutarla), in E17 due verbi del membro (prendere e ridare un posto). **Il nucleo, E10p** (#261): un istante si scrive solo con `formatMoment` di `web/src/shared/i18n/useMoment.ts`, che `useMoment` chiama, sempre in 24 ore — non un `Intl.DateTimeFormat` con le sue opzioni (il changelog 0.53 diceva già «un posto solo», e non era vero per quattro formattatori).
   **Il generatore dei form nella fase 2** (piano 1.46): **dal 28 ott 2026** (0.14.0, #411, nota `2026-10-28-le-categorie-dei-media`)
   un campo `.meta({ media: true, mediaCategory: '<categoria>' })` offre solo i file di quella categoria, e la lettura della libreria si
   restringe con `narrowLibrary` (§9.3); **dal 31 ott 2026** (0.16.0, #413, nota `2026-10-28-una-collezione-dalla-pagina`) **l'ottava
   estensione**: un campo `multi` annotato **`creatable`** disegna sotto le sue caselle quello che lo schermo gli dà (`createChoice`) e
   spunta il valore che gli torna — la prima è la raccolta creata dalla pagina di una news —; e **un form dentro un dialog non manda il
   suo `submit` al form dietro** (`SchemaForm` ne ferma la propagazione, con un test), perché Invio nel dialog salvava anche la pagina.
   **Dal 16 nov 2026** (#528, issue #488, piano 1.56, nota `2026-11-15-il-selettore-delle-foto`, la parte A della risposta di Carmine,
   «[A+B, B per prima](https://github.com/SkyMistery/Ivao-Italy-Hub/issues/488#issuecomment-6895536882)»; la forma è della sessione)
   **un campo media offre solo immagini**, e `.meta({ media: true, mediaAnyFile: true })` offre tutti i file: oggi solo il file di un
   documento (`fileMediaId`), che si scarica. **La foto è la regola e il documento l'eccezione**, così un campo foto nuovo nasce giusto
   senza che nessuno ci pensi. La libreria si restringe da sé, come per la categoria: **`filter[picture]=true`**, una voce in più di
   `CustomFilters` accanto ad `archived`, tiene i file il cui tipo comincia con `image/` (`LIKE 'image/%'`, il tipo e non la categoria,
   che si cambia a mano; un altro valore è un 400), e `picturesOnly` lo chiede prima di `narrowLibrary` (`shared/ui/narrowLibrary.ts`),
   anche quando il campo chiede una categoria (i loghi sono immagini della categoria `Logo`) e quando la persona cerca o ne sceglie una. Il
   menu offre ancora tutte le categorie, «Document» compresa, perché un'immagine archiviata come documento resta un'immagine; il
   caricamento accetta solo immagini (`accept="image/*"`, `meta.accept`). Una libreria che non sa restringersi (quella d'esempio della
   galleria dei componenti) si offre intera. ⚠️ Un file trascinato sulla griglia non si controlla nel browser (`accept` vale solo per la
   finestra di scelta): un PDF lasciato lì viene preso e scelto, e lo ferma la pubblicazione con il campo nominato (§9.3); un rifiuto nel
   browser sarebbe la regola scritta due volte.
   **Il generatore e i meccanismi nella fase 3** (piano 1.47; **decisi, nel codice con la fase 3**, design
   `12-design-editor-fase-3.md`, #421, approvato da Carmine in chat al master il 31 ott 2026): **un lettore solo degli indirizzi del
   sito** (menu, blocchi, import, fase 4) e **un servizio solo del server** che dice se un indirizzo porta da qualche parte; il
   controllo dei link alla pubblicazione con la regola del pubblico di un blocco (punto 5); il form generato con le voci chiuse, la data
   che si toglie e le annotazioni `entryTitle`, `address`, `markdown`, `atcPosition`; un blocco ridimensionabile (`resizable`), come le
   tessere della dashboard; **la griglia della tabella è la seconda eccezione dichiarata** del form generato, accanto al codice
   dell'interattivo; un endpoint in più nel conteggio del §16.6. Fino al merge di ogni pezzo vale quello che c'è nel codice.
   **Dal 4 nov 2026** (piano 1.49): **il lettore degli indirizzi del sito** è `web/src/features/content/siteAddresses.ts` (#449), e prende
   le righe pubblicate da **`GET /api/content/addresses`** (#451, nota `2026-11-04-gli-indirizzi-del-sito-che-si-possono-leggere`,
   decisa da Carmine): il filtro di visibilità di chi chiede, mai `CrudSource.BackOffice`, pagine, news e documenti di ogni
   dipartimento, senza pagine di risultati. Il menu tiene la sua lettura con le bozze. Lo usano le istruzioni per Claude e il pannello
   dello stile, poi i blocchi (3.5) e la fase 4. **Le impostazioni dei contenuti** stanno in `hub_division_settings`, una chiave per
   impostazione (`content.stylePage`, #450, nota `2026-11-04-la-pagina-dello-stile`, decisa da Carmine; dal 26 nov 2026 anche
   `content.guidePage`, con la stessa regola, più sotto, «La fase 4 nei meccanismi»), lette da `GET
   /api/content/settings` dietro `Content.Edit` e scritte da `PUT` con `Content.ManageTemplates` **e** `IsSuperadmin ||
   HasAllDepartments`: un'impostazione di tutta la divisione non la decide il coordinatore di un dipartimento. **Il conteggio del
   §16.6**: tre endpoint a mano in più nella famiglia dei contenuti (`GET` e `PUT /api/content/settings`, `GET /api/content/addresses`).
   **Dal 6 nov 2026** (piano 1.51): **un `Select` riceve sempre un `value`**, nel form generato (`''` per niente), in un filtro, dove è il valore
   della voce «tutti» (`NO_CHOICE`), e in un `Select` scritto a mano in una schermata (`''`): senza, la `Select` di Radix torna non controllata e
   disegna l'ultima scelta (note `2026-11-06-il-campo-rimesso-a-niente`, `-il-filtro-rimesso-a-tutti`, `-il-pannello-rimesso-a-niente`). Nel form generato un
   campo che può tornare a `undefined` passa da `HeldField`. **Una select chiusa senza scelta** dice `form.choose` se il campo è obbligatorio, il suo
   `none` se è facoltativo, `form.none` se quel `none` non esiste, e mai il predefinito di Atmosphere (`2026-11-06-il-segnaposto-delle-select`).
   **Le voci chiuse** hanno un'eccezione: un elenco con una voce sola all'apertura del form la mostra aperta (Carmine, 5 nov 2026). **Il
   conteggio del §16.6**: `GET` e `DELETE /api/me/discord` nel nucleo, più il giro `/auth/discord` (#464). **Una rotta di modulo** può dichiarare
   `unscoped: true`, «tenuto senza ambito di riga»: la stessa domanda di `HasUnscoped` e di `NavItemDescriptor(…, Unscoped: true)` (#438, §9.7).
   **Dal 7 nov 2026** (#474): l'annotazione `markdown` del form generato vale per ogni campo disegnato da `MarkdownContent`, anche di un modulo, e porta la barra di formattazione.
   **Dal 7 nov 2026** (#473): **il servizio solo degli indirizzi del sito è `SiteDestinations`**, con due domande: il menu, un insieme chiuso dove una bozza conta, e
   la pubblicazione, dove conta ciò che è online e ogni primo segmento che l'applicazione o un modulo si riserva. La regola dei lettori è `VisibilityCeiling`, la stessa delle
   foto, e `/staff/...` ha i lettori dello staff. `IBlockDescriptor.RequiredMedia` è **l'eccezione dichiarata** a «il server non replica gli schemi» (dal 18 nov 2026 **la prima delle due**: la seconda è `FramedAddress`, più sotto).
   **Dal 14 nov 2026** (#493, piano 1.54, nota `2026-11-14-il-lotto-3-dei-contenuti` §1, la #321 punto 5): **un indirizzo scritto in un contenuto è
   vuoto, un percorso del sito** (che comincia con **una sola** `/`), **un'àncora `#…` o un indirizzo intero `http://`, `https://`, `mailto:`, `tel:`**; il
   resto si rifiuta (`errors.url.unsafe`, sotto il percorso del campo). È un elenco di ciò che passa, non di ciò che è vietato: fuori restano `javascript:`,
   `data:`, ogni altro schema, `//altrove`, `/\altrove`, un percorso con un carattere di controllo e un indirizzo relativo (`chi-siamo/staff`,
   `www.example.org`), che porta dove la pagina decide e non dove chi scrive credeva. La regola è una, **`SiteDestinations.IsFollowable`**, accanto a
   `OnThisSite`, e la chiedono la validazione della busta per ogni `href` e ogni link del Markdown che il walker trova (anche le due forme di CommonMark che
   un'espressione semplice non legge: il testo con parentesi dentro e il link per riferimento), quindi pagine, descrizione di un evento e briefing di un
   tour; **la pubblicazione**, per una pagina salvata prima della regola; e **l'indirizzo di una voce del calendario** (`CalendarWriteDtoValidator`). Gli schemi
   zod non cambiano: il rifiuto arriva come `ProblemDetails` accanto al blocco. Nel browser `MarkdownContent` passa ogni `href` che disegna a `isFollowable`
   (`web/src/shared/ui/followable.ts`), come rete per una forma che un'espressione non vede, non come secondo controllo; le due metà, C# e TypeScript, leggono
   gli stessi casi da `tests/fixtures/content-addresses.json`. Dove porta un indirizzo di un altro sito non si controlla; com'è fatto sì (`docs/UI-GUIDELINES.md`).
   **Dall'8 nov 2026** (#477, piano 1.52, nota `2026-11-08-l-ultima-battuta`): **il form generato dal vivo** (la settima estensione, G15) applica dopo una pausa
   (`LIVE_DELAY`, 150 ms) **e subito a un clic in qualunque punto della pagina, prima che il clic sia gestito**: in cattura sul documento, solo mentre una battuta
   aspetta. Così un tasto premuto subito dopo l'ultima battuta salva la bozza con quella battuta, senza una toppa per tasto. Non al blur, che arriva quando il mouse
   scende e lascia alla schermata il tempo di spostare i tasti prima del rilascio. ⚠️ Restano fuori un controllo che agisce alla discesa del mouse e una scheda
   chiusa da tastiera dentro la pausa. **Dal 14 nov 2026** (#489, issue #428) anche `ConfirmDialog` legge la schermata dopo quel clic (§8.3): un dialogo con un
   form dal vivo conferma il testo che la casella mostra, comunque sia arrivato il clic. **Dal 15 nov 2026** (#513, issue #461, piano 1.55,
   nota `2026-11-14-un-tasto-fuori-dal-form`) il form dal vivo applica la battuta che aspetta **anche a un tasto premuto fuori dai suoi
   campi**, prima che il tasto sia gestito, in cattura sul documento come il clic: Esc, ⌘D e ⌘Z agiscono su ciò che è scelto, e prima
   chi usciva dal campo con Tab e li premeva dentro la pausa perdeva la battuta con il pannello. Un tasto in un campo del form è altra
   scrittura, e la pausa continua («campo» è quello per cui l'editor lascia stare i suoi tasti, `isEditableTarget`). Non allo smontaggio
   del form, che scriverebbe sopra quello che il tasto ha fatto. ⚠️ Resta fuori un cambio di selezione fatto dal codice senza clic né
   tasto (oggi non ce n'è), e la strada della tastiera è provata solo dai test unitari. **Dal 15 nov 2026** (la 3.13, #511) **il form
   generato disegna il suggerimento di un campo anche sotto un interruttore**, come sotto ogni altro campo; un interruttore senza
   suggerimento si disegna com'era. **Dal 16 nov 2026** (#529, issue #377, piano 1.56, nota `2026-11-15-il-file-ancora-da-scegliere`,
   decisa da Carmine, «[A: file da scegliere](https://github.com/SkyMistery/Ivao-Italy-Hub/issues/377#issuecomment-6895537436)») **il
   form dal vivo applica quello che lo schema accetta anche quando l'unica cosa che manca è un file ancora da scegliere**: se **tutti** i
   rifiuti dello schema sono campi media senza niente (`invalid_type` e il valore assente, anche nelle voci di un elenco: `filesToChoose`
   in `shared/forms/schema.ts`), `applicable` (`SchemaForm.tsx`) chiede ancora lo schema con un segnaposto in ogni buco e poi lo toglie,
   così ogni altra regola (un `refine`, un valore predefinito, una trasformazione) dice la sua, e il valore applicato è il dato dello
   schema **senza la chiave** del file. La pubblicazione lo nomina (`errors.content.mediaToChoose`, la 3.15). Un altro rifiuto — un
   testo troppo lungo, un titolo svuotato — non applica niente, come prima; il form che si invia con un pulsante non cambia. Prima il
   testo alternativo di un'Immagine scritto prima del file si perdeva, senza un messaggio, quando il form si smontava.
   **Lo stesso giorno** (#530, piano 1.56, nota `2026-11-15-il-form-riapre-quello-che-ha-salvato`, trovato provando a schermo la 3.14;
   la PR a parte l'ha decisa Carmine in chat al master il 15 nov 2026, «[Fix a parte dopo la #529](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/530#issuecomment-6921844776)», il modo è della sessione) **il form
   generato riapre un valore salvato rimettendo vuoti i campi che il salvataggio ha tolto perché non scritti**: `withUnwrittenBlanks`
   (`shared/forms/schema.ts`), che `SchemaForm` usa sui `defaults` prima di `useForm` e per `useNewerRow`, una volta per valore ricevuto,
   rimette a ogni profondità — le voci di un elenco, i campi di un oggetto — **solo i campi facoltativi**, e solo a un vuoto che il
   salvataggio toglierebbe di nuovo (un testo vuoto, un campo tradotto vuoto in ogni lingua, un elenco vuoto). Un oggetto facoltativo che
   manca si crea solo se tutti i suoi campi sono facoltativi; un campo obbligatorio che manca resta mancante e il form lo dice; un numero,
   un interruttore o una scelta non si inventano. **Aprire un valore e salvarlo senza toccarlo scrive quello che c'era.** Prima un campo
   tradotto facoltativo tolto da una voce (`writtenValues`, `pruneEntry`, dalla G3) tornava `undefined`, `localized()` lo rifiutava, e
   tutto il form era invalido: il pannello di un blocco non applicava più niente, senza un errore (la nota di una postazione di
   `frequencyTable`, l'etichetta di un numero di `stats` e `networkStats`), e un form con il pulsante non mandava niente. `withDefaults`
   del pannello dei blocchi resta, per i default dichiarati dello schema.
   **Dal 12 nov 2026** (#481, piano 1.53, nota `2026-11-10-gli-errori-detti-per-quello-che-sono`, lotto 9 della revisione): **un parametro di una lista scritto a
   mano che la lista non accetta si legge come il suo predefinito** (`.catch` sui cinque di `listSearchSchema`, sul dipartimento e su tipo e stato dei contenuti:
   `?page=0` è la prima pagina, `?pageSize=500` la dimensione predefinita, il tetto di 100 resta); un ordinamento che il server rifiuta resta il suo 400. **Le
   query si rifanno una volta sola, e mai su un 4xx** (`retryQuery`, `shared/api/retry.ts`): un 4xx è una risposta, un 500 o la rete possono essere di un momento.
   **Le pagine di stato sono tre**, `NotFound`, `Forbidden` e **`Failed`** («la pagina non si è potuta caricare», con «Riprova»), composte da `EmptyState` e non
   componenti dell'elenco chiuso; **`RouteError` è l'errore predefinito del router** (`createHubRouter`, `defaultErrorComponent`): un `ApiError` 404 è `NotFound`,
   un 403 `Forbidden`, il resto `Failed`, e «Riprova» rilegge la rotta. Le pagine pubbliche lo usano al posto di `NotFound`; le dashboard dicono `Failed` su ogni
   errore che non è un 404. Prima un 500 si leggeva «non trovato», e ogni query si rifaceva tre volte (circa 7 s) prima di dire qualcosa.
   **Dal 12 nov 2026** (la 3.10, #485, piano 1.53, nota `2026-11-10-la-larghezza-dell-immagine`): **un blocco ridimensionabile** lo dichiara la sua registrazione
   (`BlockRegistration.resizable`, `{ prop, min, max, step, old }`, il vecchio scritto come dato e non come funzione); la larghezza la disegna **un involucro solo
   del renderer**, dentro l'allineamento, e la maniglia sta nel contesto di composizione, con le quattro funzioni di `blocks/size.ts` (`sizeOf`, `carriesOldSize`,
   `sizedAt`, `snapped`) che imitano quelle dell'allineamento in `envelope.ts`. **Un gesto è un passo di Annulla** (`newGesture` in `blocks/picking.ts`). **Il
   form generato porta un campo senza disegnarlo** (`withoutDrawing`, `shared/forms/schema.ts`) quando la schermata lo scrive con un controllo suo — il cursore
   della larghezza, fuori dal form, perché la maniglia scrive la stessa proprietà a pannello aperto —; lo schema del blocco, da cui sono fatte le istruzioni per
   Claude, non cambia. **Il tutto schermo dei blocchi è un pezzo solo**, `FullScreenPicture` (`blocks/blocks.tsx`), nel `Dialog` del nucleo con la misura
   `screen`: **dal 13 nov 2026** (la 3.11, #487, nota `2026-11-12-la-galleria`) prende **un elenco di foto e quella da cui parte**, con le frecce e i tasti quando
   sono più d'una, e fa il giro; l'immagine gli dà un elenco di una. ⚠️ I tasti freccia del carosello li gestisce la galleria, non Atmosphere: per React la
   finestra aperta da una slide sta dentro il carosello anche se il browser la disegna in un portale.
   **Dal 14 nov 2026** (la 3.12, #506, piano 1.54, nota `2026-11-14-la-tabella`): **la griglia della tabella è la seconda eccezione dichiarata del form
   generato**, accanto al codice dell'interattivo (`carriesSource`): la dichiara **`BlockRegistration.editedAsGrid`**, che nomina una forma (`columns[] { label,
   align }` e `rows[] { cells[] { text } }`), e oggi la dichiara solo `table`. La griglia sta nel `Dialog` del nucleo con la misura `wide` (§8.3), lavora **su
   una copia** e scrive una volta con «Applica» (spento senza colonne); il form generato sotto porta `rows` senza disegnarlo (`withoutDrawing`) e si ridisegna
   quando la tabella del blocco non è quella che ha scritto lui per ultimo. **Incolla, importa da un file e crea N × M sostituiscono** colonne e righe, e
   **`onApplyProps` prende `{ step: true }`** per una scrittura che è un passo di Annulla a sé, invece di unirsi alla corsa delle scritture del form.
   **Il lettore dei fogli è del nucleo**, `web/src/shared/files/sheet.ts` (`readWorkbook`, `SHEET_FILE_TYPES`, `cellText`, `rowsOfPastedText`), e lo usano la
   tabella e l'import delle tratte dei tour (`legFile.ts`): le celle come il foglio le mostra, la data corta di Excel nell'ordine della lingua della tabella
   (da `Intl.DateTimeFormat`, mai da un modello scritto), il testo di un CSV decodificato dal nucleo (UTF-8 se i byte lo sono, se no Windows-1252)
   e **letto come il testo scritto**, senza numeri né date dedotti (dal 14 nov 2026, #507, nota `2026-11-14-il-csv-e-il-testo-scritto`, decisa dal master:
   `raw` quando il file è testo; un `#N/A` scritto nel CSV è il suo testo, non una cella vuota), un file
   che non si legge sempre detto. La libreria resta caricata solo quando si legge un file.
   **Dal 16 nov 2026** (la 3.14, #523, piano 1.56, nota `2026-11-15-le-frequenze-dalle-postazioni`, design §5.8): **un suggerimento che
   copia accanto a sé**, `Suggestion.fills` (`shared/forms/schema.ts`): scelto **dalla lista** (col puntatore o con Invio, `onChoose` di
   `Suggest`), scrive nei campi fratelli dello stesso oggetto, per nome, con `setValue`; **lo stesso testo scritto a mano non copia
   niente**. **L'annotazione `atcPosition`** sul nominativo di `frequencyTable` la trasforma in suggerimenti chi disegna il form
   (`BlockProperties`, con `suggestAtcPositions`, `namesAtcPositions`, `atcPositionListOf` in `features/content/atcPositions.ts`), come
   `address` e le collezioni: le postazioni raggruppate per FIR, con nome e frequenza nell'etichetta, e il campo suggerisce dal primo
   disegno, con la lista vuota finché la risposta non arriva. Si copiano il nominativo come lo scrive IVAO, il nome, il tipo e la
   frequenza; **quello che IVAO lascia vuoto svuota la riga** (la frequenza solo dopo il sincronismo: prima si scrive a mano e niente la
   svuota). **Il conteggio del §16.6**: un endpoint scritto a mano in più **nel perimetro IVAO del nucleo**, `GET /api/atc/positions?q=`
   (`Core/Ivao/DivisionAtcPositionEndpoints.cs`, dietro `Content.Edit`, etichetta OpenAPI `Reference` come aeroporti e tipi d'aereo), una
   lettura fuori da ogni risorsa: l'elenco intero della divisione ordinato per nominativo, che `q` restringe per nominativo o nome,
   filtrato in memoria da `IAtcPositionDirectory.OfDivisionAsync` senza un metodo nuovo nell'interfaccia. L'editor lo legge intero una
   volta, con quindici minuti di cache, e lo chiede solo a chi ha `Content.Edit`. ⚠️ Chi scrive il briefing di un tour senza
   `Content.Edit` non riceve i suggerimenti né la segnalazione, e scrive le righe a mano come prima, come per gli indirizzi del sito.
   **Dal 18 nov 2026** (#537, issue #524, piano 1.57, nota `2026-11-18-l-indirizzo-che-l-hub-non-incorpora`, decisa da Carmine, «[A, un
   JSON solo](https://github.com/SkyMistery/Ivao-Italy-Hub/issues/524#issuecomment-6981533425)»): **la seconda eccezione dichiarata** a
   «il server non replica gli schemi», accanto a `RequiredMedia`, è **`IBlockDescriptor.FramedAddress`**: il solo campo delle `props` che
   il server guarda per sapere se l'hub incornicerebbe un indirizzo (oggi `url` di `video` ed `embed`), e solo per questo scopo, tenuto
   allo schema da `app/blockFramedAddress.test.ts` con `.meta({ framed: true })`. **L'elenco degli host è un dato solo**,
   `web/src/blocks/embedHosts.json` — per ogni sito gli host, le forme d'indirizzo che riconosce e il player che ne esce —, che il browser
   legge per costruire l'`<iframe>` (`allowlist.ts`) e che il nucleo compila dentro di sé come risorsa (`Core/Content/FramedAddresses.cs`,
   che risponde solo «lo incornicerebbe?»); sta sotto `web/` perché il server di sviluppo di Vite serve solo quella cartella. La
   pubblicazione rifiuta con `errors.content.addressNotFramed` (§9.3). Una tabella di casi comune (`embedHosts.cases.json`) la leggono i
   test delle due metà, e un test controlla che ogni player che il file sa costruire stia in `frame-src` di `config/security.json`: un sito
   nuovo è una riga del file e un'origine in `frame-src` (`docs/UI-GUIDELINES.md`). ⚠️ `URL` del browser e `Uri` di .NET non leggono
   uguale un escape nel percorso: il server rifiuta un indirizzo con un `%` prima della query, che nessun identificativo contiene.
   **Dal 21 nov 2026** (#538, il punto (c) della fase 5, piano 1.57, note `2026-11-18-il-calendario-libero-e-occupato` e
   `2026-11-19-il-tipo-ritirato-blocca-ancora`, decise da Carmine): **il calendario libero e occupato**, una regola sola per il browser e
   il server (§9.5). **La lettura** è `GET /api/calendar/busy?fromUtc=&toUtc=&exceptModule=&exceptId=`, accanto al CRUD in
   `CalendarEndpoints.cs`, per chi ha fatto l'accesso e dietro il filtro globale del calendario, su una finestra di al più 62 giorni: gli
   intervalli occupati, con il tipo, se blocca, il titolo, il nome e il colore del tipo, senza la riga che si sta modificando (`except…`,
   modulo e `source_id`). **Il controllo sul server** è `CalendarBusy.BlockingAsync(from, to, except)` (`Core/Content/`), la stessa
   domanda, che il validatore di un modulo chiama sul campo della data e che rifiuta con `errors.calendar.blocked` (`Refusals`,
   `CrudProblems.Validation`). **Il campo** è il campo istante del form generato, solo dove lo schema lo chiede, `.meta({ datetime: true,
   calendar: true })` (o `date: true`, che prende il giorno intero): una casella dove la data si scrive a mano nell'ordine della divisione
   (punto 8) e, accanto, il `Calendar` di Atmosphere (§8.3) con i giorni liberi in verde, un pallino del colore di ogni tipo, la legenda
   del mese e le 24 ore UTC del giorno scelto, le bloccate non sceglibili; la schermata passa a `SchemaForm` i tipi del bootstrap e la
   sua riga (`docs/UI-GUIDELINES.md`). Non ogni data: un'apertura delle prenotazioni o un off-block non occupano né sono occupati.
   **Il conteggio del §16.6**: un endpoint scritto a mano in più nella famiglia del calendario del nucleo, la lettura del libero e
   occupato.
   **Dal 21 nov 2026** (#544, piano 1.57, nota `2026-11-19-l-anteprima-di-un-tour`, decisa da Carmine, «[Sì,
   l'endpoint](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/544#issuecomment-7014155806)»): **il conteggio del §16.6**: un endpoint
   scritto a mano in più nella famiglia dei tour, **la lettura dell'anteprima** `GET /api/flightops/tours/{id}/preview` (`Tours.View`, la
   riga da `CrudSource.BackOffice<Tour>` e l'handler unico), accanto a `ready-problems`. Risponde lo stesso `PublicTourDto` della pagina,
   composto da `PublicTours.ComposeAsync`, perché l'alternativa era una seconda copia di `PublicTours.ReadAsync` nel browser; è
   l'eccezione a «le API del back office non cambiano» del design 11 §6. L'editor dei tour in sei passi (#543) non ne aggiunge.
   **La fase 4 nei meccanismi** (piano 1.57; decisa, design `13-design-struttura-del-sito.md`, #540, §9.3). **Le schermate del sito
   vengono dal server**: dal 22 nov 2026 (la 4.1, #546, nota `2026-11-19-le-schermate-del-sito-dichiarate-una-volta`)
   `SiteDestinations.Screens` (e `SiteDestinations.Of(registry)`) è la lista intera, prima le sei del nucleo (`CoreScreens`) poi quelle
   dei moduli abilitati (§9.7), una per indirizzo; la leggono la voce di menu (`MenuMayLeadToAsync`) e il controllo dei link alla
   pubblicazione (`ReachableAsync`), che prende la visibilità della schermata dalla dichiarazione; **il lettore degli indirizzi del
   sito** del browser le prende da `/api/me → registries.screens` (punto 7) e le nomina con la loro chiave: **`SITE_SCREENS` e l'accordo
   a mano fra le due liste non ci sono più**, e `web/src/routes/-screens.test.ts` controlla che ogni schermata dichiarata sia una rotta
   del router. **Lo stesso giorno** (la 4.2, #550, nota `2026-11-19-l-albero-del-sito`) **la lista generica** ha `DataList` con
   **`paged={false}`**, per una lettura che dà tutte le righe (nessun pager, nessuna casella di ricerca), e la colonna tradotta rientrata
   (`col.localized(…, { indentBy })`); **il form generato** ha una scelta **spenta** (`ChoiceOption.disabled`, con la ragione
   nell'etichetta) e **rientrata** (`ChoiceOption.level`, un margine e mai spazi nell'etichetta, che si leggerebbero ad alta voce e
   starebbero davanti alla ricerca per lettere della select), disegnata da ogni select con `choiceItem`; la lettura `GET
   /api/content/pages` dà anche dipartimento, visibilità, stato e `mayEdit`, chiesto all'handler unico. **Decisi, ~~nel codice con la 4.4 e
   la 4.5~~ nel codice dal 25 e dal 26 nov 2026 (più sotto)**: il blocco di dati del nucleo **`siteMap`**, `AlwaysLive` e con `Audience` `Public`, che risponde a **chi legge** (le pagine
   pubblicate che può leggere e le schermate che può aprire), con **la lettura delle pagine del sito in una classe sola** del nucleo, che
   usa anche `GET /api/content/addresses`; e l'impostazione **«la pagina della guida»** (`content.guidePage`, accanto a
   `content.stylePage`). **Nessun endpoint scritto a mano in più** (design 13 §6).
   **Dal 23 nov 2026** (la 4.3, #554, piano 1.58, nota `2026-11-22-l-indirizzo-che-nasce-dal-titolo`; le scelte 3, 4 e 5 decise da
   Carmine, «[Sì, tutte e tre](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/554#issuecomment-7094966395)») **il form generato**: un
   campo `slugFrom` nascosto (`hidden`) **propone lo stesso**, perché la proposta legge i valori del form e non il campo a schermo;
   l'annotazione nuova **`slugMaxLength`**, accanto a `slugPrefix`, taglia la proposta alla lunghezza della colonna (160,
   `ContentWriteDtoValidator.MaxSlugLength`), e `slugify` non lascia un trattino in fondo; **l'anteprima dell'indirizzo**
   (`AddressPreview`) offre lo slug libero, «Usa `x-2`», a chi non scrive lo slug, con un `Button` di Atmosphere che rimette il form
   con quello slug (`takeFields`), nessun componente nuovo; **`cannotProposeASlug`** (`shared/forms/slug.ts`, accanto a `slugify` e a
   `readSource`) dice quando un titolo scritto non propone niente, e il campo si apre. Sul server lo slug cambiato passa da
   `PositionNotTheirsAsync` con `SlugNotTheirsAsync`, all'handler unico (§9.3). **Dal 25 nov 2026** (la 4.4, #555, piano 1.58, nota
   `2026-11-22-la-mappa-del-sito`) **il blocco `siteMap`** è nel codice, in due metà (`CoreBlocks.SiteMap` in `BlockRegistry.cs`, e
   `web/src/blocks/siteMap.ts` con lo schema, il componente e l'icona `ListTree`), sempre live e **senza `SharedFor`**: la risposta
   dipende da chi legge, e una chiave della cache senza i cookie darebbe a un membro la mappa di un visitatore (Carmine, «[Sì, tutte e
   tre](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/555#issuecomment-7112191216)», la scelta 6; `docs/DEPLOYING.md` dice che un
   blocco così non entra nella regola di Cloudflare). Risponde le pagine online che chi legge vede, con il titolo della versione
   pubblicata, e le schermate di `SiteDestinations.Screens` che può aprire, piatte e in ordine di indirizzo; **una radice facoltativa**
   è il campo indirizzo `href` (lo controlla la pubblicazione come ogni altro), che dà la pagina e quelle sotto di lei senza schermate,
   e un indirizzo di fuori dà una mappa vuota; una cattura risponde niente. **La lettura del sito è una classe sola**,
   `SiteContents.ReadAsync` (`Core/Content/SiteContents.cs`, accanto a `ContentAddresses`), per la mappa e per `GET
   /api/content/addresses`, **con il titolo della versione online**. **La regola di visibilità per una schermata**, che non è una riga e
   non ha dipartimento, è `VisibilityScopeRules.Reads` (`Data/VisibilityQueryFilter.cs`), accanto al filtro, dalle stesse proprietà del
   contesto. **Dal 26 nov 2026** (la 4.5, #558, piano 1.58, nota `2026-11-25-la-guida-per-chi-scrive`) **le impostazioni dei contenuti
   hanno una seconda chiave**, `content.guidePage`, con la stessa regola della pagina dello stile (`PageSetting`: una pagina pubblicata
   che tutto lo staff legge, riletta con i diritti di chi chiede, e il percorso nullo a chi non la può aprire); **il `PUT` salva le
   impostazioni intere** (un campo nullo toglie la scelta) **e giudica solo una scelta nuova** (una riga cambia solo se il valore cambia,
   e quella lasciata com'era non si ricontrolla); **un seme di pagina può scegliere la pagina che crea** per una di queste impostazioni
   (`"setting"` nel file, solo le chiavi di `ContentSettingsEndpoints.PageKeys`), **solo se nessuno ne ha scelta un'altra**
   (`ContentSeeder.ChooseAsync`, `ContentSettingsEndpoints.ChooseIfNoneAsync`, con VID 0). **Il conteggio del §16.6**: nessun endpoint
   in più con la fase 4; i due verbi di `/api/content/settings` crescono di un campo.
   **La fase 7 nei meccanismi** (piano 1.59; **decisa**, design `14-design-fase-7.md`, #562, approvato da Carmine in chat al master il
   28 nov 2026, §9.3; ~~nel codice con le sette PR del suo §8, e fino al merge di ogni pezzo vale quello che c'è nel codice~~ **nel
   codice dall'8 dic 2026**, con otto PR, piano 1.60, «Com'è nel codice» più sotto). **Un lettore e
   uno scrittore del Markdown soli** (design 14 §2 punto 1, §3.2, §4.4): il lettore di `MarkdownContent` (`remark-parse` con
   `hubMarkdown`, `shared/ui/markdownSyntax.ts`) e la metà di scrittura delle stesse estensioni (`mdast-util-to-markdown`, il barrato e la
   direttiva del colore) servono il renderer, lo scrittore della pagina e la traduzione; lo schema di ProseMirror ha un nodo o un segno
   per ogni elemento che `MarkdownContent` disegna, e il convertitore fra `mdast` e ProseMirror (`features/content/prose/`, la 7.1a) è il
   solo codice nuovo, provato da solo su ogni testo dei semi e degli esempi. Per la traduzione un campo `markdown` viaggia come HTML con
   il `DOMSerializer` e il `DOMParser` dello stesso schema, nessuna dipendenza nuova. **Il contesto di composizione consegna lo
   scrittore** (`Picking.Writer`), come consegna il trascinamento (`DropZone`, `SortableGroup`, `BlockDraggable`): `Written`
   (`blocks/written.tsx`) senza `Picking` disegna i suoi figli e basta, quindi la pagina di un visitatore resta inerte per costruzione e
   ProseMirror sta solo nel pezzo dell'editor; quale campo si dichiara `Written`, e in quale modo (`line`, `prose`, `plain`), lo dice lo
   schema, e un test del registro lo controlla. **La barra di formattazione è un pezzo solo**, `FormattingBar`, uscito da
   `MarkdownField`, per il pannello (i comandi di `markdownEdits.ts`, che scrivono i segni) e per la pagina (i comandi di ProseMirror):
   un tasto nuovo si aggiunge una volta. ⚠️ Dopo una scrittura nella pagina il pannello si ridisegna (`drawing + 1`, la trappola della
   #530). **Il conteggio del §16.6**: **un endpoint scritto a mano in più**, ~~previsto con la 7.3 e non ancora nel codice~~ **nel
   codice dal 3 dic 2026** (la 7.3a, #567: `TranslationEndpoints.MapTranslationEndpoints`, chiamato da `Program.cs`), nella famiglia
   dei verbi del nucleo fuori da ogni risorsa: **`POST /api/translate`**, `{ from, to, format, texts }` → `{ texts }`, **una lista di
   testi per richiesta** (fino a 1000 e 50 000 caratteri in tutto, i limiti dell'API v3), con i rifiuti di `Refusals` e
   `CrudProblems.Validation`, `Content.Translate` chiesto con `HasAny` (punto 3) e il limite `HubRateLimits.MemberWrites`; la 7.4 non ne
   aggiunge, e nessun'altra PR della fase. Il «Com'è andata» della 7.3a lo mette «nella famiglia dei contenuti»: è lo stesso endpoint,
   contato una volta, qui. **Un client verso un servizio a consumo non ritenta** (design 14 §4.2): `AzureTranslator` ha ~~`AddStandardResilienceHandler`~~
   `AddOutboundResilience` (punto 19) con la ripetizione spenta per i verbi che non sono sicuri (`DisableForUnsafeHttpMethods()`), e ogni sua chiamata è una POST; restano il
   tempo massimo e l'interruttore. Un 429 o un guasto arrivano subito a chi ha premuto (§10).
   **Com'è nel codice** (piano 1.60, i «Com'è andata» del design 14). **Il lettore e lo scrittore dell'albero** sono `readMarkdown` e
   `writeMarkdown` in `shared/ui/markdownTree.ts`, accanto a `markdownSyntax.ts` e non dentro, perché `MarkdownContent` importa quello e
   la pagina di un visitatore non scarichi lo scrittore; lo scrittore tiene solo le barre inverse che servono a questo lettore (non
   `10\:30`), e i 400 testi dei semi e i 144 degli esempi tornano identici. **Il giudice di un indirizzo della prosa è uno**,
   `proseAddress` in `markdownSyntax.ts`, uscito da `MarkdownContent`, con `LINK_ATTRIBUTES` e le classi `PROSE_CLASSES`: lo usano la
   pagina e lo schema di ProseMirror, così l'editor non fa un link di un indirizzo che la pagina rifiuta, e l'indirizzo scritto viaggia
   accanto (`data-written`) perché il controllo del server lo veda ancora. **`Written`** ha tre modi, `line`, `prose` e `plain`
   (`WrittenMode`, `blocks/picking.ts`, §9.3); lo stato «sto scrivendo il campo X» è del blocco (`blocks/writing.ts`), e l'editor tiene
   solo `Picking.Writer` e `Picking.onWrite`. **Lo scrittore**, `PageWriter` (`features/content/prose/`), sta in un pezzo a parte che
   `BodyEditor` chiede una volta (`loadPageWriter` con `loadOnce`, non `React.lazy`, che perdeva i primi tasti); un pezzo che non arriva
   lascia la pagina da scegliere come su un corpo bloccato. **`FormattingBar`** (`shared/forms/`) riceve i suoi comandi
   (`FormattingCommands`): `markdownEdits.ts` per il pannello, `prose/commands.ts` per la pagina. ⚠️ Il pannello si ridisegna anche dopo
   un annulla o un ripeti (`outsideWrites`), non solo dopo una scrittura nella pagina. **Il viaggio per HTML** è `prose/travel.ts`
   (`markdownToHtml`, `htmlToMarkdown`), con il codice e l'HTML in righe sue `notranslate`, la risposta letta in un documento suo, che non
   esegue script e non carica immagini, e caricato solo quando si traduce un campo Markdown. **Chi può tradurre lo dice un contesto dato
   una volta alla radice**, `TranslationOffer` (`shared/forms/`, montato in `routes/__root.tsx` con il caricatore del viaggio), letto da
   `useTranslationOffer`, come il nome della divisione arriva al titolo della scheda: nessuna schermata passa una proprietà nuova a
   `SchemaForm`, e dove nessuno lo dà il tasto non c'è; così `shared/` non importa da `features/`. **Le richieste** sono di
   `translateFields` (`shared/forms/translation.ts`; un campo, `translateField`, è una lista di uno): ⚠️ **una per coppia di lingue e per
   formato**, perché il `format` è della richiesta, e oltre i limiti di una chiamata la lista si divide; tutto o niente. **Un passo che
   scrive anche i campi della riga** è `RowStep` di `ContentEditor`, al posto di `ImportRun`: l'import da Claude e «Traduci quello che
   manca» ne sono due casi, e la regola dell'annulla oltre il passo è scritta una volta. Le pagine con fasce allargano il `main` del
   layout pubblico (`Chrome.tsx`, §9.3), e le schede dei moduli scelgono le colonne con le container query.
7. **Un solo endpoint di bootstrap** (`/api/me`): menu pubblico e staff, moduli abilitati / in maintenance, permessi effettivi, widget e blocchi registrati. La SPA non ha nulla di cablato. **Dal 27 set 2026** porta anche la versione e il commit corto della build, che il piè di pagina di ogni layout mostra (nota `2026-09-27-la-versione-del-sito`). **Dal 30 set 2026** (0.5.1, #198, nota `2026-09-30-la-pagina-dopo-una-consegna`, piano 1.27) quel timbro dice anche alla pagina che il server è cambiato: la radice del router ricorda il timbro del **primo** bootstrap della pagina e, quando un bootstrap successivo ne porta un altro, **ricarica la pagina alla navigazione seguente**, all'indirizzo verso cui stava andando, una volta per timbro (un segno in `sessionStorage`; senza `sessionStorage` non ricarica, per non rimbalzare fra il processo vecchio e il nuovo); il bootstrap più vecchio di un minuto si richiede dietro le quinte a ogni navigazione (`revalidateIfStale`). Mai mentre qualcuno scrive senza muoversi: un form che protegge le sue modifiche è interpellato prima. **Dal 17 ott 2026** (M4, E10u, #288, nota `2026-10-17-il-permesso-senza-ambito`, piano 1.37): una voce di menu di un modulo `NavItemDescriptor(…, Unscoped: true)` si mostra **solo a chi tiene il suo permesso senza un ambito su una riga** (`HasUnscoped`, punto 2); il predefinito, `false`, è quello di sempre — tenuto dovunque basta —, e il bootstrap non cambia forma. **Dal 17 ott 2026** (0.9.0, #290, nota `2026-10-17-il-motto-e-chi-ha-costruito-il-sito`, piano 1.37) porta anche **`division.tagline`** e **`division.builtBy[] { name, vid, profileUrl }`** (§4.1), con l'indirizzo del profilo già scritto da `IvaoMemberProfile` (§4.2): il footer li usa così come arrivano. **Dal 3 nov 2026** (0.17.0, #441) porta **`division.dateFormat`** (§4.1, punto 8). **Dal 12 nov 2026** (#483, issue #319 punto 7, senza nota: un difetto del nucleo) ogni permesso del bootstrap porta anche **il suo `fir` e `fromOutside`**, come il cookie, e **`holdsPermission(bootstrap, nome, dipartimento, riga?)` risponde come `PermissionSet.Has`** del server: un grant su una riga raggiunge solo la riga con lo stesso `resourceScope`, il permesso di un team di FIR solo una riga del suo FIR, e senza riga conta solo un permesso sul dipartimento intero; `writableDepartments` segue, e un permesso su una riga o su un FIR non apre nessun «nuovo». Sul server anche `PermissionHolder.Has` chiede il FIR della riga. Nessuna entità del nucleo è oggi `IHasResourceScope` o `IHasFir`: la riga facoltativa è pronta per la prima schermata che ne avrà una. **Dal 21 nov 2026** (#538, nota `2026-11-18-il-calendario-libero-e-occupato`, piano 1.57) ogni tipo del calendario porta anche **`calendarKinds[].blocks`**, accanto a etichetta e colore (§9.5); il bootstrap porta solo i tipi in uso, e un tipo ritirato lo nomina la risposta del libero e occupato (punto 6). **Dal 22 nov 2026** (la 4.1, #546, nota `2026-11-19-le-schermate-del-sito-dichiarate-una-volta`) porta **`registries.screens`** (`BootstrapScreen`: indirizzo, chiave del titolo, visibilità), le schermate del sito del nucleo e dei moduli abilitati, accanto ai blocchi e al catalogo dei permessi (§9.7, punto 6). **Dal 3 dic 2026** (la 7.3a, #567, design `14-design-fase-7.md` §4.2, piano 1.60) porta **`translation`**, un booleano dell'installazione: c'è la chiave del servizio di traduzione (`TranslatorOptions.IsConfigured`, letto a ogni richiesta, §10); chi può premere il tasto lo dicono i permessi (`Content.Translate`, punto 3), come per ogni altro tasto, e la radice della SPA lo passa una volta a `TranslationOffer` (punto 6).
8. **Un solo set di file di lingua** `locales/{lang}/*.json`, letto sia dalla SPA sia dal backend (mail, errori). Niente `.resx`. **Dal 26 set 2026** (M3, A4a, piano 1.15): il back end tiene le parole di ogni modulo (il file che `pnpm i18n:sync` copia, con `_source`) anche sotto il suo namespace, `training:nav.section`; una chiave che due moduli dichiarano si legge **solo** con il namespace, e un doppione che tocca il nucleo ferma ancora l'avvio (nota `2026-09-26-le-parole-di-piu-moduli`). **In C# la chiave di un modulo si chiede sempre con il suo namespace**, come nel browser: senza, risponderebbe solo finché nessun altro modulo la dichiara, e poi in silenzio con la chiave stessa. Senza namespace restano le chiavi del nucleo e le mail dei tipi di notifica (`mail.{tipo}`, il tipo porta già il nome del modulo); lo tiene `ArchitectureTests.AModuleKeyIsAskedWithItsNamespaceOnTheServer` (nota `2026-09-26-le-chiavi-dei-moduli-con-il-namespace`). **Dal 6 ott 2026** (0.6.4, #222, nota `2026-10-06-le-etichette-dei-tipi-nella-ricerca`, decisa da Carmine in chat alla sessione di lavoro): **la parola di un modulo sta nel modulo** anche per il cartellino del tipo nei risultati della ricerca — `search.kinds.<tipo>` per le righe del nucleo, `<modulo>:search.kinds.<tipo>` per quelle di un modulo, con `sourceModule` della riga a dire quale —; il file di lingua del nucleo non nomina nessun modulo, e `web/src/modules/manifest.test.ts` cade se un modulo proietta nella ricerca un tipo senza la sua parola. **Dal 17 ott 2026** (0.8.1, #286, nota `2026-10-17-i-file-delle-lingue-seguono-la-release`, piano 1.37; design M0 §7.6): **i file delle lingue seguono la release**: la SPA chiede ogni `/locales/{lng}/{ns}.json` con `?v=` e l'**impronta del contenuto** di `locales/` (lo SHA-256 di percorsi e contenuti, i primi 12 caratteri, calcolato alla build da `web/localesStamp.ts`), così una release che cambia una parola cambia l'indirizzo, chiunque consegni il file — sulla prova lo consegna il server web, senza `Cache-Control` —, e una che non tocca le lingue lascia la cache com'è. Nessun header, nessun endpoint; il back end legge `locales/` dal disco e non cambia (§11.3 punto 1). **La data e l'ora in un posto solo**: dal 13 ott 2026 (nota `2026-10-13-le-ore-in-24`) l'unico posto che scrive un istante sul web è `formatMoment` (`web/src/shared/i18n/useMoment.ts`), sempre in 24 ore; **dal 3 nov 2026** (0.17.0, #441, nota `2026-10-31-il-formato-della-data`) scrive anche la data in numeri **nell'ordine della divisione** (`division.json → dateFormat`, §4.1), che prende una volta sola, nel `beforeLoad` della route radice, dal bootstrap (punto 7) — nessun chiamante lo passa —; sul server lo scrive `HubDates` (`Core/Division/HubDates.cs`, `Day` e `Moment`), con **l'ordine sempre passato**, mai un default nascosto (gli helper delle mail dei moduli lo prendono come parametro). La data lunga di una news e della timeline resta in parole della lingua; una data letta da un programma (sitemap, indirizzi, nomi di file, API) resta ISO, `yyyy-MM-dd`. Il campo data del form resta il selettore del browser ~~fino alla fase (c) della nota del 22 ottobre, che dirà anche come si legge all'indietro una data scritta~~ dove lo schema non chiede il calendario: **dal 21 nov 2026** (#538, la fase (c), nota `2026-11-18-il-calendario-libero-e-occupato`, piano 1.57) il campo data con `calendar: true` è il calendario libero e occupato (punto 6), e in quel campo **una data scritta a mano si rilegge con `parseMoment`**, accanto a `formatMoment` (`useMoment.ts`): giorno, mese e anno nell'ordine di `dateFormat` (`31/10/2026 14:05`), il valore sempre ISO UTC, e un testo che non è una data è un errore del campo con le parole del nucleo (`zodWords.ts`); è la parte che la nota del 31 ottobre (§3.2) lasciava a quella fase. **Un intervallo in un posto solo** (dal 22 nov 2026, #542, nota `2026-11-18-la-fine-di-un-intervallo-nel-nucleo`, decisa da Carmine in chat al master il 14 nov 2026): accanto a `formatMoment`, **`intervalEnd`** (la fine: l'ora sola se finisce lo stesso giorno, la data con l'ora se un altro, nel fuso chiesto o in UTC), **`intervalText`** (l'inizio intero, il trattino, la fine; senza fine, l'inizio) e **`onSameDay`** sono l'unico posto della SPA che scrive un intervallo con l'inizio intero e la sua fine, e nessun modulo ne tiene una copia: `sessionEnd` dei tour, `endOfHours` e `spanText` degli eventi e `spanText` del training sono tolte, e il report di un tour, le finestre di un controllore, le posizioni di un turno e i turni delle attività passano da `intervalText`. Due righe scrivono un intervallo in un'altra forma, e restano loro: il turno di un report di supporto (`reportWords.ts`, la freccia, perché la lista dello staff attacca alla riga il suo controllo con un trattino) e le ore degli slot privati di un giorno solo (`PrivateSlots.tsx`, l'inizio senza data, detta una volta sopra le tabelle). ~~Sul server la mail del Training scrive le date allo stesso modo (`TrainingMail.Span`).~~ **Sul server l'unico posto che scrive un intervallo è `HubDates.Interval(from, to, order)`** (`Core/Division/HubDates.cs`, accanto a `Moment`; dal 23 nov 2026, #553, issue #548, piano 1.58, nota `2026-11-22-l-intervallo-di-una-mail-nel-nucleo`, classificazione e forma decise dal master), il gemello di `intervalText`: l'inizio intero, il trattino spaziato, la fine come ora sola se è lo stesso giorno e intera altrimenti, e una fine alle 00:00 esatte porta la sua data, come `intervalEnd`; i giorni si confrontano come si scrivono i due momenti, in UTC per una mail. Lo chiamano la mail d'iscrizione a un evento (`EventsMail.SeatLines`), i turni dei controllori (`EventsMail.Shift`, `{callsign} {Interval}`) e le date del training (`TrainingMail.Span`, ora un inoltro di una riga, senza una regola sua); nessuna copia resta fuori dal nucleo, e le parole delle righe della mail (`seatLine`, `seatLinePlace`) dicono `{{when}} UTC`. **Il trattino fra inizio e fine è spaziato ovunque**, `17:00 – 22:00`, con o senza una data davanti (Carmine, «[Spaziato ovunque](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/542#issuecomment-7011403735)» e «[Sì, PR a parte](https://github.com/SkyMistery/Ivao-Italy-Hub/pull/542#issuecomment-7013404692)», 19 nov 2026; #547, nota `2026-11-19-il-trattino-delle-ore-senza-data`): anche la testa di un evento, gli slot privati e la mail della registrazione. ~~⚠️ Quella mail scrive ancora la fine di un turno dopo mezzanotte come ora sola (`EventsMail.SeatLines`): è la #548.~~ Dal 23 nov 2026 (#553, piano 1.58) quella mail scrive la data della fine di un turno che finisce il giorno dopo, `14/11/2026 23:30 – 15/11/2026 00:30 UTC`: **la #548 è chiusa**.

**B. Cose tagliate o accorpate**

9. **Un solo progetto per il nucleo**: `IvaoHub.Core` (dominio + EF + client IVAO + `Content` come cartella) + `IvaoHub.Web` + un progetto per modulo. Niente `IvaoHub.Infrastructure` (interfacce e implementazioni in coppia sono codice doppio per costruzione: Clean Architecture ha senso alla scala di vIPI, non qui), niente `IvaoHub.Auth` finché il test system resta sospeso. Il confine compile-time che conta è tra i moduli e il nucleo.
10. **Niente `/api/v1`**: frontend e backend viaggiano nello stesso pacchetto. L'unico cliente che non viaggia con il pacchetto è l'**agente del validatore** (M2): il suo contratto si versiona nell'intestazione `Hub-Agent-Contract`, non nell'indirizzo (nota `2026-09-15-token-personali-e-agente-del-validatore`); senza intestazione, o con una versione che l'hub non parla, 400 con le versioni accettate (T19b, `docs/agent-contract.md`). **Dal 7 ott 2026** (piano 1.31): **il secondo cliente che non viaggia con il pacchetto** è il **Gate Manager**, con l'esportazione delle prenotazioni versionata nella sua intestazione `Hub-Bookings-Contract` (`docs/events-bookings-export.md`, M4, E5); la versione nell'intestazione la controlla **`ContractVersion` del nucleo** (M4, E10g) per ogni programma che non viaggia con il pacchetto — l'esportazione da subito, ~~l'agente dei tour quando la sua copia sarà tolta~~ e, **dal 16 ott 2026** (#276), l'agente dei tour: nessuna copia è rimasta.
11. **Niente prefisso lingua negli URL e niente prerender SEO**, per ora: le pagine pubbliche sono poche e Google renderizza le SPA (§15.4, §15.6 chiuse).
12. **DbContext per modulo** con tabella `__EFMigrationsHistory_<modulo>` separata (su MariaDB gli «schemi» sono solo prefissi) e **nessuna FK tra contesti**: solo colonne `vid`/`airport_icao` non vincolate. **Dal 18 ott 2026** (0.9.2, #298, nota `2026-10-18-i-tempi-delle-richieste`, piano 1.38) un diagnostico dei contesti è un **`IInterceptor` registrato**, che `HubDbContextServiceCollectionExtensions` aggiunge a ogni contesto, dei moduli compresi, senza che un modulo veda niente; il contesto delle viste condivise prende **solo** quello che misura (`DatabaseTimingInterceptor`).

**C. Convenzioni UI — da trattare nel design di M0, prima della prima schermata** (concordato il 2 set 2026)

Il problema noto (un pezzo nuovo che arriva con un design diverso dal resto della pagina) si risolve prima di tutto **per costruzione**: ogni schermata di back-office passa dal motore lista+form (punto 6) e ogni contenuto dal renderer dei blocchi (punto 5), quindi un design divergente non ha dove entrare. Le convenzioni coprono il residuo. Nel design di M0 si fissano: (a) il **set di icone** unico — **`lucide-react`, confermato** il 2 set 2026: è già una dipendenza di `@ivao/atmosphere-react` 3.1.0 — con la regola «se manca un'icona si cerca prima nel set; se proprio non c'è si aggiunge in `web/src/shared/icons/` nello stesso stile, mai inline nella schermata»; (b) l'**elenco chiuso dei componenti custom** oltre Atmosphere (§8.3): un pezzo nuovo si compone da quelli, non si scrive da zero, e aggiungerne uno è una decisione esplicita; (c) una pagina **`/staff/admin/ui-kit`** che mostra tutti i componenti e i blocchi in uso: riferimento vivo e test visivo quando si aggiunge qualcosa. Le regole finiscono in `docs/UI-GUIDELINES.md` (inglese, valgono anche per chi forka). Le convenzioni **dei blocchi** (spaziature tra sezioni, varianti di sfondo, resa di una sezione `locked` nell'editor) si discutono in **M1**, con il set di blocchi davanti. ✅ **Chiuso il 6 settembre 2026 con G3 di M1**: i 21 blocchi esistono e le convenzioni sono scritte in `docs/UI-GUIDELINES.md`, sezione «The conventions every block follows» — la spaziatura e lo sfondo sono della sezione e mai del blocco, quattro sfondi (`none`, `muted`, `accent`, `image` con `mediaId`) — **sette dall'11 settembre 2026**, con i tre fondi scuri `brand`, `deep`, `dark` disegnati nel tema scuro e ancora nessun colore libero (changelog 0.58), e **otto dal 12 settembre** con `aurora`, mentre `accent` è diventato l'azzurro `ocean-50` invece del quarto grigio che era (changelog 0.67) —, quattro larghezze, l'**accento di un blocco** su un insieme chiuso di quattro famiglie del brand, disegnato sui grafici (un'icona, un filetto, una barretta) e mai sotto una parola, la resa di una sezione `locked`, il blocco sconosciuto visibile solo allo staff, l'icona dichiarata dal tipo, nessuna stringa che non sia prosa dentro `props`, nessun blocco che contiene blocchi, e l'allowlist degli host per i riquadri.

**D. Buchi chiusi**

13. **Roster dello staff** (deciso da Carmine): non esiste un endpoint IVAO per l'elenco delle posizioni di una divisione; il roster dell'hub è **chi ha fatto login almeno una volta**. Staff directory, sospensione dei grant e scelta dei VID a cui proporre un grant si basano su quello.
14. **Perdita di `hub-keys/`**: oltre al logout di tutti, i token in `user_tokens` diventano illeggibili; il codice li tratta come assenti e forza il re-login, mai un'eccezione.
15. **Definizione di «fatto» per M0**: la spina dorsale esiste ed è dimostrata end-to-end su un'entità banale — `links`: localizzata, con dipartimento, visibilità, audit, CRUD via motore lista+form, proiettata nella ricerca — e su un primo contenuto di `cms_contents` creato da un template. Se passa, news e documenti in M1 sono configurazione più che codice.
16. **La cancellazione dei dati di una persona** (T20b, piano 1.08, nota `2026-09-25-la-cancellazione-dei-dati-di-una-persona`): un
    solo percorso, del superadmin (`/api/admin/erasure/{vid}`, pannello nella pagina dei permessi). Ogni modulo che tiene dati **su**
    una persona registra un `IPersonalDataEraser` (cancella o svuota le sue righe su di lei); il nucleo fa il resto per tutti: le sue
    righe (utente, accessi, notifiche a lei e su di lei, preferenze, award, fili aperti da lei), lo **pseudonimo** — un numero negativo
    nuovo, senza tabella di corrispondenza — in ogni colonna che per **convenzione** nomina una persona (`vid`, `*_vid`, `*_by`,
    `PersonColumns`), e l'audit (copie delle righe cancellate svuotate, il VID sostituito ovunque, una riga `erasure`). L'interceptor ha
    una **modalità cancellazione**: niente timbri, e una riga cancellata non si ricopia nell'audit. Un modulo nuovo non scrive niente per
    le colonne che seguono la convenzione; una colonna di persona con un altro nome sfuggirebbe, e il test
    `TheColumnsThatNameAPersonAreTheOnesTheErasureKnows` è l'elenco con cui la revisione la confronta. Una riga che il modulo tiene
    **apposta** con il VID — un ban in vigore — la passa a `ErasureRequest.Keep`, e il nucleo non la tocca (piano 1.09).
    **Dal 30 set 2026 «persona cancellata» è del nucleo** (A12a, #187, piano 1.25, nota `2026-09-29-la-persona-cancellata-nel-nucleo`,
    decisa da Carmine, [commento][d125e]): `web/src/shared/ui/people.ts` dà `NamedPerson` (`{ vid, name }`), `isErased(vid)` (`vid < 0`,
    lo pseudonimo) e `personName(person, t)` — la parola **`people.deleted`** di `locales/{lang}/common.json` per uno pseudonimo, `Nome
    (VID)`, o il VID da solo —, e la lista generata ha la colonna **`col.person`** su un campo `NamedPerson`. **Una pagina nomina una
    persona con `personName`, una lista con `col.person`, un link a una persona si disegna solo se `!isErased(vid)`; mai una copia
    del modulo.** ⚠️ La chiave è `people.deleted` e non `people.erased`, come diceva la risposta: `people.erased` è della copia dei
    tour (`flightops:people.erased`), e il catalogo delle parole del server non fa partire l'hub se un modulo dichiara una chiave del
    nucleo; prima di una chiave nuova del nucleo si cercano i file dei moduli. La copia dei tour (`memberName`, `05-design-m2.md`
    §10.0) lascia il posto a quella del nucleo in una sessione di Carmine. **Il test delle colonne di persona legge i contesti di ogni
    modulo abilitato** dal `ModuleRegistry`, tranne quello di prova (la (c) della nota), e la sua lista ha le colonne `trn_`: un modulo
    nuovo non allarga il test, **scrive nella lista le righe delle sue colonne** nella fase che crea la tabella (con una nota breve,
    perché il test è condiviso). ⚠️ Un modulo spento resta fuori dal test come dalla cancellazione: le sue righe restano con il VID.
    **Dall'11 ott 2026** (M4, E10n, nota `2026-10-11-i-dati-di-una-persona-nell-audit`, #251, decisa da Carmine sulla #249, risposta
    2) una colonna che è un dato della persona nominata da un'altra colonna della stessa riga porta **`[ErasedWith(nameof(…Vid))]`**;
    alla cancellazione il nucleo svuota quelle colonne nelle righe d'audit delle righe che nominavano la persona e **non ci sono
    più** — nessuna riga con quella chiave: tolte prima, da lei o dallo staff —, e di quelle solo nelle copie scritte mentre la riga
    era sua, dopo l'eraser e prima che l'audit prenda lo pseudonimo (`AuditRedaction.EmptyGoneAsync`). Una riga che c'è resta del
    suo eraser, di chiunque sia ora. Copre un dato sulla riga della persona, non su una riga figlia. Un segno che la cancellazione
    non potrebbe onorare (non una persona, un'entità non `[Audited]`, una proprietà non mappata, una chiave di più colonne) **ferma
    l'avvio** (`PersonColumns.VerifyErasedWith`). Il primo uso è degli eventi: le cinque colonne del pilota su `EventBooking` (E8b).
    **Il nome di una persona per VID lo legge il nucleo** (dall'11 ott 2026, M4, E10m, nota `2026-10-11-un-solo-lettore-dei-nomi`,
    #252, decisa da Carmine sulla issue #247): `MemberNames.ReadAsync` (`Core/People/`) — nome e cognome dai membri, uniti e
    tagliati; chi l'hub non conosce resta fuori, e un VID nullo; un VID sotto uno, una persona cancellata, non ha mai un nome; il nome
    vuoto è tenuto, e che cosa vuol dire lo dice la pagina. **Mai una copia.** `ContactThreads` del nucleo ci passa già sopra; i
    lettori dei moduli (~~`PirepReview.NamesAsync` dei tour~~, ~~`TrainingPeople`~~, ~~`EventsPeople`~~) ~~restano finché una fase di ciascuno~~ — **passati tutti**: la formazione il 13 ott 2026 (A13f, #258), gli eventi il 14 (E4d, #263), i tour il 16 (#273); il test gemello se n'è andato. Restavano finché una fase di ciascuno
    non li sposta: training ed eventi di `dalberone`, i tour di una sessione di Carmine.
    **La conservazione nell'audit** (dal 16 ott 2026, M4, E10s, nota `2026-10-16-la-conservazione-nell-audit`, #269, decisa da Carmine
    sulla issue #267, risposta 3): un modulo che cancella righe **per conservazione** chiama, dopo il salvataggio della cancellazione e
    nella stessa transazione, `AuditRedaction.EmptyDeletedAsync<TEntity, TKey>(context, chiavi)`: il nucleo svuota le colonne segnate
    `[ErasedWith]` in **ogni** copia d'audit di quelle righe, se non ci sono più; un'entità senza segni, o una cancellazione non ancora
    salvata, è rifiutata. Il primo uso è `events-retention` (E17).
    **Le tracce della persona nell'audit** (dalla 0.10.5, nota `2026-10-21-le-tracce-della-persona-nell-audit`, #342, decisa da
    Carmine, [risposta][d142k], piano 1.42): ogni riga d'audit sulla persona scritta da nessuno — un accesso, che scrive prima che
    qualcuno sia entrato — perde l'indirizzo alla cancellazione; le copie d'audit di una riga tenuta apposta (`ErasureRequest.Keep`, un ban
    in vigore) **restano sul VID**, come la riga, e non prendono mai lo pseudonimo, che altrimenti le legherebbe a lei. Corregge la nota
    `2026-09-25-le-righe-che-restano-con-il-vid` §2.
    **Il secondo pseudonimo** (dal 4 nov 2026, nota `2026-11-04-il-secondo-pseudonimo`, #446, decisa da Carmine, [risposta][d148b],
    piano 1.48): i passi della cancellazione hanno ciascuno la sua transazione, e una cancellazione fallita a metà e rilanciata prende
    un numero nuovo per ciò che restava (`NextPseudonymAsync`): la persona ha due pseudonimi e i conteggi aggregati uno in più. **Si
    accetta**, eccezione scritta alla risposta 1 della nota `2026-09-25-la-cancellazione-dei-dati-di-una-persona`: ricordare fra i due
    giri quale pseudonimo spetta a quale VID è proprio il legame che la cancellazione toglie.
17. **Il limite dei verbi dei membri** (dal 19 ott 2026, 0.10.1, nota `2026-10-19-il-limite-dei-verbi-dei-membri`, #315, decisa da
    Carmine, [risposta][d141b], piano 1.41): **`HubRateLimits.MemberWrites`** (`Core/Services/MemberWriteLimit.cs`), una policy del
    limitatore del host accanto a quella di `/auth`, **per VID** (chi non è entrato per indirizzo), **solo le scritture**, finestra fissa
    senza coda, 30 al minuto se `RateLimits:MemberWrites:*` manca (§11.3 punto 2). Ogni limite risponde 429 in `ProblemDetails` con
    `errors.tooManyRequests.title` e `Retry-After` (`HubRateLimits.RejectAsync`), e la SPA lo mappa come 403, 404 e 409. Un modulo la
    applica ai suoi gruppi di membri con una riga; **mai un contatore suo**, mai un limite globale su tutta `/api`, che colpirebbe lo
    staff. `MemberWriteLimitTests` prova la policy e controlla che ogni verbo di scrittura sotto `/mine` la porti. **Dalla 0.10.5**
    (#340, piano 1.42) la riga la porta **ogni verbo di scrittura che un membro raggiunge** — sotto `/mine`, o con la sola richiesta di
    essere entrato —, e il test li trova tutti, senza eccezioni.
18. **Una scrittura che ha perso contro un'altra della stessa chiave** (dal 15 nov 2026, #512, issue #499, piano 1.55, nota
    `2026-11-14-un-altra-scrittura-ha-preso-la-chiave`, scelta di una sessione nella direzione della issue): la domanda la fa solo
    **`WriteConflicts`** (`Core/Data/WriteConflicts.cs`, nato con la #494), con ~~**due domande**~~ **tre domande** — **`AnotherWriteWon`**,
    chiave duplicata **o** deadlock, per chi deve riprovare o rispondere 409 (§9.7), **`DuplicateKey`**, la chiave duplicata **e basta**,
    per chi dice alla persona «qualcun altro tiene questa cosa», e, **dal 15 nov 2026** (#527, issue #519, piano 1.56, nota
    `2026-11-15-il-deadlock-da-solo-nel-nucleo`, nella direzione decisa da Carmine; la forma è di una sessione del maintainer),
    **`Deadlock`**, il deadlock **e basta** (`null` per tutto il resto, chiave duplicata compresa), per i posti dove una chiave duplicata
    non è attesa: le tre prenotazioni del pilota e la generazione degli slot degli eventi, la presa in carico dei PIREP; lì una chiave
    duplicata è un guasto e deve uscire come tale —, tutte e tre **sulla catena intera** delle eccezioni (EF riporta un deadlock come
    `InvalidOperationException` con la `MySqlException` due livelli sotto) e **sul codice d'errore, mai sulle parole del messaggio**;
    `KeyOf` dice quale indice. ~~Due~~ Tre funzioni e non un parametro, perché il nome dice quale domanda si fa. **Nessun modulo ne scrive una
    copia**: le sette che c'erano (nel nucleo `RunwayDirectory`, `InitialisationMarker`, `DiscordLinks`; negli eventi `TookTheKey` e
    `Duplicated`; nel training e nei PIREP la parola «Duplicate» su un livello) chiedono al nucleo, con la #514, la #516 e la #517. Le
    domande di un modulo sulle sue chiavi esterne (`LostTheSlot`, `SlotWasBooked`, `StillReferenced` degli eventi) restano sue. ~~⚠️ Il
    deadlock da solo è ancora chiesto in due posti fuori dal nucleo (`Deadlocked` degli eventi, `IsDeadlock` della revisione dei tour): la
    **#519**, aperta con il sì di Carmine, lo porta in `WriteConflicts` (o dice perché no) e aggiunge un test d'architettura contro le
    copie, che scrive una sessione del maintainer.~~ **La #519 è chiusa** (#527): `Deadlocked` degli eventi e `IsDeadlock` della revisione
    dei tour, che nominava `MySqlConnector` dentro il modulo, spariscono, e i cinque chiamanti chiedono `WriteConflicts.Deadlock`; il
    comportamento non cambia, perché le due copie leggevano già solo `LockDeadlock` sulla catena intera. **Il test d'architettura**
    `ArchitectureTests.NobodyButWriteConflictsAsksWhetherAnotherWriteWon` legge ogni `.cs` di `src/`, fuori dalle migrazioni e da `obj/`,
    tranne `Core/Data/WriteConflicts.cs`, e rifiuta con `file:riga` i nomi `DuplicateKeyEntry` e `LockDeadlock` (con o senza
    `MySqlErrorCode.`) e un `Message` seguito sulla stessa riga dalla stringa `"Duplicate`, in qualunque maiuscola. Non rifiuta gli altri
    codici di `MySqlErrorCode` (le chiavi esterne degli eventi, `ConnectionCheckEndpoints`), né la parola «Duplicate» in un commento o in
    un nome, né i codici scritti come numeri (1062, 1213), che ferma la revisione. Provato con una copia rimessa apposta.
19. **Un client verso un servizio esterno** (dal 29 dic 2026, 0.30.0, #599, piano 1.69, nota `2026-12-29-il-limite-di-una-chiamata-esterna`,
    decisa da Carmine in chat, «60 s per tutti»): si registra con **`OutboundClient.AddOutboundResilience`** (`Core/Services/`), mai con
    `AddStandardResilienceHandler` né con un tempo suo. È il gestore standard, 30 secondi fino alle intestazioni, e **dopo** di lui
    `OutboundClient.Limit`, **60 secondi sulla chiamata intera**, tentativi e corpo compresi: un tempo scritto prima del gestore si perde,
    perché lui mette quello del client a infinito. Un corpo tagliato è «nessuna risposta» e non si riprova. Vale per i sette client del
    nucleo, e `OutboundLimitTests` legge le registrazioni di `src/`: uno nuovo senza il limite è rosso.

**E. Come si cambia il sistema mentre si scrive codice** (concordato il 2 set 2026)

Durante il codice emergerà spesso che «serve altro». Il modello regge i cambi in corsa solo se, **prima di scrivere una riga**, la richiesta viene classificata:

- **(a) È un dato o una configurazione** — una sezione o un blocco in un template, un seed, una colonna di lista, una chiave i18n: si fa dentro il task, senza cerimonie.
- **(b) Rientra in un meccanismo generico esistente** — `IProjectable`, `MapCrud`, registry di blocchi/widget, `Localized<T>`, authorization handler: si usa quello. Se il meccanismo non copre il caso al 100 %, **si estende il meccanismo**, mai lo si aggira con un caso speciale.
- **(c) Serve un meccanismo nuovo o una funzione nuova di modulo**: ci si ferma. Nota di design breve (mezza pagina in `docs/internal/decisions/` o un paragrafo nel design del modulo: cosa serve, perché nessun meccanismo esistente basta, cosa si tocca), decisione insieme, poi aggiornamento del piano. Il task originale si chiude senza quella parte o resta aperto: **non si chiude «a qualunque costo»**.

Reti di sicurezza: la **checklist del template PR** («ho aggiunto una tabella `*_translations`, un handler di autorizzazione, un fetch a mano, una lista o un form non generati, un componente UI fuori dall'elenco? Se sì, perché?») e i **test della spina dorsale** di M0, che rompono la build se si bypassa l'interceptor o l'authorization handler. Le regole operative complete, nella forma che Claude Code legge a ogni sessione, stanno in **`CLAUDE.md`** alla radice del repository. **Dal 24 settembre 2026 è pubblico, in inglese e versionato** (`decisions/2026-09-24-un-secondo-sviluppatore.md`): lo leggono le sessioni di Carmine e quelle di ogni collaboratore, e il suo §0 dice chi unisce (dal 26 set 2026 il master, sul via di Carmine: `decisions/2026-09-26-la-sessione-master.md`), che cosa un collaboratore non tocca e come ottiene una decisione; `CONTRIBUTING.md` ne è la metà pratica (una fase, i test, le trappole già pagate). Le istruzioni personali di Carmine e la procedura di revisione stanno in **`CLAUDE.local.md`**, privato e fuori dal repository come `.claude/`. Fino al 24 settembre `CLAUDE.md` era un file privato di Carmine, in italiano. Terza rete di sicurezza, accanto al template e ai test della spina dorsale: il check **`core-guard`**, che su una PR di un collaboratore ferma i file riservati al maintainer e chiede una nota nuova per ogni file del nucleo.

---

## 17. Fonti consultate

- Sito attuale: https://it.ivao.aero/ (home, /about, /pilots, /atc, /events, /special-ops, /events/calendar)
- Atmosphere: https://github.com/ivaoaero/atmosphere (README, `brand/README.md`, `brand/src/tokens.json`, `components/react/package.json`, `components/react/UPGRADE.md`, `src/styles/theme.css`, componenti) — docs https://ivaoaero.github.io/atmosphere/main
- OAuth-samples: https://github.com/ivaoaero/OAuth-samples (README, `php-pure`, `nodejs-pure`, `aspnetcore7/Ivao.OpenIdConnect`, `reactjs-with-lib`, `laravel-pure`)
- Scope OAuth IVAO: https://wiki.ivao.aero/en/home/devops/api/oauth-scopes
- Org GitHub IVAO Italy: https://github.com/ivao-italy (repos `ivao-booking`, `onboarding`, `Ivao.It.IvaoApiSdk`, `Ivao.It.WhazzupData.SDK`, `discord`)
- Servizi satellite: https://training.ivao.it/ , https://quickoverview.ivao.it/ , https://atc.it.ivao.aero/ (vIPI ATC Services)
- Template HQ per i siti divisionali: https://va.ivao.aero/ (IVAO Vatican; `assets/css/themes/ivao-classic.css`, `frontend.css`) e il suo backend https://va.ivao.aero/backend/ v3.7.6 (dashboard, Page Builder ed editor, LoA/SOP, TDCenter, Tourcenter, Events — visto con login staff il 1° set 2026)
- Repository vIPI (`D:\Programmazione\IVAO_Test\vIPI Ivao Italy\vIPI Ivao Italy`): `README.md`, `HANDOFF.md`, `docs/guide/integration.md`, `docs/lavori-aperti.md` §A (cutover MariaDB, A9 domande hosting), `deploy/atc-ivao/LEGGIMI-DEPLOY.md`, `LEGGIMI-SEGRETI.md`, `appsettings.Production.json`, `src/Vipi.Host/Auth/VipiStandaloneAuthExtensions.cs`
- Plesk: https://support.plesk.com/hc/en-us/articles/12377600431511-ASP-NET-Core-support-in-Plesk , https://support.plesk.com/hc/en-us/articles/12376965359511-Does-Plesk-support-Next-JS , https://support.plesk.com/hc/en-us/articles/12377519856023-Which-NET-versions-are-supported-by-Plesk
- Pomelo EF Core MySql: https://github.com/PomeloFoundation/Pomelo.EntityFrameworkCore.MySql/releases , https://www.nuget.org/packages/Pomelo.EntityFrameworkCore.MySql
