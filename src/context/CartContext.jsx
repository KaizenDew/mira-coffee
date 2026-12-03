import { createContext, useContext, useEffect, useMemo, useReducer, useState, useCallback } from 'react'

const CartContext = createContext(null)
const STORAGE_KEY = 'mira-cart'
const COUPON_KEY = 'mira-coupon'
export const FREE_SHIPPING = 750
export const SHIPPING_FEE = 49
export const VALID_COUPONS = {
  MERHABA15: { code: 'MERHABA15', rate: 0.15, label: '%15 indirim' },
}

function reducer(state, action) {
  switch (action.type) {
    case 'add': {
      const existing = state.find(i => i.id === action.item.id && i.grind === action.item.grind)
      if (existing) {
        return state.map(i => (i === existing ? { ...i, qty: i.qty + action.item.qty } : i))
      }
      return [...state, action.item]
    }
    case 'qty':
      return state
        .map(i => (i.key === action.key ? { ...i, qty: i.qty + action.delta } : i))
        .filter(i => i.qty > 0)
    case 'remove':
      return state.filter(i => i.key !== action.key)
    case 'clear':
      return []
    default:
      return state
  }
}

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(reducer, [], () => {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [] } catch { return [] }
  })
  const [couponCode, setCouponCode] = useState(() => {
    try {
      const saved = localStorage.getItem(COUPON_KEY)
      return saved && VALID_COUPONS[saved] ? saved : null
    } catch {
      return null
    }
  })
  const [isOpen, setOpen] = useState(false)
  const [toast, setToast] = useState(null)

  useEffect(() => { localStorage.setItem(STORAGE_KEY, JSON.stringify(items)) }, [items])
  useEffect(() => {
    if (couponCode) localStorage.setItem(COUPON_KEY, couponCode)
    else localStorage.removeItem(COUPON_KEY)
  }, [couponCode])

  const notify = useCallback(msg => {
    setToast({ msg, id: Date.now() })
  }, [])

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(null), 2600)
    return () => clearTimeout(t)
  }, [toast])

  const applyCoupon = useCallback(raw => {
    const normalized = (raw || '').trim().toUpperCase()
    if (!normalized) return { ok: false, error: 'Lütfen bir indirim kodu girin.' }
    const found = VALID_COUPONS[normalized]
    if (!found) return { ok: false, error: 'Geçersiz indirim kodu. Örnek: MERHABA15' }
    setCouponCode(found.code)
    return { ok: true, coupon: found }
  }, [])

  const removeCoupon = useCallback(() => setCouponCode(null), [])

  const value = useMemo(() => {
    const count = items.reduce((s, i) => s + i.qty, 0)
    const subtotal = items.reduce((s, i) => s + i.qty * i.price, 0)
    const coupon = couponCode ? VALID_COUPONS[couponCode] : null
    const discount = coupon && subtotal > 0 ? Math.round(subtotal * coupon.rate) : 0
    const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING ? 0 : SHIPPING_FEE
    const total = Math.max(0, subtotal - discount + shipping)
    return {
      items, count, subtotal, coupon, discount, shipping, total,
      isOpen, setOpen, toast, notify,
      applyCoupon, removeCoupon,
      add: (product, qty = 1, grind = 'Çekirdek') => {
        dispatch({ type: 'add', item: { key: `${product.id}-${grind}`, id: product.id, name: product.name, price: product.price, color: product.color, accent: product.accent, image: product.image, type: product.type, grind, qty } })
        notify(`${product.name} sepete eklendi`)
      },
      changeQty: (key, delta) => dispatch({ type: 'qty', key, delta }),
      remove: key => dispatch({ type: 'remove', key }),
      clear: () => { dispatch({ type: 'clear' }); setCouponCode(null) },
    }
  }, [items, couponCode, isOpen, toast, notify, applyCoupon, removeCoupon])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export const useCart = () => useContext(CartContext)

export const formatPrice = n => `₺${n.toLocaleString('tr-TR')}`
