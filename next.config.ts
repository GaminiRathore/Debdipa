import type { NextConfig } from 'next';

const isProd = process.env.NODE_ENV === 'production';

// Content-Security-Policy.
// Note: 'unsafe-inline' is required for scripts because Next.js App Router emits
// inline hydration scripts and this site is statically pre-rendered (nonce-based
// CSP would force every page to render dynamically). The app renders no
// user-generated HTML on the client, so the residual inline-script risk is low.
// To upgrade to a strict nonce-based script-src later, add middleware per the
// Next.js CSP guide and switch these pages to dynamic rendering.
const csp = [
  "default-src 'self'",
  // Razorpay Checkout loads its script from checkout.razorpay.com.
  "script-src 'self' 'unsafe-inline' https://checkout.razorpay.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://*.razorpay.com",
  "font-src 'self' data:",
  // Razorpay Checkout makes XHR/telemetry calls to these hosts.
  "connect-src 'self' https://api.razorpay.com https://lumberjack.razorpay.com",
  // Razorpay renders its payment UI inside an iframe.
  "frame-src https://api.razorpay.com https://checkout.razorpay.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  'upgrade-insecure-requests',
].join('; ');

const nextConfig: NextConfig = {
  // Don't leak framework/version info.
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  headers: async () => {
    const headers = [
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'X-Frame-Options', value: 'DENY' },
      { key: 'X-XSS-Protection', value: '1; mode=block' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      { key: 'Permissions-Policy', value: 'geolocation=(), microphone=(), camera=()' },
    ];

    // HSTS + CSP only in production so the local dev preview (HMR/websockets)
    // is not broken by a strict policy or forced HTTPS on localhost.
    if (isProd) {
      headers.push(
        { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
        { key: 'Content-Security-Policy', value: csp }
      );
    }

    return [{ source: '/:path*', headers }];
  },
};

export default nextConfig;
