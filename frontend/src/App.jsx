import './App.css'
import NavigationBar from './components/home-page/NavigationBar'
import HomePageContainer from './components/home-page/HomePageContainer'
import { Route, Routes } from 'react-router-dom'
import SignInPage from './components/signin/SignInPage'
import SignUpPage from './components/signin/SignUpPage'

function App() {

  return (
    <>
      <NavigationBar />
      <Routes>
        <Route path="/" element={<HomePageContainer />} />
        <Route path="/signin" element={<SignInPage />} />
        <Route path="/signup" element={<SignUpPage />} />
      </Routes>
    </>
  )
}

export default App
