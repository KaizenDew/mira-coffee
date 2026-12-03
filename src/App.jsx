import { useCallback, useState } from 'react'
import { CartProvider, useCart } from './context/CartContext'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import BrewLab from './components/BrewLab'
import Features from './components/Features'
import Shop from './components/Shop'
import ProductModal from './components/ProductModal'
import CartDrawer from './components/CartDrawer'
import Checkout from './components/Checkout'
import Toast from './components/Toast'
import { Story, Subscribe, Reviews, Newsletter, Footer } from './components/Sections'

function Store() {
  const [selected, setSelected] = useState(null)
  const [checkout, setCheckout] = useState(false)
  const [category, setCategory] = useState('all')
  const { setOpen } = useCart()

  const closeModal = useCallback(() => setSelected(null), [])
  const openCheckout = () => { setOpen(false); setCheckout(true) }

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <BrewLab onSelectProduct={setSelected} />
        <Shop onSelect={setSelected} category={category} onCategoryChange={setCategory} />
        <Features />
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
