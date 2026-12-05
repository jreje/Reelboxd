import { useSession } from "../../lib/useSession";
import ReviewFeed from "./ReviewFeed";

export default function PopularFeed({ maxPosts }) {
    const session = useSession();

    if (session === undefined) return <p className="py-6 text-center text-[#9ab]">Loading reviews...</p>;

    return (
        <ReviewFeed
            key={session?.user.id ?? "guest"}
            endpoint="/api/feed/popular"
            cursorParam="page"
            maxPosts={maxPosts}
            emptyText="No reviews posted this week yet."
            isSignedIn={Boolean(session)}
        />
    );
}
