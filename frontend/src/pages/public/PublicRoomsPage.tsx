import { BedDouble } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { getChambres } from '../../services/chambresService'
import { getAssetUrl } from '../../services/api'
import type { Chambre } from '../../types/chambre'
import PageHeader from '../../components/ui/PageHeader'
import EmptyState from '../../components/ui/EmptyState'

function PublicRoomsPage() {
  const [chambres, setChambres] = useState<Chambre[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    getChambres()
      .then(setChambres)
      .catch((err) => setError(err instanceof Error ? err.message : 'Erreur de chargement'))
      .finally(() => setLoading(false))
  }, [])

  return (
    <main className="min-h-screen">
      <div className="mx-auto max-w-7xl p-4 py-8 sm:p-6 lg:p-8">
        <PageHeader
          eyebrow="Notre hôtel"
          title="Nos chambres"
          description="Retrouvez nos chambres et leurs tarifs pour préparer votre séjour."
          actions={<Link to="/" className="inline-flex h-10 items-center rounded-xl border border-slate-200 bg-white px-4 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50">Retour à l’accueil</Link>}
        />

        {error && <div className="alert alert-error mt-6 rounded-2xl">{error}</div>}
        {loading && <p className="mt-6 text-sm text-slate-500">Chargement des chambres...</p>}

        {!loading && chambres.length === 0 ? (
          <div className="app-surface mt-6"><EmptyState icon={BedDouble} title="Aucune chambre disponible" description="Les chambres seront bientôt présentées ici." /></div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {chambres.map((chambre) => (
              <article key={chambre.id} className="app-surface card-hover p-6">
                {chambre.image_url && (
                  <img src={getAssetUrl(chambre.image_url)} alt={`Chambre ${chambre.numero}`} loading="lazy" className="mb-5 h-48 w-full rounded-2xl object-cover" />
                )}
                <div className="flex items-start justify-between">
                  <div className="rounded-2xl bg-blue-50 p-3 text-blue-600"><BedDouble size={22} /></div>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-500">Chambre {chambre.numero}</span>
                </div>
                <h2 className="mt-5 text-xl font-semibold text-slate-900">Chambre {chambre.numero}</h2>
                <p className="mt-2 text-sm leading-6 text-slate-500">Un espace pensé pour passer une nuit agréable.</p>
                <p className="mt-5 text-xl font-bold text-blue-600">{Number(chambre.prix).toLocaleString('fr-FR')} <span className="text-sm font-medium text-slate-400">FCFA / nuit</span></p>
                <Link to="/connexion" className="mt-6 inline-flex h-11 w-full items-center justify-center rounded-xl bg-blue-600 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 backdrop-blur-sm transition-all hover:bg-[#007aff] hover:shadow-blue-600/30">Réserver cette chambre</Link>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}

export default PublicRoomsPage
