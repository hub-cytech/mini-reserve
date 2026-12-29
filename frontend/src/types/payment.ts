export interface Payment {
  id: number
  reservation_id: number
  montant: number | string
  statut: 'en_attente' | 'paye' | 'refuse'
  est_simulation: boolean | number
  created_at?: string
}
