/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: "export",
  // Emits /route/index.html instead of /route.html so Apache on cPanel can
  // serve both /route and /route/ via its directory index — without this,
  // extensionless URLs 404 on static hosting and Google can't index them.
  trailingSlash: true,
  images: {
    // Static export has no Node server to run Next's image optimizer,
    // so cPanel needs the original files served as-is.
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.officebroker.ae",
      },
    ],
  },
};

module.exports = nextConfig;
