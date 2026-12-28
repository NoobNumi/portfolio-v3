// The site's public address, used for link previews, the canonical URL,
// robots.txt and the sitemap. Set NEXT_PUBLIC_SITE_URL to override it, for
// example to test a preview deployment's link previews.
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://ninavillamin.com").replace(/\/$/, "");
