import { useEffect, useRef, useState } from 'react';
import { X, Maximize2, Layers, FileSpreadsheet, CheckCircle2, Info } from 'lucide-react';
import type { ProjectItem, ImageGroupType } from '../data/projects';
import { ImageLightbox } from './ImageLightbox';
import { OptimizedImage } from './OptimizedImage';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [activeGroup, setActiveGroup] = useState<'All' | ImageGroupType>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    setActiveGroup('All');
    setLightboxIndex(null);
  }, [project?.id]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [project]);

  const groups: ('All' | ImageGroupType)[] = project
    ? ['All', ...Array.from(new Set(project.images.map((img) => img.group)))]
    : ['All'];

  const filteredImages = project
    ? activeGroup === 'All'
      ? project.images
      : project.images.filter((img) => img.group === activeGroup)
    : [];

  return (
    <>
      <dialog
        ref={dialogRef}
        closedby="any"
        aria-labelledby="project-modal-title"
        onClose={onClose}
        onClick={(e) => {
          if (e.target === dialogRef.current) onClose();
        }}
        className="w-[95vw] max-w-6xl max-h-[90dvh] rounded-lg border border-[#E2E4E9] bg-[#F7F6F2] p-0 text-[#181B20] shadow-2xl"
      >
        {project && (
          <div className="flex max-h-[90dvh] flex-col">
            {/* Sticky Modal Header */}
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-[#E2E4E9] bg-white px-5 py-4 sm:px-8">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#D95D24]">
                    {project.code}
                  </span>
                  <span className="rounded bg-[#0F223D]/10 px-2 py-0.5 font-mono text-[11px] font-medium text-[#0F223D]">
                    {project.category}
                  </span>
                  <span className="font-mono text-[11px] text-[#5A6475]">
                    {project.buildingType}
                  </span>
                </div>
                <h1 id="project-modal-title" className="mt-1 font-display text-xl font-bold text-[#0F223D] sm:text-2xl">
                  {project.title}
                </h1>
              </div>

              <button
                type="button"
                autoFocus
                onClick={onClose}
                aria-label="Close project details"
                className="rounded border border-[#E2E4E9] bg-[#F7F6F2] p-2 text-[#0F223D] transition-colors hover:bg-[#0F223D] hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="overflow-y-auto px-5 py-6 sm:px-8 sm:py-8">
              <div className="grid gap-6 lg:grid-cols-12">
                <div className="space-y-5 lg:col-span-7">
                  <div>
                    <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#5A6475]">
                      Project Overview
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#181B20]/90 sm:text-base">
                      {project.overview}
                    </p>
                  </div>

                  <div>
                    <h2 className="flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#5A6475]">
                      <Layers className="h-3.5 w-3.5 text-[#D95D24]" aria-hidden="true" />
                      Modelling Scope
                    </h2>
                    <ul className="mt-2.5 space-y-2">
                      {project.modellingScope.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-[#181B20]/85">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D95D24]" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="space-y-4 lg:col-span-5">
                  <div className="rounded-lg border border-[#E2E4E9] bg-white p-4">
                    <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#5A6475]">
                      Software Used
                    </h2>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {project.softwareUsed.map((sw) => (
                        <span
                          key={sw}
                          className="rounded border border-[#0F223D]/20 bg-[#0F223D]/5 px-2.5 py-1 font-mono text-xs font-semibold text-[#0F223D]"
                        >
                          {sw}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-lg border border-[#E2E4E9] bg-white p-4">
                    <h2 className="flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#5A6475]">
                      <FileSpreadsheet className="h-3.5 w-3.5 text-[#D95D24]" aria-hidden="true" />
                      Drawings &amp; Sheet Package
                    </h2>
                    <ul className="mt-2.5 space-y-1.5 text-xs text-[#181B20]/85">
                      {project.drawingsAndDocs.map((doc, idx) => (
                        <li key={idx} className="font-mono">
                          &bull; {doc}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {project.technicalObservations.length > 0 && (
                    <div className="rounded-lg border border-[#D95D24]/25 bg-[#D95D24]/5 p-4">
                      <h2 className="flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#D95D24]">
                        <Info className="h-3.5 w-3.5" aria-hidden="true" />
                        Technical Observations
                      </h2>
                      <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-[#181B20]/85">
                        {project.technicalObservations.map((obs, idx) => (
                          <li key={idx}>{obs}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>

              {/* Project Image Gallery (Optimized Thumbnails; Lightbox loads Full-Res) */}
              <div className="mt-8 border-t border-[#E2E4E9] pt-6">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h2 className="font-display text-lg font-bold text-[#0F223D]">
                      Project Drawings &amp; 3D Views ({filteredImages.length})
                    </h2>
                    <p className="text-xs text-[#5A6475]">
                      Optimized thumbnails shown below. Click any sheet or view to load full-resolution inspection.
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {groups.map((grp) => (
                      <button
                        key={grp}
                        type="button"
                        onClick={() => setActiveGroup(grp)}
                        className={`rounded px-3 py-1.5 font-mono text-xs font-medium transition-colors cursor-pointer ${
                          activeGroup === grp
                            ? 'bg-[#0F223D] text-white'
                            : 'border border-[#E2E4E9] bg-white text-[#5A6475] hover:border-[#0F223D]/40 hover:text-[#0F223D]'
                        }`}
                      >
                        {grp}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {filteredImages.map((img, idx) => (
                    <button
                      key={img.src + idx}
                      type="button"
                      onClick={() => setLightboxIndex(idx)}
                      className="group overflow-hidden rounded-lg border border-[#E2E4E9] bg-white text-left transition-all hover:border-[#D95D24] hover:shadow-md cursor-pointer"
                    >
                      <div className="relative aspect-[4/3] overflow-hidden bg-[#F7F6F2]">
                        <OptimizedImage
                          src={img.src}
                          alt={`${project.title} - ${img.caption}`}
                          width={640}
                          height={480}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                        <span className="absolute right-2.5 top-2.5 flex h-8 w-8 items-center justify-center rounded bg-[#0F223D]/80 text-white opacity-0 transition-opacity group-hover:opacity-100">
                          <Maximize2 className="h-4 w-4" aria-hidden="true" />
                        </span>
                      </div>
                      <div className="p-3">
                        <span className="font-mono text-[10px] uppercase tracking-wider text-[#D95D24]">
                          {img.group}
                        </span>
                        <p className="mt-0.5 line-clamp-1 text-sm font-medium text-[#0F223D]">
                          {img.caption}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </dialog>

      {project && (
        <ImageLightbox
          images={filteredImages}
          activeIndex={lightboxIndex}
          projectTitle={project.title}
          onClose={() => setLightboxIndex(null)}
          onChangeIndex={setLightboxIndex}
        />
      )}
    </>
  );
}
