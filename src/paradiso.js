// Night Welcome (GDD 10, «Svago serale»): il locale del catalogo, accanto al paese, aperto dalle 20.
// Dentro si esplora come gli altri edifici (motore: src/interni.js): reception con Sandokan e il catalogo,
// bancone di Lola, il Commendatore sul divanetto, pista da ballo, juke-box, il privé e qualche faccia nota.
// Dal catalogo: più costa, più abbassa lo stress e più esperienza dà. Niente scene: una riga e via.
// Il privé (porta in fondo alla sala): ingresso 100€ a sera, dentro le quattro ragazze del catalogo con
// dialoghi tutti loro; si possono invitare a cena (cena + dopocena del catalogo): lo stress va a zero e
// non sale fino a domani sera. È un interno a parte, «paradiso_prive»: dati PRIVE_* in src/data/vita.js.
// A volte capita il «tranvione»: perdi tutti i soldi e la reputazione.
// Testi e prezzi: PARADISO, PARADISO_INTERNO, PARADISO_GENTE, PARADISO_TESTI in src/data/vita.js.
//
// API (game.paradiso):
//   apri()          async: entra (o, se chiuso, il cartello sulla porta)
//   catalogo()      async: il catalogo di Sandokan
//   reputazione()   reputazione in paese 0-100 (scende col tranvione, sale battendo bestie e boss leggendari)
// Eventi mandati: paradiso { id, prezzo, tranvione }
// Stato: s.flags.paradiso = { sera, reputazione, tranvione, visite, geometra, prive, cena, noStress, chiacchiere: { giorno, chi } }
//   prive: giorno in cui hai pagato l'ingresso · cena: giorno dell'ultima cena · noStress: ultimo giorno col bonus
import * as THREE from 'three';
import * as PIX from './pixel.js';
import * as SV from './sprite_vita.js';
import { BUILDINGS } from './map.js';
import { PARADISO as D, PARADISO_INTERNO, PARADISO_GENTE, PARADISO_TESTI as T, PAESANI, PRIVE_INTERNO, PRIVE_GENTE, PRIVE_TESTI as PT } from './data/vita.js';
import { ASPETTO } from './data/dialoghi.js';
import { pick, fill } from './racconto.js';
import { PRIVE_FILE, PRIVE_SPRITE } from './data/sprite_prive.js';

const H = 60;
// reputazione in paese per le vittorie leggendarie: un re delle bestie (src/bestie.js, una volta per re)
// e un boss nella sfida leggendaria dell'endgame (src/boss.js, a ogni vittoria)
export const REPUTAZIONE_LEGGENDA = { bestia: 10, boss: 5 };
// appuntamento finito bene (src/ragazze.js) e chiacchierate coi personaggi (src/png.js, src/bar.js):
// una chiacchierata conta la prima volta del giorno per ogni personaggio, al massimo chiacchieraMax al giorno
export const REPUTAZIONE_SOCIALE = { bacio: 1, guancia: 1, chiacchiera: 1, chiacchieraMax: 3 };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

export class Paradiso {
  constructor(game) {
    this.game = game;
    this.t = 0;
    this.gente = [];
    game.moduli.push(this);
  }
  get s() { return this.game.s; }
  get f() { return this.s.flags.paradiso; }

  init() {
    this.s.flags.paradiso ??= {};
    const f = this.f;
    f.reputazione ??= 50; f.visite ??= 0;
    const leggenda = (d, motivo) => {
      const prima = this.f.reputazione ?? 50, dopo = this.cambiaReputazione(d);
      if (dopo > prima) this.game.ui.toast(`🏘️ Reputazione in paese +${dopo - prima}: ${motivo}`, 'good');
    };
    this.game.on('bestiaSconfitta', () => leggenda(REPUTAZIONE_LEGGENDA.bestia, 'in paese non si parla d\'altro'));
    const S = REPUTAZIONE_SOCIALE;
    this.game.on('appuntamento', ({ esito }) => { if (S[esito] && esito !== 'chiacchiera') leggenda(S[esito], 'appuntamento andato bene'); });
    this.game.on('parlato', ({ png }) => {
      const c = (this.f.chiacchiere ??= {}), day = this.s.day;
      if (c.giorno !== day) { c.giorno = day; c.chi = []; }
      if (!png || c.chi.includes(png) || c.chi.length >= S.chiacchieraMax) return;
      c.chi.push(png); leggenda(S.chiacchiera, 'due chiacchiere in paese');
    });
    this.game.on('bossSconfitto', ({ leggenda: l }) => { if (l) leggenda(REPUTAZIONE_LEGGENDA.boss, 'hai battuto un boss leggendario'); });
    this.game.bersagli.push(() => this._bersaglio());
    // insegna al neon: alone rosa che lampeggia la sera
    const b = BUILDINGS.find(b => b.id === 'paradiso');
    if (b) {
      const W = this.game.world;
      const neon = new THREE.Sprite(new THREE.SpriteMaterial({ map: PIX.toTexture(SV.alone('255,80,200')), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 }));
      neon.scale.set(b.w * 0.9, 1.6, 1); neon.position.set(b.x0 + b.w / 2, (b.hMuro ?? b.h) - 0.5, b.z0 + b.d + 0.45);
      W.scene.add(neon); this.neon = neon;
      const porta = new THREE.Mesh(new THREE.PlaneGeometry(3, 2).rotateX(-Math.PI / 2),
        new THREE.MeshBasicMaterial({ map: PIX.toTexture(SV.alone('200,80,255')), transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }));
      porta.position.set(D.porta[0], 0.04, D.porta[1] + 0.6); W.scene.add(porta); this.porta = porta;
    }
    this._interno();
  }

  // ---------- L'interno ----------
  _interno() {
    const I = this.game.interni; if (!I?.registra) return;
    I.registra('paradiso', PARADISO_INTERNO);
    const W = this.game.world;
    const moreno = PAESANI.find(p => p.id === 'moreno')?.aspetto;
    for (const [id, p] of Object.entries(PARADISO_GENTE)) {
      const aspetto = p.aspetto || (id === 'geometra' ? ASPETTO.geometra : moreno);
      const key = 'par_' + id;
      PIX.CHARACTERS[key] ??= aspetto;
      const a = W.actor(PIX.characterFrames(key), { w: aspetto.w / 16 * 1.25, h: aspetto.h / 16 * 1.25, shadow: 0.35 });
      const w = I.mondo('paradiso', p.x, p.z);
      a.group.position.set(w.x, 0, w.z);
      this.gente.push({ id, key, a, ph: Math.random() * 6 });
    }
    const chi = id => ({ who: 'par_' + id, name: PARADISO_GENTE[id].nome });
    const dice = (id, text, choices) => this.game.ui.dialog([{ ...chi(id), text, choices }]);
    const g = this.game, s = this.s;
    I.aggancia('paradiso:catalogo', () => this.catalogo());
    I.aggancia('paradiso:bancone', () => dice('lola', pick(T.bancone.saluto), [
      ...T.bancone.ordini.map(o => ({ label: o.label, disabled: s.money < o.prezzo, fn: () => {
        s.money -= o.prezzo; s.stress = clamp(s.stress + o.stress, 0, 100); s.tired = clamp(s.tired + (o.stanchezza || 0), 0, 100); s.minutes += 20;
        if (o.xp) g._xp(o.xp);
        g.audio.sfx('eat'); return [{ ...chi('lola'), text: o.testo }];
      } })),
      { label: 'Niente, grazie', fn: null },
    ]));
    I.aggancia('paradiso:divano', () => dice('commendatore', pick(T.commendatore)));
    I.aggancia('paradiso:moreno', () => dice('moreno', pick(T.moreno)));
    I.aggancia('paradiso:geometra', () => {
      if (this.f.geometra === s.day) return dice('geometra', T.geometra.dopo);
      this.f.geometra = s.day; s.money += T.geometra.soldi; g.audio.sfx('coin');
      return dice('geometra', `${T.geometra.primo} (+${T.geometra.soldi}€)`);
    });
    I.aggancia('paradiso:pista', () => {
      const P = T.pista;
      s.stress = clamp(s.stress + P.stress, 0, 100); s.tired = clamp(s.tired + P.stanchezza, 0, 100); s.minutes += 15; g._xp(P.xp);
      g.actT = 0.6; g.actName = 'attack'; g.audio.sfx('level');
      return g.ui.dialog([{ name: 'Pista da ballo', text: P.testo }]);
    });
    I.aggancia('paradiso:jukebox', () => I.jukebox({ testo: T.jukebox.testo, dopo: () => { s.stress = clamp(s.stress - 3, 0, 100); } }));
    I.aggancia('paradiso:prive', () => this._portaPrive());
    this._prive();
  }

  // ---------- Il privé ----------
  _prive() {
    const I = this.game.interni, W = this.game.world;
    I.registra('paradiso_prive', PRIVE_INTERNO);
    for (const [id, p] of Object.entries(PRIVE_GENTE)) {
      const key = 'par_' + id;
      PIX.CHARACTERS[key] ??= p.aspetto;
      const a = W.actor(PIX.characterFrames(key), { w: p.aspetto.w / 16 * 1.25, h: p.aspetto.h / 16 * 1.25, shadow: 0.35 });
      const w = I.mondo('paradiso_prive', p.x, p.z);
      a.group.position.set(w.x, 0, w.z);
      this.gente.push({ id, key, a, ph: Math.random() * 6, balla: id === 'natasha', w });
      I.aggancia('paradiso_prive:' + id, () => this._ragazza(id));
    }
    this._spriteRagazze();
    I.aggancia('paradiso_prive:esci', async () => {
      await this._passa('paradiso', { x: 15.5, z: 1.4 });
      this.game.ui.toast(PT.esci);
    });
  }

  // i disegni delle ragazze (assets/sprites/prive.png, tools/taglia_prive.py): più pose, che si alternano.
  // Finché non sono caricati restano gli sprite ricolorati dei PRIVE_GENTE.
  _spriteRagazze() {
    const img = new Image();
    img.onload = () => {
      const W = this.game.world;
      for (const p of this.gente) {
        const pose = Object.keys(PRIVE_SPRITE).filter(n => n.startsWith(p.id + '_')).sort().map(n => PRIVE_SPRITE[n]);
        if (!pose.length) continue;
        const cw = Math.max(...pose.map(q => q[2])), ch = Math.max(...pose.map(q => q[3]));
        const tele = pose.map(([x, y, w, h]) => {
          const c = document.createElement('canvas'); c.width = cw; c.height = ch;
          c.getContext('2d').drawImage(img, x, y, w, h, Math.round((cw - w) / 2), ch - h, w, h);
          return c;
        });
        // ritratto nei dialoghi: dalla posa da ferma
        const sola = document.createElement('canvas'); sola.width = pose[0][2]; sola.height = pose[0][3];
        sola.getContext('2d').drawImage(img, pose[0][0], pose[0][1], pose[0][2], pose[0][3], 0, 0, pose[0][2], pose[0][3]);
        PIX.registraSprite('prive_' + p.id, sola, 1, p.key);
        const asp = PIX.CHARACTERS[p.key];
        if (asp) { asp.sprite = 'prive_' + p.id; delete asp.ricolora; delete asp._h0; }
        const h = 23 / 16 * 1.3;
        const a = W.actor(tele, { w: h * cw / ch, h, shadow: 0.35 });
        a.group.position.copy(p.a.group.position);
        p.a.remove(); p.a = a; p.pose = tele.length;
      }
    };
    img.onerror = () => {};
    img.src = PRIVE_FILE;
  }

  async _portaPrive() {
    const g = this.game, s = this.s, f = this.f;
    const san = (text, choices) => ({ who: 'par_sandokan', name: 'Sandokan, il buttafuori', text, choices });
    let entra = f.prive === s.day;
    if (entra) await g.ui.dialog([san(PT.giaPagato)]);
    else await g.ui.dialog([san(PT.porta, [
      { label: PT.paga, disabled: s.money < PT.prezzo, fn: () => {
        s.money -= PT.prezzo; f.prive = s.day; entra = true; g.audio.sfx('coin');
        return [san(PT.pagato)];
      } },
      { label: s.money < PT.prezzo ? `${PT.lascia} (non hai 100€)` : PT.lascia, fn: s.money < PT.prezzo ? () => [san(PT.pocoSoldi)] : null },
    ])]);
    if (!entra) return;
    await this._passa('paradiso_prive', PRIVE_INTERNO.entrata);
    g.ui.toast(pick(PT.entrata));
  }

  // da una stanza all'altra del Welcome senza uscire in strada (la porta di fuori resta quella del Welcome)
  async _passa(id, pos) {
    const g = this.game, I = g.interni;
    if (!I?.attivo || g.locked) return;
    const fuori = I.fuori;
    g.locked = true;
    await g.ui.fade(true);
    I._chiudi();
    await I.entra(id, { ripristino: true, pos, fuori });
    await g.ui.fade(false);
    g.locked = false;
  }

  _ragazza(id) {
    const g = this.game, s = this.s, R = PRIVE_GENTE[id];
    const lei = (text, choices) => ({ who: 'par_' + id, name: R.nome, text, choices });
    const menu = text => lei(text, [
      { label: PT.scelte.chiacchiera, fn: () => { s.minutes += 10; s.stress = clamp(s.stress - 2, 0, 100); return [menu(pick(R.chiacchiere))]; } },
      { label: PT.scelte.complimento, fn: () => [lei(R.complimenti.domanda, R.complimenti.risposte.map(r => ({
        label: r.t, fn: () => {
          s.stress = clamp(s.stress + r.stress, 0, 100); s.minutes += 10;
          g.audio.sfx(r.stress < 0 ? 'coin' : 'bad');
          return [menu(`${r.r}\n\nStress ${r.stress < 0 ? '−' : '+'}${Math.abs(r.stress)}`)];
        } })))] },
      { label: `${PT.scelte.cena} (${this._prezzoCena(id)}€)`, fn: () => this._cena(id, lei) },
      { label: PT.scelte.ciao, fn: null },
    ]);
    return g.ui.dialog([menu(pick(R.saluti))]);
  }

  _prezzoCena(id) {
    const c = D.catalogo.find(c => c.id === id);
    return PRIVE_GENTE[id].cena.prezzo + (c?.prezzo || 0);
  }

  _cena(id, lei) {
    const g = this.game, s = this.s, f = this.f, R = PRIVE_GENTE[id];
    const c = D.catalogo.find(c => c.id === id) || { prezzo: 0, xp: 0 };
    const v = { nome: R.nome, dove: R.cena.dove, cena: R.cena.prezzo, prestazione: c.prezzo, prezzo: R.cena.prezzo + c.prezzo };
    if (f.cena === s.day) return [lei(PT.cenaGia)];
    if (s.money < v.prezzo) return [lei(fill(PT.cenaPoveri, v))];
    return [{ name: 'Privé', text: fill(PT.cenaDomanda, v), choices: [
      { label: fill(PT.cenaSi, v), fn: () => {
        s.money -= v.prezzo; s.minutes += 150; f.cena = s.day; f.sera = s.day; f.visite = (f.visite || 0) + 1;
        f.noStress = s.day + 1; s.stress = 0; this._stressFermo = 0;
        if (c.vita) s.health = clamp(s.health + c.vita, 0, s.maxHealth);
        g._xp(PT.xpCena + (c.xp || 0));
        g.audio.sfx('level');
        g.emit('paradiso', { id, prezzo: v.prezzo, tranvione: false, cena: true });
        return [
          ...R.cena.testi.map(t => ({ name: `A cena con ${R.nome}`, text: t })),
          { name: 'Night Welcome', text: PT.dopocena },
          lei(fill(PT.conto, v)),
          { name: 'Night Welcome', text: `${PT.bonus}\n\nPagati ${v.prezzo}€ · +${PT.xpCena + (c.xp || 0)} XP${c.vita ? ` · Vita +${c.vita}` : ''}` },
        ];
      } },
      { label: PT.cenaNo, fn: () => [lei(pick(R.saluti))] },
    ] }];
  }

  reputazione() { return this.f.reputazione; }
  // altri pezzi del gioco la fanno salire o scendere (es. src/derisione.js); restituisce il nuovo valore
  cambiaReputazione(d) { const f = this.f; f.reputazione = clamp((f.reputazione ?? 50) + d, 0, 100); return f.reputazione; }
  _ora() { return (this.s.minutes / H); }
  _aperto() { const h = this._ora(); return h >= D.apertura[0] && h < D.apertura[1]; }

  animate(dt) {
    this.t += dt;
    // la gente dentro si muove un po' (respira, balla)
    for (const p of this.gente) if (p.pose) p.a.setFrame(p.balla ? Math.floor(this.t * 0.8 + p.ph) % p.pose : Math.sin(this.t * 0.9 + p.ph) > 0.5 ? 1 : 0);
    else p.a.setFrame((Math.sin(this.t * (p.id === 'moreno' || p.balla ? 4 : 1.2) + p.ph) > 0.6 ? 1 : 0) + (p.id === 'commendatore' || p.id === 'geometra' ? 3 : 0));
    if (!this.neon) return;
    const nf = this.game.vita?.notte() ?? (this._ora() >= 20 ? 1 : 0);
    const flick = this._aperto() ? (Math.sin(this.t * 9) > -0.85 ? 1 : 0.2) : 0.25;
    this.neon.material.opacity = nf * 0.85 * flick;
    this.porta.material.opacity = this._aperto() ? nf * 0.5 : 0;
  }

  // a mezzanotte il Welcome chiude: Sandokan ti accompagna fuori (anche dal privé)
  update() {
    const I = this.game.interni;
    this._noStress();
    if (I?.attivo && (I.edificio === 'paradiso' || I.edificio === 'paradiso_prive') && !this._aperto() && !this._fuori) {
      this._fuori = true;
      this.game.ui.toast('Sandokan: «Si chiude, campione. Fuori.»');
      I.esci().finally(() => { this._fuori = false; });
    }
  }

  // il bonus della cena: fino a domani sera lo stress può scendere ma non salire
  noStress() { return this.f.noStress != null && this.s.day <= this.f.noStress; }
  _noStress() {
    const s = this.s;
    if (!this.noStress()) {
      if (this._stressFermo != null) { this._stressFermo = null; this.game.ui.toast(PT.bonusFinito); }
      return;
    }
    if (this._stressFermo == null || s.stress < this._stressFermo) this._stressFermo = s.stress;
    if (s.stress > this._stressFermo) s.stress = this._stressFermo;
  }

  _bersaglio() {
    if (this.game.vehicles.driving) return null;
    const P = this.game.player.group.position;
    if (Math.hypot(P.x - D.porta[0], P.z - D.porta[1]) > 1.3) return null;
    return { label: this._aperto() ? 'Entra al Night Welcome' : 'Night Welcome (apre alle 20)', fn: () => this.apri() };
  }

  async apri() {
    const g = this.game;
    if (!this._aperto()) return g.ui.dialog([{ name: 'Night Welcome', text: pick(D.chiuso) }]);
    if (g.interni?.defs?.paradiso) {
      await g.interni.entra('paradiso', { fuori: { x: D.porta[0], z: D.porta[1] + 0.8 } });
      g.ui.toast(pick(T.entrata));
      return;
    }
    return this.catalogo();   // senza interni: il catalogo direttamente alla porta
  }

  async catalogo() {
    const g = this.game, s = this.s, f = this.f;
    const pag = (text, choices) => ({ who: 'par_sandokan', name: 'Sandokan, il buttafuori', text, choices });
    if (f.sera === s.day) return g.ui.dialog([pag(D.giaFatto)]);
    const minimo = Math.min(...D.catalogo.map(c => c.prezzo));
    if (s.money < minimo) return g.ui.dialog([pag(D.troppoPovero)]);
    const catalogo = (text) => pag(text, [
      ...D.catalogo.map(c => ({
        label: `💋 ${c.nome} · ${c.prezzo}€ (stress −${c.stress}, +${c.xp} XP)`,
        disabled: s.money < c.prezzo,
        fn: () => [pag(`${c.nome}. ${c.desc}${c.battute?.length ? ` Dal divanetto: ${pick(c.battute)}` : ''}`, [
          { label: `${D.conferma} (${c.prezzo}€)`, fn: () => this._serata(c, pag) },
          { label: D.indietro, fn: () => [catalogo('Il catalogo, di nuovo. Le pagine si attaccano un po\'.')] },
        ])],
      })),
      { label: 'Chiudi il catalogo (e fai finta di niente)', fn: null },
    ]);
    await g.ui.dialog([catalogo(pick(D.benvenuto))]);
  }

  _serata(c, pag) {
    const g = this.game, s = this.s, f = this.f, TR = D.tranvione;
    s.money -= c.prezzo; s.minutes += 60; f.sera = s.day; f.visite++;
    g.audio.sfx('coin');
    if (Math.random() < TR.probabilita) {
      // il tranvione: via tutti i soldi e la reputazione
      const persi = s.money;
      s.money = 0;
      s.stress = clamp(s.stress + TR.stress, 0, 100);
      f.reputazione = clamp(f.reputazione - TR.reputazione, 0, 100);
      f.tranvione = s.day;
      if (g.bar?.cambiaRispetto) g.bar.cambiaRispetto(-g.bar.rispetto());
      g.ui.shake(); g.audio.sfx('bad');
      g.emit('paradiso', { id: c.id, prezzo: c.prezzo, tranvione: true });
      return [
        { name: 'Night Welcome', text: c.esito },
        { name: 'Night Welcome', text: `${pick(TR.testi)}\n\nPersi: ${c.prezzo + persi}€ · Rispetto al bar: 0 · Reputazione in paese −${TR.reputazione} · Stress +${TR.stress}` },
      ];
    }
    s.stress = clamp(s.stress - c.stress, 0, 100);
    if (c.vita) s.health = clamp(s.health + c.vita, 0, s.maxHealth);
    g._xp(c.xp);
    g.audio.sfx('level');
    g.emit('paradiso', { id: c.id, prezzo: c.prezzo, tranvione: false });
    return [
      { name: 'Night Welcome', text: c.esito },
      { name: 'Night Welcome', text: `${pick(D.uscita)}\n\nStress −${c.stress} · +${c.xp} XP${c.vita ? ` · Vita +${c.vita}` : ''}` },
    ];
  }
}
