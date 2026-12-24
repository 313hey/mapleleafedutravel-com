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

export const stories: ProgramStory[] = [
  {
    name: 'From Russia to Hainan',
    region: 'Primary school group from Russia',
    date: 'November 2026',
    destination: 'Haikou & Sanya',
    days: 11,
    highlights: [
      'Four school days at Maple Leaf Hainan on the school’s own timetable: a Chinese lesson every day with a Maple Leaf Chinese teacher, English with an international teacher, and math, music, art, swimming, coding, PE, golf and fencing.',
      'Evening sessions with Chinese homework help, calligraphy, heritage crafts and creative art.',
      'Hainan Museum, Qilou Old Street and Yundong Library in Haikou, then three days in Sanya, including Dadonghai beach and Yalong Bay Tropical Forest Park.',
      'A closing ceremony and group photo on the final afternoon.',
    ],
  },
]
