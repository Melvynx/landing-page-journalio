# Cloud Architecture & Technical Stack

## Framework
- **Next.js**: 15.5.4 with App Router
- **TypeScript**: Strict mode enabled
- **Tailwind CSS**: v4 for styling with flat blue theme

## UI Components
- **shadcn/ui**: Component library built on Radix UI primitives
- **Documentation**: https://ui.shadcn.com/
- **Theme**: Flat blue color scheme (#2563EB primary, no gradients)

## Deployment
- **Vercel**:
  - Project: journallio-landing-page
  - Domain: journallio.mi (to be configured)
  - GitHub Repo: (to be connected)

## Services
- **Email**: Resend (API Key: to be configured for contact forms)
- **Analytics**: (to be added if needed)

## Environment Variables
```
RESEND_API_KEY=
NEXT_PUBLIC_SITE_URL=https://journallio.mi
```

## Key Features
- Landing page marketing site only
- Waitlist email collection
- No user authentication required
- No database needed for initial launch
- Static generation for performance
- SEO optimized with meta tags and Open Graph

## Design System
- **Colors**:
  - Primary Blue: #2563EB
  - Hover Blue: #1D4ED8
  - Text: #0B1221 (light) / #E5E7EB (dark)
  - Surfaces: #FFFFFF (light) / #0F172A (dark)
- **Typography**: System fonts via Geist
- **Spacing**: Tailwind spacing scale
- **Shadows**: Minimal (shadow-sm to shadow-md only)
- **Borders**: Rounded-2xl for cards, rounded-lg for buttons