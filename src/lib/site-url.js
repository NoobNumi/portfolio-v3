// The site's public address, used for link previews, the canonical URL,
// robots.txt and the sitemap.
//
// Set NEXT_PUBLIC_SITE_URL to your domain (for example https://yourname.dev)
// in your host's environment settings. On Vercel the production domain is
// picked up automatically when it isn't set.
const fromVercel = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : null;

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || fromVercel || "http://localhost:3000").replace(/\/$/, "");
