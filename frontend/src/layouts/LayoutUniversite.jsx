import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function LayoutUniversite({ children }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/connexion')
  }

  const liens = [
    { path: '/universite/tableau-de-bord', label: 'Tableau de bord' },
    { path: '/universite/etudiants', label: 'Gestion des étudiants' },
    { path: '/universite/entreprises', label: 'Entreprises partenaires' },
    { path: '/universite/offres', label: "Publication d'offres" },
    { path: '/universite/suivi-stages', label: 'Suivi des stages' },
    { path: '/universite/rapports', label: 'Validation des rapports' },
    { path: '/universite/conventions', label: 'Conventions de stage' },
    { path: '/universite/statistiques', label: 'Statistiques' },
  ]

  return (
    <div className="min-h-screen bg-gray-100 flex">
      <aside className="w-64 bg-green-900 text-white flex flex-col fixed h-full">
        <div className="px-6 py-6 border-b border-green-800">
          <h1 className="text-xl font-bold">GestionStages</h1>
          <p className="text-green-300 text-xs mt-1">Espace Université</p>
        </div>
        <div className="px-6 py-4 border-b border-green-800">
          <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center mb-2">
            <span className="text-white font-bold text-sm">{user?.nom?.charAt(0)}</span>
          </div>
          <p className="text-sm font-semibold">{user?.nom}</p>
          <p className="text-green-300 text-xs">{user?.email}</p>
        </div>
        <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
          {liens.map((lien) => (
            <NavLink
              key={lien.path}
              to={lien.path}
              className={({ isActive }) =>
                `block px-4 py-3 rounded-lg text-sm transition duration-200 ${
                  isActive
                    ? 'bg-green-700 text-white font-semibold'
                    : 'text-green-200 hover:bg-green-800 hover:text-white'
                }`
              }
            >
              {lien.label}
            </NavLink>
          ))}
        </nav>
        <div className="px-4 py-4 border-t border-green-800">
          <button
            onClick={handleLogout}
            className="w-full bg-red-600 hover:bg-red-700 text-white text-sm font-semibold py-3 rounded-lg transition duration-200"
          >
            Se déconnecter
          </button>
        </div>
      </aside>
      <main className="ml-64 flex-1 p-8">{children}</main>
    </div>
  )
}