// Phone-sized copies (800px wide) of large images, made by resizing the
// originals. srcSetFor() lets the browser pick the small one on phones.
const smallVersions: Record<string, readonly [string, number]> = {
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
  return entry ? `${entry[0]} 800w, ${src} ${entry[1]}w` : undefined
}
