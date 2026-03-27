import ScrollReveal from '@/components/ui/ScrollReveal';
import SectionHeading from '@/components/ui/SectionHeading';
import { experiences } from '@/lib/experience';

export default function Experience() {
  return (
    <section id="experience" className="relative py-28 bg-space overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-px bg-gradient-to-r from-transparent via-stellar/20 to-transparent" />

      <div className="max-w-6xl mx-auto px-6">
        <ScrollReveal direction="up">
          <SectionHeading
            label="003 / Experience"
            title="Leadership & Impact"
            subtitle="I build communities, lead teams, and make things happen — not just in code."
            className="mb-16"
          />
        </ScrollReveal>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-stellar/40 via-stellar/20 to-transparent hidden sm:block" />

          <div className="flex flex-col gap-10">
            {experiences.map((exp, i) => (
              <ScrollReveal key={exp.id} direction="left" delay={i * 0.12}>
                <div className="relative flex gap-6 sm:gap-10 items-start">
                  {/* Timeline node */}
                  <div className="relative z-10 flex-shrink-0 hidden sm:flex flex-col items-center">
                    <div
                      className="
                        w-12 h-12 rounded-full
                        bg-nebula border-2 border-stellar/40
                        flex items-center justify-center text-xl
                        shadow-[0_0_16px_rgba(59,130,246,0.2)]
                      "
                    >
                      {exp.emoji}
                    </div>
                  </div>

                  {/* Card */}
                  <div
                    className="
                      flex-1 bg-nebula border border-nebula-lighter
                      rounded-2xl p-6 sm:p-8
                      hover:border-stellar/30
                      hover:shadow-[0_4px_30px_rgba(59,130,246,0.08)]
                      transition-all duration-300
                      group
                    "
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                      <div>
                        {/* Mobile emoji */}
                        <span className="sm:hidden text-2xl mr-2">{exp.emoji}</span>
                        <h3 className="font-heading text-xl font-semibold text-starlight group-hover:text-stellar transition-colors duration-200 inline">
                          {exp.role}
                        </h3>
                        <p className="mt-1 font-display text-sm text-stellar/80 font-medium">
                          {exp.organization}
                        </p>
                      </div>
                      <span className="flex-shrink-0 font-display text-xs text-dust bg-nebula-lighter border border-nebula-lighter px-3 py-1.5 rounded-full tracking-wide w-fit">
                        {exp.period}
                      </span>
                    </div>

                    <p className="font-body text-dust-light text-sm leading-relaxed">
                      {exp.impact}
                    </p>

                    {/* Tags */}
                    <div className="mt-5 flex flex-wrap gap-2">
                      {exp.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs font-display text-dust bg-space border border-nebula-lighter px-2.5 py-1 rounded-md"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
