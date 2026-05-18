import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import PropertyCard from '../components/PropertyCard'
import * as api from '../services/api'
import toast from 'react-hot-toast'
import { useAuthStore } from '../stores/authStore'

function SavedPropertiesPage() {
  const navigate = useNavigate()
  const { user } = useAuthStore()
  const [saved, setSaved] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user) {
      navigate('/auth')
      return
    }
    fetchSaved()
  }, [user])

  const fetchSaved = async () => {
    try {
      const res = await api.getSavedProperties()
      setSaved(res.data)
    } catch (error) {
      toast.error('Failed to load saved properties')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container py-8">
      <h1 className="text-4xl font-bold mb-8">Saved Properties</h1>

      {loading ? (
        <div className="text-center py-12">Loading...</div>
      ) : saved.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {saved.map((item) => (
            <PropertyCard key={item._id} property={item.property} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-gray-600 mb-4">You haven't saved any properties yet.</p>
          <button
            onClick={() => navigate('/properties')}
            className="btn-primary bg-blue-600"
          >
            Browse Properties
          </button>
        </div>
      )}
    </div>
  )
}

export default SavedPropertiesPage
