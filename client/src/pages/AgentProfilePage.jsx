import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import PropertyCard from '../components/PropertyCard'
import * as api from '../services/api'
import toast from 'react-hot-toast'

function AgentProfilePage() {
  const { id } = useParams()
  const [agent, setAgent] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchAgent()
  }, [id])

  const fetchAgent = async () => {
    try {
      const res = await api.getAgent(id)
      setAgent(res.data)
    } catch (error) {
      toast.error('Agent not found')
    } finally {
      setLoading(false)
    }
  }

  if (loading) return <div className="container py-12 text-center">Loading...</div>
  if (!agent) return null

  return (
    <div className="container py-8">
      {/* Agent Info Section */}
      <div className="bg-white rounded-lg shadow-lg p-8 mb-12">
        <div className="flex flex-col md:flex-row gap-8">
          <img
            src={agent.user?.avatar || 'https://via.placeholder.com/200'}
            alt={agent.user?.name}
            className="w-48 h-48 rounded-lg object-cover"
          />

          <div className="flex-1">
            <h1 className="text-4xl font-bold mb-4">{agent.user?.name}</h1>
            <p className="text-gray-600 mb-4">{agent.agency}</p>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
              <div>
                <div className="text-2xl font-bold text-blue-600">{agent.yearsExperience || 0}</div>
                <p className="text-gray-600 text-sm">Years Experience</p>
              </div>
              <div>
                <div className="text-2xl font-bold text-green-600">{agent.totalPropertiesSold}</div>
                <p className="text-gray-600 text-sm">Properties Sold</p>
              </div>
              <div>
                <div className="text-2xl font-bold text-yellow-600">{Number(agent.avgRating || 0).toFixed(1)}</div>
                <p className="text-gray-600 text-sm">Rating</p>
              </div>
              <div>
                <div className="text-2xl font-bold text-purple-600">{agent.totalRatings}</div>
                <p className="text-gray-600 text-sm">Reviews</p>
              </div>
            </div>

            <div className="flex gap-4 mb-6">
              <button className="btn-primary bg-blue-600">Contact Agent</button>
              <a
                href={agent.user?.email ? `mailto:${agent.user.email}` : '#'}
                className="btn-secondary"
              >
                Send Email
              </a>
            </div>

            {agent.socialLinks && (
              <div className="flex gap-4">
                {agent.socialLinks.facebook && (
                  <a href={agent.socialLinks.facebook} target="_blank" className="text-blue-600 hover:underline">
                    Facebook
                  </a>
                )}
                {agent.socialLinks.instagram && (
                  <a href={agent.socialLinks.instagram} target="_blank" className="text-pink-600 hover:underline">
                    Instagram
                  </a>
                )}
                {agent.socialLinks.linkedin && (
                  <a href={agent.socialLinks.linkedin} target="_blank" className="text-blue-700 hover:underline">
                    LinkedIn
                  </a>
                )}
              </div>
            )}
          </div>
        </div>

        {agent.user?.bio && (
          <div className="border-t pt-6 mt-6">
            <h2 className="text-xl font-bold mb-4">About</h2>
            <p className="text-gray-700">{agent.user.bio}</p>
          </div>
        )}

        {agent.specializations && agent.specializations.length > 0 && (
          <div className="border-t pt-6 mt-6">
            <h2 className="text-xl font-bold mb-4">Specializations</h2>
            <div className="flex flex-wrap gap-2">
              {agent.specializations.map((spec, idx) => (
                <span
                  key={idx}
                  className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm"
                >
                  {spec}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Agent Properties */}
      {agent.properties && agent.properties.length > 0 && (
        <div>
          <h2 className="text-3xl font-bold mb-8">Properties by {agent.user?.name}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {agent.properties.map((property) => (
              <PropertyCard key={property._id} property={property} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default AgentProfilePage
