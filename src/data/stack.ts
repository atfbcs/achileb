import type { ComponentType } from 'react'
import type { IconType } from 'react-icons'
import { InterfacesFigure, MobileFigure, GraphicsFigure } from '@/components/InterfaceFigures'
import { BackendFigure, CloudFigure, PaymentsFigure } from '@/components/ServiceFigures'
import { ArchitectureFigure, AutomationFigure } from '@/components/SystemsFigures'
import {
  SiApachekafka, SiArgo, SiCapacitor, SiD3, SiDrizzle, SiExpo, SiFastapi,
  SiGoogleplay, SiJetpackcompose, SiKotlin, SiKubernetes, SiLanggraph, SiOpenai,
  SiOpentelemetry, SiReactquery, SiRedis, SiRive, SiRust, SiSqlite, SiStorybook,
  SiSwift, SiTailwindcss, SiTemporal, SiTerraform, SiWebgpu,
} from 'react-icons/si'
import { FiDatabase } from 'react-icons/fi'

const marks = {
  React: 'react.svg',
  TypeScript: 'typescript.svg',
  'Next.js': 'nextjs.svg',
  'Tailwind CSS': SiTailwindcss,
  Storybook: SiStorybook,
  'TanStack Query': SiReactquery,
  Rust: SiRust,
  Python: 'python.svg',
  SQL: FiDatabase,
  Swift: SiSwift,
  Kotlin: SiKotlin,
  'Node.js': 'nodejs.svg',
  PostgreSQL: 'postgresql.png',
  FastAPI: SiFastapi,
  Redis: SiRedis,
  'Drizzle ORM': SiDrizzle,
  'Apache Kafka': SiApachekafka,
  AWS: 'aws.png',
  Cloudflare: 'cloudflare.svg',
  Vercel: 'vercel.svg',
  Kubernetes: SiKubernetes,
  Terraform: SiTerraform,
  'Argo CD': SiArgo,
  OpenTelemetry: SiOpentelemetry,
  Capacitor: SiCapacitor,
  SwiftUI: 'swiftui.png',
  'Jetpack Compose': SiJetpackcompose,
  'React Native': 'react.svg',
  Expo: SiExpo,
  SQLite: SiSqlite,
  Stripe: 'stripe.svg',
  RevenueCat: 'revenuecat.svg',
  'StoreKit 2': 'storekit.png',
  'Google Play Billing': SiGoogleplay,
  'OpenAI API': SiOpenai,
  'Cloudflare AI Gateway': 'cloudflare.svg',
  pgvector: FiDatabase,
  vLLM: 'vllm.svg',
  LangGraph: SiLanggraph,
  Temporal: SiTemporal,
  Motion: 'motion.svg',
  D3: SiD3,
  WebGPU: SiWebgpu,
  PixiJS: 'pixijs.svg',
  Spline: 'spline.png',
  Rive: SiRive,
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
    figureLabel: 'Turning on an availability filter hides the booked room and updates the result count.',
    description: 'I build interfaces that stay quick as the data changes, from keyboard controls to the loading state on a slow connection.',
    tools: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Storybook', 'TanStack Query'],
  },
  {
    id: 'architecture', name: 'Languages & architecture', Figure: ArchitectureFigure,
    figureLabel: 'A request passes from the app through the API and service to the database. The result returns through the service and API to the app.',
    description: 'I write the code on both sides of an API. I decide where services belong, what data they own and how the pieces talk to each other.',
    tools: ['TypeScript', 'Rust', 'Python', 'SQL', 'Swift', 'Kotlin'],
  },
  {
    id: 'backend', name: 'Backend & data', Figure: BackendFigure,
    figureLabel: 'An indexed lookup for event 42 locates the matching table row and returns its name.',
    description: 'I design APIs and the data behind them. I tune queries and indexes, cache frequent reads and use event streams to move work between services.',
    tools: ['Node.js', 'FastAPI', 'PostgreSQL', 'Drizzle ORM', 'Redis', 'Apache Kafka'],
  },
  {
    id: 'cloud', name: 'Cloud & self-hosting', Figure: CloudFigure,
    figureLabel: 'On a cache miss, the edge fetches a file from the origin and forwards the response to the browser.',
    description: 'I run services on my own servers and at the edge. I define infrastructure in code, automate rollouts and use traces to find where a request slows down.',
    tools: ['Cloudflare', 'AWS', 'Kubernetes', 'Terraform', 'Argo CD', 'OpenTelemetry'],
  },
  {
    id: 'mobile', name: 'Mobile apps', Figure: MobileFigure,
    figureLabel: 'Tapping Appearance in the settings list slides the detail screen into view. Going back reveals the same list.',
    description: 'I build iOS and Android apps, from the way screens fit together to what happens offline. I keep navigation predictable and save local state so people can pick up where they left off.',
    tools: ['SwiftUI', 'Jetpack Compose', 'React Native', 'Expo', 'Capacitor', 'SQLite'],
  },
  {
    id: 'payments', name: 'Payments & subscriptions', Figure: PaymentsFigure,
    figureLabel: 'The payment provider sends a signed event. The backend verifies it, checks for a duplicate and updates the account entitlement.',
    description: 'I connect a payment to the right account and keep access in sync when a purchase renews, expires or gets refunded.',
    tools: ['Stripe', 'RevenueCat', 'StoreKit 2', 'Google Play Billing'],
    toolNotes: {
      Stripe: 'Checkout, recurring billing and marketplace payouts.',
      RevenueCat: 'Cross-platform subscriptions and entitlements.',
      'StoreKit 2': 'Verified App Store transactions and renewals.',
      'Google Play Billing': 'Android purchases, acknowledgement and subscription offers.',
    },
  },
  {
    id: 'automation', name: 'AI & automation', Figure: AutomationFigure,
    figureLabel: 'An app sends a question to a model, executes the requested lookup, returns the tool result and receives an answer.',
    description: 'I build assistants that search relevant records and request tools. My application validates each request, runs the function and sends the result back to the model.',
    tools: ['Cloudflare AI Gateway', 'OpenAI API', 'vLLM', 'pgvector', 'LangGraph', 'Temporal'],
  },
  {
    id: 'graphics', name: 'Graphics & motion', Figure: GraphicsFigure,
    figureLabel: 'An object follows a Bézier path in sync with the keyframe timeline.',
    description: 'I work from vector paths to GPU shaders. I build interactive graphics and tune the timing of transitions so motion stays smooth as the scene changes.',
    tools: ['WebGPU', 'PixiJS', 'Spline', 'Rive', 'D3', 'Motion'],
  },
]

export { marks }
