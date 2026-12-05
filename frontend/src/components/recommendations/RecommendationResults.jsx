import { posterUrl, releaseYear } from "../../lib/tmdb"

const MATCH_LABELS = {
    strong: "Strong taste match",
    good: "Good taste match",
    wildcard: "Wildcard pick"
}

export default function RecommendationResults({ recommendations, reviewCount }) {
    return (
        <section className="mt-6 border-t border-reel-second-gray pt-6">
            <h2 className="text-white text-lg font-semibold">Picked for you</h2>
            {reviewCount === 0 && (
                <p className="mt-2 text-sm text-[#9ab]">Log and review some films to get picks based on your own taste.</p>
            )}
            {recommendations.length === 0 && (
                <p className="py-6 text-sm text-[#9ab]">No matches this time. Try generating again.</p>
            )}
            <div className="flex flex-col divide-y divide-reel-second-gray border-b border-reel-second-gray">
                {recommendations.map((movie) => (
                    <article key={movie.id} className="flex items-start gap-3 py-6">
                        <img className="w-25 md:w-32 shrink-0 aspect-[2/3] object-cover rounded-lg border border-reel-second-gray" src={posterUrl(movie.posterPath)} alt={`${movie.title} poster`} />
                        <div className="flex min-w-0 flex-1 flex-col gap-1">
                            <a href={`https://www.themoviedb.org/movie/${movie.id}`} target="_blank" rel="noreferrer" className="text-white font-semibold underline decoration-dotted decoration-gray-500 underline-offset-4">{movie.title}</a>
                            <span className="text-sm text-gray-300">
                                {[releaseYear(movie.releaseDate), movie.runtime && `${movie.runtime} min`, movie.genres.slice(0, 2).join(", ")].filter(Boolean).join(" · ")}
                            </span>
                            {movie.basedOn && <span className="text-xs text-reel-primary">{MATCH_LABELS[movie.match]}</span>}
                            <p className="text-sm text-[#9ab]">{movie.reason}</p>
                            {movie.basedOn && (
                                <span className="text-sm text-gray-500">
                                    {movie.basedOn.quote
                                        ? <>You wrote “{movie.basedOn.quote}” about {movie.basedOn.title}</>
                                        : <>Because you rated {movie.basedOn.title} {movie.basedOn.score}/5</>}
                                </span>
                            )}
                        </div>
                    </article>
                ))}
            </div>
        </section>
    )
}
