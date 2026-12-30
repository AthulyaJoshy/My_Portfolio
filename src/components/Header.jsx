import { useEffect, useState } from 'react';
import { navLinks, profile } from '../data/portfolioData.js';

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return undefined;

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 bg-light-surface/95 border-b border-light-outline-variant/40">
      <nav
        aria-label="Primary Navigation"
        className="max-w-[1200px] mx-auto px-gutter-lg py-gutter-md flex items-center justify-between gap-4"
      >
        <a
          href="#home"
          className="inline-flex items-center gap-2.5 text-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded-sm"
        >
          <span className="w-8 h-8 rounded-full bg-light-primary text-light-on-primary inline-flex items-center justify-center font-headline text-title-md">
            {profile.initial}
          </span>
          <span className="font-headline text-title-lg text-light-primary">{profile.name}</span>
        </a>

        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="inline-flex items-center justify-center px-5 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change"
          >
            Contact
          </a>
        </div>

        <button
          id="mobile-menu-btn"
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-low text-light-primary hover:bg-light-secondary-container hover:text-light-on-secondary-container transition-colors duration-state-change"
        >
          <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
            {menuOpen ? 'close' : 'menu'}
          </span>
        </button>
      </nav>

      <div
        id="mobile-menu"
        hidden={!menuOpen}
        className="md:hidden border-t border-light-outline-variant/40 bg-light-surface-container-lowest px-gutter-lg py-gutter-md"
      >
        <div className="flex flex-col gap-3">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="mobile-nav-link py-2 font-label text-label-lg text-light-on-surface hover:text-light-primary"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="mobile-nav-link mt-1 inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg"
          >
            Contact Me
          </a>
        </div>
      </div>
    </header>
  );
}

export default Header;
