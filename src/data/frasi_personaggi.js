// =====================================================================
//  FRASI IN PIÙ PER I PERSONAGGI (si aggiungono a quelle di png.js / dentro.js)
//  Ogni voce: saluti, chiacchiere, storie a puntate, reazioni alle risposte di Garonio.
//  Una frase può avere condizioni (vedi src/frasi.js): { t: '...', ore: [6, 11], meteo: 'pioggia' }.
//  {soprannome} = uno dei soprannomi di Garonio a caso (non nelle storie a puntate).
//  Fonte di molte battute: le canzoni della radio (tutte parlano di Garonio).
// =====================================================================

export const FRASI_PERSONAGGI = {

  // ------------------------------------------------------------------
  //  GUARDIA TARANTOLA: fischia sempre, sospetta di tutti, regolamento suo
  // ------------------------------------------------------------------
  guardia1: {
    saluti: [
      "Alt. Chi va là. Ah, sei tu. Vai pure. No, aspetta: chi va là?",
      "Fiii! Questo era per te. Quello di prima era per un'anatra.",
      { t: "Alle sei del mattino nel parco ci sono solo io, gli aironi e i colpevoli. Tu cosa sei?", ore: [6, 8] },
      { t: "Sotto la pioggia il fischietto fa «glu». Lo so. Non ridere. Fiii... glu.", meteo: 'pioggia' },
      { t: "Con la nebbia fischio a caso. Qualcuno risponde sempre. Non voglio sapere chi.", meteo: 'nebbia' },
      { t: "Con questo caldo il regolamento si scioglie. Il comma tre è già andato.", meteo: 'caldo' },
      { t: "Hai una faccia da {soprannome}. È un'osservazione di servizio, non un'offesa.", volte: 1 },
      { t: "Di nuovo tu? Due passaggi nel parco in un giorno sono «sospetto», tre sono «residenza».", volte: '>1' },
      { t: "Ho saputo della multa. Non era mia. Peccato: era una bella multa.", ricordo: 'multa' },
      { t: "Sei stato di sera al Night, vero? Hai i brillantini sulle sopracciglia. Lo scrivo? No. Ma lo penso.", ricordo: 'night', entro: 1 },
    ],
    chiacchiere: [
      "Ho un fischio per ogni infrazione. Uno corto: rifiuti. Due corti: cane senza guinzaglio. Uno lungo: mi annoio.",
      "Boss MM mi ha dato un fischietto nuovo. Di plastica. Io rivoglio quello di latta: quello faceva paura.",
      "Ho fermato un airone perché attraversava fuori dalle strisce. Le strisce nel parco non ci sono. Infatti l'ho lasciato andare. Con un avvertimento.",
      "Il Brambilla scrive tutto. Io invece mi ricordo tutto. Lui ha un blocchetto, io un rancore.",
      "Nel parco ci sono le nutrie. Sono tante. Io le conto ogni mattina. Ogni mattina sono una in più. Qualcuno le porta.",
      "Lo vedi quel cartello «vietato raccogliere funghi»? L'ho messo io. Così i funghi sono tutti miei.",
      "Quei porcini sotto la quercia, ieri. Ci sei passato davanti tre volte. Sotto il naso, Garonio. Li ho raccolti io. Per sequestro.",
      "Le tue piante di cachi? Non le ho viste partire. Ma se qualcuno ha dei cachi nuovi in giardino, me lo dici. Pota, è un caso aperto.",
      "Dicono che sono severo. Ho fatto un verbale a mia madre. Per amore della legge. E perché mi aveva svegliato.",
      "In paese ti chiamano Mister Scarogna, lo sai? L'ultima volta che sei passato di qui è caduto un ramo. Coincidenza. Lo scrivo lo stesso.",
      "Ho visto il tuo trattore passare sulla provinciale. A destra, a sinistra, a destra. Sembrava un valzer. Non è vietato. Ancora.",
      "Il mio sogno? Una torretta. Con la sirena. E un cartello: «Qui comanda Tarantola». Il Comune dice che non ci sono i soldi. Io dico che non c'è la volontà.",
      { t: "Domenica il parco si riempie di famiglie. Io fischio tutto il giorno. La sera ho le labbra come un trombettista.", giorno: 'domenica' },
      { t: "Di sera il parco cambia. Le panchine parlano. Le siepi si muovono. Io fischio e scappano tutti. Anche i lampioni.", ore: [19, 24] },
      { t: "La neve copre le impronte. Per un sorvegliante è un incubo. Per un colpevole è Natale.", meteo: 'neve' },
      { t: "D'estate la gente fa il picnic nel parco. Io passo e guardo i panini. Non è un controllo. È fame.", stagione: 'estate' },
      { t: "In autunno cadono le foglie. Ognuna è un rifiuto abbandonato. Ho provato a multare l'albero. Non firma.", stagione: 'autunno' },
      { t: "Mister Mountain ti ha dato una lezione, eh? Lo sentivo urlare fino al ponte. Ho fischiato per coprirlo, per decenza.", ricordo: 'mountain' },
      { t: "Hai battuto una bestia! Nel parco abbiamo un regolamento anche per quello. Articolo nove: «applaudire con moderazione». Clap.", ricordo: 'bestia', entro: 3 },
      { t: "Hai la faccia di uno che ha tanti soldi. Nel parco il denaro non serve. Però se me ne lasci cadere uno, lo sequestro.", soldi: '>500' },
      { t: "Sei stanco morto. Se ti addormenti su una panchina ti devo svegliare. Con il fischietto. Nell'orecchio.", stanchezza: '>75' },
      { t: "Sei rosso come un peperone. Respira. Se ti arrabbi nel parco è disturbo della quiete. Ho un fischio apposta.", stress: '>75' },
    ],
    storie: [
      [
        "Ti racconto del Grande Furto delle Panchine. Una notte d'agosto sparisce una panchina. La mattina dopo, un'altra. Io comincio a dormire sul posto.",
        "Dormendo sulle panchine scopro una cosa: sono comodissime. Ne sparisce una terza. Quella su cui dormivo. Io mi sveglio per terra.",
        "Finale: le panchine erano a casa del Bubetto. Le vendeva come «sedute da giardino, stile rustico». Le ho riportate. Una l'ho tenuta. Per le indagini.",
      ],
      [
        "Hai mai visto un cigno arrabbiato? Io sì. Nel '98. Mi ha inseguito per tutto il giro ovest. Io fischiavo, lui fischiava di più.",
        "Mi sono chiuso nel casotto. Lui ha aspettato fuori tre ore. Ogni tanto bussava. Col becco. Educato, devo dire.",
        "Alla fine ho dovuto chiamare il Sergente della palestra. È arrivato in canottiera, ha guardato il cigno, il cigno ha guardato lui. Se ne sono andati insieme. Non so altro.",
      ],
    ],
    reazioni: {
      ride: ["Non c'è niente da ridere. Fiii! Ecco, adesso sì.", "Ridere nel parco è consentito. Fino a sessanta decibel.", "Ti sei divertito? Sono tre euro. No, scherzo. Forse."],
      gentile: ["Finalmente uno che rispetta l'autorità. Ti fischio piano, la prossima volta.", "Ti racconto il resto un'altra volta. Adesso ho un giro da fare.", "Sei a posto, tu. Lo scrivo dal Brambilla: «a posto». Prima volta che lo scriviamo."],
      taglia: ["Circolare, circolare. Infatti. Bravo.", "Hai fretta? Anch'io. La fretta è sospetta. Ti tengo d'occhio.", "Ciao a te. Fiii. Questo era un ciao offeso."],
    },
  },

  // ------------------------------------------------------------------
  //  LA RINA DELL'ALIMENTARI: sa tutto di tutti dalla spesa che fanno
  // ------------------------------------------------------------------
  rina: {
    saluti: [
      { t: "Garonio! Il pane è appena arrivato. Toccalo, senti com'è caldo. Non quello: quello è il gatto.", ore: [7, 9] },
      { t: "Si chiude tra poco. Prendi quello che vuoi, ma senza filosofia. La filosofia la faccio io.", ore: [19, 20] },
      { t: "Con la pioggia entrano tutti a ripararsi e nessuno compra. Tu compri? Allora puoi stare.", meteo: 'pioggia' },
      { t: "Con questo caldo il burro va venduto in fretta o diventa olio. Vuoi dell'olio?", meteo: 'caldo' },
      { t: "Ecco il mio {soprannome} preferito. Hai fame o vuoi solo sapere le cose?", volte: 1 },
      { t: "Oh, ci sei anche tu! Credevo ti avessero spedito in un altro paese. Mi hanno detto Frostburg. Il Bepi dice tutto.", assente: '>=5' },
      { t: "Tua mamma è passata a chiedermi se mangi. Le ho detto «come un trattore». Era contenta. Poi preoccupata.", una: true },
      { t: "Di nuovo qui? Se continui così ti faccio la tessera. Dieci timbri e un salame.", volte: '>1' },
      { t: "Hai una faccia stanca, cocco. Ti do una mela. Gratis. No, cinquanta centesimi. È per la faccia.", stanchezza: '>75' },
      { t: "Questa è la Rina che vede tutto: tu oggi hai fatto il compito del Gigante. Si vede da come cammini.", missione: 'fatta' },
    ],
    chiacchiere: [
      "Dalla spesa capisco tutto. Il Moreno compra il tonno da solo: è single. La Pina compra due spazzolini: non è single. Il Sindaco compra i Tic Tac: ha un appuntamento.",
      "La tua Mamma ogni lunedì prende il salame. Il martedì dice a tutti che tu mangi troppo salame. Io faccio finta di niente. Il salame lo so io.",
      "Una volta in paese ti chiamavano Pappa Garonio, ricordi? Perché nel mio negozio una piadina durava venti secondi. Io cronometravo.",
      "Il Bubetto mi ha proposto di vendere il suo formaggio. Ho chiesto da quale mucca. Mi ha detto «da quella che c'è». Non l'ho preso.",
      "Mi chiedono sempre lo sconto. Io dico «per te sì». Poi lo faccio. Sul prezzo che ho alzato prima. È matematica, cocco.",
      "La Sciura Ines viene ogni giorno a comprare un etto di prosciutto. Uno. Così ha una scusa per uscire. E per sapere le cose. Siamo colleghe.",
      "L'altro giorno è entrato uno con le braccia enormi e le gambe da merlo. Ho pensato «questo è Garonio». Era Garonio.",
      "Il segreto di un'alimentari? Il bancone alto. Così la gente si appoggia e parla. E io ascolto mentre affetto. Affetto anche le storie.",
      "Pota, cocco: chi ha rubato i tuoi cachi li ha venduti a me. Non lo sapevo! Erano buonissimi, però. Te ne ho tenuto uno.",
      "La Loredana del bar mi ha chiesto trenta tartine in più per l'aperitivo. «Viene Garonio», ha detto. Come se arrivasse una grandinata.",
      "Il Kemal mi compra le cipolle a cassette. Gli ho chiesto perché tante. Ha detto «il kebab». Io dico che piange per amore e non vuole che si sappia.",
      "Ho un quaderno dei debiti. Il Tarcisio è a pagina tre. Pagina tre, quattro, cinque. Sei è un disegno: me l'ha fatto per pagare.",
      { t: "Il lunedì arrivano i formaggi freschi. Il lunedì quindi è il giorno più bello della settimana. Non discutere.", giorno: 'lunedi' },
      { t: "Il sabato tutti fanno la spesa per la domenica, poi la domenica vanno a mangiare dalla suocera. Il frigo di tutto il paese è pieno di cose comprate il sabato.", giorno: 'sabato' },
      { t: "In inverno vendo il brodo di dado a chili. La gente dice «è fatto in casa». Sì. In casa di una fabbrica.", stagione: 'inverno' },
      { t: "In primavera arrivano le fragole. La gente le compra, le guarda, le fotografa. Poi le mangia il cane.", stagione: 'primavera' },
      { t: "Con la neve viene solo chi abita vicino. Cioè tu, cocco. Siediti, ti faccio un tè. Il tè lo pago io, la neve la paga il Comune.", meteo: 'neve' },
      { t: "Ho sentito che Mister Mountain ti ha fatto la predica. Prendi un cioccolatino. Non risolve niente, però è al latte.", ricordo: 'mountain' },
      { t: "Mi hanno detto che sei svenuto. Ti ho preparato due banane e un succo. Ti conosco: le banane le mangi, il succo me lo restituisci.", ricordo: 'svenuto', entro: 1 },
      { t: "Hai i soldi in tasca, cocco, si sente dal tintinnio. Il Bubetto ha l'orecchio fino come me: stai attento.", soldi: '>500' },
      { t: "Sei a secco? Ti segno qualcosa sul quaderno. Ma a pagina due, che è quella delle persone serie.", soldi: '<10' },
      { t: "Hai la ragazza, eh? È passata a comprare la crema per le mani e lo spumante dolce. Una che fa progetti.", ragazza: true },
    ],
    storie: [
      [
        "Ti racconto di quando il Gigante ha provato a fare la spesa da solo. Era il '95. Entra, si guarda intorno come in una chiesa, e mi dice: «il solito».",
        "Io non sapevo qual era il solito. Faceva la spesa sempre tua madre. Gli ho dato pane, salame, uova e una bottiglia. Lui mi guarda e dice «perfetto». Poi è uscito.",
        "Il giorno dopo torna tua madre e chiede: «Chi ha comprato i biscotti al cocco?». Nessuno. Era il gatto, che dormiva nel sacchetto. Il Gigante l'ha tenuto. Si chiamava Cocco.",
      ],
      [
        "Lo sai perché sono qui da quarant'anni? Da ragazza volevo fare l'attrice. Avevo pure fatto un provino. A Coconut Bay. Una pubblicità di mozzarelle.",
        "Al provino dovevo dire «Che fresca!». L'ho detto così bene che il regista ha pianto. Poi mi hanno presa. Come mano. Si vedeva solo la mia mano che toccava la mozzarella.",
        "La pubblicità è andata in televisione per due anni. Ogni volta che passava, tutto il paese diceva «c'è la mano della Rina!». Ancora adesso la gente mi guarda le mani quando taglio il formaggio. Sono una star, cocco.",
      ],
    ],
    reazioni: {
      ride: ["Ridi, ridi. Ma è tutto vero. Le cose vere fanno più ridere.", "Lo sapevo che ti piaceva. Te ne tengo da parte un'altra, come il pane.", "Hai una bella risata, cocco. Uguale a tua madre quando le faccio lo sconto."],
      gentile: ["Bravo cocco, siediti. Anzi no, c'è la gente. La prossima volta.", "Tu sì che sai ascoltare. Non come il Bepi, che ascolta per raccontare.", "Ti metto da parte una fetta di mortadella. Per l'ascolto."],
      taglia: ["Va bene, va bene, vai. Ma la cosa la so io e tu no.", "Ecco. Tutti di corsa. Poi venite a chiedermi «Rina, cos'è successo?».", "Sì sì ciao, dice. Ciao a te, Pentola."],
    },
  },

  // ------------------------------------------------------------------
  //  IL TONINO MUNGITORE: canta alle mucche, parla piano, poeta di stalla
  // ------------------------------------------------------------------
  tonino: {
    saluti: [
      { t: "Shh. Alle cinque le mucche sono ancora nel sogno. Sognano l'erba. Non svegliarle con le tue scarpe.", ore: [5, 7] },
      { t: "Buonasera. Il secondo giro di mungitura è il più bello: le mucche sono stanche e io pure. Ci capiamo.", ore: [16, 20] },
      { t: "Con la pioggia sul tetto la stalla diventa una chiesa. Le mucche pregano. Io pure: che non ci sia una goccia sul secchio.", meteo: 'pioggia' },
      { t: "Con questo caldo {mucca} fa il latte già tiepido. È un servizio in più, non lo facciamo pagare.", meteo: 'caldo' },
      { t: "Con la neve le mucche si stringono. Mi stringo anch'io. Siamo una famiglia, d'inverno.", meteo: 'neve' },
      { t: "Ciao {soprannome}. Lo dico piano, le mucche non sanno i soprannomi.", volte: 1 },
      { t: "Sei tornato? Le mucche si ricordano di te. {mucca} ti ha guardato e ha fatto «muuh». Vuol dire «ancora lui».", volte: '>1' },
      { t: "Era un po' che non passavi. {mucca} ha chiesto di te. Va be', ha muggito verso la porta. Per me è uguale.", assente: '>=4' },
      { t: "Hai la faccia di chi non ha dormito. Siediti sul secchio. Quello rovesciato. Quello dritto è per il latte.", stanchezza: '>75' },
      { t: "Oggi sei andato bene col Gigante, vedo. Hai il passo leggero. Anche le mucche lo sentono.", missione: 'fatta' },
    ],
    chiacchiere: [
      "Ogni mucca ha la sua canzone. Alla Carolina canto «Nebbia mia». Alla Gertrude il valzer. Alla Pippi quella della radio, «Pappa Garonio». Le piace il ritmo.",
      "Il segreto è non avere fretta. Le mucche capiscono la fretta. E la fretta, alle mucche, fa fare il latte acido.",
      "Il Gigante mi ha venduto un secchio «nuovo». Era il mio. Me l'aveva preso l'anno scorso. Pota, è un artista.",
      "Ho le mani grandi così perché mungo da cinquant'anni. Quando stringo la mano alla gente, la gente scappa. Le mucche no: loro sanno.",
      "Il Gigante una volta ha provato a mungere. Ha detto «è facile». La Rosina l'ha guardato e ha mosso la coda. Lui ha detto «domani». Sono passati vent'anni.",
      "Sai che le mucche hanno le amiche? La Bianchina e la Rosina stanno sempre vicine. Se le separi, fanno meno latte e più muggiti. Come le persone al bar.",
      "Io non vado al Night. Le mucche capirebbero dall'odore. Una volta sono passato davanti e la Gertrude non mi ha parlato per una settimana.",
      "Quando morirò voglio che mi seppelliscano qui dietro, vicino al fienile. Così sento ancora il latte che scende. E il Gigante che urla. Per non annoiarmi.",
      "Dicono che il latte del supermercato viene dalle mucche come le nostre. Io dico di no. Il loro latte non ha mai sentito una canzone.",
      "Tu hai le braccia forti, Garonio. Le balle di fieno le porti come castagne. Ma per mungere ci vuole il polso. E la pazienza. Tu hai le braccia.",
      "La mungitrice automatica è ancora nel magazzino. Ogni tanto la Gertrude ci passa davanti e la guarda. Si ricorda. Le mucche non perdonano.",
      { t: "La domenica mungo con la camicia buona. Le mucche se ne accorgono e fanno le brave. È la messa delle mucche.", giorno: 'domenica' },
      { t: "Alle cinque del mattino c'è un silenzio che in paese non c'è mai. Solo io, le mucche e la radio piano. Il paradiso è una stalla alle cinque.", ore: [5, 7] },
      { t: "La sera le mucche sono più dolci. Hanno passato la giornata a ruminare pensieri. Il latte della sera è latte pensato.", ore: [16, 20] },
      { t: "In primavera le mucche vogliono uscire. Guardano la porta tutto il giorno. Come te il lunedì mattina.", stagione: 'primavera' },
      { t: "D'estate metto il ventilatore in stalla. Il Gigante dice che è uno spreco. Le mucche dicono che è amore.", stagione: 'estate' },
      { t: "In autunno si comincia a fare il fieno per l'inverno. Le mucche ci guardano con fiducia. Non deluderle, Garonio.", stagione: 'autunno' },
      { t: "D'inverno mi scaldo le mani nel secchio d'acqua calda prima di mungere. Le mucche ringraziano. Tu, quando ti svegli, ti scaldi le mani sul caffè. Uguale.", stagione: 'inverno' },
      { t: "Ho sentito Mister Mountain urlare. Le mucche hanno smesso di fare il latte per un'ora. Digli che urli più piano, la prossima volta. Per loro, non per te.", ricordo: 'mountain' },
      { t: "Sei agitato, ragazzo. Le mucche lo sentono. Siediti qui. Respira con la Carolina: dentro, fuori. Lei è brava.", stress: '>70' },
      { t: "Mi hanno detto che ieri sei svenuto. Le mucche svengono solo quando partoriscono. Tu cosa hai partorito? Un'idea?", ricordo: 'svenuto', entro: 1 },
    ],
    storie: [
      [
        "Ti racconto della notte in cui è nata la Pippi. Era gennaio, nevicava, il veterinario non arrivava. C'ero io, la mamma della Pippi e una lampadina.",
        "Ho cantato per tre ore. Tutte le canzoni che sapevo. Poi quelle che non sapevo. A un certo punto cantavo la lista della spesa. La mamma della Pippi spingeva a tempo.",
        "Alle quattro è nata la Pippi. Piccola, bagnata, con una macchia a forma di cuore. Il veterinario è arrivato alle sei e ha detto «bravo». Io ho pianto. La Pippi ha muggito. Da allora è la mia preferita. Non dirlo alle altre.",
      ],
      [
        "Lo sai che una volta ho vinto un concorso? «Il miglior mungitore della provincia». Il premio era un secchio d'oro. Finto, ma lucido.",
        "Il giorno della finale ero contro uno di Newbarley con la mungitrice a mano. Velocissimo. Io ero indietro. Allora ho cominciato a cantare.",
        "La mucca del concorso, che non mi conosceva, ha fatto mezzo litro in più. La giuria non ci credeva. Il secchio d'oro è nella stalla, sopra la porta. Lo vedi? Quello. È tutto ammaccato: la Gertrude era gelosa.",
      ],
    ],
    reazioni: {
      ride: ["Piano, piano. Ridi piano. La Carolina ha appena finito.", "Ti piace, eh? Le mucche ridono così: con le orecchie.", "Bravo. Una risata fa bene anche al latte."],
      gentile: ["Tu hai la pazienza giusta. Un giorno ti insegno a mungere. Un giorno.", "Torna stasera, ti racconto il resto. Le mucche lo sanno già.", "Lo sapevo che eri un buon ragazzo. Le mucche non sbagliano mai."],
      taglia: ["Va bene, vai. Le mucche non si offendono. Io un po'.", "Sempre di corsa, voi giovani. Le mucche non corrono e vivono più di voi.", "Ciao, ciao. {mucca} ti saluta. Io meno."],
    },
  },

  // ------------------------------------------------------------------
  //  IL POSTMAN: prolisso. «La mia cascina, una volta...» e parte.
  //  pippone = storie lunghe che si ascoltano a pezzi (vedi _pippone in src/png.js)
  // ------------------------------------------------------------------
  postino: {
    saluti: [
      "Garonio! Aspetta, aspetta, non scappare, che ti devo dire una cosa. Anzi due. Anzi, cominciamo dalla terza, che è la più corta.",
      "Ciao Garonio. Lo sai che la mia cascina, una volta... no, dopo. Prima la posta. Non c'è posta. Allora la cascina.",
      "Eccolo! Ti stavo pensando proprio adesso. Cioè, pensavo alla grandine del '91, ma tu c'eri dentro, in un certo senso.",
      "Pota, Garonio, che faccia. Sembri una lettera arrivata bagnata. Si legge, ma male.",
      { t: "Buongiorno! Alle sette io ho già fatto il giro, ho letto due cartoline e ho litigato con un'oca. E tu?", ore: [6, 9] },
      { t: "Buonasera. A quest'ora non consegno più. Racconto e basta. Hai tempo? Dico di sì per te.", ore: [17, 20] },
      { t: "Con questa pioggia le lettere fanno la pappa. Ne ho una per il Sindaco che adesso è un acquerello. Gliela do lo stesso: l'arte è arte.", meteo: 'pioggia' },
      { t: "Con la nebbia sbaglio sempre casa. Ieri ho consegnato la bolletta della Pina al Bepi. L'ha pagata. Non gli ho detto niente.", meteo: 'nebbia' },
      { t: "Ehi, {soprannome}! Non ti offendi, vero? In paese ti chiamano così. Io lo scrivo pure sulle buste. Arrivano lo stesso.", volte: 1 },
      { t: "Di nuovo tu! Allora ti interessa. Lo sapevo che ti interessava. Dove eravamo rimasti? Ah sì: la mia cascina.", volte: '>1' },
      { t: "L'altra volta sei scappato a metà. Non importa, ricomincio da capo. Così ti ripassi l'inizio.", risposta: 'taglia' },
      { t: "Ieri mi hai ascoltato fino in fondo. Sei l'unico. Ho pianto un pochino, dopo. Di gioia. E per le cipolle.", risposta: 'gentile' },
    ],
    chiacchiere: [
      "Lo sai che la mia cascina, una volta, aveva novanta mucche? Poi sessanta. Poi trenta. Poi ho capito che le contavo male. Erano sempre dodici.",
      "Il Gigante mi ha chiesto in prestito un francobollo. Uno. Me l'ha restituito usato. Pota, è un genio. Un genio cattivo, ma un genio.",
      "Ho visto la Loredana del bar piangere sul buffet dell'aperitivo. Vuoto. Erano le sei e cinque. C'eri passato tu, vero? Non rispondere, lo so già.",
      "Le tue piante di cachi, quelle rubate. Io ho una teoria. Lunga. Comincia nel 1987 con un uomo col cappello. Te la racconto un'altra volta. Forse adesso.",
      "Il Bubetto ha ricevuto un pacco con scritto «FRAGILE - NON CAPOVOLGERE». Era capovolto. Muggiva. Non faccio domande. Le faccio, ma dopo.",
      "La gente pensa che il postino legga le lettere. Non è vero. Le leggo solo quando sono interessanti. E le cartoline, che sono aperte: quelle sono pubbliche.",
      "Mi ha scritto il Ministero. Dicono che le lettere vanno consegnate «nei tempi». Io consegno nei miei tempi. Sono tempi lunghi, ma sono tempi.",
      "Mister Mountain riceve riviste di baffi. Abbonamento annuale. Ne arriva una al mese, lui la legge in bagno. Lo so perché me l'ha detto il Bepi, che lo sa da sua cognata, che non so come lo sa.",
      "Il mio cane si chiama Francobollo perché da cucciolo si attaccava a tutto. Adesso è grande e si attacca solo al Geometra. Ognuno ha le sue passioni.",
      "Ho trovato una lettera del 1974 dietro al termosifone dell'ufficio. Era per mia madre. Era di mio padre. Le chiedeva di sposarlo. Gliel'ho portata. Ha detto «adesso ci penso».",
      "Una volta il Gigante mi ha venduto una bicicletta. Senza catena. «È più leggera», ha detto. L'ho pagata il doppio. Era la mia. Me l'aveva presa la settimana prima.",
      "I funghi, Garonio. Quelli sotto il noce vicino al canale. Ci sei passato davanti sabato. Sotto il naso. Io li ho visti dalla bicicletta. Senza occhiali.",
      "Lo sai cosa dice il Tarcisio quando gli porto le bollette? «Enculet». Poi le firma. È il suo modo di dire grazie.",
      "Al bar dicono che la Morte Nera del Bubetto la sera va al Welcome. Io non giudico. Io consegno. Anche lì, a volte. Ma non ditelo a mia moglie. Non sono sposato, ma per abitudine.",
      { t: "Il lunedì porto le multe. È il giorno più tranquillo per me: la gente il lunedì è già triste di suo, non se ne accorge.", giorno: 'lunedi' },
      { t: "Il venerdì porto le cartoline. Il venerdì la gente è felice e le cartoline sono felici. È tutta una questione di calendario, Garonio. E di cartoline.", giorno: 'venerdi' },
      { t: "D'estate faccio il giro in canottiera. Il regolamento dice «divisa». La canottiera è blu. Quindi è divisa. Più o meno.", stagione: 'estate' },
      { t: "D'inverno le lettere arrivano fredde. Io le tengo sotto la giacca. La gente dice «che calda questa lettera». È amore postale.", stagione: 'inverno' },
      { t: "Arriva Natale. Mi tocca portare le lettere a Babbo Natale. Quelle del paese le leggo tutte. Il Tarcisio ha chiesto una botte. Per Natale. Ha settant'anni.", stagione: 'inverno', se: c => (c.giorno ?? 0) >= 50 },
      { t: "Ho sentito Mister Mountain urlare stamattina. Ho sentito «UNO!». Poi «COMPITO!». Poi ho capito tutto. Mi dispiace. Vuoi un francobollo? Consola.", ricordo: 'mountain' },
      { t: "La multa della Vigilessa! L'ho consegnata io. Avevo letto l'importo. Mi sono seduto. Si siede anche lei quando la scrive, sai? Per la commozione.", ricordo: 'multa' },
      { t: "Sei in bolletta, eh? Si vede: cammini come uno che ha la bolletta in tasca. La mia cascina, una volta, era in bolletta per sei anni. Poi sette. Poi abbiamo smesso di contare.", soldi: '<10' },
      { t: "Hai la ragazza, eh? Ti arriva posta profumata. Io la annuso per sicurezza. Per le bombe. Sono le regole.", ragazza: true },
    ],
    pippone: {
      prob: 0.5,
      // inizi: { t, finali } = il finale giusto per quella storia (se manca, uno dei finali generici)
      inizi: [
        { t: "La mia cascina, una volta... era il '79. O l'80. Facciamo il '79 che è più bello. Avevamo un toro che si chiamava Ercole. Ercole era timido.",
          finali: ["E così il toro Ercole ha sposato la mucca della cascina di fronte. Abbiamo fatto la festa. Novanta invitati. La mortadella da trenta chili l'ha mangiata tutta un bambino. Quel bambino eri tu. Fine."] },
        "Ti racconto una cosa successa alla mia cascina, una volta. Corta, eh. Cioè, comincia corta. Allora: c'era la nebbia. Ma una nebbia, Garonio, una nebbia che ti perdevi le mani.",
        { t: "Una volta, alla mia cascina, è arrivato un uomo in giacca e cravatta. Nel fango. Con le scarpe lucide. Ha chiesto di mio nonno. Mio nonno era morto da dieci anni. Lui ha detto «aspetto».",
          finali: ["E alla fine, Garonio, l'uomo in giacca e cravatta era un ispettore delle poste. Aveva sbagliato paese. È rimasto qui. Adesso è il Geometra. Ecco perché il Francobollo lo morde: sa tutto."] },
        { t: "La mia cascina, una volta, ha vinto un premio. Non so per cosa. È arrivata una lettera, c'era scritto «complimenti». Io la lettera l'ho consegnata a me stesso, ed è lì che comincia la storia.",
          finali: ["E alla fine il premio della mia cascina era per «la cascina più lontana dalla strada». Ce l'hanno consegnato con tre mesi di ritardo. Il postino si era perso. Ero io. Ho dato la colpa alla nebbia."] },
        { t: "Allora, senti questa. Alla mia cascina, una volta, il Gigante è venuto a comprare un maiale. Uno. È ripartito con tre maiali, il trattore e mia zia. Mia zia è tornata. I maiali no.",
          finali: ["E alla fine il Gigante si è tenuto i maiali, ma mia zia gli ha tenuto il trattore. Si sono rivisti dieci anni dopo alla sagra e si sono stretti la mano. Si sono contati le dita, dopo. Tutti e due."] },
        { t: "Tu non lo sai, ma la mia cascina, una volta, aveva un pozzo dei desideri. Cioè, era un pozzo normale. Ma mio padre ci buttava le monete e diceva «voglio la pioggia». E pioveva. In autunno.",
          finali: ["E così mio padre, con l'ultima moneta, ha chiesto al pozzo «che mio figlio trovi un lavoro». Il giorno dopo mi hanno preso alle poste. Il pozzo funzionava. Ho buttato una moneta anch'io: per te. Vedremo."] },
        { t: "Allora, è una storia di funghi. Cioè, comincia coi funghi. Poi diventa una storia di un'oca. Poi del Sindaco. Ma tu tieni a mente i funghi, che alla fine tornano.",
          finali: ["E i funghi? Te li ricordi i funghi dell'inizio? Ecco. Li ha trovati l'oca. Li ha mangiati l'oca. L'oca ha visto cose. Da allora l'oca non morde più nessuno. Solo i postini. Fine. Bella, eh?"] },
        { t: "Hai presente la Loredana del bar? Ecco. Lei non c'entra. Ma il buffet, sì. Il buffet di un matrimonio alla mia cascina, una volta. Novanta invitati e una mortadella da trenta chili.",
          finali: ["Ecco, e questo è il motivo per cui alle sagre non mangio la mortadella. Ti ho fatto una storia lunga per dirti una cosa corta. Ma le cose corte, dette corte, non le ascolta nessuno."] },
      ],
      divagazioni: [
        "E qui devo aprire una parentesi. Mia zia Ofelia faceva le tagliatelle così sottili che ci leggevi il giornale attraverso. Il giornale di allora. Che io consegnavo. Già da bambino.",
        "Che poi, questa cosa mi ricorda l'oca del Brambilla. Un'oca, Garonio, che ha morso tre postini. Il terzo ero io. Ho ancora il segno. Te lo faccio vedere? No? Dopo.",
        "Allora, dove ero... ah sì. No, aspetta. Prima ti devo dire che in quel periodo il Gigante vendeva le uova. Le uova di qualcun altro. Ma con l'etichetta sua. Pota, che uomo.",
        "Qui c'è un dettaglio importante: pioveva. Non tanto. Il giusto. Una pioggia da storia, diciamo. Se piove troppo la storia diventa triste, se non piove è da cartolina.",
        "E in quel momento, Garonio, passa un trattore. Rosso. No, verde. Rosso e verde. Era il trattore del Bepi, che era stato verniciato a metà perché era finita la vernice. Il Bepi ancora oggi dice che è un design.",
        "Fermati un attimo. Ti ho detto del cane? Non ti ho detto del cane. Allora: c'era un cane. Non c'entra niente con la storia. Ma era un bel cane. Si chiamava Lettera. Era il nonno di Francobollo.",
        "Allora lì succede una cosa che non ti dico, perché è un segreto. Te la dico. Mio zio si nascondeva nel fienile per non andare a messa. Il prete lo sapeva e faceva la messa nel fienile. Mio zio è diventato santo. Più o meno.",
        "E qui entra in scena il Conte della Bassa. Giovane, allora. Coi capelli. Aveva una cavalla bianca e un debito nero. La cavalla si chiamava Nuvola. Il debito si chiamava Banca.",
        "Ma prima ti devo spiegare come funzionavano le poste allora. Una busta costava quaranta lire. E io la consegnavo a piedi. In salita. Anche se qui è tutto piatto. Era una salita morale.",
        "E allora mia madre dice: «Figlio, fai qualcosa!». Uguale a tua madre, vedi? Tutte le madri del paese dicono quella frase. Credo ci sia un corso. Il giovedì sera, in parrocchia.",
        "In quel periodo, tra parentesi, mi avevano rubato le piante di cachi. Anche a me! Come a te! Secondo me è lo stesso ladro. Ha settant'anni, adesso. E tanti cachi.",
        "E qui, Garonio, la storia fa una curva. Come la provinciale dopo il ponte. Quella dove il Truciolone ha preso il palo. Non tu. Un altro Truciolone. Cioè sì, tu.",
        "Allora io mi giro. E sai chi c'era? Non lo indovini. Prova. No. No. No, il Sindaco no. Era una mucca. Ma una mucca con uno sguardo, Garonio, uno sguardo da persona.",
        "Qui devo fare un salto avanti di dieci anni, poi indietro di dodici, poi torniamo. Tienimi la mano. Metaforicamente. Anzi, no, tienimela davvero, che mi gira la testa.",
        "E qui mi viene in mente una barzelletta. No, non te la racconto, è lunga. Però finisce con un prete, un carabiniere e un maiale che vanno al Welcome. Ridono tutti tranne il maiale.",
      ],
      // finali generici: chiudono qualsiasi storia
      finali: [
        "Morale: la vita è come una lettera senza francobollo. Arriva lo stesso, ma paga chi la riceve. Ci ho pensato vent'anni a questa frase. Te la regalo.",
        "E così è finita. Cioè, non è finita: è finita la parte che ti posso raccontare. Il resto lo sanno solo io, mia zia e la mucca. E la mucca non parla. Per fortuna.",
        "E da quel giorno, Garonio, nella mia cascina nessuno ha più contato le mucche. Si vive meglio. Dovresti provare anche tu con i maiali. Non contarli: amali. Poi contali, che il Gigante li conta.",
        "E insomma, Garonio, è andata così. Cioè, non so più com'è andata, ma è andata. L'importante è che c'eri. Cioè, c'ero io. Tu adesso.",
        "E la storia finisce lì. Ti chiederai: cosa c'entrava tutto il resto? Niente. Ma era bello. La vita è fatta di cose che non c'entrano.",
        "E così, da quel giorno, alla mia cascina si dice: «Pota, è andata». E non si chiede altro. Prova anche tu, funziona per tutto.",
      ],
      alPunto: [
        "Il punto? Il punto è... aspetta. C'era un punto. Mi hai fatto perdere il punto. Adesso devo ricominciare da capo. Domani.",
        "Il punto è che la vita è lunga e le storie pure, Garonio. Ecco il punto. Contento? Io no.",
        "Al punto, al punto. Va bene: il toro si è sposato. Ecco. Non capisci niente, perché ti sei perso il bello. Colpa tua.",
        "Il punto è che il Gigante ha truffato tutti. Come sempre. Questo vale per tutte le storie del paese, puoi saltarle tutte. Ma non è bello.",
        "Arrivo, arrivo... il punto è: non comprare mai niente dal Gigante. Mai. Neanche se te lo regala. Soprattutto se te lo regala.",
        "Il punto? Pota, il punto è che l'hai fatta finire tu. Io avevo ancora quattro parentesi. Una era sul Conte. Te la perdi.",
      ],
      scappa: [
        "Garonio! Garonio, torna! C'era il finale col toro! ...Va be'. Lo racconto al Francobollo.",
        "Ecco, scappa. Tutti scappano. Anche il Bepi scappa, e il Bepi zoppica. Enculet.",
        "Te ne vai? Allora domani ricomincio da capo. Con l'introduzione lunga. Te lo meriti.",
        "Va bene, va bene. La finisco da solo. Ad alta voce. Davanti alla cassetta della posta. Lei ascolta sempre.",
      ],
      regali: [
        { t: "Il Postman ti regala un francobollo raro «per l'ascolto». Al tabacchi te lo pagano.", soldi: 6 },
        { t: "Il Postman ti dà una cartolina vecchia con un buono sconto del bar. Scaduto. Il Gino lo accetta lo stesso.", soldi: 4 },
        { t: "Il Postman ti allunga una moneta trovata nel pozzo della sua cascina. «Porta fortuna. O il tetano.»", soldi: 2 },
      ],
    },
    reazioni: {
      ride: ["Ridi? Allora te ne racconto un'altra. Anzi, la stessa, che non te la ricordi bene.", "Ahah! Vedi che è bella? Quasi come quella della mia cascina. Quasi.", "Ridi ridi, ma questa è successa davvero. Più o meno davvero."],
      gentile: ["Finalmente uno che ascolta! Domani ti porto le foto. Sono tante. Tienti il pomeriggio libero.", "Grazie, Garonio. Ti meriti un'altra storia. Ma non adesso, che ho la posta. Cioè, adesso.", "Lo sapevo. Tu sei uno da storie lunghe. Come me. Come la mia cascina, una volta."],
      taglia: ["Va bene, va bene. Ma la prossima volta parto dalla nonna. Che è ancora più indietro.", "Sì, sì, ciao, dice lui. Enculet. Con affetto, eh.", "Non ti trattengo. Ti trattengo domani, che ho più tempo."],
    },
  },
};
