import API_URL, { getAuthHeaders } from './api'
import { parseResponse } from './serviceUtils'

const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']

export const uploadImage = async (file: File): Promise<{ url: string }> => {
  if (!allowedTypes.includes(file.type)) {
    throw new Error('Formats acceptés : JPG, PNG, WebP ou GIF')
  }

  if (file.size > 5 * 1024 * 1024) {
    throw new Error('L’image ne doit pas dépasser 5 Mo')
  }

  const response = await fetch(`${API_URL}/uploads`, {
    method: 'POST',
    headers: {
      ...getAuthHeaders(),
      'Content-Type': file.type,
    },
    body: file,
  })

  return parseResponse<{ url: string }>(response)
}
