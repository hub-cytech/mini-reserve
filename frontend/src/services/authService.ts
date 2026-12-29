import API_URL, { getAuthHeaders, TOKEN_KEY } from './api'
import { parseResponse } from './serviceUtils'
import type { AuthResponse, User } from '../types/user'

export const login = async (
  email: string,
  password: string,
): Promise<AuthResponse> => {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  })

  return parseResponse<AuthResponse>(response)
}

export const register = async (
  nom: string,
  email: string,
  password: string,
): Promise<AuthResponse> => {
  const response = await fetch(`${API_URL}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ nom, email, password }),
  })

  return parseResponse<AuthResponse>(response)
}

export const logout = async (): Promise<void> => {
  await fetch(`${API_URL}/auth/logout`, {
    method: 'POST',
    headers: getAuthHeaders(),
  })
}

export const getMe = async (): Promise<User> => {
  const response = await fetch(`${API_URL}/auth/me`, {
    headers: getAuthHeaders(),
  })
  const data = await parseResponse<{ user: User }>(response)

  return data.user
}

export const updateProfile = async (
  nom: string,
  email: string,
): Promise<{ message: string; user: User }> => {
  const response = await fetch(`${API_URL}/auth/profile`, {
    method: 'PUT',
    headers: {
      ...getAuthHeaders(),
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ nom, email }),
  })

  return parseResponse<{ message: string; user: User }>(response)
}

export const saveAuth = (data: AuthResponse): User => {
  localStorage.setItem(TOKEN_KEY, data.token)
  return data.user
}

export const clearAuth = (): void => {
  localStorage.removeItem(TOKEN_KEY)
}
