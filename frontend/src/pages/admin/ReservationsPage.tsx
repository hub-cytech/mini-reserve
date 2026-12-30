import { Ban, CalendarCheck, Pencil, Plus, RefreshCw, RotateCcw, Trash2, X } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import type { Reservation } from '../../types/reservation'
import {
  createReservation,
  deleteReservation,
  getReservations,
  updateReservation,
  updateReservationStatus,
} from '../../services/reservationsService'
import { getChambres } from '../../services/chambresService'
import type { Chambre } from '../../types/chambre'
import PageHeader from '../../components/ui/PageHeader'
import ActionButton from '../../components/ui/ActionButton'
import StatusBadge from '../../components/ui/StatusBadge'
import EmptyState from '../../components/ui/EmptyState'

function ReservationsPage() {
  const [reservations, setReservations] = useState<Reservation[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [formData, setFormData] = useState({
    nom_client: '',
    chambre_id: '',
    date_arrivee: '',
    date_depart: '',
  })
  const [formError, setFormError] = useState('')
  const [chambres, setChambres] = useState<Chambre[]>([])

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = event.target
    setFormData((previousData) => ({ ...previousData, [name]: value }))
  }

  const handleEdit = (reservation: Reservation) => {
    setEditingId(reservation.id)
    setFormData({
      nom_client: reservation.nom_client,
      chambre_id: String(
        chambres.find((chambre) => chambre.numero === String(reservation.numero_chambre))?.id ?? '',
      ),
      date_arrivee: reservation.date_arrivee.slice(0, 10),
      date_depart: reservation.date_depart.slice(0, 10),
    })
    setFormError('')
    setShowForm(true)
  }

  const handleNewReservation = () => {
    setEditingId(null)
    setFormData({ nom_client: '', chambre_id: '', date_arrivee: '', date_depart: '' })
    setFormError('')
    setShowForm(true)
  }

  const loadReservations = useCallback(() => {
    getReservations()
      .then((data) => {
        setReservations(data)
        setError('')
      })
      .catch((err) => setError(err instanceof Error ? err.message : 'Une erreur est survenue.'))
      .finally(() => setLoading(false))
  }, [])

  const loadChambres = useCallback(() => {
    getChambres()
      .then(setChambres)
      .catch((err) => console.error('Erreur lors du chargement des chambres :', err))
  }, [])

  useEffect(() => {
    loadReservations()
    loadChambres()
  }, [loadReservations, loadChambres])

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setFormError('')

    try {
      const reservationData = {
        nom_client: formData.nom_client,
        chambre_id: Number(formData.chambre_id),
        date_arrivee: formData.date_arrivee,
        date_depart: formData.date_depart,
      }

      if (editingId !== null) {
        await updateReservation(editingId, reservationData)
      } else {
        await createReservation(reservationData)
      }

      setFormData({ nom_client: '', chambre_id: '', date_arrivee: '', date_depart: '' })
      setEditingId(null)
      setShowForm(false)
      loadReservations()
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Impossible d'enregistrer la réservation.")
    }
  }

  const handleStatus = async (id: number, statut: 'confirmee' | 'annulee') => {
    setError('')
    try {
      await updateReservationStatus(id, statut)
      loadReservations()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Action impossible')
    }
  }

  const handleDelete = async (id: number) => {
    if (!window.confirm('Supprimer cette réservation ?')) return
    setError('')
    try {
      await deleteReservation(id)
      loadReservations()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Suppression impossible')
    }
  }

  const handleRefresh = () => {
    setLoading(true)
    setError('')
    loadReservations()
  }

  const closeForm = () => {
    setShowForm(false)
    setEditingId(null)
    setFormData({ nom_client: '', chambre_id: '', date_arrivee: '', date_depart: '' })
    setFormError('')
  }

  const formatDate = (date: string) => new Date(date).toLocaleDateString('fr-FR')

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Administration"
        title="Gestion des réservations"
        description="Consultez les séjours, modifiez les réservations et gérez leur statut."
        actions={
          <>
            <ActionButton icon={Plus} label="Nouvelle réservation" variant="primary" onClick={handleNewReservation} />
            <button onClick={handleRefresh} disabled={loading} className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 text-sm font-medium text-slate-600 dark:text-slate-300 transition-colors hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-50">
              <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
              {loading ? 'Actualisation...' : 'Actualiser'}
            </button>
          </>
        }
      />

      {error && <div className="alert alert-error rounded-2xl">{error}</div>}

      {showForm && (
        <section className="rounded-[1.25rem] border border-base-300 bg-base-100 shadow-lg p-5 sm:p-6">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">{editingId !== null ? 'Modifier la réservation' : 'Nouvelle réservation'}</h2>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Les dates sont au format natif du navigateur.</p>
            </div>
            <ActionButton icon={X} label="Fermer le formulaire" iconOnly variant="ghost" onClick={closeForm} />
          </div>

          {formError && <div className="alert alert-error mb-5 rounded-2xl">{formError}</div>}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <label className="form-control">
                <span className="label-text mb-2 font-medium text-slate-600 dark:text-slate-300">Nom du client</span>
                <input type="text" name="nom_client" value={formData.nom_client} onChange={handleInputChange} placeholder="Ex : Kossi Mensah" className="input input-bordered w-full rounded-xl" required />
              </label>
              <label className="form-control">
                <span className="label-text mb-2 font-medium text-slate-600 dark:text-slate-300">Chambre</span>
                <select name="chambre_id" value={formData.chambre_id} onChange={handleInputChange} className="select select-bordered w-full rounded-xl" required disabled={chambres.length === 0}>
                  <option value="" disabled>Sélectionner une chambre</option>
                  {chambres.map((chambre) => <option key={chambre.id} value={chambre.id}>Chambre {chambre.numero}</option>)}
                </select>
              </label>
              <label className="form-control">
                <span className="label-text mb-2 font-medium text-slate-600 dark:text-slate-300">Date d’arrivée</span>
                <input type="date" name="date_arrivee" value={formData.date_arrivee} onChange={handleInputChange} className="input input-bordered w-full rounded-xl" required />
              </label>
              <label className="form-control">
                <span className="label-text mb-2 font-medium text-slate-600 dark:text-slate-300">Date de départ</span>
                <input type="date" name="date_depart" min={formData.date_arrivee} value={formData.date_depart} onChange={handleInputChange} className="input input-bordered w-full rounded-xl" required />
              </label>
            </div>
            <div className="flex justify-end gap-3 border-t border-slate-100 dark:border-slate-800 pt-5">
              <button type="button" onClick={closeForm} className="inline-flex h-11 items-center rounded-xl bg-slate-100 dark:bg-slate-800 px-5 text-sm font-semibold text-slate-600 dark:text-slate-300 transition-colors hover:bg-slate-200 dark:hover:bg-slate-700">Annuler</button>
              <button type="submit" className="inline-flex h-11 items-center rounded-xl bg-blue-600 dark:bg-blue-500 px-5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 dark:hover:bg-blue-400">
                {editingId !== null ? 'Enregistrer les modifications' : 'Enregistrer'}
              </button>
            </div>
          </form>
        </section>
      )}

      {loading && <p className="text-sm text-slate-500 dark:text-slate-400">Chargement des réservations...</p>}

      {!loading && !error && (
        <section className="rounded-[1.25rem] border border-base-300 bg-base-100 shadow-lg overflow-hidden">
          {reservations.length === 0 ? (
            <EmptyState
              icon={CalendarCheck}
              title="Aucune réservation"
              description="Créez une première réservation pour la voir apparaître dans ce tableau."
              action={<ActionButton icon={Plus} label="Nouvelle réservation" variant="primary" onClick={handleNewReservation} />}
            />
          ) : (
            <div className="overflow-x-auto">
              <table className="table">
                <thead className="bg-slate-50/80 dark:bg-slate-800/80 text-xs uppercase tracking-wide text-slate-400">
                  <tr><th>ID</th><th>Client</th><th>Chambre</th><th>Séjour</th><th>Statut</th><th className="text-right">Actions</th></tr>
                </thead>
                <tbody>
                  {reservations.map((reservation) => (
                    <tr key={reservation.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/70">
                      <td className="text-slate-400">{reservation.id}</td>
                      <td className="font-medium text-slate-800 dark:text-slate-200">{reservation.nom_client}</td>
                      <td><span className="rounded-lg bg-slate-100 dark:bg-slate-800 px-2.5 py-1 text-xs font-semibold text-slate-600 dark:text-slate-300">#{reservation.numero_chambre}</span></td>
                      <td><p className="text-sm text-slate-600 dark:text-slate-300">{formatDate(reservation.date_arrivee)}</p><p className="text-xs text-slate-400">au {formatDate(reservation.date_depart)}</p></td>
                      <td><StatusBadge status={reservation.statut} /></td>
                      <td>
                        <div className="flex justify-end gap-2">
                          <ActionButton icon={Pencil} label={`Modifier la réservation ${reservation.id}`} iconOnly onClick={() => handleEdit(reservation)} disabled={reservation.statut === 'annulee'} />
                          <ActionButton
                            icon={reservation.statut === 'confirmee' ? Ban : RotateCcw}
                            label={reservation.statut === 'confirmee' ? `Annuler la réservation ${reservation.id}` : `Réactiver la réservation ${reservation.id}`}
                            iconOnly
                            variant={reservation.statut === 'confirmee' ? 'danger' : 'secondary'}
                            onClick={() => handleStatus(reservation.id, reservation.statut === 'confirmee' ? 'annulee' : 'confirmee')}
                          />
                          <ActionButton icon={Trash2} label={`Supprimer la réservation ${reservation.id}`} iconOnly variant="danger" onClick={() => handleDelete(reservation.id)} />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      )}
    </div>
  )
}

export default ReservationsPage
