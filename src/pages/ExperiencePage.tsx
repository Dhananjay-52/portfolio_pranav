import { useEffect } from 'react';
import { ExperienceSection } from '../components/ExperienceSection';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function ExperiencePage() {
  useDocumentTitle(
    'Experience | Pranav Dnyaneshwar Thete — BIM & Civil Portfolio',
    'Industrial quality engineering and architectural drafting internship experience at Suraj Sim Techno Works Pvt. Ltd. and Raut Construction Techworld.'
  );

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  return <ExperienceSection />;
}
