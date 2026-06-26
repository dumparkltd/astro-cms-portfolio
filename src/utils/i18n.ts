import en from '@messages/en.json'
import de from '@messages/de.json'

const catalogues = { en, de } as const
type Catalogue = typeof en

export function useTranslations(locale: string | undefined) {
  const lang = (locale ?? 'en') as keyof typeof catalogues
  return (key: keyof Catalogue, vars?: Record<string, string | number>): string => {
    let str = (catalogues[lang] as Record<string, string>)[key] ?? en[key]
    if (vars) {
      for (const [k, v] of Object.entries(vars)) {
        str = str.replaceAll(`{${k}}`, String(v))
      }
    }
    return str
  }
}
