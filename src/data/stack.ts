import type { ComponentType } from 'react'
import type { IconType } from 'react-icons'
import { InterfacesFigure, MobileFigure, GraphicsFigure } from '@/components/InterfaceFigures'
import { BackendFigure, CloudFigure, PaymentsFigure } from '@/components/ServiceFigures'
import { ArchitectureFigure, AutomationFigure } from '@/components/SystemsFigures'
import {
  SiAndroid, SiApple, SiCapacitor, SiD3, SiDeno, SiDocker, SiFirebase, SiGithubactions, SiGoogle,
  SiJavascript, SiKotlin, SiLinux, SiLottiefiles, SiOpenai, SiRadixui, SiReactquery,
  SiSupabase, SiSvg, SiSwift, SiTailwindcss, SiZod,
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
} satisfies Record<string, string | IconType>

export type Technology = keyof typeof marks

type SkillArea = {
  id: string
  name: string
  Figure: ComponentType<{ play: boolean; label: string }>
  figureLabel: string
  description: string
  tools: readonly Technology[] & { length: 1 | 2 | 3 | 4 | 5 | 6 }
  toolNotes?: Partial<Record<Technology, string>>
}

export const skillAreas: SkillArea[] = [
  {
    id: 'interfaces', name: 'Interfaces', Figure: InterfacesFigure,
    figureLabel: 'A reusable interface component lifts above its layout as its toggle changes state.',
    description: 'I build interfaces that stay quick as the data changes, from keyboard controls to the loading state on a slow connection.',
    tools: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Radix UI', 'TanStack Query'],
  },
  {
    id: 'architecture', name: 'Languages & architecture', Figure: ArchitectureFigure,
    figureLabel: 'A request travels from an app through an API and a service to a database, then returns to the app.',
    description: 'I write the code on both sides of an API. I decide where services belong, what data they own and how the pieces talk to each other.',
    tools: ['TypeScript', 'JavaScript', 'Python', 'SQL', 'Swift', 'Kotlin'],
  },
  {
    id: 'backend', name: 'Backend & data', Figure: BackendFigure,
    figureLabel: 'A SQL query follows an index branch to retrieve a matching record.',
    description: 'I design schemas, tune queries and write the APIs and background jobs behind an app, including who can read or change each record.',
    tools: ['PostgreSQL', 'PostGIS', 'Node.js', 'Supabase', 'Deno', 'Zod'],
  },
  {
    id: 'cloud', name: 'Cloud & self-hosting', Figure: CloudFigure,
    figureLabel: 'A build deploys to a self-hosted server rack and reaches an edge location.',
    description: 'I run routing, search and data imports on my own servers. I use cloud and edge services where they fit, automate releases and trace failures in production.',
    tools: ['Linux', 'Docker Compose', 'AWS', 'Cloudflare Workers', 'Vercel', 'GitHub Actions'],
  },
  {
    id: 'mobile', name: 'Mobile apps', Figure: MobileFigure,
    figureLabel: 'A push message crosses a native bridge and appears as a notification on a phone.',
    description: 'I build for iOS and Android and write native plugins when a feature needs direct access to the device, from background location to push notifications.',
    tools: ['Capacitor', 'Swift', 'Kotlin', 'UIKit', 'Android SDK', 'Firebase Cloud Messaging'],
  },
  {
    id: 'payments', name: 'Payments & subscriptions', Figure: PaymentsFigure,
    figureLabel: 'A successful payment sends a webhook and unlocks access.',
    description: 'I connect a payment to the right account and keep access in sync when a purchase renews, expires or gets refunded.',
    tools: ['Stripe', 'RevenueCat'],
    toolNotes: {
      Stripe: 'Elements for checkout, Billing for subscriptions, Connect for payouts and Terminal for tap to pay.',
      RevenueCat: 'App Store and Google Play purchases, entitlement checks and subscription webhooks.',
    },
  },
  {
    id: 'automation', name: 'AI & automation', Figure: AutomationFigure,
    figureLabel: 'A scanner reads a document, a vector index retrieves a matching record, and the workflow completes an action.',
    description: 'I build assistants that can search records and call functions. I use vector indexes for recall, OCR to read documents and scheduled jobs for repeat work.',
    tools: ['OpenAI API', 'Vercel AI Gateway', 'pgvector', 'Tesseract.js', 'Google ML Kit', 'pg_cron'],
  },
  {
    id: 'graphics', name: 'Graphics & motion', Figure: GraphicsFigure,
    figureLabel: 'An object follows a Bézier path in sync with the keyframe timeline.',
    description: 'I draw interactive globes and vector icons, animate interface transitions and render graphics directly on the web and iOS.',
    tools: ['Motion', 'Lottie', 'SVG', 'Canvas 2D', 'D3 Geo', 'Core Graphics'],
  },
]

export { marks }
