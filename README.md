# Aadil Ouajaa — Full Stack Developer Portfolio

Modern, multilingual (EN / FR / AR with full RTL support) personal portfolio built with **React**, **Vite**, **Tailwind CSS v4**, **Framer Motion (`motion/react`)**, **react-i18next**, and **EmailJS**.

## Project Structure

```text
├── public/
│   ├── favicon.svg          # Site monogram favicon
│   ├── profile.jpg          # Circular hero portrait (replace with your own photo)
│   ├── cv-en.pdf            # English CV downloaded when EN is active
│   ├── cv-fr.pdf            # French CV downloaded when FR is active
│   ├── cv-ar.pdf            # Arabic CV downloaded when AR is active
│   └── cv.pdf               # Default fallback copy
├── src/
│   ├── components/
│   │   ├── About.tsx
│   │   ├── AnimatedCounter.tsx
│   │   ├── Contact.tsx
│   │   ├── CursorGlow.tsx
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   ├── Navbar.tsx
│   │   ├── ProjectModal.tsx
│   │   ├── Projects.tsx
│   │   ├── SafeImage.tsx
│   │   ├── Skills.tsx
│   │   ├── SocialIcons.tsx
│   │   └── Timeline.tsx
│   ├── data/
│   │   └── portfolio.ts     # Owner contact info, project links, CV paths, EmailJS config
│   ├── hooks/
│   │   ├── useActiveSection.ts
│   │   ├── useTheme.ts
│   │   └── useTypewriter.ts
│   ├── i18n/
│   │   └── index.ts         # Browser language detection, localStorage & RTL syncing
│   ├── locales/
│   │   ├── ar.json          # Arabic translations
│   │   ├── en.json          # English translations
│   │   └── fr.json          # French translations
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── .env.example
└── index.html               # SEO, Open Graph, Twitter cards, JSON-LD, Google Fonts
```

## Setup & Scripts

```bash
npm install
npm run dev      # Starts dev server on http://localhost:3000
npm run build    # Produces optimized production bundle in dist/
npm run preview  # Previews the production build locally
npm run lint     # TypeScript type-checking (tsc --noEmit)
```

## Customization Guide

- **Profile photo:** Replace `public/profile.jpg` with your own square portrait photo (recommended `800×800px` JPG/WebP).
- **CV PDFs:** Replace `public/cv-en.pdf`, `public/cv-fr.pdf`, and `public/cv-ar.pdf` (the download button automatically picks the file matching the active language).
- **Project links & details:** Update `githubUrl`, `demoUrl`, `stack`, and images inside `src/data/portfolio.ts`. Update localized titles and descriptions in `src/locales/en.json`, `src/locales/fr.json`, and `src/locales/ar.json`.
- **Contact form (EmailJS):**
  1. Create a free account at [emailjs.com](https://www.emailjs.com/), connect an email service, and create a template using variables `{{from_name}}`, `{{from_email}}`, and `{{message}}`.
  2. Copy `.env.example` to `.env` and fill in:
     ```env
     VITE_EMAILJS_SERVICE_ID="your_service_id"
     VITE_EMAILJS_TEMPLATE_ID="your_template_id"
     VITE_EMAILJS_PUBLIC_KEY="your_public_key"
     ```
  3. Restart `npm run dev` (or add the same keys in your host's environment variable settings).

## Deployment

### Vercel
1. Push this repository to GitHub.
2. Import the repository at [vercel.com/new](https://vercel.com/new).
3. Keep the detected Vite defaults (`Build Command: npm run build`, `Output Directory: dist`).
4. Add your `VITE_EMAILJS_*` variables under **Settings → Environment Variables** and deploy.

### Netlify
1. Push this repository to GitHub.
2. Choose **Add new site → Import an existing project** in Netlify.
3. Set **Build command** to `npm run build` and **Publish directory** to `dist`.
4. Add your `VITE_EMAILJS_*` variables under **Site configuration → Environment variables** and deploy.
