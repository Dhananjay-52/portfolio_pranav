import { useEffect, useRef } from 'react';
import { X, Download, ExternalLink } from 'lucide-react';

interface PdfViewerModalProps {
  title: string | null;
  subtitle?: string;
  pdfUrl: string | null;
  fileName?: string;
  onClose: () => void;
}

export function PdfViewerModal({
  title,
  subtitle,
  pdfUrl,
  fileName,
  onClose,
}: PdfViewerModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (pdfUrl) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [pdfUrl]);

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="pdf-viewer-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      className="w-[95vw] max-w-5xl h-[90dvh] rounded-lg border border-[#E2E4E9] bg-[#F7F6F2] p-0 text-[#181B20] shadow-2xl"
    >
      {pdfUrl && title && (
        <div className="flex h-full flex-col">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E4E9] bg-white px-5 py-3.5 sm:px-6">
            <div>
              <h1 id="pdf-viewer-title" className="font-display text-base font-bold text-[#0F223D] sm:text-lg">
                {title}
              </h1>
              {subtitle && (
                <p className="font-mono text-[11px] text-[#5A6475]">{subtitle}</p>
              )}
            </div>

            <div className="flex items-center gap-2">
              <a
                href={pdfUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded border border-[#0F223D]/20 bg-white px-3 py-1.5 text-xs font-semibold text-[#0F223D] transition-colors hover:bg-[#0F223D]/5"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                Open Tab
              </a>
              <a
                href={pdfUrl}
                download={fileName || true}
                className="inline-flex items-center gap-1.5 rounded bg-[#D95D24] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#B84A18]"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                Download PDF
              </a>
              <button
                type="button"
                autoFocus
                onClick={onClose}
                aria-label="Close PDF viewer"
                className="rounded border border-[#E2E4E9] bg-[#F7F6F2] p-1.5 text-[#0F223D] transition-colors hover:bg-[#0F223D] hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div className="flex-1 bg-[#181B20]/90 p-2 sm:p-4">
            <iframe
              src={`${pdfUrl}#view=FitH`}
              title={title}
              className="h-full w-full rounded bg-white"
            />
          </div>
        </div>
      )}
    </dialog>
  );
}
