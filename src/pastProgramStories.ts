export type ProgramStory = {
  name: string
  region?: string
  date?: string
  destination?: string
  days?: number
  students?: number
  highlights: string[]
  photos?: { src: string; alt: string }[]
  video?: string
  feedback?: string
}

export const stories: ProgramStory[] = []
