import React, { useState } from "react";

const ChevronDown = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="6 9 12 15 18 9" />
  </svg>
);


const CloseIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

const navLinks = [
  { label: "Card access", hasDropdown: true },
  { label: "Banking" },
  { label: "Processing" },
  { label: "About" },
  { label: "Carrier" },
  { label: "Contact" },
];

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header className="w-full border-b border-line-200 bg-white">
        <div className="mx-auto flex w-full max-w-screen-lg items-center justify-between px-4 py-4 sm:px-24 lg:px-20">

          {/* ── Logo wordmark SVG ── */}
          <a href="#" className="flex shrink-0 items-center">
            <img src="/assets/Vector.svg" alt="Mode UI" className="h-[14px] w-auto" />
          </a>

          {/* ── Desktop Nav — hidden below lg ── */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map(({ label, hasDropdown }) => (
              <a
                key={label}
                href="#"
                className="flex items-center gap-1 rounded-md px-3 py-2 text-[13px] font-medium text-ink-700 hover:bg-surface-100 hover:text-ink-900 transition-colors"
              >
                {label}
                {hasDropdown && <ChevronDown />}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button className="inline-flex items-center gap-1.5 rounded-full border border-line-200 bg-white px-3 py-1.5 text-[12px] font-medium text-ink-700 shadow-sm hover:shadow-pill-hover transition-shadow md:px-4 md:py-2 md:text-[13px]">
              <span>Login</span>
              <img src="/assets/log-in.svg" alt="Log in" className="w-3.5 h-3.5" />
            </button>

            {/* Hamburger — mobile/tablet only */}
            <button
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="flex items-center justify-center rounded-md p-1.5 text-ink-700 hover:bg-surface-100 lg:hidden"
            >
              <img src="/assets/menu.svg" alt="Menu" className="w-5 h-5" />
            </button>
          </div>

        </div>
      </header>

      {/* ── Mobile Fullscreen Overlay ── */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex flex-col bg-white lg:hidden overflow-y-auto">

          <div className="flex items-center justify-between border-b border-line-200 px-4 py-4 md:px-8">
            <img src="/assets/Vector.svg" alt="Mode UI" className="h-[14px] w-auto" />
            <button
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
              className="rounded-md p-1.5 text-ink-700 hover:bg-surface-100"
            >
              <CloseIcon />
            </button>
          </div>

          <nav className="flex flex-col px-4 py-4 md:px-8">
            {navLinks.map(({ label, hasDropdown }) => (
              <a
                key={label}
                href="#"
                className="flex items-center justify-between border-b border-Neutral-1200 py-4 text-[15px] font-medium text-ink-800 hover:text-ink-900"
                onClick={() => setMobileOpen(false)}
              >
                <span>{label}</span>
                {hasDropdown && <span className="text-ink-400"><ChevronDown /></span>}
              </a>
            ))}
          </nav>

          <div className="mt-auto border-t border-line-200 px-4 py-6 md:px-8">
            <button className="flex w-full items-center justify-center gap-2 rounded-lg bg-brand-primary px-4 py-3 text-[14px] font-medium text-white hover:bg-brand-hover transition-colors">
              Log in <img src="/assets/log-in.svg" alt="Log in" className="w-4 h-4 text-white" />
            </button>
          </div>

        </div>
      )}
    </>
  );
};

export default Header;
