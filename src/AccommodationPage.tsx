import CampusPhotoGallery from './CampusPhotoGallery'
import { accommodationCampuses } from './accommodationData'
import './AccommodationPage.css'
import { enquiryMailto } from './enquiry'

const careItems = [
  ['Separate Rooms for Boys and Girls', 'Boys and girls stay in separate rooms. The room plan is agreed with your school before arrival.'],
  ['Supervised Residences', 'Access to campus and accommodation areas is controlled. Residential supervision is arranged for each program and confirmed in your proposal.'],
  ['Evening Routine', 'Evenings follow a set routine of dinner, study or activities, and bedtime. Times are set to suit the age group.'],
  ['Medical Care', 'If a student feels unwell, our program team helps the group leader arrange medical care and follows our emergency response procedures.'],
  ['Insurance', 'We recommend that schools arrange travel medical insurance for all students and teachers before departure.'],
  ['Meals and Allergies', 'Daily meals are served in the school dining hall. Tell us about allergies and dietary needs, including halal meals, before arrival.'],
]

const enquiryHref = enquiryMailto('Enquiry: Student accommodation')

export default function AccommodationPage() {
  return (
    <div className="accommodation-page">
      <section className="immersion-hero accommodation-hero" aria-labelledby="accommodation-title">
        <picture>
          <source media="(max-width: 480px)" srcSet="/images/accommodation/shanghai-1-portrait.webp" />
          <img className="immersion-hero-image" src="/images/accommodation/shanghai-1.webp"
            alt="Gardens and school buildings at Maple Leaf Shanghai campus" fetchPriority="high" />
        </picture>
        <div className="immersion-hero-shade" />
        <div className="immersion-hero-copy">
          <div className="section-label"><span aria-hidden="true" /><p>Accommodation & Campus Facilities</p></div>
          <h1 id="accommodation-title">A Place to Settle In</h1>
          <p>Explore student accommodation, campus surroundings and everyday facilities at Maple Leaf schools in China.</p>
          <div className="hero-actions">
            <a className="button-primary" href="#accommodation-campuses">Explore Campuses</a>
            <a className="button-secondary" href={enquiryHref}>Plan Your Stay</a>
          </div>
        </div>
      </section>
      <div className="accommodation-intro" id="accommodation-campuses">
        <nav className="accommodation-jump" aria-label="Browse campus accommodation">
          {['Shanghai', 'Shenzhen', 'Hainan', 'Chongqing', 'Tianjin', 'Wuhan'].map((city) => (
            <a key={city} href={'#stay-' + (city === 'Tianjin' ? 'tianjin-teda' : city.toLowerCase())}>{city}</a>
          ))}
        </nav>
      </div>
      {accommodationCampuses.map((campus) => (
        <section className="accommodation-campus" id={'stay-' + campus.id} key={campus.id} aria-labelledby={'stay-title-' + campus.id}>
          <header>
            <div className="section-label"><span aria-hidden="true" /><p>Maple Leaf Schools</p></div>
            <h2 id={'stay-title-' + campus.id}>{campus.name}</h2>
            <p className="accommodation-campus-summary">{campus.photos.map((photo) => photo.caption).join(' · ')}</p>
          </header>
          <CampusPhotoGallery className="accommodation-gallery" dialogId={'stay-gallery-' + campus.id}
            label={campus.name + ' accommodation and facilities'} photos={campus.photos}
            sizes="(max-width: 820px) 46vw, (max-width: 1100px) 50vw, 640px" />
        </section>
      ))}
      <section className="accommodation-care" aria-labelledby="accommodation-care-title">
        <div className="section-label"><span aria-hidden="true" /><p>Safety & Care</p></div>
        <h2 id="accommodation-care-title">Safety and Care During Your Stay</h2>
        <div className="accommodation-care-grid">
          {careItems.map(([title, text]) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}
        </div>
      </section>
      <section className="accommodation-planning immersion-cta">
        <div className="section-label"><span aria-hidden="true" /><p>Plan Your Stay</p></div>
        <h2>Accommodation for Your Student Group</h2>
        <p>Campus boarding or selected hotel accommodation may be arranged according to your destination, group profile and travel dates. Room type, occupancy, bathroom arrangements, meals and supervision will be confirmed in your final proposal.</p>
        <p className="accommodation-note">Photographs show specific campus spaces. Room allocation and access to facilities depend on availability and the agreed program.</p>
        <a className="button-primary" href={enquiryHref}>Discuss Your Group’s Stay</a>
      </section>
    </div>
  )
}
