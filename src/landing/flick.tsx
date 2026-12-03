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
