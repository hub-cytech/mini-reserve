import { BedDouble, Pencil, Plus, Trash2, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { getChambres, createChambre, updateChambre, deleteChambre } from '../../services/chambresService'
import { getAssetUrl } from '../../services/api'
import { uploadImage } from '../../services/uploadService'
import type { Chambre } from '../../types/chambre'
import PageHeader from '../../components/ui/PageHeader'
import ActionButton from '../../components/ui/ActionButton'
import EmptyState from '../../components/ui/EmptyState'

function RoomsPage() {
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
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState('')
  const [imageUrl, setImageUrl] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)
  const imageInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getChambres()
        setChambres(data)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Une erreur est survenue')
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  useEffect(() => {
    return () => {
      if (imagePreview.startsWith('blob:')) {
        URL.revokeObjectURL(imagePreview)
      }
    }
  }, [imagePreview])

  const resetImage = () => {
    setImageFile(null)
    setImagePreview('')
    setImageUrl(null)
    if (imageInputRef.current) imageInputRef.current.value = ''
  }

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] ?? null
    setImageFile(file)
    setImagePreview(file ? URL.createObjectURL(file) : getAssetUrl(imageUrl))
  }

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    setError('')
    setSuccess('')
    setSaving(true)

    try {
      let nextImageUrl = imageUrl
      if (imageFile) {
        const uploaded = await uploadImage(imageFile)
        nextImageUrl = uploaded.url
      }
      const data = await createChambre(numero, Number(prix), nextImageUrl)
      setSuccess(data.message)
      setNumero('')
      setPrix('')
      resetImage()
      setChambres(await getChambres())
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Une erreur est survenue')
    } finally {
      setSaving(false)
    }
  }

  const handleEditClick = (chambre: Chambre) => {
    resetImage()
    setEditingId(chambre.id)
    setEditNumero(chambre.numero)
    setEditPrix(chambre.prix)
    setImageUrl(chambre.image_url ?? null)
    setImagePreview(getAssetUrl(chambre.image_url))
    setShowForm(false)
  }

  const handleUpdate = async (event: React.FormEvent) => {
    event.preventDefault()
    setError('')
    setSuccess('')
    setSaving(true)

    try {
      if (editingId === null) return
      let nextImageUrl = imageUrl
      if (imageFile) {
        const uploaded = await uploadImage(imageFile)
        nextImageUrl = uploaded.url
      }
      const data = await updateChambre(editingId, editNumero, Number(editPrix), nextImageUrl)
      setSuccess(data.message)
      setEditingId(null)
      setEditNumero('')
      setEditPrix('')
      resetImage()
      setChambres(await getChambres())
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Une erreur est survenue')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id: number) => {
    if (!window.confirm('Voulez-vous vraiment supprimer cette chambre ?')) return
    setError('')
    setSuccess('')

    try {
      const data = await deleteChambre(id)
      setSuccess(data.message)
      setChambres(await getChambres())
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Une erreur est survenue')
    }
  }

  const handleToggleCreate = () => {
    if (editingId !== null) {
      setEditingId(null)
      setEditNumero('')
      setEditPrix('')
    }
    resetImage()
    setShowForm(!showForm)
  }

  const closeForm = () => {
    resetImage()
    if (editingId !== null) {
      setEditingId(null)
      setEditNumero('')
      setEditPrix('')
    } else {
      setShowForm(false)
      setNumero('')
      setPrix('')
    }
  }

  const isEditing = editingId !== null
  const formNumero = isEditing ? editNumero : numero
  const formPrix = isEditing ? editPrix : prix
  const setFormNumero = isEditing ? setEditNumero : setNumero
  const setFormPrix = isEditing ? setEditPrix : setPrix

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Administration"
        title="Gestion des chambres"
        description=" Consultez les chambres, leurs tarifs et leurs actions de gestion."
        actions={
          <ActionButton
            icon={showForm && !isEditing ? X : Plus}
            label={showForm && !isEditing ? 'Fermer le formulaire' : 'Nouvelle chambre'}
            onClick={handleToggleCreate}
            variant="primary"
          />
        }
      />

      {error && <div className="alert alert-error rounded-2xl">{error}</div>}
      {success && <div className="alert alert-success rounded-2xl">{success}</div>}

      {(showForm || isEditing) && (
        <section className="rounded-[1.25rem] border border-base-300 bg-base-100 shadow-lg p-5 sm:p-6">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">{isEditing ? 'Modifier la chambre' : 'Nouvelle chambre'}</h2>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Renseignez le numéro et le prix par nuit.</p>
            </div>
            <ActionButton icon={X} label="Fermer" iconOnly variant="ghost" onClick={closeForm} />
          </div>

          <form onSubmit={isEditing ? handleUpdate : handleSubmit} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="form-control">
              <span className="label-text mb-2 font-medium text-slate-600 dark:text-slate-300">Numéro de chambre</span>
              <input type="text" value={formNumero} onChange={(event) => setFormNumero(event.target.value)} placeholder="Ex : 109" className="input input-bordered w-full rounded-xl" required />
            </label>
            <label className="form-control">
              <span className="label-text mb-2 font-medium text-slate-600 dark:text-slate-300">Prix par nuit (FCFA)</span>
              <input type="number" min="1" value={formPrix} onChange={(event) => setFormPrix(event.target.value)} placeholder="Ex : 28000" className="input input-bordered w-full rounded-xl" required />
            </label>
            <label className="form-control sm:col-span-2">
              <span className="label-text mb-2 font-medium text-slate-600 dark:text-slate-300">Photo de la chambre (facultatif)</span>
              <input
                ref={imageInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif"
                onChange={handleImageChange}
                className="file-input file-input-bordered w-full rounded-xl"
              />
              <span className="mt-2 text-xs text-slate-400">JPG, PNG, WebP ou GIF · 5 Mo maximum</span>
            </label>
            {imagePreview && (
              <div className="sm:col-span-2">
                <img src={imagePreview} alt="Aperçu de la chambre" className="h-48 w-full rounded-2xl object-cover" />
              </div>
            )}
            <div className="flex gap-3 sm:col-span-2">
              <button type="submit" disabled={saving} className="inline-flex h-11 flex-1 items-center justify-center rounded-xl bg-blue-600 dark:bg-blue-500 px-5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 dark:hover:bg-blue-400 disabled:opacity-50">
                {saving ? 'Enregistrement...' : isEditing ? 'Enregistrer les modifications' : 'Ajouter la chambre'}
              </button>
              <button type="button" onClick={closeForm} className="inline-flex h-11 items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800 px-5 text-sm font-semibold text-slate-600 dark:text-slate-300 transition-colors hover:bg-slate-200 dark:hover:bg-slate-700">Annuler</button>
            </div>
          </form>
        </section>
      )}

      {loading && <p className="text-sm text-slate-500 dark:text-slate-400">Chargement des chambres...</p>}

      {!loading && (
        <section className="rounded-[1.25rem] border border-base-300 bg-base-100 shadow-lg overflow-hidden">
          {chambres.length === 0 ? (
            <EmptyState
              icon={BedDouble}
              title="Aucune chambre enregistrée"
              description="Ajoutez votre première chambre pour commencer la gestion de l’hôtel."
              action={<ActionButton icon={Plus} label="Ajouter une chambre" variant="primary" onClick={handleToggleCreate} />}
            />
          ) : (
            <div className="overflow-x-auto">
              <table className="table">
                <thead className="bg-slate-50/80 dark:bg-slate-800/80 text-xs uppercase tracking-wide text-slate-400">
                  <tr><th>ID</th><th>Chambres</th><th>Prix par nuit</th><th className="text-right">Actions</th></tr>
                </thead>
                <tbody>
                  {chambres.map((chambre) => (
                    <tr key={chambre.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/70">
                      <td className="text-slate-400">{chambre.id}</td>
                      <td><div className="flex items-center gap-3"><span className="rounded-xl bg-blue-50 dark:bg-blue-950/50 p-2 text-blue-600 dark:text-blue-400"><BedDouble size={17} /></span><span className="font-semibold text-slate-800 dark:text-slate-200">Chambre {chambre.numero}</span></div></td>
                      <td className="font-semibold text-slate-700 dark:text-slate-200">{Number(chambre.prix).toLocaleString('fr-FR')} FCFA</td>
                      <td><div className="flex justify-end gap-2"><ActionButton icon={Pencil} label={`Modifier la chambre ${chambre.numero}`} iconOnly onClick={() => handleEditClick(chambre)} /><ActionButton icon={Trash2} label={`Supprimer la chambre ${chambre.numero}`} iconOnly variant="danger" onClick={() => handleDelete(chambre.id)} /></div></td>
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

export default RoomsPage
