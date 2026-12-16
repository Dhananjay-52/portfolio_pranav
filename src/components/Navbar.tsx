import { useState, useEffect } from 'react';
import { NavLink, Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Compass } from 'lucide-react';
import { personalInfo } from '../data/personalInfo';

const routeLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/#about', hash: '#about' },
  { label: 'Skills', to: '/#skills', hash: '#skills' },
  { label: 'Certifications', to: '/#certifications', hash: '#certifications' },
  { label: 'Projects', to: '/projects' },
  { label: 'Experience', to: '/experience' },
  { label: 'Contact', to: '/contact' },
  { label: 'Resume', to: '/resume' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleHashNav = (hash: string) => {
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate(`/${hash}`);
      return;
    }
    const el = document.querySelector(hash);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#F7F6F2]/95 backdrop-blur-md border-b border-[#E2E4E9] shadow-xs'
          : 'bg-[#F7F6F2]/85 backdrop-blur-sm border-b border-[#E2E4E9]/60'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="group flex items-center gap-2.5 text-[#0F223D] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D95D24]"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded border border-[#0F223D]/20 bg-[#0F223D] text-white transition-colors group-hover:bg-[#D95D24] group-hover:border-[#D95D24]">
            <Compass className="h-4 w-4" aria-hidden="true" />
          </span>
          <div className="leading-tight">
            <span className="block font-display text-sm font-bold tracking-tight text-[#0F223D] sm:text-base">
              {personalInfo.shortName}
            </span>
            <span className="block font-mono text-[10px] uppercase tracking-widest text-[#5A6475]">
              BIM &amp; Civil Eng.
            </span>
          </div>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {routeLinks.map((link) =>
            link.hash ? (
              <button
                key={link.label}
                type="button"
                onClick={() => handleHashNav(link.hash!)}
                className={`rounded px-2.5 py-1.5 text-sm font-medium transition-colors cursor-pointer ${
                  location.pathname === '/' && location.hash === link.hash
                    ? 'bg-[#0F223D]/10 text-[#0F223D] font-semibold'
                    : 'text-[#181B20]/80 hover:bg-[#0F223D]/5 hover:text-[#0F223D]'
                }`}
              >
                {link.label}
              </button>
            ) : (
              <NavLink
                key={link.label}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `rounded px-2.5 py-1.5 text-sm font-medium transition-colors ${
                    isActive && !location.hash
                      ? 'bg-[#0F223D] text-white font-semibold'
                      : isActive && link.to !== '/'
                      ? 'bg-[#0F223D] text-white font-semibold'
                      : 'text-[#181B20]/80 hover:bg-[#0F223D]/5 hover:text-[#0F223D]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            )
          )}
        </nav>

        <div className="hidden items-center xl:flex">
          <Link
            to="/projects"
            className="inline-flex items-center rounded bg-[#D95D24] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#B84A18]"
          >
            View Projects
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex items-center justify-center rounded border border-[#E2E4E9] bg-white p-2 text-[#0F223D] lg:hidden cursor-pointer"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#E2E4E9] bg-[#F7F6F2] px-4 py-4 lg:hidden">
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {routeLinks.map((link) =>
              link.hash ? (
                <button
                  key={link.label}
                  type="button"
                  onClick={() => handleHashNav(link.hash!)}
                  className="rounded px-3 py-2.5 text-left text-sm font-medium text-[#181B20] hover:bg-[#0F223D]/5 cursor-pointer"
                >
                  {link.label}
                </button>
              ) : (
                <NavLink
                  key={link.label}
                  to={link.to}
                  end={link.to === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `rounded px-3 py-2.5 text-sm font-medium ${
                      isActive ? 'bg-[#0F223D] text-white' : 'text-[#181B20] hover:bg-[#0F223D]/5'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              )
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
