import type { Locale } from '@locales'
import { getLocalizedEntry } from '@utils/content'
import { useTranslations } from '@utils/i18n'
import { getLocalizedUrl } from '@utils/routes'
import siteConfig from '@site-config'

export interface HeaderNavItem {
  label: string
  href: string
}

export function getNavLabel(entry: {
  data: { navLabel?: string; title: string }
}): string {
  return entry.data.navLabel ?? entry.data.title
}


export async function getHeaderNavItems(locale: Locale): Promise<HeaderNavItem[]> {
  const t = useTranslations(locale)

  const navItems: HeaderNavItem[] = [
    {
      label: t('nav.home'),
      href: getLocalizedUrl(locale),
    },
  ]

  if (siteConfig.content?.projects) {
    const projectsOverview = await getLocalizedEntry('overviews', locale, 'projects')

    if (projectsOverview) {
      navItems.push({
        label: getNavLabel(projectsOverview),
        href: getLocalizedUrl(locale, 'projects'),
      })
    }
  }

  return navItems
}
