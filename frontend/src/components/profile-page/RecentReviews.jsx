import { Heart } from "lucide-react";
import { Link } from "react-router";
import { DEFAULT_AVATAR } from "../../lib/avatar";
import { useApi } from "../../lib/useApi";

export default function RecentReviews({ user }) {
    const { data, error } = useApi(`/api/users/${encodeURIComponent(user.username)}/reviews`);
    const reviews = data?.reviews.slice(0, 3);

    return (
        <section className="text-reel-secondary mx-4 mt-10">
            <div className="flex justify-between">
                <span className="uppercase">Recent Reviews</span>
                <Link to={`/members/${encodeURIComponent(user.username)}/reviews`} className="text-sm self-center uppercase hover:text-white">More</Link>
            </div>
            <div className="flex flex-col divide-y divide-reel-second-gray border-t border-reel-secondary mt-2">
                {!reviews && <p className="py-4 text-[#9ab]">{error ?? "Loading reviews..."}</p>}
                {reviews?.length === 0 && <p className="py-4 text-[#9ab]">No reviews yet.</p>}
                {reviews?.map(({ id, movie, score, review, likeCount }) => (
                    <article key={id} className="flex items-start gap-3 py-4">
                        <img
                            className="w-16 md:w-24 shrink-0 aspect-[2/3] object-cover rounded-sm border border-reel-secondary"
                            src={movie?.posterPath ? `https://image.tmdb.org/t/p/w185${movie.posterPath}` : "https://placehold.co/150x230"}
                            alt={movie ? `${movie.title} poster` : ""}
                        />
                        <div className="flex min-w-0 flex-col gap-2">
                            <h3 className="font-serif text-lg leading-tight font-bold text-white">
                                {movie?.title ?? "Unknown film"} <span className="font-sans text-base font-normal text-[#9ab]">{movie?.releaseDate?.slice(0, 4)}</span>
                            </h3>
                            <div className="flex flex-wrap items-center gap-2">
                                <img className="size-6 rounded-full object-cover border border-reel-secondary" src={user.avatarUrl ?? DEFAULT_AVATAR} alt="" />
                                <span className="text-sm font-bold text-[#9ab]">{user.displayName}</span>
                                {score != null && <span className="text-reel-primary" aria-label="Rating">★ {score}</span>}
                            </div>
                            <p className="font-serif text-[#9ab]">{review}</p>
                            <p className="flex items-center gap-2 text-sm text-[#9ab]">
                                <Heart size={16} strokeWidth={0} className="fill-reel-orange" />
                                <span>{likeCount?.toLocaleString()} {likeCount === 1 ? "like" : "likes"}</span>
                            </p>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    )
}
