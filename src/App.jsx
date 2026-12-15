
import { Routes, Route } from 'react-router'
import Header from './Header'
import Hero from './Hero'
import About from './About'
import Projects from './Projects'
import Contact from './Contact'
import Users from './Users'
import './App.css'

function App() {
  return (
    <div>
      <Header />

      <Routes>
        <Route path="/" element={
          <>
            <Hero />
            <About />
            <Projects />
            <Contact />
          </>
        } />

        <Route path="/users" element={<Users />} />
      </Routes>
    </div>
  )
}

export default App
