export type ProjectCategory = string

export type GalleryImage = {
  id: string
  src: string
  alt: string
}

export type Project = {
  id: string
  title: string
  cover: string
  categories: ProjectCategory[]
  images: GalleryImage[]
}

export type FieldOfInterest = {
  title: string
  description: string
}

export type NewsItem = {
  id: string
  title: string
  excerpt: string
  image: string
}

export type BlogPost = {
  id: string
  title: string
  date: string
  excerpt: string
  image: string
}

export type NavLink = {
  label: string
  to: string
}

export type SiteContent = {
  contactInfo: {
    phone: string
    phoneDisplay: string
    email: string
    instagram: string
    whatsapp: string
  }
  siteMeta: {
    name: string
    title: string
    location: string
    featuredIn: string
  }
  hero: {
    line1: string
    line2: string
  }
  about: {
    label: string
    name: string
    stat: number
    statLabel: string
    bio: string
    extendedBio: string
  }
  aboutPage: {
    tagline: string
    portrait: string
    nameLines: [string, string]
    body: string
    visionTitle: string
    vision: string[]
  }
  fieldsOfInterest: FieldOfInterest[]
  projectCategories: ProjectCategory[]
  portraitImage: {
    src: string
    alt: string
  }
  projects: Project[]
  newsItems: NewsItem[]
  blogPosts: BlogPost[]
  navLinks: NavLink[]
  adminPassword: string
}

export const DEFAULT_PROJECT_CATEGORIES = [
  'Documentary',
  'Photography',
  'Inspiration',
] as const

/** @deprecated Prefer content.projectCategories — kept for older imports */
export const portfolioFilters = ['All', ...DEFAULT_PROJECT_CATEGORIES] as const

export const CONTENT_STORAGE_KEY = 'ekow-site-content-v1'
export const ADMIN_SESSION_KEY = 'ekow-admin-session'
export const MEDIA_DB_NAME = 'ekow-media-db'
export const MEDIA_STORE = 'media'
export const MEDIA_PREFIX = 'media:'
