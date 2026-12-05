import { Heart, Star } from "lucide-react";
import { Link } from "react-router";
import { DEFAULT_AVATAR } from "../../lib/avatar";
import { posterUrl, releaseYear } from "../../lib/tmdb";

function timeAgo(date) {
    const minutes = Math.floor((Date.now() - new Date(date)) / 60_000);

    if (minutes < 1) return "now";
    if (minutes < 60) return `${minutes}m`;
    if (minutes < 60 * 24) return `${Math.floor(minutes / 60)}h`;
    if (minutes < 60 * 24 * 7) return `${Math.floor(minutes / (60 * 24))}d`;
    return new Date(date).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
}

function Stars({ score }) {
    const count = Math.max(0, Math.min(5, score ?? 0));

    return (
        <div className="flex" role="img" aria-label={`Rated ${count} out of 5`}>
            {Array.from({ length: count }, (_, index) => (
                <Star key={index} size={14} strokeWidth={0} className="fill-reel-primary" />
            ))}
        </div>
    );
}

export default function FeedPost({ post, showFollow, isLiking, isFollowing, onToggleLike, onToggleFollow }) {
    const { author, movie, score, review, createdAt, liked, likeCount } = post;
    const profilePath = `/members/${encodeURIComponent(author.username)}`;

    return (
        <article className="flex gap-3 py-5">
            <Link to={profilePath} aria-label={`${author.displayName}'s profile`} className="shrink-0 self-start">
                <img
                    src={author.avatarUrl ?? DEFAULT_AVATAR}
                    alt=""
                    className="size-10 rounded-full border border-reel-secondary object-cover sm:size-12"
                />
            </Link>

            <div className="flex min-w-0 flex-1 flex-col gap-3">
                <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 flex-wrap items-baseline gap-x-2">
                        <Link to={profilePath} className="truncate font-bold text-white hover:text-reel-blue">{author.displayName}</Link>
                        <Link to={profilePath} className="truncate text-sm text-[#9ab] hover:text-reel-blue">@{author.username}</Link>
                        <time dateTime={createdAt} className="text-sm text-[#678]">· {timeAgo(createdAt)}</time>
                    </div>
                    {showFollow && (
                        <button
                            type="button"
                            aria-pressed={author.followed}
                            disabled={isFollowing}
                            onClick={() => onToggleFollow(author)}
                            className={`shrink-0 cursor-pointer rounded-sm border px-3 py-1 text-xs font-semibold uppercase disabled:opacity-50 ${author.followed ? "border-reel-secondary text-[#9ab] hover:border-reel-orange hover:text-reel-orange" : "border-reel-primary bg-reel-primary text-white"}`}
                        >
                            {author.followed ? "Following" : "Follow"}
                        </button>
                    )}
                </div>

                <div className="flex items-start gap-3">
                    <img
                        src={posterUrl(movie?.posterPath, "w185")}
                        alt={movie ? `${movie.title} poster` : ""}
                        className="w-16 shrink-0 aspect-[2/3] rounded-sm border border-reel-secondary object-cover sm:w-20 md:w-28"
                    />
                    <div className="flex min-w-0 flex-col gap-2">
                        <h2 className="font-serif text-lg leading-tight font-bold text-white">
                            {movie?.title ?? "Unknown film"} <span className="font-sans text-base font-normal text-[#9ab]">{releaseYear(movie?.releaseDate)}</span>
                        </h2>
                        <Stars score={score} />
                        {review && <p className="font-serif break-words whitespace-pre-line text-[#9ab]">{review}</p>}
                    </div>
                </div>

                <button
                    type="button"
                    aria-pressed={liked}
                    disabled={isLiking}
                    onClick={() => onToggleLike(post)}
                    className="flex cursor-pointer items-center gap-2 self-start text-sm text-[#9ab] hover:text-white"
                >
                    <Heart size={16} strokeWidth={0} className={liked ? "fill-reel-orange" : "fill-reel-secondary"} />
                    <span className="font-semibold">{liked ? "Liked" : "Like review"}</span>
                    <span>{likeCount} {likeCount === 1 ? "like" : "likes"}</span>
                </button>
            </div>
        </article>
    );
}
