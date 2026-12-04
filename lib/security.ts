// Content Security Policy for production builds. Everything the site loads is same-origin (fonts
// are self-hosted by next/font, images live in public/), so `'self'` covers it.
// - 'unsafe-inline' for scripts: Next.js streams page data in inline <script> tags, and a static
//   export has no server to add a nonce. External scripts stay blocked.
// - 'unsafe-inline' for styles: React `style` props and framer-motion set inline styles.
// - No 'unsafe-eval': MDX is evaluated on the server only (components/content/mdx-content.tsx).
// Dev mode needs eval for React's tooling, so the policy is only applied to production builds.
const DIRECTIVES = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self'",
  "media-src 'self'",
  "worker-src 'self' blob:",
  "manifest-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
];

// For the <meta http-equiv> tag (GitHub Pages cannot send headers). frame-ancestors is not
// allowed in a meta policy.
export const CSP_META = DIRECTIVES.join('; ');

// For a real HTTP header on server builds: also forbid framing (clickjacking).
export const CSP_HEADER = [...DIRECTIVES, "frame-ancestors 'none'"].join('; ');

export const REFERRER_POLICY = 'strict-origin-when-cross-origin';
