const footerLinks = [
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Features', href: '#features' },
  { label: 'Languages', href: '#languages' },
  { label: 'Pricing', href: '#pricing' },
];

export default function Footer() {
  return (
    <footer className="bg-pure-white py-gutter-xl">
      <div className="max-w-300 mx-auto px-gutter-md lg:px-page-margin flex flex-col sm:flex-row items-center justify-between gap-gutter-md">
        <div className="flex items-center gap-gutter-sm">
          <svg width="22" height="22" viewBox="0 0 28 28" fill="none" aria-hidden="true">
            <rect width="28" height="28" rx="7" fill="#101D35"></rect>
            <path d="M8.5 9.5L13.5 18.5L19.5 9.5" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"></path>
            <circle cx="19.5" cy="18.5" r="2.2" fill="#3867F5"></circle>
          </svg>
          <span className="font-headline text-label-lg text-primary-navy">VoxLingua</span>
        </div>
        <div className="flex flex-wrap items-center gap-gutter-lg text-body-sm text-secondary-text">
          {footerLinks.map((link) => (
            <a key={link.label} href={link.href} className="hover:text-primary-navy transition-colors duration-state-change">
              {link.label}
            </a>
          ))}
        </div>
        <p className="font-body text-body-sm text-secondary-text">© 2026 VoxLingua Inc.</p>
      </div>
    </footer>
  );
}