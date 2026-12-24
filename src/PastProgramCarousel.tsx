import { useEffect, useRef, useState } from 'react'
import CampusPhotoGallery from './CampusPhotoGallery'
import { photos } from './pastProgramPhotos'
import './PastProgramsPage.css'

const highlights = photos.filter(p => p.highlight).sort((a, b) => a.highlight! - b.highlight!)

export default function PastProgramCarousel() {
  const frame = useRef<HTMLDivElement>(null)
  const drag = useRef<{ start: number; left: number } | null>(null)
  const moved = useRef(false)
  const [edge, setEdge] = useState('start')
  const [inView, setInView] = useState(false)
  useEffect(() => {
    if (!frame.current) return
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting))
    observer.observe(frame.current)
    return () => observer.disconnect()
  }, [])

  if (!highlights.length) return null

  function step(direction: number) {
    const track = frame.current!.firstElementChild!
    const [first, second] = track.children
    if (second) track.scrollBy({ left: direction * (second.getBoundingClientRect().left - first.getBoundingClientRect().left) })
  }

  return (
    <section className="past-block highlights" aria-label="Past Program Highlights" aria-roledescription="carousel">
      <div className="highlight-heading">
        <div>
          <h2>Past Program Highlights</h2>
          <p>Real students. Real experiences. Unforgettable journeys across China.</p>
        </div>
        <div className="highlight-controls">
          <button disabled={edge === 'start'} aria-label="Previous highlights" onClick={() => step(-1)}>←</button>
          <button disabled={edge === 'end'} aria-label="Next highlights" onClick={() => step(1)}>→</button>
        </div>
      </div>
      <div ref={frame} data-viewing-highlights={inView}
        onScrollCapture={e => {
          const track = e.target as HTMLElement
          setEdge(track.scrollLeft < 1 ? 'start' : track.scrollWidth - track.clientWidth - track.scrollLeft < 2 ? 'end' : '')
        }}
        onPointerDown={e => {
          moved.current = false
          if (e.pointerType === 'mouse' && !e.button)
            drag.current = { start: e.clientX, left: e.currentTarget.firstElementChild!.scrollLeft }
        }}
        onPointerMove={e => {
          if (!drag.current || !e.buttons) return
          const delta = e.clientX - drag.current.start
          if (Math.abs(delta) < 5 && !moved.current) return
          moved.current = true
          e.currentTarget.setPointerCapture(e.pointerId)
          const track = e.currentTarget.firstElementChild!
          track.classList.add('dragging')
          track.scrollLeft = drag.current.left - delta
        }}
        onPointerUp={() => { drag.current = null }}
        onLostPointerCapture={e => {
          drag.current = null
          e.currentTarget.firstElementChild!.classList.remove('dragging')
        }}
        onClickCapture={e => { if (moved.current && e.detail) e.stopPropagation() }}>
        <CampusPhotoGallery className="highlight-track" photos={highlights} sizes="(max-width: 640px) 82vw, (max-width: 1024px) 48vw, 420px"
          dialogId="highlights-dialog" label="Past program highlights" />
      </div>
      <a className="button-primary" href="/past-programs/">View All Past Programs</a>
    </section>
  )
}
