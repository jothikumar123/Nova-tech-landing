import { testimonialsData } from "../data/siteData";

export default function Testimonials() {
    return (
        <section id="testimonials" className="section section-alt">
            <div className="container">
                <div className="section-header">
                    <span className="eyebrow">Client Testimonials</span>
                    <h2 className="section-title">Trusted by Founders &amp; Leaders</h2>
                    <p className="section-subtitle">
                        Feedback from business owners and leaders who partnered with us on digital products.
                    </p>
                </div>

                <div className="grid-3">
                    {testimonialsData.map((item) => (
                        <article key={item.author} className="card testimonial-card">
                            <div>
                                <div className="testimonial-rating" aria-label="5 out of 5 stars">
                                    {item.rating}
                                </div>
                                <p className="testimonial-quote">&ldquo;{item.quote}&rdquo;</p>
                            </div>

                            <div className="testimonial-footer">
                                <img
                                    src={item.avatar}
                                    alt={item.avatarAlt}
                                    className="testimonial-avatar"
                                    loading="lazy"
                                />
                                <div>
                                    <div className="testimonial-author">{item.author}</div>
                                    <div className="testimonial-role">{item.role}</div>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}