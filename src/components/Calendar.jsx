import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabaseClient'

function Calendar() {
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedDate, setSelectedDate] = useState(new Date())
  const [error, setError] = useState('')

  useEffect(() => {
    if (!supabase) {
      setError('Supabase configuration is missing.')
      setLoading(false)
      return
    }

    fetchEvents()
  }, [])

  const fetchEvents = async () => {
    try {
      const { data, error } = await supabase
        .from('events')
        .select('*')
        .order('date', { ascending: true })

      if (error) throw error
      
      // Filter out past events
      const today = new Date()
      today.setHours(0, 0, 0, 0)
      const upcomingEvents = (data || []).filter(event => {
        const eventDate = new Date(event.date)
        eventDate.setHours(0, 0, 0, 0)
        return eventDate >= today
      })
      
      setEvents(upcomingEvents)
    } catch (error) {
      console.error('Error fetching events:', error)
      setError('Unable to load events at this time.')
    } finally {
      setLoading(false)
    }
  }

  const getDaysInMonth = (date) => {
    const year = date.getFullYear()
    const month = date.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const daysInMonth = lastDay.getDate()
    const startingDayOfWeek = firstDay.getDay()

    const days = []
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null)
    }

    // Add all days of the month
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(new Date(year, month, i))
    }

    return days
  }

  const getEventsForDate = (date) => {
    if (!date) return []
    const dateStr = date.toISOString().split('T')[0]
    return events.filter(event => {
      const eventDate = new Date(event.date).toISOString().split('T')[0]
      return eventDate === dateStr
    })
  }

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ]

  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

  const prevMonth = () => {
    setSelectedDate(new Date(selectedDate.getFullYear(), selectedDate.getMonth() - 1, 1))
  }

  const nextMonth = () => {
    setSelectedDate(new Date(selectedDate.getFullYear(), selectedDate.getMonth() + 1, 1))
  }

  const days = getDaysInMonth(selectedDate)

  return (
    <section className="w-full bg-grey py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl md:text-5xl font-serif font-bold text-dark mb-12 text-center">
          Calendar
        </h2>

        <div className="bg-white rounded-lg shadow-lg p-8 max-w-4xl mx-auto">
          {/* Calendar Header */}
          <div className="flex items-center justify-between mb-8">
            <button
              onClick={prevMonth}
              className="px-4 py-2 bg-primary text-white rounded-md hover:bg-opacity-90 transition"
            >
              ← Previous
            </button>
            <h3 className="text-2xl font-serif font-semibold text-dark">
              {monthNames[selectedDate.getMonth()]} {selectedDate.getFullYear()}
            </h3>
            <button
              onClick={nextMonth}
              className="px-4 py-2 bg-primary text-white rounded-md hover:bg-opacity-90 transition"
            >
              Next →
            </button>
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-2 mb-8">
            {dayNames.map((day) => (
              <div
                key={day}
                className="text-center font-semibold text-dark py-2"
              >
                {day}
              </div>
            ))}
            {days.map((day, index) => {
              const dayEvents = getEventsForDate(day)
              const isToday = day && day.toDateString() === new Date().toDateString()
              
              return (
                <div
                  key={index}
                  className={`min-h-24 p-2 border border-gray-200 rounded ${
                    day ? 'bg-white' : 'bg-gray-50'
                  } ${isToday ? 'ring-2 ring-primary' : ''}`}
                >
                  {day && (
                    <>
                      <div className="flex items-center justify-between mb-1">
                        <div className={`text-sm font-medium ${isToday ? 'text-primary' : 'text-dark'}`}>
                          {day.getDate()}
                        </div>
                        {dayEvents.length > 0 && (
                          <div className="w-2 h-2 bg-primary rounded-full"></div>
                        )}
                      </div>
                      {dayEvents.length > 0 && (
                        <div className="space-y-1">
                          {dayEvents.slice(0, 2).map((event) => (
                            <div
                              key={event.id}
                              className="text-xs bg-primary text-white px-2 py-1 rounded truncate"
                              title={event.title}
                            >
                              {event.title}
                            </div>
                          ))}
                          {dayEvents.length > 2 && (
                            <div className="text-xs text-primary font-medium">
                              +{dayEvents.length - 2} more
                            </div>
                          )}
                        </div>
                      )}
                    </>
                  )}
                </div>
              )
            })}
          </div>

          {/* Upcoming Events List */}
          {loading ? (
            <div className="text-center text-gray-600">Loading events...</div>
          ) : error ? (
            <div className="text-center text-gray-600">{error}</div>
          ) : events.length > 0 ? (
            <div className="border-t pt-8">
              <h4 className="text-xl font-serif font-semibold text-dark mb-4">
                Upcoming Events
              </h4>
              <div className="space-y-4">
                {events.slice(0, 5).map((event) => (
                  <div key={event.id} className="flex items-start space-x-4 p-4 bg-grey rounded-lg">
                    <div className="flex-shrink-0">
                      <div className="text-center">
                        <div className="text-2xl font-serif font-bold text-primary">
                          {new Date(event.date).getDate()}
                        </div>
                        <div className="text-sm text-gray-600">
                          {monthNames[new Date(event.date).getMonth()].substring(0, 3)}
                        </div>
                      </div>
                    </div>
                    <div className="flex-1">
                      <h5 className="font-semibold text-dark mb-1">{event.title}</h5>
                      {event.location && (
                        <p className="text-sm text-gray-600 mb-1">📍 {event.location}</p>
                      )}
                      {event.description && (
                        <p className="text-sm text-gray-700">{event.description}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="text-center text-gray-600 border-t pt-8">
              <p>No upcoming events scheduled.</p>
              <p className="mt-2 text-sm">Add events in Supabase to see them here.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default Calendar



