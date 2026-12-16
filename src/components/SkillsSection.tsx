import { Check } from 'lucide-react';
import { skillCategories } from '../data/skills';

export function SkillsSection() {
  return (
    <section id="skills" className="border-b border-[#E2E4E9] bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#D95D24]">
            02 / Technical Expertise
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-[#0F223D] sm:text-4xl">
            Software &amp; BIM Capabilities
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#5A6475] sm:text-base">
            What I build and deliver across architectural modelling, structural detailing, clash coordination, and 2D/3D CAD workflows.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {skillCategories.map((cat) => (
            <div
              key={cat.id}
              className="flex flex-col justify-between rounded-lg border border-[#E2E4E9] bg-[#F7F6F2]/60 p-6 transition-colors hover:border-[#0F223D]/30 hover:bg-white"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E4E9] pb-3">
                  <span className="font-mono text-xs font-semibold tracking-wider text-[#D95D24]">
                    {cat.code}
                  </span>
                  <span className="rounded bg-[#0F223D] px-2.5 py-0.5 font-mono text-[11px] font-medium text-white">
                    {cat.primaryTool}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-xl font-bold text-[#0F223D]">
                  {cat.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#181B20]/80">{cat.summary}</p>

                <ul className="mt-4 space-y-2">
                  {cat.capabilities.map((cap) => (
                    <li key={cap} className="flex items-start gap-2.5 text-sm text-[#5A6475]">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#D95D24]" aria-hidden="true" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-[#E2E4E9] pt-4">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#5A6475]">
                  Tools:
                </span>
                {cat.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded border border-[#0F223D]/15 bg-white px-2.5 py-1 font-mono text-xs font-semibold text-[#0F223D]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
