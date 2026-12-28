/** @type {import('next').NextConfig} */
const nextConfig = {
  // Playwright builds into its own folder (.next-test) so running the tests
  // never clashes with `npm run dev`, which uses .next.
  distDir: process.env.NEXT_DIST_DIR || ".next",
};

export default nextConfig;
