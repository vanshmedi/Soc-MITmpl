import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabaseClient'

function Research() {
  const [research, setResearch] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!supabase) {
      setError('Supabase configuration is missing.')
      setLoading(false)
      return
    }

    fetchResearch()
  }, [])

  const fetchResearch = async () => {
    try {
      const { data, error } = await supabase
        .from('research')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(3)

      if (error) throw error
      setResearch(data || [])
    } catch (error) {
      console.error('Error fetching research:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="w-full bg-white py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div>
            <h2 className="text-4xl md:text-5xl font-semibold text-dark mb-8">
              Pioneering Research
            </h2>
            <div className="prose prose-lg max-w-none">
              <div className="space-y-6 text-gray-700 leading-relaxed text-lg">
              <p> The School of Computing at MIT Manipal leads cutting-edge research in computer science and engineering. Our faculty and students drive innovation across domains such as <strong>Artificial Intelligence and Machine Learning</strong>, <strong>Cybersecurity</strong>, <strong>Software Engineering</strong>, <strong>Data Science</strong>, <strong>Cloud Computing</strong>, <strong>Blockchain Technology</strong>, and the <strong>Internet of Things (IoT)</strong>. </p> <p> Our work blends theory with real-world application through collaborations with industry partners, addressing practical challenges with impactful solutions. We are dedicated to advancing technology and nurturing the next generation of innovators in a culture of excellence and discovery. </p>
              </div>
            </div>
          </div>

          {/* Animated Image */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-2xl shadow-2xl group">
              {research.length > 0 && research[0]?.image_url ? (
                <img
                  src={research[0].image_url}
                  alt="Research at MIT School of Computing"
                  className="w-full h-96 object-cover transform transition-all duration-500 ease-in-out group-hover:scale-110 group-hover:rotate-2"
                />
              ) : (
                <div className="w-full h-96 bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center">
                  <div className="text-white text-center p-8">
                    <svg className="w-24 h-24 mx-auto mb-4 opacity-80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                    <p className="text-xl font-semibold">Research & Innovation</p>
                    <p className="text-sm mt-2 opacity-90">MIT School of Computing</p>
                  </div>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Research



