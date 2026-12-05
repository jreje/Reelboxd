import { useState } from "react";
import { Link } from "react-router";
import { useSession } from "../../lib/useSession";
import ReviewFeed from "./ReviewFeed";

const TABS = [
    { value: "all", label: "Everyone" },
    { value: "following", label: "Following" }
];

export default function MembersPage() {
    const [filter, setFilter] = useState("all");
    const session = useSession();
    const needsSignIn = filter === "following" && session === null;

    return (
        <main className="mx-auto min-h-[60dvh] w-full max-w-2xl px-4 py-6 text-left">
            <h1 className="font-serif text-2xl font-bold text-white md:text-3xl">Members</h1>
            <p className="mt-1 text-sm text-[#9ab]">See what other people are watching.</p>

            <div className="mt-5 flex gap-6 border-b border-reel-secondary">
                {TABS.map(({ value, label }) => (
                    <button
                        key={value}
                        type="button"
                        aria-pressed={filter === value}
                        onClick={() => setFilter(value)}
                        className={`-mb-px cursor-pointer border-b-2 pb-2 text-sm font-semibold uppercase ${filter === value ? "border-reel-primary text-white" : "border-transparent text-[#9ab] hover:text-white"}`}
                    >
                        {label}
                    </button>
                ))}
            </div>

            {session === undefined && <p className="py-6 text-center text-[#9ab]">Loading reviews...</p>}

            {needsSignIn && (
                <p className="py-10 text-center text-[#9ab]">
                    <Link to="/signin" className="text-white underline">Sign in</Link> to see reviews from people you follow.
                </p>
            )}

            {session !== undefined && !needsSignIn && (
                <ReviewFeed key={`${filter}-${session?.user.id ?? "guest"}`} filter={filter} isSignedIn={Boolean(session)} />
            )}
        </main>
    );
}
