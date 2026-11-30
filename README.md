# Travel Guide — development copy

Requires Node.js 24 and npm. Run `npm install` and `npm run dev`, then open http://localhost:3000.

Copy `.env.example` to `.env.local` and configure your own services as needed. Never commit real credentials. The site includes fallback JSON content. For database features, create your own Supabase project and run `supabase/schema.sql`, then `supabase/dropshipping_migration.sql` if needed; `supabase/seed.sql` is optional sample content. Configure your own admin credentials and a strong random session secret before using `/admin-panel`. Configure your own Formspree endpoint, n8n secret and PayPal sandbox credentials if needed. Set the site URL and review shop/share metadata before deploying. Original branding and sample content are retained; replace them before independent public use unless authorized.
