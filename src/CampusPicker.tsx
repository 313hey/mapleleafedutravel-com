import { featuredCampuses } from './campusNetworkData'
import { officialSchoolDirectory } from './campusOfficialSources'
import { srcSetFor } from './responsiveImages'
import './CampusPicker.css'

// School immersion campuses as one set of compact cards. On phones the cards
// sit in a swipeable row so the section stays short.
export default function CampusPicker() {
  return (
    <section className="campus-picker" id="campus-network" aria-labelledby="campus-picker-title">
      <header className="campus-picker-heading">
        <div>
          <div className="section-label"><span aria-hidden="true" /><p>Our Campus Network</p></div>
          <h2 id="campus-picker-title">Choose Your Campus</h2>
        </div>
        <div className="campus-picker-intro">
          <p>Six Maple Leaf campuses welcome school immersion groups, each with a different side of China to explore.</p>
          <a className="campus-picker-network" href={officialSchoolDirectory} target="_blank" rel="noopener noreferrer">
            See all Maple Leaf schools <span aria-hidden="true">↗</span>
          </a>
        </div>
      </header>

      <ul className="campus-picker-list" aria-label="School immersion campuses">
        {featuredCampuses.map(({ id, location, profile, officialWebsite }) => (
          <li key={id} className="campus-picker-card">
            <img src={profile.image} srcSet={srcSetFor(profile.image)} sizes="(max-width: 480px) 85vw, 50vw" alt={`Maple Leaf campus in ${profile.name}`} loading="lazy" decoding="async" />
            <div className="campus-picker-body">
              <p className="campus-picker-focus">{profile.focus}</p>
              <h3>{profile.name}</h3>
              <p className="campus-picker-location">{location.replace(', China', '')}</p>
              <p className="campus-picker-description">{profile.description}</p>
              <p className="campus-picker-levels">{profile.levels}</p>
              {officialWebsite && (
                <a href={officialWebsite} target="_blank" rel="noopener noreferrer" aria-label={`School website for ${profile.name}`}>
                  School website <span aria-hidden="true">↗</span>
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>
      <p className="campus-picker-swipe" aria-hidden="true">Swipe to see all six campuses</p>
      <p className="campus-picker-note">Availability, age groups and activities depend on each school’s calendar.</p>
    </section>
  )
}
