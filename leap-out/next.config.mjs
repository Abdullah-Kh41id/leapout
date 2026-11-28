/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export so Capacitor can load the app from `out/`
  output: "export",
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
