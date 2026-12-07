import { useEffect, useState } from 'react'


const BASE = import.meta.env.BASE_URL

// rendered with .map() + key={course.id} in <Content> (renderCard) and <PeekCarousel>.
// eslint-disable-next-line react-refresh/only-export-components
export const courses = [
  {
    "id": 1,
    "pic": "Pic1.png",
    "tag": "Learning Path",
    "title": "PamiNOW: Basic Filipino Sign Language (FSL) Lesson",
    "logo": "DAMOR.png",
    "by": "DAMOR",
    "text": "A series of short video lessons that equip people with basic skills in Filipino Sign Language...",
    "detail": {
      "title": "PamiNOW | Basic FSL Series",
      "by": "DAMOR",
      "time": "30m",
      "start": "https://sites.google.com/ustp.edu.ph/damor/basic-fsl-series",
      "text": "PamiNOW: Basic Filipino Sign Language (FSL) Lesson is series of short video lessons that aims to equip people with basic skills and knowledge in Filipino Sign Language. In partnership with the Deaf Association of Misamis Oriental (DAMOR), we aim to bring awareness and inclusion to the community. This program aims to educate the hearing community about the Local Deaf Community in Cagayan de Oro City through free 1-2-minute video lessons. This consists of bite-sized Filipino Sign Language Lessons uploaded every week on Tuesdays and Thursdays in the SSGC Facebook Page."
    }
  },
  {
    "id": 2,
    "pic": "Pic2.png",
    "tag": "Advanced Level Course",
    "title": "Diploma in Basics of American Sign Language",
    "logo": "AbleLingo.png",
    "by": "Able Lingo ASL",
    "text": "In this course on sign language basics, we develop a concrete understanding of the building blocks...",
    "detail": {
      "title": "Diploma in Basics of American Sign Language",
      "by": "Able Lingo ASL",
      "time": "3-4h",
      "start": "#",
      "text": "In this course on sign language basics, we develop a concrete understanding of the building blocks of American Sign Language (ASL). If you are new to ASL, this course will provide you with the essential features and gestures crucial for meaningful conversations via sign language."
    }
  },
  {
    "id": 3,
    "pic": "Pic3.png",
    "tag": "Beginner Level Course",
    "title": "Deaf Awareness - Tips and Concepts",
    "logo": "Edukators.png",
    "by": "Edukators London",
    "text": "Understanding how to work with deaf people boosts diversity, equity and inclusion (DEI)...",
    "detail": {
      "title": "Deaf Awareness - Tips and Concepts",
      "by": "Edukators London Ltd.",
      "time": "1.5-3h",
      "start": "#",
      "text": "Understanding how to work with deaf people boosts diversity, equity and inclusion (DEI). This course increases your understanding of the deaf community and the challenges its members face. We explore deaf culture and modes of communication to help you provide a positive perspective on deafness."
    }
  },
  {
    "id": 4,
    "pic": "Pic4.png",
    "tag": "Intermediate Level Course",
    "title": "American Sign Language - Fundamental Concepts",
    "logo": "MontessoriPro.png",
    "by": "Montessori Pro",
    "text": "Have you ever wanted to learn American Sign Language? This course covers the basics of ASL...",
    "detail": {
      "title": "American Sign Language - Fundamental Concepts",
      "by": "Montessori Pro",
      "time": "1.5-3h",
      "start": "#",
      "text": "Have you ever wanted to learn American Sign Language? This course covers the basics of ASL and is suitable for those who wish to become an ASL interpreter, communicate with other ASL users or simply learn more about deaf culture and the community behind it."
    }
  },
  {
    "id": 5,
    "pic": "Pic5.png",
    "tag": "Course",
    "title": "GG Learns FSL: Emergency Phrases",
    "logo": "GG.png",
    "by": "GrafikGiraffe",
    "text": "Learning Emergency Phrases in Filipino Sign Language (FSL) is crucial for effective communication during critical events like disasters...",
    "detail": {
      "title": "GG Learns FSL: Emergency Phrases",
      "by": "GrafikGiraffe",
      "time": "",
      "start": "#",
      "text": "Learning Emergency Phrases in Filipino Sign Language (FSL) is crucial for effective communication during critical events like earthquakes and other disasters. These phrases empower Deaf individuals to convey urgent needs and receive vital information, bridging a critical communication gap in emergencies."
    }
  },
  {
    "id": 6,
    "pic": "Pic6.png",
    "tag": "Course",
    "title": "GG Learns FSL: Greetings and Basic Communication",
    "logo": "GG.png",
    "by": "GrafikGiraffe",
    "text": "Working with our current group of interns is teaching us the importance of learning sign language...",
    "detail": {
      "title": "GG Learns FSL: Greetings and Basic Communication",
      "by": "GrafikGiraffe",
      "time": "",
      "start": "#",
      "text": "Working with our current group of interns is teaching us the importance of learning sign language and we are very excited to share with you what we've learned so far. Here's the first episode of our 4-part series GG Learns FSL (Filipino Sign Language)! Here we learn the basic greetings and communication for the FSL!"
    }
  },
  {
    "id": 7,
    "pic": "Pic7.png",
    "tag": "Course",
    "title": "ASL Online Courses",
    "logo": "GU.png",
    "by": "Gallaudet",
    "text": "Gallaudet University's ASL Connect program provides a diverse range of online ASL courses...",
    "detail": {
      "title": "ASL Online Courses",
      "by": "Gallaudet",
      "time": "",
      "start": "#",
      "text": "Gallaudet University's ASL Connect program provides a diverse range of online ASL courses, from beginner (ASL 1) to advanced levels, designed for personal enrichment or professional growth. These flexible, self-paced courses include structured deadlines and vital virtual language sessions with instructors for real-time feedback."
    }
  },
  {
    "id": 8,
    "pic": "Pic8.png",
    "tag": "Course",
    "title": "ASL 1 - Unit 1 Sample",
    "logo": "StartASL.png",
    "by": "StartASL",
    "text": "A free sample unit from the ASL 1 course, starting with the most basic signs...",
    "detail": {
      "title": "ASL 1 - Unit 1 Sample",
      "by": "StartASL",
      "time": "10m",
      "start": "#",
      "text": "In this free sign language unit sample from our comprehensive ASL 1 course, you'll dive directly into the fundamentals of American Sign Language. This introductory module is meticulously designed to provide a foundational understanding, beginning with the most basic signs essential for everyday communication."
    }
  },
  {
    "id": 9,
    "pic": "Pic9.png",
    "tag": "Learning Path",
    "title": "American Deaf Culture",
    "logo": "coursera logo.png",
    "by": "Coursera",
    "text": "A six-week course giving a historical overview of the American Deaf community and its culture...",
    "detail": {
      "title": "American Deaf Culture",
      "by": "Coursera",
      "time": "5h 30m",
      "start": "#",
      "text": "This is a six-week course providing a historical overview of the American Deaf community and its evolving culture. Theoretical frameworks from sociology are explored. Deafness as a culture and not a disability is explained as participants are guided into the world of Deaf culture."
    }
  },
  {
    "id": 10,
    "pic": "Pic10.png",
    "tag": "Course",
    "title": "Filipino Sign Language (Range of Emotions and Adjectives)",
    "logo": "Hana Mac.png",
    "by": "Hana Mac",
    "text": "Learn different kinds of emotions and adjectives in Filipino Sign Language!",
    "detail": {
      "title": "Filipino Sign Language (Range of Emotions and Adjectives)",
      "by": "Hana Mac",
      "time": "4m 5s",
      "start": "#",
      "text": "A Filipino Sign Language course where you can learn different kinds of emotions and adjectives!"
    }
  },
  {
    "id": 11,
    "pic": "Pic11.png",
    "tag": "Course",
    "title": "FSL | 5 PARAMETERS OF FILIPINO SIGN LANGUAGE",
    "logo": "Easy Sign Language.png",
    "by": "Easy Sign Language",
    "text": "The 5 parameters: handshapes, palm orientation, location, movement and non-manual signals...",
    "detail": {
      "title": "FSL | 5 PARAMETERS OF FILIPINO SIGN LANGUAGE",
      "by": "Easy Sign Language",
      "time": "",
      "start": "#",
      "text": "The Parameters of FSL: 1. Handshapes, 2. Palm Orientation, 3. Location neutral to your body, 4. Movement, 5. Gestures or Non-Manual Signal! Here are more videos to learn Filipino Sign Language."
    }
  },
  {
    "id": 12,
    "pic": "Pic12.png",
    "tag": "Course",
    "title": "FILIPINO SIGN LANGUAGE TUTORIAL",
    "logo": "Rai Zason.png",
    "by": "Rai Zason",
    "text": "A tutorial with some key words in Filipino Sign Language...",
    "detail": {
      "title": "FILIPINO SIGN LANGUAGE TUTORIAL",
      "by": "Rai Zason",
      "time": "",
      "start": "#",
      "text": "Filipino people should be respectful of any language, here is a tutorial with some key words in FILIPINO SIGN LANGUAGE! is regional and distinct in Luzon, Visaya and Mindanao."
    }
  }
]


// array of objects. The category tabs are rendered from this with .map() in <CourseTabs>.
const tabs = [
  {
    "id": "popular",
    "label": "Popular",
    "courseIds": [
      2,
      3,
      4,
      5,
      6,
      7
    ]
  },
  {
    "id": "asl",
    "label": "ASL",
    "courseIds": [
      2,
      3,
      4,
      7,
      8,
      9
    ]
  },
  {
    "id": "fsl",
    "label": "FSL",
    "courseIds": [
      1,
      5,
      6,
      10,
      11,
      12
    ]
  },
  {
    "id": "saved",
    "label": "Saved",
    "courseIds": []
  }
]

// Hero carousel slides
//array of objects. Rendered with .map() + key={slide.id} in <Hero>.
const heroSlides = [
  {
    "id": 1,
    "courseId": 1,
    "pic": "Pic1.png",
    "meta": "Learning Path | 30m |",
    "line1": "The Basics\nPamiNOW |",
    "line2": "Basic FSL Series"
  },
  {
    "id": 2,
    "courseId": 2,
    "pic": "Pic2.png",
    "meta": "Advanced Level Course | 3-4h |",
    "line1": "Diploma in Basics of",
    "line2": "American Sign Language"
  },
  {
    "id": 3,
    "courseId": 3,
    "pic": "Pic3.png",
    "meta": "Beginner Level Course | 1.5-3h |",
    "line1": "Deaf Awareness -",
    "line2": "Tips and Concepts"
  },
  {
    "id": 4,
    "courseId": 4,
    "pic": "Pic4.png",
    "meta": "Intermediate Level Course | 1.5-3h |",
    "line1": "American Sign Language -",
    "line2": "Fundamental Concepts"
  },
  {
    "id": 5,
    "courseId": 8,
    "pic": "Pic8.png",
    "meta": "Course | 10m |",
    "line1": "ASL 1 -",
    "line2": "Unit 1 Sample"
  },
  {
    "id": 6,
    "courseId": 9,
    "pic": "Pic9.png",
    "meta": "Learning Path | 5h 30m |",
    "line1": "American",
    "line2": "Deaf Culture"
  }
]

// Recommended thumbnails on the hero
// array of objects. Rendered with .map() + key={item.id} in <Recommended>.
const recommended = [
  {
    "id": 1,
    "pic": "1.png",
    "alt": "PamiNOW: Basic FSL Lesson"
  },
  {
    "id": 2,
    "pic": "2.png",
    "alt": "Diploma in Basics of ASL"
  },
  {
    "id": 3,
    "pic": "3.png",
    "alt": "Deaf Awareness - Tips and Concepts"
  },
  {
    "id": 4,
    "pic": "4.png",
    "alt": "ASL - Fundamental Concepts"
  },
  {
    "id": 5,
    "pic": "8.png",
    "alt": "ASL 1 - Unit 1 Sample"
  },
  {
    "id": 6,
    "pic": "9.png",
    "alt": "American Deaf Culture"
  }
]

// ===== COMPONENTS =====

// --- PeekCarousel: course cards carousel (with the cards-per-view hook) ---

const computeItemsPerView = () => {
  if (window.matchMedia('(min-width: 1024px)').matches) return 3
  if (window.matchMedia('(min-width: 768px)').matches) return 2
  return 1
}

function useItemsPerView() {
  // useState: how many cards fit on screen (1 / 2 / 3). Updates when the window is resized.
  const [count, setCount] = useState(computeItemsPerView)

  useEffect(() => {
    const queries = [window.matchMedia('(min-width: 768px)'), window.matchMedia('(min-width: 1024px)')]
    const update = () => setCount(computeItemsPerView())
    queries.forEach((q) => q.addEventListener('change', update))
    return () => queries.forEach((q) => q.removeEventListener('change', update))
  }, [])

  return count
}

const GAP = 16
const PEEK = 48

function PeekCarousel({ items, renderItem }) {
  const perView = useItemsPerView()
  // useState: which card the carousel is on (the ❮ ❯ arrows change it).
  const [index, setIndex] = useState(0)

  const maxIndex = Math.max(0, items.length - perView)
  const current = Math.min(index, maxIndex)
  const itemWidth = `calc((100% - ${PEEK}px - ${GAP * (perView - 1)}px) / ${perView})`

  const arrow =
    'flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-slate-300 bg-white text-lg transition enabled:hover:bg-jelly-light/50 disabled:cursor-not-allowed disabled:opacity-30'

  return (
    <div>
      <div className="mb-5 flex justify-end gap-2">
        <button
          type="button"
          aria-label="Previous"
          disabled={current === 0}
          onClick={() => setIndex(current - 1)}
          className={arrow}
        >
          ❮
        </button>
        <button
          type="button"
          aria-label="Next"
          disabled={current >= maxIndex}
          onClick={() => setIndex(current + 1)}
          className={arrow}
        >
          ❯
        </button>
      </div>

      <div className="overflow-hidden">
        <div
          className="flex transition-transform duration-500"
          style={{
            gap: GAP,
            transform: `translateX(calc(${current} * (${itemWidth} + ${GAP}px) * -1))`,
          }}
        >
          {/* .map(): one slot per course card, with a unique key={item.id} */}
          {items.map((item) => (
            <div key={item.id} className="shrink-0" style={{ width: itemWidth }}>
              {renderItem(item)}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// --- Hero: auto-advancing slideshow ---
const SLIDE_MS = 3000


function Hero({ slides, current, onChange, onSeeMore }) {

  useEffect(() => {
    const timer = setInterval(() => {
      if (!document.hidden) onChange((current + 1) % slides.length)
    }, SLIDE_MS)
    return () => clearInterval(timer)
  }, [current, slides.length, onChange])

  return (
    <section id="home" className="relative h-screen overflow-hidden bg-black">
      {/*
         .map() over heroSlides with a unique key={slide.id}.
        `current` and `onChange` are props from <Home>: LIFTING STATE UP (the slide state lives in the parent).
      */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-700 ${
            index === current ? 'opacity-100' : 'pointer-events-none opacity-0'
          }`}
        >
          <img src={`${BASE}Pictures/${slide.pic}`} alt="" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-black/50" />
          <div className="absolute inset-0 flex flex-col justify-center px-6 text-white lg:pl-24">
            <div className="w-full lg:w-1/2">
              <p className="mb-1 text-xl font-bold">{slide.meta}</p>
              <h2 className="whitespace-pre-line text-3xl font-bold md:text-5xl">{slide.line1}</h2>
              <h2 className="text-3xl font-bold text-jelly-light md:text-5xl">{slide.line2}</h2>
              <button
                type="button"
                onClick={() => onSeeMore(slide.courseId)}
                className="mt-4 cursor-pointer bg-white px-7 py-2 font-semibold text-black transition hover:bg-jelly-light"
              >
                SEE MORE
              </button>
            </div>
          </div>
        </div>
      ))}
    </section>
  )
}

// --- Recommended: thumbnails over the hero ---
const REC_GAP = 16
const REC_PEEK = 48
const REC_PER_VIEW = 2

function Recommended({ items, activeSlide, onSelect }) {
  const total = items.length
  const maxIndex = Math.max(0, total - REC_PER_VIEW)
  const offset = Math.min(activeSlide, maxIndex)
  const itemWidth = `calc((100% - ${REC_PEEK}px - ${REC_GAP * (REC_PER_VIEW - 1)}px) / ${REC_PER_VIEW})`

  return (
    <div className="absolute bottom-0 right-0 z-10 hidden w-1/2 p-7 md:block">
      <div className="mb-3 flex items-center justify-between">
        <h5 className="font-bold text-white">Recommended</h5>
        <div className="flex gap-1 text-white">
          <button
            type="button"
            aria-label="Previous slide"
            onClick={() => onSelect((activeSlide - 1 + total) % total)}
            className="cursor-pointer px-2 hover:text-jelly-light"
          >
            ❮
          </button>
          <button
            type="button"
            aria-label="Next slide"
            onClick={() => onSelect((activeSlide + 1) % total)}
            className="cursor-pointer px-2 hover:text-jelly-light"
          >
            ❯
          </button>
        </div>
      </div>

      <div className="overflow-hidden">
        <div
          className="flex transition-transform duration-500"
          style={{
            gap: REC_GAP,
            transform: `translateX(calc(${offset} * (${itemWidth} + ${REC_GAP}px) * -1))`,
          }}
        >

          {items.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelect(index)}
              className={`shrink-0 cursor-pointer overflow-hidden rounded-2xl border-2 border-white transition ${
                index === activeSlide ? 'ring-4 ring-jelly-light' : 'opacity-90 hover:opacity-100'
              }`}
              style={{ width: itemWidth }}
            >
              <img src={`${BASE}Pictures/${item.pic}`} alt={item.alt} className="block w-full" />
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

// --- SearchBar: controlled input ---
// Controlled input: value lives in App, SearchBar just reports changes.
function SearchBar({ value, onChange }) {
  return (
    <form onSubmit={(e) => e.preventDefault()} className="w-full">
      <div className="flex overflow-hidden rounded-xl shadow-sm">
        <span className="flex items-center bg-jelly-navy px-4 text-white">
          <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
            <circle cx="10.5" cy="10.5" r="7" stroke="currentColor" strokeWidth="2.2" />
            <path d="M16 16L21 21" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
        </span>

        <input
          type="text"
          name="searchbar"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Search or ask anything..."
          autoComplete="off"
          className="w-full bg-white px-4 py-3 text-lg outline-none"
        />
      </div>
    </form>
  )
}

// --- CourseTabs: Popular / ASL / FSL / Saved ---

function CourseTabs({ tabs, activeTab, onChange, savedCount }) {
  return (
    <ul role="tablist" className="flex gap-1 font-bold">

      {tabs.map((tab) => {
        const active = tab.id === activeTab
        return (
          <li key={tab.id}>
            <button
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onChange(tab.id)}
              className={`-mb-px cursor-pointer rounded-t-lg border border-b-0 px-5 py-2 transition md:px-7 ${
                active
                  ? 'border-slate-300 bg-white text-jelly-navy'
                  : 'border-transparent text-slate-600 hover:text-jelly-navy'
              }`}
            >
              {tab.label}
              {tab.id === 'saved' && savedCount > 0 && (
                <span className="ml-2 rounded-full bg-rose-500 px-2 py-0.5 text-xs text-white">
                  {savedCount}
                </span>
              )}
            </button>
          </li>
        )
      })}
    </ul>
  )
}

// --- CourseCard: one course (props with destructuring) ---
function CourseCard({ course, bookmarked, onToggleBookmark, onSeeMore }) {
  const { id, pic, tag, title, text, logo, by } = course

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-lg">
      <div className="relative p-3">
        <img
          src={`${BASE}Pictures/${pic}`}
          alt={title}
          className="aspect-video w-full rounded-2xl object-cover"
        />
        <span className="absolute left-6 top-6 rounded-full bg-white px-3 py-1 text-xs font-semibold uppercase text-jelly-navy">
          {tag}
        </span>
        <button
          type="button"
          onClick={() => onToggleBookmark(id)}
          aria-pressed={bookmarked}
          aria-label={bookmarked ? `Remove ${title} from saved` : `Save ${title}`}
          className="absolute right-6 top-6 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white text-lg shadow transition hover:scale-110"
        >
          <span className={bookmarked ? 'text-rose-500' : 'text-slate-400'}>
            {bookmarked ? '♥' : '♡'}
          </span>
        </button>
      </div>

      <div className="flex-1 px-6">
        <h3 className="mb-2 text-lg font-bold">{title}</h3>
        <p className="text-slate-500">{text}</p>
      </div>

      <div className="flex items-center justify-between gap-3 px-6 py-4">
        <div className="flex items-center">
          <img
            src={`${BASE}Pictures/${logo}`}
            alt={by}
            width="35"
            height="35"
            className="mr-3 h-8.75 w-8.75 rounded-full border-2 border-white object-cover shadow-sm"
          />
          <div className="leading-tight">
            <div className="text-sm font-semibold">{by}</div>
            <div className="text-sm text-slate-500">Course Publisher</div>
          </div>
        </div>
        <button
          type="button"
          onClick={() => onSeeMore(course)}
          className="cursor-pointer rounded-full bg-jelly-navy px-5 py-1.5 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          See More
        </button>
      </div>
    </article>
  )
}

function Content({ user, activeTab, onTabChange, onOpenCourse }) {
  // useState: LIVE SEARCH text. Typing in <SearchBar> updates it and the course list filters instantly.
  const [query, setQuery] = useState('')
  // useState: LIKE / BOOKMARK TOGGLE. Holds the ids of saved courses (the heart on each card).
  const [bookmarks, setBookmarks] = useState([])

  const toggleBookmark = (id) =>
    setBookmarks((prev) => (prev.includes(id) ? prev.filter((b) => b !== id) : [...prev, id]))

  const searching = query.trim() !== ''
  let visibleCourses
  if (searching) {
    const q = query.trim().toLowerCase()
    //  LIVE SEARCH / FILTER: keep only courses whose title, publisher, tag or text match what was typed.
    visibleCourses = courses.filter((c) =>
      [c.title, c.by, c.tag, c.text].some((field) => field.toLowerCase().includes(q)),
    )
  } else if (activeTab === 'saved') {
    visibleCourses = courses.filter((c) => bookmarks.includes(c.id))
  } else {
    const ids = tabs.find((t) => t.id === activeTab).courseIds
    //  CATEGORY TAB FILTER: show only the courses that belong to the active tab (Popular / ASL / FSL).
    visibleCourses = ids.map((id) => courses.find((c) => c.id === id))
  }

  const renderCard = (course) => (
    <CourseCard
      key={course.id}
      course={course}
      bookmarked={bookmarks.includes(course.id)}
      onToggleBookmark={toggleBookmark}
      onSeeMore={onOpenCourse}
    />
  )

  const firstName = user ? user.fullName.trim().split(' ')[0] : 'User'

  return (
    <main id="courses" className="bg-[url('/Pictures/Background.png')] bg-cover bg-center py-12">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-7 flex flex-col items-start gap-5 md:flex-row md:items-center">
          <div>
            <h1 className="text-3xl font-bold">Hello, {firstName}</h1>
            <p className="text-xl">Let&apos;s start learning!</p>
          </div>
          <div className="w-full flex-1">
            <SearchBar value={query} onChange={setQuery} />
          </div>
          <img src={`${BASE}Pictures/Jellyfish.png`} alt="" height="90" className="hidden h-22.5 md:block" />
        </div>

        <h2 className="mb-5 text-xl font-bold">Our Courses</h2>

        {searching ? (
          <>
            <p className="mb-4 text-slate-700">
              {visibleCourses.length} result{visibleCourses.length === 1 ? '' : 's'} for &ldquo;
              {query.trim()}&rdquo;
            </p>
            {visibleCourses.length === 0 ? (
              <p className="py-10 text-center text-slate-600">No courses match your search.</p>
            ) : (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {/*  .map(): renders the filtered course list; renderCard gives every <CourseCard> a unique key={course.id} */}
                {visibleCourses.map(renderCard)}
              </div>
            )}
          </>
        ) : (
          <div>
            <CourseTabs
              tabs={tabs}
              activeTab={activeTab}
              onChange={onTabChange}
              savedCount={bookmarks.length}
            />
            <div className="rounded-b-3xl rounded-tr-3xl border border-slate-300 bg-white p-7">
              {visibleCourses.length === 0 ? (
                <p className="py-10 text-center text-slate-600">
                  Nothing saved yet. Tap the heart on a course to save it.
                </p>
              ) : (
                <PeekCarousel key={activeTab} items={visibleCourses} renderItem={renderCard} />
              )}
            </div>
          </div>
        )}
      </div>
    </main>
  )
}

// ===== HOME PAGE =====
function Home({ user, onOpenCourse }) {
  // lifted state: Hero and Recommended share the current slide

  const [slide, setSlide] = useState(0)
  // LIFTING STATE UP: `activeTab` lives in <Home>. <CourseTabs> changes it and <Content> reads it.
  const [activeTab, setActiveTab] = useState('popular')

  // the hero's SEE MORE only knows the course id, so look the course up
  const openById = (id) => onOpenCourse(courses.find((c) => c.id === id))

  return (
    <>
      <div className="relative">
        <Hero slides={heroSlides} current={slide} onChange={setSlide} onSeeMore={openById} />
        <Recommended items={recommended} activeSlide={slide} onSelect={setSlide} />
      </div>
      <Content
        user={user}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onOpenCourse={onOpenCourse}
      />
      <footer className="bg-jelly-navy py-3 text-center text-white">
        <p className="mb-0">3CSS © 2025</p>
      </footer>
    </>
  )
}

export default Home