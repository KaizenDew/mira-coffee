import { useMemo, useState } from 'react'
import { categories, products } from '../data/products'
import ProductCard from './ProductCard'
import { SearchIcon } from './Icons'

const sorters = {
  popular: (a, b) => b.reviews - a.reviews,
  priceAsc: (a, b) => a.price - b.price,
  priceDesc: (a, b) => b.price - a.price,
  rating: (a, b) => b.rating - a.rating,
}

export default function Shop({ onSelect, category, onCategoryChange }) {
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState('popular')

  const list = useMemo(() => {
    const q = query.trim().toLocaleLowerCase('tr')
    return products
      .filter(p => category === 'all' || p.category === category)
      .filter(p => !q || [p.name, p.origin, ...p.notes].join(' ').toLocaleLowerCase('tr').includes(q))
      .sort(sorters[sort])
  }, [category, query, sort])

  return (
    <section className="section shop" id="shop">
      <div className="container">
        <div className="section-head reveal">
          <span className="kicker">Mağaza</span>
          <h2>Bu haftanın kavrumları</h2>
          <p>Damak zevkinize uygun kahveyi bulun — tadım notlarına göre bile arayabilirsiniz.</p>
        </div>

        <div className="toolbar reveal">
          <div className="tabs" role="tablist">
            {categories.map(c => (
              <button key={c.id} role="tab" aria-selected={category === c.id} className={category === c.id ? 'active' : ''} onClick={() => onCategoryChange(c.id)}>
                {c.label}
              </button>
            ))}
          </div>
          <div className="toolbar-right">
            <label className="search">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
              <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Ara: çikolata, Kenya..." />
            </label>
            <select value={sort} onChange={e => setSort(e.target.value)} aria-label="Sırala">
              <option value="popular">En Popüler</option>
              <option value="rating">En Yüksek Puan</option>
              <option value="priceAsc">Fiyat: Artan</option>
              <option value="priceDesc">Fiyat: Azalan</option>
            </select>
          </div>
        </div>

        {list.length ? (
          <div className="product-grid">
            {list.map(p => <ProductCard key={p.id} product={p} onSelect={onSelect} />)}
          </div>
        ) : (
          <div className="empty">
            <span className="empty-icon"><SearchIcon size={28} /></span>
            <p>"{query}" için sonuç bulunamadı.</p>
            <button className="btn btn-outline" onClick={() => { setQuery(''); onCategoryChange('all') }}>Filtreleri temizle</button>
          </div>
        )}
      </div>
    </section>
  )
}
