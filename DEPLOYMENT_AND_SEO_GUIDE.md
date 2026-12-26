# OM THERMOFORMER — Production, Domain & SEO Guide

This guide prepares the existing **OM THERMOFORMER** website for a future custom domain without changing your current Vercel, Render, MongoDB Atlas, or Resend setup.

## 1. Future Custom Domain Targets
- **Frontend (Vercel):** `https://www.omthermoformer.com` (redirect apex `omthermoformer.com` → `www.omthermoformer.com`)
- **Backend (Render):** `https://api.omthermoformer.com`

## 2. DNS Records (when you purchase the domain later)
| Type | Name / Host | Value / Target | Purpose |
|------|-------------|----------------|---------|
| `CNAME` | `www` | `cname.vercel-dns.com` | Vercel frontend |
| `A` | `@` | Vercel apex IP shown in dashboard | Apex redirect to `www` |
| `CNAME` | `api` | `<your-render-service>.onrender.com` | Render backend API |

SSL/HTTPS certificates are automatically provisioned and renewed by both Vercel and Render.

## 3. Environment Variables

### Vercel (Frontend)
| Variable | Current / Future Value |
|----------|------------------------|
| `VITE_SITE_URL` | `https://www.omthermoformer.com` (redeploy after setting so `sitemap.xml`, `robots.txt`, canonical & `og:image` become absolute URLs) |
| `VITE_API_URL` | `https://api.omthermoformer.com` |
| `VITE_GSC_VERIFICATION` | *(Optional)* Google Search Console HTML meta verification code |

### Render (Backend)
| Variable | Purpose |
|----------|---------|
| `NODE_ENV` | `production` |
| `MONGO_URI` | MongoDB Atlas connection string |
| `FRONTEND_URL` | `https://www.omthermoformer.com,https://om-thermoformer.vercel.app` (CORS automatically permits matching apex/www HTTPS variants) |
| `RESEND_API_KEY` | Resend HTTPS API key (port 443) |
| `EMAIL_FROM` | Verified sender email (verify `omthermoformer.com` in Resend for customer confirmation emails) |
| `EMAIL_TO` | Owner notification email |
| `GEMINI_API_KEY` | *(Optional)* Google AI Studio free-tier key for OM AI Assistant & non-PII enquiry summaries |
| `GEMINI_MODEL` | `gemini-2.0-flash` |
| `ADMIN_PASSCODE` | Owner passcode for `/api/enquiries` admin endpoints |

> Never put `MONGO_URI`, `RESEND_API_KEY`, `GEMINI_API_KEY`, or `ADMIN_PASSCODE` in Vercel frontend variables or GitHub.

## 4. Google Search Console Setup (Manual Steps After Domain Is Live)
1. Go to [Google Search Console](https://search.google.com/search-console).
2. Add property: `https://www.omthermoformer.com` (URL prefix) or `omthermoformer.com` (Domain).
3. Verify using **HTML tag** (`VITE_GSC_VERIFICATION` in Vercel + redeploy) or **DNS TXT record**.
4. Open **Sitemaps** → submit `sitemap.xml` (`https://www.omthermoformer.com/sitemap.xml`).
5. Inspect `/` and `/products` via **URL Inspection** → click **Request Indexing**.

## 5. Google Business Profile Checklist (Verified Info Only)
- **Business Name:** `OM THERMOFORMER`
- **Primary Phone:** `+91 9971990101` (WhatsApp: `+91 9198431459`)
- **Address:** `Plot No. 123, Sanjaypur Colony, Ballabgarh, Faridabad, Haryana`
- **Website:** `https://www.omthermoformer.com`
- **Missing info to add manually:** Exact PIN code (6-digit postal code), business opening hours, GSTIN (optional), verified business domain email (`info@omthermoformer.com` once domain is active).
