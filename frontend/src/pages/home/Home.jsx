import React from 'react'
import Hero from './Hero'
import { Link } from 'react-router-dom'
import { ArrowRightIcon, CalendarIcon, CheckCircleIcon, AcademicCapIcon, UserGroupIcon, BookOpenIcon, ChartBarIcon, BriefcaseIcon, LightBulbIcon, StarIcon } from '@heroicons/react/24/outline'

const Home = () => {
  // Sample data for the components
  const announcements = [
    { id: 1, title: "Form Fill-up for HSC Exam 2025 – Deadline June 20", date: "May 15, 2024" },
    { id: 2, title: "Annual Sports Day Schedule Released", date: "May 10, 2024" },
    { id: 3, title: "Science Fair 2024 - Registration Open", date: "May 5, 2024" }
  ];
  
  const programs = [
    { id: 1, title: 'Science', icon: <AcademicCapIcon className="h-10 w-10" />, color: 'bg-blue-50 text-blue-600' },
    { id: 2, title: 'Humanities', icon: <BookOpenIcon className="h-10 w-10" />, color: 'bg-amber-50 text-amber-600' },
    { id: 3, title: 'Business Studies', icon: <UserGroupIcon className="h-10 w-10" />, color: 'bg-emerald-50 text-emerald-600' }
  ];
  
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
  ];
  
  const corePrinciples = [
    { 
      icon: <StarIcon className="h-8 w-8 text-yellow-500" />,
      title: 'Academic Excellence',
      description: 'Our rigorous curriculum and dedicated faculty ensure students achieve their highest potential.'
    },
    { 
      icon: <LightBulbIcon className="h-8 w-8 text-blue-500" />,
      title: 'Innovation',
      description: 'We embrace modern teaching methods and technologies to prepare students for the future.'
    },
    { 
      icon: <BriefcaseIcon className="h-8 w-8 text-green-500" />,
      title: 'Character Development',
      description: 'We focus on building strong moral values, leadership skills, and social responsibility.'
    },
    { 
      icon: <ChartBarIcon className="h-8 w-8 text-purple-500" />,
      title: 'Continuous Growth',
      description: 'We encourage lifelong learning and continuous improvement in all aspects of education.'
    }
  ];

  return (
    <div className="bg-gray-100">
      <Hero />
      
      {/* Stats Section */}
      <div className="relative z-10 -mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[
              { value: '1985', label: 'Founded', color: 'bg-blue-500' },
              { value: '95%', label: 'HSC Pass Rate', color: 'bg-indigo-500' },
              { value: '200+', label: 'Qualified Teachers', color: 'bg-purple-500' },
              { value: '5000+', label: 'Alumni Network', color: 'bg-violet-500' },
            ].map((stat, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden transform hover:scale-105 transition duration-300">
                <div className={`${stat.color} h-2`}></div>
                <div className="p-6 text-center">
                  <div className="text-3xl font-bold text-gray-800">{stat.value}</div>
                  <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* About Section - New Style with 10% gap */}
      <section className="py-10 bg-white">
        <div className="mx-auto w-[80%]"> {/* 10% gap on both sides */}
          {/* Section Header */}
          <div className="border-b-2 border-blue-500 pb-4 mb-8">
            <h2 className="text-3xl font-bold text-gray-800">About Our College</h2>
          </div>
          
          {/* Main Content */}
          <div className="flex flex-col md:flex-row gap-8">
            {/* Left Column - Image */}
            <div className="md:w-1/3">
              <img 
                src="https://images.unsplash.com/photo-1577896851231-70ef18881754?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80" 
                alt="College Building" 
                className="w-full rounded border-4 border-gray-200"
              />
            </div>
            
            {/* Right Column - Content */}
            <div className="md:w-2/3">
              <h3 className="text-2xl font-bold text-blue-600 mb-4">Excellence in Education Since 1985</h3>
              
              <p className="text-gray-700 mb-6">
                Established in 1985, our college has been a leading educational institution in Bangladesh for over three decades. 
                We take pride in providing quality education that balances academic rigor with character development. 
                Our dedicated faculty members are committed to nurturing the potential of every student and preparing them for future success.
              </p>
              
              {/* Founder Information */}
              <div className="bg-blue-50 p-5 rounded mb-6 border-l-4 border-blue-500">
                <div className="flex flex-col md:flex-row gap-4 items-center md:items-start">
                  <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-blue-200 flex-shrink-0">
                    <img 
                      src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80" 
                      alt="Founder" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-gray-800">Professor Dr. Mohammad Rahman</h4>
                    <p className="text-sm text-gray-500 mb-2">Founder & First Principal (1985-2005)</p>
                    <p className="text-gray-700">
                      Professor Rahman established our college with a vision to provide quality education to the youth of Bangladesh. 
                      With his background in Education from Dhaka University and experience studying abroad, he introduced innovative teaching methods that continue to shape our approach today. 
                      His dedication to academic excellence and character building remains the foundation of our institution.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-end">
                <Link 
                  to="/about" 
                  className="px-6 py-2 bg-blue-600 text-white font-medium rounded hover:bg-blue-700"
                >
                  Learn More
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Programs Section */}
      <section className="py-16 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
              Academic Programs
            </h2>
            <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
              Explore our comprehensive range of academic programs designed to nurture talent and build future leaders.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {programs.map((program) => (
              <div 
                key={program.id}
                className="bg-white rounded-xl shadow-lg overflow-hidden transform hover:scale-105 transition duration-300"
              >
                <div className={`p-8 text-center ${program.color}`}>
                  <div className="inline-block p-3 rounded-full bg-white mb-4">
                    {program.icon}
                  </div>
                  <h3 className="text-xl font-bold">{program.title}</h3>
                </div>
                <div className="p-6">
                  <ul className="space-y-2">
                    {[1, 2, 3].map((item) => (
                      <li key={item} className="flex items-start">
                        <CheckCircleIcon className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-600">
                          {program.title === 'Science' && item === 1 && 'Physics, Chemistry, Biology, Math'}
                          {program.title === 'Science' && item === 2 && 'Well-equipped laboratories'}
                          {program.title === 'Science' && item === 3 && 'Experienced faculty members'}
                          
                          {program.title === 'Humanities' && item === 1 && 'History, Geography, Economics, Civics'}
                          {program.title === 'Humanities' && item === 2 && 'Extensive library resources'}
                          {program.title === 'Humanities' && item === 3 && 'Cultural and creative activities'}
                          
                          {program.title === 'Business Studies' && item === 1 && 'Accounting, Management, Finance'}
                          {program.title === 'Business Studies' && item === 2 && 'Entrepreneurship training'}
                          {program.title === 'Business Studies' && item === 3 && 'Industry visits and internships'}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6">
                    <Link 
                      to="/programs" 
                      className="block text-center py-2 px-4 bg-gray-100 rounded-lg text-gray-800 font-medium hover:bg-gray-200 transition"
                    >
                      Learn More
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Admission & Announcements Split Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Admission Highlight */}
            <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-xl shadow-lg overflow-hidden">
              <div className="p-8 text-white">
                <h2 className="text-2xl font-bold mb-4">Admission 2025 Now Open</h2>
                <ul className="space-y-3">
                  {[
                    { text: 'Application Start Date: June 1, 2024' },
                    { text: 'SSC GPA Requirement: Minimum 3.5' },
                    { text: 'Online and offline form submission available' },
                    { text: 'Application Deadline: August 15, 2024' },
                  ].map((item, index) => (
                    <li key={index} className="flex items-center">
                      <CheckCircleIcon className="h-5 w-5 text-blue-200 mr-2 flex-shrink-0" />
                      <span>{item.text}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <Link 
                    to="/admission" 
                    className="inline-block px-6 py-3 bg-white text-blue-600 font-medium rounded-lg hover:bg-blue-50 transition shadow-md"
                  >
                    Apply Now
                  </Link>
                </div>
              </div>
            </div>
            
            {/* Announcements */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="bg-gray-50 py-4 px-6 border-b">
                <h2 className="text-xl font-bold text-gray-800">Latest Announcements</h2>
              </div>
              <div className="divide-y divide-gray-200">
                {announcements.map((announcement) => (
                  <div key={announcement.id} className="p-6 hover:bg-gray-50 transition">
                    <div className="flex items-start">
                      <div className="flex-shrink-0">
                        <CalendarIcon className="h-6 w-6 text-red-500" />
                      </div>
                      <div className="ml-4">
                        <p className="text-sm font-medium text-gray-900">{announcement.title}</p>
                        <p className="mt-1 text-xs text-gray-500">Published: {announcement.date}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="bg-gray-50 py-4 px-6 text-center">
                <Link 
                  to="/notice" 
                  className="text-blue-600 font-medium flex items-center justify-center hover:text-blue-800 transition"
                >
                  View All Announcements
                  <ArrowRightIcon className="ml-2 h-5 w-5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Achievements Section */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold sm:text-4xl">
              Our Achievements
            </h2>
            <p className="mt-4 text-lg text-gray-300 max-w-3xl mx-auto">
              Celebrating excellence in academics, sports, and co-curricular activities.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {achievements.map((achievement) => (
              <div 
                key={achievement.id} 
                className="bg-gray-800 rounded-xl overflow-hidden shadow-lg transform hover:scale-105 transition duration-300"
              >
                <div className="h-48 overflow-hidden">
                  <img 
                    src={achievement.image} 
                    alt={achievement.title} 
                    className="w-full h-full object-cover hover:scale-110 transition duration-700"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold mb-2">{achievement.title}</h3>
                  <p className="text-sm text-gray-400">{achievement.date}</p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-12 text-center">
            <Link 
              to="/achievements" 
              className="inline-block px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-500 transition shadow-md"
            >
              View All Achievements
            </Link>
          </div>
        </div>
      </section>
      
      {/* Contact Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="lg:flex">
              <div className="lg:w-1/2">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3652.3701824926343!2d90.3696258!3d23.739922499999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755b8b7a55cd053%3A0xd3a93d3c4519b445!2sDhanmondi%2C%20Dhaka%201205!5e0!3m2!1sen!2sbd!4v1683594118752!5m2!1sen!2sbd" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0, minHeight: '400px' }} 
                  allowFullScreen="" 
                  loading="lazy"
                  title="College Location"
                  className="w-full h-full"
                ></iframe>
              </div>
              <div className="lg:w-1/2 p-8 lg:p-12">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Contact Us</h2>
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-medium text-gray-900 mb-2">College Address</h3>
                    <address className="not-italic text-gray-600">
                      <p>123 College Road,</p>
                      <p>Dhanmondi, Dhaka 1205</p>
                      <p>Bangladesh</p>
                    </address>
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-gray-900 mb-2">Contact Information</h3>
                    <p className="text-gray-600">Phone: +880 123-456-7890</p>
                    <p className="text-gray-600">Email: info@collegename.edu.bd</p>
                  </div>
                  <div className="pt-4">
                    <Link 
                      to="/contact" 
                      className="inline-block px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-500 transition shadow-md"
                    >
                      Get in Touch
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home