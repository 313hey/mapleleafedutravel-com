const fs = require('node:fs')
const path = require('node:path')

const dist = path.resolve(__dirname, '..', 'dist')
if (!fs.existsSync(dist)) throw new Error('Run npm run build before checking bundle budgets.')

function filesIn(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = path.join(directory, entry.name)
    return entry.isDirectory() ? filesIn(fullPath) : [fullPath]
  })
}

const files = filesIn(dist)
const js = files.filter((file) => file.endsWith('.js')).map((file) => ({ file, bytes: fs.statSync(file).size }))
const css = files.filter((file) => file.endsWith('.css')).map((file) => ({ file, bytes: fs.statSync(file).size }))
const video = files
  .filter((file) => /programs-in-action-web\.mp4$/i.test(file))
  .map((file) => ({ file, bytes: fs.statSync(file).size }))
const total = (entries) => entries.reduce((sum, entry) => sum + entry.bytes, 0)
const mib = (bytes) => `${(bytes / 1024 / 1024).toFixed(2)} MiB`

console.log(`JavaScript: ${mib(total(js))} across ${js.length} files (budget 0.35 MiB)`)
console.log(`CSS: ${mib(total(css))} across ${css.length} files (budget 0.10 MiB)`)
console.log(`Program video: ${video.length ? mib(total(video)) : 'not found'} (budget 35 MiB)`)

const violations = []
if (total(js) > 350 * 1024) violations.push('Total JavaScript exceeds 350 KiB.')
if (js.some((file) => file.bytes > 250 * 1024)) violations.push('A JavaScript chunk exceeds 250 KiB.')
if (total(css) > 100 * 1024) violations.push('Total CSS exceeds 100 KiB.')
if (video.length !== 1 || total(video) > 35 * 1024 * 1024) {
  violations.push('The H.264 program video is missing or exceeds 35 MiB.')
}
if (!files.some((file) => file.endsWith(path.join('travel-to-china', 'BJ2A0683.webp')))) {
  violations.push('The optimized Travel to China hero image is missing.')
}

if (violations.length) {
  for (const violation of violations) console.error(`BUDGET ERROR: ${violation}`)
  process.exitCode = 1
}
