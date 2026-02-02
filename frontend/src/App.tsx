import React from 'react'
import { Routes, Route } from 'react-router-dom'
import SignUp from './pages/SignUp'
import ProfileSetup from './pages/ProfileSetup'
import Interests from './pages/Interests'
import Practice from './pages/Practice'
import Admin from './pages/Admin'
import Header from './components/Header'
import Footer from './components/Footer'

export default function App(){
  return (
    <div className="container">
      <Header />

      <main>
        <Routes>
          <Route path="/signup" element={<SignUp/>} />
          <Route path="/profile" element={<ProfileSetup/>} />
          <Route path="/interests" element={<Interests/>} />
          <Route path="/practice" element={<Practice/>} />
          <Route path="/admin" element={<Admin/>} />
          <Route path="/" element={
            <div className="card text-center space-y-3">
              <h2 className="text-2xl font-bold">Welcome to MathLens</h2>
              <p className="text-slate-600">Personalized word problems based on students' interests</p>
              <div className="mt-4">
                <a className="btn" href="/signup">Get started</a>
              </div>
            </div>
          } />
        </Routes>
      </main>

      <Footer />
    </div>
  )
}
