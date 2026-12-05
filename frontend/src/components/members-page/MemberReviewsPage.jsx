import { Link, useParams } from "react-router";
import { useApi } from "../../lib/useApi";
import { useSession } from "../../lib/useSession";
import ReviewFeed from "./ReviewFeed";

function Message({ children }) {
    return <p className="min-h-[60dvh] px-4 py-16 text-center text-[#9ab]">{children}</p>;
}

function MemberReviews({ username, isSignedIn }) {
    const encoded = encodeURIComponent(username);
    const { data: profile, error } = useApi(`/api/users/${encoded}`);

    if (error) return <Message>These reviews couldn't be loaded: {error}</Message>;
    if (!profile) return <Message>Loading reviews...</Message>;

    const { user, isSelf, reviewCount } = profile;

    return (
        <main className="mx-auto min-h-[60dvh] w-full max-w-2xl px-4 py-6 text-left md:px-6 md:py-10 lg:max-w-3xl">
            <Link to={isSelf ? "/profile" : `/members/${encoded}`} className="text-sm text-[#9ab] hover:text-white">← Back to profile</Link>
            <h1 className="mt-4 font-serif text-2xl font-bold break-words text-white md:text-3xl">
                {isSelf ? "Your reviews" : `Reviews by ${user.displayName}`}
            </h1>
            <p className="mt-1 border-b border-reel-secondary pb-3 text-sm text-[#9ab]">{reviewCount} {reviewCount === 1 ? "review" : "reviews"}</p>
            <ReviewFeed query={`author=${encoded}`} emptyText="No reviews yet." isSignedIn={isSignedIn} profileUsername={user.username} />
        </main>
    );
}

export default function MemberReviewsPage() {
    const { username } = useParams();
    const session = useSession();

    if (session === undefined) return <Message>Loading reviews...</Message>;

    return <MemberReviews key={`${username}-${session?.user.id ?? "guest"}`} username={username} isSignedIn={Boolean(session)} />;
}
