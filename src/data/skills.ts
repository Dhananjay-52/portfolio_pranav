export interface SkillCategory {
  id: string;
  code: string;
  title: string;
  primaryTool: string;
  summary: string;
  capabilities: string[];
  tools: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'bim-architecture',
    code: '01 / ARCHITECTURE',
    title: 'Architectural BIM Modelling',
    primaryTool: 'Autodesk Revit Architecture',
    summary:
      'I build 3D building models and generate complete floor plans, elevations, sections, and sheet layouts ready for construction.',
    capabilities: [
      '3D building modelling (walls, doors, windows, stairs, roofs)',
      'Detailed floor plans and site layouts',
      'North, South, East, West elevations and building sections',
      'Automated door, window, and room schedules',
    ],
    tools: ['Autodesk Revit Architecture'],
  },
  {
    id: 'bim-structure',
    code: '02 / STRUCTURE',
    title: 'Structural BIM & Rebar Detailing',
    primaryTool: 'Autodesk Revit Structure',
    summary:
      'I model load-bearing structural elements—footings, columns, beams, slabs, and reinforcement—aligned with the architectural design.',
    capabilities: [
      'RCC structural framing (footings, plinth beams, columns, slabs)',
      '3D rebar modelling and reinforcement detailing sheets',
      'Structural plan and elevation drawings (S-series sheets)',
      'Structural steel component modelling',
    ],
    tools: ['Autodesk Revit Structure'],
  },
  {
    id: 'bim-coordination',
    code: '03 / COORDINATION',
    title: 'Model Coordination & Clash Checking',
    primaryTool: 'Autodesk Navisworks',
    summary:
      'I combine architectural and structural models to spot design conflicts early before work begins on site.',
    capabilities: [
      'Merging multi-discipline 3D models into one review file',
      'Running clash detection between structural and architectural elements',
      'Model walkthroughs, measurements, and visual issue markups',
      'Supporting smoother coordination across project teams',
    ],
    tools: ['Autodesk Navisworks'],
  },
  {
    id: 'additional-software',
    code: '04 / SUPPORTING TOOLS',
    title: 'CAD Drafting, 3D Massing & Analysis',
    primaryTool: 'Multi-Software Workflow',
    summary:
      'Supporting tools I use for 2D CAD drafting, quick 3D concept presentations, structural analysis, steel detailing, and quantity sheets.',
    capabilities: [
      '2D CAD drafting and working drawings (AutoCAD)',
      'Fast 3D concept models and client visuals (SketchUp)',
      'Exposure to MEP modelling, structural analysis, and steel detailing',
      'Quantity take-offs and material schedules (MS Excel)',
    ],
    tools: [
      'AutoCAD',
      'SketchUp',
      'Revit MEP',
      'STAAD.Pro',
      'Tekla Structures',
      'MS Excel',
    ],
  },
];
