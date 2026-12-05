import HeroSection from './HeroSection'
import FeaturedFilms from './FeaturedFilms'
import ReelboxdFeatures from './ReelboxdFeatures'
import SpotlightedMovie from './SpotlightedMovie'
import JustReviewed from './JustReviewed'
import PopularReviews from './PopularReviews'

export default function HomePageContainer() {
    return (
        <>
            <div className="mx-auto w-full max-w-6xl">
                <HeroSection />
            </div>
            <div className="mx-auto w-full max-w-5xl md:px-2">
                <FeaturedFilms />
                <ReelboxdFeatures />
                <SpotlightedMovie />
                <JustReviewed />
                <PopularReviews />
            </div>
        </>
    )
}