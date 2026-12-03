import { useEffect, useState } from "react"
import { img, type FlickSet } from "./data"

/** Which version is showing. Advances by itself every two seconds until the visitor picks one. */
export function useFlick(set: FlickSet, auto = true) {
  const [index, setIndex] = useState(0)
  const [touched, setTouched] = useState(false)
  useEffect(() => { setIndex(0); setTouched(false) }, [set.id])
  useEffect(() => {
    if (!auto || touched) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const t = window.setInterval(() => setIndex((i) => (i + 1) % set.names.length), 2000)
    return () => window.clearInterval(t)
  }, [auto, touched, set.id, set.names.length])
  const pick = (i: number) => { setTouched(true); setIndex(i) }
  const next = () => pick((index + 1) % set.names.length)
  return { index, pick, next }
}

/** Every version is loaded and stacked; a switch is an instant cut, never a fade. */
export function Layers({ set, index, className }: { set: FlickSet; index: number; className?: string }) {
  return (
    <div className={`layers ${className ?? ""}`}>
      {set.names.map((name, i) => (
        <img key={i} src={img(set, i)} alt={i === index ? `${set.shot}: ${name}` : ""} aria-hidden={i !== index} style={{ visibility: i === index ? "visible" : "hidden" }} />
      ))}
    </div>
  )
}

export function Thumbs({ set, index, pick, className }: { set: FlickSet; index: number; pick: (i: number) => void; className?: string }) {
  return (
    <div className={className} role="group" aria-label="Versions">
      {set.names.map((name, i) => (
        <button key={i} type="button" className={i === index ? "on" : ""} aria-label={name} aria-pressed={i === index} onClick={(e) => { e.stopPropagation(); pick(i) }}>
          <img src={img(set, i)} alt="" style={{ aspectRatio: set.ratio }} />
        </button>
      ))}
    </div>
  )
}

/** How a Flick is dressed as an ad: its copy, and where and how the version thumbnails sit on the creative. */
export type Ad = {
  brand?: string
  headline?: string
  sub?: string
  cta?: string
  /** tiles: a row of thumbnails. rail: a column on the right edge. pills: the version names. swatches: round thumbnails with the current name. */
  switcher?: "tiles" | "rail" | "pills" | "swatches"
  tone?: "serif"
  /** Landscape layout: copy on the left, thumbnails bottom right. */
  wide?: boolean
  /** Show the name of the version that is playing. */
  named?: boolean
  hint?: boolean
}

/** A Flick as it runs: the creative, its ad copy, and the thumbnails on top of it. `still` draws the same ad without the switch. */
export function AdFlick({ set, ratio, ad, still, flick, className }: { set: FlickSet; ratio: string; ad: Ad; still?: boolean; flick?: ReturnType<typeof useFlick>; className?: string }) {
  const own = useFlick(set, !still && !flick)
  const f = flick ?? own
  const index = still ? 0 : f.index
  const sw = ad.switcher ?? "tiles"
  const name = set.names[index]
  const cls = ["ad", `sw-${sw}`, ad.wide && "wide", ad.tone && `tone-${ad.tone}`, still && "is-still", className].filter(Boolean).join(" ")
  return (
    <div className={cls} style={{ aspectRatio: ratio }} onClick={still ? undefined : f.next}>
      {still ? <img className="still" src={img(set, 0)} alt={`${set.shot}: ${name}`} /> : <Layers set={set} index={index} />}
      <div className="ad-in">
        <div className="ad-top">
          {ad.brand && <span className="ad-brand">{ad.brand}</span>}
          {!still && ad.hint && <span className="ad-hint">Tap to switch</span>}
        </div>
        {(ad.headline || ad.sub || (ad.named && sw !== "swatches")) && (
          <div className="ad-copy">
            {ad.named && sw !== "swatches" && <span className="ad-name">{name}</span>}
            {ad.headline && <b>{ad.headline}</b>}
            {ad.sub && <small>{ad.sub}</small>}
          </div>
        )}
        {!still && (
          <div className="ad-sw" role="group" aria-label="Versions">
            {set.names.map((n, i) => (
              <button key={n} type="button" className={i === index ? "on" : ""} aria-label={sw === "pills" ? undefined : n} aria-pressed={i === index} onClick={(e) => { e.stopPropagation(); f.pick(i) }}>
                {sw === "pills" ? n : <img src={img(set, i)} alt="" />}
              </button>
            ))}
            {sw === "swatches" && <span className="ad-name">{name}</span>}
          </div>
        )}
        {ad.cta && <span className="ad-cta">{ad.cta}</span>}
      </div>
    </div>
  )
}
