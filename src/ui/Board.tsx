import { useEffect, useMemo, useRef, useState } from 'preact/hooks'

type Config = { size: number; count: number; moveMs: number }
type Props = {
  running: boolean
  config: Config
  onHit: (precision: number) => void
  onMiss: () => void
  onRound: () => void
}

export function Board({ running, config, onHit, onMiss, onRound }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const [targets, setTargets] = useState<{ id: number; x: number; y: number }[]>([])

  const spawn = () => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const next = Array.from({ length: config.count }).map((_, i) => ({
      id: Date.now() + i,
      x: Math.random() * (rect.width - config.size),
      y: Math.random() * (rect.height - config.size),
    }))
    setTargets(next)
    onRound()
  }

  useEffect(() => { if (running) spawn() }, [running, config.count])

  useEffect(() => {
    if (!running) return
    const id = setInterval(spawn, Math.max(300, config.moveMs))
    return () => clearInterval(id)
  }, [running, config.moveMs, config.count])

  const handleClick = (e: MouseEvent) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const cx = (e.clientX - rect.left)
    const cy = (e.clientY - rect.top)

    let hit = false
    for (const t of targets) {
      const dx = cx - (t.x + config.size/2)
      const dy = cy - (t.y + config.size/2)
      const dist = Math.hypot(dx, dy)
      if (dist <= config.size/1.5) {
        hit = true
        const precision = Math.max(0, 1 - dist/(config.size/1.5))
        onHit(precision)
        break
      }
    }
    if (!hit) onMiss()
    spawn()
  }

  return (
    <div ref={ref} class="board" onClick={handleClick as any}>
      {targets.map(t => (
        <div key={t.id} class="dot target" style={`left:${t.x}px;top:${t.y}px;width:${config.size}px;height:${config.size}px`} />
      ))}
    </div>
  )
}
