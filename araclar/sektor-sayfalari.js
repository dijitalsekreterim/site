// Sektör sayfalarını ve rehber sayfasını üretir: node araclar/sektor-sayfalari.js
// Başlık, alt bilgi, telefon demosu ve stil ana sayfadan (index.html) alınır; böylece hepsi aynı kalır.
// Üretilen dosyalar: sektor.css, kuafor/index.html, berber/index.html, guzellik-merkezi/index.html,
// rehber/google-randevu-linki/index.html. Ana sayfayı değiştirdikten sonra bu komutu yeniden çalıştırın.
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const index = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const between = (s, a, b) => { const i = s.indexOf(a); const j = s.indexOf(b, i + a.length); if (i < 0 || j < 0) throw new Error('bulunamadı: ' + a); return s.slice(i, j + b.length); };
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Ana sayfadaki göreli bağlantılar alt klasörde de çalışsın
const absolute = (html) => html
  .replace(/href="#"/g, 'href="/"')
  .replace(/href="#([a-z-]+)"/g, 'href="/#$1"')
  .replace(/href="([a-z-]+\.html)"/g, 'href="/$1"');

const css = between(index, '<style>', '</style>').slice('<style>'.length, -'</style>'.length);
const header = absolute(between(index, '<header>', '</header>'));
const footer = absolute(between(index, '<footer>', '</footer>'));
const floatBtn = between(index, '<a class="wa-float"', '</a>');
const stage = between(index, '<div class="stage">', '<div class="demo-under">').slice(0, -'<div class="demo-under">'.length);
const demoUnder = between(index, '<div class="demo-under">', '</a>\n      </div>');
const showcaseScript = between(index, '<script data-vitrin>', '</script>');

fs.writeFileSync(path.join(ROOT, 'sektor.css'), css.trim() + '\n');

const SEKTORLER = {
  kuafor: {
    yol: 'kuafor', demo: 'kuafor', ad: 'Örnek Kuaför', kisa: 'Kuaför',
    title: 'Kuaförler için WhatsApp randevu asistanı | Dijital Sekreterim',
    desc: 'Kuaförünüze WhatsApp’tan gelen randevu mesajlarını 7/24 cevaplayan, takvime yazan ve müşteriye hatırlatan asistan. 3 gün ücretsiz deneyin.',
    h1: 'Makas elinizdeyken WhatsApp’a <em>sekreteriniz</em> cevap versin.',
    lead: 'Boya beklerken, fön çekerken telefona bakamadığınız mesajları Dijital Sekreterim cevaplar: boş saati sunar, randevuyu takvime yazar, bir gün önce hatırlatır.',
    hints: ['Cumartesi açık mısınız?', 'Boya ne kadar sürer?', 'Saç kesimi kaç para?', 'Yarın randevu'],
    dertler: [
      ['Boya yaparken telefon çalıyor', 'Elinizde boya varken cevap veremediğiniz müşteri başka kuaföre yazıyor.', 'Asistan o an cevaplar, boş saatleri gösterir, randevuyu yazar.'],
      ['Aynı sorular gün boyu', '“Fiyat ne?”, “Kaçta açıksınız?”, “Boya kaç saat?” mesajları saatlerinizi alıyor.', 'Panelde girdiğiniz bilgilerle bu soruları kendisi cevaplar.'],
      ['Gelmeyen müşteri, boş koltuk', 'Unutulan randevular günün en değerli saatlerini boşa harcıyor.', 'Bir gün önce “Geliyorum / Ertele / İptal” düğmeli hatırlatma gider.'],
    ],
    vitrin: 'Ali yarın 15:00 saç kesimi',
    sss: [
      ['Boya gibi uzun işlemlerde arada başka randevu verebilir mi?', 'Evet. Hizmete bekleme süresi tanımlarsanız (ör. 30 dk sürme, 40 dk bekleme) bekleme süresine sığan kısa bir randevu aynı ustaya verilebilir.'],
      ['Müşteri istediği ustayı seçebilir mi?', 'Evet. Personel ekleyip “Müşteri seçebilsin” derseniz bot hangi ustadan almak istediğini sorar; “farketmez” diyene boş olan usta atanır.'],
      ['Telefonla gelen randevuları nereye yazarım?', 'Panelde tek cümleyle yazarsınız: “Ali yarın 15:00 saç kesimi”. Bot aynı takvimi kullandığı için çakışma olmaz.'],
      ['Fiyatları her zaman söylemek zorunda mıyım?', 'Hayır. Hizmete fiyat yazmazsanız bot fiyat söylemez; yazdığınız bilgiler dışında bir şey uydurmaz.'],
    ],
  },
  berber: {
    yol: 'berber', demo: 'berber', ad: 'Örnek Berber', kisa: 'Berber',
    title: 'Berberler için WhatsApp randevu asistanı | Dijital Sekreterim',
    desc: 'Berberinize WhatsApp’tan gelen “sıra var mı?” mesajlarını 7/24 cevaplayan, randevuyu yazan ve hatırlatan asistan. 3 gün ücretsiz deneyin.',
    h1: '“Sıra var mı usta?” sorusuna <em>siz tıraştayken</em> cevap gitsin.',
    lead: 'Dijital Sekreterim WhatsApp’a gelen mesajları gece gündüz cevaplar, boş saati sunar, randevuyu deftere değil takvime yazar ve müşteriye hatırlatır.',
    hints: ['Pazar açık mısınız?', 'Saç sakal kaç para?', 'Hangi ustalar var?', 'Bugün randevu'],
    dertler: [
      ['Dükkân doluyken mesaj birikiyor', 'Koltukta müşteri varken gelen “sıra var mı?” mesajları cevapsız kalıyor.', 'Asistan anında cevaplar, boş saati sunar, sırayı randevuya çevirir.'],
      ['Defter karışıyor', 'Telefonla, yüz yüze, mesajla alınan randevular birbirine giriyor.', 'Hepsi tek takvimde; panele tek cümleyle de yazabilirsiniz.'],
      ['Akşam saatleri boş kalıyor', 'Gelemeyecek müşteri haber vermediği için en yoğun saat boşa gidiyor.', 'Hatırlatmada “Ertele” düğmesi var; boşalan saat bekleyen müşteriye teklif edilir.'],
    ],
    vitrin: 'Mert cuma 18:30 saç sakal',
    sss: [
      ['Randevusuz gelen müşterileri ne yapacağım?', 'Panelde “Şimdi geldi” düğmesiyle tek dokunuşla takvime eklersiniz; bot o saati başkasına vermez.'],
      ['Müşteri ustasını seçebilir mi?', 'Evet. Ustaları ekleyip seçtirmeyi açarsanız bot sorar; seçmeyen müşteriye boş olan usta atanır.'],
      ['Gelmeyen müşteri için bir şey yapılıyor mu?', 'Panelde “Gelmedi” işaretlerseniz, iki kez gelmeyen müşteriden bot yeni randevuda nazikçe ek onay ister.'],
      ['Kurulum ne kadar sürer?', 'Numaranızı bağlayıp hizmet ve saatlerinizi girdikten sonra bot hazırdır; çoğu işletme ilk gün kullanmaya başlar.'],
    ],
  },
  guzellik: {
    yol: 'guzellik-merkezi', demo: 'guzellik', ad: 'Örnek Güzellik Merkezi', kisa: 'Güzellik merkezi',
    title: 'Güzellik merkezleri için WhatsApp randevu asistanı | Dijital Sekreterim',
    desc: 'Lazer, cilt bakımı ve manikür randevularını WhatsApp’tan 7/24 alan, cihaz ve kabin doluluğuna bakan, seansı hatırlatan asistan. 3 gün ücretsiz deneyin.',
    h1: 'Lazer, cilt bakımı, manikür: <em>randevular WhatsApp’ta</em> kendiliğinden dolsun.',
    lead: 'Dijital Sekreterim müşterinin seçtiği bölgelere göre süreyi hesaplar, cihaz ve kabin boşsa randevuyu yazar, paket seansının zamanı gelince haber verir.',
    hints: ['Lazer kaç seans?', 'Cilt bakımı kaç para?', 'Lazerden önce ağda olur mu?', 'Perşembe randevu'],
    dertler: [
      ['Cihaz tek, uzman çok', 'İki uzman aynı saate lazer randevusu verince cihaz çakışıyor.', 'Bot uzman ve cihaz / kabin birlikte boşsa saat önerir; çakışma olmaz.'],
      ['Bölgeye göre süre değişiyor', 'Koltuk altı ile tüm bacak aynı süre değil; yanlış süre günü karıştırıyor.', 'Müşteri bölgeleri seçer, süre ve fiyat toplamı otomatik hesaplanır.'],
      ['Paket seansları unutuluyor', 'Seans aralığı geçen müşteri dönmüyor, paket yarım kalıyor.', 'Seans zamanı gelince bot bir kez hatırlatır; “kaç seansım kaldı?” sorusunu da cevaplar.'],
    ],
    vitrin: 'Ayşe perşembe 11:00 lazer koltuk altı',
    sss: [
      ['Müşteriye sağlık sorusu soruluyor mu?', 'Hayır. Bot hamilelik, ilaç ya da cilt hastalığı gibi sorular sormaz; müşteri yazarsa bunu kaydetmez ve uzmanla yüz yüze konuşmasını önerir.'],
      ['Sadece kadın müşteri kabul ediyoruz, bot bunu söyler mi?', 'Evet. Ayarı açarsanız bot randevu başında ve sorulduğunda nazikçe belirtir. Müşteri kadın ya da erkek uzman da seçebilir.'],
      ['Lazer öncesi ve sonrası bilgileri gönderebilir miyim?', 'Evet. Hizmet başına “randevu öncesi” metni hatırlatmayla, “randevu sonrası” metni randevudan 2 saat sonra gider. Örnek metinler düzenlenebilir taslaktır.'],
      ['Cihaz atış sayısını takip edebilir miyim?', 'Evet. Randevu sonrası atış sayısını girersiniz; panel aylık toplamı ve bakım zamanını gösterir.'],
    ],
  },
};

const COMPARE = `<section id="neden-whatsapp">
  <div class="wrap">
    <div class="section-head center">
      <span class="eyebrow">Neden WhatsApp?</span>
      <h2>Müşteriniz zaten WhatsApp’ta.</h2>
      <p class="lead" style="margin-top:14px">Yeni bir uygulama, üyelik ya da bağlantı yok. Müşteri her gün kullandığı yerden yazar.</p>
    </div>
    <div class="cmp-wrap"><table class="cmp">
      <caption class="sr-only">Randevu alma yollarının karşılaştırması</caption>
      <thead><tr><th scope="col"></th><th scope="col">Telefonla / defterle</th><th scope="col">Bağlantı açılan online sistem</th><th scope="col" class="us">Dijital Sekreterim<br><small>WhatsApp içinde</small></th></tr></thead>
      <tbody>
        <tr><th scope="row">Müşteri uygulama indirir mi?</th><td>Hayır</td><td>Çoğu zaman üyelik ya da uygulama ister</td><td class="us">Hayır, WhatsApp yeterli</td></tr>
        <tr><th scope="row">7/24 cevap</th><td>Mesai saatinde</td><td>Var ama soru cevaplamaz</td><td class="us">Var, sorulara da cevap verir</td></tr>
        <tr><th scope="row">Hatırlatma kanalı</th><td>Siz ararsanız</td><td>E-posta ya da SMS</td><td class="us">WhatsApp, düğmeli</td></tr>
        <tr><th scope="row">Kurulum süresi</th><td>Yok, ama her şey sizde</td><td>Sayfa, menü, ödeme ayarları</td><td class="us">Numarayı bağla, hizmetleri gir</td></tr>
        <tr><th scope="row">Müşteri alışkanlığı</th><td>Aramayı sevmeyen çok</td><td>Bağlantıyı açmak gerekir</td><td class="us">Her gün kullandığı uygulama</td></tr>
      </tbody>
    </table></div>
  </div>
</section>`;

const showcase = (text) => `<section id="panel-vitrin">
  <div class="wrap vitrin-grid">
    <div>
      <span class="eyebrow">Panel özelliği</span>
      <h2>Telefonla gelen randevuyu tek cümleyle yazın.</h2>
      <p class="lead" style="margin-top:14px">İşletme panelinde tek bir kutu: söyleyin ya da yazın, kaydetmeden önce size gösterir. Bot aynı takvimi kullandığı için çakışma olmaz.</p>
    </div>
    <div class="vitrin" aria-label="Panel örneği: '${esc(text)}' yazınca randevu takvime eklenir">
      <div class="v-box"><span class="v-label">Tek cümleyle randevu</span><span class="v-input"><span class="v-type" style="--n:${[...text].length}">${esc(text)}</span></span><span class="v-btn">Ekle</span></div>
      <div class="v-cal"><div class="v-row"><span>14:00</span><i></i></div><div class="v-row"><span>15:00</span><i class="v-new"><b>${esc(text.split(' ')[0])}</b> · ${esc(text.split(' ').slice(3).join(' ') || 'randevu')}</i></div><div class="v-row"><span>16:00</span><i></i></div></div>
      <p class="v-note">Örnek görüntüdür; gerçek panelde de aynı şekilde çalışır.</p>
    </div>
  </div>
</section>`;

function page({ title, desc, canonical, body, demo }) {
  return `<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="https://dijitalsekreterim.com.tr${canonical}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Dijital Sekreterim">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="https://dijitalsekreterim.com.tr${canonical}">
<meta property="og:image" content="https://dijitalsekreterim.com.tr/og-image.png">
<meta property="og:locale" content="tr_TR">
<meta name="theme-color" content="#0E7490">
<link rel="stylesheet" href="/sektor.css">
</head>
<body class="alt-sayfa">
<!-- Bu dosya araclar/sektor-sayfalari.js ile üretildi; elle değiştirmeyin. -->

${header}

<main>
${body}
</main>

${floatBtn}

${footer}
${showcaseScript}
${demo ? '<script src="/demo.js" defer></script>' : ''}
</body>
</html>
`;
}

function sectorPage(s) {
  const phone = stage
    .replace('<div class="wa" id="demo">', `<div class="wa" id="demo" data-sektor="${s.demo}">`)
    .replace(/Örnek Kuaför/g, s.ad)
    .replace(/<div class="wa-hints" id="wa-hints" aria-label="Örnek sorular">[\s\S]*?<\/div>/, `<div class="wa-hints" id="wa-hints" aria-label="Örnek sorular">${s.hints.map((h) => `<button type="button">${esc(h)}</button>`).join('')}</div>`);
  const body = `<section class="hero">
  <div class="blob b1"></div><div class="blob b2"></div>
  <div class="wrap hero-grid">
    <div>
      <span class="badge"><i></i> ${esc(s.kisa)} için · 3 gün ücretsiz deneyin</span>
      <h1>${s.h1}</h1>
      <p class="lead">${esc(s.lead)}</p>
      <div class="hero-ctas">
        <a class="btn btn-primary" href="https://api.dijitalsekreterim.com.tr/panel/kayit">3 gün ücretsiz dene</a>
        <a class="btn btn-ghost" href="#sektor-sss">Sık sorulanlar</a>
      </div>
      <p class="hero-note">Aylık 399 TL'den başlayan paketler · Kart bilgisi istenmez</p>
    </div>
    <div>
      ${phone}${demoUnder}
    </div>
  </div>
</section>

<section class="problem">
  <div class="wrap">
    <div class="section-head">
      <span class="eyebrow">${esc(s.kisa)} sahiplerinin 3 derdi</span>
      <h2>Ve Dijital Sekreterim’in cevabı</h2>
    </div>
    <div class="cards3">
${s.dertler.map(([t, d, c]) => `      <div class="card"><h3>${esc(t)}</h3><p>${esc(d)}</p><p class="cozum"><b>Çözüm:</b> ${esc(c)}</p></div>`).join('\n')}
    </div>
  </div>
</section>

${COMPARE}

${showcase(s.vitrin)}

<section id="sektor-sss">
  <div class="wrap">
    <div class="section-head center">
      <span class="eyebrow">Sık sorulan sorular</span>
      <h2>${esc(s.kisa)} için aklınıza takılanlar</h2>
    </div>
    <div class="faq">
${s.sss.map(([q, a]) => `      <details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('\n')}
    </div>
  </div>
</section>

<section class="cta-band">
  <div class="wrap center">
    <h2>3 gün ücretsiz deneyin</h2>
    <p class="lead">Kart bilgisi istenmez. Beğenmezseniz hiçbir şey ödemezsiniz.</p>
    <a class="btn btn-primary" href="https://api.dijitalsekreterim.com.tr/panel/kayit">3 gün ücretsiz dene</a>
    <p class="other-sectors">Diğer sektörler: ${Object.values(SEKTORLER).filter((x) => x !== s).map((x) => `<a href="/${x.yol}/">${esc(x.kisa)}</a>`).join(' · ')} · <a href="/rehber/google-randevu-linki/">Google profilinize randevu linki</a></p>
  </div>
</section>`;
  return page({ title: s.title, desc: s.desc, canonical: `/${s.yol}/`, body, demo: true });
}

// Rehber: sade çizimler (Google logosu ya da ekran görüntüsü yok)
const ill = {
  panel: `<svg viewBox="0 0 240 150" role="img" aria-label="Panelde Randevu linki sayfası"><rect x="10" y="10" width="220" height="130" rx="14" fill="#fff" stroke="#C9E6EC" stroke-width="3"/><rect x="10" y="10" width="220" height="28" rx="14" fill="#0E7490"/><rect x="26" y="56" width="120" height="10" rx="5" fill="#E6F4F7"/><rect x="26" y="76" width="188" height="26" rx="8" fill="#F6FAFB" stroke="#C9E6EC"/><rect x="36" y="85" width="120" height="8" rx="4" fill="#0E7490"/><rect x="156" y="112" width="58" height="18" rx="9" fill="#F97316"/></svg>`,
  profil: `<svg viewBox="0 0 240 150" role="img" aria-label="İşletme profilinde düzenleme menüsü"><rect x="10" y="10" width="220" height="130" rx="14" fill="#fff" stroke="#C9E6EC" stroke-width="3"/><circle cx="44" cy="46" r="18" fill="#E6F4F7"/><rect x="72" y="36" width="110" height="10" rx="5" fill="#0F2A33"/><rect x="72" y="52" width="70" height="8" rx="4" fill="#C9E6EC"/><rect x="26" y="82" width="86" height="22" rx="11" fill="#0E7490"/><rect x="122" y="82" width="86" height="22" rx="11" fill="#F6FAFB" stroke="#C9E6EC"/><rect x="26" y="114" width="182" height="8" rx="4" fill="#E6F4F7"/></svg>`,
  alan: `<svg viewBox="0 0 240 150" role="img" aria-label="Randevu bağlantısı alanına yapıştırma"><rect x="10" y="10" width="220" height="130" rx="14" fill="#fff" stroke="#C9E6EC" stroke-width="3"/><rect x="26" y="30" width="96" height="10" rx="5" fill="#0F2A33"/><rect x="26" y="52" width="188" height="28" rx="8" fill="#F6FAFB" stroke="#0E7490" stroke-width="2"/><rect x="36" y="62" width="130" height="8" rx="4" fill="#0E7490"/><rect x="150" y="104" width="64" height="22" rx="11" fill="#0E7490"/></svg>`,
  sonuc: `<svg viewBox="0 0 240 150" role="img" aria-label="Müşteri Randevu düğmesine dokunur, WhatsApp sohbeti açılır"><rect x="10" y="10" width="100" height="130" rx="16" fill="#fff" stroke="#C9E6EC" stroke-width="3"/><rect x="24" y="96" width="72" height="22" rx="11" fill="#F97316"/><path d="M120 75h22" stroke="#0E7490" stroke-width="4" stroke-linecap="round"/><path d="M136 66l9 9-9 9" fill="none" stroke="#0E7490" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><rect x="150" y="10" width="80" height="130" rx="16" fill="#ECE5DD" stroke="#C9E6EC" stroke-width="3"/><rect x="150" y="10" width="80" height="24" rx="12" fill="#075E54"/><rect x="160" y="96" width="62" height="18" rx="9" fill="#DCF8C6"/></svg>`,
};

function guidePage() {
  const steps = [
    ['Randevu bağlantınızı kopyalayın', 'Dijital Sekreterim panelinde <b>Randevu linki</b> sayfasını açın ve bağlantınızı kopyalayın. Bağlantı şöyle görünür: <code>https://api.dijitalsekreterim.com.tr/r/isletme-adiniz</code>. Dokunan müşteri doğrudan sizinle WhatsApp sohbetine gelir ve bot karşılar.', ill.panel],
    ['Google’da işletme profilinizi açın', 'Telefonunuzda Google’da işletmenizin adını aratın ya da Google Haritalar’da işletmenizi bulun. İşletme sahibi olarak giriş yaptıysanız profilinizin yönetim seçenekleri görünür. <b>Profili düzenle</b> bölümüne girin.', ill.profil],
    ['Bağlantıyı randevu alanına yapıştırın', 'İletişim bilgileri arasında <b>randevu bağlantısı</b> (ya da “Randevu”, “Rezervasyon”) alanını bulun ve kopyaladığınız bağlantıyı yapıştırıp kaydedin. Google menü adlarını zaman zaman değiştirebilir; alanı bulamazsanız profilinizin “web sitesi” alanına da ekleyebilirsiniz.', ill.alan],
    ['Müşteri “Randevu”ya dokunur, WhatsApp açılır', 'Google onayladıktan sonra profilinizde randevu düğmesi görünür (bu birkaç gün sürebilir). Müşteri dokununca WhatsApp’ta size hazır bir mesajla yazar; bot boş saatleri sunar ve randevuyu takvime yazar.', ill.sonuc],
  ];
  const body = `<section class="guide">
  <div class="wrap">
    <div class="section-head">
      <span class="eyebrow">Rehber</span>
      <h1>Google profilinize randevu linki ekleyin</h1>
      <p class="lead" style="margin-top:14px">Sizi Google’da bulan müşteri tek dokunuşla WhatsApp’tan randevu alsın. 4 adım, yaklaşık 5 dakika.</p>
    </div>
    <ol class="g-steps">
${steps.map(([t, d, svg], i) => `      <li class="g-step"><div class="g-ill">${svg}</div><div><h2><span class="g-no">${i + 1}</span> ${esc(t)}</h2><p>${d}</p></div></li>`).join('\n')}
    </ol>
    <div class="card g-tip"><h3>Başka nerelere ekleyebilirim?</h3><p>Aynı bağlantıyı Instagram profilinize, web sitenize ve kartvizitinize ekleyebilirsiniz. Panelde aynı sayfada QR kod ve yazdırılabilir A5 afiş de var; kasaya ya da vitrine asabilirsiniz.</p></div>
    <p class="other-sectors">Sektör sayfaları: ${Object.values(SEKTORLER).map((x) => `<a href="/${x.yol}/">${esc(x.kisa)}</a>`).join(' · ')}</p>
  </div>
</section>`;
  return page({ title: 'Google profilinize randevu linki ekleyin | Dijital Sekreterim', desc: 'Google işletme profilinize WhatsApp randevu bağlantınızı adım adım ekleyin; müşteri tek dokunuşla randevu alsın.', canonical: '/rehber/google-randevu-linki/', body, demo: false });
}

for (const s of Object.values(SEKTORLER)) {
  fs.mkdirSync(path.join(ROOT, s.yol), { recursive: true });
  fs.writeFileSync(path.join(ROOT, s.yol, 'index.html'), sectorPage(s));
}
fs.mkdirSync(path.join(ROOT, 'rehber', 'google-randevu-linki'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'rehber', 'google-randevu-linki', 'index.html'), guidePage());

// Ana sayfadaki "Neden WhatsApp?" ve panel vitrini, işaretli yer arasına yazılır
{
  const A = '<!-- ana-bolumler:basla (araclar/sektor-sayfalari.js üretir) -->', B = '<!-- ana-bolumler:bitir -->';
  const cur = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const i = cur.indexOf(A), j = cur.indexOf(B);
  if (i < 0 || j < 0) throw new Error('index.html içinde ana-bolumler işaretleri yok');
  fs.writeFileSync(path.join(ROOT, 'index.html'), cur.slice(0, i + A.length) + '\n' + COMPARE + '\n\n' + showcase('Ali yarın 15:00 saç kesimi') + '\n' + cur.slice(j));
}
console.log('Üretildi: sektor.css, ' + Object.values(SEKTORLER).map((s) => s.yol + '/index.html').join(', ') + ', rehber/google-randevu-linki/index.html');
