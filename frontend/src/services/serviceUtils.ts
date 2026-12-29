export const parseResponse = async <T>(response: Response): Promise<T> => {
  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.message || 'Une erreur est survenue')
  }

  return data as T
}
