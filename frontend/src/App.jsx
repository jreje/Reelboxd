import { Navigate, Route, Routes } from 'react-router'
import './App.css'
import HomePageContainer from './components/home-page/HomePageContainer'
import NavigationBar from './components/global/NavigationBar'
import FooterComponent from './components/global/FooterComponent'
import RecommendationPageContainer from './components/recommendations/RecommendationPageContainer'
import ProfilePage from './components/profile-page/ProfilePage'


function App() {

  return (
    <>
      <NavigationBar />
      <Routes>
        <Route path="/" element={<HomePageContainer />} />
        <Route path="/recommendations" element={<RecommendationPageContainer />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <FooterComponent />
    </>
  )
}

export default App
