import React from 'react'
import { Link } from 'react-router-dom'

const Announcements = () => {
  // Sample notices - in a real app, these would come from an API
  const notices = [
    {
      id: 1,
      title: "Form Fill-up for HSC Exam 2025 – Deadline June 20",
      date: "May 15, 2024"
    },
    {
      id: 2,
      title: "Annual Sports Day Schedule Released",
      date: "May 10, 2024"
    },
    {
      id: 3,
      title: "Science Fair 2024 - Registration Open",
      date: "May 5, 2024"
    },
    {
      id: 4,
      title: "Holiday Notice: Eid-ul-Fitr",
      date: "April 28, 2024"
    }
  ]

  return (
    <div className="py-4 h-full">
      <div className="h-full">
        <div className="border-b-2 border-red-600 mb-4 pb-1">
          <h2 className="text-2xl font-bold text-gray-900 inline-block bg-gray-100 px-2 -ml-2">
            <span className="text-red-600 mr-1">◆</span> 
            Announcements
          </h2>
        </div>
        
        <div className="bg-white shadow border-2 border-red-200 overflow-hidden h-[calc(100%-42px)]">
          <div className="bg-red-700 text-white py-1 px-3">
            <h3 className="font-bold text-center">Latest Updates</h3>
          </div>
          
          <div className="overflow-auto max-h-[400px]">
            <marquee direction="up" scrollamount="2" className="py-1">
              {notices.map((notice) => (
                <div key={notice.id} className="p-2 hover:bg-red-50 border-b border-gray-200">
                  <div className="flex items-start">
                    <div className="flex-shrink-0 pt-1">
                      <span className="text-red-600 font-bold">►</span>
                    </div>
                    <div className="ml-2 flex-1">
                      <p className="text-sm font-medium text-gray-900">{notice.title}</p>
                      <p className="mt-1 text-xs text-gray-500">{notice.date}</p>
                    </div>
                  </div>
                </div>
              ))}
            </marquee>
          </div>
          
          <div className="bg-gray-100 px-4 py-2 text-center border-t border-gray-300">
            <Link 
              to="/notice" 
              className="inline-flex items-center text-sm font-medium text-red-600 hover:text-red-800"
            >
              View All Announcements
              <svg className="ml-1 w-4 h-4" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd"></path>
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Announcements 