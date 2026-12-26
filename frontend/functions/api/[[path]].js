export async function onRequest({ request, env }) {
  if (!env.API_URL) {
    return Response.json(
      {
        errors: ['El servidor de la API no está configurado'],
      },
      { status: 500 }
    )
  }

  const incoming = new URL(request.url)

  const target = new URL(env.API_URL)

  target.pathname = incoming.pathname
  target.search = incoming.search

  const headers = new Headers()

  headers.set('Accept', 'application/json')

  const contentType = request.headers.get('Content-Type')

  if (contentType) {
    headers.set('Content-Type', contentType)
  }

  try {
    const response = await fetch(target, {
      method: request.method,
      headers,
      body: request.body,
      redirect: 'manual',
    })

    const responseHeaders = new Headers(response.headers)

    responseHeaders.set('Cache-Control', 'no-store')

    return new Response(response.body, {
      status: response.status,
      headers: responseHeaders,
    })
  } catch {
    return Response.json(
      {
        errors: ['No se pudo conectar con el servidor'],
      },
      { status: 502 }
    )
  }
}