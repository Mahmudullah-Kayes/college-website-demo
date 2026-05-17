import React from 'react'
import { Link } from 'react-router-dom'

const Hero = () => {
  return (
    <div className="relative bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-900 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" 
          style={{
            backgroundImage: "url('https://www.transparenttextures.com/patterns/cubes.png')",
            backgroundRepeat: 'repeat'
          }}
        ></div>
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
        <div className="md:flex md:items-center md:justify-between">
          <div className="md:w-1/2 text-center md:text-left">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight">
              <span className="block text-white">Shaping Future</span>
              <span className="block text-blue-300 mt-1">Building Excellence</span>
            </h1>
            
            <p className="mt-6 text-xl text-blue-100 max-w-lg mx-auto md:mx-0">
              Empowering students through quality education and holistic development since 1985.
            </p>
            
            <div className="mt-10 flex flex-col sm:flex-row sm:justify-center md:justify-start gap-4">
              <Link 
                to="/admission" 
                className="px-8 py-3 text-base font-medium rounded-lg text-white bg-blue-600 hover:bg-blue-500 transition shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                Apply for Admission
              </Link>
              <Link 
                to="/programs" 
                className="px-8 py-3 text-base font-medium rounded-lg text-blue-600 bg-white hover:bg-gray-50 transition shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                Explore Programs
              </Link>
            </div>
          </div>
          
          <div className="hidden md:block md:w-1/2 mt-10 md:mt-0">
            <div className="relative ml-auto h-96 w-96">
              <div className="absolute top-0 right-0 h-80 w-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
              <div className="absolute top-0 right-32 h-72 w-72 bg-indigo-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
              <div className="absolute top-12 right-12 h-72 w-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
              <div className="relative h-full w-full rounded-2xl overflow-hidden shadow-2xl transform -rotate-6 hover:rotate-0 transition duration-700">
                <img 
                  className="object-cover h-full w-full" 
                  src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80" 
                  alt="College Students"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Curved bottom */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 120" className="text-gray-100 fill-current">
          <path d="M0,64L80,80C160,96,320,128,480,128C640,128,800,96,960,80C1120,64,1280,64,1360,64L1440,64L1440,320L1360,320C1280,320,1120,320,960,320C800,320,640,320,480,320C320,320,160,320,80,320L0,320Z"></path>
        </svg>
      </div>
    </div>
  )
}

export default Hero

// Add the required animations to the global CSS
const styleTag = document.createElement('style');
styleTag.textContent = `
  @keyframes blob {
    0% {
      transform: translate(0px, 0px) scale(1);
    }
    33% {
      transform: translate(30px, -50px) scale(1.1);
    }
    66% {
      transform: translate(-20px, 20px) scale(0.9);
    }
    100% {
      transform: translate(0px, 0px) scale(1);
    }
  }
  .animate-blob {
    animation: blob 7s infinite;
  }
  .animation-delay-2000 {
    animation-delay: 2s;
  }
  .animation-delay-4000 {
    animation-delay: 4s;
  }
`;
document.head.appendChild(styleTag); 