export interface CertificateItem {
  id: string;
  title: string;
  organization: string;
  location?: string;
  completionDate: string;
  credentialType: string;
  summary: string;
  pdfUrl: string;
  fileName: string;
  fileSizeLabel: string;
}

export const certificates: CertificateItem[] = [
  {
    id: 'caddesk-master-diploma',
    title: 'Master Diploma in Civil CAD',
    organization: 'CADDESK',
    location: 'Ameerpet, Hyderabad',
    completionDate: 'August – November 2026',
    credentialType: 'Comprehensive BIM & CAD Program',
    summary:
      'Hands-on training covering Autodesk Revit Architecture, Revit Structure, Navisworks coordination, AutoCAD drafting, and multi-storey building documentation.',
    pdfUrl: '/documents/Master_Diploma_in_Civil_CAD.pdf',
    fileName: 'Master_Diploma_in_Civil_CAD.pdf',
    fileSizeLabel: '1.75 MB PDF',
  },
  {
    id: 'autodesk-revit-structure',
    title: 'Autodesk Revit Structure Certificate',
    organization: 'Autodesk / CADDESK Training',
    completionDate: '2026',
    credentialType: 'Structural BIM Certification',
    summary:
      'Focused on structural BIM modelling including footings, plinth beams, columns, slabs, reinforcement detailing, and structural drawing sheet production.',
    pdfUrl: '/documents/Autodesk_Revit_Structure_Certificate.pdf',
    fileName: 'Autodesk_Revit_Structure_Certificate.pdf',
    fileSizeLabel: '1.47 MB PDF',
  },
];
