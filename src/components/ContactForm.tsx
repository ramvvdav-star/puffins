import { FormEvent, useState } from 'react';
import { AlertCircle, CheckCircle2, Info, Loader2, MessageCircle, Phone } from 'lucide-react';
import { schoolInfo } from '../config/schoolInfo';

interface ContactFormValues {
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
  consent: boolean;
  honeypot: string;
}

interface ContactResult {
  saved: boolean;
  setupMode?: boolean;
  enquiryId?: string;
  message: string;
}

const initialContactValues: ContactFormValues = {
  name: '',
  phone: '',
  email: '',
  subject: 'General School Enquiry',
  message: '',
  consent: false,
  honeypot: '',
};

export function ContactForm() {
  const [values, setValues] = useState<ContactFormValues>(initialContactValues);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormValues, string>>>({});
  const [formLoadedAt] = useState<number>(() => Date.now());
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [result, setResult] = useState<ContactResult | null>(null);

  const validate = () => {
    const next: Partial<Record<keyof ContactFormValues, string>> = {};
    if (values.name.trim().length < 2) next.name = 'Please enter your name.';
    const digits = values.phone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 15) {
      next.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (values.message.trim().length < 10) {
      next.message = 'Please write a short message (at least 10 characters).';
    }
    if (!values.consent) {
      next.consent = 'Please confirm consent so we can reply to your message.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setServerError(null);
    setResult(null);
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, formLoadedAt }),
      });
      const data = await response.json();
      if (!response.ok) {
        setServerError(data.message || 'Could not send your message. Please try again.');
        return;
      }
      setResult(data);
      if (data.saved) setValues(initialContactValues);
    } catch {
      setServerError(
        `Unable to reach the messaging service right now. Please call ${schoolInfo.phone.display}.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const whatsappDirectUrl = schoolInfo.whatsapp.getUrl(
    `Hello Puffins Play School (${values.subject}):\nName: ${values.name}\nPhone: ${values.phone}\nEmail: ${values.email}\nMessage: ${values.message}`
  );

  return (
    <div className="rounded-3xl border border-navy/10 bg-white p-6 sm:p-9 shadow-xs">
      <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy">Send Us a Message</h2>
      <p className="mt-2 text-sm text-navy-muted">
        Have a question about visiting hours or programs? Write to us below.
      </p>

      {result?.saved && (
        <div
          role="status"
          className="mt-6 rounded-2xl border border-emerald-200 bg-mint-soft/50 p-5 text-sm text-navy"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-mint mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-bold">Message Sent (Ref: {result.enquiryId})</p>
              <p className="mt-1 text-navy-muted">{result.message}</p>
            </div>
          </div>
        </div>
      )}

      {result && !result.saved && result.setupMode && (
        <div
          role="status"
          className="mt-6 rounded-2xl border border-amber-300 bg-sunshine-soft/60 p-5 text-sm text-navy"
        >
          <div className="flex items-start gap-3">
            <Info className="h-5 w-5 shrink-0 text-amber-700 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-bold">Contact Form is in Setup Mode</p>
              <p className="mt-1 text-navy-muted">{result.message}</p>
              <div className="mt-3 flex flex-wrap gap-3">
                <a
                  href={whatsappDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-mint px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Send via WhatsApp</span>
                </a>
                <a
                  href={schoolInfo.phone.href}
                  className="inline-flex items-center gap-2 rounded-xl border border-navy/20 bg-white px-4 py-2 text-xs font-bold text-navy"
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
          className="mt-6 flex items-start gap-2.5 rounded-2xl border border-rose-200 bg-coral-soft/60 p-4 text-sm text-navy"
        >
          <AlertCircle className="h-5 w-5 shrink-0 text-coral mt-0.5" aria-hidden="true" />
          <span>{serverError}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
        <div className="hidden" aria-hidden="true">
          <label htmlFor="contact-website">Leave blank</label>
          <input
            id="contact-website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={values.honeypot}
            onChange={(e) => setValues((p) => ({ ...p, honeypot: e.target.value }))}
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="contactName" className="block text-sm font-bold text-navy mb-1.5">
              Your Name <span className="text-coral">*</span>
            </label>
            <input
              id="contactName"
              type="text"
              required
              value={values.name}
              onChange={(e) => setValues((p) => ({ ...p, name: e.target.value }))}
              placeholder="Full name"
              className="w-full rounded-xl border border-navy/20 bg-cream/40 px-4 py-3 text-sm text-navy focus:border-sky focus:bg-white focus:outline-none"
            />
            {errors.name && <p className="mt-1 text-xs font-semibold text-coral">{errors.name}</p>}
          </div>

          <div>
            <label htmlFor="contactPhone" className="block text-sm font-bold text-navy mb-1.5">
              Phone Number <span className="text-coral">*</span>
            </label>
            <input
              id="contactPhone"
              type="tel"
              required
              value={values.phone}
              onChange={(e) => setValues((p) => ({ ...p, phone: e.target.value }))}
              placeholder="+91 98XXXXXXXX"
              className="w-full rounded-xl border border-navy/20 bg-cream/40 px-4 py-3 text-sm text-navy focus:border-sky focus:bg-white focus:outline-none"
            />
            {errors.phone && <p className="mt-1 text-xs font-semibold text-coral">{errors.phone}</p>}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="contactEmail" className="block text-sm font-bold text-navy mb-1.5">
              Email Address <span className="text-coral">*</span>
            </label>
            <input
              id="contactEmail"
              type="email"
              required
              value={values.email}
              onChange={(e) => setValues((p) => ({ ...p, email: e.target.value }))}
              placeholder="you@example.com"
              className="w-full rounded-xl border border-navy/20 bg-cream/40 px-4 py-3 text-sm text-navy focus:border-sky focus:bg-white focus:outline-none"
            />
            {errors.email && <p className="mt-1 text-xs font-semibold text-coral">{errors.email}</p>}
          </div>

          <div>
            <label htmlFor="contactSubject" className="block text-sm font-bold text-navy mb-1.5">
              Topic
            </label>
            <select
              id="contactSubject"
              value={values.subject}
              onChange={(e) => setValues((p) => ({ ...p, subject: e.target.value }))}
              className="w-full rounded-xl border border-navy/20 bg-cream/40 px-4 py-3 text-sm text-navy focus:border-sky focus:bg-white focus:outline-none"
            >
              <option value="General School Enquiry">General School Enquiry</option>
              <option value="Schedule a School Visit">Schedule a School Visit</option>
              <option value="Program Details">Program Details</option>
              <option value="Daycare Availability">Daycare Availability</option>
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="contactMsg" className="block text-sm font-bold text-navy mb-1.5">
            Message <span className="text-coral">*</span>
          </label>
          <textarea
            id="contactMsg"
            rows={4}
            required
            maxLength={1000}
            value={values.message}
            onChange={(e) => setValues((p) => ({ ...p, message: e.target.value }))}
            placeholder="How can we help your family?"
            className="w-full rounded-xl border border-navy/20 bg-cream/40 px-4 py-3 text-sm text-navy focus:border-sky focus:bg-white focus:outline-none"
          />
          {errors.message && <p className="mt-1 text-xs font-semibold text-coral">{errors.message}</p>}
        </div>

        <div>
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={values.consent}
              onChange={(e) => setValues((p) => ({ ...p, consent: e.target.checked }))}
              className="mt-1 h-4 w-4 rounded border-navy/30 text-sky focus:ring-sky"
            />
            <span className="text-xs text-navy-muted leading-relaxed">
              I consent to Puffins Play School responding to this message.
            </span>
          </label>
          {errors.consent && <p className="mt-1 text-xs font-semibold text-coral">{errors.consent}</p>}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-navy px-6 py-3 text-sm font-bold text-cream hover:bg-slate-800 transition-colors disabled:opacity-60"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Sending...</span>
            </>
          ) : (
            <span>Send Message</span>
          )}
        </button>
      </form>
    </div>
  );
}
