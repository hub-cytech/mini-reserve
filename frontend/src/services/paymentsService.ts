import API_URL, { getAuthHeaders } from './api'
import { parseResponse } from './serviceUtils'
import type { Payment } from '../types/payment'

export const getPayments = async (): Promise<Payment[]> => {
  const response = await fetch(`${API_URL}/payments`, {
    headers: getAuthHeaders(),
  })

  return parseResponse<Payment[]>(response)
}

export const simulatePayment = async (
  reservationId: number,
  simulation: 'paye' | 'refuse',
): Promise<{ message: string; payment: Payment }> => {
  const response = await fetch(`${API_URL}/payments/simulate`, {
    method: 'POST',
    headers: {
      ...getAuthHeaders(),
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ reservation_id: reservationId, simulation }),
  })

  return parseResponse<{ message: string; payment: Payment }>(response)
}
