import { useState } from 'react';
import { ChevronDown, Phone, MapPin, MessageCircle } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { SectionHeading } from '../components/SectionHeading';
import { AdmissionForm } from '../components/AdmissionForm';
import { PuffinMascot } from '../components/PuffinMascot';
import { admissionsFaqs, proposedAdmissionProcess } from '../config/admissions';
import { schoolInfo } from '../config/schoolInfo';

export default function Admissions() {
  const [openFaqId, setOpenFaqId] = useState<string | null>(admissionsFaqs[0].id);

  return (
    <>
      <SEOHead
        title="Admissions | Apply to Puffins Play School, Kotla Vihar"
        description="Submit an admission enquiry for Puffins Play School in Kotla Vihar, New Delhi. View the proposed admission steps, FAQs, and book a school visit."
      />

      {/* Intro */}
      <section className="bg-gradient-to-b from-sunshine-soft/45 to-cream py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
          <div className="lg:col-span-8 space-y-4">
            <p className="text-sm font-bold text-coral">Admissions Enquiry</p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-navy leading-tight">
              Give Your Little One a Beautiful Beginning.
            </h1>
            <p className="text-base sm:text-lg text-navy-muted leading-relaxed max-w-2xl">
              Starting preschool is an exciting milestone for your whole family. Submit an enquiry below to connect directly with Puffins Play School, confirm program availability, and plan a welcoming school visit in Kotla Vihar.
            </p>
          </div>
          <div className="lg:col-span-4 flex lg:justify-end">
            <div className="rounded-3xl border border-navy/10 bg-white p-6 flex items-center gap-4">
              <PuffinMascot pose="backpack" size={84} />
              <div className="text-sm">
                <p className="font-display font-bold text-navy">Quick School Desk</p>
                <a
                  href={schoolInfo.phone.href}
                  className="mt-1 inline-flex items-center gap-1.5 font-bold text-sky hover:underline"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{schoolInfo.phone.display}</span>
                </a>
                <p className="mt-1 text-xs text-navy-muted">Kotla Vihar Phase 4</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Enquiry Form + Contact Card */}
      <section className="py-12 sm:py-16 bg-cream">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
          <div className="lg:col-span-8">
            <AdmissionForm />
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-3xl border border-navy/10 bg-white p-7 space-y-4">
              <h2 className="font-display text-xl font-bold text-navy">Direct Admission Support</h2>
              <p className="text-sm text-navy-muted leading-relaxed">
                Prefer speaking with the school directly before visiting? Reach us by phone or WhatsApp.
              </p>

              <div className="space-y-3 text-sm">
                <a
                  href={schoolInfo.phone.href}
                  className="flex items-center gap-3 rounded-2xl border border-navy/10 bg-cream/60 p-4 font-bold text-navy hover:bg-cream-dark transition-colors"
                >
                  <Phone className="h-4 w-4 text-sky shrink-0" aria-hidden="true" />
                  <span>{schoolInfo.phone.display}</span>
                </a>
                <a
                  href={schoolInfo.whatsapp.getUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-2xl bg-mint p-4 font-bold text-white hover:bg-emerald-700 transition-colors"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>

              <div className="pt-3 border-t border-navy/10 flex items-start gap-2.5 text-xs text-navy-muted leading-relaxed">
                <MapPin className="h-4 w-4 shrink-0 text-coral mt-0.5" aria-hidden="true" />
                <span>{schoolInfo.address.full}</span>
              </div>
            </div>

            <div className="rounded-3xl border border-navy/10 bg-sky-soft/40 p-7">
              <h3 className="font-display text-lg font-bold text-navy">Transparency Note</h3>
              <p className="mt-2 text-xs sm:text-sm text-navy-muted leading-relaxed">
                Program fees, exact age cut-offs, batch timings, and document checklists are confirmed directly by the school office upon enquiry rather than estimated online.
              </p>
            </div>
          </aside>
        </div>
      </section>

      {/* Proposed Admission Process */}
      <section className="py-16 sm:py-20 bg-white border-y border-navy/8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker="Proposed Process · Subject to School Confirmation"
            title="Five Simple Steps to Get Started"
            description="Here is our proposed parent journey from first enquiry to welcoming your child into the classroom."
            className="mb-10"
          />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {proposedAdmissionProcess.map((item) => (
              <div
                key={item.step}
                className="rounded-3xl border border-navy/10 bg-cream/65 p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="font-display text-2xl font-bold tabular-nums text-sky">
                    {item.step}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-bold text-navy">{item.title}</h3>
                  <p className="mt-2 text-sm text-navy-muted leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 sm:py-20 bg-cream">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker="Parent Questions"
            title="Frequently Asked Questions"
            align="center"
            className="mb-10"
          />

          <div className="space-y-3">
            {admissionsFaqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="overflow-hidden rounded-2xl border border-navy/10 bg-white"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-display text-base sm:text-lg font-bold text-navy hover:bg-cream/50 transition-colors"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-navy-muted transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-navy/10 px-6 py-4 text-sm sm:text-base text-navy-muted leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
