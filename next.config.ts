import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  async rewrites() {
    return [
      { source: "/index.php", destination: "/" },
      { source: "/about.php", destination: "/about" },
      { source: "/gallery.php", destination: "/gallery" },
      { source: "/contact.php", destination: "/contact" },
      { source: "/enquiry.php", destination: "/enquiry" },
      { source: "/:slug.php", destination: "/:slug" },
    ];
  },
};

export default nextConfig;
