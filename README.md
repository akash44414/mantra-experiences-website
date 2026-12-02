# Mantra Experiences LLP — Official Website

**Tagline:** *Travel New Path.*

A bespoke multi-page React + Vite web application for **Mantra Experiences LLP**, covering Domestic Indian Travel, Worldwide Outbound Travel (including Polar expeditions), Inbound South Asia Travel, Destination Weddings, and Corporate Meetings & Incentive programmes.

---

## Technology Stack

- **React 18** & **React Router DOM v6**
- **Vite** (fast development & production bundling)
- **Framer Motion** (accessible, reduced-motion-aware editorial animations)
- **Lucide React** (crisp UI iconography)
- **Custom Responsive CSS** (CSS Variables, CSS Grid, Flexbox; Cormorant Garamond + DM Sans)

---

## Project Structure

```text
MantraWebsite/
├── public/
│   ├── _redirects            # Netlify SPA fallback redirect rule
│   ├── favicon.svg
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/
│   │   ├── common/           # BrandLogo, PageHero, DestinationCard, SafeImage, CtaBanner, PageMeta, Reveal
│   │   ├── enquiry/          # MultiStepEnquiry (4-step form) & EnquiryModal
│   │   └── layout/           # Header (with Mega Menu & Mobile Drawer), Footer, SiteLayout
│   ├── context/
│   │   └── EnquiryContext.jsx
│   ├── data/
│   │   ├── company.js        # Verified offices, phones, emails, hours, social links
│   │   ├── destinationsDomestic.js
│   │   ├── destinationsOutbound.js
│   │   ├── destinationsInbound.js
│   │   ├── destinationsIndex.js
│   │   └── servicesData.js
│   ├── pages/
│   │   ├── HomePage.jsx
│   │   ├── DomesticPage.jsx
│   │   ├── OutboundPage.jsx
│   │   ├── InboundPage.jsx
│   │   ├── DestinationDetailPage.jsx
│   │   ├── DestinationWeddingsPage.jsx
│   │   ├── MeetingsIncentivePage.jsx
│   │   ├── AboutPage.jsx
│   │   ├── ContactPage.jsx
│   │   └── NotFoundPage.jsx
│   ├── styles/
│   │   ├── tokens.css
│   │   └── global.css
│   ├── utils/
│   │   └── enquiryChannels.js
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

---

## Installation & Development Commands

```bash
# Install dependencies
npm install

# Start local development server (http://localhost:5173)
npm run dev

# Build for production (outputs to dist/)
npm run build

# Preview production build locally
npm run preview
```

---

## Enquiry, WhatsApp & Email Integration

- **Multi-Step Enquiry System (`src/components/enquiry/MultiStepEnquiry.jsx`):**
  - **Step 1:** Journey type (`Domestic`, `Outbound`, `Inbound`, `Destination Wedding`, `Meetings & Incentive`)
  - **Step 2:** Travel details with dynamic fields for Destination Weddings (wedding date, guest count) and Meetings & Incentive (organisation name, programme type, participants)
  - **Step 3:** Contact information with field validation
  - **Step 4:** Full summary review with section-level edit controls
- **WhatsApp Integration:** Formats the complete brief and opens `https://wa.me/917042379789` so visitors can review and send directly.
- **Email Draft Integration:** Generates a prefilled `mailto:connect@mantraxp.com` draft including service type and destination in the email subject. No secret credentials are stored in frontend code.

---

## Swapping Official Logo, Leadership, or Testimonials

- **Official Raster Logo:** Place your logo file in `public/logo.png` and pass `customSrc="/logo.png"` to `<BrandLogo />` in `Header.jsx` and `Footer.jsx`.
- **Leadership & Testimonials:** Edit `leadership` and `testimonials` arrays in `src/data/company.js`. Only verified entries placed in those arrays are rendered.
- **Adding Destinations:** Add new entries to `src/data/destinationsDomestic.js`, `src/data/destinationsOutbound.js`, or `src/data/destinationsInbound.js` — routes and detail pages work automatically via `/destinations/:category/:slug`.

---

## Deployment (Netlify)

- **Build command:** `npm run build`
- **Publish directory:** `dist`
- **SPA Routing:** Configured via `public/_redirects` (`/* /index.html 200`).

---

## GitHub Backup Instructions

```bash
git init
git add .
git commit -m "Initial commit: Mantra Experiences LLP website"
git branch -M main
git remote add origin <your-github-repository-url>
git push -u origin main
```
