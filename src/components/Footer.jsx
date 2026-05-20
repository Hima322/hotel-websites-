import { NAV_LINKS } from '../data/hotelData';

export default function Footer() {
  return (
    <footer className="bg-dark-3 border-t border-gold-500/15 py-14 px-6 lg:px-16 text-center">
      <div className="max-w-5xl mx-auto">
        {/* Logo */}
        <div className="mb-1">
          <span className="font-display text-gold-400 text-2xl font-semibold tracking-widest">HOTEL K.D.</span>
        </div>
        <div className="font-display text-cream text-sm font-light italic tracking-wider mb-4">
          & Marriage Lawn
        </div>
        <p className="text-[10px] tracking-[0.25em] uppercase text-cream/40 mb-8">
          Robertsganj's Premier Hotel & Wedding Venue
        </p>

        {/* Links */}
        <ul className="flex flex-wrap justify-center gap-x-8 gap-y-3 mb-8">
          {NAV_LINKS.map(link => (
            <li key={link.label}>
              <a
                href={link.href}
                className="text-[10px] tracking-[0.15em] uppercase text-cream/40 hover:text-gold-400 transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="w-14 h-px bg-gold-500/30 mx-auto mb-8" />

        {/* Contact row */}
        <div className="flex flex-wrap justify-center gap-8 mb-8 text-cream/50 text-xs">
          <span>📍 P3C5+6XX, Beechhi, Robertsganj, UP 231216</span>
          <span>📞 +91 7355750251</span>
          <span>📧 kdhotelrobertsganj@gmail.com</span>
        </div>

        <p className="text-[10px] text-cream/25 tracking-wider">
          © {new Date().getFullYear()} Hotel K.D. & Marriage Lawn. All rights reserved. · Robertsganj, Sonbhadra District, Uttar Pradesh
        </p>
      </div>
    </footer>
  );
}
