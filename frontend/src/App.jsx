import React from 'react'
import { Routes, Route } from "react-router-dom"
import Navbar from './components/Navbar'
import CreateProfile from './pages/CreateProfile'
import ProfileList from './pages/ProfileList'

const App = () => {
  return (
    <div>
      <Navbar />
      <Routes >
        <Route path='/profiles' element={<ProfileList />} />
        <Route path='/' element={<CreateProfile />} />

      </Routes>
    </div>
  )
}

export default App
