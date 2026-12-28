(function () {
  'use strict';
  var EN = 80, liste = [], sonuc = [], sira = 0, damga = '', mesgul = false, fotolar = {}, fotoZ = 0, SAYFA = 'Ürün Seçici';   // istekler bu sayfanın gizli hücrelerinden geçer
  var $ = function (i) { return document.getElementById(i); };
  function durum(m, tur) { $('durum').textContent = m; $('durum').className = tur || ''; $('durum').title = m; }
  function el(t, c, m) { var e = document.createElement(t); if (c) e.className = c; if (m != null) e.textContent = m; return e; }
  function sayi(s) { return Number(String(s).trim().replace(',', '.')); }
  function bekle(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

  /* ---------- arama ---------- */
  function ciz() {
    var f = document.createDocumentFragment();
    sonuc.slice(0, EN).forEach(function (u, i) {
      var li = el('li', i === sira ? 'sec' : '');
      li.appendChild(el('div', 'marka', u.marka));
      li.appendChild(el('div', 'ad', u.marka && u.ad.indexOf(u.marka) === 0 ? u.ad.slice(u.marka.length).trim() : u.ad));
      li.appendChild(el('div', 'fiyat', u.fiyat));
      var s = el('div', 'stok', u.ted + (u.stok ? ' · ' + u.stok : '')); s.title = s.textContent; li.appendChild(s);
      var b = el('button', '', 'Ekle'); b.onclick = function (e) { e.stopPropagation(); sec(i); ekle('E'); }; li.appendChild(b);
      li.onclick = function () { sec(i); $('q').focus(); }; li.ondblclick = function () { sec(i); ekle('E'); };
      f.appendChild(li);
    });
    $('liste').replaceChildren(f); $('sol').scrollTop = 0; goster();
  }
  function sec(i) {
    var li = $('liste').children; if (!li.length) return;
    if (li[sira]) li[sira].className = '';
    sira = Math.max(0, Math.min(i, li.length - 1)); li[sira].className = 'sec'; li[sira].scrollIntoView({ block: 'nearest' }); goster();
  }
  function ara() {
    var t = performance.now(), l = $('marka').value ? liste.filter(function (u) { return u.marka === $('marka').value; }) : liste;
    var r = NilsisAra.bul(l, $('q').value, { stok: $('stok').checked, ted: $('ted').value });
    sonuc = r.liste; sira = 0; ciz();
    durum(sonuc.length + ' ürün' + (r.gizli ? ', ' + r.gizli + ' stoksuz gizli' : '') + (sonuc.length > EN ? ' (ilk ' + EN + ')' : '') + (r.not ? ' · ' + r.not : '') + ' · ' + Math.max(1, Math.round(performance.now() - t)) + ' ms');
  }

  /* ---------- seçilen ürün ---------- */
  function goster() {
    var u = sonuc[sira]; $('ekle').disabled = !u; $('bol').disabled = !(u && u.pm > 1 && u.ab);
    $('uFiyat').textContent = u ? (/^[0-9]/.test(u.fiyat) ? 'Alış ' : '') + u.fiyat : ''; $('uAd').textContent = u ? u.ad : 'Soldan bir ürün seç.';
    var a = $('uAlt'); a.textContent = '';
    if (u) {
      a.textContent = [u.model, u.ted, u.stok ? 'stok ' + u.stok : ''].filter(Boolean).join(' · ');
      if (u.pm > 1 && u.ab) { a.appendChild(el('br')); a.appendChild(el('b', '', u.pm + ' ' + u.ab + ' kutu fiyatıdır.')); }
      if (u.uyari) { a.appendChild(el('br')); a.appendChild(el('b', '', u.uyari)); }
    }
    clearTimeout(fotoZ); var f = $('foto');
    if (!u || !u.foto) { f.textContent = u ? 'Bu ürünün fotoğrafı yok' : 'Fotoğraf'; return; }
    if (fotolar[u.no]) { resim(fotolar[u.no]); return; }
    f.textContent = 'Fotoğraf geliyor…'; fotoZ = setTimeout(function () { fotoAl(u); }, 250);
  }
  function resim(b) { var i = new Image(); i.alt = ''; i.src = 'data:image/jpeg;base64,' + b; $('foto').replaceChildren(i); }
  async function fotoAl(u) {
    if (mesgul) { fotoZ = setTimeout(function () { if (sonuc[sira] === u) fotoAl(u); }, 400); return; }
    var c = await iste('F', u.no, '', true).catch(function () { return null; });
    var tamam = c && c.veri;
    if (tamam) fotolar[u.no] = c.veri;
    if (sonuc[sira] !== u) return;
    if (tamam) resim(c.veri); else $('foto').textContent = 'Fotoğraf alınamadı';
  }

  /* ---------- dosyanın makrosuna istek: AA2'ye yazılır, cevap AB2'ye gelir ---------- */
  async function iste(tur, a, b, sessiz) {
    if (mesgul) return null;
    mesgul = true;
    try {
      return await Excel.run(async function (c) {
        var w = c.workbook.worksheets.getItem(SAYFA), k = w.getRange('AA2'), cv = w.getRange('AB2'), no = String(Date.now() % 1e9), d = new Date();
        k.values = [[[tur, no, d.getHours() * 3600 + d.getMinutes() * 60 + d.getSeconds(), a, b].join('|')]]; await c.sync();
        for (var i = 0; i < 14; i++) {
          await bekle(i ? 600 : 450);   // sık sorulursa Excel makroyu uyandırmaya fırsat bulamıyor
          cv.load('values'); await c.sync();
          var s = String(cv.values[0][0]); if (s.indexOf(no + '|') !== 0) continue;
          s = s.slice(no.length + 1);
          if (tur !== 'F') return { mesaj: s, iyi: s.charCodeAt(0) === 10003 };
          var n = Number(s) || 0; if (!n) return { veri: '' };
          var v = w.getRange('AD2:AD' + (1 + n)); v.load('values'); await c.sync();
          return { veri: v.values.map(function (r) { return r[0]; }).join('') };
        }
        k.values = [['']]; await c.sync(); return { mesaj: 'Olmadı: dosyanın makroları açık değil ya da Excel meşgul.', iyi: false };
      });
    } catch (e) { return { mesaj: 'Olmadı: ' + e.message, iyi: false }; }
    finally { mesgul = false; }
  }
  async function hazirOl() { for (var i = 0; mesgul && i < 40; i++) await bekle(150); return !mesgul; }
  async function ekle(tur) {
    var u = sonuc[sira]; if (!u) return;
    var m = sayi($('mik').value); if (!(m > 0)) { durum('Miktar 0’dan büyük olmalı.', 'kotu'); $('mik').focus(); return; }
    clearTimeout(fotoZ); durum('Ekleniyor…'); if (!await hazirOl()) return;
    var c = await iste(tur, m, u.satir);
    if (c && c.iyi) { durum('✓ Eklendi (' + String(m).replace('.', ',') + '): ' + u.ad, 'iyi'); $('mik').value = '1'; await teklif(); } else durum(c ? c.mesaj : 'Excel meşgul.', 'kotu');
    $('q').focus(); $('q').select(); if (u.foto && !fotolar[u.no]) goster();
  }
  async function kalemIs(tur, k, m) {
    durum(tur === 'S' ? 'Siliniyor…' : 'Miktar değişiyor…'); if (!await hazirOl()) return;
    var c = await iste(tur, k.satir + (tur === 'M' ? ':' + m : ''), k.ad);
    durum(c ? c.mesaj : 'Excel meşgul.', c && c.iyi ? 'iyi' : 'kotu'); await teklif();
  }

  /* ---------- tekliftekiler ---------- */
  async function teklif() {
    await Excel.run(async function (c) {
      var ad = c.workbook.names, b = ad.getItem('mlBaslik').getRange(), s = ad.getItem('mlSon').getRange();
      b.load('rowIndex'); s.load('rowIndex'); await c.sync();
      var w = b.worksheet, r1 = b.rowIndex + 2, r2 = s.rowIndex, g = w.getRange('B' + r1 + ':O' + r2), t = w.getRange('M19:M22');
      g.load('text,values'); t.load('text'); await c.sync();
      var l = []; g.text.forEach(function (r, i) { if (r[2]) l.push({ satir: r1 + i, no: r[0], ad: String(g.values[i][2]), mik: g.values[i][3], tutar: r[13] }); });
      kalemCiz(l, t.text.map(function (r) { return r[0].trim(); }).filter(Boolean).join('  +  '));
    });
  }
  function kalemCiz(l, top) {
    $('tBas').textContent = 'TEKLİFTEKİLER (' + l.length + ')'; $('tTop').textContent = top ? 'Satış, KDV hariç: ' + top : '';
    if (!l.length) { $('kalem').replaceChildren(el('li', 'bos', 'Teklifte ürün yok.')); return; }
    var f = document.createDocumentFragment();
    l.forEach(function (k) {
      var li = el('li'), a = el('div', 'kad', (k.no ? k.no + '. ' : '') + k.ad); a.title = k.ad; li.appendChild(a);
      var i = el('input', 'kutu'); i.value = String(k.mik).replace('.', ','); i.inputMode = 'decimal'; i.setAttribute('aria-label', 'Miktar');
      i.onfocus = function () { i.select(); };
      i.onkeydown = function (e) { if (e.key === 'Enter') i.blur(); else if (e.key === 'Escape') { i.value = String(k.mik).replace('.', ','); i.blur(); } };
      i.onblur = function () { var m = sayi(i.value); if (String(i.value).trim() === '' || !isFinite(m) || m < 0) { i.value = String(k.mik).replace('.', ','); return; } if (m === Number(k.mik)) return; if (m === 0) kalemIs('S', k); else kalemIs('M', k, m); };
      li.appendChild(i); li.appendChild(el('div', 'tutar', k.tutar));
      var x = el('button', '', '×'); x.title = 'Tekliften sil'; x.setAttribute('aria-label', 'Tekliften sil'); x.onclick = function () { kalemIs('S', k); }; li.appendChild(x);
      f.appendChild(li);
    });
    $('kalem').replaceChildren(f);
  }

  /* ---------- ürün listesi ---------- */
  function doldur(id, ilk, adlar) { var t = $(id), e = t.value; t.replaceChildren(new Option(ilk, '')); adlar.forEach(function (a) { t.add(new Option(a, a)); }); t.value = e; }
  async function yukle() {
    var yeni = await Excel.run(async function (c) {
      var w = c.workbook.worksheets.getItemOrNullObject('Ayarlar');
      await c.sync(); if (w.isNullObject) throw new Error('Bu dosya NİLSİS teklif dosyası değil.');
      var b = w.getRange('AG97:AG98'); b.load('values'); await c.sync();
      var d = String(b.values[0][0]), n = Number(b.values[1][0]) || 0; if (!n) throw new Error('Ürün listesi boş.');
      if (d === damga && liste.length) return false;
      var v = w.getRange('AF131:AJ' + (130 + n)); v.load('values'); await c.sync();
      liste = NilsisAra.kur(v.values); damga = d; return true;
    });
    if (!yeni) return;
    var tek = function (k) { return Array.from(new Set(liste.map(function (u) { return u[k]; }).filter(Boolean))).sort(function (a, b) { return a.localeCompare(b, 'tr'); }); };
    doldur('ted', 'Tüm tedarikçiler', tek('ted')); doldur('marka', 'Tüm markalar', tek('marka')); ara();
  }

  Office.onReady(function (i) {
    if (!i || i.host !== Office.HostType.Excel) { $('kapali').hidden = false; return; }
    $('ekran').hidden = false;
    ['stok', 'ted', 'marka'].forEach(function (k) { $(k).onchange = ara; }); $('q').oninput = ara;
    $('q').onkeydown = function (e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); sec(sira + 1); } else if (e.key === 'ArrowUp') { e.preventDefault(); sec(sira - 1); }
      else if (e.key === 'Enter') { e.preventDefault(); ekle('E'); } else if (e.key === 'Escape') { $('q').value = ''; ara(); }
    };
    $('mik').onfocus = function () { this.select(); }; $('mik').onkeydown = function (e) { if (e.key === 'Enter') { e.preventDefault(); ekle('E'); } };
    $('ekle').onclick = function () { ekle('E'); }; $('bol').onclick = function () { ekle('B'); };
    var tazele = function () { if (mesgul) return; yukle().then(teklif).catch(function (e) { durum(e.message, 'kotu'); }); };
    window.addEventListener('focus', tazele); tazele(); $('q').focus();
    Excel.run(async function (c) { c.workbook.worksheets.onActivated.add(async function () { tazele(); }); await c.sync(); }).catch(function () {});
  });
})();
