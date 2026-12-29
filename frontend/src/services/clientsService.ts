import API_URL, { getAuthHeaders } from './api'
import { parseResponse } from './serviceUtils'
import type { Client, ClientInput } from '../types/client'

export const getClients = async (): Promise<Client[]> => {
  const response = await fetch(`${API_URL}/clients`, {
    headers: getAuthHeaders(),
  })

  return parseResponse<Client[]>(response)
}

export const updateClient = async (
  id: number,
  client: ClientInput,
): Promise<{ message: string }> => {
  const response = await fetch(`${API_URL}/clients/${id}`, {
    method: 'PUT',
    headers: {
      ...getAuthHeaders(),
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(client),
  })

  return parseResponse<{ message: string }>(response)
}

export const deleteClient = async (
  id: number,
): Promise<{ message: string }> => {
  const response = await fetch(`${API_URL}/clients/${id}`, {
    method: 'DELETE',
    headers: getAuthHeaders(),
  })

  return parseResponse<{ message: string }>(response)
}
