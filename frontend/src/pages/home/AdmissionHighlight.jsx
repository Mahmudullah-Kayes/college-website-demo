import React from 'react'
import { Link } from 'react-router-dom'

const AdmissionHighlight = () => {
  return (
    <div className="py-4">
      <div className="border-b-2 border-yellow-600 mb-4 pb-1">
        <h2 className="text-2xl font-bold text-gray-900 inline-block bg-gray-100 px-2 -ml-2">
          <span className="text-yellow-600 mr-1">◆</span> 
          Admission 2025
        </h2>
      </div>

      <div className="bg-gradient-to-r from-yellow-700 to-yellow-500 shadow-md overflow-hidden">
        <div className="p-4 flex flex-col md:flex-row items-center">
          <div className="w-full md:w-1/2 mb-4 md:mb-0 text-center md:text-left">
            <div className="md:flex md:items-center md:justify-start">
              <img 
                src="https://i.ibb.co/MgcvBht/admission.png" 
                alt="Admission" 
                className="h-24 inline-block"
              />
              <h2 className="text-2xl font-bold text-white ml-0 md:ml-4">
                ADMISSIONS <br />
                <span className="text-yellow-200 text-lg">NOW OPEN!</span>
              </h2>
            </div>
          </div>
          
          <div className="w-full md:w-1/2 md:pl-4 text-white">
            <div className="bg-black bg-opacity-20 p-3 rounded-sm">
              <table className="w-full text-sm">
                <tbody>
                  <tr>
                    <td className="py-1 pr-2 font-bold">Start Date:</td>
                    <td className="py-1">June 1, 2024</td>
                  </tr>
                  <tr>
                    <td className="py-1 pr-2 font-bold">Deadline:</td>
                    <td className="py-1">August 15, 2024</td>
                  </tr>
                  <tr>
                    <td className="py-1 pr-2 font-bold">Minimum GPA:</td>
                    <td className="py-1">3.5 in SSC</td>
                  </tr>
                  <tr>
                    <td className="py-1 pr-2 font-bold">Forms:</td>
                    <td className="py-1">Online/Offline Available</td>
                  </tr>
                </tbody>
              </table>
              
              <div className="mt-3 text-center">
                <Link 
                  to="/admission" 
                  className="inline-block bg-white text-yellow-700 font-bold py-1 px-4 text-sm hover:bg-yellow-100"
                >
                  MORE DETAILS
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdmissionHighlight 