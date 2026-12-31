import { useRef, useState } from 'react'
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  ExternalLink,
  Gift,
  Mail,
  RotateCcw,
  ShieldAlert,
  Sparkles,
} from 'lucide-react'

const GOOGLE_FORM_URL = 'https://forms.gle/shTpoELrz55SzZGx6'

export default function GiveawayPage({ onNavigateHome }) {
  const [receiptPrinted, setReceiptPrinted] = useState(false)
  const [ticketId, setTicketId] = useState('')

  // Interactive 3D tilt & drag-to-orbit state
  const [tilt, setTilt] = useState({ rx: 4, ry: -8 })
  const [isDragging, setIsDragging] = useState(false)
  const dragStart = useRef({ x: 0, y: 0, rx: 4, ry: -8 })

  const handleClaimAndPrint = () => {
    const code = `EC-XYZ-${Math.floor(1000 + Math.random() * 9000)}`
    setTicketId(code)
    setReceiptPrinted(true)
    window.open(GOOGLE_FORM_URL, '_blank', 'noopener,noreferrer')
  }

  const handlePointerDown = (e) => {
    // Don't hijack clicks on buttons or links
    if (e.target.closest('button, a')) return
    setIsDragging(true)
    dragStart.current = { x: e.clientX, y: e.clientY, rx: tilt.rx, ry: tilt.ry }
  }

  const handlePointerMove = (e) => {
    if (isDragging) {
      const dx = e.clientX - dragStart.current.x
      const dy = e.clientY - dragStart.current.y
      setTilt({
        rx: Math.max(-22, Math.min(22, dragStart.current.rx - dy * 0.15)),
        ry: Math.max(-32, Math.min(32, dragStart.current.ry + dx * 0.18)),
      })
      return
    }
  }

  const handlePointerUp = () => {
    setIsDragging(false)
  }

  return (
    <div
      className="min-h-screen overflow-x-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-indigo-950 text-slate-100 select-none"
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
    >
      {/* Ambient 3D Stage Glow */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute top-16 left-1/2 -translate-x-1/2 w-[720px] h-[420px] rounded-full bg-indigo-600/20 blur-[120px]" />
        <div className="absolute bottom-0 left-1/3 w-[500px] h-[300px] rounded-full bg-emerald-500/10 blur-[120px]" />
      </div>

      {/* Top Bar */}
      <header className="sticky top-0 z-30 bg-slate-950/75 backdrop-blur-md border-b border-white/10">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
          <button
            type="button"
            onClick={onNavigateHome}
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-200 hover:text-white transition cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to GSoC Haven
          </button>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setTilt({ rx: 4, ry: -8 })}
              title="Reset 3D Angle"
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/15 text-slate-200 border border-white/10 transition cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              Reset 3D View
            </button>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full bg-amber-400/15 text-amber-300 border border-amber-400/30">
              <Gift className="w-3.5 h-3.5 text-amber-300" />
              First 350–400 Only
            </span>
          </div>
        </div>
      </header>

      <main className="relative z-10 max-w-5xl mx-auto px-4 sm:px-8 py-10 sm:py-12">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 animate-hero-1">
          <div className="inline-flex items-center gap-2 rounded-full bg-indigo-500/15 border border-indigo-400/30 px-4 py-1.5 text-xs font-bold text-indigo-200 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-indigo-300" />
            Year-End Giveaway from Elite Coders — Thanks for your support!
          </div>

          <h1 className="font-editorial text-4xl sm:text-6xl text-white leading-[1.05]">
            Free <span className="italic text-emerald-400">.xyz</span> Domain
            3D ATM
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-300">
            Free <strong>$15 .xyz domain for 1 year</strong> for the{' '}
            <strong>first 350–400 people</strong>. Drag the machine to rotate in
            3D, fill the form, and print your receipt!
          </p>
        </div>

        {/* True 3D Extruded ATM Stage */}
        <div
          className="relative mx-auto max-w-2xl py-4 cursor-grab active:cursor-grabbing"
          style={{ perspective: '1400px' }}
          onPointerDown={handlePointerDown}
        >
          {/* Floating 3D .xyz Token orbiting beside the ATM */}
          <div
            className="hidden md:flex absolute -right-12 top-16 z-20 w-24 h-24 rounded-full bg-gradient-to-br from-emerald-400 via-teal-500 to-indigo-600 p-1 shadow-[0_20px_50px_rgba(16,185,129,0.45)] animate-bounce"
            style={{
              animationDuration: '3.4s',
              transform: `rotateX(${tilt.rx * -1.2}deg) rotateY(${tilt.ry * 1.4}deg) translateZ(65px)`,
            }}
          >
            <div className="w-full h-full rounded-full bg-slate-950/90 border-2 border-emerald-300/60 flex flex-col items-center justify-center">
              <span className="font-mono text-base font-extrabold text-emerald-300">
                .xyz
              </span>
              <span className="font-mono text-[9px] font-bold text-amber-300">
                FREE 1 YR
              </span>
            </div>
          </div>

          {/* 3D ATM Box with Real Side, Top & Bottom Extruded Faces */}
          <div
            className="relative mx-auto transition-transform duration-150 ease-out"
            style={{
              transformStyle: 'preserve-3d',
              transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            }}
          >
            {/* Right 3D Cabinet Side Wall */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute top-3 bottom-3 right-0 w-14 bg-gradient-to-b from-slate-800 via-slate-900 to-slate-950 border border-slate-700/70 rounded-r-xl"
              style={{
                transformOrigin: 'right center',
                transform: 'rotateY(90deg) translateZ(0px)',
              }}
            />

            {/* Left 3D Cabinet Side Wall */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute top-3 bottom-3 left-0 w-14 bg-gradient-to-b from-slate-700 via-slate-800 to-slate-950 border border-slate-600/70 rounded-l-xl"
              style={{
                transformOrigin: 'left center',
                transform: 'rotateY(-90deg) translateZ(0px)',
              }}
            />

            {/* Top 3D Cabinet Roof */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute top-0 left-3 right-3 h-14 bg-gradient-to-r from-slate-600 via-slate-700 to-slate-800 border border-slate-500/50 rounded-t-xl"
              style={{
                transformOrigin: 'top center',
                transform: 'rotateX(90deg)',
              }}
            />

            {/* Floor Shadow */}
            <div
              aria-hidden="true"
              className="absolute -bottom-8 left-8 right-8 h-10 rounded-full bg-black/70 blur-xl"
              style={{ transform: 'translateZ(-40px)' }}
            />

            {/* Front 3D ATM Faceplate */}
            <div
              className="relative rounded-[32px] bg-gradient-to-b from-slate-700 via-slate-800 to-slate-900 p-4 sm:p-6 border-2 border-slate-500/50 shadow-[0_30px_70px_rgba(0,0,0,0.65),inset_0_2px_4px_rgba(255,255,255,0.2)]"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* 3D Protruding Top Marquee Hood */}
              <div
                className="rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-indigo-400/30 px-4 sm:px-5 py-3 mb-5 shadow-[0_10px_25px_rgba(0,0,0,0.45)] flex flex-wrap items-center justify-between gap-2"
                style={{ transform: 'translateZ(26px)' }}
              >
                <div className="flex items-center gap-2.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_12px_#34d399]" />
                  <span className="font-mono text-xs sm:text-sm font-bold tracking-wider text-white">
                    ELITE CODERS • ATM-2026
                  </span>
                </div>
                <span className="font-mono text-[11px] font-semibold px-2.5 py-1 rounded-md bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                  1 YEAR FREE .XYZ ($15)
                </span>
              </div>

              {/* 3D Recessed Digital Screen */}
              <div
                className="rounded-3xl bg-slate-950 p-2 shadow-[inset_0_8px_22px_rgba(0,0,0,0.95)] border border-slate-700/70"
                style={{ transform: 'translateZ(8px)', transformStyle: 'preserve-3d' }}
              >
                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0b1324] via-[#0f172a] to-[#090d16] p-5 sm:p-7 text-slate-100 border border-indigo-500/20">
                  <div className="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full bg-indigo-500/15 blur-2xl" />

                  {receiptPrinted ? (
                    <div className="text-center py-4 space-y-3">
                      <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-300">
                        <CheckCircle2 className="w-6 h-6" />
                      </div>
                      <h2 className="font-editorial text-3xl text-white">
                        Receipt Dispensed Below!
                      </h2>
                      <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
                        Thanks for submitting the form! Our team will verify your
                        entry and{' '}
                        <strong className="text-emerald-300">
                          mail your .xyz domain code within 2 hours
                        </strong>
                        . Make sure to redeem it today itself!
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-6" style={{ transformStyle: 'preserve-3d' }}>
                      {/* 3 Steps */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div className="rounded-xl bg-white/5 border border-white/10 p-3">
                          <div className="font-mono text-[10px] font-bold text-indigo-400 mb-1">
                            01 • FILL FORM
                          </div>
                          <p className="text-xs text-slate-300">
                            Filling the form is <strong>mandatory</strong> with{' '}
                            <strong>new credentials</strong>.
                          </p>
                        </div>
                        <div className="rounded-xl bg-white/5 border border-white/10 p-3">
                          <div className="font-mono text-[10px] font-bold text-emerald-400 mb-1">
                            02 • INSTANT RECEIPT
                          </div>
                          <p className="text-xs text-slate-300">
                            Your ATM receipt prints{' '}
                            <strong>instantly</strong> below when you open the form.
                          </p>
                        </div>
                        <div className="rounded-xl bg-white/5 border border-white/10 p-3">
                          <div className="font-mono text-[10px] font-bold text-amber-400 mb-1">
                            03 • CHECK MAIL
                          </div>
                          <p className="text-xs text-slate-300">
                            Domain code mailed within <strong>2 hours</strong>{' '}
                            after checking!
                          </p>
                        </div>
                      </div>

                      {/* Mandatory New Credentials Notice */}
                      <div className="flex items-start gap-2.5 rounded-xl bg-amber-500/10 border border-amber-400/30 px-3.5 py-2.5 text-xs text-amber-200">
                        <ShieldAlert className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                        <span>
                          <strong>Mandatory:</strong> Complete the Google Form
                          using <strong>new credentials</strong>. Duplicate or
                          incomplete entries will not receive a coupon.
                        </span>
                      </div>

                      {/* 3D Extruded Action Button */}
                      <div style={{ transform: 'translateZ(20px)' }}>
                        <button
                          type="button"
                          onClick={handleClaimAndPrint}
                          className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-500 hover:bg-indigo-400 active:translate-y-1 text-white font-bold text-sm sm:text-base py-3.5 shadow-[0_7px_0_#3730a3,0_14px_28px_rgba(99,102,241,0.4)] active:shadow-[0_2px_0_#3730a3] transition-all cursor-pointer"
                        >
                          Fill Mandatory Form &amp; Print Receipt
                          <ExternalLink className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* 3D Protruding Keypad & Card Slot Shelf */}
              <div
                className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4 items-center"
                style={{ transform: 'translateZ(22px)' }}
              >
                <div className="hidden sm:grid grid-cols-4 gap-1.5 rounded-2xl bg-slate-900/95 p-3 border border-slate-600/60 shadow-[0_8px_18px_rgba(0,0,0,0.45),inset_0_2px_6px_rgba(0,0,0,0.8)]">
                  {['1', '2', '3', 'CLR', '4', '5', '6', 'ENT', '7', '8', '9', '0'].map(
                    (key) => (
                      <div
                        key={key}
                        className={`h-7 rounded-md flex items-center justify-center font-mono text-[10px] font-bold shadow-[0_3px_0_#020617] ${
                          key === 'ENT'
                            ? 'bg-emerald-600 text-white'
                            : key === 'CLR'
                            ? 'bg-rose-600 text-white'
                            : 'bg-slate-700 text-slate-100'
                        }`}
                      >
                        {key}
                      </div>
                    )
                  )}
                </div>

                <div className="rounded-2xl bg-slate-900/95 p-3.5 border border-slate-600/60 shadow-[0_8px_18px_rgba(0,0,0,0.45),inset_0_2px_6px_rgba(0,0,0,0.8)] flex items-center justify-between">
                  <div>
                    <div className="font-mono text-[10px] text-slate-400 uppercase">
                      ATM Status
                    </div>
                    <div className="font-mono text-xs font-bold text-emerald-400">
                      {receiptPrinted ? 'RECEIPT ISSUED' : 'READY FOR CLAIM'}
                    </div>
                  </div>
                  <div className="w-16 h-2.5 rounded-full bg-black border border-slate-600 shadow-inner" />
                </div>
              </div>

              {/* 3D Receipt Dispenser Slot */}
              <div
                className="mt-5 rounded-2xl bg-slate-950 border-2 border-slate-600/70 p-4 shadow-[0_12px_24px_rgba(0,0,0,0.5),inset_0_4px_12px_rgba(0,0,0,0.9)]"
                style={{ transform: 'translateZ(18px)' }}
              >
                <div className="mx-auto max-w-sm h-3 rounded-full bg-black border border-slate-700 shadow-inner mb-3" />

                {receiptPrinted ? (
                  <div
                    className="animate-modal mx-auto max-w-sm rounded-xl bg-[#fffdf7] border-2 border-dashed border-slate-300 p-5 text-slate-900 shadow-[0_20px_40px_rgba(0,0,0,0.5)]"
                    style={{ transform: 'translateZ(30px) rotateX(-6deg)' }}
                  >
                    <div className="flex items-center justify-between border-b border-dashed border-slate-300 pb-2.5 mb-3">
                      <span className="font-mono text-[11px] font-bold text-slate-700">
                        ELITE CODERS RECEIPT
                      </span>
                      <span className="font-mono text-[11px] font-bold text-indigo-700">
                        #{ticketId}
                      </span>
                    </div>

                    <div className="text-sm font-bold text-slate-900 mb-1.5">
                      Free 1-Year .xyz Domain ($15 Value)
                    </div>

                    <div className="space-y-1.5 text-xs text-slate-700">
                      <div className="flex items-start gap-2">
                        <ShieldAlert className="w-3.5 h-3.5 text-rose-600 shrink-0 mt-0.5" />
                        <span>
                          <strong>Mandatory:</strong> Make sure you submit the
                          form with <strong>new credentials</strong>.
                        </span>
                      </div>
                      <div className="flex items-start gap-2">
                        <Mail className="w-3.5 h-3.5 text-indigo-600 shrink-0 mt-0.5" />
                        <span>
                          Your domain coupon will be{' '}
                          <strong>mailed within 2 hours</strong> after checking
                          your form submission.
                        </span>
                      </div>
                      <div className="flex items-start gap-2">
                        <Clock className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                        <span>
                          Limited to the <strong>first 350–400 claims</strong>.
                          Please redeem today itself!
                        </span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center font-mono text-[11px] text-slate-500 tracking-wider uppercase">
                    [ RECEIPT SLOT — CLICK FILL FORM TO PRINT INSTANT RECEIPT ]
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
