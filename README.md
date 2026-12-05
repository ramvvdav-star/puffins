# Puffins Play School — Website & Admissions Platform

Official web application for **Puffins Play School** (Plot 1/2, Nangloi–Najafgarh Road, Kotla Vihar Phase 4, Tilangpur Kotla, New Delhi – 110043).

## Local Development

```bash
npm install
npm run dev
```

The app runs on `http://localhost:3000` with Express API routes (`/api/admissions`, `/api/contact`, `/api/health`) and Vite middleware.

## Centralized Content Configuration

School details, announcements, programs, activities, gallery assets, and FAQs live in `src/config/`:

- `src/config/schoolInfo.ts`: Verified NAP details, WhatsApp prefilled message, announcement banner, editable opening hours placeholder, editable vision/mission drafts, social media links, and parent testimonials.
- `src/config/programs.ts`: Proposed programs (`Playgroup`, `Pre-Nursery`, `Nursery`, `Kindergarten`, `Daycare`) with suggested age ranges clearly marked for school confirmation.
- `src/config/activities.ts`: Learning Beyond Books experiences, illustrative daily routine, activities catalog, and `upcomingEvents` list.
- `src/config/gallery.ts`: Gallery items and categories (add authorized school photos here).
- `src/config/admissions.ts`: Proposed 5-step admission process and editable FAQ items.

## Persistent Storage & Email Notifications (Supabase + Resend)

Without database credentials configured, the `/api/admissions` and `/api/contact` endpoints run safely in **Setup Mode** (validating inputs and offering direct WhatsApp / phone handoff without showing a false saved confirmation).

To enable persistent database storage:

1. Create a Supabase project and run the SQL in `supabase/schema.sql` inside the Supabase SQL Editor.
2. Add the following **server-side** environment variables (never prefix with `VITE_`):
   - `SUPABASE_URL`: Your Supabase project URL
   - `SUPABASE_SERVICE_ROLE_KEY`: Your Supabase service role key
3. (Optional) To enable instant school email notifications on new enquiries:
   - `RESEND_API_KEY`: Your Resend API key
   - `SCHOOL_NOTIFICATION_EMAIL`: Destination email address for enquiries

## Vercel Deployment

1. Push the repository to GitHub/GitLab/Bitbucket and import it into Vercel.
2. Vercel automatically detects `vercel.json`:
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - SPA Rewrites: Configured for all client routes while preserving `/api/*` serverless functions.
3. Add `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, and optional notification keys under **Project Settings → Environment Variables**.
4. Deploy.
