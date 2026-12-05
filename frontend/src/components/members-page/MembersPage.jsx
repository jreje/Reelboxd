import { useState } from "react";
import { Link } from "react-router";
import { useSession } from "../../lib/useSession";
import ReviewFeed from "./ReviewFeed";
import Tabs from "./Tabs";

const TABS = [
    { value: "all", label: "Everyone", emptyText: "No reviews from other members yet." },
    { value: "following", label: "Following", emptyText: "No reviews yet from people you follow." }
];

export default function MembersPage() {
    const [filter, setFilter] = useState("all");
    const session = useSession();
    const needsSignIn = filter === "following" && session === null;

    return (
        <main className="mx-auto min-h-[60dvh] w-full max-w-2xl px-4 py-6 text-left md:px-6 md:py-10 lg:max-w-3xl">
            <h1 className="font-serif text-2xl font-bold text-white md:text-3xl">Members</h1>
            <p className="mt-1 text-sm text-[#9ab]">See what other people are watching.</p>

            <Tabs tabs={TABS} selected={filter} onSelect={setFilter} />

            {session === undefined && <p className="py-6 text-center text-[#9ab]">Loading reviews...</p>}

            {needsSignIn && (
                <p className="py-10 text-center text-[#9ab]">
                    <Link to="/signin" className="text-white underline">Sign in</Link> to see reviews from people you follow.
                </p>
            )}

            {session !== undefined && !needsSignIn && (
                <ReviewFeed
                    key={`${filter}-${session?.user.id ?? "guest"}`}
                    query={`filter=${filter}`}
                    emptyText={TABS.find((tab) => tab.value === filter).emptyText}
                    isSignedIn={Boolean(session)}
                />
            )}
        </main>
    );
}
