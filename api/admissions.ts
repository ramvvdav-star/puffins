import { processAdmissionEnquiry } from '../server/enquiryService.js';

interface VercelReq {
  method?: string;
  body?: unknown;
  headers: Record<string, string | string[] | undefined>;
  socket?: { remoteAddress?: string };
}

interface VercelRes {
  status: (code: number) => VercelRes;
  json: (data: unknown) => void;
}

export default async function handler(req: VercelReq, res: VercelRes) {
  if (req.method !== 'POST') {
    res.status(405).json({ saved: false, message: 'Method not allowed.' });
    return;
  }

  try {
    const forwarded = req.headers['x-forwarded-for'];
    const clientIp =
      (Array.isArray(forwarded) ? forwarded[0] : forwarded?.split(',')[0]) ||
      req.socket?.remoteAddress ||
      'unknown';

    const result = await processAdmissionEnquiry(req.body, clientIp.trim());
    res.status(result.httpStatus).json(result.body);
  } catch {
    res.status(500).json({
      saved: false,
      message: 'Unexpected error while processing your enquiry. Please call +91 99901 01016.',
    });
  }
}
