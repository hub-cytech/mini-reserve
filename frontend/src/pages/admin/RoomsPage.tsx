import { X, Pencil, Trash2 } from 'lucide-react'
import { useEffect, useState } from 'react'
import { getChambres, createChambre, updateChambre, deleteChambre } from '../../services/chambresService'
import type { Chambre } from '../../types/chambre'

function RoomsPage() {
  // États
  const [chambres, setChambres] = useState<Chambre[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [numero, setNumero] = useState('')
  const [prix, setPrix] = useState('')
  const [success, setSuccess] = useState('')
  const [editingId, setEditingId] = useState<number | null>(null)
  const [editNumero, setEditNumero] = useState('')
  const [editPrix, setEditPrix] = useState('')

  // Récupération des chambres
  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getChambres()
        setChambres(data)
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : 'Une erreur est survenue'
        )
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    setError('')
    setSuccess('')

    try {
      const data = await createChambre(numero, Number(prix))

      setSuccess(data.message)

      setNumero('')
      setPrix('')

      const chambresActualisees = await getChambres()
      setChambres(chambresActualisees)
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Une erreur est survenue'
      )
    }
  }
  
  const handleEditClick = (chambre: Chambre) => {
    setEditingId(chambre.id)
    setEditNumero(chambre.numero)
    setEditPrix(chambre.prix)
  }

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault()

    setError('')
    setSuccess('')

    try {
        if (editingId === null) return

        const data = await updateChambre(
        editingId,
        editNumero,
        Number(editPrix),
        )

        setSuccess(data.message)

        setEditingId(null)
        setEditNumero('')
        setEditPrix('')

        const chambresActualisees = await getChambres()
        setChambres(chambresActualisees)
    } catch (err) {
        setError(
        err instanceof Error
            ? err.message
            : 'Une erreur est survenue'
        )
    }
  }

  const handleDelete = async (id: number) => {
    const confirmation = window.confirm(
        'Voulez-vous vraiment supprimer cette chambre ?'
    )

    if (!confirmation) return

    setError('')
    setSuccess('')

    try {
        const data = await deleteChambre(id)

        setSuccess(data.message)

        const chambresActualisees = await getChambres()
        setChambres(chambresActualisees)
    } catch (err) {
        setError(
        err instanceof Error
            ? err.message
            : 'Une erreur est survenue'
        )
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-800">
        Gestion des chambres
      </h1>

      <p className="text-slate-500 mt-2">
        Consultez et gérez les chambres de votre hôtel.
      </p>

      <div className="mt-6">
        <button
          className="btn btn-primary"
          onClick={() => setShowForm(!showForm)}
        >
          Ajouter une chambre
        </button>
      </div>

      {showForm && (
        <div className="card bg-white shadow-sm mt-6 max-w-lg">
          <div className="card-body">
            <h2 className="card-title text-lg">
              Nouvelle chambre
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">

              <div>
                <label className="label">
                  Numéro de chambre
                </label>

                <input
                  type="text"
                  className="input w-full
                   bg-white
                   text-slate-800
                   border border-slate-300
                   placeholder:text-slate-400
                   focus:border-blue-500
                   focus:outline-none"
                  placeholder="Ex : 109"
                  value={numero}
                  onChange={(e) => setNumero(e.target.value)}
                  required
                />
              </div>

              <div>
                <label className="label">
                  Prix par nuit (FCFA)
                </label>

                <input
                  type="number"
                  className="input w-full
                   bg-white
                   text-slate-800
                   border border-slate-300
                   placeholder:text-slate-400
                   focus:border-blue-500
                   focus:outline-none"
                  placeholder="Ex : 28000"
                  value={prix}
                  onChange={(e) => setPrix(e.target.value)}
                  required
                  min="1"
                />
              </div>

              <div className="flex gap-3">
                <button type="submit" className="btn btn-primary flex-1">
                  Enregistrer
                </button>

                <button
                  type="button"
                  className="btn flex-1
                   bg-slate-100
                   text-slate-700
                   border border-slate-200
                   hover:bg-slate-200
                   shadow-none
                   transition-colors"
                  onClick={() => {
                    setShowForm(false)
                    setNumero('')
                    setPrix('')
                  }}
                >
                  Annuler
                </button>
                </div>
            </form>
          </div>
        </div>
      )}

      {editingId !== null && (
        <div className="card bg-white shadow-sm mt-6 max-w-lg">
            <div className="card-body">
              <h2 className="card-title text-lg">
                Modifier la chambre
              </h2>

              <form onSubmit={handleUpdate} className="space-y-4">
                <div>
                  <label className="label">Numéro de chambre</label>
                  <input
                    type="text"
                    className="input w-full bg-white text-slate-800 border border-slate-300"
                    value={editNumero}
                    onChange={(e) => setEditNumero(e.target.value)}
                    required
                  />
                </div>

                <div>
                  <label className="label">Prix par nuit (FCFA)</label>
                  <input
                    type="number"
                    className="input w-full bg-white text-slate-800 border border-slate-300"
                    value={editPrix}
                    onChange={(e) => setEditPrix(e.target.value)}
                    required
                    min="1"
                />
                </div>

                <div className="flex gap-3">
                  <button type="submit" className="btn btn-primary flex-1">
                    Enregistrer
                  </button>

                  <button
                    type="button"
                    className="btn flex-1
                     bg-slate-100
                     text-slate-700
                     border border-slate-200
                     hover:bg-slate-200
                     shadow-none
                     transition-colors"
                    onClick={() => {
                      setEditingId(null)
                      setEditNumero('')
                      setEditPrix('')
                    }}
                  >
                    Annuler
                  </button>
                </div>
              </form>
            </div>
        </div>
      )}

      {loading && (
        <p className="text-sm text-slate-500 mt-6">
          Chargement des chambres...
        </p>
      )}
      {error && (
        <div className="alert alert-error mt-6 flex justify-between">
          <span>{error}</span>

          <button
            type="button"
            className="btn btn-sm btn-circle btn-error shrink-0"
            onClick={() => setError('')}
            aria-label="Fermer le message"
          >
            <X size={18} />
          </button>
        </div>
      )}
      {success && (
        <div className="alert alert-success mt-6">
          {success}
        </div>
      )}

      {!loading && (
        <div className="overflow-x-auto mt-8">
          <table className="table bg-white">
            <thead className="text-slate-600 text-sm uppercase bg-slate-50">
              <tr>
                <th className='font-semibold'>ID</th>
                <th className='font-semibold'>Numéro de chambre</th>
                <th className='font-semibold'>Prix par nuit</th>
                <th className="font-semibold">Actions</th>
              </tr>
            </thead>

            <tbody>
              {chambres.length === 0 ? (
                <tr>
                  <td colSpan={4} className="text-center py-10 text-slate-500">
                    Aucune chambre enregistrée pour le moment.
                  </td>
                </tr>
              ) : (
                chambres.map((chambre) => (
                  <tr key={chambre.id}>
                    <td>{chambre.id}</td>
                    <td>{chambre.numero}</td>
                    <td>
                        {Number(chambre.prix).toLocaleString('fr-FR')} FCFA
                    </td>
                    <td>
                        <div className="flex items-center gap-2">
                        <button
                            type="button"
                            className="btn btn-sm btn-circle
                            shadow-none
                            bg-transparent
                            text-blue-600
                            border-none
                            hover:bg-blue-50"
                            onClick={() => handleEditClick(chambre)}
                            aria-label={`Modifier la chambre ${chambre.numero}`}
                        >
                            <Pencil size={16} />
                        </button>

                        <button
                            type="button"
                            className="btn btn-sm btn-circle
                            shadow-none
                            bg-transparent
                            text-red-600
                            border-none
                            hover:bg-red-50"
                            onClick={() => handleDelete(chambre.id)}
                            aria-label={`Supprimer la chambre ${chambre.numero}`}
                        >
                            <Trash2 size={16} />
                        </button>
                        </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default RoomsPage