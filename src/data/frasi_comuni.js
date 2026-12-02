// =====================================================================
//  FRASI COMUNI A TUTTI I PERSONAGGI (src/png.js le aggiunge alle loro)
//  Sono tutte frasi con condizioni (vedi src/frasi.js): escono solo quando
//  hanno senso, e un personaggio può averne di sue con le stesse condizioni.
//  {nome} = il personaggio, {titolo} = il titolo di Garonio.
// =====================================================================

// saluti che ricordano le volte prima
export const SALUTI_COMUNI = [
  // di nuovo lo stesso giorno
  { t: "Ancora tu? Ci siamo visti poco fa. Ti manco già?", volte: '>1' },
  { t: "Di nuovo qui? Guarda che non ho cambiato idea da prima.", volte: '>1' },
  { t: "Garonio, due volte in un giorno. La gente comincerà a parlare.", volte: '>1' },
  { t: "Sei tornato. Hai dimenticato qualcosa o hai solo voglia di non lavorare?", volte: '>1' },
  { t: "Terza volta oggi. Ti faccio una tessera fedeltà?", volte: '>2' },
  // dopo tanto tempo
  { t: "Guarda chi si rivede! Credevo fossi emigrato a Wishville.", assente: '>=7' },
  { t: "Era ora. Una settimana che non ti vedo. Pensavo ti avesse mangiato una nutria.", assente: '>=7' },
  { t: "Oh, Garonio! Da quanto tempo. Sei dimagrito? No. Va be'.", assente: '>=5' },
  { t: "Ma chi è questo? Ah, sei tu. Non ti riconoscevo senza la faccia da sgridato.", assente: '>=10' },
  // si ricorda come hai reagito l'ultima volta
  { t: "L'altra volta hai riso. Vuol dire che sei l'unico che mi ascolta, in questo paese.", risposta: 'ride' },
  { t: "Ieri ridevi. Oggi ne ho un'altra, ma non so se è all'altezza.", risposta: 'ride', entro: 1 },
  { t: "L'ultima volta mi hai liquidato in due secondi. Oggi ne bastano tre?", risposta: 'taglia' },
  { t: "Ah, il signor «sì sì, ciao». Oggi mi ascolti o scappi di nuovo?", risposta: 'taglia' },
  { t: "Grazie per l'altra volta, mi hai ascoltato davvero. Non succede spesso.", risposta: 'gentile' },
  // il paese sa le cose
  { t: "Ho saputo di Mister Mountain. Non dire niente, si vede dalla faccia.", ricordo: 'mountain', entro: 1 },
  { t: "Mi hanno detto che ieri sei svenuto. Siediti, che non ho voglia di raccoglierti.", ricordo: 'svenuto', entro: 1 },
  { t: "La Vigilessa ti ha fatto la multa, eh? Lo sa tutto il paese. Anche i gatti.", ricordo: 'multa', entro: 1 },
  { t: "Ho visto il trattore dal carro attrezzi di Zeno. Era il tuo? Non rispondere.", ricordo: 'carroAttrezzi', entro: 1 },
  { t: "Dicono che hai battuto un re delle bestie! In paese non si parla d'altro. Cioè, si parla anche d'altro, ma soprattutto di questo.", ricordo: 'bestia', entro: 3 },
  { t: "Il Re del bancone in persona! Mi inchino. Poco, che ho la schiena.", ricordo: 'reBancone', entro: 5 },
  { t: "Ieri sera al Night, eh? Hai ancora i brillantini sulla giacca.", ricordo: 'night', entro: 1 },
];

// cosa può rispondere Garonio dopo una chiacchiera: si ricordano e l'amicizia cambia un po'
export const RISPOSTE_GARONIO = [
  { tono: 'ride', label: '😄 Ridi', amicizia: 1 },
  { tono: 'gentile', label: '🙂 «Racconta, racconta»', amicizia: 1, minuti: 5 },
  { tono: 'taglia', label: '🙄 «Sì, sì... ciao»', amicizia: -1 },
];

// come reagiscono (se il personaggio non ne ha di sue, campo «reazioni» nei dati)
export const REAZIONI_COMUNI = {
  ride: [
    "Ecco, almeno uno che ride. Me la segno.",
    "Ridi, ridi. Intanto è tutto vero.",
    "Bravo. Una risata al giorno toglie il Gigante di torno.",
  ],
  gentile: [
    "Allora siediti, che c'è il seguito. Ma non adesso: la prossima volta.",
    "Ti piace? La prossima volta ti racconto il resto.",
    "Finalmente uno che ascolta. Torna domani, che ne ho altre.",
  ],
  taglia: [
    "Va bene, va bene. Me lo ricorderò.",
    "Sempre di corsa, tu. Poi non dire che nessuno ti racconta niente.",
    "Ho capito. Il signorino ha da fare. Con cosa, poi.",
  ],
};
