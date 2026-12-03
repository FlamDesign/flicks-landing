import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react"
import "./demo.css"

// The product, redrawn on a 1280 × 800 board so a camera can move over it and zoom without blur.
// One made-up brand runs through all three: Kestrel, a sneaker in four colorways.
const NAMES = ["Red runner", "Black trail", "Cream retro", "Lime racer"]
const shoe = (i: number) => `/img/sneaker${i + 1}.jpg`
const PROMPT = "Kestrel's fall drop. One runner landing on a wet city curb, in four colorways. Vertical, 8 seconds."
const TAG = "https://ads.flamapp.ai/vast/4.2/pl_kestrel.xml?click=%%TTD_CLK%%&cb=%%TTD_CACHEBUSTER%%"
const EMBED = '<script src="https://flamapp.ai/embed.js" data-flick="kestrel-fall-drop"></script>'

type Rect = [number, number, number, number]
/** One moment of the animation: which screen, what the camera frames (`m` on a phone), where the pointer is. */
type Beat = { ms: number; scr: string; at: Rect; m?: Rect; cur?: [number, number]; click?: boolean; type?: boolean }

function useDemo(beats: Beat[], live: boolean, typed = "", still = 0) {
  // ?beat=N holds every card on that moment, for checking a layout
  const held = typeof window !== "undefined" ? new URLSearchParams(window.location.search).get("beat") : null
  const calm = held !== null || (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches)
  const [b, setB] = useState(held !== null ? Math.min(Number(held) || 0, beats.length - 1) : calm ? still : 0)
  const [n, setN] = useState(calm ? typed.length : 0)
  const [tick, setTick] = useState(0)
  const frame = useRef<HTMLDivElement>(null)
  const [[W, H], setSize] = useState<[number, number]>([0, 0])
  useLayoutEffect(() => {
    const el = frame.current
    if (!el) return
    setSize([el.clientWidth, el.clientHeight])
    const ro = new ResizeObserver(() => setSize([el.clientWidth, el.clientHeight]))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  useEffect(() => {
    if (!live || calm) return
    const beat = beats[b]
    const t = beat.type && n < typed.length
      ? window.setTimeout(() => setN(n + 1), n === 0 ? 500 : 24)
      : window.setTimeout(() => { const next = (b + 1) % beats.length; if (next === 0) setN(0); setB(next) }, beat.ms)
    return () => window.clearTimeout(t)
  }, [live, calm, b, n, beats, typed])
  // a Flick left alone plays through its variations
  useEffect(() => {
    if (!live || calm) return
    const t = window.setInterval(() => setTick((x) => x + 1), 850)
    return () => window.clearInterval(t)
  }, [live, calm])
  const beat = beats[b]
  const [x, y, w, h] = W < 520 && beat.m ? beat.m : beat.at
  const z = W ? Math.min(W / w, H / h) : 0
  const cam: CSSProperties = { transform: `translate(${W / 2 - (x + w / 2) * z}px,${H / 2 - (y + h / 2) * z}px) scale(${z})` }
  // the pointer stays where it last was on this screen
  let cur: [number, number] | undefined
  for (let k = b; k >= 0 && beats[k].scr === beat.scr && !cur; k--) cur = beats[k].cur
  const steps = Array.from({ length: b + 1 }, (_, k) => `s${k}`).join(" ")
  return { b, n, tick, frame, cam, cur, click: !!beat.click, scr: beat.scr, steps }
}

function Demo({ d, label, children }: { d: ReturnType<typeof useDemo>; label: string; children: ReactNode }) {
  return (
    <div className="demo" ref={d.frame} role="img" aria-label={label}>
      <div className={`cam ${d.steps}`} style={d.cam} aria-hidden="true">
        {children}
        {d.cur && (
          <i className="x-cur" style={{ left: d.cur[0], top: d.cur[1] }}>
            {d.click && <b key={d.b} />}
            <svg viewBox="0 0 24 24"><path d="M5 3l14 8.2-6.2 1.9L10.6 19z" /></svg>
          </i>
        )}
      </div>
    </div>
  )
}

const Scr = ({ name, on, children, style }: { name: string; on: string; children: ReactNode; style?: CSSProperties }) => <section className={`x-scr x-${name}${on === name ? " on" : ""}`} style={style}>{children}</section>

/** The Flick itself: every variation stacked, the switch an instant cut. */
function Fl({ v, h, bare }: { v: number; h: number; bare?: boolean }) {
  return (
    <div className="x-fl" style={{ height: h, fontSize: h / 100 }}>
      {NAMES.map((nm, i) => <img key={nm} src={shoe(i)} alt="" style={{ visibility: i === v ? "visible" : "hidden" }} />)}
      {!bare && <span className="x-fl-b">KESTREL</span>}
      {!bare && <b>Run the city</b>}
      {!bare && <span className="x-fl-c">Shop the drop</span>}
      <span className="x-fl-t">{NAMES.map((nm, i) => <img key={nm} src={shoe(i)} alt="" className={i === v ? "on" : ""} />)}</span>
    </div>
  )
}

const Copy = () => <svg className="x-ic" viewBox="0 0 24 24"><rect x="8" y="8" width="12" height="12" rx="3" /><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" /></svg>

/** The editor: tools, the canvas with the Flick, its variations below, the chat beside it. */
function Editor({ v }: { v: number }) {
  return (
    <>
      <header className="x-bar">
        <i className="x-home" /><span className="x-slash">/</span><b>Kestrel Fall Drop</b><span className="x-pill">1080×1920 · 8s</span>
        <span className="x-seg"><u>Design</u><span>Preview</span></span>
        <span className="x-export">Export</span>
      </header>
      <nav className="x-rail">{["Text", "Images", "Buttons", "Shapes", "Layouts", "Layers", "Feeds"].map((t) => <span key={t}><i />{t}</span>)}</nav>
      <div className="x-canvas"><Fl v={v} h={600} /></div>
      <div className="x-strip">
        {NAMES.map((nm, i) => <span key={nm} className={i === v ? "on" : ""}><img src={shoe(i)} alt="" />{nm.split(" ")[0]}</span>)}
        <span className="x-add"><i>+</i>Add</span>
      </div>
      <aside className="x-chat">
        <h4>Chat</h4>
        <div className="x-note"><i className="x-tick" /><span><b>Concept: One curb, four colorways</b><small>Picked from 3</small></span></div>
        <div className="x-note"><i className="x-tick" /><span><b>Storyboard approved</b><small>4 variations</small></span><span className="x-mini">{NAMES.map((nm, i) => <img key={nm} src={shoe(i)} alt="" />)}</span></div>
        <div className="x-note"><i className="x-tick" /><span><b>Your Flick is ready</b><small>4 videos</small></span><span className="x-mini">{NAMES.map((nm, i) => <img key={nm} src={shoe(i)} alt="" />)}</span></div>
        <span className="x-chip">Add another variation</span>
        <div className="x-ask">Ask for a change. @ picks a photo or variation<i>+</i><u /></div>
      </aside>
    </>
  )
}

const CONCEPTS = [
  { t: "One curb, four colorways", d: "A runner's foot lands on a wet curb at dusk. Same stride, same splash; the shoe changes on every tap.", i: 0, pos: "50% 60%" },
  { t: "Lace up", d: "Hands pull the laces tight on a stoop, then the first step off it. Close, warm and quiet.", i: 2, pos: "50% 75%" },
  { t: "Night loop", d: "Neon in the puddles, one lap of the block, the shoe lit from the storefronts.", i: 1, pos: "50% 45%" },
]

const CREATE: Beat[] = [
  { ms: 900, scr: "new", at: [0, 0, 1280, 800], m: [200, 70, 880, 420] },
  { ms: 800, scr: "new", at: [170, 70, 940, 380], m: [215, 200, 850, 210], type: true },
  { ms: 900, scr: "new", at: [170, 70, 940, 380], m: [215, 200, 850, 210], cur: [990, 355], click: true },
  { ms: 1500, scr: "plan", at: [0, 0, 1280, 800], m: [265, 150, 750, 520] },
  { ms: 1100, scr: "plan", at: [250, 120, 780, 488], m: [270, 160, 480, 410], cur: [403, 400] },
  { ms: 1300, scr: "plan", at: [250, 120, 780, 488], m: [270, 160, 480, 410], cur: [403, 400], click: true },
  { ms: 1500, scr: "ed", at: [0, 0, 1280, 800], m: [300, 52, 420, 660] },
  { ms: 900, scr: "ed", at: [130, 200, 960, 600], m: [300, 330, 420, 470], cur: [431, 734], click: true },
  { ms: 900, scr: "ed", at: [130, 200, 960, 600], m: [300, 330, 420, 470], cur: [507, 734], click: true },
  { ms: 1200, scr: "ed", at: [130, 200, 960, 600], m: [300, 330, 420, 470], cur: [583, 734], click: true },
  { ms: 1300, scr: "ed", at: [0, 0, 1280, 800], m: [300, 52, 420, 660] },
]

export function CreateDemo({ live }: { live: boolean }) {
  const d = useDemo(CREATE, live, PROMPT, 6)
  const v = d.b >= 7 && d.b <= 10 ? Math.min(d.b - 6, 3) : 0
  return (
    <Demo d={d} label="Creating a Flick: a prompt is written, a concept is picked, and the Flick opens in the editor with its four variations">
      <Scr name="new" on={d.scr}>
        <h3 className="x-hey">Hey Maya, let's start with a video</h3>
        <p className="x-heysub">Describe it, add photos or videos, and make variations next.</p>
        <div className="x-prompt"><p>{PROMPT.slice(0, d.n)}<i className="x-caret" /></p><i className="x-plus">+</i><span className="x-start">Start</span></div>
        <div className="x-tiles">
          <span><img src="/img/headphone1.jpg" alt="" /><u>Your video</u></span>
          <span><img src="/img/dress1.jpg" alt="" /><u>Recast</u></span>
          <span><img src="/img/travel1.jpg" alt="" /><u>Scene Shift</u></span>
        </div>
      </Scr>
      <Scr name="plan" on={d.scr}>
        <p className="x-me">{PROMPT}</p>
        <p className="x-ai">Kestrel, fall drop, four colorways. Here are three ways to shoot it.</p>
        <div className="x-deck">
          <h4>Which concept should we build?</h4>
          <div className="x-cons">
            {CONCEPTS.map((c, k) => (
              <span key={c.t} className={k === 0 ? "pick" : ""}>
                <span className="x-pic"><img src={shoe(c.i)} alt="" style={{ objectPosition: c.pos }} /><i>{k + 1}</i></span>
                <b>{c.t}</b><small>{c.d}</small>
              </span>
            ))}
          </div>
        </div>
        <div className="x-ask x-ask-wide">Type your answer…<i>+</i><u /></div>
      </Scr>
      <Scr name="ed" on={d.scr}><Editor v={v} /></Scr>
    </Demo>
  )
}

const PUBLISH: Beat[] = [
  { ms: 1000, scr: "ed", at: [0, 0, 1280, 800], m: [640, 0, 640, 420] },
  { ms: 1200, scr: "ed", at: [620, 0, 660, 412], m: [840, 0, 440, 300], cur: [1222, 28], click: true },
  { ms: 1500, scr: "page", at: [0, 0, 1280, 800], m: [28, 130, 720, 660] },
  { ms: 900, scr: "page", at: [740, 122, 540, 337], m: [766, 130, 496, 180], cur: [1212, 214] },
  { ms: 1300, scr: "page", at: [740, 122, 540, 337], m: [766, 130, 496, 180], cur: [1212, 214], click: true },
  { ms: 900, scr: "page", at: [740, 290, 540, 337], m: [766, 306, 496, 244], cur: [1014, 486] },
  { ms: 1200, scr: "page", at: [740, 290, 540, 337], m: [766, 306, 496, 244], cur: [1014, 486], click: true },
  { ms: 1700, scr: "dsp", at: [0, 0, 1280, 800], m: [230, 200, 620, 400] },
  { ms: 2800, scr: "dsp", at: [220, 90, 1060, 662], m: [860, 90, 400, 640] },
  { ms: 900, scr: "page", at: [740, 463, 540, 337], m: [766, 546, 496, 244], cur: [1014, 726] },
  { ms: 1200, scr: "page", at: [740, 463, 540, 337], m: [766, 546, 496, 244], cur: [1014, 726], click: true },
  { ms: 3200, scr: "site", at: [0, 0, 1280, 800], m: [60, 60, 620, 700] },
]

export function PublishDemo({ live }: { live: boolean }) {
  const d = useDemo(PUBLISH, live, "", 2)
  const v = d.tick % 4
  return (
    <Demo d={d} label="Publishing a Flick: export from the editor, copy its link, copy its ad tag into an ad platform, and embed it on a website and in an app">
      <Scr name="ed" on={d.scr}><Editor v={v} /></Scr>
      <Scr name="page" on={d.scr}>
        <span className="x-crumb">Flicks</span>
        <h3 className="x-title">Kestrel Fall Drop <span className="x-pill">1080×1920</span></h3>
        <p className="x-made">Created Dec 2, 2026 from <b>Kestrel Fall Drop</b></p>
        <span className="x-remix">Remix</span>
        <div className="x-player"><Fl v={v} h={590} /></div>
        <div className="x-box x-link">
          <h4>Link</h4>
          <div className="x-url">flamapp.ai/f/kestrel-fall-drop-x7qd<Copy /></div>
          <small>Anyone with the link can play it and switch.</small>
          <em className="x-done">Link copied</em>
        </div>
        <div className="x-box x-ads">
          <h4>Serve in ads <span className="x-pill">The Trade Desk · VAST 4.2</span></h4>
          <code>{TAG}</code>
          <span className="x-btn"><Copy /><u>Copy tag</u><em>Copied</em></span>
        </div>
        <div className="x-box x-emb">
          <h4>Embed <span className="x-pill">Website · App</span></h4>
          <code>{EMBED}</code>
          <span className="x-btn"><Copy /><u>Copy embed code</u><em>Copied</em></span>
        </div>
      </Scr>
      <Scr name="dsp" on={d.scr}>
        <div className="x-dside"><b />{[70, 52, 64, 44, 58, 48].map((w, k) => <i key={k} style={{ width: `${w}%` }} />)}</div>
        <div className="x-dtop"><i style={{ width: 110 }} /><i style={{ width: 170 }} /><u /></div>
        <div className="x-dform">
          <i style={{ width: 150 }} /><div className="x-dfield" />
          <span className="x-dlabel">Third-party tag</span>
          <div className="x-darea"><code>{TAG}</code></div>
          <div className="x-drow"><div className="x-dfield" /><div className="x-dfield" /></div>
        </div>
        <span className="x-dlabel x-dprev">Preview</span>
        <div className="x-dad"><Fl v={v} h={560} /></div>
      </Scr>
      <Scr name="site" on={d.scr}>
        <div className="x-web">
          <div className="x-wbar"><i /><i /><i /><span>kestrel.com/fall-drop</span></div>
          <div className="x-wnav"><b>KESTREL</b><i style={{ width: 54 }} /><i style={{ width: 70 }} /><i style={{ width: 48 }} /></div>
          <div className="x-wfl"><Fl v={v} h={520} bare /></div>
          <div className="x-wtxt"><i style={{ width: "78%", height: 26 }} /><i style={{ width: "52%", height: 26 }} /><i style={{ width: "30%" }} /><i style={{ width: "92%" }} /><i style={{ width: "86%" }} /><i style={{ width: "64%" }} /><u /></div>
        </div>
        <div className="x-phone"><Fl v={v} h={654} /></div>
        <span className="x-cap" style={{ left: 40, width: 800 }}>On your website</span>
        <span className="x-cap" style={{ left: 890, width: 350 }}>In your app</span>
      </Scr>
    </Demo>
  )
}

// One week of the account, then the same clicks split by variation.
const DAYS = ["Nov 26", "Nov 27", "Nov 28", "Nov 29", "Nov 30", "Dec 1", "Dec 2"]
const VIEWS = [96, 99, 95, 98, 118, 112, 73]
const CLICKS = [1600, 1620, 1590, 1610, 2280, 2060, 950]
const line = (vals: number[], top: number) => vals.map((val, i) => `${70 + i * 178},${270 - (val / top) * 250}`).join(" ")
const SHARE = [
  { i: 1, clicks: "4.6K", pct: 38, color: "var(--series-1)" },
  { i: 0, clicks: "3.2K", pct: 27, color: "var(--series-5)" },
  { i: 2, clicks: "2.5K", pct: 21, color: "var(--series-4)" },
  { i: 3, clicks: "1.7K", pct: 14, color: "var(--series-3)" },
]
const TILES = [["Views", "691K", "About 102K a day"], ["Interactions", "408K", "0.59 per view"], ["Clicks", "12K", "1.7% of views"], ["Avg watch time", "7.3s", "1,406 h watched in total"]]

const MEASURE: Beat[] = [
  { ms: 2000, scr: "an", at: [0, 0, 1280, 800], m: [28, 196, 640, 580] },
  { ms: 1000, scr: "an", at: [330, 180, 922, 576], m: [640, 196, 612, 400], cur: [793, 286] },
  { ms: 1900, scr: "an", at: [330, 180, 922, 576], m: [640, 196, 612, 400], cur: [793, 286], click: true },
  { ms: 3400, scr: "an", at: [28, 770, 1224, 560], m: [28, 800, 500, 520] },
  { ms: 2600, scr: "an", at: [440, 850, 830, 460], m: [500, 880, 740, 420] },
  { ms: 900, scr: "an", at: [0, 380, 1280, 800], m: [28, 196, 640, 580] },
]

export function MeasureDemo({ live }: { live: boolean }) {
  const d = useDemo(MEASURE, live, "", 3)
  const clicks = d.b >= 2
  let run = 0
  return (
    <Demo d={d} label="Measuring a Flick: views by day, then clicks by day, then the clicks split by variation: Black trail 38%, Red runner 27%, Cream retro 21%, Lime racer 14%">
      <Scr name="an" on={d.scr}>
        <h3 className="x-title x-antitle">Analytics</h3>
        <span className="x-upd"><i />Updated just now</span>
        <div className="x-tabs"><b>Overview</b><span>Campaigns</span><span>Embeds</span></div>
        <div className="x-filters"><span>Last 7 days</span><span>All countries</span><span>All sources</span><u>Export CSV</u></div>
        <div className="x-panel">
          <div className="x-kpis">
            {TILES.map(([t, n, s], k) => (
              <span key={t} className={(clicks ? k === 2 : k === 0) ? "on" : ""} style={{ "--c": ["var(--series-1)", "var(--ember)", "var(--series-3)", "var(--series-4)"][k] } as CSSProperties}>
                <small><i />{t}</small><b>{n}</b><em>{s}</em>
              </span>
            ))}
          </div>
          <div className="x-chart">
            <b>{clicks ? "Clicks by day" : "Views by day"}</b><small>{clicks ? "Taps on buttons." : "Times a Flick started playing."}</small>
            <svg viewBox="0 0 1176 300" key={clicks ? "c" : "v"} style={{ "--c": clicks ? "var(--series-3)" : "var(--series-1)" } as CSSProperties}>
              {[0, 1, 2, 3, 4].map((g) => <g key={g}><line x1="70" x2="1140" y1={270 - g * 62.5} y2={270 - g * 62.5} /><text x="56" y={274 - g * 62.5} textAnchor="end">{clicks ? (g * 1000).toLocaleString("en-US") : g ? `${g * 40}K` : "0"}</text></g>)}
              {DAYS.map((day, i) => <text key={day} x={70 + i * 178} y="296" textAnchor="middle">{day}</text>)}
              <polygon points={`70,270 ${line(clicks ? CLICKS : VIEWS, clicks ? 4000 : 160)} 1138,270`} />
              <polyline points={line(clicks ? CLICKS : VIEWS, clicks ? 4000 : 160)} pathLength={1} />
            </svg>
          </div>
        </div>
        <div className="x-panel x-vars">
          <b>Clicks by variation</b><small>Kestrel Fall Drop · Last 7 days</small>
          <div className="x-pie">
            <svg viewBox="0 0 42 42">
              {SHARE.map((s, k) => {
                const off = -run
                run += s.pct
                return <circle key={s.i} cx="21" cy="21" r="15.9155" pathLength={100} style={{ stroke: s.color, "--d": `${s.pct - 0.7} ${100 - s.pct + 0.7}`, strokeDashoffset: off, animationDelay: `${0.5 + k * 0.35}s` } as CSSProperties} />
              })}
            </svg>
            <span><b>12K</b><small>clicks</small></span>
          </div>
          <ul>
            {SHARE.map((s, k) => (
              <li key={s.i} className={k === 0 ? "top" : ""} style={{ animationDelay: `${0.6 + k * 0.35}s` }}>
                <img src={shoe(s.i)} alt="" />
                <span><b><u style={{ background: s.color }} />{NAMES[s.i]}{k === 0 && <em>Most clicked</em>}</b><i><i style={{ width: `${(s.pct / 38) * 100}%`, background: s.color }} /></i></span>
                <strong>{s.pct}%</strong><small>{s.clicks} clicks</small>
              </li>
            ))}
          </ul>
        </div>
      </Scr>
    </Demo>
  )
}
