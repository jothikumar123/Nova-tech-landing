import { ctaData } from "../data/siteData";

export default function CTA() {
    return (
        <section className="section section-alt">
            <div className="container">
                <div className="cta-box">
                    <span className="eyebrow">Start Your Journey</span>
                    <h2 className="cta-title">{ctaData.heading}</h2>
                    <p className="cta-desc">{ctaData.description}</p>
                    <div className="cta-actions">
                        <a href="#contact" className="btn btn-primary">
                            {ctaData.primaryButton}
                        </a>
                        <a href="#contact" className="btn btn-secondary">
                            {ctaData.secondaryButton}
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}