import HeroSection from './HeroSection'
import FeaturedFilms from './FeaturedFilms'
import ReelboxdFeatures from './ReelboxdFeatures'
import SpotlightedMovie from './SpotlightedMovie'
import JustReviewed from './JustReviewed'
import PopularReviews from './PopularReviews'
import NavigationBar from './NavigationBar'

export default function HomePageContainer() {
    return (
        <>
            <NavigationBar />
            <HeroSection />
            <FeaturedFilms />
            <ReelboxdFeatures />
            <SpotlightedMovie />
            <JustReviewed />
            <PopularReviews />
        </>
    )
}