function Hero() {
  return (
    <div className="relative w-full h-screen">
      {/* Fixed Hero Image */}
      <div className="fixed top-0 left-0 w-full h-screen -z-10">
        <img
          src="/images/hero.jpg"
          alt="MIT Manipal Campus"
          className="w-full h-full object-cover"
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        
        {/* Hero Text - Centered */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white z-0">
          <h1 className="text-6xl md:text-8xl font-serif font-bold mb-4 text-center">
            MIT
          </h1>
          <h2 className="text-2xl md:text-4xl font-serif font-semibold text-center px-4">
            School of Computing
          </h2>
          <p className="text-xl md:text-2xl mt-4 text-center px-4">
            Manipal Institute of Technology
          </p>
        </div>
      </div>

      {/* Spacer to push content below */}
      <div className="relative z-0 h-screen"></div>
    </div>
  )
}

export default Hero



