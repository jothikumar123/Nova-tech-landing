import { useState } from "react";
import { companyInfo, contactData } from "../data/siteData";

const initialForm = {
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
};

export default function Contact() {
    const [form, setForm] = useState(initialForm);
    const [statusMessage, setStatusMessage] = useState("");

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
            setStatusMessage("Please fill in your name, email address, and message.");
            return;
        }

        setStatusMessage(
            `Thanks, ${form.name.trim()}! Your inquiry has been noted for ${companyInfo.name}.`
        );
        setForm(initialForm);
    };

    return (
        <section id="contact" className="section section-alt">
            <div className="container">
                <div className="section-header">
                    <span className="eyebrow">Contact Us</span>
                    <h2 className="section-title">{contactData.heading}</h2>
                    <p className="section-subtitle">{contactData.subtitle}</p>
                </div>

                <div className="contact-grid">
                    <div className="card contact-info-card">
                        <div className="contact-media-wrap">
                            <img
                                src={contactData.image}
                                alt={contactData.imageAlt}
                                className="contact-media-img"
                                loading="lazy"
                            />
                        </div>

                        <h3 className="card-title contact-info-heading">Contact Information</h3>
                        <p className="card-text">
                            Reach out directly or fill out the form to discuss your goals with our team.
                        </p>

                        <div className="contact-info-list">
                            <div className="contact-row-item">
                                <span className="contact-badge" aria-hidden="true">@</span>
                                <div>
                                    <span className="contact-label">Email</span>
                                    <a href={`mailto:${companyInfo.email}`} className="contact-value">
                                        {companyInfo.email}
                                    </a>
                                </div>
                            </div>

                            <div className="contact-row-item">
                                <span className="contact-badge" aria-hidden="true">#</span>
                                <div>
                                    <span className="contact-label">Phone</span>
                                    <a href="tel:+919876543210" className="contact-value">
                                        {companyInfo.phone}
                                    </a>
                                </div>
                            </div>

                            <div className="contact-row-item">
                                <span className="contact-badge" aria-hidden="true">&curren;</span>
                                <div>
                                    <span className="contact-label">Address</span>
                                    <span className="contact-value">{companyInfo.address}</span>
                                </div>
                            </div>
                        </div>

                        <div className="contact-sla-box">{contactData.responseNote}</div>
                    </div>

                    <div className="card contact-form-card">
                        <div className="form-card-header">
                            <h3 className="card-title">Send Us a Project Brief</h3>
                            <p className="card-text">
                                Share a quick overview of what you want to build and we&apos;ll map out the next steps.
                            </p>
                        </div>

                        <form className="contact-form" onSubmit={handleSubmit} noValidate>
                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="contact-name">Full Name</label>
                                    <input
                                        id="contact-name"
                                        name="name"
                                        type="text"
                                        placeholder="Enter your full name"
                                        value={form.name}
                                        onChange={handleChange}
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="contact-email">Email Address</label>
                                    <input
                                        id="contact-email"
                                        name="email"
                                        type="email"
                                        placeholder="you@example.com"
                                        value={form.email}
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="contact-phone">Phone Number</label>
                                    <input
                                        id="contact-phone"
                                        name="phone"
                                        type="tel"
                                        placeholder="+91 98765 43210"
                                        value={form.phone}
                                        onChange={handleChange}
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="contact-subject">Subject</label>
                                    <input
                                        id="contact-subject"
                                        name="subject"
                                        type="text"
                                        placeholder="How can we help?"
                                        value={form.subject}
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>

                            <div className="form-group">
                                <label htmlFor="contact-message">Your Message</label>
                                <textarea
                                    id="contact-message"
                                    name="message"
                                    rows="5"
                                    placeholder="Tell us about your project or idea..."
                                    value={form.message}
                                    onChange={handleChange}
                                />
                            </div>

                            {statusMessage && (
                                <div className="form-status" role="status">
                                    {statusMessage}
                                </div>
                            )}

                            <button type="submit" className="btn btn-primary contact-submit-btn">
                                Send Message &rarr;
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}