# site

dijitalsekreterim.com.tr tanıtım sitesi: düz HTML/CSS, kütüphane ve dış yazı tipi yok.

- **Maskot Takvi:** Logo, favicon ve sitedeki Takvi çizimleri bot deposundaki `src/takvi.js` ile aynı SVG'den üretildi. `favicon.svg` 16 px'de okunsun diye sadeleştirilmiş sürümdür. `favicon.ico` (16/32/48), `apple-touch-icon.png` (180) ve `og-image.png` (1200×630) bu SVG'lerden çıkarıldı.
- **404 sayfası:** `404.html`. Sunucu bulunamayan adreslerde bu dosyayı göstermiyorsa nginx'te `error_page 404 /404.html;` gerekir (Coolify'daki statik sunucu ayarına bakın).
- **Yorumlar bölümü:** `index.html` içinde `id="yorumlar"` gizli durur; yalnızca gerçek ve izinli yorumlarla açın.
- **Ödeme bandı:** Alt bilgideki VISA / Mastercard / TROY yazıları geçicidir; PayTR'nin resmi logo bandıyla değiştirilmeli.
- **Canlı sohbet demosu:** Ana sayfadaki telefon, `demo.js` ile tarayıcıda çalışan etkileşimli bir sohbet. Örnek işletme bilgileri dosyanın başındaki `BILGI` nesnesinde. Ağ isteği, çerez ya da yerel depolama yok. `DEMO_WHATSAPP_NUMBER` doldurulunca "Gerçek botu WhatsApp'ta dene" düğmesi görünür; `DEMO_TEMA = 'koyu'` her zaman koyu temayı açar (varsayılan: telefonun temasına uyar, koyu öncelikli).
