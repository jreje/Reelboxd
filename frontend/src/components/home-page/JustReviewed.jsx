import { Link } from "react-router-dom"
import { useSession } from "../../lib/useSession"

export default function JustReviewed() {
    const session = useSession()

    return (
        <div className="text-reel-secondary mx-4 mt-10">
            <div className="flex justify-between">
                <span className="uppercase">Just reviewed...</span>
                <span className="text-sm self-center">0 films watched</span>
            </div>
            <div className="grid grid-cols-4 grid-rows-2 border-t-1 border-color-reel-secondary mt-2 pt-4 gap-1">
                <img src="https://placehold.co/720x1280" alt="Movie" />
                <img src="https://placehold.co/720x1280" alt="Movie" />
                <img src="https://placehold.co/720x1280" alt="Movie" />
                <img src="https://placehold.co/720x1280" alt="Movie" />
                <img src="https://placehold.co/720x1280" alt="Movie" />
                <img src="https://placehold.co/720x1280" alt="Movie" />
                <img src="https://placehold.co/720x1280" alt="Movie" />
                <img src="https://placehold.co/720x1280" alt="Movie" />
            </div>
            <h3 className="text-center text-2xl font-thin text-white mt-10">Write and share reviews. Compile your own lists. Share your life in film.</h3>
            {session === null && <h4 className="text-center mt-2">Below are some popular reviews and lists from this week. <Link className="text-white" to="/signup">Sign up</Link> to create your own.</h4>}
        </div>
    )
}