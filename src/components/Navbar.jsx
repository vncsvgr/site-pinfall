import { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import logoImg from '../assets/images/pinfall-logo-2.png';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Sobre', path: '/sobre' },
    { name: 'Portfólio', path: '/portfolio' },
    { name: 'Serviços', path: '/servicos' },
    { name: 'Contato', path: '/contato' },
  ];

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-smooth ${
        scrolled 
          ? 'glass-nav py-4 shadow-lg' 
          : 'bg-transparent py-6 border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <img 
            src={logoImg} 
            alt="Pinfall" 
            className="h-11 w-auto object-contain transition-transform duration-300 group-hover:scale-105" 
          />
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                `text-base font-semibold tracking-wide nav-link-underline transition-colors duration-300 py-1 ${
                  isActive
                    ? 'text-brandPrimary text-shadow-glow'
                    : 'text-brandTextMuted hover:text-brandText'
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <Link
            to="/contato"
            className="relative inline-flex items-center gap-2 px-7 py-3 rounded-full bg-transparent border border-brandPrimary/30 text-base font-bold text-brandText overflow-hidden group transition-all duration-300 hover:border-brandPrimary shadow-[0_0_15px_rgba(0,240,255,0.05)] hover:shadow-glow-blue"
          >
            <span className="relative z-10 flex items-center gap-1">
              Solicitar orçamento
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </span>
            <div className="absolute inset-0 -translate-x-full group-hover:translate-x-0 bg-gradient-to-r from-brandPrimary/10 to-brandSecondary/10 transition-transform duration-500 ease-out" />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden flex items-center justify-center p-2 rounded-lg text-brandTextMuted hover:text-brandText hover:bg-brandCard transition-colors"
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Navigation Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="md:hidden glass-nav border-t border-brandBorder/50 w-full overflow-hidden absolute left-0 right-0 top-full shadow-2xl"
          >
            <div className="px-6 py-8 flex flex-col gap-6">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  className={({ isActive }) =>
                    `text-xl font-bold transition-colors duration-300 ${
                      isActive
                        ? 'text-brandPrimary'
                        : 'text-brandTextMuted hover:text-brandText'
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
              <div className="h-px bg-brandBorder/40 my-2" />
              <Link
                to="/contato"
                className="w-full text-center px-6 py-3 rounded-full bg-gradient-to-r from-brandPrimary to-brandSecondary font-bold text-brandBg text-base shadow-glow-combined hover:opacity-90 transition-opacity"
              >
                Solicitar orçamento
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
