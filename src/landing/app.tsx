import { useState, type FormEvent, type ReactNode } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { BRAND_LOGOS, FACTS, FAQ, GROUPS, INDUSTRIES, NUMBERS, SETS, TOPICS, img, type FlickSet, type Placement } from "./data"
import { Layers, Thumbs, useFlick } from "./flick"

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
  const f = useFlick(ind.set)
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
            <button type="button" className="frame" style={{ aspectRatio: ind.frame }} onClick={f.next} aria-label="Switch to the next version">
              <Layers set={ind.set} index={f.index} />
              <span className="cue">Tap to switch</span>
              <span className="vname">{ind.set.names[f.index]}</span>
            </button>
            <Thumbs set={ind.set} index={f.index} pick={f.pick} className="thumbs" />
            <p className="cap">{ind.caption}</p>
          </div>
          <div className="facts">
            {FACTS.map(([h, p], n) => (
              <div className="fact" key={h}><span className="ix">0{n + 1}</span><div><h3>{h}</h3><p>{p}</p></div></div>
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
    <div className="band" aria-label="Brands and agencies working with Flam">
      <div className="logos">{row}<div className="logos-dup" aria-hidden="true">{row}</div></div>
    </div>
  )
}

const Skel = ({ w }: { w: string }) => <i className="sk" style={{ width: w }} />

function AdCopy({ p, flick }: { p: Placement; flick: boolean }) {
  return <div className="adrow"><div><b>{p.headline}</b><small>{flick && p.frame !== "pdp" ? "Tap to switch" : p.sub}</small></div><span className="adbtn">{p.cta}</span></div>
}

/** One placement drawn inside a gray skeleton of where it runs, as it is today or as a Flick. */
function Frame({ p, flick }: { p: Placement; flick: boolean }) {
  const f = useFlick(p.set, flick)
  const media = (ratio: string, over?: ReactNode) => (
    <div className="fl" style={{ aspectRatio: ratio }} onClick={flick ? f.next : undefined}>
      {flick ? <Layers set={p.set} index={f.index} /> : <img className="still" src={img(p.set, 0)} alt={`${p.set.shot}: ${p.set.names[0]}`} />}
      {over}
      {flick && <Thumbs set={p.set} index={f.index} pick={f.pick} className="mini" />}
    </div>
  )
  const over = (
    <div className="over"><small>{p.brand}</small><b>{p.headline}</b><span className="adbtn">{p.cta}</span></div>
  )
  const who = <div className="sk-row"><i className="sk-av" /><div><b className="br">{p.brand}</b><small>{p.frame === "post" ? "Original audio" : "Sponsored"}</small></div></div>
  const acts = <div className="sk-acts"><i /><i /><i /><Skel w="38%" /></div>

  if (p.frame === "feed") return (
    <div className="feed">
      {who}
      {flick ? media("1/1") : <div className="catalog"><img src={img(p.set, 0)} alt={p.set.names[0]} /><img src={img(p.set, 1)} alt="" /></div>}
      <AdCopy p={p} flick={flick} />
      {!flick && <div className="dots"><i className="on" /><i /><i /><i /></div>}
      {acts}
    </div>
  )
  if (p.frame === "story" || p.frame === "post") return (
    <div className="feed tall">
      {who}
      {media("9/14", p.frame === "story" ? over : <div className="over low"><b>{p.headline}</b></div>)}
      {acts}
    </div>
  )
  if (p.frame === "banner") return (
    <div className="feed article">
      <Skel w="70%" /><Skel w="96%" /><Skel w="88%" />
      <div className="slot"><span className="adtag">Ad</span>{media("300/250", over)}</div>
      <Skel w="92%" /><Skel w="60%" />
    </div>
  )
  return (
    <div className={`browser fr-${p.frame}`}>
      <div className="bar"><i /><i /><i /><span>{p.brand.toLowerCase().replace(/[^a-z]+/g, "")}.com</span></div>
      {p.frame === "hero" ? media("16/9", over) : (
        <div className="pdp-grid">
          <div>
            {media("4/5")}
            {!flick && <div className="gallery">{p.set.names.map((n, i) => <img key={n} src={img(p.set, i)} alt="" className={i === 0 ? "on" : ""} />)}</div>}
          </div>
          <div className="pdp-info">
            <small>{p.brand}</small><b>{p.headline}</b><span className="cost">{p.sub}</span>
            <span className="shade">Shade: {flick ? p.set.names[f.index] : p.set.names[0]}</span>
            <Skel w="90%" /><Skel w="70%" />
            <span className="adbtn wide">{p.cta}</span>
          </div>
        </div>
      )}
    </div>
  )
}

function Compare() {
  const [g, setG] = useState(0)
  const [pi, setPi] = useState(0)
  const [side, setSide] = useState<"today" | "flicks">("flicks")
  const group = GROUPS[g]
  const p = group.placements[pi]
  return (
    <section className="sec">
      <div className="wrap">
        <div className="head">
          <h2 className="disp">The same space. <em>A lot more in it.</em></h2>
          <p className="sub">Pick something you run today. See it as a Flick, and how it gets there.</p>
        </div>
        <div className="chips" role="tablist" aria-label="Where it runs">
          {GROUPS.map((x, n) => <button key={x.label} type="button" role="tab" aria-selected={n === g} className={`chip${n === g ? " on" : ""}`} onClick={() => { setG(n); setPi(0) }}>{x.label}</button>)}
        </div>
        <div className="tabs" role="tablist" aria-label="Placement">
          {group.placements.map((x, n) => <button key={x.label} type="button" role="tab" aria-selected={n === pi} className={n === pi ? "on" : ""} onClick={() => setPi(n)}>{x.label}</button>)}
        </div>
        <div className="toggle" role="group" aria-label="Show">
          <button type="button" className={side === "today" ? "on" : ""} onClick={() => setSide("today")}>Today</button>
          <button type="button" className={side === "flicks" ? "on" : ""} onClick={() => setSide("flicks")}>With Flicks</button>
        </div>
        <div className="cmp" data-side={side}>
          <div className="side old">
            <div className="side-h"><span className="tag">Today</span><p>{p.today}</p></div>
            <Frame key={`${p.label}-t`} p={p} flick={false} />
          </div>
          <div className="side new">
            <div className="side-h"><span className="tag">With Flicks</span><p>{p.flicks}</p></div>
            <Frame key={`${p.label}-f`} p={p} flick />
          </div>
        </div>
        <div className={`get${group.stat ? "" : " nostat"}`}>
          <div>
            <p><b>{group.gets[0]}</b> {group.gets[1]}</p>
            <div className="plats">
              {group.logos.map(([file, name, named]) => named
                ? <span className="pl" key={name}><img src={`/logos/${file}`} alt="" loading="lazy" />{name}</span>
                : <img key={name} src={`/logos/${file}`} alt={name} loading="lazy" />)}
            </div>
          </div>
          {group.stat && <div className="big"><b>{group.stat[0]}</b><span>{group.stat[1]}</span></div>}
        </div>
        <p className="closing">Same placement, no rebuild. More products seen, and a reason to tap.</p>
      </div>
    </section>
  )
}

const LinkIcon = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" /></svg>
const TagIcon = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 11l8-8h9v9l-8 8z" /><circle cx="16" cy="8" r="1.4" /></svg>
const CodeIcon = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M8 7l-5 5 5 5M16 7l5 5-5 5" /></svg>

const VARIATIONS = [
  [1, "Black trail", "Best click rate", "186K", "121K", "4.4K", "2.4%"],
  [0, "Red runner", "Starts here", "212K", "118K", "3.1K", "1.5%"],
  [2, "Cream retro", "", "158K", "93K", "2.6K", "1.6%"],
  [3, "Lime racer", "", "131K", "73K", "1.9K", "1.5%"],
] as const

function Steps() {
  const car = useFlick(SETS.car)
  return (
    <section className="sec glow-r">
      <div className="wrap">
        <div className="head">
          <h2 className="disp">Create it. Publish it. <em>See what people chose.</em></h2>
          <p className="sub">No shoot and no edit suite. And once it is live, every tap tells you something.</p>
        </div>
        <div className="bento">
          <div className="cell">
            <div className="step"><span className="ix">01</span><h3>Create</h3><p>Describe it, or paste a product link. Approve the storyboard before any video is made.</p></div>
            <div className="ui">
              <div className="prompt"><span>A Flick for our fall sneaker drop. Four colorways, same street shot, vertical.</span>
                <div className="row"><span className="pill"><LinkIcon />Product link</span><span className="pill">9:16</span><span className="pill x8">8 sec</span><span className="go">Send</span></div></div>
              <div className="board">{SETS.sneaker.names.map((n, i) => <div key={n}><img src={img(SETS.sneaker, i)} alt="" loading="lazy" /><span>{n}</span></div>)}</div>
              <div className="make"><div><b>Make 4 videos</b><small>Storyboard approved · 9:16 · 8 seconds each</small></div><span className="go">Make</span></div>
            </div>
          </div>
          <div className="cell">
            <div className="step"><span className="ix">02</span><h3>Publish</h3><p>Add text, buttons and a call to action on the canvas. Export once and use it everywhere.</p></div>
            <div className="ui">
              <div className="canvas" onClick={car.next}>
                <Layers set={SETS.car} index={car.index} />
                <div className="ov"><small>Solane Motors</small><b>Find your Solane</b><span>Build yours</span></div>
                <Thumbs set={SETS.car} index={car.index} pick={car.pick} className="mini" />
              </div>
              <div className="out"><span className="ic"><LinkIcon /></span><div><b>Link</b><code>flicks.flamapp.ai/f/find-your-solane</code></div><span className="cp">Copy</span></div>
              <div className="out"><span className="ic"><TagIcon /></span><div><b>Ad tag</b><code>{'<script src="https://flicks.flamapp.ai/tag/8f2c.js">'}</code></div><span className="cp">Copy</span></div>
              <div className="out"><span className="ic"><CodeIcon /></span><div><b>Embed code</b><code>{'<flam-flick id="find-your-solane"></flam-flick>'}</code></div><span className="cp">Copy</span></div>
            </div>
          </div>
          <div className="cell wide">
            <div className="step"><span className="ix">03</span><h3>Measure</h3><p>A video tells you who watched. A Flick tells you what they chose: which version got the views, the taps and the clicks.</p>
              <div className="stat"><b>20%</b><span>interaction rate</span></div>
              <div className="src"><h4>By source</h4>
                {[["Ads", "93%", "640K"], ["Embeds", "7%", "47K"], ["Link", "1%", "144"]].map(([n, w, v]) => <div key={n}><span>{n}</span><i><u style={{ width: w }} /></i><em>{v}</em></div>)}
              </div>
            </div>
            <div className="dash">
              <div className="tiles">
                {[["Views", "687K", "About 102K a day", "var(--series-1)"], ["Interactions", "405K", "0.59 per view", "var(--series-3)"], ["Clicks", "12K", "1.7% of views", "var(--series-4)"], ["Avg watch time", "7.3s", "1,398 h watched", "var(--series-5)"]].map(([l, v, s, c], n) => (
                  <div className={`tile${n === 0 ? " on" : ""}`} key={l}><small><i style={{ background: c }} />{l}</small><b>{v}</b><em>{s}</em></div>
                ))}
              </div>
              <div className="chart"><h4>Views by day</h4><p>Nov 26 to Dec 2</p>
                <svg viewBox="0 0 600 130" preserveAspectRatio="none" aria-hidden="true"><g stroke="oklch(1 0 0 / .08)"><path d="M0 30H600M0 65H600M0 100H600" /></g><path d="M0 96C50 90 60 70 100 66S160 84 200 72 260 34 300 40 360 60 400 46 460 18 500 24 570 40 600 30V130H0Z" style={{ fill: "color-mix(in oklch, var(--series-1) 16%, transparent)" }} /><path d="M0 96C50 90 60 70 100 66S160 84 200 72 260 34 300 40 360 60 400 46 460 18 500 24 570 40 600 30" fill="none" style={{ stroke: "var(--series-1)" }} strokeWidth="2.5" vectorEffect="non-scaling-stroke" /></svg>
              </div>
              <div className="vars"><h4>Variations</h4><p>How each variation did, and which gets the most clicks</p>
                <div className="vt">
                  <span className="h">Variation</span><span className="h r">Views</span><span className="h r x">Interactions</span><span className="h r x">Clicks</span><span className="h r">Click rate</span>
                  {VARIATIONS.map(([i, name, badge, a, b, c, d]) => (
                    <div className="vr" key={name}>
                      <span className="nm"><img src={img(SETS.sneaker, i)} alt="" loading="lazy" />{name}{badge && <i className={`badge${badge.startsWith("Best") ? " win" : ""}`}>{badge}</i>}</span>
                      <span className="r">{a}</span><span className="r x">{b}</span><span className="r x">{c}</span><span className="r">{d}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="head after"><Cta>Start creating</Cta></div>
      </div>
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

function Ask() {
  const [open, setOpen] = useState(0)
  return (
    <section className="sec" id="pricing">
      <div className="wrap ask">
        <div className="col">
          <div className="price">
            <h2 className="disp">Your first 1,000 credits <em>are free.</em></h2>
            <p>Every new account gets 1,000 free credits, worth $100. Credits are used when videos are made.</p>
            <Cta>Start creating</Cta>
            <p className="ent">Making Flicks at volume or across many brands? <a href="#contact">Talk to us</a> about enterprise and bulk plans.</p>
          </div>
          <div id="contact"><ContactForm /></div>
        </div>
        <div className="faq">
          <h3>Questions</h3>
          {FAQ.map(([q, a], i) => (
            <div className={`q${open === i ? " open" : ""}`} key={q}>
              <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>{q}</button>
              {open === i && <p>{a}</p>}
            </div>
          ))}
        </div>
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
      <Ask />
      <Close />
    </main>
  )
}
