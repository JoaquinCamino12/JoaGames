import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Configuración de TypeScript
  typescript: {
    ignoreBuildErrors: true,
  },
  
  // Configuración de ESLint
  eslint: {
    ignoreDuringBuilds: true,
  },
  
  // Configuración de imágenes
  images: {
    // Permitir imágenes de cualquier origen
    domains: ['*'],
    // Habilitar formato WebP
    formats: ['image/webp'],
    // Desactivar la optimización de imágenes en desarrollo
    disableStaticImages: process.env.NODE_ENV === 'development',
  },
  
  // Configuración de cabeceras para archivos estáticos
  async headers() {
    return [
      {
        source: '/images/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
