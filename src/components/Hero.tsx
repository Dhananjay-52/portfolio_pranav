import { Link } from 'react-router-dom';
import { ArrowRight, Download, Mail, Building2 } from 'lucide-react';
import { personalInfo } from '../data/personalInfo';
import { OptimizedImage } from './OptimizedImage';

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden border-b border-[#E2E4E9] bg-arch-grid">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Identity & CTA */}
          <div className="lg:col-span-7">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#0F223D]/15 bg-white px-3.5 py-1.5 text-xs font-medium text-[#0F223D] shadow-2xs">
              <span className="h-2 w-2 rounded-full bg-[#D95D24]" aria-hidden="true" />
              <span className="font-mono uppercase tracking-wider">
                B.Tech Civil Engineering (2026) &bull; Master Diploma in Civil CAD
              </span>
            </div>

            <h1 className="font-display text-3xl font-bold tracking-tight text-[#0F223D] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08]">
              {personalInfo.name.toUpperCase()}
            </h1>

            <p className="mt-3 font-mono text-sm font-semibold uppercase tracking-[0.18em] text-[#D95D24] sm:text-base">
              {personalInfo.designation}
            </p>

            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#181B20]/85 sm:text-xl">
              &ldquo;{personalInfo.tagline}&rdquo;
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 rounded bg-[#0F223D] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#1C3557]"
              >
                Explore Projects
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                to="/resume"
                className="inline-flex items-center gap-2 rounded border border-[#0F223D]/25 bg-white px-6 py-3.5 text-sm font-semibold text-[#0F223D] transition-colors hover:border-[#0F223D] hover:bg-[#0F223D]/5"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Resume &amp; CV
              </Link>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded border border-transparent px-4 py-3.5 text-sm font-semibold text-[#D95D24] transition-colors hover:bg-[#D95D24]/10"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Contact Me
              </Link>
            </div>

            {/* Key Engineering Snapshot */}
            <dl className="mt-10 grid grid-cols-2 gap-4 border-t border-[#E2E4E9] pt-7 sm:grid-cols-3">
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-[#5A6475]">
                  Core BIM Stack
                </dt>
                <dd className="mt-1 text-sm font-semibold text-[#0F223D]">
                  Revit Arch &bull; Structure &bull; Navisworks
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-[#5A6475]">
                  Project Portfolio
                </dt>
                <dd className="mt-1 text-sm font-semibold text-[#0F223D]">
                  6 Complete BIM Models
                </dd>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <dt className="font-mono text-[11px] uppercase tracking-wider text-[#5A6475]">
                  Career Focus
                </dt>
                <dd className="mt-1 text-sm font-semibold text-[#0F223D]">
                  BIM Modeller &rarr; Coordinator
                </dd>
              </div>
            </dl>
          </div>

          {/* Right Column: Single Lightweight Featured BIM Visual */}
          <div className="lg:col-span-5">
            <div className="relative rounded-lg border border-[#0F223D]/15 bg-white p-3.5 shadow-md">
              <div className="mb-2.5 flex items-center justify-between border-b border-[#E2E4E9] pb-2 font-mono text-[11px] text-[#5A6475]">
                <span className="flex items-center gap-1.5 font-semibold text-[#0F223D]">
                  <Building2 className="h-3.5 w-3.5 text-[#D95D24]" aria-hidden="true" />
                  FEATURED MODEL // G+7 APARTMENT
                </span>
                <span>REVIT 3D</span>
              </div>

              <div className="relative aspect-[4/3] overflow-hidden rounded border border-[#E2E4E9] bg-[#0F223D]/5">
                <OptimizedImage
                  src="/projects/vermont-arch/vermont-3-bhk-architecture-plan---3d-view---3d-view-01.jpg"
                  alt="The Vermont G+7 Residential Apartment 3D BIM Architectural Model"
                  priority
                  width={640}
                  height={480}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="mt-3 flex items-center justify-between text-xs">
                <span className="font-mono text-[#5A6475]">
                  6 Architectural &amp; Structural BIM Projects
                </span>
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-1 font-semibold text-[#D95D24] hover:underline"
                >
                  Open Gallery
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
