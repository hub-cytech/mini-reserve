import API_URL, { getAuthHeaders } from './api'
import { parseResponse } from './serviceUtils'
import type { Chambre } from '../types/chambre'

export const getChambres = async (): Promise<Chambre[]> => {
  const response = await fetch(`${API_URL}/chambres`, {
    headers: getAuthHeaders(),
  })

  return parseResponse<Chambre[]>(response)
}

export const createChambre = async (
  numero: string,
  prix: number,
  imageUrl?: string | null,
): Promise<{ message: string; id: number }> => {
  const response = await fetch(`${API_URL}/chambres`, {
    method: 'POST',
    headers: {
      ...getAuthHeaders(),
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ numero, prix, image_url: imageUrl ?? null }),
  })

  return parseResponse<{ message: string; id: number }>(response)
}

export const updateChambre = async (
  id: number,
  numero: string,
  prix: number,
  imageUrl?: string | null,
): Promise<{ message: string }> => {
  const response = await fetch(`${API_URL}/chambres/${id}`, {
    method: 'PUT',
    headers: {
      ...getAuthHeaders(),
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ numero, prix, image_url: imageUrl ?? null }),
  })

  return parseResponse<{ message: string }>(response)
}

export const deleteChambre = async (
  id: number,
): Promise<{ message: string }> => {
  const response = await fetch(`${API_URL}/chambres/${id}`, {
    method: 'DELETE',
    headers: getAuthHeaders(),
  })

  return parseResponse<{ message: string }>(response)
}
