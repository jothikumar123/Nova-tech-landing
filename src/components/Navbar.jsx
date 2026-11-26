import { useEffect, useState } from "react";
import { companyInfo, navLinks } from "../data/siteData";

function NovaLogoMark() {
    return (
        <svg
            className="brand-logo-svg"
            width="38"
            height="38"
            viewBox="0 0 38 38"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
        >
            <defs>
                <linearGradient id="novaGrad" x1="2" y1="2" x2="36" y2="36" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#6366f1" />
                    <stop offset="100%" stopColor="#22d3ee" />
                </linearGradient>
            </defs>
            <rect width="38" height="38" rx="11" fill="url(#novaGrad)" />
            <path
                d="M11 26V12L21.5 26V12"
                stroke="#ffffff"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <circle cx="27.5" cy="14" r="2.5" fill="#ffffff" />
        </svg>
    );
}

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [theme, setTheme] = useState(() => {
        return localStorage.getItem("novatech-theme") || "dark";
    });

    useEffect(() => {
        document.documentElement.setAttribute("data-theme", theme);
        localStorage.setItem("novatech-theme", theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme((prev) => (prev === "dark" ? "light" : "dark"));
    };

    return (
        <header className="navbar">
            <div className="container nav-inner">
                <a href="#home" className="brand" onClick={() => setMenuOpen(false)}>
                    <NovaLogoMark />
                    <span className="brand-text">
                        <span className="brand-name">{companyInfo.name}</span>
                        <span className="brand-tagline">{companyInfo.tagline}</span>
                    </span>
                </a>

                <nav aria-label="Primary Navigation" className="nav-center">
                    <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
                        {navLinks.map((item) => (
                            <li key={item.href}>
                                <a href={item.href} onClick={() => setMenuOpen(false)}>
                                    {item.label}
                                </a>
                            </li>
                        ))}
                        <li className="nav-mobile-cta">
                            <a
                                href="#contact"
                                className="btn btn-primary btn-sm"
                                onClick={() => setMenuOpen(false)}
                            >
                                Let&apos;s Talk
                            </a>
                        </li>
                    </ul>
                </nav>

                <div className="nav-right">
                    <button
                        type="button"
                        className="theme-toggle"
                        onClick={toggleTheme}
                        aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
                        title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
                    >
                        <span aria-hidden="true">{theme === "dark" ? "☀" : "☾"}</span>
                        <span>{theme === "dark" ? "Light" : "Dark"}</span>
                    </button>

                    <a href="#contact" className="btn btn-primary btn-sm nav-cta-desktop">
                        Let&apos;s Talk
                    </a>

                    <button
                        type="button"
                        className="menu-toggle"
                        aria-label="Toggle navigation menu"
                        aria-expanded={menuOpen}
                        onClick={() => setMenuOpen((prev) => !prev)}
                    >
                        {menuOpen ? "✕" : "☰"}
                    </button>
                </div>
            </div>
        </header>
    );
}