import { useState, useEffect, lazy, Suspense } from 'react';
import { FileText, Download, Eye, Award, ExternalLink } from 'lucide-react';
import { portfolioDocuments, type DocumentItem } from '../data/documents';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const PdfViewerModal = lazy(() =>
  import('../components/PdfViewerModal').then((m) => ({ default: m.PdfViewerModal }))
);

export function ResumePage() {
  const [activeDoc, setActiveDoc] = useState<DocumentItem | null>(null);

  useDocumentTitle(
    'Resume & Certificates | Pranav Dnyaneshwar Thete — BIM & Civil Portfolio',
    'View and download Pranav Dnyaneshwar Thete Resume, Curriculum Vitae (CV), and verified CAD/BIM training certificates.'
  );

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  const resumeDocs = portfolioDocuments.filter((d) => d.category === 'Resume & CV');
  const certDocs = portfolioDocuments.filter((d) => d.category === 'Training Certificate');

  return (
    <section className="bg-[#F7F6F2] py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="border-b border-[#E2E4E9] pb-8">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#D95D24]">
            Career Profile &amp; Credentials
          </span>
          <h1 className="mt-2 font-display text-3xl font-bold text-[#0F223D] sm:text-4xl">
            Resume, CV &amp; Certificates
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#5A6475] sm:text-base">
            Preview or download my Resume, Curriculum Vitae, and verified BIM/CAD training certificates in PDF format.
          </p>
        </div>

        {/* Resume & CV */}
        <div className="mt-10">
          <h2 className="font-display text-xl font-bold text-[#0F223D]">
            Resume &amp; Curriculum Vitae
          </h2>
          <div className="mt-4 grid gap-6 md:grid-cols-2">
            {resumeDocs.map((doc) => (
              <article
                key={doc.id}
                className="flex flex-col justify-between rounded-lg border border-[#E2E4E9] bg-white p-6"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded bg-[#0F223D] text-white">
                        <FileText className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#D95D24]">
                          {doc.category}
                        </span>
                        <h3 className="font-display text-lg font-bold text-[#0F223D]">
                          {doc.title}
                        </h3>
                      </div>
                    </div>
                    <span className="shrink-0 rounded border border-[#E2E4E9] bg-[#F7F6F2] px-2.5 py-1 font-mono text-[11px] text-[#5A6475]">
                      {doc.fileSize}
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#5A6475]">
                    {doc.description}
                  </p>
                  <p className="mt-2 font-mono text-[11px] text-[#5A6475]">
                    File: <span className="text-[#0F223D]">{doc.fileName}</span>
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2.5 border-t border-[#E2E4E9] pt-4">
                  <button
                    type="button"
                    onClick={() => setActiveDoc(doc)}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded border border-[#0F223D]/25 bg-white px-4 py-2.5 text-xs font-semibold text-[#0F223D] transition-colors hover:bg-[#0F223D] hover:text-white cursor-pointer"
                  >
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    View PDF
                  </button>
                  <a
                    href={doc.filePath}
                    download={doc.fileName}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded bg-[#D95D24] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#B84A18]"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    Download
                  </a>
                  <a
                    href={doc.filePath}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open ${doc.title} in new tab`}
                    className="inline-flex items-center justify-center rounded border border-[#E2E4E9] bg-[#F7F6F2] px-3 py-2.5 text-[#0F223D] transition-colors hover:border-[#0F223D]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Training Certificates */}
        <div className="mt-12">
          <h2 className="font-display text-xl font-bold text-[#0F223D]">
            Verified Training Certificates
          </h2>
          <div className="mt-4 grid gap-6 md:grid-cols-2">
            {certDocs.map((doc) => (
              <article
                key={doc.id}
                className="flex flex-col justify-between rounded-lg border border-[#E2E4E9] bg-white p-6"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded bg-[#0F223D] text-white">
                        <Award className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#D95D24]">
                          {doc.issuedBy || doc.category}
                        </span>
                        <h3 className="font-display text-lg font-bold text-[#0F223D]">
                          {doc.title}
                        </h3>
                      </div>
                    </div>
                    <span className="shrink-0 rounded border border-[#E2E4E9] bg-[#F7F6F2] px-2.5 py-1 font-mono text-[11px] text-[#5A6475]">
                      {doc.fileSize}
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#5A6475]">
                    {doc.description}
                  </p>
                  <p className="mt-2 font-mono text-[11px] text-[#5A6475]">
                    File: <span className="text-[#0F223D]">{doc.fileName}</span>
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2.5 border-t border-[#E2E4E9] pt-4">
                  <button
                    type="button"
                    onClick={() => setActiveDoc(doc)}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded border border-[#0F223D]/25 bg-white px-4 py-2.5 text-xs font-semibold text-[#0F223D] transition-colors hover:bg-[#0F223D] hover:text-white cursor-pointer"
                  >
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    View Certificate
                  </button>
                  <a
                    href={doc.filePath}
                    download={doc.fileName}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded bg-[#D95D24] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#B84A18]"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    Download PDF
                  </a>
                  <a
                    href={doc.filePath}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open ${doc.title} in new tab`}
                    className="inline-flex items-center justify-center rounded border border-[#E2E4E9] bg-[#F7F6F2] px-3 py-2.5 text-[#0F223D] transition-colors hover:border-[#0F223D]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {activeDoc && (
        <Suspense fallback={null}>
          <PdfViewerModal
            title={activeDoc.title}
            subtitle={`${activeDoc.category} • ${activeDoc.fileSize}`}
            pdfUrl={activeDoc.filePath}
            fileName={activeDoc.fileName}
            onClose={() => setActiveDoc(null)}
          />
        </Suspense>
      )}
    </section>
  );
}
