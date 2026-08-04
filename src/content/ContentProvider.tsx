import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react'
import { buildGalleryFromProjects } from './defaults'
import { clearAllMedia, deleteMedia, isMediaSrc, mediaIdFromSrc, saveMedia } from './mediaDb'
import { loadContent, resetContent, saveContent } from './storage'
import type {
  FieldOfInterest,
  GalleryImage,
  Project,
  SiteContent,
} from './types'

type ContentContextValue = {
  content: SiteContent
  galleryImages: GalleryImage[]
  communityProjects: Project[]
  ready: boolean
  updateContent: (updater: (prev: SiteContent) => SiteContent) => void
  setSection: <K extends keyof SiteContent>(key: K, value: SiteContent[K]) => void
  addProject: (project: Omit<Project, 'images'> & { images?: GalleryImage[] }) => void
  updateProject: (id: string, patch: Partial<Project>) => void
  deleteProject: (id: string) => void
  addImagesToProject: (projectId: string, files: File[]) => Promise<void>
  removeImageFromProject: (projectId: string, imageId: string) => Promise<void>
  setProjectCover: (projectId: string, src: string) => void
  reorderProjectImages: (projectId: string, images: GalleryImage[]) => void
  updateField: (index: number, field: FieldOfInterest) => void
  addField: (field: FieldOfInterest) => void
  removeField: (index: number) => void
  addProjectCategory: (name: string) => boolean
  removeProjectCategory: (name: string) => void
  uploadPortrait: (file: File) => Promise<void>
  changePassword: (next: string) => void
  resetToDefaults: () => Promise<void>
  replaceContent: (next: SiteContent) => void
}

const ContentContext = createContext<ContentContextValue | null>(null)

function slugify(title: string) {
  return (
    title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '') || `project-${Date.now()}`
  )
}

export function ContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<SiteContent>(() => loadContent())
  const [ready, setReady] = useState(false)

  useEffect(() => {
    setReady(true)
  }, [])

  useEffect(() => {
    if (!ready) return
    saveContent(content)
    document.title = content.siteMeta.title
  }, [content, ready])

  const updateContent = (updater: (prev: SiteContent) => SiteContent) => {
    setContent((prev) => updater(prev))
  }

  const setSection = <K extends keyof SiteContent>(key: K, value: SiteContent[K]) => {
    updateContent((prev) => ({ ...prev, [key]: value }))
  }

  const addProject: ContentContextValue['addProject'] = (project) => {
    const id = project.id || slugify(project.title)
    updateContent((prev) => ({
      ...prev,
      projects: [
        ...prev.projects,
        {
          id,
          title: project.title,
          cover: project.cover || '',
          categories: project.categories,
          images: project.images ?? [],
        },
      ],
      about: {
        ...prev.about,
        stat: prev.projects.length + 1,
      },
    }))
  }

  const updateProject: ContentContextValue['updateProject'] = (id, patch) => {
    updateContent((prev) => ({
      ...prev,
      projects: prev.projects.map((p) => (p.id === id ? { ...p, ...patch } : p)),
    }))
  }

  const deleteProject: ContentContextValue['deleteProject'] = (id) => {
    updateContent((prev) => {
      const target = prev.projects.find((p) => p.id === id)
      if (target) {
        for (const img of target.images) {
          if (isMediaSrc(img.src)) {
            void deleteMedia(mediaIdFromSrc(img.src))
          }
        }
      }
      return {
        ...prev,
        projects: prev.projects.filter((p) => p.id !== id),
        about: {
          ...prev.about,
          stat: Math.max(0, prev.projects.length - 1),
        },
      }
    })
  }

  const addImagesToProject: ContentContextValue['addImagesToProject'] = async (
    projectId,
    files,
  ) => {
    const uploaded: GalleryImage[] = []
    for (const file of files) {
      const src = await saveMedia(file)
      uploaded.push({
        id: crypto.randomUUID(),
        src,
        alt: file.name.replace(/\.[^.]+$/, ''),
      })
    }
    updateContent((prev) => ({
      ...prev,
      projects: prev.projects.map((p) => {
        if (p.id !== projectId) return p
        const images = [...p.images, ...uploaded]
        return {
          ...p,
          images,
          cover: p.cover || uploaded[0]?.src || p.cover,
        }
      }),
    }))
  }

  const removeImageFromProject: ContentContextValue['removeImageFromProject'] = async (
    projectId,
    imageId,
  ) => {
    let srcToDelete: string | null = null
    updateContent((prev) => ({
      ...prev,
      projects: prev.projects.map((p) => {
        if (p.id !== projectId) return p
        const image = p.images.find((img) => img.id === imageId)
        if (image) srcToDelete = image.src
        const images = p.images.filter((img) => img.id !== imageId)
        const cover =
          p.cover && image && p.cover === image.src ? images[0]?.src ?? '' : p.cover
        return { ...p, images, cover }
      }),
    }))
    if (srcToDelete && isMediaSrc(srcToDelete)) {
      await deleteMedia(mediaIdFromSrc(srcToDelete))
    }
  }

  const setProjectCover: ContentContextValue['setProjectCover'] = (projectId, src) => {
    updateProject(projectId, { cover: src })
  }

  const reorderProjectImages: ContentContextValue['reorderProjectImages'] = (
    projectId,
    images,
  ) => {
    updateProject(projectId, { images })
  }

  const updateField: ContentContextValue['updateField'] = (index, field) => {
    updateContent((prev) => ({
      ...prev,
      fieldsOfInterest: prev.fieldsOfInterest.map((f, i) => (i === index ? field : f)),
    }))
  }

  const addField: ContentContextValue['addField'] = (field) => {
    updateContent((prev) => ({
      ...prev,
      fieldsOfInterest: [...prev.fieldsOfInterest, field],
    }))
  }

  const removeField: ContentContextValue['removeField'] = (index) => {
    updateContent((prev) => ({
      ...prev,
      fieldsOfInterest: prev.fieldsOfInterest.filter((_, i) => i !== index),
    }))
  }

  const addProjectCategory: ContentContextValue['addProjectCategory'] = (name) => {
    const cleaned = name.trim().replace(/\s+/g, ' ')
    if (!cleaned) return false
    if (
      content.projectCategories.some((c) => c.toLowerCase() === cleaned.toLowerCase())
    ) {
      return false
    }
    updateContent((prev) => ({
      ...prev,
      projectCategories: [...prev.projectCategories, cleaned],
    }))
    return true
  }

  const removeProjectCategory: ContentContextValue['removeProjectCategory'] = (name) => {
    updateContent((prev) => ({
      ...prev,
      projectCategories: prev.projectCategories.filter((c) => c !== name),
      projects: prev.projects.map((p) => ({
        ...p,
        categories: p.categories.filter((c) => c !== name),
      })),
    }))
  }

  const uploadPortrait: ContentContextValue['uploadPortrait'] = async (file) => {
    const src = await saveMedia(file)
    updateContent((prev) => {
      if (isMediaSrc(prev.portraitImage.src)) {
        void deleteMedia(mediaIdFromSrc(prev.portraitImage.src))
      }
      if (isMediaSrc(prev.aboutPage.portrait)) {
        void deleteMedia(mediaIdFromSrc(prev.aboutPage.portrait))
      }
      return {
        ...prev,
        portraitImage: { ...prev.portraitImage, src },
        aboutPage: { ...prev.aboutPage, portrait: src },
      }
    })
  }

  const changePassword: ContentContextValue['changePassword'] = (next) => {
    updateContent((prev) => ({ ...prev, adminPassword: next }))
  }

  const resetToDefaults: ContentContextValue['resetToDefaults'] = async () => {
    await clearAllMedia()
    setContent(resetContent())
  }

  const replaceContent: ContentContextValue['replaceContent'] = (next) => {
    setContent(next)
  }

  const galleryImages = buildGalleryFromProjects(content.projects)
  const communityProjects = content.projects.filter((p) =>
    p.categories.includes('Documentary'),
  )

  const value: ContentContextValue = {
    content,
    galleryImages,
    communityProjects,
    ready,
    updateContent,
    setSection,
    addProject,
    updateProject,
    deleteProject,
    addImagesToProject,
    removeImageFromProject,
    setProjectCover,
    reorderProjectImages,
    updateField,
    addField,
    removeField,
    addProjectCategory,
    removeProjectCategory,
    uploadPortrait,
    changePassword,
    resetToDefaults,
    replaceContent,
  }

  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>
}

export function useContent() {
  const ctx = useContext(ContentContext)
  if (!ctx) throw new Error('useContent must be used within ContentProvider')
  return ctx
}
