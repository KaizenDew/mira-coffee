import { formatPrice, useCart } from '../context/CartContext'

export default function ProductCard({ product, onSelect }) {
  const { add } = useCart()
  const p = product

  return (
    <article className="product-card" onClick={() => onSelect(p)}>
      <div className="product-media">
        {p.badge && <span className="badge">{p.badge}</span>}
        <img src={p.image} alt={p.name} className="product-photo" loading="lazy" />
        <span className="roast-pill">{p.type === 'gear' ? 'Ekipman' : `${p.roast} Kavrum`}</span>
      </div>
      <div className="product-body">
        <div className="product-meta">
          <span>{p.origin}</span>
          <span className="rating">★ {p.rating} <small>({p.reviews})</small></span>
        </div>
        <h3>{p.name}</h3>
        <div className="notes">
          {p.notes.map(n => <span key={n}>{n}</span>)}
        </div>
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
