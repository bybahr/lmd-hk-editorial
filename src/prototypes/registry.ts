import type { ComponentType } from 'react'
import { lazy } from 'react'

export type Prototype = {
  slug: string
  title: string
  summary: string
  component: ComponentType
}

export const prototypes: Prototype[] = [
  {
    slug: 'example',
    title: 'Example',
    summary: 'Starter page. Copy this folder to begin a new prototype.',
    component: lazy(() => import('./example/Page')),
  },
  {
    slug: 'hk-editorial',
    title: 'HK editorial',
    summary: 'Leyard HK structure and content, set like a design-led firm site: oversized type, big numerals, asymmetric photo layouts.',
    component: lazy(() => import('./hk-editorial/Page')),
  },
]
