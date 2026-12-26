import { useEffect, useState } from 'react'

import UnitCard from '../components/UnitCard'
import ProgressBar from '../components/ProgressBar'
import SubjectForm from '../components/SubjectForm'

import {
    getSubject,
    createUnit,
    approveSubject,
} from '../services/api'

export default function PreparePage({ subjectId, onBack }) {
    const [subject, setSubject] = useState(null)
    const [error, setError] = useState('')
    const [saving, setSaving] = useState(false)
    const [showForm, setShowForm] = useState(false)
    const [editing, setEditing] = useState(false)

    useEffect(() => {
        const controller = new AbortController()

        getSubject(subjectId, controller.signal)
            .then(setSubject)
            .catch(error => {
                if (error.name !== 'AbortError') {
                    setError(error.message)
                }
            })

        return () => controller.abort()
    }, [subjectId])

    async function handleChange(action) {
        try {
            setSaving(true)
            setError('')

            await action()

            const updatedSubject = await getSubject(subjectId)

            setSubject(updatedSubject)

            return true
        } catch (error) {
            setError(error.message)

            return false
        } finally {
            setSaving(false)
        }
    }

    async function handleCreateUnit(event) {
        event.preventDefault()

        const form = new FormData(event.currentTarget)

        const unit = {
            number: Number(form.get('number')),
            title: form.get('title'),
        }

        const success = await handleChange(
            () => createUnit(subjectId, unit)
        )

        if (success) {
            setShowForm(false)
        }
    }

    async function handleSubjectUpdated() {
        setEditing(false)

        try {
            setError('')

            const updatedSubject = await getSubject(subjectId)

            setSubject(updatedSubject)
        } catch (error) {
            setError(error.message)
        }
    }

    async function handleApprove() {
        const confirmed = window.confirm(
            `¿Aprobaste "${subject.name}"? ` +
            'La materia dejará de aparecer entre tus finales pendientes.'
        )

        if (!confirmed) return

        try {
            setSaving(true)
            setError('')

            await approveSubject(subjectId)

            onBack()
        } catch (error) {
            setError(error.message)
        } finally {
            setSaving(false)
        }
    }

    if (!subject) {
        return (
            <div className="panel">
                <p>{error || 'Cargando materia...'}</p>

                <button
                    className="secondary-button"
                    onClick={onBack}
                >
                    Volver
                </button>
            </div>
        )
    }

    if (editing) {
        return (
            <SubjectForm
                initialSubject={subject}
                onCreated={handleSubjectUpdated}
                onCancel={() => setEditing(false)}
                onDeleted={onBack}
            />
        )
    }

    const closedUnits = subject.units.filter(
        unit => unit.closed
    ).length

    const nextNumber =
        Math.max(0, ...subject.units.map(unit => unit.number)) + 1

    const examDate = subject.exam_at
        ? new Date(subject.exam_at).toLocaleDateString('es-AR', {
            day: 'numeric',
            month: 'long',
            timeZone: 'America/Argentina/Buenos_Aires',
        })
        : null

    return (
        <main className="prepare-page">
            <button
                className="back-button"
                disabled={saving}
                onClick={onBack}
            >
                ‹ Volver a finales
            </button>

            <header>
                <p className="current-date">
                    {examDate
                        ? `Final del ${examDate}`
                        : 'Sin fecha de examen'}
                </p>

                <div className="subject-heading">
                    <h1>{subject.name}</h1>

                    <button
                        className="edit-button"
                        onClick={() => setEditing(true)}
                        disabled={saving}
                    >
                        Editar
                    </button>
                </div>
            </header>

            <section className="career-card">
                <div className="career-header">
                    <h3>Programa</h3>

                    <span>
                        {closedUnits} de {subject.units.length} unidades
                    </span>
                </div>

                <ProgressBar
                    progress={subject.progress}
                    color={subject.color}
                />
            </section>

            {error && (
                <p className="error" role="alert">
                    {error}
                </p>
            )}

            {subject.units.length === 0 && (
                <p className="empty-message">
                    Todavía no cargaste el programa de la materia.
                </p>
            )}

            {subject.units.map(unit => (
                <UnitCard
                    key={unit.id}
                    unit={unit}
                    color={subject.color}
                    onChange={handleChange}
                    saving={saving}
                />
            ))}

            {showForm ? (
                <form
                    className="subject-form"
                    onSubmit={handleCreateUnit}
                >
                    <h2>Nueva unidad</h2>

                    <label>
                        Número de unidad

                        <input
                            type="number"
                            name="number"
                            min="1"
                            defaultValue={nextNumber}
                            required
                        />
                    </label>

                    <label>
                        Título

                        <input
                            name="title"
                            placeholder="Ej. Funciones"
                            required
                        />
                    </label>

                    <button
                        className="primary-button"
                        type="submit"
                        disabled={saving}
                    >
                        Guardar unidad
                    </button>

                    <button
                        className="secondary-button"
                        type="button"
                        disabled={saving}
                        onClick={() => setShowForm(false)}
                    >
                        Cancelar
                    </button>
                </form>
            ) : (
                <button
                    className="primary-button"
                    disabled={saving}
                    onClick={() => setShowForm(true)}
                >
                    + Agregar unidad
                </button>
            )}
            <button
                className="approve-button"
                onClick={handleApprove}
                disabled={saving || subject.approved}
            >
                ✓ Marcar materia como aprobada
            </button>
        </main>
    )
}