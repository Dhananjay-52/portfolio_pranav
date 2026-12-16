export interface DocumentItem {
  id: string;
  title: string;
  category: 'Resume & CV' | 'Training Certificate';
  description: string;
  fileName: string;
  filePath: string;
  fileSize: string;
  issuedBy?: string;
}

export const portfolioDocuments: DocumentItem[] = [
  {
    id: 'resume-pdf',
    title: 'Professional Resume — Pranav Dnyaneshwar Thete',
    category: 'Resume & CV',
    description:
      'Concise industry-focused resume summarizing Civil Engineering education, BIM software proficiency, project models, and internship experience.',
    fileName: 'Pranav_Thete_Resume.pdf',
    filePath: '/documents/Pranav_Thete_Resume.pdf',
    fileSize: '216 KB',
  },
  {
    id: 'cv-pdf',
    title: 'Curriculum Vitae (CV) — Pranav Dnyaneshwar Thete',
    category: 'Resume & CV',
    description:
      'Detailed curriculum vitae covering academic background, technical BIM/CAD training, and project deliverables.',
    fileName: 'Pranav_Thete_CV.pdf',
    filePath: '/documents/Pranav_Thete_CV.pdf',
    fileSize: '86 KB',
  },
  {
    id: 'cert-master-diploma',
    title: 'Master Diploma in Civil CAD',
    category: 'Training Certificate',
    description:
      'Official training diploma from CADDESK, Ameerpet, Hyderabad (August–November 2026) covering Revit Architecture, Revit Structure, Navisworks, and CAD workflows.',
    fileName: 'Master_Diploma_in_Civil_CAD.pdf',
    filePath: '/documents/Master_Diploma_in_Civil_CAD.pdf',
    fileSize: '1.75 MB',
    issuedBy: 'CADDESK, Hyderabad',
  },
  {
    id: 'cert-revit-structure',
    title: 'Autodesk Revit Structure Certificate',
    category: 'Training Certificate',
    description:
      'Verified certification for structural BIM modelling, framing, foundations, and reinforcement detailing in Autodesk Revit Structure.',
    fileName: 'Autodesk_Revit_Structure_Certificate.pdf',
    filePath: '/documents/Autodesk_Revit_Structure_Certificate.pdf',
    fileSize: '1.47 MB',
    issuedBy: 'Autodesk / CADDESK Training',
  },
];
