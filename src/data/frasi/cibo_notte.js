// =====================================================================
//  FRASI IN PIÙ · GRUPPO 4: CIBO E NOTTE
//  Gennaro, Concetta, Kemal.
//  Formato: vedi src/data/frasi_personaggi.js.
// =====================================================================

export const FRASI_CIBO_NOTTE = {

  // ------------------------------------------------------------------
  //  GENNARO: pizzaiolo di Sunport nella nebbia, canta per non piangere
  // ------------------------------------------------------------------
  gennaro: {
    saluti: [
      { t: "Uè! Sono le undici e il forno è già a quattrocento gradi. Io pure. Siediti, che ti preparo la prima pizza della giornata.", ore: [11, 13] },
      { t: "Uè, a mezzanotte il forno è ancora caldo. Come il mio cuore. E come la mia schiena, che non ce la fa più.", ore: [23, 24] },
      { t: "Nebbia! Ma come fate a vivere così? A Sunport la nebbia l'abbiamo vista solo in televisione.", meteo: 'nebbia' },
      { t: "Piove! A Sunport quando piove si balla. Qua quando piove si guarda la pioggia. È una differenza di cultura.", meteo: 'pioggia' },
      { t: "Neve! Uè, la neve! Mi metto il cappotto, la sciarpa e canto «O sole mio». Per protesta.", meteo: 'neve' },
      { t: "Uè, Pappa Garonio! La margherita è già nel forno. Lo so che vuoi la margherita. Non me lo devi dire.", volte: 1 },
      { t: "Un'altra volta? Due pizze in un giorno? Guagliò, tu sei un artista. Un artista della fame.", volte: '>1' },
      { t: "Uè, ma dove stavi? Pensavo che eri tornato da mammà. Ah no, mammà è qui. Allora pensavo che eri a dieta. Ahahah.", assente: '>=5' },
    ],
    chiacchiere: [
      "Il segreto della pizza è l'impasto. Ventiquattro ore di lievitazione. Qua con l'umidità lievita in dodici. È l'unica cosa veloce di questo paese.",
      "Una volta hai mangiato tre pizze di fila. Io ho cantato tre canzoni. Alla quarta pizza ho finito il repertorio. Ho cantato l'inno nazionale.",
      "Il Gigante ha ordinato la pizza con le patate del Potato. Poi ha detto al Potato che le patate erano sue. Il Potato gli ha chiesto scusa. Questo paese mi fa impazzire.",
      "Mia nonna a Sunport faceva la pizza fritta. Io qua la faccio uguale. La gente la chiama «gnocco». Io piango e dico di sì.",
      "La mozzarella me la mandano da Sunport ogni settimana. In un furgone frigo. L'autista si ferma da Kemal e mangia il kebab. Poi arriva qua e dice che la mozzarella è «un po' stanca».",
      "Ho insegnato a fare la pizza a Ivan. Ha messo la trap nel forno. Cioè, il telefono. Si è sciolto. Ora fa il meccanico.",
      "La Concetta è la cameriera migliore del mondo. Sa tutto di tutti. Io so tutto della pizza. Insieme sappiamo tutto.",
      "Quando ho nostalgia di casa, faccio una pizza con tanto pomodoro e la mangio fuori, sotto il lampione. Fingo che sia il sole. Il lampione è giallo. Aiuta.",
      "Il prete mi chiede la pizza il venerdì senza carne. Gli faccio la marinara. Poi mi chiede di aggiungere il salame «perché non si vede». Il Signore vede, Don Peppì.",
      "La pizza col cotechino. Me l'hanno chiesta di nuovo. Stavolta l'ho fatta. È buona. Non lo dite a nessuno. Mia madre mi diserederebbe.",
      "Il mio forno ha un nome. Si chiama Vesuvietto. Quando lo accendo gli dico «buongiorno». Lui risponde col calore. È più educato del Gigante.",
      "Uè, guagliò, lo sai che hai le mani da pizzaiolo? Grosse, forti. Peccato che le usi solo per mangiarla.",
      "A Sunport la pizza si mangia piegata a libretto. Qua la tagliano col coltello e forchetta. Ogni volta che vedo un coltello sulla pizza mi viene la febbre.",
      "Il Bubetto mi ha venduto una pala da forno «professionale». Era un remo. L'ho usato lo stesso. La pizza è venuta a forma di barca. Una gran pizza.",
      "La gente mi chiede perché sono venuto qua dalla Bassa. Per amore. Lei è tornata a Sunport dopo sei mesi. Io sono rimasto. Per la pizza.",
      "Mio cugino ha un ristorante a Sunport con vista mare. Io ho una pizzeria con vista nebbia. Lui ha il mare. Io ho il mistero.",
      "Il Gennaro triste fa la pizza più buona. Il Gennaro felice fa la pizza più grande. Stasera sono a metà: pizza grande e buona. Approfitta.",
      { t: "Il venerdì sera è pieno. Il sabato sera è pienissimo. La domenica sera vengono quelli che non hanno trovato posto il sabato. E si lamentano lo stesso.", giorno: ['venerdi', 'sabato'] },
      { t: "Il lunedì la pizzeria è chiusa. Io però vengo lo stesso. Accendo il forno e parlo con lui. Ci facciamo compagnia.", giorno: 'lunedi' },
      { t: "D'estate faccio la pizza con i pomodorini dell'orto. Quelli del Potato. Il Potato li regala. Il Gigante li vende. Io li compro dal Gigante. Non so perché.", stagione: 'estate' },
      { t: "In inverno il forno è il posto più caldo del paese. La gente viene a scaldarsi e ordina un caffè. Io rispondo: «Qua si fa la pizza, mica il bar». Poi faccio il caffè.", stagione: 'inverno' },
      { t: "In autunno arrivano i funghi. Faccio la pizza ai porcini. I porcini li trova il Postman, sotto il naso degli altri. Sotto il tuo, soprattutto.", stagione: 'autunno' },
      { t: "Guagliò, sei triste. Si vede. Ti faccio la pizza a forma di cuore. Non dirlo a nessuno. Si chiama «Pizza Consolazione».", stress: '>70' },
      { t: "Hai i soldi? Allora offri una pizza a tutti! Così il paese ti vuole bene. Almeno fino alla prossima pizza.", soldi: '>500' },
      { t: "Sei senza una lira, eh? Siediti. La pizza la paghi domani. O dopodomani. O quando ti sposi. Cioè mai. Va bene lo stesso.", soldi: '<10' },
    ],
    storie: [
      [
        "Ti racconto della pizza più grande che ho fatto. Due metri. Per la sagra. Il Sindaco voleva il record della Bassa. Io volevo dimostrare che a Sunport si fa sul serio.",
        "Il problema era il forno. Il mio è da un metro. Allora il Gigante ha portato una lamiera, l'ha messa su quattro mattoni e ci ha acceso sotto un falò. «Forno a legna», ha detto.",
        "La pizza è venuta bruciata sotto e cruda sopra. Il paese l'ha mangiata tutta lo stesso, in venti minuti. Il Sindaco ha tagliato il nastro. Il record l'abbiamo fatto. Il Gigante ha venduto la lamiera al Comune il giorno dopo. Il Comune ce l'aveva già. Era sua.",
      ],
    ],
    reazioni: {
      ride: ["Uè! Ridi! Così si fa! A Sunport si ride sempre.", "Ahah! Guagliò, questa me la segno per la prossima canzone.", "Bravo! Una risata vale una pizza. Quasi."],
      gentile: ["Guagliò, tu sei uno di famiglia. La prossima pizza te la faccio con l'amore.", "Grazie. Siediti, che stasera canto solo per te.", "Ecco, tu capisci. Gli altri mangiano. Tu ascolti e mangi."],
      taglia: ["Va bene, vai. Ma la pizza si mangia calda, non di corsa.", "Uè, sempre di fretta. A Sunport si vive piano.", "Ciao, ciao. ♪ Torna a Surriento... ♪ Cioè, torna qua."],
    },
  },

  // ------------------------------------------------------------------
  //  LA CONCETTA: cameriera, sa chi esce con chi prima di loro
  // ------------------------------------------------------------------
  concetta: {
    saluti: [
      { t: "Pranzo? Ti porto il menu del pranzo. È uguale a quello della cena. Ma a pranzo costa meno.", ore: [12, 15] },
      { t: "Cena? Il tavolo vicino al forno è libero. Ti metto lì, così Gennaro ti canta in faccia.", ore: [18, 22] },
      { t: "Mezzanotte! Gennaro sta pulendo, ma se vuoi una pizza te la fa. Ha bisogno di compagnia.", ore: [23, 24] },
      { t: "Piove, stasera vengono tutti in pizzeria. Le coppie si stringono. Io prendo nota.", meteo: 'pioggia' },
      { t: "Ciao {soprannome}! Il solito? Il solito è la margherita più un'altra cosa che non ordini ma mangi dal piatto degli altri.", volte: 1 },
      { t: "Di nuovo qui? A pranzo e a cena? Ti preparo la tessera. Dieci pizze e la undicesima è un caffè.", volte: '>1' },
      { t: "Ti ho visto ieri sera uscire dal Welcome. Non ti ho visto. Cioè, ti ho visto. Ma non lo dico. Cioè, lo dico solo a te.", ricordo: 'night', entro: 1 },
    ],
    chiacchiere: [
      "Al tavolo sette si lasciano tutti. Ho fatto la statistica: undici coppie su dodici. La dodicesima si è sposata, poi si è lasciata al tavolo sette per l'anniversario.",
      "Il Consulente viene a cena da solo. Porta il computer. Non lo accende. Lo mette sul tavolo e parla al telefono. Del bambù.",
      "Gennaro canta «Malafemmena» quando è giù. Quando canta «O sole mio» è su. Quando non canta, il forno è rotto. O è arrivata la lettera da Sunport.",
      "Lo sai che la Federica e il Moreno sono usciti insieme? No? Neanche loro lo sapevano. Lo sapevo io. Gliel'ho detto. Ora escono.",
      "La mancia più grande l'ha lasciata il Conte: una moneta d'oro del 1800. L'ho portata dal Bubetto. Era di cioccolato. Buona, però.",
      "Faccio la cameriera da quindici anni. Ho portato settantamila pizze. Ne ho fatta cadere una. Al tavolo del Sindaco. Davanti al fotografo. Il giornale ha scritto «Incidente gastronomico».",
      "Le ragazze del paese vengono a chiedermi consigli d'amore. Io dico sempre: «Guardalo mangiare. Come mangia, ama». Tu mangi molto. Quindi...",
      "Quando una coppia ordina una pizza in due, è amore. Quando ordinano due pizze, è amicizia. Quando uno ordina e l'altro guarda il telefono, è il tavolo sette.",
      "Il Gigante una volta è venuto con tua madre. Per l'anniversario. Ha ordinato una pizza enorme, ha chiesto il conto e ha detto «facciamo a metà». Con tua madre. All'anniversario.",
      "Il Kevin del Consorzio ha chiesto il wifi per fare una diretta della pizza. La diretta è durata tre minuti. Aveva quattro spettatori. Uno ero io, dal telefono in cucina.",
      "Ho un quadernino con scritto chi esce con chi. Non lo mostro a nessuno. È più prezioso della Bibbia della Loredana. Quella dice chi deve soldi. Il mio dice chi deve spiegazioni.",
      "La Skeletor ordina la pizza doppia con il doppio impasto. La mangia in quattro minuti. Poi va al Kemal. È la cliente che stimo di più.",
      "Il Sergente viene solo il giovedì. Ordina la pizza senza formaggio, senza pomodoro, senza olio. Gennaro gli dà una piadina vuota. Lui dice «perfetta».",
      "Gennaro mi ha chiesto di sposarlo tre volte. La prima per scherzo. La seconda per i documenti. La terza era serio. Gli ho detto: «Prima chiudi il forno, poi ne parliamo». Il forno non si chiude mai.",
      { t: "Il sabato sera è il giorno degli appuntamenti. Io metto le candele su tutti i tavoli. Al tavolo sette no. Per pietà.", giorno: 'sabato' },
      { t: "Il giovedì viene il Commendatore. Stessa pizza, stesso tavolo, stessa domanda: «È cambiata?». No, Commendatore. È la stessa da otto anni.", giorno: 'giovedi' },
      { t: "D'estate mettiamo i tavoli fuori. Le zanzare mangiano più della gente. Io le conto come clienti. Non pagano.", stagione: 'estate' },
      { t: "A San Valentino è tutto prenotato da settembre. Le coppie si prenotano prima di conoscersi. Così sono sicure.", stagione: 'inverno' },
      { t: "Hai una ragazza, vero? Si vede dall'appetito. Quando un uomo è innamorato mangia di meno. Tu mangi uguale. Quindi è un amore sano.", ragazza: true },
      { t: "Non hai la ragazza? Lo so già. Vuoi che te ne trovi una? Ho il quadernino. Ci sono tre nomi. Uno è il mio. Scherzo. Forse.", ragazza: false },
      { t: "Sei teso. Ti porto un limoncello. Lo fa Gennaro. Gli viene troppo forte. Rilassa anche i muri.", stress: '>70' },
    ],
    storie: [
      [
        "Ti racconto del primo appuntamento più disastroso che ho visto. Tavolo sette, ovviamente. Lui arriva con un mazzo di fiori. Erano i fiori del cimitero.",
        "Lei non se ne accorge. Mangiano, ridono, va tutto bene. Poi lei legge il biglietto sui fiori: «Al caro zio Ernesto, che riposi in pace». Silenzio. Gennaro smette di cantare.",
        "Lui dice: «Lo zio Ernesto avrebbe voluto così». Lei ride. Si sono sposati due anni dopo. Al matrimonio, sul tavolo d'onore, c'era una foto dello zio Ernesto. Con dei fiori nuovi. Comprati.",
      ],
    ],
    reazioni: {
      ride: ["Ridi? Allora ti racconto anche quella del tavolo quattro.", "Ahah! Lo segno nel quadernino: «Garonio ride».", "Ti piace il pettegolezzo, eh? Siamo uguali."],
      gentile: ["Sei un tesoro. Ti metto da parte la pizza migliore. Cioè quella che Gennaro non ha bruciato.", "Grazie. Torna stasera, ho novità sul tavolo sette.", "Tu sì che ascolti. Ti tolgo il coperto."],
      taglia: ["Va bene, va bene. Il menu te lo lascio, se cambi idea.", "Sempre di fretta. Come al tavolo sette.", "Ciao bello. Non ti metto la mancia sul conto. Stavolta."],
    },
  },

  // ------------------------------------------------------------------
  //  KEMAL: kebab della piazza, aperto quando tutti dormono
  // ------------------------------------------------------------------
  kemal: {
    saluti: [
      { t: "Amico, sono le undici. Apro adesso. Il primo kebab della giornata è il più buono: la carne è ancora sveglia.", ore: [11, 13] },
      { t: "Amico! Mezzanotte! L'ora del kebab vero. Prima di mezzanotte è pranzo. Dopo mezzanotte è filosofia.", ore: [23, 24] },
      { t: "Amico, piove! Kebab caldo e salsa piccante. Ti scalda dentro. Poi ti brucia dentro. Ma ti scalda.", meteo: 'pioggia' },
      { t: "Amico, fa freddo. Mettiti vicino alla piastra. È il riscaldamento centrale del paese.", meteo: 'neve' },
      { t: "Ciao Truciolone! Kebab completo, cipolla doppia, salsa piccante? Già sulla piastra.", volte: 1 },
      { t: "Ancora tu, amico? Due kebab in un giorno? Rispetto. Ti faccio la foto e la appendo al muro.", volte: '>1' },
      { t: "Amico! Dove sei stato? Pensavo che eri passato alla piadina. Che tradimento sarebbe stato.", assente: '>=5' },
      { t: "Amico, ieri sera al Welcome, eh? Dopo il Welcome tutti vengono da Kemal. Tu sei venuto alle tre. Avevi i brillantini nella barba.", ricordo: 'night', entro: 1 },
    ],
    chiacchiere: [
      "Di notte qui vengono tutti. Alle due c'è il Moreno, alle tre il Tarcisio, alle quattro il Sergente che piange. Alle cinque vengo io a mangiare. Il mio kebab.",
      "Amico, tu mangi il kebab come un campione. Tre morsi. Il record del paese. Il Bruno «il Toro» ci mette quattro. Ha provato a batterti. Ha avuto il singhiozzo per due giorni.",
      "La salsa piccante. Ricetta di mia zia. Lei non me la dice. Io la compro da lei. Ogni mese. In un barattolo senza etichetta. È la cosa più misteriosa della Bassa.",
      "Il Bubetto mi ha proposto di vendere il kebab di cinghiale. Ho chiesto dove prendeva il cinghiale. Mi ha detto «nel bosco, con la Morte Nera». Ho detto di no.",
      "Amico, sai qual è la differenza tra il kebab e la piadina? Nessuna. Ma non dirlo al Bepi, che litighiamo da vent'anni su questo.",
      "Quando sono arrivato, vent'anni fa, la gente mi guardava strano. Adesso mi guardano strano perché parlo il dialetto meglio di loro. Pota, è la vita.",
      "Il Gigante ha chiesto lo sconto «per volume». Ha ordinato un kebab. Uno. Ha detto che era grande. Gli ho dato lo sconto. Per il coraggio.",
      "Le cipolle le compro dalla Rina. A cassette. Lei pensa che piango d'amore. Io piango per le cipolle. Ma anche un po' d'amore.",
      "Amico, ho un sogno: aprire un secondo kebab a Newbarley. Poi uno a Wishville. Poi uno a Seashell Bay, vicino al mare. Poi ritornare qui, perché qui la notte è mia.",
      "La Skeletor mangia due kebab giganti alle undici di sera. Poi dice «il mio uomo paga». Non so chi sia il suo uomo. Ho un sospetto. Lo guardo adesso.",
      "Il Consulente mi ha detto di fare il kebab gourmet. Con il tartufo. Gli ho fatto il kebab col tartufo. Ha detto «sa di kebab». Certo, amico. È un kebab.",
      "Il segreto del mio kebab? La carne gira tutto il giorno. Come il paese. Gira, gira, e alla fine finisce tutto da Kemal.",
      "Il Postman viene a mezzanotte e mi racconta della sua cascina. Io affetto la carne. Lui parla. Alla fine io ho finito la carne e lui la storia. Pareggio.",
      "Amico, al tuo amico Bubetto non faccio più credito. Mi ha pagato con un buono «vale un passaggio sulla Morte Nera». L'ho usato. Mi ha portato al Welcome. Sono tornato a piedi.",
      "Il Gigante dice che sei un tananai. In dialetto. Io lo so cosa vuol dire. Non ti preoccupare. Da me sei un cliente modello. Mangi e paghi. Quasi sempre.",
      "Mio padre faceva il kebab in un'altra città, lontano. Mi ha detto: «Kemal, il kebab unisce i popoli». Qui unisce il Tarcisio e il Sergente alle tre di notte. È uguale.",
      { t: "Il venerdì e il sabato notte faccio quattrocento kebab. Il lunedì ne faccio dieci. Il paese vive per il fine settimana. Io pure.", giorno: ['venerdi', 'sabato'] },
      { t: "La domenica a pranzo vengono le famiglie. Con i bambini. Il kebab della domenica è senza salsa piccante. Per legge. Mia.", giorno: 'domenica' },
      { t: "D'estate fuori dal locale si forma la fila alle due di notte. Sembra un concerto. Io sono la rockstar. Con il coltello.", stagione: 'estate' },
      { t: "In inverno la piastra è il posto più caldo della piazza. La Vigilessa passa e si scalda le mani. Mi fa la multa dopo. Per correttezza.", stagione: 'inverno' },
      { t: "Amico, sei arrabbiato. Si vede. Ti faccio il kebab della calma: niente piccante, tanta salsa bianca, e un consiglio: non rispondere a tuo padre.", stress: '>70' },
      { t: "Sei senza soldi, amico? Mangia. Paghi domani. Il kebab non si nega a nessuno dopo mezzanotte. Prima di mezzanotte sì.", soldi: '<10' },
      "Amico, la Vigilessa mi ha fatto la multa perché il fumo della piastra «invade la piazza». Le ho dato un kebab. Ha annullato la multa. Ha mangiato il kebab. Poi ha rifatto la multa. Per coerenza.",
      "Il Gennaro della pizzeria e io siamo rivali. Di giorno. Di notte, quando chiude, viene a mangiare qui. Dice che è «per studiare la concorrenza». Studia tre kebab a sera.",
      "Amico, il segreto per non stare male dopo il kebab? Mangiarne un altro. Lo dice la scienza. Cioè, lo dico io. Ma io ho vent'anni di esperienza.",
    ],
    storie: [
      [
        "Amico, ti racconto della notte del blackout. Era il 2015. Tutto il paese al buio. Tranne la mia piastra, che va a gas.",
        "In un'ora è arrivato tutto il paese. Col telefono acceso come torcia. Il Sindaco, il prete, la Vigilessa. Facevano la fila al buio. Io facevo kebab al buio. Nessuno vedeva cosa mangiava.",
        "Alle tre è tornata la luce. Tutti si sono guardati. La Vigilessa aveva il kebab sulla divisa. Il prete aveva la salsa piccante sul colletto. Il Sindaco aveva la cipolla nei capelli. Nessuno ne ha più parlato. Ma ogni anno, quella notte, tornano tutti. Spengo la luce per tradizione.",
      ],
    ],
    reazioni: {
      ride: ["Ridi, amico! Il kebab con la risata è più buono.", "Ahah! Tu sei il migliore cliente. E il più rumoroso.", "Bella, amico. Te la racconto un'altra volta alle tre di notte. È più bella."],
      gentile: ["Amico, sei una brava persona. Cipolla gratis.", "Grazie, amico. Torna stanotte, ti racconto il resto.", "Tu capisci Kemal. Gli altri capiscono solo il kebab."],
      taglia: ["Va bene, amico. Il kebab te lo incarto.", "Ciao amico. Mangia piano, però.", "Vai, vai. Ma stanotte torni. Tutti tornano."],
    },
  },
};
