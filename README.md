# HOTEL VR GRAND - Website

A modern, production-ready multi-page hotel website built with **Next.js**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **shadcn/ui** component primitives.

![Hotel VR Grand](https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&h=600&fit=crop)

## 🏨 Hotel Details

- **Name:** HOTEL VR GRAND
- **Phone:** +91 91540 41125
- **Address:** Ramalayam Street, Bhadrachalam, Telangana 507111, India
- **Google Maps:** [View Location](https://maps.app.goo.gl/224pcMj8eBYcxsvr8)

## 🚀 Quick Start

### Prerequisites

- Node.js 18.17 or later
- npm or yarn or pnpm

### Installation

```bash
# Navigate to project directory
cd Hotel-vr-grand

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the website.

## 📁 Project Structure

```
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Header.tsx       # Navigation header
│   │   ├── Footer.tsx       # Site footer
│   │   ├── Hero.tsx         # Hero section with parallax
│   │   ├── RoomCard.tsx     # Room display card
│   │   ├── Gallery.tsx      # Image gallery with lightbox
│   │   ├── BookingForm.tsx  # Booking form with validation
│   │   ├── ContactForm.tsx  # Contact form
│   │   ├── MapEmbed.tsx     # Google Maps embed
│   │   ├── Modal.tsx        # Animated modal
│   │   ├── WhatsAppButton.tsx # Floating WhatsApp CTA
│   │   └── Testimonials.tsx # Customer reviews
│   │
│   ├── pages/               # Next.js pages
│   │   ├── index.tsx        # Home page
│   │   ├── about.tsx        # About page
│   │   ├── rooms/           # Rooms pages
│   │   │   ├── index.tsx    # Rooms listing
│   │   │   └── [slug].tsx   # Room detail (dynamic)
│   │   ├── services.tsx     # Services page
│   │   ├── gallery.tsx      # Photo gallery
│   │   ├── booking.tsx      # Booking page
│   │   ├── contact.tsx      # Contact page
│   │   ├── privacy.tsx      # Privacy & policies
│   │   ├── 404.tsx          # Custom 404
│   │   ├── _app.tsx         # App wrapper
│   │   ├── _document.tsx    # HTML document
│   │   └── api/
│   │       └── book.ts      # Booking API endpoint
│   │
│   ├── lib/                 # Utilities and data
│   │   ├── hotel-data.ts    # Hotel content/data
│   │   ├── validators.ts    # Zod validation schemas
│   │   └── utils.ts         # Helper functions
│   │
│   ├── utils/
│   │   └── format.ts        # Formatting utilities
│   │
│   └── styles/
│       └── globals.css      # Global styles & CSS vars
│
├── public/                  # Static assets
├── tailwind.config.ts       # Tailwind configuration
├── next.config.js           # Next.js configuration
├── tsconfig.json            # TypeScript configuration
└── package.json
```

## 🎨 Customizing Colors

Colors are defined as CSS variables in `src/styles/globals.css`:

```css
:root {
  --hotel-primary: #B8860B;   /* Deep Gold */
  --hotel-secondary: #1a1a2e; /* Rich Navy */
  --accent: #D4AF37;          /* Warm Gold */
  --muted: #f5f5f5;           /* Light Gray */
  --text: #1a1a1a;            /* Dark Text */
  --bg: #ffffff;              /* White Background */
}
```

Simply update these values to change the entire color scheme!

## 📧 Email Integration

The booking form is ready for email integration. See `/src/pages/api/book.ts` for detailed instructions.

### SendGrid Setup

```bash
npm install @sendgrid/mail
```

Add to `.env.local`:
```
SENDGRID_API_KEY=your_api_key
EMAIL_FROM=bookings@hotelvrgrand.com
EMAIL_TO=reception@hotelvrgrand.com
```

### Nodemailer Setup

```bash
npm install nodemailer
```

Add to `.env.local`:
```
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
```

## 📊 Analytics Setup

### Google Analytics 4

1. Get your GA4 Measurement ID from Google Analytics
2. Add to `.env.local`:
   ```
   NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
   ```
3. Uncomment the analytics code in `src/pages/_document.tsx`

### Vercel Analytics

When deployed to Vercel, analytics are automatic. For custom setup:

```bash
npm install @vercel/analytics
```

## 🖼️ Replacing Images

The site uses Unsplash images as placeholders. To use real hotel photos:

1. Add images to `/public/images/`
2. Update image URLs in `/src/lib/hotel-data.ts`
3. Or host on a CDN and update the URLs

Example:
```typescript
// In hotel-data.ts
images: [
  '/images/room-deluxe-1.jpg',
  '/images/room-deluxe-2.jpg',
]
```

## 🔧 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run format` | Format code with Prettier |

## 🌐 Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import project on [Vercel](https://vercel.com)
3. Add environment variables
4. Deploy!

### Other Platforms

```bash
npm run build
npm run start
```

## ✅ Features

- [x] **Responsive Design** - Mobile-first, works on all devices
- [x] **Page Transitions** - Smooth Framer Motion animations
- [x] **SEO Optimized** - Meta tags, Open Graph, JSON-LD
- [x] **Form Validation** - Zod schemas on client & server
- [x] **Accessible** - ARIA labels, semantic HTML
- [x] **Performance** - Next.js Image optimization, lazy loading
- [x] **WhatsApp Integration** - Floating contact button
- [x] **Google Maps** - Embedded location map
- [x] **Sitemap** - Auto-generated on build

## 📝 Environment Variables

Copy `.env.local.example` to `.env.local` and fill in your values:

```bash
cp .env.local.example .env.local
```

## 🆘 Support

For questions or issues:
- Email: info@hotelvrgrand.com
- Phone: +91 91540 41125

## 📄 License

This project is private and proprietary to HOTEL VR GRAND.

---

Built with ❤️ for HOTEL VR GRAND, Bhadrachalam
