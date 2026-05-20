import { motion } from 'framer-motion';
import {
  SiPython,
  SiCplusplus,
  SiHtml5,
  SiCss,
  SiReact,
  SiMysql,
} from 'react-icons/si';
import { HiServer } from 'react-icons/hi';
import SectionHeading from '../ui/SectionHeading';
import { skills } from '../../data/portfolio';

const iconMap = {
  python: SiPython,
  cpp: SiCplusplus,
  html: SiHtml5,
  css: SiCss,
  react: SiReact,
  network: HiServer,
  database: SiMysql,
};

export default function Skills() {
  return (
    <section id="skills" className="section-padding relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/[0.02] to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <SectionHeading
          subtitle="Expertise"
          title="Technical Skills"
          description="Core technologies I use to build intelligent, scalable applications."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {skills.map((skill, i) => {
            const Icon = iconMap[skill.icon] || SiReact;
            return (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.4 }}
                whileHover={{
                  y: -8,
                  boxShadow: '0 0 30px rgba(255, 191, 0, 0.2)',
                }}
                className="glass-card rounded-2xl p-6 border border-accent/10 group cursor-default"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center text-accent text-2xl group-hover:scale-110 group-hover:bg-accent group-hover:text-black transition-all duration-300">
                    <Icon />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">{skill.name}</h3>
                    <span className="text-xs text-gray-500">{skill.level}%</span>
                  </div>
                </div>
                <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.2 + i * 0.05, ease: 'easeOut' }}
                    className="h-full bg-gradient-to-r from-accent-dark to-accent rounded-full skill-bar-glow"
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
