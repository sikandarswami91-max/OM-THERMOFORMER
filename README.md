# OM THERMOFORMER

Corporate website for **OM THERMOFORMER**, showcasing thermoforming machinery, industrial packaging products, and thermoplastic sheets with an online enquiry system.

## Tech Stack

- React, Vite, TypeScript, Tailwind CSS
- Node.js, Express, MongoDB

## Local Development

```bash
npm install
npm run dev
```

For production builds:

```bash
npm run build
```

## Note

Environment configuration, deployment settings, and internal documentation are intentionally excluded from this public repository.

## Deploy on Vercel

Import this repository into Vercel with the project root set to the repository root. The Vite preset builds `dist` and the `api` directory provides the Express API as a Vercel Function. Enable Git integration for automatic deployments on pushes to `main`.

Set these environment variables in the Render dashboard before deploying to production.

- `MONGO_URI` — MongoDB connection string. Production enquiry storage requires MongoDB.
- `RESEND_API_KEY` — Resend API key (starts with `re_`).
- `EMAIL_FROM` — verified sender address in Resend (not `onboarding@resend.dev` for production).
- `EMAIL_TO` — enquiry notification recipient (business owner).
- `ADMIN_PASSCODE` — private admin passcode

Leave `VITE_API_URL` unset for same-origin API requests. After deployment, check `/api/health` for database and email configuration. Resend's test sender only permits delivery to the account email until a domain is verified. Emails use the Resend HTTPS API (`https://api.resend.com/emails`), not SMTP/Nodemailer.