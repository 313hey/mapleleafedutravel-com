/* Decorative, purely visual components. All are aria-hidden. */
import type { CSSProperties } from 'react'

const leafPath =
  'M50 2 L58 22 L70 16 L66 40 L82 30 L86 40 L98 38 L90 54 L96 58 L74 74 L78 84 L54 80 L52 98 L48 98 L46 80 L22 84 L26 74 L4 58 L10 54 L2 38 L14 40 L18 30 L34 40 L30 16 L42 22 Z'

const leafColors = ['#c8102e', '#e0453f', '#a3171f', '#f07a3a', '#d93a2b']

export function MapleLeaves({ count = 18 }: { count?: number }) {
  return (
    <div className="fx-leaves" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => {
        const seed = (i * 37) % 100
        const style = {
          '--leaf-x': `${(i * 71) % 100}%`,
          '--leaf-size': `${18 + ((i * 13) % 26)}px`,
          '--leaf-duration': `${11 + ((i * 7) % 9)}s`,
          '--leaf-delay': `${-((i * 2.3) % 16).toFixed(1)}s`,
          '--leaf-sway': `${30 + (seed % 60)}px`,
          '--leaf-spin': `${seed % 2 ? 1 : -1}`,
          '--leaf-opacity': `${0.45 + ((i * 11) % 40) / 100}`,
        } as CSSProperties
        return (
          <span className="fx-leaf" style={style} key={i}>
            <svg viewBox="0 0 100 100"><path d={leafPath} fill={leafColors[i % leafColors.length]} /></svg>
          </span>
        )
      })}
    </div>
  )
}

const marqueeCities = ['Beijing', 'Shanghai', 'Xi’an', 'Shenzhen', 'Chengdu', 'Chongqing', 'Guangzhou', 'Hainan', 'Wuhan', 'Dalian', 'Inner Mongolia', 'Tianjin']

function MarqueeRow({ items, reverse }: { items: string[]; reverse?: boolean }) {
  const run = (key: string) => (
    <div className="fx-marquee-run" key={key}>
      {items.map((city) => (
        <span className="fx-marquee-item" key={city}>
          {city}
          <svg viewBox="0 0 100 100" className="fx-marquee-leaf"><path d={leafPath} /></svg>
        </span>
      ))}
    </div>
  )
  return (
    <div className={reverse ? 'fx-marquee-row is-reverse' : 'fx-marquee-row'}>
      <div className="fx-marquee-track">{run('a')}{run('b')}</div>
    </div>
  )
}

export function CityMarquee() {
  return (
    <section className="fx-marquee" aria-hidden="true">
      <MarqueeRow items={marqueeCities} />
      <MarqueeRow items={[...marqueeCities].reverse()} reverse />
    </section>
  )
}
