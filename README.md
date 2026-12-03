# ☕ Mira Coffee Roasters — React E-Ticaret Demo

Nitelikli kahve markası için tasarlanmış, tamamen çalışan bir e-ticaret vitrin sitesi.
**Portfolyo projesi** olarak geliştirilmiştir.

## Özellikler
- 🛒 **Sepet sistemi** — Context API + `useReducer`, `localStorage` ile kalıcı
- 🔍 **Canlı arama, kategori filtresi ve sıralama** (tadım notlarına göre bile arama)
- 🪟 **Ürün detay modalı** — öğütme seçimi, adet, dinamik fiyat
- 🚚 **Ücretsiz kargo ilerleme çubuğu**
- 💳 **Ödeme formu** — anlık doğrulama, kart numarası / tarih maskeleme, başarı ekranı
- 📦 **Abonelik planı oluşturucu**
- 🎨 Ürün görselleri SVG ile çizildi (harici görsel yok, çok hızlı)
- 📱 Tamamen responsive, erişilebilir (ESC ile kapatma, aria etiketleri), `prefers-reduced-motion` desteği

## Teknolojiler
React 19 · Vite · Saf CSS (CSS değişkenleri, `color-mix`, grid)

## Çalıştırma
```bash
npm install
npm run dev      # geliştirme
npm run build    # production build -> dist/
```

## Yayınlama
`npm run build` sonrası oluşan `dist/` klasörünü Netlify Drop veya Vercel'e yükleyin.

> Bu bir demo projedir; gerçek ödeme alınmaz.
