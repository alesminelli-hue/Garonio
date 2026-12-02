// =====================================================================
//  FRASI IN PIÙ · GRUPPO 3: CHIESA, SALUTE E PALESTRA
//  Don Peppino, Suor Carmela, Pastiglia, Dottor Mutua, Assunta, Sergente.
//  Formato: vedi src/data/frasi_personaggi.js.
// =====================================================================

export const FRASI_CHIESA_SALUTE = {

  // ------------------------------------------------------------------
  //  DON PEPPINO: parroco, Goodville United, confessionale, offerte
  // ------------------------------------------------------------------
  donPeppino: {
    saluti: [
      { t: "Figliolo, alle sette c'è la messa delle vecchine. Se vuoi venire, porta un cuscino. Le panche sono del Seicento. Anche le vecchine.", ore: [7, 9] },
      { t: "Buonasera, figliolo. A quest'ora confesso solo i peccati gravi. Quelli piccoli domattina.", ore: [18, 20] },
      { t: "Piove. Il campanile perde. Ogni goccia è una preghiera. Ne ho un secchio pieno.", meteo: 'pioggia' },
      { t: "Con la neve la chiesa è vuota. Il Signore è qui lo stesso. Anche il freddo. Il riscaldamento no.", meteo: 'neve' },
      { t: "Pace e bene, {soprannome}. Sì, anche in chiesa ti chiamano così. Il Signore ti chiama per nome. Io per soprannome. Siamo una squadra.", volte: 1 },
      { t: "Due volte in chiesa in un giorno? Figliolo, ti senti bene? Vuoi l'olio santo?", volte: '>1' },
      { t: "Figliolo! Era tanto che non ti vedevo. La Suor Carmela aveva già preparato il necrologio.", assente: '>=7' },
      { t: "Ho sentito Mister Mountain fin qui. Ho pregato per te. Poi ho pregato per lui. Ha più bisogno.", ricordo: 'mountain' },
      { t: "Ieri sera al Welcome? Non dirmi niente. Il Signore sa. Io immagino. La Suor Carmela calcola.", ricordo: 'night', entro: 1 },
    ],
    chiacchiere: [
      "La Goodville United ha perso tre a zero. Ho detto la messa in ventidue minuti. Non ce la facevo più. Il Signore perdona. Il Sergente, che era in prima fila, no.",
      "Ho benedetto il trattore di tuo padre. Il trattore è partito. Tuo padre ha detto «miracolo». Io ho detto «gasolio». Avevamo ragione tutti e due.",
      "In confessionale tuo padre viene una volta all'anno. Ci mette tre ore. Non per i peccati: per spiegarmi perché non sono peccati.",
      "Il Bubetto ha provato a vendermi il campanile. Il mio campanile. A me. Gli ho detto che è della Curia. Mi ha detto «allora te lo affitto».",
      "Le offerte della domenica: tredici euro, un bottone e una caramella. La caramella era buona.",
      "La processione di settembre è il momento più bello dell'anno. Tutto il paese dietro la statua. Tu davanti, a mangiare lo zucchero filato. Il Signore ha notato.",
      "Una volta il Gigante mi ha chiesto di benedire una mucca che non faceva il latte. L'ho benedetta. Il giorno dopo faceva il latte. Era un toro. Non ho capito cosa sia successo.",
      "Dico sempre: «ama il prossimo tuo». Mai detto «presta i soldi al prossimo tuo». Il Gigante lo sa bene.",
      "Il prete di Newbarley ha l'organo elettronico. Io ho la Balerion. Lui ha la tecnologia. Io ho la passione. E il mal di testa.",
      "Il Postman si confessa ogni venerdì. Non per i peccati: per raccontare. L'ho assolto dal peccato di prolissità. Ha detto «a proposito, la mia cascina, una volta...».",
      "Ho un sogno: una chiesa piena alla messa delle undici. L'unica volta che è successo c'era la neve fuori e il riscaldamento dentro. Il Signore lavora con quello che ha.",
      "La gente mi chiede: «Don Peppino, perché il Signore permette Mister Mountain?». Io dico: «per insegnarci la pazienza». Poi mi chiudo in sagrestia e mangio un panino.",
      "Il segreto di una buona predica? Cinque minuti. Mai di più. Dopo cinque minuti il Bepi russa e la gente ride. Dopo dieci ride anche il Signore.",
      "Ho trovato un cero acceso per i tuoi cachi rubati. L'aveva messo tua madre. Accanto c'era un cero per «chi li ha rubati, che gli vengano i vermi». Era sempre lei.",
      "Lavorare stanca, dice la gente. Anche il Signore il settimo giorno si è riposato. Tu ti riposi gli altri sei. Sei avanti.",
      "Il vino della messa lo compro dal Rodella. È buono. Troppo buono. La Suor Carmela conta le bottiglie. Io conto le messe. Non tornano mai.",
      "In sagrestia ho una radiolina. Per le partite. E per le previsioni del tempo. E per sentire cosa dice il Sindaco alla radio locale. Poi ne parlo nella predica.",
      "La Pina mi ha confessato che il Bepi le ha fatto la corte nel '62. Il Bepi mi ha confessato che la Pina gli ha fatto la corte nel '62. Uno dei due mente. In confessione. Brutto segno.",
      { t: "Domenica, figliolo. La messa delle undici. Se vieni, ti faccio leggere. Se leggi, la Suor Carmela non ti sgrida per un mese.", giorno: 'domenica' },
      { t: "Il sabato preparo la predica. La scrivo, la leggo, la straccio. Poi la domenica improvviso. Il Signore ispira. Il caffè aiuta.", giorno: 'sabato' },
      { t: "In primavera c'è la benedizione dei campi. Tuo padre mi fa benedire anche il campo del Potato. Poi gli dice che è suo. Il Signore si confonde.", stagione: 'primavera' },
      { t: "In estate la sagra del paese. Il prete fa la pesca di beneficenza. Il primo premio è un salame. Lo vince sempre il Tarcisio. Sospetto che il salame lo sappia.", stagione: 'estate' },
      { t: "Arriva Natale. Il presepe vivente. Quest'anno San Giuseppe lo fa il Sergente. Il bue lo fa il Potato. Si è offerto lui. Con entusiasmo.", stagione: 'inverno' },
      { t: "Sei agitato, figliolo. Siediti in fondo. Dieci minuti di silenzio. Il silenzio è gratis, e qui c'è sempre.", stress: '>70' },
      { t: "Sei stanco. La panca in fondo è quella più comoda. Il Bepi ci dorme dal 1990. Oggi è libera.", stanchezza: '>75' },
    ],
    storie: [
      [
        "Ti racconto del mio primo giorno qui. Era il 1988. Arrivo col pullman da Sunport, la valigia e un cappello di paglia. Scendo. Nebbia. Non vedevo la chiesa.",
        "Chiedo al primo che passa: «Dov'è la chiesa?». Era un uomo enorme con un trattore. Mi dice: «Sali». Salgo. Mi porta al bar. «La chiesa la trovi domani. Il bar è adesso».",
        "Era tuo padre. Mi ha offerto tre bianchini e mi ha detto: «Qui la gente è dura, ma il cuore è buono». Poi mi ha venduto il cappello di paglia. Il mio. Che mi era caduto sul trattore. L'ho ricomprato. Era il mio primo giorno. Ho capito subito tutto.",
      ],
    ],
    reazioni: {
      ride: ["Ridi, figliolo. Anche il Signore ride. Di solito di noi.", "Ecco, così. La gioia è una preghiera. Breve.", "Ahah! Me la segno per la predica di domenica."],
      gentile: ["Benedetto sia chi ascolta. Sei raro come una messa piena.", "Grazie, figliolo. Torna domenica. Ti racconto il resto in confessionale.", "Sei un bravo ragazzo. Tua madre ha ragione. A volte."],
      taglia: ["Va' in pace, figliolo. Di corsa, ma in pace.", "Il Signore ti perdona la fretta. Io un po' meno.", "Ciao, ciao. Ricordati la domenica. Anche solo il bar dopo."],
    },
  },

  // ------------------------------------------------------------------
  //  SUOR CARMELA: ordine, bacchetta, conta tutto, ha visto tutto
  // ------------------------------------------------------------------
  suoraCarmela: {
    saluti: [
      { t: "Alle otto la sagrestia è già pulita. Alle otto e cinque arrivi tu col fango. Ogni volta.", ore: [8, 10] },
      { t: "Sto chiudendo. Le candele si spengono alle sei. Anche quelle che hai acceso senza pagare.", ore: [17, 18] },
      { t: "Piove. Gli stivali fuori. Non è una richiesta.", meteo: 'pioggia' },
      { t: "Garonio. O {soprannome}, come dicono al bar. In chiesa si usa il nome di battesimo. Che ti ho dato io, quasi.", volte: 1 },
      { t: "Di nuovo qui. Hai dimenticato qualcosa o hai un peccato nuovo?", volte: '>1' },
      { t: "Era tanto che non ti vedevo. Ho chiesto in giro. Mi hanno detto «dorme». Ho detto «lo so, ma dove?».", assente: '>=7' },
    ],
    chiacchiere: [
      "Ho contato le candele. Ne mancano tre. Ho contato le monete. Ne mancano tre. Qualcuno ha acceso tre candele senza pagare. Ho una lista di sospetti. Sei il primo.",
      "Don Peppino dice che sono troppo severa. Io dico che lui è troppo buono. In mezzo c'è la chiesa, che sta in piedi.",
      "Al catechismo facevi le domande difficili. «Suora, il Signore dorme?». Ti ho detto di no. Hai detto «allora è stanco». Avevi otto anni e già cercavi una scusa.",
      "La bacchetta non la uso più. Ma la gente si ricorda. Basta che la tocco e il Bepi si sveglia.",
      "Lavo le tovaglie dell'altare ogni lunedì. A mano. Con la cenere. Come mia nonna. La lavatrice è un'invenzione del demonio. Ma la uso per le mie calze.",
      "Il Sergente della palestra viene a messa in tuta. Gli ho detto che la tuta non è un abito da chiesa. Ha detto che la palestra è il suo tempio. Gli ho detto che il tempio ha già un Proprietario.",
      "Il Gigante ha promesso un'offerta per il tetto della chiesa. Nel 2015. Il tetto perde ancora. Il Gigante pure: perde la memoria quando conviene.",
      "Quando ero novizia volevo andare in missione. Lontano. Mi hanno mandato qui. Ho capito che la missione era qui.",
      "Il presepe lo faccio io. Ogni anno aggiungo una statuina del paese. Quest'anno c'è il Tarcisio. Al posto del bue. Si è offeso. Il bue no.",
      "La Pina viene a confessarsi ogni giorno. Una volta le ho detto: «Pina, il Signore ha già capito». Lei ha detto: «Ma Lei no». Ha ragione. Io voglio sapere tutto.",
      "Il Postman è il miglior lettore della messa. Il problema è che continua dopo la lettura. Una volta ha fatto il Vangelo e la storia della sua cascina. Don Peppino ha dovuto suonare la campanella.",
      "Ti ricordi quando hai rubato le ostie? Non consacrate. Per la merenda. Ti ho trovato dietro l'altare con la bocca piena. Hai detto «sono buone». Avevi ragione. Non te l'ho mai detto.",
      "Il segreto per una chiesa pulita? Contare. Le panche, le candele, i libretti, le persone. Se il numero non torna, qualcuno ha fatto qualcosa. Di solito il Bubetto.",
      "Mi chiamano Suor Bacchetta. Non mi offendo. È un titolo guadagnato in quarant'anni di catechismo.",
      "Il vino della messa lo nascondo dietro la statua di San Rocco. Don Peppino lo sa. San Rocco anche. Siamo tre a saperlo. Il cane di San Rocco fa quattro.",
      "La Skeletor è venuta a confessarsi. Ha detto che ha rotto il naso al Moreno. Le ho chiesto se era pentita. Ha detto «del naso sì, del Moreno no». L'ho assolta a metà.",
      { t: "Il lunedì le tovaglie, il martedì i candelabri, il mercoledì il pavimento. Il giovedì riposo. Cioè conto le candele.", giorno: ['lunedi', 'martedi', 'mercoledi'] },
      { t: "La domenica ti voglio a messa. Pulito. Puntuale. Seduto in terza fila, dove ti vedo.", giorno: ['sabato', 'domenica'] },
      { t: "A Natale il presepe vivente. Se vuoi un ruolo, ci sono ancora le pecore. Le pecore non parlano. Ti si addice.", stagione: 'inverno' },
      { t: "In primavera pulisco la chiesa da cima a fondo. Ho trovato una gomma da masticare del 1998 sotto la terza panca. Era tua.", stagione: 'primavera' },
      { t: "Ieri sei svenuto, ho saputo. Ho acceso una candela per te. L'ho pagata io. Me li ridai quando puoi.", ricordo: 'svenuto', entro: 1 },
      { t: "Hai una faccia tesa. Il rosario aiuta. Cinquanta Ave Maria. O un caffè. Il rosario è gratis, il caffè no.", stress: '>70' },
    ],
    storie: [
      [
        "Ti racconto di quando è entrato un ladro in chiesa. Era il 2001. Di notte. Io dormivo in sagrestia perché il convento aveva il tetto rotto.",
        "Sento un rumore. Prendo la bacchetta. Esco. C'è un uomo con un sacco che sta prendendo i candelabri. Gli dico: «Quelli sono contati».",
        "L'uomo si è spaventato così tanto che ha lasciato il sacco e anche le scarpe. Il giorno dopo è venuto a confessarsi. Ha detto che non aveva mai visto una suora così arrabbiata. Era il Bubetto. Da allora, ogni Natale, porta un candelabro. Non chiedo da dove.",
      ],
    ],
    reazioni: {
      ride: ["Non si ride in chiesa. Ma fuori sì. Ti accompagno fuori.", "Ridi piano. San Rocco ti guarda.", "Mh. Una risata è concessa. Una."],
      gentile: ["Bravo. Ascoltare è una virtù. La seconda è pulire gli stivali.", "Grazie. Torna domenica. Terza fila.", "Sei cresciuto, Garonio. Poco. Ma sei cresciuto."],
      taglia: ["Vai. Ma il fango lo lasci qui, come sempre.", "Va bene. Ti ho visto. Come sempre.", "Ciao. La candela la paghi la prossima volta."],
    },
  },

  // ------------------------------------------------------------------
  //  IL DOTTOR PASTIGLIA: farmacista, una pillola per tutto
  // ------------------------------------------------------------------
  pastiglia: {
    saluti: [
      { t: "Buongiorno! La farmacia apre alle otto. Alle otto e un minuto c'è già la Sciura Ines per la pressione. Come va la sua?", ore: [8, 10] },
      { t: "Farmacia di turno stasera? No, sono io che resto. Per gli amici. E per il riscaldamento.", ore: [19, 20] },
      { t: "Con l'umidità tutti hanno le ossa che fanno male. Ho una crema. Si chiama «Nebbia via». Funziona come la nebbia: a volte.", meteo: ['pioggia', 'nebbia'] },
      { t: "Con questo caldo ho finito i sali minerali. Il Sergente li ha comprati tutti. Li mette nel caffè.", meteo: 'caldo' },
      { t: "Buongiorno, {soprannome}! Cosa le serve oggi? Una pillola per la stanchezza? Ce l'ho. Si chiama «letto».", volte: 1 },
      { t: "Di nuovo qui? Ha dimenticato qualcosa o ha un sintomo nuovo? I sintomi nuovi li adoro.", volte: '>1' },
      { t: "Ho saputo che è svenuto. Le preparo un integratore. Anzi due. Anzi, un pranzo.", ricordo: 'svenuto', entro: 1 },
    ],
    chiacchiere: [
      "Il Gigante compra le pastiglie per la pressione a scatoloni. Poi le regala a Mister Mountain. Si fanno i regali di pressione. È amicizia, alla loro maniera.",
      "Mi chiedono le pillole per dimagrire. Io do i fermenti lattici. La gente dimagrisce perché si preoccupa del prezzo.",
      "Il Bubetto ha provato a vendermi delle pillole «miracolose». Erano caramelle alla menta. Le ho comprate. Per me. Sono buone.",
      "Il dottor Mutua scrive le ricette che non si leggono. Io le leggo. Quarant'anni di esperienza. A volte invento. Finora nessuno è morto. Che io sappia.",
      "Ho una crema per le gambe da merlo. Si chiama «Polpaccio». Non fa niente. Ma il nome è incoraggiante.",
      "La Pina viene ogni giorno con un sintomo diverso. Lunedì il fegato, martedì la schiena, mercoledì il cuore. Il giovedì viene solo a raccontare il mercoledì.",
      "Lo sai che la gente si confida col farmacista più che col prete? Al prete dici i peccati. Al farmacista dici gli effetti collaterali.",
      "Ho uno sciroppo per la tosse alla ciliegia. La Skeletor ne prende tre bottiglie al mese. Non ha la tosse. Le piace la ciliegia.",
      "Il Tarcisio mi ha chiesto qualcosa per il fegato. Gli ho dato una scatola e un consiglio: smettere di bere. Ha preso la scatola.",
      "La farmacia era di mio padre. E prima di mio nonno, che faceva le pozioni coi tuorli d'uovo. Le uova le comprava dal Gigante. Dal nonno del Gigante. Una dinastia di truffe.",
      "Le pillole per dormire le vendo poco. Qui la gente dorme benissimo. Tu soprattutto. Ti conosco: sei la mia pubblicità negativa.",
      "Il Sergente compra le proteine in barattoli da cinque chili. Poi va al Kemal e mangia due kebab. Gli ho detto che si annullano. Mi ha fatto fare venti flessioni.",
      "Ho una teoria: il novanta per cento dei mali del paese viene dal Gigante. Lo stress. Il restante dieci per cento dal fritto della Loredana.",
      "Una volta ho sbagliato a dare una medicina. Ho dato un lassativo al posto di un'aspirina. Al Sindaco. Il giorno dell'inaugurazione del tombino. Non ha tagliato il nastro. È scappato.",
      "Mi chiedono se ho la pillola per la felicità. Ho il cioccolato fondente. Costa meno e funziona meglio.",
      { t: "Il lunedì è il giorno della gente che ha esagerato nel weekend. Io lo chiamo «lunedì antiacido».", giorno: 'lunedi' },
      { t: "Il sabato la gente compra le cose per la domenica: aspirine, antiacidi, digestivi. La domenica in Bassa è una gara di resistenza.", giorno: 'sabato' },
      { t: "In inverno vendo sciroppi, aerosol e fazzoletti. In inverno la farmacia è un teatro della tosse.", stagione: 'inverno' },
      { t: "In primavera arrivano le allergie. Il Potato è allergico al polline delle patate. Non sapevo che le patate avessero il polline. Lui sì.", stagione: 'primavera' },
      { t: "D'estate vendo crema solare a gente che lavora nei campi a torso nudo. Il Gigante la rifiuta. È color mattone dal 1975.", stagione: 'estate' },
      { t: "Ha la faccia di uno stressato cronico. Le do una camomilla. Doppia. E un consiglio: non ascolti suo padre dopo le sei.", stress: '>70' },
      { t: "Ha la faccia stanca. Vitamine? Caffè? Un pisolino? Io consiglio il terzo. È gratis e non ha effetti collaterali. Tranne il Gigante.", stanchezza: '>75' },
      "Il Kemal compra il bicarbonato a chili. Dice che è per il pane. Il kebab non ha il pane lievitato. Non faccio domande. Vendo bicarbonato.",
      "Ho una bilancia all'ingresso. La gente sale, guarda il numero e compra qualcosa per consolarsi. La bilancia l'ho tarata un chilo in più. È marketing.",
      "La Suor Carmela compra solo acqua ossigenata. Per disinfettare. Cosa, non lo so. Ma le panche della chiesa sono bianchissime.",
      { t: "Hai battuto una bestia? Ti servono cerotti, garze e un po' di gloria. La gloria non ce l'ho. I cerotti sì.", ricordo: 'bestia', entro: 2 },
    ],
    storie: [
      [
        "Le racconto del giorno che ho finito l'antiacido. Era il '97, sagra della porchetta. Alle nove di sera avevo venduto tutto. Il paese aveva mangiato tre maiali.",
        "Alle dieci c'era la fila fuori dalla farmacia. Gente piegata in due. Il Sindaco col bavaglio di porchetta. Il prete col rosario in mano. Io senza antiacido.",
        "Ho improvvisato: acqua, bicarbonato e limone. In bicchieri di plastica. Ne ho venduti duecento. Li ho chiamati «Rimedio Pastiglia». La gente me li chiede ancora. Costa due euro. È acqua e bicarbonato. È il mio miglior prodotto.",
      ],
    ],
    reazioni: {
      ride: ["Ridere fa bene. È il farmaco più economico. Non lo dica in giro.", "Ah, una risata! Ottimo per la digestione.", "Bene, bene. Le prescrivo un'altra storia domani."],
      gentile: ["Grazie. Lei è un paziente modello. Paziente, appunto.", "Torni presto. Ho sempre una pillola e una storia.", "Molto gentile. Le regalo una caramella balsamica. Sono senza zucchero. Non sanno di niente."],
      taglia: ["Arrivederci. Si copra.", "Va bene. Ma lo scontrino lo prende?", "Buona giornata. Non si stressi. Ecco, è già tardi."],
    },
  },

  // ------------------------------------------------------------------
  //  IL DOTTOR MUTUA: medico condotto, certificati, «dica trentatré»
  // ------------------------------------------------------------------
  dottorMutua: {
    saluti: [
      { t: "Le visite iniziano alle otto. Lei è il primo. Non succede mai. È malato davvero?", ore: [8, 9] },
      { t: "Sto chiudendo. Se è grave entri. Se non è grave torni domani. Se è suo padre, scappi.", ore: [18, 19] },
      { t: "Con l'influenza in giro la sala d'attesa è piena. Lei si sieda in fondo e non tossisca verso l'Assunta.", stagione: 'inverno' },
      { t: "Buongiorno, {soprannome}. Non mi guardi così: è scritto nella sua cartella. A matita. L'ha scritto l'Assunta.", volte: 1 },
      { t: "Di nuovo qui? Ipocondria o affetto? Non risponda: è ipocondria.", volte: '>1' },
      { t: "Ha la faccia di uno che è svenuto. Non me lo dica: è svenuto. Si sieda. Dica trentatré. Bene. Mangi.", ricordo: 'svenuto', entro: 1 },
    ],
    chiacchiere: [
      "Il suo peso è centoventi chili. Il suo colesterolo è centoventi. La sua pressione è centoventi. Lei è un uomo coerente.",
      "Le gambe da merlo e le braccia da gorilla. Clinicamente si chiama «sviluppo disomogeneo». In paese si chiama «Garonio».",
      "Suo padre è venuto a farsi controllare il cuore. Il cuore è perfetto. Ho chiesto come fa. Ha detto: «Non lo uso».",
      "Ho fatto le analisi al Tarcisio. Il laboratorio ha chiamato per sapere se era un errore. Gli ho detto di no. Hanno chiesto se era un cavallo. Gli ho detto di no. Hanno detto: «allora è un miracolo».",
      "Mangiare meno. Muoversi di più. Dormire otto ore. Lei fa una delle tre. Indovini quale.",
      "Ho in sala d'attesa una rivista del 1998. La gente la legge ancora. Dice che è più aggiornata del telegiornale.",
      "La Pina viene ogni lunedì con un sintomo nuovo. L'ultima volta aveva «le orecchie tristi». Le ho dato un'aspirina e le ho detto di parlare meno al telefono. È guarita.",
      "Il Sergente si è fatto male alla schiena facendo i piegamenti. Gli ho detto di riposare. Ha fatto i piegamenti col busto. A letto.",
      "Ho studiato sei anni a Goodthought. Il professore di anatomia diceva: «La Bassa ha tre malattie: la nebbia, il fritto e la noia». Aveva ragione su tutte e tre.",
      "Il veterinario Sbrana e io giochiamo a briscola il giovedì. Lui cura le mucche, io i contadini. A fine partita ci scambiamo i pazienti. Nessuno se ne accorge.",
      "Mi chiedono la ricetta per gli occhiali. Io dico: «Lei vede bene, è la nebbia». Risparmio a tutti un sacco di soldi.",
      "Il certificato di malattia per lei. Diagnosi: «allergia acuta al lavoro». Suo padre l'ha appeso in cucina. Come trofeo. O come minaccia.",
      "L'Assunta è un'infermiera straordinaria. Ha fatto più punture lei di tutto l'ospedale di Newbarley. Le fa anche a chi non ne ha bisogno. Per allenarsi.",
      "Il medico della mutua guadagna poco e lavora tanto. Quindi sono l'unico in paese che la capisce, Garonio. Io però almeno faccio finta di lavorare.",
      "Il consiglio più importante che do? Non andate su internet a cercare i sintomi. Il Tarcisio l'ha fatto. Pensava di essere incinto.",
      { t: "Il lunedì la sala è piena di gente che si è fatta male nel fine settimana. Il martedì è piena di gente che si è fatta male il lunedì.", giorno: 'lunedi' },
      { t: "D'estate tutti si scottano. Il Gigante no. Il Gigante ha la pelle del trattore. Ho chiesto un campione per la scienza. Mi ha detto di andare a lavorare.", stagione: 'estate' },
      { t: "In autunno arriva l'influenza. In inverno arriva l'influenza nuova. In primavera arriva l'influenza vecchia che torna. Io vaccino tutto. Anche il gatto dell'Assunta.", stagione: ['autunno', 'inverno'] },
      { t: "Ha la pressione alta. Si vede dal colore. Respiri. Pensi a una cosa bella. Non a suo padre. Una cosa BELLA.", stress: '>70' },
      { t: "È esausto. Le prescrivo un giorno di riposo. Suo padre lo cancellerà. Ma io l'ho prescritto. La medicina ha fatto la sua parte.", stanchezza: '>75' },
      "Le ho misurato la pressione col bracciale grande. Quello per il Gigante. Il suo braccio ci sta largo. Il bicipite no.",
      "Il Bubetto mi ha portato un certificato medico da firmare. Già compilato. «Il paziente è idoneo a tutto». Gli ho chiesto per cosa serviva. «Per tutto», ha detto.",
      "Ho un paziente che viene solo per farsi misurare il peso. Ogni settimana. Poi va dal Kemal. È il Sergente. Non gliel'ho detto io.",
      "Il Filosofo del fienile non viene mai. Una volta l'ho visitato nel fienile. Mi ha chiesto: «Dottore, cos'è la salute?». Gli ho detto: «Mangiare e lavarsi». Si è offeso.",
      "Il mio stetoscopio è del 1979. Sento meglio coi tappi nelle orecchie. Non chiedermi come. Medicina di campagna.",
      { t: "Hai lavorato tanto, oggi. Si vede. Bevi acqua, mangia leggero e non ascoltare tuo padre fino a domani.", missione: 'fatta' },
    ],
    storie: [
      [
        "Le racconto la mia visita più strana. Era il 2005. Entra un uomo coi baffi e il fischietto. Boss MM. Mi dice: «Dottore, sento delle voci».",
        "Gli chiedo: «Che voci?». Mi dice: «Fiiii. Fiiii». Lo visito. Orecchie pulite. Cuore normale. Testa... normale per il paese. Non capisco.",
        "Poi lui tossisce e fa «fiii». Aveva ingoiato il fischietto. Il fischietto di scorta. Gliel'ho tolto con una pinza. Me l'ha regalato. È appeso in studio. Ogni tanto lo uso per chiamare l'Assunta. Lei non viene.",
      ],
    ],
    reazioni: {
      ride: ["Ridere abbassa la pressione. Continui.", "Ah, ride. Buon segno clinico.", "Questo lo segno in cartella: «paziente di buon umore». Raro."],
      gentile: ["Grazie. Lei è il primo paziente che ascolta il medico. Lo scrivo.", "Torni la prossima settimana. Per la storia, non per la visita.", "Bravo. Adesso faccia anche quello che le dico. Una cosa su tre."],
      taglia: ["Va bene, vada. Venti euro.", "Arrivederci. Se peggiora, è colpa sua.", "Vada, vada. Ma mangi meno fritto."],
    },
  },

  // ------------------------------------------------------------------
  //  L'INFERMIERA ASSUNTA: sala d'attesa come caserma
  // ------------------------------------------------------------------
  assunta: {
    saluti: [
      { t: "Sono le otto. Fila in ordine di arrivo. Lei è arrivato dopo la Sciura Ines, che è arrivata alle sei. Per il riscaldamento.", ore: [8, 9] },
      { t: "Chiudiamo alle sei. Sono le cinque e mezza. Se ha un'emergenza, la riassuma in una frase.", ore: [17, 18] },
      { t: "Piove: la sala d'attesa è piena di gente che non è malata. Sono qui per l'asciutto. Li conto lo stesso.", meteo: 'pioggia' },
      { t: "Ah, il {soprannome}. Si sieda. Non si sieda lì. Lì no. Ecco, lì.", volte: 1 },
      { t: "Di nuovo qui? Il numero di stamattina non vale più. Ne prenda un altro.", volte: '>1' },
      { t: "Era tanto che non veniva. O è guarito o è morto. Dalla faccia, una via di mezzo.", assente: '>=7' },
    ],
    chiacchiere: [
      "Ho una regola: in sala d'attesa non si parla di malattie. Si parla degli altri. Le malattie le dite al dottore. Gli altri li dite a me.",
      "La Sciura Ines viene ogni mattina. Dice che è per la pressione. È per il riscaldamento e per sapere chi entra. Le ho dato una sedia fissa. Con il suo nome.",
      "Il dottor Mutua visita in dieci minuti. I dieci minuti dello studio sono come i minuti del bar: elastici.",
      "Lei ha paura delle punture, me lo ricordo. A sei anni ha morso il dottore. A dodici ha morso me. A trenta ha detto «faccia piano». Un progresso.",
      "Ho un cassetto con tutte le scuse per i certificati. «Mi ha morso una nutria». «Il trattore mi è caduto addosso». «Il Gigante mi ha guardato». La sua è sempre l'ultima.",
      "La Noemi è brava, ma dolce. Io sono brava e basta. Insieme facciamo un'infermiera normale.",
      "Il Tarcisio è venuto con una scheggia di legno nel dito. L'ha portata per tre settimane. Diceva che era «una compagnia». Gliel'ho tolta. Gli è mancata.",
      "Il Postman è venuto per un mal di gola. Ha parlato per un'ora del mal di gola. Il mal di gola è peggiorato. Gli ho dato una pastiglia e un ordine: zitto per tre giorni. Ce l'ha fatta per tre minuti.",
      "La sala d'attesa ha dodici sedie. In inverno ce ne vorrebbero trenta. In estate ne basterebbero due. Io ho chiesto le sedie pieghevoli al Comune nel 2004. Il Cavilli ha aperto la pratica.",
      "Quando ero giovane volevo fare l'infermiera in un grande ospedale di città. Sono finita qui. In città avrei curato malati. Qui curo il paese. È più difficile.",
      "Le rose vicino alla porta le ho piantate io. Una rosa per ogni paziente che mi ha ringraziato. Sono sei rose. In trent'anni.",
      "Il dottore dice che ho le mani pesanti. Io dico che i pazienti hanno la pelle leggera. È una questione di punti di vista.",
      "La Skeletor è venuta con il polso slogato. Ha detto «non è niente». Le ho fatto la fasciatura. È uscita e ha tirato un pugno al sacco del Sergente. Col polso fasciato. Ha rotto il sacco.",
      "Il Gigante non è mai venuto. In quarant'anni. Una volta si è tagliato un dito col falcetto. Se l'è cucito da solo. Con lo spago delle balle. Ha detto che il punto era migliore del mio. Aveva ragione.",
      { t: "Il lunedì sono tutti malati. Il venerdì sono tutti guariti. Il weekend fa miracoli. Il dottore no.", giorno: ['lunedi', 'venerdi'] },
      { t: "D'estate arrivano le punture d'insetto, le scottature e i colpi di calore. Lei ha avuto tutte e tre in un giorno, l'anno scorso. Un record.", stagione: 'estate' },
      { t: "In inverno la sala d'attesa è piena di influenza. Metto la mascherina a tutti. Anche al dottore. Soprattutto al dottore.", stagione: 'inverno' },
      { t: "Ha una faccia stressata. Si sieda vicino alla finestra. Guardi fuori. Non guardi il Tarcisio, che peggiora le cose.", stress: '>70' },
      { t: "Ho saputo di Mister Mountain. Ho la pressione alta anch'io quando passa davanti. Lo spio dalla finestra. Ha la pressione a duecento. Si vede dai baffi.", ricordo: 'mountain' },
    ],
    storie: [
      [
        "Le racconto del parto più veloce della storia del paese. 1993. Una signora entra in sala d'attesa, si siede e dice: «Credo che stia arrivando».",
        "Il dottore era al bar. Io ero sola. La signora ha detto: «Non c'è tempo». Ho chiuso la porta, ho messo il cartello «torno subito» e mi sono rimboccata le maniche.",
        "In dodici minuti è nato un bambino di quattro chili. La signora ha detto: «Lo chiamo come lei, Assunta». Era un maschio. L'ha chiamato Assunto. Oggi ha trent'anni e lavora al Consorzio. Quando mi vede mi dice «zia». Non sono sua zia. Ma ci siamo conosciuti in fretta.",
      ],
    ],
    reazioni: {
      ride: ["Non si ride in sala d'attesa. Fa venire voglia agli altri.", "Mh. Rida pure. Ma dopo la puntura.", "Bene. Una risata in sala d'attesa è rara come un paziente puntuale."],
      gentile: ["Grazie. Le pianto una rosa. Siamo a sette.", "Lei è educato. Le do il numero tre, la prossima volta.", "Si vede che sua madre l'ha cresciuto bene. Il resto l'ha fatto il Gigante."],
      taglia: ["Arrivederci. Il numero lo butto.", "Vada, vada. Tanto torna.", "Va bene. La puntura gliela faccio la prossima volta. Più forte."],
    },
  },

  // ------------------------------------------------------------------
  //  IL SERGENTE: palestra «Bicipite d'Oro», naja, flessioni, recluta
  // ------------------------------------------------------------------
  sergente: {
    saluti: [
      { t: "RECLUTA! Le sette! All'alba si suda! Tu sei ancora mezzo addormentato. Sudi da addormentato, allora.", ore: [7, 9] },
      { t: "Recluta! La sera è per i veri soldati. E per quelli che non hanno una vita. Benvenuto.", ore: [20, 23] },
      { t: "Piove? Perfetto. La pioggia tempra il carattere. Fuori! Dieci giri della piazza! ...Va bene, cinque. Va bene, dentro.", meteo: 'pioggia' },
      { t: "Caldo? Al fronte faceva più caldo. Non ero al fronte. Ma lo so.", meteo: 'caldo' },
      { t: "Dr. Pippetta! Sì, lo so come ti chiamano. In palestra i soprannomi si guadagnano. Il tuo l'hai guadagnato fissando il rack.", volte: 1 },
      { t: "Di nuovo qui oggi? Due allenamenti in un giorno? Recluta, sono commosso. Non dirlo a nessuno.", volte: '>1' },
      { t: "Due mesi! Due mesi che non vieni! Tre giorni sì e due mesi no. Lo dice anche la canzone. Fai venti flessioni per ogni settimana. Sono centosessanta.", assente: '>=10' },
      { t: "Hai battuto una bestia! RECLUTA! Questo è spirito! Ti do il distintivo. È un tappo di birra. Ma è un distintivo.", ricordo: 'bestia', entro: 3 },
    ],
    chiacchiere: [
      "La palestra «Bicipite d'Oro» l'ho fondata nel 1998. Il bicipite d'oro era il mio. Adesso è d'argento. Ma la palestra si chiama ancora così.",
      "Recluta, tre giorni sì e due mesi no non è un programma di allenamento. È una storia d'amore finita male.",
      "Al rack ti ho visto guardare la Skeletor. Occhio scanner. Recluta, al rack si guarda il bilanciere. Le ragazze si guardano allo specchio. Di sfuggita. Come un uomo.",
      "Il Bruno «il Toro» solleva centoventi chili. Poi al bar non solleva il portafoglio. Il muscolo più debole del paese è quello del portafoglio.",
      "La naja l'ho fatta a Frostburg. In fureria. Scrivevo i turni. Ma con molta forza. Le penne si spezzavano.",
      "Ho appeso al muro una foto di me nel 1985. Pesavo ottanta chili di muscoli. Adesso peso novanta chili di ricordi.",
      "Il segreto dei muscoli? Mangiare proteine, dormire otto ore e non andare al Kemal di notte. Io ci vado. Piango nella piadina. Ma pago.",
      "Braccia da lottatore, gambe da merlo. Recluta, il leg day esiste. Lo so che lo salti. Lo sanno anche le tue ginocchia.",
      "Tra un set e l'altro qualcuno scoreggia in silenzio. Lo so che sei tu. Il silenzio ti tradisce: sei l'unico che sorride.",
      "La Blu Belga fa le lezioni di corsa sulla capezzagna. Ci sono andato. Mi ha staccato al primo chilometro. Mi ha aspettato al secondo. Mi ha portato a casa al terzo.",
      "Ho comprato una macchina per gli addominali dal Bubetto. Quando l'ho montata, era un tavolo da stiro. Lo uso lo stesso. Faccio i crunch e stiro le canottiere.",
      "Ogni mattina faccio cento flessioni. Le prime dieci sono flessioni. Le altre novanta sono un'opinione.",
      "Recluta! Lo specchio non è per ammirarsi. È per controllare la postura. ...Va bene, anche per ammirarsi. Ma con la postura giusta.",
      "Il Dottor Mutua mi ha detto di rallentare. Gli ho detto di accelerare. Siamo rimasti a metà strada. Ora faccio le flessioni lente.",
      "La Pina mi chiede sempre se sono sposato. Le dico «con la palestra». Lei dice «e la palestra è contenta?». No. La palestra ha l'umidità.",
      "Il mio sacco da boxe si chiama Mister Mountain. Non dirglielo. Ogni volta che urla, io colpisco il sacco. Il sacco è al terzo cambio.",
      "In palestra gira la canzone del Dr. Pippetta. A rotazione. La gente fa i set a tempo di musica. Tu fai i set a tempo di pausa.",
      { t: "Il lunedì si fa petto. Tutti fanno petto il lunedì. È la legge universale delle palestre. Anche a Frostburg.", giorno: 'lunedi' },
      { t: "Il venerdì si fanno le gambe. Il venerdì la palestra è vuota. Capisci il problema, recluta?", giorno: 'venerdi' },
      { t: "In primavera tutti vengono per la «prova costume». A giugno scompaiono. La prova costume la fanno sul divano.", stagione: 'primavera' },
      { t: "D'inverno la palestra si riempie. Tutti vogliono bruciare il panettone. Il panettone vince sempre.", stagione: 'inverno' },
      { t: "Recluta, sei stressato! Il sacco è lì. Dagli dieci pugni. Immagina che sia... chi vuoi tu. Io immagino sempre lo stesso.", stress: '>70' },
      { t: "Sei stanco? Al fronte non eravamo stanchi. Eravamo morti. Ma in piedi. Siediti, va.", stanchezza: '>75' },
    ],
    storie: [
      [
        "Recluta, ti racconto della gara di braccio di ferro del 2002. Sagra della Bassa. Io contro tuo padre. In palio: un prosciutto e l'onore.",
        "Tre minuti di gara. Il tavolo tremava. La gente urlava. Il Tarcisio ha scommesso la casa. Su di me. Tuo padre mi guardava come si guarda una nutria.",
        "Alla fine si è rotto il tavolo. Pareggio. Il prosciutto l'abbiamo diviso. L'onore no. Ogni anno tuo padre mi dice «quest'anno ti batto». Ogni anno porto un tavolo nuovo. È la nostra amicizia. Il Tarcisio ha ancora la casa per miracolo.",
      ],
    ],
    reazioni: {
      ride: ["RECLUTA! Si ride dopo la serie, non durante!", "Ridi? Bene. Gli addominali lavorano anche così.", "Ahah! Venti flessioni per la risata. Dai."],
      gentile: ["Recluta, sei un buon soldato. Dentro. Molto dentro.", "Grazie. Domani si fa gambe. Non scappare.", "Bene. Il rispetto si guadagna. Tu ne hai guadagnato un grammo."],
      taglia: ["Diserzione! ...Va bene, vai. Domani sei qui alle sette.", "Recluta, il divano non è un attrezzo!", "Ciao. Scappi come al leg day."],
    },
  },
};
