import { useEffect, useMemo, useRef, useState } from 'react'
import { categories, products } from '../data/products'
import ProductCard from './ProductCard'
import { SearchIcon } from './Icons'

const sortOptions = [
  { id: 'popular', label: 'En Popüler', fn: (a, b) => b.reviews - a.reviews },
  { id: 'rating', label: 'En Yüksek Puan', fn: (a, b) => b.rating - a.rating },
  { id: 'priceAsc', label: 'Fiyat: Artan', fn: (a, b) => a.price - b.price },
  { id: 'priceDesc', label: 'Fiyat: Azalan', fn: (a, b) => b.price - a.price },
]

function SortSelect({ value, onChange }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  const current = sortOptions.find(o => o.id === value) || sortOptions[0]

  useEffect(() => {
    if (!open) return
    const onDocClick = e => { if (ref.current && !ref.current.contains(e.target)) setOpen(false) }
    const onKey = e => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('mousedown', onDocClick)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDocClick)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div className={`sort-select ${open ? 'open' : ''}`} ref={ref}>
      <button
        type="button"
        className="sort-trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen(o => !o)}
      >
        <span>{current.label}</span>
        <svg className="sort-chevron" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
      {open && (
        <ul className="sort-menu" role="listbox" aria-label="Sıralama seçenekleri">
          {sortOptions.map(opt => (
            <li key={opt.id} role="option" aria-selected={opt.id === value}>
              <button
                type="button"
                className={opt.id === value ? 'active' : ''}
                onClick={() => { onChange(opt.id); setOpen(false) }}
              >
                <span>{opt.label}</span>
                {opt.id === value && (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                )}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default function Shop({ onSelect, category, onCategoryChange }) {
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState('popular')

  const list = useMemo(() => {
    const q = query.trim().toLocaleLowerCase('tr')
    const sorter = sortOptions.find(o => o.id === sort)?.fn || sortOptions[0].fn
    return products
      .filter(p => category === 'all' || p.category === category)
      .filter(p => !q || [p.name, p.origin, ...p.notes].join(' ').toLocaleLowerCase('tr').includes(q))
      .sort(sorter)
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
              <SearchIcon size={16} />
              <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Ara: çikolata, Kenya..." />
            </label>
            <SortSelect value={sort} onChange={setSort} />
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
