import { useState, useEffect } from 'react';
import { Button } from '../ui';

const navLinks = [
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Features', href: '#features' },
  { label: 'Languages', href: '#languages' },
  { label: 'Pricing', href: '#pricing' },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 8);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className={`sticky top-0 z-40 transition-all duration-state-change ${
      isScrolled ? 'shadow-[0_1px_3px_rgba(16,29,53,0.08)]' : ''
    }`}>
      <div className="bg-pure-white border-b border-border-subtle">
        <div className="max-w-300 mx-auto px-gutter-md lg:px-page-margin h-16 flex items-center justify-between gap-gutter-lg">
          {/* Logo & Brand Name */}
          <a href="#" className="flex items-center gap-gutter-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-blue rounded" aria-label="VoxLingua Home">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
              <rect width="28" height="28" rx="7" fill="#101D35"></rect>
              <path d="M8.5 9.5L13.5 18.5L19.5 9.5" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"></path>
              <circle cx="19.5" cy="18.5" r="2.2" fill="#3867F5"></circle>
            </svg>
            <span className="font-headline text-headline-sm text-primary-navy tracking-tight">VoxLingua</span>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary" className="hidden md:flex items-center gap-gutter-xl">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="font-label text-label-md text-secondary-text hover:text-primary-navy transition-colors duration-state-change"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop Auth & CTA */}
          <div className="hidden md:flex items-center gap-gutter-md">
            <a href="#workspace" className="font-label text-label-md text-primary-navy hover:text-primary-blue-hover px-3 py-2 rounded transition-colors duration-state-change">
              Log in
            </a>
            <Button variant="primary" size="md" asChild>
              <a href="#workspace">Get Started</a>
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            id="mobileMenuBtn"
            type="button"
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Toggle navigation menu'}
            aria-expanded={isMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded border border-border-subtle bg-pure-white text-primary-navy"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
              {isMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        <div
          id="mobileMenu"
          className={`md:hidden bg-pure-white border-t border-border-subtle px-gutter-md py-gutter-md transition-all duration-surface-enter ${
            isMenuOpen ? 'opacity-100 max-h-96' : 'opacity-0 max-h-0 overflow-hidden'
          }`}
          role="navigation"
          aria-label="Mobile"
        >
          <nav className="flex flex-col gap-gutter-sm">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="mobile-nav-link font-label text-label-lg text-primary-navy py-2"
                onClick={closeMenu}
              >
                {link.label}
              </a>
            ))}
            <div className="pt-gutter-sm border-t border-border-subtle flex flex-col gap-gutter-sm">
              <a
                href="#workspace"
                className="mobile-nav-link font-label text-label-lg text-primary-navy py-2"
                onClick={closeMenu}
              >
                Log in
              </a>
              <Button variant="primary" size="lg" className="w-full" onClick={closeMenu}>
                Get Started
              </Button>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}