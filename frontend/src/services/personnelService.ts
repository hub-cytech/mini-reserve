import API_URL, { getAuthHeaders } from './api'
import { parseResponse } from './serviceUtils'
import type { Personnel, PersonnelInput } from '../types/personnel'

export const getPersonnel = async (): Promise<Personnel[]> => {
  const response = await fetch(`${API_URL}/personnel`, {
    headers: getAuthHeaders(),
  })

  return parseResponse<Personnel[]>(response)
}

export const createPersonnel = async (
  personnel: PersonnelInput,
): Promise<{ message: string; id: number }> => {
  const response = await fetch(`${API_URL}/personnel`, {
    method: 'POST',
    headers: {
      ...getAuthHeaders(),
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(personnel),
  })

  return parseResponse<{ message: string; id: number }>(response)
}

export const updatePersonnel = async (
  id: number,
  personnel: PersonnelInput,
): Promise<{ message: string }> => {
  const response = await fetch(`${API_URL}/personnel/${id}`, {
    method: 'PUT',
    headers: {
      ...getAuthHeaders(),
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(personnel),
  })

  return parseResponse<{ message: string }>(response)
}

export const deletePersonnel = async (
  id: number,
): Promise<{ message: string }> => {
  const response = await fetch(`${API_URL}/personnel/${id}`, {
    method: 'DELETE',
    headers: getAuthHeaders(),
  })

  return parseResponse<{ message: string }>(response)
}
