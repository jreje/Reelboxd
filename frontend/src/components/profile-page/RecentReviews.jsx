import {Heart} from "lucide-react";

export default function RecentReviews() {
    // The official website only displays 2 reviews
    const placeholderReviews = [1, 2];

    return (
        <section className="text-reel-secondary mx-4 mt-10">
            <div className="flex justify-between">
                <span className="uppercase">Recent Reviews</span>
                <a href="#" className="text-sm self-center uppercase">More</a>
            </div>
            <div className="flex flex-col divide-y divide-reel-second-gray border-t border-reel-secondary mt-2">
                {placeholderReviews.map((id) => (
                    <article key={id} className="flex items-start gap-3 py-4">
                        <img className="w-16 shrink-0 aspect-[2/3] object-cover rounded-sm border border-reel-secondary" src="https://placehold.co/720x1280" alt="Movie poster" />
                        <div className="flex min-w-0 flex-col gap-2">
                            <h3 className="font-serif text-lg leading-tight font-bold text-white">
                                Movie Name <span className="font-sans text-base font-normal text-[#9ab]">Year</span>
                            </h3>
                            <div className="flex flex-wrap items-center gap-2">
                                <img className="size-6 rounded-full border border-reel-secondary" src="https://placehold.co/50x50" alt="Author avatar" />
                                <span className="text-sm font-bold text-[#9ab]">Author Name</span>
                                <span className="text-reel-primary" aria-label="Rating">★★★★</span>
                            </div>
                            <p className="font-serif text-[#9ab]">Review text</p>
                            <div className="flex items-center gap-1 text-sm text-[#9ab]">
                                <Heart size={16} fill="currentColor" />
                                <span>Like Count likes</span>
                            </div>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    )
}