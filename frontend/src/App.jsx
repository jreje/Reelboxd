import './App.css'
import HomePageContainer from './components/home-page/HomePageContainer'
import NavigationBar from './components/global/NavigationBar'
import FooterComponent from './components/global/FooterComponent'
import RecommendationPageContainer from './components/recommendations/RecommendationPageContainer'


function App() {

  return (
    <>
      <NavigationBar />
      {/* <HomePageContainer /> */}
      <RecommendationPageContainer />
      <FooterComponent />
    </>
  )
}

export default App
