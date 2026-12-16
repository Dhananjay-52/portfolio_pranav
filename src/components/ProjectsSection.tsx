import { useState, lazy, Suspense } from 'react';
import { ArrowUpRight, Layers, Image as ImageIcon } from 'lucide-react';
import { projects, type ProjectCategory, type ProjectItem } from '../data/projects';
import { OptimizedImage } from './OptimizedImage';

const ProjectDetailModal = lazy(() =>
  import('./ProjectDetailModal').then((m) => ({ default: m.ProjectDetailModal }))
);

export function ProjectsSection() {
  const [filter, setFilter] = useState<'All' | ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const categories: ('All' | ProjectCategory)[] = ['All', 'BIM Architecture', 'BIM Structure'];
  const visibleProjects =
    filter === 'All' ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="bg-[#F7F6F2] py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="flex flex-col gap-6 border-b border-[#E2E4E9] pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#D95D24]">
              Engineering &amp; BIM Portfolio
            </span>
            <h1 className="mt-2 font-display text-3xl font-bold text-[#0F223D] sm:text-4xl">
              BIM &amp; Civil Engineering Projects
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#5A6475] sm:text-base">
              Architectural and structural BIM models, drawing sheets, rebar details, and multi-storey building plans. Select any project to inspect all sheets in full resolution.
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by discipline">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`rounded px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                  filter === cat
                    ? 'bg-[#0F223D] text-white shadow-xs'
                    : 'border border-[#E2E4E9] bg-white text-[#5A6475] hover:border-[#0F223D]/40 hover:text-[#0F223D]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Project Grid — uses lightweight WebP/AVIF thumbnails only */}
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col overflow-hidden rounded-lg border border-[#E2E4E9] bg-white transition-all duration-200 hover:border-[#0F223D]/40 hover:shadow-lg"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(project)}
                className="relative aspect-[16/10] w-full overflow-hidden bg-[#0F223D]/5 text-left cursor-pointer"
              >
                <OptimizedImage
                  src={project.coverImage}
                  alt={project.title}
                  width={640}
                  height={400}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-[#0F223D]/85 via-[#0F223D]/40 to-transparent px-4 pb-3 pt-10 text-white">
                  <span className="font-mono text-xs font-semibold tracking-wider">
                    {project.code}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded bg-white/15 px-2.5 py-1 font-mono text-[11px] backdrop-blur-xs">
                    <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
                    {project.images.length} Sheets &amp; Views
                  </span>
                </div>
              </button>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#D95D24]">
                    <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                    {project.category}
                  </span>
                  <span className="font-mono text-xs text-[#5A6475]">{project.buildingType}</span>
                </div>

                <h2 className="mt-2 font-display text-xl font-bold text-[#0F223D]">
                  {project.title}
                </h2>
                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#5A6475]">
                  {project.overview}
                </p>

                <div className="mt-6 flex items-center justify-between border-t border-[#E2E4E9] pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.softwareUsed.map((sw) => (
                      <span
                        key={sw}
                        className="rounded bg-[#F7F6F2] px-2.5 py-1 font-mono text-[11px] font-medium text-[#0F223D]"
                      >
                        {sw}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F223D] transition-colors hover:text-[#D95D24] cursor-pointer"
                  >
                    Inspect Project
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedProject && (
        <Suspense fallback={null}>
          <ProjectDetailModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        </Suspense>
      )}
    </section>
  );
}
