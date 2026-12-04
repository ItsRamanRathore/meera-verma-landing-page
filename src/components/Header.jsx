import React, { useState } from 'react';

/**
 * Site header with brand mark, desktop navigation, and accessible mobile menu.
 */
export default function Header({ brand, nav }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className="w-full py-5 sm:py-6">
      <div className="container-page flex items-center justify-between gap-4">
        <a
          href="#home"
          className="inline-flex items-center rounded-lg"
        >
          <img
            src="/logo.svg"
            alt={brand}
            className="h-9 sm:h-10 w-auto shrink-0"
          />
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-8">
          {nav.map((item, index) => {
            const isCta = index === nav.length - 1;
            return (
              <a
                key={item.href}
                href={item.href}
                className={
                  isCta
                    ? 'btn-primary px-6 py-2.5 text-sm'
                    : 'rounded-md px-1 py-1 text-sm font-medium text-muted transition-colors hover:text-ink'
                }
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Mobile menu toggle */}
        <button
          type="button"
          className="inline-flex md:hidden items-center gap-2 rounded-lg px-2 py-1.5 text-sm font-medium text-ink"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span>Menu</span>
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            {menuOpen ? (
              <>
                <line x1="6" y1="6" x2="18" y2="18" />
                <line x1="6" y1="18" x2="18" y2="6" />
              </>
            ) : (
              <>
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </>
            )}
          </svg>
        </button>
      </div>

      {/* Collapsible mobile navigation */}
      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile"
          className="container-page mt-3 md:hidden"
        >
          <div className="flex flex-col gap-2 rounded-2xl border border-border bg-white p-4 shadow-sm">
            {nav.map((item, index) => {
              const isCta = index === nav.length - 1;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={handleLinkClick}
                  className={
                    isCta
                      ? 'btn-primary mt-1 w-full text-center'
                      : 'rounded-lg px-3 py-2 text-base font-medium text-ink hover:bg-hero'
                  }
                >
                  {item.label}
                </a>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
