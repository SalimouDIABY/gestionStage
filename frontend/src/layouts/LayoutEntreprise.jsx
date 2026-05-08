import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function LayoutEntreprise({ children }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/connexion')
  }

  const liens = [
    { path: '/entreprise/tableau-de-bord', label: 'Tableau de bord' },
    { path: '/entreprise/mes-offres', label: 'Mes offres de stage' },
    { path: '/entreprise/candidatures', label: 'Candidatures reçues' },
    { path: '/entreprise/demande-stagiaires', label: 'Demande de stagiaires' },
    { path: '/entreprise/mes-stagiaires', label: 'Mes stagiaires' },
  ]

  return (
    <div className="min-h-screen bg-gray-100 flex">

      <aside className="w-64 bg-orange-900 text-white flex flex-col fixed h-full">

        <div className="px-6 py-6 border-b border-orange-800">
          <h1 className="text-xl font-bold">GestionStages</h1>
          <p className="text-orange-300 text-xs mt-1">Espace Entreprise</p>
        </div>

        <div className="px-6 py-4 border-b border-orange-800">
          <div className="w-10 h-10 bg-orange-600 rounded-full flex items-center justify-center mb-2">
            <span className="text-white font-bold text-sm">{user?.nom?.charAt(0)}</span>
          </div>
          <p className="text-sm font-semibold">{user?.nom}</p>
          <p className="text-orange-300 text-xs">{user?.email}</p>
        </div>

        <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
          {liens.map((lien) => (
            <NavLink
              key={lien.path}
              to={lien.path}
              className={({ isActive }) =>
                `block px-4 py-3 rounded-lg text-sm transition duration-200 ${
                  isActive
                    ? 'bg-orange-700 text-white font-semibold'
                    : 'text-orange-200 hover:bg-orange-800 hover:text-white'
                }`
              }
            >
              {lien.label}
            </NavLink>
          ))}
        </nav>

        <div className="px-4 py-4 border-t border-orange-800">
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