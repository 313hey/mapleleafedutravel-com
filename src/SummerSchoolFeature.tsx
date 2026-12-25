import './SummerSchoolFeature.css'

// Homepage band linking to the standalone MLGSA 2027 site in public/summer-school/.
const summerLinks = [
  { title: 'Shanghai', text: '1–3 weeks, 18 July – 9 August', href: '/summer-school/#shanghai' },
  { title: 'Dalian', text: '2 weeks, 18 July – 2 August', href: '/summer-school/#dalian' },
  { title: 'Family camp', text: '1 week in Shanghai with a parent', href: '/summer-school/#family' },
]

export default function SummerSchoolFeature() {
  return (
    <section className="summer-feature" aria-labelledby="summer-feature-title">
      <div className="summer-feature-card">
        <img src="/photos/7-small.webp" srcSet="/photos/7-mini.webp 560w, /photos/7-small.webp 1080w, /photos/7-large.webp 1920w" sizes="100vw" alt="Student group on the Bund in Shanghai" loading="lazy" decoding="async" />
        <div className="summer-feature-copy">
          <p className="summer-feature-kicker">Summer School 2027</p>
          <h2 id="summer-feature-title">Maple Leaf Global Summer Academy</h2>
          <p>Language in the morning, STEAM, AI and leadership in the afternoon, and the city at weekends. For ages 10–18, on Maple Leaf campuses in Shanghai and Dalian.</p>
          <a className="summer-feature-link" href="/summer-school/">Explore Summer School</a>
        </div>
      </div>
      <ul className="summer-feature-options">
        {summerLinks.map((item) => (
          <li key={item.title}>
            <a href={item.href}>
              <strong>{item.title}</strong>
              <span>{item.text}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
