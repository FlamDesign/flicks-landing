import { useEffect, useRef, useState, type CSSProperties, type FormEvent, type ReactNode } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { BRAND_LOGOS, FACTS, FAQ, GROUPS, INDUSTRIES, NUMBERS, SETS, TOPICS, img, type FlickSet, type Placement } from "./data"
import { AdFlick, Layers, Thumbs, useFlick } from "./flick"

// Buttons are not linked yet: they will go to the app's sign-up page.
const Cta = ({ children, kind = "white", small }: { children: ReactNode; kind?: "white" | "glass"; small?: boolean }) => (
  <button type="button" className={`btn btn-${kind}${small ? " btn-sm" : ""}`}>{children}</button>
)

function HeroFlick({ set, className }: { set: FlickSet; className: string }) {
  const f = useFlick(set)
  return (
    <>
      <button type="button" className={`hero-media ${className}`} onClick={f.next} aria-label="Switch to the next version">
        <Layers set={set} index={f.index} />
      </button>
      <div className={`strip ${className}`}>
        <Thumbs set={set} index={f.index} pick={f.pick} className="strip-thumbs" />
        <span className="tap">Tap to switch</span>
      </div>
    </>
  )
}

function Hero() {
  return (
    <section className="hero">
      <header className="nav">
        <img className="logo" src="/img/flicks.svg" alt="Flicks" />
        <div className="nav-r"><button type="button" className="nav-link">Sign in</button><Cta small>Sign up</Cta></div>
      </header>
      <div className="hero-copy">
        <h1 className="disp">Video your audience can <em>switch.</em></h1>
        <p className="sub">Flicks are interactive videos. One tap switches the product, the person or the scene, instantly, while the video keeps playing.</p>
        <div className="cta"><Cta>Start creating</Cta><Cta kind="glass">Try a Flick</Cta></div>
        <p className="fine">Start with 1,000 free credits, worth $100.</p>
      </div>
      <div className="hero-foot">
        <HeroFlick set={SETS.car} className="dk" />
        <HeroFlick set={SETS.sneaker} className="ph" />
        <dl className="nums">
          {NUMBERS.map(([n, label]) => <div className="num" key={label}><dt>{n}</dt><dd>{label}</dd></div>)}
        </dl>
      </div>
    </section>
  )
}

function What() {
  const [i, setI] = useState(1)
  const ind = INDUSTRIES[i]
  return (
    <section className="sec glow-l">
      <div className="wrap">
        <div className="head">
          <h2 className="disp">One video. Many versions. <em>All playing at once.</em></h2>
          <p className="sub">A Flick holds multiple versions of the same shot. Switch to the next one instantly, at the same moment in the video. Nothing loads and nothing restarts.</p>
        </div>
        <div className="chips" role="tablist" aria-label="Industry">
          {INDUSTRIES.map((x, n) => <button key={x.label} type="button" role="tab" aria-selected={n === i} className={`chip${n === i ? " on" : ""}`} onClick={() => setI(n)}>{x.label}</button>)}
        </div>
        <div className="what">
          <div className="flick">
            {/* One frame for every industry, so the page does not move when the industry changes. */}
            <AdFlick key={ind.label} set={ind.set} ratio="4/5" ad={{ ...ind.ad, hint: true }} className="feature" />
            <p className="cap">{ind.caption}</p>
          </div>
          <div className="facts">
            {FACTS.map(([h, p]) => (
              <div className="fact" key={h}><h3>{h}</h3><p>{p}</p></div>
            ))}
            <Cta>Make one like this</Cta>
          </div>
        </div>
      </div>
    </section>
  )
}

function LogoBand() {
  const row = BRAND_LOGOS.map(([file, name, cls]) => <img key={name} className={cls} src={`/logos/${file}`} alt={name} loading="lazy" />)
  return (
    <div className="band">
      <p className="band-h">Brands and agencies working with Flam</p>
      <div className="logos">{row}<div className="logos-dup" aria-hidden="true">{row}</div></div>
    </div>
  )
}

const Skel = ({ w }: { w: string }) => <i className="sk" style={{ width: w }} />

/** One placement drawn inside a gray skeleton of where it runs, as it is today or as a Flick. */
function Frame({ p, flick }: { p: Placement; flick: boolean }) {
  const pdp = useFlick(p.set, flick && p.frame === "pdp")
  const still = !flick
  const who = <div className="sk-row"><i className="sk-av" /><div><b className="br">{p.brand}</b><small>{p.frame === "post" ? "Original audio" : "Sponsored"}</small></div></div>
  const acts = <div className="sk-acts"><i /><i /><i /><Skel w="38%" /></div>

  if (p.frame === "feed") return (
    <div className="feed">
      {who}
      {flick
        ? <AdFlick set={p.set} ratio="1/1" ad={{ brand: p.brand, switcher: "rail" }} />
        : <div className="catalog"><img src={img(p.set, 0)} alt={p.set.names[0]} /><img src={img(p.set, 1)} alt="" /></div>}
      <div className="adrow"><div><b>{p.headline}</b><small>{p.sub}</small></div><span className="adbtn">{p.cta}</span></div>
      {!flick && <div className="dots"><i className="on" /><i /><i /><i /></div>}
      {acts}
    </div>
  )
  if (p.frame === "story") return (
    <div className="feed tall">
      {who}
      <AdFlick set={p.set} ratio="9/14" still={still} ad={{ brand: p.brand, headline: p.headline, sub: p.sub, cta: p.cta, switcher: "strip" }} />
      {acts}
    </div>
  )
  if (p.frame === "post") return (
    <div className="feed tall">
      {who}
      <AdFlick set={p.set} ratio="9/14" still={still} ad={{ headline: p.headline, cta: p.cta, switcher: "rail" }} />
      {acts}
    </div>
  )
  if (p.frame === "banner") return (
    <div className="feed article">
      <Skel w="70%" /><Skel w="96%" /><Skel w="88%" />
      <div className="slot"><span className="adtag">Ad</span><AdFlick set={p.set} ratio="300/250" still={still} ad={{ brand: p.brand, headline: p.headline, cta: p.cta, switcher: "tiles" }} /></div>
      <Skel w="92%" /><Skel w="60%" />
    </div>
  )
  return (
    <div className={`browser fr-${p.frame}`}>
      <div className="bar"><i /><i /><i /><span>{p.brand.toLowerCase().replace(/[^a-z]+/g, "")}.com</span></div>
      {p.frame === "hero" ? <AdFlick set={p.set} ratio="16/9" still={still} ad={{ brand: p.brand, headline: p.headline, sub: p.sub, cta: p.cta, wide: true }} /> : (
        <div className="pdp-grid">
          <div>
            <AdFlick set={p.set} ratio="4/5" still={still} flick={pdp} ad={{ switcher: "swatches" }} />
            {!flick && <div className="gallery">{p.set.names.map((n, i) => <img key={n} src={img(p.set, i)} alt="" className={i === 0 ? "on" : ""} />)}</div>}
          </div>
          <div className="pdp-info">
            <small>{p.brand}</small><b>{p.headline}</b><span className="cost">{p.sub}</span>
            <span className="shade">Shade: {flick ? p.set.names[pdp.index] : p.set.names[0]}</span>
            <Skel w="90%" /><Skel w="70%" />
            <span className="adbtn wide">{p.cta}</span>
          </div>
        </div>
      )}
    </div>
  )
}

// Every placement at one level: one row of choices, no category first.
const PLACEMENTS = GROUPS.flatMap((g) => g.placements.map((p) => ({ p, g })))

function Compare() {
  const [i, setI] = useState(0)
  const [side, setSide] = useState<"today" | "flicks">("flicks")
  const { p } = PLACEMENTS[i]
  return (
    <section className="sec">
      <div className="wrap">
        <div className="head">
          <h2 className="disp">The same space. <em>A lot more in it.</em></h2>
          <p className="sub">Pick something you run today. See it as a Flick, and how it gets there.</p>
        </div>
        <div className="chips" role="tablist" aria-label="Placement">
          {PLACEMENTS.map((x, n) => <button key={x.p.label} type="button" role="tab" aria-selected={n === i} className={`chip${n === i ? " on" : ""}`} onClick={() => setI(n)}>{x.p.label}</button>)}
        </div>
        <div className="cmp2">
          <div className="stage">
            <div className="toggle" role="group" aria-label="Show">
              <button type="button" className={side === "today" ? "on" : ""} onClick={() => setSide("today")}>Today</button>
              <button type="button" className={side === "flicks" ? "on" : ""} onClick={() => setSide("flicks")}>With Flicks</button>
            </div>
            <div className="cmp" data-side={side}>
              <div className="side old"><div className="side-h"><span className="tag">Today</span><p>{p.today}</p></div><Frame key={`${p.label}-t`} p={p} flick={false} /></div>
              <div className="side new"><div className="side-h"><span className="tag">With Flicks</span><p>{p.flicks}</p></div><Frame key={`${p.label}-f`} p={p} flick /></div>
            </div>
          </div>
        </div>
        <p className="closing">Same placement, no rebuild. More products seen, and a reason to tap.</p>
      </div>
    </section>
  )
}

// The product itself: real screens of the app, one real Flick followed from the chat to its numbers.
const STEPS = [
  { title: "Create", line: "Describe it, paste a product link or bring your own clips. The chat sets up the brand, the storyboard and every variation.", shots: ["create-1", "create-2", "create-3", "create-4"], ratio: 1.6, alt: "The Flicks editor: a Flick on the canvas with the chat beside it" },
  { title: "Publish", line: "Add text, buttons and a call to action on the canvas. Export once and use it as a link, in ads or embedded on your site.", shots: ["publish-1", "publish-2", "publish-3"], ratio: 1.6, alt: "A Flick's page: the player, its link, ad placements and embeds" },
  { title: "Measure", line: "A video tells you who watched. A Flick tells you what they chose: views, switches and clicks, for every variation.", shots: ["measure-1", "measure-2", "measure-3", "measure-4"], ratio: 1.669, alt: "Flicks analytics: views, interactions, clicks and watch time by day" },
]

/** Screens of one step, shown one after another while its card is the one in front. */
function Shots({ step, live }: { step: (typeof STEPS)[number]; live: boolean }) {
  const [i, setI] = useState(0)
  useEffect(() => {
    if (!live) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const t = window.setInterval(() => setI((n) => (n + 1) % step.shots.length), 2200)
    return () => window.clearInterval(t)
  }, [live, step.shots.length])
  return (
    <div className="shots-col">
      <div className="shots" style={{ "--r": step.ratio } as CSSProperties}>
        {step.shots.map((name, n) => <img key={name} src={`/ui/${name}.jpg`} alt={n === i ? step.alt : ""} aria-hidden={n !== i} className={n === i ? "on" : ""} loading="lazy" />)}
      </div>
      <div className="segs" aria-hidden="true">{step.shots.map((name, n) => <i key={name} className={n === i ? "on" : ""} />)}</div>
    </div>
  )
}

/** Cards that stack as the page scrolls: the next one rises over the one before, which tips back. */
function Steps() {
  const track = useRef<HTMLDivElement>(null)
  const cards = useRef<(HTMLElement | null)[]>([])
  const [active, setActive] = useState(0)
  useEffect(() => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    let raf = 0
    const place = () => {
      raf = 0
      const el = track.current
      if (!el) return
      const r = el.getBoundingClientRect()
      const span = (r.height - window.innerHeight) / (STEPS.length - 1)
      const p = Math.max(0, Math.min(STEPS.length - 1, -r.top / span))
      cards.current.forEach((c, i) => {
        if (!c) return
        const d = p - i
        if (d <= -1) c.style.transform = "translateY(100vh)"
        else if (d < 0) c.style.transform = `translateY(${-d * 100}vh)`
        else {
          const t = Math.min(d, 1)
          c.style.transform = calm ? `scale(${1 - 0.05 * t})` : `perspective(1800px) translateY(${-t * 3.5}%) scale(${1 - 0.07 * t}) rotateX(${t * 5}deg)`
        }
        c.style.setProperty("--dim", String(d > 0 ? Math.min(d, 1) * 0.55 : 0))
      })
      setActive(Math.round(p))
    }
    const on = () => { if (!raf) raf = requestAnimationFrame(place) }
    place()
    window.addEventListener("scroll", on, { passive: true })
    window.addEventListener("resize", on)
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); cancelAnimationFrame(raf) }
  }, [])
  return (
    <section className="sec steps glow-r">
      <div className="wrap">
        <div className="head">
          <h2 className="disp">Create it. Publish it. <em>See what people chose.</em></h2>
          <p className="sub">No shoot and no edit suite. And once it is live, every tap tells you something.</p>
        </div>
      </div>
      <div className="stack" ref={track} style={{ "--n": STEPS.length } as CSSProperties}>
        <div className="stack-stick">
          {STEPS.map((st, i) => (
            <article key={st.title} className={`card c${i + 1}`} ref={(el) => { cards.current[i] = el }}>
              <div className="card-copy"><h3>{st.title}</h3><p>{st.line}</p></div>
              <Shots step={st} live={active === i} />
            </article>
          ))}
        </div>
      </div>
      <div className="wrap"><div className="head after"><Cta>Start creating</Cta></div></div>
    </section>
  )
}

function ContactForm() {
  const [sent, setSent] = useState(false)
  // The backend is wired later: for now a valid form only shows the confirmation.
  const submit = (e: FormEvent) => { e.preventDefault(); setSent(true) }
  if (sent) return <div className="form sent" role="status"><h3>Thanks.</h3><p>The team will get back to you.</p></div>
  return (
    <form className="form" onSubmit={submit}>
      <h3>Still have a question? Ask us.</h3>
      <div className="fields font-sans">
        <div className="f2">
          <div className="fld"><Label htmlFor="c-name">Name</Label><Input id="c-name" name="name" autoComplete="name" required /></div>
          <div className="fld"><Label htmlFor="c-email">Work email</Label><Input id="c-email" name="email" type="email" autoComplete="email" required /></div>
        </div>
        <div className="f2">
          <div className="fld"><Label htmlFor="c-company">Company</Label><Input id="c-company" name="company" autoComplete="organization" required /></div>
          <div className="fld"><Label htmlFor="c-topic">What is this about?</Label>
            <Select name="topic" defaultValue={TOPICS[0]}>
              <SelectTrigger id="c-topic" className="w-full"><SelectValue /></SelectTrigger>
              <SelectContent>{TOPICS.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}</SelectContent>
            </Select>
          </div>
        </div>
        <div className="fld"><Label htmlFor="c-msg">Message (optional)</Label><Textarea id="c-msg" name="message" rows={4} /></div>
        <Button type="submit" size="lg" className="self-start">Send</Button>
      </div>
    </form>
  )
}

function Credits() {
  return (
    <section className="sec sec-tight" id="pricing">
      <div className="wrap">
        <div className="price">
          <div className="price-main">
            <h2 className="disp">Your first 1,000 credits <em>are free.</em></h2>
            <p>Every new account gets 1,000 free credits, worth $100. Credits are used when videos are made.</p>
            <Cta>Start creating</Cta>
          </div>
          <div className="price-side">
            <dl><div><dt>1,000</dt><dd>free credits</dd></div><div><dt>$100</dt><dd>of video</dd></div></dl>
            <p className="ent">Making Flicks at volume or across many brands? <a href="#contact">Talk to us</a> about enterprise and bulk plans.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

function Ask() {
  const [open, setOpen] = useState(0)
  return (
    <section className="sec">
      <div className="wrap ask">
        <div className="faq">
          <h3>Questions</h3>
          {FAQ.map(([q, a], i) => (
            <div className={`q${open === i ? " open" : ""}`} key={q}>
              <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>{q}</button>
              {open === i && <p>{a}</p>}
            </div>
          ))}
        </div>
        <div id="contact"><ContactForm /></div>
      </div>
    </section>
  )
}

function Close() {
  return (
    <>
      <section className="end">
        <h2 className="disp">Make your <em>first Flick.</em></h2>
        <p className="fine">Start with 1,000 free credits, worth $100.</p>
        <Cta>Start creating</Cta>
      </section>
      <footer className="foot">
        <div className="wrap">
          <div className="foot-top">
            <div><img className="logo" src="/img/flicks-by-flam.svg" alt="Flicks by Flam" /><p className="about">Flicks is made by Flam, an AI interactive content company based in San Francisco.</p></div>
            <nav aria-label="Footer"><span>About Flam</span><span>Contact</span><span>Privacy</span><span>Terms</span></nav>
          </div>
          <div className="foot-bot"><span>© 2026 Flam. All rights reserved.</span><div className="soc"><span>LinkedIn</span><span>Instagram</span><span>X</span><span>YouTube</span></div></div>
        </div>
      </footer>
    </>
  )
}

export function App() {
  return (
    <main className="lp">
      <Hero />
      <What />
      <LogoBand />
      <Compare />
      <Steps />
      <Credits />
      <Ask />
      <Close />
    </main>
  )
}
