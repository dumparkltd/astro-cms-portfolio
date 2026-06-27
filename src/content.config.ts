// 1. Import utilities from `astro:content`
import { defineCollection } from 'astro:content'
import { z } from 'astro/zod'

// 2. Import loader(s)
import { glob } from 'astro/loaders'

// 3. Define your collection(s)
const projects = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    author: z.string(),
    description: z.string(),
    navLabel: z.string().optional(),
    tags: z.array(z.string()).default([]),
  }),
})

const overviews = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/overviews' }),
  schema: z.object({
    title: z.string(),
    navLabel: z.string().optional(),
    description: z.string().optional(),
  }),
})

// 4. Export a single `collections` object to register your collection(s)
export const collections = {
  projects,
  overviews, // used for projects and posts/news overview pages
}
