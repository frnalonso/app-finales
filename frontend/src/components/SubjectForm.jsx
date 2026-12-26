import { useState } from 'react'
import { createSubject } from '../services/api'

export default function SubjectForm({ onCreated, onCancel }) {
  const [condition, setCondition] = useState('regular')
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

      await createSubject(subject)

      onCreated()
    } catch (error) {
      setError(error.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <form className="subject-form" onSubmit={handleSubmit}>
      <h2>Agregar final</h2>

      <label>
        Materia
        <input
          name="name"
          placeholder="Ej. Matemática"
          required
        />
      </label>

      <label>
        Color
        <input
          type="color"
          name="color"
          defaultValue="#3454D1"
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
            required
          />
        </label>
      )}

      <label>
        Fecha y hora del final
        <input type="datetime-local" name="exam_at" />
      </label>

      <label>
        Lugar del examen
        <input name="exam_location" placeholder="Ej. Aula 5" />
      </label>

      {error && <p className="error">{error}</p>}

      <button
        className="primary-button"
        type="submit"
        disabled={saving}
      >
        {saving ? 'Guardando...' : 'Guardar final'}
      </button>

      <button
        className="secondary-button"
        type="button"
        onClick={onCancel}
        disabled={saving}
      >
        Cancelar
      </button>
    </form>
  )
}