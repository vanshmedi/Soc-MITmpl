import Hero from '../components/Hero'
import Research from '../components/Research'
import Faculty from '../components/Faculty'
import News from '../components/News'
import Calendar from '../components/Calendar'
import Footer from '../components/Footer'

function Home() {
  return (
    <div className="min-h-screen">
      <Hero />
      {/* Sticky Orange Bar - Sticks to top after scrolling past hero */}
      <div className="sticky top-16 z-40 bg-primary py-4 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-xl md:text-2xl font-serif font-semibold text-white text-center">
            School of Computing, MIT Manipal
          </h3>
        </div>
      </div>
      <Research />
      <Faculty />
      <News />
      <Calendar />
      <Footer />
    </div>
  )
}

export default Home



