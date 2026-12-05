import { useState } from "react";
import { Link, useLocation } from "react-router";
import { useApi } from "../../lib/useApi";
import { useSession } from "../../lib/useSession";
import FavoriteFilms from "./FavoriteFilms";
import ProfileHeader from "./ProfileHeader";
import Following from "./Following";
import RecentReviews from "./RecentReviews";

function ProfileMessage({ children }) {
    return <p className="mx-4 py-16 text-center text-[#9ab]">{children}</p>;
}

function SignedInProfile() {
    const { data: profile, error } = useApi("/api/users/me");
    const [savedUser, setSavedUser] = useState(null);

    if (error) return <ProfileMessage>Your profile couldn't be loaded: {error}</ProfileMessage>;
    if (!profile) return <ProfileMessage>Loading profile...</ProfileMessage>;

    const { followerCount, followingCount } = profile;
    const user = savedUser ?? profile.user;

    return (
        <div>
            <ProfileHeader user={user} followerCount={followerCount} followingCount={followingCount} onProfileSaved={setSavedUser} />
            <main className="flex flex-row">
                <section className="flex-1">
                    <FavoriteFilms username={user.username} />
                    <RecentReviews user={user} />
                    <Following username={user.username} count={followingCount} />
                </section>
            </main>
        </div>
    );
}

export default function ProfilePage() {
    const session = useSession();
    const location = useLocation();

    if (session === undefined) return <ProfileMessage>Loading profile...</ProfileMessage>;

    if (!session) {
        return (
            <ProfileMessage>
                <Link to="/signin" className="text-white underline">Sign in</Link> to see your profile.
            </ProfileMessage>
        );
    }

    return <SignedInProfile key={`${session.user.id}-${location.key}`} />;
}
