import { whyChooseUsData } from "../data/siteData";

export default function WhyChooseUs() {
    return (
        <section id="why-choose-us" className="section section-alt">
            <div className="container">
                <div className="section-header">
                    <span className="eyebrow">Why Choose Us</span>
                    <h2 className="section-title">Your Success Is Our Priority</h2>
                    <p className="section-subtitle">{whyChooseUsData.intro}</p>
                </div>

                <div className="feature-banner">
                    <div className="feature-banner-media">
                        <img
                            src={whyChooseUsData.image}
                            alt={whyChooseUsData.imageAlt}
                            className="feature-banner-img"
                            loading="lazy"
                        />
                    </div>
                    <div className="feature-banner-body">
                        <span className="banner-tag">Why Partner With Us</span>
                        <h3 className="feature-banner-title">{whyChooseUsData.captionTitle}</h3>
                        <p className="feature-banner-text">{whyChooseUsData.captionText}</p>
                    </div>
                </div>

                <div className="grid-3">
                    {whyChooseUsData.items.map((item) => (
                        <article key={item.title} className="card why-card">
                            <span className="why-badge" aria-hidden="true">
                                {item.icon}
                            </span>
                            <h3 className="card-title">{item.title}</h3>
                            <p className="card-text">{item.description}</p>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}