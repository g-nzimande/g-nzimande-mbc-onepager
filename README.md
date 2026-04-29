# Moment Business Consultants — One Pager

A static, mobile-responsive one-page website for **Moment Business Consultants**
(a SAIPA-registered accounting firm, Pretoria).

Stack: plain HTML + CSS + JS. No build step. Drop the three files onto any
static host (the existing host, Netlify, Vercel, Cloudflare Pages, GitHub Pages, etc.).

## Files

- `index.html` — page markup and copy
- `styles.css` — brand styling (red `#FA003F` on black/white/grey), responsive
- `script.js` — mobile nav toggle, form submit (Formspree), dynamic year

## Local preview

Just open `index.html` in a browser, or run any static server:

```bash
python3 -m http.server 8080
# then visit http://localhost:8080
```

## Wiring up the contact form (Formspree)

The form posts to a Formspree endpoint. Before going live, you need to swap
the placeholder for a real form ID:

1. Sign up / log in at https://formspree.io using **sammabotja@gmail.com**.
2. Create a new form (e.g. "Moment website enquiries").
3. Copy your form endpoint — it looks like `https://formspree.io/f/abcdwxyz`.
4. Open `index.html`, find:

   ```html
   action="https://formspree.io/f/YOUR_FORM_ID"
   ```

   and replace `YOUR_FORM_ID` with the ID from step 3.

5. Submit a test enquiry. The first submission triggers Formspree's
   email-confirmation flow — confirm it from `sammabotja@gmail.com`.

The form already includes a hidden honeypot (`_gotcha`) for spam.

## Deploying

Upload `index.html`, `styles.css`, and `script.js` to your web host's public
directory. No server runtime required.

## Brand

- Primary accent: `#FA003F`
- Neutrals: black, white, grey scale
- Typography: Inter (body) + Space Grotesk (display), loaded from Google Fonts
