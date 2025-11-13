import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabaseClient'

function Faculty() {
  const [faculty, setFaculty] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!supabase) {
      setError('Supabase configuration is missing.')
      setLoading(false)
      return
    }

    fetchFaculty()
  }, [])

  const fetchFaculty = async () => {
    try {
      const { data, error } = await supabase
        .from('faculty')
        .select('*')
        .order('name', { ascending: true })

      if (error) throw error
      setFaculty(data || [])
    } catch (error) {
      console.error('Error fetching faculty:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="w-full py-16 md:py-24 relative overflow-hidden" style={{ backgroundColor: '#F4F4F4' }}>
      {/* Animated Grid Background */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="animated-grid"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <h2 className="text-4xl md:text-5xl font-serif font-bold text-dark mb-12 text-center">
          Our Faculty
        </h2>
        
        {loading ? (
          <div className="text-center text-gray-600">Loading faculty...</div>
        ) : error ? (
          <div className="text-center text-gray-600">{error}</div>
        ) : faculty.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {faculty.map((member) => (
              <div
                key={member.id}
                className="bg-white rounded-3xl shadow-md overflow-hidden transform transition-all duration-300 ease-in-out hover:-translate-y-1 hover:shadow-xl flex flex-col items-center text-center"
              >
                <div className="w-24 h-24 rounded-full overflow-hidden mt-4 mb-3 shadow-md">
                  {member.photo_url ? (
                    <img
                      src={member.photo_url}
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-grey flex items-center justify-center">
                      <span className="text-gray-500 text-xs">Photo</span>
                    </div>
                  )}
                </div>
                <div className="p-3 pb-4 w-full">
                  <h3 className="text-sm font-semibold text-dark mb-1 line-clamp-1">
                    {member.name}
                  </h3>
                  <p className="text-primary text-xs font-medium mb-1 line-clamp-1">{member.title}</p>
                  <p className="text-gray-700 text-xs leading-tight line-clamp-2">
                    {member.bio || 'Faculty member'}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center text-gray-600">
            <p>Faculty information will be displayed here.</p>
            <p className="mt-2 text-sm">Add faculty members in Supabase to see them here.</p>
          </div>
        )}
      </div>
    </section>
  )
}

export default Faculty



