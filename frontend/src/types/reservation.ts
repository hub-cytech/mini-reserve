export interface Reservation {
  id: number
  nom_client: string
  date_arrivee: string
  date_depart: string
  statut: string
  numero_chambre: number
  user_id?: number | null
  prix_chambre?: number | string
}

export interface ReservationInput {
  nom_client: string
  chambre_id: number
  date_arrivee: string
  date_depart: string
}
