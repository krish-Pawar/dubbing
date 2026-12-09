import { useState } from 'react';

const navLinks = [
  { label: 'How it Works', href: '#how-it-works' },
  { label: 'About', href: '#about' },
  { label: 'Features', href: '#features' },
  { label: 'Language', href: '#language' },
  { label: 'Pricing', href: '#pricing' },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-pure-white/95 backdrop-blur-sm border-b border-border-subtle">
      <div className="max-w-7xl mx-auto px-gutter-lg">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2 font-display font-bold text-display-lg text-primary-navy" aria-label="Dubbing Home">
            <svg className="w-8 h-8 text-primary-blue" viewBox="0 0 32 32" fill="none" aria-hidden="true">
              <rect width="32" height="32" rx="8" font-bold fill="currentColor"/>
              <path d="M8 12h16M8 16h12M8 20h8" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
            </svg>
            <span className="hidden sm:inline font-extrabold">Dubbing</span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-gutter-xl">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="font-label font-medium text-label-lg text-secondary-text hover:text-primary-navy transition-colors duration-state-change"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-gutter-sm">
            <a
              href="#login"
              className="font-label font-medium text-label-lg text-secondary-text hover:text-primary-navy transition-colors duration-state-change"
            >
              Login
            </a>
            <a
              href="#get-started"
              className="font-label font-medium text-label-lg text-pure-white bg-primary-blue hover:bg-primary-blue-hover px-gutter-lg py-gutter-sm rounded-full transition-colors duration-state-change"
            >
              Get Started
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-surface-muted transition-colors duration-state-change"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          >
            <svg className="w-6 h-6 text-primary-navy" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          id="mobile-menu"
          className={`md:hidden overflow-hidden transition-all duration-surface-enter ease-surface-enter ${
            isMenuOpen ? 'max-h-96 opacity-100 pb-gutter-md' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="pt-gutter-sm space-y-gutter-xs">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="block font-label font-medium text-label-lg text-secondary-text hover:text-primary-navy py-gutter-xs px-gutter-sm rounded-lg transition-colors duration-state-change"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <div className="pt-gutter-sm border-t border-border-subtle flex flex-col gap-gutter-sm">
              <a
                href="#login"
                className="font-label font-medium text-label-lg text-secondary-text hover:text-primary-navy py-gutter-xs px-gutter-sm rounded-lg transition-colors duration-state-change"
                onClick={() => setIsMenuOpen(false)}
              >
                Login
              </a>
              <a
                href="#get-started"
                className="font-label font-medium text-label-lg text-pure-white bg-primary-blue hover:bg-primary-blue-hover py-gutter-xs px-gutter-lg rounded-full text-center transition-colors duration-state-change"
                onClick={() => setIsMenuOpen(false)}
              >
                Get Started
              </a>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}