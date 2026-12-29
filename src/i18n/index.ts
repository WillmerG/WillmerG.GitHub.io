import { en } from './en'
import { es } from './es'
import type { Content, Locale } from './types'

export type { Content, Locale } from './types'

export const content: Record<Locale, Content> = { es, en }

export const localePath: Record<Locale, string> = { es: '/', en: '/en/' }

export const localeFromPath = (path: string): Locale => (/^\/en(\/|$)/.test(path) ? 'en' : 'es')
