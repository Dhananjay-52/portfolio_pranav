export type ProjectCategory = 'BIM Architecture' | 'BIM Structure';

export type ImageGroupType = '3D Views' | 'Floor Plans' | 'Elevations & Sections' | 'Drawing Sheets' | 'Structural Plans';

export interface ProjectImage {
  src: string;
  caption: string;
  group: ImageGroupType;
}

export interface ProjectItem {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  buildingType: string;
  overview: string;
  softwareUsed: string[];
  modellingScope: string[];
  drawingsAndDocs: string[];
  technicalObservations: string[];
  coverImage: string;
  images: ProjectImage[];
}

export function getThumbSources(originalPath: string) {
  const thumbBase = originalPath
    .replace(/^\/projects\//, '/projects-thumb/')
    .replace(/\.[^.]+$/, '');
  return {
    avif: `${thumbBase}.avif`,
    webp: `${thumbBase}.webp`,
    fallback: originalPath,
  };
}

export const projects: ProjectItem[] = [
  {
    id: 'dormitory-arch',
    code: 'PRJ-01 / ARCH',
    title: 'The Dormitory — G+3 Institutional Building',
    subtitle: 'Architectural BIM Model & Multi-Sheet Documentation',
    category: 'BIM Architecture',
    buildingType: 'G+3 Institutional Dormitory',
    overview:
      'Complete architectural BIM model for a G+3 institutional dormitory facility, encompassing exterior massing, interior functional spaces (dining hall, office, typical dormitory rooms), and coordinated construction documentation sheets.',
    softwareUsed: ['Autodesk Revit Architecture'],
    modellingScope: [
      'Multi-level G+3 architectural building model with exterior facade and roof elements',
      'Interior space planning including dining area, administrative office, and typical room layouts',
      'Parametric door and window families with automated tag numbering',
      'Sectional cuts and multi-angle 3D perspective views for design review',
    ],
    drawingsAndDocs: [
      'Sheet A101 — Floor Plans',
      'Sheet A102 — Side Views & Elevations',
      'Sheet A103 — 3D & Section View',
      'Sheet A105 — Door Schedule & Layout',
      'Sheet A106 — Window Schedule',
    ],
    technicalObservations: [
      'Automated door and window schedules linked directly to model instances ensure quantity consistency across sheets.',
      'Dedicated interior camera views validate circulation clarity in dining, office, and typical room modules.',
    ],
    coverImage: '/projects/dormitory-arch/dormitory-plan---3d-view---3d-1.jpg',
    images: [
      { src: '/projects/dormitory-arch/dormitory-plan---3d-view---3d-1.jpg', caption: '3D Exterior Perspective View 1', group: '3D Views' },
      { src: '/projects/dormitory-arch/dormitory-plan---3d-view---3d-2.jpg', caption: '3D Front Elevation Perspective', group: '3D Views' },
      { src: '/projects/dormitory-arch/dormitory-plan---3d-view---3d-view-1.jpg', caption: '3D Building View', group: '3D Views' },
      { src: '/projects/dormitory-arch/dormitory-plan---3d-view---3d-view-2.jpg', caption: '3D Dining Hall Interior View', group: '3D Views' },
      { src: '/projects/dormitory-arch/dormitory-plan---3d-view---3d-view-3.jpg', caption: '3D Office Space Interior View', group: '3D Views' },
      { src: '/projects/dormitory-arch/dormitory-plan---3d-view---3d-view-4.jpg', caption: '3D Typical Room View A', group: '3D Views' },
      { src: '/projects/dormitory-arch/dormitory-plan---3d-view---3d-view-5.jpg', caption: '3D Typical Room View B', group: '3D Views' },
      { src: '/projects/dormitory-arch/dormitory-plan---3d-view---3d-view-6.jpg', caption: '3D Overall Massing View', group: '3D Views' },
      { src: '/projects/dormitory-arch/dormitory-plan---sheet---a101---plans.jpg', caption: 'Sheet A101 — Building Floor Plans', group: 'Drawing Sheets' },
      { src: '/projects/dormitory-arch/dormitory-plan---sheet---a102---side-views.jpg', caption: 'Sheet A102 — Side Elevations Sheet', group: 'Drawing Sheets' },
      { src: '/projects/dormitory-arch/dormitory-plan---sheet---a103---3d-and-section-view.jpg', caption: 'Sheet A103 — 3D & Section View', group: 'Drawing Sheets' },
      { src: '/projects/dormitory-arch/dormitory-plan---sheet---a105---door-schedule.jpg', caption: 'Sheet A105 — Door Schedule', group: 'Drawing Sheets' },
      { src: '/projects/dormitory-arch/dormitory-plan---sheet---a105---unnamed.jpg', caption: 'Sheet A105 — Supplementary Schedule', group: 'Drawing Sheets' },
      { src: '/projects/dormitory-arch/dormitory-plan---sheet---a106---window-schedule.jpg', caption: 'Sheet A106 — Window Schedule', group: 'Drawing Sheets' },
    ],
  },
  {
    id: 'vermont-arch',
    code: 'PRJ-02 / ARCH',
    title: 'The Vermont — G+7 Residential Apartment',
    subtitle: 'Multi-Storey 3BHK Apartment Architectural BIM Model',
    category: 'BIM Architecture',
    buildingType: 'G+7 Residential Apartment',
    overview:
      'Architectural BIM model for a G+7 multi-storey residential apartment building featuring 3BHK typical flat layouts, realistic four-directional elevations, sectional views, and organized apartment unit sheets.',
    softwareUsed: ['Autodesk Revit Architecture'],
    modellingScope: [
      'G+7 multi-storey residential tower massing and facade articulation',
      '6 distinct typical 3BHK flat unit layouts documented per floor plate',
      'Realistic East, West, North, and South elevation studies',
      'Vertical section cut showing floor-to-floor heights and circulation core',
    ],
    drawingsAndDocs: [
      'Sheet A101 — Overall Building Plan',
      'Sheet A102 — Typical Flat 01 Plan',
      'Sheet A103 — Typical Flat 02 Plan',
      'Sheet A104 — Typical Flat 03 Plan',
      'Sheet A105 — Typical Flat 04 Plan',
      'Sheet A106 — Typical Flat 05 Plan',
      'Sheet A107 — Typical Flat 06 Plan',
      'Realistic Elevations (E, W, N, S) & Section View',
    ],
    technicalObservations: [
      'Standardized unit-by-unit sheet breakdown (A102–A107) simplifies repetitive residential floor coordination.',
      'Realistic elevation and 3D section sheets verify balcony alignment and vertical shaft continuity across G+7 levels.',
    ],
    coverImage: '/projects/vermont-arch/vermont-3-bhk-architecture-plan---3d-view---3d-view-01.jpg',
    images: [
      { src: '/projects/vermont-arch/vermont-3-bhk-architecture-plan---3d-view---3d-view-01.jpg', caption: '3D Building Exterior View 01', group: '3D Views' },
      { src: '/projects/vermont-arch/vermont-3-bhk-architecture-plan---3d-view---3d-view-02.jpg', caption: '3D Building Exterior View 02', group: '3D Views' },
      { src: '/projects/vermont-arch/vermont-3-bhk-architecture-plan---3d-view---3d-view-03.jpg', caption: '3D View & Section Cut 03', group: '3D Views' },
      { src: '/projects/vermont-arch/vermont-3-bhk-architecture-plan---sheet---a101---building-plan.jpg', caption: 'Sheet A101 — Overall Building Plan', group: 'Drawing Sheets' },
      { src: '/projects/vermont-arch/vermont-3-bhk-architecture-plan---sheet---a102---plan---flat-01.jpg', caption: 'Sheet A102 — Typical Flat 01 Plan', group: 'Drawing Sheets' },
      { src: '/projects/vermont-arch/vermont-3-bhk-architecture-plan---sheet---a103---plan---flat-02.jpg', caption: 'Sheet A103 — Typical Flat 02 Plan', group: 'Drawing Sheets' },
      { src: '/projects/vermont-arch/vermont-3-bhk-architecture-plan---sheet---a104---plan---flat-03.jpg', caption: 'Sheet A104 — Typical Flat 03 Plan', group: 'Drawing Sheets' },
      { src: '/projects/vermont-arch/vermont-3-bhk-architecture-plan---sheet---a105---plan---flat-04.jpg', caption: 'Sheet A105 — Typical Flat 04 Plan', group: 'Drawing Sheets' },
      { src: '/projects/vermont-arch/vermont-3-bhk-architecture-plan---sheet---a106---plan---flat-05.jpg', caption: 'Sheet A106 — Typical Flat 05 Plan', group: 'Drawing Sheets' },
      { src: '/projects/vermont-arch/vermont-3-bhk-architecture-plan---sheet---a107---plan---flat-06.jpg', caption: 'Sheet A107 — Typical Flat 06 Plan', group: 'Drawing Sheets' },
      { src: '/projects/vermont-arch/vermont-3-bhk-architecture-plan.jpg', caption: 'Realistic Elevations (E, W, N, S) & Overview', group: 'Elevations & Sections' },
    ],
  },
  {
    id: '3bhk-arch',
    code: 'PRJ-03 / ARCH',
    title: '3BHK Residence — Architectural BIM Model',
    subtitle: 'Two-Storey Residential Architecture & Submission Drawings',
    category: 'BIM Architecture',
    buildingType: 'G+1 Residential Building (3BHK)',
    overview:
      'Detailed architectural BIM model for a two-storey 3BHK residential building, covering site layout, level-by-level floor plans from plinth to staircase head, four-sided elevations, 3D section cuts, and municipal submission sheets.',
    softwareUsed: ['Autodesk Revit Architecture'],
    modellingScope: [
      'Level-based parametric modelling: Site, Ground Level, Plinth, 1st Floor, Staircase Head, Top Slab',
      'Four-directional architectural elevations (North, South, East, West)',
      '3D exterior renders and cutaway 3D section views',
      'Submission drawing sheet compilation and element schedules',
    ],
    drawingsAndDocs: [
      'Sheet A100 — Submission Drawing',
      'Sheet A101 — 3D Elevations',
      'Sheet A102 — Component Schedules',
      'Floor Plans (Site, Ground, Plinth, 1st Floor, Staircase Head, Top Slab)',
      'N/S/E/W Elevations',
    ],
    technicalObservations: [
      'Explicit level datum hierarchy (Ground, Plinth, 1st Floor, Staircase Head, Top Slab) aligns directly with the companion 3BHK Structural BIM model.',
    ],
    coverImage: '/projects/3bhk-arch/3bhk-house---3d-view---3d--0.jpg',
    images: [
      { src: '/projects/3bhk-arch/3bhk-house---3d-view---3d--0.jpg', caption: '3D Exterior View 0', group: '3D Views' },
      { src: '/projects/3bhk-arch/3bhk-house---3d-view---3d--1.jpg', caption: '3D Exterior View 1', group: '3D Views' },
      { src: '/projects/3bhk-arch/3bhk-house---3d-view---3d--2.jpg', caption: '3D Section Cut View 2', group: '3D Views' },
      { src: '/projects/3bhk-arch/3bhk-house---3d-view---3d--3.jpg', caption: '3D Perspective View 3', group: '3D Views' },
      { src: '/projects/3bhk-arch/3bhk-house---floor-plan---site.jpg', caption: 'Site Plan', group: 'Floor Plans' },
      { src: '/projects/3bhk-arch/3bhk-house---floor-plan---ground-level-plan.jpg', caption: 'Ground Level Plan (Annotated)', group: 'Floor Plans' },
      { src: '/projects/3bhk-arch/3bhk-house---floor-plan---level-1-ground-level.jpg', caption: 'Level 1 — Ground Level', group: 'Floor Plans' },
      { src: '/projects/3bhk-arch/3bhk-house---floor-plan---level-2-plinth-level.jpg', caption: 'Level 2 — Plinth Level', group: 'Floor Plans' },
      { src: '/projects/3bhk-arch/3bhk-house---floor-plan---level-3-1st-floor.jpg', caption: 'Level 3 — 1st Floor Plan', group: 'Floor Plans' },
      { src: '/projects/3bhk-arch/3bhk-house---floor-plan---level-3-5-staircase-head.jpg', caption: 'Level 3.5 — Staircase Head', group: 'Floor Plans' },
      { src: '/projects/3bhk-arch/3bhk-house---floor-plan---level-4-top-slab.jpg', caption: 'Level 4 — Top Slab', group: 'Floor Plans' },
      { src: '/projects/3bhk-arch/3bhk-house---elevation---north.jpg', caption: 'North Elevation', group: 'Elevations & Sections' },
      { src: '/projects/3bhk-arch/3bhk-house---elevation---south.jpg', caption: 'South Elevation', group: 'Elevations & Sections' },
      { src: '/projects/3bhk-arch/3bhk-house---elevation---east.jpg', caption: 'East Elevation', group: 'Elevations & Sections' },
      { src: '/projects/3bhk-arch/3bhk-house---elevation---west.jpg', caption: 'West Elevation', group: 'Elevations & Sections' },
      { src: '/projects/3bhk-arch/3bhk-house---sheet---a100---submission-drawing.jpg', caption: 'Sheet A100 — Submission Drawing', group: 'Drawing Sheets' },
      { src: '/projects/3bhk-arch/3bhk-house---sheet---a101---3d-elevations.jpg', caption: 'Sheet A101 — 3D Elevations', group: 'Drawing Sheets' },
      { src: '/projects/3bhk-arch/3bhk-house---sheet---a102---schedules.jpg', caption: 'Sheet A102 — Schedules', group: 'Drawing Sheets' },
    ],
  },
  {
    id: '3bhk-structure',
    code: 'PRJ-04 / STRU',
    title: '3BHK Residence — Structural BIM & Rebar Detailing',
    subtitle: 'Foundation, Framing & Reinforcement Sheet Package',
    category: 'BIM Structure',
    buildingType: 'G+1 Residential Structure (3BHK)',
    overview:
      'Structural BIM model and reinforcement detailing package paired with the 3BHK Residence architectural model, covering isolated footings, plinth beams, columns, first-floor framing, and 3D rebar visualization.',
    softwareUsed: ['Autodesk Revit Structure'],
    modellingScope: [
      '3D structural framing model with isolated footings, columns, plinth beams, and floor beams',
      'Reinforcement (rebar) modelling for footings, columns, beams, and slabs',
      '3D structural views comparing concrete framing with and without rebar visibility',
      'Organized structural sheet set (S-1 through S-5) for construction reference',
    ],
    drawingsAndDocs: [
      'Sheet S-1 — 3D Structural Sheet (With & Without Rebar)',
      'Sheet S-2 — Footing Plan & Rebar Details',
      'Sheet S-3 — Ground Floor Plinth Beam & Column Details',
      'Sheet S-4 — 1st Floor Beam, Column & Slab Details',
      'Sheet S-5 — Consolidated Rebar Details Sheet',
    ],
    technicalObservations: [
      'Column grid and plinth levels are coordinated against the 3BHK architectural model to prevent structural-architectural offsets.',
    ],
    coverImage: '/projects/3bhk-structure/3bhk-house-structure---sheet---s-1---3d-sheet.jpg',
    images: [
      { src: '/projects/3bhk-structure/3bhk-house-structure---sheet---s-1---3d-sheet.jpg', caption: 'Sheet S-1 — 3D Structural View (With & Without Rebar)', group: 'Drawing Sheets' },
      { src: '/projects/3bhk-structure/3bhk-house-structure---sheet---s-2---footing-plan-sheet.jpg', caption: 'Sheet S-2 — Footing Plan & Rebar Details', group: 'Drawing Sheets' },
      { src: '/projects/3bhk-structure/3bhk-house-structure---sheet---s-3---pb-columns.jpg', caption: 'Sheet S-3 — Plinth Beam & Column Details', group: 'Drawing Sheets' },
      { src: '/projects/3bhk-structure/3bhk-house-structure---sheet---s-4---b-column.jpg', caption: 'Sheet S-4 — 1st Floor Beam, Column & Slab Details', group: 'Drawing Sheets' },
      { src: '/projects/3bhk-structure/3bhk-house-structure---sheet---s-5---rebar-sheet.jpg', caption: 'Sheet S-5 — Rebar Detailing Sheet', group: 'Drawing Sheets' },
    ],
  },
  {
    id: '2bhk-arch',
    code: 'PRJ-05 / ARCH',
    title: '2BHK Residence — Architectural BIM Model',
    subtitle: 'Residential Planning, Elevations, Sections & Schedules',
    category: 'BIM Architecture',
    buildingType: 'Residential Building (2BHK)',
    overview:
      'Architectural BIM project for a 2BHK residential house featuring multiple 3D visualization angles, realistic and annotated ground floor plans, site plan, cross-section, four-sided elevations, and submission drawing sheets.',
    softwareUsed: ['Autodesk Revit Architecture'],
    modellingScope: [
      'Complete 2BHK residential floor plan layout with furniture and spatial zoning',
      'Site plan, plinth level, ground floor, and roof/level 1 plans',
      'Cross-section view (Section 1) and four directional elevations (N, S, E, W)',
      'Submission drawing sheets and door/window/room schedules',
    ],
    drawingsAndDocs: [
      'Sheet A100 — Ground Floor Plan',
      'Sheet A101 — 3D View Sheet',
      'Sheet A102 — Submission Drawing',
      'Sheet 103 — Schedules',
      'Site, Plinth, Ground Floor & Level 1 Plans + Section 1',
    ],
    technicalObservations: [
      'Includes both technical annotated plans and realistic rendered floor plans for client-ready presentation.',
    ],
    coverImage: '/projects/2bhk-arch/2bhk-plan---3d-view---3d--1.jpg',
    images: [
      { src: '/projects/2bhk-arch/2bhk-plan---3d-view---3d--1.jpg', caption: '3D Exterior View 1', group: '3D Views' },
      { src: '/projects/2bhk-arch/2bhk-plan---3d-view---3d--2.jpg', caption: '3D Exterior View 2', group: '3D Views' },
      { src: '/projects/2bhk-arch/2bhk-plan---3d-view---3d--3.jpg', caption: '3D Exterior View 3', group: '3D Views' },
      { src: '/projects/2bhk-arch/12---3d-view---3d.jpg', caption: '3D Massing Overview', group: '3D Views' },
      { src: '/projects/2bhk-arch/2bhk-plan---floor-plan---ground-floor-plan.jpg', caption: 'Ground Floor Plan (Annotated)', group: 'Floor Plans' },
      { src: '/projects/2bhk-arch/2bhk-plan---floor-plan---ground-floor.jpg', caption: 'Realistic Ground Floor Plan', group: 'Floor Plans' },
      { src: '/projects/2bhk-arch/2bhk-plan---floor-plan---gf.jpg', caption: 'Ground Floor Working Plan', group: 'Floor Plans' },
      { src: '/projects/2bhk-arch/12---floor-plan---site-plan.jpg', caption: 'Site Plan', group: 'Floor Plans' },
      { src: '/projects/2bhk-arch/12---floor-plan---plinth.jpg', caption: 'Plinth Level Plan', group: 'Floor Plans' },
      { src: '/projects/2bhk-arch/12---floor-plan---level-1.jpg', caption: 'Level 1 Plan', group: 'Floor Plans' },
      { src: '/projects/2bhk-arch/12---section---section-1.jpg', caption: 'Section 1', group: 'Elevations & Sections' },
      { src: '/projects/2bhk-arch/12---elevation---north.jpg', caption: 'North Elevation', group: 'Elevations & Sections' },
      { src: '/projects/2bhk-arch/12---elevation---south.jpg', caption: 'South Elevation', group: 'Elevations & Sections' },
      { src: '/projects/2bhk-arch/12---elevation---east.jpg', caption: 'East Elevation', group: 'Elevations & Sections' },
      { src: '/projects/2bhk-arch/12---elevation---west.jpg', caption: 'West Elevation', group: 'Elevations & Sections' },
      { src: '/projects/2bhk-arch/12---sheet---a100---ground-floor.jpg', caption: 'Sheet A100 — Ground Floor', group: 'Drawing Sheets' },
      { src: '/projects/2bhk-arch/12---sheet---a101---3d.jpg', caption: 'Sheet A101 — 3D Views', group: 'Drawing Sheets' },
      { src: '/projects/2bhk-arch/12---sheet---a102---submission-drawing.jpg', caption: 'Sheet A102 — Submission Drawing', group: 'Drawing Sheets' },
      { src: '/projects/2bhk-arch/12---sheet---103---schedules.jpg', caption: 'Sheet 103 — Schedules', group: 'Drawing Sheets' },
      { src: '/projects/2bhk-arch/2bhk-plan.jpg', caption: '2BHK Presentation Plan', group: 'Floor Plans' },
      { src: '/projects/2bhk-arch/2bhk-pla2.jpg', caption: '2BHK Alternate Layout View', group: 'Floor Plans' },
      { src: '/projects/2bhk-arch/12---floor-plan---gf.jpg', caption: 'GF Plan View', group: 'Floor Plans' },
      { src: '/projects/2bhk-arch/12---floor-plan---ground-floor-plan.jpg', caption: 'Ground Floor Plan Layout', group: 'Floor Plans' },
      { src: '/projects/2bhk-arch/12---floor-plan---ground-floor.jpg', caption: 'Ground Floor Rendered Plan', group: 'Floor Plans' },
      { src: '/projects/2bhk-arch/12---floor-plan---site.jpg', caption: 'Site Boundary Plan', group: 'Floor Plans' },
    ],
  },
  {
    id: '2bhk-structure',
    code: 'PRJ-06 / STRU',
    title: '2BHK Residence — Structural BIM & Rebar Detailing',
    subtitle: 'Footing, Plinth, Roof Framing & 3D Reinforcement',
    category: 'BIM Structure',
    buildingType: 'Residential Structure (2BHK)',
    overview:
      'Companion structural BIM model for the 2BHK residential building, detailing isolated footings, plinth beam layout, ground floor columns, roof beam framing, roof slab reinforcement, and 3D rebar visualization.',
    softwareUsed: ['Autodesk Revit Structure'],
    modellingScope: [
      'Structural framing from Top of Footing through Plinth Beam, Ground Floor, Roof Beam, and Roof Slab',
      '3D structural rebar modelling for beams, columns, footings, and slab',
      'Four-directional structural elevation views (N, S, E, W)',
      'Dedicated structural drawing sheets S-1 through S-5',
    ],
    drawingsAndDocs: [
      'Sheet S-1 — Footing Plan',
      'Sheet S-2 — Plinth Beam Plan',
      'Sheet S-3 — Roof Beam Plan',
      'Sheet S-4 — Roof Slab Rebar Plan',
      'Sheet S-5 — 3D Structural Sheet',
      'Structural Plans (Top of Footing, Plinth Beam, GF, Roof Beam, Roof)',
    ],
    technicalObservations: [
      '3D rebar view verifies bar placement, stirrup spacing, and lap zones across beam-column junctions.',
    ],
    coverImage: '/projects/2bhk-structure/2bhk-plan---3d-view---3d-with-rebar.jpg',
    images: [
      { src: '/projects/2bhk-structure/2bhk-plan---3d-view---3d-with-rebar.jpg', caption: '3D Structure With Rebar Detailing', group: '3D Views' },
      { src: '/projects/2bhk-structure/2bhk-plan---3d-view---3d-view.jpg', caption: '3D Structural Framing View', group: '3D Views' },
      { src: '/projects/2bhk-structure/2bhk-plan---sheet---s-1---footing-plan.jpg', caption: 'Sheet S-1 — Footing Plan', group: 'Drawing Sheets' },
      { src: '/projects/2bhk-structure/2bhk-plan---sheet---s-2---plinth-plan.jpg', caption: 'Sheet S-2 — Plinth Beam Plan', group: 'Drawing Sheets' },
      { src: '/projects/2bhk-structure/2bhk-plan---sheet---s-3---roof-beam-plan.jpg', caption: 'Sheet S-3 — Roof Beam Plan', group: 'Drawing Sheets' },
      { src: '/projects/2bhk-structure/2bhk-plan---sheet---s-4---roof-slab.jpg', caption: 'Sheet S-4 — Roof Slab Rebar Plan', group: 'Drawing Sheets' },
      { src: '/projects/2bhk-structure/2bhk-plan---sheet---s-5---3d.jpg', caption: 'Sheet S-5 — 3D Structural Sheet', group: 'Drawing Sheets' },
      { src: '/projects/2bhk-structure/2bhk-plan---structural-plan---top-of-footing.jpg', caption: 'Structural Plan — Top of Footing', group: 'Structural Plans' },
      { src: '/projects/2bhk-structure/2bhk-plan---structural-plan---1-plinth-beam.jpg', caption: 'Structural Plan — Plinth Beam', group: 'Structural Plans' },
      { src: '/projects/2bhk-structure/2bhk-plan---structural-plan---gf.jpg', caption: 'Structural Plan — Ground Floor', group: 'Structural Plans' },
      { src: '/projects/2bhk-structure/2bhk-plan---structural-plan---roof-beam.jpg', caption: 'Structural Plan — Roof Beam', group: 'Structural Plans' },
      { src: '/projects/2bhk-structure/2bhk-plan---structural-plan---roof.jpg', caption: 'Structural Plan — Roof Slab', group: 'Structural Plans' },
      { src: '/projects/2bhk-structure/2bhk-plan---elevation---north.jpg', caption: 'Structural North Elevation', group: 'Elevations & Sections' },
      { src: '/projects/2bhk-structure/2bhk-plan---elevation---south.jpg', caption: 'Structural South Elevation', group: 'Elevations & Sections' },
      { src: '/projects/2bhk-structure/2bhk-plan---elevation---east.jpg', caption: 'Structural East Elevation', group: 'Elevations & Sections' },
      { src: '/projects/2bhk-structure/2bhk-plan---elevation---west.jpg', caption: 'Structural West Elevation', group: 'Elevations & Sections' },
      { src: '/projects/2bhk-structure/2bhk-plan.jpg', caption: 'Structural Overview Plan', group: 'Structural Plans' },
    ],
  },
];
