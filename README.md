# MiniWebsite

A website shop that people can install as an app. Makers sell ready-made business websites ($25–$150) and code. The shop owner gets 20% of each sale, and paid plans are $20, $25 and $30 a month.

## Files

| File | What it does |
| --- | --- |
| `index.html` | The whole app: shop, customizer, sell form, plans, earnings |
| `manifest.webmanifest` | App name, icons and colours used when it's installed |
| `sw.js` | Service worker: lets the app open offline |
| `icons/` | App icons (192, 512, Apple touch icon, favicon) |

## Try it on your computer

Installing only works when the app is served from a web address. Opening `index.html` by double-clicking won't do it. From this folder, run:

```
npx serve .
```

Then open the address it prints (for example http://localhost:3000) in Chrome or Edge, and click **Install app** in the top bar.

## Put it online

Host this folder on any HTTPS host, for example GitHub Pages, Netlify or Cloudflare Pages. Then:

- **Android, Chrome, Edge (Windows/Mac):** an **Install app** button appears in the top bar.
- **iPhone/iPad:** open it in Safari, tap Share, then **Add to Home Screen**. The Install app button shows these steps.

## Updating

Whenever you change `index.html` or the icons, change `VERSION` at the top of `sw.js` (for example `mw-v1` → `mw-v2`). That way installed copies download the new version.

## Still a demo

Payments and accounts are not real yet. Listings and purchases are saved only on each person's own device. A real launch needs sign-in, a shared database, and a payment service such as Stripe Connect to split each sale 80/20.
