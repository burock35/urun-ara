// Arama motoru (sayfada ürün bilgisi yoktur; liste Excel dosyasından okunur)
(function (g) {
  'use strict';
  var AYRAC = ' \u2502 ';
  var TR = { 'İ': 'i', 'ı': 'i', 'I': 'i', 'Ş': 's', 'ş': 's', 'Ğ': 'g', 'ğ': 'g', 'Ç': 'c', 'ç': 'c', 'Ö': 'o', 'ö': 'o', 'Ü': 'u', 'ü': 'u', 'Â': 'a', 'â': 'a' };
  function norm(s) {
    s = String(s == null ? '' : s).replace(/[İıIŞşĞğÇçÖöÜüÂâ]/g, function (c) { return TR[c]; }).toLowerCase();
    s = s.replace(/\*/g, 'x').replace(/''|["\u201d\u2033]/g, 'inc').replace(/poe'siz/g, 'p_oe-siz');
    return s.replace(/0/g, 'o');
  }
  function sayiMi(t) { return /\d/.test(t) && /^[0-9.,x-]+$/.test(t.replace(/o/g, '0')); }
  var BIRIM = { mp: 'mp', megapiksel: 'mp', mpix: 'mp', m: 'mt', mt: 'mt', metre: 'mt', mtr: 'mt', inc: 'inc', inch: 'inc', kanal: 'kanal', kanalli: 'kanal', ch: 'kanal', port: 'port', portlu: 'port', w: 'w', watt: 'w', v: 'v', volt: 'v', a: 'a', amper: 'a' };
  'mm cm tb gb ah u va kva ghz mbps dbi km kg'.split(' ').forEach(function (b) { BIRIM[b] = b; });
  function birimAdi(t) { return t && t.length <= 8 ? (BIRIM.hasOwnProperty(t.replace(/[.,]$/, '')) ? BIRIM[t.replace(/[.,]$/, '')] : '') : ''; }
  function birimYeri(t) {
    var i = t.length - 1; while (i >= 0 && !/\d/.test(t[i])) i--;
    while (t[i + 1] === 'o') i++;
    return i + 1;
  }
  function birimDuzelt(t) {
    if (!/^\d/.test(t)) return t;
    var y = birimYeri(t); if (y >= t.length || !sayiMi(t.slice(0, y))) return t;
    var b = birimAdi(t.slice(y)); return b ? t.slice(0, y) + b : t;
  }
  function birlestir(s) {
    var t = s.split(' ').filter(Boolean), o = [];
    for (var i = 0; i < t.length; i++) {
      if (sayiMi(t[i])) {
        var b = i < t.length - 1 ? birimAdi(t[i + 1]) : '';
        if (b) { o.push(t[i] + b); i++; } else o.push(t[i]);
      } else o.push(birimDuzelt(t[i]));
    }
    return o.join(' ');
  }
  function hazir(s) { return birlestir(norm(s).replace(/\(/g, ' ( ')); }
  function komp(s) { return norm(s).replace(/[ \-\/._()]/g, ''); }
  function es(a) {
    var e = '', v = function (x) { return a.indexOf(x) >= 0; };
    if (v('hdd') || v('hard disk') || v('harddisk') || v('sabit disk')) e += ' hdd harddisk hard disk';
    if (v('outdoor')) e += ' dis ortam'; if (v('dis ortam')) e += ' outdoor';
    if (v('indoor')) e += ' ic ortam'; if (v('ic ortam')) e += ' indoor';
    if (v(' kam.') || v(' kam ')) e += ' kamera';
    if (v('turret')) e += ' dome';
    if (v(' ups')) e += ' kesintisiz guc kaynagi';
    if (v('guc kaynagi') && v('va')) e += ' ups';
    if (v(' nvr') || v(' xvr') || v(' dvr')) e += ' kayit cihazi';
    if (v('kayit cihaz') && !v(' nvr') && (v('tvi') || v('cvi') || v('xvr') || v('hghi') || v('hqhi') || v('huhi'))) e += ' dvr';
    if (v('kabin')) e += ' kabinet';
    if (v('wi-fi') || v('kablosuz')) e += ' wifi kablosuz';
    if (v('monitor')) e += ' ekran';
    if (v('mikrofon') || v('mik.') || v('sesli') || v('dahili ses')) e += ' mikrofonlu sesli';
    return e;
  }
  function birimli(k) { return /^\d.*[a-z]$/.test(k) && birimAdi(k.slice(birimYeri(k))) !== ''; }
  function var_(satir, k, b) {
    if (b) return satir.indexOf(' ' + k) >= 0 || satir.indexOf('-' + k) >= 0 || satir.indexOf('/' + k) >= 0 || satir.indexOf('x' + k) >= 0;
    return satir.indexOf((k.length < 3 ? ' ' : '') + k) >= 0;
  }
  function basta(satir, k) {   // aranan sayı başka bir sayının ortasında geçiyorsa (33054 içinde 305) ürün sona gider
    for (var i = satir.indexOf(k); i >= 0; i = satir.indexOf(k, i + 1)) if (!/[\do]/.test(satir[i - 1] || ' ')) return true;
    return false;
  }
  function stokVar(ted, st) {
    st = (st || '').trim(); if (!st) return false;
    if (!/ergen/i.test(ted) && st.indexOf('/') >= 0 && st.indexOf(':') >= 0)
      return st.split('/').some(function (p) { var i = p.indexOf(':'); if (i < 0) return false; var v = p.slice(i + 1).trim(); return v !== '' && v !== '0' && !/stok yok/i.test(v); });
    return st !== '0' && !/^stok yok$/i.test(st);
  }
  function izmirVar(ted, st) {   // Ergen İzmir'dedir; öbürlerinde yalnız İzmir şubesi sayılır
    if (/ergen/i.test(ted)) return stokVar(ted, st);
    return String(st || '').split('/').some(function (p) { var i = p.indexOf(':'); if (i < 0 || norm(p.slice(0, i)).trim() !== 'izmir') return false; var v = p.slice(i + 1).trim(); return v !== '' && v !== '0' && !/stok yok/i.test(v); });
  }
  // Ürün adından okunan özellikler (Excel makrosundaki Ozellikler ile aynı kurallar)
  function ozellik(u) {
    var a = u.ara0, o = [], v = function (x) { return a.indexOf(x) >= 0; }, ek = function (x) { if (!o.some(function (y) { return y.indexOf(x) >= 0; })) o.push(x); };
    var kam = ['kamera', 'kam', 'bullet', 'dome', 'turret', 'ptz'].some(v) && !['kayit cihaz', 'montaj', 'ayak', 'buat', 'adaptor', 'direk', 'aparat', 'flans', 'kutu', 'uzatma', 'kablo', 'braket', 'test', 'konnekt', 'lisans', 'kumanda', 'dirse', 'cihazi'].some(v);
    var kablo = v('kablo') || v('patch');
    if (kam) { if (v('bullet')) ek('çubuk (bullet) gövde'); else if (v('ptz') || v('speed dome') || v('pan/tilt')) ek('hareketli (döner) kamera'); else if (v('turret') || v('dome')) ek('yuvarlak (dome) gövde'); }
    a.trim().split(' ').forEach(function (w) {
      w = w.replace(/[.,)]+$/, ''); if (!/^\d.*[a-z]$/.test(w)) return;
      var p = birimYeri(w), n = w.slice(0, p), b = w.slice(p); if (!sayiMi(n)) return; n = n.replace(/o/g, '0');
      if (b === 'mp') ek(n + ' MP görüntü'); else if (b === 'kanal') ek(n + ' kanal'); else if (b === 'port') ek(n + ' port');
      else if (b === 'tb') { if (!kam) ek(n + ' TB kapasite'); } else if (b === 'w') ek(n + ' watt'); else if (b === 'va' || b === 'kva') ek(n + ' ' + b.toUpperCase() + ' güç');
      else if (b === 'ah') ek(n + ' Ah'); else if (b === 'v') { if (!kam) ek(n + ' volt'); } else if (b === 'a') { if (!kam) ek(n + ' amper'); } else if (b === 'inc') ek(n + ' inç');
      else if (b === 'mm') { if (!kam || o.some(function (x) { return x.indexOf(' mm ') >= 0; })) return; n = n.replace(',', '.'); var s = parseFloat(n);
        ek(n + (n.indexOf('-') >= 0 ? ' mm ayarlanabilir lens' : s > 0 && s < 3 ? ' mm lens (geniş açı)' : s >= 6 ? ' mm lens (dar açı, uzağı görür)' : ' mm lens')); }
      else if (b === 'mt') { if (kablo) ek(n + ' m uzunluk'); else if (kam) ek(n + ' m gece görüşü'); }
    });
    if (v('colorvu')) ek('ColorVu: gece de renkli'); if (v('hibrit isik')) ek('hibrit ışık: gerekince beyaz ışık yakar'); if (v('acusense')) ek('AcuSense: insan/araç ayırır');
    if (v('darkfighter')) ek('düşük ışıkta net'); if (v('mikrofon') || v('dahili ses') || v('dah.mik')) ek('mikrofonlu');
    if (v('ip66')) ek('IP66 (dış ortama uygun)'); if (v('ip67')) ek('IP67 (dış ortama uygun)'); if (v('ip68')) ek('IP68 (suya dayanıklı)'); if (v('ik1o')) ek('IK10 (darbeye dayanıklı)');
    if (v(' poe')) ek('PoE: elektrik ağ kablosundan'); if (v('wi-fi') || v('wifi')) ek('kablosuz (Wi-Fi)');
    if (v('1o/1oo/1ooo') || v('gigabit')) ek('gigabit hız'); else if (v('1o/1oo') || v('fast ethernet')) ek('100 Mbps hız');
    if (v('yonetilemez')) ek('yönetimsiz (tak-çalıştır)'); else if (v('yonetilebilir')) ek('yönetilebilir');
    if (v('7/24')) ek('7/24 kayıt için'); if (v('h.265') || v('h265')) ek('H.265 (az yer kaplar)');
    return o.join('  •  ');
  }
  function kur(satirlar) {   // [ [satır, marka, ek, no, meta], ... ]
    var l = [];
    for (var i = 0; i < satirlar.length; i++) {
      var r = satirlar[i], s = String(r[0] || ''); if (!s) continue;
      var meta = String(r[4] || '').split('|'), p = s.split(AYRAC), hep = s + ' ' + r[1] + ' ' + r[2] + ' ' + (meta[4] || '').trim();
      var a = ' ' + hazir(hep) + ' ';
      l.push({ satir: s, ad: p[0], fiyat: p[1] || '', ted: (p[2] || '').split(' ')[0], marka: String(r[1] || '').trim(), no: r[3], pm: Number(meta[0]) || 0, ab: (meta[1] || '').trim(), uyari: (meta[2] || '').trim(), model: (meta[4] || '').trim(), foto: (meta[5] || '').trim() !== '0', stok: (meta[3] || '').trim(), stokVar: stokVar(p[2] || '', meta[3]), izmir: izmirVar(p[2] || '', meta[3]), ara0: ' ' + hazir(r[1] + ' ' + p[0] + ' ' + r[2]) + ' ', ara: a + es(a) + ' ', komp: komp(hep) });
    }
    return l;
  }
  function uzaklik(a, b) {
    var x = [], i, j; for (i = 0; i <= a.length; i++) x[i] = [i]; for (j = 0; j <= b.length; j++) x[0][j] = j;
    for (i = 1; i <= a.length; i++) for (j = 1; j <= b.length; j++) {
      x[i][j] = Math.min(x[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1), x[i - 1][j] + 1, x[i][j - 1] + 1);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) x[i][j] = Math.min(x[i][j], x[i - 2][j - 2] + 1);
    }
    return x[a.length][b.length];
  }
  function suz(l, q, sec) {
    var qn = hazir(q), kel = qn.split(' ').filter(Boolean), br = kel.map(birimli), birimVar = br.some(Boolean), qk = komp(q);
    var bas = [], ust = [], orta = [], arka = [], gizli = 0;
    for (var i = 0; i < l.length; i++) {
      var u = l[i], t = true, b = false;
      if (sec.ted && u.ted !== sec.ted) continue;
      if (kel.length) {
        for (var k = 0; k < kel.length; k++) if (!var_(u.ara, kel[k], br[k])) { t = false; break; }
        b = t && u.ara.indexOf(' ' + qn) >= 0;
        var kh = qk.length >= 3 && !b && !birimVar && u.komp.indexOf(qk) >= 0;
        if (!t && !kh) continue;
      }
      if (sec.stok && !(sec.stok === 'izmir' ? u.izmir : u.stokVar)) { gizli++; continue; }
      if (kel.length && !b && (/\sdestek|uyumlu|\sicin\s/.test(u.ara) || (t && kel.some(function (x) { return sayiMi(x) && !basta(u.ara, x); })))) arka.push(u); else if (b) bas.push(u); else if (kh) ust.push(u); else orta.push(u);
    }
    return { liste: bas.concat(ust, orta, arka), gizli: gizli };
  }
  var soz = null, sozL = null;
  function duzelt(l, q) {
    if (sozL !== l) { soz = {}; sozL = l; l.forEach(function (u) { u.ara.split(' ').forEach(function (w) { if (/^[a-z]{4,}$/.test(w)) soz[w] = 1; }); }); soz = Object.keys(soz); }
    var o = [], not = [];
    hazir(q).split(' ').filter(Boolean).forEach(function (k) {
      var b = birimli(k); if (l.some(function (u) { return var_(u.ara, k, b); })) { o.push(k); return; }
      var y = '', en = k.length >= 6 ? 3 : 2;
      if (/^[a-z]{4,}$/.test(k)) soz.forEach(function (w) { if (w[0] !== k[0] || w.length < k.length - 2) return; var d = Math.min(uzaklik(k, w.slice(0, k.length)), uzaklik(k, w.slice(0, k.length + 1))); if (d < en) { en = d; y = w; } });
      if (y) { o.push(y); not.push('\u201c' + k + '\u201d yerine \u201c' + y + '\u201d'); } else not.push('\u201c' + k + '\u201d hiçbir üründe yok');
    });
    return not.length ? { q: o.join(' '), not: not.join(', ') } : null;
  }
  g.NilsisAra = { kur: kur, ozellik: ozellik, bul: function (l, q, sec) {
    var r = suz(l, q, sec); r.not = '';
    if (!r.liste.length && !r.gizli && q.trim()) { var d = duzelt(l, q); if (d) { if (d.q) r = suz(l, d.q, sec); r.not = d.not; } }
    return r;
  } };
})(typeof window === 'undefined' ? module.exports : window);
