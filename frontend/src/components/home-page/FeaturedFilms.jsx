import { Link } from "react-router";
import { posterUrl } from "../../lib/tmdb";
import { useApi } from "../../lib/useApi";

export default function FeaturedFilms() {
    const { data, error } = useApi("/api/movies/featured");

    return (
        <div>
            <h1 className="text-white text-center font-semibold text-2xl mb-4 md:mt-4 md:text-3xl md:mb-6">Check out our featured films</h1>
            {!data && <p className="text-center text-[#9ab]">{error ?? "Loading films..."}</p>}
            <div className="grid grid-cols-4 max-w-100 gap-2 mx-auto px-4 md:max-w-2xl md:gap-4 lg:max-w-4xl lg:gap-6">
                {data?.movies.map((movie) => (
                    <Link key={movie.id} to={`/films/${movie.id}`} className="rounded-sm border border-reel-secondary hover:border-reel-primary">
                        <img className="w-full aspect-[2/3] rounded-sm object-cover" src={posterUrl(movie.posterPath)} alt={`${movie.title} poster`} title={movie.title} />
                    </Link>
                ))}
            </div>
        </div>
    )
}
