import { SEOHead } from '../components/SEOHead';
import { schoolInfo } from '../config/schoolInfo';

export default function PrivacyPolicy() {
  return (
    <>
      <SEOHead
        title="Privacy Policy | Puffins Play School, Kotla Vihar"
        description="Read how Puffins Play School handles admission enquiry details, protects children's privacy, and uses contact information responsibly."
      />

      <section className="py-14 sm:py-20 bg-cream">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-bold text-sky">Privacy & Child Safety</p>
          <h1 className="mt-2 font-display text-4xl font-bold text-navy">Privacy Policy</h1>
          <p className="mt-3 text-sm text-navy-muted">
            Applies to {schoolInfo.name}, {schoolInfo.address.full}.
          </p>

          <div className="mt-10 space-y-8 rounded-3xl border border-navy/10 bg-white p-7 sm:p-10 text-sm sm:text-base text-navy-muted leading-relaxed">
            <div>
              <h2 className="font-display text-xl font-bold text-navy">
                1. Information We Collect on Enquiry Forms
              </h2>
              <p className="mt-2">
                When a parent or guardian submits an admission enquiry or contact form, we collect only the details necessary to respond to your request: parent/guardian name, child’s name and date of birth (for program age guidance), preferred program, contact number, email address, preferred visit date, and optional message notes.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-navy">
                2. How Enquiry Information Is Used
              </h2>
              <p className="mt-2">
                Submitted details are used solely by Puffins Play School to reply to your admission or visit enquiry, share program details, and coordinate communication via phone, WhatsApp, or email with your explicit consent. We never sell or rent family information to third parties.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-navy">
                3. Protecting Children’s Personal Information & Photographs
              </h2>
              <p className="mt-2">
                We take children’s privacy seriously. Identifiable photographs of children are not published on this website without verified parental consent and school authorization. Children’s details submitted via enquiry forms are restricted to school admission follow-up only.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-navy">
                4. Consent, Corrections & Deletion Requests
              </h2>
              <p className="mt-2">
                Enquiry forms require your explicit consent checkbox before submission. If you would like to update or request removal of enquiry details shared with the school, please call us on{' '}
                <a href={schoolInfo.phone.href} className="font-bold text-navy underline">
                  {schoolInfo.phone.display}
                </a>{' '}
                or visit our school office at {schoolInfo.address.full}.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
