/**
 * Profile Picture
 * Name
 * Follow Button
 * 
 * Films Watched
 * Films watched this year
 * followers
 * following
 * 
 */

import { DEFAULT_AVATAR } from "../../lib/avatar";
import EditProfileModal from "./EditProfileModal";

export default function ProfileHeader({ user, reviewCount, likeCount, followerCount, followingCount, onProfileSaved }) {
    const stats = [
        { label: "Reviews", value: reviewCount },
        { label: "Likes", value: likeCount?.toLocaleString() },
        { label: "Followers", value: followerCount },
        { label: "Following", value: followingCount }
    ]

    return (
        <section className="flex flex-col gap-5 px-4 py-4 text-white lg:flex-row lg:items-center">
            <div className="flex min-w-0 items-center gap-3 sm:gap-4 md:gap-6">
                <img
                src={user.avatarUrl ?? DEFAULT_AVATAR}
                alt=""
                className="size-16 shrink-0 rounded-full object-cover sm:size-20 md:size-32"
                />

                <div className="min-w-0">
                    <h1 className="truncate text-2xl font-bold md:text-3xl">{user.displayName}</h1>
                    <p className="truncate text-sm text-[#9ab]">@{user.username}</p>
                </div>

                <EditProfileModal user={user} onSaved={onProfileSaved} />

            </div>

            <div className="flex w-full flex items-center divide-x divide-white/15 md:ml-auto md:w-auto">
                {stats.map(({ label, value }) => (
                    <div key={label} className="flex flex-1 flex-col items-center px-2 py-1 md:flex-none md:px-4">
                        <span className="font-serif text-xl font-bold">{value}</span>
                        <span className="text-sm text-gray-400 uppercase">{label}</span>
                    </div>
                ))}
            </div>

        </section>
    );
}

/** Something Similar in Oriole
 * Profile
 * Activity
 * Films
 * Reviews
 * Likes
 */