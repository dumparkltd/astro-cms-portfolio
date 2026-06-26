import { defineSiteConfig } from '@utils/defineSiteConfig'
import previewImage from '@assets/img/social-preview-image.png'
import logoImage from '@assets/img/logo.svg'

export default defineSiteConfig({
  name: 'Astro CMS Portfolio Test',
  id: 'astro-cms-portfolio-test',
  seo: {
    title: 'Astro CMS Portfolio Test',
    description: 'Astro CMS Portfolio Test is set up as an accessible portfolio with project pages and a contact flow.',
    image: previewImage,
  },
  logo: logoImage,
  content: {
    pages: true,
    posts: true,
    projects: true,
  },
  navigation: {
    items: [],
  },
  socials: [],
})
