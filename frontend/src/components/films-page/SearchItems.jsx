import { useNavigate } from "react-router";
import MovieSearch from "../review-page/MovieSearch";

export default function SearchItems() {
    const navigate = useNavigate();

    return (
        <div className="flex flex-col items-center gap-2 px-4 mt-8 md:flex-row md:items-start md:justify-end md:gap-4">
            <h3 className="uppercase text-gray-400 md:py-2">Find a Film</h3>
            <div className="w-full max-w-sm text-left">
                <MovieSearch dropdown autoFocus={false} onSelect={(movie) => navigate(`/films/${movie.id}`)}/>
            </div>
        </div>
    )
}
