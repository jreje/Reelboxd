export default function FilmDNACounterComponent() {
    return (
        <div className="flex flex-col gap-12 my-8 border-b-1 border-second-gray pb-6">
            <div className="flex flex-col text-center text-white">
                <span className="text-2xl">128</span>
                <span className="text-reel-second-gray">Films watched</span>
            </div>
            <div className="flex flex-col text-center text-white">
                <span className="text-2xl">46</span>
                <span className="text-reel-second-gray">Reviews</span>
            </div>
            <div className="flex flex-col text-center text-white">
                <span className="text-2xl">3.8</span>
                <span className="text-reel-second-gray">Avg. rating</span>
            </div>
        </div>
    )
}