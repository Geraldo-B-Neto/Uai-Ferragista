import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    // Imagens do Sanity usam loader próprio (CDN do Sanity já entrega AVIF/WebP).
    // Estes formatos valem para imagens locais em /public.
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [{ protocol: 'https', hostname: 'cdn.sanity.io' }],
  },
  experimental: {
    optimizePackageImports: ['motion'],
  },
}

export default nextConfig
