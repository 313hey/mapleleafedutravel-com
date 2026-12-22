import './SummerSchoolFeature.css'

// Homepage band linking to the standalone MLGSA 2027 site in public/summer-school/.
export default function SummerSchoolFeature() {
  return (
    <section className="summer-feature" aria-labelledby="summer-feature-title">
      <a className="summer-feature-card" href="/summer-school/">
        <img src="/photos/7-large.webp" alt="" loading="lazy" />
        <div className="summer-feature-copy">
          <p className="summer-feature-kicker">New for 2027 · Shanghai</p>
          <h2 id="summer-feature-title">Maple Leaf Global Summer Academy</h2>
          <p>A 1–3 week international summer school. Language in the morning, STEAM, AI and leadership in the afternoon, Shanghai at the weekend.</p>
          <p className="summer-feature-meta">18 Jul – 9 Aug 2027 · Ages 10–18</p>
          <span className="summer-feature-link">Explore Summer Academy</span>
        </div>
      </a>
    </section>
  )
}
