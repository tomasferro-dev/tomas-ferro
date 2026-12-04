import type { NextConfig } from 'next';

const security = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
  {
    key: 'Content-Security-Policy',
    value: [
      "default-src 'self'",
      `script-src 'self' 'unsafe-inline'${process.env.NODE_ENV === 'development' ? " 'unsafe-eval'" : ''}`,
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob: https://i.ytimg.com",
      "font-src 'self'",
      "connect-src 'self'",
      "media-src 'self'",
      'frame-src https://roomly.com.ar https://www.arenasperforaciones.com.ar https://www.arenaselectrobombas.com.ar https://www.youtube-nocookie.com',
      "frame-ancestors 'self'",
      "base-uri 'self'",
      "form-action 'self' https://github.com https://accounts.google.com",
    ].join('; '),
  },
];

const config: NextConfig = {
  poweredByHeader: false,
  turbopack: { root: import.meta.dirname },
  async headers() {
    return [{ source: '/:path*', headers: security }];
  },
};

export default config;
