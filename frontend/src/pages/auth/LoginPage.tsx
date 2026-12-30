import { ArrowRight, BedDouble, LockKeyhole, Mail } from 'lucide-react'
import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useNavigate } from 'react-router'
import { useAuth } from '../../hooks/useAuth'
import AuthField from '../../components/auth/AuthField'

function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      const user = await login(email, password)
      navigate(user.role === 'admin' ? '/admin' : '/client/chambres')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Connexion impossible')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f5f5f7] dark:bg-slate-950 p-4 sm:p-6">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-[2rem] bg-white dark:bg-slate-900 shadow-2xl lg:grid-cols-2">
        <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-blue-950 hidden flex-col justify-between p-10 text-white lg:flex">
          <div className="flex items-center gap-3"><span className="rounded-2xl bg-white/15 p-3"><BedDouble size={24} /></span><span className="text-xl font-bold">RECLA</span></div>
          <div><p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-200">Espace client</p><h2 className="mt-4 text-4xl font-bold leading-tight">Heureux de vous revoir.</h2><p className="mt-4 max-w-sm leading-7 text-blue-100/75">Connectez-vous pour accéder à vos réservations et préparer votre prochain séjour.</p></div>
          <p className="text-xs text-blue-200/70">Vos réservations restent protégées côté serveur.</p>
        </div>

        <div className="p-6 sm:p-10">
          <Link to="/" className="text-sm font-medium text-slate-400 transition-colors hover:text-blue-600 dark:hover:text-blue-400">← Retour à l’accueil</Link>
          <div className="mt-8"><p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-600 dark:text-blue-400">Connexion client</p><h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 dark:text-slate-100">Bienvenue</h1><p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Accédez à votre espace client.</p></div>

          <form onSubmit={handleSubmit} className="mt-8 space-y-6">
            {error && <div className="alert alert-error rounded-2xl">{error}</div>}
            <div className="space-y-5">
              <AuthField label="Email" type="email" value={email} onChange={setEmail} placeholder="vous@exemple.com" icon={Mail} autoComplete="email" required />
              <AuthField label="Mot de passe" type="password" value={password} onChange={setPassword} placeholder="Votre mot de passe" icon={LockKeyhole} autoComplete="current-password" required />
            </div>
            <div className="pt-2">
              <button className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#007aff] text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition-colors hover:bg-[#0071eb] disabled:opacity-50" disabled={submitting}>{submitting ? 'Connexion...' : 'Se connecter'}<ArrowRight size={17} /></button>
            </div>
          </form>
          <p className="mt-6 text-center text-sm text-slate-500 dark:text-slate-400">Pas encore de compte ? <Link to="/inscription" className="font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300">Créer un compte</Link></p>
        </div>
      </div>
    </main>
  )
}

export default LoginPage
