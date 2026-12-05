import { Navigate, Route, Routes } from 'react-router'
import './App.css'
import HomePageContainer from './components/home-page/HomePageContainer'
import NavigationBar from './components/global/NavigationBar'
import FooterComponent from './components/global/FooterComponent'
import RecommendationPageContainer from './components/recommendations/RecommendationPageContainer'
import ProfilePage from './components/profile-page/ProfilePage'
import SignInPage from './components/signin/SignInPage'
import FilmPage from './components/film-page/FilmPage'
import SignUpPage from './components/signin/SignUpPage'
import MembersPage from './components/members-page/MembersPage'
import MemberProfilePage from './components/members-page/MemberProfilePage'
import MemberReviewsPage from './components/members-page/MemberReviewsPage'


function App() {

  return (
    <>
      <NavigationBar />
      <Routes>
        <Route path="/" element={<HomePageContainer />} />
        <Route path="/recommendations" element={<RecommendationPageContainer />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/members" element={<MembersPage />} />
        <Route path="/members/:username" element={<MemberProfilePage />} />
        <Route path="/members/:username/reviews" element={<MemberReviewsPage />} />
        <Route path="/films/:movieId" element={<FilmPage />} />
        <Route path="/signin" element={<SignInPage />} />
        <Route path="/signup" element={<SignUpPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <FooterComponent />
    </>
  )
}

export default App
