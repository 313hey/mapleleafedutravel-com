export type ProgramVideo = {
  title: string
  location: string
  description: string
  youtubeId: string
  poster?: string
  duration?: string
}

// Only include videos cleared for this page.
export const videos: ProgramVideo[] = []
