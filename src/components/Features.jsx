import { FlameIcon, HandshakeIcon, LeafIcon, TruckIcon } from './Icons'

const items = [
  { Icon: FlameIcon, title: 'Taze Kavrum', text: 'Siparişiniz geldikten sonra kavrulur, asla rafta beklemez.' },
  { Icon: HandshakeIcon, title: 'Doğrudan Ticaret', text: 'Çiftçilerle aracısız çalışır, adil fiyat öderiz.' },
  { Icon: TruckIcon, title: 'Ücretsiz Kargo', text: '₺750 ve üzeri siparişlerde Türkiye\'nin her yerine.' },
  { Icon: LeafIcon, title: 'Sürdürülebilir', text: 'Kompostlanabilir ambalaj, karbon nötr teslimat.' },
]

export default function Features() {
  return (
    <section className="features">
      <div className="container features-grid">
        {items.map(({ Icon, title, text }) => (
          <div key={title} className="feature reveal">
            <span className="feature-icon"><Icon size={20} /></span>
            <div>
              <h4>{title}</h4>
              <p>{text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
