import { FormEvent, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AlertCircle, CheckCircle2, Info, Loader2, MessageCircle, Phone } from 'lucide-react';
import { programsData } from '../config/programs';
import { schoolInfo } from '../config/schoolInfo';

interface AdmissionFormValues {
  parentName: string;
  childName: string;
  childDob: string;
  preferredProgram: string;
  contactNumber: string;
  email: string;
  preferredVisitDate: string;
  message: string;
  consent: boolean;
  honeypot: string;
}

interface SubmissionResult {
  saved: boolean;
  setupMode?: boolean;
  enquiryId?: string;
  submittedAt?: string;
  status?: string;
  message: string;
}

const initialValues: AdmissionFormValues = {
  parentName: '',
  childName: '',
  childDob: '',
  preferredProgram: '',
  contactNumber: '',
  email: '',
  preferredVisitDate: '',
  message: '',
  consent: false,
  honeypot: '',
};

export function AdmissionForm() {
  const [searchParams] = useSearchParams();
  const [values, setValues] = useState<AdmissionFormValues>(initialValues);
  const [errors, setErrors] = useState<Partial<Record<keyof AdmissionFormValues, string>>>({});
  const [formLoadedAt] = useState<number>(() => Date.now());
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [result, setResult] = useState<SubmissionResult | null>(null);

  useEffect(() => {
    const programParam = searchParams.get('program');
    if (programParam) {
      const matched = programsData.find(
        (p) => p.name.toLowerCase() === programParam.toLowerCase()
      );
      if (matched) {
        setValues((prev) => ({ ...prev, preferredProgram: matched.name }));
      }
    }
  }, [searchParams]);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof AdmissionFormValues, string>> = {};
    const today = new Date().toISOString().split('T')[0];

    if (values.parentName.trim().length < 2) {
      nextErrors.parentName = 'Please enter the parent or guardian’s full name.';
    }
    if (values.childName.trim().length < 2) {
      nextErrors.childName = 'Please enter your child’s name.';
    }
    if (!values.childDob) {
      nextErrors.childDob = 'Please select your child’s date of birth.';
    } else if (values.childDob > today) {
      nextErrors.childDob = 'Date of birth cannot be in the future.';
    }
    if (!values.preferredProgram) {
      nextErrors.preferredProgram = 'Please choose a preferred program.';
    }

    const digitsOnly = values.contactNumber.replace(/\D/g, '');
    if (digitsOnly.length < 10 || digitsOnly.length > 15) {
      nextErrors.contactNumber = 'Please enter a valid 10-digit mobile number.';
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (values.preferredVisitDate && values.preferredVisitDate < today) {
      nextErrors.preferredVisitDate = 'Preferred visit date cannot be in the past.';
    }

    if (!values.consent) {
      nextErrors.consent = 'Please confirm consent so Puffins Play School can respond to your enquiry.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setServerError(null);
    setResult(null);

    if (!validate()) return;

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/admissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...values,
          formLoadedAt,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        setServerError(data.message || 'Could not process the enquiry. Please check your details.');
        return;
      }

      setResult(data);
      if (data.saved) {
        setValues(initialValues);
      }
    } catch {
      setServerError(
        `Unable to reach the enquiry service right now. Please call ${schoolInfo.phone.display} or message us on WhatsApp.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const buildWhatsAppFallback = () => {
    const lines = [
      `Hello Puffins Play School, I would like to submit an admission enquiry:`,
      `Parent/Guardian: ${values.parentName}`,
      `Child's Name: ${values.childName}`,
      `Child's DOB: ${values.childDob}`,
      `Preferred Program: ${values.preferredProgram}`,
      `Phone: ${values.contactNumber}`,
      `Email: ${values.email}`,
      values.preferredVisitDate ? `Preferred Visit Date: ${values.preferredVisitDate}` : '',
      values.message ? `Notes: ${values.message}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    return schoolInfo.whatsapp.getUrl(lines);
  };

  return (
    <div className="rounded-3xl border border-navy/10 bg-white p-6 sm:p-10 shadow-xs">
      <div className="mb-8">
        <p className="text-xs font-bold text-sky">Admissions Enquiry Form</p>
        <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-navy">
          Tell Us About Your Little Explorer
        </h2>
        <p className="mt-2 text-sm text-navy-muted leading-relaxed">
          Share a few details below and our school team will get in touch to guide you through programs and visits.
        </p>
      </div>

      {result?.saved && (
        <div
          role="status"
          className="mb-8 rounded-2xl border border-emerald-200 bg-mint-soft/50 p-6 text-navy"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 className="h-6 w-6 shrink-0 text-mint mt-0.5" aria-hidden="true" />
            <div>
              <h3 className="font-display text-xl font-bold text-navy">
                Admission Enquiry Received
              </h3>
              <p className="mt-1 text-sm text-navy-muted leading-relaxed">{result.message}</p>
              <dl className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className="rounded-xl bg-white/80 p-3">
                  <dt className="text-navy-muted">Enquiry Reference</dt>
                  <dd className="mt-0.5 font-bold tabular-nums text-navy">{result.enquiryId}</dd>
                </div>
                <div className="rounded-xl bg-white/80 p-3">
                  <dt className="text-navy-muted">Submitted</dt>
                  <dd className="mt-0.5 font-bold tabular-nums text-navy">
                    {result.submittedAt
                      ? new Date(result.submittedAt).toLocaleString('en-IN')
                      : 'Just now'}
                  </dd>
                </div>
                <div className="rounded-xl bg-white/80 p-3">
                  <dt className="text-navy-muted">Status</dt>
                  <dd className="mt-0.5 font-bold capitalize text-mint">{result.status || 'New'}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      )}

      {result && !result.saved && result.setupMode && (
        <div
          role="status"
          className="mb-8 rounded-2xl border border-amber-300 bg-sunshine-soft/60 p-6 text-navy"
        >
          <div className="flex items-start gap-3">
            <Info className="h-6 w-6 shrink-0 text-amber-700 mt-0.5" aria-hidden="true" />
            <div>
              <h3 className="font-display text-lg font-bold text-navy">
                Form is in Setup Mode — Enquiry Not Stored Yet
              </h3>
              <p className="mt-1 text-sm text-navy-muted leading-relaxed">
                {result.message}
              </p>
              <p className="mt-2 text-xs font-semibold text-navy">
                Your details were validated cleanly. While persistent database credentials are being connected, you can send this exact enquiry straight to Puffins Play School right now:
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={buildWhatsAppFallback()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-mint px-4 py-2.5 text-sm font-bold text-white hover:bg-emerald-700 transition-colors"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Send via WhatsApp</span>
                </a>
                <a
                  href={schoolInfo.phone.href}
                  className="inline-flex items-center gap-2 rounded-xl border border-navy/20 bg-white px-4 py-2.5 text-sm font-bold text-navy hover:bg-cream-dark transition-colors"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call {schoolInfo.phone.display}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {serverError && (
        <div
          role="alert"
          className="mb-6 flex items-start gap-3 rounded-2xl border border-rose-200 bg-coral-soft/60 p-4 text-sm text-navy"
        >
          <AlertCircle className="h-5 w-5 shrink-0 text-coral mt-0.5" aria-hidden="true" />
          <span>{serverError}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        {/* Honeypot anti-spam field */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="admission-website">Leave this blank</label>
          <input
            id="admission-website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={values.honeypot}
            onChange={(e) => setValues((p) => ({ ...p, honeypot: e.target.value }))}
          />
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="parentName" className="block text-sm font-bold text-navy mb-1.5">
              Parent / Guardian Name <span className="text-coral">*</span>
            </label>
            <input
              id="parentName"
              type="text"
              required
              value={values.parentName}
              onChange={(e) => setValues((p) => ({ ...p, parentName: e.target.value }))}
              placeholder="e.g., Priya Sharma"
              className="w-full rounded-xl border border-navy/20 bg-cream/40 px-4 py-3 text-sm text-navy placeholder:text-navy-muted/60 focus:border-sky focus:bg-white focus:outline-none"
            />
            {errors.parentName && (
              <p className="mt-1.5 text-xs font-semibold text-coral">{errors.parentName}</p>
            )}
          </div>

          <div>
            <label htmlFor="childName" className="block text-sm font-bold text-navy mb-1.5">
              Child’s Name <span className="text-coral">*</span>
            </label>
            <input
              id="childName"
              type="text"
              required
              value={values.childName}
              onChange={(e) => setValues((p) => ({ ...p, childName: e.target.value }))}
              placeholder="e.g., Aarav Sharma"
              className="w-full rounded-xl border border-navy/20 bg-cream/40 px-4 py-3 text-sm text-navy placeholder:text-navy-muted/60 focus:border-sky focus:bg-white focus:outline-none"
            />
            {errors.childName && (
              <p className="mt-1.5 text-xs font-semibold text-coral">{errors.childName}</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="childDob" className="block text-sm font-bold text-navy mb-1.5">
              Child’s Date of Birth <span className="text-coral">*</span>
            </label>
            <input
              id="childDob"
              type="date"
              required
              max={new Date().toISOString().split('T')[0]}
              value={values.childDob}
              onChange={(e) => setValues((p) => ({ ...p, childDob: e.target.value }))}
              className="w-full rounded-xl border border-navy/20 bg-cream/40 px-4 py-3 text-sm text-navy focus:border-sky focus:bg-white focus:outline-none"
            />
            {errors.childDob && (
              <p className="mt-1.5 text-xs font-semibold text-coral">{errors.childDob}</p>
            )}
          </div>

          <div>
            <label htmlFor="preferredProgram" className="block text-sm font-bold text-navy mb-1.5">
              Preferred Program <span className="text-coral">*</span>
            </label>
            <select
              id="preferredProgram"
              required
              value={values.preferredProgram}
              onChange={(e) => setValues((p) => ({ ...p, preferredProgram: e.target.value }))}
              className="w-full rounded-xl border border-navy/20 bg-cream/40 px-4 py-3 text-sm text-navy focus:border-sky focus:bg-white focus:outline-none"
            >
              <option value="">Select a program</option>
              {programsData.map((program) => (
                <option key={program.id} value={program.name}>
                  {program.name} ({program.suggestedAgeRange})
                </option>
              ))}
            </select>
            {errors.preferredProgram && (
              <p className="mt-1.5 text-xs font-semibold text-coral">{errors.preferredProgram}</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="contactNumber" className="block text-sm font-bold text-navy mb-1.5">
              Contact Number <span className="text-coral">*</span>
            </label>
            <input
              id="contactNumber"
              type="tel"
              required
              value={values.contactNumber}
              onChange={(e) => setValues((p) => ({ ...p, contactNumber: e.target.value }))}
              placeholder="+91 98XXXXXXXX"
              className="w-full rounded-xl border border-navy/20 bg-cream/40 px-4 py-3 text-sm text-navy placeholder:text-navy-muted/60 focus:border-sky focus:bg-white focus:outline-none"
            />
            {errors.contactNumber && (
              <p className="mt-1.5 text-xs font-semibold text-coral">{errors.contactNumber}</p>
            )}
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-bold text-navy mb-1.5">
              Email Address <span className="text-coral">*</span>
            </label>
            <input
              id="email"
              type="email"
              required
              value={values.email}
              onChange={(e) => setValues((p) => ({ ...p, email: e.target.value }))}
              placeholder="parent@example.com"
              className="w-full rounded-xl border border-navy/20 bg-cream/40 px-4 py-3 text-sm text-navy placeholder:text-navy-muted/60 focus:border-sky focus:bg-white focus:outline-none"
            />
            {errors.email && (
              <p className="mt-1.5 text-xs font-semibold text-coral">{errors.email}</p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="preferredVisitDate" className="block text-sm font-bold text-navy mb-1.5">
            Preferred School Visit Date (Optional)
          </label>
          <input
            id="preferredVisitDate"
            type="date"
            min={new Date().toISOString().split('T')[0]}
            value={values.preferredVisitDate}
            onChange={(e) => setValues((p) => ({ ...p, preferredVisitDate: e.target.value }))}
            className="w-full rounded-xl border border-navy/20 bg-cream/40 px-4 py-3 text-sm text-navy focus:border-sky focus:bg-white focus:outline-none"
          />
          {errors.preferredVisitDate && (
            <p className="mt-1.5 text-xs font-semibold text-coral">{errors.preferredVisitDate}</p>
          )}
        </div>

        <div>
          <label htmlFor="admissionMessage" className="block text-sm font-bold text-navy mb-1.5">
            Additional Message (Optional)
          </label>
          <textarea
            id="admissionMessage"
            rows={4}
            maxLength={1000}
            value={values.message}
            onChange={(e) => setValues((p) => ({ ...p, message: e.target.value }))}
            placeholder="Share any questions about timings, programs, or your child’s comfort..."
            className="w-full rounded-xl border border-navy/20 bg-cream/40 px-4 py-3 text-sm text-navy placeholder:text-navy-muted/60 focus:border-sky focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={values.consent}
              onChange={(e) => setValues((p) => ({ ...p, consent: e.target.checked }))}
              className="mt-1 h-4 w-4 rounded border-navy/30 text-sky focus:ring-sky"
            />
            <span className="text-xs sm:text-sm text-navy-muted leading-relaxed">
              I consent to Puffins Play School contacting me via phone, WhatsApp, or email regarding this admission enquiry in accordance with the Privacy Policy.
            </span>
          </label>
          {errors.consent && (
            <p className="mt-1.5 text-xs font-semibold text-coral">{errors.consent}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-sunshine px-7 py-3.5 text-base font-bold text-navy shadow-xs transition-all duration-200 hover:bg-amber-300 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
              <span>Submitting Enquiry...</span>
            </>
          ) : (
            <span>Submit Admission Enquiry</span>
          )}
        </button>
      </form>
    </div>
  );
}
