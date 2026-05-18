import { Link } from 'react-router-dom'
import { useAuthStore } from '../stores/authStore'
import * as api from '../services/api'
import toast from 'react-hot-toast'

function PropertyCard({ property }) {
  const { user } = useAuthStore()
  const isSaved = user?.savedProperties?.includes(property._id)

  const handleSave = async () => {
    if (!user) {
      toast.error('Please login to save properties')
      return
    }

    try {
      if (isSaved) {
        await api.removeSavedProperty(property._id)
        toast.success('Property removed from saved')
      } else {
        await api.saveProperty(property._id, '')
        toast.success('Property saved successfully')
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Error saving property')
    }
  }

  return (
    <Link to={`/properties/${property._id}`}>
      <div className="card h-full cursor-pointer transform hover:scale-105 transition">
        {/* Property Image */}
        <div className="relative h-48 bg-gray-200 rounded-lg overflow-hidden mb-4">
          <img
            src={property.images?.[0]?.url || 'https://via.placeholder.com/300x200'}
            alt={property.title}
            className="w-full h-full object-cover"
          />
          {property.featured && (
            <div className="absolute top-2 right-2 bg-red-500 text-white px-3 py-1 rounded-full text-sm">
              Featured
            </div>
          )}
          <button
            onClick={(e) => {
              e.preventDefault()
              handleSave()
            }}
            className="absolute top-2 left-2 p-2 rounded-full transition"
          >
            ♥
          </button>
        </div>

        {/* Property Details */}
        <h3 className="text-lg font-semibold mb-2 line-clamp-2">{property.title}</h3>
        <p className="text-gray-600 text-sm mb-3">{property.address.city}, {property.address.country}</p>

        {/* Price */}
        <div className="text-2xl font-bold text-blue-600 mb-3">
          {property.currency} {property.price?.toLocaleString()}
        </div>

        {/* Property Features */}
        <div className="flex gap-4 mb-3 text-sm text-gray-600">
          <span>🛏️ {property.bedrooms} bed</span>
          <span>🚿 {property.bathrooms} bath</span>
          <span>📐 {property.area?.toLocaleString()} {property.areaUnit}</span>
        </div>

        {/* Agent Info */}
        <div className="border-t pt-3 flex items-center gap-2">
          <img
            src={property.agent?.avatar || 'https://via.placeholder.com/40'}
            alt={property.agent?.name}
            className="w-8 h-8 rounded-full"
          />
          <span className="text-sm text-gray-700">{property.agent?.name}</span>
        </div>
      </div>
    </Link>
  )
}

export default PropertyCard
