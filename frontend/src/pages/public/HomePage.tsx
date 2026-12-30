import {
  ArrowRight,
  BedDouble,
  CalendarCheck,
  Car,
  Check,
  ChevronRight,
  Clock,
  Coffee,
  MapPin,
  Utensils,
  Waves,
  Wifi,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import ThemeToggle from '../../components/ui/ThemeToggle'
import { useTheme } from '../../hooks/useTheme'
import heroImage from '../../assets/hotel/hotel-hero.jpg'
import poolImage from '../../assets/hotel/hotel-pool.jpg'
import exteriorImage from '../../assets/hotel/hotel-exterior.jpg'
import receptionImage from '../../assets/hotel/reception.jpg'
import roomClassique from '../../assets/chambres/chambre-01.jpg'
import roomConfort from '../../assets/chambres/chambre-06.jpg'
import roomSuite from '../../assets/chambres/chambre-07.jpg'
import restaurantImage from '../../assets/restaurant/restaurant-interieur.jpg'
import dishOne from '../../assets/restaurant/plat-01.jpg'
import dishTwo from '../../assets/restaurant/plat-02.jpg'
import dishThree from '../../assets/restaurant/plat-06.jpg'

const features = [
  {
    icon: BedDouble,
    title: 'Chambres confortables',
    description: 'Découvrez des espaces pensés pour se reposer et profiter de son séjour.',
  },
  {
    icon: CalendarCheck,
    title: 'Réservation simple',
    description: 'Choisissez vos dates et créez votre réservation en quelques étapes.',
  },
  {
    icon: Utensils,
    title: 'Restaurant sur place',
    description: 'Retrouvez une parenthèse gourmande pendant votre séjour.',
  },
]

const rooms = [
  {
    name: 'Chambre Classique',
    image: roomClassique,
    description: 'Un cocon élégant pour passer une nuit reposante.',
    price: '25 000 XOF',
  },
  {
    name: 'Chambre Confort',
    image: roomConfort,
    description: 'Un espace lumineux avec une touche de nature.',
    price: '35 000 XOF',
  },
  {
    name: 'Suite RECLA',
    image: roomSuite,
    description: 'Une parenthèse spacieuse pour les longs séjours.',
    price: '50 000 XOF',
  },
]

const dishes = [
  {
    name: 'Poisson grillé du jour',
    description: 'Une assiette généreuse avec accompagnements de saison.',
    image: dishOne,
    price: '5 000 XOF',
  },
  {
    name: 'Poulet braisé',
    description: 'Une recette conviviale avec riz et légumes.',
    image: dishTwo,
    price: '7 500 XOF',
  },
  {
    name: 'Assiette du chef',
    description: 'Une sélection de plats à partager entre amis.',
    image: dishThree,
    price: '10 000 XOF',
  },
]

const faq = [
  {
    question: 'Comment réserver une chambre ?',
    answer: 'Créez un compte ou connectez-vous, choisissez une chambre puis indiquez vos dates de séjour.',
  },
  {
    question: 'Puis-je annuler ma réservation ?',
    answer: 'L’annulation dépend du statut de la réservation et des règles métier de l’hôtel.',
  },
  {
    question: 'Le paiement est-il réel ?',
    answer: 'Dans cette version de démonstration, le paiement est simulé et aucun frais n’est débité.',
  },
]

function HomePage() {
  const { preference, setPreference } = useTheme()
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 8)

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <main className="min-h-screen bg-base-200 divide-y divide-base-300/70 dark:bg-slate-950 dark:divide-slate-800">
      <nav
        className={`sticky top-0 z-40 border-b transition-all duration-300 transform-gpu ${
          isScrolled
            ? 'border-base-300 bg-white/60 shadow-[0_18px_45px_-12px_rgba(15,23,42,0.10)] dark:shadow-lg backdrop-blur-2xl dark:bg-slate-900/60'
            : 'border-transparent bg-base-100 backdrop-blur-none'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 sm:px-6">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="rounded-xl bg-blue-600 dark:bg-blue-500 p-1.5 text-white shadow-[0_18px_45px_-12px_rgba(15,23,42,0.10)] dark:shadow-lg">
              <BedDouble size={18} />
            </span>
            <span className="text-base font-bold tracking-tight text-slate-950 dark:text-slate-100">RECLA</span>
          </Link>
          <div className="flex items-center gap-2 sm:gap-4">
            <Link to="/chambres" className="rounded-full border border-transparent transition-all hover:border-base-300 hover:bg-base-200/70 hover:text-base-content hover:shadow-[0_22px_55px_-12px_rgba(15,23,42,0.12)] dark:hover:shadow-lg hover:backdrop-blur-md hidden px-2.5 py-1.5 text-sm font-medium text-slate-500 dark:text-slate-400 sm:block">Chambres</Link>
            <Link to="/restaurant" className="rounded-full border border-transparent transition-all hover:border-base-300 hover:bg-base-200/70 hover:text-base-content hover:shadow-[0_22px_55px_-12px_rgba(15,23,42,0.12)] dark:hover:shadow-lg hover:backdrop-blur-md hidden px-2.5 py-1.5 text-sm font-medium text-slate-500 dark:text-slate-400 sm:block">Restaurant</Link>
            <ThemeToggle value={preference} onChange={setPreference} />
            <Link to="/connexion" className="inline-flex h-9 items-center rounded-xl bg-slate-900 dark:bg-blue-600 px-3.5 text-sm font-semibold text-white transition-colors hover:bg-blue-600 dark:hover:bg-blue-500">Connexion</Link>
          </div>
        </div>
      </nav>

      <section className="relative isolate overflow-hidden bg-slate-950 text-white">
        <img src={heroImage} alt="Resort RECLA avec piscine" className="absolute inset-0 -z-20 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-slate-950/95 via-slate-950/75 to-slate-950/25" />
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-slate-950/70 via-transparent to-slate-950/20" />
        <div className="mx-auto flex min-h-170 max-w-7xl flex-col justify-center px-4 py-20 sm:px-6 lg:py-28">
          <div className="max-w-2xl">
            <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-medium tracking-wide text-blue-100 backdrop-blur">
              Hôtel & restaurant · RECLA
            </span>
            <h1 className="text-balance mt-6 text-5xl font-bold leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl">
              Votre séjour,<br /><span className="text-blue-200">simplement.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-blue-100/80 sm:text-lg">
              Découvrez nos chambres, choisissez vos dates et profitez d’une expérience hôtelière claire et agréable.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/chambres" className="inline-flex h-12 items-center gap-2 rounded-xl bg-white px-5 text-sm font-semibold text-slate-900 shadow-[0_24px_60px_-16px_rgba(15,23,42,0.12)] dark:shadow-xl transition-transform hover:-translate-y-0.5">
                Découvrir les chambres <ArrowRight size={17} />
              </Link>
              <Link to="/inscription" className="btn btn-ghost h-12 min-h-12 rounded-xl border-white/25 bg-white/10 px-5 text-sm font-semibold text-white shadow-[0_18px_45px_-12px_rgba(15,23,42,0.10)] dark:shadow-lg backdrop-blur-md transition-all hover:bg-[#007aff] hover:text-white">
                Créer un compte
              </Link>
            </div>
            <div className="mt-12 grid max-w-xl grid-cols-3 gap-6 border-t border-white/15 pt-6">
              <div><p className="text-sm font-semibold">Confort</p><p className="mt-1 text-xs text-blue-200">Des chambres pensées pour vous</p></div>
              <div><p className="text-sm font-semibold">XOF</p><p className="mt-1 text-xs text-blue-200">Des tarifs clairement affichés</p></div>
              <div><p className="text-sm font-semibold">En ligne</p><p className="mt-1 text-xs text-blue-200">Réservez à votre rythme</p></div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-600 dark:text-blue-400">L’expérience RECLA</p>
          <h2 className="text-balance mt-3 text-3xl font-bold tracking-tight text-slate-950 dark:text-slate-100 sm:text-4xl">Tout pour un séjour sans complication</h2>
          <p className="mt-4 text-base leading-7 text-slate-500 dark:text-slate-400">De l’arrivée au restaurant, chaque étape est pensée pour vous simplifier la vie.</p>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon
            return (
              <article key={feature.title} className="rounded-[1.25rem] border border-base-300 bg-base-100 shadow-[0_18px_45px_-12px_rgba(15,23,42,0.10)] dark:shadow-lg transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_22px_55px_-12px_rgba(15,23,42,0.12)] dark:hover:shadow-xl p-6">
                <div className="mb-5 inline-flex rounded-2xl bg-blue-50 dark:bg-blue-950/50 p-3 text-blue-600 dark:text-blue-400"><Icon size={22} strokeWidth={1.7} /></div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">{feature.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">{feature.description}</p>
              </article>
            )
          })}
        </div>
      </section>

      <section id="chambres" className="border-y border-slate-200/70 dark:border-slate-700/70 bg-white dark:bg-slate-900 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-600 dark:text-blue-400">Nos chambres</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 dark:text-slate-100">Un espace pour chaque envie</h2>
              <p className="mt-3 max-w-xl text-sm leading-6 text-slate-500 dark:text-slate-400">Des catégories d’exemple à remplacer par vos vraies chambres et vos tarifs.</p>
            </div>
            <Link to="/chambres" className="inline-flex h-10 items-center gap-2 text-sm font-semibold text-blue-600 dark:text-blue-400 transition-colors hover:text-blue-700 dark:hover:text-blue-300">Voir toutes les chambres <ArrowRight size={16} /></Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {rooms.map((room) => (
              <article key={room.name} className="rounded-[1.25rem] border border-base-300 bg-base-100 shadow-[0_18px_45px_-12px_rgba(15,23,42,0.10)] dark:shadow-lg transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_22px_55px_-12px_rgba(15,23,42,0.12)] dark:hover:shadow-xl overflow-hidden">
                <div className="group relative h-56 overflow-hidden">
                  <img src={room.image} alt={room.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <span className="absolute left-4 top-4 rounded-full bg-white/90 dark:bg-slate-900/90 px-3 py-1 text-xs font-semibold text-slate-700 dark:text-slate-200 backdrop-blur">Exemple</span>
                </div>
                <div className="p-5">
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100">{room.name}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">{room.description}</p>
                  <p className="mt-5 text-lg font-bold text-blue-600 dark:text-blue-400">{room.price} <span className="text-xs font-medium text-slate-400">/ nuit</span></p>
                  <Link to="/connexion" className="mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-blue-600 dark:bg-blue-500 text-sm font-semibold text-white shadow-[0_18px_45px_-12px_rgba(15,23,42,0.10)] dark:shadow-lg transition-all hover:bg-[#007aff]">Réserver cette chambre <ArrowRight size={16} /></Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="relative">
            <img src={poolImage} alt="Espace piscine et détente" loading="lazy" className="h-105 w-full rounded-4xl object-cover shadow-[0_28px_70px_-16px_rgba(15,23,42,0.12)] dark:shadow-2xl" />
            <img src={receptionImage} alt="Réception de l’hôtel" loading="lazy" className="absolute -bottom-6 -right-4 hidden w-48 rounded-2xl border-4 border-white object-cover shadow-[0_24px_60px_-16px_rgba(15,23,42,0.12)] dark:shadow-xl sm:block" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-600 dark:text-blue-400">Bien-être & services</p>
            <h2 className="text-balance mt-3 text-3xl font-bold tracking-tight text-slate-950 dark:text-slate-100 sm:text-4xl">Prendre soin de chaque détail</h2>
            <p className="mt-4 text-base leading-7 text-slate-500 dark:text-slate-400">Un séjour agréable commence par des services simples et une équipe attentive.</p>
            <ul className="mt-7 space-y-4">
              {[
                { icon: Waves, text: 'Espace piscine et détente' },
                { icon: Wifi, text: 'Wifi pour rester connecté' },
                { icon: Car, text: 'Parking à confirmer sur place' },
                { icon: Coffee, text: 'Petit-déjeuner au restaurant' },
              ].map((service) => {
                const Icon = service.icon
                return <li key={service.text} className="flex items-center gap-3 text-sm font-medium text-slate-700 dark:text-slate-200"><span className="rounded-xl bg-blue-50 dark:bg-blue-950/50 p-2 text-blue-600 dark:text-blue-400"><Icon size={18} /></span>{service.text}</li>
              })}
            </ul>
            <div className="mt-8 flex items-center gap-2 text-sm font-semibold text-blue-600 dark:text-blue-400"><Check size={17} /> Des informations de démonstration à personnaliser</div>
          </div>
        </div>
      </section>

      <section id="restaurant" className="bg-base-200 py-16 text-base-content dark:bg-slate-950 dark:text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-600 dark:text-blue-300">Restaurant RECLA</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl">Une parenthèse gourmande</h2>
              <p className="mt-3 max-w-xl text-sm leading-6 text-slate-500 dark:text-slate-400">Découvrez une sélection de plats. Ce menu est un exemple à remplacer par votre carte réelle.</p>
            </div>
            <Link to="/restaurant" className="inline-flex h-10 items-center gap-2 text-sm font-semibold text-blue-600 transition-colors hover:text-blue-700 dark:text-blue-300 dark:hover:text-white">Voir le restaurant <ArrowRight size={16} /></Link>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <div className="relative min-h-90 overflow-hidden rounded-4xl">
              <img src={restaurantImage} alt="Intérieur du restaurant RECLA" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-linear-to-t from-slate-950/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-white/20 bg-slate-950/45 p-5 text-white backdrop-blur-md">
                <p className="text-sm font-semibold">Manger sur place</p>
                <p className="mt-1 text-xs leading-5 text-slate-300">Une pause conviviale pendant votre séjour.</p>
              </div>
            </div>
            <div className="grid gap-4">
              {dishes.map((dish) => (
                <article key={dish.name} className="flex gap-4 rounded-2xl border border-base-300 bg-base-100 p-4 transition-all duration-200 hover:-translate-y-1 hover:bg-base-200/60 hover:shadow-[0_12px_28px_-8px_rgba(15,23,42,0.08)] dark:border-white/10 dark:bg-white/5 dark:backdrop-blur-sm dark:hover:bg-white/10 dark:hover:shadow-xl">
                  <img src={dish.image} alt={dish.name} loading="lazy" className="h-24 w-24 shrink-0 rounded-xl object-cover" />
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2"><h3 className="font-semibold">{dish.name}</h3><span className="rounded-full bg-base-200 px-2 py-0.5 text-[10px] text-slate-500 dark:bg-white/10 dark:text-slate-300">Exemple</span></div>
                    <p className="mt-1 text-xs leading-5 text-slate-500 dark:text-slate-400">{dish.description}</p>
                    <p className="mt-2 text-sm font-semibold text-blue-600 dark:text-blue-300">{dish.price}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-600 dark:text-blue-400">Infos pratiques</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 dark:text-slate-100">Préparez votre séjour</h2>
            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              <div className="rounded-[1.25rem] border border-base-300 bg-base-100 shadow-[0_18px_45px_-12px_rgba(15,23,42,0.10)] dark:shadow-lg p-5"><MapPin className="text-blue-600 dark:text-blue-400" size={20} /><h3 className="mt-3 font-semibold text-slate-900 dark:text-slate-100">Adresse</h3><p className="mt-1 text-sm text-slate-500 dark:text-slate-400">À compléter avec l’adresse réelle.</p></div>
              <div className="rounded-[1.25rem] border border-base-300 bg-base-100 shadow-[0_18px_45px_-12px_rgba(15,23,42,0.10)] dark:shadow-lg p-5"><Clock className="text-blue-600 dark:text-blue-400" size={20} /><h3 className="mt-3 font-semibold text-slate-900 dark:text-slate-100">Horaires</h3><p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Arrivée 14h · Départ 11h (exemple)</p></div>
              <div className="rounded-[1.25rem] border border-base-300 bg-base-100 shadow-[0_18px_45px_-12px_rgba(15,23,42,0.10)] dark:shadow-lg p-5"><Wifi className="text-blue-600 dark:text-blue-400" size={20} /><h3 className="mt-3 font-semibold text-slate-900 dark:text-slate-100">Services</h3><p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Wifi et parking à confirmer.</p></div>
              <div className="rounded-[1.25rem] border border-base-300 bg-base-100 shadow-[0_18px_45px_-12px_rgba(15,23,42,0.10)] dark:shadow-lg p-5"><CalendarCheck className="text-blue-600 dark:text-blue-400" size={20} /><h3 className="mt-3 font-semibold text-slate-900 dark:text-slate-100">Réservation</h3><p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Annulation selon les règles métier.</p></div>
            </div>
            <p className="mt-4 text-xs leading-5 text-slate-400">Contenu de démonstration : les coordonnées et services réels seront ajoutés plus tard.</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-600 dark:text-blue-400">Questions fréquentes</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 dark:text-slate-100">Vous vous demandez peut-être...</h2>
            <div className="mt-7 space-y-3">
              {faq.map((item) => (
                <details key={item.question} className="group rounded-[1.25rem] border border-base-300 bg-base-100 shadow-[0_18px_45px_-12px_rgba(15,23,42,0.10)] dark:shadow-lg p-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-slate-800 dark:text-slate-200">{item.question}<ChevronRight size={17} className="shrink-0 text-slate-400 transition-transform group-open:rotate-90" /></summary>
                  <p className="mt-3 text-sm leading-6 text-slate-500 dark:text-slate-400">{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 pb-16 sm:px-6">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-4xl bg-slate-900">
          <img src={exteriorImage} alt="Extérieur de l’hôtel RECLA" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-35" />
          <div className="absolute inset-0 bg-linear-to-r from-slate-950/95 to-slate-950/30" />
          <div className="relative px-6 py-14 text-white sm:px-12 lg:py-20">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-300">Votre prochain séjour</p>
            <h2 className="mt-3 max-w-xl text-3xl font-bold tracking-tight sm:text-4xl">Votre chambre vous attend.</h2>
            <p className="mt-4 max-w-lg text-sm leading-6 text-slate-300">Découvrez nos espaces, choisissez vos dates et réservez en quelques étapes.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/chambres" className="inline-flex h-11 items-center gap-2 rounded-xl bg-white px-5 text-sm font-semibold text-slate-900 transition-transform hover:-translate-y-0.5">Voir les chambres <ArrowRight size={16} /></Link>
              <Link to="/inscription" className="btn btn-ghost h-11 min-h-11 rounded-xl border-white/25 bg-white/10 px-5 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:bg-[#007aff] hover:text-white">Créer un compte</Link>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200/80 dark:border-slate-700/80 bg-white/60 dark:bg-slate-900/60">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-6 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>RECLA · Projet de démonstration</p>
          <div className="flex gap-5"><Link to="/chambres" className="hover:text-slate-700 dark:hover:text-slate-200">Chambres</Link><Link to="/restaurant" className="hover:text-slate-700 dark:hover:text-slate-200">Restaurant</Link><Link to="/connexion" className="hover:text-slate-700 dark:hover:text-slate-200">Connexion</Link></div>
        </div>
      </footer>
    </main>
  )
}

export default HomePage
