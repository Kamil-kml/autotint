import heroVideo from "../assets/hero-car.mp4";

export default function Home() {
  return (
    <div>
      {/* HERO */}
      <section className="hero">
        <video autoPlay loop muted playsInline className="hero-video">
          <source src={heroVideo} type="video/mp4" />
        </video>

        <div className="hero-overlay"></div>

        <div className="hero-content">
          <h1>Professional Window Tinting</h1>
          <p>
            Premium automotive tinting for comfort, privacy and UV protection
          </p>
          <button>Get a Free Quote</button>
          
          <div className="scroll-indicator">
            <span>Scroll</span>
            <div className="scroll-arrow">⌄</div>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className="page">
        <h2>Pricing</h2>

        <div className="pricing-grid">
          <div className="price-card">
            <h3>Basic Tint</h3>
            <p>Front windows</p>
            <div className="price">€80</div>
            <button className="price-btn">Get Quote</button>
          </div>

          <div className="price-card popular">
            <div className="badge">Most Popular</div>
            <h3>Full Car Tint</h3>
            <p>All windows</p>
            <div className="price">€180</div>
            <button className="price-btn">Get Quote</button>
          </div>

          <div className="price-card">
            <h3>Premium Ceramic</h3>
            <p>Heat + UV protection</p>
            <div className="price">€250</div>
            <button className="price-btn">Get Quote</button>
          </div>
        </div>
      </section>

      {/* MAP */}
      <section className="page">
        <h2>Find Us</h2>

        <iframe
          title="location"
          className="map"
          loading="lazy"
          src="https://www.google.com/maps?q=53.331833,-8.219111&z=15&output=embed"
        />
      </section>
    </div>
  );
}
