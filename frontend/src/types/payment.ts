export interface Payment {
  id: number
  reservation_id: number
  montant: number | string
  statut: 'en_attente' | 'paye' | 'refuse'
  created_at?: string
}
