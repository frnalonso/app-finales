import { useEffect, useState } from 'react'

import Calendar from '../components/Calendar'
import FinalCard from '../components/FinalCard'
import ProgressBar from '../components/ProgressBar'
import SubjectForm from '../components/SubjectForm'
import CareerForm from '../components/CareerForm'

import { getDashboard } from '../services/api'

export default function FinalsPage({ onSelectSubject, selectOnly = false }) {
    const [data, setData] = useState(null)
    const [error, setError] = useState('')
    const [showForm, setShowForm] = useState(false)
    const [refresh, setRefresh] = useState(0)
    const [editingCareer, setEditingCareer] = useState(false)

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
        setEditingCareer(false)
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
    if (!career || editingCareer) {
  return (
    <CareerForm
      career={career}
      onSaved={handleCreated}
      onCancel={() => setEditingCareer(false)}
    />
  )
}
    if (selectOnly) {
        return (
            <main className="finals-page">
                <header>
                    <p className="current-date">
                        Seleccioná una materia
                    </p>

                    <h1>Preparar</h1>
                </header>

                <section className="finals-list">
                    {finals.length === 0 && (
                        <p className="empty-message">
                            No tenés materias pendientes.
                        </p>
                    )}

                    {finals.map(subject => (
                        <FinalCard
                            key={subject.id}
                            subject={subject}
                            onClick={() => onSelectSubject(subject.id)}
                        />
                    ))}
                </section>
            </main>
        )
    }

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
                    <FinalCard
                        key={subject.id}
                        subject={subject}
                        onClick={() => onSelectSubject(subject.id)}
                    />
                ))}
            </section>

            {career && (
                <section className="career-card">
  <div className="career-header">
    <h3>Mi carrera</h3>

    <button
      className="edit-button"
      onClick={() => setEditingCareer(true)}
    >
      Editar
    </button>
  </div>

  <p className="career-name">
    {career.name}
  </p>

  <div className="career-stats">
    <span>
      {career.approved_count} de {career.total_subjects} aprobadas
    </span>

    <strong>
      {career.progress.toLocaleString('es-AR')} %
    </strong>
  </div>

  <ProgressBar
    progress={career.progress}
    color="#087F70"
  />

  <p className="career-pending">
    {career.pending_count} materias pendientes
  </p>
</section>
            )}

          <button
  className="primary-button"
  onClick={() => setShowForm(true)}
>
  Agregar final
</button>
        </main>
    )
}