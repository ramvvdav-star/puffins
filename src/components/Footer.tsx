import { Link } from 'react-router-dom';
import { Phone, MapPin, MessageCircle, ExternalLink } from 'lucide-react';
import { footerQuickLinks } from '../config/navigation';
import { programsData } from '../config/programs';
import { schoolInfo } from '../config/schoolInfo';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-navy/10 bg-navy text-cream">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand & Short Intro */}
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" fill="none" aria-hidden="true">
                <circle cx="20" cy="20" r="19" fill="#FEF3C7" />
                <ellipse cx="20" cy="23" rx="11" ry="12" fill="#132238" />
                <ellipse cx="20" cy="24" rx="7.5" ry="9" fill="#FFFBF2" />
                <circle cx="17" cy="18" r="1.5" fill="#132238" />
                <circle cx="23" cy="18" r="1.5" fill="#132238" />
                <path d="M18 20.5L22 20.5L20 23.5Z" fill="#FBBF24" />
              </svg>
              <span className="font-display text-xl font-bold text-white">{schoolInfo.name}</span>
            </Link>
            <p className="text-sm text-cream/80 leading-relaxed">
              A warm, joyful preschool and play school in Kotla Vihar, New Delhi focused on early childhood learning through play, curiosity, and kindness.
            </p>
            <div className="pt-1">
              {schoolInfo.socialLinks.length > 0 ? (
                <div className="flex flex-wrap items-center gap-4 text-sm">
                  {schoolInfo.socialLinks.map((social) => (
                    <a
                      key={social.platform}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sunshine hover:text-amber-300 underline underline-offset-4"
                    >
                      {social.platform}
                    </a>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-cream/60">
                  Official social channels will be linked here when supplied by the school.
                </p>
              )}
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h3 className="font-display text-base font-bold text-white mb-4">Explore</h3>
            <ul className="space-y-2.5 text-sm">
              {footerQuickLinks.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-cream/80 hover:text-sunshine transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Proposed Programs */}
          <div>
            <h3 className="font-display text-base font-bold text-white mb-4">Programs</h3>
            <ul className="space-y-2.5 text-sm">
              {programsData.map((program) => (
                <li key={program.id}>
                  <Link
                    to={`/programs#${program.slug}`}
                    className="text-cream/80 hover:text-sunshine transition-colors"
                  >
                    {program.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div className="space-y-4">
            <h3 className="font-display text-base font-bold text-white">Visit & Contact</h3>
            <div className="space-y-3 text-sm text-cream/85">
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-sunshine mt-1" aria-hidden="true" />
                <span>{schoolInfo.address.full}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-sunshine" aria-hidden="true" />
                <a href={schoolInfo.phone.href} className="hover:text-sunshine transition-colors font-semibold">
                  {schoolInfo.phone.display}
                </a>
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={schoolInfo.whatsapp.getUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-mint px-3.5 py-2 text-xs font-bold text-white hover:bg-emerald-600 transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp Us</span>
                </a>
                <a
                  href={schoolInfo.maps.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-cream/20 px-3.5 py-2 text-xs font-bold text-cream hover:border-sunshine hover:text-sunshine transition-colors whitespace-nowrap"
                >
                  <span>Directions</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-cream/15 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-cream/70">
          <p>
            © {year} {schoolInfo.name}, Kotla Vihar, New Delhi. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <Link to="/privacy-policy" className="hover:text-sunshine transition-colors">
              Privacy Policy
            </Link>
            <Link to="/admissions" className="hover:text-sunshine transition-colors">
              Admissions Enquiry
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
