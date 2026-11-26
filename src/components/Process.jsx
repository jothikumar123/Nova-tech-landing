import { workProcessData } from "../data/siteData";

export default function Process() {
    return (
        <section id="process" className="section">
            <div className="container">
                <div className="section-header">
                    <span className="eyebrow">Our Work Process</span>
                    <h2 className="section-title">How We Bring Ideas to Life</h2>
                    <p className="section-subtitle">
                        A clear, structured five-step workflow from initial discovery to final launch.
                    </p>
                </div>

                <div className="feature-banner process-banner">
                    <div className="feature-banner-media">
                        <img
                            src={workProcessData.image}
                            alt={workProcessData.imageAlt}
                            className="feature-banner-img"
                            loading="lazy"
                        />
                    </div>
                    <div className="feature-banner-body">
                        <span className="banner-tag">Execution Workflow</span>
                        <h3 className="feature-banner-title">{workProcessData.captionTitle}</h3>
                        <p className="feature-banner-text">{workProcessData.captionText}</p>
                    </div>
                </div>

                <div className="process-grid">
                    {workProcessData.steps.map((item, idx) => (
                        <article key={item.step} className="card process-card">
                            <div className="process-top">
                                <span className="step-num">Step {item.step}</span>
                                {idx < workProcessData.steps.length - 1 && (
                                    <span className="step-connector" aria-hidden="true">
                                        &rarr;
                                    </span>
                                )}
                            </div>
                            <h3 className="card-title">{item.title}</h3>
                            <p className="card-text">{item.description}</p>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}