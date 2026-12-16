export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  scoreLabel?: string;
  scoreValue?: string;
  highlights: string[];
}

export const personalInfo = {
  name: 'Pranav Dnyaneshwar Thete',
  shortName: 'Pranav Thete',
  designation: 'Civil Engineer | BIM Modeller',
  tagline: 'Transforming architectural and structural concepts into coordinated digital building models.',
  careerObjective:
    'Seeking an opportunity as a BIM Civil Engineer / BIM Modeller where I can apply structural modelling, BIM tools, and construction documentation knowledge.',
  longTermGoal: 'Become a BIM Coordinator.',
  aboutParagraphs: [
    'I completed my B.Tech in Civil Engineering in 2026 from K. K. Wagh College, Nashik, with a CGPA of 7.57. My interest in how digital workflows improve construction delivery led me to complete a Master Diploma in Civil CAD at CADDESK in Ameerpet, Hyderabad.',
    'My core technical strengths lie in Autodesk Revit Architecture, Revit Structure, and Navisworks—building coordinated 3D models, generating construction-ready drawing sheets, and reviewing models for interdisciplinary clashes. I also work with AutoCAD, SketchUp, Revit MEP, STAAD.Pro, Tekla Structures, and MS Excel.',
    'Through hands-on training and industry internships, I have developed architectural and structural BIM models for 2BHK and 3BHK residences, a G+7 apartment building, and a G+3 dormitory, alongside practical exposure to structural steel fabrication quality inspection.'
  ],
  contact: {
    email: 'p4anav04@gmail.com',
    mobile: '+91 7447702045',
    mobileHref: 'tel:+917447702045',
    location: 'Nashik, Maharashtra / Hyderabad, India',
    linkedinUrl: null as string | null, // Add your LinkedIn profile URL here when ready
    googleSitesUrl: 'https://sites.google.com/view/p4anavthete/',
  },
  resume: {
    hasLocalPdf: true,
    pdfPath: '/documents/Pranav_Thete_Resume.pdf',
    pdfFileName: 'Pranav_Thete_Resume.pdf',
    cvPath: '/documents/Pranav_Thete_CV.pdf',
    cvFileName: 'Pranav_Thete_CV.pdf',
    googleSitesResumeUrl: 'https://sites.google.com/view/p4anavthete/resume',
  },
  education: [
    {
      degree: 'B.Tech in Civil Engineering',
      institution: 'K. K. Wagh College of Engineering',
      location: 'Nashik, Maharashtra',
      period: 'Graduated 2026',
      scoreLabel: 'CGPA',
      scoreValue: '7.57',
      highlights: [
        'Core civil engineering foundation in structural mechanics, construction materials, and building planning.',
        'Applied CAD and BIM workflows to residential and multi-storey building projects.'
      ],
    },
    {
      degree: 'Master Diploma in Civil CAD',
      institution: 'CADDESK',
      location: 'Ameerpet, Hyderabad',
      period: 'August – November 2026',
      highlights: [
        'Intensive BIM & CAD training across Revit Architecture, Revit Structure, Navisworks, AutoCAD, and structural tools.',
        'Completed full-cycle modelling and sheet documentation for 2BHK, 3BHK, G+3 Dormitory, and G+7 Apartment projects.'
      ],
    },
  ] as EducationItem[],
};
