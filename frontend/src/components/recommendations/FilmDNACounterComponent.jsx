import { useApi } from "../../lib/useApi"

export default function FilmDNACounterComponent() {
    const { data, error } = useApi("/api/recommendations/stats")

    const stats = [
        { label: "Films watched", value: data?.filmsWatched },
        { label: "Reviews", value: data?.reviews },
        { label: "Avg. rating", value: data?.averageRating?.toFixed(1) }
    ]

    return (
        <div className="flex flex-col gap-12 my-8 border-b-1 border-second-gray pb-6 md:flex-row md:flex-wrap md:justify-around md:gap-4 lg:flex-col lg:gap-8">
            {error && <p role="alert" className="text-center text-sm text-reel-orange">{error}</p>}
            {stats.map(({ label, value }) => (
                <div key={label} className="flex flex-col text-center text-white">
                    <span className="text-2xl">{value ?? "–"}</span>
                    <span className="text-reel-second-gray">{label}</span>
                </div>
            ))}
        </div>
    )
}
