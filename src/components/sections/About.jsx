import { HiLightningBolt, HiChip, HiGlobe } from 'react-icons/hi';
import SectionHeading from '../ui/SectionHeading';
import GlassCard from '../ui/GlassCard';
import { personal } from '../../data/portfolio';

const highlights = [
  {
    icon: HiChip,
    title: 'AI-First Mindset',
    text: 'Passionate about intelligent systems, automation, and data-driven solutions.',
  },
  {
    icon: HiLightningBolt,
    title: 'Fast Execution',
    text: 'From concept to deployment with clean code and modern tooling.',
  },
  {
    icon: HiGlobe,
    title: 'Full-Stack Ready',
    text: 'Comfortable across frontend, backend, databases, and networking layers.',
  },
];

export default function About() {
  return (
    <section id="about" className="section-padding relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="About Me"
          title="Engineering the Future"
          description="A developer focused on AI, systems, and building products that scale."
        />

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <GlassCard delay={0.1} className="relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 rounded-full blur-3xl" />
            <div className="relative">
              <div className="w-24 h-24 md:w-28 md:h-28 rounded-2xl bg-gradient-to-br from-accent to-accent-light flex items-center justify-center text-black text-3xl md:text-4xl font-bold font-display mb-6 glow-avatar">
                MS
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">{personal.name}</h3>
              <p className="text-accent font-medium mb-4">{personal.title}</p>
              <p className="text-gray-400 leading-relaxed mb-4">
                I am {personal.shortName}, an AI student and software developer based in{' '}
                {personal.location}. I specialize in building intelligent applications — from
                machine learning workflows to full-stack web systems with React and Python.
              </p>
              <p className="text-gray-400 leading-relaxed">
                My work spans management systems, student portals, and experimental AI prototypes.
                I thrive at the intersection of clean engineering, creative problem-solving, and
                cutting-edge technology.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                {['AI/ML', 'React', 'Python', 'Systems'].map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 text-xs font-medium rounded-full border border-accent/30 text-accent bg-accent/5"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </GlassCard>

          <div className="grid sm:grid-cols-1 gap-4">
            {highlights.map((item, i) => (
              <GlassCard key={item.title} delay={0.15 + i * 0.1}>
                <div className="flex gap-4">
                  <div className="shrink-0 w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center text-accent text-xl glow-icon">
                    <item.icon />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-white mb-1">{item.title}</h4>
                    <p className="text-gray-400 text-sm leading-relaxed">{item.text}</p>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
