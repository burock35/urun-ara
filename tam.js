// Ekranın kendisi de burada: Excel panel.html'i hafızada tuttuğu için değişen her şey bu dosyadadır
document.head.querySelectorAll('style').forEach(function (s) { s.remove(); });
document.head.appendChild(document.createElement('style')).textContent = "\n:root { --zemin:#0f1f2a; --kart:#14303f; --bar:#081620; --cizgi:#24404f; --yazi:#eef3f6; --soluk:#9fb3c0; --bakir:#d95f26; --bakirAcik:#ffb48f; --yesil:#4fd18b; --dugme:#1e6b4b; }\n* { box-sizing:border-box; }\nhtml,body { height:100%; margin:0; }\nbody { background:var(--zemin); color:var(--yazi); font:13px/1.35 -apple-system,\"Helvetica Neue\",Arial,sans-serif; overflow:hidden; }\n[hidden] { display:none !important; }\ninput,select,button { font:inherit; }\nbutton { border:0; border-radius:5px; background:#35505f; color:#fff; padding:7px 12px; font-weight:600; cursor:pointer; }\nbutton:disabled { opacity:.45; cursor:default; }\nbutton:focus-visible,input:focus-visible,select:focus-visible { outline:2px solid var(--bakir); outline-offset:1px; }\n#ekran { height:100%; display:grid; grid-template-columns:minmax(0,1fr) minmax(330px,34%); grid-template-rows:auto minmax(0,1fr); }\nheader { grid-column:1/-1; background:var(--bar); border-bottom:2px solid var(--bakir); padding:10px 14px; display:flex; gap:10px 14px; align-items:center; flex-wrap:wrap; }\n#q { flex:1 1 340px; min-width:0; padding:10px 14px; font-size:18px; border:2px solid var(--cizgi); border-radius:6px; background:#fff; color:#0b1a23; }\n#q:focus { outline:none; border-color:var(--bakir); }\nheader label { display:flex; gap:6px; align-items:center; white-space:nowrap; }\nselect,.kutu { background:#fff; color:#0b1a23; border:1px solid var(--cizgi); border-radius:4px; padding:7px 8px; }\n#durum { flex:1 1 100%; height:18px; line-height:18px; color:var(--soluk); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }\n#durum.iyi { color:var(--yesil); } #durum.kotu { color:#ff9c7a; }\n#sol { overflow-y:auto; border-right:1px solid var(--cizgi); }\n#liste { list-style:none; margin:0; padding:0; }\n#liste li { display:grid; grid-template-columns:104px minmax(0,1fr) 112px 128px 66px; gap:10px; align-items:center; padding:6px 14px; border-bottom:1px solid var(--cizgi); cursor:pointer; }\n#liste li:hover { background:#122735; }\n#liste li.sec { background:var(--kart); box-shadow:inset 4px 0 0 var(--bakir); }\n.marka { color:var(--bakirAcik); font-weight:600; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }\n.ad { overflow-wrap:anywhere; }\n.fiyat { color:var(--yesil); font-weight:700; text-align:right; white-space:nowrap; font-variant-numeric:tabular-nums; }\n.stok { color:var(--soluk); font-size:12px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }\n#liste button { background:var(--dugme); padding:5px 10px; font-size:12px; }\n#sag { display:flex; flex-direction:column; min-height:0; }\n#urun { padding:12px 14px; border-bottom:1px solid var(--cizgi); display:grid; grid-template-columns:148px minmax(0,1fr); gap:6px 14px; }\n#foto { grid-row:1/4; width:148px; height:148px; background:#fff; border-radius:6px; display:flex; align-items:center; justify-content:center; color:#5d717e; text-align:center; font-size:12px; overflow:hidden; }\n#foto img { max-width:100%; max-height:100%; }\n#uFiyat { font-size:22px; font-weight:700; color:var(--yesil); }\n#uAd { font-weight:600; max-height:72px; overflow-y:auto; }\n#uOz { grid-column:1/-1; font-size:12px; line-height:1.45; color:#d5e2ea; } #uOz:empty { display:none; }\n#uAlt { color:var(--soluk); font-size:12px; } #uAlt b { color:#ffcc5c; font-weight:600; }\n.is { grid-column:1/-1; display:flex; gap:8px; align-items:center; margin-top:4px; }\n.is .kutu { width:72px; text-align:right; }\n#ekle { background:var(--dugme); flex:1; padding:10px; } #bol { background:var(--bakir); flex:1; padding:10px; }\n#teklif { flex:1; min-height:0; display:flex; flex-direction:column; }\n#teklif h2 { font-size:12px; margin:0; padding:9px 14px; background:var(--bar); display:flex; justify-content:space-between; gap:10px; }\n#kalem { flex:1; overflow-y:auto; list-style:none; margin:0; padding:0; }\n#kalem li { display:grid; grid-template-columns:minmax(0,1fr) 62px 96px 28px; gap:8px; align-items:center; padding:5px 10px 5px 14px; border-bottom:1px solid var(--cizgi); }\n#kalem li.yeni { animation:parla 2.5s ease-out; } @keyframes parla { 0%,40% { background:#1e6b4b; } }\n#kalem .kutu { padding:4px 6px; width:62px; text-align:right; }\n#kalem .tutar { text-align:right; white-space:nowrap; font-variant-numeric:tabular-nums; }\n#kalem button { background:transparent; color:#ff9c7a; padding:2px 6px; font-size:16px; line-height:1; }\n.kad { display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; }\n.bos { padding:18px 14px; color:var(--soluk); }\n#kapali { height:100%; display:flex; align-items:center; justify-content:center; color:var(--soluk); font-size:15px; }\n@media (max-width:820px) {\n  #ekran { grid-template-columns:minmax(0,1fr); grid-template-rows:auto minmax(0,1fr) minmax(0,1fr); }\n  #sol { border-right:0; border-bottom:2px solid var(--bakir); }\n  #liste li { grid-template-columns:minmax(0,1fr) auto; gap:2px 10px; } #liste .marka,#liste .stok,#liste button { display:none; }\n  #urun { grid-template-columns:96px minmax(0,1fr); } #foto { width:96px; height:96px; }\n}\n";
document.body.innerHTML = "\n<div id=\"ekran\" hidden>\n  <header>\n    <input id=\"q\" type=\"search\" autocomplete=\"off\" autocorrect=\"off\" autocapitalize=\"off\" spellcheck=\"false\" placeholder=\"Ürün, marka ya da model yaz\" aria-label=\"Ürün ara\">\n    <select id=\"marka\" aria-label=\"Marka\"><option value=\"\">Tüm markalar</option></select>\n    <select id=\"ted\" aria-label=\"Tedarikçi\"><option value=\"\">Tüm tedarikçiler</option></select>\n    <select id=\"stok\" aria-label=\"Stok\"><option value=\"var\">Stokta olan</option><option value=\"izmir\">İzmir + Ergen</option><option value=\"\">Stoksuzlar da</option></select>\n    <div id=\"durum\" role=\"status\">Ürün listesi okunuyor…</div>\n  </header>\n  <div id=\"sol\"><ul id=\"liste\"></ul></div>\n  <div id=\"sag\">\n    <section id=\"urun\">\n      <div id=\"foto\">Fotoğraf</div>\n      <div id=\"uFiyat\"></div>\n      <div id=\"uAd\">Soldan bir ürün seç.</div>\n      <div id=\"uAlt\"></div>\n      <div id=\"uOz\"></div>\n      <div class=\"is\">\n        <label>Miktar <input id=\"mik\" class=\"kutu\" inputmode=\"decimal\" value=\"1\"></label>\n        <button id=\"ekle\" disabled>Teklife Ekle</button>\n        <button id=\"bol\" disabled title=\"Kutu ya da rulo fiyatını metreye, adede böler\">Bölerek Ekle</button>\n      </div>\n    </section>\n    <section id=\"teklif\">\n      <h2><span id=\"tBas\">TEKLİFTEKİLER</span><span id=\"tTop\"></span></h2>\n      <ul id=\"kalem\"></ul>\n    </section>\n  </div>\n</div>\n<div id=\"kapali\" hidden>Bu sayfa yalnız Excel'de çalışır.</div>\n";
(function () {
  'use strict';
  var EN = 80, liste = [], sonuc = [], sira = 0, damga = '', mesgul = false, fotolar = {}, fotoZ = 0, sirada = 0, SAYFA = 'Ürün Seçici';   // istekler bu sayfanın gizli hücrelerinden geçer
  var $ = function (i) { return document.getElementById(i); };
  function durum(m, tur) { $('durum').textContent = m; $('durum').className = tur || ''; $('durum').title = m; }
  function el(t, c, m) { var e = document.createElement(t); if (c) e.className = c; if (m != null) e.textContent = m; return e; }
  function sayi(s) { return Number(String(s).trim().replace(',', '.')); }
  // Hücre yazısındaki döviz işareti güvenilmez (koşullu biçimi göstermiyor, dolara ₺ yazıyor): sayı ve döviz ayrı okunur
  var ISARET = { TL: '₺', USD: '$', EUR: '€', GBP: '£' };
  function para(v, dv) { return typeof v === 'number' && isFinite(v) ? v.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' ' + (ISARET[dv] || dv || '₺') : ''; }
  // kutuya tıklanınca içi seçili kalır: yazılan sayı eskisinin yanına değil yerine geçer
  function secili(k) { var y = false; k.addEventListener('focus', function () { y = true; k.select(); }); k.addEventListener('mouseup', function (e) { if (y) { e.preventDefault(); k.select(); } y = false; }); k.addEventListener('keydown', function () { y = false; }); window.addEventListener('focus', function () { if (document.activeElement === k) y = true; }); }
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
  var eksik = '';   // aranan kelimelerden biri hiçbir üründe yoksa Enter eklemez (yanlış ürün girmesin)
  function ara() {
    var t = performance.now(), l = $('marka').value ? liste.filter(function (u) { return u.marka === $('marka').value; }) : liste;
    var r = NilsisAra.bul(l, $('q').value, { stok: $('stok').value, ted: $('ted').value });
    sonuc = r.liste; sira = 0; eksik = / yok(,|$)/.test(r.not || '') ? r.not : ''; ciz();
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
  // Aynı anda iki okuma yapılınca Excel ikisini de askıda bırakabiliyor: hepsi tek sıradan geçer
  var kuyruk = Promise.resolve();
  function sureli(ms, is) { var p = kuyruk.then(function () { return yap(ms, is); }); kuyruk = p.catch(function () {}); return p; }
  function yap(ms, is) {
    return new Promise(function (tamam, olmadi) {
      var z = setTimeout(function () { olmadi(new Error('SURE')); }, ms);
      Excel.run(is).then(function (v) { clearTimeout(z); tamam(v); }, function (e) { clearTimeout(z); olmadi(e); });
    });
  }
  var geciste = false;
  // Geçici sayfa ekleyip silmek Excel'i uyandıran tek sessiz yol (seçim, hesaplatma, ad ekleme uyandırmıyor; ölçüldü).
  // Klavye bir an ekrandan çıkabiliyor: bu yüzden yazmadan önce, açılışta ve Panel'e girişte yoklanır
  async function uyandir() {
    var odak = document.activeElement;
    geciste = true;
    try {
      await sureli(5000, async function (c) {
        var w = c.workbook.worksheets, e = w.getItemOrNullObject('zz_uyan'); await c.sync(); if (!e.isNullObject) e.delete();
        var y = w.add('zz_uyan'); await c.sync(); y.delete(); await c.sync();
      });
    } finally { setTimeout(function () { geciste = false; }, 800); window.focus(); if (odak && odak.focus) odak.focus(); }
  }
  async function yokla() {
    if (mesgul) return;
    mesgul = true;
    var hucre = function (c) { return c.workbook.worksheets.getItem(SAYFA).getRange('AA2'); };
    var bosMu = async function (kez) {
      for (var i = 0; i < kez; i++) {
        await bekle(450);
        var v = await sureli(2500, async function (c) { var h = hucre(c); h.load('values'); await c.sync(); return h.values[0][0]; }).catch(function () { return '?'; });
        if (v === '') return true;
      }
      return false;
    };
    try {
      var d = new Date();
      await sureli(4000, async function (c) { hucre(c).values = [['P|' + (Date.now() % 1e9) + '|' + (d.getHours() * 3600 + d.getMinutes() * 60 + d.getSeconds()) + '||']]; await c.sync(); });
      if (!await bosMu(2)) { await uyandir(); if (!await bosMu(3)) await sureli(2500, async function (c) { hucre(c).values = [['']]; await c.sync(); }); }
    } catch (e) { /* dosya meşgul: ilk istekte yeniden denenir */ }
    finally { mesgul = false; }
  }
  async function iste(tur, a, b) {
    if (mesgul) return null;
    mesgul = true;
    var no = String(Date.now() % 1e9), t0 = Date.now(), d = new Date(), asili = 0, durtme = 0;
    try {
      await sureli(6000, async function (c) {
        c.workbook.worksheets.getItem(SAYFA).getRange('AA2').values = [[[tur, no, d.getHours() * 3600 + d.getMinutes() * 60 + d.getSeconds(), a, b].join('|')]]; await c.sync();
      }).catch(function (e) { if (e.message !== 'SURE') throw e; asili++; });
      for (var i = 0; Date.now() - t0 < 14000; i++) {
        if (tur === 'F' && sirada) return { veri: '', birak: true };   // ekleme fotoğrafı beklemez
        await bekle(i ? 600 : 450);   // sık sorulursa Excel makroyu uyandırmaya fırsat bulamıyor
        var r = await sureli(2500, async function (c) {
          var w = c.workbook.worksheets.getItem(SAYFA), v = w.getRange('AA2:AD5'); v.load('values'); await c.sync(); return v.values;
        }).catch(function (e) { if (e.message !== 'SURE') throw e; asili++; return null; });
        if (!r || String(r[0][1]).indexOf(no + '|') !== 0) {
          // istek hâlâ duruyorsa makro uyanmamıştır (ör. Yeni Teklif'ten sonra Excel hesaplama olayını göndermiyor).
          // Ekrandan yapılan sayfa geçişi her durumda uyandırıyor ve sonraki istekler de kendiliğinden işliyor (ölçüldü)
          if (r && i > 0 && durtme < 2 && String(r[0][0]).indexOf('|' + no + '|') > 0 && Date.now() - t0 > 1000 + 4000 * durtme) { durtme++; await uyandir().catch(function () {}); }
          continue;
        }
        var s = String(r[0][1]);
        s = s.slice(no.length + 1); if (window.console) console.log(tur, Date.now() - t0, 'ms', asili);
        if (tur !== 'F') return { mesaj: s, iyi: s.charCodeAt(0) === 10003 };
        return { veri: r.slice(0, Number(s) || 0).map(function (x) { return x[3]; }).join('') };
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
    clearTimeout(fotoZ); $('q').focus(); $('q').select(); durum('Ekleniyor…'); if (!await hazirOl()) return;
    var c = await iste(tur, m, u.satir);
    if (c && c.iyi) { durum('✓ Eklendi (' + String(m).replace('.', ',') + '): ' + u.ad, 'iyi'); $('mik').value = '1'; } else durum(c ? c.mesaj : 'Excel meşgul.', 'kotu');
    await teklif().catch(function () {});
    if (u.foto && !fotolar[u.no] && sonuc[sira] === u) goster();
  }
  async function kalemIs(tur, k, m) {
    sonCizim = '';
    durum(tur === 'S' ? 'Siliniyor…' : 'Miktar değişiyor…'); if (!await hazirOl()) return;
    var c = await iste(tur, k.satir + (tur === 'M' ? ':' + m : ''), k.ad);
    durum(c ? c.mesaj : 'Excel meşgul.', c && c.iyi ? 'iyi' : 'kotu'); await teklif().catch(function () {});
  }

  /* ---------- tekliftekiler ---------- */
  async function teklif() {
    await sureli(5000, async function (c) {
      var ad = c.workbook.names, b = ad.getItem('mlBaslik').getRange(), s = ad.getItem('mlSon').getRange();
      b.load('rowIndex'); s.load('rowIndex'); await c.sync();
      var w = b.worksheet, r1 = b.rowIndex + 2, r2 = s.rowIndex, g = w.getRange('B' + r1 + ':T' + r2), t = w.getRange('K19:M22');
      g.load('text,values'); t.load('values'); await c.sync();
      var l = []; g.text.forEach(function (r, i) { if (r[2]) l.push({ satir: r1 + i, no: r[0], ad: String(g.values[i][2]), mik: g.values[i][3], tutar: para(g.values[i][13], g.values[i][18]) }); });
      kalemCiz(l, t.values.map(function (r) { return para(r[2], r[0]); }).filter(Boolean).join('  +  '));
    });
  }
  // Yazılan kutu ekrandan silinirse tuşlar Excel sayfasına düşüyor: aynıysa yeniden çizilmez, kutudayken çizim kutudan çıkınca yapılır
  var sonCizim = '', bekleyenCizim = null, oncekiler = null;
  function kalemCiz(l, top) {
    var iz = JSON.stringify([l, top]); if (iz === sonCizim) { bekleyenCizim = null; return; }
    if ($('kalem').contains(document.activeElement) && document.activeElement.tagName === 'INPUT') { bekleyenCizim = [l, top]; return; }
    sonCizim = iz; bekleyenCizim = null;
    $('tBas').textContent = 'TEKLİFTEKİLER (' + l.length + ')'; $('tTop').textContent = top ? 'Satış, KDV hariç: ' + top : '';
    if (!l.length) { $('kalem').replaceChildren(el('li', 'bos', 'Teklifte ürün yok.')); return; }
    var f = document.createDocumentFragment();
    l.forEach(function (k) {
      var li = el('li'), a = el('div', 'kad', (k.no ? k.no + '. ' : '') + k.ad); a.title = k.ad; li.appendChild(a);
      var i = el('input', 'kutu'); i.value = String(k.mik).replace('.', ','); i.inputMode = 'decimal'; i.setAttribute('aria-label', 'Miktar');
      secili(i);
      i.onkeydown = function (e) { if (e.key === 'Enter' || e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); if (e.key === 'Escape') i.value = String(k.mik).replace('.', ','); $('q').focus(); } };
      i.onblur = function () { var m = sayi(i.value); if (String(i.value).trim() === '' || !isFinite(m) || m < 0) { i.value = String(k.mik).replace('.', ','); return; } if (m === Number(k.mik)) { setTimeout(function () { if (bekleyenCizim) kalemCiz(bekleyenCizim[0], bekleyenCizim[1]); }, 0); return; } if (m === 0) kalemIs('S', k); else kalemIs('M', k, m); };
      li.appendChild(i); li.appendChild(el('div', 'tutar', k.tutar));
      var x = el('button', '', '×'); x.title = 'Tekliften sil'; x.setAttribute('aria-label', 'Tekliften sil'); x.onclick = function () { $('q').focus(); kalemIs('S', k); }; li.appendChild(x);
      li.onclick = function (e) { if (e.target !== x && e.target !== i) i.focus(); };   // satırın her yeri miktar kutusunu açar
      f.appendChild(li);
    });
    var yer = $('kalem').scrollTop; $('kalem').replaceChildren(f); $('kalem').scrollTop = yer;
    // yeni eklenen kalem görünür yere gelir ve kısa süre parlar
    var on = oncekiler; oncekiler = l.map(function (k) { return k.ad; });
    if (on && l.length === on.length + 1) {
      var n = l.length - 1; for (var j = 0; j < on.length; j++) if (on[j] !== l[j].ad) { n = j; break; }
      var y = $('kalem').children[n]; if (y) { y.scrollIntoView({ block: 'nearest' }); y.className = 'yeni'; }
    }
  }

  /* ---------- ürün listesi ---------- */
  function doldur(id, ilk, adlar) { var t = $(id), e = t.value; t.replaceChildren(new Option(ilk, '')); adlar.forEach(function (a) { t.add(new Option(a, a)); }); t.value = e; }
  async function yukle() {
    var yeni = await sureli(liste.length ? 4000 : 9000, async function (c) {
      var w = c.workbook.worksheets.getItemOrNullObject('Ayarlar');
      await c.sync(); if (w.isNullObject) throw new Error('Bu dosya NİLSİS teklif dosyası değil.');
      var b = w.getRange('AG97:AG98'), y = w.getRange('AH98'); b.load('values'); y.load('values'); await c.sync();
      var z = 1 + (Number(y.values[0][0]) || 0) * 0.08; document.body.style.zoom = z; $('ekran').style.height = (100 / z) + 'vh';   // A+ / A-
      var d = String(b.values[0][0]), n = Number(b.values[1][0]) || 0; if (!n) throw new Error('Ürün listesi boş.');
      if (d === damga && liste.length) return null;
      var v = w.getRange('AF131:AJ' + (130 + n)); v.load('values'); await c.sync();
      return { d: d, v: v.values };
    });
    if (!yeni) { if ($('durum').className === 'kotu') ara(); return; }
    liste = NilsisAra.kur(yeni.v); damga = yeni.d;   // geç gelen okuma bırakılır, listeyi yalnız sonucu beklenen okuma kurar
    var tek = function (k) { return Array.from(new Set(liste.map(function (u) { return u[k]; }).filter(Boolean))).sort(function (a, b) { return a.localeCompare(b, 'tr'); }); };
    doldur('ted', 'Tüm tedarikçiler', tek('ted')); doldur('marka', 'Tüm markalar', tek('marka')); ara();
  }

  /* OLCUM-BAS */
  async function olc(k) {
    var W = function (c) { return c.workbook.worksheets; }, no = String(Date.now() % 1e9), t0 = Date.now(), out = [];
    mesgul = true;
    var bak = async function (sn) { var t = Date.now(); while (Date.now() - t < sn * 1000) { await bekle(500); var r = await sureli(2500, async function (c) { var v = W(c).getItem(SAYFA).getRange('AA2:AB3'); v.load('values'); await c.sync(); return v.values; }).catch(function (e) { return [[e.message, ''], ['', '']]; }); out.r = r; if (String(r[0][1]).indexOf(no) === 0) return true; } return false; };
    var d = new Date();
    try {
      await sureli(6000, async function (c) { W(c).getItem(SAYFA).getRange('AA2').values = [[['F', no, d.getHours() * 3600 + d.getMinutes() * 60 + d.getSeconds(), 1849, ''].join('|')]]; await c.sync(); });
      if (await bak(3)) { durum('OLCUM ' + k + ': kendiliginden uyandi ' + (Date.now() - t0), 'iyi'); return; }
      var t1 = Date.now();
      await sureli(6000, async function (c) {
        if (k === 1) W(c).getItem('Panel').getRange('B2').select();
        if (k === 2) { W(c).getItem('Ayarlar').activate(); await c.sync(); W(c).getItem('Panel').activate(); }
        if (k === 3) c.workbook.application.calculate('Full');
        if (k === 4) { var x = W(c).getItem(SAYFA).getRange('AA2'); x.load('values'); await c.sync(); x.values = x.values; }
        if (k === 5) { var y = W(c).add('zz_olcum'); await c.sync(); y.delete(); }
        if (k === 7) { W(c).getItem('Ayarlar').activate(); W(c).getItem('Panel').activate(); }
        if (k === 8) { c.workbook.names.add('zz_uyan', W(c).getItem(SAYFA).getRange('AA2')); await c.sync(); c.workbook.names.getItem('zz_uyan').delete(); }
        if (k === 9) { var f = W(c).getItem(SAYFA).getRange('AA3'); f.formulas = [['=PanelKapi(AA2)']]; }
        if (k === 10) W(c).getItem(SAYFA).calculate(true);
        if (k === 11) { c.workbook.application.calculationMode = 'Manual'; await c.sync(); c.workbook.application.calculationMode = 'Automatic'; }
        if (k === 12) { var h = W(c).getItem('Panel').getRange('AA2'); h.values = [[no]]; }
        if (k === 13) { W(c).getItem('Panel').getRange('B3').select(); await c.sync(); W(c).getItem('Panel').getRange('A1').select(); }
        if (k === 6) { W(c).getItem(SAYFA).visibility = 'Visible'; await c.sync(); W(c).getItem(SAYFA).visibility = 'Hidden'; }
        await c.sync();
      });
      durum('OLCUM ' + k + ': ' + (await bak(4) ? 'UYANDI ' + (Date.now() - t1) : 'uyanmadi') + ' | ' + JSON.stringify(out.r), 'iyi');
    } catch (e) { durum('OLCUM ' + k + ' hata ' + e.message, 'kotu'); } finally { mesgul = false; }
  }
  /* OLCUM-SON */
  Office.onReady(function (i) {
    if (!i || i.host !== Office.HostType.Excel) { $('kapali').hidden = false; return; }
    $('ekran').hidden = false;
    ['stok', 'ted', 'marka'].forEach(function (k) { $(k).onchange = ara; }); $('q').oninput = ara;
    $('q').onkeydown = function (e) {
      if (e.key === 'Escape') e.stopPropagation();
      if (e.key === 'ArrowDown') { e.preventDefault(); eksik = ''; sec(sira + 1); } else if (e.key === 'ArrowUp') { e.preventDefault(); sec(sira - 1); }
      else if (e.key === 'Enter') { e.preventDefault(); if (/^olcum \d+$/.test($('q').value)) { olc(Number($('q').value.slice(6))); return; } if (/^iyi \d+$/.test($('q').value)) { iste('H', $('q').value.slice(4), '').then(function (c) { durum(c.mesaj); }); return; } if ($('q').value === 'yenile') { location.reload(); return; } if (eksik) { durum(eksik + '. Eklemek için ürüne tıklayıp Teklife Ekle’ye bas.', 'kotu'); return; } ekle('E'); } else if (e.key === 'Escape') { e.preventDefault(); $('q').value = ''; ara(); }
    };
    secili($('mik')); $('mik').onkeydown = function (e) { if (e.key === 'Enter') { e.preventDefault(); ekle('E'); } };
    // boş yere tıklamak yazı kutusundan çıkarmaz (çıkarsa tuşlar Excel sayfasına gider)
    document.addEventListener('mousedown', function (e) { if (!e.target.closest('input,select,option')) e.preventDefault(); });
    $('ekle').onclick = function () { ekle('E'); }; $('bol').onclick = function () { ekle('B'); };
    var tazeleniyor = false, yine = false, tazele = function () {
      if (geciste) return;
      if (mesgul || tazeleniyor) { yine = tazeleniyor; return; }
      tazeleniyor = true; yukle().then(teklif).then(function () { tazeleniyor = false; if (yine) { yine = false; teklif().catch(function () {}); } }, function (e) { tazeleniyor = false; yine = false; durum(e.message === 'SURE' ? 'Excel meşgul, liste bekleniyor…' : e.message, 'kotu'); if (e.message === 'SURE') setTimeout(tazele, 1500); }); };
    secili($('q'));   // aramada da öyle: dönüp tıklayınca eski arama seçilir
    window.addEventListener('focus', tazele); tazele(); $('q').focus(); setTimeout(yokla, 2500);
    sureli(4000, async function (c) { c.workbook.worksheets.onActivated.add(async function (o) { if (geciste) return; tazele(); var p = await sureli(3000, async function (c) { var w = c.workbook.worksheets.getItem('Panel'); w.load('id'); await c.sync(); return w.id; }).catch(function () { return ''; }); if (o && o.worksheetId === p) yokla(); }); await c.sync(); }).catch(function () {});
  });
})();
