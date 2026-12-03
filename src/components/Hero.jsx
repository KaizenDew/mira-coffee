export default function Hero() {
  return (
    <section className="hero-cine" id="top">
      <div className="hero-bg" aria-hidden="true">
        <img src="/images/hero-brew.jpg" alt="" className="hero-bg-img" />
        <div className="hero-scrim" />
      </div>

      <div className="container hero-cine-inner">
        <div className="hero-cine-copy">
          <span className="hero-eyebrow">Kadıköy Kavurma Atölyesi · Haftalık Küçük Parti</span>
          <h1>
            <span>Ateş, zaman</span>
            <span>ve <em>tek köken</em>.</span>
          </h1>
          <p>
            14 ülkedeki mikro çiftliklerden doğrudan seçilen çekirdekleri İstanbul'daki
            atölyemizde küçük partiler halinde kavuruyor, 48 saat içinde fincanınıza ulaştırıyoruz.
          </p>
          <div className="hero-actions">
            <a href="#shop" className="btn btn-cream">Kavrumları Keşfet</a>
            <a href="#brewlab" className="btn btn-glass">Damak Tadına Göre Bul</a>
          </div>
        </div>
      </div>
    </section>
  )
}
