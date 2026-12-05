import { Input } from "@base-ui/react";
import { useEffect, useState } from "react";
import { useApi } from "../../lib/useApi";
import { posterUrl, releaseYear } from "../../lib/tmdb";

function SearchResults({ url, page, onPageChange, onSelect }) {
    const { data, error } = useApi(url);

    if (error) return <p role="alert" className="text-sm text-reel-orange">{error}</p>;
    if (!data) return <p className="text-sm text-[#9ab]">Searching...</p>;
    if (data.results.length === 0) return <p className="text-sm text-[#9ab]">No films found.</p>;

    return (
        <>
            <ul className="flex flex-col divide-y divide-reel-secondary">
                {data.results.map((movie) => (
                    <li key={movie.id}>
                        <button type="button" onClick={() => onSelect(movie)} className="flex w-full cursor-pointer items-center gap-3 py-2 text-left hover:bg-reel-secondary/40">
                            <img src={posterUrl(movie.poster, "w92")} alt="" className="w-10 shrink-0 aspect-[2/3] rounded-sm object-cover" />
                            <span className="min-w-0 font-serif font-bold text-white">
                                {movie.title} <span className="font-sans font-normal text-[#9ab]">{releaseYear(movie.releaseDate)}</span>
                            </span>
                        </button>
                    </li>
                ))}
            </ul>
            {(page > 1 || data.hasMore) && (
                <div className="flex justify-between text-sm uppercase text-[#9ab]">
                    <button type="button" disabled={page === 1} onClick={() => onPageChange(page - 1)} className="cursor-pointer hover:text-white disabled:invisible">Previous</button>
                    <button type="button" disabled={!data.hasMore} onClick={() => onPageChange(page + 1)} className="cursor-pointer hover:text-white disabled:invisible">Next</button>
                </div>
            )}
        </>
    );
}

export default function MovieSearch({ onSelect, autoFocus = true, dropdown = false }) {
    const [query, setQuery] = useState("");
    const [search, setSearch] = useState({ term: "", page: 1 });
    const term = query.trim();

    useEffect(() => {
        const timeout = setTimeout(() => setSearch({ term, page: 1 }), 300);
        return () => clearTimeout(timeout);
    }, [term]);

    const url = `/api/movies/search/${encodeURIComponent(search.term)}?page=${search.page}`;

    return (
        <div className={dropdown ? "group relative" : "flex flex-col gap-3"}>
            <Input
                autoFocus={autoFocus}
                aria-label="Search for a film"
                placeholder="Search for a film..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                    if (dropdown && e.key === "Escape") e.currentTarget.blur();
                }}
                className="w-full rounded-sm border border-reel-secondary bg-reel-background px-3 py-2 text-base text-white placeholder:text-reel-secondary focus:outline-none focus:border-[#9ab]"
            />
            {term && search.term === term && (
                <div
                    onMouseDown={dropdown ? (e) => e.preventDefault() : undefined}
                    className={dropdown ? "absolute inset-x-0 top-full z-50 mt-1 hidden flex-col gap-3 rounded-sm border border-reel-secondary bg-reel-second-gray p-3 shadow-xl shadow-black/50 group-focus-within:flex" : "flex flex-col gap-3"}
                >
                    <SearchResults
                        key={url}
                        url={url}
                        page={search.page}
                        onPageChange={(page) => setSearch({ term, page })}
                        onSelect={onSelect}
                    />
                </div>
            )}
        </div>
    );
}
