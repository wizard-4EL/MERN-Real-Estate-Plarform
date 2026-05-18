import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import PropertyCard from '../components/PropertyCard'
import * as api from '../services/api'
import toast from 'react-hot-toast'

function HomePage() {
  const navigate = useNavigate()
  const [properties, setProperties] = useState([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({
    type: '',
    minPrice: '',
    maxPrice: '',
    bedrooms: '',
    featured: 'true'
  })

  useEffect(() => {
    fetchProperties()
  }, [])

  const fetchProperties = async () => {
    try {
      setLoading(true)
      const res = await api.getProperties(filters)
      setProperties(res.data.properties.slice(0, 6))
    } catch (error) {
      toast.error('Failed to load properties')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="container">
          <h1 className="text-5xl font-bold mb-6">Find Your Dream Property</h1>
          <p className="text-xl mb-8 text-blue-100">
            Discover your perfect home from our extensive collection of properties
          </p>

          {/* Search Bar */}
          <div className="bg-white rounded-lg p-6 text-gray-800 max-w-3xl">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div>
                <label className="block text-sm font-semibold mb-2">Type</label>
                <select
                  className="input"
                  value={filters.type}
                  onChange={(e) => setFilters({ ...filters, type: e.target.value })}
                >
                  <option value="">All Types</option>
                  <option value="apartment">Apartment</option>
                  <option value="house">House</option>
                  <option value="villa">Villa</option>
                  <option value="condo">Condo</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Min Price</label>
                <input
                  type="number"
                  className="input"
                  placeholder="Min"
                  value={filters.minPrice}
                  onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Max Price</label>
                <input
                  type="number"
                  className="input"
                  placeholder="Max"
                  value={filters.maxPrice}
                  onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
                />
              </div>
            </div>

            <button
              onClick={fetchProperties}
              className="w-full btn-primary bg-blue-600"
            >
              Search Properties
            </button>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="container py-16">
        <h2 className="text-3xl font-bold mb-12">Featured Properties</h2>

        {loading ? (
          <div className="text-center py-12">Loading...</div>
        ) : properties.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {properties.map((property) => (
              <PropertyCard key={property._id} property={property} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-600 mb-4">No properties found</p>
            <button
              onClick={() => navigate('/properties')}
              className="btn-primary"
            >
              View All Properties
            </button>
          </div>
        )}
      </section>

      {/* CTA Section */}
      <section className="bg-blue-50 py-16 border-y">
        <div className="container grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="text-4xl font-bold text-blue-600 mb-4">10K+</div>
            <p className="text-gray-600">Active Listings</p>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-blue-600 mb-4">500+</div>
            <p className="text-gray-600">Professional Agents</p>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-blue-600 mb-4">50K+</div>
            <p className="text-gray-600">Happy Customers</p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default HomePage
