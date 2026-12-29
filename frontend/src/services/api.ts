const API_URL = import.meta.env.VITE_API_URL
  || (import.meta.env.PROD ? '/api' : 'http://localhost:3000/api')

export const apiFetch = (input: string, init: RequestInit = {}): Promise<Response> => {
  return fetch(input, {
    ...init,
    credentials: 'include',
  }).then((response) => {
    if (response.status === 401 && typeof window !== 'undefined') {
      window.dispatchEvent(new Event('auth:unauthorized'))
    }
    return response
  })
}

export const getAssetUrl = (path?: string | null): string => {
  if (!path) return ''

  const baseUrl = API_URL.replace(/\/api$/, '')
  if (path.startsWith('/uploads/')) return `${baseUrl}${path}`

  try {
    const url = new URL(path)
    const base = new URL(baseUrl || '/', typeof window !== 'undefined' ? window.location.origin : 'http://localhost')
    if (url.origin === base.origin && url.pathname.startsWith('/uploads/')) {
      return url.toString()
    }
  } catch {
    return ''
  }

  return ''
}

export default API_URL
