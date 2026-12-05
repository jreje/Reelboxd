import { Navigate, Route, Routes } from 'react-router'
import './App.css'
import HomePageContainer from './components/home-page/HomePageContainer'
import NavigationBar from './components/global/NavigationBar'
import FooterComponent from './components/global/FooterComponent'
import RecommendationPageContainer from './components/recommendations/RecommendationPageContainer'
import ProfilePage from './components/profile-page/ProfilePage'
import SignInPage from './components/signin/SignInPage'
import FilmPage from './components/film-page/FilmPage'
import PopularReviewsPage from './components/members-page/PopularReviewsPage'
import SignUpPage from './components/signin/SignUpPage'
import FilmsPage from './components/films-page/FilmsPage'
import MembersPage from './components/members-page/MembersPage'
import MemberProfilePage from './components/members-page/MemberProfilePage'
import MemberReviewsPage from './components/members-page/MemberReviewsPage'


function App() {

  return (
    <div className="flex min-h-dvh flex-col">
      <NavigationBar />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<HomePageContainer />} />
          <Route path="/recommendations" element={<RecommendationPageContainer />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/members" element={<MembersPage />} />
          <Route path="/members/:username" element={<MemberProfilePage />} />
          <Route path="/members/:username/reviews" element={<MemberReviewsPage />} />
          <Route path="/films/:movieId" element={<FilmPage />} />
          <Route path="/films" element={<FilmsPage/>} />
          <Route path="/reviews/popular" element={<PopularReviewsPage />} />
          <Route path="/signin" element={<SignInPage />} />
          <Route path="/signup" element={<SignUpPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
      <FooterComponent />
    </div>
  )
}

export default App
