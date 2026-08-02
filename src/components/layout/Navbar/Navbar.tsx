import "./Navbar.css";

import { useState } from "react";

import {
  Menu,
  X,
  Moon,
  Sun,
} from "lucide-react";

import { profileData, navigation } from "@/data/portfolioData";

import useDarkMode from "@/hooks/useDarkMode";
import useActiveSection from "@/hooks/useActiveSection";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const activeSection = useActiveSection();

  const { isDark, toggleTheme } = useDarkMode();

  return (
    <header className="navbar">

      <div className="navbar__container">

        {/* Logo */}

        <a
          href="#home"
          className="navbar__logo"
        >

          <div className="navbar__logo-circle">
            PG
          </div>

          <div className="navbar__logo-text">

            <span>{profileData.name}</span>

            <small>{profileData.role}</small>

          </div>

        </a>

        {/* Desktop Menu */}

        <nav
          className={`navbar__menu ${isOpen ? "navbar__menu--open" : ""
            }`}
        >

          {navigation.map((item) => (

            <a
              key={item.id}
              href={item.href}
              className={
                activeSection === item.id
                  ? "active"
                  : ""
              }
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </a>

          ))}

        </nav>

        {/* Right */}

        <div className="navbar__actions">

          <button
            className="navbar__theme"
            onClick={toggleTheme}
            aria-label="Toggle Theme"
          >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          <a
            href={profileData.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="navbar__button"
          >
            Resume
          </a>

          <button
            className="navbar__hamburger"
            onClick={() => setIsOpen(!isOpen)}
          >

            {isOpen ? (
              <X size={26} />
            ) : (
              <Menu size={26} />
            )}

          </button>

        </div>

      </div>

    </header>
  );
}