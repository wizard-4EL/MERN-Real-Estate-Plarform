import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import L from 'leaflet'
import * as api from '../services/api'
import toast from 'react-hot-toast'
import { useAuthStore } from '../stores/authStore'

delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.3.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.3.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.3.1/images/marker-shadow.png',
})

function PropertyDetailsPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useAuthStore()
  const [property, setProperty] = useState(null)
  const [loading, setLoading] = useState(true)
  const [imageIndex, setImageIndex] = useState(0)
  const [isSaved, setIsSaved] = useState(false)

  useEffect(() => {
    fetchProperty()
  }, [id])

  const fetchProperty = async () => {
    try {
      const res = await api.getProperty(id)
      setProperty(res.data)
      setIsSaved(user?.savedProperties?.includes(id) || false)
    } catch (error) {
      toast.error('Property not found')
      navigate('/properties')
    } finally {
      setLoading(false)
    }
  }

  const handleSaveProperty = async () => {
    if (!user) {
      toast.error('Please login to save properties')
      navigate('/auth')
      return
    }

    try {
      if (isSaved) {
        await api.removeSavedProperty(id)
        setIsSaved(false)
        toast.success('Property removed from saved')
      } else {
        await api.saveProperty(id, '')
        setIsSaved(true)
        toast.success('Property saved successfully')
      }
    } catch (error) {
      toast.error('Error saving property')
    }
  }

  if (loading) return <div className="container py-12 text-center">Loading...</div>
  if (!property) return null

  const coords = property.location?.coordinates || [0, 0]
  const hasMap = coords[0] !== 0 && coords[1] !== 0

  return (
    <div className="container py-8">
      {/* Image Gallery */}
      <div className="mb-8">
        <div className="relative h-96 bg-gray-200 rounded-lg overflow-hidden mb-4">
          <img
            src={property.images?.[imageIndex]?.url || 'https://via.placeholder.com/800x400'}
            alt="Property"
            className="w-full h-full object-cover"
          />
          <button
            onClick={handleSaveProperty}
            className="absolute top-4 right-4 p-3 rounded-full text-xl transition"
          >
            ♥
          </button>
        </div>

        {property.images?.length > 1 && (
          <div className="flex gap-2 overflow-x-auto">
            {property.images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setImageIndex(idx)}
                className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 border-2"
              >
                <img src={img.url} alt="Thumbnail" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2">
          {/* Title and Price */}
          <div className="mb-6">
            <h1 className="text-4xl font-bold mb-4">{property.title}</h1>
            <div className="text-4xl font-bold text-blue-600 mb-4">
              {property.currency} {property.price?.toLocaleString()}
            </div>
            <p className="text-gray-600 mb-4">
              {property.address.street}, {property.address.city}, {property.address.state} {property.address.zipCode}
            </p>
          </div>

          {/* Features */}
          <div className="grid grid-cols-4 gap-4 mb-8 bg-gray-50 p-6 rounded-lg">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">{property.bedrooms}</div>
              <p className="text-gray-600">Bedrooms</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">{property.bathrooms}</div>
              <p className="text-gray-600">Bathrooms</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">{property.area.toLocaleString()}</div>
              <p className="text-gray-600">{property.areaUnit}</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">{property.views}</div>
              <p className="text-gray-600">Views</p>
            </div>
          </div>

          {/* Description */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-4">About this property</h2>
            <p className="text-gray-700 leading-relaxed">{property.description}</p>
          </div>

          {/* Amenities */}
          {property.amenities?.length > 0 && (
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-4">Amenities</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {property.amenities.map((amenity, idx) => (
                  <div key={idx} className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg">
                    <span className="text-2xl">✓</span>
                    <span>{amenity}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Map */}
          {hasMap && (
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-4">Location</h2>
              <div className="h-96 rounded-lg overflow-hidden">
                <MapContainer
                  center={[coords[1], coords[0]]}
                  zoom={15}
                  style={{ height: '100%', width: '100%' }}
                >
                  <TileLayer
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    attribution='&copy; OpenStreetMap contributors'
                  />
                  <Marker position={[coords[1], coords[0]]}>
                    <Popup>{property.title}</Popup>
                  </Marker>
                </MapContainer>
              </div>
            </div>
          )}
        </div>

        {/* Sidebar - Agent Info */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-lg p-6 sticky top-24">
            <h3 className="text-xl font-bold mb-4">Agent Information</h3>

            <div className="flex items-center gap-4 mb-6">
              <img
                src={property.agent?.avatar || 'https://via.placeholder.com/80'}
                alt={property.agent?.name}
                className="w-16 h-16 rounded-full"
              />
              <div>
                <p className="font-semibold">{property.agent?.name}</p>
                <p className="text-sm text-gray-600">{property.agent?.phone}</p>
                <p className="text-sm text-gray-600">{property.agent?.email}</p>
              </div>
            </div>

            <button className="w-full btn-primary bg-blue-600 mb-3">
              Contact Agent
            </button>
            <button
              onClick={handleSaveProperty}
              className="w-full py-2 rounded-lg border-2 transition"
            >
              {isSaved ? '♥ Saved' : '♡ Save Property'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PropertyDetailsPage
