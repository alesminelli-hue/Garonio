// La «mossa da maestro» (😎, da 70 punti red pill): una frase scritta apposta per ogni domanda di
// ogni ragazza, con la sua risposta. Prima era una frase sola per tutte («Dimmi una cosa che non hai
// mai detto a nessuno»), anche quando lei chiedeva del valzer.
// Stesso ordine delle domande in src/data/ragazze.js: approccio[i] e appuntamento[i] = [frase di Garonio, risposta di lei].
// Se una domanda non ha la sua coppia, il gioco usa la frase fissa TESTI_RAGAZZE.maestro e la risposta r.maestro.

export const MAESTRO = {
  // Blu Belga: sportiva, ama i sicuri e i sinceri
  debora: {
    approccio: [
      ["«Non li conto. Conto le volte che ti giri per vedere se ti seguo.»", "«...Tre. Mi sono girata tre volte. Maledizione, ti odio.»"],
      ["«Aspettavo che passassi di qui. Le otto sono l'unica ora in cui il paese è sveglio quanto te.»", "«Mi hai studiata. Inquietante. Però funziona.»"],
      ["«No. Ma da quando corri qui davanti ho cominciato a pensarci. È già un riscaldamento.»", "«Il primo passo è pensarci. Il secondo è smettere di parlare e venire domani.»"],
      ["«Niente cuffie. Così sento quando qualcuno mi raggiunge. Tu, per esempio.»", "«Io le cuffie le tengo. Così non sento quelli che non mi raggiungono. Tu ci sei riuscito.»"],
      ["«Pane e salame. Domani però faccio colazione con chi mi dice cosa mangiare.»", "«Avena, frutta e niente scuse. Alle sette. Vedi di esserci.»"],
      ["«Che chi è severo con gli altri lo è il doppio con sé. E che nessuno se ne accorge.»", "«...Te ne sei accorto tu. Non dirlo al Sergente.»"],
      ["«Le scarpe dicono dove una persona vuole andare. Le tue dicono lontano da qui.»", "«E le tue dicono che resti. Non so ancora se mi piace. Forse sì.»"],
    ],
    appuntamento: [
      ["«Quello che fa le cose che mio padre non ha avuto il coraggio di fare. Con meno urla.»", "«Ok. Questa è la prima frase da adulto che ti sento dire. Mi piace l'adulto.»"],
      ["«La tua metà è tua. Stasera non conti le calorie: conti le risate.»", "«Una. Due. ...Va bene, stasera conto le risate. E sono già tre.»"],
      ["«Restare. Lui arrivava sempre al traguardo. Io mi fermo prima, se ci sei tu.»", "«...Questa me la ricorderò a ogni chilometro. Grazie, campione.»"],
      ["«Alle sei ci sono. Non per correre: per vederti partire. Poi ti raggiungo con calma.»", "«Con calma va bene. Basta che arrivi. Ti aspetto al primo palo.»"],
      ["«Gli diciamo che stasera la dieta è in ferie. E che il resto del conto lo pago io.»", "«La dieta in ferie. Lo scrivo sulla lavagna della palestra, firmato Garonio.»"],
      ["«Di diventare uno che non si alza più dal divano. Per questo stasera sono uscito.»", "«Allora siamo in due a combattere lo stesso divano. Alleati?»"],
    ],
  },

  // Federica: agronoma, ama l'ironia e la sincerità
  federica: {
    approccio: [
      ["«Quanto è acida la terra. La mia è a 6,5, la tua conversazione a 7: neutra, ma fertile.»", "«...Hai fatto una battuta col pH. Devo sedermi.»"],
      ["«Raccolgo dati. Campione di uno, ma molto interessante.»", "«E le conclusioni? No, non dirmele. Le voglio con la bibliografia.»"],
      ["«Il manuale del trattore. Ma lo leggo come un romanzo: so già che finisce con un guasto.»", "«Un lettore tragico. Mi piaci più di quanto vorrei ammettere.»"],
      ["«Che sono l'unico essere vivente che lavora la terra di notte senza essere pagato. Le rispetto.»", "«Rispetto per le nutrie. Il mio relatore ti adorerebbe. Io quasi.»"],
      ["«Argilla. Difficile da lavorare, ma quando piove tiene l'acqua per tutti.»", "«...Hai appena descritto me meglio del mio psicologo.»"],
      ["«Quattro. La terza volta mi ero innamorato della professoressa di scienze.»", "«Sincero e ridicolo insieme. La combinazione che cerco da anni.»"],
      ["«Ti tengo il metro. E se il fosso è lungo, anche la conversazione.»", "«Duecento metri di fosso. Speriamo che tu abbia argomenti.»"],
    ],
    appuntamento: [
      ["«Che \"troppo ambiziosa\" è quello che dicono quelli che non hanno letto fino in fondo.»", "«Lo stampo e lo appendo in facoltà. Con la tua firma, contadino.»"],
      ["«Più di noi due. Loro non devono decidere cosa dire. Galleggiano e basta.»", "«Allora stasera facciamo le anatre. Galleggiamo. Senza ipotesi.»"],
      ["«Ti aspetto. E per tre settimane annaffio le tue piantine. Male, ma le annaffio.»", "«Male va benissimo. Vuol dire che ci hai provato. Torno prima, forse.»"],
      ["«Niente. Ma non sopporto quelli che ti fanno sentire in colpa per quanto sai.»", "«...Ok. Questa non me l'aspettavo. Ipotesi su di te rivista. Di nuovo.»"],
      ["«Troppo sveglia. È un difetto solo per chi dorme. Io mi sto svegliando adesso.»", "«Benvenuto tra i vivi, Garonio. Si sta scomodi, ma si vede meglio.»"],
      ["«Verrei a trovarti. E ogni volta ti porterei un barattolo di terra di qui. Per non dimenticare.»", "«Un barattolo di terra. Ph 6,5. Lo terrei sul davanzale. Che stupido, mi sto commuovendo.»"],
    ],
  },

  // Sabrina: estetista, ama i romantici e i sinceri
  sabrina: {
    approccio: [
      ["«Voglio offrirti la cosa più rara del bar: cinque minuti in cui nessuno ti guarda le unghie, solo gli occhi.»", "«...Ok. Ordina quello che vuoi. Pago io, stavolta.»"],
      ["«Sono belle. Ma mi piace di più come le muovi quando parli: sembra che dirigi un'orchestra.»", "«Un'orchestra. Me lo dicesse il mio ex, una volta. Una!»"],
      ["«Non scappo. Chi è passato da un temporale sa riconoscere il sole meglio degli altri.»", "«Garonio... dove l'hai letta? No, non dirmelo. Lasciamela credere tua.»"],
      ["«Cerco di diventare uno che merita una donna che si alza alle sette per far belle le altre.»", "«Alle sei e mezza, veramente. Ma va bene. Va benissimo.»"],
      ["«Il suo tempo. Senza telefono, senza fretta. I fiori li compra chiunque.»", "«Il tempo. Nessuno me l'ha mai regalato. Neanche io a me stessa.»"],
      ["«Ci credo da circa quattro minuti. Prima no.»", "«Quattro minuti. Ti ho contato anch'io. Erano cinque.»"],
      ["«No. Ma te la lascio fare se mi racconti di te mentre aspetta di asciugarsi.»", "«Venti minuti di posa. Venti minuti di me. Sei sicuro? Sono tanti.»"],
    ],
    appuntamento: [
      ["«Te. Il telefono l'ho lasciato nella Vespa. Speriamo non lo rubino. Anzi, speriamo di sì.»", "«L'hai lasciato apposta. Lo so. E mi piace che lo so.»"],
      ["«Quanti ne vorrai tu. Io intanto imparo a fare le trecce.»", "«Le trecce! Domani ti porto la testa di prova del negozio. Ah, ma che dico...»"],
      ["«Ascolti la gente come se fosse l'unica persona nel salone. Anche quando non lo è.»", "«...Non piango, eh. È la lacca. Mi è andata negli occhi la lacca.»"],
      ["«Non ancora. Ma tu insegni a far belle le persone: comincia dai miei piedi.»", "«Mazurka sabato alla Pro Loco. Scarpe pulite, Garonio. Pulite!»"],
      ["«Sei esigente come chi sa quanto vale. Lui non lo sapeva, quanto valevi.»", "«...Questa me la scrivo dietro lo specchio. Dove la vedo solo io.»"],
      ["«Una lenta. Così ho più tempo prima che finisca.»", "«Lenta. Va bene. E quando finisce la rimettiamo, d'accordo?»"],
    ],
  },

  // Ilenia: camionista del latte, ama l'ironia e i sicuri
  ilenia: {
    approccio: [
      ["«Guardo. Chi guarda bene, quando gioca, non sbaglia la prima.»", "«Allora prendi la stecca, professore. Vediamo se è vero.»"],
      ["«Parte sempre. Basta parlarci prima. Come con te, immagino.»", "«Ahah. Con me bisogna parlarci a lungo. E non dire \"immagino\".»"],
      ["«Io mi alzo quando passa il tuo camion. Il paese trema, e io capisco che è ora.»", "«Ah, sono la tua sveglia. Domani suono il clacson davanti a casa tua. Due volte.»"],
      ["«La faccia di mio padre quando la Vespa non parte. Ma oggi più di tutto: tu che provi a non ridere.»", "«Non sto ridendo. ...Sto ridendo. Accidenti a te.»"],
      ["«Il tuo camion. Col tuo permesso. E con te che mi dici dove sbaglio.»", "«Dove sbagli? Ovunque. Ma la cabina ha due posti. Ci pensiamo.»"],
      ["«Sì. E che le tue sono da camionista. Le mani che lavorano si riconoscono.»", "«...Ok. Dammi la mano. Per vedere. Solo per vedere.»"],
      ["«Ci sto. Ma se la imbuchi, il caffè lo prendiamo seduti. Al tavolo. Insieme.»", "«Un caffè seduti. Ti ho fregato, sai? Volevo quello.»"],
    ],
    appuntamento: [
      ["«Quella lì, a forma di camion. L'ho appena inventata per te.»", "«La Costellazione del Camion. Me la tatuo. Scherzo. Forse.»"],
      ["«Sei l'unica persona del paese che sa già dove vuole andare. Rosso è giusto: si vede da lontano.»", "«...Grazie. Davvero. Te lo faccio guidare per primo. Dopo di me.»"],
      ["«Niente. Ti ho portato la Vespa che parte. Per stasera è un regalo grosso.»", "«È partita al primo colpo. Ho visto. Mi hai portato un miracolo.»"],
      ["«Vengo. Tu guidi, io sto zitto e guardo come lo fai.»", "«Zitto per tre ore? Non ce la farai mai. Ma voglio vederti provarci.»"],
      ["«Ti aspetto al bivio, col caffè caldo. Tre giorni passano. Il caffè anche, ma lo rifaccio.»", "«Col caffè al bivio. Mi sa che torno prima, così il caffè non lo butti.»"],
      ["«Che il camion lo guida lei, e il marito, se mai ci sarà, fa il navigatore.»", "«Il navigatore. Accetto la candidatura. Prova di un anno.»"],
    ],
  },

  // Ludovica, la Contessina: ama gli spacconi e i romantici
  ludovica: {
    approccio: [
      ["«Oggi un trattore e tanta pazienza. Domani le terre che i suoi avi hanno venduto. Le ricompro e gliele regalo.»", "«...Garonio. Lo zio vorrà conoscerla. E io non so se fermarlo.»"],
      ["«Lo so fare. Ma lo tengo per le mani che lo meritano. Ecco: le sue.»", "(arrossisce sotto il cappello) «Non si fa così. Cioè sì, si fa proprio così.»"],
      ["«Mi piace soprattutto quella che non sta nei musei. Come quella che ho davanti.»", "«Sfacciato. Mi faccia un ritratto, allora. A parole. Più tardi.»"],
      ["«Il mio bisnonno arava il campo dove l'hanno sepolto. Senza di lui, il suo trisavolo sarebbe ancora lì sotto le rape.»", "«...È la cosa più storica e volgare che abbia mai sentito. La adoro.»"],
      ["«No. La trovo una che deve fingere di esserlo, perché il castello cade a pezzi e nessuno lo deve sapere.»", "«...Lei ha visto il soffitto della sala grande. Non lo dica a nessuno. Per favore.»"],
      ["«Il valzer no. Ma se mi insegna lei, alla fine sarà lei a pestare i piedi a me.»", "«Una sfida. Domani alle cinque, nel salone. Porti le scarpe buone.»"],
    ],
    appuntamento: [
      ["«È il miglior consommé della provincia. Perché lo servono a lei.»", "«...Ambrogio, ha sentito? Il dado da oggi lo chiamiamo consommé.»"],
      ["«Oggi no. Ma ho le spalle larghe e un'idea. Lo zio aspetti dieci anni, e poi mi chieda di nuovo.»", "«Dieci anni. Lo zio non ci arriva. Io sì. Le tengo il posto.»"],
      ["«Che la sua bisnonna sorride a metà. Lei sorride tutto. È un miglioramento della casata.»", "«...Lo dirò al prossimo ballo. Lo diranno tutti, poi. Ma l'ha detto prima lei.»"],
      ["«Le rimetto il tetto del castello. Una tegola alla volta. E ogni tegola ha il suo nome sopra.»", "«Il tetto. Lo zio piangerebbe. Io sto già piangendo. Un po'.»"],
      ["«Lo so. Gli ho fatto un cenno: ha annuito. Ho il permesso di restare fino al dolce.»", "«Lo zio ha annuito? A lei? Questo non era mai successo. Mai.»"],
    ],
  },

  // Noemi, l'infermiera: ama i bisognosi e i sinceri
  noemi: {
    approccio: [
      ["«Stanco. Ma adesso che me l'hai chiesto, un po' meno. Tu, invece? Nessuno lo chiede mai a te.»", "«...No. Nessuno. Grazie, Garonio. Davvero.»"],
      ["«Una volta, e sono svenuto prima dell'ago. Se me le fai tu, ti prometto che svengo dopo.»", "«Dopo va bene. Ti tengo la mano. È nel protocollo. Quasi.»"],
      ["«Tutte. E mentre le porto, mi dici chi ti ha fatto ridere oggi. Se nessuno, comincio io.»", "«Nessuno. Ok, comincia tu. Ma piano, che sono cariche.»"],
      ["«Dormo. Ma da oggi vorrei avere un motivo per svegliarmi presto.»", "«Il turno comincia alle sei. Se passi, il caffè della macchinetta lo offro io.»"],
      ["«Una volta. Poi ho capito che le botte non curano niente. Sto cercando la terapia giusta.»", "«La terapia giusta. Ci penso io. Primo farmaco: meno birra.»"],
      ["«Ha ragione la Pina. Ma la pigrizia cronica si cura con una buona ragione per alzarsi. Mi serve un medico.»", "«Medico no. Infermiera sì. Prescrizione: una passeggiata, con me.»"],
    ],
    appuntamento: [
      ["«No, me la sono dimenticata. Mi sa che stasera dovrai curarmi tu. Di nuovo.»", "«Tieni la mia sciarpa. E stai zitto, che con l'umido ti si chiude la gola.»"],
      ["«Mi ammalo spesso. Soprattutto la sera, quando so che sei di turno.»", "«Bugiardo. Bellissimo bugiardo. Ti segno in cartella: \"sindrome da infermiera\".»"],
      ["«Il tuo stesso. Così se è sbagliato sbagliamo in due, e il giudizio lo dividiamo.»", "«Pistacchio tutti e due. Ok, nessuno giudica nessuno. Stasera.»"],
      ["«Allora stasera curo io. Non so come si fa, ma ascoltare lo so fare.»", "(appoggia la testa sulla tua spalla) «...È già una cura. Non muoverti.»"],
      ["«Ti accompagno, e torno a prenderti alla fine. Così la giornata ha un inizio e una fine belli.»", "«Alle sei meno un quarto. Se fai tardi, ti misuro la pressione per punizione.»"],
    ],
  },

  // Skeletor «la Tigre», pugile: ama i cafoni e i sinceri
  tamara: {
    approccio: [
      ["«Che sono le uniche che non ti mentono. Se c'è un problema, te lo dicono in faccia. Con la faccia.»", "«Ahah! Giusto. Te lo dico in faccia: mi piaci. Poco. Per ora.»"],
      ["«Offro io. Se poi bevi più di me, il prossimo giro lo paghi tu, e il terzo lo facciamo in palestra.»", "«Il terzo in palestra. Va bene, ma il sacco lo tengo io.»"],
      ["«Uno. Con mio padre, a dodici anni. Ho perso, ma da allora so incassare.»", "«Incassare è la metà del lavoro. L'altra metà te la insegno io.»"],
      ["«Che mi dica le cose una volta sola e con le maniche tirate su.»", "«Le maniche le ho già tirate su. Allora te lo dico una volta sola: siediti.»"],
      ["«Dieci no. Nove e mezzo. Ma l'ultima mezza la faccio per te.»", "«Nove e mezzo. Onesto. Le altre mezze le facciamo domani, insieme.»"],
      ["«Che hai un carattere. Gli altri in paese hanno solo un'opinione.»", "«...Questa la stampo sulla maglietta. Davanti. In grande.»"],
    ],
    appuntamento: [
      ["«Doppia. E piccante. Stasera non ci dobbiamo baciare con nessun altro.»", "«Ahahah! Kemal, doppia cipolla per due! ...Ehi, che cosa hai detto?»"],
      ["«Gli avrei rotto il naso anch'io. Poi l'avrei portato dal dottor Mutua, e poi al bar. In quest'ordine.»", "«Naso, dottore, bar. Hai capito come funziona il paese. Brindisi.»"],
      ["«Perché sei l'unica che mi ha sfidato prima di salutarmi. Volevo vedere come finiva.»", "«E come finisce? ...Non dirmelo. Lo vediamo dopo.»"],
      ["«Vengo, e urlo il tuo nome così forte che l'avversaria si arrende per l'imbarazzo.»", "«Urla Tigre, non Tamara. Se urli Tamara ti picchio io.»"],
      ["«Il migliore della mia vita. Non per il kebab.»", "«...Ok. Pugno sulla spalla. Piano. Poi un altro, più piano ancora.»"],
    ],
  },

  // Balerion, l'organista: ama l'ironia e i romantici
  marta: {
    approccio: [
      ["«L'organo della chiesa alle sei di sera. Quando lo suoni tu, sbaglio strada apposta per passare davanti.»", "«Sbagli strada apposta. Allora domani suono più forte. Così non sbagli.»"],
      ["«Ci credo da quando le campane hanno suonato fuori orario e mi sono girato verso di te.»", "«...Ero io che tiravo la corda. Per sbaglio. Credo.»"],
      ["«Che sei l'unica persona normale in un paese strano. Per questo sembri strana.»", "«Logica perfetta. Lo dirò a Don Peppino. Lui capirà a metà.»"],
      ["«Salirei sul campanile con te e guarderei. Una fine del mondo così merita un posto in prima fila.»", "«Il campanile ha due gradini rotti. Ti tengo io. Fino alla fine. Del mondo.»"],
      ["«Solo quelli in cui il mostro alla fine viene capito. Come me con mio padre.»", "«...Era la cosa più dark e più tenera che abbia sentito qui. Ti presto un vinile.»"],
      ["«Sì. Sono l'unico rumore del paese che si sente fino al Parco e non chiede niente.»", "«Non chiedono niente. Come la musica buona. Come... ok, basta, mi fai arrossire.»"],
    ],
    appuntamento: [
      ["«Un paese che dorme. E una persona sveglia accanto a me. Basta e avanza.»", "«...Resto sveglia ancora un po', allora. Per non lasciarti solo.»"],
      ["«No. Allora suonavi per arrabbiarti col mondo. Adesso suoni per perdonarlo.»", "«Questa la scrivo sul manico del basso. Che è ancora in cantina. Lo tiro fuori.»"],
      ["«Ho più paura di scendere. Quassù ci sei tu.»", "«Sei terribile. Terribilmente bravo. Resta un altro po'.»"],
      ["«\"Il ragazzo che dormiva nel fosso\". Lato B: \"e poi si è svegliato\".»", "«...Lato B. Hai detto lato B. Questa è la cosa più punk mai sentita su un campanile.»"],
      ["«Te la passo, e me ne prendo metà. Così il freddo lo dividiamo come una canzone a due voci.»", "«Seconda voce. Accordata. Non muoverti, si sta scaldando l'aria.»"],
    ],
  },
};

// la coppia [frase, risposta] della domanda q della ragazza id (o null se non c'è)
export function maestroPer(id, R, q) {
  const r = R[id], m = MAESTRO[id];
  if (!r || !m) return null;
  for (const k of ['approccio', 'appuntamento']) {
    const i = (r[k] || []).indexOf(q);
    if (i >= 0 && m[k]?.[i]) return { t: m[k][i][0], r: m[k][i][1] };
  }
  return null;
}
