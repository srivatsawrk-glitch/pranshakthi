
"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import "./Header.css";

const navLinks = [
  { label: "HOME", href: "#home" },
  { label: "ABOUT", href: "#about-pranashakti" },
  { label: "NASYA", href: "#understanding-nasya" },
  { label: "INGREDIENTS", href: "#ingredients" },
  { label: "HOW TO USE", href: "#how-to-use" },
  { label: "ABOUT GAU PRASAD", href: "#about-gau-prasad" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="header-inner">

        {/* Brand */}
        <a href="#home" className="header-brand" onClick={closeMenu}>
          <span className="brand-product">GAU PRASAD's</span>
          <span className="brand-name">PRANASHAKTI</span>
        </a>

        {/* Desktop Navigation */}
        <nav className="desktop-nav">
          {navLinks.map((link) => (
            <a key={link.label} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        {/* Header CTA */}
        <a href="https://gauprasadstore.in" className="header-cta">
          SHOP NOW
        </a>

        {/* Mobile Menu Button */}
        <button
          className="mobile-menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <div className={`mobile-nav ${menuOpen ? "mobile-nav-open" : ""}`}>
        {navLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            onClick={closeMenu}
          >
            {link.label}
          </a>
        ))}
        <a
          href="https://gauprasadstore.in"
          className="mobile-nav-cta"
          onClick={closeMenu}
        >
          SHOP NOW
        </a>
      </div>
    </header>
  );
}
