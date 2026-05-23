import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Lock } from 'lucide-react';

const navLinks = [
  { href: '/', label: 'Accueil' },
  { href: '/a-propos', label: 'À Propos' },
  { href: '/partenaires', label: 'Partenaires' },
  { href: '/geoportail', label: 'Géoportail' },
];

interface NavbarProps {
  variant?: 'default' | 'solid';
}

export default function Navbar({ variant = 'default' }: NavbarProps) {
  const isSolid = variant === 'solid';
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNav = (href: string) => {
    setIsOpen(false);
    if (href === '/') {
      navigate('/');
    } else {
      navigate(href);
    }
  };

  const isActive = (href: string) => {
    if (href === '/') return location.pathname === '/';
    return location.pathname.startsWith(href);
  };

  // Three visual states:
  //   solid   → dark bg,  white text  (Geoportail page)
  //   scrolled → ivory bg, dark text   (normal pages, after scroll)
  //   default → transparent bg, white text (normal pages, top of page)

  const textDark = !isSolid && scrolled;
  const textWhite = isSolid || !scrolled;

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
          isSolid
            ? 'py-4 bg-ink shadow-[0_1px_0_rgba(255,255,255,0.08)]'
            : scrolled
              ? 'py-4 bg-canvas/85 backdrop-blur-xl shadow-[0_1px_0_rgba(214,207,199,0.5)]'
              : 'py-7 bg-transparent'
        }`}
      >
        <div className="max-w-[1360px] mx-auto px-6 lg:px-14 flex items-center justify-between">
          {/* Brand */}
          <button
            onClick={() => handleNav('/')}
            className="flex items-center gap-3 transition-colors duration-300"
          >
            <div className="w-8 h-8">
              <svg viewBox="0 0 32 32" fill="none" className="w-full h-full">
                <path d="M16 4C9 4 4 10 4 16h24c0-6-5-12-12-12z" fill="#C2956A" opacity="0.8"/>
                <path d="M15 16v10a2 2 0 004 0V16" stroke="#2D6A4F" strokeWidth="2" strokeLinecap="round"/>
                <line x1="4" y1="16" x2="28" y2="16" stroke={textDark ? '#1C1917' : 'white'} strokeWidth="1.5"/>
              </svg>
            </div>
            <span className={`font-display font-bold text-[0.9375rem] tracking-[0.12em] uppercase transition-colors duration-300 ${
              textDark ? 'text-ink' : 'text-white'
            }`}>
              UMBRELLA<span className="text-sand">Libye</span>
            </span>
          </button>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNav(link.href)}
                className={`font-mono text-[0.6875rem] font-medium uppercase tracking-[0.14em] relative transition-colors duration-300 ${
                  isActive(link.href)
                    ? textDark
                      ? 'text-ink'
                      : 'text-white'
                    : textDark
                      ? 'text-steel hover:text-ink'
                      : 'text-white/70 hover:text-white'
                } group`}
              >
                {link.label}
                <span className={`absolute -bottom-1 left-0 h-0.5 bg-sand transition-all duration-400 ${
                  isActive(link.href) ? 'w-full' : 'w-0 group-hover:w-full'
                }`} />
              </button>
            ))}
            <Link
              to="/admin/connexion"
              className={`font-mono text-[0.6875rem] font-medium uppercase tracking-[0.14em] flex items-center gap-1.5 transition-colors duration-300 ${
                textDark
                  ? 'text-steel hover:text-ink'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              <Lock size={13} />
              Admin
            </Link>
          </div>

          {/* CTA + Mobile Menu Button */}
          <div className="flex items-center gap-4">
            <a
              href="#contact"
              className={`hidden sm:inline-flex items-center font-display text-[0.8125rem] font-semibold px-5 py-2.5 rounded-lg transition-all duration-300 active:scale-[0.97] ${
                isSolid
                  ? 'bg-sand text-ink hover:bg-sand-light'
                  : scrolled
                    ? 'bg-ink text-white hover:bg-charcoal'
                    : 'bg-white/10 text-white border border-white/20 hover:bg-white/20'
              }`}
              onClick={(e) => {
                e.preventDefault();
                const el = document.getElementById('contact');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Nous écrire
            </a>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`md:hidden transition-colors duration-300 ${
                textDark ? 'text-ink' : 'text-white'
              }`}
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden transition-all duration-500 overflow-hidden ${
            isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
          } bg-ink`}
        >
          <div className="px-6 py-8 flex flex-col gap-6">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNav(link.href)}
                className={`font-mono text-[0.8125rem] font-medium uppercase tracking-[0.14em] text-left transition-colors ${
                  isActive(link.href)
                    ? 'text-sand'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                {link.label}
              </button>
            ))}
            <Link
              to="/admin/connexion"
              onClick={() => setIsOpen(false)}
              className="font-mono text-[0.8125rem] font-medium uppercase tracking-[0.14em] text-white/70 hover:text-white transition-colors flex items-center gap-1.5"
            >
              <Lock size={13} />
              Admin
            </Link>
          </div>
        </div>
      </nav>
    </>
  );
}
