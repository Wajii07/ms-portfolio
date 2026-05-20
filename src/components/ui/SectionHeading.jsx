import { motion } from 'framer-motion';

export default function SectionHeading({ subtitle, title, description }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6 }}
      className="text-center mb-14 md:mb-16"
    >
      {subtitle && (
        <span className="inline-block text-accent text-sm font-semibold tracking-[0.25em] uppercase mb-3">
          {subtitle}
        </span>
      )}
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white font-display">
        {title}
      </h2>
      <div className="w-24 h-1 bg-gradient-to-r from-transparent via-accent to-transparent mx-auto mt-4 rounded-full" />
      {description && (
        <p className="text-gray-400 mt-4 max-w-2xl mx-auto text-base md:text-lg">
          {description}
        </p>
      )}
    </motion.div>
  );
}
