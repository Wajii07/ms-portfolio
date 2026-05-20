import { motion } from 'framer-motion';
import { Link } from 'react-scroll';

export default function AnimatedButton({
  children,
  to,
  href,
  variant = 'primary',
  className = '',
  onClick,
  type = 'button',
}) {
  const base =
    'relative inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full font-semibold text-sm tracking-wide overflow-hidden cursor-pointer transition-colors';

  const variants = {
    primary:
      'bg-accent text-black hover:bg-accent-light glow-btn-primary',
    outline:
      'border-2 border-accent/60 text-accent bg-transparent hover:bg-accent/10 glow-btn-outline',
    ghost: 'text-accent hover:text-accent-light bg-accent/5 hover:bg-accent/10',
  };

  const classes = `${base} ${variants[variant]} ${className}`;

  const motionProps = {
    whileHover: { scale: 1.05 },
    whileTap: { scale: 0.97 },
    className: classes,
  };

  const shine = (
    <motion.span
      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent -skew-x-12"
      initial={{ x: '-100%' }}
      whileHover={{ x: '200%' }}
      transition={{ duration: 0.6 }}
    />
  );

  if (to) {
    return (
      <motion.div {...motionProps}>
        <Link
          to={to}
          spy
          smooth
          offset={-80}
          duration={600}
          className="relative z-10 flex items-center gap-2"
        >
          {children}
        </Link>
        {shine}
      </motion.div>
    );
  }

  if (href) {
    return (
      <motion.a href={href} target="_blank" rel="noopener noreferrer" {...motionProps}>
        <span className="relative z-10">{children}</span>
        {shine}
      </motion.a>
    );
  }

  return (
    <motion.button type={type} onClick={onClick} {...motionProps}>
      <span className="relative z-10">{children}</span>
      {shine}
    </motion.button>
  );
}
