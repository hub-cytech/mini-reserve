import API_URL, { apiFetch } from './api'
import { parseResponse } from './serviceUtils'
import type { RestaurantItem, RestaurantItemInput } from '../types/restaurant'

export const getRestaurantItems = async (): Promise<RestaurantItem[]> => {
  const response = await apiFetch(`${API_URL}/restaurant`)

  return parseResponse<RestaurantItem[]>(response)
}

export const createRestaurantItem = async (
  item: RestaurantItemInput,
): Promise<{ message: string; id: number }> => {
  const response = await apiFetch(`${API_URL}/restaurant`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(item),
  })

  return parseResponse<{ message: string; id: number }>(response)
}

export const updateRestaurantItem = async (
  id: number,
  item: RestaurantItemInput,
): Promise<{ message: string }> => {
  const response = await apiFetch(`${API_URL}/restaurant/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(item),
  })

  return parseResponse<{ message: string }>(response)
}

export const deleteRestaurantItem = async (
  id: number,
): Promise<{ message: string }> => {
  const response = await apiFetch(`${API_URL}/restaurant/${id}`, {
    method: 'DELETE',
  })

  return parseResponse<{ message: string }>(response)
}
