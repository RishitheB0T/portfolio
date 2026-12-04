import { useEffect, useId, useRef } from 'react'
import yy from './data/yinyang.json'

// The mark: a yin-yang with lines of code on one half and circuit traces on the other, inside an instrument dial.
// The same geometry draws the mark on the GitHub profile (scripts/yinyang.py in the profile repository).
//
// mode "scroll": the halves start apart and come together as the page is scrolled; they join at the end of the page,
//                and the dial's ticks fill in like a gauge.
// mode "intro":  the same movement plays once when the page opens (used on narrow screens).

const TICKS = yy.ticks.length

const polar = (deg: number, r: number) => {
  const a = (deg * Math.PI) / 180
  return [Math.sin(a) * r, -Math.cos(a) * r]
}

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

export function YinYang({ mode }: { mode: 'scroll' | 'intro' }) {
  const uid = useId().replace(/:/g, '')
  const root = useRef<HTMLDivElement>(null)
  const whole = useRef<SVGGElement>(null)
  const fill = useRef<SVGGElement>(null)
  const paper = useRef<SVGGElement>(null)
  const ticks = useRef<SVGGElement>(null)

  useEffect(() => {
    let lit = -1
    const apply = (p: number) => {
      const e = ease(Math.min(1, Math.max(0, p)))
      const off = (1 - e) * 34
      whole.current?.setAttribute('transform', `rotate(${(-(1 - e) * 150).toFixed(2)})`)
      fill.current?.setAttribute('transform', `translate(${off.toFixed(2)} ${(off * 0.3).toFixed(2)})`)
      paper.current?.setAttribute('transform', `translate(${(-off).toFixed(2)} ${(-off * 0.3).toFixed(2)})`)
      const n = Math.round(p * TICKS)
      if (n !== lit && ticks.current) {
        Array.from(ticks.current.children).forEach((t, i) => t.classList.toggle('lit', i < n))
        lit = n
      }
      root.current?.classList.toggle('is-whole', p >= 0.995)
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      apply(1)
      return
    }

    let raf = 0
    if (mode === 'intro') {
      const start = performance.now() + 300
      const tick = (now: number) => {
        const p = Math.max(0, (now - start) / 2200)
        apply(p)
        if (p < 1) raf = requestAnimationFrame(tick)
      }
      apply(0)
      raf = requestAnimationFrame(tick)
      return () => cancelAnimationFrame(raf)
    }

    const update = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight
        apply(max > 0 ? window.scrollY / max : 1)
      })
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [mode])

  const R = yy.R
  return (
    <div
      ref={root}
      className="mark"
      role="img"
      aria-label="A yin-yang inside an instrument dial: one half carries lines of code, the other circuit traces."
    >
      <svg viewBox="-130 -130 260 260" aria-hidden>
        <defs>
          <clipPath id={`f${uid}`}>
            <path d={yy.half} />
          </clipPath>
          <clipPath id={`p${uid}`}>
            <path d={yy.other} />
          </clipPath>
        </defs>
        <g ref={ticks} className="mark-dial">
          {yy.ticks.map(([deg, r1, r2]) => {
            const [x1, y1] = polar(deg, r1)
            const [x2, y2] = polar(deg, r2)
            return <line key={deg} x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth={r2 > 121 ? 1.1 : 0.8} />
          })}
        </g>
        <g className="mark-turn">
          <g ref={whole}>
            <g ref={paper}>
              <path className="mark-other" d={yy.other} />
              <g className="mark-code" clipPath={`url(#p${uid})`}>
                {yy.bars.map(([x, y, w], i) => (
                  <rect key={i} x={x} y={y} width={w} height={yy.barH} rx={1.5} />
                ))}
              </g>
              <circle className="mark-dot-dark" cx={yy.dotDark[0]} cy={yy.dotDark[1]} r={yy.dotR} />
            </g>
            <g ref={fill}>
              <path className="mark-half" d={yy.half} />
              <g clipPath={`url(#f${uid})`}>
                <g className="mark-traces">
                  {yy.traces.map((d, i) => (
                    <path key={i} d={d} />
                  ))}
                </g>
                <g className="mark-vias">
                  {yy.vias.map(([x, y], i) => (
                    <circle key={i} cx={x} cy={y} r={1.8} />
                  ))}
                </g>
              </g>
              <circle className="mark-dot-light" cx={yy.dotLight[0]} cy={yy.dotLight[1]} r={yy.dotR} />
            </g>
            <circle className="mark-ring" r={R} />
          </g>
        </g>
      </svg>
    </div>
  )
}

// The small version for the top bar: the same shape, no texture.
export function MarkSmall() {
  const R = yy.R
  return (
    <svg className="mark-small" viewBox="-104 -104 208 208" aria-hidden>
      <circle r={R} className="ms-paper" />
      <path d={yy.half} className="ms-fill" />
      <circle cx={yy.dotLight[0]} cy={yy.dotLight[1]} r={yy.dotR} className="ms-paper" />
      <circle cx={yy.dotDark[0]} cy={yy.dotDark[1]} r={yy.dotR} className="ms-fill" />
      <circle r={R} className="ms-ring" />
    </svg>
  )
}
