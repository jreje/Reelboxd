import { ToggleGroup, ToggleGroupItem } from "../ui/toggle-group";
import { Textarea } from "../ui/textarea";
import { Button } from "../ui/button";
import { Sparkles } from "lucide-react";
import RecommendationOption from "./RecommendationOption";
import RecommendationResults from "./RecommendationResults";

export default function AIRecommendations() {
    return (
        <div className="flex mx-4 justify-center flex-col">
            <span className="text-white text-2xl mt-8 text-center">What are you in the mood for?</span>
            <ToggleGroup type="multiple" className="flex flex-wrap mt-4">
                <ToggleGroupItem value="surprise-me" className="bg-reel-secondary text-gray-300 data-[pressed]:bg-[#16492D] data-[pressed]:text-reel-primary">Surprise me</ToggleGroupItem>
                <ToggleGroupItem value="emotional" className="bg-reel-secondary text-gray-300 data-[pressed]:bg-[#16492D] data-[pressed]:text-reel-primary">Something emotional</ToggleGroupItem>
                <ToggleGroupItem value="mindbending" className="bg-reel-secondary text-gray-300 data-[pressed]:bg-[#16492D] data-[pressed]:text-reel-primary">Mind-bending</ToggleGroupItem>
                <ToggleGroupItem value="feelgood" className="bg-reel-secondary text-gray-300 data-[pressed]:bg-[#16492D] data-[pressed]:text-reel-primary">Feel-good</ToggleGroupItem>
                <ToggleGroupItem value="hidden" className="bg-reel-secondary text-gray-300 data-[pressed]:bg-[#16492D] data-[pressed]:text-reel-primary">Hidden Gems</ToggleGroupItem>
                <ToggleGroupItem value="dark" className="bg-reel-secondary text-gray-300 data-[pressed]:bg-[#16492D] data-[pressed]:text-reel-primary">Dark & Intense</ToggleGroupItem>
            </ToggleGroup>
            <Textarea
                placeholder="Anything more specific? E.g. a film like Interstellar, but more unsettling..."
                className="bg-reel-secondary text-white placeholder:text-gray-500 placeholder:italic border-gray-700 rounded-lg min-h-32 resize-none focus-visible:ring-reel-primary mt-4"
            />
            <div className="flex flex-col gap-3 mt-4">
                <RecommendationOption label="Only recommend films I haven't watched" />
                <RecommendationOption label="Consider my written reviews" />
            </div>
            <Button className="w-full h-12 mt-4 bg-reel-primary text-white uppercase font-bold hover:bg-reel-primary/80">
                <Sparkles />
                Generate recommendations
            </Button>
            <RecommendationResults />
        </div>
    )
}