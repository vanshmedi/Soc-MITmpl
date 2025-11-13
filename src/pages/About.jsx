import Footer from '../components/Footer'

function About() {
  return (
    <div className="min-h-screen pt-16">
      <section className="w-full bg-white py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-semibold text-dark mb-8 text-center">
            About School of Computing
          </h1>
          
          <div className="prose prose-lg max-w-none">
            <div className="space-y-6 text-gray-700 leading-relaxed">
              <p className="text-lg">
                The School of Computing at Manipal Institute of Technology is dedicated to excellence 
                in computer science education and research. We strive to prepare our students for 
                successful careers in the rapidly evolving field of technology.
              </p>
              
              <h2 className="text-2xl font-semibold text-dark mt-8 mb-4">Our Mission</h2>
              <p>
                To provide world-class education in computer science and engineering, fostering 
                innovation, research, and ethical practices that contribute to the advancement 
                of technology and society.
              </p>
              
              <h2 className="text-2xl font-semibold text-dark mt-8 mb-4">Our Vision</h2>
              <p>
                To be a globally recognized center of excellence in computer science education 
                and research, producing graduates who are leaders in their fields and contribute 
                meaningfully to the technological landscape.
              </p>
              
              <h2 className="text-2xl font-semibold text-dark mt-8 mb-4">Programs</h2>
              <p>
                We offer comprehensive undergraduate and postgraduate programs in computer science 
                and engineering, covering areas such as:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Artificial Intelligence and Machine Learning</li>
                <li>Cybersecurity</li>
                <li>Software Engineering</li>
                <li>Data Science</li>
                <li>Cloud Computing</li>
                <li>Blockchain Technology</li>
              </ul>
              
              <h2 className="text-2xl font-semibold text-dark mt-8 mb-4">Contact Information</h2>
              <div className="bg-grey p-6 rounded-lg">
                <p className="mb-2">
                  <strong>School of Computer Engineering,</strong>
                </p>
                <p className="mb-2">Manipal Institute of Technology</p>
                <p className="mb-2">Manipal, Karnataka - 576104</p>
                <p className="mb-2">Phone: +91 820 2925000</p>
                <p>Email: cse@manipal.edu</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  )
}

export default About

