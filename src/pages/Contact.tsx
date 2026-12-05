import { Clock, ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { SectionHeading } from '../components/SectionHeading';
import { ContactForm } from '../components/ContactForm';
import { schoolInfo } from '../config/schoolInfo';

export default function Contact() {
  return (
    <>
      <SEOHead
        title="Contact Us | Puffins Play School, Kotla Vihar, New Delhi"
        description="Contact Puffins Play School at Plot 1/2, Nangloi–Najafgarh Road, Kotla Vihar Phase 4, New Delhi. Call +91 99901 01016, message on WhatsApp, or get directions."
      />

      <section className="bg-gradient-to-b from-mint-soft/35 to-cream py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker="Get in Touch"
            title="Visit or Contact Puffins Play School"
            description="We would love to hear from you. Call, message us on WhatsApp, or stop by our Kotla Vihar location to enquire about admissions and programs."
          />
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-cream">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
          {/* Left: Verified Contact Cards */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl border border-navy/10 bg-white p-7 space-y-5">
              <div>
                <h2 className="font-display text-2xl font-bold text-navy">{schoolInfo.name}</h2>
                <p className="text-xs font-bold text-sky mt-1">
                  {schoolInfo.institutionType} · {schoolInfo.locality}
                </p>
              </div>

              <div className="space-y-4 text-sm text-navy-muted">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 shrink-0 text-coral mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-bold text-navy">Address</p>
                    <p className="mt-0.5 leading-relaxed">{schoolInfo.address.full}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 shrink-0 text-sky mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-bold text-navy">Phone</p>
                    <a
                      href={schoolInfo.phone.href}
                      className="mt-0.5 inline-block font-bold text-navy hover:text-sky transition-colors"
                    >
                      {schoolInfo.phone.display}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 shrink-0 text-mint mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-bold text-navy">Opening Hours (To Confirm)</p>
                    <p className="mt-0.5">{schoolInfo.openingHours.schedulePlaceholder}</p>
                    <p className="mt-1 text-xs">{schoolInfo.openingHours.note}</p>
                  </div>
                </div>
              </div>

              <div className="pt-3 flex flex-wrap gap-3">
                <a
                  href={schoolInfo.phone.href}
                  className="inline-flex items-center gap-2 rounded-xl bg-sunshine px-4 py-2.5 text-sm font-bold text-navy hover:bg-amber-300 transition-colors"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call Now</span>
                </a>
                <a
                  href={schoolInfo.whatsapp.getUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-mint px-4 py-2.5 text-sm font-bold text-white hover:bg-emerald-700 transition-colors"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp Enquiry</span>
                </a>
                <a
                  href={schoolInfo.maps.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-navy/20 bg-cream px-4 py-2.5 text-sm font-bold text-navy hover:bg-cream-dark transition-colors"
                >
                  <span>Get Directions</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="rounded-3xl border border-navy/10 bg-white p-6">
              <h3 className="font-display text-lg font-bold text-navy">Social Channels</h3>
              {schoolInfo.socialLinks.length > 0 ? (
                <div className="mt-3 flex flex-wrap gap-3">
                  {schoolInfo.socialLinks.map((social) => (
                    <a
                      key={social.platform}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-xl border border-navy/15 px-4 py-2 text-sm font-bold text-navy hover:bg-cream"
                    >
                      {social.platform}
                    </a>
                  ))}
                </div>
              ) : (
                <p className="mt-2 text-xs sm:text-sm text-navy-muted leading-relaxed">
                  Official social media links are awaiting school confirmation and can be added in the central school configuration file.
                </p>
              )}
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>

      {/* Embedded Map */}
      <section className="py-12 sm:py-16 bg-white border-t border-navy/8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-3xl border border-navy/10 bg-cream p-2">
            <iframe
              title="Google Map for Puffins Play School, Kotla Vihar Phase 4, New Delhi"
              src={schoolInfo.maps.embedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-80 sm:h-[420px] w-full rounded-2xl border-0"
            />
          </div>
        </div>
      </section>
    </>
  );
}
