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
  // İstek Ürün Seçici!AA2'ye yazılır; ekleme işini dosyanın kendi makrosu yapar ve AB2'ye cevap yazar
  async function ekle() {
    var u = sonuc[sira]; if (!u || mesgul) return;
    var m = Number(String($('mik').value).replace(',', '.')); if (!(m > 0)) { durum('Miktar 0’dan büyük olmalı.', 'kotu'); $('mik').focus(); return; }
    mesgul = true; durum('Ekleniyor…');
    try {
      var no = String(Date.now() % 1e9), son = await Excel.run(async function (c) {
        var w = c.workbook.worksheets.getItem('Ürün Seçici'), k = w.getRange('AA2'), f = w.getRange('AA3'), b = w.getRange('AB2');
        f.load('formulas'); await c.sync();
        if (String(f.formulas[0][0]).charAt(0) !== '=') return 'Panelden eklemek için dosyanın yeni sürümü (v5.7.8 ya da sonrası) gerekli.';
        var d = new Date(), sn = d.getHours() * 3600 + d.getMinutes() * 60 + d.getSeconds();
        k.values = [['E|' + no + '|' + sn + '|' + m + '|' + u.satir]]; await c.sync();
        for (var i = 0; i < 12; i++) {
          // sık sorulursa Excel dosyanın makrosunu uyandırmaya fırsat bulamıyor
          await new Promise(function (r) { setTimeout(r, i ? 700 : 500); });
          b.load('values'); await c.sync();
          var s = String(b.values[0][0]);
          if (s.indexOf(no + '|') === 0) return s.slice(no.length + 1);
        }
        k.values = [['']]; await c.sync(); return '';
      });
      if (son) { var iyi = son.charCodeAt(0) === 10003; durum(iyi ? '✓ Eklendi (' + String(m).replace('.', ',') + '): ' + u.ad : son, iyi ? 'iyi' : 'kotu'); $('durum').title = son; if (iyi) $('mik').value = '1'; }
      else durum('Eklenmedi: dosyanın makroları açık değil ya da Excel meşgul.', 'kotu');
    } catch (e) { durum('Eklenemedi: ' + e.message, 'kotu'); }
    mesgul = false; $('q').focus(); $('q').select();
  }

  Office.onReady(function (i) {
    if (!i || i.host !== Office.HostType.Excel) { $('kapali').style.display = 'block'; return; }
    $('ust').hidden = false;
    $('q').oninput = ara; $('stok').onchange = ara; $('ted').onchange = ara;
    $('q').onkeydown = function (e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); sec(sira + 1); } else if (e.key === 'ArrowUp') { e.preventDefault(); sec(sira - 1); }
      else if (e.key === 'Enter') { e.preventDefault(); ekle(); } else if (e.key === 'Escape') { $('q').value = ''; ara(); }
    };
    $('mik').onfocus = function () { this.select(); };
    $('mik').onkeydown = function (e) { if (e.key === 'Enter') { e.preventDefault(); ekle(); } };
    window.addEventListener('focus', function () { if (!mesgul) yukle().catch(function () {}); });
    $('q').focus();
    yukle().catch(function (e) { durum(e.message, 'kotu'); });
  });
})();
