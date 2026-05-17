import React from 'react'
import { Link } from 'react-router-dom'

const Programs = () => {
  const programs = [
    {
      id: 1,
      title: 'Science',
      icon: '🔬',
      description: 'Physics, Chemistry, Biology, Higher Math',
      features: ['Well-equipped labs', 'Experienced teachers', 'Regular practical classes']
    },
    {
      id: 2,
      title: 'Humanities',
      icon: '📚',
      description: 'History, Geography, Economics, Civics',
      features: ['Extensive library', 'Research opportunities', 'Cultural activities']
    },
    {
      id: 3,
      title: 'Business Studies',
      icon: '💼',
      description: 'Accounting, Management, Finance, Marketing',
      features: ['Business competitions', 'Entrepreneurship training', 'Industry visits']
    }
  ]

  return (
    <div className="py-4 h-full">
      <div className="h-full">
        <div className="border-b-2 border-green-600 mb-4 pb-1">
          <h2 className="text-2xl font-bold text-gray-900 inline-block bg-gray-100 px-2 -ml-2">
            <span className="text-green-600 mr-1">◆</span> 
            Academic Streams
          </h2>
        </div>
        
        <div className="bg-white shadow border-2 border-green-200 overflow-hidden">
          <div className="bg-green-700 text-white py-1 px-3">
            <h3 className="font-bold text-center">Programs We Offer</h3>
          </div>
          
          <div className="p-3">
            <div className="grid grid-cols-3 gap-3">
              {programs.map((program) => (
                <div 
                  key={program.id}
                  className="bg-gray-50 border border-gray-200 hover:border-green-300 hover:shadow-md transition-shadow"
                >
                  <div className="bg-green-50 p-3 text-center border-b border-gray-200">
                    <span className="text-3xl">{program.icon}</span>
                    <h3 className="text-lg font-bold text-green-800 mt-1">{program.title}</h3>
                  </div>
                  <div className="p-3">
                    <p className="text-sm text-gray-600 mb-2">{program.description}</p>
                    <ul className="text-xs text-gray-700 space-y-1">
                      {program.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start">
                          <span className="text-green-600 mr-1">✓</span> {feature}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-3 text-right">
                      <Link 
                        to={`/programs`} 
                        className="text-xs text-green-600 hover:text-green-800 font-medium"
                      >
                        Details →
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-gray-100 px-4 py-2 text-center border-t border-gray-300">
            <Link 
              to="/programs" 
              className="inline-flex items-center text-sm font-medium text-green-600 hover:text-green-800"
            >
              Explore All Programs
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

export default Programs 