import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { apiRequest } from "../../lib/apiRequest";
import { DEFAULT_AVATAR } from "../../lib/avatar";
import { useApi } from "../../lib/useApi";
import { useSession } from "../../lib/useSession";
import ReviewFeed from "./ReviewFeed";
import Tabs from "./Tabs";
import UserList from "./UserList";

const TABS = [
    { value: "reviews", label: "Reviews" },
    { value: "likes", label: "Likes" },
    { value: "followers", label: "Followers" },
    { value: "following", label: "Following" }
];

function Message({ children }) {
    return <p className="min-h-[60dvh] px-4 py-16 text-center text-[#9ab]">{children}</p>;
}

function MemberProfile({ username, isSignedIn }) {
    const encoded = encodeURIComponent(username);
    const { data: profile, error } = useApi(`/api/users/${encoded}`);
    const [tab, setTab] = useState("reviews");
    const [followChange, setFollowChange] = useState(null);
    const [isSaving, setIsSaving] = useState(false);
    const [followError, setFollowError] = useState("");
    const [followVersion, setFollowVersion] = useState(0);
    const navigate = useNavigate();

    if (error) return <Message>This profile couldn't be loaded: {error}</Message>;
    if (!profile) return <Message>Loading profile...</Message>;

    const { user, isSelf, reviewCount, followingCount } = profile;
    const followed = followChange ?? profile.followed;
    const followerCount = profile.followerCount + Number(followed) - Number(profile.followed);

    const toggleFollow = async () => {
        if (!isSignedIn) {
            navigate("/signin");
            return;
        }

        const next = !followed;
        setFollowError("");
        setIsSaving(true);
        setFollowChange(next);

        try {
            await apiRequest(`/api/users/${encoded}/follow`, { method: next ? "PUT" : "DELETE" });
            setFollowVersion((version) => version + 1);
        } catch (error) {
            setFollowChange(!next);
            setFollowError(error.message);
        } finally {
            setIsSaving(false);
        }
    };

    const stats = [
        { label: "Reviews", value: reviewCount, tab: "reviews" },
        { label: "Followers", value: followerCount, tab: "followers" },
        { label: "Following", value: followingCount, tab: "following" }
    ];

    return (
        <main className="mx-auto min-h-[60dvh] w-full max-w-2xl px-4 py-6 text-left md:px-6 md:py-10 lg:max-w-3xl">
            <Link to="/members" className="text-sm text-[#9ab] hover:text-white">← Members</Link>

            <div className="mt-4 flex flex-wrap items-center gap-4">
                <img src={user.avatarUrl ?? DEFAULT_AVATAR} alt="" className="size-20 shrink-0 rounded-full border border-reel-secondary object-cover md:size-24" />
                <div className="min-w-0 flex-1">
                    <h1 className="truncate text-2xl font-bold text-white md:text-3xl">{user.displayName}</h1>
                    <p className="truncate text-sm text-[#9ab]">@{user.username}</p>
                </div>
                {isSelf ? (
                    <Link to="/profile" className="rounded-sm border border-reel-secondary px-4 py-1.5 text-xs font-semibold text-white uppercase">Your profile</Link>
                ) : (
                    <button
                        type="button"
                        aria-pressed={followed}
                        disabled={isSaving}
                        onClick={toggleFollow}
                        className={`cursor-pointer rounded-sm border px-4 py-1.5 text-xs font-semibold uppercase disabled:opacity-50 ${followed ? "border-reel-secondary text-[#9ab] hover:border-reel-orange hover:text-reel-orange" : "border-reel-primary bg-reel-primary text-white"}`}
                    >
                        {followed ? "Following" : "Follow"}
                    </button>
                )}
            </div>

            {followError && <p role="alert" className="mt-3 text-sm text-reel-orange">{followError}</p>}

            <div className="mt-4 flex divide-x divide-white/15">
                {stats.map((stat) => (
                    <button key={stat.label} type="button" onClick={() => setTab(stat.tab)} className="flex flex-1 cursor-pointer flex-col items-center px-2 py-1">
                        <span className="font-serif text-xl font-bold text-white">{stat.value}</span>
                        <span className="text-sm text-[#9ab] uppercase">{stat.label}</span>
                    </button>
                ))}
            </div>

            <Tabs tabs={TABS} selected={tab} onSelect={setTab} />

            {tab === "reviews" && (
                <ReviewFeed key="reviews" query={`author=${encoded}`} emptyText="No reviews yet." isSignedIn={isSignedIn} profileUsername={user.username} />
            )}
            {tab === "likes" && (
                <ReviewFeed key="likes" query={`likedBy=${encoded}`} emptyText="No liked reviews yet." isSignedIn={isSignedIn} profileUsername={user.username} />
            )}
            {tab === "followers" && (
                <UserList key={`followers-${followVersion}`} url={`/api/users/${encoded}/followers`} emptyText="No followers yet." />
            )}
            {tab === "following" && (
                <UserList key="following" url={`/api/users/${encoded}/following`} emptyText="Not following anyone yet." />
            )}
        </main>
    );
}

export default function MemberProfilePage() {
    const { username } = useParams();
    const session = useSession();

    if (session === undefined) return <Message>Loading profile...</Message>;

    return <MemberProfile key={`${username}-${session?.user.id ?? "guest"}`} username={username} isSignedIn={Boolean(session)} />;
}
