import { BedDouble, CalendarCheck } from 'lucide-react'
import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate } from 'react-router'
import { useAuth } from '../../hooks/useAuth'
import { getChambres } from '../../services/chambresService'
import { getAssetUrl } from '../../services/api'
import { createReservation } from '../../services/reservationsService'
import type { Chambre } from '../../types/chambre'
import PageHeader from '../../components/ui/PageHeader'

function ClientRoomsPage() {
  const [chambres, setChambres] = useState<Chambre[]>([])
  const [selectedChambre, setSelectedChambre] = useState('')
  const [dateArrivee, setDateArrivee] = useState('')
  const [dateDepart, setDateDepart] = useState('')
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const { user } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    getChambres()
      .then(setChambres)
      .catch((err) => setError(err instanceof Error ? err.message : 'Erreur de chargement'))
      .finally(() => setLoading(false))
  }, [])

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')
    setSuccess('')
    setSubmitting(true)

    try {
      if (!user) throw new Error('Session expirée')
      await createReservation({ nom_client: user.nom, chambre_id: Number(selectedChambre), date_arrivee: dateArrivee, date_depart: dateDepart })
      setSuccess('Réservation créée avec succès')
      setSelectedChambre('')
      setDateArrivee('')
      setDateDepart('')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Réservation impossible')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="space-y-8">
      <PageHeader eyebrow="Espace client" title="Choisir une chambre" description="Sélectionnez votre chambre et vos dates de séjour." />

      {error && <div className="alert alert-error rounded-2xl">{error}</div>}
      {success && <div className="alert alert-success rounded-2xl"><span>{success}</span><button onClick={() => navigate('/client/reservations')} className="btn btn-sm ml-auto">Voir mes réservations</button></div>}

      {loading && <p className="text-sm text-slate-500 dark:text-slate-400">Chargement des chambres...</p>}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {chambres.map((chambre) => {
          const selected = selectedChambre === String(chambre.id)
          return (
            <article key={chambre.id} className={`rounded-[1.25rem] border border-base-300 bg-base-100 shadow-lg transition-all duration-200 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl p-5 ${selected ? 'ring-2 ring-blue-600 dark:ring-blue-400' : ''}`}>
              {chambre.image_url && (
                <img src={getAssetUrl(chambre.image_url)} alt={`Chambre ${chambre.numero}`} loading="lazy" className="mb-5 h-44 w-full rounded-2xl object-cover" />
              )}
              <div className="flex items-center justify-between">
                <div className="rounded-2xl bg-blue-50 dark:bg-blue-950/50 p-3 text-blue-600 dark:text-blue-400"><BedDouble size={21} /></div>
                {selected && <span className="rounded-full bg-blue-600 dark:bg-blue-500 px-3 py-1 text-xs font-semibold text-white">Sélectionnée</span>}
              </div>
              <h2 className="mt-5 text-lg font-semibold text-slate-900 dark:text-slate-100">Chambre {chambre.numero}</h2>
              <p className="mt-2 text-blue-600 dark:text-blue-400 font-bold">{Number(chambre.prix).toLocaleString('fr-FR')} <span className="text-xs font-medium text-slate-400">FCFA / nuit</span></p>
              <button onClick={() => setSelectedChambre(String(chambre.id))} className={`mt-5 inline-flex h-10 w-full items-center justify-center rounded-xl text-sm font-semibold transition-colors ${selected ? 'bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300' : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700'}`}>{selected ? 'Chambre choisie' : 'Sélectionner'}</button>
            </article>
          )
        })}
      </div>

      <form onSubmit={handleSubmit} className="rounded-[1.25rem] border border-base-300 bg-base-100 shadow-lg max-w-3xl p-5 sm:p-6">
        <div className="mb-5 flex items-center gap-3"><div className="rounded-2xl bg-blue-50 dark:bg-blue-950/50 p-3 text-blue-600 dark:text-blue-400"><CalendarCheck size={20} /></div><div><h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Votre réservation</h2><p className="text-sm text-slate-500 dark:text-slate-400">Finalisez les détails du séjour.</p></div></div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <label className="form-control sm:col-span-1"><span className="label-text mb-2 font-medium text-slate-600 dark:text-slate-300">Chambre</span><select value={selectedChambre} onChange={(event) => setSelectedChambre(event.target.value)} className="select select-bordered w-full rounded-xl" required><option value="" disabled>Sélectionner</option>{chambres.map((chambre) => <option key={chambre.id} value={chambre.id}>Chambre {chambre.numero}</option>)}</select></label>
          <label className="form-control"><span className="label-text mb-2 font-medium text-slate-600 dark:text-slate-300">Arrivée</span><input type="date" value={dateArrivee} onChange={(event) => setDateArrivee(event.target.value)} className="input input-bordered w-full rounded-xl" required /></label>
          <label className="form-control"><span className="label-text mb-2 font-medium text-slate-600 dark:text-slate-300">Départ</span><input type="date" min={dateArrivee} value={dateDepart} onChange={(event) => setDateDepart(event.target.value)} className="input input-bordered w-full rounded-xl" required /></label>
        </div>
        <button className="mt-5 inline-flex h-11 items-center rounded-xl bg-blue-600 dark:bg-blue-500 px-5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 dark:hover:bg-blue-400 disabled:opacity-50" disabled={submitting || !selectedChambre}>{submitting ? 'Enregistrement...' : 'Confirmer la réservation'}</button>
      </form>
    </div>
  )
}

export default ClientRoomsPage
