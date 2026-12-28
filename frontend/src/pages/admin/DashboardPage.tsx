import { BedDouble, CalendarCheck, Users, Wallet } from "lucide-react";

import { useEffect, useState } from "react";
import { getReservations } from "../../services/reservationsService";
import type { Reservation } from "../../types/reservation";
import { getChambres } from "../../services/chambresService";
import type { Chambre } from "../../types/chambre";

function DashboardPage() {
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [chambres, setChambres] = useState<Chambre[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [reservationsData, chambresData] = await Promise.all([
          getReservations(),
          getChambres(),
        ]);

        setReservations(reservationsData);
        setChambres(chambresData);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Une erreur est survenue",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Tableau de bord</h1>

          <p className="text-slate-500 mt-2">
            Voici un aperçu de l'activité de votre hôtel.
          </p>
        </div>

        <div className="text-sm text-slate-500 bg-white border border-slate-200 rounded-lg px-4 py-2">
          Espace administrateur
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        <div className="bg-white p-6 rounded-xl border border-slate-200">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">Chambres</p>
            <BedDouble className="text-blue-600" size={24} />
          </div>

          <p className="text-3xl font-bold text-slate-800 mt-4">
            {chambres.length}
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">Réservations</p>
            <CalendarCheck className="text-green-600" size={24} />
          </div>

          <p className="text-3xl font-bold text-slate-800 mt-4">
            {reservations.length}
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">Clients</p>
            <Users className="text-purple-600" size={24} />
          </div>
          <p className="text-3xl font-bold text-slate-800 mt-4">8</p>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">Revenus</p>
            <Wallet className="text-amber-600" size={24} />
          </div>
          <p className="text-3xl font-bold text-slate-800 mt-4">450 000</p>
          <p className="text-xs text-slate-400 mt-1">FCFA</p>
        </div>
      </div>

      <section className="bg-white rounded-xl border border-slate-200 p-6">
        {loading && (
          <p className="text-sm text-slate-500">
            Chargement des réservations...
          </p>
        )}

        {error && <div className="alert alert-error">{error}</div>}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-semibold text-slate-800">
              Réservations récentes
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              Les dernières réservations enregistrées.
            </p>
          </div>

          <span className="badge badge-primary badge-outline">
            3 réservations
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="table">
            <thead className="bg-slate-100 text-slate-700">
              <tr>
                <th className="font-semibold">Client</th>
                <th className="font-semibold">Chambre</th>
                <th className="font-semibold">Date d'arrivée</th>
                <th className="font-semibold">Statut</th>
              </tr>
            </thead>

            <tbody>
              {reservations.slice(0, 5).map((reservation) => (
                <tr key={reservation.id}>
                  <td>{reservation.nom_client}</td>

                  <td>{reservation.numero_chambre}</td>

                  <td>
                    {new Date(reservation.date_arrivee).toLocaleDateString(
                      "fr-FR",
                    )}
                  </td>

                  <td>
                    <span
                      className={`badge badge-sm ${
                        reservation.statut === "confirmee"
                          ? "badge-success"
                          : reservation.statut === "annulee"
                            ? "badge-error"
                            : "badge-warning"
                      }`}
                    >
                      {reservation.statut}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="bg-white rounded-xl border border-slate-200 p-6">
        <h2 className="text-lg font-semibold text-slate-800 mb-2">
          État des chambres
        </h2>

        <p className="text-sm text-slate-500 mb-6">
          Répartition actuelle des chambres de l'hôtel.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div className="bg-green-50 rounded-lg p-5">
            <p className="text-sm text-green-700">Disponibles</p>
            <p className="text-3xl font-bold text-green-800 mt-2">8</p>
          </div>

          <div className="bg-blue-50 rounded-lg p-5">
            <p className="text-sm text-blue-700">Occupées</p>
            <p className="text-3xl font-bold text-blue-800 mt-2">10</p>
          </div>

          <div className="bg-amber-50 rounded-lg p-5">
            <p className="text-sm text-amber-700">En maintenance</p>
            <p className="text-3xl font-bold text-amber-800 mt-2">2</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default DashboardPage;
