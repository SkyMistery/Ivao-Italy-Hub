# Il menu dello staff sul telefono

**Data:** 29 dicembre 2026
**Stato:** **deciso da Carmine**, la **D**: «D, in cima alla pagina», in chat al master il 29 dicembre 2026. Non c'è un commento su
GitHub da collegare.
**Regola applicata:** `CLAUDE.md` §5, caso **(b)**: sono difetti di pezzi del nucleo che ci sono già (`StaffLayout`, `StaffSidebar`,
`DataList`). La forma della barra è però una scelta di Carmine (note `2026-09-10-la-barra-la-sidebar-e-il-footer` e
`2026-09-11-la-barra-laterale-i-sottomenu-e-il-carattere`), quindi si è chiesto a lui. Quelle due note valgono come prima da 768 px
in su.

## 1. Che cosa serve

Misurato su `main` (`75ce7fb9`) a 375 px, su `/staff/links` con 240 righe:

| Che cosa | Prima | Dopo |
|---|---|---|
| Larghezza della barra accanto alla pagina | 288 px | 0 |
| Larghezza della pagina | **87 px** | 375 px |
| Riga dei numeri di pagina | 403 px | 292 px, in 327 |
| Quanto il documento scorre di lato | **158 px** | 0 |

La barra parte aperta perché aperto è il valore di partenza del `SidebarProvider` di Atmosphere. Anche con la barra chiusa a
striscia i numeri di pagina uscivano dallo schermo.

## 2. Le strade, provate sullo schermo

- **A. La striscia da 68 px, che si apre accanto alla pagina.** Toglie sempre 69 px, e aperta riporta la pagina a 87 px.
- **B. La striscia, che si apre sopra la pagina.** Aperta va bene; chiusa toglie sempre 69 px su 375.
- **C. Nascosto, con un pulsante nella barra blu.** Sul telefono la barra tiene già il marchio, il nome e «Menu»: il secondo
  pulsante copriva «IVAO Example», e due menu vicini si confondono.
- **D. Nascosto, con un pulsante e la ricerca in cima alla pagina.** *(raccomandata)* La pagina ha tutta la larghezza e perde una
  riga in alto.

## 3. La risposta

Carmine, 29 dicembre 2026, in chat al master, dopo aver visto l'immagine delle quattro strade: **«D, in cima alla pagina»**.

**Scelte nostre, non di Carmine:** la parola sul pulsante («Menu staff», per non confonderlo con il «Menu» del sito) e la larghezza a
cui si cambia (768 px). Se non gli vanno, si cambiano senza una nota nuova.

## 4. Com'è fatta

- **768 px, scritti e non misurati.** La barra del sito si misura (`2026-10-24-il-menu-del-sito-sul-telefono`) perché quanto le serve
  dipende dalle voci e dalla lingua. Questo pannello è 288 px in ogni lingua: a 768 px, il `md` di Tailwind, accanto restano 480 px
  di pagina; a 640 ne resterebbero 352, meno di quanti ne dà un telefono.
- **`StaffMenu` in `StaffLayout.tsx`**: il dialogo di Atmosphere dai suoi pezzi, sul bordo sinistro, con dentro lo stesso
  `StaffSidebar`. Nessun componente nuovo nella lista chiusa. Non `Sheet`, che scrive «Close» in inglese da sé.
- **Lo stato.** Il dialogo ha il suo; il `SidebarProvider` attorno alla pagina continua a dire solo se è aperto il pannello
  *accanto* alla pagina, quello che l'editor chiude e ridà. Sono due fatti diversi. Con uno stato solo, uscire dall'editor su una
  finestra stretta avrebbe aperto il menu sopra la pagina.
- **Si chiude quando il router parte** (`onBeforeNavigate`), non al clic su una voce: vale per ogni voce, per quella della pagina
  dove si è già e per «indietro» del browser.
- **La ricerca sta in cima alla pagina e non anche nel pannello**: ogni `SearchPalette` ascolta ⌘K, e due si aprirebbero insieme.
- **I numeri di pagina** (`Pages` in `DataList.tsx`) si adattano alla larghezza della **lista**: sotto 28 rem «Precedente» e
  «Successiva» restano frecce, con la parola per il lettore di schermo; sotto 20 rem spariscono i due «…». Fra 768 e 783 px di
  finestra, con il pannello aperto, si vedono quindi le frecce e non le parole: in italiano la riga lì non ci stava già prima.

## Da portare nel piano

- **§8.3** (i componenti): nessun componente nuovo; `StaffSidebar` ha due posti, accanto alla pagina e, sotto 768 px, sopra.
- **Design M0 §7.2** (il layout dello staff): la forma stretta, con «Menu staff» e la ricerca in cima alla pagina.
