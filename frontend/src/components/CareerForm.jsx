import { useState } from 'react'

import { saveCareer } from '../services/api'

export default function CareerForm({
  career,
  onSaved,
  onCancel,
}) {
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const passed = career
    ? career.approved_count - career.approved_before
    : 0

  async function submit(event) {
    event.preventDefault()

    const form = new FormData(event.currentTarget)

    const values = {
      name: form.get('name').trim(),

      total_subjects: Number(
        form.get('total_subjects')
      ),

      approved_before: Number(
        form.get('approved_before')
      ),
    }

    if (values.approved_before + passed > values.total_subjects) {
      setError(
        'Las materias aprobadas anteriormente y desde la app superan el total.'
      )

      return
    }

    setSaving(true)
    setError('')

    try {
      await saveCareer(values, Boolean(career))

      onSaved()
    } catch (error) {
      setError(error.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <form className="subject-form" onSubmit={submit}>
      <h2>
        {career ? 'Editar carrera' : 'Configurar mi carrera'}
      </h2>

      <label>
        Nombre de la carrera

        <input
          name="name"
          defaultValue={career?.name ?? ''}
          placeholder="Ej. Ingeniería en Sistemas"
          required
        />
      </label>

      <label>
        Total de materias

        <input
          type="number"
          min="1"
          name="total_subjects"
          defaultValue={career?.total_subjects ?? ''}
          required
        />
      </label>

      <label>
        Aprobadas antes de usar la app

        <input
          type="number"
          min="0"
          name="approved_before"
          defaultValue={career?.approved_before ?? 0}
          required
        />
      </label>

      <p className="current-date">
        Aprobadas desde la app: {passed}.
        Se suman automáticamente.
      </p>

      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}

      <button
        type="submit"
        className="primary-button"
        disabled={saving}
      >
        {saving ? 'Guardando...' : 'Guardar carrera'}
      </button>

      {career && (
        <button
          type="button"
          className="secondary-button"
          disabled={saving}
          onClick={onCancel}
        >
          Cancelar
        </button>
      )}
    </form>
  )
}