import { useLayoutEffect, useRef, useState } from 'react'
import series from './data/step-test.json'

// One step test from RL_PID, computed with the project's own C code (stm32/multi):
// process e^(-0.4s)/(s - 1), setpoint 0 -> 1. `fixed` is the best fixed PID, `rl` the PPO-tuned PID.
// The drawing is sized to its container in pixels, so the labels stay the same size on any screen.
const Y_MAX = 2.4
const tMax = (series.rl.length - 1) * series.dt
const secondsTicks = [0, 4, 8, 12]

export function StepPlot() {
  const box = useRef<HTMLDivElement>(null)
  const [W, setW] = useState(640)

  useLayoutEffect(() => {
    const el = box.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setW(Math.max(260, Math.round(e.contentRect.width))))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const H = W < 500 ? 170 : 210
  const P = { l: 24, r: 4, t: 8, b: 26 }
  const x = (i: number) => P.l + ((W - P.l - P.r) * i * series.dt) / tMax
  const y = (v: number) => P.t + (H - P.t - P.b) * (1 - v / Y_MAX)
  const path = (vals: number[]) => 'M' + vals.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' L')

  return (
    <figure className="plot" data-reveal>
      <div ref={box}>
        <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} role="img" aria-labelledby="plot-caption">
          {Array.from({ length: Math.floor(tMax / 2) + 1 }, (_, k) => (
            <line key={k} className="grid" x1={x((k * 2) / series.dt)} x2={x((k * 2) / series.dt)} y1={P.t} y2={H - P.b} />
          ))}
          {[0.5, 1.5, 2].map((v) => (
            <line key={v} className="grid" x1={P.l} x2={W - P.r} y1={y(v)} y2={y(v)} />
          ))}
          <line className="setpoint" x1={P.l} x2={W - P.r} y1={y(1)} y2={y(1)} />
          <line className="axis" x1={P.l} x2={W - P.r} y1={y(0)} y2={y(0)} />
          <path className="trace trace-fixed" d={path(series.fixed)} pathLength={1} />
          <path className="trace trace-rl" d={path(series.rl)} pathLength={1} />
          {secondsTicks.map((t) => (
            <text key={t} className="tick" x={x(t / series.dt)} y={H - 8} textAnchor={t ? 'middle' : 'start'}>
              {t} s
            </text>
          ))}
          {[1, 2].map((v) => (
            <text key={v} className="tick" x={P.l - 8} y={y(v) + 4} textAnchor="end">
              {v}
            </text>
          ))}
        </svg>
      </div>
      <figcaption id="plot-caption">
        Step test on the process with dead time. Grey: best fixed PID. Blue: PID retuned online by the PPO agent.
      </figcaption>
    </figure>
  )
}
