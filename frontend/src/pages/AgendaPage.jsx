import { useEffect, useState } from 'react'

import {
  getAgenda,
  saveConsultation,
  deleteConsultation,
} from '../services/api'

const formatDate = new Intl.DateTimeFormat('es-AR', {
  day: 'numeric',
  month: 'short',
  weekday: 'short',
  hour: '2-digit',
  minute: '2-digit',
  timeZone: 'America/Argentina/Buenos_Aires',
})

function EventCard({
  name,
  color,
  date,
  location,
  onEdit,
}) {
  return (
    <article
      className="agenda-card"
      style={{ borderTopColor: color }}
    >
      <div className="career-header">
        <h3>{name}</h3>

        <time dateTime={date}>
          {formatDate.format(new Date(date))}
        </time>
      </div>

      {location && <p>{location}</p>}

      {onEdit && (
        <button
          className="edit-button"
          onClick={onEdit}
        >
          Editar consulta
        </button>
      )}
    </article>
  )
}

export default function AgendaPage() {
  const [data, setData] = useState(null)
  const [editor, setEditor] = useState(null)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [refresh, setRefresh] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    getAgenda(controller.signal)
      .then(setData)
      .catch(error => {
        if (error.name !== 'AbortError') {
          setError(error.message)
        }
      })

    return () => controller.abort()
  }, [refresh])

  function reload() {
    setData(null)
    setError('')
    setEditor(null)
    setRefresh(value => value + 1)
  }

  async function change(action) {
    setSaving(true)
    setError('')

    try {
      await action()

      reload()
    } catch (error) {
      setError(error.message)
    } finally {
      setSaving(false)
    }
  }

  function save(event) {
    event.preventDefault()

    const values = Object.fromEntries(
      new FormData(event.currentTarget)
    )

    change(() =>
      saveConsultation(editor.id, values)
    )
  }

  function remove() {
    const confirmed = window.confirm(
      `¿Eliminar la consulta de ${editor.subject_name}?`
    )

    if (!confirmed) return

    change(() => deleteConsultation(editor.id))
  }

  if (!data) {
    return (
      <div className="panel">
        <p>{error || 'Cargando agenda...'}</p>

        {error && (
          <button
            className="primary-button"
            onClick={reload}
          >
            Reintentar
          </button>
        )}
      </div>
    )
  }

  const { subjects, consultations, exams } = data

  if (editor) {
    return (
      <form
        className="subject-form"
        onSubmit={save}
      >
        <h2>
          {editor.id
            ? 'Editar consulta'
            : 'Agregar consulta'}
        </h2>

        <label>
          Materia

          <select
            name="subject_id"
            defaultValue={editor.subject_id ?? ''}
            required
          >
            <option value="" disabled>
              Elegí una materia
            </option>

            {subjects.map(subject => (
              <option
                key={subject.id}
                value={subject.id}
              >
                {subject.name}
              </option>
            ))}
          </select>
        </label>

        <label>
          Fecha y hora de Buenos Aires

          <input
            type="datetime-local"
            name="starts_at"
            defaultValue={editor.starts_at_local ?? ''}
            required
          />
        </label>

        <label>
          Lugar o enlace

          <input
            name="location"
            defaultValue={editor.location ?? ''}
            placeholder="Aula 12 o Virtual"
          />
        </label>

        {error && (
          <p className="error" role="alert">
            {error}
          </p>
        )}

        <button
          className="primary-button"
          type="submit"
          disabled={saving}
        >
          {saving ? 'Guardando...' : 'Guardar consulta'}
        </button>

        <button
          type="button"
          className="secondary-button"
          disabled={saving}
          onClick={() => {
            setError('')
            setEditor(null)
          }}
        >
          Cancelar
        </button>

        {editor.id && (
          <button
            type="button"
            className="danger-button"
            disabled={saving}
            onClick={remove}
          >
            Eliminar consulta
          </button>
        )}
      </form>
    )
  }

  return (
    <main className="finals-page">
      <header>
        <p className="current-date">
          Consultas y mesas
        </p>

        <h1>Agenda</h1>
      </header>

      <h2>Horas de consulta</h2>

      {consultations.length === 0 && (
        <p className="empty-message">
          No tenés próximas consultas.
        </p>
      )}

      {consultations.map(consultation => (
        <EventCard
          key={consultation.id}
          name={consultation.subject_name}
          color={consultation.color}
          date={consultation.starts_at}
          location={consultation.location}
          onEdit={() => setEditor(consultation)}
        />
      ))}

      {subjects.length > 0 ? (
        <button
          className="primary-button"
          onClick={() => setEditor({})}
        >
          Agregar consulta
        </button>
      ) : (
        <p className="empty-message">
          Primero debés registrar una materia pendiente.
        </p>
      )}

      <h2>Mesas de examen</h2>

      {exams.length === 0 && (
        <p className="empty-message">
          No tenés próximos exámenes.
        </p>
      )}

      {exams.map(subject => (
        <EventCard
          key={subject.id}
          name={subject.name}
          color={subject.color}
          date={subject.exam_at}
          location={subject.exam_location}
        />
      ))}
    </main>
  )
}