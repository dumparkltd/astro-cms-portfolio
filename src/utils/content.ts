// src/utils/content.ts
import { getCollection, type CollectionEntry } from 'astro:content'
import { defaultLocale, type Locale } from '@locales'

type LocalizableCollection = 'projects' | 'overviews' // | 'posts' | 'pages'

export async function getLocalizedEntry<C extends LocalizableCollection>(
  collection: C,
  locale: string | undefined,
  slug: string,
): Promise<(CollectionEntry<C> & { slug: string }) | undefined> {
  const entries = await getLocalizedCollection(collection, locale)
  return entries.find((entry) => entry.slug === slug)
}

export async function getLocalizedCollection<C extends LocalizableCollection>(
  collection: C,
  locale: string | undefined,
): Promise<(CollectionEntry<C> & { slug: string })[]> {
  const loc = (locale ?? defaultLocale) as Locale
  const prefix = `${loc}/`

  const entries = await getCollection(collection, ({ id }: CollectionEntry<C>) =>
    id.startsWith(prefix),
  )

  return entries.map((entry) => ({
    ...entry,
    slug: entry.id.slice(prefix.length),
  }))
}
