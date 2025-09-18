import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
      images: {
        remotePatterns: [
          {
            protocol: 'https', // or 'http'
            hostname: '**', // Replace with your image domain
            port: '', // Optional: if your image server uses a specific port
            pathname: '/**', // Allows any path under this domain
          },
          // Add more patterns for other domains if needed
        ],
      },
};

export default nextConfig;
