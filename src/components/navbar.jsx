import { useState } from 'react'

function Navbar({ links, user, currentPage, onNavigate, onLogin, onSignup }) {
  // Toggle state: mobile menu open / closed
  const [menuOpen, setMenuOpen] = useState(false)

  const go = (page) => {
    setMenuOpen(false)
    onNavigate(page)
  }

  const authBtn =
    'cursor-pointer rounded-full border border-white px-5 py-1.5 transition hover:bg-white hover:text-jelly-navy'

  return (
    <nav className="fixed inset-x-0 top-0 z-40 bg-jelly-nav text-white backdrop-blur">
      <div className="flex items-center justify-between px-6 py-2 lg:px-14">
        <button
          type="button"
          onClick={() => go('home')}
          className="flex cursor-pointer items-center text-2xl font-semibold"
        >
          <img src="/Pictures/Jellyfish.png" alt="" height="50" className="mr-3 h-[50px]" />
          JELLY-AID
        </button>

        {/* hamburger (mobile only) */}
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-label="Toggle navigation"
          className="cursor-pointer rounded p-2 text-3xl leading-none lg:hidden"
        >
          {menuOpen ? '✕' : '☰'}
        </button>

        <ul
          className={`${
            menuOpen ? 'flex' : 'hidden'
          } absolute left-0 top-full w-full flex-col gap-4 bg-jelly-navy p-6 lg:static lg:flex lg:w-auto lg:flex-row lg:items-center lg:gap-6 lg:bg-transparent lg:p-0`}
        >
          {links.map((link) => (
            <li key={link.id}>
              <button
                type="button"
                onClick={() => go(link.page)}
                className={`cursor-pointer font-bold hover:text-jelly-light ${
                  currentPage === link.page ? 'underline underline-offset-8' : ''
                }`}
              >
                {link.label}
              </button>
            </li>
          ))}

          {user ? (
            <li>
              <button
                type="button"
                onClick={() => go('profile')}
                aria-label="Open your profile"
                className="flex h-[45px] w-[45px] cursor-pointer items-center justify-center overflow-hidden rounded-full border-2 border-white bg-jelly-light font-bold text-jelly-navy"
              >
                {user.photo ? (
                  <img src={user.photo} alt="Profile" className="h-full w-full object-cover" />
                ) : (
                  user.fullName.charAt(0).toUpperCase()
                )}
              </button>
            </li>
          ) : (
            <>
              <li>
                <button type="button" onClick={onLogin} className={authBtn}>
                  Log in
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onSignup}
                  className="cursor-pointer rounded-full bg-sky-500 px-5 py-1.5 font-semibold transition hover:bg-sky-400"
                >
                  Sign up
                </button>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  )
}

export default Navbar