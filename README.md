# Wedding Studio — Next.js / React / Supabase

## Setup
1. Install Node.js 22. Run `npm install` and copy `.env.example` to `.env.local`.
2. Create a Supabase project. Run `supabase/schema.sql` once in SQL Editor. Copy project URL and publishable/anon key to `.env.local`. Never use the service-role key in the browser.
3. In Authentication > Users, create the two admin users with strong passwords. Disable public signups in Auth settings. Add their UUIDs in SQL Editor:

```sql
insert into public.admins(user_id) values ('FIRST-USER-UUID'), ('SECOND-USER-UUID');
```

4. `npm run dev`, then visit http://localhost:3000 and `/login`. Run `npm run build` before deployment.
5. Create a private GitHub repo. From this directory:

```bash
git init
git add .
git commit -m "Initial Wedding Studio"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

6. In Vercel choose Add New > Project, import repository, framework Next.js, root directory repo root. Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in Environment Variables. Deploy. Set Supabase Auth Site URL to production URL. Add a custom domain via Vercel if desired.
7. In `/admin`, change the couple's names, ceremony, actual event time (currently midnight Greece time), story and photo URLs. Photos must be hosted at public HTTPS URLs. Public website is shareable at `/`, private guest invitations via Copy icon in Guests. Test the links on a different device.

## Included
Public wedding website with responsive styling, motion reveal, parallax, floating petals, animated invitation, countdown, gallery links and directions. Private login, allowlisted admins, CRUD modules for guests, budget, tables, vendors, tasks, schedule and notes; search, totals and realtime refresh. Website editor. Token-based RSVP with capacity validation and row level security.

## Limitations and production checklist
Not deployed or connected to a live Supabase project. No drag-and-drop floor plan (table cards and assignment dropdown instead), guest photo uploads, music, 3D, dark mode, public schedule, email delivery, file attachments, PWA or export yet. RSVP links are bearer tokens; recipients may forward them and can resubmit. Add expiry, rate limiting, privacy notice/consent for dietary data, backups, and monitoring before public use. Admin pages are client-gated; database RLS is the security boundary. Validate RLS with a non-admin account and anonymous user, verify realtime, invalid tokens, capacity checks, mobile and reduced motion. Table assignments are by name; avoid renaming assigned tables. Confirm wedding details and final photobooth contract value. The budget seed assumes a temporary minimum commitment of €100, not full contract cost. No automated test suite included.
