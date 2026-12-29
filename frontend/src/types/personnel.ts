export interface Personnel {
  id: number
  nom: string
  fonction: string
  email: string | null
  actif: boolean | number
}

export interface PersonnelInput {
  nom: string
  fonction: string
  email?: string
  actif?: boolean
}
