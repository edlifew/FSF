
import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
        port: '',
        pathname: '/**',
      },
    ],
  },
  experimental: {
    // Add this to allow specific development origins for features like Fast Refresh.
    // Replace with the actual origin of your Firebase Studio environment if different.
    allowedDevOrigins: ['https://6000-firebase-studio-1748655878420.cluster-pgviq6mvsncnqxx6kr7pbz65v6.cloudworkstations.dev'],
  },
};

export default nextConfig;
