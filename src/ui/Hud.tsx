type Props = { score: number; misses: number; timeLeft: number; round: number; diff: string }
export function Hud({ score, misses, timeLeft, round, diff }: Props) {
  return (
    <div class="hud">
      <div class="stat">Diff: {diff}</div>
      <div class="stat">Round: {round}</div>
      <div class="stat">Time: {timeLeft}s</div>
      <div class="stat">Score: {score}</div>
      <div class="stat">Misses: {misses}</div>
    </div>
  )
}
