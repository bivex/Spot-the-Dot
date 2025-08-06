import { useEffect, useMemo, useRef, useState } from 'preact/hooks'
import { Board } from './Board'
import { Controls } from './Controls'
import { Hud } from './Hud'

export function App() {
  const [running, setRunning] = useState(false)
  const [difficulty, setDifficulty] = useState<'easy'|'medium'|'hard'>('medium')
  const [round, setRound] = useState(0)
  const [score, setScore] = useState(0)
  const [misses, setMisses] = useState(0)
  const [timeLeft, setTimeLeft] = useState(60)
  const [dotSize, setDotSize] = useState(8)
  const [dotsPerRound, setDotsPerRound] = useState(1)

  const timerRef = useRef<number | null>(null)

  const config = useMemo(() => {
    const base = { size: dotSize, count: dotsPerRound, moveMs: 900 }
    if (difficulty === 'easy') return { ...base, size: 12, count: 1, moveMs: 1100 }
    if (difficulty === 'hard') return { ...base, size: 6, count: 2, moveMs: 700 }
    return base
  }, [difficulty, dotSize, dotsPerRound])

  useEffect(() => {
    if (!running) return
    timerRef.current = setInterval(() => setTimeLeft(t => t - 1), 1000) as unknown as number
    return () => { if (timerRef.current) clearInterval(timerRef.current) }
  }, [running])

  useEffect(() => { if (timeLeft <= 0) setRunning(false) }, [timeLeft])

  const onHit = (precision: number) => setScore(s => s + Math.max(1, Math.round(precision * 5)))
  const onMiss = () => setMisses(m => m + 1)

  const start = () => { setScore(0); setMisses(0); setRound(1); setTimeLeft(60); setRunning(true) }
  const stop = () => setRunning(false)

  return (
    <div class="container">
      <div class="header">
        <h2>Spot the Dot — Eye Trainer</h2>
      </div>
      <div class="card" style="margin-bottom:12px">
        <div class="controls">
          <Controls
            running={running}
            difficulty={difficulty}
            setDifficulty={setDifficulty}
            dotSize={dotSize}
            setDotSize={setDotSize}
            dotsPerRound={dotsPerRound}
            setDotsPerRound={setDotsPerRound}
            onStart={start}
            onStop={stop}
          />
        </div>
      </div>
      <div class="card" style="margin-bottom:12px">
        <Hud score={score} misses={misses} timeLeft={timeLeft} round={round} diff={difficulty} />
      </div>
      <div class="card">
        <Board
          running={running}
          config={config}
          onHit={onHit}
          onMiss={onMiss}
          onRound={() => setRound(r => r + 1)}
        />
      </div>
    </div>
  )
}
