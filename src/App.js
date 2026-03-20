import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './components/Home';
import About from './components/About';
import Programs from './components/Programs';
import Curriculum from './components/Curriculum';
import Research from './components/Research';
import Admissions from './components/Admissions';
import Contact from './components/Contact';
import StudentResources from './components/StudentResources';
import QualityAssurance from './components/QualityAssurance';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/programs" element={<Programs />} />
          <Route path="/curriculum" element={<Curriculum />} />
          <Route path="/research" element={<Research />} />
          <Route path="/admissions" element={<Admissions />} />
          <Route path="/student-resources" element={<StudentResources />} />
          <Route path="/quality-assurance" element={<QualityAssurance />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;