import { useState, useEffect } from 'react';
import { NAV_LINKS } from '../data/hotelData';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-dark/95 border-b border-gold-500/20 backdrop-blur-sm' : 'bg-gradient-to-b from-dark/80 to-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-4 flex items-center justify-between">
        {/* Logo */}
        <a href="#home" className="flex flex-col leading-tight">
          <span className="font-display text-gold-500 text-xl font-semibold tracking-widest">HOTEL K.D.</span>
          <span className="font-display text-cream text-sm font-light italic tracking-wider">& Marriage Lawn</span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map(link => (
            <li key={link.label}>
              <a
                href={link.href}
                className="text-xs tracking-widest uppercase text-cream/80 hover:text-gold-400 transition-colors duration-300"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#booking"
              className="bg-gold-500 text-dark text-xs tracking-widest uppercase font-medium px-5 py-2.5 hover:bg-gold-300 transition-colors duration-300"
            >
              Book Now
            </a>
          </li>
        </ul>

        {/* Mobile Hamburger */}
        <button
          className="lg:hidden text-cream"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="lg:hidden fixed inset-0 bg-dark z-40 flex flex-col items-center justify-center gap-8">
          <button
            className="absolute top-6 right-6 text-cream"
            onClick={() => setMenuOpen(false)}
          >
            <X size={28} />
          </button>
          {NAV_LINKS.map(link => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-2xl font-display text-cream hover:text-gold-400 transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#booking"
            onClick={() => setMenuOpen(false)}
            className="bg-gold-500 text-dark px-8 py-3 text-sm tracking-widest uppercase font-medium mt-4"
          >
            Book Now
          </a>
        </div>
      )}
    </nav>
  );
}
