
const BASE = import.meta.env.BASE_URL


function Course({ course, user, onRequireLogin }) {
  const base = course
  const detail = course.detail

  const progress = 0
  const hasLink = detail.start !== '#'

  const handleStart = (e) => {
    if (!user) {
      e.preventDefault()
      onRequireLogin()
      return
    }
    if (!hasLink) e.preventDefault()
  }

  return (
    <div className="bg-white">
      {/* Hero */}
      <div className="relative">
        <img
          src={`${BASE}Pictures/${base.pic}`}
          alt={detail.title}
          className="block h-[55vh] w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/25" />
        <div className="absolute bottom-0 left-0 w-full p-7 text-white lg:p-12">
          <span className="mb-3 inline-block rounded-full bg-white px-5 py-1 text-lg font-semibold uppercase text-jelly-navy">
            {base.tag}
          </span>
          <h1 className="text-3xl font-bold md:text-5xl">{detail.title}</h1>
        </div>
      </div>

      {/* Progress band */}
      <div className="bg-jelly-navy py-5 text-white">
        <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 md:gap-7">
          <span className="text-lg">Progress |</span>
          <span className="text-lg">{progress}%</span>
          <div
            role="progressbar"
            aria-valuenow={progress}
            aria-valuemin={0}
            aria-valuemax={100}
            className="h-3 flex-1 overflow-hidden rounded-full bg-white"
          >
            <div className="h-full bg-sky-500" style={{ width: `${progress}%` }} />
          </div>
          <span className="text-lg">{detail.time ? `${detail.time} |` : ''}</span>
        </div>
      </div>

      <main className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid items-start gap-7 md:grid-cols-12">
          <div className="md:col-span-8">
            <div className="grid gap-7 sm:grid-cols-2">
              <div>
                <h2 className="mb-5 text-xl font-bold text-jelly-navy">Course Publisher</h2>
                <div className="flex items-center">
                  <img
                    src={`${BASE}Pictures/${base.logo}`}
                    alt={detail.by}
                    width="70"
                    height="70"
                    className="mr-5 h-[70px] w-[70px] rounded-full border-2 border-white object-cover shadow-sm"
                  />
                  <span className="text-xl font-semibold">{detail.by}</span>
                </div>
              </div>
              <div className="flex items-end">
                <a
                  href="#"
                  onClick={(e) => e.preventDefault()}
                  className="flex items-center gap-5 font-semibold"
                >
                  <img src={`${BASE}Pictures/Certificate.png`} alt="" height="40" className="h-10" />
                  Certificates |
                </a>
              </div>
            </div>
          </div>

          <div className="md:col-span-4">
            <a
              href={detail.start}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleStart}
              className="mb-5 block w-full rounded-lg bg-jelly-navy py-3 text-center font-semibold text-white transition hover:bg-blue-700"
            >
              Start Course
            </a>
            <a
              href="#"
              onClick={(e) => e.preventDefault()}
              className="flex items-center justify-center gap-5 font-semibold"
            >
              <img src={`${BASE}Pictures/Folder.png`} alt="" height="40" className="h-10" />
              Exercise Files |
            </a>
          </div>
        </div>

        <h2 className="mb-5 mt-12 text-xl font-bold text-jelly-navy">
          {base.tag === 'Learning Path' ? 'About this learning path' : 'About this course'}
        </h2>
        <p className="text-lg">{detail.text}</p>
      </main>

      <footer className="bg-jelly-navy py-3 text-center text-white">
        <p className="mb-0">3CSS © 2025</p>
      </footer>
    </div>
  )
}

export default Course