import ProgressBar from './ProgressBar'

export default function FinalCard({ subject, onClick }) {
  const days = subject.days_left

  const examDate = subject.exam_at
    ? new Date(subject.exam_at).toLocaleString('es-AR', {
        weekday: 'short',
        day: 'numeric',
        month: 'short',
        hour: '2-digit',
        minute: '2-digit',
        timeZone: 'America/Argentina/Buenos_Aires',
      })
    : 'Sin fecha asignada'

  return (
    <article className="final-card">
        <button
            type="button"
            className="card-link"
            aria-label={`Preparar ${subject.name}`}
            onClick={onClick}
        />
      <div
        className="countdown"
        style={{ backgroundColor: subject.color }}
      >
        {days === null ? (
          <strong>—</strong>
        ) : days < 0 ? (
          <small>Pasó</small>
        ) : days === 0 ? (
          <strong>Hoy</strong>
        ) : (
          <>
            <strong>{days}</strong>
            <small>{days === 1 ? 'día' : 'días'}</small>
          </>
        )}
      </div>

      <div className="final-info">
        <h3>{subject.name}</h3>

        <p>
          {examDate} · {subject.progress} % listo
        </p>

        <ProgressBar
          progress={subject.progress}
          color={subject.color}
        />
      </div>
    </article>
  )
}