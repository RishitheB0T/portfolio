import series from './data/step-test.json'

// One step test from RL_PID, computed with the project's own C code (stm32/multi):
// process e^(-0.4s)/(s - 1), setpoint 0 -> 1. `fixed` is the best fixed PID, `rl` the PPO-tuned PID.
const W = 480
const H = 250
const P = { l: 26, r: 6, t: 10, b: 26 }
const Y_MAX = 2.4
const tMax = (series.rl.length - 1) * series.dt

const x = (i: number) => P.l + ((W - P.l - P.r) * i * series.dt) / tMax
const y = (v: number) => P.t + (H - P.t - P.b) * (1 - v / Y_MAX)
const path = (vals: number[]) => 'M' + vals.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' L')

const secondsTicks = [0, 4, 8, 12]

export function StepPlot() {
  return (
    <figure className="plot">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-labelledby="plot-caption">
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
      <figcaption id="plot-caption">
        Step test on an unstable process with dead time, from RL_PID. Grey: best fixed PID. Blue: PID retuned online by a
        PPO agent.
      </figcaption>
    </figure>
  )
}
