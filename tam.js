(function () {
  'use strict';
  var EN = 80, liste = [], sonuc = [], sira = 0, damga = '', mesgul = false, fotolar = {}, fotoZ = 0, sirada = 0, SAYFA = 'Ürün Seçici';   // istekler bu sayfanın gizli hücrelerinden geçer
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
    var r = NilsisAra.bul(l, $('q').value, { stok: $('stok').value, ted: $('ted').value });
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
    $('uOz').textContent = u ? NilsisAra.ozellik(u) : '';
    clearTimeout(fotoZ); var f = $('foto');
    if (!u || !u.foto) { f.textContent = u ? 'Bu ürünün fotoğrafı yok' : 'Fotoğraf'; return; }
    if (fotolar[u.no]) { resim(fotolar[u.no]); return; }
    f.textContent = 'Fotoğraf geliyor…'; fotoZ = setTimeout(function () { fotoAl(u); }, 250);
  }
  function resim(b) { var i = new Image(); i.alt = ''; i.src = 'data:image/jpeg;base64,' + b; $('foto').replaceChildren(i); }
  async function fotoAl(u) {
    if (mesgul) { fotoZ = setTimeout(function () { if (sonuc[sira] === u) fotoAl(u); }, 400); return; }
    var c = await iste('F', u.no, '').catch(function () { return null; });
    var tamam = c && c.veri;
    if (tamam) fotolar[u.no] = c.veri;
    if (sonuc[sira] !== u) return;
    if (c && c.birak) { fotoZ = setTimeout(function () { if (sonuc[sira] === u) fotoAl(u); }, 900); return; }
    if (tamam) resim(c.veri); else $('foto').textContent = 'Fotoğraf alınamadı';
  }

  /* ---------- dosyanın makrosuna istek: AA2'ye yazılır, cevap AB2'ye gelir ---------- */
  // Excel bazen bir okumaya hiç cevap vermiyor: her adım ayrı ve süreli, cevapsız kalan okuma bırakılıp yenisi yapılır
  function sureli(ms, is) {
    return new Promise(function (tamam, olmadi) {
      var z = setTimeout(function () { olmadi(new Error('SURE')); }, ms);
      Excel.run(is).then(function (v) { clearTimeout(z); tamam(v); }, function (e) { clearTimeout(z); olmadi(e); });
    });
  }
  async function iste(tur, a, b) {
    if (mesgul) return null;
    mesgul = true;
    var no = String(Date.now() % 1e9), t0 = Date.now(), d = new Date(), asili = 0;
    try {
      await sureli(6000, async function (c) {
        c.workbook.worksheets.getItem(SAYFA).getRange('AA2').values = [[[tur, no, d.getHours() * 3600 + d.getMinutes() * 60 + d.getSeconds(), a, b].join('|')]]; await c.sync();
      }).catch(function (e) { if (e.message !== 'SURE') throw e; asili++; });
      for (var i = 0; Date.now() - t0 < 14000; i++) {
        if (tur === 'F' && sirada) return { veri: '', birak: true };   // ekleme fotoğrafı beklemez
        await bekle(i ? 600 : 450);   // sık sorulursa Excel makroyu uyandırmaya fırsat bulamıyor
        var r = await sureli(2500, async function (c) {
          var w = c.workbook.worksheets.getItem(SAYFA), v = w.getRange('AB2:AD5'); v.load('values'); await c.sync(); return v.values;
        }).catch(function (e) { if (e.message !== 'SURE') throw e; asili++; return null; });
        if (!r) continue;
        var s = String(r[0][0]); if (s.indexOf(no + '|') !== 0) continue;
        s = s.slice(no.length + 1); if (window.console) console.log(tur, Date.now() - t0, 'ms', asili);
        if (tur !== 'F') return { mesaj: s, iyi: s.charCodeAt(0) === 10003 };
        return { veri: r.slice(0, Number(s) || 0).map(function (x) { return x[2]; }).join('') };
      }
      await sureli(2500, async function (c) { c.workbook.worksheets.getItem(SAYFA).getRange('AA2').values = [['']]; await c.sync(); }).catch(function () {});
      return { mesaj: asili ? 'Olmadı: Excel cevap vermedi. Yeniden deneyin.' : 'Olmadı: dosyanın makroları açık değil ya da Excel meşgul.', iyi: false };
    } catch (e) { return { mesaj: 'Olmadı: ' + e.message, iyi: false }; }
    finally { mesgul = false; }
  }
  async function hazirOl() { sirada++; for (var i = 0; mesgul && i < 120; i++) await bekle(150); sirada--; if (mesgul) durum('Excel meşgul, yeniden deneyin.', 'kotu'); return !mesgul; }
  async function ekle(tur) {
    var u = sonuc[sira]; if (!u) return;
    var m = sayi($('mik').value); if (!(m > 0)) { durum('Miktar 0’dan büyük olmalı.', 'kotu'); $('mik').focus(); return; }
    clearTimeout(fotoZ); durum('Ekleniyor…'); if (!await hazirOl()) return;
    var c = await iste(tur, m, u.satir);
    if (c && c.iyi) { durum('✓ Eklendi (' + String(m).replace('.', ',') + '): ' + u.ad, 'iyi'); $('mik').value = '1'; } else durum(c ? c.mesaj : 'Excel meşgul.', 'kotu');
    await teklif().catch(function () {});
    $('q').focus(); $('q').select(); if (u.foto && !fotolar[u.no]) goster();
  }
  async function kalemIs(tur, k, m) {
    durum(tur === 'S' ? 'Siliniyor…' : 'Miktar değişiyor…'); if (!await hazirOl()) return;
    var c = await iste(tur, k.satir + (tur === 'M' ? ':' + m : ''), k.ad);
    durum(c ? c.mesaj : 'Excel meşgul.', c && c.iyi ? 'iyi' : 'kotu'); await teklif().catch(function () {});
  }

  /* ---------- tekliftekiler ---------- */
  async function teklif() {
    await sureli(5000, async function (c) {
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
    var yeni = await sureli(20000, async function (c) {
      var w = c.workbook.worksheets.getItemOrNullObject('Ayarlar');
      await c.sync(); if (w.isNullObject) throw new Error('Bu dosya NİLSİS teklif dosyası değil.');
      var b = w.getRange('AG97:AG98'), y = w.getRange('AH98'); b.load('values'); y.load('values'); await c.sync();
      var z = 1 + (Number(y.values[0][0]) || 0) * 0.08; document.body.style.zoom = z; $('ekran').style.height = (100 / z) + 'vh';   // A+ / A-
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
      if (e.key === 'Escape') e.stopPropagation();
      if (e.key === 'ArrowDown') { e.preventDefault(); sec(sira + 1); } else if (e.key === 'ArrowUp') { e.preventDefault(); sec(sira - 1); }
      else if (e.key === 'Enter') { e.preventDefault(); ekle('E'); } else if (e.key === 'Escape') { e.preventDefault(); $('q').value = ''; ara(); }
    };
    $('mik').onfocus = function () { this.select(); }; $('mik').onkeydown = function (e) { if (e.key === 'Enter') { e.preventDefault(); ekle('E'); } };
    $('ekle').onclick = function () { ekle('E'); }; $('bol').onclick = function () { ekle('B'); };
    var tazele = function () { if (mesgul) return; yukle().then(teklif).catch(function (e) { durum(e.message === 'SURE' ? 'Excel cevap vermedi, yeniden deniyorum…' : e.message, 'kotu'); if (e.message === 'SURE') setTimeout(tazele, 1500); }); };
    // sayfaya dönüp kutuya tıklayınca eski arama seçilir, yazılan onun üstüne geçer
    var gelis = 0; window.addEventListener('focus', function () { gelis = Date.now(); });
    $('q').addEventListener('mouseup', function () { if (Date.now() - gelis < 600 || this.dataset.sec !== '1') { this.select(); this.dataset.sec = '1'; } });
    $('q').addEventListener('input', function () { this.dataset.sec = '1'; }); $('q').addEventListener('blur', function () { this.dataset.sec = ''; });
    window.addEventListener('focus', tazele); tazele(); $('q').focus();
    Excel.run(async function (c) { c.workbook.worksheets.onActivated.add(async function () { tazele(); }); await c.sync(); }).catch(function () {});
  });
})();
