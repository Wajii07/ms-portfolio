import { useState } from 'react';
import { motion } from 'framer-motion';
import { HiMail, HiLocationMarker, HiPaperAirplane } from 'react-icons/hi';
import SectionHeading from '../ui/SectionHeading';
import GlassCard from '../ui/GlassCard';
import AnimatedButton from '../ui/AnimatedButton';
import SocialIcons from '../ui/SocialIcons';
import { personal } from '../../data/portfolio';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Contact from ${form.name}`);
    const body = encodeURIComponent(form.message);
    window.location.href = `mailto:${personal.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="section-padding relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="Connect"
          title="Get In Touch"
          description="Have an AI project or opportunity? Let's build something extraordinary together."
        />

        <div className="grid lg:grid-cols-5 gap-8 max-w-5xl mx-auto">
          <GlassCard className="lg:col-span-2" delay={0.1}>
            <h3 className="text-xl font-bold text-white mb-6">Let&apos;s Talk</h3>
            <div className="space-y-5">
              <a
                href={`mailto:${personal.email}`}
                className="flex items-center gap-4 text-gray-400 hover:text-accent transition-colors group"
              >
                <span className="w-11 h-11 rounded-xl bg-accent/10 flex items-center justify-center text-accent group-hover:glow-icon">
                  <HiMail size={20} />
                </span>
                <span className="text-sm break-all">{personal.email}</span>
              </a>
              <div className="flex items-center gap-4 text-gray-400">
                <span className="w-11 h-11 rounded-xl bg-accent/10 flex items-center justify-center text-accent">
                  <HiLocationMarker size={20} />
                </span>
                <span className="text-sm">{personal.location}</span>
              </div>
            </div>
            <div className="mt-8 pt-8 border-t border-accent/10">
              <p className="text-sm text-gray-500 mb-4">Follow me</p>
              <SocialIcons size="sm" />
            </div>
          </GlassCard>

          <GlassCard className="lg:col-span-3" delay={0.2}>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name" className="block text-sm text-gray-400 mb-2">
                    Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="input-field"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm text-gray-400 mb-2">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="input-field"
                    placeholder="you@email.com"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="message" className="block text-sm text-gray-400 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="input-field resize-none"
                  placeholder="Tell me about your project..."
                />
              </div>
              <AnimatedButton type="submit" variant="primary" className="w-full sm:w-auto">
                <HiPaperAirplane className="inline" />
                Send Message
              </AnimatedButton>
            </form>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
