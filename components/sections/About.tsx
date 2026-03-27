import Image from 'next/image';
import ScrollReveal from '@/components/ui/ScrollReveal';
import SectionHeading from '@/components/ui/SectionHeading';
import GlowButton from '@/components/ui/GlowButton';
import { SOCIAL_LINKS } from '@/lib/constants';

const facts = [
  { label: 'University', value: 'UCLA', icon: '🎓' },
  { label: 'Major', value: 'Astrophysics + MechE', icon: '🪐' },
  { label: 'Based in', value: 'Los Angeles, CA', icon: '📍' },
  { label: 'Current Focus', value: 'Full-Stack + Research', icon: '🔬' },
  { label: 'Also Into', value: 'Hardware & Telescopes', icon: '📡' },
  { label: 'Ask Me About', value: 'Propulsion & Next.js', icon: '🚀' },
];

// Set to true once you've added public/images/profile.jpg
const HAS_PHOTO = true;

function PhotoOrPlaceholder() {
  if (HAS_PHOTO) {
    return (
      <Image
        src="/images/profile.jpg"
        alt="Frank Liu"
        fill
        className="object-cover object-top"
        sizes="(max-width: 1024px) 100vw, 50vw"
        priority
      />
    );
  }

  return (
    <div className="w-full h-full flex flex-col items-center justify-center gap-3">
      <span className="text-5xl">🧑‍🚀</span>
      <p className="font-display text-xs text-dust tracking-widest uppercase">
        Profile photo coming soon
      </p>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="relative py-28 bg-space overflow-hidden">
      {/* Subtle section divider glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-px bg-gradient-to-r from-transparent via-stellar/20 to-transparent" />

      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left: Text content */}
          <div>
            <ScrollReveal direction="left">
              <SectionHeading
                label="001 / About"
                title="Who I Am"
                className="mb-8"
              />
            </ScrollReveal>

            <ScrollReveal direction="left" delay={0.1}>
              <div className="space-y-5 font-body text-dust-light leading-relaxed">
                <p className="text-base sm:text-lg">
                  {/* TODO: Replace this with your own words */}
                  I&apos;m a UCLA student studying Astrophysics and Mechanical
                  Engineering — two fields that both come down to the same thing:
                  understanding how things work and building better ones.
                </p>
                <p>
                  I got into astrophysics because space is the ultimate engineering
                  problem. Somewhere along the way I started hacking on software too,
                  and now I split my time between NASA simulations and Next.js projects.
                  I like things that are technically hard and actually matter.
                </p>
                <p>
                  Outside of class, I founded an astronomy club, organized gaming
                  tournaments, and built a radio telescope in my garage. I learn best
                  by making things — always have.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="left" delay={0.2}>
              <div className="mt-8 flex flex-wrap gap-3">
                <GlowButton href={SOCIAL_LINKS.github} external variant="outline">
                  GitHub Profile
                </GlowButton>
                <GlowButton href={SOCIAL_LINKS.email} external variant="ghost">
                  Get in Touch
                </GlowButton>
              </div>
            </ScrollReveal>
          </div>

          {/* Right: Facts grid */}
          <div>
            <ScrollReveal direction="right" delay={0.1}>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3 gap-3">
                {facts.map((fact, i) => (
                  <ScrollReveal key={fact.label} delay={0.05 * i} direction="up">
                    <div
                      className="
                        group relative bg-nebula border border-nebula-lighter
                        rounded-xl p-4
                        hover:border-stellar/30 hover:shadow-[0_4px_20px_rgba(59,130,246,0.08)]
                        transition-all duration-300
                      "
                    >
                      <div className="text-2xl mb-2">{fact.icon}</div>
                      <p className="font-display text-xs text-dust tracking-wide uppercase mb-1">
                        {fact.label}
                      </p>
                      <p className="font-heading text-sm font-semibold text-starlight leading-snug">
                        {fact.value}
                      </p>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </ScrollReveal>

            {/* Profile photo */}
            <ScrollReveal direction="right" delay={0.3}>
              <div className="mt-6 relative overflow-hidden rounded-2xl border border-nebula-lighter bg-nebula h-64">
                {/* Swap the placeholder below once you drop profile.jpg into public/images/ */}
                <PhotoOrPlaceholder />
                <div className="absolute inset-0 bg-gradient-radial from-stellar/5 via-transparent to-transparent pointer-events-none" />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
