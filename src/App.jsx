import { useState } from 'react'
import Navbar from './components/navbar.jsx'
import Home, { courses } from './components/home.jsx'
import Course from './components/course.jsx'
import Challenge from './components/challenge.jsx'
import Camera from './components/camera.jsx'
import Profile from './components/profile.jsx'
import SignupLogin from './components/signup_login.jsx'

// ===== Navbar links =====
const navLinks = [
  { id: 'home', label: 'Home', page: 'home' },
  { id: 'challenge', label: 'Challenges', page: 'challenge', protected: true },
  { id: 'camera', label: 'Camera', page: 'camera', protected: true },
]

const ACCOUNTS_KEY = 'jellyAidAccounts'
const CURRENT_KEY = 'jellyAidCurrentUser'

const getAccounts = () => {
  try {
    return JSON.parse(localStorage.getItem(ACCOUNTS_KEY)) || []
  } catch {
    return []
  }
}

const saveAccounts = (accounts) => {
  try {
    localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts))
  } catch {
    /* storage full / blocked: ignore */
  }
}

async function hashPassword(username, password) {
  const text = `${username.toLowerCase()}:${password}`
  if (!window.crypto || !crypto.subtle) return text
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text))
  return [...new Uint8Array(buf)].map((b) => Number(b).toString(16).padStart(2, '0')).join('')
}

const getCurrentUser = () => {
  const username = localStorage.getItem(CURRENT_KEY)
  return getAccounts().find((a) => a.username === username) || null
}

const logout = () => localStorage.removeItem(CURRENT_KEY)

async function signup({ fullName, username, email, password }) {
  const accounts = getAccounts()
  const mail = email.trim().toLowerCase()
  if (accounts.some((a) => a.username.toLowerCase() === username.toLowerCase()))
    return { error: 'That username is already taken.' }
  if (accounts.some((a) => a.email === mail))
    return { error: 'An account with that email already exists. Try logging in.' }

  const user = {
    fullName,
    username,
    email: mail,
    passwordHash: await hashPassword(username, password),
    joined: new Date().toISOString(),
  }
  saveAccounts([...accounts, user])
  localStorage.setItem(CURRENT_KEY, username)
  return { user }
}

async function login({ username, email, password }) {
  const account = getAccounts().find(
    (a) => a.username.toLowerCase() === username.toLowerCase() && a.email === email.trim().toLowerCase(),
  )
  if (account && account.passwordHash === (await hashPassword(account.username, password))) {
    localStorage.setItem(CURRENT_KEY, account.username)
    return { user: account }
  }
  return { error: 'Incorrect username, email or password. No account yet? Sign up first.' }
}

const updateAccount = (username, changes) => {
  const accounts = getAccounts().map((a) => (a.username === username ? { ...a, ...changes } : a))
  saveAccounts(accounts)
  return accounts.find((a) => a.username === username)
}

// ===== Popup shown when a guest clicks a protected link =====
function LoginRequired({ feature, onCancel, onLogin, onSignup }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(20,32,70,0.55)] p-4"
      onClick={onCancel}
    >
      <div
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-2xl bg-white p-7 text-center shadow-2xl"
      >
        <h2 className="mb-3 text-xl font-bold">Log in or sign up</h2>
        <p className="mb-5">{feature} is available after you log in or sign up.</p>
        <div className="flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="cursor-pointer rounded-full border border-slate-400 px-5 py-1.5"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onLogin}
            className="cursor-pointer rounded-full bg-jelly-navy px-5 py-1.5 font-semibold text-white"
          >
            Log in
          </button>
          <button
            type="button"
            onClick={onSignup}
            className="cursor-pointer rounded-full bg-sky-500 px-5 py-1.5 font-semibold text-white"
          >
            Sign up
          </button>
        </div>
      </div>
    </div>
  )
}

// ===== App: decides which page to show and keeps the logged-in user =====
function App() {
  const [page, setPage] = useState('home')
  const [selectedCourse, setSelectedCourse] = useState(null)
  const [user, setUser] = useState(getCurrentUser)
  const [authMode, setAuthMode] = useState(null)
  const [blocked, setBlocked] = useState(null)

  const goTo = (target) => {
    setPage(target)
    window.scrollTo(0, 0)
  }

  const openCourse = (course) => {
    setSelectedCourse(course)
    goTo('course')
  }

  // This is for the "Profile: recents"
  const openCourseById = (id) => openCourse(courses.find((c) => c.id === id))

  const handleNavigate = (target) => {
    const link = navLinks.find((l) => l.page === target)
    const needsLogin = link?.protected || target === 'profile'
    if (needsLogin && !user) {
      setBlocked({ label: link ? link.label : 'your profile', page: target })
      return
    }
    goTo(target)
  }

  const handleAuthSubmit = async (mode, form) => {
    const result = mode === 'signup' ? await signup(form) : await login(form)
    if (result.error) return result
    setUser(result.user)
    setAuthMode(null)
    if (blocked) goTo(blocked.page)
    setBlocked(null)
    return result
  }

  const handleLogout = () => {
    logout()
    setUser(null)
    goTo('home')
  }

  const handleUpdateUser = (changes) => setUser(updateAccount(user.username, changes))

  return (
    <div className="min-h-screen">
      <Navbar
        links={navLinks}
        user={user}
        currentPage={page}
        onNavigate={handleNavigate}
        onLogin={() => setAuthMode('login')}
        onSignup={() => setAuthMode('signup')}
      />

      {page === 'home' && <Home user={user} onOpenCourse={openCourse} />}
      {page === 'course' && selectedCourse && (
        <Course
          course={selectedCourse}
          user={user}
          onRequireLogin={() => setBlocked({ label: 'Starting this course', page: 'course' })}
        />
      )}
      {page === 'challenge' && user && <Challenge user={user} />}
      {page === 'camera' && user && <Camera />}
      {page === 'profile' && user && (
        <Profile
          user={user}
          onUpdateUser={handleUpdateUser}
          onLogout={handleLogout}
          onOpenCourse={openCourseById}
        />
      )}

      {authMode && (
        <SignupLogin
          key={authMode}
          mode={authMode}
          onClose={() => {
            setAuthMode(null)
            setBlocked(null)
          }}
          onSubmit={handleAuthSubmit}
        />
      )}
      {blocked && !authMode && (
        <LoginRequired
          feature={blocked.label}
          onCancel={() => setBlocked(null)}
          onLogin={() => setAuthMode('login')}
          onSignup={() => setAuthMode('signup')}
        />
      )}
    </div>
  )
}

export default App