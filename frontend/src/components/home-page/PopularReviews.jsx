import { Link } from "react-router"
import PopularFeed from "../members-page/PopularFeed"

export default function PopularReviews() {
    return (
        <section className="text-reel-secondary mx-4 mt-10 text-left">
            <div className="flex justify-between">
                <span className="uppercase">Popular reviews this week</span>
                <Link to="/reviews/popular" className="text-sm self-center uppercase hover:text-white">More</Link>
            </div>
            <div className="border-t border-reel-secondary mt-2">
                <PopularFeed maxPosts={3} />
            </div>
        </section>
    )
}
