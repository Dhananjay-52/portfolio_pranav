import { useState } from 'react';
import { Award, Eye, Download } from 'lucide-react';
import { certificates, type CertificateItem } from '../data/certificates';
import { CertificateLightbox } from './CertificateLightbox';

export function CertificationsSection() {
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null);

  return (
    <section id="certifications" className="border-b border-[#E2E4E9] bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#D95D24]">
            05 / Verified Credentials
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-[#0F223D] sm:text-4xl">
            Certifications
          </h2>
          <p className="mt-2 text-sm text-[#5A6475]">
            Official CAD and BIM training certificates. Preview inline or download the verified PDF credential.
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {certificates.map((cert) => (
            <article
              key={cert.id}
              className="flex flex-col justify-between overflow-hidden rounded-lg border border-[#E2E4E9] bg-[#F7F6F2]/60 transition-all hover:border-[#0F223D]/40 hover:bg-white hover:shadow-md"
            >
              <div className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded bg-[#0F223D] text-white">
                      <Award className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#D95D24]">
                        {cert.credentialType}
                      </span>
                      <h3 className="font-display text-lg font-bold text-[#0F223D]">
                        {cert.title}
                      </h3>
                    </div>
                  </div>
                  <span className="shrink-0 rounded border border-[#E2E4E9] bg-white px-2.5 py-1 font-mono text-[11px] text-[#5A6475]">
                    {cert.fileSizeLabel}
                  </span>
                </div>

                <p className="mt-3 text-sm font-semibold text-[#181B20]/85">
                  {cert.organization}
                  {cert.location ? ` — ${cert.location}` : ''}
                </p>
                <p className="mt-0.5 font-mono text-xs text-[#5A6475]">
                  {cert.completionDate}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#5A6475]">
                  {cert.summary}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 border-t border-[#E2E4E9] bg-white px-6 py-3.5">
                <button
                  type="button"
                  onClick={() => setSelectedCert(cert)}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded border border-[#0F223D]/25 bg-white px-4 py-2 text-xs font-semibold text-[#0F223D] transition-colors hover:bg-[#0F223D] hover:text-white cursor-pointer"
                >
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  View Certificate
                </button>
                <a
                  href={cert.pdfUrl}
                  download={cert.fileName}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded bg-[#D95D24] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#B84A18]"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  Download Certificate
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>

      <CertificateLightbox
        certificate={selectedCert}
        onClose={() => setSelectedCert(null)}
      />
    </section>
  );
}
