import { projectsData } from "../Data/siteData";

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
                    {projectsData.map((project) => (
                        <article key={project.title} className="card project-card">
                            <div>
                                <h3 className="card-title">{project.title}</h3>
                                <p className="card-text">{project.description}</p>
                            </div>
                            <span className="project-category">{project.category}</span>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}