import API_URL, { apiFetch } from './api'
import { parseResponse } from './serviceUtils'
import type { Personnel, PersonnelInput } from '../types/personnel'

export const getPersonnel = async (): Promise<Personnel[]> => {
  const response = await apiFetch(`${API_URL}/personnel`)

  return parseResponse<Personnel[]>(response)
}

export const createPersonnel = async (
  personnel: PersonnelInput,
): Promise<{ message: string; id: number }> => {
  const response = await apiFetch(`${API_URL}/personnel`, {
    method: 'POST',
    headers: {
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
  const response = await apiFetch(`${API_URL}/personnel/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(personnel),
  })

  return parseResponse<{ message: string }>(response)
}

export const deletePersonnel = async (
  id: number,
): Promise<{ message: string }> => {
  const response = await apiFetch(`${API_URL}/personnel/${id}`, {
    method: 'DELETE',
  })

  return parseResponse<{ message: string }>(response)
}
