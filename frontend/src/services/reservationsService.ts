import API_URL, { apiFetch } from './api'
import { parseResponse } from './serviceUtils'
import type { Reservation, ReservationInput } from '../types/reservation'

export const getReservations = async (): Promise<Reservation[]> => {
  const response = await apiFetch(`${API_URL}/reservations`)

  return parseResponse<Reservation[]>(response)
}

export const createReservation = async (
  reservation: ReservationInput,
): Promise<{ message: string; id: number }> => {
  const response = await apiFetch(`${API_URL}/reservations`, {
    method: 'POST',
    headers: {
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
  const response = await apiFetch(`${API_URL}/reservations/${id}`, {
    method: 'PUT',
    headers: {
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
  const response = await apiFetch(`${API_URL}/reservations/${id}/statut`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ statut }),
  })

  return parseResponse<{ message: string }>(response)
}

export const deleteReservation = async (
  id: number,
): Promise<{ message: string }> => {
  const response = await apiFetch(`${API_URL}/reservations/${id}`, {
    method: 'DELETE',
  })

  return parseResponse<{ message: string }>(response)
}
