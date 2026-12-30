import { Pencil, Plus, Trash2, Utensils } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import { createRestaurantItem, deleteRestaurantItem, getRestaurantItems, updateRestaurantItem } from '../../services/restaurantService'
import { getAssetUrl } from '../../services/api'
import { uploadImage } from '../../services/uploadService'
import type { RestaurantItem } from '../../types/restaurant'
import PageHeader from '../../components/ui/PageHeader'
import ActionButton from '../../components/ui/ActionButton'
import EmptyState from '../../components/ui/EmptyState'

const emptyForm = { nom: '', description: '', prix: '', disponible: true }

function RestaurantAdminPage() {
  const [items, setItems] = useState<RestaurantItem[]>([])
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState('')
  const [imageUrl, setImageUrl] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)
  const imageInputRef = useRef<HTMLInputElement>(null)

  const loadItems = useCallback(() => {
    getRestaurantItems()
      .then((data) => { setItems(data); setError('') })
      .catch((err) => setError(err instanceof Error ? err.message : 'Erreur de chargement'))
      .finally(() => setLoading(false))
  }, [])

  useEffect(() => { loadItems() }, [loadItems])

  useEffect(() => {
    return () => {
      if (imagePreview.startsWith('blob:')) {
        URL.revokeObjectURL(imagePreview)
      }
    }
  }, [imagePreview])

  const resetForm = () => {
    setForm(emptyForm)
    setEditingId(null)
    setImageFile(null)
    setImagePreview('')
    setImageUrl(null)
    if (imageInputRef.current) imageInputRef.current.value = ''
  }

  const handleImageChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] ?? null
    setImageFile(file)
    setImagePreview(file ? URL.createObjectURL(file) : getAssetUrl(imageUrl))
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')
    setMessage('')
    setSaving(true)
    try {
      let nextImageUrl = imageUrl
      if (imageFile) {
        const uploaded = await uploadImage(imageFile)
        nextImageUrl = uploaded.url
      }
      const dataToSend = { ...form, prix: Number(form.prix), image_url: nextImageUrl }
      const data = editingId ? await updateRestaurantItem(editingId, dataToSend) : await createRestaurantItem(dataToSend)
      setMessage(data.message)
      resetForm()
      loadItems()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Enregistrement impossible')
    } finally {
      setSaving(false)
    }
  }

  const handleEdit = (item: RestaurantItem) => {
    resetForm()
    setEditingId(item.id)
    setForm({ nom: item.nom, description: item.description || '', prix: String(item.prix), disponible: Boolean(item.disponible) })
    setImageUrl(item.image_url ?? null)
    setImagePreview(getAssetUrl(item.image_url))
  }

  const handleDelete = async (id: number) => {
    if (!window.confirm('Supprimer ce plat ?')) return
    try {
      const data = await deleteRestaurantItem(id)
      setMessage(data.message)
      loadItems()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Suppression impossible')
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Administration" title="Gestion du restaurant" description="Gérez les plats, leurs prix et leur disponibilité." actions={<ActionButton icon={Plus} label={editingId ? 'Annuler la modification' : 'Nouveau plat'} variant={editingId ? 'secondary' : 'primary'} onClick={resetForm} />} />
      {error && <div className="alert alert-error rounded-2xl">{error}</div>}
      {message && <div className="alert alert-success rounded-2xl">{message}</div>}

      <form onSubmit={handleSubmit} className="rounded-[1.25rem] border border-base-300 bg-base-100 shadow-lg grid grid-cols-1 gap-4 p-5 sm:p-6 md:grid-cols-4">
        <label className="form-control"><span className="label-text mb-2 font-medium text-slate-600 dark:text-slate-300">Nom du plat</span><input aria-label="Nom du plat" placeholder="Ex : Poulet braisé" value={form.nom} onChange={(event) => setForm({ ...form, nom: event.target.value })} className="input input-bordered rounded-xl" required /></label>
        <label className="form-control"><span className="label-text mb-2 font-medium text-slate-600 dark:text-slate-300">Description</span><input aria-label="Description" placeholder="Description" value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} className="input input-bordered rounded-xl" /></label>
        <label className="form-control"><span className="label-text mb-2 font-medium text-slate-600 dark:text-slate-300">Prix (FCFA)</span><input aria-label="Prix" type="number" min="1" placeholder="Ex : 5000" value={form.prix} onChange={(event) => setForm({ ...form, prix: event.target.value })} className="input input-bordered rounded-xl" required /></label>
        <label className="flex items-end gap-2 pb-3 text-sm font-medium text-slate-600 dark:text-slate-300"><input type="checkbox" className="checkbox checkbox-sm" checked={form.disponible} onChange={(event) => setForm({ ...form, disponible: event.target.checked })} /> Disponible</label>
        <label className="form-control md:col-span-2">
          <span className="label-text mb-2 font-medium text-slate-600 dark:text-slate-300">Photo du plat (facultatif)</span>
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
          <div className="md:col-span-4">
            <img src={imagePreview} alt="Aperçu du plat" className="h-48 w-full rounded-2xl object-cover" />
          </div>
        )}
        <div className="flex gap-3 md:col-span-4"><button disabled={saving} className="inline-flex h-11 items-center rounded-xl bg-blue-600 dark:bg-blue-500 px-5 text-sm font-semibold text-white hover:bg-blue-700 dark:hover:bg-blue-400 disabled:opacity-50">{saving ? 'Enregistrement...' : editingId ? 'Enregistrer les modifications' : 'Ajouter le plat'}</button>{editingId && <button type="button" onClick={resetForm} className="inline-flex h-11 items-center rounded-xl bg-slate-100 dark:bg-slate-800 px-5 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700">Annuler</button>}</div>
      </form>

      {loading && <p className="text-sm text-slate-500 dark:text-slate-400">Chargement...</p>}
      <section className="rounded-[1.25rem] border border-base-300 bg-base-100 shadow-lg overflow-hidden">
        {items.length === 0 ? <EmptyState icon={Utensils} title="Aucun plat" description="Ajoutez les premiers éléments du menu du restaurant." /> : (
          <div className="overflow-x-auto"><table className="table"><thead className="bg-slate-50/80 dark:bg-slate-800/80 text-xs uppercase tracking-wide text-slate-400"><tr><th>Plat</th><th>Prix</th><th>Disponible</th><th className="text-right">Actions</th></tr></thead><tbody>{items.map((item) => <tr key={item.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/70"><td><p className="font-semibold text-slate-800 dark:text-slate-200">{item.nom}</p><p className="mt-1 max-w-md text-xs leading-5 text-slate-400">{item.description || 'Aucune description'}</p></td><td className="font-semibold text-slate-700 dark:text-slate-200">{Number(item.prix).toLocaleString('fr-FR')} FCFA</td><td><span className={`rounded-full px-3 py-1 text-xs font-semibold ${item.disponible ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300' : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'}`}>{item.disponible ? 'Oui' : 'Non'}</span></td><td><div className="flex justify-end gap-2"><ActionButton icon={Pencil} label={`Modifier ${item.nom}`} iconOnly onClick={() => handleEdit(item)} /><ActionButton icon={Trash2} label={`Supprimer ${item.nom}`} iconOnly variant="danger" onClick={() => handleDelete(item.id)} /></div></td></tr>)}</tbody></table></div>
        )}
      </section>
    </div>
  )
}

export default RestaurantAdminPage
