import { useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router'

import './App.css'
import Home from './Pages/Home'
import Header from './Components/Header'
import SideBar from './Components/SideBar'
import Log from './Pages/Log'
import AddCourse from './Pages/AddCourse'
import SignUp from './Pages/SignUp'
import Account from './Pages/Account'


function App() {
  const [isMenuOpen, setMenuOpen] = useState(false)

  const toggleMenu = () => setMenuOpen((open) => !open)
  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <BrowserRouter>
        <Header isMenuOpen={isMenuOpen} toggleMenu={toggleMenu} />
        <div className="app-layout">
          <SideBar isOpen={isMenuOpen} onClose={closeMenu} />
          <div className={`mobile-menu-overlay ${isMenuOpen ? 'open' : ''}`} onClick={closeMenu} />
          <main className="app-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/account/signup-page" element={<SignUp />} />
              <Route path="/account/login-page" element={<Log />} />
              <Route path="/create-course" element={<AddCourse />} />
              <Route path="/account" element={<Account />} />
            </Routes>
          </main>
        </div>

      </BrowserRouter>
    </>
  )
}

export default App
