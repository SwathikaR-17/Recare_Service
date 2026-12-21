
"use client";

import { useState } from "react";
import { Menu, X, ShieldCheck } from "lucide-react";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "Services", href: "#services" },
  { name: "Brands", href: "#brands" },
  { name: "About Us", href: "#about" },
  { name: "Book a Service", href: "#booking" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="navbar-container">

        <a href="#home" className="brand">
          <span className="brand-icon">
            <ShieldCheck size={26} />
          </span>

          <span>
            <span className="brand-name">Perfect Recare</span>
            <span className="brand-tagline">
              SERVICES & SOLUTIONS
            </span>
          </span>
        </a>

        <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
        </nav>

        <a href="tel:+919849788805" className="nav-cta">
          Call Now <span>↗</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>

      </div>
    </header>
  );
}
