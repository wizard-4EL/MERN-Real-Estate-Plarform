import { Link, useNavigate } from 'react-router-dom'
import { useAuthStore } from '../stores/authStore'

function Navigation() {
  const navigate = useNavigate()
  const { user, logout } = useAuthStore()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="container flex items-center justify-between h-16">
        <Link to="/" className="text-2xl font-bold text-blue-600">
          RealEstate
        </Link>

        <div className="hidden md:flex gap-8 items-center">
          <Link to="/properties" className="hover:text-blue-600">
            Browse Properties
          </Link>
          <Link to="/agents" className="hover:text-blue-600">
            Find Agents
          </Link>
          {user?.role === 'agent' && (
            <Link to="/dashboard" className="hover:text-blue-600">
              Dashboard
            </Link>
          )}
          {user && (
            <Link to="/saved" className="hover:text-blue-600">
              Saved ({user.savedProperties?.length || 0})
            </Link>
          )}
        </div>

        <div className="flex gap-4 items-center">
          {user ? (
            <>
              <span className="text-sm text-gray-600">{user.name}</span>
              <button
                onClick={handleLogout}
                className="btn-secondary"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/auth" className="btn-secondary">
                Login
              </Link>
              <Link to="/auth" className="btn-primary">
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}

export default Navigation
