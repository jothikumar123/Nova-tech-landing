import { companyInfo, footerData } from "../data/siteData";

export default function Footer() {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-grid">
                    <div>
                        <div className="brand-name" style={{ marginBottom: "10px" }}>
                            {companyInfo.name}
                        </div>
                        <p className="footer-text">{footerData.description}</p>
                    </div>

                    <div>
                        <h3 className="footer-heading">Quick Links</h3>
                        <ul className="footer-list">
                            {footerData.quickLinks.map((link) => (
                                <li key={link.label}>
                                    <a href={link.href}>{link.label}</a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="footer-heading">Services</h3>
                        <ul className="footer-list">
                            {footerData.services.map((service) => (
                                <li key={service}>{service}</li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="footer-heading">Contact</h3>
                        <ul className="footer-list">
                            <li>
                                <a href={`mailto:${companyInfo.email}`}>{companyInfo.email}</a>
                            </li>
                            <li>{companyInfo.phone}</li>
                            <li>{companyInfo.address}</li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom">{companyInfo.copyright}</div>
            </div>
        </footer>
    );
}