import { Link } from "react-router";
import { posterUrl } from "../../lib/tmdb";
import { useApi } from "../../lib/useApi";

export default function FavoriteFilms({ username }) {
    const { data, error } = useApi(`/api/users/${encodeURIComponent(username)}/favorites`);

    return (
        <section>
            <div className="text-reel-secondary mx-4 mt-10">
                <div className="flex justify-between border-b-1 border-color-reel-secondary">
                    <span className="uppercase">Favorite Films</span>
                </div>
                {!data && <p className="pt-4 text-[#9ab]">{error ?? "Loading films..."}</p>}
                {data?.films.length === 0 && <p className="pt-4 text-[#9ab]">No favorites yet. Tap the heart when you log a film to add it here.</p>}
                {data?.films.length > 0 && (
                    <div className="mx-auto grid max-w-lg grid-cols-4 mt-2 pt-4 gap-4 md:max-w-2xl md:gap-6">
                        {data.films.map((film) => (
                            <Link key={film.id} to={`/films/${film.id}`} className="rounded-sm border border-reel-secondary hover:border-reel-primary">
                                <img className="w-full aspect-[2/3] rounded-sm object-cover" src={posterUrl(film.posterPath)} alt={`${film.title} poster`} title={film.title} />
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </section>
    )
}
