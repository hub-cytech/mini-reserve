const API_URL = 'http://localhost:3000/api'

export const TOKEN_KEY = 'mini_reserve_token'

export const getAuthHeaders = (): Record<string, string> => {
  const token = localStorage.getItem(TOKEN_KEY)

  return token ? { Authorization: `Bearer ${token}` } : {}
}

export const getAssetUrl = (path?: string | null): string => {
  if (!path) return ''
  if (path.startsWith('http')) return path

  const baseUrl = API_URL.replace(/\/api$/, '')
  return `${baseUrl}${path.startsWith('/') ? path : `/${path}`}`
}

export default API_URL
