export interface ExperienceItem {
  id: string;
  company: string;
  designation: string;
  type: string;
  period: string;
  dateVerificationNote?: string;
  focusTools: string[];
  responsibilities: string[];
}

export const experiences: ExperienceItem[] = [
  {
    id: 'suraj-sim-techno',
    company: 'Suraj Sim Techno Works Pvt. Ltd.',
    designation: 'Trainee Quality Engineer',
    type: 'Industrial / Quality Engineering',
    period: 'Verify exact dates from resume PDF',
    dateVerificationNote:
      'Dates were not accessible from the Google Sites Drive embed; update period in src/data/experience.ts once verified against the PDF resume.',
    focusTools: ['Fabrication Drawings', 'Structural Steel', 'QA/QC Inspection', 'Quantity Estimation'],
    responsibilities: [
      'Studied fabrication, assembly, and connection drawings for structural steel components.',
      'Understood structural steel components and fabrication specifications.',
      'Gained shop-floor exposure to CNC plasma cutting, drilling, welding, fit-up, grinding, finishing, and painting.',
      'Performed quality inspections of fabricated structural components.',
      'Conducted dimensional verification and material inspection against tolerances.',
      'Assisted in steel quantity estimation and quality documentation.',
    ],
  },
  {
    id: 'raut-construction',
    company: 'Raut Construction Techworld',
    designation: 'Drafting / Design Intern',
    type: 'Architectural Drafting & 3D Modelling',
    period: 'Verify exact dates from resume PDF',
    dateVerificationNote:
      'Dates were not accessible from the Google Sites Drive embed; confirm whether internship dates overlap with academic or training periods.',
    focusTools: ['SketchUp', '2D Layouts', '3D Modelling', 'Presentation Drawings'],
    responsibilities: [
      'Developed 2D architectural layouts and 3D building models using SketchUp.',
      'Prepared residential floor plans, sections, elevations, and staircase layouts.',
      'Created architectural elements including walls, doors, windows, slabs, roofs, and beams.',
      'Prepared presentation drawings and project documentation.',
    ],
  },
];
