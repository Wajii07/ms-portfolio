import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-scroll';
import { HiMenuAlt3, HiX } from 'react-icons/hi';
import { navLinks } from '../../data/portfolio';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-black/80 backdrop-blur-xl border-b border-accent/10 shadow-lg shadow-accent/5'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-20 flex items-center justify-between">
        <Link
          to="hero"
          spy
          smooth
          offset={-80}
          duration={600}
          className="cursor-pointer group"
        >
          <motion.span
            whileHover={{ scale: 1.02 }}
            className="font-display text-lg md:text-xl font-bold text-accent tracking-tight"
          >
            MS<span className="text-white group-hover:text-accent transition-colors">.</span>
          </motion.span>
        </Link>

        <ul className="hidden lg:flex items-center gap-1">
          {navLinks.map((link, i) => (
            <motion.li
              key={link.id}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 * i }}
            >
              <Link
                to={link.id}
                spy
                smooth
                offset={-80}
                duration={600}
                activeClass="!text-accent"
                className="nav-link px-4 py-2 text-sm text-gray-300 hover:text-accent transition-colors cursor-pointer rounded-lg hover:bg-accent/5"
              >
                {link.label}
              </Link>
            </motion.li>
          ))}
        </ul>

        <Link
          to="contact"
          spy
          smooth
          offset={-80}
          duration={600}
          className="hidden lg:block"
        >
          <motion.span
            whileHover={{ scale: 1.05, boxShadow: '0 0 25px rgba(255,191,0,0.4)' }}
            whileTap={{ scale: 0.97 }}
            className="px-5 py-2.5 rounded-full bg-accent text-black text-sm font-semibold cursor-pointer"
          >
            Hire Me
          </motion.span>
        </Link>

        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden w-10 h-10 flex items-center justify-center text-accent rounded-lg border border-accent/20"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <HiX size={24} /> : <HiMenuAlt3 size={24} />}
        </button>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-black/95 backdrop-blur-xl border-b border-accent/10 overflow-hidden"
          >
            <ul className="px-4 py-6 flex flex-col gap-2">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <Link
                    to={link.id}
                    spy
                    smooth
                    offset={-80}
                    duration={600}
                    onClick={() => setMobileOpen(false)}
                    className="block px-4 py-3 text-gray-300 hover:text-accent hover:bg-accent/5 rounded-lg transition-colors cursor-pointer"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <Link
                  to="contact"
                  spy
                  smooth
                  offset={-80}
                  duration={600}
                  onClick={() => setMobileOpen(false)}
                  className="block text-center px-4 py-3 rounded-full bg-accent text-black font-semibold cursor-pointer"
                >
                  Hire Me
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
