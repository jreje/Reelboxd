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

import { Button } from "@base-ui/react";

export default function() {
    const DEFAULT_AVATAR ="https://s.ltrbxd.com/static/img/avatar220-BlsAxsT2.png";
    const stats = [
        {label: "Films", value: 0},
        {label: "Followers", value: 0},
        { label: "Following", value: 0}
    ]

    const isSignedIn = false;

    return (
        <section className="flex flex-col gap-5 px-4 py-4 text-white lg:flex-row lg:items-center">
            <div className="flex min-w-0 items-center gap-3 sm:gap-4 md:gap-6">
                <img
                src={DEFAULT_AVATAR}
                alt=""
                className="size-16 shrink-0 rounded-full object-cover sm:size-20 md:size-32"
                />

                <h1 className="min-w-0 truncate text-2xl font-bold sm:text-2xl md:text-3xl">Profile Username</h1>

                <Button
                type="button"
                variant="secondary"
                onClick={isSignedIn ? () => {} : () => {}}
                className="shrink-0 py-2 px-3 bg-reel-secondary text-sm sm:text-base text-gray-300 rounded font-semibold font-sans"
                >
                    {isSignedIn ? "EditProfile" : "Follow"}
                </Button>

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