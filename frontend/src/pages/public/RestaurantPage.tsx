import { Utensils } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { getRestaurantItems } from '../../services/restaurantService'
import { getAssetUrl } from '../../services/api'
import type { RestaurantItem } from '../../types/restaurant'
import PageHeader from '../../components/ui/PageHeader'
import EmptyState from '../../components/ui/EmptyState'

function RestaurantPage() {
  const [items, setItems] = useState<RestaurantItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    getRestaurantItems()
      .then((data) => setItems(data.filter((item) => Boolean(item.disponible))))
      .catch((err) => setError(err instanceof Error ? err.message : 'Erreur de chargement'))
      .finally(() => setLoading(false))
  }, [])

  return (
    <main className="min-h-screen">
      <div className="mx-auto max-w-7xl p-4 py-8 sm:p-6 lg:p-8">
        <PageHeader
          eyebrow="Sur place"
          title="Notre restaurant"
          description="Découvrez les plats disponibles pendant votre séjour."
          actions={<Link to="/" className="inline-flex h-10 items-center rounded-xl border border-slate-200 bg-white px-4 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50">Retour à l’accueil</Link>}
        />

        {error && <div className="alert alert-error mt-6 rounded-2xl">{error}</div>}
        {loading && <p className="mt-6 text-sm text-slate-500">Chargement du menu...</p>}

        {!loading && items.length === 0 ? (
          <div className="app-surface mt-6"><EmptyState icon={Utensils} title="Menu à venir" description="Aucun plat n’est disponible pour le moment." /></div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => (
              <article key={item.id} className="app-surface card-hover p-6">
                {item.image_url && (
                  <img src={getAssetUrl(item.image_url)} alt={item.nom} loading="lazy" className="mb-5 h-48 w-full rounded-2xl object-cover" />
                )}
                <div className="flex items-start justify-between gap-4">
                  <div className="rounded-2xl bg-amber-50 p-3 text-amber-600"><Utensils size={22} /></div>
                  <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">Disponible</span>
                </div>
                <h2 className="mt-5 text-xl font-semibold text-slate-900">{item.nom}</h2>
                {item.description && <p className="mt-2 text-sm leading-6 text-slate-500">{item.description}</p>}
                <p className="mt-5 text-xl font-bold text-blue-600">{Number(item.prix).toLocaleString('fr-FR')} <span className="text-sm font-medium text-slate-400">FCFA</span></p>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}

export default RestaurantPage
