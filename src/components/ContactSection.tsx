import { useState, type FormEvent } from 'react';
import { Mail, Phone, MapPin, Send, ExternalLink, Linkedin } from 'lucide-react';
import { personalInfo } from '../data/personalInfo';

export function ContactSection() {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [message, setMessage] = useState('');

  const handleComposeEmail = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `BIM / Civil Engineering Opportunity — ${name || 'Recruiter Inquiry'}${company ? ` (${company})` : ''}`
    );
    const body = encodeURIComponent(
      `Hello Pranav,\n\n${message || 'I reviewed your BIM & Civil Engineering portfolio and would like to connect regarding an opportunity.'}\n\nBest regards,\n${name || ''}${company ? `\n${company}` : ''}`
    );
    window.location.href = `mailto:${personalInfo.contact.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="bg-[#0F223D] py-16 text-white sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Direct Contact Info */}
          <div className="lg:col-span-5">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#D95D24]">
              06 / Get In Touch
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
              Open for BIM &amp; Civil Engineering Roles
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/75 sm:text-base">
              Available for entry-level BIM Modeller, Junior BIM Civil Engineer, and CAD/BIM Drafting opportunities. Reach out directly via email or phone.
            </p>

            <div className="mt-8 space-y-4">
              <a
                href={`mailto:${personalInfo.contact.email}`}
                className="flex items-center gap-3.5 rounded-lg border border-white/15 bg-white/5 p-4 transition-colors hover:border-[#D95D24] hover:bg-white/10"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded bg-[#D95D24] text-white">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <span className="block font-mono text-[11px] uppercase tracking-wider text-white/60">
                    Email
                  </span>
                  <span className="text-sm font-semibold text-white">
                    {personalInfo.contact.email}
                  </span>
                </div>
              </a>

              <a
                href={personalInfo.contact.mobileHref}
                className="flex items-center gap-3.5 rounded-lg border border-white/15 bg-white/5 p-4 transition-colors hover:border-[#D95D24] hover:bg-white/10"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded bg-white/10 text-white">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <span className="block font-mono text-[11px] uppercase tracking-wider text-white/60">
                    Mobile
                  </span>
                  <span className="text-sm font-semibold text-white">
                    {personalInfo.contact.mobile}
                  </span>
                </div>
              </a>

              <div className="flex items-center gap-3.5 rounded-lg border border-white/15 bg-white/5 p-4">
                <span className="flex h-10 w-10 items-center justify-center rounded bg-white/10 text-white">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <span className="block font-mono text-[11px] uppercase tracking-wider text-white/60">
                    Location
                  </span>
                  <span className="text-sm font-semibold text-white">
                    {personalInfo.contact.location}
                  </span>
                </div>
              </div>

              {personalInfo.contact.linkedinUrl && (
                <a
                  href={personalInfo.contact.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-lg border border-white/15 bg-white/5 p-4 transition-colors hover:border-[#D95D24] hover:bg-white/10"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-10 w-10 items-center justify-center rounded bg-white/10 text-white">
                      <Linkedin className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="text-sm font-semibold text-white">LinkedIn Profile</span>
                  </div>
                  <ExternalLink className="h-4 w-4 text-white/60" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>

          {/* Email Composer (Honest mailto: integration, no fake backend) */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleComposeEmail}
              className="rounded-lg border border-white/15 bg-white p-6 text-[#181B20] shadow-xl sm:p-8"
            >
              <h3 className="font-display text-xl font-bold text-[#0F223D]">
                Send an Inquiry
              </h3>
              <p className="mt-1 text-xs text-[#5A6475]">
                Composes a pre-filled message in your default email client addressed to{' '}
                <span className="font-mono font-semibold text-[#0F223D]">
                  {personalInfo.contact.email}
                </span>
                .
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold text-[#0F223D]">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Rajesh Kulkarni"
                    className="mt-1.5 w-full rounded border border-[#E2E4E9] bg-[#F7F6F2] px-3.5 py-2.5 text-sm text-[#181B20] focus:border-[#D95D24] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="contact-company" className="block text-xs font-semibold text-[#0F223D]">
                    Company / Organization
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="e.g. AEC / BIM Consultancy"
                    className="mt-1.5 w-full rounded border border-[#E2E4E9] bg-[#F7F6F2] px-3.5 py-2.5 text-sm text-[#181B20] focus:border-[#D95D24] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label htmlFor="contact-message" className="block text-xs font-semibold text-[#0F223D]">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share role details, project requirements, or interview availability..."
                  className="mt-1.5 w-full rounded border border-[#E2E4E9] bg-[#F7F6F2] px-3.5 py-2.5 text-sm text-[#181B20] focus:border-[#D95D24] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono text-[11px] text-[#5A6475]">
                  Static-host ready &bull; Direct mailto dispatch
                </span>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded bg-[#D95D24] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#B84A18] cursor-pointer"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  Compose Email
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
