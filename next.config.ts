import type { NextConfig } from "next";

const IOS = "https://apps.apple.com/nl/app/calcuu-app-voor-schilders/id1609226426";
const ANDROID = "https://play.google.com/store/apps/details?id=com.calcuu.calcuu";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    return [
      // QR-code: telefoons direct naar hun store, al op de server.
      { source: "/app", has: [{ type: "header", key: "user-agent", value: ".*(iPhone|iPad|iPod).*" }], destination: IOS, permanent: false },
      { source: "/app", has: [{ type: "header", key: "user-agent", value: ".*Android.*" }], destination: ANDROID, permanent: false },
      // Oude en alternatieve adressen.
      { source: "/download", destination: "/app", permanent: true },
      { source: "/coming-soon", destination: "/", permanent: true },
      { source: "/contact", destination: "/support", permanent: true },
      { source: "/index.html", destination: "/", permanent: true },
    ];
  },
  async rewrites() {
    // De oude lanceringspagina blijft op hetzelfde adres bereikbaar.
    return [{ source: "/signup", destination: "/signup/index.html" }];
  },
  async headers() {
    return [
      { source: "/video/:file*", headers: [{ key: "Cache-Control", value: "public, max-age=604800" }] },
      { source: "/img/:file*", headers: [{ key: "Cache-Control", value: "public, max-age=604800" }] },
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
