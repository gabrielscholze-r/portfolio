import { useEffect, useRef, useState } from "react";
import { NavLink } from "react-router-dom";
import { useTheme } from "../../../context/Theme.jsx";
import { useLanguage } from "../../../context/Language.jsx";
import { BrazilFlag, UsaFlag } from "../flags/Flags.jsx";
import "./Header.css";

const languages = [
    { code: "pt", label: "Português", Flag: BrazilFlag },
    { code: "en", label: "English", Flag: UsaFlag },
];

function NavigationElements({ closeMenu }) {
    const { theme, toggleTheme } = useTheme();
    const { lang, setLang, t } = useLanguage();
    return (
        <>
            <NavLink
                className={({ isActive }) => `navlink${isActive ? " active" : ""}`}
                to="/"
                end
                onClick={closeMenu}
            >
                <span className="nav-arrow">&gt;&nbsp;</span>{t("nav.home")}
            </NavLink>
            <NavLink
                className={({ isActive }) => `navlink${isActive ? " active" : ""}`}
                to="projects"
                onClick={closeMenu}
            >
                <span className="nav-arrow">&gt;&nbsp;</span>{t("nav.projects")}
            </NavLink>
            <NavLink
                className={({ isActive }) => `navlink${isActive ? " active" : ""}`}
                to="sites"
                onClick={closeMenu}
            >
                <span className="nav-arrow">&gt;&nbsp;</span>{t("nav.sites")}
            </NavLink>
            <NavLink
                className={({ isActive }) => `navlink${isActive ? " active" : ""}`}
                to="devlog"
                onClick={closeMenu}
            >
                <span className="nav-arrow">&gt;&nbsp;</span>{t("nav.devlog")}
            </NavLink>
            <div className="lang-toggle" role="group" aria-label={t("nav.language")}>
                {languages.map(option => (
                    <button
                        key={option.code}
                        className={`lang-btn${lang === option.code ? " lang-btn--active" : ""}`}
                        onClick={() => setLang(option.code)}
                        aria-pressed={lang === option.code}
                        title={option.label}
                    >
                        <option.Flag />
                        <span className="lang-label">{option.label}</span>
                    </button>
                ))}
            </div>
            <div className="theme-toggle">
                <i
                    className="bi bi-sun-fill theme-icon"
                    style={
                        theme !== "dark"
                            ? { color: "#e3a008" }
                            : { color: "var(--muted-color)", opacity: 0.5 }
                    }
                ></i>
                <label className="theme-switch">
                    <input
                        type="checkbox"
                        aria-label={t("nav.dark")}
                        checked={theme === "dark"}
                        onChange={toggleTheme}
                    />
                    <span className="slider"></span>
                </label>
                <i
                    className="bi bi-moon-fill theme-icon"
                    style={
                        theme === "dark"
                            ? { color: "#8b949e" }
                            : { color: "var(--muted-color)", opacity: 0.5 }
                    }
                ></i>
            </div>
        </>
    );
}

export default function Header() {
    const { t } = useLanguage();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const header = useRef(null);
    const menuButton = useRef(null);
    const closeMenu = () => setIsMenuOpen(false);

    useEffect(() => {
        if (!isMenuOpen) return;
        const closeOutside = event => {
            if (!header.current?.contains(event.target)) closeMenu();
        };
        const closeOnEscape = event => {
            if (event.key === "Escape") {
                closeMenu();
                menuButton.current.focus();
            }
        };
        document.addEventListener("pointerdown", closeOutside);
        document.addEventListener("focusin", closeOutside);
        document.addEventListener("keydown", closeOnEscape);
        return () => {
            document.removeEventListener("pointerdown", closeOutside);
            document.removeEventListener("focusin", closeOutside);
            document.removeEventListener("keydown", closeOnEscape);
        };
    }, [isMenuOpen]);

    return (
        <header className="header fixed-top" ref={header}>
            <div className="header-inner">
                <NavLink className="logo-link" to="/" onClick={closeMenu}>
                    <span className="logo-prompt">~/gabriel</span>
                    <span className="logo-dollar">$</span>
                </NavLink>
                <nav className="desktop-nav">
                    <NavigationElements />
                </nav>
                <button
                    className="burger-button"
                    ref={menuButton}
                    aria-expanded={isMenuOpen}
                    aria-controls="mobile-menu"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    aria-label={t(isMenuOpen ? "common.close" : "nav.toggleMenu")}
                >
                    {isMenuOpen ? "✕" : "☰"}
                </button>
            </div>
            <nav id="mobile-menu" inert={!isMenuOpen} className={`mobile-menu${isMenuOpen ? " active" : ""}`}>
                <NavigationElements closeMenu={closeMenu} />
            </nav>
        </header>
    );
}
