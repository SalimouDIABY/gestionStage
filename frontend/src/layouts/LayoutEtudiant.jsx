import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function LayoutEtudiant({ children }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/connexion')
  }

  const liens = [
    { path: '/etudiant/tableau-de-bord', label: 'Tableau de bord' },
    { path: '/etudiant/offres', label: 'Offres de stage' },
    { path: '/etudiant/candidatures', label: 'Mes candidatures' },
    { path: '/etudiant/mon-stage', label: 'Mon .stage' },
    { path: '/etudiant/notifications', label: 'Notifications' },
  ]

  return (
    <div className="min-h-screen bg-gray-100 flex">

      {/* Menu latéral */}
      <aside className="w-64 bg-blue-900 text-white flex flex-col fixed h-full">

        {/* Logo */}
        <div className="px-6 py-6 border-b border-blue-800">
          <h1 className="text-xl font-bold">GestionStages</h1>
          <p className="text-blue-300 text-xs mt-1">Espace Etudiant</p>
        </div>

        {/* Infos utilisateur */}
        <div className="px-6 py-4 border-b border-blue-800">
          <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center mb-2">
            <span className="text-white font-bold text-sm">
              {user?.nom?.charAt(0)}
            </span>
          </div>
          <p className="text-sm font-semibold">{user?.nom}</p>
          <p className="text-blue-300 text-xs">{user?.email}</p>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-4 space-y-1">
          {liens.map((lien) => (
            <NavLink
              key={lien.path}
              to={lien.path}
              className={({ isActive }) =>
                `block px-4 py-3 rounded-lg text-sm transition duration-200 ${
                  isActive
                    ? 'bg-blue-700 text-white font-semibold'
                    : 'text-blue-200 hover:bg-blue-800 hover:text-white'
                }`
              }
            >
              {lien.label}
            </NavLink>
          ))}
        </nav>

        {/* Bouton déconnexion */}
        <div className="px-4 py-4 border-t border-blue-800">
          <button
            onClick={handleLogout}
            className="w-full bg-red-600 hover:bg-red-700 text-white text-sm font-semibold py-3 rounded-lg transition duration-200"
          >
            Se déconnecter
          </button>
        </div>

      </aside>

      {/* Contenu principal */}
      <main className="ml-64 flex-1 p-8">
        {children}
      </main>

    </div>
  )
}