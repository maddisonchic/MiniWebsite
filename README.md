# MiniWebsite

A website shop that people can install as an app. Makers sell ready-made business websites ($25–$150) and code. The shop owner gets 20% of each sale, and paid plans are $20, $25 and $30 a month.

## Files

| File | What it does |
| --- | --- |
| `index.html` | The whole app: shop, customizer, sell form, plans, earnings |
| `firebase-config.js` | Keys for online sign-in (empty = accounts saved on each device) |
| `manifest.webmanifest` | App name, icons and colours used when it's installed |
| `sw.js` | Service worker: lets the app open offline |
| `icons/` | App icons (192, 512, Apple touch icon, favicon) |

## Sign-in

People can browse without an account. Buying, selling and choosing a plan need an account, so the app asks people to sign in or create one at that point.

There are two modes, set in `firebase-config.js`:

- **Device accounts (now, while `apiKey` is empty).** Sign-in works right away, but each account is saved only on the phone or computer where it was made. Passwords are stored as salted SHA-256 hashes, not as plain text.
- **Online accounts (Firebase).** Fill in `firebase-config.js` using the steps at the top of that file. People can then sign in on any device, use **Continue with Google**, and reset a forgotten password by email. It's free on Firebase's starter plan.

Plans, listings and purchases are still saved per account on each device. They move online once there's a database (the next step after Firebase sign-in).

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

Payments are not real yet. Listings and purchases are saved only on each person's own device. A real launch needs Firebase sign-in turned on, a shared database, and a payment service such as Stripe Connect to split each sale 80/20.
