import crypto from 'node:crypto';

export interface ServiceResponse {
  httpStatus: number;
  body: {
    saved: boolean;
    setupMode?: boolean;
    enquiryId?: string;
    submittedAt?: string;
    status?: string;
    message: string;
  };
}

interface RateBucket {
  count: number;
  resetAt: number;
}

const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX_REQUESTS = 10;
const rateBuckets = new Map<string, RateBucket>();

export function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  if (rateBuckets.size > 500) {
    for (const [key, bucket] of rateBuckets.entries()) {
      if (bucket.resetAt <= now) rateBuckets.delete(key);
    }
  }
  const existing = rateBuckets.get(ip);
  if (!existing || existing.resetAt <= now) {
    rateBuckets.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return true;
  }
  if (existing.count >= RATE_MAX_REQUESTS) {
    return false;
  }
  existing.count += 1;
  return true;
}

function sanitizeText(value: unknown, maxLength = 300): string {
  if (typeof value !== 'string') return '';
  return value
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/[<>]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function generateEnquiryId(prefix: 'ADM' | 'MSG'): string {
  const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const randomPart = crypto.randomBytes(2).toString('hex').toUpperCase();
  return `PUF-${prefix}-${datePart}-${randomPart}`;
}

function isSupabaseConfigured(): boolean {
  const url = process.env.SUPABASE_URL?.trim();
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  return Boolean(url && key && url.startsWith('https://'));
}

async function persistToSupabase(table: string, row: Record<string, unknown>): Promise<void> {
  const baseUrl = process.env.SUPABASE_URL!.trim().replace(/\/$/, '');
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!.trim();

  const res = await fetch(`${baseUrl}/rest/v1/${table}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      apikey: serviceKey,
      Authorization: `Bearer ${serviceKey}`,
      Prefer: 'return=minimal',
    },
    body: JSON.stringify(row),
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => 'Unknown database error');
    throw new Error(`Database write failed (${res.status}): ${errText.slice(0, 180)}`);
  }
}

async function notifySchoolIfConfigured(subject: string, lines: string[]): Promise<void> {
  const resendKey = process.env.RESEND_API_KEY?.trim();
  const toEmail = process.env.SCHOOL_NOTIFICATION_EMAIL?.trim();
  if (!resendKey || !toEmail) return;

  const html = `<div style="font-family:sans-serif;line-height:1.6;">${lines
    .map((line) => `<p>${escapeHtml(line)}</p>`)
    .join('')}</div>`;

  await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${resendKey}`,
    },
    body: JSON.stringify({
      from: 'Puffins Play School Website <onboarding@resend.dev>',
      to: [toEmail],
      subject: sanitizeText(subject, 140),
      html,
    }),
  }).catch(() => {
    // Notification failure should not fail saved enquiry confirmation
  });
}

function isSpamAttempt(payload: Record<string, unknown>): boolean {
  if (typeof payload.honeypot === 'string' && payload.honeypot.trim().length > 0) {
    return true;
  }
  if (typeof payload.formLoadedAt === 'number') {
    const elapsed = Date.now() - payload.formLoadedAt;
    if (elapsed >= 0 && elapsed < 1200) {
      return true;
    }
  }
  return false;
}

const VALID_PROGRAMS = new Set([
  'Playgroup',
  'Pre-Nursery',
  'Nursery',
  'Kindergarten',
  'Daycare',
]);

export async function processAdmissionEnquiry(
  rawBody: unknown,
  clientIp: string
): Promise<ServiceResponse> {
  if (!checkRateLimit(clientIp)) {
    return {
      httpStatus: 429,
      body: {
        saved: false,
        message: 'Too many enquiries sent from your network. Please wait a few minutes or call +91 99901 01016.',
      },
    };
  }

  if (!rawBody || typeof rawBody !== 'object' || Array.isArray(rawBody)) {
    return {
      httpStatus: 400,
      body: { saved: false, message: 'Invalid enquiry payload.' },
    };
  }

  const payload = rawBody as Record<string, unknown>;
  if (isSpamAttempt(payload)) {
    return {
      httpStatus: 400,
      body: { saved: false, message: 'Enquiry could not be verified. Please try submitting normally.' },
    };
  }

  const parentName = sanitizeText(payload.parentName, 120);
  const childName = sanitizeText(payload.childName, 120);
  const childDob = sanitizeText(payload.childDob, 20);
  const preferredProgram = sanitizeText(payload.preferredProgram, 60);
  const contactNumber = sanitizeText(payload.contactNumber, 25);
  const email = sanitizeText(payload.email, 160).toLowerCase();
  const preferredVisitDate = sanitizeText(payload.preferredVisitDate, 20);
  const message = sanitizeText(payload.message, 1000);
  const consent = payload.consent === true;

  const today = new Date().toISOString().split('T')[0];

  if (parentName.length < 2 || childName.length < 2) {
    return {
      httpStatus: 400,
      body: { saved: false, message: 'Please provide both parent/guardian name and child’s name.' },
    };
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(childDob) || childDob > today) {
    return {
      httpStatus: 400,
      body: { saved: false, message: 'Please provide a valid date of birth for your child.' },
    };
  }
  if (!VALID_PROGRAMS.has(preferredProgram)) {
    return {
      httpStatus: 400,
      body: { saved: false, message: 'Please select a valid program option.' },
    };
  }
  const phoneDigits = contactNumber.replace(/\D/g, '');
  if (phoneDigits.length < 10 || phoneDigits.length > 15) {
    return {
      httpStatus: 400,
      body: { saved: false, message: 'Please provide a valid 10-digit contact number.' },
    };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return {
      httpStatus: 400,
      body: { saved: false, message: 'Please provide a valid email address.' },
    };
  }
  if (preferredVisitDate && (!/^\d{4}-\d{2}-\d{2}$/.test(preferredVisitDate) || preferredVisitDate < today)) {
    return {
      httpStatus: 400,
      body: { saved: false, message: 'Preferred visit date must be today or a future date.' },
    };
  }
  if (!consent) {
    return {
      httpStatus: 400,
      body: { saved: false, message: 'Consent to be contacted is required.' },
    };
  }

  if (!isSupabaseConfigured()) {
    return {
      httpStatus: 200,
      body: {
        saved: false,
        setupMode: true,
        message:
          'Online enquiry storage is currently in Setup Mode because server database credentials (SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY) have not been configured yet. Your enquiry was NOT saved online.',
      },
    };
  }

  const enquiryId = generateEnquiryId('ADM');
  const submittedAt = new Date().toISOString();

  await persistToSupabase('admission_enquiries', {
    enquiry_id: enquiryId,
    parent_name: parentName,
    child_name: childName,
    child_dob: childDob,
    preferred_program: preferredProgram,
    contact_number: contactNumber,
    email,
    preferred_visit_date: preferredVisitDate || null,
    message: message || null,
    consent_given: true,
    status: 'new',
    created_at: submittedAt,
  });

  await notifySchoolIfConfigured(`New Admission Enquiry: ${childName} (${preferredProgram})`, [
    `Reference: ${enquiryId}`,
    `Parent/Guardian: ${parentName}`,
    `Child's Name: ${childName} (DOB: ${childDob})`,
    `Preferred Program: ${preferredProgram}`,
    `Phone: ${contactNumber}`,
    `Email: ${email}`,
    preferredVisitDate ? `Preferred Visit Date: ${preferredVisitDate}` : 'Preferred Visit Date: Not specified',
    message ? `Message: ${message}` : '',
  ].filter(Boolean));

  return {
    httpStatus: 201,
    body: {
      saved: true,
      setupMode: false,
      enquiryId,
      submittedAt,
      status: 'new',
      message:
        'Thank you! Your admission enquiry has been recorded safely. Our school team will reach out to you soon.',
    },
  };
}

export async function processContactMessage(
  rawBody: unknown,
  clientIp: string
): Promise<ServiceResponse> {
  if (!checkRateLimit(clientIp)) {
    return {
      httpStatus: 429,
      body: {
        saved: false,
        message: 'Too many messages sent recently. Please wait a few minutes or call +91 99901 01016.',
      },
    };
  }

  if (!rawBody || typeof rawBody !== 'object' || Array.isArray(rawBody)) {
    return {
      httpStatus: 400,
      body: { saved: false, message: 'Invalid contact payload.' },
    };
  }

  const payload = rawBody as Record<string, unknown>;
  if (isSpamAttempt(payload)) {
    return {
      httpStatus: 400,
      body: { saved: false, message: 'Submission could not be verified.' },
    };
  }

  const name = sanitizeText(payload.name, 120);
  const phone = sanitizeText(payload.phone, 25);
  const email = sanitizeText(payload.email, 160).toLowerCase();
  const subject = sanitizeText(payload.subject, 120) || 'General School Enquiry';
  const message = sanitizeText(payload.message, 1000);
  const consent = payload.consent === true;

  if (name.length < 2) {
    return { httpStatus: 400, body: { saved: false, message: 'Please enter your name.' } };
  }
  const phoneDigits = phone.replace(/\D/g, '');
  if (phoneDigits.length < 10 || phoneDigits.length > 15) {
    return { httpStatus: 400, body: { saved: false, message: 'Please provide a valid phone number.' } };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { httpStatus: 400, body: { saved: false, message: 'Please provide a valid email address.' } };
  }
  if (message.length < 10) {
    return { httpStatus: 400, body: { saved: false, message: 'Please enter a message of at least 10 characters.' } };
  }
  if (!consent) {
    return { httpStatus: 400, body: { saved: false, message: 'Consent to be contacted is required.' } };
  }

  if (!isSupabaseConfigured()) {
    return {
      httpStatus: 200,
      body: {
        saved: false,
        setupMode: true,
        message:
          'Online contact storage is currently in Setup Mode because server database credentials (SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY) have not been configured yet. Your message was NOT saved online.',
      },
    };
  }

  const enquiryId = generateEnquiryId('MSG');
  const submittedAt = new Date().toISOString();

  await persistToSupabase('contact_messages', {
    enquiry_id: enquiryId,
    name,
    phone,
    email,
    subject,
    message,
    consent_given: true,
    status: 'new',
    created_at: submittedAt,
  });

  await notifySchoolIfConfigured(`New Website Message: ${subject}`, [
    `Reference: ${enquiryId}`,
    `Name: ${name}`,
    `Phone: ${phone}`,
    `Email: ${email}`,
    `Topic: ${subject}`,
    `Message: ${message}`,
  ]);

  return {
    httpStatus: 201,
    body: {
      saved: true,
      setupMode: false,
      enquiryId,
      submittedAt,
      status: 'new',
      message: 'Thank you! Your message has been received and our team will reply soon.',
    },
  };
}
