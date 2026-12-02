// Regole del gioco: tempo, barre, missioni del Gigante, Mister Mountain, campi, galline, nutrie.
import * as THREE from 'three';
import * as PIX from './pixel.js';
import { AREAS, BUILDINGS } from './world.js';
import { MISSIONI, MISSIONI_FISSE, SALUTI_GIGANTE, MISSIONE_RECUPERO, CAMBIO_MISSIONE } from './data/missioni.js';
import { INTRO, STORIA, GIGANTE, MOUNTAIN, CASA, OFFICINA, BAR, NOMI } from './data/dialoghi.js';
import { pick, fill, pagina, pagine, ora, variabiliMissione } from './racconto.js';
import { impostaGioco, ricorda } from './frasi.js';
import { PLACES, MAP_VERSION, coopSpot } from './map.js';
import { Combat } from './combat.js';
import { Vehicles } from './vehicles.js';
import { Derisione } from './derisione.js';
import { Eventi } from './eventi.js';
import { Telefono } from './telefono.js';
import { Progressione, freshProg } from './progressione.js';
import { Personaggi } from './png.js';
import { Secondarie } from './secondarie.js';
import { Alberi } from './alberi.js';
import { Speciali } from './speciali.js';
import { Parco } from './parco.js';
import { Stalla } from './stalla.js';
import { Collezione } from './collezione.js';
import { Banco } from './banco.js';
import { Azienda } from './azienda.js';
import { Consorzio } from './consorzio.js';
import { Benzinaio } from './benzinaio.js';
import { Pescatore } from './pescatore.js';
import { Paese } from './paese.js';
import { Endgame } from './endgame.js';
import { Trucchi } from './trucchi.js';
import { Matrimonio } from './matrimonio.js';
import { Dentro } from './dentro.js';
import { OGGETTI } from './data/armi.js';
import { Menu } from './menu.js';
import { Officina } from './officina.js';
import { Vigilessa } from './vigilessa.js';
import { Cabina } from './cabina.js';
import { Cascine } from './cascine.js';
import { Bar } from './bar.js';
import { Consulente } from './consulente.js';
import { Negozio } from './negozio.js';
import { Abilita } from './abilita.js';
import { puoComparire } from './data/nemici.js';
import { Attrezzi } from './attrezzi.js';
import { Maiali } from './maiali.js';
import { Stagioni } from './stagioni.js';
import { GRANO_MINUTI } from './data/stagioni.js';
import { Pilot } from './pilot.js';
import { Interni } from './interni.js';
import { PORTE } from './data/interni.js';
import { Bestie } from './bestie.js';
import { Vita } from './vita.js';
import { Imprevisti } from './imprevisti.js';
import { Paradiso } from './paradiso.js';
import { Lavoretti } from './lavoretti.js';
import { Sorprese } from './sorprese.js';
import { Diario } from './diario.js';
import { EdificiPaese } from './edifici.js';
import { Salvataggi } from './salvataggi.js';
import { Ragazze } from './ragazze.js';
import { Mercato } from './mercato.js';
import { Gare } from './gare.js';
import { Scommesse } from './scommesse.js';
import { Boss } from './boss.js';

// ===== Valori facili da ritoccare per bilanciare il gioco =====
export const CONFIG = {
  minutesPerSecond: 1.5,       // quanti minuti di gioco passano in 1 secondo reale
  walkSpeed: 3.2,
  runSpeed: 5.0,
  growMinutes: { pomodoro: 6 * 60, mais: 10 * 60, grano: GRANO_MINUTI, insalata: 4 * 60, zucchina: 5 * 60, peperone: 7 * 60, fragola: 8 * 60, zucca: 12 * 60 },
  prices: { uova: 3, pomodoro: 6, mais: 10, insalata: 5, zucchina: 7, peperone: 9, fragola: 12, zucca: 16 },   // alla cassa
  idleDozeSeconds: 6,          // dopo quanti secondi fermo Garonio si appisola
  tiredPerHour: 1.5,           // stanchezza che sale solo stando svegli
};

const H = 60;
const NOMI_COLTURE = { mais: 'mais', pomodoro: 'pomodori', zucchina: 'zucchine', insalata: 'insalata', zucca: 'zucche', peperone: 'peperoni', fragola: 'fragole' };

const ACTIONS = {
  zappa: { tired: 3, stress: 1, xp: 2, min: 10, sfx: 'dig' },
  semina: { tired: 1, stress: 0.5, xp: 1, min: 5, sfx: 'pick' },
  annaffia: { tired: 1.5, stress: 0.5, xp: 1, min: 5, sfx: 'water' },
  raccogli: { tired: 1.5, stress: 0, xp: 3, min: 5, sfx: 'pick' },
  uovo: { tired: 0.5, stress: 0, xp: 1, min: 2, sfx: 'pick' },
  scaccia: { tired: 5, stress: 2, xp: 5, min: 5, sfx: 'shoo' },
  nutri: { tired: 2, stress: 0, xp: 2, min: 10, sfx: 'pick' },
};

// Missioni e dialoghi stanno in src/data/missioni.js e src/data/dialoghi.js

const rand = (a, b) => a + Math.random() * (b - a);
const randi = (a, b) => Math.floor(rand(a, b + 1));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const fmtH = m => `${String(Math.floor(m / 60)).padStart(2, '0')}:00`;

const NUTRIE_MAIS_GIORNO = 2;
function newStats() { return { uova: 0, seminaCampo: 0, seminaOrto: 0, zappate: 0, galline: 0, nutrie: 0, annaffiate: 0, raccolti: 0, venduto: 0, persi: 0, mmNutrie: false, nutrieUscite: 0 }; }
function fresh() {
  return {
    day: 1, minutes: 6 * H, health: 100, stress: 15, tired: 0, money: 20, xp: 0, level: 1,
    inv: { uova: 0, pomodoro: 0, mais: 0 }, upgrades: {}, plots: {}, eggs: [],
    fedToday: false, fedYesterday: false, mission: null, today: newStats(),
    maxHealth: 100, prog: freshProg(), png: {}, quests: { attive: {}, fatte: [], fallite: [] }, flags: {},
    px: PLACES.spawn.x, pz: PLACES.spawn.z, mapVersion: MAP_VERSION, introDone: false, lastLay: 6 * H, nextNutria: 10 * H,
  };
}

export function hasSave() { Salvataggi.migra(); return Salvataggi.ce(); }

export class Game {
  constructor(world, ui, audio) {
    this.world = world; this.ui = ui; this.audio = audio;
    this.input = { x: 0, z: 0, run: false };
    this.facing = 1; this.walkT = 0; this.idle = 0; this.dozing = false;
    this.nutrie = []; this.chickens = []; this.eggSprites = [];
    this.actT = 0; this.actName = 'attack'; this.jumpT = 0; this.ko = false; this.animT = 0;
    this.locked = false; this.mm = null; this.hop = 0; this.caughtAt = -999; this.saveHour = 6;
    this.inBar = false;
    this.combat = new Combat(this);
    // base comune per i lavori paralleli (vedi GDD capitolo 21)
    this.ev = new Eventi();
    this.prog = new Progressione(this);
    this.png = new Personaggi(this);
    this.quests = new Secondarie(this);
    this.menu = new Menu(this);
    // agganci generici per i moduli dei lavori: moduli = [{ update(dt), animate(dt) }], bersagli = [() => { label, fn } | null]
    this.moduli = [];
    this.bersagli = [];
    // l'annata: stagioni, attrezzi dei trattori, maiali (src/stagioni.js, src/attrezzi.js, src/maiali.js)
    this.stagioni = new Stagioni(this);
    this.attrezzi = new Attrezzi(this);
    this.maiali = new Maiali(this);
    this.bestie = new Bestie(this);       // bestie leggendarie e gruppi di nemici (src/bestie.js, src/spawn.js)
    this.pilot = new Pilot(this);         // ?pilot nell'indirizzo: scorciatoie per provare l'annata
    this.bar = new Bar(this);               // trama del bar (src/bar.js)
    this.consulente = new Consulente(this); // consigli e oggetti nascosti (src/consulente.js)
    this.interni = new Interni(this);   // interni degli edifici (src/interni.js)
    this.salvataggi = new Salvataggi(this); // slot multipli e salvataggio automatico (src/salvataggi.js)
    this.negozio = new Negozio(this);   // magazzino del Bubetto e affilatura (src/negozio.js)
    this.abilita = new Abilita(this);   // effetti dei rami di abilità e delle armi fuori dal combattimento
    // le nutrie battute lungo i fossi contano per la missione «Scaccia N nutrie» (al mais ne arrivano solo 2 al giorno)
    this.on('nemicoSconfitto', d => { if (!this._scontroMais && /^nutria/.test(d?.id || '') && this.s?.today) this.s.today.nutrie++; });
  }

  on(name, fn) { return this.ev.on(name, fn); }
  emit(name, data) { this.ev.emit(name, data); }

  // ---------- Avvio ----------
  // slot: '1' | '2' | '3' | 'auto' per caricare, true per l'ultimo salvato, false per una partita nuova
  async start(slot) {
    let s = null;
    Salvataggi.migra();
    if (slot === true) slot = Salvataggi.ultimo();
    if (slot) s = Salvataggi.apri(slot);
    this.s = Object.assign(fresh(), s || {});
    if (this.s.mapVersion !== MAP_VERSION) { // salvataggio fatto con una mappa vecchia: campi e uova ripartono da zero
      Object.assign(this.s, { plots: {}, eggs: [], px: PLACES.spawn.x, pz: PLACES.spawn.z, mapVersion: MAP_VERSION });
    }
    this.prog.migra();
    impostaGioco(this);   // frasi vive: memoria, condizioni e ricordi (src/frasi.js)
    const W = this.world;
    const gf = PIX.garonioFrames();
    this.player = W.actor(gf.frames, { w: gf.w, h: gf.h, shadow: 0.45 });
    const fg = PIX.characterFrames('gigante'), og = PIX.CHARACTERS.gigante;   // misure dopo i fotogrammi (lo sprite le adatta)
    this.gigante = W.actor(fg, { w: og.w / 16 * 1.3, h: og.h / 16 * 1.3, shadow: 0.55 });
    const G = PLACES.gigante;
    this.gigante.group.position.set(G.x, 0, G.z);
    W.solids.push({ x0: G.x - 0.3, z0: G.z - 0.2, x1: G.x + 0.3, z1: G.z + 0.2 });
    const chick = [PIX.chicken(0), PIX.chicken(1)];
    for (let i = 0; i < 4; i++) {
      const a = W.actor([chick[0], chick[1], PIX.mirror(chick[0]), PIX.mirror(chick[1])], { w: 0.75, h: 0.75 });
      const p = coopSpot();
      const c = { a, x: p.x, z: p.z, tx: 0, tz: 0, wait: rand(0, 3) };
      c.tx = c.x; c.tz = c.z;
      this.chickens.push(c);
    }
    this.zzz = W.sprite(PIX.bubble('Zzz'), { w: 1.25, h: 0.75 });
    this.zzz.visible = false; W.scene.add(this.zzz);
    // selettore della casella
    const [sc, sg] = PIX.makeCanvas(16, 16);
    sg.fillStyle = '#fff6a0'; sg.fillRect(0, 0, 16, 2); sg.fillRect(0, 14, 16, 2); sg.fillRect(0, 0, 2, 16); sg.fillRect(14, 0, 2, 16);
    this.cursor = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2),
      new THREE.MeshBasicMaterial({ map: PIX.toTexture(sc), transparent: true, opacity: 0.8, depthWrite: false }));
    this.cursor.position.y = 0.03; this.cursor.visible = false; W.scene.add(this.cursor);

    for (const [k, p] of Object.entries(this.s.plots)) { const [x, z] = k.split(',').map(Number); W.setPlot(x, z, p); }
    this.s.eggs.forEach(e => this._eggSprite(e));
    this.player.group.position.set(this.s.px, 0, this.s.pz);
    this.vehicles = new Vehicles(this);
    this.vehicles.init();
    this.png.init();
    this.quests.init();
    this.officina = new Officina(this);    // Zeno, riparazioni ed elaborazioni
    this.vigilessa = new Vigilessa(this);  // multe, municipio, sequestro
    this.cabina = new Cabina(this);        // easter egg della cabina della corrente
    this.stagioni.init();   // per primo: il meteo del giorno serve agli altri
    this.attrezzi.init();
    this.maiali.init();
    this.pilot.init();
    this.cascine = new Cascine(this);      // cascine dei vicini e missioni truffaldine (src/cascine.js)
    this.cascine.init();
    this.bar.init();
    this.consulente.init();
    this.interni.init();
    this.bestie.init();
    // il mondo vivo: paesani, traffico, animali, imprevisti e Night Welcome (src/vita.js, src/imprevisti.js, src/paradiso.js)
    this.vita = new Vita(this); this.vita.init();
    this.imprevisti = new Imprevisti(this); this.imprevisti.init();
    this.paradiso = new Paradiso(this); this.paradiso.init();
    this.ragazze = new Ragazze(this); this.ragazze.init();   // le ragazze da corteggiare e gli appuntamenti (src/ragazze.js)
    this.lavoretti = new Lavoretti(this); this.lavoretti.init();   // XP dalle faccende, legna, pesca (src/lavoretti.js)
    this.sorprese = new Sorprese(this); this.sorprese.init();      // easter egg e cose che capitano (src/sorprese.js)
    this.diario = new Diario(this); this.diario.init(); // freccia verso il lavoro scelto, collezionabili e trofei (src/diario.js)
    this.derisione = new Derisione(this);  // chi ti vede rompere un mezzo ride (src/derisione.js)
    this.telefono = new Telefono(this); this.telefono.init(); // telefonino a conchiglia (src/telefono.js)
    this.salvataggi.init();
    this.negozio.init();
    this.abilita.init();
    // mercato del giovedì, gare di trattori e scommesse del Consulente (src/mercato.js, src/gare.js, src/scommesse.js)
    this.mercato = new Mercato(this); this.mercato.init();
    this.gare = new Gare(this); this.gare.init();
    this.scommesse = new Scommesse(this); this.scommesse.init();
    // chiesa, castello, farmacia, dottore, palestra, pizzeria e kebab: azioni e personaggi (src/edifici.js)
    this.edifici = new EdificiPaese(this); this.edifici.init();
    // boss delle missioni secondarie, bottino dei nemici ed endgame al livello 30 (src/boss.js)
    this.boss = new Boss(this); this.boss.init();
    // alberi col tesoro (scuoti l'albero), Mostro della Palude e Babbo Natale smemorato (src/alberi.js, src/speciali.js)
    this.alberi = new Alberi(this); this.alberi.init();
    this.speciali = new Speciali(this); this.speciali.init();
    // Parco Oglio: mostri della notte, coppiette, guardie, Boss MM e il Vecchio Camper (src/parco.js)
    this.parco = new Parco(this); this.parco.init();
    // stalla, completi e album del bottino, Banco del Gigante in officina (src/stalla.js, src/collezione.js, src/banco.js)
    this.stalla = new Stalla(this); this.stalla.init();
    this.collezione = new Collezione(this); this.collezione.init();
    this.banco = new Banco(this); this.banco.init();
    // l'endgame: missioni dell'erede, Ufficio agricolo, azienda agricola (src/azienda.js)
    this.azienda = new Azienda(this); this.azienda.init();
    // il Consorzio Agrario di Mister Rodella: semi gratis per l'orto, mangimi, trattori (src/consorzio.js)
    this.consorzio = new Consorzio(this); this.consorzio.init();
    // Fuel Coconut, il benzinaio sulla provinciale: taniche di gasolio e pieni (src/benzinaio.js)
    this.benzinaio = new Benzinaio(this); this.benzinaio.init();
    // Fishman UKC, il pescatore del laghetto: missioni di cattura e animali luccicanti (src/pescatore.js, src/shiny.js)
    this.pescatore = new Pescatore(this); this.pescatore.init();
    // il paese reagisce all'azienda; Concilio del Gambalone, Notte delle Leggende, taglie, marchi, record
    this.paese = new Paese(this); this.paese.init();
    this.endgame = new Endgame(this); this.endgame.init();
    // matrimonio in chiesa e divorzio in comune (src/matrimonio.js); codici trucco (src/trucchi.js)
    this.matrimonio = new Matrimonio(this); this.matrimonio.init();
    this.dentro = new Dentro(this); this.dentro.init();
    this.trucchi = new Trucchi(this); this.trucchi.init();

    // «Rifaccio la giornata»: la pagina è ripartita al buio (index.html), si riaccende con una dissolvenza
    if (document.documentElement.classList.contains('ricomincia')) {
      try { sessionStorage.removeItem('garonio-ricomincia'); } catch {}
      this.ui.fade(true); requestAnimationFrame(() => { document.documentElement.classList.remove('ricomincia'); this.ui.fade(false); });
    }
    if (!this.s.introDone) await this.intro();
    else if (this.s.rifaiGiornata) { // giornata ricominciata da capo (vedi _missioneFallita)
      delete this.s.rifaiGiornata;
      this.ui.toast(`Giorno ${this.s.day}, di nuovo. Stavolta vedi di non sbagliare.`, 'bad');
      if (this.s.mission) await this._announceMission(); else await this.morning();
    }
    else if (!this.s.mission) await this.morning();
  }

  save() {
    const p = this.player.group.position;
    this.s.px = p.x; this.s.pz = p.z;
    // slot della partita in corso (src/salvataggi.js); se il salvataggio va in errore il gioco non si ferma
    this._sicuro('salvataggio', () => Salvataggi.scrivi(Salvataggi.attivo(), this.s));
  }

  // nuova partita nello slot scelto (cancella quello che c'era)
  static reset(slot) { Salvataggi.migra(); const id = slot || Salvataggi.liberi()[0] || Salvataggi.attivo(); Salvataggi.cancella(id); Salvataggi.usa(id); }

  // ---------- Storia ----------
  async intro() {
    await this.ui.dialog(pagine(INTRO));
    this.s.introDone = true;
    this._pickMission();
    this._salvaAlba();
    await this._announceMission();
  }

  async morning() {
    this._pickMission();
    await this._story();
    await this._announceMission();
  }

  // scena di storia della mattina (src/data/dialoghi.js → STORIA), una volta sola per giorno
  async _story() {
    const scene = STORIA[this.s.day];
    if (!scene || this.s.storyDay === this.s.day) return;
    this.s.storyDay = this.s.day;
    await this.ui.dialog(pagine(scene));
  }

  // Quante piante servono davvero a una missione: del tipo giusto, nel posto giusto e pronte in tempo.
  // Prima si contavano tutte le piante, anche il grano seminato dall'inizio: così arrivava
  // «Raccogli N tra pomodori e pannocchie» senza un pomodoro né una pannocchia (missione impossibile).
  //  - raccolti: orto (a mano) e mais del campo (con la falciatrice), maturi o che maturano entro la scadenza
  //  - raccoltiMais: solo mais del campo
  //  - annaffiate: piante asciutte dell'orto (e del campo, se c'è la turbina); con la pioggia sono già bagnate
  //  - irrigate: piante asciutte del campo
  pianteMissione(m, scadenza = m.scadenza * H) {
    const s = this.s, W = this.world, A = this.attrezzi;
    if (!m?.servePiante && m?.limite !== 'piante') return Infinity;
    const orto = this.azienda?.comprata?.() ? 'ortoSalici' : 'orto';
    const falc = A?.ha?.('falciatrice') ?? true, turb = A?.ha?.('turbina') ?? true;
    const tempo = Math.max(0, scadenza - s.minutes - 30) * (1 + this.prog.bonus('crescita'));
    const pronta = p => p.stage >= 3 || (CONFIG.growMinutes[p.crop] ?? Infinity) - (p.g || 0) <= tempo;
    let n = 0;
    for (const [k, p] of Object.entries(s.plots)) {
      if (!p.crop) continue;
      // il grano conta solo per la trebbiatura (e solo se è già maturo: cresce con le stagioni)
      if (m.stat === 'trebbiate') { if (p.crop === 'grano' && p.stage >= 3 && falc) n++; continue; }
      if (p.crop === 'grano') continue;
      const [x, z] = k.split(',').map(Number), area = W.areaAt(x, z);
      const campo = area === 'field', mano = area === orto;
      if (!campo && !mano) continue;
      if (m.stat === 'raccolti') { if ((mano || falc) && pronta(p)) n++; }
      else if (m.stat === 'raccoltiMais') { if (campo && p.crop === 'mais' && pronta(p)) n++; }
      else if (m.stat === 'annaffiate') { if (!p.water && p.stage < 3 && (mano || turb)) n++; }
      else if (m.stat === 'irrigate') { if (campo && !p.water) n++; }
      else n++;
    }
    return n;
  }

  // la missione si può fare oggi? stagione, attrezzi, maiali e piante giuste
  missioneFattibile(id) {
    const m = MISSIONI[id]; if (!m) return false;
    if ((m.daGiorno || 1) > this.s.day) return false;
    if (!(this.stagioni?.missionePossibile(m) ?? true)) return false;
    if (m.servePiante && this.pianteMissione(m) < m.servePiante) return false;
    return true;
  }

  _quantita(id, n) {
    const m = MISSIONI[id], s = this.s;
    if (m.limite === 'piante') n = Math.min(n, this.pianteMissione(m));
    if (m.limite === 'uova') n = Math.min(n, s.eggs.length + (s.fedYesterday ? 2 : 1));
    return Math.max(1, n);
  }

  // sorteggio pesato tra le missioni fattibili; «tranne» = id da evitare (es. quella di ieri)
  _sorteggia(tranne = []) {
    const tutte = Object.keys(MISSIONI).filter(id => this.missioneFattibile(id));
    let pool = tutte.filter(id => !tranne.includes(id));
    if (!pool.length) pool = tutte;
    if (!pool.length) pool = ['uova'];   // le galline fanno uova tutto l'anno
    let r = Math.random() * pool.reduce((t, id) => t + (MISSIONI[id].peso ?? 1), 0);
    return pool.find(id => (r -= MISSIONI[id].peso ?? 1) < 0) || pool[0];
  }

  _pickMission() {
    const s = this.s;
    const fixed = MISSIONI_FISSE[s.day];
    // missione di recupero: ieri è andata male, il Gigante ti ridà la stessa (a metà paga).
    // Le missioni fisse della storia hanno la precedenza: il recupero slitta al primo giorno libero.
    // Se oggi non si può più fare (fuori stagione, niente piante giuste), il recupero salta.
    const rec = fixed ? null : s.recupero;
    if (rec) delete s.recupero;
    if (rec && MISSIONI[rec.id]) {
      if (this.missioneFattibile(rec.id)) {
        const m = MISSIONI[rec.id];
        this._newMission(rec.id, this._quantita(rec.id, rec.n));
        s.mission.pay = Math.ceil(m.paga * MISSIONE_RECUPERO.paga);
        s.mission.recupero = true;
        return;
      }
      this._recuperoSaltato = true;
    }
    let id = fixed?.id;
    if (id && !this.missioneFattibile(id)) id = null;
    // niente la stessa missione di ieri (se c'è altro da fare)
    if (!id) id = this._sorteggia([s.missioneIeri].filter(Boolean));
    const m = MISSIONI[id];
    const t = clamp((s.day - 1) / 6, 0, 1);
    const n = (fixed?.id === id ? fixed.n : null) ?? Math.round(m.quantita[0] + (m.quantita[1] - m.quantita[0]) * t);
    this._newMission(id, this._quantita(id, n));
  }

  _newMission(id, n) {
    const m = MISSIONI[id];
    this.s.mission = { id, n, text: fill(m.testo, { n }), stat: m.stat, deadline: m.scadenza * H, pay: m.paga, progress: 0, done: false, failed: false };
    this.s.missioneIeri = id;   // domani il sorteggio la evita
  }

  // A missione già in corso le piante possono finire (nutrie, pioggia, raccolte prima, o un salvataggio vecchio):
  // se ne restano meno di quelle che mancano, la missione si accorcia a quello che si può ancora fare
  // (paga in proporzione); se non resta niente e non hai fatto niente, il Gigante ne dà un'altra.
  _adattaMissione() {
    const s = this.s, m = s.mission, d = MISSIONI[m?.id], C = CAMBIO_MISSIONE;
    if (!d || d.limite !== 'piante' || m.done || m.failed || s.minutes >= m.deadline) return;
    const fatto = Math.max(0, (s.today[m.stat] || 0) - (m.base || 0));
    const rimasti = this.pianteMissione(d, m.deadline);
    if (fatto + rimasti >= m.n) return;
    if (fatto + rimasti > 0) {
      const n = fatto + rimasti;
      m.pay = Math.max(1, Math.round(m.pay * n / m.n)); m.n = n; m.text = fill(d.testo, { n });
      this.ui.toast(fill(pick(C.accorciata), { n }), 'bad');
      this.emit('missioneAdattata', { id: m.id, n });
      return;
    }
    // niente fatto e niente da fare: un altro lavoro che si fa in tempo (le scadenze sono ore fisse)
    const tempo = id => MISSIONI[id].scadenza * H > s.minutes + 2 * H;
    const scelte = Object.keys(MISSIONI).filter(id => id !== m.id && tempo(id) && this.missioneFattibile(id));
    if (!scelte.length) { m.done = true; m.pay = 0; this.ui.toast(C.annullata, 'bad'); this.emit('missioneAdattata', { id: m.id, n: 0 }); return; }
    const id = this._sorteggia([m.id, ...Object.keys(MISSIONI).filter(k => !scelte.includes(k))]);
    const t = clamp((s.day - 1) / 6, 0, 1), nd = MISSIONI[id], ieri = s.missioneIeri, rec = m.recupero;
    this._newMission(id, this._quantita(id, Math.round(nd.quantita[0] + (nd.quantita[1] - nd.quantita[0]) * t)));
    s.missioneIeri = ieri;
    s.mission.base = s.today[s.mission.stat] || 0;
    if (rec) { s.mission.pay = Math.round(s.mission.pay * MISSIONE_RECUPERO.paga); }
    this.ui.toast(fill(pick(C.sostituita), { missione: s.mission.text }), 'bad');
    this.emit('missioneAdattata', { id, n: s.mission.n });
  }

  // «Chiedi un altro lavoro»: una volta al giorno, la missione in corso cambia con un'altra fattibile
  _cambiaMissione() {
    const s = this.s, m = s.mission, C = CAMBIO_MISSIONE;
    if (s.cambioMissione === s.day) return [pagina({ chi: 'gigante', testo: C.giaCambiata })];
    const id = this._sorteggia([m.id]);
    if (id === m.id) return [pagina({ chi: 'gigante', testo: C.nessuna })];
    s.cambioMissione = s.day;
    this.stagioni?.cambiaFiducia(C.fiducia);
    const t = clamp((s.day - 1) / 6, 0, 1), d = MISSIONI[id];
    this._newMission(id, this._quantita(id, Math.round(d.quantita[0] + (d.quantita[1] - d.quantita[0]) * t)));
    s.mission.base = s.today[s.mission.stat] || 0;   // conta solo quello che fai da adesso
    this.emit('missioneCambiata', { id });
    const v = variabiliMissione(s.mission);
    return [pagina({ chi: 'gigante', testo: `${fill(pick(C.risposte, 'gigante:cambio'), { missione: s.mission.text })} ${fill(pick(d.richieste), v)} ${d.consiglio || ''}`.trim() })];
  }

  async _announceMission() {
    const m = this.s.mission, d = MISSIONI[m.id], v = variabiliMissione(m);
    const apertura = m.recupero ? fill(pick(MISSIONE_RECUPERO.annuncio), { paga: m.pay }) : pick(SALUTI_GIGANTE, 'gigante:saluti');
    // il consiglio della missione solo le prime volte: poi Garonio lo sa (prima si ripeteva tutto l'anno)
    const visti = (this.s.consigliVisti ??= {});
    const consiglio = (visti[m.id] = (visti[m.id] || 0) + 1) <= 2 ? ` ${d.consiglio}` : '';
    const prima = this._recuperoSaltato ? [pagina({ testo: MISSIONE_RECUPERO.saltato })] : [];
    this._recuperoSaltato = false;
    await this.ui.dialog([...prima, pagina({ chi: 'gigante', testo: `${apertura} ${fill(pick(d.richieste), v)}${consiglio}` })]);
  }

  // ---------- Ciclo principale ----------
  update(dt) {
    const P = this.player.group.position;
    this._sicuro('mondo', () => this._animateWorld(dt));
    this._sicuro('interni', () => this.interni.update(dt));
    if (this.ui.busy() || this.locked) { this.ui.prompt(null); this.cursor.visible = false; return; }

    // movimento: alla guida di un mezzo, oppure a piedi
    let { x: ix, z: iz } = this.input;
    const len = Math.hypot(ix, iz);
    const moving = len > 0.1 && !this.vehicles.driving;
    if (this.vehicles.driving) {
      this.vehicles.drive(dt, this.input);
      this.idle = 0;
    } else if (moving) {
      ix /= Math.max(1, len); iz /= Math.max(1, len);
      let sp = this.input.run ? CONFIG.runSpeed : CONFIG.walkSpeed;
      sp *= 1 + this.prog.bonus('velocita');
      if (this.s.tired > 80) sp *= 0.7;
      const nx = P.x + ix * sp * dt, nz = P.z + iz * sp * dt;
      // già dentro un ostacolo (es. spinto lì da un teletrasporto): si può uscire in qualsiasi direzione
      const incastrato = this.world.blocked(P.x, P.z);
      if (incastrato || !this.world.blocked(nx, P.z)) P.x = nx;
      if (incastrato || !this.world.blocked(P.x, nz)) P.z = nz;
      if (Math.abs(ix) > 0.2) this.facing = ix > 0 ? 1 : -1;
      this.walkT += dt * (this.input.run ? 12 : 8);
      this.idle = 0; this._wake();
      if (this.input.run && !this.prog.bonus('corsaGratis')) this.s.tired += dt * CONFIG.minutesPerSecond / H * 3;
    } else {
      this.idle += dt;
      if (this.idle > CONFIG.idleDozeSeconds && !this.dozing) {
        this.dozing = true; this.zzz.visible = true;
        this.dozeHidden = Math.random() < this.prog.bonus('pisolinoNascosto');   // Furbizia 1: il Gigante non ti vede
      }
    }
    this.moving = moving;

    // tempo
    const dm = dt * CONFIG.minutesPerSecond;
    this._sicuro('tempo', () => this._tick(dm));
    for (const m of this.moduli) if (m.update) this._sicuro('modulo', () => m.update(dt));
    this._sicuro('bersaglio', () => this._updateTarget());
    this._music();
    this.ui.hud(this.s, this.s.mission);
  }

  // Un errore in un modulo (cascine, telefono, diario...) non deve fermare il gioco: prima un'eccezione
  // nel ciclo bloccava Garonio per sempre (niente più movimento). Si scrive in console e, una volta sola
  // per tipo di errore, in un avviso: così chi prova il gioco può mandare uno screenshot col messaggio.
  _sicuro(chi, fn) {
    try { fn(); } catch (e) { this.segnalaErrore(chi, e); }
  }
  segnalaErrore(chi, e) {
    console.error(`[${chi}]`, e);
    const msg = `${chi}: ${e?.message || e}`;
    this._erroriVisti ??= new Set();
    if (this._erroriVisti.has(msg)) return;
    this._erroriVisti.add(msg);
    try { this.ui.toast(`⚠️ Errore (${msg.slice(0, 120)}). Il gioco continua: manda uno screenshot di questo messaggio.`, 'bad'); } catch { /* niente */ }
  }

  _wake() { if (this.dozing) { this.dozing = false; this.zzz.visible = false; } }

  _tick(dm) {
    const s = this.s;
    s.minutes += dm;
    const hr = dm / H;
    if (this.dozing) s.tired -= 12 * hr; else s.tired += CONFIG.tiredPerHour * hr;
    if (s.tired > 75) s.stress += 2 * hr;
    if (s.stress >= 100 && !this.prog.bonus('stressImmune')) s.health -= 8 * hr;
    else if (s.stress < 50) s.health += 1 * hr;
    const tiredMax = 100 + this.prog.bonus('stanchezzaMax');
    s.tired = clamp(s.tired, 0, tiredMax); s.stress = clamp(s.stress, 0, 100); s.health = clamp(s.health, 0, s.maxHealth);

    // il Gigante ti becca a dormire
    const gp = this.gigante.group.position, pp = this.player.group.position;
    if (this.dozing && !this.dozeHidden && s.minutes < 20 * H && gp.distanceTo(pp) < 7 && s.minutes - this.caughtAt > 60) {
      this.caughtAt = s.minutes; s.stress += 8; this._wake(); this.idle = 0;
      this.ui.toast(`${NOMI.gigante}: «${pick(GIGANTE.beccatoDormire, 'gigante:dormire')}»  Stress +8`, 'bad'); this.audio.sfx('bad');
      this.emit('beccatoDormire', {});
    }

    // piante
    for (const [k, p] of Object.entries(s.plots)) {
      if (!p.crop || !p.water || p.stage >= 3) continue;
      p.g = (p.g || 0) + dm * (1 + this.prog.bonus('crescita'));
      const G = CONFIG.growMinutes[p.crop];
      const st = p.g >= G ? 3 : p.g >= G * 0.5 ? 2 : p.g >= G * 0.08 ? 1 : 0;
      if (st !== p.stage) { p.stage = st; const [x, z] = k.split(',').map(Number); this.world.setPlot(x, z, p); }
    }

    // uova
    if (s.fedToday && s.minutes - s.lastLay >= 150 && s.minutes < 20 * H && s.eggs.length < 8) { s.lastLay = s.minutes; this._layEgg(); }

    this._nutrie(dm);
    this._checkMission();

    // salvataggio automatico ogni ora
    const hNow = Math.floor(s.minutes / H);
    if (hNow !== this.saveHour) { this.saveHour = hNow; this.save(); this.emit('ora', { ora: hNow % 24 }); }

    if (s.health <= 0) this._faint();
    else if (s.tired >= tiredMax) this._collapse();
    else if (s.minutes >= 30 * H) { this.ui.toast('Sono le sei del mattino e Garonio non ha mai dormito: crolla dove si trova.', 'bad'); this.sleep(true); }
  }

  _checkMission() {
    let m = this.s.mission; if (!m || m.done || m.failed) return;
    if (this.s.minutes - (this._adattataAlle ?? -Infinity) >= 10 || this.s.minutes < this._adattataAlle) { this._adattataAlle = this.s.minutes; this._adattaMissione(); m = this.s.mission; if (!m || m.done) return; }
    const d = MISSIONI[m.id];
    m.progress = Math.max(0, (this.s.today[m.stat] || 0) - (m.base || 0));
    if (m.progress >= m.n) {
      m.done = true; this.s.money += m.pay; this._xp(d?.xp ?? 10); this.audio.sfx('coin');
      this.emit('missioneFatta', { id: m.id });
      this.ui.toast(`Missione completata! +${m.pay}€  ${NOMI.gigante}: «${pick(d?.successo || GIGANTE.missioneFatta)}»`, 'good');
    } else if (this.s.minutes >= m.deadline) {
      m.failed = true;
      this.emit('missioneFallita', { id: m.id });
      if (this.abilita.perdona()) return;   // Furbizia 4: il Gigante «non vede» la prima missione fallita della settimana
      this._missioneFallita(m, d);
    }
  }

  // Missione scaduta: subito, il Gigante fa scegliere a Garonio.
  //  - «Rifaccio la giornata»: si riparte dalla mattina stessa (copia «alba»), si perde solo il pezzo di oggi.
  //  - «Tengo la giornata»: niente si perde, sgridata di Mister Mountain, e domani la stessa missione
  //    torna come recupero a paga ridotta (vedi MISSIONE_RECUPERO in src/data/missioni.js).
  async _missioneFallita(m, d) {
    const s = this.s, alba = Salvataggi.leggiAlba(), R = MISSIONE_RECUPERO;
    let rifai = false;
    if (alba && alba.day === s.day) {
      await this.ui.dialog([{ ...pagina({ chi: 'gigante', testo: fill(R.scelta, { missione: m.text }) }), choices: [
        { label: R.rifai, fn: () => { rifai = true; return null; } },
        { label: fill(R.tieni, { paga: Math.ceil((MISSIONI[m.id]?.paga ?? m.pay) * R.paga) }), fn: null },
      ] }]);
    }
    if (rifai) return this._rifaiGiornata();
    s.recupero = { id: m.id, n: m.n };
    this.ui.toast(R.avviso, 'bad');
    await this.mountain('missione', d?.stressFallimento ?? 30, d && fill(pick(d.rimprovero), variabiliMissione(m)));
  }

  // ---------- Azioni ----------
  _updateTarget() {
    const t = this._findTarget();
    this.target = t;
    this.ui.prompt(t?.label ? `[E] ${t.label}` : null);
    if (t && t.tile) { this.cursor.visible = true; this.cursor.position.set(t.tile[0] + 0.5, 0.03, t.tile[1] + 0.5); }
    else this.cursor.visible = false;
  }

  _findTarget() {
    const P = this.player.group.position;
    const d = (x, z) => Math.hypot(P.x - x, P.z - z);
    if (this.vehicles.driving) return this.cascine.target() || this.vehicles.target();
    if (this.interni.attivo) return this.interni.bersaglio();
    const gp = this.gigante.group.position;
    if (d(gp.x, gp.z) < 1.5) return { label: 'Parla col Gigante', fn: () => this.talkGigante() };
    const pt = this.png.bersaglio();
    if (pt) return pt;
    for (const n of this.nutrie) if (n.state !== 'flee' && d(n.x, n.z) < 1.6) return { label: 'Affronta la nutria!', fn: () => this.shoo(n) };
    for (const e of this.s.eggs) if (d(e.x, e.z) < 0.9) return { label: 'Raccogli l\'uovo', fn: () => this.pickEgg(e) };
    for (const fn of this.bersagli) { const t = fn(); if (t) return t; }
    for (const b of BUILDINGS) if (b.door && !b.noDoor && d(b.door.x, b.door.z) < 1.1) {
      const lab = PORTE[b.id] || 'Entra';
      return { label: lab, fn: () => this.enter(b.id) };
    }
    const pr = this.world.props;
    const inv = this.s.inv;
    if (d(pr.cassa.x, pr.cassa.z) < 1.3 && Object.keys(CONFIG.prices).some(k => inv[k] > 0)) return { label: 'Vendi alla cassa', fn: () => this.sell() };
    if (d(pr.mangiatoia.x, pr.mangiatoia.z) < 1.3 && !this.s.fedToday) return { label: 'Dai da mangiare alle galline', fn: () => this.feed() };
    const vt = this.vehicles.target();
    if (vt) return vt;
    // casella sotto i piedi
    const tx = Math.floor(P.x), tz = Math.floor(P.z);
    const area = this.world.areaAt(tx, tz);
    if (area === 'field' && this.attrezzi) { // nel campo grande si lavora col trattore (GDD 20.1)
      return { tile: [tx, tz], label: 'Campo di mais: qui si lavora col trattore', fn: () => this.ui.toast('Aratro, seminatrice, falciatrice e turbina si agganciano sotto la tettoia, accanto al deposito.') };
    }
    if (area === 'field' || area === 'orto' || area === 'ortoSalici') {
      const key = tx + ',' + tz, p = this.s.plots[key];
      const tile = [tx, tz];
      // l'orto vero è uno solo: quello di casa, o quello della Cascina dei Salici quando è di Garonio (src/azienda.js)
      const mio = area === 'field' || (area === 'orto') !== !!this.azienda?.comprata?.();
      if (!mio && !(p?.crop && p.stage >= 3)) return area === 'orto'
        ? { tile, label: 'Orto del Gigante: il tuo è alla Cascina dei Salici', fn: () => this.ui.toast('«Questo orto adesso è mio», dice il Gigante. «Tu hai la cascina, coltivati il tuo.»') }
        : { tile, label: 'Orto abbandonato della Cascina dei Salici', fn: () => this.ui.toast('Erbacce alte così. Prima bisogna comprare la cascina, in comune.') };
      if (!p) return { tile, label: 'Zappa', fn: () => this.till(key, tx, tz) };
      if (!p.crop) {
        const crop = area === 'field' ? 'mais' : this.consorzio?.semeScelto?.() || 'pomodoro';
        return { tile, label: `Semina ${NOMI_COLTURE[crop] || crop}`, fn: () => this.sow(key, tx, tz, area, crop) };
      }
      if (p.stage >= 3) return { tile, label: 'Raccogli', fn: () => this.harvest(key, tx, tz) };
      if (!p.water) return { tile, label: 'Annaffia', fn: () => this.water(key, tx, tz) };
      return { tile, label: null };
    }
    return null;
  }

  action() {
    if (this.ui.busy() || this.locked) return;
    this.idle = 0; this._wake();
    const t = this.target;
    if (t && t.label && t.fn) t.fn();
  }

  _cost(kind) {
    const a = ACTIONS[kind];
    let tired = a.tired * this.prog.fatica();
    if (kind === 'zappa') tired *= 1 - 0.2 * (this.s.prog.affilatura.zappa || 0);   // zappa affilata da Zeno
    this.s.tired += tired;
    this.s.stress += a.stress + (this.s.tired > 70 ? 0.5 : 0);
    this.s.minutes += a.min;
    this._xp(a.xp);
    this.audio.sfx(a.sfx);
    this.actT = 0.3; this.actName = kind === 'scaccia' ? 'attack' : 'work';
    this.emit('azione', { tipo: kind });
  }

  _xp(n) { this.prog.addXp(n); }

  till(key, x, z) {
    this.s.plots[key] = { crop: null, stage: 0, water: false, g: 0 }; this.world.setPlot(x, z, this.s.plots[key]); this._cost('zappa');
    this.s.today.zappate = (this.s.today.zappate || 0) + 1;
    if (this.s.day >= 4 && puoComparire('cinghiale', this.s.level) && this.world.areaAt(x, z) === 'field' && Math.random() < 0.05) setTimeout(() => this.ambush('cinghiale'), 400);
  }
  sow(key, x, z, area, crop = AREAS[area].crop) {
    const p = this.s.plots[key]; p.crop = crop; p.stage = 0; p.g = 0;
    if (crop !== AREAS[area].crop) this.consorzio?.usaSeme?.(crop);
    this.world.setPlot(x, z, p); this._cost('semina');
    if (area === 'field') this.s.today.seminaCampo++;
    else this.s.today.seminaOrto = (this.s.today.seminaOrto || 0) + 1;
  }
  water(key, x, z) {
    const p = this.s.plots[key]; p.water = true; this.world.setPlot(x, z, p); this._cost('annaffia'); this.s.today.annaffiate++;
    this.emit('annaffiato', { x, z });
  }
  harvest(key, x, z) {
    const p = this.s.plots[key];
    this.s.inv[p.crop] = (this.s.inv[p.crop] || 0) + 1; this.ui.float(`+1 ${OGGETTI[p.crop]?.nome.toLowerCase() || p.crop}`);
    const crop = p.crop;
    this.s.plots[key] = { crop: null, stage: 0, water: false, g: 0 };
    this.world.setPlot(x, z, this.s.plots[key]); this._cost('raccogli'); this.s.today.raccolti++;
    this.emit('raccolto', { crop, x, z });
  }
  pickEgg(e) {
    this.s.eggs.splice(this.s.eggs.indexOf(e), 1);
    const sp = this.eggSprites.find(x => x.userData.egg === e);
    if (sp) { this.world.scene.remove(sp); this.eggSprites.splice(this.eggSprites.indexOf(sp), 1); }
    this.s.inv.uova++; this.s.today.uova++; this._cost('uovo'); this.ui.float('+1 uovo');
    if (this.s.day >= 2 && puoComparire('volpe', this.s.level) && Math.random() < 0.1) setTimeout(() => this.ambush('volpe'), 400);
  }
  feed() { this.s.fedToday = true; this.s.today.galline = 1; this.s.lastLay = this.s.minutes; this._cost('nutri'); this.ui.toast('Galline sfamate: oggi e domani faranno più uova.'); }
  sell() {
    const s = this.s, pr = CONFIG.prices;
    const tot = Math.round(Object.entries(pr).reduce((t, [k, v]) => t + (s.inv[k] || 0) * v, 0) * (1 + this.prog.bonus('vendite')));
    if (!tot) { this.ui.toast('Non hai niente da vendere.'); return; }
    s.money += tot; s.today.venduto += tot; for (const k of Object.keys(pr)) if (s.inv[k]) s.inv[k] = 0;
    this.audio.sfx('coin'); this.ui.toast(`Venduto tutto: +${tot}€`, 'good');
    this.emit('venduto', { tot });
  }

  // ---------- Galline e uova ----------
  _layEgg() {
    const e = coopSpot();
    this.s.eggs.push(e); this._eggSprite(e);
  }
  _eggSprite(e) {
    this._eggTex ??= PIX.toTexture(PIX.egg());
    const sp = this.world.sprite(this._eggTex, { w: 0.375, h: 0.44 });
    sp.position.set(e.x, 0, e.z); sp.userData.egg = e;
    this.world.scene.add(sp); this.eggSprites.push(sp);
  }

  // ---------- Nutrie ----------
  _plants(area = null) {
    return Object.entries(this.s.plots).filter(([k, p]) => p.crop && (!area || this.world.areaAt(...k.split(',').map(Number)) === area));
  }

  _nutrie(dm) {
    const s = this.s, hour = s.minutes / H;
    const fieldPlants = this._plants('field');
    const wantNutrie = fieldPlants.length > 0 || s.mission?.id === 'nutrie';
    // Al campo di mais arrivano al massimo NUTRIE_MAIS_GIORNO nutrie al giorno (le altre restano lungo i fossi, vedi src/spawn.js)
    const uscite = s.today.nutrieUscite || 0;
    if (hour >= 7 && hour < 19.5 && s.minutes >= s.nextNutria && wantNutrie && uscite < NUTRIE_MAIS_GIORNO) {
      this._spawnNutria(); s.today.nutrieUscite = uscite + 1;
      let gap = rand(200, 320);
      if (s.upgrades.rete) gap *= 2;
      if (this.prog.arma().id === 'badile') gap *= 1.3;   // il badile ha scavato le tane: meno nutrie
      s.nextNutria = s.minutes + gap;
    }
    for (const n of [...this.nutrie]) {
      const sp = n.state === 'flee' ? 4.5 : 1.2;
      if (n.state === 'come' || n.state === 'flee') {
        const dx = n.tx - n.x, dz = n.tz - n.z, dist = Math.hypot(dx, dz);
        const step = sp * dm / CONFIG.minutesPerSecond;
        if (dist <= step) {
          n.x = n.tx; n.z = n.tz;
          if (n.state === 'flee') { n.a.remove(); this.nutrie.splice(this.nutrie.indexOf(n), 1); continue; }
          n.state = n.key ? 'eat' : 'wander'; n.t = 0;
        } else { n.x += dx / dist * step; n.z += dz / dist * step; n.dir = dx >= 0 ? 0 : 2; }
        n.anim += dm;
      } else if (n.state === 'eat') {
        const p = s.plots[n.key];
        if (!p || !p.crop) { this._retarget(n); continue; }
        n.t += dm; n.anim += dm * 2;
        if (n.t >= 25) {
          s.plots[n.key] = { crop: null, stage: 0, water: false, g: 0 };
          const [x, z] = n.key.split(',').map(Number); this.world.setPlot(x, z, s.plots[n.key]);
          s.today.persi++; this.audio.sfx('bad');
          this.ui.toast(`Una nutria si è mangiata una pianta! (${s.today.persi} perse oggi)`, 'bad');
          if (s.today.persi >= 3 && !s.today.mmNutrie) { s.today.mmNutrie = true; this.mountain('nutrie', 25); }
          this._retarget(n);   // non se ne va da sola: mangia finché Garonio non la scaccia
        }
      } else if (n.state === 'wander') {
        n.t += dm;
        if (n.t > 90) { this._flee(n, false); continue; }
        if (this._plants('field').length) this._retarget(n);
      }
      n.a.group.position.set(n.x, 0, n.z);
      n.a.setFrame(n.dir + (Math.floor(n.anim / 3) % 2));
    }
    this._segniNutrie();
  }

  // le nutrie che mangiano il mais compaiono sulla minimappa come puntini rossi
  _segniNutrie() {
    const mm = window.__garonio?.minimap; if (!mm) return;
    const vive = this.nutrie.filter(n => n.state !== 'flee');
    const n = Math.max(vive.length, this._nSegniNutrie || 0);
    for (let i = 0; i < n; i++) { const v = vive[i]; mm.setMarker('nutriaMais' + i, v ? v.x : null, v?.z, '#ff3030', v ? '!' : null); }
    this._nSegniNutrie = vive.length;
  }

  _spawnNutria() {
    const fr = [PIX.nutria(0), PIX.nutria(1)];
    const a = this.world.actor([fr[0], fr[1], PIX.mirror(fr[0]), PIX.mirror(fr[1])], { w: 18 / 16, h: 0.75 });
    const n = { a, x: rand(AREAS.field.x0, AREAS.field.x1), z: PLACES.nutriaSpawnZ, state: 'come', anim: 0, dir: 0, t: 0 };
    this._retarget(n);
    this.nutrie.push(n);
    if (this.nutrie.length === 1) this.ui.toast('Una nutria è uscita dal canale! Difendi il campo.', 'bad');
  }

  _retarget(n) {
    const taken = new Set(this.nutrie.map(o => o !== n && o.key).filter(Boolean));
    const opts = this._plants('field').filter(([k]) => !taken.has(k));
    if (opts.length) {
      const [k] = opts[randi(0, opts.length - 1)];
      const [x, z] = k.split(',').map(Number);
      n.key = k; n.tx = x + 0.5; n.tz = z + 0.5; n.state = 'come';
    } else {
      const f = AREAS.field;
      n.key = null; n.tx = rand(f.x0, f.x1); n.tz = rand(f.z0, f.z1); n.state = 'come'; n.t = 0;
    }
  }

  _flee(n, byPlayer) {
    n.state = 'flee'; n.key = null; n.tx = n.x + rand(-2, 2); n.tz = PLACES.nutriaFleeZ;
    if (byPlayer) { this.s.today.nutrie++; }
  }

  // Scontro a turni con la nutria (e con quelle vicine, fino a 3). Vedi src/combat.js
  async shoo(n) {
    const group = [n, ...this.nutrie.filter(o => o !== n && o.state !== 'flee' && Math.hypot(o.x - n.x, o.z - n.z) < 3.5)].slice(0, 3);
    const enemies = group.map(() => 'nutria');
    if (puoComparire('nutria_gigante', this.s.level) && enemies.length < 3 && Math.random() < 0.2) enemies.push('nutria_gigante');
    this._wake(); this.idle = 0;
    this._scontroMais = true;
    const res = await this.combat.start({ enemies, place: 'campo' });
    this._scontroMais = false;
    if (res === 'win') {
      group.forEach(o => this._flee(o, true));
      this.ui.toast(`Campo difeso! Nutrie scacciate: ${group.length}`, 'good');
    } else if (res === 'lose') {
      await this.mountain('sconfitta', 20);
    }
  }

  // Imboscata di un animale (volpe al pollaio, cinghiale nei campi)
  async ambush(kind) {
    if (this.locked || this.mm || this.combat.active || this.ui.busy()) return;
    this._wake(); this.idle = 0;
    const res = await this.combat.start({ enemies: [kind], place: 'campo' });
    if (res === 'lose') await this.mountain('sconfitta', 20);
  }

  // ---------- Il Gigante ----------
  async talkGigante() {
    const s = this.s, m = s.mission, G = GIGANTE, sc = G.scelte;
    let text;
    // con la chiave il «mazzo» delle frasi resta nel salvataggio: niente ripetizioni da un giorno all'altro
    if (!m) text = pick(G.nessunaMissione, 'gigante:nessuna');
    else if (m.done) text = pick(G.missioneFatta, 'gigante:fatta');
    else if (m.failed) text = pick(G.missioneFallita, 'gigante:fallita');
    else text = fill(s.tired > 70 ? pick(G.inCorsoStanco, 'gigante:stanco') : pick(G.inCorso, 'gigante:inCorso'), variabiliMissione(m));
    const reply = (opt, chiave) => () => {
      s.minutes += opt.minuti || 0;
      s.stress = clamp(s.stress + (opt.stress || 0), 0, 100);
      return [pagina({ chi: 'gigante', testo: pick(opt.risposte, chiave) })];
    };
    // «Chiedi dei suoi affari»: il Gigante racconta una delle sue truffe, in due battute
    const affari = () => {
      const opt = sc.affari, st = pick(opt.storie, 'gigante:affari');
      s.minutes += opt.minuti || 0;
      s.stress = clamp(s.stress + (opt.stress || 0), 0, 100);
      return [pagina({ chi: 'gigante', testo: st.piano }), pagina({ chi: 'gigante', testo: st.fine })];
    };
    await this.ui.dialog([{ ...pagina({ chi: 'gigante', testo: text }), choices: [
      ...(this.azienda?.scelteGigante?.() || []),
      ...this.cascine.scelteGigante(),
      ...(m && !m.done && !m.failed && !m.recupero ? [{ label: CAMBIO_MISSIONE.etichetta, fn: () => this._cambiaMissione() }] : []),
      { label: sc.aumento.etichetta, fn: reply(sc.aumento, 'gigante:aumento') },
      { label: sc.lamentati.etichetta, fn: reply(sc.lamentati, 'gigante:lamentati') },
      { label: sc.affari.etichetta, fn: affari },
      { label: sc.niente.etichetta, fn: null },
    ] }]);
  }

  // ---------- Mister Mountain ----------
  // reason: chiave di MOUNTAIN.motivi in src/data/dialoghi.js; first: prima frase già pronta (facoltativa)
  async mountain(reason, stress, first = null) {
    if (this.mm) return;
    const P = this.player.group.position;
    this.mm = this.world.actor(PIX.characterFrames('mountain'), { w: PIX.CHARACTERS.mountain.w / 16 * 1.25, h: PIX.CHARACTERS.mountain.h / 16 * 1.25, shadow: 0.8 });
    const side = P.x > 30 ? -1 : 1;
    this.mm.group.position.set(P.x + side * 2.6, 0, P.z + 0.3);
    if (side < 0) this.mm.setFrame(0); else this.mm.setFrame(3);
    this._wake(); this.actT = 0; this.jumpT = 0;
    this.facing = side; this.player.setFrame(side > 0 ? 0 : PIX.GARONIO_N);
    this.player.spr.position.y = 0;
    this.audio.setScene('nemico'); this.audio.sfx('bad'); this.ui.shake();
    // le frasi del motivo in ordine casuale (prima la prima era sempre la stessa: «UN compito. UNO!» a ogni missione fallita)
    const lista = MOUNTAIN.motivi[reason] || MOUNTAIN.motivi.missione, chiave = `mountain:${reason}`;
    const a = first || pick(lista, chiave);
    const b = pick(lista.length > 1 ? lista.filter(t => t !== a) : lista, chiave);
    ricorda('mountain');
    await this.ui.dialog(pagine([
      { testo: MOUNTAIN.arrivo },
      { chi: 'mountain', testo: a },
      { chi: 'mountain', testo: b },
      { chi: 'mountain', testo: MOUNTAIN.rincari },
      { chi: 'garonio', testo: MOUNTAIN.risposteGaronio },
      { testo: MOUNTAIN.uscita },
    ]));
    stress = Math.round(stress * Math.max(0.2, 1 - this.prog.bonus('stressRimproveri')));
    this.s.stress = clamp(this.s.stress + stress, 0, 100);
    this.ui.toast(`Stress +${stress}`, 'bad');
    this.mm.remove(); this.mm = null;
    this.audio.scene = null;
  }

  // ---------- Riposo, crolli e nuovo giorno ----------
  async _collapse() {
    if (this.locked) return;
    if (this.abilita.rialzati()) return;   // Resistenza 4: una volta al giorno si rialza da solo
    this.locked = true;
    this.ui.toast('Garonio è sfinito e crolla a dormire per terra...', 'bad');
    this.vehicles.crashAsleep();
    this.ko = true; this.player.setFrame((this.facing > 0 ? 0 : PIX.GARONIO_N) + PIX.GARONIO_ANIM.ko[0]);
    await new Promise(r => setTimeout(r, 1200));
    await this.ui.fade(true);
    this.ko = false;
    this.s.minutes += 180; this.s.tired = 45; this.s.stress += 5;
    await this.ui.fade(false);
    this.locked = false;
    if (this.s.minutes < 20 * H) await this.mountain('dormito', 20);
  }

  async _faint() {
    if (this.locked) return;
    ricorda('svenuto');
    this.s.money = Math.floor(this.s.money * 0.7);
    this.player.setFrame((this.facing > 0 ? 0 : PIX.GARONIO_N) + PIX.GARONIO_ANIM.ko[0]);
    await this.sleep(true, true);
    await this.mountain('svenuto', 15);
  }

  // copia della partita all'inizio della giornata (missione già scelta): serve a rifarla se va male
  _salvaAlba() {
    const p = this.player.group.position;
    this.s.px = p.x; this.s.pz = p.z;
    Salvataggi.scriviAlba(this.s);
  }

  // Ricarica la pagina con la copia dell'alba (stessa missione, soldi e stato di quella mattina).
  async _rifaiGiornata() {
    const alba = Salvataggi.leggiAlba();
    if (!alba || alba.day !== this.s.day) return false;
    this.locked = true;
    await this.ui.dialog(pagine([{ testo: MISSIONE_RECUPERO.ricomincia }]));
    await this.ui.fade(true);
    alba.rifaiGiornata = true;
    Salvataggi.scrivi(Salvataggi.attivo(), alba);
    try { sessionStorage.setItem('garonio-ricomincia', '1'); } catch {}
    Salvataggi.ricaricaCon(Salvataggi.attivo());
    return true;
  }

  async sleep(forced = false, fainted = false) {
    if (this.locked) return;
    this.locked = true;
    const s = this.s;
    await this.ui.fade(true);
    s.day++; s.minutes = 6 * H; this.saveHour = 6;
    s.tired = forced ? 30 : 0;
    s.stress = clamp(s.stress - (forced ? 5 : 25), 0, 100);
    s.health = fainted ? 40 : clamp(s.health + 30, 0, s.maxHealth);
    this.vehicles.leave();
    for (const [k, p] of Object.entries(s.plots)) { p.water = false; const [x, z] = k.split(',').map(Number); this.world.setPlot(x, z, p); }
    s.fedYesterday = s.fedToday; s.fedToday = false; s.lastLay = 6 * H;
    for (let i = 0; i < (s.fedYesterday ? 4 : 2); i++) if (s.eggs.length < 8) this._layEgg();
    s.today = newStats(); s.mission = null;
    this.nutrie.forEach(n => n.a.remove()); this.nutrie = [];
    s.nextNutria = (8 + rand(0, 2)) * H;
    if (!this.interni.svegliaDentro()) this.player.group.position.set(PLACES.spawn.x, 0, PLACES.spawn.z);
    this._wake(); this.idle = 0;
    // prima il nuovo giorno (meteo, stagione, campo del grano), poi la missione: così il Gigante sa
    // se piove (niente «Annaffia» con la pioggia) e quali piante ci sono davvero
    this.emit('nuovoGiorno', { day: s.day });
    this._pickMission();
    this.save();
    this.salvataggi?.auto();   // il salvataggio del mattino con la missione già scelta
    this._salvaAlba();
    await this.ui.fade(false);
    this.locked = false;
    this.ui.toast(`Giorno ${s.day}`, 'good');
    await this._story();
    await this._announceMission();
  }

  // ---------- Edifici ----------
  // menu = true: il vecchio menu dell'edificio (usato dagli interni, es. gli armadietti dell'officina)
  async enter(id, menu = false) {
    if (!menu && await this.interni.entra(id)) return;
    const s = this.s;
    if (!menu) this.emit('entrato', { edificio: id });
    if (id === 'casa') {
      const late = s.minutes >= 20 * H;
      await this.ui.dialog([{
        name: 'Casa', text: pick(late ? CASA.sera : CASA.giorno),
        choices: [
          { label: late ? 'Dormire fino a domani' : 'Dormire (solo dopo le 20:00)', disabled: !late, fn: () => { this.sleep(false); } },
          { label: 'Pisolino di un\'ora (stanchezza -20)', fn: () => { s.minutes += 60; s.tired = clamp(s.tired - 20, 0, 100); s.stress = clamp(s.stress - 3, 0, 100); this.ui.toast(pick(CASA.pisolino)); } },
          { label: 'Esci', fn: null },
        ],
      }]);
    } else if (id === 'bar') {
      if (!(await this.bar.ingresso())) return;
      this.inBar = true; this.audio.setScene('bar');
      this._barFight = null;
      await this._barMenu(true);
      while (this._barFight) { // il cliente ostile va affrontato in uno scontro a turni
        const foe = this._barFight; this._barFight = null;
        if (typeof foe === 'function') { // avventori, Consulente, sfide (src/bar.js)
          await foe();
          if (this.bar.bandito()) break;
          this.audio.setScene('bar');
          await this.ui.dialog([this._barMenu(false)]);
          continue;
        }
        const res = await this.combat.start({ enemies: [foe], place: 'bar' });
        if (res === 'lose') { await this.mountain('sconfitta', 15); break; }
        this.audio.setScene('bar');
        await this.ui.dialog([this._barMenu(false)]);
      }
      this.inBar = false;
    } else if (id === 'officina') {
      // gli attrezzi ora si comprano dal Bubetto; qui si affila l'arma (src/negozio.js) e si sistemano i mezzi
      const choices = [...this.negozio.scelteOfficina(), ...this.vehicles.workshopChoices()];
      choices.push({ label: 'Esci', fn: null });
      await this.ui.dialog([{ name: 'Officina', text: pick(OFFICINA.benvenuto), choices }]);
    } else if (id === 'maiali') {
      await this.maiali.apri();
    }
  }

  _barMenu(first) {
    const s = this.s, O = BAR.ordini, V = BAR.voci, P = n => this.bar.prezzo(n);
    const fix = () => { s.stress = clamp(s.stress, 0, 100); s.tired = clamp(s.tired, 0, 100); s.health = clamp(s.health, 0, s.maxHealth); };
    const buy = (price, fx, msg) => () => {
      s.money -= price; fx(); s.minutes += 30; this.audio.sfx('eat'); this.ui.toast(pick(msg)); fix();
      if (Math.random() < BAR.probabilitaAvventore * (this.bar.rango().da < 20 ? 1.4 : 1)) return this.bar.provocazione() || [this._barMenu(false)];
      return [this._barMenu(false)];
    };
    const gossip = () => {
      s.minutes += V.minuti; s.stress += V.stress; fix();
      return [pagina(pick(V.frasi)), this._barMenu(false)];
    };
    const page = {
      ...pagina({ chi: 'barista', testo: first ? BAR.saluti : BAR.ancora }),
      choices: [
        { label: `Panino e bibita (${P(6)}€): stress -15, vita +10`, disabled: s.money < P(6), fn: buy(P(6), () => { s.stress -= 15; s.health += 10; }, O.panino) },
        { label: `Caffè (${P(2)}€): stanchezza -12`, disabled: s.money < P(2), fn: buy(P(2), () => { s.tired -= 12; }, O.caffe) },
        { label: `Birra (${P(4)}€): stress -22, stanchezza +6`, disabled: s.money < P(4), fn: buy(P(4), () => { s.stress -= 22; s.tired += 6; }, O.birra) },
        { label: V.etichetta, fn: gossip },
        ...this.bar.scelteBancone(),
        ...(this.interni?.attivo ? [] : this.bar.scelteTavoli()),
        { label: 'Esci', fn: null },
      ],
    };
    if (first) return this.ui.dialog([page]);
    return page;
  }

  _bully() {
    const s = this.s, b = pick(BAR.avventori), R = BAR.rispondi, I = BAR.ignora;
    const v = { nome: b.nome };
    this.audio.setScene('rabbia');
    const back = () => { this.audio.setScene('bar'); return this._barMenu(false); };
    return [{
      ...pagina({ chi: b.id, testo: b.battute }),
      choices: [
        { label: 'Affrontalo (scontro a turni)', fn: () => { this._barFight = b.id === 'bullo' && puoComparire('bullo', s.level) ? 'bullo' : 'ubriaco'; return null; } },
        { label: R.etichetta, fn: () => {
          if (Math.random() < (b.riuscita ?? 0.5)) {
            s.stress = clamp(s.stress + R.stressBene, 0, 100); this._xp(R.xpBene);
            return [pagina({ chi: 'garonio', testo: b.risposteBuone }), pagina({ testo: R.bene }, v), back()];
          }
          s.stress = clamp(s.stress + R.stressMale, 0, 100);
          return [pagina({ testo: R.male }, v), back()];
        } },
        { label: I.etichetta, fn: () => { s.stress = clamp(s.stress + I.stress, 0, 100); return [pagina({ testo: I.testi }, v), back()]; } },
      ],
    }];
  }

  // ---------- Musica ----------
  _music() {
    if (this.mm || this.inBar) return;
    if (this.interni.attivo) { this.audio.setScene(this.interni.musica()); return; }
    const P = this.player.group.position;
    const f = AREAS.field, bar = BUILDINGS.find(b => b.id === 'bar');
    const nearField = P.x > f.x0 - 8 && P.x < f.x1 + 8 && P.z < f.z1 + 6;
    const attack = this.nutrie.some(n => n.state !== 'flee') && nearField;
    const nearBar = Math.hypot(P.x - (bar.x0 + bar.w / 2), P.z - (bar.z0 + bar.d / 2)) < 7;
    const angry = this.s.stress >= 85;
    const scene = this.vehicles?.driving ? 'guida' : attack ? 'nemico' : angry ? 'rabbia' : nearBar ? 'bar' : this.s.minutes >= 20 * H ? 'notte' : 'base';
    this.audio.setScene(scene);
  }

  // ---------- Animazioni di Garonio ----------
  jump() {
    if (this.ui.busy() || this.locked) return;
    if (this.vehicles.horn()) return; // alla guida, Q è il clacson
    if (this.jumpT > 0) return;
    this.idle = 0; this._wake(); this.jumpT = 0.6; this.audio.sfx('blip');
    this.s.tired = clamp(this.s.tired + 0.5, 0, 100);
    const P = this.player.group.position;
    this.emit('salto', { x: P.x, z: P.z, interno: !!this.interni?.attivo });
  }

  _animatePlayer(dt) {
    const A = PIX.GARONIO_ANIM;
    this.actT = Math.max(0, this.actT - dt);
    this.jumpT = Math.max(0, this.jumpT - dt);
    this.animT += dt;
    let f, y = 0;
    if (this.ko || this.dozing) f = A.ko[0];
    else if (this.jumpT > 0) {
      const k = 1 - this.jumpT / 0.6;
      f = A.jump[k < 0.15 || k > 0.9 ? 0 : k < 0.6 ? 1 : 2];
      if (k >= 0.15 && k <= 0.9) y = Math.sin((k - 0.15) / 0.75 * Math.PI) * 0.7;
    } else if (this.actT > 0) f = this.actName === 'attack' ? A.attack[0] : A.jump[0];
    else if (this.moving) {
      const seq = this.input.run ? A.run : A.walk;
      f = seq[Math.floor(this.walkT / 1.6) % seq.length];
    } else f = A.idle[0];
    this.player.setFrame((this.facing > 0 ? 0 : PIX.GARONIO_N) + f);
    this.player.spr.position.y = y;
  }

  // ---------- Animazioni del mondo ----------
  _animateWorld(dt) {
    const s = this.s;
    // salto quando si lavora
    this._animatePlayer(dt);
    this._sicuro('mezzi', () => this.vehicles.animate(dt));
    this._sicuro('png', () => this.png.update(dt));
    for (const m of this.moduli) if (m.animate) this._sicuro('modulo', () => m.animate(dt));
    this._sicuro('negozio', () => this.negozio.update(dt));
    const P = this.player.group.position;
    this.zzz.position.set(P.x + 0.5, 1.6 + Math.sin(performance.now() / 400) * 0.08, P.z);
    // galline
    for (const c of this.chickens) {
      c.wait -= dt;
      const dx = c.tx - c.x, dz = c.tz - c.z, d = Math.hypot(dx, dz);
      if (c.wait <= 0 && d > 0.05) {
        const st = Math.min(d, 0.9 * dt); c.x += dx / d * st; c.z += dz / d * st;
        c.a.setFrame((dx >= 0 ? 0 : 2) + (Math.floor(performance.now() / 150) % 2));
      } else if (c.wait <= 0) { const p = coopSpot(); c.tx = p.x; c.tz = p.z; c.wait = rand(1, 4); }
      c.a.group.position.set(c.x, 0, c.z);
    }
    // luce del giorno
    const h = s.minutes / H;
    let k = 1, warm = 0;
    if (h < 7) k = 0.5 + (h - 6) * 0.5;
    else if (h > 18) { k = Math.max(0.2, 1 - (h - 18) / 2.5 * 0.8); warm = clamp(1 - Math.abs(h - 19) / 1.5, 0, 1); }
    if (h > 29) k = Math.max(k, 0.2 + (h - 29) * 0.3);   // dopo mezzanotte si va avanti fino all'alba delle 6
    this.world.setDaylight(k, warm, h);
  }
}
