import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Lock } from 'lucide-react';

const navLinks = [
  { href: '/', label: 'Accueil' },
  { href: '/a-propos', label: 'À Propos' },
  { href: '/partenaires', label: 'Partenaires' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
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

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md border-b border-black/5'
            : 'bg-transparent'
        }`}
        style={scrolled ? { backdropFilter: 'blur(12px)' } : {}}
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <button
            onClick={() => handleNav('/')}
            className={`font-serif text-xl tracking-tight transition-colors duration-300 ${
              scrolled ? 'text-black' : 'text-white nav-blend'
            }`}
          >
            UMBRELLA
          </button>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNav(link.href)}
                className={`text-[11px] font-semibold uppercase tracking-[0.2em] transition-colors duration-300 ${
                  isActive(link.href)
                    ? scrolled
                      ? 'text-black'
                      : 'text-white'
                    : scrolled
                      ? 'text-black/50 hover:text-black'
                      : 'text-white/70 hover:text-white nav-blend'
                }`}
              >
                {link.label}
              </button>
            ))}
            <Link
              to="/admin/connexion"
              className={`text-[11px] font-semibold uppercase tracking-[0.2em] transition-colors duration-300 flex items-center gap-1.5 ${
                scrolled
                  ? 'text-black/50 hover:text-black'
                  : 'text-white/70 hover:text-white nav-blend'
              }`}
            >
              <Lock size={13} />
              Admin
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`md:hidden transition-colors duration-300 ${
              scrolled ? 'text-black' : 'text-white nav-blend'
            }`}
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden transition-all duration-500 overflow-hidden ${
            isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
          } bg-black/95 backdrop-blur-md`}
        >
          <div className="px-6 py-8 flex flex-col gap-6">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNav(link.href)}
                className={`text-[11px] font-semibold uppercase tracking-[0.2em] transition-colors text-left ${
                  isActive(link.href)
                    ? 'text-white'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                {link.label}
              </button>
            ))}
            <Link
              to="/admin/connexion"
              onClick={() => setIsOpen(false)}
              className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/70 hover:text-white transition-colors flex items-center gap-1.5"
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
