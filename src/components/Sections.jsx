import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { communityNotes, featuredQuote } from '../data/products'
import { BrandMark } from './Icons'

export function Story() {
  return (
    <section className="section story" id="story">
      <div className="container story-grid">
        <div className="story-art reveal">
          <div className="story-card big photo-card">
            <img src="/images/story-roast.jpg" alt="Taze kavrulmuş nitelikli kahve çekirdekleri" className="story-photo" />
            <div className="story-photo-overlay">
              <span className="year">2019</span>
              <p>Kadıköy'de 12 m²'lik bir atölyede, tek bir kavurma makinesiyle başladık.</p>
            </div>
          </div>
          <div className="story-card craft-card">
            <img src="/images/story-craft.jpg" alt="Portafiltre, çekirdek ve taze espresso hazırlığı" className="story-photo" />
          </div>
          <div className="story-card small alt">
            <b>14</b><small>Ülkeden çiftlik</small>
            <span className="story-mini-divider" />
            <b>38t</b><small>Yıllık kavrum</small>
          </div>
        </div>
        <div className="story-copy reveal">
          <span className="kicker">Hikayemiz</span>
          <h2>Tohumdan fincana, her adımda özen.</h2>
          <p>
            Mira, iyi kahvenin herkesin hakkı olduğuna inanan bir avuç kahve tutkununun hayali olarak doğdu.
            Bugün 14 ülkedeki küçük üreticilerle doğrudan çalışıyor, her çekirdeğin hikayesini sizinle paylaşıyoruz.
          </p>
          <ul className="checklist">
            <li>Her parti, Q-Grader sertifikalı ekibimiz tarafından tadılır</li>
            <li>Çiftçilere piyasa fiyatının %30 üzerinde ödeme</li>
            <li>Kavrum tarihi her pakette açıkça yazılır</li>
          </ul>
        </div>
      </div>
    </section>
  )
}

const plans = [
  { id: 'w2', label: '2 Haftada Bir', price: 299, save: '%12' },
  { id: 'm1', label: 'Ayda Bir', price: 319, save: '%6' },
]

export function Subscribe() {
  const [plan, setPlan] = useState('w2')
  const [bags, setBags] = useState(2)
  const [modalOpen, setModalOpen] = useState(false)
  const current = plans.find(p => p.id === plan)
  const total = current.price * bags

  useEffect(() => {
    if (!modalOpen) return
    const onKey = e => e.key === 'Escape' && setModalOpen(false)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [modalOpen])

  return (
    <section className="section subscribe" id="subscribe">
      <div className="container">
        <div className="sub-card reveal">
          <div className="sub-copy">
            <span className="kicker light">Mira Abonelik</span>
            <h2>Kahveniz hiç bitmesin.</h2>
            <p>Seçtiğiniz sıklıkta, kavurma ustamızın seçtiği taze kahveler kapınızda. İstediğiniz zaman durdurun veya iptal edin.</p>
            <ul>
              <li>✓ Her gönderide ücretsiz kargo</li>
              <li>✓ Abonelere özel limitli seriler</li>
              <li>✓ Taahhüt yok</li>
            </ul>
          </div>
          <div className="sub-builder">
            <h4>Planını oluştur</h4>
            <div className="plan-list">
              {plans.map(p => (
                <button key={p.id} className={plan === p.id ? 'active' : ''} onClick={() => setPlan(p.id)}>
                  <span>{p.label}</span>
                  <small>{p.save} indirim</small>
                </button>
              ))}
            </div>
            <div className="bag-picker">
              <span>Paket sayısı (250g)</span>
              <div className="qty light">
                <button onClick={() => setBags(b => Math.max(1, b - 1))} aria-label="Paket azalt">−</button>
                <span>{bags}</span>
                <button onClick={() => setBags(b => Math.min(6, b + 1))} aria-label="Paket arttır">+</button>
              </div>
            </div>
            <div className="sub-total">
              <span>Gönderi başı</span>
              <b>₺{total.toLocaleString('tr-TR')}</b>
            </div>
            <button className="btn btn-cream w-full" onClick={() => setModalOpen(true)}>Aboneliği Başlat</button>
          </div>
        </div>
      </div>

      {modalOpen && createPortal(
        <div className="overlay" onClick={() => setModalOpen(false)}>
          <div className="modal sub-modal" role="dialog" aria-modal="true" aria-label="Abonelik Özeti" onClick={e => e.stopPropagation()}>
            <button className="close" onClick={() => setModalOpen(false)} aria-label="Kapat">×</button>
            <div className="sub-modal-body">
              <div className="check">✓</div>
              <span className="kicker">Mira Abonelik</span>
              <h2>Abonelik planınız hazır!</h2>
              <p className="modal-desc">Kavurma ustamızın seçtiği taze çekirdekler seçtiğiniz sıklıkta ücretsiz kargo ile kapınıza gelecek.</p>
              <dl className="specs">
                <div><dt>Gönderim Sıklığı</dt><dd>{current.label}</dd></div>
                <div><dt>Paket Sayısı</dt><dd>{bags} × 250g ({bags * 250}g)</dd></div>
                <div><dt>Abonelik Avantajı</dt><dd>{current.save} indirim + Ücretsiz Kargo</dd></div>
                <div><dt>Gönderi Başı Tutar</dt><dd>₺{total.toLocaleString('tr-TR')}</dd></div>
              </dl>
              <small className="demo-note">Bu bir demo projedir — gerçek abonelik veya ücretlendirme başlatılmamıştır.</small>
              <button className="btn btn-dark w-full" onClick={() => setModalOpen(false)}>Tamam</button>
            </div>
          </div>
        </div>,
        document.body
      )}
    </section>
  )
}

export function Reviews() {
  return (
    <section className="section reviews" id="reviews">
      <div className="container">
        <div className="editorial-grid">
          <figure className="featured-quote reveal">
            <span className="kicker">{featuredQuote.eyebrow}</span>
            <blockquote>“{featuredQuote.quote}”</blockquote>
            <figcaption>
              <div>
                <strong>{featuredQuote.author}</strong>
                <span>{featuredQuote.role}</span>
              </div>
              <span className="lot-tag">{featuredQuote.lot}</span>
            </figcaption>
          </figure>

          <div className="community-notes">
            {communityNotes.map(n => (
              <article key={n.title} className="note-card reveal">
                <span className="note-tag">{n.tag}</span>
                <h3>{n.title}</h3>
                <p>{n.body}</p>
                <span className="note-meta">{n.meta}</span>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export function Newsletter() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)
  return (
    <section className="newsletter">
      <div className="container news-inner reveal">
        <div>
          <h3>İlk siparişinde %15 indirim</h3>
          <p>Yeni kavrumlar, demleme rehberleri ve sürpriz kampanyalardan ilk sen haberdar ol.</p>
        </div>
        {sent ? (
          <p className="news-ok">Teşekkürler! İndirim kodun: <b>MERHABA15</b></p>
        ) : (
          <form onSubmit={e => { e.preventDefault(); if (email.includes('@')) setSent(true) }}>
            <input type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="E-posta adresin" />
            <button className="btn btn-dark">Abone Ol</button>
          </form>
        )}
      </div>
    </section>
  )
}

export function Footer({ onSelectCategory }) {
  const goCategory = cat => e => {
    e.preventDefault()
    onSelectCategory(cat)
    document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <a href="#top" className="brand"><span className="brand-mark"><BrandMark size={18} /></span> Mira</a>
          <p>İstanbul'da küçük partiler halinde kavrulan nitelikli kahve.</p>
        </div>
        <div>
          <h5>Mağaza</h5>
          <a href="#shop" onClick={goCategory('single')}>Tek Köken</a>
          <a href="#shop" onClick={goCategory('blend')}>Harmanlar</a>
          <a href="#shop" onClick={goCategory('gear')}>Ekipman</a>
        </div>
        <div><h5>Kurumsal</h5><a href="#story">Hikayemiz</a><a href="#subscribe">Abonelik</a><a href="#reviews">Tadım Notları</a></div>
        <div>
          <h5>İletişim</h5>
          <span>Moda Cad. No:42, Kadıköy</span>
          <a href="mailto:merhaba@miracoffee.co">merhaba@miracoffee.co</a>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Mira Coffee Roasters</span>
        <span>Demo proje · React ile geliştirildi</span>
      </div>
    </footer>
  )
}
