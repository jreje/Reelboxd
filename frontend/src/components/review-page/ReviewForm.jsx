import { Heart } from "lucide-react";
import { useState } from "react";
import { supabase } from "../../../supabase.js";
import { useApi } from "../../lib/useApi";
import { posterUrl, releaseYear } from "../../lib/tmdb";
import { Button } from "../ui/button";
import RatingSelector from "./RatingSelector";

function MovieDetails({ movieId }) {
    const { data, error } = useApi(`/api/movies/${movieId}`);

    if (error) return <p className="text-sm text-reel-orange">{error}</p>;
    if (!data) return <p className="text-sm text-[#9ab]">Loading details...</p>;

    const facts = [
        data.runtime ? `${data.runtime} min` : null,
        data.genres?.map((genre) => genre.name).join(", ")
    ].filter(Boolean).join(" · ");

    return (
        <>
            {facts && <p className="text-sm text-[#9ab]">{facts}</p>}
            <p className="line-clamp-4 font-serif text-sm text-[#9ab]">{data.overview}</p>
        </>
    );
}

export default function ReviewForm({ movie, onChangeMovie, onSaved }) {
    const [text, setText] = useState("");
    const [rating, setRating] = useState(0);
    const [liked, setLiked] = useState(false);
    const [error, setError] = useState("");
    const [isSaving, setIsSaving] = useState(false);

    const save = async (e) => {
        e.preventDefault();
        setError("");

        if (!rating) {
            setError("Please choose a rating.");
            return;
        }

        setIsSaving(true);

        try {
            const { data: { session } } = await supabase.auth.getSession();
            if (!session) throw new Error("Please sign in again.");

            const response = await fetch("/api/reviews", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${session.access_token}`
                },
                body: JSON.stringify({ movieId: movie.id, score: rating, review: text.trim(), liked })
            });

            if (!response.ok) {
                const body = await response.json().catch(() => null);
                throw new Error(body?.error ?? "Your review couldn't be saved.");
            }

            onSaved();
        } catch (error) {
            setError(error.message);
        } finally {
            setIsSaving(false);
        }
    }

    return (
        <form onSubmit={save} className="flex flex-col gap-4">
            <div className="flex flex-col gap-4 sm:flex-row">
                <img
                    src={posterUrl(movie.poster)}
                    alt={`${movie.title} poster`}
                    className="w-32 shrink-0 self-center aspect-[2/3] rounded-sm border border-reel-secondary object-cover sm:self-start"
                />
                <div className="flex min-w-0 flex-1 flex-col gap-2">
                    <h3 className="font-serif text-lg leading-tight font-bold text-white">
                        {movie.title} <span className="font-sans text-base font-normal text-[#9ab]">{releaseYear(movie.releaseDate)}</span>
                    </h3>
                    <MovieDetails key={movie.id} movieId={movie.id} />
                    <button type="button" onClick={onChangeMovie} className="cursor-pointer self-start text-sm text-white underline">Choose a different film</button>
                </div>
            </div>

            <textarea
                aria-label="Review"
                value={text}
                maxLength={5000}
                rows={5}
                placeholder="Add a review..."
                onChange={(e) => setText(e.target.value)}
                className="w-full rounded-sm border border-reel-secondary bg-reel-background p-3 text-base text-white placeholder:text-reel-secondary focus:outline-none focus:border-[#9ab]"
            />

            <div className="flex justify-between">
                <RatingSelector rating={rating} onChange={setRating} />
                <button
                    type="button"
                    aria-pressed={liked}
                    onClick={() => setLiked((current) => !current)}
                    className="flex cursor-pointer flex-col items-center gap-1 text-sm text-white"
                >
                    <span>Like</span>
                    <Heart strokeWidth={0} className={liked ? "fill-reel-orange" : "fill-reel-secondary"} />
                </button>
            </div>

            {error && (
                <p role="alert" className="rounded-sm border border-reel-orange bg-reel-orange/10 px-3 py-2 text-sm text-reel-orange">{error}</p>
            )}

            <Button type="submit" disabled={isSaving} className="w-full bg-reel-primary py-5 text-base font-semibold text-white">
                {isSaving ? "Saving..." : "Save"}
            </Button>
        </form>
    );
}
