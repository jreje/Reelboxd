import { BookmarkPlus, Sparkles } from "lucide-react"

const placeholderRecommendations = [1, 2, 3]

export default function RecommendationResults() {
    return (
        <section className="mt-6 border-t border-reel-second-gray pt-6">
            <div className="flex justify-between items-center">
                <h2 className="text-white text-lg font-semibold">Picked for you</h2>
                <span className="text-sm uppercase text-gray-400">Example results</span>
            </div>
            <div className="flex flex-col divide-y divide-reel-second-gray border-b border-reel-second-gray">
                {placeholderRecommendations.map((id) => (
                    <article key={id} className="flex items-start gap-3 py-6">
                        <img className="w-25 shrink-0 aspect-[2/3] object-cover rounded-lg border border-reel-second-gray" src="https://placehold.co/720x1280" alt="Movie poster" />
                        <div className="flex min-w-0 flex-1 flex-col gap-1">
                            <div className="flex justify-between items-start gap-2">
                                <a href="#" className="text-white font-semibold underline decoration-dotted decoration-gray-500 underline-offset-4">Movie Name</a>
                                <button type="button" aria-label="Add to watchlist" className="shrink-0 text-[#9ab] hover:text-white cursor-pointer">
                                    <BookmarkPlus size={18} />
                                </button>
                            </div>
                            <span className="text-sm text-gray-300">Year · Runtime · Genre</span>
                            <span className="text-xs text-reel-primary">Strong taste match</span>
                            <p className="text-sm text-[#9ab]">A short description of why this film is a good match for your taste goes here.</p>
                            <span className="text-sm text-gray-500">Because you enjoyed Movie Name</span>
                        </div>
                    </article>
                ))}
            </div>
            <div className="flex justify-center items-center gap-1 py-6 text-sm text-gray-400">
                <Sparkles size={14} />
                <span>Powered by Google Gemini</span>
            </div>
        </section>
    )
}
