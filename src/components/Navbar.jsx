import { useEffect, useState } from 'react'
import { useCart } from '../context/CartContext'
import { BagIcon, BrandMark } from './Icons'

const links = [
  { href: '#brewlab', label: 'Brew Lab' },
  { href: '#shop', label: 'Mağaza' },
  { href: '#story', label: 'Hikayemiz' },
  { href: '#subscribe', label: 'Abonelik' },
  { href: '#reviews', label: 'Tadım Notları' },
]

export default function Navbar() {
  const { count, setOpen } = useCart()
  const [scrolled, setScrolled] = useState(false)
  const [menu, setMenu] = useState(false)
  const [bump, setBump] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!count) return
    setBump(true)
    const t = setTimeout(() => setBump(false), 400)
    return () => clearTimeout(t)
  }, [count])

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : 'over-hero'}`}>
      <div className="container nav-inner">
        <a href="#top" className="brand">
          <span className="brand-mark"><BrandMark size={18} /></span> Mira<span className="brand-sub">Roastery</span>
        </a>
        <nav className={`nav-menu ${menu ? 'open' : ''}`}>
          {links.map(l => (
            <a key={l.href} href={l.href} onClick={() => setMenu(false)}>{l.label}</a>
          ))}
        </nav>
        <div className="nav-actions">
          <button className={`cart-btn ${bump ? 'bump' : ''}`} onClick={() => setOpen(true)} aria-label="Sepeti aç">
            <BagIcon size={20} />
            {count > 0 && <span className="cart-count">{count}</span>}
          </button>
          <button className={`burger ${menu ? 'open' : ''}`} onClick={() => setMenu(m => !m)} aria-label="Menü">
            <span /><span />
          </button>
        </div>
      </div>
    </header>
  )
}
