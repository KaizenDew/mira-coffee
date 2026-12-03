export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="pill">Haftalık taze kavrum · Doğrudan ticaret</span>
          <h1>
            Her fincanda <em>bir hikaye</em> demleniyor.
          </h1>
          <p>
            Dünyanın en iyi çiftliklerinden seçilen çekirdekleri İstanbul'daki atölyemizde
            küçük partiler halinde kavuruyor, 48 saat içinde kapınıza getiriyoruz.
          </p>
          <div className="hero-actions">
            <a href="#shop" className="btn btn-dark">Kahveleri Keşfet</a>
            <a href="#subscribe" className="btn btn-outline">Aboneliği İncele</a>
          </div>
          <div className="hero-trust">
            <span className="trust-stars" aria-hidden="true">★★★★★</span>
            <div>
              <strong>4.9</strong> · 12.000+ mutlu kahvesever
            </div>
          </div>
        </div>

        <div className="hero-art">
          <div className="hero-photo-frame">
            <img
              src="/images/hero-brew.jpg"
              alt="Chemex ile el yapımı filtre kahve demleme"
              className="hero-photo"
            />
          </div>
          <div className="hero-tag tag-1"><b>84+</b><small>SCA Puanı</small></div>
          <div className="hero-tag tag-2"><b>48s</b><small>Kavrumdan kapınıza</small></div>
        </div>
      </div>
    </section>
  )
}
