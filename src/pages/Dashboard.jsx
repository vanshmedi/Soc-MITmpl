function Dashboard() {
  return (
    <div className="min-h-screen bg-grey pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-lg p-8 md:p-12 text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-dark mb-4">
            Dashboard
          </h1>
          <div className="w-24 h-1 bg-primary mx-auto mb-8"></div>
          <p className="text-xl text-gray-700 mb-8">
            Work in Progress
          </p>
          <p className="text-gray-600">
            This dashboard is currently under development. 
            Content management features will be available here soon.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Dashboard



