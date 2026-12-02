// Interfaccia: barre, orologio, missione, dialoghi stile JRPG, menu e notifiche.
import { portrait } from './pixel.js';

const $ = id => document.getElementById(id);
const MODO_KEY = 'garonio-avvisi';

export class UI {
  constructor(audio) {
    this.audio = audio;
    this.queue = null;      // dialogo in corso
    this.typing = null;
    this.modal = null;      // finestra a tutto schermo aperta (es. il menu di Garonio): ha un metodo key(code)
    // avvisi: 'importanti' (fissi solo quelli importanti, gli altri spariscono da soli) | 'tutti' (tutti fissi) | 'tempo'
    try { this.modoAvvisi = localStorage.getItem(MODO_KEY) || 'importanti'; } catch { this.modoAvvisi = 'importanti'; }
  }

  setModoAvvisi(m) { this.modoAvvisi = m; try { localStorage.setItem(MODO_KEY, m); } catch { } }

  // un avviso è importante se avverte di un guaio (rosso) o riguarda il Gigante, le missioni, il telefono, i mezzi a secco
  _importante(text, kind) {
    if (kind === 'importante') return true;
    if (/^Stress [+−-]\d+$/.test(text)) return false;
    if (kind === 'bad') return true;
    return /SMS|[Cc]hiamata|[Mm]issione|Gigante|PAPÀ|Mister Mountain|❗|a secco|tanica/.test(text);
  }

  busy() { return !!this.queue || !!this.modal; }

  // Scrive nel DOM solo se il valore è cambiato: su telefono riscrivere tutto a ogni fotogramma costa batteria.
  _set(id, prop, val) {
    const c = (this._hud ??= {}), k = id + prop;
    if (c[k] === val) return;
    c[k] = val;
    const el = $(id);
    if (prop === 'text') el.textContent = val;
    else if (prop === 'html') { const rb = el.querySelector(':scope > .rid-btn'); el.innerHTML = val; if (rb) el.appendChild(rb); } // tiene il pulsantino "riduci"
    else el.style[prop] = val;
  }

  hud(s, mission) {
    const hh = String(Math.floor(s.minutes / 60) % 24).padStart(2, '0');
    const mm = String(Math.floor(s.minutes % 60 / 10) * 10).padStart(2, '0');
    this._set('ora', 'text', `${hh}:${mm}`);
    this._set('giorno', 'text', `Giorno ${s.day}`);
    this._set('money', 'text', `€ ${Math.floor(s.money)}`);
    this._set('level', 'text', `Lv ${s.level}`);   // l'esperienza si guarda nella scheda di Garonio (menu J)
    for (const k of ['health', 'stress', 'tired']) {
      const max = k === 'health' ? (s.maxHealth || 100) : 100;
      const raw = Math.max(0, Math.min(max, s[k])), v = raw / max * 100;
      this._set('bar-' + k, 'width', v.toFixed(1) + '%');
      const danger = k === 'health' ? v < 25 : v > 80;
      if (this._hud['d' + k] !== danger) { this._hud['d' + k] = danger; $('bar-' + k).parentElement.parentElement.classList.toggle('danger', danger); }
      this._set('val-' + k, 'text', String(Math.round(raw)));
    }
    this._missioni(s, mission);
  }

  // ---------- Pannello missioni (pulsante 📋 della barra, tasto K) ----------
  // Si apre e si chiude a piacere; quando cambia qualcosa e il pannello è chiuso, sul pulsante compare un «!».
  get missioniAperte() {
    if (this._mAperte === undefined) { try { this._mAperte = localStorage.getItem('garonio-missioni') === '1'; } catch { this._mAperte = false; } }
    return this._mAperte;
  }
  apriMissioni(on = !this.missioniAperte) {
    this._mAperte = on;
    try { localStorage.setItem('garonio-missioni', on ? '1' : '0'); } catch { }
    $('mission').hidden = !on;
    $('btn-missioni')?.classList.toggle('on', on);
    if (on) this._badgeMissioni(false);
    this._mT = 0;
  }
  _badgeMissioni(on) {
    for (const b of document.querySelectorAll('#btn-missioni .qb-badge, #btn-ventaglio .qb-badge')) if (b.hidden === on) b.hidden = !on;
  }

  _missioni(s, mission) {
    const esc = t => String(t).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
    // lo slot missioni accanto alla stagione: gli ordini del Gigante, o la missione fissata dal registro (📌 nel menu J)
    const ora = performance.now(), giro = ora - (this._mT || 0) >= 400;   // i lavoretti si guardano un paio di volte al secondo
    if (giro) { this._mT = ora; this._lavori = (this.lavori?.() || []); }
    const lavori = this._lavori || [];
    const fissa = s.missioneFissa && lavori.find(q => q.id === s.missioneFissa);
    const o = $('ordini');
    if (o) {
      let html, ok = false, ko = false;
      if (fissa) {
        const st = fissa.stato === 'pronta' ? '💰 da ritirare' : fissa.n > 1 ? `${Math.min(fissa.progresso, fissa.n)}/${fissa.n}` : 'in corso';
        html = `<span class="or-t">📌 ${esc(fissa.def.titolo)}</span><em>${st}</em>`; ok = fissa.stato === 'pronta';
      } else if (mission) {
        const dl = `${String(Math.floor(mission.deadline / 60)).padStart(2, '0')}:00`;
        const st = mission.done ? '✅ fatta' : mission.failed ? '❌ fallita' : `${Math.min(mission.progress, mission.n)}/${mission.n} · entro le ${dl}`;
        html = `<span class="or-t">📋 ${esc(mission.text)}</span><em>${st}</em>`; ok = !!mission.done; ko = !!mission.failed;
      } else html = '<span class="or-t">😴 Oggi niente ordini</span><em>📌 fissa un lavoretto dal menu</em>';
      this._set('ordini', 'html', html);
      o.classList.toggle('done', ok);
      o.classList.toggle('failed', ko);
    }
    if (!giro) return;
    // un «!» sul pulsante quando arriva un lavoretto nuovo o uno è pronto da ritirare
    const chiave = lavori.map(q => q.id + q.stato).join('|');
    if (this._mChiave !== undefined && chiave !== this._mChiave && lavori.length && !this.missioniAperte) this._badgeMissioni(true);
    this._mChiave = chiave;
    const m = $('mission');
    if (m.hidden === this.missioniAperte) { m.hidden = !this.missioniAperte; $('btn-missioni')?.classList.toggle('on', this.missioniAperte); }
    if (!this.missioniAperte) return;
    let html = `<b>Lavoretti (${lavori.length})</b>`;
    if (!lavori.length) html += '<div class="ms-riga"><em>Cerca chi ha il ❗ sopra la testa.</em></div>';
    for (const q of lavori.slice(0, 5)) {
      const st = q.stato === 'pronta' ? '💰 da ritirare' : q.n > 1 ? `${Math.min(q.progresso, q.n)}/${q.n}` : '';
      html += `<div class="ms-riga${q.stato === 'pronta' ? ' ok' : ''}"><span>${q.def.truffaldina ? '🤫' : '❗'} ${esc(q.def.titolo)}</span>${st ? `<em>${st}</em>` : ''}</div>`;
    }
    if (lavori.length > 5) html += `<div class="ms-riga"><em>…e altri ${lavori.length - 5}</em></div>`;
    html += '<button type="button" class="ms-tutti">📓 Tutti i lavori</button>';
    this._set('mission', 'html', html);
  }

  prompt(text) {
    const p = $('prompt');
    if (text) { p.textContent = text; p.hidden = false; } else p.hidden = true;
  }

  // Avvisi: restano a schermo finché il giocatore non li chiude (tocco sull'avviso o ✕), così da telefono
  // non se ne perde nessuno. Solo i «float» piccoli (+1 uovo, attrezzo alzato...) spariscono da soli.
  toast(text, kind = '') {
    try { this.onToast?.(text, kind); } catch {} // il diario degli avvisi (menu di Garonio) li tiene da parte
    const box = $('toasts');
    const tutti = [...box.querySelectorAll(':scope > .toast:not(.out)')];
    if (kind === 'small') {
      const last = tutti[tutti.length - 1];
      if (last && last.dataset.testo === text) return;
      const t = document.createElement('div');
      t.className = 'toast small'; t.textContent = text; t.dataset.testo = text;
      box.appendChild(t);
      setTimeout(() => t.classList.add('out'), 2600);
      setTimeout(() => { t.remove(); this._tuttiAvvisi(); }, 3200);
      return;
    }
    // lo stesso avviso ancora aperto (anche se cambiano solo i numeri, es. «3 perse oggi»): niente doppione,
    // si aggiorna il testo e sale il contatore
    const chiave = text.replace(/[\d.,]+/g, '#');
    const uguale = tutti.find(t => t.dataset.chiave === chiave && t.classList.contains('fisso'));
    if (uguale) {
      const n = (+uguale.dataset.n || 1) + 1; uguale.dataset.n = n;
      uguale.dataset.testo = text; uguale.querySelector('.toast-t').textContent = text;
      uguale.querySelector('.toast-n').textContent = `×${n}`;
      box.appendChild(uguale); uguale.classList.remove('nuovo'); void uguale.offsetWidth; uguale.classList.add('nuovo');
      return;
    }
    // al massimo 12 aperti: i più vecchi restano comunque nel diario degli avvisi (menu J)
    const fissi = tutti.filter(t => t.classList.contains('fisso'));
    for (let i = 0; i <= fissi.length - 12; i++) fissi[i].remove();
    const t = document.createElement('div');
    t.className = 'toast fisso nuovo ' + kind; t.dataset.testo = text; t.dataset.chiave = chiave;
    // gli avvisi non importanti (o tutti, in modalità «a tempo») spariscono da soli dopo qualche secondo
    const fisso = this.modoAvvisi === 'tutti' || (this.modoAvvisi === 'importanti' && this._importante(text, kind));
    if (!fisso) {
      t.classList.add('tempo');
      setTimeout(() => { if (!t.isConnected) return; t.classList.add('out'); setTimeout(() => { t.remove(); this._tuttiAvvisi(); }, 500); }, 5000);
    }
    const testo = document.createElement('span'); testo.className = 'toast-t'; testo.textContent = text;
    const n = document.createElement('b'); n.className = 'toast-n';
    const x = document.createElement('button'); x.className = 'toast-x'; x.type = 'button'; x.textContent = '✕'; x.setAttribute('aria-label', 'Chiudi avviso');
    t.append(testo, n, x);
    const chiudi = e => {
      e.preventDefault(); e.stopPropagation();
      if (document.body.classList.contains('sposta')) return;   // si sta spostando il pannello degli avvisi
      t.classList.add('out'); setTimeout(() => { t.remove(); this._tuttiAvvisi(); }, 300);
    };
    t.addEventListener('pointerdown', chiudi);
    box.appendChild(t);
    this._tuttiAvvisi();
  }

  // con due o più avvisi aperti compare «Chiudi tutti»
  _tuttiAvvisi() {
    const box = $('toasts');
    const n = box.querySelectorAll(':scope > .toast.fisso:not(.out)').length;
    let b = box.querySelector(':scope > .toast-tutti');
    if (n < 2) { b?.remove(); return; }
    if (!b) {
      b = document.createElement('button'); b.type = 'button'; b.className = 'toast-tutti';
      b.addEventListener('pointerdown', e => {
        e.preventDefault(); e.stopPropagation();
        if (document.body.classList.contains('sposta')) return;
        box.querySelectorAll(':scope > .toast.fisso').forEach(t => t.remove()); b.remove();
      });
    }
    b.textContent = `✕ Chiudi tutti (${n})`;
    box.prepend(b);
  }

  float(text) { this.toast(text, 'small'); }

  // pages: [{ who:'gigante'|'mountain'|..., name, text, choices:[{label, fn}] }]
  dialog(pages) {
    return new Promise(resolve => {
      this.queue = { pages: [...pages], resolve, sel: 0 };
      $('dialog').hidden = false;
      this._show();
    });
  }

  _show() {
    const q = this.queue;
    const p = q.pages[0];
    $('dlg-name').textContent = p.name || '';
    const img = $('dlg-portrait');
    if (p.who) { img.src = portrait(p.who); img.hidden = false; } else img.hidden = true;
    $('dialog').classList.toggle('angry', p.who === 'mountain');
    const box = $('dlg-text');
    const full = p.text;
    let i = 0;
    clearInterval(this.typing);
    box.textContent = '';
    this.typing = setInterval(() => {
      i += 2; box.textContent = full.slice(0, i);
      if (i >= full.length) { clearInterval(this.typing); this.typing = null; this._choices(); }
    }, 16);
    $('dlg-choices').innerHTML = '';
    $('dlg-next').hidden = true;
  }

  _choices() {
    const q = this.queue; if (!q) return;
    const p = q.pages[0];
    const wrap = $('dlg-choices');
    wrap.innerHTML = '';
    if (p.choices) {
      q.sel = 0;
      p.choices.forEach((c, i) => {
        const b = document.createElement('button');
        b.textContent = c.label;
        if (c.disabled) b.classList.add('disabled');
        b.onclick = e => { e.stopPropagation(); q.sel = i; this._pick(); };
        wrap.appendChild(b);
      });
      this._mark();
    } else $('dlg-next').hidden = false;
  }

  _mark() {
    [...$('dlg-choices').children].forEach((b, i) => { b.classList.toggle('sel', i === this.queue.sel); if (i === this.queue.sel) b.scrollIntoView?.({ block: 'nearest' }); });
  }

  _pick() {
    const q = this.queue; const p = q.pages[0];
    const c = p.choices[q.sel];
    if (c.disabled) { this.audio.sfx('bad'); return; }
    this.audio.sfx('blip');
    let more = null;
    // se la scelta va in errore il dialogo si chiude lo stesso: altrimenti resta "occupato" e Garonio non si muove più
    try { more = c.fn ? c.fn() : null; } catch (e) { console.error('[dialogo]', e); window.__garonio?.game?.segnalaErrore?.('dialogo', e); }
    q.pages.shift();
    if (Array.isArray(more)) q.pages.unshift(...more);
    this._advanceOrClose();
  }

  _advanceOrClose() {
    const q = this.queue;
    if (q.pages.length) this._show();
    else { $('dialog').hidden = true; this.queue = null; q.resolve(); }
  }

  // input da tastiera/touch mentre il dialogo è aperto
  key(k) {
    const q = this.queue; if (!q) return false;
    const p = q.pages[0];
    if (this.typing) { // completa subito il testo
      clearInterval(this.typing); this.typing = null;
      $('dlg-text').textContent = p.text; this._choices(); return true;
    }
    if (p.choices) {
      if (k === 'up') { q.sel = (q.sel + p.choices.length - 1) % p.choices.length; this._mark(); this.audio.sfx('blip'); }
      else if (k === 'down') { q.sel = (q.sel + 1) % p.choices.length; this._mark(); this.audio.sfx('blip'); }
      else if (k === 'ok') this._pick();
      return true;
    }
    if (k === 'ok') { this.audio.sfx('blip'); q.pages.shift(); this._advanceOrClose(); }
    return true;
  }

  fade(on) { $('fade').classList.toggle('on', on); return new Promise(r => setTimeout(r, 600)); }

  shake() { const c = $('game'); c.classList.remove('shake'); void c.offsetWidth; c.classList.add('shake'); }
}
