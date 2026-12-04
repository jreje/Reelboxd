import './App.css'
import NavigationBar from './components/home-page/NavigationBar'
import HeroSection from './components/home-page/HeroSection'
import FeaturedFilms from './components/home-page/FeaturedFilms'
import ReelboxdFeatures from './components/home-page/ReelboxdFeatures'
import SpotlightedMovie from './components/home-page/SpotlightedMovie'
import JustReviewed from './components/home-page/JustReviewed'
import PopularReviews from './components/home-page/PopularReviews'
import { Route, Routes } from 'react-router-dom'
import SignInPage from './components/signin/SignInPage'
import SignUpPage from './components/signin/SignUpPage'

function App() {

  return (
    <Routes>
      <Route path="/" element={
        <>
        <NavigationBar />
        <HeroSection />
        <FeaturedFilms />
        <ReelboxdFeatures />
        <SpotlightedMovie />
        <JustReviewed />
        <PopularReviews />
        </>} />
      <Route path="/signin" element={<SignInPage />} />
      <Route path="/signup" element={<SignUpPage />} />
    </Routes>
  )
}

export default App
