import { useEffect } from "react";
import { Link } from "react-router";
import PopularFeed from "./PopularFeed";

export default function PopularReviewsPage() {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <main className="mx-auto min-h-[60dvh] w-full max-w-2xl px-4 py-6 text-left md:px-6 md:py-10 lg:max-w-3xl">
            <Link to="/" className="text-sm text-[#9ab] hover:text-white">← Home</Link>
            <h1 className="mt-4 font-serif text-2xl font-bold text-white md:text-3xl">Popular reviews this week</h1>
            <p className="mt-1 border-b border-reel-secondary pb-3 text-sm text-[#9ab]">Reviews from the past 7 days, most liked first.</p>
            <PopularFeed />
        </main>
    );
}
