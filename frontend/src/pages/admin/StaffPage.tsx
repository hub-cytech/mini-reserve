import { Briefcase, Pencil, Plus, Trash2 } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { createPersonnel, deletePersonnel, getPersonnel, updatePersonnel } from '../../services/personnelService'
import type { Personnel } from '../../types/personnel'
import PageHeader from '../../components/ui/PageHeader'
import ActionButton from '../../components/ui/ActionButton'
import EmptyState from '../../components/ui/EmptyState'

const emptyForm = { nom: '', fonction: '', email: '', actif: true }

function StaffPage() {
  const [personnel, setPersonnel] = useState<Personnel[]>([])
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  const loadPersonnel = useCallback(() => {
    getPersonnel()
      .then((data) => { setPersonnel(data); setError('') })
      .catch((err) => setError(err instanceof Error ? err.message : 'Erreur de chargement'))
      .finally(() => setLoading(false))
  }, [])

  useEffect(() => { loadPersonnel() }, [loadPersonnel])

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')
    setMessage('')
    try {
      const data = editingId ? await updatePersonnel(editingId, form) : await createPersonnel(form)
      setMessage(data.message)
      setForm(emptyForm)
      setEditingId(null)
      loadPersonnel()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Enregistrement impossible')
    }
  }

  const handleEdit = (member: Personnel) => {
    setEditingId(member.id)
    setForm({ nom: member.nom, fonction: member.fonction, email: member.email || '', actif: Boolean(member.actif) })
  }

  const handleDelete = async (id: number) => {
    if (!window.confirm('Supprimer ce membre du personnel ?')) return
    try {
      const data = await deletePersonnel(id)
      setMessage(data.message)
      loadPersonnel()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Suppression impossible')
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Administration" title="Gestion du personnel" description="Gérez les membres de l’équipe et leurs informations." actions={<ActionButton icon={Plus} label={editingId ? 'Annuler la modification' : 'Nouveau membre'} variant={editingId ? 'secondary' : 'primary'} onClick={() => { setEditingId(null); setForm(emptyForm) }} />} />
      {error && <div className="alert alert-error rounded-2xl">{error}</div>}
      {message && <div className="alert alert-success rounded-2xl">{message}</div>}

      <form onSubmit={handleSubmit} className="rounded-[1.25rem] border border-base-300 bg-base-100 shadow-lg grid grid-cols-1 gap-4 p-5 sm:p-6 md:grid-cols-4">
        <label className="form-control"><span className="label-text mb-2 font-medium text-slate-600 dark:text-slate-300">Nom</span><input aria-label="Nom" placeholder="Nom complet" value={form.nom} onChange={(event) => setForm({ ...form, nom: event.target.value })} className="input input-bordered rounded-xl" required /></label>
        <label className="form-control"><span className="label-text mb-2 font-medium text-slate-600 dark:text-slate-300">Fonction</span><input aria-label="Fonction" placeholder="Ex : Réceptionniste" value={form.fonction} onChange={(event) => setForm({ ...form, fonction: event.target.value })} className="input input-bordered rounded-xl" required /></label>
        <label className="form-control"><span className="label-text mb-2 font-medium text-slate-600 dark:text-slate-300">Email</span><input aria-label="Email" type="email" placeholder="Email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} className="input input-bordered rounded-xl" /></label>
        <label className="flex items-end gap-2 pb-3 text-sm font-medium text-slate-600 dark:text-slate-300"><input type="checkbox" className="checkbox checkbox-sm" checked={form.actif} onChange={(event) => setForm({ ...form, actif: event.target.checked })} /> Membre actif</label>
        <div className="flex gap-3 md:col-span-4"><button className="inline-flex h-11 items-center rounded-xl bg-blue-600 dark:bg-blue-500 px-5 text-sm font-semibold text-white hover:bg-blue-700 dark:hover:bg-blue-400">{editingId ? 'Enregistrer les modifications' : 'Ajouter le membre'}</button>{editingId && <button type="button" onClick={() => { setEditingId(null); setForm(emptyForm) }} className="inline-flex h-11 items-center rounded-xl bg-slate-100 dark:bg-slate-800 px-5 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700">Annuler</button>}</div>
      </form>

      {loading && <p className="text-sm text-slate-500 dark:text-slate-400">Chargement...</p>}
      <section className="rounded-[1.25rem] border border-base-300 bg-base-100 shadow-lg overflow-hidden">
        {personnel.length === 0 ? <EmptyState icon={Briefcase} title="Aucun membre du personnel" description="Ajoutez un membre pour composer votre équipe." /> : (
          <div className="overflow-x-auto"><table className="table"><thead className="bg-slate-50/80 dark:bg-slate-800/80 text-xs uppercase tracking-wide text-slate-400"><tr><th>Membre</th><th>Fonction</th><th>Statut</th><th className="text-right">Actions</th></tr></thead><tbody>{personnel.map((member) => <tr key={member.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/70"><td><p className="font-semibold text-slate-800 dark:text-slate-200">{member.nom}</p><p className="text-xs text-slate-400">{member.email || 'Email non renseigné'}</p></td><td className="text-slate-600 dark:text-slate-300">{member.fonction}</td><td><span className={`rounded-full px-3 py-1 text-xs font-semibold ${member.actif ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300' : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'}`}>{member.actif ? 'Actif' : 'Inactif'}</span></td><td><div className="flex justify-end gap-2"><ActionButton icon={Pencil} label={`Modifier ${member.nom}`} iconOnly onClick={() => handleEdit(member)} /><ActionButton icon={Trash2} label={`Supprimer ${member.nom}`} iconOnly variant="danger" onClick={() => handleDelete(member.id)} /></div></td></tr>)}</tbody></table></div>
        )}
      </section>
    </div>
  )
}

export default StaffPage
