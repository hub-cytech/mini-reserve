import { Pencil, RefreshCw, Trash2, Users } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { deleteClient, getClients, updateClient } from '../../services/clientsService'
import type { Client } from '../../types/client'
import PageHeader from '../../components/ui/PageHeader'
import ActionButton from '../../components/ui/ActionButton'
import EmptyState from '../../components/ui/EmptyState'

function ClientsPage() {
  const [clients, setClients] = useState<Client[]>([])
  const [editingId, setEditingId] = useState<number | null>(null)
  const [form, setForm] = useState({ nom: '', email: '', telephone: '', adresse: '' })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  const loadClients = useCallback(() => {
    getClients()
      .then((data) => { setClients(data); setError('') })
      .catch((err) => setError(err instanceof Error ? err.message : 'Erreur de chargement'))
      .finally(() => setLoading(false))
  }, [])

  useEffect(() => { loadClients() }, [loadClients])

  const handleEdit = (client: Client) => {
    setEditingId(client.id)
    setForm({ nom: client.nom, email: client.email, telephone: client.telephone || '', adresse: client.adresse || '' })
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!editingId) return
    try {
      const data = await updateClient(editingId, form)
      setMessage(data.message)
      setEditingId(null)
      loadClients()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Modification impossible')
    }
  }

  const handleDelete = async (id: number) => {
    if (!window.confirm('Supprimer ce client ?')) return
    try {
      const data = await deleteClient(id)
      setMessage(data.message)
      loadClients()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Suppression impossible')
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Administration" title="Gestion des clients" description="Consultez les comptes clients et leurs informations." actions={<ActionButton icon={RefreshCw} label="Actualiser" onClick={loadClients} />} />
      {error && <div className="alert alert-error rounded-2xl">{error}</div>}
      {message && <div className="alert alert-success rounded-2xl">{message}</div>}

      {editingId && (
        <form onSubmit={handleSubmit} className="app-surface grid grid-cols-1 gap-4 p-5 sm:p-6 md:grid-cols-2">
          <label className="form-control"><span className="label-text mb-2 font-medium text-slate-600">Nom</span><input aria-label="Nom" value={form.nom} onChange={(event) => setForm({ ...form, nom: event.target.value })} className="input input-bordered rounded-xl" required /></label>
          <label className="form-control"><span className="label-text mb-2 font-medium text-slate-600">Email</span><input aria-label="Email" type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} className="input input-bordered rounded-xl" required /></label>
          <label className="form-control"><span className="label-text mb-2 font-medium text-slate-600">Téléphone</span><input aria-label="Téléphone" value={form.telephone} onChange={(event) => setForm({ ...form, telephone: event.target.value })} className="input input-bordered rounded-xl" /></label>
          <label className="form-control"><span className="label-text mb-2 font-medium text-slate-600">Adresse</span><input aria-label="Adresse" value={form.adresse} onChange={(event) => setForm({ ...form, adresse: event.target.value })} className="input input-bordered rounded-xl" /></label>
          <div className="flex gap-3 md:col-span-2"><button className="inline-flex h-11 items-center rounded-xl bg-blue-600 px-5 text-sm font-semibold text-white hover:bg-blue-700">Enregistrer</button><button type="button" onClick={() => setEditingId(null)} className="inline-flex h-11 items-center rounded-xl bg-slate-100 px-5 text-sm font-semibold text-slate-600 hover:bg-slate-200">Annuler</button></div>
        </form>
      )}

      {loading && <p className="text-sm text-slate-500">Chargement...</p>}
      <section className="app-surface overflow-hidden">
        {clients.length === 0 ? <EmptyState icon={Users} title="Aucun client" description="Les comptes clients apparaîtront ici." /> : (
          <div className="overflow-x-auto"><table className="table"><thead className="bg-slate-50/80 text-xs uppercase tracking-wide text-slate-400"><tr><th>Client</th><th>Contact</th><th>Réservations</th><th className="text-right">Actions</th></tr></thead><tbody>{clients.map((client) => <tr key={client.id} className="hover:bg-slate-50/70"><td><p className="font-semibold text-slate-800">{client.nom}</p><p className="text-xs text-slate-400">{client.adresse || 'Adresse non renseignée'}</p></td><td><p className="text-sm text-slate-600">{client.email}</p><p className="text-xs text-slate-400">{client.telephone || 'Téléphone non renseigné'}</p></td><td><span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">{client.nombre_reservations}</span></td><td><div className="flex justify-end gap-2"><ActionButton icon={Pencil} label={`Modifier ${client.nom}`} iconOnly onClick={() => handleEdit(client)} /><ActionButton icon={Trash2} label={`Supprimer ${client.nom}`} iconOnly variant="danger" onClick={() => handleDelete(client.id)} /></div></td></tr>)}</tbody></table></div>
        )}
      </section>
    </div>
  )
}

export default ClientsPage
