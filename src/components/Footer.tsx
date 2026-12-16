import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Compass, ExternalLink } from 'lucide-react';
import { personalInfo } from '../data/personalInfo';

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0A1628] text-white/80">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand & Summary */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded border border-white/15 bg-[#0F223D] text-[#D95D24]">
                <Compass className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="font-display text-base font-bold text-white">
                  {personalInfo.name}
                </p>
                <p className="font-mono text-[11px] uppercase tracking-widest text-[#D95D24]">
                  {personalInfo.designation}
                </p>
              </div>
            </div>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-white/70">
              {personalInfo.tagline}
            </p>
            <p className="mt-3 font-mono text-xs text-white/55">
              B.Tech Civil Engineering (2026) &bull; Master Diploma in Civil CAD
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-3">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-white">
              Navigation
            </h2>
            <nav aria-label="Footer" className="mt-4 flex flex-col gap-2.5 text-sm text-white/70">
              <Link to="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <Link to="/projects" className="hover:text-white transition-colors">
                BIM Projects
              </Link>
              <Link to="/experience" className="hover:text-white transition-colors">
                Experience
              </Link>
              <Link to="/resume" className="hover:text-white transition-colors">
                Resume &amp; CV
              </Link>
              <Link to="/contact" className="hover:text-white transition-colors">
                Contact
              </Link>
              <a
                href={personalInfo.contact.googleSitesUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
              >
                Original Google Sites
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </nav>
          </div>

          {/* Direct Contact */}
          <div className="md:col-span-4">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-white">
              Contact Information
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={`mailto:${personalInfo.contact.email}`}
                  className="inline-flex items-center gap-2.5 text-white/80 hover:text-[#D95D24] transition-colors"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#D95D24]" aria-hidden="true" />
                  <span>{personalInfo.contact.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={personalInfo.contact.mobileHref}
                  className="inline-flex items-center gap-2.5 text-white/80 hover:text-[#D95D24] transition-colors"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#D95D24]" aria-hidden="true" />
                  <span>{personalInfo.contact.mobile}</span>
                </a>
              </li>
              <li className="inline-flex items-start gap-2.5 text-white/70">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D95D24]" aria-hidden="true" />
                <span>{personalInfo.contact.location}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} {personalInfo.name}. All rights reserved.</p>
          <p className="font-mono text-[11px]">Civil Engineering &amp; BIM Portfolio</p>
        </div>
      </div>
    </footer>
  );
}
