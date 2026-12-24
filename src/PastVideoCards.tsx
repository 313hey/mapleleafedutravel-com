import { videos } from './pastProgramVideos'

const byId = new Map(videos.map((video) => [video.youtubeId, video]))

type Props = {
  ids: readonly string[]
  onPlay: (id: string, title: string) => void
}

// Video cards for the program pages. Posters are served from this site
// (YouTube's image host is slow or blocked in some regions) and each card
// says what the video is.
export default function PastVideoCards({ ids, onPlay }: Props) {
  return (
    <>
      <div className="immersion-video-grid">
        {ids.map((id) => {
          const video = byId.get(id)
          const title = video?.title ?? 'Past program video'
          return (
            <button className="immersion-video-item" key={id} type="button" aria-label={`Play ${title}`} onClick={() => onPlay(id, title)}>
              <span className="immersion-video-frame">
                <img
                  src={video?.poster ?? `https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
                  alt=""
                  loading="lazy"
                  decoding="async"
                />
                <span className="immersion-video-play" aria-hidden="true" />
                {video?.duration && <span className="immersion-video-duration">{video.duration}</span>}
              </span>
              {video && (
                <span className="immersion-video-caption">
                  <span className="immersion-video-location">{video.location}</span>
                  <strong>{video.title}</strong>
                </span>
              )}
            </button>
          )
        })}
      </div>
      <a className="immersion-video-more" href="/past-programs/">
        See all videos and photos <span aria-hidden="true">→</span>
      </a>
    </>
  )
}
