import React from 'react'
import { Link } from 'react-router-dom'

const Achievements = () => {
  const achievements = [
    {
      id: 1,
      title: 'National Science Fair First Prize',
      date: 'March 5, 2023',
      image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80'
    },
    {
      id: 2,
      title: 'Outstanding Results in HSC 2023',
      date: 'October 15, 2023',
      image: 'https://images.unsplash.com/photo-1627556704290-2b1f5853ff78?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80'
    },
    {
      id: 3,
      title: 'Inter-College Sports Championship',
      date: 'December 8, 2023',
      image: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1073&q=80'
    }
  ]

  return (
    <div className="py-4 h-full">
      <div className="h-full">
        <div className="border-b-2 border-purple-600 mb-4 pb-1">
          <h2 className="text-2xl font-bold text-gray-900 inline-block bg-gray-100 px-2 -ml-2">
            <span className="text-purple-600 mr-1">◆</span> 
            Achievements
          </h2>
        </div>
        
        <div className="bg-white shadow border-2 border-purple-200 overflow-hidden h-[calc(100%-42px)]">
          <div className="bg-purple-700 text-white py-1 px-3">
            <h3 className="font-bold text-center">Recent Highlights</h3>
          </div>
          
          <div className="p-3">
            <div className="grid grid-cols-3 gap-3">
              {achievements.map((achievement) => (
                <div 
                  key={achievement.id} 
                  className="border border-gray-200 bg-white hover:shadow-md transition-shadow overflow-hidden"
                >
                  <div className="h-[130px] overflow-hidden">
                    <img 
                      src={achievement.image} 
                      alt={achievement.title} 
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-2">
                    <h3 className="text-sm font-bold text-gray-900 mb-1">{achievement.title}</h3>
                    <p className="text-xs text-gray-500">{achievement.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-gray-100 px-4 py-2 text-center border-t border-gray-300">
            <Link 
              to="/achievements" 
              className="inline-block bg-purple-600 text-white font-bold py-1 px-4 text-sm hover:bg-purple-700"
            >
              VIEW MORE
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Achievements 