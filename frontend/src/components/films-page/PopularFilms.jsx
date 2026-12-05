import PopularFilmsCarousel from "./PopularFilmsCarousel"

export default function PopularFilms() {
    return (
        <section className="text-reel-secondary mx-4 mt-10">
            <h2 className="text-left uppercase">Popular Films This Week</h2>
            <div className="flex min-w-0 border-t border-reel-secondary mt-2 px-12">
                <PopularFilmsCarousel/>
            </div>
        </section>
    )
}
