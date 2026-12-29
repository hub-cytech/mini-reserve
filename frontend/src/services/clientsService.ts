import API_URL, { apiFetch } from './api'
import { parseResponse } from './serviceUtils'
import type { Client, ClientInput } from '../types/client'

export const getClients = async (): Promise<Client[]> => {
  const response = await apiFetch(`${API_URL}/clients`)

  return parseResponse<Client[]>(response)
}

export const updateClient = async (
  id: number,
  client: ClientInput,
): Promise<{ message: string }> => {
  const response = await apiFetch(`${API_URL}/clients/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(client),
  })

  return parseResponse<{ message: string }>(response)
}

export const deleteClient = async (
  id: number,
): Promise<{ message: string }> => {
  const response = await apiFetch(`${API_URL}/clients/${id}`, {
    method: 'DELETE',
  })

  return parseResponse<{ message: string }>(response)
}
