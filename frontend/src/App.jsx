import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import NavigationBar from './components/home-page/NavigationBar'
import HeroSection from './components/home-page/HeroSection'
import FeaturedFilms from './components/home-page/FeaturedFilms'
import ReelboxdFeatures from './components/home-page/ReelboxdFeatures'

function App() {

  return (
    <>
      <NavigationBar />
      <HeroSection />
      <FeaturedFilms />
      <ReelboxdFeatures />
    </>
  )
}

export default App
