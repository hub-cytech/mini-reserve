export interface Client {
  id: number
  nom: string
  email: string
  telephone: string | null
  adresse: string | null
  nombre_reservations: number
}

export interface ClientInput {
  nom: string
  email: string
  telephone?: string
  adresse?: string
}
