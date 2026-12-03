import { useMemo, useState } from 'react'
import { brewMethods, products, tasteProfiles } from '../data/products'
import { formatPrice, useCart } from '../context/CartContext'

const profileLabels = [
  { key: 'acidity', label: 'Asidite' },
  { key: 'body', label: 'Gövde' },
  { key: 'sweetness', label: 'Tatlılık' },
  { key: 'aroma', label: 'Aroma' },
]

export default function BrewLab({ onSelectProduct }) {
  const [methodId, setMethodId] = useState('v60')
  const [tasteId, setTasteId] = useState('floral')
  const { add, setOpen } = useCart()

  const method = brewMethods.find(m => m.id === methodId) || brewMethods[0]

  const match = useMemo(() => {
    const coffees = products.filter(p => p.type !== 'gear')
    return (
      coffees.find(p => p.tasteMatch === tasteId && p.brewMatch?.includes(methodId)) ||
      coffees.find(p => p.tasteMatch === tasteId) ||
      coffees[0]
    )
  }, [methodId, tasteId])

  const handleQuickAdd = () => {
    add(match, 1, method.grind)
    setOpen(true)
  }

  return (
    <section className="section brewlab" id="brewlab">
      <div className="container">
        <div className="brewlab-shell reveal">
          <div className="brewlab-controls">
            <span className="kicker light">İnteraktif Eşleştirme · Brew Lab</span>
            <h2>Damak tadına göre <em>kusursuz çekirdeği</em> bul.</h2>
            <p className="brewlab-lead">
              Demleme ekipmanını ve sevdiğin tat karakterini seç; sana en uygun lotu, tat profilini ve barista reçetesini anında çıkaralım.
            </p>

            <div className="lab-group">
              <span className="lab-label">01 · Nasıl demliyorsun?</span>
              <div className="lab-pills">
                {brewMethods.map(m => (
                  <button
                    key={m.id}
                    type="button"
                    className={methodId === m.id ? 'active' : ''}
                    onClick={() => setMethodId(m.id)}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="lab-group">
              <span className="lab-label">02 · Hangi karakteri seversin?</span>
              <div className="lab-tastes">
                {tasteProfiles.map(t => (
                  <button
                    key={t.id}
                    type="button"
                    className={tasteId === t.id ? 'active' : ''}
                    onClick={() => setTasteId(t.id)}
                  >
                    <strong>{t.label}</strong>
                    <small>{t.sub}</small>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="brewlab-result" key={`${match.id}-${method.id}`}>
            <div className="lab-result-top">
              <div className="lab-photo">
                <img src={match.image} alt={match.name} />
                <span className="lab-match-tag">En İyi Eşleşme</span>
              </div>
              <div className="lab-result-info">
                <small>{match.origin} · {match.altitude} · {match.roast} Kavrum</small>
                <h3>{match.name}</h3>
                <div className="lab-notes">
                  {match.notes.map(n => <span key={n}>{n}</span>)}
                </div>
                <p>{match.desc}</p>
              </div>
            </div>

            <div className="lab-meters">
              {profileLabels.map(item => (
                <div key={item.key} className="lab-meter">
                  <div>
                    <span>{item.label}</span>
                    <b>{match.profile[item.key]}/100</b>
                  </div>
                  <div className="meter-track">
                    <i style={{ width: `${match.profile[item.key]}%` }} />
                  </div>
                </div>
              ))}
            </div>

            <div className="lab-recipe">
              <span className="lab-recipe-title">{method.label} Reçetesi</span>
              <div className="lab-recipe-grid">
                <div><small>Kahve</small><b>{method.dose}</b></div>
                <div><small>Su</small><b>{method.water}</b></div>
                <div><small>Sıcaklık</small><b>{method.temp}</b></div>
                <div><small>Süre</small><b>{method.time}</b></div>
              </div>
            </div>

            <div className="lab-actions">
              <button type="button" className="btn btn-gold grow" onClick={handleQuickAdd}>
                {method.grind} Öğütme ile Ekle · {formatPrice(match.price)}
              </button>
              <button type="button" className="btn btn-glass" onClick={() => onSelectProduct(match)}>
                Detay
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
