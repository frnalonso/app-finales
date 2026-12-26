async function request(path, options = {}) {
  const response = await fetch(`/api${path}`, {
    ...options,
    headers: {
      Accept: 'application/json',
      ...options.headers,
    },
  })

  if (!response.headers.get('content-type')?.includes('application/json')) {
    throw new Error('No se pudo obtener una respuesta de Rails')
  }

  const data = await response.json()

  if (!response.ok) {
    throw new Error(
      data.errors?.join(', ') || 'Ocurrió un error en el servidor'
    )
  }

  return data
}

export function getDashboard(signal) {
  return request('/dashboard', { signal })
}

export function createSubject(subject) {
  return request('/subjects', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ subject }),
  })
}

export function getSubject(id, signal) {
  return request(`/subjects/${id}`, { signal })
}

export function createUnit(subjectId, unit) {
  return request(`/subjects/${subjectId}/units`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ unit }),
  })
}

export function createUnitItem(unitId, item) {
  return request(`/units/${unitId}/unit_items`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      unit_item: item,
    }),
  })
}

export function updateUnitItem(itemId, item) {
  return request(`/unit_items/${itemId}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      unit_item: item,
    }),
  })
}

export function closeUnit(unitId) {
  return request(`/units/${unitId}/close`, {
    method: 'POST',
  })
}

export function updateSubject(id, subject) {
  return request(`/subjects/${id}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ subject }),
  })
}

export function deleteSubject(id) {
  return request(`/subjects/${id}`, {
    method: 'DELETE',
  })
}

export function approveSubject(id) {
  return request(`/subjects/${id}/approve`, {
    method: 'PATCH',
  })
}

export function updateUnit(unitId, unit) {
  return request(`/units/${unitId}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ unit }),
  })
}

export function deleteUnit(unitId) {
  return request(`/units/${unitId}`, {
    method: 'DELETE',
  })
}

export function deleteUnitItem(itemId) {
  return request(`/unit_items/${itemId}`, {
    method: 'DELETE',
  })
}

export function getAgenda(signal) {
  return request('/agenda', { signal })
}

export function saveConsultation(id, consultation) {
  const path = id
    ? `/consultations/${id}`
    : `/subjects/${consultation.subject_id}/consultations`

  return request(path, {
    method: id ? 'PATCH' : 'POST',

    headers: {
      'Content-Type': 'application/json',
    },

    body: JSON.stringify({ consultation }),
  })
}

export function deleteConsultation(id) {
  return request(`/consultations/${id}`, {
    method: 'DELETE',
  })
}

export function saveCareer(career, editing) {
  return request('/career', {
    method: editing ? 'PATCH' : 'POST',

    headers: {
      'Content-Type': 'application/json',
    },

    body: JSON.stringify({ career }),
  })
}