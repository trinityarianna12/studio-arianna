# Multi-Brand Interactive Portfolio Demo

A 100% standalone, zero-backend, static HTML/CSS/JavaScript web app built to showcase custom ordering, booking, digital loyalty cards, automated chat workflows, and real-time owner tracking across multiple business niches.

- **Zero runtime dependencies** — pure static `index.html`, `styles.css`, `brands.js`, and `app.js`
- **Zero API keys or backend required** — runs free 24/7 on Cloudflare Pages
- **Per-brand `localStorage` persistence** — each sample brand keeps independent cart, orders, bookings, loyalty stamps, chat logs, and KPI stats, with a 1-tap **Reset Demo** button

---

## Included Sample Brands & Direct Links

Open the app with a `?brand=` query parameter to deep-link directly to any niche:

| Brand | Niche | Query Param |
| --- | --- | --- |
| **Blush Boba & Tea** | Boba & Cafe | `?brand=cafe` |
| **Built Right Painting & Remodel** | Home Services / Contractors | `?brand=services` |
| **Velvet Room Lounge** | Lounge & Hospitality | `?brand=lounge` |
| **Glow Studio Nails & Lashes** | Beauty & Appointments | `?brand=beauty` |

---

## Quick Customization (`brands.js`)

1. **Edit your portfolio contact link:**  
   Open `brands.js` and update `PORTFOLIO_CONFIG.contactUrl`, `ctaPrompt`, or `ctaLinkText` at the top of the file.
2. **Add a new brand / niche:**  
   Copy any brand object inside the `BRANDS` array in `brands.js`, give it a unique `id` (e.g., `"fitness"` for `?brand=fitness`), and update its `theme` colors, `shop.items`, `booking`, `loyalty`, `chat`, and `admin` text. No HTML or JS changes are required.

---

## Deploy Free 24/7 on Cloudflare Pages

### Option 1: Direct Upload (Fastest — No Git Needed)

1. Log in to the [Cloudflare Dashboard](https://dash.cloudflare.com/) and open **Workers & Pages**.
2. Click **Create** -> **Pages** -> **Upload assets**.
3. Give your project a name (for example, `brand-app-demo`).
4. Drag and drop this folder (containing `index.html`, `styles.css`, `brands.js`, and `app.js`).
5. Click **Deploy site**. Your demo is live 24/7 at `https://<your-project>.pages.dev/` (and deep links like `https://<your-project>.pages.dev/?brand=beauty`).

### Option 2: Connect to GitHub (Auto-Deploy on Push)

1. Push this repository to GitHub.
2. In Cloudflare Dashboard -> **Workers & Pages** -> **Create** -> **Pages** -> **Connect to Git**.
3. Select your repository and branch (`main`).
4. Configure build settings:
   - **Framework preset:** `None`
   - **Build command:** *(leave blank)*
   - **Build output directory:** `demo` *(or `/` if deploying this folder as its own repo root)*
5. Click **Save and Deploy**.

> **Note for `studio-arianna` repo:** If your repository root is already deployed on Cloudflare Pages (e.g., `studioarianna.pages.dev`), pushing this `demo/` folder automatically makes the app live at `https://studioarianna.pages.dev/demo/` (with `?brand=cafe`, `?brand=services`, `?brand=lounge`, and `?brand=beauty`) without changing your main landing page.

---

## Local Preview

You can double-click `index.html` directly or serve the folder locally:

```bash
python3 -m http.server 8080
```

Then visit `http://localhost:8080/?brand=cafe`.
