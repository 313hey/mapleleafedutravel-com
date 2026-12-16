export type ProgramVideo = {
  title: string
  location: string
  description: string
  youtubeId: string
}

// Only include videos cleared for this page.
export const videos: ProgramVideo[] = []
