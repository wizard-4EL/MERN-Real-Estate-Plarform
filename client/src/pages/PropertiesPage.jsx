import { useEffect, useState } from 'react'
import PropertyCard from '../components/PropertyCard'
import * as api from '../services/api'
import toast from 'react-hot-toast'

function PropertiesPage() {
  const [properties, setProperties] = useState([])
  const [loading, setLoading] = useState(false)
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0 })
  const [filters, setFilters] = useState({
    type: '',
    minPrice: '',
    maxPrice: '',
    bedrooms: '',
    bathrooms: '',
    city: '',
    status: 'active',
    sortBy: '-createdAt',
    page: 1,
    limit: 12
  })

  useEffect(() => {
    fetchProperties()
  }, [filters])

  const fetchProperties = async () => {
    try {
      setLoading(true)
      const res = await api.getProperties(filters)
      setProperties(res.data.properties)
      setPagination(res.data.pagination)
    } catch (error) {
      toast.error('Failed to load properties')
    } finally {
      setLoading(false)
    }
  }

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value, page: 1 }))
  }

  return (
    <div className="container py-8">
      <h1 className="text-4xl font-bold mb-8">Browse Properties</h1>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Filters Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white p-6 rounded-lg shadow sticky top-20">
            <h3 className="font-bold text-lg mb-4">Filters</h3>

            {/* Type Filter */}
            <div className="mb-6">
              <label className="block font-semibold mb-2">Property Type</label>
              <select
                className="input"
                value={filters.type}
                onChange={(e) => handleFilterChange('type', e.target.value)}
              >
                <option value="">All Types</option>
                <option value="apartment">Apartment</option>
                <option value="house">House</option>
                <option value="villa">Villa</option>
                <option value="condo">Condo</option>
                <option value="townhouse">Townhouse</option>
                <option value="land">Land</option>
              </select>
            </div>

            {/* Price Filter */}
            <div className="mb-6">
              <label className="block font-semibold mb-2">Price Range</label>
              <input
                type="number"
                className="input mb-2"
                placeholder="Min Price"
                value={filters.minPrice}
                onChange={(e) => handleFilterChange('minPrice', e.target.value)}
              />
              <input
                type="number"
                className="input"
                placeholder="Max Price"
                value={filters.maxPrice}
                onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
              />
            </div>

            {/* Bedrooms Filter */}
            <div className="mb-6">
              <label className="block font-semibold mb-2">Bedrooms</label>
              <input
                type="number"
                className="input"
                placeholder="Min Bedrooms"
                value={filters.bedrooms}
                onChange={(e) => handleFilterChange('bedrooms', e.target.value)}
              />
            </div>

            {/* City Filter */}
            <div className="mb-6">
              <label className="block font-semibold mb-2">City</label>
              <input
                type="text"
                className="input"
                placeholder="City Name"
                value={filters.city}
                onChange={(e) => handleFilterChange('city', e.target.value)}
              />
            </div>

            {/* Sort */}
            <div className="mb-6">
              <label className="block font-semibold mb-2">Sort By</label>
              <select
                className="input"
                value={filters.sortBy}
                onChange={(e) => handleFilterChange('sortBy', e.target.value)}
              >
                <option value="-createdAt">Newest</option>
                <option value="-price">Price (High to Low)</option>
                <option value="price">Price (Low to High)</option>
                <option value="-views">Most Viewed</option>
              </select>
            </div>
          </div>
        </div>

        {/* Properties Grid */}
        <div className="lg:col-span-3">
          {loading ? (
            <div className="text-center py-12">Loading properties...</div>
          ) : properties.length > 0 ? (
            <>
              <p className="text-gray-600 mb-6">Found {pagination.total} properties</p>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                {properties.map((property) => (
                  <PropertyCard key={property._id} property={property} />
                ))}
              </div>

              {/* Pagination */}
              {pagination.pages > 1 && (
                <div className="flex justify-center gap-2 mt-8">
                  {Array.from({ length: pagination.pages }, (_, i) => i + 1).map((page) => (
                    <button
                      key={page}
                      onClick={() => handleFilterChange('page', page)}
                      className="px-3 py-2 rounded bg-white border border-gray-200 hover:bg-gray-100 transition"
                    >
                      {page}
                    </button>
                  ))}
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-600">No properties found. Try adjusting your filters.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default PropertiesPage
