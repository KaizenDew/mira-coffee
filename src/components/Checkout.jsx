import { useEffect, useState } from 'react'
import { formatPrice, useCart } from '../context/CartContext'
import { LockIcon, TagIcon } from './Icons'

const initial = { name: '', email: '', phone: '', address: '', city: '', card: '', exp: '', cvc: '' }

function validate(f) {
  const e = {}
  if (f.name.trim().length < 3) e.name = 'Ad soyad giriniz'
  if (!/^\S+@\S+\.\S+$/.test(f.email)) e.email = 'Geçerli bir e-posta giriniz'
  if (f.phone.replace(/\D/g, '').length < 10) e.phone = 'Geçerli bir telefon giriniz'
  if (f.address.trim().length < 10) e.address = 'Adres çok kısa'
  if (!f.city.trim()) e.city = 'Şehir giriniz'
  if (f.card.replace(/\s/g, '').length !== 16) e.card = '16 haneli kart numarası'
  if (!/^\d{2}\/\d{2}$/.test(f.exp)) e.exp = 'AA/YY'
  if (!/^\d{3}$/.test(f.cvc)) e.cvc = '3 hane'
  return e
}

const formatCard = v => v.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim()
const formatExp = v => v.replace(/\D/g, '').slice(0, 4).replace(/^(\d{2})(\d)/, '$1/$2')

export default function Checkout({ onClose }) {
  const { items, subtotal, coupon, discount, shipping, total, clear, applyCoupon, removeCoupon } = useCart()
  const [form, setForm] = useState(initial)
  const [errors, setErrors] = useState({})
  const [step, setStep] = useState('form') // form | loading | done
  const [orderNo] = useState(() => 'MR' + Math.floor(100000 + Math.random() * 900000))
  const [code, setCode] = useState('')
  const [couponError, setCouponError] = useState('')

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  const set = key => e => {
    let v = e.target.value
    if (key === 'card') v = formatCard(v)
    if (key === 'exp') v = formatExp(v)
    if (key === 'cvc') v = v.replace(/\D/g, '').slice(0, 3)
    setForm(f => ({ ...f, [key]: v }))
    if (errors[key]) setErrors(er => ({ ...er, [key]: undefined }))
  }

  const submit = e => {
    e.preventDefault()
    const errs = validate(form)
    setErrors(errs)
    if (Object.keys(errs).length) return
    setStep('loading')
    setTimeout(() => { setStep('done'); clear() }, 1600)
  }

  const handleApplyCoupon = e => {
    e.preventDefault()
    const res = applyCoupon(code)
    if (res.ok) {
      setCode('')
      setCouponError('')
    } else {
      setCouponError(res.error)
    }
  }

  const field = (key, label, props = {}) => (
    <label className={`field ${errors[key] ? 'invalid' : ''}`}>
      <span>{label}</span>
      <input value={form[key]} onChange={set(key)} {...props} />
      {errors[key] && <em>{errors[key]}</em>}
    </label>
  )

  return (
    <div className="overlay" onClick={step !== 'loading' ? onClose : undefined}>
      <div className="modal checkout" role="dialog" aria-modal="true" onClick={e => e.stopPropagation()}>
        {step !== 'loading' && <button className="close" onClick={onClose} aria-label="Kapat">×</button>}

        {step === 'done' ? (
          <div className="success">
            <div className="check">✓</div>
            <h2>Siparişiniz alındı!</h2>
            <p>Teşekkürler {form.name.split(' ')[0]}. Kahveniz şimdi kavruluyor.<br />Sipariş numaranız: <b>{orderNo}</b></p>
            <small>Bu bir demo projedir — gerçek ödeme alınmamıştır.</small>
            <button className="btn btn-dark" onClick={onClose}>Alışverişe Devam Et</button>
          </div>
        ) : (
          <div className="checkout-grid">
            <form onSubmit={submit} noValidate>
              <h2>Ödeme</h2>
              <h4>İletişim & Teslimat</h4>
              <div className="row">{field('name', 'Ad Soyad', { placeholder: 'Ayşe Yılmaz' })}{field('phone', 'Telefon', { placeholder: '05xx xxx xx xx', inputMode: 'tel' })}</div>
              {field('email', 'E-posta', { placeholder: 'ornek@mail.com', type: 'email' })}
              {field('address', 'Adres', { placeholder: 'Mahalle, sokak, no, daire' })}
              {field('city', 'Şehir', { placeholder: 'İstanbul' })}
              <h4>Kart Bilgileri</h4>
              {field('card', 'Kart Numarası', { placeholder: '4242 4242 4242 4242', inputMode: 'numeric' })}
              <div className="row">{field('exp', 'Son Kullanma', { placeholder: 'AA/YY', inputMode: 'numeric' })}{field('cvc', 'CVC', { placeholder: '123', inputMode: 'numeric' })}</div>
              <button className="btn btn-dark w-full" disabled={step === 'loading'}>
                {step === 'loading' ? <span className="spinner" /> : `${formatPrice(total)} Öde`}
              </button>
              <p className="secure inline-icon"><LockIcon size={13} /> 256-bit SSL ile güvenli ödeme (demo)</p>
            </form>
            <aside className="summary">
              <h4>Sipariş Özeti</h4>
              {items.map(i => (
                <div key={i.key} className="sum-item">
                  <span className="dot" style={{ background: i.color }} />
                  <span>{i.name} <small>× {i.qty}</small></span>
                  <b>{formatPrice(i.price * i.qty)}</b>
                </div>
              ))}
              <hr />
              <div className="coupon-box">
                {coupon ? (
                  <div className="coupon-applied">
                    <span className="inline-icon"><TagIcon size={14} /> <b>{coupon.code}</b> ({coupon.label})</span>
                    <button type="button" className="link" onClick={() => { removeCoupon(); setCouponError('') }}>Kaldır</button>
                  </div>
                ) : (
                  <div className="coupon-form">
                    <input
                      type="text"
                      value={code}
                      onChange={e => { setCode(e.target.value); if (couponError) setCouponError('') }}
                      onKeyDown={e => { if (e.key === 'Enter') handleApplyCoupon(e) }}
                      placeholder="İndirim kodu (MERHABA15)"
                      aria-label="İndirim kodu"
                    />
                    <button type="button" className="btn btn-outline btn-sm" onClick={handleApplyCoupon}>Uygula</button>
                  </div>
                )}
                {couponError && <p className="coupon-err" role="alert">{couponError}</p>}
              </div>
              <hr />
              <div className="line"><span>Ara toplam</span><span>{formatPrice(subtotal)}</span></div>
              {discount > 0 && (
                <div className="line discount">
                  <span>İndirim ({coupon.code})</span>
                  <span>−{formatPrice(discount)}</span>
                </div>
              )}
              <div className="line"><span>Kargo</span><span>{shipping ? formatPrice(shipping) : 'Ücretsiz'}</span></div>
              <div className="line total"><span>Toplam</span><span>{formatPrice(total)}</span></div>
            </aside>
          </div>
        )}
      </div>
    </div>
  )
}
