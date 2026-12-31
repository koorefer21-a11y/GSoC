import { useState } from 'react'
import confetti from 'canvas-confetti'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowLeft,
  Clock,
  ExternalLink,
  Flame,
  Mail,
  PartyPopper,
  ShieldAlert,
  Sparkles,
  Trophy,
  X,
} from 'lucide-react'

const GOOGLE_FORM_URL = 'https://forms.gle/shTpoELrz55SzZGx6'

function fireGiveawayConfetti() {
  confetti({
    particleCount: 95,
    spread: 80,
    origin: { y: 0.55 },
    colors: ['#fbbf24', '#34d399', '#f472b6', '#38bdf8', '#a78bfa'],
  })
  setTimeout(() => {
    confetti({
      particleCount: 55,
      angle: 60,
      spread: 55,
      origin: { x: 0.12, y: 0.65 },
      colors: ['#fbbf24', '#34d399', '#f472b6'],
    })
    confetti({
      particleCount: 55,
      angle: 120,
      spread: 55,
      origin: { x: 0.88, y: 0.65 },
      colors: ['#fbbf24', '#38bdf8', '#a78bfa'],
    })
  }, 180)
}

function GiftBoxSvg() {
  return (
    <svg
      viewBox="0 0 220 220"
      className="w-44 h-44 sm:w-52 sm:h-52 drop-shadow-[0_20px_35px_rgba(251,191,36,0.35)]"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Ambient Sparkles */}
      <path
        d="M34 52L38 62L48 66L38 70L34 80L30 70L20 66L30 62L34 52Z"
        fill="#FDE047"
      />
      <path
        d="M186 42L189 49L196 52L189 55L186 62L183 55L176 52L183 49L186 42Z"
        fill="#34D399"
      />
      <circle cx="176" cy="96" r="4" fill="#F472B6" />
      <circle cx="42" cy="112" r="3.5" fill="#38BDF8" />

      {/* Bow Loops */}
      <path
        d="M110 58C92 34 62 32 58 50C54 66 84 68 110 58Z"
        fill="#FB7185"
        stroke="#FFE4E6"
        strokeWidth="2"
      />
      <path
        d="M110 58C128 34 158 32 162 50C166 66 136 68 110 58Z"
        fill="#F43F5E"
        stroke="#FFE4E6"
        strokeWidth="2"
      />
      <circle cx="110" cy="59" r="10" fill="#E11D48" stroke="#FFE4E6" strokeWidth="2" />

      {/* Box Body */}
      <rect
        x="42"
        y="94"
        width="136"
        height="96"
        rx="14"
        fill="url(#boxGrad)"
      />
      {/* Box Body Shading */}
      <rect
        x="42"
        y="94"
        width="136"
        height="14"
        fill="#000000"
        fillOpacity="0.18"
      />

      {/* Vertical Ribbon on Body */}
      <rect x="96" y="94" width="28" height="96" fill="#F43F5E" />
      <rect x="106" y="94" width="8" height="96" fill="#FB7185" fillOpacity="0.55" />

      {/* Box Lid */}
      <rect
        x="32"
        y="64"
        width="156"
        height="34"
        rx="10"
        fill="url(#lidGrad)"
      />
      {/* Vertical Ribbon on Lid */}
      <rect x="96" y="64" width="28" height="34" fill="#E11D48" />
      <rect x="106" y="64" width="8" height="34" fill="#FB7185" fillOpacity="0.5" />

      {/* Gloss Highlight */}
      <rect
        x="40"
        y="70"
        width="44"
        height="6"
        rx="3"
        fill="#FFFFFF"
        fillOpacity="0.45"
      />

      <defs>
        <linearGradient id="boxGrad" x1="42" y1="94" x2="178" y2="190" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FBBF24" />
          <stop offset="1" stopColor="#D97706" />
        </linearGradient>
        <linearGradient id="lidGrad" x1="32" y1="64" x2="188" y2="98" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FDE047" />
          <stop offset="1" stopColor="#F59E0B" />
        </linearGradient>
      </defs>
    </svg>
  )
}

export default function GiveawayPage({ onNavigateHome }) {
  const [modalOpen, setModalOpen] = useState(false)

  const handleOpenGift = () => {
    fireGiveawayConfetti()
    setModalOpen(true)
  }

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#090d1a] text-white">
      {/* Ambient Stage Glow & Graffiti Watermarks */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-16 left-1/2 -translate-x-1/2 w-[780px] h-[420px] rounded-full bg-gradient-to-r from-amber-500/15 via-pink-500/10 to-emerald-500/15 blur-[130px]" />
        <div
          style={{ fontFamily: "'Permanent Marker', cursive" }}
          className="hidden lg:block absolute top-28 left-8 -rotate-12 text-5xl text-pink-400/15 tracking-wider"
        >
          2026 OUT!
        </div>
        <div
          style={{ fontFamily: "'Permanent Marker', cursive" }}
          className="hidden lg:block absolute top-36 right-8 rotate-12 text-5xl text-amber-300/15 tracking-wider"
        >
          HELLO 2027
        </div>
        <div
          style={{ fontFamily: "'Permanent Marker', cursive" }}
          className="hidden lg:block absolute bottom-16 left-10 rotate-6 text-4xl text-emerald-300/15"
        >
          FREE .XYZ
        </div>
      </div>

      {/* Top Bar */}
      <header className="sticky top-0 z-30 bg-[#090d1a]/90 backdrop-blur-md border-b border-white/15">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
          <button
            type="button"
            onClick={onNavigateHome}
            className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-amber-300 transition cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to GSoC Haven
          </button>

          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold px-3.5 py-1.5 rounded-full bg-amber-400 text-slate-950 shadow-[0_0_20px_rgba(251,191,36,0.4)]">
            <Flame className="w-3.5 h-3.5 fill-slate-950" />
            FIRST 350–400 ONLY
          </span>
        </div>
      </header>

      <main className="relative z-10 max-w-4xl mx-auto px-4 sm:px-8 py-10 sm:py-14 text-center">
        {/* Year-End Graffiti Hero */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="relative max-w-3xl mx-auto mb-10"
        >
          <span
            style={{ fontFamily: "'Permanent Marker', cursive" }}
            className="hidden sm:inline-block absolute -left-2 top-2 -rotate-12 px-3 py-1 rounded-lg bg-pink-500 text-white text-xs tracking-wide shadow-[4px_4px_0_#020617] border-2 border-white/80"
          >
            BYE 2026!
          </span>
          <span
            style={{ fontFamily: "'Permanent Marker', cursive" }}
            className="hidden sm:inline-block absolute -right-2 top-4 rotate-12 px-3 py-1 rounded-lg bg-cyan-400 text-slate-950 text-xs tracking-wide shadow-[4px_4px_0_#020617] border-2 border-white/80"
          >
            2027 DROP!
          </span>

          <div className="inline-flex items-center gap-2 rounded-full bg-slate-900 border border-amber-300/60 px-4 py-1.5 text-xs sm:text-sm font-bold text-amber-300 mb-4">
            <PartyPopper className="w-4 h-4 text-amber-300" />
            ELITE CODERS YEAR-END BASH • THANKS FOR YOUR SUPPORT!
          </div>

          <h1 className="font-editorial text-4xl sm:text-6xl text-white leading-[1.06]">
            Year-End{' '}
            <span
              style={{ fontFamily: "'Permanent Marker', cursive" }}
              className="inline-block -rotate-2 px-2 text-amber-300 drop-shadow-[0_4px_14px_rgba(251,191,36,0.45)]"
            >
              MEGA GIVEAWAY
            </span>
          </h1>

          <div
            style={{ fontFamily: "'Permanent Marker', cursive" }}
            className="mt-2 text-xl sm:text-2xl text-emerald-300 tracking-wide rotate-1"
          >
            ★ FREE $15 .XYZ DOMAINS ★
          </div>

          <p className="mt-3 text-sm sm:text-base text-slate-200 max-w-xl mx-auto leading-relaxed">
            Closing out <strong className="text-white">2026</strong> with a bang!{' '}
            <strong className="text-white">Elite Coders</strong> is giving away{' '}
            <strong className="text-amber-300">
              1-Year FREE .xyz Domain Coupons
            </strong>{' '}
            for the first 350–400 people. Tap the gift below to claim!
          </p>

          <div className="mt-5 inline-flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-950/90 border border-emerald-400/70 px-3.5 py-1.5 text-xs font-bold text-emerald-200">
              <Trophy className="w-3.5 h-3.5 text-emerald-300" />
              $15.00 → $0.00 FREE (1 Year)
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-pink-950/90 border border-pink-400/70 px-3.5 py-1.5 text-xs font-bold text-pink-200">
              <Sparkles className="w-3.5 h-3.5 text-pink-300" />
              2026 → 2027 Year-End Special
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-950/90 border border-amber-400/70 px-3.5 py-1.5 text-xs font-bold text-amber-200">
              <Clock className="w-3.5 h-3.5 text-amber-300" />
              Mailed in 2 Hours • Redeem Today
            </span>
          </div>
        </motion.div>

        {/* Interactive SVG Gift Box */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', stiffness: 220, damping: 18 }}
          className="flex flex-col items-center justify-center py-4"
        >
          <motion.button
            type="button"
            onClick={handleOpenGift}
            whileHover={{ scale: 1.07, rotate: -2 }}
            whileTap={{ scale: 0.94 }}
            className="group relative flex flex-col items-center justify-center p-6 rounded-3xl bg-slate-900/70 border border-amber-400/40 shadow-[0_24px_60px_rgba(251,191,36,0.22)] hover:border-amber-300 transition-colors cursor-pointer"
          >
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 2.3, ease: 'easeInOut' }}
            >
              <GiftBoxSvg />
            </motion.div>

            <span
              style={{ fontFamily: "'Permanent Marker', cursive" }}
              className="mt-2 text-xl sm:text-2xl text-amber-300 tracking-wide group-hover:text-amber-200 transition-colors"
            >
              TAP TO UNWRAP GIFT!
            </span>
            <span className="mt-1 text-xs font-medium text-slate-300">
              Click to reveal your Elite Coders Year-End Prize
            </span>
          </motion.button>
        </motion.div>
      </main>

      {/* Simple Material-UI Style Winner Popup Dialog */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-xs p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 10 }}
              transition={{ type: 'spring', stiffness: 280, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md rounded-2xl bg-white text-slate-900 shadow-[0_24px_48px_rgba(0,0,0,0.45)] overflow-hidden"
            >
              {/* Material Top Accent */}
              <div className="h-2 w-full bg-gradient-to-r from-amber-400 via-pink-500 to-emerald-500" />

              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close dialog"
                className="absolute top-4 right-4 w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-500 hover:text-slate-800 transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="p-6 sm:p-7">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 px-3 py-1 text-xs font-bold mb-3">
                  <Trophy className="w-3.5 h-3.5" />
                  ELITE CODERS YEAR-END GIVEAWAY
                </div>

                <h2 className="text-2xl font-bold text-slate-900 leading-snug">
                  You Won a $15 .xyz Domain! 🎉
                </h2>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  Claim your <strong>free 1-year .xyz domain</strong> (for the
                  first 350–400 participants only).
                </p>

                {/* Clean Material Info List */}
                <div className="mt-5 space-y-3 rounded-xl bg-slate-50 border border-slate-200/80 p-4 text-xs sm:text-sm text-slate-700">
                  <div className="flex items-start gap-2.5">
                    <ShieldAlert className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                    <span>
                      <strong>Mandatory:</strong> Fill the claim form using{' '}
                      <strong>new credentials</strong>.
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Mail className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                    <span>
                      Your domain coupon code will be{' '}
                      <strong>mailed within 2 hours</strong> after checking.
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Clock className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <span>
                      Please <strong>redeem it today itself</strong> before the
                      year-end drop closes!
                    </span>
                  </div>
                </div>

                {/* Material Dialog Actions */}
                <div className="mt-6 flex flex-col sm:flex-row-reverse gap-2.5">
                  <a
                    href={GOOGLE_FORM_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm px-5 py-3 shadow-md transition"
                  >
                    Fill Claim Form
                    <ExternalLink className="w-4 h-4" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="rounded-xl px-4 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-100 transition cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
