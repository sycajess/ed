import type { Project, SiteContent } from './types'

const galleryFolders: Record<string, number> = {
  fire: 7,
  galamsey: 7,
  clock: 4,
  events: 3,
  tvet: 4,
  grad: 7,
  family: 3,
  conference: 5,
}

const foldersWithMain = ['fire', 'galamsey', 'clock', 'events', 'tvet', 'grad'] as const

function galleryImagePath(folder: string, index: number) {
  if (folder === 'fire') return `/images/fire/fire${index}.jpg`
  if (folder === 'galamsey') return `/images/galamsey/galamsey${index}.jpg`
  if (folder === 'clock') {
    const clockFiles = [1, 2, 3, 5]
    return `/images/clock/clock${clockFiles[index - 1]}.jpg`
  }
  if (folder === 'events') return `/images/events/events${index}.jpg`
  if (folder === 'tvet') return `/images/tvet/tvet${index}.jpg`
  if (folder === 'grad') return `/images/grad/grad${index}.jpg`
  if (folder === 'family') return `/images/family/family${index}.jpg`
  if (folder === 'conference') return `/images/conference/conference${index}.jpg`
  return `/images/${folder}/${folder}${index}.jpg`
}

const folderTitles: Record<string, string> = {
  fire: 'What the Fire Could not Take',
  galamsey: 'Stop Galamsey Now',
  clock: 'Street Photography',
  events: 'Special Events',
  tvet: 'TVET Documentary',
  grad: 'Headshots & Grad Portraits',
  family: 'Family',
  conference: 'Conference',
}

function buildProjectImages(folder: string, count: number) {
  const images = Array.from({ length: count }, (_, i) => ({
    id: `${folder}-${i + 1}`,
    src: galleryImagePath(folder, i + 1),
    alt: folderTitles[folder] ?? folder,
  }))
  if ((foldersWithMain as readonly string[]).includes(folder)) {
    images.unshift({
      id: `${folder}-main`,
      src: `/images/${folder}/main.jpg`,
      alt: folderTitles[folder] ?? folder,
    })
  }
  return images
}

const projectMeta: Omit<Project, 'images'>[] = [
  {
    id: 'fire',
    title: 'What the Fire Could not Take',
    cover: '/images/fire/main.jpg',
    categories: ['Documentary', 'Photography'],
  },
  {
    id: 'galamsey',
    title: 'Stop Galamsey Now',
    cover: '/images/galamsey/main.jpg',
    categories: ['Documentary', 'Inspiration'],
  },
  {
    id: 'tvet',
    title: 'TVET Documentary',
    cover: '/images/tvet/main.jpg',
    categories: ['Documentary', 'Photography'],
  },
  {
    id: 'grad',
    title: 'Headshots & Grad Portraits',
    cover: '/images/grad/main.jpg',
    categories: ['Photography', 'Inspiration'],
  },
  {
    id: 'events',
    title: 'Special Events',
    cover: '/images/events/main.jpg',
    categories: ['Photography', 'Inspiration'],
  },
  {
    id: 'conference',
    title: 'Conference',
    cover: '/images/conference/conference1.jpg',
    categories: ['Photography'],
  },
  {
    id: 'clock',
    title: 'Street Photography',
    cover: '/images/clock/main.jpg',
    categories: ['Photography', 'Inspiration'],
  },
  {
    id: 'family',
    title: 'Family',
    cover: '/images/family/family1.jpg',
    categories: ['Photography', 'Inspiration'],
  },
]

export function buildDefaultProjects(): Project[] {
  return projectMeta.map((meta) => ({
    ...meta,
    images: buildProjectImages(meta.id, galleryFolders[meta.id] ?? 0),
  }))
}

/** Interleave project images so the home grid shows variety. */
export function buildGalleryFromProjects(projects: Project[]) {
  const pools = projects.map((p) => [...p.images])
  const result: { id: string; src: string; alt: string }[] = []
  let added = true
  while (added) {
    added = false
    for (const pool of pools) {
      const next = pool.shift()
      if (next) {
        result.push(next)
        added = true
      }
    }
  }
  return result
}

export const defaultContent: SiteContent = {
  contactInfo: {
    phone: '+233545852194',
    phoneDisplay: '+233 54 585 2194',
    email: 'danielekowamoo@gmail.com',
    instagram: 'https://www.instagram.com/ekowdaniels_/',
    whatsapp: 'https://wa.me/233545852194',
  },
  siteMeta: {
    name: 'Ekow Daniels',
    title: 'Ekow Daniels – Visual Storyteller',
    location: 'Accra, Ghana',
    featuredIn: 'Photography Today',
  },
  hero: {
    line1: 'Imagination',
    line2: 'Framed in Pictures',
  },
  about: {
    label: 'About Me',
    name: 'Ekow Daniels',
    stat: 10,
    statLabel: 'featured photography projects',
    bio: 'Explore the incredible journey of Ekow Daniels, a photographer whose work captures the beauty of the world through diverse styles and techniques revealing his artistic talent and creativity. Based in Accra, Ghana, he is drawn to documentary work, portraiture, and the everyday moments that reveal resilience, joy, and community.',
    extendedBio:
      'From frontline environmental stories to graduation portraits, his images aim to honour the people in front of the lens with honesty and care — preserving memory, meaning, and the spirit of those he photographs.',
  },
  aboutPage: {
    tagline: 'Photography. Documentary. Story Telling.',
    portrait: '/images/EK.jpg',
    nameLines: ['EKOW', 'DANIELS'],
    body: `Ekow Daniels is a Ghanaian photographer and visual storyteller based in Accra. His work captures the beauty of the world through diverse styles and techniques — revealing artistic talent, creativity, and a deep care for the people in front of his lens.

Drawn to documentary work, portraiture, and everyday moments that reveal resilience, joy, and community, Ekow documents stories from frontline environmental issues to graduation portraits and family milestones.

His images aim to honour subjects with honesty and care — preserving memory, meaning, and the spirit of those he photographs. Through his practice, he seeks to share untold stories across diverse demographics and contribute meaningfully to visual storytelling in Ghana and beyond.`,
    visionTitle: 'The Bigger Vision',
    vision: [
      'In his photography journey, each life experience and encounter with remarkable individuals has fueled a passion for capturing captivating moments. Photography is both craft and calling — a way of listening, witnessing, and preserving what matters.',
      'From covering environmental stories like Stop Galamsey and fire response work, to TVET documentaries, conferences, and intimate family portraits, his practice balances aesthetic sensitivity with ethical engagement — creating stories that deepen empathy and preserve cultural memory.',
    ],
  },
  fieldsOfInterest: [
    {
      title: 'Photography',
      description:
        'An immensely skilled photographer, who crafts visual poetry, immortalizing rare, unique and extraordinary in every frame.',
    },
    {
      title: 'Documentary',
      description:
        'A specialization which lies in documentary photography, where he skillfully weaves compelling narratives through visual storytelling.',
    },
    {
      title: 'Story-Telling',
      description:
        'A well respected master at storytelling through his photography, particularly focusing on sharing the untold stories of diverse demographics.',
    },
  ],
  projectCategories: ['Documentary', 'Photography', 'Inspiration'],
  portraitImage: {
    src: '/images/EK-home.jpg',
    alt: 'Ekow Daniels — Photographer & Visual Storyteller',
  },
  projects: buildDefaultProjects(),
  newsItems: [
    {
      id: 'featured',
      title: 'Featured in Photography Today',
      excerpt:
        'Ekow Daniels’ visual storytelling work has been recognized by Photography Today, highlighting his documentary and portrait practice from Accra, Ghana.',
      image: '/images/EK.jpg',
    },
    {
      id: 'galamsey-story',
      title: 'Stop Galamsey Now',
      excerpt:
        'A documentary series capturing the human and environmental cost of illegal mining — and the communities calling for change.',
      image: '/images/galamsey/main.jpg',
    },
    {
      id: 'fire-story',
      title: 'What the Fire Could not Take',
      excerpt:
        'Frontline images from fire response work — moments of urgency, resilience, and the people who stand between disaster and recovery.',
      image: '/images/fire/main.jpg',
    },
  ],
  blogPosts: [
    {
      id: 'visual-storytelling',
      title: 'On Visual Storytelling',
      date: '2025',
      excerpt:
        'Why documentary photography is an act of listening — and how frames can preserve dignity, memory, and meaning.',
      image: '/images/tvet/main.jpg',
    },
    {
      id: 'everyday-moments',
      title: 'Everyday Moments That Matter',
      date: '2025',
      excerpt:
        'From family portraits to street scenes, the quiet frames often carry the loudest stories.',
      image: '/images/family/family1.jpg',
    },
    {
      id: 'documentary-practice',
      title: 'Documentary Practice in Accra',
      date: '2024',
      excerpt:
        'Working between environmental stories, community events, and portrait commissions in Ghana’s capital.',
      image: '/images/clock/main.jpg',
    },
  ],
  navLinks: [
    { label: 'Home', to: '/' },
    { label: 'About', to: '/about' },
    { label: 'Portfolio', to: '/portfolio' },
    { label: 'Community Projects', to: '/community-projects' },
    { label: 'Contact', to: '/contact' },
  ],
  adminPassword: 'ekow2026',
}
