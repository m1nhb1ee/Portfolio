const heroImage = new URL('../../assets/hero.jpg', import.meta.url).href;

export function Hero() {
  return (
    <header id="home" className="hero">
      <div className="hero-main">
        <p className="hero-eyebrow">AI engineering student · HUST</p>
        <h1 className="hero-name">Nguyen Trong Minh</h1>
        <p className="hero-lede">I build model-backed products, from data and APIs to the tools people use.</p>
        <div className="hero-actions">
          <a href="#projects" className="hero-cta">View selected work <span aria-hidden="true">↗</span></a>
          <a href="#contact" className="text-link">Get in touch</a>
        </div>
      </div>

      <aside className="hero-side">
        <figure className="hero-portrait">
          <div className="hero-portrait-frame">
            <img src={heroImage} alt="Nguyen Trong Minh" />
          </div>
          <figcaption className="hero-portrait-caption">Hanoi, Vietnam · HUST</figcaption>
        </figure>
      </aside>
    </header>
  );
}
