sviluppo e struttura del sito argomentativo con tema: CIE e SPID obbligatori per accedere ai social network

il TARGET scelto riguarda le persone tra i 40 e i 60 anni, ovvero coloro che hanno visto nascere internet
abbiamo scelto questo target poichè rappresenta la parte di popolazione in maggioranza al potere (governo e palamento),
inoltre spiegare a questa fascia di età avrebbe potuto far affiorare ricordi del loro passato.
il messaggio è INTERNET è nasce libero e morirà libero
i nostri stessi genitori hanno esplorato i siti web da giovani senza mettere nessun documento.
abbiamo optato ad una comunicazione colloquiale per rendere il discorso più scorrevole e amichevole, ciò è aiutato dallo stile
e dalla struttura del sito simile a quella dei forum e community online del 2010.



1)link con immagine sui programmi di messaggistica:
  crea un immagine quando il link del sito viene incollato in chat,
  crea un immagine vettoriale che successivamente verrà trasformata in PNG e poi utilizzata


      - name: link con immagine su programmi di messaggisticca
        run: |
          sudo apt-get update && sudo apt-get install -y librsvg2-bin
          python3 -c '
          import os
          svg = f"""<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
            <rect width="1200" height="630" fill="#0f172a"/>
            <rect x="60" y="60" width="1080" height="510" rx="24" fill="#1e293b" stroke="#38bdf8" stroke-width="4"/>
            <text x="110" y="230" font-family="sans-serif" font-size="54" font-weight="bold" fill="#f8fafc">Identit&#224; Digitale</text>
            <text x="110" y="310" font-family="sans-serif" font-size="34" fill="#38bdf8">Pro, contro e uso consapevole sui social</text>
           
          </svg>"""
          with open("/tmp/card.svg", "w", encoding="utf-8") as f:
              f.write(svg)
          '
          rsvg-convert /tmp/card.svg -o og-image.png
          ls -lh og-image.png
        env:
          DATA_OG: ${{ steps.placeholder.outputs.none }}

  COME FA: un servizio legge il codice YAML e legge solo la parte head,
  che è collegata all'immagine creata, e successivamente la mostra sull'applicazione di messaggistica

2)Inserisci data e commit del footer
  serve per mostrare quando è stata fatta l'ultima commit e quale è il suo ID
COME FUNZIONA: prende in considerazione l'orario di Roma e lo sostituisce alla variabile __DATA__ 
               prende il codice della commit e lo sostituisce alla variabile COMMIT
               



3) controllo per accessibilità
   esegue diversi controlli, se uno fallisce non pubblica il sito tra cui:
     - il contrasto tra i colori del testo e dello sfodo,
     -immagini senza la testo  alternativo alt
     -campi form senza etichetta
  COME FA: carica la pagina su un server in background e tramite pa11y-ci controlla i vari standard


4)controllo dei link rotti
  esegue un controllo che apre tutti i link e in caso ce ne fosse uno non funzionante non fa pubblicare la pagina.
  COME FA: esclude le pagine collegate a github pages, successivamente apre tutti i link in background 
  nella macchina virtuale.
  se uno fallisce, attiva la condizione

5)controllo di segnaposto e parole vietate
  controlla all'interno di tutte le pagine se vi sono le parole "vietate" scritte nel codice YAML
  in caso ne trovasse solo una, il ito non verrà pubblicato

COME FA: tramite grep analizza la pagina e se trova qualcosa ritorna la variabile 0 
grazie alla condizione non fa pubblicare la pagina

  









abbiamo utilizzato Claude per generare le pagine principali usando i prompt verranno elencati a fine foglio per favorire la leggibilità


invece gemini è inizialmente stato utilizzato per scrivere i prompt da dare i claude:
"dammi un prompt dettagliato ed esaustivo per far generare un sito, l'argomento è l'obbligo della CIE e dello SPID per 
accedere ai social network.
la struttura deve essere simile a quella che si trovava nei blog e dei forum degli anni 2010 (prendi come esempio forchan e reddit  o le carie comunity) su internet,
a livello di style fammi un file a parte che deve essere  in grado di ricreare la nostalgia dei vecchi siti e della vecchia youtube."



"ora dammi il prompt per creare una pagina ce abbia stesso style struttura ma che implementi solamente la parte in cui degli utenti possono eseguire sondaggi per vedere se son pro o contro."


"ora dammi il prompt per creare una pagina ce abbia stesso style struttura ma che implementi solamente la parte discorsiva dando come prove ed esempi queste pagine https://www.bbc.com/news/articles/c8jmzd972leo https://www.eff.org/deeplinks/2024/06/hack-age-verification-company-shows-privacy-danger-social-media-laws https://www.independent.co.uk/tech/social-media-ban-uk-australia-under-16-b3100868.html e cita le vpn da cui si può romprere il sistema di controllo"












Crea un sito web multi-pagina o a sezioni navigabili (in italiano) dedicato al dibattito sull'obbligo della CIE (Carta d'Identità Elettronica) e dello SPID per accedere ai social network, analizzando pro, contro, privacy, anonimato, sicurezza dei dati, tutela dei minori e impatto sulla libertà di espressione.

Struttura e funzionalità (stile forum, imageboard e community anni 2010 tipo 4chan / vecchie board / Reddit classico / forum PHPBB):
- Barra superiore di navigazione compatta con collegamenti rapidi alle board/sezioni e un piccolo banner/annuncio in evidenza.
- Struttura a thread / discussioni e post in stile forum o imageboard:
  - Elenco di thread o categorie tematiche (es. "Privacy e fuga di dati", "Anonimato e libertà di parola", "Tutela dei minori vs sorveglianza", "SPID e CIE: pro e contro", "Aggiramento e limiti tecnici").
  - Ogni post/intervento deve mostrare intestazione con autore/nickname o "Anonimo", ID o numero post, data/ora in formato classico, badge o etichetta di ruolo/stato (es. OP, utente, moderatore) e corpo del messaggio con citazioni/risposte strutturate (es. stile `> citazione` o blocchi di risposta).
- Sezione sondaggio rapido (poll) integrata nella pagina o nella colonna laterale con voti e percentuali.
- Colonna laterale (sidebar) in stile vecchia community/forum con:
  - Regole o linee guida sintetiche della board.
  - Statistiche o contatore simbolico/dinamico.
  - Tag o argomenti caldi e link alle varie sezioni.
- Sezione o box per aggiungere un nuovo commento/risposta lato client (con campi base come nome/anonimo, argomento/posizione e testo, con etichette `<label>` accessibili e buon contrasto dei colori).
- Footer essenziale in stile forum anni 2010 con informazioni sul progetto, note di trasparenza e link di navigazione.

Stile e file CSS separato (obbligatorio: `style.css` distinto dall'HTML):
- Tutta la grafica deve stare in un file CSS dedicato (`style.css`), richiamato tramite `<link rel="stylesheet" href="style.css">`.
- Ricrea la nostalgia dei vecchi siti, dei forum e della vecchia YouTube (anni 2007–2012):
  - Bordi sottili, riquadri ben definiti, leggero effetto bevel/glossy o gradienti discreti tipici del Web 2.0 di fine anni 2000 / inizio 2010, senza estetica flat moderna minimalista o vetro sfocato.
  - Colori equilibrati e leggibili con contrasto sufficiente (rispettando un rapporto di contrasto adeguato per il testo, almeno 4.5:1): sfondi chiari/neutri per le aree di lettura, header/box con accenti blu/grigio/rosso-arancio in stile vecchia YouTube/forum, link ben distinguibili.
  - Tipografia chiara e leggibile (es. Verdana, Tahoma, Arial o sans-serif classica) con gerarchia netta tra titoli di thread, metadati, citazioni e corpo del testo.
  - Layout reattivo che mantenga la struttura a colonne su desktop (area discussioni principale + sidebar) e si adatti ordinatamente su schermi più stretti.

Requisiti tecnici e di qualità:
- HTML5 semantico e valido, senza testi segnaposto come "Lorem ipsum" o "TODO".
- Tutti i controlli di form devono avere `<label>` associata correttamente.
- Se includi JavaScript (es. per il sondaggio o l'aggiunta di messaggi locali), tienilo in un file separato (`app.js`) e assicurati che la pagina sia comunque leggibile e priva di errori in console.
- Fornisci il codice completo e pronto all'uso separato chiaramente nei file (`index.html`, `style.css` ed eventualmente `app.js`).






Crea una singola pagina web HTML (in italiano) chiamata `sondaggi.html` dedicata esclusivamente ai sondaggi pro/contro sull'obbligo della CIE (Carta d'Identità Elettronica) e dello SPID per accedere ai social network.

Requisiti di coerenza visiva e strutturale:
- Utilizza lo stesso identico file di stile esterno `style.css` (`<link rel="stylesheet" href="style.css">`) e la stessa struttura/layout della pagina principale in stile forum/community anni 2010 e vecchia YouTube (barra superiore compatta, banner annuncio, layout a due colonne con contenuto principale + sidebar laterale, footer essenziale).
- Non generare un nuovo CSS: riutilizza classi, bordi, gradienti discreti, colori ad alto contrasto (almeno 4.5:1) e tipografia classica (Verdana, Tahoma, Arial).

Contenuto e funzionalità (solo sondaggi pro/contro):
- Intestazione e breve introduzione che spiegano che la pagina è riservata alle votazioni degli utenti.
- Sezione principale con uno o più sondaggi interattivi in stile forum/board classica (es. "Sei favorevole o contrario all'obbligo di CIE/SPID per accedere ai social?", più eventuali sotto-sondaggi rapidi su privacy, anonimato o tutela dei minori).
- Per ogni sondaggio:
  - Opzioni chiare con pulsanti radio (`<input type="radio">`) dotati di `<label>` associate correttamente tramite `for` e `id` (per l'accessibilità).
  - Un pulsante "Vota" che registra la scelta lato client.
  - Visualizzazione immediata dei risultati aggiornati con barre di avanzamento in stile retro/Web 2.0, percentuali e conteggio dei voti (es. "Pro", "Contro", "Indeciso/Dipende").
  - Salvataggio locale tramite `localStorage` (così ricaricando la pagina i voti non spariscono finché non si fa reset) o messaggio chiaro che indica che il voto è stato registrato in locale.
- Eventuale piccola tabella o riquadro riepilogativo con i risultati aggregati in stile forum classico.
- Sidebar laterale essenziale con:
  - Link per tornare alla pagina principale (`index.html`) e alle altre eventuali sezioni.
  - Regole rapide di votazione (es. "Un voto per dispositivo").
  - Statistiche simboliche (totale votanti).
- Footer coerente con il resto del sito.

Requisiti tecnici e di qualità:
- HTML5 semantico e valido, senza testi segnaposto come "Lorem ipsum" o "TODO".
- Tutte le `<label>` devono essere associate correttamente ai relativi `<input>`.
- Tutta la logica JavaScript dei sondaggi deve stare in un file separato (`poll.js`) o in un blocco pulito e commentato a fine pagina, senza errori in console.
- Fornisci il codice completo e pronto all'uso di `sondaggi.html` (ed eventualmente `poll.js`).







Crea una singola pagina web HTML (in italiano) chiamata `prove.html` dedicata esclusivamente alla parte discorsiva sulle prove, i casi concreti e i limiti tecnici legati all'obbligo di verifica dell'identità o dell'età (come CIE e SPID o controlli equivalenti) per accedere ai social network.

Requisiti di coerenza visiva e strutturale:
- Utilizza lo stesso identico file di stile esterno `style.css` (`<link rel="stylesheet" href="style.css">`) e la stessa struttura/layout della pagina principale in stile forum/community anni 2010 e vecchia YouTube (barra superiore compatta, banner annuncio, layout a due colonne con area discorsiva principale + sidebar laterale, footer essenziale).
- Non includere moduli di sondaggio o form di votazione: questa pagina deve contenere solo la trattazione discorsiva, i casi citati e i riferimenti/link alle fonti.
- Riutilizza le stesse classi, bordi, riquadri, citazioni (`> citazione`), colori ad alto contrasto (almeno 4.5:1) e tipografia classica (Verdana, Tahoma, Arial).

Contenuto e fonti da integrare in forma discorsiva e strutturata a blocchi/thread:
- Introduzione discorsiva che spiega perché l'analisi passa dai fatti e dai casi reali legati alla raccolta di documenti, dati personali o dati biometrici e ai limiti dei blocchi/controlli.
- Blocco/sezione dedicato al caso riportato dalla BBC:
  - Includi il link https://www.bbc.com/news/articles/c8jmzd972leo
  - Spiega in modo chiaro il rischio legato all'esposizione o fuga di foto di documenti d'identità legati alle verifiche dell'età tramite fornitori esterni (come nel caso Discord riportato dalla fonte) e le conseguenze per la sicurezza personale degli utenti.
- Blocco/sezione dedicato all'analisi dell'Electronic Frontier Foundation (EFF):
  - Includi il link https://www.eff.org/deeplinks/2024/06/hack-age-verification-company-shows-privacy-danger-social-media-laws
  - Approfondisci i rischi per la privacy, la creazione di archivi sensibili appetibili per gli attacchi informatici e l'impatto su anonimato e libertà di espressione.
- Blocco/sezione dedicato al confronto tra Regno Unito e Australia riportato da The Independent:
  - Includi il link https://www.independent.co.uk/tech/social-media-ban-uk-australia-under-16-b3100868.html
  - Analizza i limiti pratici dei divieti e dei controlli sull'età, le scappatoie osservate e il divario tra l'obiettivo dichiarato e l'efficacia reale sul campo.
- Blocco/sezione discorsiva dedicata alle VPN e ai limiti tecnici dei sistemi di controllo:
  - Spiega come funzionano le VPN (reti private virtuali) e in quali situazioni possono aggirare blocchi geografici o controlli basati sull'indirizzo IP/rete, citando esempi noti di servizi VPN (come Proton VPN, Mullvad, NordVPN o ExpressVPN) in modo oggettivo e descrittivo.
  - Chiarisci i limiti tecnici: non tutti i controlli vengono aggirati allo stesso modo (ad esempio quando intervengono verifiche documentali, controlli legati all'account o altri metodi), e l'aggiramento non risolve i rischi di privacy legati alla raccolta di dati sensibili.

Sidebar laterale e footer:
- Sidebar laterale in stile forum/community anni 2010 con indice rapido delle sezioni della pagina, link di navigazione verso `index.html` e `sondaggi.html` e note sintetiche sulle fonti.
- Footer coerente con il resto del sito, senza testi segnaposto come "Lorem ipsum" o "TODO".

Requisiti tecnici e di qualità:
- HTML5 semantico e valido, con contrasto del testo adeguato, attributi `target="_blank" rel="noopener noreferrer"` sui link esterni e assenza di errori in console.
- Fornisci il codice completo e pronto all'uso di `prove.html`.
