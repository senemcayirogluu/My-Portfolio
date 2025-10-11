import { LanguageProvider } from "./context/LanguageContext";
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Header from './components/Header'
import Home from './components/Home'
import Skill from './components/Skill'
import Education from './components/Education'
import Experience from './components/Experience'
import Resume from './components/Resume'
import Project from './components/Project'
import Footer from './components/Footer'

function App() {
  return (
    <LanguageProvider>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/skill" element={<Skill />} />
        <Route path="/education" element={<Education />} />
        <Route path="/experience" element={<Experience />} />
        <Route path="/project" element={<Project />} />
        <Route path="/resume" element={<Resume />} />
      </Routes>
      <Footer />
    </LanguageProvider>
  )
}

export default App
