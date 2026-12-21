# Vishvas Gujarati Web

Build a single-page website in Gujarati language for a chiropractic clinic in Rajkot, India. All text on the website must be in Gujarati script. The design should feel clean, trustworthy, and calming — like a professional healthcare clinic, not a generic template. Use soft greens and whites as the primary palette, with warm gold accents. Mobile-first layout.

Clinic Details (use exactly as given):

Clinic Name: Vishvas Clinic

Doctor: Dr. Khushali H. Patel

Specialty: Chiropractor (Female)

Tagline (in Gujarati): "વિશ્વાસ સાથે સારવાર, દવા વગર રાહત"

Address: Vishvas Clinic, Ramnagar 6, Nr. Akshar Day School, Kothariya Chowkdi, Rajkot, Gujarat 360002

Instagram: https://www.instagram.com/vishvas_clinic_2019/

Google Maps link: https://maps.app.goo.gl/ZttyqMB9EEZNJdxz7

Page Sections (in order):

1. Hero Section

Large heading in Gujarati: "મણકા અને સાંધાના દુખાવામાંથી કાયમી રાહત"

Subheading: "કોઈ દવા નહીં | કોઈ ઈન્જેક્શન નહીં | કોઈ ઓપરેશન નહીં"

Two CTA buttons: "અત્યારે સંપર્ક કરો" (WhatsApp link, placeholder number) and "ક્લિનિક શોધો" (links to Google Maps URL above)

Soft background — either a light green gradient or a calm clinic illustration. No stock photo placeholders.

2. About the Doctor

Heading: "ડૉ. ખુશાલી એચ. પટેલ વિશે"

Short paragraph in Gujarati explaining she is a trusted female chiropractor in Rajkot, practicing drug-free bone setting (Bone Setting) therapy to provide lasting relief from joint and spine pain.

Add a subtle badge or label: "મહિલા કાઇરોપ્રેક્ટર"

3. Services / Conditions Treated

Heading: "આ દુખાવાઓ માં અમે મદદ કરીએ છીએ"

Display these as icon cards in a 2 or 3 column grid. Each card has a simple icon and label in Gujarati:

ડોકનો દુખાવો (Neck Pain)

હાથનો દુખાવો (Arm Pain)

કમરનો દુખાવો (Back Pain)

પગનો દુખાવો (Leg Pain)

ગોઠણનો દુખાવો (Knee Pain)

હાથ-પગમાં ચડતી ખાલી (Numbness / Tingling)

કોણીનો દુખાવો (Elbow Pain)

ખભાનો દુખાવો (Shoulder Pain)

4. Why Choose Us

Heading: "અમને કેમ પસંદ કરશો?"

Three horizontal cards or feature blocks:

🌿 "દવા વગર સારવાર" — Bone Setting પદ્ધતિથી, કોઈ દવા, ઈન્જેક્શન કે ઓપરેશન વિના

⚕️ "અનુભવી મહિલા ડૉક્ટર" — મહિલા દર્દીઓ માટે સુરક્ષિત અને આરામદાયક વાતાવરણ

💫 "વિશ્વાસ અને કાળજી" — દર્દીનો વિશ્વાસ અમારી સૌથી મોટી તાકાત

5. How It Works (Simple 3-step flow)

Heading: "સારવાર કેવી રીતે થાય છે?"

Step 1: "તમારી સમસ્યા જણાવો" — ક્લિનિકમાં આવો અથવા ફોન કરો

Step 2: "તપાસ અને નિદાન" — ડૉ. ખુશાલી તમારી સ્થિતિ સમજશે

Step 3: "Bone Setting સારવાર" — દવા વગર, ધીરે ધીરે રાહત

6. Contact & Location

Heading: "અમારો સંપર્ક કરો"

Address block (as given above)

Embed Google Maps iframe for: https://maps.app.goo.gl/ZttyqMB9EEZNJdxz7

WhatsApp CTA button: "WhatsApp પર સંપર્ક કરો" (use placeholder number, I will fill it in)

Instagram link button: "Instagram પર ફૉલો કરો" → https://www.instagram.com/vishvas_clinic_2019/

7. Footer

"© 2025 Vishvas Clinic, Rajkot. સર્વ હક્કો સુરક્ષિત."

Small Instagram icon linking to the profile

Design Notes:

Font: Use a clean Google Font that supports Gujarati script — Noto Sans Gujarati is preferred

Color palette: Primary #2D7D46 (forest green), Background #F9FDF9, Accent #C9A84C (warm gold), Text #1A1A1A

Rounded cards, soft shadows, no harsh borders

All section headings in Gujarati, bold and prominent

Smooth scroll navigation

Sticky top navbar with clinic name and a "સંપર્ક કરો" button

Fully responsive — most visitors will be on mobile

Paste this into Lovable and it should generate a solid first draft. You'll want to go back and fill in the actual WhatsApp number once it's built. Let me know if you want me to adjust the tone, add a testimonials section, or translate anything specific.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://vishvas-clinic.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/500c1c72-3293-452e-a60e-ce3dff5559b2).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Hosting on GitHub Pages

Every push to `main`, including edits synced from Lovable, builds the site as static pages and publishes it with [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml).

- **Live site**: https://dharmeshdencircle-dev.github.io/vishvas-clinic/
- All images are stored in this repository (`src/assets/` and `public/`), so the site does not depend on Lovable.

### Connecting a custom domain

1. At the domain provider, add these DNS records:
   - Four `A` records for the root domain: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - One `CNAME` record for `www` pointing to `dharmeshdencircle-dev.github.io`
2. In **Settings → Pages → Custom domain**, enter the domain and save. Tick **Enforce HTTPS** once GitHub has issued the certificate.
3. In the **Actions** tab, run **Deploy to GitHub Pages** again. This step is required: the build then switches page paths, canonical links, social tags, `robots.txt` and the sitemap to the new domain. No code change is needed.
