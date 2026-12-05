import { useEffect } from "react";
import { useParams } from "react-router";
import { posterUrl, releaseYear } from "../../lib/tmdb";
import { findTrailer, trailerUrl } from "../../lib/trailer";
import { useApi } from "../../lib/useApi";
import { useSession } from "../../lib/useSession";
import ReviewFeed from "../members-page/ReviewFeed";

function Message({ children }) {
    return <p className="min-h-[60dvh] px-4 py-16 text-center text-[#9ab]">{children}</p>;
}

function Trailer({ movie }) {
    const trailer = findTrailer(movie.videos?.results);

    return (
        <div>
            <h2 className="border-b border-reel-secondary pb-1 text-sm text-reel-secondary uppercase">Trailer</h2>
            {trailer ? (
                <iframe
                    className="mt-3 aspect-video w-full rounded-sm border border-reel-secondary"
                    src={trailerUrl(trailer)}
                    title={`${movie.title} trailer`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                />
            ) : (
                <p className="mt-3 text-sm text-[#9ab]">No trailer available yet.</p>
            )}
        </div>
    );
}

function FilmDetails({ movie }) {
    const directors = movie.credits?.crew.filter((person) => person.job === "Director").map((person) => person.name).join(", ");
    const cast = movie.credits?.cast.slice(0, 8) ?? [];
    const facts = [
        releaseYear(movie.release_date),
        movie.runtime ? `${movie.runtime} min` : null,
        movie.genres?.map((genre) => genre.name).join(", ")
    ].filter(Boolean).join(" · ");

    return (
        <>
            {movie.backdrop_path && (
                <div className="relative mx-auto max-w-6xl">
                    <img className="h-56 w-full object-cover md:h-80 lg:h-112" src={`https://image.tmdb.org/t/p/w1280${movie.backdrop_path}`} alt="" />
                    <div className="absolute inset-0 bg-linear-to-t from-reel-background via-transparent to-transparent" />
                </div>
            )}

            <section className="mx-auto flex w-full max-w-2xl flex-col gap-4 px-4 pt-4 md:max-w-3xl md:gap-6 md:px-6 lg:max-w-4xl">
                <div className="flex gap-4">
                    <img className="w-28 shrink-0 self-start aspect-[2/3] rounded-sm border border-reel-secondary object-cover sm:w-40 md:w-52" src={posterUrl(movie.poster_path)} alt={`${movie.title} poster`} />
                    <div className="flex min-w-0 flex-col gap-2">
                        <h1 className="font-serif text-2xl font-bold break-words text-white md:text-3xl lg:text-4xl">{movie.title}</h1>
                        {facts && <p className="text-sm text-[#9ab]">{facts}</p>}
                        {directors && <p className="text-sm text-[#9ab]">Directed by <span className="font-semibold text-white">{directors}</span></p>}
                        {movie.vote_count > 0 && <p className="text-sm text-[#9ab]"><span className="text-reel-primary">★ {(movie.vote_average / 2).toFixed(1)}</span> out of 5 on TMDB</p>}
                    </div>
                </div>

                {movie.tagline && <p className="text-sm text-[#9ab] uppercase">{movie.tagline}</p>}
                <p className="font-serif text-[#9ab]">{movie.overview || "No description available."}</p>

                <Trailer movie={movie} />

                {cast.length > 0 && (
                    <div>
                        <h2 className="border-b border-reel-secondary pb-1 text-sm text-reel-secondary uppercase">Cast</h2>
                        <ul className="mt-3 flex flex-wrap gap-2">
                            {cast.map((person) => (
                                <li key={person.credit_id} title={person.character} className="rounded-sm bg-reel-second-gray px-2 py-1 text-sm text-[#9ab]">{person.name}</li>
                            ))}
                        </ul>
                    </div>
                )}
            </section>
        </>
    );
}

function Film({ movieId, session }) {
    const { data: movie, error } = useApi(`/api/movies/${encodeURIComponent(movieId)}`);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    if (error) return <Message>This film couldn't be loaded: {error}</Message>;
    if (!movie) return <Message>Loading film...</Message>;

    return (
        <main className="min-h-[60dvh] pb-6 text-left">
            <FilmDetails movie={movie} />
            <section className="mx-auto mt-8 w-full max-w-2xl px-4 md:max-w-3xl md:px-6 lg:max-w-4xl">
                <h2 className="border-b border-reel-secondary pb-1 text-sm text-reel-secondary uppercase">Reviews from members</h2>
                {session !== undefined && (
                    <ReviewFeed
                        key={session?.user.id ?? "guest"}
                        query={`movie=${movie.id}`}
                        emptyText="No reviews for this film yet."
                        isSignedIn={Boolean(session)}
                    />
                )}
            </section>
        </main>
    );
}

export default function FilmPage() {
    const { movieId } = useParams();
    const session = useSession();

    return <Film key={movieId} movieId={movieId} session={session} />;
}
