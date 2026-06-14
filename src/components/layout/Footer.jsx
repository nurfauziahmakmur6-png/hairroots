import { Link } from 'react-router-dom';

const socials = [
  {
    name: 'Facebook',
    icon: <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />,
  },
  {
    name: 'Instagram',
    icon: (
      <>
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </>
    ),
  },
  {
    name: 'LinkedIn',
    icon: (
      <>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </>
    ),
  },
  {
    name: 'YouTube',
    icon: (
      <>
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
        <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="currentColor" />
      </>
    ),
  },
];

export default function Footer() {
  return (
    <footer className="bg-nearblack text-white">
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-12 grid grid-cols-1 sm:grid-cols-3 gap-12">
        <div>
          <p className="text-white/40 text-sm mb-4">Quick Links</p>
          <div className="flex flex-col gap-3">
            <Link to="/" className="hover:text-sage transition-colors">Home</Link>
            <Link to="/about" className="hover:text-sage transition-colors">About Us</Link>
            <Link to="/how-it-works" className="hover:text-sage transition-colors">How It Works</Link>
          </div>
        </div>

        <div>
          <p className="text-white/40 text-sm mb-4">Feature</p>
          <div className="flex flex-col gap-3">
            <Link to="/blog" className="hover:text-sage transition-colors">Blog</Link>
          </div>
        </div>

        <div>
          <p className="text-white/40 text-sm mb-4 tracking-wide">FOLLOW US</p>
          <div className="flex gap-4">
            {socials.map(({ name, icon }) => (
              <a
                key={name}
                href="#"
                aria-label={name}
                className="border border-white/30 rounded-full w-10 h-10 flex items-center justify-center hover:border-sage hover:text-sage transition-colors"
              >
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  {icon}
                </svg>
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="px-4 sm:px-6 pb-8">
        <img src={`${import.meta.env.BASE_URL}images/logofooter.png`} alt="Rooted" className="w-full max-w-[1400px] mx-auto h-auto object-contain" />
      </div>

      <div className="border-t border-white/20 px-6 py-6 max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-white/80">
        <p>© {new Date().getFullYear()} Rooted. All rights reserved.</p>
        <div className="flex gap-8">
          <Link to="/faq" className="hover:text-sage transition-colors">FAQ</Link>
          <Link to="/terms" className="hover:text-sage transition-colors">Terms &amp; Conditions</Link>
          <Link to="/privacy" className="hover:text-sage transition-colors">Privacy Policy</Link>
        </div>
      </div>
    </footer>
  );
}
