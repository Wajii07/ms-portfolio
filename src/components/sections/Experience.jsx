import { motion } from 'framer-motion';
import SectionHeading from '../ui/SectionHeading';
import GlassCard from '../ui/GlassCard';
import { experience } from '../../data/portfolio';

export default function Experience() {
  return (
    <section id="experience" className="section-padding relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="Career"
          title="Experience"
          description="Professional journey building AI-driven and full-stack solutions."
        />

        <div className="relative max-w-3xl mx-auto">
          <div className="absolute left-4 md:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-accent/50 via-accent/20 to-transparent" />

          {experience.map((item, i) => (
            <motion.div
              key={item.role}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              className="relative pl-12 md:pl-20 pb-12 last:pb-0"
            >
              <div className="absolute left-2 md:left-6 top-2 w-4 h-4 rounded-full bg-accent border-4 border-black shadow-[0_0_15px_rgba(255,191,0,0.6)]" />

              <GlassCard delay={0} hover className="!p-6 md:!p-7">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                  <div>
                    <h3 className="text-xl font-bold text-white">{item.role}</h3>
                    <p className="text-accent font-medium">{item.company}</p>
                  </div>
                  <span className="text-sm text-gray-500 font-mono shrink-0">{item.period}</span>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed mb-4">{item.description}</p>
                <div className="flex flex-wrap gap-2">
                  {item.highlights.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs rounded-full bg-accent/10 text-accent/90 border border-accent/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
