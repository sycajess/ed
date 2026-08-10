import { defaultContent } from './defaults'
import { CONTENT_STORAGE_KEY, type SiteContent } from './types'

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

/** Merge saved content over defaults so new fields still appear after updates. */
export function mergeWithDefaults(saved: Partial<SiteContent> | null): SiteContent {
  if (!saved || !isObject(saved)) return structuredClone(defaultContent)

  return {
    ...structuredClone(defaultContent),
    ...saved,
    contactInfo: { ...defaultContent.contactInfo, ...saved.contactInfo },
    siteMeta: { ...defaultContent.siteMeta, ...saved.siteMeta },
    hero: { ...defaultContent.hero, ...saved.hero },
    about: { ...defaultContent.about, ...saved.about },
    aboutPage: {
      ...defaultContent.aboutPage,
      ...saved.aboutPage,
      nameLines: saved.aboutPage?.nameLines ?? defaultContent.aboutPage.nameLines,
      vision: saved.aboutPage?.vision ?? defaultContent.aboutPage.vision,
    },
    fieldsOfInterest: saved.fieldsOfInterest ?? defaultContent.fieldsOfInterest,
    projectCategories: (() => {
      const savedCats = saved.projectCategories
      const fromProjects = (saved.projects ?? []).flatMap((p) => p.categories ?? [])
      const merged = [
        ...(Array.isArray(savedCats) ? savedCats : defaultContent.projectCategories),
        ...fromProjects,
      ]
      return [...new Set(merged.map((c) => c.trim()).filter(Boolean))]
    })(),
    portraitImage: (() => {
      const merged = { ...defaultContent.portraitImage, ...saved.portraitImage }
      // Old default shared the about-page file; move homepage to the new portrait.
      if (merged.src === '/images/EK.jpg') {
        return { ...merged, src: defaultContent.portraitImage.src }
      }
      return merged
    })(),
    projects: (saved.projects ?? defaultContent.projects).map((project) => {
      const fallback = defaultContent.projects.find((p) => p.id === project.id)
      return {
        ...project,
        images:
          Array.isArray(project.images) && project.images.length > 0
            ? project.images
            : (fallback?.images ?? []),
      }
    }),
    newsItems: saved.newsItems ?? defaultContent.newsItems,
    blogPosts: saved.blogPosts ?? defaultContent.blogPosts,
    navLinks: saved.navLinks ?? defaultContent.navLinks,
    adminPassword: saved.adminPassword ?? defaultContent.adminPassword,
  }
}

export function loadContent(): SiteContent {
  try {
    const raw = localStorage.getItem(CONTENT_STORAGE_KEY)
    if (!raw) return structuredClone(defaultContent)
    return mergeWithDefaults(JSON.parse(raw) as Partial<SiteContent>)
  } catch {
    return structuredClone(defaultContent)
  }
}

export function saveContent(content: SiteContent): void {
  localStorage.setItem(CONTENT_STORAGE_KEY, JSON.stringify(content))
}

export function resetContent(): SiteContent {
  localStorage.removeItem(CONTENT_STORAGE_KEY)
  return structuredClone(defaultContent)
}

export function exportContentJson(content: SiteContent): string {
  return JSON.stringify(content, null, 2)
}

export function importContentJson(json: string): SiteContent {
  const parsed = JSON.parse(json) as Partial<SiteContent>
  const merged = mergeWithDefaults(parsed)
  saveContent(merged)
  return merged
}
