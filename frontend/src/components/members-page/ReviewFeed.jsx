import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { apiRequest } from "../../lib/apiRequest";
import FeedPost from "./FeedPost";

function usePending() {
    const [pending, setPending] = useState(() => new Set());

    const setBusy = (key, busy) => setPending((current) => {
        const next = new Set(current);
        if (busy) next.add(key);
        else next.delete(key);
        return next;
    });

    return [pending, setBusy];
}

export default function ReviewFeed({ endpoint = "/api/feed", cursorParam = "before", maxPosts, query, emptyText, isSignedIn, profileUsername }) {
    const [page, setPage] = useState({ cursor: null });
    const [reviews, setReviews] = useState([]);
    const [result, setResult] = useState({ page: null, nextCursor: null, error: null });
    const [actionError, setActionError] = useState("");
    const [pendingLikes, setLikeBusy] = usePending();
    const [pendingFollows, setFollowBusy] = usePending();
    const navigate = useNavigate();
    const isLoading = result.page !== page;

    useEffect(() => {
        const controller = new AbortController();
        const params = new URLSearchParams(query);
        if (page.cursor) params.set(cursorParam, page.cursor);

        const load = async () => {
            try {
                const body = await apiRequest(`${endpoint}?${params}`, { signal: controller.signal });
                if (controller.signal.aborted) return;
                setReviews((current) => {
                    const known = new Set(current.map((post) => post.id));
                    return [...current, ...body.reviews.filter((post) => !known.has(post.id))];
                });
                setResult({ page, nextCursor: body.nextCursor, error: null });
            } catch (error) {
                if (!controller.signal.aborted) {
                    setResult((current) => ({ ...current, page, error: error.message }));
                }
            }
        };

        load();
        return () => controller.abort();
    }, [endpoint, cursorParam, query, page]);

    const updatePosts = (matches, change) => {
        setReviews((current) => current.map((post) => matches(post) ? change(post) : post));
    };

    const toggleLike = async (post) => {
        if (!isSignedIn) {
            navigate("/signin");
            return;
        }

        const liked = !post.liked;
        const apply = (value) => updatePosts(
            (item) => item.id === post.id,
            (item) => ({ ...item, liked: value, likeCount: Math.max(0, item.likeCount + (value ? 1 : -1)) })
        );

        setActionError("");
        setLikeBusy(post.id, true);
        apply(liked);

        try {
            await apiRequest(`/api/reviews/${post.id}/like`, { method: liked ? "PUT" : "DELETE" });
        } catch (error) {
            apply(!liked);
            setActionError(error.message);
        } finally {
            setLikeBusy(post.id, false);
        }
    };

    const toggleFollow = async (author) => {
        if (!isSignedIn) {
            navigate("/signin");
            return;
        }

        const followed = !author.followed;
        const apply = (value) => updatePosts(
            (item) => item.author.username === author.username,
            (item) => ({ ...item, author: { ...item.author, followed: value } })
        );

        setActionError("");
        setFollowBusy(author.username, true);
        apply(followed);

        try {
            await apiRequest(`/api/users/${encodeURIComponent(author.username)}/follow`, { method: followed ? "PUT" : "DELETE" });
        } catch (error) {
            apply(!followed);
            setActionError(error.message);
        } finally {
            setFollowBusy(author.username, false);
        }
    };

    const isEmpty = !isLoading && !result.error && reviews.length === 0 && !result.nextCursor;

    return (
        <div>
            {actionError && (
                <p role="alert" className="mt-4 rounded-sm border border-reel-orange bg-reel-orange/10 px-3 py-2 text-sm text-reel-orange">{actionError}</p>
            )}

            <div className="flex flex-col divide-y divide-reel-second-gray">
                {reviews.slice(0, maxPosts).map((post) => (
                    <FeedPost
                        key={post.id}
                        post={post}
                        showFollow={!post.author.isSelf && post.author.username !== profileUsername}
                        isLiking={pendingLikes.has(post.id)}
                        isFollowing={pendingFollows.has(post.author.username)}
                        onToggleLike={toggleLike}
                        onToggleFollow={toggleFollow}
                    />
                ))}
            </div>

            {isEmpty && (
                <p className="py-10 text-center text-[#9ab]">{emptyText}</p>
            )}

            {isLoading && <p className="py-6 text-center text-[#9ab]">Loading reviews...</p>}

            {!isLoading && result.error && (
                <div className="py-6 text-center">
                    <p role="alert" className="text-reel-orange">{result.error}</p>
                    <button type="button" onClick={() => setPage({ ...page })} className="mt-2 cursor-pointer text-sm text-white underline">Try again</button>
                </div>
            )}

            {!maxPosts && !isLoading && !result.error && result.nextCursor && (
                <button
                    type="button"
                    onClick={() => setPage({ cursor: result.nextCursor })}
                    className="my-4 w-full cursor-pointer rounded-sm bg-reel-second-gray py-3 text-sm font-semibold text-white uppercase hover:bg-reel-secondary"
                >
                    Load more
                </button>
            )}
        </div>
    );
}
