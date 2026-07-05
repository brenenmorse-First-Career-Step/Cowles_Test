# Cowles Custom — Website

A complete static website for Cowles Custom, built to your brand guidelines
(Carbon Black / Cowles Red #C62821 / Aluminum Silver, Saira Condensed + Inter).
No build tools, no frameworks — just HTML, CSS, and vanilla JS. It runs
anywhere, including free GitHub Pages hosting.

## What's inside

```
cowles-site/
├── index.html              Homepage (hero, finder, categories, featured, videos)
├── shop.html               All products w/ category + price filters, sort, search
├── product.html            Product detail template (reads ?id= from the URL)
├── find-by-vehicle.html    Year/Make/Model/Trim part finder
├── resources.html          Install videos + printable guide list
├── about.html              Brand story
├── dealer.html             Dealer program + application form
├── contact.html            Contact info + form
└── assets/
    ├── css/style.css       All styling (brand tokens at the top in :root)
    └── js/
        ├── data.js         ★ Your product catalog — edit products/prices here
        ├── shopify.js      ★ Your Shopify connection — edit this to enable checkout
        └── main.js         Shared header/footer, cart, search (rarely needs edits)
```

The cart persists in the shopper's browser (localStorage) across pages and visits.

## 1. Preview it locally

Just double-click `index.html` — everything works from the file system.
(Optional nicer way: `python3 -m http.server` in this folder, then open
http://localhost:8000.)

## 2. Put it on GitHub + free hosting (GitHub Pages)

1. Create a GitHub account and a new repository (e.g. `cowles-custom-site`).
2. On the repo page click **"uploading an existing file"** and drag this whole
   folder's contents in (or use git: `git init`, `git add .`,
   `git commit -m "Launch"`, `git remote add origin <your repo url>`,
   `git push -u origin main`).
3. In the repo: **Settings → Pages → Source: Deploy from a branch →
   Branch: main / (root) → Save.**
4. In ~1 minute your site is live at `https://YOURNAME.github.io/cowles-custom-site/`.
5. Custom domain (recommended): buy `cowlescustom.com`, add it under
   Settings → Pages → Custom domain, and point a CNAME record at
   `YOURNAME.github.io` with your domain registrar. GitHub gives you free HTTPS.

Every future edit: change the files, commit, push — the site updates itself.

## 3. Connect Shopify so orders are real

This site uses **Shopify cart permalinks** — the simplest, most reliable
integration. When a shopper clicks Checkout, we send them to a URL like
`https://your-store.myshopify.com/cart/VARIANTID:QTY,...` which drops their
items straight into real Shopify checkout. Shopify handles payment, taxes,
shipping, inventory, and order emails. No API keys to leak, nothing to expire.

### Steps (~15 minutes once your Shopify store exists)

1. **Create your Shopify store** (basic plan is fine) and add each product
   from `assets/js/data.js` — same name and price, and set the product's
   **SKU** to match ours (e.g. `CC-BSM-12B`). Upload your real photos there too.
2. **Get each product's variant ID.** Easiest way: visit your public product
   page and add `.json` to the URL —
   `https://your-store.myshopify.com/products/body-side-molding.json` —
   and copy the number at `variants[0].id`.
3. **Open `assets/js/shopify.js`** and fill in:
   - `SHOPIFY_DOMAIN` — e.g. `"cowles-custom.myshopify.com"`
   - the `SHOPIFY_VARIANTS` map — paste each variant ID next to its SKU.
4. Push to GitHub. Done — the Checkout button now opens real Shopify checkout
   with the shopper's exact cart.

### Alternatives, when you're ready to grow

- **Shopify Buy Button SDK** — embeds Shopify's own cart UI in this site;
  more moving parts, same result. Docs: search "Shopify Buy Button JS".
- **Full Shopify theme** — eventually you may want product pages, collections,
  and checkout all inside Shopify (better for hundreds of SKUs and SEO).
  This design translates directly into a Shopify theme; keep this repo as the
  design source of truth.

## 4. Swap in your real photos

Every image spot is a labeled placeholder. To replace them:

1. Put photos in a new `assets/img/` folder.
2. In `assets/js/data.js`, add an `img` field to a product
   (e.g. `img:"assets/img/bsm-black.jpg"`), then in the `art()` helper at the
   bottom of that file you can return an `<img>` when `img` exists — or just
   replace the `art(p.art)` calls with `<img src="${p.img}">` in
   `prodCard()` once all photos are ready.
3. Hero photo: in `index.html`, replace the `<svg>` inside `.truck-stage`
   with `<img src="assets/img/hero.jpg" style="width:100%;height:100%;object-fit:cover">`.

## 5. Make the contact & dealer forms real

Static sites can't send email by themselves. Two easy options:

- **Formspree** (free tier): create a form at formspree.io, then change the
  `<form>` tags in `contact.html` / `dealer.html` to
  `<form action="https://formspree.io/f/YOURID" method="POST">` and remove the
  demo submit handlers at the bottom of those files.
- **Shopify contact page**: once Shopify is live, link to your store's built-in
  contact page instead.

## Other things to update before launch

- Phone number `1-800-123-COWLES` (placeholder) — search & replace in
  `assets/js/main.js` and `contact.html`.
- Email `support@cowlescustom.com` in `contact.html`.
- Social links in `assets/js/main.js` footer (currently `#`).
- Star ratings/review counts in `data.js` are demo values — replace with real
  ones or remove until you have reviews (showing fake reviews can get you in
  trouble with the FTC).
- Privacy Policy / Terms links in the footer need real pages; Shopify can
  generate these for you (Settings → Policies).
