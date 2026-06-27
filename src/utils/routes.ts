import { localeKeys, defaultLocale, type Locale } from '@locales'

function trimSlashes(path = '') {
  return path.replace(/^\/+|\/+$/g, '')
}

export function getRouteParam(locale: Locale, path = '') {
  const cleanPath = trimSlashes(path)
  const prefix = locale === defaultLocale ? '' : locale
  const route = [prefix, cleanPath].filter(Boolean).join('/')

  return route === '' ? undefined : route
}

export function getLocalizedUrl(locale: Locale, path = '') {
  const route = getRouteParam(locale, path)

  return route ? `/${route}/` : '/'
}

export function stripLocale(path: string): string {
  const cleaned = path.replace(/^\/+|\/+$/g, '')
  const [first, ...rest] = cleaned.split('/')
  if (localeKeys.includes(first as Locale)) {
    return '/' + rest.join('/')
  }
  return '/' + cleaned
}
