import React, { useState } from 'react';
import { MenuIcon, XIcon, PhoneIcon } from './icons';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { href: '#home', label: 'Home' },
    { href: '#services', label: 'Services' },
    { href: '#about', label: 'About' },
    { href: '#portfolio', label: 'Portfolio' },
    { href: '#pricing', label: 'Pricing' },
    { href: '#contact', label: 'Contact' },
  ];

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="fixed top-4 md:top-6 left-0 right-0 z-50 px-4 sm:px-6 pointer-events-none">
      <div className="max-w-4xl mx-auto pointer-events-auto">
        <div className="flex items-center justify-between h-14 px-4 md:px-5 rounded-2xl bg-[#0B1120]/85 backdrop-blur-xl border border-white/15 shadow-[0_12px_40px_rgba(0,0,0,0.45)] text-white">
          <a href="#home" className="text-lg font-bold tracking-[-0.03em] shrink-0">
            6B <span className="text-[#04A6E7]">Tech</span>
          </a>

          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="text-[13px] font-medium text-white/70 hover:text-white transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center">
            <a
              href="tel:01909206643"
              className="inline-flex items-center gap-2 h-9 px-4 rounded-xl bg-white/[0.08] hover:bg-[#04A6E7] border border-white/10 hover:border-[#04A6E7] text-[13px] font-medium text-white transition-all duration-200"
            >
              <PhoneIcon className="h-3.5 w-3.5 text-[#04A6E7] group-hover:text-white" />
              <span className="tabular-nums">01909-206643</span>
            </a>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="p-2 text-white/80 hover:text-white focus:outline-none"
              aria-controls="mobile-menu"
              aria-expanded={isOpen}
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? <XIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>

        {isOpen && (
          <div className="md:hidden mt-2 rounded-2xl bg-[#0B1120]/95 backdrop-blur-xl border border-white/15 p-4 text-white" id="mobile-menu">
            <div className="space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  className="block py-2.5 px-3 rounded-lg text-sm font-medium text-white/80 hover:text-white hover:bg-white/5"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="tel:01909206643"
                className="mt-2 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#04A6E7] text-white text-sm font-medium"
              >
                <PhoneIcon className="h-4 w-4" />
                <span>01909-206643</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
