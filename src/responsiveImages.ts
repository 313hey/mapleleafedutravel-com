// Phone-sized copies of large images, made by resizing the originals.
// srcSetFor() lets the browser pick the small one on phones.
// Each entry: [small copy, original width, small copy width (800 if left out)].
const smallVersions: Record<string, readonly [string, number, number?]> = {
  "/figma-assets/cta-exact.webp": [
    "/figma-assets/cta-exact-sm.webp",
    2000,
    1600
  ],
  "/figma-assets/collage-school-immersion-opt.webp": [
    "/figma-assets/collage-school-immersion-opt-sm.webp",
    1030,
    520
  ],
  "/figma-assets/collage-cultural-discovery-opt.webp": [
    "/figma-assets/collage-cultural-discovery-opt-sm.webp",
    920,
    520
  ],
  "/figma-assets/collage-educational-travel-opt.webp": [
    "/figma-assets/collage-educational-travel-opt-sm.webp",
    1030,
    520
  ],
  "/figma-assets/language-facility-restrooms.webp": [
    "/figma-assets/language-facility-restrooms-sm.webp",
    1050,
    560
  ],
  "/figma-assets/language-facility-dorm-room.webp": [
    "/figma-assets/language-facility-dorm-room-sm.webp",
    1448,
    560
  ],
  "/figma-assets/language-facility-dining-hall.webp": [
    "/figma-assets/language-facility-dining-hall-sm.webp",
    1050,
    560
  ],
  "/figma-assets/language-facility-bathroom.webp": [
    "/figma-assets/language-facility-bathroom-sm.webp",
    950,
    560
  ],
  "/figma-assets/language-facility-classroom.webp": [
    "/figma-assets/language-facility-classroom-sm.webp",
    1820,
    660
  ],
  "/figma-assets/language-facility-student-room.webp": [
    "/figma-assets/language-facility-student-room-sm.webp",
    950,
    560
  ],
  "/images/accommodation/shanghai-1-thumb.webp": [
    "/images/accommodation/shanghai-1-thumb-sm.webp",
    820,
    560
  ],
  "/images/accommodation/shanghai-2-thumb.webp": [
    "/images/accommodation/shanghai-2-thumb-sm.webp",
    820,
    560
  ],
  "/images/accommodation/shenzhen-1-thumb.webp": [
    "/images/accommodation/shenzhen-1-thumb-sm.webp",
    820,
    560
  ],
  "/images/accommodation/shenzhen-2-thumb.webp": [
    "/images/accommodation/shenzhen-2-thumb-sm.webp",
    820,
    560
  ],
  "/images/accommodation/hainan-1-thumb.webp": [
    "/images/accommodation/hainan-1-thumb-sm.webp",
    820,
    560
  ],
  "/images/accommodation/hainan-2-thumb.webp": [
    "/images/accommodation/hainan-2-thumb-sm.webp",
    820,
    560
  ],
  "/images/accommodation/chongqing-1-thumb.webp": [
    "/images/accommodation/chongqing-1-thumb-sm.webp",
    820,
    560
  ],
  "/images/accommodation/chongqing-2-thumb.webp": [
    "/images/accommodation/chongqing-2-thumb-sm.webp",
    820,
    560
  ],
  "/images/accommodation/tianjin-teda-1-thumb.webp": [
    "/images/accommodation/tianjin-teda-1-thumb-sm.webp",
    820,
    560
  ],
  "/images/accommodation/tianjin-teda-2-thumb.webp": [
    "/images/accommodation/tianjin-teda-2-thumb-sm.webp",
    820,
    560
  ],
  "/images/accommodation/tianjin-huayuan-1-thumb.webp": [
    "/images/accommodation/tianjin-huayuan-1-thumb-sm.webp",
    820,
    560
  ],
  "/images/accommodation/tianjin-huayuan-2-thumb.webp": [
    "/images/accommodation/tianjin-huayuan-2-thumb-sm.webp",
    820,
    560
  ],
  "/images/accommodation/wuhan-1-thumb.webp": [
    "/images/accommodation/wuhan-1-thumb-sm.webp",
    820,
    560
  ],
  "/images/accommodation/wuhan-2-thumb.webp": [
    "/images/accommodation/wuhan-2-thumb-sm.webp",
    820,
    560
  ],
  "/images/23fa876da8f8c75ca64dc01ecbe75658.webp": [
    "/images/23fa876da8f8c75ca64dc01ecbe75658-sm.webp",
    860,
    600
  ],
  "/images/71a20401bd60f2aa42c5ab07ff17dd1d.webp": [
    "/images/71a20401bd60f2aa42c5ab07ff17dd1d-sm.webp",
    760,
    600
  ],
  "/images/2f5f24a9fddf8b12eb86252f6e5adf8c.webp": [
    "/images/2f5f24a9fddf8b12eb86252f6e5adf8c-sm.webp",
    860,
    600
  ],
  "/images/travel-to-china/cc228eec4f359857f5a32a1ea6de5b1c.webp": [
    "/images/travel-to-china/cc228eec4f359857f5a32a1ea6de5b1c-sm.webp",
    1920
  ],
  "/images/school-immersion-students.webp": [
    "/images/school-immersion-students-sm.webp",
    1710
  ],
  "/figma-assets/language-location-shenzhen.webp": [
    "/figma-assets/language-location-shenzhen-sm.webp",
    1280
  ],
  "/figma-assets/language-location-hainan.webp": [
    "/figma-assets/language-location-hainan-sm.webp",
    1060
  ],
  "/figma-assets/language-location-wuhan.webp": [
    "/figma-assets/language-location-wuhan-sm.webp",
    1270
  ],
  "/figma-assets/language-location-dalian.webp": [
    "/figma-assets/language-location-dalian-sm.webp",
    1260
  ],
  "/figma-assets/language-location-hohhot.webp": [
    "/figma-assets/language-location-hohhot-sm.webp",
    1400
  ],
  "/images/travel-destinations/ba04e408729861fc4d8bfa607d0f5deb.webp": [
    "/images/travel-destinations/ba04e408729861fc4d8bfa607d0f5deb-sm.webp",
    940
  ],
  "/images/travel-destinations/beijing.webp": [
    "/images/travel-destinations/beijing-sm.webp",
    940
  ],
  "/images/travel-destinations/chengdu.webp": [
    "/images/travel-destinations/chengdu-sm.webp",
    940
  ],
  "/images/travel-destinations/chongqing.webp": [
    "/images/travel-destinations/chongqing-sm.webp",
    1200
  ],
  "/images/travel-destinations/inner-mongolia.webp": [
    "/images/travel-destinations/inner-mongolia-sm.webp",
    1050
  ],
  "/images/travel-destinations/shanghai.webp": [
    "/images/travel-destinations/shanghai-sm.webp",
    940
  ],
  "/images/travel-destinations/xian.jpg": [
    "/images/travel-destinations/xian-sm.webp",
    1050
  ],
  "/images/campuses/dalian.webp": [
    "/images/campuses/dalian-sm.webp",
    1010
  ],
  "/images/campuses/shenzhen.webp": [
    "/images/campuses/shenzhen-sm.webp",
    1020
  ],
  "/images/campuses/wuhan.webp": [
    "/images/campuses/wuhan-sm.webp",
    1030
  ]
}

export function srcSetFor(src: string): string | undefined {
  const entry = smallVersions[src]
  return entry ? `${entry[0]} ${entry[2] ?? 800}w, ${src} ${entry[1]}w` : undefined
}

