import { projectsData } from "../data/siteData";

export default function Projects() {
    return (
        <section id="projects" className="section section-alt">
            <div className="container">
                <div className="section-header">
                    <span className="eyebrow">Our Projects / Portfolio</span>
                    <h2 className="section-title">Selected Work &amp; Case Highlights</h2>
                    <p className="section-subtitle">
                        Showcase selected projects that demonstrate creativity, technical capabilities, and quality.
                    </p>
                </div>

                <div className="grid-2">
                    {projectsData.map((project, index) => (
                        <article key={project.title} className="card media-card project-card">
                            <div>
                                <div className="card-thumb-wrap project-thumb-wrap">
                                    <img
                                        src={project.image}
                                        alt={project.imageAlt}
                                        className="card-thumb"
                                        loading="lazy"
                                    />
                                    <span className="project-index">Case 0{index + 1}</span>
                                </div>
                                <div className="card-body-pad">
                                    <div className="project-meta-top">
                                        <span className="project-category">{project.category}</span>
                                        <span className="project-highlight">{project.highlight}</span>
                                    </div>
                                    <h3 className="card-title project-title-lg">{project.title}</h3>
                                    <p className="card-text">{project.description}</p>
                                </div>
                            </div>
                            <div className="project-footer-pad">
                                <a href="#contact" className="project-link">
                                    Request Case Walkthrough &rarr;
                                </a>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}