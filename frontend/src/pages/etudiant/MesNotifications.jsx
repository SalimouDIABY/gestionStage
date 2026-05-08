import { useState } from 'react'
import LayoutEtudiant from '../../layouts/LayoutEtudiant'
import { useNavigate } from 'react-router-dom'

const notificationsData = [
  {
    id: 1,
    message: 'Votre candidature chez SiliconGuinea a été acceptée',
    date: '30 Avril 2026',
    heure: '10h30',
    type: 'succes',
    lien: '/etudiant/candidatures',
    lu: false,
  },
  {
    id: 2,
    message: 'Votre rapport "Rapport de mi-stage" a été validé par l\'université',
    date: '29 Avril 2026',
    heure: '14h15',
    type: 'succes',
    lien: '/etudiant/mon-stage',
    lu: false,
  },
  {
    id: 3,
    message: 'Votre rapport "Rapport semaine 3" nécessite des corrections',
    date: '28 Avril 2026',
    heure: '09h00',
    type: 'avertissement',
    lien: '/etudiant/mon-stage',
    lu: true,
  },
  {
    id: 4,
    message: 'Votre convention de stage est disponible en téléchargement',
    date: '1 Avril 2026',
    heure: '08h00',
    type: 'info',
    lien: '/etudiant/mon-stage',
    lu: true,
  },
  {
    id: 5,
    message: 'Nouvelle offre de stage publiée dans votre domaine : Technicien Réseau',
    date: '27 Avril 2026',
    heure: '11h45',
    type: 'info',
    lien: '/etudiant/offres',
    lu: true,
  },
  {
    id: 6,
    message: 'Votre candidature chez Orange Guinée est en cours d\'examen',
    date: '26 Avril 2026',
    heure: '16h20',
    type: 'attente',
    lien: '/etudiant/candidatures',
    lu: true,
  },
]

const typeConfig = {
  succes: {
    couleur: 'bg-green-500',
    badge: 'bg-green-100 text-green-700',
    label: 'Succès',
  },
  avertissement: {
    couleur: 'bg-orange-500',
    badge: 'bg-orange-100 text-orange-700',
    label: 'Action requise',
  },
  info: {
    couleur: 'bg-blue-500',
    badge: 'bg-blue-100 text-blue-700',
    label: 'Information',
  },
  attente: {
    couleur: 'bg-yellow-400',
    badge: 'bg-yellow-100 text-yellow-700',
    label: 'En attente',
  },
}

export default function MesNotifications() {
  const [notifications, setNotifications] = useState(notificationsData)
  const [filtre, setFiltre] = useState('toutes')
  const navigate = useNavigate()

  const nonLues = notifications.filter((n) => !n.lu).length

  const marquerToutLu = () => {
    setNotifications(notifications.map((n) => ({ ...n, lu: true })))
  }

  const marquerLu = (id) => {
    setNotifications(notifications.map((n) => n.id === id ? { ...n, lu: true } : n))
  }

  const notificationsFiltrees = notifications.filter((n) => {
    if (filtre === 'nonlues') return !n.lu
    return true
  })

  return (
    <LayoutEtudiant>

      {/* En-tête */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Mes notifications</h1>
          <p className="text-gray-500 mt-1">
            {nonLues > 0
              ? `Vous avez ${nonLues} notification(s) non lue(s).`
              : 'Toutes vos notifications sont lues.'}
          </p>
        </div>
        {nonLues > 0 && (
          <button
            onClick={marquerToutLu}
            className="text-sm text-blue-700 hover:underline"
          >
            Tout marquer comme lu
          </button>
        )}
      </div>

      {/* Filtres */}
      <div className="flex gap-3 mb-6">
        {[
          { val: 'toutes', label: 'Toutes' },
          { val: 'nonlues', label: `Non lues (${nonLues})` },
        ].map((f) => (
          <button
            key={f.val}
            onClick={() => setFiltre(f.val)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition duration-200 ${
              filtre === f.val
                ? 'bg-blue-700 text-white'
                : 'bg-white text-gray-600 hover:bg-gray-100 shadow-sm'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Liste des notifications */}
      <div className="space-y-3">
        {notificationsFiltrees.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm p-10 text-center text-gray-400">
            Aucune notification à afficher.
          </div>
        ) : (
          notificationsFiltrees.map((notif) => {
            const config = typeConfig[notif.type]
            return (
              <div
                key={notif.id}
                className={`bg-white rounded-xl shadow-sm p-5 flex items-start gap-4 cursor-pointer hover:shadow-md transition duration-200 ${
                  !notif.lu ? 'border-l-4 border-blue-600' : ''
                }`}
                onClick={() => {
                  marquerLu(notif.id)
                  navigate(notif.lien)
                }}
              >
                {/* Point de couleur */}
                <div className={`w-3 h-3 rounded-full flex-shrink-0 mt-1 ${config.couleur}`} />

                {/* Contenu */}
                <div className="flex-1">
                  <p className={`text-sm ${!notif.lu ? 'font-semibold text-gray-800' : 'text-gray-600'}`}>
                    {notif.message}
                  </p>
                  <div className="flex items-center gap-3 mt-2">
                    <span className="text-xs text-gray-400">
                      {notif.date} à {notif.heure}
                    </span>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${config.badge}`}>
                      {config.label}
                    </span>
                  </div>
                </div>

                {/* Indicateur non lu */}
                {!notif.lu && (
                  <div className="w-2 h-2 bg-blue-600 rounded-full flex-shrink-0 mt-2" />
                )}
              </div>
            )
          })
        )}
      </div>

    </LayoutEtudiant>
  )
}