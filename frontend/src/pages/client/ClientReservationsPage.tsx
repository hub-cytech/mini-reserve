import { Ban, CalendarCheck, CreditCard, XCircle } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import { getReservations, updateReservationStatus } from '../../services/reservationsService'
import { simulatePayment } from '../../services/paymentsService'
import type { Reservation } from '../../types/reservation'
import PageHeader from '../../components/ui/PageHeader'
import StatusBadge from '../../components/ui/StatusBadge'
import EmptyState from '../../components/ui/EmptyState'

function ClientReservationsPage() {
  const [reservations, setReservations] = useState<Reservation[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  const loadReservations = useCallback(() => {
    getReservations()
      .then((data) => { setReservations(data); setError('') })
      .catch((err) => setError(err instanceof Error ? err.message : 'Erreur de chargement'))
      .finally(() => setLoading(false))
  }, [])

  useEffect(() => { loadReservations() }, [loadReservations])

  const handleStatus = async (id: number) => {
    setError('')
    setMessage('')
    try {
      const data = await updateReservationStatus(id, 'annulee')
      setMessage(data.message)
      loadReservations()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Action impossible')
    }
  }

  const handlePayment = async (id: number, simulation: 'paye' | 'refuse') => {
    setError('')
    setMessage('')
    try {
      const data = await simulatePayment(id, simulation)
      setMessage(data.message)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Paiement impossible')
    }
  }

  const formatDate = (date: string) => new Date(date).toLocaleDateString('fr-FR')

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Espace client" title="Mes réservations" description="Consultez vos séjours, annulez ou simulez un paiement." />
      {error && <div className="alert alert-error rounded-2xl">{error}</div>}
      {message && <div className="alert alert-success rounded-2xl">{message}</div>}
      {loading && <p className="text-sm text-slate-500 dark:text-slate-400">Chargement...</p>}

      {!loading && reservations.length === 0 ? (
        <div className="rounded-[1.25rem] border border-base-300 bg-base-100 shadow-lg"><EmptyState icon={CalendarCheck} title="Aucune réservation" description="Choisissez une chambre pour créer votre première réservation." /></div>
      ) : (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {reservations.map((reservation) => (
            <article key={reservation.id} className="rounded-[1.25rem] border border-base-300 bg-base-100 shadow-lg transition-all duration-200 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl p-5 sm:p-6">
              <div className="flex items-start justify-between gap-4">
                <div><p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Réservation #{reservation.id}</p><h2 className="mt-2 text-xl font-semibold text-slate-900 dark:text-slate-100">Chambre {reservation.numero_chambre}</h2></div>
                <StatusBadge status={reservation.statut} />
              </div>
              <div className="mt-5 rounded-2xl bg-slate-50 dark:bg-slate-800 p-4"><p className="text-sm font-medium text-slate-700 dark:text-slate-200">{formatDate(reservation.date_arrivee)} <span className="mx-2 text-slate-400">→</span> {formatDate(reservation.date_depart)}</p></div>
              <div className="mt-5 flex flex-wrap gap-2">
                {reservation.statut === 'confirmee' && <button onClick={() => handleStatus(reservation.id)} className="inline-flex h-10 items-center gap-2 rounded-xl bg-red-50 dark:bg-red-950/50 px-4 text-sm font-semibold text-red-600 dark:text-red-400 transition-colors hover:bg-red-100 dark:hover:bg-red-900/50"><Ban size={16} />Annuler</button>}
                {reservation.statut === 'confirmee' && (
                  <>
                    <button onClick={() => handlePayment(reservation.id, 'paye')} className="inline-flex h-10 items-center gap-2 rounded-xl bg-blue-600 dark:bg-blue-500 px-4 text-sm font-semibold text-white transition-colors hover:bg-blue-700 dark:hover:bg-blue-400"><CreditCard size={16} />Simuler un paiement</button>
                    <button onClick={() => handlePayment(reservation.id, 'refuse')} className="inline-flex h-10 items-center gap-2 rounded-xl bg-slate-100 dark:bg-slate-800 px-4 text-sm font-semibold text-slate-600 dark:text-slate-300 transition-colors hover:bg-slate-200 dark:hover:bg-slate-700"><XCircle size={16} />Simuler un refus</button>
                  </>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}

export default ClientReservationsPage
