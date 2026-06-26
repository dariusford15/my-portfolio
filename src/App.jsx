import React from 'react';
import Home from '../src/pages/Home.jsx';
import About from '../src/pages/About.jsx';
import Projects from '../src/pages/Projects.jsx';
import Skills from '../src/pages/Skills.jsx';
import Contact from '../src/pages/Contact.jsx';
import { 
  Routes,
  Route,
} from "react-router-dom";
import './App.css';
import Navbar from '../src/components/Navbar.jsx';

function App() {

  return (
    <>
    <div className="App">
      <Navbar />
        <Routes>
              <Route exact path="/" element={<Home />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/skills" element={<Skills />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
        </Routes>

    </div>
    </>
  )
}

export default App
