import type { CertificateItem } from '../data/certificates';
import { PdfViewerModal } from './PdfViewerModal';

interface CertificateLightboxProps {
  certificate: CertificateItem | null;
  onClose: () => void;
}

export function CertificateLightbox({ certificate, onClose }: CertificateLightboxProps) {
  return (
    <PdfViewerModal
      title={certificate?.title ?? null}
      subtitle={
        certificate
          ? `${certificate.organization}${certificate.location ? ` (${certificate.location})` : ''} • ${certificate.completionDate}`
          : undefined
      }
      pdfUrl={certificate?.pdfUrl ?? null}
      fileName={certificate?.fileName}
      onClose={onClose}
    />
  );
}
