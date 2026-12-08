# cPanel MySQL & PHP API Setup (Mantra Experiences LLP)

Follow these 4 one-time steps on cPanel to make the `/admin/` Itinerary Importer, `/packages/` Public Catalogue, and `/quote/:slug/` Client Quotes store data permanently in your own MySQL database:

## 1. Create MySQL Database & User in cPanel
1. Log in to **cPanel -> MySQL® Databases**.
2. Create a new database (e.g., `mantraxp_site`).
3. Create a database user with a strong password (e.g., `mantraxp_admin`).
4. Under **Add User to Database**, assign **All Privileges**.

## 2. Import the Database Table (`schema.sql`)
1. Open **cPanel -> phpMyAdmin**.
2. Click your newly created database on the left sidebar.
3. Click **Import** -> select `public/api/schema.sql` (also present inside `dist/api/schema.sql`) -> click **Go**.
4. Verify the `itineraries` table is created.

## 3. Configure `api/config.php`
1. Before uploading (or via cPanel File Manager inside `public_html/api/config.php`), edit `config.php`:
   - Set `DB_NAME`, `DB_USER`, and `DB_PASS` to your cPanel MySQL details.
   - Change `ADMIN_PASSWORD` from the default `MantraAdmin@2026` to your own strong password.
   - Replace `SESSION_SECRET` with a random 32+ character string.
2. Note: `public/api/.htaccess` blocks direct browser access to `config.php` and `schema.sql`.

## 4. Upload Built Website (`dist/`) to `public_html/`
1. Run `npm run build` locally (everything from `public/api/` is automatically copied into `dist/api/`).
2. Upload the **contents of `dist/`** into `public_html/` (merge `.htaccess` if cPanel already has custom SSL/redirect rules).
3. Visit:
   - `https://www.themantraexperiences.com/admin/` to log in and paste/publish itineraries.
   - `https://www.themantraexperiences.com/packages/` to view public uploaded packages.
   - `https://www.themantraexperiences.com/quote/<slug>/` for private client quotations.
