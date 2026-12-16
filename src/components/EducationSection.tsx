import { GraduationCap, MapPin } from 'lucide-react';
import { personalInfo } from '../data/personalInfo';

export function EducationSection() {
  return (
    <section id="education" className="border-b border-[#E2E4E9] bg-[#F7F6F2] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#D95D24]">
            04 / Academic Background
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-[#0F223D] sm:text-4xl">
            Education &amp; Specialized Training
          </h2>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {personalInfo.education.map((edu) => (
            <div
              key={edu.degree}
              className="rounded-lg border border-[#E2E4E9] bg-white p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded bg-[#0F223D] text-white">
                    <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#0F223D]">{edu.degree}</h3>
                    <p className="text-sm font-medium text-[#181B20]/80">{edu.institution}</p>
                  </div>
                </div>
                <span className="rounded border border-[#0F223D]/20 bg-[#F7F6F2] px-2.5 py-1 font-mono text-xs font-semibold text-[#0F223D]">
                  {edu.period}
                </span>
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-[#5A6475]">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-[#D95D24]" aria-hidden="true" />
                  {edu.location}
                </span>
                {edu.scoreLabel && edu.scoreValue && (
                  <span className="font-mono font-semibold text-[#0F223D]">
                    {edu.scoreLabel}: {edu.scoreValue}
                  </span>
                )}
              </div>

              <ul className="mt-4 space-y-1.5 border-t border-[#E2E4E9] pt-4 text-sm text-[#181B20]/85">
                {edu.highlights.map((h, i) => (
                  <li key={i}>&bull; {h}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
