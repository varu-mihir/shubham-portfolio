/** @type {import('next').NextConfig} */
const nextConfig = {
  // Thumbnails are served locally from /public/thumbnails, and videos either
  // embed from YouTube (unlisted links) or fall back to /public/videos — no
  // third-party media host is required.
};

export default nextConfig;
