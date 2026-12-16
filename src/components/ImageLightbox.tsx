import { useEffect, useRef } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import type { ProjectImage } from '../data/projects';

interface ImageLightboxProps {
  images: ProjectImage[];
  activeIndex: number | null;
  projectTitle: string;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function ImageLightbox({
  images,
  activeIndex,
  projectTitle,
  onClose,
  onChangeIndex,
}: ImageLightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeIndex !== null) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [activeIndex]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        onChangeIndex((activeIndex - 1 + images.length) % images.length);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        onChangeIndex((activeIndex + 1) % images.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, images.length, onChangeIndex]);

  const current = activeIndex !== null ? images[activeIndex] : null;

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="lightbox-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      className="w-[95vw] max-w-6xl rounded-lg border border-[#E2E4E9] bg-[#0F223D] p-0 text-white shadow-2xl"
    >
      {current && activeIndex !== null && (
        <div className="flex flex-col">
          <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 sm:px-6">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#D95D24]">
                {projectTitle} &bull; {current.group}
              </p>
              <h1 id="lightbox-title" className="font-display text-sm font-semibold text-white sm:text-base">
                {current.caption}
              </h1>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-white/70">
                {activeIndex + 1} / {images.length}
              </span>
              <button
                type="button"
                autoFocus
                onClick={onClose}
                aria-label="Close image viewer"
                className="rounded border border-white/20 bg-white/10 p-1.5 text-white transition-colors hover:bg-[#D95D24] hover:border-[#D95D24] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div className="relative flex max-h-[75dvh] min-h-[45dvh] items-center justify-center bg-[#0A1628] p-2 sm:p-6">
            <img
              src={current.src}
              alt={`${projectTitle} - ${current.caption}`}
              className="max-h-[70dvh] w-auto max-w-full rounded object-contain"
            />

            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => onChangeIndex((activeIndex - 1 + images.length) % images.length)}
                  aria-label="Previous drawing"
                  className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-white/20 bg-[#0F223D]/85 p-2.5 text-white transition-colors hover:bg-[#D95D24] cursor-pointer"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => onChangeIndex((activeIndex + 1) % images.length)}
                  aria-label="Next drawing"
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-white/20 bg-[#0F223D]/85 p-2.5 text-white transition-colors hover:bg-[#D95D24] cursor-pointer"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}
