import 'dotenv/config';
import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { processAdmissionEnquiry, processContactMessage } from './server/enquiryService.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  app.set('trust proxy', 1);
  app.use(express.json({ limit: '32kb' }));

  app.get('/api/health', (_req, res) => {
    const dbConfigured = Boolean(
      process.env.SUPABASE_URL?.trim() && process.env.SUPABASE_SERVICE_ROLE_KEY?.trim()
    );
    res.json({
      ok: true,
      mode: dbConfigured ? 'persistent' : 'setup',
    });
  });

  app.post('/api/admissions', async (req, res) => {
    try {
      const clientIp = req.ip || 'unknown';
      const result = await processAdmissionEnquiry(req.body, clientIp);
      res.status(result.httpStatus).json(result.body);
    } catch {
      res.status(500).json({
        saved: false,
        message: 'Unexpected server error while handling your enquiry. Please call +91 99901 01016.',
      });
    }
  });

  app.post('/api/contact', async (req, res) => {
    try {
      const clientIp = req.ip || 'unknown';
      const result = await processContactMessage(req.body, clientIp);
      res.status(result.httpStatus).json(result.body);
    } catch {
      res.status(500).json({
        saved: false,
        message: 'Unexpected server error while sending your message. Please call +91 99901 01016.',
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Puffins Play School server listening on http://localhost:${PORT}`);
  });
}

startServer();
