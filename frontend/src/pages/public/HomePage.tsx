import { ArrowRight, BedDouble, CalendarCheck, Utensils } from 'lucide-react'
import { Link } from 'react-router'
import heroImage from '../../assets/hero.png'

function HomePage() {
  const features = [
    {
      icon: BedDouble,
      title: 'Chambres confortables',
      description: 'Découvrez nos chambres et leurs tarifs en toute transparence.',
    },
    {
      icon: CalendarCheck,
      title: 'Réservation simple',
      description: 'Choisissez vos dates et créez votre réservation en quelques étapes.',
    },
    {
      icon: Utensils,
      title: 'Restaurant sur place',
      description: 'Retrouvez les plats disponibles et profitez de votre séjour.',
    },
  ]

  return (
    <main className="min-h-screen">
      <nav className="glass-header sticky top-0 z-40">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 sm:px-6">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="rounded-xl bg-blue-600 p-1.5 text-white shadow-lg shadow-blue-600/20">
              <BedDouble size={18} />
            </span>
            <span className="text-base font-bold tracking-tight text-slate-950">RECLA</span>
          </Link>
          <div className="flex items-center gap-2 sm:gap-4">
            <Link to="/chambres" className="nav-glass-link hidden px-2.5 py-1.5 text-sm font-medium text-slate-500 sm:block">Chambres</Link>
            <Link to="/restaurant" className="nav-glass-link hidden px-2.5 py-1.5 text-sm font-medium text-slate-500 sm:block">Restaurant</Link>
            <Link to="/connexion" className="inline-flex h-9 items-center rounded-xl bg-slate-900 px-3.5 text-sm font-semibold text-white transition-colors hover:bg-blue-600">Connexion</Link>
          </div>
        </div>
      </nav>

      <section className="hero-gradient text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:py-24">
          <div>
            <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-medium tracking-wide text-blue-100 backdrop-blur">
              Hôtel & restaurant · RECLA
            </span>
            <h1 className="text-balance mt-6 text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              Votre séjour,<br /><span className="text-blue-200">simplement.</span>
            </h1>
            <p className="mt-6 max-w-lg text-base leading-7 text-blue-100/80 sm:text-lg">
              Découvrez nos chambres, choisissez vos dates et profitez d’une expérience hôtelière claire et agréable.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/chambres" className="inline-flex h-12 items-center gap-2 rounded-xl bg-white px-5 text-sm font-semibold text-slate-900 shadow-xl transition-transform hover:-translate-y-0.5">
                Découvrir les chambres <ArrowRight size={17} />
              </Link>
              <Link to="/inscription" className="inline-flex h-12 items-center rounded-xl border border-white/25 bg-white/10 px-5 text-sm font-semibold text-white shadow-lg shadow-slate-950/10 backdrop-blur-md transition-all hover:border-[#007aff] hover:bg-[#007aff] hover:shadow-blue-500/20">
                Créer un compte
              </Link>
            </div>
            <div className="mt-10 flex gap-8 border-t border-white/15 pt-6">
              <div><p className="text-2xl font-bold">20</p><p className="mt-1 text-xs text-blue-200">chambres</p></div>
              <div><p className="text-2xl font-bold">XOF</p><p className="mt-1 text-xs text-blue-200">tarifs clairs</p></div>
              <div><p className="text-2xl font-bold">24/7</p><p className="mt-1 text-xs text-blue-200">réservation en ligne</p></div>
            </div>
          </div>

          <div className="relative">
            <img src={heroImage} alt="Hôtel RECLA" className="h-full max-h-[520px] w-full rounded-[2rem] object-cover shadow-2xl" />
            <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/20 bg-slate-950/55 p-4 backdrop-blur-md sm:left-8 sm:right-auto sm:max-w-xs">
              <p className="text-sm font-semibold">Une expérience pensée pour vous</p>
              <p className="mt-1 text-xs leading-5 text-slate-200">Chambres, réservation et restaurant au même endroit.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-600">RECLA</p>
          <h2 className="text-balance mt-3 text-3xl font-bold tracking-tight text-slate-950">Tout pour un séjour sans complication</h2>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon
            return (
              <article key={feature.title} className="app-surface card-hover p-6">
                <div className="mb-5 inline-flex rounded-2xl bg-blue-50 p-3 text-blue-600"><Icon size={22} strokeWidth={1.7} /></div>
                <h3 className="text-lg font-semibold text-slate-900">{feature.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-500">{feature.description}</p>
              </article>
            )
          })}
        </div>
      </section>

      <footer className="border-t border-slate-200/80 bg-white/60">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-6 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>RECLA · Projet pédagogique</p>
          <div className="flex gap-5"><Link to="/chambres" className="hover:text-slate-700">Chambres</Link><Link to="/restaurant" className="hover:text-slate-700">Restaurant</Link></div>
        </div>
      </footer>
    </main>
  )
}

export default HomePage
