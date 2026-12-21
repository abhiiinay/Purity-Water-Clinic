# Purity Water Clinic — website

React + Vite build of the Purity Water Clinic home page (design "Home page — v8").

## Run it

Needs Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev       # local preview at http://localhost:5173
npm run build     # production files in /dist
npm run preview   # serve the production build
```

Upload the contents of `dist/` to any static host (Netlify, Vercel, cPanel, etc.).

## Where things are

```
src/
  data/content.js      All text, phone numbers, WhatsApp link, address and map link
  components/          One component + one stylesheet per section
    TopBar, Header (with mobile menu), Hero, WhyUs, Services,
    Products, Booking, Promises, Clients, Contact, Footer, Icon
  assets/images/       Photos, logo and client logos
  index.css            Colours, fonts, spacing tokens and shared button styles
```

## Before going live

- **Map:** the pin uses `contact.mapLocation` in `src/data/content.js` (the clinic's position from its
  Google Maps listing). The "Open in Google Maps" button uses `contact.mapLink`.
- **Domain:** `index.html`, `public/robots.txt` and `public/sitemap.xml` use `https://puritywaterclinic.com/`.
  Change them if the site goes live on a different address.
- **Search Console:** after launch, add the site in Google Search Console and submit `sitemap.xml`.
- **WhatsApp:** uses the same number as the phone line (`wa.me/919544336002`). Change `whatsappHref`
  and `whatsappDisplay` if it is different.
- **Logo:** `logo.webp` is only 208px wide. A larger PNG or an SVG of the logo will look sharper on phones.

## Responsive behaviour

| Width        | Layout                                                                        |
|--------------|-------------------------------------------------------------------------------|
| 1180px +     | Photo beside the headline; 4 services and 4 products per row                  |
| 960–1179px   | Photo below the headline                                                      |
| below 960px  | Menu collapses behind a button                                                |
| below 1100px | 2 services and 2 products per row                                             |
| below 1024px | Contact card above the map                                                    |
| below 760px  | Booking steps become a vertical timeline                                      |
| below 600px  | Everything in one column; buttons full width                                  |
