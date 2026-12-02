// =====================================================================
//  FRASI IN PIÙ · GRUPPO 5: VICINI E CAMPAGNA
//  Potato, Ornella, Mister Frank, Billy Bob, Mister Rodella, Kevin, Filosofo.
//  Formato: vedi src/data/frasi_personaggi.js.
// =====================================================================

export const FRASI_CAMPAGNA = {

  // ------------------------------------------------------------------
  //  IL POTATO: grosso, lento, buono, parla solo di patate
  // ------------------------------------------------------------------
  patata: {
    saluti: [
      { t: "Buongiorno Garonio. Alle sei le patate sono ancora fresche di notte. Le saluto una per una. Ci metto un'ora.", ore: [6, 8] },
      { t: "Buonasera. Le patate vanno a dormire col sole. Io con loro. Tu no? Peccato.", ore: [17, 20] },
      { t: "Piove! Le patate sono felici. Bevono. Io pure, ma acqua. La Ornella mi guarda.", meteo: 'pioggia' },
      { t: "Fa caldo. Le patate sotto terra stanno al fresco. Sono più furbe di noi.", meteo: 'caldo' },
      { t: "Ciao {soprannome}. Lo dico piano, che le patate si confondono coi nomi.", volte: 1 },
      { t: "Sei tornato? Allora vuoi una patata. Lo sapevo. Tutti alla fine vogliono una patata.", volte: '>1' },
      { t: "Ciao Garonio. Non ti vedevo da tanto. Ho piantato una patata col tuo nome. È cresciuta. Tu?", assente: '>=5' },
    ],
    chiacchiere: [
      "Tuo papà mi ha venduto un sacco di patate. Erano belle. Le conoscevo tutte per nome. Erano le mie. Non ho detto niente. Il Gigante sembrava così contento.",
      "La patata non ha fretta. Sta sotto terra, aspetta, cresce. Poi la tiri fuori ed è pronta. Tu sei come una patata, Garonio. Ma ancora sotto terra.",
      "Ho trovato una patata a forma di cuore. L'ho regalata alla Ornella. Lei l'ha cucinata. Ho pianto. Poi l'ho mangiata. Era buona. Ho pianto di nuovo.",
      "Il Bollito, il mio cane, scava buche. Una volta ha trovato una patata del 1998. L'ho tenuta. È sul comodino. Non si mangia più. Ma è un ricordo.",
      "Il Rodella mi vende il trattore a rate dal '98. Dodicimila lire al mese. Le lire non esistono più. Io pago ancora. Lui le accetta. Siamo onesti tutti e due.",
      "Un giorno vorrei andare a vedere il mare. A Seashell Bay. Mi hanno detto che non ci sono patate. Allora no.",
      "Tuo papà dice che parlo troppo delle patate. Io dico che lui parla troppo di soldi. Le patate almeno si mangiano.",
      "Le patate viola esistono. L'ho letto. Non ci credo. Una patata viola è una patata che ha paura.",
      "Mi chiamano il Potato perché sono grosso e rotondo. E perché parlo di patate. E perché sono nato in un campo di patate. Mia mamma stava raccogliendo.",
      "La Ornella fa le patate in quarantasette modi. Il mio preferito è il quarantottesimo. Non l'ha ancora inventato. Ma lo aspetto.",
      "Quel metro di fosso tra noi e voi. Tuo papà dice che è suo. Io dico che è mio. Le patate dicono che è loro. Hanno ragione le patate: ci crescono sopra.",
      "Mi hanno chiesto di fare il bue nel presepe vivente. Ho detto di sì subito. Il bue è calmo, sta fermo e mangia. È il ruolo della mia vita.",
      "Il segreto per vivere felici? Mangiare. Dormire. Guardare le patate crescere. Non hai bisogno di altro. Neanche dei soldi. Anche se il trattore lo pago ancora.",
      "Il Gigante una volta mi ha chiesto in prestito la turbina. Nel 2009. Quando la vedi, salutamela. Le voglio ancora bene.",
      "I tuoi cachi rubati? Mi dispiace. Se ti rubassero le patate, io piangerei per un anno. Tu per i cachi quanto hai pianto? Poco? Eh, i cachi non sono patate.",
      "Ho insegnato al Bollito a distinguere le patate dalle pietre. Ci ha messo tre anni. Adesso porta solo patate. A volte anche quelle del Gigante. Non gli dico niente.",
      { t: "La domenica la Ornella fa la patata della domenica. Ogni domenica è diversa. Io aspetto tutta la settimana.", giorno: 'domenica' },
      { t: "In primavera si piantano le patate. È il giorno più bello dell'anno. Io mi metto la camicia buona. Per loro.", stagione: 'primavera' },
      { t: "D'estate le patate crescono sotto e i fiori sopra. Sono bianchi. Le patate sono timide. Fanno vedere i fiori per non farsi vedere loro.", stagione: 'estate' },
      { t: "In autunno si raccolgono. Le tiro fuori una alla volta. Le pulisco. Le chiamo per nome. Quest'anno Zaccaria Terzo era enorme.", stagione: 'autunno' },
      { t: "D'inverno le patate dormono in cantina. Io scendo a trovarle. La Ornella dice che sono strano. Io dico che sono affettuoso.", stagione: 'inverno' },
      { t: "Sei agitato. Tieni. Una patata. Calda. Tienila in mano. Calma. Funziona. Fidati.", stress: '>70' },
      { t: "Sei stanco. Anche le patate si stancano. Le lascio riposare un anno. Il campo si chiama «a maggese». Tu sei a maggese.", stanchezza: '>75' },
      { t: "Sei senza soldi? Ti regalo un sacco di patate. Puoi venderle. Al Gigante no: le rivende a me.", soldi: '<10' },
    ],
    storie: [
      [
        "Ti racconto della patata più grande del mondo. Cioè, della Bassa. Era il 2012. Scavo e non finisce più. Una patata da sette chili.",
        "La porto al Sindaco. Il Sindaco fa la foto. Arriva il giornale. Il titolo: «Patata gigante a Goodville». Io sono famoso per una settimana. La patata pure.",
        "Poi tuo papà l'ha comprata «per esporla». L'ha messa nel trattore come portafortuna. Si è seccata. È ancora lì, sotto il sedile. Quando sali sul trattore, salutala. Si chiama Gertrude Prima.",
      ],
    ],
    reazioni: {
      ride: ["Ridi? Anche le patate ridono. Quando le friggi. Fanno «frrr».", "Ahah. Mi piace quando ridi. Sembri una patata contenta.", "Bello. Lo racconto alle patate stasera."],
      gentile: ["Sei buono, Garonio. Come una patata lessa. Semplice e buono.", "Grazie. Ti porto una patata domani. La più bella.", "Tu ascolti. Le patate ascoltano. Siete simili."],
      taglia: ["Va bene. Le patate aspettano. Anch'io.", "Ciao, ciao. Saluta il Gigante. Dagli una patata.", "Vai piano. Chi va piano arriva. Come le patate."],
    },
  },

  // ------------------------------------------------------------------
  //  L'ORNELLA: moglie del Potato, 47 modi di cucinare le patate
  // ------------------------------------------------------------------
  ornella: {
    saluti: [
      { t: "Garonio! Colazione? Ho le patate dolci. Cioè, le patate con lo zucchero. È un'invenzione di stamattina.", ore: [6, 10] },
      { t: "Ora di pranzo! Siediti. Oggi patate in tre modi. Tutti e tre insieme nello stesso piatto.", ore: [11, 14] },
      { t: "Cena! Il Potato è nei campi a dare la buonanotte alle patate. Mangiamo noi, intanto.", ore: [18, 22] },
      { t: "Piove: oggi patate al forno. Quando piove ci vuole il forno acceso. Anche per asciugare il Potato.", meteo: 'pioggia' },
      { t: "Ciao {soprannome}! Sei venuto per le patate o per me? Lo so, per le patate.", volte: 1 },
      { t: "Di nuovo qui? Ti è piaciuto il piatto di prima. Ne ho fatto un altro. Uguale, ma con più burro.", volte: '>1' },
    ],
    chiacchiere: [
      "Il modo quarantotto delle patate: patate ripiene di patate fritte. L'ho inventato domenica. Il Potato ha detto «è la cosa più bella che ho visto». Poi ha pianto.",
      "Il tuo papà è venuto a mangiare da noi. Ha detto che le patate erano sue. Il Potato ha annuito. Io gli ho dato il conto. Il Gigante ha riso. Poi ha pagato. Con le nostre patate.",
      "Il segreto per far ridere il Potato? Una patata con una faccia disegnata. Ride per un'ora. Poi la mangia. Poi è triste.",
      "Una volta abbiamo provato il riso. Il Potato è stato male tre giorni. Non fisicamente. Moralmente.",
      "La Mamma tua e io ci scambiamo le ricette. Io le do le patate, lei mi dà i tortelli. Poi i tortelli li riempio di patate. Lei si offende. Ma li mangia.",
      "Ho la patata più vecchia della Bassa. È in un barattolo sul camino. È del 1979. È il nostro primo raccolto. Il Potato la saluta ogni sera.",
      "Lo sai che il Potato da giovane era magro? Poi l'ho sposato. Adesso è rotondo. Dice che è merito mio. Io dico che è merito delle patate. È lo stesso.",
      "Il Bollito ha scavato sotto la cucina. Ha trovato una patata. E un pezzo di tubo. Il tubo era del gas. Abbiamo chiamato Zeno. Ha fatto pagare la patata.",
      "Le patate fritte le faccio nell'olio di semi. Il Gennaro della pizzeria dice che devo usare l'olio d'oliva. Gli ho fatto assaggiare le mie. Ha detto «ritiro tutto».",
      "Ogni domenica invento un modo nuovo. Ho un quaderno. Siamo al modo centoquaranta. Il quaderno lo leggerà mia nipote. O lo userà per accendere il camino.",
      "Hai le braccia forti. Ti va di aiutarmi a portare i sacchi in cantina? Ti pago in patate. È la nostra moneta, qui.",
      "La Sciura Ines dice che il Potato è troppo grasso. Il Potato le ha regalato un sacco di patate. Adesso la Ines dice che il Potato è «robusto».",
      "La mia gnocchetta col burro e salvia l'hanno assaggiata anche a Newbarley. Al concorso. Ho vinto il secondo premio. Il primo l'ha vinto uno con la patata viola. Il Potato non ci ha dormito per un mese.",
      "Il Potato parla con le piante. Io parlo con il Potato. Le piante rispondono. Il Potato no. Ma annuisce.",
      "Lo sai che le patate fanno bene all'umore? Io sono sempre contenta. Il Potato è sempre contento. Forse è la patata. Forse è il fatto che non usciamo mai dalla cascina.",
      "Il Consulente mi ha proposto di fare le patatine in busta. «Patatine della Ornella». Gli ho chiesto chi le avrebbe fatte. Ha detto «tu». Gli ho chiesto chi avrebbe guadagnato. Ha detto «noi». Gli ho dato una patata in testa.",
      { t: "La domenica è il giorno della patata nuova. Vieni a pranzo. Il Potato canta. Male, ma canta.", giorno: 'domenica' },
      { t: "In autunno facciamo la scorta per l'inverno. Duecento chili di patate in cantina. La cantina sa di terra. Il Potato ci dorme, a volte.", stagione: 'autunno' },
      { t: "In inverno la cucina è il posto più caldo della cascina. Il forno è sempre acceso. Le patate cuociono. Il Potato si scalda i piedi.", stagione: 'inverno' },
      { t: "Hai l'aria stanca. Siediti. Ti faccio il purè. Il purè è un abbraccio che si mangia.", stanchezza: '>70' },
      { t: "Sei nervoso, Garonio. Le patate calmano. Ti faccio le patate al latte. Le faceva mia nonna ai bambini cattivi. Diventavano buoni. Grassi, ma buoni.", stress: '>70' },
      { t: "Hai fatto il lavoro di tuo padre? Brava! Cioè, bravo! Ti meriti le patate fritte. Doppia porzione.", missione: 'fatta' },
      "Il Gennaro mi ha chiesto la ricetta delle mie patate al forno per la pizza. Gliel'ho data. Ha fatto la «pizza Ornella». La vende a dodici euro. Io non ho visto un centesimo. Ma sono famosa.",
      "Il Potato dorme con una patata sotto il cuscino. Dice che porta sogni buoni. Io dormo con i tappi. Il Potato russa come un trattore in salita.",
      "La Rina mi chiede sempre come faccio a stare a dieta con tutte queste patate. Non sto a dieta. È la mia risposta da trent'anni.",
      "Le patate dolci le ha portate il Billy Bob. Dice che a Dusty Creek si mangiano col burro e lo zucchero. Il Potato le ha assaggiate. Ha detto: «Sono patate che si sono date alla bella vita».",
      "Quando il Potato si arrabbia, ed è successo due volte, va nel campo e scava una buca. Grande. Poi ci pianta una patata. È il suo modo di fare la pace col mondo.",
      "Tua madre e io andiamo al mercato insieme il sabato. Lei compra le galline, io le guardo. Lei prova a rivenderle il sabato dopo. Al doppio. Non ci riesce mai. Ma ci prova sempre. È una donna di carattere.",
      { t: "Mi hanno detto che sei svenuto. Ti preparo un sacchetto di patate lesse da portare in tasca. Per le emergenze.", ricordo: 'svenuto', entro: 2 },
    ],
    storie: [
      [
        "Ti racconto del giorno in cui il Potato mi ha chiesto di sposarlo. Era il '78. Raccolta delle patate. Lui scava, io raccolgo.",
        "A un certo punto mi dà una patata. Io la metto nel cesto. Lui me ne dà un'altra. La metto nel cesto. Alla quindicesima mi guarda e dice: «Ornella. Guardala bene».",
        "La guardo. C'era un anello di ferro infilato dentro. Era l'anello della tenda di sua madre. Ho detto di sì. La patata l'abbiamo piantata. Le patate che crescono in quel punto le chiamiamo «le sposine». Non le mangiamo mai. Solo a Natale.",
      ],
    ],
    reazioni: {
      ride: ["Ahah, ridi! Allora hai fame. Siediti.", "Ridi come il Potato quando vede una patata grande.", "Brava, cioè bravo! Una risata e una patata."],
      gentile: ["Sei un ragazzo d'oro. Ti incarto due patate per strada.", "Grazie. Torna domenica, c'è il modo nuovo.", "Ascolti come il Potato. Ma tu rispondi. Meglio."],
      taglia: ["Va bene, vai. Ma prendi una patata.", "Sempre di fretta, voi giovani. Le patate non corrono.", "Ciao, ciao. Saluta tua mamma. Dille che i tortelli erano buoni."],
    },
  },

  // ------------------------------------------------------------------
  //  MISTER FRANK: cowboy della Bassa, Dusty Creek, il pozzo, Thunder
  // ------------------------------------------------------------------
  frank: {
    saluti: [
      { t: "Howdy, partner! All'alba il cowboy controlla la mandria. La mia mandria è tre galline e un'oca. Ma sono western.", ore: [6, 9] },
      { t: "Howdy! Al tramonto il cowboy guarda l'orizzonte. Qui l'orizzonte è il capannone del Consorzio. Ma il tramonto è vero.", ore: [17, 21] },
      { t: "Pioggia! A Dusty Creek pioveva una volta ogni tre anni. Qui piove tre volte a settimana. Mi sto abituando. No, non è vero.", meteo: 'pioggia' },
      { t: "Nebbia! Fog! In the movies, nella nebbia arrivano i banditi. Qui arriva il Postman. Uguale.", meteo: 'nebbia' },
      { t: "Hey, {soprannome}! Ogni cowboy ha un soprannome. Il mio è Big Frank. Il tuo è più... local.", volte: 1 },
      { t: "Again, partner? Due volte in un giorno al ranch? Ti assumo come cowboy. Paga: un cappello.", volte: '>1' },
      { t: "Partner! Long time no see! Pensavo fossi andato a cercare l'oro nel Far West. Cioè, nel fosso.", assente: '>=5' },
    ],
    chiacchiere: [
      "Il mio pozzo è il più profondo della county. Tuo padre ci ha messo un tubo, di notte, l'anno scorso. Credeva che non lo sapessi. Lo sapevo. I cowboy sanno tutto.",
      "Thunder, il mio trattore, ha bevuto il gasolio sbagliato di nuovo. Adesso va solo in retromarcia. Ma con stile.",
      "A Dusty Creek gli uomini si sfidano a duello a mezzogiorno. Qui a mezzogiorno si mangia. Ho provato a sfidare il Potato. Mi ha offerto una patata. Ho accettato.",
      "Ho un cappello per ogni occasione. Cappello da lavoro, cappello da festa, cappello da funerale. Sono tutti uguali. Cambia l'inclinazione.",
      "Il mio nipote Billy Bob è arrivato da Dusty Creek. Non ha mai visto una mucca. Gliel'ho presentata. Si sono guardati. Lui ha pianto. La mucca no.",
      "Una volta ho fatto un rodeo con un maiale. Del Gigante. Il maiale ha vinto. Sono rimasto in sella tre secondi. Il maiale è rimasto tranquillo per sempre.",
      "Lo sai che in Bassa ci sono più cowboy di quanti pensi? Io e il mio cappello. Ma il cappello vale per due.",
      "Ho comprato degli stivali nuovi da Dusty Creek. Online. Sono arrivati col Postman. Il Postman mi ha raccontato della sua cascina per un'ora. Ho pensato che anche quello era western, a suo modo.",
      "Il Bubetto mi ha venduto una sella. Era di un cavallo, giura lui. L'ho messa sul trattore. Adesso Thunder ha la sella. È il trattore più elegante della Bassa.",
      "Il whiskey del ranch è succo di mela. Il Billy Bob non me lo dice, ma lo so. Lo bevo lo stesso. I cowboy si adattano.",
      "Tuo padre ha venduto al Rodella un «toro di Dusty Creek». Era il mio. Me l'aveva preso in prestito. Il Rodella me l'ha rivenduto. Ho ricomprato il mio toro. I'm a good man.",
      "La sera suono l'armonica sul portico. La Sciura Ines chiama la Vigilessa per il rumore. La Vigilessa viene, ascolta e se ne va senza multa. La musica country vince sempre.",
      "Il mio sogno è andare a Dusty Creek. Davvero. Una volta. Ma ho paura che non sia come me la immagino. Allora resto qui e me la immagino.",
      "Partner, the secret of life: a hat, a horse and a good well. Il cappello ce l'ho, il cavallo è un trattore, il pozzo è il più profondo. Sono un uomo felice.",
      "Lo sceriffo qui è la Vigilessa. Ha più grinta di tutti gli sceriffi dei film. Una volta ha fatto la multa al mio cavallo. Al trattore. Per «sosta in mezzo all'aia».",
      { t: "La domenica faccio il barbecue. Western. Salsicce della Rina e pannocchie del Potato. Vieni, partner? Porta la birra.", giorno: 'domenica' },
      { t: "In estate il sole picchia come a Dusty Creek. Quasi. Mi metto sul portico col cappello e faccio finta di essere nel deserto. Poi arriva la nebbia.", stagione: 'estate' },
      { t: "In inverno il cowboy si chiude nel ranch, accende il fuoco e canta canzoni tristi. Il mio fuoco è la stufa a pellet. Le canzoni sono tristi uguale.", stagione: 'inverno' },
      { t: "Partner, you look tired. Siediti sulla sedia a dondolo. Dondola. È la medicina dei cowboy.", stanchezza: '>70' },
      { t: "Partner, sei arrabbiato. A Dusty Creek si sfoga sparando alle lattine. Qui ti do un sasso e una lattina. Funziona uguale.", stress: '>70' },
      { t: "Hai battuto una bestia? Partner! You're a real cowboy! Ti regalo un cappello. È di Newbarley, ma è vero.", ricordo: 'bestia', entro: 3 },
      "Partner, a Dusty Creek si dice: «Non fidarti di un uomo senza cappello». Qui si dice: «Non fidarti del Gigante». È la stessa saggezza.",
      "Ho dato un nome a ogni gallina. Calamity, Dolly, Annie e Rosalinda. Rosalinda è quella che fa più uova. È l'unica col nome italiano. Coincidenze?",
      "Il Kevin mi ha fatto una foto per la pubblicità del Consorzio. «Il cowboy che usa Rodella». Mi ha pagato in mangime. I cowboy accettano tutto, tranne le patate. Quelle le accetta il Potato.",
    ],
    storie: [
      [
        "Partner, ti racconto di quando ho scavato il pozzo. Era il 1990. Volevo l'acqua più buona della Bassa. Ho chiamato un rabdomante.",
        "Il rabdomante gira col bastoncino per tre giorni. Il bastoncino non si muove mai. Il quarto giorno si ferma davanti al mio portico e dice: «Qui». Scaviamo. Venti metri. Niente. Cinquanta metri. Niente.",
        "A ottanta metri troviamo l'acqua. Buonissima. Il rabdomante voleva il doppio. Ha detto che era un pozzo «da Far West». Gli ho dato un cappello. Se n'è andato contento. Da allora tutti in paese vogliono la mia acqua. Tuo padre soprattutto. Di notte.",
      ],
    ],
    reazioni: {
      ride: ["Yeehaw! Ridi come un vero cowboy!", "Ahah! Partner, you're funny. Per essere della Bassa.", "Good! Al saloon si ride così."],
      gentile: ["Partner, you're a good man. Non come tuo padre. Cioè, sì, ma diverso.", "Thank you, partner. Torna al tramonto, che suono l'armonica.", "Bravo. Un cowboy ascolta. Poi parla. Poi spara. Ma io non sparo."],
      taglia: ["Okay, partner. Ride away.", "Bye bye, partner. Il pozzo te lo guardo io.", "Vai, vai. Il tramonto ti aspetta. Anche se è nebbia."],
    },
  },

  // ------------------------------------------------------------------
  //  BILLY BOB: nipote di Frank, banjo, mezzo inglese, scopre la Bassa
  // ------------------------------------------------------------------
  billybob: {
    saluti: [
      { t: "Good morning! Cioè, buongiorno. Mi sveglio alle otto. Lo zio dice che è tardi. A Dusty Creek le otto sono l'alba.", ore: [8, 10] },
      { t: "Good night, partner! Stasera suono il banjo sul portico. La signora Ines ha già chiamato la Vigilessa. Preventivamente.", ore: [20, 24] },
      { t: "Fog again! Nebbia! I can't see my hands! Lo zio dice che mi abituo. Sono qui da due anni.", meteo: 'nebbia' },
      { t: "Rain! A Dusty Creek la pioggia è una festa. Qui è un lunedì. Every day.", meteo: 'pioggia' },
      { t: "Hey {soprannome}! Mi hanno detto che ti chiamano così. Very cool name. Io sono solo Billy Bob.", volte: 1 },
      { t: "Hey, again! Ti suono la canzone di prima? È la stessa. Ma con più sentimento.", volte: '>1' },
    ],
    chiacchiere: [
      "I tried the tortelli di zucca. Ho chiamato la mamma a Dusty Creek. Le ho detto: «Mom, there's pumpkin in the pasta». Non mi ha creduto. Ho pianto. Again.",
      "Lo zio Frank dice che è un cowboy. A Dusty Creek i cowboy veri ridono di lui. Ma con affetto. Lui qui è il cowboy più vero della Bassa. Perché è l'unico.",
      "Ho scritto una canzone sulla nebbia. Si chiama «Where is everybody». È lunghissima. Come la nebbia.",
      "Ho visto una nutria. I thought it was a beaver. Le ho dato un nome: Bob. Bob mi ha morso. Ora siamo amici. Più o meno.",
      "A Dusty Creek abbiamo i serpenti. Qui le zanzare. Le zanzare sono peggio. I serpenti almeno li vedi arrivare.",
      "Il Gigante, tuo padre, è il più grande uomo che ho mai visto. A Dusty Creek lo farebbero governatore. O lo metterebbero in un rodeo. Contro il toro. Il toro perderebbe.",
      "I'm learning il dialetto. «Pota» vuol dire «yes». «Enculet» vuol dire... Lo zio mi ha detto di non dirlo mai. Allora lo dico solo alle mucche.",
      "Il gorgonzola. Again. L'ho mangiato di nuovo. It smells like my socks after a rodeo. Ma è buonissimo. Non capisco questo paese.",
      "Ho una ragazza a Dusty Creek. Mi scrive ogni mese. La lettera arriva col Postman. Il Postman me la legge ad alta voce prima di darmela. Non so perché. Ma è gentile.",
      "Il banjo l'ho portato da Dusty Creek. Tre corde funzionano. La quarta l'ha rotta il Sergente provando a suonarlo. Dice che era un «esercizio per le dita».",
      "Lo zio mi ha detto di non toccare il pozzo. Il pozzo è sacro. Più sacro della chiesa. Una volta ho buttato una moneta per fare un desiderio. Lo zio mi ha fatto recuperare la moneta. Ottanta metri.",
      "I love the bar. La Loredana mi chiama «l'americano». Non sono americano. Sono di Dusty Creek. Lei dice «è uguale». It's not.",
      "Ho provato a mungere una mucca. Tonino mi ha insegnato. Mi ha detto di cantare. Ho cantato country. La mucca ha fatto il latte al cioccolato. No, scherzo. Ha fatto un calcio.",
      "Il Kevin del Consorzio mi ha chiesto di fare una pubblicità. «L'americano che ama il mangime Rodella». I'm not american. E non mangio il mangime. Però mi hanno pagato in pannocchie.",
      "Il Welcome. I went there once. Lo zio mi ha detto che era un saloon. It was not a saloon. Sono uscito dopo cinque minuti. Rosso. Very red.",
      { t: "On Sundays lo zio fa il barbecue. Viene tutto il vicinato. Io suono. Il Potato balla. È la cosa più western che ho visto qui.", giorno: 'domenica' },
      { t: "Summer! Finalmente il caldo! Mi sento a casa. Per tre settimane. Poi torna la nebbia.", stagione: 'estate' },
      { t: "Winter is so cold here. A Dusty Creek l'inverno è un'estate gentile. Qui è un'estate morta. Ho comprato tre maglioni dal Bubetto. Sono di lana di qualcosa.", stagione: 'inverno' },
      { t: "Hey, you look sad, partner. Ti suono la canzone della nutria triste. Dopo ti senti meglio. Perché la nutria sta peggio di te.", stress: '>70' },
      { t: "You have a girlfriend? Cool! Portala al barbecue. Le suono il banjo. Le ragazze amano il banjo. A Dusty Creek. Qui non so.", ragazza: true },
      "Ho imparato a giocare a briscola al bar. I lose every time. Il Bepi dice che sono fortunato in amore. Non ho amore qui. Allora sono sfortunato e basta.",
      "La signora Rina mi ha dato un salame. Mi ha detto «questo è la Bassa». L'ho mangiato tutto. Ho capito la Bassa. È grassa e buona.",
      "Il Sergente della palestra mi ha chiesto di fare le flessioni col banjo sulla schiena. Per «allenare l'equilibrio artistico». Ho rotto il banjo. Again.",
      "A Dusty Creek ho una pick-up rossa. Qui ho una bicicletta dello zio. Arrugginita. I call her Rusty. È più western della pick-up.",
      "Tuo padre mi ha venduto un cappello da cowboy «originale di Dusty Creek». It was made in Newbarley. Lo zio aveva lo stesso. Ma l'ho comprato. For the story.",
      "I miss home. Ma qui c'è il tortello, il gorgonzola e la gente strana. Okay, a Dusty Creek c'è anche la gente strana. Ma qui sono più gentili. E più rumorosi.",
      "La Concetta della pizzeria mi ha detto che la Giusy mi guarda. I don't know who is Giusy. Ora lo so. Mi guarda davvero. I'm scared and happy.",
      { t: "In autumn qui fanno la vendemmia. Ho provato a pestare l'uva coi piedi. Con gli stivali. Il vino sa di cuoio. Lo zio dice che è il vino più western della Bassa.", stagione: 'autunno' },
    ],
    storie: [
      [
        "Let me tell you about my first day here. Sono arrivato col pullman. Era novembre. Scendo e vedo... niente. Nebbia. Ho pensato: «I'm dead. This is heaven. It's grey».",
        "Poi sento una voce: «Howdy, Billy Bob!». Era lo zio Frank. Col cappello e il trattore. Mi ha caricato sul trattore e mi ha portato al ranch. Ci abbiamo messo un'ora. Erano cinquecento metri.",
        "Al ranch mi ha dato un bicchiere di whiskey. Era succo di mela. Mi ha detto: «Welcome to the Wild West». Ho guardato fuori. La nebbia. Le galline. Il pozzo. Ho pensato: okay. This is my home now. E ho suonato il banjo fino a mezzanotte. La Vigilessa è venuta alle undici.",
      ],
    ],
    reazioni: {
      ride: ["Hahaha! You're funny, partner!", "Yes! Ridi come a Dusty Creek!", "Ahah, this I tell to my mom."],
      gentile: ["Thank you, partner. You're a good friend. Il primo, qui.", "Grazie! Ti suono una canzone domani. Special for you.", "You listen. Lo zio dice che nessuno ascolta più. You do."],
      taglia: ["Okay. Bye. Ciao. Arrivederci.", "Sure, partner. Go go go.", "Okay... I play alone then."],
    },
  },

  // ------------------------------------------------------------------
  //  MISTER RODELLA: Consorzio Agrario, vende, regala i semi, scappata la moglie
  // ------------------------------------------------------------------
  rodella: {
    saluti: [
      { t: "Giovanotto! Alle sette il Consorzio è già aperto. Il contadino che si alza presto compra di più. Lo dicono le statistiche. Le mie.", ore: [7, 9] },
      { t: "Sto chiudendo, ma per un cliente con le tasche piene il Consorzio non chiude mai.", ore: [18, 19] },
      { t: "Piove! Ottimo per i campi, ottimo per gli affari. La gente viene a ripararsi e compra un trattore. È successo una volta.", meteo: 'pioggia' },
      { t: "Ecco il {soprannome}! Il cliente che compra poco ma con tanto entusiasmo.", volte: 1 },
      { t: "Di nuovo qui? Ci hai ripensato. Lo sapevo. Il trattore nuovo ti aspetta. Anche lui ci ha ripensato.", volte: '>1' },
      { t: "Giovanotto, hai i soldi! Lo sento. Ho un naso da commerciante. Fiuta le banconote come un cane il tartufo.", soldi: '>500' },
    ],
    chiacchiere: [
      "Tuo padre ha chiesto un preventivo per un trattore nuovo. Poi ha chiesto lo sconto. Poi ha chiesto di pagare a rate. Poi ha chiesto di pagare con le patate del Potato. Ho detto di sì. Le patate erano buone.",
      "Il Consorzio ha ricevuto i fondi del Comune. Per l'agricoltura. Ho comprato un'Audi. Agricola. Ci porto i semi. Due sacchetti alla volta. Ma con l'aria condizionata.",
      "Mio nipote Kevin dice che serve «il digitale». Gli ho detto che il digitale non ara. Lui ha detto «ma vende». Ho comprato un computer. Adesso non ara e non vende.",
      "I semi li regalo. Il mangime lo vendo. Il trattore lo vendo a rate. Il segreto del commercio è regalare la cosa che fa comprare le altre.",
      "Mia moglie è scappata con quello delle sementi della concorrenza. Nel 2004. Adesso lui ha un consorzio a Newbarley. Io ho il suo cane. Si chiama Seme.",
      "Il Bubetto mi vende i sacchi di mangime che mi ha rubato. A metà prezzo. Io li compro. È più conveniente che denunciarlo. Ed è più divertente.",
      "Ho una regola: il cliente ha sempre ragione. Finché paga. Quando non paga, ha sempre torto. È la legge del Consorzio.",
      "Il segreto di un buon pomodoro? Mozart. Il segreto di una buona patata? Chiedilo al Potato. Ma ti costa una giornata.",
      "Ho venduto un aratro al prete. Ancora non so perché. Ma ogni tanto lo vedo trainarlo con la bici. La domenica. Dopo la messa.",
      "Lo sai che il Vecchio Camper paga tutto in contanti? Banconote del 1990. Le lire. Le converto io. Al mio tasso. Che è molto vantaggioso. Per me.",
      "Il Gigante mi ha detto che se gli faccio lo sconto sul gasolio, mi porta un toro di Dusty Creek. Il toro era di Frank. Frank l'ha ricomprato. Io ho fatto lo sconto. Alla fine il gasolio l'ha pagato Frank. Non so come.",
      "Le zucche del concorso sono enormi perché il Rodella le aiuta. Concime speciale. Lo vendo a quaranta euro al sacco. Contiene letame e speranza.",
      "Il Postman mi consegna la posta e poi resta un'ora a raccontare. Gli ho dato una sedia fissa. Ci ho messo sopra un cartello: «Posta e storie: solo il martedì». Viene tutti i giorni.",
      "Mi hanno chiesto il trattore elettrico. Gli ho detto che la Bassa non è pronta. Poi ho visto il prezzo. Ho capito che sono io che non sono pronto.",
      "Il bambù? Il Consulente me l'ha proposto. Gli ho detto: «Qui il bambù muore di nebbia». Lui ha detto: «È un bambù nebbioso». Gli ho venduto un sacco di semi di mais. Per farlo smettere.",
      "Le lumache! Tuo padre voleva un allevamento. Ha comprato il recinto da me. Le lumache sono scappate. Lentamente. In due settimane. Il recinto me l'ha rivenduto. Usato.",
      { t: "Il lunedì arrivano le consegne. Mangime, semi, attrezzi. Il lunedì il Consorzio profuma di sacco nuovo. È il mio profumo preferito.", giorno: 'lunedi' },
      { t: "In primavera tutti comprano semi. Io regalo i semi e vendo tutto il resto. La primavera è la mia stagione d'oro.", stagione: 'primavera' },
      { t: "In autunno si vendono i trattori. La gente ha raccolto, ha i soldi, si sente ricca. Poi arriva l'inverno e capisce. Ma il trattore l'ha già comprato.", stagione: 'autunno' },
      { t: "In inverno il Consorzio è tranquillo. Faccio i conti. I conti fanno paura. Poi arriva la primavera e tutto ricomincia.", stagione: 'inverno' },
      { t: "Sei senza soldi, giovanotto? Allora ti regalo i semi. Così l'anno prossimo li hai. I soldi. E torni.", soldi: '<10' },
      { t: "Hai lavorato bene oggi. Si vede dalle mani. Le mani di un vero cliente. Cioè, contadino.", missione: 'fatta' },
      "Il mio cane Seme è il miglior impiegato del Consorzio. Non chiede ferie, non chiede aumenti, e quando entra un cliente scodinzola. Il Kevin invece chiede il wifi.",
      "Una volta ho venduto un trattore a uno che non sapeva guidare. Gli ho detto: «È automatico». Non era automatico. È andato nel fosso. Ma con soddisfazione.",
      "Il Conte mi deve ancora i soldi di un aratro del 1987. Mi paga con gli inviti alle cene al castello. Una cena all'anno. Il conto si sta pareggiando. Mangio tanto.",
    ],
    storie: [
      [
        "Ti racconto come ho aperto il Consorzio. Era il 1975. Avevo un furgone, tre sacchi di mangime e una faccia da venditore. La faccia è ancora la stessa.",
        "Il primo cliente è stato tuo nonno. Il papà del Gigante. Ha comprato un sacco. Ha chiesto lo sconto. Gliel'ho fatto. Poi è tornato il giorno dopo e mi ha venduto lo stesso sacco. A prezzo pieno.",
        "Ho capito subito che con la vostra famiglia bisogna stare attenti. Ma ho capito anche che erano bravi commercianti. Ho assunto tuo nonno come consulente. Una settimana. Mi ha venduto il furgone. A me. Era il mio. Quella famiglia è un'istituzione.",
      ],
    ],
    reazioni: {
      ride: ["Ahah! Ridi, giovanotto! Un cliente felice compra di più.", "Bella risata. La aggiungo al preventivo.", "Ridi, ridi. Il trattore nuovo ti aspetta."],
      gentile: ["Lei è un gentiluomo. Le faccio lo sconto del due per cento.", "Grazie! Torni presto, ho un'offerta che scade ogni settimana.", "Un cliente che ascolta! Raro come un pomodoro a gennaio."],
      taglia: ["Va bene, va bene. Ma il prezzo da domani sale.", "Arrivederci! Il catalogo glielo mando per posta.", "Ciao, giovanotto. Le offerte non aspettano. Io sì."],
    },
  },

  // ------------------------------------------------------------------
  //  KEVIN RODELLA: marketing, lead, follower, «CONZORZIO»
  // ------------------------------------------------------------------
  kevin: {
    saluti: [
      { t: "Buongiorno! Alle otto faccio il post del giorno. Oggi: «Il mangime che sveglia il tuo maiale». Engagement previsto: due.", ore: [8, 10] },
      { t: "Ciao! Fine giornata. Faccio il report. Oggi abbiamo venduto tre sacchi e due follower nuovi. Uno era un bot.", ore: [17, 19] },
      { t: "Piove! Contenuto perfetto: «Il Consorzio Rodella non teme la pioggia». Faccio la foto del trattore bagnato. Molto aesthetic.", meteo: 'pioggia' },
      { t: "Ehi {soprannome}! Posso taggarti? Hai un soprannome con potenziale virale.", volte: 1 },
      { t: "Di nuovo qui! Sei un cliente fidelizzato. Ti do il badge. Non esiste ancora. Lo creo.", volte: '>1' },
      { t: "Garonio! Non ti vedevo da tanto. Ti ho mandato tre messaggi. Erano newsletter. Le leggi? No? Nessuno le legge.", assente: '>=5' },
    ],
    chiacchiere: [
      "Lo zio dice che il marketing non serve. Poi mi chiede perché nessuno compra. Ho fatto una slide. Lui ha detto «cos'è una slide?». Ho rinunciato.",
      "Ho fatto un video su TikTok: «Un giorno al Consorzio». Trecento visualizzazioni. Duecentonovanta erano per il cane Seme che sbadiglia.",
      "Il mio slogan nuovo: «Rodella: semina il futuro». Lo zio dice che il futuro non si semina. Si vende. Ho cambiato: «Rodella: compra il futuro». Lui ha detto «a rate».",
      "Ho proposto un'app per ordinare il mangime. Lo zio ha detto che il telefono c'è già. Gli ho detto che il telefono è vecchio. Lui ha detto «anche io». Discussione chiusa.",
      "Ho fatto la foto al tuo trattore per il sito. Con un filtro. Sembra nuovo. Il filtro si chiama «Speranza».",
      "Lo sai che il Bubetto ha più follower di noi? Fa i video della Morte Nera di notte. Con la musica. Ha cinquemila visualizzazioni. Io ne ho dodici.",
      "La Giusy dell'estetica è la mia influencer preferita. Ha quattrocento follower. Tutti del paese. Ha più potere del Sindaco.",
      "Ho fatto il volantino per la sagra. C'era scritto «CONZORZIO». Mi sono accorto dopo mille copie. Lo zio ha detto «è un errore che si ricorda». Ha ragione. Lo ricordano tutti.",
      "Ho una teoria: la Bassa è un mercato inesplorato. Nessuno ha mai fatto marketing qui. Perché nessuno ne ha bisogno. Ma io insisto.",
      "Ho chiesto a tuo padre di fare il testimonial. «Il Gigante usa Rodella». Ha detto di sì. Per cinquecento euro. Poi ha detto che usa il mangime del Bubetto. In diretta.",
      "Lo storytelling, Garonio. Ogni prodotto ha una storia. Il mangime per maiali ha una storia. Il maiale lo mangia e diventa felice. Fine. È una storia corta, ma vera.",
      "Il Postman mi ha raccontato della sua cascina per due ore. Ho pensato: podcast. Gli ho proposto di registrarlo. Ha detto sì. Il primo episodio dura sei ore. Non ho ancora finito di montarlo.",
      "Il cane Seme ha un account Instagram. Ha più follower di me. Il cane. È la mia più grande sconfitta professionale.",
      "Il nostro target è il contadino tra i trenta e i settanta. Il problema è che il contadino tra i trenta e i settanta non ha Instagram. Ha la Loredana.",
      "Ho fatto un sondaggio online: «Qual è il tuo mangime preferito?». Hanno risposto in sei. Quattro hanno scritto «Bubetto». Uno ha scritto «la pizza». Uno ero io.",
      { t: "Il lunedì faccio il piano editoriale. Il martedì lo butto. Il mercoledì improvviso. Funziona uguale.", giorno: 'lunedi' },
      { t: "In primavera lancio la campagna «Semina con noi». Lo zio regala i semi. Io regalo gli hashtag. Lui li odia.", stagione: 'primavera' },
      { t: "A Natale faccio il calendario del Consorzio. Dodici mesi, dodici trattori. Lo zio vuole metterci la sua foto a dicembre. Vestito da Babbo Natale. Con un trattore. Ho paura.", stagione: 'inverno' },
      { t: "Hai battuto una bestia? È contenuto! Posso fare un reel? «Giovane contadino sconfigge mostro. Il segreto? Mangime Rodella».", ricordo: 'bestia', entro: 3 },
      { t: "Sei stressato? Ti mando il link della meditazione guidata. Dieci minuti. L'ho fatta una volta. Mi sono addormentato al secondo.", stress: '>70' },
      "Lo zio ha detto che il cliente più importante è il Gigante. Perché compra poco ma ne parla tanto. Ho capito: è un influencer. Gli ho mandato un kit. L'ha rivenduto.",
      "Ho provato a fare il TikTok con le galline della tua mamma. Ballavano. Più o meno. Erano spaventate dal telefono. Trecento like. Le galline hanno più talento di me.",
      "Ho fatto un corso online di «personal branding». Mi hanno detto di trovare la mia «nicchia». La mia nicchia è il mangime per maiali. Mi sono un po' depresso.",
      "Il Consulente mi ha chiesto di fargli i biglietti da visita. «Consulente Strategico Rurale». Gli ho fatto cento biglietti. Ne ha dati due. Uno alla Loredana, uno a un cane.",
      "La Concetta mi ha detto che il tavolo sette porta sfortuna. Ho fatto un post: «Il tavolo maledetto della Bassa». Cinquecento like. Il mio record. Gennaro non mi parla più.",
      "Lo zio vuole una pagina Facebook. Gli ho detto che Facebook è per i vecchi. Lui ha detto «appunto, i miei clienti sono vecchi». Ha ragione. Ho aperto la pagina. Ha più like di Instagram.",
      "Ho fatto la foto alla Morte Nera del Bubetto per una campagna: «Il Consorzio arriva ovunque». Il Bubetto mi ha chiesto i diritti d'immagine. In mangime.",
      { t: "Hai i soldi, eh? Perfetto. Ti propongo l'abbonamento premium al Consorzio. Non esiste. Ma se paghi, lo creo.", soldi: '>500' },
    ],
    storie: [
      [
        "Ti racconto della mia campagna di marketing più ambiziosa. Volevo un drone che sorvolava i campi con lo striscione «CONSORZIO RODELLA». L'ho comprato. Cinquecento euro.",
        "Il primo volo è andato benissimo. Venti secondi. Poi il drone ha incontrato la nebbia. È sparito. Per tre giorni. Pensavo fosse caduto nel Po. Il fiume. Quello grande.",
        "Il quarto giorno è tornato. Portato dal Bubetto. L'aveva «trovato». Me l'ha rivenduto a duecento euro. Lo striscione era cambiato. C'era scritto «BUBETTO: TUTTO A METÀ PREZZO». Ha avuto mille visualizzazioni. Il miglior risultato del Consorzio. Per il Bubetto.",
      ],
    ],
    reazioni: {
      ride: ["Ahah! Posso usare la tua risata in un reel?", "Ridi! Engagement altissimo!", "Lo sapevo che funzionava. La storia vende."],
      gentile: ["Grazie! Sei il mio follower più fedele. Anche se non mi segui.", "Torna! Ti faccio vedere il nuovo volantino. Senza errori. Spero.", "Tu sì che capisci il marketing. O fai finta. Va bene uguale."],
      taglia: ["Ok, ciao! Ti mando la newsletter.", "Va bene. Lascia una recensione, almeno.", "Ciao! Skip ad. Capisco."],
    },
  },

  // ------------------------------------------------------------------
  //  IL FILOSOFO DEL FIENILE: vive nel fienile, pensieri, Diogene
  // ------------------------------------------------------------------
  filosofo: {
    saluti: [
      { t: "L'alba, Garonio. Il momento in cui il fieno decide se è ancora erba. Siediti. Non c'è fretta. Non c'è mai fretta.", ore: [6, 8] },
      { t: "La notte, Garonio. Il fienile respira. I topi pensano. Io li ascolto.", ore: [21, 30] },
      { t: "La pioggia sul tetto del fienile. È l'unica musica che non ha bisogno di essere capita.", meteo: 'pioggia' },
      { t: "La nebbia. Il mondo che finalmente ammette di non sapere dove va. Mi piace la nebbia. È onesta.", meteo: 'nebbia' },
      { t: "Ah, il {soprannome}. Ogni nome è una maschera, diceva qualcuno. Il tuo ha molte maschere. Un intero carnevale.", volte: 1 },
      { t: "Di nuovo qui? Il ritorno è una forma di domanda. Cosa cerchi? Non rispondere. La risposta è nel fieno.", volte: '>1' },
    ],
    chiacchiere: [
      "Tu dici «Io non lavoro, ragiono. È uguale». È la frase più filosofica che abbia mai sentito al bar. Non è uguale. Ma ci sei andato vicino.",
      "Il Gigante sa che vivo qui. Io so che lui sa. Ogni mattina lascia un uovo sulla soglia. Non me lo dice. Io non lo ringrazio. È il patto più bello del paese.",
      "Mañana será mejor, dice la canzone. Domani sarà meglio. È una speranza o una scusa? Con te, Garonio, è un programma di vita.",
      "Ho letto tutti i libri della biblioteca del Conte. Tutti. Ottocento. L'ultimo era un manuale per riparare la Punto. Il più profondo.",
      "La nutria non chiede perché esiste. Mangia, nuota, scava. Forse è la nutria il vero filosofo. Io sono solo un uomo che dorme nel fieno.",
      "Il tempo, Garonio. Tuo padre dice che il tempo è denaro. Io dico che il tempo è fieno: lo accumuli, lo guardi, poi ci dormi sopra.",
      "Mi chiedi se sono felice? La felicità è uno stato. Io sono uno stato di fieno. Più o meno felice. Dipende dai topi.",
      "Hai provato con le lumache, il bambù, le crypto. Il Gigante ha ragione: terra e fatica. Ma anche le idee strane hanno una dignità. Muoiono, ma con eleganza.",
      "Diogene viveva in una botte e chiese ad Alessandro di spostarsi dal sole. Io vivo in un fienile e chiedo al Gigante di non accendere il trattore alle sei. Non mi ascolta. Neanche Alessandro ascoltava.",
      "Un giorno il Consulente è venuto a chiedermi un'idea. Gli ho detto: «Non fare niente». Mi ha detto che era geniale. L'ha brevettata. Ancora la sta vendendo.",
      "La Suor Carmela una volta è entrata qui. Ha visto il fienile, ha visto me, ha detto: «Tu sei peggio di Garonio». Mi sono sentito lusingato. Ma anche offeso per te.",
      "Il fieno ha un odore che ricorda. Ogni balla ha un'estate dentro. Quando fa freddo, apro una balla e respiro l'estate.",
      "Le galline del pollaio della Mamma mi guardano. Una in particolare. La chiamo Socrate. Fa domande con gli occhi. Le risposte le dà con le uova.",
      "La Morte Nera del Bubetto passa la notte. Va verso il Welcome. Io la sento dal fienile. Penso: ognuno cerca la sua verità. Alcuni la cercano in un locale con le luci rosse.",
      "Il Postman mi ha raccontato della sua cascina. Per tre ore. Alla fine ho capito: la storia non ha un senso. È questo il senso. Il Postman è un filosofo senza saperlo.",
      "Perché il Gigante urla? Perché ama. Perché urla così forte? Perché ama tanto. Ma anche perché è sordo da un orecchio. L'amore e la sordità sono parenti.",
      { t: "La domenica il paese va a messa. Io resto qui. Il fienile è la mia chiesa. Il fieno il mio altare. I topi i miei fedeli.", giorno: 'domenica' },
      { t: "In primavera il fieno nuovo arriva. Profuma di inizio. Io mi sposto in un angolo per fargli posto. Il nuovo deve avere spazio.", stagione: 'primavera' },
      { t: "In inverno il fienile è freddo. Io mi copro col fieno. Sono un uomo-balla. Una forma di esistenza.", stagione: 'inverno' },
      { t: "Sei agitato. La mente è come l'acqua del fosso: se la agiti, non vedi il fondo. Siediti. Aspetta. Il fondo arriva.", stress: '>70' },
      { t: "Sei stanco. Il fieno accoglie tutti. Anche gli stanchi. Soprattutto gli stanchi. Sdraiati. Non dirò niente al Gigante.", stanchezza: '>70' },
      { t: "Mister Mountain ti ha sgridato. Mountain urla perché ha paura del silenzio. Tu taci perché hai paura di Mountain. Siete due solitudini.", ricordo: 'mountain' },
      "Il gallo canta all'alba. Ogni alba. Anche quando piove. È coerenza o è stupidità? Dipende dal gallo. Il vostro è stupido. Canta anche a mezzanotte.",
      "Una volta ho provato a lavorare. Un giorno. Ho raccolto il fieno con tuo padre. Alla sera avevo capito tutto Marx. Poi ho dormito tre giorni.",
      "La pentola che bolle non sa di essere pentola. Tu che ti chiamano Pentola, lo sai. Ecco la differenza tra l'uomo e la pentola. La consapevolezza.",
      "I tuoi cachi rubati. Pensa: qualcuno ora li mangia. Sono dolci per lui. Amari per te. Il caco è lo stesso. È questo il mistero del mondo.",
      "Il Bubetto mi ha offerto di comprare il fienile. Il fienile del Gigante. Gli ho detto che non è mio. Ha detto «neanche mio, ma possiamo trattare». Era quasi filosofico.",
      { t: "Hai fatto il lavoro di tuo padre. Bene. Il lavoro nobilita l'uomo, dicono. Tu sei un po' più nobile oggi. Domani torni plebeo. È il ciclo.", missione: 'fatta' },
    ],
    storie: [
      [
        "Ti racconto come sono finito qui. Era il 2008. Ero all'università di Goodthought, ultimo anno di filosofia. La tesi era su «L'essere e il nulla della Bassa».",
        "Sono venuto qui per fare ricerca. Per capire la nebbia. Ho dormito una notte nel fienile perché pioveva. Al mattino ho visto il sole tra le travi. Ho pensato: questa è la tesi.",
        "Non sono più tornato. La tesi non l'ho mai consegnata. Il professore mi scrive ogni anno. Gli rispondo con un filo di paglia nella busta. Lui capisce. Credo. O pensa che sia pazzo. Entrambe le cose sono vere.",
      ],
    ],
    reazioni: {
      ride: ["Ridi. Il riso è l'unica risposta sensata all'universo.", "Ah, ridi. Anche Democrito rideva. Lui però non viveva in un fienile.", "La risata è un pensiero che scappa. Lascialo andare."],
      gentile: ["Ascolti. È la cosa più rara del mondo. Più del sole in Bassa.", "Torna quando vuoi. Il fienile non chiude. Non ha la porta.", "Grazie, Garonio. Sei più filosofo di quanto credi. Anche quando dormi."],
      taglia: ["Vai. Anche la fretta è una filosofia. Sbagliata.", "Ciao. Il fieno ti aspetta. Lui ha pazienza.", "Va bene. Il pensiero resta qui. Lo riprendi quando torni."],
    },
  },
};
