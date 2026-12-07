import { useState } from 'react'


const BASE = import.meta.env.BASE_URL

const emptyForm = { fullName: '', username: '', email: '', password: '', confirmPassword: '' }
const PASSWORD_RULE = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{8,}$/

const inputClass = (hasError) =>
  `w-full border bg-white px-4 py-2 outline-none focus:ring-2 focus:ring-jelly-light ${
    hasError ? 'border-red-500' : 'border-slate-900'
  }`

function SignupLogin({ mode: startMode, onClose, onSubmit }) {
  const [mode, setMode] = useState(startMode) // 'login' | 'signup'
  // CONTROLLED FORM: every input gets value={form.xxx} and onChange={handleChange}, so React state is the single source of truth.
  const [form, setForm] = useState(emptyForm)
  // VALIDATION: error messages for each field live here and are shown under the input.
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  // useState TOGGLE: Show / Hide password button.
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [busy, setBusy] = useState(false)

  const isSignup = mode === 'signup'

  const switchMode = (next) => {
    setMode(next)
    setForm(emptyForm)
    setErrors({})
    setFormError('')
    setShowPassword(false)
    setShowConfirm(false)
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: '' }))
    setFormError('')
  }

  // BASIC VALIDATION: required fields, email format, password rule, passwords must match.
  const validate = () => {
    const next = {}
    if (isSignup && !form.fullName.trim()) next.fullName = 'Full name is required.'
    if (!form.username.trim()) next.username = 'Username is required.'
    if (!form.email.trim()) next.email = 'Email is required.'
    else if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) next.email = 'Enter a valid email address.'
    if (!form.password) next.password = 'Password is required.'
    else if (isSignup && !PASSWORD_RULE.test(form.password))
      next.password = 'Min 8 characters, 1 uppercase, 1 lowercase and 1 number (letters and numbers only).'
    if (isSignup && form.confirmPassword !== form.password)
      next.confirmPassword = 'Passwords do not match.'
    return next
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const found = validate()
    setErrors(found)
    if (Object.keys(found).length > 0) return
    setBusy(true)
    const result = await onSubmit(mode, {
      fullName: form.fullName.trim(),
      username: form.username.trim(),
      email: form.email.trim(),
      password: form.password,
    })
    setBusy(false)
    if (result?.error) setFormError(result.error)
  }

  const label = 'mb-1 block font-semibold'
  const fieldError = (name) =>
    errors[name] && <p className="mt-1 text-sm text-red-600">{errors[name]}</p>
  const showBtn =
    'cursor-pointer rounded-r-full border border-l-0 border-slate-500 bg-white px-4 text-slate-600 hover:bg-slate-100'

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#dfe7fb]">
      <button
        type="button"
        onClick={onClose}
        className="fixed left-4 top-4 z-10 cursor-pointer rounded-full bg-jelly-navy px-4 py-1.5 text-sm font-bold text-white shadow-lg transition hover:bg-blue-700"
      >
        « Back
      </button>

      <div className="mx-auto flex min-h-full w-full max-w-5xl items-center px-4 py-16">
        <div className="grid w-full overflow-hidden rounded-2xl bg-white shadow-xl md:grid-cols-2">
          {/* Picture side (hidden on phones) */}
          <div className="relative hidden bg-jelly-navy md:block">
            <img
              src={`${BASE}Pictures/jellyfish.jpg`}
              alt="JellyFish"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>

          {/* Form side */}
          <div className="p-6 text-center lg:p-8">
            <img src={`${BASE}Pictures/Jellyfish.png`} alt="JELLY-AID logo" height="80" className="mx-auto mb-2 h-14" />
            <h1 className="text-2xl font-bold">
              Welcome to <span className="text-jelly-navy">JELLY-AID</span>!
            </h1>
            <p className="mb-5 text-sm">
              <span className="font-semibold underline">{isSignup ? 'Register' : 'Log in'}</span> and
              learn because a person who use sign language has a unique perspective on the world, a
              perspective we should all seek to understand.
            </p>

            <form onSubmit={handleSubmit} noValidate className="space-y-4 text-left">
              {isSignup && (
                <div>
                  <label htmlFor="fullName" className={label}>
                    Full Name <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    value={form.fullName}
                    onChange={handleChange}
                    placeholder="e.g., Alliana Perono"
                    className={`${inputClass(errors.fullName)} rounded-full`}
                  />
                  {fieldError('fullName')}
                </div>
              )}

              <div>
                <label htmlFor="username" className={label}>
                  Username <span className="text-red-600">*</span>
                </label>
                <input
                  id="username"
                  name="username"
                  type="text"
                  value={form.username}
                  onChange={handleChange}
                  placeholder={isSignup ? 'e.g., Yanna' : 'e.g., noa_ahh'}
                  className={`${inputClass(errors.username)} rounded-full`}
                />
                {fieldError('username')}
              </div>

              <div>
                <label htmlFor="email" className={label}>
                  Email Address <span className="text-red-600">*</span>
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder={isSignup ? 'e.g., yanna@gmail.com' : 'e.g., aiperono@student.apc.edu.ph'}
                  className={`${inputClass(errors.email)} rounded-full`}
                />
                {fieldError('email')}
              </div>

              <div className={isSignup ? 'grid gap-5 md:grid-cols-2' : ''}>
                <div>
                  <label htmlFor="password" className={label}>
                    Password <span className="text-red-600">*</span>
                  </label>
                  <div className="flex">
                    <input
                      id="password"
                      name="password"
                      type={showPassword ? 'text' : 'password'}
                      value={form.password}
                      onChange={handleChange}
                      placeholder={isSignup ? '' : '••••••••'}
                      className={`${inputClass(errors.password)} min-w-0 flex-1 rounded-l-full`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((s) => !s)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className={showBtn}
                    >
                      {showPassword ? 'Hide' : 'Show'}
                    </button>
                  </div>
                  {fieldError('password')}
                  {isSignup && !errors.password && (
                    <p className="mt-3 text-sm text-slate-500">
                      Min 8 characters, 1 uppercase, 1 lowercase and 1 number.
                    </p>
                  )}
                  {!isSignup && (
                    <p className="mt-3 text-sm text-slate-500">
                      Forgot Password?{' '}
                      <a
                        href="#"
                        onClick={(e) => e.preventDefault()}
                        className="font-semibold text-jelly-navy underline"
                      >
                        Click here
                      </a>
                    </p>
                  )}
                </div>

                {isSignup && (
                  <div>
                    <label htmlFor="confirmPassword" className={label}>
                      Confirm Password <span className="text-red-600">*</span>
                    </label>
                    <div className="flex">
                      <input
                        id="confirmPassword"
                        name="confirmPassword"
                        type={showConfirm ? 'text' : 'password'}
                        value={form.confirmPassword}
                        onChange={handleChange}
                        className={`${inputClass(errors.confirmPassword)} min-w-0 flex-1 rounded-l-full`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirm((s) => !s)}
                        aria-label={showConfirm ? 'Hide password' : 'Show password'}
                        className={showBtn}
                      >
                        {showConfirm ? 'Hide' : 'Show'}
                      </button>
                    </div>
                    {fieldError('confirmPassword')}
                  </div>
                )}
              </div>

              {formError && (
                <p role="alert" className="text-center text-sm font-semibold text-red-600">
                  {formError}
                </p>
              )}

              <div className="text-center">
                <button
                  type="submit"
                  disabled={busy}
                  className="w-1/2 min-w-40 cursor-pointer rounded-full bg-jelly-navy px-12 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:opacity-60"
                >
                  {isSignup ? 'Sign Up' : 'Log in'}
                </button>
              </div>
            </form>

            <p className="mb-3 mt-5 text-center text-sm">
              {isSignup ? 'Already have an account?' : "Don't have an account?"}{' '}
              <button
                type="button"
                onClick={() => switchMode(isSignup ? 'login' : 'signup')}
                className="cursor-pointer font-semibold text-jelly-navy underline"
              >
                {isSignup ? 'Log in' : 'Sign up'}
              </button>
            </p>
            <p className="text-center text-sm text-slate-500">
              By continuing you accept our <a href="#" onClick={(e) => e.preventDefault()} className="underline">Privacy Policy</a>{' '}
              and <a href="#" onClick={(e) => e.preventDefault()} className="underline">Terms of Service</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SignupLogin