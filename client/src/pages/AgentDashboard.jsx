import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import * as api from '../services/api'
import toast from 'react-hot-toast'
import { useAuthStore } from '../stores/authStore'
import PropertyCard from '../components/PropertyCard'

function AgentDashboard() {
  const navigate = useNavigate()
  const { user } = useAuthStore()
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const [showAddProperty, setShowAddProperty] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    type: 'apartment',
    price: '',
    bedrooms: '',
    bathrooms: '',
    area: '',
    address: {
      street: '',
      city: '',
      state: '',
      zipCode: '',
      country: '',
      latitude: '',
      longitude: ''
    },
    amenities: [],
    images: []
  })

  useEffect(() => {
    if (user?.role !== 'agent') {
      navigate('/')
      return
    }
    fetchStats()
  }, [user])

  const fetchStats = async () => {
    try {
      const res = await api.getAgentDashboard()
      setStats(res.data)
    } catch (error) {
      toast.error('Failed to load dashboard')
    } finally {
      setLoading(false)
    }
  }

  const handleAddProperty = async (e) => {
    e.preventDefault()
    try {
      await api.createProperty(formData)
      toast.success('Property added successfully')
      setShowAddProperty(false)
      fetchStats()
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to add property')
    }
  }

  if (loading) return <div className="container py-12 text-center">Loading...</div>

  return (
    <div className="container py-8">
      <h1 className="text-4xl font-bold mb-8">Agent Dashboard</h1>

      {/* Stats Cards */}
      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="text-3xl font-bold text-blue-600 mb-2">{stats.totalProperties}</div>
            <p className="text-gray-600">Active Listings</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="text-3xl font-bold text-green-600 mb-2">{stats.totalPropertiesSold}</div>
            <p className="text-gray-600">Properties Sold</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="text-3xl font-bold text-purple-600 mb-2">{stats.totalViews}</div>
            <p className="text-gray-600">Total Views</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="text-3xl font-bold text-yellow-600 mb-2">{stats.avgRating.toFixed(1)}</div>
            <p className="text-gray-600">Avg Rating</p>
          </div>
        </div>
      )}

      {/* Add Property Button */}
      <div className="mb-8">
        <button
          onClick={() => setShowAddProperty(!showAddProperty)}
          className="btn-primary bg-blue-600"
        >
          {showAddProperty ? 'Cancel' : '+ Add New Property'}
        </button>
      </div>

      {/* Add Property Form */}
      {showAddProperty && (
        <div className="bg-white p-8 rounded-lg shadow mb-8">
          <h2 className="text-2xl font-bold mb-6">Add New Property</h2>
          <form onSubmit={handleAddProperty} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input
              type="text"
              placeholder="Title"
              className="input"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              required
            />
            <select
              className="input"
              value={formData.type}
              onChange={(e) => setFormData({ ...formData, type: e.target.value })}
            >
              <option value="apartment">Apartment</option>
              <option value="house">House</option>
              <option value="villa">Villa</option>
              <option value="condo">Condo</option>
            </select>
            <input
              type="number"
              placeholder="Price"
              className="input"
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: e.target.value })}
              required
            />
            <input
              type="number"
              placeholder="Bedrooms"
              className="input"
              value={formData.bedrooms}
              onChange={(e) => setFormData({ ...formData, bedrooms: e.target.value })}
              required
            />
            <input
              type="number"
              placeholder="Bathrooms"
              className="input"
              value={formData.bathrooms}
              onChange={(e) => setFormData({ ...formData, bathrooms: e.target.value })}
              required
            />
            <input
              type="number"
              placeholder="Area (sqft)"
              className="input"
              value={formData.area}
              onChange={(e) => setFormData({ ...formData, area: e.target.value })}
              required
            />
            <textarea
              placeholder="Description"
              className="input col-span-2"
              rows="4"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              required
            />
            <button
              type="submit"
              className="col-span-2 btn-primary bg-blue-600"
            >
              Create Property
            </button>
          </form>
        </div>
      )}

      {/* Properties List */}
      {stats?.properties && stats.properties.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold mb-6">Your Properties</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {stats.properties.map((property) => (
              <PropertyCard key={property._id} property={property} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default AgentDashboard
