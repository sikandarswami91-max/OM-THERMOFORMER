import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { defineConfig, loadEnv } from 'vite';

const CANONICAL_DOMAIN = 'https://www.omthermoformer.com';

const PUBLIC_SEO_ROUTES = [
  { path: '/', priority: '1.0', changefreq: 'weekly' },
  { path: '/about-us', priority: '0.8', changefreq: 'monthly' },
  { path: '/products', priority: '0.9', changefreq: 'weekly' },
  { path: '/machinery', priority: '0.9', changefreq: 'weekly' },
  { path: '/packaging-solutions', priority: '0.8', changefreq: 'monthly' },
  { path: '/infrastructure', priority: '0.7', changefreq: 'monthly' },
  { path: '/gallery', priority: '0.7', changefreq: 'monthly' },
  { path: '/video-showcase', priority: '0.6', changefreq: 'monthly' },
  { path: '/contact-us', priority: '0.9', changefreq: 'monthly' },
];

export default defineConfig(({ mode }) => {
  const rootDir = import.meta.dirname;
  const frontendRoot = path.resolve(rootDir, 'frontend');
  const env = loadEnv(mode, frontendRoot, 'VITE_');
  const rawSiteUrl = (process.env.VITE_SITE_URL || env.VITE_SITE_URL || '').trim().replace(/\/+$/, '');
  const siteUrl = /^https?:\/\//i.test(rawSiteUrl) ? rawSiteUrl : CANONICAL_DOMAIN;
  const sitemapOrigin = CANONICAL_DOMAIN;
  const gscVerification = (process.env.VITE_GSC_VERIFICATION || env.VITE_GSC_VERIFICATION || '').trim();
  const escapeAttr = (value: string): string =>
    value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  let resolvedOutDir = path.resolve(rootDir, 'dist');

  return {
    root: frontendRoot,
    publicDir: path.resolve(rootDir, 'frontend/public'),
    build: {
      outDir: path.resolve(rootDir, 'dist'),
      emptyOutDir: true,
      sourcemap: false,
      chunkSizeWarningLimit: 650,
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('node_modules')) {
              if (id.includes('framer-motion')) return 'motion';
              if (id.includes('gsap')) return 'gsap';
              if (id.includes('lucide-react')) return 'icons';
            }
          },
        },
      },
    },
    plugins: [
      react(),
      tailwindcss(),
      // Copies frontend/src/assets into outDir so root-relative URLs like
      // "/src/assets/images/..." still resolve in production builds.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        configResolved(config): void {
          resolvedOutDir = path.resolve(config.root, config.build.outDir);
        },
        closeBundle(error?: Error): void {
          if (error) return;
          const srcAssets = path.resolve(rootDir, 'frontend/src/assets');
          const distAssets = path.resolve(resolvedOutDir, 'src/assets');
          if (fs.existsSync(resolvedOutDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, { recursive: true, force: true });
          }
        },
      },
      // Generates sitemap.xml & robots.txt and injects static absolute OG/GSC tags using env vars
      {
        name: 'generate-seo-files',
        apply: 'build',
        transformIndexHtml(html: string) {
          let nextHtml = html;
          const injectedTags: string[] = [];

          if (siteUrl && /^https?:\/\//i.test(siteUrl)) {
            const safeOrigin = escapeAttr(siteUrl);
            const safeImage = escapeAttr(`${siteUrl}/og-image.png`);
            nextHtml = nextHtml
              .replace(
                '<meta property="og:image" content="/og-image.png" />',
                `<meta property="og:image" content="${safeImage}" />`
              )
              .replace(
                '<meta name="twitter:image" content="/og-image.png" />',
                `<meta name="twitter:image" content="${safeImage}" />`
              );
            injectedTags.push(
              `    <link rel="canonical" href="${safeOrigin}/" />`,
              `    <meta property="og:url" content="${safeOrigin}/" />`
            );
          }

          if (gscVerification) {
            injectedTags.push(
              `    <meta name="google-site-verification" content="${escapeAttr(gscVerification)}" />`
            );
          }

          if (injectedTags.length > 0) {
            nextHtml = nextHtml.replace('</head>', `${injectedTags.join('\n')}\n  </head>`);
          }
          return nextHtml;
        },
        closeBundle(error?: Error): void {
          if (error) return;
          if (!fs.existsSync(resolvedOutDir)) return;

          const lastmod = new Date().toISOString().slice(0, 10);
          const urlEntries = PUBLIC_SEO_ROUTES.map(
            (r) => `  <url>
    <loc>${sitemapOrigin}${r.path}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`
          ).join('\n');

          const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlEntries}
</urlset>
`;
          const robotsTxt = `User-agent: *
Allow: /
Disallow: /api/
Disallow: /admin

Sitemap: ${sitemapOrigin}/sitemap.xml
`;
          fs.writeFileSync(path.resolve(resolvedOutDir, 'sitemap.xml'), sitemapXml, 'utf8');
          fs.writeFileSync(path.resolve(resolvedOutDir, 'robots.txt'), robotsTxt, 'utf8');
        },
      },
    ],
    // Pre-bundle pre-installed React hook libraries at boot so lazy discovery
    // with HMR disabled cannot split React across mismatched .vite/deps hashes.
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'lucide-react'],
    },
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': frontendRoot,
      },
    },
    server: {
      // Allow AI Studio Cloud Run preview hosts (dev & shared preview URLs) and localhost
      allowedHosts: ['.run.app', 'localhost', '127.0.0.1'],
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
