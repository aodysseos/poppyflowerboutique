# Poppy Flower Boutique – website

The site is static, built with [Astro](https://astro.build). It's hosted free on Netlify and edited through a free admin panel at **/admin** ([Sveltia CMS](https://github.com/sveltia/sveltia-cms)).
It costs €0 a month, apart from the yearly `.cy` domain renewal.

| What | Where |
|---|---|
| Products (79 migrated) | `src/content/products/*.md` |
| Product photos | `src/assets/products/` |
| Shop categories | `src/content/categories/*.json` |
| Homepage / Services text | `src/data/home.json`, `src/data/services.json` |
| About / Privacy text | `src/content/pages/*.md` |
| Phone, WhatsApp, hours, address, analytics IDs | `src/data/site.json` |
| Redirects, caching | `netlify.toml` |

## Hosting: recommended setup

**Cloudflare Pages (free)** serves the HTML, images and fonts together from Cloudflare's edge network. Cloudflare lists a data centre in Nicosia, plus London and many sites around the eastern Mediterranean.
- Everything comes from one domain, so the browser needs only one connection.
- There is no bandwidth cap on the free plan.
- The site also works unchanged on Netlify: `public/_redirects` and `public/_headers` are read by both hosts.

Cloudflare Pages build settings:
- Framework preset: **Astro**
- Build command: `npm run build`
- Output directory: `dist`
- Environment variable: `NODE_VERSION=22`

Separate image hosting (Google Cloud Storage, an image CDN) is **not** needed and would be slower, because it adds a second domain to connect to.

Measured with Lighthouse (mobile, simulated slow 4G):

| Page | Performance | SEO | Accessibility | Layout shift |
|---|---|---|---|---|
| Home | 100 | 100 | 100 | 0 |
| Shop | 100 | 100 | 96 | 0 |
| Product | 100 | 100 | 97 | 0 |

## Daily use: managing products and stock

1. Go to **https://www.poppyflowerboutique.cy/admin** and sign in with GitHub.
2. **Products → New Product**: add a name, price, photos, categories and a description, then click **Save**.
3. The site rebuilds itself and the change is live in about 1 minute.

Stock rules:
- **Stock empty**: unlimited, for made-to-order items.
- **Stock = 0**: the product shows a *Sold out* label and its WhatsApp button changes to "Ask about something similar".
- **Stock 1–3**: the product shows *Only X left*.
- **Status → Hidden**: the product is removed from the site and the sitemap, but kept in the admin for later.
- **Price empty**: the product shows *Price on request*.

Seasonal categories: in **Shop categories**, tick or untick *Show in menu*. For example, show Valentine's Day in January and hide Christmas.
Announcement bar: **Business settings → Announcement bar**.

## SEO: what was preserved

- **The same URLs** as on Squarespace (`/about`, `/services`, `/store`, `/store/bouquets`, `/store/p/olive-plant`, …), so Google's index and backlinks keep working.
- 301 redirects for `/home`, `/home-1` and `/cart`. The bare domain redirects to `www`.
- Every page title, meta description and per-product SEO title and description was copied over.
- Added beyond what Squarespace had:
  - `Florist` (LocalBusiness) structured data with address, phone and opening hours
  - `Product` + `Offer` data on priced products
  - `BreadcrumbList` structured data
  - self-referencing canonicals (Squarespace pointed every category page's canonical at `/store`, which was a bug)
  - SEO text for the category pages
  - XML sitemap at `/sitemap-index.xml` and a `robots.txt`
- Images are converted to WebP at responsive sizes and fonts are self-hosted. Pages are static HTML, so they are much faster than Squarespace, which helps rankings.

## Analytics

- **Google Ads tag `AW-17706463346`**: kept.
- **Google Analytics 4**: create a property at analytics.google.com, then paste the `G-…` ID into **Admin → Business settings → Analytics**.
- Both run under **Google Consent Mode v2** with a cookie banner, as GDPR requires.
- Every WhatsApp button click is sent to GA4 as a `generate_lead` event, including which product was clicked. Mark it as a *key event* in GA4 and import it into Google Ads as a conversion.

## Go-live checklist

1. **Before switching:** in Squarespace, keep the subscription active until the new site is live.
2. In Cloudflare, go to **Workers & Pages → Create → Pages → Connect to Git** and pick `aodysseos/poppyflowerboutique`.
   - Framework preset: **Astro**
   - Build command: `npm run build`
   - Output directory: `dist`
   - Environment variable: `NODE_VERSION=22`

   Check the `….pages.dev` test address before going further.
3. `public/admin/config.yml` already points to `aodysseos/poppyflowerboutique`.
4. Set up admin login. Choose one:
   - **Quick:** create a GitHub *fine-grained personal access token* with read and write access to **Contents** on this repo only. On `/admin`, choose **Sign in with token**.
   - **One-click "Sign in with GitHub":** deploy the free [sveltia-cms-auth](https://github.com/sveltia/sveltia-cms-auth) Cloudflare Worker. Register a GitHub OAuth App with the Worker's callback URL, and put the Worker URL in `base_url` in `public/admin/config.yml`.
5. Move the domain's DNS to Cloudflare (free). This is needed so the bare domain works on Pages, and to redirect it to `www`:
   1. In Cloudflare, go to **Add a domain** and enter `poppyflowerboutique.cy`. Cloudflare imports the existing DNS records; check that any **email (MX) records** came across.
   2. At your **.cy registrar**, replace the nameservers with the two that Cloudflare gives you.
6. Once the domain shows *Active* in Cloudflare:
   1. In the Pages project, go to **Custom domains** and add `www.poppyflowerboutique.cy`. Cloudflare sets up the DNS record and HTTPS.
   2. Delete the old Squarespace `www` and `@` records.
   3. Go to **Rules → Redirect Rules** and create a rule from the template *Redirect from root to WWW* (301).
7. **Google Search Console:**
   1. Verify the domain with a DNS TXT record. If it's already verified, nothing changes.
   2. Submit `https://www.poppyflowerboutique.cy/sitemap-index.xml`.
   3. Use *URL inspection* on the homepage and a few products to request indexing.
8. **Google Business Profile:** check that the website link is still `https://www.poppyflowerboutique.cy`.
9. Watch Search Console → *Pages* for 2–4 weeks for any 404s, and add redirects in `netlify.toml` if needed.
10. Then cancel Squarespace. Do **not** transfer or cancel the domain itself if Squarespace manages it: move its DNS first.

## Local development

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
```
