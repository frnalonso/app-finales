import { useState } from 'react'

import ProgressBar from './ProgressBar'

import {
  updateUnit,
  deleteUnit,
  closeUnit,
  createUnitItem,
  updateUnitItem,
  deleteUnitItem,
} from '../services/api'

export default function UnitCard({
  unit,
  color,
  onChange,
  saving,
}) {
  const [editor, setEditor] = useState(null)

  const item = editor?.item
  const editingUnit = editor?.type === 'unit'

  const total = unit.items.length

  const done = unit.items.filter(
    item => item.done
  ).length

  const remaining = total - done

  const topics = unit.items.filter(
    item => item.kind === 'tema'
  )

  const activities = unit.items.filter(
    item => item.kind === 'cierre'
  )

  async function save(event) {
    event.preventDefault()

    const data = Object.fromEntries(
      new FormData(event.currentTarget)
    )

    const success = await onChange(() => {
      if (editingUnit) {
        return updateUnit(unit.id, data)
      }

      if (item) {
        return updateUnitItem(item.id, data)
      }

      return createUnitItem(unit.id, data)
    })

    if (success) {
      setEditor(null)
    }
  }

  async function remove() {
    const message = editingUnit
      ? `¿Eliminar la unidad "${unit.title}" y sus ${total} ítems?`
      : `¿Eliminar el ítem "${item.text}"?`

    const confirmed = window.confirm(
      message + ' Esta acción no se puede deshacer.'
    )

    if (!confirmed) return

    const success = await onChange(() =>
      editingUnit
        ? deleteUnit(unit.id)
        : deleteUnitItem(item.id)
    )

    if (success) {
      setEditor(null)
    }
  }

  function renderItem(row) {
    return (
      <div className="item-line" key={row.id}>
        <label className="item-row">
          <input
            type="checkbox"
            checked={row.done}
            disabled={saving}
            onChange={() =>
              onChange(() =>
                updateUnitItem(row.id, {
                  done: !row.done,
                })
              )
            }
          />

          <span>{row.text}</span>
        </label>

        <button
          className="edit-button"
          aria-label={`Editar ${row.text}`}
          disabled={saving}
          onClick={() =>
            setEditor({
              type: 'item',
              item: row,
            })
          }
        >
          Editar
        </button>
      </div>
    )
  }

  return (
    <details
      className="unit-card"
      style={{ borderTopColor: color }}
    >
      <summary className="unit-header">
        <strong>
          Unidad {unit.number}: {unit.title}
        </strong>

        <span>
          {unit.closed
            ? 'Cerrada ✓'
            : `${unit.progress} %`}
        </span>
      </summary>

      <div className="unit-content">
        {editor ? (
          <form className="item-form" onSubmit={save}>
            <h3>
              {editingUnit
                ? 'Editar unidad'
                : item
                  ? 'Editar ítem'
                  : 'Nuevo ítem'}
            </h3>

            {editingUnit ? (
              <>
                <label>
                  Número

                  <input
                    type="number"
                    name="number"
                    min="1"
                    defaultValue={unit.number}
                    required
                  />
                </label>

                <label>
                  Título

                  <input
                    name="title"
                    defaultValue={unit.title}
                    required
                  />
                </label>
              </>
            ) : (
              <>
                <label>
                  Descripción

                  <input
                    name="text"
                    defaultValue={item?.text ?? ''}
                    required
                  />
                </label>

                <label>
                  Tipo

                  <select
                    name="kind"
                    defaultValue={item?.kind ?? 'tema'}
                  >
                    <option value="tema">
                      Tema
                    </option>

                    <option value="cierre">
                      Actividad de cierre
                    </option>
                  </select>
                </label>
              </>
            )}

            <button
              className="primary-button"
              type="submit"
              disabled={saving}
            >
              {saving ? 'Guardando...' : 'Guardar'}
            </button>

            <button
              className="secondary-button"
              type="button"
              disabled={saving}
              onClick={() => setEditor(null)}
            >
              Cancelar
            </button>

            {(editingUnit || item) && (
              <button
                className="danger-button"
                type="button"
                disabled={saving}
                onClick={remove}
              >
                {editingUnit
                  ? 'Eliminar unidad'
                  : 'Eliminar ítem'}
              </button>
            )}
          </form>
        ) : (
          <>
            <div className="item-line">
              <span className="unit-counter">
                {done} de {total} pasos
              </span>

              <button
                className="edit-button"
                disabled={saving}
                onClick={() =>
                  setEditor({ type: 'unit' })
                }
              >
                Editar unidad
              </button>
            </div>

            <ProgressBar
              progress={unit.progress}
              color={color}
            />

            {total === 0 && (
              <p className="current-date">
                Todavía no hay ítems.
              </p>
            )}

            {topics.map(renderItem)}

            {activities.length > 0 && (
              <strong>Para cerrarla</strong>
            )}

            {activities.map(renderItem)}

            {!unit.closed && (
              <button
                className="close-button"
                disabled={
                  saving ||
                  total === 0 ||
                  remaining > 0
                }
                onClick={() =>
                  onChange(() => closeUnit(unit.id))
                }
              >
                {remaining > 0
                  ? `Cerrar unidad (faltan ${remaining})`
                  : 'Cerrar unidad'}
              </button>
            )}

            <button
              className="add-item"
              disabled={saving}
              onClick={() =>
                setEditor({ type: 'item' })
              }
            >
              + Agregar ítem
            </button>
          </>
        )}
      </div>
    </details>
  )
}