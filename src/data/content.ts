/** @deprecated Prefer useContent() — kept for type/re-export convenience. */
export {
  defaultContent as _defaultContent,
  buildGalleryFromProjects,
  buildDefaultProjects,
} from '../content/defaults'
export type {
  ProjectCategory,
  Project,
  GalleryImage,
  SiteContent,
  FieldOfInterest,
} from '../content/types'
export { portfolioFilters } from '../content/types'

import { defaultContent } from '../content/defaults'
import { buildGalleryFromProjects } from '../content/defaults'

export const contactInfo = defaultContent.contactInfo
export const siteMeta = defaultContent.siteMeta
export const hero = defaultContent.hero
export const about = defaultContent.about
export const aboutPage = defaultContent.aboutPage
export const fieldsOfInterest = defaultContent.fieldsOfInterest
export const trustedClients = [
  { label: defaultContent.siteMeta.featuredIn, sublabel: 'Featured in' },
  { label: defaultContent.siteMeta.location, sublabel: 'Based in' },
]
export const portraitImage = defaultContent.portraitImage
export const galleryImages = buildGalleryFromProjects(defaultContent.projects)
export const projects = defaultContent.projects
export const communityProjects = defaultContent.projects.filter((p) =>
  p.categories.includes('Documentary'),
)
export const newsItems = defaultContent.newsItems
export const blogPosts = defaultContent.blogPosts
export const navLinks = defaultContent.navLinks
