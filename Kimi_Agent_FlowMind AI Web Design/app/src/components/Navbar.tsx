import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router';
import { useTheme } from '@/hooks/useTheme';
import { Menu, X, Sun, Moon } from 'lucide-react';

const navLinks = [
  { label: 'Product', href: '/product' },
  { label: 'Use cases', href: '/product#usecases' },
  { label: 'Security', href: '/product#security' },
  { label: 'Pricing', href: '/pricing' },
];

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const isDark = theme === 'dark';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const showBg = scrolled || mobileOpen;

  return (
    <header
      className="fixed top-0 left-0 w-full z-[100] transition-all duration-300"
      style={{
        backgroundColor: showBg
          ? isDark ? 'rgba(43,43,50,0.92)' : 'rgba(184,185,194,0.92)'
          : 'transparent',
        backdropFilter: showBg ? 'blur(12px)' : 'none',
      }}
    >
      <nav className="flex items-center justify-between px-[6vw] py-4">
        {/* Logo */}
        <Link
          to="/"
          className="text-editorial text-lg tracking-tight"
          style={{ color: isDark ? '#E6E7EB' : '#141419' }}
        >
          FlowMind
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map(link => (
            <Link
              key={link.label}
              to={link.href}
              className="text-sm font-medium transition-opacity hover:opacity-70"
              style={{ color: isDark ? '#E6E7EB' : '#141419' }}
            >
              {link.label}
            </Link>
          ))}

          <button
            onClick={toggleTheme}
            className="p-2 rounded transition-colors hover:opacity-70"
            style={{ color: isDark ? '#E6E7EB' : '#141419' }}
            aria-label="Toggle theme"
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <Link
            to="/contact"
            className="text-sm font-medium px-5 py-2.5 border transition-all hover:bg-opacity-10"
            style={{
              color: isDark ? '#E6E7EB' : '#141419',
              borderColor: isDark ? 'rgba(255,255,255,0.18)' : 'rgba(20,20,25,0.25)',
            }}
          >
            Request a demo
          </Link>
        </div>

        {/* Mobile Toggle */}
        <div className="flex md:hidden items-center gap-3">
          <button
            onClick={toggleTheme}
            className="p-2"
            style={{ color: isDark ? '#E6E7EB' : '#141419' }}
            aria-label="Toggle theme"
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2"
            style={{ color: isDark ? '#E6E7EB' : '#141419' }}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div
          className="md:hidden px-[6vw] pb-6 flex flex-col gap-4"
          style={{
            backgroundColor: isDark ? 'rgba(43,43,50,0.95)' : 'rgba(184,185,194,0.95)',
          }}
        >
          {navLinks.map(link => (
            <Link
              key={link.label}
              to={link.href}
              className="text-base font-medium py-2"
              style={{ color: isDark ? '#E6E7EB' : '#141419' }}
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/contact"
            className="text-base font-medium px-5 py-2.5 border text-center mt-2"
            style={{
              color: isDark ? '#E6E7EB' : '#141419',
              borderColor: isDark ? 'rgba(255,255,255,0.18)' : 'rgba(20,20,25,0.25)',
            }}
            onClick={() => setMobileOpen(false)}
          >
            Request a demo
          </Link>
        </div>
      )}
    </header>
  );
}