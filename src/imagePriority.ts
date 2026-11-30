import type { ImgHTMLAttributes } from 'react'

// React 18 emits the browser's standard lower-case attribute without warning.
export const highImagePriority = {
  fetchpriority: 'high',
} as unknown as ImgHTMLAttributes<HTMLImageElement>
