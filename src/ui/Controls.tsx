type Props = {
  running: boolean
  difficulty: 'easy'|'medium'|'hard'
  setDifficulty: (d: 'easy'|'medium'|'hard') => void
  dotSize: number
  setDotSize: (n: number) => void
  dotsPerRound: number
  setDotsPerRound: (n: number) => void
  onStart: () => void
  onStop: () => void
}

export function Controls(p: Props) {
  return (
    <div class="controls">
      <select class="select" value={p.difficulty} onChange={e => p.setDifficulty((e.target as HTMLSelectElement).value as any)}>
        <option value="easy">easy</option>
        <option value="medium">medium</option>
        <option value="hard">hard</option>
      </select>

      <label>Dot size
        <input class="slider" type="range" min="4" max="20" value={p.dotSize} onInput={e => p.setDotSize(parseInt((e.target as HTMLInputElement).value))} />
      </label>

      <label>Dots per round
        <input class="slider" type="range" min="1" max="4" value={p.dotsPerRound} onInput={e => p.setDotsPerRound(parseInt((e.target as HTMLInputElement).value))} />
      </label>

      {!p.running ? (
        <button class="btn primary" onClick={p.onStart}>Start</button>
      ) : (
        <button class="btn" onClick={p.onStop}>Stop</button>
      )}
    </div>
  )
}
