// =====================================================================
//  IL PESCATORE DEL LAGHETTO E GLI ANIMALI LUCCICANTI (shiny)
//  Solo dati. Il sistema sta in src/shiny.js (varianti nello scontro e sulla mappa)
//  e in src/pescatore.js (il personaggio, le sue missioni, il quaderno delle catture).
// =====================================================================

// ---------- Animali luccicanti ----------
// Ogni animale degli incontri ha una piccola probabilità di nascere «luccicante»: pelo di un altro colore,
// scintille sopra la testa, più esperienza e un bottino raro. Da metà scontro può scappare!
import { FRASI_ALTRI } from './frasi/altri.js';

export const SHINY = {
  p: 1 / 40,              // probabilità che un animale nasca luccicante...
  pAmo: 1 / 20,           // ...che raddoppia con l'Amo d'oro del pescatore nello zaino
  hp: 1.25,               // più Vita del normale
  xp: 3,                  // esperienza ×3
  soldi: [10, 25],        // soldi in più quando lo catturi
  scappaDa: 3,            // dal 3° round...
  pScappa: 0.18,          // ...a ogni suo turno può scappare
  // tinta del pelo per specie (gli animali che non sono qui non nascono mai luccicanti)
  tinte: {
    nutria:            { tinta: '#f2c23a', nome: 'dorata' },
    nutria_gigante:    { tinta: '#f2c23a', nome: 'dorata' },
    nutria_corazzata:  { tinta: '#4ad4e0', nome: 'acquamarina' },
    ratto:             { tinta: '#f4eef4', nome: 'albino' },
    ratto_fogna:       { tinta: '#a070e8', nome: 'viola' },
    volpe:             { tinta: '#dde8f4', nome: 'argentata' },
    piccione:          { tinta: '#ffffff', nome: 'bianco' },
    gazza:             { tinta: '#3a8cff', nome: 'azzurra' },
    cinghiale:         { tinta: '#e8b030', nome: 'dorato' },
    cinghiale_maschio: { tinta: '#e04a3a', nome: 'rosso fuoco' },
    lupo_giovane:      { tinta: '#7ab4ff', nome: 'azzurro' },
    lupo:              { tinta: '#f0f4fc', nome: 'bianco' },
  },
  avvisoMappa: '✨ Qualcosa luccica: {nome}! Il pescatore del laghetto ne vorrebbe sapere.',
  scappa: ['{nome} sguscia via nell\'erba con un luccichio. Sparito!', '{nome} fa un balzo e scompare. Resta solo un brillio nell\'aria.'],
  appare: '✨ Ma... {nome} luccica! Un esemplare rarissimo. Non farlo scappare!',
  scappato: 'Niente cattura. Il pescatore non ci crederà mai.',
};

// ---------- Il pescatore ----------
export const PESCATORE = {
  id: 'pescatore',
  // riva est del laghetto (il laghetto è l'ellisse 28-42 × 78-89 in src/map.js)
  posto: { x: 43.6, z: 82.6 },
  orari: [5, 21],
  oggetti: {
    peloLuccicante: { nome: 'Pelo luccicante', icona: '✨', vendita: 60 },
    amoDoro: { nome: 'Amo d\'oro del pescatore', icona: '🪝', vendita: 0, chiave: true },
  },
  // la richiesta del giorno: una specie a caso tra quelle che Garonio può incontrare
  giorno: { soldi: [18, 40], xp: [10, 22] },
};

// Missioni del pescatore (stesso formato di src/data/secondarie.js): «catturare» = battere nello scontro.
// Le prime insegnano le specie, poi arrivano quelle sugli animali luccicanti.
export const MISSIONI_PESCATORE = {
  pesc_nutrie: {
    titolo: 'Le nutrie mangiano le esche',
    offerta: "Ehi, tu. Sì, tu, il figlio del Gigante. Le nutrie mi rubano i vermi dal barattolo. Catturamene 5 e ti spiego un paio di cose sulla vita. E sui pesci.",
    obiettivo: { evento: 'nemicoSconfitto', filtro: { id: 'nutria' }, n: 5 },
    premio: { soldi: 25, xp: 15 },
    grazie: "Cinque! Sei più bravo di quanto dice tuo padre. Non che ci voglia molto.",
  },
  pesc_piccioni: {
    titolo: 'Piccioni sul galleggiante',
    offerta: "I piccioni si posano sul galleggiante e io credo che abbocchi. Tre volte stamattina. Prendine 6, ti prego, per la mia salute mentale.",
    obiettivo: { evento: 'nemicoSconfitto', filtro: { id: 'piccione' }, n: 6 },
    requisiti: { dopo: 'pesc_nutrie', livello: 2 },
    premio: { soldi: 30, xp: 20, oggetti: { panino: 2 } },
    grazie: "Silenzio. Senti? Niente tubare. Solo l'acqua. Tieni, due panini: uno è per te, l'altro pure.",
  },
  pesc_luccicante: {
    titolo: 'Il primo luccichio',
    offerta: "Ti racconto una cosa, ma non ridere. Ogni tanto nei fossi gira una bestia che LUCCICA. Una nutria d'oro, una volpe d'argento... L'ho vista nel '91. Catturane una e ti do il mio amo d'oro: con quello ne vedi il doppio.",
    obiettivo: { evento: 'nemicoSconfitto', filtro: { shiny: true }, n: 1 },
    requisiti: { dopo: 'pesc_nutrie' },
    premio: { soldi: 60, xp: 40, oggetti: { amoDoro: 1 } },
    grazie: "Allora non ero matto! Tieni l'amo d'oro. Tienilo nello zaino: le bestie luccicanti lo sentono e vengono fuori.",
  },
  pesc_volpi: {
    titolo: 'La volpe e la nassa',
    offerta: "Una volpe mi svuota la nassa ogni sera. Una volpe che mangia pesce, capisci? Non c'è più religione. Prendine 3.",
    obiettivo: { evento: 'nemicoSconfitto', filtro: { id: 'volpe' }, n: 3 },
    requisiti: { dopo: 'pesc_piccioni', livello: 3 },
    premio: { soldi: 45, xp: 30, vestiti: ['cappellino'] },
    grazie: "Tre volpi. La nassa ringrazia. Tieni questo cappellino, me l'hanno regalato al consorzio. Ne ho undici.",
  },
  pesc_ratti: {
    titolo: 'Ratti nella cassetta',
    offerta: "Nella cassetta degli ami ho trovato un ratto. Che usava un amo come stuzzicadenti. Prendine 6, prima che imparino a pescare.",
    obiettivo: { evento: 'nemicoSconfitto', filtro: { id: 'ratto' }, n: 6 },
    requisiti: { dopo: 'pesc_volpi', livello: 3 },
    premio: { soldi: 50, xp: 35, oggetti: { trappola: 3 } },
    grazie: "Bravo. Tieni tre trappole: io le uso per tenere ferma la sedia quando tira vento.",
  },
  pesc_gazze: {
    titolo: 'La gazza del galleggiante d\'oro',
    offerta: "Una gazza mi ha rubato il galleggiante portafortuna. Era d'oro. Cioè, verniciato. Prendine 2 e vediamo chi dei due ce l'ha.",
    obiettivo: { evento: 'nemicoSconfitto', filtro: { id: 'gazza' }, n: 2 },
    requisiti: { dopo: 'pesc_ratti', livello: 6 },
    premio: { soldi: 70, xp: 50, oggetti: { gingillo: 1 } },
    grazie: "Nessuna delle due ce l'aveva. Però una aveva questo gingillo. Tienilo tu, io mi sono affezionato al dolore.",
  },
  pesc_collezione: {
    titolo: 'Cinque luccichii',
    offerta: "Adesso che sai che esistono, non riesco a dormire. Voglio sapere quante ce ne sono. Catturane altre 5, di qualsiasi specie, e segnale sul mio quaderno.",
    obiettivo: { evento: 'nemicoSconfitto', filtro: { shiny: true }, n: 5 },
    requisiti: { dopo: 'pesc_luccicante', livello: 5 },
    premio: { soldi: 150, xp: 90, oggetti: { pepita: 1 } },
    grazie: "Cinque! Il quaderno brilla solo a guardarlo. Tieni questa pepita: l'ho trovata nel '84 nel fosso. Non dirlo al Potato.",
  },
  pesc_cinghiali: {
    titolo: 'Cinghiali sull\'argine',
    offerta: "I cinghiali scavano l'argine e il laghetto perde acqua. Se il laghetto diventa una pozzanghera io dove pesco? Nella vasca? Prendine 3.",
    obiettivo: { evento: 'nemicoSconfitto', filtro: { id: 'cinghiale' }, n: 3 },
    requisiti: { dopo: 'pesc_gazze', livello: 8 },
    premio: { soldi: 110, xp: 80, oggetti: { miele: 2 } },
    grazie: "L'argine tiene. Tieni il miele, me lo dà un apicoltore in cambio di vermi. Non chiedere.",
  },
  pesc_corazzate: {
    titolo: 'Le corazzate del canale',
    offerta: "Nel canale ci sono nutrie con la corazza. Con la CORAZZA, Garonio. Una mi ha rotto la canna. Prendine 3 e sei mio amico per la vita.",
    obiettivo: { evento: 'nemicoSconfitto', filtro: { id: 'nutria_corazzata' }, n: 3 },
    requisiti: { dopo: 'pesc_cinghiali', livello: 9 },
    premio: { soldi: 140, xp: 100, oggetti: { elisir: 1 } },
    grazie: "Amici per la vita. O almeno fino a sabato. Tieni l'elisir, l'ho vinto alla pesca di beneficenza.",
  },
  pesc_lupi: {
    titolo: 'Lupi al guado',
    offerta: "Di notte al guado del Parco Oglio ululano i lupi. Io pesco di notte, i lupi ululano di notte: uno dei due deve smettere. Prendine 4, i giovani.",
    obiettivo: { evento: 'nemicoSconfitto', filtro: { id: 'lupo_giovane' }, n: 4 },
    requisiti: { dopo: 'pesc_corazzate', livello: 10 },
    premio: { soldi: 180, xp: 130, oggetti: { pelleLupo: 2 } },
    grazie: "Stanotte si pesca in silenzio. Tieni le pellicce, d'inverno sull'argine fa freddo.",
  },
  pesc_colori: {
    titolo: 'Tutti i colori della Bassa',
    offerta: "L'ultima, giuro. Voglio sul quaderno 8 specie luccicanti DIVERSE. Una nutria d'oro non vale due volte. Quando ce l'hai fatta, il quaderno è tuo. E qualcos'altro.",
    obiettivo: { speciale: true, n: 8 },
    requisiti: { dopo: 'pesc_collezione', livello: 10 },
    premio: { soldi: 500, xp: 300, oggetti: { pepita: 2 }, vestiti: ['cornetto'] },
    grazie: "Otto colori. Quarant'anni sull'argine e me li hai portati tu in qualche settimana. Tieni il mio cornetto rosso. Porta fortuna. A me no, ma magari a te sì.",
  },
};

// Il personaggio (va in src/data/png.js tramite src/pescatore.js)
export const PNG_PESCATORE = {
  nome: 'Fishman UKC', ruolo: 'Il pescatore del laghetto. Pesca da quarant\'anni. Non ha mai preso niente. Dà missioni di cattura e sa tutto delle bestie luccicanti.',
  posti: [{ ore: PESCATORE.orari, x: PESCATORE.posto.x, z: PESCATORE.posto.z, fermo: true }],
  // segnaposto: lo sprite del pescatore del foglio personaggi, ricolorato (il Vecchio Camper usa lo stesso)
  aspetto: { sprite: 'pescatore', ricolora: { gradi: 150 }, w: 16, h: 24, skin: '#e0a880', hair: '#9a9a9a', hairStyle: 'flat', shirt: '#3a6a8a', pants: '#4a4030', boots: '#2a5a2a', eyes: 'sleepy' },
  amicizia: [-10, 100, 5],
  saluti: [
    "Shh! Spaventi i pesci. Quali pesci? Quelli che non ho preso.",
    "Il figlio del Gigante! Tuo padre una volta ha preso un siluro a mani nude. Io in quarant'anni una ciabatta.",
    "Siediti, siediti. Pescare è come la vita: si aspetta tanto e alla fine piove.",
    "Hai visto niente che luccica, oggi? No? Guarda meglio. Nei fossi, la mattina presto.",
  ],
  chiacchiere: [
    "Il segreto della pesca è la pazienza. Il segreto della pazienza è il vino. Il segreto del vino è non dirlo a mia moglie.",
    "Nel laghetto c'è un siluro grande come una Vespa. Lo so perché me l'ha detto uno che l'ha sentito dire.",
    "Le bestie luccicanti sono rare: una su quaranta, dico io. Con l'amo d'oro una su venti. E scappano, eh! Non farle durare troppo.",
    "Una volta ho preso un pesce. Era una carpa. Era già cotta. Era un panino che avevo fatto cadere.",
    "Gli animali luccicanti valgono oro. Il Bubetto ti paga bene il pelo. Non chiedermi cosa ci fa.",
    "Le volpi argentate escono la sera vicino al pollaio. Le gazze azzurre di giorno, dappertutto. I lupi bianchi... di notte. Al buio. Auguri.",
  ],
};
PNG_PESCATORE.saluti.push(...FRASI_ALTRI.pescatore.saluti);   // frasi in più: src/data/frasi/altri.js
PNG_PESCATORE.chiacchiere.push(...FRASI_ALTRI.pescatore.chiacchiere);
