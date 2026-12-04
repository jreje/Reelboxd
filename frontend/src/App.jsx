import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import NavigationBar from './components/NavigationBar'
import HeroSection from './components/HeroSection'

function App() {

  return (
    <>
      <NavigationBar />
      <HeroSection />
    </>
  )
}

export default App
