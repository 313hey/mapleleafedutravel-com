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
export const photos: Photo[] = [
  {
    "category": "Friendship & Exchange",
    "caption": "Campus Friendship",
    "alt": "Campus Friendship",
    "width": 1080,
    "height": 720,
    "highlight": 1,
    "src": "/photos/1-large.webp",
    "thumbnail": "/photos/1-small.webp",
    "thumbnailSet": "/photos/1-mini.webp 560w, /photos/1-small.webp 1080w"
  },
  {
    "category": "Chinese Language",
    "caption": "Chinese Calligraphy",
    "alt": "Chinese Calligraphy",
    "width": 1080,
    "height": 810,
    "highlight": 2,
    "src": "/photos/19-large.webp",
    "thumbnail": "/photos/19-small.webp",
    "thumbnailSet": "/photos/19-mini.webp 560w, /photos/19-small.webp 1080w"
  },
  {
    "category": "Cultural Experiences",
    "caption": "Bamboo Pole Dance",
    "alt": "Bamboo Pole Dance",
    "width": 1080,
    "height": 720,
    "highlight": 6,
    "src": "/photos/6-large.webp",
    "thumbnail": "/photos/6-small.webp",
    "thumbnailSet": "/photos/6-mini.webp 560w, /photos/6-small.webp 1080w"
  },
  {
    "category": "City Exploration",
    "caption": "Coastal Exploration",
    "alt": "Coastal Exploration",
    "width": 1080,
    "height": 720,
    "highlight": 4,
    "src": "/photos/8-large.webp",
    "thumbnail": "/photos/8-small.webp",
    "thumbnailSet": "/photos/8-mini.webp 560w, /photos/8-small.webp 1080w"
  },
  {
    "category": "School Immersion",
    "caption": "Campus Cooking Class",
    "alt": "Campus Cooking Class",
    "width": 1080,
    "height": 810,
    "highlight": 5,
    "src": "/photos/14-large.webp",
    "thumbnail": "/photos/14-small.webp",
    "thumbnailSet": "/photos/14-mini.webp 560w, /photos/14-small.webp 1080w"
  },
  {
    "category": "City Exploration",
    "caption": "Shanghai Skyline",
    "alt": "Shanghai Skyline",
    "width": 1080,
    "height": 810,
    "highlight": 3,
    "hero": true,
    "src": "/photos/7-large.webp",
    "thumbnail": "/photos/7-small.webp",
    "thumbnailSet": "/photos/7-mini.webp 560w, /photos/7-small.webp 1080w"
  },
  {
    "category": "School Immersion",
    "caption": "Music Class",
    "alt": "Music Class",
    "width": 810,
    "height": 1080,
    "src": "/photos/42-large.webp",
    "thumbnail": "/photos/42-small.webp",
    "thumbnailSet": "/photos/42-mini.webp 420w, /photos/42-small.webp 810w"
  },
  {
    "category": "Cultural Experiences",
    "caption": "Tie Dye Creations",
    "alt": "Tie Dye Creations",
    "width": 1080,
    "height": 809,
    "highlight": 9,
    "src": "/photos/11-large.webp",
    "thumbnail": "/photos/11-small.webp",
    "thumbnailSet": "/photos/11-mini.webp 560w, /photos/11-small.webp 1080w"
  },
  {
    "category": "Campus Life",
    "caption": "Basketball Practice",
    "alt": "Basketball Practice",
    "width": 1080,
    "height": 720,
    "highlight": 7,
    "src": "/photos/28-large.webp",
    "thumbnail": "/photos/28-small.webp",
    "thumbnailSet": "/photos/28-mini.webp 560w, /photos/28-small.webp 1080w"
  },
  {
    "category": "Cultural Experiences",
    "caption": "Fujian Tulou Visit",
    "alt": "Fujian Tulou Visit",
    "width": 1080,
    "height": 720,
    "highlight": 8,
    "src": "/photos/17-large.webp",
    "thumbnail": "/photos/17-small.webp",
    "thumbnailSet": "/photos/17-mini.webp 560w, /photos/17-small.webp 1080w"
  },
  {
    "category": "Chinese Language",
    "caption": "Mandarin Practice",
    "alt": "Mandarin Practice",
    "width": 1080,
    "height": 720,
    "highlight": 10,
    "src": "/photos/16-large.webp",
    "thumbnail": "/photos/16-small.webp",
    "thumbnailSet": "/photos/16-mini.webp 560w, /photos/16-small.webp 1080w"
  },
  {
    "category": "Cultural Experiences",
    "caption": "Water Festival",
    "alt": "Water Festival",
    "width": 1080,
    "height": 720,
    "highlight": 11,
    "src": "/photos/44-large.webp",
    "thumbnail": "/photos/44-small.webp",
    "thumbnailSet": "/photos/44-mini.webp 560w, /photos/44-small.webp 1080w"
  },
  {
    "category": "Friendship & Exchange",
    "caption": "School Friends",
    "alt": "School Friends",
    "width": 1080,
    "height": 720,
    "highlight": 12,
    "src": "/photos/38-large.webp",
    "thumbnail": "/photos/38-small.webp",
    "thumbnailSet": "/photos/38-mini.webp 560w, /photos/38-small.webp 1080w"
  },
  {
    "category": "Campus Life",
    "caption": "Shanghai Campus Clock Tower",
    "alt": "Shanghai Campus Clock Tower",
    "width": 810,
    "height": 1080,
    "src": "/photos/34-large.webp",
    "thumbnail": "/photos/34-small.webp",
    "thumbnailSet": "/photos/34-mini.webp 420w, /photos/34-small.webp 810w"
  },
  {
    "category": "Cultural Experiences",
    "caption": "Hand Painted Kite",
    "alt": "Hand Painted Kite",
    "width": 1080,
    "height": 810,
    "highlight": 13,
    "src": "/photos/52-large.webp",
    "thumbnail": "/photos/52-small.webp",
    "thumbnailSet": "/photos/52-mini.webp 560w, /photos/52-small.webp 1080w"
  },
  {
    "category": "Friendship & Exchange",
    "caption": "Exchanging Gifts",
    "alt": "Exchanging Gifts",
    "width": 1080,
    "height": 810,
    "highlight": 14,
    "src": "/photos/50-large.webp",
    "thumbnail": "/photos/50-small.webp",
    "thumbnailSet": "/photos/50-mini.webp 560w, /photos/50-small.webp 1080w"
  },
  {
    "category": "School Immersion",
    "caption": "Outdoor Drone Practice",
    "alt": "Outdoor Drone Practice",
    "width": 1080,
    "height": 608,
    "src": "/photos/13-large.webp",
    "thumbnail": "/photos/13-small.webp",
    "thumbnailSet": "/photos/13-mini.webp 560w, /photos/13-small.webp 1080w"
  },
  {
    "category": "City Exploration",
    "caption": "Old Town Walk",
    "alt": "Old Town Walk",
    "width": 1080,
    "height": 810,
    "src": "/photos/29-large.webp",
    "thumbnail": "/photos/29-small.webp",
    "thumbnailSet": "/photos/29-mini.webp 560w, /photos/29-small.webp 1080w"
  },
  {
    "category": "City Exploration",
    "caption": "Shenzhen Urban Planning Exhibition",
    "alt": "Shenzhen Urban Planning Exhibition",
    "width": 1080,
    "height": 810,
    "src": "/photos/2-large.webp",
    "thumbnail": "/photos/2-small.webp",
    "thumbnailSet": "/photos/2-mini.webp 560w, /photos/2-small.webp 1080w"
  },
  {
    "category": "School Immersion",
    "caption": "One to One Learning",
    "alt": "One to One Learning",
    "width": 1080,
    "height": 809,
    "src": "/photos/3-large.webp",
    "thumbnail": "/photos/3-small.webp",
    "thumbnailSet": "/photos/3-mini.webp 560w, /photos/3-small.webp 1080w"
  },
  {
    "category": "School Immersion",
    "caption": "Collaborative Food Workshop",
    "alt": "Collaborative Food Workshop",
    "width": 1080,
    "height": 810,
    "src": "/photos/4-large.webp",
    "thumbnail": "/photos/4-small.webp",
    "thumbnailSet": "/photos/4-mini.webp 560w, /photos/4-small.webp 1080w"
  },
  {
    "category": "Friendship & Exchange",
    "caption": "Student Gift Exchange",
    "alt": "Student Gift Exchange",
    "width": 1080,
    "height": 720,
    "src": "/photos/5-large.webp",
    "thumbnail": "/photos/5-small.webp",
    "thumbnailSet": "/photos/5-mini.webp 560w, /photos/5-small.webp 1080w"
  },
  {
    "category": "School Immersion",
    "caption": "Sand Art Lesson",
    "alt": "Sand Art Lesson",
    "width": 1080,
    "height": 809,
    "src": "/photos/9-large.webp",
    "thumbnail": "/photos/9-small.webp",
    "thumbnailSet": "/photos/9-mini.webp 560w, /photos/9-small.webp 1080w"
  },
  {
    "category": "Campus Life",
    "caption": "Campus Welcome",
    "alt": "Campus Welcome",
    "width": 1080,
    "height": 810,
    "src": "/photos/10-large.webp",
    "thumbnail": "/photos/10-small.webp",
    "thumbnailSet": "/photos/10-mini.webp 560w, /photos/10-small.webp 1080w"
  },
  {
    "category": "Cultural Experiences",
    "caption": "Traditional Crafts Workshop",
    "alt": "Traditional Crafts Workshop",
    "width": 1080,
    "height": 810,
    "src": "/photos/12-large.webp",
    "thumbnail": "/photos/12-small.webp",
    "thumbnailSet": "/photos/12-mini.webp 560w, /photos/12-small.webp 1080w"
  },
  {
    "category": "Campus Life",
    "caption": "Friends on Campus",
    "alt": "Friends on Campus",
    "width": 1080,
    "height": 810,
    "src": "/photos/15-large.webp",
    "thumbnail": "/photos/15-small.webp",
    "thumbnailSet": "/photos/15-mini.webp 560w, /photos/15-small.webp 1080w"
  },
  {
    "category": "School Immersion",
    "caption": "Group Drumming",
    "alt": "Group Drumming",
    "width": 1080,
    "height": 720,
    "src": "/photos/18-large.webp",
    "thumbnail": "/photos/18-small.webp",
    "thumbnailSet": "/photos/18-mini.webp 560w, /photos/18-small.webp 1080w"
  },
  {
    "category": "City Exploration",
    "caption": "Exploring the Exhibition",
    "alt": "Exploring the Exhibition",
    "width": 1080,
    "height": 809,
    "src": "/photos/20-large.webp",
    "thumbnail": "/photos/20-small.webp",
    "thumbnailSet": "/photos/20-mini.webp 560w, /photos/20-small.webp 1080w"
  },
  {
    "category": "Chinese Language",
    "caption": "Brushwork Lesson",
    "alt": "Brushwork Lesson",
    "width": 1080,
    "height": 810,
    "src": "/photos/21-large.webp",
    "thumbnail": "/photos/21-small.webp",
    "thumbnailSet": "/photos/21-mini.webp 560w, /photos/21-small.webp 1080w"
  },
  {
    "category": "Friendship & Exchange",
    "caption": "Conversations by the Window",
    "alt": "Conversations by the Window",
    "width": 1080,
    "height": 809,
    "src": "/photos/22-large.webp",
    "thumbnail": "/photos/22-small.webp",
    "thumbnailSet": "/photos/22-mini.webp 560w, /photos/22-small.webp 1080w"
  },
  {
    "category": "Campus Life",
    "caption": "Shanghai Campus Courtyard",
    "alt": "Shanghai Campus Courtyard",
    "width": 1080,
    "height": 810,
    "src": "/photos/23-large.webp",
    "thumbnail": "/photos/23-small.webp",
    "thumbnailSet": "/photos/23-mini.webp 560w, /photos/23-small.webp 1080w"
  },
  {
    "category": "Campus Life",
    "caption": "Student Speaker",
    "alt": "Student Speaker",
    "width": 1080,
    "height": 810,
    "src": "/photos/24-large.webp",
    "thumbnail": "/photos/24-small.webp",
    "thumbnailSet": "/photos/24-mini.webp 560w, /photos/24-small.webp 1080w"
  },
  {
    "category": "Cultural Experiences",
    "caption": "Traditional Tin Art",
    "alt": "Traditional Tin Art",
    "width": 1080,
    "height": 720,
    "src": "/photos/25-large.webp",
    "thumbnail": "/photos/25-small.webp",
    "thumbnailSet": "/photos/25-mini.webp 560w, /photos/25-small.webp 1080w"
  },
  {
    "category": "School Immersion",
    "caption": "Drone Goggles Experience",
    "alt": "Drone Goggles Experience",
    "width": 1080,
    "height": 607,
    "src": "/photos/26-large.webp",
    "thumbnail": "/photos/26-small.webp",
    "thumbnailSet": "/photos/26-mini.webp 560w, /photos/26-small.webp 1080w"
  },
  {
    "category": "Campus Life",
    "caption": "Kitchen Smiles",
    "alt": "Kitchen Smiles",
    "width": 810,
    "height": 1080,
    "src": "/photos/27-large.webp",
    "thumbnail": "/photos/27-small.webp",
    "thumbnailSet": "/photos/27-mini.webp 420w, /photos/27-small.webp 810w"
  },
  {
    "category": "Cultural Experiences",
    "caption": "Sand Drawing",
    "alt": "Sand Drawing",
    "width": 1080,
    "height": 809,
    "src": "/photos/30-large.webp",
    "thumbnail": "/photos/30-small.webp",
    "thumbnailSet": "/photos/30-mini.webp 560w, /photos/30-small.webp 1080w"
  },
  {
    "category": "Campus Life",
    "caption": "Audience Applause",
    "alt": "Audience Applause",
    "width": 1080,
    "height": 720,
    "src": "/photos/31-large.webp",
    "thumbnail": "/photos/31-small.webp",
    "thumbnailSet": "/photos/31-mini.webp 560w, /photos/31-small.webp 1080w"
  },
  {
    "category": "Chinese Language",
    "caption": "Learning Chinese Together",
    "alt": "Learning Chinese Together",
    "width": 1080,
    "height": 810,
    "src": "/photos/32-large.webp",
    "thumbnail": "/photos/32-small.webp",
    "thumbnailSet": "/photos/32-mini.webp 560w, /photos/32-small.webp 1080w"
  },
  {
    "category": "Cultural Experiences",
    "caption": "Lion Dance Performance",
    "alt": "Lion Dance Performance",
    "width": 1080,
    "height": 810,
    "src": "/photos/33-large.webp",
    "thumbnail": "/photos/33-small.webp",
    "thumbnailSet": "/photos/33-mini.webp 560w, /photos/33-small.webp 1080w"
  },
  {
    "category": "City Exploration",
    "caption": "Shenzhen Museum Visit",
    "alt": "Shenzhen Museum Visit",
    "width": 1080,
    "height": 608,
    "src": "/photos/35-large.webp",
    "thumbnail": "/photos/35-small.webp",
    "thumbnailSet": "/photos/35-mini.webp 560w, /photos/35-small.webp 1080w"
  },
  {
    "category": "School Immersion",
    "caption": "English Conversation",
    "alt": "English Conversation",
    "width": 1080,
    "height": 810,
    "src": "/photos/36-large.webp",
    "thumbnail": "/photos/36-small.webp",
    "thumbnailSet": "/photos/36-mini.webp 560w, /photos/36-small.webp 1080w"
  },
  {
    "category": "Campus Life",
    "caption": "Golf Practice",
    "alt": "Golf Practice",
    "width": 1080,
    "height": 720,
    "src": "/photos/37-large.webp",
    "thumbnail": "/photos/37-small.webp",
    "thumbnailSet": "/photos/37-mini.webp 560w, /photos/37-small.webp 1080w"
  },
  {
    "category": "Campus Life",
    "caption": "Campus Sports Field",
    "alt": "Campus Sports Field",
    "width": 1080,
    "height": 810,
    "src": "/photos/39-large.webp",
    "thumbnail": "/photos/39-small.webp",
    "thumbnailSet": "/photos/39-mini.webp 560w, /photos/39-small.webp 1080w"
  },
  {
    "category": "Friendship & Exchange",
    "caption": "Friendship Ceremony",
    "alt": "Friendship Ceremony",
    "width": 1080,
    "height": 810,
    "src": "/photos/40-large.webp",
    "thumbnail": "/photos/40-small.webp",
    "thumbnailSet": "/photos/40-mini.webp 560w, /photos/40-small.webp 1080w"
  },
  {
    "category": "Cultural Experiences",
    "caption": "Outdoor Tai Chi",
    "alt": "Outdoor Tai Chi",
    "width": 1080,
    "height": 607,
    "src": "/photos/41-large.webp",
    "thumbnail": "/photos/41-small.webp",
    "thumbnailSet": "/photos/41-mini.webp 560w, /photos/41-small.webp 1080w"
  },
  {
    "category": "Friendship & Exchange",
    "caption": "Sharing a Card",
    "alt": "Sharing a Card",
    "width": 1080,
    "height": 810,
    "src": "/photos/43-large.webp",
    "thumbnail": "/photos/43-small.webp",
    "thumbnailSet": "/photos/43-mini.webp 560w, /photos/43-small.webp 1080w"
  },
  {
    "category": "School Immersion",
    "caption": "Cooking Partners",
    "alt": "Cooking Partners",
    "width": 810,
    "height": 1080,
    "src": "/photos/45-large.webp",
    "thumbnail": "/photos/45-small.webp",
    "thumbnailSet": "/photos/45-mini.webp 420w, /photos/45-small.webp 810w"
  },
  {
    "category": "City Exploration",
    "caption": "Garden Walk",
    "alt": "Garden Walk",
    "width": 1080,
    "height": 809,
    "src": "/photos/46-large.webp",
    "thumbnail": "/photos/46-small.webp",
    "thumbnailSet": "/photos/46-mini.webp 560w, /photos/46-small.webp 1080w"
  },
  {
    "category": "Friendship & Exchange",
    "caption": "Student Icebreaker",
    "alt": "Student Icebreaker",
    "width": 1080,
    "height": 810,
    "src": "/photos/47-large.webp",
    "thumbnail": "/photos/47-small.webp",
    "thumbnailSet": "/photos/47-mini.webp 560w, /photos/47-small.webp 1080w"
  },
  {
    "category": "Friendship & Exchange",
    "caption": "Meeting New Friends",
    "alt": "Meeting New Friends",
    "width": 1080,
    "height": 720,
    "src": "/photos/48-large.webp",
    "thumbnail": "/photos/48-small.webp",
    "thumbnailSet": "/photos/48-mini.webp 560w, /photos/48-small.webp 1080w"
  },
  {
    "category": "School Immersion",
    "caption": "Botanical Crafts",
    "alt": "Botanical Crafts",
    "width": 864,
    "height": 1080,
    "src": "/photos/49-large.webp",
    "thumbnail": "/photos/49-small.webp",
    "thumbnailSet": "/photos/49-mini.webp 448w, /photos/49-small.webp 864w"
  },
  {
    "category": "Cultural Experiences",
    "caption": "Martial Arts Lesson",
    "alt": "Martial Arts Lesson",
    "width": 1080,
    "height": 720,
    "src": "/photos/51-large.webp",
    "thumbnail": "/photos/51-small.webp",
    "thumbnailSet": "/photos/51-mini.webp 560w, /photos/51-small.webp 1080w"
  },
  {
    "category": "City Exploration",
    "caption": "Tidal Flat Teamwork",
    "alt": "Tidal Flat Teamwork",
    "width": 1080,
    "height": 720,
    "src": "/photos/53-large.webp",
    "thumbnail": "/photos/53-small.webp",
    "thumbnailSet": "/photos/53-mini.webp 560w, /photos/53-small.webp 1080w"
  },
  {
    "category": "Campus Life",
    "caption": "Cooking Class Friends",
    "alt": "Cooking Class Friends",
    "width": 810,
    "height": 1080,
    "src": "/photos/54-large.webp",
    "thumbnail": "/photos/54-small.webp",
    "thumbnailSet": "/photos/54-mini.webp 420w, /photos/54-small.webp 810w"
  },
  {
    "category": "School Immersion",
    "caption": "Classroom Conversations",
    "alt": "Classroom Conversations",
    "width": 1080,
    "height": 809,
    "src": "/photos/55-large.webp",
    "thumbnail": "/photos/55-small.webp",
    "thumbnailSet": "/photos/55-mini.webp 560w, /photos/55-small.webp 1080w"
  },
  {
    "category": "Campus Life",
    "caption": "Team Games",
    "alt": "Team Games",
    "width": 1080,
    "height": 810,
    "src": "/photos/56-large.webp",
    "thumbnail": "/photos/56-small.webp",
    "thumbnailSet": "/photos/56-mini.webp 560w, /photos/56-small.webp 1080w"
  },
  {
    "category": "Cultural Experiences",
    "caption": "Textile Workshop",
    "alt": "Textile Workshop",
    "width": 809,
    "height": 1080,
    "src": "/photos/57-large.webp",
    "thumbnail": "/photos/57-small.webp",
    "thumbnailSet": "/photos/57-mini.webp 419w, /photos/57-small.webp 809w"
  },
  {
    "category": "Cultural Experiences",
    "caption": "Group Dance",
    "alt": "Group Dance",
    "width": 1080,
    "height": 607,
    "src": "/photos/58-large.webp",
    "thumbnail": "/photos/58-small.webp",
    "thumbnailSet": "/photos/58-mini.webp 560w, /photos/58-small.webp 1080w"
  },
  {
    "category": "City Exploration",
    "caption": "Hiking Together",
    "alt": "Hiking Together",
    "width": 607,
    "height": 1080,
    "src": "/photos/59-large.webp",
    "thumbnail": "/photos/59-small.webp",
    "thumbnailSet": "/photos/59-mini.webp 315w, /photos/59-small.webp 607w"
  },
  {
    "category": "School Immersion",
    "caption": "Festive Classroom",
    "alt": "Festive Classroom",
    "width": 1080,
    "height": 810,
    "src": "/photos/60-large.webp",
    "thumbnail": "/photos/60-small.webp",
    "thumbnailSet": "/photos/60-mini.webp 560w, /photos/60-small.webp 1080w"
  },
  {
    "category": "Friendship & Exchange",
    "caption": "Portrait Art Exchange",
    "alt": "Portrait Art Exchange",
    "width": 1080,
    "height": 810,
    "src": "/photos/61-large.webp",
    "thumbnail": "/photos/61-small.webp",
    "thumbnailSet": "/photos/61-mini.webp 560w, /photos/61-small.webp 1080w"
  }
]
