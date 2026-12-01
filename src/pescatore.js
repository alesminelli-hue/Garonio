// Fishman UKC, il pescatore sulla riva est del laghetto (dalle 5 alle 21).
//  - Missioni di cattura: «catturare» = battere nello scontro a turni. Una catena di missioni sulle specie
//    (nutrie, piccioni, volpi, ratti, gazze, cinghiali, corazzate, lupi) e tre sugli animali luccicanti.
//  - La richiesta del giorno: ogni giorno una specie a caso, da catturare entro domani sera.
//  - Il quaderno delle catture: quanti animali luccicanti hai preso, specie per specie.
//  - Animali luccicanti (shiny, src/shiny.js): 1 su 40 (1 su 20 con l'Amo d'oro, premio della missione
//    «Il primo luccichio»). Lasciano il Pelo luccicante (si vende al Bubetto a 60€).
// Dati: src/data/pescatore.js. Il personaggio usa per ora lo sprite del pescatore del foglio personaggi,
// ricolorato (segnaposto finché non arriva il suo disegno).
//
// API (game.pescatore):
//   premioShiny(nemici)    bottino degli animali luccicanti a fine scontro (lo chiama src/combat.js) → etichette
//   quaderno()             { id: n } animali luccicanti catturati per specie
//   prova()                sezione «🎣 Pescatore e shiny» del pilot (?pilot)
// Stato: s.flags.pescatore = { quaderno: { id: n }, giorno: { id, specie, n, soldi, xp, day }, ieri: (idem, se ancora attiva) }
// Eventi: ascolta nemicoSconfitto { id, shiny } · emette shiny { id, nuovo }
import { PNG } from './data/png.js';
import { OGGETTI } from './data/armi.js';
import { NEMICI } from './data/nemici.js';
import { GRUPPI } from './data/bestie.js';
import { ENEMIES } from './combat.js';
import { SHINY, PESCATORE, MISSIONI_PESCATORE, PNG_PESCATORE } from './data/pescatore.js';
import * as SHN from './shiny.js';
import { pick } from './racconto.js';

const ID = PESCATORE.id;
PNG[ID] ??= PNG_PESCATORE;
for (const [id, o] of Object.entries(PESCATORE.oggetti)) OGGETTI[id] ??= o;

const rint = (a, b) => a + Math.floor(Math.random() * (b - a + 1));

export class Pescatore {
  constructor(game) { this.game = game; }
  get s() { return this.game.s; }
  get st() {
    const f = (this.s.flags ??= {});
    const st = (f.pescatore ??= {});
    st.quaderno ??= {};
    return st;
  }

  init() {
    const g = this.game;
    for (const [id, q] of Object.entries(MISSIONI_PESCATORE)) g.quests.aggiungi(id, { da: ID, ...q });
    this._richiesta(false);                               // la richiesta del giorno salvata
    g.on('nuovoGiorno', () => this._richiesta(true));
    g.on('nemicoSconfitto', d => { if (d?.shiny) this._segna(d.id); });
    g.png.aggiungiScelte(ID, () => this.scelte());
    g.pilot?.sezione?.('🎣 Pescatore e shiny', () => this._prove());
  }

  quaderno() { return this.st.quaderno; }
  specieLuccicanti() { return Object.keys(this.st.quaderno).filter(id => this.st.quaderno[id] > 0).length; }

  // ---------- Animali luccicanti ----------
  _segna(id) {
    const q = this.st.quaderno, nuovo = !q[id];
    q[id] = (q[id] || 0) + 1;
    if (nuovo) {
      const a = this.game.quests.st.attive.pesc_colori;
      if (a?.stato === 'attiva') this.game.quests.progresso('pesc_colori', Math.max(0, this.specieLuccicanti() - a.progresso));
    }
    this.game.emit('shiny', { id, nuovo });
  }

  premioShiny(nemici) {
    const n = nemici.length; if (!n) return [];
    this.game.prog.dai('peloLuccicante', n);
    const o = OGGETTI.peloLuccicante;
    return [`${o.icona} ${o.nome}${n > 1 ? ` ×${n}` : ''} (si vende al Bubetto)`];
  }

  // ---------- La richiesta del giorno ----------
  // una specie che Garonio può davvero incontrare adesso (gruppi della mappa, livello giusto)
  _specieDisponibili() {
    const lv = this.s.level;
    const sulla = new Set(GRUPPI.flatMap(gr => gr.membri));
    return Object.keys(SHINY.tinte).filter(id => ENEMIES[id] && sulla.has(id) && (NEMICI[id]?.min || 1) <= lv);
  }

  _defGiorno(r) {
    const nome = ENEMIES[r.specie]?.name || r.specie;
    return {
      da: ID, titolo: `Richiesta del giorno: ${r.n} × ${nome}`,
      offerta: pick([
        `Oggi mi servono ${r.n} ${nome.toLowerCase()}. Non chiedere perché. Entro domani sera, e ti do ${r.soldi} euro.`,
        `Ho fatto un sogno: ${r.n} ${nome.toLowerCase()} che mi rubavano la canna. Prendile tu prima che diventi vero. ${r.soldi} euro, entro domani.`,
      ]),
      accetta: 'Ci penso io', rifiuta: 'Oggi no',
      obiettivo: { evento: 'nemicoSconfitto', filtro: { id: r.specie }, n: r.n },
      requisiti: { check: () => this.s.day - r.day <= 1 },
      giorni: 2,
      premio: { soldi: r.soldi, xp: r.xp, amicizia: { [ID]: 2 } },
      grazie: ["Perfetto. Domani ne voglio altre. Scherzo. Forse.", "Bravo. Te lo dico sempre: la pazienza paga. Tu però sei stato veloce, quindi boh."],
    };
  }

  _richiesta(nuova) {
    const st = this.st, g = this.game;
    if (nuova || !st.giorno) {
      // quella di ieri resta valida fino a stasera (scade da sola dopo 2 giorni)
      if (st.giorno && g.quests.stato(st.giorno.id) === 'attiva') st.ieri = st.giorno; else delete st.ieri;
      const sp = this._specieDisponibili();
      if (!sp.length) return;
      const specie = pick(sp), piccolo = ['nutria', 'ratto', 'piccione', 'gazza'].includes(specie);
      st.giorno = {
        id: `pesc_giorno_${this.s.day}`, day: this.s.day, specie,
        n: piccolo ? rint(3, 5) : rint(1, 3),
        soldi: rint(...PESCATORE.giorno.soldi) + 2 * this.s.level, xp: rint(...PESCATORE.giorno.xp) + this.s.level,
      };
    }
    if (st.ieri) g.quests.aggiungi(st.ieri.id, this._defGiorno(st.ieri));
    if (st.giorno) g.quests.aggiungi(st.giorno.id, this._defGiorno(st.giorno));
  }

  // ---------- Dialogo ----------
  scelte() {
    const nome = PNG_PESCATORE.nome;
    const dice = t => [{ who: ID, name: nome, text: t }];
    return [
      { label: '📒 Il quaderno delle catture luccicanti', fn: () => dice(this._testoQuaderno()) },
      { label: '✨ Cosa sono le bestie luccicanti?', fn: () => [
        { who: ID, name: nome, text: "Ogni tanto nasce una bestia di un altro colore. Una nutria d'oro, una volpe d'argento, un piccione bianco come la neve. Una su quaranta, più o meno." },
        { who: ID, name: nome, text: "Le riconosci dalla scintilla sopra la testa, e sulla mappa del telefonino sono un puntino giallo. Valgono il triplo di esperienza e lasciano un pelo che il Bubetto paga oro." },
        { who: ID, name: nome, text: "Ma attento: dopo un paio di colpi si spaventano e scappano. Picchia forte e subito. E se hai il mio amo d'oro nello zaino, ne vedi il doppio." },
      ] },
    ];
  }

  _testoQuaderno() {
    const q = this.st.quaderno, tot = Object.values(q).reduce((a, b) => a + b, 0);
    if (!tot) return "Il quaderno è vuoto. Tutte pagine bianche. Come la mia nassa. Portami una bestia luccicante e la segno.";
    const righe = Object.keys(SHINY.tinte).map(id => q[id] ? `${SHN.nome(id, ENEMIES[id]?.name || id)} ×${q[id]}` : '???').join(' · ');
    return `Bestie luccicanti catturate: ${tot}, di ${this.specieLuccicanti()} specie su ${Object.keys(SHINY.tinte).length}. ${righe}`;
  }

  // ---------- Prove (?pilot) ----------
  _prove() {
    const g = this.game, sp = g.bestie?.spawn;
    const vicino = gr => () => { sp?.crea(gr, true, { shiny: true }); return null; };
    const gr = id => GRUPPI.find(x => x.membri[0] === id) || { zona: 'campi', quando: 'sempre', membri: [id] };
    return [
      { label: 'Vai dal pescatore', fn: () => { const h = this.s.minutes / 60 % 24; if (h < 5 || h >= 21) this.s.minutes += ((8 - h + 24) % 24) * 60; g.bestie?._vai?.(PESCATORE.posto.x + 1.4, PESCATORE.posto.z + 0.4); return null; } },
      { label: 'Nutria luccicante qui vicino', fn: vicino(gr('nutria')) },
      { label: 'Volpe luccicante qui vicino', fn: vicino(gr('volpe')) },
      { label: 'Scontro subito con un lupo luccicante', fn: () => { setTimeout(() => g.combat.start({ enemies: [{ id: 'lupo', shiny: true }, 'lupo_giovane'], place: 'bosco' }), 50); return null; } },
      { label: 'Dammi l\'Amo d\'oro', fn: () => { g.prog.dai('amoDoro', 1); return null; } },
    ];
  }
}
