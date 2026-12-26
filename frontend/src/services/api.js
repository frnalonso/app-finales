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