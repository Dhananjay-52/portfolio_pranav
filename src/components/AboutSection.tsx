import { Target, Compass, GraduationCap } from 'lucide-react';
import { personalInfo } from '../data/personalInfo';

export function AboutSection() {
  return (
    <section id="about" className="border-b border-[#E2E4E9] bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#D95D24]">
              01 / Professional Profile
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#0F223D] sm:text-4xl">
              Civil Engineering Foundation, BIM-Driven Execution
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#5A6475]">
              Bridging academic structural principles with parametric 3D modelling, construction drawing sheets, and shop-floor quality verification.
            </p>
          </div>

          <div className="space-y-6 lg:col-span-8">
            <div className="space-y-4 text-base leading-relaxed text-[#181B20]/85">
              {personalInfo.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="grid gap-4 pt-2 sm:grid-cols-3">
              <div className="rounded-lg border border-[#E2E4E9] bg-[#F7F6F2] p-5">
                <Target className="h-5 w-5 text-[#D95D24]" aria-hidden="true" />
                <h3 className="mt-3 font-display text-sm font-bold text-[#0F223D]">
                  Career Objective
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#5A6475]">
                  {personalInfo.careerObjective}
                </p>
              </div>

              <div className="rounded-lg border border-[#E2E4E9] bg-[#F7F6F2] p-5">
                <Compass className="h-5 w-5 text-[#D95D24]" aria-hidden="true" />
                <h3 className="mt-3 font-display text-sm font-bold text-[#0F223D]">
                  Long-Term Goal
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#5A6475]">
                  {personalInfo.longTermGoal} Leading multidisciplinary model integration, clash resolution, and digital construction standards.
                </p>
              </div>

              <div className="rounded-lg border border-[#E2E4E9] bg-[#F7F6F2] p-5">
                <GraduationCap className="h-5 w-5 text-[#D95D24]" aria-hidden="true" />
                <h3 className="mt-3 font-display text-sm font-bold text-[#0F223D]">
                  Academic Standing
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#5A6475]">
                  B.Tech Civil Engineering (2026), K. K. Wagh College, Nashik — CGPA 7.57. Master Diploma in Civil CAD, CADDESK Hyderabad.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
