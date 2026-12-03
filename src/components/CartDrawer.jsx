import { useEffect, useState } from 'react'
import { FREE_SHIPPING, formatPrice, useCart } from '../context/CartContext'
import { products } from '../data/products'
import { BagIcon, TagIcon } from './Icons'

export default function CartDrawer({ onCheckout }) {
  const { items, isOpen, setOpen, subtotal, coupon, discount, shipping, total, changeQty, remove, applyCoupon, removeCoupon } = useCart()
  const [code, setCode] = useState('')
  const [couponError, setCouponError] = useState('')
  const progress = Math.min(100, (subtotal / FREE_SHIPPING) * 100)
  const left = FREE_SHIPPING - subtotal

  useEffect(() => {
    if (!isOpen) return
    const onKey = e => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [isOpen, setOpen])

  const handleApply = e => {
    e.preventDefault()
    const res = applyCoupon(code)
    if (res.ok) {
      setCode('')
      setCouponError('')
    } else {
      setCouponError(res.error)
    }
  }

  return (
    <>
      <div className={`drawer-backdrop ${isOpen ? 'show' : ''}`} onClick={() => setOpen(false)} />
      <aside className={`drawer ${isOpen ? 'open' : ''}`} aria-hidden={!isOpen}>
        <div className="drawer-head">
          <h3>Sepetim</h3>
          <button className="close" onClick={() => setOpen(false)} aria-label="Kapat">×</button>
        </div>

        {items.length > 0 && (
          <div className="ship-progress">
            <p>{left > 0 ? <>Ücretsiz kargo için <b>{formatPrice(left)}</b> daha ekleyin</> : <>Ücretsiz kargo hakkı kazandınız</>}</p>
            <div className="bar"><i style={{ width: `${progress}%` }} /></div>
          </div>
        )}

        <div className="drawer-items">
          {items.length === 0 ? (
            <div className="empty">
              <span className="empty-icon"><BagIcon size={32} /></span>
              <p>Sepetiniz şimdilik boş.</p>
              <a href="#shop" className="btn btn-dark" onClick={() => setOpen(false)}>Alışverişe Başla</a>
            </div>
          ) : items.map(i => {
            const img = i.image || products.find(p => p.id === i.id)?.image
            return (
              <div key={i.key} className="cart-item">
                <div className="cart-thumb">
                  {img && <img src={img} alt={i.name} className="cart-thumb-img" />}
                </div>
                <div className="cart-info">
                  <strong>{i.name}</strong>
                  <small>{i.grind !== '—' ? `250g · ${i.grind}` : 'Ekipman'}</small>
                  <div className="qty small">
                    <button onClick={() => changeQty(i.key, -1)} aria-label="Azalt">−</button>
                    <span>{i.qty}</span>
                    <button onClick={() => changeQty(i.key, 1)} aria-label="Arttır">+</button>
                  </div>
                </div>
                <div className="cart-right">
                  <strong>{formatPrice(i.price * i.qty)}</strong>
                  <button className="link" onClick={() => remove(i.key)}>Kaldır</button>
                </div>
              </div>
            )
          })}
        </div>

        {items.length > 0 && (
          <div className="drawer-foot">
            <div className="coupon-box">
              {coupon ? (
                <div className="coupon-applied">
                  <span className="inline-icon"><TagIcon size={14} /> <b>{coupon.code}</b> ({coupon.label}) uygulandı</span>
                  <button type="button" className="link" onClick={() => { removeCoupon(); setCouponError('') }}>Kaldır</button>
                </div>
              ) : (
                <form className="coupon-form" onSubmit={handleApply} noValidate>
                  <input
                    type="text"
                    value={code}
                    onChange={e => { setCode(e.target.value); if (couponError) setCouponError('') }}
                    placeholder="İndirim kodu (örn. MERHABA15)"
                    aria-label="İndirim kodu"
                  />
                  <button type="submit" className="btn btn-outline btn-sm">Uygula</button>
                </form>
              )}
              {couponError && <p className="coupon-err" role="alert">{couponError}</p>}
            </div>

            <div className="line"><span>Ara toplam</span><span>{formatPrice(subtotal)}</span></div>
            {discount > 0 && (
              <div className="line discount">
                <span>İndirim ({coupon.code})</span>
                <span>−{formatPrice(discount)}</span>
              </div>
            )}
            <div className="line"><span>Kargo</span><span>{shipping ? formatPrice(shipping) : 'Ücretsiz'}</span></div>
            <div className="line total"><span>Toplam</span><span>{formatPrice(total)}</span></div>
            <button className="btn btn-dark w-full" onClick={onCheckout}>Ödemeye Geç →</button>
          </div>
        )}
      </aside>
    </>
  )
}
