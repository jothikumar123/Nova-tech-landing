import { servicesData } from "../data/siteData";

export default function Services() {
    return (
        <section id="services" className="section">
            <div className="container">
                <div className="section-header">
                    <span className="eyebrow">Our Services</span>
                    <h2 className="section-title">End-to-End Digital Capabilities</h2>
                    <p className="section-subtitle">
                        Scalable technology and design services crafted to help modern businesses grow.
                    </p>
                </div>

                <div className="grid-3">
                    {servicesData.map((service, index) => (
                        <article key={service.title} className="card media-card">
                            <div className="card-thumb-wrap">
                                <img
                                    src={service.image}
                                    alt={service.imageAlt}
                                    className="card-thumb"
                                    loading="lazy"
                                />
                                <span className="thumb-step">0{index + 1}</span>
                            </div>
                            <div className="card-body-pad">
                                <h3 className="card-title">{service.title}</h3>
                                <p className="card-text">{service.description}</p>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}