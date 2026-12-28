import PastProgramsPage from './PastProgramsPage'
import PastProgramCarousel from './PastProgramCarousel'
import AccommodationPage from './AccommodationPage'
import PlanTripGuidePage from './PlanTripGuidePage'
import { useEffect, useRef, useState } from 'react'
import './App.css'
import './SchoolImmersionPage.css'
import CampusPicker from './CampusPicker'
import CampusLifeGallery from './CampusLifeGallery'
import StudentSupportSection from './StudentSupportSection'
import MotionSystem from './MotionSystem'
import { MapleLeaves } from './Flourish'
import GlobeIntro from './GlobeIntro'
import FaqSchema from './FaqSchema'
import PastVideoCards from './PastVideoCards'
import { enquiryMailto } from './enquiry'
import { srcSetFor } from './responsiveImages'
import NotFoundPage from './NotFoundPage'
import SummerSchoolFeature from './SummerSchoolFeature'
import './theme.css'
import './effects.css'
import './programPages.css'
import './compactMobile.css'

const asset = (name: string) => `/figma-assets/${name}`

type Program = {
  duration: string
  grades: string
  title: string
  description: string
  image: string
  imageAlt: string
  href?: string
  overlay?: 'light' | 'medium'
}

type CityDestination = {
  name: string
  description: string
  programs: string
  image: string
}

const programs: Program[] = [
  {
    duration: '1–2 Weeks',
    grades: 'Grades 3–12',
    title: 'School Immersion Programs',
    description:
      'Experience authentic school life in China through classes, campus activities, and connections with local students.',
    image: 'program-school-exact.webp',
    imageAlt: 'International and Chinese students sitting together at a Maple Leaf school in China',
    href: '/programs/school-immersion/',
    overlay: 'light',
  },
  {
    duration: '5–10 Days',
    grades: 'Grades 3–12',
    title: 'Travel to China Program',
    description:
      'Discover China through history, heritage, food, arts, traditions, and hands-on cultural experiences.',
    image: '/images/travel-to-china/BJ2A0683-card.webp',
    imageAlt: 'Student wearing a traditional Miao silver headdress on a cultural trip to China',
    href: '/programs/travel-to-china/',
    overlay: 'medium',
  },
  {
    duration: '1–4 Weeks',
    grades: 'Grades 3–12',
    title: 'Chinese Language Programs',
    description:
      'Learn Chinese in China with our professional teaching team through structured lessons and real-life cultural immersion.',
    image: 'program-language-exact.webp',
    imageAlt: 'Students in a Chinese language class at a Maple Leaf campus',
    href: '/programs/chinese-language/',
    overlay: 'light',
  },
]

const trustItems = [
  {
    icon: 'book-open-exact.svg',
    title: 'Curriculum-Aligned',
    text: 'Each trip is built around clear learning goals and can be aligned with your school’s curriculum.',
  },
  {
    icon: 'users-exact.svg',
    title: 'Experienced Local Guides',
    text: 'Bilingual program leaders and local guides support your group throughout the program.',
  },
  {
    icon: 'shield-exact.svg',
    title: 'Safety First',
    text: 'Structured safety and risk management procedures, with 24-hour support where applicable.',
  },
  {
    icon: 'globe-exact.svg',
    title: 'Cultural Depth',
    text: 'Meaningful engagement beyond sightseeing, with real opportunities for cross-cultural friendship.',
  },
]

const testimonials = [
  {
    quote:
      'People here are really kind and happy. I quickly got along well with others. I was worried that I wouldn’t be able to adapt, but when I arrived, I found everyone here so kind. I felt relieved.',
    avatar: 'avatar-merin-morajon.webp',
    name: 'Merin Morajon',
    meta: 'Student, Grade 10',
    program: 'School Immersion Program',
  },
  {
    quote:
      'The teachers here are really kind and supportive. They’re very understanding of students, and they encourage us to follow our dreams.',
    avatar: 'avatar-sasiya-aeksari.webp',
    name: 'Sasiya Aeksari',
    meta: 'Student, Grade 7',
    program: 'School Immersion Program',
  },
  {
    quote:
      'The study tour is a really good way for kids to understand Chinese culture, and it’s also very interesting for us.',
    avatar: 'avatar-nikita-bilenko.webp',
    name: 'Nikita Bilenko',
    meta: 'Student, Grade 7',
    program: 'School Immersion Program',
  },
]

const pastProgramCountries: Record<string, string> = {
  us: 'UNITED STATES',
  ca: 'CANADA',
  se: 'SWEDEN',
  gb: 'UNITED KINGDOM',
  ch: 'SWITZERLAND',
  fi: 'FINLAND',
  my: 'MALAYSIA',
  sg: 'SINGAPORE',
  au: 'AUSTRALIA',
  nz: 'NEW ZEALAND',
  cn: 'CHINA',
  tw: 'CHINA',
}

const navItems = [
  {
    label: 'Home',
    href: '/',
  },
  {
    label: 'Locations',
    items: ['Shenzhen', 'Shanghai', 'Hainan', 'Fujian', 'Wuhan', 'Chongqing', 'Dalian', 'Inner Mongolia', 'Beijing', 'Xi’an', 'Guangzhou'],
  },
  {
    label: 'Chinese Courses',
    items: ['Intensive Chinese Course', 'HSK Preparation', 'Customized Chinese Course', 'Corporate Chinese Training'],
  },
  {
    label: 'Programs',
    items: [
      'School Immersion Program',
      'Travel to China Program',
      'Chinese Language Programs',
      'Global Education Trips',
      'Summer School 2027',
    ],
  },
  { label: 'Past Programs', href: '/past-programs/' },
  {
    label: 'Services',
    items: ['Accommodation', 'Meals', 'Safety & Student Support', 'Teaching Team', 'Course Materials'],
  },
  {
    label: 'About',
    items: ['Maple Leaf Educational Systems', 'Maple Leaf Edu-Travel', 'Maple Leaf K–12 Chinese', 'FAQs'],
  },
]

const collagePhotos = [
  {
    src: 'collage-school-immersion-opt.webp',
    alt: 'Students taking part in a hands-on Chinese cultural activity',
  },
  {
    src: 'collage-language-learning-opt.jpg',
    alt: 'Student receiving guided instruction during an interactive activity',
  },
  {
    src: 'collage-cultural-discovery-opt.webp',
    alt: 'International and local students learning together in a classroom',
  },
  {
    src: 'collage-educational-travel-opt.webp',
    alt: 'Students participating in an educational journey in China',
  },
]

const cityDestinations: CityDestination[] = [
  {
    name: 'Shenzhen',
    description:
      'Study Chinese and join local school life in Shenzhen, one of China’s leading cities for technology, innovation, and international education.',
    programs: 'School Immersion · Chinese Language',
    image: 'city-shenzhen.webp',
  },
  {
    name: 'Haikou · Hainan',
    description:
      'Study Chinese and experience school life in Haikou, a tropical coastal city known for its warm climate, island culture, and relaxed learning environment.',
    programs: 'School Immersion · Chinese Language',
    image: 'city-hainan.webp',
  },
  {
    name: 'Wuhan',
    description:
      'Study Chinese and join local school life in Wuhan, one of central China’s major centers for education, universities, and student life.',
    programs: 'School Immersion · Chinese Language',
    image: 'city-wuhan.webp',
  },
  {
    name: 'Hohhot · Inner Mongolia',
    description:
      'Study Chinese and experience school life in Hohhot, with opportunities to discover Inner Mongolia’s grasslands, local communities, and distinctive traditions.',
    programs: 'School Immersion · Chinese Language',
    image: 'city-inner-mongolia.webp',
  },
  {
    name: 'Shanghai',
    description:
      'Join local school life in Shanghai, China’s leading international metropolis and a major center for business, culture, and education.',
    programs: 'School Immersion',
    image: 'city-shanghai.webp',
  },
  {
    name: 'Chongqing',
    description:
      'Join local school life in Chongqing, one of China’s largest cities, known for its dramatic mountain landscape, distinctive urban character, and local culture.',
    programs: 'School Immersion',
    image: 'city-chongqing.webp',
  },
  {
    name: 'Beijing',
    description:
      'Discover Beijing, China’s capital and cultural heart, home to the Forbidden City, hutongs, the Great Wall, and centuries of imperial history.',
    programs: 'Travel to China Program',
    image: 'city-beijing.webp',
  },
  {
    name: 'Xi’an',
    description:
      'Discover Xi’an, one of China’s great ancient capitals and home to the Terracotta Warriors, ancient city walls, and Silk Road heritage.',
    programs: 'Travel to China Program',
    image: 'city-xian.webp',
  },
  {
    name: 'Fujian',
    description:
      'Discover Fujian, a coastal region known for traditional villages, distinctive architecture, local heritage, tea culture, and southern Chinese traditions.',
    programs: 'Travel to China Program',
    image: 'city-fujian.webp',
  },
]

const languageLocations = [
  { name: 'Shenzhen', image: 'language-location-shenzhen.webp' },
  { name: 'Haikou · Hainan', image: 'language-location-hainan.webp' },
  { name: 'Wuhan', image: 'language-location-wuhan.webp' },
  { name: 'Dalian', image: 'language-location-dalian.webp' },
  { name: 'Hohhot · Inner Mongolia', image: 'language-location-hohhot.webp' },
]

const languageFacilities = [
  { image: 'language-facility-restrooms.webp', alt: 'Shared washroom in a student residence', label: 'Shared Washrooms' },
  { image: 'language-facility-dorm-room.webp', alt: 'Dormitory room with bunk beds', label: 'Bunk-Bed Dormitory' },
  { image: 'language-facility-dining-hall.webp', alt: 'Campus dining hall', label: 'Dining Hall' },
  { image: 'language-facility-bathroom.webp', alt: 'Shower room with toilet in a student residence', label: 'Shower Room' },
  { image: 'language-facility-classroom.webp', alt: 'Maple Leaf classroom', label: 'Classroom' },
  { image: 'language-facility-student-room.webp', alt: 'Dormitory room with loft bed, desk and wardrobe', label: 'Loft-Bed Study Room' },
]

const languageHighlights = [
  {
    title: 'Small Classes',
  },
  {
    title: '20 Hours of Mandarin per Week',
    support: 'with Maple Leaf Chinese',
  },
  {
    title: 'Safe, Supervised On-Campus Accommodation',
  },
  {
    title: 'Selected Maple Leaf School Classes',
    support: 'including AI, Cultural Workshops, and Sports',
  },
  {
    title: 'Supervised Cultural Activities and Excursions',
  },
]

const languageIncludedItems = [
  'Chinese language classes',
  'Learning materials',
  'Cultural activities',
  'School or campus experiences where applicable',
  'Accommodation',
  'Meals',
  'Local transportation',
  'Student support',
  'Safety coordination',
]

const sampleLanguageFlow = [
  {
    time: 'Morning',
    activity: 'Chinese Language Classes',
    detail: 'Small-group Mandarin lessons with Maple Leaf Chinese teachers, set at each student’s level.',
  },
  {
    time: 'Lunch',
    activity: 'School Canteen',
    detail: 'Lunch with Maple Leaf students, and a first chance to use the morning’s new words.',
  },
  {
    time: 'Early Afternoon',
    activity: 'Speaking Practice or a School Class',
    detail: 'Practice conversation in pairs and small groups, or join a selected Maple Leaf class such as AI or sports.',
  },
  {
    time: 'Late Afternoon',
    activity: 'Cultural Workshop or Sports',
    detail: 'Hands-on Chinese culture, such as calligraphy or paper cutting, or time on the campus sports grounds.',
  },
  {
    time: 'Evening',
    activity: 'Dinner and Study Time',
    detail: 'Dinner on campus, then supervised review of the day’s lessons before free time in the residence.',
  },
  {
    time: 'Weekends',
    activity: 'Supervised Excursions',
    detail: 'Explore the local city’s food, history and culture with program staff.',
  },
]

const immersionSchoolDay: ScheduleItem[] = [
  { time: '8:00', activity: 'Morning Reading', detail: 'The day starts with twenty minutes of Chinese reading.' },
  { time: '8:30–11:50', activity: 'Four Morning Periods', detail: '40-minute lessons such as math, English, music, art or swimming, plus a daily Chinese lesson.' },
  { time: '11:55', activity: 'Lunch and Rest', detail: 'Lunch in the school dining hall, then a midday rest.' },
  { time: '14:40–17:05', activity: 'Three Afternoon Periods', detail: 'Lessons with an international teacher, coding, science, and sports such as golf or fencing.' },
  { time: '18:05', activity: 'Evening Study', detail: 'Chinese homework help, then calligraphy, crafts or art. Lights out follows at a set time for each age group.' },
]

const immersionSampleWeek: ScheduleItem[] = [
  {
    time: 'Day 1',
    activity: 'Arrival and Welcome',
    detail: 'Airport pickup, settling into the campus residence or hotel, and a welcome dinner.',
  },
  {
    time: 'Day 2',
    activity: 'Orientation and Buddies',
    detail: 'A campus tour, meeting Maple Leaf student buddies and a first Chinese lesson.',
  },
  {
    time: 'Days 3–4',
    activity: 'Classes on Campus',
    detail: 'Selected classes with Maple Leaf students in the morning; workshops, sports or clubs in the afternoon.',
  },
  {
    time: 'Day 5',
    activity: 'Culture Day',
    detail: 'Hands-on Chinese culture such as calligraphy, tea or paper cutting, and a sports or performance exchange.',
  },
  {
    time: 'Day 6',
    activity: 'City Discovery',
    detail: 'Supervised visits to local landmarks and, where available, a university or technology company.',
  },
  {
    time: 'Day 7',
    activity: 'Farewell and Departure',
    detail: 'A reflection activity, farewells with buddies and the airport transfer.',
  },
]

const travelSampleItinerary: ScheduleItem[] = [
  {
    time: 'Day 1 · Beijing',
    activity: 'Arrive in Beijing',
    detail: 'Airport pickup, hotel check-in and a welcome dinner.',
  },
  {
    time: 'Day 2 · Beijing',
    activity: 'Imperial Beijing',
    detail: 'Tiananmen Square and the Forbidden City, then an afternoon in the hutongs.',
  },
  {
    time: 'Day 3 · Beijing',
    activity: 'The Great Wall',
    detail: 'Walk a section of the Great Wall, then a calligraphy or kung fu workshop.',
  },
  {
    time: 'Day 4 · Xi’an',
    activity: 'High-Speed Train to Xi’an',
    detail: 'Travel to Xi’an by high-speed train and explore the ancient city wall.',
  },
  {
    time: 'Day 5 · Xi’an',
    activity: 'The Terracotta Warriors',
    detail: 'Visit the Terracotta Army, then a dumpling-making workshop.',
  },
  {
    time: 'Days 6–7 · Shanghai',
    activity: 'Modern China and Departure',
    detail: 'Fly to Shanghai for the Bund and Yu Garden, a visit to a Maple Leaf campus, then the airport transfer.',
  },
]

const languagePastProgramVideos = ['tVKGH8G0Yi0', 'Xubv3BWIqnc', 'dDp5hMow-Rg']

const languageFaqs = [
  {
    question: 'Can students with no prior Chinese experience join?',
    answer: 'Yes. Students can join at different proficiency levels. Placement can be arranged based on age and Chinese ability.',
  },
  {
    question: 'Where are the classes held?',
    answer: 'Chinese lessons and most daily activities take place on selected Maple Leaf school campuses.',
  },
  {
    question: 'What does a typical week include?',
    answer: 'Programs can include Chinese language classes, cultural workshops, campus activities, selected school classes, and supervised excursions.',
  },
  {
    question: 'Can students join regular Maple Leaf classes?',
    answer: 'Depending on the campus and program schedule, students may join selected classes such as AI, sports, or other enrichment activities with local students.',
  },
  {
    question: 'Is accommodation available on campus?',
    answer: 'Yes. Selected programs offer supervised school dormitory accommodation and meals at the school canteen.',
  },
  {
    question: 'Is the program connected with HSK?',
    answer: 'Maple Leaf Chinese follows a structured K–12 Chinese learning system aligned with HSK standards, and selected Maple Leaf campuses also operate official HSK test centers.',
  },
  {
    question: 'Can individual students join?',
    answer: 'Yes, in summer. Individual students can join Maple Leaf Global Summer Academy in Shanghai or Dalian: see Summer School 2027 in the Programs menu. Our other programs are planned mainly for school and partner groups. For other dates, contact us and we will let you know if there is a suitable option.',
  },
  {
    question: 'How many students are needed to start a class?',
    answer: 'The minimum depends on the campus, dates and program. Tell us your numbers and preferred dates, and we will confirm the class plan in your quotation.',
  },
  {
    question: 'Can our teachers accompany the students?',
    answer: 'Yes. School teachers are welcome to accompany their students throughout the program. We usually include one free teacher place for every 10 students, so a group of 30 students would normally have three. Teachers’ international flights, visas and travel insurance are not included. The final number of places is confirmed in your quotation.',
  },
  {
    question: 'Can the program be customized for school groups?',
    answer: 'Yes. Program length, Chinese class hours, cultural activities, school immersion, and excursions can be adjusted according to the group’s age, level, and learning goals.',
  },
]

const languageFaqProcess = [
  ['Program Planning & Quotation', 'Confirm the program concept, itinerary, and quotation.'],
  ['Resource Reservation', 'Secure the required Maple Leaf campus and local program resources.'],
  ['Student Recruitment', 'Launch enrollment and recruitment through the school or partner organization.'],
  ['Final Confirmation & Contract', 'Confirm the final number of participants and complete the agreement.'],
]

const immersionLearningDimensions = [
  {
    title: 'Learn on Campus',
    description: 'Join real classes, Chinese language lessons, academic workshops and hands-on projects inside established Maple Leaf campuses.',
    image: '/images/23fa876da8f8c75ca64dc01ecbe75658.webp',
    alt: 'Students taking part in a classroom language activity',
  },
  {
    title: 'Connect Through School Life',
    description: 'Build international friendships through student buddy activities, sports, cultural experiences and collaborative learning.',
    image: '/images/71a20401bd60f2aa42c5ab07ff17dd1d.webp',
    alt: 'International and Maple Leaf students together on campus',
  },
  {
    title: 'Discover China',
    description: 'Explore Chinese cities, universities, cultural landmarks and leading technology companies beyond the classroom.',
    image: '/images/2f5f24a9fddf8b12eb86252f6e5adf8c.webp',
    alt: 'Students exploring a coastal environment in China',
  },
]

const culturalHighlights = [
  ['Curriculum-Aligned & School-Focused', 'Programs designed around international curricula, grade-level objectives, and the specific educational needs of each school.'],
  ['Diverse Educational Themes', 'Programs can be tailored around STEM & Innovation, University Visits, Nature & Outdoor Learning, and Chinese Culture, according to your school’s educational focus.'],
  ['Comprehensive Safety & Risk Management', 'From transportation and accommodation to on-site supervision and emergency response, every program is supported by structured safety procedures and professional risk management.'],
  ['Maple Leaf Campus Experience', 'Schools can choose to accommodate students in Maple Leaf campus residences, offering a safe and supervised environment with opportunities for meaningful interaction with the local school community.'],
]

const culturalDestinations = [
  { name: 'Beijing', image: '/images/travel-destinations/beijing.webp', imagePosition: 'center 55%', levels: 'History · Heritage · National Culture', focus: 'Imperial China & Living Traditions', description: 'Walk through centuries of history while exploring celebrated landmarks, traditional neighborhoods and contemporary cultural life.' },
  { name: 'Xi’an', image: '/images/travel-destinations/xian.jpg', imagePosition: 'center 40%', levels: 'Archaeology · Silk Road · Ancient China', focus: 'Origins & Exchange', description: 'Discover the Terracotta Warriors, ancient city walls and the cultural exchanges that shaped the Silk Road.' },
  { name: 'Shanghai', image: '/images/travel-destinations/shanghai.webp', imagePosition: 'center 58%', levels: 'Architecture · Design · Modern China', focus: 'Tradition Meets Innovation', description: 'Explore a global city where historic districts, creative industries and contemporary Chinese culture sit side by side.' },
  { name: 'Chengdu & Chongqing', images: ['/images/travel-destinations/chengdu.webp', '/images/travel-destinations/chongqing.webp'], levels: 'Food · Folk Culture · Regional Life', focus: 'Southwest China', description: 'Experience distinctive food traditions, dramatic cityscapes and the relaxed rhythms of life in southwest China.' },
  { name: 'Guangzhou', image: '/images/travel-destinations/ba04e408729861fc4d8bfa607d0f5deb.webp', imagePosition: 'center 42%', levels: 'Maritime History · Cantonese Culture · Cuisine', focus: 'Southern China', description: 'Learn how trade, migration, language and food have shaped one of China’s most vibrant regional cultures.' },
  { name: 'Inner Mongolia', image: '/images/travel-destinations/inner-mongolia.webp', imagePosition: 'center 62%', levels: 'Landscape · Music · Nomadic Heritage', focus: 'Culture & Nature', description: 'Discover grassland landscapes and the music, customs and hospitality of northern China’s diverse communities.' },
]

const culturalSupportItems = [
  'A tailored educational itinerary', 'Bilingual program leaders and local guides', 'Pre-arranged workshops and cultural activities',
  'Accommodation and daily meals', 'Licensed local transportation', 'Student supervision and safety coordination',
  'Learning materials and reflection activities',
]


function Label({ children }: { children: string }) {
  return (
    <div className="section-label">
      <span />
      <p>{children}</p>
    </div>
  )
}

type Fact = { label: string; value: string; note?: string }

const immersionFacts: Fact[] = [
  { label: 'Grades', value: 'Grades 3–12', note: 'Primary to high school' },
  { label: 'Duration', value: '7–14 days' },
  { label: 'Group Size', value: 'From 20 students' },
  { label: 'Accommodation', value: 'Campus boarding or hotel' },
]

const pastFacts: Fact[] = [
  { label: 'Recent Groups From', value: 'UK, Russia, Kazakhstan and Thailand' },
  { label: 'On Campus', value: 'Real classes and school life' },
  { label: 'In the City', value: 'Museums, technology and nature' },
  { label: 'Hands-On', value: 'Crafts, cooking and dance' },
]
const travelFacts: Fact[] = [
  { label: 'Grades', value: 'Grades 3–12' },
  { label: 'Duration', value: '5–10 days' },
  { label: 'Group Size', value: '20–50 students', note: '1:8–1:10 staff-to-student ratio' },
  { label: 'Accommodation', value: 'Hotel or campus residence', note: 'Twin rooms in hotels, four-bed rooms on campus' },
]

const languageFacts: Fact[] = [
  { label: 'Grades', value: 'Grades 3–12', note: 'All Chinese levels' },
  { label: 'Duration', value: '1–4 weeks' },
  { label: 'Lessons', value: '20 hours a week', note: 'Small classes with Maple Leaf Chinese' },
  { label: 'Accommodation', value: 'Supervised campus residence' },
]

function ProgramFacts({ facts, id }: { facts: Fact[]; id?: string }) {
  return (
    <section className="program-facts" id={id} aria-label="Program at a glance">
      <dl>
        {facts.map((fact) => (
          <div key={fact.label}>
            <dt>{fact.label}</dt>
            <dd>
              <strong>{fact.value}</strong>
              {fact.note ? <span>{fact.note}</span> : null}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

type ScheduleItem = { time: string; activity: string; detail: string }

function SampleSchedule({ label, title, intro, items }: { label: string; title: string; intro: string; items: ScheduleItem[] }) {
  return (
    <section className="language-sample program-sample">
      <div className="language-section-header">
        <Label>{label}</Label>
        <h2>{title}</h2>
        <p>{intro}</p>
      </div>
      <div className="language-flow">
        {items.map((item) => (
          <article key={item.time}>
            <span>{item.time}</span>
            <strong>{item.activity}</strong>
            <p>{item.detail}</p>
          </article>
        ))}
      </div>
      <p className="swipe-hint" aria-hidden="true">Swipe to see more</p>
    </section>
  )
}

function OtherPrograms({ current, label = 'More Programs', title = 'Explore Our Other Programs' }: { current?: string; label?: string; title?: string }) {
  return (
    <section className="other-programs" aria-labelledby="other-programs-title">
      <div className="other-programs-heading">
        <Label>{label}</Label>
        <h2 id="other-programs-title">{title}</h2>
        <p>Programs can also be combined into one trip, for example school immersion with Chinese lessons.</p>
        <p>
          Coming in July or August? See <a className="text-link" href="/summer-school/">Summer School 2027</a>.
        </p>
      </div>
      <div className="program-grid">
        {programs.filter((program) => program.href !== current).map((program) => (
          <ProgramCard key={program.title} program={program} />
        ))}
      </div>
    </section>
  )
}

function ProgramCard({ program }: { program: Program }) {
  const content = (
    <>
      <div className="program-image">
        <img loading="lazy" decoding="async" src={program.image.startsWith('/') ? program.image : asset(program.image)} alt={program.imageAlt} />
        <span className={program.overlay === 'medium' ? 'photo-overlay medium' : 'photo-overlay'} />
      </div>
      <div className="program-copy">
        <div className="program-meta">
          <strong>{program.duration}</strong>
          <span>{program.grades}</span>
        </div>
        <h3>{program.title}</h3>
        <p>{program.description}</p>
      </div>
    </>
  )

  if (program.href) {
    return (
      <a className="program-card program-card-link" href={program.href}>
        {content}
      </a>
    )
  }

  return (
    <article className="program-card">
      {content}
    </article>
  )
}

function TrustCard({ item }: { item: (typeof trustItems)[number] }) {
  return (
    <article className="trust-card">
      <div className="trust-icon">
        <img loading="lazy" decoding="async" src={asset(item.icon)} alt="" />
      </div>
      <h3>{item.title}</h3>
      <p>{item.text}</p>
    </article>
  )
}

function TestimonialCard({ item }: { item: (typeof testimonials)[number] }) {
  return (
    <article className="testimonial-card">
      <div>
        <span className="testimonial-quote">“</span>
        <p>{item.quote}</p>
      </div>
      <footer>
        <img loading="lazy" decoding="async" src={asset(item.avatar)} alt="" />
        <div>
          <strong>{item.name}</strong>
          <span>
            {item.meta} • <em>{item.program}</em>
          </span>
        </div>
      </footer>
    </article>
  )
}

const dropdownHrefs: Record<string, string> = {
  'School Immersion Program': '/programs/school-immersion/',
  'Travel to China Program': '/programs/travel-to-china/',
  'Chinese Language Programs': '/programs/chinese-language/',
  'Summer School 2027': '/summer-school/',
  Accommodation: '/services/accommodation/',
  Meals: '/programs/school-immersion/#student-support',
  'Safety & Student Support': '/programs/school-immersion/#student-support',
  'Maple Leaf Educational Systems': 'https://www.mapleleafworldschool.com/',
  'Maple Leaf Edu-Travel': '/#trust',
  FAQs: '/programs/school-immersion/#school-immersion-faq',
}

const MOBILE_NAV_QUERY = '(max-width: 1024px)'

function Nav() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [openGroup, setOpenGroup] = useState<string | null>(null)

  useEffect(() => {
    if (!menuOpen) return
    const media = window.matchMedia(MOBILE_NAV_QUERY)
    const close = () => setMenuOpen(false)
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close()
    }
    const onMedia = () => {
      if (!media.matches) close()
    }
    document.body.classList.add('nav-menu-open')
    window.addEventListener('keydown', onKey)
    media.addEventListener('change', onMedia)
    return () => {
      document.body.classList.remove('nav-menu-open')
      window.removeEventListener('keydown', onKey)
      media.removeEventListener('change', onMedia)
    }
  }, [menuOpen])

  const toggleMenu = () => {
    setMenuOpen((open) => !open)
    setOpenGroup(null)
  }

  const closeMenu = () => setMenuOpen(false)

  const toggleGroup = (label: string) => {
    if (!window.matchMedia(MOBILE_NAV_QUERY).matches) return
    setOpenGroup((current) => (current === label ? null : label))
  }

  return (
    <header className={menuOpen ? 'nav-section is-menu-open' : 'nav-section'}>
      <a className="nav-brand" href="/" aria-label="Maple Leaf Edu-Travel home">
        <img src={asset('logo-nav.webp')} alt="" />
        <img className="nav-wordmark" src={asset('logo-nav-new.webp')} alt="ML Edu-Travel" />
      </a>
      <button
        className="nav-toggle"
        type="button"
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        onClick={toggleMenu}
      >
        <span className="nav-toggle-bars" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
      </button>
      <nav
        className="nav-links school-immersion-nav-links"
        id="primary-navigation"
        aria-label="Primary navigation"
        onClick={(event) => {
          if ((event.target as HTMLElement).closest('a')) closeMenu()
        }}
      >
        <ul className="nav-list">
          {navItems.filter((item) => !['Locations', 'Chinese Courses'].includes(item.label)).map((item) => (
            <li className={openGroup === item.label ? 'nav-item is-expanded' : 'nav-item'} key={item.label}>
              {'href' in item ? (
                <a className="nav-trigger" href={item.href}>
                  <span>{item.label}</span>
                </a>
              ) : (
                <>
                  <button
                    className="nav-trigger"
                    type="button"
                    aria-haspopup="true"
                    aria-expanded={openGroup === item.label}
                    onClick={() => toggleGroup(item.label)}
                  >
                    <span>{item.label}</span>
                    <span className="nav-caret" aria-hidden="true">
                      ▾
                    </span>
                  </button>
                  <div className="nav-dropdown">
                    {item.items
                      .filter((dropdownItem) => dropdownItem in dropdownHrefs)
                      .map((dropdownItem) => {
                        const href = dropdownHrefs[dropdownItem]
                        const external = href.startsWith('http')
                        return (
                          <a
                            href={href}
                            key={dropdownItem}
                            {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                          >
                            {dropdownItem}
                          </a>
                        )
                      })}
                  </div>
                </>
              )}
            </li>
          ))}
        </ul>
        <a className="button-primary nav-menu-contact" href="#footer">
          Contact Us
        </a>
      </nav>
      <a className="button-primary nav-button" href="#footer">
        Contact Us
      </a>
      <div className="nav-backdrop" aria-hidden="true" onClick={closeMenu} />
    </header>
  )
}

function Hero() {
  return (
    <section className="hero-section">
      <picture>
        <source media="(max-width: 480px)" srcSet={asset('hero-exact-portrait.webp')} />
        <img className="hero-fallback" src={asset('hero-exact.webp')} fetchPriority="high" alt="International and Chinese students waving in a classroom on a Maple Leaf Edu-Travel program" />
      </picture>
      <div className="hero-overlay" />
      <MapleLeaves />
      <img className="hero-badge" src={asset('badge-30-years.webp')} alt="30 Years of Experience" />
      <div className="hero-content">
        <p className="hero-kicker">Maple Leaf Edu-Travel</p>
        <h1>
          Educational Travel in China
        </h1>
        <p className="hero-lede">
          School Immersion · Travel to China · Chinese Language · Summer School
        </p>
        <div className="hero-actions">
          <a className="button-primary" href="#footer">
            Contact Us
          </a>
          <a className="button-link" href="#programs">
            Explore programs
          </a>
        </div>
      </div>
    </section>
  )
}

function StatsSection() {
  return (
    <section className="stats-section">
      <div className="stats-row">
        <article>
          <strong>30+ Years</strong>
          <span>
            <em>OUR LEGACY</em>
            Education Experience
          </span>
        </article>
        <article>
          <strong>20 Cities</strong>
          <span>
            <em>OUR NETWORK</em>
            With Maple Leaf Campuses
          </span>
        </article>
        <article>
          <strong>20,000+</strong>
          <span>
            <em>OUR REACH</em>
            Participants
          </span>
        </article>
      </div>
    </section>
  )
}

function ProgramMoments() {
  return (
    <section className="moments-section" aria-labelledby="program-moments-title">
      <div className="moments-copy">
        <h2 id="program-moments-title">Study Tours and School Trips to China</h2>
        <p className="moments-subheading">
          With Maple Leaf Edu-Travel, backed by 30+ years of K–12 education experience
        </p>
        <ul className="moments-list">
          <li>
            Part of{' '}
            <a href="https://www.mapleleafworldschool.com/" target="_blank" rel="noopener noreferrer">
              Maple Leaf Educational Systems
            </a>
            , established in 1995
          </li>
          <li>School immersion, Chinese language, and cultural discovery programs</li>
          <li>Group programs designed for schools and educational institutions</li>
          <li>Access to Maple Leaf campuses and local school communities across China</li>
          <li>End-to-end support covering accommodation, meals, transport, safety, and student services</li>
        </ul>
      </div>
      <div className="moments-collage" aria-label="Maple Leaf Edu-Travel program photography">
        {collagePhotos.map((photo) => (
          <img loading="lazy" decoding="async" src={asset(photo.src)} srcSet={srcSetFor(asset(photo.src))} sizes="(max-width: 560px) 42vw, (max-width: 1100px) 50vw, 364px" alt={photo.alt} key={photo.src} />
        ))}
      </div>
    </section>
  )
}

function Programs() {
  return (
    <section className="programs-section" id="programs">
      <div className="programs-header">
        <div>
          <Label>Learn • Explore • Connect</Label>
          <h2>Our Signature Programs</h2>
        </div>
      </div>
      <div className="program-grid">
        {programs.map((program) => (
          <ProgramCard key={program.title} program={program} />
        ))}
      </div>
    </section>
  )
}

function ProgramVideo() {
  return (
    <section className="program-video-section" aria-labelledby="program-video-title">
      <div className="program-video-header">
        <h2 id="program-video-title">Welcome to Maple Leaf</h2>
        <p>Meet our team and see what school life in China is like.</p>
      </div>
      <div className="program-video-frame">
        <video
          controls
          preload="metadata"
          poster={asset('welcome-video-poster.jpg')}
          playsInline
          aria-label="Maple Leaf welcome video, with English subtitles"
        >
          <source src={asset('welcome-video.mp4')} type="video/mp4" />
        </video>
      </div>
    </section>
  )
}

function ChooseCity() {
  return (
    <section className="city-section" id="locations" aria-labelledby="city-title">
      <div className="city-header">
        <h2 id="city-title">Choose Your City</h2>
        <p>Choose where you’d like to explore China</p>
      </div>
      <div className="city-grid">
        {cityDestinations.map((destination) => (
          <article className="city-destination" key={destination.name}>
            <div className="city-image">
              <img loading="lazy" decoding="async" src={asset(destination.image)} alt={`${destination.name}, a Maple Leaf Edu-Travel destination in China`} />
            </div>
            <div className="city-copy">
              <h3>{destination.name}</h3>
              <p>{destination.description}</p>
              <strong>{destination.programs}</strong>
            </div>
          </article>
        ))}
      </div>
      <p className="swipe-hint" aria-hidden="true">Swipe to see all {cityDestinations.length} cities</p>
    </section>
  )
}

function Trust() {
  return (
    <section className="trust-section" id="trust">
      <div className="trust-header">
        <Label>Trust &amp; Standards</Label>
        <h2>Why Families and Schools Trust Us</h2>
      </div>
      <div className="trust-grid">
        {trustItems.map((item) => (
          <TrustCard key={item.title} item={item} />
        ))}
      </div>
    </section>
  )
}

function JourneyMap() {
  const [mapSvg, setMapSvg] = useState('')
  const [tooltip, setTooltip] = useState<{ country: string; x: number; y: number } | null>(null)
  const [chinaHovered, setChinaHovered] = useState(false)
  const mapRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let active = true

    fetch(asset('world-map.svg'))
      .then((response) => response.text())
      .then((svg) => {
        if (!active) return

        setMapSvg(
          Object.keys(pastProgramCountries).reduce(
            (markup, id) =>
              markup.replace(
                new RegExp(`id="${id}"`, 'g'),
                `id="${id}" class="past-program-country" data-country="${pastProgramCountries[id]}"`
              ),
            svg
          )
            .replace(/<\?xml[\s\S]*?\?>/i, '')
            .replace(/<!DOCTYPE[\s\S]*?>/i, '')
            .replace('<svg ', '<svg aria-hidden="true" focusable="false" ')
        )
      })

    return () => {
      active = false
    }
  }, [])

  const updateTooltip = (event: React.MouseEvent<HTMLDivElement>) => {
    const countryNode = (event.target as Element).closest<SVGElement>('.past-program-country')

    if (!countryNode || !mapRef.current) {
      setTooltip(null)
      setChinaHovered(false)
      return
    }

    const isChinaRegion = countryNode.id === 'cn' || countryNode.id === 'tw'
    const bounds = mapRef.current.getBoundingClientRect()
    setChinaHovered(isChinaRegion)
    setTooltip({
      country: countryNode.dataset.country ?? '',
      x: event.clientX - bounds.left,
      y: event.clientY - bounds.top,
    })
  }

  return (
    <section className="journey-section">
      <div className="journey-header">
        <div>
          <Label>Historical Archive</Label>
          <h2>Our Past Journeys</h2>
          <p>Videos and photos from the school groups we have welcomed across China.</p>
        </div>
        <a className="map-pill" href="/past-programs/">
          View Past Programs
        </a>
      </div>
      <div className="map-shell">
        <div
          ref={mapRef}
          className={`simple-world-map${chinaHovered ? ' china-hovered' : ''}`}
          onMouseMove={updateTooltip}
          onMouseLeave={() => {
            setTooltip(null)
            setChinaHovered(false)
          }}
          dangerouslySetInnerHTML={{ __html: mapSvg }}
        />
        {tooltip ? (
          <div className="map-tooltip" style={{ left: tooltip.x, top: tooltip.y }}>
            <strong>{tooltip.country}</strong>
            <span>Past Program Destination</span>
          </div>
        ) : null}
      </div>
    </section>
  )
}

function Testimonials() {
  return (
    <section className="testimonial-section">
      <div className="testimonial-header">
        <Label>Participant Testimonials</Label>
        <h2>Stories from the Road</h2>
        <p>Students describe, in their own words, what it was like to step outside their comfort zone in China.</p>
      </div>
      <div className="testimonial-grid">
        {testimonials.map((item) => (
          <TestimonialCard key={item.name} item={item} />
        ))}
      </div>
      <p className="swipe-hint" aria-hidden="true">Swipe to read more stories</p>
    </section>
  )
}

const consultationMailto = enquiryMailto('Consultation request: educational trip to China')

function Cta() {
  return (
    <section className="cta-section" id="cta">
      <img loading="lazy" decoding="async" src={asset('cta-exact.webp')} srcSet={srcSetFor(asset('cta-exact.webp'))} sizes="100vw" alt="" />
      <div className="cta-tint" />
      <div className="cta-content">
        <h2>Ready to Plan Your Next Educational Journey?</h2>
        <p>Connect with our global coordination team to design a bespoke study tour for your school.</p>
        <div>
          <a className="button-primary cta-button" href={consultationMailto}>
            Request a Consultation
          </a>
          <a className="button-secondary cta-button" href="/downloads/maple-leaf-edu-travel-overview.pdf">
            Download Our Edu-Travel Overview
          </a>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer-section" id="footer">
      <img loading="lazy" decoding="async" className="footer-logo" src={asset('logo-footer.png')} alt="" />
      <div className="footer-main">
        <div className="footer-about">
          <h2>Maple Leaf</h2>
          <strong>EDU-TRAVEL</strong>
          <p>
            Backed by Maple Leaf Educational Systems, founded in 1995, Maple Leaf Edu-Travel draws on over 30 years of
            K–12 education experience to deliver high-quality study tours and cross-cultural learning programs for
            students worldwide.
          </p>
        </div>
        <div className="footer-col">
          <h3>Quick Navigation</h3>
          <a href="/#trust">About Us</a>
          <a href="/programs/school-immersion/">School Immersion Program</a>
          <a href="/programs/travel-to-china/">Travel to China Program</a>
          <a href="/programs/chinese-language/">Chinese Language Programs</a>
          <a href="/summer-school/">Summer School 2027</a>
          <a href="/services/accommodation/">Accommodation</a>
          <a href="/past-programs/">Past Programs</a>
          <a href="/guides/plan-a-china-school-trip/">Trip Planning Guide</a>
        </div>
        <div className="footer-col social-col">
          <h3>Follow Us</h3>
          <div className="social-links">
            <a
              href="https://www.youtube.com/@mapleleafedutravel"
              aria-label="YouTube"
              target="_blank"
              rel="noreferrer"
            >
              <img src={asset('social-youtube.svg')} alt="" />
            </a>
            <a
              href="https://www.facebook.com/profile.php?id=61591715675249"
              aria-label="Facebook"
              target="_blank"
              rel="noreferrer"
            >
              <img src={asset('social-facebook.svg')} alt="" />
            </a>
            <a href="https://www.instagram.com/mapleleafedt/" aria-label="Instagram" target="_blank" rel="noreferrer">
              <img src={asset('social-instagram.svg')} alt="" />
            </a>
            <a
              href="https://wa.me/8619860142818?text=Hi%2C%20I%27d%20like%20to%20learn%20more%20about%20Maple%20Leaf%20Edu-Travel%20programs"
              aria-label="WhatsApp"
              target="_blank"
              rel="noreferrer"
            >
              <img className="whatsapp-icon" src={asset('social-whatsapp.svg')} alt="" />
            </a>
          </div>
        </div>
        <div className="footer-col contact">
          <h3>Contact &amp; Support</h3>
          <a href="mailto:edu-travel@mapleleaf.net.cn">
            <img src={asset('mail.svg')} alt="" /> edu-travel@mapleleaf.net.cn
          </a>
          <a href="tel:+8675528998737">
            <img src={asset('phone.svg')} alt="" /> +86 755 28998737
          </a>
          <div className="footer-qr-row">
            <figure>
              <img loading="lazy" decoding="async" src={asset('qr-wechat.png')} alt="WeChat QR code" />
              <figcaption>WeChat</figcaption>
            </figure>
            <figure>
              <img loading="lazy" decoding="async" src={asset('qr-whatsapp.png')} alt="WhatsApp QR code" />
              <figcaption>WhatsApp</figcaption>
            </figure>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2026 Maple Leaf Edu-Travel. All rights reserved.</p>
      </div>
    </footer>
  )
}

function FloatingContactBar() {
  const [wechatOpen, setWechatOpen] = useState(false)
  const [pastHero, setPastHero] = useState(false)
  const contactRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const update = () => setPastHero(window.scrollY > window.innerHeight * 0.5)
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  useEffect(() => {
    if (!wechatOpen) return

    const handlePointerDown = (event: PointerEvent) => {
      if (!contactRef.current?.contains(event.target as Node)) {
        setWechatOpen(false)
      }
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setWechatOpen(false)
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [wechatOpen])

  return (
    <div className={pastHero || wechatOpen ? 'floating-contact' : 'floating-contact is-tucked'} ref={contactRef}>
      <a
        className="floating-contact-item"
        href="https://wa.me/8619860142818?text=Hi%2C%20I%27d%20like%20to%20learn%20more%20about%20Maple%20Leaf%20Edu-Travel%20programs"
        aria-label="Open WhatsApp conversation"
        target="_blank"
        rel="noreferrer"
      >
        <span className="floating-contact-icon">
          <img src={asset('social-whatsapp.svg')} alt="" />
        </span>
        <span>WhatsApp</span>
      </a>
      <button
        className="floating-contact-item"
        type="button"
        aria-label="Show WeChat QR code"
        aria-expanded={wechatOpen}
        onClick={() => setWechatOpen((open) => !open)}
      >
        <span className="floating-contact-icon">
          <img className="floating-wechat-icon" src={asset('wechat.png')} alt="" />
        </span>
        <span>WeChat</span>
      </button>
      {wechatOpen ? (
        <div className="wechat-popover" role="dialog" aria-label="Connect on WeChat">
          <button
            className="wechat-popover-close"
            type="button"
            aria-label="Close WeChat QR code"
            onClick={() => setWechatOpen(false)}
          >
            ×
          </button>
          <strong>CONNECT ON WECHAT</strong>
          <img loading="lazy" decoding="async" src={asset('qr-wechat.png')} alt="WeChat QR code" />
          <p>Scan to connect with Maple Leaf Edu-Travel</p>
        </div>
      ) : null}
    </div>
  )
}

function ChineseLanguageProgramsPage() {
  const [activeFacilityIndex, setActiveFacilityIndex] = useState<number | null>(null)

  useEffect(() => {
    if (activeFacilityIndex === null) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveFacilityIndex(null)
      if (event.key === 'ArrowLeft') {
        setActiveFacilityIndex((index) => (index === null ? null : (index - 1 + languageFacilities.length) % languageFacilities.length))
      }
      if (event.key === 'ArrowRight') {
        setActiveFacilityIndex((index) => (index === null ? null : (index + 1) % languageFacilities.length))
      }
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [activeFacilityIndex])

  const activeFacility = activeFacilityIndex === null ? null : languageFacilities[activeFacilityIndex]
  const languageEnquiry = enquiryMailto('Enquiry: Chinese Language Program', 'Chinese Language Program')
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null)

  useEffect(() => {
    if (!activeVideoId) return
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveVideoId(null)
    }
    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [activeVideoId])

  return (
    <>
      <Nav />
      <section className="language-hero">
        <div className="language-hero-copy">
          <Label>Chinese Language Program</Label>
          <h1>Build Real Mandarin Skills in China</h1>
          <p>A Chinese language program for students in Grades 3–12, with group classes, cultural activities and guided trips at Maple Leaf campuses.</p>
          <div className="hero-actions">
            <a className="button-primary" href="#learn-across-china">Explore Locations</a>
            <a className="button-secondary" href={languageEnquiry}>Plan Your Program</a>
          </div>
        </div>
        <div className="language-hero-image">
          <picture>
            <source media="(max-width: 480px)" srcSet={asset('program-language-portrait.webp')} />
            <img src={asset('program-language-exact.webp')} fetchPriority="high" alt="Students learning Chinese during a Maple Leaf program" />
          </picture>
        </div>
      </section>

      <ProgramFacts facts={languageFacts} />

      <section className="language-overview">
        <div className="language-overview-collage" aria-label="Chinese language learning moments">
          <img loading="lazy"
            className="language-overview-large"
            src={asset('language-overview-large.webp')}
            alt="Students practicing Chinese in a Maple Leaf classroom"
          />
          <div className="language-overview-thumbs">
            <img loading="lazy" src={asset('language-overview-small-1.webp')} alt="Students holding Mandarin learning cards" />
            <img loading="lazy" src={asset('language-overview-small-2.webp')} alt="Student sharing a Chinese culture classroom project" />
            <img loading="lazy" src={asset('language-overview-small-3.webp')} alt="Maple Leaf students smiling together after class" />
          </div>
        </div>
        <div className="language-overview-copy">
          <strong>Program Overview</strong>
          <h2>Learn Chinese at Maple Leaf Campuses</h2>
          <p>
            Learn with Maple Leaf Chinese in an immersive school environment, where structured lessons connect naturally
            with everyday life and cultural experiences in China.
          </p>
        </div>
      </section>

      <section className="language-highlights">
        <div className="language-highlights-header">
          <Label>Program Highlights</Label>
          <h2>What Every Student Gets</h2>
        </div>
        <div className="language-highlights-grid">
          {languageHighlights.map((highlight) => (
            <article className="language-highlight-item" key={highlight.title}>
              <span className="language-highlight-accent" aria-hidden="true" />
              <h3>{highlight.title}</h3>
              {highlight.support ? <p>{highlight.support}</p> : null}
            </article>
          ))}
        </div>
      </section>

      <section className="language-maple-leaf-chinese">
        <div className="language-maple-leaf-chinese-main">
          <div className="language-maple-leaf-chinese-copy">
            <Label>Maple Leaf Chinese</Label>
            <h2>Why Maple Leaf Chinese</h2>
            <p>
              Maple Leaf Chinese is a 5-stage, 9-level K–12 Chinese curriculum aligned with HSK standards, with
              CTI-certified textbooks published by Beijing Language and Culture University Press and official HSK test
              centers at selected Maple Leaf campuses.
            </p>
          </div>
          <div className="language-maple-leaf-chinese-visual">
            <img loading="lazy" src={asset('maple-leaf-chinese-textbooks.webp')} alt="Maple Leaf Chinese K–12 textbooks" />
          </div>
        </div>
        <div className="language-maple-leaf-chinese-logos" aria-label="Maple Leaf Chinese curriculum logos">
          <img loading="lazy" src={asset('maple-leaf-chinese-logo-clec.webp')} alt="Center for Language Education and Cooperation" />
          <img loading="lazy" src={asset('maple-leaf-chinese-logo-blcup.png')} alt="Beijing Language and Culture University Press" />
          <img loading="lazy" src={asset('maple-leaf-chinese-logo-cti.webp')} alt="Chinese Testing International" />
          <img loading="lazy" src={asset('maple-leaf-chinese-logo-testing-center.jpg')} alt="MLES Chinese Learning and Testing Center" />
        </div>
      </section>

      <SampleSchedule
        label="Sample Learning Experience"
        title="A Typical Day at Maple Leaf"
        intro="A sample weekday on campus. Timings and activities vary by campus, season and program."
        items={sampleLanguageFlow}
      />

      <section className="language-locations" id="learn-across-china">
        <div className="language-section-header">
          <Label>Available Locations</Label>
          <h2>Learn Across China</h2>
        </div>
        <div className="language-location-grid">
          {languageLocations.map((location, index) => (
            <article
              className={`language-location-card${index === 0 ? ' is-featured' : ''}`}
              key={location.name}
            >
              <div>
                <img loading="lazy" decoding="async" src={asset(location.image)} srcSet={srcSetFor(asset(location.image))} sizes={index === 0 ? '(max-width: 820px) 94vw, 44vw' : '(max-width: 480px) 46vw, (max-width: 820px) 68vw, 22vw'} alt={`${location.name} campus`} />
              </div>
              <h3>{location.name}</h3>
            </article>
          ))}
        </div>
      </section>

      <section className="language-facilities">
        <div className="language-facilities-header">
          <Label>Campus Life</Label>
          <h2>Campus Facilities</h2>
        </div>
        <div className="language-facilities-gallery">
          {languageFacilities.map((facility, index) => (
            <button
              className="language-facility-item"
              key={facility.image}
              type="button"
              aria-label={`View ${facility.label} facility photo`}
              onClick={() => setActiveFacilityIndex(index)}
            >
              <figure>
                <img loading="lazy" src={asset(facility.image)} srcSet={srcSetFor(asset(facility.image))} sizes="(max-width: 820px) 46vw, 740px" alt={facility.alt} />
                <span className="language-facility-label">{facility.label}</span>
              </figure>
            </button>
          ))}
        </div>
      </section>

      {activeFacility ? (
        <div
          className="language-facility-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${activeFacility.label} facility photo preview`}
          onClick={() => setActiveFacilityIndex(null)}
        >
          <div className="language-facility-lightbox-inner" onClick={(event) => event.stopPropagation()}>
            <button
              className="language-facility-lightbox-close"
              type="button"
              aria-label="Close facility photo preview"
              onClick={() => setActiveFacilityIndex(null)}
            >
              ×
            </button>
            <button
              className="language-facility-lightbox-nav"
              type="button"
              aria-label="Previous facility photo"
              onClick={() => setActiveFacilityIndex((index) => (index === null ? null : (index - 1 + languageFacilities.length) % languageFacilities.length))}
            >
              ‹
            </button>
            <figure>
              <img loading="lazy" src={asset(activeFacility.image)} alt={activeFacility.alt} />
              <figcaption>{activeFacility.label}</figcaption>
            </figure>
            <button
              className="language-facility-lightbox-nav"
              type="button"
              aria-label="Next facility photo"
              onClick={() => setActiveFacilityIndex((index) => (index === null ? null : (index + 1) % languageFacilities.length))}
            >
              ›
            </button>
          </div>
        </div>
      ) : null}

      <section className="language-program-info">
        <div className="language-included">
          <Label>Program Details</Label>
          <h2>What’s Included</h2>
          <div className="language-included-columns">
            <ul>
              {languageIncludedItems.slice(0, 4).map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <ul>
              {languageIncludedItems.slice(4).map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="immersion-day immersion-past-programs">
        <div className="immersion-section-heading">
          <Label>Past Programs</Label>
          <h2>Previous Student Experiences</h2>
        </div>
        <PastVideoCards ids={languagePastProgramVideos} onPlay={(id) => setActiveVideoId(id)} />
      </section>

      {activeVideoId && (
        <div className="immersion-video-modal" role="dialog" aria-modal="true" aria-label="YouTube video player" onClick={() => setActiveVideoId(null)}>
          <div className="immersion-video-modal-inner" onClick={(event) => event.stopPropagation()}>
            <button className="immersion-video-close" type="button" aria-label="Close video" onClick={() => setActiveVideoId(null)}>×</button>
            <div className="immersion-video-embed"><iframe src={`https://www.youtube-nocookie.com/embed/${activeVideoId}?autoplay=1&rel=0`} title="Past program video" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen /></div>
          </div>
        </div>
      )}

      <section className="language-faq">
        <div className="language-faq-header">
          <Label>FAQ</Label>
          <h2>Frequently Asked Questions</h2>
        </div>
        <div className="language-faq-list">
          {languageFaqs.map((item) => (
            <details key={item.question}>
              <summary>
                <span>{item.question}</span>
                <span className="language-faq-indicator" aria-hidden="true" />
              </summary>
              <div className="language-faq-answer">
                <p>{item.answer}</p>
              </div>
            </details>
          ))}
          <details>
            <summary>
              <span>What is the process for the program?</span>
              <span className="language-faq-indicator" aria-hidden="true" />
            </summary>
            <div className="language-faq-answer">
              <ol className="language-faq-steps">
                {languageFaqProcess.map(([title, description]) => (
                  <li key={title}>
                    <strong>{title}</strong>
                    <span>{description}</span>
                  </li>
                ))}
              </ol>
            </div>
          </details>
        </div>
      </section>

      <OtherPrograms current="/programs/chinese-language/" />

      <section className="language-cta">
        <Label>Build Your Program</Label>
        <h2>
          Plan a Chinese Language Program{' '}
          <br />
          for Your Students
        </h2>
        <p>
          Tell us your group size, age range, Chinese level, and preferred dates.
          <br />
          We’ll help you build a suitable program.
        </p>
        <a className="button-primary" href={languageEnquiry}>
          Plan Your Program
        </a>
      </section>
      <Footer />
      <FloatingContactBar />
    </>
  )
}

function SchoolImmersionProgramsPage() {
  const [activeVideo, setActiveVideo] = useState<{ id: string; title: string } | null>(null)
  const videoDialog = useRef<HTMLDialogElement>(null)
  const pastProgramVideos = [
    { id: '5QuYY5JJWiY', title: 'Hainan Study Tour in China | Russian Students, Sanya Sea & AI Experience' },
    { id: '2wOgGy-NUYQ', title: 'KIS’s Shenzhen Study Tour' },
    { id: 'BFdpGEOlnjk', title: 'Thai Students Complete an Unforgettable Study Tour in Hainan, China' },
  ]

  useEffect(() => {
    if (activeVideo && !videoDialog.current?.open) videoDialog.current?.showModal()
  }, [activeVideo])

  return (
    <>
      <Nav />
      <section className="immersion-hero">
        <picture>
          <source media="(max-width: 480px)" srcSet={asset('program-school-portrait.webp')} />
          <img
            className="immersion-hero-image"
            src={asset('program-school-exact.webp')}
            fetchPriority="high"
            alt="Students taking part in a Maple Leaf school immersion program"
          />
        </picture>
        <div className="immersion-hero-shade" />
        <div className="immersion-hero-copy">
          <Label>School Immersion in China for K–12 Groups</Label>
          <h1>Experience Real School Life in China</h1>
          <p>
            Join classes, connect with local students and discover China through an authentic K–12 campus experience
            at selected Maple Leaf schools.
          </p>
          <div className="hero-actions">
            <a className="button-primary" href="#campus-network">Explore Campuses</a>
            <a className="button-secondary" href="#school-immersion-inquiry">Plan Your Program</a>
          </div>
        </div>
      </section>

      <ProgramFacts facts={immersionFacts} />

      <section className="immersion-intro school-immersion-intro" id="overview">
        <div>
          <Label>Program Overview</Label>
          <h2>More Than a School Visit</h2>
          <img
            className="immersion-intro-image"
            src="/images/school-immersion-students.webp"
            srcSet={srcSetFor('/images/school-immersion-students.webp')}
            sizes="(max-width: 480px) 100vw, 70vw"
            loading="lazy"
            decoding="async"
            alt="Two students taking part in a Maple Leaf school immersion program"
          />
        </div>
        <div className="immersion-intro-copy">
          <p className="immersion-intro-lede">
            Experience authentic school life, build international friendships and discover China beyond the classroom.
          </p>
          <p>
            Students join selected Maple Leaf classes, take part in campus life alongside local students and explore the
            city beyond the school gates.
          </p>
        </div>
      </section>

      <section className="immersion-learning" aria-labelledby="immersion-learning-title">
        <div className="immersion-learning-heading">
          <Label>The Learning Experience</Label>
          <h2 id="immersion-learning-title">Learn. Connect. Discover.</h2>
          <p>Three dimensions of an authentic school immersion experience.</p>
        </div>
        <div className="immersion-program-steps">
          {immersionLearningDimensions.map((step, index) => (
            <article key={step.title}>
              <img src={step.image} srcSet={srcSetFor(step.image)} sizes="(max-width: 560px) 50vw, (max-width: 1100px) 30vw, 430px" alt={step.alt} loading="lazy" decoding="async" />
              <div className="immersion-program-step-copy">
                <h3><span>0{index + 1} —</span> {step.title}</h3>
                <p>{step.description}</p>
              </div>
            </article>
          ))}
        </div>
        <p className="immersion-program-note">
          Every program is tailored to the group’s age, academic interests, destination, travel dates and learning goals.
        </p>
      </section>

      <SampleSchedule
        label="Sample Program"
        title="A Sample Week on Campus"
        intro="A sample one-week program. Activities, order and timings vary by campus, season and group."
        items={immersionSampleWeek}
      />

      <SampleSchedule
        label="Daily Timetable"
        title="A School Day on Campus"
        intro="Based on a visiting group’s timetable at Maple Leaf Hainan: up to nine sessions a day, including two to three in Chinese. Timings vary by campus and age."
        items={immersionSchoolDay}
      />

      <CampusPicker />

      <CampusLifeGallery />

      <StudentSupportSection />

      <section className="immersion-day immersion-past-programs">
        <div className="immersion-section-heading">
          <Label>Past Programs</Label>
          <h2>Previous Student Experiences</h2>
        </div>
        <PastVideoCards ids={pastProgramVideos.map((video) => video.id)} onPlay={(id, title) => setActiveVideo({ id, title })} />
      </section>

      {activeVideo && (
        <dialog
          ref={videoDialog}
          className="immersion-video-modal school-immersion-video"
          aria-label={activeVideo.title}
          onClose={() => setActiveVideo(null)}
          onClick={(event) => {
            if (event.target === event.currentTarget) event.currentTarget.close()
          }}
        >
          <div className="immersion-video-modal-inner">
            <button className="immersion-video-close" type="button" aria-label="Close video" onClick={() => videoDialog.current?.close()}>×</button>
            <div className="immersion-video-embed">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${activeVideo.id}?autoplay=1&rel=0`}
                title={activeVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </div>
        </dialog>
      )}

      <section className="immersion-faq" id="school-immersion-faq">
        <div className="immersion-section-heading">
          <Label>FAQ</Label>
          <h2>Frequently Asked Questions</h2>
        </div>
        <div className="immersion-faq-list">
          <details>
            <summary><span>Do students attend real classes?</span><span className="immersion-faq-indicator" aria-hidden="true" /></summary>
            <div className="immersion-faq-answer">
              <p>Yes. Depending on students’ ages, language proficiency and the school calendar, selected Maple Leaf classes, workshops and campus activities may be arranged as part of the program.</p>
            </div>
          </details>
          <details>
            <summary><span>When can groups visit?</span><span className="immersion-faq-indicator" aria-hidden="true" /></summary>
            <div className="immersion-faq-answer">
              <p>Classes run from September to mid-January and from late February to June. The best weeks avoid Chinese public holidays (National Day in late September to early October, Spring Festival from late January to late February and the May Day break in early May) and exam weeks. July and August are the summer holidays. We check each campus’s school calendar before confirming dates.</p>
            </div>
          </details>
          <details>
            <summary><span>How many lessons do students take each day?</span><span className="immersion-faq-indicator" aria-hidden="true" /></summary>
            <div className="immersion-faq-answer">
              <p>It depends on the campus and age group. On our Maple Leaf Hainan timetable, a full day has four periods in the morning, three in the afternoon and two evening sessions. That includes two to three Chinese sessions, a lesson with an international teacher, and three to four subject or activity classes.</p>
            </div>
          </details>
          <details>
            <summary><span>Can students interact with Maple Leaf students?</span><span className="immersion-faq-indicator" aria-hidden="true" /></summary>
            <div className="immersion-faq-answer">
              <p>Yes. Student buddy activities, collaborative learning and other opportunities for interaction may be included, subject to campus schedules and availability.</p>
            </div>
          </details>
          <details>
            <summary><span>Will language be a barrier during class immersion?</span><span className="immersion-faq-indicator" aria-hidden="true" /></summary>
            <div className="immersion-faq-answer">
              <p>For high school immersion, selected classes are taught in English.</p>
              <p>For primary and middle school students with little or no Chinese proficiency, we may recommend other program formats or specially arranged learning activities to ensure a more suitable experience.</p>
            </div>
          </details>
          <details>
            <summary><span>Will students be able to keep up with the classes?</span><span className="immersion-faq-indicator" aria-hidden="true" /></summary>
            <div className="immersion-faq-answer">
              <p>Students are normally placed with Maple Leaf students at a similar grade level. Teachers will observe their participation and learning needs during the program and may adjust classroom arrangements where appropriate.</p>
            </div>
          </details>
          <details>
            <summary><span>Where do students stay?</span><span className="immersion-faq-indicator" aria-hidden="true" /></summary>
            <div className="immersion-faq-answer">
              <p>Depending on the destination and program format, students may stay in Maple Leaf boarding facilities or carefully selected hotels.</p>
            </div>
          </details>
          <details>
            <summary><span>Can Chinese lessons be included?</span><span className="immersion-faq-indicator" aria-hidden="true" /></summary>
            <div className="immersion-faq-answer">
              <p>Yes. Chinese language classes, cultural workshops and practical language activities can be incorporated into the program according to the group’s learning goals and language level.</p>
            </div>
          </details>
          <details>
            <summary><span>Are meals and transportation included?</span><span className="immersion-faq-indicator" aria-hidden="true" /></summary>
            <div className="immersion-faq-answer">
              <p>Meals and local transportation can be included in the confirmed program package. Specific arrangements and inclusions will be clearly stated in the final proposal.</p>
            </div>
          </details>
          <details>
            <summary><span>Can our teachers accompany the students?</span><span className="immersion-faq-indicator" aria-hidden="true" /></summary>
            <div className="immersion-faq-answer">
              <p>Yes. School teachers are welcome to accompany their students throughout the program. We usually include one free teacher place for every 10 students, so a group of 30 students would normally have three. Teachers’ international flights, visas and travel insurance are not included. The final number of places is confirmed in your quotation.</p>
            </div>
          </details>
          <details>
            <summary><span>Do you provide visa support?</span><span className="immersion-faq-indicator" aria-hidden="true" /></summary>
            <div className="immersion-faq-answer">
              <p>Where applicable, we can provide supporting documents and general assistance for the China visa application process. Visa approval remains subject to the relevant authorities.</p>
            </div>
          </details>
          <details>
            <summary><span>What is the process for arranging a program?</span><span className="immersion-faq-indicator" aria-hidden="true" /></summary>
            <div className="immersion-faq-answer">
              <p>The typical process includes four steps:</p>
              <ol className="immersion-faq-steps">
                <li><strong>Program Planning &amp; Quotation</strong><span>Confirm the program concept, proposed itinerary, dates and quotation.</span></li>
                <li><strong>Resource Reservation</strong><span>Reserve the required Maple Leaf campus capacity and relevant local program resources.</span></li>
                <li><strong>Student Recruitment</strong><span>Launch student recruitment through the participating school or partner organization.</span></li>
                <li><strong>Final Confirmation &amp; Contract</strong><span>Confirm the final participant numbers, program arrangements and complete the formal agreement.</span></li>
              </ol>
              <p>Specific timelines may vary depending on the destination, school calendar and program requirements.</p>
            </div>
          </details>
        </div>
      </section>

      <OtherPrograms current="/programs/school-immersion/" />

      <section className="immersion-cta" id="school-immersion-inquiry">
        <Label>Build Your Program</Label>
        <h2>Bring Your Students into a Real Chinese School</h2>
        <p>Tell us your preferred dates, group size, student ages and learning goals. Our team will recommend a suitable campus and program format.</p>
        <a className="button-primary" href={enquiryMailto('Enquiry: School Immersion Program', 'School Immersion Program')}>Plan Your Program</a>
      </section>
      <Footer />
      <FloatingContactBar />
    </>
  )
}

function TravelToChinaProgramPage() {
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null)
  const travelEnquiry = enquiryMailto('Enquiry: Travel to China Program', 'Travel to China Program')
  const culturalPastProgramVideos = ['adBls5ptIig', 'y8WWlZy3lp0', '0DL9qcthl3E']

  useEffect(() => {
    if (!activeVideoId) return
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveVideoId(null)
    }
    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [activeVideoId])

  return (
    <>
      <Nav />
      <section className="immersion-hero cultural-hero">
        <picture><source media="(max-width: 720px)" srcSet="/images/travel-to-china/BJ2A0683-portrait.webp" /><img className="immersion-hero-image" src="/images/travel-to-china/BJ2A0683.webp" fetchPriority="high" alt="Student wearing traditional Chinese ethnic clothing in a garden" /></picture>
        <div className="immersion-hero-shade" />
        <div className="immersion-hero-copy">
          <Label>China School Trips for International Schools</Label>
          <h1><span>Discover China.</span> <span>Learn by Experience.</span></h1>
          <p>Educational tours of China for school groups in Grades 3–12: history, heritage, food, arts and hands-on cultural experiences over 5–10 days.</p>
          <div className="hero-actions"><a className="button-primary" href="#overview">Explore the Journey</a><a className="button-secondary" href={travelEnquiry}>Plan Your Program</a></div>
        </div>
      </section>

      <ProgramFacts facts={travelFacts} id="overview" />

      <section className="immersion-highlights"><div className="immersion-section-heading"><Label>Program Highlights</Label><h2>Why Schools Choose This Program</h2></div><div className="immersion-highlight-grid">
        {culturalHighlights.map(([title, text], index) => <article key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{text}</p></article>)}
      </div></section>

      <SampleSchedule
        label="Sample Itinerary"
        title="Seven Days in China"
        intro="A sample route through Beijing, Xi’an and Shanghai. Every itinerary is built around your school’s dates, interests and learning goals."
        items={travelSampleItinerary}
      />

      <section className="immersion-locations"><div className="immersion-section-heading"><Label>Featured Destinations</Label><h2>Choose Your China</h2><p>Build a focused single-city experience or connect several destinations to compare China’s diverse regional cultures.</p></div><div className="immersion-location-grid">
        {culturalDestinations.map((location) => <article key={location.name}>{location.images ? <div className="cultural-destination-split">{location.images.map((image, index) => <img loading="lazy" decoding="async" src={image} srcSet={srcSetFor(image)} sizes="(max-width: 480px) 40vw, 25vw" alt={index === 0 ? 'Chengdu traditional street' : 'Chongqing skyline and river bridge'} key={image} />)}</div> : <img loading="lazy" decoding="async" src={location.image} srcSet={srcSetFor(location.image)} sizes="(max-width: 480px) 80vw, 50vw" alt={`${location.name} cultural destination`} style={{ objectPosition: location.imagePosition }} />}<h3>{location.name}</h3><p className="immersion-location-levels">{location.levels}</p><p className="immersion-location-focus">{location.focus}</p><p>{location.description}</p></article>)}
      </div><p className="swipe-hint" aria-hidden="true">Swipe to see all {culturalDestinations.length} destinations</p><div className="immersion-location-footer"><a className="button-primary" href="/#locations">Explore Destinations</a><p>Destination availability and specific experiences may vary by season, group profile and local arrangements.</p></div></section>

      <section className="immersion-included cultural-included"><div className="immersion-support-intro"><Label>What’s Included</Label><h2>Supported from Arrival to Departure</h2><p>Our team brings each cultural journey together with student-ready logistics, trusted local partners and attentive on-the-ground coordination.</p></div><div className="immersion-support-main-image"><img loading="lazy" decoding="async" src={asset('city-hong-kong.webp')} alt="A Chinese cultural travel destination" /></div><div className="immersion-support-list"><p>Program support may include:</p><ul>{culturalSupportItems.map((item) => <li key={item}>{item}</li>)}</ul></div><p className="immersion-support-note">Final inclusions, accommodation, meals, transportation and supervision arrangements will be confirmed in the tailored proposal.</p></section>

      <section className="immersion-day immersion-past-programs">
        <div className="immersion-section-heading"><Label>Past Programs</Label><h2>Previous Student Experiences</h2></div>
        <PastVideoCards ids={culturalPastProgramVideos} onPlay={(id) => setActiveVideoId(id)} />
      </section>

      {activeVideoId && (
        <div className="immersion-video-modal" role="dialog" aria-modal="true" aria-label="YouTube video player" onClick={() => setActiveVideoId(null)}>
          <div className="immersion-video-modal-inner" onClick={(event) => event.stopPropagation()}>
            <button className="immersion-video-close" type="button" aria-label="Close video" onClick={() => setActiveVideoId(null)}>×</button>
            <div className="immersion-video-embed"><iframe src={`https://www.youtube-nocookie.com/embed/${activeVideoId}?autoplay=1&rel=0`} title="Past program video" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen /></div>
          </div>
        </div>
      )}

      <section className="immersion-faq"><div className="immersion-section-heading"><Label>FAQ</Label><h2>Frequently Asked Questions</h2></div><div className="immersion-faq-list">
        <details><summary><span>Who are your China study travel programs designed for?</span><span className="immersion-faq-indicator" aria-hidden="true" /></summary><div className="immersion-faq-answer"><p>Our programs are designed for international schools, K–12 schools, educational institutions, and student groups seeking meaningful educational experiences in China.</p></div></details>
        <details><summary><span>Can the program be customized for our school?</span><span className="immersion-faq-indicator" aria-hidden="true" /></summary><div className="immersion-faq-answer"><p>Yes. Programs can be tailored to your school’s curriculum, grade level, learning objectives, interests, group size, preferred destinations and travel dates.</p></div></details>
        <details><summary><span>What does the price include?</span><span className="immersion-faq-indicator" aria-hidden="true" /></summary><div className="immersion-faq-answer"><p>Quotations are per student. A group quotation covers the program and activities, accommodation, daily meals, local transport within China, entrance tickets, guides and Maple Leaf staff. International flights, visas and travel insurance are arranged by the school and quoted separately.</p><p>For what affects the price, see <a className="text-link" href="/guides/plan-a-china-school-trip/">How to Plan a School Trip to China</a>.</p></div></details>
        <details><summary><span>Can our teachers accompany the students?</span><span className="immersion-faq-indicator" aria-hidden="true" /></summary><div className="immersion-faq-answer"><p>Yes. School teachers are welcome to accompany their students and support student supervision and group management throughout the program. We usually include one free teacher place for every 10 students, so a group of 30 students would normally have three. Teachers’ international flights, visas and travel insurance are not included. The final number of places is confirmed in your quotation.</p></div></details>
        <details><summary><span>Do students need a visa for China?</span><span className="immersion-faq-indicator" aria-hidden="true" /></summary><div className="immersion-faq-answer"><p>It depends on each student’s passport and the purpose of the visit. Many nationalities can currently enter China without a visa for short visits, but the rules change and some arrangements do not cover study. Check with the Chinese embassy or visa center in your country before booking flights. Where a visa is needed, we can provide supporting documents.</p></div></details>
        <details><summary><span>Can you arrange halal or vegetarian meals?</span><span className="immersion-faq-indicator" aria-hidden="true" /></summary><div className="immersion-faq-answer"><p>Tell us before you confirm the trip. Halal options are available on request, and we will check what each campus, hotel and restaurant can offer for your group, including vegetarian meals and allergies.</p></div></details>
        <details><summary><span>How far in advance should we plan our trip?</span><span className="immersion-faq-indicator" aria-hidden="true" /></summary><div className="immersion-faq-answer"><p>We generally recommend starting the planning process at least 3 months in advance, especially for programs involving Maple Leaf campus resources, customized activities and accommodation arrangements.</p></div></details>
        <details><summary><span>How are international flights and travel insurance arranged?</span><span className="immersion-faq-indicator" aria-hidden="true" /></summary><div className="immersion-faq-answer"><p>For school groups, we generally recommend that the school arrange round-trip international flights as a group, as well as travel medical insurance for participating students and teachers. Our team can coordinate the local program arrangements in China accordingly.</p></div></details>
        <details><summary><span>What is the process for arranging a program?</span><span className="immersion-faq-indicator" aria-hidden="true" /></summary><div className="immersion-faq-answer">
          <p>The typical process includes four steps:</p>
          <ol className="immersion-faq-steps">
            <li><strong>Program Planning &amp; Quotation</strong><span>Confirm the program concept, proposed itinerary and quotation.</span></li>
            <li><strong>Resource Reservation</strong><span>Secure the required Maple Leaf campus capacity and relevant local program resources.</span></li>
            <li><strong>Student Recruitment</strong><span>Launch student recruitment through the participating school or partner organization.</span></li>
            <li><strong>Final Confirmation &amp; Contract</strong><span>Confirm the final number of participants, finalize program arrangements and complete the formal agreement.</span></li>
          </ol>
        </div></details>
      </div></section>

      <OtherPrograms current="/programs/travel-to-china/" />

      <section className="immersion-cta cultural-cta"><Label>Build Your Journey</Label><h2>Bring Chinese Culture to Life for Your Students</h2><p>Tell us your preferred dates, group size, student ages and learning goals. Our team will design a meaningful cultural journey through China.</p><a className="button-primary" href={travelEnquiry}>Plan Your Program</a></section>
      <Footer />
      <FloatingContactBar />
    </>
  )
}


// path is given when the build renders a page to HTML (src/entry-server.tsx).
function App({ path }: { path?: string }) {
  const currentPath = (path ?? window.location.pathname).replace(/\/$/, '') || '/'
  const isAccommodationPage = currentPath === '/services/accommodation'
  const isChineseLanguagePage = currentPath === '/programs/chinese-language'
  const isSchoolImmersionPage = currentPath === '/programs/school-immersion'
  const isTravelToChinaProgramPage =
    currentPath === '/programs/travel-to-china' || currentPath === '/programs/chinese-cultural-discovery'
  const isHomePage = currentPath === '/' || currentPath === '/index.html'

  useEffect(() => {
    const target = decodeURIComponent(window.location.hash.slice(1))
    if (!target) return
    const reveal = () => document.getElementById(target)?.scrollIntoView({ behavior: 'instant' })
    reveal()
    if (document.readyState === 'complete') return
    window.addEventListener('load', reveal, { once: true })
    return () => window.removeEventListener('load', reveal)
  }, [])

  return (
    <main className={isSchoolImmersionPage ? 'site-page school-immersion-page' : 'site-page'}>
      <MotionSystem />
      {currentPath === '/past-programs' ? (
        <>
          <Nav />
          <PastProgramsPage
            facts={<ProgramFacts facts={pastFacts} />}
            programs={<OtherPrograms label="Programs" title="Find a Program for Your Students" />}
          />
          <Footer />
          <FloatingContactBar />
        </>
      ) : isAccommodationPage ? (
        <>
          <Nav />
          <AccommodationPage />
          <Footer />
          <FloatingContactBar />
        </>
      ) : currentPath === '/guides/plan-a-china-school-trip' ? (
        <>
          <Nav />
          <PlanTripGuidePage />
          <Footer />
          <FloatingContactBar />
          <FaqSchema selector=".immersion-faq-list" />
        </>
      ) : isChineseLanguagePage ? (
        <>
          <ChineseLanguageProgramsPage />
          <FaqSchema selector=".language-faq-list" />
        </>
      ) : isTravelToChinaProgramPage ? (
        <>
          <TravelToChinaProgramPage />
          <FaqSchema selector=".immersion-faq-list" />
        </>
      ) : isSchoolImmersionPage ? (
        <>
          <SchoolImmersionProgramsPage />
          <FaqSchema selector=".immersion-faq-list" />
        </>
      ) : !isHomePage ? (
        <>
          <Nav />
          <NotFoundPage />
          <Footer />
        </>
      ) : (
        <>
          <GlobeIntro />
          <Nav />
          <Hero />
          <StatsSection />
          <SummerSchoolFeature />
          <ProgramMoments />
          <Programs />
          <ProgramVideo />
          <PastProgramCarousel />
          <ChooseCity />
          <Trust />
          <JourneyMap />
          <Testimonials />
          <Cta />
          <Footer />
          <FloatingContactBar />
        </>
      )}
    </main>
  )
}

export default App
