import './PlanTripGuidePage.css'
import { enquiryMailto } from './enquiry'

const enquiryHref = enquiryMailto('Enquiry: China school trip quotation', 'Travel to China Program')

const costFactors = [
  ['Number of students', 'Shared costs such as coaches, guides and workshops are spread across the group. Our travel groups are usually 20 to 50 students.'],
  ['Number of days', 'Every extra day adds a night’s stay, meals and activities. Our trips usually run 5 to 10 days.'],
  ['Cities on the route', 'Staying in one city costs less than linking several, because each move adds trains or flights.'],
  ['Where students sleep', 'Choose twin rooms in hotels or four-bed rooms on a Maple Leaf campus, where available.'],
  ['Travel dates', 'Hotels, trains and attractions are busiest around Chinese public holidays, so prices and places are harder to get.'],
  ['Activities', 'Entrance tickets, workshops and theme parks vary widely. Tell us your must-haves and we will plan around them.'],
]

const included = ['Program and activities', 'Accommodation', 'Daily meals', 'Local transport within China', 'Entrance tickets', 'Guides and Maple Leaf staff']
const notIncluded = ['International flights', 'Visas, if needed', 'Travel medical insurance', 'Personal spending']

const steps = [
  ['At least 3 months before', 'Plan and quote', 'Send us your dates, group size, ages and learning goals. We suggest a route and prepare a quotation.'],
  ['Once you agree the plan', 'Reserve and recruit', 'We reserve campus places and local services while your school signs up students.'],
  ['When numbers are final', 'Confirm and sign', 'We finalize the itinerary and sign the agreement. Your school books international flights and insurance.'],
  ['Before departure', 'Prepare students', 'Share passport details, allergies, dietary needs and emergency contacts. Brief students and parents.'],
]

const checklist = [
  ['For your school', ['Trip approval and budget', 'Lead teacher and accompanying staff', 'Risk assessment, following your school’s own policy', 'Travel medical insurance for students and teachers']],
  ['For parents', ['Signed consent form', 'Passport valid for the whole trip', 'Allergies, medication and dietary needs', 'Emergency contact details']],
  ['To ask your trip provider', ['Who supervises students, day and night?', 'How are rooms arranged for boys and girls?', 'What happens if a student is unwell?', 'What does the quotation leave out?']],
] as const

const faqs = [
  ['How much does a school trip to China cost for 30 students?', 'There is no fixed price, because the cost depends on the number of days, the cities, the type of accommodation, the travel dates and the activities. We quote per student. A group of 30 students would normally include three free teacher places. Send us your dates and preferred cities for a quotation.'],
  ['What is the minimum group size?', 'Our travel and school immersion groups usually start from 20 students. If your group is smaller, contact us and we will tell you what is possible.'],
  ['When is the best time to visit?', 'For school immersion, choose a time when classes are running: September to mid-January, or late February to June. For any trip, avoid the main Chinese public holidays: National Day in late September to early October, Spring Festival between late January and late February, and the May Day break in early May.'],
  ['Do students need a visa for China?', 'It depends on each student’s passport and the purpose of the visit. Many nationalities can currently enter China without a visa for short visits, but the rules change and some arrangements do not cover study. Check with the Chinese embassy or visa center in your country before booking flights. Where a visa is needed, we can provide supporting documents.'],
  ['Can you arrange halal or vegetarian meals?', 'Tell us before you confirm the trip. Halal options are available on request, and we will check what each campus, hotel and restaurant can offer for your group, including vegetarian meals and allergies.'],
  ['How many staff travel with the group?', 'Our travel programs have a staff-to-student ratio of 1:8 to 1:10. Your own teachers are welcome to join as well.'],
]

function Label({ children }: { children: string }) {
  return <div className="section-label"><span aria-hidden="true" /><p>{children}</p></div>
}

export default function PlanTripGuidePage() {
  return (
    <div className="guide-page">
      <section className="guide-hero" aria-labelledby="guide-title">
        <Label>Guide for Schools</Label>
        <h1 id="guide-title">How to Plan a School Trip to China</h1>
        <p>What affects the cost, when to start, and what to prepare. Written for teachers and trip organizers.</p>
        <nav className="guide-jump" aria-label="On this page">
          <a href="#cost">Costs</a>
          <a href="#timeline">Timeline</a>
          <a href="#checklist">Checklist</a>
          <a href="#guide-faq">Questions</a>
        </nav>
      </section>

      <section className="guide-section" id="cost" aria-labelledby="guide-cost-title">
        <Label>Costs</Label>
        <h2 id="guide-cost-title">What Affects the Price</h2>
        <p className="guide-lede">Quotations are per student. These six things make the biggest difference.</p>
        <div className="guide-grid">
          {costFactors.map(([title, text]) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}
        </div>
        <div className="guide-includes">
          <div>
            <h3>Usually in our quotation</h3>
            <ul>{included.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
          <div className="is-extra">
            <h3>Budget for separately</h3>
            <ul>{notIncluded.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
        </div>
        <p className="guide-note">We usually include one free teacher place for every 10 students. Teachers’ international flights, visas and travel insurance are not included. Your quotation confirms the final number of places and everything that is covered.</p>
      </section>

      <section className="guide-section guide-section-tint" id="timeline" aria-labelledby="guide-timeline-title">
        <Label>Timeline</Label>
        <h2 id="guide-timeline-title">When to Do What</h2>
        <ol className="guide-steps">
          {steps.map(([when, title, text]) => <li key={title}><span>{when}</span><h3>{title}</h3><p>{text}</p></li>)}
        </ol>
      </section>

      <section className="guide-section" id="checklist" aria-labelledby="guide-checklist-title">
        <Label>Checklist</Label>
        <h2 id="guide-checklist-title">What to Prepare</h2>
        <div className="guide-grid">
          {checklist.map(([title, items]) => (
            <article key={title}><h3>{title}</h3><ul>{items.map((item) => <li key={item}>{item}</li>)}</ul></article>
          ))}
        </div>
        <p className="guide-note">See how rooms, supervision and medical care work on our <a href="/services/accommodation/">accommodation page</a>.</p>
      </section>

      <section className="immersion-faq" id="guide-faq">
        <div className="immersion-section-heading"><Label>FAQ</Label><h2>Questions Schools Ask</h2></div>
        <div className="immersion-faq-list">
          {faqs.map(([question, answer]) => (
            <details key={question}>
              <summary><span>{question}</span><span className="immersion-faq-indicator" aria-hidden="true" /></summary>
              <div className="immersion-faq-answer"><p>{answer}</p></div>
            </details>
          ))}
        </div>
      </section>

      <section className="immersion-cta">
        <Label>Next Step</Label>
        <h2>Get a Quotation for Your Group</h2>
        <p>Tell us your dates, group size, student ages and preferred cities.</p>
        <div className="guide-cta-actions">
          <a className="button-primary" href={enquiryHref}>Request a Quotation</a>
          <a className="guide-cta-link" href="/programs/travel-to-china/">See the Travel to China Program</a>
        </div>
      </section>
    </div>
  )
}
