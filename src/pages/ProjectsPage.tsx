import { useEffect } from 'react';
import { ProjectsSection } from '../components/ProjectsSection';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function ProjectsPage() {
  useDocumentTitle(
    'Projects | Pranav Dnyaneshwar Thete — BIM & Civil Portfolio',
    'Explore 6 architectural and structural BIM projects including G+7 apartments, G+3 dormitory, 3BHK and 2BHK residential models, floor plans, and rebar detailing.'
  );

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  return <ProjectsSection />;
}
