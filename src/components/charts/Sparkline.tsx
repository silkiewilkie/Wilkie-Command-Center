import type { ScorePoint } from '../../state/selectors'

// A tiny dependency-free inline-SVG sparkline for 1-5 domain scores.

export function Sparkline({
  series,
  width = 160,
  height = 44,
  color = '#b08947',
}: {
  series: ScorePoint[]
  width?: number
  height?: number
  color?: string
}) {
  if (series.length === 0) {
    return <div className="text-xs text-ink-muted h-[44px] flex items-center">No scores yet</div>
  }

  const pad = 4
  const w = width - pad * 2
  const h = height - pad * 2
  const n = series.length
  // Scores are always 1..5; map to vertical space (5 at top).
  const x = (i: number) => (n === 1 ? pad + w / 2 : pad + (i / (n - 1)) * w)
  const y = (score: number) => pad + (1 - (score - 1) / 4) * h

  const points = series.map((p, i) => `${x(i).toFixed(1)},${y(p.score).toFixed(1)}`)
  const linePath = `M ${points.join(' L ')}`
  const areaPath = `${linePath} L ${x(n - 1).toFixed(1)},${(height - pad).toFixed(1)} L ${x(0).toFixed(1)},${(
    height - pad
  ).toFixed(1)} Z`
  const last = series[n - 1]

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="overflow-visible">
      <path d={areaPath} fill={color} opacity={0.08} />
      <path d={linePath} fill="none" stroke={color} strokeWidth={1.75} strokeLinejoin="round" strokeLinecap="round" />
      {series.map((p, i) => (
        <circle key={i} cx={x(i)} cy={y(p.score)} r={i === n - 1 ? 3 : 1.8} fill={i === n - 1 ? color : '#fff'} stroke={color} strokeWidth={1.25} />
      ))}
      <text x={x(n - 1) + 6} y={y(last.score) + 3} fontSize={11} fill={color} fontWeight={600}>
        {last.score}
      </text>
    </svg>
  )
}
