// =====================================================================
//  FRASI IN PIÙ · GRUPPO 1: CASA E BAR
//  Mamma, Loredana, Consulente, Zeno, Ivan, Bubetto.
//  Formato: vedi src/data/frasi_personaggi.js (saluti, chiacchiere, storie, reazioni).
//  Regole: mai il nome vero di Garonio, la Mamma non ha nome, niente posti reali.
// =====================================================================

export const FRASI_CASA_BAR = {

  // ------------------------------------------------------------------
  //  LA MAMMA: lo difende sempre, gli dà da mangiare, «Figlio, fai qualcosa!»
  // ------------------------------------------------------------------
  mamma: {
    saluti: [
      { t: "Tesoro, sono le sei e mezza e sei già in piedi? Hai la febbre? Fammi sentire la fronte.", ore: [6, 7] },
      { t: "C'è il caffè. C'è il latte. C'è la torta di ieri. C'è tuo padre che urla. Prendi la torta e scappa.", ore: [6, 9] },
      { t: "Tesoro, è ora di pranzo. Siediti. No, non hai tempo: lo so. Siediti lo stesso.", ore: [12, 14] },
      { t: "Sei tornato per cena! Ho fatto i tortelli. Tuo padre ne ha contati venti per te. Io te ne ho messi trenta.", ore: [18, 21] },
      { t: "Ancora sveglia a quest'ora? Io? Ti aspettavo. Le mamme non dormono finché il figlio non è a casa. Poi russano.", ore: [21, 23] },
      { t: "Con questa pioggia sei uscito senza giacca? Figlio, fai qualcosa! Mettiti la giacca, almeno.", meteo: 'pioggia' },
      { t: "Nevica! Ti ho messo due maglie della salute nello zaino. Una per te, una di scorta. La scorta è per il collo.", meteo: 'neve' },
      { t: "Con questo caldo bevi, tesoro. Acqua. Non la birra. La birra non è acqua, anche se tuo padre dice di sì.", meteo: 'caldo' },
      { t: "Di nuovo qui? Hai fame un'altra volta? Brava la mia mamma che cucina sempre. Cioè, bravo tu che mangi sempre.", volte: '>1' },
      { t: "Tesoro! Da quanti giorni non passi? Ti ho tenuto il piatto in caldo. È un po' secco, ma è amore.", assente: '>=3' },
      { t: "Figlio, che faccia! Sei svenuto? Me l'ha detto la Rina. Siediti che ti faccio il brodo. Anche se è luglio.", ricordo: 'svenuto', entro: 1 },
      { t: "Ho sentito Mister Mountain. Lo sentivano anche a Wishville. Vieni qui, tesoro, che ti do un pezzo di torta. Due.", ricordo: 'mountain' },
    ],
    chiacchiere: [
      "Figlio, fai qualcosa! Non dico tanto. Una cosa. Anche piccola. Tipo alzarti da quella sedia.",
      "Ho provato a vendere le galline al Bubetto. Gli ho detto che fanno due uova al giorno. Lui mi ha detto «anche lei, signora?». Non le ha comprate.",
      "Tuo padre dice che sei pigro. Io dico che sei riflessivo. Rifletti tanto. Soprattutto sdraiato.",
      "Ho trovato i tuoi soldi nell'armadio, sai. Non li ho toccati. Li ho solo contati. Due volte. Sei più ricco di tuo padre e non dirglielo.",
      "Il bollo della Punto è arrivato. Di nuovo. L'ho messo sotto il vaso dei gerani, con gli altri. I gerani crescono benissimo.",
      "Tesoro, l'altra sera ti ho sentito litigare col telefono. Hai perso a Risiko? Lo so dalla porta: hai sbattuto la porta.",
      "La Sciura Ines mi ha chiesto quando ti sposi. Le ho detto «quando trova una che lo sveglia alle sei». Ha riso. Anch'io. Poi ho pianto un po'.",
      "Il pollaio ha bisogno d'acqua, tesoro. Non lo dico io, lo dicono le galline. Strillano in un modo che sembra il tuo nome.",
      "Ti ho fatto il ragù. Ho messo il doppio della carne. Non per te: per tuo padre. Così ti lascia stare un'oretta.",
      "Quando eri piccolo andavi in palestra tre giorni e poi stavi a casa due mesi. Adesso sei grande, ed è uguale. Almeno sei coerente.",
      "Non dire a tuo padre che ti ho dato i soldi per il pieno. Digli che li hai guadagnati. Lui non ci crederà, ma si arrabbierà meno.",
      "Ho comprato una gallina nuova al mercato. Mi hanno detto che fa le uova d'oro. Per adesso fa la cacca normale. Aspettiamo.",
      "Sai cosa mi ha detto il Postman? Che sei un ragazzo d'oro. Poi mi ha raccontato della sua cascina per due ore. Non so se ne valeva la pena.",
      "Tuo padre ha venduto al Potato un sacco di patate. Le patate erano del Potato. Non chiedermi come ha fatto. Tuo padre è un artista.",
      "Il dottor Mutua dice che devi mangiare meno. Io dico che il dottor Mutua è magro e triste. Scegli tu da chi prendere esempio.",
      "Ho acceso un cero per la tua salute, uno per il raccolto e uno per i cachi che ti hanno rubato. Quello dei cachi era il più grosso.",
      "Lo so che ti chiamano Pentola, in paese. Non ti offendere, tesoro. È perché sei capiente. Di cuore.",
      "La domenica a messa la gente mi chiede di te. Io dico «lavora tanto». Don Peppino tossisce. Lui sa.",
      { t: "Domenica si mangia tutti insieme. Anche tuo padre. Anche tu. Anche se sei stanco. Soprattutto se sei stanco.", giorno: ['sabato', 'domenica'] },
      { t: "Lunedì. Tuo padre è di cattivo umore il lunedì. Anche il martedì. Anche gli altri giorni. Ma il lunedì di più.", giorno: 'lunedi' },
      { t: "In primavera ti facevo sempre la frittata con le erbe. Adesso tu dici che le erbe sono «roba da capre». Ma la mangi.", stagione: 'primavera' },
      { t: "D'estate non dormire al sole come l'anno scorso. Eri rosso come un peperone. Ti chiamavano il Peperone. Prima di Pentola.", stagione: 'estate' },
      { t: "In autunno arrivano i funghi. Vai a cercarli? No, lascia stare. L'anno scorso ci sei passato sopra e li ha presi il Postman.", stagione: 'autunno' },
      { t: "D'inverno ti metto la borsa dell'acqua calda nel letto. Tuo padre dice che a trent'anni è ridicolo. Lui ne ha due.", stagione: 'inverno' },
      { t: "Ti vedo stanco, tesoro. Vai a fare un pisolino. Se tuo padre chiede, dico che sei in campagna. In campagna del letto.", stanchezza: '>70' },
      { t: "Sei nervoso, figlio. Si vede dalle sopracciglia. Hai le stesse di tuo padre quando gli dicono «privilegiato». Siediti, respira.", stress: '>70' },
      { t: "Hai fatto il lavoro che ti ha dato tuo padre? Bravo! Lo sapevo! Te l'avevo detto io che eri bravo. Cioè, me lo dicevo io.", missione: 'fatta' },
      { t: "Non preoccuparti per oggi. Anche tuo padre alla tua età sbagliava. Anzi no, lui non sbagliava. Ma era antipatico.", missione: 'fallita' },
      { t: "Esci con una ragazza? Portala a cena! Le faccio i tortelli. Così vede subito che famiglia siamo. Poi scappa, ma vede.", ragazza: true },
      { t: "Hai i soldi, tesoro? No, non te li chiedo. Volevo solo sapere se stai bene. Stai bene? Allora mi presti cinquanta euro.", soldi: '>500' },
    ],
    storie: [
      [
        "Ti racconto come ho conosciuto tuo padre. Era la sagra del '79. Lui sollevava un trattore per vincere un salame. Io ero lì per il salame.",
        "Ha sollevato il trattore. Ha vinto il salame. Poi è venuto da me e mi ha detto: «lo dividiamo?». Io ho detto di sì. Pensavo al salame, giuro.",
        "Il salame l'abbiamo mangiato insieme quella sera. Tuo padre ne ha mangiati due terzi. Già lì dovevo capire. E invece ti ho avuto. E ne è valsa la pena. Quasi sempre.",
      ],
      [
        "Ti ricordi la prima volta che hai guidato il trattore? Avevi dodici anni. Tuo padre ti ha detto «vai dritto».",
        "Tu sei andato dritto. Dritto dentro il pollaio. Le galline sono volate fino al campanile. Una l'ha ritrovata Don Peppino durante la messa.",
        "Don Peppino ha detto che era un segno. Tuo padre ha detto che era un disastro. Io ho detto che eri bravissimo. E le galline, da quel giorno, fanno le uova solo quando non ci sei.",
      ],
    ],
    reazioni: {
      ride: ["Ridi, tesoro. Quando ridi sei uguale a quando eri piccolo. Anche la pancia.", "Ecco, così mi piaci. Adesso mangia.", "Ridi sempre con la bocca piena, come tuo padre. Una famiglia di signori."],
      gentile: ["Lo sapevo che eri un bravo ragazzo. Il paese non ti capisce. Io sì.", "Grazie, tesoro. Adesso però fai qualcosa. Una cosa sola.", "Mi ascolti sempre tu. Tuo padre ascolta solo il trattore."],
      taglia: ["Va bene, vai, vai. Ma mangia qualcosa per strada.", "Sempre di corsa. Poi alle tre sei sul divano. Lo so io.", "Ciao, ciao. Copriti!"],
    },
  },

  // ------------------------------------------------------------------
  //  LOREDANA, LA BARISTA: ha visto tutto, ha un quaderno dei debiti, il buffet
  // ------------------------------------------------------------------
  loredana: {
    saluti: [
      { t: "Alle sei il bar apre per tre categorie: muratori, insonni e te quando non sei andato a dormire.", ore: [6, 8] },
      { t: "Sono le sei, l'ora dell'aperitivo. Ho appena messo fuori il buffet. Stai lontano un metro. Due.", ore: [18, 20] },
      { t: "Mezzanotte passata. Il bar chiude quando se ne va l'ultimo. L'ultimo, di solito, sei tu.", ore: [23, 24] },
      { t: "Piove: il bar si riempie di gente che non ordina. Tu ordini? Allora puoi stare all'asciutto.", meteo: 'pioggia' },
      { t: "Nebbia: non vedo la piazza. Però sento il Tarcisio che arriva. Lo sento dall'odore.", meteo: 'nebbia' },
      { t: "Caldo, eh? Ti metto il ghiaccio nel bianchino. Non si fa, ma con te ormai abbiamo superato le regole.", meteo: 'caldo' },
      { t: "Oh, ecco il {soprannome}! Il solito? Il solito è un caffè e tre brioche. Ma tu dici «solo un caffè».", volte: 1 },
      { t: "Ancora qui? Ti apro un conto a parte. Con l'intestazione. «Ditta Garonio, consumi vari».", volte: '>1' },
      { t: "Ti credevo morto. O sposato. In un bar sono la stessa notizia.", assente: '>=5' },
      { t: "Ieri hai spaccato il tavolo, Canaglia? Ah no, era l'altra settimana. Il tavolo nuovo lo paghi tu. Te l'ho già segnato.", ricordo: 'reBancone', entro: 3 },
    ],
    chiacchiere: [
      "Ieri all'aperitivo ho messo trenta tartine, un vassoio di frittatine e le olive. Alle sei e dieci era vuoto. C'era solo una briciola. E un tovagliolo con scritto «grazie, Pappa».",
      "Ho provato a nasconderti il buffet. Sotto il bancone. Lo hai trovato lo stesso. Hai un naso da cane da tartufo. Un cane grosso.",
      "Il Tarcisio è a pagina trentadue della Bibbia. Tu a pagina quarantuno. Non sei messo meglio, sei solo arrivato dopo.",
      "Il Gigante ieri ha pagato un caffè con una moneta da due euro. Era una moneta da cento lire dipinta. Gliel'ho restituita. Mi ha fatto l'occhiolino. Quell'uomo è un truffatore con classe.",
      "Lo sai cosa dicono i vecchi qui al tavolo? Che hai l'eredità e fai il povero. Tu urli che non l'hai chiesta. Io intanto ti porto la grappa.",
      "Non dire «non faccio niente» ad alta voce. Cioè, non dirlo davanti a te: l'ultima volta che qualcuno te l'ha detto hai spaccato una sedia. La sedia ce l'ho ancora. È in tre pezzi.",
      "Il Consulente mi ha proposto una franchigia del bar a Newbarley. Gli ho chiesto con quali soldi. Ha detto «con i tuoi». Gli ho dato un caffè e un consiglio: no.",
      "La domenica qui fai le prediche. «Io non lavoro, ragiono. È uguale». Il Bepi annuisce. Il Bepi annuisce sempre. Anche quando dorme.",
      "Il Bubetto mi vende le olive. Dice che sono greche. Le scatole dicono «Clearville». Sono buone lo stesso. Ma lo prezzo come greche.",
      "Ho visto passare la Morte Nera del Bubetto ieri sera. Andava verso il Welcome. Dentro c'era uno della tua taglia. Pota, non giudico. Prendo nota.",
      "Quando chiudo, conto la cassa. Poi conto le sedie. Poi conto i clienti che sono ancora dentro. Di solito sei uno.",
      "Ho messo il cartello «Il buffet è per chi consuma». Hai consumato un caffè. Hai mangiato quaranta tartine. Tecnicamente hai ragione tu. Tecnicamente.",
      "Il Sergente viene a bere il succo di mirtillo. Dice che fa bene ai muscoli. Lo beve col mignolo alzato. Non dirglielo, che mi spacca la macchinetta.",
      "Il Postman è entrato alle nove per una brioche. Sono le undici. Ha mangiato la brioche alle nove e cinque. Da allora racconta della sua cascina.",
      "Quando giochi a carte con il Bepi, lui bara. Lo so io, lo sai tu, lo sa il Bepi. È un patto. Il bar si regge su questi patti.",
      "Una volta il Conte ha chiesto un tè in tazza di porcellana. Gli ho dato un bicchiere di plastica. Ha detto «delizioso». La nobiltà è adattarsi.",
      "Mi hanno chiesto se il bar ha il wifi. Gli ho risposto che il bar ha la Pina. Le notizie arrivano più veloci.",
      "Ho un sogno: un giorno di aperitivo in cui avanza qualcosa. Una tartina. Una. Da guardare.",
      { t: "Domenica pomeriggio: c'è la partita. Gli uomini urlano, io servo, il Bepi dorme. La domenica perfetta.", giorno: 'domenica' },
      { t: "Il lunedì il bar è pieno di gente che racconta il fine settimana. Metà sono bugie. L'altra metà sono bugie meglio raccontate.", giorno: 'lunedi' },
      { t: "Al mattino il caffè lo faccio più forte. La gente del paese non si sveglia, la devo risvegliare io.", ore: [6, 10] },
      { t: "La sera qui è un teatro. Il Tarcisio canta, il Bepi bara, tu mangi. Io stacco i biglietti.", ore: [19, 24] },
      { t: "D'estate metto i tavolini fuori. Il Tarcisio se ne porta uno a casa ogni anno. Lo riporta a settembre. Per lui è una villeggiatura.", stagione: 'estate' },
      { t: "D'inverno vendo vin brulé. Il Tarcisio dice che è una tisana. Ne prende cinque. È molto rilassato.", stagione: 'inverno' },
      { t: "Mister Mountain è passato al bar dopo averti urlato. Ha preso un caffè decaffeinato. Ho capito che è un uomo che soffre.", ricordo: 'mountain' },
      { t: "Hai il muso. Ti faccio un caffè corretto. Corretto con cosa? Con quello che ti serve.", stress: '>70' },
      { t: "Hai soldi oggi? Allora paga il conto della settimana scorsa. Così il Tarcisio vede che si fa e si vergogna. Non si vergognerà.", soldi: '>300' },
      { t: "Sei a secco? Ti segno. Ma solo il caffè. Le brioche in conto no, le brioche sono sacre.", soldi: '<10' },
    ],
    storie: [
      [
        "Ti racconto la volta che il bar è stato chiuso per tre giorni. Avevo l'influenza. Il paese si è fermato. Il Tarcisio girava per la piazza come un'anima persa.",
        "Il secondo giorno il Bepi ha aperto un «bar» nel suo garage. Una moka, tre sedie e la radio. Ci sono andati in dodici. Il Bepi ha fatto più soldi di me in un mese.",
        "Il terzo giorno sono tornata. Il Bepi ha chiuso il garage. Ha detto «io ho tenuto il fuoco acceso». Gli ho offerto un caffè. L'ha pagato. È stata la prima e unica volta.",
      ],
      [
        "Sai perché c'è quel quadro col gallo sopra la cassa? Me l'ha regalato tuo padre. Era il '96. Diceva che era un quadro di valore.",
        "Dopo una settimana arriva un signore dalla città e mi dice che quel quadro era suo. Rubato. Io chiamo il Gigante. Il Gigante mi dice: «allora vale davvero».",
        "Il signore se l'è ripreso, poi ha visto il bar, ha bevuto tre grappe e me l'ha lasciato. «Sta meglio qui», ha detto. Tuo padre si è fatto pagare il disturbo. Da lui. Non chiedermi come.",
      ],
    ],
    reazioni: {
      ride: ["Ridi, ridi. Ma la tartina me la paghi lo stesso.", "Quando ridi così sembra di sentire il Tarcisio. Preoccupante.", "Dai che stasera ti metto una tartina da parte. Una. Non trenta."],
      gentile: ["Grazie. Sei l'unico che ascolta la barista invece del contrario.", "Siediti, ti racconto il resto. Dopo che servo il Bepi.", "Bravo. Ti scalo un caffè dal conto. Il conto resta lungo uguale."],
      taglia: ["Sì sì ciao, dice. Il conto però resta.", "Vai, vai. Il buffet di stasera lo nascondo meglio.", "Ciao bello. La sedia rotta ce l'ho ancora, ricordatelo."],
    },
  },

  // ------------------------------------------------------------------
  //  IL CONSULENTE: affari impossibili, consigli a pagamento, networking
  // ------------------------------------------------------------------
  consulente: {
    saluti: [
      { t: "Garonio, la mattina è il momento delle grandi idee. Io ne ho già avute tre. Due erano sogni.", ore: [9, 11] },
      { t: "Garonio, la sera è il momento delle grandi decisioni. Io ho deciso di prendere un altro bianchino.", ore: [19, 23] },
      { t: "Con la pioggia la gente sta in casa e compra online. Il futuro è l'online, Garonio. Io non so cosa sia, ma è il futuro.", meteo: 'pioggia' },
      { t: "Ehi, {soprannome}! Ti chiamo così perché il personal branding è tutto.", volte: 1 },
      { t: "Due volte oggi? Allora sei interessato. Ti preparo una proposta. Sul tovagliolo.", volte: '>1' },
      { t: "Dove sei stato? Ti ho cercato per un affare. L'affare è scaduto. Ne ho un altro, ma più rischioso.", assente: '>=4' },
      { t: "Ho visto che hai soldi. Non chiedermi come. Ho fiuto. E ti ho visto pagare in contanti al Bubetto.", soldi: '>500' },
      { t: "Sei in bolletta? Perfetto. È il momento migliore per investire. Non hai niente da perdere. Letteralmente.", soldi: '<10' },
      { t: "Hai fatto il lavoro di tuo padre? Ottimo. Dipendente modello. Adesso diventa imprenditore. Ti spiego io come. Per venti euro.", missione: 'fatta' },
    ],
    chiacchiere: [
      "Il bambù, Garonio. L'oro verde. L'ho letto su un sito. Il sito aveva sette banner e un orologio che faceva il conto alla rovescia. Era serio.",
      "Le lumache! Allevamento di lumache. Soldi facili, zero fatica. Tu le metti lì, loro stanno ferme. Come te. È il business perfetto per il tuo carattere.",
      "Ho un cugino che vende tori. Belli, grossi, di Frostburg. Il problema è andarli a prendere. Il furgone ce l'hai? No? Allora io ho un cugino che ha un furgone.",
      "La crypto, Garonio. Io ho comprato una moneta che si chiama «Polentacoin». È salita del trecento per cento. Poi è scesa del novantanove. Sono in pari. Più o meno.",
      "Il segreto del successo è svegliarsi presto. Lo dicono tutti i miliardari. Io non mi sveglio presto. Ecco perché non sono miliardario. Ma ho le idee.",
      "Tu hai il cash nell'armadio, io ho le idee nella testa. Uniamoci. Tu metti l'armadio, io metto la testa.",
      "Il contoterzista! Ecco cosa devi fare. Vai coi mezzi a lavorare i campi degli altri. Ah, l'hai già fatto? E ti hanno cacciato per gli incidenti? Allora no.",
      "La gallina ovaiola free range. All'aperto. Felice. Le galline felici fanno uova che costano il doppio. Le tue galline sono felici? No? Ecco il problema.",
      "Al bar dicono che sei nullatenente per la Finanza e nullafacente per gli amici. È un posizionamento di mercato. Molto chiaro.",
      "Io lavoro sul networking. Ieri ho parlato con il Sindaco, con la Rosy e con un cane. Il cane è quello che mi ha ascoltato di più.",
      "Il mio ufficio è questo tavolino. L'affitto è un caffè all'ora. La segretaria è la Loredana. Non lo sa, ma è la mia segretaria.",
      "Ti dico un segreto. Il Gigante è il miglior imprenditore della Bassa. Non perché lavora: perché vende le cose degli altri. È un genio della logistica.",
      "Ho un'idea per una app. Si chiama «Trova Garonio». Ti dice dove dormi in quel momento. In paese la scaricherebbero tutti.",
      "Il turismo rurale, Garonio! Bed and breakfast in cascina. La gente della città paga per svegliarsi alle sei col gallo. Tu pagheresti per non farlo. Il mercato è strano.",
      "Mi hanno offerto di fare il consulente per il Comune. Ho detto di sì. Poi mi hanno detto che è gratis. Ho detto che ci pensavo. Ci sto ancora pensando.",
      "Investire nel mattone, dicono. Io ho investito in un mattone. Uno. È sul mio comodino. Vale di più adesso? No. Ma è mio.",
      "Ho fatto un corso online per diventare coach motivazionale. L'ho mollato a metà. Non mi motivava.",
      "Il Bubetto ha un business model perfetto: compra a zero, vende a tanto. Il problema è come compra a zero. Ma non sono affari miei. Cioè, sì, vorrei che lo fossero.",
      { t: "Il lunedì è il giorno delle opportunità. Il martedì è il giorno in cui ci si accorge che non lo erano.", giorno: 'lunedi' },
      { t: "Il venerdì è il giorno del networking. Cioè del Welcome. Vieni? Paghi tu, io porto i biglietti da visita.", giorno: 'venerdi' },
      { t: "D'estate tutti vanno al mare a Seashell Bay. Io no. Io resto qui a pensare. Il mare costa, il pensiero no. Anche se il mio pensiero costa venti euro.", stagione: 'estate' },
      { t: "In inverno vendere stufe. È la mia idea dell'anno. L'ho avuta a giugno. A giugno nessuno compra stufe. Adesso le hanno già tutti.", stagione: 'inverno' },
      { t: "Sei stressato. Il capitale umano va protetto. Prenditi un giorno di ferie. Ah, non hai le ferie? Allora prenditi un caffè. Lo offri tu.", stress: '>70' },
      { t: "Mister Mountain ti ha sgridato? Opportunità di crescita. Ogni urlo è un feedback. Gratuito, per giunta.", ricordo: 'mountain' },
      { t: "Hai battuto una bestia? Questo è marketing! Ti faccio fare le magliette. «Io ho battuto la bestia e tutto quello che ho è questa maglietta».", ricordo: 'bestia', entro: 3 },
    ],
    storie: [
      [
        "Ti racconto il mio più grande affare. Era il 2014. Ho comprato duemila ombrelli in offerta. Erano gialli, con le papere.",
        "Ho aspettato la pioggia. È arrivata la siccità. Tre mesi senza una goccia. Gli ombrelli erano in cantina, le papere mi guardavano.",
        "Poi la Pro Loco ha fatto la sagra a tema «estate tropicale». Ho venduto gli ombrelli come parasole. Tutti e duemila. Ho guadagnato ottanta euro. Al netto della cantina, perdevo. Ma che soddisfazione.",
      ],
    ],
    reazioni: {
      ride: ["Ridi, ma il bambù cresce un metro al giorno. Il mio entusiasmo pure.", "La risata è il primo passo verso l'investimento. Il secondo è il bonifico.", "Ti piace? Allora è un'idea vincente. Me la segno."],
      gentile: ["Lo sapevo che eri un visionario. Ti mando il business plan. A voce.", "Ascoltare è la prima skill del manager. La seconda è pagare il caffè.", "Grazie, socio. Ti chiamo socio. Non ti costa niente. Per adesso."],
      taglia: ["Va bene. Ma quando sarò ricco non venire a chiedermi le lumache.", "Ciao. Il mercato premia chi ascolta. Tu sei in perdita.", "Nessun problema. Il no di oggi è il sì di domani. O il no di domani."],
    },
  },

  // ------------------------------------------------------------------
  //  ZENO IL MECCANICO: scorbutico, ti frega, fischietta quando i conti tornano
  // ------------------------------------------------------------------
  zeno: {
    saluti: [
      { t: "Sono le sette. Prima delle otto non si parla. Si guarda. Guarda.", ore: [7, 8] },
      { t: "Chiudo alle sette. Sono le sei e mezza. Se è una cosa lunga, torna domani. Se è una cosa corta, torna domani lo stesso.", ore: [18, 19] },
      { t: "Con la pioggia si arrugginisce tutto. Anche il mio umore. Cosa vuoi.", meteo: 'pioggia' },
      { t: "Con questo caldo il motore della Punto bolle. Anche il mio. Sbrigati.", meteo: 'caldo' },
      { t: "Ah, il Truciolone. Cos'hai rotto, stavolta? Non dirmelo: la Punto. È sempre la Punto.", volte: 1 },
      { t: "Ancora tu? Se torni tre volte al giorno ti faccio pagare il parcheggio.", volte: '>1' },
      { t: "Ho visto il trattore arrivare col carro attrezzi. Era bello. Sembrava un funerale. Io sono il becchino. Il becchino si paga.", ricordo: 'carroAttrezzi', entro: 1 },
      { t: "Hai i soldi? Bene. Allora la riparazione costa di più. Così funziona l'economia.", soldi: '>500' },
    ],
    chiacchiere: [
      "La tua Punto bianca ha più rate non pagate che bulloni. E di bulloni ne ha pochi: alcuni li ha persi in curva.",
      "La Vespa è ferma da tre mesi. Dici che è colpa mia. Io dico che è colpa tua. La Vespa dice niente, perché non parte.",
      "Hai sfondato la cabina della corrente con la Punto, l'anno scorso. A duecento all'ora, dicono. Io dico ottanta. La Punto più di ottanta non fa. Neanche in discesa.",
      "Il Gigante mi ha portato il trattore da riparare. Poi l'ha venduto al Potato prima che glielo ridessi. Il Potato è venuto a ritirarlo. Io ho fatto pagare tutti e due. Pareggio.",
      "Ivan ha montato una gomma al contrario. Sul trattore del Sindaco. Il Sindaco ha detto che va meglio. Non ho capito più niente.",
      "Il preventivo lo faccio a occhio. Il mio occhio è molto costoso.",
      "Mi chiedi lo sconto? Lo sconto è che ti dico la verità: il motore è da buttare. Questa informazione normalmente costa trenta euro.",
      "Quando fischietto i conti tornano. Quando non fischietto qualcuno mi deve dei soldi. Adesso sto zitto. Indovina chi.",
      "Ho una cassetta degli attrezzi del '68. Era di mio padre. Le chiavi non le presto. Neanche a mio padre, che è morto. Per principio.",
      "Il Bubetto mi porta i pezzi di ricambio. Non chiedo da dove. Una volta il pezzo era ancora caldo.",
      "Il Conte ha una Rolls del '52 nel garage. Non parte da trent'anni. Mi chiama ogni mese per «una controllatina». Gli faccio pagare la controllatina. Lui paga in vino. Il vino è buono.",
      "La Vigilessa ha la Punto come la tua. Uguale. Gliela riparo gratis. Così non mi fa le multe. Tu invece paghi. Fai le tue valutazioni.",
      "Se senti un rumore strano dal motore, ci sono tre possibilità: è il motore, è la marmitta, o è il gatto. In paese è spesso il gatto.",
      "Il mio sogno è chiudere l'officina e aprire un bar. Così la gente viene a lamentarsi lo stesso, ma almeno paga subito.",
      "Le gambe da merlo, le braccia da gorilla e la Punto da rottamare. Pota, sei un pacchetto completo.",
      "Una volta mi hai pagato col cash dell'armadio. Le banconote odoravano di naftalina. Le ho tenute in tasca una settimana. Ancora adesso la gente mi chiede se ho la nonna in casa.",
      { t: "Il lunedì porto tutto in officina dal fine settimana. Il fine settimana la gente rompe le cose. Il lunedì io le riparo. Il martedì la gente le rompe di nuovo.", giorno: 'lunedi' },
      { t: "Il sabato chiudo prima. Vado a pescare. Non pesco niente. Ma nessuno mi porta una Punto da riparare in mezzo al fiume.", giorno: 'sabato' },
      { t: "D'inverno le batterie muoiono. Ne muoiono dieci al giorno. Io sono il loro prete. Prete a pagamento.", stagione: 'inverno' },
      { t: "D'estate i radiatori scoppiano. La gente arriva fumando come teiere. E io sorrido. Poco. Ma sorrido.", stagione: 'estate' },
      { t: "Mister Mountain ti ha fatto la predica? Bene. Uno che urla in paese mi fa compagnia. Di solito sono io.", ricordo: 'mountain' },
      { t: "Ti vedo nervoso. Non toccare niente. Quando sei nervoso le cose si rompono da sole. E poi le riparo io. A pagamento.", stress: '>70' },
    ],
    storie: [
      [
        "Ti racconto il giorno più brutto della mia carriera. Era il 2003. Entra il Gigante col trattore e mi dice: «fa un rumore». Io ascolto. Niente rumore.",
        "Smonto il motore. Tutto. Pezzo per pezzo. Due giorni. Niente. Rimonto tutto. Accendo. Il rumore c'è. Un rumore piccolo, tipo «cip».",
        "Era un pulcino. Nella cabina. Sotto il sedile. Il Gigante l'ha chiamato Zeno. Io gli ho fatto pagare due giorni di lavoro. Il pulcino è diventato un gallo enorme. Ogni mattina canta sotto la mia finestra. Credo lo faccia apposta.",
      ],
    ],
    reazioni: {
      ride: ["Non ridere. Ogni risata costa un euro di manodopera.", "Ridi, ridi. Il conto non ride.", "Ah, adesso ridi. Vediamo quando ti arriva la fattura."],
      gentile: ["Mh. Sei meno peggio di tuo padre. Di poco.", "Va bene. Ti tolgo dieci euro. Poi li rimetto sul prossimo.", "Grazie. Non dirlo in giro che parlo, sennò mi vengono tutti a trovare."],
      taglia: ["Ciao. Chiudi la porta. Il freddo è gratis ma non mi piace.", "Vai, vai. Tanto torni. Tutti tornano da Zeno.", "Meglio. Ho da fare. Cioè no. Ma meglio."],
    },
  },

  // ------------------------------------------------------------------
  //  IVAN, IL GARZONE: cuffie, trap, corsi online, testa altrove
  // ------------------------------------------------------------------
  ivan: {
    saluti: [
      { t: "Bro. Sono le otto. Sono sveglio da cinque minuti. Parla piano.", ore: [8, 9] },
      { t: "Bro, manca poco alle sei. Alle sei stacco. Alle sei e uno sono già in palestra. Per guardare.", ore: [17, 18] },
      { t: "Piove. Zeno dice di pulire l'officina. Io dico che la pioggia pulisce fuori, quindi siamo a metà.", meteo: 'pioggia' },
      { t: "Ehi, Boborriello! Bro, la tua canzone è in playlist. Tra la trap e i Pooh. Cioè, tra la trap e la trap.", volte: 1 },
      { t: "Ancora qui, bro? Vuoi un lavoro? Ti cedo il mio. Sono stanco.", volte: '>1' },
      { t: "Bro, dove eri finito? Pensavo ti avessero rapito gli alieni. O la Vigilessa. Uguale.", assente: '>=5' },
    ],
    chiacchiere: [
      "Bro, ho fatto un beat con i rumori dell'officina. Chiave inglese, compressore, Zeno che bestemmia. Si chiama «Officina Trap». Ha due ascolti. Uno sono io.",
      "Ho visto un video su come diventare ricchi coi trattori usati. Compri un trattore, lo vendi. Non ho capito la parte in mezzo.",
      "Zeno mi ha detto di stringere il bullone. L'ho stretto. Si è rotto. Zeno mi ha detto «ma non così». Nessuno ti dice mai come.",
      "Bro, tu sei famoso. Ti chiamano Boborriello, re della notte. La Vespa che brucia l'asfalto. Cioè, la Vespa ferma. Ma il concetto c'è.",
      "Ho Tinder. Ho tre match. Una è la cugina del Kevin. Una è la Vigilessa. La terza è un'account del Consorzio. Non so cosa scrivere.",
      "Il corso online di meccanica è alla lezione tre. Si chiama «Il motore: cos'è». Mi sono addormentato al minuto quattro.",
      "Bro, la cripto. Ho messo dieci euro. Adesso sono dodici. Il Consulente dice che sono un investitore. Zeno dice che sono un cretino. Media: sono un cretino investitore.",
      "Zeno quando si arrabbia diventa viola. Ho fatto una scala dei colori. Rosso: ti ha visto. Viola: hai toccato le sue chiavi. Nero: non lo so, nessuno ci è mai arrivato.",
      "Il cofano della tua Punto l'ho aperto. Dentro c'era una piadina. Del mese scorso. Non l'ho mangiata. Quasi.",
      "Bro, mio padre dice che devo prendere il posto di Zeno. Io dico che preferisco fare il DJ. Lui dice che il DJ non ripara le Punto. Ha ragione. Ma neanche io.",
      "Con le cuffie non sento Zeno. Senza cuffie lo sento. Quindi tengo le cuffie. È una cosa di salute mentale, bro.",
      "Il Bubetto mi ha venduto delle cuffie «originali». C'è scritto «Bests». Si sente bene lo stesso. In un orecchio.",
      "Bro, la palestra. Ci sono andato tre giorni. Poi due mesi no. Poi tre giorni. Sono costante nell'incostanza. Come te, si dice in paese.",
      "Ho fatto la foto alla tua Punto e l'ho messa su Instagram. Didascalia: «vintage». Quattro like. Uno era la tua mamma.",
      "Il compressore fa «pssss». Il ponte fa «iiiiih». Zeno fa «IVAN!». È la colonna sonora della mia vita.",
      "Bro, ho cambiato l'olio alla Vespa del Sergente. Ho messo l'olio del friggitore del Kemal. Va più veloce. E profuma di kebab.",
      "Mia nonna dice che con le cuffie divento sordo. Le ho detto «cosa?». Ha riso. Poi ha capito che non scherzavo.",
      "Bro, ho una teoria: le Punto bianche si rompono di più. Perché si vedono di più. Le rotture vanno dove c'è luce.",
      "Il Bubetto mi ha offerto un lavoro: guidare la Morte Nera il sabato. Ho chiesto la paga. Mi ha detto «l'esperienza». Ci sto pensando, bro.",
      "Ogni tanto Zeno mi guarda e dice «alla tua età io...». Non finisce mai la frase. Secondo me non se lo ricorda.",
      "Bro, ho trovato una chiave inglese del '68 nel cassetto di Zeno. L'ho usata. Mi ha guardato come se avessi toccato sua madre.",
      { t: "Il venerdì sera vado al Welcome. Non entro, bro. Guardo da fuori. È gratis guardare. Il buttafuori dice di no, ma è gratis.", giorno: 'venerdi' },
      { t: "Il lunedì è il giorno peggiore, bro. Zeno ha visto la partita e ha perso. E se la prende con le viti.", giorno: 'lunedi' },
      { t: "D'estate in officina fa quaranta gradi. Mi metto il ghiaccio nelle cuffie. Funziona. Male. Ma funziona.", stagione: 'estate' },
      { t: "D'inverno le mani si congelano sui bulloni. Zeno dice che ai suoi tempi lavoravano senza guanti. Ai suoi tempi c'erano i dinosauri, bro.", stagione: 'inverno' },
      { t: "Bro, sei stressato? Ascolta questa traccia. È tre minuti di basso. Dopo ti senti meglio. O sordo.", stress: '>70' },
      { t: "Ho sentito Mister Mountain. Ho alzato la musica. Ha urlato più forte. Bro, quel tipo ha un subwoofer nel petto.", ricordo: 'mountain' },
    ],
    storie: [
      [
        "Bro, ti racconto della volta che ho guidato il carro attrezzi di Zeno. Avevo diciassette anni. Senza patente. Zeno dormiva.",
        "Dovevo spostarlo di dieci metri. L'ho spostato di dieci metri. Poi di altri dieci. Poi ero sulla provinciale. Bro, era bellissimo. Avevo la musica a palla.",
        "Mi ha fermato la Vigilessa. Ha guardato me, il carro attrezzi, la musica. Mi ha detto: «abbassa la musica». Solo quello. Poi è arrivato Zeno in bicicletta. La multa l'ha pagata lui. Lo stipendio dei sei mesi dopo l'ho pagato io.",
      ],
    ],
    reazioni: {
      ride: ["Bro, ridi? Allora è un banger.", "Ahah, bro. Mettimi un like, almeno.", "Bro, la tua risata la campiono. Per la prossima traccia."],
      gentile: ["Bro, sei l'unico che mi ascolta. Anche con le cuffie in testa.", "Grazie bro. Ti dedico la prossima traccia.", "Vero, bro. Il resto te lo dico dopo, Zeno mi guarda."],
      taglia: ["Ok bro. Cuffie su.", "Tranquillo, bro. Neanche Zeno mi ascolta.", "Bro... va be'. Skip."],
    },
  },

  // ------------------------------------------------------------------
  //  IL BUBETTO: roba «trovata», affari, centesimi contati, la Morte Nera
  // ------------------------------------------------------------------
  bubetto: {
    saluti: [
      { t: "Garonio! Sono le sette e ho già fatto tre affari. Due a me, uno a te. Ti va?", ore: [7, 9] },
      { t: "Pigna! Stasera la Morte Nera è pronta. Il pieno l'ho fatto. Metà. Il resto lo metti tu.", ore: [18, 20] },
      { t: "Piove! Il momento giusto per vendere ombrelli. Ne ho trenta. Tutti diversi. Tutti di qualcun altro.", meteo: 'pioggia' },
      { t: "Con la neve vendo le catene. Le catene sono del Comune. Ma il Comune ne ha tante.", meteo: 'neve' },
      { t: "Ciao, {soprannome}! Per te prezzo speciale. Speciale per me.", volte: 1 },
      { t: "Di nuovo tu? Allora hai bisogno di qualcosa. Lo sento. Il Bubetto sente il bisogno come un cane il salame.", volte: '>1' },
      { t: "Dov'eri finito? Ho tenuto da parte una cosa per te. L'ho venduta ieri. Ne ho un'altra uguale. Più cara.", assente: '>=4' },
      { t: "Hai i soldi, eh? Si vede. Cammini storto. Sono le tasche pesanti.", soldi: '>500' },
    ],
    chiacchiere: [
      "Bubè, dov'è l'indirizzo stasera? Me lo chiedi sempre tu. Stasera te lo dico io: Welcome. Come sempre. Ma lo dico come se fosse nuovo.",
      "Conto i centesimi anche sul rosé, sì. Il centesimo è la base dell'impero. Il rosé è la base della serata. Le due cose stanno insieme.",
      "Ho comprato una vacca. Cioè, una vacca vera e una finta, di plastica, per la sagra. Ho venduto quella finta al doppio. Quella vera mi guarda male.",
      "Ho un trattore, un'Audi e un bus. Il bus non ha le ruote. Ma ha le luci. E le luci, di sera, sono tutto.",
      "Tuo padre mi ha venduto una partita di patate. Erano patate del Potato. Io le ho rivendute al Potato. Lui era contento. Il Gigante era contento. Io pure. Il mondo funziona.",
      "Cacciatore di fagiani. Ecco cosa sono la domenica. Non ne ho mai preso uno. Però ho trovato tre portafogli nel bosco. La caccia è caccia.",
      "La Morte Nera? Non è una macchina. È un'esperienza. Tettuccio rotto, cielo stellato, sedili che sanno di cose. Ti porto fino al Welcome come un re.",
      "Il Rodella vende mangimi a prezzo pieno. Io vendo lo stesso mangime a metà prezzo. Come? Il camion del Rodella si ferma sempre davanti al mio magazzino. Coincidenze.",
      "Ho dei manuali per diventare ricco. Li vendo a dieci euro. Il segreto è scritto nella prima pagina: «vendi manuali a dieci euro».",
      "Cerchi le tue piante di cachi? Io non le ho viste. Ho dei cachi in magazzino. Ma sono cachi normali. Di una pianta normale. Che non era tua. Credo.",
      "Questo martello era di un muratore che ha lavorato tre minuti e poi è andato a fare la siesta. Te lo vendo come «nuovo»: l'hanno usato poco.",
      "Ho una regola: mai fare credito. Tranne a te. A te faccio credito con gli interessi. Gli interessi sono la mia forma di affetto.",
      "Le code di ratto, ti dicevo. Le compro, sì. Le rivendo a uno che fa pozioni. Non chiedermi chi. È di Newbarley, e basta questo.",
      "Una volta ho venduto il campanile. A un turista. Gli ho detto «paghi adesso, lo ritiri domani». Domani era partito. Il campanile è ancora lì. Don Peppino non lo sa.",
      "Pigna, la vita è una trattativa. Tu vuoi tanto, io voglio tanto, alla fine ci mettiamo d'accordo su quanto voglio io.",
      "Mi hanno chiamato dalla città: «Lei vende armi?». Ho risposto: «Vendo attrezzi agricoli molto convincenti». Il forcone è un attrezzo agricolo.",
      { t: "La domenica mattina vado a caccia. La domenica pomeriggio vendo quello che ho trovato. La domenica sera vado al Welcome. La domenica è il mio giorno.", giorno: 'domenica' },
      { t: "Il venerdì sera la Morte Nera parte alle nove. Chi c'è c'è. Chi non c'è, paga lo stesso la benzina.", giorno: 'venerdi' },
      { t: "D'estate vendo ventilatori. D'inverno stufe. In mezzo vendo ventilatori che diventano stufe se li accendi al contrario. Non ci provare.", stagione: ['estate', 'inverno'] },
      { t: "In autunno la stagione della caccia. Fagiani, lepri, portafogli. Te l'ho detto, nel bosco si trova di tutto.", stagione: 'autunno' },
      { t: "La multa della Vigilessa! Ce l'ho anch'io. Ce l'hanno tutti. Io la incornicio. È la mia collezione.", ricordo: 'multa' },
      { t: "Ieri sera al Welcome, eh? Io ti ho visto. Tu non mi hai visto. È così che si fa, Pigna.", ricordo: 'night', entro: 1 },
      { t: "Hai battuto la bestia! Venderei il suo pelo. Hai il pelo? No? Allora vendo la storia. Cinque euro a racconto.", ricordo: 'bestia', entro: 3 },
    ],
    storie: [
      [
        "Pigna, ti ricordi la notte che la Morte Nera si è fermata in mezzo alla rotonda? Tutte le rotonde sono uguali, non sapevamo nemmeno quale fosse.",
        "Tu sei sceso a spingere. Io ho tenuto il volante. Per mezz'ora abbiamo fatto il giro della rotonda. Venti volte. Alla ventesima ho capito che spingevi in tondo.",
        "Alla fine si è fermato un camion. Il camionista ci ha trainati fino al Welcome. È entrato con noi. Gli ho venduto la Morte Nera per la serata. Ce l'ha ridata alle tre, piena di brillantini. Il miglior affare della mia vita.",
      ],
    ],
    reazioni: {
      ride: ["Ridi? Allora sei di buon umore. Il momento giusto per comprare.", "Ahah! Pigna, sei sempre il migliore. Paghi tu?", "Questa la racconto in macchina stasera. Diritti d'autore: miei."],
      gentile: ["Tu sì che capisci gli affari. Ti faccio lo sconto. Sullo sconto.", "Torna domani, ho roba nuova. Cioè vecchia, ma spostata.", "Bravo Pigna. Tu ascolti, io parlo: siamo una squadra."],
      taglia: ["Va bene, vai. Ma la Morte Nera senza di te non parte. Moralmente.", "Ciao. Prezzi in aumento da domani.", "Pigna, Pigna. Tornerai. Tornano tutti, quando serve un forcone."],
    },
  },
};
