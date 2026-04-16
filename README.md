# Cognexa — Site

Single-file drop-in for Hostinger.

## Files
- `index.php` — entire site (HTML + CSS + JS + PHP form handler)

## Deploy to Hostinger
1. hPanel → **File Manager** → open `public_html/`.
2. **Delete or rename** the existing `index.html` / `index.php` (back it up first).
3. Upload `index.php` into `public_html/`.
4. Done. Visit https://cognexa.co.za — should serve the new site.

## Form
The booking form posts to itself (`index.php`) and sends mail to `info@cognexa.co.za`
via PHP `mail()`. Hostinger has `mail()` enabled on shared hosting by default — no SMTP
setup needed.

If mail doesn't arrive, the alternative is SMTP via PHPMailer + a Hostinger Email account.
Tell me and I'll wire it.

## Customise
- **Accent colour** — change `--accent: #D4FF3A;` (CSS top of file).
- **Phone / email** — search `info@cognexa.co.za` and `+27662412155`.
- **Pricing copy** — `<section id="pricing">`.
- **Testimonials** — `<section id="voices">`.
