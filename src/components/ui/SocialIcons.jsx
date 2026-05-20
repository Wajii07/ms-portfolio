import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import { socialLinks } from '../../data/portfolio';

const iconMap = {
  github: FaGithub,
  linkedin: FaLinkedin,
  email: FaEnvelope,
};

export default function SocialIcons({ size = 'md', className = '' }) {
  const sizes = {
    sm: 'w-9 h-9 text-base',
    md: 'w-11 h-11 text-lg',
    lg: 'w-12 h-12 text-xl',
  };

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {socialLinks.map((link, i) => {
        const Icon = iconMap[link.icon];
        return (
          <motion.a
            key={link.name}
            href={link.url}
            target={link.icon === 'email' ? undefined : '_blank'}
            rel="noopener noreferrer"
            aria-label={link.name}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * i }}
            whileHover={{
              scale: 1.15,
              boxShadow: '0 0 20px rgba(255, 191, 0, 0.5)',
            }}
            whileTap={{ scale: 0.95 }}
            className={`${sizes[size]} flex items-center justify-center rounded-full border border-accent/30 bg-accent/5 text-accent hover:bg-accent hover:text-black hover:border-accent transition-colors duration-300`}
          >
            <Icon />
          </motion.a>
        );
      })}
    </div>
  );
}
