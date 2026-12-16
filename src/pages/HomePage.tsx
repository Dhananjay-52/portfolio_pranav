import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Hero } from '../components/Hero';
import { AboutSection } from '../components/AboutSection';
import { SkillsSection } from '../components/SkillsSection';
import { EducationSection } from '../components/EducationSection';
import { CertificationsSection } from '../components/CertificationsSection';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function HomePage() {
  const { hash } = useLocation();

  useDocumentTitle(
    'Pranav Dnyaneshwar Thete | Civil Engineer & BIM Modeller',
    'Professional BIM and Civil Engineering portfolio of Pranav Dnyaneshwar Thete. Specializing in Autodesk Revit Architecture, Revit Structure, Navisworks, and coordinated construction documentation.'
  );

  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      window.scrollTo({ top: 0 });
    }
  }, [hash]);

  return (
    <>
      <Hero />
      <AboutSection />
      <SkillsSection />
      <EducationSection />
      <CertificationsSection />
    </>
  );
}
