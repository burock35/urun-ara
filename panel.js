(function () {
  'use strict';
  var EN = 60, liste = [], sonuc = [], sira = 0, damga = '', mesgul = false;
  var $ = function (i) { return document.getElementById(i); };
  function durum(m, tur) { $('durum').textContent = m; $('durum').className = tur || ''; }
  function el(t, c, m) { var e = document.createElement(t); if (c) e.className = c; if (m != null) e.textContent = m; return e; }

  function ciz() {
    var ul = $('liste'), f = document.createDocumentFragment();
    sonuc.slice(0, EN).forEach(function (u, i) {
      var li = el('li', i === sira ? 'sec' : ''), ad = el('div', 'ad');
      if (u.marka && u.ad.indexOf(u.marka) === 0) { ad.appendChild(el('b', '', u.marka)); ad.appendChild(document.createTextNode(u.ad.slice(u.marka.length))); } else ad.textContent = u.ad;
      li.appendChild(ad); li.appendChild(el('div', 'fiyat', (/^[0-9]/.test(u.fiyat) ? 'Alış ' : '') + u.fiyat));
      li.appendChild(el('div', 'alt', u.ted + (u.stok ? ' · stok ' + u.stok : '')));
      var b = el('button', '', 'Ekle'); b.onclick = function (e) { e.stopPropagation(); sec(i); ekle(); }; li.appendChild(b);
      li.onclick = function () { sec(i); $('q').focus(); }; li.ondblclick = function () { sec(i); ekle(); };
      f.appendChild(li);
    });
    ul.replaceChildren(f); ul.scrollTop = 0;
  }
  function sec(i) {
    var li = $('liste').children; if (!li.length) return;
    if (li[sira]) li[sira].className = '';
    sira = Math.max(0, Math.min(i, li.length - 1)); li[sira].className = 'sec'; li[sira].scrollIntoView({ block: 'nearest' });
  }
  function ara() {
    var t = performance.now(), r = NilsisAra.bul(liste, $('q').value, { stok: $('stok').checked, ted: $('ted').value });
    sonuc = r.liste; sira = 0; ciz();
    var ms = Math.max(1, Math.round(performance.now() - t));
    durum(sonuc.length + ' ürün' + (r.gizli ? ', ' + r.gizli + ' stoksuz gizli' : '') + (sonuc.length > EN ? ' (ilk ' + EN + ')' : '') + (r.not ? ' · ' + r.not : '') + ' · ' + ms + ' ms');
  }
  async function yukle() {
    var yeni = await Excel.run(async function (c) {
      var w = c.workbook.worksheets.getItemOrNullObject('Ayarlar'), b;
      await c.sync();
      if (w.isNullObject) throw new Error('Bu dosya NİLSİS teklif dosyası değil.');
      b = w.getRange('AG97:AG98'); b.load('values'); await c.sync();
      var d = String(b.values[0][0]), n = Number(b.values[1][0]) || 0;
      if (!n) throw new Error('Ürün listesi boş. Ürün Seçici sayfasını bir kez açın.');
      if (d === damga && liste.length) return false;
      var v = w.getRange('AF131:AJ' + (130 + n)); v.load('values'); await c.sync();
      liste = NilsisAra.kur(v.values); damga = d; return true;
    });
    if (!yeni) return;   // liste değişmediyse ekrana dokunma: tıklanan düğme altından kaymasın
    var t = $('ted'), eski = t.value, adlar = Array.from(new Set(liste.map(function (u) { return u.ted; }).filter(Boolean))).sort();
    t.replaceChildren(new Option('Tüm tedarikçiler', '')); adlar.forEach(function (a) { t.add(new Option(a, a)); }); t.value = eski;
    ara();
  }
  // Ürün, Ürün Seçici'nin arama kutusuna yazılır; ekleme işini dosyanın kendi makrosu yapar
  async function ekle() {
    var u = sonuc[sira]; if (!u || mesgul) return;
    var m = Number(String($('mik').value).replace(',', '.')); if (!(m > 0)) { durum('Miktar 0’dan büyük olmalı.', 'kotu'); $('mik').focus(); return; }
    mesgul = true; durum('Ekleniyor…');
    try {
      var son = await Excel.run(async function (c) {
        var w = c.workbook.worksheets.getItem('Ürün Seçici'), k = w.getRange('C6'), b = w.getRange('B7');
        w.getRange('K6').values = [[m]]; b.load('values'); await c.sync();
        k.values = [[u.satir]]; await c.sync();
        for (var i = 0; i < 20; i++) {
          await new Promise(function (r) { setTimeout(r, 150); });
          k.load('values'); b.load('values'); await c.sync();
          if (k.values[0][0] === '') return String(b.values[0][0]);
        }
        return '';
      });
      if (son) { durum(son, son.charCodeAt(0) === 10003 ? 'iyi' : 'kotu'); $('mik').value = '1'; }
      else durum('Eklenmedi: dosyanın makroları açık değil ya da Excel meşgul.', 'kotu');
    } catch (e) { durum('Eklenemedi: ' + e.message, 'kotu'); }
    mesgul = false; $('q').focus(); $('q').select();
  }

  async function deney() {
    var o = [], bekle = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
    await Excel.run(async function (c) {
      var w = c.workbook.worksheets.getItem('Ürün Seçici'), r = w.getRange('AA2:AB3');
      async function oku(ad) { r.load('values'); await c.sync(); o.push(ad + ': ' + JSON.stringify(r.values)); }
      await oku('once'); w.getRange('AA2').values = [['D' + Date.now()]]; await c.sync(); await oku('hemen'); await bekle(700); await oku('0.7sn'); await bekle(3000); await oku('3.7sn');
    }).catch(function (e) { o.push('HATA ' + e.message); });
    durum(o.join(' || '));
  }

  Office.onReady(function (i) {
    window.deney = deney;
    if (!i || i.host !== Office.HostType.Excel) { $('kapali').style.display = 'block'; return; }
    $('ust').hidden = false;
    $('q').oninput = ara; $('stok').onchange = ara; $('ted').onchange = ara;
    $('q').onkeydown = function (e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); sec(sira + 1); } else if (e.key === 'ArrowUp') { e.preventDefault(); sec(sira - 1); }
      else if (e.key === 'Enter') { e.preventDefault(); if ($('q').value === '#deney') deney(); else ekle(); } else if (e.key === 'Escape') { $('q').value = ''; ara(); }
    };
    $('mik').onkeydown = function (e) { if (e.key === 'Enter') { e.preventDefault(); ekle(); } };
    window.addEventListener('focus', function () { if (!mesgul) yukle().catch(function () {}); });
    $('q').focus();
    yukle().catch(function (e) { durum(e.message, 'kotu'); });
  });
})();
