import { formatPrice, useCart } from '../context/CartContext'

export default function ProductCard({ product, onSelect }) {
  const { add } = useCart()
  const p = product

  return (
    <article className="product-card" onClick={() => onSelect(p)}>
      <div className="product-media">
        {p.badge && <span className="badge">{p.badge}</span>}
        <img src={p.image} alt={p.name} className="product-photo" loading="lazy" />
        <div className="product-hover-bar">
          <span>Detayları İncele</span>
          <span aria-hidden="true">→</span>
        </div>
      </div>
      <div className="product-body">
        <div className="product-meta">
          <span>{p.origin}{p.altitude && p.altitude !== '—' ? ` · ${p.altitude}` : ''}</span>
          <span className="rating">★ {p.rating}</span>
        </div>
        <h3>{p.name}</h3>
        <div className="notes">
          {p.notes.map(n => <span key={n}>{n}</span>)}
        </div>
        {p.roastLevel > 0 && (
          <div className="roast-meter" aria-label={`Kavrum: ${p.roast}`}>
            <span>{p.roast}</span>
            <div className="roast-dots" aria-hidden="true">
              {[1, 2, 3, 4, 5].map(n => (
                <i key={n} className={n <= p.roastLevel ? 'on' : ''} />
              ))}
            </div>
          </div>
        )}
        <div className="product-foot">
          <strong>{formatPrice(p.price)}</strong>
          <button
            className="add-btn"
            onClick={e => { e.stopPropagation(); add(p) }}
            aria-label={`${p.name} sepete ekle`}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden="true">
              <path d="M8 3v10M3 8h10" />
            </svg>
          </button>
        </div>
      </div>
    </article>
  )
}
