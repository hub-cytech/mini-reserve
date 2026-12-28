import type { Reservation } from '../types/reservation'
import API_URL from './api'

export const getReservations = async (): Promise<Reservation[]> => {
  const response = await fetch(`${API_URL}/reservations`)

  if (!response.ok) {
    throw new Error('Impossible de récupérer les réservations')
  }

  return response.json()
}
