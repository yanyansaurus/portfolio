/** @type {import('next').NextConfig} */
const nextConfig = {
  // Optimized standalone output — ideal for Docker / self-hosted deployments.
  // Remove this line if deploying exclusively to Vercel (Vercel handles it automatically).
  output: "standalone",

  // Allow next/image to serve local public/ images
  images: {
    remotePatterns: [],
    formats: ["image/avif", "image/webp"],
  },

  // Strict mode catches potential React issues early
  reactStrictMode: true,

  // Security headers
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options",    value: "nosniff"          },
          { key: "X-Frame-Options",            value: "DENY"             },
          { key: "X-XSS-Protection",           value: "1; mode=block"   },
          { key: "Referrer-Policy",            value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy",         value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
