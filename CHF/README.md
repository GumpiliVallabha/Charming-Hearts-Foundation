# Charming Hearts Foundation — website

A seven-page static website for **Charming Hearts Foundation (CHF)** and its education unit, **Charming Education & Skills Institute (CESI)**.

The site is plain HTML, CSS and JavaScript. There is no build step, database or framework to maintain. It can be hosted on any static host; Netlify is recommended because the three forms are already configured for Netlify Forms.

---

## Pages

| File | Purpose |
| --- | --- |
| `index.html` | Home: the CHF / CESI relationship, four programme pillars, CESI pathways, gallery preview and giving preview. |
| `about.html` | The foundation's story, mission, vision, values, structure and team roles. |
| `programmes.html` | Social welfare, women's empowerment, child development and community services. |
| `cesi.html` | CESI learning tracks, internships, registration form and course FAQs. |
| `gallery.html` | Thirteen photographs from the CHF / CESI archive with an accessible lightbox. |
| `get-involved.html` | Giving, volunteering, partnership and the support form. |
| `contact.html` | General enquiry form, topic shortcuts, response note and contact FAQs. |

Shared design files:

- `assets/css/base.css` — design tokens, typography, buttons and form controls.
- `assets/css/site.css` — announcement bar, header, mobile navigation, hero, footer and shared bands.
- `assets/css/pages.css` — page-specific layouts and responsive rules.
- `assets/js/main.js` — navigation, scroll reveals, forms, lightbox and privacy dialog.
- `assets/fonts/` — self-hosted Fraunces and Manrope web fonts.
- `assets/img/opt/` — optimised images used by the site.
- `assets/source/` — original photographs downloaded from the supplied Google Drive folders.

`_build/` contains the editable page bodies, the assembly script used to create the six inner pages and a small local preview server. It is **not** needed on the live server, but it is useful if you want to rebuild the pages after editing the shared header or footer. You may delete `_build/` from the published upload if you prefer.

---

## Preview locally

In PowerShell, from this folder:

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File _build\serve.ps1
```

Open <http://localhost:4173>.

Any static file server works too. Opening the HTML files directly also displays the site, but a local server gives more accurate behaviour.

**Form preview note:** when the site runs on `localhost` or from a `file://` path, the JavaScript shows an honest "Preview mode" success message instead of sending anything. Forms begin delivering only after the site is published with Netlify form handling enabled.

---

## Publish with Netlify

1. Create a Netlify account and choose **Add new site → Deploy manually**.
2. Drag this entire folder (the folder containing `index.html`) into the deploy area.
3. Wait for the deploy to finish and open the temporary site URL.
4. In Netlify, open **Forms**. The three forms should be detected automatically:
   - `contact-enquiry`
   - `cesi-registration`
   - `get-involved`
5. Add notification email addresses under **Forms → Form notifications** so submissions reach the right inbox.
6. Add your real domain under **Domain management**, then update the placeholder domain in `sitemap.xml` and enable the sitemap line in `robots.txt`.

The forms use `data-netlify="true"`, a hidden `form-name` field and a honeypot field. No server code is required.

A Netlify `_headers` file is included so fonts and images cache efficiently. Delete it if your host does not support custom headers.

If you prefer another host, the site still works, but the built-in form handling will not deliver messages. In that case, connect each form to your own form service or replace the `fetch("/", …)` call in `assets/js/main.js` with your endpoint.

---

## Add the real contact and payment details

The site deliberately contains **no invented email address, phone number, office address, bank account or payment link**. Add only details that CHF has verified.

Suggested places to update:

- `contact.html` — add a direct email/phone block in the left-hand aside above the response note, and any office address if one should be public.
- `get-involved.html` — if online giving is introduced, add the verified payment route and a short note on acknowledgement. Keep the existing warning against unverified accounts.
- The footer (`index.html` and every page) — add a verified contact line beside the privacy link if desired.
- `site.webmanifest` — change `start_url` and `scope` from `/` if the site is published in a subfolder.

Please keep the wording honest: do not promise tax relief, registration numbers, impact totals or accreditations unless they are confirmed.

The copy also promises a reply "within two working days" and describes each programme as currently offered. Please confirm both before publishing, and adjust the response time in `contact.html`, `cesi.html`, `get-involved.html` and the form success notes if needed.

---

## Replace or add photographs

1. Put the new original in `assets/source/`.
2. Create optimised versions in `assets/img/opt/` using the same naming pattern, for example `p14-900.jpg` and `p14-1800.jpg`. Keep the aspect ratio in the `width` and `height` attributes.
3. Update the relevant `<img src>`, `srcset`, `sizes`, `width` and `height` values in the page.
4. For the gallery, update the button's `data-full` and `data-caption` values as well.

Use photographs only with the permission of the people shown. If someone asks to be removed, remove the image promptly.

---

## Editing the shared header or footer

The header, footer, privacy dialog and scripts live in each built page. `index.html` is the reference version.

If you change the header or footer in `index.html` and want all six inner pages to match:

1. Keep the page bodies in `_build/*.html` up to date.
2. In PowerShell, run:

   ```powershell
   powershell -NoProfile -ExecutionPolicy Bypass -File _build\assemble.ps1
   ```

The script copies the chrome from `index.html`, inserts each inner page body, and updates the page title, meta description, Open Graph tags and `aria-current` navigation state.

If you prefer to edit the HTML directly, that is completely valid — just update the same block in all seven files.

---

## Accessibility and quality notes

- Each page has one `h1`, a logical heading order, a skip link, visible focus styles and labelled form fields.
- The mobile menu, lightbox and privacy dialog support keyboard use and Escape.
- Motion respects `prefers-reduced-motion`.
- Images use descriptive alt text or are marked decorative. Gallery captions are intentionally neutral.
- Lighthouse checks on all seven pages score **100 for accessibility, best practices and SEO**.
- The site works without JavaScript for reading; the reveal animations are disabled and all content remains visible.
- Keep body text at the current contrast levels if you change the colour palette.

---

## Credits

- Logo and photographs: Charming Hearts Foundation / CESI, supplied by the organisation.
- Typefaces: **Fraunces** and **Manrope**, served from `assets/fonts/` under the SIL Open Font License.
- Design and front-end code: prepared for Charming Hearts Foundation.

© Charming Hearts Foundation. CESI is the education and skills unit of CHF.
