'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Send } from 'lucide-react';
import ScrollReveal from '@/components/ui/ScrollReveal';
import SectionHeading from '@/components/ui/SectionHeading';
import GlowButton from '@/components/ui/GlowButton';
import { SITE_METADATA, SOCIAL_LINKS } from '@/lib/constants';

interface FormState {
  name: string;
  email: string;
  message: string;
}

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xreoezqv'; // TODO: replace with your Formspree form ID

export default function Contact() {
  const [form, setForm] = useState<FormState>({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');

    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        setStatus('success');
        setForm({ name: '', email: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  const inputClasses = `
    w-full bg-nebula-light border border-nebula-lighter
    rounded-xl px-4 py-3 text-sm font-body text-starlight
    placeholder:text-dust
    focus:outline-none focus:border-stellar/60 focus:ring-1 focus:ring-stellar/20
    transition-colors duration-200
  `;

  return (
    <section id="contact" className="relative py-28 bg-nebula overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-px bg-gradient-to-r from-transparent via-stellar/20 to-transparent" />
      {/* Ambient glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full bg-stellar/5 blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

          {/* Left: CTA + social links */}
          <div>
            <ScrollReveal direction="left">
              <SectionHeading
                label="004 / Contact"
                title="Let's Connect"
                subtitle="Whether you want to talk astrophysics, collaborate on a project, or just say hi — my inbox is open."
                className="mb-10"
              />
            </ScrollReveal>

            <ScrollReveal direction="left" delay={0.15}>
              <div className="space-y-4">
                <a
                  href={SOCIAL_LINKS.email}
                  className="flex items-center gap-4 group"
                >
                  <div className="w-10 h-10 rounded-full bg-stellar/10 border border-stellar/20 flex items-center justify-center text-stellar group-hover:bg-stellar/20 transition-colors duration-200">
                    <Mail size={16} />
                  </div>
                  <div>
                    <p className="font-display text-xs text-dust uppercase tracking-wide">Email</p>
                    <p className="font-body text-sm text-starlight group-hover:text-stellar transition-colors duration-200">
                      {SITE_METADATA.email}
                    </p>
                  </div>
                </a>

                <a
                  href={SOCIAL_LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 group"
                >
                  <div className="w-10 h-10 rounded-full bg-nebula border border-nebula-lighter flex items-center justify-center text-dust group-hover:text-starlight group-hover:border-dust transition-all duration-200">
                    <Github size={16} />
                  </div>
                  <div>
                    <p className="font-display text-xs text-dust uppercase tracking-wide">GitHub</p>
                    <p className="font-body text-sm text-starlight group-hover:text-stellar transition-colors duration-200">
                      github.com/phrank6
                    </p>
                  </div>
                </a>

                <a
                  href={SOCIAL_LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 group"
                >
                  <div className="w-10 h-10 rounded-full bg-stellar/10 border border-stellar/20 flex items-center justify-center text-stellar group-hover:bg-stellar/20 transition-colors duration-200">
                    <Linkedin size={16} />
                  </div>
                  <div>
                    <p className="font-display text-xs text-dust uppercase tracking-wide">LinkedIn</p>
                    <p className="font-body text-sm text-starlight group-hover:text-stellar transition-colors duration-200">
                      linkedin.com/in/phrank6
                    </p>
                  </div>
                </a>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="left" delay={0.25}>
              <div className="mt-10">
                <GlowButton href="/resume.pdf" external variant="outline">
                  Download Résumé ↗
                </GlowButton>
              </div>
            </ScrollReveal>
          </div>

          {/* Right: Contact form */}
          <ScrollReveal direction="right" delay={0.1}>
            <div className="bg-space border border-nebula-lighter rounded-2xl p-8">
              <h3 className="font-heading text-xl font-semibold text-starlight mb-6">
                Send a Message
              </h3>

              {status === 'success' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="text-5xl mb-4">🚀</div>
                  <p className="font-heading text-xl text-starlight font-semibold">Message sent!</p>
                  <p className="mt-2 font-body text-sm text-dust">
                    Thanks for reaching out. I&apos;ll get back to you soon.
                  </p>
                  <button
                    onClick={() => setStatus('idle')}
                    className="mt-6 font-display text-xs text-stellar hover:text-stellar-light tracking-wide uppercase transition-colors"
                  >
                    Send another →
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="font-display text-xs text-dust uppercase tracking-wide block mb-2">
                      Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className={inputClasses}
                    />
                  </div>

                  <div>
                    <label className="font-display text-xs text-dust uppercase tracking-wide block mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      className={inputClasses}
                    />
                  </div>

                  <div>
                    <label className="font-display text-xs text-dust uppercase tracking-wide block mb-2">
                      Message
                    </label>
                    <textarea
                      name="message"
                      required
                      rows={5}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="What's on your mind?"
                      className={`${inputClasses} resize-none`}
                    />
                  </div>

                  {status === 'error' && (
                    <p className="font-body text-xs text-red-400">
                      Something went wrong. Try emailing me directly at {SITE_METADATA.email}
                    </p>
                  )}

                  <GlowButton
                    type="submit"
                    disabled={status === 'sending'}
                    className="w-full justify-center"
                  >
                    <Send size={14} />
                    {status === 'sending' ? 'Sending...' : 'Send Message'}
                  </GlowButton>
                </form>
              )}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
