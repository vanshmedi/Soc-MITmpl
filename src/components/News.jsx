import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabaseClient'

function News() {
  const [news, setNews] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!supabase) {
      setError('Supabase configuration is missing.')
      setLoading(false)
      return
    }

    fetchNews()
  }, [])

  const fetchNews = async () => {
    try {
      const { data, error } = await supabase
        .from('news')
        .select('*')
        .order('published_at', { ascending: false })
        .limit(6)

      if (error) throw error
      setNews(data || [])
    } catch (error) {
      console.error('Error fetching news:', error)
      setError('Unable to load news at this time.')
    } finally {
      setLoading(false)
    }
  }

  const formatDate = (dateString) => {
    if (!dateString) return ''
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    })
  }

  return (
    <section className="w-full bg-primary py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-12 text-center">
          News & Events
        </h2>
        
        {loading ? (
          <div className="text-center text-white">Loading news...</div>
        ) : error ? (
          <div className="text-center text-white">{error}</div>
        ) : news.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {news.map((item) => (
              <Link
                key={item.id}
                to={`/news/${item.id}`}
                className="bg-white rounded-lg shadow-md overflow-hidden transform transition-all duration-300 ease-in-out hover:-translate-y-1 hover:shadow-xl cursor-pointer block"
              >
                {item.image_url && (
                  <img
                    src={item.image_url}
                    alt={item.title}
                    className="w-full h-48 object-cover"
                  />
                )}
                <div className="p-6">
                  <p className="text-sm text-gray-500 mb-2">
                    {formatDate(item.published_at)}
                  </p>
                  <h3 className="text-xl font-semibold text-dark mb-3">
                    {item.title}
                  </h3>
                  <p className="text-gray-700 text-sm leading-relaxed line-clamp-3">
                    {item.summary}
                  </p>
                  <p className="text-primary text-sm font-medium mt-4 hover:underline">
                    Read more →
                  </p>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center text-white">
            <p>Latest news and events will be displayed here.</p>
            <p className="mt-2 text-sm opacity-90">Add news items in Supabase to see them here.</p>
          </div>
        )}
      </div>
    </section>
  )
}

export default News

