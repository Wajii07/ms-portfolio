import { motion } from 'framer-motion';

export default function GlassCard({
  children,
  className = '',
  delay = 0,
  hover = true,
  ...props
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay }}
      whileHover={
        hover
          ? {
              y: -6,
              boxShadow: '0 0 40px rgba(255, 191, 0, 0.15), 0 20px 40px rgba(0,0,0,0.4)',
            }
          : undefined
      }
      className={`glass-card rounded-2xl border border-accent/10 p-6 md:p-8 transition-all duration-300 ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
}
