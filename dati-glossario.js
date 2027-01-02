const terms = [
  "Ancoraggio","ATP (Aggressività Territoriale e Protettiva)","Base sicura","Centripetazione","Cladogramma","CLASS","Clicker","CONNECT","Deprivazione sensoriale","distress","EAM","Educazione mentale",
  "Etogramma","Eustress","Fading","Filogenesi","Flessibilità cognitiva","HBG (Human body Gym)","Honor Code",
  "Indice motivazionale","Legge della Varietà indispensabile","Legge dell’effetto di Thorndike","Legame di attaccamento","Livelli cognitivi","Modalità di apprendimento","Modellamento","Motivazioni",
  "Ontogenesi",
  "Piano di sviluppo prossimale","Piano di sviluppo potenziale","Prossemica","Punizione","Puppy Class","RDI (registro dialogico interattivo)","Rinforzo","SCORE","Set neurale", "Specie","Spirale dei bisogni","Splitting",
  "Start line","Strange Situation","Stato di flusso","TOTE (Test Operate Test Exit)","Ttouch","Zoofarmacognosi","ZSP"
];

// 1. Dizionario delle Definizioni (Testo principale)
const dictionary = {
  "Ancoraggio": "Strumento che possiamo usare per creare emozioni positive collegate ad un oggetto o un luogo. L'ancoraggio ad esempio di una copertina ci aiuta a portare la calma in luoghi diversi da casa come al ristorante.",
  "Cladogramma": "Albero genealogico delle specie",
  "Clicker": "Strumento preciso, neutro, veloce, che lavora basandosi sul condizionamento operante, per costruire comportamenti ( soprattutto per comportamenti complessi ).",
  "Educazione mentale": "L’educazione mentale è un processo educativo che mira a produrre evoluzioni interne nel cane, aumentando consapevolezza, competenze e capacità di ragionare sulle situazioni.",
  "EAM": "Esperienze di apprendimento mediato. Quando il referente aiuta con la sua mediazione a far passare il cane dal piano di sviluppo attuale al piano di sviluppo prossimale. Tra stimolo e risposta c’è la mediazione del riferimento.",
  "Filogenesi":"Percorso della razza che parte da tutti i suoi antenati e porta verso il cane di oggi",
  "HBG (Human body Gym)": "Attività educativa dove il corpo umano viene usato come elemento di lavoro per il cane, che sviluppa: consapevolezza corporea; capacità di problem solving; connessione e fiducia con le persone.",
  "Livelli cognitivi": "Sono uno strumento che abbiamo a disposizione per analizzare in profondità cosa sta succedendo nel cane, attraverso l'osservazione di ambiente, comportamento, capacità, motivazioni, identità, relazione. Lavorando sui livelli interni (capacità, motivazioni, identità, relazione) si arriva ad influenzare e poter lavorare sui livelli esterni (ambiente e comportamento).",
  "Indice motivazionale": "Leva operativa dell’educatore, che bilancia: Valore attribuito all’attività; percezione di autoefficacia; costo richiesto al cane ( emotivo e cognitivo ). IM = V X A / C",
  "Legge dell’effetto di Thorndike": "Un comportamento seguito da una conseguenza piacevole tende a ripetersi, mentre uno seguito da una conseguenza spiacevole tende a ridursi o scomparire.",
  "Modalità di apprendimento": "Un apprendimento, cioè l'acquisizione di nuovi modelli di comportamento o la modificazione dei precedenti, può avvenire in diverse modalità: Apprendimento non associativo ( assuefazione / sensibilizzazione ) , Apprendimento associativo ( condizionamento classico / condizionamento opertante ) , Apprendimento latente , Imprinting ,  Apprendimento sociale ( per imitazione o cultura ) , Insight.",
  "Motivazioni": "Spinte interne o attitudini che orientano il cane in ambiente e comportamenti, alimentate da Set neurali.",
  "Ontogenesi": " Percorso individuale ( o di razza ) che porta dall’ovulo alla vita adulta",
  "TOTE (Test Operate Test Exit)": "Osservo cane e persona (TEST) / Faccio una proposta ( OPERATE ) / Vedo cosa cambia ( TEST ) / Se funziona lo stabilizzo ( EXIT )",
  "Rinforzo": "Qualcosa ( azione, oggetto ) che arriva dopo un comportamento e ne aumenta la frequenza.",
  "Punizione": "Qualcosa ( azione, oggetto ) che arriva dopo un comportamento e ne diminuisce la frequenza.",
  "Specie":"Popolazioni naturali di individui che condividono caratteri fisici simili e sono reciprocamente interfecondi",
  "Spirale dei bisogni": "È una mappa mentale dei bisogni fondamentali del cane elaborata da Angelo, partendo dalla miramide di Maslow. I bisogni non sono più rigidamente gerarchizzati, ma assumono una forma di spirale perchè possono intrecciarci, influenzarsi reciprocamente. Sono SALUTE, SICUREZZA, AFFILIAZIONE, AMORE, SCOPERTA, REALIZZAZIONE. La realizzazione di tutti i bisogni è la CELEBRAZIONE dell'individuo, ovvero la celebrazione del senso della sua esistenza."
};

// 2. Dizionario degli Approfondimenti (Sezione "Di più")
const detailsDictionary = {
   "Ancoraggio": `Attenzione a non cadere nella trappola della costruzione del comportamento e basta, limitandosi a mettere premietti e masticativi per creare l'ancoraggio. 
   Si inizia con l’OSMOSI EMOZIONALE vicino a sulla copertina: lavoro sulla calma, gestione delle iniziative. è il cane a prendere l’iniziativa di andare sulla copertina e lo premio quando lo fa con la voce o con il cibo ( e io sto già lì a rilassarmi ). 
   Dopo un po’ che faccio questo, posso introdurre il masticativo. Altrimenti il cane usa la copertina per finire il masticativo e una volta fatto... mi alzo e ciao.
Il Facciamo creare al cane un’aspettativa positiva su quel luogo. NOI DOBBIAMO LAVORARE SULLE ASPETTATIVE DEL CANE, NON SUL COMPORTAMENTO NON SCORDIAMOCELO!`,

  "Educazione mentale": `<h3>Guardare oltre il comportamento</h3>
  <p>Per comprendere davvero il cane non basta osservare ciò che fa. Occorre andare oltre il comportamento visibile e interrogarsi su ciò che lo genera.</p>
  <p><b>BACKGROUND</b><br>Comprende la storia del cane e i suoi bisogni: le esperienze che ha vissuto e ciò di cui necessita.</p>
  <p><b>DOTAZIONI</b><br>Comprendono le sue capacità e le sue emozioni, cioè le risorse interne con cui affronta le diverse situazioni.</p>
  <p><b>DA DENTRO VERSO FUORI</b><br>L'obiettivo non è semplicemente modificare un comportamento esterno, ma favorire un cambiamento interno.</p>`,
  "EAM": `<p>Per mediare dobbiamo essere accreditati e proporre situazioni misurate:</p>
  <ul>
  <li> <b>Piano di sviluppo attuale</b>: tutto quello che l'individuo fa ora;</li>
  <li> <b>Piano di sviluppo prossimale</b>: tutto quello vicino ciò che l'individuo sa fare ora;</li>
  <li> <b>Piano di sviluppo potenziale</b>: tutto quello che l'individuo potrà biologicamente e potenzialmente fare in un prossimo futuro grazie al lavoro condotto.</li>
  </ul>`,
 "Cladogramma":`Dal più vicino al dna originale <ul> <li> Basenji</li><li>Spitz asiatici e primitivi</li><li> Spitz nordici, primitivi/compagnia asiatici e Schnauzer/Toy-Spitz</li><li>Toy americani e Terrier / Pinscher</li><li>Terrier britannici e gruppi misti/Nuovo Mondo</li><li>Pastori mediterranei, Levrieri/Sighthound e molossoidi locali</li>
 <li>Segugi / Scenthound, Spaniel, Retriever e Pointer/Setter</li><li>Pastori continentali/UK e Levrieri moderni</li><li>Molossoidi, Bull-type e cani da lavoro/guardia</li></ul>`,
  "Clicker": `Costruzione del significato:
  <ul><li><b>Familiarizzazione:</b>Associazione positiva al rumore &gt; Click quando prende i bocconcini a terra</li>
  <li><b>Pertinenza:</b>Siamo noi a fare click &gt; Click quando guarda genericamente nella nostra direzione</li>
  <li><b>Significato:</b> è lui che ci fa cliccare &gt; Click quando ci guarda negli occhi ( o esegue una richiesta già nota ) </li></ul>
  Metodi di induzione:
  <ul><li>Luring</li>
  <li>Target</li>
  <li>Capturing</li>
  <li>Free shaping</li></ul>`,
  "Indice motivazionale": `<p>Leva operativa dell’educatore, che bilancia: Valore attribuito all’attività; percezione di autoefficacia; costo richiesto al cane ( emotivo e cognitivo ). IM = V X A / C</p>
  <ul>
  <li> &gt; quanto è interessante questa attività?</li>
  <li> &gt; quanto mi sento capace?</li>
  <li> &gt; qual’è la posta in gioco?</li>
  </ul>
  <p>Interveniamo <b>scomponendo, semplificando, alzando</b> la posta in gioco</p>`,
  "Modalità di apprendimento": ` <h3>Apprendimento NON associativo:</h3>
   <ul><li><b>Assuefazione</b>:Scomparsa di una risposta conseguente ad un'esposizione ad uno stimolo in modo ripetitivo o continuativo, a cui non segue nessun tipo di rinforzo.</li>
   <li><b>Sensibilizzazione</b>:Esposizione ad uno stimolo ripetuto che il soggetto percepisce come dannoso o presentato in modo traumatico.</li></ul>
   <h3>Apprendimento associativo:</h3>
   <ul><li><b>Condizionamento classico</b>:</li>
   <li><b>Condizionamento operante</b>:</li></ul>
    <h3>Apprendimento latente:</h3> <p> Associazione di stimoli che avvengono in modo neutrale ( soprattutto nell'ambiente ), senza rinforzi espliciti e i cui apprendimenti non vengono messi immediatamente in pratica. (es: il gioco tra cuccioli che da competenze per l'età adulta ) </p>
     <h3>Imprinting:</h3> <p>Apprendimento istintivo ( slegato dall'esperienza dell'individuo ) che si realizza solo nei "periodi sensibili" e permette il <i>riconoscimento della specie</i>, <i>imprinting sessuale</i>,<i>imprinting alimentare.</i></p> 
     <h3>Apprendimento per Insight</h3> <p>Apprendimento che in situazioni nuove e improvvise, non permette un percorso per prove ed errori. <i>( es:.....)</i></p>
     <h3>Apprendimento sociale:</h3> <p>Apprendimento di nuovi schemi di comportamento grazie ad un fattore sociale.</p>
     <ul><li> <b>Apprendimento per imitazione</b>: basato sull'osservazione, genera le stesse conseguenze dell'individuo imitato, sull'individuo imitatore, generando un apprendimeno con comprensione delle intenzioni, considerazione delle aspettative e valutazione dei risultati </li>
     <li> <b>Cultura</b>: Apprendimento continuo, spesso latente e inplicito, dato dal coinvolgimento dell'individuo in dinamiche di gruppo, dove apprende modelli, ruoli, routine culturali.</li></ul>`,
  "Legge dell’effetto di Thorndike": `L'individuo agisce per prove ed errori fino ad individuare il comportamento che porta alla risoluzione del problema ( gatti affamanti nella problem-box con cibo fuori ) 1932 `,
  "Rinforzo": `<b>Positivo</b>: Aggiungo qualcosa per aumentare la frequenza di un comportamento.<i>"Bravo" dopo aver fatto una richiesta</i> <br> <b>Negativo</b> Tolgo qualcosa per aumentare la frequenza di un comportamento <i>pressione del guinzaglio che si toglie al rallentare del passo del cane.</i>`,
  "Punizione": `<b>Positiva</b>: Aggiungo qualcosa per diminuire la frequenza di un comportamento.<i>"No!" dopo un comportamento scorretto del cane</i> <br> <b>Negativo</b> Tolgo qualcosa per diminuire la frequenza di un comportamento <i> Levo il mio corpo quando il cane prova a saltarmi addosso.</i>`,
  "Livelli cognitivi": `<p> Estrapolati dai Livelli Logici (o Neurologici) di Robert Dilts. I livelli Logici sono un modello elaborato dallo psicologo Robert Dilts sulla base degli studi intrapresi da Gregory Bateson sulla cognizione e l’apprendimento. L’intento di Dilts era quello di semplificare il modo in cui la mente è organizzata, in funzione di interventi di psicoterapia e coaching.</p>
  <p>Ogni livello corrisponde a una determinata neurologia:</p>
  <ul style="padding-left: 20px;">
    <li style="margin-bottom: 6px;"><b>Ambiente</b> - Il "set" che usiamo, <i> esempi: Zona di lavoro (con o senza stimoli); ostacoli; rischi e risorse (guinzaglieria) </i> // [Livelli logici &gt; percezione - organi di senso - sistema nervoso periferico]</li>
    <li style="margin-bottom: 6px;"><b>Comportamento</b> - Cosa succede ed è visibile a tutti,  <i>esempi: Rinforzo positivo, modellamento (shaping) </i>// [Livelli logici &gt; apparato muscolo scheletrico - cervelletto - sistema nervoso piramidale]</li>
    <li style="margin-bottom: 6px;"><b>Capacità</b> - Le aree di competenza: motoria, sociale, cognitiva. <i>esempi: Sviluppo di: attenzione, concentrazione, autocontrolli, memoria, problem solving, intuito sociale, resilienza, orientamento e costruzione di mappe cognitive, socializzazione, ecc.</i> // [Livelli logici &gt; neocorteccia]</li>
    <li style="margin-bottom: 6px;"><b>Motivazioni</b> - Spinte interne o attitudini che orientano il cane in ambiente e comportamenti // [Livelli logici &gt; sistema limbico]</li>
    <li style="margin-bottom: 6px;"><b>Identità</b> - Unione di attitudini + carattere. <i>esempi: autoefficacia e sicurezza di esprimersi</i> // [Livelli logici &gt; sistema endocrino, linfatico e immunitario]</li>
    <li style="margin-bottom: 6px;"><b>Relazioni</b> -<i>Esempi: Base sicura, RDI, accreditamento</i> neuroni specchio, mente collettiva, "campo"</li>
  </ul>`
};

// 3. Dizionario delle Immagini (opzionale, una per termine)
const imagesDictionary = {
  "Legge dell’effetto di Thorndike": "immagini/esperimento-gatti.jpg",
   "Indice motivazionale":"immagini/indice-motivazionale.png",
  "Specie":"immagini/specie.JPG",
  "Cladogramma":"Cladogram.png"
};
