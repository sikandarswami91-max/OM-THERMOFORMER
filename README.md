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

Set these environment variables in the Vercel project settings before deploying to production.

- `MONGO_URI` — MongoDB connection string. Production enquiry storage requires MongoDB.
- `EMAIL_HOST` = `smtp.resend.com`
- `EMAIL_PORT` = `465`
- `EMAIL_SECURE` = `true`
- `EMAIL_USER` = `resend`
- `EMAIL_PASS` — Resend API key
- `EMAIL_FROM` — sender address on a domain verified in Resend
- `EMAIL_TO` — enquiry notification recipient
- `ADMIN_PASSCODE` — private admin passcode

Leave `VITE_API_URL` unset for same-origin API requests. After deployment, check `/api/health` for database and email configuration. Resend's test sender only permits delivery to the account email until a domain is verified.