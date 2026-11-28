import { Rebuild, Cabinet, Drawer, Exploded, Phone, Plot, Relay, Vault } from '@lucasmarkes/hairline/react'
import type { IconType } from 'react-icons'
import {
  SiAndroid, SiApple, SiCapacitor, SiD3, SiDeno, SiDocker, SiFirebase, SiGithubactions, SiGoogle,
  SiJavascript, SiKotlin, SiLinux, SiLottiefiles, SiOpenai, SiRadixui, SiReactquery,
  SiSentry, SiSupabase, SiSvg, SiSwift, SiTailwindcss, SiZod,
} from 'react-icons/si'
import { FiClock, FiDatabase, FiEdit3, FiMap, FiType } from 'react-icons/fi'

const marks = {
  React: 'react.svg',
  TypeScript: 'typescript.svg',
  'Next.js': 'nextjs.svg',
  'Tailwind CSS': SiTailwindcss,
  'Radix UI': SiRadixui,
  'TanStack Query': SiReactquery,
  JavaScript: SiJavascript,
  Python: 'python.svg',
  SQL: FiDatabase,
  Swift: SiSwift,
  Kotlin: SiKotlin,
  'Node.js': 'nodejs.svg',
  PostgreSQL: 'postgresql.png',
  Supabase: SiSupabase,
  Deno: SiDeno,
  Zod: SiZod,
  PostGIS: FiMap,
  AWS: 'aws.png',
  'Cloudflare Workers': 'cloudflare.svg',
  Vercel: 'vercel.svg',
  'Docker Compose': SiDocker,
  Linux: SiLinux,
  'GitHub Actions': SiGithubactions,
  Sentry: SiSentry,
  Capacitor: SiCapacitor,
  UIKit: SiApple,
  'Android SDK': SiAndroid,
  'Firebase Cloud Messaging': SiFirebase,
  Stripe: 'stripe.svg',
  RevenueCat: 'revenuecat.svg',
  'OpenAI API': SiOpenai,
  'Vercel AI Gateway': 'vercel.svg',
  pgvector: FiDatabase,
  'Tesseract.js': FiType,
  'Google ML Kit': SiGoogle,
  pg_cron: FiClock,
  SVG: SiSvg,
  'Canvas 2D': FiEdit3,
  Motion: 'motion.svg',
  Lottie: SiLottiefiles,
  'D3 Geo': SiD3,
  'Core Graphics': SiApple,
  'Core Animation': SiApple,
} satisfies Record<string, string | IconType>

export type Technology = keyof typeof marks

type SkillArea = {
  id: string
  name: string
  Figure: typeof Exploded
  figureLabel: string
  description: string
  tools: Technology[]
  toolNotes?: Partial<Record<Technology, string>>
}

export const skillAreas: SkillArea[] = [
  {
    id: 'interfaces', name: 'Interfaces', Figure: Exploded,
    figureLabel: 'An app window separates into its interface layers.',
    description: 'I build interfaces that stay quick as the data changes, from keyboard controls to the loading state on a slow connection.',
    tools: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Radix UI', 'TanStack Query'],
  },
  {
    id: 'architecture', name: 'Languages & architecture', Figure: Rebuild,
    figureLabel: 'A package dependency graph highlights the code affected by a change.',
    description: 'I write the code on both sides of an API. I decide where services belong, what data they own and how the pieces talk to each other.',
    tools: ['TypeScript', 'JavaScript', 'Python', 'SQL', 'Swift', 'Kotlin'],
  },
  {
    id: 'backend', name: 'Backend & data', Figure: Drawer,
    figureLabel: 'A filing cabinet opens to reveal how records are organised.',
    description: 'I design schemas, tune queries and write the APIs and background jobs behind an app, including who can read or change each record.',
    tools: ['PostgreSQL', 'PostGIS', 'Node.js', 'Supabase', 'Deno', 'Zod'],
  },
  {
    id: 'cloud', name: 'Cloud & self-hosting', Figure: Cabinet,
    figureLabel: 'Server blades slide out of a rack.',
    description: 'I run routing, search and data imports on my own servers. I use cloud and edge services where they fit, automate releases and trace failures in production.',
    tools: ['Linux', 'Docker Compose', 'AWS', 'Cloudflare Workers', 'Vercel', 'GitHub Actions', 'Sentry'],
  },
  {
    id: 'mobile', name: 'Mobile apps', Figure: Phone,
    figureLabel: 'A phone separates into its screen, board, battery and shell.',
    description: 'I build for iOS and Android and write native plugins when a feature needs direct access to the device, from background location to push notifications.',
    tools: ['Capacitor', 'Swift', 'Kotlin', 'UIKit', 'Android SDK', 'Firebase Cloud Messaging'],
  },
  {
    id: 'payments', name: 'Payments & subscriptions', Figure: Vault,
    figureLabel: 'A vault dial turns and retracts the locking bolts.',
    description: 'I connect a payment to the right account and keep access in sync when a purchase renews, expires or gets refunded.',
    tools: ['Stripe', 'RevenueCat'],
    toolNotes: {
      Stripe: 'Elements for checkout, Billing for subscriptions, Connect for payouts and Terminal for tap to pay.',
      RevenueCat: 'App Store and Google Play purchases, entitlement checks and subscription webhooks.',
    },
  },
  {
    id: 'automation', name: 'AI & automation', Figure: Relay,
    figureLabel: 'A signal travels from a central node through a branching workflow.',
    description: 'I build assistants that can search records and call functions. I use vector indexes for recall, OCR to read documents and scheduled jobs for repeat work.',
    tools: ['OpenAI API', 'Vercel AI Gateway', 'pgvector', 'Tesseract.js', 'Google ML Kit', 'pg_cron'],
  },
  {
    id: 'graphics', name: 'Graphics & motion', Figure: Plot,
    figureLabel: 'A chart changes as its individual bars rise and fall.',
    description: 'I draw interactive globes and vector icons, animate interface transitions and render graphics directly on the web and iOS.',
    tools: ['Motion', 'Lottie', 'SVG', 'Canvas 2D', 'D3 Geo', 'Core Graphics', 'Core Animation'],
  },
]

export { marks }
