# InterVue — Landing Page

Marketing site for **InterVue**, an AI-powered technical interview platform
(collaborative code editor, live video, AI face detection, hiring analytics).

Built with React, Vite and Framer Motion. Fully responsive (desktop, tablet, mobile).

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in /dist
npm run preview    # serve the production build
```

## Configure links

All outbound links live in `src/config.js`:

| Constant        | Purpose                                         |
| --------------- | ----------------------------------------------- |
| `APP_URL`       | Product app (sign-in / sign-up are built on it) |
| `BOT_URL`       | Mock Interview Bot                              |
| `CONTACT_EMAIL` | Footer "Contact" mailto link                    |

## Deploy to GitHub Pages

1. Push this folder to a GitHub repository (default branch `main`).
2. In the repo go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
3. Every push to `main` builds and publishes the site (`.github/workflows/deploy.yml`).

The build uses relative asset paths, so it works under `https://<user>.github.io/<repo>/` and on a custom domain.

## Structure

```
public/            logo, favicon, product screenshots, demo video
src/Landing.jsx    page sections
src/styles.css     base styles + responsive breakpoints
src/config.js      external links
src/components/    role selection modal
```
