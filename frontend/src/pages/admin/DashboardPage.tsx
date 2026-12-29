import { ArrowRight, BedDouble, CalendarCheck, Users, Wallet } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { getReservations } from '../../services/reservationsService'
import { getChambres } from '../../services/chambresService'
import { getClients } from '../../services/clientsService'
import { getPayments } from '../../services/paymentsService'
import type { Reservation } from '../../types/reservation'
import type { Chambre } from '../../types/chambre'
import type { Client } from '../../types/client'
import type { Payment } from '../../types/payment'
import PageHeader from '../../components/ui/PageHeader'
import StatusBadge from '../../components/ui/StatusBadge'
import EmptyState from '../../components/ui/EmptyState'

function DashboardPage() {
  const [reservations, setReservations] = useState<Reservation[]>([])
  const [chambres, setChambres] = useState<Chambre[]>([])
  const [clients, setClients] = useState<Client[]>([])
  const [payments, setPayments] = useState<Payment[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [reservationsData, chambresData, clientsData, paymentsData] =
          await Promise.all([
            getReservations(),
            getChambres(),
            getClients(),
            getPayments(),
          ])

        setReservations(reservationsData)
        setChambres(chambresData)
        setClients(clientsData)
        setPayments(paymentsData)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Une erreur est survenue')
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  const confirmedReservations = reservations.filter(
    (reservation) => reservation.statut === 'confirmee',
  ).length
  const cancelledReservations = reservations.filter(
    (reservation) => reservation.statut === 'annulee',
  ).length
  const revenue = payments
    .filter((payment) => payment.statut === 'paye' && Boolean(payment.est_simulation))
    .reduce((total, payment) => total + Number(payment.montant), 0)

  const formatDate = (date: string) =>
    new Date(date).toLocaleDateString('fr-FR')

  const stats = [
    { label: 'Chambres', value: chambres.length, icon: BedDouble, color: 'bg-blue-50 text-blue-600' },
    { label: 'Réservations', value: reservations.length, icon: CalendarCheck, color: 'bg-emerald-50 text-emerald-600' },
    { label: 'Clients', value: clients.length, icon: Users, color: 'bg-violet-50 text-violet-600' },
    { label: 'Revenus simulés', value: `${revenue.toLocaleString('fr-FR')} FCFA`, icon: Wallet, color: 'bg-amber-50 text-amber-600' },
  ]

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Vue d’ensemble"
        title="Tableau de bord"
        description="Suivez l’activité de l’hôtel à partir des données réellement enregistrées."
        actions={
          <Link to="/admin/reservations" className="inline-flex h-10 items-center gap-2 rounded-xl bg-slate-900 px-4 text-sm font-semibold text-white transition-colors hover:bg-blue-600">
            Voir les réservations <ArrowRight size={16} />
          </Link>
        }
      />

      {error && <div className="alert alert-error rounded-2xl">{error}</div>}
      {loading && <p className="text-sm text-slate-500">Chargement des indicateurs...</p>}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <article key={stat.label} className="app-surface card-hover p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-slate-500">{stat.label}</p>
                  <p className="mt-3 text-2xl font-bold tracking-tight text-slate-950">{stat.value}</p>
                </div>
                <div className={`rounded-2xl p-3 ${stat.color}`}><Icon size={20} strokeWidth={1.8} /></div>
              </div>
              <p className="mt-4 text-xs text-slate-400">Données en temps réel</p>
            </article>
          )
        })}
      </div>

      <section className="app-surface overflow-hidden">
        <div className="flex flex-col gap-3 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">Réservations récentes</h2>
            <p className="mt-1 text-sm text-slate-500">Les cinq dernières réservations enregistrées.</p>
          </div>
          <span className="w-fit rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">{reservations.length} réservations</span>
        </div>

        {!loading && reservations.length === 0 ? (
          <EmptyState icon={CalendarCheck} title="Aucune réservation" description="Les nouvelles réservations apparaîtront ici." />
        ) : (
          <div className="overflow-x-auto">
            <table className="table">
              <thead className="bg-slate-50/80 text-xs uppercase tracking-wide text-slate-400">
                <tr><th>Client</th><th>Chambre</th><th>Arrivée</th><th>Statut</th></tr>
              </thead>
              <tbody>
                {reservations.slice(0, 5).map((reservation) => (
                  <tr key={reservation.id} className="hover:bg-slate-50/70">
                    <td className="font-medium text-slate-800">{reservation.nom_client}</td>
                    <td><span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">#{reservation.numero_chambre}</span></td>
                    <td className="text-slate-500">{formatDate(reservation.date_arrivee)}</td>
                    <td><StatusBadge status={reservation.statut} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className="app-surface p-5 sm:p-6">
        <div className="mb-5">
          <h2 className="text-lg font-semibold text-slate-900">État des réservations</h2>
          <p className="mt-1 text-sm text-slate-500">Une vision rapide de l’activité.</p>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl bg-emerald-50 p-5"><p className="text-sm font-medium text-emerald-700">Confirmées</p><p className="mt-2 text-3xl font-bold text-emerald-900">{confirmedReservations}</p></div>
          <div className="rounded-2xl bg-red-50 p-5"><p className="text-sm font-medium text-red-700">Annulées</p><p className="mt-2 text-3xl font-bold text-red-900">{cancelledReservations}</p></div>
          <div className="rounded-2xl bg-slate-100 p-5"><p className="text-sm font-medium text-slate-600">Total des chambres</p><p className="mt-2 text-3xl font-bold text-slate-900">{chambres.length}</p></div>
        </div>
      </section>
    </div>
  )
}

export default DashboardPage
