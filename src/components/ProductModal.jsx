import { useEffect, useState } from 'react'
import { formatPrice, useCart } from '../context/CartContext'

const grinds = ['Çekirdek', 'Espresso', 'Filtre', 'French Press', 'Türk Kahvesi']

export default function ProductModal({ product, onClose }) {
  const { add, setOpen } = useCart()
  const [qty, setQty] = useState(1)
  const [grind, setGrind] = useState('Çekirdek')
  const isGear = product.type === 'gear'

  useEffect(() => {
    const onKey = e => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [onClose])

  const handleAdd = () => {
    add(product, qty, isGear ? '—' : grind)
    onClose()
    setOpen(true)
  }

  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" role="dialog" aria-modal="true" aria-label={product.name} onClick={e => e.stopPropagation()}>
        <button className="close" onClick={onClose} aria-label="Kapat">×</button>
        <div className="modal-media">
          <img src={product.image} alt={product.name} className="modal-photo" />
        </div>
        <div className="modal-body">
          <span className="kicker">{product.origin}</span>
          <h2>{product.name}</h2>
          <div className="rating">★ {product.rating} <small>· {product.reviews} değerlendirme</small></div>
          <p className="modal-desc">{product.desc}</p>

          {!isGear && (
            <dl className="specs">
              <div><dt>Kavrum</dt><dd>{product.roast}</dd></div>
              <div><dt>Ağırlık</dt><dd>250g</dd></div>
              <div><dt>Tadım Notları</dt><dd>{product.notes.join(', ')}</dd></div>
            </dl>
          )}

          {!isGear && (
            <div className="option">
              <span>Öğütme</span>
              <div className="grind-list">
                {grinds.map(g => (
                  <button key={g} className={g === grind ? 'active' : ''} onClick={() => setGrind(g)}>{g}</button>
                ))}
              </div>
            </div>
          )}

          <div className="modal-actions">
            <div className="qty">
              <button onClick={() => setQty(q => Math.max(1, q - 1))} aria-label="Azalt">−</button>
              <span>{qty}</span>
              <button onClick={() => setQty(q => q + 1)} aria-label="Arttır">+</button>
            </div>
            <button className="btn btn-dark grow" onClick={handleAdd}>
              Sepete Ekle · {formatPrice(product.price * qty)}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
