import type { CampusPhoto } from './CampusPhotoGallery'

export const categories = ['School Immersion', 'Chinese Language', 'Cultural Experiences',
  'Campus Life', 'City Exploration', 'Friendship & Exchange'] as const

type Photo = CampusPhoto & {
  category: typeof categories[number]
  width: number
  height: number
  highlight?: number
  hero?: boolean
}

// Add only cleared WebP derivatives. Keep the original aspect ratio in width and height.
export const photos: Photo[] = []
