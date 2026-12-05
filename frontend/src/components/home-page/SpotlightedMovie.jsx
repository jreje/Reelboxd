import { Ad } from "lucide-react"
import { Link } from "react-router";
import { posterUrl } from "../../lib/tmdb";
import { findTrailer, trailerUrl } from "../../lib/trailer";
import { useApi } from "../../lib/useApi";

export default function SpotlightedMovie() {
    const { data: movie, error } = useApi("/api/movies/spotlight");
    const trailer = findTrailer(movie?.videos?.results);

    return (
        <section className="bg-reel-second-gray mx-4 mt-10 p-3 md:p-5">
            <div className="flex justify-between gap-4 text-white">
                <div className="flex min-w-0 gap-4">
                    <span className="font-bold">Spotlight</span>
                    {movie && <Link to={`/films/${movie.id}`} className="text-[#9ab] italic font-semibold hover:text-white">{movie.title}</Link>}
                </div>
                <Ad size={24} className="shrink-0" />
            </div>
            {!movie && <p className="py-6 text-center text-[#9ab]">{error ?? "Loading spotlight..."}</p>}
            {movie && (
                <div className="grid grid-cols-[3fr_8fr] gap-2 items-center py-3 md:gap-4">
                    <Link to={`/films/${movie.id}`}>
                        <img className="w-full aspect-[2/3] object-cover" src={posterUrl(movie.poster_path)} alt={`${movie.title} poster`} />
                    </Link>
                    {trailer && (
                        <iframe
                            className="aspect-video h-full w-full"
                            src={trailerUrl(trailer)}
                            title={`${movie.title} trailer`}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            referrerPolicy="strict-origin-when-cross-origin"
                            allowFullScreen
                        />
                    )}
                </div>
            )}
        </section>
    )
}
