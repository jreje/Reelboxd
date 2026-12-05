import { Sparkles } from "lucide-react"

export default function ReelboxdIntelligenceHeader() {
    return (
        <div className="flex justify-center flex-col px-4 md:pt-4">
            <div className="flex justify-center mt-8">
                <div className="bg-[#253A32] rounded-full p-4 flex justify-center">
                    <Sparkles size={32} className="text-reel-primary " />
                </div>
            </div>
            <span className="text-reel-primary uppercase self-center text-center mt-6">Reelboxd Intelligence</span>
            <span className="text-white text-2xl self-center text-center mt-2 md:text-3xl lg:text-4xl">Your next favorite film awaits.</span>
            <span className="text-reel-secondary self-center text-center">Discover films you'll love, inspired by what you've watched, rated and reviewed.</span>
        </div>

    )
}