import { motion } from 'framer-motion';
import { HiExternalLink, HiCode } from 'react-icons/hi';
import SectionHeading from '../ui/SectionHeading';
import GlassCard from '../ui/GlassCard';
import AnimatedButton from '../ui/AnimatedButton';
import { projects } from '../../data/portfolio';

export default function Projects() {
  return (
    <section id="projects" className="section-padding relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="Portfolio"
          title="Featured Projects"
          description="Real-world systems showcasing full-stack and management platform expertise."
        />

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <GlassCard key={project.title} delay={i * 0.15} className="overflow-hidden group">
              <div
                className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`}
              />
              <div className="relative">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center text-accent text-2xl group-hover:glow-icon transition-all">
                    <HiCode />
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.1, color: '#FFBF00' }}
                    className="text-gray-500 hover:text-accent transition-colors"
                    aria-label="View project"
                  >
                    <HiExternalLink size={22} />
                  </motion.button>
                </div>

                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-accent transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-5">{project.description}</p>

                <ul className="space-y-2 mb-6">
                  {project.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-gray-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-xs font-medium rounded-lg border border-accent/20 text-accent/80 bg-black/40"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </GlassCard>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <AnimatedButton to="contact" variant="outline">
            Discuss Your Project
          </AnimatedButton>
        </motion.div>
      </div>
    </section>
  );
}
