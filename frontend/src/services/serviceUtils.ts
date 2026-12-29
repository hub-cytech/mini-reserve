export const parseResponse = async <T>(response: Response): Promise<T> => {
  const contentType = response.headers.get('content-type') || ''
  const data = contentType.includes('application/json') ? await response.json() : null

  if (!response.ok) {
    const message = typeof data?.message === 'string'
      ? data.message
      : 'Une erreur est survenue'
    throw new Error(message)
  }

  if (data === null) {
    throw new Error('Réponse API invalide')
  }

  return data as T
}
