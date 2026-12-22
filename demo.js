/* Ana sayfadaki canlı sohbet demosu. Tamamen tarayıcıda çalışır: ağ isteği, çerez ya da yerel depolama yok.
   Ziyaretçinin yazdıkları hiçbir yere gönderilmez; yalnızca bu sayfada, metin olarak (textContent) gösterilir. */
(function () {
  'use strict';

  // Botun kendi WhatsApp numarası olunca buraya ülke koduyla, boşluksuz yazılacak (ör. "905xxxxxxxxx").
  // Boşken "Gerçek botu WhatsApp'ta dene" düğmesi gizli kalır.
  var DEMO_WHATSAPP_NUMBER = '';
  // "otomatik": telefonun açık/koyu tema ayarına uyar. "koyu": her zaman koyu tema.
  var DEMO_TEMA = 'otomatik';

  // ---- Örnek işletme bilgileri (düzenlemesi kolay olsun diye tek yerde). Hepsi örnektir.
  var BILGI = {
    ad: 'Örnek Kuaför',
    slogan: 'Mahallenizin güler yüzlü kuaförü',
    adres: 'Örnek Mah. Demo Cad. No:1',
    semt: 'Merkez',
    tarif: "Belediye'nin karşısı, eczanenin yanı",
    telefon: '0500 000 00 00 (örnek)',
    // 0 = Pazar. [açılış, kapanış]; öğle arası ayrı satırda
    saatler: { 0: null, 1: ['09:00', '20:00'], 2: ['09:00', '20:00'], 3: ['09:00', '20:00'], 4: ['09:00', '20:00'], 5: ['09:00', '20:00'], 6: ['09:00', '18:00'] },
    ogleArasi: '13:00–13:30 arası öğle arası veriyoruz, o yarım saatte randevu almıyoruz.',
    tatil: 'Resmî bayramların ilk günü kapalıyız, diğer günler normal saatlerle açığız.',
    hizmetler: [
      { ad: 'Saç kesimi', dk: 30, fiyat: '400 TL' },
      { ad: 'Sakal', dk: 20, fiyat: '200 TL' },
      { ad: 'Saç + sakal', dk: 45, fiyat: '550 TL' },
      { ad: 'Boya', dk: 90, fiyat: '1.500 TL' }
    ],
    ekip: [
      { ad: 'Ahmet Usta', is: 'erkek kesim ve sakal' },
      { ad: 'Elif', is: 'boya ve fön' },
      { ad: 'Zeynep', is: 'manikür' }
    ],
    odeme: 'Nakit, kredi / banka kartı ve IBAN ile havale kabul ediyoruz.',
    otopark: 'Binanın arkasında ücretsiz otopark var 🚗',
    engelli: 'Giriş katındayız, tekerlekli sandalyeyle rahatça girilebiliyor.',
    cocuk: 'Çocuk saç kesimi yapıyoruz, küçükler için yükseltici koltuğumuz var.',
    randevusuz: 'Boşluk varsa randevusuz da alıyoruz ama randevulu müşteriler önceliklidir.',
    iptal: 'Randevunuzu 2 saat öncesine kadar ücretsiz iptal edebilirsiniz.',
    kampanya: 'Salı günleri öğrencilere %10 indirim var 🎓',
    urunler: 'Şampuan, saç kremi ve şekillendirici satıyoruz.',
    hijyen: 'Her müşteriden sonra makas ve tarakları dezenfekte ediyor, tek kullanımlık havlu kullanıyoruz.',
    wifi: 'Ücretsiz Wi-Fi var, şifresi kasada yazıyor.',
    evcil: 'Küçük evcil hayvanlar kucakta gelebilir.',
    boyaSure: 'Boya yaklaşık 90 dakika sürüyor; boya bekleme süresinde size çay kahve ikram ediyoruz.',
    evHizmeti: 'Eve hizmetimiz yok, salonumuzda hizmet veriyoruz.',
    hediye: 'Hediye çeki var; istediğiniz tutarda hazırlayabiliyoruz.',
    instagram: '@ornekkuafor (örnek)'
  };

  // ---- Sektör sayfaları (/berber, /guzellik-merkezi): telefonun data-sektor değerine göre örnek işletme değişir.
  // Burada yazılmayan alanlar yukarıdaki kuaför örneğinden gelir; null olan konu demoda hiç cevaplanmaz.
  var SEKTOR = {
    berber: {
      ad: 'Örnek Berber', slogan: 'Usta eller, rahat koltuk',
      saatler: { 0: ['10:00', '16:00'], 1: ['09:00', '21:00'], 2: ['09:00', '21:00'], 3: ['09:00', '21:00'], 4: ['09:00', '21:00'], 5: ['09:00', '21:00'], 6: ['09:00', '21:00'] },
      saatlerMetni: 'Pazartesi–Cumartesi 09:00–21:00, Pazar 10:00–16:00.',
      ogleArasi: 'Öğle arası vermiyoruz, gün boyu randevu alıyoruz.',
      hizmetler: [
        { ad: 'Saç kesimi', dk: 30, fiyat: '350 TL' },
        { ad: 'Sakal tıraşı', dk: 20, fiyat: '200 TL' },
        { ad: 'Saç + sakal', dk: 45, fiyat: '500 TL' },
        { ad: 'Çocuk tıraşı', dk: 20, fiyat: '250 TL' }
      ],
      ekip: [{ ad: 'Mehmet Usta', is: 'klasik kesim ve sakal' }, { ad: 'Can', is: 'fade ve çocuk tıraşı' }],
      cocuk: 'Çocuk tıraşı yapıyoruz, 20 dakika sürüyor.',
      kampanya: 'Hafta içi 12:00 öncesi sakal tıraşı %20 indirimli ✂️',
      urunler: 'Sakal yağı, wax ve tıraş sonrası losyon satıyoruz.',
      hijyen: 'Jilet tek kullanımlık; makas ve tarakları her müşteriden sonra dezenfekte ediyoruz.',
      boyaSure: null, hediye: null, evcil: null,
      instagram: '@ornekberber (örnek)'
    },
    guzellik: {
      ad: 'Örnek Güzellik Merkezi', slogan: 'Bakım zamanı',
      saatler: { 0: null, 1: ['10:00', '19:00'], 2: ['10:00', '19:00'], 3: ['10:00', '19:00'], 4: ['10:00', '19:00'], 5: ['10:00', '19:00'], 6: ['10:00', '18:00'] },
      saatlerMetni: 'Hafta içi 10:00–19:00, Cumartesi 10:00–18:00, Pazar kapalı.',
      ogleArasi: 'Öğle arası vermiyoruz.',
      hizmetler: [
        { ad: 'Lazer epilasyon (koltuk altı)', dk: 25, fiyat: '600 TL' },
        { ad: 'Cilt bakımı', dk: 60, fiyat: '1.200 TL' },
        { ad: 'Kaş ve kirpik', dk: 30, fiyat: '450 TL' },
        { ad: 'Manikür', dk: 45, fiyat: '500 TL' }
      ],
      ekip: [{ ad: 'Selin', is: 'lazer' }, { ad: 'Derya', is: 'cilt bakımı' }, { ad: 'Gizem', is: 'manikür ve kaş-kirpik' }],
      cocuk: null,
      kampanya: '6 seanslık lazer paketinde 1 seans hediye 🎁',
      urunler: 'Güneş kremi ve nemlendirici satıyoruz.',
      hijyen: 'Her müşteriden sonra cihaz başlığını ve yatağı dezenfekte ediyor, tek kullanımlık örtü kullanıyoruz.',
      boyaSure: null, evcil: null,
      sadeceKadin: 'Merkezimiz yalnızca kadın müşterilerimize hizmet veriyor, anlayışınız için teşekkür ederiz.',
      seans: 'Lazerde seans sayısı ve aralığı bölgeye göre değişir; ilk görüşmede uzmanımız sizinle birlikte planlar. Paketinizde kaç seans kaldığını buradan sorabilirsiniz.',
      lazerOncesi: 'Randevudan önce ağda ve cımbız kullanmamanızı, jilet kullanabileceğinizi hatırlatmayla birlikte yazıyoruz. Size uygun olup olmadığını randevuda uzmanımızla konuşabilirsiniz.',
      instagram: '@ornekguzellik (örnek)'
    }
  };
  (function () {
    var r = document.getElementById('demo');
    var key = r && r.getAttribute('data-sektor');
    if (!key || !SEKTOR.hasOwnProperty(key)) return;
    var o = SEKTOR[key];
    for (var k in o) if (o.hasOwnProperty(k)) BILGI[k] = o[k];
  })();

  var GUN = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'];
  var GUN_KISA = ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'];
  var MAX = 200;

  var root = document.getElementById('demo');
  if (!root) return;
  if (DEMO_TEMA === 'koyu') root.classList.add('koyu');
  var log = document.getElementById('wa-log');
  var form = document.getElementById('wa-form');
  var input = document.getElementById('wa-text');
  var sendBtn = document.getElementById('wa-send');
  var sub = document.getElementById('wa-sub');
  var sheet = document.getElementById('wa-sheet');
  var toastEl = document.getElementById('wa-toast');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---- Yardımcılar
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function nowHM() { var d = new Date(); return pad(d.getHours()) + ':' + pad(d.getMinutes()); }
  function toMin(hm) { var p = hm.split(':'); return +p[0] * 60 + +p[1]; }
  function hm(min) { return pad(Math.floor(min / 60)) + ':' + pad(min % 60); }
  function dayStart(offset) { var d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + offset); return d; }
  function dayLabel(off) { var d = dayStart(off); return off === 0 ? 'Bugün' : off === 1 ? 'Yarın' : GUN_KISA[d.getDay()] + ' ' + d.getDate(); }
  function pickOne(list, seed) { var h = 0; for (var i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0; return list[h % list.length]; }
  function rnd(list) { return list[Math.floor(Math.random() * list.length)]; }

  // Türkçe sadeleştirme: küçük harf, noktalama yok, ı/i ş/s ğ/g ü/u ö/o ç/c katlanır
  function norm(s) {
    return String(s || '').toLocaleLowerCase('tr').replace(/[ıİ]/g, 'i').replace(/ş/g, 's').replace(/ğ/g, 'g').replace(/ü/g, 'u').replace(/ö/g, 'o').replace(/ç/g, 'c')
      .replace(/['’`´]/g, '').replace(/[^a-z0-9: ]+/g, ' ').replace(/\s+/g, ' ').trim();
  }
  // Düzenleme uzaklığı; yan yana iki harfin yer değiştirmesi tek hata sayılır (otoprak ~ otopark)
  function lev(a, b) {
    if (Math.abs(a.length - b.length) > 1) return 2;
    var d = [], i, j;
    for (i = 0; i <= a.length; i++) { d[i] = [i]; }
    for (j = 0; j <= b.length; j++) d[0][j] = j;
    for (i = 1; i <= a.length; i++) {
      for (j = 1; j <= b.length; j++) {
        d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
      }
    }
    return d[a.length][b.length];
  }
  // Kelime ya da kalıp geçiyor mu? Tek kelimede ek kabul edilir (randevuya), 5+ harfte 1 harf hata toleransı
  function has(n, word) {
    if (word.indexOf(' ') >= 0) return (' ' + n + ' ').indexOf(' ' + word) >= 0;
    var toks = n.split(' ');
    for (var i = 0; i < toks.length; i++) {
      var t = toks[i];
      if (t.indexOf(word) === 0) return true;
      // Yazım hatası: 5+ harfli kelimede tek hata, ilk harf aynı olmalı (atıyor ≠ satıyor)
      if (word.length >= 5 && t.length >= 5 && t[0] === word[0] && (lev(t, word) <= 1 || lev(t.slice(0, word.length), word) <= 1)) return true;
    }
    return false;
  }
  function any(n, words) { for (var i = 0; i < words.length; i++) if (has(n, words[i])) return true; return false; }

  // Sorulan gün (bugün / yarın / cumartesi ...): gün farkı ya da null
  function askedDay(n) {
    if (has(n, 'bugun')) return 0;
    if (has(n, 'yarin')) return 1;
    var keys = ['pazartesi', 'sali', 'carsamba', 'persembe', 'cuma', 'cumartesi', 'pazar'];
    var wd = [1, 2, 3, 4, 5, 6, 0];
    var toks = n.split(' ');
    for (var k = 0; k < keys.length; k++) {
      for (var i = 0; i < toks.length; i++) {
        var t = toks[i];
        if (keys[k] === 'pazar' && t.indexOf('pazartesi') === 0) continue;
        if (keys[k] === 'cuma' && t.indexOf('cumartesi') === 0) continue;
        if (t.indexOf(keys[k]) === 0) return (wd[k] - new Date().getDay() + 7) % 7;
      }
    }
    return null;
  }

  function serviceIn(n) {
    var best = null, score = 0;
    BILGI.hizmetler.forEach(function (s) {
      var words = norm(s.ad).split(' ').filter(function (w) { return w.length >= 3; });
      var hit = words.filter(function (w) { return has(n, w); }).length;
      if (hit > score || (hit === score && hit > 0 && words.length < norm(best.ad).split(' ').length)) { best = s; score = hit; }
    });
    return score ? best : null;
  }

  // ---- Bilgi cevapları (yalnızca BILGI'den; uydurma yok)
  function hoursText() {
    return (BILGI.saatlerMetni || 'Hafta içi 09:00–20:00, Cumartesi 09:00–18:00, Pazar kapalı.') + ' ' + BILGI.ogleArasi;
  }
  function openOn(off, seed) {
    var d = dayStart(off), h = BILGI.saatler[d.getDay()];
    var label = off === 0 ? 'Bugün' : off === 1 ? 'Yarın' : GUN[d.getDay()];
    if (!h) return pickOne([label + ' kapalıyız 🙏', label + ' maalesef kapalıyız.'], seed);
    return pickOne(['Evet, ' + label.toLocaleLowerCase('tr') + ' ' + h[0] + '–' + h[1] + ' arası açığız 😊', label + ' ' + h[0] + '–' + h[1] + ' saatleri arasında buradayız.'], seed);
  }

  var KONULAR = [
    { id: 'saat', w: ['acik', 'kapali', 'kacta', 'kaca kadar', 'calisma saat', 'saatleriniz', 'calisiyor', 'mesai', 'saat kac'],
      a: function (n) { var d = askedDay(n); return d == null ? hoursText() : openOn(d, n); }, cta: 'randevu' },
    { id: 'sadeceKadin', w: ['erkek', 'bay musteri', 'erkekler'], a: function () { return BILGI.sadeceKadin; } },
    { id: 'lazerOncesi', w: ['lazer once', 'lazerden once', 'lazer oncesi', 'agda', 'jilet', 'cimbiz'], a: function () { return BILGI.lazerOncesi; }, cta: 'randevu' },
    { id: 'seans', w: ['kac seans', 'seans'], a: function () { return BILGI.seans; }, cta: 'randevu' },
    { id: 'iptalKural', w: ['iptal ucret', 'iptal kural', 'iptal edersem', 'iptal etsem', 'iptal politika', 'son dakika'], a: function () { return BILGI.iptal; } },
    { id: 'boyaSure', w: ['boya ne kadar sur', 'boya kac saat', 'boya suresi', 'boya kac dakika'], a: function () { return BILGI.boyaSure; }, cta: 'randevu' },
    { id: 'sure', w: ['ne kadar sur', 'kac dakika', 'suresi', 'kac dk'],
      a: function (n) { var s = serviceIn(n); return s ? pickOne([s.ad + ' yaklaşık ' + s.dk + ' dakika sürüyor.', s.ad + ' ortalama ' + s.dk + ' dk.'], n) : null; } },
    { id: 'fiyat', w: ['fiyat', 'ucret', 'ne kadar', 'kac para', 'kac tl', 'kac lira', 'kaca'],
      a: function (n) {
        var s = serviceIn(n);
        if (s) return pickOne([s.ad + ': ' + s.fiyat + ' (' + s.dk + ' dk)', s.ad + ' ücretimiz ' + s.fiyat + ', yaklaşık ' + s.dk + ' dakika.'], n);
        return 'Fiyatlarımız:\n' + BILGI.hizmetler.map(function (x) { return '• ' + x.ad + ': ' + x.fiyat + ' (' + x.dk + ' dk)'; }).join('\n');
      }, cta: 'randevu' },
    { id: 'ekip', w: ['hangi usta', 'kim kes', 'kim yap', 'usta', 'personel', 'ekip', 'calisan', 'kuafor kim', 'boyaci'],
      a: function () { return 'Ekibimiz: ' + BILGI.ekip.map(function (x) { return x.ad + ' (' + x.is + ')'; }).join(', ') + '.'; } },
    { id: 'adres', w: ['adres', 'nerede', 'nerdesiniz', 'konum', 'yol tarifi', 'nasil gelir', 'neresi'], a: function () { return '📍 ' + BILGI.adres + ', ' + BILGI.semt + '\n' + BILGI.tarif + '.'; }, cta: 'harita' },
    { id: 'odeme', w: ['kart', 'nakit', 'iban', 'havale', 'odeme', 'pos', 'temassiz'], a: function () { return '💳 ' + BILGI.odeme; } },
    { id: 'otopark', w: ['otopark', 'park', 'araba', 'arac'], a: function () { return BILGI.otopark; } },
    { id: 'engelli', w: ['engelli', 'tekerlekli', 'rampa', 'asansor'], a: function () { return '♿ ' + BILGI.engelli; } },
    { id: 'cocuk', w: ['cocuk', 'bebek', 'ufaklik'], a: function () { return BILGI.cocuk; }, cta: 'randevu' },
    { id: 'randevusuz', w: ['randevusuz', 'randevu almadan', 'direk gel', 'direkt gel', 'sira'], a: function () { return BILGI.randevusuz; }, cta: 'randevu' },
    { id: 'kampanya', w: ['kampanya', 'indirim', 'ogrenci', 'firsat'], a: function () { return BILGI.kampanya; }, cta: 'randevu' },
    { id: 'urun', w: ['urun', 'sampuan', 'krem', 'satiyor', 'jole', 'wax'], a: function () { return BILGI.urunler; } },
    { id: 'hijyen', w: ['hijyen', 'temiz', 'dezenfekte', 'steril'], a: function () { return BILGI.hijyen; } },
    { id: 'wifi', w: ['wifi', 'wi fi', 'internet', 'kablosuz'], a: function () { return BILGI.wifi; } },
    { id: 'evcil', w: ['kopek', 'kedi', 'evcil', 'hayvan'], a: function () { return BILGI.evcil; } },
    { id: 'ev', w: ['eve gel', 'evde', 'adrese gel', 'ev hizmet'], a: function () { return BILGI.evHizmeti; } },
    { id: 'hediye', w: ['hediye', 'cek'], a: function () { return BILGI.hediye; } },
    { id: 'tatil', w: ['bayram', 'tatil', 'resmi'], a: function () { return BILGI.tatil; } },
    { id: 'insta', w: ['instagram', 'insta', 'sosyal medya'], a: function () { return 'Instagram: ' + BILGI.instagram; } },
    { id: 'telefon', w: ['telefon', 'numara', 'arayabilir', 'iletisim'], a: function () { return '📞 ' + BILGI.telefon + ' · Bu hattan da yazabilirsiniz.'; } }
  ];

  // Bir cümle parçasında en uygun konu
  function topicOf(n) {
    for (var i = 0; i < KONULAR.length; i++) if (any(n, KONULAR[i].w)) {
      var ans = KONULAR[i].a(n);
      if (ans) return { k: KONULAR[i], text: ans };
    }
    return null;
  }

  // ---- Mesajlar
  function scroll() { log.scrollTop = log.scrollHeight; }
  function bubble(side, text, opts) {
    opts = opts || {};
    var row = el('div', 'wa-row ' + side);
    var b = el('div', 'wa-msg ' + side);
    if (opts.title) b.appendChild(el('b', 'wa-title', opts.title));
    if (text) b.appendChild(el('span', 'wa-text', text));
    var meta = el('span', 'wa-meta', nowHM());
    if (side === 'out') {
      var tk = el('span', 'wa-ticks', '✓✓');
      tk.setAttribute('aria-label', 'iletildi');
      meta.appendChild(tk);
      setTimeout(function () { tk.classList.add('read'); tk.setAttribute('aria-label', 'okundu'); }, reduce ? 0 : 1000);
    }
    b.appendChild(meta);
    if (opts.cta) {
      var c = el('button', 'wa-cta', opts.cta.label);
      c.type = 'button';
      c.addEventListener('click', opts.cta.onClick);
      b.appendChild(c);
    }
    row.appendChild(b);
    log.appendChild(row);
    if (opts.buttons) row.appendChild(buttons(opts.buttons, opts.chips));
    scroll();
    return row;
  }
  // Etkileşimli düğmeler: dokununca ziyaretçinin cevabı olarak gönderilir, grup kapanır
  function buttons(list, chips) {
    var box = el('div', chips ? 'wa-chips' : 'wa-btns');
    list.forEach(function (it) {
      var btn = el('button', 'wa-btn' + (it.off ? ' off' : ''), it.label);
      btn.type = 'button';
      if (it.off) { btn.disabled = true; btn.setAttribute('aria-label', it.label + ' (dolu)'); }
      btn.addEventListener('click', function () {
        Array.prototype.forEach.call(box.querySelectorAll('button'), function (x) { x.disabled = true; });
        visitor(it.say || it.label, it.value);
      });
      box.appendChild(btn);
    });
    return box;
  }

  var queue = Promise.resolve();
  var typingRow = null;
  function botSay(text, opts) {
    queue = queue.then(function () {
      return new Promise(function (resolve) {
        var wait = reduce ? 0 : Math.min(1200, 600 + (text || '').length * 6);
        sub.textContent = 'yazıyor…';
        if (!reduce) {
          typingRow = el('div', 'wa-row in');
          var t = el('div', 'wa-msg in wa-typing');
          t.setAttribute('aria-hidden', 'true');
          t.appendChild(el('i')); t.appendChild(el('i')); t.appendChild(el('i'));
          typingRow.appendChild(t);
          log.appendChild(typingRow);
          scroll();
        }
        setTimeout(function () {
          if (typingRow) { typingRow.remove(); typingRow = null; }
          sub.textContent = 'İşletme hesabı';
          bubble('in', text, opts);
          resolve();
        }, wait);
      });
    });
    return queue;
  }

  function toast(text) {
    toastEl.textContent = text;
    toastEl.classList.add('on');
    clearTimeout(toast.t);
    toast.t = setTimeout(function () { toastEl.classList.remove('on'); }, 2200);
  }

  var MENU = [
    { label: '📅 Randevu al', value: 'menu:randevu' },
    { label: '🕘 Çalışma saatleri', value: 'menu:saat' },
    { label: '📍 Adres', value: 'menu:adres' }
  ];
  var CTA = {
    randevu: function () { return { label: '📅 Randevu al', onClick: function () { visitor('Randevu almak istiyorum', 'menu:randevu'); } }; },
    harita: function () { return { label: '🗺️ Yol tarifi al', onClick: function () { toast("Demo'da harita açılmaz 🙂"); } }; }
  };

  // ---- Randevu akışı (gerçek botun adımlarıyla aynı sırada)
  var st = {};
  function startBooking() {
    st = { step: 'hizmet' };
    botSay('Hangi hizmet için randevu almak istersiniz?', { title: 'Randevu', cta: { label: '☰ Hizmet seçin', onClick: openSheet } });
  }
  function openSheet() {
    if (st.step !== 'hizmet') return;
    sheet.hidden = false;
    var first = sheet.querySelector('button');
    if (first) first.focus();
  }
  function closeSheet() { sheet.hidden = true; input.focus(); }
  function chooseService(s) {
    st.svc = s; st.step = 'gun';
    var days = [];
    for (var i = 0; i < 5; i++) if (slotsFor(i).some(function (x) { return !x.off; })) days.push({ label: dayLabel(i), value: 'gun:' + i });
    botSay(s.ad + ' (' + s.dk + ' dk · ' + s.fiyat + '). Hangi gün uygun?', { buttons: days, chips: true });
  }
  // Örnek dolu saatler: her gün aynı görünsün diye gün ve saate göre sabit
  function slotsFor(off) {
    var d = dayStart(off), h = BILGI.saatler[d.getDay()];
    if (!h) return [];
    var dur = st.svc ? st.svc.dk : 30, out = [];
    var earliest = off === 0 ? new Date().getHours() * 60 + new Date().getMinutes() + 30 : 0;
    for (var m = toMin(h[0]); m + dur <= toMin(h[1]); m += 30) {
      if (m < earliest) continue;
      if (m < toMin('13:30') && m + dur > toMin('13:00')) continue; // öğle arası
      out.push({ m: m, off: ((m / 30) + d.getDate()) % 4 === 1 });
    }
    return out;
  }
  function chooseDay(off) {
    st.day = off; st.step = 'saat';
    var list = slotsFor(off), firstFree = true, shown = [];
    list.forEach(function (s) {
      if (shown.length >= 8) return;
      var label = hm(s.m);
      if (!s.off && firstFree) { label = '⚡ ' + label + ' (en yakın)'; firstFree = false; }
      shown.push({ label: label, value: 'saat:' + s.m, off: s.off, say: hm(s.m) });
    });
    botSay(dayLabel(off) + ' için boş saatler (gri olanlar dolu):', { buttons: shown, chips: true });
  }
  function chooseTime(m) { st.time = m; st.step = 'ad'; botSay('Adınızı yazar mısınız?'); }
  function summary() {
    st.step = 'onay';
    var text = '📋 ' + st.svc.ad + '\n📅 ' + dayLabel(st.day) + ' ' + hm(st.time) + '\n👤 ' + st.name + '\n\nOnaylıyor musunuz?';
    botSay(text, { title: 'Randevu özeti', buttons: [{ label: '✅ Onayla', value: 'onay:evet' }, { label: 'Değiştir', value: 'onay:degistir' }] });
  }
  function done() {
    var when = dayLabel(st.day) + ' ' + hm(st.time);
    st = {};
    botSay('Randevunuz alındı ✅ ' + when + "'da görüşmek üzere. Randevudan önce size hatırlatma göndereceğim.").then(function () {
      var n = document.querySelector('.fcard.notif');
      if (!n) return;
      var t = n.querySelector('[data-t]');
      if (t) t.textContent = 'Yeni randevu · ' + when;
      n.classList.add('show');
      setTimeout(function () { n.classList.remove('show'); }, 4000);
    });
  }

  // ---- Gelen mesajı işle
  function visitor(text, value) {
    text = String(text || '').slice(0, MAX).trim();
    if (!text) return;
    bubble('out', text);
    hideHints();
    if (value) return handleValue(value);
    handleText(text);
  }
  function handleValue(v) {
    var p = v.split(':');
    if (p[0] === 'menu') {
      if (p[1] === 'randevu') return startBooking();
      if (p[1] === 'saat') return botSay(hoursText(), { cta: CTA.randevu() });
      if (p[1] === 'adres') return botSay('📍 ' + BILGI.adres + ', ' + BILGI.semt + '\n' + BILGI.tarif + '.', { cta: CTA.harita() });
    }
    if (p[0] === 'gun') return chooseDay(+p[1]);
    if (p[0] === 'saat') return chooseTime(+p[1]);
    if (p[0] === 'onay') return p[1] === 'evet' ? done() : startBooking();
  }
  function handleText(text) {
    var n = norm(text);
    // Randevu adımları önceliklidir
    if (st.step === 'ad') {
      var name = text.replace(/[^\p{L} '-]/gu, ' ').replace(/\s+/g, ' ').trim().slice(0, 40);
      if (!name) return botSay('Adınızı harflerle yazar mısınız?');
      st.name = name.split(' ').map(function (w) { return w.charAt(0).toLocaleUpperCase('tr') + w.slice(1); }).join(' ');
      return summary();
    }
    if (st.step === 'onay' && any(n, ['evet', 'onay', 'tamam', 'olur'])) return done();
    if (st.step === 'hizmet') { var s0 = serviceIn(n); if (s0) return chooseService(s0); }
    if (st.step === 'gun') { var d0 = askedDay(n); if (d0 != null && d0 < 5) return chooseDay(d0); }
    if (st.step === 'saat') {
      var tm = /(\d{1,2})(?::(\d{2}))?/.exec(n);
      if (tm) {
        var mm = (+tm[1] < 8 ? +tm[1] + 12 : +tm[1]) * 60 + (+tm[2] || 0);
        var ok = slotsFor(st.day).filter(function (x) { return x.m === mm && !x.off; })[0];
        if (ok) return chooseTime(mm);
        return botSay('Bu saat dolu ya da çalışma saatimiz dışında 🙏 Listeden boş bir saat seçebilirsiniz.');
      }
    }
    if (any(n, ['randevu', 'rezervasyon', 'yer ayir', 'musait', 'bos saat']) && !any(n, ['iptal', 'kac', 'ne kadar'])) return startBooking();
    if (has(n, 'iptal') && !any(n, ['ucret', 'kural', 'edersem', 'etsem', 'son dakika'])) {
      return botSay('Demo randevunuz yok 🙂 Gerçek botta "randevularım" yazınca randevularınız listelenir, tek dokunuşla iptal edebilirsiniz. ' + BILGI.iptal);
    }
    if (any(n, ['merhaba', 'selam', 'slm', 'gunaydin', 'iyi gunler', 'iyi aksamlar'])) return botSay(rnd(['Merhaba 👋 Size nasıl yardımcı olabilirim?', 'Selam 😊 Ne öğrenmek istersiniz?']), { buttons: MENU });
    if (any(n, ['tesekkur', 'sagol', 'eyvallah', 'tsk', 'eline saglik'])) return botSay(rnd(['Rica ederim 😊', 'Ne demek, her zaman 🙏']));
    // Birleşik sorular: en fazla iki cevap
    var parts = n.split(/ ve | ayrica |,| peki /).map(function (x) { return x.trim(); }).filter(Boolean);
    var answers = [], cta = null, seen = {};
    for (var i = 0; i < parts.length && answers.length < 2; i++) {
      var r = topicOf(parts[i]);
      if (r && !seen[r.k.id]) { seen[r.k.id] = 1; answers.push(r.text); if (r.k.cta && !cta) cta = r.k.cta; }
    }
    if (!answers.length) { var whole = topicOf(n); if (whole) { answers.push(whole.text); cta = whole.k.cta; } }
    if (answers.length) return botSay(answers.join('\n\n'), cta ? { cta: CTA[cta]() } : null);
    botSay('Bu konuda net bilgim yok, işletmeye sizin için sorabilirim 😊 Şunlardan birini de seçebilirsiniz:', { buttons: MENU });
  }

  // ---- İpucu kutucukları ve giriş
  var hints = document.getElementById('wa-hints');
  function hideHints() { if (hints) hints.hidden = true; }
  if (hints) Array.prototype.forEach.call(hints.querySelectorAll('button'), function (b) {
    b.addEventListener('click', function () { visitor(b.textContent); });
  });
  input.addEventListener('input', function () {
    if (input.value.length > MAX) input.value = input.value.slice(0, MAX);
    sendBtn.classList.toggle('send', input.value.trim() !== '');
    sendBtn.setAttribute('aria-label', input.value.trim() ? 'Gönder' : 'Sesli mesaj (demoda kapalı)');
  });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var t = input.value.trim();
    if (!t) { toast('Demoda sesli mesaj yok, yazarak deneyin 🙂'); return; }
    input.value = '';
    sendBtn.classList.remove('send');
    visitor(t);
  });
  Array.prototype.forEach.call(root.querySelectorAll('[data-demo-off]'), function (b) {
    b.addEventListener('click', function () { toast('Demo\'da bu düğme çalışmaz'); });
  });
  // Hizmet listesi (alttan açılan sayfa)
  BILGI.hizmetler.forEach(function (s) {
    var b = el('button', 'wa-opt');
    b.type = 'button';
    b.appendChild(el('span', '', s.ad));
    b.appendChild(el('small', '', s.dk + ' dk · ' + s.fiyat));
    b.addEventListener('click', function () { closeSheet(); visitor(s.ad); chooseService(s); });
    sheet.querySelector('.wa-sheet-list').appendChild(b);
  });
  sheet.querySelector('.wa-sheet-close').addEventListener('click', closeSheet);
  sheet.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeSheet(); });

  // ---- Başlat / baştan başlat
  var started = false;
  var welcomeCount = log.children.length;
  function start() {
    if (started) return;
    started = true;
    botSay('Merhaba 👋 ' + BILGI.ad + "'e hoş geldiniz. Size nasıl yardımcı olabilirim?", { buttons: MENU });
  }
  function reset() {
    queue = Promise.resolve();
    st = {};
    while (log.children.length > welcomeCount) log.removeChild(log.lastChild);
    sheet.hidden = true;
    if (hints) hints.hidden = false;
    started = false;
    start();
  }
  var resetBtn = document.getElementById('demo-reset');
  if (resetBtn) resetBtn.addEventListener('click', reset);

  // Durum çubuğu saati ziyaretçinin saatinden
  var clock = document.getElementById('wa-clock');
  function tick() { if (clock) clock.textContent = nowHM(); }
  tick();
  var clockTimer = null;

  // Görününce başla; ekran dışındayken saat ve süzülme animasyonu durur
  var stage = root.closest('.stage') || root;
  function visible(on) {
    stage.classList.toggle('paused', !on);
    if (on) { start(); tick(); if (!clockTimer) clockTimer = setInterval(tick, 30000); }
    else if (clockTimer) { clearInterval(clockTimer); clockTimer = null; }
  }
  if ('IntersectionObserver' in window) new IntersectionObserver(function (en) { visible(en[0].isIntersecting); }, { threshold: 0.3 }).observe(root);
  else visible(true);

  // Gerçek bot düğmesi yalnızca numara girilince görünür
  var real = document.getElementById('demo-real');
  if (real && /^\d{10,15}$/.test(DEMO_WHATSAPP_NUMBER)) {
    real.href = 'https://wa.me/' + DEMO_WHATSAPP_NUMBER + '?text=' + encodeURIComponent('Merhaba');
    real.hidden = false;
  }
})();
