import type { Chambre } from '../types/chambre'
import API_URL from './api'

export const getChambres = async (): Promise<Chambre[]> => {
  const response = await fetch(`${API_URL}/chambres`)

  if (!response.ok) {
    throw new Error('Impossible de récupérer les chambres')
  }

  return response.json()
}

export const createChambre = async (
  numero: string,
  prix: number,
) => {
  const response = await fetch(`${API_URL}/chambres`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ numero, prix }),
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.message || 'Impossible d’ajouter la chambre')
  }

  return data
}

export const updateChambre = async (
  id: number,
  numero: string,
  prix: number,
) => {
  const response = await fetch(`${API_URL}/chambres/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ numero, prix }),
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.message || 'Impossible de modifier la chambre')
  }

  return data
}

export const deleteChambre = async (id: number) => {
  const response = await fetch(`${API_URL}/chambres/${id}`, {
    method: 'DELETE',
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.message || 'Impossible de supprimer la chambre')
  }

  return data
}