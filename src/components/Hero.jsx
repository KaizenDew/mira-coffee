import { useState } from 'react'
import { products } from '../data/products'

const marqueeItems = [
  'ETİYOPYA YİRGACHEFFE · 1.950M',
  'HAFTALIK KÜÇÜK PARTİ KAVRUM',
  'DOĞRUDAN ÇİFTLİK TİCARETİ',
  'KADIKÖY ROASTERY · EST. 2019',
  '48 SAATTE TAZE TESLİMAT',
  'SCA 84+ NİTELİKLİ ÇEKİRDEK',
]

export default function Hero({ onSelectProduct }) {
  const [spot, setSpot] = useState({ x: 68, y: 38 })
  const featured = products[0]

  const onMove = e => {
    const r = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - r.left) / r.width) * 100
    const y = ((e.clientY - r.top) / r.height) * 100
    setSpot({ x, y })
  }

  return (
    <section
      className="hero-cine"
      id="top"
      onMouseMove={onMove}
      style={{ '--sx': `${spot.x}%`, '--sy': `${spot.y}%` }}
    >
      <div className="hero-bg" aria-hidden="true">
        <img src="/images/hero-brew.jpg" alt="" className="hero-bg-img" />
        <div className="hero-scrim" />
        <div className="hero-spotlight" />
        <div className="hero-grain" />
      </div>

      <div className="container hero-cine-inner">
        <div className="hero-cine-top">
          <span className="hero-eyebrow">
            <span className="live-dot" /> Kadıköy Kavurma Atölyesi · Haftalık Taze Lot
          </span>
          <span className="hero-coords">40.9885° N · 29.0268° E</span>
        </div>

        <div className="hero-cine-main">
          <div className="hero-cine-copy">
            <h1>
              <span>Ateş, zaman</span>
              <span>ve <em>tek köken</em>.</span>
            </h1>
            <p>
              14 ülkedeki mikro çiftliklerden doğrudan seçilen çekirdekleri İstanbul'daki
              atölyemizde küçük partiler halinde kavuruyor, kavrumdan 48 saat içinde fincanınıza ulaştırıyoruz.
            </p>
            <div className="hero-actions">
              <a href="#shop" className="btn btn-gold">Kavrumları Keşfet →</a>
              <a href="#brewlab" className="btn btn-glass">Damak Tadına Göre Bul</a>
            </div>
          </div>

          <button
            type="button"
            className="hero-lot-card"
            onClick={() => onSelectProduct(featured)}
          >
            <div className="lot-thumb">
              <img src={featured.image} alt={featured.name} />
              <span className="lot-badge">Bu Haftanın Lotu</span>
            </div>
            <div className="lot-meta">
              <small>{featured.origin} · {featured.altitude} · {featured.process}</small>
              <strong>{featured.name}</strong>
              <div className="lot-notes">
                {featured.notes.map(n => <span key={n}>{n}</span>)}
              </div>
              <div className="lot-foot">
                <b>₺{featured.price}</b>
                <span className="lot-cta">İncele →</span>
              </div>
            </div>
          </button>
        </div>

        <div className="hero-metrics">
          <div><b>84+</b><span>SCA Tadım Puanı</span></div>
          <div><b>14</b><span>Üretici Ülke</span></div>
          <div><b>48s</b><span>Kavrumdan Kapıya</span></div>
          <div><b>4.9★</b><span>12.000+ Kahvesever</span></div>
        </div>
      </div>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...marqueeItems, ...marqueeItems].map((t, idx) => (
            <span key={idx}>{t}</span>
          ))}
        </div>
      </div>
    </section>
  )
}
