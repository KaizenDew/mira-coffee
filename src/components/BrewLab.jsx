import { useMemo, useState } from 'react'
import { brewMethods, products, tasteProfiles } from '../data/products'
import { formatPrice, useCart } from '../context/CartContext'

export default function BrewLab({ onSelectProduct }) {
  const [methodId, setMethodId] = useState('v60')
  const [tasteId, setTasteId] = useState('balanced')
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
        <div className="brewlab-shell">
          <div className="brewlab-controls">
            <span className="kicker light">Brew Lab</span>
            <h2>Damak tadına göre <em>doğru çekirdeği</em> bul.</h2>
            <p className="brewlab-lead">
              Demleme yöntemini ve sevdiğin karakteri seç; sana uygun lotu ve barista reçetesini anında gösterelim.
            </p>

            <div className="lab-group">
              <span className="lab-label">Demleme Yöntemi</span>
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
              <span className="lab-label">Tat Karakteri</span>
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
                <img
                  src={methodId === 'coldbrew' ? '/images/brewlab-cold.jpg' : match.image}
                  alt={match.name}
                />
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

            <div className="lab-profile-row">
              <div><small>Asidite</small><span>{match.profileText.acidity}</span></div>
              <div><small>Gövde</small><span>{match.profileText.body}</span></div>
              <div><small>Tatlılık</small><span>{match.profileText.sweetness}</span></div>
              <div><small>Bitiş</small><span>{match.profileText.finish}</span></div>
            </div>

            <div className="lab-recipe">
              <span className="lab-recipe-title">{method.label} Reçetesi · {method.grind} Öğütme</span>
              <div className="lab-recipe-grid">
                <div><small>Kahve</small><b>{method.dose}</b></div>
                <div><small>Su</small><b>{method.water}</b></div>
                <div><small>Sıcaklık</small><b>{method.temp}</b></div>
                <div><small>Süre</small><b>{method.time}</b></div>
              </div>
            </div>

            <div className="lab-actions">
              <button type="button" className="btn btn-cream lab-add-btn" onClick={handleQuickAdd}>
                Sepete Ekle · {formatPrice(match.price)}
              </button>
              <button type="button" className="btn btn-glass" onClick={() => onSelectProduct(match)}>
                Detayları Gör
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
