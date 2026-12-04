import { Ad } from "lucide-react"

export default function SpotlightedMovie() {
    return (
        <section className="bg-reel-second-gray mx-4 mt-10 p-3">
            <div className="flex justify-between text-white">
                <div className="flex gap-4">
                    <span className="font-bold">Spotlight</span>
                    <span className="text-reel-secondary italic font-semibold">Movie Name</span>
                </div>
                <Ad size={24} />
            </div>
            <div className="grid grid-cols-[3fr_8fr] gap-2 items-stretch py-3">
                <img className="w-full aspect-[2/3] object-cover" src="https://placehold.co/720x1280?Text=Trailer" alt="Movie trailer" />
                <video
                    controls
                    className="aspect-video object-cover w-full h-full"
                >
                    <source
                        src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
                        type="video/mp4"
                    />
                </video>
            </div>
        </section>
    )
}