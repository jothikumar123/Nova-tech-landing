import { companyInfo, heroData } from "../data/siteData";

export default function Hero() {
    return (
        <section id="home" className="hero">
            <div className="container hero-grid">
                <div className="hero-content">
                    <span className="hero-badge">
                        <span className="badge-dot" aria-hidden="true" />
                        {companyInfo.name} &bull; {companyInfo.tagline}
                    </span>

                    <h1 className="hero-title">{heroData.headline}</h1>
                    <p className="hero-desc">{heroData.description}</p>

                    <div className="hero-actions">
                        <a href="#services" className="btn btn-primary">
                            {heroData.primaryCta} &rarr;
                        </a>
                        <a href="#contact" className="btn btn-secondary">
                            {heroData.secondaryCta}
                        </a>
                    </div>

                    <div className="hero-highlights">
                        {heroData.highlights.map((item) => (
                            <div key={item} className="highlight-pill">
                                <span className="pill-check" aria-hidden="true">&#10003;</span>
                                <span>{item}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="hero-visual">
                    <div className="hero-frame">
                        <img
                            src={heroData.image}
                            alt={heroData.imageAlt}
                            className="hero-img"
                        />
                        <div className="hero-floating-card">
                            <div className="floating-icon" aria-hidden="true">&#9889;</div>
                            <div>
                                <div className="floating-title">Digital Transformation</div>
                                <div className="floating-sub">Web &bull; Mobile &bull; Cloud &bull; UI/UX</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}