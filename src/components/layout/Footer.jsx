import { Link } from 'react-scroll';
import { personal, navLinks } from '../../data/portfolio';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-accent/10 bg-black/60 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <p className="font-display text-xl font-bold text-accent">MS.</p>
            <p className="text-gray-500 text-sm mt-1">
              © {year} {personal.name}. All rights reserved.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            {navLinks.slice(1, 5).map((link) => (
              <Link
                key={link.id}
                to={link.id}
                spy
                smooth
                offset={-80}
                duration={600}
                className="text-sm text-gray-500 hover:text-accent transition-colors cursor-pointer"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
