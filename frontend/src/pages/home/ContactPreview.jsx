import React from 'react'
import { Link } from 'react-router-dom'

const ContactPreview = () => {
  return (
    <div className="py-6">
      <div className="border-b-2 border-blue-600 mb-4 pb-1">
        <h2 className="text-2xl font-bold text-gray-900 inline-block bg-gray-100 px-2 -ml-2">
          <span className="text-blue-600 mr-1">◆</span> 
          Contact Us
        </h2>
      </div>

      <div className="bg-gray-50 rounded-lg shadow-md overflow-hidden">
        <div className="md:flex">
          {/* Map */}
          <div className="md:w-1/2 h-64 md:h-auto">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3652.3701824926343!2d90.3696258!3d23.739922499999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755b8b7a55cd053%3A0xd3a93d3c4519b445!2sDhanmondi%2C%20Dhaka%201205!5e0!3m2!1sen!2sbd!4v1683594118752!5m2!1sen!2sbd" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen="" 
              loading="lazy"
              title="College Location"
              className="w-full h-full"
            ></iframe>
          </div>

          {/* Contact Info */}
          <div className="md:w-1/2 p-8">
            <div className="mb-6">
              <h3 className="text-xl font-bold text-gray-900 mb-2">College Address</h3>
              <address className="not-italic text-gray-600">
                <p>123 College Road,</p>
                <p>Dhanmondi, Dhaka 1205</p>
                <p>Bangladesh</p>
              </address>
            </div>

            <div className="mb-6">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Contact Information</h3>
              <p className="text-gray-600">Phone: +880 123-456-7890</p>
              <p className="text-gray-600">Email: info@collegename.edu.bd</p>
            </div>

            <Link 
              to="/contact" 
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition duration-300"
            >
              Contact Page
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ContactPreview 