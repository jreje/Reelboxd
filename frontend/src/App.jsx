import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import NavigationBar from './components/home-page/NavigationBar'
import HeroSection from './components/home-page/HeroSection'
import FeaturedFilms from './components/home-page/FeaturedFilms'
import ReelboxdFeatures from './components/home-page/ReelboxdFeatures'
import SpotlightedMovie from './components/home-page/SpotlightedMovie'
import JustReviewed from './components/home-page/JustReviewed'

function App() {

  return (
    <>
      <NavigationBar />
      <HeroSection />
      <FeaturedFilms />
      <ReelboxdFeatures />
      <SpotlightedMovie />
      <JustReviewed />
    </>
  )
}

export default App
