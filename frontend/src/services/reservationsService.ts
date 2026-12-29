import API_URL, { getAuthHeaders } from './api'
import { parseResponse } from './serviceUtils'
import type { Reservation, ReservationInput } from '../types/reservation'

export const getReservations = async (): Promise<Reservation[]> => {
  const response = await fetch(`${API_URL}/reservations`, {
    headers: getAuthHeaders(),
  })

  return parseResponse<Reservation[]>(response)
}

export const createReservation = async (
  reservation: ReservationInput,
): Promise<{ message: string; id: number }> => {
  const response = await fetch(`${API_URL}/reservations`, {
    method: 'POST',
    headers: {
      ...getAuthHeaders(),
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(reservation),
  })

  return parseResponse<{ message: string; id: number }>(response)
}

export const updateReservation = async (
  id: number,
  reservation: ReservationInput,
): Promise<{ message: string }> => {
  const response = await fetch(`${API_URL}/reservations/${id}`, {
    method: 'PUT',
    headers: {
      ...getAuthHeaders(),
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(reservation),
  })

  return parseResponse<{ message: string }>(response)
}

export const updateReservationStatus = async (
  id: number,
  statut: 'confirmee' | 'annulee',
): Promise<{ message: string }> => {
  const response = await fetch(`${API_URL}/reservations/${id}/statut`, {
    method: 'PATCH',
    headers: {
      ...getAuthHeaders(),
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ statut }),
  })

  return parseResponse<{ message: string }>(response)
}

export const deleteReservation = async (
  id: number,
): Promise<{ message: string }> => {
  const response = await fetch(`${API_URL}/reservations/${id}`, {
    method: 'DELETE',
    headers: getAuthHeaders(),
  })

  return parseResponse<{ message: string }>(response)
}
