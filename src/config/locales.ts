export const locales = {
  en: { tag: 'en-GB', short: 'EN', long: 'English' },
  de: { tag: 'de-DE', short: 'DE', long: 'Deutsch' },
} as const

export const defaultLocale = 'en'

export type Locale = keyof typeof locales

export const localeKeys = Object.keys(locales) as Locale[]

export const localeTags = Object.fromEntries(
  Object.entries(locales).map(([k, v]) => [k, v.tag])
) as Record<Locale, string>
