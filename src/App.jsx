import { useCallback, useEffect, useState } from 'react'
import { CartProvider, useCart } from './context/CartContext'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Features from './components/Features'
import Shop from './components/Shop'
import ProductModal from './components/ProductModal'
import CartDrawer from './components/CartDrawer'
import Checkout from './components/Checkout'
import Toast from './components/Toast'
import { Story, Subscribe, Reviews, Newsletter, Footer } from './components/Sections'

// Scroll'da ve hash atlamalarında beliren animasyonlar
function useReveal() {
  useEffect(() => {
    const revealVisible = () => {
      const vh = window.innerHeight || 800
      document.querySelectorAll('.reveal:not(.in)').forEach(el => {
        const rect = el.getBoundingClientRect()
        if (rect.top < vh + 60) el.classList.add('in')
      })
    }

    const revealTargetHash = hash => {
      if (!hash || hash.length < 2) return
      const target = document.getElementById(hash.slice(1))
      if (target) {
        if (target.classList.contains('reveal')) target.classList.add('in')
        target.querySelectorAll('.reveal').forEach(el => el.classList.add('in'))
      }
      setTimeout(revealVisible, 120)
      setTimeout(revealVisible, 450)
    }

    const obs = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('in'); obs.unobserve(e.target) }
      }),
      { threshold: 0.01, rootMargin: '0px 0px 80px 0px' }
    )

    const observe = () => {
      document.querySelectorAll('.reveal:not(.in)').forEach(el => obs.observe(el))
      revealVisible()
    }

    observe()
    if (window.location.hash) revealTargetHash(window.location.hash)

    const onHash = () => revealTargetHash(window.location.hash)
    const onClick = e => {
      const link = e.target.closest?.('a[href^="#"]')
      if (link) revealTargetHash(link.getAttribute('href'))
    }

    window.addEventListener('hashchange', onHash)
    window.addEventListener('scroll', revealVisible, { passive: true })
    document.addEventListener('click', onClick)
    const mo = new MutationObserver(observe)
    mo.observe(document.body, { childList: true, subtree: true })

    return () => {
      obs.disconnect()
      mo.disconnect()
      window.removeEventListener('hashchange', onHash)
      window.removeEventListener('scroll', revealVisible)
      document.removeEventListener('click', onClick)
    }
  }, [])
}

function Store() {
  const [selected, setSelected] = useState(null)
  const [checkout, setCheckout] = useState(false)
  const [category, setCategory] = useState('all')
  const { setOpen } = useCart()
  useReveal()

  const closeModal = useCallback(() => setSelected(null), [])
  const openCheckout = () => { setOpen(false); setCheckout(true) }

  return (
    <>
      <div className="announce">₺750 üzeri siparişlerde ücretsiz kargo · Kod <b>MERHABA15</b> ile ilk siparişe %15 indirim</div>
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Shop onSelect={setSelected} category={category} onCategoryChange={setCategory} />
        <Story />
        <Subscribe />
        <Reviews />
        <Newsletter />
      </main>
      <Footer onSelectCategory={setCategory} />
      <CartDrawer onCheckout={openCheckout} />
      {selected && <ProductModal product={selected} onClose={closeModal} />}
      {checkout && <Checkout onClose={() => setCheckout(false)} />}
      <Toast />
    </>
  )
}

export default function App() {
  return (
    <CartProvider>
      <Store />
    </CartProvider>
  )
}
