import { Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Shop', path: '/shop' },
  { name: 'About Us', path: '/about' },
  { name: 'How It Works', path: '/how-it-works' },
];

export default function Navbar() {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="flex flex-col w-full sticky top-0 z-50">
      {/* Announcement bar */}
      <div className="bg-forest text-offwhite text-xs font-medium tracking-wide text-center py-2 px-5">
        Free shipping by buying $100+ product
      </div>

      {/* Main nav */}
      <div className={`bg-white transition-shadow ${scrolled ? 'shadow-md' : ''}`}>
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-8 px-6 py-4">
          {/* Nav links - desktop */}
          <div className="hidden lg:flex items-center gap-8 font-nav text-lg flex-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`relative pb-1 transition-colors hover:text-forest ${
                  location.pathname === link.path
                    ? 'text-forest font-semibold after:absolute after:left-0 after:bottom-0 after:w-full after:h-[2px] after:bg-forest'
                    : 'text-black'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Logo */}
          <Link to="/" className="whitespace-nowrap">
            <img src={`${import.meta.env.BASE_URL}images/logo.png`} alt="Rooted" className="h-12 w-auto object-contain" />
          </Link>

          {/* Icons - desktop */}
          <div className="hidden lg:flex items-center gap-4 flex-1 justify-end">
            <button className="bg-forest/[0.08] rounded-pill w-11 h-11 flex items-center justify-center hover:bg-forest/[0.15] transition-colors" aria-label="Search">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            </button>
            <button className="bg-forest/[0.08] rounded-pill w-11 h-11 flex items-center justify-center hover:bg-forest/[0.15] transition-colors" aria-label="Cart">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 01-8 0"/></svg>
            </button>
            <button className="bg-forest/[0.08] rounded-pill w-11 h-11 flex items-center justify-center hover:bg-forest/[0.15] transition-colors" aria-label="Account">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden ml-auto flex flex-col gap-1.5 p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span className={`block w-6 h-0.5 bg-forest transition-transform ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block w-6 h-0.5 bg-forest transition-opacity ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-6 h-0.5 bg-forest transition-transform ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="lg:hidden flex flex-col gap-4 px-6 pb-6 font-nav text-lg border-t border-gray/40 pt-4">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMenuOpen(false)}
                className={location.pathname === link.path ? 'text-forest font-semibold' : 'text-black'}
              >
                {link.name}
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* Divider line */}
      <div className="h-px bg-gray/60 w-full" />
    </div>
  );
}
