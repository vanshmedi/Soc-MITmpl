import { useState, useEffect, useRef } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { supabase } from '../lib/supabaseClient'

function Navbar({ user, supabaseReady }) {
  const [showLogin, setShowLogin] = useState(false)
  const [showMobileMenu, setShowMobileMenu] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()
  const loginRef = useRef(null)

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (loginRef.current && !loginRef.current.contains(event.target)) {
        setShowLogin(false)
      }
    }

    if (showLogin) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [showLogin])

  const handleLogin = async (e) => {
    e.preventDefault()
    setError('')

    if (!supabase) {
      setError('Supabase is not configured. Please check your environment variables.')
      return
    }

    setLoading(true)

    const { data, error: signInError } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    setLoading(false)

    if (signInError) {
      setError(signInError.message)
    } else if (data.user) {
      setShowLogin(false)
      navigate('/dashboard')
    }
  }

  const handleLogout = async () => {
    if (!supabase) {
      return
    }
    await supabase.auth.signOut()
    navigate('/')
  }

  const isActive = (path) => location.pathname === path

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo/Brand */}
          <Link to="/" className="flex items-center hover:opacity-80 transition-opacity">
            <img src="https://conference.manipal.edu/NHCE/images/MIT%20logo%20latest.jpg" alt="MIT Logo" className="h-10 w-auto mr-3" />
            <span className="text-xl font-semibold text-dark">School of Computing</span>
          </Link>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {/* Main Navigation Links */}
            <div className="flex items-center space-x-6">
              <Link
                to="/"
                className={`text-sm font-medium transition-colors duration-200 ${
                  isActive('/') 
                    ? 'text-primary border-b-2 border-primary pb-1' 
                    : 'text-dark hover:text-primary'
                }`}
              >
                Home
              </Link>
              <Link
                to="/faculty"
                className={`text-sm font-medium transition-colors duration-200 ${
                  isActive('/faculty') 
                    ? 'text-primary border-b-2 border-primary pb-1' 
                    : 'text-dark hover:text-primary'
                }`}
              >
                Faculty
              </Link>
              <Link
                to="/about"
                className={`text-sm font-medium transition-colors duration-200 ${
                  isActive('/about') 
                    ? 'text-primary border-b-2 border-primary pb-1' 
                    : 'text-dark hover:text-primary'
                }`}
              >
                About
              </Link>
              {user && (
                <Link
                  to="/dashboard"
                  className={`text-sm font-medium transition-colors duration-200 ${
                    isActive('/dashboard') 
                      ? 'text-primary border-b-2 border-primary pb-1' 
                      : 'text-dark hover:text-primary'
                  }`}
                >
                  Dashboard
                </Link>
              )}
            </div>

            {/* Auth Buttons */}
            <div className="flex items-center space-x-4 ml-6 pl-6 border-l border-gray-200 relative">
              {user ? (
                <>
                  <span className="text-sm text-dark hidden lg:inline">Welcome, {user.email?.split('@')[0]}</span>
                  <button
                    onClick={handleLogout}
                    className="px-4 py-2 bg-primary text-white rounded-md hover:bg-opacity-90 transition-all duration-200 text-sm font-medium"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => setShowLogin(!showLogin)}
                    className="px-4 py-2 text-dark hover:text-primary transition-colors duration-200 text-sm font-medium"
                  >
                    Login
                  </button>
                  <Link
                    to="/register"
                    className="px-4 py-2 bg-primary text-white rounded-md hover:bg-opacity-90 transition-all duration-200 text-sm font-medium"
                  >
                    Register
                  </Link>
                  {showLogin && (
                    <div ref={loginRef} className="absolute top-16 right-0 bg-white p-6 rounded-lg shadow-xl border border-gray-200 w-80 z-50">
                      <h3 className="text-lg font-semibold mb-4 text-dark">Login</h3>
                      <form onSubmit={handleLogin}>
                        <div className="mb-4">
                          <label className="block text-sm font-medium mb-2 text-dark">Email</label>
                          <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary transition-all duration-200"
                            required
                          />
                        </div>
                        <div className="mb-4">
                          <label className="block text-sm font-medium mb-2 text-dark">Password</label>
                          <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary transition-all duration-200"
                            required
                          />
                        </div>
                        {error && (
                          <div className="mb-4 text-red-600 text-sm">{error}</div>
                        )}
                        {!supabaseReady && (
                          <div className="mb-4 text-red-600 text-sm">
                            Supabase environment variables are missing. Update your `.env.local` file.
                          </div>
                        )}
                        <button
                          type="submit"
                          disabled={loading || !supabaseReady}
                          className="w-full px-4 py-2 bg-primary text-white rounded-md hover:bg-opacity-90 transition-all duration-200 disabled:opacity-50 text-sm font-medium"
                        >
                          {loading ? 'Signing in...' : 'Sign In'}
                        </button>
                      </form>
                      <button
                        onClick={() => setShowLogin(false)}
                        className="mt-2 text-sm text-gray-600 hover:text-gray-800 transition-colors duration-200"
                      >
                        Cancel
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setShowMobileMenu(!showMobileMenu)}
            className="md:hidden p-2 text-dark hover:text-primary transition-colors duration-200"
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {showMobileMenu ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation Menu */}
        {showMobileMenu && (
          <div className="md:hidden border-t border-gray-200 py-4">
            <div className="flex flex-col space-y-4">
              <Link
                to="/"
                onClick={() => setShowMobileMenu(false)}
                className={`text-sm font-medium transition-colors duration-200 ${
                  isActive('/') ? 'text-primary' : 'text-dark hover:text-primary'
                }`}
              >
                Home
              </Link>
              <Link
                to="/faculty"
                onClick={() => setShowMobileMenu(false)}
                className={`text-sm font-medium transition-colors duration-200 ${
                  isActive('/faculty') ? 'text-primary' : 'text-dark hover:text-primary'
                }`}
              >
                Faculty
              </Link>
              <Link
                to="/about"
                onClick={() => setShowMobileMenu(false)}
                className={`text-sm font-medium transition-colors duration-200 ${
                  isActive('/about') ? 'text-primary' : 'text-dark hover:text-primary'
                }`}
              >
                About
              </Link>
              {user && (
                <Link
                  to="/dashboard"
                  onClick={() => setShowMobileMenu(false)}
                  className={`text-sm font-medium transition-colors duration-200 ${
                    isActive('/dashboard') ? 'text-primary' : 'text-dark hover:text-primary'
                  }`}
                >
                  Dashboard
                </Link>
              )}
              <div className="pt-4 border-t border-gray-200 flex flex-col space-y-2">
                {user ? (
                  <>
                    <span className="text-sm text-dark">Welcome, {user.email?.split('@')[0]}</span>
                    <button
                      onClick={() => {
                        handleLogout()
                        setShowMobileMenu(false)
                      }}
                      className="px-4 py-2 bg-primary text-white rounded-md hover:bg-opacity-90 transition-all duration-200 text-sm font-medium text-left"
                    >
                      Logout
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => {
                        setShowLogin(!showLogin)
                        setShowMobileMenu(false)
                      }}
                      className="px-4 py-2 text-dark hover:text-primary transition-colors duration-200 text-sm font-medium text-left"
                    >
                      Login
                    </button>
                    <Link
                      to="/register"
                      onClick={() => setShowMobileMenu(false)}
                      className="px-4 py-2 bg-primary text-white rounded-md hover:bg-opacity-90 transition-all duration-200 text-sm font-medium text-center"
                    >
                      Register
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar

