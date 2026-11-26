import { useState } from "react";
import { faqData } from "../data/siteData";

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState(0);

    const toggleItem = (idx) => {
        setOpenIndex((prev) => (prev === idx ? -1 : idx));
    };

    return (
        <section id="faq" className="section">
            <div className="container">
                <div className="section-header">
                    <span className="eyebrow">Frequently Asked Questions</span>
                    <h2 className="section-title">Answers Before You Kick Off</h2>
                    <p className="section-subtitle">
                        Clear details on how we scope, build, launch, and support digital products.
                    </p>
                </div>

                <div className="faq-list">
                    {faqData.map((item, idx) => {
                        const isOpen = openIndex === idx;
                        return (
                            <div
                                key={item.question}
                                className={`faq-item ${isOpen ? "open" : ""}`}
                            >
                                <button
                                    type="button"
                                    className="faq-trigger"
                                    aria-expanded={isOpen}
                                    onClick={() => toggleItem(idx)}
                                >
                                    <span className="faq-q-wrap">
                                        <span className="faq-tag">{item.tag}</span>
                                        <span className="faq-q-text">{item.question}</span>
                                    </span>
                                    <span className="faq-icon" aria-hidden="true">
                                        {isOpen ? "−" : "+"}
                                    </span>
                                </button>
                                {isOpen && <p className="faq-answer">{item.answer}</p>}
                            </div>
                        );
                    })}
                </div>

                <div className="faq-footer-note">
                    <span>Still have a specific question about scope or timelines?</span>
                    <a href="#contact" className="faq-contact-link">
                        Ask our team directly &rarr;
                    </a>
                </div>
            </div>
        </section>
    );
}