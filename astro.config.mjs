import { defineConfig } from 'astro/config'
import { fileURLToPath } from 'url'
import compress from 'astro-compress'
import icon from 'astro-icon'
import mdx from '@astrojs/mdx'
import sitemap from '@astrojs/sitemap'
import tailwindcss from '@tailwindcss/vite'

import remarkDirective from 'remark-directive'
import { remarkLayoutDirectives } from './src/utils/remark-directives.mjs'

import { localeKeys, defaultLocale, localeTags } from './src/config/locales.ts'

const viteConfig = {
  css: {
    preprocessorOptions: {
      scss: {
        loadPaths: [fileURLToPath(new URL('./src/assets', import.meta.url))],
        logger: {
          warn: () => {},
        },
      },
    },
  },
  plugins: [tailwindcss()],
  resolve: {
    alias: {
      '@components': fileURLToPath(new URL('./src/components', import.meta.url)),
      '@layouts': fileURLToPath(new URL('./src/layouts', import.meta.url)),
      '@assets': fileURLToPath(new URL('./src/assets', import.meta.url)),
      '@utils': fileURLToPath(new URL('./src/utils', import.meta.url)),
      '@messages': fileURLToPath(new URL('./src/messages', import.meta.url)),
      '@config': fileURLToPath(new URL('./src/config', import.meta.url)),
      '@locales': fileURLToPath(new URL('./src/config/locales.ts', import.meta.url)),
      '@site-config': fileURLToPath(new URL('./src/config/theme.ts', import.meta.url)),
    },
  },
}
const config = defineConfig({
  compressHTML: true,
  site: 'https://example.com',
  integrations: [compress(), icon(), mdx(), sitemap()],
  markdown: {
    remarkPlugins: [remarkDirective, remarkLayoutDirectives],
  },
  vite: viteConfig,
  i18n: {
    locales: localeKeys,
    defaultLocale,
    prefixDefaultLocale: false,
    localeTags,
  },
})

export default config;
