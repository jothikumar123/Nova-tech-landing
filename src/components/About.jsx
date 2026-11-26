import { aboutData, companyInfo } from "../data/siteData";

export default function About() {
    return (
        <section id="about" className="section section-alt">
            <div className="container">
                <div className="about-layout">
                    <div className="about-media">
                        <img
                            src={aboutData.image}
                            alt={aboutData.imageAlt}
                            className="about-img"
                            loading="lazy"
                        />
                    </div>

                    <div className="about-content">
                        <span className="eyebrow">About Us</span>
                        <h2 className="section-title about-heading">{aboutData.heading}</h2>
                        <p className="about-lead">{companyInfo.aboutSummary}</p>
                        <p className="about-lead">{aboutData.description}</p>
                    </div>
                </div>

                <div className="grid-2">
                    <article className="card">
                        <h3 className="card-title">Our Mission</h3>
                        <p className="card-text">{aboutData.mission}</p>
                    </article>
                    <article className="card">
                        <h3 className="card-title">Our Vision</h3>
                        <p className="card-text">{aboutData.vision}</p>
                    </article>
                </div>
            </div>
        </section>
    );
}