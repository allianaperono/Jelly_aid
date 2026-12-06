import { useState } from 'react'


const STREAM_URL = 'http://127.0.0.1:5000'

function Camera() {
  const [failed, setFailed] = useState(false)
  const [attempt, setAttempt] = useState(0)

  return (
    <main className="min-h-screen bg-[url('/Pictures/Background.png')] bg-cover bg-center px-4 pb-12 pt-28">
      <div className="mx-auto max-w-3xl rounded-3xl bg-white p-5 shadow-md">
        <h1 className="mb-3 text-xl font-bold">Sign Language Camera</h1>

        {failed ? (
          <div className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-4 rounded-3xl border border-slate-800 bg-black p-6 text-center">
            <p role="alert" className="font-semibold text-red-400">
              Could not reach the camera. Make sure the Python server (cam.py) is running on{' '}
              {STREAM_URL}.
            </p>
            <button
              type="button"
              onClick={() => {
                setFailed(false)
                setAttempt((a) => a + 1)
              }}
              className="cursor-pointer rounded-full bg-white px-6 py-2 font-semibold text-black hover:bg-jelly-light"
            >
              Try again
            </button>
          </div>
        ) : (
          <img
            key={attempt}
            src={STREAM_URL}
            alt="Live camera with sign language detection"
            onError={() => setFailed(true)}
            className="block aspect-[4/3] w-full rounded-3xl border border-slate-800 bg-black object-cover"
          />
        )}
      </div>
    </main>
  )
}

export default Camera