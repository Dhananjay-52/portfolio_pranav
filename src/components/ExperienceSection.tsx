import { Briefcase, CalendarClock, CheckCircle2 } from 'lucide-react';
import { experiences } from '../data/experience';

export function ExperienceSection() {
  return (
    <section id="experience" className="border-b border-[#E2E4E9] bg-[#F7F6F2] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#D95D24]">
            04 / Industry Exposure
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-[#0F223D] sm:text-4xl">
            Professional Experience &amp; Internships
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#5A6475] sm:text-base">
            Hands-on exposure spanning structural steel fabrication quality inspection and residential architectural drafting &amp; 3D modelling.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {experiences.map((exp) => (
            <article
              key={exp.id}
              className="flex flex-col rounded-lg border border-[#E2E4E9] bg-white p-6 sm:p-7"
            >
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#E2E4E9] pb-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#D95D24]">
                    <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                    {exp.type}
                  </span>
                  <h3 className="mt-1.5 font-display text-xl font-bold text-[#0F223D]">
                    {exp.designation}
                  </h3>
                  <p className="text-sm font-semibold text-[#181B20]/80">{exp.company}</p>
                </div>

                <span
                  title={exp.dateVerificationNote}
                  className="inline-flex items-center gap-1.5 rounded border border-[#E2E4E9] bg-[#F7F6F2] px-3 py-1 font-mono text-xs text-[#5A6475]"
                >
                  <CalendarClock className="h-3.5 w-3.5 text-[#D95D24]" aria-hidden="true" />
                  {exp.period}
                </span>
              </div>

              <ul className="mt-5 flex-1 space-y-2.5">
                {exp.responsibilities.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#181B20]/85">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0F223D]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2 border-t border-[#E2E4E9] pt-4">
                {exp.focusTools.map((tag) => (
                  <span
                    key={tag}
                    className="rounded bg-[#0F223D]/5 px-2.5 py-1 font-mono text-[11px] font-medium text-[#0F223D]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
