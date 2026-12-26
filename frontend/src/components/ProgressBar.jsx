export default function ProgressBar({ progress, color }) {
  return (
    <div
      className="progress-bar"
      role="progressbar"
      aria-label="Progreso"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={progress}
    >
      <div
        className="progress-fill"
        style={{
          width: `${progress}%`,
          backgroundColor: color,
        }}
      />
    </div>
  )
}