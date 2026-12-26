import { useState } from 'react'
import {
  createSubject,
  updateSubject,
  deleteSubject,
} from '../services/api'


export default function SubjectForm({
    initialSubject = null,
    onCreated,
    onCancel,
    onDeleted,
}) {
    const editing = initialSubject !== null

    const [condition, setCondition] = useState(
        initialSubject?.condition ?? 'regular'
    )
    const [error, setError] = useState('')
    const [saving, setSaving] = useState(false)

    async function handleSubmit(event) {
        event.preventDefault()

        const form = new FormData(event.currentTarget)
        const values = Object.fromEntries(form)

        const subject = {
            ...values,
            regular_until: values.regular_until || null,
            exam_at: values.exam_at || null,
        }

        try {
            setSaving(true)
            setError('')

            if (editing) {
                await updateSubject(initialSubject.id, subject)
            } else {
                await createSubject(subject)
            }

            onCreated()
        } catch (error) {
            setError(error.message)
        } finally {
            setSaving(false)
        }
    }

    async function handleDelete() {
  const confirmed = window.confirm(
    `¿Querés eliminar la materia "${initialSubject.name}"?\n\n` +
    'También se eliminarán todas sus unidades, temas y consultas.\n\n' +
    'Esta acción no se puede deshacer.'
  )

  if (!confirmed) return

  try {
    setSaving(true)
    setError('')

    await deleteSubject(initialSubject.id)

    onDeleted()
  } catch (error) {
    setError(error.message)
  } finally {
    setSaving(false)
  }
}

    return (
        <form className="subject-form" onSubmit={handleSubmit}>
            <h2>{editing ? 'Editar materia' : 'Agregar final'}</h2>

            <label>
                Materia
                <input
                    name="name"
                    defaultValue={initialSubject?.name ?? ''}
                    placeholder="Ej. Matemática"
                    required
                />
            </label>

            <label>
                Color
                <input
                    type="color"
                    name="color"
                    defaultValue={initialSubject?.color ?? '#3454D1'}
                />
            </label>

            <label>
                Condición
                <select
                    name="condition"
                    value={condition}
                    onChange={event => setCondition(event.target.value)}
                >
                    <option value="regular">Regular</option>
                    <option value="libre">Libre</option>
                </select>
            </label>

            {condition === 'regular' && (
                <label>
                    Vencimiento de regularidad
                    <input
                        type="date"
                        name="regular_until"
                        defaultValue={initialSubject?.regular_until ?? ''}
                        required
                    />
                </label>
            )}

            <label>
                Fecha y hora del final
                <input type="datetime-local" name="exam_at" defaultValue={initialSubject?.exam_at_local ?? ''} />
            </label>

            <label>
                Lugar del examen
                <input name="exam_location" placeholder="Ej. Aula 5" defaultValue={initialSubject?.exam_location ?? ''} />
            </label>

            {error && <p className="error">{error}</p>}

            <button
                className="primary-button"
                type="submit"
                disabled={saving}
            >
                {saving
                    ? 'Guardando...'
                    : editing
                        ? 'Guardar cambios'
                        : 'Guardar final'}
            </button>

            <button
                className="secondary-button"
                type="button"
                onClick={onCancel}
                disabled={saving}
            >
                Cancelar
            </button>

            {editing && (
  <button
    className="danger-button"
    type="button"
    onClick={handleDelete}
    disabled={saving}
  >
    Eliminar materia
  </button>
)}
        </form>
    )
}