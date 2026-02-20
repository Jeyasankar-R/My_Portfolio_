import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';

const Divider = () => (
  <div style={{
    height: '1px',
    background: 'linear-gradient(to right, transparent, rgba(255, 255, 255, 0.1), transparent)',
    margin: '2rem 0'
  }} />
);

function App() {
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <Divider />
      <About />
      <Divider />
      <Projects />
      <Divider />
      <Skills />
      <Divider />
      <Contact />
    </div>
  );
}

export default App;
