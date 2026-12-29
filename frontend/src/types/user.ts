export type Role = 'admin' | 'client'

export interface User {
  id: number
  nom: string
  email: string
  role: Role
}

export interface AuthResponse {
  message: string
  token: string
  user: User
}
