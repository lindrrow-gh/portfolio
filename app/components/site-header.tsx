"use client";

import { useEffect, useRef, useState } from "react";
import { testimonials } from "../data/portfolio";
import { ThemeToggle } from "./theme-toggle";

const sections = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  ...(testimonials.length > 0
    ? [{ id: "testimonials", label: "Testimonials" }]
    : []),
  { id: "contact", label: "Contact" },
];

export function SiteHeader() {
  const [active, setActive] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    // The current section is the last one to reach the upper third of the
    // screen, or the final one at the bottom of the page.
    function update() {
      const line = window.innerHeight / 3;
      const page = document.documentElement;
      const atBottom =
        window.scrollY > 0 &&
        window.scrollY + window.innerHeight >= page.scrollHeight - 2;
      const current = atBottom
        ? sections.at(-1)
        : sections.findLast(({ id }) => {
            const section = document.getElementById(id);
            return section && section.getBoundingClientRect().top <= line;
          });
      setActive(current?.id ?? null);
    }

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      menuButton.current?.focus();
    }

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  return (
    <header className="site-header">
      <div className="shell site-header-inner">
        <a
          aria-label="NB. Nelson Bathan Jr., back to top"
          className="wordmark"
          href="#main"
        >
          NB<span>.</span>
        </a>
        <button
          aria-controls="site-nav"
          aria-expanded={menuOpen}
          className="menu-button"
          onClick={() => setMenuOpen((open) => !open)}
          ref={menuButton}
          type="button"
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
        <nav
          aria-label="Main"
          className="site-nav"
          data-open={menuOpen}
          id="site-nav"
        >
          {sections.map(({ id, label }) => (
            <a
              aria-current={active === id ? "true" : undefined}
              href={`#${id}`}
              key={id}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
          ))}
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}
