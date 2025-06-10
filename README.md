# Cardinal Element - Strategic Consulting Website

A modern, AI-powered strategic consulting website built with Next.js, Tailwind CSS, and Builder.io for visual content management.

## Features

- **Modern Design**: Beautiful, production-ready design with Framer Motion animations
- **Visual Content Management**: Integrated with Builder.io for easy content editing
- **Responsive**: Fully responsive design that works on all devices
- **SEO Optimized**: Built-in SEO optimization with structured data
- **Performance**: Optimized for speed and Core Web Vitals
- **Analytics**: Google Analytics and Plausible integration

## Builder.io Integration

This project includes Builder.io integration for visual content management:

### Setup

1. Create a Builder.io account at [builder.io](https://builder.io)
2. Get your API key from the Builder.io dashboard
3. Copy `.env.local.example` to `.env.local` and add your API key:
   ```
   NEXT_PUBLIC_BUILDER_API_KEY=your_api_key_here
   ```

### Custom Components

The following custom components are registered with Builder.io:

- **Hero Section**: Customizable hero sections with title, subtitle, and CTA
- **Service Card**: Service showcase cards with icons and descriptions
- **Gradient Button**: Branded buttons with gradient styling

### Creating Pages

1. Go to your Builder.io dashboard
2. Create a new "page" model entry
3. Set the URL path (e.g., `/about`, `/services/consulting`)
4. Use the visual editor to build your page
5. Publish the page

Pages will be automatically available at `/builder/[your-url-path]`

### Webhook Setup

To enable automatic revalidation when content changes:

1. In Builder.io, go to Account Settings > Webhooks
2. Add a new webhook pointing to: `https://yourdomain.com/api/builder/webhook`
3. Add your webhook secret to `.env.local`

## Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Deployment

This project is configured for static export and can be deployed to any static hosting service:

- Vercel (recommended)
- Netlify
- AWS S3 + CloudFront
- GitHub Pages

## Environment Variables

Required environment variables:

- `NEXT_PUBLIC_BUILDER_API_KEY`: Your Builder.io API key
- `BUILDER_WEBHOOK_SECRET`: Secret for webhook verification (optional)

## Tech Stack

- **Framework**: Next.js 13+ with App Router
- **Styling**: Tailwind CSS with custom design system
- **Components**: shadcn/ui component library
- **Animations**: Framer Motion + GSAP
- **CMS**: Builder.io for visual content management
- **Icons**: Lucide React
- **Forms**: React Hook Form with Zod validation
- **Analytics**: Google Analytics + Plausible

## License

Private project - All rights reserved.