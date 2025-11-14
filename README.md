# Personal Portfolio Website

A modern, responsive portfolio website built with Next.js, TypeScript, Tailwind CSS, and Framer Motion.

## Features

- 🎨 Beautiful, modern design with smooth animations
- 📱 Fully responsive across all devices
- 🚀 Built with Next.js 14 and TypeScript
- 🎭 Smooth animations powered by Framer Motion
- 📝 Contact form with resume link submission
- 🎯 Proper routing and navigation
- ⚡ Optimized for performance
- 🌙 Dark theme optimized

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Forms**: React Hook Form + Zod validation
- **Icons**: Lucide React
- **Deployment**: Vercel (ready)

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Customization

### Update Personal Information

1. **Navigation & Hero Section**: Edit `components/Navigation.tsx` and `components/Hero.tsx`
2. **About Section**: Update `components/About.tsx` with your skills and bio
3. **Experience**: Modify the `experiences` array in `components/Experience.tsx`
4. **Projects**: Update the `projects` array in `components/Projects.tsx`
5. **Contact**: Update email and social links in `components/Contact.tsx` and `components/Footer.tsx`
6. **Metadata**: Update `app/layout.tsx` with your name and description

### Styling

The site uses Tailwind CSS. You can customize colors, spacing, and other design tokens in:
- `tailwind.config.ts` - Theme configuration
- `app/globals.css` - Global styles and CSS variables

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import your repository in [Vercel](https://vercel.com)
3. Vercel will automatically detect Next.js and configure the build
4. Deploy!

Or use the Vercel CLI:
```bash
npm i -g vercel
vercel
```

## Project Structure

```
personalsite/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── About.tsx
│   ├── Contact.tsx
│   ├── Experience.tsx
│   ├── Footer.tsx
│   ├── Hero.tsx
│   ├── Navigation.tsx
│   └── Projects.tsx
├── public/
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.mjs
```

## Contact Form

The contact form includes:
- Name and email fields
- Optional resume link field
- Message textarea
- Form validation using Zod
- Success/error feedback

**Note**: Currently, the form logs to console. To make it functional, you'll need to:
1. Set up a backend API endpoint
2. Update the `onSubmit` function in `components/Contact.tsx` to send data to your API
3. Consider using services like Formspree, SendGrid, or your own API

## License

MIT License - feel free to use this for your own portfolio!

# PersonalSite
# personal-website
