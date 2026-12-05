import { Link } from "react-router-dom"
import { posterUrl } from "../../lib/tmdb"
import { useApi } from "../../lib/useApi"
import { useSession } from "../../lib/useSession"

export default function JustReviewed({ showIntro = true }) {
    const session = useSession()
    const { data, error } = useApi("/api/feed/recent")

    return (
        <div className="text-reel-secondary mx-4 mt-10">
            <div className="flex justify-between">
                <span className="uppercase">Just reviewed...</span>
                {data && <span className="text-sm self-center">{data.filmCount} {data.filmCount === 1 ? "film" : "films"} reviewed</span>}
            </div>
            <div className="grid grid-cols-4 border-t-1 border-reel-secondary mt-2 pt-4 gap-1 md:grid-cols-8 md:gap-2 lg:gap-3">
                {!data && <p className="col-span-full text-center text-[#9ab]">{error ?? "Loading films..."}</p>}
                {data?.films.length === 0 && <p className="col-span-full text-center text-[#9ab]">No films reviewed yet.</p>}
                {data?.films.map((film) => (
                    <Link key={film.id} to={`/films/${film.id}`} className="rounded-sm border border-reel-secondary hover:border-reel-primary">
                        <img className="w-full aspect-[2/3] rounded-sm object-cover" src={posterUrl(film.posterPath)} alt={`${film.title} poster`} title={film.title} />
                    </Link>
                ))}
            </div>
            {showIntro && <h3 className="mx-auto max-w-2xl text-center text-2xl font-thin text-white mt-10 md:text-3xl md:mt-14">Write and share reviews. Compile your own lists. Share your life in film.</h3>}
            {showIntro && session === null && <h4 className="text-center mt-2">Below are some popular reviews and lists from this week. <Link className="text-white" to="/signup">Sign up</Link> to create your own.</h4>}
        </div>
    )
}