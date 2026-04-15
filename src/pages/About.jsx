import { FaHeart, FaEye, FaHandshake, FaAward } from 'react-icons/fa'

const About = () => {
  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">About MediCare</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We are dedicated to revolutionizing healthcare by connecting patients with the best medical professionals 
            through our innovative digital platform.
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          <div className="card">
            <FaHeart className="text-4xl text-red-500 mb-4" />
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Our Mission</h2>
            <p className="text-gray-600">
              To make quality healthcare accessible to everyone by providing a seamless platform that connects 
              patients with qualified healthcare professionals, ensuring timely and efficient medical care.
            </p>
          </div>
          
          <div className="card">
            <FaEye className="text-4xl text-primary-500 mb-4" />
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Our Vision</h2>
            <p className="text-gray-600">
              To become the leading healthcare platform that transforms the way people access and receive medical care, 
              making healthcare more convenient, transparent, and patient-centric.
            </p>
          </div>
        </div>

        {/* Values */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <FaHandshake className="text-4xl text-secondary-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Trust</h3>
              <p className="text-gray-600">
                Building trust through transparency, reliability, and maintaining the highest standards of medical ethics.
              </p>
            </div>
            
            <div className="text-center">
              <FaAward className="text-4xl text-accent-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Excellence</h3>
              <p className="text-gray-600">
                Committed to delivering exceptional healthcare services and continuously improving patient outcomes.
              </p>
            </div>
            
            <div className="text-center">
              <FaHeart className="text-4xl text-red-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Compassion</h3>
              <p className="text-gray-600">
                Providing care with empathy and understanding, putting patient well-being at the center of everything we do.
              </p>
            </div>
          </div>
        </div>

        {/* Team Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Our Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card text-center">
              <img 
                src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=200&h=200&fit=crop&crop=face" 
                alt="CEO" 
                className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
              />
              <h3 className="text-xl font-semibold text-gray-800">Dr. Sarah Johnson</h3>
              <p className="text-primary-500 font-medium">CEO & Founder</p>
              <p className="text-gray-600 mt-2">
                Leading healthcare innovation with 15+ years of medical experience.
              </p>
            </div>
            
            <div className="card text-center">
              <img 
                src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200&h=200&fit=crop&crop=face" 
                alt="CTO" 
                className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
              />
              <h3 className="text-xl font-semibold text-gray-800">Michael Chen</h3>
              <p className="text-primary-500 font-medium">CTO</p>
              <p className="text-gray-600 mt-2">
                Technology expert building scalable healthcare solutions.
              </p>
            </div>
            
            <div className="card text-center">
              <img 
                src="https://images.unsplash.com/photo-1594824475317-29bb4b71e0dc?w=200&h=200&fit=crop&crop=face" 
                alt="CMO" 
                className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
              />
              <h3 className="text-xl font-semibold text-gray-800">Dr. Emily Rodriguez</h3>
              <p className="text-primary-500 font-medium">Chief Medical Officer</p>
              <p className="text-gray-600 mt-2">
                Ensuring medical excellence and quality standards across our platform.
              </p>
            </div>
          </div>
        </div>

        {/* Story Section */}
        <div className="card">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Story</h2>
          <p className="text-gray-600 mb-4">
            MediCare was founded in 2020 with a simple yet powerful vision: to make healthcare more accessible 
            and convenient for everyone. Our founders, a team of healthcare professionals and technology experts, 
            recognized the challenges patients face in finding and booking appointments with the right doctors.
          </p>
          <p className="text-gray-600 mb-4">
            Starting as a small startup, we have grown into a comprehensive healthcare platform serving thousands 
            of patients and hundreds of healthcare providers. Our commitment to innovation and patient-centric 
            care has made us a trusted name in digital healthcare.
          </p>
          <p className="text-gray-600">
            Today, MediCare continues to evolve, incorporating the latest technologies and medical practices to 
            provide the best possible healthcare experience for our users. We remain dedicated to our mission 
            of making quality healthcare accessible to all.
          </p>
        </div>
      </div>
    </div>
  )
}

export default About