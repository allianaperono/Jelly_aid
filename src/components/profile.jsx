
const BASE = import.meta.env.BASE_URL

const DEFAULT_AVATAR =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' fill='%23AEBEE8'/%3E%3Ccircle cx='32' cy='24' r='11' fill='%23fff'/%3E%3Cpath d='M10 58c2-14 12-20 22-20s20 6 22 20z' fill='%23fff'/%3E%3C/svg%3E"

const stats = { following: 20, followers: 20, streak: 103, xp: 27903, league: 'Gold', top3: 1 }

// array of objects, rendered with .map() in the Overview card.
const overview = [
  { icon: '🔥', value: stats.streak, label: 'Day streak' },
  { icon: '⚡', value: stats.xp, label: 'Total XP' },
  { icon: '🏅', value: stats.league, label: 'League' },
  { icon: '🏆', value: stats.top3, label: 'Top 3 finishes' },
]

// array of objects, rendered with .map() in the Recents card.
const recents = [
  { id: 1, pic: 'Pic1.png', tag: 'Learning Path', title: 'Basic FSL Series', pct: 40, left: '18m left' },
  { id: 2, pic: 'Pic2.png', tag: 'Advanced Level Course', title: 'Diploma in Basics of ASL', pct: 25, left: '2h 15m left' },
  { id: 3, pic: 'Pic3.png', tag: 'Beginner Level Course', title: 'Deaf Awareness - Tips and Concepts', pct: 60, left: '50m left' },
  { id: 8, pic: 'Pic8.png', tag: 'Course', title: 'ASL 1 - Unit 1 Sample', pct: 90, left: '1m left' },
]

function Profile({ user, onUpdateUser, onLogout, onOpenCourse }) {
  const handlePhoto = (e) => {
    const file = e.target.files[0]
    if (!file) return
    const img = new Image()
    img.onload = () => {

      const size = 200
      const canvas = document.createElement('canvas')
      canvas.width = canvas.height = size
      const side = Math.min(img.width, img.height)
      canvas
        .getContext('2d')
        .drawImage(img, (img.width - side) / 2, (img.height - side) / 2, side, side, 0, 0, size, size)
      onUpdateUser({ photo: canvas.toDataURL('image/jpeg', 0.85) })
      URL.revokeObjectURL(img.src)
    }
    img.src = URL.createObjectURL(file)
  }

  const joined = user.joined
    ? new Date(user.joined).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
    : '-'

  const card = 'rounded-2xl bg-white p-5 shadow-sm'

  return (
    <main className="min-h-screen bg-[url('/Pictures/Background.png')] bg-cover bg-fixed bg-center px-4 pb-12 pt-32">
      <div className="mx-auto grid max-w-6xl gap-5 md:grid-cols-5">
        {/* LEFT COLUMN */}
        <div className="md:col-span-2">
          <div className={`${card} mb-5`}>
            <div className="relative mb-16">
              <div className="h-40 overflow-hidden rounded-3xl bg-jelly-navy" />
              <img
                src={user.photo || DEFAULT_AVATAR}
                alt="Profile picture"
                width="120"
                height="120"
                className="absolute left-1/2 top-full h-30 w-30 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-slate-900 bg-white object-cover"
              />
            </div>
            <div className="pt-2 text-center">
              <h1 className="text-xl font-bold text-jelly-navy">{user.fullName}</h1>
              <p className="mb-5 text-sm text-slate-500">@{user.username}</p>
              <label className="mr-2 inline-block cursor-pointer rounded-full border border-jelly-navy px-4 py-1 text-sm text-jelly-navy hover:bg-jelly-light/40">
                Change photo
                <input type="file" accept="image/*" onChange={handlePhoto} className="hidden" />
              </label>
              <button
                type="button"
                onClick={onLogout}
                className="cursor-pointer rounded-full bg-red-600 px-4 py-1 text-sm text-white hover:bg-red-700"
              >
                Log out
              </button>
            </div>
            <div className="mt-7 grid grid-cols-2 border-t border-slate-200 pt-5 text-center">
              <span className="border-r border-slate-200 font-bold text-jelly-navy">
                {stats.following} Following
              </span>
              <span className="font-bold text-jelly-navy">{stats.followers} Followers</span>
            </div>
          </div>

          <div className={card}>
            <h2 className="mb-3 text-lg font-semibold">Overview</h2>
            <div className="grid grid-cols-2 gap-3">
              {/*  .map() with unique key={item.label} */}
              {overview.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-3 rounded-2xl border border-jelly-navy p-3"
                >
                  <span aria-hidden="true">{item.icon}</span>
                  <div className="leading-tight">
                    <div className="text-sm font-semibold">{item.value}</div>
                    <div className="text-sm text-slate-500">{item.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div className="md:col-span-3">
          <div className={`${card} mb-5`}>
            <h2 className="mb-3 text-lg font-semibold text-jelly-navy">Bio</h2>
            <p className="text-center">{user.bio || 'No bio yet.'}</p>
          </div>

          <div className={`${card} mb-5`}>
            <h2 className="mb-5 text-lg font-semibold text-jelly-navy">Information</h2>
            <div className="mb-4 flex justify-between gap-3">
              <span className="text-slate-500">✉ Email Address</span>
              <span className="break-all">{user.email || 'Not added yet'}</span>
            </div>
            <div className="mb-4 flex justify-between gap-3">
              <span className="text-slate-500">☎ Phone Number</span>
              <span>{user.phone || 'Not added yet'}</span>
            </div>
            <div className="flex justify-between gap-3">
              <span className="text-slate-500">📅 Joined</span>
              <span>{joined}</span>
            </div>
          </div>

          <div className={card}>
            <h2 className="mb-3 text-lg font-semibold">Recents</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {/* .map() with unique key={r.id} */}
              {recents.map((r) => (
                <div
                  key={r.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => onOpenCourse(r.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      onOpenCourse(r.id)
                    }
                  }}
                  className="relative cursor-pointer overflow-hidden rounded-2xl text-white transition hover:shadow-lg hover:brightness-110"
                >
                  <img
                    src={`${BASE}Pictures/${r.pic}`}
                    alt={r.title}
                    className="block aspect-16/10 w-full object-cover"
                  />
                  <div className="absolute bottom-0 left-0 w-full bg-jelly-navy px-3 py-2">
                    <div className="text-sm">{r.tag}</div>
                    <div className="text-sm font-bold">{r.title}</div>
                    <div className="flex items-center gap-3">
                      <div
                        role="progressbar"
                        aria-valuenow={r.pct}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        className="h-2 flex-1 overflow-hidden rounded-full bg-white/30"
                      >
                        <div className="h-full bg-sky-400" style={{ width: `${r.pct}%` }} />
                      </div>
                      <span className="text-sm">{r.left}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

export default Profile