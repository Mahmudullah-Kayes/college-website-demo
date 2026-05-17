import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/home/Home';
import About from './pages/about/About';
import Contact from './pages/contact/Contact';
import Announcements from './pages/home/NoticeBoard';
import AdmissionInfo from './pages/admission/AdmissionInfo';
import ProgramsOffered from './pages/programs/ProgramsOffered';
import Results from './pages/results/Results';
import Achievements from './pages/achievements/Achievements';

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-gray-100">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/programs" element={<ProgramsOffered />} />
            <Route path="/admission" element={<AdmissionInfo />} />
            <Route path="/results" element={<Results />} />
            <Route path="/notice" element={<Announcements />} />
            <Route path="/achievements" element={<Achievements />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;