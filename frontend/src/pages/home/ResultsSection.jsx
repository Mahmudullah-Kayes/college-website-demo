import React from 'react'
import { Link } from 'react-router-dom'

const ResultsSection = () => {
  return (
    <div className="py-4 h-full">
      <div className="h-full">
        <div className="border-b-2 border-blue-600 mb-4 pb-1">
          <h2 className="text-2xl font-bold text-gray-900 inline-block bg-gray-100 px-2 -ml-2">
            <span className="text-blue-600 mr-1">◆</span> 
            Exam Results
          </h2>
        </div>
        
        <div className="bg-white shadow border-2 border-blue-200 overflow-hidden h-[calc(100%-42px)]">
          <div className="bg-blue-700 text-white py-1 px-3">
            <h3 className="font-bold text-center">Latest Results</h3>
          </div>
          
          <div className="p-3">
            <div className="bg-blue-50 p-3 mb-3 text-center text-sm border border-blue-100">
              <p className="text-gray-800">
                Results for HSC internal and board exams will be published here.
              </p>
            </div>
            
            <div className="divide-y divide-gray-200 mb-3">
              <div className="py-2 flex items-center">
                <span className="inline-block w-3 h-3 bg-blue-600 rounded-full mr-2"></span>
                <span className="text-blue-600 text-sm cursor-pointer hover:underline">
                  HSC Pre-Test Examination Results - April 2024
                </span>
                <span className="ml-2 bg-red-100 text-red-800 text-xs px-1">NEW</span>
              </div>
              <div className="py-2 flex items-center">
                <span className="inline-block w-3 h-3 bg-blue-600 rounded-full mr-2"></span>
                <span className="text-blue-600 text-sm cursor-pointer hover:underline">
                  Class 11 Final Examination Results - March 2024
                </span>
              </div>
              <div className="py-2 flex items-center">
                <span className="inline-block w-3 h-3 bg-blue-600 rounded-full mr-2"></span>
                <span className="text-blue-600 text-sm cursor-pointer hover:underline">
                  HSC Model Test Results - February 2024
                </span>
              </div>
            </div>
          </div>
          
          <div className="bg-gray-100 px-4 py-2 text-center border-t border-gray-300">
            <Link 
              to="/results" 
              className="inline-block bg-blue-600 text-white font-bold py-1 px-4 text-sm hover:bg-blue-700"
            >
              CHECK RESULTS
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ResultsSection 