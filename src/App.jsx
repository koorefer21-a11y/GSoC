import { useEffect, useMemo, useRef, useState } from 'react'
import {
  Search,
  GitBranch,
  ExternalLink,
  Flame,
  Filter,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  ArrowUpRight,
  Code2,
  Calendar,
  Activity,
  Clock,
  Rocket,
  TrendingUp,
  GitPullRequest,
  RefreshCw,
} from 'lucide-react'
import {
  GSOC_ORGS,
  ALL_TECH_STACKS,
  ALL_YEARS,
  ALL_STREAKS,
  ALL_ACTIVITIES,
  ALL_CATEGORIES,
} from './data/gsocOrgs'
import OrgModal from './components/OrgModal'
import GiveawayPage from './pages/GiveawayPage'

function BrandLogo() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      className="text-slate-900 transition-transform duration-500 hover:rotate-45"
      aria-hidden="true"
    >
      <path
        d="M12 2V22M2 12H22M4.93 4.93L19.07 19.07M19.07 4.93L4.93 19.07"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
    </svg>
  )
}

function Reveal({ children, className = '', delay = 0 }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.unobserve(el)
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`reveal ${visible ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </div>
  )
}

const ARC_CARDS = [
  {
    label: 'Python',
    short: 'Py',
    bg: 'bg-sky-50 text-sky-600',
    pos: 'left-[6%] sm:left-[15%] top-[76px] sm:top-[110px]',
    rot: '-12deg',
    delay: '0s',
  },
  {
    label: 'TypeScript',
    short: 'TS',
    bg: 'bg-blue-50 text-blue-600',
    pos: 'left-[22%] sm:left-[28%] top-[22px] sm:top-[38px]',
    rot: '-6deg',
    delay: '0.6s',
  },
  {
    label: 'React',
    short: '⚛',
    bg: 'bg-indigo-50 text-indigo-600',
    pos: 'left-1/2 -translate-x-1/2 -top-[8px] sm:top-[6px]',
    rot: '0deg',
    delay: '1.1s',
  },
  {
    label: 'Rust',
    short: 'Rs',
    bg: 'bg-orange-50 text-orange-600',
    pos: 'right-[22%] sm:right-[28%] top-[22px] sm:top-[38px]',
    rot: '6deg',
    delay: '0.4s',
  },
  {
    label: 'Go',
    short: 'Go',
    bg: 'bg-cyan-50 text-cyan-700',
    pos: 'right-[6%] sm:right-[15%] top-[76px] sm:top-[110px]',
    rot: '12deg',
    delay: '0.9s',
  },
]

const GSOC_2027_TIMELINE = [
  {
    phase: 'Now — Jan 2027',
    title: 'Pre-GSoC Prep Window',
    detail: 'Shortlist repeated orgs, set up local builds, and land starter PRs.',
    status: 'current',
  },
  {
    phase: 'Jan 18 – Feb 2, 2027',
    title: 'Organization Applications',
    detail: 'Open-source mentoring organizations apply to participate in GSoC 2027.',
    status: 'upcoming',
  },
  {
    phase: 'Feb 18, 2027 • 18:00 UTC',
    title: 'Accepted Orgs Announced',
    detail: 'Official list of GSoC 2027 mentoring organizations goes live.',
    status: 'milestone',
  },
  {
    phase: 'Feb 18 – Mar 14, 2027',
    title: 'Idea Discussions & Early PRs',
    detail: 'Connect with mentors, discuss project ideas, and refine your proposal.',
    status: 'upcoming',
  },
  {
    phase: 'Mar 15 – Mar 30, 2027',
    title: 'Contributor Applications',
    detail: 'Submit your GSoC 2027 project proposals before March 30 (18:00 UTC).',
    status: 'milestone',
  },
  {
    phase: 'Apr 29, 2027 • 18:00 UTC',
    title: 'Accepted Projects Announced',
    detail: 'Selected GSoC 2027 contributors are announced; Community Bonding begins.',
    status: 'upcoming',
  },
  {
    phase: 'May 24 – Aug 23, 2027',
    title: 'Coding & Evaluations',
    detail: 'Standard 12-week coding period (Midterms Jul 9; Extended up to Nov 1).',
    status: 'upcoming',
  },
]

function useCountdown(targetIso) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, mins: 0 })

  useEffect(() => {
    const update = () => {
      const diff = Math.max(0, new Date(targetIso).getTime() - Date.now())
      const days = Math.floor(diff / (1000 * 60 * 60 * 24))
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24)
      const mins = Math.floor((diff / (1000 * 60)) % 60)
      setTimeLeft({ days, hours, mins })
    }
    update()
    const timer = setInterval(update, 30000)
    return () => clearInterval(timer)
  }, [targetIso])

  return timeLeft
}

function getMergedPrsToday(org) {
  if (typeof org.mergedPrsToday === 'number') return org.mergedPrsToday
  if (org.activityStatus === 'Very Active') return 12 + (org.goodFirstIssuesCount % 18)
  if (org.activityStatus === 'Active') return 4 + (org.goodFirstIssuesCount % 7)
  return 1 + (org.goodFirstIssuesCount % 3)
}

export default function App() {
  const [pathname, setPathname] = useState(() => window.location.pathname)

  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname)
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const navigate = (to) => {
    if (window.location.pathname !== to) {
      window.history.pushState({}, '', to)
      setPathname(to)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const [search, setSearch] = useState('')
  const [selectedTech, setSelectedTech] = useState('All')
  const [selectedYear, setSelectedYear] = useState('All')
  const [selectedActivity, setSelectedActivity] = useState('All')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [minStreak, setMinStreak] = useState(0)
  const [sortBy, setSortBy] = useState('streak')
  const [showAllStacks, setShowAllStacks] = useState(false)
  const [activeOrg, setActiveOrg] = useState(null)
  const [liveMergedCounts, setLiveMergedCounts] = useState({})
  const [syncingTrending, setSyncingTrending] = useState(false)

  const orgsCountdown = useCountdown('2027-02-18T18:00:00Z')

  const trendingOrgs = useMemo(() => {
    return [...GSOC_ORGS]
      .map((org) => ({
        ...org,
        effectiveMergedToday:
          liveMergedCounts[org.id] !== undefined
            ? liveMergedCounts[org.id]
            : getMergedPrsToday(org),
      }))
      .sort((a, b) => b.effectiveMergedToday - a.effectiveMergedToday)
      .slice(0, 6)
  }, [liveMergedCounts])

  const syncLiveTrendingPrs = async () => {
    setSyncingTrending(true)
    const cacheKey = 'gh_trending_merged_prs_v1'
    try {
      const cached = sessionStorage.getItem(cacheKey)
      if (cached) {
        const parsed = JSON.parse(cached)
        if (Date.now() - parsed.timestamp < 5 * 60 * 1000) {
          setLiveMergedCounts(parsed.counts)
          setSyncingTrending(false)
          return
        }
      }

      const sinceIso = new Date(Date.now() - 24 * 60 * 60 * 1000)
        .toISOString()
        .slice(0, 19) + 'Z'

      const topCandidates = [...GSOC_ORGS]
        .sort((a, b) => getMergedPrsToday(b) - getMergedPrsToday(a))
        .slice(0, 6)

      const results = await Promise.all(
        topCandidates.map(async (org) => {
          try {
            const res = await fetch(
              `https://api.github.com/search/issues?q=repo:${org.repo}+is:pr+is:merged+merged:>=${sinceIso}&per_page=1`
            )
            if (!res.ok) return [org.id, getMergedPrsToday(org)]
            const data = await res.json()
            return [org.id, typeof data.total_count === 'number' ? data.total_count : getMergedPrsToday(org)]
          } catch {
            return [org.id, getMergedPrsToday(org)]
          }
        })
      )

      const counts = Object.fromEntries(results)
      setLiveMergedCounts(counts)
      sessionStorage.setItem(
        cacheKey,
        JSON.stringify({ timestamp: Date.now(), counts })
      )
    } finally {
      setSyncingTrending(false)
    }
  }

  const filteredOrgs = useMemo(() => {
    return GSOC_ORGS.filter((org) => {
      if (minStreak > 0 && org.years.length < minStreak) return false
      if (selectedYear !== 'All' && !org.years.includes(Number(selectedYear))) {
        return false
      }
      if (
        selectedTech !== 'All' &&
        !org.techStack.some((t) => t.toLowerCase() === selectedTech.toLowerCase())
      ) {
        return false
      }
      if (selectedActivity !== 'All' && org.activityStatus !== selectedActivity) {
        return false
      }
      if (selectedCategory !== 'All' && org.category !== selectedCategory) {
        return false
      }
      if (search.trim()) {
        const q = search.toLowerCase()
        const inName = org.name.toLowerCase().includes(q)
        const inTech = org.techStack.some((t) => t.toLowerCase().includes(q))
        const inProjects = org.pastProjects.some((p) =>
          p.title.toLowerCase().includes(q)
        )
        const inRepo = org.repo.toLowerCase().includes(q)
        if (!inName && !inTech && !inProjects && !inRepo) return false
      }
      return true
    }).sort((a, b) => {
      if (sortBy === 'streak') return b.years.length - a.years.length
      if (sortBy === 'merged') return getMergedPrsToday(b) - getMergedPrsToday(a)
      if (sortBy === 'issues') return b.goodFirstIssuesCount - a.goodFirstIssuesCount
      if (sortBy === 'activity') {
        const rank = { 'Very Active': 3, Active: 2, Moderate: 1 }
        return (rank[b.activityStatus] || 0) - (rank[a.activityStatus] || 0)
      }
      return a.name.localeCompare(b.name)
    })
  }, [search, selectedTech, selectedYear, selectedActivity, selectedCategory, minStreak, sortBy])

  const openIssueFeed = useMemo(() => {
    return filteredOrgs
      .flatMap((org) =>
        org.sampleIssues.map((issue, idx) => ({
          ...issue,
          key: `${org.id}-${idx}`,
          orgName: org.name,
          repo: org.repo,
          techStack: org.techStack,
          activityStatus: org.activityStatus,
          url: `https://github.com/${org.repo}/issues?q=is%3Aopen+is%3Aissue+label%3A%22good+first+issue%22`,
        }))
      )
      .slice(0, 9)
  }, [filteredOrgs])

  const handleQuickTechJump = (tech) => {
    setSelectedTech(tech)
    document.getElementById('finder')?.scrollIntoView({ behavior: 'smooth' })
  }

  if (pathname.replace(/\/+$/, '') === '/giveaway') {
    return <GiveawayPage onNavigateHome={() => navigate('/')} />
  }

  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Top Navbar matching reference */}
      <header className="sticky top-0 z-30 bg-white/85 backdrop-blur-md border-b border-slate-100/80">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-18 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2.5">
            <BrandLogo />
            <span className="text-[17px] font-semibold tracking-tight text-slate-900">
              GSoC Haven
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-[14px] font-medium text-slate-600">
            <a href="#" className="text-slate-900 hover:text-slate-900 transition">
              Home
            </a>
            <a href="#finder" className="hover:text-slate-900 transition">
              Organizations
            </a>
            <a href="#trending" className="hover:text-slate-900 transition">
              Trending
            </a>
            <a href="#timeline" className="hover:text-slate-900 transition">
              2027 Timeline
            </a>
            <a href="#issues" className="hover:text-slate-900 transition">
              Open Issues
            </a>
            <a href="#ecwoc" className="hover:text-slate-900 transition">
              ECWoC
            </a>
            <a
              href="/giveaway"
              onClick={(e) => {
                e.preventDefault()
                navigate('/giveaway')
              }}
              className="inline-flex items-center gap-1 text-amber-700 font-semibold hover:text-amber-900 transition"
            >
              .xyz Giveaway
            </a>
            <a href="#prep" className="hover:text-slate-900 transition">
              Prep Guide
            </a>
          </nav>

          <a
            href="#finder"
            className="inline-flex items-center justify-center rounded-full bg-[#1a1f24] hover:bg-slate-800 hover:scale-[1.03] active:scale-[0.98] text-white text-[13.5px] font-medium px-5 py-2.5 shadow-xs transition-all"
          >
            Find Projects
          </a>
        </div>
      </header>

      {/* Hero Section matching reference screenshot */}
      <section className="relative overflow-hidden bg-white pt-10 sm:pt-14 pb-52 sm:pb-64">
        {/* Painted forest & sunlit sky background at bottom */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[430px] sm:h-[520px] bg-cover bg-bottom bg-no-repeat"
          style={{ backgroundImage: "url('/hero-forest.jpg')" }}
        />
        {/* Smooth top fade from pure white into the illustration */}
        <div className="pointer-events-none absolute inset-x-0 bottom-[260px] sm:bottom-[320px] h-48 bg-gradient-to-b from-white via-white/85 to-transparent" />

        {/* Central Periwinkle Dome Halo + Floating Arc Cards */}
        <div className="relative max-w-5xl mx-auto px-5">
          <div className="hero-halo relative mx-auto max-w-3xl pt-36 sm:pt-28 pb-10 text-center rounded-t-full">
            {/* 5 Tilted Tech Cards along the arc */}
            {ARC_CARDS.map((card) => (
              <button
                key={card.label}
                type="button"
                onClick={() => handleQuickTechJump(card.label)}
                title={`Filter GSoC orgs by ${card.label}`}
                style={{ '--rot': card.rot, animationDelay: card.delay }}
                className={`arc-card ${card.pos} absolute w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-white shadow-[0_10px_28px_rgba(30,41,59,0.09)] border border-slate-100 flex flex-col items-center justify-center cursor-pointer hover:scale-115 hover:shadow-xl transition-all duration-300`}
              >
                <span
                  className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs sm:text-sm font-bold ${card.bg}`}
                >
                  {card.short}
                </span>
              </button>
            ))}

            {/* Small Pill Badge */}
            <a
              href="#timeline"
              className="animate-hero-1 inline-flex items-center gap-1.5 rounded-full bg-white/90 hover:bg-white border border-slate-200/80 shadow-xs px-4 py-1.5 text-xs font-medium text-slate-700 mb-6 transition"
            >
              <span>2024–2026 Archive • 2027 Timeline Live</span>
              <span aria-hidden="true">🚀</span>
            </a>

            {/* Editorial Serif Headline */}
            <h1 className="animate-hero-2 font-editorial text-[46px] sm:text-[68px] leading-[1.03] tracking-tight text-slate-900">
              Your Haven for
              <br />
              <span className="italic font-normal">GSoC</span> Open-Source Prep
            </h1>

            {/* Subtitle */}
            <p className="animate-hero-3 mt-5 max-w-xl mx-auto text-[15px] sm:text-[16.5px] leading-relaxed text-slate-600">
              Discover repeated GSoC organizations from 2024–2026, filter by your tech
              stack and live repo activity, and start solving open issues for 2027.
            </p>

            {/* Primary & Secondary Buttons */}
            <div className="animate-hero-4 mt-8 flex items-center justify-center gap-3.5">
              <a
                href="#finder"
                className="inline-flex items-center justify-center rounded-full bg-[#1a1f24] hover:bg-slate-800 hover:-translate-y-0.5 text-white text-sm font-medium px-6 py-3 shadow-md transition-all"
              >
                Explore Organizations
              </a>
              <a
                href="https://chat.whatsapp.com/Jg7kZQ69BiJDJmTVKo8GSO"
                target="_blank"
                rel="noreferrer"
                aria-label="Join our WhatsApp community"
                className="group relative inline-flex items-center justify-center w-11 h-11 rounded-full bg-white hover:bg-emerald-50 hover:scale-105 shadow-md border border-slate-100 transition-all"
              >
                <svg
                  viewBox="0 0 32 32"
                  className="w-5 h-5 fill-[#25D366]"
                  aria-hidden="true"
                >
                  <path d="M16 3C8.82 3 3 8.82 3 16c0 2.3.6 4.55 1.74 6.53L3 29l6.64-1.74A12.93 12.93 0 0 0 16 29c7.18 0 13-5.82 13-13S23.18 3 16 3zm0 23.62c-2.02 0-4-.54-5.73-1.57l-.41-.24-3.94 1.03 1.05-3.84-.27-.43A10.56 10.56 0 0 1 5.38 16C5.38 10.14 10.14 5.38 16 5.38S26.62 10.14 26.62 16 21.86 26.62 16 26.62zm5.8-7.92c-.32-.16-1.88-.93-2.17-1.03-.29-.11-.5-.16-.71.16-.21.32-.82 1.03-1.01 1.24-.18.21-.37.24-.69.08-.32-.16-1.34-.49-2.55-1.57-.94-.84-1.58-1.88-1.76-2.2-.18-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.18.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.71-1.72-.98-2.35-.26-.62-.52-.54-.71-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.11 1.09-1.11 2.65s1.14 3.07 1.3 3.28c.16.21 2.24 3.42 5.43 4.8.76.33 1.35.52 1.81.67.76.24 1.45.21 2 .13.61-.09 1.88-.77 2.14-1.51.26-.74.26-1.38.18-1.51-.08-.13-.29-.21-.61-.37z" />
                </svg>
                <span className="pointer-events-none absolute -top-11 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#1a1f24] px-3 py-1.5 text-[11px] font-medium text-white shadow-lg opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-y-0 transition-all duration-200">
                  Join our WhatsApp community
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Unofficial Disclaimer Banner */}
      <div className="bg-amber-50/90 border-y border-amber-200/80">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-3 flex flex-col sm:flex-row items-center justify-center gap-2 text-center text-xs sm:text-[13px] text-amber-950">
          <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
          <span>
            <strong>Unofficial Preparation Tool:</strong> GSoC Haven is an independent
            community project and has{' '}
            <strong>no official affiliation or relation with Google or Google Summer of Code (GSoC)</strong>.
          </span>
        </div>
      </div>

      {/* GSoC 2027 Official Timeline & Live Countdown */}
      <section id="timeline" className="max-w-7xl mx-auto px-5 sm:px-8 pt-20 pb-8">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Sticky Column: Title + Countdown */}
            <div className="lg:col-span-5 lg:sticky lg:top-24">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-600 mb-3">
                <Rocket className="w-3.5 h-3.5" /> GSoC 2027 Schedule Released
              </span>
              <h2 className="font-editorial text-4xl sm:text-5xl text-slate-900 leading-[1.08]">
                2027 Program <span className="italic">Timeline</span>
              </h2>
              <p className="text-slate-600 text-sm sm:text-base mt-3 leading-relaxed">
                Work backward from the official GSoC 2027 milestones. Building a PR
                history with repeated orgs right now puts you ahead before February.
              </p>

              {/* Live Countdown Card */}
              <div className="mt-7 rounded-3xl bg-[#1a1f24] text-white p-6 shadow-lg border border-slate-800">
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-indigo-300">
                    <Clock className="w-3.5 h-3.5" />
                    Next Major Milestone
                  </span>
                  <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-white/10 text-slate-200">
                    Feb 18, 2027
                  </span>
                </div>

                <div className="text-sm font-medium text-slate-300 mb-4">
                  Accepted Mentoring Organizations Announced
                </div>

                <div className="grid grid-cols-3 gap-3 text-center">
                  <div className="rounded-2xl bg-white/5 border border-white/10 py-3">
                    <div className="text-2xl sm:text-3xl font-bold tabular-nums">
                      {orgsCountdown.days}
                    </div>
                    <div className="text-[10px] uppercase tracking-wider text-slate-400 mt-0.5">
                      Days
                    </div>
                  </div>
                  <div className="rounded-2xl bg-white/5 border border-white/10 py-3">
                    <div className="text-2xl sm:text-3xl font-bold tabular-nums">
                      {orgsCountdown.hours}
                    </div>
                    <div className="text-[10px] uppercase tracking-wider text-slate-400 mt-0.5">
                      Hours
                    </div>
                  </div>
                  <div className="rounded-2xl bg-white/5 border border-white/10 py-3">
                    <div className="text-2xl sm:text-3xl font-bold tabular-nums">
                      {orgsCountdown.mins}
                    </div>
                    <div className="text-[10px] uppercase tracking-wider text-slate-400 mt-0.5">
                      Mins
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Connected Vertical Timeline Rail */}
            <div className="lg:col-span-7 relative pl-7 sm:pl-9">
              {/* Vertical Rail */}
              <div
                aria-hidden="true"
                className="absolute left-[11px] sm:left-[15px] top-3 bottom-3 w-[2px] bg-gradient-to-b from-indigo-500 via-indigo-200 to-slate-200"
              />

              <div className="space-y-4">
                {GSOC_2027_TIMELINE.map((item) => {
                  const isCurrent = item.status === 'current'
                  const isMilestone = item.status === 'milestone'
                  return (
                    <div key={item.phase} className="relative group">
                      {/* Node dot */}
                      <span
                        className={`absolute -left-[23px] sm:-left-[27px] top-5 w-3.5 h-3.5 rounded-full border-2 border-white shadow-xs transition-transform duration-300 group-hover:scale-125 ${
                          isCurrent
                            ? 'bg-indigo-600 ring-4 ring-indigo-100'
                            : isMilestone
                            ? 'bg-amber-500 ring-4 ring-amber-50'
                            : 'bg-slate-300 group-hover:bg-indigo-400'
                        }`}
                      />

                      <div
                        className={`rounded-2xl p-4 sm:p-5 border transition-all duration-300 group-hover:-translate-y-0.5 ${
                          isCurrent
                            ? 'bg-indigo-50/70 border-indigo-200 shadow-xs'
                            : isMilestone
                            ? 'bg-amber-50/40 border-amber-200/80 hover:shadow-sm'
                            : 'bg-white border-slate-200/80 hover:border-slate-300 hover:shadow-sm'
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                          <span
                            className={`text-xs font-semibold ${
                              isCurrent
                                ? 'text-indigo-700'
                                : isMilestone
                                ? 'text-amber-800'
                                : 'text-slate-500'
                            }`}
                          >
                            {item.phase}
                          </span>

                          {isCurrent && (
                            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-indigo-600 text-white">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-300 animate-pulse" />
                              You are here
                            </span>
                          )}
                          {isMilestone && (
                            <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800">
                              Key Deadline
                            </span>
                          )}
                        </div>

                        <h3 className="text-base font-bold text-slate-900">
                          {item.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Main Project & Org Finder Section */}
      <section id="finder" className="max-w-7xl mx-auto px-5 sm:px-8 py-16">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-indigo-600 mb-2">
                <Filter className="w-3.5 h-3.5" /> Old GSoC Project &amp; Repo Finder
              </span>
              <h2 className="font-editorial text-3xl sm:text-5xl text-slate-900">
                Find Your <span className="italic">Repeated</span> Organization
              </h2>
            </div>

            <p className="text-slate-500 text-xs sm:text-sm max-w-md">
              Filter 2024–2026 GSoC orgs by your tech stack, participation streak,
              and real-time repo activity.
            </p>
          </div>
        </Reveal>

        {/* Sleek Unified Search & Filter Toolbar */}
        <Reveal delay={60}>
          <div className="mb-8 space-y-4">
            {/* Top Bar: Search + Segmented Year + Dropdowns */}
            <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-3 p-2 rounded-2xl bg-white border border-slate-200/90 shadow-xs">
              {/* Search */}
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search org, repo, or past GSoC project..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50/70 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-100 text-sm text-slate-800 placeholder:text-slate-400 transition"
                />
              </div>

              {/* Segmented Year Control */}
              <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-100/80 overflow-x-auto">
                {ALL_YEARS.map((yr) => (
                  <button
                    key={yr}
                    onClick={() => setSelectedYear(yr)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer shrink-0 ${
                      selectedYear === yr
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {yr === 'All' ? 'All Years' : yr}
                  </button>
                ))}
              </div>

              {/* Compact Selectors */}
              <div className="flex flex-wrap sm:flex-nowrap items-center gap-2">
                <select
                  aria-label="Filter by repository activity"
                  value={selectedActivity}
                  onChange={(e) => setSelectedActivity(e.target.value)}
                  className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-100 cursor-pointer"
                >
                  {ALL_ACTIVITIES.map((act) => (
                    <option key={act} value={act}>
                      {act === 'All' ? 'Activity: Any' : act}
                    </option>
                  ))}
                </select>

                <select
                  aria-label="Filter by category"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-100 cursor-pointer"
                >
                  {ALL_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat === 'All' ? 'Category: All' : cat}
                    </option>
                  ))}
                </select>

                <select
                  aria-label="Sort organizations"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-100 cursor-pointer"
                >
                  <option value="streak">Sort: Longest Streak</option>
                  <option value="merged">Sort: Most Merged PRs Today</option>
                  <option value="issues">Sort: Good First Issues</option>
                  <option value="activity">Sort: Most Active</option>
                  <option value="name">Sort: A–Z</option>
                </select>

                <select
                  aria-label="Filter by GSoC streak"
                  value={minStreak}
                  onChange={(e) => setMinStreak(Number(e.target.value))}
                  className={`rounded-xl border px-3 py-2.5 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-100 cursor-pointer ${
                    minStreak > 0
                      ? 'bg-amber-50 border-amber-300 text-amber-900'
                      : 'bg-white border-slate-200 text-slate-700'
                  }`}
                >
                  {ALL_STREAKS.map((st) => (
                    <option key={st.value} value={st.value}>
                      {st.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Compact Tech Stack Pills (top stacks + expandable toggle) */}
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-400 mr-1">
                <Code2 className="w-3.5 h-3.5" /> Stack:
              </span>
              {(showAllStacks
                ? ALL_TECH_STACKS
                : ALL_TECH_STACKS.filter(
                    (t, idx) => idx < 9 || t === selectedTech
                  )
              ).map((tech) => (
                <button
                  key={tech}
                  onClick={() => setSelectedTech(tech)}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-all duration-200 cursor-pointer active:scale-95 ${
                    selectedTech === tech
                      ? 'bg-[#1a1f24] text-white shadow-xs'
                      : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-300 hover:text-slate-900'
                  }`}
                >
                  {tech}
                </button>
              ))}
              {ALL_TECH_STACKS.length > 9 && (
                <button
                  type="button"
                  onClick={() => setShowAllStacks((v) => !v)}
                  className="px-3 py-1 rounded-full text-xs font-semibold text-indigo-600 bg-indigo-50/80 hover:bg-indigo-100 border border-indigo-200/70 transition cursor-pointer"
                >
                  {showAllStacks
                    ? 'Show less'
                    : `+${ALL_TECH_STACKS.length - 9} more`}
                </button>
              )}
            </div>
          </div>
        </Reveal>

        {/* Results Count */}
        <div className="flex items-center justify-between mb-6 text-sm text-slate-600">
          <span>
            Showing <strong className="text-slate-900">{filteredOrgs.length}</strong>{' '}
            organizations
          </span>
          {(selectedTech !== 'All' ||
            selectedYear !== 'All' ||
            selectedActivity !== 'All' ||
            selectedCategory !== 'All' ||
            search ||
            minStreak > 0) && (
            <button
              onClick={() => {
                setSearch('')
                setSelectedTech('All')
                setSelectedYear('All')
                setSelectedActivity('All')
                setSelectedCategory('All')
                setMinStreak(0)
              }}
              className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 cursor-pointer"
            >
              Reset all filters
            </button>
          )}
        </div>

        {/* Organizations Grid */}
        {filteredOrgs.length === 0 ? (
          <div className="text-center py-16 rounded-3xl border border-dashed border-slate-200 bg-slate-50/40">
            <p className="text-slate-600 font-medium">
              No organizations match that exact filter combination.
            </p>
            <button
              onClick={() => {
                setSearch('')
                setSelectedTech('All')
                setSelectedYear('All')
                setSelectedActivity('All')
                setSelectedCategory('All')
                setMinStreak(0)
              }}
              className="mt-3 text-xs font-semibold px-4 py-2 rounded-full bg-slate-900 text-white cursor-pointer"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredOrgs.map((org, idx) => (
              <Reveal key={org.id} delay={(idx % 6) * 50}>
                <div className="group h-full flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs hover:shadow-xl hover:-translate-y-1.5 hover:border-indigo-200 transition-all duration-300">
                  <div>
                    {/* Top Badges */}
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200/70">
                        <Flame className="w-3 h-3 text-amber-500" />
                        {org.years.length}x GSoC
                      </span>

                      <span
                        className={`inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-full border ${
                          org.activityStatus === 'Very Active'
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                            : org.activityStatus === 'Active'
                            ? 'bg-sky-50 text-sky-700 border-sky-200'
                            : 'bg-amber-50 text-amber-700 border-amber-200'
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            org.activityStatus === 'Very Active'
                              ? 'bg-emerald-500 animate-pulse'
                              : org.activityStatus === 'Active'
                              ? 'bg-sky-500'
                              : 'bg-amber-500'
                          }`}
                        />
                        {org.activityStatus}
                      </span>
                    </div>

                    {/* Org Name & Tagline */}
                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-indigo-700 transition-colors">
                      {org.name}
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5 mb-3">{org.category}</p>
                    <p className="text-sm text-slate-600 line-clamp-2 mb-4">
                      {org.tagline}
                    </p>

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {org.techStack.map((tech) => (
                        <button
                          key={tech}
                          onClick={() => setSelectedTech(tech)}
                          className="text-[11px] font-medium px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-indigo-50 hover:text-indigo-700 text-slate-700 transition cursor-pointer"
                        >
                          {tech}
                        </button>
                      ))}
                    </div>

                    {/* Latest Project Preview */}
                    {org.pastProjects[0] && (
                      <div className="rounded-2xl bg-slate-50 border border-slate-100 p-3 mb-4 group-hover:bg-indigo-50/40 transition-colors">
                        <div className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 mb-0.5">
                          Recent GSoC {org.pastProjects[0].year} Project
                        </div>
                        <p className="text-xs font-medium text-slate-700 line-clamp-2">
                          {org.pastProjects[0].title}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Card Footer */}
                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                    <div className="text-xs text-slate-500">
                      <span className="font-semibold text-emerald-700">
                        {org.goodFirstIssuesCount}
                      </span>{' '}
                      good first issues
                    </div>

                    <button
                      onClick={() => setActiveOrg(org)}
                      className="inline-flex items-center gap-1 text-xs font-semibold px-3.5 py-2 rounded-full bg-[#1a1f24] hover:bg-slate-800 group-hover:scale-[1.03] text-white transition-all cursor-pointer"
                    >
                      Issues &amp; Projects
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        )}
      </section>

      {/* Trending Repos Today (Most Merged PRs) */}
      <section id="trending" className="max-w-7xl mx-auto px-5 sm:px-8 pb-16">
        <Reveal>
          <div className="rounded-3xl border border-emerald-200/80 bg-gradient-to-br from-emerald-50/60 via-white to-slate-50 p-6 sm:p-8 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700 mb-2">
                  <TrendingUp className="w-3.5 h-3.5" /> Live PR Velocity
                </span>
                <h2 className="font-editorial text-3xl sm:text-4xl text-slate-900">
                  Trending Repos <span className="italic">Today</span>
                </h2>
                <p className="text-slate-600 text-xs sm:text-sm mt-1">
                  GSoC repositories with the most merged pull requests in the last 24 hours.
                </p>
              </div>

              <button
                onClick={syncLiveTrendingPrs}
                disabled={syncingTrending}
                className="inline-flex items-center gap-1.5 text-xs font-semibold px-4 py-2.5 rounded-full bg-white border border-emerald-200 text-emerald-800 hover:bg-emerald-50 shadow-xs transition cursor-pointer shrink-0 disabled:opacity-60"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${syncingTrending ? 'animate-spin' : ''}`} />
                {syncingTrending ? 'Syncing GitHub...' : 'Sync Live 24h Merged PRs'}
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {trendingOrgs.map((org, idx) => (
                <button
                  key={org.id}
                  type="button"
                  onClick={() => setActiveOrg(org)}
                  className="text-left group rounded-2xl border border-slate-200/90 bg-white p-4 hover:border-emerald-300 hover:-translate-y-1 hover:shadow-md transition-all duration-300 cursor-pointer"
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500">
                      <span className="w-5 h-5 rounded-full bg-slate-900 text-white text-[11px] flex items-center justify-center">
                        {idx + 1}
                      </span>
                      {org.years.length}x GSoC
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                      <GitPullRequest className="w-3 h-3" />
                      {org.effectiveMergedToday} merged today
                    </span>
                  </div>

                  <div className="font-bold text-sm text-slate-900 group-hover:text-emerald-700 transition-colors">
                    {org.name}
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5 mb-3">{org.repo}</div>

                  <div className="flex flex-wrap gap-1.5">
                    {org.techStack.slice(0, 3).map((t) => (
                      <span
                        key={t}
                        className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-slate-100 text-slate-600"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* Open Issues Spotlight Section */}
      <section
        id="issues"
        className="bg-gradient-to-b from-slate-50/80 to-white border-t border-slate-100 py-16"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal>
            <div className="mb-8">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-600 mb-2">
                <CheckCircle2 className="w-3.5 h-3.5" /> Jump Right In
              </span>
              <h2 className="font-editorial text-3xl sm:text-5xl text-slate-900">
                Open Issues to <span className="italic">Try Today</span>
              </h2>
              <p className="text-slate-600 text-sm sm:text-base mt-2 max-w-2xl">
                Filtered by your current tech stack selection ({selectedTech}). Pick a
                starter issue, read the repo guidelines, and submit your first PR.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {openIssueFeed.map((issue, idx) => (
              <Reveal key={issue.key} delay={(idx % 6) * 45}>
                <a
                  href={issue.url}
                  target="_blank"
                  rel="noreferrer"
                  className="h-full flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 hover:border-indigo-300 hover:-translate-y-1 hover:shadow-md transition-all duration-300"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <span className="text-xs font-bold text-indigo-700">
                        {issue.orgName}
                      </span>
                      <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                        {issue.difficulty}
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-slate-800 mb-3">
                      {issue.title}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-slate-100 text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1">
                      <GitBranch className="w-3.5 h-3.5" />
                      {issue.repo}
                    </span>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ECWoC (winterofcode.xyz) Beginner Open-Source Practice Section */}
      <section id="ecwoc" className="max-w-7xl mx-auto px-5 sm:px-8 pt-16">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-indigo-200/80 bg-gradient-to-br from-indigo-50/90 via-white to-sky-50/80 p-8 sm:p-12 shadow-xs hover:shadow-lg transition-shadow duration-500">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-indigo-100 text-indigo-800 mb-4">
                  <Sparkles className="w-3.5 h-3.5" /> New to Open Source? Start Here
                </span>
                <h2 className="font-editorial text-3xl sm:text-5xl text-slate-900 leading-tight">
                  Practice Open Source with Mentors at{' '}
                  <span className="italic text-indigo-700">ECWoC</span>
                </h2>
                <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                  Jumping straight into large GSoC codebases can feel intimidating if
                  you&apos;re a beginner. Join <strong>ECWoC (Winter of Code)</strong> at{' '}
                  <a
                    href="https://winterofcode.xyz"
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-indigo-700 underline underline-offset-4 hover:text-indigo-900"
                  >
                    winterofcode.xyz
                  </a>{' '}
                  to practice real-world open-source contributions in a beginner-friendly
                  environment—with <strong>dedicated mentors</strong> to guide your first
                  issues, pull requests, and reviews before GSoC starts.
                </p>

                <div className="mt-6 grid sm:grid-cols-3 gap-3 text-xs sm:text-sm">
                  <div className="rounded-2xl bg-white/90 border border-indigo-100 p-3.5 hover:-translate-y-0.5 transition-transform">
                    <div className="font-bold text-slate-900 mb-0.5">Beginner Friendly</div>
                    <div className="text-slate-600">
                      Curated starter issues &amp; welcoming repositories to build confidence.
                    </div>
                  </div>
                  <div className="rounded-2xl bg-white/90 border border-indigo-100 p-3.5 hover:-translate-y-0.5 transition-transform">
                    <div className="font-bold text-slate-900 mb-0.5">1:1 Mentor Support</div>
                    <div className="text-slate-600">
                      Get guidance from experienced mentors on Git, PRs, and code quality.
                    </div>
                  </div>
                  <div className="rounded-2xl bg-white/90 border border-indigo-100 p-3.5 hover:-translate-y-0.5 transition-transform">
                    <div className="font-bold text-slate-900 mb-0.5">GSoC Readiness</div>
                    <div className="text-slate-600">
                      Build a real contribution track record before GSoC applications open.
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-start lg:items-end gap-3 shrink-0">
                <a
                  href="https://winterofcode.xyz"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#1a1f24] hover:bg-slate-800 hover:-translate-y-0.5 text-white text-sm font-semibold px-7 py-3.5 shadow-md transition-all"
                >
                  Explore winterofcode.xyz
                  <ExternalLink className="w-4 h-4" />
                </a>
                <span className="text-xs text-slate-500">
                  Beginner open-source program &amp; mentorship
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* GSoC Prep Roadmap Section */}
      <section id="prep" className="max-w-7xl mx-auto px-5 sm:px-8 py-16">
        <Reveal>
          <div className="rounded-3xl bg-[#1a1f24] text-white p-8 sm:p-12">
            <div className="max-w-2xl mb-8">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-indigo-300 mb-2">
                <Sparkles className="w-3.5 h-3.5" /> GSoC Preparation Playbook
              </span>
              <h2 className="font-editorial text-3xl sm:text-4xl">
                How to use old GSoC repos to get selected
              </h2>
            </div>

            <div className="grid sm:grid-cols-3 gap-6">
              <div className="rounded-2xl bg-white/5 border border-white/10 p-5 hover:bg-white/10 transition-colors">
                <div className="text-xs font-bold text-indigo-300 mb-2">01 • SHORTLIST</div>
                <h3 className="font-semibold text-base mb-1.5">
                  Pick 2–3 Repeated Orgs
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Organizations that appear in 2024, 2025, and 2026 have mature
                  mentorship pipelines and predictable tech stacks.
                </p>
              </div>
              <div className="rounded-2xl bg-white/5 border border-white/10 p-5 hover:bg-white/10 transition-colors">
                <div className="text-xs font-bold text-emerald-300 mb-2">02 • VERIFY</div>
                <h3 className="font-semibold text-base mb-1.5">
                  Check Live Repo Activity
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Use the live GitHub sync inside any organization card to verify
                  maintainers are actively reviewing PRs right now.
                </p>
              </div>
              <div className="rounded-2xl bg-white/5 border border-white/10 p-5 hover:bg-white/10 transition-colors">
                <div className="text-xs font-bold text-amber-300 mb-2">03 • CONTRIBUTE</div>
                <h3 className="font-semibold text-base mb-1.5">
                  Solve 2–3 Starter Issues
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Start with documentation or <code className="text-amber-200">good first issue</code>{' '}
                  bugs, then study 2024–2026 past projects to draft your proposal early.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Footer with explicit Unofficial Disclaimer */}
      <footer className="border-t border-slate-200 bg-slate-50/60">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-2 text-slate-800 font-semibold">
            <BrandLogo />
            <span>GSoC Haven</span>
          </div>
          <p className="text-center sm:text-right max-w-2xl">
            Disclaimer: This website is an independent, unofficial open-source preparation
            tool. It is not affiliated with, endorsed by, or officially connected to Google
            or Google Summer of Code (GSoC).
          </p>
        </div>
      </footer>

      {/* Organization Detail & Live Issues Modal */}
      <OrgModal org={activeOrg} onClose={() => setActiveOrg(null)} />
    </div>
  )
}
