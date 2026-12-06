# Opas Assistant

A free static office portal starter for GitHub Pages + Supabase.

## Included
- Kitchen lunch orders
- Guest tea / coffee / lunch requests
- Meeting room bookings
- Meeting status: Booked / Running / Closed
- Live refresh for connected users

## Important
GitHub Pages hosts the website files; it does not store shared orders. Supabase provides the shared database. This starter uses an open demo policy so anyone with the website link can read, add, and update records. Do not use it for confidential information or a real office rollout until authentication and admin permissions are added.

## Setup

1. Create a free Supabase project at https://supabase.com.
2. In Supabase, open **SQL Editor**, create a new query, paste all of `supabase-setup.sql`, and run it.
3. In Supabase, open **Project Settings → API**. Copy the Project URL and the `anon` / publishable public key.
4. Open `app.js` and replace:
   - `PASTE_YOUR_SUPABASE_PROJECT_URL`
   - `PASTE_YOUR_SUPABASE_ANON_KEY`
5. Upload `index.html`, `app.js`, `supabase-setup.sql`, and this README to your GitHub repository.
6. In GitHub repository, open **Settings → Pages**. Under Build and deployment choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
7. Wait for the Pages URL to appear in Settings → Pages.

## Next improvements for real office use
- Add login and role-based admin access.
- Prevent overlapping room reservations.
- Configure office-specific rooms, meal options, and working hours.
- Add export/reporting and notifications.
