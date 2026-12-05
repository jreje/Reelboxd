import PopularFilmsCarousel from "./PopularFilmsCarousel"

export default function PopularFilms() {
    return (
        <div className="text-reel-secondary mx-4 mt-10">
            <div className="flex justify-between">
                <span className="uppercase">Popular Films This Week</span>
                <a href="#" className="text-sm self-center uppercase">More</a>
            </div>
            <div className="flex min-w-0 border-t border-reel-secondary mt-2 px-12">
                <PopularFilmsCarousel/>
            </div>
        </div>
    )
}