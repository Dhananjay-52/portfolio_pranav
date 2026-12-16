import { useEffect } from 'react';
import { ContactSection } from '../components/ContactSection';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function ContactPage() {
  useDocumentTitle(
    'Contact | Pranav Dnyaneshwar Thete — BIM & Civil Portfolio',
    'Contact Pranav Dnyaneshwar Thete for BIM Modeller and Civil Engineering opportunities via email or phone.'
  );

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  return <ContactSection />;
}
