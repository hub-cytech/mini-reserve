export interface RestaurantItem {
  id: number
  nom: string
  description: string | null
  prix: number | string
  disponible: boolean | number
  image_url?: string | null
}

export interface RestaurantItemInput {
  nom: string
  description?: string
  prix: number
  disponible?: boolean
  image_url?: string | null
}
