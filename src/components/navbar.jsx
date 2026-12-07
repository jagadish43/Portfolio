import { useState } from "react";
import { Menu, X, Sun, Moon } from "lucide-react";
import { useTheme } from "../context/useTheme";

const menuItems = ["home", "about", "experience", "projects", "certificates", "contact"];

export default function Navbar({ activeSection }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="editorial-header">
      <nav className="editorial-nav" aria-label="Main navigation">
        <a className="editorial-wordmark" href="#home" onClick={() => setMenuOpen(false)}>
          Jagadish G.
        </a>
        <ul id="portfolio-navigation" className="editorial-nav__links" data-open={menuOpen}>
          {menuItems.map((item) => (
            <li key={item}>
              <a
                href={`#${item}`}
                aria-current={item === activeSection ? "location" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {item}
              </a>
            </li>
          ))}
        </ul>
        <div className="editorial-nav__controls">
          <button type="button" onClick={toggleTheme} aria-label={theme === "light" ? "Use dark theme" : "Use light theme"}>
            {theme === "light" ? <Moon size={17} /> : <Sun size={17} />}
          </button>
          <button
            type="button"
            className="editorial-nav__menu"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="portfolio-navigation"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>
    </header>
  );
}
