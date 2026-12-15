# BCT IT SOLUTIONS Website (v2)

Professional IT-agency website + free tools for BCT IT SOLUTIONS (Bangladesh Cyber Tribe).

- **Stack:** Next.js 14 (App Router) + Supabase (database, auth, row level security)
- **Public pages:** Home (slider), Services, Service detail with packages, Order, Tools, Tool pages, About, Contact, Privacy, Terms
- **Admin panel:** `/admin` — manage services, prices, banners, tools, FAQs, testimonials, orders, messages and site settings
- **Old site:** preserved untouched in the `legacy-site-v1` branch

## Admin access
1. In Supabase Dashboard → Authentication → Users, create the admin user (email + password).
2. Add that email to the `admins` table (`insert into admins(email) values ('you@example.com')`).
3. Open `/admin` and log in.

## Env (optional — defaults are built in)
See `.env.example`.

Brand: TeamBCT / BCT IT SOLUTIONS. Pages: services, courses, shop, tools, notices, reviews, track.
