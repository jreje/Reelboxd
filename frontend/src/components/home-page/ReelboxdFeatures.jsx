import { Button } from "@base-ui/react"
import { Eye, Heart, Menu, Star, Calendar, Video } from "lucide-react"

export default function ReelboxdFeatures() {
    return (
        <section className="mt-6 md:mt-10">
            <span className="uppercase mx-4 text-reel-secondary">Reelboxd lets you...</span>
            <div className="mx-4 flex flex-col gap-2 md:grid md:grid-cols-2 lg:grid-cols-3">
                <div className="bg-reel-secondary text-white flex gap-6 items-center px-4 py-6 transition-colors hover:bg-reel-primary active:bg-reel-primary">
                    <Eye size={50} className="shrink-0 text-[#def]" />
                    <span className="text-[#def]">Keep track of every film you've ever watched (or just start from the day you join)</span>
                </div>
                <div className="bg-reel-secondary text-white flex gap-6 items-center px-4 py-6 transition-colors hover:bg-reel-orange active:bg-reel-orange">
                    <Heart size={50} className="shrink-0 text-[#def]" />
                    <span className="text-[#def]">Show some love for your favorite films, list, and reviews with a "like"</span>
                </div>
                <div className="bg-reel-secondary text-white flex gap-6 items-center px-4 py-6 transition-colors hover:bg-reel-blue active:bg-reel-blue">
                    <Menu size={50} className="shrink-0 text-[#def]" />
                    <span className="text-[#def]">Write and share reviews, and follow friends and other members to read theirs</span>
                </div>
                <div className="bg-reel-secondary text-white flex gap-6 items-center px-4 py-6 transition-colors hover:bg-reel-primary active:bg-reel-primary">
                    <Star size={50} className="shrink-0 text-[#def]" />
                    <span className="text-[#def]">Rate each film on a five-star scale (with halves) to record and share your reaction</span>
                </div>
                <div className="bg-reel-secondary text-white flex gap-6 items-center px-4 py-6 transition-colors hover:bg-reel-orange active:bg-reel-orange">
                    <Calendar size={50} className="shrink-0 text-[#def]" />
                    <span className="text-[#def]">Keep a diary of your film watching (and upgrade to Pro for comprehensive stats)</span>
                </div>
                <div className="bg-reel-secondary text-white flex gap-6 items-center px-4 py-6 transition-colors hover:bg-reel-blue active:bg-reel-blue">
                    <Video size={50} className="shrink-0 text-[#def]" />
                    <span className="text-[#def]">Compile and share lists of films on any topic and keep a watchlist of films to see</span>
                </div>
            </div>
        </section>
    )
}