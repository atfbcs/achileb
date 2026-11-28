export type Project = {
  slug: string
  name: string
  tagline: string
  description: string
  year: string
  role: string
  stack: string[]
  url?: string
  image?: string
  favicon?: string
  accent?: string
  appStore?: string
  playStore?: string
}

export const liveProjects: Project[] = [
  {
    slug: 'leopol',
    name: 'Leopol',
    tagline: 'Navigation and live road alerts',
    description:
      'Drivers get route guidance and warnings about traffic, speed cameras and road hazards. Along the way they can find parking and compare charging stations by price and availability.',
    year: '2026',
    role: 'Chief Engineer',
    stack: ['React', 'Next.js', 'Capacitor', 'MapLibre GL JS', 'Supabase', 'RevenueCat'],
    url: 'https://leopol.ai',
    image: '/assets/screenshots/leopol.jpg',
    favicon: '/assets/favicons/leopol.png',
    accent: '#0a0a0a',
    appStore: 'https://apps.apple.com/app/apple-store/id6763530472?pt=128824147&ct=leopol&mt=8',
    playStore:
      'https://play.google.com/store/apps/details?id=com.trapspotter.app&referrer=utm_source%3Dleopol.ai%26utm_medium%3Dwebsite',
  },
  {
    slug: 'ticketbalie',
    name: 'Ticketbalie',
    tagline: 'Event ticketing and check-in',
    description:
      'Organisers sell tickets on their own branded event page, receive payouts through Stripe and scan tickets at the door with a phone. Fans can resell tickets through the built-in marketplace.',
    year: '2025',
    role: 'Co-founder · Chief Engineer',
    stack: ['React', 'Vite', 'Supabase', 'Stripe Connect', 'Capacitor'],
    url: 'https://ticketbalie.com',
    image: '/assets/screenshots/ticketbalie.jpg',
    favicon: '/assets/favicons/ticketbalie.png',
    accent: '#10b981',
  },
  {
    slug: 'investeren',
    name: 'Investeren',
    tagline: 'Portfolio tracking for Belgian investors',
    description:
      'Track stocks, ETFs and crypto in one portfolio, follow prices and set alerts. Tax calculators estimate Belgian investment taxes, and an AI assistant answers questions about markets and holdings.',
    year: '2025',
    role: 'Co-founder · Chief Engineer',
    stack: ['Next.js', 'TypeScript', 'Supabase', 'Lightweight Charts', 'Capacitor'],
    url: 'https://investeren.org',
    image: '/assets/screenshots/investeren.jpg',
    favicon: '/assets/favicons/investeren.png',
    accent: '#facc15',
  },
  {
    slug: 'sidestream',
    name: 'Sidestream',
    tagline: 'Custom software, AI and security',
    description:
      'A studio that builds and maintains apps, automates internal workflows and tests software for security issues. It also runs AI models on its own hardware for teams working with private data.',
    year: '2025',
    role: 'Chief Engineer',
    stack: ['React', 'TypeScript', 'Vite', 'Supabase', 'Framer Motion'],
    url: 'https://sidestream.be',
    image: '/assets/screenshots/sidestream.jpg',
    favicon: '/assets/favicons/sidestream-white.png',
    accent: '#06b6d4',
  },
]
