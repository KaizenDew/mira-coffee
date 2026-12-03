export const categories = [
  { id: 'all', label: 'Tümü' },
  { id: 'single', label: 'Tek Köken' },
  { id: 'blend', label: 'Harman' },
  { id: 'decaf', label: 'Kafeinsiz' },
  { id: 'gear', label: 'Ekipman' },
]

export const products = [
  {
    id: 1, name: 'Etiyopya Yirgacheffe', category: 'single', price: 420, rating: 4.9, reviews: 128,
    origin: 'Etiyopya', roast: 'Açık', notes: ['Yasemin', 'Bergamot', 'Limon'],
    color: '#e8b04b', accent: '#7a4a12', badge: 'Çok Satan',
    image: '/images/products/p1-ethiopia.jpg',
    desc: 'Çiçeksi aroması ve parlak asiditesiyle kahvenin anavatanından gelen eşsiz bir deneyim. Filtre demlemeler için ideal.',
  },
  {
    id: 2, name: 'Kolombiya Huila', category: 'single', price: 385, rating: 4.8, reviews: 96,
    origin: 'Kolombiya', roast: 'Orta', notes: ['Karamel', 'Kırmızı Elma', 'Fındık'],
    color: '#c8553d', accent: '#4a1a10',
    image: '/images/products/p2-colombia.jpg',
    desc: 'And Dağları\'nın yüksek rakımlı çiftliklerinden. Dengeli gövde, tatlı ve yumuşak bir bitiş.',
  },
  {
    id: 3, name: 'Mira House Blend', category: 'blend', price: 340, rating: 4.9, reviews: 312,
    origin: 'Brezilya & Guatemala', roast: 'Orta-Koyu', notes: ['Bitter Çikolata', 'Kakao', 'Melas'],
    color: '#2f4858', accent: '#e8d5b7', badge: 'İmza',
    image: '/images/products/p3-house.jpg',
    desc: 'Kavurma ustamızın imza harmanı. Espresso ve sütlü içecekler için kusursuz bir temel.',
  },
  {
    id: 4, name: 'Kenya AA Nyeri', category: 'single', price: 460, rating: 4.7, reviews: 64,
    origin: 'Kenya', roast: 'Açık', notes: ['Frenk Üzümü', 'Greyfurt', 'Domates'],
    color: '#8e3b46', accent: '#f6e7d8', badge: 'Yeni',
    image: '/images/products/p4-kenya.jpg',
    desc: 'Canlı meyvemsi asidite ve şarabımsı karakter. Üçüncü dalga kahve severlerin favorisi.',
  },
  {
    id: 5, name: 'Sabah Ritüeli', category: 'blend', price: 310, rating: 4.6, reviews: 187,
    origin: 'Brezilya & Hindistan', roast: 'Koyu', notes: ['Kavrulmuş Badem', 'Karamel', 'Baharat'],
    color: '#5c3d2e', accent: '#f2c57c',
    image: '/images/products/p5-morning.jpg',
    desc: 'Güne güçlü başlamak isteyenler için yoğun gövdeli, düşük asiditeli bir harman.',
  },
  {
    id: 6, name: 'Gece Yarısı Decaf', category: 'decaf', price: 360, rating: 4.5, reviews: 52,
    origin: 'Meksika', roast: 'Orta', notes: ['Sütlü Çikolata', 'Vanilya', 'Şeftali'],
    color: '#3d405b', accent: '#f4f1de',
    image: '/images/products/p6-decaf.jpg',
    desc: 'Swiss Water yöntemiyle kimyasalsız kafeinsizleştirildi. Lezzetten ödün yok, uykudan da.',
  },
  {
    id: 7, name: 'Guatemala Antigua', category: 'single', price: 395, rating: 4.8, reviews: 88,
    origin: 'Guatemala', roast: 'Orta', notes: ['Tütsü', 'Kakao', 'Portakal'],
    color: '#6a994e', accent: '#f2e8cf',
    image: '/images/products/p7-guatemala.jpg',
    desc: 'Volkanik topraklarda yetişen, kompleks ve baharatlı karakterli bir klasik.',
  },
  {
    id: 8, name: 'Mira V60 Seti', category: 'gear', price: 890, rating: 4.9, reviews: 41,
    origin: 'Ekipman', roast: '—', notes: ['Seramik Dripper', '100 Filtre', 'Cam Sürahi'],
    color: '#d4a373', accent: '#3a2618', type: 'gear',
    image: '/images/products/p8-v60.jpg',
    desc: 'Evde nitelikli filtre kahve demlemek için ihtiyacınız olan her şey tek kutuda.',
  },
]

export const featuredQuote = {
  eyebrow: 'Barista & Tadım Masası',
  quote: 'V60’ta 1:16 oranla 2:45’te aldığımız yasemin ve bergamot berraklığı, İstanbul’daki küçük kavurmacılar arasında nadir yakaladığımız bir tutarlılık.',
  author: 'Kerem Arslan',
  role: 'Baş Barista, Fırın & Kahve — Cihangir',
  lot: 'Etiyopya Yirgacheffe · Lot #24-08',
}

export const communityNotes = [
  {
    tag: 'Mekan İş Ortağı',
    title: 'House Blend ile 6 aydır aynı espresso profili',
    body: 'Sabah yoğunluğunda shot tutarlılığı bizim için her şey. Kavrum tarihinden itibaren 7. günden sonra krema ve bitter çikolata dengesi tam oturuyor.',
    meta: 'Derya Özkan · Moda, Kadıköy',
  },
  {
    tag: 'Haftalık Abone',
    title: 'Kavrum tarihini pakette görmek fark yaratıyor',
    body: 'İki haftada bir iki paket alıyorum; geçen ay gelen Kenya AA Nyeri soğuk demlemede frenk üzümü notasıyla şaşırttı.',
    meta: 'Cemil Karahan · Urla, İzmir',
  },
]
