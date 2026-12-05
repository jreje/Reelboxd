import { useApi } from "../../lib/useApi";
import PosterLink from "./PosterLink";

export default function FilmRow({ title, list }) {
    const { data, error } = useApi(`/api/movies/lists/${list}`);

    return (
        <section className="text-reel-secondary mx-4 mt-10">
            <h2 className="border-b border-reel-secondary pb-2 text-left uppercase">{title}</h2>
            <div className="grid grid-cols-4 gap-2 pt-4 md:grid-cols-8 lg:gap-3">
                {!data && <p className="col-span-full text-center text-[#9ab]">{error ?? "Loading films..."}</p>}
                {data?.films.length === 0 && <p className="col-span-full text-center text-[#9ab]">No films to show right now.</p>}
                {data?.films.slice(0, 8).map((film) => (
                    <PosterLink key={film.id} film={film} size="w185"/>
                ))}
            </div>
        </section>
    );
}
