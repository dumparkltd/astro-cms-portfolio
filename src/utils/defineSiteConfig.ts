import type { ImageMetadata } from 'astro'

export type NavigationItem =
  | {
      type?: 'link'
      label: string
      href: string
      external?: boolean
      highlight?: boolean
      icon?: string
      excludeFromLauncher?: boolean
    }
  | {
      type: 'dropdown'
      label: string
      icon?: string
      items: {
        label: string
        href: string
        external?: boolean
      }[]
      excludeFromLauncher?: boolean
    }

export type SocialItem = {
  label: string
  href: string
  icon: string
  external?: boolean
}

export type ContentTypes = {
  pages: boolean
  posts: boolean
  projects: boolean
}


export type SiteConfig = {
  name: string
  id: string
  logo?: ImageMetadata | null
  seo: {
    title: string
    subtitle?: string
    description?: string
    author?: string
    image?: ImageMetadata | string | null
  }
  navigation: {
    darkmode?: boolean
    items: NavigationItem[]
  }
  content?: ContentTypes
  socials?: SocialItem[]
}

const defaultConfig: Omit<SiteConfig, 'name' | 'id'> = {
  seo: {
    title: 'My Astro Site',
    subtitle: '',
    description: 'A website built with Accessible Astro Starter',
    author: '',
    image: null,
  },
  content: {
    pages: true,
    posts: true,
    projects: true,
  },
  navigation: {
    items: [],
  },
  socials: [],
}

export function defineSiteConfig(config: SiteConfig): SiteConfig {
  return {
    ...config,
    seo: {
      ...defaultConfig.seo,
      ...config.seo,
    },
    socials: config.socials ?? defaultConfig.socials,
    navigation: {
      ...defaultConfig.navigation,
      ...config.navigation,
    },
    content: {
      ...defaultConfig.content,
      ...config.content,
    } as ContentTypes,
  }
}
