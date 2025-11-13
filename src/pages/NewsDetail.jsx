import { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabaseClient'
import Footer from '../components/Footer'

function NewsDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [article, setArticle] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!supabase) {
      setError('Supabase configuration is missing.')
      setLoading(false)
      return
    }

    fetchArticle()
  }, [id])

  const fetchArticle = async () => {
    try {
      const { data, error: fetchError } = await supabase
        .from('news')
        .select('*')
        .eq('id', id)
        .single()

      if (fetchError) throw fetchError
      setArticle(data)
    } catch (error) {
      console.error('Error fetching article:', error)
      setError('Article not found or unable to load.')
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

  if (loading) {
    return (
      <div className="min-h-screen pt-16 bg-grey">
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-xl text-gray-600">Loading article...</div>
        </div>
        <Footer />
      </div>
    )
  }

  if (error || !article) {
    return (
      <div className="min-h-screen pt-16 bg-grey">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="bg-white rounded-lg shadow-lg p-8 text-center">
            <h1 className="text-2xl font-semibold text-dark mb-4">Article Not Found</h1>
            <p className="text-gray-600 mb-6">{error || 'The article you are looking for does not exist.'}</p>
            <Link
              to="/"
              className="inline-block px-6 py-2 bg-primary text-white rounded-md hover:bg-opacity-90 transition-all duration-200"
            >
              Back to Home
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen pt-16 bg-grey">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="mb-6 text-primary hover:text-opacity-80 transition-colors duration-200 flex items-center"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back
        </button>

        {/* Article Card */}
        <article className="bg-white rounded-lg shadow-lg overflow-hidden">
          {article.image_url && (
            <img
              src={article.image_url}
              alt={article.title}
              className="w-full h-96 object-cover"
            />
          )}
          
          <div className="p-8 md:p-12">
            {/* Date */}
            <p className="text-sm text-gray-500 mb-4">
              {formatDate(article.published_at)}
            </p>

            {/* Title */}
            <h1 className="text-3xl md:text-4xl font-semibold text-dark mb-6">
              {article.title}
            </h1>

            {/* Summary/Subtitle */}
            {article.summary && (
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                {article.summary}
              </p>
            )}

            {/* Content */}
            <div className="prose prose-lg max-w-none">
              {article.content ? (
                <div 
                  className="text-gray-700 leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: article.content }}
                />
              ) : article.body ? (
                <div 
                  className="text-gray-700 leading-relaxed whitespace-pre-wrap"
                >
                  {article.body}
                </div>
              ) : article.summary ? (
                <div className="text-gray-700 leading-relaxed">
                  <p className="text-lg mb-4">{article.summary}</p>
                  <div className="bg-grey p-4 rounded-lg mt-6">
                    <p className="text-sm text-gray-600 italic">
                      <strong>Note:</strong> Full article content is not available. Add a 'content' or 'body' field 
                      to your news table in Supabase to store the full article text.
                    </p>
                  </div>
                </div>
              ) : (
                <p className="text-gray-600">
                  Article content is not available. Please add content to this article in Supabase.
                </p>
              )}
            </div>

            {/* Divider */}
            <div className="border-t border-gray-200 mt-8 pt-8">
              <Link
                to="/"
                className="inline-block px-6 py-2 bg-primary text-white rounded-md hover:bg-opacity-90 transition-all duration-200"
              >
                Back to News
              </Link>
            </div>
          </div>
        </article>
      </div>
      <Footer />
    </div>
  )
}

export default NewsDetail

