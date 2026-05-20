import { HiAcademicCap } from 'react-icons/hi';
import SectionHeading from '../ui/SectionHeading';
import GlassCard from '../ui/GlassCard';
import { education } from '../../data/portfolio';

export default function Education() {
  return (
    <section id="education" className="section-padding relative">
      <div className="absolute inset-0 bg-gradient-to-t from-accent/[0.02] to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <SectionHeading
          subtitle="Learning"
          title="Education"
          description="Academic foundation and continuous growth in AI and software engineering."
        />

        <div className="max-w-2xl mx-auto">
          {education.map((item, i) => (
            <GlassCard key={item.degree} delay={i * 0.12}>
              <div className="flex gap-4">
                <div className="shrink-0 w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center text-accent text-2xl">
                  <HiAcademicCap />
                </div>
                <div>
                  <span className="text-xs font-mono text-accent/80">{item.period}</span>
                  <h3 className="text-lg font-bold text-white mt-1 mb-1">{item.degree}</h3>
                  <p className="text-accent/90 text-sm font-medium mb-2">{item.institution}</p>
                  <p className="text-gray-400 text-sm leading-relaxed">{item.details}</p>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
