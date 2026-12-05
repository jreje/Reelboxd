import { Link } from "react-router";
import { posterUrl, releaseYear } from "../../lib/tmdb";

export default function PosterLink({ film, size }) {
    const year = releaseYear(film.releaseDate);
    const label = year ? `${film.title} (${year})` : film.title;

    return (
        <Link to={`/films/${film.id}`} title={label} className="block rounded-sm border border-reel-secondary hover:border-reel-primary hover:ring-2 hover:ring-reel-primary">
            <img className="w-full aspect-[2/3] rounded-sm object-cover" src={posterUrl(film.posterPath, size)} alt={`${label} poster`} loading="lazy" />
        </Link>
    );
}
