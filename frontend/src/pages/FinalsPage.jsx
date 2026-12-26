import { useEffect, useState } from 'react'

import Calendar from '../components/Calendar'
import FinalCard from '../components/FinalCard'
import ProgressBar from '../components/ProgressBar'
import SubjectForm from '../components/SubjectForm'

import { getDashboard } from '../services/api'

export default function FinalsPage() {
  const [data, setData] = useState(null)
  const [error, setError] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [refresh, setRefresh] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    getDashboard(controller.signal)
      .then(result => {
        setData(result)
        setError('')
      })
      .catch(error => {
        if (error.name !== 'AbortError') {
          setError(error.message)
        }
      })

    return () => controller.abort()
  }, [refresh])

  function handleCreated() {
    setShowForm(false)
    setData(null)
    setRefresh(value => value + 1)
  }

  const today = new Date().toLocaleDateString('es-AR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'America/Argentina/Buenos_Aires',
  })

  if (error) {
    return (
      <div className="panel">
        <p className="error">{error}</p>

        <button
          className="primary-button"
          onClick={() => setRefresh(value => value + 1)}
        >
          Reintentar
        </button>
      </div>
    )
  }

  if (!data) {
    return <p>Cargando finales...</p>
  }

  if (showForm) {
    return (
      <SubjectForm
        onCreated={handleCreated}
        onCancel={() => setShowForm(false)}
      />
    )
  }

  const { career, finals } = data

  return (
    <main className="finals-page">
      <header>
        <p className="current-date">{today}</p>
        <h1>Mis finales</h1>
      </header>

      <Calendar finals={finals} />

      <section className="finals-list">
        {finals.length === 0 && (
          <p className="empty-message">
            Todavía no tenés finales registrados.
          </p>
        )}

        {finals.map(subject => (
          <FinalCard key={subject.id} subject={subject} />
        ))}
      </section>

      {career && (
        <section className="career-card">
          <div className="career-header">
            <h3>Mi carrera</h3>

            <span>
              {career.approved_count} de {career.total_subjects} aprobadas
            </span>
          </div>

          <ProgressBar
            progress={career.progress}
            color="#087F70"
          />
        </section>
      )}

      {career ? (
        <button
          className="primary-button"
          onClick={() => setShowForm(true)}
        >
          Agregar final
        </button>
      ) : (
        <p>Primero debés registrar tu carrera.</p>
      )}
    </main>
  )
}