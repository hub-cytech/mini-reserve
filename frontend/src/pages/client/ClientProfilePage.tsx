import { UserCircle } from 'lucide-react'
import { useState } from 'react'
import type { FormEvent } from 'react'
import { useAuth } from '../../hooks/useAuth'
import { updateProfile } from '../../services/authService'
import PageHeader from '../../components/ui/PageHeader'

function ClientProfilePage() {
  const { user, updateUser } = useAuth()
  const [nom, setNom] = useState(user?.nom || '')
  const [email, setEmail] = useState(user?.email || '')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setMessage('')
    setError('')
    try {
      const data = await updateProfile(nom, email)
      updateUser(data.user)
      setMessage(data.message)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Modification impossible')
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Mon compte" title="Mon profil" description="Consultez et modifiez vos informations personnelles." />
      <form onSubmit={handleSubmit} className="rounded-[1.25rem] border border-base-300 bg-base-100 shadow-lg max-w-2xl p-5 sm:p-6">
        <div className="mb-6 flex items-center gap-3"><div className="rounded-2xl bg-blue-50 dark:bg-blue-950/50 p-3 text-blue-600 dark:text-blue-400"><UserCircle size={22} /></div><div><h2 className="font-semibold text-slate-900 dark:text-slate-100">Informations personnelles</h2><p className="text-sm text-slate-500 dark:text-slate-400">Ces informations sont liées à votre compte.</p></div></div>
        {message && <div className="alert alert-success mb-4 rounded-2xl">{message}</div>}
        {error && <div className="alert alert-error mb-4 rounded-2xl">{error}</div>}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="form-control"><span className="label-text mb-2 font-medium text-slate-600 dark:text-slate-300">Nom</span><input value={nom} onChange={(event) => setNom(event.target.value)} className="input input-bordered w-full rounded-xl" required /></label>
          <label className="form-control"><span className="label-text mb-2 font-medium text-slate-600 dark:text-slate-300">Email</span><input type="email" value={email} onChange={(event) => setEmail(event.target.value)} className="input input-bordered w-full rounded-xl" required /></label>
        </div>
        <button className="mt-5 inline-flex h-11 items-center rounded-xl bg-blue-600 dark:bg-blue-500 px-5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 dark:hover:bg-blue-400">Enregistrer les modifications</button>
      </form>
    </div>
  )
}

export default ClientProfilePage
