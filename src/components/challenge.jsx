import { useState } from 'react'
const BASE = import.meta.env.BASE_URL

// Each question: [question, correctAnswer, ...wrongAnswers]
const questions = {
  "1": [
    [
      "What is the primary communication method for many Deaf individuals?",
      "Sign language",
      "Lip-reading",
      "Speaking loudly",
      "Written notes"
    ],
    [
      "What does ASL stand for?",
      "American Sign Language",
      "Adapted Speaking Language",
      "Advanced Sound Linguistics",
      "Australian Speaking Lessons"
    ],
    [
      "Is sign language the same all around the world?",
      "No, different countries and regions have their own unique sign languages.",
      "It's mostly the same, with only minor differences.",
      "Yes, it is a universal language used by everyone.",
      "Only hearing people use the same sign language globally."
    ],
    [
      "Do sign languages have their own grammar rules?",
      "Yes, sign languages have their own unique and complex grammatical structures.",
      "They only use spoken language grammar.",
      "No, sign language users just make up signs as they go.",
      "Only very advanced sign language users use grammar."
    ],
    [
      "What does FSL stand for, especially in the Philippines?",
      "Filipino Sign Language",
      "French Sign Language",
      "Filipino Spoken Language",
      "Fluent Speaking Language"
    ]
  ],
  "2": [
    [
      "What does ASL stand for?",
      "American Sign Language",
      "Asian Sign Language",
      "Advanced Sign Level"
    ],
    [
      "Which country's Deaf community mainly uses FSL?",
      "The Philippines",
      "Japan",
      "Canada"
    ],
    [
      "Where is Gallaudet University?",
      "Washington, D.C.",
      "London",
      "Manila"
    ],
    [
      "What does fingerspelling represent?",
      "Letters of the alphabet",
      "Whole sentences",
      "Emotions only"
    ],
    [
      "What is true about ASL grammar?",
      "It has its own grammar, different from English",
      "It copies English word for word",
      "It has no grammar"
    ]
  ],
  "3": [
    [
      "When using an interpreter, where should you look?",
      "At the Deaf person",
      "At the interpreter",
      "At the floor"
    ],
    [
      "Which term is the most respectful?",
      "Deaf",
      "Deaf-mute",
      "Dumb"
    ],
    [
      "Can lip reading catch every word?",
      "No, many sounds look alike on the lips",
      "Yes, always",
      "Only for long words"
    ],
    [
      "What is a good way to get attention in a group?",
      "Wave or use a visual signal",
      "Call out loudly",
      "Stay silent"
    ],
    [
      "Why do captions help?",
      "They show spoken content visually",
      "They make video louder",
      "They make video faster"
    ]
  ],
  "4": [
    [
      "How many parameters does a sign have?",
      "5",
      "3",
      "9"
    ],
    [
      "What does the 'location' parameter mean?",
      "Where the sign is made near the body",
      "Which country it comes from",
      "How fast it is signed"
    ],
    [
      "Which are non-manual signals?",
      "Eyebrow raises and head tilts",
      "Handshapes",
      "Finger counts"
    ],
    [
      "What is palm orientation?",
      "The direction the palm faces",
      "The size of the hand",
      "The speed of the sign"
    ],
    [
      "What does the 'movement' parameter describe?",
      "How the hands move when signing",
      "Where the signer stands",
      "How loud the signer is"
    ]
  ],
  "5": [
    [
      "What does Deaf culture often value?",
      "A shared sign language, community and history",
      "Silence only",
      "Speaking over signing"
    ],
    [
      "What does DAMOR stand for?",
      "Deaf Association of Misamis Oriental",
      "Deaf Alliance of Manila Organization",
      "Digital ASL Media of Rizal"
    ],
    [
      "Who helps Deaf and hearing people talk in real time?",
      "Sign language interpreters",
      "Metronomes",
      "Loudspeakers"
    ],
    [
      "What is a flashing light often used for at home?",
      "A doorbell alert",
      "Cooking",
      "Music"
    ],
    [
      "In which month is the International Week of the Deaf held?",
      "September",
      "March",
      "December"
    ]
  ]
}

const levelPositions = [
  {
    "level": 1,
    "top": 73,
    "left": 78
  },
  {
    "level": 2,
    "top": 74,
    "left": 41
  },
  {
    "level": 3,
    "top": 52,
    "left": 21
  },
  {
    "level": 4,
    "top": 52,
    "left": 57
  },
  {
    "level": 5,
    "top": 28,
    "left": 80
  },
  {
    "level": 6,
    "top": 12,
    "left": 39
  }
]

const shuffle = (arr) =>
  arr
    .map((v) => [Math.random(), v])
    .sort((a, b) => a[0] - b[0])
    .map((p) => p[1])

const PASS_PERCENT = 80
const LAST_LEVEL = 6

function Challenge({ user }) {
  const progressKey = `jellyAidUnlocked_${encodeURIComponent(user.username)}`

  const [unlocked, setUnlocked] = useState(() => {
    try {
      return parseInt(localStorage.getItem(progressKey)) || 1
    } catch {
      return 1
    }
  })
  const [phase, setPhase] = useState('map')
  const [popup, setPopup] = useState(null)
  const [level, setLevel] = useState(0)
  const [qs, setQs] = useState([])
  const [idx, setIdx] = useState(0)
  const [score, setScore] = useState(0)
  const [picked, setPicked] = useState(null)

  const handleLevelClick = (n) => {
    if (n === LAST_LEVEL) return setPopup('special')
    if (n > unlocked) return setPopup('locked')
    setLevel(n)
    setPopup('guide')
  }

  const startQuiz = (lvl = level) => {
    const prepared = shuffle(questions[lvl]).map(([q, right, ...wrong]) => ({
      q,
      right,
      options: shuffle([right, ...wrong]),
    }))
    setQs(prepared)
    setIdx(0)
    setScore(0)
    setPicked(null)
    setPopup(null)
    setPhase('quiz')
  }

  const answer = (option) => {
    if (picked !== null) return
    setPicked(option)
    if (option === qs[idx].right) setScore((s) => s + 1)
  }

  const next = () => {
    if (idx + 1 < qs.length) {
      setIdx(idx + 1)
      setPicked(null)
      return
    }
    // finished: unlock the next level if passed
    const pct = Math.round((score / qs.length) * 100)
    if (pct >= PASS_PERCENT && level === unlocked && unlocked < LAST_LEVEL) {
      const nextLevel = unlocked + 1
      setUnlocked(nextLevel)
      try {
        localStorage.setItem(progressKey, nextLevel)
      } catch {
       /* ignore */
      }
    }
    setPhase('result')
  }

  const backToMap = () => {
    setPhase('map')
    setPopup(null)
  }

  const pct = qs.length ? Math.round((score / qs.length) * 100) : 0
  const passed = pct >= PASS_PERCENT
  const progress = phase === 'result' ? 100 : qs.length ? (idx / qs.length) * 100 : 0

  const optionClass = (option) => {
    const base = 'w-full cursor-pointer rounded-lg border-2 px-4 py-3 text-left transition '
    if (picked === null) return base + 'border-jelly-navy text-jelly-navy hover:bg-jelly-light/40'
    if (option === qs[idx].right) return base + 'border-green-600 bg-green-600 text-white'
    if (option === picked) return base + 'border-red-600 bg-red-600 text-white'
    return base + 'border-slate-300 text-slate-400'
  }

  const modalWrap = 'fixed inset-0 z-50 flex items-center justify-center bg-[rgba(15,23,55,0.55)] p-4'

  return (
    <section className="relative h-screen min-h-115 overflow-hidden bg-[#d6dff3]">
      <img
        src={`${BASE}Pictures/bg2.png`}
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* LEVEL MAP */}
      {phase === 'map' && (
        <div className="absolute inset-x-0 bottom-0 top-17.5">
          {levelPositions.map(({ level: n, top, left }) => (
            <button
              key={n}
              type="button"
              onClick={() => handleLevelClick(n)}
              style={{ top: `${top}%`, left: `${left}%` }}
              className={`absolute flex aspect-square w-[clamp(68px,11.6vw,120px)] -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border text-[clamp(1.4rem,3vw,2rem)] font-bold text-white shadow-md transition hover:scale-110 hover:border-white hover:bg-[rgba(150,164,213,0.95)] ${
                n > unlocked ? 'bg-[rgba(120,134,194,0.45)]' : 'bg-[rgba(120,134,194,0.72)]'
              } ${n === unlocked ? 'border-2 border-[#e6b36a]' : 'border-[#4d5c99]'}`}
            >
              {n}
            </button>
          ))}
        </div>
      )}

      {/* QUIZ + RESULT */}
      {phase !== 'map' && (
        <div className="absolute inset-0 overflow-y-auto pt-17.5">
          <div className="flex items-center gap-4 p-5">
            <button
              type="button"
              onClick={backToMap}
              aria-label="Close quiz"
              className="cursor-pointer text-2xl leading-none text-slate-700 hover:text-black"
            >
              ✕
            </button>
            <div className="h-3.5 flex-1 overflow-hidden rounded-full bg-white">
              <div
                className="h-full rounded-full bg-[#6b7bb5] transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {phase === 'quiz' && qs[idx] && (
            <div className="mx-auto mt-5 w-[92%] max-w-160 rounded-2xl bg-white p-7 shadow-lg">
              <h2 className="text-xl font-bold">{qs[idx].q}</h2>
              <p className="mb-4 text-slate-500">Choose the correct answer</p>
              <div className="grid gap-3">
                {qs[idx].options.map((option) => (
                  <button
                    key={option}
                    type="button"
                    disabled={picked !== null}
                    onClick={() => answer(option)}
                    className={optionClass(option)}
                  >
                    {option}
                  </button>
                ))}
              </div>
              <div className="mt-7 flex items-center justify-between">
                <span className="text-slate-500">
                  {idx + 1} of {qs.length} Questions
                </span>
                <button
                  type="button"
                  disabled={picked === null}
                  onClick={next}
                  className="cursor-pointer rounded-lg bg-jelly-navy px-7 py-2 font-semibold text-white transition enabled:hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {idx === qs.length - 1 ? 'Finish' : 'Next'}
                </button>
              </div>
            </div>
          )}

          {phase === 'result' && (
            <div className="mx-auto mt-7 w-[92%] max-w-120 rounded-2xl bg-white p-7 text-center shadow-lg">
              <h2 className="mb-5 text-3xl font-bold">Quiz Result</h2>
              <div
                className="mx-auto flex h-35 w-35 items-center justify-center rounded-full"
                style={{ background: `conic-gradient(#6b7bb5 ${pct * 3.6}deg, #dee2e6 0deg)` }}
              >
                <span className="flex h-27.5 w-27.5 items-center justify-center rounded-full bg-white text-3xl font-bold">
                  {pct}%
                </span>
              </div>
              <p className="mb-1 mt-5 text-xl">
                Your score {score} out of {qs.length}
              </p>
              <p className="text-slate-500">
                {passed
                  ? level < LAST_LEVEL - 1
                    ? 'Great job! The next level is unlocked.'
                    : 'Great job! You finished all the levels.'
                  : 'You need 80% to unlock the next level. Try again!'}
              </p>
              <div className="mt-5 flex justify-center gap-3">
                <button
                  type="button"
                  onClick={() => startQuiz()}
                  className="cursor-pointer rounded-lg border-2 border-jelly-navy px-5 py-2 font-semibold text-jelly-navy hover:bg-jelly-light/40"
                >
                  Try Again
                </button>
                <button
                  type="button"
                  onClick={backToMap}
                  className="cursor-pointer rounded-lg bg-jelly-navy px-5 py-2 font-semibold text-white hover:bg-blue-700"
                >
                  Back to Map
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* POPUPS */}
      {popup === 'guide' && (
        <div className={`${modalWrap} backdrop-blur-sm`}>
          <div role="dialog" aria-modal="true" className="w-full max-w-167 rounded-xl bg-white p-6 shadow-2xl">
            <h2 className="mb-4 text-3xl font-bold text-[#17146e]">Quiz Guide</h2>
            <p className="mb-1">1. Choose the best answer to the question.</p>
            <p className="mb-1">2. Achieve 80% or more to unlock the next level!</p>
            <p className="mb-1">3. You can retry any level you&apos;ve failed.</p>
            <p>4. Learn and have fun!</p>
            <div className="mt-4 flex items-center justify-between gap-3 border-t border-slate-200 pt-4">
              <button
                type="button"
                onClick={() => setPopup(null)}
                className="cursor-pointer rounded-lg border-2 border-slate-400 px-5 py-2 font-bold text-slate-600"
              >
                Exit Quiz
              </button>
              <button
                type="button"
                onClick={() => startQuiz()}
                className="cursor-pointer rounded-lg bg-jelly-navy px-5 py-2 font-bold text-white hover:bg-blue-700"
              >
                Continue
              </button>
            </div>
          </div>
        </div>
      )}

      {(popup === 'special' || popup === 'locked') && (
        <div className={modalWrap} onClick={() => setPopup(null)}>
          <div
            role="dialog"
            aria-modal="true"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-105 rounded-xl bg-white p-7 text-center shadow-2xl"
          >
            <p className="text-xl font-semibold">
              {popup === 'special' ? (
                <>
                  Special Challenge!
                  <br />
                  Come back next week.
                </>
              ) : (
                <>
                  LOCKED!!
                  <br />
                  Complete previous levels to unlock.
                </>
              )}
            </p>
            <button
              type="button"
              onClick={() => setPopup(null)}
              className="mt-3 cursor-pointer rounded-lg border-2 border-slate-400 px-5 py-2 text-slate-600"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </section>
  )
}

export default Challenge