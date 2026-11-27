export function ProgressBar({ percent, label }: { percent: number; label: string }) {
  return <div className="progress-wrap" role="group" aria-label={label}>
    <div className="progress-track"><div className="progress-fill" style={{ width: `${percent}%` }} /></div>
    <span className="sr-only">{Math.round(percent)}% complete</span>
  </div>
}
