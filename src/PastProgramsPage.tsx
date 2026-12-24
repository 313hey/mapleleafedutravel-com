import { useEffect, useRef, useState, type ReactNode } from 'react'
import CampusPhotoGallery from './CampusPhotoGallery'
import { categories, photos } from './pastProgramPhotos'
import { videos, type ProgramVideo } from './pastProgramVideos'
import { stories } from './pastProgramStories'
import './PastProgramsPage.css'
import { enquiryMailto } from './enquiry'

const enquiryHref = enquiryMailto('Enquiry: planning a program for our school')

const videoBatch = 6

function FeaturedVideos() {
  const [limit, setLimit] = useState(videoBatch)
  const [active, setActive] = useState<ProgramVideo | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  if (!videos.length) return null
  return (
    <section className="past-block films" id="videos">
      <h2>Featured Program Videos</h2>
      <div className="film-grid">
        {/* All videos are in the page, so search engines can read every title */}
        {videos.map((video, index) => (
          <button key={video.youtubeId} hidden={index >= limit} aria-label={'Play ' + video.title} onClick={() => {
            if (window.location.protocol === 'file:') {
              window.open('https://www.youtube.com/watch?v=' + video.youtubeId, '_blank', 'noopener,noreferrer')
              return
            }
            setActive(video)
            dialog.current?.showModal()
          }}>
            <span className="immersion-video-frame">
              <img src={video.poster ?? 'https://i.ytimg.com/vi/' + video.youtubeId + '/hqdefault.jpg'}
                alt="" loading="lazy" decoding="async" onError={event => {
                  const img = event.currentTarget
                  if (video.poster && img.getAttribute('src') === video.poster) {
                    img.src = 'https://i.ytimg.com/vi/' + video.youtubeId + '/hqdefault.jpg'
                  } else {
                    img.style.display = 'none'
                  }
                }} />
              {video.duration && <span className="film-duration">{video.duration}</span>}
              <span className="immersion-video-play" aria-hidden="true" />
            </span>
            <span className="past-label">{[video.group, video.location].filter(Boolean).join(' · ')}</span>
            <strong>{video.title}</strong>
            <span>{video.description}</span>
          </button>
        ))}
      </div>
      {videos.length > videoBatch && (
        <div className="film-more">
          <p role="status">{Math.min(limit, videos.length)} of {videos.length} videos</p>
          {limit < videos.length && <button className="button-primary"
            onClick={() => setLimit(n => n + videoBatch)}>Load More Videos</button>}
        </div>
      )}
      <dialog ref={dialog} className="past-player" aria-label={active?.title} onClose={() => setActive(null)}>
        <button aria-label="Close video" onClick={() => { dialog.current?.close(); setActive(null) }}>×</button>
        {active && <iframe title={active.title} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen
          src={'https://www.youtube-nocookie.com/embed/' + active.youtubeId + '?autoplay=1&playsinline=1&rel=0'} />}
        {active && <a href={'https://www.youtube.com/watch?v=' + active.youtubeId}
          target="_blank" rel="noreferrer">Watch on YouTube ↗</a>}
      </dialog>
    </section>
  )
}

const batch = 18
function Moments() {
  const [filter, setFilter] = useState('All Photos')
  const [limit, setLimit] = useState(batch)
  const visible = photos.filter(p => filter === 'All Photos' || p.category === filter)
  const gallery = useRef<HTMLDivElement>(null)

  // Measure the reserved image boxes so adding photos leaves earlier rows in place.
  useEffect(() => {
    const observer = new ResizeObserver(entries => {
      for (const entry of entries) {
        const figure = entry.target.closest('figure')
        if (figure) figure.style.gridRowEnd = 'span ' + Math.ceil((entry.contentRect.height + 12) / 2)
      }
    })
    gallery.current?.querySelectorAll('.campus-photo-button').forEach(button => observer.observe(button))
    return () => observer.disconnect()
  }, [filter, limit])

  if (!photos.length) return null
  return (
    <section className="past-block moments">
      <h2>Moments from Our Programs</h2>
      <div className="past-filters" role="group" aria-label="Filter photos">
        {['All Photos', ...categories.filter(c => photos.some(p => p.category === c))].map(c =>
          <button key={c} aria-pressed={filter === c} onClick={() => { setFilter(c); setLimit(batch) }}>{c}</button>)}
      </div>
      <div ref={gallery}>
        <CampusPhotoGallery className="past-grid" dialogId="moments-dialog" label={filter}
          photos={visible} limit={limit} sizes="(max-width: 640px) 46vw, (max-width: 1024px) 31vw, 320px" />
      </div>
      <p role="status">{Math.min(limit, visible.length)} of {visible.length} photos</p>
      {limit < visible.length && <button className="button-primary" onClick={() => setLimit(limit + batch)}>Load More Photos</button>}
    </section>
  )
}

function PastProgramStories() {
  if (!stories.length) return null
  return <section className="past-block past-stories" aria-labelledby="past-stories-title">
    <h2 id="past-stories-title">{stories.length === 1 ? 'Program Story' : 'Program Stories'}</h2>
    <p>{stories.length === 1 ? 'A recent group: where they went and what they did.' : 'Recent groups: where they went and what they did.'}</p>
    <div className={'past-story-grid' + (stories.length === 1 ? ' single' : '')}>
      {stories.map(s => <article key={s.name}>
        <p className="past-story-meta">{[s.region, s.date, s.destination, s.days && s.days + ' days', s.students && s.students + ' students'].filter(Boolean).join(' · ')}</p>
        <h3>{s.name}</h3>
        <ul>{s.highlights.map(text => <li key={text}>{text}</li>)}</ul>
        {s.feedback && <blockquote>{s.feedback}</blockquote>}
        {s.video && <a href={s.video} target="_blank" rel="noreferrer">Watch the video</a>}
      </article>)}
    </div>
  </section>
}

type PageProps = { facts?: ReactNode; programs?: ReactNode }

export default function PastProgramsPage({ facts, programs }: PageProps) {
  const hero = photos.find(p => p.hero)
  useEffect(() => { document.title = 'Past Student Trips to China: Videos and Photos | Maple Leaf Edu-Travel' }, [])
  return (
    <>
      <section className="past-hero">
        <div>
          <span className="past-label">Past Programs</span>
          <h1>Learning Beyond Borders</h1>
          <p>Videos and photos from real student trips to China: school immersion, cultural travel and Chinese language programs.</p>
          <div className="hero-actions">
            <a className="button-primary" href="#videos">Watch the Videos</a>
            <a className="button-secondary" href={enquiryHref}>Plan Your Program</a>
          </div>
        </div>
        {hero && <img src={hero.src} alt={hero.alt} width={hero.width} height={hero.height} fetchPriority="high"
          srcSet={hero.thumbnailSet && hero.thumbnailSet + ', ' + hero.src + ' 1920w'} sizes="(max-width: 820px) 100vw, 56vw" />}
      </section>
      {facts}
      <FeaturedVideos />
      <PastProgramStories />
      <Moments />
      {programs}
      <section className="past-block past-cta">
        <h2>Your Journey Could Be Next.</h2>
        <p>Bring your students to China and create their own unforgettable learning experiences.</p>
        <a className="button-primary" href={enquiryHref}>Plan Your Program</a>
      </section>
    </>
  )
}
