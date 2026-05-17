import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="bg-blue-900 text-white">
      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h2 className="text-lg font-semibold mb-4">College Name</h2>
            <p className="text-sm text-gray-300">
              Providing quality education and fostering excellence in academics and extracurricular activities.
            </p>
          </div>
          
          <div>
            <h2 className="text-lg font-semibold mb-4">Quick Links</h2>
            <ul className="space-y-2">
              <li><Link to="/about" className="text-sm text-gray-300 hover:text-white">About Us</Link></li>
              <li><Link to="/admission" className="text-sm text-gray-300 hover:text-white">Admission</Link></li>
              <li><Link to="/results" className="text-sm text-gray-300 hover:text-white">Results</Link></li>
              <li><Link to="/contact" className="text-sm text-gray-300 hover:text-white">Contact</Link></li>
            </ul>
          </div>
          
          <div>
            <h2 className="text-lg font-semibold mb-4">Contact Info</h2>
            <address className="not-italic text-sm text-gray-300">
              <p>123 College Road</p>
              <p>City, State 12345</p>
              <p className="mt-2">Email: info@collegename.edu</p>
              <p>Phone: (123) 456-7890</p>
            </address>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-6 text-center text-sm text-gray-300">
          <p>&copy; {new Date().getFullYear()} College Name. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer 