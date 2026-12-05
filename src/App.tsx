import flyerThumb from './imports/Neon_Green_Creative_Portfolio_Poster.png'
import teamSagadShirt from './imports/TShirt_Team_Sagad.jpg'
import { useEffect, useRef, useState } from "react"
import logo from "./imports/Click_to_Fit_1__Vectorized_.png"
import portrait from "./imports/Hoperson_M_Photo.png"
import webThumb from "./imports/Website_Thumbnail.jpg"
import logoThumb from "./imports/Logo_Thumbnail.jpg"
import carWrapThumb from "./imports/Car_Wrap_Design_Sample_Toyota_Hilux.jpg"
import tshirtThumb from "./imports/Custom_T-Shirt_Thumbnail.jpg"
import adesignThumb from "./imports/Uhawna_A_.jpg"

/* ==================== shared motion primitives ==================== */

function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("in")
            io.unobserve(e.target)
          }
        }
      },
      { threshold: 0.12 },
    )
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el))
    return () => io.disconnect()
  })
}

/* soft cursor glow + dot/ring (desktop only) */
function Cursor() {
  const dot = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)
  const glow = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return
    let rx = 0,
      ry = 0,
      x = 0,
      y = 0
    let raf = 0
    const move = (e: MouseEvent) => {
      x = e.clientX
      y = e.clientY
      if (dot.current) dot.current.style.transform = `translate(${x}px,${y}px)`
      if (glow.current)
        glow.current.style.transform = `translate(${x}px,${y}px)`
      const t = e.target as HTMLElement
      const hot = !!t.closest("a,button,[data-hot]")
      if (ring.current) ring.current.style.setProperty("--s", hot ? "2.4" : "1")
    }
    const loop = () => {
      rx += (x - rx) * 0.18
      ry += (y - ry) * 0.18
      if (ring.current)
        ring.current.style.transform = `translate(${rx}px,${ry}px)`
      raf = requestAnimationFrame(loop)
    }
    loop()
    window.addEventListener("mousemove", move)
    return () => {
      window.removeEventListener("mousemove", move)
      cancelAnimationFrame(raf)
    }
  }, [])
  return (
    <div className="pointer-events-none fixed inset-0 z-[100] hidden md:block">
      <div
        ref={glow}
        className="absolute -left-40 -top-40 h-80 w-80 rounded-full opacity-40 blur-[70px]"
        style={{
          background:
            "radial-gradient(circle, rgba(77,124,255,0.5), transparent 65%)",
        }}
      />
      <div
        ref={ring}
        className="absolute -left-4 -top-4 h-8 w-8 rounded-full border border-blue/70"
        style={{
          transform: "translate(-100px,-100px)",
          scale: "var(--s,1)",
          transition: "scale 0.2s ease",
        }}
      />
      <div
        ref={dot}
        className="absolute -left-[3px] -top-[3px] h-1.5 w-1.5 rounded-full bg-fore"
      />
    </div>
  )
}

/* very light particle mesh, slow */
function MeshField() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const c = ref.current!
    const ctx = c.getContext("2d")!
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let w = 0,
      h = 0,
      raf = 0
    type P = { x: number y: number vx: number vy: number }
    let pts: P[] = []
    const resize = () => {
      w = c.clientWidth
      h = c.clientHeight
      c.width = w * dpr
      c.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      pts = Array.from(
        { length: Math.min(48, Math.floor((w * h) / 34000)) },
        () => ({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.12,
          vy: (Math.random() - 0.5) * 0.12,
        }),
      )
    }
    resize()
    window.addEventListener("resize", resize)
    const loop = () => {
      ctx.clearRect(0, 0, w, h)
      for (const p of pts) {
        p.x = (p.x + p.vx + w) % w
        p.y = (p.y + p.vy + h) % h
      }
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const d = Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y)
          if (d < 150) {
            ctx.strokeStyle = `rgba(120,150,230,${(1 - d / 150) * 0.09})`
            ctx.beginPath()
            ctx.moveTo(pts[i].x, pts[i].y)
            ctx.lineTo(pts[j].x, pts[j].y)
            ctx.stroke()
          }
        }
      }
      for (const p of pts) {
        ctx.fillStyle = "rgba(150,170,240,0.35)"
        ctx.beginPath()
        ctx.arc(p.x, p.y, 1.1, 0, Math.PI * 2)
        ctx.fill()
      }
      raf = requestAnimationFrame(loop)
    }
    loop()
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("resize", resize)
    }
  }, [])
  return <canvas ref={ref} className="h-full w-full" />
}

function Counter({ to, suffix = "" }: { to: number suffix?: string }) {
  const [n, setN] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const io = new IntersectionObserver((es) => {
      if (es[0].isIntersecting) {
        io.disconnect()
        const start = performance.now()
        const tick = (t: number) => {
          const p = Math.min((t - start) / 1300, 1)
          setN(Math.round((1 - Math.pow(1 - p, 3)) * to))
          if (p < 1) requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
      }
    })
    if (ref.current) io.observe(ref.current)
    return () => io.disconnect()
  }, [to])
  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  )
}

/* word-by-word load reveal */
function Words({
  text,
  className,
  delay = 0,
}: {
  text: string
  className?: string
  delay?: number
}) {
  return (
    <span className={className}>
      {text.split(" ").map((w, i) => (
        <span key={i} className="inline-block overflow-hidden align-bottom">
          <span
            className="word"
            style={{ animationDelay: `${delay + i * 0.07}s` }}
          >
            {w}&nbsp;
          </span>
        </span>
      ))}
    </span>
  )
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-4 flex items-center gap-3 font-mono text-[11px] tracking-[0.35em] text-blue">
      <span className="h-px w-8 bg-gradient-to-r from-blue to-transparent" />
      {children}
    </div>
  )
}

/* ==================== finished projects (folder-driven) ==================== */

// Every image placed in src/imports/finished-projects/ is picked up automatically.
const FINISHED = Object.entries(
  import.meta.glob<string>(
    "./imports/finished-projects/*.{png,jpg,jpeg,webp,gif,avif,PNG,JPG,JPEG,WEBP}",
    { eager: true, import: "default" },
  ),
)
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
  .map(([path, src]) => {
    const file = path.split("/").pop() ?? ""
    const title = file
      .replace(/\.[^.]+$/, "")
      .replace(/^\d+[\s_-]+/, "")
      .replace(/[_-]+/g, " ")
      .replace(/\s+/g, " ")
      .trim()
    return { src, file, title }
  })

function FinishedProjects() {
  const [view, setView] = useState<number | null>(null)
  const count = FINISHED.length

  useEffect(() => {
    if (view === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setView(null)
      if (e.key === "ArrowRight") setView((v) => (v! + 1) % count)
      if (e.key === "ArrowLeft") setView((v) => (v! - 1 + count) % count)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [view, count])

  const current = view !== null ? FINISHED[view] : null

  return (
    <section
      id="finished"
      className="relative z-10 mx-auto max-w-[1320px] px-6 py-28 md:px-10"
    >
      <Label>ARCHIVE / FINISHED PROJECTS</Label>
      <div className="reveal mb-10 flex flex-wrap items-end justify-between gap-4">
        <h2 className="font-display text-5xl font-bold tracking-tight md:text-7xl">
          Finished <span className="grad">projects</span>
        </h2>
        <p className="max-w-xs font-mono text-[11px] leading-relaxed tracking-wide text-muted">
          Delivered work, straight from the project folder — shipped, printed
          and live.
        </p>
      </div>

      {/* folder */}
      <div className="reveal relative">
        <div className="flex items-end">
          <div className="flex items-center gap-3 rounded-t-2xl border border-b-0 border-line bg-ink-2 px-5 py-3 font-mono text-[10px] tracking-[0.2em] text-muted">
            <svg
              width="14"
              height="12"
              viewBox="0 0 14 12"
              fill="none"
              className="text-blue"
              aria-hidden
            >
              <path
                d="M1 2.2C1 1.54 1.54 1 2.2 1h3.1l1.4 1.6h5.1c.66 0 1.2.54 1.2 1.2v6c0 .66-.54 1.2-1.2 1.2H2.2C1.54 11 1 10.46 1 9.8V2.2Z"
                stroke="currentColor"
                strokeWidth="1.2"
              />
            </svg>
            <span className="text-fore">~/finished-projects</span>
            <span className="text-muted/70">
              {String(count).padStart(2, "0")} FILES
            </span>
          </div>
          <div className="h-px flex-1 bg-line" />
        </div>

        <div className="rounded-b-2xl rounded-tr-2xl border border-t-0 border-line bg-ink-2 p-4 md:p-6">
          {count === 0 ? (
            <div className="grid place-items-center rounded-xl border border-dashed border-line px-6 py-20 text-center">
              <p className="font-display text-xl font-semibold">
                This folder is empty
              </p>
              <p className="mt-2 max-w-sm font-mono text-[11px] leading-relaxed tracking-wide text-muted">
                Add images to src/imports/finished-projects/ and they will
                appear here automatically.
              </p>
            </div>
          ) : (
            <div className="columns-2 gap-4 md:columns-3 lg:columns-4">
              {FINISHED.map((f, i) => (
                <button
                  key={f.file}
                  data-hot=""
                  onClick={() => setView(i)}
                  className="group relative mb-4 block w-full break-inside-avoid overflow-hidden rounded-xl border border-line bg-white text-left"
                >
                  <img
                    src={f.src}
                    alt={f.title}
                    loading="lazy"
                    className="block h-auto w-full transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-ink via-ink/30 to-transparent p-4 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                    <span className="mb-1 font-mono text-[9px] tracking-[0.2em] text-green">
                      {String(i + 1).padStart(2, "0")} / DELIVERED
                    </span>
                    <span className="translate-y-2 font-display text-base font-semibold text-fore transition-transform duration-500 group-hover:translate-y-0">
                      {f.title}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* viewer */}
      {current && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/90 p-4 backdrop-blur-md md:p-10"
          onClick={() => setView(null)}
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
        >
          <figure
            className="relative flex max-h-full max-w-5xl flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={current.src}
              alt={current.title}
              className="max-h-[78vh] w-auto rounded-xl border border-line bg-white object-contain"
            />
            <figcaption className="mt-4 flex items-center justify-between gap-4 font-mono text-[11px] tracking-[0.15em] text-muted">
              <span>
                <span className="text-blue">
                  {String(view! + 1).padStart(2, "0")} /{" "}
                  {String(count).padStart(2, "0")}
                </span>
                <span className="ml-3 text-fore">{current.title}</span>
              </span>
              {count > 1 && (
                <span className="flex gap-2">
                  <button
                    data-hot=""
                    onClick={() => setView((v) => (v! - 1 + count) % count)}
                    className="rounded-full border border-line px-4 py-2 transition-colors hover:border-fore hover:text-fore"
                    aria-label="Previous image"
                  >
                    ←
                  </button>
                  <button
                    data-hot=""
                    onClick={() => setView((v) => (v! + 1) % count)}
                    className="rounded-full border border-line px-4 py-2 transition-colors hover:border-fore hover:text-fore"
                    aria-label="Next image"
                  >
                    →
                  </button>
                </span>
              )}
            </figcaption>
            <button
              data-hot=""
              onClick={() => setView(null)}
              className="absolute -right-2 -top-2 grid h-9 w-9 place-items-center rounded-full border border-line bg-ink text-fore md:-right-4 md:-top-4"
              aria-label="Close"
            >
              ✕
            </button>
          </figure>
        </div>
      )}
    </section>
  )
}

/* ==================== data ==================== */

const NAV = ["HOME", "WORK", "SERVICES", "ABOUT", "CONTACT"]

const FLOAT_TOOLS = [
  { n: "Figma", x: "6%", y: "18%", d: 0 },
  { n: "Photoshop", x: "80%", y: "12%", d: 1.2 },
  { n: "Illustrator", x: "88%", y: "62%", d: 0.6 },
  { n: "After Effects", x: "2%", y: "66%", d: 1.8 },
  { n: "WordPress", x: "14%", y: "88%", d: 2.4 },
  { n: "Elementor", x: "72%", y: "84%", d: 0.9 },
  { n: "SEO", x: "92%", y: "36%", d: 1.5 },
]

const SERVICES = [
  {
    n: "01",
    t: "Graphic Design",
    g: "var(--color-blue)",
    items: [
      "Logos",
      "Brand Identity",
      "T-Shirts",
      "Flyers",
      "Banners",
      "Car Wraps",
      "A+ Design",
    ],
  },
  {
    n: "02",
    t: "Web Design",
    g: "var(--color-violet)",
    items: [
      "Websites",
      "Landing Pages",
      "UI Design",
      "Responsive",
      "WordPress",
      "Elementor",
      "HTML / CSS",
    ],
  },
  {
    n: "03",
    t: "Motion Design",
    g: "var(--color-green)",
    items: [
      "Motion Graphics",
      "Promo Videos",
      "Animated Content",
      "Social Motion",
      "Logo Animation",
    ],
  },
  {
    n: "04",
    t: "SEO Knowledge",
    g: "var(--color-blue)",
    items: [
      "Keyword Research",
      "On-Page SEO",
      "Content Optimization",
      "Site Structure",
      "Search Visibility",
    ],
  },
]

const CATS = [
  "ALL",
  "GRAPHIC",
  "WEB",
  "MOTION",
  "T-SHIRT",
  "LOGO",
  "CAR WRAP",
  "FLYER",
  "BANNER",
  "A+",
]

const WORK = [
  {
    t: "Hand-Drawn Illustration",
    c: "T-SHIRT",
    cat: "T-Shirt Design",
    g: ["#4d7cff", "#a06bff"],
    span: "row-span-2",
    img: tshirtThumb,
  },
  {
    t: "Click to Fit - Toyota Hilux Wrap",
    c: "CAR WRAP",
    cat: "Car Wrap Design",
    g: ["#4fe0a6", "#4d7cff"],
    span: "",
    img: carWrapThumb,
  },
  {
    t: "Executive Protection Fuel",
    c: "FLYER",
    cat: "Flyer Design",
    g: ["#a06bff", "#4d7cff"],
    span: "",
    img: flyerThumb,
  },
  {
    t: "Vector Logo",
    c: "LOGO",
    cat: "Logo Design",
    g: ["#4d7cff", "#4fe0a6"],
    span: "",
    img: logoThumb,
  },
  {
    t: "Uhawna Thumbler",
    c: "A+",
    cat: "Amazon A+ Content",
    g: ["#a06bff", "#4fe0a6"],
    span: "row-span-2",
    img: adesignThumb,
  },
  {
    t: "Website",
    c: "WEB",
    cat: "Web Design",
    g: ["#4d7cff", "#a06bff"],
    span: "",
    img: webThumb,
  },
  {
    t: "Juneteenth Tennis",
    c: "BANNER",
    cat: "Event Banner",
    g: ["#4fe0a6", "#a06bff"],
    span: "",
  },
  {
    t: "Discipline Builds Freedom",
    c: "MOTION",
    cat: "Motion Design",
    g: ["#a06bff", "#4d7cff"],
    span: "",
  },
]

const MOTION = [
  "Promotional Videos",
  "Social Media Motion",
  "Product Motion Graphics",
  "Animated Advertisements",
  "Logo Animation",
]

// Graphic-design gallery. Drop a finished image into `img` (import it at the top
// of the file) and it replaces the gradient placeholder automatically.
const GRAPHIC: {
  t: string
  cat: string
  g: [string, string]
  span?: string
  img?: string
}[] = [
  {
    t: "Tex Mex Outlaws",
    cat: "T-Shirt Design",
    g: ["#4d7cff", "#a06bff"],
    span: "sm:row-span-2",
    img: tshirtThumb,
  },
  {
    t: "Firehorse Health",
    cat: "Logo Design",
    g: ["#4d7cff", "#4fe0a6"],
    img: logoThumb,
  },
  {
    t: "Toyota Hilux Wrap",
    cat: "Car Wrap Design",
    g: ["#4fe0a6", "#4d7cff"],
    img: carWrapThumb,
  },
  {
    t: "Executive Protection Fuel",
    cat: "Flyer Design",
    g: ["#a06bff", "#4d7cff"],
    span: "sm:row-span-2",
    img: flyerThumb,
  },
  { t: "Juneteenth Tennis", cat: "Event Banner", g: ["#4fe0a6", "#a06bff"] },
  {
    t: "Oxygen Concentrator",
    cat: "Amazon A+ Content",
    g: ["#a06bff", "#4fe0a6"],
  },
  {
    t: "Brand Identity Kit",
    cat: "Logo & Identity",
    g: ["#4d7cff", "#a06bff"],
  },
  { t: "Summer Sale Poster", cat: "Flyer Design", g: ["#a06bff", "#4fe0a6"] },
]

const SEO_SKILLS = [
  "Keyword Research",
  "On-Page SEO",
  "Content Optimization",
  "Image Optimization",
  "Internal Linking",
  "Website Structure",
  ,
  "SEMrush",
]

const PROCESS = [
  { n: "01", t: "Understand", d: "Goals · Audience · Requirements" },
  { n: "02", t: "Explore", d: "Research · Concepts · Direction" },
  { n: "03", t: "Design", d: "Visual System · Layout · Refinement" },
  { n: "04", t: "Build", d: "Web · Responsive · Implementation" },
  { n: "05", t: "Optimize", d: "Usability · Content · SEO" },
]

const TOOLS = [
  { g: "DESIGN", items: ["Photoshop", "Illustrator", "Figma", "Canva"] },
  { g: "WEB", items: ["WordPress", "Elementor Pro", "HTML", "CSS"] },
  { g: "MOTION", items: ["After Effects", "Premiere Pro", "CapCut"] },
  {
    g: "SEO",
    items: ["SEMrush", "Search Console", "GA4", "Rank Math", "Tag Manager"],
  },
]

/* ==================== atoms ==================== */

function ThumbArt({
  g,
  label,
  img,
}: {
  g: string[]
  label: string
  img?: string
}) {
  return (
    <div
      className="absolute inset-0 overflow-hidden"
      style={{ background: img ? 'rgb(255, 255, 255)' : `linear-gradient(135deg, ${g[0]}, ${g[1]})` }}
    >
      {img && (
        <img
          src={img}
          alt={label}
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
      <div
        className="absolute inset-0 opacity-30 mix-blend-overlay"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.25) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.25) 1px,transparent 1px)",
          backgroundSize: "26px 26px",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" />
      <div
        className="absolute right-4 top-4 h-14 w-14 rounded-full border border-white/40"
        style={{ animation: "orbit 14s linear infinite" }}
      >
        <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-white/90" />
      </div>
      <span className="absolute bottom-4 left-4 font-display text-2xl font-bold uppercase leading-none text-white/90">
        {label}
      </span>
    </div>
  )
}

/* ==================== app ==================== */

export default function App() {
  useReveal()
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState("HOME")
  const [filter, setFilter] = useState("ALL")
  const [open, setOpen] = useState<number | null>(null)
  const gxRef = useRef({ x: 0, y: 0 })
  const [gx, setGx] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)
      const secs = ["home", ...NAV.slice(1).map((n) => n.toLowerCase())]
      for (const id of secs) {
        const el = document.getElementById(id)
        if (el) {
          const r = el.getBoundingClientRect()
          if (r.top <= 120 && r.bottom >= 120) setActive(id.toUpperCase())
        }
      }
    }
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  // hero parallax on cursor
  const onHeroMove = (e: React.MouseEvent) => {
    const nx = (e.clientX / window.innerWidth - 0.5) * 2
    const ny = (e.clientY / window.innerHeight - 0.5) * 2
    gxRef.current = { x: nx, y: ny }
    setGx({ x: nx, y: ny })
  }

  const shown = WORK.filter((w) => filter === "ALL" || w.c === filter)

  return (
    <div className="relative min-h-full bg-ink font-body text-fore antialiased md:cursor-none">
      <Cursor />

      {/* ambient background */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <div
          className="absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              "linear-gradient(var(--color-line) 1px,transparent 1px),linear-gradient(90deg,var(--color-line) 1px,transparent 1px)",
            backgroundSize: "44px 44px",
            animation: "gridpan 20s linear infinite",
            maskImage:
              "radial-gradient(ellipse at 50% 30%, black 20%, transparent 75%)",
          }}
        />
        <div
          className="absolute -left-40 top-10 h-[36rem] w-[36rem] rounded-full opacity-25 blur-[130px]"
          style={{
            background:
              "radial-gradient(circle,var(--color-blue),transparent 68%)",
          }}
        />
        <div
          className="absolute -right-40 top-1/3 h-[34rem] w-[34rem] rounded-full opacity-20 blur-[130px]"
          style={{
            background:
              "radial-gradient(circle,var(--color-violet),transparent 68%)",
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          }}
        />
      </div>

      {/* ==================== NAV ==================== */}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled ? "py-3" : "py-5"
        }`}
      >
        <div
          className={`mx-auto flex max-w-[1320px] items-center justify-between rounded-full border px-5 py-2.5 transition-all duration-500 md:px-6 ${
            scrolled
              ? "border-line bg-ink/70 shadow-[0_8px_40px_rgba(0,0,0,0.4)] backdrop-blur-xl"
              : "border-transparent"
          } mx-4 md:mx-auto`}
        >
          <a href="#home" className="flex items-center gap-3">
            <img src={logo} alt="Click to Fit" className="h-7 w-auto md:h-8" />
          </a>
          <nav className="hidden items-center gap-1 lg:flex">
            {NAV.map((n) => (
              <a
                key={n}
                href={`#${n.toLowerCase()}`}
                className={`relative px-4 py-2 font-mono text-[11px] tracking-[0.2em] transition-colors ${
                  active === n ? "text-fore" : "text-muted hover:text-fore"
                }`}
              >
                {n}
                {active === n && (
                  <span className="absolute inset-x-3 -bottom-0.5 h-px bg-gradient-to-r from-blue via-violet to-green" />
                )}
              </a>
            ))}
          </nav>
          <a
            href="#contact"
            className="group flex items-center gap-2 rounded-full border border-line bg-charcoal/60 px-4 py-2 font-mono text-[10px] tracking-[0.2em] transition-colors hover:border-blue hover:text-blue"
          >
            LET&apos;S WORK TOGETHER{" "}
            <span className="transition-transform group-hover:translate-x-0.5">
              →
            </span>
          </a>
        </div>
      </header>

      {/* ==================== HERO ==================== */}
      <section
        id="home"
        onMouseMove={onHeroMove}
        className="relative z-10 flex min-h-screen items-center overflow-hidden pt-28"
      >
        <div className="pointer-events-none absolute inset-0 opacity-70">
          <MeshField />
        </div>

        {/* floating tool cards */}
        {FLOAT_TOOLS.map((f) => (
          <div
            key={f.n}
            className="pointer-events-none absolute hidden font-mono text-[10px] tracking-[0.2em] text-muted md:block"
            style={{
              left: f.x,
              top: f.y,
              transform: `translate(${gx.x * (8 + f.d * 4)}px,${gx.y * (8 + f.d * 4)}px)`,
            }}
          >
            <div
              className="rounded-lg border border-line bg-panel/70 px-3 py-2 backdrop-blur-md"
              style={{
                animation: `floaty ${5 + f.d}s ease-in-out ${f.d}s infinite`,
              }}
            >
              <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-green align-middle" />
              {f.n}
            </div>
          </div>
        ))}

        <div className="relative mx-auto w-full max-w-[1320px] px-6 md:px-10">
          <Label>DESIGN · CREATE · BUILD · OPTIMIZE</Label>
          <h1 className="font-display text-[13.5vw] font-bold leading-[0.9] tracking-tight md:text-[8.2rem]">
            <Words text="Graphic, Web & Motion Designer" />
          </h1>
          <div className="mt-10 grid max-w-5xl gap-8 md:grid-cols-[1.5fr_1fr]">
            <div className="reveal" style={{ ["--d" as string]: "0.9s" }}>
              <p className="font-display text-xl font-medium text-fore md:text-2xl">
                Visual design that communicates, engages, and works.
              </p>
              <p className="mt-4 max-w-lg leading-relaxed text-muted">
                I create visual identities, marketing graphics, responsive
                websites, motion content, and digital experiences — combining
                creative design with practical knowledge of SEO and web
                optimization.
              </p>
              <div className="mt-8 flex flex-wrap gap-3 font-mono text-[11px] tracking-[0.2em]">
                <a
                  href="#work"
                  className="group flex items-center gap-2 rounded-full bg-gradient-to-r from-blue to-violet px-6 py-3 text-ink transition-transform hover:scale-[1.03]"
                >
                  VIEW MY WORK{" "}
                  <span className="transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </a>
                <a
                  href="#contact"
                  className="group flex items-center gap-2 rounded-full border border-line px-6 py-3 text-fore transition-colors hover:border-green hover:text-green"
                >
                  GET IN TOUCH{" "}
                  <span className="transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </a>
              </div>
            </div>
            <div
              className="reveal grid grid-cols-3 gap-4 self-end md:grid-cols-1 md:gap-6"
              style={{ ["--d" as string]: "1.05s" }}
            >
              {[
                { v: 100, s: "+", l: "Projects" },
                { v: 10, s: "+", l: "Years Experience" },
                { v: 4, s: "", l: "Core Design Areas" },
              ].map((st) => (
                <div key={st.l} className="border-l border-line pl-4">
                  <div className="font-display text-4xl font-bold md:text-5xl">
                    <span className="grad">
                      <Counter to={st.v} suffix={st.s} />
                    </span>
                  </div>
                  <div className="mt-1 font-mono text-[10px] tracking-[0.2em] text-muted">
                    {st.l}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== INTRO ==================== */}
      <section className="relative z-10 mx-auto max-w-[1320px] px-6 py-28 md:px-10">
        <Label>ABOUT MY WORK</Label>
        <h2 className="reveal max-w-4xl font-display text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl">
          Design that moves between{" "}
          <span className="grad">print and digital.</span>
        </h2>
        <p
          className="reveal mt-6 max-w-2xl leading-relaxed text-muted"
          style={{ ["--d" as string]: "0.1s" }}
        >
          From branding and T-shirt graphics to websites, motion graphics,
          vehicle wraps, banners, and digital content, I create visual solutions
          across different platforms.
        </p>
      </section>

      {/* marquee */}
      <div className="relative z-10 overflow-hidden border-y border-line bg-ink-2 py-5">
        <div
          className="flex w-max whitespace-nowrap font-display text-xl font-semibold"
          style={{ animation: "marquee 24s linear infinite" }}
        >
          {Array.from({ length: 2 }).map((_, r) => (
            <span key={r} className="flex">
              {["GRAPHIC DESIGN", "WEB DESIGN", "MOTION DESIGN", "SEO"].map(
                (t, i) => (
                  <span
                    key={i}
                    className="mx-8 flex items-center gap-8 text-muted"
                  >
                    {t}
                    <span className="text-blue">→</span>
                  </span>
                ),
              )}
            </span>
          ))}
        </div>
      </div>

      {/* ==================== SERVICES ==================== */}
      <section
        id="services"
        className="relative z-10 mx-auto max-w-[1320px] px-6 py-28 md:px-10"
      >
        <Label>04 / WHAT I DO</Label>
        <h2 className="reveal mb-14 font-display text-5xl font-bold tracking-tight md:text-7xl">
          Design across platforms
        </h2>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {SERVICES.map((s, i) => (
            <div
              key={s.n}
              data-hot=""
              className="reveal group relative overflow-hidden rounded-2xl border border-line bg-panel/50 p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-white/20"
              style={{ ["--d" as string]: `${i * 0.08}s` }}
            >
              <div
                className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{
                  background: `radial-gradient(300px circle at 50% 0%, ${s.g}22, transparent 70%)`,
                }}
              />
              <div className="relative mb-8 flex items-start justify-between">
                <div
                  className="grid h-11 w-11 place-items-center rounded-xl border border-line transition-transform duration-500 group-hover:rotate-[135deg]"
                  style={{ color: s.g }}
                >
                  <span
                    className="h-4 w-4 rounded-sm border-2"
                    style={{ borderColor: s.g }}
                  />
                </div>
                <span className="font-mono text-xs text-faint transition-colors group-hover:text-fore">
                  {s.n}
                </span>
              </div>
              <h3 className="relative font-display text-2xl font-semibold">
                {s.t}
              </h3>
              <ul className="relative mt-5 space-y-1.5 font-mono text-[11px] tracking-wide text-muted">
                {s.items.map((it) => (
                  <li key={it} className="flex items-center gap-2">
                    <span
                      className="h-1 w-1 rounded-full"
                      style={{ background: s.g }}
                    />
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* ==================== WEB SHOWCASE ==================== */}
      <section className="relative z-10 border-y border-line bg-ink-2">
        <div className="mx-auto max-w-[1320px] px-6 py-28 md:px-10">
          <Label>WEB DESIGN</Label>
          <h2 className="reveal max-w-3xl font-display text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl">
            Digital experiences <span className="grad">built to connect.</span>
          </h2>
          <div className="reveal mt-10 flex items-center gap-3 font-mono text-[11px] tracking-[0.25em] text-muted">
            <span className="text-blue">DESKTOP</span> →{" "}
            <span className="text-violet">TABLET</span> →{" "}
            <span className="text-green">MOBILE</span>
          </div>

          {/* device mockups */}
          <div
            className="reveal mt-12 grid items-end gap-6 md:grid-cols-[2fr_1fr_0.7fr]"
            style={{ ["--d" as string]: "0.1s" }}
          >
            {/* desktop */}
            <div className="group overflow-hidden rounded-xl border border-line bg-panel">
              <div className="flex items-center gap-1.5 border-b border-line px-4 py-3">
                <span className="h-2.5 w-2.5 rounded-full bg-blue/60" />
                <span className="h-2.5 w-2.5 rounded-full bg-violet/60" />
                <span className="h-2.5 w-2.5 rounded-full bg-green/60" />
                <span className="ml-3 font-mono text-[10px] text-faint">
                  constructionco.com
                </span>
              </div>
              <div className="relative aspect-[16/10] p-5">
                <div className="h-1/3 w-full rounded-lg bg-gradient-to-br from-blue/40 to-violet/30" />
                <div className="mt-4 grid grid-cols-3 gap-3">
                  {[0, 1, 2].map((k) => (
                    <div key={k} className="h-16 rounded-md bg-charcoal" />
                  ))}
                </div>
                <div className="mt-3 h-3 w-2/3 rounded bg-charcoal" />
                <div className="mt-2 h-3 w-1/2 rounded bg-charcoal" />
              </div>
            </div>
            {/* tablet */}
            <div className="overflow-hidden rounded-xl border border-line bg-panel">
              <div className="relative aspect-[3/4] p-4">
                <div className="h-1/4 w-full rounded-md bg-gradient-to-br from-violet/40 to-green/30" />
                <div className="mt-3 space-y-2">
                  <div className="h-10 rounded bg-charcoal" />
                  <div className="h-10 rounded bg-charcoal" />
                  <div className="h-3 w-3/4 rounded bg-charcoal" />
                </div>
              </div>
            </div>
            {/* mobile */}
            <div className="overflow-hidden rounded-[1.4rem] border-2 border-line bg-panel">
              <div className="relative aspect-[9/18] p-3">
                <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-charcoal" />
                <div className="h-1/5 w-full rounded-md bg-gradient-to-br from-green/40 to-blue/30" />
                <div className="mt-2 space-y-1.5">
                  <div className="h-6 rounded bg-charcoal" />
                  <div className="h-6 rounded bg-charcoal" />
                  <div className="h-6 rounded bg-charcoal" />
                </div>
              </div>
            </div>
          </div>

          <div className="reveal mt-10 grid gap-4 md:grid-cols-3">
            {[
              { t: "Construction Website", d: "Business Website Design" },
              { t: "Healthcare Website", d: "Website Redesign / UI Design" },
              { t: "Business Service Website", d: "WordPress Website Design" },
            ].map((p) => (
              <div
                key={p.t}
                className="group flex items-center justify-between rounded-xl border border-line bg-panel/50 p-5 transition-colors hover:border-blue"
              >
                <div>
                  <h4 className="font-display text-lg font-semibold">{p.t}</h4>
                  <p className="mt-1 font-mono text-[10px] tracking-[0.15em] text-muted">
                    {p.d}
                  </p>
                  <p className="mt-2 font-mono text-[9px] tracking-[0.15em] text-faint">
                    HOME · SERVICES · ABOUT · CONTACT · MOBILE UI
                  </p>
                </div>
                <a
                  href="#work"
                  className="font-mono text-lg text-muted transition-all group-hover:translate-x-1 group-hover:text-blue"
                >
                  ↗
                </a>
              </div>
            ))}
          </div>
          <a
            href="#work"
            className="reveal mt-8 inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.25em] text-blue"
          >
            EXPLORE WEB PROJECT →
          </a>
        </div>
      </section>

      {/* ==================== FEATURED WORK ==================== */}
      <section
        id="work"
        className="relative z-10 mx-auto max-w-[1320px] px-6 py-28 md:px-10"
      >
        <Label>08 / SELECTED PROJECTS</Label>
        <h2 className="reveal mb-8 font-display text-5xl font-bold tracking-tight md:text-7xl">
          Featured work
        </h2>
        <div className="reveal mb-10 flex flex-wrap gap-2 font-mono text-[10px] tracking-[0.18em]">
          {CATS.map((c) => (
            <button
              key={c}
              data-hot=""
              onClick={() => setFilter(c)}
              className={`rounded-full border px-4 py-2 transition-colors ${
                filter === c
                  ? "border-transparent bg-fore text-ink"
                  : "border-line text-muted hover:border-fore hover:text-fore"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="grid auto-rows-[220px] grid-cols-2 gap-4 lg:grid-cols-4">
          {shown.map((w) => {
            const idx = WORK.indexOf(w)
            return (
              <button
                key={w.t}
                data-hot=""
                onClick={() => setOpen(idx)}
                className={`reveal group relative overflow-hidden rounded-2xl border border-line text-left ${w.span}`}
              >
                <div className="transition-transform duration-700 group-hover:scale-105">
                  <ThumbArt
                    g={w.g}
                    label={w.c}
                    img={"img" in w ? w.img : undefined}
                  />
                </div>
                <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-ink via-ink/20 to-transparent p-5 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <span className="mb-1 font-mono text-[9px] tracking-[0.2em] text-blue">
                    {w.cat}
                  </span>
                  <h3 className="translate-y-3 font-display text-lg font-semibold transition-transform duration-500 group-hover:translate-y-0">
                    {w.t}
                  </h3>
                </div>
                <span className="absolute right-4 top-4 opacity-0 transition-all duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100">
                  ↗
                </span>
              </button>
            )
          })}
        </div>
      </section>

      {/* ==================== FINISHED PROJECTS ==================== */}
      <FinishedProjects />

      {/* ==================== MOTION ==================== */}
      <section className="relative z-10 border-y border-line bg-ink-2">
        <div className="mx-auto max-w-[1320px] px-6 py-28 md:px-10">
          <Label>MOTION DESIGN</Label>
          <h2 className="reveal font-display text-5xl font-bold leading-[0.95] tracking-tight md:text-7xl">
            Static ideas. <br />
            <span className="grad">Moving stories.</span>
          </h2>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {MOTION.map((m, i) => (
              <div
                key={m}
                data-hot=""
                className="reveal group relative aspect-video overflow-hidden rounded-xl border border-line bg-panel"
                style={{ ["--d" as string]: `${i * 0.07}s` }}
              >
                <div
                  className="absolute inset-0"
                  style={{
                    background: `linear-gradient(135deg, ${["#4d7cff", "#a06bff", "#4fe0a6"][i % 3]}44, transparent)`,
                  }}
                />
                {/* scanlines */}
                <div
                  className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(0deg, transparent 0 3px, rgba(255,255,255,0.08) 3px 4px)",
                  }}
                />
                <div className="absolute inset-0 grid place-items-center">
                  <span
                    className="grid h-14 w-14 place-items-center rounded-full border border-white/50 backdrop-blur-sm transition-all duration-300 group-hover:scale-110 group-hover:border-white group-hover:bg-white/10"
                    style={{ animation: "ping-soft 3s infinite" }}
                  >
                    <span className="ml-1 border-y-8 border-l-[13px] border-y-transparent border-l-white" />
                  </span>
                </div>
                <span className="absolute bottom-3 left-4 font-mono text-[10px] tracking-[0.15em] text-fore/80">
                  {m}
                </span>
                <span className="absolute right-3 top-3 font-mono text-[9px] text-fore/50">
                  ● REC
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== GRAPHIC GALLERY ==================== */}
      <section className="relative z-10 py-28">
        <div className="mx-auto mb-12 max-w-[1320px] px-6 md:px-10">
          <Label>GRAPHIC DESIGN</Label>
          <div className="reveal flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-5xl font-bold tracking-tight md:text-7xl">
              Graphic design
            </h2>
            <p className="max-w-xs font-mono text-[11px] leading-relaxed tracking-wide text-muted">
              T-shirts, logos, vehicle wraps, flyers, banners &amp; A+ content —
              a selection of finished work.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-[1320px] auto-rows-[240px] grid-cols-2 gap-4 px-6 md:grid-cols-3 md:px-10 lg:grid-cols-4">
          {GRAPHIC.map((p, i) => (
            <figure
              key={p.t}
              className={`reveal group relative overflow-hidden rounded-2xl border border-line ${p.span ?? ""}`}
              style={{ ["--d" as string]: `${(i % 4) * 0.06}s` }}
            >
              <div className="h-full transition-transform duration-700 group-hover:scale-105">
                <ThumbArt g={p.g} label={p.cat.split(" ")[0]} img={p.img} />
              </div>
              <figcaption className="absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-ink via-ink/50 to-transparent p-4 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                <span className="font-mono text-[9px] tracking-[0.2em] text-blue">
                  {p.cat}
                </span>
                <h3 className="font-display text-base font-semibold leading-tight">
                  {p.t}
                </h3>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* ==================== SEO ==================== */}
      <section className="relative z-10 border-y border-line bg-ink-2">
        <div className="mx-auto grid max-w-[1320px] gap-14 px-6 py-28 md:grid-cols-2 md:px-10">
          <div>
            <Label>SEO KNOWLEDGE</Label>
            <h2 className="reveal font-display text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl">
              Design with <span className="grad">visibility in mind.</span>
            </h2>
            <p
              className="reveal mt-6 max-w-md leading-relaxed text-muted"
              style={{ ["--d" as string]: "0.1s" }}
            >
              I apply practical SEO knowledge to web and digital projects —
              considering content structure, search intent, image optimization,
              page hierarchy, and on-page optimization.
            </p>
            <div
              className="reveal mt-8 flex flex-wrap gap-2 font-mono text-[10px] tracking-[0.15em] text-muted"
              style={{ ["--d" as string]: "0.15s" }}
            >
              {SEO_SKILLS.map((s) => (
                <span
                  key={s}
                  className="rounded-full border border-line px-3 py-1.5"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
          {/* data flow viz */}
          <div
            className="reveal grid place-items-center"
            style={{ ["--d" as string]: "0.2s" }}
          >
            <div className="flex w-full flex-col gap-3">
              {["CONTENT", "STRUCTURE", "USER", "SEARCH"].map((n, i) => (
                <div key={n} className="flex items-center gap-4">
                  <div
                    className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-line bg-panel font-mono text-[10px]"
                    style={{
                      color: ["#4d7cff", "#a06bff", "#4fe0a6", "#4d7cff"][i],
                    }}
                  >
                    0{i + 1}
                  </div>
                  <div className="h-px flex-1 bg-gradient-to-r from-blue/50 to-transparent" />
                  <span className="font-display text-xl font-semibold">
                    {n}
                  </span>
                </div>
              ))}
              <svg viewBox="0 0 200 20" className="mt-2 w-full">
                <line
                  x1="0"
                  y1="10"
                  x2="200"
                  y2="10"
                  stroke="var(--color-blue)"
                  strokeWidth="1"
                  strokeDasharray="200"
                  strokeDashoffset="200"
                  style={{ animation: "dash 2s ease forwards" }}
                />
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== PROCESS ==================== */}
      <section className="relative z-10 mx-auto max-w-[1320px] px-6 py-28 md:px-10">
        <Label>PROCESS</Label>
        <h2 className="reveal mb-14 font-display text-5xl font-bold leading-[0.95] tracking-tight md:text-7xl">
          From idea <span className="grad">to impact.</span>
        </h2>
        <div className="relative grid gap-6 md:grid-cols-5">
          <div className="absolute left-0 top-6 hidden h-px w-full bg-gradient-to-r from-blue via-violet to-green opacity-40 md:block" />
          {PROCESS.map((p, i) => (
            <div
              key={p.n}
              className="reveal relative"
              style={{ ["--d" as string]: `${i * 0.1}s` }}
            >
              <div className="relative z-10 mb-5 grid h-12 w-12 place-items-center rounded-full border border-line bg-ink font-mono text-xs text-blue">
                {p.n}
              </div>
              <h4 className="font-display text-lg font-semibold">{p.t}</h4>
              <p className="mt-2 font-mono text-[10px] leading-relaxed tracking-wide text-muted">
                {p.d}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ==================== TOOLS ==================== */}
      <section className="relative z-10 overflow-hidden border-y border-line bg-ink-2">
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-line opacity-40"
          style={{ animation: "orbit 40s linear infinite" }}
        />
        <div className="relative mx-auto max-w-[1320px] px-6 py-28 md:px-10">
          <Label>TOOLKIT</Label>
          <h2 className="reveal mb-14 font-display text-4xl font-bold tracking-tight md:text-6xl">
            Tools I work with
          </h2>
          <div className="grid gap-8 md:grid-cols-4">
            {TOOLS.map((grp, i) => (
              <div
                key={grp.g}
                className="reveal"
                style={{ ["--d" as string]: `${i * 0.08}s` }}
              >
                <div className="mb-4 font-mono text-[10px] tracking-[0.25em] text-blue">
                  {grp.g}
                </div>
                <div className="flex flex-wrap gap-2">
                  {grp.items.map((it) => (
                    <span
                      key={it}
                      data-hot=""
                      className="rounded-lg border border-line bg-panel px-3 py-2 font-mono text-[11px] transition-all hover:-translate-y-0.5 hover:border-violet hover:text-violet"
                    >
                      {it}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== ABOUT ==================== */}
      <section
        id="about"
        className="relative z-10 mx-auto max-w-[1320px] px-6 py-28 md:px-10"
      >
        <div className="grid gap-14 md:grid-cols-[1fr_1.2fr]">
          <div className="reveal group relative aspect-[4/5] overflow-hidden rounded-3xl border border-line">
            <div className="absolute inset-0 bg-gradient-to-br from-charcoal to-ink-2" />
            <img
              src={portrait}
              alt="Hoperson Meneses"
              className="absolute inset-x-0 bottom-0 mx-auto h-[92%] w-auto object-contain object-bottom drop-shadow-[0_0_40px_rgba(77,124,255,0.25)] transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <div
              className="absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100"
              style={{
                background:
                  "linear-gradient(120deg, transparent 30%, rgba(77,124,255,0.25) 50%, transparent 70%)",
              }}
            />
          </div>
          <div>
            <Label>ABOUT</Label>
            <h2 className="reveal font-display text-5xl font-bold leading-[0.95] tracking-tight md:text-7xl">
              Hi, I&apos;m <span className="grad">Hoperson.</span>
            </h2>
            <div
              className="reveal mt-6 space-y-4 leading-relaxed text-muted"
              style={{ ["--d" as string]: "0.1s" }}
            >
              <p>
                I&apos;m a Graphic, Web &amp; Motion Designer with experience
                creating visual and digital content for businesses, brands,
                products, events, and online platforms.
              </p>
              <p>
                My work ranges from logos, T-shirts, flyers, banners, and
                vehicle wraps to website design, responsive UI, motion graphics,
                and Amazon A+ content.
              </p>
              <p>
                I also have practical SEO knowledge, allowing me to consider
                design, content, structure, usability, and search visibility
                when working on digital projects.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== STATEMENT ==================== */}
      <section className="relative z-10 overflow-hidden border-y border-line py-32">
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "linear-gradient(var(--color-line) 1px,transparent 1px)",
            backgroundSize: "100% 44px",
            animation: "gridpan 16s linear infinite",
          }}
        />
        <h2 className="relative mx-auto max-w-[1320px] px-6 text-center font-display text-5xl font-bold leading-[0.95] tracking-tight md:px-10 md:text-[7rem]">
          <Words text="Ideas into" /> <br />
          <Words text="visual experiences." className="grad" delay={0.2} />
        </h2>
      </section>

      {/* ==================== CONTACT ==================== */}
      <section id="contact" className="relative z-10 overflow-hidden py-32">
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-30 blur-[120px]"
          style={{
            background:
              "radial-gradient(circle, var(--color-violet), transparent 70%)",
          }}
        />
        <div className="relative mx-auto max-w-[1320px] px-6 text-center md:px-10">
          <Label>LET&apos;S TALK</Label>
          <h2 className="reveal mx-auto font-display text-6xl font-bold leading-[0.9] tracking-tight md:text-[8rem]">
            Let&apos;s create <br />
            <span className="grad">something great.</span>
          </h2>
          <p
            className="reveal mx-auto mt-8 max-w-md leading-relaxed text-muted"
            style={{ ["--d" as string]: "0.1s" }}
          >
            Have a website, brand, product, campaign, or design project in mind?
          </p>
          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=hopersonmeneses@gmail.com&su=Start%20a%20Project"
            target="_blank"
            rel="noopener noreferrer"
            data-hot=""
            className="group relative mt-10 inline-flex items-center gap-3 overflow-hidden rounded-full bg-gradient-to-r from-blue via-violet to-green px-10 py-5 font-mono text-sm tracking-[0.2em] text-ink transition-transform hover:scale-105"
          >
            <span
              className="absolute inset-0 -z-10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-70"
              style={{
                background:
                  "linear-gradient(90deg,var(--color-blue),var(--color-green))",
              }}
            />
            START A PROJECT{" "}
            <span className="transition-transform group-hover:translate-x-1">
              →
            </span>
          </a>
        </div>
      </section>

      {/* ==================== FOOTER ==================== */}
      <footer className="relative z-10 border-t border-line bg-ink-2">
        <div className="mx-auto max-w-[1320px] px-6 py-16 md:px-10">
          <div className="flex flex-col justify-between gap-10 md:flex-row">
            <div>
              <img src={logo} alt="Click to Fit" className="h-10 w-auto" />
              <div className="mt-4 font-mono text-[10px] tracking-[0.3em] text-muted">
                GRAPHIC · WEB · MOTION · SEO
              </div>
            </div>
            <div className="flex gap-16">
              <div>
                <div className="mb-4 font-mono text-[10px] tracking-[0.25em] text-faint">
                  MENU
                </div>
                <ul className="space-y-2 font-mono text-[11px] text-muted">
                  {NAV.map((n) => (
                    <li key={n}>
                      <a
                        href={`#${n.toLowerCase()}`}
                        className="transition-colors hover:text-blue"
                      >
                        {n}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <div className="mb-4 font-mono text-[10px] tracking-[0.25em] text-faint">
                  SOCIAL
                </div>
                <ul className="space-y-2 font-mono text-[11px] text-muted">
                  {[
                    { s: "Behance", href: "#" },
                    {
                      s: "Facebook",
                      href: "https://www.facebook.com/opengzky",
                    },
                    {
                      s: "Instagram",
                      href: "https://www.instagram.com/h.r.meneses/?hl=en",
                    },
                    { s: "YouTube", href: "#" },
                    {
                      s: "LinkedIn",
                      href: "https://www.linkedin.com/in/hoperson",
                    },
                  ].map(({ s, href }) => (
                    <li key={s}>
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-colors hover:text-blue"
                      >
                        {s}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <div className="mt-14 flex items-center justify-between border-t border-line pt-6 font-mono text-[10px] tracking-[0.2em] text-faint">
            <span>© 2026 Hoperson M. All Rights Reserved.</span>
            <a
              href="#home"
              className="flex items-center gap-2 transition-colors hover:text-blue"
            >
              <span className="animate-bounce">↑</span> BACK TO TOP
            </a>
          </div>
        </div>
      </footer>

      {/* ==================== PROJECT OVERLAY ==================== */}
      {open !== null && (
        <div
          className="fixed inset-0 z-[110] grid place-items-center bg-ink/90 p-6 backdrop-blur-lg"
          onClick={() => setOpen(null)}
        >
          <div
            className="relative max-h-[86vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-line bg-panel"
            onClick={(e) => e.stopPropagation()}
            style={{ animation: "wordin 0.4s ease forwards", opacity: 0 }}
          >
            <div className="relative aspect-[16/8]">
              <ThumbArt
                g={WORK[open].g}
                label={WORK[open].c}
                img={"img" in WORK[open] ? WORK[open].img : undefined}
              />
            </div>
            <button
              onClick={() => setOpen(null)}
              className="absolute right-5 top-5 grid h-10 w-10 place-items-center rounded-full border border-white/30 bg-ink/50 backdrop-blur-md transition-colors hover:border-white"
            >
              ✕
            </button>
            <div
              className={`p-8 ${WORK[open].cat.toLowerCase() === 't-shirt' ? 'flex flex-col' : ''}`}
            >
              <div className="grid gap-6 border-b border-line pb-6 font-mono text-[10px] tracking-[0.2em] md:grid-cols-4">
                <div>
                  <div className="mb-1 text-faint">PROJECT</div>
                  <div className="text-fore">{WORK[open].t}</div>
                </div>
                <div>
                  <div className="mb-1 text-faint">CATEGORY</div>
                  <div className="text-fore">{WORK[open].cat}</div>
                </div>
                <div>
                  <div className="mb-1 text-faint">ROLE</div>
                  <div className="text-fore">Lead Designer</div>
                </div>
                <div>
                  <div className="mb-1 text-faint">TOOLS</div>
                  <div className="text-fore">Figma · AE · PS</div>
                </div>
              </div>
              {WORK[open].cat.toLowerCase() !== 't-shirt' && (
                <p className="mt-6 max-w-2xl leading-relaxed text-muted">
                  A {WORK[open].cat.toLowerCase()} project crafted with a focus
                  on strong visual hierarchy, brand consistency, and
                  platform-ready delivery — combining creative direction with
                  practical execution.
                </p>
              )}
              <div
                className="mt-6 grid gap-4 sm:grid-cols-2"
                style={
                  WORK[open].cat.toLowerCase() === 't-shirt'
                    ? { backgroundColor: 'rgb(255, 255, 255)' }
                    : undefined
                }
              >
                {WORK[open].g.map((c, k) =>
                  WORK[open].cat.toLowerCase() === 't-shirt' && k === 1 ? (
                    <img
                      key={k}
                      src={teamSagadShirt}
                      alt="Team Sagad t-shirt design"
                      className="aspect-video w-full rounded-xl object-contain"
                      style={{ background: 'rgb(204, 74, 18)' }}
                    />
                  ) : (
                  <div
                    key={k}
                    className="aspect-video rounded-xl"
                    style={{
                      background:
                        WORK[open].cat.toLowerCase() === 't-shirt'
                          ? 'rgb(204, 74, 18)'
                          : `linear-gradient(135deg, ${c}, ${WORK[open].g[(k + 1) % 2]})`,
                    }}
                  />
                  ),
                )}
              </div>
              <div className="mt-8 flex justify-between font-mono text-[11px] tracking-[0.2em]">
                <button
                  onClick={() =>
                    setOpen((o) => (o! - 1 + WORK.length) % WORK.length)
                  }
                  className="text-muted transition-colors hover:text-blue"
                >
                  ← PREVIOUS
                </button>
                <button
                  onClick={() => setOpen((o) => (o! + 1) % WORK.length)}
                  className="text-muted transition-colors hover:text-blue"
                >
                  NEXT →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
