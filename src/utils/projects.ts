import { slugify } from '@utils/slugify'
import type { CollectionEntry } from 'astro:content'

type LocalizedProject = CollectionEntry<'projects'> & { slug: string }

export type ProjectTag = { label: string; slug: string }

// unique, slugified, sorted tags from a set of projects
export function getProjectTags(projects: LocalizedProject[]): ProjectTag[] {
  const allTags = projects.flatMap((project) => project.data.tags)
  const uniqueLabels = [...new Set(allTags)].sort((a, b) => a.localeCompare(b))
  return uniqueLabels.map((label) => ({ label, slug: slugify(label) }))
}

// projects carrying a given tag slug
export function filterProjectsByTag(projects: LocalizedProject[], tagSlug: string): LocalizedProject[] {
  return projects.filter((project) =>
    project.data.tags.some((tag) => slugify(tag) === tagSlug),
  )
}
