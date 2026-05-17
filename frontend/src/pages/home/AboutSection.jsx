import React from 'react'
import { Link } from 'react-router-dom'

const AboutSection = () => {
  return (
    <div className="py-6 bg-white">
      <div className="max-w-full mx-auto px-2 sm:px-4">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl relative inline-block">
            Who We Are
            <span className="absolute bottom-0 left-0 w-full h-1 bg-red-600 transform -translate-y-1"></span>
          </h2>
          <div className="mt-6 text-base text-gray-700 max-w-5xl mx-auto px-2">
            <p>
              Established in 1985, our college has been a beacon of academic excellence in Bangladesh for over three decades. 
              We take pride in providing quality education that balances academic rigor with character development. 
              Our dedicated faculty members are committed to nurturing the potential of every student and preparing them for future success.
            </p>
            <div className="mt-4">
              <Link 
                to="/about" 
                className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium"
              >
                Read More
                <svg className="ml-2 w-4 h-4" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                  <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd"></path>
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AboutSection 