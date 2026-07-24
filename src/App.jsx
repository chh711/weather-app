import { BrowserRouter, Routes, Route } from 'react-router-dom'
import NavBar from './components/NavBar'
import Home from './pages/Home'
import About from './pages/About'
import './App.css'

function NotFound() {
  return (
    <div className="home" style={{ textAlign: 'center', paddingTop: '60px' }}>
      <h2 style={{ color: 'white', fontSize: '3rem' }}>404</h2>
      <p style={{ color: 'rgba(255,255,255,0.7)', marginTop: '10px' }}>页面不存在</p>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <NavBar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
